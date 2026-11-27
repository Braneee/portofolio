import type { ProjectItem } from "@/types/portfolio";

export const portfolioProjects: ProjectItem[] = [
  {
    id: "stpi-mobile",
    name: "STPI Mobile",
    category: "mobile",
    techStack: "Flutter · Riverpod · Hive DB · Supabase · Geolocator",
    shortDescription: {
      id: "Aplikasi mobile produksi untuk skrining aktif tuberkulosis dan pelacakan pasien dengan sinkronisasi offline-first di wilayah minim sinyal.",
      en: "Production-grade mobile app for active tuberculosis screening and patient tracking with offline-first sync in low-connectivity regions.",
    },
    impactBadge: {
      id: "Produksi · Offline-First Sync",
      en: "Production · Offline-First Sync",
    },
    githubUrl: "https://github.com/Braneee/stpi-mobile",
    screen: {
      device: "phone",
      variant: "finance-ledger",
      appTitle: "STPI Mobile",
      balanceTitle: "Skrining Aktif",
      surfaceHex: "#D5E5DD",
      items: [
        {
          label: { id: "Antrean Lokal (Hive)", en: "Local Queue (Hive)" },
          value: "Tersinkron",
          dotColorHex: "#5BA386",
        },
        {
          label: { id: "Pelacakan GPS", en: "GPS Field Tag" },
          value: "Aktif",
          dotColorHex: "#4F5FD0",
        },
      ],
      ctaLabel: { id: "Input Data Pasien", en: "Record Screening" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Mobile Developer (Magang di Decodes Media)",
        en: "Mobile Developer (Intern at Decodes Media)",
      },
      problem: {
        id: "Petugas kesehatan lapangan membutuhkan aplikasi skrining tuberkulosis yang tetap bisa menyimpan data pasien dan titik koordinat secara utuh meskipun berada di daerah terpencil tanpa koneksi internet stabil.",
        en: "Field healthcare workers needed an active TB case-finding app capable of recording patient screenings and geolocation reliably in remote areas with unstable internet.",
      },
      architecture: {
        id: "Clean Architecture + pola MVVM menggunakan Riverpod untuk manajemen state reaktif, dipadukan penyimpanan lokal Hive DB dan antrean sinkronisasi latar belakang otomatis ke Supabase PostgreSQL.",
        en: "Clean Architecture + MVVM pattern with Riverpod state management, backed by local Hive DB persistence and an automated background sync pipeline to Supabase PostgreSQL.",
      },
      highlights: {
        id: [
          "Merancang arsitektur offline-first dengan antrean sinkronisasi otomatis begitu perangkat mendeteksi sinyal kembali.",
          "Memisahkan lapisan UI, Domain, dan Data secara modular sehingga mudah diuji dan dirawat tim.",
          "Mengintegrasikan Geolocator untuk pemetaan lokasi temuan kasus secara presisi di lapangan.",
        ],
        en: [
          "Engineered an offline-first background sync queue that reconciles local Hive records to Supabase seamlessly when connectivity returns.",
          "Structured modular Presentation, Domain, and Data layers using Clean Architecture and Riverpod.",
          "Integrated Geolocator for accurate field case-finding coordinate capture.",
        ],
      },
      techPills: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Hive DB",
        "Supabase",
        "PostgreSQL",
        "Geolocator",
      ],
    },
  },
  {
    id: "warungku-pos",
    name: "WarungKu POS",
    category: "mobile",
    techStack: "Flutter · SQLite (sqflite) · Supabase · Mobile Scanner",
    shortDescription: {
      id: "Aplikasi kasir pintar (Point of Sale) dengan pemindai barcode kamera instan, caching produk lokal, dan kontrol akses berbasis peran.",
      en: "Smart Point-of-Sale mobile app featuring instant camera barcode scanning, local SQLite product caching, and role-based access control.",
    },
    impactBadge: {
      id: "Barcode Instan · Cache SQLite",
      en: "Instant Barcode · SQLite Cache",
    },
    screen: {
      device: "phone",
      variant: "menu-list",
      appTitle: "WarungKu POS",
      promptTitle: { id: "Keranjang Kasir", en: "Active Cart" },
      surfaceHex: "#EADFD3",
      items: [
        {
          label: { id: "Kopi Arabika 250g", en: "Arabica Coffee 250g" },
          value: "Rp 45.000",
          dotColorHex: "#C9A27E",
        },
        {
          label: { id: "Susu Oat 1L", en: "Oat Milk 1L" },
          value: "Rp 32.000",
          dotColorHex: "#8A6A52",
        },
        {
          label: { id: "Roti Gandum", en: "Wholegrain Bread" },
          value: "Rp 18.000",
          dotColorHex: "#B5926E",
        },
      ],
      ctaLabel: { id: "Pindai & Bayar", en: "Scan & Checkout" },
    },
    caseStudy: {
      year: "2025",
      role: {
        id: "Pengembang Aplikasi Mobile",
        en: "Mobile Application Developer",
      },
      problem: {
        id: "UMKM dan warung ritel memerlukan pencatatan transaksi cepat menggunakan kamera HP biasa tanpa alat scanner mahal dan tanpa jeda loading katalog.",
        en: "Small retail shops needed fast checkout using built-in phone cameras without expensive external scanners or slow cloud catalog lookups.",
      },
      architecture: {
        id: "Arsitektur MVVM dengan caching produk lokal di SQLite (sqflite), sinkronisasi cloud Supabase, serta kontrol akses peran (RBAC) untuk kasir dan pemilik.",
        en: "MVVM architecture with local SQLite (sqflite) product caching, Supabase cloud synchronization, and role-based access control (RBAC) for cashiers and owners.",
      },
      highlights: {
        id: [
          "Mengintegrasikan Mobile Scanner berbasis kamera untuk pencarian barcode produk instan dan penambahan langsung ke keranjang.",
          "Menyimpan katalog produk secara lokal di sqflite agar transaksi kasir tetap responsif tanpa latensi jaringan.",
          "Menerapkan RBAC untuk membedakan hak akses kasir harian dengan laporan manajemen pemilik toko.",
        ],
        en: [
          "Integrated camera-based Mobile Scanner for sub-second barcode lookup and automatic cart insertion.",
          "Implemented local sqflite product caching so checkout stays snappy regardless of network latency.",
          "Built role-based access control separating cashier operations from store owner analytics.",
        ],
      },
      techPills: [
        "Flutter",
        "Dart",
        "MVVM",
        "SQLite (sqflite)",
        "Supabase",
        "Mobile Scanner",
      ],
    },
  },
  {
    id: "presensi-face-recognition",
    name: "Presensi Online AI",
    category: "ai",
    techStack: "Laravel 11 · Flask · DeepFace ArcFace · MySQL",
    shortDescription: {
      id: "Sistem presensi web berarsitektur microservices yang menghubungkan portal Laravel 11 dengan mesin pengenalan wajah DeepFace ArcFace.",
      en: "Web attendance platform built on microservices connecting Laravel 11 with a Python Flask DeepFace ArcFace recognition engine.",
    },
    impactBadge: {
      id: "Microservices · ArcFace Biometrik",
      en: "Microservices · ArcFace Biometrics",
    },
    githubUrl: "https://github.com/Braneee/sistem-presensi-ooad",
    screen: {
      device: "laptop",
      variant: "ai-biometric",
      windowUrl: "presensi-ai.portal/webcam-verify",
      appTitle: "Presensi AI · ArcFace",
      surfaceHex: "#DAE1EF",
      scanBadge: "ArcFace 512-D",
      similarityLabel: {
        id: "Cosine Similarity: 0,94 (Cocok)",
        en: "Cosine Similarity: 0.94 (Matched)",
      },
      services: [
        {
          label: { id: "Portal Laravel 11", en: "Laravel 11 Portal" },
          value: "200 OK",
          dotColorHex: "#4F5FD0",
        },
        {
          label: { id: "Flask AI Engine", en: "Flask AI Engine" },
          value: "Verified",
          dotColorHex: "#4E9F86",
        },
      ],
      ctaLabel: { id: "Catat Kehadiran", en: "Confirm Presence" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Full-Stack & AI Systems Developer",
        en: "Full-Stack & AI Systems Developer",
      },
      problem: {
        id: "Presensi manual rentan titip absen, sedangkan pemrosesan deep learning secara langsung di aplikasi web utama berisiko membebani server transaksi.",
        en: "Manual attendance is prone to proxy fraud, while running deep-learning inference inside a monolithic web app bottlenecks web workers.",
      },
      architecture: {
        id: "Arsitektur Microservices yang memisahkan manajemen akademik & jadwal di Laravel 11 (MySQL) dari layanan inferensi biometrik Python Flask (DeepFace ArcFace).",
        en: "Microservices architecture decoupling academic session management in Laravel 11 (MySQL) from an isolated Python Flask biometric inference engine (DeepFace ArcFace).",
      },
      highlights: {
        id: [
          "Membangun layanan verifikasi wajah berbasis webcam menggunakan ekstraksi fitur DeepFace ArcFace dan perhitungan Cosine Similarity.",
          "Menghubungkan komunikasi antar-layanan Laravel 11 dan Flask secara bersih melalui REST API terautentikasi.",
          "Menyimpan log kehadiran dan vektor identitas secara terstruktur di MySQL.",
        ],
        en: [
          "Implemented webcam-based student verification using DeepFace ArcFace embeddings and Cosine Similarity matching.",
          "Designed clean REST service communication between Laravel 11 and the Python Flask inference microservice.",
          "Structured attendance logs and student verification records reliably in MySQL.",
        ],
      },
      techPills: [
        "Laravel 11",
        "Python",
        "Flask",
        "DeepFace ArcFace",
        "Cosine Similarity",
        "MySQL",
      ],
    },
  },
  {
    id: "caternear",
    name: "CaterNear",
    category: "backend",
    techStack: "Laravel 11 · FilamentPHP 3 · Midtrans Snap · Google Maps",
    shortDescription: {
      id: "Marketplace web katering lokal berbasis lokasi dengan pembayaran digital Midtrans Snap, peta geolokasi vendor, dan panel admin FilamentPHP 3.",
      en: "Location-based web catering marketplace integrating Midtrans Snap payments, Google Maps vendor discovery, and FilamentPHP 3 admin.",
    },
    impactBadge: {
      id: "Midtrans Snap · Geolokasi Peta",
      en: "Midtrans Snap · Geo Discovery",
    },
    githubUrl: "https://github.com/Braneee/caternear",
    screen: {
      device: "laptop",
      variant: "geo-marketplace",
      windowUrl: "caternear.id/explore-semarang",
      appTitle: "CaterNear Marketplace",
      surfaceHex: "#EFE7DC",
      promptTitle: { id: "Vendor Katering Terdekat", en: "Nearby Catering" },
      vendors: [
        {
          label: { id: "Paket Nusantara", en: "Nusantara Box" },
          value: "1,2 km",
          dotColorHex: "#D97757",
        },
        {
          label: { id: "Sehat Harian", en: "Daily Healthy" },
          value: "2,0 km",
          dotColorHex: "#5B9A8B",
        },
      ],
      paymentBadge: {
        id: "Midtrans Snap Siap",
        en: "Midtrans Snap Ready",
      },
      ctaLabel: { id: "Checkout Pesanan", en: "Instant Checkout" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Full-Stack Web Developer",
        en: "Full-Stack Web Developer",
      },
      problem: {
        id: "Pelanggan kesulitan mencari penyedia katering tepercaya yang dekat secara jarak pengiriman sekaligus memiliki pembayaran nontunai otomatis.",
        en: "Customers struggled to discover nearby local catering vendors with transparent delivery proximity and instant cashless checkout.",
      },
      architecture: {
        id: "Platform monolitik modular berbasis Laravel 11 dan MySQL dengan dashboard operasional FilamentPHP 3, pencarian koordinat Google Maps API, dan gateway Midtrans Snap.",
        en: "Modular Laravel 11 and MySQL marketplace featuring FilamentPHP 3 vendor/admin dashboards, Google Maps geolocation discovery, and Midtrans Snap payment webhooks.",
      },
      highlights: {
        id: [
          "Mengintegrasikan Midtrans Snap untuk alur pembayaran pesanan otomatis beserta pembaruan status transaksi.",
          "Menerapkan Google Maps API & Geolocation untuk menampilkan vendor katering berdasarkan radius lokasi pelanggan.",
          "Membangun panel administrasi vendor dan pesanan yang efisien menggunakan FilamentPHP 3.",
        ],
        en: [
          "Integrated Midtrans Snap payment gateway for automated order checkout and webhook status reconciliation.",
          "Built location-aware vendor discovery powered by Google Maps API and browser geolocation.",
          "Delivered comprehensive vendor and order management dashboards with FilamentPHP 3.",
        ],
      },
      techPills: [
        "Laravel 11",
        "PHP",
        "FilamentPHP 3",
        "Midtrans Snap",
        "Google Maps API",
        "MySQL",
      ],
    },
  },
  {
    id: "lms-backend",
    name: "LMS Backend API",
    category: "backend",
    techStack: "Django · Celery · Redis · RabbitMQ · Docker",
    shortDescription: {
      id: "Backend platform kursus berkinerja tinggi dalam kontainer Docker dengan pemrosesan antrean asinkron untuk sertifikat PDF dan pengiriman email.",
      en: "Containerized high-throughput course platform API using Celery and RabbitMQ for asynchronous PDF certificate generation and email dispatch.",
    },
    impactBadge: {
      id: "Async Queue · Dockerized API",
      en: "Async Queue · Dockerized API",
    },
    githubUrl: "https://github.com/Braneee/final-project-pss",
    screen: {
      device: "laptop",
      variant: "worker-telemetry",
      windowUrl: "lms-api.docker:8000/worker-monitor",
      appTitle: "Django REST + Celery",
      surfaceHex: "#DCE4F2",
      statusTitle: {
        id: "Antrean Asinkron Sehat",
        en: "Async Workers Healthy",
      },
      workers: [
        {
          label: { id: "Worker Sertifikat PDF", en: "PDF Cert Worker" },
          value: "Celery OK",
          dotColorHex: "#4F5FD0",
        },
        {
          label: { id: "Broker Notifikasi Email", en: "Email Broker" },
          value: "RabbitMQ",
          dotColorHex: "#4E9F86",
        },
      ],
      containerBadge: "Docker Compose · Redis 98%",
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Backend & Systems Architect",
        en: "Backend & Systems Architect",
      },
      problem: {
        id: "Portal pembelajaran trafik tinggi mengalami bottleneck ketika ratusan mahasiswa mengunduh sertifikat PDF dan memicu notifikasi email secara bersamaan.",
        en: "High-traffic student portals stall when synchronous HTTP requests generate PDF certificates and send transactional emails during peak exam completions.",
      },
      architecture: {
        id: "Django REST Framework ter-containerize penuh dengan Docker Compose, memadukan PostgreSQL & MongoDB, caching Redis, message broker RabbitMQ, dan worker Celery.",
        en: "Containerized Django REST Framework orchestrated via Docker Compose with PostgreSQL, MongoDB, Redis caching, RabbitMQ broker, and Celery workers.",
      },
      highlights: {
        id: [
          "Memindahkan pembuatan sertifikat PDF dan pengiriman email otomatis ke antrean latar belakang asinkron memakai Celery dan RabbitMQ.",
          "Merancang orkestrasi multi-layanan menggunakan Docker Compose agar lingkungan pengembangan dan produksi identik.",
          "Mengombinasikan PostgreSQL untuk transaksi relasional dan Redis/MongoDB untuk akses cepat.",
        ],
        en: [
          "Offloaded heavy PDF certificate generation and automated email dispatching to asynchronous Celery + RabbitMQ workers.",
          "Containerized the full multi-database stack using Docker Compose for reproducible high-concurrency deployment.",
          "Combined PostgreSQL relational integrity with Redis caching and MongoDB document flexibility.",
        ],
      },
      techPills: [
        "Django REST",
        "Python",
        "Celery",
        "RabbitMQ",
        "Redis",
        "PostgreSQL",
        "MongoDB",
        "Docker",
      ],
    },
  },
  {
    id: "poliklinik-portal",
    name: "Poliklinik Portal",
    category: "backend",
    techStack: "Laravel · MySQL · TailwindCSS · DaisyUI",
    shortDescription: {
      id: "Portal web pendaftaran pasien rawat jalan dan manajemen rekam medis aman dengan pembagian hak akses Dokter, Pasien, dan Administrator.",
      en: "Web outpatient registration and electronic medical record portal secured with multi-role RBAC for Doctors, Patients, and Administrators.",
    },
    impactBadge: {
      id: "Keamanan RBAC · Rekam Medis",
      en: "Multi-Role RBAC · Medical Portal",
    },
    githubUrl: "https://github.com/Braneee/poliklinik-app",
    screen: {
      device: "laptop",
      variant: "clinic-rbac",
      windowUrl: "poliklinik.portal/rbac-dashboard",
      appTitle: "Poliklinik Portal",
      surfaceHex: "#DCECE7",
      roles: [
        { id: "Dokter", en: "Doctor" },
        { id: "Pasien", en: "Patient" },
        { id: "Admin", en: "Admin" },
      ],
      records: [
        {
          label: { id: "Poli Umum · Antrean #14", en: "General Clinic · #14" },
          value: "Terjadwal",
          dotColorHex: "#4E9F86",
        },
        {
          label: { id: "Rekam Medis Pasien", en: "Medical Records" },
          value: "RBAC Aman",
          dotColorHex: "#4F5FD0",
        },
      ],
      ctaLabel: { id: "Kelola Jadwal & Resep", en: "Manage Clinic Records" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Full-Stack Web Developer",
        en: "Full-Stack Web Developer",
      },
      problem: {
        id: "Layanan rawat jalan membutuhkan alur antrean terjadwal dan pencatatan rekam medis digital yang membatasi akses data sensitif sesuai peran pengguna.",
        en: "Outpatient clinics required streamlined appointment booking and digital medical records with strict role isolation over sensitive patient histories.",
      },
      architecture: {
        id: "Aplikasi web Laravel dengan skema relasional MySQL, middleware Role-Based Access Control (RBAC) tiga tingkat, dan antarmuka responsif TailwindCSS + DaisyUI.",
        en: "Laravel web application backed by relational MySQL schemas, three-tier Role-Based Access Control (RBAC) middleware, and responsive TailwindCSS + DaisyUI views.",
      },
      highlights: {
        id: [
          "Mengimplementasikan RBAC ketat untuk memisahkan wewenang Dokter, Pasien, dan Administrator atas jadwal serta rekam medis.",
          "Menyederhanakan alur pendaftaran poli dan pemeriksaan resep secara end-to-end.",
          "Membangun tampilan dashboard bersih yang nyaman diakses dari perangkat mobile maupun komputer klinik.",
        ],
        en: [
          "Engineered granular RBAC middleware isolating Doctor, Patient, and Administrator permissions across schedules and medical records.",
          "Streamlined end-to-end outpatient registration, examination notes, and prescription workflows.",
          "Crafted clean, mobile-responsive interfaces using TailwindCSS and DaisyUI.",
        ],
      },
      techPills: ["Laravel", "PHP", "MySQL", "RBAC", "TailwindCSS", "DaisyUI"],
    },
  },
];
