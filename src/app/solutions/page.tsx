import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cog, GraduationCap, Brain, Building, LayoutGrid, BarChart3, HeartPulse, Banknote } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';
import { solutionsData } from '@/config/solutions-data';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Industry-specific technology solutions for Business Automation, Smart Education, AI Platforms, Digital Governance, Healthcare, and Financial Technology.',
  robots: {
    index: false,
    follow: false,
  },
};

const iconMap: Record<string, React.ElementType> = {
  Cog, GraduationCap, Brain, Building, LayoutGrid, BarChart3, HeartPulse, Banknote,
};

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Solutions</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Industry Solutions.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Intelligent Results.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              We develop tailored technology solutions for diverse industries, addressing real challenges with innovative, scalable approaches.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutionsData.map((solution, index) => {
              const Icon = iconMap[solution.icon] || Brain;
              return (
                <ScrollReveal key={solution.id} delay={index * 0.05}>
                  <Card variant="gradient" hover className="h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/20">
                        <Icon className="h-6 w-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{solution.title}</h3>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">{solution.category}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-red-400/80 mb-1">Challenge</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{solution.problem_statement}</p>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-emerald-400/80 mb-1">Our Solution</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{solution.proposed_solution}</p>
                    </div>

                    {/* Key Features */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-blue-400/80 mb-2">Key Features</h4>
                      <div className="flex flex-wrap gap-2">
                        {solution.key_features.map((feature) => (
                          <span key={feature} className="px-2.5 py-1 text-xs text-slate-300 bg-slate-800/50 rounded-lg border border-slate-700/50">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-cyan-400/80 mb-2">Technology</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {solution.technology_stack.map((tech) => (
                          <span key={tech} className="px-2 py-0.5 text-xs text-cyan-300/80 bg-cyan-500/10 rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
