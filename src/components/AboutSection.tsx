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
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-medium tracking-widest text-[#B6F56A]">
              {t.about.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              {t.about.title}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#9298A5]">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </div>
          </div>

          {/* Right Engineering Pillars */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {t.about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl border border-white/[0.08] bg-[#121620] p-5 transition-all duration-200 hover:border-[#B6F56A]/35 hover:bg-[#151A26]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B6F56A]/20 bg-[#B6F56A]/10 text-[#B6F56A] transition-colors group-hover:bg-[#B6F56A]/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-[#F5F5F5]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9298A5]">
                        {pillar.description}
                      </p>
                    </div>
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
