# TEDUH

Jembatan antara siswa SMP–SMA dan guru BK berbasis multi-agent. *Tidak semua terik terlihat.*

Siswa check-in emosi 15 detik, bercerita, dan berlatih tenang. Guru BK menerima **Daftar Prioritas** (maks. 10 siswa, dengan alasan yang bisa dijelaskan) dan **Peringatan Segera**, tanpa membaca isi curhat kecuali siswa memilih berbagi.

Dokumen produk: [PRD v2](docs/prd.md) · [PRD video](docs/prd-video.md).

## Menjalankan

```powershell
npm install
npm run dev        # http://localhost:3000
npm test           # uji agen, triase, dan batas privasi
npm run build
```

- **Siswa:** buka `/siswa`, masuk dengan kode kelas `TEDUH-8A` (atau `TEDUH-8B`) dan setujui persetujuan.
- **Guru BK:** buka `/bk`, PIN demo `teduh-demo` (ubah lewat env `TEDUH_BK_PIN`).
- Data awal adalah **data simulasi** (25 siswa fiktif, 2 kelas) dan diberi label jelas. Guru BK bisa mengisi ulang lewat tombol di dasbor.
- Skenario demo 3 menit: HP siswa di `/siswa`, laptop guru di `/bk`. Kirim pesan uji berisiko dari siswa, lalu lihat Peringatan Segera muncul di dasbor (aktifkan bunyi dulu).

## Arsitektur

| Agen | Berkas | Data yang dibaca |
|---|---|---|
| Penjaga | `src/lib/agents/guardian.ts` | pesan terbaru; berjalan **sebelum** agen lain |
| Pembaca Rasa | `emotionReader.ts` | check-in + pesan sesi ini; selalu minta konfirmasi |
| Pendengar | `listener.ts` | ringkasan sesi; menolak peran romantis |
| Pelatih Tenang | `calmCoach.ts` | label emosi + riwayat latihan |
| Analis Triase | `triage.ts` | label, intensitas, tag, tema (tipe masukannya tidak memuat teks chat) |

Batas privasi guru BK ada di `src/lib/bkRepo.ts` (satu-satunya pintu data guru) dan, untuk produksi, pada kebijakan RLS di `supabase/migrations/0001_init.sql`.

## Status dan batasan yang jujur

- **Penyimpanan MVP** berupa berkas JSON lokal (`.data/`, tidak di-commit). Skema Supabase + RLS sudah ditulis tetapi **belum dihubungkan**; ini langkah berikutnya.
- **Agen berbasis aturan/leksikon**, bukan LLM atau IndoBERT. Antarmuka tiap agen dibuat agar bisa diganti tanpa mengubah pemanggil. Deteksi Penjaga baru lapis 1 (kamus); classifier LLM lapis 2 belum ada.
- **Template Segera** (`SEGERA_TEMPLATE`) dan **nomor layanan krisis** (`src/lib/config.ts`) **belum ditinjau psikolog/konselor dan belum diverifikasi**. Wajib dilakukan sebelum demo ke sekolah atau rilis.
- Autentikasi guru BK memakai PIN demo; produksi harus memakai Supabase Auth dan peran.
- Peringatan Segera menampilkan pesan pemicu ke guru BK sebagai satu-satunya pengecualian privasi (keselamatan jiwa), sesuai PRD. Tinjau keputusan ini bersama psikolog.
- Notifikasi dasbor memakai polling 3 detik dan bunyi di browser; belum ada push notification/WhatsApp.
- Laporan sekolah (`/bk/laporan`) baru memuat metrik yang bisa dihitung dari data MVP; ketepatan Daftar Prioritas, recall Penjaga, waktu guru BK, dan survei rasa aman butuh pengukuran terpisah.
- Service worker hanya menampilkan halaman offline dan menyimpan aset statis; check-in belum bisa dibuat saat offline.
- Belum ada: check-in suara (S9).

## Konvensi commit

[Conventional Commits](https://www.conventionalcommits.org/): `feat`, `fix`, `docs`, `test`, `chore`, `refactor`, dengan cakupan opsional (mis. `feat(agents): ...`).
