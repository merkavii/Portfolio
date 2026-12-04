"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TECH_STACK_NODES } from "@/data/skills";
import { TechLogo } from "@/components/icons/TechLogos";
import type { TechStackNode } from "@/types/portfolio";

type LayerFilter = "all" | TechStackNode["layer"];

export function TechStackVisualSection() {
  const { lang, t } = useLanguage();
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
      className="border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
              {t.techStack.eyebrow}
            </p>
            <h2
              id="tech-stack-heading"
              className="text-2xl font-medium tracking-[-0.025em] text-[#EEF2F7] sm:text-3xl"
            >
              {t.techStack.title}
            </h2>
            <p className="max-w-[52ch] text-[15px] leading-[1.7] text-[#8C98AD]">
              {t.techStack.subtitle}
            </p>
          </div>

          {/* Focused 3D Obsidian Liquid Ribbon Strip */}
          <div className="relative h-28 overflow-hidden rounded-sm border border-[#A0BDDD]/16 bg-[#080813] lg:col-span-6 sm:h-32">
            <Image
              src="/images/obsidian-ripple.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              aria-hidden="true"
              className="object-cover opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080813]/75 via-transparent to-[#080813]/30"
            />
          </div>
        </div>

        {/* Minimal Architectural Underline Tabs */}
        <div
          role="tablist"
          aria-label={t.techStack.title}
          className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#A0BDDD]/12"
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
                className={`relative pb-3 text-xs font-medium tracking-wide transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD] ${
                  isSelected
                    ? "text-[#EEF2F7]"
                    : "text-[#8C98AD] hover:text-[#EEF2F7]"
                }`}
              >
                {tab.label}
                {isSelected && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#A0BDDD]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Flat Swiss Architectural Grid (Zero nested rounded glass cards) */}
        <div className="grid grid-cols-2 border-t border-l border-[#A0BDDD]/12 sm:grid-cols-3 md:grid-cols-4">
          {visibleNodes.map((node) => (
            <div
              key={node.id}
              className="group flex flex-col justify-between border-r border-b border-[#A0BDDD]/12 bg-[#080813] p-4 transition-colors duration-150 hover:bg-[#0C0F20]"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <TechLogo
                  iconKey={node.iconKey}
                  className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:scale-105"
                />
                <span className="h-1 w-1 bg-[#A0BDDD]/30 transition-colors group-hover:bg-[#A0BDDD]" />
              </div>

              <div>
                <h3
                  dir="ltr"
                  className={`text-sm font-medium text-[#EEF2F7] ${
                    lang === "fa" ? "text-right" : "text-left"
                  }`}
                >
                  {node.name}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#8C98AD]">
                  {node.role[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
