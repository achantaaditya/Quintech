import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { checkRateLimit, logLoginActivity } from '@/lib/security';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]).{8,}$/;

const signupSchema = z
  .object({
    fullName: z
      .string()
      .min(2, 'Full name must be at least 2 characters')
      .max(100, 'Full name cannot exceed 100 characters')
      .trim(),
    email: z
      .string()
      .email('Please enter a valid email address')
      .toLowerCase()
      .trim(),
    phone: z
      .string()
      .max(25, 'Phone number cannot exceed 25 characters')
      .optional()
      .nullable(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .regex(
        passwordRegex,
        'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: 'You must agree to the Terms & Conditions',
    }),
    agreePrivacy: z.boolean().refine((val) => val === true, {
      message: 'You must agree to the Privacy Policy',
    }),
    next: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Unknown';

  try {
    const body = await request.json();
    const validation = signupSchema.safeParse(body);

    if (!validation.success) {
      const firstError = validation.error.issues?.[0]?.message || 'Invalid form data submitted.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { fullName, email, phone, password, next } = validation.data;
    const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/';

    // Rate Limiting: 5 registration attempts per 15 minutes per IP
    const rateLimitKey = `signup:${ip}`;
    const rateCheck = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many registration attempts. For security reasons, please try again in ${Math.ceil(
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
    let response = NextResponse.json({
      success: true,
      requiresVerification: true,
      email,
    });

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
            response.cookies.set(name, value, {
              ...options,
              httpOnly: true,
              secure: process.env.NODE_ENV === 'production',
              sameSite: 'lax',
            });
          });
        },
      },
    });

    const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://quintech.vercel.app';
    const emailRedirectTo = `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;

    // Strict registration via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone || '',
          role: 'user', // STRICT: Standard user role only
        },
        emailRedirectTo,
      },
    });

    if (authError) {
      if (
        authError.message.toLowerCase().includes('already registered') ||
        authError.message.toLowerCase().includes('already exists') ||
        (authError.status === 400 && authError.message.toLowerCase().includes('user'))
      ) {
        return NextResponse.json(
          { error: 'An account with this email address already exists. Please sign in instead.' },
          { status: 409 }
        );
      }

      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    // In Supabase, if email confirmation is enabled and the user already exists,
    // signUp() may return an obfuscated user with an empty identities array
    if (authData.user && authData.user.identities && authData.user.identities.length === 0) {
      return NextResponse.json(
        { error: 'An account with this email address already exists. Please sign in instead.' },
        { status: 409 }
      );
    }

    const hasActiveSession = !!authData.session;

    // Log the registration event
    await logLoginActivity({
      userId: authData.user?.id,
      email,
      status: 'success',
      method: 'signup',
      userAgent,
      ipAddress: ip,
    });

    return NextResponse.json({
      success: true,
      requiresVerification: !hasActiveSession,
      email,
      redirectUrl: hasActiveSession
        ? safeNext
        : `/verify-email?email=${encodeURIComponent(email)}${
            safeNext !== '/' ? `&next=${encodeURIComponent(safeNext)}` : ''
          }`,
    });
  } catch (error) {
    console.error('Registration API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred during account creation. Please try again.' },
      { status: 500 }
    );
  }
}
