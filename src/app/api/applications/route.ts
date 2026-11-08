import { NextRequest, NextResponse } from 'next/server';
import { applicationFormSchema, MAX_RESUME_SIZE, ALLOWED_RESUME_TYPES } from '@/lib/validations/application';
import { generateId } from '@/lib/utils';
import { sendApplicationAcknowledgement, sendApplicationAdminNotification } from '@/lib/email/send';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Extract form fields
    const fields = {
      full_name: formData.get('full_name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      college: formData.get('college') as string,
      education: formData.get('education') as string,
      department: formData.get('department') as string,
      technical_skills: formData.get('technical_skills') as string,
      position: formData.get('position') as string,
      linkedin_url: formData.get('linkedin_url') as string || '',
      github_url: formData.get('github_url') as string || '',
      cover_letter: formData.get('cover_letter') as string || '',
    };

    const resume = formData.get('resume') as File | null;
    const jobId = formData.get('job_id') as string;

    // Validate form fields
    const validation = applicationFormSchema.safeParse(fields);
    if (!validation.success) {
      const errors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) errors[issue.path[0] as string] = issue.message;
      });
      return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 });
    }

    // Validate resume
    if (!resume) {
      return NextResponse.json(
        { error: 'Validation failed', errors: { resume: 'Resume is required' } },
        { status: 400 }
      );
    }

    if (resume.size > MAX_RESUME_SIZE) {
      return NextResponse.json(
        { error: 'Validation failed', errors: { resume: 'Resume must be less than 5MB' } },
        { status: 400 }
      );
    }

    if (!ALLOWED_RESUME_TYPES.includes(resume.type)) {
      return NextResponse.json(
        { error: 'Validation failed', errors: { resume: 'Resume must be a PDF or DOC/DOCX file' } },
        { status: 400 }
      );
    }

    const referenceId = generateId('APP');
    const data = validation.data;
    let resumeUrl = '';

    // Try to upload resume and store application in Supabase
    try {
      const { createAdminClient } = await import('@/lib/supabase/admin');
      const supabase = createAdminClient();

      // Upload resume
      const fileExt = resume.name.split('.').pop();
      const fileName = `${referenceId}_${Date.now()}.${fileExt}`;
      const buffer = Buffer.from(await resume.arrayBuffer());

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(fileName, buffer, {
          contentType: resume.type,
          upsert: false,
        });

      if (uploadError) {
        console.error('Resume upload error:', uploadError);
      } else {
        resumeUrl = uploadData.path;
      }

      // Store application
      const { error: insertError } = await supabase.from('job_applications').insert({
        reference_id: referenceId,
        job_id: jobId || null,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        college: data.college,
        education: data.education,
        department: data.department,
        technical_skills: data.technical_skills.split(',').map(s => s.trim()),
        position: data.position,
        linkedin_url: data.linkedin_url || null,
        github_url: data.github_url || null,
        resume_url: resumeUrl,
        cover_letter: data.cover_letter || null,
        status: 'received',
      });

      if (insertError) {
        console.error('Application insert error:', insertError);
      }
    } catch {
      console.warn('Supabase not configured. Application not stored in database.');
    }

    // Send emails
    sendApplicationAcknowledgement(data.full_name, data.email, referenceId, data.position).catch(console.error);
    sendApplicationAdminNotification(data.full_name, data.email, data.position, referenceId).catch(console.error);

    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Application submitted successfully.',
    });
  } catch (error) {
    console.error('Application error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}
