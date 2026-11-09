'use client';

import { Brain, Code, Globe, Smartphone, Eye, Sparkles, Cloud, Zap } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { expertise } from '@/config/company';

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Code,
  Globe,
  Smartphone,
  Eye,
  Sparkles,
  Cloud,
  Zap,
};

export function ExpertiseSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-[#111113] text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Our Expertise
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Technologies We Master.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              We leverage modern architectures, enterprise-tested patterns, and continuous integration to build resilient technology.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => {
            const Icon = iconMap[item.icon] || Brain;
            return (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <Card
                  variant="glass"
                  className="h-full p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform text-[#0071E3] dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
