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

/**
 * Samsung Galaxy A73 5G (Awesome Gray) Hardware Frame
 * - 6.7" 20:9 Flat Super AMOLED+ Infinity-O proportion
 * - Slim 3-sided bezels + subtle A-series bottom chin
 * - Centered Infinity-O selfie punch-hole + top micro earpiece slit
 * - Right-edge physical Volume Rocker & Side Power Key
 * - Subtle One UI 5G status bar & bottom gesture pill
 */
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
      ? "w-[min(216px,60vw)] h-[min(458px,127vw)] sm:w-[238px] sm:h-[508px] lg:w-[246px] lg:h-[528px]"
      : "w-[min(198px,56vw)] h-[min(410px,115vw)] sm:w-[218px] sm:h-[456px] lg:w-[228px] lg:h-[478px]";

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

      <div className="relative">
        {/* Right-edge Samsung Physical Volume Rocker & Power Side Key */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3px] top-[74px] h-[42px] w-[3px] rounded-r-[2px] bg-[#4A505E] sm:top-[90px] sm:h-[50px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3px] top-[128px] h-[22px] w-[3px] rounded-r-[2px] bg-[#4A505E] sm:top-[154px] sm:h-[25px]"
        />

        {/* Awesome Gray Brushed Metallic Outer Frame */}
        <div
          {...interactiveProps}
          className={`rounded-[24px] p-[2.5px] transition-transform duration-200 sm:rounded-[26px] ${
            onClick
              ? "cursor-pointer select-none active:scale-[0.985] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--hl)]"
              : ""
          }`}
          style={{
            background:
              "linear-gradient(145deg, #5A6170 0%, #373C47 52%, #262A33 100%)",
            boxShadow: "0 28px 58px rgba(0, 0, 0, 0.3)",
          }}
        >
          {/* Inner AMOLED Black Bezel (Slim top/sides + subtle bottom chin) */}
          <div
            className={`${sizeClasses} flex flex-col rounded-[22px] bg-[#0B0D12] px-[4px] pb-[7px] pt-[4px] sm:rounded-[24px] sm:px-[4.5px] sm:pb-[8px] sm:pt-[4.5px]`}
          >
            {/* Top Micro Earpiece Speaker Slit */}
            <span
              aria-hidden="true"
              className="mx-auto mb-[1.5px] h-[1.5px] w-[28px] shrink-0 rounded-full bg-white/20"
            />

            {/* Flat 20:9 Super AMOLED+ Screen Surface */}
            <div className="relative flex-1 overflow-hidden rounded-[18px] bg-white sm:rounded-[19px]">
              {/* Centered Infinity-O Selfie Camera Punch-Hole */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[6px] z-30 h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-[#090B10] ring-1 ring-black/20 sm:h-[9px] sm:w-[9px]"
              />

              {/* Subtle One UI Status Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3.5 pt-[5px] text-[8.5px] font-bold tracking-[-0.01em] text-[#1A2234]/70 sm:text-[9.5px]"
              >
                <span>09:41</span>
                <span>5G · 98%</span>
              </div>

              {children}

              {/* Samsung One UI Gesture Navigation Pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[5px] left-1/2 z-20 h-[3px] w-[56px] -translate-x-1/2 rounded-full bg-[#1A2234]/25"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
