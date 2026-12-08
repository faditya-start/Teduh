"use client";
import { StudentShell } from "@/components/StudentShell";
import { PrivacyTable } from "@/components/PrivacyTable";

export default function Privasi() {
  return (
    <StudentShell>
      <h1>Privasimu 🔒</h1>
      <div className="card">
        <PrivacyTable />
      </div>
      <div className="card">
        <p>Guru BK melihat <strong>level dan alasannya</strong> (misalnya &ldquo;kesal tinggi 5 dari 7 hari&rdquo;), bukan isi ceritamu. Isi ceritamu hanya terbaca guru BK kalau kamu sendiri memilih &ldquo;boleh dibaca guru BK&rdquo;, dan kamu bisa menariknya kembali.</p>
        <p>Satu pengecualian: kalau ada tanda bahaya terhadap keselamatanmu, guru BK akan langsung diberi tahu supaya bisa menemanimu.</p>
        <p className="muted">Datamu tidak dijual, tidak dipakai untuk iklan, dan dihapus saat kamu lulus (kecuali kamu minta diekspor).</p>
      </div>
    </StudentShell>
  );
}
