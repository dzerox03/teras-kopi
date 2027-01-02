/* Teras Kopi: reputasi, permintaan, harga, tagihan, belanja, dan target babak. */
/* ---- reputasi, efek sementara, permintaan ---- */
const avgRev=()=>S.rev.slice(-30).reduce((a,r)=>a+r.s,0)/Math.max(1,S.rev.slice(-30).length),rating=()=>clamp(avgRev()+S.rb,1,S.flag.hendra_equity_30?4.2:5),rep=d=>{S.rb=clamp(S.rb+d,-1.5,1)};
const fx=(k,f,days,delay=0)=>S.fx.push({k,f,a:S.day+delay,b:S.day+delay+days-1});
const live=k=>S.fx.filter(x=>x.k==k&&x.a<=S.day&&x.b>=S.day),on=k=>live(k).length>0,mul=k=>live(k).reduce((a,x)=>a*x.f,1),add=k=>live(k).reduce((a,x)=>a+x.f,0);
const kg=b=>BEANS[b].kg*(b=='gayo'&&on('gayo')?.8:b=='robusta'&&on('robup')?1.35:1)*disc(b)*taniF(b)+(b=='blend'&&on('robup')&&!on('blend50')?30667:0);
const prof=b=>b=='blend'&&on('blend50')?[7.4,4,5.6,6]:S.ch>3&&S.beans[b].p||BEANS[b].p;
const milkN=()=>S.milk.reduce((a,l)=>a+l.n,0),menus=()=>Object.keys(MENU).filter(m=>MENU[m].ch<=S.ch&&(!MENU[m].flag||S.flag[MENU[m].flag])),beansOpen=()=>Object.keys(BEANS).filter(b=>BEANS[b].ch<=S.ch);
const locked=m=>MENU[m].esp&&on('noesp'),hpp=(m,b,dose=MENU[m].dose)=>dose*cst(b)/1000+(MENU[m].milk?COST.milk*milkK()*bahanF():0)+((MENU[m].syr?COST.syr:0)+COST.pack)*bahanF()+MENU[m].ice+racikM(m);
const priceNow=(m,cabang)=>{let p=S.price[m]-(MENU[m].hot&&on('hotdisc')?2000:0)+(MENU[m].milk&&on('milkup')?2000:0);if(!cabang)p=potongan(p);return m=='aren'&&on('b1g1')?Math.round(p/2):p};
const defBean=m=>S.sop[m]?.b||MENU[m].bean;
function can(m,b,dose=MENU[m].dose){let n=Math.min(Math.floor(S.beans[b].g/dose),S.pack);if(MENU[m].milk)n=Math.min(n,milkN());if(MENU[m].syr)n=Math.min(n,S.syr);return Math.max(0,n)}
const canAny=m=>!locked(m)&&beansOpen().some(b=>can(m,b)>0);
const addRev=(s,t)=>{S.rev.push({s,t});if(S.rev.length>40)S.rev.shift()};
const priceF=m=>clamp(1-1.1*(S.price[m]/MENU[m].price-1),.03,1.25);
const menuMul=m=>{const M=MENU[m];return priceF(m)*trenF(m)*risetF(m)*(M.hot?mul('hot'):1)*(M.cold?mul('cold'):1)*(M.milk?mul('milk'):1)*(M.spec?mul('spec'):1)*(m=='aren'?mul('aren'):1)*mul('m_'+m)};
/* gelas per hari untuk tiap menu. Menu yang tidak tersedia: separuh peminatnya pindah ke menu lain. */
function demand(ok=()=>true){const mix={...CH[S.ch].mix,...MIXB},ms=menus().filter(m=>!MENU[m].bonus||!S.off[m]&&!locked(m)&&ok(m)),total=(CH[S.ch].cups+(S.ch>1?S.xo+(S.gear.kursi?4:0):0))*(1-(mix.pastry||0))*clamp((rating()/4.3)**2,.5,1.12)*mul('all')*loyalF()*pasarF()*promoF()*kabarF()*pedF()*(S.loan?.95:1)*(1+.04*ms.filter(m=>MENU[m].bonus).length);
 const sum=ms.reduce((a,m)=>a+mix[m],0),sell=ms.filter(m=>!S.off[m]&&!locked(m)&&ok(m)),has=sell.reduce((a,m)=>a+mix[m],0),k=has?1+(on('noesp')?1:.5)*(sum-has)/has:0,d={};for(const m of sell)d[m]=total*mix[m]/sum*k*menuMul(m)*cicipF(m);return d}
const total=d=>Object.values(d).reduce((a,b)=>a+b,0);
const wages=()=>Object.values(S.staff).reduce((a,x)=>a+x.wage,0)+wage45(),monthly=()=>fixAll()+wages();
const bills=()=>tetapUtama().concat(Object.keys(S.staff).map(k=>{const x=S.staff[k],d=clamp(S.day-(x.hd||1)+1,1,30);return['Gaji '+STAFF[k].n+(d<30?` (${d} hari)`:''),Math.round(x.wage*d/30)]}),S.debt.filter(d=>d.left>0).map(d=>[d.n,Math.min(d.pay,d.left),d]),bills45());
const billIn=()=>29-((S.cd-1)%30);
const Fm=()=>S.ch<2||S.health>=60?1:clamp(.7+.3*S.health/60,.7,1);
function hire(id){const x=STAFF[id];S.staff[id]={skill:x.skill,wage:x.wage,moral:80,stam:100,on:true,hd:S.day}}
function take(m,b,dose,n){S.beans[b].g-=dose*n;S.pack-=n;if(MENU[m].syr)S.syr-=n;if(MENU[m].milk){let k=n;while(k>0&&S.milk.length){const l=S.milk[0],u=Math.min(k,l.n);l.n-=u;k-=u;if(!l.n)S.milk.shift()}}S.cash-=MENU[m].ice*n}
function goals(){if(S.ch>3)return goals45();const C=CH[S.ch],k=menus().filter(m=>S.sop[m]).length,g=[[`Kas ${short(C.goal)}`,S.cash/C.goal,short(S.cash)],[`Rating minimal ${C.rate.toLocaleString('id-ID',{minimumFractionDigits:1})}`,rating()/C.rate,rating().toFixed(1).replace('.',',')]];if(C.sop)g.push([`${C.sop} resep jadi SOP`,k/C.sop,k+'']);return g}
const ready=()=>!(S.ch>4&&S.end)&&!S.loan&&goals().every(g=>g[1]>=1);
function advance(){if(!ready()||S.phase!='prep'||S.sc||B)return;S.rdy=S.ch;S.ch>4?closeSeason():playScene(TRANS[S.ch])}
function stockIn(b,n,age=4){if(S.ch>3)return mixIn(b,n,S.day-age,'beli',0,kg(b),BEANS[b].p);const x=S.beans[b],r=S.day-age;x.r=x.g>0?(x.r*x.g+r*n)/(x.g+n):r;x.g+=n}
const unit=k=>BEANS[k]?kg(k)/1000:k=='milk'?COST.milk*milkK()*bahanF():COST[k]*bahanF();
function buy(k,n){const c=unit(k)*n;if(S.cash<c)return false;S.cash-=c;S.D.buy+=c;if(BEANS[k])stockIn(k,n);else if(k=='milk')S.milk.push({n,d:S.day});else S[k]+=n;return true}
/* daftar belanja untuk perkiraan hari ini, dilebihkan sedikit */
function shopList(ok){const d=demand(ok),g={},l=[];let milk=0,syr=0,pack=0;for(const m in d){const n=d[m]*1.12+1,b=defBean(m);g[b]=(g[b]||0)+n*(S.sop[m]?.dose||MENU[m].dose);pack+=n;if(MENU[m].milk)milk+=n;if(MENU[m].syr)syr+=n}
 for(const b in g){const k=Math.ceil((g[b]-S.beans[b].g)/250);if(k>0)l.push([b,k*250])}const a=(k,x,h,s)=>{const n=Math.ceil((x-h)/s)*s;if(n>0)l.push([k,n])};a('pack',pack,S.pack,25);a('milk',milk,milkN(),5);a('syr',syr,S.syr,10);return l}
const listCost=l=>l.reduce((a,x)=>a+unit(x[0])*x[1],0);
function restock(ok){const c=S.cash;for(const[k,n]of shopList(ok))if(!buy(k,n)){const s=BEANS[k]?50:1,x=Math.floor(S.cash/unit(k)/s)*s;if(x>0)buy(k,Math.min(n,x))}return c-S.cash}
function service(){const c=biayaServis();S.cash-=c;S.mon.svc+=c;S.health=100;S.svcD=S.day}
