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
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#04040A]/85 backdrop-blur-sm"
          />

          {/* Sharp Architectural Dialog Panel */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-md border border-[#A0BDDD]/22 bg-[#0A0B18] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#A0BDDD]/14 bg-[#080813] px-6 py-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span
                    className={
                      project.status === "in-progress"
                        ? "text-[#C5DAF0]"
                        : "text-[#A0BDDD]"
                    }
                  >
                    {project.status === "in-progress"
                      ? t.projects.statusInProgress
                      : t.projects.statusCompleted}
                  </span>
                  <span className="text-[#A0BDDD]/25">/</span>
                  <span dir="ltr" className="text-[#8C98AD]">
                    merkavii/{project.repoName}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="text-xl font-medium tracking-[-0.02em] text-[#EEF2F7] sm:text-2xl"
                >
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#A0BDDD]/20 text-[#8C98AD] transition-colors hover:border-[#A0BDDD]/50 hover:text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              {/* Problem & Solution */}
              <div className="grid gap-6 border-b border-[#A0BDDD]/12 pb-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A0BDDD]">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.problem}</span>
                  </div>
                  <p className="text-sm leading-[1.7] text-[#8C98AD]">
                    {project.modal.problem[lang]}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A0BDDD]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.solution}</span>
                  </div>
                  <p className="text-sm leading-[1.7] text-[#8C98AD]">
                    {project.modal.solution[lang]}
                  </p>
                </div>
              </div>

              {/* System Architecture */}
              <div className="space-y-4 border-b border-[#A0BDDD]/12 pb-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A0BDDD]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projects.modal.architecture}</span>
                </div>

                <p className="text-[13px] leading-[1.65] text-[#8C98AD]">
                  {project.modal.architectureSummary[lang]}
                </p>

                <div className="grid border-t border-l border-[#A0BDDD]/14 sm:grid-cols-4">
                  {project.modal.architectureFlow.map((step, idx) => (
                    <div
                      key={step.label}
                      className="flex flex-col justify-between border-r border-b border-[#A0BDDD]/14 bg-[#080813] p-3.5"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-[#A0BDDD]">
                          0{idx + 1}
                        </span>
                        {idx < project.modal.architectureFlow.length - 1 && (
                          <ArrowRight
                            className={`hidden h-3 w-3 text-[#8C98AD] sm:block ${
                              isRtl ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div
                        dir="ltr"
                        className={`text-xs font-medium text-[#EEF2F7] ${
                          isRtl ? "text-right" : "text-left"
                        }`}
                      >
                        {step.label}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-[#8C98AD]">
                        {step.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Challenges */}
              <div className="grid gap-6 border-b border-[#A0BDDD]/12 pb-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A0BDDD]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.features}</span>
                  </div>
                  <ul className="space-y-2">
                    {project.modal.features[lang].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.65] text-[#8C98AD]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#A0BDDD]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A0BDDD]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.modal.challenges}</span>
                  </div>
                  <ul className="space-y-2">
                    {project.modal.challenges[lang].map((challenge) => (
                      <li
                        key={challenge}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.65] text-[#8C98AD]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#8C98AD]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#8C98AD]">
                  <Cpu className="h-3.5 w-3.5 text-[#A0BDDD]" aria-hidden="true" />
                  <span>{t.projects.modal.technologies}</span>
                </div>
                <p dir="ltr" className="font-mono text-xs leading-relaxed text-[#DCE4F0]">
                  {project.modal.technologies.join("  ·  ")}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A0BDDD]/14 bg-[#080813] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm border border-[#A0BDDD]/22 px-4 py-2 text-xs font-medium text-[#8C98AD] transition-colors hover:border-[#A0BDDD]/50 hover:text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
              >
                {t.projects.modal.close}
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#A0BDDD] px-4 py-2 text-xs font-medium text-[#080813] transition-colors hover:bg-[#C5DAF0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
              >
                <TechLogo iconKey="github" className="h-4 w-4 text-[#080813]" />
                <span>{t.projects.modal.openGithub}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
