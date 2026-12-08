const WIB_MS = 7 * 3600 * 1000;

/** Kunci hari (YYYY-MM-DD) dalam zona WIB. */
export function dayKey(iso: string | number | Date): string {
  const t = new Date(iso).getTime();
  return new Date(t + WIB_MS).toISOString().slice(0, 10);
}

export function daysAgo(now: Date, n: number): Date {
  return new Date(now.getTime() - n * 86400000);
}

/** Di luar jam sekolah: sebelum 06.00, sesudah 16.00 WIB, atau hari Minggu. */
export function isOutsideSchoolHours(now: Date): boolean {
  const w = new Date(now.getTime() + WIB_MS);
  const h = w.getUTCHours();
  return h < 6 || h >= 16 || w.getUTCDay() === 0;
}
