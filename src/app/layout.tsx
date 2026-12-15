import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Perpustakaan Digital Majelis PDM",
    template: "%s | Perpustakaan Digital PDM",
  },
  description:
    "Portal literasi resmi Persyarikatan Muhammadiyah. Akses kitab rujukan, putusan Majelis Tarjih, tafsir, dan arsip resmi Pimpinan Daerah Muhammadiyah.",
  applicationName: "Perpustakaan Digital Majelis PDM",
  keywords: [
    "perpustakaan digital",
    "Muhammadiyah",
    "PDM",
    "Majelis Tarjih",
    "kitab",
    "literasi Islam",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="light" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
