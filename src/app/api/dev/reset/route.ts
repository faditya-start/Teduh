import { NextResponse } from "next/server";
import { unauthorized } from "@/lib/http";
import { resetDb } from "@/lib/db";
import { currentTeacherId } from "@/lib/studentRepo";

/** Isi ulang data simulasi (hanya untuk guru BK yang sudah masuk; dipakai saat demo). */
export async function POST() {
  if (!(await currentTeacherId())) return unauthorized();
  resetDb();
  return NextResponse.json({ ok: true });
}
