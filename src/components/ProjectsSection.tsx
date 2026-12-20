"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FEATURED_PROJECTS } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ProjectEmblem, TechLogo } from "@/components/icons/TechLogos";
import { ProjectModal } from "@/components/ProjectModal";

type FilterCategory = "all" | ProjectCategory;
type ViewMode = "list" | "grid";

const CATEGORY_ORDER: FilterCategory[] = [
  "all",
  "ai-ml",
  "deep-learning",
  "computer-vision",
  "web-dev",
];

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      all: FEATURED_PROJECTS.length,
      "ai-ml": 0,
      "deep-learning": 0,
      "computer-vision": 0,
      "web-dev": 0,
    };
    for (const p of FEATURED_PROJECTS) {
      for (const cat of p.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FEATURED_PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === "all" ||
        project.categories.includes(activeCategory);
      if (!matchesCat) return false;
      if (!query) return true;

      const haystack = [
        project.title.en,
        project.title.fa,
        project.shortDescription.en,
        project.shortDescription.fa,
        project.repoName,
        ...project.techStack,
        ...project.modal.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
              {t.projects.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl">
              {t.projects.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="font-mono text-xs text-[#a1a8b5]">
            {t.projects.showingCount}{" "}
            <span className="font-semibold text-[#f0f2f5]">
              {filteredProjects.length}
            </span>{" "}
            / {FEATURED_PROJECTS.length}
          </div>
        </div>

        {/* Modrinth Discover Control Bar: Category Tabs + Search + View Switch */}
        <div className="mb-6 space-y-3 rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-3 sm:p-4">
          {/* Category NavTabs */}
          <div
            role="tablist"
            aria-label={t.projects.title}
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_ORDER.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a] ${
                    isSelected
                      ? "text-[#06130b]"
                      : "text-[#a1a8b5] hover:bg-[#26292f] hover:text-[#f0f2f5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#1bd96a] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                    />
                  )}
                  <span className="relative z-10">
                    {t.projects.categories[category]}
                  </span>
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-[#06130b]/15 text-[#06130b]"
                        : "bg-[#26292f] text-[#a1a8b5]"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input & List/Grid Toggle */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#767f90] ltr:left-3.5 rtl:right-3.5"
                aria-hidden="true"
              />
              <input
                type="text"
                role="searchbox"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                aria-label={t.projects.searchPlaceholder}
                className="w-full rounded-xl border border-[#34363c] bg-[#16181c] py-2.5 text-sm text-[#f0f2f5] placeholder-[#767f90] transition-colors focus:border-[#1bd96a] focus:outline-none ltr:pl-10 ltr:pr-9 rtl:pr-10 rtl:pl-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t.projects.clearSearch}
                  className="absolute top-1/2 -translate-y-1/2 rounded-md p-1 text-[#a1a8b5] hover:bg-[#26292f] hover:text-[#f0f2f5] ltr:right-2.5 rtl:left-2.5"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="inline-flex shrink-0 items-center self-end rounded-xl border border-[#34363c] bg-[#16181c] p-1 sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                aria-label={t.projects.viewList}
                title={t.projects.viewList}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "list"
                    ? "bg-[#26292f] text-[#1bd96a]"
                    : "text-[#a1a8b5] hover:text-[#f0f2f5]"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label={t.projects.viewGrid}
                title={t.projects.viewGrid}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#26292f] text-[#1bd96a]"
                    : "text-[#a1a8b5] hover:text-[#f0f2f5]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#2f3238] bg-[#1d1f23] px-6 py-14 text-center">
            <h3 className="text-base font-bold text-[#f0f2f5]">
              {t.projects.emptyTitle}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[#a1a8b5]">
              {t.projects.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mr-btn-secondary mt-5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              {t.projects.clearSearch}
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid gap-4 md:grid-cols-2"
                : "flex flex-col gap-3.5"
            }
          >
            {filteredProjects.map((project) => {
              const isInProgress = project.status === "in-progress";
              const isExpanded = Boolean(expandedIds[project.id]);

              return (
                <article
                  key={project.id}
                  className="mr-card mr-card-interactive flex flex-col rounded-2xl p-5"
                >
                  <div
                    className={`flex gap-4 ${
                      viewMode === "grid"
                        ? "flex-col"
                        : "flex-col md:flex-row md:items-start md:justify-between"
                    }`}
                  >
                    {/* Left + Center: Squircle Emblem & Info */}
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <ProjectEmblem emblemKey={project.emblemKey} />

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-bold tracking-tight text-[#f0f2f5]">
                            {project.title[lang]}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              isInProgress
                                ? "bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30"
                                : "bg-[#1bd96a]/15 text-[#1bd96a] border border-[#1bd96a]/30"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isInProgress ? "bg-[#f5a623]" : "bg-[#1bd96a]"
                              }`}
                            />
                            {isInProgress
                              ? t.projects.statusInProgress
                              : t.projects.statusCompleted}
                          </span>
                        </div>

                        <div
                          dir="ltr"
                          className={`font-mono text-xs text-[#767f90] ${
                            lang === "fa" ? "text-right" : "text-left"
                          }`}
                        >
                          merkavii/{project.repoName}
                        </div>

                        <p className="text-sm leading-relaxed text-[#a1a8b5]">
                          {project.shortDescription[lang]}
                        </p>

                        {/* Tech & Category Tags */}
                        <div
                          dir="ltr"
                          className={`flex flex-wrap gap-1.5 pt-1 ${
                            lang === "fa" ? "justify-end" : "justify-start"
                          }`}
                        >
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#34363c] bg-[#1d1f23] px-2.5 py-1 font-mono text-[11px] font-medium text-[#d6dce6]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Action Column */}
                    <div
                      className={`flex shrink-0 flex-wrap items-center gap-2 ${
                        viewMode === "grid"
                          ? "border-t border-[#34363c] pt-4 justify-between"
                          : "md:flex-col md:items-end md:justify-between"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mr-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.viewDetails}</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          aria-expanded={isExpanded}
                          className="mr-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                        >
                          <span>
                            {isExpanded
                              ? t.projects.quickCollapse
                              : t.projects.quickExpand}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title[lang]} — ${t.projects.viewRepo}`}
                          className="mr-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                        >
                          <TechLogo iconKey="github" className="h-3.5 w-3.5" />
                          <span>{t.projects.viewRepo}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#a1a8b5]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Smooth Expandable Inline Preview */}
                  {isExpanded && (
                    <div className="mt-4 grid gap-4 rounded-xl border border-[#34363c] bg-[#1d1f23] p-4 sm:grid-cols-12">
                      <div className="space-y-1.5 sm:col-span-6">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1bd96a]">
                          {t.projects.architectureLabel}
                        </div>
                        <p className="text-xs leading-relaxed text-[#a1a8b5]">
                          {project.modal.architectureSummary[lang]}
                        </p>
                      </div>

                      <div className="space-y-1.5 sm:col-span-6">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1bd96a]">
                          {t.projects.highlightsLabel}
                        </div>
                        <ul className="space-y-1">
                          {project.modal.features[lang]
                            .slice(0, 3)
                            .map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#d6dce6]"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1bd96a]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
