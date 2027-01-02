/* Aktivitas kota: jadwal, stan bazar dan festival. Dimuat sebelum skrip utama; aturannya ada di js/systems/city.js. */
/* Acara jatuh pada hari geser, geser + tiap, geser + 2 x tiap, dan seterusnya, jadi jadwalnya selalu bisa diketahui. ch = babak paling awal.
   s = besar acara, hari = lama pengaruhnya ke jumlah pelanggan, f = pengali tambahan pelanggan,
   j = jenis: kosong untuk stan, barista atau menu untuk lomba */
const AGENDA={
 bazar:{n:'Bazar Komunitas',ch:2,tiap:30,geser:12,s:1,hari:14,f:1,x:'Warga berkumpul di lapangan kelurahan. Stannya murah dan pengunjungnya tetangga sendiri.'},
 festival:{n:'Festival Kopi Kota',ch:3,tiap:60,geser:40,s:2.2,hari:20,f:1.4,x:'Ribuan pencinta kopi datang ke alun-alun. Biayanya besar, tetapi namamu dilihat seluruh kota.'},
 lombamenu:{n:'Lomba Menu Kota',j:'menu',ch:3,tiap:60,geser:25,b:.15,x:'Juri mencicipi satu menu dari tiap kedai.'},
 barista:{n:'Kompetisi Barista',j:'barista',ch:3,tiap:60,geser:55,b:.15,x:'Tiap peserta menyeduh tiga gelas di depan juri.'}};
/* b = biaya dan jual = penjualan pada nilai 85, dalam bagian omzet kopi sehari. sv = nilai persiapan, g = tambahan pelanggan pada nilai 85, dg = reputasi digital, sibuk = pelanggan kedai pada hari acara */
const STAN={
 sederhana:{n:'Meja lipat',b:.15,jual:.2,sv:45,g:.015,dg:1,sibuk:1},
 lengkap:{n:'Stan lengkap',b:.35,jual:.45,sv:75,g:.025,dg:3,sibuk:.95},
 besar:{n:'Stan besar',b:.7,jual:.85,sv:100,g:.04,dg:5,sibuk:.85}};
const KOTA={daftar:10,riwayat:10,lulus:60,bagus:85};
/* Lomba. Lawan: [nama, nilai dasar]; nilainya bergeser sampai 4 angka tiap lomba dan naik 1 tiap lomba berikutnya, paling banyak 5 */
const LAWAN=[['Arga, Kedai Pelabuhan',69],['Nindya, Kopi Stasiun',79],['Bram, Lab Seduh',88]];
/* hadiah menurut peringkat: u = bagian omzet sehari, r = reputasi, d = reputasi digital, f = tambahan pelanggan (barista) atau peminat menunya (menu) */
const HADIAHL=[{u:1,r:.08,d:8,f:{barista:1.05,menu:1.35}},{u:.5,r:.04,d:4,f:{barista:1.02,menu:1.15}},{u:.2,r:0,d:2}],LOMBA={hari:20,gelas:3};
/* Petani datang bergiliran: hari geser + n x tiap, menginap selama lama hari. h = potongan harga biji asalnya per tingkat hubungan, maks = tingkat tertinggi, musim = tambahan hari jual lot musiman mulai tingkat 3 */
const TANI={ch:3,tiap:45,geser:33,lama:5,h:.015,maks:5,musim:15},PETANI={
 gayo:{n:'Pak Win',a:'Takengon',k:'Hujan datang terlambat tahun ini, tetapi bunga kopinya lebat.'},
 toraja:{n:'Ibu Tandi',a:'Toraja Utara',k:'Kami baru membangun rumah jemur, jadi bijinya tidak lagi kena hujan.'},
 robusta:{n:'Pak Warno',a:'Temanggung',k:'Anak saya sekarang mau ikut memetik. Katanya, kopinya sudah punya nama.'}};
/* b = biaya dalam bagian omzet sehari, t = tingkat hubungan */
const SAMBUT={jamu:{n:'Jamu dan dengarkan',b:.1,t:1},dukung:{n:'Bantu alat pascapanen',b:.35,t:2}};
/* Kegiatan warga. p = kepedulian, k = pelanggan tetap yang ikut kalau sudah Langganan, sibuk = pelanggan kedai hari itu */
const WARGA={jeda:10,ikut:45},KEGIATAN={
 kelas:{n:'Kelas seduh gratis',b:.12,p:1,sibuk:.9,k:'mira',x:'Loyalitas pelanggan tetap +2',f:()=>semuaLoyal(2,'ikut kelas seduhmu')},
 bersih:{n:'Kerja bakti kampung',b:.05,p:1,sibuk:.85,k:'togar',x:'Moral staf +4',f:()=>moralAll(4)},
 dapur:{n:'Kopi untuk ruang jaga',b:.2,p:2,sibuk:1,k:'fajar',x:'Reputasi +0,03',f:()=>rep(.03)},
 lansia:{n:'Pagi bersama lansia',b:.2,p:2,sibuk:.95,k:'slamet',x:'Reputasi digital +3',f:()=>{if(S.ch>2)ubahDigital(3)}}};
/* m = kepedulian minimal, f = pengali pelanggan */
const PEDULI=[{m:0,n:'Warung biasa',f:1},{m:5,n:'Tetangga baik',f:1.01},{m:12,n:'Kebanggaan warga',f:1.015},{m:22,n:'Jantung kota',f:1.02}];
