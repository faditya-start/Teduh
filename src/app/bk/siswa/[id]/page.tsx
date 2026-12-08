"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { EMOTIONS, type Emotion } from "@/lib/types";

interface Detail {
  student: { id: string; nickname: string; simulated: boolean };
  item: { level: string; reasons: string[]; themes: string[] } | null;
  checkIns: { at: string; emotion: Emotion; intensity: number; tags: string[] }[];
  sharedStories: { id: string; at: string; themes: string[]; messages: string[] }[];
  lockedStories: number;
  followUps: { id: string; at: string; note: string; outcome: string }[];
  summary: string[];
}

export default function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [d, setD] = useState<Detail | null>(null);
  const [note, setNote] = useState("");
  const [outcome, setOutcome] = useState<"selesai" | "lanjut" | "rujuk">("lanjut");
  const [err, setErr] = useState("");
  const load = () => fetch(`/api/bk/student/${id}`).then(async (r) => { if (r.ok) setD(await r.json()); else setErr("Tidak bisa membuka siswa ini."); });
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/bk/followup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ studentId: id, note, outcome }) });
    if (r.ok) { setNote(""); load(); }
  }

  if (err) return <main className="wide"><p role="alert">{err}</p><Link href="/bk">← Kembali</Link></main>;
  if (!d) return <main className="wide"><p>Memuat…</p></main>;

  return (
    <main className="wide">
      <Link href="/bk">← Kembali ke daftar</Link>
      <div className="row" style={{ justifyContent: "space-between", marginTop: ".5rem" }}>
        <h1>{d.student.nickname}</h1>
        <div className="row">
          {d.student.simulated && <span className="pill sim">Data simulasi</span>}
          {d.item && <span className={`pill ${d.item.level}`}>{d.item.level === "temui" ? "Temui" : "Pantau"}</span>}
        </div>
      </div>

      <div className="cols">
        <section>
          <div className="panel" style={{ marginBottom: "1rem" }}>
            <h2>Ringkasan sebelum sesi</h2>
            <ol>{d.summary.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
          <div className="card">
            <h2>Check-in 14 hari</h2>
            <div className="bars" role="img" aria-label="Intensitas check-in 14 hari terakhir">
              {d.checkIns.map((c, i) => (
                <div key={i} className={EMOTIONS[c.emotion].negative ? "neg" : ""} style={{ height: `${c.intensity * 20}%` }} title={`${new Date(c.at).toLocaleDateString("id-ID")}: ${c.emotion} ${c.intensity}/5`} />
              ))}
            </div>
            <p className="muted">Oranye = emosi tidak nyaman, biru = emosi lain. Tinggi batang = intensitas.</p>
          </div>
          <div className="card">
            <h2>Cerita</h2>
            {d.lockedStories > 0 && <p>{d.lockedStories} cerita disimpan sendiri oleh siswa. Isinya tidak dapat dibaca.</p>}
            {d.sharedStories.length === 0 && d.lockedStories === 0 && <p className="muted">Belum ada cerita.</p>}
            {d.sharedStories.map((s) => (
              <blockquote key={s.id} style={{ borderLeft: "4px solid var(--leaf)", margin: ".5rem 0", paddingLeft: ".8rem" }}>
                <p className="muted">Dibagikan siswa · tema: {s.themes.join(", ") || "-"}</p>
                {s.messages.map((m, i) => <p key={i}>{m}</p>)}
              </blockquote>
            ))}
          </div>
        </section>
        <aside>
          <div className="card">
            <h2>Catatan tindak lanjut</h2>
            <form onSubmit={save}>
              <label className="field">Hasil sesi<textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} /></label>
              <p />
              <div className="row" role="radiogroup" aria-label="Hasil">
                {(["selesai", "lanjut", "rujuk"] as const).map((o) => <button type="button" key={o} role="radio" aria-checked={outcome === o} className={`chip ${outcome === o ? "on" : ""}`} onClick={() => setOutcome(o)}>{o}</button>)}
              </div>
              <p />
              <button className="btn block" disabled={!note.trim()}>Simpan catatan</button>
            </form>
            {d.followUps.map((f) => <p key={f.id} className="muted" style={{ borderTop: "1px solid var(--line)", paddingTop: ".5rem" }}>{new Date(f.at).toLocaleDateString("id-ID")} · {f.outcome}: {f.note}</p>)}
          </div>
        </aside>
      </div>
    </main>
  );
}
