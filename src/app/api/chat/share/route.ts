import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { audit, db, save } from "@/lib/db";
import { currentStudent } from "@/lib/studentRepo";

/** S8: pilihan berbagi per cerita. Bisa ditarik kembali kapan saja. */
export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ sessionId: string; shared: boolean }>(req);
  const session = db().sessions.find((x) => x.id === b.sessionId && x.studentId === s.id);
  if (!session) return bad("Sesi tidak ditemukan.", 404);
  session.shared = b.shared === true;
  audit("siswa", session.shared ? "bagikan-cerita" : "tarik-cerita", session.id);
  save();
  return NextResponse.json({ ok: true, shared: session.shared });
}
