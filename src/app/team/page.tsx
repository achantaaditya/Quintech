import { Metadata } from 'next';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { CTASection } from '@/components/sections/cta-section';
import { leadership, teamMembers, departments } from '@/config/company';
import { Users, CheckCircle2, Sparkles, Briefcase, GraduationCap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Team & Leadership',
  description:
    'Meet the executive leadership team and engineering talent driving innovation at QUINTECH TECHNOLOGIES.',
  alternates: {
    canonical: '/team',
  },
  openGraph: {
    title: 'Our Team & Leadership | QUINTECH TECHNOLOGIES',
    description:
      'Meet the executive leadership team and engineering talent driving innovation at QUINTECH TECHNOLOGIES.',
    url: '/team',
  },
};

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-4 tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              People &amp; Culture
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-slate-950 via-slate-800 to-slate-600 dark:from-white dark:via-white dark:to-slate-400 bg-clip-text text-transparent">
                The Innovators Behind
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                QUINTECH TECHNOLOGIES.
              </span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Meet our executive leadership and talented engineering team driving transformative enterprise AI, full-stack software development, and scalable cloud solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Executive Leadership"
              title="Board &amp; Executive Team"
              description="Meet the core leaders directing technology development, organizational operations, and strategic global growth."
            />
          </ScrollReveal>

          <div className="space-y-12">
            {leadership.map((leader, index) => (
              <ScrollReveal key={leader.name} delay={index * 0.1}>
                <Card
                  variant="gradient"
                  className="p-6 sm:p-8 md:p-10 rounded-3xl border border-slate-200/90 dark:border-slate-800/80 bg-white/95 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-950 dark:to-slate-900/60 shadow-xl shadow-slate-200/50 dark:shadow-black/20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Portrait Photo */}
                    <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                      <div className="relative w-full max-w-[300px] aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg shadow-black/10 dark:shadow-black/40">
                        {leader.photo ? (
                          <>
                            <Image
                              src={leader.photo}
                              alt={`${leader.name} - ${leader.designation}`}
                              fill
                              className="object-cover object-top"
                              sizes="(max-width: 1024px) 300px, 320px"
                              priority={index < 2}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                          </>
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/40">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-500/30 flex items-center justify-center mb-4">
                              <span className="text-3xl font-bold tracking-wider text-blue-600 dark:text-blue-400">
                                {leader.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </span>
                            </div>
                            <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-medium">
                              Executive Leadership
                            </span>
                          </div>
                        )}
                      </div>

                      {leader.linkedin && leader.linkedin.trim() !== '' && (
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          <LinkedinIcon className="h-4 w-4" />
                          LinkedIn Profile
                        </a>
                      )}
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-8 flex flex-col justify-between">
                      <div>
                        <div className="mb-4">
                          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                            {leader.name}
                          </h3>
                          <p className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                            {leader.designation}
                          </p>
                        </div>

                        <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                          {leader.bio}
                        </p>

                        {/* Responsibilities */}
                        <div className="mb-6">
                          <h4 className="text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-3">
                            Key Responsibilities
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {leader.responsibilities.map((resp) => (
                              <div
                                key={resp}
                                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/60 rounded-xl p-2.5"
                              >
                                <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                                <span className="leading-snug">{resp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Skills */}
                        <div>
                          <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2.5">
                            Expertise &amp; Capabilities
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {leader.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering & Product Development Team Section */}
      <section className="py-20 border-t border-slate-200/60 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow={`Technology & Product Development • ${teamMembers.length} Core ${teamMembers.length === 1 ? 'Associate' : 'Associates'}`}
              title="Our Engineering & Development Team"
              description="The engineers and technologists building scalable, intelligent, and user-centric digital solutions across full-stack ecosystems."
            />
          </ScrollReveal>

          <div className="space-y-12">
            {teamMembers.map((member, index) => (
              <ScrollReveal key={member.name} delay={index * 0.1}>
                <Card
                  variant="gradient"
                  className="p-6 sm:p-8 md:p-10 rounded-3xl border border-slate-200/90 dark:border-slate-800/80 bg-white/95 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-950 dark:to-slate-900/60 shadow-xl shadow-slate-200/50 dark:shadow-black/20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Portrait Photo */}
                    <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                      <div className="relative w-full max-w-[300px] aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg shadow-black/10 dark:shadow-black/40">
                        {member.photo ? (
                          <>
                            <Image
                              src={member.photo}
                              alt={`${member.name} - ${member.designation}`}
                              fill
                              className="object-cover object-top transition-transform duration-500 hover:scale-105"
                              sizes="(max-width: 1024px) 300px, 320px"
                              priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                          </>
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/40">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-500/30 flex items-center justify-center mb-4">
                              <span className="text-3xl font-bold tracking-wider text-blue-600 dark:text-blue-400">
                                {member.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </span>
                            </div>
                            <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-medium">
                              {member.department}
                            </span>
                          </div>
                        )}
                      </div>

                      {member.linkedin && member.linkedin.trim() !== '' && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          <LinkedinIcon className="h-4 w-4" />
                          LinkedIn Profile
                        </a>
                      )}
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-8 flex flex-col justify-between">
                      <div>
                        {/* Department Badge & Name */}
                        <div className="mb-4">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                              {member.department}
                            </div>
                            {member.academicBackground && (
                              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20">
                                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                                {member.academicBackground}
                              </div>
                            )}
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                            {member.name}
                          </h3>
                          <p className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                            {member.designation}
                          </p>
                        </div>

                        {/* Professional Introduction */}
                        <div className="mb-6">
                          <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                            Professional Introduction
                          </h4>
                          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                            {member.bio}
                          </p>
                        </div>

                        {/* Key Responsibilities */}
                        <div className="mb-6">
                          <h4 className="text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-3 flex items-center gap-2">
                            <span>Key Responsibilities</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-bold">
                              {member.responsibilities.length} Core Areas
                            </span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {member.responsibilities.map((resp) => {
                              const [title, desc] = resp.includes(':')
                                ? resp.split(/:(.+)/)
                                : [resp, ''];
                              return (
                                <div
                                  key={resp}
                                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/60 rounded-xl p-3 hover:border-blue-500/30 transition-colors"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                                  <div className="leading-snug">
                                    {desc ? (
                                      <>
                                        <span className="font-semibold text-slate-900 dark:text-slate-200">
                                          {title}:
                                        </span>{' '}
                                        <span className="text-slate-600 dark:text-slate-400">
                                          {desc.trim()}
                                        </span>
                                      </>
                                    ) : (
                                      <span>{resp}</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Technical & Professional Skills */}
                        <div>
                          <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2.5">
                            Technical &amp; Professional Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {member.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60 hover:border-blue-500/30 transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-24 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200/60 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Organization"
              title="Our Departments"
              description="Our organizational structure is engineered to foster interdisciplinary collaboration, agile execution, and technical excellence."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <ScrollReveal key={dept} delay={index * 0.05}>
                <Card variant="glass" hover className="text-center p-6 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-3">
                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{dept}</h3>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
