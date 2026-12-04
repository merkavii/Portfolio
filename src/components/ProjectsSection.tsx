"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FEATURED_PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { TechLogo } from "@/components/icons/TechLogos";
import { ProjectModal } from "@/components/ProjectModal";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Subtle 7/5 alternating asymmetrical bento rhythm
  const getGridSpan = (index: number) => {
    if (index === 0 || index === 3) return "lg:col-span-7";
    return "lg:col-span-5";
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#A0BDDD]/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-[#A0BDDD]">
              {t.projects.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8F9BB0] sm:text-base">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isInProgress = project.status === "in-progress";
            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A0BDDD]/14 bg-[#0C0E1D]/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A0BDDD]/40 hover:shadow-[0_18px_40px_-24px_rgba(160,189,221,0.3)] ${getGridSpan(
                  idx
                )}`}
              >
                {/* Subtle cold specular accent along top hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A0BDDD]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  {/* Card Header: Index & Status */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#8F9BB0]">
                      0{idx + 1} /{" "}
                      <span dir="ltr" className="text-[#F2F5FA]/80">
                        {project.repoName}
                      </span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isInProgress
                          ? "border border-[#C7DCF2]/35 bg-[#A0BDDD]/15 text-[#C7DCF2]"
                          : "border border-[#A0BDDD]/25 bg-[#A0BDDD]/10 text-[#A0BDDD]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isInProgress
                            ? "animate-pulse bg-[#C7DCF2]"
                            : "bg-[#A0BDDD]"
                        }`}
                      />
                      {isInProgress
                        ? t.projects.statusInProgress
                        : t.projects.statusCompleted}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold tracking-tight text-[#F2F5FA] transition-colors group-hover:text-[#A0BDDD]">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#8F9BB0]">
                    {project.shortDescription[lang]}
                  </p>

                  {/* Tech Stack */}
                  <div dir="ltr" className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#A0BDDD]/14 bg-[#080813]/80 px-2.5 py-1 font-mono text-xs text-[#F2F5FA]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A0BDDD]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#A0BDDD]/20 bg-[#080813]/90 px-3.5 py-2 text-xs font-medium text-[#F2F5FA] transition-all duration-200 hover:border-[#A0BDDD]/50 hover:text-[#A0BDDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#A0BDDD]" aria-hidden="true" />
                    <span>{t.projects.viewDetails}</span>
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-[#8F9BB0] transition-colors hover:text-[#F2F5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                  >
                    <TechLogo iconKey="github" className="h-3.5 w-3.5" />
                    <span>{t.projects.viewRepo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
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
