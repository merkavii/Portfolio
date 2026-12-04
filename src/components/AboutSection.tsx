"use client";

import React from "react";
import { Cpu, Database, Server } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_ICONS = [Cpu, Database, Server];

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Open Editorial Narrative */}
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
              {t.about.eyebrow}
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#EEF2F7] sm:text-3xl">
              {t.about.title}
            </h2>
            <div className="max-w-[46ch] space-y-4 text-[15px] leading-[1.75] text-[#8C98AD]">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </div>
          </div>

          {/* Right Swiss Hairline-Divided List (Zero boxed icon cards) */}
          <div className="divide-y divide-[#A0BDDD]/12 border-y border-[#A0BDDD]/12 lg:col-span-7">
            {t.about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <span className="font-mono text-xs text-[#8C98AD]/70">
                      0{index + 1}
                    </span>
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#A0BDDD]"
                      aria-hidden="true"
                    />
                    <h3 className="text-[15px] font-medium text-[#EEF2F7]">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-[1.7] text-[#8C98AD] sm:col-span-7">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
