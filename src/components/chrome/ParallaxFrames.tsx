"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { parallaxWireframeSpecs } from "@/data/navigation";
import type { ParallaxFrameConfig } from "@/types/portfolio";

interface ViewportMetrics {
  width: number;
  height: number;
}

function WireframeSilhouette({
  spec,
  viewport,
  reducedMotion,
}: {
  spec: ParallaxFrameConfig;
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

  return (
    <motion.div
      style={{
        width: frameWidth,
        height: frameHeight,
        borderRadius: frameWidth * 0.14,
        x: xOffset,
        y: yOffset,
        rotate: spec.rotationDeg,
        borderColor: "var(--frc)",
      }}
      className=" absolute left-0 top-0 border-[1.5px] bg-transparent will-change-transform"
    />
  );
}

export function ParallaxFrames() {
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

  if (!viewport) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {parallaxWireframeSpecs.map((spec, idx) => (
        <WireframeSilhouette
          key={idx}
          spec={spec}
          viewport={viewport}
          reducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
