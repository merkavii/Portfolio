"use client";

import React, { useEffect, useState } from "react";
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
      className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121620]/95 shadow-2xl shadow-black/50 backdrop-blur-md"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0D1018] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#9298A5]">
            <Terminal className="h-3 w-3 text-[#B6F56A]" aria-hidden="true" />
            {t.hero.terminalTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B6F56A]/10 px-2 py-0.5 font-mono text-[10px] text-[#B6F56A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6F56A] animate-pulse" />
            {t.hero.terminalStatus}
          </span>
          <button
            type="button"
            onClick={handleReplay}
            aria-label={t.hero.terminalReplay}
            title={t.hero.terminalReplay}
            className="rounded-md p-1 text-[#9298A5] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="space-y-2.5 p-5 font-mono text-xs sm:text-sm leading-relaxed min-h-[144px]">
        <div className="flex items-center gap-2 text-[#F5F5F5]">
          <span className="text-[#B6F56A] select-none">&gt;</span>
          <span>{displayCmd}</span>
          {displayStep === 0 && (
            <span className="inline-block h-4 w-2 bg-[#B6F56A] animate-pulse" />
          )}
        </div>

        {displayStep >= 2 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-[#9298A5] pl-4"
          >
            {lines[1].text}
          </motion.div>
        )}

        {displayStep >= 3 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 pl-4 text-[#B6F56A]"
          >
            <span className="text-[#B6F56A]">✓</span>
            <span>{lines[2].text}</span>
            <span className="inline-block h-3.5 w-1.5 bg-[#B6F56A]/80 animate-pulse" />
          </motion.div>
        )}
      </div>
    </div>
  );
}

function NeuralVectorGraphic() {
  const shouldReduceMotion = useSafeReducedMotion();
  const { t } = useLanguage();

  const nodes = [
    { x: 56, y: 58, r: 5, accent: false },
    { x: 56, y: 120, r: 5, accent: true },
    { x: 56, y: 182, r: 5, accent: false },
    { x: 162, y: 46, r: 5.5, accent: false },
    { x: 162, y: 100, r: 6.5, accent: true },
    { x: 162, y: 152, r: 5.5, accent: false },
    { x: 162, y: 200, r: 4.5, accent: false },
    { x: 274, y: 78, r: 6, accent: true },
    { x: 274, y: 158, r: 6, accent: false },
    { x: 368, y: 118, r: 7.5, accent: true },
  ];

  const edges = [
    [0, 3],
    [0, 4],
    [1, 3],
    [1, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 7],
    [4, 7],
    [4, 8],
    [5, 7],
    [5, 8],
    [6, 8],
    [7, 9],
    [8, 9],
  ];

  return (
    <div
      dir="ltr"
      className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121620]/75 p-4 backdrop-blur-sm"
    >
      <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#9298A5]">
        <span>{t.hero.visualCaption}</span>
        <span className="text-[#B6F56A]">512-D • L2</span>
      </div>

      <svg
        viewBox="0 0 420 236"
        className="h-auto w-full"
        role="img"
        aria-label="Abstract neural inference graph visualization"
      >
        <defs>
          <radialGradient id="heroNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B6F56A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B6F56A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle geometric coordinate rings */}
        <circle
          cx="210"
          cy="118"
          r="94"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeDasharray="3 5"
        />
        <circle
          cx="210"
          cy="118"
          r="52"
          fill="none"
          stroke="rgba(182,245,106,0.08)"
          strokeDasharray="2 4"
        />

        {/* Connections */}
        {edges.map(([fromIdx, toIdx], idx) => {
          const a = nodes[fromIdx];
          const b = nodes[toIdx];
          const isHighlight = a.accent && b.accent;
          return (
            <motion.line
              key={`${fromIdx}-${toIdx}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={
                isHighlight
                  ? "rgba(182, 245, 106, 0.55)"
                  : "rgba(146, 152, 165, 0.22)"
              }
              strokeWidth={isHighlight ? 1.6 : 1}
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: idx * 0.03 }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node, idx) => (
          <g key={idx}>
            {node.accent && (
              <circle cx={node.x} cy={node.y} r={node.r * 3} fill="url(#heroNodeGlow)" />
            )}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.accent ? "#B6F56A" : "#1E2536"}
              stroke={node.accent ? "#B6F56A" : "#9298A5"}
              strokeWidth="1.4"
              animate={
                shouldReduceMotion
                  ? undefined
                  : node.accent
                  ? { scale: [1, 1.12, 1] }
                  : undefined
              }
              transition={
                node.accent
                  ? {
                      duration: 3.2,
                      repeat: Infinity,
                      delay: idx * 0.25,
                      ease: "easeInOut",
                    }
                  : undefined
              }
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroSection() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();

  return (
    <section
      id="home"
      className="relative scroll-mt-20 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Text Content */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B6F56A]/25 bg-[#B6F56A]/10 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#B6F56A]" />
            <span
              dir="ltr"
              className="font-mono text-xs font-medium tracking-wider text-[#B6F56A]"
            >
              {t.hero.label}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              {t.hero.heading}
            </h1>
            <p className="text-lg font-medium text-[#B6F56A] sm:text-xl">
              {t.hero.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[#9298A5] sm:text-lg">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B6F56A] px-5 py-3 text-sm font-semibold text-[#090B10] transition-all duration-200 hover:bg-[#c8fa89] hover:shadow-[0_0_24px_rgba(182,245,106,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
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
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#121620] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#B6F56A]/45 hover:bg-[#171C29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
            >
              <TechLogo iconKey="github" className="h-4 w-4 text-[#F5F5F5]" />
              <span>{t.hero.visitGithub}</span>
              <ArrowUpRight className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Bespoke Neural Vector Graphic + Interactive Terminal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 space-y-4"
        >
          <NeuralVectorGraphic />
          <AnimatedTerminalWidget />
        </motion.div>
      </div>
    </section>
  );
}
