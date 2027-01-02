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
 sensor:{n:'Pencatat suhu',c:12e6,r:150000,x:'Hasil Budi lebih seragam.'},
 sortir:{n:'Mesin sortir warna',c:20e6,r:350000,x:'Cacat turun 1%, dan batch tidak rata jauh lebih jarang.'},
 sejuk:{n:'Gudang sejuk',c:14e6,r:250000,x:'Gudang biji mentah muat 150 kg, dan bijinya awet dua kali lebih lama.'},
 drum:{n:'Drum 15 kg',c:32e6,r:900000,x:'Kapasitas Budi +10 kg per hari, dan batch besar tetap rata. Batch di bawah 4 kg justru lebih sulit rata.'}};
