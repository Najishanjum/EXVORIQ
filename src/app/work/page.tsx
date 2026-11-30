import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkShowcaseClient } from "@/components/portfolio/WorkShowcaseClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore EXVORIQ conceptual exhibition visualizations across custom structures, gallery booths, brand experiences, and corporate pavilions.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Concept Studies"
        title={
          <>
            Spatial concepts engineered for{" "}
            <span className="italic text-[#B5A184]">presence.</span>
          </>
        }
        description="Browse our architectural pavilion concepts across island structures, gallery showcases, and enterprise exhibition forums."
        metaLeft="CONCEPTUAL VISUALIZATIONS"
      />
      <WorkShowcaseClient />
      <CTASection
        eyebrow="Custom Commission"
        headline={
          <>
            Ready to develop a custom concept{" "}
            <span className="italic text-[#B5A184]">for your footprint?</span>
          </>
        }
        ctaLabel="Brief Your Pavilion"
      />
    </>
  );
}
