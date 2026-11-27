"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, HelpCircle, MessageSquare } from "lucide-react";
import { initialFAQs, clinicProfile } from "@/lib/initial-data";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const categories = [
    "Semua",
    "Registrasi & Antrian",
    "Asesmen & Konsultasi",
    "Layanan Terapi",
    "Biaya & Operasional",
  ];

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFAQs = initialFAQs.filter((faq) => {
    const matchCat = activeCategory === "Semua" || faq.category === activeCategory;
    const matchSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-sky-50 to-slate-50 border-b border-slate-200 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-bold text-sky-700 shadow-sm mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pusat Bantuan &amp; Tanya Jawab</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Jawaban lengkap seputar alur pendaftaran antrian, asesmen dokter dan psikolog, jadwal
            terapi, serta ketentuan operasional HAS Agung Sentosa.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pertanyaan… misal: antrian, rujukan, biaya, terapi wicara"
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent shadow-sm transition"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-sky-600 text-white shadow-sm shadow-sky-200"
                  : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-700 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 mb-14">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm">
              <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              Tidak ditemukan pertanyaan yang cocok dengan pencarian Anda.
            </div>
          ) : (
            filteredFAQs.map((faq) => {
              const isOpen = !!openIds[faq.id];
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border bg-white overflow-hidden shadow-xs transition-all ${
                    isOpen ? "border-sky-200 shadow-sky-50" : "border-slate-200 hover:border-sky-200"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-sky-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Help Contact Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-sky-600 to-teal-600 shadow-lg shadow-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-base font-black text-white">Masih Memiliki Pertanyaan Lain?</h2>
            <p className="text-xs text-sky-100 mt-1">
              Tim resepsionis kami siap membantu melalui WhatsApp atau formulir kontak.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/kontak"
              className="px-5 py-2.5 rounded-full border-2 border-white/40 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Kirim Pesan
            </Link>
            <a
              href={`https://wa.me/62${clinicProfile.whatsapp.replace(/[^0-9]/g, "").slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white text-sky-700 text-xs font-bold hover:bg-sky-50 shadow-sm transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
