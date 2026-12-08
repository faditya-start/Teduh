"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { StudentShell } from "@/components/StudentShell";
import { EMOTIONS, type Emotion } from "@/lib/types";

interface Msg { role: "me" | "ai"; text: string }
interface Emergency { services: { name: string; contact: string }[]; outsideHours: boolean; message: string }

export default function Cerita() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "ai", text: "Hai, aku Teduh. Mau cerita apa hari ini? Kamu yang pegang kendali, dan aku di sini buat dengerin." }]);
  const [text, setText] = useState("");
  const [sid, setSid] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [guess, setGuess] = useState<Emotion[]>([]);
  const [confirmed, setConfirmed] = useState<Emotion | null>(null);
  const [shared, setShared] = useState(false);
  const [nudge, setNudge] = useState<string | undefined>();
  const [emergency, setEmergency] = useState<Emergency | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    setText("");
    setMsgs((m) => [...m, { role: "me", text: t }]);
    setBusy(true);
    const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: t, sessionId: sid }) });
    setBusy(false);
    if (!r.ok) return setMsgs((m) => [...m, { role: "ai", text: "Ups, ada gangguan. Coba lagi ya." }]);
    const j = await r.json();
    setSid(j.sessionId);
    setMsgs((m) => [...m, { role: "ai", text: j.reply }]);
    if (j.emergency) return setEmergency(j.emergency);
    if (j.askConfirm) { setGuess(j.emotionGuess); setConfirmed(null); }
    setNudge(j.nudge);
  }

  async function confirm(e: Emotion) {
    setConfirmed(e);
    if (sid) await fetch("/api/chat/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sessionId: sid, emotion: e }) });
    setMsgs((m) => [...m, { role: "ai", text: `Oke, ${EMOTIONS[e].label}. Makasih sudah meluruskan. 💚` }]);
  }

  async function toggleShare(v: boolean) {
    if (!sid) return;
    setShared(v);
    await fetch("/api/chat/share", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sessionId: sid, shared: v }) });
  }

  return (
    <StudentShell>
      {emergency && (
        <div className="emergency" role="alertdialog" aria-modal="true" aria-labelledby="emg">
          <h1 id="emg">Kamu tidak sendirian 💛</h1>
          <p>{emergency.message}</p>
          {emergency.services.map((s) => <div className="svc" key={s.name}>{s.name}: {s.contact}</div>)}
          {emergency.outsideHours && <p>Sekarang di luar jam sekolah, jadi guru BK mungkin belum bisa membalas. Layanan di atas bisa dihubungi kapan saja, dan kamu bisa membangunkan orang dewasa di rumah.</p>}
          <button className="btn block" style={{ background: "#fff", color: "var(--alert)" }} onClick={() => setEmergency(null)}>Aku sudah membaca ini</button>
        </div>
      )}
      <h1>Ruang cerita 💬</h1>
      <div aria-live="polite">
        {msgs.map((m, i) => <div key={i} className={`bubble ${m.role === "me" ? "me" : "ai"}`}>{m.text}</div>)}
        <div ref={end} />
      </div>
      {guess.length > 0 && !confirmed && (
        <div className="card" aria-label="Konfirmasi emosi">
          <p><strong>Benar begitu?</strong> Kamu bisa koreksi:</p>
          <div className="row">
            {guess.map((e) => <button key={e} className="chip" onClick={() => confirm(e)}>{EMOTIONS[e].emoji} {EMOTIONS[e].label} ✓</button>)}
            {(Object.keys(EMOTIONS) as Emotion[]).filter((e) => !guess.includes(e)).map((e) => <button key={e} className="chip" onClick={() => confirm(e)}>{EMOTIONS[e].emoji}</button>)}
          </div>
        </div>
      )}
      {nudge && <div className="card"><p>{nudge}</p><Link className="btn sky" href="/siswa/bk">Mau ngobrol dengan Bu/Pak BK</Link></div>}
      {sid && (
        <div className="card">
          <h3>Siapa boleh baca cerita ini?</h3>
          <div className="row">
            <button className={`chip ${!shared ? "on" : ""}`} aria-pressed={!shared} onClick={() => toggleShare(false)}>🔒 Simpan sendiri</button>
            <button className={`chip ${shared ? "on" : ""}`} aria-pressed={shared} onClick={() => toggleShare(true)}>Boleh dibaca guru BK</button>
          </div>
        </div>
      )}
      <form onSubmit={send} className="row" style={{ alignItems: "stretch" }}>
        <label className="sr" htmlFor="msg">Tulis ceritamu</label>
        <textarea id="msg" rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Tulis di sini…" maxLength={1000} style={{ flex: 1 }} />
        <button className="btn" disabled={busy || !text.trim()}>Kirim</button>
      </form>
      <p className="muted">Teduh adalah AI yang mengantarmu ke orang yang bisa membantu. Teduh bukan manusia.</p>
    </StudentShell>
  );
}
