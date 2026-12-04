"use client";

import React, { useState } from "react";
import Image from "next/image";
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
      className="relative scroll-mt-20 overflow-hidden border-t border-[#A0BDDD]/10 py-24 sm:py-32"
    >
      {/* Signature Frozen ice crystal backdrop matching the reference image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/images/frozen-crystal.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #080813 0%, rgba(8,8,19,0.42) 32%, rgba(8,8,19,0.42) 68%, #080813 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="glass-frozen relative overflow-hidden rounded-3xl p-6 sm:p-11"
        >
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Dark high-contrast typography on the Frozen frosted card */}
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#080813]/20 bg-[#080813]/10 px-3 py-1">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#080813]">
                  {t.contact.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#080813] sm:text-4xl">
                {t.contact.title}
              </h2>

              <p className="max-w-lg text-base leading-relaxed text-[#080813]/80">
                {t.contact.description}
              </p>
            </div>

            {/* Deep Obsidian Action Channels inside the Frozen surface */}
            <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-6">
              {/* GitHub Channel */}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#080813]/15 bg-[#080813]/90 p-4 text-[#F2F5FA] transition-all duration-200 hover:bg-[#080813] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080813]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#A0BDDD]/20 bg-[#0D1020] text-[#F2F5FA] transition-colors group-hover:text-[#A0BDDD]">
                    <TechLogo iconKey="github" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#F2F5FA]">
                      {t.contact.githubLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="truncate font-mono text-xs text-[#8F9BB0]"
                    >
                      {t.contact.githubSubtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8F9BB0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A0BDDD]"
                  aria-hidden="true"
                />
              </a>

              {/* Email Channel */}
              <div className="min-w-0 rounded-2xl border border-[#080813]/15 bg-[#080813]/90 p-4 text-[#F2F5FA] transition-all duration-200 hover:bg-[#080813]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#A0BDDD]/20 bg-[#0D1020] text-[#A0BDDD]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#F2F5FA] transition-colors group-hover:text-[#A0BDDD]">
                        {t.contact.emailLabel}
                      </div>
                      <div
                        dir="ltr"
                        className="truncate font-mono text-xs text-[#8F9BB0]"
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
                    className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#A0BDDD]/22 bg-[#0D1020] px-3 py-2 text-xs font-medium text-[#F2F5FA] transition-colors hover:border-[#A0BDDD]/55 hover:text-[#A0BDDD] sm:w-auto sm:px-3 sm:py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#A0BDDD]"
                          aria-hidden="true"
                        />
                        <span className="text-[#A0BDDD]">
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
                  className="group flex items-center justify-between rounded-2xl border border-[#080813]/15 bg-[#080813]/90 p-4 text-[#F2F5FA] transition-all duration-200 hover:bg-[#080813]"
                >
                  <span className="text-sm font-semibold">LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8F9BB0]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
