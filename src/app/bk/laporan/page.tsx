"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Report = {
  generatedAt: string; simulated: boolean; students: number;
  participation: { activeStudents: number; percent: number; target: number };
  reachedBk: { requests: number; scheduled: number; flaggedThisWeek: number; followUps: number };
  alerts: { total: number; handled: number };
  practiceEffect: { sessions: number; improvedPercent: number | null; target: number };
};

export default function Laporan() {
  const [r, setR] = useState<Report | null>(null);
  const [denied, setDenied] = useState(false);
  useEffect(() => {
    fetch("/api/bk/report").then(async (x) => (x.ok ? setR(await x.json()) : setDenied(true)));
  }, []);
  if (denied) return <main className="wide"><p>Silakan <Link href="/bk">masuk sebagai guru BK</Link> dulu.</p></main>;
  if (!r) return <main className="wide"><p>Memuat…</p></main>;
  const ok = (v: number | null, t: number) => (v !== null && v >= t ? "✓ mencapai target" : "belum mencapai target");
  return (
    <main className="wide">
      <Link href="/bk">← Kembali</Link>
      <div className="row" style={{ justifyContent: "space-between", marginTop: ".5rem" }}>
        <h1>Laporan sekolah</h1>
        {r.simulated && <span className="pill sim">Data simulasi</span>}
      </div>
      <p className="muted">Agregat tanpa nama siswa, untuk kepala sekolah/yayasan. Dibuat {new Date(r.generatedAt).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}. Target mengikuti usulan pilot satu semester di PRD.</p>
      <table className="table card">
        <thead><tr><th>Metrik</th><th>Hasil</th><th>Target pilot</th></tr></thead>
        <tbody>
          <tr><th scope="row">Partisipasi check-in (≥ 3 hari/minggu)</th><td>{r.participation.activeStudents} dari {r.students} siswa ({r.participation.percent}%)</td><td>≥ {r.participation.target}% — {ok(r.participation.percent, r.participation.target)}</td></tr>
          <tr><th scope="row">Siswa sampai ke guru BK</th><td>{r.reachedBk.requests} permintaan ({r.reachedBk.scheduled} dijadwalkan), {r.reachedBk.flaggedThisWeek} siswa di Daftar Prioritas, {r.reachedBk.followUps} catatan tindak lanjut</td><td>Naik ≥ 2× dari semester sebelumnya (butuh data pembanding)</td></tr>
          <tr><th scope="row">Peringatan Segera</th><td>{r.alerts.total} ({r.alerts.handled} ditangani)</td><td>Semua ditangani</td></tr>
          <tr><th scope="row">Efek latihan (intensitas turun ≥ 1 poin)</th><td>{r.practiceEffect.improvedPercent === null ? "Belum ada sesi" : `${r.practiceEffect.improvedPercent}% dari ${r.practiceEffect.sessions} sesi`}</td><td>≥ {r.practiceEffect.target}% — {ok(r.practiceEffect.improvedPercent, r.practiceEffect.target)}</td></tr>
        </tbody>
      </table>
      <p className="muted">Metrik yang belum terukur di MVP: ketepatan Daftar Prioritas (penilaian guru BK), recall Agen Penjaga (butuh set uji psikolog), waktu persiapan guru BK, dan survei rasa aman siswa.</p>
      <button className="btn ghost" onClick={() => window.print()}>Cetak / simpan PDF</button>
    </main>
  );
}
