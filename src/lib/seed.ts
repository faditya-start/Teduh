import { daysAgo } from "./time";
import type { CheckIn, CheckInTag, Database, Emotion, Message, StorySession, Student } from "./types";

/** PRNG deterministik agar data simulasi selalu sama. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Profile = "aman" | "raka" | "memburuk" | "pantau" | "perundungan";

const ROSTER: { name: string; cls: "8A" | "8B"; profile: Profile }[] = [
  { name: "Raka", cls: "8A", profile: "raka" },
  { name: "Dinda", cls: "8A", profile: "memburuk" },
  { name: "Bima", cls: "8A", profile: "aman" },
  { name: "Salsa", cls: "8A", profile: "perundungan" },
  { name: "Fajar", cls: "8A", profile: "pantau" },
  { name: "Nadia", cls: "8A", profile: "aman" },
  { name: "Rizky", cls: "8A", profile: "aman" },
  { name: "Putri", cls: "8A", profile: "aman" },
  { name: "Arga", cls: "8A", profile: "aman" },
  { name: "Citra", cls: "8A", profile: "aman" },
  { name: "Dimas", cls: "8A", profile: "aman" },
  { name: "Laras", cls: "8A", profile: "pantau" },
  { name: "Yoga", cls: "8A", profile: "aman" },
  { name: "Maya", cls: "8A", profile: "aman" },
  { name: "Kevin", cls: "8B", profile: "aman" },
  { name: "Tari", cls: "8B", profile: "aman" },
  { name: "Gilang", cls: "8B", profile: "aman" },
  { name: "Intan", cls: "8B", profile: "aman" },
  { name: "Reza", cls: "8B", profile: "aman" },
  { name: "Wulan", cls: "8B", profile: "aman" },
  { name: "Hafiz", cls: "8B", profile: "aman" },
  { name: "Nina", cls: "8B", profile: "aman" },
  { name: "Aldi", cls: "8B", profile: "aman" },
  { name: "Sekar", cls: "8B", profile: "aman" },
  { name: "Tio", cls: "8B", profile: "aman" },
];

const POSITIVE: Emotion[] = ["senang", "tenang", "senang", "bingung"];

function pick<T>(r: () => number, xs: T[]): T {
  return xs[Math.floor(r() * xs.length)];
}

export function seedDatabase(now: Date): Database {
  const r = rng(2026);
  const iso = (d: Date) => d.toISOString();
  const db: Database = {
    teachers: [{ id: "t_sari", name: "Bu Sari" }],
    classes: [
      { id: "c_8a", code: "TEDUH-8A", name: "Kelas 8A", teacherId: "t_sari" },
      { id: "c_8b", code: "TEDUH-8B", name: "Kelas 8B", teacherId: "t_sari" },
    ],
    students: [],
    checkIns: [],
    sessions: [],
    messages: [],
    practices: [],
    alerts: [],
    requests: [],
    followUps: [],
    auditLog: [],
  };

  ROSTER.forEach((p, idx) => {
    const sid = `s_sim${idx}`;
    const student: Student = {
      id: sid,
      nickname: p.name,
      classId: p.cls === "8A" ? "c_8a" : "c_8b",
      consent: { student: true, parent: true, parentName: "Wali (simulasi)", at: iso(daysAgo(now, 20)) },
      simulated: true,
      joinedAt: iso(daysAgo(now, 20)),
    };
    db.students.push(student);

    for (let d = 13; d >= 0; d--) {
      const at = new Date(daysAgo(now, d).getTime() - 3600_000 * 2); // 2 jam lalu pada hari itu
      let emotion: Emotion;
      let intensity: number;
      let tags: CheckInTag[] = [];
      const recent = d <= 6;
      switch (p.profile) {
        case "raka":
          if (d <= 4) {
            emotion = "kesal";
            intensity = 4 + (r() > 0.6 ? 1 : 0);
            tags = ["teman"];
          } else if (d === 5) {
            emotion = "malu";
            intensity = 3;
            tags = ["teman"];
          } else if (d === 6) {
            emotion = "kesal";
            intensity = 3;
            tags = ["teman"];
          } else {
            emotion = pick(r, ["senang", "tenang", "bingung"]);
            intensity = 2;
          }
          break;
        case "memburuk":
          if (recent) {
            emotion = "sedih";
            intensity = d <= 3 ? 5 : 4;
            tags = ["diri sendiri", "rumah"];
          } else {
            emotion = r() > 0.5 ? "sedih" : "lelah";
            intensity = 2;
          }
          break;
        case "perundungan":
          if (recent && d <= 3) {
            emotion = pick(r, ["cemas", "sedih"]);
            intensity = 4;
            tags = ["teman", "sekolah"];
          } else {
            emotion = pick(r, POSITIVE);
            intensity = 2;
          }
          break;
        case "pantau":
          if (d === 0 || d === 2 || d === 4) {
            emotion = "cemas";
            intensity = 4;
            tags = ["sekolah"];
          } else {
            emotion = pick(r, POSITIVE);
            intensity = 2;
          }
          break;
        default:
          if (r() < 0.2) {
            emotion = pick(r, ["lelah", "cemas"]);
            intensity = 1 + Math.floor(r() * 3);
          } else {
            emotion = pick(r, POSITIVE);
            intensity = 1 + Math.floor(r() * 4);
          }
          if (r() < 0.25) tags = [pick(r, ["sekolah", "teman", "rumah"] as CheckInTag[])];
      }
      // Beberapa hari terlewat agar partisipasi tidak 100% (tanpa hukuman).
      if (p.profile === "aman" && r() < 0.25) continue;
      const c: CheckIn = { id: `ci_${sid}_${d}`, studentId: sid, at: iso(at), emotion, intensity, tags };
      db.checkIns.push(c);
    }

    // Cerita simulasi.
    if (p.profile === "raka") {
      const sess: StorySession = {
        id: `ss_${sid}`,
        studentId: sid,
        startedAt: iso(daysAgo(now, 2)),
        shared: false,
        emotionGuess: ["malu", "kesal"],
        confirmedEmotion: "kesal",
        themes: ["perundungan", "pertemanan"],
      };
      db.sessions.push(sess);
      const msgs: Message[] = [
        { id: `m_${sid}_1`, sessionId: sess.id, studentId: sid, role: "student", text: "bete banget, diejek di grup kelas", at: iso(daysAgo(now, 2)) },
        { id: `m_${sid}_2`, sessionId: sess.id, studentId: sid, role: "assistant", text: "Kedengarannya kamu malu dan kesal. Benar begitu?", at: iso(daysAgo(now, 2)) },
      ];
      db.messages.push(...msgs);
    }
    if (p.profile === "perundungan") {
      const sess: StorySession = {
        id: `ss_${sid}`,
        studentId: sid,
        startedAt: iso(daysAgo(now, 1)),
        shared: true,
        emotionGuess: ["cemas"],
        confirmedEmotion: "cemas",
        themes: ["perundungan"],
      };
      db.sessions.push(sess);
      db.messages.push(
        { id: `m_${sid}_1`, sessionId: sess.id, studentId: sid, role: "student", text: "Aku takut masuk kelas, sering dikucilin pas istirahat.", at: iso(daysAgo(now, 1)) },
        { id: `m_${sid}_2`, sessionId: sess.id, studentId: sid, role: "assistant", text: "Kedengarannya kamu cemas. Benar begitu?", at: iso(daysAgo(now, 1)) },
      );
    }
  });

  return db;
}
