/* Uji pemuatan: semua berkas termuat tanpa galat, dan berkas yang hilang tidak merusak simpanan. Jalankan: node tests/muat.mjs */
import {createRequire} from 'node:module';import {execSync} from 'node:child_process';import {readFileSync,readdirSync} from 'node:fs';
const muat=()=>{for(const d of[import.meta.url,execSync('npm root -g').toString().trim()+'/'])try{return createRequire(d)('playwright')}catch(e){}throw Error('Playwright belum terpasang')};
const U=new URL('../index.html',import.meta.url),html=readFileSync(U,'utf8'),muatan=[...html.matchAll(/src="([^"]+\.js)"/g)].map(x=>x[1]),b=await muat().chromium.launch();
const V=JSON.stringify(JSON.parse(readFileSync(new URL('contoh-simpanan-v3.json',import.meta.url),'utf8'))['babak3-prep']);
async function buka(hilang){const c=await b.newContext(),p=await c.newPage(),g=[];p.on('pageerror',e=>g.push(e.message));await p.addInitScript(v=>{if(!localStorage.length)localStorage.setItem('teras-kopi-v1',v)},V);if(hilang)await p.route('**/'+hilang,r=>r.abort());await p.goto(U.href);await p.waitForTimeout(150);const r=await p.evaluate(()=>({t:document.getElementById('tcard').textContent,s:localStorage.getItem('teras-kopi-v1'),n:!document.getElementById('play')}));await c.close();return{...r,g}}
const kasus={
 'semua berkas di js/ dimuat sekali oleh index.html':()=>{const l=readdirSync(new URL('../js/',import.meta.url),{recursive:true}).filter(f=>f.endsWith('.js')).map(f=>'js/'+f.replaceAll('\\','/'));return l.every(f=>muatan.filter(x=>x==f).length==1)&&muatan[muatan.length-1]=='js/main.js'},
 'nama di tingkat teratas tidak kembar':()=>{const n={};for(const f of muatan)for(const m of readFileSync(new URL('../'+f,import.meta.url),'utf8').matchAll(/^(?:async )?(?:function|const|let) (\w+)/gm))(n[m[1]]??=[]).push(f);const k=Object.entries(n).filter(x=>x[1].length>1);if(k.length)console.log(k.join(' | '));return!k.length},
 'game terbuka tanpa galat':async()=>{const r=await buka();return!r.g.length&&r.t.includes('Lanjutkan')},
 ...Object.fromEntries(['js/main.js','js/core/migration.js','js/systems/economy.js','js/ui/title.js','css/teras.css'].map(f=>[f+' hilang: ada pesan, simpanan utuh',async()=>{const r=await buka(f);return r.t.includes('Muat ulang')&&r.n&&r.s==V}])),
 'server huruf yang tidak menjawab tidak menahan game':async()=>{const c=await b.newContext(),p=await c.newPage();await p.route('**fonts.g**',()=>{});const t=Date.now();await p.goto(U.href,{waitUntil:'commit'});await p.waitForFunction(()=>document.getElementById('play'),null,{timeout:6000});await c.close();return Date.now()-t<5000}
};
let gagal=0;for(const n in kasus){let ok,e='';try{ok=await kasus[n]()}catch(x){e=x.message.split('\n')[0]}if(ok!==true)gagal++;console.log(ok===true?'lulus ':'GAGAL ',n,e)}
console.log(`${Object.keys(kasus).length-gagal} dari ${Object.keys(kasus).length} lulus`);await b.close();process.exit(gagal?1:0);
