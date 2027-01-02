/* Uji kejadian bercabang. Jalankan: node tests/kejadian.mjs
   Butuh Playwright (npm i -g playwright). Memakai peramban kosong, jadi simpananmu sendiri aman. */
import {createRequire} from 'node:module';import {execSync} from 'node:child_process';
const muat=()=>{for(const d of[import.meta.url,execSync('npm root -g').toString().trim()+'/'])try{return createRequire(d)('playwright')}catch(e){}throw Error('Playwright belum terpasang')};
const b=await muat().chromium.launch(),p=await b.newPage(),galat=[];p.on('pageerror',e=>galat.push(e.message));await p.goto(new URL('../index.html',import.meta.url).href);await p.waitForTimeout(200);
/* tiap kasus berjalan di kedai Babak 2 hari ke-60 tanpa adegan yang menunggu */
const kasus={
 'tiap kejadian baru lengkap: pilihan, akibat, dan percakapan sesudahnya':()=>{for(const id in PILIH)for(const ch of[2,3,4,5]){S.ch=ch;const E=EVT[id],e=PILIH[id]();if(!E||E.c.length!=e.length||E.r.length!=e.length||e.some(x=>typeof x[0]!='string'||!Number.isFinite(x[1])||/NaN|undefined/.test(x[0])))throw Error(id);for(const l of[E.l,...E.r])for(const x of l)if(x[0]=='v'?!x[1]:!WHO[x[1]]||!x[2])throw Error(id+' '+x)}return true},
 'semua lanjutan dan pembuka terdaftar':()=>[...MUNCUL.map(x=>x[0]),...Object.values(LANJUT).flat().map(x=>x[1])].every(id=>EVT[id]&&PILIH[id]),
 'tiap pilihan bisa dimainkan sampai adegan selesai lewat tombol':()=>{for(const id in PILIH)for(let k=0;k<EVT[id].c.length;k++){mulai();for(const t in TETAP)S.tetap[t]={h:3,n:3,d:50,l:60,r:[]};const kas=S.cash;S.pend=id;checkScene();let g=0;while(S.sc&&g++<20){const o=$('sheet').querySelector(`.opt[data-i="${k}"]`);(o||$('go')).click()}if(S.sc||S.pend||S.choices[id]?.k!==k||!(kas+S.D.tip-S.mon.oth===S.cash))throw Error(id+' '+k+' '+S.cash)}return true},
 'pilihan yang tidak terbayar tidak bisa ditekan':()=>{S.cash=0;S.sc={id:'evt_kucing_datang',i:EVT.evt_kucing_datang.l.length};runScene();const o=$('sheet').querySelectorAll('.opt');return o[0].disabled&&!o[1].disabled},
 'pilihan menentukan ada tidaknya lanjutan':()=>{resolveEvent('evt_musik_akustik',2);const a=S.lanjut.length;resolveEvent('evt_musik_akustik',0);return a==0&&S.lanjut.length==1&&S.lanjut[0].d>S.day},
 'lanjutan muncul pada harinya, sekali saja':()=>{resolveEvent('evt_kucing_datang',0);const d=S.lanjut[0].d;S.day=d-1;const a=lanjutanHariIni();S.day=d;S.evNext=1e9;dayStart();const c=S.pend;dayStart();return a===null&&c=='evt_lanjut_kucing_meja'&&S.pend===null&&!S.lanjut.length},
 'mutu pada hari pesanan menentukan cabang katering':()=>{const f=q=>{mulai();resolveEvent('evt_katering_kantor',0);S.lastQ=q;S.evNext=1e9;S.day++;dayStart();S.lastQ=85-q+80;S.day=S.lanjut[0].d;dayStart();return S.pend};return f(90)=='evt_lanjut_katering_puas'&&f(60)=='evt_lanjut_katering_kecewa'},
 'kejadian sekali saja tidak terulang, katering menunggu 90 hari':()=>{for(const x of MUNCUL)S.choices[x[0]]={k:1,d:S.day};let a=0;for(let i=0;i<500;i++)a+=!!kejadianBaru();S.day+=90;const l=new Set;for(let i=0;i<500;i++)l.add(kejadianBaru());l.delete(undefined);return a==0&&[...l].join()=='evt_katering_kantor'},
 'kejadian pelanggan tetap butuh loyalitas':()=>{const ada=()=>{for(let i=0;i<800;i++)if(kejadianBaru()=='evt_jamu_wati')return true;return false};S.tetap.wati={h:2,n:3,d:50,l:30,r:[]};const a=ada();S.tetap.wati.l=60;return !a&&ada()},
 'kejadian tidak dihitung sebagai kunjungan':()=>{S.tetap.wati={h:2,n:3,d:50,l:60,r:[]};resolveEvent('evt_jamu_wati',0);return S.tetap.wati.d==50&&S.tetap.wati.l==75&&S.tetap.wati.n==3},
 'keputusan dilema lama ikut tercatat dan tampil':()=>{S.ch=3;S.cash=1e8;resolveEvent('dilemma_price_war_b34',1);return S.flag.craft_loyal==1&&S.cash==1e8-2500000&&kartuKeputusan().includes(EVT.dilemma_price_war_b34.c[1])},
 'susu meragukan bisa berbuntut keluhan':()=>{S.ch=3;let n=0;for(let i=0;i<200;i++){S.lanjut=[];resolveEvent('evt_chiller_issue',1);n+=S.lanjut.length}return n>80&&n<160},
 'simpanan tanpa kolom baru dilengkapi, isi rusak dibuang':()=>{const o=JSON.parse(JSON.stringify(S));delete o.lanjut;const a=migrate(JSON.parse(JSON.stringify(o)));o.lanjut=[{id:'evt_tidak_ada',d:3},{id:'evt_lanjut_kucing_meja',d:70}];o.choices={x:null,evt_kucing_datang:{k:0,d:55}};const c=migrate(o);return !a.fix&&a.lanjut.length==0&&c.lanjut.length==1&&Object.keys(c.choices).length==1&&c.fix.includes('cerita')}
};
let gagal=0;for(const n in kasus){let ok,e='';try{ok=await p.evaluate(f=>{mute=true;SET.narasi=0;window.mulai=()=>{closeM();S=fresh('Uji');started=false;S.ch=2;S.day=60;S.cd=20;S.cash=1e8;S.lastQ=85;B=null;for(const x of SCN)S.seen[x[0]]=1};mulai();return(0,eval)('('+f+')')()},kasus[n].toString())}catch(x){e=x.message.split('\n')[0]}
 if(ok!==true)gagal++;console.log(ok===true?'lulus ':'GAGAL ',n,e)}
if(galat.length){gagal++;console.log('GAGAL  galat halaman:',galat.slice(0,3).join(' | '))}
console.log(`${Object.keys(kasus).length-gagal} dari ${Object.keys(kasus).length} lulus`);await b.close();process.exit(gagal?1:0);
