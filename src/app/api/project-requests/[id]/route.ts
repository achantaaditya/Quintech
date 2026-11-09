import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import { logAuditEvent } from '@/lib/security';

async function getAuthAndRole() {
  const cookieStore = await cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) return { user: null, isAdmin: false };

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

  if (!user) return { user: null, isAdmin: false };

  const adminClient = createAdminClient();
  const { data: adminRecord } = await adminClient
    .from('admin_users')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  const isAdmin = !!adminRecord || user.app_metadata?.role === 'admin';

  return { user, isAdmin };
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { user, isAdmin } = await getAuthAndRole();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { id } = await params;
  const adminClient = createAdminClient();

  try {
    const { data: projectRequest, error } = await adminClient
      .from('project_requests')
      .select(`
        *,
        project_attachments (*),
        project_status_history (*),
        project_updates (*)
      `)
      .eq('id', id)
      .single();

    if (error || !projectRequest) {
      return NextResponse.json({ error: 'Project request not found' }, { status: 404 });
    }

    // Access control: only the owner or an admin can view
    if (projectRequest.user_id !== user.id && !isAdmin) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // If admin, also fetch confidential internal notes
    let internalNotes: unknown[] = [];
    if (isAdmin) {
      const { data: notes } = await adminClient
        .from('project_notes')
        .select('*')
        .eq('project_request_id', id)
        .order('created_at', { ascending: false });
      internalNotes = notes || [];
    }

    return NextResponse.json({
      success: true,
      request: {
        ...projectRequest,
        internalNotes: isAdmin ? internalNotes : undefined,
      },
      isAdmin,
    });
  } catch (error) {
    console.error('Error fetching project request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

const updateStatusSchema = z.object({
  status: z
    .enum([
      'Submitted',
      'Under Review',
      'Requirements Discussion',
      'Proposal Sent',
      'Approved',
      'In Progress',
      'Completed',
      'Rejected / Closed',
    ])
    .optional(),
  assignedTo: z.string().max(100).optional().nullable(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  statusNotes: z.string().max(1000).optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { user, isAdmin } = await getAuthAndRole();
  if (!user || !isAdmin) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const { id } = await params;
  const adminClient = createAdminClient();

  try {
    const body = await request.json();
    const validation = updateStatusSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid input data' },
        { status: 400 }
      );
    }

    const { status, assignedTo, priority, statusNotes } = validation.data;

    // Fetch existing request to compare previous status
    const { data: existing, error: fetchErr } = await adminClient
      .from('project_requests')
      .select('status, inquiry_number')
      .eq('id', id)
      .single();

    if (fetchErr || !existing) {
      return NextResponse.json({ error: 'Project request not found' }, { status: 404 });
    }

    const updatePayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (status) updatePayload.status = status;
    if (assignedTo !== undefined) updatePayload.assigned_to = assignedTo;
    if (priority) updatePayload.priority = priority;

    const { data: updated, error: updateErr } = await adminClient
      .from('project_requests')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single();

    if (updateErr) {
      return NextResponse.json({ error: 'Failed to update project request' }, { status: 500 });
    }

    // Record status history if status changed
    if (status && status !== existing.status) {
      await adminClient.from('project_status_history').insert({
        project_request_id: id,
        previous_status: existing.status,
        new_status: status,
        changed_by: user.id,
        notes: statusNotes || `Status updated from ${existing.status} to ${status}`,
      });
    }

    // Audit log
    await logAuditEvent({
      actorUserId: user.id,
      action: 'PROJECT_REQUEST_UPDATED',
      resourceType: 'project_requests',
      resourceId: id,
      metadata: {
        inquiryNumber: existing.inquiry_number,
        previousStatus: existing.status,
        newStatus: status,
        assignedTo,
      },
    });

    return NextResponse.json({
      success: true,
      request: updated,
      message: 'Project request updated successfully',
    });
  } catch (error) {
    console.error('Error updating project request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
