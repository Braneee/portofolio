"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  DownloadSimple,
} from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  developerProfile,
  heroSlides,
} from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

const QUINTIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MagneticWrapProps {
  children: React.ReactNode;
  disabled?: boolean;
  strengthX?: number;
  strengthY?: number;
}

/**
 * Hardware-accelerated magnetic pull wrapper driven purely by MotionValues
 * outside React's render loop (zero useState re-renders on pointermove).
 */
function MagneticWrap({
  children,
  disabled = false,
  strengthX = 5,
  strengthY = 3.5,
}: MagneticWrapProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.42 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.42 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(normX * strengthX);
    rawY.set(normY * strengthY);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      style={disabled ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex"
    >
      {children}
    </motion.div>
  );
}

export function HeroSection() {
  const { locale, scrollToSection } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const t = uiStrings[locale];
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTapping, setIsTapping] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Two-plane scroll depth interpolation (GPU transform + opacity only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const copyParallaxOpacity = useTransform(
    scrollYProgress,
    [0, 0.82],
    [1, 0.24]
  );
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  // Split headline into primary clause (before comma) and engineering clause (after comma)
  const headlineTokens = useMemo(() => {
    const raw = developerProfile.heroHeadline[locale];
    const commaIdx = raw.indexOf(",");
    if (commaIdx === -1) {
      return raw.split(" ").map((word, index) => ({
        word,
        isAccentClause: false,
        index,
      }));
    }
    const firstPart = raw
      .slice(0, commaIdx + 1)
      .trim()
      .split(/\s+/);
    const secondPart = raw
      .slice(commaIdx + 1)
      .trim()
      .split(/\s+/);

    return [
      ...firstPart.map((word, idx) => ({
        word,
        isAccentClause: false,
        index: idx,
      })),
      ...secondPart.map((word, idx) => ({
        word,
        isAccentClause: true,
        index: firstPart.length + idx,
      })),
    ];
  }, [locale]);

  const handleSecondarySpotlight = (
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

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

  const fullHeadline = developerProfile.heroHeadline[locale];
  const fullDescription = developerProfile.heroDescription[locale];

  return (
    <section
      ref={sectionRef}
      id="s-home"
      className="relative z-10 mx-auto grid min-h-[100dvh] w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pb-20 pt-24 sm:gap-12 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-14 lg:pb-28 lg:pt-24"
    >
      <motion.div
        data-bounds
        style={
          prefersReducedMotion
            ? undefined
            : { y: copyParallaxY, opacity: copyParallaxOpacity }
        }
        className="max-w-[680px]"
      >
        <AnimatePresence mode="wait" initial={true}>
          <motion.div
            key={locale}
            initial={prefersReducedMotion ? false : { opacity: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: 0,
                    y: -8,
                    filter: "blur(4px)",
                    transition: { duration: 0.16, ease: QUINTIC_EASE },
                  }
            }
          >
            <h1 className="hero-headline-group text-[clamp(35px,4.8vw,68px)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--ink)]">
              <span className="sr-only">{fullHeadline}</span>
              <span aria-hidden="true">
                {headlineTokens.map((token, idx) => (
                  <React.Fragment key={`${locale}-${token.index}-${token.word}`}>
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 20, filter: "blur(7px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: -2,
                              transition: {
                                type: "spring",
                                stiffness: 400,
                                damping: 24,
                              },
                            }
                      }
                      transition={{
                        duration: 0.72,
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        ease: QUINTIC_EASE,
                      }}
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {token.isAccentClause ? (
                        <span className="hero-word-accent">{token.word}</span>
                      ) : (
                        token.word
                      )}
                    </motion.span>
                    {idx < headlineTokens.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </span>
            </h1>

            <motion.p
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 14, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: QUINTIC_EASE,
              }}
              className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.58] text-[var(--mut)] sm:mt-5 sm:text-[18px]"
            >
              {fullDescription}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* Primary + Secondary CTAs with spring magnetism & internal icon tension */}
        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 14, filter: "blur(3px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.68,
            delay: prefersReducedMotion ? 0 : 0.42,
            ease: QUINTIC_EASE,
          }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <MagneticWrap disabled={prefersReducedMotion}>
            <a
              href={developerProfile.cvPdfPath}
              download="CV-Gibran-Rais-Hilmy-Iskandar.pdf"
              className="hero-primary-cta group inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] px-5 py-3 text-[14.5px] font-bold no-underline transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.975] sm:text-[15px]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--onink)",
              }}
            >
              <DownloadSimple
                size={18}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[1.5px]"
              />
              <span>{t.downloadCv}</span>
            </a>
          </MagneticWrap>

          <MagneticWrap disabled={prefersReducedMotion}>
            <button
              type="button"
              onClick={() => scrollToSection("proyek")}
              onPointerMove={handleSecondarySpotlight}
              className="hero-secondary-cta group inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-3 text-[14.5px] font-bold text-[var(--ink)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.975] sm:px-5 sm:text-[15px]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <span className="relative z-10">{t.exploreProjects}</span>
              <ArrowDown
                size={17}
                weight="bold"
                aria-hidden="true"
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[2.5px]"
              />
            </button>
          </MagneticWrap>
        </motion.div>
      </motion.div>

      <motion.div
        data-cursor-label="Tap Layar ⟳"
        data-cursor-label-id="Tap Layar ⟳"
        data-cursor-label-en="Tap Screen ⟳"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 24, scale: 0.965, filter: "blur(6px)" }
        }
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{
          duration: 0.86,
          delay: prefersReducedMotion ? 0 : 0.14,
          ease: QUINTIC_EASE,
        }}
        style={prefersReducedMotion ? undefined : { y: phoneParallaxY }}
        className="grid place-items-center lg:justify-self-end lg:pr-3"
      >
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
      </motion.div>
    </section>
  );
}
