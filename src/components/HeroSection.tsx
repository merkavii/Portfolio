"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  FolderGit2,
  Layers,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { FEATURED_PROJECTS } from "@/data/projects";
import { GITHUB_FALLBACK_DATA } from "@/data/githubFallback";
import { TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

function AnimatedTerminalWidget() {
  const { t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const lines = SITE_CONFIG.terminalLines;

  const [step, setStep] = useState<number>(0);
  const [typedCmd, setTypedCmd] = useState<string>("");
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const cmd = lines[0].text;
    let charIndex = 0;
    let timer2: ReturnType<typeof setTimeout> | undefined;
    let timer3: ReturnType<typeof setTimeout> | undefined;

    const typingInterval = setInterval(() => {
      charIndex += 1;
      setTypedCmd(cmd.slice(0, charIndex));
      if (charIndex >= cmd.length) {
        clearInterval(typingInterval);
        setStep(1);
        timer2 = setTimeout(() => setStep(2), 400);
        timer3 = setTimeout(() => setStep(3), 900);
      }
    }, 36);

    return () => {
      clearInterval(typingInterval);
      if (timer2) clearTimeout(timer2);
      if (timer3) clearTimeout(timer3);
    };
  }, [runId, shouldReduceMotion, lines]);

  const handleReplay = () => {
    setStep(0);
    setTypedCmd("");
    setRunId((prev) => prev + 1);
  };

  const displayCmd = shouldReduceMotion ? lines[0].text : typedCmd;
  const displayStep = shouldReduceMotion ? 3 : step;

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-xl border border-[#2f3238] bg-[#16181c]"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#26292f] bg-[#1a1c20] px-4 py-2.5">
        <span className="flex items-center gap-2 font-mono text-[11px] text-[#a1a8b5]">
          <Terminal className="h-3.5 w-3.5 text-[#1bd96a]" aria-hidden="true" />
          {t.hero.terminalTitle}
        </span>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1bd96a]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1bd96a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1bd96a]" />
            {t.hero.terminalStatus}
          </span>
          <button
            type="button"
            onClick={handleReplay}
            aria-label={t.hero.terminalReplay}
            title={t.hero.terminalReplay}
            className="rounded-md p-1 text-[#a1a8b5] transition-colors hover:bg-[#26292f] hover:text-[#f0f2f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="min-h-[116px] space-y-2 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <div className="flex items-center gap-2 text-[#f0f2f5]">
          <span className="select-none text-[#1bd96a]">&gt;</span>
          <span>{displayCmd}</span>
          {displayStep === 0 && (
            <span className="inline-block h-4 w-1.5 bg-[#1bd96a]" />
          )}
        </div>

        {displayStep >= 2 && (
          <div className="pl-4 text-[#a1a8b5]">{lines[1].text}</div>
        )}

        {displayStep >= 3 && (
          <div className="flex items-center gap-2 pl-4 text-[#1bd96a]">
            <span>✓</span>
            <span>{lines[2].text}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="home"
      className="relative scroll-mt-16 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content Column */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#34363c] bg-[#26292f] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#1bd96a]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[#f0f2f5]">
              {t.hero.label}
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#f0f2f5] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {t.hero.heading}
            </h1>
            <p className="text-base font-semibold text-[#1bd96a] sm:text-lg">
              {t.hero.role}
            </p>
          </div>

          <p className="max-w-[54ch] text-[15px] leading-[1.7] text-[#a1a8b5] sm:text-base">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="mr-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#16181c]"
            >
              <span>{t.hero.exploreProjects}</span>
              <ArrowDownRight
                className={`h-4 w-4 ${isRtl ? "rotate-90" : ""}`}
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <TechLogo iconKey="github" className="h-4 w-4 text-[#f0f2f5]" />
              <span>{t.hero.visitGithub}</span>
              <ArrowUpRight className="h-4 w-4 text-[#a1a8b5]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Platform Workspace Module (Modrinth-style raised surface container) */}
        <div className="rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] lg:col-span-5">
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-[#a1a8b5]">
              {t.hero.visualCaption}
            </span>
            <span dir="ltr" className="font-mono text-[11px] text-[#767f90]">
              @merkavii
            </span>
          </div>

          <AnimatedTerminalWidget />

          {/* Functional Quick-Jump Tiles */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href="#projects"
              className="mr-card mr-card-interactive flex items-center gap-2.5 rounded-xl p-2.5 sm:gap-3 sm:p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1bd96a]/15 text-[#1bd96a] sm:h-9 sm:w-9">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-base font-bold text-[#f0f2f5]">
                  {FEATURED_PROJECTS.length}
                </div>
                <div className="text-[11px] leading-tight text-[#a1a8b5]">
                  {t.hero.statProjects}
                </div>
              </div>
            </a>

            <a
              href="#github"
              className="mr-card mr-card-interactive flex items-center gap-2.5 rounded-xl p-2.5 sm:gap-3 sm:p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#34363c] text-[#f0f2f5] sm:h-9 sm:w-9">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-base font-bold text-[#f0f2f5]">
                  {GITHUB_FALLBACK_DATA.profile.publicRepos}+
                </div>
                <div className="text-[11px] leading-tight text-[#a1a8b5]">
                  {t.hero.statRepos}
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
