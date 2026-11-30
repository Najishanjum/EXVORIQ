import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CapabilityStrip } from "@/components/sections/CapabilityStrip";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyExvoriq } from "@/components/sections/WhyExvoriq";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "EXVORIQ — Exhibition Stall Design, Fabrication & Execution",
  description:
    "From concept to construction, EXVORIQ creates architectural exhibition spaces that attract attention, communicate your brand, and leave lasting impressions.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <AboutPreview />
      <ServicesGrid />
      <PortfolioShowcase />
      <ProcessTimeline />
      <IndustriesSection />
      <WhyExvoriq />
      <CTASection />
    </>
  );
}
