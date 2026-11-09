-- ============================================================
-- QUINTECH TECHNOLOGIES: PROJECT REQUESTS & CLIENT ONBOARDING
-- Migration: 006_project_requests.sql
-- ============================================================

-- ============================================================
-- 1. PROJECT REQUESTS TABLE
-- Master project inquiries submitted by clients / authenticated users
-- ============================================================
CREATE TABLE IF NOT EXISTS public.project_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_number TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  designation TEXT,
  country TEXT,
  city TEXT,
  project_name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  problem_statement TEXT,
  objectives TEXT,
  target_audience TEXT,
  expected_outcome TEXT,
  technical_requirements TEXT,
  preferred_technologies TEXT[] DEFAULT '{}',
  integrations TEXT,
  budget TEXT NOT NULL,
  timeline TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  additional_comments TEXT,
  status TEXT NOT NULL DEFAULT 'Submitted' CHECK (
    status IN (
      'Submitted',
      'Under Review',
      'Requirements Discussion',
      'Proposal Sent',
      'Approved',
      'In Progress',
      'Completed',
      'Rejected / Closed'
    )
  ),
  assigned_to TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_project_requests_user ON public.project_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_project_requests_inquiry ON public.project_requests(inquiry_number);
CREATE INDEX IF NOT EXISTS idx_project_requests_status ON public.project_requests(status);
CREATE INDEX IF NOT EXISTS idx_project_requests_category ON public.project_requests(category);
CREATE INDEX IF NOT EXISTS idx_project_requests_created ON public.project_requests(created_at DESC);

-- Enable RLS
ALTER TABLE public.project_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own project requests" ON public.project_requests;
DROP POLICY IF EXISTS "Users can insert own project requests" ON public.project_requests;
DROP POLICY IF EXISTS "Admins can manage all project requests" ON public.project_requests;

CREATE POLICY "Users can read own project requests"
  ON public.project_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own project requests"
  ON public.project_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage all project requests"
  ON public.project_requests FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 2. PROJECT ATTACHMENTS TABLE
-- Technical specifications, documents, and reference assets
-- ============================================================
CREATE TABLE IF NOT EXISTS public.project_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_request_id UUID NOT NULL REFERENCES public.project_requests(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER,
  file_type TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_attachments_req ON public.project_attachments(project_request_id);

ALTER TABLE public.project_attachments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own project attachments" ON public.project_attachments;
DROP POLICY IF EXISTS "Users can upload own project attachments" ON public.project_attachments;
DROP POLICY IF EXISTS "Admins can manage all project attachments" ON public.project_attachments;

CREATE POLICY "Users can read own project attachments"
  ON public.project_attachments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.project_requests pr
      WHERE pr.id = project_attachments.project_request_id
      AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can upload own project attachments"
  ON public.project_attachments FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.project_requests pr
      WHERE pr.id = project_attachments.project_request_id
      AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all project attachments"
  ON public.project_attachments FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 3. PROJECT STATUS HISTORY TABLE
-- Audit log of inquiry lifecycle progression
-- ============================================================
CREATE TABLE IF NOT EXISTS public.project_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_request_id UUID NOT NULL REFERENCES public.project_requests(id) ON DELETE CASCADE,
  previous_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_status_history_req ON public.project_status_history(project_request_id);

ALTER TABLE public.project_status_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read status history for own projects" ON public.project_status_history;
DROP POLICY IF EXISTS "Admins can manage all project status history" ON public.project_status_history;

CREATE POLICY "Users can read status history for own projects"
  ON public.project_status_history FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.project_requests pr
      WHERE pr.id = project_status_history.project_request_id
      AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all project status history"
  ON public.project_status_history FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 4. PROJECT CLIENT UPDATES TABLE
-- Updates from Quintech engineering team visible to the client
-- ============================================================
CREATE TABLE IF NOT EXISTS public.project_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_request_id UUID NOT NULL REFERENCES public.project_requests(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  author_name TEXT NOT NULL DEFAULT 'Quintech Project Team',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_updates_req ON public.project_updates(project_request_id);

ALTER TABLE public.project_updates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read updates for own projects" ON public.project_updates;
DROP POLICY IF EXISTS "Admins can manage all project updates" ON public.project_updates;

CREATE POLICY "Users can read updates for own projects"
  ON public.project_updates FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.project_requests pr
      WHERE pr.id = project_updates.project_request_id
      AND pr.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all project updates"
  ON public.project_updates FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 5. PROJECT INTERNAL NOTES TABLE
-- Confidential administrator-only notes
-- ============================================================
CREATE TABLE IF NOT EXISTS public.project_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_request_id UUID NOT NULL REFERENCES public.project_requests(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_notes_req ON public.project_notes(project_request_id);

ALTER TABLE public.project_notes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can manage all project internal notes" ON public.project_notes;

CREATE POLICY "Admins can manage all project internal notes"
  ON public.project_notes FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 6. AUTOMATIC UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_project_request_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tr_project_requests_updated_at ON public.project_requests;
CREATE TRIGGER tr_project_requests_updated_at
  BEFORE UPDATE ON public.project_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_project_request_updated_at();
