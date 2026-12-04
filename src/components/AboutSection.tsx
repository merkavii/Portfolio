"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Server } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const PILLAR_ICONS = [Cpu, Database, Server];

export function AboutSection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#A0BDDD]/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Editorial Narrative (Open typographic layout, no card wrapper) */}
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-widest text-[#A0BDDD]">
              {t.about.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F2F5FA] sm:text-4xl">
              {t.about.title}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#8F9BB0]">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </div>
          </div>

          {/* Right Open Architectural List with 1px icy hairline dividers */}
          <div className="divide-y divide-[#A0BDDD]/12 border-y border-[#A0BDDD]/12 lg:col-span-7">
            {t.about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="group flex items-start gap-5 py-6 transition-colors duration-200 hover:bg-[#A0BDDD]/[0.025] sm:px-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#A0BDDD]/20 bg-[#0C0E1D] text-[#A0BDDD] transition-colors group-hover:border-[#A0BDDD]/45">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-base font-semibold text-[#F2F5FA] transition-colors group-hover:text-[#A0BDDD]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs text-[#8F9BB0]/60">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#8F9BB0]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
