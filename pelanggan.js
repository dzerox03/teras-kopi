/* Teras Kopi: pelanggan tetap dan ceritanya. Dimuat sebelum skrip utama di index.html.
   Tiap orang punya pesanan biasa (menu, selera, kadar manis) dan tiga adegan yang terbuka seiring keakraban.
   ch = babak mulai muncul, lk = nomor rupa di LK, hd = [judul hadiah, keterangan]. */
const TETAP={
 fajar:{n:'Kak Fajar',lk:8,ch:1,m:'v60',t:'ringan',siapa:'Perawat jaga malam',hd:['Cerita dari ruang jaga','Rekan-rekan Kak Fajar ikut datang. Peminat manual brew +10% untuk seterusnya.']},
 slamet:{n:'Pak Slamet',lk:4,ch:1,m:'tubruk',t:'imbang',siapa:'Pensiunan masinis',hd:['Jam saku Pak Slamet','Jam itu kini tergantung di kedai. Semua pelanggan 20% lebih sabar menunggu.']},
 rini:{n:'Mbak Rini',lk:1,ch:2,m:'aren',t:'tebal',sw:'sedikit',siapa:'Penjahit kebaya',hd:['Resep Es Kopi Pandan','Menu baru seharga Rp24.000. Seduh sendiri dulu, lalu kunci jadi SOP supaya ikut dijual saat hari dilewati.']},
 togar:{n:'Bang Togar',lk:2,ch:2,m:'americano',t:'imbang',hv:'panas',siapa:'Sopir truk antarkota',hd:['Bak truk yang kosong','Bang Togar mengangkut bijimu sekalian jalan. Harga semua biji −5% untuk seterusnya.']},
 wati:{n:'Bu Wati',lk:7,ch:2,m:'v60',t:'tebal',siapa:'Penjual jamu',hd:['Resep Kopi Jahe','Menu baru seharga Rp16.000. Seduh sendiri dulu, lalu kunci jadi SOP supaya ikut dijual saat hari dilewati.']},
 mira:{n:'Kak Mira',lk:3,ch:3,m:'latte',t:'imbang',siapa:'Penulis novel',hd:['Kedai di halaman 212','Pembaca novelnya datang mencari meja yang sama. Reputasi +0,15.']}};
/* keakraban yang membuka adegan ke-1, ke-2, dan ke-3 */
const AKRAB=[2,6,12];
const CERITA={
tamu_fajar_1:[
 ['v','Belum waktunya buka. Kak Fajar sudah berdiri di depan dengan seragam kusut dan tanda pengenal rumah sakit yang lupa dilepas.'],
 ['s','fajar','Maaf kepagian. Aku baru lepas jaga malam di IGD. Kalau langsung pulang, kepalaku masih penuh bunyi monitor.'],
 ['s','pemain','Duduk dulu saja. Airnya sebentar lagi panas.'],
 ['s','fajar','V60-mu itu ringan, jadi habis ini aku tetap bisa tidur. Anehnya, baru setelah gelas ini habis, rasanya hariku benar-benar selesai.','Memegang cangkir dengan dua tangan.'],
 ['s','pemain','Berarti jam bukaku harus menyesuaikan jam pulangmu.'],
 ['s','fajar','Haha, jangan. Cukup ingat saja pesananku. Di rumah sakit, aku yang harus mengingat semua orang.']],
tamu_fajar_2:[
 ['v','Kak Fajar datang tanpa menyapa. Cangkirnya sudah lama dingin dan belum disentuh.'],
 ['s','pemain','Mau kubuatkan yang baru?'],
 ['s','fajar','Semalam ada bapak-bapak masuk. Umurnya kira-kira seumur ayahku. Kami sudah coba semuanya.','Menatap permukaan kopi.'],
 ['s','fajar','Yang berat itu bukan waktu dia pergi. Yang berat itu waktu keluarganya bilang terima kasih.'],
 ['s','pemain','Enggak usah cerita kalau belum mau. Mejanya enggak ada yang menunggu.'],
 ['s','fajar','Boleh yang baru, deh. Yang biasa. Aku ingin ada satu hal yang rasanya sama seperti kemarin.']],
tamu_fajar_3:[
 ['v','Kak Fajar datang membawa termos besar. Di belakangnya, tiga orang berseragam sama melambaikan tangan.'],
 ['s','fajar','Kenalkan, ini korban ceritaku. Tiap ganti jaga aku ngomongin kopimu, sampai mereka menagih bukti.'],
 ['s','pemain','Termosnya muat berapa gelas?'],
 ['s','fajar','Satu ruang jaga. Oh iya, aku sekarang kepala regu. Hal pertama yang kubuat bukan aturan, tapi jadwal minum kopi bareng setelah malam yang berat.'],
 ['s','fajar','Ide itu dari sini. Kamu pernah menemaniku duduk tanpa bertanya apa-apa. Ternyata itu juga cara merawat orang.','Tersenyum, matanya tetap lelah.'],
 ['h','hadiah_tamu']],
tamu_slamet_1:[
 ['v','Tepat pukul tujuh, tidak kurang semenit, Pak Slamet muncul sambil menutup jam saku kuningan.'],
 ['s','slamet','Tiga puluh empat tahun saya membawa kereta, Nak. Terlambat dua menit saja, satu stasiun ikut resah.'],
 ['s','pemain','Sekarang kan sudah pensiun, Pak. Enggak ada yang menunggu di peron.'],
 ['s','slamet','Justru itu. Kalau tidak ada tujuan jam tujuh pagi, untuk apa saya bangun jam lima?','Tertawa kecil, lalu merapikan topi yang tidak ada di kepalanya.'],
 ['s','slamet','Tubrukmu lumayan. Ampasnya turun pelan, tidak terburu-buru. Seperti kereta masuk stasiun.']],
tamu_slamet_2:[
 ['v','Pak Slamet memesan satu kopi, lalu meminta satu gelas kosong. Gelas itu ia letakkan di seberangnya.'],
 ['s','pemain','Ada yang mau menyusul, Pak?'],
 ['s','slamet','Tidak ada. Dulu istri saya, Marni, yang menyeduhkan tubruk sebelum saya berangkat. Dua gelas. Punya saya selalu habis, punya dia selalu dingin karena sibuk menyiapkan bekal.'],
 ['s','slamet','Dua tahun saya tidak minum kopi pagi. Bukan karena tidak suka. Rasanya saja yang tidak pernah ketemu.','Memutar gelas kosong itu pelan.'],
 ['s','pemain','Kalau yang ini, Pak?'],
 ['s','slamet','Belum sama. Tapi baru di sini saya ingat lagi rasa yang saya cari. Itu sudah jauh, Nak.']],
tamu_slamet_3:[
 ['v','Pak Slamet datang pukul tujuh lewat sepuluh. Seorang anak kecil menggandeng tangannya sambil bertanya tanpa henti.'],
 ['s','pemain','Pak Slamet telat? Saya hampir lapor polisi.'],
 ['s','slamet','Cucu saya ini berhenti di setiap kucing. Ternyata terlambat itu tidak apa-apa, asal ada yang digandeng.'],
 ['s','slamet','Ini, untuk kedaimu. Saya sudah tidak perlu melihatnya setiap menit.','Meletakkan jam saku kuningan di atas meja.'],
 ['s','pemain','Pak, ini kan jam dinas Bapak...'],
 ['s','slamet','Gantung di tempat yang kelihatan. Biar orang tahu, di sini menunggu sebentar itu tidak rugi.'],
 ['h','hadiah_tamu']],
tamu_rini_1:[
 ['v','Mbak Rini duduk dengan pita ukur masih melingkar di leher. Di pangkuannya ada kebaya setengah jadi.'],
 ['s','rini','Numpang memasang payet, ya. Kalau di rumah, aku malah ketiduran di mesin jahit.'],
 ['s','pemain','Gulanya sedikit saja, kan? Es kopi susu aren kok pesannya begitu.'],
 ['s','rini','Ibuku kena gula. Sejak itu, satu rumah ikut mengurangi. Lama-lama lidahku yang protes kalau kemanisan.','Tertawa sambil menggigit benang.'],
 ['s','rini','Lagi pula, kalau manisnya sedikit, kopinya jadi kedengaran. Sama seperti kebaya. Kebanyakan payet, orangnya hilang.']],
tamu_rini_2:[
 ['v','Sebuah kardus besar ditaruh di samping kursi Mbak Rini. Isinya dua belas kebaya yang sudah selesai.'],
 ['s','rini','Pesanannya batal. Acaranya pindah kota, uang mukanya cuma cukup buat beli kain.'],
 ['s','pemain','Dua belas potong? Mbak kan sebulan penuh mengerjakannya.'],
 ['s','rini','Kakakku bilang, sudahlah, kerja di pabrik saja. Gajinya jelas. Aku hampir setuju.','Mengusap lipatan kain paling atas.'],
 ['s','pemain','Waktu kedaiku sepi, aku juga hampir berhenti. Yang membuatku lanjut cuma satu orang yang datang lagi besoknya.'],
 ['s','rini','Kalau begitu besok aku datang lagi. Sekalian bawa kebayanya. Siapa tahu ada pelangganmu yang mau menikah.']],
tamu_rini_3:[
 ['v','Mbak Rini masuk dengan langkah cepat. Kartu nama yang masih bau tinta ia sodorkan lebih dulu daripada sapaan.'],
 ['s','rini','Rumah Jahit Rini! Kecil, cuma sepetak, tapi ada papan namanya. Tujuh dari dua belas kebaya itu laku ke orang yang kukenal di sini!'],
 ['s','pemain','Selamat, Mbak! Ibu sudah lihat tempatnya?'],
 ['s','rini','Sudah. Beliau langsung menyuruhku membawakan ini untukmu.','Membuka secarik kertas bergaris dengan tulisan tangan miring.'],
 ['s','rini','Dulu Ibu berjualan es pandan di depan sekolah. Katanya, coba pasangkan dengan kopi. Gulanya sedikit saja, biar wanginya yang bicara.'],
 ['h','hadiah_tamu']],
tamu_togar_1:[
 ['v','Truk bermuatan sayur berhenti di ujung jalan. Suara Bang Togar terdengar sebelum orangnya kelihatan.'],
 ['s','togar','Kopi panas satu! Jangan yang manis-manis, aku masih harus sampai pelabuhan sebelum gelap!'],
 ['v','Ponselnya berbunyi. Mendadak suara besar itu turun menjadi bisikan.'],
 ['s','togar','Iya, Boru. Sudah makan. Sayur juga. Iya, Bapak enggak ngebut.','Membelakangi meja, menutup sebelah telinga.'],
 ['s','pemain','Anaknya, Bang?'],
 ['s','togar','Tiur, kelas tiga SMA. Cuma dia yang berani memarahiku. Jangan bilang siapa-siapa.']],
tamu_togar_2:[
 ['v','Bang Togar datang tanpa truk. Selembar kertas sudah dilipat dan dibuka berkali-kali sampai lecek.'],
 ['s','togar','Tiur diterima kuliah, di kota ini pula. Teknik pangan. Aku enggak tahu itu apa, tapi waktu dia baca pengumumannya, aku menangis di pom bensin.'],
 ['s','pemain','Itu kabar bagus, Bang! Kok mukanya begitu?'],
 ['s','togar','Biayanya. Kalau kuambil jalur Sumatra terus, cukup. Tapi artinya aku pulang sebulan sekali.','Melipat kertas itu lagi.'],
 ['s','pemain','Tiur tahu?'],
 ['s','togar','Belum. Nantilah kubilang. Kubilang di sini saja, biar ada kopi kalau dia marah.']],
tamu_togar_3:[
 ['v','Dua gelas sudah habis di meja Bang Togar. Di kursi sebelahnya tergantung tas kuliah yang masih baru.'],
 ['s','togar','Tiur marah besar. Katanya, buat apa kuliah dekat kalau bapaknya jauh. Jadi kami berhitung berdua, dan dia dapat beasiswa separuh.'],
 ['s','togar','Sekarang aku ambil jalur pendek saja. Turun dari kebun, masuk kota, tiap malam pulang.'],
 ['s','pemain','Kebun? Kebun kopi juga?'],
 ['s','togar','Nah, itu dia! Bak trukku sering kosong separuh. Titip bijimu di situ. Ongkosnya bayar pakai kopi saja, buatku dan buat anakku.','Menepuk meja sampai sendoknya melompat.'],
 ['h','hadiah_tamu']],
tamu_wati_1:[
 ['v','Bu Wati menurunkan bakul jamunya di samping meja. Botol-botol di dalamnya beradu pelan.'],
 ['s','wati','Kopi sama jamu itu saudara, Nak. Sama-sama pahit, sama-sama dicari orang pagi-pagi.'],
 ['s','pemain','Makanya Ibu minta yang tebal?'],
 ['s','wati','Lidah saya sudah tiga puluh tahun minum brotowali. Kopi yang ringan itu, buat saya, air hangat yang wangi.','Tertawa sampai bahunya berguncang.'],
 ['s','wati','Saya keliling dari subuh. Duduk di sini cuma sebentar, tapi kaki saya ingat terus.']],
tamu_wati_2:[
 ['v','Hari sudah siang, tetapi botol di bakul Bu Wati masih hampir penuh.'],
 ['s','wati','Yang beli tinggal yang tua-tua, Nak. Yang muda lewat sambil bawa gelas plastik. Lucu, isinya kadang jahe juga, cuma namanya bahasa Inggris.'],
 ['s','pemain','Anak Ibu enggak ada yang meneruskan?'],
 ['s','wati','Mereka minta saya istirahat. Maksudnya baik. Tapi kalau saya berhenti, resep ibu saya ikut berhenti.','Mengelap satu botol yang sudah bersih.'],
 ['s','pemain','Boleh saya cicipi jahenya, Bu? Yang asli, tanpa gula.'],
 ['s','wati','Boleh. Tapi jangan bilang pedas sebelum gelasnya habis.']],
tamu_wati_3:[
 ['v','Bu Wati datang tanpa bakul. Ia hanya membawa sebungkus jahe merah yang sudah dibakar, wanginya memenuhi ruangan.'],
 ['s','wati','Saya semalaman mencoba kopimu dicampur jahe saya. Gelas pertama gagal. Gelas kelima, anak saya minta tambah.'],
 ['s','pemain','Ibu mau resepnya dijual di sini?'],
 ['s','wati','Saya mau resepnya diminum orang. Mau di bakul atau di kedai, sama saja. Jahenya dibakar dulu, baru digeprek. Itu yang tidak boleh dilewat.'],
 ['s','pemain','Nama Ibu saya tulis di papan menu, ya.'],
 ['s','wati','Tulis nama ibu saya saja. Beliau pasti senang, akhirnya jamunya minum bareng anak muda.','Menyeka ujung mata dengan kerudung.'],
 ['h','hadiah_tamu']],
tamu_mira_1:[
 ['v','Kak Mira membuka laptop di meja pojok. Selama satu jam, layarnya tetap menampilkan halaman kosong.'],
 ['s','mira','Jangan lihat. Halaman putih itu sudah tiga minggu begitu. Kalau dilihat orang, dia makin malu.'],
 ['s','pemain','Nulis apa, Kak?'],
 ['s','mira','Novel kedua. Yang pertama cukup laku, jadi sekarang semua orang menunggu, dan aku lupa caranya menulis tanpa ditunggu.','Memutar cangkir latte sampai gambarnya pecah.'],
 ['s','mira','Makanya aku ke sini. Kamu menuang gambar di atas susu, lalu orang mengaduknya, dan kamu tidak marah. Aku ingin belajar begitu.']],
tamu_mira_2:[
 ['v','Setumpuk kertas cetak tergeletak di meja Kak Mira. Coretan merahnya lebih banyak daripada tulisannya.'],
 ['s','mira','Editorku bilang ceritanya rapi, tapi tidak ada orang di dalamnya. Dua ratus halaman, dan tidak ada orangnya.'],
 ['s','pemain','Aku pernah bikin espresso yang semua angkanya pas, tapi rasanya kosong. Ternyata bijinya sudah lama.'],
 ['s','mira','Terus kamu apakan?'],
 ['s','pemain','Kubuang. Lalu kucoba lagi pakai yang segar.'],
 ['s','mira','Kejam. Tapi baiklah.','Membalik tumpukan itu, lalu mulai menulis di halaman belakangnya sambil memperhatikan orang-orang di antrean.']],
tamu_mira_3:[
 ['v','Sebuah paket cokelat menunggu di meja kasir. Di dalamnya ada novel dengan gambar cangkir di sampulnya.'],
 ['s','mira','Buka halaman 212.','Berdiri di dekat meja, pura-pura membaca papan menu.'],
 ['s','pemain','"Di kedai itu, orang tidak ditanya kenapa datang. Mereka cuma ditanya, yang biasa?"'],
 ['s','mira','Naskah lamanya kubuang semua. Yang ini kutulis dari meja pojok itu, tentang orang-orang yang kulihat setiap pagi.'],
 ['s','pemain','Jadi, yang biasa?'],
 ['s','mira','Yang biasa. Kali ini jangan heran kalau ada orang asing minta duduk di mejaku.'],
 ['h','hadiah_tamu']]};
