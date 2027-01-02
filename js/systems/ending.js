/* Akhir cerita: penentu ending, jejak pilihan pemain, dan album ending. Dimuat sebelum skrip utama. Gambar dan hadiah tiap ending ada di END pada js/ui/map.js.
   S.jejak = kalimat epilog yang ditulis sekali saat tamat. Album disimpan per perangkat, terpisah dari simpanan kedai. */
const mitraBaik=()=>Object.keys(S.br).filter(k=>S.br[k].t=='fr'&&S.br[k].o<=S.day&&(S.br[k].q||0)>=80).length;
/* urutan penting: jalur kemitraan hanya untuk yang sengaja memilih lebih banyak mitra daripada cabang sendiri */
function judge(){const r=rating(),f=S.flag,big=act().length>=4||worth()>=5e8,bebas=!f.hendra_equity_30&&!f.soft_franchise_policy;
 if(r>=4.2&&bebas&&mitraBaik()>=(jantungKota()?1:2)&&mitraBaik()>=act('own').length)return'ending_4_bersama';
 if(r>=4.5&&bebas&&(f.independent_path||f.hendra_dual_tier_kpi_passed))return'ending_1_independen';
 return(f.hendra_equity_30||f.price_war_burn)&&big&&r>=3.6?'ending_2_imperium':'ending_3_cukup'}
const JEJAK_TAMU={fajar:'Kak Fajar masih datang sepulang jaga malam, dan baru merasa harinya selesai setelah gelasnya habis.',slamet:'Jam saku Pak Slamet tetap berdetak di dinding kedai.',rini:'Es Kopi Pandan dari Mbak Rini punya penggemarnya sendiri.',togar:'Bang Togar masih mengangkut bijimu sekalian jalan.',wati:'Kopi Jahe Bu Wati selalu dicari saat hujan turun.',mira:'Pembaca Kak Mira masih datang mencari meja di halaman 212.'};
/* tiap kelompok menyumbang paling banyak satu kalimat: yang pertama cocok */
const JEJAK=[
 [['dimas_partner_track','Dimas kini mitra usahamu. Namanya ada di apron roaster, dan pendapatnya ada di tiap rasa baru.'],['dimas_promoted_head','Dimas memimpin bar sebagai Head Barista, dan barista baru belajar darinya.'],['dimas_departed','Dimas menempuh jalannya sendiri. Binder SOP buatannya masih dipakai setiap pagi.']],
 [['price_war_burn','Dua minggu perang diskon masih diingat tim sebagai hari-hari paling melelahkan.'],['signature_counter','Yuzu Espresso Tonic yang lahir saat perang diskon tetap jadi menu yang tidak bisa ditiru tetangga.'],['craft_loyal','Pelanggan yang bertahan saat perang diskon kini membawa teman-temannya.']],
 [['hendra_equity_30','Tiap akhir kuartal, laporanmu dibaca Hendra lebih dulu.'],['hendra_dual_tier_kpi_passed','Hendra menyimpan hasil audit itu di mejanya. Katanya, jarang ada yang lulus.'],['hendra_dual_tier','Hendra menarik dana tahap dua, dan kamu belajar berdiri tanpa itu.'],['independent_path','Tidak ada nama investor di papan kedaimu, dan kamu tidur lebih nyenyak karenanya.']],
 [['crisis_takeover','Cabang yang kamu ambil alih saat krisis jadi pengingat bahwa nama baik perlu dijaga sendiri.'],['zero_tolerance_brand','Setelah satu mitra dikeluarkan, tidak ada lagi yang berani mengurangi takaran.'],['soft_franchise_policy','Beberapa pelanggan lama masih bertanya kenapa rasa di cabang mitra berbeda.']]];
function tulisJejak(){const l=[],own=act('own').length,fr=act().length-own,tamu=Object.keys(JEJAK_TAMU).filter(k=>S.flag['tamu_'+k]);
 for(const g of JEJAK){const x=g.find(x=>S.flag[x[0]]);if(x)l.push(x[1])}
 if(own+fr)l.push(fr?own?`Di peta kota menyala ${own} cabang sendiri dan ${fr} kedai mitra.`:`Di peta kota menyala ${fr} kedai mitra.`:`Di peta kota menyala ${own} cabang, semuanya milikmu sendiri.`);
 if(tamu.length)l.push(JEJAK_TAMU[tamu.sort((a,b)=>(S.tetap[b]?.h||0)-(S.tetap[a]?.h||0))[0]]);
 if(tingkatPeduli()>1)l.push(jantungKota()?'Warga menyebut kedaimu jantung kota, dan papan kegiatan di dindingnya tidak pernah kosong.':'Anak-anak kampung masih ingat siapa yang dulu mengajari mereka menyeduh.');
 if(S.kota.juara)l.push(S.kota.juara>1?`Di rak belakang berdiri ${S.kota.juara} piala lomba kota.`:'Satu piala lomba kota berdiri di rak belakang.');
 const sahabat=Object.keys(PETANI).filter(g=>hubTani(g)>=3);if(sahabat.length)l.push(`${sahabat.map(g=>PETANI[g].n).join(' dan ')} selalu menyisihkan panen terbaik untukmu.`);
 l.push(S.brews>=150?`Kamu sudah menyeduh ${S.brews} pesanan dengan tanganmu sendiri, dan timmu tahu itu.`:S.brews>=40?'Kamu masih turun ke bar saat kedai ramai.':'Kamu lebih sering menjaga kedai dari balik angka, dan timmu yang menjaga rasanya.');
 return l}
const kartuJejak=()=>Array.isArray(S.jejak)&&S.jejak.length?`<div class="card"><h3>Jejak kedaimu</h3>${S.jejak.map(x=>`<p style="margin-top:8px">${esc(x)}</p>`).join('')}</div>`:'';
/* album */
const ALBUM='teras-kopi-album',PETUNJUK={ending_1_independen:'Jaga rating 4,5 tanpa menyerahkan saham, dan jangan berkompromi dengan mitra yang curang.',ending_2_imperium:'Kejar ukuran: terima modal besar, atau ikut perang diskon.',ending_3_cukup:'Tidak semua kedai harus jadi yang terbesar atau terbaik.',ending_4_bersama:'Percayakan lebih banyak distrik kepada mitra, dan jaga mutu mereka. Kedai yang dekat dengan warganya lebih mudah sampai ke sini.'};
function album(){let a=[];try{a=JSON.parse(localStorage.getItem(ALBUM))}catch(e){}a=Array.isArray(a)?a.filter(x=>PETUNJUK[x]):[];if(S?.end&&PETUNJUK[S.end]&&!a.includes(S.end)){a.push(S.end);try{localStorage.setItem(ALBUM,JSON.stringify(a))}catch(e){}}return a}
function kartuAlbum(){if(!S.end)return'';const a=album();return `<div class="card"><div class="row"><h3>Album akhir cerita</h3><b style="flex:none">${a.length} dari ${Object.keys(END).length}</b></div>${Object.entries(END).map(([id,E])=>`<div style="padding:8px 0;border-top:1px solid var(--line);margin-top:8px"><b>${a.includes(id)?E.t:'Belum ditemukan'}</b>${a.includes(id)?'':`<p class="sm">${PETUNJUK[id]}</p>`}</div>`).join('')}<p class="sm">Album tersimpan di perangkat ini, juga saat kamu memulai kedai baru.</p></div>`}
