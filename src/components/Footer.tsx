"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Clock, Sparkles, HeartHandshake, ArrowRight } from "lucide-react";
import { clinicProfile } from "@/lib/initial-data";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-slate-900 text-slate-100 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Kolom 1: Profil & Filosofi */}
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 text-white flex items-center justify-center font-black text-xl shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white leading-tight tracking-tight flex items-center gap-1.5">
                  <span>HAS Agung Sentosa</span>
                  <span className="w-2 h-2 rounded-full bg-orange-400 inline-block"></span>
                </h2>
                <p className="text-xs text-sky-300 font-semibold">Klinik Tumbuh Kembang Anak</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-5">
              Klinik terpadu tumbuh kembang anak dan remaja dengan pendekatan kolaboratif multidisiplin (Dokter Spesialis Anak, Psikolog Klinis, dan Tim Terapis) untuk mendampingi masa depan terbaik buah hati.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-xs font-semibold text-teal-300 border border-slate-700 shadow-sm">
              <HeartHandshake className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
              <span>Small Steps, Big Progress</span>
            </div>
          </div>

          {/* Kolom 2: Navigasi Layanan */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
              <span>Navigasi Layanan</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link
                  href="/layanan-fasilitas"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Konsultasi Dokter Spesialis Anak</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan-fasilitas"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Konseling &amp; Asesmen Psikologi</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan-fasilitas"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Terapi Wicara &amp; Oromotor</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan-fasilitas"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Terapi Okupasi &amp; Sensori Integrasi</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan-fasilitas"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Terapi Perilaku &amp; Fisioterapi</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Galeri Fasilitas &amp; Ruang Terapi</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Pendaftaran & Bantuan */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              <span>Pendaftaran &amp; Bantuan</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link
                  href="/registrasi"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 hover:text-white font-bold border border-sky-500/40 transition-all text-xs"
                >
                  <span>Daftar Antrian Online</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/cek-antrian"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Cek Status &amp; Pantau Antrian Live</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Pertanyaan Sering Diajukan (FAQs)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/artikel"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Artikel &amp; Panduan Parenting</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang-kami"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Tentang Kami &amp; Tim Spesialis</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="text-slate-200 hover:text-sky-300 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="text-slate-400 group-hover:text-sky-400 transition-colors">›</span>
                  <span>Petunjuk Lokasi &amp; Kontak</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak & Operasional */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
              <span>Kontak &amp; Operasional</span>
            </h3>
            <div className="space-y-4 text-xs sm:text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  <MapPin className="w-4 h-4 text-sky-400" aria-hidden="true" />
                </div>
                <div className="leading-relaxed">
                  <span className="text-white font-medium block">{clinicProfile.address}</span>
                  <span className="text-slate-300 text-xs">{clinicProfile.city}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  <Clock className="w-4 h-4 text-teal-400" aria-hidden="true" />
                </div>
                <div className="leading-relaxed">
                  <span className="text-white font-medium block">{clinicProfile.operatingHours}</span>
                  <span className="text-slate-400 text-xs">(Minggu &amp; Libur Nasional: Tutup)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  <Phone className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                </div>
                <div className="leading-relaxed">
                  <span className="text-slate-400 text-xs block">WhatsApp Customer Care:</span>
                  <a
                    href={`https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold text-sm hover:text-emerald-300 transition-colors hover:underline"
                  >
                    {clinicProfile.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  <Mail className="w-4 h-4 text-sky-400" aria-hidden="true" />
                </div>
                <div className="leading-relaxed">
                  <span className="text-slate-400 text-xs block">Email Resmi:</span>
                  <span className="text-slate-200 font-medium break-all">{clinicProfile.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Baris Bawah: Hak Cipta & Standar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-300 gap-4">
          <p className="text-center sm:text-left text-slate-300">
            &copy; 2026 <strong className="text-white font-semibold">{clinicProfile.name}</strong> ({clinicProfile.officialSubtitle}). Hak Cipta Dilindungi.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-3 py-1 rounded-full bg-slate-800 text-[11px] font-medium text-slate-200 border border-slate-700">
              Standar Aksesibilitas WCAG AA
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-[11px] font-medium text-slate-200 border border-slate-700">
              Kepatuhan Privasi UU PDP
            </span>
            <Link
              href="/admin/login"
              className="text-slate-300 hover:text-white underline text-[11px] transition-colors ml-1"
            >
              Portal Staf Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
