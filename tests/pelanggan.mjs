/* Uji loyalitas pelanggan tetap. Jalankan: node tests/pelanggan.mjs
   Butuh Playwright (npm i -g playwright). Memakai peramban kosong, jadi simpananmu sendiri aman. */
import {createRequire} from 'node:module';import {execSync} from 'node:child_process';
const muat=()=>{for(const d of[import.meta.url,execSync('npm root -g').toString().trim()+'/'])try{return createRequire(d)('playwright')}catch(e){}throw Error('Playwright belum terpasang')};
const b=await muat().chromium.launch(),p=await b.newPage(),galat=[];p.on('pageerror',e=>galat.push(e.message));await p.goto(new URL('../index.html',import.meta.url).href);await p.waitForTimeout(200);
/* tiap kasus berjalan di halaman dengan kedai Babak 2 hari ke-60 */
const kasus={
 'pesanan persis menaikkan, seduhan buruk menurunkan':()=>{layani('rini',95);const a=loyal('rini');layani('rini',30);return a>40&&loyal('rini')<a},
 'harga mahal mengurangi, lebih terasa bagi yang peka harga':()=>{S.price.v60=Math.round(MENU.v60.price*1.3);S.price.aren=Math.round(MENU.aren.price*1.3);const w=layani('wati',95),r=layani('rini',95);return w.a.includes('harganya mahal')&&w.n<r.n&&w.n<0},
 'menunggu lama mengurangi':()=>layani('togar',95,.1).n<layani('togar',95,.9).n,
 'ditolak lewat tombol mengurangi dan tercatat':()=>{buka('slamet');ACT.no({i:0});return loyal('slamet')==35&&S.tetap.slamet.r[0].a[0]=='pesanannya ditolak'},
 'antrean saat kedai tutup mengurangi':()=>{buka('slamet');closeShop();return loyal('slamet')==35},
 'pelanggan biasa tidak tercatat':()=>{kecewaTamu({nm:'Ayu'},'tolak');return !Object.keys(S.tetap).length},
 'nilai tetap 0 sampai 100 dan riwayat paling banyak 5':()=>{for(let i=0;i<30;i++)layani('rini',95);const a=loyal('rini'),n=S.tetap.rini.r.length;for(let i=0;i<60;i++)layani('rini',10);return a==100&&n==5&&loyal('rini')==0},
 'yang kecewa tetap bisa datang lagi dan dimenangkan kembali':()=>{ubahLoyal('rini',-40,['uji']);S.day+=2;const a=siapMampir('rini');S.day+=2;const c=siapMampir('rini');for(let i=0;i<8;i++)layani('rini',95);return !a&&c&&tingkat('rini').n!='Kecewa'},
 'pengaruh ke jumlah pelanggan dibatasi':()=>{const d=total(demand());for(const k in TETAP)S.tetap[k]={h:12,n:9,d:1,l:100,r:[]};const x=total(demand())/d;for(const k in TETAP)S.tetap[k].l=0;const y=total(demand())/d;return x>1.03&&x<=1.0601&&y>=.9499&&y<.98},
 'yang loyal lebih sering mampir':()=>{S.tetap={rini:{h:0,n:3,d:58,l:100,r:[]}};const a=peluangTamu('rini');S.tetap.rini.l=25;return a>peluangTamu('rini')*1.2},
 'tiap orang lebih sering datang pada harinya':()=>{for(const k in TETAP){const n=[0,0],t=[0,0];S.ch=3;for(let i=0;i<2800;i++){S.day=50+i%28;S.tetap={[k]:{h:0,n:3,d:S.day-3,l:50,r:[]}};const h=harinya(k)?1:0;t[h]++;if(Math.random()<peluangTamu(k))n[h]++}if(n[1]/t[1]<2*n[0]/t[0])return k}return true},
 'alasan datang dan absen selalu ada':()=>{S.ch=3;let absen=0;for(let i=0;i<600;i++){S.day++;for(const k in TETAP)S.tetap[k]={h:0,n:3,d:S.day-3,l:50,r:[]};const t=pilihTamu();if(t.length>2)return'lebih dari 2';for(const k of t)if(!S.kabarT[k]?.y||!S.kabarT[k].t)return k;absen+=Object.values(S.kabarT).filter(x=>!x.y).length;if(/undefined|NaN/.test(kartuTamu()))return'kartu'}return absen>50},
 'harga mahal membuat yang peka harga lebih jarang datang, dan alasannya disebut':()=>{S.tetap={wati:{h:0,n:3,d:58,l:50,r:[]}};const a=peluangTamu('wati');S.price.v60=Math.round(MENU.v60.price*1.3);const b=peluangTamu('wati');let t='';for(let i=0;i<200&&!t;i++){pilihTamu();if(S.kabarT.wati&&!S.kabarT.wati.y)t=S.kabarT.wati.t}return b<a*.6&&t.includes('mahal')},
 'yang lama absen hampir pasti datang lagi':()=>{S.tetap={togar:{h:0,n:3,d:40,l:30,r:[]}};return peluangTamu('togar')>=.8},
 'hujan deras menahan sebagian tamu tetapi tidak semuanya':()=>{let n=0;for(let i=0;i<300;i++){S.tamu=['slamet','wati'];S.kabarT={};hujanTamu();if(!S.tamu.length)return false;n+=S.tamu.length}return n<560},
 'dalam sebulan semua orang sempat datang':()=>{S.ch=3;for(const k in TETAP)S.tetap[k]={h:0,n:3,d:58,l:50,r:[]};const n={};for(let i=0;i<28;i++){S.day++;for(const k of pilihTamu()){n[k]=(n[k]||0)+1;S.tetap[k].d=S.day}}return Object.keys(n).length==6},
 'melewati hari: loyalitas tidak turun, naik paling tinggi 74, dan cerita menunggu':()=>{const siap=q=>S.sop=Object.fromEntries(menus().map(m=>[m,{b:{aren:'blend',v60:'gayo'}[m]||MENU[m].bean,g:4,t:92,x:15,q,dose:MENU[m].dose||15}]));S.tetap={rini:{h:3,n:3,d:50,l:60,r:[]},wati:{h:1,n:3,d:50,l:90,r:[]}};delete S.seen.tamu_rini_2;delete S.seen.tamu_rini_3;siap(20);const isi=()=>{for(const b in S.beans)S.beans[b]={g:50000,r:S.day};S.cash=1e8;S.fx=[];S.health=100;S.loan=null;S.phase='prep';S.D=newDay();S.rev=Array(30).fill({s:5,t:'x'});S.rb=0};
  for(let i=0;i<12;i++){closeM();S.pend=S.sc=null;isi();skipDays(3)}if(S.tetap.rini.l!=60||S.tetap.wati.l!=90||S.tetap.rini.n<4)return'turun '+JSON.stringify(S.tetap.rini);siap(98);for(let i=0;i<50;i++){closeM();S.pend=S.sc=null;isi();skipDays(3)}
  return S.tetap.rini.l>60&&S.tetap.rini.l<=74&&S.tetap.wati.l==90&&S.tetap.rini.h==5&&S.tetap.rini.r.length<=5&&!S.seen.tamu_rini_2||JSON.stringify(S.tetap)},
 'ringkasan lewati hari menyebut siapa yang mampir':()=>{S.sop=Object.fromEntries(menus().map(m=>[m,{b:MENU[m].bean,g:4,t:92,x:15,q:90,dose:MENU[m].dose||15}]));S.tamu=['rini'];S.fx=[];skipDays(2);return $('sheet').textContent.includes('Pelanggan tetap yang mampir')&&$('sheet').textContent.includes('Mbak Rini')},
 'nilai rusak diperbaiki, nilai lama diisi dari keakraban':()=>{const o=JSON.parse(JSON.stringify(S));o.tetap={rini:{h:6,n:4,d:50},wati:{h:1,n:1,d:3,l:'x',r:5}};const m=migrate(o);return m.tetap.rini.l==64&&m.tetap.wati.l==44&&m.tetap.wati.r.length===0&&m.fix.includes('pelanggan')},
 'buku tamu dan kartu tampil untuk semua keadaan':()=>{for(const l of[0,30,60,100]){S.tetap.rini={h:3,n:3,d:50,l,r:[]};S.tetap.wati={h:0,n:0,d:50,l,r:[{d:50,n:-5,a:['pesanannya ditolak']}]};S.tamu=['rini','wati'];if(/undefined|NaN/.test(bukuTamu()+kartuTamu()))return false}return true}
};
let gagal=0;for(const n in kasus){let ok,e='';try{ok=await p.evaluate(f=>{closeM();S=fresh('Uji');started=false;S.ch=2;S.day=60;S.cd=20;S.cash=1e7;B=null;for(const x of SCN)S.seen[x[0]]=1;for(const b in S.beans)S.beans[b]={g:5000,r:58};S.milk=[{n:9000,d:62}];S.syr=9000;S.pack=900;
  window.layani=(k,score,p=.5)=>{const o={...pesananTetap(k,1),p};catatTamu(o,bijiCocok(o.t)[0],score,true);return{n:o.loy,a:o.alasan}};window.buka=k=>{S.phase='open';S.dm=demand();S.left=0;S.ql=0;S.total=1;S.queue=[pesananTetap(k,1)]};return(0,eval)('('+f+')')()},kasus[n].toString())}catch(x){e=x.message.split('\n')[0]}
 if(ok!==true)gagal++;console.log(ok===true?'lulus ':'GAGAL ',n,e||(typeof ok=='string'?ok:''))}
if(galat.length){gagal++;console.log('GAGAL  galat halaman:',galat.slice(0,3).join(' | '))}
console.log(`${Object.keys(kasus).length-gagal} dari ${Object.keys(kasus).length} lulus`);await b.close();process.exit(gagal?1:0);
