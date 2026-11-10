import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { checkRateLimit } from '@/lib/security';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address').toLowerCase().trim(),
});

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';

  try {
    const body = await request.json();
    const validation = forgotPasswordSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // Strict rate limit: 3 requests per 15 minutes per IP and per email
    const ipRateCheck = checkRateLimit(`forgot-pwd-ip:${ip}`, 3, 15 * 60 * 1000);
    const emailRateCheck = checkRateLimit(`forgot-pwd-email:${email}`, 3, 15 * 60 * 1000);
    
    if (!ipRateCheck.allowed || !emailRateCheck.allowed) {
      const waitMinutes = Math.ceil(
        Math.max(ipRateCheck.resetInSeconds, emailRateCheck.resetInSeconds) / 60
      );
      return NextResponse.json(
        {
          error: `Too many password reset requests. Please wait ${waitMinutes} minutes before trying again.`,
        },
        { status: 429 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseAnonKey) {
      const cookieStore = await cookies();
      const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {},
        },
      });

      const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://quintech.vercel.app';
      const redirectTo = `${origin}/auth/callback?next=/reset-password`;

      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });
    }

    // Always return generic success message — NEVER leak whether email exists
    return NextResponse.json({
      success: true,
      message: "If an account with that email exists, we've sent instructions to reset your password. Please check your inbox and spam folder.",
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    // Generic response even on error to prevent user enumeration
    return NextResponse.json({
      success: true,
      message: "If an account with that email exists, we've sent instructions to reset your password. Please check your inbox and spam folder.",
    });
  }
}
