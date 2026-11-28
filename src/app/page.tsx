import React from "react";
import { PortfolioShellProvider } from "@/components/chrome/PortfolioShellProvider";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { ParallaxFrames } from "@/components/chrome/ParallaxFrames";
import { TopChrome } from "@/components/chrome/TopChrome";
import { MaterialNav } from "@/components/chrome/MaterialNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CareerSection } from "@/components/sections/CareerSection";
import { AboutSection } from "@/components/sections/AboutSection";

export default function HomePage() {
  return (
    <PortfolioShellProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[10px] focus:bg-[var(--ink)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[var(--onink)]"
      >
        Lewati ke konten utama
      </a>

      <CustomCursor />
      <ParallaxFrames />
      <TopChrome />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <CareerSection />
        <AboutSection />
      </main>

      <MaterialNav />
    </PortfolioShellProvider>
  );
}
