/** Normalisasi teks remaja: huruf kecil, buang tanda baca, rapikan huruf berulang ("matiii" -> "mati"). */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/(\p{L})\1{2,}/gu, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function includesAny(text: string, terms: readonly string[]): string[] {
  return terms.filter((t) => text.includes(t));
}
