/* Projelerim: girişli çocuğun projeleri sunucuda durur, girdiği her cihazda açılır. Girişsiz çocuğunki yalnızca bu tarayıcıdadır.
   Ses kayıtları gönderilmez, çocuğun cihazında kalır. */
(function(){
const $=s=>document.querySelector(s),AN='blokatolyesi2',YE='blokatolyesi_son',S=SINIF,kac=UYG.kacis;
const oku=(k,y)=>{try{return JSON.parse(localStorage.getItem(k))??y}catch{return y}},koy=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const DK=()=>'blok_bulut:'+S.ogr.id;let D=S.ogr?oku(DK(),{}):{},L=null,mesgul=false,sonra=0,durum='',ham='',uyari={};
const ozet=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31+c|0}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const dolu=p=>!!p&&Array.isArray(p.karakterler)&&(p.karakterler.some(k=>(k.ws?.blocks?.blocks||[]).length)||p.karakterler.length>1||Object.keys(p.res||{}).length>0);
/* projenin izi: blok kimliği, blokların sayfadaki yeri gibi anlamı değiştirmeyen şeyler sayılmaz */
const sirala=v=>Array.isArray(v)?v.map(sirala):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sirala(v[k])])):v;
const iz=p=>{try{const o=PAYLAS.kisalt({...p,sahneler:p.sahneler||[p.sahne]},{ad:p.ad||''},null);delete o.e;return ozet(JSON.stringify([sirala(o),Object.entries(p.res||{}).map(([k,r])=>[k,r.ad,ozet(r.veri||'')]).sort((a,b)=>a[0]<b[0]?-1:1)]))}catch{return ozet(JSON.stringify(p))}};
const simdiki=()=>oku(AN,null),yedek=()=>{const l=oku(YE,[]);return Array.isArray(l)?l.filter(q=>q?.p):[]},benim=p=>dolu(p)&&p.tb!==iz(p);
const kucuk=p=>({s:RES[p.sahne]?'beyaz':p.sahne,k:p.karakterler.filter(k=>CIZIM.karakterler[k.kar]).slice(0,8).map(k=>[k.kar,Math.round(k.x),Math.round(k.y),+(k.boy||1).toFixed(2),k.kos||0])});
const acik=o=>({sahne:o?.s,karakterler:(Array.isArray(o?.k)?o.k:[]).filter(k=>Array.isArray(k)&&CIZIM.karakterler[k[0]]).slice(0,8).map(k=>({kar:k[0],x:+k[1]||0,y:+k[2]||0,boy:+k[3]||1,kos:+k[4]||0}))});
const adi=a=>!a||a==='projem'?'Projem':a;
function ds(d){durum=d;const b=$('#bKim');if(!b)return;b.dataset.d=S.ogr?d:'';b.title=!S.ogr?'Projelerin her cihazda açılsın':d==='tamam'?'Projen kaydedildi':d==='yok'?'İnternet yok. Bağlanınca kaydedilecek.':d==='sorun'?'Bu proje sunucuya sığmadı, bu cihazda duruyor.':'Kaydediliyor'}
const yazYerel=(kim,f)=>{const c=simdiki();if(c?.kim===kim){f(c);koy(AN,c);if(!GOREV.aktif&&!PAYLAS.misafir&&P.kim===kim)f(P)}const l=yedek();let n=0;for(const q of l)if(q.p.kim===kim){f(q.p);n++}if(n)koy(YE,l)};
const yeni=()=>UYG.yeniKim();
/* yerelde değişen her projeyi gönder */
async function esit(canli){if(!S.ogr||!S.bulut||mesgul)return false;const h=(localStorage.getItem(AN)||'')+(localStorage.getItem(YE)||'').length;if(h===ham&&!sonra)return true;if(sonra>Date.now()&&!canli)return false;mesgul=true;let iyi=true;
 try{const l=yedek();let deg=0;const g=new Set;for(const q of l)if(!q.p.kim||g.has(q.p.kim)){q.p.kim=yeni();deg=1}else g.add(q.p.kim);if(deg)koy(YE,l);
  const c=simdiki(),hep=[c,...l.map(q=>q.p).filter(p=>p.kim!==c?.kim)];sonra=0;
  for(let p of hep){if(!p?.kim||!benim(p))continue;let v=iz(p),d=D[p.kim];if(d?.h===v)continue;if(p===c)ds('bekle');
   for(let i=0;i<3;i++){const y={...p};delete y.kayit;delete y.tb;const r=await S.sor('proje_yaz',{p_jeton:S.ogr.jeton,p_kim:p.kim,p_ad:adi(p.ad),p_ozet:kucuk(p),p_veri:JSON.stringify(y),p_surum:D[p.kim]?.s||0},canli&&JSON.stringify(y).length<50000);
    if(!r.hata){D[p.kim]={s:r.surum,h:v};break}
    if(r.hata==='eski'){/* başka cihazda ilerlemiş: ikisi de kalsın */const e=p.kim,k=yeni(),ad=adi(p.ad).slice(0,20)+' (kopya)';yazYerel(e,q=>{q.kim=k;q.ad=ad});p={...p,kim:k,ad};v=iz(p);UYG.bildir('Bu projeyi başka bir cihazda da değiştirmişsin. İkisini de sakladım.');continue}
    if(r.hata==='silinmis'){if(p!==c){koy(YE,yedek().filter(q=>q.p.kim!==p.kim));delete D[p.kim];break}delete D[p.kim];continue}
    if(r.hata==='yok'){iyi=false;break}
    D[p.kim]={...d,h:v,x:r.hata};if(!uyari[p.kim]){uyari[p.kim]=1;UYG.bildir(r.hata==='dolu'?'Hesabındaki yer doldu. Kullanmadığın birkaç projeyi sil.':'Bu proje çok büyük, yalnızca bu cihazda kaydedildi.')}break}}
  koy(DK(),D);ham=(localStorage.getItem(AN)||'')+(localStorage.getItem(YE)||'').length;const k=simdiki()?.kim;ds(D[k]?.x?'sorun':'tamam')}
 catch{sonra=Date.now()+15000;iyi=false;ds('yok')}finally{mesgul=false}return iyi}
async function getir(kim){const r=await S.sor('proje_al',{p_jeton:S.ogr.jeton,p_kim:kim});if(r.hata)throw Error(r.hata);const h=JSON.parse(r.veri),v=iz({...h,ad:h.ad}),eski=[simdiki(),...yedek().map(q=>q.p)].find(p=>p?.kim===kim);if(eski?.kayit?.length)h.kayit=eski.kayit;h.kim=kim;D[kim]={s:r.surum,h:v};koy(DK(),D);return h}
/* sunucudaki listeyi al; açık proje başka cihazda ilerlemişse ve burada değişmemişse yenisini aç */
async function cek(ilk){if(!S.ogr||!S.bulut)return;try{const r=await S.sor('proje_liste',{p_jeton:S.ogr.jeton});if(r.hata)return;L=r.liste;const c=simdiki(),d=c&&D[c.kim],s=c&&L.find(q=>q.kim===c.kim);let al='';
  if(s&&d&&s.surum>d.s&&iz(c)===d.h)al=c.kim;else if(ilk&&L.length&&!benim(c))al=L[0].kim;
  koy(YE,yedek().filter(q=>!(D[q.p.kim]?.s&&!L.some(z=>z.kim===q.p.kim))));
  if(al&&!MOTOR.calisiyor){const h=await getir(al);koy(AN,h);koy(YE,yedek().filter(q=>q.p.kim!==al));if(!GOREV.aktif&&!PAYLAS.misafir)UYG.serbest()}return true}catch{return false}}
/* Projeler penceresi için liste */
function liste(){const l=[],g=new Set,c=simdiki(),ek=(p,t)=>{if(!p?.kim||g.has(p.kim)||!dolu(p))return;g.add(p.kim);l.push({kim:p.kim,ad:adi(p.ad),t,acik:p===c,p:{sahne:p.sahne,karakterler:p.karakterler.filter(k=>CIZIM.karAd(k.kar))},su:!!D[p.kim]?.s&&!D[p.kim].x})};
 if(benim(c))ek(c,Date.now());for(const q of yedek())if(q.p.kim!==c?.kim)ek(q.p,q.t);for(const q of L||[])if(!g.has(q.kim)){g.add(q.kim);l.push({kim:q.kim,ad:q.ad,t:Date.parse(q.t),p:acik(q.ozet),su:true})}
 return l.sort((a,b)=>(b.acik||0)-(a.acik||0)||b.t-a.t)}
async function ac(kim){const y=yedek().find(q=>q.p.kim===kim)?.p,s=(L||[]).find(q=>q.kim===kim);if(simdiki()?.kim===kim)return;let h=y;if(S.ogr&&s&&(!y||s.surum>(D[kim]?.s||0)&&iz(y)===D[kim]?.h)){UYG.bildir('Projen açılıyor…');try{h=await getir(kim)}catch{if(!y)return UYG.bildir('Projen açılamadı. İnterneti kontrol edip bir daha dene.')}}
 if(!h)return;let p;try{p=UYG.denetle(JSON.parse(JSON.stringify(h)))}catch{return UYG.bildir('Bu proje açılamadı.')}UYG.projeKoy(p);koy(YE,yedek().filter(q=>q.p.kim!==kim));$('#bil').hidden=true}
async function sil(kim){if(S.ogr&&S.bulut&&((L||[]).some(q=>q.kim===kim)||D[kim]?.s)){try{const r=await S.sor('proje_sil',{p_jeton:S.ogr.jeton,p_kim:kim});if(r.hata)throw 0}catch{UYG.bildir('Silinemedi. İnterneti kontrol edip bir daha dene.');return false}}
 L=L&&L.filter(q=>q.kim!==kim);delete D[kim];if(S.ogr)koy(DK(),D);koy(YE,yedek().filter(q=>q.p.kim!==kim));if(simdiki()?.kim===kim){localStorage.removeItem(AN);UYG.serbest()}UYG.bildir('Proje silindi.');return true}
async function adla(kim,ad){ad=ad.replace(/\s+/g,' ').trim().slice(0,30);if(!ad)return false;const c=simdiki();if(c?.kim!==kim&&!yedek().some(q=>q.p.kim===kim)){try{const h=await getir(kim),l=yedek();l.push({t:Date.parse((L||[]).find(q=>q.kim===kim)?.t)||Date.now(),p:h});koy(YE,l)}catch{UYG.bildir('Ad değişmedi. İnterneti kontrol edip bir daha dene.');return false}}
 yazYerel(kim,p=>{p.ad=ad});const s=(L||[]).find(q=>q.kim===kim);if(s)s.ad=ad;ham='';esit();return true}
window.PROJEM={esit,cek,liste,ac,sil,adla,iz,benim,get durum(){return durum},say:()=>[simdiki(),...yedek().map(q=>q.p)].filter(benim).length};
if(S.ogr&&S.bulut){ds('');const ilk=oku('blok_yenigiris',0);localStorage.removeItem('blok_yenigiris');cek(ilk).then(()=>esit());setInterval(()=>{if(document.visibilityState==='visible')esit()},5000);let t=Date.now();
 addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){t=Date.now();esit(true)}else if(Date.now()-t>30000)cek().then(()=>esit())});addEventListener('online',()=>{sonra=0;ham='';esit()})}
/* başlıktaki düğme */
const b=$('#bKim');if(b&&!S.bulut)b.hidden=true;else if(b){b.querySelector('span').textContent=S.ogr?S.ogr.takma:'Giriş yap';b.classList.toggle('ic',!!S.ogr);b.onclick=()=>S.ogr?S.hesabim():S.giris();ds('')}
})();
