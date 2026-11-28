"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface LaptopFrameProps {
  windowUrl: string;
  children: React.ReactNode;
}

type ThermalMode = {
  id: "quiet" | "balance" | "performance";
  label: string;
  hex: string;
};

const FN_Q_MODES: ThermalMode[] = [
  { id: "quiet", label: "Quiet (Ice Blue)", hex: "#38BDF8" },
  { id: "balance", label: "Balance (White)", hex: "#F8FAFC" },
  { id: "performance", label: "Performance (Red)", hex: "#F43F5E" },
];

// 6-row Lenovo TrueStrike Full-Size Keyboard + Numpad layout (18 grid columns)
const KEYBOARD_ROWS: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1],
  [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1],
  [2, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 2, 1, 1],
];

/**
 * Lenovo LOQ 15 (Storm Grey) 3D Angled Product Showcase Frame
 * - Top-down 3/4 downward-left angle (-20deg pitch, -21deg yaw, -4deg roll)
 * - Gently straightens on hover so screen text becomes effortless to inspect
 * - Signature LOQ reverse camera bump + matte 3-sided bezel + LOQ chin wordmark
 * - Full recessed backlit TrueStrike keyboard + numpad + clickable Fn+Q power LED
 * - Left-shifted Mylar touchpad + 3D front & right slab edges with vent cutouts
 */
export function LaptopFrame({ windowUrl, children }: LaptopFrameProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [modeIdx, setModeIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isCompactMobile, setIsCompactMobile] = useState(false);

  useEffect(() => {
    const syncWidth = () => {
      setIsCompactMobile(window.innerWidth < 640);
    };
    syncWidth();
    window.addEventListener("resize", syncWidth, { passive: true });
    return () => window.removeEventListener("resize", syncWidth);
  }, []);

  const currentMode = FN_Q_MODES[modeIdx];

  const cycleThermalMode = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setModeIdx((prev) => (prev + 1) % FN_Q_MODES.length);
  };

  // Calibrated downward-left showcase pose vs gentle hover focus pose
  const rigTransform = prefersReducedMotion
    ? "rotateX(-14deg) rotateY(-12deg) rotateZ(-2deg)"
    : isHovered
      ? "rotateX(-9deg) rotateY(-7deg) rotateZ(-1deg)"
      : isCompactMobile
        ? "rotateX(-16deg) rotateY(-15deg) rotateZ(-3deg)"
        : "rotateX(-20deg) rotateY(-21deg) rotateZ(-4.5deg)";

  return (
    <div
      data-bounds
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-flex flex-col items-center pt-2 pb-1"
      style={{ perspective: "1180px" }}
    >
      <div
        className="relative -mb-12 ml-3 sm:-mb-14 sm:ml-6"
        style={{
          transformStyle: "preserve-3d",
          transform: rigTransform,
          transition: prefersReducedMotion
            ? "none"
            : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* 1. OPEN SCREEN LID ASSEMBLY */}
        <div
          className="relative flex flex-col items-center"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "bottom center",
            transform: "rotateX(-7deg)",
          }}
        >
          {/* Lenovo LOQ Signature Top Reverse Camera Notch */}
          <div
            aria-hidden="true"
            className="flex h-[7px] w-[72px] items-center justify-center gap-1.5 rounded-t-[5px] border-x border-t border-white/20 bg-[#2E3441] sm:h-[8px] sm:w-[88px]"
          >
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-[#090D16] ring-1 ring-white/35 sm:h-[4px] sm:w-[4px]" />
            <span className="h-[2.5px] w-[2.5px] rounded-full bg-emerald-400" />
          </div>

          {/* Matte Storm Grey Display Lid */}
          <div className="flex w-[min(266px,74vw)] flex-col rounded-t-[8px] border border-white/15 bg-[#1D212A] px-[4.5px] pb-0 pt-[4.5px] shadow-2xl sm:w-[356px] sm:px-[5.5px] sm:pt-[5.5px] lg:w-[388px]">
            {/* 16:10 Anti-Glare IPS Screen */}
            <div className="relative flex h-[min(156px,44vw)] w-full flex-col overflow-hidden rounded-[2px] bg-white sm:h-[204px] lg:h-[222px]">
              {/* Subtle IPS Diagonal Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/6 to-white/18"
              />

              {/* Window / Browser Top Bar */}
              <div
                aria-hidden="true"
                className="relative z-10 flex h-[20px] shrink-0 items-center justify-between border-b border-black/8 bg-[#F4F6FB] px-2 text-[#4A5380] sm:h-[24px] sm:px-2.5"
              >
                <div className="flex items-center gap-1">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#E06C75] sm:h-[7px] sm:w-[7px]" />
                  <span className="h-[6px] w-[6px] rounded-full bg-[#E5C07B] sm:h-[7px] sm:w-[7px]" />
                  <span className="h-[6px] w-[6px] rounded-full bg-[#61AFEF] sm:h-[7px] sm:w-[7px]" />
                </div>

                <div className="mx-1.5 flex max-w-[66%] items-center truncate rounded-[4px] bg-white px-2 py-0.5 text-[8.5px] font-semibold tracking-[-0.01em] shadow-[inset_0_0_0_1px_rgba(26,31,82,0.08)] sm:text-[10px]">
                  <span className="truncate">{windowUrl}</span>
                </div>

                <span className="text-[8px] font-bold opacity-60 sm:text-[9px]">
                  144Hz
                </span>
              </div>

              {/* Live Project Screen Viewport */}
              <div className="relative flex-1 overflow-hidden">{children}</div>
            </div>

            {/* Signature LOQ Bottom Chin Bezel */}
            <div
              aria-hidden="true"
              className="flex h-[15px] items-center justify-between bg-[#171B23] px-2.5 sm:h-[18px] sm:px-3"
            >
              <span className="w-7" />
              <span className="text-[8px] font-extrabold tracking-[0.22em] text-white/60 sm:text-[9px]">
                LOQ
              </span>
              <span className="text-[6.5px] font-semibold text-white/35 sm:text-[7.5px]">
                Lenovo
              </span>
            </div>
          </div>

          {/* Dual Barrel Hinges */}
          <div
            aria-hidden="true"
            className="flex h-[4px] w-[min(266px,74vw)] items-center justify-between bg-[#10131A] px-6 sm:h-[5px] sm:w-[356px] sm:px-8 lg:w-[388px]"
          >
            <span className="h-full w-7 bg-[#2E3442]" />
            <span className="h-full w-7 bg-[#2E3442]" />
          </div>
        </div>

        {/* 2. 3D KEYBOARD DECK & PALMREST SLOPING DOWNWARD-LEFT */}
        <div
          className="relative flex h-[168px] w-[min(266px,74vw)] flex-col justify-between rounded-b-[10px] rounded-t-[2px] px-3 pb-2.5 pt-2 sm:h-[214px] sm:w-[356px] sm:px-4 sm:pb-3 sm:pt-2.5 lg:h-[228px] lg:w-[388px]"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "top center",
            transform: "rotateX(71deg)",
            background:
              "linear-gradient(165deg, #444B5B 0%, #313745 52%, #232833 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.24), -18px 28px 38px rgba(0, 0, 0, 0.48)",
          }}
        >
          {/* Top Deck Strip + Interactive Fn+Q Center Power LED Button */}
          <div className="flex items-center justify-between px-2">
            <span
              aria-hidden="true"
              className="h-[2.5px] w-12 rounded-full bg-black/40 sm:w-16"
            />

            <button
              type="button"
              onClick={cycleThermalMode}
              data-cursor-label="Mode Fn+Q ⚡"
              data-cursor-label-id="Mode Fn+Q ⚡"
              data-cursor-label-en="Fn+Q Mode ⚡"
              title={`Fn+Q: ${currentMode.label}`}
              aria-label={`Ganti warna lampu Fn+Q Lenovo LOQ (${currentMode.label})`}
              className="grid h-[14px] w-[14px] cursor-pointer place-items-center rounded-full border border-white/25 bg-[#181C25] transition-transform hover:scale-110 sm:h-[16px] sm:w-[16px]"
            >
              <span
                className="h-[6px] w-[6px] rounded-full transition-all duration-300 sm:h-[7px] sm:w-[7px]"
                style={{
                  backgroundColor: currentMode.hex,
                  boxShadow: `0 0 9px ${currentMode.hex}`,
                }}
              />
            </button>

            <span
              aria-hidden="true"
              className="h-[2.5px] w-12 rounded-full bg-black/40 sm:w-16"
            />
          </div>

          {/* Recessed Lenovo TrueStrike Backlit Keyboard + Numpad */}
          <div
            aria-hidden="true"
            className="rounded-[5px] bg-[#11141C] p-1.5 transition-shadow duration-300 sm:p-2"
            style={{
              boxShadow: `inset 0 0 16px ${currentMode.hex}75, 0 0 8px ${currentMode.hex}30`,
            }}
          >
            <div
              className="grid gap-[2px] sm:gap-[2.5px]"
              style={{
                gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
              }}
            >
              {KEYBOARD_ROWS.map((row, rIdx) =>
                row.map((span, cIdx) => (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    className={`rounded-[1.8px] border-t border-white/15 bg-[#1B1F29] ${
                      rIdx === 0
                        ? "h-[4.5px] sm:h-[6px]"
                        : "h-[7px] sm:h-[9.5px]"
                    }`}
                    style={{
                      gridColumn: `span ${span}`,
                      borderBottom: `1.2px solid ${currentMode.hex}75`,
                    }}
                  />
                ))
              )}
            </div>
          </div>

          {/* Lower Storm Grey Palmrest: Sticker Accents + Left-Shifted Touchpad + LOQ/Lenovo Plaque */}
          <div
            aria-hidden="true"
            className="flex items-end justify-between px-1 pt-0.5"
          >
            <div className="flex items-center gap-1 opacity-55">
              <span className="h-3 w-3 rounded-[2px] border border-sky-300/40 bg-sky-500/35 sm:h-3.5 sm:w-3.5" />
              <span className="h-3 w-3.5 rounded-[2px] border border-emerald-300/40 bg-emerald-500/35 sm:h-3.5 sm:w-4" />
            </div>

            {/* Precision Mylar Touchpad */}
            <div className="-ml-5 h-[36px] w-[72px] rounded-[4px] border border-white/14 bg-[#282D39] shadow-inner sm:-ml-7 sm:h-[48px] sm:w-[98px]" />

            {/* Right Palmrest LOQ / Lenovo Tag */}
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[7px] font-black tracking-[0.18em] text-white/50 sm:text-[8px]">
                LOQ
              </span>
              <span className="rounded-[2px] bg-white/14 px-1.5 py-[0.5px] text-[6px] font-bold text-white/70 sm:text-[6.5px]">
                Lenovo
              </span>
            </div>
          </div>

          {/* 3D Front Chassis Thickness Slab Edge */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 flex h-[8px] items-center justify-center rounded-b-[4px] border-t border-white/15 sm:h-[9.5px]"
            style={{
              transformOrigin: "top center",
              transform: "rotateX(-90deg)",
              background: "linear-gradient(180deg, #222733, #12151D)",
            }}
          >
            <span className="h-[2px] w-12 rounded-full bg-white/20 sm:w-16" />
          </div>

          {/* 3D Right Side Chassis Edge with Cooling Vent & USB Cutouts */}
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 flex h-full w-[8px] flex-col items-center justify-around py-4 sm:w-[9.5px]"
            style={{
              transformOrigin: "right center",
              transform: "rotateY(90deg)",
              background: "linear-gradient(180deg, #2A303E, #161A23)",
            }}
          >
            <span className="h-5 w-[3px] rounded-xs bg-black/75" />
            <span className="h-3 w-[3px] rounded-xs bg-black/75" />
            <span className="h-2 w-[3px] rounded-full bg-black/75" />
          </div>
        </div>
      </div>
    </div>
  );
}
