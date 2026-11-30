"use client";

import React, { useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectModal } from "@/components/portfolio/ProjectModal";
import { cn } from "@/lib/utils";

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const featuredProjects = PORTFOLIO_PROJECTS.filter((project) => {
    if (activeCategory === "All Projects") return project.featured;
    return project.category === activeCategory;
  });

  return (
    <section className="bg-[#F3F0E9] border-b border-[#DCD7CF] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <SectionHeading
            eyebrow="Selected Concepts"
            title={
              <>
                Architectural studies &{" "}
                <span className="italic text-[#B5A184]">concept pavilions.</span>
              </>
            }
            description="Spatial concept visualizations illustrating our structural range across custom double-deck architecture, gallery stands, and enterprise forums."
          />

          <div className="shrink-0">
            <Button href="/work" variant="primary" size="md">
              View Full Showcase
            </Button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          role="tablist"
          aria-label="Filter concept projects by category"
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
                  "px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "bg-[#171716] text-[#F3F0E9]"
                    : "bg-transparent text-[#252522]/75 hover:text-[#171716] hover:bg-[#FFFFFF]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Alternating Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {featuredProjects.map((project, index) => {
            // Alternating 7 / 5 asymmetric editorial rhythm
            const isWide =
              activeCategory === "All Projects"
                ? index === 0 || index === 3
                : index % 3 === 0;

            return (
              <div
                key={project.id}
                className={cn(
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
