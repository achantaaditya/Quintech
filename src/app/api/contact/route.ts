import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations/contact';
import { generateId } from '@/lib/utils';
import { sendEnquiryAcknowledgement, sendEnquiryAdminNotification } from '@/lib/email/send';

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // max requests per window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.lastReset > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  record.count++;
  return false;
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Validate with Zod
    const validation = contactFormSchema.safeParse(body);
    if (!validation.success) {
      const errors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errors[issue.path[0] as string] = issue.message;
        }
      });
      return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 });
    }

    const data = validation.data;
    const enquiryNumber = generateId('ENQ');

    // Try to store in Supabase if configured
    let stored = false;
    try {
      const { createAdminClient } = await import('@/lib/supabase/admin');
      const supabase = createAdminClient();

      const { error } = await supabase.from('contact_enquiries').insert({
        enquiry_number: enquiryNumber,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        service_interested: data.service_interested || null,
        budget: data.budget || null,
        subject: data.subject,
        message: data.message,
        status: 'new',
      });

      if (!error) stored = true;
    } catch {
      // Supabase not configured - continue without storing
      console.warn('Supabase not configured. Enquiry not stored in database.');
    }

    // Send emails (non-blocking)
    sendEnquiryAcknowledgement(data.full_name, data.email, enquiryNumber).catch(console.error);
    sendEnquiryAdminNotification(data.full_name, data.email, data.subject, enquiryNumber).catch(console.error);

    return NextResponse.json({
      success: true,
      enquiryNumber,
      stored,
      message: 'Enquiry submitted successfully.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}
