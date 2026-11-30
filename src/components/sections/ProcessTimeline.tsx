"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.from(".process-step-card", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#171716] text-[#F3F0E9] border-b border-[#F3F0E9]/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 sm:mb-20">
          <SectionHeading
            theme="dark"
            eyebrow="Execution Methodology"
            title={
              <>
                Five disciplined stages from{" "}
                <span className="italic text-[#B5A184]">
                  concept to handover.
                </span>
              </>
            }
            description="A transparent, engineering-led workflow built to safeguard design intent, fabrication quality, and show-floor deadlines."
          />
        </div>

        {/* Horizontal Progress Rail (Desktop) */}
        <div className="relative hidden lg:block mb-10">
          <div className="h-[1px] w-full bg-[#F3F0E9]/15" />
          <div
            ref={lineRef}
            className="absolute top-0 left-0 h-[1px] w-full bg-[#B5A184]"
          />
        </div>

        {/* 5-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {COMPANY_INFO.processSteps.map((item) => (
            <article
              key={item.step}
              className="process-step-card relative border-l lg:border-l-0 lg:border-t border-[#F3F0E9]/15 pl-6 lg:pl-0 pt-1 lg:pt-7"
            >
              {/* Node marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1 lg:left-0 lg:-top-[5px] h-2.5 w-2.5 bg-[#B5A184]"
              />

              <div className="flex items-baseline justify-between mb-4">
                <span className="font-mono text-xs tracking-[0.26em] text-[#B5A184]">
                  {item.step}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
                  Stage
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-[1.65rem] text-[#F3F0E9]">
                {item.title}
              </h3>

              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B5A184]/90">
                {item.subtitle}
              </p>

              <p className="mt-4 text-sm leading-[1.7] text-[#F3F0E9]/70">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
