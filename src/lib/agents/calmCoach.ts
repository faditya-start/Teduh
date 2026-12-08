import type { Emotion, PracticeLog } from "../types";

export type PracticeKind = PracticeLog["kind"];

/** Agen Pelatih Tenang: pilih latihan sesuai emosi & intensitas. */
export function pickPractice(emotion: Emotion, intensity: number): PracticeKind {
  if (emotion === "cemas" || emotion === "kesal" || intensity >= 4) return "napas";
  if (emotion === "sedih" || emotion === "lelah") return "grounding";
  return "tulis-ulang";
}

/** Pohon Rasa tumbuh dari latihan; tanpa streak yang hilang, tanpa hukuman. Tahap 0..6. */
export function treeStage(practiceCount: number): number {
  return Math.min(6, Math.floor(practiceCount / 2) + (practiceCount > 0 ? 1 : 0));
}

export const PRACTICES: Record<PracticeKind, { title: string; blurb: string }> = {
  napas: { title: "Napas pelan", blurb: "Ikuti lingkaran: tarik napas, tahan, buang pelan." },
  grounding: { title: "Grounding 5-4-3-2-1", blurb: "Kenali sekitarmu lewat lima indra." },
  "tulis-ulang": { title: "Tulis ulang pikiran", blurb: "Ubah pikiran yang menekan jadi lebih adil untukmu." },
};
