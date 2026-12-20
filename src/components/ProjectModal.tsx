"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectEmblem, TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type ModalTab = "overview" | "details";

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, isRtl, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const handleClose = () => {
    setActiveTab("overview");
    onClose();
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Modrinth-style Asymmetric Project Detail Modal */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#34363c] bg-[#16181c] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
          >
            {/* Header matching Modrinth Project Header */}
            <div className="flex flex-col gap-4 border-b border-[#2c2f36] bg-[#1d1f23] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-start gap-4">
                <ProjectEmblem emblemKey={project.emblemKey} size="lg" />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        project.status === "in-progress"
                          ? "bg-[#f5a623]/15 text-[#f5a623]"
                          : "bg-[#1bd96a]/15 text-[#1bd96a]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.status === "in-progress"
                            ? "bg-[#f5a623]"
                            : "bg-[#1bd96a]"
                        }`}
                      />
                      {project.status === "in-progress"
                        ? t.projects.statusInProgress
                        : t.projects.statusCompleted}
                    </span>
                    <span dir="ltr" className="font-mono text-xs text-[#767f90]">
                      merkavii/{project.repoName}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-xl font-bold tracking-tight text-[#f0f2f5] sm:text-2xl"
                  >
                    {project.title[lang]}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                >
                  <TechLogo iconKey="github" className="h-4 w-4 text-[#06130b]" />
                  <span>{t.projects.modal.openGithub}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={t.projects.modal.close}
                  className="mr-btn-secondary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Sub-Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-[#2c2f36] bg-[#16181c] px-5 py-2.5 sm:px-6">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "overview"
                    ? "bg-[#26292f] text-[#1bd96a] border border-[#34363c]"
                    : "text-[#a1a8b5] hover:bg-[#1d1f23] hover:text-[#f0f2f5]"
                }`}
              >
                {t.projects.modal.tabOverview}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("details")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "details"
                    ? "bg-[#26292f] text-[#1bd96a] border border-[#34363c]"
                    : "text-[#a1a8b5] hover:bg-[#1d1f23] hover:text-[#f0f2f5]"
                }`}
              >
                {t.projects.modal.tabDetails}
              </button>
            </div>

            {/* Scrollable Asymmetric 2-Column Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-12">
                {/* Main Content Column (2/3) */}
                <div className="space-y-5 lg:col-span-8">
                  {activeTab === "overview" ? (
                    <>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-4 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1bd96a]">
                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.projects.modal.problem}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#a1a8b5]">
                            {project.modal.problem[lang]}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-4 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1bd96a]">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.projects.modal.solution}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#a1a8b5]">
                            {project.modal.solution[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-5 space-y-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1bd96a]">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.projects.modal.architecture}</span>
                        </div>

                        <p className="text-xs leading-relaxed text-[#a1a8b5]">
                          {project.modal.architectureSummary[lang]}
                        </p>

                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {project.modal.architectureFlow.map((step, idx) => (
                            <div
                              key={step.label}
                              className="flex flex-col justify-between rounded-xl border border-[#34363c] bg-[#26292f] p-3.5"
                            >
                              <div className="mb-1.5 flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] font-bold text-[#1bd96a]">
                                  0{idx + 1}
                                </span>
                                {idx < project.modal.architectureFlow.length - 1 && (
                                  <ArrowRight
                                    className={`h-3.5 w-3.5 text-[#767f90] ${
                                      isRtl ? "rotate-180" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <div
                                dir="ltr"
                                className={`text-xs font-bold text-[#f0f2f5] ${
                                  isRtl ? "text-right" : "text-left"
                                }`}
                              >
                                {step.label}
                              </div>
                              <p className="mt-1 text-xs leading-snug text-[#a1a8b5]">
                                {step.detail[lang]}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1bd96a]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.projects.modal.features}</span>
                        </div>
                        <ul className="space-y-2.5">
                          {project.modal.features[lang].map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a1a8b5]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1bd96a]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f5a623]">
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.projects.modal.challenges}</span>
                        </div>
                        <ul className="space-y-2.5">
                          {project.modal.challenges[lang].map((challenge) => (
                            <li
                              key={challenge}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a1a8b5]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#767f90]" />
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>

                {/* Modrinth-style Metadata Sidebar (1/3) */}
                <aside className="space-y-4 lg:col-span-4">
                  <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-4 space-y-3.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#f0f2f5]">
                      {t.projects.modal.sidebarMetadata}
                    </h4>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between border-b border-[#2c2f36] pb-2">
                        <span className="text-[#767f90]">
                          {t.projects.modal.sidebarStatus}
                        </span>
                        <span
                          className={`font-semibold ${
                            project.status === "in-progress"
                              ? "text-[#f5a623]"
                              : "text-[#1bd96a]"
                          }`}
                        >
                          {project.status === "in-progress"
                            ? t.projects.statusInProgress
                            : t.projects.statusCompleted}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-[#2c2f36] pb-2">
                        <span className="text-[#767f90]">
                          {t.projects.modal.sidebarRepo}
                        </span>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="font-mono text-[#f0f2f5] hover:text-[#1bd96a]"
                        >
                          {project.repoName}
                        </a>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[#767f90]">
                          {t.projects.modal.sidebarCategories}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.categories.map((cat) => (
                            <span
                              key={cat}
                              className="rounded-lg bg-[#26292f] px-2 py-0.5 text-[11px] font-medium text-[#d6dce6]"
                            >
                              {t.projects.categories[cat]}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#2f3238] bg-[#1d1f23] p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0f2f5]">
                      <Cpu className="h-3.5 w-3.5 text-[#1bd96a]" aria-hidden="true" />
                      <span>{t.projects.modal.technologies}</span>
                    </div>
                    <div dir="ltr" className="flex flex-wrap gap-1.5">
                      {project.modal.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#34363c] bg-[#26292f] px-2.5 py-1 font-mono text-[11px] text-[#f0f2f5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
