import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ImpactHighlightItem,
} from "@/types/portfolio";

export const careerExperiences: ExperienceItem[] = [
  {
    id: "decodes-media",
    role: {
      id: "Mobile & Web Developer Intern",
      en: "Mobile & Web Developer Intern",
    },
    company: "Decodes Media",
    location: "Semarang, Indonesia",
    period: {
      id: "Feb 2026 – Mei 2026",
      en: "Feb 2026 – May 2026",
    },
    badge: {
      id: "Magang Industri · 3 Bulan",
      en: "3-Month Industry Internship",
    },
    bullets: {
      id: [
        "Mengembangkan STPI Mobile, aplikasi lintas platform berbasis Flutter untuk skrining aktif tuberkulosis dan pelacakan pasien di lapangan.",
        "Menerapkan Clean Architecture dan pola MVVM dengan state management Riverpod sehingga kode sangat modular dan mudah dipelihara.",
        "Membangun pipeline sinkronisasi offline-first memakai Hive DB dan Supabase agar input data di daerah terpencil minim sinyal berjalan tanpa hambatan.",
      ],
      en: [
        "Developed STPI Mobile, a cross-platform Flutter application for active tuberculosis screening and field patient tracking.",
        "Implemented Clean Architecture and MVVM patterns with Riverpod state management for a highly modular, maintainable codebase.",
        "Built an offline-first synchronization pipeline using Hive DB and Supabase, enabling seamless data entry in remote low-connectivity areas.",
      ],
    },
  },
];

export const academicEducation: EducationItem = {
  degree: {
    id: "Sarjana Komputer — S1 Teknik Informatika",
    en: "Bachelor of Computer Science (Technical Informatics)",
  },
  institution: "Universitas Dian Nuswantoro (UDINUS)",
  location: "Semarang, Indonesia",
  period: {
    id: "2023 – Sekarang (Semester 6)",
    en: "2023 – Present (6th Semester)",
  },
  gpaBadge: {
    id: "IPK 3,68 / 4,00 · Dean's List",
    en: "GPA 3.68 / 4.00 · Dean's List",
  },
  focus: {
    id: "Fokus Akademik: Pemrograman Berorientasi Objek (OOP), Struktur Data & Algoritma, Rekayasa Perangkat Lunak, Sistem Basis Data Relasional, serta Pengembangan Web & Mobile.",
    en: "Academic Focus: Object-Oriented Programming (OOP), Data Structures & Algorithms, Software Engineering, Relational Database Systems, and Web & Mobile Development.",
  },
};

export const certificationsList: CertificationItem[] = [
  {
    id: "ibm-ai-eng",
    title: "IBM AI Engineering Professional Certificate",
    issuer: "IBM · Coursera",
    year: "2026",
    kind: "certification",
    highlights: {
      id: [
        "Generative AI & LLMs: Pemodelan bahasa, arsitektur Transformer, dan Fine-Tuning LLM tingkat lanjut.",
        "AI Agents & Applications: Membangun agen otomatis dengan arsitektur RAG dan LangChain.",
        "Deep Learning & Neural Networks: Membangun jaringan saraf dalam memakai PyTorch, Keras, dan TensorFlow.",
      ],
      en: [
        "Generative AI & LLMs: Language modeling, Transformers, and advanced LLM fine-tuning.",
        "AI Agents & Applications: Building automated agents using RAG architecture and LangChain.",
        "Deep Learning & Neural Networks: Building deep networks using PyTorch, Keras, and TensorFlow.",
      ],
    },
  },
  {
    id: "ibm-ml-spec",
    title: "IBM Machine Learning Specialization",
    issuer: "IBM · Coursera",
    year: "2025",
    kind: "certification",
    highlights: {
      id: [
        "Supervised & Unsupervised Learning: Regresi, klasifikasi, klasterisasi, dan reduksi dimensi.",
        "Deep Learning & Reinforcement Learning: Fondasi jaringan dalam dan paradigma penguatan.",
      ],
      en: [
        "Supervised & Unsupervised Learning: Regression, classification, clustering, and dimensionality reduction.",
        "Deep Learning & Reinforcement Learning: Foundations of deep networks and reinforcement paradigms.",
      ],
    },
  },
  {
    id: "ibm-intro-ai",
    title: "Introduction to Artificial Intelligence (AI)",
    issuer: "IBM · Coursera",
    year: "2025",
    kind: "certification",
  },
  {
    id: "doscom-2025",
    title: "National Seminar: Web Security & Cloud",
    issuer: "DOSCOM Udinus",
    year: "2025",
    kind: "seminar",
  },
  {
    id: "doscom-2024",
    title: "National Seminar: Leveraging Cloud & Linux",
    issuer: "DOSCOM Udinus",
    year: "2024",
    kind: "seminar",
  },
];

export const engineeringImpactHighlights: ImpactHighlightItem[] = [
  {
    id: "impact-stpi",
    source: "STPI Mobile · Decodes Media",
    badge: { id: "Dampak Lapangan Kesehatan", en: "Healthcare Field Impact" },
    summary: {
      id: "Memastikan petugas lapangan tetap dapat mencatat skrining pasien TB secara luring penuh di wilayah susah sinyal tanpa risiko kehilangan rekaman medis.",
      en: "Enabled field officers to record TB patient screenings completely offline in low-signal zones with zero data loss upon reconnection.",
    },
  },
  {
    id: "impact-pos",
    source: "WarungKu POS · UMKM Retail",
    badge: { id: "Efisiensi Operasional Kasir", en: "Retail Checkout Speed" },
    summary: {
      id: "Menggantikan input kode barang manual menjadi pemindaian barcode kamera instan yang terhubung langsung ke cache SQLite lokal.",
      en: "Replaced manual SKU lookup with instant phone-camera barcode scanning backed by zero-latency local SQLite caching.",
    },
  },
  {
    id: "impact-async",
    source: "LMS Backend & Presensi AI",
    badge: { id: "Skalabilitas Sistem", en: "System Scalability" },
    summary: {
      id: "Memisahkan beban berat (inferensi wajah ArcFace & cetak ribuan sertifikat PDF) ke layanan terpisah sehingga portal utama tetap cepat.",
      en: "Isolated heavy workloads (ArcFace inference & bulk PDF rendering) into dedicated services and message queues so user-facing portals stay fast.",
    },
  },
];
