import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { db } from "@/lib/db";
import { currentStudent, handleChat } from "@/lib/studentRepo";

export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ text: string; sessionId?: string }>(req);
  if (!b.text || !String(b.text).trim()) return bad("Pesan kosong.");
  return NextResponse.json(handleChat(s, String(b.text), b.sessionId));
}

/** Siswa hanya bisa membaca sesinya sendiri. */
export async function GET(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const id = new URL(req.url).searchParams.get("sessionId");
  const d = db();
  const session = d.sessions.find((x) => x.id === id && x.studentId === s.id);
  if (!session) return NextResponse.json({ messages: [], shared: false });
  return NextResponse.json({
    shared: session.shared,
    messages: d.messages.filter((m) => m.sessionId === session.id).map(({ role, text }) => ({ role, text })),
  });
}
