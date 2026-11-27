"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  Database,
  DeviceMobile,
  GitMerge,
  TreeStructure,
} from "@phosphor-icons/react";
import {
  SiCelery,
  SiDart,
  SiDjango,
  SiDocker,
  SiFlask,
  SiFlutter,
  SiLangchain,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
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
  ArchTierId,
  SkillChipItem,
  SkillIconKey,
} from "@/types/portfolio";

function TechBrandLogo({
  iconKey,
  size = 18,
  color,
}: {
  iconKey: SkillIconKey;
  size?: number;
  color: string;
}) {
  const style = { color };
  switch (iconKey) {
    case "flutter":
      return <SiFlutter size={size} style={style} aria-hidden="true" />;
    case "dart":
      return <SiDart size={size} style={style} aria-hidden="true" />;
    case "riverpod":
      return (
        <TreeStructure
          size={size + 1}
          weight="bold"
          style={style}
          aria-hidden="true"
        />
      );
    case "nextjs":
      return <SiNextdotjs size={size} style={style} aria-hidden="true" />;
    case "react":
      return <SiReact size={size} style={style} aria-hidden="true" />;
    case "typescript":
      return <SiTypescript size={size} style={style} aria-hidden="true" />;
    case "tailwindcss":
      return <SiTailwindcss size={size} style={style} aria-hidden="true" />;
    case "laravel":
      return <SiLaravel size={size} style={style} aria-hidden="true" />;
    case "php":
      return <SiPhp size={size + 2} style={style} aria-hidden="true" />;
    case "django":
      return <SiDjango size={size} style={style} aria-hidden="true" />;
    case "flask":
      return <SiFlask size={size} style={style} aria-hidden="true" />;
    case "python":
      return <SiPython size={size} style={style} aria-hidden="true" />;
    case "celery":
      return <SiCelery size={size} style={style} aria-hidden="true" />;
    case "rabbitmq":
      return <SiRabbitmq size={size} style={style} aria-hidden="true" />;
    case "docker":
      return <SiDocker size={size + 1} style={style} aria-hidden="true" />;
    case "supabase":
      return <SiSupabase size={size} style={style} aria-hidden="true" />;
    case "hive-sqlite":
      return <SiSqlite size={size} style={style} aria-hidden="true" />;
    case "postgresql":
      return <SiPostgresql size={size} style={style} aria-hidden="true" />;
    case "mysql":
      return <SiMysql size={size + 2} style={style} aria-hidden="true" />;
    case "redis":
      return <SiRedis size={size} style={style} aria-hidden="true" />;
    case "pytorch":
      return <SiPytorch size={size} style={style} aria-hidden="true" />;
    case "langchain":
      return <SiLangchain size={size + 1} style={style} aria-hidden="true" />;
  }
}

const TIER_ACCENTS: Record<ArchTierId, string> = {
  tampilan: "#29B6F6",
  logika: "#F59E0B",
  data: "#10B981",
};

function TierGlyph({ id }: { id: ArchTierId }) {
  const color = TIER_ACCENTS[id];
  switch (id) {
    case "tampilan":
      return (
        <DeviceMobile
          size={18}
          weight="bold"
          style={{ color }}
          aria-hidden="true"
        />
      );
    case "logika":
      return (
        <Cpu size={18} weight="bold" style={{ color }} aria-hidden="true" />
      );
    case "data":
      return (
        <Database
          size={18}
          weight="bold"
          style={{ color }}
          aria-hidden="true"
        />
      );
  }
}

function ArchitectureFlowDiagram({
  activeTiers,
  brandHex,
  reducedMotion,
}: {
  activeTiers: ArchTierId[];
  brandHex: string;
  reducedMotion: boolean;
}) {
  const isUIActive = activeTiers.includes("tampilan");
  const isLogicActive = activeTiers.includes("logika");
  const isDataActive = activeTiers.includes("data");

  const bridgeLeftActive = isUIActive && (isLogicActive || isDataActive);
  const bridgeRightActive = isDataActive && (isLogicActive || isUIActive);

  const pulseColor = brandHex === "var(--ink)" ? "var(--hl)" : brandHex;

  return (
    <div className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-1.5 sm:gap-2">
      {/* Node 1: UI */}
      <div
        className={`flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[11.5px] font-bold transition-all duration-300 ${
          isUIActive
            ? "bg-[var(--ind)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--hl)]"
            : "bg-[var(--bg)] text-[var(--mut)] opacity-55"
        }`}
      >
        <DeviceMobile
          size={14}
          weight="bold"
          style={{ color: TIER_ACCENTS.tampilan }}
          aria-hidden="true"
        />
        <span>UI / Client</span>
      </div>

      {/* Conduit 1 -> 2 */}
      <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-[var(--mut)]/25">
        {bridgeLeftActive && (
          <motion.span
            initial={{ x: "-100%" }}
            animate={reducedMotion ? { x: "0%" } : { x: ["-100%", "140%"] }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 1.5, repeat: Infinity, ease: "linear" }
            }
            className="absolute inset-y-0 w-2/3 rounded-full"
            style={{ backgroundColor: pulseColor }}
          />
        )}
      </div>

      {/* Node 2: Logic */}
      <div
        className={`flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[11.5px] font-bold transition-all duration-300 ${
          isLogicActive
            ? "bg-[var(--ind)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--hl)]"
            : "bg-[var(--bg)] text-[var(--mut)] opacity-55"
        }`}
      >
        <Cpu
          size={14}
          weight="bold"
          style={{ color: TIER_ACCENTS.logika }}
          aria-hidden="true"
        />
        <span>API / Worker</span>
      </div>

      {/* Conduit 2 -> 3 */}
      <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-[var(--mut)]/25">
        {bridgeRightActive && (
          <motion.span
            initial={{ x: "-100%" }}
            animate={reducedMotion ? { x: "0%" } : { x: ["-100%", "140%"] }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.5,
                    delay: 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
            className="absolute inset-y-0 w-2/3 rounded-full"
            style={{ backgroundColor: pulseColor }}
          />
        )}
      </div>

      {/* Node 3: Data */}
      <div
        className={`flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[11.5px] font-bold transition-all duration-300 ${
          isDataActive
            ? "bg-[var(--ind)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--hl)]"
            : "bg-[var(--bg)] text-[var(--mut)] opacity-55"
        }`}
      >
        <Database
          size={14}
          weight="bold"
          style={{ color: TIER_ACCENTS.data }}
          aria-hidden="true"
        />
        <span>Data / AI</span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { locale, scrollToSection } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const t = uiStrings[locale];

  const allSkillsMap = useMemo(() => {
    const map = new Map<SkillIconKey, SkillChipItem>();
    for (const layer of skillArchitectureLayers) {
      for (const skill of layer.skills) {
        map.set(skill.id, skill);
      }
    }
    return map;
  }, []);

  const [selectedId, setSelectedId] = useState<SkillIconKey>("flutter");

  const activeSkill =
    allSkillsMap.get(selectedId) ?? skillArchitectureLayers[0].skills[0];

  const companionSet = useMemo(
    () => new Set<SkillIconKey>(activeSkill.companions),
    [activeSkill]
  );

  const activePulseHex =
    activeSkill.brandHex === "var(--ink)" ? "var(--hl)" : activeSkill.brandHex;

  return (
    <section
      id="s-keahlian"
      className="relative z-10 mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-[6vw] lg:py-[11vh]"
    >
      <div className="mb-7 sm:mb-9">
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
          {t.skillsHeading}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.52] text-[var(--mut)] sm:text-[16px]">
          {t.skillsSub}
        </p>
      </div>

      {/* Unified Architecture Workbench: Identical card surfaces + Vivid Brand Icons */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-7">
        {/* Left on Desktop / Second on Mobile: 3-Tier Clean Architecture Graph */}
        <div className="order-2 relative space-y-3.5 lg:order-1">
          {/* Vertical Signal Bus Conduit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[23px] top-10 hidden w-[2px] overflow-hidden rounded-full bg-[var(--mut)]/20 sm:block"
          >
            {activeSkill.activeTiers.length > 1 && (
              <motion.span
                initial={{ y: "-100%" }}
                animate={
                  prefersReducedMotion ? { y: "0%" } : { y: ["-100%", "220%"] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.1, repeat: Infinity, ease: "linear" }
                }
                className="block h-1/3 w-full rounded-full"
                style={{ backgroundColor: activePulseHex }}
              />
            )}
          </div>

          {skillArchitectureLayers.map((layer, layerIdx) => {
            const isTierEngaged = activeSkill.activeTiers.includes(layer.id);
            return (
              <motion.div
                key={layer.id}
                data-bounds
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: layerIdx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-[16px] p-4 transition-shadow duration-300 sm:p-5"
                style={{
                  backgroundColor: "var(--glass)",
                  boxShadow: isTierEngaged
                    ? "inset 0 0 0 1.5px rgba(var(--ir), 0.24)"
                    : "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                {/* Layer Header */}
                <div className="mb-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px]"
                      style={{
                        backgroundColor: "var(--bg)",
                        boxShadow: "inset 0 0 0 1px var(--glass-border)",
                      }}
                    >
                      <TierGlyph id={layer.id} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold leading-tight tracking-[-0.02em] sm:text-[19px]">
                        {layer.title[locale]}
                      </h3>
                      <p className="text-[12.5px] font-medium text-[var(--mut)] sm:text-[13px]">
                        {layer.subtitle[locale]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technology Nodes — Always Full Brand Color */}
                <div className="flex flex-wrap gap-2">
                  {layer.skills.map((chip) => {
                    const isSelected = chip.id === selectedId;
                    const isCompanion = companionSet.has(chip.id);

                    return (
                      <motion.button
                        key={chip.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(chip.id)}
                        whileHover={
                          prefersReducedMotion ? undefined : { y: -2 }
                        }
                        whileTap={
                          prefersReducedMotion ? undefined : { scale: 0.96 }
                        }
                        className={`relative inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[10px] px-3 py-2 text-[13.5px] transition-colors duration-200 sm:px-3.5 sm:text-[14px] ${
                          isSelected
                            ? "font-bold text-[var(--ink)]"
                            : "font-semibold text-[var(--ink)]"
                        }`}
                        style={
                          !isSelected
                            ? {
                                backgroundColor: "var(--bg)",
                                boxShadow: isCompanion
                                  ? "inset 0 0 0 1.5px var(--hl)"
                                  : "inset 0 0 0 1px var(--glass-border)",
                              }
                            : undefined
                        }
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="active-skill-pill"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                    type: "spring",
                                    stiffness: 430,
                                    damping: 32,
                                  }
                            }
                            className="absolute inset-0 rounded-[10px]"
                            style={{
                              backgroundColor: "var(--ind)",
                              boxShadow: "inset 0 0 0 1.5px var(--hl)",
                            }}
                          />
                        )}

                        <span className="relative z-10 flex items-center justify-center">
                          <TechBrandLogo
                            iconKey={chip.id}
                            size={17}
                            color={chip.brandHex}
                          />
                        </span>
                        <span className="relative z-10">{chip.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Sticky on Desktop / First on Mobile: Live Architecture Node Inspector */}
        <div
          data-bounds
          className="order-1 rounded-[16px] p-4 sm:p-6 lg:sticky lg:top-28 lg:order-2"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeSkill.id}-${locale}`}
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              {/* Selected Tech Identity Header */}
              <div className="flex items-center gap-3.5">
                <div
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px]"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1.5px var(--glass-border)",
                  }}
                >
                  <TechBrandLogo
                    iconKey={activeSkill.id}
                    size={25}
                    color={activeSkill.brandHex}
                  />
                </div>

                <div>
                  <h3 className="text-[20px] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[22px]">
                    {activeSkill.name}
                  </h3>
                  <span className="mt-0.5 block text-[13px] font-semibold text-[var(--hl)]">
                    {activeSkill.archRole[locale]}
                  </span>
                </div>
              </div>

              {/* Animated 3-Tier Data Flow Schematic */}
              <div
                className="mt-4 pt-3.5"
                style={{ borderTop: "1px solid rgba(var(--ir), 0.12)" }}
              >
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--mut)]">
                  {t.archFlowLabel}
                </span>
                <ArchitectureFlowDiagram
                  activeTiers={activeSkill.activeTiers}
                  brandHex={activeSkill.brandHex}
                  reducedMotion={prefersReducedMotion}
                />
              </div>

              {/* Production Usage Proof */}
              <p className="mt-4 text-[14.5px] leading-[1.58] text-[var(--ink)] sm:text-[15.5px]">
                {activeSkill.usageProof[locale]}
              </p>

              {/* Connected Companion Nodes */}
              {activeSkill.companions.length > 0 && (
                <div className="mt-4">
                  <span className="mb-2 flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.05em] text-[var(--mut)]">
                    <GitMerge
                      size={14}
                      weight="bold"
                      className="text-[var(--hl)]"
                      aria-hidden="true"
                    />
                    <span>{t.connectedStackLabel}</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeSkill.companions.map((compKey) => {
                      const comp = allSkillsMap.get(compKey);
                      if (!comp) return null;
                      return (
                        <button
                          key={comp.id}
                          type="button"
                          onClick={() => setSelectedId(comp.id)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-[12px] font-semibold text-[var(--ink)] transition-transform active:scale-95"
                          style={{
                            backgroundColor: "var(--bg)",
                            boxShadow: "inset 0 0 0 1px var(--glass-border)",
                          }}
                        >
                          <TechBrandLogo
                            iconKey={comp.id}
                            size={14}
                            color={comp.brandHex}
                          />
                          <span>{comp.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Deployed In Projects Badges */}
              <div
                className="mt-4 pt-3.5"
                style={{ borderTop: "1px solid rgba(var(--ir), 0.12)" }}
              >
                <span className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.05em] text-[var(--mut)]">
                  {t.usedInLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeSkill.usedInProjects.map((projName) => (
                    <button
                      key={projName}
                      type="button"
                      onClick={() => scrollToSection("proyek")}
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)] transition-transform active:scale-95"
                      style={{ backgroundColor: "var(--em)" }}
                    >
                      <span>{projName}</span>
                      <ArrowUpRight
                        size={13}
                        weight="bold"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
