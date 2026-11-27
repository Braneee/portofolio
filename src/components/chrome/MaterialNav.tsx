"use client";

import React from "react";
import {
  House,
  SquaresFour,
  Code,
  Briefcase,
  User,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { navigationItems } from "@/data/navigation";
import type { SectionId } from "@/types/portfolio";
import { usePortfolioShell } from "./PortfolioShellProvider";

function NavGlyph({ id, active }: { id: SectionId; active: boolean }) {
  const weight = active ? "bold" : "regular";
  switch (id) {
    case "home":
      return <House size={20} weight={weight} aria-hidden="true" />;
    case "proyek":
      return <SquaresFour size={20} weight={weight} aria-hidden="true" />;
    case "keahlian":
      return <Code size={20} weight={weight} aria-hidden="true" />;
    case "karier":
      return <Briefcase size={20} weight={weight} aria-hidden="true" />;
    case "tentang":
      return <User size={20} weight={weight} aria-hidden="true" />;
  }
}

export function MaterialNav() {
  const { activeSection, locale, scrollToSection } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      aria-label={locale === "id" ? "Menu utama" : "Primary navigation"}
      data-bounds
      className="fixed left-1/2 z-40 flex max-w-[calc(100vw-16px)] -translate-x-1/2 items-center gap-0.5 rounded-[22px] px-1.5 py-1.5 backdrop-blur-md sm:gap-1 sm:px-2.5 sm:py-2"
      style={{
        bottom: "calc(12px + env(safe-area-inset-bottom, 0px))",
        backgroundColor: "var(--nav)",
        boxShadow:
          "0 0 0 1px rgba(var(--ir), 0.1), 0 14px 34px rgba(0, 0, 0, 0.22)",
      }}
    >
      {navigationItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            aria-current={isActive ? "true" : undefined}
            className={`group relative grid min-h-[48px] w-[clamp(56px,17.4vw,80px)] cursor-pointer justify-items-center gap-1 rounded-2xl py-1 text-[10.5px] leading-none transition-colors duration-200 active:scale-[0.97] sm:min-h-[52px] sm:text-[12px] ${
              isActive
                ? "font-extrabold text-[var(--ink)]"
                : "font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
            }`}
          >
            <span className="relative grid h-[28px] w-[46px] place-items-center rounded-2xl sm:h-[32px] sm:w-[56px]">
              {isActive && (
                <motion.span
                  layoutId="m3-active-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 30 }
                  }
                  className="absolute inset-0 rounded-2xl"
                  style={{ backgroundColor: "var(--ind)" }}
                />
              )}
              <span className="relative z-10">
                <NavGlyph id={item.id} active={isActive} />
              </span>
            </span>
            <span className="truncate max-w-full px-0.5">
              {item.label[locale]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
