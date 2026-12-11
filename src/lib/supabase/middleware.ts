import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Top navigation sections that strictly require user authentication.
 * Anyone attempting to access these routes without a valid session
 * will be redirected to /login with a preserved `next` parameter
 * and a `notice=auth_required` banner.
 */
/**
 * Top navigation sections and user portal routes that strictly require user authentication.
 * Anyone attempting to access these routes without a valid session
 * will be redirected to /login with a preserved `next` parameter
 * and a `notice=auth_required` banner.
 */
const PROTECTED_NAV_PREFIXES = [
  '/solutions',
  '/products',
  '/projects',
  '/dashboard',
  '/account',
  '/settings',
  '/start-project',
];

/**
 * Public routes accessible to everyone without logging in.
 * The Homepage ('/'), Services ('/services'), company introduction, about, team, careers,
 * contact, and public auth endpoints are open to all visitors.
 */
export const PUBLIC_PATHS = [
  '/',
  '/services',
  '/about',
  '/team',
  '/careers',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/terms-and-conditions',
  '/cookie-policy',
  '/login',
  '/signup',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
  '/unauthorized',
  '/admin/login',
  '/auth/callback',
  '/robots.txt',
  '/sitemap.xml',
];

const PUBLIC_API_PREFIXES = [
  '/api/auth',
  '/api/contact',
  '/api/newsletter',
  '/api/user',
  '/api/project-requests',
  '/api/admin/bootstrap', // Protected by ADMIN_BOOTSTRAP_SECRET
];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const pathname = request.nextUrl.pathname;
  const search = request.nextUrl.search;

  const isProtectedNav = PROTECTED_NAV_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  const isPublicApi = PUBLIC_API_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If Supabase is not configured yet
  if (!supabaseUrl || !supabaseAnonKey) {
    if (!isProtectedNav && !pathname.startsWith('/admin')) {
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
            httpOnly: false,
            secure: process.env.NODE_ENV === 'production',
            sameSite: (options?.sameSite as 'lax' | 'strict' | 'none' | undefined) ?? 'lax',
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
    // If accessing one of the 4 protected navigation sections (Services, Solutions, Products, Projects):
    if (isProtectedNav) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = '/login';
      redirectUrl.searchParams.set('next', `${pathname}${search}`);
      if (pathname.startsWith('/start-project')) {
        redirectUrl.searchParams.set('notice', 'start_project');
      } else {
        redirectUrl.searchParams.set('notice', 'auth_required');
      }
      return NextResponse.redirect(redirectUrl);
    }

    // If accessing admin area (except /admin/login):
    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = '/admin/login';
      if (pathname !== '/admin') {
        redirectUrl.searchParams.set('next', `${pathname}${search}`);
      }
      return NextResponse.redirect(redirectUrl);
    }

    // Protect non-public APIs with 401 Unauthorized
    if (pathname.startsWith('/api/') && !isPublicApi) {
      return NextResponse.json(
        { error: 'Authentication required. Please log in.' },
        { status: 401 }
      );
    }

    // All other pages (Homepage '/', About, Team, Careers, Contact, etc.) are completely public!
    return supabaseResponse;
  }

  // 2. If user IS authenticated:
  // If user registered with email/password and hasn't verified email, require verification
  if (
    !user.email_confirmed_at &&
    user.app_metadata?.provider === 'email' &&
    pathname !== '/verify-email' &&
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
    redirectUrl.searchParams.delete('notice');
    return NextResponse.redirect(redirectUrl);
  }

  // 3. Strict Admin Route Verification:
  if (pathname.startsWith('/admin')) {
    let isAdmin = false;

    try {
      const { data: adminRecord } = await supabase
        .from('admin_users')
        .select('admin_role, is_active')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .maybeSingle();

      if (adminRecord && adminRecord.is_active) {
        isAdmin = true;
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
