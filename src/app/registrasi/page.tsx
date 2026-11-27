"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CalendarCheck,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  initialPractitioners,
  initialSchedules,
  clinicProfile,
} from "@/lib/initial-data";
import { Practitioner, PracticeSchedule, VisitType } from "@/types";

function RegistrationFormContent() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as VisitType) || "DOCTOR_CONSULT";
  const preselectedPracId = searchParams.get("practitioner") || "";

  // Wizard Step: 1 = Layanan, 2 = Praktisi, 3 = Jadwal, 4 = Data Pasien, 5 = Sukses
  const [step, setStep] = useState<number>(preselectedPracId ? 3 : 1);

  // Form State
  const [visitType, setVisitType] = useState<VisitType>(initialType);
  const [selectedPractitionerId, setSelectedPractitionerId] = useState<string>(preselectedPracId);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>("");

  // Patient & Guardian State
  const [guardianName, setGuardianName] = useState("");
  const [guardianRelation, setGuardianRelation] = useState<"Ibu" | "Ayah" | "Wali">("Ibu");
  const [guardianWhatsapp, setGuardianWhatsapp] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [childName, setChildName] = useState("");
  const [childBirthDate, setChildBirthDate] = useState("");
  const [childGender, setChildGender] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [isNewPatient, setIsNewPatient] = useState(true);
  const [complaintTags, setComplaintTags] = useState<string[]>([]);
  const [complaintNotes, setComplaintNotes] = useState("");
  const [referralFileName, setReferralFileName] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [completedBooking, setCompletedBooking] = useState<{
    bookingCode: string;
    formattedQueue: string;
    estimatedTime: string;
    appointmentDate: string;
    practitionerName: string;
    sessionName: string;
  } | null>(null);

  // Filter Practitioners by Visit Type
  const practitioners = useMemo(() => {
    const cat = visitType === "DOCTOR_CONSULT" ? "DOCTOR" : "PSYCHOLOGIST";
    return initialPractitioners.filter((p) => p.category === cat && p.isActive);
  }, [visitType]);

  // Selected Practitioner Object
  const selectedPractitioner = useMemo(() => {
    return initialPractitioners.find((p) => p.id === selectedPractitionerId);
  }, [selectedPractitionerId]);

  // Available Schedules for Selected Practitioner
  const availableSchedules = useMemo(() => {
    if (!selectedPractitionerId) return [];
    return initialSchedules.filter(
      (s) => s.practitionerId === selectedPractitionerId && s.isActive
    );
  }, [selectedPractitionerId]);

  const toggleComplaintTag = (tag: string) => {
    if (complaintTags.includes(tag)) {
      setComplaintTags(complaintTags.filter((t) => t !== tag));
    } else {
      setComplaintTags([...complaintTags, tag]);
    }
  };

  const handleRecommendPractitioner = () => {
    if (practitioners.length > 0) {
      setSelectedPractitionerId(practitioners[0].id);
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAccepted) {
      setSubmitError("Anda wajib menyetujui pernyataan persetujuan privasi data anak.");
      return;
    }
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const payload = {
        practitionerId: selectedPractitionerId,
        scheduleId: selectedScheduleId,
        appointmentDate: selectedDate,
        visitType,
        source: "ONLINE",
        guardianName,
        guardianRelation,
        guardianWhatsapp,
        guardianEmail,
        childName,
        childBirthDate,
        childGender,
        isNewPatient,
        complaintTags,
        complaintNotes,
        referralFileName,
        consentAccepted,
      };

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        setSubmitError(json.error || "Gagal membuat antrian. Silakan coba lagi.");
        setIsSubmitting(false);
        return;
      }

      const scheduleObj = initialSchedules.find((s) => s.id === selectedScheduleId);

      setCompletedBooking({
        bookingCode: json.data.bookingCode,
        formattedQueue: json.data.formattedQueue,
        estimatedTime: json.data.estimatedTime,
        appointmentDate: selectedDate,
        practitionerName: selectedPractitioner?.fullName || "Praktisi",
        sessionName: scheduleObj ? `${scheduleObj.sessionName} (${scheduleObj.startTime} - ${scheduleObj.endTime})` : "",
      });

      setStep(5);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan jaringan.";
      setSubmitError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 bg-white min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step Indicator Header (Steps 1 to 4) */}
        {step < 5 && (
          <div className="mb-10">
            <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-2">
              Formulir Antrian Online
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-6">
              Pendaftaran Kontrol Dokter & Asesmen Psikolog
            </h1>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
              <div
                className={`py-2.5 rounded-xl border-b-4 transition-all ${
                  step >= 1 ? "border-sky-600 text-sky-700 bg-sky-50/50" : "border-slate-200 text-slate-400 bg-slate-50"
                }`}
              >
                1. Kategori
              </div>
              <div
                className={`py-2.5 rounded-xl border-b-4 transition-all ${
                  step >= 2 ? "border-sky-600 text-sky-700 bg-sky-50/50" : "border-slate-200 text-slate-400 bg-slate-50"
                }`}
              >
                2. Tenaga Ahli
              </div>
              <div
                className={`py-2.5 rounded-xl border-b-4 transition-all ${
                  step >= 3 ? "border-sky-600 text-sky-700 bg-sky-50/50" : "border-slate-200 text-slate-400 bg-slate-50"
                }`}
              >
                3. Waktu & Sesi
              </div>
              <div
                className={`py-2.5 rounded-xl border-b-4 transition-all ${
                  step >= 4 ? "border-sky-600 text-sky-700 bg-sky-50/50" : "border-slate-200 text-slate-400 bg-slate-50"
                }`}
              >
                4. Data Pasien
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 1: PILIH KATEGORI ================= */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-900">
              Pilih Jenis Konsultasi yang Dibutuhkan:
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card Dokter */}
              <div
                onClick={() => {
                  setVisitType("DOCTOR_CONSULT");
                  setSelectedPractitionerId("");
                  setStep(2);
                }}
                className={`cursor-pointer p-7 rounded-3xl border-2 transition-all flex flex-col justify-between group ${
                  visitType === "DOCTOR_CONSULT"
                    ? "border-sky-500 bg-sky-50/50 shadow-md ring-2 ring-sky-200"
                    : "border-slate-200 bg-white hover:border-sky-300 shadow-xs hover:shadow-md"
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center font-black text-lg mb-4 shadow-xs group-hover:scale-105 transition-transform">
                    Dr
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    Kontrol / Asesmen Dokter Spesialis Anak
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Evaluasi medis menyeluruh untuk skrining keterlambatan bicara (*speech delay*), tonus otot motorik, autisme, dan penilaian tumbuh kembang pediatrik.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:translate-x-0.5 transition-transform">
                  <span>Pilih Dokter &rarr;</span>
                </div>
              </div>

              {/* Card Psikolog */}
              <div
                onClick={() => {
                  setVisitType("PSYCHOLOGIST_CONSULT");
                  setSelectedPractitionerId("");
                  setStep(2);
                }}
                className={`cursor-pointer p-7 rounded-3xl border-2 transition-all flex flex-col justify-between group ${
                  visitType === "PSYCHOLOGIST_CONSULT"
                    ? "border-sky-500 bg-sky-50/50 shadow-md ring-2 ring-sky-200"
                    : "border-slate-200 bg-white hover:border-sky-300 shadow-xs hover:shadow-md"
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-black text-lg mb-4 shadow-xs group-hover:scale-105 transition-transform">
                    Psi
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    Konsultasi & Asesmen Psikolog Anak
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Konsultasi perilaku, tantrum, kesiapan masuk sekolah, tes psikologi (IQ & bakat), regulasi emosi, serta konseling pola asuh (*parenting*).
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs font-bold text-teal-600 group-hover:translate-x-0.5 transition-transform">
                  <span>Pilih Psikolog &rarr;</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200/80 text-xs text-sky-900 flex items-start gap-2.5">
              <span className="font-bold text-sky-700 bg-sky-200 px-2 py-0.5 rounded-full text-[10px]">INFO</span>
              <span>Untuk pendaftaran sesi terapi rutin lanjutan (Wicara, Okupasi, SI), jadwal ditentukan oleh klinik pasca-asesmen terpadu.</span>
            </div>
          </div>
        )}

        {/* ================= STEP 2: PILIH PRAKTISI ================= */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">
                Pilih {visitType === "DOCTOR_CONSULT" ? "Dokter Spesialis Anak" : "Psikolog Anak"}:
              </h2>
              <button
                type="button"
                onClick={handleRecommendPractitioner}
                className="text-xs font-bold text-sky-600 hover:text-sky-800 underline flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pilihkan Jadwal Terdekat</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {practitioners.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedPractitionerId(p.id);
                    setStep(3);
                  }}
                  className={`cursor-pointer p-6 rounded-3xl border-2 transition-all flex flex-col justify-between group ${
                    selectedPractitionerId === p.id
                      ? "border-sky-500 bg-sky-50/50 shadow-md ring-2 ring-sky-200"
                      : "border-slate-200 bg-white hover:border-sky-300 shadow-xs hover:shadow-md"
                  }`}
                >
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{p.fullName}</h3>
                    <p className="text-xs font-semibold text-sky-600 mt-0.5">{p.title}</p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{p.bio}</p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {p.focusAreas.map((f, i) => (
                        <span key={i} className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sky-500" />
                      <span>{p.scheduleSummary}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:translate-x-0.5 transition-transform">
                    <span>Pilih Tenaga Ahli Ini</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Kembali ke Kategori</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: PILIH TANGGAL & SESI ================= */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/80 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-sky-700 uppercase font-bold tracking-wider">Praktisi Terpilih:</span>
                <div className="text-sm font-black text-slate-900">{selectedPractitioner?.fullName}</div>
                <div className="text-xs text-sky-600 font-medium">{selectedPractitioner?.specialization}</div>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-bold text-sky-600 hover:underline"
              >
                Ganti Praktisi
              </button>
            </div>

            <div>
              <label htmlFor="select-date" className="block text-xs font-bold text-slate-900 mb-1.5">
                Pilih Tanggal Rencana Kunjungan:
              </label>
              <input
                id="select-date"
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full sm:w-72 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 font-medium focus:border-sky-500"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">
                * Booking online tersedia untuk H-0 (hari ini) sampai dengan H+30 ke depan.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Pilih Sesi Praktik yang Tersedia:
              </h3>

              {availableSchedules.length === 0 ? (
                <div className="p-6 rounded-2xl border border-dashed border-slate-300 text-center text-xs text-slate-500">
                  Tidak ada sesi praktik untuk tenaga ahli ini pada hari yang dipilih. Silakan pilih tanggal lain.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableSchedules.map((sch) => {
                    const isSelected = selectedScheduleId === sch.id;
                    return (
                      <div
                        key={sch.id}
                        onClick={() => setSelectedScheduleId(sch.id)}
                        className={`cursor-pointer p-5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                          isSelected
                            ? "border-sky-500 bg-sky-50/50 shadow-md ring-2 ring-sky-200"
                            : "border-slate-200 bg-white hover:border-sky-300 shadow-xs"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-slate-900">
                              {sch.sessionName} ({sch.dayName})
                            </span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold">
                              Kuota: {sch.maxQuota} Pasien
                            </span>
                          </div>
                          <div className="text-base font-black text-sky-600 mb-1">
                            {sch.startTime} – {sch.endTime} WIB
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Estimasi waktu konsultasi: ~{selectedPractitioner?.avgDurationMinutes || 20} menit per pasien.
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#e1e7e2] flex items-center justify-between text-xs font-bold text-[#4a6854]">
                          <span>{isSelected ? "✓ Sesi Dipilih" : "Pilih Sesi Ini"}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#dce4de]">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2 rounded-lg border border-[#dce4de] text-xs font-bold text-[#2c4033] hover:bg-[#f4f7f5] flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Ganti Praktisi</span>
              </button>

              <button
                type="button"
                disabled={!selectedScheduleId}
                onClick={() => setStep(4)}
                className="px-6 py-2.5 rounded-xl bg-[#4a6854] hover:bg-[#3b5443] text-white text-xs font-bold disabled:opacity-50 transition-colors flex items-center gap-2"
              >
                <span>Lanjut Isi Data Pasien</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4: DATA WALI & PASIEN ANAK ================= */}
        {step === 4 && (
          <form onSubmit={handleSubmit} className="space-y-8">
            {submitError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Ringkasan Sesi Terpilih */}
            <div className="p-4 rounded-xl bg-[#f4f7f5] border border-[#cedccf] flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs">
              <div>
                <span className="text-[#4b584f]">Praktisi & Sesi Terpilih:</span>
                <div className="font-bold text-[#1e2621] text-sm">
                  {selectedPractitioner?.fullName}
                </div>
                <div className="text-[#4a6854]">
                  Tanggal: <strong>{selectedDate}</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs font-bold text-[#4a6854] hover:underline self-start sm:self-auto"
              >
                Ubah Waktu
              </button>
            </div>

            {/* A. Data Orang Tua / Wali */}
            <div className="p-6 rounded-2xl border border-[#dce4de] bg-[#fbfbfa] space-y-4">
              <h3 className="text-sm font-bold text-[#1e2621] flex items-center gap-2">
                <User className="w-4 h-4 text-[#4a6854]" />
                <span>A. Identitas Orang Tua / Wali Pendamping</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="guardian-name" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Nama Lengkap Orang Tua / Wali *
                  </label>
                  <input
                    id="guardian-name"
                    type="text"
                    required
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="Contoh: Rina Anggraini"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  />
                </div>

                <div>
                  <label htmlFor="guardian-relation" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Hubungan dengan Anak *
                  </label>
                  <select
                    id="guardian-relation"
                    value={guardianRelation}
                    onChange={(e) => setGuardianRelation(e.target.value as "Ibu" | "Ayah" | "Wali")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  >
                    <option value="Ibu">Ibu Kandung</option>
                    <option value="Ayah">Ayah Kandung</option>
                    <option value="Wali">Wali / Keluarga Lain</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="guardian-wa" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    id="guardian-wa"
                    type="tel"
                    required
                    value={guardianWhatsapp}
                    onChange={(e) => setGuardianWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  />
                  <p className="text-[10px] text-[#4b584f] mt-1">
                    Kode booking dan notifikasi antrian akan dikirimkan ke nomor ini.
                  </p>
                </div>

                <div>
                  <label htmlFor="guardian-email" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Alamat Email (Opsional)
                  </label>
                  <input
                    id="guardian-email"
                    type="email"
                    value={guardianEmail}
                    onChange={(e) => setGuardianEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  />
                </div>
              </div>
            </div>

            {/* B. Data Pasien Anak */}
            <div className="p-6 rounded-2xl border border-[#dce4de] bg-[#fbfbfa] space-y-4">
              <h3 className="text-sm font-bold text-[#1e2621] flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-[#4a6854]" />
                <span>B. Identitas Buah Hati (Pasien)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="child-name" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Nama Lengkap Anak *
                  </label>
                  <input
                    id="child-name"
                    type="text"
                    required
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Contoh: Muhammad Rayhan"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  />
                </div>

                <div>
                  <label htmlFor="child-gender" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Jenis Kelamin *
                  </label>
                  <select
                    id="child-gender"
                    value={childGender}
                    onChange={(e) => setChildGender(e.target.value as "Laki-laki" | "Perempuan")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="child-dob" className="block text-xs font-bold text-[#1e2621] mb-1">
                    Tanggal Lahir Anak *
                  </label>
                  <input
                    id="child-dob"
                    type="date"
                    required
                    value={childBirthDate}
                    onChange={(e) => setChildBirthDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#1e2621] mb-1">
                    Status Kunjungan *
                  </label>
                  <div className="flex gap-4 pt-1">
                    <label className="flex items-center gap-2 text-xs text-[#1e2621] cursor-pointer">
                      <input
                        type="radio"
                        name="patientStatus"
                        checked={isNewPatient === true}
                        onChange={() => setIsNewPatient(true)}
                        className="text-[#4a6854] focus:ring-[#4a6854]"
                      />
                      <span>Pasien Baru (Kunjungan Pertama)</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs text-[#1e2621] cursor-pointer">
                      <input
                        type="radio"
                        name="patientStatus"
                        checked={isNewPatient === false}
                        onChange={() => setIsNewPatient(false)}
                        className="text-[#4a6854] focus:ring-[#4a6854]"
                      />
                      <span>Pasien Kontrol Lama</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* C. Fokus Keluhan & Rujukan */}
            <div className="p-6 rounded-2xl border border-[#dce4de] bg-[#fbfbfa] space-y-4">
              <h3 className="text-sm font-bold text-[#1e2621] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#4a6854]" />
                <span>C. Fokus Keluhan & Catatan Tambahan</span>
              </h3>

              <div>
                <span className="block text-xs font-bold text-[#1e2621] mb-2">
                  Pilih Kategori Keluhan (Bisa pilih lebih dari satu):
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Keterlambatan Bicara (Speech Delay)",
                    "Perilaku / Emosi / Tantrum",
                    "Hiperaktif / Kurang Fokus (ADHD)",
                    "Kontak Mata Minim / Kecurigaan Autisme",
                    "Motorik Kasar / Sering Jatuh",
                    "Motorik Halus / Memegang Pensil",
                    "Sensori Makan / Pilih-Pilih Makanan",
                    "Kesiapan Masuk Sekolah / Tes IQ",
                    "Kontrol Rutin / Evaluasi Berkala",
                  ].map((tag) => {
                    const isChecked = complaintTags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => toggleComplaintTag(tag)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                          isChecked
                            ? "bg-[#2c4033] text-white border-[#2c4033]"
                            : "bg-white text-[#2c4033] border-[#dce4de] hover:border-[#acc3af]"
                        }`}
                      >
                        {isChecked ? `✓ ${tag}` : `+ ${tag}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="complaint-notes" className="block text-xs font-bold text-[#1e2621] mb-1">
                  Catatan Singkat Tambahan Orang Tua (Opsional)
                </label>
                <textarea
                  id="complaint-notes"
                  rows={3}
                  value={complaintNotes}
                  onChange={(e) => setComplaintNotes(e.target.value)}
                  placeholder="Ceritakan gambaran singkat perilaku atau riwayat pemeriksaan sebelumnya..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
                />
              </div>

              <div>
                <label htmlFor="referral-file" className="block text-xs font-bold text-[#1e2621] mb-1">
                  Upload Surat Rujukan / Hasil Pemeriksaan Sebelumnya (Opsional)
                </label>
                <input
                  id="referral-file"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setReferralFileName(e.target.files[0].name);
                    }
                  }}
                  className="text-xs text-[#4b584f]"
                />
                <p className="text-[10px] text-[#4b584f] mt-1">
                  * Format PDF atau Foto JPG maks 5 MB. Dokumen disimpan aman di private storage.
                </p>
              </div>
            </div>

            {/* D. Persetujuan Privasi (Consent UU PDP) */}
            <div className="p-4 rounded-xl bg-[#e5ece7]/60 border border-[#cedccf]">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#2c4033]">
                <input
                  type="checkbox"
                  required
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 text-[#4a6854] focus:ring-[#4a6854] rounded"
                />
                <span className="leading-relaxed">
                  Saya menyatakan bahwa data yang diisi adalah benar, dan saya memberikan persetujuan kepada <strong>Klinik Tumbuh Kembang Anak HAS Agung Sentosa</strong> untuk memproses informasi anak dan keluhan ini demi kepentingan pengaturan nomor antrian dan pelayanan konsultasi medis/psikologis sesuai prinsip UU Perlindungan Data Pribadi (UU PDP).
                </span>
              </label>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Ubah Sesi</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? "Menerbitkan Nomor Antrian..." : "Konfirmasi & Ambil Nomor Antrian"}</span>
              </button>
            </div>
          </form>
        )}

        {/* ================= STEP 5: SUKSES & BUKTI ANTRIAN ================= */}
        {step === 5 && completedBooking && (
          <div className="max-w-2xl mx-auto p-8 rounded-3xl border border-slate-200 bg-slate-50/70 text-center shadow-lg">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-xs">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
              Nomor Antrian Berhasil Diterbitkan!
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Simpan bukti pendaftaran ini untuk verifikasi di meja resepsionis saat kedatangan.
            </p>

            {/* Ticket Card Visual */}
            <div className="bg-white rounded-3xl p-6 border-2 border-dashed border-sky-300 text-left shadow-sm mb-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Kode Booking</span>
                  <div className="text-lg font-black text-sky-600 tracking-tight">{completedBooking.bookingCode}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Nomor Antrian</span>
                  <div className="text-3xl font-black text-slate-900">{completedBooking.formattedQueue}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400">Nama Pasien:</span>
                  <div className="font-bold text-slate-900">{childName}</div>
                </div>
                <div>
                  <span className="text-slate-400">Nama Pendamping:</span>
                  <div className="font-bold text-slate-900">{guardianName} ({guardianRelation})</div>
                </div>
                <div>
                  <span className="text-slate-400">Praktisi:</span>
                  <div className="font-bold text-slate-900">{completedBooking.practitionerName}</div>
                </div>
                <div>
                  <span className="text-slate-400">Tanggal & Sesi:</span>
                  <div className="font-bold text-slate-900">{completedBooking.appointmentDate}</div>
                  <div className="text-sky-600 font-semibold">{completedBooking.sessionName}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-sky-50 text-xs text-sky-900 flex items-center justify-between font-medium border border-sky-100">
                <span>Estimasi Jam Pelayanan:</span>
                <span className="font-black text-sm">~{completedBooking.estimatedTime} WIB</span>
              </div>
            </div>

            <div className="text-xs text-slate-500 leading-relaxed mb-6 space-y-1">
              <p>• Silakan tiba di klinik <strong>15 menit sebelum estimasi jam pelayanan</strong> untuk registrasi ulang.</p>
              <p>• Seluruh pembayaran dilakukan langsung di kasir klinik (tidak ada pungutan biaya registrasi online).</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={`/cek-antrian?code=${completedBooking.bookingCode}&phone=${guardianWhatsapp}`}
                className="px-6 py-3 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-md"
              >
                Pantau Status Antrian Sekarang
              </Link>
              <Link
                href="/"
                className="px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RegistrationPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs">Memuat Formulir Antrian...</div>}>
      <RegistrationFormContent />
    </Suspense>
  );
}
