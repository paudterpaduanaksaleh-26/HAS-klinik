import { NextResponse } from "next/server";
import {
  createAppointment,
  fetchAppointments,
  findAppointmentByVerification,
} from "@/lib/supabase/db";
import { clinicStore } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validasi esensial
    const requiredFields = [
      "practitionerId",
      "scheduleId",
      "appointmentDate",
      "visitType",
      "guardianName",
      "guardianRelation",
      "guardianWhatsapp",
      "childName",
      "childBirthDate",
      "childGender",
      "consentAccepted",
    ];

    for (const f of requiredFields) {
      if (!body[f]) {
        return NextResponse.json(
          { error: `Field '${f}' wajib diisi lengkap.` },
          { status: 400 }
        );
      }
    }

    const schedule = clinicStore.getScheduleById(body.scheduleId);
    const startTime = body.startTime || schedule?.startTime || "09:00";
    const estimatedTime = body.estimatedTime || startTime;

    const newAppointment = await createAppointment({
      practitionerId: body.practitionerId,
      scheduleId: body.scheduleId,
      appointmentDate: body.appointmentDate,
      estimatedTime,
      visitType: body.visitType,
      source: body.source || "ONLINE",
      status: "SCHEDULED",
      guardianName: body.guardianName,
      guardianRelation: body.guardianRelation,
      guardianWhatsapp: body.guardianWhatsapp,
      guardianEmail: body.guardianEmail || "",
      childName: body.childName,
      childBirthDate: body.childBirthDate,
      childGender: body.childGender,
      isNewPatient: body.isNewPatient ?? true,
      complaintTags: body.complaintTags || [],
      complaintNotes: body.complaintNotes || "",
      referralFileName: body.referralFileName || body.referralFilePath || "",
      consentAccepted: Boolean(body.consentAccepted),
    });

    return NextResponse.json({
      success: true,
      data: newAppointment,
    });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");
    const code = searchParams.get("code");
    const phone = searchParams.get("phone");

    if (code && phone) {
      const apt = await findAppointmentByVerification(code, phone);
      if (!apt) {
        return NextResponse.json(
          {
            error:
              "Data antrian tidak ditemukan. Pastikan Kode Booking dan Nomor WhatsApp sesuai.",
          },
          { status: 404 }
        );
      }
      return NextResponse.json({ data: apt });
    }

    const apts = await fetchAppointments(date || undefined);
    return NextResponse.json({ data: apts });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
