'use client';

import Link from 'next/link';
import {
  Cog,
  GraduationCap,
  Brain,
  Shield,
  ArrowRight,
  Sparkles,
  Layers,
  Lock,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { solutionsData } from '@/config/solutions-data';

const iconMap: Record<string, React.ElementType> = {
  Cog,
  GraduationCap,
  Brain,
  Shield,
};

export function SolutionsPreviewSection() {
  const previewSolutions = solutionsData.slice(0, 4);

  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Industry Solutions
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Architected for Impact Across Key Sectors.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              We translate technological capabilities into targeted solutions that solve real operational bottlenecks.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {previewSolutions.map((sol, idx) => {
            const Icon = iconMap[sol.icon] || Layers;
            return (
              <ScrollReveal key={sol.id} delay={idx * 0.1}>
                <Card
                  variant="glass"
                  className="h-full p-8 sm:p-10 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/10 text-[#0071E3] dark:text-blue-400 flex items-center justify-center shadow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-black/50 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/5">
                        {sol.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        {sol.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {sol.proposed_solution}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/70 dark:bg-black/40 border border-slate-200/60 dark:border-white/5 space-y-1">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Problem Addressed
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {sol.problem_statement}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {sol.technology_stack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-[11px] bg-white dark:bg-black/50 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-white/5 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                    <Link
                      href="/solutions"
                      className="text-xs font-semibold text-[#0071E3] dark:text-blue-400 hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>Explore Solution Specs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      href="/start-project"
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      Request Deployment &rarr;
                    </Link>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 transition-all"
          >
            <span>Explore All 8 Industry Solutions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
