/* Uji keseimbangan ekonomi: bermacam kebiasaan bermain dibandingkan dengan gaya mandiri. Jalankan: node tests/ekonomi.mjs [--benih=2]
   Batasnya sengaja lebar. Yang dicari: kebiasaan yang membuat kebiasaan lain tidak ada gunanya, permainan yang tidak bisa diselesaikan, dan kas yang terus membesar sesudah tamat. */
import {execFile} from 'node:child_process';import {fileURLToPath} from 'node:url';
const nb=process.argv.find(x=>x.startsWith('--benih='))||'--benih=2',L='setahun,mahal,murah,tim,iklan,ahli,peneliti,jaringan,waralaba,ceroboh,diam,borong';
const H=await new Promise((ok,no)=>execFile(process.execPath,[fileURLToPath(new URL('tamat.mjs',import.meta.url)),L,'--json',nb],{maxBuffer:1e8},(e,o)=>{try{ok(JSON.parse(o.trim().split('\n').pop()))}catch(x){no(e||x)}}));
const rata=a=>a.reduce((x,y)=>x+y,0)/a.length,hari=k=>rata(H.filter(x=>x.k==k).map(x=>x.hari)),dasar=hari('setahun');let n=0,gagal=0;
const uji=(nama,ok,ket)=>{n++;if(!ok)gagal++;console.log(`${ok?'lulus ':'GAGAL '} ${nama}: ${ket}`)};
uji('semua gaya tamat tanpa bangkrut',H.every(x=>!x.salah.length),H.filter(x=>x.salah.length).map(x=>x.k+' '+x.salah.join(' | ')).join('; ')||H.length+' permainan');
for(const k of L.split(',').slice(1)){const r=hari(k)/dasar,[a,b]=k=='borong'?[.6,.95]:[.75,1.3];uji('hari tamat gaya '+k,r>=a&&r<=b,`${Math.round(hari(k))} hari, ${Math.round(r*100)}% dari gaya mandiri (batas ${a*100}-${b*100}%)`)}
for(const k of['setahun','borong'])for(const x of H.filter(x=>x.k==k)){const a=rata(x.bln.slice(0,6)),b=rata(x.bln.slice(-6));uji(`laba setahun sesudah tamat, ${k} ${x.i}`,x.bln.length>=9&&b<a*1.5&&b>a*.6&&b<400,`Rp${Math.round(a)} jt lalu Rp${Math.round(b)} jt per bulan, kas akhir Rp${x.kas} jt`)}
console.log(`${n-gagal} dari ${n} lulus`);process.exit(gagal?1:0);
