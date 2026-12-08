import { NextResponse } from "next/server";
import { bad, unauthorized } from "@/lib/http";
import { audit } from "@/lib/db";
import { studentDetail } from "@/lib/bkRepo";
import { currentTeacherId } from "@/lib/studentRepo";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  const { id } = await params;
  const detail = studentDetail(t, id);
  if (!detail) return bad("Siswa tidak ditemukan.", 404);
  audit(t, "buka-detail-siswa", id);
  return NextResponse.json(detail);
}
