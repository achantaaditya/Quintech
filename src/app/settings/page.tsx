'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  Settings,
  Shield,
  ShieldCheck,
  Lock,
  Sun,
  Moon,
  Laptop,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  LogOut,
  ArrowRight,
  KeyRound,
  Sparkles,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GradientBackground } from '@/components/ui/gradient-background';
import { type UserProfileData } from '@/components/layout/user-profile-nav';

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Password Change Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setProfile(data.user);
          } else {
            router.push('/login?next=/settings&notice=auth_required');
          }
        } else {
          router.push('/login?next=/settings&notice=auth_required');
        }
      } catch {
        router.push('/login?next=/settings&notice=auth_required');
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();
  }, [router]);

  // Live password security verification
  const passwordRequirements = useMemo(() => {
    return [
      { id: 'length', text: 'At least 8 characters', met: newPassword.length >= 8 },
      { id: 'upper', text: 'At least 1 uppercase letter (A-Z)', met: /[A-Z]/.test(newPassword) },
      { id: 'lower', text: 'At least 1 lowercase letter (a-z)', met: /[a-z]/.test(newPassword) },
      { id: 'number', text: 'At least 1 number (0-9)', met: /[0-9]/.test(newPassword) },
      {
        id: 'special',
        text: 'At least 1 special character (!@#$%^&*)',
        met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(newPassword),
      },
    ];
  }, [newPassword]);

  const allRequirementsMet = passwordRequirements.every((req) => req.met);
  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (profile?.hasPassword !== false && !currentPassword) {
      setPasswordStatus({
        type: 'error',
        text: 'Please enter your current password.',
      });
      return;
    }

    if (!allRequirementsMet) {
      setPasswordStatus({
        type: 'error',
        text: 'Please satisfy all password complexity requirements.',
      });
      return;
    }

    if (!passwordsMatch) {
      setPasswordStatus({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setIsChangingPassword(true);
    setPasswordStatus(null);

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: profile?.hasPassword !== false ? currentPassword : undefined,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPasswordStatus({
          type: 'error',
          text: data.error || 'Your current password is incorrect. Please try again.',
        });
      } else {
        setPasswordStatus({
          type: 'success',
          text: data.message || 'Your password has been updated successfully.',
        });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        if (profile) {
          setProfile({ ...profile, hasPassword: true });
        }
      }
    } catch {
      setPasswordStatus({
        type: 'error',
        text: 'Network error. Please try again later.',
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-500">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center animate-spin">
            <Settings className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-sm font-medium">Loading settings &amp; preferences...</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="relative min-h-screen py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Breadcrumb */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Account &amp; Security Settings
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Configure system appearance, change your password, and review session security.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Dashboard &rarr;
          </Link>
        </div>

        {/* 1. Theme / Appearance Section */}
        <Card variant="glass" className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-4">
            <Sun className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Interface Appearance
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
            Choose your preferred color theme across the Quintech Technologies ecosystem.
          </p>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-xs font-semibold transition-all ${
                theme === 'light'
                  ? 'bg-blue-500/10 border-blue-500 text-blue-600 shadow-sm'
                  : 'bg-slate-100/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200/60'
              }`}
            >
              <Sun className="h-5 w-5 mb-2 text-amber-500" />
              <span>Light Mode</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-xs font-semibold transition-all ${
                theme === 'dark'
                  ? 'bg-blue-500/10 border-blue-500 text-blue-400 shadow-sm'
                  : 'bg-slate-100/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-800/60'
              }`}
            >
              <Moon className="h-5 w-5 mb-2 text-cyan-400" />
              <span>Dark Mode</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('system')}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-xs font-semibold transition-all ${
                theme === 'system'
                  ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-cyan-400 shadow-sm'
                  : 'bg-slate-100/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-800/60'
              }`}
            >
              <Laptop className="h-5 w-5 mb-2 text-slate-400" />
              <span>System Default</span>
            </button>
          </div>
        </Card>

        {/* 2. Security & Password Section (#security) */}
        <div id="security">
          <Card variant="glass" className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5 mb-2">
              <KeyRound className="h-5 w-5 text-blue-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Change Password
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
              Keep your credentials secure by updating your password regularly.
            </p>

            {passwordStatus && (
              <div
                className={`mb-6 p-4 rounded-2xl border flex items-start gap-3 text-xs sm:text-sm ${
                  passwordStatus.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
                }`}
              >
                {passwordStatus.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                )}
                <span>{passwordStatus.text}</span>
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-4">
              {profile.hasPassword !== false ? (
                <div className="relative">
                  <Input
                    label="Current / Old Password *"
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3.5 top-9 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                    aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                  >
                    {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-start gap-2.5 text-xs text-blue-700 dark:text-cyan-300">
                  <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>
                    You are signed in with your social account ({profile.authProvider || 'OAuth'}). You can set a password below to enable email &amp; password sign-in.
                  </span>
                </div>
              )}

              <div className="relative">
                <Input
                  label="New Password *"
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter a new strong password"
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

              {/* Password checklist */}
              {newPassword.length > 0 && (
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">
                    Security Requirements:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {passwordRequirements.map((req) => (
                      <div key={req.id} className="flex items-center gap-1.5 text-[11px]">
                        {req.met ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-400 dark:border-slate-600 flex-shrink-0" />
                        )}
                        <span className={req.met ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-500'}>
                          {req.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Input
                  label="Confirm New Password *"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  required
                />
              </div>

              {confirmPassword.length > 0 && (
                <div className="text-xs">
                  {passwordsMatch ? (
                    <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Passwords match
                    </span>
                  ) : (
                    <span className="text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" /> Passwords do not match
                    </span>
                  )}
                </div>
              )}

              <div className="pt-3">
                <Button
                  type="submit"
                  size="md"
                  isLoading={isChangingPassword}
                  disabled={isChangingPassword || !allRequirementsMet || !passwordsMatch}
                >
                  <span>Update Password</span>
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* 3. Authentication Providers Status */}
        <Card variant="glass" className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-2">
            <Lock className="h-5 w-5 text-purple-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Connected Authentication Providers
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
            Review which identity providers are authorized for your QUINTECH corporate account.
          </p>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <span className="font-bold text-xs text-blue-600">G</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Google OAuth</p>
                  <p className="text-[11px] text-slate-500">Sign in with Google credentials</p>
                </div>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/25">
                Enabled
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-500/10 flex items-center justify-center">
                  <span className="font-bold text-xs text-slate-800 dark:text-white">GH</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">GitHub OAuth</p>
                  <p className="text-[11px] text-slate-500">Sign in with GitHub developer identity</p>
                </div>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/25">
                Enabled
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Corporate Email &amp; Password</p>
                  <p className="text-[11px] text-slate-500">Encrypted with bcrypt and validated server-side</p>
                </div>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/25">
                Active
              </span>
            </div>
          </div>
        </Card>

        {/* 4. Session & Sign Out Section */}
        <div className="p-6 rounded-3xl bg-red-500/5 border border-red-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              End Active Session
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Securely sign out of your QUINTECH Technologies session on this device.
            </p>
          </div>

          <a
            href="/api/auth/signout"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors shadow-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out of Portal</span>
          </a>
        </div>
      </div>
    </div>
  );
}
