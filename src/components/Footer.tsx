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
    <footer className="border-t border-[#A0BDDD]/10 bg-[#080813] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand & Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <a
                href="#home"
                dir="ltr"
                className="text-xl font-bold tracking-tight text-[#F2F5FA]"
              >
                MH<span className="text-[#A0BDDD]">.</span>
              </a>
              <span className="text-[#A0BDDD]/25">|</span>
              <span className="text-sm font-medium text-[#F2F5FA]">
                {SITE_CONFIG.name[lang]}
              </span>
            </div>
            <p className="text-xs text-[#8F9BB0]">{t.footer.tagline}</p>
          </div>

          {/* Navigation Links */}
          <nav aria-label={t.footer.navigationTitle}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded text-xs font-medium text-[#8F9BB0] transition-colors hover:text-[#F2F5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A0BDDD]/15 bg-[#0C0E1D] text-[#8F9BB0] transition-colors hover:border-[#A0BDDD]/45 hover:text-[#F2F5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
            >
              <TechLogo iconKey="github" className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A0BDDD]/15 bg-[#0C0E1D] text-[#8F9BB0] transition-colors hover:border-[#A0BDDD]/45 hover:text-[#A0BDDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A0BDDD]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#A0BDDD]/10 pt-6 text-xs text-[#8F9BB0]/80">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
