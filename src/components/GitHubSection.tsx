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
  Python: "#A0BDDD",
  "Jupyter Notebook": "#5D7B9E",
  TypeScript: "#C5DAF0",
  JavaScript: "#839BB8",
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
      className="scroll-mt-16 border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
              {t.github.eyebrow}
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#EEF2F7] sm:text-3xl">
              {t.github.title}
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#8C98AD]">
              {t.github.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8C98AD]">
              <span
                className={`h-1.5 w-1.5 ${
                  data.source === "live" ? "bg-[#A0BDDD]" : "bg-[#8C98AD]"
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
              className="inline-flex items-center gap-2 rounded-sm border border-[#A0BDDD]/25 px-4 py-2 text-xs font-medium text-[#EEF2F7] transition-colors duration-150 hover:border-[#A0BDDD]/60 hover:bg-[#0D1020] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
            >
              <TechLogo iconKey="github" className="h-3.5 w-3.5" />
              <span>{t.github.profileCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8C98AD]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Flat Swiss Telemetry Bar */}
        <div className="mb-12 grid grid-cols-2 divide-x divide-y divide-[#A0BDDD]/12 border-y border-[#A0BDDD]/14 lg:grid-cols-4 lg:divide-y-0">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} title={stat.hint} className="px-4 py-6 sm:px-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#8C98AD]">
                    {stat.label}
                  </span>
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-[#A0BDDD]/80"
                    aria-hidden="true"
                  />
                </div>
                <div className="font-mono text-3xl font-light tracking-tight text-[#EEF2F7] sm:text-4xl">
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unboxed Asymmetric Split: Languages Ledger (4) + Latest Repositories Ledger (8) */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Most Used Languages */}
          <div className="space-y-6 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#A0BDDD]/12 pb-3">
              <h3 className="text-sm font-medium text-[#EEF2F7]">
                {t.github.languagesTitle}
              </h3>
              <span dir="ltr" className="font-mono text-xs text-[#A0BDDD]">
                @{data.profile.login}
              </span>
            </div>

            {/* Razor-thin 2px progress bar */}
            <div className="flex h-[2px] w-full overflow-hidden bg-[#13182D]">
              {data.languages.map((item) => (
                <div
                  key={item.name}
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: LANGUAGE_COLORS[item.name] ?? "#8C98AD",
                  }}
                  title={`${item.name}: ${item.percentage}%`}
                />
              ))}
            </div>

            <ul className="divide-y divide-[#A0BDDD]/10">
              {data.languages.map((item) => {
                const color = LANGUAGE_COLORS[item.name] ?? "#8C98AD";
                return (
                  <li
                    key={item.name}
                    className="flex items-center justify-between py-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: color }}
                      />
                      <span dir="ltr" className="font-medium text-[#EEF2F7]">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-mono text-[#8C98AD]">
                      {item.percentage}% ({item.count})
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Latest Repositories Ledger */}
          <div className="lg:col-span-8">
            <div className="border-b border-[#A0BDDD]/12 pb-3">
              <h3 className="text-sm font-medium text-[#EEF2F7]">
                {t.github.latestReposTitle}
              </h3>
            </div>

            <div className="divide-y divide-[#A0BDDD]/10">
              {data.latestRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-4 transition-colors duration-150 hover:bg-[#0C0F20]/45 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
                >
                  <div className="min-w-0 sm:col-span-4">
                    <span
                      dir="ltr"
                      className="block truncate font-mono text-sm font-medium text-[#EEF2F7] transition-colors group-hover:text-[#A0BDDD]"
                    >
                      {repo.name}
                    </span>
                  </div>

                  <p
                    dir={repo.description ? "ltr" : undefined}
                    className={`line-clamp-1 text-[13px] text-[#8C98AD] sm:col-span-5 ${
                      repo.description && lang === "fa" ? "text-left" : ""
                    }`}
                  >
                    {repo.description || t.github.noDescription}
                  </p>

                  <div className="flex items-center justify-between gap-3 text-xs text-[#8C98AD] sm:col-span-3 sm:justify-end">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span dir="ltr" className="font-mono text-[11px]">
                          {repo.language}
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                      {repo.forks > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      )}
                    </div>

                    <span className="whitespace-nowrap text-[11px] text-[#8C98AD]/80">
                      {formatDate(repo.updatedAt, lang)}
                    </span>

                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#8C98AD] transition-colors group-hover:text-[#A0BDDD]"
                      aria-hidden="true"
                    />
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
