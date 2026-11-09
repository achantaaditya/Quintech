'use client';

import { useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Lock,
  Mail,
  User,
  Phone,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { SocialAuthButtons } from '@/components/auth/social-auth-buttons';

function SignupForm() {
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

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeConsent, setAgreeConsent] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);

  const [error, setError] = useState(
    urlError === 'auth_callback_failed'
      ? 'Authentication was interrupted or the session link expired. Please try again.'
      : urlError === 'access_denied'
      ? 'Registration was cancelled on the provider authorization screen.'
      : urlError || ''
  );
  const [isLoading, setIsLoading] = useState(false);

  // Live Password Validation Requirements
  const passwordRequirements = useMemo(() => {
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

  const allRequirementsMet = passwordRequirements.every((req) => req.met);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  // Password Strength Score (0 to 100)
  const strengthScore = useMemo(() => {
    if (!password) return 0;
    const metCount = passwordRequirements.filter((r) => r.met).length;
    return (metCount / passwordRequirements.length) * 100;
  }, [password, passwordRequirements]);

  const strengthColor = useMemo(() => {
    if (strengthScore < 40) return 'bg-red-500';
    if (strengthScore < 80) return 'bg-yellow-500';
    return 'bg-emerald-500';
  }, [strengthScore]);

  const strengthText = useMemo(() => {
    if (strengthScore === 0) return '';
    if (strengthScore < 40) return 'Weak';
    if (strengthScore < 80) return 'Moderate';
    return 'Strong';
  }, [strengthScore]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!allRequirementsMet) {
      setError('Please satisfy all password security requirements.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!agreeConsent) {
      setError('You must agree to the Terms & Conditions and Privacy Policy to create an account.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone: phone || null,
          password,
          confirmPassword,
          agreeConsent,
          agreeLegal: agreeConsent,
          agreeMarketing,
          agreeTerms: agreeConsent,
          agreePrivacy: agreeConsent,
          next,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create account. Please try again.');
        return;
      }

      if (data.requiresVerification) {
        router.push(
          `/verify-email?email=${encodeURIComponent(email)}${
            next !== '/' ? `&next=${encodeURIComponent(next)}` : ''
          }`
        );
      } else {
        router.push(data.redirectUrl || next || '/');
      }
      router.refresh();
    } catch {
      setError('A network error occurred during registration. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200 py-12">
      <GradientBackground />

      <div className="relative z-10 w-full max-w-xl">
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Create Your Account</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Join QUINTECH TECHNOLOGIES and explore intelligent digital innovation.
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

        {/* Form Card */}
        <Card variant="gradient" className="p-7 sm:p-9 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl">
          {/* Social Authentication */}
          <div className="mb-6">
            <SocialAuthButtons next={next} onError={(msg) => setError(msg)} />
          </div>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
            <span className="flex-shrink mx-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Or register with email
            </span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-400">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <Input
                label="Full Name *"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aditya Achanta"
                required
                autoComplete="name"
              />
            </div>

            {/* Email Address */}
            <div>
              <Input
                label="Email Address *"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                autoComplete="email"
              />
            </div>

            {/* Phone Number (Optional) */}
            <div>
              <Input
                label="Phone Number (Optional)"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Input
                label="Password *"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-9 text-slate-400 hover:text-white transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Live Password Strength Indicator & Requirements */}
            {password.length > 0 && (
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Password Strength:</span>
                  <span
                    className={`font-semibold ${
                      strengthScore < 40
                        ? 'text-red-400'
                        : strengthScore < 80
                        ? 'text-yellow-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {strengthText}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strengthColor}`}
                    style={{ width: `${strengthScore}%` }}
                  />
                </div>

                {/* Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                  {passwordRequirements.map((req) => (
                    <div key={req.id} className="flex items-center gap-1.5 text-[11px]">
                      {req.met ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                      )}
                      <span className={req.met ? 'text-slate-300' : 'text-slate-500'}>
                        {req.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Confirm Password */}
            <div className="relative">
              <Input
                label="Confirm Password *"
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-9 text-slate-400 hover:text-white transition-colors"
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {confirmPassword.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs">
                {passwordsMatch ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Passwords match
                  </span>
                ) : (
                  <span className="text-red-400 flex items-center gap-1">
                    <XCircle className="h-3.5 w-3.5" /> Passwords do not match
                  </span>
                )}
              </div>
            )}

            {/* Checkboxes: Mandatory Terms & Privacy Consent, and Optional Marketing */}
            <div className="space-y-3 pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={agreeConsent}
                  onChange={(e) => setAgreeConsent(e.target.checked)}
                  required
                  className="mt-0.5 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-600 focus:ring-blue-500"
                />
                <span className="leading-relaxed">
                  I have read and agree to the{' '}
                  <Link
                    href="/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                  >
                    Terms &amp; Conditions
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-500 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={agreeMarketing}
                  onChange={(e) => setAgreeMarketing(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-600 focus:ring-blue-500"
                />
                <span className="leading-relaxed">
                  Send me occasional technology insights, platform updates, and announcements (optional).
                </span>
              </label>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-between text-xs pt-1 text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
                Enterprise 256-Bit Encryption
              </span>
              <span>Role: Standard User</span>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              fullWidth
              isLoading={isLoading}
              disabled={isLoading || !allRequirementsMet || !passwordsMatch || !agreeConsent}
              className="mt-3"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
            <p className="text-xs text-slate-400">
              Already have an account?{' '}
              <Link
                href={`/login${
                  next !== '/' || notice
                    ? `?${new URLSearchParams({
                        ...(next !== '/' ? { next } : {}),
                        ...(notice ? { notice } : {}),
                      }).toString()}`
                    : ''
                }`}
                className="font-semibold text-blue-400 hover:text-blue-300 transition-colors ml-1"
              >
                Sign In &rarr;
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
          Loading registration portal...
        </div>
      }
    >
      <SignupForm />
    </Suspense>
  );
}
