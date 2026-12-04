"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, isRtl, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();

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
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Dialog Panel */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#121620] shadow-2xl shadow-black/70"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0D1018] px-6 py-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      project.status === "in-progress"
                        ? "border border-amber-400/30 bg-amber-400/10 text-amber-300"
                        : "border border-[#B6F56A]/30 bg-[#B6F56A]/10 text-[#B6F56A]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.status === "in-progress"
                          ? "bg-amber-400 animate-pulse"
                          : "bg-[#B6F56A]"
                      }`}
                    />
                    {project.status === "in-progress"
                      ? t.projects.statusInProgress
                      : t.projects.statusCompleted}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-[#9298A5]"
                  >
                    merkavii/{project.repoName}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="text-xl font-bold text-[#F5F5F5] sm:text-2xl"
                >
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#121620] text-[#9298A5] transition-colors hover:border-white/20 hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Problem & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.07] bg-[#090B10]/70 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B6F56A]">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.problem}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#9298A5]">
                    {project.modal.problem[lang]}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#090B10]/70 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B6F56A]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.solution}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#9298A5]">
                    {project.modal.solution[lang]}
                  </p>
                </div>
              </div>

              {/* System Architecture */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#090B10]/85 p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B6F56A]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projects.modal.architecture}</span>
                </div>

                <p className="text-xs leading-relaxed text-[#9298A5]">
                  {project.modal.architectureSummary[lang]}
                </p>

                <div className="grid gap-2.5 sm:grid-cols-4">
                  {project.modal.architectureFlow.map((step, idx) => (
                    <div
                      key={step.label}
                      className="relative flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121620] p-3"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] text-[#B6F56A]">
                          0{idx + 1}
                        </span>
                        {idx < project.modal.architectureFlow.length - 1 && (
                          <ArrowRight
                            className={`hidden h-3 w-3 text-[#9298A5] sm:block ${
                              isRtl ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div
                        dir="ltr"
                        className={`text-xs font-semibold text-[#F5F5F5] ${
                          isRtl ? "text-right" : "text-left"
                        }`}
                      >
                        {step.label}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#9298A5]">
                        {step.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Challenges */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.07] bg-[#090B10]/70 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B6F56A]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.features}</span>
                  </div>
                  <ul className="space-y-2">
                    {project.modal.features[lang].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#9298A5]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6F56A]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#090B10]/70 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B6F56A]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.challenges}</span>
                  </div>
                  <ul className="space-y-2">
                    {project.modal.challenges[lang].map((challenge) => (
                      <li
                        key={challenge}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#9298A5]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9298A5]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9298A5]">
                  <Cpu className="h-3.5 w-3.5 text-[#B6F56A]" aria-hidden="true" />
                  <span>{t.projects.modal.technologies}</span>
                </div>
                <div dir="ltr" className="flex flex-wrap gap-2">
                  {project.modal.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.09] bg-[#090B10] px-2.5 py-1 font-mono text-xs text-[#F5F5F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0D1018] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.1] px-4 py-2 text-xs font-medium text-[#9298A5] transition-colors hover:border-white/20 hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
              >
                {t.projects.modal.close}
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B6F56A] px-4 py-2 text-xs font-semibold text-[#090B10] transition-colors hover:bg-[#c8fa89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
              >
                <TechLogo iconKey="github" className="h-4 w-4 text-[#090B10]" />
                <span>{t.projects.modal.openGithub}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
