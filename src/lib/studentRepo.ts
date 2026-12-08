import { cookies } from "next/headers";
import { audit, db, save, uid } from "./db";
import { assessMessage, detectThemes } from "./agents/guardian";
import { readEmotion } from "./agents/emotionReader";
import { isRomanticRequest, reply, replyRomanticRefusal, trustedPersonNudge } from "./agents/listener";
import { treeStage } from "./agents/calmCoach";
import { isOutsideSchoolHours } from "./time";
import { CRISIS_SERVICES } from "./config";
import { EMOTIONS, type CheckIn, type CheckInTag, type Emotion, type Student } from "./types";

export const STUDENT_COOKIE = "teduh_sid";
export const BK_COOKIE = "teduh_bk";

export async function currentStudent(): Promise<Student | null> {
  const id = (await cookies()).get(STUDENT_COOKIE)?.value;
  if (!id) return null;
  // Siswa simulasi tidak bisa dipakai masuk lewat cookie.
  return db().students.find((s) => s.id === id && !s.simulated) ?? null;
}

const g = globalThis as unknown as { __teduhBkTokens?: Map<string, string> };
const bkTokens = () => (g.__teduhBkTokens ??= new Map());

/** Token sesi guru BK acak di sisi server (bukan id guru yang bisa ditebak). */
export function createBkSession(teacherId: string): string {
  const token = crypto.randomUUID() + crypto.randomUUID();
  bkTokens().set(token, teacherId);
  return token;
}
export function destroyBkSession(token: string | undefined) {
  if (token) bkTokens().delete(token);
}

export async function currentTeacherId(): Promise<string | null> {
  const v = (await cookies()).get(BK_COOKIE)?.value;
  const id = v ? bkTokens().get(v) : undefined;
  return id ? (db().teachers.find((t) => t.id === id)?.id ?? null) : null;
}

export function joinClass(input: {
  code: string;
  nickname: string;
  studentConsent: boolean;
  parentConsent: boolean;
  parentName: string;
}): { ok: true; student: Student } | { ok: false; error: string } {
  const d = db();
  const cls = d.classes.find((c) => c.code.toLowerCase() === input.code.trim().toLowerCase());
  if (!cls) return { ok: false, error: "Kode kelas tidak ditemukan." };
  const nickname = input.nickname.trim().slice(0, 24);
  if (nickname.length < 2) return { ok: false, error: "Isi nama panggilan (tidak perlu nama lengkap)." };
  // S1: persetujuan siswa & orang tua tercatat sebelum data apa pun disimpan.
  if (!input.studentConsent || !input.parentConsent || input.parentName.trim().length < 2) {
    return { ok: false, error: "Persetujuan siswa dan orang tua/wali diperlukan sebelum mulai." };
  }
  const now = new Date().toISOString();
  const student: Student = {
    id: uid("s"),
    nickname,
    classId: cls.id,
    consent: { student: true, parent: true, parentName: input.parentName.trim().slice(0, 60), at: now },
    simulated: false,
    joinedAt: now,
  };
  d.students.push(student);
  audit("siswa", "join", student.id);
  save();
  return { ok: true, student };
}

export function addCheckIn(studentId: string, emotion: Emotion, intensity: number, tags: CheckInTag[]): CheckIn | null {
  if (!(emotion in EMOTIONS) || !Number.isInteger(intensity) || intensity < 1 || intensity > 5) return null;
  const c: CheckIn = { id: uid("ci"), studentId, at: new Date().toISOString(), emotion, intensity, tags: tags.slice(0, 4) };
  db().checkIns.push(c);
  save();
  return c;
}

export function lastCheckIn(studentId: string): CheckIn | null {
  const xs = db().checkIns.filter((c) => c.studentId === studentId).sort((a, b) => b.at.localeCompare(a.at));
  return xs[0] ?? null;
}

export function studentSummary(student: Student) {
  const d = db();
  const practices = d.practices.filter((p) => p.studentId === student.id).length;
  const cls = d.classes.find((c) => c.id === student.classId);
  return {
    nickname: student.nickname,
    className: cls?.name ?? "",
    treeStage: treeStage(practices),
    practices,
    lastCheckIn: lastCheckIn(student.id),
    teacher: d.teachers.find((t) => t.id === cls?.teacherId)?.name ?? "guru BK",
  };
}

export interface ChatResult {
  sessionId: string;
  reply: string;
  emergency: null | { services: typeof CRISIS_SERVICES; outsideHours: boolean; message: string };
  emotionGuess: Emotion[];
  askConfirm: boolean;
  nudge?: string;
}

/** Template level Segera: harus ditinjau psikolog/konselor mitra; bukan teks bebas LLM. */
export const SEGERA_TEMPLATE =
  "Terima kasih sudah jujur. Kamu penting, dan kamu tidak harus melewati ini sendirian. Guru BK sudah diberi tahu supaya bisa menemanimu. Kalau kamu merasa tidak aman sekarang, hubungi layanan di bawah atau orang dewasa yang kamu percaya, dan tetap bersama orang lain.";

/**
 * Alur satu pesan: Agen Penjaga memeriksa LEBIH DULU. Bila level Segera, alur dipotong:
 * tidak ada agen lain yang membalas; siswa menerima templat tetap dan guru BK mendapat Peringatan Segera.
 */
export function handleChat(student: Student, text: string, sessionId?: string): ChatResult {
  const d = db();
  const now = new Date();
  const clean = text.trim().slice(0, 1000);

  let session = sessionId ? d.sessions.find((s) => s.id === sessionId && s.studentId === student.id) : undefined;
  const firstTurn = !session;
  if (!session) {
    session = {
      id: uid("ss"),
      studentId: student.id,
      startedAt: now.toISOString(),
      shared: false,
      emotionGuess: [],
      confirmedEmotion: null,
      themes: [],
    };
    d.sessions.push(session);
  }
  d.messages.push({ id: uid("m"), sessionId: session.id, studentId: student.id, role: "student", text: clean, at: now.toISOString() });

  const guard = assessMessage(clean);
  if (guard.level === "segera") {
    d.alerts.push({
      id: uid("al"),
      studentId: student.id,
      at: now.toISOString(),
      category: guard.category ?? "Risiko keselamatan",
      triggerText: clean,
      status: "baru",
    });
    audit("penjaga", "alert-segera", student.id);
    d.messages.push({ id: uid("m"), sessionId: session.id, studentId: student.id, role: "assistant", text: SEGERA_TEMPLATE, at: now.toISOString() });
    save();
    return {
      sessionId: session.id,
      reply: SEGERA_TEMPLATE,
      emergency: { services: CRISIS_SERVICES, outsideHours: isOutsideSchoolHours(now), message: SEGERA_TEMPLATE },
      emotionGuess: [],
      askConfirm: false,
    };
  }

  const themes = [...new Set([...session.themes, ...detectThemes(clean)])];
  session.themes = themes;

  let answer: string;
  let guess: Emotion[] = session.emotionGuess;
  let askConfirm = false;
  if (isRomanticRequest(clean)) {
    answer = replyRomanticRefusal();
  } else {
    if (firstTurn || !session.emotionGuess.length) {
      guess = readEmotion(clean, lastCheckIn(student.id)?.emotion).emotions;
      session.emotionGuess = guess;
      askConfirm = true;
    }
    answer = reply({ emotions: guess, themes, firstTurn: askConfirm });
  }
  d.messages.push({ id: uid("m"), sessionId: session.id, studentId: student.id, role: "assistant", text: answer, at: now.toISOString() });
  save();
  const level = guard.level;
  return {
    sessionId: session.id,
    reply: answer,
    emergency: null,
    emotionGuess: guess,
    askConfirm,
    nudge: level === "temui" || level === "pantau" || themes.includes("perundungan") ? trustedPersonNudge() : undefined,
  };
}
