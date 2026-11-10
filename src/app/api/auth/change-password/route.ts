import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { logAuditEvent } from '@/lib/security';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]).{8,}$/;

const changePasswordSchema = z
  .object({
    currentPassword: z.string().optional(),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .regex(
        passwordRegex,
        'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
      ),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'New passwords do not match',
    path: ['confirmPassword'],
  });

export async function POST(request: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Authentication service not configured.' },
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

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required. Please sign in.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = changePasswordSchema.safeParse(body);

    if (!validation.success) {
      const errorMsg = validation.error.issues?.[0]?.message || 'Invalid password provided.';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { currentPassword, newPassword } = validation.data;

    // Prevent reusing current password as new password
    if (currentPassword && currentPassword === newPassword) {
      return NextResponse.json(
        { error: 'New password cannot be the same as your current password. Please choose a different password.' },
        { status: 400 }
      );
    }

    // Detect if this user is strictly OAuth-only (Google, GitHub, etc.) or has an email/password identity
    const hasEmailProvider =
      user.app_metadata?.provider === 'email' ||
      (user.identities && user.identities.some((id) => id.provider === 'email'));

    // If user has an existing email password, validating the current password is STRICTLY required
    if (hasEmailProvider) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: 'Current password is required to update your password.' },
          { status: 400 }
        );
      }

      // Verify the current password against Supabase Auth
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email!,
        password: currentPassword,
      });

      if (verifyError) {
        return NextResponse.json(
          { error: 'Your current password is incorrect. Please try again.' },
          { status: 400 }
        );
      }
    }

    // Now update to the new password securely
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      return NextResponse.json(
        { error: updateError.message || 'Failed to update password.' },
        { status: 400 }
      );
    }

    // Record password change event in audit logs
    await logAuditEvent({
      actorUserId: user.id,
      action: 'USER_PASSWORD_CHANGED',
      resourceType: 'user_security',
      resourceId: user.id,
      metadata: {
        method: hasEmailProvider ? 'verified_old_password' : 'initial_oauth_password_setup',
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Your password has been updated successfully.',
    });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while updating your password.' },
      { status: 500 }
    );
  }
}
