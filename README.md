# Teras Kopi

Game simulasi barista berbahasa Indonesia. Seduh kopi, layani pelanggan, dan kembangkan kedai dari meja kamar sampai jaringan cabang.

Mainkan: https://dzerox03.github.io/teras-kopi/

Tanpa proses build. Kemajuan tersimpan di peramban masing-masing pemain. Simpanan yang tidak terbaca atau akan diganti disalin dulu sebagai cadangan, dan bisa dipulihkan dari layar judul atau tab Peta.

## Isi berkas

- `index.html`: kerangka halaman dan urutan pemuatan berkas.
- `css/teras.css`: seluruh gaya tampilan.
- `js/main.js`: menyambungkan sentuhan dan papan ketik ke permainan, lalu memulainya.
- `js/data/`: biji, menu, dan harga (`recipes.js`), babak, alat, dan staf (`chapters.js`), naskah cerita dan kejadian (`story.js`), kejadian bercabang (`events.js`), kedai pesaing (`competitors.js`), serta kehidupan pelanggan tetap (`customers.js`, cerita lanjutannya di `stories.js`), dan angka roastery (`roastery.js`), dan aktivitas kota (`city.js`).
- `js/core/`: keadaan permainan (`state.js`), migrasi simpanan (`migration.js`), serta penyimpanan dan cadangan (`save.js`).
- `js/systems/`: aturan permainan per sistem. Loyalitas pelanggan tetap (`customer.js`), rutinitas mereka (`routine.js`), relasi, undangan, dan masukan (`relation.js`), cerita lanjutan (`saga.js`), akibat pilihan di kejadian (`event.js`), tugas dan pencapaian (`quest.js`), persaingan (`competitor.js`), tren, promosi, dan reputasi digital (`market.js`), staf dan kapasitas (`employee.js`), kemampuan pemain (`skill.js`), riset kopi (`research.js`), penampilan pemain dan kedai (`custom.js`), cabang: manajer, kebijakan, sumber biji, kemitraan, dan pembukuan (`expansion.js`), musim dan proyek di Mode Endless (`endless.js`), dan penentu akhir cerita, jejak pilihan, serta album (`ending.js`), dan roastery: gudang biji mentah, batch, cek mutu, alat, dan penjualan biji (`roastery.js`), aktivitas kota (`city.js`), ekonomi dan belanja (`economy.js`), awal seduhan (`brew.js`), urutan adegan (`scene.js`), alur hari (`day.js`), serta Babak 4 dan 5 (`chapter4.js`, `chapter5.js`).
- `js/ui/`: tampilan. Tiap tab (`bar.js`, `room.js`, `business.js`, `map.js`), mini-game (`brew.js`, `roast-game.js`), adegan cerita (`scene.js`), roastery dan kota (`roastery.js`, `city.js`), jendela dan potongan berulang (`components.js`), tab dan kepala halaman (`navigation.js`), tindakan tombol (`actions.js`), pengaturan (`settings.js`), dan layar judul (`title.js`).
- `seni.js`: ilustrasi dan animasi (SVG dan CSS, tanpa berkas gambar).
- `suara.js`: musik, suasana, efek, dan narasi.
- `pelanggan.js`: pelanggan tetap, pesanan biasanya, dan ceritanya.
- `media/`: berkas suara. Folder `css/`, `js/`, dan `media/` harus ikut disalin bersama `index.html`.
- `docs/struktur.md`: aturan simpanan dan daftar fungsi.
- `docs/uji-perangkat.md`: perangkat dan konflik simpanan yang sudah diuji, serta daftar coba di HP sungguhan.
- `tests/semua.mjs`: menjalankan semua uji di bawah ini sekaligus. Jalankan `node tests/semua.mjs`.
- `tests/tamat.mjs`: memainkan game sampai tamat dengan angka acak tetap, sebagai pembanding sebelum dan sesudah perubahan. Jalankan `node tests/tamat.mjs`.
- `tests/ekonomi.mjs`: membandingkan bermacam gaya bermain supaya tidak ada strategi yang terlalu kuat. Jalankan `node tests/ekonomi.mjs`.
- `tests/acak.mjs`: uji simpanan yang dirusak acak. Jalankan `node tests/acak.mjs`.
- `tests/audio.mjs`: uji berkas suara dan permainan tanpa suara. Jalankan `node tests/audio.mjs`.
- `tests/perangkat.mjs`: uji bermain dengan sentuhan, layar diputar, dan papan ketik. Jalankan `node tests/perangkat.mjs`.
- `tests/muat.mjs`: uji pemuatan berkas. Jalankan `node tests/muat.mjs`.
- `tests/navigasi.mjs`: uji tombol kembali, Esc, fokus, dan pesan galat. Jalankan `node tests/navigasi.mjs`.
- `tests/tampilan.mjs`: uji ukuran layar, teks besar, kontras, dan gerakan. Jalankan `node tests/tampilan.mjs`.
- `tests/simpanan.mjs`: uji ketahanan simpanan. Jalankan `node tests/simpanan.mjs` (butuh Playwright).
- `tests/roastery.mjs`: uji roastery. Jalankan `node tests/roastery.mjs`.
- `tests/kota.mjs`: uji aktivitas kota. Jalankan `node tests/kota.mjs`.
- `tests/kejadian.mjs`: uji kejadian bercabang. Jalankan `node tests/kejadian.mjs`.
- `tests/cabang.mjs`: uji jaringan cabang. Jalankan `node tests/cabang.mjs`.
- `tests/akhir.mjs`: uji keempat akhir cerita. Jalankan `node tests/akhir.mjs`.
- `tests/performa.mjs`: uji irama gerakan, kecepatan hitungan, dan ukuran simpanan. Jalankan `node tests/performa.mjs`.
- `tests/endless.mjs`: uji musim dan proyek Mode Endless, serta celah untuk menggandakan uang. Jalankan `node tests/endless.mjs`.
- `tests/gaya.mjs`: uji kustomisasi. Jalankan `node tests/gaya.mjs`.
- `tests/riset.mjs`: uji riset kopi. Jalankan `node tests/riset.mjs`.
- `tests/kemampuan.mjs`: uji kemampuan pemain. Jalankan `node tests/kemampuan.mjs`.
- `tests/staf.mjs`: uji staf dan kapasitas. Jalankan `node tests/staf.mjs`.
- `tests/pasar.mjs`: uji persaingan, tren, dan promosi. Jalankan `node tests/pasar.mjs`.
- `tests/quest.mjs`: uji tugas dan pencapaian. Jalankan `node tests/quest.mjs`.
- `tests/kisah.mjs`: uji cerita lanjutan pelanggan. Jalankan `node tests/kisah.mjs`.
- `tests/pelanggan.mjs`: uji loyalitas pelanggan. Jalankan `node tests/pelanggan.mjs`.
- `tests/contoh-simpanan-v1.json`, `-v2.json`, `-v3.json`: simpanan tiap versi dari permainan simulasi, bahan uji di atas.

Musik dan efek suara disintesis khusus untuk game ini. Narasi cerita dibacakan suara sintetis dari model VoxCPM2 (OpenBMB, Apache-2.0), bukan rekaman orang.
