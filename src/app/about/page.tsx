import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "EXVORIQ is an exhibition design and fabrication company transforming concepts into impactful brand spaces through creativity, precision, and reliable delivery.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EXVORIQ"
        title={
          <>
            We design. We fabricate.{" "}
            <span className="italic text-[#B5A184]">
              We bring ideas to life.
            </span>
          </>
        }
        description="EXVORIQ is an architectural exhibition design, fabrication, and execution company uniting creative spatial thinking with disciplined build delivery."
        metaLeft="STUDIO & PRACTICE"
      />

      {/* Our Story */}
      <section className="bg-[#FFFFFF] border-b border-[#DCD7CF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Story"
                title={
                  <>
                    Built around a single conviction:{" "}
                    <span className="italic text-[#B5A184]">
                      space shapes perception.
                    </span>
                  </>
                }
              />

              <ScrollReveal
                staggerChildren
                stagger={0.12}
                className="mt-7 space-y-5 text-base leading-[1.78] text-[#252522]/85"
              >
                <p data-reveal>
                  EXVORIQ is an exhibition design and fabrication company
                  focused on creating impactful brand spaces through design,
                  engineering, fabrication, and execution.
                </p>
                <p data-reveal>
                  Rather than splitting creative vision from physical build, we
                  connect spatial designers, structural fabricators, and site
                  execution teams within one cohesive workflow—ensuring every
                  surface, sightline, and lighting detail arrives on the show
                  floor exactly as intended.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ImageReveal
                src="/images/about/studio-atelier.jpg"
                alt="Architectural material board and spatial pavilion study at EXVORIQ"
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                parallax
                caption="ARCHITECTURAL CONCEPTING & MATERIAL CURATION"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Dark Section */}
      <section className="bg-[#171716] text-[#F3F0E9] border-b border-[#F3F0E9]/10 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImageReveal
                src="/images/about/fabrication-craft.jpg"
                alt="Precision exhibition joinery and metal structure fabrication workshop"
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                caption="PRECISION WORKSHOP ENGINEERING & DRY-FIT ASSEMBLY"
              />
            </div>

            <ScrollReveal
              staggerChildren
              stagger={0.14}
              className="lg:col-span-6 order-1 lg:order-2 space-y-12"
            >
              <div data-reveal className="border-b border-[#F3F0E9]/15 pb-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B5A184]">
                  01 — Our Vision
                </span>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl leading-[1.15] text-[#F3F0E9]">
                  {COMPANY_INFO.vision}
                </h2>
              </div>

              <div data-reveal>
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B5A184]">
                  02 — Our Mission
                </span>
                <p className="mt-4 font-serif text-2xl sm:text-3xl leading-[1.28] text-[#F3F0E9]/92">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#F3F0E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Core Values"
              title={
                <>
                  Five principles guiding{" "}
                  <span className="italic text-[#B5A184]">every build.</span>
                </>
              }
              description="Our promise—creativity, quality, precision, and reliable execution—rests on shared discipline across studio and site."
            />
          </div>

          <ScrollReveal
            staggerChildren
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#DCD7CF] border border-[#DCD7CF]"
          >
            {COMPANY_INFO.values.map((value) => (
              <article
                key={value.number}
                data-reveal
                className="bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between gap-10"
              >
                <span className="font-mono text-xs tracking-[0.24em] text-[#B5A184]">
                  {value.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-[#171716]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#252522]/80">
                    {value.description}
                  </p>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Work With Us"
        headline={
          <>
            Planning an upcoming exhibition?{" "}
            <span className="italic text-[#B5A184]">
              Let&apos;s shape the space.
            </span>
          </>
        }
        ctaLabel="Discuss Your Project"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
