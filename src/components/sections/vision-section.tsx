'use client';

import { Sparkles, Eye, Target, Compass, Award, Shield, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { company } from '@/config/company';

export function VisionSection() {
  const pillars = [
    {
      title: 'Our Vision',
      icon: Eye,
      text: company.vision,
    },
    {
      title: 'Engineering Rigor',
      icon: Shield,
      text: 'Every line of code, database index, and API contract is crafted to meet enterprise standards of latency, security, and scalability.',
    },
    {
      title: 'Principled Innovation',
      icon: Target,
      text: 'We apply cutting-edge machine learning and generative architectures to solve practical, measurable operational challenges.',
    },
    {
      title: 'Transparent Partnership',
      icon: Users,
      text: 'Direct collaboration with senior engineers, predictable milestones, transparent progress dashboards, and complete IP ownership.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-[#111113] text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Our Vision &amp; Philosophy
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Technology That Inspires. Integrity That Endures.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              We believe great software is born at the intersection of mathematical precision, user empathy, and relentless craftsmanship.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <ScrollReveal key={p.title} delay={idx * 0.08}>
                <Card
                  variant="glass"
                  className="h-full p-8 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/10 text-[#0071E3] dark:text-blue-400 flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {p.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {p.text}
                    </p>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
