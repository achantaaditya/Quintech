import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {
          // Read-only endpoint
        },
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    // Fetch user profile from trusted profiles table
    let profile = null;
    try {
      const { data } = await supabase
        .from('profiles')
        .select('full_name, phone, avatar_url, role, account_status, email_verified, created_at')
        .eq('id', user.id)
        .maybeSingle();
      profile = data;
    } catch (e) {
      console.warn('Profile fetch warning in /api/auth/me:', e);
    }

    // Check if user is an active administrator in admin_users table
    let isAdmin = false;
    let adminRole: string | null = null;
    try {
      const { data: adminRecord } = await supabase
        .from('admin_users')
        .select('admin_role, is_active')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .maybeSingle();

      if (adminRecord && adminRecord.is_active) {
        isAdmin = true;
        adminRole = adminRecord.admin_role;
      }
    } catch (e) {
      console.warn('Admin check warning in /api/auth/me:', e);
    }

    // Determine role and human-readable role display
    let role = 'user';
    let roleDisplay = 'Registered User';

    if (isAdmin) {
      role = 'administrator';
      const isFounderSuperAdmin =
        adminRole === 'super_admin' &&
        user.email?.toLowerCase() === 'abachanta@gmail.com';
      roleDisplay = isFounderSuperAdmin
        ? 'Founder / Super Admin'
        : adminRole === 'super_admin'
        ? 'Super Admin'
        : 'Administrator';
    } else if (profile?.role === 'employee') {
      role = 'employee';
      roleDisplay = 'Employee';
    } else if (profile?.role === 'client') {
      role = 'client';
      roleDisplay = 'Client';
    } else if (profile?.role === 'administrator') {
      role = 'administrator';
      roleDisplay = 'Administrator';
    }

    const fullName =
      profile?.full_name?.trim() ||
      user.user_metadata?.full_name?.trim() ||
      user.user_metadata?.name?.trim() ||
      (user.email ? user.email.split('@')[0] : 'User');

    const avatarUrl =
      profile?.avatar_url ||
      user.user_metadata?.avatar_url ||
      user.user_metadata?.picture ||
      null;

    const authProvider =
      user.app_metadata?.provider ||
      (user.identities && user.identities[0]?.provider) ||
      'email';

    const hasPassword =
      user.app_metadata?.provider === 'email' ||
      (user.identities && user.identities.some((id) => id.provider === 'email'));

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user.id,
        email: user.email || '',
        fullName,
        phone: profile?.phone || user.user_metadata?.phone || '',
        avatarUrl,
        role,
        roleDisplay,
        isAdmin,
        authProvider,
        hasPassword: Boolean(hasPassword),
        accountStatus: profile?.account_status || 'active',
        emailVerified: !!user.email_confirmed_at || profile?.email_verified || false,
        createdAt: user.created_at || profile?.created_at || new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error in /api/auth/me:', error);
    return NextResponse.json({ authenticated: false, user: null }, { status: 500 });
  }
}
