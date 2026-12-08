import { NextResponse } from "next/server";
import { BK_COOKIE } from "@/lib/studentRepo";
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(BK_COOKIE);
  return res;
}
