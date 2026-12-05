import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { notFound } from 'next/navigation';




export async function generateStaticParams() {
  return [{ slug: 'bharatsetu-ai' }];
}

// Static project data (will be fetched from Supabase when configured)
const projectsMap: Record<string, {
  title: string;
  description: string;
  problem_statement: string;
  solution: string;
  features: string[];
  technologies: string[];
  category: string;
  status: string;
  statusVariant: 'warning' | 'success' | 'info';
}> = {
  'bharatsetu-ai': {
    title: 'BharatSetu AI',
    description: 'An AI-powered digital initiative focused on intelligent citizen services, digital accessibility, and technology-driven governance solutions.',
    problem_statement: 'Citizens often face challenges in accessing government services efficiently, with fragmented platforms and limited digital accessibility.',
    solution: 'BharatSetu AI leverages artificial intelligence to create a unified, intelligent platform for citizen services, making government interactions seamless and accessible.',
    features: ['AI-powered citizen services', 'Digital accessibility features', 'Intelligent query resolution', 'Multi-language support', 'Data-driven governance insights'],
    technologies: ['Python', 'AI/ML', 'React', 'Node.js', 'PostgreSQL'],
    category: 'Artificial Intelligence',
    status: 'In Development',
    statusVariant: 'warning',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsMap[slug];
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.description,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsMap[slug];

  if (!project) {
    notFound();
  }

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {/* Project Banner */}
        <div className="w-full h-64 md:h-80 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-slate-700/50 flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-white">{project.title[0]}</span>
            </div>
            <p className="text-slate-500">{project.category}</p>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant={project.statusVariant}>{project.status}</Badge>
          <span className="text-sm text-slate-500">{project.category}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h1>
        <p className="text-lg text-slate-400 leading-relaxed mb-8">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-12">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800/50 rounded-xl border border-slate-700/50">
              {tech}
            </span>
          ))}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card variant="gradient">
            <h2 className="text-lg font-semibold text-white mb-3">Problem Statement</h2>
            <p className="text-slate-400 leading-relaxed">{project.problem_statement}</p>
          </Card>

          <Card variant="gradient">
            <h2 className="text-lg font-semibold text-white mb-3">Our Solution</h2>
            <p className="text-slate-400 leading-relaxed">{project.solution}</p>
          </Card>
        </div>

        {/* Features */}
        <Card variant="glass" className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                {feature}
              </div>
            ))}
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-slate-800">
          <p className="text-slate-400 mb-4">Interested in learning more about this project?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/25"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
