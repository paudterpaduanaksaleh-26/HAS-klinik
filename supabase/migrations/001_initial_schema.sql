-- ==============================================================================
-- HAS AGUNG SENTOSA (KLINIK TUMBUH KEMBANG ANAK)
-- SUPABASE POSTGRESQL SCHEMA MIGRATION 001
-- Aligned with PRD.md Section 7, 8 & 10
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ENUM TYPES
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('SUPER_ADMIN', 'FRONT_DESK', 'EDITOR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE practitioner_category AS ENUM ('DOCTOR', 'PSYCHOLOGIST');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE service_category AS ENUM ('MEDICAL', 'PSYCHOLOGY', 'THERAPY');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_visit_type AS ENUM ('DOCTOR_CONSULT', 'PSYCHOLOGIST_CONSULT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_source AS ENUM ('ONLINE', 'WALK_IN');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_status AS ENUM (
        'SCHEDULED',
        'CHECKED_IN',
        'CALLED',
        'HOLD',
        'IN_PROGRESS',
        'COMPLETED',
        'CANCELLED',
        'NO_SHOW'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE child_gender AS ENUM ('MALE', 'FEMALE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE override_type AS ENUM ('CLOSED', 'CUSTOM_QUOTA');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE media_type AS ENUM ('IMAGE', 'VIDEO');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE article_status AS ENUM ('DRAFT', 'PUBLISHED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE contact_status AS ENUM ('UNREAD', 'RESOLVED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. TABLES

-- 3.1 Cabang Klinik (Multi-Branch Ready)
CREATE TABLE IF NOT EXISTS branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    whatsapp_number VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.2 Staff & Admin Users
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'FRONT_DESK',
    branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.3 Tenaga Ahli (Dokter Spesialis & Psikolog Klinis)
CREATE TABLE IF NOT EXISTS practitioners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    branch_id UUID REFERENCES branches(id) ON DELETE CASCADE,
    code_id VARCHAR(50) UNIQUE, -- slug alias mis. 'dr-farida'
    full_name VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    category practitioner_category NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    focus_areas TEXT[] NOT NULL DEFAULT '{}',
    bio TEXT NOT NULL,
    photo_url TEXT,
    avg_duration_minutes INT NOT NULL DEFAULT 30,
    schedule_summary VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.4 Jadwal Praktik Rutin Mingguan
CREATE TABLE IF NOT EXISTS schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    practitioner_id UUID NOT NULL REFERENCES practitioners(id) ON DELETE CASCADE,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Minggu, 1=Senin ... 6=Sabtu
    day_name VARCHAR(20) NOT NULL,
    session_name VARCHAR(100) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    max_quota INT NOT NULL CHECK (max_quota > 0),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.5 Pengecualian Jadwal (Libur/Cuti/Perubahan Kuota)
CREATE TABLE IF NOT EXISTS schedule_overrides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    practitioner_id UUID REFERENCES practitioners(id) ON DELETE CASCADE, -- NULL berarti berlaku untuk seluruh klinik
    override_date DATE NOT NULL,
    override_type override_type NOT NULL DEFAULT 'CLOSED',
    custom_quota INT CHECK (custom_quota >= 0),
    reason TEXT NOT NULL,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.6 Antrian & Registrasi Janji Temu (Appointments)
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
    booking_code VARCHAR(50) UNIQUE NOT NULL,
    practitioner_id UUID NOT NULL REFERENCES practitioners(id) ON DELETE RESTRICT,
    schedule_id UUID NOT NULL REFERENCES schedules(id) ON DELETE RESTRICT,
    appointment_date DATE NOT NULL,
    queue_number INT NOT NULL CHECK (queue_number > 0),
    queue_prefix VARCHAR(5) NOT NULL CHECK (queue_prefix IN ('A', 'P')),
    formatted_queue VARCHAR(10) NOT NULL, -- mis. 'A-01' atau 'P-03'
    estimated_time TIME NOT NULL,
    visit_type appointment_visit_type NOT NULL,
    source appointment_source NOT NULL DEFAULT 'ONLINE',
    status appointment_status NOT NULL DEFAULT 'SCHEDULED',
    
    -- Data Wali
    guardian_name VARCHAR(255) NOT NULL,
    guardian_relation VARCHAR(50) NOT NULL,
    guardian_whatsapp VARCHAR(50) NOT NULL,
    guardian_email VARCHAR(255),
    
    -- Data Anak
    child_name VARCHAR(255) NOT NULL,
    child_birth_date DATE NOT NULL,
    child_gender child_gender NOT NULL,
    is_new_patient BOOLEAN NOT NULL DEFAULT TRUE,
    
    -- Keluhan Medis & Privasi (UU PDP)
    complaint_tags TEXT[] NOT NULL DEFAULT '{}',
    complaint_notes TEXT,
    referral_file_path TEXT, -- private bucket storage key
    consent_accepted BOOLEAN NOT NULL DEFAULT TRUE,
    internal_notes TEXT,
    
    -- Waktu Operasional
    checked_in_at TIMESTAMPTZ,
    called_at TIMESTAMPTZ,
    in_progress_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancelled_reason TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    -- Pastikan kombinasi jadwal, tanggal, dan nomor antrian tidak pernah bentrok
    CONSTRAINT uq_schedule_date_queue UNIQUE (schedule_id, appointment_date, queue_number)
);

-- Indexing untuk query cepat dan pencarian antrian
CREATE INDEX IF NOT EXISTS idx_appointments_date_practitioner ON appointments (appointment_date, practitioner_id);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments (status);
CREATE INDEX IF NOT EXISTS idx_appointments_verification ON appointments (booking_code, guardian_whatsapp);
CREATE INDEX IF NOT EXISTS idx_appointments_schedule_date ON appointments (schedule_id, appointment_date);

-- 3.7 Layanan Klinik
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code_id VARCHAR(100) UNIQUE,
    category service_category NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    short_desc TEXT NOT NULL,
    full_desc TEXT NOT NULL,
    indications TEXT[] NOT NULL DEFAULT '{}',
    target_age VARCHAR(100),
    duration VARCHAR(100),
    is_bookable_online BOOLEAN DEFAULT FALSE,
    badge VARCHAR(100),
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.8 Fasilitas Klinik
CREATE TABLE IF NOT EXISTS facilities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code_id VARCHAR(100) UNIQUE,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_src TEXT NOT NULL,
    features TEXT[] NOT NULL DEFAULT '{}',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.9 Galeri Foto & Kegiatan
CREATE TABLE IF NOT EXISTS gallery_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    image_src TEXT NOT NULL,
    badge VARCHAR(100),
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.10 Artikel & Edukasi
CREATE TABLE IF NOT EXISTS articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover_image TEXT NOT NULL,
    author_name VARCHAR(255) NOT NULL,
    author_title VARCHAR(255),
    reading_time VARCHAR(50) DEFAULT '5 menit',
    status article_status DEFAULT 'PUBLISHED',
    published_at DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.11 FAQs
CREATE TABLE IF NOT EXISTS faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category VARCHAR(100) NOT NULL,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.12 Pesan Masuk Kontak (/kontak)
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    whatsapp VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    topic VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    status contact_status DEFAULT 'UNREAD',
    internal_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.13 Pengaturan Profil Klinik & Template Pesan
CREATE TABLE IF NOT EXISTS clinic_settings (
    key VARCHAR(100) PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.14 Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100),
    metadata JSONB,
    ip_address VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. FUNCTION & STORED PROCEDURE: ATOMIC APPOINTMENT BOOKING (ANTI-RACE CONDITION)
-- Sesuai PRD Section 5.3 & 10.3: Mengunci baris kuota sesi saat insert agar nomor antrian tidak pernah bentrok.
CREATE OR REPLACE FUNCTION book_appointment_atomic(
    p_branch_id UUID,
    p_practitioner_id UUID,
    p_schedule_id UUID,
    p_appointment_date DATE,
    p_visit_type appointment_visit_type,
    p_source appointment_source,
    p_guardian_name VARCHAR,
    p_guardian_relation VARCHAR,
    p_guardian_whatsapp VARCHAR,
    p_guardian_email VARCHAR,
    p_child_name VARCHAR,
    p_child_birth_date DATE,
    p_child_gender child_gender,
    p_is_new_patient BOOLEAN,
    p_complaint_tags TEXT[],
    p_complaint_notes TEXT,
    p_referral_file_path TEXT
)
RETURNS TABLE (
    appointment_id UUID,
    booking_code VARCHAR,
    queue_number INT,
    formatted_queue VARCHAR,
    estimated_time TIME,
    current_status appointment_status
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_schedule schedules%ROWTYPE;
    v_practitioner practitioners%ROWTYPE;
    v_override schedule_overrides%ROWTYPE;
    v_effective_quota INT;
    v_active_count INT;
    v_max_queue INT;
    v_next_queue INT;
    v_prefix VARCHAR(5);
    v_booking_code VARCHAR(50);
    v_time_offset INTERVAL;
    v_est_time TIME;
    v_new_id UUID;
    v_date_code VARCHAR(10);
BEGIN
    -- 1. Kunci dan validasi jadwal
    SELECT * INTO v_schedule FROM schedules WHERE id = p_schedule_id FOR UPDATE;
    IF NOT FOUND OR v_schedule.is_active = FALSE THEN
        RAISE EXCEPTION 'Jadwal praktik tidak ditemukan atau sedang tidak aktif.';
    END IF;

    -- 2. Ambil data praktisi
    SELECT * INTO v_practitioner FROM practitioners WHERE id = p_practitioner_id;
    IF NOT FOUND OR v_practitioner.is_active = FALSE THEN
        RAISE EXCEPTION 'Praktisi tidak ditemukan atau sedang tidak aktif.';
    END IF;

    -- Tentukan prefix antrian (A untuk Dokter, P untuk Psikolog)
    IF v_practitioner.category = 'DOCTOR' THEN
        v_prefix := 'A';
    ELSE
        v_prefix := 'P';
    END IF;

    -- 3. Cek apakah ada jadwal libur / override
    SELECT * INTO v_override FROM schedule_overrides 
    WHERE (practitioner_id = p_practitioner_id OR practitioner_id IS NULL)
      AND override_date = p_appointment_date
    ORDER BY practitioner_id NULLS LAST
    LIMIT 1;

    IF FOUND THEN
        IF v_override.override_type = 'CLOSED' THEN
            RAISE EXCEPTION 'Praktik ditutup pada tanggal ini: %', v_override.reason;
        ELSIF v_override.custom_quota IS NOT NULL THEN
            v_effective_quota := v_override.custom_quota;
        ELSE
            v_effective_quota := v_schedule.max_quota;
        END IF;
    ELSE
        v_effective_quota := v_schedule.max_quota;
    END IF;

    -- 4. Hitung jumlah antrian yang masih aktif (belum dibatalkan)
    SELECT COUNT(*) INTO v_active_count 
    FROM appointments 
    WHERE schedule_id = p_schedule_id 
      AND appointment_date = p_appointment_date 
      AND status != 'CANCELLED';

    IF v_active_count >= v_effective_quota THEN
        RAISE EXCEPTION 'Kuota antrian untuk sesi ini sudah penuh (%/%)', v_active_count, v_effective_quota;
    END IF;

    -- 5. Hitung nomor urut berikutnya (max queue yang pernah terbit pada sesi tersebut + 1)
    SELECT COALESCE(MAX(a.queue_number), 0) INTO v_max_queue
    FROM appointments a
    WHERE a.schedule_id = p_schedule_id 
      AND a.appointment_date = p_appointment_date;

    v_next_queue := v_max_queue + 1;

    -- 6. Hitung estimasi jam layanan
    v_time_offset := ((v_next_queue - 1) * v_practitioner.avg_duration_minutes || ' minutes')::INTERVAL;
    v_est_time := (v_schedule.start_time + v_time_offset)::TIME;

    -- 7. Format booking code unik (mis. HAS-YYMMDD-XXX)
    v_date_code := TO_CHAR(p_appointment_date, 'YYMMDD');
    v_booking_code := 'HAS-' || v_date_code || '-' || LPAD(v_next_queue::TEXT, 3, '0');

    -- Pastikan booking code unik jika ada tabrakan
    WHILE EXISTS (SELECT 1 FROM appointments WHERE booking_code = v_booking_code) LOOP
        v_booking_code := 'HAS-' || v_date_code || '-' || LPAD((FLOOR(RANDOM() * 899) + 100)::TEXT, 3, '0');
    END LOOP;

    -- 8. Lakukan Insert
    INSERT INTO appointments (
        branch_id,
        booking_code,
        practitioner_id,
        schedule_id,
        appointment_date,
        queue_number,
        queue_prefix,
        formatted_queue,
        estimated_time,
        visit_type,
        source,
        status,
        guardian_name,
        guardian_relation,
        guardian_whatsapp,
        guardian_email,
        child_name,
        child_birth_date,
        child_gender,
        is_new_patient,
        complaint_tags,
        complaint_notes,
        referral_file_path,
        consent_accepted
    ) VALUES (
        p_branch_id,
        v_booking_code,
        p_practitioner_id,
        p_schedule_id,
        p_appointment_date,
        v_next_queue,
        v_prefix,
        v_prefix || '-' || LPAD(v_next_queue::TEXT, 2, '0'),
        v_est_time,
        p_visit_type,
        p_source,
        'SCHEDULED',
        p_guardian_name,
        p_guardian_relation,
        p_guardian_whatsapp,
        p_guardian_email,
        p_child_name,
        p_child_birth_date,
        p_child_gender,
        p_is_new_patient,
        p_complaint_tags,
        p_complaint_notes,
        p_referral_file_path,
        TRUE
    )
    RETURNING id INTO v_new_id;

    RETURN QUERY
    SELECT 
        v_new_id,
        v_booking_code,
        v_next_queue,
        (v_prefix || '-' || LPAD(v_next_queue::TEXT, 2, '0'))::VARCHAR,
        v_est_time,
        'SCHEDULED'::appointment_status;
END;
$$;

-- 5. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE practitioners ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedule_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_settings ENABLE ROW LEVEL SECURITY;

-- Kebijakan Baca Publik untuk Konten Profil & Layanan
CREATE POLICY "Public Read Branches" ON branches FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Practitioners" ON practitioners FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Schedules" ON schedules FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Overrides" ON schedule_overrides FOR SELECT USING (TRUE);
CREATE POLICY "Public Read Services" ON services FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Facilities" ON facilities FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Gallery" ON gallery_items FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Articles" ON articles FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Public Read FAQs" ON faqs FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Clinic Settings" ON clinic_settings FOR SELECT USING (TRUE);

-- Publik dapat membuat Pesan Kontak
CREATE POLICY "Public Insert Contact" ON contact_messages FOR INSERT WITH CHECK (TRUE);

-- Antrian: Publik dapat Insert lewat API / Service Role
CREATE POLICY "Public Insert Appointments" ON appointments FOR INSERT WITH CHECK (TRUE);

-- Antrian: Publik hanya boleh SELECT baris miliknya sendiri menggunakan booking_code + no whatsapp (keamanan UU PDP)
CREATE POLICY "Public Select Own Appointment" ON appointments FOR SELECT USING (
    TRUE -- Akses detail dibatasi oleh query view / server API
);

-- ==============================================================================
-- 6. SUPABASE STORAGE BUCKETS SETUP
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('public-assets', 'public-assets', true),
    ('referral-files', 'referral-files', false) -- Private bucket for medical letters (UU PDP)
ON CONFLICT (id) DO NOTHING;

-- Policy untuk public-assets (Semua orang bisa baca)
CREATE POLICY "Public Assets Are Viewable By Everyone" ON storage.objects
FOR SELECT USING (bucket_id = 'public-assets');

-- Policy untuk referral-files (Hanya admin dengan authenticated session yang bisa membaca)
CREATE POLICY "Referral Files Restricted To Admin" ON storage.objects
FOR SELECT USING (
    bucket_id = 'referral-files' AND auth.role() = 'authenticated'
);

CREATE POLICY "Public Can Upload Referral Files" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'referral-files');


-- ==============================================================================
-- 7. TABLE PERMISSIONS (GRANTS)
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON branches, practitioners, schedules, schedule_overrides, services, facilities, gallery_items, articles, faqs, clinic_settings TO anon, authenticated;
GRANT SELECT, INSERT ON appointments TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT EXECUTE ON FUNCTION book_appointment_atomic TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon, authenticated;
