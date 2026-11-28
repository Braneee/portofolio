"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  BookOpenText,
  CaretLeft,
  CaretRight,
  CheckCircle,
  DeviceMobile,
  GithubLogo,
  Laptop,
  ShieldCheck,
  X,
} from "@phosphor-icons/react";
import {
  SiAndroid,
  SiCelery,
  SiDart,
  SiDjango,
  SiDocker,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiRabbitmq,
  SiRedis,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
} from "react-icons/si";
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

function StackPillLogo({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("flutter"))
    return <SiFlutter size={13} style={{ color: "#29B6F6" }} aria-hidden="true" />;
  if (key.includes("dart"))
    return <SiDart size={13} style={{ color: "#00B4AB" }} aria-hidden="true" />;
  if (key.includes("java"))
    return <SiOpenjdk size={13} style={{ color: "#F89820" }} aria-hidden="true" />;
  if (key.includes("android") || key.includes("camerax") || key.includes("retrofit"))
    return <SiAndroid size={13} style={{ color: "#3DDC84" }} aria-hidden="true" />;
  if (key.includes("firebase") || key.includes("fcm"))
    return <SiFirebase size={13} style={{ color: "#FFCA28" }} aria-hidden="true" />;
  if (key.includes("supabase"))
    return <SiSupabase size={13} style={{ color: "#10B981" }} aria-hidden="true" />;
  if (key.includes("postgres"))
    return <SiPostgresql size={13} style={{ color: "#3B82F6" }} aria-hidden="true" />;
  if (key.includes("sqlite") || key.includes("sqflite") || key.includes("hive"))
    return <SiSqlite size={13} style={{ color: "#0EA5E9" }} aria-hidden="true" />;
  if (key.includes("laravel"))
    return <SiLaravel size={13} style={{ color: "#FF2D20" }} aria-hidden="true" />;
  if (key.includes("php") || key.includes("filament"))
    return <SiPhp size={15} style={{ color: "#8B8FDB" }} aria-hidden="true" />;
  if (key.includes("flask"))
    return <SiFlask size={13} style={{ color: "#38BDF8" }} aria-hidden="true" />;
  if (key.includes("python"))
    return <SiPython size={13} style={{ color: "#EAB308" }} aria-hidden="true" />;
  if (key.includes("mysql"))
    return <SiMysql size={15} style={{ color: "#F59E0B" }} aria-hidden="true" />;
  if (key.includes("django"))
    return <SiDjango size={13} style={{ color: "#10B981" }} aria-hidden="true" />;
  if (key.includes("celery"))
    return <SiCelery size={13} style={{ color: "#22C55E" }} aria-hidden="true" />;
  if (key.includes("rabbitmq"))
    return <SiRabbitmq size={13} style={{ color: "#FF6600" }} aria-hidden="true" />;
  if (key.includes("redis"))
    return <SiRedis size={13} style={{ color: "#EF4444" }} aria-hidden="true" />;
  if (key.includes("mongo"))
    return <SiMongodb size={13} style={{ color: "#22C55E" }} aria-hidden="true" />;
  if (key.includes("docker"))
    return <SiDocker size={14} style={{ color: "#2496ED" }} aria-hidden="true" />;
  if (key.includes("tailwind") || key.includes("daisy"))
    return <SiTailwindcss size={13} style={{ color: "#14B8A6" }} aria-hidden="true" />;
  if (key.includes("arcface") || key.includes("cosine"))
    return <SiPytorch size={13} style={{ color: "#EE4C2C" }} aria-hidden="true" />;
  return null;
}

/**
 * Production-Authentic Mobile App Screens inside Samsung Galaxy A73 5G
 */
function PhoneProjectScreen({
  projectId,
  active,
  locale,
}: {
  projectId: string;
  spec: PhoneProjectScreenSpec;
  active: boolean;
  locale: Locale;
}) {
  // 1. STPI Mobile — Authentic KADER STPI Healthcare UI (White + Crimson Red)
  if (projectId === "stpi-mobile") {
    return (
      <div
        aria-hidden={!active}
        className={`absolute inset-0 flex flex-col justify-between bg-[#F8F9FB] px-3 pb-4 pt-7 text-[#181C24] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3.5 sm:pb-5 sm:pt-8 ${
          active
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {/* Top Greeting Header */}
        <div>
          <div className="flex items-center justify-between border-b border-black/6 pb-2">
            <div>
              <span className="block text-[9.5px] font-medium text-[#64748B] sm:text-[10.5px]">
                {locale === "id" ? "Halo, Selamat Bekerja!" : "Welcome back!"}
              </span>
              <strong className="block text-[13px] font-extrabold tracking-tight text-[#111827] sm:text-[14.5px]">
                KADER STPI
              </strong>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[8.5px] font-bold text-emerald-700 sm:text-[9.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Hive Sync
            </span>
          </div>

          {/* 3-Column Reach Metrics Card */}
          <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-[10px] border border-black/6 bg-white p-2 text-center shadow-xs">
            <div>
              <b className="block text-[11.5px] font-extrabold text-[#C8102E] sm:text-[13px]">
                158
              </b>
              <span className="block text-[8px] font-medium text-[#64748B]">
                {locale === "id" ? "Daerah" : "Regions"}
              </span>
            </div>
            <div className="border-x border-black/6">
              <b className="block text-[11.5px] font-extrabold text-[#C8102E] sm:text-[13px]">
                2.3jt+
              </b>
              <span className="block text-[8px] font-medium text-[#64748B]">
                {locale === "id" ? "Warga" : "Reached"}
              </span>
            </div>
            <div>
              <b className="block text-[11.5px] font-extrabold text-[#C8102E] sm:text-[13px]">
                5,000+
              </b>
              <span className="block text-[8px] font-medium text-[#64748B]">
                {locale === "id" ? "Kader" : "Officers"}
              </span>
            </div>
          </div>

          {/* Signature Crimson Skrining TB Mandiri Card */}
          <div className="mt-2.5 rounded-[12px] bg-[#CC1228] p-3 text-white shadow-sm">
            <strong className="block text-[12.5px] font-extrabold leading-tight sm:text-[14px]">
              {locale === "id" ? "Skrining TB Mandiri" : "Active TB Screening"}
            </strong>
            <p className="mt-1 text-[9.5px] leading-[1.4] text-white/85 sm:text-[10.5px]">
              {locale === "id"
                ? "Pemeriksaan gejala warga cepat & tersimpan luring otomatis."
                : "Structured field symptom check with offline-first persistence."}
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[9.5px] font-extrabold text-[#CC1228] sm:text-[10.5px]">
              <ShieldCheck size={12} weight="fill" aria-hidden="true" />
              <span>
                {locale === "id" ? "Mulai Skrining Baru" : "Start Screening"}
              </span>
            </div>
          </div>

          {/* Offline Queue Sync Row */}
          <div className="mt-2.5 flex items-center justify-between rounded-[9px] border border-black/6 bg-white px-2.5 py-2 text-[9.5px] sm:text-[10.5px]">
            <span className="font-semibold text-[#334155]">
              {locale === "id" ? "Antrean Lokal → Supabase" : "Queue → Supabase"}
            </span>
            <b className="font-bold text-emerald-700">12/12 OK</b>
          </div>
        </div>

        {/* Bottom App Tab Bar */}
        <div className="grid grid-cols-4 border-t border-black/8 pt-1.5 text-center text-[8px] font-bold text-[#94A3B8] sm:text-[8.5px]">
          <span className="text-[#CC1228]">
            {locale === "id" ? "Beranda" : "Home"}
          </span>
          <span>{locale === "id" ? "Jadwal" : "Schedule"}</span>
          <span>{locale === "id" ? "Skrining" : "Screen"}</span>
          <span>{locale === "id" ? "Profil" : "Profile"}</span>
        </div>
      </div>
    );
  }

  // 2. Talang Laundry & Driver — Dual-App Monorepo (Customer Checkout + Riverpod Driver Stepper)
  if (projectId === "talang-laundry") {
    return (
      <div
        aria-hidden={!active}
        className={`absolute inset-0 flex flex-col justify-between bg-[#0E1526] px-3 pb-4 pt-7 text-[#F1F5F9] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3.5 sm:pb-5 sm:pt-8 ${
          active
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <span className="block text-[8.5px] font-bold uppercase tracking-wider text-sky-400">
                Customer + Driver App
              </span>
              <strong className="block text-[13px] font-extrabold tracking-tight text-white sm:text-[14.5px]">
                Talang Laundry
              </strong>
            </div>
            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[8.5px] font-bold text-amber-300">
              +1.250 Poin
            </span>
          </div>

          {/* Kiloan vs Satuan + Voucher Card */}
          <div className="mt-2.5 rounded-[10px] border border-sky-400/25 bg-[#162038] p-2.5">
            <div className="flex items-center justify-between text-[9px] font-bold">
              <span className="text-sky-300">
                {locale === "id" ? "Cuci Kiloan · 5,2 kg" : "Per-Kilo · 5.2 kg"}
              </span>
              <span className="font-mono text-white">Rp 41.600</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[8.5px] text-slate-300">
              <span>
                {locale === "id" ? "Dry Clean Jas (Satuan)" : "Suit Dry Clean (Item)"}
              </span>
              <span className="font-mono">Rp 35.000</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between border-t border-white/8 pt-1.5 text-[8.5px] font-bold text-emerald-400">
              <span>Voucher + Poin Loyalitas</span>
              <span>-Rp 15.000</span>
            </div>
          </div>

          {/* Standalone Driver App Order Timeline Stepper */}
          <div className="mt-2.5 rounded-[10px] border border-white/8 bg-white/5 p-2.5">
            <div className="flex items-center justify-between text-[8.5px] font-bold text-slate-300">
              <span>Driver App · Riverpod</span>
              <span className="text-emerald-400">FCM Live</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[8px] font-bold">
              <span className="rounded bg-emerald-500/20 py-1 text-emerald-300">
                Pickup ✓
              </span>
              <span className="rounded bg-emerald-500/20 py-1 text-emerald-300">
                Wash ✓
              </span>
              <span className="rounded bg-sky-500/25 py-1 text-sky-300">
                {locale === "id" ? "Diantar" : "Delivery"}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] bg-[#0284C7] px-3 py-2 text-white">
          <div className="flex items-center justify-between text-[10px] font-extrabold sm:text-[11px]">
            <span>{locale === "id" ? "WebView Pay · Lunas" : "WebView Paid"}</span>
            <span className="font-mono">Rp 61.600</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. Absensio Biometric — Android Native Java CameraX + Anti-Spoofing Liveness
  if (projectId === "absensio-biometric") {
    return (
      <div
        aria-hidden={!active}
        className={`absolute inset-0 flex flex-col justify-between bg-[#0A0F1C] px-3 pb-4 pt-7 text-[#F1F5F9] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3.5 sm:pb-5 sm:pt-8 ${
          active
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <div>
              <span className="block text-[8.5px] font-bold text-amber-400">
                Android Java · CameraX
              </span>
              <strong className="block text-[13px] font-extrabold tracking-tight sm:text-[14.5px]">
                Absensio
              </strong>
            </div>
            <span className="rounded bg-emerald-500/18 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-emerald-300">
              5s Timer
            </span>
          </div>

          {/* Biometric Face Oval & EXIF Lock */}
          <div className="my-2.5 flex flex-col items-center rounded-[11px] border border-sky-400/25 bg-[#131B2E] py-3">
            <div className="grid h-[64px] w-[52px] place-items-center rounded-full border-2 border-dashed border-emerald-400 bg-emerald-400/8 sm:h-[74px] sm:w-[58px]">
              <ShieldCheck
                size={22}
                weight="fill"
                className="text-emerald-400"
                aria-hidden="true"
              />
            </div>
            <span className="mt-1.5 font-mono text-[8.5px] font-semibold text-sky-300">
              Frame Cached · EXIF 0° OK
            </span>
          </div>

          {/* Randomized Anti-Spoofing Challenge Sequence */}
          <div className="space-y-1.5">
            {[
              {
                step: locale === "id" ? "1. Kedipkan Mata" : "1. Blink Eyes",
                st: "OK",
                done: true,
              },
              {
                step: locale === "id" ? "2. Tersenyum" : "2. Smile Check",
                st: "OK",
                done: true,
              },
              {
                step: locale === "id" ? "3. Toleh Kiri (Acak)" : "3. Turn Left (Rand)",
                st: "Live",
                done: false,
              },
            ].map((c) => (
              <div
                key={c.step}
                className="flex items-center justify-between rounded-[7px] bg-white/6 px-2.5 py-1.5 text-[9.5px]"
              >
                <span className="font-medium text-slate-200">{c.step}</span>
                <b
                  className={`font-mono text-[8.5px] ${
                    c.done ? "text-emerald-400" : "text-amber-300"
                  }`}
                >
                  {c.st}
                </b>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[9px] bg-emerald-600 px-3 py-2 text-center text-[10px] font-extrabold text-white">
          {locale === "id"
            ? "Retrofit 60s · Hadir Terkonfirmasi"
            : "Retrofit 60s · Confirmed"}
        </div>
      </div>
    );
  }

  // 4. SIMRS Mobile — Clean Clinical Hospital Oxygen Inventory UI
  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 flex flex-col justify-between bg-[#F6F9FC] px-3 pb-4 pt-7 text-[#0F172A] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3.5 sm:pb-5 sm:pt-8 ${
        active
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div>
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-[#0284C7]">
              {locale === "id" ? "Inventaris RS" : "Hospital Inventory"}
            </span>
            <strong className="block text-[13px] font-extrabold tracking-tight text-slate-900 sm:text-[14.5px]">
              SIMRS Mobile
            </strong>
          </div>
          <span className="rounded-full bg-sky-500/12 px-2 py-0.5 text-[8.5px] font-bold text-sky-700">
            O₂ Log
          </span>
        </div>

        {/* Oxygen Summary Strip */}
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <div className="rounded-[9px] border border-slate-200 bg-white p-2">
            <span className="block text-[8px] font-semibold text-slate-500">
              {locale === "id" ? "Tabung Aktif" : "Active Cylinders"}
            </span>
            <b className="text-[12.5px] font-extrabold text-[#0284C7]">24 Unit</b>
          </div>
          <div className="rounded-[9px] border border-slate-200 bg-white p-2">
            <span className="block text-[8px] font-semibold text-slate-500">
              {locale === "id" ? "Refill Hari Ini" : "Today's Refills"}
            </span>
            <b className="text-[12.5px] font-extrabold text-emerald-700">8 OK</b>
          </div>
        </div>

        {/* Cylinder Status & Refill History Cards */}
        <div className="mt-2.5 space-y-1.5">
          {[
            { id: "O₂ #IGD-04", psi: "1.950 PSI", st: "Penuh" },
            { id: "O₂ #ICU-11", psi: "1.620 PSI", st: "Stabil" },
            { id: "O₂ #RAWAT-07", psi: "Refill Log", st: "Selesai" },
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-[8px] border border-slate-200 bg-white px-2.5 py-1.5 text-[9.5px]"
            >
              <span className="font-mono font-bold text-slate-800">
                {item.id}
              </span>
              <span className="text-[8.5px] font-semibold text-slate-500">
                {item.psi}
              </span>
              <b className="text-[8.5px] text-emerald-700">{item.st}</b>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[10px] bg-[#0284C7] px-3 py-2 text-center text-[10px] font-extrabold text-white">
        {locale === "id"
          ? "+ Input Log Oksigen Manual"
          : "+ New Manual Oxygen Log"}
      </div>
    </div>
  );
}

/**
 * Production-Authentic Web & Backend Screens inside 3D Lenovo LOQ
 */
function LaptopProjectScreen({
  spec,
  active,
  locale,
}: {
  spec: LaptopProjectScreenSpec;
  active: boolean;
  locale: Locale;
}) {
  // 1. Presensi Online AI — Dark Enterprise Biometric Attendance Portal
  if (spec.variant === "ai-biometric") {
    return (
      <div
        aria-hidden={!active}
        className={`absolute inset-0 grid grid-cols-12 gap-2.5 bg-[#0F131D] p-2.5 text-slate-100 transition-all duration-400 sm:p-3 ${
          active
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Webcam Biometric Pane */}
        <div className="col-span-5 flex flex-col justify-between rounded-[8px] border border-white/10 bg-[#171D2B] p-2">
          <div className="flex items-center justify-between text-[8.5px] font-bold text-sky-400 sm:text-[9.5px]">
            <span>ArcFace 512-D</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
              LIVE
            </span>
          </div>

          <div className="relative mx-auto my-1 grid h-[64px] w-[64px] place-items-center rounded-full border border-dashed border-sky-400/60 sm:h-[82px] sm:w-[82px]">
            <div className="h-[46px] w-[46px] rounded-full border-2 border-emerald-400 bg-emerald-400/10 sm:h-[58px] sm:w-[58px]" />
          </div>

          <div className="rounded bg-black/35 px-2 py-1 text-center font-mono text-[8.5px] font-bold text-emerald-300 sm:text-[9.5px]">
            Cosine: 0.942 · Matched
          </div>
        </div>

        {/* Microservice Status & Attendance Log */}
        <div className="col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <strong className="text-[11px] font-bold text-white sm:text-[12.5px]">
                Presensi Microservice
              </strong>
              <span className="font-mono text-[8.5px] text-slate-400">
                Laravel 11 ⇄ Flask
              </span>
            </div>

            <div className="mt-2 space-y-1.5">
              {[
                { nim: "A11.2023.15270", time: "07:58", st: "Verified" },
                { nim: "A11.2023.15284", time: "08:01", st: "Verified" },
                { nim: "A11.2023.15302", time: "08:03", st: "Verified" },
              ].map((r) => (
                <div
                  key={r.nim}
                  className="flex items-center justify-between rounded-[6px] border border-white/8 bg-white/5 px-2 py-1 text-[9px] sm:text-[10px]"
                >
                  <span className="font-mono text-slate-200">{r.nim}</span>
                  <span className="text-slate-400">{r.time}</span>
                  <b className="text-emerald-400">{r.st}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[6px] bg-[#2563EB] px-2.5 py-1.5 text-[9.5px] font-bold text-white sm:text-[10.5px]">
            <span>{spec.ctaLabel[locale]}</span>
            <span className="font-mono text-[8.5px] opacity-85">MySQL Sync</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. LMS Backend API — Dark Observability & Celery Worker Console
  if (spec.variant === "worker-telemetry") {
    return (
      <div
        aria-hidden={!active}
        className={`absolute inset-0 flex flex-col justify-between bg-[#0B0F17] p-2.5 text-slate-100 transition-all duration-400 sm:p-3 ${
          active
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px]">
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-400">
              202 ACCEPTED
            </span>
            <span className="truncate text-slate-300">
              POST /api/v1/certificates
            </span>
          </div>
          <span className="font-mono text-[8.5px] text-sky-400">14ms</span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-2.5">
          <div className="col-span-5 flex h-[60px] items-end gap-1 rounded-[7px] border border-white/8 bg-[#131926] p-2 sm:h-[74px]">
            {[52, 78, 62, 92, 70, 86, 95].map((pct, i) => (
              <i
                key={i}
                className="bar-grow flex-1 rounded-t-[2px] bg-sky-400"
                style={{
                  height: `${pct}%`,
                  animationDelay: `${i * 0.14}s`,
                }}
              />
            ))}
          </div>

          <div className="col-span-7 space-y-1.5 font-mono text-[8.5px] sm:text-[9.5px]">
            <div className="flex justify-between rounded bg-white/6 px-2 py-1.5">
              <span className="text-slate-300">celery.pdf_worker</span>
              <b className="text-emerald-400">4 Active</b>
            </div>
            <div className="flex justify-between rounded bg-white/6 px-2 py-1.5">
              <span className="text-slate-300">rabbitmq.queue</span>
              <b className="text-amber-300">0 Backlog</b>
            </div>
            <div className="flex justify-between rounded bg-white/6 px-2 py-1.5">
              <span className="text-slate-300">redis.cache_hit</span>
              <b className="text-sky-400">98.4%</b>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[8.5px] font-semibold text-slate-400">
          <span>Docker Compose · PostgreSQL + MongoDB</span>
          <span className="text-emerald-400">Healthy</span>
        </div>
      </div>
    );
  }

  // 4. Poliklinik Portal — Clean Clinical Outpatient & RBAC Dashboard
  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 flex flex-col justify-between bg-[#F4F7FB] p-2.5 text-[#0F172A] transition-all duration-400 sm:p-3 ${
        active
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <strong className="text-[11px] font-extrabold text-slate-900 sm:text-[12.5px]">
          Poliklinik Portal
        </strong>
        <div className="flex items-center gap-1">
          {spec.roles.map((r, idx) => (
            <span
              key={r.id}
              className={`rounded px-1.5 py-0.5 text-[8.5px] font-bold sm:text-[9.5px] ${
                idx === 0
                  ? "bg-[#0F172A] text-white"
                  : "bg-slate-200/80 text-slate-600"
              }`}
            >
              {r[locale]}
            </span>
          ))}
        </div>
      </div>

      <div className="my-auto space-y-1.5">
        {[
          { code: "#A-014", poli: "Poli Umum · Pemeriksaan", st: "Aktif" },
          { code: "#A-015", poli: "Poli Gigi · Rekam Medis", st: "RBAC Lock" },
          { code: "#A-016", poli: "Resep Rawat Jalan", st: "Selesai" },
        ].map((row) => (
          <div
            key={row.code}
            className="flex items-center justify-between rounded-[7px] border border-slate-200 bg-white px-2.5 py-1.5 text-[9.5px] sm:text-[10.5px]"
          >
            <span className="font-mono font-bold text-[#2563EB]">
              {row.code}
            </span>
            <span className="mx-2 flex-1 truncate font-semibold text-slate-700">
              {row.poli}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
              <CheckCircle size={11} weight="fill" aria-hidden="true" />
              {row.st}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-[7px] bg-[#0F172A] px-2.5 py-1.5 text-[9.5px] font-bold text-white sm:text-[10.5px]">
        <span>{spec.ctaLabel[locale]}</span>
        <span className="text-teal-300">Laravel · MySQL</span>
      </div>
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

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/72 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88dvh] w-full max-w-[680px] overflow-y-auto rounded-t-[24px] p-5 shadow-2xl sm:rounded-[20px] sm:p-8"
        style={{
          backgroundColor: "var(--bg)",
          color: "var(--ink)",
          boxShadow:
            "0 0 0 1px rgba(var(--ir), 0.2), 0 32px 80px rgba(0, 0, 0, 0.6)",
          paddingBottom: "calc(24px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--mut)]/40 sm:hidden"
        />

        <div
          className="flex items-start justify-between gap-4 pb-4"
          style={{ borderBottom: "1px solid rgba(var(--ir), 0.14)" }}
        >
          <div>
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              {project.caseStudy.year} · {project.caseStudy.role[locale]}
            </span>
            <h3
              id="case-study-title"
              className="mt-1.5 text-[clamp(24px,4vw,34px)] font-bold leading-tight tracking-[-0.03em]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModal}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--ink)] transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "var(--glass)",
              boxShadow: "inset 0 0 0 1px var(--glass-border)",
            }}
          >
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              {t.caseStudyProblem}
            </h4>
            <p className="mt-1.5 text-[15px] leading-[1.62] text-[var(--ink)]">
              {project.caseStudy.problem[locale]}
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              {t.caseStudyArchitecture}
            </h4>
            <p className="mt-1.5 text-[15px] leading-[1.62] text-[var(--ink)]">
              {project.caseStudy.architecture[locale]}
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--hl)]">
              {t.caseStudyHighlights}
            </h4>
            <ul className="mt-2 space-y-2 text-[14.5px] leading-[1.58] text-[var(--ink)]">
              {project.caseStudy.highlights[locale].map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hl)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.caseStudy.techPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--ink)]"
                style={{
                  backgroundColor: "var(--glass)",
                  boxShadow: "inset 0 0 0 1px var(--glass-border)",
                }}
              >
                <StackPillLogo label={pill} />
                <span>{pill}</span>
              </span>
            ))}
          </div>

          {project.githubUrl && (
            <div
              className="pt-4"
              style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
            >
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
    </div>,
    document.body
  );
}

export function ProjectsSection() {
  const { locale } = usePortfolioShell();
  const prefersReducedMotion = useReducedMotion() ?? false;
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

  const activeIdx = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredProjects, selectedId]);

  const activeProject = filteredProjects[activeIdx] ?? portfolioProjects[0];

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

  const handlePrev = () => {
    const prev =
      (activeIdx - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[prev].id);
  };

  const handleNext = () => {
    const next = (activeIdx + 1) % filteredProjects.length;
    setSelectedId(filteredProjects[next].id);
  };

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
      {/* Editorial Section Header + Minimal Underline Category Tabs */}
      <div className="flex flex-col justify-between gap-5 pb-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-[clamp(30px,4.5vw,52px)] font-semibold leading-none tracking-[-0.035em]">
            {t.projectsHeading}
          </h2>
          <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.52] text-[var(--mut)] sm:text-[16px]">
            {t.projectsSub}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="flex flex-wrap items-center gap-5"
        >
          {categories.map((cat) => {
            const isActive = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat.key)}
                className={`relative cursor-pointer pb-2 text-[14px] transition-colors ${
                  isActive
                    ? "font-bold text-[var(--ink)]"
                    : "font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="proj-cat-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 34 }
                    }
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--hl)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Precision Numbered Project Switcher Rail */}
      <div
        data-bounds
        className="flex items-center gap-2 overflow-x-auto py-3"
        style={{
          borderTop: "1px solid rgba(var(--ir), 0.14)",
          borderBottom: "1px solid rgba(var(--ir), 0.14)",
        }}
      >
        {filteredProjects.map((proj, idx) => {
          const isSelected = proj.id === activeProject.id;
          const isLaptop = proj.screen.device === "laptop";
          const num = String(idx + 1).padStart(2, "0");

          return (
            <button
              key={proj.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(proj.id)}
              className={`relative inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-[10px] px-3.5 py-2 text-[13.5px] transition-colors sm:px-4 sm:text-[14px] ${
                isSelected
                  ? "font-bold text-[var(--ink)]"
                  : "font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="proj-rail-active"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 430, damping: 33 }
                  }
                  className="absolute inset-0 rounded-[10px]"
                  style={{
                    backgroundColor: "var(--glass)",
                    boxShadow: "inset 0 0 0 1.5px var(--hl)",
                  }}
                />
              )}

              <span className="relative z-10 font-mono text-[11.5px] opacity-70">
                {num}
              </span>
              {isLaptop ? (
                <Laptop
                  size={15}
                  weight="bold"
                  className="relative z-10 shrink-0 text-[var(--hl)]"
                  aria-hidden="true"
                />
              ) : (
                <DeviceMobile
                  size={15}
                  weight="bold"
                  className="relative z-10 shrink-0 text-[var(--hl)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{proj.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Master–Detail Showcase Split: Editorial Brief (Left) | Floating Hardware Preview (Right) */}
      <div className="mt-8 grid grid-cols-1 items-center gap-10 sm:mt-11 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
        {/* Hardware Preview — Floats directly on website background (First on Mobile, Right on Desktop) */}
        <div
          data-bounds
          className="order-1 relative flex min-h-[340px] w-full items-center justify-center py-2 sm:min-h-[460px] lg:order-2"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isLaptopActive ? (
              <motion.div
                key="device-laptop"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.95, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: -8 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <LaptopFrame windowUrl={activeLaptopUrl}>
                  {laptopProjects.map((project) => (
                    <LaptopProjectScreen
                      key={project.id}
                      spec={project.screen}
                      active={project.id === activeProject.id}
                      locale={locale}
                    />
                  ))}
                </LaptopFrame>
              </motion.div>
            ) : (
              <motion.div
                key="device-phone"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.95, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: -8 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <PhoneFrame size="project">
                  {phoneProjects.map((project) => (
                    <PhoneProjectScreen
                      key={project.id}
                      projectId={project.id}
                      spec={project.screen}
                      active={project.id === activeProject.id}
                      locale={locale}
                    />
                  ))}
                </PhoneFrame>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Focused Editorial Project Brief — Second on Mobile, Left on Desktop */}
        <div data-bounds className="order-2 lg:order-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeProject.id}-${locale}`}
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Plain Editorial Kicker + Prev/Next Stepper */}
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[12px] font-bold uppercase tracking-[0.07em] text-[var(--hl)]">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(filteredProjects.length).padStart(2, "0")} ·{" "}
                  {activeProject.caseStudy.year} ·{" "}
                  {activeProject.caseStudy.role[locale]}
                </span>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.prevProjectAria}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-[8px] text-[var(--ink)] transition-transform active:scale-95"
                    style={{
                      backgroundColor: "var(--glass)",
                      boxShadow: "inset 0 0 0 1px var(--glass-border)",
                    }}
                  >
                    <CaretLeft size={15} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.nextProjectAria}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-[8px] text-[var(--ink)] transition-transform active:scale-95"
                    style={{
                      backgroundColor: "var(--glass)",
                      boxShadow: "inset 0 0 0 1px var(--glass-border)",
                    }}
                  >
                    <CaretRight size={15} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Project Title */}
              <h3 className="mt-2.5 text-[clamp(30px,4vw,46px)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink)]">
                {activeProject.name}
              </h3>

              {/* Lead Summary */}
              <p className="mt-3.5 max-w-[54ch] text-[16px] leading-[1.6] text-[var(--ink)] sm:text-[17px]">
                {activeProject.shortDescription[locale]}
              </p>

              {/* Clean Hairline Key Engineering Contributions */}
              <div
                className="mt-5 pt-4"
                style={{ borderTop: "1px solid rgba(var(--ir), 0.14)" }}
              >
                <span className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-[var(--mut)]">
                  {t.caseStudyHighlights}
                </span>
                <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.55] text-[var(--mut)]">
                  {activeProject.caseStudy.highlights[locale].map(
                    (item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hl)]"
                        />
                        <span className="text-[var(--ink)]">{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Colored Official Tech Stack Strip */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeProject.caseStudy.techPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12.5px] font-semibold text-[var(--ink)]"
                    style={{
                      backgroundColor: "var(--glass)",
                      boxShadow: "inset 0 0 0 1px var(--glass-border)",
                    }}
                  >
                    <StackPillLogo label={pill} />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              {/* Clean Uncrowded Action Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-5 py-2.5 text-[14px] font-bold no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--onink)",
                    }}
                  >
                    <GithubLogo size={18} weight="bold" aria-hidden="true" />
                    <span>{t.viewGithub}</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(activeProject)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold text-[var(--ink)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    backgroundColor: "var(--glass)",
                    boxShadow: "inset 0 0 0 1px var(--glass-border)",
                  }}
                >
                  <BookOpenText size={17} weight="bold" aria-hidden="true" />
                  <span>{t.openCaseStudy}</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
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
