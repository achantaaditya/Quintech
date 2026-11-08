import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { checkRateLimit } from '@/lib/security';

const sendOtpSchema = z
  .object({
    channel: z.enum(['email', 'phone']),
    email: z.string().email('Please enter a valid email address').toLowerCase().trim().optional(),
    phone: z.string().trim().optional(),
    type: z.enum(['signup', 'login', 'recovery']).default('login'),
    next: z.string().optional(),
  })
  .refine(
    (data) => (data.channel === 'email' ? !!data.email : !!data.phone && data.phone.length >= 7),
    {
      message: 'Please provide a valid email or phone number for verification.',
      path: ['channel'],
    }
  );

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';

  try {
    const body = await request.json();
    const validation = sendOtpSchema.safeParse(body);

    if (!validation.success) {
      const errorMsg = validation.error.issues?.[0]?.message || 'Invalid request parameters.';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { channel, email, phone, type, next } = validation.data;
    const target = channel === 'email' ? email! : phone!;

    // Rate Limiting: 3 OTP requests per 10 minutes
    const rateLimitKey = `send-otp:${ip}:${target}`;
    const rateCheck = checkRateLimit(rateLimitKey, 3, 10 * 60 * 1000);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many OTP requests. Please wait ${Math.ceil(
            rateCheck.resetInSeconds / 60
          )} minutes before requesting another code.`,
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

    const cookieStore = await cookies();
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

    const origin =
      request.headers.get('origin') ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://quintech.vercel.app';
    const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
    const emailRedirectTo = `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;

    if (channel === 'email') {
      if (type === 'signup') {
        const { error } = await supabase.auth.resend({
          type: 'signup',
          email: email!,
          options: { emailRedirectTo },
        });

        if (error) {
          return NextResponse.json({ error: error.message }, { status: 400 });
        }
      } else if (type === 'recovery') {
        const { error } = await supabase.auth.resetPasswordForEmail(email!, {
          redirectTo: `${origin}/auth/callback?next=/reset-password`,
        });

        if (error) {
          return NextResponse.json({ error: error.message }, { status: 400 });
        }
      } else {
        // Passwordless OTP Login
        const { error } = await supabase.auth.signInWithOtp({
          email: email!,
          options: {
            shouldCreateUser: false,
            emailRedirectTo,
          },
        });

        if (error) {
          // If user doesn't exist yet, return friendly message
          if (error.message.toLowerCase().includes('user not found') || error.status === 400) {
            return NextResponse.json(
              {
                error:
                  'No registered account found with this email. Please create an account first.',
              },
              { status: 404 }
            );
          }
          return NextResponse.json({ error: error.message }, { status: 400 });
        }
      }

      return NextResponse.json({
        success: true,
        channel: 'email',
        message: 'A 6-digit verification code has been dispatched to your email address.',
      });
    }

    // Phone / SMS channel via Twilio provider
    let cleanPhone = phone!.trim().replace(/[\s\-()]/g, '');
    if (!cleanPhone.startsWith('+')) {
      cleanPhone = cleanPhone.length === 10 ? `+91${cleanPhone}` : `+${cleanPhone}`;
    }

    const { error: phoneError } = await supabase.auth.signInWithOtp({
      phone: cleanPhone,
      options: {
        channel: 'sms',
      },
    });

    if (phoneError) {
      return NextResponse.json(
        {
          error:
            phoneError.message ||
            'Unable to send SMS verification code. Please check your phone number.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      channel: 'phone',
      formattedPhone: cleanPhone,
      message: 'A 6-digit verification code has been sent to your mobile phone via SMS.',
    });
  } catch (error) {
    console.error('Send OTP API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while generating OTP. Please try again.' },
      { status: 500 }
    );
  }
}
