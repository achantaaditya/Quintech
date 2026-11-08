'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Shield,
  ShieldCheck,
  User,
  Settings,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Layers,
  Cpu,
  FolderGit2,
  Lock,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GradientBackground } from '@/components/ui/gradient-background';
import { type UserProfileData } from '@/components/layout/user-profile-nav';

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setProfile(data.user);
          } else {
            router.push('/login?next=/dashboard&notice=auth_required');
          }
        } else {
          router.push('/login?next=/dashboard&notice=auth_required');
        }
      } catch {
        router.push('/login?next=/dashboard&notice=auth_required');
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-500">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center animate-spin">
            <LayoutDashboard className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-sm font-medium">Loading your enterprise workspace...</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="relative min-h-screen py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 mb-3">
              <Sparkles className="h-3 w-3" />
              <span>QUINTECH Enterprise Hub</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back, {profile.fullName}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Your authenticated workspace for intelligent digital innovation, solutions, and enterprise projects.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/account"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
            >
              <User className="h-4 w-4 text-blue-500" />
              <span>Edit Profile</span>
            </Link>

            <Link
              href="/settings"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
            >
              <Settings className="h-4 w-4 text-cyan-500" />
              <span>Settings</span>
            </Link>

            {profile.isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all shadow-md shadow-cyan-500/20"
              >
                <Shield className="h-4 w-4" />
                <span>Admin Console</span>
              </Link>
            )}
          </div>
        </div>

        {/* Status Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Account Type</span>
              <span className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.roleDisplay}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Role verified by server governance
            </p>
          </Card>

          <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Security State</span>
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
              </span>
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">Active &amp; Protected</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Zero-Trust session &amp; 256-bit encryption
            </p>
          </Card>

          <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Authentication</span>
              <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <Lock className="h-4 w-4" />
              </span>
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white capitalize">
              {profile.authProvider || 'Supabase Auth'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              {profile.emailVerified ? 'Verified corporate credentials' : 'Verification pending'}
            </p>
          </Card>

          <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Access Tier</span>
              <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Clock className="h-4 w-4" />
              </span>
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">Enterprise Tier</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Member since {new Date(profile.createdAt || Date.now()).toLocaleDateString()}
            </p>
          </Card>
        </div>

        {/* Protected Navigation Hub */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Authorized Platform Portals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Solutions Card */}
            <Card variant="gradient" className="p-6 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                Enterprise Solutions
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Explore custom digital transformations, artificial intelligence integrations, enterprise platforms, and cloud workflows.
              </p>
              <div className="mt-6">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                >
                  <span>Launch Solutions Portal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>

            {/* Products Card */}
            <Card variant="gradient" className="p-6 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                Technology Products
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Discover proprietary AI platforms, enterprise frameworks, BharatSetu AI, and scalable microservices products.
              </p>
              <div className="mt-6">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  <span>Browse Products Catalog</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>

            {/* Projects Card */}
            <Card variant="gradient" className="p-6 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                <FolderGit2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Featured Projects
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Access client case studies, benchmark architecture diagrams, production milestones, and technological achievements.
              </p>
              <div className="mt-6">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                >
                  <span>View Project Case Studies</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          </div>
        </div>

        {/* Security & Support Footer Section */}
        <div className="p-6 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Enterprise Data Protection &amp; Governance
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Your data is isolated with PostgreSQL Row Level Security (RLS) policies.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Need enterprise support?</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
