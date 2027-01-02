/* Aktivitas kota: kalender acara dan stan. Dimuat sebelum skrip utama; tampilannya ada di js/ui/city.js.
   S.kota.ikut[id] = {d: hari acara, m: menu, p: kunci STAN, u: omzet sehari saat mendaftar}; S.kota.log = riwayat [{id, d, s: nilai, u: untung, t: kabar}].
   Hasilnya dihitung dari pilihan pemain tanpa angka acak, jadi nilai yang ditampilkan sebelum acara sama dengan hasilnya kalau tidak ada yang berubah. */
const kotaAwal=()=>({ikut:{},log:[]});
const jadwalKe=(id,d=S.day)=>{const A=AGENDA[id];return A.geser+A.tiap*Math.max(0,Math.ceil((d-A.geser)/A.tiap))},urutanKe=(id,d)=>Math.round((d-AGENDA[id].geser)/AGENDA[id].tiap);
/* tema tiap acara memakai daftar tren yang sama dengan pasar */
const temaAcara=(id,d)=>{const l=Object.keys(TREN);return l[Math.floor(acakBatch(urutanKe(id,d)*13+Object.keys(AGENDA).indexOf(id),50)*l.length)]};
const acaraBuka=()=>Object.keys(AGENDA).filter(id=>S.ch>=AGENDA[id].ch),sopKota=()=>menus().filter(m=>S.sop[m]);
/* pendaftaran dibuka 10 hari sebelumnya sampai sehari sebelum acara */
function bukaDaftar(id){const d=jadwalKe(id,S.day+1);return S.ch>=AGENDA[id].ch&&!S.kota.ikut[id]&&d-S.day<=KOTA.daftar?d:0}
const bulatU=x=>Math.round(x/10000)*10000;
const biayaStan=(id,p)=>bulatU(uang(1)*STAN[p].b*AGENDA[id].s);
/* rincian nilai stan: [nama, nilai 0-100, bobot] */
function rincianStan(id,m,p,d){const T=TREN[temaAcara(id,d)],M=MENU[m];return[['Mutu '+M.n,S.sop[m]?.q||50,.5],['Rating kedai',Math.round(clamp((rating()-3)/2,0,1)*100),.2],['Persiapan stan',STAN[p].sv,.15],['Tema '+T.n.toLowerCase(),M[T.k]?100:M[T.l]?30:60,.15]]}
const jumlahNilai=r=>Math.round(r.reduce((a,x)=>a+x[1]*x[2],0));
function hasilStan(id,m,p,d,u=uang(1)){const s=jumlahNilai(rincianStan(id,m,p,d)),k=s/KOTA.bagus,P=STAN[p],A=AGENDA[id];return{s,jual:bulatU(u*P.jual*A.s*k),tamu:s<KOTA.lulus?0:Math.round(P.g*A.f*k*1000)/1000}}
const bisaStan=(id,m,p)=>S.phase=='prep'&&!!AGENDA[id]&&!!STAN[p]&&!!S.sop[m]&&!!bukaDaftar(id)&&S.cash>=biayaStan(id,p);
function daftarStan(id,m,p){if(!bisaStan(id,m,p))return false;const c=biayaStan(id,p),d=bukaDaftar(id);S.cash-=c;S.mon.oth+=c;S.kota.ikut[id]={d,m,p,c,u:uang(1)};return true}
const catatKota=x=>{S.kota.log=[x,...S.kota.log].slice(0,KOTA.riwayat);news(x.t)};
function selesaiStan(id,x){const A=AGENDA[id],P=STAN[x.p],h=hasilStan(id,x.m,x.p,x.d,x.u);dapat(h.jual);if(h.tamu)fx('all',1+h.tamu,A.hari);if(P.sibuk<1)fx('all',P.sibuk,1);
 const r=h.s<KOTA.lulus?-.03:h.s>=KOTA.bagus?.04:0;if(r)rep(r);if(S.ch>2)ubahDigital(h.s<KOTA.lulus?-1:P.dg);
 catatKota({id,d:x.d,s:h.s,u:h.jual-x.c,t:`${A.n} selesai dengan nilai ${h.s}. Stanmu menjual ${rp(h.jual)}${h.tamu?`, dan pelanggan +${(h.tamu*100).toLocaleString('id-ID',{maximumFractionDigits:1})}% selama ${A.hari} hari`:', tetapi pengunjungnya kurang terkesan'}.`})}
/* dipanggil sekali tiap pagi, termasuk saat melewati hari */
function kotaPagi(){const I=S.kota.ikut;for(const id in I)if(I[id].d<=S.day){const x=I[id];delete I[id];selesaiStan(id,x)}}
function rapiKota(o,salah){const r=o.kota,ada=Number.isFinite,obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),a=kotaAwal();
 for(const k in a)if(!(k in r))r[k]=a[k];else if(Array.isArray(a[k])?!Array.isArray(r[k]):typeof a[k]!=typeof r[k]||typeof a[k]=='object'&&!obj(r[k])||typeof a[k]=='number'&&!ada(r[k])){salah('lainnya');r[k]=a[k]}
 for(const id in r.ikut){const x=r.ikut[id];if(!AGENDA[id]||!obj(x)||!ikutSah(id,x)){salah('lainnya');delete r.ikut[id]}}
 const l=r.log.filter(x=>obj(x)&&AGENDA[x.id]&&[x.d,x.s,x.u].every(ada)&&typeof x.t=='string');if(l.length<r.log.length){salah('lainnya');r.log=l}}
const ikutSah=(id,x)=>[x.d,x.c,x.u].every(Number.isFinite)&&!!MENU[x.m]&&!!STAN[x.p];
