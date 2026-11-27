"use client";

import React from "react";

interface LaptopFrameProps {
  windowUrl: string;
  children: React.ReactNode;
}

export function LaptopFrame({ windowUrl, children }: LaptopFrameProps) {
  return (
    <div data-bounds className="relative inline-flex flex-col items-center">
      {/* Laptop Screen Lid */}
      <div
        className="relative flex h-[min(204px,55vw)] w-[min(292px,78vw)] flex-col overflow-hidden rounded-t-[14px] border-[6px] border-b-[5px] bg-white sm:h-[256px] sm:w-[388px] sm:rounded-t-[18px] sm:border-[7px] lg:h-[278px] lg:w-[424px]"
        style={{
          borderColor: "var(--bez)",
          boxShadow: "0 24px 52px rgba(0, 0, 0, 0.24)",
        }}
      >
        {/* Top Webcam Dot on Bezel */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[2px] z-30 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-white/40"
        />

        {/* Browser / Window Chrome Bar */}
        <div
          aria-hidden="true"
          className="relative z-20 flex h-[24px] shrink-0 items-center gap-2 border-b border-black/8 bg-[#F4F6FB] px-2.5 text-[#1A2234] sm:h-[28px] sm:px-3"
        >
          <div className="flex items-center gap-1">
            <span className="h-[7px] w-[7px] rounded-full bg-[#E06C75] sm:h-[8px] sm:w-[8px]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[#E5C07B] sm:h-[8px] sm:w-[8px]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[#61AFEF] sm:h-[8px] sm:w-[8px]" />
          </div>

          <div className="mx-auto flex max-w-[72%] items-center truncate rounded-[5px] bg-white px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[-0.01em] text-[#4A5380] shadow-[inset_0_0_0_1px_rgba(26,31,82,0.08)] sm:text-[10.5px]">
            <span className="truncate">{windowUrl}</span>
          </div>
        </div>

        {/* Viewport Content */}
        <div className="relative flex-1 overflow-hidden">{children}</div>
      </div>

      {/* Laptop Aluminum/Indigo Chassis Base Lip */}
      <div
        aria-hidden="true"
        className="relative h-[9px] w-[calc(100%+24px)] rounded-b-[10px] rounded-t-[2px] sm:h-[12px] sm:w-[calc(100%+36px)]"
        style={{
          backgroundColor: "var(--bez)",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.28)",
        }}
      >
        {/* Center Thumb Notch */}
        <span className="absolute left-1/2 top-0 h-[3px] w-[42px] -translate-x-1/2 rounded-b-full bg-white/25 sm:h-[4px] sm:w-[56px]" />
      </div>
    </div>
  );
}
