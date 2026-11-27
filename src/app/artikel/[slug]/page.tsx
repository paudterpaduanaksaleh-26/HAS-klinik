import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, CalendarCheck, User, ArrowLeft } from "lucide-react";
import { initialArticles } from "@/lib/initial-data";

const categoryColors: Record<string, string> = {
  "Tumbuh Kembang": "bg-sky-100 text-sky-700",
  "Parenting": "bg-teal-100 text-teal-700",
  "Terapi": "bg-orange-100 text-orange-700",
  "Psikologi Anak": "bg-violet-100 text-violet-700",
  "Nutrisi": "bg-emerald-100 text-emerald-700",
};
function getCategoryColor(cat: string) {
  return categoryColors[cat] ?? "bg-slate-100 text-slate-700";
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = initialArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = initialArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Nav Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Semua Artikel</span>
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        <div className="mb-5">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${getCategoryColor(article.category)}`}
          >
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight mb-6">
          {article.title}
        </h1>

        {/* Meta Row */}
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 pb-6 border-b border-slate-200 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-black text-xs">
              {article.author.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-slate-800 text-xs">{article.author}</p>
              <p className="text-[11px] text-slate-400">{article.authorRole}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-sky-500" />
            <span>{article.readTime}</span>
          </div>
          <span>Diterbitkan: {article.publishedAt}</span>
        </div>

        {/* Cover Image */}
        <div className="relative h-64 sm:h-96 w-full rounded-3xl overflow-hidden mb-10 shadow-sm border border-slate-200">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-5">
          {article.content.split("\n\n").map((par, idx) => {
            if (par.startsWith("### ")) {
              return (
                <h3 key={idx} className="text-xl font-black text-slate-900 mt-10 mb-3 pt-4 border-t border-slate-100">
                  {par.replace("### ", "")}
                </h3>
              );
            }
            if (par.startsWith("## ")) {
              return (
                <h2 key={idx} className="text-2xl font-black text-slate-900 mt-10 mb-3">
                  {par.replace("## ", "")}
                </h2>
              );
            }
            if (par.startsWith("1. ") || par.startsWith("- ")) {
              return (
                <div key={idx} className="pl-5 border-l-4 border-sky-200 bg-sky-50/50 py-3 pr-4 rounded-r-xl my-4">
                  <p className="whitespace-pre-line text-slate-700">{par}</p>
                </div>
              );
            }
            return (
              <p key={idx} className="leading-relaxed text-slate-600">
                {par.trim()}
              </p>
            );
          })}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-br from-sky-600 to-teal-600 text-center shadow-lg shadow-sky-500/20">
          <p className="text-xs font-bold text-sky-100 uppercase tracking-wider mb-2">Konsultasikan Langsung</p>
          <h3 className="text-xl font-black text-white mb-3">
            Ingin Konsultasi Perkembangan Buah Hati?
          </h3>
          <p className="text-sm text-sky-100 max-w-lg mx-auto mb-7 leading-relaxed">
            Tim Dokter Spesialis Anak dan Psikolog Klinis HAS Agung Sentosa siap memberikan
            asesmen terpadu dan rencana stimulasi terbaik.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/registrasi"
              className="px-6 py-3 rounded-full bg-white hover:bg-sky-50 text-sky-700 text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Daftar Antrian Kontrol Sekarang</span>
            </Link>
            <Link
              href="/layanan-fasilitas"
              className="px-6 py-3 rounded-full border-2 border-white/40 text-white text-sm font-bold hover:bg-white/10 transition-all"
            >
              Lihat Fasilitas &amp; Ruang Terapi
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-lg font-black text-slate-900 mb-6">Artikel Terkait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/artikel/${rel.slug}`}
                  className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="relative h-32 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={rel.coverImage}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getCategoryColor(rel.category)}`}
                    >
                      {rel.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-2 leading-snug group-hover:text-sky-700 transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {rel.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
