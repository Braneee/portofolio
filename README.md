# Portofolio Gibran Rais Hilmy Iskandar

Website portofolio dwibahasa (`ID` / `EN`) bergaya **Mobile-Native Web Experience** untuk **Gibran Rais Hilmy Iskandar** (Mobile, Backend & Full-Stack Developer — Brebes, Indonesia), dibangun menggunakan **Next.js (App Router SSG)**, **TypeScript**, **Tailwind CSS v4**, dan **Motion**.

## Fitur Utama

- **Data Autentik & Unduh CV Langsung**: Memuat profil, pengalaman magang di Decodes Media, pendidikan S1 Teknik Informatika UDINUS (IPK 3,68/4,00 — *Dean's List*), 6 proyek asli beserta tautan repositori GitHub, sertifikasi IBM AI & Machine Learning, serta unduhan langsung berkas `public/cv/CV-Gibran-Rais-Hilmy-Iskandar.pdf`.
- **Dwibahasa Instan (`ID` / `EN`) & Tema Ambient Gelap/Terang**: Seluruh teks antarmuka, deskripsi studi kasus, keahlian, karier, hingga opsi pengembang mendukung Bahasa Indonesia dan Bahasa Inggris dengan persistensi `localStorage`.
- **6 Proyek Interaktif + Material 3 Case Study Bottom Sheet**: Filter kategori proyek (*Mobile*, *Backend & Web*, *AI & Microservices*), simulasi layar ponsel sinkron, dan *Bottom Sheet* / Dialog Studi Kasus mendalam.
- **Standar Rekayasa Mobile & Sistem**: Menampilkan *Engineering Vitals* (*Offline-First Sync*, *Clean MVVM*, *6 Sistem*, *IPK 3,68 & 3 Sertifikasi IBM*).
- **Kontak Terarah untuk HRD**: Tautan LinkedIn dan GitHub di bilah atas, unduhan langsung CV PDF (yang memuat kontak email resmi), pintasan WhatsApp langsung, komposer pesan cepat, serta *Easter Egg* **7 ketukan Nomor build** yang membuka sakelar **Tampilkan batas tata letak** (*Show layout bounds*).

## Struktur Data Konten (`Single Source of Truth`)

- `src/data/profile.ts` — Profil utama, kontak, tautan ekosistem, *hero slides*, dan *engineering vitals*.
- `src/data/projects.ts` — Ke-6 proyek beserta layar simulasi dan studi kasus arsitekturnya.
- `src/data/skills.ts` — Matriks keahlian 3 lapisan dan bukti pemakaian di proyek nyata.
- `src/data/career.ts` — Pengalaman industri, pendidikan akademik, sertifikasi, dan sorotan dampak rekayasa.
- `src/data/navigation.ts` — Navigasi 5 menu, kamus antarmuka `ID`/`EN`, dan palet warna per seksi.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

## Build Statis Siap Deploy

```bash
npm run build
```

Hasil ekspor statis tersedia di direktori `out/`.
