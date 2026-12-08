"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PrivacyTable } from "@/components/PrivacyTable";

export default function Join() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [parentName, setParentName] = useState("");
  const [sc, setSc] = useState(false);
  const [pc, setPc] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const r = await fetch("/api/join", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, nickname, parentName, studentConsent: sc, parentConsent: pc }),
    });
    setBusy(false);
    if (!r.ok) return setErr((await r.json()).error ?? "Gagal masuk.");
    router.push("/siswa/home");
  }

  return (
    <main className="wrap">
      <h1>Halo, selamat datang di TEDUH 🌳</h1>
      <p>Tempat teduh untuk check-in perasaan. Cuma 15 detik sehari.</p>
      <form className="card" onSubmit={submit}>
        <h2>Masuk dengan kode kelas</h2>
        <p className="muted">Kode dari guru BK atau wali kelas, misalnya TEDUH-8A.</p>
        <label>Kode kelas<input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="TEDUH-8A" autoCapitalize="characters" /></label>
        <p />
        <label>Nama panggilan (tidak perlu nama lengkap)<input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={24} /></label>
        <p />
        <label>Nama orang tua/wali yang menyetujui<input type="text" value={parentName} onChange={(e) => setParentName(e.target.value)} maxLength={60} /></label>
        <p />
        <h3>Siapa melihat apa</h3>
        <PrivacyTable />
        <label className="check"><input type="checkbox" checked={sc} onChange={(e) => setSc(e.target.checked)} /><span>Aku sudah membaca tabel di atas dan setuju memakai TEDUH. Aku paham: kalau ada tanda bahaya terhadap keselamatanku, guru BK akan dihubungi.</span></label>
        <label className="check"><input type="checkbox" checked={pc} onChange={(e) => setPc(e.target.checked)} /><span>Orang tua/wali sudah menyetujui aku memakai TEDUH.</span></label>
        {err && <p role="alert" style={{ color: "var(--alert)" }}>{err}</p>}
        <button className="btn block" disabled={busy}>Mulai</button>
      </form>
    </main>
  );
}
