"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const imageInner = imageInnerRef.current;
    if (!section || !imageWrap || !imageInner) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      // Step 1: Annotation bar + eyebrow appear first
      tl.from(".hero-top-meta", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      })
        // Step 2: Headline words reveal one by one from architectural mask
        .from(
          ".hero-headline .reveal-word",
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.72,
            stagger: 0.075,
          },
          "-=0.3"
        )
        // Step 3: Supporting copy words stream smoothly one by one
        .from(
          ".hero-copy .reveal-word",
          {
            yPercent: 95,
            opacity: 0,
            duration: 0.55,
            stagger: 0.022,
          },
          "-=0.35"
        )
        // Step 4: Action buttons appear sequentially
        .from(
          ".hero-cta-item",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.3"
        )
        // Step 5: Bottom architectural metadata fades in one by one
        .from(
          ".hero-foot-item",
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
          },
          "-=0.35"
        )
        // Step 6: Architectural pavilion image reveal
        .fromTo(
          imageWrap,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.6 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
          },
          0.18
        )
        .fromTo(
          imageInner,
          { scale: 1.09 },
          { scale: 1.02, duration: 1.2 },
          0.18
        );

      const startAnimation = () => {
        tl.play();
      };

      // Synchronize with first-visit entrance veil so user sees words appear live
      if (window.__exvoriqVeilActive) {
        window.addEventListener("exvoriq-ready", startAnimation, {
          once: true,
        });
      } else {
        startAnimation();
      }

      gsap.to(imageInner, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3F0E9] border-b border-[#DCD7CF]"
    >
      {/* Subtle architectural datum hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-[1440px] absolute inset-0 border-x border-[#DCD7CF]/40"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
        {/* Top annotation bar */}
        <div className="hero-top-meta flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD7CF] pb-5 mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#B5A184]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#252522]">
              EXVORIQ Studio — Design · Fabricate · Execute
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8983]">
            <span>Spatial Architecture</span>
            <span className="hidden sm:inline text-[#DCD7CF]">|</span>
            <span className="hidden sm:inline">
              Bespoke Exhibition Environments
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between">
            <div>
              <p className="hero-top-meta font-mono text-[11px] uppercase tracking-[0.26em] text-[#8A8983] mb-5">
                Architectural Exhibition Practice
              </p>

              <h1 className="hero-headline font-serif font-normal text-[2.65rem] sm:text-6xl lg:text-[4.15rem] xl:text-[4.6rem] leading-[1.04] tracking-[-0.025em] text-[#171716]">
                <SplitWords text="We build spaces" />
                <br />
                <SplitWords text="that make brands" />
                <br />
                <SplitWords
                  text="stand apart."
                  wordClassName="italic text-[#B5A184]"
                />
              </h1>

              <p className="hero-copy mt-7 text-base sm:text-[17px] leading-[1.72] text-[#252522]/80 max-w-lg">
                <SplitWords text="From concept to construction, we create exhibition spaces that attract attention, communicate your brand, and leave lasting impressions." />
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <div className="hero-cta-item">
                  <Button href="/work" variant="primary" size="lg">
                    Explore Our Work
                  </Button>
                </div>
                <div className="hero-cta-item">
                  <Button href="/contact" variant="secondary" size="lg">
                    Discuss Your Project
                  </Button>
                </div>
              </div>
            </div>

            {/* Architectural metadata footer on left column */}
            <div className="mt-12 pt-6 border-t border-[#DCD7CF] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="hero-foot-item">
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                  Discipline
                </span>
                <span className="mt-1 block font-tech text-xs uppercase tracking-[0.14em] text-[#171716]">
                  Turnkey Pavilions
                </span>
              </div>
              <div className="hero-foot-item">
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                  Standard
                </span>
                <span className="mt-1 block font-tech text-xs uppercase tracking-[0.14em] text-[#171716]">
                  Millimeter Craft
                </span>
              </div>
              <div className="hero-foot-item col-span-2 sm:col-span-1 flex items-end sm:justify-end">
                <a
                  href="#capabilities"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#252522] hover:text-[#B5A184] transition-colors"
                >
                  <span>Scroll</span>
                  <ArrowDown
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Architectural Showcase Image */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="relative">
              <div className="hero-top-meta mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8983]">
                <span>ELEV. 01 — BESPOKE PAVILION ARCHITECTURE</span>
                <span>SCALE · CUSTOM BUILT</span>
              </div>

              <div
                ref={imageWrapRef}
                className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-[#252522] border border-[#DCD7CF]"
              >
                <div
                  ref={imageInnerRef}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src="/images/hero/hero-pavilion.jpg"
                    alt="Bespoke architectural exhibition pavilion crafted in warm oak, honed travertine, and blackened steel"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>

                {/* Subtle editorial overlay tag */}
                <div className="hero-foot-item absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto bg-[#171716]/88 backdrop-blur-sm border border-[#F3F0E9]/15 px-4 py-3 text-[#F3F0E9]">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#B5A184]">
                    Design · Fabrication · Execution
                  </span>
                  <span className="mt-1 block font-serif text-sm sm:text-base text-[#F3F0E9]">
                    Architectural exhibition environments built under one roof.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
