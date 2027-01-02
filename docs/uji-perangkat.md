# Uji perangkat dan konflik simpanan

Terakhir dijalankan 2 Januari 2027. Semua uji otomatis memakai Chromium yang meniru ukuran layar dan sentuhan, jadi Safari, pembaca layar, dan HP sungguhan masih perlu dicoba dengan tangan.

## Sudah diuji otomatis

| Yang diuji | Berkas |
| --- | --- |
| Main satu hari dengan sentuhan: 320x568, Pixel 5, Galaxy S9+ dimiringkan, iPhone 13, iPad gen 7 | `tests/perangkat.mjs` |
| Layar diputar di tengah seduhan, panggilan masuk saat tombol ditahan | `tests/perangkat.mjs` |
| Main satu hari hanya dengan papan ketik | `tests/perangkat.mjs` |
| Tombol minimal 44 piksel, teks besar, kontras, gerakan dikurangi, area aman layar | `tests/tampilan.mjs` |
| Tombol kembali dan Esc | `tests/navigasi.mjs` |
| Server huruf tidak menjawab, berkas game gagal dimuat | `tests/muat.mjs` |
| Suara diblokir, berkas suara hilang, bisu, game disembunyikan | `tests/audio.mjs` |
| Hitungan dan gerakan | `tests/performa.mjs` |

## Konflik simpanan

Semuanya di `tests/simpanan.mjs`, dengan akun tiruan.

| Keadaan | Yang seharusnya terjadi |
| --- | --- |
| Dua tab di satu peramban | Tab yang tertinggal memuat kemajuan terbaru, miliknya disalin dulu |
| Dua perangkat bergantian | Langsung tersambung tanpa pertanyaan |
| Dua perangkat bersamaan | Pemain memilih satu kemajuan, yang lain disimpan sebagai cadangan |
| Jaringan putus lalu tersambung | Kemajuan di perangkat tetap ada, lalu dikirim |
| Simpanan dari versi lebih baru | Tidak ditimpa, pemain diminta memuat ulang |
| Simpanan terpotong atau rusak | Disalin dulu, lalu bisa dipulihkan dari cadangan |
| Simpanan v1, v2, v3 yang dirusak acak | Tetap bisa dibuka dan dimainkan (`tests/acak.mjs`) |

## Yang perlu dicoba di HP sungguhan

1. Buka profil pelanggan di tab Ruang, lalu tekan tombol kembali. Hanya jendelanya yang tertutup.
2. Buka kedai dan seduh satu latte. Tahan tombol steam; layar tidak bergeser dan tidak muncul menu pilih teks.
3. Putar HP di tengah seduhan. Seduhan tetap berjalan dan tombolnya terlihat.
4. Kunci layar saat musik berbunyi, lalu buka lagi. Musik berhenti, kemudian lanjut.
5. Nyalakan teks besar di Pengaturan dan buka semua tab.
6. Main satu hari di HP, lalu buka game dengan akun yang sama di perangkat kedua. Harinya sama.
7. Main di perangkat kedua, lalu kembali ke HP. Kemajuan terbaru yang muncul.
8. Matikan internet, main satu hari, lalu nyalakan lagi. Kemajuan tidak hilang.
