"use client";
import Link from "next/link";
import { useState } from "react";
import { StudentShell, useMe } from "@/components/StudentShell";
import { Tree } from "@/components/Tree";
import { CHECKIN_TAGS, EMOTIONS, type CheckInTag, type Emotion } from "@/lib/types";

export default function Home() {
  const { me, reload } = useMe();
  const [emotion, setEmotion] = useState<Emotion | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [tags, setTags] = useState<CheckInTag[]>([]);
  const [done, setDone] = useState<null | { practice: string }>(null);

  async function save() {
    if (!emotion) return;
    const r = await fetch("/api/checkin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ emotion, intensity, tags }) });
    const j = await r.json();
    setDone({ practice: j.suggestedPractice });
    reload();
  }

  return (
    <StudentShell>
      <h1>Hai{me ? `, ${me.nickname}` : ""} 👋</h1>
      {me && <p className="muted">{me.className}</p>}
      {!done ? (
        <section className="card" aria-labelledby="ci">
          <h2 id="ci">Lagi merasa apa hari ini?</h2>
          <div className="grid4" role="radiogroup" aria-label="Emosi">
            {(Object.keys(EMOTIONS) as Emotion[]).map((e) => (
              <button key={e} role="radio" aria-checked={emotion === e} className={`emo ${emotion === e ? "on" : ""}`} onClick={() => setEmotion(e)}>
                <span aria-hidden>{EMOTIONS[e].emoji}</span>
                <small>{EMOTIONS[e].label}</small>
              </button>
            ))}
          </div>
          <h3 style={{ marginTop: "1rem" }}>Seberapa kuat? ({intensity} dari 5)</h3>
          <div className="row" role="radiogroup" aria-label="Intensitas">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} role="radio" aria-checked={intensity === n} className={`chip ${intensity === n ? "on" : ""}`} onClick={() => setIntensity(n)}>{n}</button>
            ))}
          </div>
          <h3 style={{ marginTop: "1rem" }}>Soal apa? <span className="muted">(boleh dilewati)</span></h3>
          <div className="row">
            {CHECKIN_TAGS.map((t) => (
              <button key={t} aria-pressed={tags.includes(t)} className={`chip ${tags.includes(t) ? "on" : ""}`} onClick={() => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))}>{t}</button>
            ))}
          </div>
          <p />
          <button className="btn block" disabled={!emotion} onClick={save}>Simpan check-in</button>
        </section>
      ) : (
        <section className="card" aria-live="polite">
          <h2>Makasih sudah check-in 💚</h2>
          <p>Mau coba latihan tenang 1 menit? Nggak wajib kok.</p>
          <div className="row">
            <Link className="btn" href={`/siswa/latihan?kind=${done.practice}&before=${intensity}`}>Coba latihan</Link>
            <Link className="btn ghost" href="/siswa/cerita">Mau cerita</Link>
            <button className="btn ghost" onClick={() => setDone(null)}>Nanti saja</button>
          </div>
        </section>
      )}
      <section className="card">
        <h2>Pohon Rasa</h2>
        <Tree stage={me?.treeStage ?? 0} />
        <p className="muted">Pohonmu tumbuh setiap kali kamu berlatih tenang. Tidak pernah layu, tidak ada streak yang hilang.</p>
      </section>
      <Link className="btn sky block" href="/siswa/bk">Mau ngobrol dengan Bu/Pak BK</Link>
    </StudentShell>
  );
}
