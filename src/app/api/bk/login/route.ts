import { NextResponse } from "next/server";
import { bad, body } from "@/lib/http";
import { db } from "@/lib/db";
import { BK_COOKIE, createBkSession } from "@/lib/studentRepo";

/** Autentikasi demo: PIN dari env TEDUH_BK_PIN. Produksi memakai Supabase Auth + peran. */
export async function POST(req: Request) {
  const b = await body<{ pin: string }>(req);
  const pin = process.env.TEDUH_BK_PIN ?? "teduh-demo";
  if (b.pin !== pin) return bad("PIN salah.", 401);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(BK_COOKIE, createBkSession(db().teachers[0].id), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
  return res;
}
