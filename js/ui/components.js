/* Teras Kopi: jendela, tombol geser, dan potongan tampilan yang dipakai berulang. */
/* ================= LAYAR ================= */
const modalOn=()=>$('modal').classList.contains('on');
function modal(h){stopAuto();diam();$('sheet').classList.remove('cerita');$('sheet').innerHTML=h;$('modal').classList.add('on');$('sheet').scrollTop=0;if(!$('kartu'))$('sheet').querySelector('button')?.focus({preventScroll:true})}
function closeM(){stopAuto();diam();$('modal').classList.remove('on')}
function ask(t,d,bs){modal(`<h2>${t}</h2><p style="margin:8px 0 16px">${d}</p><div class="stack">${bs.map((b,i)=>`<button class="big ${i?'':'pri'}" data-i="${i}">${b[0]}</button>`).join('')}</div>`);$('sheet').querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>{closeM();bs[+e.dataset.i][1]()})}
const potret=k=>`<svg class="pot diam" viewBox="-38 -108 76 76" aria-hidden="true">${person({...LOOK[k],e:'senang'},0,0)}</svg>`;
const angkaTanda=n=>(n>0?'+':n<0?'−':'')+Math.abs(n),lencana=k=>{const t=tingkat(k);return `<b class="sm ${t.n=='Kecewa'?'bad':t.n=='Setia'?'good':''}">${t.n}</b>`};
const catatan=k=>{const T=TETAP[k];return `Biasanya ${MENU[T.m].n}${T.hv?' '+T.hv:''} ${TASTE[T.t].t}${T.sw?', manisnya '+T.sw:''}.`};
const daftarKata=l=>l.length<3?l.join(' dan '):l.slice(0,-1).join(', ')+', dan '+l[l.length-1];
const persenF=f=>(f>=1?'+':'−')+Math.abs((f-1)*100).toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
const sl=(id,l,min,max,st,v,f,a,b)=>`<label class="sl"><span>${l}</span><b id="o_${id}">${f(v)}</b><input type="range" id="s_${id}" data-f="${id}" min="${min}" max="${max}" step="${st}" value="${v}"><span>${a}</span><span>${b}</span></label>`;
const baris2=(a,b,c='')=>`<tr class="${c}"><td>${a}</td><td>${b}</td></tr>`;
