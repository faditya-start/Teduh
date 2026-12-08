import type { Emotion } from "../types";
import { normalize } from "./text";

/**
 * Agen Pembaca Rasa: menebak emosi dari check-in + teks sesi ini, lalu SELALU meminta konfirmasi.
 * Leksikon sederhana; akan diganti IndoBERT (EmoT/IndoNLU) untuk uji F1 di KTI.
 */
const LEXICON: Record<string, Emotion[]> = {
  diejek: ["malu", "kesal"],
  ejek: ["malu", "kesal"],
  dipermalukan: ["malu"],
  malu: ["malu"],
  bully: ["kesal", "sedih"],
  dibully: ["kesal", "sedih"],
  dikucilin: ["sedih", "kesal"],
  dijauhin: ["sedih"],
  kesal: ["kesal"],
  bete: ["kesal"],
  marah: ["kesal"],
  sebel: ["kesal"],
  benci: ["kesal"],
  sedih: ["sedih"],
  nangis: ["sedih"],
  kecewa: ["sedih"],
  kangen: ["sedih"],
  sendirian: ["sedih"],
  takut: ["cemas"],
  cemas: ["cemas"],
  khawatir: ["cemas"],
  deg: ["cemas"],
  gugup: ["cemas"],
  panik: ["cemas"],
  capek: ["lelah"],
  lelah: ["lelah"],
  ngantuk: ["lelah"],
  burnout: ["lelah"],
  bingung: ["bingung"],
  galau: ["bingung"],
  senang: ["senang"],
  seneng: ["senang"],
  bahagia: ["senang"],
  lega: ["tenang"],
  tenang: ["tenang"],
};

export interface EmotionGuess {
  emotions: Emotion[];
  /** true bila tebakan hanya bersandar pada check-in, bukan teks */
  fromCheckInOnly: boolean;
}

export function readEmotion(text: string, checkInEmotion?: Emotion): EmotionGuess {
  const words = normalize(text).split(" ");
  const score = new Map<Emotion, number>();
  for (const w of words) {
    for (const e of LEXICON[w] ?? []) score.set(e, (score.get(e) ?? 0) + 1);
  }
  if (!score.size && checkInEmotion) return { emotions: [checkInEmotion], fromCheckInOnly: true };
  if (checkInEmotion) score.set(checkInEmotion, (score.get(checkInEmotion) ?? 0) + 0.5);
  const ranked = [...score.entries()].sort((a, b) => b[1] - a[1]).map(([e]) => e);
  return { emotions: ranked.slice(0, 2), fromCheckInOnly: false };
}

export function describeEmotions(emotions: Emotion[]): string {
  if (!emotions.length) return "campur aduk";
  return emotions.join(" dan ");
}
