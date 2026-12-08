import { NextResponse } from "next/server";
import { body, unauthorized } from "@/lib/http";
import { db, save, uid } from "@/lib/db";
import { currentStudent } from "@/lib/studentRepo";

const SLOTS = ["Istirahat pertama", "Istirahat kedua", "Pulang sekolah"];

/** S6: permintaan bertemu guru BK dalam 2 ketukan; alasan boleh dikosongkan. */
export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ reason?: string | null; slots?: string[] }>(req);
  const slots = (b.slots ?? []).filter((x) => SLOTS.includes(x));
  db().requests.push({
    id: uid("rq"),
    studentId: s.id,
    at: new Date().toISOString(),
    reason: b.reason && String(b.reason).trim() ? String(b.reason).trim().slice(0, 300) : null,
    slots: slots.length ? slots : SLOTS,
    status: "baru",
  });
  save();
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const s = await currentStudent();
  if (!s) return unauthorized();
  return NextResponse.json({
    requests: db()
      .requests.filter((r) => r.studentId === s.id)
      .sort((a, b) => b.at.localeCompare(a.at))
      .map((r) => ({ id: r.id, status: r.status, chosenSlot: r.chosenSlot, at: r.at })),
    slots: SLOTS,
  });
}
