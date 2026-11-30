import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: PortfolioProject;
  variant?: "large" | "compact";
  onSelect: (project: PortfolioProject) => void;
}

export function ProjectCard({
  project,
  variant = "compact",
  onSelect,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#DCD7CF] transition-colors duration-300 hover:border-[#171716]/40">
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} concept details`}
        className="text-left cursor-pointer focus-visible:outline-offset-[-3px]"
      >
        {/* Image Wrapper */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#252522]",
            variant === "large"
              ? "aspect-[16/10]"
              : "aspect-[4/3]"
          )}
        >
          <Image
            src={project.heroImage}
            alt={`${project.title} — ${project.statusLabel}`}
            fill
            sizes={
              variant === "large"
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 1024px) 100vw, 42vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Top Left Concept Label (honest labeling) */}
          <div className="absolute top-4 left-4 bg-[#171716]/88 backdrop-blur-sm border border-[#F3F0E9]/15 px-3 py-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5A184]">
              {project.statusLabel}
            </span>
          </div>

          {/* Subtle bottom hover prompt */}
          <div className="absolute inset-0 bg-[#171716]/0 transition-colors duration-500 group-hover:bg-[#171716]/15" />
        </div>

        {/* Metadata Body */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8983]">
              {project.category}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8983]">
              {project.footprint}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-[#171716] group-hover:text-[#252522]">
              {project.title}
            </h3>
            <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#DCD7CF] text-[#171716] transition-all duration-300 group-hover:bg-[#171716] group-hover:border-[#171716] group-hover:text-[#F3F0E9]">
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </div>

          <p className="mt-3 text-sm leading-[1.7] text-[#252522]/80">
            {project.shortDescription}
          </p>
        </div>
      </button>
    </article>
  );
}
