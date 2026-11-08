import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({
        google: false,
        azure: false,
        github: false,
        email: false,
        error: 'Supabase credentials not configured.',
      });
    }

    const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: {
        apikey: supabaseAnonKey,
      },
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      return NextResponse.json({
        google: false,
        azure: false,
        github: false,
        email: true,
      });
    }

    const data = await res.json();
    const external = data?.external || {};

    return NextResponse.json({
      google: Boolean(external.google),
      azure: Boolean(external.azure),
      github: Boolean(external.github),
      email: Boolean(external.email ?? true),
      phone: Boolean(external.phone),
      smsProvider: data?.sms_provider || null,
      supabaseCallbackUrl: `${supabaseUrl}/auth/v1/callback`,
    });
  } catch (error) {
    console.error('Error fetching auth provider settings:', error);
    return NextResponse.json({
      google: false,
      azure: false,
      github: false,
      email: true,
    });
  }
}
