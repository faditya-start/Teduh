import type { Emotion, Theme } from "../types";
import { includesAny, normalize } from "./text";
import { describeEmotions } from "./emotionReader";

/**
 * Agen Pendengar: balasan empatik berbahasa remaja, mengarahkan ke orang tepercaya.
 * Berbasis templat agar aman dan dapat diaudit; antarmuka `reply` siap diganti LLM
 * dengan system prompt per agen tanpa mengubah pemanggilnya.
 */
const ROMANTIC = ["pacar", "sayang", "jadian", "cium", "i love you", "aku cinta", "suka sama kamu", "jadi pacarku"];

export function isRomanticRequest(text: string): boolean {
  return includesAny(normalize(text), ROMANTIC).length > 0;
}

const OPENERS: Record<Emotion, string> = {
  senang: "Wah, ikut senang dengernya.",
  tenang: "Enak ya kalau lagi tenang begitu.",
  bingung: "Wajar kok kalau lagi bingung, nggak semua hal harus langsung jelas.",
  lelah: "Kedengarannya kamu lagi capek banget.",
  cemas: "Rasa cemas itu nggak enak, dan kamu nggak harus menanggungnya sendirian.",
  sedih: "Makasih udah mau cerita. Rasa sedih itu valid.",
  kesal: "Wajar banget kalau kamu kesal sama hal itu.",
  malu: "Dipermalukan di depan orang lain itu berat. Perasaanmu masuk akal.",
};

const THEME_HINT: Partial<Record<Theme, string>> = {
  perundungan: "Diejek terus itu bukan salahmu.",
  pertemanan: "Urusan pertemanan bisa terasa berat banget.",
  keluarga: "Masalah di rumah tuh capek ya, apalagi nggak bisa ke mana-mana.",
  akademik: "Tekanan di sekolah memang bisa numpuk.",
  "diri sendiri": "Kamu lebih berharga dari penilaian yang kamu kasih ke diri sendiri sekarang.",
};

export function replyRomanticRefusal(): string {
  return "Aku di sini sebagai teman cerita dan bukan pacar, ya. Tapi kalau ada yang bikin hati kamu ramai, aku siap dengerin.";
}

export function reply(opts: {
  emotions: Emotion[];
  themes: Theme[];
  firstTurn: boolean;
}): string {
  const lead = OPENERS[opts.emotions[0] ?? "bingung"];
  const theme = opts.themes.map((t) => THEME_HINT[t]).find(Boolean);
  const parts = [lead];
  if (theme) parts.push(theme);
  parts.push(
    opts.firstTurn
      ? `Kedengarannya kamu ${describeEmotions(opts.emotions)}. Benar begitu? Kalau meleset, kamu bisa koreksi.`
      : "Mau cerita lebih banyak, atau coba latihan tenang 1 menit dulu?",
  );
  return parts.join(" ");
}

export function trustedPersonNudge(): string {
  return "Kalau beban ini terasa berat, kamu bisa ngobrol dengan orang yang kamu percaya, termasuk Bu/Pak BK. Tombolnya ada di bawah.";
}
