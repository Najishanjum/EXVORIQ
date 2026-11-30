"use client";

import React, { Fragment } from "react";
import { cn } from "@/lib/utils";

interface SplitWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

/**
 * Renders text split into masked inline-block word tokens (`.reveal-word`)
 * so GSAP can reveal each word sequentially without layout shift.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
}: SplitWordsProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span
              className={cn(
                "reveal-word inline-block will-change-transform",
                wordClassName
              )}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
