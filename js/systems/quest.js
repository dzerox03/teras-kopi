/* Tugas harian dan mingguan, serta pencapaian. Dimuat sebelum skrip utama; tampilannya ada di js/ui/bar.js dan js/ui/room.js.
   S.dailyQuests = [{id, n, s}] tugas hari ini, S.qw = {id, n, s, d} tugas minggu ini sampai hari d.
   n = kemajuan, s = 1 kalau selesai. Hadiah diberikan otomatis sekali, dan tugas yang lewat tidak ada hukumannya.
   S.achievements[id] = hari didapat. Pencapaian hanya lencana, tidak pernah menjadi syarat maju.
   Kemajuan dikirim lewat lapor(e): {j:'saji'} tiap pesanan yang diseduh pemain, {j:'loyal'} saat loyalitas naik karena kunjungan,
   {j:'hari'} di akhir hari, termasuk hari yang dilewati. */
/* t = target, x = teks, h = kemajuan dari satu laporan, y = syarat muncul, maks = kemajuan diambil dari nilai tertinggi */
const HARIAN={
 mutu:{t:2,x:'Sajikan 2 pesanan bermutu 90 ke atas',h:e=>e.j=='saji'&&e.score>=90},
 sempurna:{t:1,x:'Sajikan 1 pesanan bermutu 95 ke atas',h:e=>e.j=='saji'&&e.score>=95},
 beruntun:{t:3,maks:1,x:'Capai beruntun 3',h:e=>e.j=='saji'?e.combo:0},
 persis:{t:1,x:'Sajikan pesanan pelanggan tetap dengan persis',h:e=>e.j=='saji'&&e.persis,y:()=>S.tamu.length>0},
 semua:{t:1,x:'Layani semua pesanan tanpa ada yang pulang',h:e=>e.j=='hari'&&e.habis&&!e.lost},
 cepat:{t:2,x:'Sajikan 2 pesanan sebelum kesabaran turun sepertiga',h:e=>e.j=='saji'&&e.p>=.67,y:()=>S.ch>1}};
const MINGGUAN={
 buka:{t:3,x:'Buka kedai sendiri 3 hari',h:e=>e.j=='hari'&&e.buka},
 jaga:{t:5,x:'Jaga mutu rata-rata 80 ke atas selama 5 hari',h:e=>e.j=='hari'&&e.q>=80},
 khusus:{t:2,x:'Selesaikan 2 pesanan khusus',h:e=>e.j=='saji'&&e.khusus},
 loyal:{t:20,x:'Naikkan loyalitas pelanggan tetap sebanyak 20',h:e=>e.j=='loyal'?e.n:0}};
const HADIAH={harian:.06,mingguan:.35,rep:.03};
const hadiahQuest=f=>Math.max(5000,Math.round(CH[S.ch].cups*20000*f/5000)*5000);
const kabarQuest=t=>(S.D.qs=S.D.qs||[]).push(t);
function lapor(e){if(e.j=='saji'){S.hit.beruntun=Math.max(S.hit.beruntun,e.combo);S.hit.mutu=Math.max(S.hit.mutu,e.score);if(e.khusus)S.hit.khusus++}
 for(const[q,L,jenis]of[...S.dailyQuests.map(q=>[q,HARIAN,'harian']),...(S.qw?[[S.qw,MINGGUAN,'mingguan']]:[])]){const T=L[q.id],n=+T.h(e)||0;if(q.s||!n)continue;q.n=Math.min(T.t,T.maks?Math.max(q.n,n):q.n+n);if(q.n<T.t)continue;
  q.s=1;const u=hadiahQuest(HADIAH[jenis]);dapat(u);S.hit[jenis]++;if(jenis=='mingguan')rep(HADIAH.rep);kabarQuest(`${T.x}: +${rp(u)}${jenis=='mingguan'?' dan reputasi +0,03':''}`);if(e.j=='saji')toast('Tugas selesai, +'+rp(u))}}
/* tugas baru tiap pagi. Harian mulai hari ke-4 setelah SOP terbuka, mingguan mulai Babak 2 */
function questPagi(){const acakAmbil=(L,n,bukan)=>Object.keys(L).filter(k=>k!=bukan&&(!L[k].y||L[k].y())).map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>({id:x[1],n:0,s:0}));
 S.dailyQuests=S.day>3&&sopOpen()?acakAmbil(HARIAN,2):[];
 if(S.ch>1&&(!S.qw||S.day>S.qw.d))S.qw={...acakAmbil(MINGGUAN,1,S.qw?.id)[0],d:S.day+6}}
/* [id, nama, keterangan, syarat] */
const PENCAPAIAN=[
 ['sempurna','Gelas Sempurna','Sajikan pesanan bermutu 95 ke atas',()=>S.hit.mutu>=95],
 ['beruntun','Tangan Stabil','Capai beruntun 5',()=>S.hit.beruntun>=5],
 ['sop','Buku Resep','Kunci 4 resep jadi SOP',()=>Object.values(S.sop).filter(Boolean).length>=4],
 ['khusus','Siap Permintaan Khusus','Selesaikan 10 pesanan khusus',()=>S.hit.khusus>=10],
 ['harian','Rajin Bekerja','Selesaikan 20 tugas harian',()=>S.hit.harian>=20],
 ['mingguan','Tekun Tiap Minggu','Selesaikan 5 tugas mingguan',()=>S.hit.mingguan>=5],
 ['setia','Punya Pelanggan Setia','Satu pelanggan tetap menjadi Setia',()=>setiaKini()>=1],
 ['keluarga','Seperti Keluarga','Empat pelanggan tetap menjadi Setia',()=>setiaKini()>=4],
 ['cerita','Pendengar yang Baik','Dengarkan seluruh cerita satu pelanggan tetap',()=>Object.keys(TETAP).some(k=>adegan(k)>2)],
 ['pilihan','Berani Memutuskan','Ambil 10 keputusan berbeda',()=>Object.keys(S.choices).length>=10],
 ['riset','Penemu Rasa','Selesaikan 3 riset',()=>Object.keys(RISET).filter(mutuRiset).length>=3],
 ['seratus','Seratus Hari','Kedai bertahan 100 hari',()=>S.day>=100],
 ['tamat','Cerita yang Selesai','Capai salah satu akhir cerita',()=>!!S.end]];
const setiaKini=()=>Object.keys(S.tetap).filter(k=>S.tetap[k].n&&tingkat(k).n=='Setia').length;
function cekPencapaian(){for(const[id,n,,ok]of PENCAPAIAN)if(!S.achievements[id]&&ok()){S.achievements[id]=S.day;kabarQuest('Pencapaian baru: '+n)}}
