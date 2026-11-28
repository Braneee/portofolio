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
    deviceCaptionPhone: string;
    deviceCaptionLaptop: string;
    caseStudyProblem: string;
    caseStudyArchitecture: string;
    caseStudyHighlights: string;
    closeModal: string;
    skillsHeading: string;
    skillsSub: string;
    scenarioBarLabel: string;
    scenarioHint: string;
    tabArchitecture: string;
    tabCodePattern: string;
    copySnippet: string;
    snippetCopied: string;
    archFlowLabel: string;
    connectedStackLabel: string;
    usedInLabel: string;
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
    certFilterAll: (count: number) => string;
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
    filterAll: "Semua (6)",
    filterMobile: "Mobile (Flutter)",
    filterBackend: "Backend & Web",
    filterAi: "AI & Microservices",
    openCaseStudy: "Konteks & Studi Kasus",
    viewGithub: "Kode Sumber GitHub",
    prevProjectAria: "Proyek sebelumnya",
    nextProjectAria: "Proyek berikutnya",
    deviceCaptionPhone: "Samsung Galaxy A73 5G · Pratinjau Aplikasi Mobile",
    deviceCaptionLaptop: "Lenovo LOQ 15 · Klik tombol power untuk mode Fn+Q",
    caseStudyProblem: "Tantangan & Konteks",
    caseStudyArchitecture: "Arsitektur Sistem",
    caseStudyHighlights: "Kontribusi Teknis Utama",
    closeModal: "Tutup detail proyek",
    skillsHeading: "Keahlian & Arsitektur",
    skillsSub:
      "Pilih skenario sistem di bawah atau klik node teknologi mana pun untuk melihat jalur kabel data, relasi layanan, dan pola kodenya.",
    scenarioBarLabel: "Skenario Sistem:",
    scenarioHint: "Klik skenario atau chip mana pun",
    tabArchitecture: "Arsitektur",
    tabCodePattern: "Pola Kode",
    copySnippet: "Salin",
    snippetCopied: "Tersalin",
    archFlowLabel: "Jalur Arsitektur Aktif",
    connectedStackLabel: "Terhubung langsung dengan",
    usedInLabel: "Diterapkan pada",
    careerHeading: "Karier, Pendidikan & Sertifikasi",
    careerSub:
      "Jejak magang industri, rekam akademik, serta arsip sertifikat resmi IBM & Coursera yang dapat diperiksa langsung.",
    experienceSubheading: "Pengalaman Industri",
    educationSubheading: "Pendidikan Formal",
    seminarsLabel: "Seminar Nasional & Organisasi",
    certificationsSubheading: "Arsip Sertifikat & Kredensial Resmi",
    certVaultSub:
      "Pilih sertifikat di daftar kiri untuk melihat pratinjau dokumen aslinya atau klik gambar untuk memperbesar.",
    certFilterFeatured: "Utama (4)",
    certFilterAi: "AI & Deep Learning",
    certFilterMl: "Machine Learning",
    certFilterAll: (count) => `Semua (${count})`,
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
    filterAll: "All (6)",
    filterMobile: "Mobile (Flutter)",
    filterBackend: "Backend & Web",
    filterAi: "AI & Microservices",
    openCaseStudy: "Context & Case Study",
    viewGithub: "Source on GitHub",
    prevProjectAria: "Previous project",
    nextProjectAria: "Next project",
    deviceCaptionPhone: "Samsung Galaxy A73 5G · Mobile App Preview",
    deviceCaptionLaptop: "Lenovo LOQ 15 · Click power button for Fn+Q mode",
    caseStudyProblem: "Problem & Context",
    caseStudyArchitecture: "System Architecture",
    caseStudyHighlights: "Key Engineering Contributions",
    closeModal: "Close project details",
    skillsHeading: "Skills & Architecture",
    skillsSub:
      "Pick a live system scenario below or click any technology node to inspect its data wiring, connected services, and code pattern.",
    scenarioBarLabel: "System Scenarios:",
    scenarioHint: "Click any scenario or node",
    tabArchitecture: "Architecture",
    tabCodePattern: "Code Pattern",
    copySnippet: "Copy",
    snippetCopied: "Copied",
    archFlowLabel: "Active Architecture Path",
    connectedStackLabel: "Directly wired with",
    usedInLabel: "Deployed in",
    careerHeading: "Career, Education & Certifications",
    careerSub:
      "Industry internship milestones, academic honors, and verifiable IBM & Coursera credentials with live document previews.",
    experienceSubheading: "Industry Experience",
    educationSubheading: "Formal Education",
    seminarsLabel: "National Seminars & Activities",
    certificationsSubheading: "Official Certificate Vault",
    certVaultSub:
      "Select any credential on the left to inspect its live certificate preview, or click the document to zoom.",
    certFilterFeatured: "Featured (4)",
    certFilterAi: "AI & Deep Learning",
    certFilterMl: "Machine Learning",
    certFilterAll: (count) => `All (${count})`,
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
