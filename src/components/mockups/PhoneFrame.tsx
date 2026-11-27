"use client";

import React from "react";

interface PhoneFrameProps {
  children: React.ReactNode;
  size?: "hero" | "project";
  widthDpLabel?: string;
  heightDpLabel?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function PhoneFrame({
  children,
  size = "hero",
  widthDpLabel,
  heightDpLabel,
  onClick,
  ariaLabel,
}: PhoneFrameProps) {
  const sizeClasses =
    size === "hero"
      ? "w-[min(224px,62vw)] h-[min(460px,126vw)] sm:w-[244px] sm:h-[516px] lg:w-[252px] lg:h-[544px]"
      : "w-[min(204px,58vw)] h-[min(392px,112vw)] sm:w-[224px] sm:h-[452px] lg:w-[234px] lg:h-[486px]";

  const interactiveProps = onClick
    ? {
        role: "button" as const,
        tabIndex: 0,
        "aria-label": ariaLabel,
        onClick,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        },
      }
    : {};

  const showDimensions = Boolean(widthDpLabel && heightDpLabel);

  return (
    <div
      data-bounds
      className={`relative inline-block ${
        showDimensions ? "mr-5 mt-5 sm:mr-7 sm:mt-6" : ""
      }`}
    >
      {widthDpLabel && (
        <i aria-hidden="true" className="dm-line dm-h">
          <b className="dm-label">{widthDpLabel}</b>
        </i>
      )}
      {heightDpLabel && (
        <i aria-hidden="true" className="dm-line dm-v">
          <b className="dm-label">{heightDpLabel}</b>
        </i>
      )}

      <div
        {...interactiveProps}
        className={`${sizeClasses} relative overflow-hidden rounded-[32px] border-[7px] bg-white transition-transform duration-200 sm:rounded-[36px] sm:border-[8px] ${
          onClick
            ? "cursor-pointer select-none active:scale-[0.985] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--hl)]"
            : ""
        }`}
        style={{
          borderColor: "var(--bez)",
          boxShadow: "0 28px 58px rgba(0, 0, 0, 0.24)",
        }}
      >
        {/* Front camera punch-hole */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[8px] z-20 h-[9px] w-[9px] -translate-x-1/2 rounded-full sm:top-[9px] sm:h-[10px] sm:w-[10px]"
          style={{ backgroundColor: "var(--bez)" }}
        />

        {children}

        {/* Subtle Android gesture navigation pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6px] left-1/2 z-20 h-[3.5px] w-[64px] -translate-x-1/2 rounded-full bg-[#1A2234]/20"
        />
      </div>
    </div>
  );
}
