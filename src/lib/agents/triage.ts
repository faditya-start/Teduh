import { MAX_PRIORITY_LIST } from "../config";
import { dayKey, daysAgo } from "../time";
import { EMOTIONS, type CheckIn, type Emotion, type Level, type Theme, type CheckInTag } from "../types";

/**
 * Agen Analis Triase.
 * Batas privasi: fungsi ini HANYA menerima label emosi, intensitas, tag, dan tema.
 * Ia tidak punya jalur ke isi chat; tipe masukan di bawah tidak memuat teks pesan.
 */
export interface TriageInput {
  studentId: string;
  nickname: string;
  classId: string;
  checkIns: Pick<CheckIn, "at" | "emotion" | "intensity" | "tags">[];
  /** Tema dari cerita yang DIBAGIKAN siswa saja */
  sharedThemes: Theme[];
}

export interface PriorityItem {
  studentId: string;
  nickname: string;
  classId: string;
  level: Exclude<Level, "segera">;
  reasons: string[];
  themes: Theme[];
  /** rerata intensitas negatif: minggu lalu vs minggu ini */
  trend: { previousWeek: number | null; thisWeek: number | null };
  score: number;
}

const TAG_THEME: Record<CheckInTag, Theme> = {
  sekolah: "akademik",
  teman: "pertemanan",
  rumah: "keluarga",
  "diri sendiri": "diri sendiri",
};

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

/** Intensitas efektif: emosi negatif dihitung penuh, emosi positif dihitung 0. */
const negIntensity = (c: { emotion: Emotion; intensity: number }) => (EMOTIONS[c.emotion].negative ? c.intensity : 0);

export function analyzeStudent(input: TriageInput, now: Date): PriorityItem | null {
  const thisWeekKeys = new Set(Array.from({ length: 7 }, (_, i) => dayKey(daysAgo(now, i))));
  const prevWeekKeys = new Set(Array.from({ length: 7 }, (_, i) => dayKey(daysAgo(now, i + 7))));

  const thisWeek = input.checkIns.filter((c) => thisWeekKeys.has(dayKey(c.at)));
  const prevWeek = input.checkIns.filter((c) => prevWeekKeys.has(dayKey(c.at)));

  // Per hari: ambil intensitas negatif tertinggi.
  const perDay = new Map<string, { emotion: Emotion; intensity: number }>();
  for (const c of thisWeek) {
    const k = dayKey(c.at);
    const cur = perDay.get(k);
    if (!cur || negIntensity(c) > negIntensity(cur)) perDay.set(k, { emotion: c.emotion, intensity: c.intensity });
  }
  const highDays = [...perDay.values()].filter((d) => negIntensity(d) >= 4);

  const emotionCount = new Map<Emotion, number>();
  for (const d of highDays) emotionCount.set(d.emotion, (emotionCount.get(d.emotion) ?? 0) + 1);
  const dominant = [...emotionCount.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];

  const thisAvg = avg(thisWeek.filter((c) => EMOTIONS[c.emotion].negative).map((c) => c.intensity));
  const prevAvg = avg(prevWeek.filter((c) => EMOTIONS[c.emotion].negative).map((c) => c.intensity));
  const delta = thisAvg !== null && prevAvg !== null ? thisAvg - prevAvg : 0;

  const tagThemes = new Set<Theme>();
  for (const c of thisWeek) {
    if (EMOTIONS[c.emotion].negative && c.intensity >= 3) for (const t of c.tags) tagThemes.add(TAG_THEME[t]);
  }
  const themes = [...new Set<Theme>([...input.sharedThemes, ...tagThemes])];

  const reasons: string[] = [];
  let level: PriorityItem["level"] | null = null;

  if (highDays.length >= 4) {
    level = "temui";
    reasons.push(`intensitas ${dominant} ≥ 4 selama ${highDays.length} dari 7 hari`);
  } else if (highDays.length >= 2) {
    level = "pantau";
    reasons.push(`intensitas ${dominant} ≥ 4 selama ${highDays.length} dari 7 hari`);
  }

  if (thisAvg !== null && prevAvg !== null && delta >= 1 && thisAvg >= 3.5) {
    level = "temui";
    reasons.push(`pola memburuk: rerata intensitas negatif naik dari ${prevAvg.toFixed(1)} ke ${thisAvg.toFixed(1)} dalam 2 minggu`);
  } else if (!level && thisAvg !== null && thisAvg >= 3.5 && thisWeek.length >= 3) {
    level = "pantau";
    reasons.push(`rerata intensitas negatif minggu ini ${thisAvg.toFixed(1)} dari 5`);
  }

  if (themes.includes("perundungan") && level) {
    if (level === "pantau") level = "temui";
    reasons.push("tema perundungan muncul pada cerita yang dibagikan");
  }

  if (!level) return null;
  if (themes.length) reasons.push(`tema umum: ${themes.join(", ")}`);

  const weight = level === "temui" ? 200 : 100;
  return {
    studentId: input.studentId,
    nickname: input.nickname,
    classId: input.classId,
    level,
    reasons,
    themes,
    trend: { previousWeek: prevAvg, thisWeek: thisAvg },
    score: weight + highDays.length * 10 + Math.max(0, delta) * 5,
  };
}

/** Daftar Prioritas mingguan: maksimal 10 siswa, urut dari yang paling mendesak. */
export function buildPriorityList(inputs: TriageInput[], now: Date): PriorityItem[] {
  return inputs
    .map((i) => analyzeStudent(i, now))
    .filter((x): x is PriorityItem => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_PRIORITY_LIST);
}
