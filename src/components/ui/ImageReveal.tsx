"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  parallax?: boolean;
}

export function ImageReveal({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px",
  priority = false,
  caption,
  parallax = false,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(container, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
      gsap.set(media, { scale: 1, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container,
        { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.7 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        media,
        { scale: 1.08 },
        {
          scale: parallax ? 1.04 : 1,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          media,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <figure className={cn("group relative", className)}>
      <div
        ref={containerRef}
        className={cn(
          "relative w-full overflow-hidden bg-[#252522]",
          aspectClassName
        )}
      >
        <div ref={mediaRef} className="relative h-full w-full will-change-transform">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn(
              "object-cover transition-transform duration-700 ease-out",
              imageClassName
            )}
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8983]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
