import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";
import { DETAILED_SERVICES } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end exhibition solutions from EXVORIQ: concept and 3D design, custom fabrication, logistics, installation, on-site management, storage, and post-show support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Capabilities"
        title={
          <>
            End-to-end exhibition solutions,{" "}
            <span className="italic text-[#B5A184]">built around you.</span>
          </>
        }
        description="From concept to completion, we handle every detail to create impactful exhibition experiences that connect your brand with the right audience."
        metaLeft="06 DISCIPLINES"
      />

      {/* Visual Connected Workflow */}
      <section className="bg-[#171716] text-[#F3F0E9] border-b border-[#F3F0E9]/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B5A184]">
              Integrated Delivery Workflow
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
              Design → Fabrication → Logistics → Installation → Delivery
            </span>
          </div>

          <ScrollReveal
            staggerChildren
            stagger={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {COMPANY_INFO.processSteps.map((step, index) => (
              <div
                key={step.step}
                data-reveal
                className="relative flex flex-col justify-between border border-[#F3F0E9]/15 bg-[#252522]/60 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-[#B5A184]">
                    {step.step}
                  </span>
                  {index < COMPANY_INFO.processSteps.length - 1 ? (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#8A8983] hidden lg:block"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <div>
                  <h2 className="font-serif text-xl text-[#F3F0E9]">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#F3F0E9]/68">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 6 Detailed Service Sections */}
      <div className="divide-y divide-[#DCD7CF]">
        {DETAILED_SERVICES.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-20 sm:py-24 ${
                isEven ? "bg-[#FFFFFF]" : "bg-[#F3F0E9]"
              }`}
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ImageReveal
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>

                  {/* Content */}
                  <ScrollReveal
                    staggerChildren
                    stagger={0.09}
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div data-reveal className="inline-flex items-center gap-3 mb-4">
                      <span className="font-mono text-xs tracking-[0.26em] text-[#B5A184]">
                        {service.number}
                      </span>
                      <span className="h-[1px] w-8 bg-[#DCD7CF]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                        Service Discipline
                      </span>
                    </div>

                    <h2
                      data-reveal
                      className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#171716] leading-tight"
                    >
                      {service.title}
                    </h2>

                    <p
                      data-reveal
                      className="mt-2 font-serif italic text-lg text-[#B5A184]"
                    >
                      {service.tagline}
                    </p>

                    <p
                      data-reveal
                      className="mt-5 text-base leading-[1.75] text-[#252522]/85"
                    >
                      {service.description}
                    </p>

                    <div
                      data-reveal
                      className="mt-7 border-t border-[#DCD7CF] pt-6"
                    >
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983] mb-4">
                        Key Deliverables
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#171716]/85"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B5A184]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div data-reveal className="mt-8">
                      <Button href="/contact" variant="primary" size="md">
                        Request {service.title}
                      </Button>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        eyebrow="Turnkey Execution"
        headline={
          <>
            Need a single partner for{" "}
            <span className="italic text-[#B5A184]">your entire show?</span>
          </>
        }
        ctaLabel="Start Your Project"
        secondaryLabel="View Concept Work"
        secondaryHref="/work"
      />
    </>
  );
}
