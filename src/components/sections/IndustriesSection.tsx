import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_INDUSTRIES } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function IndustriesSection() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#DCD7CF] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Sector Expertise"
            title={
              <>
                Tailored environments across{" "}
                <span className="italic text-[#B5A184]">eight industries.</span>
              </>
            }
            description="Every sector carries distinct audience expectations, technical codes, and spatial rhythms. We architect booths built specifically for your market."
          />

          <div className="shrink-0">
            <Button href="/industries" variant="secondary" size="md">
              Explore Industries
            </Button>
          </div>
        </div>

        <ScrollReveal
          staggerChildren
          stagger={0.07}
          y={26}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {HOME_INDUSTRIES.map((industry, index) => (
            <Link
              key={industry.id}
              href="/industries"
              data-reveal
              className="group relative overflow-hidden bg-[#252522] aspect-[4/5] flex flex-col justify-end p-6 border border-[#DCD7CF]"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171716]/90 via-[#171716]/35 to-[#171716]/10 transition-opacity duration-300 group-hover:via-[#171716]/45"
              />

              <div className="relative z-10 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B5A184]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#F3F0E9]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B5A184]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F3F0E9] leading-tight">
                  {industry.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F3F0E9]/75">
                  {industry.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
