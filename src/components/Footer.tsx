"use client";

import React from "react";
import { Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { TechLogo } from "@/components/icons/TechLogos";

export function Footer() {
  const { lang, t } = useLanguage();

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#expertise", label: t.nav.expertise },
    { href: "#projects", label: t.nav.projects },
    { href: "#github", label: t.nav.github },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[#26292f] bg-[#16181c] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <a
                href="#home"
                dir="ltr"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#0e6d35] bg-[#1bd96a] font-mono text-xs font-bold text-[#06130b]"
              >
                MH
              </a>
              <span className="text-sm font-bold text-[#f0f2f5]">
                {SITE_CONFIG.name[lang]}
              </span>
            </div>
            <p className="text-xs text-[#a1a8b5]">{t.footer.tagline}</p>
          </div>

          <nav aria-label={t.footer.navigationTitle}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-semibold text-[#a1a8b5] transition-colors hover:text-[#1bd96a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="mr-btn-secondary flex h-9 w-9 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <TechLogo iconKey="github" className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="mr-btn-secondary flex h-9 w-9 items-center justify-center rounded-xl text-[#1bd96a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#26292f] pt-5 text-xs text-[#767f90]">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
