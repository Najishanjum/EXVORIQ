"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
  /**
   * When true, animates every direct child or `[data-reveal]` element sequentially.
   * When false, animates the wrapper block itself.
   */
  staggerChildren?: boolean;
}

export function ScrollReveal({
  children,
  className,
  stagger = 0.09,
  y = 24,
  duration = 0.78,
  delay = 0,
  start = "top 86%",
  staggerChildren = false,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      let targets: gsap.TweenTarget = el;

      if (staggerChildren) {
        const explicit = el.querySelectorAll("[data-reveal]");
        targets =
          explicit.length > 0
            ? Array.from(explicit)
            : Array.from(el.children);
      }

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger: staggerChildren ? stagger : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [delay, duration, stagger, staggerChildren, start, y]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
