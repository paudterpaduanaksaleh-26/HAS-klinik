# HAS Agung Sentosa — Website & Sistem Antrian Digital
**Klinik Tumbuh Kembang Anak HAS Agung Sentosa**

Aplikasi website resmi dan sistem antrian digital terpadu untuk klinik tumbuh kembang anak, mencakup pendaftaran antrian kontrol dokter dan psikolog online, pemantauan nomor antrian live, direktori tim ahli, katalog layanan & fasilitas, galeri foto, artikel edukasi, serta panel admin operasional front-desk berbasis Supabase PostgreSQL.

## Fitur Utama
1. **Registrasi Antrian Online (Guest Booking):** Pendaftaran 5 langkah tanpa wajib buat akun, kuota real-time, dan penerbitan kode booking unik.
2. **Cek & Pantau Antrian Live (`/cek-antrian`):** Cek status antrian pribadi dengan kode booking + verifikasi nomor WA, serta live monitor nomor yang sedang dipanggil.
3. **Panel Admin Operasional (`/admin`):** Dashboard KPI, alur status antrian (Check-in, Panggil, Hold, Sedang Dilayani, Selesai), input pasien walk-in, dan 1-click WhatsApp.
4. **Backend Supabase PostgreSQL:** Skema relasional dengan atomic booking RPC (`book_appointment_atomic`) anti-race condition dan private storage untuk berkas rujukan.

## Menjalankan Proyek
```bash
npm install
npm run build
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.
