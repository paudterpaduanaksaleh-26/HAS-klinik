import {
  Appointment,
  Practitioner,
  PracticeSchedule,
  ServiceItem,
  FacilityItem,
  GalleryItem,
  ArticleItem,
  FAQItem,
  ContactMessage,
} from "@/types";
import {
  initialAppointments,
  initialPractitioners,
  initialSchedules,
  initialServices,
  initialFacilities,
  initialGallery,
  initialArticles,
  initialFAQs,
} from "./initial-data";

// In-memory persistent data store for runtime
class ClinicDataStore {
  private appointments: Appointment[] = [...initialAppointments];
  private practitioners: Practitioner[] = [...initialPractitioners];
  private schedules: PracticeSchedule[] = [...initialSchedules];
  private services: ServiceItem[] = [...initialServices];
  private facilities: FacilityItem[] = [...initialFacilities];
  private gallery: GalleryItem[] = [...initialGallery];
  private articles: ArticleItem[] = [...initialArticles];
  private faqs: FAQItem[] = [...initialFAQs];
  private messages: ContactMessage[] = [
    {
      id: "msg-1",
      name: "Siti Rahma",
      whatsapp: "081233445566",
      topic: "Jadwal Terapi",
      message: "Anak saya sudah ada hasil rujukan dari RSAB Harapan Kita, apakah bisa langsung daftar terapi wicara?",
      status: "UNREAD",
      createdAt: new Date().toISOString(),
    },
  ];

  // Appointments
  getAppointments(): Appointment[] {
    return [...this.appointments];
  }

  getAppointmentByCodeAndPhone(bookingCode: string, phone: string): Appointment | undefined {
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    return this.appointments.find((apt) => {
      const aptPhone = apt.guardianWhatsapp.replace(/[^0-9]/g, "");
      const matchCode = apt.bookingCode.trim().toUpperCase() === bookingCode.trim().toUpperCase();
      const matchPhone = aptPhone.endsWith(cleanPhone) || cleanPhone.endsWith(aptPhone);
      return matchCode && matchPhone;
    });
  }

  getAppointmentsByDate(date: string): Appointment[] {
    return this.appointments.filter((a) => a.appointmentDate === date);
  }

  addAppointment(data: Omit<Appointment, "id" | "bookingCode" | "queueNumber" | "queuePrefix" | "formattedQueue" | "createdAt">): Appointment {
    const dateStr = data.appointmentDate;
    const sameSessionApts = this.appointments.filter(
      (a) => a.scheduleId === data.scheduleId && a.appointmentDate === dateStr && a.status !== "CANCELLED"
    );

    const nextQueueNum = sameSessionApts.length + 1;
    const prefix = data.visitType === "DOCTOR_CONSULT" ? "A" : "P";
    const formattedQueue = `${prefix}-${String(nextQueueNum).padStart(2, "0")}`;

    // Generate unique booking code
    const dateCode = dateStr.replace(/-/g, "").slice(2);
    const countTotal = this.appointments.length + 1;
    const bookingCode = `HAS-${dateCode}-${String(countTotal).padStart(3, "0")}`;

    const newApt: Appointment = {
      ...data,
      id: `apt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      bookingCode,
      queueNumber: nextQueueNum,
      queuePrefix: prefix,
      formattedQueue,
      createdAt: new Date().toISOString(),
    };

    this.appointments.unshift(newApt);
    return newApt;
  }

  addExistingAppointment(apt: Appointment): void {
    const existing = this.appointments.findIndex((a) => a.id === apt.id || a.bookingCode === apt.bookingCode);
    if (existing === -1) {
      this.appointments.unshift(apt);
    } else {
      this.appointments[existing] = apt;
    }
  }

  updateAppointmentStatus(id: string, status: Appointment["status"]): Appointment | null {
    const idx = this.appointments.findIndex((a) => a.id === id);
    if (idx === -1) return null;

    const apt = this.appointments[idx];
    const updated: Appointment = {
      ...apt,
      status,
      checkedInAt: status === "CHECKED_IN" && !apt.checkedInAt ? new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : apt.checkedInAt,
      completedAt: status === "COMPLETED" ? new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : apt.completedAt,
    };
    this.appointments[idx] = updated;
    return updated;
  }

  cancelAppointment(id: string): boolean {
    const idx = this.appointments.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    this.appointments[idx].status = "CANCELLED";
    return true;
  }

  // Practitioners
  getPractitioners(): Practitioner[] {
    return [...this.practitioners];
  }

  getPractitionerById(id: string): Practitioner | undefined {
    return this.practitioners.find((p) => p.id === id);
  }

  updatePractitioner(id: string, data: Partial<Practitioner>): Practitioner | null {
    const idx = this.practitioners.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    this.practitioners[idx] = { ...this.practitioners[idx], ...data };
    return this.practitioners[idx];
  }

  addPractitioner(data: Omit<Practitioner, "id">): Practitioner {
    const newP: Practitioner = {
      ...data,
      id: `prac-${Date.now()}`,
    };
    this.practitioners.push(newP);
    return newP;
  }

  // Schedules
  getSchedules(): PracticeSchedule[] {
    return [...this.schedules];
  }

  getSchedulesByPractitioner(practitionerId: string): PracticeSchedule[] {
    return this.schedules.filter((s) => s.practitionerId === practitionerId && s.isActive);
  }

  getScheduleById(id: string): PracticeSchedule | undefined {
    return this.schedules.find((s) => s.id === id);
  }

  // Services
  getServices(): ServiceItem[] {
    return [...this.services];
  }

  getServiceBySlug(slug: string): ServiceItem | undefined {
    return this.services.find((s) => s.slug === slug);
  }

  // Facilities & Gallery
  getFacilities(): FacilityItem[] {
    return [...this.facilities];
  }

  getGallery(): GalleryItem[] {
    return [...this.gallery];
  }

  addGalleryItem(item: Omit<GalleryItem, "id">): GalleryItem {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    this.gallery.unshift(newItem);
    return newItem;
  }

  // Articles
  getArticles(): ArticleItem[] {
    return [...this.articles];
  }

  getArticleBySlug(slug: string): ArticleItem | undefined {
    return this.articles.find((a) => a.slug === slug);
  }

  addArticle(article: Omit<ArticleItem, "id">): ArticleItem {
    const newArt: ArticleItem = {
      ...article,
      id: `art-${Date.now()}`,
    };
    this.articles.unshift(newArt);
    return newArt;
  }

  // FAQs
  getFAQs(): FAQItem[] {
    return [...this.faqs];
  }

  // Messages
  getMessages(): ContactMessage[] {
    return [...this.messages];
  }

  addMessage(msg: Omit<ContactMessage, "id" | "status" | "createdAt">): ContactMessage {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      status: "UNREAD",
      createdAt: new Date().toISOString(),
    };
    this.messages.unshift(newMsg);
    return newMsg;
  }

  markMessageResolved(id: string): boolean {
    const msg = this.messages.find((m) => m.id === id);
    if (!msg) return false;
    msg.status = "RESOLVED";
    return true;
  }
}

// Global Singleton
const globalForStore = global as unknown as { clinicStore?: ClinicDataStore };

export const clinicStore = globalForStore.clinicStore || new ClinicDataStore();

if (process.env.NODE_ENV !== "production") {
  globalForStore.clinicStore = clinicStore;
}
