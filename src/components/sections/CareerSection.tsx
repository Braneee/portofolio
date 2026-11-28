"use client";

import React from "react";
import {
  Briefcase,
  Certificate,
  GraduationCap,
  Lightning,
  PresentationChart,
} from "@phosphor-icons/react";
import {
  academicEducation,
  careerExperiences,
  certificationsList,
  engineeringImpactHighlights,
} from "@/data/career";
import { uiStrings } from "@/data/navigation";
import { usePortfolioShell } from "@/components/chrome/PortfolioShellProvider";

export function CareerSection() {
  const { locale } = usePortfolioShell();
  const t = uiStrings[locale];

  return (
    <section
      id="s-karier"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-[11vh]"
    >
      <h2 className="mb-8 text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em] sm:mb-10">
        {t.careerHeading}
      </h2>

      {/* Top Row: Industry Experience + Academic Education */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {/* Experience Card */}
        <div
          data-bounds
          className="rounded-[16px] p-5 sm:p-6"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <div className="mb-4 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
            <Briefcase size={18} weight="bold" aria-hidden="true" />
            <span>{t.experienceSubheading}</span>
          </div>

          {careerExperiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[20px] font-bold leading-snug tracking-[-0.02em] sm:text-[22px]">
                    {exp.role[locale]}
                  </h3>
                  <p className="mt-0.5 text-[14.5px] font-semibold text-[var(--mut)]">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span
                  className="rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  {exp.period[locale]}
                </span>
              </div>

              <span className="mt-2 inline-block text-[12.5px] font-semibold text-[var(--hl)]">
                {exp.badge[locale]}
              </span>

              <ul className="mt-3.5 list-disc space-y-2 pl-4 text-[14.5px] leading-[1.55] text-[var(--ink)]">
                {exp.bullets[locale].map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education Card */}
        <div
          data-bounds
          className="flex flex-col justify-between rounded-[16px] p-5 sm:p-6"
          style={{
            backgroundColor: "var(--glass)",
            boxShadow: "inset 0 0 0 1px var(--glass-border)",
          }}
        >
          <div>
            <div className="mb-4 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
              <GraduationCap size={18} weight="bold" aria-hidden="true" />
              <span>{t.educationSubheading}</span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-[20px] font-bold leading-snug tracking-[-0.02em] sm:text-[22px]">
                  {academicEducation.degree[locale]}
                </h3>
                <p className="mt-0.5 text-[14.5px] font-semibold text-[var(--mut)]">
                  {academicEducation.institution} · {academicEducation.location}
                </p>
              </div>
              <span
                className="rounded-[6px] px-2.5 py-1 text-[12px] font-bold text-[var(--ink)]"
                style={{ backgroundColor: "var(--em)" }}
              >
                {academicEducation.period[locale]}
              </span>
            </div>

            <div className="mt-3.5">
              <strong
                className="inline-block rounded-[6px] px-3 py-1 text-[13px] font-bold text-[var(--ink)]"
                style={{ backgroundColor: "var(--l1)" }}
              >
                {academicEducation.gpaBadge[locale]}
              </strong>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.58] text-[var(--ink)]">
              {academicEducation.focus[locale]}
            </p>
          </div>
        </div>
      </div>

      {/* Certifications & National Seminars */}
      <div className="mt-8 sm:mt-10">
        <div className="mb-4 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
          <Certificate size={18} weight="bold" aria-hidden="true" />
          <span>{t.certificationsSubheading}</span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {certificationsList.map((cert, idx) => (
            <div
              key={cert.id}
              data-bounds
              className={`rounded-[16px] p-4 sm:p-5 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {cert.kind === "certification" ? (
                    <Certificate
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-[var(--hl)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <PresentationChart
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-[var(--hl)]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <h4 className="text-[16px] font-bold leading-snug text-[var(--ink)] sm:text-[17px]">
                      {cert.title}
                    </h4>
                    <span className="mt-0.5 block text-[13px] font-semibold text-[var(--mut)]">
                      {cert.issuer}
                    </span>
                  </div>
                </div>

                <span
                  className="shrink-0 rounded-[6px] px-2.5 py-0.5 text-[12px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  {cert.year}
                </span>
              </div>

              {cert.highlights && (
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[13.5px] leading-[1.5] text-[var(--mut)] sm:text-[14px]">
                  {cert.highlights[locale].map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Impact Highlights (Social & Technical Proof) */}
      <div className="mt-8 sm:mt-10">
        <div className="mb-4 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-[var(--hl)]">
          <Lightning size={18} weight="bold" aria-hidden="true" />
          <span>{t.impactSubheading}</span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {engineeringImpactHighlights.map((item) => (
            <div
              key={item.id}
              data-bounds
              className="flex flex-col justify-between rounded-[16px] p-4 sm:p-5"
              style={{
                backgroundColor: "var(--glass)",
                boxShadow: "inset 0 0 0 1px var(--glass-border)",
              }}
            >
              <div>
                <span
                  className="inline-block rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold text-[var(--ink)]"
                  style={{ backgroundColor: "var(--em)" }}
                >
                  {item.badge[locale]}
                </span>
                <p className="mt-3 text-[14.5px] leading-[1.55] text-[var(--ink)]">
                  {item.summary[locale]}
                </p>
              </div>
              <strong className="mt-4 block text-[13px] font-bold text-[var(--hl)]">
                {item.source}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
