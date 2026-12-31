/* Kejadian bercabang: akibat tiap pilihan, kapan sebuah kejadian muncul, dan kejadian lanjutannya.
   S.choices[id] = {k: pilihan terakhir, d: harinya}. S.lanjut = [{id, d, q}] = kejadian lanjutan yang menunggu hari d; q = mutu rata-rata pada hari pilihannya diambil.
   Untuk menambah kejadian: tulis percakapannya di js/data/events.js, akibatnya di CHO, dan kemunculannya di MUNCUL atau LANJUT. */
/* nilai uang mengikuti besar kedai: 1 = kira-kira omzet kopi satu hari di babak ini */
const uang=f=>Math.max(50000,Math.round(CH[S.ch].cups*20000*f/50000)*50000),dapat=n=>{S.cash+=n;S.D.tip+=n};
const semuaLoyal=(n,a)=>{for(const k in S.tetap)if(S.tetap[k].n)ubahLoyal(k,n,[a],false)};
/* e = [keterangan, biaya kas, efek]; dibuat saat dibutuhkan karena nilai uangnya mengikuti babak */
const bayar=(f,t,fn)=>[`Kas −${rp(uang(f))}. ${t}`,uang(f),fn],terima=(f,t,fn)=>[`Kas +${rp(uang(f))}. ${t}`,0,()=>{dapat(uang(f));fn?.()}];
const PILIH={
evt_katering_kantor:()=>[terima(.6,'Pelanggan di kedai −25% hari ini. Mutu seduhanmu akan mereka nilai',()=>fx('all',.75,1)),terima(.25,'Kedai berjalan seperti biasa'),['Tidak ada pemasukan tambahan. Loyalitas pelanggan tetap +3',0,()=>semuaLoyal(3,'kamu mendahulukan mereka')]],
evt_lanjut_katering_puas:()=>[['Pelanggan +10% selama 20 hari. Loyalitas pelanggan tetap −4 karena antrean lebih panjang',0,()=>{fx('all',1.1,20);semuaLoyal(-4,'antrean makin panjang')}],terima(.4,'Antrean tidak berubah')],
evt_lanjut_katering_kecewa:()=>[bayar(.4,'Reputasi +0,05',()=>rep(.05)),['Tanpa biaya. Reputasi −0,12',0,()=>rep(-.12)]],
evt_musik_akustik:()=>[['Pelanggan +15% selama 10 hari. Tetangga mungkin terganggu',0,()=>fx('all',1.15,10)],['Pelanggan +25% hari ini saja',0,()=>fx('all',1.25,1)],['Loyalitas pelanggan tetap +3',0,()=>semuaLoyal(3,'kedai tetap tenang')]],
evt_lanjut_musik_keluhan:()=>[bayar(.2,'Pelanggan +8% selama 14 hari, reputasi +0,05',()=>{fx('all',1.08,14);rep(.05)}),['Tanpa biaya. Reputasi +0,08',0,()=>rep(.08)],['Pelanggan +15% selama 10 hari. Reputasi −0,20',0,()=>{fx('all',1.15,10);rep(-.2)}]],
evt_kucing_datang:()=>[bayar(.15,'Loyalitas pelanggan tetap +5',()=>semuaLoyal(5,'senang melihat kucingnya')),['Tanpa biaya dan tanpa pengaruh ke kedai',0,()=>{}]],
evt_lanjut_kucing_meja:()=>[bayar(.6,'Pelanggan +6% selama 30 hari',()=>fx('all',1.06,30)),['Tanpa biaya. Reputasi +0,05, loyalitas pelanggan tetap −3',0,()=>{rep(.05);semuaLoyal(-3,'kangen kucingnya')}],['Pelanggan +5% selama 14 hari. Reputasi −0,10',0,()=>{fx('all',1.05,14);rep(-.1)}]],
evt_jamu_wati:()=>[terima(.1,'Loyalitas Bu Wati +15. Peminat manual brew −5% selama 7 hari karena meja lebih sempit',()=>{ubahLoyal('wati',15,['jamunya kamu terima'],false);fx('spec',.95,7)}),bayar(.1,'Loyalitas Bu Wati +8',()=>ubahLoyal('wati',8,['jamunya kamu beli'],false)),['Tanpa biaya. Loyalitas Bu Wati −10',0,()=>ubahLoyal('wati',-10,['titipannya ditolak'],false)]],
evt_lanjut_jamu_laris:()=>[bayar(.4,'Menu panas +10% selama 30 hari, loyalitas Bu Wati +8',()=>{fx('hot',1.1,30);ubahLoyal('wati',8,['jamunya punya rak sendiri'],false)}),terima(.15,'Kedai tidak berubah')],
evt_reuni_slamet:()=>[terima(.15,'Pelanggan lain −15% hari ini. Loyalitas Pak Slamet +15',()=>{fx('all',.85,1);ubahLoyal('slamet',15,['temannya diberi setengah harga'],false)}),terima(.35,'Pelanggan lain −15% hari ini. Loyalitas Pak Slamet −8',()=>{fx('all',.85,1);ubahLoyal('slamet',-8,['temannya membayar harga biasa'],false)}),bayar(.2,'Pelanggan lain −15% hari ini. Loyalitas Pak Slamet +20, reputasi +0,08',()=>{fx('all',.85,1);rep(.08);ubahLoyal('slamet',20,['kamu menraktir temannya'],false)})],
evt_lanjut_reuni_rutin:()=>[['Pelanggan +5% selama 30 hari. Loyalitas pelanggan tetap lain −3 karena kursi berkurang',0,()=>{fx('all',1.05,30);for(const k in S.tetap)if(k!='slamet'&&S.tetap[k].n)ubahLoyal(k,-3,['kursinya berkurang'],false)}],terima(.25,'Kursi lain tetap tersedia')],
evt_lanjut_susu_keluhan:()=>[bayar(.3,'Reputasi −0,03',()=>rep(-.03)),['Tanpa biaya. Reputasi −0,18',0,()=>rep(-.18)]]};
/* kejadian pembuka: [id, babak paling awal, peluang per hari, syarat, jeda sebelum boleh terulang (tanpa jeda = sekali saja)] */
const MUNCUL=[['evt_katering_kantor',2,.05,()=>S.lastQ>0,90],['evt_musik_akustik',2,.05],['evt_kucing_datang',2,.05],['evt_jamu_wati',2,.08,()=>S.tetap.wati?.n>1&&loyal('wati')>=45],['evt_reuni_slamet',2,.08,()=>S.tetap.slamet?.n>1&&loyal('slamet')>=45]];
/* pilihan yang punya lanjutan: [pilihan, id lanjutan, jeda paling cepat, jeda paling lama, peluang] */
const LANJUT={evt_katering_kantor:[[0,'evt_lanjut_katering_puas',6,10,1]],evt_musik_akustik:[[0,'evt_lanjut_musik_keluhan',6,9,1]],evt_kucing_datang:[[0,'evt_lanjut_kucing_meja',10,16,1]],evt_jamu_wati:[[0,'evt_lanjut_jamu_laris',8,14,1]],evt_reuni_slamet:[[0,'evt_lanjut_reuni_rutin',12,20,1],[2,'evt_lanjut_reuni_rutin',12,20,1]],evt_chiller_issue:[[1,'evt_lanjut_susu_keluhan',2,3,.6]]};
/* jalankan satu pilihan: bayar, terapkan akibatnya, catat, dan jadwalkan lanjutannya. e = [keterangan, biaya, efek] */
function pilihanKe(id){const C=CHO[id];return PILIH[id]?PILIH[id]():S.ch>3&&C.e4||C.e}
function resolveEvent(id,k,e=pilihanKe(id)[k]){S.cash-=e[1];if(e[1]&&S.mon)S.mon.oth+=e[1];e[2]();S.choices[id]={k,d:S.day};S.evd=e[0]+'.';
 for(const[p,x,a,b,c]of LANJUT[id]||[])if(p==k&&Math.random()<c&&!S.lanjut.some(y=>y.id==x))S.lanjut.push({id:x,d:S.day+ri(a,b)})}
/* mutu pada hari pesanan dikerjakan, dicatat besok paginya */
const catatMutu=()=>S.lanjut.forEach(x=>{if(x.q==null)x.q=S.lastQ});
/* lanjutan yang sudah waktunya; mutu saat pesanan kantor dibuat menentukan cabangnya */
function lanjutanHariIni(){const i=S.lanjut.findIndex(x=>x.d<=S.day);if(i<0)return null;const[x]=S.lanjut.splice(i,1);return x.id=='evt_lanjut_katering_puas'&&x.q<80?'evt_lanjut_katering_kecewa':x.id}
const kejadianBaru=()=>MUNCUL.find(([id,ch,p,ok,ulang])=>S.ch>=ch&&(!S.choices[id]||ulang&&S.day-S.choices[id].d>=ulang)&&(!ok||ok())&&Math.random()<p)?.[0];
/* keputusan yang pernah diambil, terbaru dulu */
const keputusan=()=>Object.entries(S.choices).filter(([id,x])=>EVT[id]?.c[x.k]).sort((a,b)=>b[1].d-a[1].d).map(([id,x])=>({t:EVT[id].t,c:EVT[id].c[x.k],d:x.d}));
