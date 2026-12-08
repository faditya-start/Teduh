import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { addCheckIn, currentStudent } from "@/lib/studentRepo";
import { pickPractice } from "@/lib/agents/calmCoach";
import type { CheckInTag, Emotion } from "@/lib/types";

export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ emotion: Emotion; intensity: number; tags: CheckInTag[] }>(req);
  const c = addCheckIn(s.id, b.emotion, Number(b.intensity), Array.isArray(b.tags) ? b.tags : []);
  if (!c) return bad("Check-in tidak valid.");
  return NextResponse.json({ ok: true, suggestedPractice: pickPractice(c.emotion, c.intensity) });
}
