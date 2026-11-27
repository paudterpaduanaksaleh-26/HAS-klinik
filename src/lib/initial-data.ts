import {
  ClinicProfile,
  Practitioner,
  PracticeSchedule,
  ServiceItem,
  FacilityItem,
  GalleryItem,
  ArticleItem,
  FAQItem,
  Appointment,
} from "@/types";

export const clinicProfile: ClinicProfile = {
  name: "HAS Agung Sentosa",
  officialSubtitle: "Klinik Tumbuh Kembang Anak",
  tagline: "Mendampingi Setiap Langkah Kecil Tumbuh Kembang Buah Hati dengan Hati dan Sains",
  address: "Jl. Agung Sentosa Raya No. 45, Kebayoran Baru, Jakarta Selatan",
  city: "Jakarta Selatan, DKI Jakarta 12160",
  phone: "(021) 7289-4500",
  whatsapp: "0812-8900-4500",
  email: "halo@hasagungsentosa.id",
  operatingHours: "Senin – Sabtu: 08.00 – 17.00 WIB (Minggu & Libur Nasional: Tutup)",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2736173998967!2d106.7972!3d-6.2276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzkuNCJTIDEwNsKwNDcnNTAuMCJF!5e0!3m2!1sid!2sid!4v1600000000000",
  googleMapsDirectUrl: "https://maps.google.com/?q=Klinik+Tumbuh+Kembang+Anak+HAS+Agung+Sentosa",
};

export const initialPractitioners: Practitioner[] = [
  {
    id: "dr-farida",
    fullName: "dr. Farida Rahmawati, Sp.A(K)",
    title: "Dokter Spesialis Anak — Konsultan Tumbuh Kembang Pediatri",
    category: "DOCTOR",
    specialization: "Neurologi Anak & Tumbuh Kembang Terpadu",
    focusAreas: ["Keterlambatan Bicara", "Deteksi Dini Autisme", "ADHD / Gangguan Atensi", "Evaluasi Tonus Motorik"],
    bio: "Pengalaman lebih dari 15 tahun dalam asesmen klinis komprehensif tumbuh kembang anak dan koordinasi intervensi terapis multidisiplin.",
    photoUrl: "/images/clinic/doctor-consult-room.jpeg",
    avgDurationMinutes: 20,
    isActive: true,
    scheduleSummary: "Senin, Rabu, Jumat (09.00 - 12.00 & 13.00 - 16.00)",
  },
  {
    id: "dr-dimas",
    fullName: "dr. Dimas Prasetyo, Sp.A",
    title: "Dokter Spesialis Anak",
    category: "DOCTOR",
    specialization: "Pediatri Umum & Stimulasi Perkembangan Awal",
    focusAreas: ["Kontrol Tumbuh Kembang Bayi & Balita", "Sensori Makan / Feeding Difficulties", "Imunisasi & Skrining"],
    bio: "Fokus pada deteksi dini keterlambatan perkembangan pada 1000 Hari Pertama Kehidupan (HPK) dan pendekatan nutrisi perkembangan.",
    photoUrl: "/images/clinic/reception-waiting.jpeg",
    avgDurationMinutes: 15,
    isActive: true,
    scheduleSummary: "Selasa, Kamis, Sabtu (08.30 - 12.00)",
  },
  {
    id: "psi-anisa",
    fullName: "Anisa Wardhani, M.Psi., Psikolog",
    title: "Psikolog Klinis Anak & Remaja",
    category: "PSYCHOLOGIST",
    specialization: "Psikologi Perkembangan & Play Therapy",
    focusAreas: ["Regulasi Emosi & Tantrum", "Kesiapan Masuk Sekolah", "Terapi Bermain (Play Therapy)", "Parenting Consult"],
    bio: "Berpengalaman mendampingi orang tua dan anak dalam asesmen kesiapan belajar, penanganan kecemasan, serta terapi afeksi keluarga.",
    photoUrl: "/images/clinic/psychologist-room-play.jpeg",
    avgDurationMinutes: 45,
    isActive: true,
    scheduleSummary: "Senin s.d. Kamis (09.00 - 12.00 & 13.00 - 16.30)",
  },
  {
    id: "psi-bima",
    fullName: "Bima Wicaksono, M.Psi., Psikolog",
    title: "Psikolog Klinis Anak",
    category: "PSYCHOLOGIST",
    specialization: "Tes Psikologi, ADHD & Keterampilan Sosial",
    focusAreas: ["Tes IQ & Asesmen Bakat", "Social Skills Group", "Hambatan Perilaku & Interaksi Sosial", "Konseling Remaja"],
    bio: "Fasilitator aktif Social Skills Group Therapy dan pendampingan asesmen individual anak berkebutuhan khusus.",
    photoUrl: "/images/clinic/psychologist-counseling.jpeg",
    avgDurationMinutes: 45,
    isActive: true,
    scheduleSummary: "Jumat & Sabtu (09.00 - 15.00)",
  },
];

export const initialSchedules: PracticeSchedule[] = [
  // dr. Farida (Senin, Rabu, Jumat)
  { id: "sch-farida-sen-1", practitionerId: "dr-farida", dayOfWeek: 1, dayName: "Senin", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 8, isActive: true },
  { id: "sch-farida-sen-2", practitionerId: "dr-farida", dayOfWeek: 1, dayName: "Senin", sessionName: "Sesi Siang", startTime: "13:00", endTime: "16:00", maxQuota: 8, isActive: true },
  { id: "sch-farida-rab-1", practitionerId: "dr-farida", dayOfWeek: 3, dayName: "Rabu", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 8, isActive: true },
  { id: "sch-farida-rab-2", practitionerId: "dr-farida", dayOfWeek: 3, dayName: "Rabu", sessionName: "Sesi Siang", startTime: "13:00", endTime: "16:00", maxQuota: 8, isActive: true },
  { id: "sch-farida-jum-1", practitionerId: "dr-farida", dayOfWeek: 5, dayName: "Jumat", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 8, isActive: true },

  // dr. Dimas (Selasa, Kamis, Sabtu)
  { id: "sch-dimas-sel-1", practitionerId: "dr-dimas", dayOfWeek: 2, dayName: "Selasa", sessionName: "Sesi Pagi", startTime: "08:30", endTime: "12:00", maxQuota: 10, isActive: true },
  { id: "sch-dimas-kam-1", practitionerId: "dr-dimas", dayOfWeek: 4, dayName: "Kamis", sessionName: "Sesi Pagi", startTime: "08:30", endTime: "12:00", maxQuota: 10, isActive: true },
  { id: "sch-dimas-sab-1", practitionerId: "dr-dimas", dayOfWeek: 6, dayName: "Sabtu", sessionName: "Sesi Pagi", startTime: "08:30", endTime: "12:00", maxQuota: 10, isActive: true },

  // Anisa (Senin s.d. Kamis)
  { id: "sch-anisa-sen-1", practitionerId: "psi-anisa", dayOfWeek: 1, dayName: "Senin", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },
  { id: "sch-anisa-sen-2", practitionerId: "psi-anisa", dayOfWeek: 1, dayName: "Senin", sessionName: "Sesi Siang", startTime: "13:00", endTime: "16:30", maxQuota: 4, isActive: true },
  { id: "sch-anisa-sel-1", practitionerId: "psi-anisa", dayOfWeek: 2, dayName: "Selasa", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },
  { id: "sch-anisa-rab-1", practitionerId: "psi-anisa", dayOfWeek: 3, dayName: "Rabu", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },
  { id: "sch-anisa-kam-1", practitionerId: "psi-anisa", dayOfWeek: 4, dayName: "Kamis", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },

  // Bima (Jumat, Sabtu)
  { id: "sch-bima-jum-1", practitionerId: "psi-bima", dayOfWeek: 5, dayName: "Jumat", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },
  { id: "sch-bima-jum-2", practitionerId: "psi-bima", dayOfWeek: 5, dayName: "Jumat", sessionName: "Sesi Siang", startTime: "13:00", endTime: "15:00", maxQuota: 3, isActive: true },
  { id: "sch-bima-sab-1", practitionerId: "psi-bima", dayOfWeek: 6, dayName: "Sabtu", sessionName: "Sesi Pagi", startTime: "09:00", endTime: "12:00", maxQuota: 4, isActive: true },
];

export const initialServices: ServiceItem[] = [
  // Medis / Dokter
  {
    id: "srv-dokter-spesialis",
    category: "MEDICAL",
    name: "Konsultasi Dokter Spesialis Anak (Tumbuh Kembang)",
    slug: "konsultasi-dokter-spesialis-anak",
    shortDesc: "Pemeriksaan medis menyeluruh terhadap tahapan pertumbuhan fisik, neuromotorik, dan deteksi dini penyimpangan tumbuh kembang anak.",
    fullDesc: "Pemeriksaan dipimpin langsung oleh Dokter Spesialis Anak konsultan tumbuh kembang. Menggunakan instrumen skrining terstandar internasional untuk mendiagnosis spektrum autisme, ADHD, gangguan neuromotorik, dan keterlambatan global.",
    indications: ["Anak belum berbicara sesuai usia (speech delay)", "Kontak mata minim atau pola intervensi sosial terbatas", "Gangguan motorik kasar/halus atau gerakan repetitif", "Evaluasi kontrol berkala pasien lama"],
    targetAge: "0 – 18 Tahun",
    duration: "15 – 30 Menit",
    isBookableOnline: true,
    badge: "Pintu Masuk Asesmen Medis",
  },
  {
    id: "srv-asesmen-terpadu",
    category: "MEDICAL",
    name: "Asesmen Tumbuh Kembang Multidisiplin",
    slug: "asesmen-tumbuh-kembang-multidisiplin",
    shortDesc: "Evaluasi kolaboratif komprehensif antara dokter spesialis anak, psikolog, dan tim terapis untuk merumuskan IEP (Individualized Education/Therapy Plan).",
    fullDesc: "Model asesmen terpadu seperti standar referensi Klinik Pela 9. Pasien diobservasi di berbagai parameter sebelum diterbitkan peta jalan terapi.",
    indications: ["Kecurigaan keterlambatan perkembangan ganda", "Rekomendasi penempatan sekolah inklusi / terapi intensif"],
    targetAge: "1 – 12 Tahun",
    duration: "60 – 90 Menit",
    isBookableOnline: true,
    badge: "Rekomendasi Utama Pasien Baru",
  },

  // Layanan Psikologi
  {
    id: "srv-konseling-psikologi",
    category: "PSYCHOLOGY",
    name: "Konseling & Asesmen Psikologi Anak / Remaja",
    slug: "konseling-asesmen-psikologi",
    shortDesc: "Pendampingan kesehatan mental, emosi, perilaku, serta konsultasi pola asuh (parenting consultation) bersama psikolog klinis berlisensi.",
    fullDesc: "Ruang konseling ramah anak yang hangat dan privat. Menangani tantrum ekstrem, kecemasan sekolah, kesulitan adaptasi sosial, hingga konseling pra-remaja.",
    indications: ["Tantrum berkepanjangan dan kesulitan regulasi emosi", "Kecemasan perpisahan (separation anxiety) atau fobia sekolah", "Konflik pengasuhan dan komunikasi orang tua-anak"],
    targetAge: "2 – 18 Tahun & Orang Tua",
    duration: "45 – 60 Menit",
    isBookableOnline: true,
    badge: "Bisa Pilih Psikolog",
  },
  {
    id: "srv-tes-psikologi",
    category: "PSYCHOLOGY",
    name: "Tes Psikologi (IQ, Kesiapan Sekolah & Minat Bakat)",
    slug: "tes-psikologi-anak",
    shortDesc: "Pemeriksaan psikometri terstandar untuk memetakan potensi kognitif, profil kecerdasan majemuk, dan kesiapan masuk SD/SMP.",
    fullDesc: "Menggunakan alat tes baku (WPPSI, WISC, NST, Stanford-Binet). Menghasilkan laporan tertulis resmi dan sesi penjelasan langsung bagi orang tua.",
    indications: ["Persyaratan seleksi sekolah dasar / akselerasi", "Mengetahui potensi kesulitan belajar spesifik (disleksia, diskalkulia)", "Pemetaan gaya belajar dan minat"],
    targetAge: "4 – 18 Tahun",
    duration: "90 – 120 Menit",
    isBookableOnline: true,
  },
  {
    id: "srv-play-therapy",
    category: "PSYCHOLOGY",
    name: "Play Therapy & Social Skills Group",
    slug: "play-therapy-social-skills",
    shortDesc: "Intervensi psikologis berbasis media bermain terarah untuk mengekspresikan emosi dan melatih interaksi sosial sebaya.",
    fullDesc: "Dilakukan di ruang bermain khusus dengan alat terapi simbolik. Melatih anak membaca isyarat sosial, bergantian, berbagi, dan mengatasi rasa frustrasi.",
    indications: ["Anak penyendiri atau kesulitan berteman", "Trauma emosional ringan / pasca perubahan lingkungan keluarga"],
    targetAge: "3 – 10 Tahun",
    duration: "45 Menit",
    isBookableOnline: true,
  },

  // Layanan Terapi Pasca-Asesmen
  {
    id: "srv-terapi-wicara",
    category: "THERAPY",
    name: "Terapi Wicara (Speech & Language Therapy)",
    slug: "terapi-wicara",
    shortDesc: "Program stimulasi komunikasi verbal, artikulasi bicara, pemahaman bahasa reseptif-ekspresif, dan penguatan oromotor.",
    fullDesc: "Dilaksanakan di ruang terapi wicara berstandar dengan cermin terapi, jadwal visual, dan alat peraga interaktif. Dijadwalkan oleh klinik setelah rekomendasi dokter/psikolog.",
    indications: ["Speech delay (terlambat bicara)", "Gagap / artikulasi cadel / apraxia", "Kesulitan mengunyah/menelan (gangguan oromotor)"],
    targetAge: "1.5 – 12 Tahun",
    duration: "45 Menit / Sesi",
    isBookableOnline: false,
    badge: "Jadwal Pasca Asesmen",
  },
  {
    id: "srv-terapi-okupasi",
    category: "THERAPY",
    name: "Terapi Okupasi (Occupational Therapy)",
    slug: "terapi-okupasi",
    shortDesc: "Melatih kemandirian aktivitas hidup sehari-hari (ADL), koordinasi motorik halus, integrasi bilateral, dan fokus tugas visual.",
    fullDesc: "Anak dilatih memegang alat tulis, mengancing baju, koordinasi mata-tangan, serta kemampuan mempertahankan atensi pada meja tugas.",
    indications: ["Belum mandiri makan/pakai baju sendiri", "Kesulitan memegang pensil / menggunting", "Mudah terdistraksi dan impulsif"],
    targetAge: "2 – 14 Tahun",
    duration: "45 Menit / Sesi",
    isBookableOnline: false,
    badge: "Jadwal Pasca Asesmen",
  },
  {
    id: "srv-sensori-integrasi",
    category: "THERAPY",
    name: "Terapi Sensori Integrasi (Sensory Integration)",
    slug: "sensori-integrasi",
    shortDesc: "Optimalisasi pemrosesan rangsang sensorik vestibular, proprioseptif, dan taktil di ruang gym terapi terapeutik.",
    fullDesc: "Menggunakan ayunan terapeutik, dinding panjat, trampolin mini, dan lintasan rintangan untuk menyeimbangkan stimulasi sensori anak.",
    indications: ["Sensori seeking (tidak bisa diam, suka menabrakkan diri)", "Sensori avoiding (takut ketinggian, geli tekstur tertentu, sensitif suara bising)"],
    targetAge: "2 – 12 Tahun",
    duration: "45 Menit / Sesi",
    isBookableOnline: false,
    badge: "Jadwal Pasca Asesmen",
  },
  {
    id: "srv-terapi-perilaku",
    category: "THERAPY",
    name: "Terapi Perilaku (Behavior Therapy / ABA)",
    slug: "terapi-perilaku-aba",
    shortDesc: "Modifikasi perilaku adaptif dengan teknik penguatan positif untuk meminimalkan tantrum, agresi, dan melatih kepatuhan instruksi.",
    fullDesc: "Didesain spesifik bagi anak dengan tantangan konsistensi aturan, anak spektrum autisme, atau ADHD agar siap masuk lingkungan sekolah formal.",
    indications: ["Tantrum destruktif / menyakiti diri sendiri", "Sulit mengikuti aturan dan instruksi dasar"],
    targetAge: "2 – 10 Tahun",
    duration: "45 – 60 Menit / Sesi",
    isBookableOnline: false,
    badge: "Jadwal Pasca Asesmen",
  },
  {
    id: "srv-fisioterapi-anak",
    category: "THERAPY",
    name: "Fisioterapi Anak & Stimulasi Motorik Kasar",
    slug: "fisioterapi-anak",
    shortDesc: "Penanganan gangguan postur, tonus otot, keseimbangan jalan, serta keterlambatan duduk, merangkak, dan berdiri.",
    fullDesc: "Dilakukan fisioterapis pediatrik berpengalaman untuk melatih kekuatan otot inti, keseimbangan statis-dinamis, dan koreksi pola jalan.",
    indications: ["Belum berjalan di usia 18 bulan", "Jalan jinjit (toe walking) atau postur asimetris", "Kelainan tonus (hipotoni / hipertoni)"],
    targetAge: "0 – 12 Tahun",
    duration: "45 Menit / Sesi",
    isBookableOnline: false,
    badge: "Jadwal Pasca Asesmen",
  },
];

export const initialFacilities: FacilityItem[] = [
  {
    id: "fac-reception",
    title: "Area Resepsionis & Ruang Tunggu Ramah Anak",
    category: "Area Publik",
    desc: "Desain interior modern bernuansa sage green dan kayu hangat. Dilengkapi tempat duduk ergonomis, rak buku bacaan edukatif, dan sudut bermain anak yang aman.",
    imageSrc: "/images/clinic/reception-main.jpeg",
    tags: ["Aman untuk Balita", "Bebas Sudut Tajam", "Ruang Ber-AC Sejuk", "Akses Kursi Roda / Stroller"],
  },
  {
    id: "fac-doctor",
    title: "Ruang Konsultasi Dokter Spesialis Anak",
    category: "Ruang Medis",
    desc: "Dilengkapi tempat tidur pemeriksaan khusus anak dengan dekorasi ramah, meja konsultasi privat untuk diskusi orang tua, serta alat ukur antropometri digital.",
    imageSrc: "/images/clinic/doctor-consult-room.jpeg",
    tags: ["Privasi Konsultasi", "Antropometri Terkalibrasi", "Pencahayaan Hangat"],
  },
  {
    id: "fac-psychology",
    title: "Ruang Konsultasi Psikolog & Play Therapy",
    category: "Ruang Konsultasi",
    desc: "Suasana tenang dengan pencahayaan hangat. Menyediakan sudut bermain evaluasi psikologis, boneka ekspresi, alat gambar, dan tempat duduk konseling keluarga.",
    imageSrc: "/images/clinic/psychologist-room-play.jpeg",
    tags: ["Kedap Suara Privat", "Instrumen Tes Baku", "Sudut Bermain Edukatif"],
  },
  {
    id: "fac-occupational",
    title: "Ruang Terapi Okupasi & Sensori Integrasi",
    category: "Ruang Terapi",
    desc: "Gym terapeutik luas berlantai matras busa interlocking. Dilengkapi ayunan sensori gantung, panjat dinding anak, trampolin mini, dan meja stimulasi motorik halus.",
    imageSrc: "/images/clinic/therapy-occupational-gym.jpeg",
    tags: ["Lantai Matras Pelindung", "Ayunan Terapeutik", "Alat Motorik Kasar & Halus"],
  },
  {
    id: "fac-speech",
    title: "Ruang Terapi Wicara & Oromotor",
    category: "Ruang Terapi",
    desc: "Fasilitas cermin artikulasi ukuran besar, visual schedule magnetik, dapur mainan untuk terapi bermain peran komunikasi, dan media stimulasi visual interaktif.",
    imageSrc: "/images/clinic/therapy-speech-mirror.jpeg",
    tags: ["Cermin Artikulasi", "Jadwal Visual Edukatif", "Set Bermain Komunikasi"],
  },
];

export const initialGallery: GalleryItem[] = [
  { id: "gal-1", title: "Meja Resepsionis & Sambutan Hangat", category: "Resepsionis & Ruang Tunggu", imageSrc: "/images/clinic/reception-main.jpeg", desc: "Front desk ramah siap menyambut kedatangan keluarga dengan sistem antrian digital terorganisir." },
  { id: "gal-2", title: "Sudut Tunggu & Pojok Bermain Anak", category: "Resepsionis & Ruang Tunggu", imageSrc: "/images/clinic/reception-waiting.jpeg", desc: "Suasana ruang tunggu nyaman dengan mainan kayu aman dan rak buku cerita." },
  { id: "gal-3", title: "Ruang Pemeriksaan Dokter Pediatri", category: "Ruang Dokter", imageSrc: "/images/clinic/doctor-consult-room.jpeg", desc: "Ruang periksa dokter spesialis anak berdekorasi jerapah ceria untuk menenangkan anak." },
  { id: "gal-4", title: "Ruang Konsultasi Psikolog & Meja Bermain", category: "Ruang Psikolog", imageSrc: "/images/clinic/psychologist-room-play.jpeg", desc: "Ruang privat psikolog dengan meja bundar anak untuk observasi perilaku dan emosi." },
  { id: "gal-5", title: "Sudut Konseling 'Kamu Berharga & Didengar'", category: "Ruang Psikolog", imageSrc: "/images/clinic/psychologist-counseling.jpeg", desc: "Area konseling orang tua yang intim untuk membicarakan dinamika perkembangan buah hati." },
  { id: "gal-6", title: "Gym Sensori Integrasi & Dinding Panjat", category: "Ruang Terapi Okupasi", imageSrc: "/images/clinic/therapy-occupational-gym.jpeg", desc: "Fasilitas lengkap ayunan gantung, balok busa, dan panjat dinding berpelindung." },
  { id: "gal-7", title: "Meja Intervensi Motorik Halus", category: "Ruang Terapi Okupasi", imageSrc: "/images/clinic/therapy-occupational-desk.jpeg", desc: "Area meja okupasi untuk melatih konsentrasi, koordinasi jari, dan kemandirian anak." },
  { id: "gal-8", title: "Ruang Terapi Wicara & Bermain Peran", category: "Ruang Terapi Wicara", imageSrc: "/images/clinic/therapy-speech-roleplay.jpeg", desc: "Dilengkapi mainan dapur dan boneka untuk memancing inisiatif bercerita anak." },
  { id: "gal-9", title: "Cermin Besar Artikulasi & Visual Schedule", category: "Ruang Terapi Wicara", imageSrc: "/images/clinic/therapy-speech-mirror.jpeg", desc: "Anak dapat melihat langsung gerakan bibir dan ekspresi wajah terapis secara interaktif." },
  { id: "gal-10", title: "Sudut Belajar Kosakata & Kartu Gambar", category: "Ruang Terapi Wicara", imageSrc: "/images/clinic/therapy-speech-table.jpeg", desc: "Stimulasi bahasa terstruktur menggunakan flashcard dan papan tulis visual." },
  { id: "gal-11", title: "Media Terapi Interaktif & Tablet Edukasi", category: "Ruang Terapi Wicara", imageSrc: "/images/clinic/therapy-speech-media.jpeg", desc: "Kombinasi mainan manipulatif sensorik dan media digital interaktif." },
];

export const initialArticles: ArticleItem[] = [
  {
    id: "art-1",
    slug: "tanda-red-flags-speech-delay-anak",
    title: "Mengenal 'Red Flags' Keterlambatan Bicara pada Anak Usia 1–3 Tahun",
    category: "Tumbuh Kembang Anak",
    author: "dr. Farida Rahmawati, Sp.A(K)",
    authorRole: "Dokter Spesialis Anak Konsultan Tumbuh Kembang",
    publishedAt: "24 November 2026",
    readTime: "5 menit baca",
    coverImage: "/images/clinic/therapy-speech-mirror.jpeg",
    excerpt: "Kapan orang tua perlu waspada saat si kecil belum bicara? Kenali tanda keterlambatan bahasa reseptif dan ekspresif sedini mungkin.",
    content: `
Banyak orang tua sering mendengar ucapan kerabat: *"Nanti kalau sudah 3 tahun juga lancar sendiri, anak laki-laki memang biasanya lambat."* Namun, dalam kacamata medis tumbuh kembang, menunggu tanpa skrining objektif bisa melewatkan periode emas (*golden period*) plastisitas otak anak.

### Kapan Dikatakan Terlambat?
Pada usia **12 Bulan**:
- Belum menoleh saat namanya dipanggil secara konsisten.
- Belum menggunakan bahasa tubuh sederhana seperti melambaikan tangan (*bye-bye*) atau menggelengkan kepala.
- Belum mengeluarkan ocehan bermakna (*babbling* seperti "ba-ba", "ma-ma").

Pada usia **18 Bulan**:
- Belum memiliki perbendaharaan minimal 6–10 kata tunggal yang bermakna.
- Lebih sering menarik tangan orang dewasa daripada menunjuk benda yang diinginkan.
- Kontak mata sangat singkat atau menghindari tatapan muka.

Pada usia **24 Bulan (2 Tahun)**:
- Belum mampu merangkai 2 kata spontan (bukan sekadar meniru/ekolalia), misalnya "mau mimik" atau "bunda pulang".
- Tidak mampu mengikuti instruksi 2 tahap sederhana ("ambil bola lalu kasih ayah").

### Apa yang Harus Dilakukan Orang Tua?
Langkah pertama yang bijak adalah melakukan **konsultasi dan asesmen tumbuh kembang bersama dokter spesialis anak**. Dokter akan memeriksa kondisi fisik pendengaran, oromotor, dan menyingkirkan kemungkinan spektrum autisme atau defisit neurologis sebelum menentukan apakah si kecil membutuhkan Terapi Wicara atau stimulasi sensori terarah.
    `,
  },
  {
    id: "art-2",
    slug: "mengapa-anak-tantrum-tips-parenting",
    title: "Bukan Manja: Memahami Alasan di Balik Ledakan Emosi dan Tantrum Anak",
    category: "Psikologi & Parenting",
    author: "Anisa Wardhani, M.Psi., Psikolog",
    authorRole: "Psikolog Klinis Anak & Remaja",
    publishedAt: "20 November 2026",
    readTime: "4 menit baca",
    coverImage: "/images/clinic/psychologist-room-play.jpeg",
    excerpt: "Tantrum adalah cara anak yang belum matang regulasi otaknya menyampaikan pesan besar dengan kosakata yang terbatas. Ini cara menanganinya dengan tenang.",
    content: `
Melihat anak menjerit, melempar barang, atau berguling di lantai supermarket sering kali membuat orang tua merasa diadili oleh lingkungan sekitar. Respons spontan kita biasanya panik, malu, atau ikut membentak agar anak segera diam.

### Membedakan Tantrum Sensori vs Tantrum Perilaku
1. **Sensory Meltdown:** Terjadi ketika sistem saraf anak mengalami kelebihan beban rangsangan (*overwhelmed* oleh suara keras, kerumunan, atau kelelahan ekstrem). Pada kondisi ini, anak tidak bisa 'dinegosiasi' dengan imbalan hadiah karena otak limbiknya sedang panik.
2. **Behavioral Tantrum:** Terjadi saat anak memiliki tujuan tertentu (misal ingin membeli mainan) dan menggunakan ledakan amarah sebagai instrumen tawar-menawar.

### 3 Langkah Praktis untuk Orang Tua
- **Jaga Ketenangan Diri (Co-Regulation):** Anak meminjam sistem saraf orang tuanya yang tenang. Jika kita ikut berteriak, api akan semakin besar.
- **Validasi Perasaan, Batasi Perilaku:** *"Bunda tahu adik kesal sekali karena mainan ini harus disimpan. Marah itu boleh, tapi memukul itu tidak boleh."*
- **Sediakan Ruang Aman:** Hadir secara fisik di samping anak tanpa perlu banyak berkhotbah saat ledakan sedang berada di puncak kurva.
    `,
  },
  {
    id: "art-3",
    slug: "perbedaan-terapi-okupasi-dan-sensori-integrasi",
    title: "Mengenal Perbedaan Terapi Okupasi dan Sensori Integrasi untuk Buah Hati",
    category: "Terapi & Stimulasi",
    author: "Tim Terapis HAS Agung Sentosa",
    authorRole: "Divisi Rehabilitasi Medis Tumbuh Kembang",
    publishedAt: "15 November 2026",
    readTime: "6 menit baca",
    coverImage: "/images/clinic/therapy-occupational-gym.jpeg",
    excerpt: "Apakah si kecil mudah jatuh, tidak bisa duduk diam saat belajar, atau sensitif terhadap tekstur tertentu? Pahami peran kedua terapi ini.",
    content: `
Banyak orang tua bingung ketika dokter anak merekomendasikan Terapi Okupasi (OT) dan Terapi Sensori Integrasi (SI). Apakah keduanya sama?

### Sensori Integrasi: Pondasi Piramida Perkembangan
Sebelum seorang anak mampu memegang pensil dan menulis dengan rapi di bangku sekolah (fungsi kognitif puncak), sistem saraf bawahnya harus matang terlebih dahulu dalam memproses rangsangan:
- **Vestibular:** Keseimbangan tubuh dan posisi kepala di ruang.
- **Proprioseptif:** Kesadaran sendi dan otot terhadap kekuatan gerak.
- **Taktil:** Kepekaan sentuhan di kulit.

Jika seorang anak tergolong *sensory seeker*, ia akan terus bergerak, melompat, atau menabrakkan tubuh karena otaknya haus akan rangsangan vestibular. Di sinilah terapis SI menggunakan ayunan, panjat dinding, dan trampolin untuk meregulasi kesiapan sarafnya.

### Terapi Okupasi: Keterampilan Fungsional Sehari-Hari
Setelah regulasi sensori tercapai, Terapi Okupasi fokus melatih fungsionalitas harian:
- Memakai dan melepas sepatu serta mengancingkan seragam sendiri.
- Koordinasi dua tangan (*bilateral integration*) saat menggunting kertas.
- Mempertahankan ketahanan duduk (*postural control*) saat menerima materi pelajaran di kelas.
    `,
  },
];

export const initialFAQs: FAQItem[] = [
  {
    id: "faq-1",
    category: "Registrasi & Antrian",
    question: "Bagaimana cara mendaftar antrian untuk kontrol dokter atau psikolog?",
    answer: "Anda dapat langsung membuka menu 'Daftar Antrian' di website ini tanpa perlu membuat akun. Pilih kategori layanan (Dokter atau Psikolog), pilih nama praktisi dan sesi praktik yang tersedia, isi data anak dan kontak orang tua, lalu Anda akan langsung menerima Kode Booking resmi dan Nomor Antrian beserta estimasi jam kedatangan.",
  },
  {
    id: "faq-2",
    category: "Registrasi & Antrian",
    question: "Apakah saya bisa membatalkan atau mengubah jadwal antrian yang sudah dibuat?",
    answer: "Ya. Anda dapat membatalkan atau mengajukan reschedule secara mandiri melalui menu 'Cek Antrian' dengan memasukkan Kode Booking dan Nomor WhatsApp Anda, maksimal 3 jam sebelum sesi praktik dimulai. Jika kurang dari 3 jam, silakan hubungi tim resepsionis kami melalui WhatsApp agar kuota dapat disesuaikan.",
  },
  {
    id: "faq-3",
    category: "Asesmen & Konsultasi",
    question: "Apa saja yang perlu dipersiapkan untuk kunjungan pertama?",
    answer: "Pastikan si kecil dalam kondisi cukup tidur dan sudah makan sebelum waktu kunjungan agar merasa nyaman. Bawa catatan riwayat kelahiran, buku KIA / buku imunisasi, serta dokumen hasil pemeriksaan atau rujukan dari tempat lain jika ada.",
  },
  {
    id: "faq-4",
    category: "Asesmen & Konsultasi",
    question: "Apakah anak boleh langsung masuk program terapi tanpa konsultasi dokter/psikolog?",
    answer: "Sesuai standar klinis terpadu (seperti yang diterapkan di klinik rujukan tumbuh kembang terkemuka), anak wajib menjalani asesmen awal terlebih dahulu oleh Dokter Spesialis Anak atau Psikolog Klinis. Hal ini untuk memastikan program terapi (seperti Wicara, Okupasi, atau Sensori Integrasi) tepat sasaran sesuai akar permasalahan dan tidak membebani anak.",
  },
  {
    id: "faq-5",
    category: "Layanan Terapi",
    question: "Berapa lama durasi per sesi terapi dan berapa kali seminggu anak harus terapi?",
    answer: "Satu sesi terapi umumnya berdurasi 45 menit (terdiri dari 35–40 menit intervensi langsung bersama anak, dan 5–10 menit edukasi rangkuman *home-program* untuk orang tua). Frekuensi terapi biasanya berkisar antara 1 hingga 2 kali seminggu, bergantung pada rekomendasi hasil evaluasi dokter/psikolog.",
  },
  {
    id: "faq-6",
    category: "Biaya & Operasional",
    question: "Apakah pendaftaran antrian di website memungut biaya pembayaran online?",
    answer: "Tidak. Pendaftaran antrian di website kami 100% gratis. Seluruh pembayaran biaya administrasi, konsultasi, asesmen, atau paket terapi dilakukan langsung di kasir klinik saat hari kunjungan (tersedia metode Tunai, Kartu Debit, Kartu Kredit, dan QRIS).",
  },
];

export const initialAppointments: Appointment[] = [
  {
    id: "apt-demo-1",
    bookingCode: "HAS-261127-001",
    practitionerId: "dr-farida",
    scheduleId: "sch-farida-sen-1",
    appointmentDate: "2026-11-27",
    queueNumber: 1,
    queuePrefix: "A",
    formattedQueue: "A-01",
    estimatedTime: "09:00",
    visitType: "DOCTOR_CONSULT",
    source: "ONLINE",
    status: "IN_PROGRESS",
    guardianName: "Ratna Kusuma",
    guardianRelation: "Ibu",
    guardianWhatsapp: "081234567890",
    guardianEmail: "ratna.kusuma@email.com",
    childName: "Rayhan Alvino",
    childBirthDate: "2023-04-12",
    childGender: "Laki-laki",
    isNewPatient: true,
    complaintTags: ["Keterlambatan Bicara", "Kontak Mata Minim"],
    complaintNotes: "Anak usia 2 tahun 7 bulan, belum ada kata bermakna selain ma-ma. Sering menarik tangan bila minta sesuatu.",
    consentAccepted: true,
    checkedInAt: "08:50",
    createdAt: "2026-11-27T08:00:00.000Z",
  },
  {
    id: "apt-demo-2",
    bookingCode: "HAS-261127-002",
    practitionerId: "dr-farida",
    scheduleId: "sch-farida-sen-1",
    appointmentDate: "2026-11-27",
    queueNumber: 2,
    queuePrefix: "A",
    formattedQueue: "A-02",
    estimatedTime: "09:25",
    visitType: "DOCTOR_CONSULT",
    source: "ONLINE",
    status: "CHECKED_IN",
    guardianName: "Hendri Saputra",
    guardianRelation: "Ayah",
    guardianWhatsapp: "081987654321",
    childName: "Nafisha Zalea",
    childBirthDate: "2022-08-19",
    childGender: "Perempuan",
    isNewPatient: false,
    complaintTags: ["Kontrol Rutin / Evaluasi", "Motorik Kasar/Halus"],
    complaintNotes: "Kontrol evaluasi perkembangan motorik halus pasca 3 bulan terapi okupasi.",
    consentAccepted: true,
    checkedInAt: "09:10",
    createdAt: "2026-11-27T08:15:00.000Z",
  },
  {
    id: "apt-demo-3",
    bookingCode: "HAS-261127-003",
    practitionerId: "dr-farida",
    scheduleId: "sch-farida-sen-1",
    appointmentDate: "2026-11-27",
    queueNumber: 3,
    queuePrefix: "A",
    formattedQueue: "A-03",
    estimatedTime: "09:50",
    visitType: "DOCTOR_CONSULT",
    source: "WALK_IN",
    status: "SCHEDULED",
    guardianName: "Dewi Melati",
    guardianRelation: "Ibu",
    guardianWhatsapp: "085612344321",
    childName: "Kenzo Argani",
    childBirthDate: "2021-11-05",
    childGender: "Laki-laki",
    isNewPatient: true,
    complaintTags: ["Perilaku / Emosi / Hiperaktif", "Keterlambatan Bicara"],
    complaintNotes: "Daftar langsung di meja resepsionis pagi ini untuk kontrol konsul tumbuh kembang.",
    consentAccepted: true,
    createdAt: "2026-11-27T08:30:00.000Z",
  },
  {
    id: "apt-demo-4",
    bookingCode: "HAS-261127-004",
    practitionerId: "psi-anisa",
    scheduleId: "sch-anisa-sen-1",
    appointmentDate: "2026-11-27",
    queueNumber: 1,
    queuePrefix: "P",
    formattedQueue: "P-01",
    estimatedTime: "09:00",
    visitType: "PSYCHOLOGIST_CONSULT",
    source: "ONLINE",
    status: "CALLED",
    guardianName: "Fajar Nugraha",
    guardianRelation: "Ayah",
    guardianWhatsapp: "087799881122",
    childName: "Mikha Kirana",
    childBirthDate: "2020-02-14",
    childGender: "Perempuan",
    isNewPatient: true,
    complaintTags: ["Kesulitan Belajar / Kesiapan Sekolah", "Perilaku / Emosi / Hiperaktif"],
    complaintNotes: "Asesmen kesiapan masuk SD dan konsultasi kecemasan saat berpisah dengan orang tua.",
    consentAccepted: true,
    checkedInAt: "08:55",
    createdAt: "2026-11-27T08:35:00.000Z",
  },
];
