import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Heart,
  Shield,
  Star,
  Users2,
  Activity,
  Smile,
} from "lucide-react";
import {
  clinicProfile,
  initialPractitioners,
  initialServices,
  initialFacilities,
  initialArticles,
} from "@/lib/initial-data";

export default function HomePage() {
  const featuredDoctors = initialPractitioners.filter((p) => p.category === "DOCTOR");
  const featuredPsychologists = initialPractitioners.filter((p) => p.category === "PSYCHOLOGIST");
  const therapyServices = initialServices.filter((s) => s.category === "THERAPY").slice(0, 4);
  const recentArticles = initialArticles.slice(0, 3);

  return (
    <div className="bg-[#f8fafc]">
      {/* 1. HERO SECTION BERGAYA MODERN TERANG (ALA KLINIK PELA 9) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-[#f8fafc] py-14 lg:py-24 border-b border-slate-100">
        {/* Dekorasi Bentuk Geometris Lembut di Belakang */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-teal-100/50 blur-3xl -z-10" />
        <div className="absolute top-40 right-10 w-96 h-96 rounded-full bg-sky-100/60 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Teks Hero */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-200 text-xs font-bold text-sky-800 shadow-sm">
                <Smile className="w-4 h-4 text-orange-500" />
                <span>Pusat Terpadu Tumbuh Kembang Anak & Remaja</span>
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
                Mendampingi <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">Tumbuh Kembang</span> Buah Hati dengan Hati dan Sains.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
                Mengadopsi tata laksana multidisiplin klinis terkemuka (seperti standar Klinik Pela 9), kami menyatukan <strong>Dokter Spesialis Anak</strong>, <strong>Psikolog Klinis</strong>, dan <strong>Tim Terapis Berpengalaman</strong> dalam satu atap yang hangat dan ramah anak.
              </p>

              {/* Tombol CTA Hero */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/registrasi"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-sm font-bold shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/35 transition-all flex items-center justify-center gap-2.5 hover:-translate-y-0.5"
                >
                  <CalendarCheck className="w-5 h-5" />
                  <span>Daftar Antrian Online Sekarang</span>
                </Link>

                <Link
                  href="/cek-antrian"
                  className="px-7 py-4 rounded-full bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700 text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Clock className="w-5 h-5 text-sky-600" />
                  <span>Cek Status Antrian</span>
                </Link>
              </div>

              {/* Highlight Metrics */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg">
                <div>
                  <div className="text-2xl font-black text-slate-800">15+</div>
                  <div className="text-xs text-slate-500 font-medium">Tahun Pengalaman Ahli</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-sky-600">5</div>
                  <div className="text-xs text-slate-500 font-medium">Layanan Terapi Khusus</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-teal-600">100%</div>
                  <div className="text-xs text-slate-500 font-medium">Fasilitas Standar Pediatri</div>
                </div>
              </div>
            </div>

            {/* Visual Hero Card (Interior Resepsionis) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white group">
                <div className="relative h-80 sm:h-96 w-full">
                  <Image
                    src="/images/clinic/reception-main.jpeg"
                    alt="Interior Meja Resepsionis HAS Agung Sentosa"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="px-3 py-1 rounded-full bg-teal-500/90 text-white text-[11px] font-bold backdrop-blur-sm">
                      Fasilitas Aktual
                    </span>
                    <h2 className="text-base font-bold mt-2 text-white">
                      Area Resepsionis & Ruang Tunggu Ramah Anak
                    </h2>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Lingkungan menenangkan bebas trauma bagi buah hati Anda
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALUR MULTIDISIPLIN (4 PILAR PELA 9) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              Metode Holistik
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Tahapan Pendekatan Terpadu di HAS Agung Sentosa
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Kami memastikan setiap intervensi berakar dari asesmen diagnosis yang tepat sebelum terapi dijalankan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white font-black text-lg flex items-center justify-center mb-6 shadow-md shadow-sky-500/20 group-hover:scale-110 transition-transform">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Registrasi Antrian</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pilih dokter spesialis atau psikolog melalui website. Nomor antrian dan estimasi jam kedatangan terbit otomatis.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-teal-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white font-black text-lg flex items-center justify-center mb-6 shadow-md shadow-teal-500/20 group-hover:scale-110 transition-transform">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Asesmen Awal Ahli</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pemeriksaan komprehensif neurologi, sensorik, motorik, bahasa, dan profil psikologis oleh tim dokter & psikolog.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white font-black text-lg flex items-center justify-center mb-6 shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Rencana Terapi (IEP)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Penyusunan modul terapi terindividualisasi (Terapi Wicara, Okupasi, Sensori Integrasi, Perilaku) sesuai kebutuhan.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-sky-700 text-white font-black text-lg flex items-center justify-center mb-6 shadow-md shadow-sky-700/20 group-hover:scale-110 transition-transform">
                04
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Evaluasi Berkala</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluasi kemajuan setiap 3 bulan bersama dokter, psikolog, dan pendampingan *home program* bagi orang tua.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DOKTER & PSIKOLOG KAMI (KARTU ELEGAN) */}
      <section className="py-16 lg:py-24 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3.5 py-1.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
                Tim Tenaga Ahli
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                Dokter Spesialis Anak & Psikolog Klinis
              </h2>
            </div>
            <Link
              href="/tentang-kami#tim"
              className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1.5 group"
            >
              <span>Lihat Seluruh Tenaga Medis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dokter Farida */}
            {featuredDoctors.slice(0, 1).map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                      Dokter Spesialis Anak
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Konsultan Neuropediatri</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">{doc.fullName}</h3>
                  <p className="text-xs font-bold text-sky-700 mt-1">{doc.specialization}</p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">{doc.bio}</p>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-bold text-slate-800">Area Penanganan:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {doc.focusAreas.map((f, i) => (
                        <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Clock className="w-4 h-4 text-sky-600" />
                    <span>Jadwal: {doc.scheduleSummary}</span>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href={`/registrasi?practitioner=${doc.id}`}
                    className="w-full py-3 px-5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Daftar Kontrol dr. Farida</span>
                  </Link>
                </div>
              </div>
            ))}

            {/* Psikolog Anisa */}
            {featuredPsychologists.slice(0, 1).map((psi) => (
              <div
                key={psi.id}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                      Psikolog Klinis Anak
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Play Therapy & Parenting</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">{psi.fullName}</h3>
                  <p className="text-xs font-bold text-teal-700 mt-1">{psi.specialization}</p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">{psi.bio}</p>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-bold text-slate-800">Area Penanganan:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {psi.focusAreas.map((f, i) => (
                        <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Clock className="w-4 h-4 text-teal-600" />
                    <span>Jadwal: {psi.scheduleSummary}</span>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href={`/registrasi?practitioner=${psi.id}`}
                    className="w-full py-3 px-5 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-teal-500/20 transition-all hover:-translate-y-0.5"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Pilih Konseling Psikolog Anisa</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LAYANAN TERAPI KHUSUS & FASILITAS */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider">
              Layanan Rehabilitasi & Terapi
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              Fasilitas Terapi Lengkap & Ramah Anak
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Dilengkapi alat peraga interaktif, cermin terapi wicara, ayunan sensori gantung, dan dinding panjat motorik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {therapyServices.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-xl hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 uppercase">
                    {srv.badge}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-3 mb-2">{srv.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.shortDesc}</p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-sky-700">
                  <span>{srv.duration}</span>
                  <Link href="/layanan-fasilitas" className="hover:underline flex items-center gap-1">
                    <span>Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all"
            >
              <span>Lihat Foto Fasilitas & Ruangan (11 Foto Nyata)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. ARTIKEL TERBARU */}
      <section className="py-16 lg:py-20 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-12 gap-4">
            <div>
              <span className="px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
                Edukasi Parenting
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
                Wawasan Medis Tumbuh Kembang
              </h2>
            </div>
            <Link
              href="/artikel"
              className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1.5 group"
            >
              <span>Kunjungi Pusat Edukasi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentArticles.map((art) => (
              <article
                key={art.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-slate-100">
                    <Image
                      src={art.coverImage}
                      alt={art.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 uppercase">
                      {art.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-3 mb-2 leading-snug hover:text-sky-600 transition-colors">
                      <Link href={`/artikel/${art.slug}`}>{art.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{art.author.split(",")[0]}</span>
                  <Link
                    href={`/artikel/${art.slug}`}
                    className="font-bold text-sky-700 hover:underline"
                  >
                    Baca Selengkapnya &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION BANNER */}
      <section className="py-16 bg-gradient-to-r from-sky-700 via-teal-700 to-sky-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="px-3.5 py-1 rounded-full bg-white/10 text-teal-200 text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
            Langkah Awal yang Tepat
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-4 mb-4">
            Siap Menjadwalkan Konsultasi Buah Hati?
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Pendaftaran online praktis tanpa harus antre berlama-lama di klinik. Pilih dokter spesialis atau psikolog anak terbaik untuk mendampingi masa depan si kecil.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/registrasi"
              className="px-8 py-4 rounded-full bg-white hover:bg-teal-50 text-sky-800 text-xs font-black shadow-xl transition-all hover:scale-105"
            >
              Daftar Antrian Kontrol / Psikolog
            </Link>
            <a
              href={`https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-full border-2 border-teal-300 text-white hover:bg-white/10 text-xs font-bold transition-all"
            >
              Hubungi Layanan WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
