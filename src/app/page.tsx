import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { HeroSection } from '@/components/sections/hero';
import { ExpertiseSection } from '@/components/sections/expertise';
import { FeaturedProjectsSection } from '@/components/sections/featured-projects';
import { WhyChooseUsSection } from '@/components/sections/why-choose-us';
import { LeadershipPreview } from '@/components/sections/leadership-preview';
import { CTASection } from '@/components/sections/cta-section';
import { CompanyIntro } from '@/components/sections/company-intro';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntro />
      <ExpertiseSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <LeadershipPreview />
      <CTASection />
    </>
  );
}
