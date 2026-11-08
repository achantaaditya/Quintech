import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export interface ActivityItem {
  id: string;
  type: 'login' | 'security' | 'profile' | 'project';
  title: string;
  description: string;
  status: 'success' | 'failed' | 'info';
  method?: string;
  ipAddress?: string;
  device?: string;
  timestamp: string;
}

function parseUserAgent(userAgent?: string | null): string {
  if (!userAgent) return 'Standard Web Browser';
  const ua = userAgent.toLowerCase();

  let os = 'Unknown OS';
  if (ua.includes('mac os') || ua.includes('macintosh')) os = 'macOS';
  else if (ua.includes('windows')) os = 'Windows';
  else if (ua.includes('android')) os = 'Android';
  else if (ua.includes('iphone') || ua.includes('ipad')) os = 'iOS';
  else if (ua.includes('linux')) os = 'Linux';

  let browser = 'Browser';
  if (ua.includes('edg/')) browser = 'Microsoft Edge';
  else if (ua.includes('chrome') && !ua.includes('chromium')) browser = 'Google Chrome';
  else if (ua.includes('firefox')) browser = 'Mozilla Firefox';
  else if (ua.includes('safari') && !ua.includes('chrome')) browser = 'Apple Safari';
  else if (ua.includes('curl')) browser = 'cURL Client';

  return `${browser} on ${os}`;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ activities: [] });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const activities: ActivityItem[] = [];

    // 1. Fetch real login records from login_activity
    try {
      const { data: logins } = await supabase
        .from('login_activity')
        .select('*')
        .or(`user_id.eq.${user.id},email.eq.${user.email}`)
        .order('login_time', { ascending: false })
        .limit(10);

      if (logins && logins.length > 0) {
        for (const log of logins) {
          const isSuccess = log.login_status === 'success';
          const method = log.authentication_method || 'email';
          const formattedMethod =
            method === 'google'
              ? 'Google OAuth'
              : method === 'github'
              ? 'GitHub OAuth'
              : method === 'microsoft'
              ? 'Microsoft OAuth'
              : 'Corporate Email & Password';

          activities.push({
            id: log.id,
            type: 'login',
            title: isSuccess ? 'Successful Authentication' : 'Failed Authentication Attempt',
            description: `${isSuccess ? 'Authenticated' : 'Failed attempt'} via ${formattedMethod}`,
            status: isSuccess ? 'success' : 'failed',
            method: formattedMethod,
            ipAddress: log.ip_address || 'Encrypted IP',
            device: parseUserAgent(log.user_agent),
            timestamp: log.login_time || log.created_at || new Date().toISOString(),
          });
        }
      }
    } catch (e) {
      console.warn('Error reading login_activity:', e);
    }

    // 2. Fetch security events from audit_logs
    try {
      const { data: logs } = await supabase
        .from('audit_logs')
        .select('*')
        .eq('actor_user_id', user.id)
        .order('timestamp', { ascending: false })
        .limit(10);

      if (logs && logs.length > 0) {
        for (const log of logs) {
          const actionMap: Record<string, { title: string; desc: string; type: ActivityItem['type'] }> = {
            USER_PASSWORD_CHANGED: {
              title: 'Password Updated',
              desc: 'Account password was successfully changed with old password verification',
              type: 'security',
            },
            USER_PROFILE_UPDATED: {
              title: 'Profile Updated',
              desc: 'Account profile details were updated',
              type: 'profile',
            },
            USER_EMAIL_VERIFIED: {
              title: 'Email Verified',
              desc: 'Registered corporate email address was verified',
              type: 'security',
            },
          };

          const matched = actionMap[log.action] || {
            title: log.action.replace(/_/g, ' '),
            desc: `Action performed on ${log.resource_type}`,
            type: 'security',
          };

          activities.push({
            id: log.id,
            type: matched.type,
            title: matched.title,
            description: matched.desc,
            status: 'success',
            timestamp: log.timestamp || new Date().toISOString(),
          });
        }
      }
    } catch (e) {
      console.warn('Error reading audit_logs:', e);
    }

    // 3. If no activity in DB yet, synthesize verified initial session activity
    if (activities.length === 0) {
      activities.push({
        id: 'initial-auth',
        type: 'login',
        title: 'Active Session Authenticated',
        description: `Verified login session established via ${user.app_metadata?.provider || 'Supabase Auth'}`,
        status: 'success',
        device: 'Current Device',
        timestamp: user.last_sign_in_at || user.created_at || new Date().toISOString(),
      });
    }

    // Sort all activities descending by timestamp
    activities.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || '';

    return NextResponse.json({
      activities,
      currentSession: {
        ipAddress: clientIp,
        device: parseUserAgent(userAgent),
        lastSignIn: user.last_sign_in_at || user.created_at || new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching user activity:', error);
    return NextResponse.json({ activities: [] });
  }
}
