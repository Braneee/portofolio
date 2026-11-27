"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import {
  developerProfile,
  engineeringVitals,
  heroSlides,
} from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

export function HeroSection() {
  const { locale, scrollToSection } = usePortfolioShell();
  const t = uiStrings[locale];
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTapping, setIsTapping] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerStep = useCallback(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
      return;
    }

    setIsTapping(false);
    requestAnimationFrame(() => {
      setIsTapping(true);
    });

    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current);
    }

    tapTimeoutRef.current = setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 340);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !inViewport) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startLoop = () => {
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(() => {
        if (!document.hidden) {
          triggerStep();
        }
      }, 3200);
    };

    const handleVisibility = () => {
      if (document.hidden && intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      } else if (!document.hidden && !intervalId) {
        startLoop();
      }
    };

    startLoop();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [inViewport, triggerStep]);

  return (
    <section
      ref={sectionRef}
      id="s-home"
      className="relative z-10 mx-auto max-w-[1200px] px-5 pb-16 pt-24 sm:px-8 lg:px-[6vw] lg:pb-24 lg:pt-24"
    >
      {/* Main Hero Viewport Row */}
      <div className="grid min-h-[calc(100dvh-130px)] grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.14fr_0.86fr] lg:gap-[4vw]">
        <div data-bounds className="max-w-xl">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-[8px] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--ink)] sm:text-[13px]"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            <MapPin
              size={15}
              weight="bold"
              className="shrink-0 text-[var(--hl)]"
              aria-hidden="true"
            />
            <span>
              {developerProfile.location} ·{" "}
              {developerProfile.availabilityBadge[locale]}
            </span>
          </div>

          <h1 className="text-[clamp(33px,7.8vw,68px)] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--ink)]">
            {developerProfile.heroHeadline[locale]}
          </h1>

          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.58] text-[var(--mut)] sm:mt-5 sm:text-[17.5px]">
            {developerProfile.heroDescription[locale]}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={developerProfile.cvPdfPath}
              download="CV-Gibran-Rais-Hilmy-Iskandar.pdf"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-5 py-3 text-[14.5px] font-bold no-underline transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] sm:text-[15px]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--onink)",
              }}
            >
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("proyek")}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-3 text-[14.5px] font-bold text-[var(--ink)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:px-5 sm:text-[15px]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <span>{t.exploreProjects}</span>
              <ArrowDown size={17} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid place-items-center">
          <PhoneFrame
            size="hero"
            widthDpLabel={developerProfile.phoneDimensions.widthDp}
            heightDpLabel={developerProfile.phoneDimensions.heightDp}
            onClick={triggerStep}
            ariaLabel={t.heroPhoneAria}
          >
            <div
              className="flex h-full w-[300%] transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]"
              style={{
                transform: `translateX(${-slideIndex * 33.3333}%)`,
              }}
            >
              {heroSlides.map((slide) => (
                <div
                  key={slide.appTitle.id}
                  className="flex h-full w-1/3 shrink-0 flex-col gap-2 px-4 pb-5 pt-9 text-[#1A2234] sm:px-[18px] sm:pb-[22px] sm:pt-[42px]"
                  style={{ backgroundColor: slide.backgroundHex }}
                >
                  <b className="text-[11.5px] font-bold opacity-65 sm:text-[12.5px]">
                    {slide.appTitle[locale]}
                  </b>
                  <h3 className="text-[22px] font-bold leading-none tracking-[-0.02em] sm:text-[27px]">
                    {slide.headline[locale]}
                  </h3>
                  <span className="text-[11.5px] font-semibold opacity-70 sm:text-[12px]">
                    {slide.subline[locale]}
                  </span>

                  {slide.kind === "bars" && (
                    <div className="mt-2 flex flex-1 items-end gap-2 pb-2">
                      {slide.barHeightsPercent.map((heightPct, idx) => (
                        <i
                          key={idx}
                          className="bar-grow flex-1 rounded-t-[8px]"
                          style={{
                            height: `${heightPct}%`,
                            backgroundColor: "var(--acc)",
                            animationDelay: `${(idx + 1) * 0.18}s`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {slide.kind === "route" && (
                    <div className="my-auto flex flex-1 items-center justify-center">
                      <svg
                        viewBox="0 0 200 200"
                        className="h-auto w-full max-w-[174px]"
                        aria-hidden="true"
                      >
                        <path
                          className="route-path"
                          d="M20 170 C60 20,90 190,120 90 S180 60,185 20"
                        />
                        <circle cx="185" cy="20" r="9" fill="#3A4A8A" />
                      </svg>
                    </div>
                  )}

                  {slide.kind === "streak" && (
                    <div className="my-auto flex flex-1 items-center justify-center">
                      <svg
                        viewBox="0 0 160 160"
                        className="h-auto w-[76%] max-w-[152px]"
                        aria-hidden="true"
                      >
                        <circle className="ring-track" cx="80" cy="80" r="60" />
                        <circle
                          className="ring-progress"
                          cx="80"
                          cy="80"
                          r="60"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <i
              aria-hidden="true"
              onAnimationEnd={() => setIsTapping(false)}
              className={`tap-ripple ${isTapping ? "is-tapping" : ""}`}
            />
          </PhoneFrame>
        </div>
      </div>

      {/* Ecosystem Links + Mobile/Systems Engineering Vitals Strip (Below Hero) */}
      <div
        data-bounds
        className="mt-12 pt-8 sm:mt-14"
        style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--mut)]">
            {t.vitalsEyebrow}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={developerProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13px] font-semibold text-[var(--ink)] no-underline transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <GithubLogo size={17} weight="bold" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={developerProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13px] font-semibold text-[var(--ink)] no-underline transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <LinkedinLogo size={17} weight="bold" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${developerProfile.contactEmail}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13px] font-semibold text-[var(--ink)] no-underline transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <EnvelopeSimple size={17} weight="bold" aria-hidden="true" />
              <span>{developerProfile.contactEmail}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringVitals.map((vital) => (
            <div
              key={vital.id}
              className="rounded-[16px] p-4 sm:p-5"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <strong className="block text-[22px] font-bold leading-none tracking-[-0.03em] text-[var(--hl)] sm:text-[24px]">
                {vital.metric}
              </strong>
              <span className="mt-2 block text-[14.5px] font-bold text-[var(--ink)]">
                {vital.label[locale]}
              </span>
              <p className="mt-1.5 text-[13px] leading-[1.48] text-[var(--mut)]">
                {vital.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
