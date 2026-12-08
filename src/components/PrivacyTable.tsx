/** Tabel "siapa melihat apa" — ditampilkan ke siswa sejak awal (PRD v2, Privasi Berlapis). */
export function PrivacyTable() {
  const rows = [
    ["Check-in harian", "Ya", "Hanya level prioritas & tren", "Agregat kelas, anonim", "Tidak"],
    ["Isi cerita/chat", "Ya", "Hanya jika kamu memilih berbagi", "Tidak", "Tidak"],
    ["Tema umum (mis. pertemanan)", "Ya", "Ya", "Tidak", "Tidak"],
    ["Peringatan darurat", "Ya (kamu diberi tahu)", "Ya, instan", "Tidak", "Ya, sesuai protokol sekolah"],
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="table">
        <thead>
          <tr>
            <th>Data</th><th>Kamu</th><th>Guru BK</th><th>Wali kelas</th><th>Orang tua</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
