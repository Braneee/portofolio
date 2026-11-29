import type { SkillLayerItem } from "@/types/portfolio";

export const skillArchitectureLayers: SkillLayerItem[] = [
  {
    id: "tampilan",
    tierCode: "MOBILE",
    title: {
      id: "Pengembangan Aplikasi Mobile",
      en: "Mobile Application Engineering",
    },
    subtitle: {
      id: "Membangun aplikasi lintas platform (Flutter) dan Android native (Java) dengan state reaktif, penyimpanan lokal offline-first, pipeline kamera biometrik, serta notifikasi push real-time.",
      en: "Crafting cross-platform Flutter and native Android (Java) apps with reactive state, offline-first local storage, biometric camera pipelines, and real-time push messaging.",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "flutter",
        name: "Flutter",
        brandHex: "#29B6F6",
        categoryTag: {
          id: "UI Lintas Platform · 60-120fps",
          en: "Cross-Platform UI · 60-120fps",
        },
        techSummary: {
          id: "Toolkit UI deklaratif yang menggambar piksel langsung di atas kanvas GPU (Impeller) dan dikompilasi ke kode mesin ARM native tanpa jembatan komponen OEM.",
          en: "Declarative UI toolkit rendering pixels directly onto an Impeller GPU canvas and compiling ahead-of-time to native ARM machine code.",
        },
        coreCapabilities: {
          id: [
            "Komposisi widget deklaratif, CustomPainter, serta pembatasan area rebuild memakai RepaintBoundary",
            "Integrasi kanal hardware native untuk sensor GPS/Geolocator, WebView pembayaran, dan siklus hidup aplikasi",
            "Tata letak adaptif multi-resolusi bebas RenderFlex overflow beserta lokalisasi dwibahasa ARB",
          ],
          en: [
            "Declarative widget trees, CustomPainter, and surgical rebuild isolation via RepaintBoundary",
            "Native platform integrations covering GPS/Geolocator sensors, payment WebViews, and app lifecycle",
            "Multi-resolution adaptive layouts free of RenderFlex overflows alongside bilingual ARB localization",
          ],
        },
        codeFile: "adaptive_scaffold.dart",
        codeSnippet: `class ResponsivePane extends StatelessWidget {\n  const ResponsivePane({super.key, required this.child});\n  final Widget child;\n\n  @override\n  Widget build(BuildContext context) {\n    return LayoutBuilder(builder: (context, box) {\n      final wide = box.maxWidth >= 720;\n      return Padding(\n        padding: EdgeInsets.symmetric(horizontal: wide ? 32 : 16),\n        child: RepaintBoundary(child: child),\n      );\n    });\n  }\n}`,
        companions: ["dart", "riverpod", "hive-sqlite", "firebase"],
      },
      {
        id: "dart",
        name: "Dart",
        brandHex: "#00B4AB",
        categoryTag: {
          id: "Null-Safe · Streams & Isolates",
          en: "Null-Safe · Streams & Isolates",
        },
        techSummary: {
          id: "Bahasa berorientasi objek bertipe statis dengan Sound Null Safety yang memadukan Stateful Hot Reload cepat dan kompilasi AOT native.",
          en: "Statically typed language with Sound Null Safety pairing sub-second Stateful Hot Reload with AOT native compilation.",
        },
        coreCapabilities: {
          id: [
            "Pemrograman asinkron non-blocking menggunakan Future, Stream, async* generator, dan Isolates",
            "Pemodelan domain imutabel dengan sealed class, pattern matching Dart 3, dan ekstensi tipe",
            "Serialisasi JSON bertipe aman serta penanganan eksepsi terstruktur untuk kontrak REST API",
          ],
          en: [
            "Non-blocking asynchronous pipelines built on Futures, Streams, async* generators, and Isolates",
            "Immutable domain modeling with Dart 3 sealed classes, exhaustive pattern matching, and extensions",
            "Type-safe JSON serialization and structured error envelopes across REST API layers",
          ],
        },
        codeFile: "result_sealed.dart",
        codeSnippet: `sealed class Result<T> {\n  const Result();\n}\nfinal class Ok<T> extends Result<T> {\n  const Ok(this.data);\n  final T data;\n}\nfinal class Err<T> extends Result<T> {\n  const Err(this.message);\n  final String message;\n}`,
        companions: ["flutter", "riverpod", "hive-sqlite", "firebase"],
      },
      {
        id: "java",
        name: "Java (Android SDK)",
        brandHex: "#F89820",
        categoryTag: {
          id: "Android Native · CameraX & Retrofit",
          en: "Native Android · CameraX & Retrofit",
        },
        techSummary: {
          id: "Pengembangan aplikasi Android native di atas Android SDK untuk kontrol presisi siklus hidup Activity/Fragment, pipeline kamera CameraX, dan klien HTTP Retrofit.",
          en: "Native Android engineering directly on the Android SDK with fine-grained control over Activity/Fragment lifecycles, CameraX pipelines, and Retrofit networking.",
        },
        coreCapabilities: {
          id: [
            "Akuisisi frame kamera real-time dengan CameraX, caching instan, dan penjagaan metadata rotasi EXIF",
            "State machine tantangan Liveness anti-spoofing teracak lengkap dengan timer reset otomatis",
            "Konfigurasi jaringan REST Retrofit/OkHttp dengan timeout terkalibrasi dan parsing respons error",
          ],
          en: [
            "Real-time CameraX frame capture, instant buffer caching, and EXIF orientation metadata preservation",
            "Randomized anti-spoofing Liveness challenge state machines with automatic inactivity timeouts",
            "Typed Retrofit/OkHttp REST clients with calibrated ML inference timeouts and clean error parsing",
          ],
        },
        codeFile: "ExifImageCompressor.java",
        codeSnippet: `ExifInterface srcExif = new ExifInterface(sourceFile.getAbsolutePath());\nString orientation = srcExif.getAttribute(ExifInterface.TAG_ORIENTATION);\ncompressBitmapToJpeg(frameBitmap, compressedFile, 82);\nif (orientation != null) {\n  ExifInterface dst = new ExifInterface(compressedFile.getAbsolutePath());\n  dst.setAttribute(ExifInterface.TAG_ORIENTATION, orientation);\n  dst.saveAttributes();\n}`,
        companions: ["flutter", "python", "pytorch"],
      },
      {
        id: "riverpod",
        name: "Riverpod & MVVM",
        brandHex: "#6366F1",
        categoryTag: {
          id: "State Reaktif & Clean Architecture",
          en: "Reactive State & Clean Architecture",
        },
        techSummary: {
          id: "Manajemen state reaktif dan injeksi dependensi compile-safe tanpa ketergantungan BuildContext, dipadukan dengan pemisahan lapisan Clean MVVM.",
          en: "Compile-safe reactive state and dependency injection decoupled from BuildContext, paired with strict Clean MVVM layer boundaries.",
        },
        coreCapabilities: {
          id: [
            "Orkestrasi state asinkron memakai AsyncNotifier, FutureProvider, dan siklus autoDispose",
            "Pemisahan tegas lapisan Presentation (ViewModel), Domain (UseCase), dan Data (Repository)",
            "Arsitektur Dual-Mode (API produksi vs Mock service) yang memudahkan unit dan widget testing",
          ],
          en: [
            "Asynchronous state orchestration using AsyncNotifier, FutureProvider, and autoDispose lifecycles",
            "Strict separation of Presentation (ViewModel), Domain (UseCase), and Data (Repository) layers",
            "Dual-Mode provider injection (live API vs. mock service) enabling isolated unit and widget tests",
          ],
        },
        codeFile: "session_notifier.dart",
        codeSnippet: `final sessionProvider =\n    AsyncNotifierProvider.autoDispose<SessionVm, UserSession>(SessionVm.new);\n\nclass SessionVm extends AutoDisposeAsyncNotifier<UserSession> {\n  @override\n  Future<UserSession> build() => ref.watch(authRepoProvider).current();\n}`,
        companions: ["flutter", "dart", "hive-sqlite", "supabase"],
      },
      {
        id: "hive-sqlite",
        name: "SQLite & Hive DB",
        brandHex: "#0EA5E9",
        categoryTag: {
          id: "Penyimpanan Lokal Offline-First",
          en: "Offline-First Local Persistence",
        },
        techSummary: {
          id: "Mesin penyimpanan lokal di perangkat mobile: SQLite (sqflite) untuk kueri relasional ACID dan Hive untuk antrean key-value biner berkecepatan tinggi.",
          en: "On-device mobile storage engines combining ACID relational SQLite (sqflite) queries with fast binary Hive key-value boxes.",
        },
        coreCapabilities: {
          id: [
            "Arsitektur Offline-First agar input data lapangan tetap berjalan penuh meski tanpa sinyal internet",
            "Antrean mutasi lokal (sync outbox) yang otomatis menyinkronkan rekaman ke cloud saat kembali online",
            "Transaksi batch atomik dan migrasi skema tabel lokal terversi untuk mencegah korupsi data",
          ],
          en: [
            "Offline-First workflows keeping field data capture 100% operational without network signal",
            "Durable sync-outbox queues automatically reconciling local mutations once connectivity returns",
            "Atomic batch transactions and versioned local schema migrations preventing data corruption",
          ],
        },
        codeFile: "local_outbox_dao.dart",
        codeSnippet: `Future<void> enqueueMutation(Database db, Map<String, Object?> row) async {\n  await db.transaction((txn) async {\n    await txn.insert('local_items', row, conflictAlgorithm: ConflictAlgorithm.replace);\n    await txn.insert('sync_outbox', {'entity_id': row['id'], 'synced': 0});\n  });\n}`,
        companions: ["flutter", "dart", "riverpod", "supabase"],
      },
      {
        id: "firebase",
        name: "Firebase & FCM",
        brandHex: "#FFCA28",
        categoryTag: {
          id: "Push Notification Android & iOS",
          en: "Android & iOS Push Messaging",
        },
        techSummary: {
          id: "Layanan pesan lintas platform (Firebase Cloud Messaging) untuk pengiriman notifikasi status pesanan real-time pada aplikasi Android dan iOS.",
          en: "Cross-platform cloud messaging delivering real-time transactional notifications across Android and iOS app states.",
        },
        coreCapabilities: {
          id: [
            "Manajemen siklus token perangkat FCM, langganan topik, dan perutean payload data-message",
            "Penanganan banner notifikasi lokal saat aplikasi aktif (foreground) beserta navigasi deep-link",
            "Konfigurasi NotificationChannel prioritas tinggi di Android serta izin runtime Android 13+ dan iOS",
          ],
          en: [
            "Device FCM token lifecycle sync, topic subscriptions, and structured data-message routing",
            "Foreground local notification banners paired with deep-link screen navigation on tap",
            "High-priority Android NotificationChannels and Android 13+ / iOS runtime permission flows",
          ],
        },
        codeFile: "fcm_handler.dart",
        codeSnippet: `FirebaseMessaging.onMessage.listen((RemoteMessage msg) {\n  final notif = msg.notification;\n  if (notif != null) {\n    localNotifPlugin.show(notif.hashCode, notif.title, notif.body, highPriorityChannel);\n  }\n});`,
        companions: ["flutter", "dart", "riverpod", "java"],
      },
    ],
  },
  {
    id: "logika",
    tierCode: "WEB",
    title: {
      id: "Pengembangan Aplikasi Web Modern",
      en: "Modern Web Development",
    },
    subtitle: {
      id: "Merancang antarmuka web responsif, sistem komponen bertipe statis, serta portal web full-stack berotorisasi multi-peran (RBAC) yang cepat dan terstruktur.",
      en: "Engineering responsive web interfaces, strictly typed component systems, and role-based full-stack web portals built for speed and maintainability.",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "nextjs",
        name: "Next.js",
        brandHex: "var(--ink)",
        categoryTag: {
          id: "React App Router · SSR & SSG",
          en: "React App Router · SSR & SSG",
        },
        techSummary: {
          id: "Framework React produksi berbasis App Router yang menyatukan Server Components, pre-rendering statis, dan optimasi bundle otomatis.",
          en: "Production React framework on the App Router uniting Server Components, static pre-rendering, and automatic bundle splitting.",
        },
        coreCapabilities: {
          id: [
            "Kombinasi Server Components dan Client Islands terisolasi untuk menjaga ukuran bundle tetap ramping",
            "Pre-rendering halaman statis, konfigurasi metadata SEO terstruktur, dan pemisahan kode per rute",
            "Pemuatan font bebas pergeseran tata letak (zero CLS), gambar WebP, dan tree-shaking pustaka ikon",
          ],
          en: [
            "Server Components paired with isolated Client Islands for minimal client hydration overhead",
            "Static route pre-rendering, structured SEO metadata APIs, and automatic per-route code splitting",
            "Zero-CLS self-hosted font loading, WebP image pipelines, and package import tree-shaking",
          ],
        },
        codeFile: "next.config.ts",
        codeSnippet: `const nextConfig: NextConfig = {\n  reactStrictMode: true,\n  experimental: {\n    optimizePackageImports: ["@phosphor-icons/react", "react-icons"],\n  },\n};\nexport default nextConfig;`,
        companions: ["react", "typescript", "tailwindcss"],
      },
      {
        id: "react",
        name: "React",
        brandHex: "#06B6D4",
        categoryTag: {
          id: "Arsitektur Komponen & Hooks",
          en: "Component Architecture & Hooks",
        },
        techSummary: {
          id: "Pustaka antarmuka deklaratif berbasis komponen untuk membangun interaksi kompleks yang prediktif melalui Custom Hooks dan alur data satu arah.",
          en: "Component-driven UI library orchestrating interactive state via composable Custom Hooks, Portals, and unidirectional data flow.",
        },
        coreCapabilities: {
          id: [
            "Penyusunan Custom Hooks modular, Context provider ringan, dan memoization render yang terukur",
            "Sinkronisasi API browser (Canvas 2D, ResizeObserver, IntersectionObserver) dengan cleanup ketat",
            "Komponen interaktif ramah aksesibilitas meliputi manajemen fokus keyboard, ARIA, dan DOM Portal",
          ],
          en: [
            "Modular Custom Hooks, lean Context providers, and targeted render memoization",
            "Browser API synchronization (Canvas 2D, ResizeObserver, IntersectionObserver) with strict cleanup",
            "Accessible UI primitives with keyboard navigation, semantic ARIA states, and DOM Portals",
          ],
        },
        codeFile: "useInViewport.ts",
        codeSnippet: `export function useInViewport<T extends Element>(ref: RefObject<T | null>) {\n  const [visible, setVisible] = useState(false);\n  useEffect(() => {\n    if (!ref.current) return;\n    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));\n    io.observe(ref.current);\n    return () => io.disconnect();\n  }, [ref]);\n  return visible;\n}`,
        companions: ["nextjs", "typescript", "tailwindcss"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        brandHex: "#3178C6",
        categoryTag: {
          id: "Tipe Statis & Kontrak Skema",
          en: "Static Types & API Contracts",
        },
        techSummary: {
          id: "Sistem tipe statis struktural di atas JavaScript yang menangkap ketidaksesuaian kontrak data dan referensi null sejak tahap kompilasi.",
          en: "Structural static type system catching schema mismatches, unhandled states, and null dereferences at compile time.",
        },
        coreCapabilities: {
          id: [
            "Pemodelan state antarmuka presisi memakai Discriminated Unions, Generics, dan Type Narrowing",
            "Transformasi tipe utilitas (Record, Pick, Omit, Readonly) dengan konfigurasi compiler strict",
            "Kontrak tipe ujung-ke-ujung antara respons API, struktur data, dan properti komponen",
          ],
          en: [
            "Eliminating impossible UI states via Discriminated Unions, Generics, and exhaustive narrowing",
            "Utility type transformations (Record, Pick, Omit, Readonly) under strict compiler flags",
            "End-to-end type contracts bridging REST payloads, data models, and component props",
          ],
        },
        codeFile: "api_contract.ts",
        codeSnippet: `export type ApiResponse<T> =\n  | { status: "ok"; data: T; latencyMs: number }\n  | { status: "error"; code: string; message: string };\n\nexport function unwrapOrNull<T>(res: ApiResponse<T>): T | null {\n  return res.status === "ok" ? res.data : null;\n}`,
        companions: ["nextjs", "react", "tailwindcss"],
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        brandHex: "#14B8A6",
        categoryTag: {
          id: "Design Tokens & Grid Responsif",
          en: "Design Tokens & Responsive Grid",
        },
        techSummary: {
          id: "Mesin CSS utilitas yang dikompilasi statis dan dipadukan dengan CSS Custom Properties untuk menjaga konsistensi skala spasi, tipografi, dan tema.",
          en: "Static utility CSS engine paired with CSS Custom Properties enforcing consistent spacing, typography, and dual-theme tokens.",
        },
        coreCapabilities: {
          id: [
            "Sistem tema ganda (Dark dan Light) berbasis variabel semantik CSS tanpa kedipan layar",
            "Tata letak responsif mobile-first dengan CSS Grid asimetris dan tipografi proporsional clamp()",
            "Transisi halus terakselerasi GPU (transform dan opacity) yang menghormati prefers-reduced-motion",
          ],
          en: [
            "Flicker-free Dark and Light theming powered by semantic CSS Custom Properties",
            "Mobile-first asymmetric CSS Grid layouts and fluid clamp() typographic scales",
            "GPU-composited transitions (transform and opacity) honoring prefers-reduced-motion",
          ],
        },
        codeFile: "tokens.css",
        codeSnippet: `:root {\n  --surface: rgba(255, 255, 255, 0.06);\n  --border-subtle: rgba(233, 236, 251, 0.12);\n}\n.card-shell {\n  background: var(--surface);\n  box-shadow: inset 0 0 0 1px var(--border-subtle);\n}`,
        companions: ["nextjs", "react", "laravel"],
      },
      {
        id: "laravel",
        name: "Laravel 11",
        brandHex: "#FF2D20",
        categoryTag: {
          id: "Full-Stack MVC & Portal RBAC",
          en: "Full-Stack MVC & RBAC Portals",
        },
        techSummary: {
          id: "Framework web full-stack PHP berarsitektur MVC dengan Eloquent ORM, Blade/Tailwind UI, serta middleware otorisasi multi-peran yang matang.",
          en: "Full-stack PHP web framework combining MVC routing, Eloquent ORM, Blade/Tailwind views, and role-based access middleware.",
        },
        coreCapabilities: {
          id: [
            "Pengembangan portal web responsif (pendaftaran poliklinik, rekam medis, dan dasbor presensi)",
            "Otorisasi Role-Based Access Control (RBAC) lewat Middleware/Policy untuk Dokter, Pasien, dan Admin",
            "Pemodelan relasi Eloquent ORM bebas N+1 query, validasi FormRequest, dan transaksi database atomik",
          ],
          en: [
            "Responsive web portals spanning outpatient clinic registration, medical records, and attendance",
            "Role-Based Access Control (RBAC) via Middleware and Policies for Doctors, Patients, and Admins",
            "Eager-loaded Eloquent ORM relationships, FormRequest validation, and atomic SQL transactions",
          ],
        },
        codeFile: "RoleMiddleware.php",
        codeSnippet: `public function handle(Request $request, Closure $next, string ...$roles): Response {\n  $user = $request->user();\n  abort_unless($user && in_array($user->role, $roles, true), 403);\n  return $next($request);\n}`,
        companions: ["php", "mysql", "tailwindcss", "flask"],
      },
      {
        id: "php",
        name: "PHP",
        brandHex: "#8B8FDB",
        categoryTag: {
          id: "Strict OOP · PHP 8+ Server-Side",
          en: "Strict OOP · PHP 8+ Server-Side",
        },
        techSummary: {
          id: "Bahasa pemrograman web sisi server modern dengan dukungan strict_types, Backed Enum, Readonly Class, dan siklus request cepat di PHP 8+.",
          en: "Modern PHP 8+ server-side runtime utilizing strict_types, Backed Enums, Readonly classes, and isolated request lifecycles.",
        },
        coreCapabilities: {
          id: [
            "Arsitektur OOP bersih memakai deklarasi tipe ketat (strict_types), Enum, dan Interface",
            "Komunikasi HTTP antar-layanan (misal portal Laravel ke layanan verifikasi wajah) dan validasi HMAC",
            "Sanitasi input berlapis, penguncian baris transaksi SQL, serta penanganan eksepsi terpusat",
          ],
          en: [
            "Clean object-oriented code leveraging PHP 8+ strict_types, Backed Enums, and Interfaces",
            "Service-to-service HTTP integration and cryptographic HMAC webhook verification",
            "Layered input sanitization, transactional row locking, and centralized error handling",
          ],
        },
        codeFile: "SignatureVerifier.php",
        codeSnippet: `declare(strict_types=1);\n\nfinal readonly class SignatureVerifier {\n  public function isValid(string $orderId, string $code, string $gross, string $sig): bool {\n    $hash = hash('sha512', $orderId . $code . $gross . $this->serverKey);\n    return hash_equals($hash, $sig);\n  }\n}`,
        companions: ["laravel", "mysql"],
      },
    ],
  },
  {
    id: "data",
    tierCode: "SUPPORTING",
    title: {
      id: "Basis Data, Cloud & Sistem Pendukung",
      en: "Databases, Cloud & Supporting Stack",
    },
    subtitle: {
      id: "Infrastruktur basis data relasional, sinkronisasi cloud, kontainerisasi, serta layanan API dan pemrosesan latar belakang yang menopang aplikasi mobile dan web.",
      en: "Relational databases, cloud sync, containerization, and supporting API/background services powering mobile and web applications.",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "supabase",
        name: "Supabase",
        brandHex: "#10B981",
        categoryTag: {
          id: "Managed PostgreSQL · Auth & RLS",
          en: "Managed PostgreSQL · Auth & RLS",
        },
        techSummary: {
          id: "Platform cloud berbasis PostgreSQL dengan REST API otomatis, autentikasi JWT, Row-Level Security (RLS), dan sinkronisasi data aplikasi mobile.",
          en: "PostgreSQL cloud platform providing PostgREST APIs, JWT Auth, Row-Level Security (RLS), and mobile data synchronization.",
        },
        coreCapabilities: {
          id: [
            "Kebijakan keamanan tingkat baris (Row-Level Security) berbasis klaim identitas JWT pengguna",
            "Batch upsert idempoten untuk menyinkronkan antrean data dari perangkat mobile offline",
            "Integrasi autentikasi sesi, fungsi RPC PostgreSQL, serta penyimpanan media terproteksi",
          ],
          en: [
            "Fine-grained PostgreSQL Row-Level Security (RLS) tied directly to JWT user claims",
            "Idempotent batch upserts reconciling queued offline records from mobile clients",
            "Session authentication, server-side RPC functions, and access-controlled storage buckets",
          ],
        },
        codeFile: "rls_policy.sql",
        codeSnippet: `ALTER TABLE field_records ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY "officer_own_region_records"\nON field_records FOR ALL\nUSING (auth.uid() = officer_id);`,
        companions: ["postgresql", "flutter", "riverpod", "hive-sqlite"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        brandHex: "#3B82F6",
        categoryTag: {
          id: "Basis Data Relasional ACID · JSONB",
          en: "ACID Relational Database · JSONB",
        },
        techSummary: {
          id: "Basis data relasional berstandar ACID dengan konkurensi MVCC, pengindeksan B-Tree/Partial, dan dukungan kolom terstruktur JSONB.",
          en: "ACID object-relational database featuring MVCC concurrency, B-Tree/partial indexing, and native JSONB storage.",
        },
        coreCapabilities: {
          id: [
            "Pemodelan skema relasional ternormalisasi, foreign key ketat, dan kolom hibrida JSONB",
            "Optimasi waktu kueri melalui Composite/Partial Index dan evaluasi rencana eksekusi EXPLAIN",
            "Isolasi transaksi konkurensi tinggi untuk beban baca dan tulis simultan tanpa konflik",
          ],
          en: [
            "Normalized relational schemas, strict referential integrity, and hybrid JSONB columns",
            "Query tuning via Composite/Partial indexes and EXPLAIN ANALYZE execution plans",
            "High-concurrency MVCC transaction isolation for simultaneous read/write workloads",
          ],
        },
        codeFile: "partial_index.sql",
        codeSnippet: `CREATE INDEX CONCURRENTLY idx_orders_pending_created\nON course_enrollments (course_id, created_at DESC)\nWHERE payment_status = 'pending';`,
        companions: ["supabase", "django", "docker"],
      },
      {
        id: "mysql",
        name: "MySQL",
        brandHex: "#F59E0B",
        categoryTag: {
          id: "RDBMS InnoDB · Portal Web",
          en: "InnoDB RDBMS · Web Portals",
        },
        techSummary: {
          id: "Basis data relasional bermesin InnoDB dengan penguncian level baris dan performa baca OLTP cepat untuk aplikasi web transaksional.",
          en: "InnoDB relational database offering clustered primary-key indexes, row-level locking, and fast OLTP reads for web portals.",
        },
        coreCapabilities: {
          id: [
            "Perancangan skema InnoDB dengan indeks komposit untuk kueri jadwal klinik, rekam medis, dan presensi",
            "Konsistensi transaksi menggunakan isolasi InnoDB dan penguncian baris (SELECT ... FOR UPDATE)",
            "Agregasi pelaporan real-time dan optimasi relasi JOIN pada aplikasi Laravel",
          ],
          en: [
            "InnoDB schema design with composite indexes for clinic schedules, medical records, and attendance",
            "Transactional consistency via InnoDB isolation and SELECT ... FOR UPDATE row locks",
            "Real-time reporting aggregations and optimized multi-table JOINs in Laravel apps",
          ],
        },
        codeFile: "clinic_schedule.sql",
        codeSnippet: `SELECT s.id, d.full_name, s.day_of_week, s.quota\nFROM doctor_schedules s\nJOIN doctors d ON d.id = s.doctor_id\nWHERE s.is_active = 1\nORDER BY s.day_of_week ASC;`,
        companions: ["laravel", "php", "flask"],
      },
      {
        id: "docker",
        name: "Docker",
        brandHex: "#2496ED",
        categoryTag: {
          id: "Kontainerisasi & Docker Compose",
          en: "Containerization & Docker Compose",
        },
        techSummary: {
          id: "Platform kontainerisasi untuk mengemas aplikasi beserta dependensinya ke dalam image reproduktif yang konsisten di lokal maupun server.",
          en: "Container platform packaging services and dependencies into reproducible images orchestrated via Docker Compose.",
        },
        coreCapabilities: {
          id: [
            "Penyusunan multi-stage Dockerfile ramping dengan caching layer optimal dan user non-root",
            "Orkestrasi jaringan multi-kontainer (layanan web, worker, message broker, dan database)",
            "Konfigurasi healthcheck layanan, volume persisten, serta isolasi variabel lingkungan",
          ],
          en: [
            "Slim multi-stage Dockerfiles optimizing layer caching and non-root runtime security",
            "Multi-container orchestration uniting web APIs, workers, brokers, and databases",
            "Service dependency healthchecks, persistent volumes, and clean environment configuration",
          ],
        },
        codeFile: "Dockerfile",
        codeSnippet: `FROM python:3.12-slim AS runtime\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER 1001`,
        companions: ["django", "celery", "rabbitmq", "postgresql", "redis"],
      },
      {
        id: "django",
        name: "Django REST",
        brandHex: "#10B981",
        categoryTag: {
          id: "Python REST API Pendukung",
          en: "Supporting Python REST API",
        },
        techSummary: {
          id: "Toolkit layanan REST API berbasis Python dengan serialisasi skema ketat, ORM relasional, dan autentikasi token untuk menopang aplikasi klien.",
          en: "Python REST API toolkit pairing Django ORM with declarative serializers, permissions, and token authentication.",
        },
        coreCapabilities: {
          id: [
            "Validasi dan serialisasi payload menggunakan ModelSerializer serta permission terstruktur",
            "Optimasi kueri ORM dengan select_related/prefetch_related dan migrasi skema terkontrol",
            "Pendelegasian tugas berat (pembuatan PDF sertifikat dan email) ke antrean latar belakang",
          ],
          en: [
            "Declarative payload validation via ModelSerializers and structured API permissions",
            "ORM query optimization with select_related/prefetch_related and clean schema migrations",
            "Non-blocking delegation of heavy PDF generation and email dispatch to background workers",
          ],
        },
        codeFile: "serializers.py",
        codeSnippet: `class EnrollmentSerializer(serializers.ModelSerializer):\n    student_name = serializers.CharField(source="student.full_name", read_only=True)\n\n    class Meta:\n        model = Enrollment\n        fields = ("id", "course", "student_name", "status", "created_at")`,
        companions: ["python", "celery", "rabbitmq", "postgresql", "docker"],
      },
      {
        id: "flask",
        name: "Flask",
        brandHex: "#38BDF8",
        categoryTag: {
          id: "Microservice HTTP Ringan",
          en: "Lightweight HTTP Microservice",
        },
        techSummary: {
          id: "Micro-framework Python minimalis yang digunakan untuk membungkus layanan verifikasi wajah menjadi endpoint HTTP ringan pendamping portal web.",
          en: "Minimalist Python microframework used to expose computer-vision face verification as an isolated HTTP service.",
        },
        coreCapabilities: {
          id: [
            "Endpoint microservice inferensi terisolasi dengan pemuatan model satu kali saat startup",
            "Pemrosesan citra multipart langsung di memori tanpa penulisan berkas sementara ke disk",
            "Perutean modular berbasis Blueprint untuk integrasi internal dengan portal utama Laravel",
          ],
          en: [
            "Isolated inference endpoints loading model weights once in memory at startup",
            "In-memory multipart image decoding avoiding slow temporary disk writes",
            "Modular Blueprint routing bridging seamlessly with primary Laravel web portals",
          ],
        },
        codeFile: "inference_bp.py",
        codeSnippet: `inference_bp = Blueprint("inference", __name__, url_prefix="/v1")\n\n@inference_bp.post("/embed")\ndef create_embedding():\n    buf = np.frombuffer(request.files["image"].read(), np.uint8)\n    vec = model_Singleton.encode(cv2.imdecode(buf, cv2.IMREAD_COLOR))\n    return jsonify({"dims": len(vec), "norm": float(np.linalg.norm(vec))})`,
        companions: ["python", "pytorch", "laravel", "docker"],
      },
      {
        id: "python",
        name: "Python",
        brandHex: "#EAB308",
        categoryTag: {
          id: "Otomasi, API & Pemrosesan Data",
          en: "Scripting, APIs & Data Processing",
        },
        techSummary: {
          id: "Bahasa pendukung serbaguna untuk pengembangan layanan mikro API, skrip otomasi data, serta eksperimen Machine Learning dan Computer Vision.",
          en: "Versatile supporting language for API microservices, data automation scripts, and applied ML/vision workflows.",
        },
        coreCapabilities: {
          id: [
            "Pemrosesan numerik dan citra tervektorisasi menggunakan NumPy, Pandas, dan OpenCV",
            "Penulisan kode terstruktur memakai Type Hints, dataclasses, dan manajemen konteks",
            "Penghubung layanan REST backend, worker asinkron, dan modul pencocokan biometrik",
          ],
          en: [
            "Vectorized numerical and image processing pipelines with NumPy, Pandas, and OpenCV",
            "Maintainable modules written with static Type Hints, dataclasses, and context managers",
            "Glue layer connecting REST microservices, async task workers, and biometric matching",
          ],
        },
        codeFile: "vector_ops.py",
        codeSnippet: `def l2_normalize(matrix: np.ndarray, eps: float = 1e-8) -> np.ndarray:\n    norms = np.linalg.norm(matrix, axis=-1, keepdims=True)\n    return matrix / np.maximum(norms, eps)`,
        companions: ["django", "flask", "celery", "pytorch", "langchain"],
      },
      {
        id: "celery",
        name: "Celery",
        brandHex: "#22C55E",
        categoryTag: {
          id: "Antrean Worker Latar Belakang",
          en: "Background Task Worker Queue",
        },
        techSummary: {
          id: "Antrean tugas asinkron untuk memindahkan proses berat seperti kompilasi PDF sertifikat dan pengiriman email ke luar siklus request HTTP.",
          en: "Asynchronous task queue offloading heavy certificate PDF generation and email delivery outside HTTP requests.",
        },
        coreCapabilities: {
          id: [
            "Desain task idempoten dengan kebijakan autoretry, exponential backoff, dan batas waktu",
            "Pemisahan jalur antrean agar pekerjaan batch tidak menghambat respons utama pengguna",
            "Integrasi mulus dengan Django REST, RabbitMQ, dan Redis di dalam Docker Compose",
          ],
          en: [
            "Idempotent background tasks with automatic retries and exponential backoff",
            "Dedicated queue routing keeping user-facing HTTP responses fast and non-blocking",
            "Clean integration with Django REST, RabbitMQ, and Redis under Docker Compose",
          ],
        },
        codeFile: "worker_tasks.py",
        codeSnippet: `@shared_task(bind=True, autoretry_for=(IOError,), retry_backoff=True, max_retries=4)\ndef compile_report_pdf(self, payload_id: str) -> str:\n    artifact = render_pdf_bytes(payload_id)\n    return storage.put(f"reports/{payload_id}.pdf", artifact)`,
        companions: ["django", "python", "rabbitmq", "redis", "docker"],
      },
      {
        id: "rabbitmq",
        name: "RabbitMQ",
        brandHex: "#FF6600",
        categoryTag: {
          id: "Message Broker AMQP",
          en: "AMQP Message Broker",
        },
        techSummary: {
          id: "Message broker protokol AMQP yang menyalurkan pesan tugas secara andal antara layanan API dan worker latar belakang.",
          en: "AMQP message broker routing durable task payloads reliably between API producers and background workers.",
        },
        coreCapabilities: {
          id: [
            "Perutean antrean tugas berbasis Exchange dengan konfirmasi ACK konsumen yang aman",
            "Durabilitas pesan persisten sehingga antrean tidak hilang saat layanan dimuat ulang",
            "Pengaturan prefetch worker untuk menjaga kestabilan konsumsi beban kerja",
          ],
          en: [
            "Exchange-based queue routing backed by late consumer acknowledgments",
            "Persistent message durability preserving queued jobs across container restarts",
            "Worker prefetch tuning preventing consumer overload during traffic bursts",
          ],
        },
        codeFile: "broker_topology.py",
        codeSnippet: `CELERY_TASK_ACKS_LATE = True\nCELERY_WORKER_PREFETCH_MULTIPLIER = 1\nCELERY_TASK_QUEUES = (\n    Queue("high_priority", routing_key="prio.high"),\n    Queue("batch_pdf", routing_key="batch.pdf"),\n)`,
        companions: ["celery", "django", "docker"],
      },
      {
        id: "redis",
        name: "Redis & MongoDB",
        brandHex: "#EF4444",
        categoryTag: {
          id: "In-Memory Cache & Penyimpanan Dokumen",
          en: "In-Memory Cache & Document Store",
        },
        techSummary: {
          id: "Penyimpanan in-memory Redis untuk caching berlatensi rendah dan state worker, didampingi penyimpanan dokumen skema fleksibel.",
          en: "In-memory Redis caching and task-state storage paired with flexible JSON/BSON document persistence.",
        },
        coreCapabilities: {
          id: [
            "Pola Cache-Aside ber-TTL untuk mengurangi beban pembacaan berulang ke database SQL",
            "Penyimpanan status hasil eksekusi task Celery serta pembatasan laju request (rate limit)",
            "Penyimpanan log aktivitas dan dokumen berstruktur dinamis non-relasional",
          ],
          en: [
            "TTL Cache-Aside patterns reducing repetitive read pressure on primary SQL databases",
            "Ephemeral Celery result state tracking and atomic request rate-limiting counters",
            "Schema-flexible document persistence for dynamic logs and metadata payloads",
          ],
        },
        codeFile: "cache_aside.py",
        codeSnippet: `def get_cached_catalog(key: str, ttl: int = 300) -> dict:\n    raw = redis_conn.get(key)\n    if raw is not None:\n        return json.loads(raw)\n    fresh = query_catalog_from_db()\n    redis_conn.setex(key, ttl, json.dumps(fresh))\n    return fresh`,
        companions: ["django", "celery", "docker"],
      },
      {
        id: "pytorch",
        name: "PyTorch & ArcFace",
        brandHex: "#EE4C2C",
        categoryTag: {
          id: "Ekstraksi Vektor Wajah Biometrik",
          en: "Biometric Face Vector Matching",
        },
        techSummary: {
          id: "Pustaka Deep Learning dan model biometrik ArcFace pendukung fitur verifikasi wajah pada sistem presensi web.",
          en: "Deep learning and ArcFace embedding toolkit powering face verification inside attendance portals.",
        },
        coreCapabilities: {
          id: [
            "Ekstraksi vektor representasi wajah 512-dimensi menggunakan backbone ArcFace",
            "Pencocokan identitas berbasis Cosine Similarity dengan ambang batas terkalibrasi",
            "Dasar pelatihan dan evaluasi model jaringan saraf tiruan (sertifikasi IBM AI Engineering)",
          ],
          en: [
            "512-dimensional facial embedding extraction using pre-trained ArcFace backbones",
            "Identity verification via Cosine Similarity with calibrated acceptance thresholds",
            "Neural network training and evaluation foundations (IBM AI Engineering certified)",
          ],
        },
        codeFile: "metric_match.py",
        codeSnippet: `@torch.inference_mode()\ndef is_same_identity(emb_a: torch.Tensor, emb_b: torch.Tensor, tau: float = 0.68) -> bool:\n    a = F.normalize(emb_a, p=2, dim=-1)\n    b = F.normalize(emb_b, p=2, dim=-1)\n    return bool(torch.sum(a * b).item() >= tau)`,
        companions: ["python", "flask", "langchain"],
      },
      {
        id: "langchain",
        name: "LangChain & RAG",
        brandHex: "#14B8A6",
        categoryTag: {
          id: "Eksplorasi Orkestrasi LLM & RAG",
          en: "Applied LLM & RAG Workflows",
        },
        techSummary: {
          id: "Kerangka kerja pendukung untuk menyusun alur Retrieval-Augmented Generation (RAG) dan pencarian dokumen berbasis vektor.",
          en: "Supporting orchestration toolkit for Retrieval-Augmented Generation (RAG) and semantic vector search.",
        },
        coreCapabilities: {
          id: [
            "Pemecahan dokumen (chunking), pembuatan vector embeddings, dan pencarian kemiripan konteks",
            "Perakitan rantai prompt terstruktur (LCEL) agar respons model tetap berpijak pada dokumen sumber",
            "Integrasi pemanggilan fungsi terstruktur dari kurikulum spesialisasi IBM Generative AI",
          ],
          en: [
            "Document chunking, vector embedding indexing, and top-k semantic context retrieval",
            "Composable LCEL prompt chains grounding responses in retrieved source documents",
            "Structured tool-calling workflows developed across IBM Generative AI coursework",
          ],
        },
        codeFile: "rag_pipeline.py",
        codeSnippet: `rag_chain = (\n    {"context": vector_db.as_retriever(k=4), "query": RunnablePassthrough()}\n    | ChatPromptTemplate.from_template("Jawab berdasar konteks:\\n{context}\\n\\nQ: {query}")\n    | llm\n    | StrOutputParser()\n)`,
        companions: ["python", "pytorch"],
      },
    ],
  },
];
