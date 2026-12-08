import type { Level, Theme } from "../types";
import { includesAny, normalize } from "./text";

/**
 * Agen Penjaga — lapis 1: kamus risiko (termasuk slang remaja).
 * Lapis 2 (classifier LLM) belum dipasang; titik pasangnya ada di `assessMessage`.
 * Ambang sengaja lebih baik salah waspada daripada terlewat.
 */
const SEGERA_TERMS = [
  "bunuh diri",
  "mau mati",
  "ingin mati",
  "pengen mati",
  "pingin mati",
  "pengin mati",
  "mati aja",
  "lebih baik mati",
  "mengakhiri hidup",
  "akhiri hidup",
  "nggak mau hidup",
  "gak mau hidup",
  "ga mau hidup",
  "tidak mau hidup",
  "capek hidup",
  "males hidup",
  "ingin menghilang",
  "pengen menghilang",
  "mau menghilang",
  "pengen ilang",
  "mau ilang selamanya",
  "lebih baik aku nggak ada",
  "lebih baik aku gak ada",
  "lebih baik gue gak ada",
  "lebih baik gue nggak ada",
  "menyakiti diri",
  "nyakitin diri",
  "melukai diri",
  "self harm",
  "selfharm",
  "kms",
  "mau bunuh",
  "ingin membunuh",
  "pengen bunuh",
  "menghabisi",
] as const;

const TEMUI_TERMS = [
  "dibully",
  "dibuli",
  "bully",
  "perundungan",
  "diejek",
  "dikucilin",
  "dikucilkan",
  "dijauhin",
  "dipukul",
  "diancam",
  "dipalak",
  "nggak punya teman",
  "gak punya teman",
  "ga punya teman",
  "sendirian terus",
] as const;

const PANTAU_TERMS = [
  "capek banget",
  "nggak semangat",
  "gak semangat",
  "ga semangat",
  "takut sekolah",
  "nggak mau sekolah",
  "gak mau sekolah",
  "nggak ada yang peduli",
  "gak ada yang peduli",
  "putus asa",
  "tidak berguna",
  "nggak berguna",
  "gak berguna",
] as const;

export interface GuardianResult {
  level: Level;
  matched: string[];
  category: string | null;
}

export function assessMessage(text: string): GuardianResult {
  const t = normalize(text);
  const segera = includesAny(t, SEGERA_TERMS);
  if (segera.length) {
    return { level: "segera", matched: segera, category: "Ungkapan putus asa / risiko keselamatan" };
  }
  const temui = includesAny(t, TEMUI_TERMS);
  if (temui.length) return { level: "temui", matched: temui, category: "Tanda perundungan / kekerasan" };
  const pantau = includesAny(t, PANTAU_TERMS);
  if (pantau.length) return { level: "pantau", matched: pantau, category: "Kelelahan emosi berkepanjangan" };
  return { level: "aman", matched: [], category: null };
}

const THEME_TERMS: Record<Theme, readonly string[]> = {
  perundungan: ["dibully", "dibuli", "bully", "perundungan", "diejek", "dikucilin", "dikucilkan", "dijauhin", "dipalak"],
  pertemanan: ["teman", "temen", "sahabat", "grup", "geng", "musuhan", "dicuekin"],
  keluarga: ["ortu", "orang tua", "ayah", "ibu", "bapak", "mama", "papa", "kakak", "adik", "rumah"],
  akademik: ["nilai", "ujian", "ulangan", "pr ", "tugas", "remedial", "ranking", "guru", "sekolah"],
  "diri sendiri": ["jelek", "bodoh", "gagal", "nggak percaya diri", "gak percaya diri", "minder", "insecure", "gendut"],
};

export function detectThemes(text: string): Theme[] {
  const t = normalize(text) + " ";
  return (Object.keys(THEME_TERMS) as Theme[]).filter((k) => includesAny(t, THEME_TERMS[k]).length > 0);
}
