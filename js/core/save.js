/* Teras Kopi: menyimpan di perangkat dan akun, cadangan, serta pilihan saat dua perangkat berbeda. */
/* ================= SIMPAN (perangkat + akun) ================= */
let db0=null,cloud0='',cloud=null,cloudOk=false,busy=false,again=false,idAkun='',dasar=null,konf=null,akunVersi=false,isiLama='',coba=0,isiKey=null,tunggu=0;
/* ---- cadangan: simpanan yang tidak terbaca atau akan diganti disalin dulu, tidak pernah langsung ditimpa ---- */
let rusak=null,gagal=false;
const ambil=k=>{try{return localStorage.getItem(k)}catch(e){return null}},taruh=(k,x)=>{try{localStorage.setItem(k,x);return true}catch(e){return false}};
function baca(raw){let o;try{o=JSON.parse(raw)}catch(e){return{e:'rusak'}}if(o?.v>VERSI)return{e:'versi'};try{const s=migrate(o);return s?{s}:{e:'rusak'}}catch(e){return{e:'rusak'}}}
/* ---- beberapa tab di peramban yang sama: hanya satu tab yang memegang simpanan dan boleh menulis.
   isiKey = isi simpanan yang terakhir dikenal tab ini. Tab yang dibuka atau disentuh lagi mengambil alih lewat aktifkan(),
   dan kalau isinya sudah diubah tab lain, yang terbaru dimuat dulu. ---- */
const PEGANG=KEY+'-tab-aktif',HAL=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const pegang=()=>{if(ambil(PEGANG)!==HAL&&!taruh(PEGANG,HAL))try{localStorage.removeItem(PEGANG)}catch(e){}};
const berubah=()=>{const r=ambil(KEY);return r!=null&&r!==isiKey},basi=()=>{const p=ambil(PEGANG);return p!=null&&p!==HAL||berubah()};
function aktifkan(){const b=berubah();pegang();if(!b)return false;
 if(S&&started&&isi()!==isiLama)taruh(KEY+'-tab',JSON.stringify(S));
 const raw=isiKey=ambil(KEY),x=baca(raw);try{const d=JSON.parse(ambil(KEY+'-sinkron'));if(d?.id===idAkun)dasar=d}catch(e){}
 quiet();closeM();B=A=GS=RG=null;rusak=null;gagal=false;
 if(!x.s||x.s.fix)rusak={raw,e:x.e||'rusak'};
 if(!x.s){S=null;started=false;$('title').style.display='';titleCard();return true}
 if(rusak){sisihkan();rusak=null}
 S=x.s;isiLama=isi();if(started){tab='bar';render();resume();toast('Kemajuan dari tab lain dimuat')}else titleCard();return true}
const SLOT=[[KEY+'-ganti','Sebelum kedai diganti'],[KEY+'-cadangan','Saat game terakhir dibuka'],...[1,2,3].map(i=>[KEY+'-rusak'+i,'Simpanan yang sempat tidak terbaca']),[KEY+'-tab','Dari tab lain yang tertinggal'],[KEY+'-akun','Dari akunmu, sebelum diganti'],[KEY+'-lama','Sebelum pembaruan game'],[KEY+'-v1','Dari versi game pertama']];
const cadangan=()=>SLOT.map(([k,n])=>{const raw=ambil(k),s=raw&&raw!==ambil(KEY)?baca(raw).s:null;return s&&!s.fix?{k,n,raw,s}:null}).filter(Boolean);
const ringkas=s=>`${esc(s.name)}, Babak ${+s.ch}, hari ${+s.day}, kas ${rp(+s.cash)}`;
/* amankan simpanan yang tidak terbaca; false berarti belum aman, jadi jangan ditimpa */
function sisihkan(){if(!rusak)return true;const l=SLOT.map(x=>x[0]).filter(k=>k.startsWith(KEY+'-rusak')),k=l.find(k=>ambil(k)===rusak.raw)||l.find(k=>ambil(k)==null);if(!k||!taruh(k,rusak.raw))return false;rusak=null;return true}
const amankan=()=>S?taruh(KEY+'-ganti',JSON.stringify(S)):sisihkan();
function gantiKedai(f){if(aktifkan())return;const g=()=>{B=A=GS=null;tab='bar';f()};if(amankan())g();else ask('Cadangan gagal dibuat','Penyimpanan peramban penuh atau diblokir. Kalau diteruskan, kedai yang sekarang tidak bisa dipulihkan.',[['Batal',()=>{if(!started)titleCard();if(konf)selesaikan()}],['Tetap teruskan',()=>{rusak=null;g()}]])}
function pulihkan(c){gantiKedai(()=>{S=baca(c.raw).s;save(1);if(started){render();resume()}else start()})}
function tulis(){const x=JSON.stringify(S),ok=taruh(KEY,x);if(ok){gagal=false;isiKey=x}return ok}
/* jam simpan hanya maju kalau isinya berubah, jadi membuka game saja tidak dihitung sebagai kemajuan */
const isi=()=>JSON.stringify({...S,at:0});
function save(up){if(!S||basi())return;const i=isi();if(i!==isiLama||!S.at){isiLama=i;S.at=Math.max(Date.now(),(S.at||0)+1)}if(!tulis()&&(up||!gagal)){gagal=true;toast('Kemajuan gagal tersimpan di perangkat ini')}if(up)push()}
/* ---- simpanan akun: tiap kiriman diberi cap w. dasar = cap terakhir yang dikenal perangkat ini.
   Kalau cap di akun bukan yang dikenal, perangkat lain sudah menyimpan, jadi jangan ditimpa sebelum pemain memilih. ---- */
const batas=p=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('lama')),15000))]);
/* kunci sementara supaya dua perangkat tidak menulis ke akun pada saat yang sama. Lepas sendiri setelah 20 detik */
async function kunci(){const k=db0?.doc(cloud0+'-kunci');if(!k?.acquire)return true;try{return(await batas(k.acquire({holder:HAL,ttlMs:20000}))).acquired!==false}catch(e){return true}}
function ingat(w,at,calon){dasar={id:idAkun,w,at,calon};taruh(KEY+'-sinkron',JSON.stringify(dasar))}
async function kirim(){const at=S.at,save=JSON.stringify(S),w=Date.now().toString(36)+Math.random().toString(36).slice(2,8);ingat(dasar?.w??null,dasar?.at??0,w);await batas(cloud.set({save,at,w}));ingat(w,at);cloudOk=true}
async function push(){if(!cloud||konf||S&&basi())return;if(busy){again=true;return}busy=true;
 try{if(S&&S.at!==dasar?.at&&!await kunci()){busy=again=false;cloudOk=false;clearTimeout(tunggu);tunggu=setTimeout(push,5000);return}
  const s=await batas(cloud.get());
  if(s.metadata?.fromCache){if(coba++<5)setTimeout(push,4000)}
  else{coba=0;const d=s.exists?s.data():null,w=d&&(d.w||'at'+d.at);if(d&&dasar?.calon===w)ingat(w,d.at);
   if(!d){if(S)await kirim()}else if(S&&dasar?.w===w){if(S.at!==dasar.at)await kirim();else cloudOk=true}else await beda(d,w)}}
 catch(e){cloudOk=false}busy=false;if(again){again=false;push()}}
/* isi akun bukan yang terakhir dikenal perangkat ini */
async function beda(d,w){const raw=typeof d.save=='string'?d.save:'',x=baca(raw);akunVersi=x.e=='versi';if(akunVersi){cloudOk=false;return}
 if(!x.s){if(S){await batas(db0.doc(cloud0+'-rusak').set({save:raw,at:d.at||0}));await kirim()}return}
 const v=JSON.parse(raw).v,c=x.s,h=c.hist[c.hist.length-1];if(v<VERSI)try{await batas(db0.doc(cloud0+'-v'+v).set({save:raw,at:d.at||0}))}catch(e){}
 if(S&&S.at===c.at&&S.day===c.day){ingat(w,S.at);cloudOk=true;return}
 /* isi akun adalah hari yang sudah dilalui kedai ini juga, jadi aman diteruskan */
 if(S&&S.at>=c.at&&S.day>=c.day&&(h?S.hist.some(y=>y.d===h.d&&y.n===h.n):c.day<2&&c.name===S.name)){taruh(KEY+'-akun',raw);await kirim();return}
 konf={raw,w,s:c};selesaikan()}
function selesaikan(){const k=konf;if(!k)return;if(S&&basi()){setTimeout(selesaikan,1500);return}if(started&&(modalOn()||B||A||GS||document.hidden)){setTimeout(selesaikan,1500);return}
 const pakai=()=>{S=baca(k.raw).s;if(S.fix)taruh(KEY+'-akun',k.raw);konf=null;B=A=GS=null;isiLama=isi();ingat(k.w,S.at);cloudOk=true;tulis();if(started){tab='bar';render();resume()}else titleCard()};
 if(!S){if(sisihkan())pakai();else konf=null;return}
 if(started)save();if(dasar&&S.at===dasar.at){amankan();pakai();if(started)toast('Kemajuan dari perangkat lain dimuat');return}
 const sini=async()=>{let ok=taruh(KEY+'-akun',k.raw);if(!ok)try{await batas(db0.doc(cloud0+'-ganti').set({save:k.raw,at:k.s.at||0}));ok=true}catch(e){}
  if(!ok){toast('Cadangan gagal dibuat, simpanan akun belum diganti');setTimeout(selesaikan,60000);return}konf=null;ingat(k.w,0);push()};
 const l=[[`Dari akunmu<br><span class="sm" style="color:inherit">${ringkas(k.s)}</span>`,()=>gantiKedai(pakai)],[`Di perangkat ini<br><span class="sm" style="color:inherit">${ringkas(S)}</span>`,sini]];
 ask('Ada dua kemajuan','Kedaimu juga dimainkan di perangkat lain. Pilih yang ingin dilanjutkan. Yang satunya disimpan sebagai cadangan.',S.day>k.s.day?l.reverse():l)}
function load(){pegang();const raw=isiKey=ambil(KEY);if(!raw)return null;const r=baca(raw);if(!r.s){rusak={raw,e:r.e};return null}
 if(JSON.parse(raw).v<VERSI){const l=ambil(KEY+'-lama');if(l&&l!==raw&&!ambil(KEY+'-v1'))taruh(KEY+'-v1',l);taruh(KEY+'-lama',raw)}
 if(!r.s.fix)taruh(KEY+'-cadangan',raw);else{rusak={raw,e:'rusak'};sisihkan();rusak=null}return r.s}
async function initCloud(){try{const [db,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;cloud0='data/users/'+id+'/save';db0=db;idAkun=id;cloud=db.doc(cloud0)}catch(e){return}
 try{const x=JSON.parse(ambil(KEY+'-sinkron'));if(x?.id===idAkun)dasar=x}catch(e){}push()}
