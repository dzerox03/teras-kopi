/* Teras Kopi: jendela, tombol geser, dan potongan tampilan yang dipakai berulang. */
/* ================= LAYAR ================= */
const modalOn=()=>$('modal').classList.contains('on');
/* Jendela. tutup = yang terjadi kalau jendela ditutup lewat ✕, ketukan di luar, Esc, atau tombol kembali perangkat; tombol #ok memakai yang sama.
   Tanpa tutup, pemain harus memilih salah satu tombolnya. batal = pilihan "tidak jadi" di ask(). */
const batal=()=>{};let tutupM=null,asalM=null;
/* penanda tombol, supaya fokus papan ketik bisa kembali ke tombol yang sama setelah layar digambar ulang */
const kunciFokus=e=>!e||e==document.body?null:e.id?'#'+e.id:e.dataset&&Object.keys(e.dataset).length?'button'+Object.entries(e.dataset).map(([k,v])=>`[data-${k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}="${CSS.escape(v)}"]`).join(''):null;
const fokus=(r,k)=>{const e=k&&r.querySelector(k);if(!e||e.disabled)return false;e.focus({preventScroll:true});return true};
/* pembaca layar: sebutkan pilihan yang sedang aktif di tiap kelompok */
const tandai=r=>r.querySelectorAll('.chips,.tabs').forEach(c=>{if(c.querySelector('.on'))for(const b of c.querySelectorAll('button'))b.setAttribute('aria-pressed',b.classList.contains('on'))});
function modal(h,tutup){stopAuto();diam();const s=$('sheet'),lagi=modalOn(),k=lagi?kunciFokus(document.activeElement):null;if(!lagi)asalM=kunciFokus(document.activeElement);tutupM=tutup||null;
 s.classList.remove('cerita');s.innerHTML=(tutup&&/id="ok"/.test(h)?'<button class="x" id="tutupx" aria-label="Tutup">✕</button>':'')+h;const j=s.querySelector('h2');if(j)j.id||='judulm';s.setAttribute('aria-labelledby',j?.id||'');
 $('modal').classList.add('on');$('app').inert=$('title').inert=true;s.scrollTop=0;if(tutup){if($('ok'))$('ok').onclick=tutup;if($('tutupx'))$('tutupx').onclick=tutup}tandai(s);
 if(!$('kartu')&&!(lagi&&fokus(s,k)))s.querySelector('button:not(.x)')?.focus({preventScroll:true})}
function closeM(){stopAuto();diam();if(!modalOn())return;$('modal').classList.remove('on');$('app').inert=$('title').inert=false;tutupM=null;fokus($('app'),asalM)}
function ask(t,d,bs){modal(`<h2>${t}</h2><p style="margin:8px 0 16px">${d}</p><div class="stack">${bs.map((b,i)=>`<button class="big ${i?'':'pri'}" data-i="${i}">${b[0]}</button>`).join('')}</div>`,bs.some(b=>b[1]===batal)?closeM:null);$('sheet').querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>{closeM();bs[+e.dataset.i][1]()})}
const potret=k=>`<svg class="pot diam" viewBox="-38 -108 76 76" aria-hidden="true">${person({...LOOK[k],e:'senang'},0,0)}</svg>`;
const angkaTanda=n=>(n>0?'+':n<0?'−':'')+Math.abs(n),lencana=k=>{const t=tingkat(k);return `<b class="sm ${t.n=='Kecewa'?'bad':t.n=='Setia'?'good':''}">${t.n}</b>`};
const catatan=k=>{const T=TETAP[k];return `Biasanya ${MENU[T.m].n}${T.hv?' '+T.hv:''} ${TASTE[T.t].t}${T.sw?', manisnya '+T.sw:''}.`};
const daftarKata=l=>l.length<3?l.join(' dan '):l.slice(0,-1).join(', ')+', dan '+l[l.length-1];
const persenF=f=>(f>=1?'+':'−')+Math.abs((f-1)*100).toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
const sl=(id,l,min,max,st,v,f,a,b)=>`<label class="sl"><span>${l}</span><b id="o_${id}">${f(v)}</b><input type="range" id="s_${id}" data-f="${id}" min="${min}" max="${max}" step="${st}" value="${v}"><span>${a}</span><span>${b}</span></label>`;
const baris2=(a,b,c='')=>`<tr class="${c}"><td>${a}</td><td>${b}</td></tr>`;
