/* Mode Endless: musim 30 hari dengan tiga target, pajak usaha bertingkat, dan proyek untuk memakai kas. Dimuat sebelum skrip utama.
   Aktif setelah akhir cerita (S.end). Hanya kartuMusim() dan kartuProyek() yang membuat tampilan.
   S.musim = {n: nomor musim, j: kunci MUSIM, a: hari mulai, b: hari musim dinilai, l: laba berjalan, g: gelas terjual, k: hari kedai dibuka sendiri,
     tl, tg: target laba dan gelas, h0: {khusus, harian} saat musim mulai, om: omzet yang belum kena pajak bulanan, bt: bintang yang bisa dipakai, tot: bintang seumur kedai, r: hasil musim sebelumnya}.
   S.proyek[id] = 1 kalau sudah dibangun; beasiswa = banyaknya penerima. */
const MUSIM={
 hujan:{n:'Musim hujan',x:'Peminat minuman panas +20%, minuman dingin −20%.',f:{hot:1.2,cold:.8},t:['Buka kedai sendiri 6 hari',m=>m.k,()=>6]},
 panas:{n:'Musim kemarau',x:'Peminat minuman dingin +20%, minuman panas −15%.',f:{cold:1.2,hot:.85},t:['Selesaikan 5 pesanan khusus',m=>S.hit.khusus-m.h0.khusus,()=>5]},
 libur:{n:'Musim liburan',x:'Pelanggan +8%, Koridor Wisata +25%, Kampus −30%.',f:{all:1.08,b_wisata:1.25,b_kampus:.7},t:['Jual lebih banyak gelas dari musim lalu',m=>m.g,m=>m.tg]},
 hemat:{n:'Musim berhemat',x:'Orang mengurangi jajan. Pelanggan −10%.',f:{all:.9},t:['Selesaikan 6 tugas harian',m=>S.hit.harian-m.h0.harian,()=>6]},
 festival:{n:'Musim festival kopi',x:'Peminat manual brew +25%. Juri datang diam-diam.',f:{spec:1.25},t:['Juri festival: rating',()=>rating(),()=>batasRating(4.8,4.2)]}};
/* setelah menerima modal Hendra rating mentok di 4,2, jadi targetnya ikut turun */
const batasRating=(a,b)=>S.flag.hendra_equity_30?b:a;
const MUS={lama:30,naik:1.03,min:15e6};
/* pajak bertingkat per bulan: [mulai omzet, persen]. Usaha kecil hampir tidak terasa, jaringan besar membayar lebih banyak. */
const PAJAK=[[0,.05],[150e6,.15],[400e6,.3]];
const pajak=o=>PAJAK.reduce((a,[m,p],i)=>a+Math.max(0,Math.min(o,PAJAK[i+1]?.[0]??Infinity)-m)*p,0);
const pajakKini=()=>S.end&&S.musim?pajak(S.musim.om):0;
const PROYEK={
 sekolah:{n:'Sekolah Barista',c:200e6,b:2,x:'Mutu minuman buatan staf +2.'},
 kebun:{n:'Kebun Mitra Petani',c:300e6,b:3,x:'Harga biji kopi −8%.'},
 panggung:{n:'Panggung Teras',c:350e6,b:3,x:'Pelanggan +5%.'},
 baca:{n:'Rumah Baca Bu Laras',c:400e6,b:4,x:'Moral dasar staf +8.'},
 beasiswa:{n:'Beasiswa Teras',c:250e6,b:2,x:'Satu anak kota ini bersekolah sampai lulus. Bisa diulang.',u:1}};
const punya=id=>!!S.proyek[id]&&!!S.end,biayaProyek=id=>Math.round((PROYEK[id].c+(PROYEK[id].u?50e6*(S.proyek[id]||0):0))*(jantungKota()?.9:1));
const bisaProyek=id=>!!S.end&&!!S.musim&&S.phase=='prep'&&!!PROYEK[id]&&(PROYEK[id].u||!S.proyek[id])&&S.musim.bt>=PROYEK[id].b&&S.cash>=biayaProyek(id);
function bangunProyek(id){if(!bisaProyek(id))return false;S.cash-=biayaProyek(id);S.musim.bt-=PROYEK[id].b;S.proyek[id]=(S.proyek[id]||0)+1;return true}
const GELAR=[[0,'Kedai Kenangan'],[6,'Kebanggaan Kampung'],[15,'Ikon Kota'],[30,'Warisan Nusantara'],[50,'Legenda Hidup']];
const gelar=()=>GELAR.filter(g=>(S.musim?.tot||0)>=g[0]).pop()[1];
/* tiga target musim: [nama, sekarang, tujuan, tulisan] */
function targetMusim(m=S.musim){const t=MUSIM[m.j].t,a=t[1](m),c=t[2](m);const r=batasRating(4.5,4),des=x=>x.toFixed(1).replace('.',',');return[['Laba musim ini '+short(m.tl),m.l,m.tl,short(m.l)],[`Rating ${des(r)} saat musim ditutup`,rating(),r,des(rating())],[t[0]+(m.j=='libur'?` (${Math.round(c).toLocaleString('id-ID')})`:m.j=='festival'?' '+des(c):''),a,c,m.j=='festival'?des(a):Math.round(a).toLocaleString('id-ID')]]}
function mulaiMusim(lalu){const n=(lalu?.n||0)+1,bulan=S.hist.length?S.hist.reduce((a,x)=>a+x.n,0)/S.hist.length*MUS.lama:0,j=pick(Object.keys(MUSIM).filter(k=>lalu?k!=lalu.j:k!='libur'));
 S.musim={n,j,a:S.day,b:S.day+MUS.lama,l:0,g:0,k:0,tl:Math.round(Math.max(MUS.min,(lalu?lalu.l:bulan*.85)*MUS.naik)/1e6)*1e6,tg:lalu?Math.round(lalu.g*MUS.naik):0,h0:{khusus:S.hit.khusus,harian:S.hit.harian},om:lalu?.om||0,bt:lalu?.bt||0,tot:lalu?.tot||0,r:lalu?{n:lalu.n,j:lalu.j,s:lalu.s}:null};
 for(const k in MUSIM[j].f)fx(k,MUSIM[j].f[k],MUS.lama);return S.musim}
/* pagi hari: tutup musim yang selesai, lalu mulai musim baru */
function musimPagi(){if(!S.end||S.ch<5)return;const m=S.musim;if(m&&S.day<m.b)return;if(m){const s=targetMusim(m).filter(t=>t[1]>=t[2]).length;m.s=s;m.bt+=s;m.tot+=s;news(`${MUSIM[m.j].n} ditutup dengan ${s} dari 3 bintang.`)}
 const b=mulaiMusim(m);news(`Musim ${b.n}: ${MUSIM[b.j].n.toLowerCase()}. ${MUSIM[b.j].x}`)}
/* akhir hari, sebelum tagihan bulanan dihitung. Mengembalikan pajak hari ini. */
function musimHari(D,omzet){const m=S.musim;if(!S.end||!m)return 0;const a=pajak(m.om);m.om+=omzet;const p=pajak(m.om)-a;m.g+=D.cups+D.scups+(D.bcups||0);if(D.buka)m.k++;return p}
function kartuMusim(){const m=S.musim;if(!S.end)return'';if(!m)return'<div class="card"><h3>Mode Endless</h3><p class="sm">Musim pertama dimulai besok pagi.</p></div>';
 return `<div class="card"><div class="row"><h3>Musim ${m.n}: ${MUSIM[m.j].n}</h3><span class="sm" style="flex:none">${m.b-S.day} hari lagi</span></div><p class="sm">${MUSIM[m.j].x} Tiap target memberi satu bintang.</p>${targetMusim(m).map(t=>`<div style="margin-top:8px"><div class="row"><span>${t[0]}</span><b class="${t[1]>=t[2]?'good':''}" style="flex:none">${t[3]}</b></div><div class="meter"><i style="width:${clamp(t[1]/Math.max(1,t[2])*100,0,100)}%"></i></div></div>`).join('')}${m.r?`<p class="sm" style="margin-top:10px">${MUSIM[m.r.j].n} lalu: ${m.r.s} dari 3 bintang.</p>`:''}</div>`}
function kartuProyek(){const m=S.musim;if(!S.end||!m)return'';
 return `<div class="card"><div class="row"><h3>Proyek warisan</h3><b style="flex:none">${m.bt} bintang</b></div><p class="sm">Gelar sekarang: ${gelar()}, dengan ${m.tot} bintang sepanjang masa.</p>${Object.entries(PROYEK).map(([id,P])=>{const n=S.proyek[id]||0;return `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><b>${P.n}</b><p class="sm">${P.x} ${n&&!P.u?'':`${short(biayaProyek(id))} dan ${P.b} bintang.`}${P.u&&n?` Penerima: ${n}.`:''}</p></div>${n&&!P.u?'<b class="good" style="flex:none">Berdiri</b>':`<button data-a="pry" data-k="${id}" class="${bisaProyek(id)?'pri':''}" style="flex:none" ${bisaProyek(id)?'':'disabled'}>${P.u?'Beri':'Bangun'}</button>`}</div>`}).join('')}</div>`}
