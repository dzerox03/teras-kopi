/* Teras Kopi: alur hari: pagi, pesanan, penjualan, tutup buku, dan melewati hari. */
/* ================= ALUR HARI ================= */
function dayStart(){S.phase='prep';S.queue=[];S.left=S.ql=0;S.D=newDay();B=A=null;S.ev='biasa';S.evd='';S.news='';S.pend=null;
 S.fx=S.fx.filter(x=>x.b>=S.day);S.rb*=.97;S.later=S.later.filter(x=>{if(x.d<=S.day){rep(x.r);if(x.m)moralAll(x.m);return false}return true});
 {const t=relasiPagi();if(t)news(t)}day45();S.tamu=pilihTamu();S.antreT=[];S.kh=0;catatMutu();questPagi();hariPasar();hariTren();musimPagi();kotaPagi();
 if(S.cd%30==1){const c=JSON.stringify({...S,cks:[]});S.cks.push({d:S.day,s:c});S.cks=S.cks.slice(-3)}
 if(S.ch>2&&S.nd&&S.day>=S.nd&&S.lastQ){const g=S.lastQ>=80||(S.flag.craft_loyal&&Math.random()<.4);fx('all',g?1.2:.85,7);addRev(g?5:3,g?'Ulasan Nadia: rasanya konsisten dari gelas pertama.':'Ulasan Nadia: gelas pertama dan kedua terasa berbeda.');news(g?'Ulasan baru Nadia memuji kedaimu. Pelanggan +20% selama 7 hari.':'Ulasan baru Nadia menyebut rasamu belum konsisten. Pelanggan −15% selama 7 hari.');S.nd=S.day+ri(30,45)}
 if(S.ch===3&&S.cd==20&&!S.seen.dilemma_price_war_b34)S.news='Papan neon raksasa KOPI KILAT menyala tepat di seberang jalan. Mereka buka mulai hari ini.';
 if(S.ch>1&&S.cd>2&&!(S.ch===3&&(S.cd==20||S.cd==21))&&!nextScene()&&(S.pend=lanjutanHariIni()))S.evNext=Math.max(S.evNext,S.day+3);
 if(S.ch>1&&S.cd>2&&!(S.ch===3&&(S.cd==20||S.cd==21))&&S.day>=S.evNext&&!nextScene())if(S.pend=kejadianBaru()||null)S.evNext=S.day+ri(3,5);else for(const r of ROLL)if(S.ch>=r[1]&&Math.random()<r[2]()){S.pend=r[0];S.evNext=S.day+(S.end=='ending_3_cukup'?ri(7,10):ri(3,5));break}
 if(S.pend=='dilemma_price_war_b34')S.pend=null;if(nextScene()=='dilemma_price_war_b34')S.evNext=S.day+4;if(S.pend=='evt_heavy_rain')hujanTamu()}
function morning(){if(S.auto&&S.ch>2){const c=restock();if(c>0)toast('Restock otomatis '+rp(c))}autoRoast()}
function prep(){dayStart();morning();save(1);tab='bar';render();checkScene()}
const handCups=N=>S.ch>2?Math.min(N,tangan()):N;
function openShop(){S.phase='open';S.dm=demand();const N=Math.max(1,Math.round(total(S.dm)*rnd(.92,1.08))),P=handCups(N);S.ql=P;S.left=Math.min(CH[S.ch].orders,P);S.total=S.left;S.walk=N-P;S.queue=[];S.antreT=S.tamu.filter(k=>S.dm[TETAP[k].m]);S.kh=S.day>2&&Math.random()<.65?1:0;fillQ();save();render()}
function fillQ(){const max=S.ch==1?1:3;while(S.queue.length<max&&S.left>0)S.queue.push(makeOrder())}
const wpick=d=>{const k=Object.keys(d);let r=Math.random()*total(d),i=0;while(i<k.length-1&&(r-=d[k[i]])>0)i++;return k[i]};
function makeOrder(){let q=S.left<=1?S.ql:clamp(Math.round(S.ql/S.left*rnd(.65,1.35)),1,S.ql-S.left+1);q=Math.max(1,q);S.left--;S.ql-=q;const khas=S.antreT.length+S.kh,giliran=!S.vip&&khas&&(S.left<khas||Math.random()<.45);
 if(giliran&&S.antreT.length)return bawaTeman(pesananTetap(S.antreT.shift(),q));
 let m=wpick(S.dm)||'v60';const k=acak();let nm=NAMES[k],l=LK[k];
 if(S.vip){S.vip=0;if(S.dm.aren){nm='Dimas';l=LOOK.dimas;m='aren'}}
 else if(Math.random()<.16){const w=pick(S.ch==2?['raka','laras','dimas']:['raka','laras']),f={raka:'iced',laras:'tubruk',dimas:'aren'}[w];nm=WHO[w];l=LOOK[w];if(S.dm[f]&&Math.random()<.7)m=f}
 const M=MENU[m],t=M.sig?'ringan':m=='iced'?pick(['ringan','ringan','imbang']):m=='v60'?pick(['ringan','imbang','imbang']):m=='americano'?pick(['tebal','imbang']):pick(['tebal','tebal','imbang']);
 const o={nm,l,m,t,q,hv:m=='americano'?(S.ev=='evt_heavy_rain'||Math.random()<.45?'panas':'dingin'):'',sw:pick(Object.keys(SWEET)),p:1};if(giliran){S.kh=0;jadiKhusus(o)}return o}
/* ---- pelanggan tetap. Siapa yang datang, termasuk saat hari dilewati, diatur js/systems/routine.js ---- */
const tetapBuka=()=>Object.keys(TETAP).filter(k=>TETAP[k].ch<=S.ch),acak=()=>{const x=tetapBuka().map(k=>TETAP[k].lk);return pick(NAMES.map((_,i)=>i).filter(i=>!x.includes(i)))};
const adegan=k=>[1,2,3].filter(i=>S.seen[`tamu_${k}_${i}`]).length,hati=k=>`<span aria-label="Cerita ${adegan(k)} dari 3" style="color:var(--red);letter-spacing:2px;white-space:nowrap">${'♥'.repeat(adegan(k))}${'♡'.repeat(3-adegan(k))}</span>`;
/* biji yang dianggap cocok: selisih seleranya dekat dengan biji terbaik yang sudah terbuka */
const bijiCocok=t=>{const l=beansOpen(),x=Math.min(...l.map(b=>tasteP(b,t)));return l.filter(b=>tasteP(b,t)<=x+3.5)};
function pesananTetap(k,q){const T=TETAP[k],x=S.tetap[k];return{nm:T.n,l:LOOK[k],id:k,m:T.m,t:T.t,q,hv:T.hv||'',sw:T.sw||'normal',p:1,biasa:x?.n>=2?1:0}}
/* catat kunjungan. Keakraban: +2 kalau pesanannya persis, +1 kalau enak, -1 kalau mengecewakan */
function catatTamu(o,b,score,pas){const x=orang(o.id),cocok=pas&&score>=80&&bijiCocok(o.t).includes(b),d=cocok?2:score>=65?1:score<50?-1:0,v=nilaiKunjungan(o.id,{score,cocok,harga:priceNow(o.m)/MENU[o.m].price,p:S.ch>1?o.p:null}),mahal=v.a.includes('harganya mahal'),lama=v.a.includes('menunggu lama');x.n++;x.h=Math.max(adegan(o.id)?AKRAB[adegan(o.id)-1]:0,x.h+d);o.loy=ubahLoyal(o.id,v.n,v.a);o.alasan=v.a;if(cekBerhenti(o.id)){o.stop=1;return'Cukup. Aku cari kopi di tempat lain.'}
 if(cocok&&mahal)return'Persis seleraku, tapi harganya makin berat.';if(cocok&&lama)return'Rasanya pas. Sayang menunggunya lama.';
 return cocok?o.biasa?'Persis pesananku. Kamu ingat!':'Ini dia, seleraku!':d>0?'Enak, tapi bukan seperti yang biasa kupesan.':'Hmm, bukan ini yang kumaksud.'}
/* ---- pesanan khusus: bonus separuh harga kalau syaratnya terpenuhi, tanpa hukuman kalau tidak ---- */
const KHUSUS={mutu:{t:()=>'Untuk tamu penting. Mutunya minimal 90, ya.',ok:(o,b,s)=>s>=90},biji:{t:o=>`Tolong pakai ${BEANS[o.kb].n}, mutu minimal 80.`,ok:(o,b,s)=>b==o.kb&&s>=80},cepat:{t:()=>'Aku buru-buru. Sajikan sebelum kesabaranku tinggal separuh, mutu minimal 80.',ok:(o,b,s)=>o.p>=.5&&s>=80}};
function jadiKhusus(o){const l=beansOpen().filter(b=>b!=defBean(o.m)&&can(o.m,b)>=o.q&&tasteP(b,Object.keys(TASTE).sort((x,y)=>tasteP(b,x)-tasteP(b,y))[0])<=8&&!(MENU[o.m].sig&&(b=='robusta'||b=='blend')));o.kh=pick(['mutu',...(l.length?['biji']:[]),...(S.ch>1?['cepat']:[])]);if(o.kh=='biji'){o.kb=pick(l);o.t=Object.keys(TASTE).sort((x,y)=>tasteP(o.kb,x)-tasteP(o.kb,y))[0]}}
/* ---- seduhan beruntun: tiap mutu 85 ke atas menambah tip 4%, sampai 20% ---- */
const tipC=()=>.04*Math.min(5,S.combo);
const RV={5:['Pas banget. Besok ke sini lagi!','Kopinya hidup, rasanya bersih.','Ini alasan saya bangun pagi.'],4.5:['Enak, hampir sempurna.','Rasanya rapi. Suka.'],4:['Enak. Layak balik lagi.','Mantap, cuma kurang sedikit.'],3.5:['Lumayan, masih bisa lebih baik.'],3:['Biasa saja.','Agak kurang pas di lidah.'],2:['Kurang cocok. Rasanya berantakan.'],1:['Tidak saya habiskan.']};
const stars=s=>s>=90?5:s>=81?4.5:s>=72?4:s>=62?3.5:s>=50?3:s>=36?2:1;
const scoreFx=(m,b)=>mutuEks(m)+(b?roastFx(m,b):0)+(MENU[m].cold?add('s_cold'):0)+(MENU[m].milk?add('s_milk'):0);
/* satu jalur penjualan untuk seduhan pemain, staf, dan hari yang dilewati */
function sell(m,b,dose,n,q,tipR=0){const D=S.D,inc=n*priceNow(m),tip=Math.round(inc*tipR/500)*500;D.cogs+=n*hpp(m,b,dose);take(m,b,dose,n);S.cash+=inc+tip;D.sales+=inc;D.tip+=tip;for(let i=0;i<Math.min(n,3);i++)D.all.push(q);
 if(S.ch>2){const k=Math.floor(n*(S.flag.signature_counter?.16:.11)+Math.random());D.other+=k*PASTRY.price;D.cogs+=k*PASTRY.hpp;S.cash+=k*(PASTRY.price-PASTRY.hpp)}return{inc,tip}}
function serve(o,b,dose,score,pas=true){S.combo=score>=85?S.combo+1:0;const n=Math.min(o.q,can(o.m,b,dose)),{inc,tip}=sell(o.m,b,dose,n,score,(score>=95?.06:score>=85?.03:0)+tipC()+(o.id&&score>=65?tingkat(o.id).tip:0)),khOk=o.kh&&KHUSUS[o.kh].ok(o,b,score),bonus=khOk?Math.round(inc*.5/500)*500:0;S.cash+=bonus;S.D.tip+=bonus;S.D.cups+=n;S.D.q.push(score);let st=stars(score-crit());if(o.p<.3)st=Math.max(1,st-.5);o.hasil=st;const kata=o.id?catatTamu(o,b,score,pas):'';addRev(st,kata?`${o.nm}: ${kata}`:pick(RV[st]||RV[3]));const ucapan=kata||S.rev[S.rev.length-1].t;if(on('grump')&&Math.random()<.2)addRev(2,'Minumannya kurang dingin.');S.brews++;
 lapor({j:'saji',score,combo:S.combo,khusus:khOk,p:S.ch>1?o.p:0,persis:o.id&&pas&&score>=80&&bijiCocok(o.t).includes(b)});
 S.queue=S.queue.filter(x=>x!==o);staffWork();fillQ();save();return{n,inc,tip,st,bonus,khOk,ucapan}}
const staffQ=(k,m)=>{const x=S.staff[k],s=S.sop[m];return clamp(Math.min(s.q,s.q*(.55+.3*skillKerja(k)/100+.15*x.moral/100)*aura())*(MENU[m].esp?Fm():1)+rnd(-4,4)+mutuStaf()-stale(s.b)+scoreFx(m,s.b),0,100)};
function staffWork(all){if(S.ch<3||!S.walk)return;const done=S.total-S.left-S.queue.length,want=all?1:clamp(done/Math.max(1,S.total),0,1),ids=Object.keys(S.staff).filter(k=>S.staff[k].on);if(!ids.length)return;const capT=ids.reduce((a,k)=>a+staffCap(k),0),D=S.D,d={};for(const m in S.dm)if(S.sop[m])d[m]=S.dm[m];let cnt=0;
 for(const k of ids){const x=S.staff[k];x.did=x.did||0;let need=Math.round(Math.min(staffCap(k),S.walk*staffCap(k)/capT)*want)-x.did;while(need-->0){for(const m in d)if(can(m,S.sop[m].b,S.sop[m].dose)<1)delete d[m];const m=wpick(d);if(!m)break;
  const q=staffQ(k,m);sell(m,S.sop[m].b,S.sop[m].dose,1,q,tipStaf(k));D.scups++;x.did++;cnt++;S.cq.push(q);if(S.cq.length>120)S.cq.shift();if(x.did%6==0){const z=stars(q-crit());addRev(z,pick(RV[z]))}}}
 if(cnt&&!all)toast('Staf menyajikan '+cnt+' gelas')}
const cons=()=>S.cq.length?S.cq.reduce((a,b)=>a+b,0)/S.cq.length:0;
/* hitungan akhir hari, dipakai saat tutup kedai maupun saat melewati hari */
const inc=D=>D.sales+D.tip+D.other+(D.bs||0);
function settle(){const D=S.D,C=CH[S.ch];S.phase='report';B=A=null;jualBotol();jualRak();S.lastQ=D.all.length?D.all.reduce((a,b)=>a+b,0)/D.all.length:0;D.all=[];S.lostY=D.lost;lapor({j:'hari',q:S.lastQ,buka:D.buka,habis:D.habis,lost:D.lost});cekPencapaian();if(S.ch>4)brDay(D);S.lbr=D.br;if(S.ch>3){S.hr=rating()>=4.2?S.hr+1:0;if(S.staff&&artSkill()>=80&&Object.values(S.staff).some(x=>x.on&&x.skill>=80)&&S.sop.latte)S.artD=S.day}
 let w=0;S.milk=S.milk.filter(l=>{if(S.day-l.d>=umurSusu()){w+=l.n;return false}return true});const sp=S.ch>3?D.cogs*(S.flag.dimas_partner_track?.04:.05):0;S.cash-=sp;D.waste=w*COST.milk+(D.waste0||0)+sp;D.fix=monthly()/30+musimHari(D,inc(D));D.net=inc(D)+(D.roy||0)-D.cogs-(D.bc||0)-D.waste-(D.bw||0)-D.fix;
 if(S.ch>1)S.health=Math.max(0,S.health-1.3);
 for(const k in S.staff){const x=S.staff[k];if(x.on){x.stam=Math.max(0,x.stam-lelah());x.moral=clamp(x.moral+(moralB()-x.moral)*.05-(x.stam<30?3:0),0,100);if(x.skill<70)x.skill+=.25}else{x.stam=Math.min(100,x.stam+45);x.moral=Math.min(100,x.moral+2)}x.did=0}
 if(!S.man){const ids=Object.keys(S.staff);for(const k of ids)if(S.staff[k].stam>=90)S.staff[k].on=true;const t=ids.filter(k=>S.staff[k].on).sort((a,b)=>S.staff[a].stam-S.staff[b].stam)[0];if(ids.length>1&&t&&S.staff[t].stam<50&&ids.every(k=>S.staff[k].on))S.staff[t].on=false;else if(ids.length==1&&t&&S.staff[t].stam<25)S.staff[t].on=false}
 if(S.end&&S.musim)S.musim.l+=D.net;S.hist.push({d:S.day,n:D.net,s:inc(D)});if(S.hist.length>28)S.hist.shift();
 const M=S.mon;M.days++;M.sales+=inc(D);M.cogs+=D.cogs+(D.bc||0);M.waste+=D.waste+(D.bw||0);D.bill=null;
 if(S.cd%30==0){const b=bills();D.bill=b.map(x=>[x[0],x[1]]);for(const x of b){S.cash-=x[1];if(x[3]){const y=S.br[x[3]];if(x[0].startsWith('Royalti')){y.roy=0;M.roy=(M.roy||0)-x[1]}else y.wc+=x[1]}else if(x[2])x[2].left-=x[1];else if(/^(Gaji|Bagi)/.test(x[0]))M.wage+=x[1];else M.fix+=x[1]}tutupBukuCabang();S.lm=M;S.mon=newMon();S.due=0;if(S.musim)S.musim.om=0}
 if(S.loan&&S.day>=S.loan.due){if(S.cash>=S.loan.amt){S.cash-=S.loan.amt;D.paid=S.loan.amt;S.loan=null}else if(S.loan.miss)D.bust='Dua kali gagal melunasi kasbon.';else{S.loan.miss=1;S.loan.due=S.day+30;S.loan.amt=Math.round(S.loan.amt*1.1);rep(-.1);D.miss=1}}
 if(S.cash<0&&!D.bust){const a=Math.ceil((-S.cash+C.help)/100000)*100000;if(!S.loan){S.cash+=a;S.loan={amt:Math.round(a*1.1),due:S.day+30};rep(-.1);D.loan=a}else if(!S.loan.miss){S.cash+=a;S.loan.amt+=Math.round(a*1.1);S.loan.miss=1;rep(-.1);D.loan=a}else D.bust='Kas habis dan kasbon belum lunas.'}
 if(rating()<2.5&&S.rev.length>=25&&!D.bust)D.bust='Reputasi jatuh di bawah 2,5.'}
function closeShop(){for(const o of S.queue)if(o.id){kecewaTamu(o,'tutup');toast(o.nm+' pulang, belum sempat dilayani')}staffWork(true);S.D.buka=S.D.q.length?1:0;S.D.habis=S.D.buka&&!S.queue.length&&!S.left?1:0;const q=S.D.q,bb=q.length>=3&&q.reduce((a,b)=>a+b,0)/q.length>=85;settle();if(bb){S.D.bb=1;S.fx=S.fx.filter(x=>!x.bb);S.fx.push({k:'all',f:1.1,a:S.day+1,b:S.day+3,bb:1})}save(1);render();report()}
function nextDay(){if(S.D.bust){const c=S.cks.filter(x=>x.d<=S.day-20).pop()||S.cks[0],nm=S.name,k=S.cks;if(c){const i=k.indexOf(c);S=migrate(JSON.parse(c.s));delete S.fix;S.cks=k.slice(0,i)}else{amankan();S=fresh(nm)}S.cash+=CH[S.ch].help;S.loan=null;S.rb=Math.max(0,S.rb);while(avgRev()<3.6)addRev(4,'Senang kedainya buka lagi.');closeM();prep();toast('Kembali ke hari '+S.day);return}S.day++;S.cd++;closeM();gantiHari(S.day);prep()}
/* ---- lewati 1-7 hari ---- */
const sopMenus=()=>menus().filter(m=>S.sop[m]&&!S.off[m]),skipOk=()=>sopMenus().length>0;
function simDay(){const D=S.D;if(S.ch>1&&S.health<60&&S.cash>biayaServis()*1.5)service();restock(m=>S.sop[m]);autoRoast();const d=demand(m=>S.sop[m]),N=total(d)*rnd(.92,1.08),mutu={};if(!N)return[];S.phase='open';
 const ids=Object.keys(S.staff).filter(k=>S.staff[k].on),hand=handCups(N),bagi=Object.fromEntries(ids.map(k=>[k,staffCap(k)])),cap=ids.reduce((a,k)=>a+bagi[k],0),f=Math.min(1,(hand+cap)/N)*N/total(d),hs=hand/Math.min(N,hand+cap);let rv=0;
 for(const m in d){const s=S.sop[m],n=Math.min(Math.floor(d[m]*f+Math.random()),can(m,s.b,s.dose));if(!n)continue;const h=Math.round(n*hs),st=n-h,qh=clamp(s.q*.97*(MENU[m].esp?Fm():1)-rnd(0,7)+mutuSendiri()-stale(s.b)+scoreFx(m,s.b),0,100);mutu[m]=qh;
  if(h){sell(m,s.b,s.dose,h,qh,CH[S.ch].tip);D.cups+=h;D.q.push(qh);for(rv+=h;rv>=5;rv-=5){const z=stars(qh+rnd(-4,3)-crit());addRev(z,pick(RV[z]))}}
  for(let i=0;i<st;i++){const k=wpick(bagi),q=staffQ(k,m);sell(m,s.b,s.dose,1,q,tipStaf(k));D.scups++;S.cq.push(q);if(S.cq.length>120)S.cq.shift();if(i%6==5){const z=stars(q-crit());addRev(z,pick(RV[z]))}}}
 return tamuLewat(mutu)}
function skipDays(n){if(S.phase!='prep'||!skipOk()||S.sc)return;const a={k:0,cups:0,s:0,n:0,bill:0,c0:S.cash,r0:rating(),d0:S.day},why=[],tugas=[],mampir={};
 while(a.k<n){for(const k of simDay())mampir[k]=(mampir[k]||0)+1;settle();const D=S.D;a.k++;a.cups+=D.cups+D.scups+(D.bcups||0);a.s+=inc(D);a.n+=D.net;if(D.qs)tugas.push(...D.qs);if(D.bill)a.bill+=D.bill.reduce((x,y)=>x+y[1],0);
  if(D.bust){save(1);render();report();return a}S.day++;S.cd++;dayStart();
  if(D.loan)why.push(`Kas sempat minus. Pemasok memberi kasbon ${rp(D.loan)}, jatuh tempo hari ${S.loan.due}.`);if(D.miss)why.push('Kasbon jatuh tempo tetapi kas belum cukup. Tenggatnya mundur 30 hari.');if(D.paid)why.push(`Kasbon ${rp(D.paid)} lunas.`);if(S.news)why.push(S.news);
  if(!(D.cups+D.scups))why.push('Bahan habis dan kas tidak cukup untuk belanja.');
  if(ready()&&S.rdy!=S.ch){S.rdy=S.ch;why.push('Target babak ini tercapai.')}
  if(nextScene())why.push('Ada kejadian yang perlu kamu hadapi.');if(why.length)break}
 morning();save(1);tab='bar';render();gantiHari(S.day);skipReport(a,n,why,tugas,mampir);return a}
