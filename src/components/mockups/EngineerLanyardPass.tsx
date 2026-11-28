"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, ArrowUpRight, InstagramLogo } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import type { Locale } from "@/types/portfolio";

// OpenCV-verified ISO/IEC 18004 V3-L QR path (viewBox 0 0 33 33) -> https://www.instagram.com/brawnisss_/
const INSTAGRAM_QR_PATH =
  "M2,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM5,2h1v1h-1zM6,2h1v1h-1zM7,2h1v1h-1zM8,2h1v1h-1zM12,2h1v1h-1zM15,2h1v1h-1zM16,2h1v1h-1zM17,2h1v1h-1zM18,2h1v1h-1zM20,2h1v1h-1zM21,2h1v1h-1zM24,2h1v1h-1zM25,2h1v1h-1zM26,2h1v1h-1zM27,2h1v1h-1zM28,2h1v1h-1zM29,2h1v1h-1zM30,2h1v1h-1zM2,3h1v1h-1zM8,3h1v1h-1zM11,3h1v1h-1zM16,3h1v1h-1zM17,3h1v1h-1zM18,3h1v1h-1zM21,3h1v1h-1zM24,3h1v1h-1zM30,3h1v1h-1zM2,4h1v1h-1zM4,4h1v1h-1zM5,4h1v1h-1zM6,4h1v1h-1zM8,4h1v1h-1zM10,4h1v1h-1zM13,4h1v1h-1zM17,4h1v1h-1zM21,4h1v1h-1zM24,4h1v1h-1zM26,4h1v1h-1zM27,4h1v1h-1zM28,4h1v1h-1zM30,4h1v1h-1zM2,5h1v1h-1zM4,5h1v1h-1zM5,5h1v1h-1zM6,5h1v1h-1zM8,5h1v1h-1zM11,5h1v1h-1zM14,5h1v1h-1zM15,5h1v1h-1zM18,5h1v1h-1zM20,5h1v1h-1zM24,5h1v1h-1zM26,5h1v1h-1zM27,5h1v1h-1zM28,5h1v1h-1zM30,5h1v1h-1zM2,6h1v1h-1zM4,6h1v1h-1zM5,6h1v1h-1zM6,6h1v1h-1zM8,6h1v1h-1zM11,6h1v1h-1zM14,6h1v1h-1zM15,6h1v1h-1zM16,6h1v1h-1zM19,6h1v1h-1zM20,6h1v1h-1zM21,6h1v1h-1zM22,6h1v1h-1zM24,6h1v1h-1zM26,6h1v1h-1zM27,6h1v1h-1zM28,6h1v1h-1zM30,6h1v1h-1zM2,7h1v1h-1zM8,7h1v1h-1zM12,7h1v1h-1zM13,7h1v1h-1zM14,7h1v1h-1zM16,7h1v1h-1zM17,7h1v1h-1zM18,7h1v1h-1zM20,7h1v1h-1zM21,7h1v1h-1zM22,7h1v1h-1zM24,7h1v1h-1zM30,7h1v1h-1zM2,8h1v1h-1zM3,8h1v1h-1zM4,8h1v1h-1zM5,8h1v1h-1zM6,8h1v1h-1zM7,8h1v1h-1zM8,8h1v1h-1zM10,8h1v1h-1zM12,8h1v1h-1zM14,8h1v1h-1zM16,8h1v1h-1zM18,8h1v1h-1zM20,8h1v1h-1zM22,8h1v1h-1zM24,8h1v1h-1zM25,8h1v1h-1zM26,8h1v1h-1zM27,8h1v1h-1zM28,8h1v1h-1zM29,8h1v1h-1zM30,8h1v1h-1zM10,9h1v1h-1zM13,9h1v1h-1zM19,9h1v1h-1zM20,9h1v1h-1zM21,9h1v1h-1zM22,9h1v1h-1zM2,10h1v1h-1zM3,10h1v1h-1zM4,10h1v1h-1zM6,10h1v1h-1zM7,10h1v1h-1zM8,10h1v1h-1zM9,10h1v1h-1zM10,10h1v1h-1zM14,10h1v1h-1zM19,10h1v1h-1zM21,10h1v1h-1zM22,10h1v1h-1zM23,10h1v1h-1zM24,10h1v1h-1zM28,10h1v1h-1zM3,11h1v1h-1zM7,11h1v1h-1zM9,11h1v1h-1zM11,11h1v1h-1zM13,11h1v1h-1zM14,11h1v1h-1zM15,11h1v1h-1zM18,11h1v1h-1zM22,11h1v1h-1zM23,11h1v1h-1zM24,11h1v1h-1zM27,11h1v1h-1zM30,11h1v1h-1zM2,12h1v1h-1zM3,12h1v1h-1zM4,12h1v1h-1zM5,12h1v1h-1zM6,12h1v1h-1zM8,12h1v1h-1zM12,12h1v1h-1zM13,12h1v1h-1zM14,12h1v1h-1zM16,12h1v1h-1zM28,12h1v1h-1zM29,12h1v1h-1zM30,12h1v1h-1zM2,13h1v1h-1zM5,13h1v1h-1zM9,13h1v1h-1zM10,13h1v1h-1zM11,13h1v1h-1zM12,13h1v1h-1zM14,13h1v1h-1zM15,13h1v1h-1zM16,13h1v1h-1zM19,13h1v1h-1zM20,13h1v1h-1zM21,13h1v1h-1zM26,13h1v1h-1zM29,13h1v1h-1zM2,14h1v1h-1zM3,14h1v1h-1zM4,14h1v1h-1zM5,14h1v1h-1zM6,14h1v1h-1zM8,14h1v1h-1zM9,14h1v1h-1zM12,14h1v1h-1zM13,14h1v1h-1zM16,14h1v1h-1zM19,14h1v1h-1zM20,14h1v1h-1zM22,14h1v1h-1zM23,14h1v1h-1zM24,14h1v1h-1zM27,14h1v1h-1zM29,14h1v1h-1zM30,14h1v1h-1zM5,15h1v1h-1zM9,15h1v1h-1zM10,15h1v1h-1zM12,15h1v1h-1zM13,15h1v1h-1zM16,15h1v1h-1zM18,15h1v1h-1zM22,15h1v1h-1zM23,15h1v1h-1zM24,15h1v1h-1zM25,15h1v1h-1zM27,15h1v1h-1zM30,15h1v1h-1zM5,16h1v1h-1zM7,16h1v1h-1zM8,16h1v1h-1zM10,16h1v1h-1zM11,16h1v1h-1zM12,16h1v1h-1zM15,16h1v1h-1zM19,16h1v1h-1zM22,16h1v1h-1zM23,16h1v1h-1zM25,16h1v1h-1zM27,16h1v1h-1zM29,16h1v1h-1zM30,16h1v1h-1zM4,17h1v1h-1zM5,17h1v1h-1zM7,17h1v1h-1zM9,17h1v1h-1zM10,17h1v1h-1zM13,17h1v1h-1zM19,17h1v1h-1zM20,17h1v1h-1zM23,17h1v1h-1zM24,17h1v1h-1zM27,17h1v1h-1zM29,17h1v1h-1zM3,18h1v1h-1zM5,18h1v1h-1zM7,18h1v1h-1zM8,18h1v1h-1zM9,18h1v1h-1zM10,18h1v1h-1zM11,18h1v1h-1zM14,18h1v1h-1zM19,18h1v1h-1zM23,18h1v1h-1zM24,18h1v1h-1zM25,18h1v1h-1zM27,18h1v1h-1zM29,18h1v1h-1zM30,18h1v1h-1zM4,19h1v1h-1zM5,19h1v1h-1zM6,19h1v1h-1zM7,19h1v1h-1zM9,19h1v1h-1zM10,19h1v1h-1zM11,19h1v1h-1zM13,19h1v1h-1zM14,19h1v1h-1zM15,19h1v1h-1zM18,19h1v1h-1zM19,19h1v1h-1zM22,19h1v1h-1zM24,19h1v1h-1zM27,19h1v1h-1zM28,19h1v1h-1zM30,19h1v1h-1zM2,20h1v1h-1zM4,20h1v1h-1zM5,20h1v1h-1zM8,20h1v1h-1zM10,20h1v1h-1zM11,20h1v1h-1zM12,20h1v1h-1zM13,20h1v1h-1zM14,20h1v1h-1zM16,20h1v1h-1zM19,20h1v1h-1zM20,20h1v1h-1zM24,20h1v1h-1zM25,20h1v1h-1zM29,20h1v1h-1zM30,20h1v1h-1zM3,21h1v1h-1zM5,21h1v1h-1zM7,21h1v1h-1zM9,21h1v1h-1zM11,21h1v1h-1zM12,21h1v1h-1zM14,21h1v1h-1zM15,21h1v1h-1zM16,21h1v1h-1zM17,21h1v1h-1zM19,21h1v1h-1zM22,21h1v1h-1zM24,21h1v1h-1zM27,21h1v1h-1zM29,21h1v1h-1zM2,22h1v1h-1zM5,22h1v1h-1zM6,22h1v1h-1zM7,22h1v1h-1zM8,22h1v1h-1zM11,22h1v1h-1zM13,22h1v1h-1zM16,22h1v1h-1zM17,22h1v1h-1zM18,22h1v1h-1zM19,22h1v1h-1zM22,22h1v1h-1zM23,22h1v1h-1zM24,22h1v1h-1zM25,22h1v1h-1zM26,22h1v1h-1zM10,23h1v1h-1zM11,23h1v1h-1zM12,23h1v1h-1zM13,23h1v1h-1zM16,23h1v1h-1zM18,23h1v1h-1zM19,23h1v1h-1zM20,23h1v1h-1zM21,23h1v1h-1zM22,23h1v1h-1zM26,23h1v1h-1zM28,23h1v1h-1zM29,23h1v1h-1zM30,23h1v1h-1zM2,24h1v1h-1zM3,24h1v1h-1zM4,24h1v1h-1zM5,24h1v1h-1zM6,24h1v1h-1zM7,24h1v1h-1zM8,24h1v1h-1zM10,24h1v1h-1zM15,24h1v1h-1zM18,24h1v1h-1zM19,24h1v1h-1zM20,24h1v1h-1zM21,24h1v1h-1zM22,24h1v1h-1zM24,24h1v1h-1zM26,24h1v1h-1zM27,24h1v1h-1zM29,24h1v1h-1zM30,24h1v1h-1zM2,25h1v1h-1zM8,25h1v1h-1zM10,25h1v1h-1zM11,25h1v1h-1zM13,25h1v1h-1zM18,25h1v1h-1zM19,25h1v1h-1zM22,25h1v1h-1zM26,25h1v1h-1zM27,25h1v1h-1zM2,26h1v1h-1zM4,26h1v1h-1zM5,26h1v1h-1zM6,26h1v1h-1zM8,26h1v1h-1zM10,26h1v1h-1zM11,26h1v1h-1zM12,26h1v1h-1zM14,26h1v1h-1zM17,26h1v1h-1zM18,26h1v1h-1zM19,26h1v1h-1zM22,26h1v1h-1zM23,26h1v1h-1zM24,26h1v1h-1zM25,26h1v1h-1zM26,26h1v1h-1zM29,26h1v1h-1zM30,26h1v1h-1zM2,27h1v1h-1zM4,27h1v1h-1zM5,27h1v1h-1zM6,27h1v1h-1zM8,27h1v1h-1zM11,27h1v1h-1zM13,27h1v1h-1zM14,27h1v1h-1zM15,27h1v1h-1zM18,27h1v1h-1zM19,27h1v1h-1zM26,27h1v1h-1zM28,27h1v1h-1zM29,27h1v1h-1zM30,27h1v1h-1zM2,28h1v1h-1zM4,28h1v1h-1zM5,28h1v1h-1zM6,28h1v1h-1zM8,28h1v1h-1zM10,28h1v1h-1zM11,28h1v1h-1zM13,28h1v1h-1zM14,28h1v1h-1zM16,28h1v1h-1zM20,28h1v1h-1zM22,28h1v1h-1zM23,28h1v1h-1zM25,28h1v1h-1zM26,28h1v1h-1zM27,28h1v1h-1zM30,28h1v1h-1zM2,29h1v1h-1zM8,29h1v1h-1zM10,29h1v1h-1zM12,29h1v1h-1zM14,29h1v1h-1zM15,29h1v1h-1zM16,29h1v1h-1zM18,29h1v1h-1zM19,29h1v1h-1zM20,29h1v1h-1zM21,29h1v1h-1zM22,29h1v1h-1zM26,29h1v1h-1zM29,29h1v1h-1zM2,30h1v1h-1zM3,30h1v1h-1zM4,30h1v1h-1zM5,30h1v1h-1zM6,30h1v1h-1zM7,30h1v1h-1zM8,30h1v1h-1zM10,30h1v1h-1zM11,30h1v1h-1zM13,30h1v1h-1zM16,30h1v1h-1zM19,30h1v1h-1zM21,30h1v1h-1zM22,30h1v1h-1zM24,30h1v1h-1zM25,30h1v1h-1zM26,30h1v1h-1zM27,30h1v1h-1zM29,30h1v1h-1zM30,30h1v1h-1z";

const INSTAGRAM_URL = "https://www.instagram.com/brawnisss_/";
const BARCODE_WIDTHS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2];

interface EngineerLanyardPassProps {
  locale: Locale;
}

/**
 * Interactive 3D Physics Engineer Credential Lanyard Pass
 * - Hooke's law 2D spring-pendulum physics decoupled from smooth 180-degree CSS 3D flip
 * - Portrait ID Window featuring Gibran's UDINUS blazer photo + Gold EMV/NFC Chip
 * - Back face displays an OpenCV-verified scannable QR code to Instagram (@brawnisss_)
 */
export function EngineerLanyardPass({ locale }: EngineerLanyardPassProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [flipped, setFlipped] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const strapLeftRef = useRef<SVGPathElement | null>(null);
  const strapRightRef = useRef<SVGPathElement | null>(null);
  const strapStitchRef = useRef<SVGPathElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const physRef = useRef({
    x: 0,
    y: 0,
    vx: 3.2,
    vy: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    inView: false,
  });

  useEffect(() => {
    const stageEl = stageRef.current;
    const rigEl = rigRef.current;
    const strapL = strapLeftRef.current;
    const strapR = strapRightRef.current;
    const stitch = strapStitchRef.current;
    const glareEl = glareRef.current;

    if (!stageEl || !rigEl || !strapL || !strapR || !stitch) return;

    const updateGeometry = () => {
      const rect = stageEl.getBoundingClientRect();
      const cx = rect.width / 2;
      const { x, y } = physRef.current;

      const anchorX = cx + x * 0.92;
      const anchorY = 68 + y;
      const ctrlY = Math.max(22, anchorY * 0.48);

      strapL.setAttribute(
        "d",
        `M ${cx - 22} 0 Q ${cx - 14 + x * 0.35} ${ctrlY}, ${anchorX - 4} ${anchorY}`
      );
      strapR.setAttribute(
        "d",
        `M ${cx + 22} 0 Q ${cx + 14 + x * 0.35} ${ctrlY}, ${anchorX + 4} ${anchorY}`
      );
      stitch.setAttribute(
        "d",
        `M ${cx} 0 Q ${cx + x * 0.38} ${ctrlY}, ${anchorX} ${anchorY}`
      );

      const rotZ = -x * 0.12;
      const rotY = x * 0.18;
      const rotX = -y * 0.15;

      rigEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

      if (glareEl) {
        const gx = Math.max(10, Math.min(90, 50 + x * 0.35));
        const gy = Math.max(10, Math.min(90, 28 + y * 0.35));
        glareEl.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(148, 197, 255, 0.25) 0%, rgba(255, 255, 255, 0.05) 36%, transparent 68%)`;
      }
    };

    if (prefersReducedMotion) {
      physRef.current.x = 0;
      physRef.current.y = 0;
      updateGeometry();
      window.addEventListener("resize", updateGeometry, { passive: true });
      return () => window.removeEventListener("resize", updateGeometry);
    }

    let rafId = 0;

    const tick = () => {
      const s = physRef.current;
      if (!s.dragging) {
        s.vx += -0.072 * s.x;
        s.vy += -0.088 * s.y;
        s.vx *= 0.925;
        s.vy *= 0.9;
        s.x += s.vx;
        s.y += s.vy;
      }
      updateGeometry();

      if (s.inView && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        physRef.current.inView = entry.isIntersecting;
        window.cancelAnimationFrame(rafId);
        if (entry.isIntersecting && !document.hidden) {
          if (Math.abs(physRef.current.vx) < 0.35) {
            physRef.current.vx = 2.6;
          }
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.08 }
    );

    io.observe(stageEl);

    const handleVis = () => {
      window.cancelAnimationFrame(rafId);
      if (!document.hidden && physRef.current.inView) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", updateGeometry, { passive: true });
    document.addEventListener("visibilitychange", handleVis);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateGeometry);
      document.removeEventListener("visibilitychange", handleVis);
    };
  }, [prefersReducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const s = physRef.current;
    s.dragging = true;
    s.startX = e.clientX - s.x;
    s.startY = e.clientY - s.y;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = physRef.current;
    if (!s.dragging) return;
    const nextX = Math.max(-135, Math.min(135, e.clientX - s.startX));
    const nextY = Math.max(-28, Math.min(88, e.clientY - s.startY));
    s.vx = (nextX - s.x) * 0.45;
    s.vy = (nextY - s.y) * 0.45;
    s.x = nextX;
    s.y = nextY;
  };

  const handlePointerUp = () => {
    physRef.current.dragging = false;
  };

  const handleToggleFlip = () => {
    // Give a subtle physical nudge when flipping so the lanyard feels alive
    if (!prefersReducedMotion) {
      physRef.current.vx += flipped ? -1.8 : 1.8;
    }
    setFlipped((prev) => !prev);
  };

  return (
    <div
      ref={stageRef}
      data-bounds
      className="relative flex min-h-[450px] w-full flex-col items-center justify-start pt-[64px] pb-3 select-none sm:min-h-[472px]"
      style={{ perspective: "1150px" }}
    >
      {/* Top Ceiling Anchor Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[5px] w-[76px] -translate-x-1/2 rounded-b-full bg-[var(--ink)]/25"
      />

      {/* Dynamic Curved Woven Lanyard Straps */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          ref={strapLeftRef}
          fill="none"
          stroke="#27326B"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          ref={strapRightRef}
          fill="none"
          stroke="#1E2759"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          ref={strapStitchRef}
          fill="none"
          stroke="#7DA2FF"
          strokeOpacity={0.45}
          strokeWidth={1.3}
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
      </svg>

      {/* Outer Physics Pendulum Rig */}
      <div
        ref={rigRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[338px] w-[232px] cursor-grab touch-none active:cursor-grabbing sm:h-[350px] sm:w-[242px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Brushed Aluminum Top Lanyard Clasp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[18px] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
        >
          <span className="h-[12px] w-[18px] rounded-t-[4px] border border-white/30 bg-gradient-to-b from-[#94A3B8] to-[#475569]" />
          <span className="h-[10px] w-[28px] rounded-[3px] border border-white/25 bg-gradient-to-b from-[#CBD5E1] via-[#64748B] to-[#334155] shadow-md" />
        </div>

        {/* Dedicated Inner 180-Degree 3D Card Flipper */}
        <div
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: prefersReducedMotion
              ? "none"
              : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* ================= FRONT FACE: PORTRAIT SMART-CARD ID ================= */}
          <div
            className="absolute inset-0 rounded-[20px]"
            style={{
              transform: "translateZ(2px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div
              className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] p-4 text-[#F1F5FF]"
              style={{
                background:
                  "linear-gradient(158deg, #1B2352 0%, #101536 56%, #0B0E26 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 0 0 1px rgba(174, 185, 255, 0.26), 0 28px 56px rgba(0, 0, 0, 0.48)",
              }}
            >
              {/* Dynamic Specular Sheen */}
              <div
                ref={glareRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
              />

              {/* Subtle Micro-Dot Security Matrix */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.065]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />

              {/* Top Punched Slot + Pass Header */}
              <div className="relative z-20">
                <div className="mx-auto mb-3 h-[8px] w-[46px] rounded-full bg-[#070919] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]" />

                <div className="flex items-center justify-between border-b border-white/12 pb-2">
                  <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#7DA2FF]">
                    ENG · CREDENTIAL
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[8.5px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Portrait Window + Smart-Card EMV Chip Side-by-Side */}
              <div className="relative z-20 mt-2.5 flex items-center justify-between gap-3">
                <div
                  className="relative h-[104px] w-[84px] shrink-0 overflow-hidden rounded-[11px] bg-[#0D132E] sm:h-[110px] sm:w-[88px]"
                  style={{
                    boxShadow:
                      "0 0 0 1px rgba(174, 185, 255, 0.34), 0 8px 18px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  <img
                    src="/images/gibran-pass-photo.webp"
                    alt="Gibran Rais Hilmy Iskandar"
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle studio edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[11px]"
                    style={{
                      boxShadow: "inset 0 0 12px rgba(11, 14, 38, 0.32)",
                    }}
                  />
                </div>

                {/* Right Smart-Card Chip & Pass Serial */}
                <div className="flex flex-1 flex-col items-end justify-between self-stretch py-1 text-right">
                  <svg
                    width="34"
                    height="26"
                    viewBox="0 0 34 26"
                    aria-hidden="true"
                    className="opacity-95"
                  >
                    <rect
                      x="0.5"
                      y="0.5"
                      width="33"
                      height="25"
                      rx="4.5"
                      fill="#D4B475"
                      stroke="#F3DFA2"
                    />
                    <path
                      d="M11 1v24M23 1v24M1 9h10M23 9h10M1 17h10M23 17h10"
                      stroke="#8C6D32"
                      strokeWidth="1"
                    />
                    <rect
                      x="13.5"
                      y="6.5"
                      width="7"
                      height="13"
                      rx="1.5"
                      fill="none"
                      stroke="#8C6D32"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="font-mono">
                    <span className="block text-[7.5px] uppercase tracking-[0.12em] text-[#7E8BBF]">
                      CLEARANCE
                    </span>
                    <b className="block text-[10px] font-bold text-[#38BDF8]">
                      2× INTERN
                    </b>
                    <span className="mt-1 block text-[7.5px] uppercase tracking-[0.12em] text-[#7E8BBF]">
                      SERIAL
                    </span>
                    <b className="block text-[9.5px] font-semibold text-white/90">
                      #GR-15270
                    </b>
                  </div>
                </div>
              </div>

              {/* Engineer Name & Role */}
              <div className="relative z-20 mt-2">
                <strong className="block text-[15.5px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[16.5px]">
                  Gibran Rais Hilmy Iskandar
                </strong>
                <span className="mt-0.5 block text-[11px] font-semibold text-[#9AA6D6]">
                  Mobile (Flutter · Java) &amp; Backend
                </span>
              </div>

              {/* Bottom Telemetry & Barcode */}
              <div className="relative z-20 mt-2 space-y-2 border-t border-white/12 pt-2">
                <div className="grid grid-cols-3 gap-1 text-left font-mono">
                  <div>
                    <span className="block text-[7.5px] uppercase text-[#7E8BBF]">
                      CAMPUS
                    </span>
                    <b className="text-[10px] font-bold text-white">
                      UDINUS S7
                    </b>
                  </div>
                  <div>
                    <span className="block text-[7.5px] uppercase text-[#7E8BBF]">
                      HONORS
                    </span>
                    <b className="text-[10px] font-bold text-[#38BDF8]">
                      GPA 3.71
                    </b>
                  </div>
                  <div>
                    <span className="block text-[7.5px] uppercase text-[#7E8BBF]">
                      BASE
                    </span>
                    <b className="text-[10px] font-bold text-white">
                      BREBES, ID
                    </b>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    aria-hidden="true"
                    className="flex h-[11px] items-stretch gap-[1.5px] opacity-55"
                  >
                    {BARCODE_WIDTHS.map((w, idx) => (
                      <span
                        key={idx}
                        className="bg-white"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[8px] tracking-wider text-[#8C99CC]">
                    2026-GRHI
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= BACK FACE: SCANNABLE INSTAGRAM QR (@brawnisss_) ================= */}
          <div
            className="absolute inset-0 rounded-[20px]"
            style={{
              transform: "rotateY(180deg) translateZ(2px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div
              className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] p-4 text-[#F1F5FF]"
              style={{
                background:
                  "linear-gradient(158deg, #161E4A 0%, #0C102B 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 0 0 1px rgba(174, 185, 255, 0.26), 0 28px 56px rgba(0, 0, 0, 0.48)",
              }}
            >
              <div>
                <div className="mx-auto mb-3 h-[8px] w-[46px] rounded-full bg-[#070919] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]" />
                <div className="flex items-center justify-between border-b border-white/12 pb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.1em] text-[#38BDF8]">
                    <InstagramLogo size={13} weight="bold" aria-hidden="true" />
                    <span>INSTAGRAM</span>
                  </span>
                  <span className="font-mono text-[9px] font-semibold text-[#9AA6D6]">
                    @brawnisss_
                  </span>
                </div>
              </div>

              {/* Crisp Scannable QR Matrix (OpenCV-verified -> https://www.instagram.com/brawnisss_/) */}
              <div className="mx-auto my-auto rounded-[14px] bg-white p-2.5 shadow-lg">
                <svg
                  viewBox="0 0 33 33"
                  width="142"
                  height="142"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label="QR Code Instagram @brawnisss_"
                >
                  <rect x="0" y="0" width="33" height="33" fill="#FFFFFF" />
                  <path d={INSTAGRAM_QR_PATH} fill="#0B1026" />
                </svg>
              </div>

              <div className="border-t border-white/12 pt-2.5 text-center">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#7DA2FF] no-underline hover:text-white"
                >
                  <span>@brawnisss_</span>
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </a>
                <span className="mt-0.5 block text-[9.5px] text-[#8C99CC]">
                  {locale === "id"
                    ? "Pindai kamera HP menuju Instagram"
                    : "Scan with phone camera for Instagram"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single Clean Flip Button (Removed "Tarik & lepas kartu" text) */}
      <div className="mt-5">
        <button
          type="button"
          onClick={handleToggleFlip}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold text-[var(--ink)] transition-transform hover:scale-105 active:scale-95"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <ArrowsClockwise size={13} weight="bold" aria-hidden="true" />
          <span>
            {flipped
              ? locale === "id"
                ? "Sisi Depan"
                : "Front Side"
              : locale === "id"
                ? "Balik ke QR"
                : "Flip for QR"}
          </span>
        </button>
      </div>
    </div>
  );
}
