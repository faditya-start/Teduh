"use client";
import Link from "next/link";
import { useState } from "react";
import { StudentShell, useMe } from "@/components/StudentShell";
import { Tree } from "@/components/Tree";
import { CHECKIN_TAGS, EMOTIONS, type CheckInTag, type Emotion } from "@/lib/types";

const FORECAST: Record<Emotion, string> = {
  senang: "Cerah hari ini",
  tenang: "Sejuk dan tenang",
  bingung: "Berkabut tipis",
  lelah: "Berawan dan berat",
  cemas: "Angin kencang di kepala",
  sedih: "Gerimis",
  kesal: "Terik dan panas",
  malu: "Senja yang canggung",
};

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
      <h1>Hai{me ? `, ${me.nickname}` : ""}</h1>
      {me && <p className="muted" style={{ marginTop: "-.25rem" }}>{me.className}</p>}
      {!done ? (
        <section className={`weather ${emotion ? `wx-${emotion}` : ""}`} aria-labelledby="ci">
          <h2 id="ci" className="forecast">{emotion ? FORECAST[emotion] : "Lagi merasa apa hari ini?"}</h2>
          <div className="emo-grid" role="radiogroup" aria-label="Emosi">
            {(Object.keys(EMOTIONS) as Emotion[]).map((e) => (
              <button key={e} role="radio" aria-checked={emotion === e} className={`emo ${emotion === e ? "on" : ""}`} onClick={() => setEmotion(e)}>
                <span className="face" aria-hidden>{EMOTIONS[e].emoji}</span>
                <small>{EMOTIONS[e].label}</small>
              </button>
            ))}
          </div>
          <h3 style={{ margin: "1.1rem 0 .5rem" }}>Seberapa kuat?</h3>
          <div className="scale" role="radiogroup" aria-label="Intensitas, 1 pelan sampai 5 sangat kuat">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} role="radio" aria-checked={intensity === n} className={intensity === n ? "on" : ""} onClick={() => setIntensity(n)}>{n}</button>
            ))}
          </div>
          <h3 style={{ margin: "1.1rem 0 .5rem" }}>Soal apa? <span className="muted" style={{ fontWeight: 400 }}>(boleh dilewati)</span></h3>
          <div className="row">
            {CHECKIN_TAGS.map((t) => (
              <button key={t} aria-pressed={tags.includes(t)} className={`chip ${tags.includes(t) ? "on" : ""}`} onClick={() => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))}>{t}</button>
            ))}
          </div>
          <button className="btn block" style={{ marginTop: "1.25rem" }} disabled={!emotion} onClick={save}>Simpan check-in</button>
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
      <section className="card" style={{ textAlign: "center" }}>
        <h2>Pohon Rasa</h2>
        <Tree stage={me?.treeStage ?? 0} />
        <p className="muted">Pohonmu tumbuh setiap kali kamu berlatih tenang. Tidak pernah layu, tidak ada streak yang hilang.</p>
      </section>
      <Link className="btn sky block" href="/siswa/bk">Mau ngobrol dengan Bu/Pak BK</Link>
    </StudentShell>
  );
}
