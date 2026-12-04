"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { SKILL_CATEGORIES } from "@/data/skills";
import { TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function ExpertiseSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();

  return (
    <section
      id="expertise"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-12 max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#B6F56A]">
            {t.expertise.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            {t.expertise.title}
          </h2>
          <p className="text-base leading-relaxed text-[#9298A5]">
            {t.expertise.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121620] p-6 transition-all duration-200 hover:border-[#B6F56A]/35 hover:bg-[#151A26] ${
                category.id === "tools" ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D1018] text-[#B6F56A] transition-colors group-hover:border-[#B6F56A]/35">
                    <TechLogo iconKey={category.iconKey} className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F5]">
                    {category.title[lang]}
                  </h3>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-[#9298A5]">
                  {category.subtitle[lang]}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill.id}
                    dir="ltr"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#090B10]/80 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors group-hover:border-white/[0.14]"
                  >
                    <TechLogo iconKey={skill.iconKey} className="h-4 w-4 shrink-0" />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
