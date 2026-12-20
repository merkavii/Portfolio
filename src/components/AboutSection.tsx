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
      className="scroll-mt-16 border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
              {t.about.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl">
              {t.about.title}
            </h2>
            <div className="max-w-[46ch] space-y-3.5 text-[15px] leading-[1.7] text-[#a1a8b5]">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </div>
          </div>

          {/* Right Modrinth-style Layered Feature Cards */}
          <div className="grid gap-3.5 lg:col-span-7">
            {t.about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="mr-card mr-card-interactive flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#1bd96a]/25 bg-[#1bd96a]/12 text-[#1bd96a]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-bold text-[#f0f2f5]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#767f90]">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#a1a8b5]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
