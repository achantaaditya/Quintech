'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Mail, Briefcase, FolderOpen,
  Wrench, Users, Settings, Image, Activity, Globe, ShieldAlert,
  LogOut, ChevronRight, ShieldCheck, Layers,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

const adminModules = [
  { title: 'Project Requests', icon: Layers, href: '/admin/project-requests', description: 'Client onboarding inquiries, status workflows & quotes' },
  { title: 'Contact Enquiries', icon: Mail, href: '/admin/enquiries', description: 'Review and reply to contact enquiries' },
  { title: 'Careers & Recruitment', icon: Briefcase, href: '/admin/applications', description: 'Candidate applications, skills & resumes' },
  { title: 'Login Activity', icon: Activity, href: '/admin/login-activity', description: 'Real-time authentication monitoring & brute force checks' },
  { title: 'Security Audit Logs', icon: ShieldAlert, href: '/admin/audit-logs', description: 'Immutable trail of administrative events' },
  { title: 'Portfolio Projects', icon: FolderOpen, href: '/admin/projects', description: 'Manage technological initiatives & BharatSetu AI' },
  { title: 'Services & Offerings', icon: Wrench, href: '/admin/services', description: 'Manage corporate technology capabilities' },
  { title: 'Executive Team', icon: Users, href: '/admin/team', description: 'Manage leadership profiles and departments' },
  { title: 'Website Content', icon: Globe, href: '/admin/content', description: 'Edit corporate vision, values and copy' },
  { title: 'Media & File Assets', icon: Image, href: '/admin/media', description: 'Manage photos, documents and brand assets' },
  { title: 'System Settings', icon: Settings, href: '/admin/settings', description: 'Security, deployment and infrastructure config' },
];

export default function AdminDashboardPage() {
  const [userEmail, setUserEmail] = useState<string>('Administrator');
  const [adminRole, setAdminRole] = useState<string>('Administrator');

  useEffect(() => {
    async function loadAdminInfo() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          setUserEmail(user.email || 'Administrator');
          const { data: adminRecord } = await supabase
            .from('admin_users')
            .select('admin_role')
            .eq('user_id', user.id)
            .eq('is_active', true)
            .maybeSingle();

          if (adminRecord) {
            const isFounder =
              adminRecord.admin_role === 'super_admin' &&
              user.email?.toLowerCase() === 'abachanta@gmail.com';
            setAdminRole(isFounder ? 'Founder / Super Admin' : adminRecord.admin_role);
            return;
          }
        }

        const meRes = await fetch('/api/auth/me', { cache: 'no-store' });
        if (meRes.ok) {
          const meData = await meRes.json();
          if (meData?.authenticated && meData?.user) {
            setUserEmail(meData.user.email || 'Administrator');
            if (meData.user.roleDisplay) {
              setAdminRole(meData.user.roleDisplay);
            }
          }
        }
      } catch {
        // Fallback
      }
    }

    loadAdminInfo();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Admin Header */}
      <header className="bg-slate-900/80 border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white font-bold text-sm">Q</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-white flex items-center gap-2">
                QUINTECH Admin Management
                <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {adminRole.replace(/_/g, ' ')}
                </span>
              </h1>
              <p className="text-xs text-slate-500">{userEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              View Main Site
            </Link>
            <a
              href="/api/auth/signout"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Security Status Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Strict Site Security Active</h3>
              <p className="text-xs text-slate-400">
                All public and administrative routes are enforced by server-side authentication &amp; Row Level Security.
              </p>
            </div>
          </div>
          <Link
            href="/admin/login-activity"
            className="text-xs text-cyan-400 hover:underline font-medium"
          >
            View Activity &rarr;
          </Link>
        </div>

        {/* Modules Grid */}
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Management Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {adminModules.map((module) => (
            <Link key={module.title} href={module.href}>
              <Card variant="glass" hover className="flex items-center gap-4 group cursor-pointer p-5 border border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <module.icon className="h-5 w-5 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{module.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
