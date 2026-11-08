import { Metadata } from 'next';
import { company, leadership, expertise } from '@/config/company';
import { AboutHero } from '@/components/sections/about-hero';
import { CTASection } from '@/components/sections/cta-section';
import { LeadershipPreview } from '@/components/sections/leadership-preview';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${company.name} - ${company.description}`,
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <LeadershipPreview />
      <CTASection />
    </>
  );
}
