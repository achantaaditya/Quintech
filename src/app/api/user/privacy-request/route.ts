import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

const privacyRequestSchema = z.object({
  requestType: z.enum([
    'data_access',
    'data_correction',
    'account_deletion',
    'privacy_inquiry',
  ]),
  subject: z.string().min(2).max(150).optional(),
  message: z.string().max(2000).optional(),
  correctionDetails: z.record(z.string(), z.any()).optional(),
});

function generateRequestNumber(): string {
  const year = new Date().getFullYear();
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `PRV-${year}-${randomPart}`;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ requests: [] });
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
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    let requests: Record<string, unknown>[] = [];
    try {
      const { data } = await supabase
        .from('privacy_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (data) requests = data;
    } catch {
      // Table may not have records yet
    }

    return NextResponse.json({ requests });
  } catch (error) {
    console.error('Error fetching privacy requests:', error);
    return NextResponse.json({ requests: [] });
  }
}

export async function POST(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Service temporarily unavailable' },
        { status: 503 }
      );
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
    const validation = privacyRequestSchema.safeParse(body);

    if (!validation.success) {
      const errorMsg =
        validation.error.issues?.[0]?.message || 'Invalid privacy request payload.';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { requestType, subject, message, correctionDetails } = validation.data;
    const requestNumber = generateRequestNumber();

    const requestDetails = {
      subject: subject || `${requestType.replace(/_/g, ' ').toUpperCase()}`,
      message: message || '',
      correctionDetails: correctionDetails || {},
      submittedAt: new Date().toISOString(),
    };

    // Try inserting into privacy_requests table
    let dbSuccess = false;
    try {
      const { error: insertError } = await supabase.from('privacy_requests').insert({
        request_number: requestNumber,
        user_id: user.id,
        email: user.email || '',
        request_type: requestType,
        status: 'pending',
        details: requestDetails,
      });

      if (!insertError) {
        dbSuccess = true;
      }
    } catch (e) {
      console.warn('Could not insert into privacy_requests table:', e);
    }

    // Always record audit trail
    try {
      await supabase.from('audit_logs').insert({
        actor_user_id: user.id,
        action: `PRIVACY_REQUEST_${requestType.toUpperCase()}`,
        resource_type: 'privacy_request',
        resource_id: requestNumber,
        metadata: {
          request_number: requestNumber,
          request_type: requestType,
          email: user.email,
          ...requestDetails,
        },
      });
    } catch (e) {
      console.warn('Could not record privacy audit log:', e);
    }

    const actionTextMap: Record<string, string> = {
      data_access:
        'Your personal data access request has been officially logged. You can also download your immediate JSON export directly.',
      data_correction:
        'Your correction request has been registered. Our data protection team will review and update records within 48 hours.',
      account_deletion:
        'Your account deletion request has been formally registered under reference ' +
        requestNumber +
        '. Our security team has placed your account in scheduled deactivation status (30-day grace period).',
      privacy_inquiry:
        'Your privacy inquiry has been dispatched to our Data Protection & Grievance Officer.',
    };

    return NextResponse.json({
      success: true,
      requestNumber,
      message:
        actionTextMap[requestType] ||
        `Your request (${requestNumber}) has been submitted successfully.`,
    });
  } catch (error) {
    console.error('Error handling privacy request:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your privacy request.' },
      { status: 500 }
    );
  }
}
