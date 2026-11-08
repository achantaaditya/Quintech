import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { checkRateLimit, logLoginActivity } from '@/lib/security';

const verifyOtpSchema = z
  .object({
    channel: z.enum(['email', 'phone']),
    email: z.string().email('Please enter a valid email address').toLowerCase().trim().optional(),
    phone: z.string().trim().optional(),
    token: z.string().min(4, 'Verification code must be at least 4 digits').max(32).trim(),
    type: z.enum(['signup', 'email', 'magiclink', 'sms', 'recovery']).optional(),
    next: z.string().optional(),
  })
  .refine(
    (data) => (data.channel === 'email' ? !!data.email : !!data.phone && data.phone.length >= 7),
    {
      message: 'Please provide the corresponding email or phone number.',
      path: ['channel'],
    }
  );

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Unknown';

  try {
    const body = await request.json();
    const validation = verifyOtpSchema.safeParse(body);

    if (!validation.success) {
      const errorMsg = validation.error.issues?.[0]?.message || 'Invalid verification payload.';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { channel, email, phone, token, type, next } = validation.data;
    const target = channel === 'email' ? email! : phone!;

    // Rate Limiting: 5 verification attempts per 10 minutes per IP/target
    const rateLimitKey = `verify-otp:${ip}:${target}`;
    const rateCheck = checkRateLimit(rateLimitKey, 5, 10 * 60 * 1000);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many invalid attempts. For security reasons, please wait ${Math.ceil(
            rateCheck.resetInSeconds / 60
          )} minutes before trying again.`,
        },
        { status: 429 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Authentication service is currently being configured.' },
        { status: 503 }
      );
    }

    const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
    const cookieStore = await cookies();

    let response = NextResponse.json({
      success: true,
      message: 'Verification successful.',
      redirectUrl: safeNext,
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

    // Verification Logic
    let authData: any = null;
    let authError: any = null;

    if (channel === 'phone') {
      let cleanPhone = phone!.trim().replace(/[\s\-()]/g, '');
      if (!cleanPhone.startsWith('+')) {
        cleanPhone = cleanPhone.length === 10 ? `+91${cleanPhone}` : `+${cleanPhone}`;
      }

      const res = await supabase.auth.verifyOtp({
        phone: cleanPhone,
        token,
        type: 'sms',
      });
      authData = res.data;
      authError = res.error;
    } else {
      // Email Channel
      const primaryType = type === 'signup' ? 'signup' : type === 'recovery' ? 'recovery' : 'email';

      const firstAttempt = await supabase.auth.verifyOtp({
        email: email!,
        token,
        type: primaryType as any,
      });

      if (!firstAttempt.error && firstAttempt.data?.user) {
        authData = firstAttempt.data;
        authError = null;
      } else {
        // Fallback: If signup failed, try 'email' (login OTP); if 'email' failed, try 'signup'
        const alternateType = primaryType === 'signup' ? 'email' : 'signup';
        const secondAttempt = await supabase.auth.verifyOtp({
          email: email!,
          token,
          type: alternateType as any,
        });

        if (!secondAttempt.error && secondAttempt.data?.user) {
          authData = secondAttempt.data;
          authError = null;
        } else {
          authData = null;
          authError = firstAttempt.error || secondAttempt.error;
        }
      }
    }

    if (authError || !authData?.user) {
      // Log failed OTP attempt
      await logLoginActivity({
        email: email || null,
        status: 'failed',
        method: channel === 'phone' ? 'otp_sms' : 'otp_email',
        userAgent,
        ipAddress: ip,
      });

      return NextResponse.json(
        {
          error:
            authError?.message ||
            'The verification code is invalid or has expired. Please request a new code.',
        },
        { status: 400 }
      );
    }

    const user = authData.user;

    // Synchronize user profile verification status
    try {
      await supabase
        .from('profiles')
        .update({
          email_verified: true,
          account_status: 'active',
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
    } catch (profileErr) {
      console.warn('Could not update profile verification flag:', profileErr);
    }

    // Log successful authentication event
    await logLoginActivity({
      userId: user.id,
      email: user.email || email,
      status: 'success',
      method: channel === 'phone' ? 'otp_sms' : 'otp_email',
      userAgent,
      ipAddress: ip,
    });

    const destination = type === 'recovery' ? '/reset-password' : safeNext;

    return NextResponse.json(
      {
        success: true,
        message: 'Identity verified successfully! Redirecting...',
        redirectUrl: destination,
        user: {
          id: user.id,
          email: user.email,
        },
      },
      {
        headers: response.headers,
      }
    );
  } catch (error) {
    console.error('Verify OTP API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred during OTP verification. Please try again.' },
      { status: 500 }
    );
  }
}
