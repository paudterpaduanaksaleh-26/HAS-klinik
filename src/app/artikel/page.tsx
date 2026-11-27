import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { initialArticles } from "@/lib/initial-data";

const categoryColors: Record<string, string> = {
  "Tumbuh Kembang": "bg-sky-100 text-sky-700",
  "Parenting": "bg-teal-100 text-teal-700",
  "Terapi": "bg-orange-100 text-orange-700",
  "Psikologi Anak": "bg-violet-100 text-violet-700",
  "Nutrisi": "bg-emerald-100 text-emerald-700",
};

function getCategoryColor(category: string): string {
  return categoryColors[category] ?? "bg-slate-100 text-slate-700";
}

export default function ArticlesPage() {
  const featured = initialArticles[0];
  const rest = initialArticles.slice(1);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-sky-50 to-slate-50 border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-bold text-sky-700 shadow-sm mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pusat Edukasi &amp; Wawasan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Artikel Tumbuh Kembang &amp; Panduan Parenting
          </h1>
          <p className="text-sm text-slate-500 max-w-xl">
            Kumpulan tulisan berbasis medis dari dokter spesialis anak dan psikolog klinis kami
            untuk membekali orang tua dalam mendeteksi dan menstimulasi perkembangan buah hati.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Featured Article (First) */}
        {featured && (
          <Link
            href={`/artikel/${featured.slug}`}
            className="group block mb-12 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-60 md:h-auto min-h-[260px] bg-slate-100">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${getCategoryColor(featured.category)}`}
                    >
                      {featured.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Featured</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug mb-3 group-hover:text-sky-700 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-black text-xs">
                      {featured.author.charAt(0)}
                    </div>
                    <span className="text-xs text-slate-600 font-semibold">{featured.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featured.readTime}</span>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-sm font-bold text-sky-600 group-hover:text-sky-800 transition-colors">
                  <span>Baca Artikel Lengkap</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((art) => (
            <article
              key={art.id}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={art.coverImage}
                  alt={art.title}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${getCategoryColor(art.category)}`}
                  >
                    {art.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" />
                    {art.readTime}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 leading-snug mb-2 group-hover:text-sky-700 transition-colors line-clamp-2">
                  <Link href={`/artikel/${art.slug}`}>{art.title}</Link>
                </h2>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-4 flex-1">
                  {art.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-black text-[10px]">
                      {art.author.charAt(0)}
                    </div>
                    <span className="text-[11px] text-slate-500 font-semibold">{art.author}</span>
                  </div>
                  <Link
                    href={`/artikel/${art.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-800 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Baca</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {initialArticles.length === 0 && (
          <div className="text-center py-24 text-slate-400">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-200" />
            <p className="text-sm">Belum ada artikel tersedia.</p>
          </div>
        )}
      </div>
    </div>
  );
}
