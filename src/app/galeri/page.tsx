"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn, Sparkles, Filter } from "lucide-react";
import { initialGallery } from "@/lib/initial-data";
import { GalleryItem } from "@/types";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = [
    "Semua",
    "Resepsionis & Ruang Tunggu",
    "Ruang Dokter",
    "Ruang Psikolog",
    "Ruang Terapi Okupasi",
    "Ruang Terapi Wicara",
  ];

  const filteredItems =
    selectedCategory === "Semua"
      ? initialGallery
      : initialGallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dokumentasi Fasilitas Fisik</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Galeri Suasana HAS Agung Sentosa
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Foto autentik dari interior klinik kami di Kebayoran Baru: mulai dari ruang tunggu ramah anak, ruang konsultasi dokter anak, sudut konseling psikolog, hingga gym terapi okupasi dan ruang wicara.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-200">
          <Filter className="w-4 h-4 text-sky-600 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-all"
            >
              <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-5 h-5 text-sky-600" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-bold backdrop-blur-xs">
                  {item.category}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-sm font-black text-slate-900 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-700"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-96 sm:h-[480px] w-full bg-slate-900">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6 bg-white">
                <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1">
                  {activeItem.category}
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-2">{activeItem.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeItem.desc}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
