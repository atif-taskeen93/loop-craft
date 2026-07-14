import { HeroLanding } from "@/components/ui/hero-landing-page";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { ServicesOverview } from "@/components/sections/services-overview";
import { IndustriesSection } from "@/components/sections/industries-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProcessSection } from "@/components/sections/process-section";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <HeroLanding />
      <LogoCloud />
      <ServicesOverview />
      <IndustriesSection />
      <WhyChooseUs />
      <ProcessSection />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
