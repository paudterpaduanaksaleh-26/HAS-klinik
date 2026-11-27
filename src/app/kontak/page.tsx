"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { clinicProfile } from "@/lib/initial-data";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
    topic: "Konsultasi Umum",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoCards = [
    {
      icon: <MapPin className="w-5 h-5 text-sky-600" />,
      title: "Alamat Klinik",
      lines: [clinicProfile.address, clinicProfile.city],
      cta: { label: "Buka di Google Maps", href: clinicProfile.googleMapsDirectUrl },
    },
    {
      icon: <Clock className="w-5 h-5 text-teal-600" />,
      title: "Jam Operasional",
      lines: [clinicProfile.operatingHours],
      note: "Registrasi antrian online beroperasi 24 jam via website.",
    },
    {
      icon: <Phone className="w-5 h-5 text-sky-600" />,
      title: "Telepon & WhatsApp",
      lines: [`Telp: ${clinicProfile.phone}`, `WA: ${clinicProfile.whatsapp}`],
      cta: {
        label: "Hubungi via WhatsApp",
        href: `https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`,
        external: true,
      },
    },
    {
      icon: <Mail className="w-5 h-5 text-teal-600" />,
      title: "Email Resmi",
      lines: [clinicProfile.email],
      note: "Respon dalam 1×24 jam hari kerja.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-sky-50 to-slate-50 border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-bold text-sky-700 shadow-sm mb-4">
            <Phone className="w-3.5 h-3.5" />
            <span>Pusat Informasi &amp; Lokasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Hubungi HAS Agung Sentosa
          </h1>
          <p className="text-sm text-slate-500 max-w-xl">
            Kunjungi klinik kami di Jakarta Selatan atau kirimkan pertanyaan seputar jadwal
            konsultasi, asesmen tumbuh kembang, dan program terapi anak.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* ─── LEFT: Info + Map ─── */}
          <div className="lg:col-span-7 space-y-8">
            {/* Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {infoCards.map((card, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-sm transition-shadow">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center mb-3">
                    {card.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">{card.title}</h3>
                  {card.lines.map((line, i) => (
                    <p key={i} className="text-xs text-slate-600 leading-relaxed">{line}</p>
                  ))}
                  {card.note && (
                    <p className="text-[11px] text-orange-600 font-medium mt-1.5">* {card.note}</p>
                  )}
                  {card.cta && (
                    <a
                      href={card.cta.href}
                      target={card.cta.external ? "_blank" : undefined}
                      rel={card.cta.external ? "noopener noreferrer" : undefined}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-800 hover:underline"
                    >
                      <span>{card.cta.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
              <iframe
                src={clinicProfile.mapsEmbedUrl}
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Klinik HAS Agung Sentosa"
              />
            </div>

            {/* WhatsApp CTA Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-600 to-teal-600 shadow-lg shadow-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <p className="text-xs font-bold text-sky-100 mb-0.5">Respon Cepat</p>
                <h3 className="text-base font-black text-white">Langsung Chat via WhatsApp</h3>
                <p className="text-xs text-sky-100 mt-1">
                  Tim resepsionis kami aktif Senin–Sabtu, 08.00–17.00 WIB.
                </p>
              </div>
              <a
                href={`https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-3 rounded-full bg-white text-sky-700 text-sm font-bold hover:bg-sky-50 shadow-sm transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Buka WhatsApp</span>
              </a>
            </div>
          </div>

          {/* ─── RIGHT: Contact Form ─── */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sticky top-24">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8 text-teal-600" />
                  </div>
                  <h2 className="text-lg font-black text-slate-900 mb-2">Pesan Terkirim!</h2>
                  <p className="text-sm text-slate-500 mb-6">
                    Tim kami akan segera menghubungi Anda melalui nomor WhatsApp yang tertera.
                    Respon dalam 1×24 jam hari kerja.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", whatsapp: "", email: "", topic: "Konsultasi Umum", message: "" });
                    }}
                    className="px-6 py-2.5 rounded-full border-2 border-sky-500 text-sky-600 text-sm font-bold hover:bg-sky-50 transition-colors"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-black text-slate-900 mb-1">Kirim Pesan ke Kami</h2>
                  <p className="text-xs text-slate-500 mb-6">
                    Isi formulir dan kami akan membalas melalui WhatsApp Anda.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Bunda Fitri"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-wa" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Nomor WhatsApp Aktif *
                      </label>
                      <input
                        id="contact-wa"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="Contoh: 081234567890"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Email <span className="font-normal text-slate-400">(Opsional)</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@email.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Topik Pertanyaan *
                      </label>
                      <select
                        id="contact-topic"
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                      >
                        <option value="Konsultasi Umum">Konsultasi Umum</option>
                        <option value="Jadwal Dokter Anak">Jadwal Praktik Dokter Spesialis Anak</option>
                        <option value="Jadwal Psikolog">Jadwal Asesmen / Tes Psikologi</option>
                        <option value="Layanan Terapi">Layanan Terapi (Wicara/Okupasi/SI)</option>
                        <option value="Kerjasama Rujukan">Kerjasama Sekolah Inklusi / Rujukan Medis</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-msg" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Pesan atau Pertanyaan *
                      </label>
                      <textarea
                        id="contact-msg"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tuliskan usia anak dan gambaran singkat kendala perkembangan yang ingin dikonsultasikan…"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? "Mengirimkan…" : "Kirimkan Pesan"}</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
