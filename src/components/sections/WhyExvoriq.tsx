import React from "react";
import { CheckCircle2, Compass, Layers, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const PILLAR_ICONS = [Compass, CheckCircle2, Layers, ShieldCheck];

export function WhyExvoriq() {
  return (
    <section className="bg-[#F3F0E9] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why EXVORIQ"
              title={
                <>
                  Built with rigor,{" "}
                  <span className="italic text-[#B5A184]">
                    delivered without compromise.
                  </span>
                </>
              }
              description="Our commitment rests on four operational pillars that bridge architectural imagination with disciplined site execution."
            />

            <ScrollReveal className="mt-8 border-t border-[#DCD7CF] pt-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983]">
                Brand Standard
              </span>
              <p className="mt-2 font-serif italic text-xl text-[#171716]">
                {COMPANY_INFO.tagline}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal
            staggerChildren
            stagger={0.09}
            y={24}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCD7CF] border border-[#DCD7CF]"
          >
            {COMPANY_INFO.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article
                  key={pillar.number}
                  data-reveal
                  className="bg-[#FFFFFF] p-8 sm:p-10 flex flex-col justify-between gap-8 transition-colors duration-300 hover:bg-[#F3F0E9]/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.24em] text-[#B5A184]">
                      {pillar.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#171716]/75"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#171716]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.72] text-[#252522]/80">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
