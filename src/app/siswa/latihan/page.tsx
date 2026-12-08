"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { StudentShell, useMe } from "@/components/StudentShell";
import { Tree } from "@/components/Tree";
import { PRACTICES, type PracticeKind } from "@/lib/agents/calmCoach";

const KINDS = Object.keys(PRACTICES) as PracticeKind[];

function Napas({ onDone }: { onDone: () => void }) {
  // 6 siklus × 12 detik = 72 detik: tarik 4s, tahan 2s, buang 6s.
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (t >= 72) onDone(); }, [t, onDone]);
  const p = t % 12;
  const phase = p < 4 ? "Tarik napas" : p < 6 ? "Tahan" : "Buang pelan";
  const scale = p < 4 ? 1.5 : p < 6 ? 1.5 : 1;
  return (
    <div style={{ textAlign: "center" }}>
      <div className="breath" style={{ transform: `scale(${scale})`, transitionDuration: p < 4 ? "4s" : p < 6 ? "0s" : "6s" }} aria-live="polite">{phase}</div>
      <p className="muted">{Math.max(0, 72 - t)} detik lagi</p>
      <button className="btn ghost" onClick={onDone}>Selesai lebih awal</button>
    </div>
  );
}

const GROUND = ["Sebutkan 5 hal yang kamu LIHAT", "Sebutkan 4 hal yang bisa kamu SENTUH", "Sebutkan 3 hal yang kamu DENGAR", "Sebutkan 2 hal yang kamu CIUM", "Sebutkan 1 hal yang kamu RASAKAN di mulut"];
function Grounding({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [v, setV] = useState("");
  return (
    <div className="card">
      <h2>{GROUND[i]}</h2>
      <textarea rows={2} value={v} onChange={(e) => setV(e.target.value)} placeholder="Ketik pelan-pelan, atau sebut dalam hati." />
      <p />
      <button className="btn block" onClick={() => { setV(""); i === 4 ? onDone() : setI(i + 1); }}>{i === 4 ? "Selesai" : "Lanjut"}</button>
      <p className="muted">{i + 1} dari 5</p>
    </div>
  );
}

function TulisUlang({ onDone }: { onDone: () => void }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  return (
    <div className="card">
      <label>Pikiran apa yang lagi menekanmu?<textarea rows={2} value={a} onChange={(e) => setA(e.target.value)} placeholder="mis. &quot;Semua orang benci aku&quot;" /></label>
      <p />
      <label>Kalau sahabatmu mikir begitu, kamu bakal bilang apa?<textarea rows={2} value={b} onChange={(e) => setB(e.target.value)} placeholder="mis. &quot;Nggak semua orang. Ada yang peduli sama kamu.&quot;" /></label>
      <p />
      <button className="btn block" disabled={!a.trim() || !b.trim()} onClick={onDone}>Selesai</button>
      <p className="muted">Tulisan ini tidak disimpan.</p>
    </div>
  );
}

function Inner() {
  const q = useSearchParams();
  const initial = (KINDS.includes(q.get("kind") as PracticeKind) ? q.get("kind") : null) as PracticeKind | null;
  const [kind, setKind] = useState<PracticeKind | null>(initial);
  const [before] = useState(Number(q.get("before")) || 3);
  const [finished, setFinished] = useState(false);
  const [after, setAfter] = useState(3);
  const [stage, setStage] = useState<number | null>(null);
  const { me, reload } = useMe();

  async function submit() {
    const r = await fetch("/api/practice", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, before, after }) });
    setStage((await r.json()).treeStage);
    reload();
  }

  return (
    <StudentShell>
      <h1>Latihan tenang 🫧</h1>
      {stage !== null ? (
        <section className="card" aria-live="polite">
          <h2>Pohon Rasamu tumbuh 🌱</h2>
          <Tree stage={stage} />
          <p>{after < before ? "Bagus, perasaanmu sedikit lebih ringan." : "Nggak apa-apa kalau belum berubah. Kamu sudah mau mencoba, dan itu sudah cukup."}</p>
          <p className="muted">Kalau masih terasa berat, kamu bisa cerita atau ngobrol dengan {me?.teacher ?? "guru BK"}.</p>
        </section>
      ) : !kind ? (
        <div className="card">
          {KINDS.map((k) => (
            <button key={k} className="btn ghost block" style={{ marginBottom: ".6rem", textAlign: "left" }} onClick={() => setKind(k)}>
              {PRACTICES[k].title} — {PRACTICES[k].blurb}
            </button>
          ))}
        </div>
      ) : !finished ? (
        <>
          <h2>{PRACTICES[kind].title}</h2>
          {kind === "napas" && <Napas onDone={() => setFinished(true)} />}
          {kind === "grounding" && <Grounding onDone={() => setFinished(true)} />}
          {kind === "tulis-ulang" && <TulisUlang onDone={() => setFinished(true)} />}
        </>
      ) : (
        <section className="card">
          <h2>Sekarang, seberapa kuat perasaannya? ({after} dari 5)</h2>
          <div className="scale">{[1, 2, 3, 4, 5].map((n) => <button key={n} className={after === n ? "on" : ""} aria-pressed={after === n} onClick={() => setAfter(n)}>{n}</button>)}</div>
          <p />
          <button className="btn block" onClick={submit}>Simpan</button>
        </section>
      )}
    </StudentShell>
  );
}

export default function Latihan() {
  return <Suspense><Inner /></Suspense>;
}
