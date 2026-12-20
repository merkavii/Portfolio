"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SKILL_CATEGORIES } from "@/data/skills";
import { TechLogo } from "@/components/icons/TechLogos";

export function ExpertiseSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="expertise"
      className="scroll-mt-16 border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
              {t.expertise.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl">
              {t.expertise.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
              {t.expertise.subtitle}
            </p>
          </div>
        </div>

        {/* Categorized Layered Modules (Balanced 3-col grid with clean last row span) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <article
              key={category.id}
              className={`mr-card mr-card-interactive flex flex-col justify-between rounded-2xl p-5 ${
                category.id === "tools" ? "sm:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-[#34363c] bg-[#1d1f23] text-[#1bd96a]">
                      <TechLogo iconKey={category.iconKey} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#f0f2f5]">
                      {category.title[lang]}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#767f90]">
                    0{idx + 1}
                  </span>
                </div>

                <p className="mb-4 text-xs leading-relaxed text-[#a1a8b5]">
                  {category.subtitle[lang]}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill.id}
                    dir="ltr"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#34363c] bg-[#1d1f23] px-3 py-1.5 text-xs font-semibold text-[#f0f2f5] transition-colors hover:border-[#4b505c]"
                  >
                    <TechLogo iconKey={skill.iconKey} className="h-4 w-4 shrink-0" />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
