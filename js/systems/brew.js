/* Teras Kopi: umur biji, kecocokan rasa, dan awal seduhan. */
/* ================= SEDUH ================= */
const age=b=>Math.max(0,Math.round(S.day-S.beans[b].r)),stale=b=>{const a=age(b),h=(S.ch>3&&PF[S.beans[b].pf]?.pk[1]||21)+awetBiji();return a<=h?0:a<=h+14?(a-h)*.4:Math.min(20,5.6+(a-h-14)*1.2)};
const tasteP=(b,t)=>t?Math.min(25,Math.max(0,prof(b).reduce((a,x,i)=>a+Math.abs(x-TASTE[t].p[i]),0)-3)*1.7):0;
const base=(m,b)=>S.last[m+b]||(S.sop[m]?.b==b?S.sop[m]:null)||(MENU[m].esp?{g:5,t:90,dose:MENU[m].dose}:MENU[m].tub?{g:5,t:90,dose:12}:{g:4,t:90,x:m=='iced'?30:16});
const has=(m,b)=>B?.o.free||can(m,b)>0;
function startBrew(o,set){const b=set?.b||(o.free||can(o.m,defBean(o.m))>0?defBean(o.m):beansOpen().find(b=>can(o.m,b)>0));if(!b)return;const s=set?.g?set:S.sop[o.m]?.b==b?S.sop[o.m]:base(o.m,b);B={o,m:o.m,b,g:s.g,t:s.t,x:s.x??(o.m=='iced'?30:16),dose:s.dose||MENU[o.m].dose,i:-1,r:{}};bunyi('kertas',.5);render()}
function setBean(b){B.b=b;const s=base(B.m,b);B.g=s.g;B.t=s.t;if(s.x!=null)B.x=s.x;B.dose=s.dose||MENU[B.m].dose;render()}
const pullT=()=>26.5*Math.exp((BEANS[B.b].e[0]-B.g)*.2+(B.dose-MENU[B.m].dose)*.06);
