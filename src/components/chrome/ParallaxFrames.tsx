"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { usePortfolioShell } from "./PortfolioShellProvider";

interface BeamSpec {
  originRatio: number;
  baseAngleDeg: number;
  swayDeg: number;
  swaySpeed: number;
  driftPx: number;
  halfWidth: number;
  flareRatio: number;
  rgbDark: string;
  rgbLight: string;
  peakDark: number;
  peakLight: number;
  parallaxDepth: number;
  phase: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
}

const AURORA_BEAMS: BeamSpec[] = [
  {
    originRatio: 0.16,
    baseAngleDeg: 24,
    swayDeg: 3.2,
    swaySpeed: 0.26,
    driftPx: 54,
    halfWidth: 165,
    flareRatio: 1.65,
    rgbDark: "82, 118, 255",
    rgbLight: "79, 95, 208",
    peakDark: 0.115,
    peakLight: 0.11,
    parallaxDepth: 0.045,
    phase: 0.2,
  },
  {
    originRatio: 0.34,
    baseAngleDeg: 21,
    swayDeg: 2.6,
    swaySpeed: 0.34,
    driftPx: 42,
    halfWidth: 92,
    flareRatio: 1.5,
    rgbDark: "56, 189, 248",
    rgbLight: "14, 165, 233",
    peakDark: 0.135,
    peakLight: 0.125,
    parallaxDepth: 0.075,
    phase: 1.7,
  },
  {
    originRatio: 0.52,
    baseAngleDeg: 19,
    swayDeg: 3.6,
    swaySpeed: 0.22,
    driftPx: 68,
    halfWidth: 210,
    flareRatio: 1.75,
    rgbDark: "120, 148, 255",
    rgbLight: "99, 116, 228",
    peakDark: 0.09,
    peakLight: 0.095,
    parallaxDepth: 0.035,
    phase: 3.1,
  },
  {
    originRatio: 0.68,
    baseAngleDeg: 17,
    swayDeg: 2.8,
    swaySpeed: 0.39,
    driftPx: 48,
    halfWidth: 84,
    flareRatio: 1.45,
    rgbDark: "45, 212, 191",
    rgbLight: "2, 132, 199",
    peakDark: 0.095,
    peakLight: 0.09,
    parallaxDepth: 0.065,
    phase: 4.4,
  },
  {
    originRatio: 0.84,
    baseAngleDeg: 15,
    swayDeg: 3.0,
    swaySpeed: 0.29,
    driftPx: 52,
    halfWidth: 150,
    flareRatio: 1.6,
    rgbDark: "96, 165, 250",
    rgbLight: "59, 130, 246",
    peakDark: 0.1,
    peakLight: 0.095,
    parallaxDepth: 0.05,
    phase: 5.5,
  },
];

/**
 * Volumetric Aurora Light Beams & Atmospheric Micro-Dust Canvas
 * - Feathered Gaussian diagonal light shafts with zero hard polygon edges
 * - Subtle interactive mouse & scroll parallax
 * - Floating micro-dust motes that brighten optically inside light shafts
 */
export function ParallaxFrames() {
  const { theme } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ptr = {
      tx: width * 0.5,
      ty: height * 0.35,
      x: width * 0.5,
      y: height * 0.35,
    };

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    const moteCount = width < 640 ? 24 : 42;
    const motes: DustMote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.35) * 0.012,
      vy: -(0.008 + Math.random() * 0.016),
      radius: 0.85 + Math.random() * 1.45,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.1 + Math.random() * 1.4,
    }));

    const drawScene = (timeSec: number, dt: number) => {
      const isDark = theme === "dark";
      ctx.clearRect(0, 0, width, height);

      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;

      const mouseOffsetX = ptr.x - width * 0.5;
      const scrollFactor = window.scrollY * 0.03;
      const beamLength = Math.hypot(width, height) * 1.18;
      const mobileWidthScale = width < 640 ? 0.65 : 1;

      // Additive luminous blending in Dark Mode; clean translucent blending in Light Mode
      ctx.save();
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";

      const beamCentersX: number[] = [];

      for (let i = 0; i < AURORA_BEAMS.length; i++) {
        const b = AURORA_BEAMS[i];
        const sway = Math.sin(timeSec * b.swaySpeed + b.phase);
        const drift = Math.cos(timeSec * (b.swaySpeed * 0.8) + b.phase) * b.driftPx;

        const originX =
          width * b.originRatio +
          drift +
          mouseOffsetX * b.parallaxDepth -
          scrollFactor * (i % 2 === 0 ? 0.5 : -0.35);
        const originY = -height * 0.16;

        beamCentersX.push(originX + height * 0.38);

        const angleRad = ((b.baseAngleDeg + sway * b.swayDeg) * Math.PI) / 180;
        const topHalf = b.halfWidth * mobileWidthScale;
        const botHalf = topHalf * b.flareRatio;
        const rgb = isDark ? b.rgbDark : b.rgbLight;
        const peak = (isDark ? b.peakDark : b.peakLight) * (0.88 + 0.12 * Math.sin(timeSec * 0.5 + b.phase));

        ctx.save();
        ctx.translate(originX, originY);
        ctx.rotate(-angleRad);

        // Cross-beam Gaussian softness gradient (zero hard edges on left/right)
        const crossGrad = ctx.createLinearGradient(-botHalf, 0, botHalf, 0);
        crossGrad.addColorStop(0, `rgba(${rgb}, 0)`);
        crossGrad.addColorStop(0.22, `rgba(${rgb}, ${(peak * 0.35).toFixed(4)})`);
        crossGrad.addColorStop(0.5, `rgba(${rgb}, ${peak.toFixed(4)})`);
        crossGrad.addColorStop(0.78, `rgba(${rgb}, ${(peak * 0.35).toFixed(4)})`);
        crossGrad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = crossGrad;
        ctx.beginPath();
        ctx.moveTo(-topHalf, 0);
        ctx.lineTo(topHalf, 0);
        ctx.lineTo(botHalf, beamLength);
        ctx.lineTo(-botHalf, beamLength);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();

      // Soft bottom vignette fade so beams dissolve naturally into deeper sections
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const fadeGrad = ctx.createLinearGradient(0, height * 0.58, 0, height);
      fadeGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
      fadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.52)");
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(0, height * 0.58, width, height * 0.42);
      ctx.restore();

      // Floating Luminous Atmospheric Micro-Dust Motes
      ctx.save();
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (dt > 0) {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.y < -0.04) {
            m.y = 1.04;
            m.x = Math.random();
          }
          if (m.x < -0.04) m.x = 1.04;
          if (m.x > 1.04) m.x = -0.04;
        }

        const px = m.x * width + Math.sin(timeSec * 0.7 + m.phase) * 14;
        const py = m.y * height;

        // Brighten motes optically when passing near a light shaft or pointer
        let catchlight = 0;
        for (let k = 0; k < beamCentersX.length; k++) {
          const distBeam = Math.abs(px - beamCentersX[k]);
          if (distBeam < 140) {
            catchlight = Math.max(catchlight, 1 - distBeam / 140);
          }
        }
        const distPtr = Math.hypot(px - ptr.x, py - ptr.y);
        if (distPtr < 180) {
          catchlight = Math.max(catchlight, (1 - distPtr / 180) * 0.9);
        }

        const twinkle =
          0.18 +
          0.26 * (0.5 + 0.5 * Math.sin(timeSec * m.twinkleSpeed + m.phase)) +
          catchlight * 0.34;
        const verticalFade = 1 - Math.max(0, (m.y - 0.75) / 0.25) * 0.65;
        const alpha = Math.min(0.75, twinkle * verticalFade);

        ctx.fillStyle = isDark
          ? `rgba(216, 232, 255, ${alpha.toFixed(3)})`
          : `rgba(58, 82, 196, ${(alpha * 0.58).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(px, py, m.radius + catchlight * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    if (prefersReducedMotion) {
      drawScene(1.5, 0);
      const onResizeStatic = () => {
        syncCanvasSize();
        drawScene(1.5, 0);
      };
      window.addEventListener("resize", onResizeStatic, { passive: true });
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    const handlePointerMove = (e: PointerEvent) => {
      ptr.tx = e.clientX;
      ptr.ty = e.clientY;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      drawScene(now * 0.001, dt);
      rafId = window.requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener("resize", syncCanvasSize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibility);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncCanvasSize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [theme, prefersReducedMotion]);

  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Upper Sky Horizon Source Glow */}
      <div
        className="ambient-drift-a absolute -top-[22%] left-[8%] h-[54vh] w-[78vw] rounded-full blur-[120px]"
        style={{
          background: isLight
            ? "radial-gradient(ellipse, rgba(112, 138, 248, 0.24) 0%, rgba(56, 189, 248, 0.12) 48%, transparent 75%)"
            : "radial-gradient(ellipse, rgba(68, 104, 235, 0.24) 0%, rgba(14, 165, 233, 0.12) 48%, transparent 75%)",
        }}
      />

      {/* Subtle Counter-Balance Deep Ambient Glow */}
      <div
        className="ambient-drift-b absolute -bottom-[20%] -right-[8%] h-[46vh] w-[52vw] rounded-full blur-[130px]"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 72%)"
            : "radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, transparent 72%)",
        }}
      />

      {/* Volumetric Diagonal Aurora Light Shafts & Dust Motes */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
