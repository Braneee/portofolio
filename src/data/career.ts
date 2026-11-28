import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from "@/types/portfolio";

export const careerExperiences: ExperienceItem[] = [
  {
    id: "talangmas-anugerah-semesta",
    role: {
      id: "Mobile Developer Intern",
      en: "Mobile Developer Intern",
    },
    company: "PT Talangmas Anugerah Semesta",
    location: "Cibubur, Indonesia",
    period: {
      id: "Agu 2026 – Nov 2026",
      en: "Aug 2026 – Nov 2026",
    },
    badge: {
      id: "Magang Industri · 3 Bulan",
      en: "3-Month Industry Internship",
    },
    bullets: {
      id: [
        "Menginisiasi & membangun mandiri Driver App di dalam monorepo Talang Laundry menggunakan Flutter & Riverpod berarsitektur Dual-Mode (API produksi vs Mock/Demo), lengkap dengan Order Timeline Stepper, aksi cepat Google Maps/WA, Unit & Widget Test, serta spesifikasi API_DRIVER.md.",
        "Merombak alur transaksi & loyalitas Customer App Talang Laundry: pemisahan kalkulasi keranjang kiloan vs satuan berformat IDR standar, mesin voucher/pajak/diskon (mengatasi crash checkout), dompet poin & tier membership, FCM Push Notification, pembayaran WebView, serta geolokasi alamat (Provider).",
        "Memperkuat aplikasi presensi wajah Absensio (Android Native Java) dengan pengacakan langkah Liveness Detection anti-spoofing + timer reset 5 detik, instant frame caching CameraX yang menjaga metadata rotasi EXIF saat kompresi, serta kalibrasi timeout Retrofit 60 detik.",
        "Mengembangkan modul Log Oksigen Manual & Inventaris Tabung pada SIMRS Mobile (Flutter), mencakup routing dinamis, kartu status & histori refill, perbaikan RenderFlex overflow lintas layar, serta standarisasi widget modular.",
      ],
      en: [
        "Architected a standalone Driver App inside the Talang Laundry monorepo using Flutter & Riverpod with Dual-Mode Architecture (live API vs. mock mode), order timeline stepper, Google Maps/WhatsApp quick actions, unit/widget tests, and API_DRIVER.md specs.",
        "Engineered Customer App commerce & loyalty modules: separated per-kilo vs. per-item cart engines with standardized IDR formatting, voucher/tax calculation (fixing checkout crashes), points wallet & membership tiers, FCM push notifications, WebView payments, and GPS address management (Provider).",
        "Hardened Absensio biometric attendance (Android Native Java) via randomized anti-spoofing Liveness Detection steps with a 5s reset timer, instant CameraX frame caching preserving EXIF rotation metadata, and 60s Retrofit ML timeouts.",
        "Built the Manual Oxygen Log & Cylinder Inventory module in SIMRS Mobile (Flutter), delivering dynamic drawer routing, refill history UIs, multi-screen RenderFlex overflow fixes, and standardized reusable page architecture.",
      ],
    },
    tags: [
      "Flutter",
      "Android Java",
      "Riverpod",
      "Provider",
      "CameraX",
      "FCM",
      "Retrofit",
      "Unit Testing",
    ],
    impactNote: {
      id: "Cakupan Produksi: Mengirimkan 4 aplikasi & modul lintas stack (Customer App, mandiri Driver App, biometrik Absensio Java, serta SIMRS Rumah Sakit) selama 3 bulan masa magang.",
      en: "Production Scope: Shipped 4 cross-stack mobile applications & modules (Customer App, standalone Driver App, Java biometric Absensio, and Hospital SIMRS) across a 3-month internship.",
    },
  },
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
        "Menerapkan Clean Architecture dan pola MVVM dengan state management Riverpod sehingga kode modular, bersih, dan mudah dipelihara.",
        "Membangun pipeline sinkronisasi offline-first memakai Hive DB dan Supabase agar input data di daerah terpencil minim sinyal berjalan tanpa hambatan.",
      ],
      en: [
        "Developed STPI Mobile, a cross-platform Flutter application for active tuberculosis screening and field patient tracking.",
        "Implemented Clean Architecture and MVVM patterns with Riverpod state management for a modular, maintainable codebase.",
        "Built an offline-first synchronization pipeline using Hive DB and Supabase, enabling seamless data entry in remote low-connectivity areas.",
      ],
    },
    tags: ["Flutter", "Dart", "Clean MVVM", "Riverpod", "Hive DB", "Supabase"],
    impactNote: {
      id: "Dampak Lapangan: Petugas kesehatan dapat mencatat rekaman skrining pasien secara luring penuh tanpa risiko kehilangan data saat sinyal terputus.",
      en: "Field Impact: Enabled healthcare workers to capture TB screening records completely offline with zero data loss upon reconnection.",
    },
  },
];

export const educationHistory: EducationItem[] = [
  {
    id: "udinus",
    degree: {
      id: "S1 Teknik Informatika (Sarjana Komputer)",
      en: "B.Sc. in Informatics Engineering (Computer Science)",
    },
    institution: "Universitas Dian Nuswantoro (UDINUS)",
    location: "Semarang, Indonesia",
    period: {
      id: "2023 – Sekarang · Semester 7",
      en: "2023 – Present · 7th Semester",
    },
    gpaBadge: {
      id: "IPK 3,71 / 4,00 · Dean's List",
      en: "GPA 3.71 / 4.00 · Dean's List",
    },
    focus: {
      id: "Fokus pada Rekayasa Perangkat Lunak, Pemrograman Berorientasi Objek (OOP), Struktur Data & Algoritma, Basis Data Relasional, serta Pengembangan Aplikasi Mobile & Web.",
      en: "Focused on Software Engineering, Object-Oriented Programming (OOP), Data Structures & Algorithms, Relational Databases, and Mobile & Web Development.",
    },
    tags: ["OOP", "Data Structures", "Software Eng.", "SQL", "Mobile & Web"],
    activities: [
      {
        title: "National Seminar: Web Security & Cloud",
        organizer: "DOSCOM Udinus",
        year: "2025",
      },
      {
        title: "National Seminar: Leveraging Cloud & Linux",
        organizer: "DOSCOM Udinus",
        year: "2024",
      },
    ],
  },
  {
    id: "sman2-brebes",
    degree: {
      id: "Matematika dan Ilmu Pengetahuan Alam (MIPA)",
      en: "Mathematics and Natural Sciences (MIPA)",
    },
    institution: "SMAN 02 Brebes",
    location: "Brebes, Indonesia",
    period: {
      id: "2020 – 2023",
      en: "2020 – 2023",
    },
    focus: {
      id: "Pendidikan menengah atas peminatan Matematika dan Ilmu Pengetahuan Alam di Kabupaten Brebes.",
      en: "Senior high school concentration in Mathematics and Natural Sciences in Brebes.",
    },
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: "ibm-ai-eng-pro",
    title: "IBM AI Engineering Professional Certificate",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    isFeatured: true,
    credentialType: {
      id: "Sertifikat Profesional · 13 Kursus",
      en: "Professional Certificate · 13 Courses",
    },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-professional-ibm-ai-engineering.webp",
    pdfUrl: "/sertifikat/coursera-sertif-professional-ibm-ai-engineering.pdf",
    verifyUrl: "https://coursera.org/verify/professional-cert/P7ERT5XP0XA8",
    skillsCovered: [
      "Generative AI",
      "LLMs & Transformers",
      "RAG & LangChain",
      "PyTorch",
      "TensorFlow",
    ],
  },
  {
    id: "ibm-ml-pro",
    title: "IBM Machine Learning Specialization",
    issuer: "IBM · Coursera",
    issuedDate: "Nov 2025",
    track: "ml-data",
    isFeatured: true,
    credentialType: {
      id: "Spesialisasi Profesional · 6 Kursus",
      en: "Professional Specialization · 6 Courses",
    },
    previewWebp: "/sertifikat/previews/sertifikat-ibm-machine-learning.webp",
    pdfUrl: "/sertifikat/sertifikat-ibm-machine-learning.pdf",
    verifyUrl: "https://coursera.org/verify/professional-cert/9YYGQL2BRS23",
    skillsCovered: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Feature Engineering",
    ],
  },
  {
    id: "rag-langchain-project",
    title: "Project: Generative AI Applications with RAG and LangChain",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    isFeatured: true,
    credentialType: {
      id: "Proyek Terapan AI",
      en: "Applied AI Project Certificate",
    },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-project-generative-ai-applications-with-rag-and-langchain.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-project-generative-ai-applications-with-rag-and-langchain.pdf",
    verifyUrl: "https://coursera.org/verify/M88LA4DV2PJK",
    skillsCovered: ["RAG", "LangChain", "Vector Databases", "Document QA"],
  },
  {
    id: "ml-capstone",
    title: "Machine Learning Capstone",
    issuer: "IBM · Coursera",
    issuedDate: "Nov 2025",
    track: "ml-data",
    isFeatured: true,
    credentialType: {
      id: "Proyek Capstone ML",
      en: "ML Capstone Certificate",
    },
    previewWebp: "/sertifikat/previews/coursera-materi-terakhir.webp",
    pdfUrl: "/sertifikat/coursera-materi-terakhir.pdf",
    verifyUrl: "https://coursera.org/verify/C6OMCM7NEZNT",
    skillsCovered: ["Recommender Systems", "Model Evaluation", "End-to-End ML"],
  },
  {
    id: "ai-agents-rag",
    title: "Fundamentals of AI Agents Using RAG and LangChain",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-fundamentals-of-ai-agents-using-rag-and-langchain.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-fundamentals-of-ai-agents-using-rag-and-langchain.pdf",
    verifyUrl: "https://coursera.org/verify/43UWVU5DZ44S",
    skillsCovered: ["AI Agents", "LangChain", "Prompt Chaining", "RAG"],
  },
  {
    id: "genai-adv-finetuning",
    title: "Generative AI Advance Fine-Tuning for LLMs",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-generative-ai-advance-fine-tuning-for-llms.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-generative-ai-advance-fine-tuning-for-llms.pdf",
    verifyUrl: "https://coursera.org/verify/P54CILPUU28H",
    skillsCovered: ["LoRA / QLoRA", "RLHF", "PEFT", "LLM Alignment"],
  },
  {
    id: "genai-finetuning-transformers",
    title: "Generative AI Engineering and Fine-Tuning Transformers",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-ai-engineering-and-fine-tuning-transformers.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-ai-engineering-and-fine-tuning-transformers.pdf",
    verifyUrl: "https://coursera.org/verify/J1ZCPXD568ZI",
    skillsCovered: ["Hugging Face", "Transformers", "PyTorch Fine-Tuning"],
  },
  {
    id: "genai-transformers-lm",
    title: "Generative AI Language Modeling with Transformers",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-generative-ai-language-modeling-with-transformers.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-generative-ai-language-modeling-with-transformers.pdf",
    verifyUrl: "https://coursera.org/verify/K070JIMWOCNP",
    skillsCovered: ["Self-Attention", "GPT / BERT", "Tokenization"],
  },
  {
    id: "genai-nlp-foundations",
    title: "Gen AI Foundational Models for NLP & Language Understanding",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-gen-ai-foundational-models-for-nlp-language-understanding.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-gen-ai-foundational-models-for-nlp-language-understanding.pdf",
    verifyUrl: "https://coursera.org/verify/1XZTZH6C81TM",
    skillsCovered: ["NLP", "Word Embeddings", "Neural Language Models"],
  },
  {
    id: "genai-arch-dataprep",
    title: "Generative AI and LLMs: Architecture and Data Preparation",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-generative-ai-and-llms-arhitecture-and-data-preparation.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-generative-ai-and-llms-arhitecture-and-data-preparation.pdf",
    verifyUrl: "https://coursera.org/verify/ZGN7M4HJEIRE",
    skillsCovered: ["Data Curation", "Data Loaders", "LLM Architecture"],
  },
  {
    id: "dl-pytorch",
    title: "Deep Learning with PyTorch",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-deep-learning-with-pytorch.webp",
    pdfUrl: "/sertifikat/coursera-sertif-deep-learning-with-pytorch.pdf",
    verifyUrl: "https://coursera.org/verify/LCFTD98QXRHW",
    skillsCovered: ["PyTorch", "CNNs", "Autograd", "Deep Neural Nets"],
  },
  {
    id: "dl-keras-tf",
    title: "Deep Learning with Keras and TensorFlow",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-deep-learning-with-keras-and-tensorflow.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-deep-learning-with-keras-and-tensorflow.pdf",
    verifyUrl: "https://coursera.org/verify/6LDGR0K3TVA6",
    skillsCovered: ["TensorFlow", "Keras", "Custom Layers", "Callbacks"],
  },
  {
    id: "ai-capstone-dl",
    title: "AI Capstone Project with Deep Learning",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Proyek", en: "Project Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-ai-capstone-project-with-deep-learning.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-ai-capstone-project-with-deep-learning.pdf",
    verifyUrl: "https://coursera.org/verify/W32XKB27PEIE",
    skillsCovered: ["Computer Vision", "Transfer Learning", "Model Deployment"],
  },
  {
    id: "intro-nn-pytorch",
    title: "Introduction to Neural Networks and PyTorch",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-introduction-to-neural-networks-and-pytorch.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-introduction-to-neural-networks-and-pytorch.pdf",
    verifyUrl: "https://coursera.org/verify/9A45QOT2D7FN",
    skillsCovered: ["Tensors", "Linear & Logistic Nets", "PyTorch"],
  },
  {
    id: "intro-dl-keras",
    title: "Introduction to Deep Learning & Neural Networks with Keras",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-introduction-to-deep-learning-neural-networks-with-keras.webp",
    pdfUrl:
      "/sertifikat/coursera-sertif-introduction-to-deep-learning-neural-networks-with-keras.pdf",
    verifyUrl: "https://coursera.org/verify/PT10D4GGO6S7",
    skillsCovered: ["Backpropagation", "Keras API", "Activation Functions"],
  },
  {
    id: "intro-ai",
    title: "Introduction to Artificial Intelligence (AI)",
    issuer: "IBM · Coursera",
    issuedDate: "Oct 2025",
    track: "ai-llm",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp: "/sertifikat/previews/coursera-c78jv5ox08iv.webp",
    pdfUrl: "/sertifikat/coursera-c78jv5ox08iv.pdf",
    verifyUrl: "https://coursera.org/verify/C78JV5OX08IV",
    skillsCovered: ["AI Ethics", "Neural Networks", "AI Applications"],
  },
  {
    id: "ml-with-python",
    title: "Machine Learning with Python",
    issuer: "IBM · Coursera",
    issuedDate: "Apr 2026",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertif-machine-learning-with-python.webp",
    pdfUrl: "/sertifikat/coursera-sertif-machine-learning-with-python.pdf",
    verifyUrl: "https://coursera.org/verify/ML8CTE19BZK4",
    skillsCovered: ["Scikit-Learn", "Classification", "Clustering", "Python"],
  },
  {
    id: "dl-reinforcement",
    title: "Deep Learning and Reinforcement Learning",
    issuer: "IBM · Coursera",
    issuedDate: "Nov 2025",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-materi-deep-learning-adn-reinforcement-learning.webp",
    pdfUrl:
      "/sertifikat/coursera-materi-deep-learning-adn-reinforcement-learning.pdf",
    verifyUrl: "https://coursera.org/verify/DMK1ALDQ6T6Y",
    skillsCovered: ["Q-Learning", "RNNs", "Policy Gradients"],
  },
  {
    id: "unsupervised-ml",
    title: "Unsupervised Machine Learning",
    issuer: "IBM · Coursera",
    issuedDate: "Nov 2025",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-mater-unsupervised-machine-learning.webp",
    pdfUrl: "/sertifikat/coursera-mater-unsupervised-machine-learning.pdf",
    verifyUrl: "https://coursera.org/verify/3CUY3D2TJ9L6",
    skillsCovered: ["K-Means", "PCA", "DBSCAN", "Dimensionality Reduction"],
  },
  {
    id: "supervised-classification",
    title: "Supervised Machine Learning: Classification",
    issuer: "IBM · Coursera",
    issuedDate: "Nov 2025",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertifikat-datamining-supervised-machine-learning-classification-gibran.webp",
    pdfUrl:
      "/sertifikat/coursera-sertifikat-datamining-supervised-machine-learning-classification-gibran.pdf",
    verifyUrl: "https://coursera.org/verify/IQXXLCTI9TPO",
    skillsCovered: ["Random Forest", "SVM", "KNN", "ROC-AUC"],
  },
  {
    id: "supervised-regression",
    title: "Supervised Machine Learning: Regression",
    issuer: "IBM · Coursera",
    issuedDate: "Oct 2025",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertifikat-datamining-supervised-machine-learning-regression-gibran.webp",
    pdfUrl:
      "/sertifikat/coursera-sertifikat-datamining-supervised-machine-learning-regression-gibran.pdf",
    verifyUrl: "https://coursera.org/verify/SJJI5RTLTXG4",
    skillsCovered: ["Ridge / Lasso", "Cross-Validation", "Regularization"],
  },
  {
    id: "eda-ml",
    title: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM · Coursera",
    issuedDate: "Oct 2025",
    track: "ml-data",
    credentialType: { id: "Sertifikat Kursus", en: "Course Certificate" },
    previewWebp:
      "/sertifikat/previews/coursera-sertifikat-datamining-exploratory-data-analysis-for-machine-learning-gibran.webp",
    pdfUrl:
      "/sertifikat/coursera-sertifikat-datamining-exploratory-data-analysis-for-machine-learning-gibran.pdf",
    verifyUrl: "https://coursera.org/verify/HV7QGT6TT3I2",
    skillsCovered: ["Pandas", "Hypothesis Testing", "Data Cleaning"],
  },
];
