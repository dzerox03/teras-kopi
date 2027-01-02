# Struktur kode dan aturan simpanan

Catatan kerja untuk Teras Kopi 2.1 (Tahap 0). Daftar fungsi dibuat dari `index.html` per 2 Januari 2027.

## Aturan simpanan

- Semua keadaan permainan ada di `S` dan bisa diubah ke JSON. Kunci `teras-kopi-v1` tidak diganti.
- Kolom baru: beri nilai awal di `fresh()` (`js/core/state.js`) dan periksa isinya di `rapikan()` (`js/core/migration.js`). Simpanan lama terisi sendiri saat dimuat.
- Nomor versi (`VERSI`) naik hanya kalau bentuk kolom yang sudah ada berubah. Langkahnya ditambahkan sesudah `v2ke3`, dan kedai lama disalin ke `-lama` sebelum naik.
- Nilai yang tidak sah diganti nilai aman dan dicatat di `S.fix`, supaya pemain diberi tahu.
- Hanya tab yang memegang `teras-kopi-v1-tab-aktif` yang boleh menulis. Pakai `save()`, jangan menulis ke `localStorage` langsung.
- Sistem di `js/systems/` membaca dan mengubah `S`, tanpa menyentuh tampilan. Tampilannya di `index.html`.

## Contoh simpanan

`tests/contoh-simpanan-v1.json`, `-v2.json`, dan `-v3.json` mencakup babak yang ada di tiap versi. Jangan dibuat ulang dengan kode baru, karena isinya mewakili simpanan pemain lama. Kalau versi naik, tambahkan berkas baru.

## Fungsi di index.html

Urut dari atas ke bawah. Kelompok ini menjadi dasar pemisahan di Tahap 4.

| Kelompok | Fungsi |
| --- | --- |
| reputasi, efek sementara, permintaan | `avgRev`, `fx`, `live`, `kg`, `prof`, `milkN`, `locked`, `priceNow`, `defBean`, `can`, `canAny`, `addRev`, `priceF`, `menuMul`, `demand`, `total`, `wages`, `bills`, `billIn`, `Fm`, `hire`, `take` |
| ALUR CERITA | `moralAll`, `lines`, `sopOpen`, `nextScene`, `checkScene`, `playScene`, `endScene`, `stepOn`, `runScene`, `tokohBicara`, `alatCerita` |
| bagian yang dimainkan di dalam adegan | `sceneBrew`, `card`, `confirmMove`, `unlock`, `move` |
| ALUR HARI | `dayStart`, `morning`, `prep`, `handCups`, `openShop`, `fillQ`, `wpick`, `makeOrder` |
| pelanggan tetap: hanya datang saat pemain membuka kedai sendiri | `tetapBuka`, `adegan`, `pilihTamu`, `bijiCocok`, `pesananTetap`, `catatTamu` |
| pesanan khusus: bonus separuh harga kalau syaratnya terpenuhi, tanpa h | `jadiKhusus` |
| seduhan beruntun: tiap mutu 85 ke atas menambah tip 4%, sampai 20% | `tipC`, `stars`, `scoreFx`, `sell`, `serve`, `staffQ`, `staffWork`, `cons`, `inc`, `settle`, `closeShop`, `nextDay` |
| lewati 1-7 hari | `sopMenus`, `simDay`, `skipDays`, `skipReport`, `goals`, `ready`, `advance`, `stockIn`, `unit`, `buy`, `shopList`, `listCost`, `restock`, `service` |
| SEDUH | `age`, `tasteP`, `base`, `has`, `startBrew`, `setBean`, `pullT`, `nextStep`, `press`, `release`, `end`, `capLangkah`, `drawVis`, `uapT`, `finish` |
| LAYAR | `modalOn`, `modal`, `closeM`, `ask`, `report`, `render`, `vBar`, `vPrep`, `potret`, `angkaTanda`, `catatan`, `kartuTamu`, `barisQuest`, `kartuQuest`, `kartuHasilQuest`, `kartuPencapaian`, `kartuKeputusan`, `bukuTamu`, `statusTamu`, `profilTamu`, `daftarKata`, `persenF`, `fxNote`, `sl`, `vSet`, `vAct`, `kartuGaya`, `vRuang`, `uPasar`, `vUsaha`, `uStok`, `uMenu`, `uSop`, `uAlat`, `uSkill`, `uRiset`, `uStaf`, `uLap`, `vPeta` |
| BABAK 4: ROASTERY | `wd`, `crit`, `F`, `staffList`, `aura` |
| harga biji mentah, racikan, dan stok hasil sangrai | `disc`, `cst`, `green`, `greenOf`, `roastCost`, `tasteOf`, `mixIn`, `compat`, `roastFx` |
| antrean sangrai Budi: siap besok pagi, cacat 2% | `rcap`, `askBudi`, `roastReady`, `netNeed`, `autoRoast` |
| latte art | `artSkill` |
| sangrai sendiri: turunkan biji di jendela suhu profil | `roastGame` |
| layar Roastery | `uSangrai` |
| pilihan cerita Babak 4 | `okDl`, `proBill` |
| tiap pagi mulai Babak 4 | `day45` |
| BABAK 5: PETA KOTA, CABANG, FRANCHISE, ENDING | `live5`, `royR`, `assets`, `brDrink`, `brTraf`, `brNeed`, `brQ`, `sendTo`, `netNeedFlag`, `isDel`, `day5`, `brDay`, `bills45`, `fixAll` |
| buka, lisensi, tutup | `openBr`, `licFee`, `license`, `pilihKontrak`, `canLic`, `closeBr` |
| guest shift | `guest`, `guestNext`, `makeOrder0` |
| cerita Babak 5 | `frBtn`, `lamp` |
| target, evaluasi musim | `goals45`, `closeSeason` |
| gambar | `roaster`, `sack`, `back4`, `pin`, `cityMap` |
| peta kota | `baris2`, `kartuJaringan`, `kelolaCabang`, `vKota`, `sndI`, `panelSuara`, `kartuRusak`, `titleCard`, `start`, `resume` |
