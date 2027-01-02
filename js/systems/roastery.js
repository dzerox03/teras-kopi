/* Roastery: gudang biji mentah. Dimuat sebelum skrip utama; tampilannya ada di js/ui/roastery.js.
   S.roast.gd[lot] = {k: kg, c: modal per kg, d: hari masuk rata-rata}; lot = kunci LOT atau nama asal untuk biji reguler.
   S.roast.lot[asal] = lot yang dipakai lebih dulu. Kekurangannya selalu dibeli reguler pada hari itu, seperti sebelum ada gudang. */
const roastAwal=()=>({gd:{},lot:{gayo:'gayo',toraja:'toraja',robusta:'robusta'},n:0,pv:{gayo:'sedang',toraja:'sedang',robusta:'sedang',blend:'sedang'},qc:'semua',log:[],alat:{},rak:{b:'',h:'biasa'},kon:[],kt:{}});
const bul3=x=>Math.round(x*1000)/1000;
const asalLot=l=>LOT[l]?.g||(MENTAH[l]?l:null),namaLot=l=>LOT[l]?.n||MENTAH[l]+' reguler';
const isiGudang=()=>bul3(Object.values(S.roast.gd).reduce((a,x)=>a+x.k,0)),kapGudang=()=>GUDANG.kap+(punyaAlat('sejuk')?90:0),awetGudang=()=>GUDANG.awet*(punyaAlat('sejuk')?2:1);
/* lot musiman hanya dijual pada jendelanya; sisa = hari sampai tutup, nanti = hari sampai buka lagi */
function musimLot(l){const m=LOT[l]?.ms;if(!m)return{ada:true};const t=(S.day-1)%GUDANG.putaran;return t>=m[0]&&t<m[0]+m[1]+taniMusim(LOT[l].g)?{ada:true,sisa:m[0]+m[1]+taniMusim(LOT[l].g)-t}:{ada:false,nanti:(m[0]-t+GUDANG.putaran)%GUDANG.putaran}}
const hargaLot=(l,k)=>{const g=asalLot(l);return Math.round(k*green(g)*(LOT[l]?.h||1)*disc(g)*(GUDANG.karung.filter(x=>k>=x[0]).pop()?.[1]??1))};
const bisaLot=(l,k)=>S.ch>3&&S.phase=='prep'&&!!asalLot(l)&&k>0&&musimLot(l).ada&&isiGudang()+k<=kapGudang()&&S.cash>=hargaLot(l,k);
function beliLot(l,k){if(!bisaLot(l,k))return false;const c=hargaLot(l,k),x=S.roast.gd[l]||{k:0,c:0,d:S.day},n=x.k+k;S.cash-=c;S.D.buy+=c;S.roast.gd[l]={k:bul3(n),c:(x.c*x.k+c)/n,d:(x.d*x.k+S.day*k)/n};if(LOT[l])S.roast.lot[asalLot(l)]=l;return true}
function pakaiLot(l){const g=asalLot(l);if(!g)return false;S.roast.lot[g]=l;return true}
/* biji mentah yang terlalu lama disimpan kehilangan mutu, paling banyak 4 */
const tuaLot=l=>{const x=S.roast.gd[l];return x?clamp(Math.floor((S.day-x.d-awetGudang())/30)+1,0,4):0};
/* Rencana satu batch tanpa mengubah apa pun: tunai = uang yang keluar sekarang, modal = biaya seluruhnya,
   ambil = [lot, kg] dari gudang, q/dx/cc = rata-rata tertimbang dari biji mentahnya. */
function rencana(b,k){const bag=b=='blend'?Object.keys(S.bl).filter(g=>S.bl[g]>0).map(g=>[g,k*S.bl[g]/100]):[[b,k]],ambil=[],dx=[0,0,0,0];let q=0,cc=0,gudang=0,beli=0;
 for(const[g,n]of bag){let sisa=n;for(const l of new Set([S.roast.lot[g],g])){const x=S.roast.gd[l];if(!x||sisa<=0)continue;const u=Math.min(sisa,x.k),L=LOT[l];if(u<=0)continue;ambil.push([l,u]);gudang+=u*x.c;sisa-=u;q+=u/k*((L?.q||0)-tuaLot(l));cc+=u/k*(L?.cc||0);if(L)L.dx.forEach((v,i)=>dx[i]+=v*u/k)}beli+=sisa*green(g)}
 if(!ambil.length){const c=Math.round(k*(greenOf(b)+UTIL)*disc(b));return{tunai:c,modal:c,ambil,q:0,cc:0,dx}}
 const t=Math.round((beli+k*UTIL)*disc(b));return{tunai:t,modal:Math.round(t+gudang),ambil,q,cc,dx}}
function ambilGudang(r){for(const[l,u]of r.ambil){const x=S.roast.gd[l];x.k=bul3(x.k-u);if(x.k<=.001)delete S.roast.gd[l]}}
/* periksa isi simpanan; salah() mencatat bagian yang diganti */
function rapiRoast(o,salah){const r=o.roast,ada=Number.isFinite,obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),a=roastAwal();
 for(const k in a)if(!(k in r))r[k]=a[k];else if(Array.isArray(a[k])?!Array.isArray(r[k]):a[k]!==null&&(typeof a[k]!=typeof r[k]||typeof a[k]=='object'&&!obj(r[k]))){salah('stok');r[k]=a[k]}
 for(const l in r.gd){const x=r.gd[l];if(!asalLot(l)||!obj(x)||![x.k,x.c,x.d].every(ada)||x.k<0||x.c<0){salah('stok');delete r.gd[l]}}
 for(const g in a.lot)if(asalLot(r.lot[g])!=g){salah('stok');r.lot[g]=g}
 for(const b in a.pv)if(!PV[r.pv[b]]){salah('stok');r.pv[b]='sedang'}
 if(!ada(r.n)||r.n<0){salah('stok');r.n=0}for(const k in r.alat)if(!ALATR[k]||!ada(r.alat[k])){salah('stok');delete r.alat[k]}if(r.rak.b&&!BEANS[r.rak.b]||!RAK.harga[r.rak.h]){salah('stok');r.rak=a.rak}for(const k in r.kt)if(!KLIEN[k]||!ada(r.kt[k])){salah('stok');delete r.kt[k]}{const l=r.kon.filter(x=>obj(x)&&KLIEN[x.k]&&[x.m,x.t,x.d,x.g].every(ada));if(l.length<r.kon.length){salah('stok');r.kon=l}}if(!QC.aturan[r.qc]){salah('stok');r.qc='semua'}
 const l=r.log.filter(x=>obj(x)&&BEANS[x.b]&&PF[x.pf]&&PV[x.pv]&&[x.d,x.k,x.s,x.n,x.c].every(ada));if(l.length<r.log.length){salah('stok');r.log=l}}
/* ---- batch dan cek mutu ----
   S.roast.n = nomor batch, S.roast.pv[biji] = lama pengembangan, S.roast.qc = aturan cek mutu,
   S.roast.log = riwayat [{d, b, k, pf, pv, o: 'budi'|'kamu', s: nilai, dq: mutu, n: gram hasil, c: biaya per kg, t: 1 kalau ditolak}] */
/* angka acak tetap per nomor batch, jadi memuat ulang simpanan tidak mengubah hasilnya */
const acakBatch=(n,i)=>{let t=Math.imul(n*7+i+1,0x6D2B79F5);t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const peluangBuruk=()=>QC.buruk*(punyaAlat('sortir')?.35:1),cacatDasar=()=>punyaAlat('sortir')?.01:.02,sebarBatch=k=>(punyaAlat('drum')?k<4?1.5:1:k>=QC.besar?1.4:1)*(punyaAlat('sensor')?.5:1);
/* hasil sangrai Budi: biasanya dalam ±2, sesekali tidak rata */
function hasilBudi(n,k){const buruk=acakBatch(n,3)<peluangBuruk(),s=(acakBatch(n,1)+acakBatch(n,2)-1)*3*sebarBatch(k);return{dq:Math.round(s+.4)-(buruk?7:0),cc:buruk?.03:0,buruk}}
/* nilai cek mutu 0-100 dari mutu batch dan cacatnya */
const nilaiBatch=(dq,cc)=>clamp(Math.round(86+dq*1.6-(cc-.02)*150),0,100);
const catatBatch=x=>{S.roast.log=[x,...S.roast.log].slice(0,QC.riwayat);return x};
/* batch Budi yang selesai: masuk stok atau dijual curah sesuai aturan */
function terimaBudi(x){const r=S.roast,no=++r.n,h=hasilBudi(no,x.k),cc=cacatDasar()+(x.cc||0)+h.cc,dq=h.dq+(x.q||0),n=roastOut(x.k,x.pf,cc,x.pv),s=nilaiBatch(dq,cc),q=QC.aturan[r.qc],t=s<q.min;
 if(q.min){S.cash-=QC.sampel;S.mon.oth+=QC.sampel}
 if(t){const v=Math.round(x.c*QC.curah);S.cash+=v;S.mon.oth+=x.c-v}else mixIn(x.b,n,S.day-1,x.pf,dq,x.c/n*1000,x.p,x.pv);
 return catatBatch({d:S.day,b:x.b,k:x.k,pf:x.pf,pv:x.pv||'sedang',o:'budi',s,dq:Math.round(dq*10)/10,n:Math.round(n),c:Math.round(x.c/n*1000),t:t?1:0})}
/* batch yang disangrai pemain: langsung masuk stok; kembalikan() dipakai kalau pemain memilih menjualnya curah */
function terimaSendiri(b,k,pf,dq,R){const r=S.roast,x=S.beans[b],dulu=JSON.parse(JSON.stringify(x)),pv=r.pv[b],cc=.08+R.cc,n=roastOut(k,pf,cc,pv);r.n++;mixIn(b,n,S.day,pf,dq+R.q,R.modal/n*1000,tasteOf(b,pf,R.dx),pv);
 const c=catatBatch({d:S.day,b,k,pf,pv,o:'kamu',s:nilaiBatch(dq+R.q,cc),dq:Math.round((dq+R.q)*10)/10,n:Math.round(n),c:Math.round(R.modal/n*1000),t:0}),v=Math.round(R.modal*QC.curah);
 return{c,n,v,jual(){if(c.t)return;S.beans[b]=dulu;S.cash+=v;S.mon.oth+=R.modal-v;c.t=1}}}
const aturQc=k=>!!QC.aturan[k]&&(S.roast.qc=k,true),aturPv=(b,k)=>!!PV[k]&&b in S.roast.pv&&(S.roast.pv[b]=k,true);
/* ---- alat ---- S.roast.alat[k] = hari dibeli. Perawatannya masuk tagihan bulanan lewat tetapUtama() */
const punyaAlat=k=>k in S.roast.alat,rawatRoast=()=>Object.keys(S.roast.alat).reduce((a,k)=>a+ALATR[k].r,0);
const bisaAlat=k=>S.ch>3&&S.phase=='prep'&&!!ALATR[k]&&!punyaAlat(k)&&S.cash>=ALATR[k].c;
function beliAlatR(k){if(!bisaAlat(k))return false;S.cash-=ALATR[k].c;S.mon.oth+=ALATR[k].c;S.roast.alat[k]=S.day;return true}
/* gudang sejuk tidak bisa dijual selama isinya melebihi gudang biasa */
const bisaJualAlat=k=>S.phase=='prep'&&punyaAlat(k)&&!(k=='sejuk'&&isiGudang()>GUDANG.kap);
function jualAlatR(k){if(!bisaJualAlat(k))return false;const v=ALATR[k].c/2;S.cash+=v;S.mon.oth-=v;delete S.roast.alat[k];return true}
/* ---- penjualan biji sangrai ----
   S.roast.rak = {b: biji atau '', h: kunci RAK.harga}; S.roast.kon = [{k: klien, m: sisa kiriman, t: jumlah kiriman, d: hari kirim berikutnya, g: jumlah gagal}];
   S.roast.kt[klien] = putaran tawaran yang sudah diambil. Pendapatannya masuk D.other, dan jumlahnya saja dicatat di D.rj */
const nilaiStok=b=>{const x=S.beans[b];return x.g>0&&PF[x.pf]?clamp(Math.round(86+(x.dq||0)*1.6-stale(b)*1.5),0,100):0};
/* biji yang boleh dijual: sisakan kebutuhan bar hari ini */
const bisaDijual=b=>PF[S.beans[b].pf]?Math.max(0,S.beans[b].g-(netNeedFlag()[b]||0)):0;
const hargaRak=(b,h)=>Math.round(BEANS[b].kg*RAK.g/1000*RAK.hr*RAK.harga[h].h/500)*500;
const lakuRak=(b=S.roast.rak.b,h=S.roast.rak.h)=>b?RAK.laku*RAK.harga[h].p*clamp(rating()/4.3,.6,1.12)*clamp((nilaiStok(b)-60)/26,0,1.3)*(S.ch>4?1.3:1):0;
function aturRak(b,h){const r=S.roast.rak;if(b!=null){if(b&&!beansOpen().includes(b))return false;r.b=b}if(h!=null){if(!RAK.harga[h])return false;r.h=h}return true}
function catatJual(rev,c){const D=S.D;D.rj=(D.rj||0)+rev;D.other+=rev;D.cogs+=c;S.cash+=rev}
function jualRak(){const D=S.D,{b,h}=S.roast.rak;if(S.ch<4||!b||!(D.cups+D.scups))return 0;const n=Math.min(Math.floor(lakuRak()*rnd(.85,1.15)+Math.random()),Math.floor(bisaDijual(b)/RAK.g));if(n<1)return 0;const x=S.beans[b];x.g-=n*RAK.g;S.cash-=n*RAK.kem;catatJual(n*hargaRak(b,h),n*(RAK.g*cst(b)/1000+RAK.kem));return n}
/* tawaran kontrak: dua klien per putaran, selalu sama untuk hari yang sama */
const putaranK=()=>Math.floor((S.day-1)/KONTR.putaran),hargaK=k=>Math.round(BEANS[KLIEN[k].b].kg*KLIEN[k].f/1000)*1000;
const tawaranK=()=>{const p=putaranK();return Object.keys(KLIEN).map((k,i)=>[k,acakBatch(p,i+10),4+Math.floor(acakBatch(p,i+30)*5)]).filter(x=>!KLIEN[x[0]].drum||punyaAlat('drum')).sort((a,b)=>a[1]-b[1]).slice(0,2).filter(x=>S.roast.kt[x[0]]!=p&&!S.roast.kon.some(y=>y.k==x[0])).map(x=>({k:x[0],t:x[2]}))};
const bisaTerimaK=k=>S.ch>3&&S.phase=='prep'&&S.roast.kon.length<KONTR.maks&&tawaranK().some(x=>x.k==k);
function ambilKontrak(k){if(!bisaTerimaK(k))return false;const t=tawaranK().find(x=>x.k==k).t;S.roast.kt[k]=putaranK();S.roast.kon.push({k,m:t,t,d:S.day+KONTR.jeda,g:0});return true}
function batalKontrak(k){const n=S.roast.kon.length;S.roast.kon=S.roast.kon.filter(x=>x.k!=k);if(S.roast.kon.length==n)return false;rep(-KONTR.putus);return true}
/* dipanggil tiap pagi sesudah batch Budi masuk, sebelum biji dikirim ke cabang */
function kirimKontrak(){S.roast.kon=S.roast.kon.filter(x=>{if(S.day<x.d)return true;const K=KLIEN[x.k],g=K.k*1000,kurang=bisaDijual(K.b)<g,rendah=nilaiStok(K.b)<K.min;x.d=S.day+KONTR.jeda;x.m--;
  if(kurang||rendah){x.g++;const habis=x.g>=KONTR.gagal;rep(-(habis?KONTR.putus:KONTR.rugi));news(`Kiriman ke ${K.n} gagal karena ${kurang?'biji '+BEANS[K.b].n+' kurang':`mutu stok di bawah ${K.min}`}.${habis?' Kontraknya diputus.':''}`);if(habis)return false}
  else{const c=K.k*cst(K.b);S.beans[K.b].g-=g;catatJual(K.k*hargaK(x.k),c)}
  if(x.m<1){if(!x.g)rep(KONTR.lunas);news(`Kontrak ${K.n} selesai${x.g?'.':' tanpa kiriman gagal. Reputasi naik.'}`);return false}return true})}
/* tambahan kebutuhan biji per hari untuk rencana sangrai Budi, supaya kiriman mingguan sudah siap di stok */
function butuhJual(g){const r=S.roast;if(r.rak.b)g[r.rak.b]=(g[r.rak.b]||0)+RAK.laku*1.3*RAK.g;for(const x of r.kon){const K=KLIEN[x.k];g[K.b]=(g[K.b]||0)+K.k*1000/5}return g}
