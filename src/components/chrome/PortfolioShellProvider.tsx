"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { sectionAmbientPalettes } from "@/data/navigation";
import type { Locale, SectionId, ThemeMode } from "@/types/portfolio";

interface PortfolioShellContextValue {
  theme: ThemeMode;
  locale: Locale;
  activeSection: SectionId;
  layoutBounds: boolean;
  mounted: boolean;
  toggleTheme: () => void;
  toggleLocale: () => void;
  scrollToSection: (id: SectionId) => void;
  toggleLayoutBounds: () => void;
}

const PortfolioShellContext = createContext<PortfolioShellContextValue | null>(
  null
);

export function PortfolioShellProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [locale, setLocale] = useState<Locale>("id");
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [layoutBounds, setLayoutBounds] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // Hydrate initial theme & locale preferences
  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    let savedMode: ThemeMode | null = null;

    try {
      const rawTheme = localStorage.getItem("md");
      if (rawTheme === "light" || rawTheme === "dark") {
        savedMode = rawTheme;
      }
      const rawLang = localStorage.getItem("lang");
      if (rawLang === "id" || rawLang === "en") {
        setLocale(rawLang);
        document.documentElement.lang = rawLang;
      }
    } catch {
      // Ignore storage access restrictions
    }

    const initialTheme: ThemeMode =
      savedMode ?? (mediaQuery.matches ? "light" : "dark");
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;

    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        const pinned = localStorage.getItem("md");
        if (pinned === "light" || pinned === "dark") return;
      } catch {
        // Ignore storage restrictions
      }
      const nextMode: ThemeMode = event.matches ? "light" : "dark";
      setTheme(nextMode);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  // Sync theme attribute and dynamic per-section ambient background
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const targetHex = sectionAmbientPalettes[theme][activeSection];
    document.documentElement.style.setProperty("--bg", targetHex);
  }, [theme, activeSection]);

  // Sync document language attribute
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Sync Android Developer Options "Show layout bounds"
  useEffect(() => {
    document.documentElement.dataset.layoutBounds = layoutBounds
      ? "true"
      : "false";
  }, [layoutBounds]);

  // Observe sections in native viewport for scroll-spy
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section[id^="s-"]')
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const rawId = entry.target.id.slice(2) as SectionId;
            setActiveSection(rawId);
          }
        }
      },
      {
        root: null,
        rootMargin: "-32% 0px -52% 0px",
        threshold: 0,
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    const handleTopReset = () => {
      if (window.scrollY < 140) {
        setActiveSection("home");
      }
    };
    window.addEventListener("scroll", handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("md", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next: Locale = prev === "id" ? "en" : "id";
      try {
        localStorage.setItem("lang", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(`s-${id}`);
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setActiveSection(id);
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, []);

  const toggleLayoutBounds = useCallback(() => {
    setLayoutBounds((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      locale,
      activeSection,
      layoutBounds,
      mounted,
      toggleTheme,
      toggleLocale,
      scrollToSection,
      toggleLayoutBounds,
    }),
    [
      theme,
      locale,
      activeSection,
      layoutBounds,
      mounted,
      toggleTheme,
      toggleLocale,
      scrollToSection,
      toggleLayoutBounds,
    ]
  );

  return (
    <PortfolioShellContext.Provider value={value}>
      {children}
    </PortfolioShellContext.Provider>
  );
}

export function usePortfolioShell() {
  const ctx = useContext(PortfolioShellContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioShell must be used inside PortfolioShellProvider"
    );
  }
  return ctx;
}
