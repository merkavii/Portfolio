"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  FolderGit2,
  GitFork,
  Star,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GITHUB_FALLBACK_DATA } from "@/data/githubFallback";
import { SITE_CONFIG } from "@/data/site";
import type { GitHubDashboardData } from "@/types/portfolio";
import { TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#B6F56A",
  "Jupyter Notebook": "#F37626",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
};

function formatDate(iso: string, lang: "en" | "fa") {
  try {
    return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [data, setData] = useState<GitHubDashboardData>(GITHUB_FALLBACK_DATA);
  const [isSyncing, setIsSyncing] = useState(true);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("/api/github", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch GitHub summary");
        return res.json() as Promise<GitHubDashboardData>;
      })
      .then((json) => {
        if (active && json?.profile) {
          setData(json);
        }
      })
      .catch(() => {
        // Resilient fallback already loaded
      })
      .finally(() => {
        if (active) setIsSyncing(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const statCards = [
    {
      label: t.github.stats.publicRepos,
      value: data.profile.publicRepos,
      icon: FolderGit2,
    },
    {
      label: t.github.stats.recentEvents,
      value: data.profile.recentPublicEvents,
      icon: Activity,
      hint: t.github.recentEventsNote,
    },
    {
      label: t.github.stats.followers,
      value: data.profile.followers,
      icon: Users,
    },
    {
      label: t.github.stats.stars,
      value: data.profile.totalStars,
      icon: Star,
    },
  ];

  return (
    <section
      id="github"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-[#B6F56A]">
              {t.github.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              {t.github.title}
            </h2>
            <p className="text-base leading-relaxed text-[#9298A5]">
              {t.github.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-[#121620] px-3 py-1.5 text-xs text-[#9298A5]">
              <span
                className={`h-2 w-2 rounded-full ${
                  data.source === "live"
                    ? "bg-[#B6F56A]"
                    : "bg-[#9298A5]"
                }`}
              />
              {isSyncing
                ? t.github.loadingText
                : data.source === "live"
                ? t.github.liveBadge
                : t.github.fallbackBadge}
            </span>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#121620] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-all duration-200 hover:border-[#B6F56A]/45 hover:bg-[#171C29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
            >
              <TechLogo iconKey="github" className="h-4 w-4" />
              <span>{t.github.profileCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9298A5]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                title={stat.hint}
                className="rounded-2xl border border-white/[0.08] bg-[#121620] p-5 transition-colors hover:border-[#B6F56A]/30"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9298A5]">
                    {stat.label}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[#B6F56A]"
                    aria-hidden="true"
                  />
                </div>
                <div className="font-mono text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                  {stat.value}
                </div>
                {stat.hint && (
                  <p className="mt-1.5 text-[11px] leading-snug text-[#9298A5]/80">
                    {stat.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Languages & Latest Repositories */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Most Used Languages */}
          <div className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-[#121620] p-6 flex flex-col justify-between">
            <div>
              <h3 className="mb-5 text-base font-semibold text-[#F5F5F5]">
                {t.github.languagesTitle}
              </h3>

              {/* Combined progress bar */}
              <div className="mb-6 flex h-2.5 w-full overflow-hidden rounded-full bg-[#090B10]">
                {data.languages.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: LANGUAGE_COLORS[item.name] ?? "#9298A5",
                    }}
                    title={`${item.name}: ${item.percentage}%`}
                  />
                ))}
              </div>

              <ul className="space-y-3.5">
                {data.languages.map((item) => {
                  const color = LANGUAGE_COLORS[item.name] ?? "#9298A5";
                  return (
                    <li
                      key={item.name}
                      className="flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <span dir="ltr" className="font-medium text-[#F5F5F5]">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-mono text-[#9298A5]">
                        {item.percentage}% ({item.count})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/[0.07] pt-4 text-xs text-[#9298A5]">
              <span dir="ltr" className="font-mono text-[#F5F5F5]/80">
                @{data.profile.login}
              </span>
            </div>
          </div>

          {/* Latest Repositories */}
          <div className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-[#121620] p-6">
            <h3 className="mb-5 text-base font-semibold text-[#F5F5F5]">
              {t.github.latestReposTitle}
            </h3>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {data.latestRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#090B10]/80 p-4 transition-all duration-200 hover:border-[#B6F56A]/40 hover:bg-[#0E121B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="truncate font-mono text-sm font-semibold text-[#F5F5F5] group-hover:text-[#B6F56A]"
                      >
                        {repo.name}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#9298A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6F56A]"
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      dir={repo.description ? "ltr" : undefined}
                      className={`line-clamp-2 text-xs leading-relaxed text-[#9298A5] ${
                        repo.description && lang === "fa" ? "text-left" : ""
                      }`}
                    >
                      {repo.description || t.github.noDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-[#9298A5]">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span
                          dir="ltr"
                          className="inline-flex items-center gap-1.5"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANGUAGE_COLORS[repo.language] ?? "#9298A5",
                            }}
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                      {repo.forks > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      )}
                    </div>

                    <span>
                      {t.github.updatedLabel}{" "}
                      {formatDate(repo.updatedAt, lang)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
