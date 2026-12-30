/* Teras Kopi: mesin suara. Musik, suasana, efek, dan narasi.
   Dimuat sebelum skrip utama di index.html. Berkas audionya ada di media/.
   Skrip pembuat audionya tidak ada di repo ini, tetapi di folder proyek: game-teras-kopi/sumber/audio. */
let ac=null,mute=false,bus=null;
const SET={musik:.55,efek:.8,narasi:1,auto:false};
try{mute=localStorage.getItem('teras-kopi-v1-mute')=='1';Object.assign(SET,JSON.parse(localStorage.getItem('teras-kopi-suara')||'{}'))}catch(e){}
const simpanSet=()=>{try{localStorage.setItem('teras-kopi-suara',JSON.stringify(SET))}catch(e){}};

/* ---- konteks dan jalur campuran ---- */
function au(){if(mute)return null;
 try{
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();
   const g=(v,to)=>{const n=ac.createGain();n.gain.value=v;n.connect(to);return n};
   const lim=ac.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=6;lim.connect(ac.destination);
   const induk=g(1,lim),redup=g(1,induk),an=ac.createAnalyser();an.fftSize=512;an.connect(induk);
   bus={redup,musik:g(SET.musik,redup),suasana:g(SET.efek,redup),efek:g(SET.efek,induk),narasi:g(SET.narasi,an),an,isi:new Uint8Array(512)};
   muat('media/efek.mp3').catch(()=>{});muatNaskah()}
  if(ac.state=='suspended'&&!document.hidden)ac.resume().catch(()=>{});
  return ac}catch(e){return null}}
function aturVolume(){if(!ac)return;for(const k of['musik','efek','narasi'])bus[k].gain.setTargetAtTime(SET[k],ac.currentTime,.05);bus.suasana.gain.setTargetAtTime(SET.efek,ac.currentTime,.05)}

/* ---- muat berkas: simpan sedikit saja karena musik yang sudah dibuka memakan memori ---- */
const simpanan=new Map();
function muat(url){if(simpanan.has(url)){const p=simpanan.get(url);simpanan.delete(url);simpanan.set(url,p);return p}
 const p=fetch(url).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no)));
 simpanan.set(url,p);p.catch(()=>simpanan.delete(url));
 for(const jenis of['musik','narasi','suasana']){const k=[...simpanan.keys()].filter(u=>u.includes('/'+jenis+'/'));while(k.length>(jenis=='suasana'?3:2))simpanan.delete(k.shift())}
 return p}
/* berkas berulang punya 0,15 detik cadangan di kedua ujung, jadi sambungannya tidak terdengar */
function putar(b,ke,vol,masuk){const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;s.loop=true;s.loopStart=.15;s.loopEnd=.15+b.lama;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+masuk);s.connect(g).connect(ke);s.start(t,.15);return{s,g}}
function henti(x,d){if(!x)return;const t=ac.currentTime,v=x.g.gain.value;x.g.gain.cancelScheduledValues(t);x.g.gain.setValueAtTime(v,t);x.g.gain.setTargetAtTime(0,t,d/3);x.s.stop(t+d*1.4)}

/* ---- musik dan suasana ---- */
const LAMA={kamar:54.857156,teras:39.183688,ruko:46.829281,roastery:46.451625,kota:35.555562,tegang:43.636375,haru:51.891906,hujan:16,malam:16,pagi:16,kafe:22};
let lagu=null,laguKini=null;const alas={};
function musik(n){if(lagu==n)return;lagu=n;if(!au())return;const lama=laguKini;laguKini=null;henti(lama,1.6);if(!n)return;
 muat('media/musik/'+n+'.mp3').then(b=>{if(lagu!=n||laguKini||!ac)return;b.lama=LAMA[n];laguKini=putar(b,bus.musik,.9,1.5)}).catch(()=>{if(lagu==n)lagu=null})}
function suasana(m){for(const n in alas)if(!m[n]){if(alas[n].g)henti(alas[n],1.5);delete alas[n]}
 if(!au())return;
 for(const n in m){const a=alas[n];if(a){if(a.v!=m[n]){a.v=m[n];a.g?.gain.setTargetAtTime(m[n],ac.currentTime,.5)}continue}
  const x=alas[n]={v:m[n]};muat('media/suasana/'+n+'.mp3').then(b=>{if(alas[n]!==x)return;b.lama=LAMA[n];Object.assign(x,putar(b,bus.suasana,x.v,1.5))}).catch(()=>{if(alas[n]===x)delete alas[n]})}}

/* ---- efek: satu berkas berisi semua bunyi [mulai, lama, berulang] ---- */
const EFEK={"tuk":[0.1,0.09],"pilih":[0.31,0.14],"bagus":[0.57,0.55],"sempurna":[1.24,1.7],"kurang":[3.06,0.8],"kas":[3.98,0.75],"lonceng":[4.85,1.3],"ketuk":[6.27,0.75],"kertas":[7.14,0.4],"cap":[7.66,0.4],"cangkir":[8.18,0.5],"giling":[8.8,1.5],"tuang":[10.52,1.6,1],"mesin":[12.44,1.6,1],"uap":[14.36,1.6,1],"drum":[16.28,1.6,1],"retak":[18.1,0.05],"langkah":[18.27,1.0],"meong":[19.39,0.7],"getar":[20.21,0.9],"guntur":[21.23,3.2],"padam":[24.55,0.9],"tepuk":[25.57,2.2],"babak":[27.89,2.6],"sapu":[30.61,1.3],"kabar":[32.03,0.8]};
let dekat=null;
function bunyi(n,v=1,laju=1,tunda=0){if(!au()||!EFEK[n])return;muat('media/efek.mp3').then(b=>{if(!ac||mute)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=laju;g.gain.value=v;s.connect(g).connect(bus.efek);s.start(ac.currentTime+tunda,EFEK[n][0],EFEK[n][1])}).catch(()=>{})}
/* bunyi alat yang ditahan pemain (tuang, mesin, uap, drum); quiet() mematikannya */
function desis(n,v,laju=1){if(!au())return;if(dekat?.n!=n){quiet();const x=dekat={n,v,laju};muat('media/efek.mp3').then(b=>{if(dekat!==x)return;const s=ac.createBufferSource(),g=ac.createGain(),[m,l]=EFEK[n];s.buffer=b;s.loop=true;s.loopStart=m;s.loopEnd=m+l;s.playbackRate.value=x.laju;g.gain.value=0;s.connect(g).connect(bus.efek);s.start(ac.currentTime,m);x.s=s;x.g=g;g.gain.setTargetAtTime(x.v,ac.currentTime,.04)}).catch(()=>{})}else{dekat.v=v;dekat.laju=laju}
 if(dekat?.g){dekat.g.gain.setTargetAtTime(v,ac.currentTime,.04);dekat.s.playbackRate.setTargetAtTime(laju,ac.currentTime,.05)}}
function quiet(){const x=dekat;dekat=null;if(x?.g){x.g.gain.setTargetAtTime(0,ac.currentTime,.04);x.s.stop(ac.currentTime+.25)}}
function tone(f,d=.14,v=.12,w=0,ty='sine'){const c=au();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+w;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(bus.efek);o.start(t);o.stop(t+d)}
const coin=()=>bunyi('kas');

/* ---- narasi: tiap kalimat dicari lewat sidik "tokoh|teks", jadi teks yang diubah cukup tampil tanpa suara ---- */
let naskah=null,ucap=null,nomor=0;
function muatNaskah(){return naskah=naskah||fetch('media/narasi.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(()=>{naskah=null;return{}})}
function sidik(s){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
 a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)}
/* selesai(true) kalau kalimatnya benar-benar dibacakan, selesai(false) kalau tidak ada suaranya */
async function bicara(siapa,teks,selesai){diam();const id=++nomor;if(!au()||!SET.narasi)return selesai?.(false);
 try{const n=(await muatNaskah())[sidik(siapa+'|'+teks)];if(id!=nomor)return;if(!n)return selesai?.(false);
  const b=await muat('media/narasi/'+n[0]+'.mp3');if(id!=nomor||mute)return;
  const s=ac.createBufferSource();s.buffer=b;s.connect(bus.narasi);s.onended=()=>{if(ucap===s){ucap=null;angkat();if(id==nomor)selesai?.(true)}};ucap=s;s.start(ac.currentTime+.08,n[1],n[2]);bus.redup.gain.setTargetAtTime(.38,ac.currentTime,.12)}
 catch(e){if(id==nomor)selesai?.(false)}}
const angkat=()=>{if(ac)bus.redup.gain.setTargetAtTime(1,ac.currentTime,.35)};
function diam(){nomor++;const s=ucap;ucap=null;if(s){try{s.stop()}catch(e){}angkat()}}
/* kerasnya suara saat ini (0-1), dipakai untuk menggerakkan mulut */
function keras(){if(!ucap||!bus)return 0;bus.an.getByteTimeDomainData(bus.isi);let m=0;for(const x of bus.isi)m+=(x-128)**2;return Math.min(1,Math.sqrt(m/512)/22)}

function aturBisu(b){mute=b;try{localStorage.setItem('teras-kopi-v1-mute',b?'1':'0')}catch(e){}
 if(b){quiet();diam();ac?.suspend().catch(()=>{})}else if(au()){const l=lagu;if(!laguKini){lagu=null;musik(l)}}}
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else if(!mute)ac.resume().catch(()=>{})});
