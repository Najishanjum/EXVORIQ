import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Exhibition stall design and fabrication tailored for Technology, Automotive, Healthcare, Corporate, Consumer, Lifestyle, Luxury, and Real Estate brands.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title={
          <>
            Built for brands{" "}
            <span className="italic text-[#B5A184]">across industries.</span>
          </>
        }
        description="Different sectors demand distinct spatial hierarchies, structural engineering, and visitor experiences. We adapt material language and architecture to fit your market."
        metaLeft="08 VERTICALS"
      />

      <div className="divide-y divide-[#DCD7CF]">
        {INDUSTRIES.map((industry, index) => {
          const layoutPattern = index % 3;
          const isDark = index === 1 || index === 5;

          return (
            <section
              key={industry.id}
              id={industry.id}
              className={
                isDark
                  ? "bg-[#171716] text-[#F3F0E9] py-20 sm:py-24"
                  : index % 2 === 0
                  ? "bg-[#F3F0E9] text-[#171716] py-20 sm:py-24"
                  : "bg-[#FFFFFF] text-[#171716] py-20 sm:py-24"
              }
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                {layoutPattern === 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-7">
                      <ImageReveal
                        src={industry.image}
                        alt={industry.imageAlt}
                        aspectClassName="aspect-[16/10]"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                      />
                    </div>
                    <div className="lg:col-span-5">
                      <IndustryCopy industry={industry} isDark={isDark} />
                    </div>
                  </div>
                ) : layoutPattern === 1 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-6 order-2 lg:order-1">
                      <IndustryCopy industry={industry} isDark={isDark} />
                    </div>
                    <div className="lg:col-span-6 order-1 lg:order-2">
                      <ImageReveal
                        src={industry.image}
                        alt={industry.imageAlt}
                        aspectClassName="aspect-[4/3]"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-10">
                    <ScrollReveal
                      staggerChildren
                      stagger={0.1}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
                    >
                      <div data-reveal className="lg:col-span-7">
                        <span className="font-mono text-xs tracking-[0.26em] text-[#B5A184]">
                          {industry.number} — SECTOR
                        </span>
                        <h2 className="mt-3 font-serif text-3xl sm:text-5xl leading-tight">
                          {industry.title}
                        </h2>
                      </div>
                      <div data-reveal className="lg:col-span-5">
                        <p
                          className={`text-base leading-[1.72] ${
                            isDark ? "text-[#F3F0E9]/80" : "text-[#252522]/85"
                          }`}
                        >
                          {industry.shortDescription}
                        </p>
                      </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                      <div className="lg:col-span-7">
                        <ImageReveal
                          src={industry.image}
                          alt={industry.imageAlt}
                          aspectClassName="aspect-[16/10]"
                          sizes="(max-width: 1024px) 100vw, 58vw"
                        />
                      </div>
                      <ScrollReveal
                        staggerChildren
                        stagger={0.1}
                        className="lg:col-span-5 flex flex-col justify-between gap-8 pt-2"
                      >
                        <div data-reveal>
                          <IndustrySpecs industry={industry} isDark={isDark} />
                        </div>
                        <div data-reveal>
                          <Button
                            href="/contact"
                            variant={isDark ? "dark" : "primary"}
                            size="md"
                          >
                            Plan a {industry.title} Stand
                          </Button>
                        </div>
                      </ScrollReveal>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        eyebrow="Sector Consultation"
        headline={
          <>
            Exhibiting in a specialized sector?{" "}
            <span className="italic text-[#B5A184]">
              Let&apos;s tailor your pavilion.
            </span>
          </>
        }
        ctaLabel="Start Your Project"
      />
    </>
  );
}

function IndustryCopy({
  industry,
  isDark,
}: {
  industry: (typeof INDUSTRIES)[number];
  isDark: boolean;
}) {
  return (
    <ScrollReveal staggerChildren stagger={0.09}>
      <span
        data-reveal
        className="block font-mono text-xs tracking-[0.26em] text-[#B5A184]"
      >
        {industry.number} — SECTOR
      </span>
      <h2
        data-reveal
        className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight"
      >
        {industry.title}
      </h2>
      <p
        data-reveal
        className={`mt-4 text-base leading-[1.75] ${
          isDark ? "text-[#F3F0E9]/80" : "text-[#252522]/85"
        }`}
      >
        {industry.shortDescription}
      </p>

      <div data-reveal className="mt-7">
        <IndustrySpecs industry={industry} isDark={isDark} />
      </div>

      <div data-reveal className="mt-8">
        <Button
          href="/contact"
          variant={isDark ? "dark" : "primary"}
          size="md"
        >
          Discuss a {industry.title} Project
        </Button>
      </div>
    </ScrollReveal>
  );
}

function IndustrySpecs({
  industry,
  isDark,
}: {
  industry: (typeof INDUSTRIES)[number];
  isDark: boolean;
}) {
  const borderColor = isDark ? "border-[#F3F0E9]/15" : "border-[#DCD7CF]";
  const bodyColor = isDark ? "text-[#F3F0E9]/80" : "text-[#252522]/85";

  return (
    <div className={`space-y-6 border-t ${borderColor} pt-6`}>
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983] mb-3">
          Exhibition Requirements
        </h3>
        <ul className="space-y-2">
          {industry.requirements.map((req) => (
            <li key={req} className={`flex items-start gap-2.5 text-sm ${bodyColor}`}>
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B5A184]"
                aria-hidden="true"
              />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983] mb-2">
          EXVORIQ Design Approach
        </h3>
        <p className={`text-sm leading-[1.7] ${bodyColor}`}>
          {industry.designApproach}
        </p>
      </div>
    </div>
  );
}
