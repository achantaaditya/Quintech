import { Metadata } from 'next';
import Link from 'next/link';
import {
  Cookie,
  Shield,
  ArrowLeft,
  Calendar,
  Clock,
  Settings2,
  Lock,
  Mail,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { GradientBackground } from '@/components/ui/gradient-background';
import { PrintButton } from '@/components/legal/print-button';
import { ManageCookiesButton } from '@/components/legal/manage-cookies-button';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Detailed Cookie Policy explaining the categories, purpose, retention, and management of cookies used on QUINTECH TECHNOLOGIES platforms.',
  keywords: [
    'Cookie Policy',
    'Cookies',
    'Tracking Technologies',
    'Quintech Technologies Cookies',
    'GDPR Cookies',
  ],
  alternates: {
    canonical: '/cookie-policy',
  },
  openGraph: {
    title: 'Cookie Policy | QUINTECH TECHNOLOGIES',
    description:
      'Detailed Cookie Policy explaining the categories, purpose, retention, and management of cookies used on QUINTECH TECHNOLOGIES platforms.',
    url: '/cookie-policy',
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="relative min-h-screen py-12 sm:py-20 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <GradientBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation & Header */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Homepage</span>
          </Link>

          <div className="p-6 sm:p-10 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-blue-500/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20">
                  <Cookie className="h-3.5 w-3.5" />
                  <span>Cookie Governance &bull; Version 2026.1</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Cookie Policy
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  This Cookie Policy explains how QUINTECH TECHNOLOGIES uses cookies and similar tracking technologies to deliver secure authentication, preserve preferences, and ensure optimal platform performance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start md:self-auto">
                <ManageCookiesButton />
                <PrintButton />
              </div>
            </div>

            {/* Document Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Entity</p>
                  <p className="font-medium text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-cyan-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Effective Date</p>
                  <p className="font-medium text-slate-900 dark:text-white">November 8, 2026</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-purple-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Last Updated</p>
                  <p className="font-medium text-slate-900 dark:text-white">November 8, 2026</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Consent Standard</p>
                  <p className="font-medium text-slate-900 dark:text-white">Granular Opt-In</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 leading-relaxed text-sm text-slate-700 dark:text-slate-300 space-y-8">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files placed on your computer or mobile device when you visit a website. They are widely used by web developers to make websites function efficiently, maintain secure user authentication sessions, and provide aggregated analytics to site operators.
            </p>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Categories of Cookies We Use
            </h2>
            <p>
              QUINTECH TECHNOLOGIES classifies cookies into three primary operational categories:
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Lock className="h-4 w-4 text-emerald-500" />
                    <span>A. Strictly Necessary Cookies (Essential)</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Always Required
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  These cookies are vital for the technical functioning of our Platform. They enable you to log in, navigate between protected pages, and access your authenticated User Dashboard. Without these cookies, services like login sessions and CSRF protection cannot operate.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Settings2 className="h-4 w-4 text-blue-500" />
                    <span>B. Functional &amp; Preference Cookies (Optional)</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20">
                    Configurable
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  These cookies allow the Platform to remember your selected preferences, such as your preferred display theme (Dark Mode / Light Mode) and language selections across sessions.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Cookie className="h-4 w-4 text-purple-500" />
                    <span>C. Performance &amp; Analytics Cookies (Optional)</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                    Configurable
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  These cookies collect aggregated, anonymous information about how visitors navigate the Platform, which pages are most frequently visited, and whether errors occur. They do not collect identifiable personal data.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section 3: Cookie Inventory Table */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              3. Specific Cookie Inventory
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-semibold">
                  <tr>
                    <th className="py-3 px-4">Cookie Identifier</th>
                    <th className="py-3 px-4">Provider</th>
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-blue-600 dark:text-cyan-400">
                      sb-*-auth-token
                    </td>
                    <td className="py-3 px-4">Supabase Auth</td>
                    <td className="py-3 px-4">
                      Stores encrypted JWT session token for authenticated user access.
                    </td>
                    <td className="py-3 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                      Necessary
                    </td>
                    <td className="py-3 px-4">Session / 1 Year</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-blue-600 dark:text-cyan-400">
                      quintech_cookie_consent
                    </td>
                    <td className="py-3 px-4">QUINTECH</td>
                    <td className="py-3 px-4">
                      Stores your selected cookie preferences and consent timestamp.
                    </td>
                    <td className="py-3 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                      Necessary
                    </td>
                    <td className="py-3 px-4">1 Year</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-blue-600 dark:text-cyan-400">
                      theme
                    </td>
                    <td className="py-3 px-4">QUINTECH</td>
                    <td className="py-3 px-4">
                      Remembers UI dark or light mode preference across page reloads.
                    </td>
                    <td className="py-3 px-4 font-semibold text-blue-600 dark:text-cyan-400">
                      Functional
                    </td>
                    <td className="py-3 px-4">Persistent</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section 4: How to Manage Cookies */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              4. How to Manage Your Cookie Preferences
            </h2>
            <p>
              You maintain total control over non-essential cookies on our Platform:
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20">
              <div className="space-y-1 flex-1">
                <p className="font-bold text-xs text-slate-900 dark:text-white">
                  Interactive Preference Center
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Open our interactive preferences modal at any time to toggle optional cookies on or off.
                </p>
              </div>
              <ManageCookiesButton />
            </div>

            <p className="pt-2 text-xs">
              <strong>Browser Controls:</strong> Most web browsers permit you to inspect, disable, or delete cookies via their settings menus (Settings &rarr; Privacy &amp; Security &rarr; Cookies). Note that disabling strictly necessary cookies will prevent sign-in to the user workspace.
            </p>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section 5: Contact */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              5. Inquiries &amp; Contact
            </h2>
            <p>
              If you have questions regarding our use of cookies or tracking technologies, please contact:
            </p>
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1.5 text-xs">
              <p className="font-bold text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</p>
              <p className="text-slate-600 dark:text-slate-400">
                Email:{' '}
                <a
                  href="mailto:quintech.info@gmail.com"
                  className="text-blue-600 dark:text-cyan-400 hover:underline font-semibold"
                >
                  quintech.info@gmail.com
                </a>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Phone:{' '}
                <a
                  href="tel:+919000631550"
                  className="text-blue-600 dark:text-cyan-400 hover:underline font-semibold"
                >
                  +91 90006 31550
                </a>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Location: Hyderabad, Telangana, India
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
