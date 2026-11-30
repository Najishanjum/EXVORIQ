import React from "react";
import { Compass, Layers, Ruler, Wrench } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ICONS = {
  design: Compass,
  fabrication: Ruler,
  production: Layers,
  execution: Wrench,
} as const;

export function CapabilityStrip() {
  return (
    <section
      id="capabilities"
      aria-label="Core Capabilities"
      className="bg-[#FFFFFF] border-b border-[#DCD7CF]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal
          staggerChildren
          stagger={0.09}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCD7CF]"
        >
          {COMPANY_INFO.capabilities.map((cap, index) => {
            const Icon = ICONS[cap.id as keyof typeof ICONS];
            return (
              <div
                key={cap.id}
                data-reveal
                className={`py-8 sm:py-10 ${
                  index === 0
                    ? "sm:pr-8"
                    : index === 3
                    ? "lg:pl-8 sm:pl-8 lg:pr-0"
                    : "sm:px-8"
                } ${index >= 2 ? "sm:border-t lg:border-t-0 border-[#DCD7CF]" : ""}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983]">
                    {cap.code}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[#B5A184]"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl text-[#171716]">
                  {cap.label}
                </h2>
                <p className="mt-2 text-sm leading-[1.6] text-[#8A8983]">
                  {cap.summary}
                </p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
