"use client";

import React, { useState } from "react";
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
      className="scroll-mt-16 border-t border-[#26292f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#2f3238] bg-[#1d1f23] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#1bd96a]">
                {t.contact.eyebrow}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#f0f2f5] sm:text-3xl">
                {t.contact.title}
              </h2>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
                {t.contact.description}
              </p>

              <div className="pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mr-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendEmail}</span>
                </a>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
              {/* GitHub Card */}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-card mr-card-interactive group flex min-w-0 items-center justify-between gap-3 rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] border border-[#34363c] bg-[#1d1f23] text-[#f0f2f5] transition-colors group-hover:text-[#1bd96a]">
                    <TechLogo iconKey="github" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#f0f2f5]">
                      {t.contact.githubLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="truncate font-mono text-xs text-[#a1a8b5]"
                    >
                      {t.contact.githubSubtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#767f90] transition-colors group-hover:text-[#1bd96a]"
                  aria-hidden="true"
                />
              </a>

              {/* Email Card */}
              <div className="mr-card min-w-0 rounded-xl p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] border border-[#1bd96a]/25 bg-[#1bd96a]/12 text-[#1bd96a]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[#f0f2f5] transition-colors group-hover:text-[#1bd96a]">
                        {t.contact.emailLabel}
                      </div>
                      <div
                        dir="ltr"
                        className="truncate font-mono text-xs text-[#a1a8b5]"
                      >
                        {SITE_CONFIG.email}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? t.contact.copiedEmail : t.contact.copyEmail}
                    className="mr-btn-secondary inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#1bd96a]"
                          aria-hidden="true"
                        />
                        <span className="text-[#1bd96a]">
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

              {SITE_CONFIG.linkedinUrl && (
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-card mr-card-interactive flex items-center justify-between rounded-xl p-4"
                >
                  <span className="text-sm font-bold text-[#f0f2f5]">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#a1a8b5]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
