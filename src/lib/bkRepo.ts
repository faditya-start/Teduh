import { MIN_GARDEN_SIZE } from "./config";
import { db } from "./db";
import { buildPriorityList, type TriageInput } from "./agents/triage";
import { dayKey, daysAgo } from "./time";
import { EMOTIONS, type Alert, type Emotion, type Theme } from "./types";

/**
 * Satu-satunya pintu data untuk guru BK.
 * Tidak ada fungsi di sini yang mengembalikan isi chat siswa, kecuali pesan dari
 * sesi yang siswa tandai "boleh dibaca guru BK". Peringatan Segera hanya membawa
 * pesan pemicu — satu-satunya pengecualian (keselamatan jiwa) yang dijelaskan saat onboarding.
 */

export function triageInputs(classIds: string[]): TriageInput[] {
  const d = db();
  return d.students
    .filter((s) => classIds.includes(s.classId))
    .map((s) => ({
      studentId: s.id,
      nickname: s.nickname,
      classId: s.classId,
      checkIns: d.checkIns.filter((c) => c.studentId === s.id).map(({ at, emotion, intensity, tags }) => ({ at, emotion, intensity, tags })),
      sharedThemes: [...new Set(d.sessions.filter((x) => x.studentId === s.id && x.shared).flatMap((x) => x.themes))] as Theme[],
    }));
}

export function teacherClassIds(teacherId: string): string[] {
  return db().classes.filter((c) => c.teacherId === teacherId).map((c) => c.id);
}

export function priorityList(teacherId: string, now = new Date()) {
  return buildPriorityList(triageInputs(teacherClassIds(teacherId)), now);
}

export function openAlerts(teacherId: string) {
  const d = db();
  const mine = new Set(d.students.filter((s) => teacherClassIds(teacherId).includes(s.classId)).map((s) => s.id));
  return d.alerts
    .filter((a) => mine.has(a.studentId))
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((a: Alert) => ({ ...a, nickname: d.students.find((s) => s.id === a.studentId)?.nickname ?? "?" }));
}

export function requestInbox(teacherId: string) {
  const d = db();
  const classIds = teacherClassIds(teacherId);
  return d.requests
    .filter((r) => classIds.includes(d.students.find((s) => s.id === r.studentId)?.classId ?? ""))
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((r) => ({ ...r, nickname: d.students.find((s) => s.id === r.studentId)?.nickname ?? "?" }));
}

/** Kebun Kelas: agregat anonim, hanya bila minimal MIN_GARDEN_SIZE siswa check-in minggu ini. */
export function classGarden(classId: string, now = new Date()) {
  const d = db();
  const keys = new Set(Array.from({ length: 7 }, (_, i) => dayKey(daysAgo(now, i))));
  const week = d.checkIns.filter((c) => keys.has(dayKey(c.at)) && d.students.find((s) => s.id === c.studentId)?.classId === classId);
  const participants = new Set(week.map((c) => c.studentId));
  if (participants.size < MIN_GARDEN_SIZE) {
    return { enough: false as const, participants: participants.size, min: MIN_GARDEN_SIZE };
  }
  const counts = {} as Record<Emotion, number>;
  for (const e of Object.keys(EMOTIONS) as Emotion[]) counts[e] = 0;
  for (const c of week) counts[c.emotion]++;
  const negative = week.filter((c) => EMOTIONS[c.emotion].negative);
  return {
    enough: true as const,
    participants: participants.size,
    counts,
    weather: negative.length / week.length > 0.4 ? "mendung" : negative.length / week.length > 0.2 ? "berawan" : "cerah",
  };
}

export function studentDetail(teacherId: string, studentId: string, now = new Date()) {
  const d = db();
  const student = d.students.find((s) => s.id === studentId);
  if (!student || !teacherClassIds(teacherId).includes(student.classId)) return null;
  const item = priorityList(teacherId, now).find((p) => p.studentId === studentId) ?? null;
  const checkIns = d.checkIns
    .filter((c) => c.studentId === studentId && new Date(c.at) >= daysAgo(now, 14))
    .sort((a, b) => a.at.localeCompare(b.at))
    .map(({ at, emotion, intensity, tags }) => ({ at, emotion, intensity, tags }));
  const sharedStories = d.sessions
    .filter((s) => s.studentId === studentId && s.shared)
    .map((s) => ({
      id: s.id,
      at: s.startedAt,
      themes: s.themes,
      messages: d.messages.filter((m) => m.sessionId === s.id && m.role === "student").map((m) => m.text),
    }));
  const lockedStories = d.sessions.filter((s) => s.studentId === studentId && !s.shared).length;
  const requests = d.requests.filter((r) => r.studentId === studentId);
  const followUps = d.followUps.filter((f) => f.studentId === studentId).sort((a, b) => b.at.localeCompare(a.at));
  return {
    student: { id: student.id, nickname: student.nickname, simulated: student.simulated },
    item,
    checkIns,
    sharedStories,
    lockedStories,
    requests,
    followUps,
    summary: preSessionSummary({ item, checkIns, sharedStories, requests: requests.length }),
  };
}

/** B4: ringkasan 5 baris untuk membuka percakapan (dari pola check-in + cerita yang dibagikan). */
export function preSessionSummary(x: {
  item: ReturnType<typeof priorityList>[number] | null;
  checkIns: { emotion: Emotion; intensity: number }[];
  sharedStories: { themes: Theme[]; messages: string[] }[];
  requests: number;
}): string[] {
  const lines: string[] = [];
  const neg = x.checkIns.filter((c) => EMOTIONS[c.emotion].negative);
  lines.push(`${x.checkIns.length} check-in dalam 14 hari terakhir, ${neg.length} di antaranya emosi tidak nyaman.`);
  if (x.item) lines.push(`Level ${x.item.level}: ${x.item.reasons[0]}.`);
  const freq = new Map<Emotion, number>();
  for (const c of neg) freq.set(c.emotion, (freq.get(c.emotion) ?? 0) + 1);
  const top = [...freq.entries()].sort((a, b) => b[1] - a[1])[0];
  if (top) lines.push(`Emosi tidak nyaman paling sering: ${top[0]} (${top[1]}×).`);
  if (x.sharedStories.length) {
    lines.push(`Siswa membagikan ${x.sharedStories.length} cerita, tema: ${[...new Set(x.sharedStories.flatMap((s) => s.themes))].join(", ")}.`);
  } else lines.push("Siswa belum membagikan isi cerita; buka percakapan dengan pertanyaan terbuka, jangan menyebut isi chat.");
  lines.push(x.requests ? "Siswa pernah meminta bertemu guru BK." : "Pembuka saran: \"Kabar kamu minggu ini gimana?\"");
  return lines.slice(0, 5);
}

/** B7: laporan agregat sekolah (tanpa nama siswa) untuk kepala sekolah/yayasan. Metrik mengikuti PRD v2. */
export function schoolReport(teacherId: string, now = new Date()) {
  const d = db();
  const classIds = teacherClassIds(teacherId);
  const students = d.students.filter((s) => classIds.includes(s.classId));
  const ids = new Set(students.map((s) => s.id));
  const weekKeys = new Set(Array.from({ length: 7 }, (_, i) => dayKey(daysAgo(now, i))));

  const daysPerStudent = new Map<string, Set<string>>();
  for (const c of d.checkIns) {
    if (!ids.has(c.studentId) || !weekKeys.has(dayKey(c.at))) continue;
    (daysPerStudent.get(c.studentId) ?? daysPerStudent.set(c.studentId, new Set()).get(c.studentId)!).add(dayKey(c.at));
  }
  const active = [...daysPerStudent.values()].filter((s) => s.size >= 3).length;

  const practices = d.practices.filter((p) => ids.has(p.studentId));
  const improved = practices.filter((p) => p.before - p.after >= 1).length;
  const list = priorityList(teacherId, now);

  return {
    generatedAt: now.toISOString(),
    simulated: students.some((s) => s.simulated),
    students: students.length,
    participation: { activeStudents: active, percent: students.length ? Math.round((active / students.length) * 100) : 0, target: 40 },
    reachedBk: {
      requests: d.requests.filter((r) => ids.has(r.studentId)).length,
      scheduled: d.requests.filter((r) => ids.has(r.studentId) && r.status === "dijadwalkan").length,
      flaggedThisWeek: list.length,
      followUps: d.followUps.filter((f) => ids.has(f.studentId)).length,
    },
    alerts: {
      total: d.alerts.filter((a) => ids.has(a.studentId)).length,
      handled: d.alerts.filter((a) => ids.has(a.studentId) && a.status === "ditangani").length,
    },
    practiceEffect: { sessions: practices.length, improvedPercent: practices.length ? Math.round((improved / practices.length) * 100) : null, target: 60 },
  };
}
