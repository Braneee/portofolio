"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Plus,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import {
  SiCelery,
  SiDart,
  SiDjango,
  SiDocker,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiLangchain,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { uiStrings } from "@/data/navigation";
import { skillArchitectureLayers } from "@/data/skills";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";
import type {
  Locale,
  SkillChipItem,
  SkillIconKey,
} from "@/types/portfolio";

const QUINTIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Monochrome-first brand glyph (uses `currentColor` so all icons share
 * calm typographic harmony instead of clashing rainbow colors).
 */
function TechBrandLogo({
  iconKey,
  size = 18,
  className = "",
}: {
  iconKey: SkillIconKey;
  size?: number;
  className?: string;
}) {
  switch (iconKey) {
    case "flutter":
      return <SiFlutter size={size} className={className} aria-hidden="true" />;
    case "dart":
      return <SiDart size={size} className={className} aria-hidden="true" />;
    case "java":
      return <SiOpenjdk size={size} className={className} aria-hidden="true" />;
    case "riverpod":
      return (
        <TreeStructure
          size={size + 1}
          weight="regular"
          className={className}
          aria-hidden="true"
        />
      );
    case "nextjs":
      return (
        <SiNextdotjs size={size} className={className} aria-hidden="true" />
      );
    case "react":
      return <SiReact size={size} className={className} aria-hidden="true" />;
    case "typescript":
      return (
        <SiTypescript size={size - 1} className={className} aria-hidden="true" />
      );
    case "tailwindcss":
      return (
        <SiTailwindcss size={size} className={className} aria-hidden="true" />
      );
    case "laravel":
      return <SiLaravel size={size} className={className} aria-hidden="true" />;
    case "php":
      return <SiPhp size={size + 3} className={className} aria-hidden="true" />;
    case "django":
      return <SiDjango size={size} className={className} aria-hidden="true" />;
    case "flask":
      return <SiFlask size={size} className={className} aria-hidden="true" />;
    case "python":
      return <SiPython size={size} className={className} aria-hidden="true" />;
    case "celery":
      return <SiCelery size={size} className={className} aria-hidden="true" />;
    case "rabbitmq":
      return (
        <SiRabbitmq size={size - 1} className={className} aria-hidden="true" />
      );
    case "docker":
      return (
        <SiDocker size={size + 1} className={className} aria-hidden="true" />
      );
    case "supabase":
      return (
        <SiSupabase size={size - 1} className={className} aria-hidden="true" />
      );
    case "firebase":
      return (
        <SiFirebase size={size} className={className} aria-hidden="true" />
      );
    case "hive-sqlite":
      return <SiSqlite size={size} className={className} aria-hidden="true" />;
    case "postgresql":
      return (
        <SiPostgresql size={size} className={className} aria-hidden="true" />
      );
    case "mysql":
      return (
        <SiMysql size={size + 3} className={className} aria-hidden="true" />
      );
    case "redis":
      return (
        <SiRedis size={size - 1} className={className} aria-hidden="true" />
      );
    case "pytorch":
      return <SiPytorch size={size} className={className} aria-hidden="true" />;
    case "langchain":
      return (
        <SiLangchain size={size + 1} className={className} aria-hidden="true" />
      );
  }
}

interface InlineSkillSheetProps {
  skill: SkillChipItem;
  locale: Locale;
  attachedToGrid?: boolean;
  prefersReducedMotion: boolean;
  copyLabel: string;
  copiedLabel: string;
  onClose: () => void;
}

function InlineSkillSheet({
  skill,
  locale,
  attachedToGrid = false,
  prefersReducedMotion,
  copyLabel,
  copiedLabel,
  onClose,
}: InlineSkillSheetProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [skill.id]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(skill.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
      transition={{ duration: 0.34, ease: QUINTIC_EASE }}
      className="overflow-hidden"
    >
      <div
        className={
          attachedToGrid
            ? "border-t"
            : "mt-3.5 overflow-hidden rounded-[12px] border"
        }
        style={{
          borderColor: "rgba(var(--ir), 0.13)",
          backgroundColor: "rgba(var(--ir), 0.03)",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${skill.id}-${locale}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: QUINTIC_EASE }}
            aria-live="polite"
            className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr]"
          >
            {/* Left: Practical Engineering Notes (Zero nested sub-cards, zero 01/02/03 boxes) */}
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <TechBrandLogo
                    iconKey={skill.id}
                    size={20}
                    className="shrink-0 text-[var(--ink)]"
                  />
                  <div>
                    <h4 className="text-[17px] font-semibold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[18px]">
                      {skill.name}
                    </h4>
                    <p className="mt-0.5 text-[12.5px] text-[var(--mut)]">
                      {skill.categoryTag[locale]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={
                    locale === "id"
                      ? `Tutup detail ${skill.name}`
                      : `Close ${skill.name} details`
                  }
                  className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-[8px] text-[var(--mut)] transition-colors hover:bg-[rgba(var(--ir),0.06)] hover:text-[var(--ink)] active:scale-95"
                >
                  <X size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3.5 text-[14px] leading-[1.62] text-[var(--mut)] sm:text-[14.5px]">
                {skill.techSummary[locale]}
              </p>

              <ul className="mt-4 space-y-2.5">
                {skill.coreCapabilities[locale].map((cap, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[13.5px] leading-[1.56] text-[var(--ink)] sm:text-[14px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-px w-3 shrink-0 bg-[var(--hl)]"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Clean Implementation Code Frame */}
            <div
              className="flex flex-col border-t lg:border-l lg:border-t-0"
              style={{
                borderColor: "rgba(var(--ir), 0.13)",
                backgroundColor: "rgba(var(--ir), 0.022)",
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-2.5 text-[12px]"
                style={{ borderBottom: "1px solid rgba(var(--ir), 0.1)" }}
              >
                <span className="font-mono text-[11.5px] text-[var(--mut)]">
                  {skill.codeFile}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-[11.5px] font-semibold text-[var(--mut)] transition-colors hover:text-[var(--ink)] active:scale-95"
                >
                  {copied ? (
                    <Check size={12} weight="bold" aria-hidden="true" />
                  ) : (
                    <Copy size={12} weight="bold" aria-hidden="true" />
                  )}
                  <span>{copied ? copiedLabel : copyLabel}</span>
                </button>
              </div>

              <pre className="flex-1 overflow-x-auto p-4 font-mono text-[12px] leading-[1.66] text-[var(--ink)] select-text sm:p-5 sm:text-[12.5px]">
                <code>{skill.codeSnippet}</code>
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const { locale } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const t = uiStrings[locale];

  // Collapsed by default so the section maintains calm editorial poise
  const [selectedId, setSelectedId] = useState<SkillIconKey | null>(null);

  useEffect(() => {
    if (!selectedId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId]);

  const handleToggleSkill = (id: SkillIconKey) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleCellPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="s-keahlian"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
    >
      {/* Editorial Vertical Header (No split-header floater, no micro-caps counter) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: QUINTIC_EASE }}
        className="mb-12 max-w-[580px] sm:mb-14"
      >
        <h2 className="text-[clamp(30px,4.4vw,52px)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink)]">
          {t.skillsHeading}
        </h2>
        <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[var(--mut)] sm:text-[17px]">
          {t.skillsSub}
        </p>
      </motion.div>

      {/* Open Architectural Ledger: 3 Horizontal Hairline Bands */}
      <div
        className="border-b"
        style={{ borderColor: "rgba(var(--ir), 0.13)" }}
      >
        {skillArchitectureLayers.map((layer, layerIdx) => {
          const isSupportingLayer = layer.id === "data";
          const activeLayerSkill =
            layer.skills.find((s) => s.id === selectedId) ?? null;

          return (
            <motion.div
              key={layer.id}
              data-bounds
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : layerIdx * 0.06,
                ease: QUINTIC_EASE,
              }}
              className="grid grid-cols-1 gap-7 border-t py-9 sm:py-12 lg:grid-cols-[310px_1fr] lg:gap-12 xl:grid-cols-[350px_1fr] xl:gap-16"
              style={{ borderColor: "rgba(var(--ir), 0.13)" }}
            >
              {/* Left Column: Domain Heading & Practical Scope */}
              <div className="max-w-[42ch]">
                <h3 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--ink)] sm:text-[22px]">
                  {layer.title[locale]}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[var(--mut)]">
                  {layer.subtitle[locale]}
                </p>
              </div>

              {/* Right Column: Seamless 1px Hairline Matrix for Primary Mobile & Web; Compact Pills for Supporting */}
              <div className="min-w-0">
                {!isSupportingLayer ? (
                  <div
                    className="overflow-hidden rounded-[12px] border"
                    style={{ borderColor: "rgba(var(--ir), 0.13)" }}
                  >
                    <div className="-mb-px -mr-px grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
                      {layer.skills.map((skill) => {
                        const isSelected = skill.id === selectedId;
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            aria-expanded={isSelected}
                            onClick={() => handleToggleSkill(skill.id)}
                            onPointerMove={handleCellPointerMove}
                            className={`arch-spotlight-card group relative flex min-h-[112px] cursor-pointer flex-col justify-between border-b border-r p-4 text-left transition-colors duration-200 sm:min-h-[120px] sm:p-5 ${
                              isSelected
                                ? "bg-[rgba(var(--ir),0.065)]"
                                : "bg-transparent hover:bg-[rgba(var(--ir),0.025)]"
                            }`}
                            style={{ borderColor: "rgba(var(--ir), 0.13)" }}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="skill-ledger-active-bar"
                                aria-hidden="true"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 32,
                                }}
                                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--hl)]"
                              />
                            )}

                            <div className="relative z-10 flex w-full items-center justify-between gap-3">
                              <TechBrandLogo
                                iconKey={skill.id}
                                size={19}
                                className={`transition-colors duration-200 ${
                                  isSelected
                                    ? "text-[var(--ink)]"
                                    : "text-[var(--mut)] group-hover:text-[var(--ink)]"
                                }`}
                              />
                              <Plus
                                size={14}
                                weight="bold"
                                aria-hidden="true"
                                className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                  isSelected
                                    ? "rotate-45 text-[var(--hl)] opacity-100"
                                    : "text-[var(--mut)] opacity-45 group-hover:text-[var(--ink)] group-hover:opacity-90"
                                }`}
                              />
                            </div>

                            <div className="relative z-10 mt-5">
                              <span className="block text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ink)] sm:text-[16px]">
                                {skill.name}
                              </span>
                              <span className="mt-0.5 block text-[12.5px] leading-[1.42] text-[var(--mut)]">
                                {skill.categoryTag[locale]}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {activeLayerSkill && (
                        <InlineSkillSheet
                          key="primary-inline-sheet"
                          skill={activeLayerSkill}
                          locale={locale}
                          attachedToGrid={true}
                          prefersReducedMotion={prefersReducedMotion}
                          copyLabel={t.copySnippet}
                          copiedLabel={t.snippetCopied}
                          onClose={() => setSelectedId(null)}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {layer.skills.map((skill) => {
                        const isSelected = skill.id === selectedId;
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            aria-expanded={isSelected}
                            onClick={() => handleToggleSkill(skill.id)}
                            className={`group inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[8px] border px-3.5 py-1.5 text-[13px] transition-colors duration-200 active:scale-[0.98] sm:text-[13.5px] ${
                              isSelected
                                ? "bg-[rgba(var(--ir),0.08)] font-semibold text-[var(--ink)]"
                                : "bg-transparent font-medium text-[var(--mut)] hover:bg-[rgba(var(--ir),0.03)] hover:text-[var(--ink)]"
                            }`}
                            style={{
                              borderColor: isSelected
                                ? "var(--hl)"
                                : "rgba(var(--ir), 0.14)",
                            }}
                          >
                            <TechBrandLogo
                              iconKey={skill.id}
                              size={14}
                              className={`transition-colors duration-200 ${
                                isSelected
                                  ? "text-[var(--ink)]"
                                  : "text-[var(--mut)] group-hover:text-[var(--ink)]"
                              }`}
                            />
                            <span>{skill.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {activeLayerSkill && (
                        <InlineSkillSheet
                          key="supporting-inline-sheet"
                          skill={activeLayerSkill}
                          locale={locale}
                          attachedToGrid={false}
                          prefersReducedMotion={prefersReducedMotion}
                          copyLabel={t.copySnippet}
                          copiedLabel={t.snippetCopied}
                          onClose={() => setSelectedId(null)}
                        />
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
