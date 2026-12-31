/* Jaringan cabang: manajer, kebijakan tiap lokasi, dan pembukuan. Dimuat sebelum skrip utama; hitungan harian ada di brDay().
   Tambahan di S.br[k]: mg = manajer (kunci MANAJER), md = hari ditempatkan, gj = tambahan gaji manajer yang belum dibayar bulan ini,
   kb = kebijakan (kunci KEBIJAKAN), kd = hari terakhir kebijakan diganti,
   bl = pembukuan bulan berjalan {s omzet, h bahan, w terbuang, t sewa dan operasional, g gaji, r royalti, n hari}, bk = bulan lalu, tr = laba 6 bulan terakhir. */
/* g = tambahan gaji per bulan di atas gaji manajer biasa. Efek mulai 60% lalu penuh setelah 45 hari di cabang yang sama */
const MANAJER={
 wulan:{n:'Bu Wulan',r:'Pembina tim',g:500000,x:'Moral tim cabang naik',moral:15},
 arif:{n:'Mas Arif',r:'Penjaga mutu',g:1200000,x:'Mutu rasa cabang +4',mutu:4},
 niken:{n:'Mbak Niken',r:'Penggerak pasar',g:2000000,x:'Pelanggan cabang +5%',ramai:.05},
 joko:{n:'Pak Joko',r:'Pengatur stok',g:600000,x:'Bahan terbuang dan akibat biji darurat berkurang separuh',stok:.5}};
/* h = harga, p = pelanggan (dikali kepekaan harga distrik), b = biaya bahan pelengkap, q = mutu */
const KEBIJAKAN={
 seimbang:{n:'Seimbang',x:'Harga dan bahan mengikuti kedai utama',h:1,p:0,b:1,q:0},
 ramai:{n:'Harga ramah',x:'Harga −8%, pelanggan',h:.92,p:.14,b:1,q:0},
 premium:{n:'Premium',x:'Harga +10%, pelanggan',h:1.1,p:-.12,b:1,q:0},
 hemat:{n:'Hemat bahan',x:'Bahan pelengkap −10%, mutu −4',h:1,p:0,b:.9,q:-4},
 mutu:{n:'Utamakan mutu',x:'Bahan pelengkap +10%, mutu +4',h:1,p:0,b:1.1,q:4}};
const PEKAH={kampus:1.4,taman:1,wisata:.7,perkantoran:.6},CAB={rekrut:1500000,jeda:7,penuh:45};
const kebij=k=>KEBIJAKAN[S.br[k].t=='own'&&S.br[k].kb]||KEBIJAKAN.seimbang;
const ramaiKb=(k,id)=>1+KEBIJAKAN[id].p*PEKAH[k];
const manajer=k=>S.br[k].t=='own'?MANAJER[S.br[k].mg]:null,ahli=k=>.6+.4*clamp((S.day-(S.br[k].md||S.day))/CAB.penuh,0,1);
const efekM=(k,e)=>(manajer(k)?.[e]||0)*ahli(k),gajiM=k=>manajer(k)?.g||0;
const ramaiCab=k=>(1+efekM(k,'ramai'))*(1+kebij(k).p*PEKAH[k]),mutuCab=k=>efekM(k,'mutu')+kebij(k).q,stokCab=k=>1-efekM(k,'stok');
const dimana=id=>Object.keys(S.br).find(k=>S.br[k].t=='own'&&S.br[k].mg==id);
const bisaManajer=(k,id)=>S.phase=='prep'&&live5(k)&&S.br[k].t=='own'&&!!MANAJER[id]&&!dimana(id)&&S.cash>=CAB.rekrut;
function pasangManajer(k,id){if(!bisaManajer(k,id))return false;S.cash-=CAB.rekrut;S.mon.oth+=CAB.rekrut;S.br[k].mg=id;S.br[k].md=S.day;return true}
function lepasManajer(k){const x=S.br[k];if(S.phase!='prep'||!x?.mg)return false;delete x.mg;delete x.md;return true}
const bisaKebijakan=(k,id)=>S.phase=='prep'&&live5(k)&&S.br[k].t=='own'&&!!KEBIJAKAN[id]&&(S.br[k].kb||'seimbang')!=id&&!(S.br[k].kd&&S.day-S.br[k].kd<CAB.jeda);
function pilihKebijakan(k,id){if(!bisaKebijakan(k,id))return false;S.br[k].kb=id;S.br[k].kd=S.day;return true}
/* pembukuan */
const BUKU={s:0,h:0,w:0,t:0,g:0,r:0,n:0},labaB=b=>b?b.r||b.s-b.h-b.w-b.t-b.g:0;
function catatCabang(k,o){const x=S.br[k],b=x.bl=x.bl||{...BUKU};for(const i in o)b[i]+=o[i];b.n++}
function tutupBukuCabang(){const rugi=[];for(const k in S.br){const x=S.br[k];x.gj=0;if(!x.bl)continue;x.bk=x.bl;x.bl={...BUKU};const l=labaB(x.bk);x.tr=[...(x.tr||[]),Math.round(l)].slice(-6);if(x.t=='own'&&x.bk.n>=20&&l<0)rugi.push(DIST[k].n)}
 if(rugi.length)news(`Bulan ini cabang ${rugi.join(' dan ')} merugi. Periksa laporannya di Peta.`)}
/* laba tiap bagian usaha. lalu = bulan lalu */
function konsolidasi(lalu){const M=lalu?S.lm:S.mon;if(!M)return null;const ks=Object.keys(S.br).filter(k=>S.br[k][lalu?'bk':'bl']),b=k=>S.br[k][lalu?'bk':'bl'],own=ks.filter(k=>S.br[k].t=='own');
 const kotor=M.sales-M.cogs-M.waste-M.svc-M.oth,pusat=lalu?kotor-M.fix-M.wage-own.reduce((a,k)=>a+labaB(b(k)),0):kotor-own.reduce((a,k)=>a+b(k).s-b(k).h-b(k).w,0)-(tetapUtama().reduce((a,x)=>a+x[1],0)+Object.values(S.staff).reduce((a,x)=>a+x.wage,0)+BUDI)*M.days/30;
 const l=[['pusat','Flagship dan kantor pusat',pusat],...ks.map(k=>[k,DIST[k].n+(S.br[k].t=='own'?'':', mitra'),labaB(b(k))])];return{l,n:M.days,t:l.reduce((a,x)=>a+x[2],0)}}
