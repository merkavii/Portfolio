"use client";

import React, { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FEATURED_PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { TechLogo } from "@/components/icons/TechLogos";
import { ProjectModal } from "@/components/ProjectModal";

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
              {t.projects.eyebrow}
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#EEF2F7] sm:text-3xl">
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-[54ch] text-[15px] leading-[1.7] text-[#8C98AD] lg:col-span-7">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Editorial Case-Study Ledger (Zero glass cards or pill clutter) */}
        <div className="divide-y divide-[#A0BDDD]/14 border-y border-[#A0BDDD]/14">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isInProgress = project.status === "in-progress";
            return (
              <article
                key={project.id}
                className="group grid gap-6 py-8 transition-colors duration-150 hover:bg-[#0C0F20]/45 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-3"
              >
                {/* Left Column: Index, Repo Slug & Status */}
                <div className="space-y-2.5 lg:col-span-3">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#A0BDDD]">0{idx + 1}</span>
                    <span className="text-[#A0BDDD]/30">/</span>
                    <span dir="ltr" className="truncate text-[#8C98AD]">
                      {project.repoName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`h-1.5 w-1.5 ${
                        isInProgress ? "bg-[#C5DAF0]" : "bg-[#A0BDDD]/55"
                      }`}
                    />
                    <span
                      className={
                        isInProgress
                          ? "font-medium text-[#C5DAF0]"
                          : "text-[#8C98AD]"
                      }
                    >
                      {isInProgress
                        ? t.projects.statusInProgress
                        : t.projects.statusCompleted}
                    </span>
                  </div>
                </div>

                {/* Center Column: Title, Description & Inline Stack */}
                <div className="space-y-3 lg:col-span-6">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-[#EEF2F7] transition-colors group-hover:text-[#A0BDDD] sm:text-[22px]">
                    {project.title[lang]}
                  </h3>

                  <p className="max-w-[58ch] text-[15px] leading-[1.7] text-[#8C98AD]">
                    {project.shortDescription[lang]}
                  </p>

                  <p
                    dir="ltr"
                    className={`pt-1 font-mono text-xs text-[#A0BDDD]/85 ${
                      lang === "fa" ? "text-right" : "text-left"
                    }`}
                  >
                    {project.techStack.join("  ·  ")}
                  </p>
                </div>

                {/* Right Column: Actions */}
                <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:flex-col lg:items-end lg:justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#A0BDDD]/25 bg-transparent px-3.5 py-2 text-xs font-medium text-[#EEF2F7] transition-colors duration-150 hover:border-[#A0BDDD] hover:bg-[#A0BDDD]/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#A0BDDD]" aria-hidden="true" />
                    <span>{t.projects.viewDetails}</span>
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#8C98AD] transition-colors hover:text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
                  >
                    <TechLogo iconKey="github" className="h-3.5 w-3.5" />
                    <span>{t.projects.viewRepo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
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
