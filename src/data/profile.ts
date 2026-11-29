import type {
  DeveloperProfile,
  EngineeringVitalItem,
  HeroSlide,
} from "@/types/portfolio";

export const developerProfile: DeveloperProfile = {
  fullName: "Gibran Rais Hilmy Iskandar",
  shortMobileName: "Gibran",
  initials: "GR",
  location: "Brebes, Indonesia",
  availabilityBadge: {
    id: "Terbuka untuk Magang, Full-Time & Proyek Freelance",
    en: "Open for Internships, Full-Time & Freelance Projects",
  },
  roleTitle: {
    id: "Mobile & Web Developer",
    en: "Mobile & Web Developer",
  },
  heroHeadline: {
    id: "Aplikasi yang terasa ringan di jempol, tangguh di balik layar.",
    en: "Apps that feel effortless on the thumb, resilient under the hood.",
  },
  heroDescription: {
    id: "Gibran Rais Hilmy Iskandar — Mobile & Web Developer asal Brebes. Berfokus membangun aplikasi mobile lintas platform (Flutter) & Android native (Java) serta aplikasi web modern yang responsif, bersih, dan siap produksi.",
    en: "Gibran Rais Hilmy Iskandar — Mobile & Web Developer from Brebes, Indonesia. Focused on crafting responsive cross-platform Flutter & native Android (Java) mobile apps alongside clean, modern web applications.",
  },
  phoneDimensions: {
    widthDp: "360 dp",
    heightDp: "800 dp",
  },
  aboutPhilosophy: {
    id: "Saya merancang aplikasi mobile dan web yang tetap responsif, intuitif, dan andal di berbagai perangkat maupun kondisi jaringan.",
    en: "I craft mobile and web applications that stay responsive, intuitive, and reliable across devices and real-world network conditions.",
  },
  aboutBioDetail: {
    id: "Berasal dari Brebes dan saat ini menempuh S1 Teknik Informatika semester 7 di Universitas Dian Nuswantoro (IPK 3,71/4,00 — Dean's List), dengan dua pengalaman magang industri mengembangkan ekosistem aplikasi mobile Flutter multi-peran & kesehatan lapangan, proyek tim biometrik Android Java, serta portal web modern.",
    en: "Originally from Brebes and currently a 7th-semester Informatics Engineering undergraduate at Dian Nuswantoro University (GPA 3.71/4.00 — Dean's List), backed by two industry internships shipping multi-app Flutter mobile & healthcare ecosystems, alongside Android Java biometric apps and modern web portals.",
  },
  easterEggHint: {
    id: "Seperti di pengaturan Android: coba ketuk Nomor build 7 kali untuk membuka Opsi pengembang.",
    en: "Just like Android Settings: tap Build number 7 times to unlock Developer options.",
  },
  defaultSkillHint: {
    id: "Ketuk salah satu teknologi untuk melihat karakteristik dan kapabilitas teknisnya.",
    en: "Tap any technology chip to inspect its technical architecture and capabilities.",
  },
  buildNumber: "UDINUS.2026.07-R4",
  phoneDisplay: "+62 821-3529-2904",
  whatsappUrl: "https://wa.me/6282135292904",
  githubUrl: "https://github.com/Braneee",
  githubHandle: "github.com/Braneee",
  linkedinUrl: "https://www.linkedin.com/in/gibranrais/",
  cvPdfPath: "/cv/CV-Gibran-Rais-Hilmy-Iskandar.pdf",
  deviceSpecs: [
    {
      label: { id: "Nama perangkat", en: "Device name" },
      value: {
        id: "Gibran Rais Hilmy Iskandar",
        en: "Gibran Rais Hilmy Iskandar",
      },
    },
    {
      label: { id: "Fokus utama", en: "Primary focus" },
      value: {
        id: "Mobile App (Flutter & Android Java) & Web Development",
        en: "Mobile Apps (Flutter & Android Java) & Web Development",
      },
    },
    {
      label: { id: "Domisili & kerja", en: "Domicile & work mode" },
      value: {
        id: "Brebes, Indonesia · On-site / Hybrid / Remote",
        en: "Brebes, Indonesia · On-site / Hybrid / Remote",
      },
    },
    {
      label: { id: "Pendidikan & IPK", en: "Education & GPA" },
      value: {
        id: "Teknik Informatika UDINUS (Sem. 7) · IPK 3,71 / 4,00 (Dean's List)",
        en: "Informatics Eng. UDINUS (7th Sem) · GPA 3.71 / 4.00 (Dean's List)",
      },
    },
    {
      label: { id: "Status", en: "Status" },
      value: {
        id: "Terbuka untuk Magang, Full-Time & Proyek Freelance",
        en: "Open for Internships, Full-Time & Freelance Projects",
      },
    },
  ],
};

export const heroSlides: HeroSlide[] = [
  {
    kind: "bars",
    appTitle: {
      id: "STPI Mobile · Offline Sync",
      en: "STPI Mobile · Offline Sync",
    },
    headline: { id: "100% Sinkron", en: "100% Synced" },
    subline: {
      id: "Hive DB → Supabase Queue",
      en: "Hive DB → Supabase Queue",
    },
    backgroundHex: "#FFFFFF",
    barHeightsPercent: [48, 72, 60, 92, 78],
  },
  {
    kind: "route",
    appTitle: {
      id: "Talang Laundry · Driver App",
      en: "Talang Laundry · Driver App",
    },
    headline: { id: "Dual-App", en: "Dual-App" },
    subline: {
      id: "Riverpod · FCM · GPS Route",
      en: "Riverpod · FCM · GPS Route",
    },
    backgroundHex: "#EFE9DA",
  },
  {
    kind: "streak",
    appTitle: {
      id: "Absensio · Liveness AI",
      en: "Absensio · Liveness AI",
    },
    headline: { id: "Anti-Spoof", en: "Anti-Spoof" },
    subline: {
      id: "Android Java · CameraX",
      en: "Android Java · CameraX",
    },
    backgroundHex: "#E3E8F3",
  },
];

export const engineeringVitals: EngineeringVitalItem[] = [
  {
    id: "offline-first",
    metric: "Offline-First",
    label: {
      id: "Sinkronisasi Tanpa Putus",
      en: "Resilient Field Sync",
    },
    detail: {
      id: "Antrean lokal Hive DB otomatis tersinkron ke Supabase saat koneksi kembali.",
      en: "Local Hive DB queues sync automatically to Supabase once signal recovers.",
    },
  },
  {
    id: "clean-mvvm",
    metric: "Clean MVVM",
    label: {
      id: "Arsitektur Modular Teruji",
      en: "Modular Clean Architecture",
    },
    detail: {
      id: "Pemisahan tegas Presentation, Domain, dan Data memakai Riverpod, Provider & RBAC.",
      en: "Strict Presentation, Domain, and Data separation powered by Riverpod, Provider & RBAC.",
    },
  },
  {
    id: "shipped-systems",
    metric: "7 Aplikasi",
    label: {
      id: "Ekosistem Mobile & Web",
      en: "Mobile & Web Apps",
    },
    detail: {
      id: "Mencakup ekosistem aplikasi mobile Flutter & Android Java, portal web responsif, serta integrasi API.",
      en: "Spanning production Flutter & Android Java mobile apps, responsive web portals, and API integrations.",
    },
  },
  {
    id: "academic-ai",
    metric: "IPK 3,71",
    label: {
      id: "Semester 7 · Dean's List",
      en: "7th Sem · Dean's List",
    },
    detail: {
      id: "Konsistensi akademik disertai sertifikasi profesional AI Engineering & Machine Learning dari IBM.",
      en: "Consistent academic honors backed by IBM AI Engineering & Machine Learning certifications.",
    },
  },
];
