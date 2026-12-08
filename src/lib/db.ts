import fs from "node:fs";
import path from "node:path";
import { seedDatabase } from "./seed";
import type { Database } from "./types";

/**
 * Penyimpanan lokal berbasis berkas JSON untuk MVP/demo.
 * Skema produksi (Postgres + Row Level Security) ada di supabase/migrations.
 * Akses data oleh guru BK HANYA lewat src/lib/bkRepo.ts, yang tidak pernah mengembalikan isi chat
 * kecuali untuk cerita yang dibagikan siswa.
 */
const FILE = path.join(process.cwd(), ".data", "db.json");

const g = globalThis as unknown as { __teduhDb?: Database };

function load(): Database {
  if (g.__teduhDb) return g.__teduhDb;
  try {
    g.__teduhDb = JSON.parse(fs.readFileSync(FILE, "utf8")) as Database;
  } catch {
    g.__teduhDb = seedDatabase(new Date());
    persist();
  }
  return g.__teduhDb!;
}

function persist() {
  if (!g.__teduhDb) return;
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(g.__teduhDb));
}

export function db(): Database {
  return load();
}

export function save() {
  persist();
}

export function resetDb(now = new Date()) {
  g.__teduhDb = seedDatabase(now);
  persist();
}

export function uid(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
}

export function audit(actor: string, action: string, target?: string) {
  load().auditLog.push({ at: new Date().toISOString(), actor, action, target });
}
