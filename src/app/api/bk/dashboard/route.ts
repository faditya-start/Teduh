import { NextResponse } from "next/server";
import { unauthorized } from "@/lib/http";
import { db } from "@/lib/db";
import { classGarden, openAlerts, priorityList, requestInbox } from "@/lib/bkRepo";
import { currentTeacherId } from "@/lib/studentRepo";

export async function GET() {
  const t = await currentTeacherId();
  if (!t) return unauthorized();
  const d = db();
  const classes = d.classes.filter((c) => c.teacherId === t);
  return NextResponse.json({
    teacher: d.teachers.find((x) => x.id === t)?.name,
    hasSimulated: d.students.some((s) => s.simulated),
    studentCount: d.students.filter((s) => classes.some((c) => c.id === s.classId)).length,
    priority: priorityList(t),
    alerts: openAlerts(t),
    requests: requestInbox(t),
    gardens: classes.map((c) => ({ classId: c.id, name: c.name, code: c.code, ...classGarden(c.id) })),
  });
}
