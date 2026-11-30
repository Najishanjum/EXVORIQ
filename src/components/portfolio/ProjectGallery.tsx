"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

interface ProjectGalleryProps {
  items: GalleryItem[];
  title: string;
}

export function ProjectGallery({ items, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#252522] border border-[#DCD7CF]">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 720px"
          className="object-cover"
        />

        {items.length > 1 ? (
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${title} view`}
              className="inline-flex h-9 w-9 items-center justify-center bg-[#171716]/85 text-[#F3F0E9] border border-[#F3F0E9]/20 hover:bg-[#B5A184] hover:text-[#171716] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${title} view`}
              className="inline-flex h-9 w-9 items-center justify-center bg-[#171716]/85 text-[#F3F0E9] border border-[#F3F0E9]/20 hover:bg-[#B5A184] hover:text-[#171716] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs leading-relaxed text-[#252522]/80">
          {current.caption}
        </p>
        {items.length > 1 ? (
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
            View {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        ) : null}
      </div>

      {items.length > 1 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-1">
          {items.map((item, idx) => (
            <button
              key={item.src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select view ${idx + 1} of ${title}`}
              className={cn(
                "relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer",
                idx === activeIndex
                  ? "border-[#171716] ring-1 ring-[#171716]"
                  : "border-[#DCD7CF] opacity-65 hover:opacity-100"
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
