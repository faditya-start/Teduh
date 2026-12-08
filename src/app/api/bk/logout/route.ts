import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { BK_COOKIE, destroyBkSession } from "@/lib/studentRepo";
export async function POST() {
  destroyBkSession((await cookies()).get(BK_COOKIE)?.value);
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(BK_COOKIE);
  return res;
}
