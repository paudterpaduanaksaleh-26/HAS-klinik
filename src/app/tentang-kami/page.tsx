import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users, HeartHandshake, Award, CalendarCheck, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { clinicProfile, initialPractitioners } from "@/lib/initial-data";

export default function AboutPage() {
  const doctors = initialPractitioners.filter((p) => p.category === "DOCTOR");
  const psychologists = initialPractitioners.filter((p) => p.category === "PSYCHOLOGIST");

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profil & Filosofi Layanan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Tentang HAS Agung Sentosa (Klinik Tumbuh Kembang Anak)
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Berdiri dengan komitmen menghadirkan layanan tumbuh kembang terpadu, berbasis bukti medis (*evidence-based*), serta ruang terapi yang humanis bagi anak dan seluruh keluarga.
          </p>
        </div>

        {/* Story & Multidisciplinary Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 pb-16 border-b border-slate-200">
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Filosofi &ldquo;Small Steps, Big Progress&rdquo;
            </h2>
            <p>
              Setiap anak berkembang dengan ritme uniknya masing-masing. Ketika timbul kecurigaan adanya hambatan bicara (*speech delay*), kesulitan fokus (*ADHD*), spektrum autisme, maupun tantangan motorik dan regulasi emosi, intervensi yang paling efektif bukanlah pendekatan parsial, melainkan <strong>kolaborasi multidisiplin terpadu</strong>.
            </p>
            <p>
              Mengadopsi alur klinis seperti rujukan terkemuka <strong>Klinik Pela 9</strong>, di HAS Agung Sentosa anak tidak langsung ditempatkan pada terapi tanpa diagnosa. Setiap langkah dimulai dari asesmen menyeluruh oleh <strong>Dokter Spesialis Anak (Konsultan Neurologi/Tumbuh Kembang)</strong> atau <strong>Psikolog Klinis Anak</strong>, baru kemudian dirumuskan program terapi individual (*Individualized Education & Therapy Plan*).
            </p>
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-2.5 text-xs sm:text-sm text-slate-800 font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Dokter Spesialis Anak: Evaluasi neurologi, tonus otot, dan skrining medis</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Psikolog Klinis: Asesmen kognitif, atensi, kesiapan sekolah, dan terapi afeksi</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Tim Terapis (Wicara, Okupasi, SI, Perilaku): Intervensi terstruktur dan home-program</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-white">
              <div className="relative h-80 w-full bg-slate-100">
                <Image
                  src="/images/clinic/psychologist-counseling.jpeg"
                  alt="Ruang Konseling HAS Agung Sentosa: Kamu Berharga, Kamu Didengar, Kamu Penting"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 bg-white text-xs text-slate-600 border-t border-slate-100 italic">
                Ruang Konseling Psikolog: &ldquo;Kamu berharga, kamu didengar, kamu penting&rdquo; — menumbuhkan rasa percaya diri anak dan orang tua.
              </div>
            </div>
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-5 shadow-xs">
              <Award className="w-6 h-6 text-sky-600" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3">Visi Kami</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Menjadi pusat rujukan tumbuh kembang anak dan remaja terdepan di Indonesia yang dipercaya orang tua karena keunggulan klinis multidisiplin, fasilitas berstandar tinggi, dan pendekatan penuh empati.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-5 shadow-xs">
              <HeartHandshake className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3">Misi Kami</h3>
            <ul className="text-sm text-slate-600 space-y-2.5 list-disc list-inside leading-relaxed">
              <li>Melakukan deteksi dini dan asesmen komprehensif sedini mungkin.</li>
              <li>Menyelenggarakan terapi individual berbasis modul ilmiah terstandar.</li>
              <li>Memberdayakan orang tua melalui edukasi *home-program* berkelanjutan.</li>
              <li>Menyediakan ekosistem ramah anak yang menyenangkan tanpa rasa takut.</li>
            </ul>
          </div>
        </div>

        {/* Direktori Tim Ahli */}
        <section id="tim" className="pt-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3 inline-block">
              Tenaga Medis & Profesional
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Temui Dokter dan Psikolog Kami
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Pilih tenaga ahli yang sesuai dengan kebutuhan buah hati Anda untuk mendaftar antrian.
            </p>
          </div>

          <div className="space-y-12">
            {/* Dokter Spesialis */}
            <div>
              <div className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-xs font-bold text-sky-800 mb-6">
                Dokter Spesialis Anak (Pediatri)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {doctors.map((doc) => (
                  <div key={doc.id} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-black text-slate-900">{doc.fullName}</h4>
                      <p className="text-xs font-bold text-sky-600 mt-0.5">{doc.title}</p>
                      <p className="text-xs text-slate-600 mt-3 leading-relaxed">{doc.bio}</p>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="text-xs font-bold text-slate-900 mb-1.5">Fokus Penanganan:</div>
                        <div className="flex flex-wrap gap-1.5">
                          {doc.focusAreas.map((f, i) => (
                            <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 font-medium border border-sky-100">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 text-xs text-slate-600 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sky-500" />
                        <span><strong>Jadwal Praktik:</strong> {doc.scheduleSummary}</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <Link
                        href={`/registrasi?practitioner=${doc.id}`}
                        className="w-full py-3 px-4 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        <span>Daftar Kontrol dengan {doc.fullName.split(",")[0]}</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Psikolog Klinis */}
            <div>
              <div className="inline-block px-3.5 py-1 rounded-full bg-teal-100 text-xs font-bold text-teal-800 mb-6">
                Psikolog Klinis Anak & Remaja
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {psychologists.map((psi) => (
                  <div key={psi.id} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-black text-slate-900">{psi.fullName}</h4>
                      <p className="text-xs font-bold text-teal-600 mt-0.5">{psi.title}</p>
                      <p className="text-xs text-slate-600 mt-3 leading-relaxed">{psi.bio}</p>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="text-xs font-bold text-slate-900 mb-1.5">Fokus Penanganan:</div>
                        <div className="flex flex-wrap gap-1.5">
                          {psi.focusAreas.map((f, i) => (
                            <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-medium border border-teal-100">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 text-xs text-slate-600 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-500" />
                        <span><strong>Jadwal Praktik:</strong> {psi.scheduleSummary}</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <Link
                        href={`/registrasi?practitioner=${psi.id}`}
                        className="w-full py-3 px-4 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        <span>Pilih Konseling dengan {psi.fullName.split(",")[0]}</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
