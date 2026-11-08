'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mail,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  KeyRound,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface OTPVerificationSectionProps {
  initialEmail?: string;
  initialPhone?: string;
  initialChannel?: 'email' | 'phone';
  initialType?: 'signup' | 'login' | 'recovery';
  next?: string;
  autoStartInCodeMode?: boolean;
  onSuccess?: (redirectUrl: string) => void;
  showChannelToggle?: boolean;
  title?: string;
  subtitle?: string;
}

export function OTPVerificationSection({
  initialEmail = '',
  initialPhone = '',
  initialChannel = 'email',
  initialType = 'login',
  next = '/',
  autoStartInCodeMode = false,
  onSuccess,
  showChannelToggle = true,
  title,
  subtitle,
}: OTPVerificationSectionProps) {
  const router = useRouter();

  const [channel, setChannel] = useState<'email' | 'phone'>(initialChannel);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [step, setStep] = useState<'target' | 'otp'>(
    autoStartInCodeMode && (initialEmail || initialPhone) ? 'otp' : 'target'
  );

  // 6 individual OTP digits
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(autoStartInCodeMode ? 60 : 0);

  // Sync initial parameters
  useEffect(() => {
    if (initialEmail) setEmail(initialEmail);
    if (initialPhone) setPhone(initialPhone);
    if (autoStartInCodeMode && (initialEmail || initialPhone)) {
      setStep('otp');
    }
  }, [initialEmail, initialPhone, autoStartInCodeMode]);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // Focus first empty digit box when step changes to 'otp'
  useEffect(() => {
    if (step === 'otp') {
      const firstEmptyIndex = digits.findIndex((d) => d === '');
      const targetIndex = firstEmptyIndex === -1 ? 0 : firstEmptyIndex;
      inputRefs.current[targetIndex]?.focus();
    }
  }, [step]);

  // Handle Send OTP
  const handleSendOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (channel === 'email' && !email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (channel === 'phone' && !phone.trim()) {
      setError('Please enter your mobile phone number.');
      return;
    }

    setIsSending(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          email: channel === 'email' ? email.trim() : undefined,
          phone: channel === 'phone' ? phone.trim() : undefined,
          type: initialType,
          next,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to send verification code.');
        return;
      }

      setSuccessMsg(data.message || 'Verification code sent successfully!');
      setStep('otp');
      setCountdown(60);
      setDigits(['', '', '', '', '', '']);
    } catch {
      setError('Network connection error. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  // Handle Digit Change
  const handleDigitChange = (index: number, value: string) => {
    // Only accept numeric values
    const cleanVal = value.replace(/\D/g, '');

    if (!cleanVal) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    const digit = cleanVal.slice(-1);
    const newDigits = [...digits];
    newDigits[index] = digit;
    setDigits(newDigits);

    // Auto-advance to next input
    if (index < 5 && digit) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify if all 6 digits are populated
    const filledCode = newDigits.join('');
    if (filledCode.length === 6 && !filledCode.includes('')) {
      executeVerification(filledCode);
    }
  };

  // Handle KeyDown Navigation (Backspace & Arrows)
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index] === '' && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Paste
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;

    const newDigits = ['', '', '', '', '', ''];
    for (let i = 0; i < pastedData.length; i++) {
      newDigits[i] = pastedData[i];
    }
    setDigits(newDigits);

    if (pastedData.length === 6) {
      executeVerification(pastedData);
    } else {
      inputRefs.current[pastedData.length]?.focus();
    }
  };

  // Execute OTP Verification
  const executeVerification = async (codeToVerify?: string) => {
    const code = codeToVerify || digits.join('');
    if (code.length < 4) {
      setError('Please enter the full 6-digit verification code.');
      return;
    }

    setIsVerifying(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          email: channel === 'email' ? email.trim() : undefined,
          phone: channel === 'phone' ? phone.trim() : undefined,
          token: code,
          type: initialType,
          next,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid verification code. Please check and try again.');
        return;
      }

      setSuccessMsg(data.message || 'Verification successful! Logging you in...');

      const targetDestination = data.redirectUrl || next || '/';

      if (onSuccess) {
        onSuccess(targetDestination);
      } else {
        setTimeout(() => {
          router.push(targetDestination);
          router.refresh();
        }, 800);
      }
    } catch {
      setError('A network error occurred while verifying code. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      {(title || subtitle) && (
        <div className="text-center mb-6">
          {title && (
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <KeyRound className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
              <span>{title}</span>
            </h3>
          )}
          {subtitle && (
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Channel Switcher */}
      {showChannelToggle && step === 'target' && (
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => {
              setChannel('email');
              setError(null);
            }}
            className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
              channel === 'email'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email OTP</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setChannel('phone');
              setError(null);
            }}
            className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
              channel === 'phone'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>SMS / Mobile OTP</span>
          </button>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success Alert */}
      {successMsg && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-xs text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* STEP 1: Enter Email or Phone */}
      {step === 'target' ? (
        <form onSubmit={handleSendOTP} className="space-y-4">
          {channel === 'email' ? (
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
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                A 6-digit one-time code will be dispatched to your email via Supabase Auth.
              </p>
            </div>
          ) : (
            <div>
              <Input
                label="Mobile Phone Number (E.164 with Country Code)"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
                autoComplete="tel"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Include country code (e.g. +91 for India, +1 for US). Delivered via Twilio SMS.
              </p>
            </div>
          )}

          <Button type="submit" size="lg" fullWidth isLoading={isSending} className="mt-2">
            <span>Send Verification Code</span>
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Button>
        </form>
      ) : (
        /* STEP 2: 6-Digit OTP Code Input */
        <div className="space-y-5">
          {/* Target Indicator */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2 truncate">
              {channel === 'email' ? (
                <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
              ) : (
                <Smartphone className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
              )}
              <span className="font-mono text-slate-900 dark:text-slate-200 truncate">
                {channel === 'email' ? email : phone}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('target');
                setDigits(['', '', '', '', '', '']);
                setError(null);
                setSuccessMsg(null);
              }}
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold ml-2 flex-shrink-0 text-[11px]"
            >
              Change
            </button>
          </div>

          {/* 6-Digit Boxes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 text-center mb-3">
              Enter 6-Digit One-Time Password
            </label>

            <div className="flex justify-center items-center gap-2 sm:gap-3">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  className="w-11 h-14 sm:w-12 sm:h-16 text-center text-xl sm:text-2xl font-bold font-mono rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all duration-150"
                  aria-label={`Digit ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Verify Button */}
          <Button
            type="button"
            size="lg"
            fullWidth
            isLoading={isVerifying}
            disabled={digits.join('').length < 4 || isVerifying}
            onClick={() => executeVerification()}
          >
            <span>Verify OTP &amp; Authenticate</span>
            <CheckCircle2 className="h-4 w-4 ml-1.5" />
          </Button>

          {/* Resend Action */}
          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200 dark:border-slate-800/80">
            <span className="text-slate-500 dark:text-slate-400">Didn&apos;t receive code?</span>

            <button
              type="button"
              disabled={countdown > 0 || isSending}
              onClick={() => handleSendOTP()}
              className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-400 hover:text-blue-500 dark:hover:text-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isSending ? 'animate-spin' : ''}`} />
              {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend code'}
            </button>
          </div>
        </div>
      )}

      {/* Supabase Provider Security Badge */}
      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" />
        <span>Supabase Provider Authentication &bull; Zero-Trust TLS</span>
      </div>
    </div>
  );
}
