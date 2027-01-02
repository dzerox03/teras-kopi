# Struktur kode dan aturan simpanan

Catatan kerja untuk Teras Kopi 2.1. Daftar fungsi diperbarui setelah pemisahan `index.html` (Tahap 4).

## Aturan simpanan

- Semua keadaan permainan ada di `S` dan bisa diubah ke JSON. Kunci `teras-kopi-v1` tidak diganti.
- Kolom baru: beri nilai awal di `fresh()` (`js/core/state.js`) dan periksa isinya di `rapikan()` atau `rapiRinci()` (`js/core/migration.js`). Simpanan lama terisi sendiri saat dimuat.
- Nomor versi (`VERSI`) naik hanya kalau bentuk kolom yang sudah ada berubah. Langkahnya ditambahkan sesudah `v2ke3`, dan kedai lama disalin ke `-lama` sebelum naik.
- Nilai yang tidak sah diganti nilai aman dan dicatat di `S.fix`, supaya pemain diberi tahu.
- Hanya tab yang memegang `teras-kopi-v1-tab-aktif` yang boleh menulis. Pakai `save()`, jangan menulis ke `localStorage` langsung.
- Sistem di `js/systems/` membaca dan mengubah `S`, tanpa menyentuh tampilan. Tampilannya di `js/ui/`. Beberapa fungsi alur hari dan cerita masih memanggil `render()` dan `modal()` langsung.

## Contoh simpanan

`tests/contoh-simpanan-v1.json`, `-v2.json`, dan `-v3.json` mencakup babak yang ada di tiap versi. Jangan dibuat ulang dengan kode baru, karena isinya mewakili simpanan pemain lama. Kalau versi naik, tambahkan berkas baru.

## Urutan pemuatan

Semua skrip biasa dan berbagi satu lingkup, jadi nama fungsi dan konstanta tidak boleh kembar di berkas mana pun. Urutannya ada di `index.html`: data, sistem, inti, tampilan, lalu `js/main.js` paling akhir. Kode yang langsung berjalan saat dimuat (misalnya `SCN.push` dan `Object.assign(CHO, ...)`) hanya boleh memakai nama dari berkas yang lebih dulu dimuat. Kalau satu berkas gagal dimuat, `index.html` menampilkan pesan dan `js/main.js` tidak memulai permainan.

## Jendela dan tombol kembali

- `modal(isi, tutup)`: beri `tutup` kalau jendela boleh ditutup begitu saja. Tombol `#ok`, ✕, ketukan di luar, Esc, dan tombol kembali perangkat lalu memakai fungsi yang sama. Tanpa `tutup`, pemain harus memilih salah satu tombolnya (adegan cerita, laporan hari, dilema).
- `ask(judul, isi, pilihan)`: pakai `batal` sebagai tindakan pilihan "tidak jadi". Jendelanya otomatis boleh ditutup.
- `kembali()` di `js/ui/navigation.js` menutup satu lapisan. Jangan memanggil `history` dari tempat lain.

## Pengaturan tampilan

Ukuran teks, kontras, dan gerakan ada di `TAMPIL` (`js/ui/settings.js`), disimpan di kunci `teras-kopi-tampilan` pada perangkat, bukan di simpanan kedai. Gayanya di akhir `css/teras.css`. Ukuran teks memakai `zoom` pada isi layar, jadi tampilan baru harus tetap muat di lebar 320 piksel dengan teks terbesar. `tests/tampilan.mjs` memeriksanya.

## Fungsi hasil pemisahan index.html

| Berkas | Fungsi |
| --- | --- |
| `js/systems/economy.js` | `avgRev`, `fx`, `live`, `kg`, `prof`, `milkN`, `locked`, `priceNow`, `defBean`, `can`, `canAny`, `addRev`, `priceF`, `menuMul`, `demand`, `total`, `wages`, `bills`, `billIn`, `Fm`, `hire`, `take`, `goals`, `ready`, `advance`, `stockIn`, `unit`, `buy`, `shopList`, `listCost`, `restock`, `service` |
| `js/systems/brew.js` | `age`, `tasteP`, `base`, `has`, `startBrew`, `setBean`, `pullT` |
| `js/systems/scene.js` | `SCN`, `TRANS`, `moralAll`, `CHO`, `EVPRE`, `ROLL`, `lines`, `sopOpen`, `nextScene`, `checkScene`, `playScene`, `endScene`, `WHO` |
| `js/systems/day.js` | `dayStart`, `morning`, `prep`, `handCups`, `openShop`, `fillQ`, `wpick`, `makeOrder`, `tetapBuka`, `adegan`, `bijiCocok`, `pesananTetap`, `catatTamu`, `KHUSUS`, `jadiKhusus`, `tipC`, `RV`, `stars`, `scoreFx`, `sell`, `serve`, `staffQ`, `staffWork`, `cons`, `inc`, `settle`, `closeShop`, `nextDay`, `sopMenus`, `simDay`, `skipDays` |
| `js/ui/components.js` | `modalOn`, `batal`, `kunciFokus`, `fokus`, `tandai`, `modal`, `closeM`, `ask`, `potret`, `angkaTanda`, `catatan`, `daftarKata`, `persenF`, `sl`, `baris2` |
| `js/ui/scene.js` | `autoT`, `stepOn`, `runScene`, `tokohBicara`, `IK`, `alatCerita`, `sceneBrew`, `card`, `confirmMove`, `unlock`, `HOOK`, `move` |
| `js/ui/brew.js` | `nextStep`, `STEP`, `press`, `release`, `end`, `capLangkah`, `lt`, `drawVis`, `uapT`, `finish`, `FM`, `vSet`, `vAct` |
| `js/systems/chapter4.js` | `BUDI`, `PF`, `wd`, `crit`, `F`, `staffList`, `aura`, `disc`, `cst`, `green`, `greenOf`, `roastCost`, `tasteOf`, `mixIn`, `compat`, `roastFx`, `rcap`, `askBudi`, `roastReady`, `netNeed`, `autoRoast`, `artSkill`, `okDl`, `proBill`, `day45` |
| `js/ui/roast-game.js` | `RC`, `RG`, `roastGame` |
| `js/systems/chapter5.js` | `DIST`, `BM`, `live5`, `royR`, `assets`, `brDrink`, `brTraf`, `brNeed`, `brQ`, `sendTo`, `netNeedFlag`, `isDel`, `day5`, `brDay`, `bills45`, `fixAll`, `jumlahTagihan`, `cukupTagihan`, `ingatTagihan`, `openBr`, `licFee`, `license`, `pilihKontrak`, `canLic`, `closeBr`, `GS`, `guest`, `guestNext`, `makeOrder0`, `frBtn`, `goals45`, `closeSeason` |
| `js/ui/bar.js` | `skipReport`, `report`, `vBar`, `vPrep`, `kartuTamu`, `barisQuest`, `kartuQuest`, `kartuHasilQuest`, `fxNote` |
| `js/ui/room.js` | `kartuPencapaian`, `kartuKeputusan`, `statusTamu`, `bukuTamu`, `profilTamu`, `gayaBuka`, `kartuGaya`, `vRuang` |
| `js/ui/business.js` | `uPasar`, `vUsaha`, `uStok`, `uMenu`, `uSop`, `uAlat`, `uSkill`, `uRiset`, `uStaf`, `uLap` |
| `js/ui/map.js` | `vPeta`, `lamp`, `END`, `roaster`, `sack`, `back4`, `pin`, `cityMap`, `lapLalu`, `kartuJaringan`, `kelolaCabang`, `vKota` |
| `js/ui/navigation.js` | `IC`, `render`, `kembali`, `posisi`, `jagaKembali`, `mundur` |
| `js/ui/actions.js` | `ACT` |
| `js/ui/settings.js` | `sndI`, `TAMPIL`, `gerakSedikit`, `pasangTampil`, `aturTampil`, `panelAtur` |
| `js/ui/title.js` | `kartuRusak`, `titleCard`, `start`, `FIX`, `resume` |
| `js/main.js` | `galatT` |
