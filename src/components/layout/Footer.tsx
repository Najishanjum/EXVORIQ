"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { ExvoriqLogo } from "@/components/brand/ExvoriqLogo";
import { COMPANY_INFO } from "@/data/company";
import { HOME_SERVICES } from "@/data/services";
import { formatPhoneHref } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171716] text-[#F3F0E9] border-t border-[#F3F0E9]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        {/* Top editorial band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F3F0E9]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" aria-label="EXVORIQ Home">
                <ExvoriqLogo variant="footer" />
              </Link>
              <p className="mt-6 text-sm leading-[1.75] text-[#F3F0E9]/72 max-w-sm">
                {COMPANY_INFO.description}
              </p>
            </div>

            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B5A184]">
                Our Promise
              </span>
              <p className="mt-1.5 font-serif italic text-lg text-[#F3F0E9]/90">
                {COMPANY_INFO.promise}
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B5A184] mb-5">
              Navigation
            </h2>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#F3F0E9]/75 hover:text-[#F3F0E9] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 text-[#B5A184]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B5A184] mb-5">
              Capabilities
            </h2>
            <ul className="space-y-3">
              {HOME_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#F3F0E9]/75 hover:text-[#B5A184] transition-colors leading-snug block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B5A184] mb-5">
                Direct Inquiry
              </h2>
              <div className="space-y-4">
                <a
                  href={formatPhoneHref(COMPANY_INFO.phone)}
                  className="group flex items-start gap-3 text-[#F3F0E9]/85 hover:text-[#B5A184] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 mt-1 shrink-0 text-[#B5A184]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
                      Phone
                    </span>
                    <span className="font-tech text-base tracking-wide">
                      {COMPANY_INFO.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-start gap-3 text-[#F3F0E9]/85 hover:text-[#B5A184] transition-colors"
                >
                  <Mail
                    className="h-4 w-4 mt-1 shrink-0 text-[#B5A184]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
                      Email
                    </span>
                    <span className="text-sm break-all">
                      {COMPANY_INFO.email}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-between border border-[#F3F0E9]/20 px-5 py-3.5 font-tech text-xs uppercase tracking-[0.2em] text-[#F3F0E9] transition-all hover:border-[#B5A184] hover:text-[#B5A184]"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8A8983]">
            <span>© {currentYear} EXVORIQ. All rights reserved.</span>
            <span className="hidden sm:inline text-[#F3F0E9]/20">|</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
              {COMPANY_INFO.tagline}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F3F0E9]/70 hover:text-[#B5A184] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F3F0E9]/20 transition-all duration-300 group-hover:border-[#B5A184] group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
