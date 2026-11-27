export type UserRole = "SUPER_ADMIN" | "FRONT_DESK" | "EDITOR";

export type PractitionerCategory = "DOCTOR" | "PSYCHOLOGIST";

export interface Practitioner {
  id: string;
  fullName: string;
  title: string;
  category: PractitionerCategory;
  specialization: string;
  focusAreas: string[];
  bio: string;
  photoUrl: string;
  avgDurationMinutes: number;
  isActive: boolean;
  scheduleSummary: string;
}

export interface PracticeSchedule {
  id: string;
  practitionerId: string;
  dayOfWeek: number; // 0: Minggu, 1: Senin, s.d. 6: Sabtu
  dayName: string;
  sessionName: string; // Pagi / Siang / Sore
  startTime: string; // "09:00"
  endTime: string;   // "12:00"
  maxQuota: number;
  isActive: boolean;
}

export type QueueStatus =
  | "SCHEDULED"
  | "CHECKED_IN"
  | "CALLED"
  | "HOLD"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export type VisitType = "DOCTOR_CONSULT" | "PSYCHOLOGIST_CONSULT";

export type RegistrationSource = "ONLINE" | "WALK_IN";

export interface Appointment {
  id: string;
  bookingCode: string;
  practitionerId: string;
  scheduleId: string;
  appointmentDate: string; // "YYYY-MM-DD"
  queueNumber: number;
  queuePrefix: "A" | "P"; // A for Anak/Dokter, P for Psikolog
  formattedQueue: string; // misal "A-04"
  estimatedTime: string; // "09:45"
  visitType: VisitType;
  source: RegistrationSource;
  status: QueueStatus;
  guardianName: string;
  guardianRelation: "Ibu" | "Ayah" | "Wali";
  guardianWhatsapp: string;
  guardianEmail?: string;
  childName: string;
  childBirthDate: string;
  childGender: "Laki-laki" | "Perempuan";
  isNewPatient: boolean;
  complaintTags: string[];
  complaintNotes?: string;
  referralFileName?: string;
  consentAccepted: boolean;
  checkedInAt?: string;
  completedAt?: string;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  category: "MEDICAL" | "PSYCHOLOGY" | "THERAPY";
  name: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  indications: string[];
  targetAge: string;
  duration: string;
  isBookableOnline: boolean; // true for dokter & psikolog, false for terapi rutin pasca-asesmen
  badge?: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  imageSrc: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  desc: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  content: string;
  coverImage: string;
}

export interface FAQItem {
  id: string;
  category: "Registrasi & Antrian" | "Asesmen & Konsultasi" | "Layanan Terapi" | "Biaya & Operasional";
  question: string;
  answer: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  whatsapp: string;
  email?: string;
  topic: string;
  message: string;
  status: "UNREAD" | "RESOLVED";
  createdAt: string;
}

export interface ClinicProfile {
  name: string;
  officialSubtitle: string;
  tagline: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  operatingHours: string;
  mapsEmbedUrl: string;
  googleMapsDirectUrl: string;
}
