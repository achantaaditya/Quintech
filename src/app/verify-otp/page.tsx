'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { OTPVerificationSection } from '@/components/auth/otp-verification-section';

function VerifyOtpContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const phone = searchParams.get('phone') || '';
  const channel = (searchParams.get('channel') as 'email' | 'phone') || (phone ? 'phone' : 'email');
  const type = (searchParams.get('type') as 'signup' | 'login' | 'recovery') || 'login';
  const next = searchParams.get('next') || '/';
  const autoStart = searchParams.get('sent') === 'true' || Boolean(email || phone);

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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Security OTP Verification
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            Verify your identity using Supabase email or SMS authentication providers.
          </p>
        </div>

        {/* Verification Card */}
        <Card
          variant="gradient"
          className="p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl"
        >
          <OTPVerificationSection
            initialEmail={email}
            initialPhone={phone}
            initialChannel={channel}
            initialType={type}
            next={next}
            autoStartInCodeMode={autoStart}
            showChannelToggle={true}
          />

          {/* Navigation Links */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>

            <Link
              href="/signup"
              className="font-semibold text-blue-600 hover:text-blue-500 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              Create Account &rarr;
            </Link>
          </div>
        </Card>

        {/* Portal Policy Disclaimer */}
        <div className="text-center mt-6 text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-blue-500" />
          <span>QUINTECH Zero-Trust Identity Protection System</span>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
          Loading OTP verification portal...
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  );
}
