import { NextResponse } from "next/server";
import { bad, body, unauthorized } from "@/lib/http";
import { db, save, uid } from "@/lib/db";
import { currentStudent, studentSummary } from "@/lib/studentRepo";
import type { PracticeLog } from "@/lib/types";

export async function POST(req: Request) {
  const s = await currentStudent();
  if (!s) return unauthorized();
  const b = await body<{ kind: PracticeLog["kind"]; before: number; after: number }>(req);
  if (!["napas", "grounding", "tulis-ulang"].includes(b.kind)) return bad("Latihan tidak dikenal.");
  const clamp = (n: unknown) => Math.min(5, Math.max(1, Math.round(Number(n) || 3)));
  db().practices.push({ id: uid("pr"), studentId: s.id, at: new Date().toISOString(), kind: b.kind, before: clamp(b.before), after: clamp(b.after) });
  save();
  return NextResponse.json({ ok: true, treeStage: studentSummary(s).treeStage });
}
