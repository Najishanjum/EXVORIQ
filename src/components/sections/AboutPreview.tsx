"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal-item", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F3F0E9] border-b border-[#DCD7CF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Architectural Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <ImageReveal
              src="/images/about/studio-atelier.jpg"
              alt="EXVORIQ exhibition design atelier showing timber, brass, and stone material samples alongside architectural scale studies"
              aspectClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 48vw"
              parallax
              caption="MATERIALITY · PROPORTION · SPATIAL DETAIL"
            />
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start">
            <div className="about-reveal-item">
              <SectionHeading
                eyebrow="About EXVORIQ"
                title={
                  <>
                    Ideas take shape.{" "}
                    <span className="italic text-[#B5A184]">
                      Brands take space.
                    </span>
                  </>
                }
              />
            </div>

            <p className="about-reveal-item mt-7 text-base sm:text-lg leading-[1.78] text-[#252522]/85 max-w-xl">
              EXVORIQ brings design, fabrication, production, and execution
              together under one roof. We transform ideas into thoughtfully
              designed exhibition spaces built to attract, engage, and represent
              brands with confidence.
            </p>

            <div className="about-reveal-item mt-9 w-full border-t border-[#DCD7CF] pt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                  Our Vision
                </span>
                <p className="mt-2 text-sm leading-[1.65] text-[#252522]/80">
                  To become a trusted global partner for exhibition design,
                  fabrication, and execution.
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                  Our Promise
                </span>
                <p className="mt-2 text-sm leading-[1.65] text-[#252522]/80">
                  Creativity, quality, precision, and reliable execution—from
                  first concept sketch to opening day handover.
                </p>
              </div>
            </div>

            <div className="about-reveal-item mt-10">
              <Button href="/about" variant="primary" size="lg">
                Inside the Studio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
