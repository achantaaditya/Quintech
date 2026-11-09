'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { SocialAuthButtons } from '@/components/auth/social-auth-buttons';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/';
  const notice = searchParams.get('notice');
  const urlError = searchParams.get('error');

  const requestedSection = next.startsWith('/solutions')
    ? 'Solutions'
    : next.startsWith('/products')
    ? 'Products'
    : next.startsWith('/projects')
    ? 'Projects'
    : next.startsWith('/dashboard')
    ? 'User Dashboard'
    : next.startsWith('/account')
    ? 'Account Profile'
    : next.startsWith('/settings')
    ? 'Account Settings'
    : next.startsWith('/start-project')
    ? 'Start Your Project'
    : null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(
    urlError === 'auth_callback_failed'
      ? 'Authentication was interrupted or the session link expired. Please sign in.'
      : urlError === 'access_denied'
      ? 'Sign-in was cancelled on the provider authorization screen.'
      : urlError === 'auth_config_missing'
      ? 'Authentication service is being configured. Please contact the administrator.'
      : urlError && urlError.includes('Unable to exchange external code')
      ? 'Google Sign-In Token Exchange Failed: The Google Client Secret in Supabase does not match this Web Client ID. Please update the Client Secret in Supabase.'
      : urlError || ''
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, next }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid email or password.');
        return;
      }

      // Successful login - redirect to authorized destination
      const destination = data.redirectUrl || next || '/';
      router.push(destination);
      router.refresh();
    } catch {
      setError('An error occurred during authentication. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200 py-12">
      <GradientBackground />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span className="text-2xl font-bold tracking-wider bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              QUINTECH
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome Back</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            Sign in to continue to QUINTECH TECHNOLOGIES corporate portal.
          </p>
        </div>

        {/* Project Request Notice Banner */}
        {(notice === 'start_project' || next.startsWith('/start-project')) && (
          <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-start gap-3 text-xs sm:text-sm text-blue-800 dark:text-cyan-300 shadow-md backdrop-blur-md">
            <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white mb-0.5">
                Submit Your Project Requirements
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                Create an account or sign in to submit your project requirements to Quintech Technologies.
              </p>
            </div>
          </div>
        )}

        {/* Mandatory Authentication Notice Banner */}
        {notice === 'auth_required' && !next.startsWith('/start-project') && (
          <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-start gap-3 text-xs sm:text-sm text-blue-800 dark:text-cyan-300 shadow-md backdrop-blur-md">
            <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white mb-0.5">
                Authentication Required
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                Please sign in or create an account to access this section of Quintech Technologies.
              </p>
              {requestedSection && (
                <p className="text-[11px] font-mono text-blue-600 dark:text-cyan-400 mt-1.5 font-medium">
                  Requested Section: {requestedSection}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Card */}
        <Card variant="gradient" className="p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl">
          {/* Social Sign-In Buttons */}
          <div className="mb-6">
            <SocialAuthButtons next={next} onError={(msg) => setError(msg)} />
          </div>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-slate-300 dark:border-slate-800" />
            <span className="flex-shrink mx-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Or continue with email
            </span>
            <div className="flex-grow border-t border-slate-300 dark:border-slate-800" />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Corporate or Personal Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="relative">
              <Input
                label="Password"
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
                className="absolute right-3.5 top-9 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                256-bit Encrypted
              </span>
              <Link
                href="/forgot-password"
                className="text-blue-600 dark:text-blue-400 hover:underline transition-colors font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              fullWidth
              isLoading={isLoading}
              className="mt-2"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </form>

          {/* Create Account Link */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 text-center space-y-3">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link
                href={`/signup${
                  next !== '/' || notice
                    ? `?${new URLSearchParams({
                        ...(next !== '/' ? { next } : {}),
                        ...(notice ? { notice } : {}),
                      }).toString()}`
                    : ''
                }`}
                className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors ml-1"
              >
                Create an account &rarr;
              </Link>
            </p>

            <div className="pt-2">
              <Link
                href="/admin/login"
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <Lock className="h-3 w-3 text-cyan-500 dark:text-cyan-400" />
                Administrator Login &rarr;
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Loading security portal...</div>}>
      <LoginForm />
    </Suspense>
  );
}
