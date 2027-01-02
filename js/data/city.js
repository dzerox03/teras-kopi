/* Aktivitas kota: jadwal, stan bazar dan festival. Dimuat sebelum skrip utama; aturannya ada di js/systems/city.js. */
/* Acara jatuh pada hari geser, geser + tiap, geser + 2 x tiap, dan seterusnya, jadi jadwalnya selalu bisa diketahui. ch = babak paling awal.
   s = besar acara, hari = lama pengaruhnya ke jumlah pelanggan, f = pengali tambahan pelanggan */
const AGENDA={
 bazar:{n:'Bazar Komunitas',ch:2,tiap:30,geser:12,s:1,hari:14,f:1,x:'Warga berkumpul di lapangan kelurahan. Stannya murah dan pengunjungnya tetangga sendiri.'},
 festival:{n:'Festival Kopi Kota',ch:3,tiap:60,geser:40,s:2.2,hari:20,f:1.4,x:'Ribuan pencinta kopi datang ke alun-alun. Biayanya besar, tetapi namamu dilihat seluruh kota.'}};
/* b = biaya dan jual = penjualan pada nilai 85, dalam bagian omzet kopi sehari. sv = nilai persiapan, g = tambahan pelanggan pada nilai 85, dg = reputasi digital, sibuk = pelanggan kedai pada hari acara */
const STAN={
 sederhana:{n:'Meja lipat',b:.15,jual:.2,sv:45,g:.02,dg:1,sibuk:1},
 lengkap:{n:'Stan lengkap',b:.35,jual:.45,sv:75,g:.035,dg:3,sibuk:.95},
 besar:{n:'Stan besar',b:.7,jual:.85,sv:100,g:.05,dg:5,sibuk:.85}};
const KOTA={daftar:10,riwayat:10,lulus:60,bagus:85};
