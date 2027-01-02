/* Kehidupan pelanggan tetap di luar transaksi: tujuan, kebiasaan, dan hari mereka biasa lewat. Nama, pesanan, dan cerita ada di pelanggan.js.
   hr = hari biasa (0 = Senin ... 6 = Minggu) atau fungsi dari hari game; kb = kebiasaannya; ya = alasan datang pada harinya; tdk = alasan absen pada harinya;
   hujan = peluang batal datang saat hujan deras. */
const HIDUP={
 fajar:{tj:'Menyelesaikan malam yang berat dengan tenang',kb:'Mampir sepulang jaga malam, dua hari berturut-turut lalu libur dua hari',hr:d=>d%4<2,ya:'Baru lepas jaga malam',tdk:['Jaga malamnya diperpanjang','Langsung pulang untuk tidur'],hujan:.3},
 slamet:{tj:'Punya alasan untuk bangun pagi',kb:'Jalan pagi tiap Senin, Rabu, dan Jumat',hr:[0,2,4],ya:'Jadwal jalan paginya',tdk:['Lututnya sedang ngilu','Mengantar cucunya ke sekolah'],hujan:.6},
 rini:{tj:'Membesarkan usaha jahitnya',kb:'Mengantar jahitan tiap Kamis dan Sabtu',hr:[3,5],ya:'Hari mengantar jahitan',tdk:['Mengejar pesanan kebaya','Sedang belanja kain'],hujan:.3},
 togar:{tj:'Pulang tiap malam dan melihat Tiur lulus',kb:'Bongkar muatan di dekat sini tiap Senin dan Kamis',hr:[0,3],ya:'Truknya bongkar muatan di dekat sini',tdk:['Truknya masih di jalan','Muatannya dialihkan ke pelabuhan'],hujan:.5},
 wati:{tj:'Menjaga resep jamu ibunya tetap diminum orang',kb:'Lewat sini pada hari pasar: Selasa, Jumat, dan Minggu',hr:[1,4,6],ya:'Hari pasar, ia lewat sini',tdk:['Kakinya perlu istirahat','Jamunya sudah habis sebelum sampai sini'],hujan:.6},
 mira:{tj:'Menulis tentang orang-orang sungguhan',kb:'Menulis di meja pojok tiap Rabu, Sabtu, dan Minggu',hr:[2,5,6],ya:'Hari menulis di meja pojok',tdk:['Dikejar tenggat editornya','Menulis di rumah hari ini'],hujan:.1}};
/* pasangan yang bisa menjadi akrab kalau sering datang pada hari yang sama: [siapa, siapa, kabar saat mulai akrab] */
const RELASI=[
 ['slamet','wati','Pak Slamet dan Bu Wati kini semeja. Keduanya sama-sama bangun sebelum subuh.'],
 ['slamet','togar','Pak Slamet dan Bang Togar berdebat soal rel dan jalan raya, lalu berjanji bertemu lagi.'],
 ['rini','mira','Kak Mira mencatat cerita kebaya Mbak Rini untuk bab barunya.'],
 ['rini','togar','Bang Togar mengangkut kain pesanan Mbak Rini sekalian jalan.'],
 ['fajar','wati','Bu Wati menitipkan jamu untuk ruang jaga Kak Fajar.'],
 ['fajar','mira','Kak Mira bertanya kepada Kak Fajar tentang malam di rumah sakit.']];
/* masukan kalau keluhan yang sama muncul dua kali atau lebih dalam riwayat kunjungannya */
const MASUKAN={'harganya mahal':'Harganya makin berat untuk tiap hari.','menunggu lama':'Aku suka di sini, tapi antrenya lama sekali.','rasanya kurang':'Rasanya belakangan ini berubah.','rasanya mengecewakan':'Kopinya dulu lebih enak.','pesanannya ditolak':'Pesananku beberapa kali ditolak.','kedai tutup sebelum dilayani':'Aku sudah antre, tapi kedainya keburu tutup.','pulang karena terlalu lama menunggu':'Aku sempat menyerah menunggu.'};
