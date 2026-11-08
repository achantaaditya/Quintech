'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { leadership } from '@/config/company';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function LeadershipPreview() {
  return (
    <section className="py-24 relative bg-slate-900/40 border-y border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Leadership"
            title="Executive Leadership"
            description="Driven by visionary technocrats and strategic leaders shaping intelligent enterprise solutions."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leadership.map((leader, index) => (
            <ScrollReveal key={leader.name} delay={index * 0.1}>
              <Card
                variant="glass"
                hover
                className="group flex flex-col h-full overflow-hidden p-0 rounded-3xl border border-slate-800/80 bg-slate-950/70 hover:border-blue-500/40 transition-all duration-300"
              >
                {/* Portrait Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
                  {leader.photo ? (
                    <>
                      <Image
                        src={leader.photo}
                        alt={`${leader.name} - ${leader.designation}`}
                        fill
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                        priority={index < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none" />
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/40">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-500/30 flex items-center justify-center mb-4">
                        <span className="text-3xl font-bold tracking-wider text-blue-400">
                          {leader.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </span>
                      </div>
                      <span className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                        Executive Leadership
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {leader.name}
                    </h3>
                    <p className="text-sm font-medium text-blue-400 mt-1">
                      {leader.designation}
                    </p>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3">
                    {leader.bio}
                  </p>

                  {/* Key Focus / Scope */}
                  <div className="mt-auto pt-4 border-t border-slate-800/80">
                    <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2.5">
                      Key Focus Areas
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {leader.responsibilities.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                          <span className="line-clamp-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {leader.linkedin && leader.linkedin.trim() !== '' && (
                    <div className="mt-4 pt-3 border-t border-slate-800/60">
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors"
                      >
                        <LinkedinIcon className="h-3.5 w-3.5" />
                        LinkedIn Profile
                      </a>
                    </div>
                  )}
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-14 text-center">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 border border-slate-700/80 rounded-xl hover:border-blue-500/50 hover:bg-slate-850 transition-all duration-200 group"
            >
              View Full Leadership &amp; Organization Structure
              <ArrowRight className="h-4 w-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
