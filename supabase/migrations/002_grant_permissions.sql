-- ==============================================================================
-- HAS AGUNG SENTOSA (KLINIK TUMBUH KEMBANG ANAK)
-- SUPABASE POSTGRESQL PERMISSIONS 002
-- Memberikan hak akses tabel publik untuk anon dan authenticated role
-- ==============================================================================

-- 1. Izin Akses Schema Public
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Izin Baca Data Publik (Dokter, Jadwal, Fasilitas, Layanan, Galeri, Artikel, FAQ, Profil)
GRANT SELECT ON 
    branches,
    practitioners,
    schedules,
    schedule_overrides,
    services,
    facilities,
    gallery_items,
    articles,
    faqs,
    clinic_settings
TO anon, authenticated;

-- 3. Izin Operasional Antrian & Pesan Kontak untuk Pasien Publik
GRANT SELECT, INSERT ON appointments TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

-- 4. Izin Eksekusi Fungsi RPC Antrian Atomic
GRANT EXECUTE ON FUNCTION book_appointment_atomic TO anon, authenticated;

-- 5. Default Privileges untuk masa mendatang
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon, authenticated;
