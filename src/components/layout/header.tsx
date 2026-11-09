'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowRight,
  LogOut,
  Shield,
  User,
  LayoutDashboard,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNavItems } from '@/config/navigation';
import { UserProfileNav, type UserProfileData } from './user-profile-nav';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isAuthPage =
    pathname.startsWith('/login') ||
    pathname.startsWith('/admin/login') ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/reset-password') ||
    pathname.startsWith('/unauthorized');

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsMobileMenuOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Fetch verified user profile from /api/auth/me and keep synchronized with Supabase Auth
  useEffect(() => {
    let isSubscribed = true;

    async function loadUserProfile() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (isSubscribed) {
            if (data.authenticated && data.user) {
              setUserProfile(data.user);
            } else {
              setUserProfile(null);
            }
          }
        }
      } catch {
        if (isSubscribed) setUserProfile(null);
      }
    }

    if (!isAuthPage) {
      loadUserProfile();

      // Listen for client-side auth state changes (login, logout, token refresh)
      import('@/lib/supabase/client').then(({ createClient }) => {
        try {
          const supabase = createClient();
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange(() => {
            loadUserProfile();
          });

          return () => {
            subscription.unsubscribe();
          };
        } catch {
          // Fallback if client cannot initialize
        }
      });
    }

    return () => {
      isSubscribed = false;
    };
  }, [pathname, isAuthPage]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const initials = userProfile?.fullName
    ? userProfile.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : userProfile?.email
    ? userProfile.email[0].toUpperCase()
    : 'U';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="QUINTECH Technologies Home">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-wider bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                QUINTECH
              </span>
              <span className="text-[9px] tracking-[0.2em] text-slate-500 -mt-1 uppercase">
                Technologies
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Hidden on Auth Pages */}
          {!isAuthPage && (
            <div className="hidden lg:flex items-center gap-1">
              {mainNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200',
                    pathname === item.href
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-500/10'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50'
                  )}
                >
                  {item.label}
                </Link>
              ))}

              {userProfile?.isAdmin && (
                <Link
                  href="/admin"
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-1.5',
                    pathname.startsWith('/admin')
                      ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10'
                      : 'text-cyan-600/80 hover:text-cyan-500 hover:bg-cyan-500/10 dark:text-cyan-400/80 dark:hover:text-cyan-300 dark:hover:bg-cyan-500/10'
                  )}
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50 transition-colors"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5 text-slate-700" />}
              </button>
            )}

            {!isAuthPage ? (
              <>
                {/* CTA Button - Desktop */}
                <Link
                  href="/start-project"
                  className="hidden xl:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] rounded-full transition-all shadow-sm hover:shadow"
                >
                  Start Your Project
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {/* Logged-In: Rounded Profile Component | Logged-Out: Sign In & Create Account */}
                {userProfile ? (
                  <UserProfileNav user={userProfile} />
                ) : (
                  <div className="hidden sm:flex items-center gap-2">
                    <Link
                      href="/login"
                      className="inline-flex items-center px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-full transition-colors border border-slate-300 dark:border-slate-800"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="inline-flex items-center px-4 py-1.5 text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] rounded-full transition-all shadow-sm"
                    >
                      Create Account
                    </Link>
                  </div>
                )}

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                  aria-label="Toggle mobile menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                Portal Entry
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {!isAuthPage && (
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-6 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
                {/* Navigation Links */}
                {mainNavItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                        pathname === item.href
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-500/10'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Start Your Project CTA */}
                <div className="pt-2 pb-1">
                  <Link
                    href="/start-project"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-sm w-full"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* User Profile Card / Authentication Section in Mobile Menu */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
                  {userProfile ? (
                    <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
                      {/* Identity Row */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm overflow-hidden flex-shrink-0">
                          {userProfile.avatarUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={userProfile.avatarUrl}
                              alt={userProfile.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            initials
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {userProfile.fullName}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {userProfile.email}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-blue-700 dark:text-cyan-300 border border-blue-500/30">
                          {userProfile.roleDisplay}
                        </span>
                      </div>

                      {/* Quick Portal Links */}
                      <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                        <Link
                          href="/dashboard"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          <LayoutDashboard className="h-3.5 w-3.5 text-blue-500" />
                          Dashboard
                        </Link>
                        <Link
                          href="/account"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          <User className="h-3.5 w-3.5 text-cyan-500" />
                          My Profile
                        </Link>
                        <Link
                          href="/settings"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          <Settings className="h-3.5 w-3.5 text-slate-400" />
                          Settings
                        </Link>
                        <Link
                          href="/settings#security"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                          Security
                        </Link>
                      </div>

                      {userProfile.isAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 text-xs font-semibold"
                        >
                          <Shield className="h-4 w-4" />
                          Administrator Portal
                        </Link>
                      )}

                      <a
                        href="/api/auth/signout"
                        className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors w-full"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign Out
                      </a>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors text-center shadow-sm"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors text-center"
                      >
                        Create Account
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </header>
  );
}
