/* Roastery: lot biji mentah. Dimuat sebelum skrip utama; aturannya ada di js/systems/roastery.js. */
/* Lot biji mentah. g = asal, h = harga dibanding biji reguler, q = mutu, dx = pergeseran rasa [body, asam, manis, pahit],
   cc = tambahan cacat, ms = [hari mulai, lama] di dalam putaran 120 hari; tanpa ms berarti selalu ada. Biji reguler tidak ditulis di sini. */
const LOT={
 gayo_natural:{g:'gayo',n:'Gayo Natural',v:'Varietas Ateng, dijemur bersama buahnya',h:1.3,q:4,dx:[.4,-.8,1.4,-.2],cc:0,ms:[10,30],x:'Manis seperti buah matang'},
 gayo_abyssinia:{g:'gayo',n:'Gayo Abyssinia',v:'Varietas Abyssinia, proses basah penuh',h:1.2,q:3,dx:[-.4,1,.6,-.3],cc:0,ms:[70,30],x:'Asam cerah dan bersih'},
 toraja_tipika:{g:'toraja',n:'Toraja Typica',v:'Varietas Typica, proses basah penuh',h:1.25,q:4,dx:[0,.6,1,-.4],cc:0,ms:[40,30],x:'Lembut, manis, sedikit floral'},
 toraja_giling:{g:'toraja',n:'Toraja Giling Basah',v:'Campuran varietas, digiling saat masih lembap',h:.88,q:-2,dx:[.8,-.9,-.2,.5],cc:.01,x:'Lebih murah, tebal dan membumi'},
 robusta_madu:{g:'robusta',n:'Temanggung Madu',v:'Robusta petik merah, proses madu',h:1.25,q:4,dx:[-.5,.4,1.3,-1.4],cc:0,ms:[25,30],x:'Jauh lebih manis dan tidak terlalu pahit'},
 robusta_curah:{g:'robusta',n:'Temanggung Curah',v:'Robusta petik campur, tidak disortir',h:.72,q:-5,dx:[.2,-.3,-.6,.8],cc:.03,x:'Paling murah, tetapi mutunya turun'}};
const MENTAH={gayo:'Arabica Gayo',toraja:'Arabica Toraja',robusta:'Robusta Temanggung'};
/* kap = kg muat gudang, karung = ukuran beli dan potongannya, awet = hari sebelum mutu biji mentah turun */
const GUDANG={kap:60,karung:[[10,1],[30,.95]],putaran:120,awet:120};
/* Lama pengembangan: waktu antara first crack dan biji diturunkan. man = menu manual dan signature, su = menu susu, sst = tambahan susut, dx = pergeseran rasa */
const PV={singkat:{n:'Singkat',man:2,su:-2,sst:0,dx:[-.2,.5,.1,-.4],x:'Lebih cerah. Menu manual dan signature +2, menu susu −2.'},
 sedang:{n:'Sedang',man:0,su:0,sst:0,dx:[0,0,0,0],x:'Seimbang untuk semua menu.'},
 panjang:{n:'Panjang',man:-2,su:2,sst:.01,dx:[.4,-.5,0,.4],x:'Lebih tebal. Menu susu +2, menu manual −2, susut +1%.'}};
/* Cek mutu. min = nilai batch terendah yang boleh masuk stok. Batch yang ditolak dijual sebagai biji curah.
   sampel = biaya per batch, buruk = peluang batch tidak rata, besar = kg mulai sulit rata, riwayat = jumlah batch yang dicatat */
const QC={aturan:{semua:{n:'Terima semua',min:0},layak:{n:'Minimal 75',min:75},ketat:{n:'Minimal 84',min:84}},sampel:15000,curah:.55,buruk:.06,besar:10,riwayat:20};
/* Alat roastery. c = harga, r = perawatan per bulan. Dijual lagi laku separuh harga */
const ALATR={
 sensor:{n:'Pencatat suhu',c:8e6,r:100000,x:'Hasil Budi lebih seragam.'},
 sortir:{n:'Mesin sortir warna',c:12e6,r:200000,x:'Cacat turun 1%, dan batch tidak rata jauh lebih jarang.'},
 sejuk:{n:'Gudang sejuk',c:9e6,r:150000,x:'Gudang biji mentah muat 150 kg, dan bijinya awet dua kali lebih lama.'},
 drum:{n:'Drum 15 kg',c:22e6,r:600000,x:'Kapasitas Budi +10 kg per hari, dan batch besar tetap rata. Batch di bawah 4 kg justru lebih sulit rata.'}};
/* Rak kemasan 250 g di kedai. hr = harga dasar dibanding harga biji pemasok, kem = biaya kantong, laku = bungkus per hari pada mutu 86 dan rating 4,3 */
const RAK={g:250,hr:1.5,kem:3000,laku:9,harga:{ramah:{n:'Ramah',h:.85,p:1.45},biasa:{n:'Biasa',h:1,p:1},premium:{n:'Premium',h:1.25,p:.6}}};
/* Kontrak kirim biji tiap 7 hari. k = kg, min = nilai mutu stok terendah, f = harga dibanding harga biji pemasok, drum = butuh Drum 15 kg */
const KLIEN={
 kantin:{n:'Kantin Kampus Hijau',b:'robusta',k:8,min:70,f:1.05,x:'Yang penting stabil dan murah.'},
 senja:{n:'Kedai Senja',b:'blend',k:6,min:75,f:1.06,x:'Kedai kecil yang belum punya mesin sangrai.'},
 rintisan:{n:'Kantor Rintisan Lokal',b:'blend',k:10,min:82,f:1.1,x:'Dapur kantornya buka sampai malam.'},
 oleh:{n:'Toko Oleh-oleh Bu Sri',b:'toraja',k:6,min:83,f:1.06,x:'Dijual kepada wisatawan.'},
 melati:{n:'Hotel Melati',b:'gayo',k:5,min:86,f:1.12,x:'Sarapan hotelnya terkenal.'},
 nusa:{n:'Jaringan Hotel Nusa',b:'blend',k:30,min:84,f:1.04,drum:1,x:'Partai besar untuk empat hotel.'},
 kolektor:{n:'Importir Kopi Singapura',b:'gayo',k:20,min:90,f:1.3,drum:1,x:'Hanya mau biji istimewa.'}};
/* maks = kontrak berjalan, putaran = hari sebelum tawaran berganti, gagal = kali gagal sebelum diputus */
const KONTR={maks:3,putaran:12,jeda:7,gagal:2,rugi:.04,putus:.06,lunas:.04};
