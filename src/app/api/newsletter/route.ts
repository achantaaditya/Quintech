import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validations/newsletter';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validation = newsletterSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // Try to store in Supabase if configured
    try {
      const { createAdminClient } = await import('@/lib/supabase/admin');
      const supabase = createAdminClient();

      const { error } = await supabase.from('newsletter_subscribers').upsert(
        { email, is_active: true },
        { onConflict: 'email' }
      );

      if (error) {
        console.error('Newsletter subscription error:', error);
      }
    } catch {
      console.warn('Supabase not configured. Newsletter subscription not stored.');
    }

    return NextResponse.json({ success: true, message: 'Subscribed successfully!' });
  } catch (error) {
    console.error('Newsletter error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
