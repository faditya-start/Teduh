import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { db, save } from "@/lib/db";
import { currentStudent } from "@/lib/studentRepo";
import { EMOTIONS, type Emotion } from "@/lib/types";

/** S4: siswa membenarkan atau mengoreksi tebakan emosi. */
export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ sessionId: string; emotion: Emotion }>(req);
  const session = db().sessions.find((x) => x.id === b.sessionId && x.studentId === s.id);
  if (!session || !(b.emotion in EMOTIONS)) return bad("Sesi tidak ditemukan.", 404);
  session.confirmedEmotion = b.emotion;
  save();
  return NextResponse.json({ ok: true });
}
