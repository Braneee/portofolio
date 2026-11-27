import type { SkillLayerItem } from "@/types/portfolio";

export const skillArchitectureLayers: SkillLayerItem[] = [
  {
    id: "tampilan",
    tierCode: "LAYER 01",
    title: { id: "Mobile & UI Layer", en: "Mobile & UI Layer" },
    subtitle: {
      id: "Presentasi lintas perangkat, manajemen state & interaksi",
      en: "Cross-device presentation, reactive state & interaction",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "flutter",
        name: "Flutter",
        brandHex: "#29B6F6",
        archRole: {
          id: "SDK Antarmuka Lintas Platform",
          en: "Cross-Platform Mobile UI SDK",
        },
        usageProof: {
          id: "Mesin utama STPI Mobile (magang Decodes Media) dan WarungKu POS dengan rendering 60fps konsisten di perangkat kelas menengah.",
          en: "Core UI engine for STPI Mobile (Decodes Media internship) and WarungKu POS with smooth rendering on mid-range hardware.",
        },
        companions: ["dart", "riverpod", "hive-sqlite", "supabase"],
        activeTiers: ["tampilan", "data"],
        usedInProjects: ["STPI Mobile", "WarungKu POS"],
      },
      {
        id: "dart",
        name: "Dart",
        brandHex: "#00B4AB",
        archRole: {
          id: "Bahasa Klien Bertipe Ketat",
          en: "Sound Null-Safe Client Language",
        },
        usageProof: {
          id: "Menulis logika asinkron antrean sinkronisasi luring, model domain, dan pemindai kamera bebas pemblokiran UI.",
          en: "Powers non-blocking async offline sync queues, domain models, and camera barcode pipelines.",
        },
        companions: ["flutter", "riverpod", "hive-sqlite"],
        activeTiers: ["tampilan", "data"],
        usedInProjects: ["STPI Mobile", "WarungKu POS"],
      },
      {
        id: "riverpod",
        name: "Riverpod & MVVM",
        brandHex: "#6366F1",
        archRole: {
          id: "State Reaktif & Clean Architecture",
          en: "Reactive State & Clean Architecture",
        },
        usageProof: {
          id: "Memisahkan lapisan Presentation, Domain, dan Data secara tegas agar aliran state prediktif dan mudah diuji.",
          en: "Enforces strict Presentation, Domain, and Data boundaries with predictable, testable state flows.",
        },
        companions: ["flutter", "dart", "hive-sqlite", "supabase"],
        activeTiers: ["tampilan", "data"],
        usedInProjects: ["STPI Mobile", "WarungKu POS"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        brandHex: "var(--ink)",
        archRole: {
          id: "Framework Web App Router",
          en: "React App Router Framework",
        },
        usageProof: {
          id: "Membangun aplikasi web produksi cepat dengan Server Components dan optimasi statis termasuk portofolio ini.",
          en: "Builds fast, SEO-optimized web applications using Server Components and static pre-rendering.",
        },
        companions: ["react", "typescript", "tailwindcss"],
        activeTiers: ["tampilan"],
        usedInProjects: ["Web Portfolio"],
      },
      {
        id: "react",
        name: "React",
        brandHex: "#06B6D4",
        archRole: {
          id: "Pustaka Antarmuka Deklaratif",
          en: "Declarative Component Library",
        },
        usageProof: {
          id: "Merancang komponen interaktif terisolasi dan simulasi perangkat real-time tanpa re-render berlebihan.",
          en: "Architects isolated interactive islands and real-time device simulations with minimal re-renders.",
        },
        companions: ["nextjs", "typescript", "tailwindcss"],
        activeTiers: ["tampilan"],
        usedInProjects: ["Web Portfolio"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        brandHex: "#3178C6",
        archRole: {
          id: "Kontrak Tipe Data Statis",
          en: "Compile-Time Type Contracts",
        },
        usageProof: {
          id: "Menjamin konsistensi skema data dari lapisan repositori hingga komponen UI sebelum aplikasi dijalankan.",
          en: "Guarantees end-to-end schema safety from data repositories straight to UI components.",
        },
        companions: ["nextjs", "react", "tailwindcss"],
        activeTiers: ["tampilan"],
        usedInProjects: ["Web Portfolio"],
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        brandHex: "#14B8A6",
        archRole: {
          id: "Sistem Token Desain Responsif",
          en: "Design-Token Utility System",
        },
        usageProof: {
          id: "Menyusun antarmuka klinis yang bersih di Poliklinik Portal dan tata letak mobile-first berbasis CSS variables.",
          en: "Drives clean clinical dashboards in Poliklinik Portal and token-based mobile-first web layouts.",
        },
        companions: ["laravel", "nextjs", "react"],
        activeTiers: ["tampilan", "logika"],
        usedInProjects: ["Poliklinik Portal", "Web Portfolio"],
      },
    ],
  },
  {
    id: "logika",
    tierCode: "LAYER 02",
    title: { id: "Backend & Services", en: "Backend & Services" },
    subtitle: {
      id: "Orkestrasi REST API, microservices, antrean worker & kontainer",
      en: "REST APIs, microservices, async worker queues & containers",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "laravel",
        name: "Laravel 11",
        brandHex: "#FF2D20",
        archRole: {
          id: "Arsitektur Web & API Inti",
          en: "Core Web & REST API Framework",
        },
        usageProof: {
          id: "Menggerakkan CaterNear (Midtrans Snap + FilamentPHP 3), Poliklinik Portal (middleware RBAC), dan portal Presensi Online.",
          en: "Powers CaterNear (Midtrans Snap + FilamentPHP 3), Poliklinik Portal (RBAC), and Online Presence portal.",
        },
        companions: ["php", "mysql", "flask", "tailwindcss"],
        activeTiers: ["tampilan", "logika", "data"],
        usedInProjects: ["CaterNear", "Poliklinik Portal", "Presensi Online AI"],
      },
      {
        id: "php",
        name: "PHP",
        brandHex: "#8B8FDB",
        archRole: {
          id: "Pemrosesan Transaksi Backend",
          en: "Transactional Server Runtime",
        },
        usageProof: {
          id: "Menangani logika bisnis transaksi pembayaran katering, rekam medis pasien, dan pelaporan data terstruktur.",
          en: "Executes payment webhook reconciliation, medical record access rules, and structured reporting.",
        },
        companions: ["laravel", "mysql"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["CaterNear", "Poliklinik Portal"],
      },
      {
        id: "django",
        name: "Django REST",
        brandHex: "#10B981",
        archRole: {
          id: "Backend API Trafik Tinggi",
          en: "High-Concurrency API Engine",
        },
        usageProof: {
          id: "Fondasi LMS Backend API dalam kontainer Docker untuk melayani trafik portal pembelajaran skala besar.",
          en: "Backbone of the containerized LMS Backend API built for high-traffic academic course portals.",
        },
        companions: ["python", "celery", "rabbitmq", "postgresql", "redis", "docker"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["LMS Backend API"],
      },
      {
        id: "flask",
        name: "Flask",
        brandHex: "#38BDF8",
        archRole: {
          id: "Microservice Inferensi AI",
          en: "AI Inference Microservice",
        },
        usageProof: {
          id: "Layanan Python terpisah yang mengekstrak vektor wajah DeepFace ArcFace dan mengembalikan skor ke Laravel 11.",
          en: "Dedicated Python microservice running DeepFace ArcFace face verification isolated from Laravel web workers.",
        },
        companions: ["python", "laravel", "pytorch", "mysql"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["Presensi Online AI"],
      },
      {
        id: "python",
        name: "Python",
        brandHex: "#EAB308",
        archRole: {
          id: "Bahasa Sistem Backend & AI",
          en: "Backend & Machine Learning Core",
        },
        usageProof: {
          id: "Menjembatani layanan API asinkron (Django/Celery) sekaligus pipeline visi komputer dan agen LLM.",
          en: "Unifies asynchronous backend workers (Django/Celery) with computer vision and LLM pipelines.",
        },
        companions: ["django", "flask", "celery", "pytorch", "langchain"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["LMS Backend API", "Presensi Online AI"],
      },
      {
        id: "celery",
        name: "Celery",
        brandHex: "#22C55E",
        archRole: {
          id: "Worker Tugas Terdistribusi",
          en: "Distributed Background Worker",
        },
        usageProof: {
          id: "Mengeksekusi pembuatan ribuan sertifikat PDF dan pengiriman email otomatis di latar belakang tanpa menahan HTTP request.",
          en: "Offloads heavy PDF certificate rendering and automated email dispatch out of the main HTTP cycle.",
        },
        companions: ["django", "rabbitmq", "redis", "docker"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["LMS Backend API"],
      },
      {
        id: "rabbitmq",
        name: "RabbitMQ",
        brandHex: "#FF6600",
        archRole: {
          id: "Message Broker Asinkron",
          en: "Asynchronous Message Broker",
        },
        usageProof: {
          id: "Mengatur antrean pesan antara layanan Django REST dan worker Celery dengan jaminan pengiriman tugas.",
          en: "Routes durable task queues between Django REST producers and Celery worker pools.",
        },
        companions: ["django", "celery", "docker"],
        activeTiers: ["logika"],
        usedInProjects: ["LMS Backend API"],
      },
      {
        id: "docker",
        name: "Docker",
        brandHex: "#2496ED",
        archRole: {
          id: "Orkestrasi Multi-Kontainer",
          en: "Containerized Service Topology",
        },
        usageProof: {
          id: "Mengemas API Django, Celery, RabbitMQ, Redis, PostgreSQL, dan MongoDB dalam satu jaringan Docker Compose.",
          en: "Orchestrates API, Celery workers, RabbitMQ, Redis, PostgreSQL, and MongoDB via Docker Compose.",
        },
        companions: ["django", "celery", "rabbitmq", "postgresql", "redis"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["LMS Backend API"],
      },
    ],
  },
  {
    id: "data",
    tierCode: "LAYER 03",
    title: { id: "Data, Cloud & AI", en: "Data, Cloud & AI" },
    subtitle: {
      id: "Persistensi offline-first, basis data relasional/NoSQL & deep learning",
      en: "Offline-first persistence, SQL/NoSQL stores & deep learning",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "supabase",
        name: "Supabase",
        brandHex: "#10B981",
        archRole: {
          id: "Sinkronisasi Cloud & Auth",
          en: "Cloud Sync & Postgres BaaS",
        },
        usageProof: {
          id: "Tujuan rekonsiliasi otomatis antrean data pasien STPI Mobile saat perangkat lapangan kembali mendapat sinyal.",
          en: "Cloud synchronization target reconciling offline field records in STPI Mobile and WarungKu POS.",
        },
        companions: ["flutter", "riverpod", "hive-sqlite", "postgresql"],
        activeTiers: ["tampilan", "data"],
        usedInProjects: ["STPI Mobile", "WarungKu POS"],
      },
      {
        id: "hive-sqlite",
        name: "SQLite & Hive DB",
        brandHex: "#0EA5E9",
        archRole: {
          id: "Penyimpanan Lokal Offline-First",
          en: "Offline-First Device Storage",
        },
        usageProof: {
          id: "Menyimpan rekaman skrining TB tanpa sinyal di STPI Mobile (Hive) dan katalog produk instan di WarungKu POS (sqflite).",
          en: "Persists zero-signal TB screenings in STPI Mobile (Hive) and instant POS product caches (sqflite).",
        },
        companions: ["flutter", "dart", "riverpod", "supabase"],
        activeTiers: ["tampilan", "data"],
        usedInProjects: ["STPI Mobile", "WarungKu POS"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        brandHex: "#3B82F6",
        archRole: {
          id: "Basis Data Relasional ACID",
          en: "Primary ACID Relational DB",
        },
        usageProof: {
          id: "Menjaga integritas data relasional pasien kesehatan di Supabase dan transaksi akademik di LMS Backend.",
          en: "Maintains strict relational integrity across healthcare screenings and high-traffic LMS data.",
        },
        companions: ["supabase", "django", "docker"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["STPI Mobile", "LMS Backend API"],
      },
      {
        id: "mysql",
        name: "MySQL",
        brandHex: "#F59E0B",
        archRole: {
          id: "Penyimpanan SQL Transaksional",
          en: "Transactional SQL Engine",
        },
        usageProof: {
          id: "Menyimpan pesanan katering Midtrans, rekam medis ber-RBAC di Poliklinik, dan riwayat presensi wajah.",
          en: "Backs catering orders, RBAC-protected medical records, and biometric attendance logs.",
        },
        companions: ["laravel", "php", "flask"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["CaterNear", "Poliklinik Portal", "Presensi Online AI"],
      },
      {
        id: "redis",
        name: "Redis & MongoDB",
        brandHex: "#EF4444",
        archRole: {
          id: "Cache Memori & Dokumen NoSQL",
          en: "In-Memory Cache & NoSQL Store",
        },
        usageProof: {
          id: "Mempercepat respons endpoint dan penyimpanan hasil status task asinkron Celery pada LMS Backend.",
          en: "Accelerates high-read API endpoints and stores flexible async Celery worker states in LMS Backend.",
        },
        companions: ["django", "celery", "docker"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["LMS Backend API"],
      },
      {
        id: "pytorch",
        name: "PyTorch & ArcFace",
        brandHex: "#EE4C2C",
        archRole: {
          id: "Deep Learning & Biometrik",
          en: "Deep Learning & Face Embeddings",
        },
        usageProof: {
          id: "Mengekstrak embedding wajah 512-dimensi dengan Cosine Similarity di Presensi AI & proyek sertifikasi IBM.",
          en: "Computes facial embeddings with Cosine Similarity in Presence AI and neural models in IBM AI Engineering.",
        },
        companions: ["python", "flask", "langchain"],
        activeTiers: ["logika", "data"],
        usedInProjects: ["Presensi Online AI", "IBM AI Engineering"],
      },
      {
        id: "langchain",
        name: "LangChain & RAG",
        brandHex: "#14B8A6",
        archRole: {
          id: "Orkestrasi Agen AI & LLM",
          en: "RAG Pipelines & AI Agents",
        },
        usageProof: {
          id: "Membangun agen otomatis berbasis Retrieval-Augmented Generation (RAG) pada sertifikasi profesional IBM (2026).",
          en: "Builds Retrieval-Augmented Generation (RAG) pipelines and LLM agents (IBM AI Engineering 2026).",
        },
        companions: ["python", "pytorch"],
        activeTiers: ["data"],
        usedInProjects: ["IBM AI Engineering"],
      },
    ],
  },
];
