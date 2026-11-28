"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowUpRight,
  Check,
  Code,
  Copy,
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
import {
  architectureScenarios,
  skillArchitectureLayers,
} from "@/data/skills";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";
import type {
  ArchTierId,
  ScenarioId,
  SkillChipItem,
  SkillIconKey,
} from "@/types/portfolio";

interface WireSegment {
  id: string;
  d: string;
  color: string;
  durationSec: number;
}

function TechBrandLogo({
  iconKey,
  size = 17,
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

function resolveWireColor(brandHex: string): string {
  return brandHex === "var(--ink)" ? "#38BDF8" : brandHex;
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
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId | null>(
    "offline"
  );
  const [inspectorTab, setInspectorTab] = useState<"arch" | "code">("arch");
  const [copiedCode, setCopiedCode] = useState(false);
  const [wires, setWires] = useState<WireSegment[]>([]);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeSkill =
    allSkillsMap.get(selectedId) ?? skillArchitectureLayers[0].skills[0];

  const activeScenario = useMemo(
    () =>
      activeScenarioId
        ? (architectureScenarios.find((s) => s.id === activeScenarioId) ?? null)
        : null,
    [activeScenarioId]
  );

  // Determine engaged nodes and directed wiring edges
  const { engagedSet, directedEdges } = useMemo(() => {
    if (activeScenario) {
      const set = new Set<SkillIconKey>(activeScenario.chain);
      const edges: [SkillIconKey, SkillIconKey, string][] = [];
      for (let i = 0; i < activeScenario.chain.length - 1; i++) {
        const fromKey = activeScenario.chain[i];
        const toKey = activeScenario.chain[i + 1];
        const fromNode = allSkillsMap.get(fromKey);
        edges.push([
          fromKey,
          toKey,
          resolveWireColor(fromNode?.brandHex ?? "#29B6F6"),
        ]);
      }
      return { engagedSet: set, directedEdges: edges };
    }

    const set = new Set<SkillIconKey>([
      activeSkill.id,
      ...activeSkill.companions,
    ]);
    const wireHex = resolveWireColor(activeSkill.brandHex);
    const edges: [SkillIconKey, SkillIconKey, string][] =
      activeSkill.companions.map((targetId) => [
        activeSkill.id,
        targetId,
        wireHex,
      ]);

    return { engagedSet: set, directedEdges: edges };
  }, [activeScenario, activeSkill, allSkillsMap]);

  // Measure real DOM positions of chips inside #graph-stage and compute smooth SVG Bezier wires
  const recomputeWires = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const stageRect = stageEl.getBoundingClientRect();
    if (stageRect.width === 0) return;

    const computed: WireSegment[] = [];

    directedEdges.forEach(([fromId, toId, color], idx) => {
      const fromEl = stageEl.querySelector<HTMLElement>(
        `[data-skill-node="${fromId}"]`
      );
      const toEl = stageEl.querySelector<HTMLElement>(
        `[data-skill-node="${toId}"]`
      );
      if (!fromEl || !toEl) return;

      const a = fromEl.getBoundingClientRect();
      const b = toEl.getBoundingClientRect();

      const axCenter = a.left - stageRect.left + a.width / 2;
      const ayCenter = a.top - stageRect.top + a.height / 2;
      const bxCenter = b.left - stageRect.left + b.width / 2;
      const byCenter = b.top - stageRect.top + b.height / 2;

      const verticalGap = Math.abs(byCenter - ayCenter);
      let d = "";

      if (verticalGap > 30) {
        const goingDown = ayCenter < byCenter;
        const y1 = goingDown
          ? a.bottom - stageRect.top
          : a.top - stageRect.top;
        const y2 = goingDown
          ? b.top - stageRect.top
          : b.bottom - stageRect.top;
        const dy = Math.max(26, Math.abs(y2 - y1) * 0.52);
        const cy1 = goingDown ? y1 + dy : y1 - dy;
        const cy2 = goingDown ? y2 - dy : y2 + dy;
        d = `M ${axCenter} ${y1} C ${axCenter} ${cy1}, ${bxCenter} ${cy2}, ${bxCenter} ${y2}`;
      } else {
        const y1 = a.bottom - stageRect.top;
        const y2 = b.bottom - stageRect.top;
        const arcDrop = 18;
        d = `M ${axCenter} ${y1} C ${axCenter} ${y1 + arcDrop}, ${bxCenter} ${y2 + arcDrop}, ${bxCenter} ${y2}`;
      }

      computed.push({
        id: `${fromId}-${toId}-${idx}`,
        d,
        color,
        durationSec: 1.45 + idx * 0.22,
      });
    });

    setWires(computed);
  }, [directedEdges]);

  useEffect(() => {
    const raf = requestAnimationFrame(recomputeWires);
    const settleTimer = setTimeout(recomputeWires, 350);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settleTimer);
    };
  }, [recomputeWires, locale]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const ro = new ResizeObserver(() => {
      requestAnimationFrame(recomputeWires);
    });
    ro.observe(stageEl);
    return () => ro.disconnect();
  }, [recomputeWires]);

  const handleSelectScenario = (scenarioId: ScenarioId) => {
    const found = architectureScenarios.find((s) => s.id === scenarioId);
    if (!found) return;
    if (activeScenarioId === scenarioId) {
      setActiveScenarioId(null);
      return;
    }
    setActiveScenarioId(scenarioId);
    setSelectedId(found.chain[0]);
  };

  const handleSelectNode = (nodeId: SkillIconKey) => {
    setSelectedId(nodeId);
    // Keep scenario active if clicked node belongs to the active scenario chain; otherwise switch to direct node wiring
    if (activeScenario && !activeScenario.chain.includes(nodeId)) {
      setActiveScenarioId(null);
    }
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeSkill.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const activeBadgeTint =
    activeSkill.brandHex === "var(--ink)"
      ? "rgba(var(--ir), 0.12)"
      : `${activeSkill.brandHex}22`;

  return (
    <section
      id="s-keahlian"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-[11vh]"
    >
      <div className="mb-6 sm:mb-8">
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
          {t.skillsHeading}
        </h2>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.52] text-[var(--mut)] sm:text-[16px]">
          {t.skillsSub}
        </p>

        {/* 1-Click System Scenario Blueprints Bar */}
        <div
          data-bounds
          className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-b pb-4"
          style={{ borderColor: "rgba(var(--ir), 0.14)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12.5px] font-bold text-[var(--mut)] sm:text-[13px]">
              {t.scenarioBarLabel}
            </span>
            {architectureScenarios.map((sc) => {
              const isOn = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`min-h-[38px] cursor-pointer rounded-[8px] px-3 py-1.5 text-[12.5px] font-bold transition-all duration-200 active:scale-[0.97] sm:text-[13px] ${
                    isOn
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink)] opacity-80 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: isOn ? "var(--ind)" : "var(--glass)",
                    boxShadow: isOn
                      ? "inset 0 0 0 1.5px var(--hl)"
                      : "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  {sc.shortLabel[locale]}
                </button>
              );
            })}
          </div>

          <span className="hidden text-[12px] font-medium text-[var(--mut)] xl:inline">
            {t.scenarioHint}
          </span>
        </div>
      </div>

      {/* Main Split Workbench: 3-Tier Interactive Graph (with Live Bezier Wires) + Node/Code Inspector */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.16fr_0.84fr] lg:gap-7">
        {/* Left on Desktop / Second on Mobile: 3-Tier Graph + SVG Wire Overlay */}
        <div
          ref={stageRef}
          className="order-2 relative flex flex-col gap-4 lg:order-1"
        >
          {/* Real-Time Curved SVG Bezier Wire Layer */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
          >
            {wires.map((w) => (
              <g key={w.id}>
                {/* Soft outer halo */}
                <path
                  d={w.d}
                  fill="none"
                  stroke={w.color}
                  strokeWidth={4}
                  strokeOpacity={0.12}
                  strokeLinecap="round"
                />
                {/* Crisp dashed circuit line */}
                <path
                  d={w.d}
                  fill="none"
                  stroke={w.color}
                  strokeWidth={1.75}
                  strokeOpacity={0.58}
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
                {/* Animated glowing data packet */}
                {!prefersReducedMotion && (
                  <circle r={3.6} fill={w.color}>
                    <animateMotion
                      dur={`${w.durationSec}s`}
                      repeatCount="indefinite"
                      path={w.d}
                    />
                  </circle>
                )}
              </g>
            ))}
          </svg>

          {skillArchitectureLayers.map((layer) => (
            <div
              key={layer.id}
              data-bounds
              onMouseMove={handleCardPointerMove}
              className="arch-spotlight-card relative z-10 rounded-[16px] p-4 sm:p-5"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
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
                    <h3 className="text-[16.5px] font-bold leading-tight tracking-[-0.02em] sm:text-[18px]">
                      {layer.title[locale]}
                    </h3>
                    <p className="text-[12px] font-medium text-[var(--mut)] sm:text-[12.5px]">
                      {layer.subtitle[locale]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tactile Keycap Technology Nodes */}
              <div className="flex flex-wrap gap-2">
                {layer.skills.map((chip) => {
                  const isSelected = chip.id === selectedId;
                  const isEngaged = engagedSet.has(chip.id);
                  const tileTint =
                    chip.brandHex === "var(--ink)"
                      ? "rgba(var(--ir), 0.12)"
                      : `${chip.brandHex}20`;
                  const borderRing =
                    chip.brandHex === "var(--ink)"
                      ? "var(--hl)"
                      : chip.brandHex;

                  return (
                    <motion.button
                      key={chip.id}
                      type="button"
                      data-skill-node={chip.id}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectNode(chip.id)}
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.96 }
                      }
                      className={`tactile-keycap relative inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-[13px] transition-all duration-200 sm:min-h-[42px] sm:px-3 sm:text-[13.5px] ${
                        isSelected
                          ? "font-bold text-[var(--ink)] opacity-100"
                          : isEngaged
                            ? "font-semibold text-[var(--ink)] opacity-100"
                            : "font-semibold text-[var(--ink)] opacity-42 hover:opacity-95"
                      }`}
                      style={{
                        backgroundColor: isSelected
                          ? "var(--ind)"
                          : "var(--bg)",
                        boxShadow: isSelected
                          ? `inset 0 1px 0 rgba(255,255,255,0.2), inset 0 0 0 1.5px ${borderRing}`
                          : isEngaged
                            ? `inset 0 1px 0 rgba(255,255,255,0.14), inset 0 0 0 1.2px ${borderRing}99`
                            : undefined,
                      }}
                    >
                      {/* Tinted Micro-Badge Housing Official Brand Logo */}
                      <span
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-[6px]"
                        style={{ backgroundColor: tileTint }}
                      >
                        <TechBrandLogo
                          iconKey={chip.id}
                          size={14}
                          color={chip.brandHex}
                        />
                      </span>
                      <span>{chip.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Sticky on Desktop / First on Mobile: Live Node & Code Pattern Inspector */}
        <div
          data-bounds
          className="order-1 rounded-[16px] p-4 sm:p-5 lg:sticky lg:top-28 lg:order-2"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          {/* Inspector Header + Segmented Architecture / Code Switch */}
          <div
            className="flex flex-wrap items-start justify-between gap-3 pb-3.5"
            style={{ borderBottom: "1px solid rgba(var(--ir), 0.12)" }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-[11px]"
                style={{
                  backgroundColor: activeBadgeTint,
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                <TechBrandLogo
                  iconKey={activeSkill.id}
                  size={23}
                  color={activeSkill.brandHex}
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[21px]">
                  {activeSkill.name}
                </h3>
                <span className="mt-0.5 block truncate text-[12.5px] font-semibold text-[var(--hl)]">
                  {activeSkill.archRole[locale]}
                </span>
              </div>
            </div>

            {/* Segmented Tab Switch: Arsitektur | Pola Kode */}
            <div
              role="tablist"
              aria-label="Mode inspektur teknologi"
              className="inline-flex shrink-0 rounded-[9px] p-1"
              style={{
                backgroundColor: "var(--bg)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={inspectorTab === "arch"}
                onClick={() => setInspectorTab("arch")}
                className={`cursor-pointer rounded-[6px] px-2.5 py-1.5 text-[12px] font-bold transition-colors ${
                  inspectorTab === "arch"
                    ? "bg-[var(--ind)] text-[var(--ink)]"
                    : "text-[var(--mut)] hover:text-[var(--ink)]"
                }`}
              >
                {t.tabArchitecture}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inspectorTab === "code"}
                onClick={() => setInspectorTab("code")}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12px] font-bold transition-colors ${
                  inspectorTab === "code"
                    ? "bg-[var(--ind)] text-[var(--ink)]"
                    : "text-[var(--mut)] hover:text-[var(--ink)]"
                }`}
              >
                <Code size={13} weight="bold" aria-hidden="true" />
                <span>{t.tabCodePattern}</span>
              </button>
            </div>
          </div>

          {/* Active Scenario Step-by-Step Chain Banner */}
          {activeScenario && (
            <div
              className="mt-3.5 rounded-[12px] p-3"
              style={{
                backgroundColor: "var(--bg)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <strong className="block text-[13px] font-bold text-[var(--hl)]">
                {activeScenario.title[locale]}
              </strong>
              <p className="mt-1 text-[12.5px] leading-[1.52] text-[var(--mut)]">
                {activeScenario.stepsSummary[locale]}
              </p>

              {/* Clickable chain sequence pills */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {activeScenario.chain.map((stepKey, idx) => {
                  const stepNode = allSkillsMap.get(stepKey);
                  if (!stepNode) return null;
                  const isCurrent = stepKey === selectedId;
                  return (
                    <button
                      key={stepKey}
                      type="button"
                      onClick={() => setSelectedId(stepKey)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2 py-1 text-[11.5px] font-bold transition-colors ${
                        isCurrent
                          ? "bg-[var(--ind)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--hl)]"
                          : "bg-[var(--glass)] text-[var(--mut)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span>{idx + 1}.</span>
                      <TechBrandLogo
                        iconKey={stepNode.id}
                        size={12}
                        color={stepNode.brandHex}
                      />
                      <span>{stepNode.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab Panels */}
          <AnimatePresence mode="wait" initial={false}>
            {inspectorTab === "arch" ? (
              <motion.div
                key={`arch-${activeSkill.id}-${locale}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{ duration: 0.18 }}
                aria-live="polite"
                className="mt-4 space-y-4"
              >
                <p className="text-[14.5px] leading-[1.58] text-[var(--ink)] sm:text-[15px]">
                  {activeSkill.usageProof[locale]}
                </p>

                {activeSkill.companions.length > 0 && (
                  <div>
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
                            onClick={() => handleSelectNode(comp.id)}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-[12px] font-semibold text-[var(--ink)] transition-transform active:scale-95"
                            style={{
                              backgroundColor: "var(--bg)",
                              boxShadow: "inset 0 0 0 1px var(--glass-border)",
                            }}
                          >
                            <TechBrandLogo
                              iconKey={comp.id}
                              size={13}
                              color={comp.brandHex}
                            />
                            <span>{comp.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={`code-${activeSkill.id}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{ duration: 0.18 }}
                className="mt-4"
              >
                <div
                  className="overflow-hidden rounded-[12px]"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <div
                    className="flex items-center justify-between px-3 py-2 text-[11.5px]"
                    style={{
                      borderBottom: "1px solid rgba(var(--ir), 0.1)",
                    }}
                  >
                    <span className="font-mono font-semibold text-[var(--mut)]">
                      {activeSkill.codeFile}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[5px] px-2 py-0.5 font-semibold text-[var(--ink)] transition-colors hover:text-[var(--hl)]"
                      style={{ backgroundColor: "var(--glass)" }}
                    >
                      {copiedCode ? (
                        <Check size={12} weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy size={12} weight="bold" aria-hidden="true" />
                      )}
                      <span>
                        {copiedCode ? t.snippetCopied : t.copySnippet}
                      </span>
                    </button>
                  </div>

                  <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-[1.62] text-[var(--ink)] select-text sm:text-[12.5px]">
                    <code>{activeSkill.codeSnippet}</code>
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Deployed-In Footer */}
          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3.5"
            style={{ borderTop: "1px solid rgba(var(--ir), 0.12)" }}
          >
            <span className="text-[12px] font-semibold text-[var(--mut)]">
              {t.usedInLabel}:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeSkill.usedInProjects.map((projName) => (
                <button
                  key={projName}
                  type="button"
                  onClick={() => scrollToSection("proyek")}
                  className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)] transition-transform active:scale-95"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  <span>{projName}</span>
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
