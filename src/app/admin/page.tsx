import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, Mail, Briefcase, FileText, FolderOpen,
  Wrench, Users, Settings, Image, Activity, Globe, Search,
  LogOut, ChevronRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

const adminModules = [
  { title: 'Overview', icon: LayoutDashboard, href: '/admin', description: 'Dashboard metrics and activity' },
  { title: 'Enquiries', icon: Mail, href: '/admin/enquiries', description: 'Manage contact submissions' },
  { title: 'Careers', icon: Briefcase, href: '/admin/careers', description: 'Manage job openings' },
  { title: 'Applications', icon: FileText, href: '/admin/applications', description: 'Review job applications' },
  { title: 'Projects', icon: FolderOpen, href: '/admin/projects', description: 'Manage portfolio projects' },
  { title: 'Services', icon: Wrench, href: '/admin/services', description: 'Manage service offerings' },
  { title: 'Team Members', icon: Users, href: '/admin/team', description: 'Manage leadership & team' },
  { title: 'Website Content', icon: Globe, href: '/admin/content', description: 'Edit website content' },
  { title: 'Media Library', icon: Image, href: '/admin/media', description: 'Manage images and files' },
  { title: 'Activity Logs', icon: Activity, href: '/admin/logs', description: 'View system activity' },
  { title: 'Settings', icon: Settings, href: '/admin/settings', description: 'Site & admin configuration' },
];

// Dashboard stats (these would come from DB queries in production)
const stats = [
  { label: 'Total Enquiries', value: '—', color: 'text-blue-400' },
  { label: 'New Enquiries', value: '—', color: 'text-emerald-400' },
  { label: 'Total Applications', value: '—', color: 'text-cyan-400' },
  { label: 'Active Job Openings', value: '—', color: 'text-amber-400' },
  { label: 'Published Projects', value: '—', color: 'text-purple-400' },
  { label: 'Published Services', value: '—', color: 'text-pink-400' },
  { label: 'Team Members', value: '3', color: 'text-indigo-400' },
  { label: 'Recent Activities', value: '—', color: 'text-rose-400' },
];

export default async function AdminDashboardPage() {
  // In production, verify auth server-side:
  // const supabase = await createClient();
  // const { data: { user } } = await supabase.auth.getUser();
  // if (!user) redirect('/admin/login');

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Admin Header */}
      <header className="bg-slate-900/80 border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">Q</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Admin Dashboard</h1>
              <p className="text-xs text-slate-500">QUINTECH TECHNOLOGIES</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
              View Site
            </Link>
            <form action="/api/auth/signout" method="POST">
              <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors">
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} variant="glass" className="p-4">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Setup Notice */}
        <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <h3 className="text-sm font-semibold text-amber-400 mb-1">⚙️ Setup Required</h3>
          <p className="text-sm text-slate-400">
            To enable full dashboard functionality, configure your Supabase environment variables
            and run database migrations. See the{' '}
            <Link href="/admin/setup" className="text-blue-400 hover:underline">
              setup guide
            </Link>{' '}
            or check the README for instructions.
          </p>
        </div>

        {/* Admin Modules Grid */}
        <h2 className="text-lg font-semibold text-white mb-4">Admin Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {adminModules.map((module) => (
            <Link key={module.title} href={module.href}>
              <Card variant="glass" hover className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <module.icon className="h-5 w-5 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white">{module.title}</h3>
                  <p className="text-xs text-slate-500 truncate">{module.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
