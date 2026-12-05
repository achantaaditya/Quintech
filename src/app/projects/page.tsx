import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore our portfolio of innovative technology projects including AI, ML, web development, and more.',
  robots: {
    index: false,
    follow: false,
  },
};

const projects = [
  {
    title: 'BharatSetu AI',
    slug: 'bharatsetu-ai',
    description: 'An AI-powered digital initiative focused on intelligent citizen services, digital accessibility, and technology-driven governance solutions.',
    category: 'Artificial Intelligence',
    status: 'In Development',
    statusVariant: 'warning' as const,
    technologies: ['Python', 'AI/ML', 'React', 'Node.js', 'PostgreSQL'],
    problem_statement: 'Citizens often face challenges in accessing government services efficiently, with fragmented platforms and limited digital accessibility.',
    solution: 'BharatSetu AI leverages artificial intelligence to create a unified, intelligent platform for citizen services, making government interactions seamless and accessible.',
    features: ['AI-powered citizen services', 'Digital accessibility features', 'Intelligent query resolution', 'Multi-language support', 'Data-driven governance insights'],
  },
];

const categories = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Web Development',
  'Mobile Applications',
  'Automation',
  'Research & Development',
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Our Portfolio</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Projects &amp; Products.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Innovation in Action.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Explore our portfolio of technology projects and products that showcase our engineering capabilities and innovative approach.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                  cat === 'All'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ScrollReveal key={project.slug} delay={index * 0.1}>
                <Card variant="gradient" hover className="h-full">
                  {/* Project Banner Placeholder */}
                  <div className="w-full h-48 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-slate-700/50 flex items-center justify-center mb-6">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl font-bold text-white">{project.title[0]}</span>
                      </div>
                      <p className="text-sm text-slate-500">{project.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant={project.statusVariant}>{project.status}</Badge>
                    <span className="text-xs text-slate-500">{project.category}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-800/50 rounded-lg border border-slate-700/50">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
                  >
                    View Project Details
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-slate-500 text-lg">More projects coming soon.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
