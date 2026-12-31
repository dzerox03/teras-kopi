/* Persaingan. Tiap pesaing berubah sedikit setiap hari, dan pengaruhnya ke demand() selalu dibatasi.
   S.competitors[k] = {h, q, r, p, m: nilai saat ini, o: hari buka, pr: promo sampai hari, t: tutup sampai hari}.
   S.pasar = [{d, t}] kabar pasar terakhir. */
const PASAR={min:.85,maks:1.06,kuat:.9,kabar:8,promo:7,tutup:45};
const pBuka=k=>!!S.competitors[k]&&S.competitors[k].t<S.day,pesaingBuka=()=>Object.keys(PESAING).filter(pBuka),promoP=k=>S.competitors[k].pr>=S.day;
const hargaP=k=>S.competitors[k].h*(promoP(k)?.8:1);
/* daya tarik; 1 = kedai dengan rating 4,3, mutu 80, harga wajar */
const daya=(h,q,r,p)=>(r/4.3)**2*(q/80)*h**-1.1*(.7+.6*p/100),dayaP=(k,x=S.competitors[k])=>PESAING[k].u*daya(hargaP(k),x.q,x.r,Math.min(100,x.p+(promoP(k)?20:0)));
/* rating pemain sudah dihitung penuh di demand(), jadi di sini pengaruhnya lebih kecil */
const hargaKu=()=>{const l=menus().filter(m=>!S.off[m]);return l.length?l.reduce((a,m)=>a+S.price[m]/MENU[m].price,0)/l.length*(promoKini()=='diskon'?.9:1):1},mutuKu=()=>S.lastQ||80;
const dayaKu=()=>rating()/4.3*Math.sqrt(mutuKu()/80)*hargaKu()**-1.1;
const pangsa=()=>{const l=pesaingBuka().reduce((a,k)=>a+dayaP(k),0),d=dayaKu();return d/(d+l)};
/* pangsa kedai yang biasa saja saat semua pesaing berada di titik tengahnya. Karena dibandingkan dengan ini, dibukanya pesaing baru tidak langsung memotong pelanggan */
const pangsaWajar=()=>1/(1+pesaingBuka().reduce((a,k)=>{const P=PESAING[k];return a+P.u*daya(P.h,P.q,P.r,P.p)},0));
const pasarF=()=>pesaingBuka().length?clamp(1+PASAR.kuat*(pangsa()-pangsaWajar()),PASAR.min,PASAR.maks):1;
const kabarPasar=t=>{S.pasar=[...S.pasar,{d:S.day,t}].slice(-PASAR.kabar)};
/* satu hari di pasar, dipanggil sekali tiap pagi termasuk saat melewati hari */
function hariPasar(){if(S.ch<3)return;const f=pasarF();for(const k in PESAING){const P=PESAING[k];let x=S.competitors[k];
  if(!x){if(P.y()){S.competitors[k]={h:P.h,q:P.q,r:P.r,p:P.p,m:P.m,o:S.day,pr:0,t:0};kabarPasar(`${P.n} buka di dekat kedaimu.`)}continue}
  if(x.t>=S.day)continue;if(x.t&&x.t==S.day-1){x.t=0;x.m=P.m*.8;kabarPasar(`${P.n} buka lagi.`)}
  const geser=(a,b,s)=>clamp((b-a)*.03+rnd(-s,s)*.8,-s,s);
  x.q=clamp(x.q+geser(x.q,P.q,1),P.q-10,P.q+10);x.h=clamp(x.h+geser(x.h,P.h,.006),P.h*.9,P.h*1.1);x.p=clamp(x.p+geser(x.p,P.p,2),0,100);x.r=clamp(x.r+clamp((P.r+(x.q-P.q)*.03-x.r)*.05,-.02,.02),P.r-.4,Math.min(5,P.r+.4));
  /* kedaimu yang kuat menggerus modal mereka; promo juga memakan modal */
  x.m=clamp(x.m+.25-(f-1)*8+rnd(-.5,.5)-(promoP(k)?2.5:0),0,100);
  if(x.m<=5){x.t=S.day+PASAR.tutup;x.pr=0;kabarPasar(`${P.n} kehabisan modal dan tutup sementara.`)}
  else if(!promoP(k)&&S.day-x.pr>14&&S.day-x.o>14&&x.m>=30&&Math.random()<(f>1?.05:.02)){x.pr=S.day+PASAR.promo-1;kabarPasar(`${P.n} memotong harga 20% sampai hari ${x.pr}.`)}}}
/* sebab terbesar posisi kedai saat ini, untuk ditampilkan */
function sebabPasar(){const f=pasarF(),l=[],pr=pesaingBuka().filter(promoP),h=hargaKu(),q=mutuKu(),r=rating();
 if(pr.length)l.push([-1,`${pr.map(k=>PESAING[k].n).join(' dan ')} sedang promo`]);if(h>1.05)l.push([-1,'hargamu di atas harga wajar']);if(h<.95)l.push([1,'hargamu di bawah harga wajar']);if(q<76)l.push([-1,'mutu kemarin di bawah 80']);if(q>=84)l.push([1,'mutu seduhanmu tinggi']);if(r<4.1)l.push([-1,'ratingmu masih rendah']);if(r>=4.5)l.push([1,'ratingmu tinggi']);
 const s=f>=1?1:-1;return l.filter(x=>x[0]==s).map(x=>x[1])}
