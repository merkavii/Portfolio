"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
      className="glass-obsidian relative overflow-hidden rounded-2xl"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#A0BDDD]/12 bg-[#080813]/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A0BDDD]/60" />
          <span className="h-2 w-2 rounded-full bg-[#A0BDDD]/35" />
          <span className="h-2 w-2 rounded-full bg-[#A0BDDD]/20" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#8F9BB0]">
            <Terminal className="h-3 w-3 text-[#A0BDDD]" aria-hidden="true" />
            {t.hero.terminalTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A0BDDD]/20 bg-[#A0BDDD]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#A0BDDD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A0BDDD]" />
            {t.hero.terminalStatus}
          </span>
          <button
            type="button"
            onClick={handleReplay}
            aria-label={t.hero.terminalReplay}
            title={t.hero.terminalReplay}
            className="rounded-md p-1 text-[#8F9BB0] transition-colors hover:bg-[#A0BDDD]/10 hover:text-[#F2F5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="min-h-[136px] space-y-2.5 p-5 font-mono text-xs leading-relaxed sm:text-sm">
        <div className="flex items-center gap-2 text-[#F2F5FA]">
          <span className="select-none text-[#A0BDDD]">&gt;</span>
          <span>{displayCmd}</span>
          {displayStep === 0 && (
            <span className="inline-block h-4 w-2 animate-pulse bg-[#A0BDDD]" />
          )}
        </div>

        {displayStep >= 2 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="pl-4 text-[#8F9BB0]"
          >
            {lines[1].text}
          </motion.div>
        )}

        {displayStep >= 3 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 pl-4 text-[#C7DCF2]"
          >
            <span className="text-[#A0BDDD]">✓</span>
            <span>{lines[2].text}</span>
            <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#A0BDDD]/80" />
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Atmospheric Black Iris water droplet backdrop bleeding subtly into #080813 */}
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
          className={`object-cover opacity-55 ${
            isRtl ? "object-left scale-x-[-1]" : "object-right"
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, #080813 18%, rgba(8,8,19,0.82) 52%, rgba(8,8,19,0.28) 100%)"
              : "linear-gradient(90deg, #080813 18%, rgba(8,8,19,0.82) 52%, rgba(8,8,19,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,19,0.65) 0%, rgba(8,8,19,0) 24%, rgba(8,8,19,0) 74%, #080813 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Asymmetrical Typography Column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="space-y-6 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#A0BDDD]/25 bg-[#080813]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A0BDDD]" />
            <span
              dir="ltr"
              className="font-mono text-xs font-medium tracking-wider text-[#A0BDDD]"
            >
              {t.hero.label}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-[#F2F5FA] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
              {t.hero.heading}
            </h1>
            <p className="text-lg font-medium text-[#A0BDDD] sm:text-xl">
              {t.hero.role}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[#B6C2D4] sm:text-lg">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#A0BDDD] px-5 py-3 text-sm font-semibold text-[#080813] transition-all duration-200 hover:bg-[#C7DCF2] hover:shadow-[0_0_28px_rgba(160,189,221,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080813]"
            >
              <span>{t.hero.exploreProjects}</span>
              <ArrowDownRight
                className={`h-4 w-4 transition-transform ${
                  isRtl ? "rotate-90" : ""
                }`}
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#A0BDDD]/22 bg-[#080813]/75 px-5 py-3 text-sm font-medium text-[#F2F5FA] backdrop-blur-md transition-all duration-200 hover:border-[#A0BDDD]/50 hover:bg-[#0D1020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
            >
              <TechLogo iconKey="github" className="h-4 w-4 text-[#F2F5FA]" />
              <span>{t.hero.visitGithub}</span>
              <ArrowUpRight className="h-4 w-4 text-[#8F9BB0]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Asymmetrical Specimen Frame + Floating Terminal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="space-y-4 lg:col-span-5 lg:translate-y-4"
        >
          {/* Minimal specimen metadata plate inspired by the Black Iris card */}
          <div
            dir="ltr"
            className="glass-obsidian rounded-2xl p-5"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#A0BDDD]/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#A0BDDD]">
                {t.hero.visualCaption}
              </span>
              <span className="rounded-full border border-[#A0BDDD]/25 px-2.5 py-0.5 font-mono text-[10px] text-[#C7DCF2]">
                merkavii
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 font-mono text-[11px]">
              <div>
                <div className="text-[#8F9BB0]">FOCUS</div>
                <div className="mt-0.5 text-[#F2F5FA]">ML / RAG</div>
              </div>
              <div>
                <div className="text-[#8F9BB0]">VISION</div>
                <div className="mt-0.5 text-[#F2F5FA]">CLIP • FAISS</div>
              </div>
              <div>
                <div className="text-[#8F9BB0]">SERVING</div>
                <div className="mt-0.5 text-[#A0BDDD]">FastAPI</div>
              </div>
            </div>
          </div>

          <AnimatedTerminalWidget />
        </motion.div>
      </div>
    </section>
  );
}
