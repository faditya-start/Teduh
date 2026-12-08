import { NextResponse } from "next/server";
import { unauthorized } from "@/lib/http";
import { schoolReport } from "@/lib/bkRepo";
import { currentTeacherId } from "@/lib/studentRepo";

export async function GET() {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  return NextResponse.json(schoolReport(t));
}
