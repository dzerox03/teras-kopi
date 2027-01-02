/* Staf: kapasitas, keahlian khusus, dan staf tambahan. Data dasar staf ada di js/data/chapters.js dan js/systems/chapter4.js.
   S.staff[k].sp = keahlian khusus (kunci SPESIAL), S.staff[k].sd = hari terakhir keahliannya dipilih. */
const SPESIAL={
 cepat:{n:'Cepat',d:'Gelas per hari +20%, mutu turun sedikit',cap:1.2,skill:-8},
 teliti:{n:'Teliti',d:'Mutu naik, gelas per hari −10%',cap:.9,skill:14},
 ramah:{n:'Ramah',d:'Tip 4% dari penjualannya, dan pelanggan 8% lebih sabar saat ia bertugas',cap:1,skill:0,tip:.04}};
const SPES={skill:60,biaya:500000,jeda:14};
STAFF.bayu={n:'Bayu',role:'Barista paruh waktu',skill:45,wage:2200000,cap:20,ch:3,paruh:1};LOOK.bayu={s:'#a86f48',h:'#231712',st:'short',c:'#8a4632'};
const cap0=k=>S.ch>3?STAFF[k].paruh?28:46:STAFF[k].cap,spesial=k=>SPESIAL[S.staff[k].sp];
/* gelas per hari: tergantung stamina, skill (60 = normal), dan keahlian khusus */
const staffCap=k=>{const x=S.staff[k];return Math.round(cap0(k)*(.6+.4*x.stam/100)*(1+(x.skill-60)/100*.4)*(spesial(k)?.cap||1)*alurF())};
const skillKerja=k=>clamp(S.staff[k].skill+(spesial(k)?.skill||0),0,100),tipStaf=k=>spesial(k)?.tip||0;
const sabarF=()=>1+.08*Object.keys(S.staff).filter(k=>S.staff[k].on&&S.staff[k].sp=='ramah').length;
const bisaSpesial=(k,sp)=>{const x=S.staff[k];return S.phase=='prep'&&!!x&&!!SPESIAL[sp]&&x.sp!=sp&&x.skill>=SPES.skill&&S.cash>=SPES.biaya&&!(x.sd&&S.day-x.sd<SPES.jeda)};
function pilihSpesial(k,sp){if(!bisaSpesial(k,sp))return false;S.cash-=SPES.biaya;S.mon.oth+=SPES.biaya;S.staff[k].sp=sp;S.staff[k].sd=S.day;return true}
/* gelas yang sanggup dibuat kedai utama dalam sehari */
const kapasitas=()=>tangan()+Object.keys(S.staff).filter(k=>S.staff[k].on).reduce((a,k)=>a+staffCap(k),0);
