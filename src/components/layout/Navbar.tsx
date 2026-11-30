"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { ExvoriqLogo } from "@/components/brand/ExvoriqLogo";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { MobileMenu, type NavLinkItem } from "./MobileMenu";
import { cn } from "@/lib/utils";

const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", number: "01" },
  { label: "About", href: "/about", number: "02" },
  { label: "Services", href: "/services", number: "03" },
  { label: "Our Work", href: "/work", number: "04" },
  { label: "Industries", href: "/industries", number: "05" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrolled, progress } = useScrollProgress(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "bg-[#F3F0E9]/95 backdrop-blur-md border-b border-[#DCD7CF] shadow-[0_6px_30px_-18px_rgba(23,23,22,0.18)]"
            : "bg-[#F3F0E9]/85 backdrop-blur-sm border-b border-[#DCD7CF]/60"
        )}
      >
        {/* Subtle reading progress datum line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[1.5px] bg-[#B5A184] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />

        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo on left */}
          <Link
            href="/"
            aria-label="EXVORIQ — Home"
            className="focus-visible:outline-offset-4"
          >
            <ExvoriqLogo variant="horizontal" theme="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "link-underline py-1 font-tech text-xs font-medium uppercase tracking-[0.2em] transition-colors",
                    isActive
                      ? "text-[#171716]"
                      : "text-[#252522]/70 hover:text-[#171716]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className={cn(
                "group hidden sm:inline-flex items-center gap-2.5 border px-5 py-3 font-tech text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300",
                pathname === "/contact"
                  ? "bg-[#B5A184] border-[#B5A184] text-[#171716]"
                  : "bg-[#171716] border-[#171716] text-[#F3F0E9] hover:bg-[#252522] hover:border-[#252522]"
              )}
            >
              <span>Contact Us</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#DCD7CF] bg-[#FFFFFF]/70 text-[#171716] transition-colors hover:border-[#171716]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        pathname={pathname}
      />
    </>
  );
}
