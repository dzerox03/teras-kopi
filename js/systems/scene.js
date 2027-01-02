/* Teras Kopi: urutan adegan, pilihan, dan kejadian harian. */
/* ================= ALUR CERITA =================
 Langkah: ['v',narasi] ['n',pemberitahuan] ['s',siapa,ucapan,gerak] ['h',adegan main] ['b',skor min,[siapa,teks,gerak],[...]] ['c'] pilihan */
ST.trans_ch1_to_ch2_pindah_teras.push(['h','confirm_move_ch2']);
ST.laras1=[['s','laras','Saya mencium wangi kopi dari pagar. Saya Laras, tetangga ujung gang, pensiunan guru.'],['s','laras','Teras rumah kosong saya itu menghadap jalan. Sayang kalau cuma jadi tempat sandal. Pikirkan, ya.']];
ST.lelah=[['s','raka','Mukamu kusut, Bro. Antre panjang, komplain datang, tangan pegal, ya?'],['s','raka','Kamu mau tetap begini atau atur ritme?'],['c']];
const SCN=[['ch1_sc1_malam_pertama',s=>s.ch==1&&s.cd==1],['ch1_sc2_tamu_pertama',s=>s.ch==1&&s.seen.ch1_sc1_malam_pertama],['laras1',s=>s.ch==1&&s.cd>=10],
 ['ch2_sc1_pagi_pembukaan',s=>s.ch==2],['ch2_sc2_ujian_pertama',s=>s.ch==2],['ch2_sc2b',s=>s.ch==2&&s.cd>=2],['lelah',s=>s.ch==2&&s.cd>=15],
 ['ch3_sc1_barista_pertama',s=>s.ch==3],['ch3_sc2_tamu_diam_diam',s=>s.ch==3&&s.cd>=2],['dilemma_price_war_b34',s=>s.ch==3&&s.cd>=21]];
for(const k in TETAP){const T=TETAP[k];LOOK[k]=LK[T.lk];for(let i=1;i<4;i++)SCN.push([`tamu_${k}_${i}`,s=>s.tetap[k]?.h>=AKRAB[i-1]&&s.tmD<s.day&&(i<2||s.seen[`tamu_${k}_${i-1}`])])}
for(const i of[1,2])for(const k in TETAP)SCN.push([`kisah_${k}_${i}`,s=>kisahSiap(k,i,s)]);
Object.assign(ST,CERITA);
const TRANS={1:'trans_ch1_to_ch2_pindah_teras',2:'trans_ch2_to_ch3_ruko',3:'trans_ch3_to_ch4_roastery'};
const moralAll=n=>Object.values(S.staff).forEach(x=>x.moral=clamp(x.moral+n,0,100));
/* tiap pilihan: [keterangan, biaya kas, efek] sesuai urutan pilihan di EVT */
const CHO={
lelah:{l:['Kejar kualitas, biar antre sedikit','Kejar kecepatan'],e:[['Pelanggan 25% lebih sabar',0,()=>{S.pat=1.25}],['Sekitar 4 gelas tambahan per hari',0,()=>{S.xo=4}]]},
dilemma_price_war_b34:{e:[
 ['Ramai +25% selama 14 hari lalu −15%. Untung Es Kopi Susu Aren tinggal Rp1.500 per gelas. Reputasi −0,10, moral staf −15',0,()=>{S.flag.price_war_burn=1;rep(-.1);fx('all',1.25,14);fx('b1g1',1,14);fx('aren',2.2,14);fx('all',.85,14,14);moralAll(-15)}],
 ['Kas −Rp2.500.000, sepi 20% selama 10 hari, lalu peminat manual brew naik 15% untuk seterusnya. Reputasi +0,25, moral staf +8',2500000,()=>{S.flag.craft_loyal=1;rep(.25);fx('all',.8,10);fx('spec',1.15,1e5,10);moralAll(8)}],
 ['Kas −Rp4.000.000, sepi 5% sementara. Menu Yuzu Espresso Tonic terbuka dan pastry lebih laku. Reputasi +0,15',4000000,()=>{S.flag.signature_counter=S.flag.signature=1;rep(.15);fx('all',.95,10)}]]},
evt_heavy_rain:{e:[['Menu dingin −35%, menu panas +45%. Moral staf +5',0,()=>{fx('hotdisc',1,1);fx('cold',.65,1);fx('hot',1.45,1);moralAll(5)}],['Pelanggan −25% hari ini',0,()=>fx('all',.75,1)]]},
evt_heatwave:{e:[['Kas −Rp75.000, menu dingin +40% hari ini',75000,()=>fx('cold',1.4,1)],['Rasa menu dingin −12 poin, rawan ulasan buruk',0,()=>{fx('s_cold',-12,1);fx('grump',.2,1)}]]},
evt_gasket_leak:{e:[['Kas −Rp850.000, pelanggan −20% hari ini, mesin kembali 100%',850000,()=>{fx('all',.8,1);S.health=100;S.svcD=S.day}],['Menu espresso dikunci 2 hari dan pelanggan −30%. Mesin tetap rusak sampai diservis',0,()=>{S.health=4;fx('noesp',1,2);fx('all',.7,2)}]]},
evt_blackout:{e:[['Pelanggan −25%, moral staf −8, reputasi +0,08',0,()=>{fx('all',.75,1);moralAll(-8);rep(.08)}],['Kas −Rp350.000, kedai berjalan normal',350000,()=>{}],['Omzet hari ini turun sekitar 40%, moral staf +5',0,()=>{fx('all',.6,1);moralAll(5)}]]},
evt_chiller_issue:{e:[['Semua susu dibuang. Kas −Rp480.000 untuk susu baru, rasa aman',480000,()=>{S.D.waste0=milkN()*COST.milk;S.milk=[{n:145,d:S.day}]}],['Rasa menu susu −18 poin hari ini. Pelanggan yang kecewa bisa mengeluh',0,()=>fx('s_milk',-18,1)]]},
evt_queue_complaint_tweet:{e:[['Kas −Rp300.000. Reputasi −0,05 lalu pulih +0,10 di hari ke-3',300000,()=>{rep(-.05);S.later.push({d:S.day+3,r:.1})}],['Reputasi −0,25, pelanggan −15% selama 3 hari',0,()=>{rep(-.25);fx('all',.85,3)}]]},
evt_citrus_espresso_trend:{e:[['Kas −Rp1.200.000, pelanggan +20% selama 5 hari. Menu Yuzu Espresso Tonic terbuka',1200000,()=>{S.flag.signature=1;fx('all',1.2,5)}],['Tidak ada biaya, reputasi +0,05',0,()=>rep(.05)]]},
evt_gayo_bumper_harvest:{e:[['Kas −Rp2.080.000, stok Gayo +10 kg. Rasa turun kalau tidak habis dalam 30 hari',2080000,()=>stockIn('gayo',10000,5)],['Kas −Rp624.000, stok Gayo +3 kg',624000,()=>stockIn('gayo',3000,5)]]},
evt_temanggung_harvest_failure:{e:[['HPP menu House Blend +Rp460 per gelas selama 10 hari, reputasi +0,10',0,()=>rep(.1)],['Harga menu susu +Rp2.000 selama 10 hari, peminatnya −15%',0,()=>{fx('milkup',1,10);fx('milk',.85,10)}],['HPP tetap, tetapi rasa House Blend bergeser 10 hari. Reputasi bisa turun 0,08',0,()=>{fx('blend50',1,10);if(Math.random()<.5)S.later.push({d:S.day+2,r:-.08})}]]}};
const EVPRE={evt_gayo_bumper_harvest:()=>fx('gayo',1,7),evt_temanggung_harvest_failure:()=>fx('robup',1,10)};
/* peluang per hari; aturan v4: paling banyak satu kejadian tiap 3-5 hari */
const ROLL=[['evt_gasket_leak',2,()=>S.health<50||S.day-S.svcD>35?.25:0],['evt_queue_complaint_tweet',2,()=>S.lostY>=2?.6:0],['evt_temanggung_harvest_failure',3,()=>.1/30],['evt_gayo_bumper_harvest',2,()=>.12/30],['evt_citrus_espresso_trend',3,()=>.1/7],['evt_blackout',3,()=>.08],['evt_chiller_issue',3,()=>milkN()>=34?.1:0],['evt_heavy_rain',2,()=>.18],['evt_heatwave',2,()=>.15]];
if(1){const q=EVT.evt_queue_complaint_tweet.l,g=EVT.evt_gasket_leak.l;EVT.evt_queue_complaint_tweet.solo=q.filter(x=>x[1]!='dimas');EVT.evt_gasket_leak.solo=g.map(x=>x[1]=='dimas'?[x[0],x[1],x[2].replace('pas aku narik shot','pas Kakak narik shot')]:x)}
function lines(c){if(ST[c.id])return ST[c.id];const E=EVT[c.id],l=S.ch==2&&E.solo||E.l,r=l.concat([['c']],c.k!=null&&E.r[c.k]||[]);return S.flag.dimas_departed&&c.id.startsWith('evt_')?r.map(x=>x[1]=='dimas'?[x[0],'gilang',...x.slice(2)]:x):r}
const sopOpen=()=>S.flag.kunci_sop||S.seen.ch1_sc2_tamu_pertama;
const nextScene=()=>S.pend||SCN.find(x=>!S.seen[x[0]]&&x[1](S))?.[0];
function checkScene(){if(S.phase!='prep'||B)return;if(S.sc)return runScene();const id=nextScene();if(id)playScene(id)}
function playScene(id){S.sc={id,i:0};if(EVT[id]){S.ev=id;EVPRE[id]?.()}save();drawScene();runScene()}
function endScene(){const id=S.sc.id;S.seen[id]=1;if(id.startsWith('dilemma_'))S.dl=S.day;if(id=='tuntutan_senior')S.swd=0;if(/^(tamu|kisah)_/.test(id))S.tmD=S.day;if(id.startsWith('kisah_'))selesaiKisah();S.sc=null;if(S.pend==id)S.pend=null;closeM();save(1);render();checkScene()}
const WHO={pemain:'Kamu',raka:'Raka',laras:'Bu Laras',dimas:'Dimas',nadia:'Nadia',pemasok:'Pemasok biji',...Object.fromEntries(Object.keys(TETAP).map(k=>[k,TETAP[k].n]))};
