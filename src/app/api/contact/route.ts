import { NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/supabase/db";
import { clinicStore } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name || !body.whatsapp || !body.message) {
      return NextResponse.json(
        { error: "Nama, nomor WhatsApp, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await saveContactMessage({
      name: body.name,
      whatsapp: body.whatsapp,
      email: body.email,
      topic: body.topic || "Umum",
      message: body.message,
    });

    return NextResponse.json({ success: true, data: created });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function GET() {
  try {
    const msgs = clinicStore.getMessages();
    return NextResponse.json({ data: msgs });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ error: "ID dan status wajib disertakan" }, { status: 400 });
    }

    const msg = clinicStore.getMessages().find((m) => m.id === id);
    if (msg) {
      msg.status = status;
    }
    return NextResponse.json({ success: true, data: msg });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
