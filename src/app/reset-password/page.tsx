'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { createClient } from '@/lib/supabase/client';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlError = searchParams.get('error');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(
    urlError
      ? 'This password reset link is invalid or has expired. Please request a new one.'
      : ''
  );
  const [isSuccess, setIsSuccess] = useState(false);

  // Check URL hash for error parameters (Supabase sometimes redirects with #error=access_denied&error_code=otp_expired)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined' && window.location.hash) {
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const hashError = hashParams.get('error') || hashParams.get('error_description');
        if (hashError) {
          setError('This password reset link is invalid or has expired. Please request a new one.');
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Live Password Validation Requirements
  const requirements = useMemo(() => {
    return [
      { id: 'length', text: 'At least 8 characters', met: password.length >= 8 },
      { id: 'upper', text: 'At least 1 uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
      { id: 'lower', text: 'At least 1 lowercase letter (a-z)', met: /[a-z]/.test(password) },
      { id: 'number', text: 'At least 1 number (0-9)', met: /[0-9]/.test(password) },
      {
        id: 'special',
        text: 'At least 1 special character (!@#$%^&*)',
        met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password),
      },
    ];
  }, [password]);

  const allRequirementsMet = requirements.every((req) => req.met);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allRequirementsMet) {
      setError('Please satisfy all password security requirements.');
      return;
    }

    if (!passwordsMatch) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // 1. First attempt to update via Supabase browser client (handles hash-based recovery tokens)
      const supabase = createClient();
      const { error: clientError } = await supabase.auth.updateUser({ password });

      // 2. Also call server endpoint to update server cookies and write audit logs
      const serverRes = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      // If either client or server succeeded, consider it successful
      if (!clientError || serverRes.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          router.push('/login');
        }, 3000);
        return;
      }

      // If both failed, handle error
      const serverData = await serverRes.json().catch(() => null);
      const serverErrorMessage = serverData?.error;

      if (
        clientError?.message?.includes('expired') ||
        clientError?.message?.includes('invalid') ||
        serverErrorMessage?.includes('expired') ||
        serverErrorMessage?.includes('invalid')
      ) {
        setError('This password reset link is invalid or has expired. Please request a new one.');
      } else {
        setError(clientError?.message || serverErrorMessage || 'This password reset link is invalid or has expired. Please request a new one.');
      }
    } catch {
      setError('This password reset link is invalid or has expired. Please request a new one.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-500/25">
            <Lock className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Reset Your Password
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Choose a new, secure password for your QUINTECH Technologies account.
          </p>
        </div>

        <Card variant="gradient" className="p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl">
          {isSuccess ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="h-7 w-7 text-emerald-500 dark:text-emerald-400" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Password Reset Successful
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  Your password has been successfully reset. You can now sign in using your new password.
                </p>
              </div>

              <div className="pt-3">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center w-full px-5 py-3 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl transition-all shadow-md shadow-blue-500/20 gap-1.5"
                >
                  <span>Sign In to Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
                  <ShieldAlert className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <span>{error}</span>
                    <div>
                      <Link
                        href="/forgot-password"
                        className="font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 mt-1 text-xs"
                      >
                        Request New Password Reset Link &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* New Password */}
              <div className="relative">
                <Input
                  label="New Password *"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your new password"
                  required
                  autoComplete="new-password"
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

              {/* Requirements Checklist */}
              {password.length > 0 && (
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                    Security Requirements:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {requirements.map((req) => (
                      <div key={req.id} className="flex items-center gap-1.5 text-[11px]">
                        {req.met ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                        )}
                        <span
                          className={
                            req.met
                              ? 'text-slate-900 dark:text-slate-200 font-medium'
                              : 'text-slate-500'
                          }
                        >
                          {req.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Confirm New Password */}
              <div className="relative">
                <Input
                  label="Confirm New Password *"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  required
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-9 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {confirmPassword.length > 0 && (
                <div className="text-xs">
                  {passwordsMatch ? (
                    <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Passwords match
                    </span>
                  ) : (
                    <span className="text-red-500 flex items-center gap-1">
                      <XCircle className="h-3.5 w-3.5" /> Passwords do not match
                    </span>
                  )}
                </div>
              )}

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  isLoading={isLoading}
                  disabled={isLoading || !allRequirementsMet || !passwordsMatch}
                >
                  <span>Reset Password</span>
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>

              <div className="pt-4 text-center">
                <Link
                  href="/login"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Back to Sign In &rarr;
                </Link>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
          Loading password reset portal...
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
