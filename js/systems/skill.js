/* Kemampuan pemain: empat jalur, tiga langkah tiap jalur. Dimuat sebelum skrip utama; tampilannya ada di js/ui/business.js.
   S.playerSkills[jalur] = banyaknya langkah yang sudah diambil (0-3), S.skillD = hari terakhir diatur ulang.
   Poin dihitung dari babak dan pencapaian, tidak disimpan, jadi tidak bisa dikumpulkan berulang-ulang.
   Paling banyak 10 poin untuk 16 poin isi pohon, sehingga pemain selalu memilih. */
const KEMAMPUAN={
 barista:{n:'Barista',d:'Untuk yang suka menyeduh sendiri',l:[
  {n:'Tangan Stabil',b:1,x:'Mutu seduhanmu sendiri +4'},
  {n:'Resep Matang',b:1,x:'Mutu minuman buatan staf +3',ch:3},
  {n:'Dua Tangan Cekatan',b:2,x:'Kamu sanggup membuat 14 gelas lebih banyak per hari',ch:3}]},
 manajemen:{n:'Manajemen',d:'Untuk yang mengandalkan tim',l:[
  {n:'Stok Rapi',b:1,x:'Susu tahan 2 hari lebih lama dan servis mesin 25% lebih murah',ch:2},
  {n:'Pemimpin Tim',b:1,x:'Staf lebih lambat lelah dan pelatihan menambah 8 skill, bukan 6',ch:3},
  {n:'Alur Kerja',b:2,x:'Staf sanggup membuat 8% gelas lebih banyak',ch:3}]},
 negosiasi:{n:'Negosiasi',d:'Untuk yang menjaga biaya',l:[
  {n:'Langganan Pemasok',b:1,x:'Harga biji kopi −6%'},
  {n:'Sewa Bersahabat',b:1,x:'Biaya tetap kedai utama −6%',ch:2},
  {n:'Kontrak Panjang',b:2,x:'Harga susu, gula aren, dan kemasan −12%',ch:2}]},
 pemasaran:{n:'Pemasaran',d:'Untuk yang mengejar pelanggan',l:[
  {n:'Hafal Nama',b:1,x:'Loyalitas pelanggan tetap naik 1 lebih banyak tiap kunjungan yang memuaskan'},
  {n:'Hemat Promosi',b:1,x:'Biaya promosi −40%',ch:3},
  {n:'Kabar Menyebar',b:2,x:'Pelanggan +4%',ch:3}]}};
const SKILLR={biaya:.4,jeda:30};
const langkah=j=>S.playerSkills[j]||0,bisa=(j,n)=>langkah(j)>=n;
const poinTotal=()=>S.ch-1+Math.floor(Object.keys(S.achievements).length/2);
const poinPakai=()=>Object.keys(KEMAMPUAN).reduce((a,j)=>a+KEMAMPUAN[j].l.slice(0,langkah(j)).reduce((x,l)=>x+l.b,0),0),poinSisa=()=>Math.max(0,poinTotal()-poinPakai());
const skillBuka=(j)=>{const l=KEMAMPUAN[j]?.l[langkah(j)];return !!l&&S.phase=='prep'&&(l.ch||1)<=S.ch&&poinSisa()>=l.b};
const adaSkill=()=>Object.keys(KEMAMPUAN).some(skillBuka);
function ambilSkill(j){if(!skillBuka(j))return false;S.playerSkills[j]=langkah(j)+1;return true}
const biayaUlang=()=>uang(SKILLR.biaya),bisaUlang=()=>S.phase=='prep'&&poinPakai()>0&&S.cash>=biayaUlang()&&!(S.skillD&&S.day-S.skillD<SKILLR.jeda);
function ulangSkill(){if(!bisaUlang())return false;const c=biayaUlang();S.cash-=c;S.mon.oth+=c;S.playerSkills={};S.skillD=S.day;return true}
/* pengaruhnya, dipakai di tempat masing-masing */
const tangan=()=>HANDS+(bisa('barista',3)?14:0),mutuSendiri=()=>bisa('barista',1)?4:0,mutuStaf=()=>(bisa('barista',2)?3:0)+(punya('sekolah')?2:0);
const umurSusu=()=>bisa('manajemen',1)?6:4,biayaServis=()=>Math.round(CH[S.ch].svc*(bisa('manajemen',1)?.75:1));
const lelah=()=>bisa('manajemen',2)?7:9,naikLatih=()=>bisa('manajemen',2)?8:6,alurF=()=>bisa('manajemen',3)?1.08:1;
const bijiF=()=>(bisa('negosiasi',1)?.94:1)*(punya('kebun')?.92:1),bahanF=()=>bisa('negosiasi',3)?.88:1;
const tetapUtama=()=>CH[S.ch].fix.map(([n,v])=>[n,bisa('negosiasi',2)?Math.round(v*.94):v]).concat(rawatRoast()?[['Perawatan alat roastery',rawatRoast()]]:[]);
const sapaF=()=>bisa('pemasaran',1)?1:0,hematPromo=()=>bisa('pemasaran',2)?.6:1,kabarF=()=>(bisa('pemasaran',3)?1.04:1)*(punya('panggung')?1.05:1);
