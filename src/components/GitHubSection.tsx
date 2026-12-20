"use client";

import React, { useEffect, useState } from "react";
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

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#1bd96a",
  "Jupyter Notebook": "#f5a623",
  TypeScript: "#38bdf8",
  JavaScript: "#f7df1e",
};

function formatDate(iso: string, lang: "en" | "fa") {
  try {
    return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubSection() {
  const { lang, t } = useLanguage();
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
      className="scroll-mt-16 border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
              {t.github.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl">
              {t.github.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
              {t.github.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#2f3238] bg-[#1d1f23] px-3 py-1.5 font-mono text-xs text-[#a1a8b5]">
              <span
                className={`h-2 w-2 rounded-full ${
                  data.source === "live" ? "bg-[#1bd96a]" : "bg-[#767f90]"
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
              className="mr-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <TechLogo iconKey="github" className="h-4 w-4" />
              <span>{t.github.profileCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#a1a8b5]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* KPI Metric Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                title={stat.hint}
                className="mr-card rounded-2xl p-4 sm:p-5"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#a1a8b5]">
                    {stat.label}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d1f23] text-[#1bd96a]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="font-mono text-2xl font-bold text-[#f0f2f5] sm:text-3xl">
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Languages Sidebar (4) + Latest Repositories List (8) */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-5 lg:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#f0f2f5]">
                  {t.github.languagesTitle}
                </h3>
                <span dir="ltr" className="font-mono text-xs text-[#1bd96a]">
                  @{data.profile.login}
                </span>
              </div>

              <div className="mb-5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#16181c]">
                {data.languages.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: LANGUAGE_COLORS[item.name] ?? "#a1a8b5",
                    }}
                    title={`${item.name}: ${item.percentage}%`}
                  />
                ))}
              </div>

              <ul className="space-y-3">
                {data.languages.map((item) => {
                  const color = LANGUAGE_COLORS[item.name] ?? "#a1a8b5";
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
                        <span dir="ltr" className="font-semibold text-[#f0f2f5]">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-mono text-[#a1a8b5]">
                        {item.percentage}% ({item.count})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-5 border-t border-[#2c2f36] pt-3.5 text-xs text-[#767f90]">
              {t.github.recentEventsNote}
            </div>
          </div>

          <div className="rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-5 lg:col-span-8">
            <h3 className="mb-4 text-sm font-bold text-[#f0f2f5]">
              {t.github.latestReposTitle}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {data.latestRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-card mr-card-interactive group flex flex-col justify-between rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                >
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="truncate font-mono text-sm font-bold text-[#f0f2f5] transition-colors group-hover:text-[#1bd96a]"
                      >
                        {repo.name}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#767f90] transition-colors group-hover:text-[#1bd96a]"
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      dir={repo.description ? "ltr" : undefined}
                      className={`line-clamp-2 text-xs leading-relaxed text-[#a1a8b5] ${
                        repo.description && lang === "fa" ? "text-left" : ""
                      }`}
                    >
                      {repo.description || t.github.noDescription}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#34363c] pt-2.5 text-[11px] text-[#a1a8b5]">
                    <div className="flex items-center gap-2.5">
                      {repo.language && (
                        <span
                          dir="ltr"
                          className="inline-flex items-center gap-1.5 font-medium"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANGUAGE_COLORS[repo.language] ?? "#a1a8b5",
                            }}
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                      {repo.forks > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      )}
                    </div>

                    <span className="whitespace-nowrap text-[#767f90]">
                      {t.github.updatedLabel} {formatDate(repo.updatedAt, lang)}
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
