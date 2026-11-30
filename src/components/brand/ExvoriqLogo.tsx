import React from "react";
import { cn } from "@/lib/utils";

export type LogoVariant = "horizontal" | "compact" | "footer" | "mark";
export type LogoTheme = "dark" | "light";

interface ExvoriqLogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  className?: string;
  showTagline?: boolean;
}

export function ExvoriqSymbol({
  className,
  theme = "dark",
}: {
  className?: string;
  theme?: LogoTheme;
}) {
  const primary = theme === "light" ? "#F3F0E9" : "#171716";
  const accent = "#B5A184";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Outer architectural portal frame */}
      <path
        d="M6 6H42V12.5H12.5V21H33V27H12.5V35.5H42V42H6V6Z"
        fill={primary}
      />
      {/* Perspective structural chevron / cantilevered plane */}
      <path
        d="M27.5 14L42 24L27.5 34V27.2L34.2 24L27.5 20.8V14Z"
        fill={accent}
      />
      {/* Corner datum anchor */}
      <rect x="35.5" y="6" width="6.5" height="6.5" fill={accent} />
    </svg>
  );
}

export function ExvoriqLogo({
  variant = "horizontal",
  theme = "dark",
  className,
  showTagline = false,
}: ExvoriqLogoProps) {
  const isLight = theme === "light" || variant === "footer";
  const textColor = isLight ? "text-[#F3F0E9]" : "text-[#171716]";
  const subColor = isLight ? "text-[#B5A184]" : "text-[#8A8983]";
  const symbolTheme: LogoTheme = isLight ? "light" : "dark";

  if (variant === "mark") {
    return <ExvoriqSymbol theme={symbolTheme} className={cn("h-9 w-9", className)} />;
  }

  if (variant === "compact") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <ExvoriqSymbol theme={symbolTheme} className="h-7 w-7" />
        <span
          className={cn(
            "font-tech text-sm font-semibold tracking-[0.26em] uppercase",
            textColor
          )}
        >
          EXVORIQ
        </span>
      </span>
    );
  }

  if (variant === "footer") {
    return (
      <div className={cn("inline-flex flex-col gap-3", className)}>
        <div className="inline-flex items-center gap-3.5">
          <ExvoriqSymbol theme="light" className="h-10 w-10" />
          <div className="flex flex-col">
            <span className="font-tech text-xl font-semibold tracking-[0.3em] text-[#F3F0E9] uppercase leading-none">
              EXVORIQ
            </span>
            <span className="mt-1.5 font-mono text-[10px] tracking-[0.28em] text-[#B5A184] uppercase">
              DESIGN. FABRICATE. EXECUTE.
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <ExvoriqSymbol theme={symbolTheme} className="h-8 w-8" />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-tech text-base sm:text-lg font-semibold tracking-[0.28em] uppercase leading-none",
            textColor
          )}
        >
          EXVORIQ
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 font-mono text-[9px] tracking-[0.24em] uppercase leading-none",
              subColor
            )}
          >
            DESIGN. FABRICATE. EXECUTE.
          </span>
        ) : null}
      </span>
    </span>
  );
}
