import Link from "next/link";
import { PrivacyTable } from "@/components/PrivacyTable";

export default function Landing() {
  return (
    <main className="wide">
      <h1>TEDUH</h1>
      <p style={{ fontSize: "1.2rem" }}><strong>Tidak semua terik terlihat.</strong> TEDUH membantu guru BK mengenali lebih dini siapa yang perlu ditemui, tanpa membaca isi curhat siswa.</p>
      <div className="row" style={{ marginBottom: "1.5rem" }}>
        <Link className="btn" href="/siswa">Saya siswa</Link>
        <Link className="btn ghost" href="/bk">Saya guru BK</Link>
      </div>
      <div className="card">
        <h2>Siapa melihat apa</h2>
        <PrivacyTable />
        <p className="muted">Satu-satunya pengecualian isi cerita: keselamatan jiwa. Siswa diberi tahu sejak awal.</p>
      </div>
    </main>
  );
}
