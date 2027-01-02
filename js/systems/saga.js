/* Cerita lanjutan pelanggan tetap: kapan muncul dan akibat pilihannya. Percakapannya di js/data/stories.js. Dimuat sebelum skrip utama.
   Kisah ke-1 mulai Babak 3 dan ke-2 mulai Babak 4, setelah ketiga cerita awal selesai. S.kisahD = hari paling cepat kisah berikutnya boleh muncul.
   S.flag.jarang_<nama> = orang itu pindah atau berhenti keliling, jadi hanya sesekali mampir. */
const KISAH={h:[16,26],ch:[3,4],jeda:[12,18]},SELAMANYA=1e5;
const kisah=k=>[1,2].filter(i=>S.seen[`kisah_${k}_${i}`]).length,jarang=k=>!!S.flag['jarang_'+k];
/* keakraban yang membuka cerita berikutnya; tak terhingga kalau semuanya sudah dibuka */
const ambang=k=>AKRAB[adegan(k)]??KISAH.h[kisah(k)]??Infinity;
const kisahSiap=(k,i,s=S)=>s.ch>=KISAH.ch[i-1]&&!!s.seen[`tamu_${k}_3`]&&(i<2||!!s.seen[`kisah_${k}_1`])&&s.tetap[k]?.h>=KISAH.h[i-1]&&!s.tetap[k].b&&s.day>=s.kisahD&&s.tmD<s.day;
const selesaiKisah=()=>{S.kisahD=S.day+ri(...KISAH.jeda)};
const suka=(k,n,a)=>ubahLoyal(k,n,[a],false),Lo=(k,n)=>`Loyalitas ${TETAP[k].n} ${n>0?'+':'−'}${Math.abs(n)}`,ramai='untuk seterusnya';
Object.assign(PILIH,{
kisah_fajar_1:()=>[bayar(.5,`Peminat manual brew +3% ${ramai}. ${Lo('fajar',12)}`,()=>{fx('spec',1.03,SELAMANYA);suka('fajar',12,'kamu mengirim kopi ke ruang jaga')}),terima(.2,`Peminat manual brew +5% selama 30 hari. ${Lo('fajar',5)}`,()=>{fx('spec',1.05,30);suka('fajar',5,'ruang jaga dapat harga khusus')})],
kisah_fajar_2:()=>[[`Kak Fajar pindah dan hanya sesekali mampir. Reputasi +0,12`,0,()=>{S.flag.jarang_fajar=1;rep(.12);suka('fajar',10,'kamu mendukung kepergiannya')}],[`Kak Fajar tetap datang seperti biasa. ${Lo('fajar',15)}`,0,()=>suka('fajar',15,'kamu memintanya tetap tinggal')]],
kisah_slamet_1:()=>[[`Kursi untuk pelanggan lain berkurang: pelanggan −1% ${ramai}, tetapi semua pelanggan 6% lebih sabar. ${Lo('slamet',12)}`,0,()=>{fx('all',.99,SELAMANYA);S.pat*=1.06;suka('slamet',12,'ada meja untuk teman-temannya')}],[`Tidak ada yang berubah di kedai. ${Lo('slamet',-4)}`,0,()=>suka('slamet',-4,'teman-temannya kadang tidak kebagian kursi')]],
kisah_slamet_2:()=>[[`Pak Slamet pindah dan hanya sesekali mampir. Semua pelanggan 8% lebih sabar ${ramai}`,0,()=>{S.flag.jarang_slamet=1;S.pat*=1.08;suka('slamet',10,'kamu merawat tempatnya')}],[`Pak Slamet tetap datang tiap pagi. ${Lo('slamet',15)}`,0,()=>suka('slamet',15,'kamu memberinya tempat')]],
kisah_rini_1:()=>[bayar(.8,`Pelanggan +2% ${ramai}, moral staf +10. ${Lo('rini',10)}`,()=>{fx('all',1.02,SELAMANYA);moralAll(10);suka('rini',10,'kamu memesan seragam darinya')}),[`Pelanggan +5% selama 20 hari. ${Lo('rini',8)}`,0,()=>{fx('all',1.05,20);suka('rini',8,'kebayanya dipajang di kedai')}]],
kisah_rini_2:()=>[bayar(1.2,`Mbak Rini berjanji mengembalikannya dalam sekitar sebulan. ${Lo('rini',12)}`,()=>{S.flag.modal_rini=uang(1.2);suka('rini',12,'kamu percaya padanya')}),[`Tanpa biaya dan tanpa risiko. ${Lo('rini',5)}`,0,()=>suka('rini',5,'saranmu menenangkannya')]],
kisah_rini_balas:()=>{const m=S.flag.modal_rini||uang(1.2);return[[`Kas +${rp(m*1.4)}`,0,()=>dapat(m*1.4)],[`Kas +${rp(m)}. Pelanggan +2% ${ramai}, reputasi +0,08`,0,()=>{dapat(m);fx('all',1.02,SELAMANYA);rep(.08)}]]},
kisah_togar_1:()=>[[`Menu panas +4% ${ramai}. Jalan lebih sempit: reputasi −0,05. ${Lo('togar',12)}`,0,()=>{fx('hot',1.04,SELAMANYA);rep(-.05);suka('togar',12,'kawan-kawannya punya tempat istirahat')}],[`Reputasi +0,05. ${Lo('togar',-6)}`,0,()=>{rep(.05);suka('togar',-6,'kawan-kawannya kamu suruh pindah')}]],
kisah_togar_2:()=>[bayar(.5,`Mutu seduhan sesuai SOP +2% selama 120 hari. ${Lo('togar',12)}`,()=>{fx('sopq',1.02,120);suka('togar',12,'Tiur magang di kedaimu')}),[`Harga Arabica Gayo −20% selama 25 hari. ${Lo('togar',6)}`,0,()=>{fx('gayo',1,25);suka('togar',6,'Tiur kamu kenalkan ke kebun')}]],
kisah_wati_1:()=>[bayar(.15,`Reputasi digital +10. ${Lo('wati',8)}`,()=>{ubahDigital(10);suka('wati',8,'jamunya difoto di kedaimu')}),[`Menu panas +5% selama 40 hari. ${Lo('wati',10)}`,0,()=>{fx('hot',1.05,40);suka('wati',10,'kamu menghargai caranya')}]],
kisah_wati_2:()=>[bayar(.4,`Menu panas +4% ${ramai}. ${Lo('wati',15)}`,()=>{fx('hot',1.04,SELAMANYA);suka('wati',15,'resep ibunya tetap bernama')}),[`Bu Wati berhenti keliling dan hanya sesekali mampir. Reputasi +0,10`,0,()=>{S.flag.jarang_wati=1;rep(.1);suka('wati',8,'kamu memikirkan kesehatannya')}]],
kisah_mira_1:()=>[bayar(.2,`Peminat kopi susu +3% ${ramai}. ${Lo('mira',12)}`,()=>{fx('milk',1.03,SELAMANYA);suka('mira',12,'klub bacanya punya rumah')}),[`Pelanggan +12% selama 4 hari. ${Lo('mira',5)}`,0,()=>{fx('all',1.12,4);suka('mira',5,'acaranya berkesan')}]],
kisah_mira_2:()=>[terima(1,'Pelanggan −30% selama 3 hari, lalu +12% selama 25 hari. Loyalitas pelanggan tetap −5',()=>{fx('all',.7,3);fx('all',1.12,25,3);semuaLoyal(-5,'kedainya penuh orang berfoto')}),['Loyalitas pelanggan tetap +6, reputasi +0,05',0,()=>{semuaLoyal(6,'kedai tetap seperti biasa');rep(.05)}]]});
LANJUT.kisah_rini_2=[[0,'kisah_rini_balas',26,34,1]];
