import { Metadata } from 'next';
import Link from 'next/link';
import {
  FileText,
  Shield,
  ArrowLeft,
  Printer,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Mail,
  Building,
} from 'lucide-react';
import { GradientBackground } from '@/components/ui/gradient-background';
import { PrintButton } from '@/components/legal/print-button';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing the use of QUINTECH TECHNOLOGIES website, digital solutions, products, and enterprise platforms.',
  keywords: [
    'Terms and Conditions',
    'Terms of Service',
    'Quintech Technologies Terms',
    'User Agreement',
    'Enterprise Terms',
  ],
  alternates: {
    canonical: '/terms-and-conditions',
  },
  openGraph: {
    title: 'Terms & Conditions | QUINTECH TECHNOLOGIES',
    description:
      'Terms and Conditions governing the use of QUINTECH TECHNOLOGIES website, digital solutions, products, and enterprise platforms.',
    url: '/terms-and-conditions',
  },
};

const SECTIONS = [
  { id: 'acceptance', title: '1. Acceptance of Terms & Eligibility' },
  { id: 'services', title: '2. Description of Services & Digital Platforms' },
  { id: 'account', title: '3. User Accounts, Authentication & Security' },
  { id: 'acceptable-use', title: '4. Acceptable Use Policy & Prohibited Conduct' },
  { id: 'intellectual-property', title: '5. Intellectual Property & Proprietary Rights' },
  { id: 'third-party', title: '6. Third-Party Integrations & OAuth Services' },
  { id: 'disclaimer', title: '7. Disclaimer of Warranties' },
  { id: 'liability', title: '8. Limitation of Liability' },
  { id: 'indemnification', title: '9. Indemnification' },
  { id: 'termination', title: '10. Termination & Access Suspension' },
  { id: 'governing-law', title: '11. Governing Law & Dispute Resolution' },
  { id: 'modifications', title: '12. Amendments to Terms' },
  { id: 'contact', title: '13. Legal Inquiries & Contact Information' },
];

export default function TermsAndConditionsPage() {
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
                  <Scale className="h-3.5 w-3.5" />
                  <span>Legal Documentation &bull; Version 2026.1</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Terms &amp; Conditions
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  Please read these Terms and Conditions carefully before accessing or using the services, digital platforms, and applications operated by QUINTECH TECHNOLOGIES.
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
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Jurisdiction</p>
                  <p className="font-medium text-slate-900 dark:text-white">Telangana, India</p>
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
                <p className="font-semibold text-slate-700 dark:text-slate-300">Need legal assistance?</p>
                <a
                  href="mailto:quintech.info@gmail.com"
                  className="text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>quintech.info@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Legal Text Content (Desktop 8 cols) */}
          <div className="lg:col-span-8 space-y-8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 leading-relaxed text-sm text-slate-700 dark:text-slate-300">
            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>1. Acceptance of Terms &amp; Eligibility</span>
              </h2>
              <p>
                These Terms and Conditions (&quot;Terms&quot;, &quot;Agreement&quot;) constitute a legally binding agreement between you (&quot;User&quot;, &quot;you&quot;, or &quot;your&quot;) and <strong>QUINTECH TECHNOLOGIES</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), governing your access to and use of the website located at <a href="https://quintech.vercel.app" className="text-blue-600 dark:text-cyan-400 hover:underline">https://quintech.vercel.app</a>, as well as any associated software applications, client portals, APIs, and digital platforms (collectively, the &quot;Platform&quot;).
              </p>
              <p>
                By accessing our Platform, creating a corporate or client user account, or utilizing any of our digital solutions, you acknowledge that you have read, understood, and agree to be bound by these Terms and our <Link href="/privacy-policy" className="text-blue-600 dark:text-cyan-400 hover:underline">Privacy Policy</Link>.
              </p>
              <p>
                <strong>Eligibility:</strong> You must be at least 18 years of age and legally competent to enter into contracts under applicable law to register for an account or use the authenticated sections of the Platform. If you represent an organization or corporate entity, you represent and warrant that you have full authorization to bind that entity to these Terms.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 2 */}
            <section id="services" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Description of Services &amp; Digital Platforms
              </h2>
              <p>
                QUINTECH TECHNOLOGIES provides enterprise software engineering, artificial intelligence (AI) and machine learning implementations, full-stack software development, cloud infrastructure architectures, and specialized digital initiatives including the <strong>BharatSetu AI</strong> platform.
              </p>
              <p>
                Our Platform features both publicly accessible content (such as our corporate overview, technology service descriptions, and contact forms) and strictly authenticated portals (such as proprietary client solutions, software products, and user workspaces). We reserve the right to modify, upgrade, suspend, or discontinue any aspect of our services or digital platforms at any time with or without prior notice.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 3 */}
            <section id="account" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3. User Accounts, Authentication &amp; Security
              </h2>
              <p>
                Certain sections of our Platform require you to create an account through Supabase Authentication using your corporate email address or authorized OAuth identity providers (Google, GitHub, Microsoft).
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Accurate Information:</strong> You agree to provide true, current, and complete registration information and maintain its accuracy through your Account Settings.
                </li>
                <li>
                  <strong>Credential Confidentiality:</strong> You are solely responsible for maintaining the confidentiality of your login credentials and passwords. All activities conducted through your authenticated account are your responsibility.
                </li>
                <li>
                  <strong>Strict Password Security:</strong> When updating your password, our server enforces strict credential verification by verifying your current password before committing changes. Passwords must adhere to modern cryptographic complexity standards (minimum 8 characters, uppercase, lowercase, numbers, and symbols).
                </li>
                <li>
                  <strong>Notification of Breach:</strong> You must immediately notify QUINTECH TECHNOLOGIES at <a href="mailto:quintech.info@gmail.com" className="text-blue-600 dark:text-cyan-400 hover:underline">quintech.info@gmail.com</a> if you suspect any unauthorized access, compromised credentials, or security incidents involving your account.
                </li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 4 */}
            <section id="acceptable-use" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                4. Acceptable Use Policy &amp; Prohibited Conduct
              </h2>
              <p>When accessing or using our Platform, you agree not to:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>Violate any applicable local, state, national, or international laws or regulations;</li>
                <li>Attempt to bypass, disable, circumvent, or interfere with security controls, rate limiters, or Row Level Security (RLS) policies;</li>
                <li>Access or attempt to access administrative dashboards, database endpoints, or unauthorized user data;</li>
                <li>Introduce malicious software, viruses, worms, Trojan horses, or logic bombs into the Platform;</li>
                <li>Perform automated scraping, harvesting, crawling, or systematic extraction of proprietary source code, documentation, or client records;</li>
                <li>Impersonate any person, employee, or representative of QUINTECH TECHNOLOGIES;</li>
                <li>Use the Platform to build a directly competitive product, service, or benchmark without prior written consent.</li>
              </ul>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 5 */}
            <section id="intellectual-property" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5. Intellectual Property &amp; Proprietary Rights
              </h2>
              <p>
                All rights, title, and interest in and to the Platform—including but not limited to software code, architecture designs, user interfaces, branding, logos, trademarks, documentation, text, graphics, and proprietary algorithms—are and remain the exclusive property of <strong>QUINTECH TECHNOLOGIES</strong> and its licensors.
              </p>
              <p>
                Subject to your compliance with these Terms, QUINTECH TECHNOLOGIES grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Platform for your internal evaluation or authorized enterprise collaboration purposes. No license is granted to reverse engineer, decompile, or disassemble any part of the software.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 6 */}
            <section id="third-party" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                6. Third-Party Integrations &amp; OAuth Services
              </h2>
              <p>
                The Platform integrates with third-party identity and infrastructure services, including:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Supabase Auth &amp; Database:</strong> Cloud database, PostgreSQL storage, and user identity management;</li>
                <li><strong>OAuth Providers:</strong> Google Cloud Platform and GitHub OAuth for federated single sign-on;</li>
                <li><strong>Cloud Edge Hosting:</strong> Vercel edge deployment infrastructure for web delivery.</li>
              </ul>
              <p>
                Your use of such third-party services is subject to their respective terms of service and privacy policies. QUINTECH TECHNOLOGIES does not control and is not liable for third-party service availability or modifications.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 7 */}
            <section id="disclaimer" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                7. Disclaimer of Warranties
              </h2>
              <p>
                THE PLATFORM AND ALL ASSOCIATED SERVICES, PRODUCTS, CONTENT, AND DOCUMENTATION ARE PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE.
              </p>
              <p>
                QUINTECH TECHNOLOGIES EXPRESSLY DISCLAIMS ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE PLATFORM WILL OPERATE UNINTERRUPTED, SECURE, OR ERROR-FREE, OR THAT ANY DEFECTS WILL BE PROMPTLY CORRECTED.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 8 */}
            <section id="liability" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                8. Limitation of Liability
              </h2>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL QUINTECH TECHNOLOGIES, ITS DIRECTORS, EMPLOYEES, PARTNERS, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING LOSS OF PROFITS, DATA, USE, GOODWILL, OR BUSINESS INTERRUPTION, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OR INABILITY TO USE THE PLATFORM.
              </p>
              <p>
                OUR AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THESE TERMS OR THE PLATFORM SHALL IN NO CASE EXCEED THE AMOUNT PAID BY YOU TO QUINTECH TECHNOLOGIES IN THE THREE (3) MONTHS PRECEDING THE CLAIM OR ONE THOUSAND INDIAN RUPEES (INR 1,000), WHICHEVER IS GREATER.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 9 */}
            <section id="indemnification" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                9. Indemnification
              </h2>
              <p>
                You agree to defend, indemnify, and hold harmless QUINTECH TECHNOLOGIES, its officers, directors, employees, and licensors from and against any claims, damages, liabilities, losses, costs, or expenses (including reasonable attorneys&apos; fees) arising out of or related to: (a) your use of the Platform; (b) your violation of these Terms; or (c) your violation of any third-party rights, including intellectual property or privacy rights.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 10 */}
            <section id="termination" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                10. Termination &amp; Access Suspension
              </h2>
              <p>
                We reserve the right, in our sole discretion and without liability, to suspend or terminate your account and access to the Platform immediately and without prior notice if you breach any provision of these Terms or engage in conduct that jeopardizes platform integrity.
              </p>
              <p>
                Upon termination, your right to access the Platform ceases immediately. Provisions that by their nature should survive termination shall survive, including intellectual property rights, warranty disclaimers, liability limitations, and indemnification.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 11 */}
            <section id="governing-law" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                11. Governing Law &amp; Dispute Resolution
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of <strong>India</strong>, without regard to its conflict of law principles.
              </p>
              <p>
                Any dispute, claim, or controversy arising out of or relating to these Terms or the breach, termination, enforcement, interpretation, or validity thereof shall be subject to the exclusive jurisdiction of the competent courts located in <strong>Hyderabad, Telangana, India</strong>.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 12 */}
            <section id="modifications" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                12. Amendments to Terms
              </h2>
              <p>
                We may revise and update these Terms from time to time in response to evolving technological, operational, or legal requirements. When revisions occur, we will update the &quot;Last Updated&quot; date at the top of this document. Continued use of our Platform after revisions are posted constitutes your explicit acceptance of the updated Terms.
              </p>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 13 */}
            <section id="contact" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                13. Legal Inquiries &amp; Contact Information
              </h2>
              <p>
                For questions, legal notices, or formal communications concerning these Terms and Conditions, please contact our legal desk:
              </p>
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1.5 text-xs">
                <p className="font-bold text-slate-900 dark:text-white">QUINTECH TECHNOLOGIES</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Legal &amp; Compliance Department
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
