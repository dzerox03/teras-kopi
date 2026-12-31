/* Kustomisasi: penampilan pemain, warna kedai, dan pajangan. Hanya tampilan, tidak pernah mengubah angka permainan. Dimuat sebelum skrip utama.
   S.gaya = {rambut, warna, kulit, baju, kaca (0/1), bar (warna kedai, '' = bawaan babak), lambang, punya: {pajangan: 1 dipasang, 0 disimpan}}. */
const GAYA={
 rambut:{n:'Rambut',l:{short:'Pendek',curly:'Ikal',long:'Panjang',bun:'Sanggul',cap:'Topi',hijab:'Kerudung'}},
 warna:{n:'Warna rambut, topi, atau kerudung',w:{hitam:['Hitam','#2a1a12'],cokelat:['Cokelat','#6b4326'],pirang:['Pirang tua','#a9783a'],abu:['Abu-abu','#7b7770'],merah:['Merah bata','#a8492f'],hijau:['Hijau sage','#7d9471'],biru:['Biru tua','#35516a'],krem:['Krem','#d8c19a']}},
 kulit:{n:'Warna kulit',w:{terang:['Terang','#ecc39c'],kuning:['Kuning langsat','#d9a67c'],sawo:['Sawo matang','#c98d62'],cokelat:['Cokelat','#a86f48'],gelap:['Gelap','#7d4d30']}},
 baju:{n:'Warna baju',w:{hijau:['Hijau','#6f8a63'],bata:['Merah bata','#b0513d'],biru:['Biru','#54778a'],kuning:['Kuning','#cf9a3c'],ungu:['Ungu','#7a5a80'],krem:['Krem','#cdb28a'],gelap:['Abu gelap','#4a4a4a']}},
 kaca:{n:'Kacamata',l:{0:'Tanpa',1:'Pakai'}},
 bar:{n:'Warna bar',w:{'':['Bawaan',''],hijau:['Hijau','#4d6845'],bata:['Merah bata','#96402c'],biru:['Biru','#35516a'],kuning:['Kuning','#a9741f'],ungu:['Ungu','#5f4566'],gelap:['Cokelat tua','#35211a']}},
 lambang:{n:'Lambang di bar',l:{'':'Tanpa',biji:'Biji kopi',hati:'Hati',bintang:'Bintang',daun:'Daun'}}};
const GAYA_DIRI=['rambut','warna','kulit','baju','kaca'],GAYA_KEDAI=['bar','lambang'];
const gayaAwal=()=>({rambut:'short',warna:'hitam',kulit:'sawo',baju:'hijau',kaca:0,bar:'',lambang:'',punya:{}});
/* c = harga, y = syarat pencapaian (gratis) */
const PAJANG={
 tanaman:{n:'Tanaman meja',c:150000},
 lampu:{n:'Lampu meja',c:300000},
 lampion:{n:'Lampu gantung kecil',c:500000},
 kucing:{n:'Boneka kucing',y:'setia'},
 foto:{n:'Foto pelanggan',y:'keluarga'},
 piala:{n:'Piala kecil',y:'seratus'}};
const gayaSah=(k,v)=>!!GAYA[k]&&typeof v!='object'&&Object.prototype.hasOwnProperty.call(GAYA[k].l||GAYA[k].w,String(v));
const gy=()=>typeof S!='undefined'&&S?.gaya||gayaAwal();
function pakaiGaya(k,v){if(!gayaSah(k,v))return false;S.gaya[k]=k=='kaca'?+v:v;return true}
const pajangBisa=id=>{const P=PAJANG[id];return!!P&&!(id in S.gaya.punya)&&(P.y?!!S.achievements[P.y]:S.cash>=P.c)};
/* mengambil pajangan baru, atau memasang dan menyimpan yang sudah dimiliki */
function pajang(id){if(!PAJANG[id])return false;const p=S.gaya.punya;if(id in p){p[id]=p[id]?0:1;return true}if(!pajangBisa(id))return false;const c=PAJANG[id].c||0;S.cash-=c;S.mon.oth+=c;p[id]=1;return true}
Object.defineProperty(LOOK,'pemain',{enumerable:true,get(){const g=gy();return{o:'kerah',ap:1,s:GAYA.kulit.w[g.kulit][1],h:GAYA.warna.w[g.warna][1],st:g.rambut,c:GAYA.baju.w[g.baju][1],g:g.kaca}}});
const warnaBar=d=>GAYA.bar.w[gy().bar]?.[1]||d;
const lambangBar=()=>{const l={biji:'<ellipse rx="8" ry="11" transform="rotate(28)"/><path d="M4-9Q-5 0-4 9" stroke="#35211a" stroke-opacity=".5" stroke-width="2" fill="none"/>',hati:'<path d="M0 11C-20-3-13-17 0-7C13-17 20-3 0 11Z"/>',bintang:'<path d="M0-12L3.5-4 12-3 5.5 3 7.5 11 0 6.5-7.5 11-5.5 3-12-3-3.5-4Z"/>',daun:'<path d="M-10 9C-13-8 0-13 12-11C13 4 4 13-10 9Z"/><path d="M-10 9L6-6" stroke="#35211a" stroke-opacity=".4" stroke-width="2"/>'}[gy().lambang];return l?`<g transform="translate(200 230)scale(.62)" fill="#f3e0b8">${l}</g>`:''};
/* pajangan di atas bar; tinggi bar 206 */
const GAMBAR_PAJANG={
 tanaman:()=>tanaman(128,206,.5),
 foto:()=>'<g transform="translate(158 206)"><path d="M6 0L12-6" stroke="#5d3a28" stroke-width="3"/><rect x="-13" y="-28" width="26" height="27" rx="2" fill="#7d4d2e"/><rect x="-10" y="-25" width="20" height="21" fill="#f5e3b8"/><circle cx="-4" cy="-15" r="4" fill="#c98d62"/><circle cx="5" cy="-15" r="4" fill="#a86f48"/><path d="M-10-4q6-9 11 0ZM0-4q5-9 10 0Z" fill="#54778a"/></g>',
 kucing:()=>kucing(200,206,.75),
 piala:()=>'<g transform="translate(238 206)" fill="#d9a441"><path d="M-9-28H9Q9-13 0-12Q-9-13-9-28Z"/><path d="M-9-25q-7 0-5 6q2 4 7 3M9-25q7 0 5 6q-2 4-7 3" fill="none" stroke="#d9a441" stroke-width="2.4"/><rect x="-2" y="-13" width="4" height="7"/><rect x="-8" y="-6" width="16" height="6" rx="1" fill="#5d3a28"/></g>',
 lampu:()=>'<g transform="translate(272 206)"><circle cy="-24" r="22" fill="#f7cf7d" opacity=".25"/><rect x="-2" y="-20" width="4" height="18" fill="#7d4d2e"/><rect x="-8" y="-3" width="16" height="3" rx="1.5" fill="#7d4d2e"/><path d="M-7-36H7L13-18H-13Z" fill="#f3cf8d"/></g>',
 lampion:()=>`<path d="M0 6Q50 26 100 10T200 10T300 10T400 6" fill="none" stroke="#35211a" stroke-width="1.6"/>${[24,62,100,142,182,222,262,302,342,380].map((x,i)=>`<circle class="kelip" style="animation-delay:-${i*.5}s" cx="${x}" cy="${[17,20,12,17,14,15,18,13,18,11][i]}" r="4.5" fill="${['#f7cf7d','#e98f6a','#a9c98f'][i%3]}"/>`).join('')}`};
const pajanganBar=()=>Object.keys(GAMBAR_PAJANG).filter(k=>gy().punya[k]).map(k=>GAMBAR_PAJANG[k]()).join('');
