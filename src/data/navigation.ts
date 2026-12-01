import type {
  Locale,
  NavItem,
  ParallaxFrameConfig,
  SectionPaletteMap,
} from "@/types/portfolio";

export const navigationItems: NavItem[] = [
  { id: "home", label: { id: "Beranda", en: "Home" } },
  { id: "proyek", label: { id: "Proyek", en: "Projects" } },
  { id: "keahlian", label: { id: "Keahlian", en: "Skills" } },
  { id: "karier", label: { id: "Karier", en: "Career" } },
  { id: "tentang", label: { id: "Tentang", en: "About" } },
];

export const sectionAmbientPalettes: SectionPaletteMap = {
  dark: {
    home: "#12163A",
    proyek: "#161A42",
    keahlian: "#111F3B",
    karier: "#141D3E",
    tentang: "#171540",
  },
  light: {
    home: "#EEF0FA",
    proyek: "#F0EEF8",
    keahlian: "#E8EEF8",
    karier: "#EAEFF9",
    tentang: "#EEEDF8",
  },
};

export const parallaxWireframeSpecs: ParallaxFrameConfig[] = [
  { width: 170, xRatio: 0.1, yRatio: 0.18, rotationDeg: -8, velocity: 0.1 },
  { width: 240, xRatio: 0.62, yRatio: 0.5, rotationDeg: 6, velocity: 0.18 },
  { width: 130, xRatio: 0.82, yRatio: 0.08, rotationDeg: 12, velocity: 0.26 },
  { width: 200, xRatio: 0.3, yRatio: 0.9, rotationDeg: -14, velocity: 0.14 },
  { width: 110, xRatio: 0.9, yRatio: 0.72, rotationDeg: -5, velocity: 0.3 },
  { width: 150, xRatio: 0.04, yRatio: 0.55, rotationDeg: 9, velocity: 0.22 },
];

export const uiStrings: Record<
  Locale,
  {
    skipToContent: string;
    backToTopAria: string;
    switchToLight: string;
    switchToDark: string;
    switchLangAria: string;
    exploreProjects: string;
    downloadCv: string;
    heroPhoneAria: string;
    vitalsEyebrow: string;
    projectsHeading: string;
    projectsSub: string;
    filterAll: string;
    filterMobile: string;
    filterBackend: string;
    filterAi: string;
    openCaseStudy: string;
    viewGithub: string;
    prevProjectAria: string;
    nextProjectAria: string;
    caseStudyProblem: string;
    caseStudyArchitecture: string;
    caseStudyHighlights: string;
    closeModal: string;
    skillsHeading: string;
    skillsSub: string;
    tabOverview: string;
    tabCodePattern: string;
    techSummaryLabel: string;
    capabilitiesLabel: string;
    connectedStackLabel: string;
    copySnippet: string;
    snippetCopied: string;
    careerHeading: string;
    careerSub: string;
    experienceSubheading: string;
    educationSubheading: string;
    seminarsLabel: string;
    certificationsSubheading: string;
    certVaultSub: string;
    certFilterFeatured: string;
    certFilterAi: string;
    certFilterMl: string;
    certFilterSeminar: string;
    certFilterAll: (count: number) => string;
    previewSeminarCert: string;
    zoomCertificate: string;
    openOriginalPdf: string;
    verifyCoursera: string;
    prevCertAria: string;
    nextCertAria: string;
    aboutHeading: string;
    cvContactNote: string;
    chatWhatsapp: string;
    quickMessageTitle: string;
    senderNameLabel: string;
    senderNamePlaceholder: string;
    messageTopicLabel: string;
    topicOptions: string[];
    messageBodyLabel: string;
    messageBodyPlaceholder: string;
    sendViaWhatsapp: string;
    buildNumberLabel: string;
    devActiveBadge: string;
    devOptionsTitle: string;
    activeViewportLabel: string;
    layoutBoundsToggle: string;
    alreadyDevToast: string;
    unlockedDevToast: string;
    remainingTapsToast: (remaining: number) => string;
    footerBuiltNote: string;
  }
> = {
  id: {
    skipToContent: "Lewati ke konten utama",
    backToTopAria: "kembali ke atas",
    switchToLight: "Ganti ke mode terang",
    switchToDark: "Ganti ke mode gelap",
    switchLangAria: "Ganti bahasa ke Bahasa Inggris",
    exploreProjects: "Jelajahi proyek",
    downloadCv: "Unduh CV (PDF)",
    heroPhoneAria:
      "Pratinjau antarmuka aplikasi interaktif, ketuk untuk mengganti layar",
    vitalsEyebrow: "Standar Rekayasa Mobile & Sistem",
    projectsHeading: "Proyek Terpilih",
    projectsSub:
      "Ketuk proyek untuk menguji simulasi layarnya atau buka studi kasus arsitektur lengkapnya.",
    filterAll: "Semua (7)",
    filterMobile: "Mobile App",
    filterBackend: "Aplikasi Web",
    filterAi: "Sistem Pendukung",
    openCaseStudy: "Konteks & Studi Kasus",
    viewGithub: "Kode Sumber GitHub",
    prevProjectAria: "Proyek sebelumnya",
    nextProjectAria: "Proyek berikutnya",
    caseStudyProblem: "Tantangan & Konteks",
    caseStudyArchitecture: "Arsitektur Sistem",
    caseStudyHighlights: "Kontribusi Teknis Utama",
    closeModal: "Tutup detail proyek",
    skillsHeading: "Keahlian & Tech Stack",
    skillsSub:
      "Berfokus pada pengembangan aplikasi mobile dan antarmuka web modern. Ketuk teknologi untuk melihat catatan implementasi dan contoh kodenya.",
    tabOverview: "Spesifikasi",
    tabCodePattern: "Kode",
    techSummaryLabel: "Karakteristik Teknologi",
    capabilitiesLabel: "Kapabilitas Teknis yang Dikuasai",
    connectedStackLabel: "Ekosistem Pasangan",
    copySnippet: "Salin",
    snippetCopied: "Tersalin",
    careerHeading: "Karier, Pendidikan & Sertifikasi",
    careerSub:
      "Jejak magang industri, rekam akademik, serta arsip sertifikat resmi IBM, Coursera & Seminar Nasional yang dapat diperiksa langsung.",
    experienceSubheading: "Pengalaman Industri",
    educationSubheading: "Pendidikan Formal",
    seminarsLabel: "Seminar Nasional & Organisasi",
    certificationsSubheading: "Arsip Sertifikat & Kredensial Resmi",
    certVaultSub:
      "Pilih sertifikat di daftar kiri untuk melihat pratinjau dokumen aslinya atau klik gambar untuk memperbesar.",
    certFilterFeatured: "Utama (4)",
    certFilterAi: "AI & Deep Learning",
    certFilterMl: "Machine Learning",
    certFilterSeminar: "Seminar",
    certFilterAll: (count) => `Semua (${count})`,
    previewSeminarCert: "Pratinjau",
    zoomCertificate: "Perbesar sertifikat",
    openOriginalPdf: "PDF Asli",
    verifyCoursera: "Verifikasi Coursera",
    prevCertAria: "Sertifikat sebelumnya",
    nextCertAria: "Sertifikat berikutnya",
    aboutHeading: "Tentang & Kontak",
    cvContactNote: "Kontak email resmi tercantum di dalam berkas CV (PDF).",
    chatWhatsapp: "WhatsApp langsung",
    quickMessageTitle: "Kirim Pesan Cepat",
    senderNameLabel: "Nama Anda",
    senderNamePlaceholder: "Contoh: Budi dari Tim Rekrutmen",
    messageTopicLabel: "Keperluan",
    topicOptions: [
      "Tawaran Kerja / Magang",
      "Proyek Aplikasi Mobile / Web",
      "Kolaborasi Teknis",
    ],
    messageBodyLabel: "Pesan singkat",
    messageBodyPlaceholder:
      "Halo Gibran, kami tertarik mendiskusikan proyek / posisi developer...",
    sendViaWhatsapp: "Kirim via WhatsApp",
    buildNumberLabel: "Nomor build",
    devActiveBadge: "Dev aktif",
    devOptionsTitle: "Opsi pengembang",
    activeViewportLabel: "Ukuran layar aktif",
    layoutBoundsToggle: "Tampilkan batas tata letak",
    alreadyDevToast: "Kamu sudah jadi developer.",
    unlockedDevToast: "Kamu sekarang developer! Opsi pengembang terbuka.",
    remainingTapsToast: (n) =>
      `Tinggal ${n} ketukan lagi untuk jadi developer.`,
    footerBuiltNote: "Dirancang mobile-first · Brebes, Indonesia.",
  },
  en: {
    skipToContent: "Skip to main content",
    backToTopAria: "scroll back to top",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    switchLangAria: "Switch language to Indonesian",
    exploreProjects: "Explore projects",
    downloadCv: "Download CV (PDF)",
    heroPhoneAria:
      "Interactive mobile interface preview, tap to cycle screens",
    vitalsEyebrow: "Mobile & Systems Engineering Standards",
    projectsHeading: "Selected Projects",
    projectsSub:
      "Select any project to preview its live screen or inspect its full architectural case study.",
    filterAll: "All (7)",
    filterMobile: "Mobile Apps",
    filterBackend: "Web Apps",
    filterAi: "Supporting Systems",
    openCaseStudy: "Context & Case Study",
    viewGithub: "Source on GitHub",
    prevProjectAria: "Previous project",
    nextProjectAria: "Next project",
    caseStudyProblem: "Problem & Context",
    caseStudyArchitecture: "System Architecture",
    caseStudyHighlights: "Key Engineering Contributions",
    closeModal: "Close project details",
    skillsHeading: "Capabilities & Tech Stack",
    skillsSub:
      "Focused on mobile and modern web engineering. Select any technology to inspect practical implementation notes and code patterns.",
    tabOverview: "Overview",
    tabCodePattern: "Code",
    techSummaryLabel: "Technical Overview",
    capabilitiesLabel: "Core Mastered Capabilities",
    connectedStackLabel: "Ecosystem Pairings",
    copySnippet: "Copy",
    snippetCopied: "Copied",
    careerHeading: "Career, Education & Certifications",
    careerSub:
      "Industry internship milestones, academic honors, and verifiable IBM, Coursera & National Seminar credentials with live document previews.",
    experienceSubheading: "Industry Experience",
    educationSubheading: "Formal Education",
    seminarsLabel: "National Seminars & Activities",
    certificationsSubheading: "Official Certificate Vault",
    certVaultSub:
      "Select any credential on the left to inspect its live certificate preview, or click the document to zoom.",
    certFilterFeatured: "Featured (4)",
    certFilterAi: "AI & Deep Learning",
    certFilterMl: "Machine Learning",
    certFilterSeminar: "Seminars",
    certFilterAll: (count) => `All (${count})`,
    previewSeminarCert: "Preview",
    zoomCertificate: "Zoom certificate",
    openOriginalPdf: "Original PDF",
    verifyCoursera: "Verify on Coursera",
    prevCertAria: "Previous certificate",
    nextCertAria: "Next certificate",
    aboutHeading: "About & Contact",
    cvContactNote: "Official email contact is provided inside the CV (PDF).",
    chatWhatsapp: "Chat on WhatsApp",
    quickMessageTitle: "Quick Message Composer",
    senderNameLabel: "Your name",
    senderNamePlaceholder: "e.g., Alex from Engineering Hiring",
    messageTopicLabel: "Inquiry type",
    topicOptions: [
      "Full-Time / Internship Role",
      "Freelance Mobile / Web Project",
      "Technical Collaboration",
    ],
    messageBodyLabel: "Short message",
    messageBodyPlaceholder:
      "Hi Gibran, we would love to discuss a mobile/backend opportunity...",
    sendViaWhatsapp: "Send via WhatsApp",
    buildNumberLabel: "Build number",
    devActiveBadge: "Dev active",
    devOptionsTitle: "Developer options",
    activeViewportLabel: "Active viewport",
    layoutBoundsToggle: "Show layout bounds",
    alreadyDevToast: "You are already a developer.",
    unlockedDevToast: "You are now a developer! Developer options unlocked.",
    remainingTapsToast: (n) =>
      `${n} more ${n === 1 ? "tap" : "taps"} to become a developer.`,
    footerBuiltNote: "Engineered mobile-first · Brebes, Indonesia.",
  },
};
