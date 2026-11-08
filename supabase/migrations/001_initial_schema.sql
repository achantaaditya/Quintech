-- QUINTECH TECHNOLOGIES Database Migration
-- Run this SQL in your Supabase SQL Editor

-- ============================================================
-- 1. Profiles (extends Supabase Auth users)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. Admin Users
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'administrator', 'content_manager')) DEFAULT 'administrator',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id),
  UNIQUE(email)
);

-- ============================================================
-- 3. Services
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  icon TEXT DEFAULT 'Code',
  features JSONB DEFAULT '[]'::JSONB,
  benefits JSONB DEFAULT '[]'::JSONB,
  use_cases JSONB DEFAULT '[]'::JSONB,
  is_published BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. Projects
-- ============================================================
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  problem_statement TEXT DEFAULT '',
  solution TEXT DEFAULT '',
  features JSONB DEFAULT '[]'::JSONB,
  technologies JSONB DEFAULT '[]'::JSONB,
  category TEXT DEFAULT 'Web Development',
  status TEXT CHECK (status IN ('prototype', 'development', 'beta', 'live', 'archived')) DEFAULT 'development',
  banner_url TEXT,
  logo_url TEXT,
  external_url TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. Project Images
-- ============================================================
CREATE TABLE IF NOT EXISTS project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_images_project ON project_images(project_id);

-- ============================================================
-- 6. Team Members
-- ============================================================
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  designation TEXT NOT NULL,
  department TEXT DEFAULT 'Executive Leadership',
  bio TEXT DEFAULT '',
  responsibilities JSONB DEFAULT '[]'::JSONB,
  skills JSONB DEFAULT '[]'::JSONB,
  photo_url TEXT,
  linkedin_url TEXT,
  is_leadership BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. Job Openings
-- ============================================================
CREATE TABLE IF NOT EXISTS job_openings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL,
  description TEXT NOT NULL,
  responsibilities JSONB DEFAULT '[]'::JSONB,
  required_skills JSONB DEFAULT '[]'::JSONB,
  qualifications JSONB DEFAULT '[]'::JSONB,
  experience TEXT DEFAULT '',
  job_type TEXT CHECK (job_type IN ('full-time', 'part-time', 'internship', 'remote', 'hybrid')) DEFAULT 'full-time',
  location TEXT DEFAULT 'Remote',
  application_deadline TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. Job Applications
-- ============================================================
CREATE TABLE IF NOT EXISTS job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT NOT NULL UNIQUE,
  job_id UUID REFERENCES job_openings(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  college TEXT DEFAULT '',
  education TEXT DEFAULT '',
  department TEXT DEFAULT '',
  technical_skills JSONB DEFAULT '[]'::JSONB,
  position TEXT NOT NULL,
  linkedin_url TEXT,
  github_url TEXT,
  resume_url TEXT NOT NULL,
  cover_letter TEXT,
  status TEXT CHECK (status IN ('received', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected')) DEFAULT 'received',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_applications_status ON job_applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_job ON job_applications(job_id);

-- ============================================================
-- 9. Contact Enquiries
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_interested TEXT,
  budget TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT CHECK (status IN ('new', 'read', 'in_progress', 'responded', 'closed', 'spam')) DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON contact_enquiries(status);

-- ============================================================
-- 10. Enquiry Notes
-- ============================================================
CREATE TABLE IF NOT EXISTS enquiry_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES contact_enquiries(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiry_notes_enquiry ON enquiry_notes(enquiry_id);

-- ============================================================
-- 11. Website Content (CMS)
-- ============================================================
CREATE TABLE IF NOT EXISTS website_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL DEFAULT '',
  type TEXT CHECK (type IN ('text', 'html', 'image', 'json')) DEFAULT 'text',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(section, key)
);

-- ============================================================
-- 12. Site Settings
-- ============================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL DEFAULT '',
  category TEXT DEFAULT 'general',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 13. Media Assets
-- ============================================================
CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size INTEGER DEFAULT 0,
  alt_text TEXT,
  folder TEXT DEFAULT 'general',
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 14. Activity Logs
-- ============================================================
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created ON activity_logs(created_at DESC);

-- ============================================================
-- 15. Newsletter Subscribers
-- ============================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security Policies
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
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
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public can read published services" ON services FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can read published projects" ON projects FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can read project images" ON project_images FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = project_images.project_id AND projects.is_published = TRUE)
);
CREATE POLICY "Public can read published team members" ON team_members FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can read active job openings" ON job_openings FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can read website content" ON website_content FOR SELECT USING (TRUE);
CREATE POLICY "Public can read site settings" ON site_settings FOR SELECT USING (TRUE);

-- Public can insert (for forms)
CREATE POLICY "Public can submit enquiries" ON contact_enquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public can submit applications" ON job_applications FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public can subscribe newsletter" ON newsletter_subscribers FOR INSERT WITH CHECK (TRUE);

-- Applicants cannot see other applications (no select policy for public)
-- Admin has full access via service role key (bypasses RLS)

-- Authenticated users can read their own profile
CREATE POLICY "Users can read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Admin users policies (admins are identified by admin_users table)
CREATE POLICY "Admins can read all admin_users" ON admin_users FOR SELECT USING (
  EXISTS (SELECT 1 FROM admin_users au WHERE au.user_id = auth.uid() AND au.is_active = TRUE)
);

-- ============================================================
-- Storage Buckets (run in Supabase dashboard or via API)
-- ============================================================
-- Create these buckets:
-- 1. 'logos' (public)
-- 2. 'project-images' (public)
-- 3. 'team-photos' (public)
-- 4. 'website-images' (public)
-- 5. 'resumes' (private - requires auth to download)

-- ============================================================
-- Seed: Initial Leadership Team Members
-- ============================================================
INSERT INTO team_members (name, slug, designation, department, bio, responsibilities, skills, photo_url, is_leadership, is_published, display_order)
VALUES
  (
    'Aditya Achanta',
    'aditya-achanta',
    'Founder & Chairman',
    'Executive Leadership',
    'Aditya Achanta is the Founder & Chairman of QUINTECH TECHNOLOGIES. He established the company with a vision to build intelligent digital solutions, lead technological innovation, and shape the company''s long-term future roadmap.',
    '["Company vision and strategic direction", "Long-term business planning", "Technology innovation and organizational development", "Strategic partnerships and business expansion", "Building the company''s culture and future roadmap"]'::JSONB,
    '["Strategic Leadership", "Technology Innovation", "Business Development", "AI & Machine Learning", "Software Architecture", "Product Strategy"]'::JSONB,
    '/images/leadership/aditya-achanta-founder.png',
    TRUE, TRUE, 1
  ),
  (
    'Satish Sirigirisetti',
    'satish-sirigirisetti',
    'Co-Founder & Chief Executive Officer (CEO)',
    'Executive Leadership',
    'Satish Sirigirisetti is the Co-Founder & CEO of QUINTECH TECHNOLOGIES. He leads overall business operations and execution, translating strategy into actionable plans and managing performance across all company initiatives.',
    '["Overall business operations and execution", "Translating company strategy into actionable plans", "Team coordination and operational performance", "Client relationships and business development", "Managing execution across company initiatives"]'::JSONB,
    '["Operations Management", "Business Strategy", "Team Leadership", "Client Relations", "Project Management", "Business Development"]'::JSONB,
    '/images/leadership/satish-sirigirisetti-ceo.png',
    TRUE, TRUE, 2
  ),
  (
    'Bandi Damini',
    'bandi-damini',
    'Chief Strategy & Growth Officer (CSGO)',
    'Executive Leadership',
    'Bandi Damini is the Chief Strategy & Growth Officer of QUINTECH TECHNOLOGIES. She drives business growth and market research, builds strategic partnerships, and guides market expansion and brand positioning.',
    '["Business growth and market research", "Strategic partnerships and opportunities", "Market expansion and brand positioning", "Growth planning and business development"]'::JSONB,
    '["Strategic Planning", "Market Research", "Business Growth", "Partnership Development", "Brand Strategy", "Competitive Analysis"]'::JSONB,
    NULL,
    TRUE, TRUE, 3
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed: BharatSetu AI Project
INSERT INTO projects (title, slug, description, problem_statement, solution, features, technologies, category, status, is_published, is_featured, display_order)
VALUES (
  'BharatSetu AI',
  'bharatsetu-ai',
  'An AI-powered digital initiative focused on intelligent citizen services, digital accessibility, and technology-driven governance solutions.',
  'Citizens often face challenges in accessing government services efficiently, with fragmented platforms and limited digital accessibility.',
  'BharatSetu AI leverages artificial intelligence to create a unified, intelligent platform for citizen services, making government interactions seamless and accessible.',
  '["AI-powered citizen services", "Digital accessibility features", "Intelligent query resolution", "Multi-language support", "Data-driven governance insights"]'::JSONB,
  '["Python", "AI/ML", "React", "Node.js", "PostgreSQL"]'::JSONB,
  'Artificial Intelligence',
  'development',
  TRUE, TRUE, 1
)
ON CONFLICT (slug) DO NOTHING;
