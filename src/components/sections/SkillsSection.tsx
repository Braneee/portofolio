"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { developerProfile } from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { skillArchitectureLayers } from "@/data/skills";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

export function SkillsSection() {
  const { locale } = usePortfolioShell();
  const t = uiStrings[locale];
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [popTick, setPopTick] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeNote = useMemo(() => {
    if (!selectedSkill) return developerProfile.defaultSkillHint[locale];
    for (const layer of skillArchitectureLayers) {
      const found = layer.skills.find((s) => s.name === selectedSkill);
      if (found) return found.usageProof[locale];
    }
    return developerProfile.defaultSkillHint[locale];
  }, [selectedSkill, locale]);

  const handleSelectChip = (skillName: string) => {
    setSelectedSkill(skillName);
    setPopTick((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="s-keahlian"
      className="relative z-10 mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-[6vw] lg:py-[11vh]"
    >
      <h2 className="mb-7 text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em] sm:mb-9">
        {t.skillsHeading}
      </h2>

      <div className="grid gap-3 sm:gap-3.5">
        {skillArchitectureLayers.map((layer, layerIdx) => (
          <div
            key={layer.id}
            data-bounds
            style={
              {
                backgroundColor: layer.surfaceCssVar,
                "--layer-idx": layerIdx,
                transitionDelay: `${layerIdx * 130}ms`,
              } as React.CSSProperties
            }
            className={`grid grid-cols-1 items-start gap-4 rounded-[16px] p-4 transition-all duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)] sm:p-[22px] md:ml-[calc(var(--layer-idx)*2.4vw)] md:grid-cols-[200px_1fr] md:items-center md:gap-5 ${
              revealed
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-8 scale-[0.97] opacity-0"
            }`}
          >
            <div>
              <h3 className="text-[19px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[21px]">
                {layer.title[locale]}
                <small className="mt-1 block text-[13px] font-medium text-[var(--mut)]">
                  {layer.subtitle[locale]}
                </small>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {layer.skills.map((chip) => {
                const isSelected = selectedSkill === chip.name;
                return (
                  <button
                    key={chip.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectChip(chip.name)}
                    className={`min-h-[42px] cursor-pointer rounded-[8px] px-3.5 py-2 text-[13.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] sm:px-4 sm:py-2.5 sm:text-[14.5px] ${
                      isSelected
                        ? "bg-[var(--ink)] text-[var(--onink)]"
                        : "bg-[var(--glass)] text-[var(--ink)]"
                    }`}
                  >
                    {chip.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        data-bounds
        className="mt-5 rounded-[12px] border-l-[3px] px-4 py-3 sm:mt-6 sm:max-w-[58ch] sm:px-5 sm:py-3.5"
        style={{
          backgroundColor: "var(--glass)",
          borderLeftColor: "var(--acc)",
        }}
      >
        <p
          key={`${popTick}-${locale}`}
          aria-live="polite"
          className="text-pop min-h-[2.6em] text-[15.5px] font-medium leading-[1.5] text-[var(--ink)] sm:text-[17.5px]"
        >
          {selectedSkill && (
            <strong className="mr-1.5 font-bold text-[var(--hl)]">
              {selectedSkill}:
            </strong>
          )}
          {activeNote}
        </p>
      </div>
    </section>
  );
}
