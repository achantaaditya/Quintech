'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { company } from '@/config/company';

export function CompanyIntro() {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-[#111113] text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              About Quintech Technologies
            </span>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              An Innovation-Driven Engine for Digital Excellence.
            </h2>

            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed pt-2">
              {company.description}
            </p>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] dark:text-blue-400 hover:underline"
              >
                <span>Read our full company story &amp; leadership</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Stats / Highlights - Apple style minimalist cards */}
        <ScrollReveal delay={0.15}>
          <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Core Expertise Domains', value: '8+', caption: 'AI, Web, Cloud & Mobile' },
              { label: 'Engineering Stack', value: '25+', caption: 'Modern production frameworks' },
              { label: 'Headquarters & Delivery', value: 'HYD', caption: 'Hyderabad, Telangana' },
              { label: 'Architectural Quality', value: '100%', caption: 'Production-grade rigor' },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-sm text-center space-y-1"
              >
                <p className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {stat.label}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
