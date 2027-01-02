/* Teras Kopi: Babak 4, flagship dan roastery: biji, antrean sangrai, staf, dan ceritanya. */
/* ================= BABAK 4: ROASTERY =================
 Angka: Balancing Lab dan roastingConfig v6. flavorDeltas v6 (skala 0-100) dibagi 10 supaya cocok dengan skala biji 1-10. */
CH[4]={n:'Flagship & Roastery',cups:150,orders:5,mix:{v60:.1,iced:.08,aren:.22,latte:.2,americano:.08,tubruk:.02,signature:.18,pastry:.12},fix:[['Sewa flagship',12e6],['Listrik & mesin',3.5e6],['Promosi',3e6]],goal:150e6,rate:0,sop:0,svc:1800000,tip:.05,help:6e6,mv:'Buka peta kota'};
CH[5]={...CH[4],n:'Jaringan Cabang',fix:CH[4].fix.concat([['Operasional Central Roastery',2.5e6]]),help:1e7,mv:'Tutup Buku Musim Pertama'};
const BUDI=4200000,GREEN={gayo:158000,toraja:148000,robusta:76000},UTIL=10000,DRUM=3,CORE=['v60','aren','latte','americano'];
const PF={light:{n:'Light',lo:196,hi:201,loss:.13,dx:[-1,1.8,1,-1.2],pk:[7,25],d:'Cerah dan fruity. V60 dan signature +6, menu susu −8.'},medium:{n:'Medium',lo:208,hi:214,loss:.16,dx:[.6,.2,1.2,0],pk:[5,21],d:'Karamel, manis seimbang. Semua menu +5.'},dark:{n:'Dark',lo:220,hi:226,loss:.19,dx:[1.6,-1.5,-.4,1.5],pk:[4,18],d:'Pekat dan smoky. Menu susu +6, V60 −10.'}};
Object.defineProperty(BEANS.blend,'n',{get:()=>S&&S.ch>3?'House Blend':'House Blend 70/30'});
const wd=()=>(S.day-1)%7,HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
Object.assign(STAFF,{tio:{n:'Tio',role:'Senior barista',skill:62,wage:3400000,cap:46,ch:4},rani:{n:'Rani',role:'Senior barista',skill:60,wage:3400000,cap:46,ch:4},gilang:{n:'Gilang',role:'Kepala bar baru',skill:58,wage:3400000,cap:46,ch:9}});
Object.assign(LOOK,{hendra:{o:'jas',s:'#d9a67c',h:'#3a3a3a',st:'short',c:'#26405a',g:1},budi:{s:'#a86f48',h:'#1f1512',st:'cap',c:'#7d4d2e',ap:1},bima:{o:'batik',s:'#c98d62',h:'#6b6b6b',st:'short',c:'#f0dc92',g:1},tio:{s:'#b57a50',h:'#1f1512',st:'short',c:'#54778a'},rani:{s:'#d9a67c',h:'#54683f',st:'hijab',c:'#b0713d'},gilang:{s:'#c98d62',h:'#2a1a12',st:'curly',c:'#7e9a70'}});
Object.assign(WHO,{hendra:'Hendra',budi:'Budi',bima:'Pak Bima',tio:'Tio',sari:'Sari',gilang:'Gilang'});
Object.assign(EV,{evt_viral_cat_head:{t:'Cat Head viral'},dilemma_investor_b4:{t:'Tawaran Hendra'},dilemma_staff_retention_dimas:{t:'Tawaran untuk Dimas'},dilemma_franchise_scandal_b5:{t:'Skandal cabang mitra'}});
/* pengunjung flagship lebih kritis: ulasan menilai mutu lebih ketat */
const crit=()=>S.ch>4?8:S.ch>3?6:0;
const F=k=>!!S.flag[k],news=t=>{S.news+=(S.news?' ':'')+t},roleOf=k=>k=='dimas'&&F('dimas_promoted_head')?'Head Barista':k=='sari'&&S.ch>3?'Senior barista':STAFF[k].role;
const staffList=()=>Object.keys(STAFF).filter(k=>S.staff[k]||((STAFF[k].ch||3)<=S.ch&&!(k=='dimas'&&F('dimas_departed'))));
const aura=()=>(F('dimas_promoted_head')&&S.staff.dimas?1.1:1)*(F('dimas_partner_track')?1.05:1)*mul('sopq'),moralB=()=>(S.end=='ending_3_cukup'?85:70)+(punya('baca')?8:0);
/* ---- harga biji mentah, racikan, dan stok hasil sangrai ---- */
const disc=b=>(F('hendra_equity_30')?.75:F('hendra_dual_tier')&&b=='blend'?.88:1)*(F('tamu_togar')?.95:1)*bijiF(),milkK=()=>F('hendra_dual_tier')?.88:1;
const cst=b=>S.ch>3&&S.beans[b].c||kg(b);
const green=g=>GREEN[g]*taniF(g)*(g=='gayo'&&on('gayo')?.8:g=='robusta'&&on('robup')?1.35:1);
const greenOf=b=>b=='blend'?Object.keys(S.bl).reduce((a,g)=>a+green(g)*S.bl[g]/100,0):green(b);
const roastCost=(b,k)=>rencana(b,k).tunai,roastOut=(k,pf,def,pv)=>k*1000*(1-PF[pf].loss-(PV[pv]?.sst||0))*(1-def);
function tasteOf(b,pf,dx,pv=S.roast.pv[b]){const off=[-.1,-.5,.8,.5],p=b=='blend'?[0,1,2,3].map(i=>Object.keys(S.bl).reduce((a,g)=>a+BEANS[g].p[i]*S.bl[g]/100,0)+off[i]):BEANS[b].p;return p.map((x,i)=>clamp(x+PF[pf].dx[i]+(dx?.[i]||0)+PV[pv].dx[i],0,11))}
function mixIn(b,n,r,pf,dq,c,p,pv){const x=S.beans[b],o=Math.max(0,x.g),w=(a,z)=>o>0?(a*o+z*n)/(o+n):z;x.r=w(x.r,r);x.dq=w(x.dq||0,dq);const q=x.p||BEANS[b].p;x.p=p.map((v,i)=>w(q[i],v));x.c=w(x.c||c,c);if(!x.pf||n>=o){x.pf=pf;x.pv=pv||'sedang'}x.g=o+n}
const compat=(m,pf,b,pv)=>{const M=MENU[m],so=b!='blend'&&b!='robusta',P=PF[pf]&&PV[pv]||PV.sedang;return(M.milk?P.su:M.spec||M.sig?P.man:0)+(pf=='medium'?5:pf=='light'?(M.milk?-8:(M.spec||M.sig)&&so?6:0):pf=='dark'?(M.milk?6:m=='v60'||m=='iced'?-10:0):0)};
const roastFx=(m,b)=>S.ch>3&&S.beans[b].pf?compat(m,S.beans[b].pf,b,S.beans[b].pv)+(S.beans[b].dq||0):0;
/* ---- antrean sangrai Budi: siap besok pagi, cacat 2% ---- */
const rcap=()=>(S.ch>4?15:12)+(punyaAlat('drum')?10:0),queued=b=>S.rq.filter(x=>x.b==b).reduce((a,x)=>a+roastOut(x.k,x.pf,.02+(x.cc||0),x.pv),0);
function askBudi(b,k){const R=rencana(b,k),c=R.tunai;if(S.cash<c||S.rqk+k>rcap())return false;ambilGudang(R);S.cash-=c;S.D.buy+=c;S.rqk+=k;S.rq.push({b,k,pf:S.pf[b],pv:S.roast.pv[b],c:R.modal,p:tasteOf(b,S.pf[b],R.dx),q:R.q,cc:R.cc});return true}
function roastReady(){for(const x of S.rq)terimaBudi(x);S.rq=[];S.rqk=0}
function netNeed(){const d=demand(),g={};for(const m in d){const b=defBean(m);g[b]=(g[b]||0)+d[m]*(S.sop[m]?.dose||MENU[m].dose)}for(const k of act('own')){if(!dariPusat(k))continue;const x=brNeed(k);for(const b in x)g[b]=(g[b]||0)+x[b]}return butuhJual(g)}
function autoRoast(){if(S.ch<4||!S.bauto)return;const g=netNeed(),bs=Object.keys(g).sort((a,b)=>(S.beans[a].g+queued(a))/g[a]-(S.beans[b].g+queued(b))/g[b]);for(const b of bs){const h=S.beans[b].g+queued(b);if(g[b]<1||h>g[b]*5)continue;let k=Math.min(rcap()-S.rqk,Math.ceil((g[b]*9-h)/820));while(k>0&&roastCost(b,k)>S.cash*(h<g[b]*2?.8:.4))k--;if(k>0)askBudi(b,k)}}
/* ---- latte art ---- */
const artSkill=()=>Math.max(S.mast||0,...Object.values(S.staff).map(x=>x.skill)),pats=()=>[[3,'Hati'],[5,'Rosetta'],[7,'Cat Head']].filter(x=>x[0]==3||S.ch>3&&artSkill()>=(x[0]==5?65:80)),ARTB={3:10,5:12,7:15};
/* ---- pilihan cerita Babak 4 ---- */
ST.tuntutan_senior=[['s','tio','Kak, kami dengar soal gaji Dimas. Kami senang dia tetap di sini. Tapi kerjaan kami di bar juga berat, jadi kami mau tanya, apa ada penyesuaian?'],['c']];
Object.assign(CHO,{
dilemma_investor_b4:{e:[
 ['Kas +Rp150.000.000. Reputasi −0,30 dan rating mentok di 4,2. Biaya biji −25%. Dua cabang pertama buka lebih cepat',0,()=>{S.flag.hendra_equity_30=1;S.cash+=150e6;rep(-.3);S.fast=2}],
 ['Tanpa dana. Reputasi +0,15, moral staf +10, menu manual brew +15% selama 14 hari',0,()=>{S.flag.independent_path=1;rep(.15);moralAll(10);fx('spec',1.15,14)}],
 ['Kas +Rp75.000.000 sekarang, +Rp75.000.000 lagi kalau rating minimal 4,3 pada hari ke-60. Reputasi −0,05, biaya susu dan House Blend −12%',0,()=>{S.flag.hendra_dual_tier=1;S.cash+=75e6;rep(-.05);S.kpi=S.day+60},()=>rating()>=4.3,'butuh rating 4,3']]},
dilemma_staff_retention_dimas:{e:[
 ['Gaji Dimas jadi Rp6.720.000 per bulan. Moral tim lain −5, dan staf senior mungkin ikut menuntut',0,()=>{S.flag.high_wage_benchmark=1;moralAll(-5);const x=S.staff.dimas;x.wage=6720000;x.moral=100;S.swd=S.day+ri(20,45)}],
 ['Gaji Dimas jadi Rp5.280.000 per bulan ditambah 5% laba bersih. Moral tim +12, konsistensi +5%, bahan terbuang berkurang',0,()=>{S.flag.dimas_partner_track=1;moralAll(12);const x=S.staff.dimas;x.wage=5280000;x.moral=95}],
 ['Dimas pergi, Gilang menggantikan dengan gaji Rp3.400.000. Moral tim −15 selama 20 hari, mutu seduhan staf turun sekitar 15% selama 30 hari',0,()=>{S.flag.dimas_departed=1;delete S.staff.dimas;hire('gilang');moralAll(-15);S.later.push({d:S.day+20,r:0,m:15});fx('sopq',rnd(.82,.88),30);S.comp=S.day+ri(35,60)}]]},
tuntutan_senior:{l:['Naikkan gaji senior 10%','Jelaskan struktur gaji, belum bisa naik'],e:[['Beban gaji bertambah, moral tim +8',0,()=>{for(const k in S.staff)if(k!='dimas')S.staff[k].wage=Math.round(S.staff[k].wage*1.1);moralAll(8)}],['Moral tim −12',0,()=>moralAll(-12)]]},
evt_viral_cat_head:{e:[['Pelanggan +60% selama 3 hari. Moral staf −12, mesin −8%. Reputasi +0,15 kalau mutu rata-rata tetap 82 ke atas',0,()=>{fx('all',1.6,3);moralAll(-12);S.health=Math.max(5,S.health-8);S.catq=S.day+3}],['Pelanggan +25% selama 3 hari, moral staf +5, reputasi +0,10',0,()=>{fx('all',1.25,3);moralAll(5);rep(.1)}]]}});
{const g=CHO.evt_gasket_leak,h=CHO.evt_gayo_bumper_harvest;g.e4=[['Kas −Rp1.500.000, pelanggan −20% hari ini, mesin kembali 100%',1500000,g.e[0][2]],g.e[1]];
 const gb=(k,c)=>[`Kas −${rp(c)}, biji mentah ${k} kg langsung disangrai Budi`,c,()=>{const n=roastOut(k,S.pf.gayo,.02);mixIn('gayo',n,S.day-1,S.pf.gayo,0,c/n*1000,tasteOf('gayo',S.pf.gayo))}];h.e4=[gb(10,1364000),gb(3,409200)]}
const okDl=s=>s.day>=(s.dl||0)+5;
SCN.push(['ch4_sc1_batch_perdana',s=>s.ch==4],['ch4_sc2_nama_dilirik',s=>s.ch==4&&s.cd>=4],['dilemma_investor_b4',s=>s.ch==4&&s.hr>=14&&s.cash>=75e6&&okDl(s)],['dilemma_staff_retention_dimas',s=>s.ch>3&&s.staff.dimas&&s.dimP&&s.day>=s.dimP+60&&okDl(s)],['tuntutan_senior',s=>s.swd&&s.day>=s.swd]);
TRANS[4]='trans_ch4_to_ch5_peta_kota';ROLL.push(['evt_viral_cat_head',4,()=>artSkill()>=80&&S.day-(S.artD??-9)<=3&&S.day>(S.vir||0)?.15:0]);EVPRE.evt_viral_cat_head=()=>{S.vir=S.day+45};
Object.assign(HOOK,{
 confirm_move_ch4_roastery:()=>confirmMove(card('Pindah ke Flagship & Roastery?',[['Gedung, mesin drum, dan renovasi',rp(-FLAG)],['Modal kerja di Babak 4',rp(S.cash-FLAG),'t'],['Sewa per bulan',rp(12e6)],['Gaji tim per bulan',rp(4.8e6+BUDI+6.8e6)]],'Dimas naik jadi Head Barista, Budi datang sebagai roaster, dan Sari bersama Tio jadi barista senior.'),'Pindah ke flagship',()=>{S.flag.dimas_promoted_head=S.flag.signature=1;S.dimP=S.day;S.hr=0;
  if(!S.staff.dimas)hire('dimas');if(!S.staff.sari)hire('sari');hire('tio');const d=S.staff.dimas,s=S.staff.sari;d.wage=4800000;d.skill=Math.max(d.skill,68);s.wage=3400000;s.skill=Math.max(s.skill,60);move(4,-FLAG)}),
 unlock_ch4_roastery_and_rosetta:()=>{const go=()=>{$('go').onclick=()=>roastGame('blend',1,'medium',0,runScene)};modal(card('Terbuka di Babak 4',[['Sangrai biji sendiri','Buku usaha'],['Racikan House Blend','Bebas diatur'],['Profil Light, Medium, Dark','Baru'],['Yuzu Espresso Tonic','Rp32.000'],['Latte art: Rosetta','Skill 65'],['Pola rahasia','Skill 80']],'Budi menjaga stok biji setiap hari. Coba dulu satu batch House Blend 1 kg, profil Medium. Batch ini gratis.')+'<button class="pri big" id="go" style="margin-top:16px">Mulai batch pertama</button>');go()},
 unlock_ch5_expansion_map:()=>{const due=proBill();confirmMove(card('Buka jaringan cabang?',[...Object.values(DIST).map(d=>[d.n,rp(d.cx+d.wc)]),['Kas untuk mulai',rp(S.cash),'t']],`Setiap distrik bisa diisi satu cabang sendiri atau satu mitra lisensi. Tagihan Babak 4 yang sudah berjalan, ${rp(due)}, ikut ditagih 30 hari lagi.`),'Buka peta kota',()=>{S.due=due;S.seen[S.sc.id]=1;S.sc=null;S.flag.unlock_chapter_5=1;S.ch=5;S.cd=1;S.lm=null;S.mon=newMon();for(const k in S.staff)S.staff[k].hd=S.day;closeM();kartuBabak(5);prep();tab='peta';render();checkScene()})}});
const proBill=()=>Math.round(bills().filter(x=>!x[2]&&x[1]>0).reduce((a,x)=>a+x[1],0)*((S.cd-1)%30)/30);
/* ---- tiap pagi mulai Babak 4 ---- */
function day45(){if(S.ch<4)return;roastReady();kirimKontrak();
 if(S.kpi&&S.day>=S.kpi){S.kpi=0;if(rating()>=4.3){S.flag.hendra_dual_tier_kpi_passed=1;S.cash+=75e6;news('Audit Hendra lulus. Rating bertahan 4,3 dan dana tahap 2 Rp75.000.000 cair.')}else news('Audit Hendra tidak lulus karena rating di bawah 4,3. Dana tahap 2 ditarik.')}
 if(S.catq&&S.day>=S.catq){S.catq=0;if(S.lastQ>=82){rep(.15);news('Mutu tetap terjaga saat ramai Cat Head. Reputasi +0,15.')}else news('Banyak pengunjung Cat Head yang merasa minumannya biasa saja.')}
 if(S.ch>4)day5()}
