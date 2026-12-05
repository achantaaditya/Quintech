import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Briefcase, MapPin, Clock, Search } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Build your future with QUINTECH TECHNOLOGIES. Explore career opportunities in AI, software engineering, and more.',
  alternates: {
    canonical: '/careers',
  },
  openGraph: {
    title: 'Careers | QUINTECH TECHNOLOGIES',
    description:
      'Build your future with QUINTECH TECHNOLOGIES. Explore career opportunities in AI, software engineering, and more.',
    url: '/careers',
  },
};

const jobCategories = ['All', 'Full-Time', 'Internship', 'Part-Time', 'Remote', 'Hybrid'];

const perks = [
  { title: 'Innovation Culture', desc: 'Work on cutting-edge technology and AI projects.' },
  { title: 'Growth Opportunities', desc: 'Continuous learning and career development paths.' },
  { title: 'Collaborative Team', desc: 'Work alongside passionate engineers and innovators.' },
  { title: 'Flexible Work', desc: 'Remote and hybrid options for the right roles.' },
  { title: 'Impactful Work', desc: 'Build solutions that solve real-world problems.' },
  { title: 'Technology Focus', desc: 'Access to modern tools, frameworks, and resources.' },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Careers</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                BUILD YOUR FUTURE
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                WITH QUINTECH.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Join a passionate community of innovators, engineers, and technology enthusiasts building solutions for tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Why Join Us"
              title="Build Your Career Here"
              description="At QUINTECH, you'll have the opportunity to work on meaningful projects with talented people."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, index) => (
              <ScrollReveal key={perk.title} delay={index * 0.05}>
                <Card variant="glass" hover className="h-full">
                  <h3 className="text-lg font-semibold text-white mb-2">{perk.title}</h3>
                  <p className="text-sm text-slate-400">{perk.desc}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Open Positions"
              title="Current Openings"
              description="Explore our available roles and find where you can make an impact."
            />
          </ScrollReveal>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {jobCategories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                  cat === 'All'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-slate-700/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* No openings state */}
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="h-7 w-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No Open Positions Right Now</h3>
            <p className="text-slate-400 max-w-md mx-auto mb-6">
              We don&apos;t have any active job openings at the moment, but we&apos;re always looking for talented individuals. Send us your resume!
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/25"
            >
              Send Your Resume
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
