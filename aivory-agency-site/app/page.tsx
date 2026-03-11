import { AddonsSection } from "@/components/sections/addons";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero";
import { PricingSection } from "@/components/sections/pricing";
import { PortfolioPreviewSection } from "@/components/sections/portfolio-preview";
import { ProcessSection } from "@/components/sections/process";
import { ServicesSection } from "@/components/sections/services";
import { WhyChooseSection } from "@/components/sections/why-choose";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ProcessSection />
      <PortfolioPreviewSection />
      <PricingSection />
      <AddonsSection />
      <FinalCtaSection />
    </>
  );
}
