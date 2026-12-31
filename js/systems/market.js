/* Tren minuman, promosi pemain, dan reputasi digital. Semuanya mulai di Babak 3.
   S.tren = {id, d: hari terakhir} atau null, S.trenN = hari tren berikutnya boleh muncul.
   S.promo = {id, d: hari terakhir} atau null; hanya satu promosi berjalan, dan tiap jenis istirahat dulu setelah selesai (S.promoC[id] = hari boleh lagi).
   S.digital = reputasi digital 0-100. */
/* k = tanda menu di MENU yang diminati, l = tanda menu yang ditinggalkan */
const TREN={
 susu:{n:'Kopi susu',k:'milk',l:'spec',x:'Kopi susu sedang ramai di media sosial.'},
 manual:{n:'Manual brew',k:'spec',l:'milk',x:'Orang-orang sedang penasaran dengan kopi seduh manual.'},
 dingin:{n:'Minuman dingin',k:'cold',l:'hot',x:'Minuman dingin sedang dicari di mana-mana.'},
 panas:{n:'Minuman panas',k:'hot',l:'cold',x:'Ngopi panas sambil duduk lama sedang disukai lagi.'}};
const TRENF={naik:1.18,turun:.92};
const trenKini=()=>S.tren&&S.tren.d>=S.day?TREN[S.tren.id]:null;
const trenF=m=>{const T=trenKini();return !T?1:MENU[m][T.k]?TRENF.naik:MENU[m][T.l]?TRENF.turun:1};
/* b = biaya dalam bagian omzet kopi sehari, h = lama (hari), j = istirahat setelah selesai (hari), y = syarat */
const PROMO={
 brosur:{n:'Sebar brosur',b:.2,h:5,j:7,x:()=>'Pelanggan +8%',f:()=>1.08},
 konten:{n:'Konten media sosial',b:.25,h:6,j:8,x:()=>`Pelanggan ${persenF(kontenF())}, mengikuti reputasi digital. Reputasi digital +4 kalau mutu kemarin minimal 75, atau −4 kalau di bawahnya`,f:()=>kontenF(),m:()=>ubahDigital(S.lastQ>=75?4:-4)},
 diskon:{n:'Potong harga 10%',b:0,h:5,j:9,x:()=>`Pelanggan ${persenF(diskonF())}${adaPromoLawan()?' karena pesaing juga sedang promo':', atau +25% saat pesaing sedang promo'}. Untung per gelas berkurang`,f:()=>diskonF()},
 cicip:{n:'Cicip gratis menu tren',b:.25,h:7,j:7,x:()=>trenKini()?`Peminat ${trenKini().n.toLowerCase()} +20% selama trennya masih ada`:'Hanya bisa saat ada tren',f:()=>1,y:()=>!!trenKini()}};
const kontenF=()=>1.03+.08*S.digital/100,adaPromoLawan=()=>pesaingBuka().some(promoP),diskonF=()=>adaPromoLawan()?1.25:1.12;
const promoKini=()=>S.promo&&S.promo.d>=S.day?S.promo.id:null;
const digitalF=()=>S.ch>2?1+(S.digital-50)/50*.03:1;
/* pengaruh ke jumlah pelanggan kedai utama */
const promoF=()=>(promoKini()?PROMO[promoKini()].f():1)*digitalF(),cicipF=m=>promoKini()=='cicip'&&trenKini()&&MENU[m][trenKini().k]?1.2:1;
const potongan=p=>promoKini()=='diskon'?Math.round(p*.9/500)*500:p;
const ubahDigital=n=>{S.digital=clamp(S.digital+n,0,100)};
const promoBisa=id=>S.ch>2&&S.phase=='prep'&&!promoKini()&&(S.promoC[id]||0)<=S.day&&(!PROMO[id].y||PROMO[id].y())&&S.cash>=promoBiaya(id),promoBiaya=id=>PROMO[id].b?Math.round(uang(PROMO[id].b)*hematPromo()):0;
function mulaiPromo(id){if(!promoBisa(id))return false;const P=PROMO[id],c=promoBiaya(id);S.cash-=c;S.mon.oth+=c;S.promo={id,d:S.day+P.h-1};S.promoC[id]=S.day+P.h+P.j;P.m?.();return true}
/* satu hari, dipanggil sekali tiap pagi termasuk saat melewati hari. Reputasi digital bergerak pelan mengikuti rating dan mutu kemarin */
function hariTren(){if(S.ch<3)return;
 if(S.lastQ){const t=clamp(50+(rating()-4.2)*40+(S.lastQ-80)*.8,0,100);ubahDigital(clamp((t-S.digital)*.08,-1,1)-(S.lostY>1?1:0))}
 if(S.promo&&S.promo.d<S.day){kabarPasar(`${PROMO[S.promo.id].n} selesai.`);S.promo=null}
 if(S.tren&&S.tren.d<S.day){kabarPasar(`Tren ${TREN[S.tren.id].n.toLowerCase()} mereda.`);S.trenL=S.tren.id;S.tren=null;S.trenN=S.day+ri(8,16)}
 if(!S.trenN)S.trenN=S.day+ri(5,10);
 if(!S.tren&&S.day>=S.trenN){const id=pick(Object.keys(TREN).filter(k=>k!=S.trenL));S.tren={id,d:S.day+ri(8,12)};kabarPasar(TREN[id].x)}}
