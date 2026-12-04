"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { TechLogo } from "@/components/icons/TechLogos";

export function ContactSection() {
  const { t } = useLanguage();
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
      className="scroll-mt-16 border-t border-[#A0BDDD]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Editorial Contact & Hairline Channels (No giant glass box) */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A0BDDD]">
                {t.contact.eyebrow}
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#EEF2F7] sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="max-w-[50ch] text-[15px] leading-[1.7] text-[#8C98AD]">
                {t.contact.description}
              </p>
            </div>

            <div className="divide-y divide-[#A0BDDD]/14 border-y border-[#A0BDDD]/14">
              {/* GitHub Row */}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-4 py-5 transition-colors duration-150 hover:bg-[#A0BDDD]/[0.025] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD] sm:px-2"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <TechLogo
                    iconKey="github"
                    className="h-5 w-5 shrink-0 text-[#A0BDDD]"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#EEF2F7] transition-colors group-hover:text-[#A0BDDD]">
                      {t.contact.githubLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="truncate font-mono text-xs text-[#8C98AD]"
                    >
                      {t.contact.githubSubtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8C98AD] transition-colors group-hover:text-[#A0BDDD]"
                  aria-hidden="true"
                />
              </a>

              {/* Email Row */}
              <div className="flex min-w-0 flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
                >
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#A0BDDD]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[#EEF2F7] transition-colors group-hover:text-[#A0BDDD]">
                      {t.contact.emailLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="truncate font-mono text-xs text-[#8C98AD]"
                    >
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? t.contact.copiedEmail : t.contact.copyEmail}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-sm border border-[#A0BDDD]/25 px-3.5 py-2 text-xs font-medium text-[#EEF2F7] transition-colors duration-150 hover:border-[#A0BDDD] hover:bg-[#A0BDDD]/10 sm:w-auto focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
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

              {/* Optional LinkedIn if configured later */}
              {SITE_CONFIG.linkedinUrl && (
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:bg-[#A0BDDD]/[0.025] sm:px-2"
                >
                  <span className="text-sm font-medium text-[#EEF2F7]">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#8C98AD]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right Gallery Print Plate: Clean Frozen Crystal Artwork */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/11] overflow-hidden rounded-sm border border-[#A0BDDD]/18 bg-[#080813]">
              <Image
                src="/images/frozen-crystal.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                aria-hidden="true"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#080813]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
