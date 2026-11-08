'use client';

import { Lightbulb, Target, Layers, Cpu, Users, Award } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';

const reasons = [
  {
    icon: Lightbulb,
    title: 'Innovation-Driven Engineering',
    description: 'We combine creativity with technical expertise to build solutions that push boundaries.',
  },
  {
    icon: Target,
    title: 'Intelligent Problem-Solving',
    description: 'We analyze complex challenges and deliver smart, effective solutions tailored to your needs.',
  },
  {
    icon: Layers,
    title: 'Scalable Solutions',
    description: 'Our architectures are built to grow with your business, from startup to enterprise scale.',
  },
  {
    icon: Cpu,
    title: 'Modern Technology',
    description: 'We leverage the latest frameworks, AI models, and cloud services for cutting-edge results.',
  },
  {
    icon: Users,
    title: 'Passionate Team',
    description: 'Our team is driven by a shared passion for technology and a commitment to excellence.',
  },
  {
    icon: Award,
    title: 'Quality-Focused Development',
    description: 'Every line of code, every design, and every delivery meets our high standards of quality.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why Us"
            title="Why Choose QUINTECH?"
            description="We combine innovation, expertise, and passion to deliver technology solutions that make a real difference."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} delay={index * 0.08}>
              <div className="group flex gap-4 p-6 rounded-2xl hover:bg-slate-900/50 transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center group-hover:border-blue-500/40 transition-colors">
                  <reason.icon className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1.5">{reason.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
