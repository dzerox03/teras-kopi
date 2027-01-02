/* Simulasi pembanding: memainkan game dari hari pertama sampai 60 hari sesudah tamat dengan angka acak tetap.
   Jalankan: node tests/tamat.mjs [gaya,gaya] [--rinci]. Folder game lain: GAME=/folder node tests/tamat.mjs
   Sidik sama = jalannya game sama persis. Dipakai sebelum dan sesudah refaktor; kalau aturan memang diubah, bandingkan hari tamatnya.
   SIMPAN=berkas.json menulis contoh simpanan tiap babak. Butuh Playwright. */
import {createRequire} from 'node:module';import {execSync} from 'node:child_process';import {writeFileSync} from 'node:fs';import {pathToFileURL} from 'node:url';
const muat=()=>{for(const d of[import.meta.url,execSync('npm root -g').toString().trim()+'/'])try{return createRequire(d)('playwright')}catch(e){}throw Error('Playwright belum terpasang')};
const {chromium}=muat(),U=process.env.GAME?pathToFileURL(process.env.GAME+'/index.html').href:new URL('../index.html',import.meta.url).href,arg=process.argv.slice(2),rinci=arg.includes('--rinci');
const A=['kampus','taman','perkantoran','wisata'];
/* kota = ikut semua acara kota. roast = memakai alat, rak kemasan, dan kontrak roastery. err = ketidaktepatan seduhan, play = bagian hari yang dimainkan sendiri, n = hari sekali lewati, war/inv/dim/fr = pilihan di empat dilema */
const GAYA={mandiri:{err:.4,play:.2,n:7,war:1,inv:1,dim:1,fr:2,open:A,max:4},ekuitas:{err:.6,play:.15,n:7,war:0,inv:0,dim:0,fr:0,open:A,max:4},kasar:{err:2.6,play:.3,n:7,war:0,inv:1,dim:2,fr:2,open:A,max:4},pasif:{err:.5,play:0,n:7,war:1,inv:1,dim:0,fr:2,open:A,max:4},pemanggang:{err:.4,play:.2,n:7,war:1,inv:1,dim:1,fr:2,open:A,max:4,roast:2},warga:{err:.4,play:.2,n:7,war:1,inv:1,dim:1,fr:2,open:A,max:4,kota:1},rajin:{err:.4,play:.7,n:3,war:1,inv:1,dim:1,fr:2,open:A,max:4}};
/* gaya uji keseimbangan, dipakai tests/ekonomi.mjs: satu kebiasaan ditambahkan ke gaya mandiri. x = kebiasaan di ULAH, lama = hari yang dimainkan sesudah tamat */
const d0=GAYA.mandiri;for(const a of arg)if(a.startsWith('--coba='))for(const[k,v]of Object.entries(JSON.parse(a.slice(7))))GAYA[k]={...d0,...v,uji:1};Object.assign(GAYA,Object.fromEntries(Object.entries({mahal:{x:'mahal'},murah:{x:'murah'},tim:{x:'tim'},iklan:{x:'iklan'},ahli:{x:'ahli'},peneliti:{x:'riset'},jaringan:{x:'cabang'},waralaba:{x:'mitra',open:[]},ceroboh:{err:6},diam:{play:0},borong:{x:'mahal tim iklan ahli riset cabang',kota:1,roast:2,lama:360},setahun:{lama:360}}).map(([k,v])=>[k,{...d0,...v,uji:1}])));
/* dijalankan di dalam halaman */
function pasang(){
/* gambar dan gerakan tidak perlu dihitung, hanya aturan mainnya */
document.head.insertAdjacentHTML('beforeend','<style>*{animation:none!important;transition:none!important}body{display:none!important}</style>');denyutKas=iramaHemat=()=>{};
window.SIM=(pol,maxd=1500)=>{let _s=pol.benih||1,_t=1.8e12;Math.random=()=>{_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Date.now=()=>++_t;localStorage.clear();S=fresh('Uji');started=true;mute=true;const log=[],ev={},bln=[];let act0=0,skips=0,loans=0,bust=0,rm={},done0=0;
 roastGame=(b,k,pf,c,d)=>{const n=roastOut(k,pf,.08);mixIn(b,n,S.day,pf,0,roastCost(b,k)/n*1000,tasteOf(b,pf));if(d)S.sc.i++;closeM();d&&d()};
 const ideal=()=>{const M=MENU[B.m],o=B.o;const e=()=>rnd(-1,1)*pol.err;const bb=B.b,bn=BEANS[bb];
  if(M.esp){B.g=bn.e[0]+e()*.5;B.t=bn.e[1]+Math.round(e());B.dose=M.dose}else if(B.m=='tubruk'){B.g=7.5+e()*.5;B.t=94+Math.round(e());B.dose=12}else{B.g=bn.v[0]-(B.m=='iced'?1:0)+e()*.5;B.t=bn.v[1]+Math.round(e());B.x=B.m=='iced'?40:15}
  B.r={};for(const s of M.steps){if(s=='bloom')B.r.bloom=35;if(s=='pour')B.r.pour=.85-Math.abs(e())*.2;if(s=='tamp')B.r.tamp=.7;if(s=='extract'){B.r.time=(M.sig?25.5:26.5)+e()*2;B.r.ml=B.dose*2+e()*3}if(s=='syrup')B.r.syr=SWEET[o.sw]+e()*.05;if(s=='steam')B.r.steam=60+e()*4;if(s=='art'){B.r.art=.7;B.r.pat=3}if(s=='steep')B.r.steep=3.5;if(s=='water')B.r.water=o.hv=='dingin'?.47:.66;if(s=='layer')B.r.layer=.7;if(s=='garnish')B.r.gar=.8}finish();$('lk')?.click();$('ok').click()};
 const CHC={dilemma_price_war_b34:pol.war,dilemma_investor_b4:pol.inv,dilemma_staff_retention_dimas:pol.dim,dilemma_franchise_scandal_b5:pol.fr};
 const scenes=()=>{let g=0;while(g++<300){if(B){ideal();continue}if(modalOn()){const c=[...$('sheet').querySelectorAll('[data-i],[data-k]')].filter(x=>!x.disabled);if(c.length){const id=S.sc?.id;if(id)ev[id]=(ev[id]||0)+1;const all=[...$('sheet').querySelectorAll('[data-i],[data-k]')];const w=CHC[id];(w!=null&&!all[w]?.disabled?all[w]:!id?c[0]:c[Math.floor(Math.random()*c.length)]).click();if(id&&CHC[id]!=null)log.push(id.slice(8,20)+':'+CHC[id]+' h'+S.day);continue}const x=$('go')||$('ok');if(x){x.click();continue}break}else break}if(g>=300)throw Error('scene loop '+JSON.stringify(S.sc))};
 const ULAH={
  mahal(){for(const m of menus())S.price[m]=Math.round(MENU[m].price*(pol.harga||1.15)/500)*500},murah(){for(const m of menus())S.price[m]=Math.round(MENU[m].price*.9/500)*500},
  tim(){if(S.ch<3)return;const mi=total(demand());for(const k of staffList())if(!S.staff[k]&&mi>kapasitas()*1.1&&S.cash>STAFF[k].wage*2){hire(k);break}for(const k in S.staff){if(S.staff[k].skill<82&&S.cash>CH[S.ch].goal*.15)ACT.train({s:k});if(!S.staff[k].sp&&S.cash>CH[S.ch].goal*.2)pilihSpesial(k,mi>kapasitas()?'cepat':'teliti')}},
  iklan(){for(const k of['cicip','diskon','konten','brosur'])if(mulaiPromo(k))break},
  ahli(){for(const j of['negosiasi','manajemen','pemasaran','barista'])while(ambilSkill(j));},
  riset(){for(const id in RISET){if(!risetBuka(id)||mutuRiset(id)>=95||S.cash<biayaRiset(id)*8)continue;const x=ris(id);x.u=x.b?x.b.u.map((v,i)=>Math.random()<.5?v:clamp(v+(Math.random()<.5?-1:1),1,5)):[3,3,3];if(ujiRiset(id)){pakaiRiset(id);break}}},
  cabang(){if(S.ch<5)return;for(const k of act('own')){if(!S.br[k].mg&&S.cash>3e7)for(const m of['niken','arif','wulan','joko'])if(pasangManajer(k,m))break;pilihKebijakan(k,PEKAH[k]>1?'ramai':PEKAH[k]<1?'premium':'mutu')}},
  mitra(){if(S.ch<5)return;for(const k in DIST)if(!S.br[k])buatKontrak(k,'awasi',PART[0])}},ulah=()=>{for(const k of(pol.x||'').split(' '))ULAH[k]?.();if(pol.uji&&S.end)for(const id in PROYEK)if(cukupTagihan(biayaProyek(id)))bangunProyek(id)};
 let ch=0;prep();scenes();
 while(S.day<maxd){scenes();if(S.ch!=ch){log.push('B'+S.ch+' h'+S.day+' kas '+short(S.cash)+' r'+rating().toFixed(2));ch=S.ch;if(ch==3)hire('sari');if(ch==4&&pol.rani)hire('rani')}
  if(S.end){done0=done0||S.day;if(S.day>done0+(pol.lama||60))break}
  if(S.loan)loans++;
  if(S.phase=='report'){if(S.D.bust){bust++;log.push('BUST h'+S.day+' '+S.D.bust);if(bust>5)break}closeM();nextDay();continue}
  if(S.ch==5&&S.phase=='prep'&&!S.sc){if(!S.gsD||S.day-S.gsD>20){const k=act('own')[0];if(k){guest(k);let g=0;while(B&&g++<9)ideal();closeM()}}
   for(const k of pol.open){if(!S.br[k]&&S.cash>=capex(k)+DIST[k].wc+20e6&&Object.keys(S.br).length<pol.max){openBr(k);$('sheet').querySelector('[data-i="0"]').click();log.push('buka '+k+' h'+S.day);break}}
   for(const k in S.staff)if(S.staff[k].skill<82&&S.cash>2e7)ACT.train({s:k})}
  if(pol.uji&&S.phase=='prep'&&!S.sc)ulah();
  if(pol.kota&&S.phase=='prep'){if(S.cash>uang(2)){sambutPetani('dukung');if(!jantungKota())for(const k of['dapur','lansia','kelas'])adakanWarga(k)}}
  if(pol.kota&&S.phase=='prep')for(const id of acaraBuka()){const d=bukaDaftar(id),j=AGENDA[id].j;if(d&&j=='menu'&&sopKota().length)daftarLomba(id,sopKota().sort((a,b)=>jumlahNilai(rincianMenu(id,b,d))-jumlahNilai(rincianMenu(id,a,d)))[0]);if(d&&j=='barista')daftarLomba(id,Object.keys(S.staff).sort((a,b)=>S.staff[b].skill-S.staff[a].skill)[0]);if(!j&&d&&STAN[pol.stan||'lengkap']&&sopKota().length){const m=sopKota().sort((a,b)=>hasilStan(id,b,'lengkap',d).s-hasilStan(id,a,'lengkap',d).s)[0];if(S.cash>biayaStan(id,'lengkap')*3)daftarStan(id,m,'lengkap')}}
  if(pol.roast&&S.ch>3&&S.phase=='prep'){if(pol.roast>1&&S.cash>4e7)for(const k of['sensor','sortir','drum'])if(S.cash>ALATR[k].c+3e7)beliAlatR(k);aturQc('layak');for(const o of tawaranK())if(KLIEN[o.k].min<87)ambilKontrak(o.k);aturRak(S.beans.gayo.g>0?'gayo':'blend','biasa')}
  if(ready()&&(S.ch<5||S.day>=(pol.end||0))){advance();scenes();if(S.sc)throw Error('stuck '+JSON.stringify(S.sc));continue}
  if(S.cd%30==1&&S.lm&&S.ch>3&&!rm[S.day]){rm[S.day]=1;if(S.end)bln.push(Math.round((S.lm.sales+(S.lm.roy||0)-S.lm.cogs-S.lm.waste-S.lm.fix-S.lm.wage-S.lm.svc-S.lm.oth)/1e6));log.push('h'+S.day+' bln: omzet '+short(S.lm.sales)+' laba '+short(S.lm.sales+(S.lm.roy||0)-S.lm.cogs-S.lm.waste-S.lm.fix-S.lm.wage-S.lm.svc-S.lm.oth)+' kas '+short(S.cash)+' r'+rating().toFixed(2)+' q'+Math.round(S.lastQ))}
  const need=menus().some(m=>!S.sop[m]);
  if(need||Math.random()<pol.play){act0++;if(S.ch>1&&S.health<60&&S.cash>CH[S.ch].svc)service();restock();if(!menus().some(m=>!S.off[m]&&canAny(m))){if(!S.loan){ACT.loan();restock()}else{S.day++;S.cd++;prep();continue}}
   openShop();let g=0;while(S.phase=='open'&&g++<30){const i=S.queue.findIndex(o=>canAny(o.m));if(i<0){if(S.queue.length)ACT.no({i:0});else closeShop();continue}startBrew(S.queue[i]);ideal()}
   if(S.phase!='report')throw Error('not closed');if(!S.D.bust){closeM();nextDay()}}
  else{skips++;const d=S.day;skipDays(pol.n);if(S.day==d&&S.phase!='report')throw Error('skip no progress')}
  if(isNaN(S.cash)||isNaN(rating()))throw Error('NaN h'+S.day)}
 return{log,bln,hari:done0,kas:Math.round(S.cash/1e6),end:S.end+' h'+done0+' kas '+short(S.cash)+' nilai '+short(worth())+' rate '+rating().toFixed(2)+' '+JSON.stringify(Object.fromEntries(Object.entries(S.br).map(([k,x])=>[k,x.t+x.q]))),act0,skips,loans,bust,save:JSON.stringify(S).length,flags:Object.keys(S.flag).join(),ev}}
/* periksa berkala: simpanan yang baru ditulis harus terbaca sama persis oleh migrate() */
const asli=save,ur=x=>Array.isArray(x)?x.map(ur):x&&typeof x=='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,ur(x[k])])):x;window.REK={};window.BEDA=[];let N=0;
save=function(up){asli(up);if(N++%7)return;const raw=JSON.stringify(S),m=migrate(JSON.parse(raw));if(m.fix||JSON.stringify(ur(m))!==JSON.stringify(ur(JSON.parse(raw))))BEDA.push([S.day,S.phase,m.fix].join());
 if(S.cd>12||S.ch==1&&S.cd>4||S.sc||S.end)REK['babak'+S.ch+(S.end?'-tamat':S.sc?'-adegan':'-'+S.phase)]=raw}}
async function main(k,benih=1){const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:390,height:844}}),galat=[];p.on('pageerror',e=>galat.push(e.message));await p.goto(U);await p.evaluate('('+pasang+')()');const r=await p.evaluate(x=>SIM(x),{...GAYA[k],benih});
 const q=await p.evaluate(async()=>({s:[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(S))))].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join(''),beda:BEDA.slice(0,3),R:REK,end:S.end||'',hari:S.day}));
 const salah=[...galat.slice(0,3),...q.beda,...(q.end?[]:['tidak tamat']),...(r.bust?['bangkrut '+r.bust+' kali']:[])];return{k,salah,r,q}}catch(e){return{k,salah:[e.message.slice(0,300)]}}finally{await b.close()}}
const mau=arg.find(x=>!x.startsWith('--'))?.split(',')||Object.keys(GAYA).filter(k=>!GAYA[k].uji),nb=+(arg.find(x=>x.startsWith('--benih='))?.slice(8)||1);
/* --json mencetak hasil mentah untuk tests/ekonomi.mjs: hari tamat, laba tiap bulan sesudah tamat, dan kas akhir dalam juta */
if(arg.includes('--json')){const q=mau.flatMap(k=>Array.from({length:nb},(_,i)=>[k,i+1])),o=[];await Promise.all(Array.from({length:4},async()=>{while(q.length){const[k,i]=q.shift(),x=await main(k,i);o.push({k,i,salah:x.salah,hari:x.r?.hari,bln:x.r?.bln,kas:x.r?.kas})}}));console.log(JSON.stringify(o));process.exit(0)}
/* --benih=5 mengulang tiap gaya dengan lima deret angka acak dan hanya mencetak hari tamatnya; satu deret saja terlalu bergantung pada nasib untuk menilai keseimbangan */
if(nb>1){const q=mau.flatMap(k=>Array.from({length:nb},(_,i)=>[k,i+1])),o={};await Promise.all(Array.from({length:4},async()=>{while(q.length){const[k,i]=q.shift(),x=await main(k,i);(o[k]=o[k]||[]).push(x.salah.length?NaN:+x.r.end.match(/h(\d+)/)[1]);if(x.salah.length)console.log('GAGAL ',k,i,x.salah.join(' | '))}}));let t=0;for(const k of mau){const a=o[k].reduce((a,b)=>a+b,0)/nb;t+=a/mau.length;console.log(k,o[k].sort((a,b)=>a-b).join(' '),'rata-rata',Math.round(a))}console.log('rata-rata semua gaya',Math.round(t));process.exit(Number.isNaN(t)?1:0)}
const h=await Promise.all(mau.map(k=>main(k)));let gagal=0;
for(const x of h){if(x.salah.length)gagal++;console.log(x.salah.length?'GAGAL ':'lulus ',x.k,x.r?`${x.r.end}, dimainkan ${x.r.act0} hari, simpanan ${Math.round(x.r.save/1024)} KB, sidik ${x.q.s}`:'',x.salah.join(' | '));if(rinci&&x.r)console.log('   '+x.r.log.join('\n   '))}
if(process.env.SIMPAN)writeFileSync(process.env.SIMPAN,JSON.stringify(h[0].q.R));
console.log(`${h.length-gagal} dari ${h.length} lulus`);process.exit(gagal?1:0);
