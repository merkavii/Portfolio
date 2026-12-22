"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Languages, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { NavRadioSwitch } from "@/components/NavRadioSwitch";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const SECTION_IDS = [
  "home",
  "about",
  "expertise",
  "projects",
  "github",
  "contact",
] as const;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function Navbar() {
  const { lang, isRtl, toggleLanguage, t } = useLanguage();
  const shouldReduceMotion = useSafeReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const programmaticScrollUntilRef = useRef<number>(0);
  const scrollRafRef = useRef<number | null>(null);

  const navItems = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "expertise", label: t.nav.expertise },
    { id: "projects", label: t.nav.projects },
    { id: "github", label: t.nav.github },
    { id: "contact", label: t.nav.contact },
  ];

  const cancelActiveScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", cancelActiveScroll, { passive: true });
    window.addEventListener("touchstart", cancelActiveScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", cancelActiveScroll);
      window.removeEventListener("touchstart", cancelActiveScroll);
      cancelActiveScroll();
    };
  }, [cancelActiveScroll]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < programmaticScrollUntilRef.current) return;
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

  const handleNavClick = useCallback(
    (id: string) => {
      setMobileOpen(false);
      setActiveSection(id);
      cancelActiveScroll();

      const el = document.getElementById(id);
      if (!el) return;

      const headerOffset = 64;
      const targetY =
        id === "home"
          ? 0
          : Math.max(
              0,
              el.getBoundingClientRect().top + window.scrollY - headerOffset
            );

      const startY = window.scrollY;
      const distance = targetY - startY;
      const duration = shouldReduceMotion ? 260 : 540;
      programmaticScrollUntilRef.current = Date.now() + duration + 120;

      if (Math.abs(distance) < 2) {
        window.scrollTo(0, targetY);
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(progress);
        window.scrollTo({ top: startY + distance * eased, behavior: "instant" });

        if (progress < 1) {
          scrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollRafRef.current = null;
        }
      };

      scrollRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelActiveScroll, shouldReduceMotion]
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-150 ${
        scrolled
          ? "border-b border-[#2f3238] bg-[#16181c]/95 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.28)]"
          : "border-b border-[#26292f] bg-[#16181c]/90 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Squircle + Wordmark */}
        <a
          href="#home"
          dir="ltr"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#0e6d35] bg-[#1bd96a] font-mono text-sm font-bold text-[#06130b] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-150 group-hover:scale-105">
            MH
          </span>
          <span className="text-base font-bold tracking-tight text-[#f0f2f5]">
            {SITE_CONFIG.brand}
          </span>
        </a>

        {/* Uiverse.io Radio Switch Adapted for Smooth Site Navigation */}
        <NavRadioSwitch
          items={navItems}
          activeId={activeSection}
          isRtl={isRtl}
          onSelect={handleNavClick}
        />

        {/* Right Controls: Explore CTA + Language Switcher + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("projects");
            }}
            className="mr-btn-primary hidden items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold lg:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.quickJump}</span>
          </a>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.toggleLabel}
            className="mr-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
          >
            <Languages className="h-3.5 w-3.5 text-[#1bd96a]" aria-hidden="true" />
            <span className={lang === "en" ? "text-[#1bd96a]" : "text-[#a1a8b5]"}>
              EN
            </span>
            <span className="text-[#42444a]">/</span>
            <span className={lang === "fa" ? "text-[#1bd96a]" : "text-[#a1a8b5]"}>
              FA
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="mr-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-xl md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1bd96a]"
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
            transition={{ duration: 0.16 }}
            className="overflow-hidden border-t border-[#2c2f36] bg-[#1d1f23] md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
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
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#26292f] text-[#1bd96a] border border-[#34363c]"
                          : "text-[#a1a8b5] hover:bg-[#26292f] hover:text-[#f0f2f5]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#1bd96a]" />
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
