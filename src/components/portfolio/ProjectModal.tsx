"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { ProjectGallery } from "./ProjectGallery";
import { Button } from "@/components/ui/Button";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#171716]/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-[#F3F0E9] border border-[#DCD7CF] text-[#171716] shadow-2xl">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#DCD7CF] bg-[#F3F0E9]/95 backdrop-blur-sm px-6 sm:px-8 py-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-[#171716] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5A184]">
              {project.statusLabel}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8983]">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DCD7CF] bg-[#FFFFFF] text-[#171716] transition-colors hover:bg-[#171716] hover:text-[#F3F0E9] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ProjectGallery
                key={project.id}
                items={project.gallery}
                title={project.title}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#171716] leading-tight"
                >
                  {project.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-[1.72] text-[#252522]/85">
                  {project.overview}
                </p>
              </div>

              {/* Technical Specs */}
              <div className="border-y border-[#DCD7CF] py-4 grid grid-cols-2 gap-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
                    Footprint
                  </span>
                  <span className="mt-1 block font-tech text-sm text-[#171716]">
                    {project.footprint}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8983]">
                    Typology
                  </span>
                  <span className="mt-1 block font-tech text-sm text-[#171716]">
                    {project.spatialTypology}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983] mb-2">
                  Design Intent
                </h3>
                <p className="text-sm leading-[1.7] text-[#252522]/85">
                  {project.designIntent}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983] mb-2.5">
                  Material Specification
                </h3>
                <ul className="space-y-1.5">
                  {project.materials.map((mat) => (
                    <li
                      key={mat}
                      className="flex items-start gap-2.5 text-sm text-[#252522]/85"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 bg-[#B5A184]"
                        aria-hidden="true"
                      />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8983] mb-2.5">
                  Build &amp; Engineering Notes
                </h3>
                <ul className="space-y-1.5">
                  {project.buildDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-[#252522]/85"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 bg-[#171716]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Button href="/contact" variant="primary" size="md">
                  Commission a Similar Pavilion
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
