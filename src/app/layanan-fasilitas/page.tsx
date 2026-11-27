import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  MessageSquare,
  ShieldAlert,
} from "lucide-react";
import { initialServices, initialFacilities, clinicProfile } from "@/lib/initial-data";

export default function ServicesFacilitiesPage() {
  const medicalServices = initialServices.filter((s) => s.category === "MEDICAL");
  const psychologyServices = initialServices.filter((s) => s.category === "PSYCHOLOGY");
  const therapyServices = initialServices.filter((s) => s.category === "THERAPY");

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Katalog Layanan & Sarana</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Layanan & Fasilitas HAS Agung Sentosa
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Menghadirkan spektrum lengkap mulai dari konsultasi dokter anak, asesmen psikologi, hingga ruang terapi sensori-motorik terstandar.
          </p>
        </div>

        {/* 1. LAYANAN MEDIS & DOKTER */}
        <section className="mb-16">
          <div className="border-b border-slate-200 pb-4 mb-8 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                Bagian 1
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Layanan Medis & Asesmen Tumbuh Kembang</h2>
            </div>
            <span className="hidden sm:inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              Bisa Daftar Antrian Online
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {medicalServices.map((srv) => (
              <div key={srv.id} className="p-7 rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  {srv.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-[11px] font-bold mb-3 border border-sky-100">
                      {srv.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-black text-slate-900 mb-2">{srv.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.fullDesc}</p>

                  <div className="space-y-2 mb-4">
                    <div className="text-xs font-bold text-slate-900">Indikasi Pemeriksaan:</div>
                    <ul className="text-xs text-slate-600 space-y-1.5">
                      {srv.indications.map((ind, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
                    <div>Sasaran: <strong className="text-slate-800">{srv.targetAge}</strong></div>
                    <div>• Durasi: <strong className="text-slate-800">{srv.duration}</strong></div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/registrasi?type=DOCTOR_CONSULT`}
                    className="w-full py-3 px-4 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Daftar Antrian Kontrol Dokter</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. LAYANAN PSIKOLOGI */}
        <section className="mb-16">
          <div className="border-b border-slate-200 pb-4 mb-8 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
                Bagian 2
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Layanan Psikologi Anak & Remaja</h2>
            </div>
            <span className="hidden sm:inline-block px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
              Bisa Pilih Psikolog Online
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {psychologyServices.map((srv) => (
              <div key={srv.id} className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  {srv.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-[11px] font-bold mb-3 border border-teal-100">
                      {srv.badge}
                    </span>
                  )}
                  <h3 className="text-base font-black text-slate-900 mb-2">{srv.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.shortDesc}</p>

                  <div className="space-y-1.5 mb-4">
                    <div className="text-xs font-bold text-slate-900">Fokus Penanganan:</div>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {srv.indications.map((ind, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/registrasi?type=PSYCHOLOGIST_CONSULT`}
                    className="w-full py-2.5 px-4 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Pilih Jadwal Psikolog</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. LAYANAN TERAPI KHUSUS */}
        <section className="mb-20">
          <div className="border-b border-slate-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                Bagian 3
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Layanan Terapi Khusus (Pasca-Asesmen)</h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              <span>Memerlukan Rekomendasi Asesmen Dokter/Psikolog</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapyServices.map((srv) => (
              <div key={srv.id} className="p-6 rounded-3xl border border-slate-200 bg-slate-50/60 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold mb-3">
                    {srv.badge || "Jadwal Terapi Khusus"}
                  </span>
                  <h3 className="text-base font-black text-slate-900 mb-2">{srv.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.fullDesc}</p>

                  <div className="space-y-1.5 mb-4">
                    <div className="text-xs font-bold text-slate-900">Tanda & Kebutuhan Anak:</div>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {srv.indications.map((ind, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Durasi: {srv.duration}</span>
                  <Link href="/registrasi" className="text-sky-600 font-bold hover:underline">
                    Mulai Asesmen &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. SARANA & FASILITAS AKTUAL KLINIK */}
        <section className="mb-12">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
              Ruang Aktual
            </span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Fasilitas & Suasana Klinik</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Foto interior asli HAS Agung Sentosa yang dirancang menenangkan, higienis, dan ramah anak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initialFacilities.map((fac) => (
              <div key={fac.id} className="rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-xs group hover:shadow-md transition-shadow">
                <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={fac.imageSrc}
                    alt={fac.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 text-white text-[11px] font-bold backdrop-blur-xs">
                    {fac.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-base font-black text-slate-900 mb-2">{fac.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{fac.desc}</p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100">
                    <div className="text-[11px] font-bold text-slate-900">Kelengkapan Standar:</div>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {fac.tags.map((t, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-md"
            >
              <span>Jelajahi Seluruh 11 Foto Galeri Klinik</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
