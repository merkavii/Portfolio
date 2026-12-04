"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";

const SECTION_IDS = [
  "home",
  "about",
  "expertise",
  "projects",
  "github",
  "contact",
] as const;

export function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "expertise", label: t.nav.expertise },
    { id: "projects", label: t.nav.projects },
    { id: "github", label: t.nav.github },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#A0BDDD]/14 bg-[#080813]/90 backdrop-blur-md"
          : "border-b border-[#A0BDDD]/8 bg-[#080813]/70 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          dir="ltr"
          className="inline-flex items-baseline text-lg font-semibold tracking-[-0.03em] text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
        >
          <span>{SITE_CONFIG.brand.slice(0, 2)}</span>
          <span className="text-[#A0BDDD]">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative py-4 text-[13px] font-medium tracking-[0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD] ${
                    isActive
                      ? "text-[#EEF2F7]"
                      : "text-[#8C98AD] hover:text-[#EEF2F7]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#A0BDDD]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Crisp EN / FA text switcher + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.toggleLabel}
            className="inline-flex items-center gap-1.5 border border-[#A0BDDD]/20 px-2.5 py-1 font-mono text-[11px] tracking-wider text-[#8C98AD] transition-colors duration-150 hover:border-[#A0BDDD]/50 hover:text-[#EEF2F7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
          >
            <span className={lang === "en" ? "font-semibold text-[#A0BDDD]" : ""}>
              EN
            </span>
            <span className="text-[#A0BDDD]/30">/</span>
            <span className={lang === "fa" ? "font-semibold text-[#A0BDDD]" : ""}>
              FA
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#A0BDDD]/20 text-[#EEF2F7] transition-colors hover:border-[#A0BDDD]/50 md:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A0BDDD]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-[#A0BDDD]/12 bg-[#080813]/98 md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col divide-y divide-[#A0BDDD]/8 px-4 py-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#A0BDDD]"
                          : "text-[#8C98AD] hover:text-[#EEF2F7]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 bg-[#A0BDDD]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
