import { Metadata } from 'next';
import Link from 'next/link';
import {
  Shield,
  Lock,
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Server,
  UserCheck,
  Trash2,
  Mail,
  Building,
  Cookie,
  Key,
  FileCheck,
} from 'lucide-react';
import { GradientBackground } from '@/components/ui/gradient-background';
import { PrintButton } from '@/components/legal/print-button';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Comprehensive Privacy Policy for QUINTECH TECHNOLOGIES explaining our data collection, authentication practices, Supabase integration, cookies, user rights, and security measures.',
  keywords: [
    'Privacy Policy',
    'Data Protection',
    'Quintech Technologies Privacy',
    'GDPR',
    'DPDPA 2023',
    'User Rights',
    'Cookies Policy',
  ],
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | QUINTECH TECHNOLOGIES',
    description:
      'Comprehensive Privacy Policy for QUINTECH TECHNOLOGIES explaining our data collection, authentication practices, cookies, user rights, and security measures.',
    url: '/privacy-policy',
  },
};

const SECTIONS = [
  { id: 'introduction', title: '1. Introduction & Data Controller' },
  { id: 'collection', title: '2. Information We Collect' },
  { id: 'authentication', title: '3. Authentication & Credential Security' },
  { id: 'cookies', title: '4. Cookies & Local Storage' },
  { id: 'supabase', title: '5. Supabase & Third-Party Integrations' },
  { id: 'usage', title: '6. Purpose & Legal Basis of Processing' },
  { id: 'sharing', title: '7. Data Sharing & Third-Party Disclosure' },
  { id: 'retention', title: '8. Data Retention & Archival Policies' },
  { id: 'rights', title: '9. Your Privacy Rights (GDPR & DPDPA)' },
  { id: 'deletion', title: '10. Account Deletion Workflow' },
  { id: 'security', title: '11. Technical & Organizational Data Security' },
  { id: 'children', title: '12. Children’s Privacy' },
  { id: 'updates', title: '13. Changes to this Privacy Policy' },
  { id: 'contact', title: '14. Contact Information & Grievance Desk' },
];

export default function PrivacyPolicyPage() {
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
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Privacy Governance &bull; Version 2026.1</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Privacy Policy
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  This Privacy Policy details how QUINTECH TECHNOLOGIES collects, processes, encrypts, and protects your personal data when you interact with our website, portals, and digital platforms.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start md:self-auto">
                <PrintButton />
              </div>
            </div>

            {/* Document Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Data Controller</p>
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
                <Lock className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Security Standard</p>
                  <p className="font-medium text-slate-900 dark:text-white">Zero-Trust / TLS 256-Bit</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body with Sticky TOC on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents (Desktop 4 cols) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4">
            <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-xs">
              <p className="font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                Table of Contents
              </p>
              <nav className="space-y-1.5">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block py-1.5 px-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors truncate"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <p className="font-semibold text-slate-700 dark:text-slate-300">Privacy &amp; Data Desk</p>
                <a
                  href="mailto:quintech.info@gmail.com"
                  className="text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>quintech.info@gmail.com</span>
                </a>
                <Link
                  href="/cookie-policy"
                  className="text-blue-600 dark:text-cyan-400 hover:underline block pt-1 text-[11px]"
                >
                  View Cookie Policy &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Legal Text Content (Desktop 8 cols) */}
          <div className="lg:col-span-8 space-y-8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 leading-relaxed text-sm text-slate-700 dark:text-slate-300">
            {/* Section 1 */}
            <section id="introduction" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. Introduction &amp; Data Controller
              </h2>
              <p>
                <strong>QUINTECH TECHNOLOGIES</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to upholding the privacy, confidentiality, and security of your personal data. This Privacy Policy applies to our website (<a href="https://quintech.vercel.app" className="text-blue-600 dark:text-cyan-400 hover:underline">https://quintech.vercel.app</a>), our client applications, software products, and enterprise digital solutions including the <strong>BharatSetu AI</strong> platform.
              </p>
              <p>
                As the <strong>Data Controller</strong>, QUINTECH TECHNOLOGIES determines the purposes and technical means of processing your personal data in accordance with applicable global and Indian data protection regulations, including the <strong>Digital Personal Data Protection Act, 2023 (DPDPA)</strong> and the <strong>General Data Protection Regulation (GDPR)</strong>.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 2 */}
            <section id="collection" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Information We Collect
              </h2>
              <p>We collect information across the following categories:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Direct Account Registration Data:</strong> When you register an account, we collect your full name, corporate email address, contact phone number, and account credentials.
                </li>
                <li>
                  <strong>Contact &amp; Inquiry Information:</strong> Information submitted via contact forms, job applications, or consultation requests, including subject, organization name, inquiry category, and detailed message body.
                </li>
                <li>
                  <strong>Automated Technical &amp; Device Information:</strong> Internet Protocol (IP) addresses, browser type, operating system, timestamp of access, referral URLs, and session telemetry recorded for infrastructure reliability and cybersecurity monitoring.
                </li>
                <li>
                  <strong>Authentication &amp; Security Logs:</strong> Timestamped records in our <code>login_activity</code> and <code>audit_logs</code> tables documenting login attempts (success or failure), authentication methods used (email, Google, GitHub), and security updates (e.g., password changes).
                </li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 3 */}
            <section id="authentication" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3. Authentication &amp; Credential Security
              </h2>
              <p>
                User authentication is managed through <strong>Supabase Auth</strong> utilizing industry-standard cryptographic practices:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Password Hashing:</strong> Plaintext passwords are never stored or logged on our servers or databases. Passwords are cryptographically salted and hashed using modern algorithms (bcrypt/Argon2) handled securely by Supabase Auth.
                </li>
                <li>
                  <strong>Old Password Verification Requirement:</strong> When modifying an existing password through Account Settings, our backend strictly verifies your existing password with Supabase Auth before permitting an update. This prevents unauthorized password changes in hijacked sessions.
                </li>
                <li>
                  <strong>Single Sign-On (OAuth):</strong> When you authenticate via Google or GitHub, we receive your verified email address, provider ID, display name, and avatar image. We do not receive or store your third-party account password.
                </li>
                <li>
                  <strong>Session Cookies:</strong> Authenticated sessions use secure, HTTP-only, SameSite cookies with 256-bit TLS encryption in transit.
                </li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 4 */}
            <section id="cookies" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                4. Cookies &amp; Local Storage
              </h2>
              <p>
                Our Platform uses cookies and browser local storage to maintain session security and enhance user experience. We categorize cookies into:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Strictly Necessary (Required)</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Supabase Auth session tokens (<code>sb-*-auth-token</code>) and CSRF security headers. Essential for navigating authenticated areas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Cookie className="h-3.5 w-3.5 text-blue-500" />
                    <span>Preferences &amp; Analytics (Optional)</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Theme mode preference (Dark/Light) and aggregated, privacy-preserving performance telemetry. You can reject or customize these at any time via our Cookie Preferences modal.
                  </p>
                </div>
              </div>
              <p className="pt-2">
                For detailed inventory of each cookie and its retention duration, please review our dedicated <Link href="/cookie-policy" className="text-blue-600 dark:text-cyan-400 hover:underline">Cookie Policy</Link>.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 5 */}
            <section id="supabase" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5. Supabase &amp; Third-Party Integrations
              </h2>
              <p>
                To provide enterprise-grade reliability and scalability, QUINTECH TECHNOLOGIES engages the following trusted third-party infrastructure providers:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Supabase (Managed PostgreSQL &amp; Auth):</strong> Stores application profiles, projects, services data, login activity logs, and notifications. Data is protected with PostgreSQL Row Level Security (RLS) policies.
                </li>
                <li>
                  <strong>Vercel Inc.:</strong> Cloud hosting and Edge network routing for website delivery and serverless API execution.
                </li>
                <li>
                  <strong>Google Cloud Identity &amp; GitHub:</strong> Federated authentication identity providers for optional social sign-in.
                </li>
              </ul>
              <p>
                Each provider is bound by strict Data Processing Agreements (DPAs) and security obligations that prohibit them from using your personal information for independent commercial purposes.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 6 */}
            <section id="usage" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                6. Purpose &amp; Legal Basis of Processing
              </h2>
              <p>We process personal data under the following lawful bases:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Contractual Necessity:</strong> To create your account, authenticate your login, and deliver access to authorized solutions and project workspaces;</li>
                <li><strong>Legitimate Interests:</strong> To detect, prevent, and mitigate fraud, unauthorized intrusions, and security vulnerabilities across the Platform;</li>
                <li><strong>Legal Obligation:</strong> To maintain audit trails, taxation records, and comply with lawful statutory directives;</li>
                <li><strong>Consent:</strong> For optional newsletter communications and analytical tracking, which you may freely revoke at any time.</li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 7 */}
            <section id="sharing" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                7. Data Sharing &amp; Third-Party Disclosure
              </h2>
              <p>
                <strong>We do not sell, rent, trade, or monetize your personal information.</strong> We disclose personal information strictly under the following narrow circumstances:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>To verified infrastructure subprocessors (Supabase, Vercel) necessary for providing the services;</li>
                <li>If required to comply with a valid court order, subpoena, law enforcement request, or applicable legal obligation;</li>
                <li>In connection with any merger, corporate reorganization, or sale of company assets, subject to standard confidentiality protections.</li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 8 */}
            <section id="retention" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                8. Data Retention &amp; Archival Policies
              </h2>
              <p>
                We retain personal data only for as long as necessary to fulfill the purposes described in this policy:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Active User Profiles:</strong> Retained for the active duration of your account until deletion is requested;</li>
                <li><strong>Security &amp; Login Audit Logs:</strong> Stored for 90 to 180 days in <code>login_activity</code> and <code>audit_logs</code> for cybersecurity monitoring, after which they are automatically pruned;</li>
                <li><strong>Contact Inquiries:</strong> Retained for up to 24 months to maintain commercial correspondence history and technical support context.</li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 9 */}
            <section id="rights" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                9. Your Privacy Rights (GDPR &amp; DPDPA)
              </h2>
              <p>Under applicable data privacy regulations, you possess the following enforceable rights:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Right of Access &amp; Portability:</strong> You may request a machine-readable export (JSON) of all personal data we maintain about you directly through your User Dashboard.
                </li>
                <li>
                  <strong>Right to Rectification:</strong> You may correct inaccurate or incomplete profile data at any time via your Profile Settings.
                </li>
                <li>
                  <strong>Right to Erasure (&quot;Right to Be Forgotten&quot;):</strong> You may request the permanent deletion of your account and associated personal data.
                </li>
                <li>
                  <strong>Right to Restrict or Object to Processing:</strong> You may opt out of non-essential communications and analytics tracking via Cookie &amp; Notification Preferences.
                </li>
                <li>
                  <strong>Right to Grievance Redressal:</strong> You may register an official privacy inquiry or complaint with our Data Protection Officer.
                </li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 10 */}
            <section id="deletion" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                10. Account Deletion Workflow
              </h2>
              <p>
                QUINTECH TECHNOLOGIES provides transparent and accessible procedures for complete account deletion:
              </p>
              <div className="p-4 rounded-2xl bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 space-y-2">
                <p className="font-bold text-xs text-red-700 dark:text-red-300 flex items-center gap-1.5">
                  <Trash2 className="h-4 w-4" />
                  <span>How to Initiate Account Deletion</span>
                </p>
                <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <li>Navigate to your authenticated <strong>User Dashboard &rarr; Privacy &amp; Data Rights</strong> tab;</li>
                  <li>Click on <strong>&quot;Request Account Deletion&quot;</strong> and confirm your request;</li>
                  <li>Alternatively, send an official email from your registered email address to <a href="mailto:quintech.info@gmail.com" className="text-blue-600 dark:text-cyan-400 hover:underline">quintech.info@gmail.com</a> with the subject line <em>&quot;Request for Account Deletion&quot;</em>.</li>
                </ol>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                  Upon receiving a verified deletion request, your profile, authentication credentials, and personal associations will be scrubbed within 30 days, subject only to legally required financial or compliance record retention.
                </p>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 11 */}
            <section id="security" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                11. Technical &amp; Organizational Data Security
              </h2>
              <p>
                We employ comprehensive technical and organizational measures to safeguard your information against unauthorized access, loss, or misuse:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Row Level Security (RLS):</strong> PostgreSQL RLS policies enforce isolation so that regular users can only read and update their own database records;</li>
                <li><strong>In-Transit Encryption:</strong> All HTTP traffic is protected by Transport Layer Security (TLS 1.3/256-bit encryption);</li>
                <li><strong>Least Privilege Architecture:</strong> Server-side API endpoints operate with scoped access keys; secret service role keys are never exposed in client bundles;</li>
                <li><strong>Continuous Rate Limiting:</strong> Endpoints for login, registration, and password recovery are rate-limited to thwart brute-force and credential stuffing attacks.</li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 12 */}
            <section id="children" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                12. Children’s Privacy
              </h2>
              <p>
                Our services and enterprise platforms are intended strictly for adult professionals, businesses, and individuals aged 18 and older. We do not knowingly collect personal information from minors. If you believe a minor has provided us with personal data, please contact us immediately for prompt erasure.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 13 */}
            <section id="updates" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                13. Changes to this Privacy Policy
              </h2>
              <p>
                We reserve the right to amend this Privacy Policy periodically. Substantial changes will be communicated via notification banner or through your dashboard. The updated policy becomes effective upon posting with an amended &quot;Last Updated&quot; date.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 14 */}
            <section id="contact" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                14. Contact Information &amp; Grievance Desk
              </h2>
              <p>
                If you have questions, feedback, or wish to exercise your data privacy rights, please direct your communication to our Privacy &amp; Data Protection Officer:
              </p>
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1.5 text-xs">
                <p className="font-bold text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Attn: Data Protection &amp; Privacy Officer
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Location: Hyderabad, Telangana, India
                </p>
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
                  Corporate Portal: <a href="https://quintech.vercel.app" className="hover:underline">https://quintech.vercel.app</a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
