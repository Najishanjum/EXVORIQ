"use client";

import React, { useEffect, useState } from "react";
import { ExvoriqSymbol } from "@/components/brand/ExvoriqLogo";

declare global {
  interface Window {
    __exvoriqVeilActive?: boolean;
  }
}

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Only show entrance veil once per browser session so route navigation stays crisp
    const alreadyShown = sessionStorage.getItem("exvoriq_intro_shown");
    if (prefersReduced || alreadyShown) {
      window.__exvoriqVeilActive = false;
      const immediateHide = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(immediateHide);
    }

    sessionStorage.setItem("exvoriq_intro_shown", "1");
    window.__exvoriqVeilActive = true;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      window.__exvoriqVeilActive = false;
      window.dispatchEvent(new CustomEvent("exvoriq-ready"));
    }, 420);

    const hideTimer = window.setTimeout(() => setVisible(false), 860);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#171716] text-[#F3F0E9] transition-opacity duration-450 ease-out pointer-events-none ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <ExvoriqSymbol theme="light" className="h-12 w-12 animate-pulse" />
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-tech text-base font-semibold tracking-[0.38em] uppercase text-[#F3F0E9]">
            EXVORIQ
          </span>
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#B5A184]">
            DESIGN · FABRICATE · EXECUTE
          </span>
        </div>
      </div>
    </div>
  );
}
