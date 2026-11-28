import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { developerProfile } from "@/data/profile";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#12163A" },
    { media: "(prefers-color-scheme: light)", color: "#EEF0FA" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-gibranrais.vercel.app"),
  title: `${developerProfile.fullName} — ${developerProfile.roleTitle.id}`,
  description: developerProfile.heroDescription.id,
  keywords: [
    developerProfile.fullName,
    "Mobile Developer Brebes",
    "Flutter Developer Indonesia",
    "Android Developer",
    "Web Developer",
    "Next.js",
    "Laravel",
    "UDINUS",
    "Portofolio Gibran Rais Hilmy Iskandar",
  ],
  authors: [{ name: developerProfile.fullName, url: developerProfile.githubUrl }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: `${developerProfile.fullName} — ${developerProfile.roleTitle.id}`,
    description: developerProfile.heroDescription.id,
    url: "https://portofolio-gibranrais.vercel.app/",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${developerProfile.fullName} — ${developerProfile.roleTitle.id}`,
    description: developerProfile.heroDescription.id,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('md');
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var mode = (saved === 'light' || saved === 'dark') ? saved : (prefersLight ? 'light' : 'dark');
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.setProperty('--bg', mode === 'light' ? '#EEF0FA' : '#12163A');
    var savedLang = localStorage.getItem('lang');
    if (savedLang === 'id' || savedLang === 'en') {
      document.documentElement.lang = savedLang;
    }
  } catch (e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: developerProfile.fullName,
  url: "https://portofolio-gibranrais.vercel.app/",
  jobTitle: developerProfile.roleTitle.en,
  description: developerProfile.heroDescription.en,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brebes",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Dian Nuswantoro University (UDINUS)",
  },
  sameAs: [developerProfile.githubUrl, developerProfile.linkedinUrl],
  knowsAbout: [
    "Flutter",
    "Dart",
    "Clean Architecture",
    "MVVM",
    "Riverpod",
    "Laravel",
    "Django",
    "Flask",
    "React",
    "Next.js",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Docker",
    "Artificial Intelligence",
    "Machine Learning",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
