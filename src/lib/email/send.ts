import { Resend } from 'resend';

let resendClient: Resend | null = null;

function getResendClient(): Resend | null {
  if (resendClient) return resendClient;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      'RESEND_API_KEY is not configured. Email sending is disabled. Set RESEND_API_KEY in your environment variables.'
    );
    return null;
  }

  resendClient = new Resend(apiKey);
  return resendClient;
}

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'noreply@quintech.tech';
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || '';

interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendEmail(options: SendEmailOptions): Promise<{ success: boolean; error?: string }> {
  const client = getResendClient();

  if (!client) {
    return {
      success: false,
      error: 'Email service is not configured. Please set RESEND_API_KEY environment variable.',
    };
  }

  try {
    await client.emails.send({
      from: `QUINTECH TECHNOLOGIES <${FROM_EMAIL}>`,
      to: Array.isArray(options.to) ? options.to : [options.to],
      subject: options.subject,
      html: options.html,
      replyTo: options.replyTo,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    };
  }
}

export async function sendEnquiryAcknowledgement(
  name: string,
  email: string,
  enquiryNumber: string
) {
  return sendEmail({
    to: email,
    subject: `Enquiry Received - ${enquiryNumber} | QUINTECH TECHNOLOGIES`,
    html: enquiryAcknowledgementTemplate(name, enquiryNumber),
  });
}

export async function sendEnquiryAdminNotification(
  name: string,
  email: string,
  subject: string,
  enquiryNumber: string
) {
  if (!ADMIN_EMAIL) return { success: false, error: 'Admin email not configured' };

  return sendEmail({
    to: ADMIN_EMAIL,
    subject: `New Enquiry: ${subject} - ${enquiryNumber}`,
    html: adminEnquiryNotificationTemplate(name, email, subject, enquiryNumber),
    replyTo: email,
  });
}

export async function sendApplicationAcknowledgement(
  name: string,
  email: string,
  referenceId: string,
  position: string
) {
  return sendEmail({
    to: email,
    subject: `Application Received - ${referenceId} | QUINTECH TECHNOLOGIES`,
    html: applicationAcknowledgementTemplate(name, referenceId, position),
  });
}

export async function sendApplicationAdminNotification(
  name: string,
  email: string,
  position: string,
  referenceId: string
) {
  if (!ADMIN_EMAIL) return { success: false, error: 'Admin email not configured' };

  return sendEmail({
    to: ADMIN_EMAIL,
    subject: `New Application: ${position} - ${referenceId}`,
    html: adminApplicationNotificationTemplate(name, email, position, referenceId),
    replyTo: email,
  });
}

// ==================== Email Templates ====================

function emailWrapper(content: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background-color:#111827;border-radius:12px;overflow:hidden;margin-top:20px;margin-bottom:20px;">
        <!-- Header -->
        <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);padding:32px 24px;text-align:center;border-bottom:2px solid #2563eb;">
          <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:2px;">QUINTECH</h1>
          <p style="margin:4px 0 0;color:#3b82f6;font-size:12px;letter-spacing:3px;text-transform:uppercase;">Technologies</p>
        </div>
        <!-- Content -->
        <div style="padding:32px 24px;">
          ${content}
        </div>
        <!-- Footer -->
        <div style="background-color:#0f172a;padding:24px;text-align:center;border-top:1px solid #1e293b;">
          <p style="margin:0;color:#64748b;font-size:12px;">&copy; ${new Date().getFullYear()} QUINTECH TECHNOLOGIES. All rights reserved.</p>
          <p style="margin:8px 0 0;color:#475569;font-size:11px;">This is an automated message. Please do not reply directly to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

function enquiryAcknowledgementTemplate(name: string, enquiryNumber: string): string {
  return emailWrapper(`
    <h2 style="color:#ffffff;font-size:20px;margin:0 0 16px;">Thank You, ${name}!</h2>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 16px;">
      We have received your enquiry and our team will review it shortly. Here are your details:
    </p>
    <div style="background-color:#0f172a;border-radius:8px;padding:16px;margin:16px 0;border-left:4px solid #2563eb;">
      <p style="color:#3b82f6;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin:0 0 4px;">Enquiry Reference</p>
      <p style="color:#ffffff;font-size:18px;font-weight:600;margin:0;">${enquiryNumber}</p>
    </div>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:16px 0;">
      Our team typically responds within 1-2 business days. Please save your reference number for future correspondence.
    </p>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:16px 0 0;">
      Best regards,<br/>
      <strong style="color:#ffffff;">QUINTECH TECHNOLOGIES Team</strong>
    </p>
  `);
}

function adminEnquiryNotificationTemplate(
  name: string,
  email: string,
  subject: string,
  enquiryNumber: string
): string {
  return emailWrapper(`
    <h2 style="color:#ffffff;font-size:20px;margin:0 0 16px;">New Enquiry Received</h2>
    <div style="background-color:#0f172a;border-radius:8px;padding:16px;margin:16px 0;">
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Reference</td><td style="color:#3b82f6;padding:8px 0;font-size:13px;font-weight:600;">${enquiryNumber}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Name</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${name}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Email</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${email}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Subject</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${subject}</td></tr>
      </table>
    </div>
    <p style="color:#94a3b8;font-size:14px;">Review this enquiry in the <a href="${process.env.NEXT_PUBLIC_SITE_URL || ''}/admin/enquiries" style="color:#3b82f6;">admin dashboard</a>.</p>
  `);
}

function applicationAcknowledgementTemplate(name: string, referenceId: string, position: string): string {
  return emailWrapper(`
    <h2 style="color:#ffffff;font-size:20px;margin:0 0 16px;">Application Received!</h2>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 16px;">
      Dear ${name}, thank you for your interest in joining QUINTECH TECHNOLOGIES. We have received your application for the <strong style="color:#ffffff;">${position}</strong> position.
    </p>
    <div style="background-color:#0f172a;border-radius:8px;padding:16px;margin:16px 0;border-left:4px solid #22d3ee;">
      <p style="color:#22d3ee;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin:0 0 4px;">Application Reference</p>
      <p style="color:#ffffff;font-size:18px;font-weight:600;margin:0;">${referenceId}</p>
    </div>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:16px 0;">
      Our recruitment team will review your application carefully. If your profile matches our requirements, we will reach out to schedule the next steps.
    </p>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:16px 0 0;">
      Best regards,<br/>
      <strong style="color:#ffffff;">QUINTECH TECHNOLOGIES Recruitment Team</strong>
    </p>
  `);
}

function adminApplicationNotificationTemplate(
  name: string,
  email: string,
  position: string,
  referenceId: string
): string {
  return emailWrapper(`
    <h2 style="color:#ffffff;font-size:20px;margin:0 0 16px;">New Job Application</h2>
    <div style="background-color:#0f172a;border-radius:8px;padding:16px;margin:16px 0;">
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Reference</td><td style="color:#22d3ee;padding:8px 0;font-size:13px;font-weight:600;">${referenceId}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Applicant</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${name}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Email</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${email}</td></tr>
        <tr><td style="color:#64748b;padding:8px 0;font-size:13px;">Position</td><td style="color:#ffffff;padding:8px 0;font-size:13px;">${position}</td></tr>
      </table>
    </div>
    <p style="color:#94a3b8;font-size:14px;">Review this application in the <a href="${process.env.NEXT_PUBLIC_SITE_URL || ''}/admin/applications" style="color:#3b82f6;">admin dashboard</a>.</p>
  `);
}
