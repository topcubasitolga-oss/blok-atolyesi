/* Bütün blokların tek tanımı. Üç seviye de bu tablodan beslenir.
   lv: blok hangi seviyede görünür (1 simge, 2 blok, 3 ileri). Metindeki {X} parçaları alan adıdır. */
(function(){
const KAT={
 olay:{ad:'Olaylar',r:'#e09a0b'},hareket:{ad:'Hareket',r:'#2563c9'},gorunum:{ad:'Görünüm',r:'#8b45b5'},ses:{ad:'Ses',r:'#cf3f7c'},
 kontrol:{ad:'Kontrol',r:'#e06a26'},zeka:{ad:'Yapay zekâ',r:'#0b8f86'},mantik:{ad:'Mantık',r:'#448a35'},sayac:{ad:'Sayaçlar',r:'#a8452f'}};
const RENK=[['kırmızı','kirmizi'],['sarı','sari'],['mavi','mavi']];
const SES=[['davul','davul'],['zil','zil'],['bağlama','baglama'],['kaval','kaval'],['alkış','alkis'],['hop','hop'],['korna','korna'],['pat','pat'],['ham','ham']];
const SAY=[['puan','puan'],['can','can'],['tur','tur'],['süre','sure']];
const HIZ=[['yavaş','3'],['orta','6'],['hızlı','10']],TUS=[['sağ ok','sag'],['sol ok','sol'],['yukarı ok','yukari'],['aşağı ok','asagi'],['boşluk','bosluk']],hedefler=()=>[['parmağım','parmak'],...digerleri().filter(x=>x[1]!=='yok')];
const sahneler=()=>{const s=(window.P?.sahneler||[]).map(k=>[CIZIM.sahneAd(k),k]);return s.length?s:[['sahne','beyaz']]};
const siniflar=()=>{const s=(window.P?.zeka.siniflar||[]).map(c=>[c.ad||'adsız',c.id]);return s.length?s:[['öğretilmedi','yok']]};
const kayitlar=()=>{const s=(window.P?.kayit||[]).map(k=>[k.ad,k.id]);return s.length?s:[['kayıt yok','yok']]};
const digerleri=()=>{const s=(window.P?.karakterler||[]).filter(k=>k.id!==window.P.secili).map(k=>[k.ad,k.id]);return s.length?s:[['kimse','yok']]};
const n=(v,a=0,b=999)=>({t:'num',v,a,b}),yz=v=>({t:'yazi',v}),sec=o=>({t:'sec',o}),kosul={t:'kosul'};
const B={
 o_basla:{k:'olay',lv:1,m:'Başla’ya basılınca',hat:1,i:'basla',kisa:'başlayınca'},
 o_dokun:{k:'olay',lv:1,m:'bana dokununca',hat:1,i:'dokun',kisa:'dokununca'},
 o_tus:{k:'olay',lv:1,m:'{T} tuşuna basınca',hat:1,i:'tus',a:{T:sec(TUS)},kisa:'tuşa basınca'},
 o_haber:{k:'olay',lv:1,m:'{R} haber gelince',hat:1,i:'mektup',a:{R:sec(RENK)},kisa:'haber gelince'},
 o_degince:{k:'olay',lv:2,m:'{K} bana değince',hat:1,i:'degme',a:{K:sec(digerleri)},kisa:'değince'},
 o_sahne:{k:'olay',lv:2,m:'sahne {F} olunca',hat:1,i:'sahne',a:{F:sec(sahneler)},kisa:'sahne olunca'},
 h_sag:{k:'hareket',lv:1,m:'sağa {N} adım yürü',i:'sag',a:{N:n(2,0,20)},kisa:'sağa'},
 h_sol:{k:'hareket',lv:1,m:'sola {N} adım yürü',i:'sol',a:{N:n(2,0,20)},kisa:'sola'},
 h_yukari:{k:'hareket',lv:1,m:'yukarı {N} adım git',i:'yukari',a:{N:n(1,0,20)},kisa:'yukarı'},
 h_asagi:{k:'hareket',lv:1,m:'aşağı {N} adım git',i:'asagi',a:{N:n(1,0,20)},kisa:'aşağı'},
 h_zipla:{k:'hareket',lv:1,m:'{N} kez zıpla',i:'zipla',a:{N:n(1,0,20)},kisa:'zıpla'},
 h_ileri:{k:'hareket',lv:1,m:'{H} ileri git',i:'ileri',a:{H:sec(HIZ)},kisa:'ileri git'},
 h_sek:{k:'hareket',lv:1,m:'kenara gelince geri dön',i:'sek',kisa:'kenardan dön'},
 h_hiz:{k:'hareket',lv:1,m:'yürüme hızını {H} yap',i:'hiz',a:{H:sec([['yavaş','1.8'],['orta','1'],['hızlı','0.6']])},kisa:'hız'},
 h_rast:{k:'hareket',lv:1,m:'rastgele bir yere git',i:'zar',kisa:'rastgele yer'},
 h_yonel:{k:'hareket',lv:1,m:'şuna dön: {K}',i:'yonel',a:{K:sec(hedefler)},kisa:'ona doğru dön'},
 h_don:{k:'hareket',lv:2,m:'{N} derece dön',i:'don',a:{N:n(90,-360,360)},kisa:'dön'},
 h_yer:{k:'hareket',lv:3,m:'yatay {X} dikey {Y} noktasına git',i:'yer',a:{X:n(240,0,480),Y:n(260,0,360)},kisa:'noktaya git'},
 h_eve:{k:'hareket',lv:1,m:'ilk yerine dön',i:'ev',kisa:'yerine dön'},
 g_soyle:{k:'gorunum',lv:1,m:'{S} de',i:'soyle',a:{S:yz('Merhaba!')},kisa:'de'},
 g_kostum:{k:'gorunum',lv:1,m:'sonraki kostüme geç',i:'kostum',kisa:'sonraki kostüm'},
 g_kostumyap:{k:'gorunum',lv:1,m:'{N} numaralı kostümü giy',i:'kostum',a:{N:n(1,1,8)},kisa:'kostüm giy'},
 g_dans:{k:'gorunum',lv:1,m:'dans et',i:'dans',kisa:'dans et'},
 g_buyu:{k:'gorunum',lv:1,m:'büyü',i:'buyu',kisa:'büyü'},
 g_kucul:{k:'gorunum',lv:1,m:'küçül',i:'kucul',kisa:'küçül'},
 g_gizlen:{k:'gorunum',lv:1,m:'gizlen',i:'gizle',kisa:'gizlen'},
 g_gorun:{k:'gorunum',lv:1,m:'görün',i:'goster',kisa:'görün'},
 g_sahne:{k:'gorunum',lv:2,m:'sahneyi {F} yap',i:'sahne',a:{F:sec(sahneler)},kisa:'sahne'},
 g_sonraki:{k:'gorunum',lv:1,m:'sonraki sahneye geç',i:'sahne',kisa:'sonraki sahne'},
 s_ses:{k:'ses',lv:1,m:'{F} çal',i:'nota',a:{F:sec(SES)},kisa:'çal'},
 s_seslendir:{k:'ses',lv:1,m:'{S} seslendir',i:'hoparlor',a:{S:yz('Merhaba!')},kisa:'seslendir'},
 s_kayit:{k:'ses',lv:1,m:'{K} kaydını çal',i:'mikrofon',a:{K:sec(kayitlar)},kisa:'sesim'},
 k_bekle:{k:'kontrol',lv:1,m:'{N} saniye bekle',i:'bekle',a:{N:{...n(1,0,60),h:[.1,.2,.5,1,2]}},kisa:'bekle'},
 k_tekrar:{k:'kontrol',lv:1,m:'{N} kez tekrarla',i:'tekrar',a:{N:n(3,0,99)},ic:['DO'],kisa:'tekrarla'},
 k_surekli:{k:'kontrol',lv:1,m:'hep tekrarla',i:'sonsuz',ic:['DO'],son:1,kisa:'hep tekrarla'},
 k_haber:{k:'kontrol',lv:1,m:'{R} haber gönder',i:'gonder',a:{R:sec(RENK)},kisa:'haber gönder'},
 k_eger:{k:'kontrol',lv:3,m:'eğer {C} ise',i:'eger',a:{C:kosul},ic:['DO'],kisa:'eğer'},
 k_egerdegil:{k:'kontrol',lv:3,m:'eğer {C} ise',i:'eger',a:{C:kosul},ic:['DO','EL'],ara:'değilse',kisa:'eğer / değilse'},
 k_dur:{k:'kontrol',lv:3,m:'her şeyi durdur',i:'dur',son:1,kisa:'durdur'},
 z_gorunce:{k:'zeka',lv:1,m:'yapay zekâ {Z} görünce',hat:1,i:'goz',a:{Z:sec(siniflar)},kisa:'görünce'},
 z_tanimayinca:{k:'zeka',lv:1,m:'yapay zekâ tanıyamayınca',hat:1,i:'soru',kisa:'tanıyamayınca'},
 z_gordumu:{k:'zeka',lv:3,m:'son gördüğün {Z} mı?',i:'goz',a:{Z:sec(siniflar)},c:'kosul'},
 z_eminlik:{k:'zeka',lv:3,m:'ne kadar emin (%)',i:'goz',c:'sayi'},
 z_adi:{k:'zeka',lv:3,m:'son gördüğünün adı',i:'goz',c:'yazi'},
 m_kiyas:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:n(1),F:sec([['>','b'],['=','e'],['<','k']]),B:n(5)},c:'kosul'},
 m_ve:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:kosul,F:sec([['ve','ve'],['veya','veya']]),B:kosul},c:'kosul'},
 m_degil:{k:'mantik',lv:3,m:'{A} değil',a:{A:kosul},c:'kosul'},
 m_degiyor:{k:'mantik',lv:3,m:'{K} bana değiyor mu?',a:{K:sec(digerleri)},c:'kosul'},
 m_islem:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:n(1),F:sec([['+','t'],['−','c'],['×','p'],['÷','l']]),B:n(1)},c:'sayi'},
 m_rastgele:{k:'mantik',lv:3,m:'{A} ile {B} arasında rastgele sayı',a:{A:n(1),B:n(6)},c:'sayi'},
 v_yap:{k:'sayac',lv:3,m:'{V} sayacını {N} yap',i:'sayac',a:{V:sec(SAY),N:n(0,-999)},kisa:'sayaç'},
 v_artir:{k:'sayac',lv:3,m:'{V} sayacını {N} artır',i:'sayac',a:{V:sec(SAY),N:n(1,-999)},kisa:'artır'},
 v_deger:{k:'sayac',lv:3,m:'{V}',a:{V:sec(SAY)},c:'sayi'}
};
/* beyaz simgeler, 48x48 */
const c=(d,e='')=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,f=d=>`<path d="${d}" fill="#fff"/>`;
const I={
 basla:f('M15 9q0-4 4-2l19 14q4 3 0 6L19 41q-4 2-4-2z'),dokun:c('M18 27V12q0-4 4-4t4 4v11l9 2q5 2 4 7l-2 9H22l-9-12q3-5 7-1M12 13q1-8 10-8t10 8'),
 mektup:c('M7 13h34v23H7zM8 14l16 13 16-13'),degme:c('M5 24h12M43 24H31M13 18l6 6-6 6M35 18l-6 6 6 6M24 8v6M24 34v6'),
 sag:c('M8 24h30M27 12l12 12-12 12'),sol:c('M40 24H10M21 12L9 24l12 12'),yukari:c('M24 40V10M12 21L24 9l12 12'),asagi:c('M24 8v30M12 27l12 12 12-12'),
 tus:c('M8 14h32v22H8z')+c('M18 25h12M25 20l5 5-5 5','stroke-width="4"'),ileri:c('M6 16h9M6 32h9M4 24h8')+f('M19 11q0-3 3-2l19 13q3 2 0 4L22 39q-3 1-3-2z'),sek:c('M40 7v34M8 14l22 10L8 36M8 36l9 0M8 36l3-8'),hiz:c('M8 36a18 18 0 1 1 32 0M24 32l9-13')+'<circle cx="24" cy="33" r="4" fill="#fff"/>',zar:c('M9 9h30v30H9z')+'<g fill="#fff"><circle cx="17" cy="17" r="3.4"/><circle cx="31" cy="17" r="3.4"/><circle cx="24" cy="24" r="3.4"/><circle cx="17" cy="31" r="3.4"/><circle cx="31" cy="31" r="3.4"/></g>',yonel:c('M24 8v6M24 34v6M8 24h6M34 24h6M24 15a9 9 0 1 0 0 18a9 9 0 1 0 0-18')+'<circle cx="24" cy="24" r="3.5" fill="#fff"/>',kostum:c('M17 8L6 15l4 9 5-2v18h18V22l5 2 4-9-11-7q-7 7-14 0z'),
 zipla:c('M7 38q17-52 34-2M32 31l9 6 3-11'),don:c('M38 30a16 16 0 1 1-1-14M39 6v11H28'),yer:c('M24 42q-14-16-14-24a14 14 0 0 1 28 0q0 8-14 24z')+'<circle cx="24" cy="18" r="4" fill="#fff"/>',ev:c('M7 24L24 9l17 15M12 21v19h24V21M21 40V29h6v11'),
 soyle:c('M7 9h34v23H24l-9 9v-9H7z')+c('M15 20h.1M24 20h.1M33 20h.1'),dans:c('M24 22v9l-9 10M24 31l10 8M24 22l-12-7M24 22l13-9')+'<circle cx="24" cy="11" r="5" fill="#fff"/>',
 buyu:c('M28 8h12v12M40 8L27 21M20 40H8V28M8 40l13-13'),kucul:c('M27 9v12h12M27 21L41 7M21 39V27H9M21 27L7 41'),
 gizle:c('M5 24q19-24 38 0-19 24-38 0zM8 41L40 7'),goster:c('M5 24q19-24 38 0-19 24-38 0z')+'<circle cx="24" cy="24" r="6" fill="#fff"/>',sahne:c('M6 9h36v30H6zM7 35l11-13 9 9 6-6 8 9')+'<circle cx="32" cy="18" r="3.5" fill="#fff"/>',
 nota:c('M18 36V11l20-4v25')+'<circle cx="13" cy="36" r="6" fill="#fff"/><circle cx="33" cy="32" r="6" fill="#fff"/>',hoparlor:f('M6 18h9l12-10v32L15 30H6z')+c('M33 17q5 7 0 14M39 11q9 13 0 26'),
 mikrofon:c('M12 22q0 14 12 14t12-14M24 36v7M16 43h16')+'<rect x="17" y="4" width="14" height="25" rx="7" fill="#fff"/>',
 bekle:c('M13 7h22M13 41h22M15 7q0 11 9 17-9 6-9 17M33 7q0 11-9 17 9 6 9 17'),tekrar:c('M9 22q2-12 15-12h13M31 4l7 6-7 6M39 26q-2 12-15 12H11M17 44l-7-6 7-6'),
 sonsuz:c('M24 24q-7-10-13-10a10 10 0 0 0 0 20q6 0 13-10t13-10a10 10 0 0 1 0 20q-6 0-13-10'),gonder:c('M6 22L42 7 29 41l-7-14zM22 27L41 8'),
 eger:c('M24 43V27M24 27Q12 24 12 8M24 27q12-3 12-19M6 14l6-7 6 7M30 14l6-7 6 7'),dur:f('M12 12h24v24H12z'),goz:c('M4 24q20-24 40 0-20 24-40 0z')+'<circle cx="24" cy="24" r="7" fill="#fff"/>'+c('M24 5V2M9 9L7 6M39 9l2-3','stroke-width="4"'),
 soru:c('M15 17q0-10 9-10t9 9q0 6-9 11v4M24 40v.1'),sayac:c('M7 13h34v22H7zM24 13v22M15 20v8M33 20v8'),kilit:c('M12 22h24v18H12zM16 22v-5q0-9 8-9t8 9v5')
};
const simge=(i,b='')=>`<svg viewBox="0 0 48 48" aria-hidden="true" ${b}>${I[i]||I.kilit}</svg>`;

/* Blockly tanımları */
Object.entries(KAT).forEach(([k,v])=>v.id=k);Object.entries({olay:'basla',hareket:'yer',gorunum:'soyle',ses:'hoparlor',kontrol:'tekrar',zeka:'goz',mantik:'eger',sayac:'sayac'}).forEach(([k,i])=>KAT[k].i=i);
Object.assign(Blockly.config,{snapRadius:60,connectingSnapRadius:90,currentConnectionPreference:10});
const CIKIS={kosul:'Boolean',sayi:'Number',yazi:'String'};
Blockly.Blocks.sayi={init(){this.appendDummyInput().appendField(new Blockly.FieldNumber(1),'NUM');this.setOutput(true,'Number');this.setStyle('deger')}};
Blockly.Blocks.metin={init(){this.appendDummyInput().appendField(new Blockly.FieldTextInput('Merhaba!'),'TEXT');this.setOutput(true,'String');this.setStyle('deger')}};
for(const [tip,b] of Object.entries(B)){
 Blockly.Blocks[tip]={init(){
  let bek=[];const bos=()=>{if(bek.length){const g=this.appendDummyInput();bek.forEach(x=>g.appendField(...x));bek=[]}};
  for(const p of b.m.split(/(\{\w+\})/)){
   const m=p.match(/^\{(\w+)\}$/);
   if(!m){if(p.trim())bek.push([p.trim()]);continue}
   const a=b.a[m[1]];
   if(a.t==='sec')bek.push([new Blockly.FieldDropdown(a.o),m[1]]);
   else{const g=this.appendValueInput(m[1]);bek.forEach(x=>g.appendField(...x));bek=[];g.setCheck(a.t==='kosul'?'Boolean':a.t==='num'?'Number':['String','Number'])}
  }
  bos();
  (b.ic||[]).forEach((d,i)=>{if(i)this.appendDummyInput().appendField(b.ara);this.appendStatementInput(d)});
  this.setInputsInline(true);this.setStyle(b.k);
  if(b.c)this.setOutput(true,CIKIS[b.c]);else{if(!b.hat)this.setPreviousStatement(true);if(!b.son)this.setNextStatement(true)}
  if(b.hat)this.hat='cap';
 }};
}
/* yeni blok verisi (Blockly kayıt biçiminde) */
let say=Date.now()%1e6;const kimlik=()=>'b'+(say++).toString(36)+Math.random().toString(36).slice(2,6);
function yeni(tip,deg={}){
 const b=B[tip],o={type:tip,id:kimlik()};
 for(const [ad,a] of Object.entries(b.a||{})){
  if(a.t==='sec'){(o.fields??={})[ad]=deg[ad]??(typeof a.o==='function'?a.o():a.o)[0][1]}
  else if(a.t!=='kosul'){const w=typeof deg[ad]==='object'?a.v:deg[ad]??a.v;(o.inputs??={})[ad]={shadow:a.t==='num'?{type:'sayi',id:kimlik(),fields:{NUM:w}}:{type:'metin',id:kimlik(),fields:{TEXT:w}}}}
 }
 if(deg.DO)(o.inputs??={}).DO={block:zincir(deg.DO)};if(deg.EL)o.inputs.EL={block:zincir(deg.EL)};
 for(const ad in deg)if(b.a?.[ad]&&deg[ad]&&typeof deg[ad]==='object')(o.inputs??={})[ad]={...(b.a[ad].t==='kosul'?{}:o.inputs[ad]),block:deg[ad]};
 return o;
}
function zincir(l){for(let i=0;i<l.length-1;i++)l[i].next={block:l[i+1]};return l[0]}
window.BLOK={izin:null,KAT,B,simge,yeni,zincir,kimlik,siniflar,digerleri,
 kutu:sv=>({kind:'categoryToolbox',contents:Object.values(KAT).map(k=>({kind:'category',name:k.ad,categorystyle:k.id,contents:Object.entries(B).filter(([t,b])=>b.k===k.id&&(BLOK.izin?BLOK.izin.includes(t):b.lv<=sv)).map(([t])=>{const o=yeni(t);const temiz=x=>{delete x.id;Object.values(x.inputs||{}).forEach(y=>y.shadow&&temiz(y.shadow));return x};return{kind:'block',...temiz(o)}})})).filter(c=>c.contents.length)})
};
})();
