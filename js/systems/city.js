/* Aktivitas kota: kalender acara dan stan. Dimuat sebelum skrip utama; tampilannya ada di js/ui/city.js.
   S.kota.ikut[id] = {d: hari acara, m: menu, p: kunci STAN, u: omzet sehari saat mendaftar}; S.kota.log = riwayat [{id, d, s: nilai, u: untung, t: kabar}].
   Untuk lomba: {d, c, u, m: menu} atau {d, c, u, o: 'aku' atau kunci staf, siap: 1 pada hari lomba}. S.kota.juara = jumlah juara pertama.
   Hasilnya dihitung dari pilihan pemain tanpa angka acak, jadi nilai yang ditampilkan sebelum acara sama dengan hasilnya kalau tidak ada yang berubah. */
const kotaAwal=()=>({ikut:{},log:[],juara:0,tani:{},taniD:0,peduli:0,wargaD:0});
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
const bisaStan=(id,m,p)=>S.phase=='prep'&&!!AGENDA[id]&&!AGENDA[id].j&&!!STAN[p]&&!!S.sop[m]&&!!bukaDaftar(id)&&S.cash>=biayaStan(id,p);
function daftarStan(id,m,p){if(!bisaStan(id,m,p))return false;const c=biayaStan(id,p),d=bukaDaftar(id);S.cash-=c;S.mon.oth+=c;S.kota.ikut[id]={d,m,p,c,u:uang(1)};return true}
const catatKota=x=>{S.kota.log=[x,...S.kota.log].slice(0,KOTA.riwayat);news(x.t)};
function selesaiStan(id,x){const A=AGENDA[id],P=STAN[x.p],h=hasilStan(id,x.m,x.p,x.d,x.u);dapat(h.jual);if(h.tamu)fx('all',1+h.tamu,A.hari);if(P.sibuk<1)fx('all',P.sibuk,1);
 const r=h.s<KOTA.lulus?-.03:h.s>=KOTA.bagus?.04:0;if(r)rep(r);if(S.ch>2)ubahDigital(h.s<KOTA.lulus?-1:P.dg);
 catatKota({id,d:x.d,s:h.s,u:h.jual-x.c,t:`${A.n} selesai dengan nilai ${h.s}. Stanmu menjual ${rp(h.jual)}${h.tamu?`, dan pelanggan +${(h.tamu*100).toLocaleString('id-ID',{maximumFractionDigits:1})}% selama ${A.hari} hari`:', tetapi pengunjungnya kurang terkesan'}.`})}
/* dipanggil sekali tiap pagi, termasuk saat melewati hari */
function kotaPagi(){const I=S.kota.ikut;for(const id in I)if(I[id].d<=S.day){const x=I[id],A=AGENDA[id];if(x.o=='aku'&&x.d==S.day){x.siap=1;news(`Hari ini ${A.n}. Buka tab Peta untuk tampil sebelum kedai buka.`);continue}delete I[id];
  if(!A.j)selesaiStan(id,x);else if(A.j=='menu')umumkan(id,x,rincianMenu(id,x.m,x.d),MENU[x.m].n);else if(x.o!='aku'&&S.staff[x.o]){const s=umumkan(id,x,rincianStaf(x.o),STAFF[x.o].n),y=S.staff[x.o];y.skill=Math.min(100,y.skill+2);y.moral=clamp(y.moral+(s.p<3?8:-3),0,100)}else catatKota({id,d:x.d,s:0,u:-x.c,t:`${A.n} sudah lewat tanpa peserta dari kedaimu. Biaya pendaftaran hangus.`})}}
/* ---- lomba ---- */
const biayaLomba=id=>bulatU(uang(1)*AGENDA[id].b);
const lawanLomba=(id,d)=>{const n=urutanKe(id,d),i=Object.keys(AGENDA).indexOf(id);return LAWAN.map((l,j)=>({n:l[0],s:Math.min(97,l[1]+Math.min(5,n)+Math.round((acakBatch(n*17+i*5,60+j)-.5)*8))}))};
/* harga menu dibanding harga wajar: 90% ke bawah nilainya 100, lalu turun */
const rincianMenu=(id,m,d)=>{const M=MENU[m],T=TREN[temaAcara(id,d)];return[['Rasa '+M.n,S.sop[m]?.q||50,.55],['Tema '+T.n.toLowerCase(),M[T.k]?100:M[T.l]?30:60,.25],['Harga yang pantas',Math.round(clamp(100-(S.price[m]/M.price-.9)*200,0,100)),.2]]};
const rincianStaf=k=>{const x=S.staff[k];return[['Rasa',Math.round(clamp(38+x.skill*.6,0,100)),.6],['Konsistensi',Math.round(clamp(45+x.moral*.5,0,100)),.25],['Penyajian',Math.round(clamp(x.skill,0,100)),.15]]};
const sajiAku=()=>Math.min(100,55+langkah('barista')*10+Math.round(Math.min(100,S.mast||0)*.15));
const rincianAku=s=>[['Rasa, rata-rata tiga gelas',Math.round(s.reduce((a,x)=>a+x,0)/s.length),.6],['Konsistensi',Math.round(clamp(100-(Math.max(...s)-Math.min(...s))*2.5,0,100)),.25],['Penyajian',sajiAku(),.15]];
const bisaLomba=(id,v)=>{const A=AGENDA[id];return S.phase=='prep'&&!!A?.j&&!!bukaDaftar(id)&&S.cash>=biayaLomba(id)&&(A.j=='menu'?!!S.sop[v]&&!!MENU[v]:v=='aku'||!!S.staff[v])};
function daftarLomba(id,v){if(!bisaLomba(id,v))return false;const c=biayaLomba(id),d=bukaDaftar(id);S.cash-=c;S.mon.oth+=c;S.kota.ikut[id]={d,c,u:uang(1),[AGENDA[id].j=='menu'?'m':'o']:v};return true}
/* peringkat, hadiah, dan kabarnya. Nilai sama dimenangkan pemain */
function umumkan(id,x,r,nama){const A=AGENDA[id],s=jumlahNilai(r),L=lawanLomba(id,x.d),p=L.filter(l=>l.s>s).length,H=HADIAHL[p],u=H?bulatU(x.u*H.u):0;if(u)dapat(u);if(H){if(H.r)rep(H.r);ubahDigital(H.d);const f=H.f?.[A.j];if(f)fx(A.j=='menu'?'m_'+x.m:'all',f,LOMBA.hari)}if(!p)S.kota.juara++;
 const f=H?.f?.[A.j];catatKota({id,d:x.d,s,u:u-x.c,p,t:`${A.n}: ${nama} peringkat ${p+1} dengan nilai ${s}${H?`, hadiah ${rp(u)}`:''}${f?`. ${A.j=='menu'?'Peminat '+MENU[x.m].n:'Pelanggan'} +${Math.round((f-1)*100)}% selama ${LOMBA.hari} hari`:''}.`});return{s,p,u,L,r}}
/* dipanggil sesudah pemain menyeduh tiga gelas */
function selesaiTampil(id,nilai){const x=S.kota.ikut[id];if(!x?.siap)return null;delete S.kota.ikut[id];return umumkan(id,x,rincianAku(nilai),'kamu')}
/* ---- petani ---- S.kota.tani[asal] = tingkat hubungan, S.kota.taniD = hari kunjungan terakhir yang sudah ditanggapi */
const hubTani=g=>S.kota.tani[g]||0;
/* kunjungan yang sedang berlangsung atau yang berikutnya: {g, d: hari datang, ada} */
function kunjungan(d=S.day){const n=Math.max(0,Math.ceil((d-TANI.lama+1-TANI.geser)/TANI.tiap)),a=TANI.geser+n*TANI.tiap;return{g:Object.keys(PETANI)[n%3],d:a,ada:S.ch>=TANI.ch&&d>=a}}
const biayaSambut=k=>bulatU(uang(1)*SAMBUT[k].b),bisaSambut=k=>{const v=kunjungan();return S.phase=='prep'&&!!SAMBUT[k]&&v.ada&&S.kota.taniD<v.d&&S.cash>=biayaSambut(k)};
function sambutPetani(k){if(!bisaSambut(k))return false;const c=biayaSambut(k),g=kunjungan().g;S.cash-=c;S.mon.oth+=c;S.kota.taniD=S.day;S.kota.tani[g]=Math.min(TANI.maks,hubTani(g)+SAMBUT[k].t);return true}
/* pengali harga biji. House Blend yang dibeli jadi memakai perbandingan 70/30 */
const taniF=b=>b=='blend'?.7*taniF('robusta')+.3*taniF('gayo'):1-TANI.h*hubTani(b),taniMusim=g=>hubTani(g)>=3?TANI.musim:0;
/* ---- kegiatan warga ---- S.kota.peduli = jumlah kepedulian, S.kota.wargaD = hari kegiatan terakhir */
const tingkatPeduli=()=>PEDULI.filter(t=>S.kota.peduli>=t.m).length-1,pedF=()=>PEDULI[tingkatPeduli()].f,jantungKota=()=>tingkatPeduli()==PEDULI.length-1;
const biayaWarga=k=>bulatU(uang(1)*KEGIATAN[k].b),temanWarga=k=>{const t=KEGIATAN[k].k;return S.tetap[t]?.n>1&&loyal(t)>=WARGA.ikut&&!berhenti(t)?t:null};
const jedaWarga=()=>S.kota.wargaD?Math.max(0,S.kota.wargaD+WARGA.jeda-S.day):0,bisaWarga=k=>S.ch>1&&S.phase=='prep'&&!!KEGIATAN[k]&&!jedaWarga()&&S.cash>=biayaWarga(k);
/* mengembalikan {naik: nama tingkat baru atau '', t: pelanggan tetap yang ikut} */
function adakanWarga(k){if(!bisaWarga(k))return null;const K=KEGIATAN[k],c=biayaWarga(k),t=temanWarga(k),a=tingkatPeduli();S.cash-=c;S.mon.oth+=c;S.kota.wargaD=S.day;S.kota.peduli+=K.p+(t?1:0);K.f();if(K.sibuk<1)fx('all',K.sibuk,1);if(t)ubahLoyal(t,5,['ikut '+K.n.toLowerCase()],false);
 const b=tingkatPeduli();return{naik:b>a?PEDULI[b].n:'',t}}
function rapiKota(o,salah){const r=o.kota,ada=Number.isFinite,obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),a=kotaAwal();
 for(const k in a)if(!(k in r))r[k]=a[k];else if(Array.isArray(a[k])?!Array.isArray(r[k]):typeof a[k]!=typeof r[k]||typeof a[k]=='object'&&!obj(r[k])||typeof a[k]=='number'&&!ada(r[k])){salah('lainnya');r[k]=a[k]}
 for(const id in r.ikut){const x=r.ikut[id];if(!AGENDA[id]||!obj(x)||!ikutSah(id,x)){salah('lainnya');delete r.ikut[id]}}
 for(const g in r.tani)if(!PETANI[g]||!ada(r.tani[g])||r.tani[g]<0||r.tani[g]>TANI.maks){salah('lainnya');delete r.tani[g]}
 const l=r.log.filter(x=>obj(x)&&AGENDA[x.id]&&[x.d,x.s,x.u].every(ada)&&typeof x.t=='string');if(l.length<r.log.length){salah('lainnya');r.log=l}}
const ikutSah=(id,x)=>[x.d,x.c,x.u].every(Number.isFinite)&&(AGENDA[id].j=='barista'?x.o=='aku'||!!STAFF[x.o]:!!MENU[x.m]&&(!!AGENDA[id].j||!!STAN[x.p]));
