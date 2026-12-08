import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { db, save, uid } from "@/lib/db";
import { teacherClassIds } from "@/lib/bkRepo";
import { currentTeacherId } from "@/lib/studentRepo";
import type { FollowUp } from "@/lib/types";

/** B5: catatan tindak lanjut terstruktur. */
export async function POST(req: Request) {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  const b = await body<{ studentId: string; note: string; outcome: FollowUp["outcome"] }>(req);
  const d = db();
  const st = d.students.find((s) => s.id === b.studentId);
  if (!st || !teacherClassIds(t).includes(st.classId)) return bad("Siswa tidak ditemukan.", 404);
  if (!["selesai", "lanjut", "rujuk"].includes(b.outcome) || !String(b.note ?? "").trim()) return bad("Catatan dan hasil wajib diisi.");
  d.followUps.push({ id: uid("fu"), studentId: st.id, at: new Date().toISOString(), note: String(b.note).trim().slice(0, 1000), outcome: b.outcome });
  save();
  return NextResponse.json({ ok: true });
}
