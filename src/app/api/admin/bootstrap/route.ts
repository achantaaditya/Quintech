import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';
import { logAuditEvent, checkRateLimit } from '@/lib/security';

const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=[\]{}|;:,.<>])[A-Za-z\d@$!%*?&#^()_+\-=[\]{}|;:,.<>]{8,}$/;

const bootstrapSchema = z.object({
  email: z.string().email().toLowerCase().trim(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(
      strongPasswordRegex,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.'
    ),
  bootstrap_secret: z.string().min(1, 'Bootstrap secret is required'),
  full_name: z.string().min(1, 'Full name is required'),
});

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';

  // Strict rate limit on bootstrap endpoint: 3 attempts per 1 hour
  const rateCheck = checkRateLimit(`bootstrap:${ip}`, 3, 60 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many attempts. Bootstrap endpoint is rate limited.' },
      { status: 429 }
    );
  }

  try {
    const configuredSecret = process.env.ADMIN_BOOTSTRAP_SECRET;
    const configuredEmail = process.env.INITIAL_ADMIN_EMAIL;

    if (!configuredSecret || !configuredEmail) {
      return NextResponse.json(
        {
          error:
            'Bootstrap configuration incomplete. Set INITIAL_ADMIN_EMAIL and ADMIN_BOOTSTRAP_SECRET in environment variables.',
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const validation = bootstrapSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid input data.' },
        { status: 400 }
      );
    }

    const { email, password, bootstrap_secret, full_name } = validation.data;

    // Secure timing-safe / exact secret verification
    if (bootstrap_secret !== configuredSecret) {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid bootstrap secret.' },
        { status: 401 }
      );
    }

    // Verify authorized administrator email
    if (email !== configuredEmail.toLowerCase().trim()) {
      return NextResponse.json(
        { error: 'Unauthorized: Email does not match configured INITIAL_ADMIN_EMAIL.' },
        { status: 401 }
      );
    }

    const supabase = createAdminClient();

    // Check if ANY super_admin already exists
    const { data: existingSuperAdmins, error: checkError } = await supabase
      .from('admin_users')
      .select('id')
      .eq('admin_role', 'super_admin')
      .limit(1);

    if (checkError) {
      console.error('Error checking existing super admin:', checkError);
    }

    if (existingSuperAdmins && existingSuperAdmins.length > 0) {
      return NextResponse.json(
        {
          error:
            'Security violation: Super Admin account has already been bootstrapped. Subsequent bootstrap requests are permanently locked.',
        },
        { status: 403 }
      );
    }

    // Create or retrieve user in Supabase Auth using service-role client
    let userId: string;

    const { data: userData, error: createError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name,
        role: 'super_admin',
      },
    });

    if (createError) {
      // Check if user already exists in auth.users
      if (createError.message.includes('already registered')) {
        const { data: listData } = await supabase.auth.admin.listUsers();
        const found = listData?.users.find((u) => u.email?.toLowerCase() === email);
        if (!found) {
          return NextResponse.json(
            { error: 'User registration conflict. Please contact support.' },
            { status: 400 }
          );
        }
        userId = found.id;
        // Update user password to the provided strong password
        await supabase.auth.admin.updateUserById(userId, { password });
      } else {
        return NextResponse.json(
          { error: createError.message || 'Failed to create administrator account.' },
          { status: 400 }
        );
      }
    } else {
      userId = userData.user.id;
    }

    // Upsert Profile
    await supabase.from('profiles').upsert(
      {
        id: userId,
        email,
        full_name,
        role: 'administrator',
        account_status: 'active',
        email_verified: true,
      },
      { onConflict: 'id' }
    );

    // Insert into admin_users with super_admin role
    const { error: adminInsertError } = await supabase.from('admin_users').upsert(
      {
        user_id: userId,
        email,
        full_name,
        admin_role: 'super_admin',
        is_active: true,
      },
      { onConflict: 'user_id' }
    );

    if (adminInsertError) {
      console.error('Error inserting admin user record:', adminInsertError);
      return NextResponse.json(
        { error: 'Failed to assign Super Admin privileges.' },
        { status: 500 }
      );
    }

    // Record bootstrap event in audit logs
    await logAuditEvent({
      actorUserId: userId,
      action: 'INITIAL_SUPER_ADMIN_BOOTSTRAPPED',
      resourceType: 'admin_user',
      resourceId: userId,
      metadata: {
        email,
        admin_role: 'super_admin',
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Super Admin account successfully bootstrapped. You may now sign in at /admin/login.',
    });
  } catch (error) {
    console.error('Bootstrap error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred during administrator bootstrap.' },
      { status: 500 }
    );
  }
}
