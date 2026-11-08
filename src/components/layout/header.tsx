'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowRight, LogOut, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNavItems } from '@/config/navigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isAuthPage =
    pathname.startsWith('/login') ||
    pathname.startsWith('/admin/login') ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/reset-password') ||
    pathname.startsWith('/unauthorized');

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Check current session state on client
  useEffect(() => {
    async function checkAuth() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          setUserEmail(user.email || null);
          const { data: adminRecord } = await supabase
            .from('admin_users')
            .select('id')
            .eq('user_id', user.id)
            .eq('is_active', true)
            .maybeSingle();

          setIsAdmin(!!adminRecord);
        } else {
          setUserEmail(null);
          setIsAdmin(false);
        }
      } catch {
        // Fallback if Supabase is unconfigured
      }
    }

    if (!isAuthPage) {
      checkAuth();
    }
  }, [pathname, isAuthPage]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/50 shadow-md shadow-slate-900/5 dark:shadow-black/10'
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

              {isAdmin && (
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
          <div className="flex items-center gap-3">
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
                  href="/contact"
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-200 shadow-md shadow-blue-500/20"
                >
                  Get in Touch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {/* Sign In / Sign Out Button */}
                {userEmail ? (
                  <a
                    href="/api/auth/signout"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors border border-slate-300 dark:border-slate-800"
                    title={`Sign out of ${userEmail}`}
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </a>
                ) : (
                  <Link
                    href="/login"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-xl transition-colors border border-slate-300 dark:border-slate-800 shadow-sm"
                  >
                    Sign In
                  </Link>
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

      {/* Mobile Menu */}
      {!isAuthPage && (
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/50 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
                {mainNavItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'block px-4 py-3 rounded-xl text-base font-medium transition-colors',
                        pathname === item.href
                          ? 'text-blue-400 bg-blue-500/10'
                          : 'text-slate-300 hover:text-white hover:bg-slate-900'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                {isAdmin && (
                  <div className="pt-2">
                    <Link
                      href="/admin"
                      className="block px-4 py-3 rounded-xl text-base font-medium text-cyan-400 bg-cyan-500/10"
                    >
                      Administrator Dashboard
                    </Link>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  {userEmail ? (
                    <>
                      <div className="px-4 py-1 text-xs text-slate-400 truncate">
                        Signed in as <span className="text-cyan-400 font-mono">{userEmail}</span>
                      </div>
                      <a
                        href="/api/auth/signout"
                        className="flex items-center gap-2 px-4 py-3 rounded-xl text-base font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </a>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href="/login"
                        className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors text-center"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors text-center"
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
