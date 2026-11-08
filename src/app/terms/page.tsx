import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'QUINTECH TECHNOLOGIES Terms and Conditions of use.',
};

export default function TermsPage() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-4">Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-500 mb-12">Last updated: November 2024</p>

        <div className="prose prose-invert prose-slate max-w-none space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-400 leading-relaxed">
              By accessing and using the QUINTECH TECHNOLOGIES website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">2. Use of Website</h2>
            <p className="text-slate-400 leading-relaxed">
              You may use this website for lawful purposes only. You must not use this website in any way that causes or may cause damage to the website or impairment of its availability or accessibility.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">3. Intellectual Property</h2>
            <p className="text-slate-400 leading-relaxed">
              All content on this website, including text, graphics, logos, and software, is the property of QUINTECH TECHNOLOGIES and is protected by applicable intellectual property laws.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">4. Limitation of Liability</h2>
            <p className="text-slate-400 leading-relaxed">
              QUINTECH TECHNOLOGIES shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">5. Changes to Terms</h2>
            <p className="text-slate-400 leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be effective when posted on this page. Your continued use constitutes acceptance of the modified terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">6. Contact</h2>
            <p className="text-slate-400 leading-relaxed">
              For questions about these Terms, contact us at{' '}
              <a href="mailto:contact@quintech.tech" className="text-blue-400 hover:underline">contact@quintech.tech</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
