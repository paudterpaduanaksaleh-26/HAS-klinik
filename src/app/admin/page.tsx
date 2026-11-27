"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Users,
  Clock,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Phone,
  Search,
  Plus,
  LogOut,
  RefreshCw,
  FileSpreadsheet,
  PauseCircle,
  PlayCircle,
  MessageSquare,
  Shield,
  Layers,
  FileText,
  Sparkles,
  Calendar,
  AlertTriangle,
  Mail,
  Save,
  Check,
  Building,
} from "lucide-react";
import { Appointment, QueueStatus, Practitioner, PracticeSchedule, ContactMessage } from "@/types";
import { initialPractitioners, initialSchedules, clinicProfile } from "@/lib/initial-data";

type AdminTab = "QUEUE" | "PRACTITIONERS" | "INBOX" | "SETTINGS";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<{ email: string; role: string; name: string } | null>(null);
  const [currentTab, setCurrentTab] = useState<AdminTab>("QUEUE");

  // Queue State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("" );

  // Modals
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);
  const [showWalkInModal, setShowWalkInModal] = useState(false);
  const [walkInPracId, setWalkInPracId] = useState(initialPractitioners[0]?.id || "");
  const [walkInChildName, setWalkInChildName] = useState("");
  const [walkInGuardianName, setWalkInGuardianName] = useState("");
  const [walkInPhone, setWalkInPhone] = useState("");
  const [walkInSubmitting, setWalkInSubmitting] = useState(false);

  // Schedule Override State
  const [overrides, setOverrides] = useState<
    { id: string; practitionerId: string; date: string; reason: string; type: "CLOSED" }[]
  >([
    {
      id: "ov-1",
      practitionerId: "dr-dimas",
      date: "2026-12-05",
      reason: "Cuti Seminar Pediatri Nasional",
      type: "CLOSED",
    },
  ]);
  const [overrideDate, setOverrideDate] = useState("");
  const [overridePracId, setOverridePracId] = useState("all");
  const [overrideReason, setOverrideReason] = useState("");

  // Contact Messages State
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [filterInbox, setFilterInbox] = useState<"ALL" | "UNREAD" | "RESOLVED">("ALL");

  // Clinic Settings State
  const [profileData, setProfileData] = useState(clinicProfile);
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("has_admin_session");
      if (!saved) {
        router.push("/admin/login");
        return;
      }
      setSession(JSON.parse(saved));
    }
  }, [router]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/appointments?date=${selectedDate}`);
      const json = await res.json();
      if (json.data) {
        setAppointments(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchInbox = async () => {
    try {
      const res = await fetch("/api/contact");
      const json = await res.json();
      if (json.data) {
        setContactMessages(json.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  useEffect(() => {
    if (currentTab === "INBOX") {
      fetchInbox();
    }
  }, [currentTab]);

  const handleUpdateStatus = async (id: string, newStatus: QueueStatus) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchAppointments();
        if (selectedApt && selectedApt.id === id) {
          setSelectedApt((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddWalkIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setWalkInSubmitting(true);

    try {
      const prac = initialPractitioners.find((p) => p.id === walkInPracId);
      const visitType = prac?.category === "DOCTOR" ? "DOCTOR_CONSULT" : "PSYCHOLOGIST_CONSULT";

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practitionerId: walkInPracId,
          scheduleId: "sch-farida-sen-1",
          appointmentDate: selectedDate,
          visitType,
          source: "WALK_IN",
          guardianName: walkInGuardianName,
          guardianRelation: "Wali",
          guardianWhatsapp: walkInPhone,
          childName: walkInChildName,
          childBirthDate: "2022-01-01",
          childGender: "Laki-laki",
          isNewPatient: true,
          complaintTags: ["Walk-In Langsung"],
          complaintNotes: "Pendaftaran langsung di resepsionis klinik.",
          consentAccepted: true,
        }),
      });

      if (res.ok) {
        setShowWalkInModal(false);
        setWalkInChildName("");
        setWalkInGuardianName("");
        setWalkInPhone("");
        fetchAppointments();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setWalkInSubmitting(false);
    }
  };

  const handleExportCSV = () => {
    const headers = ["Kode Booking,No Antrian,Pasien,Wali,WhatsApp,Praktisi,Tanggal,Status,Sumber"];
    const rows = filteredAppointments.map((a) => {
      const prac = initialPractitioners.find((p) => p.id === a.practitionerId)?.fullName || "";
      return `"${a.bookingCode}","${a.formattedQueue}","${a.childName}","${a.guardianName}","${a.guardianWhatsapp}","${prac}","${a.appointmentDate}","${a.status}","${a.source}"`;
    });
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Antrian-HAS-Agung-Sentosa-${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleToggleMessageStatus = async (id: string, currentStatus: "UNREAD" | "RESOLVED") => {
    const newStatus = currentStatus === "UNREAD" ? "RESOLVED" : "UNREAD";
    try {
      const res = await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setContactMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideDate || !overrideReason) return;
    const newOv = {
      id: `ov-${Date.now()}`,
      practitionerId: overridePracId,
      date: overrideDate,
      reason: overrideReason,
      type: "CLOSED" as const,
    };
    setOverrides([...overrides, newOv]);
    setOverrideDate("");
    setOverrideReason("");
  };

  const handleRemoveOverride = (id: string) => {
    setOverrides(overrides.filter((o) => o.id !== id));
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("has_admin_session");
    }
    router.push("/admin/login");
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter((apt) => {
    const matchStatus = filterStatus === "ALL" || apt.status === filterStatus;
    const matchCategory =
      filterCategory === "ALL" ||
      (filterCategory === "DOCTOR" && apt.visitType === "DOCTOR_CONSULT") ||
      (filterCategory === "PSYCHOLOGIST" && apt.visitType === "PSYCHOLOGIST_CONSULT");
    const matchSearch =
      apt.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.guardianWhatsapp.includes(searchQuery);
    return matchStatus && matchCategory && matchSearch;
  });

  // KPI Counters
  const totalCount = appointments.length;
  const checkedInCount = appointments.filter((a) => a.status === "CHECKED_IN").length;
  const inProgressCount = appointments.filter(
    (a) => a.status === "IN_PROGRESS" || a.status === "CALLED"
  ).length;
  const completedCount = appointments.filter((a) => a.status === "COMPLETED").length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Top Header Navbar Admin */}
      <header className="bg-slate-900 text-white border-b border-slate-800 px-4 sm:px-8 py-3.5 flex justify-between items-center sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 text-white flex items-center justify-center font-black text-xl shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-black text-sm tracking-tight leading-tight flex items-center gap-1.5">
              <span>HAS Agung Sentosa</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              <span className="text-xs text-sky-400 font-semibold">Panel Operasional</span>
            </div>
            <div className="text-[11px] text-slate-400">
              Login: <strong>{session?.name || "Staf"}</strong> ({session?.role || "FRONT_DESK"})
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="text-xs text-slate-300 hover:text-white underline hidden sm:inline"
          >
            Lihat Website Publik &rarr;
          </Link>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-red-900/80 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Navigation Sub-Bar / Tab Switcher */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2.5">
          <button
            onClick={() => setCurrentTab("QUEUE")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentTab === "QUEUE"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Manajemen Antrian Hari Ini</span>
            {totalCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-sky-200 text-sky-900 text-[10px]">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setCurrentTab("PRACTITIONERS")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentTab === "PRACTITIONERS"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Praktisi & Jadwal Cuti</span>
          </button>

          <button
            onClick={() => setCurrentTab("INBOX")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentTab === "INBOX"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Inbox Pesan Kontak</span>
          </button>

          <button
            onClick={() => setCurrentTab("SETTINGS")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentTab === "SETTINGS"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Profil & Template WA</span>
          </button>
        </div>
      </div>

      {/* Main Admin Content Area */}
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full flex-1">
        {/* ============================================================ */}
        {/* TAB 1: MANAJEMEN ANTRIAN */}
        {/* ============================================================ */}
        {currentTab === "QUEUE" && (
          <div>
            {/* KPI Counter Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Total Pendaftar ({selectedDate}):</span>
                <div className="text-2xl font-black text-slate-900 mt-1">{totalCount} Pasien</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-amber-700 font-medium">Menunggu di Ruang Tunggu:</span>
                <div className="text-2xl font-black text-amber-800 mt-1">{checkedInCount} Pasien</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-teal-700 font-medium">Sedang Dilayani / Dipanggil:</span>
                <div className="text-2xl font-black text-teal-800 mt-1">{inProgressCount} Pasien</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Selesai Konsultasi:</span>
                <div className="text-2xl font-black text-slate-700 mt-1">{completedCount} Pasien</div>
              </div>
            </div>

            {/* Toolbar & Filters */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs mb-6 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <div>
                    <label htmlFor="filter-date" className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                      Tanggal Sesi:
                    </label>
                    <input
                      id="filter-date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="filter-cat" className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                      Kategori Layanan:
                    </label>
                    <select
                      id="filter-cat"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white focus:border-sky-500"
                    >
                      <option value="ALL">Semua Kategori</option>
                      <option value="DOCTOR">Dokter Spesialis Anak</option>
                      <option value="PSYCHOLOGIST">Psikolog Klinis Anak</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="filter-stat" className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                      Status Pasien:
                    </label>
                    <select
                      id="filter-stat"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white focus:border-sky-500"
                    >
                      <option value="ALL">Semua Status</option>
                      <option value="SCHEDULED">Terjadwal</option>
                      <option value="CHECKED_IN">Tiba (Check-In)</option>
                      <option value="CALLED">Dipanggil</option>
                      <option value="HOLD">Hold (Menunggu)</option>
                      <option value="IN_PROGRESS">Sedang Dilayani</option>
                      <option value="COMPLETED">Selesai</option>
                      <option value="CANCELLED">Dibatalkan</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => setShowWalkInModal(true)}
                    className="px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Daftar Walk-In</span>
                  </button>

                  <button
                    onClick={handleExportCSV}
                    className="px-3.5 py-2 rounded-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                    title="Export Antrian ke CSV"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    <span>Export CSV</span>
                  </button>

                  <button
                    onClick={fetchAppointments}
                    className="p-2 rounded-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs"
                    title="Refresh Data"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari cepat: Kode Booking (HAS-xxx), Nama Anak, Nama Wali, atau Nomor WA..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:border-sky-500"
                />
              </div>
            </div>

            {/* Table of Appointments */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                      <th className="py-3.5 px-4">No. Antrian</th>
                      <th className="py-3.5 px-4">Pasien Anak</th>
                      <th className="py-3.5 px-4">Wali & WhatsApp</th>
                      <th className="py-3.5 px-4">Praktisi & Sesi</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Aksi Operasional</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Memuat antrian...
                        </td>
                      </tr>
                    ) : filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Tidak ada antrian pendaftar untuk filter ini.
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((apt) => {
                        const prac = initialPractitioners.find((p) => p.id === apt.practitionerId);
                        return (
                          <tr
                            key={apt.id}
                            className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                            onClick={() => setSelectedApt(apt)}
                          >
                            <td className="py-3.5 px-4 font-black">
                              <span className="text-base text-sky-600 block">{apt.formattedQueue}</span>
                              <span className="text-[10px] text-slate-400 font-mono">{apt.bookingCode}</span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-900">
                              <div>{apt.childName}</div>
                              <div className="text-[10px] text-slate-500 font-normal">
                                {apt.childGender === "Laki-laki" ? "Laki-laki" : "Perempuan"} • {apt.isNewPatient ? "Pasien Baru" : "Pasien Kontrol Lama"}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-700">
                              <div>{apt.guardianName} ({apt.guardianRelation})</div>
                              <div className="text-slate-500 text-[11px] font-mono">{apt.guardianWhatsapp}</div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-700">
                              <div className="font-semibold text-slate-900">{prac?.fullName || apt.practitionerId}</div>
                              <div className="text-[10px] text-teal-700 font-medium">Est. {apt.estimatedTime} WIB</div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                apt.status === "SCHEDULED" ? "bg-slate-100 text-slate-700" :
                                apt.status === "CHECKED_IN" ? "bg-amber-100 text-amber-800 font-black" :
                                apt.status === "CALLED" ? "bg-blue-100 text-blue-800 animate-pulse font-black" :
                                apt.status === "HOLD" ? "bg-orange-100 text-orange-800" :
                                apt.status === "IN_PROGRESS" ? "bg-teal-100 text-teal-800 font-black" :
                                apt.status === "COMPLETED" ? "bg-emerald-100 text-emerald-800" :
                                "bg-red-100 text-red-800"
                              }`}>
                                {apt.status === "SCHEDULED" && "Terjadwal"}
                                {apt.status === "CHECKED_IN" && "Check-In (Tiba)"}
                                {apt.status === "CALLED" && "Dipanggil"}
                                {apt.status === "HOLD" && "Hold"}
                                {apt.status === "IN_PROGRESS" && "Di Ruang Periksa"}
                                {apt.status === "COMPLETED" && "Selesai"}
                                {apt.status === "CANCELLED" && "Batal"}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1.5">
                                {apt.status === "SCHEDULED" && (
                                  <button
                                    onClick={() => handleUpdateStatus(apt.id, "CHECKED_IN")}
                                    className="px-2.5 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold shadow-xs"
                                  >
                                    Check-In
                                  </button>
                                )}
                                {apt.status === "CHECKED_IN" && (
                                  <button
                                    onClick={() => handleUpdateStatus(apt.id, "CALLED")}
                                    className="px-2.5 py-1 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold shadow-xs"
                                  >
                                    Panggil
                                  </button>
                                )}
                                {apt.status === "CALLED" && (
                                  <>
                                    <button
                                      onClick={() => handleUpdateStatus(apt.id, "IN_PROGRESS")}
                                      className="px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold shadow-xs"
                                    >
                                      Masuk Ruang
                                    </button>
                                    <button
                                      onClick={() => handleUpdateStatus(apt.id, "HOLD")}
                                      className="px-2 py-1 rounded-md bg-orange-100 text-orange-800 hover:bg-orange-200 text-[11px] font-semibold"
                                      title="Hold antrian"
                                    >
                                      Hold
                                    </button>
                                  </>
                                )}
                                {apt.status === "HOLD" && (
                                  <button
                                    onClick={() => handleUpdateStatus(apt.id, "CALLED")}
                                    className="px-2.5 py-1 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold"
                                  >
                                    Panggil Ulang
                                  </button>
                                )}
                                {apt.status === "IN_PROGRESS" && (
                                  <button
                                    onClick={() => handleUpdateStatus(apt.id, "COMPLETED")}
                                    className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs"
                                  >
                                    Selesai
                                  </button>
                                )}

                                {/* 1-Click WhatsApp Direct */}
                                <a
                                  href={`https://wa.me/62${apt.guardianWhatsapp.replace(/[^0-9]/g, "").slice(1)}?text=Halo%20${encodeURIComponent(apt.guardianName)},%20kami%20dari%20Klinik%20HAS%20Agung%20Sentosa%20mengenai%20antrian%20${apt.formattedQueue}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50"
                                  title="Chat WhatsApp Orang Tua"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: PRAKTISI, JADWAL & SCHEDULE OVERRIDES */}
        {/* ============================================================ */}
        {currentTab === "PRACTITIONERS" && (
          <div className="space-y-8">
            {/* Practitioners Directory */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Direktori Praktisi Medis & Psikologi</h2>
                  <p className="text-xs text-slate-500">Daftar dokter spesialis anak dan psikolog klinis yang aktif praktik.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {initialPractitioners.map((p) => (
                  <div key={p.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center font-bold text-sky-700 text-lg shrink-0">
                      {p.category === "DOCTOR" ? "Dr" : "Psi"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {p.category === "DOCTOR" ? "Dokter Spesialis" : "Psikolog Klinis"}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Aktif
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 truncate">{p.fullName}</h3>
                      <p className="text-xs text-sky-600 font-medium">{p.specialization}</p>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{p.bio}</p>
                      <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-600 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Estimasi konsultasi: <strong>{p.avgDurationMinutes} menit / pasien</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule Overrides / Blokir Cuti */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Jadwal Cuti Praktisi & Libur Klinik (Schedule Overrides)</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Blokir tanggal tertentu agar pasien tidak dapat mendaftar pada hari cuti atau hari libur nasional klinik.
                </p>
              </div>

              {/* Form Tambah Cuti */}
              <form onSubmit={handleAddOverride} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label htmlFor="ov-date" className="block text-[11px] font-bold text-slate-600 mb-1">
                    Tanggal Ditutup:
                  </label>
                  <input
                    id="ov-date"
                    type="date"
                    required
                    value={overrideDate}
                    onChange={(e) => setOverrideDate(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="ov-prac" className="block text-[11px] font-bold text-slate-600 mb-1">
                    Praktisi / Berlaku Untuk:
                  </label>
                  <select
                    id="ov-prac"
                    value={overridePracId}
                    onChange={(e) => setOverridePracId(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    <option value="all">Seluruh Klinik (Hari Libur)</option>
                    {initialPractitioners.map((p) => (
                      <option key={p.id} value={p.id}>{p.fullName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ov-reason" className="block text-[11px] font-bold text-slate-600 mb-1">
                    Alasan Cuti / Libur:
                  </label>
                  <input
                    id="ov-reason"
                    type="text"
                    required
                    placeholder="Contoh: Cuti Seminar Luar Kota"
                    value={overrideReason}
                    onChange={(e) => setOverrideReason(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    + Tetapkan Blokir Jadwal
                  </button>
                </div>
              </form>

              {/* List of Active Overrides */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Daftar Tanggal Ditutup Saat Ini:</h3>
                {overrides.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">Belum ada blokir cuti aktif.</p>
                ) : (
                  overrides.map((ov) => {
                    const pracName =
                      ov.practitionerId === "all"
                        ? "Seluruh Klinik (Libur Nasional)"
                        : initialPractitioners.find((p) => p.id === ov.practitionerId)?.fullName || ov.practitionerId;
                    return (
                      <div
                        key={ov.id}
                        className="flex items-center justify-between p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                            {ov.date}
                          </span>
                          <span className="font-semibold text-slate-900">{pracName}</span>
                          <span className="text-slate-500">— {ov.reason}</span>
                        </div>
                        <button
                          onClick={() => handleRemoveOverride(ov.id)}
                          className="text-xs font-bold text-red-600 hover:text-red-800"
                        >
                          Hapus Blokir
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: INBOX PESAN KONTAK */}
        {/* ============================================================ */}
        {currentTab === "INBOX" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Inbox Pertanyaan & Pesan Kontak</h2>
                <p className="text-xs text-slate-500">Pesan dari formulir Hubungi Kami di halaman publik (/kontak).</p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterInbox}
                  onChange={(e) => setFilterInbox(e.target.value as any)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="ALL">Semua Pesan</option>
                  <option value="UNREAD">Belum Ditindaklanjuti</option>
                  <option value="RESOLVED">Sudah Selesai</option>
                </select>
                <button
                  onClick={fetchInbox}
                  className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs"
                  title="Refresh Inbox"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {contactMessages
                .filter((m) => filterInbox === "ALL" || m.status === filterInbox)
                .map((msg) => (
                  <div key={msg.id} className="py-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold text-sm text-slate-900">{msg.name}</span>
                        <span className="text-xs text-slate-500 font-mono">({msg.whatsapp})</span>
                        <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-semibold">
                          {msg.topic}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleMessageStatus(msg.id, msg.status)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            msg.status === "UNREAD"
                              ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                              : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          }`}
                        >
                          {msg.status === "UNREAD" ? "Belum Ditindaklanjuti" : "Selesai Ditangani"}
                        </button>
                        <a
                          href={`https://wa.me/62${msg.whatsapp.replace(/[^0-9]/g, "").slice(1)}?text=Halo%20${encodeURIComponent(msg.name)},%20kami%20dari%20Klinik%20HAS%20Agung%20Sentosa%20merespons%20pertanyaan%20Anda:`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Balas via WA</span>
                        </a>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      &ldquo;{msg.message}&rdquo;
                    </p>
                    <div className="text-[10px] text-slate-400">
                      Diterima: {new Date(msg.createdAt).toLocaleString("id-ID")}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: PROFIL & TEMPLATE PESAN WA */}
        {/* ============================================================ */}
        {currentTab === "SETTINGS" && (
          <form onSubmit={handleSaveSettings} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Pengaturan Profil Klinik & Kontak</h2>
                <p className="text-xs text-slate-500">Informasi profil klinik yang tampil pada footer, kontak, dan metadata SEO.</p>
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Pengaturan</span>
              </button>
            </div>

            {settingsSaved && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Pengaturan profil dan template pesan WhatsApp berhasil disimpan!</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Brand Utama</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sub-judul Resmi</label>
                <input
                  type="text"
                  value={profileData.officialSubtitle}
                  onChange={(e) => setProfileData({ ...profileData, officialSubtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Resmi</label>
                <input
                  type="text"
                  value={profileData.whatsapp}
                  onChange={(e) => setProfileData({ ...profileData, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Resmi</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Lengkap</label>
                <input
                  type="text"
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Jam Operasional Klinik</label>
                <input
                  type="text"
                  value={profileData.operatingHours}
                  onChange={(e) => setProfileData({ ...profileData, operatingHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>
          </form>
        )}
      </main>

      {/* ============================================================ */}
      {/* MODAL WALK-IN CEPAT */}
      {/* ============================================================ */}
      {showWalkInModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-slate-900">Pendaftaran Walk-In Langsung</h3>
              <button
                onClick={() => setShowWalkInModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddWalkIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Praktisi Tujuan</label>
                <select
                  value={walkInPracId}
                  onChange={(e) => setWalkInPracId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  {initialPractitioners.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} ({p.category === "DOCTOR" ? "Dokter" : "Psikolog"})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Pasien Anak</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anak"
                  value={walkInChildName}
                  onChange={(e) => setWalkInChildName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Wali / Orang Tua</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Ibu / Ayah"
                  value={walkInGuardianName}
                  onChange={(e) => setWalkInGuardianName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp</label>
                <input
                  type="tel"
                  required
                  placeholder="0812xxxxxxxx"
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowWalkInModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={walkInSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold disabled:opacity-50"
                >
                  {walkInSubmitting ? "Mendaftarkan..." : "Terbitkan Antrian"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* DRAWER / MODAL DETAIL PASIEN */}
      {/* ============================================================ */}
      {selectedApt && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-end">
          <div className="bg-white w-full max-w-lg h-full overflow-y-auto p-6 shadow-2xl border-l border-slate-200 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-start pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    {selectedApt.bookingCode}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-0.5">
                    Antrian {selectedApt.formattedQueue}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedApt(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              {/* Patient Info */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Anak:</span>
                  <span className="font-bold text-slate-900">{selectedApt.childName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tanggal Lahir:</span>
                  <span className="font-semibold text-slate-800">{selectedApt.childBirthDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Jenis Kelamin:</span>
                  <span className="font-semibold text-slate-800">{selectedApt.childGender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status Kunjungan:</span>
                  <span className="font-bold text-sky-700">
                    {selectedApt.isNewPatient ? "Pasien Baru" : "Pasien Lama"}
                  </span>
                </div>
              </div>

              {/* Guardian Info */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Wali:</span>
                  <span className="font-bold text-slate-900">{selectedApt.guardianName} ({selectedApt.guardianRelation})</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Nomor WhatsApp:</span>
                  <a
                    href={`https://wa.me/62${selectedApt.guardianWhatsapp.replace(/[^0-9]/g, "").slice(1)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-600 hover:underline flex items-center gap-1 font-mono"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{selectedApt.guardianWhatsapp}</span>
                  </a>
                </div>
              </div>

              {/* Complaints & Notes */}
              <div className="space-y-2 text-xs">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">Fokus Keluhan:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedApt.complaintTags?.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 text-[11px] font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
                {selectedApt.complaintNotes && (
                  <p className="p-3 rounded-xl bg-slate-50 text-slate-700 border border-slate-200 mt-2">
                    {selectedApt.complaintNotes}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => setSelectedApt(null)}
                className="w-full py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Tutup Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
