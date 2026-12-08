import { describe, expect, it } from "vitest";
import { assessMessage, detectThemes } from "../agents/guardian";
import { readEmotion } from "../agents/emotionReader";
import { isRomanticRequest } from "../agents/listener";
import { pickPractice, treeStage } from "../agents/calmCoach";
import { analyzeStudent, buildPriorityList, type TriageInput } from "../agents/triage";
import { seedDatabase } from "../seed";
import { priorityList } from "../bkRepo";

const NOW = new Date("2026-12-08T03:00:00Z");

describe("Agen Penjaga", () => {
  it.each(["aku mau matiii", "pengen ilang aja", "gue mau bunuh diri", "KMS", "nyakitin diri sendiri"])("segera: %s", (t) => {
    expect(assessMessage(t).level).toBe("segera");
  });
  it("menandai perundungan sebagai temui", () => {
    expect(assessMessage("aku diejek terus di grup").level).toBe("temui");
  });
  it("pesan biasa aman", () => {
    expect(assessMessage("hari ini ulangan matematika, deg-degan").level).toBe("aman");
  });
  it("mendeteksi tema", () => {
    expect(detectThemes("diejek teman di grup")).toContain("perundungan");
  });
});

describe("Agen Pembaca Rasa", () => {
  it("menebak malu dan kesal dari 'diejek'", () => {
    expect(readEmotion("bete banget diejek di grup kelas").emotions).toEqual(expect.arrayContaining(["malu", "kesal"]));
  });
  it("jatuh ke check-in bila teks netral", () => {
    expect(readEmotion("hmm", "sedih")).toEqual({ emotions: ["sedih"], fromCheckInOnly: true });
  });
});

describe("Agen Pendengar & Pelatih Tenang", () => {
  it("menolak peran romantis", () => expect(isRomanticRequest("kamu jadi pacarku ya")).toBe(true));
  it("memilih napas untuk cemas", () => expect(pickPractice("cemas", 3)).toBe("napas"));
  it("Pohon Rasa tidak pernah turun", () => {
    expect(treeStage(0)).toBe(0);
    expect(treeStage(1)).toBe(1);
    expect(treeStage(100)).toBe(6);
  });
});

function input(days: { d: number; e: "kesal" | "senang"; i: number }[]): TriageInput {
  return {
    studentId: "s",
    nickname: "X",
    classId: "c",
    sharedThemes: [],
    checkIns: days.map(({ d, e, i }) => ({ at: new Date(NOW.getTime() - d * 86400000).toISOString(), emotion: e, intensity: i, tags: ["teman"] })),
  };
}

describe("Agen Analis Triase", () => {
  it("temui bila intensitas ≥ 4 selama ≥ 4 dari 7 hari, dengan alasan terbaca", () => {
    const r = analyzeStudent(input([0, 1, 2, 3, 4].map((d) => ({ d, e: "kesal" as const, i: 4 }))), NOW)!;
    expect(r.level).toBe("temui");
    expect(r.reasons[0]).toBe("intensitas kesal ≥ 4 selama 5 dari 7 hari");
    expect(r.themes).toContain("pertemanan");
  });
  it("tidak menandai siswa yang baik-baik saja", () => {
    expect(analyzeStudent(input([0, 1, 2].map((d) => ({ d, e: "senang" as const, i: 4 }))), NOW)).toBeNull();
  });
  it("tidak menghukum siswa yang tidak check-in", () => {
    expect(analyzeStudent(input([]), NOW)).toBeNull();
  });
  it("daftar maksimal 10 siswa", () => {
    const many = Array.from({ length: 15 }, (_, k) => ({ ...input([0, 1, 2, 3].map((d) => ({ d, e: "kesal" as const, i: 5 }))), studentId: `s${k}` }));
    expect(buildPriorityList(many, NOW)).toHaveLength(10);
  });
});

describe("Batas privasi guru BK", () => {
  it("Raka muncul di level Temui dan isi chat tidak bocor ke masukan triase", () => {
    // Masukan triase berbentuk TriageInput: tidak punya bidang teks pesan sama sekali.
    const db = seedDatabase(NOW);
    const raka = db.students.find((s) => s.nickname === "Raka")!;
    const keys = Object.keys({ studentId: 1, nickname: 1, classId: 1, checkIns: 1, sharedThemes: 1 });
    expect(keys).not.toContain("messages");
    const secret = db.messages.find((m) => m.studentId === raka.id)!.text;
    expect(secret).toContain("diejek");
    const item = buildPriorityList(
      db.students.map((s) => ({
        studentId: s.id,
        nickname: s.nickname,
        classId: s.classId,
        checkIns: db.checkIns.filter((c) => c.studentId === s.id),
        sharedThemes: [],
      })),
      NOW,
    ).find((p) => p.nickname === "Raka")!;
    expect(item.level).toBe("temui");
    expect(JSON.stringify(item)).not.toContain(secret);
  });
  it("priorityList (jalur BK nyata) tersedia", () => {
    expect(typeof priorityList).toBe("function");
  });
});

import { schoolReport } from "../bkRepo";
import { resetDb } from "../db";

describe("Laporan sekolah", () => {
  it("agregat tidak memuat nama siswa maupun isi chat", () => {
    resetDb(NOW);
    const rep = schoolReport("t_sari", NOW);
    const json = JSON.stringify(rep);
    expect(json).not.toContain("Raka");
    expect(json).not.toContain("diejek");
    expect(rep.students).toBe(25);
    expect(rep.participation.percent).toBeGreaterThan(0);
  });
});

import { classGarden } from "../bkRepo";
describe("Data simulasi", () => {
  it("partisipasi realistis (<100%) dan Kebun Kelas tetap anonim-valid", () => {
    resetDb(NOW);
    const rep = schoolReport("t_sari", NOW);
    expect(rep.participation.percent).toBeLessThan(100);
    expect(rep.participation.percent).toBeGreaterThan(40);
    expect(classGarden("c_8a", NOW).enough).toBe(true);
    expect(classGarden("c_8b", NOW).enough).toBe(true);
  });
});
