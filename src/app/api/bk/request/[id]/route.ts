import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { db, save } from "@/lib/db";
import { currentTeacherId } from "@/lib/studentRepo";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  const { id } = await params;
  const b = await body<{ slot: string }>(req);
  const r = db().requests.find((x) => x.id === id);
  if (!r || !r.slots.includes(b.slot)) return bad("Permintaan atau jadwal tidak valid.", 404);
  r.status = "dijadwalkan";
  r.chosenSlot = b.slot;
  save();
  return NextResponse.json({ ok: true });
}
