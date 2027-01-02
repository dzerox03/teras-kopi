/* Teras Kopi: menaikkan simpanan lama ke versi terbaru dan memeriksa isinya. */
/* Simpanan naik satu versi per langkah: v1 -> v2 -> v3, lalu diperiksa. Menjalankannya berulang kali tidak mengubah apa pun lagi.
   Mulai v3 ada tempat untuk sistem 2.0 (competitors, playerSkills, research, choices, achievements, dailyQuests); pelanggan tetap memakai kolom tetap. */
function migrate(o){if(!o||![1,2,3].includes(+o.v))return null;if(o.v==1)o=v1ke2(o);if(o.v==2)o=v2ke3(o);return rapikan(o)}
function v2ke3(o){if(o.mast==null)o.mast=Math.min(60,(o.arts||0)*1.5);delete o.won;o.lic=o.lic||{};for(const b in o.br)if(o.br[b]?.t=='fr')o.lic[b]=1;
 if(Array.isArray(o.cks))o.cks=o.cks.map(c=>{try{return{d:c.d,s:JSON.stringify(migrate(JSON.parse(c.s)))}}catch(e){return null}});
 o.v=3;return o}
/* lengkapi kolom yang belum ada dan ganti nilai yang tidak sah. Yang diganti dicatat di o.fix supaya pemain diberi tahu. */
function rapikan(o){const ada=Number.isFinite,obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),fix=new Set(o.fix||[]),salah=n=>fix.add(n),f=fresh(typeof o.name=='string'&&o.name?o.name.slice(0,22):'Teras Kopi');
 /* tiap angka di d harus angka di x; kolom yang memang belum ada diisi tanpa dicatat */
 const angka=(x,d,n)=>{for(const k in d)if(typeof d[k]=='number'&&!ada(x[k])){if(k in x)salah(n);x[k]=d[k]}return x},saring=(k,ok,n)=>{const l=o[k].filter(x=>{try{return ok(x)}catch(e){return false}});if(l.length<o[k].length){salah(n);o[k]=l}};
 o.name=f.name;if(!Array.isArray(o.cks))o.cks=[];o.cks=o.cks.filter(c=>{try{return ada(c.d)&&JSON.parse(c.s).v>0}catch(e){return false}});
 let akhir=null;const titik=()=>{if(!akhir)try{akhir=JSON.parse(o.cks[o.cks.length-1].s)}catch(e){akhir={}}return akhir};
 if(!CH[o.ch]){salah('babak');const s=o.seen||{};o.ch=s.trans_ch4_to_ch5_peta_kota?5:s[TRANS[3]]?4:s[TRANS[2]]?3:s[TRANS[1]]?2:1}
 if(!ada(o.day)||o.day<1){salah('hari');o.day=ada(titik().day)?titik().day:ada(o.cd)?Math.max(1,o.cd):1}
 if(!ada(o.cd)||o.cd<1){salah('hari');o.cd=ada(titik().cd)&&titik().ch==o.ch?titik().cd:1}
 if(!ada(o.cash)){salah('kas');o.cash=ada(titik().cash)?titik().cash:CH[o.ch].help}
 f.svcD=f.evNext=o.day;
 for(const k in f){const d=f[k];if(!(k in o)){if(k=='beans')salah('stok');o[k]=d;continue}if(d===null)continue;
  if(typeof d=='number'?!ada(o[k]):Array.isArray(d)?!Array.isArray(o[k]):typeof d=='object'?!obj(o[k]):typeof d!=typeof o[k]){salah(k=='beans'?'stok':'lainnya');o[k]=d}}
 for(const b in f.beans)if(!obj(o.beans[b])){salah('stok');o.beans[b]=f.beans[b]}else{angka(o.beans[b],{g:0,r:0},'stok');if(o.beans[b].g<0){salah('stok');o.beans[b].g=0}}
 for(const k of['syr','pack'])if(o[k]<0){salah('stok');o[k]=0}
 saring('milk',l=>ada(l.n)&&ada(l.d),'stok');saring('rq',x=>BEANS[x.b]&&ada(x.k),'stok');angka(o.bl,f.bl,'stok');for(const b in f.pf)if(!PF[o.pf[b]])o.pf[b]=f.pf[b];
 angka(o.price,f.price,'menu');for(const m in o.sop){const s=o.sop[m];if(!MENU[m]||s&&!(BEANS[s.b]&&ada(s.q)&&ada(s.dose))){salah('menu');delete o.sop[m]}}
 for(const k in o.staff){const x=o.staff[k],d=STAFF[k];if(!d||!obj(x)){salah('staf');delete o.staff[k];continue}for(const n of['skill','wage'])if(!ada(x[n]))salah('staf');angka(x,{skill:d.skill,wage:d.wage,moral:80,stam:100},'staf');if('hd'in x&&!ada(x.hd))x.hd=o.day;if('sp'in x&&!SPESIAL[x.sp]){salah('staf');delete x.sp}if('sd'in x&&!ada(x.sd))delete x.sd}
 for(const k in o.br){const x=o.br[k];if(!DIST[k]||!obj(x)||!['own','fr'].includes(x.t)){salah('cabang');delete o.br[k];continue}angka(x,{o:o.day,m:75},'cabang');if(!obj(x.st))x.st={};if(x.o<=o.day&&!ada(x.hd))x.hd=x.o;if('wc'in x&&!ada(x.wc)){salah('cabang');x.wc=0}for(const[n,L]of[['mg',MANAJER],['kb',KEBIJAKAN],['sb',SUMBER],['kt',KONTRAK]])if(n in x&&!L[x[n]]){salah('cabang');delete x[n]}for(const n of['md','kd','gj'])if(n in x&&!ada(x[n]))delete x[n];for(const n of['bl','bk'])if(n in x){if(obj(x[n]))angka(x[n],BUKU,'cabang');else{salah('cabang');delete x[n]}}if('tr'in x&&!(Array.isArray(x.tr)&&x.tr.every(ada)))delete x.tr}
 for(const k in o.tetap)if(!TETAP[k]||!obj(o.tetap[k])){salah('pelanggan');delete o.tetap[k]}else{const x=angka(o.tetap[k],{h:0,n:0,d:0},'pelanggan');angka(x,{l:loyalAwal(x.h)},'pelanggan');x.l=Math.min(100,Math.max(0,x.l));for(const n of['b','u'])if(n in x&&!ada(x[n])){salah('pelanggan');delete x[n]}if(!('r'in x))x.r=[];if(!Array.isArray(x.r)){salah('pelanggan');x.r=[]}const r=x.r.filter(v=>obj(v)&&ada(v.d)&&ada(v.n)&&Array.isArray(v.a));if(r.length<x.r.length){salah('pelanggan');x.r=r}}
 for(const k in o.kabarT){const x=o.kabarT[k];if(!TETAP[k]||!obj(x)||typeof x.t!='string'){salah('pelanggan');delete o.kabarT[k]}}
 for(const k in o.kenal)if(!RELASI.some(p=>pasang2(p)==k)||!ada(o.kenal[k])){salah('pelanggan');delete o.kenal[k]}
 for(const k of['tamu','antreT'])saring(k,x=>TETAP[x],'pelanggan');saring('queue',x=>MENU[x.m]&&ada(x.q)&&(!x.id||TETAP[x.id]),'pelanggan');
 saring('rev',x=>ada(x.s)&&typeof x.t=='string','ulasan');if(!o.rev.length)o.rev=f.rev;
 saring('fx',x=>ada(x.a)&&ada(x.b)&&ada(x.f),'lainnya');saring('later',x=>ada(x.d)&&ada(x.r),'lainnya');saring('lanjut',x=>EVT[x.id]&&ada(x.d),'cerita');for(const k in o.competitors){const x=o.competitors[k],P=PESAING[k];if(!P||!obj(x)){salah('lainnya');delete o.competitors[k];continue}angka(x,{h:P.h,q:P.q,r:P.r,p:P.p,m:P.m,o:o.day,pr:0,t:0},'lainnya')}saring('pasar',x=>ada(x.d)&&typeof x.t=='string','lainnya');for(const[k,L]of[['tren',TREN],['promo',PROMO]])if(o[k]&&!(L[o[k].id]&&ada(o[k].d))){salah('lainnya');o[k]=null}for(const k in o.promoC)if(!ada(o.promoC[k])){salah('lainnya');delete o.promoC[k]}o.digital=clamp(o.digital,0,100);for(const k in o.playerSkills){const v=o.playerSkills[k];if(!KEMAMPUAN[k]||!Number.isInteger(v)||v<0||v>3){salah('lainnya');delete o.playerSkills[k]}}for(const k in o.research){const x=o.research[k],h=v=>obj(v)&&takarSah(v.u)&&ada(v.s);if(!RISET[k]||!obj(x)||!takarSah(x.t)||!takarSah(x.u)||!ada(x.n)||!ada(x.q)||x.l!==null&&!(h(x.l)&&typeof x.l.k=='string')||x.b!==null&&!h(x.b)||x.uq!==null&&!takarSah(x.uq)){salah('lainnya');delete o.research[k];if(RISET[k]?.m&&obj(o.flag))delete o.flag['riset_'+k]}}{const g=o.gaya,a=gayaAwal();for(const k in GAYA)if(!gayaSah(k,g[k])){if(k in g)salah('lainnya');g[k]=a[k]}g.kaca=+g.kaca;if(!obj(g.punya)){if('punya'in g)salah('lainnya');g.punya={}}for(const k in g.punya)if(!PAJANG[k]||![0,1].includes(g.punya[k])){salah('lainnya');delete g.punya[k]}}saring('dailyQuests',x=>HARIAN[x.id]&&ada(x.n),'lainnya');if(o.qw&&!(MINGGUAN[o.qw.id]&&ada(o.qw.n)&&ada(o.qw.d))){salah('lainnya');o.qw=null}angka(o.hit,f.hit,'lainnya');for(const k in o.achievements)if(!ada(o.achievements[k])){salah('lainnya');delete o.achievements[k]}for(const k in o.choices)if(!obj(o.choices[k])||!ada(o.choices[k].d)){salah('cerita');delete o.choices[k]}saring('hist',x=>ada(x.n)&&ada(x.d),'laporan');saring('cq',ada,'laporan');
 saring('debt',x=>ada(x.left)&&ada(x.pay),'utang');if(o.loan&&!(ada(o.loan.amt)&&ada(o.loan.due))){salah('utang');o.loan=null}
 angka(o.mon,newMon(),'laporan');{const D=newDay(),n=fix.size;let kosong=0;for(const k in D)if(!(k in o.D)||Array.isArray(D[k])&&!Array.isArray(o.D[k])){kosong=1;o.D[k]=D[k]}angka(o.D,D,'laporan');if('qs'in o.D&&!(Array.isArray(o.D.qs)&&o.D.qs.every(x=>typeof x=='string')))delete o.D.qs;if(o.phase=='report'&&(fix.size>n||kosong||!ada(o.D.net)))o.phase='prep'}
 if(!['prep','open','report'].includes(o.phase)||o.phase=='open'&&!obj(o.dm)){salah('hari');o.phase='prep';o.queue=[]}
 if(o.sc&&!((ST[o.sc.id]||EVT[o.sc.id])&&ada(o.sc.i))){salah('cerita');o.sc=null}if(o.pend&&!EVT[o.pend]){salah('cerita');o.pend=null}if(o.end&&!END[o.end]){salah('cerita');delete o.end}
 for(const k in o.proyek)if(!PROYEK[k]||!(Number.isInteger(o.proyek[k])&&o.proyek[k]>0)){salah('lainnya');delete o.proyek[k]}
 if(o.musim){const m=o.musim;if(!obj(m)||!MUSIM[m.j]||!ada(m.b)){salah('lainnya');o.musim=null}else{angka(m,{n:1,a:o.day,l:0,g:0,k:0,tl:MUS.min,tg:0,om:0,bt:0,tot:0},'lainnya');if(!obj(m.h0))m.h0={};angka(m.h0,{khusus:o.hit.khusus||0,harian:o.hit.harian||0},'lainnya');if(!obj(m.r)||!MUSIM[m.r.j])m.r=null}}
 rapiRoast(o,salah);rapiKota(o,salah);rapiRinci(o,f,salah,angka,saring);
 if('jejak'in o&&!(Array.isArray(o.jejak)&&o.jejak.every(x=>typeof x=='string')))delete o.jejak;
 if(fix.size)o.fix=[...fix];return o}
/* isi yang lebih dalam: kolom yang rusak diganti atau dibuang supaya tidak muncul sebagai NaN atau menghentikan tampilan */
function rapiRinci(o,f,salah,angka,saring){const ada=Number.isFinite,obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),rasa=p=>Array.isArray(p)&&p.length==4&&p.every(ada),buang=(x,k,ok,n)=>{if(k in x&&!ok(x[k])){salah(n);delete x[k]}};
 for(const k of['day','cd'])if(!Number.isInteger(o[k])){salah('hari');o[k]=Math.floor(o[k])}
 {const l=Object.keys(f.bl),t=l.reduce((a,b)=>a+o.bl[b],0);if(t!=100||l.some(b=>o.bl[b]<0)||Object.keys(o.bl).length>l.length){salah('stok');o.bl=f.bl}}
 for(const k of['sop','last'])for(const m in o[k]){const s=o[k][m],es=m.startsWith('iced');if((es||m.startsWith('v60'))&&obj(s)&&!('x'in s))s.x=es?30:16;if(s&&!(obj(s)&&BEANS[s.b]&&[s.g,s.t,s.dose].every(ada)&&(!('x'in s)||ada(s.x)))){salah('menu');delete o[k][m]}}
 for(const m in f.price)if(o.price[m]<1000||o.price[m]>1e6){salah('menu');o.price[m]=f.price[m]}
 for(const b in o.beans){if(!f.beans[b]||!obj(o.beans[b])){salah('stok');delete o.beans[b];continue}const x=o.beans[b];for(const[k,ok]of[['p',rasa],['dq',ada],['c',ada],['pf',v=>v==null||v=='beli'||!!PF[v]],['pv',v=>v==null||!!PV[v]]])buang(x,k,ok,'stok')}
 saring('rq',x=>PF[x.pf]&&ada(x.c)&&rasa(x.p)&&(x.pv==null||PV[x.pv]),'stok');
 saring('queue',x=>TASTE[x.t]&&typeof x.nm=='string'&&obj(x.l)&&['s','h','c'].every(k=>typeof x.l[k]=='string')&&(!x.sw||SWEET[x.sw])&&(!x.hv||typeof x.hv=='string'),'pelanggan');
 saring('hist',x=>ada(x.d)&&ada(x.n),'laporan');
 for(const x of o.debt)if(typeof x.n!='string'){salah('utang');x.n='Cicilan'}
 if(o.lastQ<0||o.lastQ>100){salah('laporan');o.lastQ=clamp(o.lastQ,0,100)}
 if('kpi'in o&&!ada(o.kpi)){salah('lainnya');o.kpi=o.flag.hendra_dual_tier&&!o.flag.hendra_dual_tier_kpi_passed?o.day+30:0}
 if('due'in o&&!ada(o.due)){salah('utang');o.due=0}
 if(o.lm!==null){if(obj(o.lm))angka(o.lm,newMon(),'laporan');else{salah('laporan');o.lm=null}if(o.lm&&'roy'in o.lm&&!ada(o.lm.roy)){salah('laporan');o.lm.roy=0}}
 if('roy'in o.mon&&!ada(o.mon.roy)){salah('laporan');o.mon.roy=0}
 if('lbr'in o){if(!obj(o.lbr)){salah('laporan');delete o.lbr}else for(const k in o.lbr)buang(o.lbr,k,ada,'laporan')}
 for(const k in o.staff)buang(o.staff[k],'did',ada,'staf');
 for(const k in o.br){const x=o.br[k];for(const b in x.st)if(!BEANS[b]||!ada(x.st[b])){salah('cabang');delete x.st[b]}for(const n of['q','gr','roy'])buang(x,n,ada,'cabang')}
 if(o.dm!=null&&(!obj(o.dm)||!Object.values(o.dm).every(ada)||!Object.keys(o.dm).every(m=>MENU[m]))){salah('hari');delete o.dm;if(o.phase=='open'){o.phase='prep';o.queue=[]}}
 if(o.sc&&!(Number.isInteger(o.sc.i)&&o.sc.i>=0)){salah('cerita');o.sc=null}}
/* Simpanan v1: kemajuan dipertahankan, angka dan urutan ceritanya disesuaikan ke rancangan v4. */
function v1ke2(o){const s=fresh(String(typeof o.name=='string'&&o.name||'Teras Kopi').slice(0,22)),k=clamp(+o.ch||1,1,3);
 Object.assign(s,{ch:k,day:Math.max(1,+o.day||1),cd:Math.max(1,+o.cd||1),cash:Math.max(+o.cash||0,[0,300000,3e6,8e6][k]),syr:+o.syr||0,pack:Math.max(25,+o.pack||0),milk:Array.isArray(o.milk)?o.milk:[],health:clamp(o.health??100,0,100),brews:+o.brews||0,arts:+o.arts||0,pat:o.pat||1,xo:o.xo?4:0,at:+o.at||0,mig:1});
 s.svcD=s.day;s.evNext=s.day+3;if(o.rev?.length)s.rev=o.rev;if(Array.isArray(o.hist))s.hist=o.hist.slice(-28);if(o.gear)for(const g in GEAR)if(o.gear[g])s.gear[g]=1;
 for(const b in s.beans)if(o.beans?.[b])s.beans[b]={g:+o.beans[b].g||0,r:+o.beans[b].r||0};
 for(const m in MENU){if(o.sop?.[m])s.sop[m]=o.sop[m];if(o.price?.[m])s.price[m]=o.price[m]}if(o.last)s.last={...o.last};if(k<3)delete s.sop.latte;
 if(o.seen?.intro&&(k>1||s.cd>1||o.hist?.length)){s.seen.ch1_sc1_malam_pertama=s.seen.ch1_sc2_tamu_pertama=1;s.flag.raka_paid=1}if(o.seen?.laras1||k>1)s.seen.laras1=1;
 const n='Cicilan mesin & gerobak';
 if(k>1){s.seen[TRANS[1]]=1;s.flag.unlock_chapter_2=s.flag.met_dimas=1;if(k==2){s.debt=[{n,left:1e7,pay:1e6}];if(s.cd>1)for(const x of['ch2_sc1_pagi_pembukaan','ch2_sc2_ujian_pertama','ch2_sc2b'])s.seen[x]=1}if(o.seen?.lelah||k==3)s.seen.lelah=1}
 if(k==3){for(const x of['ch2_sc1_pagi_pembukaan','ch2_sc2_ujian_pertama','ch2_sc2b',TRANS[2]])s.seen[x]=1;s.flag.unlock_chapter_3=1;s.debt=[{n,left:7e6,pay:1e6},{n:'Cicilan mesin komersial',left:1e7,pay:1e6}];
  if(s.cd>1){s.seen.ch3_sc1_barista_pertama=1;s.flag.dimas_hired=1}if(o.seen?.nadia){s.seen.ch3_sc2_tamu_diam_diam=1;s.nd=s.day+30}if(o.seen?.perang){s.seen.dilemma_price_war_b34=1;s.flag[o.sig?'signature_counter':'craft_loyal']=1;if(o.sig)s.flag.signature=1}
  for(const id of Object.keys(STAFF)){const x=o.staff?.[id];if(x||(id=='dimas'&&s.flag.dimas_hired))s.staff[id]={skill:clamp(x?.skill||STAFF[id].skill,0,82),wage:STAFF[id].wage,moral:x?.moral??80,stam:x?.stam??100,on:true,hd:s.day}}}
 s.v=2;return s}
