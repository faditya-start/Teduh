import { NextResponse } from "next/server";
import { unauthorized } from "@/lib/http";
import { currentStudent, studentSummary } from "@/lib/studentRepo";

export async function GET() {
  const s = await currentStudent();
  if (!s) return unauthorized();
  return NextResponse.json(studentSummary(s));
}
