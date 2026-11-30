import type { Metadata } from "next";
import { Mail, Phone, Clock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { COMPANY_INFO } from "@/data/company";
import { formatPhoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start an exhibition stall design, fabrication, or turnkey event production project with EXVORIQ. Contact us by phone, email, or project brief.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a Conversation"
        title={
          <>
            Let&apos;s create{" "}
            <span className="italic text-[#B5A184]">something remarkable.</span>
          </>
        }
        description="Have an exhibition, booth, fabrication, or event project in mind? Tell us about it."
        metaLeft="PROJECT INQUIRIES"
      />

      <section className="bg-[#F3F0E9] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Contact Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <ScrollReveal staggerChildren stagger={0.1} className="space-y-6">
                <div
                  data-reveal
                  className="bg-[#171716] text-[#F3F0E9] p-8 border border-[#171716]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#B5A184]">
                    Direct Channels
                  </span>
                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl">
                    Speak with EXVORIQ
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-[#F3F0E9]/72">
                    Prefer to discuss floor plans, structural feasibility, or
                    upcoming show dates directly? Reach us by phone or email.
                  </p>

                  <div className="mt-8 space-y-6 border-t border-[#F3F0E9]/15 pt-6">
                    <a
                      href={formatPhoneHref(COMPANY_INFO.phone)}
                      className="group flex items-start gap-4 text-[#F3F0E9] hover:text-[#B5A184] transition-colors"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F3F0E9]/20 group-hover:border-[#B5A184]">
                        <Phone
                          className="h-4 w-4 text-[#B5A184]"
                          strokeWidth={1.5}
                        />
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                          Phone
                        </span>
                        <span className="mt-1 block font-tech text-lg tracking-wide">
                          {COMPANY_INFO.phone}
                        </span>
                      </div>
                    </a>

                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="group flex items-start gap-4 text-[#F3F0E9] hover:text-[#B5A184] transition-colors"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F3F0E9]/20 group-hover:border-[#B5A184]">
                        <Mail
                          className="h-4 w-4 text-[#B5A184]"
                          strokeWidth={1.5}
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983]">
                          Email
                        </span>
                        <span className="mt-1 block text-sm break-all">
                          {COMPANY_INFO.email}
                        </span>
                      </div>
                    </a>
                  </div>
                </div>

                <div
                  data-reveal
                  className="bg-[#FFFFFF] border border-[#DCD7CF] p-7 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#B5A184] mt-1"
                      strokeWidth={1.5}
                    />
                    <div>
                      <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[#171716]">
                        What Helps Us Respond Faster
                      </h3>
                      <p className="mt-1.5 text-xs leading-[1.7] text-[#252522]/80">
                        Sharing your exhibition name, approximate footprint
                        dimensions, open aisle sides, and target opening date
                        allows our design and fabrication leads to prepare an
                        informed initial response.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#DCD7CF] pt-5">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#B5A184] mt-1"
                      strokeWidth={1.5}
                    />
                    <div>
                      <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[#171716]">
                        Confidential Briefs
                      </h3>
                      <p className="mt-1.5 text-xs leading-[1.7] text-[#252522]/80">
                        Floor plans, launch timelines, and budget parameters
                        shared with EXVORIQ are treated with strict commercial
                        discretion.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </aside>

            {/* Right Interactive Brief Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
