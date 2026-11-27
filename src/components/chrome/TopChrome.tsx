"use client";

import React from "react";
import { Sun, Moon, Translate } from "@phosphor-icons/react";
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

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-3 sm:px-6"
      style={{
        paddingTop: "calc(10px + env(safe-area-inset-top, 0px))",
      }}
    >
      <button
        type="button"
        data-bounds
        onClick={() => scrollToSection("home")}
        aria-label={`${developerProfile.fullName}, ${t.backToTopAria}`}
        className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 py-1.5 text-[13.5px] font-bold tracking-[-0.01em] text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.98] sm:gap-2.5 sm:px-3.5 sm:text-[15px]"
        style={{
          backgroundColor: "var(--nav)",
          boxShadow:
            "0 0 0 1px rgba(var(--ir), 0.12), 0 8px 22px rgba(0, 0, 0, 0.14)",
        }}
      >
        <svg
          viewBox="24 8 48 80"
          aria-hidden="true"
          className="block h-[28px] w-[17px] shrink-0 overflow-visible sm:h-[34px] sm:w-[20px]"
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
        <span className="sm:hidden">{developerProfile.shortMobileName}</span>
        <span className="hidden sm:inline">{developerProfile.fullName}</span>
      </button>

      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          data-bounds
          onClick={toggleLocale}
          aria-label={t.switchLangAria}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold tracking-[0.02em] text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.96] sm:px-3.5 sm:text-[13px]"
          style={{
            backgroundColor: "var(--nav)",
            boxShadow:
              "0 0 0 1px rgba(var(--ir), 0.15), 0 8px 22px rgba(0, 0, 0, 0.16)",
          }}
        >
          <Translate size={16} weight="bold" aria-hidden="true" />
          <span>{locale.toUpperCase()}</span>
        </button>

        <button
          type="button"
          data-bounds
          onClick={toggleTheme}
          aria-label={isLight ? t.switchToDark : t.switchToLight}
          className="grid h-[44px] w-[44px] shrink-0 cursor-pointer place-items-center rounded-full text-[var(--ink)] backdrop-blur-md transition-transform duration-200 active:scale-[0.95]"
          style={{
            backgroundColor: "var(--nav)",
            boxShadow:
              "0 0 0 1px rgba(var(--ir), 0.15), 0 8px 22px rgba(0, 0, 0, 0.18)",
          }}
        >
          {isLight ? (
            <Moon size={20} weight="bold" aria-hidden="true" />
          ) : (
            <Sun size={20} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
