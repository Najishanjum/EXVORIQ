"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { ExvoriqLogo } from "@/components/brand/ExvoriqLogo";
import { COMPANY_INFO } from "@/data/company";
import { cn, formatPhoneHref } from "@/lib/utils";

export interface NavLinkItem {
  label: string;
  href: string;
  number: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  pathname: string;
}

export function MobileMenu({ open, onClose, links, pathname }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className={cn(
        "fixed inset-0 z-50 lg:hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open
          ? "pointer-events-auto opacity-100 visible"
          : "pointer-events-none opacity-0 invisible"
      )}
    >
      <div
        className="absolute inset-0 bg-[#171716]/98 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        className={cn(
          "relative flex h-full flex-col justify-between px-6 py-6 text-[#F3F0E9] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-y-0" : "-translate-y-4"
        )}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#F3F0E9]/15 pb-5">
          <Link href="/" onClick={onClose} aria-label="EXVORIQ Home">
            <ExvoriqLogo variant="compact" theme="light" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F3F0E9]/20 text-[#F3F0E9] transition-colors hover:border-[#B5A184] hover:text-[#B5A184]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile primary navigation" className="my-auto py-8">
          <ul className="flex flex-col divide-y divide-[#F3F0E9]/10">
            {links.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li
                  key={item.href}
                  style={{
                    transitionDelay: open ? `${80 + idx * 45}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-all duration-500",
                    open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  )}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#B5A184]">
                        {item.number}
                      </span>
                      <span
                        className={cn(
                          "font-serif text-3xl sm:text-4xl transition-colors",
                          isActive
                            ? "text-[#B5A184] italic"
                            : "text-[#F3F0E9] group-hover:text-[#B5A184]"
                        )}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#8A8983] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#B5A184]"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-between bg-[#B5A184] px-6 py-4 font-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#171716] transition-colors hover:bg-[#F3F0E9]"
            >
              <span>Contact Us — Start a Project</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </nav>

        {/* Direct contact details */}
        <div className="border-t border-[#F3F0E9]/15 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <a
            href={formatPhoneHref(COMPANY_INFO.phone)}
            className="inline-flex items-center gap-2.5 text-[#F3F0E9]/85 hover:text-[#B5A184] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#B5A184]" strokeWidth={1.5} />
            <span className="font-mono text-xs tracking-wider">
              {COMPANY_INFO.phone}
            </span>
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="inline-flex items-center gap-2.5 text-[#F3F0E9]/85 hover:text-[#B5A184] transition-colors truncate"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#B5A184]" strokeWidth={1.5} />
            <span className="font-mono text-xs truncate">
              {COMPANY_INFO.email}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
