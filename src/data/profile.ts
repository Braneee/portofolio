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
    id: "Mobile, Backend & Full-Stack Developer",
    en: "Mobile, Backend & Full-Stack Developer",
  },
  heroHeadline: {
    id: "Aplikasi yang terasa ringan di jempol, tangguh di balik layar.",
    en: "Apps that feel effortless on the thumb, resilient under the hood.",
  },
  heroDescription: {
    id: "Gibran Rais Hilmy Iskandar — pengembang Mobile (Flutter & Android Java), Backend, dan Web asal Brebes. Berpengalaman membangun ekosistem aplikasi mobile produksi, biometrik liveness, serta sistem microservices dan AI.",
    en: "Gibran Rais Hilmy Iskandar — Mobile (Flutter & Android Java), Backend, and Web developer from Brebes, Indonesia. Experienced in shipping production mobile ecosystems, anti-spoofing biometrics, and scalable microservices.",
  },
  phoneDimensions: {
    widthDp: "360 dp",
    heightDp: "800 dp",
  },
  aboutPhilosophy: {
    id: "Saya merancang aplikasi mobile yang tetap responsif dan andal, bahkan di perangkat kelas menengah maupun area minim sinyal.",
    en: "I engineer mobile apps that stay responsive and reliable, even on mid-range devices and low-connectivity field areas.",
  },
  aboutBioDetail: {
    id: "Berasal dari Brebes dan saat ini menempuh S1 Teknik Informatika semester 7 di Universitas Dian Nuswantoro (IPK 3,71/4,00 — Dean's List), dengan dua pengalaman magang industri membangun ekosistem aplikasi mobile multi-peran (Flutter & Android Java), biometrik liveness, aplikasi kesehatan, serta arsitektur backend berkinerja tinggi.",
    en: "Originally from Brebes and currently a 7th-semester Informatics Engineering undergraduate at Dian Nuswantoro University (GPA 3.71/4.00 — Dean's List), backed by two software engineering internships shipping multi-app Flutter & Android Java ecosystems, anti-spoofing biometrics, healthcare platforms, and high-throughput backends.",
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
        id: "Flutter & Android (Java), Backend API (Laravel/Django), & Web",
        en: "Flutter & Android (Java), Backend APIs (Laravel/Django), & Web",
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
    metric: "7 Sistem",
    label: {
      id: "Mobile, Backend & AI",
      en: "Mobile, Backend & AI",
    },
    detail: {
      id: "Mencakup ekosistem Flutter & Java produksi, antrean Celery/RabbitMQ, dan biometrik wajah.",
      en: "Spanning production Flutter & Java mobile ecosystems, Celery/RabbitMQ queues, and biometrics.",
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
