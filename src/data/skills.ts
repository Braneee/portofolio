import type { SkillLayerItem } from "@/types/portfolio";

export const skillArchitectureLayers: SkillLayerItem[] = [
  {
    id: "tampilan",
    tierCode: "CORE FOCUS",
    title: { id: "Mobile & Modern Web", en: "Mobile & Modern Web" },
    subtitle: {
      id: "Fokus utama: pengembangan aplikasi mobile (Flutter & Java) serta antarmuka web modern",
      en: "Primary focus: cross-platform/native mobile apps (Flutter & Java) and modern web UIs",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "flutter",
        name: "Flutter",
        brandHex: "#29B6F6",
        categoryTag: {
          id: "Cross-Platform UI SDK · Impeller GPU Engine",
          en: "Cross-Platform UI SDK · Impeller GPU Engine",
        },
        techSummary: {
          id: "Toolkit UI deklaratif besutan Google yang menggambar setiap piksel langsung di atas kanvas GPU (mesin Impeller/Skia) dan dikompilasi ke kode mesin ARM native tanpa jembatan komponen OEM, menghasilkan performa animasi 60–120fps yang konsisten.",
          en: "Google's declarative UI toolkit that renders every pixel directly onto a GPU canvas (Impeller/Skia) and compiles ahead-of-time to native ARM machine code without OEM widget bridges, delivering consistent 60–120fps frame times.",
        },
        coreCapabilities: {
          id: [
            "Komposisi widget tree deklaratif, CustomPainter, & pembatasan area rebuild dengan RepaintBoundary",
            "Integrasi kanal hardware native (kamera pemindai, sensor GPS/Geolocator, & lifecycle aplikasi)",
            "Tata letak adaptif Material 3, penanganan safe-area, serta navigasi deklaratif lintas layar",
          ],
          en: [
            "Declarative widget composition, CustomPainter, & surgical rebuild isolation via RepaintBoundary",
            "Native platform-channel integration (camera scanners, GPS/Geolocator sensors, & app lifecycle)",
            "Adaptive Material 3 layouts, safe-area geometry, and multi-screen declarative routing",
          ],
        },
        codeFile: "adaptive_scaffold.dart",
        codeSnippet: `class ResponsivePane extends StatelessWidget {\n  const ResponsivePane({super.key, required this.child});\n  final Widget child;\n\n  @override\n  Widget build(BuildContext context) {\n    return LayoutBuilder(builder: (context, box) {\n      final wide = box.maxWidth >= 720;\n      return Padding(\n        padding: EdgeInsets.symmetric(horizontal: wide ? 32 : 16),\n        child: RepaintBoundary(child: child),\n      );\n    });\n  }\n}`,
        companions: ["dart", "riverpod", "hive-sqlite", "supabase"],
      },
      {
        id: "dart",
        name: "Dart",
        brandHex: "#00B4AB",
        categoryTag: {
          id: "Bahasa Pemrograman Klien · Sound Null Safety",
          en: "Compiled Client Language · Sound Null Safety",
        },
        techSummary: {
          id: "Bahasa berorientasi objek bertipe statis dengan Sound Null Safety yang menggabungkan kompilasi JIT (Stateful Hot Reload sub-detik saat pengembangan) dan kompilasi AOT ke biner mesin native, dilengkapi model konkurensi Event Loop serta Isolates.",
          en: "Statically typed object-oriented language with Sound Null Safety combining JIT compilation (sub-second Stateful Hot Reload) and AOT native machine-code compilation, backed by non-blocking Event Loops and memory-isolated Isolates.",
        },
        coreCapabilities: {
          id: [
            "Pemrograman asinkron non-blocking menggunakan Future, Stream, async* generator, & Isolates",
            "Pemodelan domain imutabel dengan sealed class, pattern matching (Dart 3), & ekstensi tipe",
            "Serialisasi JSON bertipe aman, penanganan eksepsi terstruktur, & manajemen memori bebas null",
          ],
          en: [
            "Non-blocking asynchronous pipelines using Futures, Streams, async* generators, & Isolates",
            "Immutable domain modeling with Dart 3 sealed classes, exhaustive pattern matching, & type extensions",
            "Type-safe JSON serialization, structured error handling, and sound null-safe memory guarantees",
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
          id: "Android Native Platform · CameraX & Retrofit",
          en: "Android Native Platform · CameraX & Retrofit",
        },
        techSummary: {
          id: "Pengembangan aplikasi Android native berorientasi objek langsung di atas Android SDK dan runtime ART, memberikan kontrol presisi terhadap siklus hidup Activity/Fragment, pipeline frame kamera real-time (CameraX), serta jaringan HTTP (Retrofit/OkHttp).",
          en: "Object-oriented native Android engineering built directly on the Android SDK and ART runtime, providing low-level control over Activity/Fragment lifecycles, real-time CameraX image analysis pipelines, and typed Retrofit/OkHttp networking.",
        },
        coreCapabilities: {
          id: [
            "Akuisisi frame kamera real-time dengan CameraX, caching buffer citra, & pelestarian metadata orientasi EXIF",
            "Perancangan state machine interaktif (pengacakan tantangan Liveness anti-spoofing & timer reset otomatis)",
            "Integrasi REST client bertipe ketat memakai Retrofit/OkHttp (konfigurasi timeout inferensi & parsing JSON error)",
          ],
          en: [
            "Real-time CameraX frame acquisition, instant buffer caching, & EXIF rotation metadata preservation",
            "Interactive anti-spoofing Liveness challenge state machines with randomized prompts and inactivity timers",
            "Resilient REST networking with Retrofit/OkHttp custom timeouts and structured error-body parsing",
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
          id: "Manajemen State Reaktif & Clean Architecture",
          en: "Reactive State Graph & Clean Architecture",
        },
        techSummary: {
          id: "Kerangka kerja injeksi dependensi dan manajemen state reaktif yang aman pada waktu kompilasi (compile-safe) tanpa ketergantungan pada BuildContext, dipadukan dengan pola MVVM & Clean Architecture untuk memisahkan UI dari logika bisnis.",
          en: "Compile-safe reactive caching and dependency-injection graph decoupled from Flutter's BuildContext, paired with MVVM & Clean Architecture to enforce strict boundaries between UI, Domain, and Data layers.",
        },
        coreCapabilities: {
          id: [
            "Pengelolaan state asinkron memakai AsyncNotifier, FutureProvider, & autoDispose lifecycle",
            "Pemisahan tegas lapisan Presentation (ViewModel), Domain (UseCase/Entity), & Data (Repository)",
            "Injeksi dependensi modular untuk pengujian unit (mocking repository) tanpa menyentuh widget",
          ],
          en: [
            "Asynchronous state orchestration with AsyncNotifier, FutureProvider, & autoDispose lifecycles",
            "Strict separation of Presentation (ViewModel), Domain (UseCase/Entity), & Data (Repository) layers",
            "Constructor/provider dependency injection enabling isolated unit testing with mocked repositories",
          ],
        },
        codeFile: "session_notifier.dart",
        codeSnippet: `final sessionProvider =\n    AsyncNotifierProvider.autoDispose<SessionVm, UserSession>(SessionVm.new);\n\nclass SessionVm extends AutoDisposeAsyncNotifier<UserSession> {\n  @override\n  Future<UserSession> build() => ref.watch(authRepoProvider).current();\n}`,
        companions: ["flutter", "dart", "hive-sqlite", "supabase"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        brandHex: "var(--ink)",
        categoryTag: {
          id: "Framework Web Full-Stack · React App Router",
          en: "Full-Stack Web Framework · React App Router",
        },
        techSummary: {
          id: "Framework React produksi berbasis App Router yang menyatukan React Server Components (RSC), Static Site Generation (SSG), Server-Side Rendering (SSR), dan optimasi aset otomatis untuk waktu muat awal yang sangat ringan.",
          en: "Production React framework built on the App Router unifying React Server Components (RSC), Static Site Generation (SSG), streaming SSR, and automatic code-splitting for minimal client JavaScript payloads.",
        },
        coreCapabilities: {
          id: [
            "Arsitektur hibrida Server Components & Client Islands untuk menekan ukuran bundle JavaScript",
            "Pre-rendering halaman statis, metadata SEO terstruktur, & pemisahan kode otomatis per rute",
            "Optimasi pemuatan font, gambar modern (WebP/AVIF), & tree-shaking pustaka ikon skala besar",
          ],
          en: [
            "Hybrid Server Components & Client Islands architecture minimizing client hydration overhead",
            "Static route pre-rendering, structured SEO metadata APIs, & automatic per-route code splitting",
            "Zero-CLS font loading, modern image pipelines, & aggressive package import tree-shaking",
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
          id: "Pustaka Antarmuka Deklaratif · Virtual DOM & Hooks",
          en: "Declarative UI Library · Concurrent Rendering & Hooks",
        },
        techSummary: {
          id: "Pustaka antarmuka berbasis komponen deklaratif yang menyinkronkan state aplikasi ke DOM secara efisien melalui rekonsiliasi Fiber, komposisi Custom Hooks, dan isolasi alur data satu arah (unidirectional data flow).",
          en: "Component-driven UI library synchronizing application state to the DOM via Fiber reconciliation, composable Hooks, Portals, and predictable unidirectional data flow.",
        },
        coreCapabilities: {
          id: [
            "Perancangan Custom Hooks modular, Context API, & optimasi render dengan useMemo/useCallback",
            "Sinkronisasi sistem eksternal (Canvas 2D, ResizeObserver, IntersectionObserver) via siklus useEffect",
            "Manajemen aksesibilitas interaktif (fokus keyboard, ARIA, & rendering modal lintas DOM via Portal)",
          ],
          en: [
            "Composable Custom Hooks, Context state providers, & render memoization via useMemo/useCallback",
            "External browser API synchronization (Canvas 2D, ResizeObserver, IntersectionObserver) in useEffect",
            "Accessible interactive primitives (keyboard navigation, ARIA semantics, & DOM Portals)",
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
          id: "Superset JavaScript Bertipe Statis",
          en: "Statically Typed JavaScript Superset",
        },
        techSummary: {
          id: "Superset JavaScript dengan sistem tipe struktural tingkat lanjut yang menangkap kesalahan kontrak data, null reference, dan ketidakcocokan antarmuka pada tahap kompilasi sebelum kode dijalankan di produksi.",
          en: "Structural static type system over JavaScript catching schema mismatches, unhandled edge cases, and null dereferences at compile time with zero runtime overhead.",
        },
        coreCapabilities: {
          id: [
            "Pemodelan state presisi menggunakan Discriminated Unions, Generics, & Type Narrowing",
            "Transformasi tipe utilitas (Record, Pick, Omit, Readonly) & inferensi tipe otomatis yang ketat",
            "Kontrak skema ujung-ke-ujung antara respons REST API, repositori data, dan props komponen UI",
          ],
          en: [
            "Impossible-state elimination via Discriminated Unions, Generics, & exhaustive Type Narrowing",
            "Utility type transformations (Record, Pick, Omit, Readonly) & strict compiler flag enforcement",
            "End-to-end type contracts bridging API payloads, data repositories, and UI component props",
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
          id: "Utility-First CSS Engine & Design Tokens",
          en: "Utility-First CSS Engine & Design Tokens",
        },
        techSummary: {
          id: "Kerangka kerja CSS berbasis kelas utilitas atomik yang dikompilasi secara statis hanya untuk kelas yang terpakai, memadukan kecepatan penyusunan antarmuka responsif dengan konsistensi variabel token desain (CSS Custom Properties).",
          en: "Build-time atomic CSS engine generating minimal stylesheets by scanning used utilities, uniting rapid responsive layout composition with strict CSS Custom Property design tokens.",
        },
        coreCapabilities: {
          id: [
            "Arsitektur tema ganda (Dark/Light) berbasis CSS variables tanpa duplikasi stylesheet besar",
            "Grid responsif mobile-first (CSS Grid, Flexbox, container queries, & tipografi proporsional clamp)",
            "Transisi mikro terakselerasi GPU serta dukungan penuh preferensi aksesibilitas reduced-motion",
          ],
          en: [
            "Zero-flicker Dark/Light theming driven by semantic CSS Custom Properties",
            "Mobile-first CSS Grid/Flexbox choreography, fluid clamp() typography, & responsive breakpoints",
            "GPU-composited micro-transitions respecting prefers-reduced-motion accessibility queries",
          ],
        },
        codeFile: "tokens.css",
        codeSnippet: `:root {\n  --surface: rgba(255, 255, 255, 0.06);\n  --border-subtle: rgba(233, 236, 251, 0.12);\n}\n.card-shell {\n  background: var(--surface);\n  box-shadow: inset 0 0 0 1px var(--border-subtle);\n}`,
        companions: ["nextjs", "react", "laravel"],
      },
    ],
  },
  {
    id: "logika",
    tierCode: "WEB & API",
    title: { id: "Web Frameworks & Integrasi API", en: "Web Frameworks & API Integration" },
    subtitle: {
      id: "Kerangka kerja aplikasi web full-stack dan integrasi layanan pendukung",
      en: "Full-stack web application frameworks and supporting service integration",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "laravel",
        name: "Laravel 11",
        brandHex: "#FF2D20",
        categoryTag: {
          id: "Framework Web & REST API PHP Ekspresif",
          en: "Full-Stack PHP & REST API Framework",
        },
        techSummary: {
          id: "Framework backend PHP modern berarsitektur MVC dengan Service Container injeksi dependensi yang kuat, Eloquent ActiveRecord ORM, sistem antrean job bawaan, serta ekosistem keamanan terintegrasi untuk aplikasi skala enterprise.",
          en: "Modern PHP backend framework built around a powerful IoC Service Container, Eloquent ORM, middleware pipelines, background job queues, and first-party authentication security.",
        },
        coreCapabilities: {
          id: [
            "Perancangan RESTful API & aplikasi monolitik modular dengan Eloquent ORM dan pencegahan N+1 query",
            "Keamanan otentikasi token (Sanctum), otorisasi Role-Based Access Control (Gate/Policy/Middleware)",
            "Penanganan transaksi database atomik, validasi FormRequest, webhook eksternal, & FilamentPHP",
          ],
          en: [
            "Modular RESTful APIs & MVC apps with Eloquent ORM relationships and eager-loading optimization",
            "Token authentication (Sanctum) & multi-role RBAC authorization via Policies and Middleware",
            "Atomic DB transactions, FormRequest validation, signed payment webhooks, & FilamentPHP panels",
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
          id: "Bahasa Pemrograman Server-Side · PHP 8+ JIT",
          en: "Server-Side Scripting Runtime · PHP 8+ Typed",
        },
        techSummary: {
          id: "Bahasa pemrograman sisi server matang yang pada generasi PHP 8+ menghadirkan sistem deklarasi tipe ketat (strict_types), union types, attributes, enum, dan kompilator JIT dengan siklus eksekusi stateless per-request yang andal.",
          en: "Battle-tested server-side language modernized in PHP 8+ with strict type declarations, enums, readonly properties, attributes, and JIT compilation over an isolated share-nothing request lifecycle.",
        },
        coreCapabilities: {
          id: [
            "Penulisan OOP bersih berbasis PHP 8+ (strict_types, Backed Enum, Readonly Class, & Interface)",
            "Integrasi REST client antar-layanan, verifikasi signature HMAC webhook, & pemrosesan payload JSON",
            "Pengelolaan eksepsi terpusat, penguncian baris transaksi SQL (pessimistic locking), & sanitasi input",
          ],
          en: [
            "Clean object-oriented design leveraging PHP 8+ strict_types, Backed Enums, & Readonly classes",
            "Inter-service HTTP clients, cryptographic HMAC webhook verification, & JSON stream parsing",
            "Centralized exception handling, pessimistic SQL row locking, & strict input sanitization",
          ],
        },
        codeFile: "SignatureVerifier.php",
        codeSnippet: `declare(strict_types=1);\n\nfinal readonly class SignatureVerifier {\n  public function isValid(string $orderId, string $code, string $gross, string $sig): bool {\n    $hash = hash('sha512', $orderId . $code . $gross . $this->serverKey);\n    return hash_equals($hash, $sig);\n  }\n}`,
        companions: ["laravel", "mysql"],
      },
      {
        id: "django",
        name: "Django REST",
        brandHex: "#10B981",
        categoryTag: {
          id: "High-Security Python Web & API Toolkit",
          en: "High-Security Python Web & API Toolkit",
        },
        techSummary: {
          id: "Kombinasi Django dan Django REST Framework (DRF) yang menyediakan lapisan serialisasi skema ketat, ORM relasional tangguh, proteksi keamanan berlapis (CSRF/SQLi/XSS), serta autentikasi JWT/Token siap produksi.",
          en: "Python web and API toolkit pairing Django's battle-hardened ORM and security stack with DRF's declarative serializers, viewsets, throttling, and token/JWT authentication.",
        },
        coreCapabilities: {
          id: [
            "Serialisasi & validasi payload kompleks memakai ModelSerializer, ViewSet, & custom permission",
            "Optimasi kueri ORM menggunakan select_related, prefetch_related, & pengindeksan migrasi skema",
            "Pembatasan laju trafik (rate throttling), pagination kursor/halaman, & delegasi task ke Celery",
          ],
          en: [
            "Declarative payload validation & transformation via ModelSerializers, APIViews, & permissions",
            "ORM query optimization with select_related, prefetch_related, & zero-downtime schema migrations",
            "Endpoint rate throttling, cursor pagination, & non-blocking task delegation to Celery workers",
          ],
        },
        codeFile: "serializers.py",
        codeSnippet: `class EnrollmentSerializer(serializers.ModelSerializer):\n    student_name = serializers.CharField(source="student.full_name", read_only=True)\n\n    class Meta:\n        model = Enrollment\n        fields = ("id", "course", "student_name", "status", "created_at")`,
        companions: ["python", "celery", "rabbitmq", "postgresql", "redis", "docker"],
      },
      {
        id: "flask",
        name: "Flask",
        brandHex: "#38BDF8",
        categoryTag: {
          id: "Micro-Framework WSGI Python Ringan",
          en: "Lightweight Python WSGI Microframework",
        },
        techSummary: {
          id: "Micro-framework web Python berdesain minimalis dan bebas beban bawaan berlebih, sangat ideal untuk membungkus model Machine Learning/Computer Vision menjadi layanan microservice HTTP yang terisolasi dan cepat.",
          en: "Minimalist, unopinionated Python microframework ideal for wrapping compute-heavy Machine Learning and Computer Vision models into isolated, low-overhead HTTP microservices.",
        },
        coreCapabilities: {
          id: [
            "Penyusunan endpoint REST microservice terisolasi dengan pemuatan model AI satu kali di memori",
            "Pemrosesan multipart citra/dokumen biner in-memory tanpa penulisan disk sementara yang lambat",
            "Struktur modular berbasis Blueprint, validasi skema request, & komunikasi internal antar-backend",
          ],
          en: [
            "Stateless inference endpoints pre-loading ML weights once in worker memory at startup",
            "In-memory multipart image/binary buffer processing avoiding costly temporary disk I/O",
            "Modular Blueprint routing, structured JSON error envelopes, & internal service-to-service APIs",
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
          id: "Bahasa Pemrograman Backend, Data & AI",
          en: "Backend, Data Science & AI Core Language",
        },
        techSummary: {
          id: "Bahasa pemrograman multiparadigma berproduktivitas tinggi yang menjadi tulang punggung komputasi ilmiah, kecerdasan buatan (NumPy/PyTorch/Scikit-learn), serta otomasi layanan backend modern bertipe anotasi (Type Hints).",
          en: "High-productivity multiparadigm language serving as the universal backbone for scientific computing, deep learning (NumPy/PyTorch/Scikit-learn), and modern type-annotated backend services.",
        },
        coreCapabilities: {
          id: [
            "Komputasi vektor & matriks terakselerasi C menggunakan NumPy, Pandas, serta Scikit-learn",
            "Penulisan kode bersih dengan Python Type Hints, dataclasses/Pydantic, generator, & context manager",
            "Otomasi pemrosesan data, orkestrasi worker asinkron, & integrasi pustaka Deep Learning/LLM",
          ],
          en: [
            "Vectorized numerical & tabular pipelines powered by NumPy, Pandas, and Scikit-learn",
            "Maintainable architecture with static Type Hints, dataclasses, generators, & context managers",
            "End-to-end glue bridging backend REST services, background workers, and AI/LLM inference",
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
          id: "Distributed Task Queue & Worker Pool",
          en: "Distributed Task Queue & Worker Pool",
        },
        techSummary: {
          id: "Mesin antrean tugas terdistribusi (Distributed Task Queue) untuk mengeksekusi operasi berat secara asinkron di luar siklus request-response HTTP menggunakan kumpulan worker paralel, retry eksponensial, dan penjadwalan Celery Beat.",
          en: "Distributed asynchronous task queue offloading CPU- or I/O-intensive jobs out of the HTTP request cycle across concurrent worker pools with exponential backoff retries and scheduled Beat cron jobs.",
        },
        coreCapabilities: {
          id: [
            "Dekorator task idempoten dengan kebijakan autoretry, exponential backoff, & batas waktu eksekusi",
            "Pemisahan jalur antrean prioritas (dedicated routing queues) agar job lambat tidak memblokir job cepat",
            "Orkestrasi alur kerja kompleks menggunakan primitif Canvas (chain, group, & chord)",
          ],
          en: [
            "Idempotent task design with automatic retries, exponential backoff, & hard/soft time limits",
            "Dedicated priority queue routing preventing heavy batch jobs from starving real-time tasks",
            "Multi-step distributed workflows composed via Celery Canvas primitives (chain, group, chord)",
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
          id: "Message Broker Enterprise · Protokol AMQP",
          en: "Enterprise Message Broker · AMQP Protocol",
        },
        techSummary: {
          id: "Message broker berstandar protokol AMQP 0-9-1 yang menjamin keandalan pengiriman pesan antar-layanan terdistribusi melalui topologi Exchange, antrean persisten di disk, konfirmasi ACK konsumen, dan Dead-Letter Exchange.",
          en: "AMQP message broker guaranteeing decoupled, fault-tolerant delivery between distributed producers and consumers via flexible Exchanges, durable queues, consumer ACKs, and Dead-Letter routing.",
        },
        coreCapabilities: {
          id: [
            "Perutean pesan terarah menggunakan Direct, Topic, dan Fanout Exchange antar worker",
            "Jaminan durabilitas pesan (persistent delivery + manual ACK) agar antrean aman saat proses restart",
            "Pengendalian tekanan beban (prefetch limit / backpressure) & isolasi pesan gagal ke Dead-Letter Queue",
          ],
          en: [
            "Flexible message routing topologies across Direct, Topic, and Fanout Exchanges",
            "At-least-once delivery durability via persistent messages and late consumer acknowledgments",
            "Worker backpressure tuning (QoS prefetch counts) & failed-payload isolation in Dead-Letter Queues",
          ],
        },
        codeFile: "broker_topology.py",
        codeSnippet: `CELERY_TASK_ACKS_LATE = True\nCELERY_WORKER_PREFETCH_MULTIPLIER = 1\nCELERY_TASK_QUEUES = (\n    Queue("high_priority", routing_key="prio.high"),\n    Queue("batch_pdf", routing_key="batch.pdf"),\n)`,
        companions: ["celery", "django", "docker"],
      },
      {
        id: "docker",
        name: "Docker",
        brandHex: "#2496ED",
        categoryTag: {
          id: "Platform Kontainerisasi & Orkestrasi Layanan",
          en: "OS-Level Containerization & Service Compose",
        },
        techSummary: {
          id: "Platform kontainerisasi ringan berbasis isolasi namespace dan cgroups Linux yang mengemas kode aplikasi beserta seluruh dependensi sistemnya ke dalam image deterministik yang berjalan identik di lokal maupun server produksi.",
          en: "Container runtime isolating applications and system dependencies via Linux namespaces and cgroups into reproducible, immutable images that run identically from laptop to production.",
        },
        coreCapabilities: {
          id: [
            "Penyusunan multi-stage Dockerfile berukuran ramping dengan user non-root & caching layer optimal",
            "Orkestrasi multi-layanan (API, worker, broker, database) dalam jaringan internal Docker Compose",
            "Konfigurasi healthcheck antar-kontainer, named volumes persisten, & isolasi environment variables",
          ],
          en: [
            "Slim multi-stage Dockerfiles optimizing layer cache reuse and non-root runtime security",
            "Multi-container topology orchestration (API, workers, brokers, DBs) via Docker Compose networks",
            "Service dependency healthchecks, persistent named volumes, & strict environment secret injection",
          ],
        },
        codeFile: "Dockerfile",
        codeSnippet: `FROM python:3.12-slim AS runtime\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER 1001`,
        companions: ["django", "celery", "rabbitmq", "postgresql", "redis"],
      },
    ],
  },
  {
    id: "data",
    tierCode: "SUPPORTING",
    title: { id: "Penyimpanan Lokal, Cloud & Pendukung", en: "Local Storage, Cloud & Supporting Tools" },
    subtitle: {
      id: "Persistensi perangkat mobile, sinkronisasi cloud & kakas pendukung aplikasi",
      en: "On-device mobile persistence, cloud sync & supporting application tools",
    },
    surfaceCssVar: "var(--glass)",
    skills: [
      {
        id: "supabase",
        name: "Supabase",
        brandHex: "#10B981",
        categoryTag: {
          id: "Backend-as-a-Service · Managed PostgreSQL",
          en: "Open-Source BaaS · Managed PostgreSQL",
        },
        techSummary: {
          id: "Platform cloud open-source berbasis PostgreSQL murni yang menyediakan REST/GraphQL API otomatis (PostgREST), autentikasi JWT, keamanan baris data (Row-Level Security), langganan WebSocket real-time, serta penyimpanan objek.",
          en: "Open-source cloud platform built directly on dedicated PostgreSQL instances, pairing auto-generated PostgREST APIs, JWT Auth, Row-Level Security (RLS), Realtime CDC streams, and Object Storage.",
        },
        coreCapabilities: {
          id: [
            "Kebijakan keamanan tingkat baris (PostgreSQL Row-Level Security / RLS) berbasis identitas JWT",
            "Operasi batch upsert idempoten untuk sinkronisasi rekonsiliasi data dari perangkat mobile offline",
            "Integrasi Supabase Auth, Edge/RPC PostgreSQL Functions, & manajemen bucket media terproteksi",
          ],
          en: [
            "Fine-grained PostgreSQL Row-Level Security (RLS) policies tied directly to JWT user claims",
            "Idempotent batch upserts reconciling queued offline mutations from mobile clients",
            "Supabase Auth session flows, server-side RPC functions, & access-controlled Storage buckets",
          ],
        },
        codeFile: "rls_policy.sql",
        codeSnippet: `ALTER TABLE field_records ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY "officer_own_region_records"\nON field_records FOR ALL\nUSING (auth.uid() = officer_id);`,
        companions: ["postgresql", "flutter", "riverpod", "hive-sqlite"],
      },
      {
        id: "firebase",
        name: "Firebase & FCM",
        brandHex: "#FFCA28",
        categoryTag: {
          id: "Cloud Push Messaging · Android & iOS",
          en: "Cloud Push Messaging · Android & iOS",
        },
        techSummary: {
          id: "Infrastruktur pengiriman pesan lintas platform (Firebase Cloud Messaging) yang menjaga saluran persisten berdaya rendah ke perangkat Android dan APNs iOS untuk notifikasi transaksi real-time baik saat aplikasi aktif (foreground) maupun tertutup.",
          en: "Cross-platform cloud messaging infrastructure maintaining low-power persistent sockets to Android and iOS APNs for reliable real-time push delivery across foreground, background, and terminated app states.",
        },
        coreCapabilities: {
          id: [
            "Siklus manajemen token perangkat FCM, langganan topik (topic subscription), & payload data-message",
            "Penanganan notifikasi lintas state (foreground local banner via flutter_local_notifications & deep-link tap)",
            "Konfigurasi kanal prioritas notifikasi Android (NotificationChannel) & izin runtime iOS/Android 13+",
          ],
          en: [
            "Device FCM token lifecycle sync, topic subscriptions, & structured data-message routing",
            "Foreground local notification banners (flutter_local_notifications) & deep-link payload navigation",
            "High-priority Android NotificationChannels & iOS/Android 13+ runtime permission orchestration",
          ],
        },
        codeFile: "fcm_handler.dart",
        codeSnippet: `FirebaseMessaging.onMessage.listen((RemoteMessage msg) {\n  final notif = msg.notification;\n  if (notif != null) {\n    localNotifPlugin.show(notif.hashCode, notif.title, notif.body, highPriorityChannel);\n  }\n});`,
        companions: ["flutter", "dart", "riverpod", "java"],
      },
      {
        id: "hive-sqlite",
        name: "SQLite & Hive DB",
        brandHex: "#0EA5E9",
        categoryTag: {
          id: "Embedded On-Device SQL & Key-Value Engines",
          en: "Embedded On-Device SQL & Key-Value Engines",
        },
        techSummary: {
          id: "Duo mesin penyimpanan tertanam langsung di perangkat (on-device): SQLite menyediakan basis data relasional SQL ACID penuh dalam satu berkas lokal, sementara Hive menawarkan penyimpanan key-value biner berkecepatan tinggi di Dart.",
          en: "Embedded on-device persistence engines: SQLite delivers full ACID relational SQL queries inside a single local file, while Hive provides ultra-fast binary key-value box storage for Dart.",
        },
        coreCapabilities: {
          id: [
            "Arsitektur Offline-First (baca/tulis lokal sub-milidetik tetap jalan 100% tanpa sinyal internet)",
            "Pencarian terindeks cepat di SQLite (sqflite) & antrean mutasi sinkronisasi (outbox pattern) di Hive",
            "Migrasi skema tabel lokal bertahap serta manajemen transaksi batch bebas korupsi data",
          ],
          en: [
            "Offline-First persistence guaranteeing sub-millisecond reads/writes with zero network connectivity",
            "Indexed local SQL lookups (sqflite) & durable sync-outbox mutation queues in binary Hive boxes",
            "Versioned on-device schema migrations and atomic batch writes preventing local corruption",
          ],
        },
        codeFile: "local_outbox_dao.dart",
        codeSnippet: `Future<void> enqueueMutation(Database db, Map<String, Object?> row) async {\n  await db.transaction((txn) async {\n    await txn.insert('local_items', row, conflictAlgorithm: ConflictAlgorithm.replace);\n    await txn.insert('sync_outbox', {'entity_id': row['id'], 'synced': 0});\n  });\n}`,
        companions: ["flutter", "dart", "riverpod", "supabase"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        brandHex: "#3B82F6",
        categoryTag: {
          id: "Enterprise Object-Relational SQL Database",
          en: "Enterprise Object-Relational SQL Database",
        },
        techSummary: {
          id: "Sistem basis data objek-relasional open-source berstandar ACID ketat dengan arsitektur konkurensi MVCC (pembaca tidak memblokir penulis), perencana kueri cerdas, pengindeksan B-Tree/GIN/Partial, serta tipe JSONB native.",
          en: "ACID-compliant object-relational database engineered with Multi-Version Concurrency Control (MVCC), advanced B-Tree/GIN/partial indexing, window functions, and native binary JSONB storage.",
        },
        coreCapabilities: {
          id: [
            "Pemodelan skema relasional ternormalisasi, foreign key constraints, & tipe data hibrida JSONB",
            "Optimasi performa baca memakai Composite/Partial Index serta analisis rencana eksekusi EXPLAIN",
            "Kontrol konkurensi transaksi tingkat tinggi (MVCC) untuk beban baca-tulis simultan tanpa deadlock",
          ],
          en: [
            "Normalized relational modeling, strict referential integrity, & hybrid structured JSONB columns",
            "Query latency tuning via Composite/Partial indexes and EXPLAIN ANALYZE execution plans",
            "High-concurrency MVCC transaction isolation handling simultaneous read/write workloads cleanly",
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
          id: "Relational Database Management System · InnoDB",
          en: "Relational Database Management System · InnoDB",
        },
        techSummary: {
          id: "Basis data relasional populer bermesin penyimpanan InnoDB yang mengutamakan kecepatan pembacaan OLTP, clustered primary-key index, penguncian level baris (row-level locking), serta fungsi kalkulasi koordinat geospasial bawaan.",
          en: "Widely deployed RDBMS powered by the InnoDB storage engine featuring clustered primary-key indexes, row-level ACID locking, fast OLTP read throughput, and built-in spatial geometry functions.",
        },
        coreCapabilities: {
          id: [
            "Perancangan tabel InnoDB dengan clustered index optimal, relasi JOIN kompleks, & agregasi laporan",
            "Perhitungan jarak radius bumi langsung di SQL memakai fungsi geospasial ST_Distance_Sphere",
            "Keamanan transaksi finansial/medis dengan isolasi InnoDB & row locking (SELECT ... FOR UPDATE)",
          ],
          en: [
            "InnoDB schema design with clustered primary keys, multi-table JOINs, & reporting aggregations",
            "Earth-surface radius filtering directly in SQL using spatial ST_Distance_Sphere functions",
            "Transactional consistency using InnoDB isolation levels and SELECT ... FOR UPDATE row locks",
          ],
        },
        codeFile: "spatial_radius.sql",
        codeSnippet: `SELECT id, name,\n  ST_Distance_Sphere(POINT(lng, lat), POINT(:uLng, :uLat)) AS distance_m\nFROM vendors\nWHERE is_active = 1\nHAVING distance_m <= 5000\nORDER BY distance_m ASC;`,
        companions: ["laravel", "php", "flask"],
      },
      {
        id: "redis",
        name: "Redis & MongoDB",
        brandHex: "#EF4444",
        categoryTag: {
          id: "In-Memory Key-Value Store & Document NoSQL",
          en: "In-Memory Key-Value Store & Document NoSQL",
        },
        techSummary: {
          id: "Kombinasi penyimpanan non-relasional berkecepatan tinggi: Redis menyimpan struktur data langsung di RAM untuk respons sub-milidetik, caching, dan state task worker; MongoDB menyimpan dokumen BSON berskema fleksibel.",
          en: "High-throughput NoSQL duo: Redis holds data structures in RAM for sub-millisecond caching, rate-limiting, and worker result states; MongoDB stores flexible, nested BSON documents.",
        },
        coreCapabilities: {
          id: [
            "Strategi Cache-Aside dengan kedaluwarsa TTL terukur untuk memangkas beban baca database utama",
            "Penyimpanan result backend worker asinkron, penghitung atomik rate-limit, & manajemen sesi cepat",
            "Penyimpanan log aktivitas dan dokumen bersarang dinamis (schema-less BSON) di MongoDB",
          ],
          en: [
            "Cache-Aside invalidation & TTL strategies offloading repetitive reads from primary SQL stores",
            "Atomic rate-limit counters, ephemeral session storage, & Celery task-state result backends",
            "Flexible nested BSON document persistence and high-write event logging in MongoDB",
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
          id: "Deep Learning Tensor Framework & Face Biometrics",
          en: "Deep Learning Tensor Framework & Face Biometrics",
        },
        techSummary: {
          id: "Framework Deep Learning berbasis grafik komputasi dinamis (autograd tensor) dipadukan dengan arsitektur CNN Additive Angular Margin Loss (ArcFace) untuk memetakan citra wajah ke ruang vektor hipersferis berdimensi 512.",
          en: "Dynamic-graph deep learning tensor framework paired with Additive Angular Margin Loss (ArcFace) CNNs projecting facial imagery into highly discriminative 512-dimensional hyperspherical embeddings.",
        },
        coreCapabilities: {
          id: [
            "Pelatihan jaringan saraf tiruan (CNN/MLP), fine-tuning transfer learning, & optimasi gradien",
            "Deteksi wajah (RetinaFace) & ekstraksi representasi vektor biometrik 512-dimensi dengan ArcFace",
            "Pencocokan kemiripan metrik sudut (Cosine Similarity / Euclidean L2) & kalibrasi threshold FAR/FRR",
          ],
          en: [
            "Neural network training loops, transfer learning fine-tuning, & autograd tensor operations",
            "Face alignment (RetinaFace) & 512-D biometric feature vector extraction via ArcFace backbones",
            "Metric-space matching with Cosine Similarity / L2 distance & ROC threshold calibration",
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
          id: "Orkestrasi LLM, Vector Search & Agen AI",
          en: "LLM Orchestration, Vector Search & AI Agents",
        },
        techSummary: {
          id: "Kerangka kerja orkestrasi Large Language Model (LLM) dan arsitektur Retrieval-Augmented Generation (RAG) yang menghubungkan model bahasa dengan basis data vektor eksternal dan pemanggilan alat (tool-calling) agar jawaban akurat dan faktual.",
          en: "LLM orchestration framework and Retrieval-Augmented Generation (RAG) architecture grounding generative models in external vector knowledge bases and structured tool-calling workflows.",
        },
        coreCapabilities: {
          id: [
            "Pipeline pengindeksan dokumen: semantic chunking, pembuatan vector embeddings, & similarity search",
            "Penyusunan rantai deklaratif LCEL (PromptTemplate, Retriever, OutputParser) untuk menekan halusinasi",
            "Perancangan agen otonom berbasis penalaran bertahap (ReAct / tool-calling) di atas data privat",
          ],
          en: [
            "Document ingestion pipelines: semantic chunking, dense vector embeddings, & top-k retrieval",
            "Composable LCEL chains (PromptTemplate, Retriever, OutputParser) minimizing model hallucination",
            "Tool-calling agent workflows reasoning over domain-specific documents and structured APIs",
          ],
        },
        codeFile: "rag_pipeline.py",
        codeSnippet: `rag_chain = (\n    {"context": vector_db.as_retriever(k=4), "query": RunnablePassthrough()}\n    | ChatPromptTemplate.from_template("Jawab berdasar konteks:\\n{context}\\n\\nQ: {query}")\n    | llm\n    | StrOutputParser()\n)`,
        companions: ["python", "pytorch"],
      },
    ],
  },
];
