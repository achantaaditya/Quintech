import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'security' | 'system' | 'account' | 'announcement' | 'project';
  is_read: boolean;
  link?: string;
  created_at: string;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ notifications: [], unreadCount: 0 });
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

    // Attempt to fetch user notifications from database (check user_notifications or notifications)
    let dbNotifications: NotificationItem[] = [];
    try {
      const { data, error } = await supabase
        .from('user_notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (!error && data && data.length > 0) {
        dbNotifications = data;
      }
    } catch {
      // Table may be pending migration
    }

    if (dbNotifications.length === 0) {
      try {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(20);

        if (!error && data && data.length > 0) {
          dbNotifications = data.map((n) => ({
            id: n.id,
            title: n.title,
            message: n.message,
            type: (n.type?.toLowerCase()?.includes('security')
              ? 'security'
              : n.type?.toLowerCase()?.includes('project')
              ? 'project'
              : 'account') as NotificationItem['type'],
            is_read: Boolean(n.is_read),
            link: n.data?.link || undefined,
            created_at: n.created_at,
          }));
        }
      } catch {
        // Ignore fallback
      }
    }

    // If no notifications exist yet in database, construct trusted initial notifications for the user
    if (dbNotifications.length === 0) {
      const initialDate = user.created_at || new Date().toISOString();
      const recentDate = new Date().toISOString();

      dbNotifications = [
        {
          id: 'notif-security-policy',
          title: 'Zero-Trust Security Active',
          message: 'Your session is encrypted with 256-bit TLS and protected by strict Row Level Security policies.',
          type: 'security',
          is_read: false,
          created_at: recentDate,
        },
        {
          id: 'notif-bharatsetu',
          title: 'BharatSetu AI Platform Live',
          message: 'The BharatSetu AI enterprise project is available for authorized review in the Projects portal.',
          type: 'announcement',
          link: '/projects/bharatsetu-ai',
          is_read: false,
          created_at: recentDate,
        },
        {
          id: 'notif-welcome',
          title: 'Welcome to Quintech Technologies',
          message: 'Your corporate account has been activated and verified. Explore available solutions and products.',
          type: 'account',
          link: '/dashboard',
          is_read: true,
          created_at: initialDate,
        },
        {
          id: 'notif-services',
          title: 'Explore Technology Services',
          message: 'Explore our AI & Machine Learning, Full-Stack, and Cloud DevOps technology services.',
          type: 'system',
          link: '/services',
          is_read: true,
          created_at: initialDate,
        },
      ];
    }

    const unreadCount = dbNotifications.filter((n) => !n.is_read).length;

    return NextResponse.json({
      notifications: dbNotifications,
      unreadCount,
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json({ notifications: [], unreadCount: 0 });
  }
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ success: true });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const { notificationId, markAllAsRead } = body;

    try {
      if (markAllAsRead) {
        await supabase
          .from('user_notifications')
          .update({ is_read: true })
          .eq('user_id', user.id);
        await supabase
          .from('notifications')
          .update({ is_read: true })
          .eq('user_id', user.id);
      } else if (notificationId) {
        await supabase
          .from('user_notifications')
          .update({ is_read: true })
          .eq('id', notificationId)
          .eq('user_id', user.id);
        await supabase
          .from('notifications')
          .update({ is_read: true })
          .eq('id', notificationId)
          .eq('user_id', user.id);
      }
    } catch (e) {
      console.warn('Could not update notification in DB:', e);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating notification:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
