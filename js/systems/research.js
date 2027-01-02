/* Riset kopi: percobaan resep, teknik, alat, dan produk kemasan mulai Babak 3. Dimuat sebelum skrip utama; tampilannya ada di js/ui/business.js.
   Tiap riset punya tiga takaran (1-5). Takaran yang paling disukai pelanggan diacak sekali per permainan dan dicari lewat percobaan.
   S.research[id] = {t: takaran ideal, u: takaran yang sedang dipasang, n: jumlah percobaan, l: hasil terakhir {u, s, k}, b: hasil terbaik {u, s}, q: mutu yang dipakai atau 0, uq: takaran yang dipakai}.
   S.risetD = hari percobaan terakhir; hanya satu percobaan per hari. */
/* jenis: resep, teknik, alat, produk. a = tiap takaran: [nama, terlalu rendah, terlalu tinggi, tambahan HPP per tingkat], m = menu yang terbuka, h = HPP dasar, b = biaya dalam bagian omzet sehari, s = kesulitan */
const RISET={
 jeruk:{j:'Resep',n:'Es Kopi Jeruk',ch:3,m:'jeruk',h:1500,b:.1,s:1,x:'Menu baru, kopi tubruk dingin dengan perasan jeruk',a:[['Jeruk','kurang segar','terlalu asam',500],['Gula','kurang manis','terlalu manis',150],['Es','kurang dingin','terlalu encer',150]]},
 rempah:{j:'Resep',n:'Latte Rempah',ch:3,m:'rempah',h:1000,b:.12,s:1.15,x:'Menu baru, kopi susu panas dengan kayu manis dan kapulaga',a:[['Kayu manis','rempahnya kurang terasa','kayu manisnya terlalu kuat',350],['Kapulaga','kurang harum','kapulaganya menutupi kopi',450],['Gula merah','kurang manis','terlalu manis',150]]},
 ekstraksi:{j:'Teknik',n:'Ekstraksi Bertahap',ch:3,b:.15,s:1.3,y:'jeruk|rempah',x:'Mutu semua menu espresso naik',a:[['Tekanan awal','rasanya datar','rasanya sepat'],['Lama pembasahan','aromanya belum keluar','rasanya pahit'],['Kecepatan aliran','terlalu kental','terlalu encer']]},
 toples:{j:'Alat',n:'Toples Kedap Udara',ch:4,b:.15,s:1.15,x:'Biji sangrai segar lebih lama',a:[['Kerapatan tutup','aromanya cepat hilang','gas kopinya terperangkap'],['Ukuran lubang gas','bijinya lembap','aromanya lepas'],['Isi per toples','terlalu banyak udara','bijinya tertekan']]},
 botol:{j:'Produk',n:'Kopi Susu Botol',ch:4,h:9000,b:.18,s:1.3,y:'jeruk|rempah',x:'Produk kemasan yang terjual tiap hari tanpa memakai kapasitas bar',a:[['Kopi','kopinya kurang terasa','terlalu pahit',700],['Susu','terlalu ringan','terlalu berat',600],['Gula aren','kurang manis','terlalu manis',300]]}};
const RIS={lulus:75,harga:28000};
Object.assign(MENU,{
 jeruk:{n:'Es Kopi Jeruk',ch:3,flag:'riset_jeruk',price:24000,cold:1,spec:1,tub:1,bonus:1,dose:12,bean:'robusta',steps:['steep'],ice:0},
 rempah:{n:'Latte Rempah',ch:3,flag:'riset_rempah',price:28000,hot:1,esp:1,milk:1,bonus:1,dose:15,bean:'blend',steps:['tamp','extract','steam'],ice:0}});
Object.assign(MIXB,{jeruk:.07,rempah:.08});
const takarSah=u=>Array.isArray(u)&&u.length==3&&u.every(x=>Number.isInteger(x)&&x>0&&x<6);
const ris=id=>S.research[id]=S.research[id]||{t:RISET[id].a.map(()=>ri(1,5)),u:[3,3,3],n:0,l:null,b:null,q:0,uq:null};
const mutuRiset=id=>S.research[id]?.q||0,risetBuka=id=>{const R=RISET[id];return S.ch>=R.ch&&(!R.y||R.y.split('|').some(mutuRiset))};
const biayaRiset=id=>uang(RISET[id].b);
/* selisih terbesar dari takaran ideal menentukan komentar penguji */
function nilaiRiset(id,u){const R=RISET[id],d=ris(id).t.map((t,i)=>u[i]-t),s=Math.max(5,Math.round(100-d.reduce((a,x)=>a+Math.abs(x)*9+(Math.abs(x)>1?4:0),0)*R.s)),i=d.map(Math.abs).reduce((m,x,k,l)=>x>l[m]?k:m,0);
 return{s,k:d[i]?R.a[i][d[i]<0?1:2]:'sudah pas'}}
const bisaUji=id=>S.phase=='prep'&&risetBuka(id)&&S.risetD!=S.day&&S.cash>=biayaRiset(id);
function ujiRiset(id){if(!RISET[id]||!bisaUji(id))return null;const x=ris(id),c=biayaRiset(id),h=nilaiRiset(id,x.u);S.cash-=c;S.mon.oth+=c;S.risetD=S.day;x.n++;x.l={u:[...x.u],...h};if(!x.b||h.s>x.b.s)x.b={u:[...x.u],s:h.s};return x.l}
/* memakai hasil terbaik; boleh diulang kalau nanti ada hasil yang lebih baik */
const bisaPakai=id=>{const x=S.research[id];return S.phase=='prep'&&!!RISET[id]&&!!x?.b&&x.b.s>=RIS.lulus&&x.b.s>x.q};
function pakaiRiset(id){if(!bisaPakai(id))return false;const x=S.research[id],R=RISET[id];x.q=x.b.s;x.uq=[...x.b.u];if(R.m)S.flag['riset_'+R.m]=1;return true}
/* pengaruhnya, dipakai di tempat masing-masing */
const hppRacik=id=>{const x=S.research[id],R=RISET[id];return R.h+R.a.reduce((a,l,i)=>a+(l[3]||0)*(x?.uq?.[i]??3),0)};
const racikM=m=>RISET[m]?.m?hppRacik(m):0;
const risetF=m=>RISET[m]?.m&&mutuRiset(m)?.85+.3*(mutuRiset(m)-RIS.lulus)/(100-RIS.lulus):1;
const mutuEks=m=>MENU[m].esp&&mutuRiset('ekstraksi')?mutuRiset('ekstraksi')>=90?3:2:0;
const awetBiji=()=>mutuRiset('toples')?mutuRiset('toples')>=90?10:7:0;
/* kopi botol: laku mengikuti mutu, rating, dan suasana hari, hanya di hari kedai melayani pelanggan */
const botolSehari=()=>S.ch>3&&mutuRiset('botol')?(10+10*(mutuRiset('botol')-RIS.lulus)/(100-RIS.lulus))*clamp(rating()/4.3,.6,1.12)*(S.ch>4?1.3:1):0;
function jualBotol(){const D=S.D;if(!(D.cups+D.scups))return;const n=Math.floor(botolSehari()*rnd(.85,1.15)+Math.random());if(!n)return;D.bot=n*RIS.harga;D.other+=D.bot;const h=n*hppRacik('botol');D.cogs+=h;S.cash+=D.bot-h}
