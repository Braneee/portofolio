import type { SkillLayerItem } from "@/types/portfolio";

export const skillArchitectureLayers: SkillLayerItem[] = [
  {
    id: "tampilan",
    title: { id: "Mobile & Tampilan", en: "Mobile & UI Layer" },
    subtitle: {
      id: "Antarmuka responsif yang disentuh pengguna",
      en: "Responsive interfaces touched by users",
    },
    surfaceCssVar: "var(--l1)",
    skills: [
      {
        name: "Flutter SDK & Dart",
        usageProof: {
          id: "Fondasi utama STPI Mobile (magang Decodes Media) dan WarungKu POS dengan performa mulus lintas perangkat.",
          en: "Core foundation of STPI Mobile (Decodes Media internship) and WarungKu POS with smooth cross-device performance.",
        },
      },
      {
        name: "Riverpod & Clean MVVM",
        usageProof: {
          id: "Mengelola state reaktif dan pemisahan arsitektur modular pada aplikasi kesehatan STPI Mobile.",
          en: "Powers reactive state management and modular Clean Architecture separation in STPI Mobile.",
        },
      },
      {
        name: "React & Next.js",
        usageProof: {
          id: "Membangun antarmuka web modern berkinerja tinggi termasuk website portofolio interaktif ini.",
          en: "Used to build fast, SEO-ready modern web interfaces including this interactive portfolio.",
        },
      },
      {
        name: "TypeScript & JavaScript",
        usageProof: {
          id: "Menjaga keamanan tipe data di aplikasi frontend modern agar bebas bug saat kompilasi.",
          en: "Enforces strict compile-time type safety across modern frontend applications.",
        },
      },
      {
        name: "TailwindCSS",
        usageProof: {
          id: "Merancang sistem desain responsif dan konsisten di Poliklinik Portal serta aplikasi web.",
          en: "Crafts responsive, token-driven UI layouts in Poliklinik Portal and web applications.",
        },
      },
    ],
  },
  {
    id: "logika",
    title: { id: "Backend & Logika", en: "Backend & Services" },
    subtitle: {
      id: "Arsitektur API, antrean asinkron & keamanan",
      en: "API architecture, async workers & security",
    },
    surfaceCssVar: "var(--l2)",
    skills: [
      {
        name: "Laravel 11 & PHP",
        usageProof: {
          id: "Menggerakkan backend CaterNear (Midtrans + FilamentPHP 3), Poliklinik Portal (RBAC), dan Presensi Online.",
          en: "Powers CaterNear (Midtrans + FilamentPHP 3), Poliklinik Portal (RBAC), and Online Presence systems.",
        },
      },
      {
        name: "Django & Flask (Python)",
        usageProof: {
          id: "Membangun REST API berkapasitas tinggi di LMS Backend dan mesin microservice AI di Presensi Online.",
          en: "Drives high-throughput REST APIs in LMS Backend and the AI inference microservice in Online Presence.",
        },
      },
      {
        name: "Celery & RabbitMQ",
        usageProof: {
          id: "Memproses pembuatan sertifikat PDF dan pengiriman email massal secara asinkron di LMS Backend.",
          en: "Handles asynchronous PDF certificate generation and automated email queues in LMS Backend.",
        },
      },
      {
        name: "Docker & Git",
        usageProof: {
          id: "Mengemas multi-layanan API, worker, dan database ke dalam kontainer Docker Compose yang siap rilis.",
          en: "Containerizes multi-service APIs, workers, and databases reproducibly via Docker Compose.",
        },
      },
    ],
  },
  {
    id: "data",
    title: { id: "Data, Cloud & AI", en: "Data, Cloud & AI" },
    subtitle: {
      id: "Penyimpanan offline-first, database & kecerdasan buatan",
      en: "Offline-first storage, databases & applied AI",
    },
    surfaceCssVar: "var(--l3)",
    skills: [
      {
        name: "Hive DB & SQLite (sqflite)",
        usageProof: {
          id: "Menyimpan data pasien STPI Mobile tanpa internet dan caching katalog kasir instan di WarungKu POS.",
          en: "Enables offline patient records in STPI Mobile and instant local product caching in WarungKu POS.",
        },
      },
      {
        name: "Supabase & PostgreSQL",
        usageProof: {
          id: "Backend sinkronisasi cloud otomatis untuk STPI Mobile dan penyimpanan relasional utama LMS Backend.",
          en: "Cloud sync backend for STPI Mobile and primary relational datastore in LMS Backend.",
        },
      },
      {
        name: "MySQL, Redis & MongoDB",
        usageProof: {
          id: "Menangani transaksi relasional di aplikasi Laravel serta caching berkecepatan tinggi di arsitektur LMS.",
          en: "Supports relational transactions across Laravel apps and low-latency caching in LMS Backend.",
        },
      },
      {
        name: "DeepFace ArcFace & Computer Vision",
        usageProof: {
          id: "Verifikasi wajah mahasiswa real-time memakai Cosine Similarity pada sistem Presensi Online.",
          en: "Real-time webcam student verification using Cosine Similarity in the Online Presence platform.",
        },
      },
      {
        name: "RAG, LangChain & Deep Learning",
        usageProof: {
          id: "Tersertifikasi IBM AI Engineering (2026): membangun agen RAG, fine-tuning LLM, serta model PyTorch & TensorFlow.",
          en: "IBM AI Engineering certified (2026): building RAG agents, LLM fine-tuning, and PyTorch/TensorFlow models.",
        },
      },
    ],
  },
];
