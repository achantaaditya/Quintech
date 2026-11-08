import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

const preferencesSchema = z.object({
  emailNotifications: z.boolean().optional(),
  securityAlerts: z.boolean().optional(),
  productUpdates: z.boolean().optional(),
  theme: z.enum(['light', 'dark', 'system']).optional(),
});

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({
        preferences: {
          emailNotifications: true,
          securityAlerts: true,
          productUpdates: true,
          theme: 'system',
        },
      });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    let preferences = {
      emailNotifications: true,
      securityAlerts: true,
      productUpdates: true,
      theme: 'system',
    };

    // Check user_metadata
    if (user.user_metadata?.preferences) {
      preferences = {
        ...preferences,
        ...user.user_metadata.preferences,
      };
    }

    // Try checking user_preferences table if present
    try {
      const { data: dbPrefs } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (dbPrefs) {
        preferences = {
          emailNotifications: dbPrefs.email_notifications ?? preferences.emailNotifications,
          securityAlerts: dbPrefs.security_alerts ?? preferences.securityAlerts,
          productUpdates: dbPrefs.product_updates ?? preferences.productUpdates,
          theme: dbPrefs.theme ?? preferences.theme,
        };
      }
    } catch {
      // Table may not exist yet, fallback is user metadata
    }

    return NextResponse.json({ preferences });
  } catch (error) {
    console.error('Error fetching preferences:', error);
    return NextResponse.json({
      preferences: {
        emailNotifications: true,
        securityAlerts: true,
        productUpdates: true,
        theme: 'system',
      },
    });
  }
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Service not configured' }, { status: 503 });
    }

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
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const validation = preferencesSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: 'Invalid preferences payload' }, { status: 400 });
    }

    const updates = validation.data;
    const currentPrefs = user.user_metadata?.preferences || {
      emailNotifications: true,
      securityAlerts: true,
      productUpdates: true,
      theme: 'system',
    };

    const newPrefs = {
      ...currentPrefs,
      ...updates,
    };

    // Update user_metadata in Supabase Auth
    try {
      await supabase.auth.updateUser({
        data: { preferences: newPrefs },
      });
    } catch (e) {
      console.warn('Could not update metadata preferences:', e);
    }

    // Try updating user_preferences table if present
    try {
      await supabase.from('user_preferences').upsert({
        user_id: user.id,
        email_notifications: newPrefs.emailNotifications,
        security_alerts: newPrefs.securityAlerts,
        product_updates: newPrefs.productUpdates,
        theme: newPrefs.theme,
        updated_at: new Date().toISOString(),
      });
    } catch {
      // Non-fatal
    }

    return NextResponse.json({
      success: true,
      message: 'Preferences updated successfully.',
      preferences: newPrefs,
    });
  } catch (error) {
    console.error('Error updating preferences:', error);
    return NextResponse.json({ error: 'Failed to update preferences' }, { status: 500 });
  }
}
