import { NextResponse } from "next/server";
import { body, bad } from "@/lib/http";
import { joinClass, STUDENT_COOKIE } from "@/lib/studentRepo";

export async function POST(req: Request) {
  const b = await body<{ code: string; nickname: string; studentConsent: boolean; parentConsent: boolean; parentName: string }>(req);
  const r = joinClass({
    code: String(b.code ?? ""),
    nickname: String(b.nickname ?? ""),
    studentConsent: b.studentConsent === true,
    parentConsent: b.parentConsent === true,
    parentName: String(b.parentName ?? ""),
  });
  if (!r.ok) return bad(r.error);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(STUDENT_COOKIE, r.student.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 180 });
  return res;
}
