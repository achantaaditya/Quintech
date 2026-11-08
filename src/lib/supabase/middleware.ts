import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Public routes accessible without prior authentication.
 * Every other route requires a valid, verified Supabase session.
 */
const PUBLIC_PATHS = [
  '/login',
  '/signup',
  '/verify-email',
  '/verify-otp',
  '/forgot-password',
  '/reset-password',
  '/unauthorized',
  '/admin/login',
  '/auth/callback',
];

const PUBLIC_API_PREFIXES = [
  '/api/auth',
  '/api/admin/bootstrap', // Protected by ADMIN_BOOTSTRAP_SECRET
];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const pathname = request.nextUrl.pathname;
  const search = request.nextUrl.search;

  const isPublicPage = PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  const isPublicApi = PUBLIC_API_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const isPublic = isPublicPage || isPublicApi;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If Supabase is not configured yet:
  if (!supabaseUrl || !supabaseAnonKey) {
    if (isPublic) {
      return supabaseResponse;
    }
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    return NextResponse.redirect(loginUrl);
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, {
            ...options,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
          })
        );
      },
    },
  });

  // Strictly validate authentication with the Supabase Auth server
  // getUser() validates the JWT on the server — expired or revoked sessions will return null
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const isAuthenticated = !!user && !authError;

  // 1. If user is NOT authenticated:
  if (!isAuthenticated) {
    if (isPublic) {
      return supabaseResponse;
    }

    // Protect APIs with 401 Unauthorized
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { error: 'Authentication required. Please log in.' },
        { status: 401 }
      );
    }

    // Direct URL access: redirect to login with destination
    const redirectUrl = request.nextUrl.clone();
    if (pathname.startsWith('/admin')) {
      redirectUrl.pathname = '/admin/login';
    } else {
      redirectUrl.pathname = '/login';
    }
    
    // Store requested destination for redirect after login
    if (pathname !== '/' && pathname !== '/login') {
      redirectUrl.searchParams.set('next', `${pathname}${search}`);
    }

    return NextResponse.redirect(redirectUrl);
  }

  // 2. If user IS authenticated:
  // If user registered with email/password and hasn't verified email, require verification
  if (
    !user.email_confirmed_at &&
    user.app_metadata?.provider === 'email' &&
    pathname !== '/verify-email' &&
    pathname !== '/verify-otp' &&
    !pathname.startsWith('/api/auth')
  ) {
    const verifyUrl = request.nextUrl.clone();
    verifyUrl.pathname = '/verify-email';
    if (user.email) {
      verifyUrl.searchParams.set('email', user.email);
    }
    return NextResponse.redirect(verifyUrl);
  }

  // If authenticated user visits /login or /signup, redirect to requested next path or /
  if (pathname === '/login' || pathname === '/signup') {
    const nextPath = request.nextUrl.searchParams.get('next') || '/';
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = nextPath.startsWith('/') ? nextPath : '/';
    redirectUrl.searchParams.delete('next');
    return NextResponse.redirect(redirectUrl);
  }

  // 3. Strict Admin Route Verification:
  if (pathname.startsWith('/admin')) {
    // Check if user has active admin role in admin_users table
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
    } catch {
      isAdmin = false;
    }

    // If an admin visits /admin/login while already authenticated as admin, send to /admin
    if (pathname === '/admin/login') {
      if (isAdmin) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = '/admin';
        return NextResponse.redirect(redirectUrl);
      }
      return supabaseResponse;
    }

    // If accessing protected /admin/* but user is not an authorized administrator:
    if (!isAdmin) {
      if (pathname.startsWith('/api/admin')) {
        return NextResponse.json(
          { error: 'Forbidden: Administrator privileges required.' },
          { status: 403 }
        );
      }
      const unauthorizedUrl = request.nextUrl.clone();
      unauthorizedUrl.pathname = '/unauthorized';
      return NextResponse.redirect(unauthorizedUrl);
    }
  }

  return supabaseResponse;
}
