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
      className="scroll-mt-16 border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
              {t.expertise.eyebrow}
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#EEF2F7] sm:text-3xl">
              {t.expertise.title}
            </h2>
          </div>
          <p className="max-w-[54ch] text-[15px] leading-[1.7] text-[#8C98AD] lg:col-span-7">
            {t.expertise.subtitle}
          </p>
        </div>

        {/* Unboxed Swiss Index Rows — Zero rounded cards or bordered chip clutter */}
        <div className="divide-y divide-[#A0BDDD]/12 border-y border-[#A0BDDD]/12">
          {SKILL_CATEGORIES.map((category, idx) => (
            <article
              key={category.id}
              className="grid gap-5 py-6 transition-colors duration-150 hover:bg-[#A0BDDD]/[0.02] lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              {/* Category Identity */}
              <div className="flex items-start gap-4 lg:col-span-5">
                <span className="mt-1 font-mono text-xs text-[#8C98AD]/70">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <TechLogo
                      iconKey={category.iconKey}
                      className="h-4 w-4 shrink-0 text-[#A0BDDD]"
                    />
                    <h3 className="text-base font-medium text-[#EEF2F7]">
                      {category.title[lang]}
                    </h3>
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[#8C98AD]">
                    {category.subtitle[lang]}
                  </p>
                </div>
              </div>

              {/* Clean Borderless Technology Flow */}
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-7">
                {category.items.map((skill) => (
                  <li
                    key={skill.id}
                    dir="ltr"
                    className="inline-flex items-center gap-2 text-sm font-normal text-[#DCE4F0]"
                  >
                    <TechLogo
                      iconKey={skill.iconKey}
                      className="h-4 w-4 shrink-0 opacity-90"
                    />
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
