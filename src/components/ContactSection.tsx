"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { TechLogo } from "@/components/icons/TechLogos";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function ContactSection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#121620] p-7 sm:p-12"
        >
          {/* Subtle accent glow inside contact card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-56 w-56 rounded-full opacity-15 blur-[90px]"
            style={{ backgroundColor: "#B6F56A" }}
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7 space-y-4">
              <p className="font-mono text-xs font-medium tracking-widest text-[#B6F56A]">
                {t.contact.eyebrow}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#9298A5]">
                {t.contact.description}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5 flex flex-col gap-3.5">
              {/* GitHub Channel */}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-[#090B10]/85 p-4 transition-all duration-200 hover:border-[#B6F56A]/45 hover:bg-[#0D1018] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#121620] text-[#F5F5F5] transition-colors group-hover:text-[#B6F56A]">
                    <TechLogo iconKey="github" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#F5F5F5]">
                      {t.contact.githubLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="truncate font-mono text-xs text-[#9298A5]"
                    >
                      {t.contact.githubSubtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#9298A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6F56A]"
                  aria-hidden="true"
                />
              </a>

              {/* Email Channel */}
              <div className="min-w-0 rounded-2xl border border-white/[0.09] bg-[#090B10]/85 p-4 transition-all duration-200 hover:border-[#B6F56A]/45">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A] rounded-lg"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#121620] text-[#B6F56A]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#B6F56A] transition-colors">
                        {t.contact.emailLabel}
                      </div>
                      <div
                        dir="ltr"
                        className="truncate font-mono text-xs text-[#9298A5]"
                      >
                        {SITE_CONFIG.email}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copied ? t.contact.copiedEmail : t.contact.copyEmail
                    }
                    className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121620] px-3 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#B6F56A]/45 hover:text-[#B6F56A] sm:w-auto sm:px-2.5 sm:py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B6F56A]" aria-hidden="true" />
                        <span className="text-[#B6F56A]">
                          {t.contact.copiedEmail}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Optional LinkedIn if configured later */}
              {SITE_CONFIG.linkedinUrl && (
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-[#090B10]/85 p-4 transition-all duration-200 hover:border-[#B6F56A]/45"
                >
                  <span className="text-sm font-semibold text-[#F5F5F5]">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9298A5]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
