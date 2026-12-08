"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { beep, enableSound } from "@/components/BkAlerts";
import { EMOTIONS, type Emotion } from "@/lib/types";

interface Dash {
  teacher: string;
  hasSimulated: boolean;
  studentCount: number;
  priority: { studentId: string; nickname: string; classId: string; level: "pantau" | "temui"; reasons: string[]; themes: string[]; trend: { previousWeek: number | null; thisWeek: number | null } }[];
  alerts: { id: string; nickname: string; studentId: string; at: string; category: string; triggerText: string; status: string }[];
  requests: { id: string; nickname: string; studentId: string; at: string; reason: string | null; slots: string[]; status: string; chosenSlot?: string }[];
  gardens: ({ classId: string; name: string; code: string } & ({ enough: false; participants: number; min: number } | { enough: true; participants: number; counts: Record<Emotion, number>; weather: string }))[];
}

const PROTOKOL = [
  "Temui siswa hari ini, secara langsung dan pribadi.",
  "Jangan biarkan siswa sendirian bila ada risiko keselamatan.",
  "Hubungi orang tua/wali sesuai protokol sekolah.",
  "Rujuk ke layanan profesional/krisis bila perlu.",
  "Catat tindak lanjut setelah sesi.",
];

const fmt = (iso: string) => new Date(iso).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" });

export default function Bk() {
  const [dash, setDash] = useState<Dash | null>(null);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const [sound, setSound] = useState(false);
  const seen = useRef<Set<string> | null>(null);

  const load = useCallback(async () => {
    const r = await fetch("/api/bk/dashboard", { cache: "no-store" });
    if (r.status === 401) return setAuthed(false);
    const j: Dash = await r.json();
    const fresh = j.alerts.filter((a) => a.status === "baru").map((a) => a.id);
    if (seen.current && fresh.some((id) => !seen.current!.has(id))) beep();
    seen.current = new Set(fresh);
    setAuthed(true);
    setDash(j);
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 3000);
    return () => clearInterval(id);
  }, [load]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/bk/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pin }) });
    if (!r.ok) return setErr("PIN salah.");
    setErr("");
    load();
  }
  const post = (url: string, body?: unknown) => fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}) }).then(load);

  if (authed === null) return <main className="wide"><p>Memuat…</p></main>;
  if (!authed || !dash) {
    return (
      <main className="wrap">
        <h1>Dasbor Guru BK</h1>
        <form className="card" onSubmit={login}>
          <label>PIN guru BK<input type="password" value={pin} onChange={(e) => setPin(e.target.value)} autoComplete="off" /></label>
          <p className="muted">Mode demo. PIN diatur lewat variabel lingkungan TEDUH_BK_PIN (lihat README).</p>
          {err && <p role="alert" style={{ color: "var(--alert)" }}>{err}</p>}
          <button className="btn block">Masuk</button>
        </form>
      </main>
    );
  }

  const open = dash.alerts.filter((a) => a.status === "baru");
  return (
    <main className="wide">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Halo, {dash.teacher}</h1>
        <div className="row">
          {dash.hasSimulated && <span className="pill sim">Data simulasi</span>}
          {!sound && <button className="btn ghost" onClick={() => { enableSound(); setSound(true); }}>🔔 Aktifkan bunyi peringatan</button>}
          <Link className="btn ghost" href="/bk/laporan">Laporan sekolah</Link>
          <button className="btn ghost" onClick={async () => { await fetch("/api/bk/logout", { method: "POST" }); setAuthed(false); }}>Keluar</button>
        </div>
      </div>
      <p className="muted">{dash.studentCount} siswa terdaftar. Kamu melihat level dan alasannya, bukan isi curhat siswa.</p>

      {open.map((a) => (
        <div key={a.id} className="alertbar" role="alert">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>🚨 Peringatan Segera — {a.nickname} · {fmt(a.at)}</strong>
            <button className="btn" style={{ background: "#fff", color: "var(--alert)" }} onClick={() => post(`/api/bk/alert/${a.id}`)}>Sudah ditangani</button>
          </div>
          <p style={{ margin: ".5rem 0" }}>{a.category}. Pesan pemicu (satu-satunya pengecualian privasi, demi keselamatan jiwa): <em>&ldquo;{a.triggerText}&rdquo;</em></p>
          <strong>Langkah protokol:</strong>
          <ol style={{ margin: ".25rem 0 0" }}>{PROTOKOL.map((p) => <li key={p}>{p}</li>)}</ol>
          <p style={{ margin: ".5rem 0 0" }}><Link href={`/bk/siswa/${a.studentId}`}>Buka detail siswa</Link></p>
        </div>
      ))}

      <div className="cols">
        <section>
          <div className="card">
            <h2>Daftar Prioritas minggu ini <span className="muted">(maks. 10)</span></h2>
            {dash.priority.length === 0 && <p>Tidak ada siswa yang perlu ditandai minggu ini 🌤️</p>}
            {dash.priority.map((p) => (
              <div key={p.studentId} className="card" style={{ marginBottom: ".6rem" }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <strong>{p.nickname}</strong>
                  <span className={`pill ${p.level}`}>{p.level === "temui" ? "Temui" : "Pantau"}</span>
                </div>
                <ul style={{ margin: ".4rem 0", paddingLeft: "1.1rem" }}>{p.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                <div className="row">
                  <span className="muted">🔒 Isi chat tidak ditampilkan</span>
                  <Link href={`/bk/siswa/${p.studentId}`}>Lihat detail</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <aside>
          <div className="card">
            <h2>Permintaan konseling</h2>
            {dash.requests.length === 0 && <p className="muted">Belum ada permintaan.</p>}
            {dash.requests.map((r) => (
              <div key={r.id} style={{ borderBottom: "1px solid var(--line)", paddingBottom: ".6rem", marginBottom: ".6rem" }}>
                <strong>{r.nickname}</strong> <span className="muted">· {fmt(r.at)}</span>
                <p style={{ margin: ".2rem 0" }}>{r.reason ?? <em className="muted">Tanpa menyebut alasan</em>}</p>
                {r.status === "baru" ? (
                  <div className="row">{r.slots.map((s) => <button key={s} className="chip" onClick={() => post(`/api/bk/request/${r.id}`, { slot: s })}>{s}</button>)}</div>
                ) : <span className="pill pantau">Dijadwalkan: {r.chosenSlot}</span>}
              </div>
            ))}
          </div>
          {dash.gardens.map((g) => (
            <div key={g.classId} className="card">
              <h2>Kebun Kelas — {g.name}</h2>
              {g.enough ? (
                <>
                  <p>Cuaca kelas minggu ini: <strong>{g.weather}</strong> ({g.participants} siswa check-in)</p>
                  <div className="row">{(Object.keys(g.counts) as Emotion[]).filter((e) => g.counts[e] > 0).map((e) => <span key={e} className="chip">{EMOTIONS[e].emoji} {g.counts[e]}</span>)}</div>
                  <p className="muted">Agregat anonim untuk wali kelas.</p>
                </>
              ) : <p className="muted">Belum cukup data: butuh minimal {g.min} siswa check-in agar anonim ({g.participants} saat ini). Kode kelas: {g.code}</p>}
            </div>
          ))}
          {dash.hasSimulated && <button className="btn ghost block" onClick={() => { if (confirm("Isi ulang data simulasi? Semua data saat ini (termasuk siswa yang baru bergabung) akan diganti.")) post("/api/dev/reset"); }}>Isi ulang data simulasi</button>}
        </aside>
      </div>
    </main>
  );
}
