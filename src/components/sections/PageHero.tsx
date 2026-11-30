"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  metaLeft?: string;
  metaRight?: string;
  theme?: "light" | "dark";
}

export function PageHero({
  eyebrow,
  title,
  description,
  metaLeft = "EXVORIQ STUDIO",
  metaRight = "DESIGN · FABRICATE · EXECUTE",
  theme = "light",
}: PageHeroProps) {
  const isDark = theme === "dark";
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      tl.from(".ph-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        clearProps: "transform,opacity",
      });

      if (window.__exvoriqVeilActive) {
        window.addEventListener("exvoriq-ready", () => tl.play(), {
          once: true,
        });
      } else {
        tl.play();
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className={
        isDark
          ? "bg-[#171716] text-[#F3F0E9] border-b border-[#F3F0E9]/12"
          : "bg-[#F3F0E9] text-[#171716] border-b border-[#DCD7CF]"
      }
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20">
        <div
          className={`ph-stagger flex flex-wrap items-center justify-between gap-4 border-b pb-5 mb-10 sm:mb-12 ${
            isDark ? "border-[#F3F0E9]/15" : "border-[#DCD7CF]"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#B5A184]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B5A184]">
              {eyebrow}
            </span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
            <span>{metaLeft}</span>
            <span className="mx-3 opacity-40">|</span>
            <span>{metaRight}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="ph-stagger font-serif font-normal text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.04] tracking-[-0.02em]">
              {title}
            </h1>
          </div>
          {description ? (
            <div className="lg:col-span-4 lg:pb-1">
              <p
                className={`ph-stagger text-base leading-[1.72] ${
                  isDark ? "text-[#F3F0E9]/75" : "text-[#252522]/80"
                }`}
              >
                {description}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
