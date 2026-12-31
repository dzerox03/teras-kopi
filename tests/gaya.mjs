/* Uji kustomisasi. Jalankan: node tests/gaya.mjs
   Butuh Playwright (npm i -g playwright). Memakai peramban kosong, jadi simpananmu sendiri aman. */
import {createRequire} from 'node:module';import {execSync} from 'node:child_process';
const muat=()=>{for(const d of[import.meta.url,execSync('npm root -g').toString().trim()+'/'])try{return createRequire(d)('playwright')}catch(e){}throw Error('Playwright belum terpasang')};
const b=await muat().chromium.launch(),p=await b.newPage(),galat=[];p.on('console',m=>m.text().startsWith('info')&&console.log('       '+m.text().slice(5)));p.on('pageerror',e=>galat.push(e.message));await p.goto(new URL('../index.html',import.meta.url).href);await p.waitForTimeout(200);
/* tiap kasus berjalan di kedai Babak 2 hari ke-60 tanpa adegan yang menunggu */
const kasus={
 'penampilan awal sama seperti sebelum ada kustomisasi':()=>JSON.stringify(Object.entries(LOOK.pemain).sort())==JSON.stringify(Object.entries({o:'kerah',s:'#c98d62',h:'#2a1a12',st:'short',c:'#6f8a63',ap:1,g:0}).sort())&&warnaBar('#123456')=='#123456'&&lambangBar()==''&&pajanganBar()=='',
 'semua pilihan bisa dipakai dan digambar':()=>{siap(4,['dimas']);for(const k in GAYA)for(const v of Object.keys(GAYA[k].l||GAYA[k].w)){if(!pakaiGaya(k,v))return false;for(const t of[person(LOOK.pemain),counter(4,1),backdrop(2)])if(/undefined|NaN/.test(t))return false;drawScene()}return S.gaya.kaca===1&&LOOK.pemain.st=='hijab'},
 'pilihan yang tidak ada ditolak':()=>!pakaiGaya('rambut','gondrong')&&!pakaiGaya('sepatu','x')&&!pakaiGaya('rambut','constructor')&&S.gaya.rambut=='short',
 'pajangan dibayar sekali, lalu bisa dipasang dan disimpan':()=>{siap(3,[]);const k=S.cash,a=pajang('tanaman'),c=S.cash;pajang('tanaman');const lepas=pajanganBar()=='';pajang('tanaman');return a&&c==k-150000&&S.cash==c&&lepas&&pajanganBar()!=''},
 'pajangan pencapaian baru bisa diambil setelah pencapaiannya ada':()=>{siap(3,[]);S.achievements={};const a=pajang('piala');S.achievements.seratus=5;const k=S.cash;return !a&&pajang('piala')&&S.cash==k},
 'pajangan tidak bisa dibeli kalau kas kurang':()=>{S.cash=1000;return !pajang('lampu')&&S.cash==1000},
 'tidak mengubah angka permainan':()=>{siap(5,['sari']);const f=()=>JSON.stringify([demand(),kapasitas(),fixAll(),hpp('aren','blend'),scoreFx('latte'),rating()]),a=f();for(const k in PAJANG)S.gaya.punya[k]=1;pakaiGaya('bar','ungu');pakaiGaya('rambut','bun');pakaiGaya('lambang','hati');return f()==a},
 'kartu Penampilan tampil di tiap babak':()=>{for(const c of[1,2,3,4,5]){siap(c,[]);S.achievements={setia:1};gayaBuka=true;tab='ruang';if(/undefined|NaN/.test(vRuang()))return false;for(const k in PAJANG)S.gaya.punya[k]=1;drawScene();if(/undefined|NaN/.test($('sv').innerHTML+vRuang()))return false}gayaBuka=false;return !vRuang().includes('data-a="pajang"')},
 'simpanan lama dan isi yang tidak sah':()=>{siap(4,[]);pakaiGaya('baju','biru');S.gaya.punya={lampu:1,foto:0};const e=migrate(JSON.parse(JSON.stringify(S)));const l=JSON.parse(JSON.stringify(S));delete l.gaya;const a=migrate(l);const o=JSON.parse(JSON.stringify(S));o.gaya.rambut='gondrong';o.gaya.punya.naga=1;const c=migrate(o);return !e.fix&&JSON.stringify(e.gaya)==JSON.stringify(S.gaya)&&!a.fix&&a.gaya.baju=='hijau'&&c.fix.length==1&&c.gaya.rambut=='short'&&c.gaya.baju=='biru'&&!('naga'in c.gaya.punya)}
};
let gagal=0;for(const n in kasus){let ok,e='';try{ok=await p.evaluate(f=>{mute=true;SET.narasi=0;window.mulai=()=>{closeM();S=fresh('Uji');started=false;S.ch=2;S.day=60;S.cd=20;S.cash=1e8;S.lastQ=85;B=null;for(const x of SCN)S.seen[x[0]]=1};window.siap=(c,l)=>{mulai();S.ch=c;for(const k of l)hire(k);for(const m of menus())S.sop[m]={b:MENU[m].bean,q:90,dose:MENU[m].dose,g:4,t:93};for(const b in S.beans)S.beans[b]={g:90000,r:S.day-5};S.milk=[{n:9000,d:S.day}];S.syr=9000;S.pack=9000};mulai();return(0,eval)('('+f+')')()},kasus[n].toString())}catch(x){e=x.message.split('\n')[0]}
 if(ok!==true)gagal++;console.log(ok===true?'lulus ':'GAGAL ',n,e)}
if(galat.length){gagal++;console.log('GAGAL  galat halaman:',galat.slice(0,3).join(' | '))}
console.log(`${Object.keys(kasus).length-gagal} dari ${Object.keys(kasus).length} lulus`);await b.close();process.exit(gagal?1:0);
