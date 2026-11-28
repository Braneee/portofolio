export type Locale = "id" | "en";

export type LocalizedText = Record<Locale, string>;

export type SectionId = "home" | "proyek" | "keahlian" | "karier" | "tentang";

export type ThemeMode = "dark" | "light";

export type ProjectCategory = "all" | "mobile" | "backend" | "ai";

export interface NavItem {
  id: SectionId;
  label: LocalizedText;
}

export type SectionPaletteMap = Record<ThemeMode, Record<SectionId, string>>;

export interface ParallaxFrameConfig {
  width: number;
  xRatio: number;
  yRatio: number;
  rotationDeg: number;
  velocity: number;
}

export interface HeroSlideBar {
  kind: "bars";
  appTitle: LocalizedText;
  headline: LocalizedText;
  subline: LocalizedText;
  backgroundHex: string;
  barHeightsPercent: number[];
}

export interface HeroSlideRoute {
  kind: "route";
  appTitle: LocalizedText;
  headline: LocalizedText;
  subline: LocalizedText;
  backgroundHex: string;
}

export interface HeroSlideStreak {
  kind: "streak";
  appTitle: LocalizedText;
  headline: LocalizedText;
  subline: LocalizedText;
  backgroundHex: string;
}

export type HeroSlide = HeroSlideBar | HeroSlideRoute | HeroSlideStreak;

export interface ProjectMenuEntry {
  label: LocalizedText;
  value: string;
  dotColorHex: string;
}

export type PhoneProjectScreenSpec =
  | {
      device: "phone";
      variant: "menu-list";
      appTitle: string;
      promptTitle: LocalizedText;
      surfaceHex: string;
      items: ProjectMenuEntry[];
      ctaLabel: LocalizedText;
    }
  | {
      device: "phone";
      variant: "finance-ledger";
      appTitle: string;
      balanceTitle: string;
      surfaceHex: string;
      items: ProjectMenuEntry[];
      ctaLabel: LocalizedText;
    };

export type LaptopProjectScreenSpec =
  | {
      device: "laptop";
      variant: "ai-biometric";
      windowUrl: string;
      appTitle: string;
      surfaceHex: string;
      scanBadge: string;
      similarityLabel: LocalizedText;
      services: ProjectMenuEntry[];
      ctaLabel: LocalizedText;
    }
  | {
      device: "laptop";
      variant: "geo-marketplace";
      windowUrl: string;
      appTitle: string;
      surfaceHex: string;
      promptTitle: LocalizedText;
      vendors: ProjectMenuEntry[];
      paymentBadge: LocalizedText;
      ctaLabel: LocalizedText;
    }
  | {
      device: "laptop";
      variant: "worker-telemetry";
      windowUrl: string;
      appTitle: string;
      surfaceHex: string;
      statusTitle: LocalizedText;
      workers: ProjectMenuEntry[];
      containerBadge: string;
    }
  | {
      device: "laptop";
      variant: "clinic-rbac";
      windowUrl: string;
      appTitle: string;
      surfaceHex: string;
      roles: LocalizedText[];
      records: ProjectMenuEntry[];
      ctaLabel: LocalizedText;
    };

export type ProjectScreenSpec =
  | PhoneProjectScreenSpec
  | LaptopProjectScreenSpec;

export interface ProjectCaseStudy {
  year: string;
  role: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: Record<Locale, string[]>;
  techPills: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "all">;
  techStack: string;
  shortDescription: LocalizedText;
  impactBadge: LocalizedText;
  githubUrl?: string;
  screen: ProjectScreenSpec;
  caseStudy: ProjectCaseStudy;
}

export interface EngineeringVitalItem {
  id: string;
  metric: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export type SkillIconKey =
  | "flutter"
  | "dart"
  | "riverpod"
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwindcss"
  | "laravel"
  | "php"
  | "django"
  | "flask"
  | "python"
  | "celery"
  | "rabbitmq"
  | "docker"
  | "supabase"
  | "hive-sqlite"
  | "postgresql"
  | "mysql"
  | "redis"
  | "pytorch"
  | "langchain";

export type ArchTierId = "tampilan" | "logika" | "data";

export type ScenarioId = "offline" | "async" | "ai" | "geo";

export interface ArchitectureScenario {
  id: ScenarioId;
  shortLabel: LocalizedText;
  title: LocalizedText;
  stepsSummary: LocalizedText;
  chain: SkillIconKey[];
}

export interface SkillChipItem {
  id: SkillIconKey;
  name: string;
  brandHex: string;
  archRole: LocalizedText;
  usageProof: LocalizedText;
  codeFile: string;
  codeSnippet: string;
  companions: SkillIconKey[];
  activeTiers: ArchTierId[];
  usedInProjects: string[];
}

export interface SkillLayerItem {
  id: ArchTierId;
  tierCode: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  surfaceCssVar: string;
  skills: SkillChipItem[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: string;
  period: LocalizedText;
  badge: LocalizedText;
  bullets: Record<Locale, string[]>;
  tags: string[];
  impactNote: LocalizedText;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  location: string;
  period: LocalizedText;
  gpaBadge?: LocalizedText;
  focus: LocalizedText;
  tags?: string[];
  activities?: {
    title: string;
    organizer: string;
    year: string;
  }[];
}

export type CertFilterTrack = "featured" | "ai-llm" | "ml-data" | "all";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  track: "ai-llm" | "ml-data";
  isFeatured?: boolean;
  credentialType: LocalizedText;
  previewWebp: string;
  pdfUrl: string;
  verifyUrl: string;
  skillsCovered: string[];
}

export interface DeviceInfoRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface DeveloperProfile {
  fullName: string;
  shortMobileName: string;
  initials: string;
  location: string;
  availabilityBadge: LocalizedText;
  roleTitle: LocalizedText;
  heroHeadline: LocalizedText;
  heroDescription: LocalizedText;
  phoneDimensions: {
    widthDp: string;
    heightDp: string;
  };
  aboutPhilosophy: LocalizedText;
  aboutBioDetail: LocalizedText;
  easterEggHint: LocalizedText;
  defaultSkillHint: LocalizedText;
  buildNumber: string;
  phoneDisplay: string;
  whatsappUrl: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  cvPdfPath: string;
  deviceSpecs: DeviceInfoRow[];
}
