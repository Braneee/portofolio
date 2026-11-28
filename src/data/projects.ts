import type { ProjectItem } from "@/types/portfolio";

export const portfolioProjects: ProjectItem[] = [
  {
    id: "talang-laundry",
    name: "Talang Laundry & Driver",
    category: "mobile",
    techStack: "Flutter · Riverpod · Provider · FCM · WebView Payment",
    shortDescription: {
      id: "Ekosistem mobile dua aplikasi (Customer App & mandiri Driver App dalam monorepo) mencakup checkout kiloan/satuan, poin loyalitas, notifikasi FCM, dan pelacakan tugas kurir real-time.",
      en: "Dual-app mobile ecosystem (Customer App & standalone monorepo Driver App) featuring kilo/item checkout engines, loyalty points, FCM push alerts, and live courier task tracking.",
    },
    impactBadge: {
      id: "Produksi · Monorepo 2 Aplikasi",
      en: "Production · Dual-App Monorepo",
    },
    screen: {
      device: "phone",
      variant: "finance-ledger",
      appTitle: "Talang Laundry",
      balanceTitle: "Customer & Driver",
      surfaceHex: "#0F172A",
      items: [
        {
          label: { id: "Keranjang Kiloan + Voucher", en: "Kilo Cart + Voucher" },
          value: "IDR Ready",
          dotColorHex: "#38BDF8",
        },
        {
          label: { id: "Driver Stepper (Riverpod)", en: "Driver Stepper" },
          value: "Dual-Mode",
          dotColorHex: "#10B981",
        },
      ],
      ctaLabel: { id: "Lacak & Bayar", en: "Track & Pay" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
        en: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
      },
      problem: {
        id: "Operasional laundry membutuhkan sinkronisasi mulus antara aplikasi pelanggan (perhitungan harga kiloan vs satuan, kupon, poin, dan pembayaran digital) dengan aplikasi khusus kurir penjemputan/pengantaran di lapangan.",
        en: "Laundry operations required tight coordination between customer ordering (distinct per-kilo vs. per-item pricing, vouchers, loyalty points, and digital payment) and field courier pickup/delivery workflows.",
      },
      architecture: {
        id: "Monorepo Flutter berisi Customer App (Provider + flutter_screenutil + ARB l10n) serta sub-aplikasi mandiri Driver App berbasis Riverpod dengan Dual-Mode Architecture (API produksi vs MockTaskService via --dart-define), FCM, dan automated testing.",
        en: "Flutter monorepo housing the Customer App (Provider + ARB localization) and a standalone Riverpod Driver App engineered with Dual-Mode Architecture (live API vs. --dart-define mock service), FCM push messaging, and unit/widget test suites.",
      },
      highlights: {
        id: [
          "Membangun mandiri aplikasi Driver App dari nol memakai Riverpod lengkap dengan Order Timeline Stepper, aksi cepat Google Maps/WA/Telepon, Unit & Widget Test, serta dokumen kontrak API_DRIVER.md.",
          "Merombak modul checkout Customer App: pemisahan kalkulasi kiloan vs satuan berformat IDR standar, mesin voucher/pajak/diskon bebas crash, dompet poin loyalitas, dan pilihan logistik.",
          "Mengintegrasikan Firebase Cloud Messaging (FCM) Android/iOS, In-App Payment WebView, deteksi alamat GPS Geolocation, animasi splash 2 fase, dan lokalisasi dwibahasa ID/EN.",
        ],
        en: [
          "Initiated and built the standalone Driver App using Riverpod with an interactive Order Timeline Stepper, Google Maps/WhatsApp/call quick actions, unit/widget tests, and API_DRIVER.md specs.",
          "Overhauled Customer App checkout: decoupled per-kilo vs. per-item pricing with standardized IDR formatting, crash-free voucher/tax engines, loyalty points wallet, and delivery selectors.",
          "Integrated Android/iOS Firebase Cloud Messaging (FCM), in-app payment WebViews, GPS geolocation address management, 2-phase animated splash, and bilingual ID/EN localization.",
        ],
      },
      techPills: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Provider",
        "Firebase (FCM)",
        "Geolocator",
        "Unit Testing",
      ],
    },
  },
  {
    id: "absensio-biometric",
    name: "Absensio Biometric",
    category: "mobile",
    techStack: "Java · Android SDK · CameraX · Liveness · Retrofit",
    shortDescription: {
      id: "Aplikasi presensi pengenalan wajah Android native (Java) dengan pengacakan tantangan Liveness anti-spoofing, caching frame instan CameraX, dan penjagaan orientasi EXIF.",
      en: "Native Android (Java) facial recognition attendance app hardened with randomized anti-spoofing Liveness challenges, instant CameraX frame caching, and EXIF rotation preservation.",
    },
    impactBadge: {
      id: "Android Java · Anti-Spoofing",
      en: "Android Java · Anti-Spoofing",
    },
    screen: {
      device: "phone",
      variant: "menu-list",
      appTitle: "Absensio",
      promptTitle: { id: "Verifikasi Liveness", en: "Liveness Check" },
      surfaceHex: "#0B1120",
      items: [
        {
          label: { id: "Tantangan Acak", en: "Random Prompt" },
          value: "Anti-Replay",
          dotColorHex: "#10B981",
        },
        {
          label: { id: "Orientasi EXIF", en: "EXIF Rotation" },
          value: "Preserved",
          dotColorHex: "#F59E0B",
        },
      ],
      ctaLabel: { id: "Pindai Wajah", en: "Verify Face" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
        en: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
      },
      problem: {
        id: "Sistem absensi wajah rentan kecurangan video replay bila urutan gerakan selalu tetap, sering gagal mencocokkan wajah akibat rotasi EXIF rusak saat kompresi, serta putus koneksi saat inferensi ML server lambat.",
        en: "Mobile face attendance was vulnerable to video-replay spoofing on static prompts, suffered rotated selfie uploads after compression stripped EXIF tags, and timed out prematurely during heavy server ML inference.",
      },
      architecture: {
        id: "Aplikasi Android Native berbasis Java menggunakan pipeline analisis citra CameraX, kompresi bitmap berpelindung EXIFInterface, timer state machine 5 detik, dan klien HTTP Retrofit terkalibrasi.",
        en: "Native Java Android architecture leveraging CameraX real-time frame capture, ExifInterface-preserving JPEG compression, a 5-second timeout state machine, and calibrated Retrofit REST networking.",
      },
      highlights: {
        id: [
          "Menerapkan pengacakan urutan instruksi Liveness Detection (kedip, senyum, toleh) dan pengacakan ulang otomatis saat gagal ditambah timer reset 5 detik untuk mencegah kecurangan video replay.",
          "Menambahkan mekanisme instant frame caching tepat saat langkah liveness terpenuhi sekaligus mempertahankan metadata rotasi EXIF agar foto ke server tidak miring/terbalik.",
          "Mengkalibrasi timeout Retrofit menjadi 60 detik untuk komputasi ML server, merapikan parsing pesan error API, dan menyinkronkan kartu status konfirmasi di HomeFragment.",
        ],
        en: [
          "Randomized Liveness Detection challenge sequences (blink, smile, head turn) with automatic re-shuffling on failure and a 5-second inactivity reset to block video-replay spoofing.",
          "Engineered instant CameraX frame caching upon challenge completion while preserving EXIF orientation metadata during compression so server uploads never arrive rotated.",
          "Calibrated Retrofit timeouts to 60s for server ML processing, built clean JSON error-body Toast feedback, and synchronized pending confirmation cards on HomeFragment.",
        ],
      },
      techPills: [
        "Java",
        "Android SDK",
        "CameraX",
        "Retrofit",
        "Liveness Detection",
      ],
    },
  },
  {
    id: "simrs-mobile",
    name: "SIMRS Mobile",
    category: "mobile",
    techStack: "Flutter · Dart · Hospital Inventory · Modular UI",
    shortDescription: {
      id: "Modul inventaris rumah sakit pada aplikasi SIMRS Mobile untuk pencatatan log oksigen manual, pemantauan status tabung, dan histori isi ulang secara responsif.",
      en: "Hospital inventory module within SIMRS Mobile engineered for manual oxygen cylinder logging, live cylinder status monitoring, and responsive refill history tracking.",
    },
    impactBadge: {
      id: "Kesehatan · Inventaris Oksigen",
      en: "Healthcare · Oxygen Inventory",
    },
    screen: {
      device: "phone",
      variant: "menu-list",
      appTitle: "SIMRS Mobile",
      promptTitle: { id: "Log Tabung Oksigen", en: "Oxygen Cylinder Log" },
      surfaceHex: "#F8FAFC",
      items: [
        {
          label: { id: "Tabung O2 #A-12", en: "Cylinder #A-12" },
          value: "1.800 PSI",
          dotColorHex: "#0EA5E9",
        },
        {
          label: { id: "Histori Refill", en: "Refill History" },
          value: "Tercatat",
          dotColorHex: "#10B981",
        },
      ],
      ctaLabel: { id: "Input Log Baru", en: "Add Oxygen Log" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
        en: "Mobile Developer Intern (PT Talangmas Anugerah Semesta)",
      },
      problem: {
        id: "Petugas inventaris rumah sakit memerlukan alur pencatatan pemakaian dan isi ulang tabung oksigen yang cepat langsung dari ponsel tanpa kendala tampilan terpotong di berbagai ukuran layar.",
        en: "Hospital inventory staff needed a fast mobile workflow to log manual oxygen usage and cylinder refills without UI clipping across diverse phone screen sizes.",
      },
      architecture: {
        id: "Arsitektur halaman Flutter terstandarisasi dengan pemecahan reusable widgets, sistem routing dinamis dari drawer inventaris, serta tata letak adaptif bebas RenderFlex overflow.",
        en: "Standardized Flutter page architecture utilizing modular reusable widgets, dynamic sidebar drawer routing, and adaptive scroll-safe layouts eliminating RenderFlex overflows.",
      },
      highlights: {
        id: [
          "Mengimplementasikan menu Log Oksigen Manual pada sidebar inventaris rumah sakit beserta konfigurasi routing halaman dinamis.",
          "Melakukan slicing komprehensif kartu status tabung oksigen, riwayat isi ulang (refill history), serta dialog modal form input.",
          "Menuntaskan kendala RenderFlex layout overflow lintas resolusi layar dan menstandarisasi struktur komponen halaman agar mudah dipelihara tim.",
        ],
        en: [
          "Integrated the Manual Oxygen Log navigation entry into the hospital inventory drawer with dynamic Flutter route bindings.",
          "Sliced and structured oxygen cylinder status cards, refill history timelines, and modal data-entry form dialogs.",
          "Resolved multi-resolution RenderFlex layout overflows and standardized modular widget folder conventions for long-term maintainability.",
        ],
      },
      techPills: ["Flutter", "Dart", "Modular Architecture", "Responsive UI"],
    },
  },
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
        id: "Mobile Developer Intern (Decodes Media)",
        en: "Mobile Developer Intern (Decodes Media)",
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
