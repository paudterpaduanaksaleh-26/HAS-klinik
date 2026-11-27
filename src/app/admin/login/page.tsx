"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Lock, Mail, AlertCircle, ArrowLeft } from "lucide-react";
import { clinicProfile } from "@/lib/initial-data";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // Autentikasi Staf / Super Admin
    if (
      ((email === "admin@hasagungsentosa.id" || email === "admin@haskidsclinic.id") && password === "admin123") ||
      ((email === "frontdesk@hasagungsentosa.id" || email === "frontdesk@haskidsclinic.id") && password === "frontdesk123")
    ) {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "has_admin_session",
          JSON.stringify({
            email,
            role: email.startsWith("super") || email.startsWith("admin") ? "SUPER_ADMIN" : "FRONT_DESK",
            name: email.startsWith("admin") ? "Super Admin Manajemen" : "Resepsionis Front-Desk",
          })
        );
      }
      router.push("/admin");
    } else {
      setErrorMsg("Kombinasi Email atau Password salah. Silakan periksa kembali.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#dce4de] shadow-lg p-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a6854] hover:text-[#2c4033] mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website Publik</span>
          </Link>

          <div className="w-12 h-12 rounded-2xl bg-[#4a6854] text-white flex items-center justify-center font-bold text-2xl mb-4">
            H
          </div>
          <h1 className="text-xl font-black text-[#1e2621]">Portal Staf & Resepsionis</h1>
          <p className="text-xs text-[#4b584f] mt-1">
            Masuk untuk mengecek antrian, check-in pasien, panggil nomor giliran, dan mengelola konten.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold text-[#1e2621] mb-1">
              Email Resmi Staf
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#4a6854] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hasagungsentosa.id"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-pwd" className="block text-xs font-bold text-[#1e2621] mb-1">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#4a6854] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-pwd"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#dce4de] bg-white text-xs text-[#1e2621] focus:border-[#4a6854]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#4a6854] hover:bg-[#3b5443] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors disabled:opacity-50 mt-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{loading ? "Memverifikasi..." : "Masuk ke Panel Admin"}</span>
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div className="mt-6 p-3.5 rounded-xl bg-[#f4f7f5] border border-[#cedccf] text-[11px] text-[#2c4033] space-y-1">
          <div className="font-bold">Akun Percobaan (Demo Ready):</div>
          <div>• Admin: <code>admin@hasagungsentosa.id</code> (pass: <code>admin123</code>)</div>
          <div>• Front-Desk: <code>frontdesk@hasagungsentosa.id</code> (pass: <code>frontdesk123</code>)</div>
        </div>
      </div>
    </div>
  );
}
