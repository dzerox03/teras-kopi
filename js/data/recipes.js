/* Teras Kopi: biji, menu, bahan, dan harganya. */
/* ================= DATA & ANGKA KESEIMBANGAN (rancangan v4 + Balancing Lab) ================= */
/* HPP per cangkir = biji (dose x harga/kg) + susu + aren + kemasan + ice (es, air, sirup). Totalnya sama dengan menuCatalog v4. */
const BEANS={
 gayo:{n:'Arabica Gayo',p:[6,7,7,3],kg:260000,ch:1,d:'Ringan, asam segar',v:[5,93],e:[2.5,93],col:'#8a5a34'},
 toraja:{n:'Arabica Toraja',p:[7,5,6,4],kg:245000,ch:1,d:'Seimbang, rempah',v:[6,91],e:[2.5,93],col:'#744628'},
 robusta:{n:'Robusta Temanggung',p:[9,2,3,8],kg:125000,ch:1,d:'Tebal, pahit',v:[7.5,89],e:[4,90],col:'#40261a'},
 blend:{n:'House Blend 70/30',p:[8,3,5,7],kg:165000,ch:2,d:'Tebal, cocok susu',v:[7,90],e:[3,92],col:'#54321f'}};
const MENU={
 tubruk:{n:'Kopi Tubruk',ch:1,price:12000,hot:1,spec:1,dose:12,bean:'robusta',steps:['steep'],ice:0},
 v60:{n:'V60 Panas',ch:1,price:22000,hot:1,spec:1,dose:15,bean:'gayo',steps:['bloom','pour'],ice:100},
 iced:{n:'Japanese Iced V60',ch:1,price:25000,cold:1,spec:1,dose:15,bean:'gayo',steps:['bloom','pour'],ice:1600},
 aren:{n:'Es Kopi Susu Aren',ch:2,price:20000,cold:1,esp:1,milk:1,syr:1,dose:15,bean:'blend',steps:['tamp','extract','syrup'],ice:225},
 americano:{n:'Americano',ch:2,price:18000,esp:1,dose:15,bean:'blend',steps:['tamp','extract','water'],ice:725},
 latte:{n:'Latte / Cappuccino',ch:3,price:25000,hot:1,esp:1,milk:1,dose:15,bean:'blend',steps:['tamp','extract','steam','art'],ice:225},
 signature:{n:'Yuzu Espresso Tonic',ch:3,flag:'signature',price:32000,cold:1,esp:1,sig:1,dose:18,bean:'gayo',steps:['tamp','extract','layer','garnish'],ice:3320},
 /* resep hadiah pelanggan tetap: tub = diseduh seperti tubruk, bonus = tidak mengurangi pembeli sebelum punya SOP */
 jahe:{n:'Kopi Jahe',ch:2,flag:'resep_jahe',price:16000,hot:1,spec:1,tub:1,bonus:1,dose:12,bean:'robusta',steps:['steep'],ice:900},
 pandan:{n:'Es Kopi Pandan',ch:2,flag:'resep_pandan',price:24000,cold:1,esp:1,milk:1,syr:1,bonus:1,dose:15,bean:'blend',steps:['tamp','extract','syrup'],ice:900}};
MENU.tubruk.tub=1;
const MIXB={jahe:.05,pandan:.09};
const PASTRY={price:22000,hpp:10500};
const TASTE={ringan:{p:[5,8,7,2],t:'yang ringan dan segar, agak fruity'},imbang:{p:[7,5,6,4],t:'yang seimbang, jangan terlalu asam'},tebal:{p:[8,3,5,7],t:'yang tebal dan mantap pahitnya'}};
const SWEET={sedikit:.32,normal:.5,manis:.7};
const COST={milk:3300,syr:500,pack:2000};
