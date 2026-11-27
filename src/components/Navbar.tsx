"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, CalendarCheck, Clock, Phone, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { clinicProfile } from "@/lib/initial-data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/tentang-kami", label: "Tentang Kami" },
    { href: "/layanan-fasilitas", label: "Layanan & Fasilitas" },
    { href: "/galeri", label: "Galeri Fasilitas" },
    { href: "/artikel", label: "Artikel & Edukasi" },
    { href: "/faq", label: "FAQs" },
    { href: "/kontak", label: "Kontak & Lokasi" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Banner Biru Toska Modern (Ala Klinik Pela 9) */}
      <div className="bg-gradient-to-r from-sky-700 via-teal-700 to-sky-800 text-white text-xs py-2 px-4 sm:px-8 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Clock className="w-3.5 h-3.5 text-teal-200" aria-hidden="true" />
            <span>{clinicProfile.operatingHours}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-teal-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-teal-200" aria-hidden="true" />
              <span>Layanan Pelanggan / WA: <strong>{clinicProfile.whatsapp}</strong></span>
            </a>
            <span className="text-teal-300">|</span>
            <Link
              href="/admin/login"
              className="text-teal-100 hover:text-white underline text-[11px] flex items-center gap-1 font-semibold"
            >
              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
              <span>Login Staf</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar Putih Bersih dengan Shadow Lembut */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo Bergaya Ceria Modern Pediatri */}
          <Link href="/" className="flex items-center gap-3.5 group" aria-label="Beranda HAS Agung Sentosa">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 text-white flex items-center justify-center font-black text-2xl shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-1.5">
                <span>HAS Agung Sentosa</span>
                <span className="w-2 h-2 rounded-full bg-orange-400 inline-block"></span>
              </div>
              <div className="text-xs text-sky-700 font-semibold tracking-wide">
                Klinik Tumbuh Kembang Anak
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Navigasi Utama">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                  isActive(link.href)
                    ? "bg-sky-50 text-sky-700 shadow-xs"
                    : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Buttons Modern Melengkung Ceria */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/cek-antrian"
              className="px-4 py-2.5 rounded-full border-2 border-sky-200 text-sky-700 hover:bg-sky-50 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cek Status Antrian</span>
            </Link>
            <Link
              href="/registrasi"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-2 hover:shadow-lg hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Daftar Antrian</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200"
            aria-expanded={isOpen}
            aria-label="Buka menu navigasi"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-5 pt-4 pb-6 shadow-xl animate-in slide-in-from-top-2">
            <nav className="flex flex-col gap-1.5" aria-label="Navigasi Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-bold ${
                    isActive(link.href)
                      ? "bg-sky-50 text-sky-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <Link
                  href="/cek-antrian"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 rounded-full border-2 border-sky-300 text-sky-700 font-bold text-xs"
                >
                  Cek Status Antrian
                </Link>
                <Link
                  href="/registrasi"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-gradient-to-r from-sky-600 to-teal-600 text-white font-bold text-xs shadow-md"
                >
                  Daftar Antrian Baru
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
