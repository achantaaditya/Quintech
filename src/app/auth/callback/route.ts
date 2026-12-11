import { createServerClient } from '@supabase/ssr';
import { type EmailOtpType } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';
import { logLoginActivity } from '@/lib/security';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const token_hash = requestUrl.searchParams.get('token_hash');
  const type = requestUrl.searchParams.get('type') as EmailOtpType | null;
  const next = requestUrl.searchParams.get('next') || '/';
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Unknown';

  // 1. Upfront Provider Error Handling
  const errorParam = requestUrl.searchParams.get('error');
  const errorDescription = requestUrl.searchParams.get('error_description');

  if (errorParam || errorDescription) {
    const rawError = errorDescription || errorParam || 'Authentication failed';
    let userFacingMessage = rawError;

    if (rawError.includes('Unable to exchange external code')) {
      userFacingMessage =
        'Google OAuth Token Exchange Failed: The Google Client Secret configured in Supabase does not match the Web Client ID (847394836212-...). Please update the Client Secret in Supabase Dashboard (Authentication -> Providers -> Google).';
    }

    console.error('OAuth Provider Callback Error:', {
      error: errorParam,
      description: errorDescription,
      ip,
    });

    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(userFacingMessage)}`, request.url)
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.redirect(new URL('/login?error=auth_config_missing', request.url));
  }

  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '/';
  const redirectResponse = NextResponse.redirect(new URL(safeNext, request.url));
  const cookieStore = await cookies();

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          const cookieOptions = {
            ...options,
            httpOnly: false,
            secure: process.env.NODE_ENV === 'production',
            sameSite: (options?.sameSite as 'lax' | 'strict' | 'none' | undefined) ?? 'lax',
          };
          cookieStore.set(name, value, cookieOptions);
          redirectResponse.cookies.set(name, value, cookieOptions);
        });
      },
    },
  });

  // 2. PKCE Code Exchange (Social OAuth & Modern Email Confirmation)
  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data?.user) {
      const user = data.user;
      const fullName = user.user_metadata?.full_name || user.user_metadata?.name || '';
      const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || '';
      const provider = user.app_metadata?.provider || 'oauth';

      try {
        // Sync profile cleanly without overwriting existing elevated roles or account status
        const { data: existingProfile } = await supabase
          .from('profiles')
          .select('id, full_name, role, account_status')
          .eq('id', user.id)
          .maybeSingle();

        if (existingProfile) {
          await supabase
            .from('profiles')
            .update({
              email: user.email,
              avatar_url: avatarUrl || undefined,
              auth_provider: provider,
              email_verified: true,
              updated_at: new Date().toISOString(),
              ...(existingProfile.full_name?.trim() ? {} : { full_name: fullName }),
            })
            .eq('id', user.id);
        } else {
          // New users strictly default to standard 'user' role
          await supabase.from('profiles').insert({
            id: user.id,
            email: user.email,
            full_name: fullName,
            avatar_url: avatarUrl,
            auth_provider: provider,
            role: 'user',
            account_status: 'active',
            email_verified: true,
          });
        }

        // Record login activity
        await logLoginActivity({
          userId: user.id,
          email: user.email,
          status: 'success',
          method: provider,
          userAgent,
          ipAddress: ip,
        });
      } catch (e) {
        console.warn('OAuth callback profile sync error:', e);
      }

      return redirectResponse;
    }

    console.error('exchangeCodeForSession error:', error);
  }

  // 3. Token Hash OTP Verification (Classic Email Confirmation & Password Reset)
  if (token_hash && type) {
    const { data, error } = await supabase.auth.verifyOtp({ token_hash, type });

    if (!error && data?.user) {
      const user = data.user;

      try {
        await supabase
          .from('profiles')
          .update({ email_verified: true, updated_at: new Date().toISOString() })
          .eq('id', user.id);

        await logLoginActivity({
          userId: user.id,
          email: user.email,
          status: 'success',
          method: `otp_${type}`,
          userAgent,
          ipAddress: ip,
        });
      } catch (e) {
        console.warn('Email verification update error:', e);
      }

      if (type === 'recovery') {
        const recoveryResponse = NextResponse.redirect(new URL('/reset-password', request.url));
        // Copy cookies to recovery response
        redirectResponse.cookies.getAll().forEach((c) => {
          recoveryResponse.cookies.set(c.name, c.value, c);
        });
        return recoveryResponse;
      }

      return redirectResponse;
    }
  }

  // Fallback: If exchange fails or parameters missing
  return NextResponse.redirect(new URL('/login?error=auth_callback_failed', request.url));
}
