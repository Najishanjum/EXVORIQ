"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".sh-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.78,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    }, headingRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={headingRef}
      className={cn(
        "flex flex-col",
        align === "center"
          ? "items-center text-center mx-auto max-w-3xl"
          : "items-start",
        className
      )}
    >
      <div
        className={cn(
          "sh-reveal inline-flex items-center gap-3 mb-5",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-[1px] w-7 bg-[#B5A184]" aria-hidden="true" />
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.26em]",
            isDark ? "text-[#B5A184]" : "text-[#8A8983]"
          )}
        >
          {eyebrow}
        </span>
      </div>

      <Tag
        className={cn(
          "sh-reveal font-serif font-normal tracking-[-0.02em] leading-[1.06]",
          Tag === "h1"
            ? "text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            : "text-3xl sm:text-4xl lg:text-[3.25rem]",
          isDark ? "text-[#F3F0E9]" : "text-[#171716]"
        )}
      >
        {title}
      </Tag>

      {description ? (
        <p
          className={cn(
            "sh-reveal mt-5 text-base sm:text-[17px] leading-[1.7] max-w-2xl",
            isDark ? "text-[#F3F0E9]/75" : "text-[#252522]/80"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
