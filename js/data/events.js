/* Kejadian bercabang (Tahap 2). Tiap kejadian punya t = judul, l = percakapan, c = pilihan, r = percakapan setelah memilih.
   Format langkahnya sama dengan js/data/story.js. Akibat angkanya ada di js/systems/event.js.
   Percakapan di sini belum direkam, jadi tampil sebagai teks tanpa narasi suara. */
Object.assign(EVT,{
evt_katering_kantor:{t:'Pesanan dari Kantor Raka',l:[
 ['s','raka','Bro, kantorku ada rapat besar hari ini. Bosku minta kopi buat semua orang, dan aku kelepasan bilang aku kenal tempat yang enak.'],
 ['s','pemain','Semua orang itu berapa?'],
 ['s','raka','Banyak. Pokoknya jangan sampai aku malu, ya.','Tersenyum sambil menggaruk kepala.']],
 c:['Terima semua pesanan','Terima separuh saja','Tolak dulu'],
 r:[[['s','raka','Mantap! Kalau mereka cocok, bisa jadi mereka pesan lagi. Kalau enggak, ya aku pura-pura enggak kenal kamu.']],[['s','raka','Separuh juga cukup. Sisanya biar mereka minum teh.']],[['s','raka','Oke, paham. Pelangganmu di sini tetap nomor satu.']]]},
evt_lanjut_katering_puas:{t:'Kantor Raka Ketagihan',l:[
 ['s','raka','Bro, rapat kemarin sukses. Yang diingat orang malah kopinya, bukan presentasinya.'],
 ['s','raka','Sekarang mereka mau jadikan kedaimu langganan kantor. Tapi artinya antreanmu bakal lebih panjang.'],
 ['s','pemain','Yang biasa duduk di sini pasti ikut merasakan antreannya.']],
 c:['Jadi langganan kantor','Sesekali saja kalau ada acara'],
 r:[[['s','raka','Siap, kukabari mereka. Sediakan gelas yang banyak!']],[['s','raka','Boleh. Kopi langka malah bikin orang makin kangen.']]]},
evt_lanjut_katering_kecewa:{t:'Keluhan dari Kantor Raka',l:[
 ['s','raka','Bro, soal pesanan kantor kemarin. Beberapa orang bilang rasanya hambar, dan ada yang menulisnya di grup kantor.'],
 ['s','pemain','Berarti mutuku belum siap untuk pesanan sebanyak itu.'],
 ['s','raka','Mereka masih mau dengar penjelasanmu, kok.']],
 c:['Kirim kopi pengganti gratis','Minta maaf lewat Raka'],
 r:[[['s','raka','Nah, ini baru namanya tanggung jawab. Mereka pasti ingat yang ini juga.']],[['s','raka','Kusampaikan. Semoga cukup, ya.']]]},
evt_musik_akustik:{t:'Tawaran Musik Akustik',l:[
 ['s','laras','Anak-anak karang taruna mau main gitar di kedaimu kalau malam. Suaranya lumayan, sudah saya dengar sendiri.'],
 ['s','pemain','Orang yang lewat bisa ikut mampir. Tapi tetangga bagaimana, Bu?'],
 ['s','laras','Itu yang harus kamu pikirkan. Dinding di sini tipis.']],
 c:['Izinkan rutin tiap malam','Coba satu malam saja','Biarkan kedai tetap tenang'],
 r:[[['s','laras','Baik, saya kabari mereka. Kalau ada yang mengetuk pintu saya, saya arahkan ke kamu.']],[['s','laras','Bijaksana. Satu malam dulu, lihat hasilnya.']],[['s','laras','Tidak apa-apa. Ada juga orang yang datang justru karena tenangnya.']]]},
evt_lanjut_musik_keluhan:{t:'Tetangga Tidak Bisa Tidur',l:[
 ['s','laras','Cucu tetangga sebelah baru dua bulan. Sejak ada musik, dia bangun terus tiap malam.'],
 ['s','laras','Mereka sungkan bicara langsung, jadi ceritanya ke saya.'],
 ['s','pemain','Padahal malam-malam itu kedai sedang ramai.','Menatap gitar yang disandarkan di pojok.']],
 c:['Pindahkan ke sore tanpa pengeras suara','Hentikan musiknya','Lanjutkan seperti biasa'],
 r:[[['s','laras','Itu jalan tengah yang baik. Tetangga pasti lega mendengarnya.']],[['s','laras','Terima kasih. Malam ini mereka bisa tidur.']],[['s','laras','Kedainya kedaimu. Tapi tetangga itu lebih lama dari pelanggan, Nak.']]]},
evt_kucing_datang:{t:'Tamu Berkaki Empat',l:[
 ['s','raka','Bro, sejak kapan kamu punya kucing?'],
 ['s','pemain','Aku enggak punya kucing.'],
 ['s','raka','Terus yang tidur di kursi dekat pintu itu siapa? Dia sudah dielus tiga pelanggan.','Menunjuk kucing oranye yang sedang menguap.']],
 c:['Rawat di kedai','Titipkan ke Raka'],
 r:[[['s','raka','Resmi jadi karyawan. Gajinya ikan, ya.']],[['s','raka','Aku? Ya sudah, sini. Kebetulan kamarku sepi.']]]},
evt_lanjut_kucing_meja:{t:'Kucing di Atas Meja',l:[
 ['s','laras','Kucingmu tidur di atas meja lagi. Ada tamu yang pindah kursi karena alergi bulunya.'],
 ['s','raka','Tapi ada juga yang datang cuma buat foto sama dia.'],
 ['s','pemain','Harus ada aturannya, sebelum dia yang mengatur kita.']],
 c:['Buatkan pojok khusus kucing','Biar tinggal di rumah Bu Laras','Biarkan bebas seperti sekarang'],
 r:[[['s','raka','Punya pojok sendiri. Aku saja belum punya.']],[['s','laras','Boleh. Di rumah saya banyak tikusnya.']],[['s','raka','Bos sebenarnya memang dia.']]]},
evt_jamu_wati:{t:'Jamu di Samping Kopi',l:[
 ['s','wati','Kaki saya sudah tidak sekuat dulu untuk keliling. Boleh saya titip beberapa botol jamu di mejamu?'],
 ['s','pemain','Di sebelah kopi, Bu?'],
 ['s','wati','Jamu dan kopi itu sama-sama pahit, sama-sama dicari orang. Mereka akan rukun.']],
 c:['Terima titipan jamunya','Beli beberapa botol untuk hari ini','Tolak dengan halus'],
 r:[[['s','wati','Terima kasih. Bagianmu saya hitung jujur tiap pagi.']],[['s','wati','Ini sudah meringankan bakul saya.']],[['s','wati','Tidak apa-apa. Saya masih bisa jalan, kok.','Mengangkat bakulnya pelan-pelan.']]]},
evt_lanjut_jamu_laris:{t:'Jamu Bu Wati Laris',l:[
 ['s','wati','Botolnya habis sebelum siang, tiga hari berturut-turut. Ada yang tanya, kok raknya kecil sekali.'],
 ['s','pemain','Kalau raknya ditambah, mejaku yang harus mengalah.'],
 ['s','wati','Saya ikut saja. Ini kan rumahmu.']],
 c:['Tambah rak khusus jamu','Tetap satu rak kecil'],
 r:[[['s','wati','Rak sendiri. Almarhum bapaknya anak-anak pasti tertawa melihat ini.']],[['s','wati','Yang kecil begini saja sudah cukup menghidupi.']]]},
evt_reuni_slamet:{t:'Reuni Para Masinis',l:[
 ['s','slamet','Teman-teman saya dari depo lama mau berkumpul. Dua puluh orang, kalau semuanya masih sanggup naik angkot.'],
 ['s','slamet','Pensiunan semua. Kalau boleh, harganya disesuaikan sedikit.','Memegang topinya dengan dua tangan.'],
 ['s','pemain','Berarti seharian meja kita penuh, Pak.']],
 c:['Beri setengah harga','Pakai harga biasa','Traktir gelas pertama'],
 r:[[['s','slamet','Terima kasih. Mereka akan datang tepat waktu. Kami tidak pernah terlambat.']],[['s','slamet','Baik, saya sampaikan. Mungkin yang datang tidak sebanyak itu.']],[['s','slamet','Kamu ini. Nanti mereka mengira saya yang punya kedai.','Tertawa pelan.']]]},
evt_lanjut_reuni_rutin:{t:'Para Masinis Ingin Kembali',l:[
 ['s','slamet','Mereka minta berkumpul lagi. Bukan sekali, tapi rutin.'],
 ['s','slamet','Kata mereka, sejak pensiun baru kali ini ada tempat yang menunggu kedatangan mereka.'],
 ['s','pemain','Kursinya terbatas, Pak. Tapi saya senang mendengarnya.']],
 c:['Sediakan meja tetap untuk mereka','Undang di jam sepi saja'],
 r:[[['s','slamet','Meja tetap. Seperti peron sendiri.']],[['s','slamet','Jam sepi pun jadi. Kami sudah biasa menunggu jadwal.']]]},
evt_lanjut_susu_keluhan:{t:'Keluhan Soal Susu',l:[
 ['s','raka','Bro, ada yang menulis di grup kompleks. Katanya perutnya enggak enak setelah minum kopi susu dari sini.'],
 ['s','pemain','Susu yang malam itu. Harusnya memang kubuang.'],
 ['s','raka','Orang-orang menunggu jawabanmu.']],
 c:['Akui dan ganti rugi','Bilang itu bukan dari kedai'],
 r:[[['s','raka','Berat, tapi jujur. Komentarnya langsung lebih tenang.']],[['s','raka','Hmm. Semoga enggak ada yang menyimpan struknya.']]]}
});
