// ==================== Database Entity Types ====================

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: string[];
  benefits: string[];
  use_cases: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem_statement: string;
  solution: string;
  features: string[];
  technologies: string[];
  category: string;
  status: 'prototype' | 'development' | 'beta' | 'live' | 'archived';
  banner_url: string | null;
  logo_url: string | null;
  external_url: string | null;
  is_published: boolean;
  is_featured: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption: string | null;
  display_order: number;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  slug: string;
  designation: string;
  department: string;
  bio: string;
  responsibilities: string[];
  skills: string[];
  photo_url: string | null;
  linkedin_url: string | null;
  is_leadership: boolean;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface JobOpening {
  id: string;
  title: string;
  slug: string;
  department: string;
  description: string;
  responsibilities: string[];
  required_skills: string[];
  qualifications: string[];
  experience: string;
  job_type: 'full-time' | 'part-time' | 'internship' | 'remote' | 'hybrid';
  location: string;
  application_deadline: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  reference_id: string;
  job_id: string;
  full_name: string;
  email: string;
  phone: string;
  college: string;
  education: string;
  department: string;
  technical_skills: string[];
  position: string;
  linkedin_url: string | null;
  github_url: string | null;
  resume_url: string;
  cover_letter: string | null;
  status: 'received' | 'under_review' | 'shortlisted' | 'interview_scheduled' | 'selected' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface ContactEnquiry {
  id: string;
  enquiry_number: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service_interested: string | null;
  budget: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'in_progress' | 'responded' | 'closed' | 'spam';
  created_at: string;
  updated_at: string;
}

export interface EnquiryNote {
  id: string;
  enquiry_id: string;
  note: string;
  created_by: string;
  created_at: string;
}

export interface WebsiteContent {
  id: string;
  section: string;
  key: string;
  value: string;
  type: 'text' | 'html' | 'image' | 'json';
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  category: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  file_size: number;
  alt_text: string | null;
  folder: string;
  uploaded_by: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: string | null;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: 'user' | 'client' | 'employee' | 'administrator';
  auth_provider?: string | null;
  account_status: 'active' | 'suspended' | 'pending';
  email_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  admin_role: 'super_admin' | 'administrator' | 'content_manager';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginActivity {
  id: string;
  user_id: string | null;
  email: string | null;
  login_time: string;
  login_status: 'success' | 'failed';
  authentication_method: string;
  user_agent: string | null;
  ip_address: string | null;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_user_id: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  timestamp: string;
  metadata: Record<string, unknown>;
}

export interface Solution {
  id: string;
  title: string;
  slug: string;
  category: string;
  problem_statement: string;
  proposed_solution: string;
  key_features: string[];
  technology_stack: string[];
  expected_benefits: string[];
  icon: string;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

// ==================== UI Types ====================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
