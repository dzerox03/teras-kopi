/* Teras Kopi: kepala halaman, tab, dan render(). */
const IC={bar:'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2"/>',ruang:'<path d="M4 20V9l8-5 8 5v11zM9 20v-6h6v6"/>',usaha:'<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 9h6M9 13h6"/>',peta:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'};
function render(){if(!S)return;const fk=$('app').contains(document.activeElement)?kunciFokus(document.activeElement):null;$('hn').textContent=S.name;$('hd').textContent=(S.end?S.end=='ending_1_independen'?'Roastery Legenda':'Mode Endless':'Babak '+S.ch)+', hari '+S.day;$('hc').textContent=short(S.cash);$('hr').innerHTML='<i>★</i> '+rating().toFixed(1).replace('.',',');
 $('nav').innerHTML=[['bar','Bar'],['ruang','Ruang'],['usaha','Usaha'],['peta','Peta']].map(x=>`<button data-tab="${x[0]}" class="${tab==x[0]?'on':''}" ${tab==x[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${IC[x[0]]}</svg>${x[1]}</button>`).join('');
 $('main').innerHTML=({bar:vBar,ruang:vRuang,usaha:vUsaha,peta:vPeta})[tab]();{const t=document.querySelector('.tabs'),x=t?.querySelector('.on');if(x)t.scrollLeft=x.offsetLeft-t.offsetLeft-(t.clientWidth-x.offsetWidth)/2}tandai($('main'));if(fk)fokus($('app'),fk);$('app').classList.toggle('seduh',!!A);drawScene();drawVis();denyutKas();sndI()}
/* ---- kembali ---- Satu aturan untuk tombol kembali perangkat dan Esc: tutup jendela, batalkan setelan seduh, lalu pulang ke tab Bar.
   Mengembalikan false kalau sudah tidak ada yang bisa ditutup. */
function kembali(){if(modalOn()){if(tutupM)tutupM();return true}if($('kartu'))return true;if(B){if(!B.o.free&&!A)ACT.back();else toast('Selesaikan seduhan dulu');return true}
 if(tab!='bar'){tab='bar';$('main').scrollTop=0;render();return true}return false}
/* Tiap ketukan yang membuka lapisan baru menambah satu langkah di riwayat peramban, jadi tombol kembali menutup lapisan itu dulu, bukan keluar dari game.
   posisi = langkah milik game yang sedang dipakai. */
let posisi=0,pulang=false;const lapisan=()=>1+(tab!='bar'?1:0)+(modalOn()||B?1:0);
function jagaKembali(){pulang=false;if(!started||posisi>=lapisan())return;try{history.pushState({teras:posisi+1},'');posisi++}catch(e){}}
/* pulang = langkah sisa milik game sedang dihabiskan satu per satu, supaya tekan berikutnya benar-benar keluar */
function mundur(n){const maju=n>=posisi,sisa=()=>{pulang=n>0;if(pulang)setTimeout(()=>pulang&&history.back(),30)};posisi=n;if(!started||maju)return;if(pulang)return sisa();if(!kembali()){toast('Tekan kembali sekali lagi untuk keluar');sisa()}}
