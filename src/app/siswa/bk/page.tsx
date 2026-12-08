"use client";
import { useEffect, useState } from "react";
import { StudentShell, useMe } from "@/components/StudentShell";

export default function MintaBk() {
  const { me } = useMe();
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);
  const [list, setList] = useState<{ id: string; status: string; chosenSlot?: string }[]>([]);
  const load = () => fetch("/api/counsel").then((r) => r.json()).then((j) => setList(j.requests ?? []));
  useEffect(() => { load(); }, []);

  async function send(withReason: boolean) {
    await fetch("/api/counsel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ reason: withReason ? reason : null }) });
    setSent(true);
    load();
  }

  return (
    <StudentShell>
      <h1>Ngobrol dengan {me?.teacher ?? "guru BK"} 🤝</h1>
      <p>Datang ke ruang BK bukan berarti kamu bermasalah. Kamu yang memilih mau cerita apa.</p>
      {!sent ? (
        <section className="card">
          <label>Mau kasih tahu alasannya? <span className="muted">(boleh dikosongkan)</span>
            <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} />
          </label>
          <p />
          <button className="btn block" onClick={() => send(true)} disabled={!reason.trim()}>Kirim dengan alasan</button>
          <p />
          <button className="btn ghost block" onClick={() => send(false)}>Minta jadwal tanpa menyebut alasan</button>
        </section>
      ) : (
        <section className="card" aria-live="polite"><h2>Permintaanmu terkirim 💚</h2><p>Guru BK akan memilih jadwal, dan kamu bisa lihat statusnya di bawah.</p></section>
      )}
      {list.length > 0 && (
        <section className="card">
          <h2>Permintaanmu</h2>
          {list.map((r) => <p key={r.id}>{r.status === "dijadwalkan" ? `Dijadwalkan: ${r.chosenSlot}` : "Menunggu jadwal dari guru BK"}</p>)}
        </section>
      )}
    </StudentShell>
  );
}
