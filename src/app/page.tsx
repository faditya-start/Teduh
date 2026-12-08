import Link from "next/link";
import { HeroArt } from "@/components/Hero";
import { LogoMark } from "@/components/Logo";
import { PrivacyTable } from "@/components/PrivacyTable";

const STEPS = [
  { t: "Siswa check-in", d: "Pilih emosi dan seberapa kuat, 15 detik sehari. Bercerita dan berlatih tenang kalau mau." },
  { t: "AI menyaring", d: "Penjaga memeriksa tiap pesan. Analis Triase hanya melihat label emosi, bukan isi chat." },
  { t: "Guru BK menemui", d: "Daftar pendek tiap Senin, lengkap dengan alasannya. Keputusan tetap di tangan guru." },
];

export default function Landing() {
  return (
    <main className="wide">
      <header className="row between" style={{ padding: ".5rem 0 1.5rem" }}>
        <span className="brand"><LogoMark size={32} /> TEDUH</span>
        <Link className="btn ghost small" href="/bk">Masuk guru BK</Link>
      </header>

      <section style={{ display: "grid", gap: "2rem", alignItems: "center", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", marginBottom: "3rem" }}>
        <div>
          <h1 style={{ fontSize: "clamp(2.4rem, 7vw, 3.8rem)", lineHeight: 1.02, marginBottom: "1rem" }}>Tidak semua terik terlihat.</h1>
          <p style={{ fontSize: "1.15rem", color: "var(--muted)", marginBottom: "1.5rem" }}>
            Satu guru BK memegang ratusan siswa. TEDUH membantunya tahu siapa yang perlu ditemui lebih dulu, tanpa membaca isi curhat siswa.
          </p>
          <div className="row">
            <Link className="btn" href="/siswa">Mulai sebagai siswa</Link>
            <Link className="btn ghost" href="/bk">Buka dasbor guru BK</Link>
          </div>
          <p className="muted" style={{ marginTop: "1rem" }}>Data di versi demo ini adalah data simulasi.</p>
        </div>
        <HeroArt />
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem" }}>Cara kerjanya</h2>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {STEPS.map((s, i) => (
            <li key={s.t} className="card" style={{ marginBottom: 0 }}>
              <span aria-hidden style={{ display: "inline-grid", placeItems: "center", width: 30, height: 30, borderRadius: 999, background: "var(--leaf)", color: "#fff", fontWeight: 800, marginBottom: ".6rem" }}>{i + 1}</span>
              <h3>{s.t}</h3>
              <p className="muted" style={{ margin: 0 }}>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel">
        <h2 style={{ fontSize: "1.5rem" }}>Siapa melihat apa</h2>
        <p className="muted">Aturan ini dijelaskan ke siswa sejak awal. Satu-satunya pengecualian isi cerita adalah keselamatan jiwa.</p>
        <PrivacyTable />
      </section>
    </main>
  );
}
