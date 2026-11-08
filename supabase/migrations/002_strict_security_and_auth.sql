-- ============================================================
-- QUINTECH TECHNOLOGIES: STRICT AUTHENTICATION & SECURITY MIGRATION
-- Migration: 002_strict_security_and_auth.sql
-- ============================================================

-- Ensure pgcrypto is available for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. PROFILES TABLE (Enhanced with security status & role)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'client', 'employee', 'administrator')),
  account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'pending')),
  email_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- If profiles table already existed from migration 001, alter columns safely
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'phone') THEN
    ALTER TABLE profiles ADD COLUMN phone TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'role') THEN
    ALTER TABLE profiles ADD COLUMN role TEXT NOT NULL DEFAULT 'user';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'account_status') THEN
    ALTER TABLE profiles ADD COLUMN account_status TEXT NOT NULL DEFAULT 'active';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'email_verified') THEN
    ALTER TABLE profiles ADD COLUMN email_verified BOOLEAN DEFAULT FALSE;
  END IF;
END $$;

-- ============================================================
-- 2. ADMIN USERS TABLE (Strict Role Hierarchy)
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  admin_role TEXT NOT NULL CHECK (admin_role IN ('super_admin', 'administrator', 'content_manager')) DEFAULT 'administrator',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- If admin_users had 'role' column from migration 001, harmonize with 'admin_role'
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'admin_users' AND column_name = 'role') 
     AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'admin_users' AND column_name = 'admin_role') THEN
    ALTER TABLE admin_users RENAME COLUMN role TO admin_role;
  END IF;
END $$;

-- ============================================================
-- 3. LOGIN ACTIVITY TABLE (Security Monitoring - No sensitive data)
-- ============================================================
CREATE TABLE IF NOT EXISTS login_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  email TEXT,
  login_time TIMESTAMPTZ DEFAULT NOW(),
  login_status TEXT NOT NULL CHECK (login_status IN ('success', 'failed')),
  authentication_method TEXT NOT NULL DEFAULT 'password',
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_login_activity_user ON login_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_login_activity_time ON login_activity(login_time DESC);
CREATE INDEX IF NOT EXISTS idx_login_activity_status ON login_activity(login_status);

-- ============================================================
-- 4. AUDIT LOGS TABLE (Administrative Actions Tracking)
-- ============================================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::JSONB
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_time ON audit_logs(timestamp DESC);

-- ============================================================
-- 5. SECURITY DEFINER HELPER FUNCTIONS (Trusted Server Logic)
-- ============================================================

-- Function: Check if caller is an active administrator
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_users
    WHERE user_id = auth.uid()
      AND is_active = TRUE
  );
$$;

-- Function: Get caller's admin role level
CREATE OR REPLACE FUNCTION public.get_admin_role()
RETURNS TEXT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT admin_role FROM admin_users
  WHERE user_id = auth.uid()
    AND is_active = TRUE
  LIMIT 1;
$$;

-- Function: Check if caller is Super Admin
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_users
    WHERE user_id = auth.uid()
      AND admin_role = 'super_admin'
      AND is_active = TRUE
  );
$$;

-- ============================================================
-- 6. AUTOMATIC PROFILE TRIGGER ON USER CREATION
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    full_name,
    avatar_url,
    role,
    account_status,
    email_verified
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    'user',
    'active',
    COALESCE((NEW.email_confirmed_at IS NOT NULL), FALSE)
  )
  ON CONFLICT (id) DO UPDATE
  SET
    email = EXCLUDED.email,
    email_verified = COALESCE((NEW.email_confirmed_at IS NOT NULL), profiles.email_verified),
    updated_at = NOW();

  RETURN NEW;
END;
$$;

-- Register trigger on auth.users (if not already existing)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 7. STRICT ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

-- Enable RLS on all security tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE login_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_openings ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiry_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Drop legacy open public policies if they exist
DROP POLICY IF EXISTS "Public can read published services" ON services;
DROP POLICY IF EXISTS "Public can read published projects" ON projects;
DROP POLICY IF EXISTS "Public can read project images" ON project_images;
DROP POLICY IF EXISTS "Public can read published team members" ON team_members;
DROP POLICY IF EXISTS "Public can read active job openings" ON job_openings;
DROP POLICY IF EXISTS "Public can read website content" ON website_content;
DROP POLICY IF EXISTS "Public can read site settings" ON site_settings;
DROP POLICY IF EXISTS "Public can submit enquiries" ON contact_enquiries;
DROP POLICY IF EXISTS "Public can submit applications" ON job_applications;
DROP POLICY IF EXISTS "Public can subscribe newsletter" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can read all admin_users" ON admin_users;

-- ---- PROFILES POLICIES ----
-- 1. Authenticated user can read only their own profile
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- 2. Authenticated user can update only their own profile (cannot alter role or status)
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id AND
    role = (SELECT role FROM profiles WHERE id = auth.uid()) AND
    account_status = (SELECT account_status FROM profiles WHERE id = auth.uid())
  );

-- 3. Administrators can view all profiles
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- 4. Super Admins can update any profile (e.g., manage roles/status)
CREATE POLICY "Super Admins can manage all profiles"
  ON profiles FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- ---- ADMIN USERS POLICIES ----
-- Only verified active admins can inspect admin_users
CREATE POLICY "Admins can view admin_users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- Only Super Admins can insert, update, or remove admin users
CREATE POLICY "Super Admins can manage admin_users"
  ON admin_users FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- ---- LOGIN ACTIVITY POLICIES ----
-- Only active administrators can view login activity
CREATE POLICY "Admins can view login activity"
  ON login_activity FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- Normal authenticated users can only view their own login activity
CREATE POLICY "Users can view own login activity"
  ON login_activity FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- System / Service Role handles insertions (via API route handler)

-- ---- AUDIT LOGS POLICIES ----
-- Only active administrators can view audit logs
CREATE POLICY "Admins can view audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- ---- CONTENT & COMPANY RECORDS (STRICT: AUTHENTICATED ACCESS ONLY) ----
-- Strict Requirement: No visitor can read company records without authentication

CREATE POLICY "Authenticated users can read published services"
  ON services FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins can manage services"
  ON services FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Authenticated users can read published projects"
  ON projects FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins can manage projects"
  ON projects FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Authenticated users can read project images"
  ON project_images FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = project_images.project_id AND (projects.is_published = TRUE OR public.is_admin()))
  );

CREATE POLICY "Authenticated users can read team members"
  ON team_members FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins can manage team members"
  ON team_members FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Authenticated users can read job openings"
  ON job_openings FOR SELECT
  TO authenticated
  USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Admins can manage job openings"
  ON job_openings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Authenticated users can read website content"
  ON website_content FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "Admins can manage website content"
  ON website_content FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can read and manage site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---- CONTACT ENQUIRIES & APPLICATIONS ----
-- Authenticated users can submit enquiries
CREATE POLICY "Authenticated users can submit enquiries"
  ON contact_enquiries FOR INSERT
  TO authenticated
  WITH CHECK (TRUE);

-- Only Admins can view and manage enquiries
CREATE POLICY "Admins can view and manage enquiries"
  ON contact_enquiries FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can view and manage enquiry notes"
  ON enquiry_notes FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Authenticated users can submit job applications
CREATE POLICY "Authenticated users can submit applications"
  ON job_applications FOR INSERT
  TO authenticated
  WITH CHECK (TRUE);

-- Only Admins can view and manage job applications
CREATE POLICY "Admins can view and manage job applications"
  ON job_applications FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Newsletter Subscribers: Only Admins can view list
CREATE POLICY "Admins can view newsletter subscribers"
  ON newsletter_subscribers FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Authenticated users can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  TO authenticated
  WITH CHECK (TRUE);

-- Media Assets: Only Admins can manage media
CREATE POLICY "Admins can manage media assets"
  ON media_assets FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Authenticated users can view media assets"
  ON media_assets FOR SELECT
  TO authenticated
  USING (TRUE);
