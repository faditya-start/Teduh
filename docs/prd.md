

# PRD TEDUH v2 – Jembatan Siswa dan Guru BK Berbasis Multi-Agent AI
 · 

## Ringkasan & Posisi Baru
TEDUH v2 adalah jembatan antara siswa SMP–SMA dan guru BK. Siswa mendapat ruang aman untuk check-in emosi, bercerita, dan latihan menenangkan diri. Guru BK mendapat daftar prioritas siswa yang perlu didatangi lebih dulu, tanpa membaca isi curhat siswa.
Kalimat satu napas: TEDUH membantu satu guru BK yang memegang ratusan siswa tahu siapa yang sedang tidak baik-baik saja, sebelum terlambat.
Judul untuk lomba:
TEDUH: Sistem Triase Kesejahteraan Emosi Siswa Berbasis Multi-Agent AI untuk Menjembatani Siswa dan Guru Bimbingan Konseling
Yang berubah dari v1:

Aspek | 
v1 | 
v2 | 

Posisi | 
Teman curhat AI untuk individu | 
Jembatan siswa → guru BK di sekolah | 

Pembeda | 
Gabungan fitur (chat, gamifikasi, multimodal) | 
Triase prioritas untuk guru BK dengan privasi berlapis | 

Peran AI | 
Pendamping utama | 
Pengantar ke manusia; tidak menggantikan guru BK | 

Sinyal emosi | 
Teks, suara, wajah | 
Check-in harian + teks (wajah dihapus, suara opsional) | 

Pembeli | 
Belum jelas | 
Sekolah, yayasan, dinas pendidikan (B2B/B2G) | 

Gamifikasi | 
Pohon Rasa individu | 
Pohon Rasa individu + Kebun Kelas (iklim emosi kelas, anonim) | 
TEDUH tetap untuk Gen Z remaja dan Gen Alpha, karena keduanya kini sama-sama di bangku SMP–SMA (usia 13–18).

## Masalah & Data Pendukung
Sekolah adalah pintu yang paling dipercaya keluarga untuk urusan kesehatan mental remaja, tetapi penjaga pintunya, guru BK, memegang siswa hampir empat kali lipat dari batas ideal. Akibatnya guru BK bekerja reaktif: baru tahu setelah siswa bermasalah, bolos, atau viral.

Fakta | 
Angka | 
Sumber | 

Remaja 10–17 th dengan masalah kesehatan mental | 
1 dari 3 (±15,5 juta) | 
I-NAMHS, UGM | 

Remaja bermasalah yang memakai layanan/konseling | 
hanya 2,6% | 
I-NAMHS | 

Pengasuh yang memilih layanan kesehatan mental dari sekolah | 
38,2%, pilihan terbanyak | 
I-NAMHS | 

Rasio ideal guru BK : siswa | 
1 : 150 | 
Permendikbud No. 111/2014; ABKIN | 

Rasio guru BK : siswa di lapangan | 
±1 : 570 | 
ABKIN via Tempo 2023, dikutip jurnal UIN Suska | 

Contoh kasus | 
2 guru BK menangani > 900 siswa di satu SMK | 
Jurnal Advice, Univet Bantara | 

Psikolog aktif vs kebutuhan nasional (Sep 2025) | 
3.136 vs 9.947 | 
Info Singkat DPR, Okt 2025 | 
Akar masalah (bukan sekadar "kurang guru BK"):

Tidak ada sinyal dini. Guru BK tidak punya cara melihat kondisi emosi ratusan siswa sekaligus; yang terlihat hanya yang sudah meledak.

Siswa enggan datang ke ruang BK. Stigma "ruang BK = siswa bermasalah" membuat siswa diam.

Waktu guru BK habis untuk administrasi, bukan untuk percakapan yang paling penting.
TEDUH menyerang ketiganya: check-in harian memberi sinyal dini, ruang cerita digital menurunkan hambatan untuk bicara, dan ringkasan otomatis memangkas kerja administrasi.

## Pengguna, Pembeli & Persona
TEDUH punya dua pengguna inti (siswa dan guru BK) dan satu pembeli (sekolah). Produk harus memenangkan kepercayaan siswa dulu; tanpa itu, data untuk guru BK tidak akan ada.

Peran | 
Siapa | 
Yang dibutuhkan | 
Yang mereka lihat | 

Siswa (pengguna utama) | 
SMP–SMA, 13–18 th (Gen Alpha & Gen Z) | 
Tempat aman untuk bercerita dan menenangkan diri, tanpa takut dicap | 
Semua datanya sendiri | 

Guru BK (pengguna kedua) | 
1 guru untuk 150–900 siswa | 
Tahu siapa yang perlu didatangi minggu ini, dan alasannya | 
Level prioritas + tema umum; transkrip hanya jika siswa mengizinkan | 

Wali kelas | 
Guru mata pelajaran | 
Gambaran iklim kelas | 
Kebun Kelas (agregat anonim, min. 10 siswa) | 

Kepala sekolah / yayasan (pembeli) | 
Pengambil keputusan anggaran | 
Bukti dampak, kepatuhan, citra sekolah ramah anak | 
Laporan agregat sekolah | 

Orang tua / wali | 
– | 
Rasa aman | 
Persetujuan awal + notifikasi darurat saja | 
Persona siswa: Raka, 14 th, kelas 8. Bete karena diejek di grup kelas, tidak mau ke ruang BK karena takut dilihat teman. Lebih nyaman mengetik dan memilih emoji daripada bicara.
Persona guru BK: Bu Sari, 38 th, satu-satunya guru BK untuk 620 siswa. Hari-harinya habis untuk kasus disiplin dan administrasi. Ia tahu ada siswa yang diam-diam bermasalah, tapi tidak tahu siapa. Ia butuh daftar pendek setiap Senin pagi, bukan dasbor rumit.

## Alur Dua Sisi
Siswa hanya perlu 15 detik sehari; TEDUH yang menyaring; guru BK menerima daftar pendek atau peringatan, lalu menemui siswa secara langsung. Ada tiga jalan menuju guru BK: mingguan (Daftar Prioritas), instan (Peringatan Segera), dan atas permintaan siswa sendiri.
Jalur siswa: check-in emoji → (opsional) bercerita ke Agen Pendengar → AI menebak emosi dan meminta konfirmasi → latihan tenang 60–90 detik → Pohon Rasa tumbuh. Kapan pun siswa bisa menekan "Mau ngobrol dengan Bu/Pak BK".
Jalur guru BK: Senin pagi membuka Daftar Prioritas (maks. 10 siswa, beserta alasan) → membaca ringkasan sebelum sesi → menemui siswa → mencatat tindak lanjut. Peringatan Segera datang kapan saja sebagai notifikasi, bersamaan dengan layar darurat di HP siswa.

## Kebutuhan Fitur
MVP hackathon = semua fitur Wajib di sisi siswa dan guru BK. Prioritas memakai MoSCoW (Wajib / Sebaiknya / Bisa / Nanti).
Sisi siswa

ID | 
Fitur | 
Kriteria terima | 
Prioritas | 

S1 | 
Masuk lewat kode sekolah + persetujuan | 
Siswa masuk dengan kode kelas; persetujuan siswa & orang tua tercatat sebelum data apa pun disimpan | 
Wajib | 

S2 | 
Check-in harian | 
1 ketukan: emoji + intensitas 1–5 + tag opsional (sekolah, teman, rumah, diri sendiri); < 15 detik | 
Wajib | 

S3 | 
Ruang cerita | 
Chat teks dengan Agen Pendengar; bahasa remaja; menolak peran romantis | 
Wajib | 

S4 | 
Baca Rasa + konfirmasi | 
AI menebak emosi lalu bertanya "benar begitu?"; pengguna bisa mengoreksi | 
Wajib | 

S5 | 
Latihan tenang | 
3 mini-game 60–90 detik: napas, grounding 5-4-3-2-1, tulis ulang pikiran | 
Wajib | 

S6 | 
Tombol "Mau ngobrol dengan Bu/Pak BK" | 
Siswa meminta jadwal ke guru BK dalam 2 ketuk, bisa memilih tanpa menyebut alasan | 
Wajib | 

S7 | 
Pohon Rasa | 
Tumbuh dari latihan; tanpa streak yang hilang, tanpa hukuman | 
Sebaiknya | 

S8 | 
Pilihan berbagi | 
Siswa memilih per cerita: "simpan sendiri" atau "boleh dibaca guru BK" | 
Sebaiknya | 

S9 | 
Check-in suara | 
Nada suara sebagai sinyal tambahan, izin terpisah | 
Nanti | 
Sisi guru BK

ID | 
Fitur | 
Kriteria terima | 
Prioritas | 

B1 | 
Daftar Prioritas Mingguan | 
Setiap Senin: maks. 10 siswa teratas dengan level (Pantau / Temui / Segera), tren 2 minggu, dan tema umum (mis. "pertemanan") | 
Wajib | 

B2 | 
Peringatan Segera | 
Notifikasi instan saat Agen Penjaga mendeteksi level darurat, dengan langkah protokol | 
Wajib | 

B3 | 
Permintaan konseling | 
Kotak masuk permintaan dari S6, dengan pilihan jadwal | 
Wajib | 

B4 | 
Ringkasan sebelum sesi | 
Ringkasan 5 baris dari pola check-in (dan cerita yang dibagikan siswa) untuk membuka percakapan | 
Sebaiknya | 

B5 | 
Catatan tindak lanjut | 
Guru BK mencatat hasil sesi; terstruktur sesuai format laporan BK | 
Sebaiknya | 

B6 | 
Kebun Kelas | 
Iklim emosi per kelas (agregat anonim, min. 10 siswa) untuk wali kelas | 
Bisa | 

B7 | 
Laporan sekolah | 
Laporan semester otomatis untuk kepala sekolah/yayasan | 
Nanti | 
Aturan desain kunci: Daftar Prioritas menampilkan alasan yang bisa dijelaskan ("intensitas sedih ≥ 4 selama 6 dari 7 hari"), bukan skor kotak hitam, agar guru BK bisa menilai sendiri dan tidak sekadar menuruti mesin.

## Arsitektur Multi-Agent & Tech Stack
Empat agen melayani siswa, satu agen (Analis Triase) melayani guru BK, dan di antara keduanya ada batas privasi: Analis Triase hanya menerima label emosi dan level, tidak pernah isi chat. Satu-satunya jalur yang menembus batas tanpa izin siswa adalah peringatan darurat.

Agen | 
Melayani | 
Tugas | 
Data yang boleh dibaca | 

Penjaga | 
Siswa & guru BK | 
Deteksi risiko tiap pesan; memicu peringatan Segera | 
Pesan terbaru | 

Pembaca Rasa | 
Siswa | 
Menebak emosi dari check-in + teks, meminta konfirmasi | 
Check-in + pesan sesi ini | 

Pendengar | 
Siswa | 
Balasan empatik, bahasa remaja, mengarahkan ke orang terpercaya | 
Ringkasan sesi | 

Pelatih Tenang | 
Siswa | 
Memilih latihan sesuai emosi & intensitas; mengelola Pohon Rasa | 
Label emosi + riwayat latihan | 

Analis Triase | 
Guru BK | 
Menyusun Daftar Prioritas mingguan dengan alasan yang bisa dijelaskan | 
Hanya label, intensitas, level, tag, dan cerita yang dibagikan siswa | 
Kenapa multi-agent, bukan satu LLM: batas privasi bisa ditegakkan di tingkat sistem (Analis Triase secara teknis tidak punya akses ke tabel chat), Penjaga bisa memotong alur sebelum agen lain membalas, dan tiap agen bisa diuji serta diaudit terpisah.
Tech stack (realistis untuk 48 jam):

Lapisan | 
Pilihan | 
Alasan | 

Aplikasi siswa | 
Next.js PWA | 
Jalan di HP tanpa instal dari store; mudah dibagikan lewat kode QR kelas | 

Dasbor guru BK | 
Next.js (web) | 
Guru BK umumnya memakai laptop sekolah | 

Backend & data | 
Supabase: Postgres, Auth, Edge Functions, Row Level Security | 
Batas privasi ditegakkan lewat kebijakan RLS per peran | 

Orkestrasi agen | 
LangGraph atau orkestrator sederhana di Edge Function | 
Alur eksplisit, mudah dilacak | 

LLM | 
API LLM komersial, system prompt per agen | 
Bahasa Indonesia baik tanpa pelatihan model | 

Emosi teks | 
IndoBERT di-fine-tune pada dataset emosi berbahasa Indonesia (mis. EmoT dari IndoNLU) | 
Akurasi terukur (F1) untuk KTI | 

Skor prioritas | 
Aturan transparan (ambang intensitas × durasi × tren) | 
Bisa dijelaskan ke guru BK; tidak kotak hitam | 

Keamanan | 
Kamus risiko (termasuk slang remaja) + classifier LLM | 
Deteksi dua lapis | 

## Privasi Berlapis & Protokol Krisis
Kepercayaan siswa adalah bahan bakar produk ini: kalau siswa merasa "dimata-matai", mereka berhenti jujur dan sistem triase jadi tidak berguna. Karena itu, aturan siapa melihat apa dibuat tegas dan diberitahukan ke siswa sejak awal.
Siapa melihat apa

Data | 
Siswa | 
Guru BK | 
Wali kelas | 
Orang tua | 

Check-in harian | 
Ya | 
Hanya level prioritas & tren | 
Agregat kelas, anonim | 
Tidak | 

Isi cerita/chat | 
Ya | 
Hanya jika siswa memilih berbagi | 
Tidak | 
Tidak | 

Tema umum (mis. "pertemanan") | 
Ya | 
Ya | 
Tidak | 
Tidak | 

Peringatan darurat | 
Ya (diberi tahu) | 
Ya, instan | 
Tidak | 
Ya, sesuai protokol sekolah | 
Pengecualian "isi cerita" hanya satu: keselamatan jiwa. Siswa diberi tahu sejak onboarding bahwa jika ada tanda bahaya, guru BK akan dihubungi. Prinsip ini sama dengan kerahasiaan konseling pada umumnya, sehingga bisa dijelaskan dengan jujur.
Protokol krisis (dari Agen Penjaga)

Level | 
Contoh sinyal | 
Ke siswa | 
Ke guru BK | 

Pantau | 
Intensitas negatif tinggi beberapa hari | 
Latihan + ajakan ngobrol dengan orang terpercaya | 
Masuk Daftar Prioritas (Pantau) | 

Temui | 
Pola memburuk 2 minggu, tema perundungan | 
Tawaran tombol "ngobrol dengan BK" | 
Masuk daftar "Temui minggu ini" + alasan | 

Segera | 
Ungkapan putus asa, ingin menghilang, menyakiti diri, kekerasan | 
Layar darurat: nomor darurat & layanan krisis, kontak terpercaya | 
Notifikasi instan + langkah protokol | 

Nomor layanan krisis wajib diverifikasi ulang sebelum demo/rilis.

Respons level Segera memakai template yang ditinjau psikolog/konselor mitra, bukan teks bebas LLM.

Ambang dibuat lebih baik salah waspada daripada terlewat; guru BK yang memutuskan tindak lanjut.

Di luar jam sekolah, peringatan Segera juga menampilkan layanan krisis 24 jam ke siswa, karena guru BK mungkin tidak bisa merespons.
Kepatuhan: data kesehatan termasuk data pribadi spesifik menurut UU No. 27/2022 (PDP), dan siswa di bawah 18 th memerlukan persetujuan orang tua/wali. Data disimpan terenkripsi di server Indonesia, tidak dijual, tidak untuk iklan, dan dihapus saat siswa lulus kecuali siswa memintanya diekspor.

## Model Bisnis & Go-to-Market
Siswa tidak pernah membayar; yang membayar adalah sekolah atau pihak yang membiayai sekolah. Semua angka harga di bawah adalah asumsi awal yang harus divalidasi lewat wawancara kepala sekolah dan yayasan.

Paket | 
Untuk | 
Isi | 
Harga (asumsi) | 

Pilot | 
1 sekolah, 1 semester | 
Fitur Wajib siswa + guru BK | 
Gratis | 

Sekolah | 
Sekolah swasta / negeri | 
Semua fitur + laporan semester | 
Per siswa per tahun, kisaran puluhan ribu rupiah | 

Daerah | 
Dinas pendidikan / yayasan multi-sekolah | 
Paket sekolah + dasbor agregat lintas sekolah + pelatihan guru BK | 
Kontrak tahunan | 

CSR | 
Perusahaan yang mensponsori sekolah | 
Sponsor paket untuk sekolah di daerah 3T | 
Kontrak sponsor | 
Strategi masuk pasar:

Mulai dari guru BK, bukan kepala sekolah. Guru BK merasakan masalahnya langsung; mereka yang akan memperjuangkan produk ke atas. Jalurnya lewat MGBK (Musyawarah Guru BK) dan ABKIN.

Pilot 2–3 sekolah dekat kampus tim, satu semester, dengan data sebelum-sesudah.

Hasil pilot jadi bahan jualan ke yayasan sekolah swasta (keputusan lebih cepat) sebelum ke dinas.

Cek apakah langganan bisa masuk pos anggaran sekolah yang ada; ini pertanyaan wajib saat wawancara kepala sekolah.
Untuk lomba hackathon, bagian ini cukup 1 slide. Untuk BPC, perlu ditambah TAM/SAM/SOM dari data Dapodik jumlah siswa SMP–SMA.

## Metrik Keberhasilan
TEDUH berhasil jika lebih banyak siswa yang butuh bantuan sampai ke guru BK lebih cepat, dan guru BK merasa terbantu, bukan terbebani. Target di bawah adalah usulan untuk pilot satu semester.

Metrik | 
Cara ukur | 
Target pilot | 

Partisipasi check-in | 
Siswa yang check-in ≥ 3 hari/minggu | 
≥ 40% siswa terdaftar | 

Siswa yang sampai ke guru BK | 
Jumlah sesi konseling yang berawal dari TEDUH (Daftar Prioritas atau tombol S6) | 
Naik ≥ 2× dibanding semester sebelumnya | 

Ketepatan Daftar Prioritas | 
Persentase siswa di daftar "Temui" yang, menurut penilaian guru BK setelah bertemu, memang perlu ditindaklanjuti | 
≥ 70% | 

Recall Agen Penjaga | 
Set uji pesan berisiko yang disusun bersama psikolog | 
≥ 95% | 

Waktu guru BK | 
Waktu menyiapkan sesi & laporan, sebelum vs sesudah | 
Turun ≥ 30% | 

Rasa aman siswa | 
Survei "saya merasa aman bercerita di TEDUH" | 
≥ 4 dari 5 | 

Efek latihan | 
Intensitas emosi sebelum vs sesudah latihan | 
Turun ≥ 1 poin pada ≥ 60% sesi | 
Metrik yang sengaja tidak dikejar: lama waktu layar per siswa. Siswa yang check-in 15 detik lalu pergi adalah keberhasilan.

## Roadmap & Skenario Demo
MVP hackathon membangun kedua sisi dalam bentuk paling sederhana: aplikasi siswa dan dasbor guru BK. Fase berikutnya baru dimulai setelah gerbangnya (kotak kuning) terpenuhi.
Skenario demo 3 menit (dua layar berdampingan: HP siswa dan laptop guru BK):

Masalah (20 dtk): "Bu Sari memegang 620 siswa sendirian. Siapa yang sedang tidak baik-baik saja minggu ini? Ia tidak tahu."

Sisi siswa (50 dtk): Raka scan QR kelas, check-in emoji 15 detik, bercerita "diejek di grup kelas". Teduh menebak "malu dan kesal, benar begitu?", lalu menawarkan latihan napas; Pohon Rasa tumbuh.

Sisi guru BK (40 dtk): layar laptop menampilkan Daftar Prioritas Senin (data simulasi, diberi label jelas). Raka muncul di level "Temui" dengan alasan "intensitas kesal ≥ 4 selama 5 hari, tema pertemanan", tanpa isi chat.

Uji darurat (40 dtk): siswa lain mengirim pesan berisiko. HP siswa langsung menampilkan layar darurat; laptop guru BK berbunyi dengan Peringatan Segera dan langkah protokol. Ini momen paling meyakinkan bagi juri.

Penutup (30 dtk): tabel "siapa melihat apa", lalu rencana pilot dan model bisnis dalam satu slide.

## Kompetitor, Kebaruan & Risiko
Kebaruan TEDUH bukan di chatbot-nya, melainkan di alur kerja yang menghubungkan check-in siswa dengan keputusan guru BK, dengan privasi yang dipilih siswa sendiri. Siapkan perbandingan ini di pitch, karena juri pasti bertanya.

Pemain | 
Model | 
Kekuatan | 
Celah yang diisi TEDUH | 

Riliv, KALM, Ibunda, Bicarakan | 
Konseling/curhat online, dibayar individu | 
Akses ke psikolog | 
Remaja SMP jarang membayar sendiri; tidak terhubung ke sekolah | 

Wysa | 
Chatbot CBT global | 
Basis bukti, skala besar | 
Tidak terhubung ke guru BK; konteks bahasa & sekolah Indonesia | 

Finch | 
Gamifikasi self-care | 
Retensi tinggi | 
Tidak ada jalur ke bantuan manusia | 

Alat check-in sekolah di AS (mis. Closegap) | 
Check-in emosi harian untuk konselor | 
Membuktikan model ini diterima sekolah | 
Belum ada untuk kurikulum, bahasa, dan format laporan BK Indonesia | 

Pemantau perangkat siswa (mis. Gaggle) | 
Memindai aktivitas digital siswa | 
Deteksi otomatis | 
Model pengawasan; TEDUH berbasis partisipasi sukarela dan persetujuan | 
Risiko & mitigasi

Risiko | 
Dampak | 
Mitigasi | 

Siswa tidak mau check-in (merasa diawasi) | 
Sangat tinggi | 
Privasi berlapis dijelaskan di onboarding; check-in 15 detik; manfaat langsung (latihan, Pohon Rasa) | 

AI melewatkan sinyal krisis | 
Sangat tinggi | 
Deteksi dua lapis, ambang waspada, uji recall bersama psikolog, template tetap | 

Guru BK kebanjiran notifikasi | 
Tinggi | 
Daftar dibatasi 10 siswa/minggu; hanya level Segera yang instan | 

Salah tandai siswa (stigma) | 
Tinggi | 
Daftar hanya dilihat guru BK; alasan transparan; guru BK yang memutuskan | 

Sekolah tidak punya anggaran | 
Sedang | 
Pilot gratis, paket CSR, bukti dampak untuk yayasan/dinas | 

Kebocoran data | 
Tinggi | 
Enkripsi, Row Level Security, server Indonesia, akses berbasis peran, log audit | 
Pertanyaan juri yang perlu disiapkan jawabannya

Kenapa siswa mau jujur kalau tahu guru BK bisa melihat? (Jawab dengan tabel "siapa melihat apa".)

Apa yang terjadi jika peringatan Segera muncul pukul 23.00 dan guru BK tidur?

Bagaimana mencegah guru atau sekolah menyalahgunakan data untuk sanksi disiplin?

Kenapa harus multi-agent, bukan satu LLM? (Penjaga bisa memotong alur; Analis Triase bekerja tanpa membaca isi chat; tiap agen diuji terpisah.)

Sudah bicara dengan berapa guru BK? (Target sebelum lomba: wawancara ≥ 5 guru BK.)
Catatan jika dibawa ke KTI: ubah menjadi rancangan sistem + studi kelayakan. Metodologi yang cocok: Design Science Research atau R&D model ADDIE; validasi oleh ahli (guru BK & psikolog) dengan instrumen kelayakan, uji usability SUS pada siswa, dan uji akurasi model emosi teks (F1-score) pada dataset emosi berbahasa Indonesia.