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
    id: "poliklinik-portal",
    name: "Poliklinik Portal",
    category: "backend",
    techStack: "Laravel · TailwindCSS · DaisyUI · MySQL",
    shortDescription: {
      id: "Aplikasi web pendaftaran pasien rawat jalan dan manajemen rekam medis responsif dengan pembagian hak akses Dokter, Pasien, dan Administrator.",
      en: "Responsive web outpatient registration and electronic medical record portal with multi-role access for Doctors, Patients, and Administrators.",
    },
    impactBadge: {
      id: "Aplikasi Web · Portal Medis",
      en: "Web App · Medical Portal",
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
        id: "Web Developer",
        en: "Web Developer",
      },
      problem: {
        id: "Layanan rawat jalan membutuhkan alur antrean terjadwal dan pencatatan rekam medis digital yang membatasi akses data sensitif sesuai peran pengguna.",
        en: "Outpatient clinics required streamlined appointment booking and digital medical records with strict role isolation over sensitive patient histories.",
      },
      architecture: {
        id: "Aplikasi web Laravel dengan antarmuka responsif TailwindCSS + DaisyUI, skema relasional MySQL, dan middleware Role-Based Access Control (RBAC) tiga tingkat.",
        en: "Laravel web application crafted with responsive TailwindCSS + DaisyUI views, relational MySQL schemas, and three-tier Role-Based Access Control (RBAC).",
      },
      highlights: {
        id: [
          "Membangun tampilan dashboard web bersih dan responsif yang nyaman diakses dari perangkat mobile maupun komputer klinik.",
          "Menyederhanakan alur pendaftaran poli dan pemeriksaan resep pasien secara end-to-end.",
          "Mengimplementasikan RBAC ketat untuk memisahkan wewenang Dokter, Pasien, dan Administrator atas jadwal serta rekam medis.",
        ],
        en: [
          "Crafted clean, mobile-responsive clinic dashboards using TailwindCSS and DaisyUI.",
          "Streamlined end-to-end outpatient registration, examination notes, and prescription workflows.",
          "Engineered granular RBAC middleware isolating Doctor, Patient, and Administrator permissions.",
        ],
      },
      techPills: ["Laravel", "TailwindCSS", "DaisyUI", "PHP", "MySQL", "RBAC"],
    },
  },
  {
    id: "presensi-face-recognition",
    name: "Presensi Online Web",
    category: "backend",
    techStack: "Laravel 11 · Web Webcam UI · Flask · MySQL",
    shortDescription: {
      id: "Portal web presensi akademik interaktif berbasis Laravel 11 dengan antarmuka pemindaian webcam langsung yang terhubung ke layanan verifikasi wajah.",
      en: "Interactive Laravel 11 web attendance portal featuring a live browser webcam verification interface connected to a face-matching service.",
    },
    impactBadge: {
      id: "Aplikasi Web · Webcam Portal",
      en: "Web App · Live Webcam UI",
    },
    githubUrl: "https://github.com/Braneee/sistem-presensi-ooad",
    screen: {
      device: "laptop",
      variant: "ai-biometric",
      windowUrl: "presensi.portal/webcam-verify",
      appTitle: "Presensi Online Web",
      surfaceHex: "#DAE1EF",
      scanBadge: "ArcFace 512-D",
      similarityLabel: {
        id: "Cosine Similarity: 0,94 (Cocok)",
        en: "Cosine Similarity: 0.94 (Matched)",
      },
      services: [
        {
          label: { id: "Portal Web Laravel 11", en: "Laravel 11 Web Portal" },
          value: "200 OK",
          dotColorHex: "#4F5FD0",
        },
        {
          label: { id: "Verifikasi Wajah", en: "Face Verification" },
          value: "Verified",
          dotColorHex: "#4E9F86",
        },
      ],
      ctaLabel: { id: "Catat Kehadiran", en: "Confirm Presence" },
    },
    caseStudy: {
      year: "2026",
      role: {
        id: "Web Developer",
        en: "Web Developer",
      },
      problem: {
        id: "Presensi kelas membutuhkan antarmuka web yang cepat digunakan mahasiswa lewat browser sekaligus mampu memvalidasi kehadiran secara otomatis tanpa membebani halaman utama.",
        en: "Classroom attendance needed a responsive browser portal for students and lecturers with automated webcam identity verification.",
      },
      architecture: {
        id: "Portal aplikasi web Laravel 11 untuk pengelolaan kelas, jadwal, dan riwayat kehadiran (MySQL) yang terintegrasi secara bersih dengan layanan verifikasi wajah berbasis Flask.",
        en: "Laravel 11 web portal managing class schedules, attendance dashboards, and webcam capture, integrated via REST with an isolated Flask face-verification service.",
      },
      highlights: {
        id: [
          "Merancang antarmuka web presensi kelas dan pengambilan frame webcam langsung dari browser.",
          "Menghubungkan portal web Laravel 11 dengan layanan verifikasi wajah DeepFace ArcFace secara mulus.",
          "Menyajikan rekap kehadiran mahasiswa secara real-time di dashboard akademik.",
        ],
        en: [
          "Built responsive web attendance dashboards and in-browser webcam capture flows in Laravel 11.",
          "Connected the web portal seamlessly to a Flask DeepFace ArcFace verification endpoint.",
          "Delivered real-time student attendance logs and session summaries.",
        ],
      },
      techPills: [
        "Laravel 11",
        "PHP",
        "MySQL",
        "Flask",
        "DeepFace ArcFace",
      ],
    },
  },
  {
    id: "lms-backend",
    name: "LMS Course API",
    category: "ai",
    techStack: "Django · Celery · Redis · RabbitMQ · Docker",
    shortDescription: {
      id: "Layanan API pendukung platform kursus pembelajaran dengan pemrosesan latar belakang untuk pembuatan sertifikat PDF otomatis dan notifikasi email.",
      en: "Supporting course platform service handling background PDF certificate generation and automated email notifications.",
    },
    impactBadge: {
      id: "Pendukung · Layanan API Kursus",
      en: "Supporting · Course API Service",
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
        id: "Web & API Developer",
        en: "Web & API Developer",
      },
      problem: {
        id: "Portal kursus online mengalami jeda waktu muat ketika banyak peserta mengunduh sertifikat PDF dan memicu pengiriman email secara bersamaan.",
        en: "Online course portals slow down when synchronous web requests generate PDF certificates and send emails simultaneously.",
      },
      architecture: {
        id: "Layanan Django REST Framework dalam Docker Compose dengan antrean latar belakang Celery & RabbitMQ serta penyimpanan PostgreSQL dan Redis.",
        en: "Containerized Django REST service orchestrated via Docker Compose with Celery & RabbitMQ background queues, PostgreSQL, and Redis.",
      },
      highlights: {
        id: [
          "Memindahkan pembuatan sertifikat PDF dan pengiriman email otomatis ke proses latar belakang agar halaman web kursus tetap responsif.",
          "Mengemas layanan dalam Docker Compose untuk kemudahan integrasi dengan antarmuka web utama.",
          "Mengombinasikan PostgreSQL dan caching Redis untuk mempercepat pembacaan materi kursus.",
        ],
        en: [
          "Offloaded PDF certificate rendering and email dispatch to background workers so web portals remain fast.",
          "Packaged services cleanly with Docker Compose for straightforward web frontend integration.",
          "Paired PostgreSQL with Redis caching to keep course catalog responses snappy.",
        ],
      },
      techPills: [
        "Django REST",
        "Python",
        "Celery",
        "RabbitMQ",
        "Redis",
        "PostgreSQL",
        "Docker",
      ],
    },
  },
];
