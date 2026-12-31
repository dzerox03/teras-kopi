# Teras Kopi

Game simulasi barista berbahasa Indonesia. Seduh kopi, layani pelanggan, dan kembangkan kedai dari meja kamar sampai jaringan cabang.

Mainkan: https://dzerox03.github.io/teras-kopi/

Tanpa proses build. Kemajuan tersimpan di peramban masing-masing pemain. Simpanan yang tidak terbaca atau akan diganti disalin dulu sebagai cadangan, dan bisa dipulihkan dari layar judul atau tab Peta.

## Isi berkas

- `index.html`: permainan, cerita, dan tampilan.
- `seni.js`: ilustrasi dan animasi (SVG dan CSS, tanpa berkas gambar).
- `suara.js`: musik, suasana, efek, dan narasi.
- `pelanggan.js`: pelanggan tetap, pesanan biasanya, dan ceritanya.
- `media/`: berkas suara. Harus ikut disalin bersama `index.html`.
- `tests/simpanan.mjs`: uji ketahanan simpanan. Jalankan `node tests/simpanan.mjs` (butuh Playwright).
- `tests/contoh-simpanan-v2.json`: simpanan versi lama dari permainan simulasi, bahan uji di atas.

Musik dan efek suara disintesis khusus untuk game ini. Narasi cerita dibacakan suara sintetis dari model Supertonic 3 (Supertone Inc.), bukan rekaman orang.
