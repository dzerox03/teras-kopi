/* Kedai pesaing. u = besar pengaruhnya, h = harga dibanding harga wajar, q = mutu 0-100, r = rating, p = gencarnya promosi 0-100, m = modal 0-100.
   Angka di sini adalah titik tengahnya; nilai hariannya bergerak pelan di sekitar angka ini. y = syarat mulai buka.
   Menambah pesaing cukup menambah satu baris di sini. */
const PESAING={
 senja:{n:'Kedai Senja',d:'Kedai kecil yang nyaman untuk duduk lama. Harganya mirip dengan hargamu.',u:.35,h:.95,q:72,r:4,p:35,m:55,y:()=>S.ch>3||S.ch==3&&S.cd>=7},
 kilat:{n:'Kopi Kilat',d:'Kopi susu murah di seberang jalan, cepat, dan sering promo.',u:.6,h:.65,q:55,r:3.6,p:70,m:75,y:()=>S.ch>3||S.ch==3&&S.cd>=20},
 ruang:{n:'Ruang Seduh',d:'Kedai manual brew dengan biji pilihan. Mahal, tetapi mutunya tinggi.',u:.4,h:1.2,q:87,r:4.4,p:40,m:60,y:()=>S.ch>4||S.ch==4&&S.cd>=10}};
