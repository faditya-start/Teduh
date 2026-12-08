/**
 * Nomor layanan krisis WAJIB diverifikasi ulang sebelum demo/rilis (PRD v2, bagian Protokol Krisis).
 * Ubah di sini saja; UI membaca dari file ini.
 */
export const CRISIS_SERVICES = [
  { name: "Darurat nasional", contact: "112" },
  { name: "Layanan kesehatan jiwa Kemenkes (SEJIWA)", contact: "119 lalu tekan 8" },
] as const;

export const CRISIS_NUMBERS_VERIFIED = false;

export const MIN_GARDEN_SIZE = 10;
export const MAX_PRIORITY_LIST = 10;
