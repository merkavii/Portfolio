"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { TECH_STACK_NODES } from "@/data/skills";
import { TechLogo } from "@/components/icons/TechLogos";
import type { TechStackNode } from "@/types/portfolio";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

type LayerFilter = "all" | TechStackNode["layer"];

export function TechStackVisualSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [activeLayer, setActiveLayer] = useState<LayerFilter>("all");

  const layerTabs: { key: LayerFilter; label: string }[] = [
    { key: "all", label: lang === "fa" ? "همه لایه‌ها" : "All Layers" },
    { key: "core", label: t.techStack.layers.core },
    { key: "ml", label: t.techStack.layers.ml },
    { key: "vision-nlp", label: t.techStack.layers["vision-nlp"] },
    { key: "backend-tools", label: t.techStack.layers["backend-tools"] },
  ];

  const visibleNodes =
    activeLayer === "all"
      ? TECH_STACK_NODES
      : TECH_STACK_NODES.filter((node) => node.layer === activeLayer);

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="border-t border-[#A0BDDD]/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-[#A0BDDD]">
              {t.techStack.eyebrow}
            </p>
            <h2
              id="tech-stack-heading"
              className="text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl"
            >
              {t.techStack.title}
            </h2>
            <p className="text-base leading-relaxed text-[#8F9BB0]">
              {t.techStack.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label={t.techStack.title}
          className="mb-8 flex flex-wrap gap-2"
        >
          {layerTabs.map((tab) => {
            const isSelected = activeLayer === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveLayer(tab.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD] ${
                  isSelected
                    ? "bg-[#A0BDDD] font-semibold text-[#080813]"
                    : "border border-[#A0BDDD]/15 bg-[#0C0E1D]/70 text-[#8F9BB0] hover:border-[#A0BDDD]/40 hover:text-[#F2F5FA]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Visual Matrix over subtle dark obsidian liquid wave */}
        <div className="relative overflow-hidden rounded-3xl border border-[#A0BDDD]/14 bg-[#080813] p-5 sm:p-7">
          <Image
            src="/images/obsidian-ripple.jpg"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            aria-hidden="true"
            className="pointer-events-none object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#080813]/70"
          />

          <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {visibleNodes.map((node) => (
              <motion.div
                key={node.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#A0BDDD]/12 bg-[#080813]/75 p-4 backdrop-blur-md transition-all duration-200 hover:border-[#A0BDDD]/40 hover:bg-[#0D1124]/85"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A0BDDD]/14 bg-[#0C0E1D] transition-transform duration-200 group-hover:scale-105">
                    <TechLogo iconKey={node.iconKey} className="h-5 w-5" />
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A0BDDD]/25 transition-colors group-hover:bg-[#A0BDDD]" />
                </div>

                <div>
                  <h3
                    dir="ltr"
                    className={`text-sm font-semibold text-[#F2F5FA] ${
                      lang === "fa" ? "text-right" : "text-left"
                    }`}
                  >
                    {node.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#8F9BB0]">
                    {node.role[lang]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
