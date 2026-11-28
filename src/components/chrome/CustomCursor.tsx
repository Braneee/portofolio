"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "motion/react";
import { usePortfolioShell } from "./PortfolioShellProvider";

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  '[role="button"]',
  '[role="tab"]',
  '[role="switch"]',
  "input",
  "textarea",
  "select",
  "summary",
  "[data-cursor-label]",
].join(", ");

function resolveContextualBadge(
  el: Element | null,
  locale: "id" | "en"
): string {
  if (!el) return "";

  const explicitEl = el.closest<HTMLElement>("[data-cursor-label]");
  if (explicitEl) {
    const localized =
      locale === "id"
        ? explicitEl.dataset.cursorLabelId
        : explicitEl.dataset.cursorLabelEn;
    return localized || explicitEl.dataset.cursorLabel || "";
  }

  const anchor = el.closest<HTMLAnchorElement>("a[href]");
  if (anchor) {
    if (anchor.hasAttribute("download")) {
      return locale === "id" ? "Unduh PDF" : "Download PDF";
    }
    const href = anchor.getAttribute("href") ?? "";
    if (href.includes("github.com")) {
      return "GitHub ↗";
    }
    if (href.includes("linkedin.com")) {
      return "LinkedIn ↗";
    }
    if (href.includes("instagram.com")) {
      return "Instagram ↗";
    }
    if (href.includes("coursera.org")) {
      return locale === "id" ? "Verifikasi ↗" : "Verify ↗";
    }
    if (href.includes("wa.me")) {
      return "WhatsApp ↗";
    }
    if (anchor.target === "_blank") {
      return locale === "id" ? "Buka ↗" : "Open ↗";
    }
  }

  return "";
}

/**
 * Velocity Vector Arrow Custom Cursor
 * - Zero-lag tip anchored at exact (clientX, clientY) click coordinate
 * - Smooth aerodynamic banking rotation driven by pointer velocity
 * - Contextual Figma-style pill badge on high-signal actions (auto-flips near right viewport edge)
 * - Tactile click shockwave ring + automatic Dark/Light theme adaptation
 * - Strictly enabled only on fine-pointer desktop devices without reduced-motion
 */
export function CustomCursor() {
  const { theme, locale } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef<HTMLDivElement | null>(null);
  const arrowWrapRef = useRef<HTMLDivElement | null>(null);
  const arrowPathRef = useRef<SVGPathElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const rippleLayerRef = useRef<HTMLDivElement | null>(null);

  // Detect fine-pointer desktop capability
  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(mq.matches);
    sync();

    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  // Toggle global cursor:none attribute on <html> only while active
  useEffect(() => {
    if (!enabled) {
      delete document.documentElement.dataset.customCursor;
      return;
    }
    document.documentElement.dataset.customCursor = "true";
    return () => {
      delete document.documentElement.dataset.customCursor;
    };
  }, [enabled]);

  // High-frequency 60-144Hz pointer & velocity banking loop (zero React state re-renders)
  useEffect(() => {
    if (!enabled) return;

    const rootEl = rootRef.current;
    const posEl = posRef.current;
    const arrowWrapEl = arrowWrapRef.current;
    const arrowPathEl = arrowPathRef.current;
    const badgeEl = badgeRef.current;
    const rippleLayerEl = rippleLayerRef.current;

    if (!rootEl || !posEl || !arrowWrapEl || !arrowPathEl || !badgeEl) return;

    const isLight = theme === "light";
    const defaultFill = isLight ? "#1A1F52" : "#F1F5FF";
    const defaultStroke = isLight ? "#FFFFFF" : "#0B1026";
    const activeFill = isLight ? "#2563EB" : "#38BDF8";
    const activeStroke = isLight ? "#FFFFFF" : "#0B1026";

    let mx = -100;
    let my = -100;
    let prevX = -100;
    let prevY = -100;
    let bankAngle = 0;
    let curScale = 1;
    let visible = false;
    let isPressed = false;
    let isInteractive = false;
    let badgeText = "";
    let flipLeft = false;
    let rafId = 0;

    const applyVisualState = () => {
      arrowPathEl.setAttribute("fill", isInteractive ? activeFill : defaultFill);
      arrowPathEl.setAttribute(
        "stroke",
        isInteractive ? activeStroke : defaultStroke
      );

      if (badgeText) {
        badgeEl.textContent = badgeText;
        badgeEl.style.opacity = "1";
        badgeEl.style.transform = flipLeft
          ? "translate3d(calc(-100% - 10px), 12px, 0) scale(1)"
          : "translate3d(16px, 14px, 0) scale(1)";
      } else {
        badgeEl.style.opacity = "0";
        badgeEl.style.transform = flipLeft
          ? "translate3d(calc(-100% - 10px), 12px, 0) scale(0.84)"
          : "translate3d(16px, 14px, 0) scale(0.84)";
      }
    };

    applyVisualState();

    const spawnClickRipple = (x: number, y: number) => {
      if (!rippleLayerEl) return;
      const ring = document.createElement("span");
      ring.className = "cursor-click-ripple";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.borderColor = activeFill;
      rippleLayerEl.appendChild(ring);
      window.setTimeout(() => {
        ring.remove();
      }, 460);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      if (!visible) {
        visible = true;
        prevX = e.clientX;
        prevY = e.clientY;
        rootEl.style.opacity = "1";
      }

      mx = e.clientX;
      my = e.clientY;
      flipLeft = mx > window.innerWidth - 165;

      // Update exact 0ms tip position immediately inside pointer event
      posEl.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

      const target = e.target instanceof Element ? e.target : null;
      const hitInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      const nextBadge = resolveContextualBadge(target, locale);

      if (
        hitInteractive !== isInteractive ||
        nextBadge !== badgeText
      ) {
        isInteractive = hitInteractive;
        badgeText = nextBadge;
      }
      applyVisualState();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      isPressed = true;
      spawnClickRipple(e.clientX, e.clientY);
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handleWindowLeave = () => {
      visible = false;
      rootEl.style.opacity = "0";
    };

    const animatePhysics = () => {
      const vx = mx - prevX;
      const vy = my - prevY;
      prevX = mx;
      prevY = my;

      // Aerodynamic banking angle clamped cleanly to [-22deg, +22deg]
      const rawTilt = Math.max(-22, Math.min(22, vx * 1.1 - vy * 0.32));
      bankAngle += (rawTilt - bankAngle) * 0.22;
      if (Math.abs(bankAngle) < 0.08) bankAngle = 0;

      const targetScale = isPressed ? 0.84 : isInteractive ? 1.1 : 1;
      curScale += (targetScale - curScale) * 0.28;

      arrowWrapEl.style.transform = `rotate(${bankAngle.toFixed(2)}deg) scale(${curScale.toFixed(3)})`;

      rafId = window.requestAnimationFrame(animatePhysics);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        prevX = mx;
        prevY = my;
        rafId = window.requestAnimationFrame(animatePhysics);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleWindowLeave);
    window.addEventListener("blur", handleWindowLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    rafId = window.requestAnimationFrame(animatePhysics);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleWindowLeave);
      window.removeEventListener("blur", handleWindowLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [enabled, theme, locale]);

  if (!enabled || typeof document === "undefined") return null;

  const isLight = theme === "light";

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden opacity-0 transition-opacity duration-150"
    >
      {/* Click Shockwave Layer */}
      <div ref={rippleLayerRef} className="absolute inset-0" />

      {/* Zero-Latency Pointer Tip Anchor */}
      <div
        ref={posRef}
        className="absolute left-0 top-0 will-change-transform"
      >
        {/* Velocity-Banking Vector Arrow (Pivots strictly around exact tip 2.4px, 2.4px) */}
        <div
          ref={arrowWrapRef}
          className="-ml-[2.4px] -mt-[2.4px] will-change-transform"
          style={{ transformOrigin: "2.4px 2.4px" }}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              filter: isLight
                ? "drop-shadow(0 3px 7px rgba(26, 31, 82, 0.28))"
                : "drop-shadow(0 3px 9px rgba(0, 0, 0, 0.55))",
            }}
          >
            <path
              ref={arrowPathRef}
              d="M3.1 2.4L20.5 9.6C21.4 10 21.3 11.3 20.4 11.6L13.1 13.8L10.3 20.8C9.9 21.7 8.6 21.6 8.3 20.7L2.1 3.6C1.8 2.8 2.4 2.1 3.1 2.4Z"
              fill="#F1F5FF"
              stroke="#0B1026"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Contextual Figma-Style Action Pill */}
        <div
          ref={badgeRef}
          className="absolute left-0 top-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[-0.01em] whitespace-nowrap opacity-0 transition-[opacity,transform] duration-150"
          style={{
            backgroundColor: isLight ? "#1A1F52" : "#38BDF8",
            color: isLight ? "#EEF0FA" : "#091024",
            boxShadow: isLight
              ? "0 6px 18px rgba(26, 31, 82, 0.25)"
              : "0 6px 18px rgba(0, 0, 0, 0.42)",
          }}
        />
      </div>
    </div>,
    document.body
  );
}
