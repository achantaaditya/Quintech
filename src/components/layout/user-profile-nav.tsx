'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  User,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Shield,
  HelpCircle,
  LogOut,
  Sparkles,
} from 'lucide-react';

export interface UserProfileData {
  id: string;
  email: string;
  fullName: string;
  phone?: string | null;
  avatarUrl?: string | null;
  role: 'administrator' | 'employee' | 'client' | 'user';
  roleDisplay: string;
  isAdmin: boolean;
  authProvider?: string;
  hasPassword?: boolean;
  accountStatus?: string;
  emailVerified?: boolean;
  createdAt?: string;
}

interface UserProfileNavProps {
  user: UserProfileData;
  className?: string;
}

export function UserProfileNav({ user, className = '' }: UserProfileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Compute initials for avatar fallback
  const initials = user.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : user.email
    ? user.email[0].toUpperCase()
    : 'U';

  // Role Badge Styling
  const roleBadgeStyles: Record<string, { bg: string; text: string; border: string }> = {
    administrator: {
      bg: 'bg-cyan-500/15 dark:bg-cyan-500/20',
      text: 'text-cyan-700 dark:text-cyan-300 font-semibold',
      border: 'border-cyan-500/30',
    },
    employee: {
      bg: 'bg-indigo-500/15 dark:bg-indigo-500/20',
      text: 'text-indigo-700 dark:text-indigo-300 font-semibold',
      border: 'border-indigo-500/30',
    },
    client: {
      bg: 'bg-emerald-500/15 dark:bg-emerald-500/20',
      text: 'text-emerald-700 dark:text-emerald-300 font-semibold',
      border: 'border-emerald-500/30',
    },
    user: {
      bg: 'bg-blue-500/10 dark:bg-blue-500/15',
      text: 'text-blue-700 dark:text-blue-300 font-medium',
      border: 'border-blue-500/25',
    },
  };

  const currentRoleStyle = roleBadgeStyles[user.role] || roleBadgeStyles.user;

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Profile Pill Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="group flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800/90 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      >
        {/* User Avatar */}
        <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden flex-shrink-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-[1px] shadow-sm">
          {user.avatarUrl && !imageError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover rounded-full bg-slate-900"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-[11px] font-bold text-white tracking-tight">
              {initials}
            </div>
          )}
          {/* Active status indicator dot */}
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-white dark:ring-slate-950" />
        </div>

        {/* User Name & Role (Hidden on ultra-small screens, visible sm+) */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-left">
          <span className="font-semibold text-slate-800 dark:text-slate-100 max-w-[110px] md:max-w-[140px] truncate">
            {user.fullName}
          </span>
          <span className="text-slate-300 dark:text-slate-700 select-none">|</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] tracking-wide border ${currentRoleStyle.bg} ${currentRoleStyle.text} ${currentRoleStyle.border}`}
          >
            {user.roleDisplay}
          </span>
        </div>

        {/* Dropdown Chevron */}
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Profile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 z-50 overflow-hidden"
          >
            {/* User Identity Header */}
            <div className="p-4 bg-gradient-to-br from-slate-50 to-blue-50/40 dark:from-slate-900/80 dark:to-blue-950/20 border-b border-slate-200/80 dark:border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 bg-gradient-to-br from-blue-500 to-cyan-400 p-[1.5px] shadow-md">
                  {user.avatarUrl && !imageError ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={user.avatarUrl}
                      alt={user.fullName}
                      className="w-full h-full object-cover rounded-full bg-slate-900"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-sm font-bold text-white">
                      {initials}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {user.fullName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Account Type Banner */}
              <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 text-xs">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Account Type:</span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${currentRoleStyle.bg} ${currentRoleStyle.text} ${currentRoleStyle.border}`}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  {user.roleDisplay}
                </span>
              </div>
            </div>

            {/* Menu Links */}
            <div className="p-2 space-y-0.5 text-xs font-medium">
              <Link
                href="/account"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
              >
                <User className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <span>My Profile</span>
              </Link>

              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-cyan-500 flex-shrink-0" />
                <span>My Dashboard</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
              >
                <Settings className="h-4 w-4 text-slate-400 flex-shrink-0" />
                <span>Account Settings</span>
              </Link>

              <Link
                href="/settings#security"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span>Security Settings</span>
              </Link>

              {/* Administrator Only Option */}
              {user.isAdmin && (
                <div className="pt-1 mt-1 border-t border-slate-200/60 dark:border-slate-800/60">
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10 font-semibold transition-colors"
                  >
                    <Shield className="h-4 w-4 text-cyan-500 flex-shrink-0" />
                    <span>Administrator Dashboard</span>
                  </Link>
                </div>
              )}

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
              >
                <HelpCircle className="h-4 w-4 text-slate-400 flex-shrink-0" />
                <span>Help &amp; Support</span>
              </Link>
            </div>

            {/* Sign Out Action */}
            <div className="p-2 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40">
              <a
                href="/api/auth/signout"
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors w-full"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
