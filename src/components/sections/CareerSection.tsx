"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ArrowsOutSimple,
  Briefcase,
  CaretLeft,
  CaretRight,
  Eye,
  FilePdf,
  GraduationCap,
  MapPin,
  PresentationChart,
  SealCheck,
  X,
} from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  careerExperiences,
  certificationsList,
  educationHistory,
} from "@/data/career";
import { uiStrings } from "@/data/navigation";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";
import type {
  CertFilterTrack,
  CertificationItem,
  Locale,
} from "@/types/portfolio";

function CertificateLightbox({
  cert,
  locale,
  onClose,
  onPrev,
  onNext,
  positionLabel,
}: {
  cert: CertificationItem;
  locale: Locale;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  positionLabel: string;
}) {
  const t = uiStrings[locale];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onPrev, onNext]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-[980px] flex-col overflow-hidden rounded-[20px] p-4 shadow-2xl sm:p-6"
        style={{
          backgroundColor: "var(--bg)",
          color: "var(--ink)",
          boxShadow:
            "0 0 0 1px rgba(var(--ir), 0.18), 0 32px 80px rgba(0, 0, 0, 0.55)",
        }}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
          <div className="min-w-0">
            <span className="text-[12px] font-bold text-[var(--hl)]">
              {cert.issuer} · {cert.issuedDate} ({positionLabel})
            </span>
            <h3 className="truncate text-[17px] font-bold tracking-[-0.02em] sm:text-[20px]">
              {cert.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label={t.prevCertAria}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
              style={{ backgroundColor: "var(--glass)" }}
            >
              <CaretLeft size={18} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={t.nextCertAria}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
              style={{ backgroundColor: "var(--glass)" }}
            >
              <CaretRight size={18} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeModal}
              className="ml-1 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
              style={{ backgroundColor: "var(--glass)" }}
            >
              <X size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* High-Res Certificate Image */}
        <div className="relative flex-1 overflow-auto rounded-[12px] bg-white p-1.5 sm:p-2">
          <img
            src={cert.previewWebp}
            alt={cert.title}
            className="mx-auto block max-h-[68dvh] w-auto max-w-full rounded-[8px] object-contain"
          />
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {cert.skillsCovered.map((sk) => (
              <span
                key={sk}
                className="rounded-[6px] px-2.5 py-1 text-[12px] font-semibold text-[var(--ink)]"
                style={{
                  backgroundColor: "var(--glass)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                {sk}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={cert.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[13px] font-bold text-[var(--ink)] no-underline transition-transform active:scale-95"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <FilePdf size={16} weight="bold" aria-hidden="true" />
              <span>{t.openOriginalPdf}</span>
            </a>

            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] px-4 py-2 text-[13px] font-bold no-underline transition-transform active:scale-95"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--onink)",
                }}
              >
                <SealCheck size={16} weight="bold" aria-hidden="true" />
                <span>{t.verifyCoursera}</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function CareerSection() {
  const { locale } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const t = uiStrings[locale];

  // Scroll-linked vertical spine for Education & Career chronicle
  const chronicleRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: chronicleRef,
    offset: ["start 80%", "end 55%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  // Certificate Vault state
  const [trackFilter, setTrackFilter] = useState<CertFilterTrack>("featured");
  const [selectedCertId, setSelectedCertId] = useState<string>(
    certificationsList[0].id
  );
  const [lightboxCertId, setLightboxCertId] = useState<string | null>(null);

  const filteredCerts = useMemo(() => {
    switch (trackFilter) {
      case "featured":
        return certificationsList.filter((c) => c.isFeatured);
      case "ai-llm":
        return certificationsList.filter((c) => c.track === "ai-llm");
      case "ml-data":
        return certificationsList.filter((c) => c.track === "ml-data");
      case "seminar":
        return certificationsList.filter((c) => c.track === "seminar");
      case "all":
        return certificationsList;
    }
  }, [trackFilter]);

  useEffect(() => {
    if (!filteredCerts.some((c) => c.id === selectedCertId)) {
      if (filteredCerts[0]) {
        setSelectedCertId(filteredCerts[0].id);
      }
    }
  }, [filteredCerts, selectedCertId]);

  const activeIdx = useMemo(() => {
    const idx = filteredCerts.findIndex((c) => c.id === selectedCertId);
    return idx >= 0 ? idx : 0;
  }, [filteredCerts, selectedCertId]);

  const activeCert = filteredCerts[activeIdx] ?? certificationsList[0];

  const lightboxCert = useMemo(() => {
    if (!lightboxCertId) return null;
    return (
      certificationsList.find((c) => c.id === lightboxCertId) ?? activeCert
    );
  }, [lightboxCertId, activeCert]);

  const handlePrevCert = () => {
    const prevIdx =
      (activeIdx - 1 + filteredCerts.length) % filteredCerts.length;
    const nextId = filteredCerts[prevIdx].id;
    setSelectedCertId(nextId);
    if (lightboxCertId) setLightboxCertId(nextId);
  };

  const handleNextCert = () => {
    const nextIdx = (activeIdx + 1) % filteredCerts.length;
    const nextId = filteredCerts[nextIdx].id;
    setSelectedCertId(nextId);
    if (lightboxCertId) setLightboxCertId(nextId);
  };

  const handlePreviewActivityCert = (certId: string) => {
    if (!filteredCerts.some((c) => c.id === certId)) {
      setTrackFilter("seminar");
    }
    setSelectedCertId(certId);
    setLightboxCertId(certId);
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const filterTabs: { key: CertFilterTrack; label: string }[] = [
    { key: "featured", label: t.certFilterFeatured },
    { key: "ai-llm", label: t.certFilterAi },
    { key: "ml-data", label: t.certFilterMl },
    { key: "seminar", label: t.certFilterSeminar },
    { key: "all", label: t.certFilterAll(certificationsList.length) },
  ];

  return (
    <section
      id="s-karier"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-[11vh]"
    >
      <div className="mb-8 sm:mb-10">
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
          {t.careerHeading}
        </h2>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.52] text-[var(--mut)] sm:text-[16px]">
          {t.careerSub}
        </p>
      </div>

      {/* PART 1: Scroll-Animated Industry & Education Chronicle */}
      <div
        ref={chronicleRef}
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-7"
      >
        {/* Left: Industry Internship Timeline (2 Internships) */}
        <motion.div
          data-bounds
          onMouseMove={handleCardPointerMove}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="arch-spotlight-card rounded-[16px] p-5 sm:p-6"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              <Briefcase size={17} weight="bold" aria-hidden="true" />
              <span>{t.experienceSubheading}</span>
            </span>
            <span className="font-mono text-[11.5px] font-bold text-[var(--mut)]">
              {careerExperiences.length}{" "}
              {locale === "id" ? "Perusahaan" : "Companies"}
            </span>
          </div>

          <div className="relative pl-6">
            {/* Vertical Spine Track */}
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[7px] top-2 w-[2px] rounded-full bg-[var(--mut)]/20"
            />
            <motion.span
              aria-hidden="true"
              style={{
                scaleY: prefersReducedMotion ? 1 : spineScaleY,
                transformOrigin: "top",
                backgroundColor: "var(--acc)",
              }}
              className="absolute bottom-3 left-[7px] top-2 w-[2px] rounded-full"
            />

            <div className="space-y-8">
              {careerExperiences.map((exp, expIdx) => (
                <div
                  key={exp.id}
                  className={`relative ${
                    expIdx > 0 ? "pt-7" : ""
                  }`}
                  style={
                    expIdx > 0
                      ? { borderTop: "1px solid rgba(var(--ir), 0.12)" }
                      : undefined
                  }
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] h-3.5 w-3.5 rounded-full border-2 ${
                      expIdx > 0 ? "top-8" : "top-1.5"
                    }`}
                    style={{
                      backgroundColor:
                        expIdx === 0 ? "#10B981" : "var(--acc)",
                      borderColor: "var(--hl)",
                    }}
                  />

                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 sm:flex-nowrap">
                      <h3 className="min-w-0 text-[20px] font-bold leading-snug tracking-[-0.02em] sm:text-[22px]">
                        {exp.role[locale]}
                      </h3>

                      <span
                        className="shrink-0 whitespace-nowrap rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold text-[var(--ink)] sm:text-[12px]"
                        style={{ backgroundColor: "var(--em)" }}
                      >
                        {exp.period[locale]}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] font-semibold text-[var(--mut)] sm:text-[14px]">
                      <span className="text-[var(--ink)]">{exp.company}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} weight="bold" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </span>
                      <span>·</span>
                      <span className="text-[var(--hl)]">
                        {exp.badge[locale]}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 list-disc space-y-2 pl-4 text-[14px] leading-[1.58] text-[var(--ink)] sm:text-[14.5px]">
                    {exp.bullets[locale].map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink)]"
                        style={{
                          backgroundColor: "var(--bg)",
                          boxShadow: "inset 0 0 0 1px var(--glass-border)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Formal Education Timeline with Scroll-Driven Progress Spine */}
        <motion.div
          data-bounds
          onMouseMove={handleCardPointerMove}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="arch-spotlight-card rounded-[16px] p-5 sm:p-6"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <div className="mb-4 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
            <GraduationCap size={18} weight="bold" aria-hidden="true" />
            <span>{t.educationSubheading}</span>
          </div>

          <div className="relative pl-6">
            {/* Background Timeline Track */}
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[7px] top-2 w-[2px] rounded-full bg-[var(--mut)]/20"
            />
            {/* Animated Scroll-Linked Spine */}
            <motion.span
              aria-hidden="true"
              style={{
                scaleY: prefersReducedMotion ? 1 : spineScaleY,
                transformOrigin: "top",
                backgroundColor: "var(--acc)",
              }}
              className="absolute bottom-3 left-[7px] top-2 w-[2px] rounded-full"
            />

            <div className="space-y-6">
              {educationHistory.map((edu, idx) => (
                <div key={edu.id} className="relative">
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-1.5 h-3.5 w-3.5 rounded-full border-2"
                    style={{
                      backgroundColor: idx === 0 ? "var(--acc)" : "var(--bg)",
                      borderColor: "var(--hl)",
                    }}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2 sm:flex-nowrap">
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-bold leading-snug tracking-[-0.02em] sm:text-[21px]">
                        {edu.degree[locale]}
                      </h3>
                      <p className="mt-0.5 text-[14px] font-semibold text-[var(--mut)]">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                    <span
                      className="shrink-0 whitespace-nowrap rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold text-[var(--ink)]"
                      style={{ backgroundColor: "var(--em)" }}
                    >
                      {edu.period[locale]}
                    </span>
                  </div>

                  {edu.gpaBadge && (
                    <div className="mt-2.5">
                      <strong
                        className="inline-block rounded-[6px] px-2.5 py-1 text-[12.5px] font-bold text-[var(--ink)]"
                        style={{
                          backgroundColor: "var(--ind)",
                          boxShadow: "inset 0 0 0 1px var(--hl)",
                        }}
                      >
                        {edu.gpaBadge[locale]}
                      </strong>
                    </div>
                  )}

                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--ink)]">
                    {edu.focus[locale]}
                  </p>

                  {edu.activities && edu.activities.length > 0 && (
                    <div
                      className="mt-3.5 space-y-1.5 pt-3"
                      style={{ borderTop: "1px solid rgba(var(--ir), 0.1)" }}
                    >
                      <span className="block text-[11.5px] font-bold uppercase tracking-[0.05em] text-[var(--mut)]">
                        {t.seminarsLabel}
                      </span>
                      {edu.activities.map((act) => (
                        <div key={act.title} className="py-0.5 text-[13px]">
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex min-w-0 items-start gap-1.5 font-semibold text-[var(--ink)]">
                              <PresentationChart
                                size={15}
                                weight="bold"
                                className="mt-0.5 shrink-0 text-[var(--hl)]"
                                aria-hidden="true"
                              />
                              <span>
                                {act.title} · {act.organizer}
                              </span>
                            </span>

                            <span className="shrink-0 font-mono text-[12px] font-bold text-[var(--mut)]">
                              {act.year}
                            </span>
                          </div>

                          {act.certId && (
                            <div className="mt-1.5 pl-[21px]">
                              <button
                                type="button"
                                onClick={() =>
                                  handlePreviewActivityCert(act.certId!)
                                }
                                className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] px-2.5 py-0.5 text-[11.5px] font-bold text-[var(--ink)] transition-colors hover:text-[var(--hl)] active:scale-95"
                                style={{
                                  backgroundColor: "var(--bg)",
                                  boxShadow:
                                    "inset 0 0 0 1px var(--glass-border)",
                                }}
                              >
                                <Eye
                                  size={13}
                                  weight="bold"
                                  aria-hidden="true"
                                />
                                <span>{t.previewSeminarCert}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* PART 2: Interactive Credential Vault & Live Certificate Document Previewer */}
      <div className="mt-12 sm:mt-16">
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              <SealCheck size={18} weight="bold" aria-hidden="true" />
              <span>{t.certificationsSubheading}</span>
            </div>
            <p className="mt-1.5 max-w-[58ch] text-[14.5px] leading-[1.5] text-[var(--mut)] sm:text-[15px]">
              {t.certVaultSub}
            </p>
          </div>

          {/* Filter Track Tabs with Spring Glider */}
          <div
            role="tablist"
            aria-label="Filter kategori sertifikat"
            className="flex flex-wrap gap-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = trackFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTrackFilter(tab.key)}
                  className="relative min-h-[38px] cursor-pointer rounded-[9px] px-3.5 py-1.5 text-[13px] font-bold text-[var(--ink)] transition-colors"
                  style={
                    !isActive
                      ? {
                          backgroundColor: "var(--glass)",
                          boxShadow: "inset 0 0 0 1px var(--glass-border)",
                        }
                      : undefined
                  }
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-track-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-[9px]"
                      style={{
                        backgroundColor: "var(--ind)",
                        boxShadow: "inset 0 0 0 1.5px var(--hl)",
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Vault: Left Credential Selector | Right Live Document Inspection Stage */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-7">
          {/* Credential Index List (Second on Mobile so tapping shows preview right above, First on Desktop) */}
          <div
            data-bounds
            className="order-2 max-h-[430px] space-y-2 overflow-y-auto rounded-[16px] p-3 sm:max-h-[490px] sm:p-4 lg:order-1"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            {filteredCerts.map((cert) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCertId(cert.id)}
                  className="relative flex w-full cursor-pointer items-start gap-3 rounded-[11px] p-3 text-left transition-colors"
                  style={
                    !isSelected
                      ? {
                          backgroundColor: "var(--bg)",
                          boxShadow: "inset 0 0 0 1px var(--glass-border)",
                        }
                      : undefined
                  }
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-cert-row"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 430, damping: 34 }
                      }
                      className="absolute inset-0 rounded-[11px]"
                      style={{
                        backgroundColor: "var(--ind)",
                        boxShadow: "inset 0 0 0 1.5px var(--hl)",
                      }}
                    />
                  )}

                  <span
                    className="relative z-10 mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[8px]"
                    style={{
                      backgroundColor: "rgba(59, 130, 246, 0.16)",
                      color: "#38BDF8",
                    }}
                  >
                    <SealCheck size={18} weight="fill" aria-hidden="true" />
                  </span>

                  <span className="relative z-10 min-w-0 flex-1">
                    <span className="block text-[14px] font-bold leading-snug text-[var(--ink)] sm:text-[14.5px]">
                      {cert.title}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[var(--mut)]">
                      <span>{cert.credentialType[locale]}</span>
                      <span>·</span>
                      <span>{cert.issuedDate}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Certificate Document Preview Stage (First on Mobile, Sticky Right on Desktop) */}
          <div
            data-bounds
            className="order-1 rounded-[16px] p-4 sm:p-5 lg:sticky lg:top-28 lg:order-2"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            {/* Preview Top Controls Bar */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevCert}
                  aria-label={t.prevCertAria}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-[8px] text-[var(--ink)] transition-transform active:scale-95"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <CaretLeft size={16} weight="bold" aria-hidden="true" />
                </button>
                <span className="px-1.5 font-mono text-[12px] font-bold text-[var(--mut)]">
                  {activeIdx + 1} / {filteredCerts.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextCert}
                  aria-label={t.nextCertAria}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-[8px] text-[var(--ink)] transition-transform active:scale-95"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <CaretRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setLightboxCertId(activeCert.id)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] font-bold text-[var(--ink)] transition-transform active:scale-95"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.zoomCertificate}</span>
                </button>

                <a
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] font-bold text-[var(--ink)] no-underline transition-transform active:scale-95"
                  style={{
                    backgroundColor: "var(--bg)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <FilePdf size={14} weight="bold" aria-hidden="true" />
                  <span>{t.openOriginalPdf}</span>
                </a>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1 rounded-[8px] px-3 text-[12px] font-bold no-underline transition-transform active:scale-95"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--onink)",
                    }}
                  >
                    <span>{t.verifyCoursera}</span>
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Animated Real Certificate Document Canvas */}
            <div
              className="relative overflow-hidden rounded-[12px] p-2 sm:p-3"
              style={{
                backgroundColor: "var(--bg)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={activeCert.id}
                  type="button"
                  onClick={() => setLightboxCertId(activeCert.id)}
                  data-cursor-label="Perbesar 🔍"
                  data-cursor-label-id="Perbesar 🔍"
                  data-cursor-label-en="Zoom In 🔍"
                  aria-label={`${t.zoomCertificate}: ${activeCert.title}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.975, y: 8 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.985, y: -6 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[8px] bg-white shadow-lg"
                >
                  <img
                    src={activeCert.previewWebp}
                    alt={activeCert.title}
                    loading="lazy"
                    className="block aspect-[1.294/1] w-full object-contain transition-transform duration-300 group-hover:scale-[1.012]"
                  />
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Active Certificate Meta & Skills Footer */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-[15px] font-bold leading-snug text-[var(--ink)] sm:text-[16px]">
                  {activeCert.title}
                </h4>
                <span className="text-[12.5px] font-semibold text-[var(--mut)]">
                  {activeCert.issuer} · {activeCert.issuedDate}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeCert.skillsCovered.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-[6px] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink)]"
                    style={{
                      backgroundColor: "var(--bg)",
                      boxShadow: "inset 0 0 0 1px var(--glass-border)",
                    }}
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxCert && (
        <CertificateLightbox
          cert={lightboxCert}
          locale={locale}
          onClose={() => setLightboxCertId(null)}
          onPrev={handlePrevCert}
          onNext={handleNextCert}
          positionLabel={`${activeIdx + 1} / ${filteredCerts.length}`}
        />
      )}
    </section>
  );
}
