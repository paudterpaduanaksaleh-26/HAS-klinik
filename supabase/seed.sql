-- ==============================================================================
-- HAS AGUNG SENTOSA (KLINIK TUMBUH KEMBANG ANAK)
-- SUPABASE SEED DATA
-- Matches src/lib/initial-data.ts
-- ==============================================================================

-- 1. CABANG UTAMA (BRANCH)
INSERT INTO branches (id, name, slug, address, city, phone, whatsapp_number, is_active)
VALUES (
    'b0000001-0000-0000-0000-000000000001',
    'HAS Agung Sentosa — Kebayoran Baru',
    'kebayoran-baru',
    'Jl. Agung Sentosa Raya No. 45, Kebayoran Baru',
    'Jakarta Selatan, DKI Jakarta 12160',
    '(021) 7289-4500',
    '081289004500',
    TRUE
) ON CONFLICT (id) DO NOTHING;

-- 2. AKUN ADMIN DEFAULT (Password default: admin123 / frontdesk123)
-- Password hash menggunakan pgcrypto crypt('password', gen_salt('bf'))
INSERT INTO users (id, name, email, password_hash, role, branch_id, is_active)
VALUES 
    (
        'a0000001-0000-0000-0000-000000000001',
        'Super Admin HAS',
        'admin@hasagungsentosa.id',
        crypt('admin123', gen_salt('bf')),
        'SUPER_ADMIN',
        'b0000001-0000-0000-0000-000000000001',
        TRUE
    ),
    (
        'a0000002-0000-0000-0000-000000000002',
        'Front Desk Resepsionis',
        'frontdesk@hasagungsentosa.id',
        crypt('frontdesk123', gen_salt('bf')),
        'FRONT_DESK',
        'b0000001-0000-0000-0000-000000000001',
        TRUE
    )
ON CONFLICT (email) DO NOTHING;

-- 3. TENAGA AHLI (PRACTITIONERS)
INSERT INTO practitioners (
    id, branch_id, code_id, full_name, title, category, specialization, 
    focus_areas, bio, photo_url, avg_duration_minutes, schedule_summary, is_active, display_order
) VALUES
(
    'c0000001-0000-0000-0000-000000000001',
    'b0000001-0000-0000-0000-000000000001',
    'dr-farida',
    'dr. Farida Rahmawati, Sp.A(K)',
    'Dokter Spesialis Anak — Konsultan Tumbuh Kembang Pediatri',
    'DOCTOR',
    'Neurologi Anak & Tumbuh Kembang Terpadu',
    ARRAY['Keterlambatan Bicara', 'Deteksi Dini Autisme', 'ADHD / Gangguan Atensi', 'Evaluasi Tonus Motorik'],
    'Pengalaman lebih dari 15 tahun dalam asesmen klinis komprehensif tumbuh kembang anak dan koordinasi intervensi terapis multidisiplin.',
    '/images/clinic/doctor-consult-room.jpeg',
    20,
    'Senin, Rabu, Jumat (09.00 - 12.00 & 13.00 - 16.00)',
    TRUE,
    1
),
(
    'c0000002-0000-0000-0000-000000000002',
    'b0000001-0000-0000-0000-000000000001',
    'dr-dimas',
    'dr. Dimas Prasetyo, Sp.A',
    'Dokter Spesialis Anak',
    'DOCTOR',
    'Pediatri Umum & Stimulasi Perkembangan Awal',
    ARRAY['Kontrol Tumbuh Kembang Bayi & Balita', 'Sensori Makan / Feeding Difficulties', 'Imunisasi & Skrining'],
    'Fokus pada deteksi dini keterlambatan perkembangan pada 1000 Hari Pertama Kehidupan (HPK) dan pendekatan nutrisi perkembangan.',
    '/images/clinic/reception-waiting.jpeg',
    15,
    'Selasa, Kamis, Sabtu (08.30 - 12.00)',
    TRUE,
    2
),
(
    'c0000003-0000-0000-0000-000000000003',
    'b0000001-0000-0000-0000-000000000001',
    'psi-anisa',
    'Anisa Wardhani, M.Psi., Psikolog',
    'Psikolog Klinis Anak & Remaja',
    'PSYCHOLOGIST',
    'Psikologi Perkembangan & Play Therapy',
    ARRAY['Regulasi Emosi & Tantrum', 'Kesiapan Masuk Sekolah', 'Terapi Bermain (Play Therapy)', 'Parenting Consult'],
    'Berpengalaman mendampingi orang tua dan anak dalam asesmen kesiapan belajar, penanganan kecemasan, serta terapi afeksi keluarga.',
    '/images/clinic/psychologist-room-play.jpeg',
    45,
    'Senin s.d. Kamis (09.00 - 12.00 & 13.00 - 16.30)',
    TRUE,
    3
),
(
    'c0000004-0000-0000-0000-000000000004',
    'b0000001-0000-0000-0000-000000000001',
    'psi-bima',
    'Bima Wicaksono, M.Psi., Psikolog',
    'Psikolog Klinis Anak',
    'PSYCHOLOGIST',
    'Tes Psikologi, ADHD & Keterampilan Sosial',
    ARRAY['Tes IQ & Asesmen Bakat', 'Social Skills Group', 'Hambatan Perilaku & Interaksi Sosial', 'Konseling Remaja'],
    'Fasilitator aktif Social Skills Group Therapy dan pendampingan asesmen individual anak berkebutuhan khusus.',
    '/images/clinic/psychologist-counseling.jpeg',
    45,
    'Jumat & Sabtu (09.00 - 15.00)',
    TRUE,
    4
)
ON CONFLICT (id) DO NOTHING;

-- 4. JADWAL PRAKTIK (SCHEDULES)
INSERT INTO schedules (id, practitioner_id, day_of_week, day_name, session_name, start_time, end_time, max_quota, is_active)
VALUES
-- dr. Farida (Senin, Rabu, Jumat)
('d1010000-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 1, 'Senin', 'Sesi Pagi', '09:00', '12:00', 8, TRUE),
('d1020000-0000-0000-0000-000000000002', 'c0000001-0000-0000-0000-000000000001', 1, 'Senin', 'Sesi Siang', '13:00', '16:00', 8, TRUE),
('d1030000-0000-0000-0000-000000000003', 'c0000001-0000-0000-0000-000000000001', 3, 'Rabu', 'Sesi Pagi', '09:00', '12:00', 8, TRUE),
('d1040000-0000-0000-0000-000000000004', 'c0000001-0000-0000-0000-000000000001', 3, 'Rabu', 'Sesi Siang', '13:00', '16:00', 8, TRUE),
('d1050000-0000-0000-0000-000000000005', 'c0000001-0000-0000-0000-000000000001', 5, 'Jumat', 'Sesi Pagi', '09:00', '12:00', 8, TRUE),

-- dr. Dimas (Selasa, Kamis, Sabtu)
('d2010000-0000-0000-0000-000000000001', 'c0000002-0000-0000-0000-000000000002', 2, 'Selasa', 'Sesi Pagi', '08:30', '12:00', 10, TRUE),
('d2020000-0000-0000-0000-000000000002', 'c0000002-0000-0000-0000-000000000002', 4, 'Kamis', 'Sesi Pagi', '08:30', '12:00', 10, TRUE),
('d2030000-0000-0000-0000-000000000003', 'c0000002-0000-0000-0000-000000000002', 6, 'Sabtu', 'Sesi Pagi', '08:30', '12:00', 10, TRUE),

-- Anisa (Senin s.d. Kamis)
('d3010000-0000-0000-0000-000000000001', 'c0000003-0000-0000-0000-000000000003', 1, 'Senin', 'Sesi Pagi', '09:00', '12:00', 4, TRUE),
('d3020000-0000-0000-0000-000000000002', 'c0000003-0000-0000-0000-000000000003', 1, 'Senin', 'Sesi Siang', '13:00', '16:30', 4, TRUE),
('d3030000-0000-0000-0000-000000000003', 'c0000003-0000-0000-0000-000000000003', 2, 'Selasa', 'Sesi Pagi', '09:00', '12:00', 4, TRUE),
('d3040000-0000-0000-0000-000000000004', 'c0000003-0000-0000-0000-000000000003', 3, 'Rabu', 'Sesi Pagi', '09:00', '12:00', 4, TRUE),
('d3050000-0000-0000-0000-000000000005', 'c0000003-0000-0000-0000-000000000003', 4, 'Kamis', 'Sesi Pagi', '09:00', '12:00', 4, TRUE),

-- Bima (Jumat, Sabtu)
('d4010000-0000-0000-0000-000000000001', 'c0000004-0000-0000-0000-000000000004', 5, 'Jumat', 'Sesi Pagi', '09:00', '12:00', 4, TRUE),
('d4020000-0000-0000-0000-000000000002', 'c0000004-0000-0000-0000-000000000004', 5, 'Jumat', 'Sesi Siang', '13:00', '15:00', 3, TRUE),
('d4030000-0000-0000-0000-000000000003', 'c0000004-0000-0000-0000-000000000004', 6, 'Sabtu', 'Sesi Pagi', '09:00', '12:00', 4, TRUE)
ON CONFLICT (id) DO NOTHING;

-- 5. LAYANAN KLINIK (SERVICES)
INSERT INTO services (code_id, category, name, slug, short_desc, full_desc, indications, target_age, duration, is_bookable_online, badge, display_order)
VALUES
(
    'srv-dokter-spesialis',
    'MEDICAL',
    'Konsultasi Dokter Spesialis Anak (Tumbuh Kembang)',
    'konsultasi-dokter-spesialis-anak',
    'Pemeriksaan medis menyeluruh terhadap tahapan pertumbuhan fisik, neuromotorik, dan deteksi dini penyimpangan tumbuh kembang anak.',
    'Pemeriksaan dipimpin langsung oleh Dokter Spesialis Anak konsultan tumbuh kembang. Menggunakan instrumen skrining terstandar internasional untuk mendiagnosis spektrum autisme, ADHD, gangguan neuromotorik, dan keterlambatan global.',
    ARRAY['Anak belum berbicara sesuai usia (speech delay)', 'Kontak mata minim atau pola intervensi sosial terbatas', 'Gangguan motorik kasar/halus atau gerakan repetitif', 'Evaluasi kontrol berkala pasien lama'],
    '0 – 18 Tahun',
    '15 – 30 Menit',
    TRUE,
    'Pintu Masuk Asesmen Medis',
    1
),
(
    'srv-asesmen-terpadu',
    'MEDICAL',
    'Asesmen Tumbuh Kembang Multidisiplin',
    'asesmen-tumbuh-kembang-multidisiplin',
    'Evaluasi kolaboratif komprehensif antara dokter spesialis anak, psikolog, dan tim terapis untuk merumuskan IEP (Individualized Education/Therapy Plan).',
    'Model asesmen terpadu seperti standar referensi Klinik Pela 9. Pasien diobservasi di berbagai parameter sebelum diterbitkan peta jalan terapi.',
    ARRAY['Kecurigaan keterlambatan perkembangan ganda', 'Rekomendasi penempatan sekolah inklusi / terapi intensif'],
    '1 – 12 Tahun',
    '60 – 90 Menit',
    TRUE,
    'Rekomendasi Utama Pasien Baru',
    2
),
(
    'srv-konseling-psikologi',
    'PSYCHOLOGY',
    'Konseling & Asesmen Psikologi Anak / Remaja',
    'konseling-asesmen-psikologi',
    'Pendampingan kesehatan mental, emosi, perilaku, serta konsultasi pola asuh (parenting consultation) bersama psikolog klinis berlisensi.',
    'Ruang konseling ramah anak yang hangat dan privat. Menangani tantrum ekstrem, kecemasan sekolah, kesulitan adaptasi sosial, hingga konseling pra-remaja.',
    ARRAY['Tantrum berkepanjangan dan kesulitan regulasi emosi', 'Kecemasan perpisahan (separation anxiety) atau fobia sekolah', 'Konflik pengasuhan dan komunikasi orang tua-anak'],
    '2 – 18 Tahun & Orang Tua',
    '45 – 60 Menit',
    TRUE,
    'Bisa Pilih Psikolog',
    3
),
(
    'srv-tes-psikologi',
    'PSYCHOLOGY',
    'Tes Psikologi (IQ, Kesiapan Sekolah & Minat Bakat)',
    'tes-psikologi-anak',
    'Pemeriksaan psikometri terstandar untuk memetakan potensi kognitif, profil kecerdasan majemuk, dan kesiapan masuk SD/SMP.',
    'Menggunakan alat tes baku (WPPSI, WISC, NST, Stanford-Binet). Menghasilkan laporan tertulis resmi dan sesi penjelasan langsung bagi orang tua.',
    ARRAY['Persyaratan seleksi sekolah dasar / akselerasi', 'Mengetahui potensi kesulitan belajar spesifik (disleksia, diskalkulia)', 'Pemetaan gaya belajar dan minat'],
    '4 – 18 Tahun',
    '90 – 120 Menit',
    TRUE,
    NULL,
    4
),
(
    'srv-play-therapy',
    'PSYCHOLOGY',
    'Play Therapy & Social Skills Group',
    'play-therapy-social-skills',
    'Intervensi psikologis berbasis media bermain terarah untuk mengekspresikan emosi dan melatih interaksi sosial sebaya.',
    'Dilakukan di ruang bermain khusus dengan alat terapi simbolik. Melatih anak membaca isyarat sosial, bergantian, berbagi, dan mengatasi rasa frustrasi.',
    ARRAY['Anak penyendiri atau kesulitan berteman', 'Trauma emosional ringan / pasca perubahan lingkungan keluarga'],
    '3 – 10 Tahun',
    '45 Menit',
    TRUE,
    NULL,
    5
),
(
    'srv-terapi-wicara',
    'THERAPY',
    'Terapi Wicara (Speech & Language Therapy)',
    'terapi-wicara',
    'Program stimulasi komunikasi verbal, artikulasi bicara, pemahaman bahasa reseptif-ekspresif, dan penguatan oromotor.',
    'Dilaksanakan di ruang terapi wicara berstandar dengan cermin terapi, jadwal visual, dan alat peraga interaktif. Dijadwalkan oleh klinik setelah rekomendasi dokter/psikolog.',
    ARRAY['Speech delay (terlambat bicara)', 'Gagap / artikulasi cadel / apraxia', 'Kesulitan mengunyah/menelan (gangguan oromotor)'],
    '1.5 – 12 Tahun',
    '45 Menit / Sesi',
    FALSE,
    'Jadwal Pasca Asesmen',
    6
),
(
    'srv-terapi-okupasi',
    'THERAPY',
    'Terapi Okupasi (Occupational Therapy)',
    'terapi-okupasi',
    'Melatih kemandirian aktivitas hidup sehari-hari (ADL), koordinasi motorik halus, integrasi bilateral, dan fokus tugas visual.',
    'Anak dilatih memegang alat tulis, mengancing baju, koordinasi mata-tangan, serta kemampuan mempertahankan atensi pada meja tugas.',
    ARRAY['Belum mandiri makan/pakai baju sendiri', 'Kesulitan memegang pensil / menggunting', 'Mudah terdistraksi dan impulsif'],
    '2 – 14 Tahun',
    '45 Menit / Sesi',
    FALSE,
    'Jadwal Pasca Asesmen',
    7
),
(
    'srv-sensori-integrasi',
    'THERAPY',
    'Terapi Sensori Integrasi (Sensory Integration)',
    'sensori-integrasi',
    'Optimalisasi pemrosesan rangsang sensorik vestibular, proprioseptif, dan taktil di ruang gym terapi terapeutik.',
    'Menggunakan ayunan terapeutik, dinding panjat, trampolin mini, dan lintasan rintangan untuk menyeimbangkan stimulasi sensori anak.',
    ARRAY['Sensori seeking (tidak bisa diam, suka menabrakkan diri)', 'Sensori avoiding (takut ketinggian, geli tekstur tertentu, sensitif suara bising)'],
    '2 – 12 Tahun',
    '45 Menit / Sesi',
    FALSE,
    'Jadwal Pasca Asesmen',
    8
),
(
    'srv-terapi-perilaku',
    'THERAPY',
    'Terapi Perilaku (Behavior Therapy / ABA)',
    'terapi-perilaku-aba',
    'Modifikasi perilaku adaptif dengan teknik penguatan positif untuk meminimalkan tantrum, agresi, dan melatih kepatuhan instruksi.',
    'Didesain spesifik bagi anak dengan tantangan konsistensi aturan, anak spektrum autisme, atau ADHD agar siap masuk lingkungan sekolah formal.',
    ARRAY['Tantrum destruktif / menyakiti diri sendiri', 'Sulit mengikuti aturan dan instruksi dasar'],
    '2 – 10 Tahun',
    '45 – 60 Menit / Sesi',
    FALSE,
    'Jadwal Pasca Asesmen',
    9
),
(
    'srv-fisioterapi-anak',
    'THERAPY',
    'Fisioterapi Anak & Stimulasi Motorik Kasar',
    'fisioterapi-anak',
    'Penanganan gangguan postur, tonus otot, keseimbangan jalan, serta keterlambatan duduk, merangkak, dan berdiri.',
    'Dilakukan fisioterapis pediatrik berpengalaman untuk melatih kekuatan otot inti, keseimbangan statis-dinamis, dan koreksi pola jalan.',
    ARRAY['Belum berjalan di usia 18 bulan', 'Jalan jinjit (toe walking) atau postur asimetris', 'Kelainan tonus (hipotoni / hipertoni)'],
    '0 – 12 Tahun',
    '45 Menit / Sesi',
    FALSE,
    'Jadwal Pasca Asesmen',
    10
)
ON CONFLICT (slug) DO NOTHING;

-- 6. FASILITAS KLINIK (FACILITIES)
INSERT INTO facilities (code_id, title, category, description, image_src, features, display_order)
VALUES
(
    'fac-reception',
    'Area Resepsionis & Ruang Tunggu Ramah Anak',
    'Area Publik',
    'Desain interior modern bernuansa sage green dan kayu hangat. Dilengkapi tempat duduk ergonomis, rak buku bacaan edukatif, dan sudut bermain anak yang aman.',
    '/images/clinic/reception-main.jpeg',
    ARRAY['Sistem antrian terintegrasi monitor', 'Sudut mainan balok & buku cerita', 'Dispenser air mineral & nursery room higienis', 'Free High-speed Wi-Fi untuk orang tua'],
    1
),
(
    'fac-doctor-room',
    'Ruang Konsultasi Dokter Spesialis Anak',
    'Ruang Medis',
    'Ruang periksa privat yang dirancang hangat dan tidak mengintimidasi buah hati. Dilengkapi tempat tidur periksa dengan seprai bermotif ceria, timbangan bayi digital, dan stadiometer presisi.',
    '/images/clinic/doctor-consult-room.jpeg',
    ARRAY['Alat antropometri terstandar Kemenkes RI', 'Mainan distraksi medis ramah balita', 'Pencahayaan alami dan sirkulasi udara HEPA filter'],
    2
),
(
    'fac-psychologist-play',
    'Ruang Asesmen & Terapi Bermain (Play Therapy Room)',
    'Ruang Psikologi',
    'Ruang kedap suara dengan karpet lembut bertema alami. Dilengkapi lemari mainan terapeutik terbuka, meja gambar mini, dan boneka peran ekspresi emosi.',
    '/images/clinic/psychologist-room-play.jpeg',
    ARRAY['Koleksi boneka ekspresi emosi & miniatur keluarga', 'Meja pasir terapi (Sandplay tray)', 'Papan jadwal visual interaktif'],
    3
),
(
    'fac-sensory-gym',
    'Sensory Integration & Occupational Gym',
    'Ruang Terapi',
    'Area aktivitas sensori-motorik terluas dengan lantai busa pelindung benturan (high-density foam). Dilengkapi ayunan gantung multiposisi, trampolin pegas terlindung, dinding panjat kayu, dan terowongan merangkak.',
    '/images/clinic/therapy-occupational-gym.jpeg',
    ARRAY['Suspension swing system multi-aksial', 'Matras peredam benturan tebal 15cm', 'Bola terapi bobath & balok titian keseimbangan', 'Dinding panjat batu sintetis bersertifikasi keselamatan'],
    4
),
(
    'fac-speech-booth',
    'Ruang Terapi Wicara Individual & Cermin Artikulasi',
    'Ruang Terapi',
    'Bilik terapi wicara privat satu-lawan-satu dengan cermin dinding besar berposisi sejajar mata anak. Dilengkapi media flashcard vokal, alat peraga tiup motorik mulut, dan perangkat software stimulasi bahasa.',
    '/images/clinic/therapy-speech-mirror.jpeg',
    ARRAY['Cermin artikulasi lebar dengan penanda visual posisi lidah', 'Perangkat oromotor (sedotan terapeutik, peluit gradasi, chewy tube)', 'Pustaka flashcard gambar benda & kata kerja lebih dari 500 kartu'],
    5
)
ON CONFLICT (code_id) DO NOTHING;

-- 7. GALERI FOTO (GALLERY ITEMS)
INSERT INTO gallery_items (title, category, description, image_src, badge, display_order)
VALUES
('Meja Resepsionis & Registrasi Pasien', 'Fasilitas Umum', 'Area pendaftaran ramah anak dengan staf front desk yang menyambut hangat setiap keluarga.', '/images/clinic/reception-main.jpeg', 'Pintu Masuk', 1),
('Ruang Pemeriksaan Dokter Spesialis Anak', 'Ruang Dokter', 'Ruang periksa privat yang nyaman untuk konsultasi mendalam dengan dokter konsultan.', '/images/clinic/doctor-consult-room.jpeg', 'Medis', 2),
('Ruang Asesmen Psikologi & Play Therapy', 'Ruang Psikologi', 'Tempat anak mengekspresikan dinamika emosi dan kesiapan belajar secara natural.', '/images/clinic/psychologist-room-play.jpeg', 'Psikologi', 3),
('Ruang Konseling Privat & Diskusi Orang Tua', 'Ruang Psikologi', 'Area diskusi empatik untuk merumuskan strategi pengasuhan positif di rumah.', '/images/clinic/psychologist-counseling.jpeg', 'Konseling', 4),
('Gym Terapi Okupasi & Sensori Integrasi', 'Ruang Terapi', 'Area luas dengan ayunan suspended, trampolin, dan panjat dinding berstandar keamanan tinggi.', '/images/clinic/therapy-occupational-gym.jpeg', 'Sensori Gym', 5),
('Sudut Meja Terapi Okupasi & Kemandirian ADL', 'Ruang Terapi', 'Melatih fokus meja tugas, keterampilan motorik halus menggunting, dan menulis.', '/images/clinic/therapy-occupational-desk.jpeg', 'Motorik Halus', 6),
('Ruang Terapi Wicara & Simulasi Roleplay', 'Ruang Terapi', 'Intervensi bahasa ekspresif menggunakan media peran, boneka tangan, dan puzzle komunikasi.', '/images/clinic/therapy-speech-roleplay.jpeg', 'Bicara & Bahasa', 7),
('Cermin Artikulasi & Evaluasi Oromotor', 'Ruang Terapi', 'Anak melihat langsung gerakan bibir dan lidah untuk melatih kejelasan artikulasi pengucapan.', '/images/clinic/therapy-speech-mirror.jpeg', 'Artikulasi', 8),
('Meja Interaksi Terapi Bahasa & Reseptif', 'Ruang Terapi', 'Stimulasi pemahaman instruksi bertahap dengan bimbingan terapis wicara bersertifikasi.', '/images/clinic/therapy-speech-table.jpeg', 'Komunikasi', 9),
('Media Peraga Edukatif & Flashcard Wicara', 'Ruang Terapi', 'Koleksi kartu stimulasi kosa kata, alfabet taktil, dan buku cerita bergambar interaktif.', '/images/clinic/therapy-speech-media.jpeg', 'Alat Peraga', 10),
('Sudut Menunggu & Area Bermain Edukatif', 'Fasilitas Umum', 'Membuat waktu menunggu terasa menyenangkan dan bebas dari ketegangan.', '/images/clinic/reception-waiting.jpeg', 'Taman Tunggu', 11);

-- 8. ARTIKEL EDUKASI (ARTICLES)
INSERT INTO articles (title, slug, category, excerpt, content, cover_image, author_name, author_title, reading_time, status, published_at)
VALUES
(
    'Mengenal Red Flags Keterlambatan Bicara (Speech Delay) pada Balita',
    'red-flags-keterlambatan-bicara-pada-balita',
    'Tumbuh Kembang',
    'Kapan orang tua harus waspada jika anak belum juga berbicara? Ketahui batasan usia dan tanda bahaya yang memerlukan asesmen medis.',
    'Keterlambatan bicara (speech delay) merupakan salah satu kekhawatiran paling umum yang dirasakan orang tua modern...',
    '/images/clinic/therapy-speech-roleplay.jpeg',
    'dr. Farida Rahmawati, Sp.A(K)',
    'Konsultan Tumbuh Kembang Pediatri',
    '5 menit membaca',
    'PUBLISHED',
    '2026-11-20'
),
(
    'Sensori Integrasi: Mengapa Si Kecil Sering Tidak Bisa Diam?',
    'sensori-integrasi-mengapa-anak-tidak-bisa-diam',
    'Sensori & Terapi',
    'Memahami perbedaan anak aktif sehat dengan anak yang mengalami kesulitan modulasi sensori proprioseptif dan vestibular.',
    'Banyak orang tua yang sering melabeli anaknya terlalu nakal atau hiperaktif saat melihat buah hatinya memanjat tanpa kenal takut...',
    '/images/clinic/therapy-occupational-gym.jpeg',
    'Anisa Wardhani, M.Psi., Psikolog',
    'Psikolog Klinis Anak & Remaja',
    '7 menit membaca',
    'PUBLISHED',
    '2026-11-15'
),
(
    'Kesiapan Masuk Sekolah Dasar: Lebih dari Sekadar Calistung',
    'kesiapan-masuk-sekolah-dasar-bukan-hanya-calistung',
    'Psikologi Anak',
    'Faktor kemandirian emosi, rentang atensi, dan kemampuan interaksi sebaya yang justru menentukan kesuksesan adaptasi di SD.',
    'Memasuki jenjang Sekolah Dasar (SD) adalah tonggak transisi besar bagi seorang anak...',
    '/images/clinic/psychologist-room-play.jpeg',
    'Bima Wicaksono, M.Psi., Psikolog',
    'Psikolog Klinis Anak',
    '6 menit membaca',
    'PUBLISHED',
    '2026-11-10'
)
ON CONFLICT (slug) DO NOTHING;

-- 9. FAQS
INSERT INTO faqs (category, question, answer, display_order)
VALUES
(
    'Pendaftaran & Antrian',
    'Bagaimana cara mendaftar antrian kontrol atau konsultasi di HAS Agung Sentosa?',
    'Pendaftaran sangat mudah tanpa perlu membuat akun: 1. Masuk ke menu "Registrasi Antrian", 2. Pilih apakah ingin Kontrol Dokter Spesialis Anak atau Konsultasi Psikolog, 3. Pilih dokter/psikolog dan tanggal yang tersedia, 4. Lengkapi data diri orang tua & buah hati, 5. Bukti nomor antrian dan kode booking langsung terbit.',
    1
),
(
    'Pendaftaran & Antrian',
    'Berapa hari sebelumnya saya bisa mendaftar antrian online?',
    'Sistem pendaftaran online dibuka mulai H-30 hingga Hari-H (selama kuota sesi masih tersedia). Kami sarankan mendaftar minimal 3 hari sebelum jadwal untuk memastikan ketersediaan slot sesi.',
    2
),
(
    'Layanan & Terapi',
    'Apakah saya bisa langsung mendaftarkan anak untuk Terapi Wicara atau Terapi Sensori Integrasi?',
    'Sesuai protokol mutu klinis standar Klinik Pela 9, layanan terapi (Wicara, Okupasi, Sensori Integrasi, Perilaku) memerlukan evaluasi dan rekomendasi asesmen awal terlebih dahulu oleh Dokter Spesialis Anak atau Psikolog Klinis. Hal ini untuk memastikan jenis terapi, frekuensi, dan target stimulasi dirancang tepat sasaran bagi kondisi spesifik anak.',
    3
),
(
    'Biaya & Pembayaran',
    'Kapan dan bagaimana sistem pembayaran biaya konsultasi?',
    'Pendaftaran antrian online di website kami 100% GRATIS tanpa uang muka. Seluruh pembayaran biaya konsultasi atau tindakan dilakukan langsung di kasir klinik pada hari kunjungan (tersedia Debit/Kredit, QRIS, dan Tunai).',
    4
),
(
    'Pendaftaran & Antrian',
    'Bagaimana jika saya berhalangan hadir pada jadwal yang sudah dibooking?',
    'Anda dapat membatalkan janji temu secara mandiri melalui menu "Cek Status Antrian" minimal 3 jam sebelum jam mulai sesi konsultasi. Jika kurang dari 3 jam, mohon hubungi admin klinik melalui WhatsApp resmi kami agar kuota dapat dialihkan kepada pasien darurat lainnya.',
    5
),
(
    'Umum & Fasilitas',
    'Berapa usia anak yang dilayani di HAS Agung Sentosa?',
    'Kami melayani bayi baru lahir (0 bulan) untuk skrining deteksi dini hingga remaja berusia 18 tahun untuk konseling psikologi, minat bakat, dan terapi perilaku.',
    6
);

-- 10. PENGATURAN KLINIK & TEMPLATE PESAN (CLINIC SETTINGS)
INSERT INTO clinic_settings (key, value)
VALUES
(
    'profile',
    '{
        "name": "HAS Agung Sentosa",
        "officialSubtitle": "Klinik Tumbuh Kembang Anak",
        "tagline": "Mendampingi Setiap Langkah Kecil Tumbuh Kembang Buah Hati dengan Hati dan Sains",
        "address": "Jl. Agung Sentosa Raya No. 45, Kebayoran Baru, Jakarta Selatan",
        "city": "Jakarta Selatan, DKI Jakarta 12160",
        "phone": "(021) 7289-4500",
        "whatsapp": "0812-8900-4500",
        "email": "halo@hasagungsentosa.id",
        "operatingHours": "Senin – Sabtu: 08.00 – 17.00 WIB (Minggu & Libur Nasional: Tutup)",
        "mapsEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2736173998967!2d106.7972!3d-6.2276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzkuNCJTIDEwNsKwNDcnNTAuMCJF!5e0!3m2!1sid!2sid!4v1600000000000",
        "googleMapsDirectUrl": "https://maps.google.com/?q=Klinik+Tumbuh+Kembang+Anak+HAS+Agung+Sentosa"
    }'::jsonb
),
(
    'whatsapp_templates',
    '{
        "booking_confirmation": "Halo Ayah/Bunda {guardian_name},\n\nPendaftaran kontrol di HAS Agung Sentosa telah terkonfirmasi:\n- Kode Booking: {booking_code}\n- Pasien: Ananda {child_name}\n- Praktisi: {practitioner_name}\n- Tanggal: {date}\n- Jam Sesi: {session_time}\n- Nomor Antrian: {queue_number}\n- Estimasi Dilayani: {estimated_time} WIB\n\nLokasi: HAS Agung Sentosa, Jl. Agung Sentosa Raya No. 45 Kebayoran Baru.\nMohon hadir 15 menit sebelum estimasi waktu untuk check-in di resepsionis. Terima kasih!",
        "h_minus_1_reminder": "Selamat pagi Ayah/Bunda {guardian_name},\n\nMengingatkan kembali jadwal kontrol Ananda {child_name} besok:\n- Praktisi: {practitioner_name}\n- Tanggal: {date}\n- Sesi: {session_time} (Nomor Antrian: {queue_number})\n\nJika ada halangan hadir, mohon konfirmasikan kembali ke nomor ini. Terima kasih! - HAS Agung Sentosa",
        "schedule_reschedule": "Halo Ayah/Bunda {guardian_name},\n\nKami menginformasikan adanya penyesuaian jadwal praktik untuk praktisi {practitioner_name} pada tanggal {date} karena keperluan mendesak/cuti. Tim kami akan segera membantu menjadwalkan ulang ke sesi terdekat yang paling nyaman bagi Anda. Mohon maaf atas ketidaknyamanan ini."
    }'::jsonb
)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
