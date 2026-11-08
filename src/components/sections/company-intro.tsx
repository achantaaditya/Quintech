'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { company } from '@/config/company';

export function CompanyIntro() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">
              Who We Are
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Building Tomorrow&apos;s Technology Today
              </span>
            </h2>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
              {company.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Stats / Highlights */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Core Expertise Areas', value: '8+' },
              { label: 'Technology Stack', value: '25+' },
              { label: 'Leadership Team', value: '3' },
              { label: 'Innovation Focus', value: '100%' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
