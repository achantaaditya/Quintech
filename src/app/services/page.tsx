import { Metadata } from 'next';
import Link from 'next/link';
import { Brain, Code, Globe, Smartphone, Eye, CloudCog, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';
import { servicesData } from '@/config/services-data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore our comprehensive technology services including AI & Machine Learning, Full-Stack Development, Web Development, Mobile Apps, Computer Vision, and Cloud & DevOps.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services | QUINTECH TECHNOLOGIES',
    description:
      'Explore our comprehensive technology services including AI & Machine Learning, Full-Stack Development, Web Development, Mobile Apps, Computer Vision, and Cloud & DevOps.',
    url: '/services',
  },
};

const iconMap: Record<string, React.ElementType> = {
  Brain, Code, Globe, Smartphone, Eye, CloudCog,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Our Services</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Technology Solutions
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Built for Impact.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              We offer a comprehensive range of technology services designed to help businesses innovate, scale, and succeed in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.icon] || Brain;
            return (
              <div key={service.id} id={service.id}>
                <ScrollReveal>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/20">
                          <Icon className="h-7 w-7 text-blue-400" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">{service.title}</h2>
                      </div>
                      <p className="text-slate-400 leading-relaxed mb-8">{service.description}</p>

                      {/* Features */}
                      <div className="mb-8">
                        <h3 className="text-sm font-semibold text-blue-400 tracking-wider uppercase mb-4">What We Offer</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                              <CheckCircle2 className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href="/start-project"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] rounded-xl transition-all shadow-md shadow-blue-500/20"
                        >
                          Request Project
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                        >
                          Discuss With Team
                        </Link>
                      </div>
                    </div>

                    {/* Benefits & Use Cases */}
                    <div className="space-y-6">
                      <Card variant="glass">
                        <h3 className="text-sm font-semibold text-emerald-400 tracking-wider uppercase mb-4">Benefits</h3>
                        <ul className="space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2 text-sm text-slate-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </Card>

                      <Card variant="glass">
                        <h3 className="text-sm font-semibold text-amber-400 tracking-wider uppercase mb-4">Use Cases</h3>
                        <ul className="space-y-2.5">
                          {service.useCases.map((useCase) => (
                            <li key={useCase} className="flex items-start gap-2 text-sm text-slate-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                              {useCase}
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
