'use client';

import Link from 'next/link';
import {
  Brain,
  Code2,
  Globe,
  Smartphone,
  Eye,
  Cloud,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { servicesData } from '@/config/services-data';

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Code: Code2,
  Globe,
  Smartphone,
  Eye,
  Cloud,
};

export function ServicesPreviewSection() {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Our Core Services
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Engineering Disciplines Built for the Intelligent Era.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              From machine learning pipelines to enterprise cloud infrastructures, we engineer software that delivers performance, reliability, and measurable business impact.
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Services Grid - Apple product-card style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((svc, idx) => {
            const Icon = iconMap[svc.icon] || Code2;
            return (
              <ScrollReveal key={svc.id} delay={idx * 0.08}>
                <Card
                  variant="glass"
                  className="h-full p-8 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/10 text-[#0071E3] dark:text-blue-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {svc.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="pt-2 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Core Capabilities
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {svc.features.slice(0, 4).map((f) => (
                          <span
                            key={f}
                            className="px-2.5 py-1 rounded-full text-[11px] bg-white dark:bg-black/50 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/5 font-medium"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                    <Link
                      href={`/services#${svc.id}`}
                      className="text-xs font-semibold text-[#0071E3] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      href="/start-project"
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      Inquire &rarr;
                    </Link>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-sm"
          >
            <span>View All Engineering Offerings</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
