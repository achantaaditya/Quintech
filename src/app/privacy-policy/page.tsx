import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'QUINTECH TECHNOLOGIES Privacy Policy - How we collect, use, and protect your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-12">Last updated: November 2024</p>

        <div className="prose prose-invert prose-slate max-w-none space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
            <p className="text-slate-400 leading-relaxed">
              We collect information you provide directly to us, such as when you submit a contact form, apply for a job, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, company name, and any other information you choose to provide.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
            <p className="text-slate-400 leading-relaxed">We use the information we collect to:</p>
            <ul className="list-disc list-inside text-slate-400 space-y-1 mt-2">
              <li>Respond to your enquiries and requests</li>
              <li>Process job applications</li>
              <li>Send you updates and newsletters you&apos;ve subscribed to</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">3. Data Security</h2>
            <p className="text-slate-400 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">4. Data Retention</h2>
            <p className="text-slate-400 leading-relaxed">
              We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, including to satisfy any legal, accounting, or reporting requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">5. Your Rights</h2>
            <p className="text-slate-400 leading-relaxed">
              You have the right to access, correct, or delete your personal information. You may also unsubscribe from our newsletters at any time. To exercise these rights, please contact us at{' '}
              <a href="mailto:contact@quintech.tech" className="text-blue-400 hover:underline">contact@quintech.tech</a>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">6. Contact Us</h2>
            <p className="text-slate-400 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:contact@quintech.tech" className="text-blue-400 hover:underline">contact@quintech.tech</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
