import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "HAS Agung Sentosa — Klinik Tumbuh Kembang Anak",
  description:
    "Layanan multidisiplin terpadu tumbuh kembang anak dan remaja: Dokter Spesialis Anak, Psikolog Klinis, Terapi Wicara, Terapi Okupasi, dan Sensori Integrasi. Registrasi antrian kontrol dan konsultasi online praktis.",
  keywords: [
    "klinik tumbuh kembang anak",
    "dokter anak tumbuh kembang",
    "psikolog anak jakarta",
    "terapi wicara",
    "terapi okupasi",
    "sensori integrasi",
    "HAS Agung Sentosa",
    "Klinik HAS Agung Sentosa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col antialiased">
        {/* Skip to Main Content Link for WCAG Accessibility */}
        <a href="#main-content" className="skip-to-content">
          Langsung ke Konten Utama (Skip to Content)
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
