"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { parallaxWireframeSpecs } from "@/data/navigation";
import { usePortfolioShell } from "./PortfolioShellProvider";
import type { ParallaxFrameConfig } from "@/types/portfolio";

interface ViewportMetrics {
  width: number;
  height: number;
}

interface Point2D {
  x: number;
  y: number;
}

interface GridPulse {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  tailLen: number;
  nextNodeDist: number;
  corners: Point2D[];
  accentIdx: 0 | 1;
}

function WireframeSilhouette({
  spec,
  index,
  viewport,
  reducedMotion,
}: {
  spec: ParallaxFrameConfig;
  index: number;
  viewport: ViewportMetrics;
  reducedMotion: boolean;
}) {
  const { scrollY } = useScroll();
  const scaleFactor = Math.max(0.5, Math.min(1, viewport.width / 1000));
  const frameWidth = spec.width * scaleFactor;
  const frameHeight = frameWidth * 2.1;
  const loopSpan = viewport.height + frameHeight;
  const xOffset = spec.xRatio * viewport.width - frameWidth / 2;

  const yOffset = useTransform(scrollY, (st) => {
    const effectiveScroll = reducedMotion ? 0 : st;
    return (
      (((spec.yRatio * viewport.height - effectiveScroll * spec.velocity) %
        loopSpan) +
        loopSpan) %
        loopSpan -
      frameHeight
    );
  });

  const floatDuration = 7.5 + (index % 4) * 1.4;
  const floatAmp = index % 2 === 0 ? -15 : 15;
  const tiltAmp = index % 2 === 0 ? 1.8 : -1.8;

  return (
    <motion.div
      style={{
        width: frameWidth,
        height: frameHeight,
        x: xOffset,
        y: yOffset,
        rotate: spec.rotationDeg,
      }}
      className="absolute left-0 top-0 will-change-transform"
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, floatAmp, 0],
                rotate: [0, tiltAmp, 0],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          borderRadius: frameWidth * 0.14,
          borderColor: "var(--frc)",
        }}
        className="h-full w-full border-[1.5px] bg-transparent"
      />
    </motion.div>
  );
}

/**
 * Interactive 60fps Blueprint Coordinate Grid & Orthogonal Signal Pulses
 */
function BlueprintSignalCanvas({
  theme,
  reducedMotion,
}: {
  theme: "dark" | "light";
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let gridSize = width < 640 ? 56 : 68;

    const pointer = {
      tx: -9999,
      ty: -9999,
      x: -9999,
      y: -9999,
      active: false,
    };

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      gridSize = width < 640 ? 56 : 68;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    const spawnPulse = (initialRandomInside: boolean): GridPulse => {
      const cols = Math.max(2, Math.floor(width / gridSize));
      const rows = Math.max(2, Math.floor(height / gridSize));
      const speed = 78 + Math.random() * 58;
      const tailLen = 95 + Math.random() * 45;
      const accentIdx: 0 | 1 = Math.random() < 0.55 ? 0 : 1;

      if (initialRandomInside) {
        const col = Math.floor(Math.random() * (cols + 1));
        const row = Math.floor(Math.random() * (rows + 1));
        const dirs: [number, number][] = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        const [vx, vy] = dirs[Math.floor(Math.random() * dirs.length)];
        const x = col * gridSize;
        const y = row * gridSize;
        return {
          x,
          y,
          vx,
          vy,
          speed,
          tailLen,
          nextNodeDist: gridSize,
          corners: [{ x, y }],
          accentIdx,
        };
      }

      // Spawn cleanly from one of the 4 viewport edges along a grid line
      const edge = Math.floor(Math.random() * 4);
      let x = 0;
      let y = 0;
      let vx = 1;
      let vy = 0;

      if (edge === 0) {
        // Left edge -> moving right
        x = 0;
        y = (1 + Math.floor(Math.random() * Math.max(1, rows - 1))) * gridSize;
        vx = 1;
        vy = 0;
      } else if (edge === 1) {
        // Right edge -> moving left
        x = cols * gridSize;
        y = (1 + Math.floor(Math.random() * Math.max(1, rows - 1))) * gridSize;
        vx = -1;
        vy = 0;
      } else if (edge === 2) {
        // Top edge -> moving down
        x = (1 + Math.floor(Math.random() * Math.max(1, cols - 1))) * gridSize;
        y = 0;
        vx = 0;
        vy = 1;
      } else {
        // Bottom edge -> moving up
        x = (1 + Math.floor(Math.random() * Math.max(1, cols - 1))) * gridSize;
        y = rows * gridSize;
        vx = 0;
        vy = -1;
      }

      return {
        x,
        y,
        vx,
        vy,
        speed,
        tailLen,
        nextNodeDist: gridSize,
        corners: [{ x, y }],
        accentIdx,
      };
    };

    const pulseCount = width < 640 ? 5 : 8;
    const pulses: GridPulse[] = Array.from({ length: pulseCount }, () =>
      spawnPulse(true)
    );

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === "dark";
      const lineStroke = isDark
        ? "rgba(174, 185, 255, 0.045)"
        : "rgba(58, 74, 184, 0.055)";
      const crossStroke = isDark
        ? "rgba(174, 185, 255, 0.13)"
        : "rgba(58, 74, 184, 0.14)";

      ctx.lineWidth = 1;
      ctx.strokeStyle = lineStroke;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Architectural '+' crosshairs at every 2nd intersection
      ctx.strokeStyle = crossStroke;
      ctx.beginPath();
      for (let x = gridSize; x < width; x += gridSize * 2) {
        for (let y = gridSize; y < height; y += gridSize * 2) {
          ctx.moveTo(x - 3.5, y + 0.5);
          ctx.lineTo(x + 4.5, y + 0.5);
          ctx.moveTo(x + 0.5, y - 3.5);
          ctx.lineTo(x + 0.5, y + 4.5);
        }
      }
      ctx.stroke();
    };

    if (reducedMotion) {
      drawStaticGrid();
      const onResizeStatic = () => {
        syncCanvasSize();
        drawStaticGrid();
      };
      window.addEventListener("resize", onResizeStatic, { passive: true });
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const extractTailPolyline = (p: GridPulse): Point2D[] => {
      const pts: Point2D[] = [{ x: p.x, y: p.y }];
      let rem = p.tailLen;
      let curX = p.x;
      let curY = p.y;

      for (let i = p.corners.length - 1; i >= 0 && rem > 0; i--) {
        const c = p.corners[i];
        const dx = c.x - curX;
        const dy = c.y - curY;
        const segLen = Math.hypot(dx, dy);
        if (segLen <= 0.001) continue;

        if (segLen >= rem) {
          const ratio = rem / segLen;
          pts.push({
            x: curX + dx * ratio,
            y: curY + dy * ratio,
          });
          rem = 0;
        } else {
          pts.push({ x: c.x, y: c.y });
          rem -= segLen;
          curX = c.x;
          curY = c.y;
        }
      }

      // Trim excess old corners to keep array tiny
      if (p.corners.length > 6) {
        p.corners.splice(0, p.corners.length - 6);
      }

      return pts;
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      drawStaticGrid();

      const isDark = theme === "dark";

      // 1. Interactive Cursor Blueprint Spotlight
      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.14;
        pointer.y += (pointer.ty - pointer.y) * 0.14;

        const spotR = 240;
        const minCol = Math.max(0, Math.floor((pointer.x - spotR) / gridSize));
        const maxCol = Math.ceil((pointer.x + spotR) / gridSize);
        const minRow = Math.max(0, Math.floor((pointer.y - spotR) / gridSize));
        const maxRow = Math.ceil((pointer.y + spotR) / gridSize);

        for (let col = minCol; col <= maxCol; col++) {
          for (let row = minRow; row <= maxRow; row++) {
            const gx = col * gridSize;
            const gy = row * gridSize;
            const dist = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (dist >= spotR) continue;

            const falloff = Math.pow(1 - dist / spotR, 2);
            const alpha = falloff * (isDark ? 0.42 : 0.34);
            ctx.strokeStyle = isDark
              ? `rgba(147, 176, 255, ${alpha.toFixed(3)})`
              : `rgba(58, 74, 184, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(gx - 4.5, gy + 0.5);
            ctx.lineTo(gx + 5.5, gy + 0.5);
            ctx.moveTo(gx + 0.5, gy - 4.5);
            ctx.lineTo(gx + 0.5, gy + 5.5);
            ctx.stroke();
          }
        }
      }

      // 2. Autonomous Orthogonal Signal Pulses
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        let step = p.speed * dt;

        while (step > 0) {
          if (step >= p.nextNodeDist) {
            p.x += p.vx * p.nextNodeDist;
            p.y += p.vy * p.nextNodeDist;
            p.x = Math.round(p.x / gridSize) * gridSize;
            p.y = Math.round(p.y / gridSize) * gridSize;
            step -= p.nextNodeDist;

            // 32% chance to make a crisp 90-degree orthogonal turn at intersection
            if (Math.random() < 0.32) {
              const turnSign = Math.random() < 0.5 ? 1 : -1;
              const nextVx = -p.vy * turnSign;
              const nextVy = p.vx * turnSign;
              p.vx = nextVx;
              p.vy = nextVy;
              p.corners.push({ x: p.x, y: p.y });
            }
            p.nextNodeDist = gridSize;
          } else {
            p.x += p.vx * step;
            p.y += p.vy * step;
            p.nextNodeDist -= step;
            step = 0;
          }
        }

        // Respawn if well outside viewport bounds
        const margin = p.tailLen + 60;
        if (
          p.x < -margin ||
          p.x > width + margin ||
          p.y < -margin ||
          p.y > height + margin
        ) {
          pulses[i] = spawnPulse(false);
          continue;
        }

        const poly = extractTailPolyline(p);
        if (poly.length >= 2) {
          const rgb = isDark
            ? p.accentIdx === 0
              ? "162, 180, 255"
              : "56, 189, 248"
            : p.accentIdx === 0
              ? "67, 83, 204"
              : "2, 132, 199";

          const tailPt = poly[poly.length - 1];
          const grad = ctx.createLinearGradient(tailPt.x, tailPt.y, p.x, p.y);
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(0.55, `rgba(${rgb}, ${isDark ? "0.22" : "0.18"})`);
          grad.addColorStop(1, `rgba(${rgb}, ${isDark ? "0.72" : "0.58"})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(poly[0].x + 0.5, poly[0].y + 0.5);
          for (let k = 1; k < poly.length; k++) {
            ctx.lineTo(poly[k].x + 0.5, poly[k].y + 0.5);
          }
          ctx.stroke();

          // Leading signal spark dot
          ctx.fillStyle = `rgba(${rgb}, ${isDark ? "0.9" : "0.75"})`;
          ctx.beginPath();
          ctx.arc(p.x + 0.5, p.y + 0.5, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("resize", syncCanvasSize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("mouseleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncCanvasSize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [theme, reducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />;
}

export function ParallaxFrames() {
  const { theme } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [viewport, setViewport] = useState<ViewportMetrics | null>(null);

  useEffect(() => {
    const updateSize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Breathing Ambient Atmospheric Radial Glows */}
      <div
        className="ambient-drift-a absolute -left-[12%] -top-[14%] h-[58vw] max-h-[680px] min-h-[320px] w-[58vw] max-w-[680px] min-w-[320px] rounded-full blur-[110px]"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(125, 146, 244, 0.26) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(64, 88, 214, 0.22) 0%, transparent 70%)",
        }}
      />
      <div
        className="ambient-drift-b absolute -bottom-[16%] -right-[10%] h-[54vw] max-h-[640px] min-h-[300px] w-[54vw] max-w-[640px] min-w-[300px] rounded-full blur-[115px]"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(14, 116, 190, 0.18) 0%, transparent 70%)",
        }}
      />

      {/* Layer 2: Interactive Blueprint Grid + Live Orthogonal Signal Pulses */}
      <BlueprintSignalCanvas
        theme={theme}
        reducedMotion={prefersReducedMotion}
      />

      {/* Layer 3: Floating + Scroll-Parallax Wireframe Silhouettes */}
      {viewport &&
        parallaxWireframeSpecs.map((spec, idx) => (
          <WireframeSilhouette
            key={idx}
            index={idx}
            spec={spec}
            viewport={viewport}
            reducedMotion={prefersReducedMotion}
          />
        ))}
    </div>
  );
}
