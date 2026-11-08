'use client';

import { Brain, Code, Globe, Smartphone, Eye, Sparkles, Cloud, Zap } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { expertise } from '@/config/company';

const iconMap: Record<string, React.ElementType> = {
  Brain, Code, Globe, Smartphone, Eye, Sparkles, Cloud, Zap,
};

export function ExpertiseSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Our Expertise"
            title="Technologies We Master"
            description="From artificial intelligence to cloud computing, we leverage cutting-edge technologies to build intelligent solutions."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => {
            const Icon = iconMap[item.icon] || Brain;
            return (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <Card variant="glass" hover className="h-full group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                    <Icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
