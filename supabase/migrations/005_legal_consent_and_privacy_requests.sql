-- ============================================================
-- QUINTECH TECHNOLOGIES: LEGAL CONSENT & PRIVACY REQUESTS
-- Migration: 005_legal_consent_and_privacy_requests.sql
-- ============================================================

-- ============================================================
-- 1. USER CONSENT LOGS TABLE
-- Tracks acceptance of Terms & Conditions and Privacy Policy
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_consents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  terms_version TEXT NOT NULL DEFAULT '2026.1',
  privacy_version TEXT NOT NULL DEFAULT '2026.1',
  marketing_consent BOOLEAN NOT NULL DEFAULT FALSE,
  ip_address TEXT,
  user_agent TEXT,
  consented_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_consents_user ON public.user_consents(user_id);
CREATE INDEX IF NOT EXISTS idx_user_consents_email ON public.user_consents(email);
CREATE INDEX IF NOT EXISTS idx_user_consents_date ON public.user_consents(consented_at DESC);

-- Enable RLS
ALTER TABLE public.user_consents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own consent logs" ON public.user_consents;
DROP POLICY IF EXISTS "Users can insert own consent logs" ON public.user_consents;
DROP POLICY IF EXISTS "Admins can manage all consent logs" ON public.user_consents;

CREATE POLICY "Users can read own consent logs"
  ON public.user_consents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own consent logs"
  ON public.user_consents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage all consent logs"
  ON public.user_consents FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- 2. PRIVACY REQUESTS TABLE
-- Tracks Data Subject Access Requests (DSAR), corrections & deletions
-- ============================================================
CREATE TABLE IF NOT EXISTS public.privacy_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_number TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  email TEXT NOT NULL,
  request_type TEXT NOT NULL CHECK (request_type IN ('data_access', 'data_correction', 'account_deletion', 'privacy_inquiry')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'rejected')),
  details JSONB DEFAULT '{}'::JSONB,
  resolution_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_privacy_requests_user ON public.privacy_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_privacy_requests_type ON public.privacy_requests(request_type);
CREATE INDEX IF NOT EXISTS idx_privacy_requests_status ON public.privacy_requests(status);
CREATE INDEX IF NOT EXISTS idx_privacy_requests_date ON public.privacy_requests(created_at DESC);

-- Enable RLS
ALTER TABLE public.privacy_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own privacy requests" ON public.privacy_requests;
DROP POLICY IF EXISTS "Users can create privacy requests" ON public.privacy_requests;
DROP POLICY IF EXISTS "Admins can manage all privacy requests" ON public.privacy_requests;

CREATE POLICY "Users can read own privacy requests"
  ON public.privacy_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create privacy requests"
  ON public.privacy_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage all privacy requests"
  ON public.privacy_requests FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
