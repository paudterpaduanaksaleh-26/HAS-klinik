"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Clock,
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Appointment } from "@/types";
import { initialPractitioners, clinicProfile } from "@/lib/initial-data";

function QueueStatusContent() {
  const searchParams = useSearchParams();
  const prefillCode = searchParams.get("code") || "";
  const prefillPhone = searchParams.get("phone") || "";

  const [bookingCode, setBookingCode] = useState(prefillCode);
  const [phone, setPhone] = useState(prefillPhone);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  // Live Queue Status Polling Today
  const [todayAppointments, setTodayAppointments] = useState<Appointment[]>([]);

  const fetchLiveToday = async () => {
    try {
      const todayStr = new Date().toISOString().split("T")[0];
      const res = await fetch(`/api/appointments?date=${todayStr}`);
      const json = await res.json();
      if (json.data) {
        setTodayAppointments(json.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLiveToday();
    const interval = setInterval(fetchLiveToday, 20000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!bookingCode.trim() || !phone.trim()) {
      setErrorMsg("Harap masukkan Kode Booking dan Nomor WhatsApp Anda.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setAppointment(null);

    try {
      const res = await fetch(
        `/api/appointments?code=${encodeURIComponent(bookingCode.trim())}&phone=${encodeURIComponent(phone.trim())}`
      );
      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || "Antrian tidak ditemukan.");
        setLoading(false);
        return;
      }

      setAppointment(json.data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Terjadi kendala saat memeriksa status antrian.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (prefillCode && prefillPhone) {
      handleSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillCode, prefillPhone]);

  const handleCancel = async () => {
    if (!appointment) return;
    const confirm = window.confirm(
      "Apakah Anda yakin ingin membatalkan jadwal antrian ini? Slot kuota Anda akan dilepaskan untuk pasien lain."
    );
    if (!confirm) return;

    try {
      const res = await fetch(`/api/appointments/${appointment.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Antrian berhasil dibatalkan.");
        setAppointment((prev) => (prev ? { ...prev, status: "CANCELLED" } : null));
        fetchLiveToday();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: Appointment["status"]) => {
    switch (status) {
      case "SCHEDULED":
        return <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">Terjadwal (Belum Hadir)</span>;
      case "CHECKED_IN":
        return <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">Tiba di Klinik (Check-In)</span>;
      case "CALLED":
        return <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold border border-sky-300 animate-pulse">Sedang Dipanggil Menuju Ruangan</span>;
      case "HOLD":
        return <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold border border-orange-200">Antrian di-Hold (Menunggu Respon)</span>;
      case "IN_PROGRESS":
        return <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold border border-teal-200">Sedang Dilayani Dokter/Psikolog</span>;
      case "COMPLETED":
        return <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">Konsultasi Selesai</span>;
      case "CANCELLED":
        return <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold border border-red-200">Dibatalkan</span>;
      default:
        return null;
    }
  };

  const pracObj = appointment ? initialPractitioners.find((p) => p.id === appointment.practitionerId) : null;

  return (
    <div className="py-12 bg-white min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sistem Pantau Real-Time</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Cek Status & Monitor Antrian
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Periksa rincian tiket antrian buah hati Anda atau pantau nomor urut yang sedang dilayani dokter/psikolog saat ini.
          </p>
        </div>

        {/* Form Pencarian Antrian Pribadi */}
        <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-slate-50/70 shadow-sm mb-12">
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="check-code" className="block text-xs font-bold text-slate-900 mb-1.5">
                Kode Booking Anda:
              </label>
              <input
                id="check-code"
                type="text"
                placeholder="Contoh: HAS-261127-001"
                value={bookingCode}
                onChange={(e) => setBookingCode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 uppercase font-bold focus:border-sky-500 shadow-xs"
              />
            </div>

            <div>
              <label htmlFor="check-phone" className="block text-xs font-bold text-slate-900 mb-1.5">
                Nomor WhatsApp Wali:
              </label>
              <input
                id="check-phone"
                type="tel"
                placeholder="Nomor WA (contoh: 0812xxxx)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-sky-500 shadow-xs"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? "Mencari Data..." : "Periksa Status"}</span>
              </button>
            </div>
          </form>

          {errorMsg && (
            <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Hasil Pencarian Antrian Pribadi */}
        {appointment && (
          <div className="p-8 rounded-3xl border-2 border-sky-300 bg-sky-50/50 shadow-md mb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-sky-200/80 pb-4 mb-6">
              <div>
                <span className="text-[10px] text-sky-700 uppercase font-bold tracking-wider">Rincian Tiket Booking</span>
                <h2 className="text-xl font-black text-slate-900">{appointment.bookingCode}</h2>
              </div>
              <div>{getStatusBadge(appointment.status)}</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500">Nomor Antrian Anda:</span>
                <div className="text-3xl font-black text-sky-600 mt-1">{appointment.formattedQueue}</div>
                <div className="text-[11px] text-slate-700 mt-1 font-semibold">Estimasi: ~{appointment.estimatedTime} WIB</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500">Nama Pasien Buah Hati:</span>
                <div className="text-base font-bold text-slate-900 mt-1">{appointment.childName}</div>
                <div className="text-xs text-slate-500 mt-0.5">Pendamping: {appointment.guardianName} ({appointment.guardianRelation})</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500">Dokter / Psikolog:</span>
                <div className="text-sm font-bold text-slate-900 mt-1">{pracObj?.fullName || "Praktisi Spesialis"}</div>
                <div className="text-xs text-sky-600 font-medium mt-0.5">{appointment.appointmentDate}</div>
              </div>
            </div>

            {/* Aksi Pasien Sesuai Aturan PRD H-3 Jam */}
            {appointment.status === "SCHEDULED" && (
              <div className="pt-4 border-t border-sky-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">
                  Pembatalan mandiri dapat dilakukan hingga 3 jam sebelum sesi praktik dimulai.
                </span>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-full border border-red-300 text-red-700 hover:bg-red-50 font-bold transition-colors"
                >
                  Batalkan Antrian Ini
                </button>
              </div>
            )}
          </div>
        )}

        {/* Live Queue Monitor Hari Ini */}
        <div className="mt-8 border-t border-slate-200 pt-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-600" />
                <span>Pantau Antrian Sedang Berlangsung Hari Ini</span>
              </h2>
              <p className="text-xs text-slate-500">Pembaruan otomatis berkala untuk memudahkan estimasi kehadiran Anda.</p>
            </div>
            <button
              onClick={fetchLiveToday}
              className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1"
            >
              <span>Refresh Antrian</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {initialPractitioners.map((prac) => {
              const pracApts = todayAppointments.filter((a) => a.practitionerId === prac.id);
              const serving = pracApts.find((a) => a.status === "IN_PROGRESS" || a.status === "CALLED");
              const waiting = pracApts.filter((a) => a.status === "CHECKED_IN").length;

              return (
                <div key={prac.id} className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{prac.fullName}</h3>
                      <p className="text-[11px] text-sky-600 font-medium">{prac.specialization}</p>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                      {prac.category === "DOCTOR" ? "Dokter" : "Psikolog"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                    <div className="p-3 rounded-2xl bg-teal-50 border border-teal-100">
                      <span className="text-[10px] text-teal-800 font-semibold block">Sedang Dilayani:</span>
                      <span className="text-lg font-black text-teal-700">
                        {serving ? serving.formattedQueue : "Belum Mulai"}
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-500 font-semibold block">Menunggu Hadir:</span>
                      <span className="text-lg font-black text-slate-900">{waiting} Pasien</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QueueStatusPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs">Memuat Status Antrian...</div>}>
      <QueueStatusContent />
    </Suspense>
  );
}
