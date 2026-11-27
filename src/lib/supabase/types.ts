export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "SUPER_ADMIN" | "FRONT_DESK" | "EDITOR";
export type PractitionerCategory = "DOCTOR" | "PSYCHOLOGIST";
export type ServiceCategory = "MEDICAL" | "PSYCHOLOGY" | "THERAPY";
export type AppointmentVisitType = "DOCTOR_CONSULT" | "PSYCHOLOGIST_CONSULT";
export type AppointmentSource = "ONLINE" | "WALK_IN";
export type AppointmentStatus =
  | "SCHEDULED"
  | "CHECKED_IN"
  | "CALLED"
  | "HOLD"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";
export type ChildGender = "MALE" | "FEMALE";
export type OverrideType = "CLOSED" | "CUSTOM_QUOTA";
export type ArticleStatus = "DRAFT" | "PUBLISHED";
export type ContactStatus = "UNREAD" | "RESOLVED";

export interface Database {
  public: {
    Tables: {
      branches: {
        Row: {
          id: string;
          name: string;
          slug: string;
          address: string;
          city: string;
          phone: string;
          whatsapp_number: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["branches"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["branches"]["Row"]>;
      };
      practitioners: {
        Row: {
          id: string;
          branch_id: string | null;
          code_id: string | null;
          full_name: string;
          title: string;
          category: PractitionerCategory;
          specialization: string;
          focus_areas: string[];
          bio: string;
          photo_url: string | null;
          avg_duration_minutes: number;
          schedule_summary: string | null;
          is_active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["practitioners"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["practitioners"]["Row"]>;
      };
      schedules: {
        Row: {
          id: string;
          practitioner_id: string;
          day_of_week: number;
          day_name: string;
          session_name: string;
          start_time: string;
          end_time: string;
          max_quota: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["schedules"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["schedules"]["Row"]>;
      };
      schedule_overrides: {
        Row: {
          id: string;
          practitioner_id: string | null;
          override_date: string;
          override_type: OverrideType;
          custom_quota: number | null;
          reason: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["schedule_overrides"]["Row"], "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["schedule_overrides"]["Row"]>;
      };
      appointments: {
        Row: {
          id: string;
          branch_id: string | null;
          booking_code: string;
          practitioner_id: string;
          schedule_id: string;
          appointment_date: string;
          queue_number: number;
          queue_prefix: string;
          formatted_queue: string;
          estimated_time: string;
          visit_type: AppointmentVisitType;
          source: AppointmentSource;
          status: AppointmentStatus;
          guardian_name: string;
          guardian_relation: string;
          guardian_whatsapp: string;
          guardian_email: string | null;
          child_name: string;
          child_birth_date: string;
          child_gender: ChildGender;
          is_new_patient: boolean;
          complaint_tags: string[];
          complaint_notes: string | null;
          referral_file_path: string | null;
          consent_accepted: boolean;
          internal_notes: string | null;
          checked_in_at: string | null;
          called_at: string | null;
          in_progress_at: string | null;
          completed_at: string | null;
          cancelled_at: string | null;
          cancelled_reason: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["appointments"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["appointments"]["Row"]>;
      };
      services: {
        Row: {
          id: string;
          code_id: string | null;
          category: ServiceCategory;
          name: string;
          slug: string;
          short_desc: string;
          full_desc: string;
          indications: string[];
          target_age: string | null;
          duration: string | null;
          is_bookable_online: boolean;
          badge: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["services"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["services"]["Row"]>;
      };
      facilities: {
        Row: {
          id: string;
          code_id: string | null;
          title: string;
          category: string;
          description: string;
          image_src: string;
          features: string[];
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["facilities"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["facilities"]["Row"]>;
      };
      gallery_items: {
        Row: {
          id: string;
          title: string;
          category: string;
          description: string | null;
          image_src: string;
          badge: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["gallery_items"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["gallery_items"]["Row"]>;
      };
      articles: {
        Row: {
          id: string;
          title: string;
          slug: string;
          category: string;
          excerpt: string;
          content: string;
          cover_image: string;
          author_name: string;
          author_title: string | null;
          reading_time: string;
          status: ArticleStatus;
          published_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["articles"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["articles"]["Row"]>;
      };
      faqs: {
        Row: {
          id: string;
          category: string;
          question: string;
          answer: string;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["faqs"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["faqs"]["Row"]>;
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          whatsapp: string;
          email: string | null;
          topic: string;
          message: string;
          status: ContactStatus;
          internal_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["contact_messages"]["Row"], "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["contact_messages"]["Row"]>;
      };
      clinic_settings: {
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: Database["public"]["Tables"]["clinic_settings"]["Row"];
        Update: Partial<Database["public"]["Tables"]["clinic_settings"]["Row"]>;
      };
      audit_logs: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          metadata: Json | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["audit_logs"]["Row"], "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["audit_logs"]["Row"]>;
      };
    };
    Functions: {
      book_appointment_atomic: {
        Args: {
          p_branch_id: string;
          p_practitioner_id: string;
          p_schedule_id: string;
          p_appointment_date: string;
          p_visit_type: AppointmentVisitType;
          p_source: AppointmentSource;
          p_guardian_name: string;
          p_guardian_relation: string;
          p_guardian_whatsapp: string;
          p_guardian_email: string | null;
          p_child_name: string;
          p_child_birth_date: string;
          p_child_gender: ChildGender;
          p_is_new_patient: boolean;
          p_complaint_tags: string[];
          p_complaint_notes: string | null;
          p_referral_file_path: string | null;
        };
        Returns: {
          appointment_id: string;
          booking_code: string;
          queue_number: number;
          formatted_queue: string;
          estimated_time: string;
          current_status: AppointmentStatus;
        }[];
      };
    };
  };
}
