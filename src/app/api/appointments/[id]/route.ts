import { NextResponse } from "next/server";
import { updateAppointmentStatus } from "@/lib/supabase/db";
import { AppointmentStatus } from "@/lib/supabase/types";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!body.status) {
      return NextResponse.json(
        { error: "Status antrian wajib dicantumkan." },
        { status: 400 }
      );
    }

    const updated = await updateAppointmentStatus(
      id,
      body.status as AppointmentStatus,
      body.cancelledReason
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Antrian tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updated = await updateAppointmentStatus(
      id,
      "CANCELLED",
      "Dibatalkan oleh pasien / admin"
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Antrian tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Antrian berhasil dibatalkan.",
      data: updated,
    });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
