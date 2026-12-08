import { NextResponse } from "next/server";
import { bad, unauthorized } from "@/lib/http";
import { audit, db, save } from "@/lib/db";
import { currentTeacherId } from "@/lib/studentRepo";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  const { id } = await params;
  const a = db().alerts.find((x) => x.id === id);
  if (!a) return bad("Peringatan tidak ditemukan.", 404);
  a.status = "ditangani";
  a.handledAt = new Date().toISOString();
  audit(t, "tangani-peringatan", id);
  save();
  return NextResponse.json({ ok: true });
}
