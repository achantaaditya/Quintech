import { HeroSection } from '@/components/sections/hero';
import { CompanyIntro } from '@/components/sections/company-intro';
import { ServicesPreviewSection } from '@/components/sections/services-preview';
import { ExpertiseSection } from '@/components/sections/expertise';
import { SolutionsPreviewSection } from '@/components/sections/solutions-preview';
import { FeaturedProductsSection } from '@/components/sections/featured-products';
import { FeaturedProjectsSection } from '@/components/sections/featured-projects';
import { VisionSection } from '@/components/sections/vision-section';
import { WhyChooseUsSection } from '@/components/sections/why-choose-us';
import { CTASection } from '@/components/sections/cta-section';
import { HomeContactSection } from '@/components/sections/home-contact-section';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About Quintech Technologies */}
      <CompanyIntro />

      {/* 3. Our Services */}
      <ServicesPreviewSection />

      {/* 4. Our Expertise */}
      <ExpertiseSection />

      {/* 5. Our Solutions */}
      <SolutionsPreviewSection />

      {/* 6. Featured Products */}
      <FeaturedProductsSection />

      {/* 7. Featured Projects */}
      <FeaturedProjectsSection />

      {/* 8. Our Vision */}
      <VisionSection />

      {/* 9. Why Choose Quintech */}
      <WhyChooseUsSection />

      {/* 10. Start Your Project CTA */}
      <CTASection />

      {/* 11. Contact Section */}
      <HomeContactSection />
    </>
  );
}
