import React from "react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  eyebrow?: string;
  headline?: React.ReactNode;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  theme?: "light" | "dark";
}

export function CTASection({
  eyebrow = "Initiate a Brief",
  headline = (
    <>
      Have a space to build?{" "}
      <span className="italic text-[#B5A184]">Let&apos;s make it remarkable.</span>
    </>
  ),
  description = "Tell us what you're planning. We'll help transform your vision into a space worth experiencing.",
  ctaLabel = "Start Your Project",
  ctaHref = "/contact",
  secondaryLabel,
  secondaryHref,
  theme = "dark",
}: CTASectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-t",
        isDark
          ? "bg-[#171716] text-[#F3F0E9] border-[#F3F0E9]/10"
          : "bg-[#F3F0E9] text-[#171716] border-[#DCD7CF]"
      )}
    >
      {/* Subtle architectural grid datum lines */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 hidden lg:block",
          isDark ? "bg-[#F3F0E9]/[0.06]" : "bg-[#DCD7CF]/60"
        )}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
        <ScrollReveal
          staggerChildren
          stagger={0.11}
          y={24}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        >
          <div className="lg:col-span-8" data-reveal>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-[#B5A184]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B5A184]">
                {eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06]">
              {headline}
            </h2>
          </div>

          <div
            data-reveal
            className="lg:col-span-4 flex flex-col items-start gap-7 lg:pl-6"
          >
            <p
              className={cn(
                "text-base leading-[1.7]",
                isDark ? "text-[#F3F0E9]/75" : "text-[#252522]/80"
              )}
            >
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                href={ctaHref}
                variant={isDark ? "dark" : "primary"}
                size="lg"
              >
                {ctaLabel}
              </Button>
              {secondaryLabel && secondaryHref ? (
                <Button
                  href={secondaryHref}
                  variant={isDark ? "outlineLight" : "secondary"}
                  size="lg"
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
