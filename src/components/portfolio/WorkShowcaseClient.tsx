"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectModal } from "@/components/portfolio/ProjectModal";
import { cn } from "@/lib/utils";

export function WorkShowcaseClient() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) =>
    activeCategory === "All Projects"
      ? true
      : project.category === activeCategory
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-filter-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section className="bg-[#F3F0E9] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Concept transparency banner */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#DCD7CF] bg-[#FFFFFF] p-5 sm:p-6">
          <div className="flex items-start sm:items-center gap-3">
            <span className="mt-1 sm:mt-0 h-2.5 w-2.5 shrink-0 bg-[#B5A184]" />
            <p className="text-sm text-[#252522]/85">
              <strong className="font-medium text-[#171716]">
                Architectural Concept Archive:
              </strong>{" "}
              The spatial studies presented below are original EXVORIQ
              conceptual visualizations illustrating build typologies,
              structural detailing, and material specifications.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "Concept" : "Concepts"} Shown
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
          className="mb-12 flex flex-wrap items-center gap-2 border-y border-[#DCD7CF] py-4"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "bg-[#171716] text-[#F3F0E9]"
                    : "bg-transparent text-[#252522]/75 hover:bg-[#FFFFFF] hover:text-[#171716]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Asymmetric Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
        >
          {filteredProjects.map((project, index) => {
            const isWide = index % 3 === 0;
            return (
              <div
                key={project.id}
                className={cn(
                  "work-filter-item",
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <ProjectCard
                  project={project}
                  variant={isWide ? "large" : "compact"}
                  onSelect={setSelectedProject}
                />
              </div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
