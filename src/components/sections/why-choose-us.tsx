'use client';

import { Lightbulb, Target, Layers, Cpu, Users, Award, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';

const reasons = [
  {
    icon: Lightbulb,
    title: 'Innovation-Driven Engineering',
    description: 'We combine creativity with technical rigor to build solutions that redefine industry standards.',
  },
  {
    icon: Target,
    title: 'Intelligent Problem-Solving',
    description: 'We deconstruct complex business challenges into structured, high-performance software modules.',
  },
  {
    icon: Layers,
    title: 'Scalable Enterprise Architectures',
    description: 'Our cloud architectures are designed to expand from prototype to millions of concurrent requests seamlessly.',
  },
  {
    icon: Cpu,
    title: 'Modern AI-Native Technology',
    description: 'We leverage the latest frontier LLMs, vector search, and edge accelerators for production-ready velocity.',
  },
  {
    icon: Users,
    title: 'Dedicated Senior Engineering',
    description: 'Direct pairing with senior software architects who take end-to-end accountability for project success.',
  },
  {
    icon: Award,
    title: 'Quality & Cryptographic Security',
    description: 'Every endpoint is protected with strict Row Level Security, input sanitization, and automated test coverage.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Why Choose Quintech
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Engineered With Purpose. Delivered With Precision.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              We bridge visionary ideas and rock-solid software engineering to build long-term enterprise value.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <ScrollReveal key={reason.title} delay={index * 0.06}>
                <Card
                  variant="glass"
                  className="p-8 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm space-y-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white dark:bg-white/10 text-[#0071E3] dark:text-blue-400 flex items-center justify-center shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {reason.description}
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
