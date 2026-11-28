"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BoundingBox,
  CheckCircle,
  DownloadSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  TerminalWindow,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { developerProfile } from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { EngineerLanyardPass } from "@/components/mockups/EngineerLanyardPass";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

export function AboutSection() {
  const { locale, layoutBounds, toggleLayoutBounds } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const t = uiStrings[locale];

  const [tapCount, setTapCount] = useState(0);
  const [devUnlocked, setDevUnlocked] = useState(false);
  const [statusToast, setStatusToast] = useState("");
  const [toastKey, setToastKey] = useState(0);
  const [viewportDp, setViewportDp] = useState<string>("—");
  const [wibTime, setWibTime] = useState<string>("");

  // Quick Message Composer state
  const [senderName, setSenderName] = useState("");
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [messageBody, setMessageBody] = useState("");

  // Live viewport dimensions & Brebes WIB (UTC+7) local clock
  useEffect(() => {
    const syncViewport = () => {
      setViewportDp(`${window.innerWidth} × ${window.innerHeight} dp`);
    };
    const syncClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(`${formatted.replace(".", ":")} WIB`);
      } catch {
        setWibTime("GMT+7 · WIB");
      }
    };

    syncViewport();
    syncClock();

    const timer = window.setInterval(syncClock, 30000);
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", syncViewport);
    };
  }, []);

  const announceStatus = (message: string) => {
    setStatusToast(message);
    setToastKey((prev) => prev + 1);
  };

  const handleBuildNumberTap = () => {
    if (devUnlocked) {
      announceStatus(t.alreadyDevToast);
      return;
    }

    const nextCount = tapCount + 1;
    setTapCount(nextCount);

    if (nextCount >= 7) {
      setDevUnlocked(true);
      announceStatus(t.unlockedDevToast);
    } else if (nextCount >= 3) {
      announceStatus(t.remainingTapsToast(7 - nextCount));
    }
  };

  const buildComposedText = () => {
    const topic = t.topicOptions[selectedTopicIdx] ?? t.topicOptions[0];
    const intro = senderName.trim()
      ? locale === "id"
        ? `Halo Gibran, saya ${senderName.trim()} (${topic}).`
        : `Hi Gibran, I'm ${senderName.trim()} (${topic}).`
      : locale === "id"
        ? `Halo Gibran (${topic}).`
        : `Hi Gibran (${topic}).`;
    const body = messageBody.trim();
    return body ? `${intro}\n\n${body}` : intro;
  };

  const handleSendWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(buildComposedText());
    window.open(
      `${developerProfile.whatsappUrl}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const quickFacts = [
    {
      k: locale === "id" ? "Mode Kerja" : "Work Mode",
      v: "On-site · Hybrid · Remote",
    },
    {
      k: locale === "id" ? "Status" : "Availability",
      v:
        locale === "id"
          ? "Magang · Full-Time · Freelance"
          : "Internship · Full-Time · Freelance",
    },
    {
      k: locale === "id" ? "Spesialisasi" : "Core Focus",
      v: "Flutter · Android Java · Backend",
    },
  ];

  return (
    <section
      id="s-tentang"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-16 sm:px-8 sm:pt-24 lg:px-14 lg:pt-[11vh]"
      style={{
        paddingBottom: "calc(136px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      {/* Editorial Section Header + Live Brebes WIB Readout */}
      <div
        className="mb-10 flex flex-col justify-between gap-4 pb-6 sm:mb-12 lg:flex-row lg:items-end"
        style={{ borderBottom: "1px solid rgba(var(--ir), 0.14)" }}
      >
        <div>
          <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
            {t.aboutHeading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] font-bold text-[var(--mut)]">
          <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <MapPin
              size={14}
              weight="bold"
              className="text-[var(--hl)]"
              aria-hidden="true"
            />
            <span>{developerProfile.location}</span>
          </span>
          {wibTime && (
            <>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="text-[var(--hl)]">{wibTime}</span>
            </>
          )}
        </div>
      </div>

      {/* PART 1: Editorial Manifesto & Direct Channels (Left) | 3D Physics Engineer Lanyard (Right) */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <motion.div
          data-bounds
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--hl)]">
            {developerProfile.fullName} · {developerProfile.roleTitle[locale]}
          </span>

          <p className="mt-3 max-w-[28ch] text-[clamp(24px,3.1vw,38px)] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--ink)]">
            {developerProfile.aboutPhilosophy[locale]}
          </p>

          <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.64] text-[var(--mut)] sm:text-[16px]">
            {developerProfile.aboutBioDetail[locale]}
          </p>

          {/* Clean Hairline 3-Column Engineering Readiness Strip */}
          <div
            className="mt-7 grid grid-cols-1 gap-4 py-4 sm:grid-cols-3"
            style={{
              borderTop: "1px solid rgba(var(--ir), 0.14)",
              borderBottom: "1px solid rgba(var(--ir), 0.14)",
            }}
          >
            {quickFacts.map((fact) => (
              <div key={fact.k}>
                <span className="block font-mono text-[10.5px] font-bold uppercase tracking-[0.07em] text-[var(--mut)]">
                  {fact.k}
                </span>
                <strong className="mt-1 block text-[13.5px] font-bold text-[var(--ink)] sm:text-[14px]">
                  {fact.v}
                </strong>
              </div>
            ))}
          </div>

          {/* Direct Recruiter Channels (Zero Exposed Email) */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={developerProfile.cvPdfPath}
              download="CV-Gibran-Rais-Hilmy-Iskandar.pdf"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-5 py-2.5 text-[14px] font-bold no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--onink)",
              }}
            >
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </a>

            <a
              href={developerProfile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>{t.chatWhatsapp}</span>
            </a>

            <a
              href={developerProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <LinkedinLogo size={18} weight="bold" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>

            <a
              href={developerProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <GithubLogo size={18} weight="bold" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3 text-[12.5px] font-medium text-[var(--mut)]">
            {t.cvContactNote}
          </p>
        </motion.div>

        {/* Right: Interactive 3D Physics Engineer ID Lanyard Pass */}
        <EngineerLanyardPass
          locale={locale}
          linkedinUrl={developerProfile.linkedinUrl}
        />
      </div>

      {/* PART 2: Asymmetric Dispatch Console (Tactile WhatsApp Composer + Android Build Spec Easter Egg) */}
      <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-7">
        {/* Left 7 Cols: Refined Quick WhatsApp Dispatch (Tactile Topic Chips — No Ugly OS Dropdown) */}
        <motion.form
          data-bounds
          onMouseMove={handleCardPointerMove}
          onSubmit={handleSendWhatsapp}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="arch-spotlight-card space-y-4 rounded-[18px] p-5 sm:p-6 lg:col-span-7"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-2 pb-3.5"
            style={{ borderBottom: "1px solid rgba(var(--ir), 0.12)" }}
          >
            <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              {t.quickMessageTitle}
            </h3>
            <span className="font-mono text-[11.5px] font-semibold text-[var(--hl)]">
              WhatsApp Direct · {developerProfile.phoneDisplay}
            </span>
          </div>

          {/* Tactile Topic Selector Pills */}
          <div className="space-y-2">
            <span className="block text-[12.5px] font-bold text-[var(--mut)]">
              {t.messageTopicLabel}
            </span>
            <div
              role="radiogroup"
              aria-label={t.messageTopicLabel}
              className="flex flex-wrap gap-2"
            >
              {t.topicOptions.map((opt, idx) => {
                const isActive = selectedTopicIdx === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`min-h-[38px] cursor-pointer rounded-[9px] px-3.5 py-1.5 text-[12.5px] transition-all active:scale-[0.98] sm:text-[13px] ${
                      isActive
                        ? "font-bold text-[var(--ink)]"
                        : "font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
                    }`}
                    style={{
                      backgroundColor: isActive ? "var(--ind)" : "var(--bg)",
                      boxShadow: isActive
                        ? "inset 0 0 0 1.5px var(--hl)"
                        : "inset 0 0 0 1px var(--glass-border)",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-1.5">
            <label
              htmlFor="sender-name"
              className="text-[12.5px] font-bold text-[var(--mut)]"
            >
              {t.senderNameLabel}
            </label>
            <input
              id="sender-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder={t.senderNamePlaceholder}
              className="min-h-[44px] w-full rounded-[10px] px-3.5 py-2 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--mut)]/70 focus:outline-2 focus:outline-[var(--hl)]"
              style={{
                backgroundColor: "var(--bg)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            />
          </div>

          <div className="grid gap-1.5">
            <label
              htmlFor="message-body"
              className="text-[12.5px] font-bold text-[var(--mut)]"
            >
              {t.messageBodyLabel}
            </label>
            <textarea
              id="message-body"
              rows={3}
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              placeholder={t.messageBodyPlaceholder}
              className="w-full rounded-[10px] p-3.5 text-[14.5px] leading-[1.52] text-[var(--ink)] placeholder:text-[var(--mut)]/70 focus:outline-2 focus:outline-[var(--hl)]"
              style={{
                backgroundColor: "var(--bg)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[45px] cursor-pointer items-center gap-2 rounded-[10px] px-5 py-2.5 text-[14px] font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--onink)",
              }}
            >
              <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
              <span>{t.sendViaWhatsapp}</span>
            </button>

            <span className="text-[12px] text-[var(--mut)]">
              {locale === "id"
                ? "Membuka chat WhatsApp langsung tanpa simpan nomor"
                : "Opens WhatsApp chat directly with pre-filled context"}
            </span>
          </div>
        </motion.form>

        {/* Right 5 Cols: Android System Telemetry & 7-Tap Build Number Easter Egg */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.48,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-5"
        >
          <div
            data-bounds
            onMouseMove={handleCardPointerMove}
            className="arch-spotlight-card overflow-hidden rounded-[18px]"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            {/* Console Header */}
            <div
              className="flex items-center justify-between px-5 py-3.5"
              style={{ borderBottom: "1px solid rgba(var(--ir), 0.12)" }}
            >
              <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.07em] text-[var(--hl)]">
                <TerminalWindow size={16} weight="bold" aria-hidden="true" />
                <span>
                  {locale === "id" ? "Informasi Sistem" : "System Telemetry"}
                </span>
              </span>
              <span className="font-mono text-[11px] text-[var(--mut)]">
                Android M3
              </span>
            </div>

            {developerProfile.deviceSpecs.slice(1, 4).map((spec, idx) => (
              <div
                key={spec.label.id}
                className="px-5 py-3.5"
                style={
                  idx > 0
                    ? { borderTop: "1px solid rgba(var(--ir), 0.09)" }
                    : undefined
                }
              >
                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--mut)]">
                  {spec.label[locale]}
                </span>
                <b className="mt-0.5 block text-[14px] font-semibold text-[var(--ink)] sm:text-[14.5px]">
                  {spec.value[locale]}
                </b>
              </div>
            ))}

            {/* Interactive 7-Tap Build Number Row */}
            <button
              type="button"
              onClick={handleBuildNumberTap}
              data-cursor-label="Ketuk 7x"
              data-cursor-label-id="Ketuk 7x"
              data-cursor-label-en="Tap 7x"
              className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors duration-150 hover:bg-white/[0.03] active:bg-[#7F8FF2]/15"
              style={{ borderTop: "1px solid rgba(var(--ir), 0.12)" }}
            >
              <span>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--mut)]">
                  {t.buildNumberLabel}
                </span>
                <b className="mt-0.5 block font-mono text-[14px] font-bold text-[var(--hl)]">
                  {developerProfile.buildNumber}
                </b>
              </span>

              {devUnlocked ? (
                <span
                  className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  <CheckCircle size={14} weight="bold" aria-hidden="true" />
                  <span>{t.devActiveBadge}</span>
                </span>
              ) : tapCount > 0 ? (
                <span
                  className="rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  {tapCount}/7
                </span>
              ) : (
                <span className="font-mono text-[11px] font-semibold text-[var(--mut)]">
                  {locale === "id" ? "Ketuk 7×" : "Tap 7×"}
                </span>
              )}
            </button>

            {/* Unlocked Android Developer Options Drawer */}
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.3,1.2,0.5,1)] ${
                devUnlocked ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className="space-y-3 px-5 py-4"
                  style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
                >
                  <div className="flex items-center justify-between text-[12.5px]">
                    <b className="font-bold text-[var(--hl)]">
                      {t.devOptionsTitle}
                    </b>
                    <span className="font-mono text-[11.5px] text-[var(--mut)]">
                      {viewportDp}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={layoutBounds}
                    onClick={toggleLayoutBounds}
                    className="flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3.5 py-2 text-left transition-colors"
                    style={{ backgroundColor: "var(--bg)" }}
                  >
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                      <BoundingBox
                        size={18}
                        weight="bold"
                        className="text-[var(--hl)]"
                        aria-hidden="true"
                      />
                      <span>{t.layoutBoundsToggle}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
                        layoutBounds ? "bg-[var(--acc)]" : "bg-black/30"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                          layoutBounds ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-[12.5px] leading-[1.5] text-[var(--mut)]">
            {developerProfile.easterEggHint[locale]}
          </p>

          <p
            key={toastKey}
            role="status"
            aria-live="polite"
            className={`mt-1.5 min-h-[1.5em] text-[13.5px] font-semibold text-[var(--hl)] ${
              statusToast ? "text-pop" : ""
            }`}
          >
            {statusToast}
          </p>
        </motion.div>
      </div>

      {/* Editorial Footer (Zero Public Email; Directs to GitHub, LinkedIn & 2-Page ATS CV PDF) */}
      <footer
        data-bounds
        className="mt-16 flex flex-col items-start justify-between gap-4 pt-6 text-[13.5px] text-[var(--mut)] sm:mt-20 sm:flex-row sm:items-center"
        style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
      >
        <div>
          <strong className="font-bold text-[var(--ink)]">
            {developerProfile.fullName}
          </strong>{" "}
          · {t.footerBuiltNote}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] no-underline hover:text-[var(--hl)]"
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            <span>{developerProfile.githubHandle}</span>
          </a>

          <a
            href={developerProfile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] no-underline hover:text-[var(--hl)]"
          >
            <LinkedinLogo size={16} weight="bold" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={developerProfile.cvPdfPath}
            download="CV-Gibran-Rais-Hilmy-Iskandar.pdf"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] no-underline hover:text-[var(--hl)]"
          >
            <FilePdf size={16} weight="bold" aria-hidden="true" />
            <span>CV PDF</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
