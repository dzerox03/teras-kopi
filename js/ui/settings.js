/* Teras Kopi: pengaturan suara dan tampilan. Disimpan per perangkat, tidak ikut simpanan kedai. */
function sndI(){$('snd').innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/></svg>`;$('snd').setAttribute('aria-label',mute?'Pengaturan, suara mati':'Pengaturan');$('snd').classList.toggle('bisu',mute)}
/* ---- tampilan ---- teks = ukuran isi layar, kontras dan tenang = nyala atau tidak. Gerakan juga dikurangi kalau perangkatnya meminta */
const TAMPIL={teks:1,kontras:false,tenang:false},TEKS={1:'Biasa',1.15:'Besar',1.3:'Sangat besar'},TKEY='teras-kopi-tampilan';
try{const x=JSON.parse(localStorage.getItem(TKEY)||'{}');if(TEKS[x.teks])TAMPIL.teks=+x.teks;TAMPIL.kontras=x.kontras===true;TAMPIL.tenang=x.tenang===true}catch(e){}
const gerakSedikit=()=>TAMPIL.tenang||matchMedia('(prefers-reduced-motion:reduce)').matches;
function pasangTampil(){const r=document.documentElement;r.style.setProperty('--teks',TAMPIL.teks);r.classList.toggle('kontras',TAMPIL.kontras);r.classList.toggle('tenang',TAMPIL.tenang)}
function aturTampil(k,v){TAMPIL[k]=v;pasangTampil();try{localStorage.setItem(TKEY,JSON.stringify(TAMPIL))}catch(e){}}
pasangTampil();
$('snd').onclick=()=>panelAtur();
function panelAtur(){const g=(k,l)=>`<label class="atur"><span>${l}</span><b class="num" id="v_${k}">${Math.round(SET[k]*100)}%</b><input type="range" id="a_${k}" min="0" max="100" step="5" value="${Math.round(SET[k]*100)}"></label>`,
 saklar=(id,n,d,v)=>`<div class="card row"><div><h3 id="l_${id}">${n}</h3>${d?`<p class="sm">${d}</p>`:''}</div><button id="${id}" class="${v?'pri':''}" aria-pressed="${v}" aria-labelledby="l_${id}">${v?'Nyala':'Mati'}</button></div>`,y=$('sheet').scrollTop,lagi=modalOn()&&!!$('bs');
 modal(`<h2>Pengaturan</h2><div class="card"><h3>Ukuran teks</h3><div class="chips" style="margin-top:8px">${Object.entries(TEKS).map(([v,n])=>`<button data-teks="${v}" class="${TAMPIL.teks==v?'on':''}">${n}</button>`).join('')}</div></div>${saklar('kt','Kontras tinggi','Warna teks lebih gelap dan garis tepi lebih jelas.',TAMPIL.kontras)}${saklar('tn','Kurangi gerakan','Gambar diam, tanpa animasi.',TAMPIL.tenang)}
 <h2 style="margin-top:20px">Suara</h2>${saklar('bs','Semua suara','',!mute)}<div class="card">${g('musik','Musik')}${g('efek','Efek dan suasana')}${g('narasi','Narasi cerita')}</div>${saklar('ot','Cerita lanjut otomatis','Pindah ke kalimat berikutnya setelah narasi selesai.',SET.auto)}<p class="sm" style="margin-top:12px">Narasi dibacakan suara sintetis (VoxCPM2), bukan rekaman orang. Pengaturan ini hanya untuk perangkat ini.</p><button class="pri big" id="ok" style="margin-top:14px">Selesai</button>`,closeM);
 if(lagi)$('sheet').scrollTop=y;
 for(const k of['musik','efek','narasi'])$('a_'+k).oninput=e=>{SET[k]=e.target.value/100;$('v_'+k).textContent=e.target.value+'%';aturVolume();simpanSet()};$('a_efek').onchange=()=>bunyi('lonceng');
 $('sheet').querySelectorAll('[data-teks]').forEach(b=>b.onclick=()=>{aturTampil('teks',+b.dataset.teks);panelAtur()});$('kt').onclick=()=>{aturTampil('kontras',!TAMPIL.kontras);panelAtur()};$('tn').onclick=()=>{aturTampil('tenang',!TAMPIL.tenang);panelAtur()};
 $('bs').onclick=()=>{aturBisu(!mute);suaraKini();sndI();panelAtur()};$('ot').onclick=()=>{SET.auto=!SET.auto;simpanSet();panelAtur()}}
