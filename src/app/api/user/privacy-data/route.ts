import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Authentication service not configured' },
        { status: 503 }
      );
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

    // 1. Fetch user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    // 2. Fetch login activity history
    const { data: logins } = await supabase
      .from('login_activity')
      .select('*')
      .or(`user_id.eq.${user.id},email.eq.${user.email}`)
      .order('login_time', { ascending: false })
      .limit(50);

    // 3. Fetch audit logs related to this user
    const { data: auditLogs } = await supabase
      .from('audit_logs')
      .select('*')
      .eq('actor_user_id', user.id)
      .order('timestamp', { ascending: false })
      .limit(50);

    // 4. Fetch privacy requests
    let privacyRequests: Record<string, unknown>[] = [];
    try {
      const { data: requests } = await supabase
        .from('privacy_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (requests) privacyRequests = requests;
    } catch {
      // Table may be empty
    }

    // Assemble complete GDPR / DPDPA Data Portability Package
    const exportPackage = {
      exportMetadata: {
        dataController: 'QUINTECH TECHNOLOGIES',
        portal: 'https://quintech.vercel.app',
        exportTimestamp: new Date().toISOString(),
        formatVersion: '2026.1',
        legalBasis: 'GDPR Article 20 & DPDPA 2023 Right to Data Portability',
      },
      userAccount: {
        id: user.id,
        email: user.email,
        phone: profile?.phone || user.user_metadata?.phone || null,
        fullName: profile?.full_name || user.user_metadata?.full_name || null,
        role: profile?.role || 'user',
        authProvider: user.app_metadata?.provider || 'email',
        emailVerified: Boolean(user.email_confirmed_at),
        createdAt: user.created_at,
        lastSignInAt: user.last_sign_in_at,
        metadata: user.user_metadata || {},
      },
      consentRecords: {
        termsAcceptedAt: user.user_metadata?.terms_accepted_at || user.created_at,
        termsVersion: user.user_metadata?.terms_version || '2026.1',
        privacyPolicyVersion: user.user_metadata?.privacy_policy_version || '2026.1',
        marketingConsent: Boolean(user.user_metadata?.marketing_consent),
      },
      loginHistory: (logins || []).map((l) => ({
        id: l.id,
        timestamp: l.login_time || l.created_at,
        status: l.login_status,
        method: l.authentication_method,
        ipAddress: l.ip_address,
        device: l.user_agent,
      })),
      auditTrail: (auditLogs || []).map((a) => ({
        id: a.id,
        action: a.action,
        timestamp: a.timestamp,
        resourceType: a.resource_type,
        metadata: a.metadata,
      })),
      privacyRequests,
    };

    return new NextResponse(JSON.stringify(exportPackage, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="quintech-data-export-${user.id.slice(
          0,
          8
        )}-${new Date().toISOString().split('T')[0]}.json"`,
      },
    });
  } catch (error) {
    console.error('Error compiling user privacy export:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while compiling your data package.' },
      { status: 500 }
    );
  }
}
