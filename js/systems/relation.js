/* Relasi pelanggan tetap: saling akrab, mengajak, membawa teman, memberi masukan, berhenti datang, dan diundang kembali. Dimuat sebelum skrip utama.
   S.kenal['a+b'] = berapa hari keduanya datang bersama. S.tetap[k].b = hari ia berhenti datang, S.tetap[k].u = hari ia memenuhi undangan. */
const AKUR={hari:3,ajak:.3,teman:.25,batas:10,kunjungan:3,kembali:20,jeda:2,undang:.1,lagi:25};
const pasang2=([a,b])=>a+'+'+b,akur=p=>(S.kenal[pasang2(p)]||0)>=AKUR.hari,temannya=k=>RELASI.filter(p=>p.slice(0,2).includes(k)&&akur(p)).map(p=>p[0]==k?p[1]:p[0]);
/* tiap pagi: hitung pasangan yang kemarin sama-sama dilayani. Mengembalikan kabar kalau ada yang baru akrab */
function relasiPagi(){const t=[];for(const p of RELASI){const[a,b]=p.map(k=>S.tetap[k]);if(!a||!b||a.d!=S.day-1||b.d!=S.day-1)continue;const k=pasang2(p),n=(S.kenal[k]||0)+1;if(n>AKUR.hari)continue;S.kenal[k]=n;if(n==AKUR.hari)t.push(p[2])}return t.join(' ')}
/* yang datang bisa mengajak temannya yang akrab */
function ajakTeman(datang,bisa){for(const k of datang)for(const t of temannya(k))if(!datang.includes(t)&&bisa.includes(t)&&Math.random()<AKUR.ajak)return[t,'Diajak '+TETAP[k].n];return null}
/* pelanggan Setia kadang membawa teman: dua gelas tambahan di pesanannya */
function bawaTeman(o){if(loyal(o.id)>=75&&Math.random()<AKUR.teman){o.q+=2;o.tm=1}return o}
/* ---- berhenti dan kembali. Berhenti hanya sesudah kunjungan yang mengecewakan, tidak pernah karena hari dilewati ---- */
const berhenti=k=>!!S.tetap[k]?.b;
function cekBerhenti(k){const x=S.tetap[k];if(!x||x.b||x.l>=AKUR.batas||x.n<AKUR.kunjungan)return false;x.b=S.day;delete x.u;for(const t of temannya(k))ubahLoyal(t,-4,[TETAP[k].n+' berhenti datang'],false);return true}
/* setelah cukup lama, ia mencoba sekali lagi tanpa diundang */
function cobaLagi(k){const x=S.tetap[k];if(!x?.b||S.day-x.b<AKUR.kembali)return;delete x.b;x.l=Math.max(x.l,AKUR.lagi);x.u=S.day}
const biayaUndang=()=>uang(AKUR.undang),bisaUndang=k=>S.phase=='prep'&&berhenti(k)&&S.day-S.tetap[k].b>=AKUR.jeda&&S.cash>=biayaUndang();
function undang(k){if(!bisaUndang(k))return false;const c=biayaUndang(),x=S.tetap[k];S.cash-=c;S.mon.oth+=c;delete x.b;x.l=Math.max(x.l,AKUR.lagi);x.u=S.day+1;return true}
const masukan=k=>{const n={};for(const v of S.tetap[k]?.r||[])for(const a of v.a)if(MASUKAN[a])n[a]=(n[a]||0)+1;const a=Object.keys(n).sort((x,y)=>n[y]-n[x])[0];return n[a]>1?MASUKAN[a]:''};
