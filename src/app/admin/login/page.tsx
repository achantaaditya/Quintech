'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Shield, Eye, EyeOff, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const targetPath = next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';

    try {
      // 1. Authenticate through the rate-limited server-side auth route
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, next: targetPath }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid administrative credentials. Please check your password or reset it below.');
        return;
      }

      // 2. Wait for the browser Supabase client to hydrate the established session cookies
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();

      await supabase.auth.getSession();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      // 3. Cross-verify active session and admin authorization server-side & via database
      const meRes = await fetch('/api/auth/me', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      const meData = await meRes.json().catch(() => null);

      const authenticatedUser = user || (meData?.authenticated ? meData.user : null);

      if ((userError && !meData?.authenticated) || !authenticatedUser) {
        setError('Authentication session could not be established.');
        return;
      }

      let isVerifiedAdmin = Boolean(meData?.authenticated && meData?.user?.isAdmin);

      if (user) {
        const { data: adminRecord, error: adminCheckError } = await supabase
          .from('admin_users')
          .select('admin_role, is_active')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .maybeSingle();

        if (!adminCheckError && adminRecord?.is_active) {
          isVerifiedAdmin = true;
        }
      }

      if (!isVerifiedAdmin) {
        // User is authenticated but NOT an active administrator
        await supabase.auth.signOut().catch(() => undefined);
        await fetch('/api/auth/signout', { method: 'POST', credentials: 'same-origin' });
        router.push('/unauthorized');
        return;
      }

      router.push(targetPath);
      router.refresh();
    } catch {
      setError('An error occurred during administrative authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href={`/login?next=${encodeURIComponent(
              next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin'
            )}`}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Switch to Standard Login
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-cyan-500/10">
            <Shield className="h-6 w-6 text-cyan-500 dark:text-cyan-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Administrator Gateway
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Restricted access point for QUINTECH executive officers &amp; administrators.
          </p>
        </div>

        <Card variant="gradient" className="p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                label="Administrator Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="quintech.info@gmail.com"
                required
                autoComplete="username"
              />
            </div>

            <div className="relative">
              <Input
                label="Master Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-9 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                256-bit Encrypted
              </span>
              <Link
                href="/forgot-password"
                className="text-cyan-600 hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              fullWidth
              isLoading={isLoading}
              className="mt-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white"
            >
              Verify Administrative Access
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-[11px] text-slate-500 dark:text-slate-500 leading-relaxed">
              Every login attempt and administrative session is audited and cryptographically verified.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-500">Verifying security parameters...</div>}>
      <AdminLoginForm />
    </Suspense>
  );
}
