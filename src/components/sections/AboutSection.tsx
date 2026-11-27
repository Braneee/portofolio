"use client";

import React, { useEffect, useState } from "react";
import {
  BoundingBox,
  Check,
  CheckCircle,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { developerProfile } from "@/data/profile";
import { uiStrings } from "@/data/navigation";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

export function AboutSection() {
  const { locale, layoutBounds, toggleLayoutBounds } = usePortfolioShell();
  const t = uiStrings[locale];

  const [tapCount, setTapCount] = useState(0);
  const [devUnlocked, setDevUnlocked] = useState(false);
  const [statusToast, setStatusToast] = useState("");
  const [toastKey, setToastKey] = useState(0);
  const [viewportDp, setViewportDp] = useState<string>("—");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Quick Message Composer state
  const [senderName, setSenderName] = useState("");
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [messageBody, setMessageBody] = useState("");

  useEffect(() => {
    const syncViewport = () => {
      setViewportDp(`${window.innerWidth} × ${window.innerHeight} dp`);
    };
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(developerProfile.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${developerProfile.contactEmail}`;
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

  const handleSendEmailDraft = () => {
    const topic = t.topicOptions[selectedTopicIdx] ?? t.topicOptions[0];
    const subject = encodeURIComponent(
      senderName.trim() ? `${topic} — ${senderName.trim()}` : topic
    );
    const body = encodeURIComponent(buildComposedText());
    window.location.href = `mailto:${developerProfile.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="s-tentang"
      className="relative z-10 mx-auto max-w-[1200px] px-5 pt-16 sm:px-8 sm:pt-24 lg:px-[6vw] lg:pt-[11vh]"
      style={{
        paddingBottom: "calc(136px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <h2 className="mb-8 text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em] sm:mb-10">
        {t.aboutHeading}
      </h2>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-[5vw]">
        {/* Left Column: Identity Avatar + Philosophy + Quick Contact Buttons + Quick Composer */}
        <div className="space-y-6">
          <div data-bounds>
            {/* Personal Identity Row */}
            <div className="mb-5 flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] text-[19px] font-extrabold tracking-[-0.03em] text-white"
                style={{
                  backgroundColor: "var(--acc)",
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.2)",
                }}
              >
                {developerProfile.initials}
              </div>
              <div>
                <strong className="block text-[18px] font-bold leading-snug text-[var(--ink)]">
                  {developerProfile.fullName}
                </strong>
                <span className="block text-[13.5px] font-semibold text-[var(--mut)]">
                  {developerProfile.roleTitle[locale]} ·{" "}
                  {developerProfile.location}
                </span>
              </div>
            </div>

            <p className="max-w-[30ch] text-[clamp(21px,2.7vw,30px)] font-semibold leading-[1.32] tracking-[-0.015em] text-[var(--ink)]">
              {developerProfile.aboutPhilosophy[locale]}
            </p>

            <p className="mt-3.5 max-w-[48ch] text-[15px] leading-[1.58] text-[var(--mut)]">
              {developerProfile.aboutBioDetail[locale]}
            </p>

            {/* Frictionless 1-Tap Recruiter Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--onink)",
                }}
              >
                {copiedEmail ? (
                  <Check size={18} weight="bold" aria-hidden="true" />
                ) : (
                  <Copy size={18} weight="bold" aria-hidden="true" />
                )}
                <span>
                  {copiedEmail ? t.emailCopied : t.copyEmail}
                </span>
              </button>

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
                href={developerProfile.cvPdfPath}
                download="CV-Gibran-Rais-Hilmy-Iskandar.pdf"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--glass)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                <DownloadSimple size={18} weight="bold" aria-hidden="true" />
                <span>CV PDF</span>
              </a>
            </div>
          </div>

          {/* Quick Message Composer Form */}
          <form
            data-bounds
            onSubmit={handleSendWhatsapp}
            className="space-y-4 rounded-[16px] p-5 sm:p-6"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[var(--ink)]">
              {t.quickMessageTitle}
            </h3>

            <div className="grid gap-1.5">
              <label
                htmlFor="sender-name"
                className="text-[13px] font-bold text-[var(--ink)]"
              >
                {t.senderNameLabel}
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={t.senderNamePlaceholder}
                className="min-h-[44px] w-full rounded-[8px] px-3.5 py-2 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--mut)]/75 focus:outline-2 focus:outline-[var(--hl)]"
                style={{
                  backgroundColor: "var(--bg)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              />
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="message-topic"
                className="text-[13px] font-bold text-[var(--ink)]"
              >
                {t.messageTopicLabel}
              </label>
              <select
                id="message-topic"
                value={selectedTopicIdx}
                onChange={(e) => setSelectedTopicIdx(Number(e.target.value))}
                className="min-h-[44px] w-full rounded-[8px] px-3.5 py-2 text-[14.5px] font-medium text-[var(--ink)] focus:outline-2 focus:outline-[var(--hl)]"
                style={{
                  backgroundColor: "var(--bg)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                {t.topicOptions.map((opt, idx) => (
                  <option key={opt} value={idx}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="message-body"
                className="text-[13px] font-bold text-[var(--ink)]"
              >
                {t.messageBodyLabel}
              </label>
              <textarea
                id="message-body"
                rows={3}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder={t.messageBodyPlaceholder}
                className="w-full rounded-[8px] p-3.5 text-[14.5px] leading-[1.5] text-[var(--ink)] placeholder:text-[var(--mut)]/75 focus:outline-2 focus:outline-[var(--hl)]"
                style={{
                  backgroundColor: "var(--bg)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold transition-transform active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--onink)",
                }}
              >
                <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                <span>{t.sendViaWhatsapp}</span>
              </button>

              <button
                type="button"
                onClick={handleSendEmailDraft}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] transition-transform active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--bg)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                <EnvelopeSimple size={17} weight="bold" aria-hidden="true" />
                <span>{t.sendViaEmail}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Android Settings "Tentang Ponsel" Card + Easter Egg */}
        <div>
          <div
            data-bounds
            className="overflow-hidden rounded-[16px]"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            {developerProfile.deviceSpecs.map((spec, idx) => (
              <div
                key={spec.label.id}
                className="px-4 py-3.5 sm:px-[22px] sm:py-[15px]"
                style={
                  idx > 0
                    ? { borderTop: "1px solid rgba(var(--ir), 0.1)" }
                    : undefined
                }
              >
                <b className="block text-[15px] font-semibold sm:text-[16px]">
                  {spec.label[locale]}
                </b>
                <span className="mt-0.5 block text-[13.5px] text-[var(--mut)] sm:text-[14px]">
                  {spec.value[locale]}
                </span>
              </div>
            ))}

            {/* Interactive Build Number Row */}
            <button
              type="button"
              onClick={handleBuildNumberTap}
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 active:bg-[#7F8FF2]/20 sm:px-[22px] sm:py-[15px]"
              style={{ borderTop: "1px solid rgba(var(--ir), 0.1)" }}
            >
              <span>
                <b className="block text-[15px] font-semibold sm:text-[16px]">
                  {t.buildNumberLabel}
                </b>
                <span className="mt-0.5 block text-[13.5px] text-[var(--mut)] sm:text-[14px]">
                  {developerProfile.buildNumber}
                </span>
              </span>

              {devUnlocked ? (
                <span
                  className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  <CheckCircle size={15} weight="bold" aria-hidden="true" />
                  <span>{t.devActiveBadge}</span>
                </span>
              ) : tapCount > 0 ? (
                <span
                  className="rounded-[6px] px-2 py-0.5 text-[12px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  {tapCount}/7
                </span>
              ) : null}
            </button>

            {/* Unlocked Android Developer Options Drawer */}
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.3,1.2,0.5,1)] ${
                devUnlocked ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className="space-y-3.5 px-4 py-4 sm:px-[22px]"
                  style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
                >
                  <div>
                    <b className="block text-[15px] font-semibold text-[var(--hl)] sm:text-[16px]">
                      {t.devOptionsTitle}
                    </b>
                    <span className="mt-0.5 block text-[13px] text-[var(--mut)]">
                      {t.activeViewportLabel}: {viewportDp}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={layoutBounds}
                    onClick={toggleLayoutBounds}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3.5 py-2.5 text-left transition-colors"
                    style={{
                      backgroundColor: "var(--em)",
                    }}
                  >
                    <span className="flex items-center gap-2.5 text-[13.5px] font-semibold sm:text-[14px]">
                      <BoundingBox
                        size={19}
                        weight="bold"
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

          <p className="mt-3.5 max-w-[40ch] text-[13.5px] leading-[1.5] text-[var(--mut)]">
            {developerProfile.easterEggHint[locale]}
          </p>

          <p
            key={toastKey}
            role="status"
            aria-live="polite"
            className={`mt-2 min-h-[1.5em] text-[14.5px] font-semibold text-[var(--hl)] sm:text-[15px] ${
              statusToast ? "text-pop" : ""
            }`}
          >
            {statusToast}
          </p>
        </div>
      </div>

      {/* Clean Footer */}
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

        <div className="flex flex-wrap items-center gap-4">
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
            href={`mailto:${developerProfile.contactEmail}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] no-underline hover:text-[var(--hl)]"
          >
            <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
            <span>{developerProfile.contactEmail}</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
