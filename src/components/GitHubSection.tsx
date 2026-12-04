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
  Python: "#A0BDDD",
  "Jupyter Notebook": "#5D7B9E",
  TypeScript: "#C7DCF2",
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
      className="scroll-mt-20 border-t border-[#A0BDDD]/10 py-20 sm:py-28"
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
            <p className="font-mono text-xs font-medium tracking-widest text-[#A0BDDD]">
              {t.github.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              {t.github.title}
            </h2>
            <p className="text-base leading-relaxed text-[#8F9BB0]">
              {t.github.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A0BDDD]/18 bg-[#0C0E1D] px-3 py-1.5 text-xs text-[#8F9BB0]">
              <span
                className={`h-2 w-2 rounded-full ${
                  data.source === "live" ? "bg-[#A0BDDD]" : "bg-[#8F9BB0]"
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
              className="inline-flex items-center gap-2 rounded-xl border border-[#A0BDDD]/22 bg-[#0C0E1D] px-4 py-2 text-xs font-semibold text-[#F2F5FA] transition-all duration-200 hover:border-[#A0BDDD]/50 hover:bg-[#111528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
            >
              <TechLogo iconKey="github" className="h-4 w-4" />
              <span>{t.github.profileCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8F9BB0]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Unified Telemetry Strip */}
        <div className="mb-8 grid grid-cols-2 divide-x divide-y divide-[#A0BDDD]/10 overflow-hidden rounded-2xl border border-[#A0BDDD]/14 bg-[#0C0E1D]/65 lg:grid-cols-4 lg:divide-y-0">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                title={stat.hint}
                className="p-5 transition-colors hover:bg-[#A0BDDD]/[0.03]"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#8F9BB0]">
                    {stat.label}
                  </span>
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#A0BDDD]"
                    aria-hidden="true"
                  />
                </div>
                <div className="font-mono text-2xl font-bold text-[#F2F5FA] sm:text-3xl">
                  {stat.value}
                </div>
                {stat.hint && (
                  <p className="mt-1.5 text-[11px] leading-snug text-[#8F9BB0]/80">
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
          <div className="flex flex-col justify-between rounded-2xl border border-[#A0BDDD]/14 bg-[#0C0E1D]/65 p-6 lg:col-span-4">
            <div>
              <h3 className="mb-5 text-base font-semibold text-[#F2F5FA]">
                {t.github.languagesTitle}
              </h3>

              {/* Combined progress bar */}
              <div className="mb-6 flex h-2 w-full overflow-hidden rounded-full bg-[#080813]">
                {data.languages.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: LANGUAGE_COLORS[item.name] ?? "#8F9BB0",
                    }}
                    title={`${item.name}: ${item.percentage}%`}
                  />
                ))}
              </div>

              <ul className="space-y-3.5">
                {data.languages.map((item) => {
                  const color = LANGUAGE_COLORS[item.name] ?? "#8F9BB0";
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
                        <span dir="ltr" className="font-medium text-[#F2F5FA]">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-mono text-[#8F9BB0]">
                        {item.percentage}% ({item.count})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#A0BDDD]/10 pt-4 text-xs text-[#8F9BB0]">
              <span dir="ltr" className="font-mono text-[#A0BDDD]">
                @{data.profile.login}
              </span>
            </div>
          </div>

          {/* Latest Repositories */}
          <div className="rounded-2xl border border-[#A0BDDD]/14 bg-[#0C0E1D]/65 p-6 lg:col-span-8">
            <h3 className="mb-5 text-base font-semibold text-[#F2F5FA]">
              {t.github.latestReposTitle}
            </h3>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {data.latestRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#A0BDDD]/10 bg-[#080813]/85 p-4 transition-all duration-200 hover:border-[#A0BDDD]/40 hover:bg-[#0B0F22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="truncate font-mono text-sm font-semibold text-[#F2F5FA] group-hover:text-[#A0BDDD]"
                      >
                        {repo.name}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#8F9BB0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A0BDDD]"
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      dir={repo.description ? "ltr" : undefined}
                      className={`line-clamp-2 text-xs leading-relaxed text-[#8F9BB0] ${
                        repo.description && lang === "fa" ? "text-left" : ""
                      }`}
                    >
                      {repo.description || t.github.noDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-[#8F9BB0]">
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
                                LANGUAGE_COLORS[repo.language] ?? "#8F9BB0",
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
