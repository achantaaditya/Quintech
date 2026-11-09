import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import { checkRateLimit, logAuditEvent } from '@/lib/security';
import {
  sendProjectRequestAcknowledgement,
  sendProjectRequestAdminNotification,
} from '@/lib/email/send';

const projectRequestSchema = z.object({
  // Section A: Client Information
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100).trim(),
  email: z.string().email('Please enter a valid email address').toLowerCase().trim(),
  phone: z.string().min(5, 'Please enter a valid phone number').max(25).trim(),
  companyName: z.string().max(100).trim().optional().nullable(),
  designation: z.string().max(100).trim().optional().nullable(),
  country: z.string().min(2, 'Country is required').max(100).trim(),
  city: z.string().min(2, 'City is required').max(100).trim(),

  // Section B: Project Information
  projectName: z.string().min(3, 'Project name must be at least 3 characters').max(150).trim(),
  category: z.enum([
    'Website Development',
    'Web Application',
    'Mobile Application',
    'Artificial Intelligence / Machine Learning',
    'Generative AI / LLM Application',
    'Automation Solutions',
    'Cloud & SaaS Solutions',
    'Enterprise Software',
    'UI/UX Design',
    'Other',
  ]),
  description: z.string().min(20, 'Please provide a detailed description (at least 20 characters)').max(5000).trim(),
  problemStatement: z.string().max(3000).trim().optional().nullable(),
  objectives: z.string().max(3000).trim().optional().nullable(),
  targetAudience: z.string().max(2000).trim().optional().nullable(),
  expectedOutcome: z.string().max(3000).trim().optional().nullable(),

  // Section C: Technical Requirements
  preferredTechnologies: z.array(z.string()).default([]),
  technicalRequirements: z.string().max(5000).trim().optional().nullable(),
  integrations: z.string().max(2000).trim().optional().nullable(),
  referenceWebsites: z.string().max(2000).trim().optional().nullable(),
  additionalTechnicalNotes: z.string().max(3000).trim().optional().nullable(),

  // Section D: Budget & Timeline
  budget: z.enum([
    'Below ₹10,000',
    '₹10,000 – ₹25,000',
    '₹25,000 – ₹50,000',
    '₹50,000 – ₹1,00,000',
    'Above ₹1,00,000',
    'Not Yet Decided',
  ]),
  timeline: z.enum([
    'Less than 2 Weeks',
    '2–4 Weeks',
    '1–2 Months',
    '3–6 Months',
    'More than 6 Months',
    'Flexible',
  ]),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).default('Medium'),

  // Section E: Additional Information
  additionalComments: z.string().max(3000).trim().optional().nullable(),
  attachments: z
    .array(
      z.object({
        fileName: z.string(),
        filePath: z.string(),
        fileSize: z.number().optional(),
        fileType: z.string().optional(),
      })
    )
    .optional()
    .default([]),

  // Section F: Confirmation
  confirmAccurate: z.boolean().refine((val) => val === true, {
    message: 'You must confirm that the submitted information is accurate.',
  }),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms & Conditions and Privacy Policy.',
  }),
  authorizeContact: z.boolean().refine((val) => val === true, {
    message: 'You must authorize Quintech Technologies to contact you.',
  }),
});

async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) return null;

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
  } = await supabase.auth.getUser();

  return user;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Unknown';

  // Rate limiting: max 10 submissions per hour per IP
  const rateLimit = checkRateLimit(`project_request:${ip}`, 10, 60 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many project submissions. Please wait before submitting again.' },
      { status: 429 }
    );
  }

  // 1. Verify user authentication
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required. Please sign in to submit a project request.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const validation = projectRequestSchema.safeParse(body);

    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message || 'Invalid project submission data.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const data = validation.data;
    const adminClient = createAdminClient();

    // 2. Generate unique inquiry number: PRJ-2026-XXXX
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const inquiryNumber = `PRJ-2026-${randomSuffix}`;

    // 3. Compile full technical notes
    const combinedTechnicalReqs = [
      data.technicalRequirements ? `Requirements: ${data.technicalRequirements}` : null,
      data.integrations ? `Integrations: ${data.integrations}` : null,
      data.referenceWebsites ? `References: ${data.referenceWebsites}` : null,
      data.additionalTechnicalNotes ? `Notes: ${data.additionalTechnicalNotes}` : null,
    ]
      .filter(Boolean)
      .join('\n\n');

    // 4. Insert project request
    const { data: insertedRequest, error: insertError } = await adminClient
      .from('project_requests')
      .insert({
        inquiry_number: inquiryNumber,
        user_id: user.id,
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        company_name: data.companyName || null,
        designation: data.designation || null,
        country: data.country,
        city: data.city,
        project_name: data.projectName,
        category: data.category,
        description: data.description,
        problem_statement: data.problemStatement || null,
        objectives: data.objectives || null,
        target_audience: data.targetAudience || null,
        expected_outcome: data.expectedOutcome || null,
        technical_requirements: combinedTechnicalReqs || null,
        preferred_technologies: data.preferredTechnologies,
        integrations: data.integrations || null,
        budget: data.budget,
        timeline: data.timeline,
        priority: data.priority,
        additional_comments: data.additionalComments || null,
        status: 'Submitted',
      })
      .select()
      .single();

    if (insertError || !insertedRequest) {
      console.error('Failed to insert project request into Supabase:', insertError);
      return NextResponse.json(
        { error: 'Failed to record project request. Please try again.' },
        { status: 500 }
      );
    }

    // 5. Insert initial status history
    try {
      await adminClient.from('project_status_history').insert({
        project_request_id: insertedRequest.id,
        previous_status: null,
        new_status: 'Submitted',
        changed_by: user.id,
        notes: 'Project request registered by client via Project Request Portal.',
      });
    } catch (e) {
      console.warn('Status history insert error:', e);
    }

    // 6. Insert attachments if provided
    if (data.attachments && data.attachments.length > 0) {
      const attachmentRecords = data.attachments.map((att) => ({
        project_request_id: insertedRequest.id,
        file_name: att.fileName,
        file_path: att.filePath,
        file_size: att.fileSize || 0,
        file_type: att.fileType || 'application/octet-stream',
        uploaded_by: user.id,
      }));

      try {
        await adminClient.from('project_attachments').insert(attachmentRecords);
      } catch (attErr) {
        console.warn('Attachment insert warning:', attErr);
      }
    }

    // 7. Audit log event
    await logAuditEvent({
      actorUserId: user.id,
      action: 'PROJECT_REQUEST_SUBMITTED',
      resourceType: 'project_requests',
      resourceId: insertedRequest.id,
      metadata: {
        inquiryNumber,
        projectName: data.projectName,
        category: data.category,
        budget: data.budget,
        timeline: data.timeline,
        ip,
        userAgent,
      },
    });

    // 8. Send transactional email notifications
    const emailPayload = {
      inquiryNumber,
      projectName: data.projectName,
      category: data.category,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      companyName: data.companyName || undefined,
      budget: data.budget,
      timeline: data.timeline,
      priority: data.priority,
      description: data.description,
    };

    // Acknowledgment to user
    sendProjectRequestAcknowledgement(emailPayload).catch((err) =>
      console.warn('Project acknowledgement email error:', err)
    );

    // Notification to Quintech administration team
    sendProjectRequestAdminNotification(emailPayload).catch((err) =>
      console.warn('Project admin notification email error:', err)
    );

    return NextResponse.json({
      success: true,
      inquiryNumber,
      id: insertedRequest.id,
      message: 'Your project request has been successfully submitted!',
    });
  } catch (error) {
    console.error('Project submission server error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your project request.' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const adminClient = createAdminClient();

  // Check if current user is an admin
  const { data: adminRecord } = await adminClient
    .from('admin_users')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  const isAdmin = !!adminRecord || user.app_metadata?.role === 'admin';

  try {
    let query = adminClient.from('project_requests').select(`
      *,
      project_attachments (*),
      project_updates (*),
      project_status_history (*)
    `);

    // If not admin, restrict strictly to current user's records
    if (!isAdmin) {
      query = query.eq('user_id', user.id);
    } else {
      // Optional admin filters
      const status = searchParams.get('status');
      const category = searchParams.get('category');
      const search = searchParams.get('search');

      if (status && status !== 'All') {
        query = query.eq('status', status);
      }
      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      if (search) {
        query = query.or(
          `inquiry_number.ilike.%${search}%,project_name.ilike.%${search}%,full_name.ilike.%${search}%,email.ilike.%${search}%`
        );
      }
    }

    const { data: requests, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch project requests:', error);
      return NextResponse.json({ error: 'Failed to fetch project requests' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      requests: requests || [],
      isAdmin,
    });
  } catch (error) {
    console.error('Error fetching project requests:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
