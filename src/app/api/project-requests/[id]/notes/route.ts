import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';

const adminNoteSchema = z.object({
  note: z.string().min(2, 'Note cannot be empty').max(3000).trim(),
  authorName: z.string().max(100).default('Administrator'),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ error: 'Database service unavailable' }, { status: 503 });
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
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const adminClient = createAdminClient();
  const { data: adminRecord } = await adminClient
    .from('admin_users')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  const isAdmin = !!adminRecord || user.app_metadata?.role === 'admin';
  if (!isAdmin) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const validation = adminNoteSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid note content' },
        { status: 400 }
      );
    }

    const { note, authorName } = validation.data;

    const { data: noteRecord, error } = await adminClient
      .from('project_notes')
      .insert({
        project_request_id: id,
        note,
        author_id: user.id,
        author_name: authorName,
      })
      .select()
      .single();

    if (error) {
      console.error('Failed to save admin note:', error);
      return NextResponse.json({ error: 'Failed to record internal note' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      note: noteRecord,
      message: 'Internal note saved successfully',
    });
  } catch (error) {
    console.error('Error recording admin note:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
