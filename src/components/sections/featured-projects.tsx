'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, FolderGit2 } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';

const featuredProjects = [
  {
    title: 'BharatSetu AI',
    tagline: 'Intelligent Citizen & Enterprise Governance Platform',
    description:
      'An AI-powered digital initiative focused on high-precision multilingual document comprehension, citizen service delivery, and automated accessibility workflows across 22 Indian regional languages.',
    technologies: ['Python', 'Next.js', 'PostgreSQL pgvector', 'FastAPI', 'Docker'],
    status: 'In Active Production',
    slug: 'bharatsetu-ai',
  },
  {
    title: 'Quintech Core Engine',
    tagline: 'High-Concurrency Distributed Cloud Architecture',
    description:
      'A cloud-native infrastructure blueprint offering real-time telemetry, automated horizontal scaling, and cryptographic audit trails for mission-critical client services.',
    technologies: ['TypeScript', 'Kubernetes', 'Redis', 'Kafka', 'Supabase RLS'],
    status: 'Enterprise Standard',
    slug: 'bharatsetu-ai',
  },
];

export function FeaturedProjectsSection() {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shadow-sm">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Engineering Portfolio
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Featured Engineering Accomplishments.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              Explore production architectures and intelligent systems delivered by our software engineering teams.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <Card
                variant="glass"
                className="h-full p-8 sm:p-10 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-black/50 text-[#0071E3] dark:text-blue-400 border border-slate-200/60 dark:border-white/5">
                      {project.status}
                    </span>
                    <FolderGit2 className="h-5 w-5 text-slate-400" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-[#0071E3] dark:text-blue-300">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  <div className="pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full text-[11px] bg-white dark:bg-black/50 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/5 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] dark:text-blue-400 hover:underline"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href="/start-project"
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Build Something Similar &rarr;
                  </Link>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 transition-all"
          >
            <span>Explore All Projects Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
