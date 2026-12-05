'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Cookie,
  Shield,
  Settings2,
  Check,
  X,
  Lock,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  consentedAt: string;
}

const COOKIE_STORAGE_KEY = 'quintech_cookie_consent_v1';

export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [preferences, setPreferences] = useState<{
    necessary: boolean;
    analytics: boolean;
    functional: boolean;
    marketing: boolean;
  }>({
    necessary: true,
    analytics: false,
    functional: true,
    marketing: false,
  });

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout> | undefined;
    const initTimer = setTimeout(() => {
      setMounted(true);

      try {
        const stored = localStorage.getItem(COOKIE_STORAGE_KEY);
        if (!stored) {
          // Show banner after brief delay
          showTimer = setTimeout(() => setIsVisible(true), 1200);
        } else {
          const parsed = JSON.parse(stored);
          setPreferences({
            necessary: true,
            analytics: Boolean(parsed.analytics),
            functional: Boolean(parsed.functional),
            marketing: Boolean(parsed.marketing),
          });
        }
      } catch {
        setIsVisible(true);
      }
    }, 0);

    return () => {
      clearTimeout(initTimer);
      if (showTimer) clearTimeout(showTimer);
    };
  }, []);

  // Listen for open-cookie-preferences event from footer or dashboard
  useEffect(() => {
    const handleOpen = () => {
      setIsModalOpen(true);
    };

    window.addEventListener('open-cookie-preferences', handleOpen);
    return () => window.removeEventListener('open-cookie-preferences', handleOpen);
  }, []);

  const saveConsent = (prefs: {
    necessary: boolean;
    analytics: boolean;
    functional: boolean;
    marketing: boolean;
  }) => {
    const consentPayload: CookiePreferences = {
      ...prefs,
      necessary: true,
      consentedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(consentPayload));
      // Also write standard cookie so edge server can respect it
      document.cookie = `quintech_cookie_consent=${encodeURIComponent(
        JSON.stringify({
          analytics: prefs.analytics,
          functional: prefs.functional,
        })
      )}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (e) {
      console.warn('Could not save cookie consent:', e);
    }

    setPreferences(prefs);
    setIsVisible(false);
    setIsModalOpen(false);
  };

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      functional: true,
      marketing: true,
    });
  };

  const handleRejectNonEssential = () => {
    saveConsent({
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false,
    });
  };

  const handleSaveCustom = () => {
    saveConsent(preferences);
  };

  if (!mounted) return null;

  return (
    <>
      {/* ============================================================ */}
      {/* 1. FLOATING COOKIE CONSENT BANNER */}
      {/* ============================================================ */}
      {isVisible && !isModalOpen && (
        <div
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xl z-50 animate-slideUp"
        >
          <div className="p-5 sm:p-6 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 shadow-2xl shadow-blue-500/10 space-y-4 text-slate-900 dark:text-white">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                <Cookie className="h-5 w-5" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Privacy &amp; Cookie Preferences
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20">
                    GDPR &amp; DPDPA
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  QUINTECH TECHNOLOGIES uses strictly necessary cookies for authentication and platform security, plus optional cookies for analytics and performance. You can customize or reject non-essential cookies at any time.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <Link
                  href="/privacy-policy"
                  className="hover:text-blue-600 dark:hover:text-cyan-400 underline"
                >
                  Privacy Policy
                </Link>
                <span>&bull;</span>
                <Link
                  href="/cookie-policy"
                  className="hover:text-blue-600 dark:hover:text-cyan-400 underline"
                >
                  Cookie Policy
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>Customize</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                Reject Non-Essential
              </button>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="hidden sm:inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                Customize
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="col-span-1 sm:col-span-1 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 2. CUSTOMIZE COOKIE PREFERENCES MODAL */}
      {/* ============================================================ */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn"
        >
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6 text-slate-900 dark:text-white">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h2 id="cookie-modal-title" className="text-base sm:text-lg font-bold">
                    Cookie &amp; Tracking Preferences
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Control how QUINTECH TECHNOLOGIES uses cookies and analytics.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close preferences"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cookie Categories */}
            <div className="space-y-4">
              {/* Category 1: Strictly Necessary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Strictly Necessary Cookies
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Always Active
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Essential for website security, user authentication sessions (Supabase Auth tokens), load balancing, and CSRF protection. Cannot be switched off without disabling core platform operations.
                </p>
              </div>

              {/* Category 2: Functional & UI Preferences */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Settings2 className="h-4 w-4 text-blue-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Functional &amp; Preference Cookies
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.functional}
                      onChange={(e) =>
                        setPreferences({ ...preferences, functional: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600" />
                  </label>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Remembers your display theme (Dark/Light mode), language, and workspace layout across sessions.
                </p>
              </div>

              {/* Category 3: Performance & Analytics */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-cyan-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Performance &amp; Analytics Cookies
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) =>
                        setPreferences({ ...preferences, analytics: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600" />
                  </label>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Allows us to count visits and traffic sources anonymously so we can measure and improve the performance of our technology services without identifying you individually.
                </p>
              </div>

              {/* Category 4: Marketing & Announcements */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cookie className="h-4 w-4 text-purple-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Marketing &amp; Product Updates
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={(e) =>
                        setPreferences({ ...preferences, marketing: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600" />
                  </label>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Used occasionally to provide relevant technology announcements and updates regarding BharatSetu AI and Quintech platforms.
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/cookie-policy"
                onClick={() => setIsModalOpen(false)}
                className="text-xs text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
              >
                <span>Read Full Cookie Policy</span>
                <ExternalLink className="h-3 w-3" />
              </Link>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRejectNonEssential}
                  className="flex-1 sm:flex-initial"
                >
                  Reject All
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSaveCustom}
                  className="flex-1 sm:flex-initial"
                >
                  Save Preferences
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
