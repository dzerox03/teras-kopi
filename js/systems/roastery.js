/* Roastery: gudang biji mentah. Dimuat sebelum skrip utama; tampilannya ada di js/ui/roastery.js.
   S.roast.gd[lot] = {k: kg, c: modal per kg, d: hari masuk rata-rata}; lot = kunci LOT atau nama asal untuk biji reguler.
   S.roast.lot[asal] = lot yang dipakai lebih dulu. Kekurangannya selalu dibeli reguler pada hari itu, seperti sebelum ada gudang. */
const roastAwal=()=>({gd:{},lot:{gayo:'gayo',toraja:'toraja',robusta:'robusta'}});
const bul3=x=>Math.round(x*1000)/1000;
const asalLot=l=>LOT[l]?.g||(MENTAH[l]?l:null),namaLot=l=>LOT[l]?.n||MENTAH[l]+' reguler';
const isiGudang=()=>bul3(Object.values(S.roast.gd).reduce((a,x)=>a+x.k,0)),kapGudang=()=>GUDANG.kap;
/* lot musiman hanya dijual pada jendelanya; sisa = hari sampai tutup, nanti = hari sampai buka lagi */
function musimLot(l){const m=LOT[l]?.ms;if(!m)return{ada:true};const t=(S.day-1)%GUDANG.putaran;return t>=m[0]&&t<m[0]+m[1]?{ada:true,sisa:m[0]+m[1]-t}:{ada:false,nanti:(m[0]-t+GUDANG.putaran)%GUDANG.putaran}}
const hargaLot=(l,k)=>{const g=asalLot(l);return Math.round(k*green(g)*(LOT[l]?.h||1)*disc(g)*(GUDANG.karung.filter(x=>k>=x[0]).pop()?.[1]??1))};
const bisaLot=(l,k)=>S.ch>3&&S.phase=='prep'&&!!asalLot(l)&&k>0&&musimLot(l).ada&&isiGudang()+k<=kapGudang()&&S.cash>=hargaLot(l,k);
function beliLot(l,k){if(!bisaLot(l,k))return false;const c=hargaLot(l,k),x=S.roast.gd[l]||{k:0,c:0,d:S.day},n=x.k+k;S.cash-=c;S.D.buy+=c;S.roast.gd[l]={k:bul3(n),c:(x.c*x.k+c)/n,d:(x.d*x.k+S.day*k)/n};if(LOT[l])S.roast.lot[asalLot(l)]=l;return true}
function pakaiLot(l){const g=asalLot(l);if(!g)return false;S.roast.lot[g]=l;return true}
/* biji mentah yang terlalu lama disimpan kehilangan mutu, paling banyak 4 */
const tuaLot=l=>{const x=S.roast.gd[l];return x?clamp(Math.floor((S.day-x.d-GUDANG.awet)/30)+1,0,4):0};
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
 for(const g in a.lot)if(asalLot(r.lot[g])!=g){salah('stok');r.lot[g]=g}}
