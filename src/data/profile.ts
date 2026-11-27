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
    id: "Gibran Rais Hilmy Iskandar — pengembang Mobile (Flutter), Backend, dan Web asal Brebes. Berpengalaman membangun aplikasi offline-first berarsitektur Clean MVVM serta sistem microservices dan AI.",
    en: "Gibran Rais Hilmy Iskandar — Mobile (Flutter), Backend, and Web developer from Brebes, Indonesia. Experienced in crafting offline-first Clean MVVM mobile apps, scalable microservices, and applied AI systems.",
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
    id: "Berasal dari Brebes dan saat ini menempuh S1 Teknik Informatika semester 6 di Universitas Dian Nuswantoro (IPK 3,68/4,00 — Dean's List), dengan pengalaman magang industri membangun aplikasi kesehatan produksi serta sistem backend berkinerja tinggi.",
    en: "Originally from Brebes and currently a 6th-semester Informatics Engineering undergraduate at Dian Nuswantoro University (GPA 3.68/4.00 — Dean's List), with industry internship experience shipping production healthcare mobile apps and high-throughput backend systems.",
  },
  easterEggHint: {
    id: "Seperti di pengaturan Android: coba ketuk Nomor build 7 kali untuk membuka Opsi pengembang.",
    en: "Just like Android Settings: tap Build number 7 times to unlock Developer options.",
  },
  defaultSkillHint: {
    id: "Ketuk salah satu teknologi untuk melihat bagaimana saya memakainya di proyek nyata.",
    en: "Tap any technology chip to see how I used it in real-world projects.",
  },
  buildNumber: "UDINUS.2026.06-R3",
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
        id: "Flutter Mobile, Backend API (Laravel/Django), & Web",
        en: "Flutter Mobile, Backend APIs (Laravel/Django), & Web",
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
        id: "Teknik Informatika UDINUS · IPK 3,68 / 4,00 (Dean's List)",
        en: "Informatics Eng. UDINUS · GPA 3.68 / 4.00 (Dean's List)",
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
      id: "WarungKu POS · Scanner",
      en: "WarungKu POS · Scanner",
    },
    headline: { id: "< 0,4 dtk", en: "< 0.4 sec" },
    subline: {
      id: "Pindai Barcode → Keranjang",
      en: "Barcode Scan → Cart",
    },
    backgroundHex: "#EFE9DA",
  },
  {
    kind: "streak",
    appTitle: {
      id: "Presensi AI · ArcFace",
      en: "Presence AI · ArcFace",
    },
    headline: { id: "Cosine Match", en: "Cosine Match" },
    subline: {
      id: "Laravel 11 + Flask Engine",
      en: "Laravel 11 + Flask Engine",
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
      id: "Antrean lokal Hive DB & sqflite otomatis tersinkron ke Supabase saat koneksi kembali.",
      en: "Local Hive DB & sqflite queues sync automatically to Supabase once signal recovers.",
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
      id: "Pemisahan tegas Presentation, Domain, dan Data memakai Riverpod & kontrol akses RBAC.",
      en: "Strict Presentation, Domain, and Data separation powered by Riverpod & RBAC.",
    },
  },
  {
    id: "shipped-systems",
    metric: "6 Sistem",
    label: {
      id: "Mobile, Backend & AI",
      en: "Mobile, Backend & AI",
    },
    detail: {
      id: "Mencakup aplikasi Flutter produksi, marketplace lokasi, antrean Celery/RabbitMQ, dan visi komputer.",
      en: "Spanning production Flutter apps, geo-marketplaces, Celery/RabbitMQ queues, and computer vision.",
    },
  },
  {
    id: "academic-ai",
    metric: "IPK 3,68",
    label: {
      id: "Dean's List & 3 Sertifikasi IBM",
      en: "Dean's List & 3 IBM Certs",
    },
    detail: {
      id: "Konsistensi akademik disertai sertifikasi profesional AI Engineering & Machine Learning dari IBM.",
      en: "Consistent academic honors backed by IBM AI Engineering & Machine Learning certifications.",
    },
  },
];
