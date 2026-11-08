'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { SocialAuthButtons } from '@/components/auth/social-auth-buttons';
import { OTPVerificationSection } from '@/components/auth/otp-verification-section';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/';
  const urlError = searchParams.get('error');

  const [authMethod, setAuthMethod] = useState<'password' | 'otp'>('password');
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
      ? 'Google Sign-In Token Exchange Failed: The Google Client Secret in Supabase does not match this Web Client ID. Please update the Client Secret in Supabase (Authentication -> Providers -> Google).'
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
              Or continue with
            </span>
            <div className="flex-grow border-t border-slate-300 dark:border-slate-800" />
          </div>

          {/* Auth Method Selector (Password vs OTP) */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => {
                setAuthMethod('password');
                setError('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                authMethod === 'password'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Password Login</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMethod('otp');
                setError('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                authMethod === 'otp'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>One-Time Code (OTP)</span>
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {authMethod === 'password' ? (
            /* Traditional Password Login Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  label="Corporate or Personal Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@quintech.tech"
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
          ) : (
            /* Supabase OTP Verification Section */
            <div>
              <OTPVerificationSection
                next={next}
                initialType="login"
                showChannelToggle={true}
              />
            </div>
          )}

          {/* Create Account Link */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 text-center space-y-3">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link
                href={`/signup${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`}
                className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors ml-1"
              >
                Create an account &rarr;
              </Link>
            </p>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <Link
                href={`/verify-otp${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`}
                className="text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
              >
                <KeyRound className="h-3 w-3" />
                OTP Center
              </Link>

              <Link
                href="/admin/login"
                className="font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Lock className="h-3 w-3 text-cyan-500 dark:text-cyan-400" />
                Admin Portal &rarr;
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
