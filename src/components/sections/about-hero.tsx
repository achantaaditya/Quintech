'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { GradientBackground } from '@/components/ui/gradient-background';
import { company } from '@/config/company';
import {
  Lightbulb, Shield, Award, Users, Target, Palette, BookOpen,
  Rocket, Eye, Compass, ArrowRight,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Lightbulb, Shield, Award, Users, Target, Palette, BookOpen,
};

export function AboutHero() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">About Us</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                  Driven by Innovation.
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Powered by Intelligence.
                </span>
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed">{company.description}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Story"
              title="Building the Future of Technology"
              description="QUINTECH TECHNOLOGIES was founded with a clear purpose: to build intelligent digital solutions that transform the way businesses operate and people live."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-400 leading-relaxed mb-6">
                Born from a passion for technology and innovation, QUINTECH TECHNOLOGIES brings together talented engineers, designers, and strategists united by a common mission — to solve real-world problems through intelligent technology.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We believe that technology should be accessible, impactful, and designed with purpose. Every solution we build reflects our commitment to quality, innovation, and creating meaningful value for our partners and users.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <Card variant="gradient" className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Eye className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                </div>
                <p className="text-slate-400 leading-relaxed text-lg">{company.vision}</p>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Card variant="gradient" className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Compass className="h-6 w-6 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                </div>
                <ul className="space-y-3">
                  {company.mission.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-400">
                      <ArrowRight className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Core Values"
              title="What Drives Us"
              description="Our values shape everything we do — from how we build technology to how we work with our team and partners."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.coreValues.map((value, index) => {
              const Icon = iconMap[value.icon] || Lightbulb;
              return (
                <ScrollReveal key={value.title} delay={index * 0.05}>
                  <Card variant="glass" hover className="h-full text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-slate-400">{value.description}</p>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Innovation Culture */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Innovation Culture"
              title="Where Ideas Become Reality"
              description="At QUINTECH, innovation isn't a buzzword — it's our daily practice. We foster a culture of continuous learning, experimentation, and creative problem-solving."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Rocket, title: 'Research & Development', desc: 'We invest in R&D to stay at the forefront of emerging technologies and develop breakthrough solutions.' },
              { icon: Users, title: 'Collaborative Teams', desc: 'Cross-functional teams work together to combine diverse perspectives and expertise for better outcomes.' },
              { icon: BookOpen, title: 'Continuous Learning', desc: 'We encourage our team to explore new technologies, share knowledge, and grow both personally and professionally.' },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-7 w-7 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
