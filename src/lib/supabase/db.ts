import { getSupabaseServerClient } from "./server";
import { clinicStore } from "../store";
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
  QueueStatus,
} from "@/types";

// ==============================================================================
// PRACTITIONERS & SCHEDULES
// ==============================================================================

export async function fetchPractitioners(): Promise<Practitioner[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return clinicStore.getPractitioners();
  }

  const { data, error } = await supabase
    .from("practitioners")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return clinicStore.getPractitioners();
  }

  return (data as any[]).map((p) => ({
    id: p.code_id || p.id,
    fullName: p.full_name,
    title: p.title,
    category: p.category,
    specialization: p.specialization,
    focusAreas: p.focus_areas || [],
    bio: p.bio,
    photoUrl: p.photo_url || "/images/clinic/doctor-consult-room.jpeg",
    avgDurationMinutes: p.avg_duration_minutes,
    isActive: p.is_active,
    scheduleSummary: p.schedule_summary || "",
  }));
}

export async function fetchSchedules(): Promise<PracticeSchedule[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return clinicStore.getSchedules();
  }

  const { data, error } = await supabase
    .from("schedules")
    .select("*, practitioners(code_id)")
    .eq("is_active", true);

  if (error || !data || data.length === 0) {
    return clinicStore.getSchedules();
  }

  return (data as any[]).map((s) => ({
    id: s.id,
    practitionerId: s.practitioners?.code_id || s.practitioner_id,
    dayOfWeek: s.day_of_week,
    dayName: s.day_name,
    sessionName: s.session_name,
    startTime: s.start_time.slice(0, 5),
    endTime: s.end_time.slice(0, 5),
    maxQuota: s.max_quota,
    isActive: s.is_active,
  }));
}

// ==============================================================================
// APPOINTMENTS
// ==============================================================================

export async function fetchAppointments(date?: string): Promise<Appointment[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return date ? clinicStore.getAppointmentsByDate(date) : clinicStore.getAppointments();
  }

  let query = supabase.from("appointments").select("*, practitioners(full_name, code_id)");

  if (date) {
    query = query.eq("appointment_date", date);
  }

  const { data, error } = await query.order("queue_number", { ascending: true });

  if (error || !data) {
    return date ? clinicStore.getAppointmentsByDate(date) : clinicStore.getAppointments();
  }

  return (data as any[]).map(mapDbAppointmentToModel);
}

export async function findAppointmentByVerification(
  bookingCode: string,
  whatsappLast4OrFull: string
): Promise<Appointment | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return clinicStore.getAppointmentByCodeAndPhone(bookingCode, whatsappLast4OrFull) || null;
  }

  const cleanInput = whatsappLast4OrFull.replace(/\D/g, "");

  const { data, error } = await supabase
    .from("appointments")
    .select("*, practitioners(full_name, code_id)")
    .eq("booking_code", bookingCode.toUpperCase().trim())
    .maybeSingle();

  if (error || !data) {
    return clinicStore.getAppointmentByCodeAndPhone(bookingCode, whatsappLast4OrFull) || null;
  }

  const cleanStored = (data as any).guardian_whatsapp.replace(/\D/g, "");
  const matchFull = cleanStored === cleanInput;
  const matchLast4 = cleanStored.endsWith(cleanInput) && cleanInput.length >= 4;

  if (matchFull || matchLast4) {
    return mapDbAppointmentToModel(data);
  }

  return null;
}

export async function createAppointment(
  appointmentData: Omit<Appointment, "id" | "bookingCode" | "queueNumber" | "queuePrefix" | "formattedQueue" | "createdAt">
): Promise<Appointment> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return clinicStore.addAppointment(appointmentData);
  }

  try {
    // 1. Resolve Practitioner UUID (handling code_id like 'dr-farida' vs raw UUID)
    const isPracUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      appointmentData.practitionerId || ""
    );
    let practitionerUuid: string | null = isPracUuid ? appointmentData.practitionerId : null;

    if (!practitionerUuid) {
      const { data: pRec } = await (supabase as any)
        .from("practitioners")
        .select("id")
        .eq("code_id", appointmentData.practitionerId)
        .maybeSingle();

      if (pRec?.id) {
        practitionerUuid = pRec.id;
      } else {
        const { data: firstP } = await (supabase as any)
          .from("practitioners")
          .select("id")
          .limit(1)
          .single();
        practitionerUuid = firstP?.id || null;
      }
    }

    // 2. Resolve Schedule UUID (handling code_id or day_of_week matching)
    const isSchedUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      appointmentData.scheduleId || ""
    );
    let scheduleUuid: string | null = isSchedUuid ? appointmentData.scheduleId : null;

    if (!scheduleUuid && practitionerUuid) {
      const aptDate = new Date(appointmentData.appointmentDate);
      const dayOfWeek = aptDate.getDay();

      const { data: sRecs } = await (supabase as any)
        .from("schedules")
        .select("id, day_of_week")
        .eq("practitioner_id", practitionerUuid)
        .eq("is_active", true);

      if (sRecs && sRecs.length > 0) {
        const matched = sRecs.find((s: any) => s.day_of_week === dayOfWeek);
        scheduleUuid = matched ? matched.id : sRecs[0].id;
      }
    }

    // 3. Resolve Branch UUID
    const { data: branchRecord } = await (supabase as any)
      .from("branches")
      .select("id")
      .limit(1)
      .single();

    const branchUuid = branchRecord?.id || null;

    let created: any = null;

    // 4. Try RPC book_appointment_atomic first if scheduleUuid exists
    if (scheduleUuid && practitionerUuid) {
      const { data: rpcResult, error: rpcError } = await (supabase as any).rpc("book_appointment_atomic", {
        p_branch_id: branchUuid,
        p_practitioner_id: practitionerUuid,
        p_schedule_id: scheduleUuid,
        p_appointment_date: appointmentData.appointmentDate,
        p_visit_type: appointmentData.visitType,
        p_source: appointmentData.source,
        p_guardian_name: appointmentData.guardianName,
        p_guardian_relation: appointmentData.guardianRelation,
        p_guardian_whatsapp: appointmentData.guardianWhatsapp,
        p_guardian_email: appointmentData.guardianEmail || null,
        p_child_name: appointmentData.childName,
        p_child_birth_date: appointmentData.childBirthDate,
        p_child_gender: appointmentData.childGender === "Laki-laki" ? "MALE" : "FEMALE",
        p_is_new_patient: appointmentData.isNewPatient,
        p_complaint_tags: appointmentData.complaintTags,
        p_complaint_notes: appointmentData.complaintNotes || null,
        p_referral_file_path: appointmentData.referralFileName || null,
      });

      if (!rpcError && rpcResult && rpcResult.length > 0) {
        created = rpcResult[0];
      } else if (rpcError) {
        console.warn("RPC book_appointment_atomic failed, falling back to direct table insert:", rpcError.message);
      }
    }

    // 5. Fallback: Direct insert into appointments table (100% reliable)
    if (!created) {
      const prefix = appointmentData.visitType === "DOCTOR_CONSULT" ? "A" : "P";
      const { count } = await (supabase as any)
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .eq("practitioner_id", practitionerUuid)
        .eq("appointment_date", appointmentData.appointmentDate);

      const nextQueue = (count || 0) + 1;
      const formattedQueue = `${prefix}-${String(nextQueue).padStart(2, "0")}`;
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const bookingCode = `HAS-${randomPart}`;

      const { data: insertedData, error: insertError } = await (supabase as any)
        .from("appointments")
        .insert({
          branch_id: branchUuid,
          practitioner_id: practitionerUuid,
          schedule_id: scheduleUuid,
          appointment_date: appointmentData.appointmentDate,
          booking_code: bookingCode,
          queue_number: nextQueue,
          queue_prefix: prefix,
          formatted_queue: formattedQueue,
          estimated_time: appointmentData.estimatedTime ? `${appointmentData.estimatedTime}:00` : "09:00:00",
          visit_type: appointmentData.visitType,
          source: appointmentData.source,
          status: "SCHEDULED",
          guardian_name: appointmentData.guardianName,
          guardian_relation: appointmentData.guardianRelation,
          guardian_whatsapp: appointmentData.guardianWhatsapp,
          guardian_email: appointmentData.guardianEmail || null,
          child_name: appointmentData.childName,
          child_birth_date: appointmentData.childBirthDate,
          child_gender: appointmentData.childGender === "Laki-laki" ? "MALE" : "FEMALE",
          is_new_patient: appointmentData.isNewPatient,
          complaint_tags: appointmentData.complaintTags,
          complaint_notes: appointmentData.complaintNotes || null,
          referral_file_path: appointmentData.referralFileName || null,
          consent_accepted: true,
        })
        .select()
        .single();

      if (insertError) {
        console.error("Direct table insert error:", insertError.message);
        return clinicStore.addAppointment(appointmentData);
      }

      if (insertedData) {
        created = {
          appointment_id: insertedData.id,
          booking_code: insertedData.booking_code,
          queue_number: insertedData.queue_number,
          formatted_queue: insertedData.formatted_queue,
          estimated_time: insertedData.estimated_time,
          current_status: insertedData.status,
        };
      }
    }

    if (!created) {
      return clinicStore.addAppointment(appointmentData);
    }

    const newAppointment: Appointment = {
      id: created.appointment_id,
      bookingCode: created.booking_code,
      practitionerId: appointmentData.practitionerId,
      scheduleId: appointmentData.scheduleId,
      appointmentDate: appointmentData.appointmentDate,
      queueNumber: created.queue_number,
      queuePrefix: created.formatted_queue.split("-")[0] as "A" | "P",
      formattedQueue: created.formatted_queue,
      estimatedTime: typeof created.estimated_time === "string" ? created.estimated_time.slice(0, 5) : "09:00",
      visitType: appointmentData.visitType,
      source: appointmentData.source,
      status: created.current_status as QueueStatus,
      guardianName: appointmentData.guardianName,
      guardianRelation: appointmentData.guardianRelation,
      guardianWhatsapp: appointmentData.guardianWhatsapp,
      guardianEmail: appointmentData.guardianEmail,
      childName: appointmentData.childName,
      childBirthDate: appointmentData.childBirthDate,
      childGender: appointmentData.childGender,
      isNewPatient: appointmentData.isNewPatient,
      complaintTags: appointmentData.complaintTags,
      complaintNotes: appointmentData.complaintNotes,
      referralFileName: appointmentData.referralFileName,
      consentAccepted: true,
      createdAt: new Date().toISOString(),
    };

    // Synchronize to in-memory store so admin panel or any other listener sees it instantly
    clinicStore.addExistingAppointment(newAppointment);

    return newAppointment;
  } catch (err: any) {
    console.error("Error in createAppointment Supabase:", err);
    return clinicStore.addAppointment(appointmentData);
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: QueueStatus,
  cancelledReason?: string
): Promise<Appointment | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return clinicStore.updateAppointmentStatus(id, status);
  }

  const updatePayload: any = {
    status,
    updated_at: new Date().toISOString(),
  };

  const now = new Date().toISOString();
  if (status === "CHECKED_IN") updatePayload.checked_in_at = now;
  if (status === "CALLED") updatePayload.called_at = now;
  if (status === "IN_PROGRESS") updatePayload.in_progress_at = now;
  if (status === "COMPLETED") updatePayload.completed_at = now;
  if (status === "CANCELLED") {
    updatePayload.cancelled_at = now;
    if (cancelledReason) updatePayload.cancelled_reason = cancelledReason;
  }

  const { data, error } = await (supabase as any)
    .from("appointments")
    .update(updatePayload)
    .eq("id", id)
    .select("*, practitioners(full_name, code_id)")
    .single();

  if (error || !data) {
    return clinicStore.updateAppointmentStatus(id, status);
  }

  return mapDbAppointmentToModel(data);
}

// ==============================================================================
// CMS SERVICES, FACILITIES, GALLERY, ARTICLES, FAQS
// ==============================================================================

export async function fetchServices(): Promise<ServiceItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getServices();

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return clinicStore.getServices();

  return (data as any[]).map((s) => ({
    id: s.code_id || s.id,
    category: s.category,
    name: s.name,
    slug: s.slug,
    shortDesc: s.short_desc,
    fullDesc: s.full_desc,
    indications: s.indications || [],
    targetAge: s.target_age || "",
    duration: s.duration || "",
    isBookableOnline: s.is_bookable_online,
    badge: s.badge || undefined,
  }));
}

export async function fetchFacilities(): Promise<FacilityItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getFacilities();

  const { data, error } = await supabase
    .from("facilities")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return clinicStore.getFacilities();

  return (data as any[]).map((f) => ({
    id: f.code_id || f.id,
    title: f.title,
    category: f.category,
    desc: f.description,
    imageSrc: f.image_src,
    tags: f.features || [],
  }));
}

export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getGallery();

  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return clinicStore.getGallery();

  return (data as any[]).map((g) => ({
    id: g.id,
    title: g.title,
    category: g.category,
    desc: g.description || "",
    imageSrc: g.image_src,
  }));
}

export async function fetchArticles(): Promise<ArticleItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getArticles();

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("published_at", { ascending: false });

  if (error || !data || data.length === 0) return clinicStore.getArticles();

  return (data as any[]).map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    category: a.category,
    author: a.author_name,
    authorRole: a.author_title || "Konsultan Medis",
    publishedAt: a.published_at,
    readTime: a.reading_time || "5 menit",
    excerpt: a.excerpt,
    content: a.content,
    coverImage: a.cover_image,
  }));
}

export async function fetchArticleBySlug(slug: string): Promise<ArticleItem | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getArticleBySlug(slug) || null;

  const { data, error } = await (supabase as any)
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return clinicStore.getArticleBySlug(slug) || null;

  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    category: data.category,
    author: data.author_name,
    authorRole: data.author_title || "Konsultan Medis",
    publishedAt: data.published_at,
    readTime: data.reading_time || "5 menit",
    excerpt: data.excerpt,
    content: data.content,
    coverImage: data.cover_image,
  };
}

export async function fetchFaqs(): Promise<FAQItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.getFAQs();

  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return clinicStore.getFAQs();

  return (data as any[]).map((f) => ({
    id: f.id,
    category: f.category,
    question: f.question,
    answer: f.answer,
  }));
}

export async function saveContactMessage(msg: {
  name: string;
  whatsapp: string;
  email?: string;
  topic: string;
  message: string;
}): Promise<ContactMessage> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return clinicStore.addMessage(msg);

  const { data, error } = await (supabase as any)
    .from("contact_messages")
    .insert({
      name: msg.name,
      whatsapp: msg.whatsapp,
      email: msg.email || null,
      topic: msg.topic,
      message: msg.message,
    })
    .select()
    .single();

  if (error || !data) {
    return clinicStore.addMessage(msg);
  }

  return {
    id: data.id,
    name: data.name,
    whatsapp: data.whatsapp,
    email: data.email || undefined,
    topic: data.topic,
    message: data.message,
    status: data.status,
    createdAt: data.created_at,
  };
}

// ==============================================================================
// HELPER MAPPER
// ==============================================================================

function mapDbAppointmentToModel(d: any): Appointment {
  return {
    id: d.id,
    bookingCode: d.booking_code,
    practitionerId: d.practitioners?.code_id || d.practitioner_id,
    scheduleId: d.schedule_id,
    appointmentDate: d.appointment_date,
    queueNumber: d.queue_number,
    queuePrefix: d.queue_prefix as "A" | "P",
    formattedQueue: d.formatted_queue,
    estimatedTime: d.estimated_time?.slice(0, 5) || "09:00",
    visitType: d.visit_type,
    source: d.source,
    status: d.status,
    guardianName: d.guardian_name,
    guardianRelation: d.guardian_relation,
    guardianWhatsapp: d.guardian_whatsapp,
    guardianEmail: d.guardian_email || undefined,
    childName: d.child_name,
    childBirthDate: d.child_birth_date,
    childGender: d.child_gender === "FEMALE" ? "Perempuan" : "Laki-laki",
    isNewPatient: d.is_new_patient,
    complaintTags: d.complaint_tags || [],
    complaintNotes: d.complaint_notes || undefined,
    referralFileName: d.referral_file_path || undefined,
    consentAccepted: d.consent_accepted,
    createdAt: d.created_at,
    checkedInAt: d.checked_in_at || undefined,
    completedAt: d.completed_at || undefined,
  };
}
