"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, X } from "lucide-react";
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
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#090B10]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-[#090B10]/50 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          dir="ltr"
          className="group inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A] rounded-md px-1"
        >
          <span>{SITE_CONFIG.brand.slice(0, 2)}</span>
          <span className="text-[#B6F56A] transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A] ${
                    isActive
                      ? "text-[#F5F5F5]"
                      : "text-[#9298A5] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#B6F56A]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Switcher + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.toggleLabel}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#121620] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#B6F56A]/50 hover:bg-[#171C29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
          >
            <Languages className="h-3.5 w-3.5 text-[#B6F56A]" aria-hidden="true" />
            <span
              className={
                lang === "en" ? "text-[#B6F56A] font-semibold" : "text-[#9298A5]"
              }
            >
              EN
            </span>
            <span className="text-white/20">/</span>
            <span
              className={
                lang === "fa" ? "text-[#B6F56A] font-semibold" : "text-[#9298A5]"
              }
            >
              FA
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121620] text-[#F5F5F5] transition-colors hover:border-white/20 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6F56A]"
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
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#090B10]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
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
                      className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#121620] text-[#B6F56A] border border-[#B6F56A]/25"
                          : "text-[#9298A5] hover:bg-[#121620] hover:text-[#F5F5F5]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B6F56A]" />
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
