import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { checkRateLimit, logLoginActivity } from '@/lib/security';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address').toLowerCase().trim(),
  password: z.string().min(1, 'Password is required'),
  next: z.string().optional(),
});

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Unknown';

  try {
    const body = await request.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid email or password format.' },
        { status: 400 }
      );
    }

    const { email, password, next } = validation.data;

    // Rate Limiting: 5 attempts per 15 minutes per IP/email pair
    const rateLimitKey = `login:${ip}:${email}`;
    const rateCheck = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

    if (!rateCheck.allowed) {
      await logLoginActivity({
        email,
        status: 'failed',
        method: 'rate_limited',
        userAgent,
        ipAddress: ip,
      });

      return NextResponse.json(
        {
          error: `Too many login attempts. For security reasons, please try again in ${Math.ceil(
            rateCheck.resetInSeconds / 60
          )} minutes.`,
        },
        { status: 429 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Authentication service is currently being configured. Please contact the administrator.' },
        { status: 503 }
      );
    }

    const cookieStore = await cookies();
    const response = NextResponse.json({
      success: true,
      redirectUrl: next && next.startsWith('/') && !next.startsWith('//') ? next : '/',
    });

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
            response.cookies.set(name, value, cookieOptions);
          });
        },
      },
    });

    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !authData.user) {
      // Record failed attempt
      await logLoginActivity({
        email,
        status: 'failed',
        method: 'password',
        userAgent,
        ipAddress: ip,
      });

      // Always return generic error message — never leak whether email exists
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // Check account status in profiles table if available
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('account_status')
        .eq('id', authData.user.id)
        .maybeSingle();

      if (profile && profile.account_status === 'suspended') {
        await supabase.auth.signOut();
        const suspendedResponse = NextResponse.json(
          { error: 'Your account has been suspended. Please contact the administrator.' },
          { status: 403 }
        );
        response.cookies.getAll().forEach((c) => {
          suspendedResponse.cookies.set(c.name, c.value, c);
        });
        return suspendedResponse;
      }
    } catch {
      // Proceed if profile check fails
    }

    // Record successful login
    await logLoginActivity({
      userId: authData.user.id,
      email: authData.user.email,
      status: 'success',
      method: 'password',
      userAgent,
      ipAddress: ip,
    });

    return response;
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      { error: 'An unexpected authentication error occurred.' },
      { status: 500 }
    );
  }
}
