"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { HOME_SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

export function ServicesGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-preview-card", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 82%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-[#FFFFFF] border-b border-[#DCD7CF] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Integrated disciplines for{" "}
                <span className="italic text-[#B5A184]">complete builds.</span>
              </>
            }
            description="Every stage of exhibition delivery—design, engineering, fabrication, logistics, and live show-floor management—executed seamlessly."
          />

          <div className="shrink-0">
            <Button href="/services" variant="secondary" size="md">
              All Services
            </Button>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DCD7CF] border border-[#DCD7CF]"
        >
          {HOME_SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="service-preview-card group relative flex flex-col justify-between bg-[#FFFFFF] p-6 sm:p-8 transition-colors duration-300 hover:bg-[#F3F0E9]"
            >
              <div>
                {/* Top Row: Number & Arrow */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#B5A184]">
                    {service.number}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-[#DCD7CF] text-[#171716] transition-all duration-300 group-hover:bg-[#171716] group-hover:border-[#171716] group-hover:text-[#F3F0E9]">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#252522] mb-6">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#171716]/0 transition-colors duration-500 group-hover:bg-[#171716]/12"
                  />
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl leading-snug text-[#171716] transition-colors group-hover:text-[#171716]">
                  {service.title}
                </h3>
              </div>

              {/* Description with subtle hover reveal */}
              <div className="mt-4 pt-4 border-t border-[#DCD7CF]/70">
                <p className="text-sm leading-[1.68] text-[#252522]/75 transition-transform duration-300 group-hover:translate-x-0.5">
                  {service.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
