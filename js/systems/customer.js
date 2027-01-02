/* Loyalitas pelanggan tetap. Dimuat sebelum skrip utama; isinya hanya aturan, tanpa tampilan.
   S.tetap[k]: h = keakraban (membuka cerita), n = jumlah kunjungan, d = hari terakhir datang,
   l = loyalitas 0-100, r = riwayat kunjungan terakhir [{d: hari, n: naik turunnya, a: [alasan]}].
   Loyalitas hanya berubah saat pelanggan benar-benar datang, jadi melewati hari tidak menurunkannya. */
const LOYAL={awal:40,riwayat:5,mahal:1.1,murah:.93,maks:.06,min:-.05};
/* tingkat dari bawah: batas loyalitas, nama, pengaruh ke jumlah pelanggan, jeda minimal antarkunjungan (hari), tip */
const TINGKAT=[{b:0,n:'Kecewa',f:-.01,j:3,tip:0},{b:20,n:'Kenalan',f:0,j:1,tip:0},{b:45,n:'Langganan',f:.005,j:1,tip:0},{b:75,n:'Setia',f:.01,j:1,tip:.05}];
/* yang paling diperhatikan tiap orang; pengaruhnya dua kali lipat */
const PEKA={fajar:'tunggu',slamet:'harga',rini:'mutu',togar:'tunggu',wati:'harga',mira:'mutu'},PEKAN={mutu:'rasa',harga:'harga',tunggu:'lamanya menunggu'};
const loyalAwal=h=>Math.min(90,LOYAL.awal+Math.max(0,h)*4);
const loyal=k=>S.tetap[k]?.l??LOYAL.awal,tingkat=k=>TINGKAT.filter(t=>loyal(k)>=t.b).pop();
/* nilai satu kunjungan. score = mutu 0-100, cocok = pesanan persis, harga = harga dibanding harga wajar, p = sisa kesabaran (null kalau antrean tidak diukur) */
function nilaiKunjungan(k,{score,cocok,harga,p}){const a=[];let n=0;const tambah=(jenis,v,teks)=>{if(!v)return;n+=PEKA[k]==jenis?v*2:v;a.push(teks)};
 if(cocok)tambah('mutu',5,'pesanannya persis');else if(score>=80)tambah('mutu',3,'mutunya bagus');else if(score>=65)tambah('mutu',1,'rasanya lumayan');else if(score>=50)tambah('mutu',-2,'rasanya kurang');else tambah('mutu',-5,'rasanya mengecewakan');
 if(harga>LOYAL.mahal)tambah('harga',-Math.min(6,Math.ceil((harga-1)*15)),'harganya mahal');else if(harga<=LOYAL.murah)tambah('harga',1,'harganya murah');
 if(p!=null)if(p<.3)tambah('tunggu',-3,'menunggu lama');else if(p>=.7)tambah('tunggu',1,'dilayani cepat');
 if(n>0)n+=sapaF();
 return{n,a}}
const orang=k=>S.tetap[k]=S.tetap[k]||{h:0,n:0,d:0,l:LOYAL.awal,r:[]};
/* datang = false untuk perubahan dari kejadian, bukan kunjungan */
function ubahLoyal(k,n,a,datang=true){const x=orang(k),l=Math.round(Math.min(100,Math.max(0,x.l+n)));n=l-x.l;x.l=l;x.r=[...x.r,{d:S.day,n,a}].slice(-LOYAL.riwayat);if(datang){x.d=S.day;delete x.u;if(n>0)lapor({j:'loyal',n})}return n}
/* pelanggan tetap yang pulang tanpa dilayani */
function kecewaTamu(o,sebab){if(!o.id)return;const v={tolak:[-5,'pesanannya ditolak'],tunggu:[PEKA[o.id]=='tunggu'?-12:-8,'pulang karena terlalu lama menunggu'],tutup:[-5,'kedai tutup sebelum dilayani']}[sebab];ubahLoyal(o.id,v[0],[v[1]]);if(cekBerhenti(o.id))toast(TETAP[o.id].n+' berhenti datang')}
/* yang setia mengajak teman, yang kecewa bercerita ke orang lain. Dibatasi supaya bukan jalan pintas mencari uang */
const loyalF=()=>1+Math.min(LOYAL.maks,Math.max(LOYAL.min,Object.keys(S.tetap).filter(k=>S.tetap[k].r.length||S.tetap[k].n).reduce((a,k)=>a+tingkat(k).f,0)));
/* jeda antarkunjungan: yang kecewa datang lebih jarang tetapi selalu bisa kembali. Peluang datangnya ada di routine.js */
const siapMampir=k=>S.day-(S.tetap[k]?.d??-9)>tingkat(k).j;
