"use client";

import React from "react";
import {
  GithubLogo,
  LinkedinLogo,
  MapPin,
  Moon,
  Sun,
  Translate,
} from "@phosphor-icons/react";
import { developerProfile } from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { usePortfolioShell } from "./PortfolioShellProvider";

export function TopChrome() {
  const {
    theme,
    locale,
    mounted,
    toggleTheme,
    toggleLocale,
    scrollToSection,
  } = usePortfolioShell();
  const isLight = mounted && theme === "light";
  const t = uiStrings[locale];

  const pillSurfaceStyle: React.CSSProperties = {
    backgroundColor: "var(--nav)",
    boxShadow:
      "0 0 0 1px rgba(var(--ir), 0.14), 0 8px 22px rgba(0, 0, 0, 0.16)",
  };

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
      style={{
        paddingTop: "calc(12px + env(safe-area-inset-top, 0px))",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:px-8 lg:px-14">
      {/* Top-Left: Brand Logo/Name + Domicile (Brebes, Indonesia) aligned side-by-side */}
      <div className="pointer-events-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          data-bounds
          onClick={() => scrollToSection("home")}
          aria-label={`${developerProfile.fullName}, ${t.backToTopAria}`}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-2.5 py-1 text-[13px] font-bold tracking-[-0.01em] text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.98] sm:min-h-[44px] sm:gap-2.5 sm:px-3.5 sm:py-1.5 sm:text-[14.5px]"
          style={pillSurfaceStyle}
        >
          <svg
            viewBox="24 8 48 80"
            aria-hidden="true"
            className="block h-[24px] w-[15px] shrink-0 overflow-visible sm:h-[32px] sm:w-[19px]"
          >
            <rect
              x="29"
              y="12"
              width="38"
              height="72"
              rx="9"
              strokeWidth="4"
              style={{ stroke: "var(--lf)", fill: "none" }}
            />
            <circle cx="48" cy="19" r="2.4" style={{ fill: "var(--lf)" }} />
            <path
              d="M56.8 42.6A11.5 11.5 0 1 0 59.5 50H50"
              strokeWidth="5.8"
              style={{ stroke: "var(--lg)", fill: "none" }}
            />
            <rect
              x="43"
              y="78"
              width="10"
              height="2.5"
              rx="1.25"
              style={{ fill: "var(--lf)" }}
            />
          </svg>
          <span className="md:hidden">{developerProfile.shortMobileName}</span>
          <span className="hidden md:inline">{developerProfile.fullName}</span>

          {/* Compact inline domicile on small mobile screens */}
          <span
            aria-hidden="true"
            className="h-3.5 w-[1px] bg-[var(--mut)]/35 sm:hidden"
          />
          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--mut)] sm:hidden">
            <MapPin
              size={12}
              weight="bold"
              className="shrink-0 text-[var(--hl)]"
              aria-hidden="true"
            />
            <span>Brebes</span>
          </span>
        </button>

        {/* Dedicated side-by-side Domicile pill on sm+ screens */}
        <div
          data-bounds
          className="hidden min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold text-[var(--ink)] backdrop-blur-md sm:inline-flex"
          style={pillSurfaceStyle}
        >
          <MapPin
            size={15}
            weight="bold"
            className="shrink-0 text-[var(--hl)]"
            aria-hidden="true"
          />
          <span>{developerProfile.location}</span>
        </div>
      </div>

      {/* Top-Right: LinkedIn + GitHub + Language Switch + Theme Switch */}
      <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <a
          href={developerProfile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-bounds
          aria-label="LinkedIn Gibran Rais Hilmy Iskandar"
          className="inline-flex h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold text-[var(--ink)] no-underline backdrop-blur-md transition-transform duration-200 hover:text-[var(--hl)] active:scale-[0.96] sm:h-[44px] lg:px-3.5"
          style={pillSurfaceStyle}
        >
          <LinkedinLogo size={18} weight="bold" aria-hidden="true" />
          <span className="hidden lg:inline">LinkedIn</span>
        </a>

        <a
          href={developerProfile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-bounds
          aria-label="GitHub Gibran Rais Hilmy Iskandar"
          className="inline-flex h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold text-[var(--ink)] no-underline backdrop-blur-md transition-transform duration-200 hover:text-[var(--hl)] active:scale-[0.96] sm:h-[44px] lg:px-3.5"
          style={pillSurfaceStyle}
        >
          <GithubLogo size={18} weight="bold" aria-hidden="true" />
          <span className="hidden lg:inline">GitHub</span>
        </a>

        <button
          type="button"
          data-bounds
          onClick={toggleLocale}
          aria-label={t.switchLangAria}
          className="inline-flex h-[40px] cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-bold tracking-[0.02em] text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.96] sm:h-[44px] sm:gap-1.5 sm:px-3.5 sm:text-[13px]"
          style={pillSurfaceStyle}
        >
          <Translate size={15} weight="bold" aria-hidden="true" />
          <span>{locale.toUpperCase()}</span>
        </button>

        <button
          type="button"
          data-bounds
          onClick={toggleTheme}
          aria-label={isLight ? t.switchToDark : t.switchToLight}
          className="grid h-[40px] w-[40px] shrink-0 cursor-pointer place-items-center rounded-full text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.95] sm:h-[44px] sm:w-[44px]"
          style={pillSurfaceStyle}
        >
          {isLight ? (
            <Moon size={19} weight="bold" aria-hidden="true" />
          ) : (
            <Sun size={19} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>
      </div>
    </header>
  );
}
