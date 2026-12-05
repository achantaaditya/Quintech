import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Discover innovative technology products built by QUINTECH TECHNOLOGIES.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Products</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Our Products.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Built for Tomorrow.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              We are developing innovative technology products designed to solve real-world problems and create lasting impact.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
              <span className="text-3xl">🚀</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Products Coming Soon</h2>
            <p className="text-slate-400 max-w-lg mx-auto mb-8">
              Our team is working on exciting technology products. Stay tuned for announcements about our upcoming product launches.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/25"
            >
              Get Notified
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
