/* Teras Kopi: menyambungkan sentuhan, papan ketik, dan peramban ke permainan, lalu memulainya. */
if(window.kurang)throw Error('Ada berkas yang gagal dimuat');
$('app').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!S)return;const d=b.dataset;if(d.sub)sub=d.sub;if(d.tab){if(A)return toast('Selesaikan seduhan dulu');tab=d.tab;$('main').scrollTop=0;render()}else if(d.sub){const x=document.querySelector('.tabs')?.scrollLeft||0;render();const t=document.querySelector('.tabs');if(t)t.scrollLeft=x}else if(d.a){const y=$('main').scrollTop;ACT[d.a](d);$('main').scrollTop=['buy','pr','off','auto','bean','hire','shift','train','treat','gear','svc','shop','man','bauto','bl','pf','budi','pat','abr','send','obr','lic','cbr','sbr','pry','lapl','kel','mgp','mgl','kbj','gaya','gayab','pajang','rst','ruji','rpakai','skl','sku','sp','lot','lotp','pv','qc','alr','alj','rkb','rkh','kna','acara','tani','warga'].includes(d.a)?y:0}});
$('app').addEventListener('click',e=>{const p=e.target.closest?.('[data-pin]');if(p&&S)$('dis-'+p.dataset.pin)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
$('app').addEventListener('input',e=>{if(e.target.id=='skn'){skipN=+e.target.value;$('sko').textContent=skipN+' hari';document.querySelector('[data-a=skip]').textContent='Lewati '+skipN+' hari';return}const f=e.target.dataset.f;if(f&&B){B[f]=+e.target.value;$('o_'+f).textContent=FM[f](B[f])}});
$('main').addEventListener('pointerdown',e=>{if(e.target.id=='act'){e.preventDefault();try{e.target.setPointerCapture(e.pointerId)}catch(x){}press()}});
for(const x of['pointerup','pointercancel'])addEventListener(x,release);
$('main').addEventListener('contextmenu',e=>{if(e.target.id=='act')e.preventDefault()});
addEventListener('keydown',e=>{if(e.code=='Space'&&A&&!modalOn()){e.preventDefault();if(!e.repeat)press()}});addEventListener('keyup',e=>{if(e.code=='Space'&&A){e.preventDefault();release()}});
addEventListener('blur',()=>{release()});document.addEventListener('visibilitychange',()=>{if(document.hidden){quiet();if(started)save(1)}else{aktifkan();push()}});
/* tab ini dipakai lagi: ambil alih simpanan, dan muat yang terbaru kalau tab lain sudah melanjutkannya */
addEventListener('pageshow',e=>{if(e.persisted)aktifkan()});addEventListener('focus',()=>aktifkan());for(const x of['pointerdown','keydown','click'])document.addEventListener(x,e=>{if(aktifkan()){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&b.id!='act'&&!b.disabled)bunyi(b.dataset.tab||b.dataset.sub?'pilih':'tuk',.55)},true);
addEventListener('pointerdown',()=>{if(started)au()},true);
/* tombol kembali perangkat, Esc, dan ketukan di luar jendela */
try{posisi=history.state?.teras||0}catch(e){}
addEventListener('popstate',e=>mundur(e.state?.teras||0));document.addEventListener('click',()=>setTimeout(jagaKembali));
addEventListener('keydown',e=>{if(e.key!='Escape'||!started&&!modalOn())return;if(modalOn()?tutupM:B&&!A&&!B.o.free){e.preventDefault();kembali()}});
$('modal').addEventListener('click',e=>{if(e.target.id=='modal'&&tutupM)tutupM()});
/* galat yang tidak terduga: beri tahu sekali per menit, jangan diam-diam macet */
let galatT=-1e9;const galat=()=>{if(!started||performance.now()-galatT<6e4)return;galatT=performance.now();toast('Ada gangguan. Kalau layar macet, muat ulang halaman')};
addEventListener('error',e=>{if(e.error)galat()});addEventListener('unhandledrejection',galat);
S=load();if(S)isiLama=isi();titleCard();sndI();requestAnimationFrame(loop);initCloud();
{const h=window.claude?.hot;h?.snapshot?.(()=>({p:started}));h?.ready?.(d=>{if(d?.p&&S&&!started)start()})}
