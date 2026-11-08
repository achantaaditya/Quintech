'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowRight, RefreshCw, AlertCircle, ShieldCheck, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { OTPVerificationSection } from '@/components/auth/otp-verification-section';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';

  const [email, setEmail] = useState(emailParam);
  const [activeTab, setActiveTab] = useState<'otp' | 'link'>('otp');
  const [isResending, setIsResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [emailParam]);

  // Countdown timer for resend throttle
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = async () => {
    if (!email) {
      setResendStatus({
        type: 'error',
        message: 'Email address is missing. Please return to the login or registration page.',
      });
      return;
    }

    if (countdown > 0) return;

    setIsResending(true);
    setResendStatus(null);

    try {
      const res = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setResendStatus({
          type: 'error',
          message: data.error || 'Failed to resend verification email.',
        });
      } else {
        setResendStatus({
          type: 'success',
          message: data.message || 'Verification link and code resent successfully! Check your inbox and spam folder.',
        });
        setCountdown(60); // 60-second cooldown
      }
    } catch {
      setResendStatus({
        type: 'error',
        message: 'Network error. Please try again later.',
      });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200 py-12">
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Account Verification
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Verify your email via 6-digit OTP code or activation link.
          </p>
        </div>

        {/* Verification Card */}
        <Card
          variant="gradient"
          className="p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl"
        >
          {/* Method Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('otp')}
              className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'otp'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Enter 6-Digit OTP</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('link')}
              className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'link'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Link Guide</span>
            </button>
          </div>

          {activeTab === 'otp' ? (
            /* OTP Verification Section */
            <div>
              <OTPVerificationSection
                initialEmail={email}
                initialChannel="email"
                initialType="signup"
                autoStartInCodeMode={Boolean(email)}
                showChannelToggle={false}
              />
            </div>
          ) : (
            /* Email Link Guide Tab */
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-blue-500/10">
                <Mail className="h-8 w-8 text-cyan-500 dark:text-cyan-400 animate-pulse" />
              </div>

              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Check Your Inbox</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                We sent a secure activation link to:
              </p>

              {email ? (
                <div className="inline-block px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-cyan-600 dark:text-cyan-300 mb-6 max-w-full truncate">
                  {email}
                </div>
              ) : (
                <div className="inline-block px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 mb-6">
                  your registered email address
                </div>
              )}

              {/* Step Guide */}
              <div className="text-left bg-slate-100/80 dark:bg-slate-900/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-800/80 space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    Open the email from <strong className="text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</strong>.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    Click the <strong className="text-slate-900 dark:text-white">Confirm Your Email</strong> link or copy the 6-digit code.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    You will be automatically verified and granted access into the portal.
                  </p>
                </div>
              </div>

              {/* Status Message */}
              {resendStatus && (
                <div
                  className={`mb-5 p-3.5 rounded-xl border flex items-start gap-2 text-xs text-left ${
                    resendStatus.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                      : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
                  }`}
                >
                  {resendStatus.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  )}
                  <span>{resendStatus.message}</span>
                </div>
              )}

              {/* Resend Action */}
              <div className="space-y-3">
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  isLoading={isResending}
                  disabled={countdown > 0 || isResending}
                  onClick={handleResend}
                  className="text-xs py-2.5"
                >
                  <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                  {countdown > 0 ? `Resend email in ${countdown}s` : 'Resend verification email'}
                </Button>
              </div>
            </div>
          )}

          {/* Back to sign in link */}
          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors py-1 font-medium"
            >
              <span>Back to Sign In</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Security Notice */}
          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400" />
            <span>Strict Zero-Trust Access Enforcement</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
          Loading verification portal...
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
