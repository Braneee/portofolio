"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpenText,
  DeviceMobile,
  GithubLogo,
  Laptop,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioProjects } from "@/data/projects";
import { uiStrings } from "@/data/navigation";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { LaptopFrame } from "@/components/mockups/LaptopFrame";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";
import type {
  LaptopProjectScreenSpec,
  Locale,
  PhoneProjectScreenSpec,
  ProjectCategory,
  ProjectItem,
} from "@/types/portfolio";

function PhoneProjectScreen({
  spec,
  active,
  locale,
}: {
  spec: PhoneProjectScreenSpec;
  active: boolean;
  locale: Locale;
}) {
  return (
    <div
      aria-hidden={!active}
      style={{ backgroundColor: spec.surfaceHex }}
      className={`absolute inset-0 flex flex-col gap-2 px-3.5 pb-4 pt-8 text-[#1A2234] transition-all duration-500 ease-[cubic-bezier(0.3,1.2,0.5,1)] sm:gap-2.5 sm:px-4 sm:pb-5 sm:pt-10 ${
        active
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none translate-x-7 opacity-0"
      }`}
    >
      <b className="text-[11.5px] font-bold opacity-65 sm:text-[13px]">
        {spec.appTitle}
      </b>

      {spec.variant === "menu-list" && (
        <>
          <h4 className="text-[19px] font-bold leading-none tracking-[-0.02em] sm:text-[24px]">
            {spec.promptTitle[locale]}
          </h4>
          <div className="mt-1 flex flex-col gap-1.5 sm:gap-2">
            {spec.items.map((item, idx) => (
              <div
                key={item.label.id}
                style={{
                  transitionDelay: active ? `${idx * 80 + 100}ms` : "0ms",
                }}
                className={`flex items-center gap-2 rounded-[12px] bg-white/75 p-2 text-[11.5px] font-semibold transition-all duration-400 sm:gap-2.5 sm:p-2.5 sm:text-[13px] ${
                  active
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <i
                  className="h-5 w-5 shrink-0 rounded-full sm:h-[26px] sm:w-[26px]"
                  style={{ backgroundColor: item.dotColorHex }}
                />
                <span className="truncate">{item.label[locale]}</span>
                <span className="ml-auto shrink-0 font-bold">{item.value}</span>
              </div>
            ))}
          </div>
          <div
            className={`mt-auto rounded-[12px] py-2.5 text-center text-[12px] font-bold text-white sm:py-3 sm:text-[13.5px] ${
              active ? "cta-breathe" : ""
            }`}
            style={{ backgroundColor: "var(--ob)" }}
          >
            {spec.ctaLabel[locale]}
          </div>
        </>
      )}

      {spec.variant === "finance-ledger" && (
        <>
          <h4 className="text-[19px] font-bold leading-none tracking-[-0.02em] sm:text-[24px]">
            {spec.balanceTitle}
          </h4>
          <svg
            viewBox="0 0 200 90"
            className="w-full shrink-0"
            aria-hidden="true"
          >
            <path
              className="route-path"
              d="M5 70 C40 20,60 80,95 45 S150 10,195 30"
            />
          </svg>
          <div className="flex flex-col gap-2">
            {spec.items.map((item, idx) => (
              <div
                key={item.label.id}
                style={{
                  transitionDelay: active ? `${idx * 80 + 100}ms` : "0ms",
                }}
                className={`flex items-center gap-2 rounded-[12px] bg-white/75 p-2 text-[11.5px] font-semibold transition-all duration-400 sm:gap-2.5 sm:p-2.5 sm:text-[13px] ${
                  active
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <i
                  className="h-5 w-5 shrink-0 rounded-full sm:h-[26px] sm:w-[26px]"
                  style={{ backgroundColor: item.dotColorHex }}
                />
                <span className="truncate">{item.label[locale]}</span>
                <span className="ml-auto shrink-0 font-bold">{item.value}</span>
              </div>
            ))}
          </div>
          <div
            className={`mt-auto rounded-[12px] py-2.5 text-center text-[12px] font-bold text-white sm:py-3 sm:text-[13.5px] ${
              active ? "cta-breathe" : ""
            }`}
            style={{ backgroundColor: "var(--ob)" }}
          >
            {spec.ctaLabel[locale]}
          </div>
        </>
      )}
    </div>
  );
}

function LaptopProjectScreen({
  spec,
  active,
  locale,
}: {
  spec: LaptopProjectScreenSpec;
  active: boolean;
  locale: Locale;
}) {
  return (
    <div
      aria-hidden={!active}
      style={{ backgroundColor: spec.surfaceHex }}
      className={`absolute inset-0 flex flex-col justify-between p-2.5 text-[#1A2234] transition-all duration-450 ease-[cubic-bezier(0.3,1.2,0.5,1)] sm:p-3.5 ${
        active
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Variant 1: AI Biometric Webcam Dashboard */}
      {spec.variant === "ai-biometric" && (
        <div className="grid h-full grid-cols-[0.92fr_1.08fr] gap-2.5 sm:gap-3">
          {/* Left Webcam Scanner Viewfinder */}
          <div className="relative flex flex-col items-center justify-center rounded-[10px] bg-white/75 p-2 text-center">
            <span className="mb-1 rounded-[4px] bg-[#2F3A96]/12 px-1.5 py-0.5 text-[9px] font-bold text-[#2F3A96] sm:text-[10px]">
              {spec.scanBadge}
            </span>
            <svg
              viewBox="0 0 160 160"
              className="w-[62px] sm:w-[86px]"
              aria-hidden="true"
            >
              <circle className="ring-track" cx="80" cy="80" r="60" />
              <circle className="ring-progress" cx="80" cy="80" r="60" />
            </svg>
            <span className="mt-1 text-[9.5px] font-bold leading-tight text-[#1A2234] sm:text-[11px]">
              {spec.similarityLabel[locale]}
            </span>
          </div>

          {/* Right Microservice Status & Action */}
          <div className="flex flex-col justify-between">
            <div>
              <b className="block text-[10.5px] font-bold opacity-65 sm:text-[12px]">
                {spec.appTitle}
              </b>
              <div className="mt-1.5 space-y-1.5">
                {spec.services.map((srv) => (
                  <div
                    key={srv.label.id}
                    className="flex items-center gap-1.5 rounded-[8px] bg-white/80 px-2 py-1.5 text-[10px] font-semibold sm:text-[11.5px]"
                  >
                    <i
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: srv.dotColorHex }}
                    />
                    <span className="truncate">{srv.label[locale]}</span>
                    <span className="ml-auto shrink-0 font-bold text-[#2F3A96]">
                      {srv.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`rounded-[8px] py-1.5 text-center text-[10.5px] font-bold text-white sm:py-2 sm:text-[12px] ${
                active ? "cta-breathe" : ""
              }`}
              style={{ backgroundColor: "var(--ob)" }}
            >
              {spec.ctaLabel[locale]}
            </div>
          </div>
        </div>
      )}

      {/* Variant 2: Geo-Marketplace + Midtrans Split View */}
      {spec.variant === "geo-marketplace" && (
        <div className="grid h-full grid-cols-[1.12fr_0.88fr] gap-2.5 sm:gap-3">
          <div className="flex flex-col justify-between">
            <div>
              <b className="block text-[10px] font-bold opacity-65 sm:text-[11.5px]">
                {spec.appTitle}
              </b>
              <h4 className="text-[13.5px] font-bold leading-tight tracking-[-0.02em] sm:text-[16px]">
                {spec.promptTitle[locale]}
              </h4>

              <div className="mt-1.5 space-y-1.5">
                {spec.vendors.map((v) => (
                  <div
                    key={v.label.id}
                    className="flex items-center gap-1.5 rounded-[8px] bg-white/80 px-2 py-1.5 text-[10px] font-semibold sm:text-[11.5px]"
                  >
                    <i
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{ backgroundColor: v.dotColorHex }}
                    />
                    <span className="truncate">{v.label[locale]}</span>
                    <span className="ml-auto shrink-0 font-bold">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`rounded-[8px] py-1.5 text-center text-[10.5px] font-bold text-white sm:py-2 sm:text-[12px] ${
                active ? "cta-breathe" : ""
              }`}
              style={{ backgroundColor: "var(--ob)" }}
            >
              {spec.ctaLabel[locale]}
            </div>
          </div>

          {/* Right Map Route & Midtrans Card */}
          <div className="flex flex-col justify-between rounded-[10px] bg-white/75 p-2 sm:p-2.5">
            <span className="inline-block self-start rounded-[4px] bg-[#5B9A8B]/18 px-1.5 py-0.5 text-[9px] font-bold text-[#235347] sm:text-[10px]">
              Google Maps API
            </span>
            <svg
              viewBox="0 0 200 120"
              className="my-auto w-full"
              aria-hidden="true"
            >
              <path
                className="route-path"
                d="M16 98 C55 24,95 104,132 52 S172 35,184 22"
              />
              <circle cx="184" cy="22" r="8" fill="#D97757" />
            </svg>
            <span className="block truncate rounded-[6px] bg-[#2F3A96]/10 px-2 py-1 text-center text-[9.5px] font-bold text-[#2F3A96] sm:text-[10.5px]">
              {spec.paymentBadge[locale]}
            </span>
          </div>
        </div>
      )}

      {/* Variant 3: Docker + Celery + RabbitMQ Worker Telemetry */}
      {spec.variant === "worker-telemetry" && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <b className="block text-[10px] font-bold opacity-65 sm:text-[11.5px]">
                {spec.appTitle}
              </b>
              <h4 className="text-[14px] font-bold leading-tight tracking-[-0.02em] sm:text-[17px]">
                {spec.statusTitle[locale]}
              </h4>
            </div>
            <span className="rounded-[6px] bg-white/80 px-2 py-1 text-[9px] font-bold text-[#2F3A96] sm:text-[10.5px]">
              {spec.containerBadge}
            </span>
          </div>

          {/* Throughput Bars + Sparkline */}
          <div className="my-1.5 grid grid-cols-[1fr_1.15fr] items-center gap-2.5">
            <div className="flex h-[54px] items-end gap-1.5 rounded-[8px] bg-white/70 p-2 sm:h-[68px]">
              {[48, 82, 64, 94, 74, 88].map((pct, i) => (
                <i
                  key={i}
                  className="bar-grow flex-1 rounded-t-[4px]"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: "var(--acc)",
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>

            <div className="space-y-1.5">
              {spec.workers.map((w) => (
                <div
                  key={w.label.id}
                  className="flex items-center gap-1.5 rounded-[8px] bg-white/80 px-2 py-1.5 text-[10px] font-semibold sm:text-[11.5px]"
                >
                  <i
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: w.dotColorHex }}
                  />
                  <span className="truncate">{w.label[locale]}</span>
                  <span className="ml-auto shrink-0 font-bold text-[#2F3A96]">
                    {w.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Variant 4: Outpatient Clinic RBAC Portal */}
      {spec.variant === "clinic-rbac" && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <b className="text-[11px] font-bold sm:text-[13px]">
              {spec.appTitle}
            </b>
            <div className="flex items-center gap-1">
              {spec.roles.map((role, idx) => (
                <span
                  key={role.id}
                  className={`rounded-[5px] px-1.5 py-0.5 text-[9px] font-bold sm:px-2 sm:text-[10px] ${
                    idx === 0
                      ? "bg-[#2F3A96] text-white"
                      : "bg-white/70 text-[#1A2234]"
                  }`}
                >
                  {role[locale]}
                </span>
              ))}
            </div>
          </div>

          <div className="my-auto space-y-1.5">
            {spec.records.map((rec) => (
              <div
                key={rec.label.id}
                className="flex items-center gap-2 rounded-[8px] bg-white/80 px-2.5 py-2 text-[10.5px] font-semibold sm:text-[12px]"
              >
                <i
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: rec.dotColorHex }}
                />
                <span className="truncate">{rec.label[locale]}</span>
                <span className="ml-auto shrink-0 font-bold text-[#235347]">
                  {rec.value}
                </span>
              </div>
            ))}
          </div>

          <div
            className={`rounded-[8px] py-1.5 text-center text-[10.5px] font-bold text-white sm:py-2 sm:text-[12px] ${
              active ? "cta-breathe" : ""
            }`}
            style={{ backgroundColor: "var(--ob)" }}
          >
            {spec.ctaLabel[locale]}
          </div>
        </div>
      )}
    </div>
  );
}

function CaseStudyModal({
  project,
  locale,
  onClose,
}: {
  project: ProjectItem;
  locale: Locale;
  onClose: () => void;
}) {
  const t = uiStrings[locale];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86dvh] w-full max-w-[660px] overflow-y-auto rounded-t-[24px] p-5 shadow-2xl sm:rounded-[20px] sm:p-7"
        style={{
          backgroundColor: "var(--bg)",
          color: "var(--ink)",
          boxShadow:
            "0 0 0 1px rgba(var(--ir), 0.16), 0 28px 70px rgba(0, 0, 0, 0.45)",
          paddingBottom: "calc(24px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--mut)]/40 sm:hidden"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="inline-block rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)]"
              style={{ backgroundColor: "var(--em)" }}
            >
              {project.caseStudy.year} · {project.caseStudy.role[locale]}
            </span>
            <h3
              id="case-study-title"
              className="mt-2.5 text-[clamp(24px,4vw,34px)] font-bold leading-tight tracking-[-0.03em]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModal}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
            style={{ backgroundColor: "var(--glass)" }}
          >
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
              {t.caseStudyProblem}
            </h4>
            <p className="mt-1.5 text-[15px] leading-[1.58] text-[var(--ink)]">
              {project.caseStudy.problem[locale]}
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
              {t.caseStudyArchitecture}
            </h4>
            <p className="mt-1.5 text-[15px] leading-[1.58] text-[var(--ink)]">
              {project.caseStudy.architecture[locale]}
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
              {t.caseStudyHighlights}
            </h4>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-[14.5px] leading-[1.55] text-[var(--ink)]">
              {project.caseStudy.highlights[locale].map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.caseStudy.techPills.map((pill) => (
              <span
                key={pill}
                className="rounded-[6px] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--ink)]"
                style={{
                  backgroundColor: "var(--glass)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                {pill}
              </span>
            ))}
          </div>

          {project.githubUrl && (
            <div className="pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-5 py-2.5 text-[14.5px] font-bold no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--onink)",
                }}
              >
                <GithubLogo size={18} weight="bold" aria-hidden="true" />
                <span>{t.viewGithub}</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { locale } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[locale];
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(
    portfolioProjects[0].id
  );
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (category === "all") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === category);
  }, [category]);

  useEffect(() => {
    if (!filteredProjects.some((p) => p.id === selectedId)) {
      if (filteredProjects[0]) {
        setSelectedId(filteredProjects[0].id);
      }
    }
  }, [filteredProjects, selectedId]);

  const activeProject = useMemo(
    () =>
      portfolioProjects.find((p) => p.id === selectedId) ??
      portfolioProjects[0],
    [selectedId]
  );

  const phoneProjects = useMemo(
    () =>
      portfolioProjects.filter(
        (p): p is ProjectItem & { screen: PhoneProjectScreenSpec } =>
          p.screen.device === "phone"
      ),
    []
  );

  const laptopProjects = useMemo(
    () =>
      portfolioProjects.filter(
        (p): p is ProjectItem & { screen: LaptopProjectScreenSpec } =>
          p.screen.device === "laptop"
      ),
    []
  );

  const isLaptopActive = activeProject.screen.device === "laptop";
  const activeLaptopUrl =
    activeProject.screen.device === "laptop"
      ? activeProject.screen.windowUrl
      : "app.local";

  const categories: { key: ProjectCategory; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "mobile", label: t.filterMobile },
    { key: "backend", label: t.filterBackend },
    { key: "ai", label: t.filterAi },
  ];

  return (
    <section
      id="s-proyek"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-[11vh]"
    >
      <div className="mb-6 sm:mb-8">
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
          {t.projectsHeading}
        </h2>
        <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.5] text-[var(--mut)] sm:text-[16px]">
          {t.projectsSub}
        </p>

        {/* Category Filter Chips */}
        <div
          role="group"
          aria-label="Filter kategori proyek"
          className="mt-5 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isActive = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(cat.key)}
                className={`min-h-[40px] cursor-pointer rounded-[8px] px-3.5 py-2 text-[13.5px] font-bold transition-all duration-200 active:scale-[0.97] sm:text-[14px] ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--onink)]"
                    : "bg-[var(--glass)] text-[var(--ink)]"
                }`}
                style={
                  !isActive
                    ? { boxShadow: "inset 0 0 0 1px var(--glass-border)" }
                    : undefined
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_480px] lg:gap-14">
        {/* Adaptive Device Stage (Phone <-> Laptop) — sticky on desktop, placed first on mobile */}
        <div className="order-1 flex w-full items-center justify-center lg:sticky lg:top-28 lg:order-2 lg:min-h-[490px]">
          <AnimatePresence mode="wait" initial={false}>
            {isLaptopActive ? (
              <motion.div
                key="device-laptop"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.95, y: -8 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <LaptopFrame windowUrl={activeLaptopUrl}>
                  {laptopProjects.map((project) => (
                    <LaptopProjectScreen
                      key={project.id}
                      spec={project.screen}
                      active={project.id === selectedId}
                      locale={locale}
                    />
                  ))}
                </LaptopFrame>
              </motion.div>
            ) : (
              <motion.div
                key="device-phone"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.95, y: -8 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <PhoneFrame size="project">
                  {phoneProjects.map((project) => (
                    <PhoneProjectScreen
                      key={project.id}
                      spec={project.screen}
                      active={project.id === selectedId}
                      locale={locale}
                    />
                  ))}
                </PhoneFrame>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Project Accordion List */}
        <div data-bounds className="order-2 w-full lg:order-1">
          {filteredProjects.map((project) => {
            const isSelected = project.id === selectedId;
            const isLaptop = project.screen.device === "laptop";
            return (
              <div
                key={project.id}
                className="py-4 sm:py-[18px]"
                style={{
                  borderTop: "1px solid rgba(var(--ir), 0.18)",
                }}
              >
                <button
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => setSelectedId(project.id)}
                  className="block w-full cursor-pointer text-left"
                >
                  <b
                    className={`block text-[clamp(24px,5.2vw,44px)] font-semibold leading-[1.06] tracking-[-0.03em] transition-all duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] ${
                      isSelected
                        ? "translate-x-2 text-[var(--hl)] opacity-100 sm:translate-x-3"
                        : "text-[var(--ink)] opacity-40 hover:opacity-75"
                    }`}
                  >
                    {project.name}
                  </b>
                  <small className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--mut)] sm:text-[14px]">
                    {isLaptop ? (
                      <Laptop
                        size={15}
                        weight="bold"
                        className="shrink-0 text-[var(--hl)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <DeviceMobile
                        size={15}
                        weight="bold"
                        className="shrink-0 text-[var(--hl)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{project.techStack}</span>
                  </small>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-450 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                    isSelected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[46ch] pt-2.5 text-[15px] leading-[1.52] text-[var(--ink)] sm:text-[16.5px]">
                      {project.shortDescription[locale]}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <em
                        className="inline-flex min-h-[36px] items-center rounded-[6px] px-3 py-1 text-[12.5px] font-bold not-italic text-[var(--ink)]"
                        style={{ backgroundColor: "var(--em)" }}
                      >
                        {project.impactBadge[locale]}
                      </em>

                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(project)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-[13px] font-bold transition-transform active:scale-[0.97]"
                        style={{
                          backgroundColor: "var(--ink)",
                          color: "var(--onink)",
                        }}
                      >
                        <BookOpenText
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                        />
                        <span>{t.openCaseStudy}</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-[13px] font-bold text-[var(--ink)] no-underline transition-transform active:scale-[0.97]"
                          style={{
                            backgroundColor: "var(--glass)",
                            boxShadow: "inset 0 0 0 1px var(--glass-border)",
                          }}
                        >
                          <GithubLogo
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                          />
                          <span>{t.viewGithub}</span>
                          <ArrowUpRight
                            size={14}
                            weight="bold"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeCaseStudy && (
        <CaseStudyModal
          project={activeCaseStudy}
          locale={locale}
          onClose={() => setActiveCaseStudy(null)}
        />
      )}
    </section>
  );
}
