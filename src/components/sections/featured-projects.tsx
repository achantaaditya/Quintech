'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const featuredProjects = [
  {
    title: 'BharatSetu AI',
    description:
      'An AI-powered digital initiative focused on intelligent citizen services, digital accessibility, and technology-driven governance solutions.',
    technologies: ['Python', 'AI/ML', 'React', 'Node.js', 'PostgreSQL'],
    status: 'In Development' as const,
    statusVariant: 'warning' as const,
    slug: 'bharatsetu-ai',
    image: null,
  },
];

export function FeaturedProjectsSection() {
  return (
    <section className="py-24 relative bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Our Work"
            title="Featured Projects"
            description="Explore our innovative projects and technology solutions that are making an impact."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <Card variant="gradient" hover className="h-full">
                {/* Project Image Placeholder */}
                <div className="w-full h-48 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-slate-700/50 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-white">B</span>
                    </div>
                    <p className="text-sm text-slate-500">Project Preview</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <Badge variant={project.statusVariant}>{project.status}</Badge>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
                >
                  View Project
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all duration-200"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
