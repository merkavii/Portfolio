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

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-12 max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#B6F56A]">
            {t.projects.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="text-base leading-relaxed text-[#9298A5]">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isInProgress = project.status === "in-progress";
            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121620] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B6F56A]/40 hover:shadow-[0_14px_34px_-16px_rgba(182,245,106,0.22)]"
              >
                <div>
                  {/* Card Header: Index & Status */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#9298A5]">
                      0{idx + 1} /{" "}
                      <span dir="ltr" className="text-[#F5F5F5]/80">
                        {project.repoName}
                      </span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isInProgress
                          ? "border border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : "border border-[#B6F56A]/25 bg-[#B6F56A]/10 text-[#B6F56A]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isInProgress
                            ? "bg-amber-400 animate-pulse"
                            : "bg-[#B6F56A]"
                        }`}
                      />
                      {isInProgress
                        ? t.projects.statusInProgress
                        : t.projects.statusCompleted}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#B6F56A]">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                    {project.shortDescription[lang]}
                  </p>

                  {/* Tech Stack */}
                  <div dir="ltr" className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-[#090B10]/85 px-2.5 py-1 font-mono text-xs text-[#F5F5F5]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#090B10] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#B6F56A]/45 hover:text-[#B6F56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#B6F56A]" aria-hidden="true" />
                    <span>{t.projects.viewDetails}</span>
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9298A5] transition-colors hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A] rounded-md px-1.5 py-1"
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
