"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { TECH_STACK_NODES } from "@/data/skills";
import { TechLogo } from "@/components/icons/TechLogos";
import type { TechStackNode } from "@/types/portfolio";

type LayerFilter = "all" | TechStackNode["layer"];

export function TechStackVisualSection() {
  const { lang, t } = useLanguage();
  const [activeLayer, setActiveLayer] = useState<LayerFilter>("all");

  const layerTabs: { key: LayerFilter; label: string }[] = [
    { key: "all", label: t.techStack.allLayers },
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
      className="border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
              {t.techStack.eyebrow}
            </p>
            <h2
              id="tech-stack-heading"
              className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl"
            >
              {t.techStack.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
              {t.techStack.subtitle}
            </p>
          </div>
        </div>

        {/* Modrinth Platform Container */}
        <div className="rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-4 sm:p-5">
          {/* Sliding NavTabs */}
          <div
            role="tablist"
            aria-label={t.techStack.title}
            className="mb-5 flex flex-wrap gap-1.5 border-b border-[#2c2f36] pb-4"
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
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a] ${
                    isSelected
                      ? "text-[#06130b]"
                      : "text-[#a1a8b5] hover:bg-[#26292f] hover:text-[#f0f2f5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="stack-layer-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#1bd96a] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Crisp Technology Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {visibleNodes.map((node) => (
              <div
                key={node.id}
                className="mr-card mr-card-interactive flex flex-col justify-between rounded-xl p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#34363c] bg-[#1d1f23]">
                    <TechLogo iconKey={node.iconKey} className="h-5 w-5" />
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#42444a]" />
                </div>

                <div>
                  <h3
                    dir="ltr"
                    className={`text-sm font-bold text-[#f0f2f5] ${
                      lang === "fa" ? "text-right" : "text-left"
                    }`}
                  >
                    {node.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#a1a8b5]">
                    {node.role[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
