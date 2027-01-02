/* Rutinitas pelanggan tetap: siapa yang mampir hari ini dan alasannya. Dimuat sebelum skrip utama; isinya hanya aturan, tanpa tampilan.
   S.tamu = yang mampir hari ini. S.kabarT[k] = {y: 1 datang atau 0 absen, t: alasan}; yang absen dicatat hanya kalau hari ini seharusnya harinya atau ada sebab yang bisa diperbaiki pemain. */
const RUTIN={biasa:.85,lain:.25,min:.05,maks:.95,lama:8};
const harinya=(k,d=S.day)=>{const h=HIDUP[k].hr;return typeof h=='function'?h(d):h.includes((d-1)%7)};
/* hal yang mengubah niat datang: [pengali, alasan, bisa diperbaiki pemain]. Yang peka harga lebih mudah terpengaruh harga dan promo */
function pengaruhTamu(k){const m=TETAP[k].m,l=[],h=priceNow(m)/MENU[m].price,pk=PEKA[k]=='harga';
 if(h>LOYAL.mahal)l.push([pk?.5:.75,`${MENU[m].n} terasa mahal`,1]);else if(h<=LOYAL.murah)l.push([pk?1.4:1.15,'Harganya sedang ramah']);
 if(rating()<3.5)l.push([PEKA[k]=='mutu'?.55:.75,'Mendengar ulasan yang kurang enak',1]);
 if(adaPromoLawan())l.push([pk?.7:.9,'Mencoba promo kedai sebelah']);
 const T=trenKini();if(T&&MENU[m][T.k])l.push([1.2,`${T.n} sedang ramai`]);
 return l}
/* peluang datang hari ini. Yang sudah lama tidak mampir hampir pasti datang, supaya tidak ada yang hilang karena nasib */
function peluangTamu(k,l=pengaruhTamu(k)){const x=S.tetap[k];if(x?.u<=S.day)return 1;if(jarang(k))return S.day-x.d>=14?.5:0;const p=(harinya(k)?RUTIN.biasa:RUTIN.lain)*(.7+loyal(k)/200)*l.reduce((a,x)=>a*x[0],1);return clamp(x?.n&&S.day-x.d>=RUTIN.lama?Math.max(p,.8):p,RUTIN.min,RUTIN.maks)}
function pilihTamu(){S.kabarT={};if(S.day<3)return[];const datang=[],bisa=[];
 for(const k of tetapBuka()){cobaLagi(k);const m=TETAP[k].m;if(S.off[m]||!menus().includes(m)||!siapMampir(k)||berhenti(k))continue;bisa.push(k);const l=pengaruhTamu(k),h=harinya(k)&&!jarang(k);
  if(Math.random()<peluangTamu(k,l)){const baik=l.filter(x=>x[0]>1)[0],lama=S.tetap[k]?.n&&S.day-S.tetap[k].d>=RUTIN.lama;const u=S.tetap[k]?.u<=S.day;datang.push([k,Math.random()+(u?2:h?.5:0),u?'Mau memberi kedaimu kesempatan lagi':h?HIDUP[k].ya:lama?'Sudah lama tidak mampir':baik?baik[1]:'Kebetulan lewat'])}
  else if(S.tetap[k]?.n){const buruk=l.filter(x=>x[0]<1).sort((a,b)=>a[0]-b[0])[0];if(h||buruk?.[2])S.kabarT[k]={y:0,t:buruk?buruk[1]:pick(HIDUP[k].tdk)}}}
 const l=datang.sort((a,b)=>b[1]-a[1]).slice(0,S.ch>1?2:1).map(x=>{S.kabarT[x[0]]={y:1,t:x[2]};return x[0]}),t=ajakTeman(l,bisa);if(t){l.push(t[0]);S.kabarT[t[0]]={y:1,t:t[1]}}return l}
/* hujan deras: yang bekerja atau berjalan di luar lebih sering batal, tetapi selalu tersisa satu orang */
function hujanTamu(){for(const k of[...S.tamu])if(S.tamu.length>1&&Math.random()<HIDUP[k].hujan){S.tamu=S.tamu.filter(x=>x!=k);S.kabarT[k]={y:0,t:'Tertahan hujan deras'}}}
/* ---- saat hari dilewati: pelanggan tetap dilayani sesuai SOP. Loyalitas bisa naik sampai batas maks tetapi tidak turun,
   dan keakraban berhenti satu langkah sebelum cerita berikutnya, jadi ceritanya tetap menunggu pemain membuka kedai sendiri.
   mutu[m] = mutu rata-rata menu m hari itu. Mengembalikan siapa saja yang mampir. ---- */
const LEWAT={maks:74};
function tamuLewat(mutu){return S.tamu.filter(k=>{const T=TETAP[k],q=mutu[T.m];if(q==null)return false;
 const x=orang(k),pas=q>=80&&bijiCocok(T.t).includes(defBean(T.m))&&priceNow(T.m)/MENU[T.m].price<=LOYAL.mahal,n=pas&&x.l<LEWAT.maks?1:0;
 x.n++;x.d=S.day;delete x.u;if(pas)x.h=Math.max(x.h,Math.min(x.h+1,ambang(k)-1));x.l+=n;
 const c={d:S.day,n,a:[pas?'dilayani sesuai SOP, rasanya pas':'dilayani sesuai SOP'],s:1};if(x.r[x.r.length-1]?.s)x.r[x.r.length-1]=c;else x.r=[...x.r,c].slice(-LOYAL.riwayat);return true})}
