'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

const products = [
  {
    id: 'bharatsetu-ai',
    title: 'BharatSetu AI',
    badge: 'Flagship Platform',
    headline: 'Bridging Language Barriers Through Multilingual Intelligence.',
    description:
      'A transformative AI communication platform connecting citizens, public services, and enterprise documentation across all 22 scheduled Indian languages with voice and text comprehension.',
    capabilities: [
      'Multi-dialect Speech Recognition',
      'Context-Aware Translation',
      'Public Policy Knowledge Base',
      'Low-bandwidth Optimization',
    ],
    status: 'Active Deployment',
    link: '/projects/bharatsetu-ai',
  },
  {
    id: 'neural-hub',
    title: 'Quintech Neural Hub',
    badge: 'Enterprise AI Suite',
    headline: 'Private, Secure Retrieval-Augmented Generation for Corporations.',
    description:
      'Enterprise LLM orchestration engine enabling organizations to query confidential data repositories with strict role-based access, audit logging, and cryptographic security.',
    capabilities: [
      'PostgreSQL pgvector Integration',
      'Granular Document Access Control',
      'Hallucination Safeguards',
      'Zero Data Retention Guarantee',
    ],
    status: 'Enterprise Preview',
    link: '/products',
  },
  {
    id: 'vision-suite',
    title: 'Quintech VisionSuite',
    badge: 'Intelligent Systems',
    headline: 'Edge-Optimized Real-Time Computer Vision.',
    description:
      'High-speed visual inspection and object recognition software for industrial automation, security verification, and quality defect screening.',
    capabilities: [
      'Sub-50ms Inference Latency',
      'Edge TPU / Jetson Compatible',
      'Automated Anomaly Detection',
      'Real-time Metric Stream',
    ],
    status: 'In Development',
    link: '/products',
  },
];

export function FeaturedProductsSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-[#111113] text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Featured Products
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Intelligent Platforms Built for Tomorrow.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              Proprietary digital products and software platforms conceived, engineered, and maintained by QUINTECH TECHNOLOGIES.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-8">
          {products.map((prod, idx) => (
            <ScrollReveal key={prod.id} delay={idx * 0.1}>
              <Card
                variant="glass"
                className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-[#0071E3] dark:text-blue-400 border border-blue-500/20">
                        {prod.badge}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-black/40 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-white/5">
                        {prod.status}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                      {prod.title}
                    </h3>

                    <p className="text-base sm:text-lg font-medium text-[#0071E3] dark:text-blue-300">
                      {prod.headline}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {prod.description}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                        Key Architecture Highlights
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {prod.capabilities.map((c) => (
                          <div key={c} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-slate-50 dark:bg-black/40 border border-slate-200/60 dark:border-white/5 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/10 text-[#0071E3] dark:text-blue-400 flex items-center justify-center shadow-sm">
                      <Cpu className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {prod.title} Architecture
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        High-availability enterprise deployment
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2 w-full max-w-xs">
                      <Link
                        href={prod.link}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-sm"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/start-project"
                        className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
