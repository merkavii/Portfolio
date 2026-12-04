"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, RotateCcw, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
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
        timer2 = setTimeout(() => setStep(2), 450);
        timer3 = setTimeout(() => setStep(3), 1050);
      }
    }, 42);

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
      className="surface-frosted rounded-md"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#A0BDDD]/12 px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-[11px] text-[#8C98AD]">
          <Terminal className="h-3 w-3 text-[#A0BDDD]" aria-hidden="true" />
          {t.hero.terminalTitle}
        </span>

        <button
          type="button"
          onClick={handleReplay}
          aria-label={t.hero.terminalReplay}
          title={t.hero.terminalReplay}
          className="p-1 text-[#8C98AD] transition-colors hover:text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Terminal Body */}
      <div className="min-h-[112px] space-y-2 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <div className="flex items-center gap-2 text-[#EEF2F7]">
          <span className="select-none text-[#A0BDDD]">&gt;</span>
          <span>{displayCmd}</span>
          {displayStep === 0 && (
            <span className="inline-block h-3.5 w-1.5 bg-[#A0BDDD]" />
          )}
        </div>

        {displayStep >= 2 && (
          <div className="pl-4 text-[#8C98AD]">{lines[1].text}</div>
        )}

        {displayStep >= 3 && (
          <div className="flex items-center gap-2 pl-4 text-[#C5DAF0]">
            <span className="text-[#A0BDDD]">✓</span>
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
      className="relative scroll-mt-16 overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle Black Iris water droplet backdrop integrated asymmetrically */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/images/black-iris-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover opacity-45 ${
            isRtl ? "object-left scale-x-[-1]" : "object-right"
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, #080813 24%, rgba(8,8,19,0.86) 58%, rgba(8,8,19,0.38) 100%)"
              : "linear-gradient(90deg, #080813 24%, rgba(8,8,19,0.86) 58%, rgba(8,8,19,0.38) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,19,0.5) 0%, rgba(8,8,19,0) 20%, rgba(8,8,19,0) 72%, #080813 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="space-y-7 lg:col-span-7">
          <p
            dir="ltr"
            className={`font-mono text-xs tracking-[0.18em] text-[#A0BDDD] ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            {t.hero.label}
          </p>

          <div className="space-y-3">
            <h1 className="text-4xl font-medium tracking-[-0.035em] text-[#EEF2F7] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {t.hero.heading}
            </h1>
            <p className="text-base font-normal tracking-[-0.01em] text-[#A0BDDD] sm:text-lg">
              {t.hero.role}
            </p>
          </div>

          <p className="max-w-[52ch] text-[15px] leading-[1.75] text-[#B8C3D6] sm:text-base">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-sm bg-[#A0BDDD] px-5 py-2.5 text-sm font-medium text-[#080813] transition-colors duration-150 hover:bg-[#C5DAF0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080813]"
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
              className="inline-flex items-center gap-2 rounded-sm border border-[#A0BDDD]/25 bg-[#080813]/70 px-5 py-2.5 text-sm font-medium text-[#EEF2F7] transition-colors duration-150 hover:border-[#A0BDDD]/60 hover:bg-[#0D1020] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
            >
              <TechLogo iconKey="github" className="h-4 w-4 text-[#EEF2F7]" />
              <span>{t.hero.visitGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8C98AD]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Clean Interactive Terminal Widget */}
        <div className="lg:col-span-5">
          <AnimatedTerminalWidget />
        </div>
      </div>
    </section>
  );
}
