"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, ArrowUpRight, HandGrabbing } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import type { Locale } from "@/types/portfolio";

// ISO/IEC 18004 V3-L 29x29 QR matrix encoding https://www.linkedin.com/in/gibranrais/
const LINKEDIN_QR_PATH =
  "M0,0h1v1h-1zM1,0h1v1h-1zM2,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM5,0h1v1h-1zM6,0h1v1h-1zM10,0h1v1h-1zM13,0h1v1h-1zM14,0h1v1h-1zM15,0h1v1h-1zM17,0h1v1h-1zM18,0h1v1h-1zM19,0h1v1h-1zM22,0h1v1h-1zM23,0h1v1h-1zM24,0h1v1h-1zM25,0h1v1h-1zM26,0h1v1h-1zM27,0h1v1h-1zM28,0h1v1h-1zM0,1h1v1h-1zM6,1h1v1h-1zM9,1h1v1h-1zM13,1h1v1h-1zM15,1h1v1h-1zM16,1h1v1h-1zM18,1h1v1h-1zM19,1h1v1h-1zM20,1h1v1h-1zM22,1h1v1h-1zM28,1h1v1h-1zM0,2h1v1h-1zM2,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM6,2h1v1h-1zM8,2h1v1h-1zM11,2h1v1h-1zM16,2h1v1h-1zM19,2h1v1h-1zM20,2h1v1h-1zM22,2h1v1h-1zM24,2h1v1h-1zM25,2h1v1h-1zM26,2h1v1h-1zM28,2h1v1h-1zM0,3h1v1h-1zM2,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM12,3h1v1h-1zM14,3h1v1h-1zM15,3h1v1h-1zM18,3h1v1h-1zM19,3h1v1h-1zM22,3h1v1h-1zM24,3h1v1h-1zM25,3h1v1h-1zM26,3h1v1h-1zM28,3h1v1h-1zM0,4h1v1h-1zM2,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM12,4h1v1h-1zM15,4h1v1h-1zM17,4h1v1h-1zM18,4h1v1h-1zM19,4h1v1h-1zM22,4h1v1h-1zM24,4h1v1h-1zM25,4h1v1h-1zM26,4h1v1h-1zM28,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM10,5h1v1h-1zM11,5h1v1h-1zM12,5h1v1h-1zM15,5h1v1h-1zM17,5h1v1h-1zM18,5h1v1h-1zM19,5h1v1h-1zM22,5h1v1h-1zM28,5h1v1h-1zM0,6h1v1h-1zM1,6h1v1h-1zM2,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM5,6h1v1h-1zM6,6h1v1h-1zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h1v1h-1zM23,6h1v1h-1zM24,6h1v1h-1zM25,6h1v1h-1zM26,6h1v1h-1zM27,6h1v1h-1zM28,6h1v1h-1zM8,7h1v1h-1zM11,7h1v1h-1zM13,7h1v1h-1zM14,7h1v1h-1zM17,7h1v1h-1zM18,7h1v1h-1zM20,7h1v1h-1zM0,8h1v1h-1zM1,8h1v1h-1zM2,8h1v1h-1zM4,8h1v1h-1zM5,8h1v1h-1zM6,8h1v1h-1zM7,8h1v1h-1zM8,8h1v1h-1zM12,8h1v1h-1zM13,8h1v1h-1zM14,8h1v1h-1zM17,8h1v1h-1zM18,8h1v1h-1zM19,8h1v1h-1zM20,8h1v1h-1zM21,8h1v1h-1zM22,8h1v1h-1zM26,8h1v1h-1zM3,9h1v1h-1zM4,9h1v1h-1zM5,9h1v1h-1zM7,9h1v1h-1zM9,9h1v1h-1zM11,9h1v1h-1zM12,9h1v1h-1zM16,9h1v1h-1zM21,9h1v1h-1zM22,9h1v1h-1zM25,9h1v1h-1zM28,9h1v1h-1zM1,10h1v1h-1zM3,10h1v1h-1zM5,10h1v1h-1zM6,10h1v1h-1zM7,10h1v1h-1zM8,10h1v1h-1zM10,10h1v1h-1zM11,10h1v1h-1zM12,10h1v1h-1zM13,10h1v1h-1zM16,10h1v1h-1zM17,10h1v1h-1zM20,10h1v1h-1zM21,10h1v1h-1zM26,10h1v1h-1zM27,10h1v1h-1zM28,10h1v1h-1zM0,11h1v1h-1zM4,11h1v1h-1zM5,11h1v1h-1zM9,11h1v1h-1zM10,11h1v1h-1zM12,11h1v1h-1zM13,11h1v1h-1zM14,11h1v1h-1zM16,11h1v1h-1zM17,11h1v1h-1zM18,11h1v1h-1zM20,11h1v1h-1zM21,11h1v1h-1zM24,11h1v1h-1zM27,11h1v1h-1zM0,12h1v1h-1zM2,12h1v1h-1zM5,12h1v1h-1zM6,12h1v1h-1zM7,12h1v1h-1zM10,12h1v1h-1zM11,12h1v1h-1zM14,12h1v1h-1zM15,12h1v1h-1zM16,12h1v1h-1zM17,12h1v1h-1zM19,12h1v1h-1zM20,12h1v1h-1zM21,12h1v1h-1zM22,12h1v1h-1zM25,12h1v1h-1zM27,12h1v1h-1zM28,12h1v1h-1zM0,13h1v1h-1zM4,13h1v1h-1zM8,13h1v1h-1zM10,13h1v1h-1zM11,13h1v1h-1zM16,13h1v1h-1zM20,13h1v1h-1zM21,13h1v1h-1zM22,13h1v1h-1zM23,13h1v1h-1zM25,13h1v1h-1zM28,13h1v1h-1zM0,14h1v1h-1zM1,14h1v1h-1zM2,14h1v1h-1zM6,14h1v1h-1zM10,14h1v1h-1zM13,14h1v1h-1zM18,14h1v1h-1zM23,14h1v1h-1zM25,14h1v1h-1zM27,14h1v1h-1zM28,14h1v1h-1zM0,15h1v1h-1zM2,15h1v1h-1zM3,15h1v1h-1zM7,15h1v1h-1zM8,15h1v1h-1zM10,15h1v1h-1zM11,15h1v1h-1zM15,15h1v1h-1zM17,15h1v1h-1zM18,15h1v1h-1zM19,15h1v1h-1zM25,15h1v1h-1zM27,15h1v1h-1zM0,16h1v1h-1zM2,16h1v1h-1zM3,16h1v1h-1zM6,16h1v1h-1zM7,16h1v1h-1zM10,16h1v1h-1zM12,16h1v1h-1zM16,16h1v1h-1zM17,16h1v1h-1zM19,16h1v1h-1zM20,16h1v1h-1zM21,16h1v1h-1zM22,16h1v1h-1zM23,16h1v1h-1zM25,16h1v1h-1zM27,16h1v1h-1zM28,16h1v1h-1zM1,17h1v1h-1zM4,17h1v1h-1zM5,17h1v1h-1zM8,17h1v1h-1zM9,17h1v1h-1zM10,17h1v1h-1zM11,17h1v1h-1zM12,17h1v1h-1zM13,17h1v1h-1zM16,17h1v1h-1zM20,17h1v1h-1zM21,17h1v1h-1zM22,17h1v1h-1zM25,17h1v1h-1zM26,17h1v1h-1zM28,17h1v1h-1zM0,18h1v1h-1zM3,18h1v1h-1zM4,18h1v1h-1zM6,18h1v1h-1zM11,18h1v1h-1zM12,18h1v1h-1zM14,18h1v1h-1zM16,18h1v1h-1zM17,18h1v1h-1zM20,18h1v1h-1zM21,18h1v1h-1zM23,18h1v1h-1zM27,18h1v1h-1zM28,18h1v1h-1zM1,19h1v1h-1zM2,19h1v1h-1zM4,19h1v1h-1zM8,19h1v1h-1zM9,19h1v1h-1zM10,19h1v1h-1zM12,19h1v1h-1zM13,19h1v1h-1zM14,19h1v1h-1zM17,19h1v1h-1zM19,19h1v1h-1zM20,19h1v1h-1zM21,19h1v1h-1zM22,19h1v1h-1zM25,19h1v1h-1zM27,19h1v1h-1zM0,20h1v1h-1zM2,20h1v1h-1zM4,20h1v1h-1zM5,20h1v1h-1zM6,20h1v1h-1zM7,20h1v1h-1zM9,20h1v1h-1zM11,20h1v1h-1zM14,20h1v1h-1zM17,20h1v1h-1zM18,20h1v1h-1zM20,20h1v1h-1zM21,20h1v1h-1zM22,20h1v1h-1zM23,20h1v1h-1zM24,20h1v1h-1zM8,21h1v1h-1zM10,21h1v1h-1zM11,21h1v1h-1zM14,21h1v1h-1zM16,21h1v1h-1zM19,21h1v1h-1zM20,21h1v1h-1zM24,21h1v1h-1zM26,21h1v1h-1zM27,21h1v1h-1zM28,21h1v1h-1zM0,22h1v1h-1zM1,22h1v1h-1zM2,22h1v1h-1zM3,22h1v1h-1zM4,22h1v1h-1zM5,22h1v1h-1zM6,22h1v1h-1zM8,22h1v1h-1zM9,22h1v1h-1zM13,22h1v1h-1zM16,22h1v1h-1zM17,22h1v1h-1zM19,22h1v1h-1zM20,22h1v1h-1zM22,22h1v1h-1zM24,22h1v1h-1zM25,22h1v1h-1zM27,22h1v1h-1zM28,22h1v1h-1zM0,23h1v1h-1zM6,23h1v1h-1zM8,23h1v1h-1zM11,23h1v1h-1zM17,23h1v1h-1zM18,23h1v1h-1zM20,23h1v1h-1zM24,23h1v1h-1zM25,23h1v1h-1zM28,23h1v1h-1zM0,24h1v1h-1zM2,24h1v1h-1zM3,24h1v1h-1zM4,24h1v1h-1zM6,24h1v1h-1zM8,24h1v1h-1zM12,24h1v1h-1zM16,24h1v1h-1zM17,24h1v1h-1zM20,24h1v1h-1zM21,24h1v1h-1zM22,24h1v1h-1zM23,24h1v1h-1zM24,24h1v1h-1zM27,24h1v1h-1zM28,24h1v1h-1zM0,25h1v1h-1zM2,25h1v1h-1zM3,25h1v1h-1zM4,25h1v1h-1zM6,25h1v1h-1zM9,25h1v1h-1zM10,25h1v1h-1zM11,25h1v1h-1zM12,25h1v1h-1zM13,25h1v1h-1zM16,25h1v1h-1zM17,25h1v1h-1zM24,25h1v1h-1zM26,25h1v1h-1zM27,25h1v1h-1zM28,25h1v1h-1zM0,26h1v1h-1zM2,26h1v1h-1zM3,26h1v1h-1zM4,26h1v1h-1zM6,26h1v1h-1zM8,26h1v1h-1zM10,26h1v1h-1zM11,26h1v1h-1zM12,26h1v1h-1zM14,26h1v1h-1zM17,26h1v1h-1zM19,26h1v1h-1zM20,26h1v1h-1zM23,26h1v1h-1zM24,26h1v1h-1zM25,26h1v1h-1zM28,26h1v1h-1zM0,27h1v1h-1zM6,27h1v1h-1zM8,27h1v1h-1zM9,27h1v1h-1zM10,27h1v1h-1zM12,27h1v1h-1zM13,27h1v1h-1zM14,27h1v1h-1zM15,27h1v1h-1zM17,27h1v1h-1zM18,27h1v1h-1zM19,27h1v1h-1zM20,27h1v1h-1zM21,27h1v1h-1zM22,27h1v1h-1zM24,27h1v1h-1zM27,27h1v1h-1zM0,28h1v1h-1zM1,28h1v1h-1zM2,28h1v1h-1zM3,28h1v1h-1zM4,28h1v1h-1zM5,28h1v1h-1zM6,28h1v1h-1zM8,28h1v1h-1zM9,28h1v1h-1zM10,28h1v1h-1zM11,28h1v1h-1zM14,28h1v1h-1zM15,28h1v1h-1zM16,28h1v1h-1zM17,28h1v1h-1zM19,28h1v1h-1zM20,28h1v1h-1zM21,28h1v1h-1zM23,28h1v1h-1zM24,28h1v1h-1zM25,28h1v1h-1zM27,28h1v1h-1zM28,28h1v1h-1z";

const BARCODE_WIDTHS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2];

interface EngineerLanyardPassProps {
  locale: Locale;
  linkedinUrl: string;
}

/**
 * Interactive 3D Physics Engineer Credential Lanyard Pass
 * - Hooke's law 2D spring-pendulum physics with 3D rotational inertia (60-144Hz)
 * - Woven dual-ribbon curved SVG lanyard + anodized metallic clasp
 * - 180-degree 3D flip revealing an ISO-valid scannable LinkedIn QR code
 */
export function EngineerLanyardPass({
  locale,
  linkedinUrl,
}: EngineerLanyardPassProps) {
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
    vx: 3.4,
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
      const anchorY = 74 + y;
      const ctrlY = Math.max(24, anchorY * 0.48);

      // Curved woven V-lanyard ribbons converging into metal clasp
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

      const rotZ = -x * 0.125;
      const baseFlip = flipped ? 180 : 0;
      const rotY = baseFlip + x * 0.2;
      const rotX = -y * 0.16;

      rigEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

      if (glareEl) {
        const gx = Math.max(10, Math.min(90, 50 + x * 0.35));
        const gy = Math.max(10, Math.min(90, 28 + y * 0.35));
        glareEl.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(148, 197, 255, 0.26) 0%, rgba(255, 255, 255, 0.06) 34%, transparent 66%)`;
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
        const wasInView = physRef.current.inView;
        physRef.current.inView = entry.isIntersecting;
        if (entry.isIntersecting && !wasInView) {
          // Gentle pendulum impulse upon entering viewport
          if (Math.abs(physRef.current.vx) < 0.4) {
            physRef.current.vx = 2.8;
          }
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.1 }
    );

    io.observe(stageEl);

    const handleVis = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (physRef.current.inView) {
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
  }, [flipped, prefersReducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow clicking links on the back face without hijacking click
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
    const nextY = Math.max(-32, Math.min(88, e.clientY - s.startY));
    s.vx = (nextX - s.x) * 0.45;
    s.vy = (nextY - s.y) * 0.45;
    s.x = nextX;
    s.y = nextY;
  };

  const handlePointerUp = () => {
    physRef.current.dragging = false;
  };

  return (
    <div
      ref={stageRef}
      data-bounds
      className="relative flex min-h-[430px] w-full flex-col items-center justify-start pt-[70px] pb-4 select-none sm:min-h-[455px]"
      style={{ perspective: "1100px" }}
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

      {/* 3D Suspended Credential Card Rig */}
      <div
        ref={rigRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-cursor-label="Tarik Kartu ↕"
        data-cursor-label-id="Tarik Kartu ↕"
        data-cursor-label-en="Pull Badge ↕"
        className="relative h-[306px] w-[216px] cursor-grab touch-none active:cursor-grabbing sm:h-[322px] sm:w-[228px]"
        style={{
          transformStyle: "preserve-3d",
          transition: prefersReducedMotion
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : undefined,
        }}
      >
        {/* Brushed Aluminum Top Lanyard Clasp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[18px] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
        >
          <span className="h-[12px] w-[18px] rounded-t-[4px] border border-white/30 bg-gradient-to-b from-[#94A3B8] to-[#475569]" />
          <span className="h-[10px] w-[28px] rounded-[3px] border border-white/25 bg-gradient-to-b from-[#CBD5E1] via-[#64748B] to-[#334155] shadow-md" />
        </div>

        {/* ================= FRONT FACE: ANODIZED ENGINEER CREDENTIAL ================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] p-4 text-[#F1F5FF]"
          style={{
            backfaceVisibility: "hidden",
            background:
              "linear-gradient(158deg, #1B2352 0%, #101536 56%, #0B0E26 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 0 0 1px rgba(174, 185, 255, 0.24), 0 28px 56px rgba(0, 0, 0, 0.46)",
          }}
        >
          {/* Dynamic Brushed Anodized Specular Sheen */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          />

          {/* Subtle Diagonal Micro-Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Top Slot + Credential Header */}
          <div className="relative z-20">
            {/* Punched Lanyard Slot Cutout */}
            <div className="mx-auto mb-3.5 h-[8px] w-[46px] rounded-full bg-[#070919] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]" />

            <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
              <span className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#7DA2FF]">
                ENG · CREDENTIAL
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[8.5px] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                ACTIVE
              </span>
            </div>
          </div>

          {/* Center Engineer Identity & Emblem */}
          <div className="relative z-20 my-auto py-1">
            <div className="mb-3 flex items-center justify-between">
              {/* Custom Precision Vector Device Monogram */}
              <div
                className="grid h-11 w-11 place-items-center rounded-[12px]"
                style={{
                  background: "rgba(125, 162, 255, 0.12)",
                  boxShadow: "inset 0 0 0 1px rgba(125, 162, 255, 0.28)",
                }}
              >
                <svg
                  viewBox="24 8 48 80"
                  aria-hidden="true"
                  className="h-7 w-4 overflow-visible"
                >
                  <rect
                    x="29"
                    y="12"
                    width="38"
                    height="72"
                    rx="9"
                    stroke="#7DA2FF"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle cx="48" cy="19" r="2.4" fill="#38BDF8" />
                  <path
                    d="M56.8 42.6A11.5 11.5 0 1 0 59.5 50H50"
                    stroke="#F1F5FF"
                    strokeWidth="5.8"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Brushed Champagne Contactless EMV/NFC Chip */}
              <svg
                width="34"
                height="26"
                viewBox="0 0 34 26"
                aria-hidden="true"
                className="opacity-90"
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
            </div>

            <strong className="block text-[16.5px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[17.5px]">
              Gibran Rais Hilmy Iskandar
            </strong>
            <span className="mt-1 block text-[11.5px] font-semibold text-[#9AA6D6]">
              Mobile (Flutter · Java) &amp; Backend
            </span>
          </div>

          {/* Bottom Precision Telemetry & Serial Barcode */}
          <div className="relative z-20 space-y-2.5 border-t border-white/12 pt-2.5">
            <div className="grid grid-cols-3 gap-1 text-left font-mono">
              <div>
                <span className="block text-[8px] uppercase text-[#7E8BBF]">
                  CAMPUS
                </span>
                <b className="text-[10.5px] font-bold text-white">UDINUS S7</b>
              </div>
              <div>
                <span className="block text-[8px] uppercase text-[#7E8BBF]">
                  HONORS
                </span>
                <b className="text-[10.5px] font-bold text-[#38BDF8]">
                  GPA 3.71
                </b>
              </div>
              <div>
                <span className="block text-[8px] uppercase text-[#7E8BBF]">
                  BASE
                </span>
                <b className="text-[10.5px] font-bold text-white">BREBES, ID</b>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <div
                aria-hidden="true"
                className="flex h-[13px] items-stretch gap-[1.5px] opacity-55"
              >
                {BARCODE_WIDTHS.map((w, idx) => (
                  <span
                    key={idx}
                    className="bg-white"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[8.5px] tracking-wider text-[#8C99CC]">
                2026-GRHI
              </span>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE: SCANNABLE ISO LINKEDIN QR ================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] p-4 text-[#F1F5FF]"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background:
              "linear-gradient(158deg, #131940 0%, #0C102B 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 0 0 1px rgba(174, 185, 255, 0.24), 0 28px 56px rgba(0, 0, 0, 0.46)",
          }}
        >
          <div>
            <div className="mx-auto mb-3 h-[8px] w-[46px] rounded-full bg-[#070919] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]" />
            <div className="flex items-center justify-between border-b border-white/12 pb-2">
              <span className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#38BDF8]">
                SCAN · LINKEDIN
              </span>
              <span className="font-mono text-[9px] text-[#9AA6D6]">
                ISO QR
              </span>
            </div>
          </div>

          {/* Crisp Scannable QR Matrix */}
          <div className="mx-auto my-auto rounded-[12px] bg-white p-2.5 shadow-md">
            <svg
              viewBox="-2 -2 33 33"
              width="124"
              height="124"
              shapeRendering="crispEdges"
              role="img"
              aria-label="QR Code LinkedIn Gibran Rais Hilmy Iskandar"
            >
              <rect x="-2" y="-2" width="33" height="33" fill="#FFFFFF" />
              <path d={LINKEDIN_QR_PATH} fill="#0F172A" />
            </svg>
          </div>

          <div className="border-t border-white/12 pt-2.5 text-center">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#7DA2FF] no-underline hover:text-white"
            >
              <span>in/gibranrais</span>
              <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
            </a>
            <span className="mt-0.5 block text-[9.5px] text-[#8C99CC]">
              {locale === "id"
                ? "Pindai kamera HP atau klik tautan"
                : "Scan with phone camera or click"}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Interactive Controls Bar Under Floating Pass */}
      <div className="mt-5 flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--mut)]">
          <HandGrabbing size={14} weight="bold" aria-hidden="true" />
          <span>
            {locale === "id" ? "Tarik & lepas kartu" : "Pull & release"}
          </span>
        </span>

        <span aria-hidden="true" className="text-[var(--mut)]/40">
          ·
        </span>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold text-[var(--ink)] transition-transform hover:scale-105 active:scale-95"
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
