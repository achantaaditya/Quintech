'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Briefcase,
  Bell,
  Settings,
  Shield,
  ShieldCheck,
  HelpCircle,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
  ArrowRight,
  Lock,
  Clock,
  Sparkles,
  Cpu,
  Layers,
  ChevronRight,
  Mail,
  Phone,
  KeyRound,
  RefreshCw,
  Send,
  Calendar,
  Activity,
  Check,
  Server,
  Terminal,
  Globe,
  CheckCheck,
  Download,
  Trash2,
  FileText,
  FileCheck,
  Cookie,
  Building,
  UserCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GradientBackground } from '@/components/ui/gradient-background';
import { servicesData } from '@/config/services-data';
import { type UserProfileData } from '@/components/layout/user-profile-nav';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'security' | 'system' | 'account' | 'announcement' | 'project';
  is_read: boolean;
  link?: string;
  created_at: string;
}

export interface EnterpriseProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  status: string;
  technologies: string[];
  features?: string[];
  isFeatured?: boolean;
}

export interface ActivityItem {
  id: string;
  type: 'login' | 'security' | 'profile' | 'project';
  title: string;
  description: string;
  status: 'success' | 'failed' | 'info';
  method?: string;
  ipAddress?: string;
  device?: string;
  timestamp: string;
}

export interface UserPreferences {
  emailNotifications: boolean;
  securityAlerts: boolean;
  productUpdates: boolean;
  theme?: string;
}

export interface ProjectRequestItem {
  id: string;
  inquiry_number: string;
  project_name: string;
  category: string;
  description: string;
  problem_statement?: string;
  objectives?: string;
  target_audience?: string;
  expected_outcome?: string;
  technical_requirements?: string;
  preferred_technologies?: string[];
  integrations?: string;
  budget: string;
  timeline: string;
  priority: string;
  status: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  project_attachments?: Array<{
    id: string;
    file_name: string;
    file_path: string;
    file_size?: number;
    file_type?: string;
  }>;
  project_updates?: Array<{
    id: string;
    title: string;
    message: string;
    author_name: string;
    created_at: string;
  }>;
  project_status_history?: Array<{
    id: string;
    previous_status?: string;
    new_status: string;
    notes?: string;
    created_at: string;
  }>;
}

type TabType =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'requests'
  | 'services'
  | 'notifications'
  | 'account-settings'
  | 'security'
  | 'privacy'
  | 'support';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Navigation tab state
  const initialTab = (searchParams.get('tab') as TabType) || 'overview';
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  // User profile state
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  // Data states
  const [projects, setProjects] = useState<EnterpriseProject[]>([]);
  const [projectRequests, setProjectRequests] = useState<ProjectRequestItem[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ProjectRequestItem | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [currentSession, setCurrentSession] = useState<{
    ipAddress?: string;
    device?: string;
    lastSignIn?: string;
  }>({});
  const [preferences, setPreferences] = useState<UserPreferences>({
    emailNotifications: true,
    securityAlerts: true,
    productUpdates: true,
  });

  // Profile Edit Form State
  const [editFullName, setEditFullName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Change Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Preferences Form State
  const [isUpdatingPreferences, setIsUpdatingPreferences] = useState(false);
  const [preferencesStatus, setPreferencesStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Support Enquiry Form State
  const [supportSubject, setSupportSubject] = useState('');
  const [supportCategory, setSupportCategory] = useState('Enterprise Consultation');
  const [supportMessage, setSupportMessage] = useState('');
  const [isSendingSupport, setIsSendingSupport] = useState(false);
  const [supportStatus, setSupportStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Privacy Rights State
  const [privacyRequests, setPrivacyRequests] = useState<
    Array<{
      id: string;
      request_number?: string;
      request_type?: string;
      status?: string;
      created_at: string;
    }>
  >([]);
  const [isDownloadingData, setIsDownloadingData] = useState(false);
  const [showDeletionConfirm, setShowDeletionConfirm] = useState(false);
  const [deletionEmailInput, setDeletionEmailInput] = useState('');
  const [isSubmittingDeletion, setIsSubmittingDeletion] = useState(false);
  const [deletionStatus, setDeletionStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [privacyInquirySubject, setPrivacyInquirySubject] = useState('');
  const [privacyInquiryMessage, setPrivacyInquiryMessage] = useState('');
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [privacyInquiryStatus, setPrivacyInquiryStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Notifications Filter State
  const [notificationFilter, setNotificationFilter] = useState<'all' | 'unread'>('all');

  // Change URL query when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `/dashboard?tab=${tab}`);
  };

  // Load initial data
  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setProfile(data.user);
            setEditFullName(data.user.fullName || '');
            setEditPhone(data.user.phone || '');
          } else {
            router.push('/login?next=/dashboard&notice=auth_required');
            return;
          }
        } else {
          router.push('/login?next=/dashboard&notice=auth_required');
          return;
        }

        // Parallel fetch for secondary data
        fetch('/api/user/projects')
          .then((r) => r.json())
          .then((d) => setProjects(d.projects || []))
          .catch(() => {});

        fetch('/api/user/notifications')
          .then((r) => r.json())
          .then((d) => {
            setNotifications(d.notifications || []);
            setUnreadCount(d.unreadCount || 0);
          })
          .catch(() => {});

        fetch('/api/user/activity')
          .then((r) => r.json())
          .then((d) => {
            setActivities(d.activities || []);
            if (d.currentSession) setCurrentSession(d.currentSession);
          })
          .catch(() => {});

        fetch('/api/user/preferences')
          .then((r) => r.json())
          .then((d) => {
            if (d.preferences) setPreferences(d.preferences);
          })
          .catch(() => {});

        fetch('/api/user/privacy-request')
          .then((r) => r.json())
          .then((d) => {
            if (d.requests) setPrivacyRequests(d.requests);
          })
          .catch(() => {});

        fetch('/api/project-requests')
          .then((r) => r.json())
          .then((d) => {
            if (d.requests) setProjectRequests(d.requests);
          })
          .catch(() => {});
      } catch {
        router.push('/login?next=/dashboard&notice=auth_required');
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [router]);

  // Profile completion calculation
  const profileCompletion = useMemo(() => {
    if (!profile) return { percentage: 0, items: [] };

    const items = [
      { label: 'Corporate account created', completed: true },
      { label: 'Full name registered', completed: Boolean(profile.fullName?.trim()) },
      { label: 'Corporate email verified', completed: Boolean(profile.emailVerified) },
      { label: 'Contact phone provided', completed: Boolean(profile.phone?.trim()) },
    ];

    const completedCount = items.filter((i) => i.completed).length;
    const percentage = Math.round((completedCount / items.length) * 100);

    return { percentage, items };
  }, [profile]);

  // Password requirements calculation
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

  // Handle Profile Update
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFullName.trim()) {
      setProfileStatus({ type: 'error', text: 'Full name cannot be empty.' });
      return;
    }

    setIsUpdatingProfile(true);
    setProfileStatus(null);

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: editFullName, phone: editPhone }),
      });

      const data = await res.json();
      if (!res.ok) {
        setProfileStatus({ type: 'error', text: data.error || 'Failed to update profile.' });
      } else {
        setProfileStatus({ type: 'success', text: 'Your profile has been updated successfully.' });
        setProfile((prev) => (prev ? { ...prev, fullName: editFullName, phone: editPhone } : null));
      }
    } catch {
      setProfileStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Handle Password Change (Old Password Required)
  const handleChangePassword = async (e: React.FormEvent) => {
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
      setPasswordStatus({ type: 'error', text: 'New password and confirmation do not match.' });
      return;
    }

    setIsChangingPassword(true);
    setPasswordStatus(null);

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPasswordStatus({
          type: 'error',
          text: data.error || 'Failed to update password. Please check your credentials.',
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
        text: 'An unexpected connection error occurred. Please try again.',
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Handle Preferences Update
  const handleUpdatePreferences = async (newPrefs: UserPreferences) => {
    setPreferences(newPrefs);
    setIsUpdatingPreferences(true);
    setPreferencesStatus(null);

    try {
      const res = await fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPrefs),
      });

      if (res.ok) {
        setPreferencesStatus({
          type: 'success',
          text: 'Communication preferences updated.',
        });
        setTimeout(() => setPreferencesStatus(null), 3500);
      }
    } catch {
      setPreferencesStatus({
        type: 'error',
        text: 'Failed to save preferences.',
      });
    } finally {
      setIsUpdatingPreferences(false);
    }
  };

  // Handle Mark Notification as Read
  const handleMarkNotificationRead = async (notificationId?: string, markAll = false) => {
    try {
      await fetch('/api/user/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationId, markAllAsRead: markAll }),
      });

      if (markAll) {
        setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
        setUnreadCount(0);
      } else if (notificationId) {
        setNotifications((prev) =>
          prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n))
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (e) {
      console.warn('Could not mark notification as read:', e);
    }
  };

  // Handle Support Inquiry Submission
  const handleSubmitSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject.trim() || !supportMessage.trim()) {
      setSupportStatus({ type: 'error', text: 'Please fill in both subject and message.' });
      return;
    }

    setIsSendingSupport(true);
    setSupportStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile?.fullName || 'Enterprise User',
          email: profile?.email || '',
          phone: profile?.phone || '',
          company: 'Corporate Client',
          service: supportCategory,
          subject: supportSubject,
          message: supportMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSupportStatus({ type: 'error', text: data.error || 'Failed to submit inquiry.' });
      } else {
        setSupportStatus({
          type: 'success',
          text: `Support ticket registered successfully. Ticket reference: ${data.data?.enquiryNumber || 'ENQ-CONFIRMED'}. Our team will respond shortly.`,
        });
        setSupportSubject('');
        setSupportMessage('');
      }
    } catch {
      setSupportStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setIsSendingSupport(false);
    }
  };

  // Handle Download Personal Data (GDPR / DPDPA export)
  const handleDownloadData = async () => {
    setIsDownloadingData(true);
    try {
      const res = await fetch('/api/user/privacy-data');
      if (!res.ok) throw new Error('Failed to generate data export');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `quintech-personal-data-${profile?.id?.slice(0, 8) || 'export'}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Failed to download data package. Please try again or contact privacy support.');
    } finally {
      setIsDownloadingData(false);
    }
  };

  // Handle Account Deletion Request
  const handleRequestDeletion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deletionEmailInput.trim().toLowerCase() !== profile?.email.toLowerCase()) {
      setDeletionStatus({
        type: 'error',
        text: 'Entered email does not match your registered account email.',
      });
      return;
    }

    setIsSubmittingDeletion(true);
    setDeletionStatus(null);

    try {
      const res = await fetch('/api/user/privacy-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'account_deletion',
          subject: 'Official Request for Account Deletion and Data Scrubbing',
          message: 'User initiated account deletion request via dashboard portal.',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setDeletionStatus({ type: 'error', text: data.error || 'Failed to submit deletion request.' });
      } else {
        setDeletionStatus({
          type: 'success',
          text: `Account deletion request registered successfully (${data.requestNumber}). A 30-day grace period has begun.`,
        });
        setShowDeletionConfirm(false);
        setDeletionEmailInput('');
        fetch('/api/user/privacy-request')
          .then((r) => r.json())
          .then((d) => setPrivacyRequests(d.requests || []))
          .catch(() => {});
      }
    } catch {
      setDeletionStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setIsSubmittingDeletion(false);
    }
  };

  // Handle Privacy Inquiry Submission
  const handlePrivacyInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyInquirySubject.trim() || !privacyInquiryMessage.trim()) return;

    setIsSubmittingInquiry(true);
    setPrivacyInquiryStatus(null);

    try {
      const res = await fetch('/api/user/privacy-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'privacy_inquiry',
          subject: privacyInquirySubject,
          message: privacyInquiryMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPrivacyInquiryStatus({ type: 'error', text: data.error || 'Failed to submit inquiry.' });
      } else {
        setPrivacyInquiryStatus({
          type: 'success',
          text: `Inquiry registered with reference ${data.requestNumber}. Our Privacy Officer will respond within 48 hours.`,
        });
        setPrivacyInquirySubject('');
        setPrivacyInquiryMessage('');
        fetch('/api/user/privacy-request')
          .then((r) => r.json())
          .then((d) => setPrivacyRequests(d.requests || []))
          .catch(() => {});
      }
    } catch {
      setPrivacyInquiryStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  // Handle Sign Out
  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' });
    } finally {
      window.location.href = '/login?notice=logged_out';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-500">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center animate-spin">
            <LayoutDashboard className="h-6 w-6 text-blue-500" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300">
            Initializing your enterprise workspace...
          </p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  // Initials for avatar
  const initials = profile.fullName
    ? profile.fullName
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const filteredNotifications =
    notificationFilter === 'unread'
      ? notifications.filter((n) => !n.is_read)
      : notifications;

  return (
    <div className="relative min-h-screen py-10 sm:py-16 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* ============================================================ */}
        {/* TOP DASHBOARD HEADER */}
        {/* ============================================================ */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-blue-500/5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* User Info & Greeting */}
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div className="relative group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/25 flex-shrink-0">
                  <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                    {profile.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.avatarUrl}
                        alt={profile.fullName}
                        className="w-full h-full object-cover rounded-[14px]"
                      />
                    ) : (
                      initials
                    )}
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20">
                    <Sparkles className="h-3 w-3" />
                    <span>QUINTECH Enterprise Hub</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck className="h-3 w-3" />
                    <span>{profile.roleDisplay}</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Welcome back, {profile.fullName}!
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    <span>{todayFormatted}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-cyan-500" />
                    <span>{profile.email}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Header Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              {/* Notification Bell Button */}
              <button
                onClick={() => handleTabChange('notifications')}
                className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                title="View Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleTabChange('profile')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <User className="h-4 w-4 text-blue-500" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => handleTabChange('security')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Shield className="h-4 w-4 text-cyan-500" />
                <span>Security</span>
              </button>

              {profile.isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all shadow-md shadow-cyan-500/20"
                >
                  <Cpu className="h-4 w-4" />
                  <span>Admin Console</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MAIN DASHBOARD BODY: SIDEBAR + CONTENT AREA */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ============================================================ */}
          {/* SIDEBAR NAVIGATION (Desktop 3 cols / Mobile scrollable pills) */}
          {/* ============================================================ */}
          <div className="lg:col-span-3 space-y-4">
            <div className="p-3 sm:p-4 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-blue-500/5">
              <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Workspace Navigation
              </p>

              <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
                <button
                  onClick={() => handleTabChange('overview')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'overview'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Overview</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'overview' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('profile')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'profile'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4" />
                    <span>My Profile</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'profile' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('projects')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'projects'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FolderGit2 className="h-4 w-4" />
                    <span>My Projects</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      activeTab === 'projects'
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {projects.length}
                  </span>
                </button>

                <button
                  onClick={() => handleTabChange('requests')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'requests'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4" />
                    <span>My Project Requests</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      activeTab === 'requests'
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300'
                    }`}
                  >
                    {projectRequests.length}
                  </span>
                </button>

                <button
                  onClick={() => handleTabChange('services')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'services'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-4 w-4" />
                    <span>My Services</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'services' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('notifications')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'notifications'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bell className="h-4 w-4" />
                    <span>Notifications</span>
                  </div>
                  {unreadCount > 0 ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white">
                      {unreadCount}
                    </span>
                  ) : (
                    <ChevronRight
                      className={`h-4 w-4 hidden lg:block ${
                        activeTab === 'notifications' ? 'opacity-100' : 'opacity-40'
                      }`}
                    />
                  )}
                </button>

                <div className="my-2 border-t border-slate-200 dark:border-slate-800 hidden lg:block" />

                <button
                  onClick={() => handleTabChange('account-settings')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'account-settings'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Settings className="h-4 w-4" />
                    <span>Account Settings</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'account-settings' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('security')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'security'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Shield className="h-4 w-4" />
                    <span>Security Settings</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'security' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('privacy')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'privacy'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4" />
                    <span>Privacy &amp; Data Rights</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'privacy' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <button
                  onClick={() => handleTabChange('support')}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all whitespace-nowrap lg:whitespace-normal w-full text-left ${
                    activeTab === 'support'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-4 w-4" />
                    <span>Help &amp; Support</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 hidden lg:block ${
                      activeTab === 'support' ? 'opacity-100' : 'opacity-40'
                    }`}
                  />
                </button>

                <div className="my-2 border-t border-slate-200 dark:border-slate-800 hidden lg:block" />

                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors w-full text-left"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </nav>
            </div>

            {/* Security Badge in Sidebar */}
            <div className="p-4 rounded-3xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/60 dark:border-slate-800 text-xs space-y-2 hidden lg:block">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                <span>Zero-Trust Enterprise Active</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Encrypted with TLS 256-bit and PostgreSQL Row Level Security governance.
              </p>
            </div>
          </div>

          {/* ============================================================ */}
          {/* MAIN CONTENT PANELS (9 cols) */}
          {/* ============================================================ */}
          <div className="lg:col-span-9 space-y-6">
            {/* ============================================================ */}
            {/* 1. OVERVIEW TAB */}
            {/* ============================================================ */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fadeIn">
                {/* 5 Metric Status Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Account Status */}
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Account Status
                      </span>
                      <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <p className="text-lg font-bold text-slate-900 dark:text-white capitalize">
                        {profile.accountStatus || 'Active'}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {profile.emailVerified ? 'Corporate verified identity' : 'Verification pending'}
                    </p>
                  </Card>

                  {/* Account Type */}
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Account Type
                      </span>
                      <span className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                        <Sparkles className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="text-lg font-bold text-slate-900 dark:text-white truncate">
                      {profile.roleDisplay}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Enterprise Tier Access
                    </p>
                  </Card>

                  {/* Profile Completion */}
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Profile Completion
                      </span>
                      <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-xs">
                        {profileCompletion.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${profileCompletion.percentage}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {profileCompletion.percentage === 100
                        ? '100% Complete & Optimized'
                        : `${profileCompletion.items.filter((i) => i.completed).length} of 4 steps completed`}
                    </p>
                  </Card>

                  {/* Active Projects */}
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Active Projects
                      </span>
                      <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <FolderGit2 className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      {projects.length} Active Platform{projects.length !== 1 ? 's' : ''}
                    </p>
                    <button
                      onClick={() => handleTabChange('projects')}
                      className="text-[11px] text-blue-600 dark:text-cyan-400 hover:underline mt-1 inline-flex items-center gap-1 font-medium"
                    >
                      <span>Explore Projects</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </Card>
                </div>

                {/* Profile Completion Checklist & Quick Tasks */}
                {profileCompletion.percentage < 100 && (
                  <Card variant="default" className="p-6 border border-amber-500/30 bg-amber-500/5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-amber-500" />
                          <span>Complete Your Enterprise Profile</span>
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          Complete all security and verification steps to unlock maximum quota and enterprise features.
                        </p>
                      </div>
                      <button
                        onClick={() => handleTabChange('profile')}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
                      >
                        Complete Now
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                      {profileCompletion.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          {item.completed ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-slate-400 dark:border-slate-600 flex-shrink-0" />
                          )}
                          <span className={item.completed ? 'line-through text-slate-400' : 'font-medium'}>
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Authorized Enterprise Portals */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Layers className="h-4 w-4 text-blue-500" />
                      <span>Enterprise Technology Portals</span>
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400">Authenticated Access</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Solutions Portal */}
                    <Card
                      variant="glass"
                      className="p-5 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 hover:shadow-lg transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                        <Layers className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        Enterprise Solutions
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Custom digital transformations, AI architectures, and cloud modernization workflows.
                      </p>
                      <Link
                        href="/solutions"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline mt-4"
                      >
                        <span>Launch Solutions Portal</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Card>

                    {/* Products Portal */}
                    <Card
                      variant="glass"
                      className="p-5 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 hover:shadow-lg transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                        <Cpu className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        Technology Products
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Proprietary AI platforms, scalable frameworks, and intelligent microservices.
                      </p>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline mt-4"
                      >
                        <span>Browse Products Catalog</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Card>

                    {/* Projects Portal */}
                    <Card
                      variant="glass"
                      className="p-5 border border-slate-200 dark:border-slate-800 hover:border-purple-500/40 hover:shadow-lg transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                        <FolderGit2 className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        Enterprise Projects
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Client case studies, benchmark architecture diagrams, and production milestones.
                      </p>
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline mt-4"
                      >
                        <span>View Project Case Studies</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Card>
                  </div>
                </div>

                {/* Recent Activity Snapshot */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Activity className="h-4 w-4 text-emerald-500" />
                      <span>Recent Activity &amp; Security Events</span>
                    </h2>
                    <button
                      onClick={() => handleTabChange('security')}
                      className="text-xs text-blue-600 dark:text-cyan-400 hover:underline font-medium"
                    >
                      View All Security Logs
                    </button>
                  </div>

                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {activities.slice(0, 3).map((act) => (
                        <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`p-2 rounded-xl flex-shrink-0 ${
                                act.status === 'success'
                                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                  : 'bg-red-500/10 text-red-500'
                              }`}
                            >
                              {act.type === 'login' ? (
                                <Lock className="h-4 w-4" />
                              ) : act.type === 'security' ? (
                                <KeyRound className="h-4 w-4" />
                              ) : (
                                <Activity className="h-4 w-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {act.title}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {act.description} {act.device ? `• ${act.device}` : ''}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500 whitespace-nowrap">
                            {new Date(act.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 2. MY PROFILE TAB */}
            {/* ============================================================ */}
            {activeTab === 'profile' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      My Corporate Profile
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Manage your personal and professional profile details.
                    </p>
                  </div>
                </div>

                {/* Profile Overview Card */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 p-0.5 flex-shrink-0 shadow-lg shadow-blue-500/20">
                        <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center text-white text-2xl font-bold">
                          {profile.avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={profile.avatarUrl}
                              alt={profile.fullName}
                              className="w-full h-full object-cover rounded-[14px]"
                            />
                          ) : (
                            initials
                          )}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {profile.fullName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <Mail className="h-3.5 w-3.5 text-blue-500" />
                          <span>{profile.email}</span>
                          {profile.emailVerified ? (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full border border-emerald-500/20">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Verified
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-amber-600 bg-amber-500/10 px-1.5 py-0.5 rounded-full">
                              Unverified
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          Member since {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Active Member'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs">
                      <span className="text-slate-400">Authentication Method</span>
                      <span className="font-bold text-slate-900 dark:text-white capitalize">
                        {profile.authProvider === 'google'
                          ? 'Google OAuth'
                          : profile.authProvider === 'github'
                          ? 'GitHub OAuth'
                          : 'Corporate Email & Password'}
                      </span>
                    </div>
                  </div>

                  {/* Profile Edit Form */}
                  <form onSubmit={handleUpdateProfile} className="space-y-5 pt-6">
                    {profileStatus && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
                          profileStatus.type === 'success'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        }`}
                      >
                        {profileStatus.type === 'success' ? (
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        )}
                        <span>{profileStatus.text}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Full Name *
                        </label>
                        <Input
                          type="text"
                          value={editFullName}
                          onChange={(e) => setEditFullName(e.target.value)}
                          placeholder="Your complete name"
                          required
                          className="bg-white/50 dark:bg-slate-950/50"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Contact Phone Number
                        </label>
                        <Input
                          type="tel"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="bg-white/50 dark:bg-slate-950/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                          <span>Corporate Email Address</span>
                          <Lock className="h-3 w-3 text-slate-400" />
                        </label>
                        <Input
                          type="email"
                          value={profile.email}
                          disabled
                          className="bg-slate-100 dark:bg-slate-900 cursor-not-allowed opacity-80"
                        />
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          Email address is locked to corporate identity. Contact security admin to change.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                          <span>Role &amp; Permissions</span>
                          <ShieldCheck className="h-3 w-3 text-blue-500" />
                        </label>
                        <Input
                          type="text"
                          value={profile.roleDisplay}
                          disabled
                          className="bg-slate-100 dark:bg-slate-900 cursor-not-allowed opacity-80 capitalize"
                        />
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          Role is assigned by server security policy.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-3">
                      <Button
                        type="submit"
                        isLoading={isUpdatingProfile}
                        leftIcon={<Check className="h-4 w-4" />}
                      >
                        Save Profile Changes
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}

            {/* ============================================================ */}
            {/* 3. MY PROJECTS TAB */}
            {/* ============================================================ */}
            {activeTab === 'projects' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      Authorized Enterprise Projects
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Explore live digital solutions, AI platforms, and governance implementations.
                    </p>
                  </div>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                  >
                    <span>Browse All Projects</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {projects.map((proj) => (
                    <Card
                      key={proj.id}
                      variant="glass"
                      className="p-6 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20">
                              {proj.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 capitalize">
                              {proj.status}
                            </span>
                            {proj.isFeatured && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                                Featured
                              </span>
                            )}
                          </div>

                          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {proj.title}
                          </h3>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                            {proj.description}
                          </p>
                        </div>

                        <Link
                          href={`/projects/${proj.slug}`}
                          className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20 flex-shrink-0"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {/* Tech Stack Pills */}
                      {proj.technologies && proj.technologies.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-slate-200/80 dark:divide-slate-800">
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                            Technology Stack:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {proj.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Key Features */}
                      {proj.features && proj.features.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
                          {proj.features.slice(0, 4).map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500 flex-shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 3B. MY PROJECT REQUESTS TAB */}
            {/* ============================================================ */}
            {activeTab === 'requests' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <FileText className="h-5 w-5 text-[#0071E3]" />
                      <span>My Project Requests</span>
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Track your submitted inquiries, technical evaluations, milestone progression, and team updates.
                    </p>
                  </div>
                  <Link
                    href="/start-project"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-md shadow-blue-500/20"
                  >
                    <span>Submit New Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {projectRequests.length === 0 ? (
                  <Card
                    variant="glass"
                    className="p-12 text-center border border-slate-200 dark:border-slate-800 rounded-3xl"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#0071E3] flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      No Project Requests Yet
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
                      You haven&apos;t submitted any project requirements yet. Share your product vision with Quintech Technologies and our senior engineers will prepare an architectural roadmap.
                    </p>
                    <Link
                      href="/start-project"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-md"
                    >
                      <span>Start Your Project</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                ) : (
                  <div className="space-y-6">
                    {projectRequests.map((req) => {
                      const stages = [
                        'Submitted',
                        'Under Review',
                        'Requirements Discussion',
                        'Proposal Sent',
                        'Approved',
                        'In Progress',
                        'Completed',
                      ];
                      const currentStageIdx = stages.indexOf(req.status);
                      const isRejected = req.status === 'Rejected / Closed';

                      return (
                        <Card
                          key={req.id}
                          variant="glass"
                          className="p-6 sm:p-8 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-6 shadow-md"
                        >
                          {/* Card Header */}
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-500/10 text-[#0071E3] dark:text-blue-400 border border-blue-500/20">
                                  {req.inquiry_number}
                                </span>
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                  {req.category}
                                </span>
                                <span
                                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                    req.priority === 'Urgent'
                                      ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                                      : req.priority === 'High'
                                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                                  }`}
                                >
                                  {req.priority} Priority
                                </span>
                              </div>

                              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                {req.project_name}
                              </h3>
                              <p className="text-xs text-slate-500 mt-1">
                                Submitted on {new Date(req.created_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })}
                              </p>
                            </div>

                            {/* Status Badge */}
                            <div>
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                  isRejected
                                    ? 'bg-red-500/10 text-red-600 border border-red-500/20'
                                    : req.status === 'Completed'
                                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                                    : req.status === 'In Progress'
                                    ? 'bg-cyan-500/10 text-cyan-600 border border-cyan-500/20'
                                    : req.status === 'Approved'
                                    ? 'bg-green-500/10 text-green-600 border border-green-500/20'
                                    : 'bg-blue-500/10 text-[#0071E3] border border-blue-500/20'
                                }`}
                              >
                                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                                {req.status}
                              </span>
                            </div>
                          </div>

                          {/* Progress Tracker Stepper */}
                          {!isRejected && (
                            <div>
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                                Project Lifecycle Progress
                              </p>
                              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                                {stages.map((stg, idx) => {
                                  const isPassed = currentStageIdx >= idx;
                                  const isCurrent = currentStageIdx === idx;
                                  return (
                                    <div
                                      key={stg}
                                      className={`p-2 rounded-xl text-center border text-[11px] transition-all ${
                                        isCurrent
                                          ? 'border-[#0071E3] bg-[#0071E3] text-white font-bold shadow-sm'
                                          : isPassed
                                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-medium'
                                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-black/20 text-slate-400'
                                      }`}
                                    >
                                      <div className="text-[10px] opacity-75">Step {idx + 1}</div>
                                      <div className="truncate mt-0.5" title={stg}>
                                        {stg}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Scope & Parameters Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-slate-800 text-xs">
                            <div>
                              <span className="text-slate-400">Estimated Budget:</span>
                              <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                                {req.budget}
                              </p>
                            </div>
                            <div>
                              <span className="text-slate-400">Expected Timeline:</span>
                              <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                                {req.timeline}
                              </p>
                            </div>
                            <div>
                              <span className="text-slate-400">Assigned Team:</span>
                              <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                                {req.assigned_to || 'Quintech Architectural Board'}
                              </p>
                            </div>
                          </div>

                          {/* Description */}
                          <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                              Project Scope
                            </p>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80">
                              {req.description}
                            </p>
                          </div>

                          {/* Technologies */}
                          {req.preferred_technologies && req.preferred_technologies.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                Preferred Technologies
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {req.preferred_technologies.map((t) => (
                                  <span
                                    key={t}
                                    className="px-2.5 py-1 rounded-full text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Team Communication Updates */}
                          {req.project_updates && req.project_updates.length > 0 && (
                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
                                <span>Team Updates &amp; Communications ({req.project_updates.length})</span>
                              </p>
                              <div className="space-y-3">
                                {req.project_updates.map((upd) => (
                                  <div
                                    key={upd.id}
                                    className="p-4 rounded-2xl bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20 text-xs space-y-1"
                                  >
                                    <div className="flex items-center justify-between">
                                      <p className="font-bold text-slate-900 dark:text-white">
                                        {upd.title}
                                      </p>
                                      <span className="text-[10px] text-slate-400">
                                        {new Date(upd.created_at).toLocaleDateString()}
                                      </span>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                      {upd.message}
                                    </p>
                                    <p className="text-[10px] text-slate-400 pt-1">
                                      Posted by {upd.author_name}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Attachments */}
                          {req.project_attachments && req.project_attachments.length > 0 && (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                Attached Requirements Documents ({req.project_attachments.length})
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {req.project_attachments.map((att) => (
                                  <div
                                    key={att.id}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                                  >
                                    <FileText className="h-3.5 w-3.5 text-[#0071E3]" />
                                    <span>{att.file_name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* 4. MY SERVICES TAB */}
            {/* ============================================================ */}
            {activeTab === 'services' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      Enterprise Technology Services Catalog
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Tailored digital solutions, AI architectures, and infrastructure engineering services.
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                  >
                    <span>Explore Public Catalog</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {servicesData.map((service) => (
                    <Card
                      key={service.id}
                      variant="glass"
                      className="p-6 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center mb-3">
                          <Cpu className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {service.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="mt-4 space-y-1.5">
                          {service.features.slice(0, 3).map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                        <Link
                          href={`/services/${service.slug}`}
                          className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Explore Overview</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                        <button
                          onClick={() => {
                            setSupportCategory(service.title);
                            handleTabChange('support');
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                        >
                          Request Consultation
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 5. NOTIFICATIONS TAB */}
            {/* ============================================================ */}
            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Bell className="h-5 w-5 text-blue-500" />
                      <span>Notifications Center</span>
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      System announcements, security alerts, and project status notifications.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                      <button
                        onClick={() => setNotificationFilter('all')}
                        className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                          notificationFilter === 'all'
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        All ({notifications.length})
                      </button>
                      <button
                        onClick={() => setNotificationFilter('unread')}
                        className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                          notificationFilter === 'unread'
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Unread ({unreadCount})
                      </button>
                    </div>

                    {unreadCount > 0 && (
                      <button
                        onClick={() => handleMarkNotificationRead(undefined, true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600 dark:text-cyan-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-colors"
                      >
                        <CheckCheck className="h-4 w-4" />
                        <span>Mark All Read</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredNotifications.length === 0 ? (
                    <Card variant="glass" className="p-12 text-center border border-slate-200 dark:border-slate-800">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto mb-3">
                        <CheckCheck className="h-6 w-6" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        No notifications to display
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        You&apos;re completely up to date with all platform activity.
                      </p>
                    </Card>
                  ) : (
                    filteredNotifications.map((n) => (
                      <Card
                        key={n.id}
                        variant="glass"
                        className={`p-5 border transition-all ${
                          !n.is_read
                            ? 'border-blue-500/40 bg-blue-500/5 dark:bg-blue-500/5'
                            : 'border-slate-200 dark:border-slate-800 opacity-85'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <div
                              className={`p-2 rounded-xl mt-0.5 flex-shrink-0 ${
                                n.type === 'security'
                                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                  : n.type === 'announcement'
                                  ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
                                  : 'bg-blue-500/10 text-blue-600 dark:text-cyan-400'
                              }`}
                            >
                              {n.type === 'security' ? (
                                <ShieldCheck className="h-4 w-4" />
                              ) : n.type === 'announcement' ? (
                                <Sparkles className="h-4 w-4" />
                              ) : (
                                <Bell className="h-4 w-4" />
                              )}
                            </div>

                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                  {n.title}
                                </h4>
                                {!n.is_read && (
                                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                )}
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                                {n.message}
                              </p>
                              <div className="flex items-center gap-4 mt-2.5">
                                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                                  {new Date(n.created_at).toLocaleString()}
                                </span>
                                {n.link && (
                                  <Link
                                    href={n.link}
                                    className="text-[11px] font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                                  >
                                    <span>Open Details</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                )}
                              </div>
                            </div>
                          </div>

                          {!n.is_read && (
                            <button
                              onClick={() => handleMarkNotificationRead(n.id)}
                              className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 flex-shrink-0"
                              title="Mark as read"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 6. ACCOUNT SETTINGS TAB */}
            {/* ============================================================ */}
            {activeTab === 'account-settings' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Account Settings &amp; Preferences
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Update your profile, change your password, and customize communications.
                  </p>
                </div>

                {/* Section A: Profile Update */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                    <User className="h-4 w-4 text-blue-500" />
                    <span>Personal Profile Information</span>
                  </h3>

                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Full Name
                        </label>
                        <Input
                          type="text"
                          value={editFullName}
                          onChange={(e) => setEditFullName(e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Contact Phone
                        </label>
                        <Input
                          type="tel"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" size="sm" isLoading={isUpdatingProfile}>
                        Save Profile
                      </Button>
                    </div>
                  </form>
                </Card>

                {/* Section B: Change Password (OLD PASSWORD REQUIRED) */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-cyan-500" />
                      <span>Change Account Password</span>
                    </h3>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      Strict verification enabled
                    </span>
                  </div>

                  {profile.hasPassword === false ? (
                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-700 dark:text-cyan-300 mb-4">
                      You are signed in using <strong>{profile.authProvider || 'OAuth'}</strong> and haven&apos;t set a corporate password yet. You can create one below to enable email/password sign-in.
                    </div>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                      To protect your account, your current password is strictly verified before any update takes place.
                    </p>
                  )}

                  <form onSubmit={handleChangePassword} className="space-y-4">
                    {passwordStatus && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
                          passwordStatus.type === 'success'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        }`}
                      >
                        {passwordStatus.type === 'success' ? (
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        )}
                        <span>{passwordStatus.text}</span>
                      </div>
                    )}

                    {/* Current Password Field (Only if user has password) */}
                    {profile.hasPassword !== false && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Current / Old Password *
                        </label>
                        <div className="relative">
                          <Input
                            type={showCurrentPassword ? 'text' : 'password'}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter your current password"
                            required
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                          >
                            {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* New Password Field */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          New Password *
                        </label>
                        <div className="relative">
                          <Input
                            type={showNewPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new strong password"
                            required
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                          >
                            {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Confirm New Password Field */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Confirm New Password *
                        </label>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            required
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Password Strength Checklist */}
                    {newPassword.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Password Security Checklist:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {passwordRequirements.map((req) => (
                            <div key={req.id} className="flex items-center gap-1.5 text-[11px]">
                              {req.met ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border border-slate-400" />
                              )}
                              <span className={req.met ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}>
                                {req.text}
                              </span>
                            </div>
                          ))}
                        </div>
                        {confirmPassword.length > 0 && (
                          <div className="flex items-center gap-1.5 text-[11px] pt-1">
                            {passwordsMatch ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                            )}
                            <span className={passwordsMatch ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}>
                              {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-end pt-2">
                      <Button
                        type="submit"
                        size="sm"
                        isLoading={isChangingPassword}
                        disabled={
                          (profile.hasPassword !== false && !currentPassword) ||
                          !allRequirementsMet ||
                          !passwordsMatch
                        }
                      >
                        Update Password
                      </Button>
                    </div>
                  </form>
                </Card>

                {/* Section C: Communication Preferences */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Mail className="h-4 w-4 text-purple-500" />
                      <span>Communication &amp; Notification Preferences</span>
                    </h3>
                    {preferencesStatus && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                        {preferencesStatus.text}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Email Notifications
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Receive corporate updates and important account notifications.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.emailNotifications}
                        onChange={(e) =>
                          handleUpdatePreferences({
                            ...preferences,
                            emailNotifications: e.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Security Alerts
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Immediate email notifications when logins from new devices occur.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.securityAlerts}
                        onChange={(e) =>
                          handleUpdatePreferences({
                            ...preferences,
                            securityAlerts: e.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Product &amp; Solution Updates
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Announcements regarding new features in BharatSetu AI and Quintech frameworks.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.productUpdates}
                        onChange={(e) =>
                          handleUpdatePreferences({
                            ...preferences,
                            productUpdates: e.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* ============================================================ */}
            {/* 7. SECURITY SETTINGS TAB */}
            {/* ============================================================ */}
            {activeTab === 'security' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Shield className="h-5 w-5 text-cyan-500" />
                      <span>Security &amp; Session Management</span>
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Monitor active sessions, review recent login activity, and maintain credential hygiene.
                    </p>
                  </div>
                </div>

                {/* Active Session Card */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                    <Server className="h-4 w-4 text-emerald-500" />
                    <span>Current Active Session</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <p className="text-[11px] text-slate-400 mb-1">Your IP Address</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {currentSession.ipAddress || 'Encrypted IP'}
                      </p>
                      <p className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> TLS 256-Bit Protected
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <p className="text-[11px] text-slate-400 mb-1">Current Device</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {currentSession.device || 'Web Browser'}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">Authenticated Browser</p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <p className="text-[11px] text-slate-400 mb-1">Session Last Active</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      <p className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Active Connection
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Password Management Shortcut Card */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Lock className="h-4 w-4 text-blue-500" />
                      <span>Account Password</span>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {profile.hasPassword !== false
                        ? 'Your password is active and secured. Always use unique passwords.'
                        : 'Signed in with OAuth. You can set a password for email login access.'}
                    </p>
                  </div>
                  <button
                    onClick={() => handleTabChange('account-settings')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-sm flex-shrink-0"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>Change Password</span>
                  </button>
                </Card>

                {/* Real Login Activity Table */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Activity className="h-4 w-4 text-purple-500" />
                      <span>Login Activity Audit History</span>
                    </h3>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      Last 10 security logs
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold">
                          <th className="pb-3 pl-2">Event</th>
                          <th className="pb-3">Method</th>
                          <th className="pb-3">IP Address</th>
                          <th className="pb-3">Device &amp; Browser</th>
                          <th className="pb-3 pr-2 text-right">Date &amp; Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                        {activities.map((act) => (
                          <tr key={act.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                            <td className="py-3 pl-2">
                              <span
                                className={`inline-flex items-center gap-1.5 font-semibold ${
                                  act.status === 'success'
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-red-500'
                                }`}
                              >
                                {act.status === 'success' ? (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                ) : (
                                  <AlertCircle className="h-3.5 w-3.5" />
                                )}
                                <span>{act.title}</span>
                              </span>
                            </td>
                            <td className="py-3 text-slate-600 dark:text-slate-300">
                              {act.method || 'Supabase Auth'}
                            </td>
                            <td className="py-3 text-slate-500 font-mono text-[11px]">
                              {act.ipAddress || '—'}
                            </td>
                            <td className="py-3 text-slate-600 dark:text-slate-300 truncate max-w-[200px]">
                              {act.device || 'Standard Client'}
                            </td>
                            <td className="py-3 pr-2 text-right text-slate-400 dark:text-slate-500 font-mono text-[11px]">
                              {new Date(act.timestamp).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {/* ============================================================ */}
            {/* 8. PRIVACY & DATA RIGHTS TAB */}
            {/* ============================================================ */}
            {activeTab === 'privacy' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-500" />
                    <span>Privacy &amp; Data Rights Management</span>
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Exercise your data protection rights under GDPR &amp; Indian DPDPA 2023, access personal records, or request account erasure.
                  </p>
                </div>

                {/* Section A: Governance & Legal Consent Status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Legal Consent Status
                      </span>
                      <span className="p-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <div className="flex items-center justify-between">
                        <span>Terms &amp; Conditions:</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          v2026.1 (Active)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Privacy Policy:</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          v2026.1 (Active)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Encryption Standard:</span>
                        <span className="font-semibold text-blue-600 dark:text-cyan-400">
                          TLS 1.3 / 256-Bit
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4 text-[11px]">
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        className="text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Terms</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                      <span>&bull;</span>
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        className="text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Privacy Policy</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </Card>

                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Data Controller &amp; Desk
                      </span>
                      <span className="p-1.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                        <Building className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      <p className="font-bold text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Data Protection &amp; Privacy Officer
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Location: Hyderabad, Telangana, India
                      </p>
                      <p className="text-[11px] text-blue-600 dark:text-cyan-400">
                        Email:{' '}
                        <a href="mailto:quintech.info@gmail.com" className="hover:underline">
                          quintech.info@gmail.com
                        </a>
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Phone:{' '}
                        <a href="tel:+919000631550" className="hover:underline text-blue-600 dark:text-cyan-400">
                          +91 90006 31550
                        </a>
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                      <Link
                        href="/cookie-policy"
                        target="_blank"
                        className="text-[11px] text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Cookie Policy</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </Card>
                </div>

                {/* Section B: Data Portability & Access (Download JSON) */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Download className="h-4 w-4 text-blue-500" />
                        <span>Download Personal Data Package (Portability)</span>
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                        Under GDPR Article 20 and Indian DPDPA 2023, you have the right to receive an export of your personal profile, credentials metadata, login logs, and consent audit trails in standard JSON format.
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={handleDownloadData}
                      isLoading={isDownloadingData}
                      leftIcon={<Download className="h-4 w-4" />}
                      className="flex-shrink-0"
                    >
                      Export My Data (JSON)
                    </Button>
                  </div>
                </Card>

                {/* Section C: Data Correction & Cookie Preferences */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 text-emerald-500" />
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                        Right to Rectification
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Need to correct your full name or contact phone? You can update your profile directly in your workspace.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleTabChange('profile')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline pt-1"
                    >
                      <span>Go to Profile Editor</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </Card>

                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center gap-2">
                      <Cookie className="h-4 w-4 text-purple-500" />
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                        Cookie &amp; Tracking Consent
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Manage non-essential telemetry, analytics cookies, and UI preference cookies.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline pt-1 cursor-pointer"
                    >
                      <span>Open Cookie Preferences Center</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </Card>
                </div>

                {/* Section D: Account Deletion (Real Workflow!) */}
                <Card variant="glass" className="p-6 border border-red-500/30 bg-red-500/5 dark:bg-red-500/5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" />
                        <span>Account Deletion &amp; Data Erasure (Right to Be Forgotten)</span>
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                        Requesting account deletion will permanently deactivate your corporate credentials, scrub your personal data, and revoke access to all enterprise portals following a 30-day statutory grace period.
                      </p>
                    </div>

                    {!showDeletionConfirm && (
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => setShowDeletionConfirm(true)}
                        leftIcon={<Trash2 className="h-4 w-4" />}
                        className="flex-shrink-0"
                      >
                        Request Deletion
                      </Button>
                    )}
                  </div>

                  {deletionStatus && (
                    <div
                      className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
                        deletionStatus.type === 'success'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                      }`}
                    >
                      {deletionStatus.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      )}
                      <span>{deletionStatus.text}</span>
                    </div>
                  )}

                  {showDeletionConfirm && (
                    <form
                      onSubmit={handleRequestDeletion}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-red-500/40 space-y-3 pt-3"
                    >
                      <p className="text-xs font-bold text-red-600 dark:text-red-400">
                        Are you sure you want to request account deletion?
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        To confirm this irreversible action, please enter your registered email address:{' '}
                        <strong>{profile.email}</strong>
                      </p>

                      <Input
                        type="email"
                        value={deletionEmailInput}
                        onChange={(e) => setDeletionEmailInput(e.target.value)}
                        placeholder={profile.email}
                        required
                        className="text-xs"
                      />

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setShowDeletionConfirm(false);
                            setDeletionEmailInput('');
                            setDeletionStatus(null);
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          variant="danger"
                          size="sm"
                          isLoading={isSubmittingDeletion}
                          disabled={
                            deletionEmailInput.trim().toLowerCase() !== profile.email.toLowerCase()
                          }
                        >
                          Confirm &amp; Register Deletion Request
                        </Button>
                      </div>
                    </form>
                  )}
                </Card>

                {/* Section E: Contact Privacy Officer Form */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-500" />
                    <span>Contact Privacy &amp; Data Protection Officer</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Have specific questions regarding our data governance, sub-processors, or wish to register an official inquiry? Send a secure message directly to our privacy desk.
                  </p>

                  <form onSubmit={handlePrivacyInquiry} className="space-y-4">
                    {privacyInquiryStatus && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
                          privacyInquiryStatus.type === 'success'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        }`}
                      >
                        {privacyInquiryStatus.type === 'success' ? (
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        )}
                        <span>{privacyInquiryStatus.text}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Inquiry Subject *
                      </label>
                      <Input
                        type="text"
                        value={privacyInquirySubject}
                        onChange={(e) => setPrivacyInquirySubject(e.target.value)}
                        placeholder="e.g., Query regarding personal data retention or subprocessor list"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Detailed Privacy Message *
                      </label>
                      <textarea
                        rows={3}
                        value={privacyInquiryMessage}
                        onChange={(e) => setPrivacyInquiryMessage(e.target.value)}
                        placeholder="Provide details about your privacy inquiry, request, or concern..."
                        required
                        className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="submit"
                        size="sm"
                        isLoading={isSubmittingInquiry}
                        leftIcon={<Send className="h-4 w-4" />}
                      >
                        Submit Privacy Inquiry
                      </Button>
                    </div>
                  </form>
                </Card>

                {/* Section F: Past Privacy Requests Table */}
                {privacyRequests && privacyRequests.length > 0 && (
                  <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <FileCheck className="h-4 w-4 text-purple-500" />
                      <span>Your Registered Privacy Requests</span>
                    </h3>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold">
                            <th className="pb-3 pl-2">Request ID</th>
                            <th className="pb-3">Type</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3 pr-2 text-right">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                          {privacyRequests.map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                              <td className="py-3 pl-2 font-mono font-bold text-blue-600 dark:text-cyan-400">
                                {req.request_number || req.id.slice(0, 8)}
                              </td>
                              <td className="py-3 text-slate-700 dark:text-slate-300 capitalize">
                                {req.request_type?.replace(/_/g, ' ') || 'General Request'}
                              </td>
                              <td className="py-3">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 capitalize">
                                  {req.status || 'Pending Review'}
                                </span>
                              </td>
                              <td className="py-3 pr-2 text-right text-slate-400 font-mono text-[11px]">
                                {new Date(req.created_at).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* 9. HELP & SUPPORT TAB */}
            {/* ============================================================ */}
            {activeTab === 'support' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-500" />
                    <span>QUINTECH Enterprise Support</span>
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Connect directly with our engineering, architecture, and technology support teams.
                  </p>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <Mail className="h-5 w-5 text-blue-500 mb-2" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Email Support</h4>
                    <a
                      href="mailto:quintech.info@gmail.com"
                      className="text-[11px] text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 hover:underline mt-0.5 block truncate"
                    >
                      quintech.info@gmail.com
                    </a>
                    <p className="text-[10px] text-emerald-500 mt-2">Response within 2 hours</p>
                  </Card>

                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <Phone className="h-5 w-5 text-cyan-500 mb-2" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Direct Hotline</h4>
                    <a
                      href="tel:+919000631550"
                      className="text-[11px] text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:underline mt-0.5 block"
                    >
                      +91 90006 31550
                    </a>
                    <p className="text-[10px] text-slate-400 mt-2">Mon - Sat, 9am - 6pm IST</p>
                  </Card>

                  <Card variant="glass" className="p-5 border border-slate-200 dark:border-slate-800">
                    <Globe className="h-5 w-5 text-purple-500 mb-2" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Corporate Portal</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      quintech.vercel.app
                    </p>
                    <p className="text-[10px] text-blue-500 mt-2">Hyderabad, Telangana</p>
                  </Card>
                </div>

                {/* Quick Support Enquiry Form */}
                <Card variant="glass" className="p-6 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                    <Send className="h-4 w-4 text-blue-500" />
                    <span>Submit Enterprise Consultation or Support Request</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                    Send a direct message to our engineering leads. A ticket reference will be generated automatically.
                  </p>

                  <form onSubmit={handleSubmitSupport} className="space-y-4">
                    {supportStatus && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
                          supportStatus.type === 'success'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        }`}
                      >
                        {supportStatus.type === 'success' ? (
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        )}
                        <span>{supportStatus.text}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Category / Service
                        </label>
                        <select
                          value={supportCategory}
                          onChange={(e) => setSupportCategory(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Enterprise Consultation">Enterprise Consultation</option>
                          <option value="Artificial Intelligence & Machine Learning">
                            Artificial Intelligence &amp; Machine Learning
                          </option>
                          <option value="Full-Stack Software Development">
                            Full-Stack Software Development
                          </option>
                          <option value="Cloud Solutions & DevOps">Cloud Solutions &amp; DevOps</option>
                          <option value="BharatSetu AI Platform">BharatSetu AI Platform</option>
                          <option value="Security & Account Support">Security &amp; Account Support</option>
                          <option value="General Technical Inquiry">General Technical Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Subject *
                        </label>
                        <Input
                          type="text"
                          value={supportSubject}
                          onChange={(e) => setSupportSubject(e.target.value)}
                          placeholder="Brief summary of request"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Detailed Message *
                      </label>
                      <textarea
                        rows={4}
                        value={supportMessage}
                        onChange={(e) => setSupportMessage(e.target.value)}
                        placeholder="Provide details about your inquiry, requirements, or issue..."
                        required
                        className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button
                        type="submit"
                        isLoading={isSendingSupport}
                        leftIcon={<Send className="h-4 w-4" />}
                      >
                        Submit Support Request
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-500">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center animate-spin">
              <LayoutDashboard className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-sm font-medium">Loading your enterprise workspace...</p>
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
