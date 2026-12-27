/* Arayüz: projeler, seviyeler, sahne, yapay zekâ bölümü, kaydetme */
(function(){
const $=s=>document.querySelector(s),{yeni:y,zincir:z,simge,KAT}=BLOK,ANAHTAR='blokatolyesi2';
const kacis=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),kopya=o=>JSON.parse(JSON.stringify(o));
const ws=(...l)=>({blocks:{languageVersion:0,blocks:l.map((d,i)=>({...z(d),x:30,y:30+i*170}))}});
const kar=(id,k,x,yy,w)=>({id,kar:k,ad:CIZIM.karAd(k),x,y:yy,ws:w||ws(),duzenle:true});
const ornekZeka=()=>({siniflar:['elma','armut'].map(t=>({id:t,ad:t,ornek:[1,2,3,4,5].map(i=>ZEKA.ornekCiz(t,i))}))});
const PROJE={
 elma:{ad:'Elma mı, armut mu?',not:'Çizimi tanıyan yapay zekâ',yap:()=>({sahne:'kapadokya',seviye:1,secili:'k1',zeka:ornekZeka(),karakterler:[
  kar('k1','pars',210,262,ws([y('o_basla'),y('s_seslendir',{S:'Bana elma ya da armut çiz!'})],[y('z_gorunce',{Z:'elma'}),y('s_seslendir',{S:'Bu bir elma!'}),y('h_sol',{N:3}),y('h_zipla',{N:2})],[y('z_gorunce',{Z:'armut'}),y('s_seslendir',{S:'Bu bir armut!'}),y('h_sag',{N:4}),y('g_dans')],[y('z_tanimayinca'),y('s_seslendir',{S:'Bunu tanıyamadım.'})])),
  kar('k2','elma',64,286),kar('k3','armut',418,286)]})},
 gezi:{ad:'Kapadokya gezisi',not:'İlk adımlar, simge bloklar',yap:()=>({sahne:'kapadokya',seviye:1,secili:'k1',zeka:{siniflar:[]},karakterler:[
  kar('k1','pars',70,264,ws([y('o_basla'),y('g_soyle',{S:'Hadi gezelim!'}),y('k_tekrar',{N:3,DO:[y('h_sag',{N:2}),y('h_zipla',{N:1})]}),y('k_haber',{R:'kirmizi'})],[y('o_dokun'),y('g_dans')])),
  kar('k2','balon',400,120,ws([y('o_haber',{R:'kirmizi'}),y('h_asagi',{N:2}),y('g_buyu'),y('h_yukari',{N:3})]))]})},
 perde:{ad:'Karagöz oyunu',not:'İki karakter haberleşiyor',yap:()=>({sahne:'perde',seviye:2,secili:'k1',zeka:{siniflar:[]},karakterler:[
  kar('k1','karagoz',130,240,ws([y('o_basla'),y('s_ses',{F:'davul'}),y('s_seslendir',{S:'Hay hak! Perdemiz açıldı.'}),y('h_sag',{N:2}),y('k_haber',{R:'mavi'})],[y('o_haber',{R:'sari'}),y('g_dans'),y('s_ses',{F:'alkis'})])),
  kar('k2','comar',350,250,ws([y('o_haber',{R:'mavi'}),y('h_zipla',{N:2}),y('s_seslendir',{S:'Hoş geldin Karagöz!'}),y('k_haber',{R:'sari'})]))]})},
 simit:{ad:'Simit topla',not:'Sayaç ve koşul, ileri bloklar',yap:()=>({sahne:'kuzguncuk',seviye:3,secili:'k1',zeka:{siniflar:[]},karakterler:[
  kar('k1','pars',60,262,ws([y('o_basla'),y('v_yap',{V:'puan',N:0}),y('k_tekrar',{N:4,DO:[y('h_sag',{N:8}),y('h_sol',{N:8})]}),y('k_egerdegil',{C:y('m_kiyas',{A:y('v_deger',{V:'puan'}),F:'b',B:3}),DO:[y('g_soyle',{S:'Çok simit topladım!'})],EL:[y('g_soyle',{S:'Bir daha deneyelim.'})]})],[y('o_degince',{K:'k2'}),y('v_artir',{V:'puan',N:1}),y('s_ses',{F:'zil'})])),
  kar('k2','simit',300,268,ws([y('o_basla'),y('k_surekli',{DO:[y('k_bekle',{N:1}),y('h_yer',{X:y('m_rastgele',{A:100,B:400}),Y:268})]})]))]})},
 penalti:{ad:'Penaltı atışı',not:'Topa dokun, Pars’ı geç',yap:()=>({sahne:'saha',seviye:2,secili:'k2',zeka:{siniflar:[]},karakterler:[
  kar('k4','kale',415,232),kar('k1','futbolcu',52,240,ws([y('o_haber',{R:'sari'}),y('h_zipla',{N:1})])),
  kar('k3','pars',335,240,ws([y('o_basla'),y('k_surekli',{DO:[y('h_yukari',{N:3}),y('h_asagi',{N:3})]})])),
  kar('k2','top',112,268,ws([y('o_basla'),y('v_yap',{V:'puan',N:0})],[y('o_dokun'),y('k_haber',{R:'sari'}),y('h_hiz',{H:'1.8'}),y('h_sag',{N:8}),y('h_eve'),y('g_gorun')],[y('o_degince',{K:'k3'}),y('s_ses',{F:'pat'}),y('g_gizlen')],[y('o_degince',{K:'k4'}),y('v_artir',{V:'puan',N:1}),y('s_ses',{F:'alkis'})]))].map(k=>({...k,boy:{kale:1.5,top:.5,pars:.8}[k.kar]||1}))})},
 uzay:{ad:'Yıldız avcısı',not:'Roketi oklarla yönet',yap:()=>({sahne:'uzay',seviye:2,secili:'k1',zeka:{siniflar:[]},karakterler:[
  {...kar('k1','roket',90,230,ws([y('o_basla'),y('v_yap',{V:'puan',N:0})],...[['sag','h_sag'],['sol','h_sol'],['yukari','h_yukari'],['asagi','h_asagi']].map(([t,h])=>[y('o_tus',{T:t}),y(h,{N:1})]))),kos:1,boy:.9},
  {...kar('k2','yildiz',330,110,ws([y('o_degince',{K:'k1'}),y('s_ses',{F:'zil'}),y('v_artir',{V:'puan',N:1}),y('h_rast')])),boy:.6},
  {...kar('k3','ufo',300,200,ws([y('o_basla'),y('h_don',{N:35}),y('k_surekli',{DO:[y('h_ileri',{H:'3'}),y('h_sek')]})],[y('o_degince',{K:'k1'}),y('s_ses',{F:'pat'}),y('v_yap',{V:'puan',N:0})])),boy:.8}]})},
 bos:{ad:'Boş proje',not:'Boş sahne, boş kod sayfası',yap:()=>({sahne:'beyaz',seviye:window.P?.seviye||2,secili:'k1',zeka:{siniflar:[]},karakterler:[kar('k1','pars',240,190)]})}
};
const bos=()=>({ad:'projem',...PROJE.bos.yap()});let W=null,ed=[],gec=[],tahta=false,iki=false,yukleniyor=false,model=new ZEKA.Model(),gor='duz',ciz=[],renk='#d8392f',eski=false,zamanlayici;
const kullanilan=()=>{const l=[...P.sahneler,...P.karakterler.map(k=>k.kar)];return Object.fromEntries(Object.entries(RES).filter(([k])=>l.includes(k)))},paket=()=>JSON.stringify({...P,res:kullanilan()}),tam=p=>{p.v=2;p.sahneler??=[p.sahne];return p};
const secili=()=>P.karakterler.find(k=>k.id===P.secili)||P.karakterler[0];
const UYG=window.UYG={kacis,
 bildir(m){const b=$('#bil');b.textContent=m;b.hidden=false;clearTimeout(b.t);b.t=setTimeout(()=>b.hidden=true,4200)},
 gecmis(){gec.push(JSON.stringify(P));if(gec.length>60)gec.shift()},
 get W(){return W},get ed(){return ed},get model(){return model},ac(p){document.body.classList.remove('cekmece');window.P=tam(p);gor='duz';gec=[];hepsi()},serbest(){let p=null;try{p=denetle(JSON.parse(localStorage.getItem(ANAHTAR)))}catch{}this.ac(p||bos())},/* bloklardaki bir seçimi değiştir (silinen ya da yeni gelen ses kaydı) */degistirAlan(a,b){P.karakterler=JSON.parse(JSON.stringify(P.karakterler).replaceAll(`"K":"${a}"`,a==='yok'?`"K":"${a}"`:`"K":"${b}"`));if(a==='yok')for(const k of P.karakterler){const gz=q=>{for(;q;q=q.next?.block){if(q.type==='s_kayit'&&q.fields?.K==='yok')q.fields.K=b;for(const v of Object.values(q.inputs||{}))gz(v.block)}};(k.ws?.blocks?.blocks||[]).forEach(gz)}hepsi()},
 serbestSakla(){clearTimeout(zamanlayici);try{localStorage.setItem(ANAHTAR,paket())}catch{}},gorunum(g){gorunum(g)},tazele(){sahneCiz()},
 degisti(){if(window.GOREV?.aktif){GOREV.degisti();return}clearTimeout(zamanlayici);zamanlayici=setTimeout(()=>{try{localStorage.setItem(ANAHTAR,paket());UYG.dolu=0}catch{if(!UYG.dolu){UYG.dolu=1;UYG.bildir('Tarayıcının kayıt alanı doldu. Projeni Projeler bölümünden dosyaya kaydet.')}}},300)},
 sahneGoster(s){$('#sahne').style.backgroundImage=`url("${CIZIM.sahne(s)}")`},
 sayaclar(){const s=JSON.stringify(P.karakterler);$('#sayac').innerHTML=[['puan','puan'],['can','can'],['tur','tur'],['sure','süre']].filter(([k])=>s.includes(`"V":"${k}"`)).map(([k,m])=>`<span>${m} ${MOTOR.sayac[k]||0}</span>`).join('');
  const t=['sol','yukari','asagi','sag','bosluk'].filter(t=>s.includes(`"T":"${t}"`)),e=$('#tuslar');if(e.dataset.t!==t.join()){e.dataset.t=t.join();e.innerHTML=t.map(t=>`<button data-t="${t}" aria-label="${{sol:'sol ok',sag:'sağ ok',yukari:'yukarı ok',asagi:'aşağı ok',bosluk:'boşluk'}[t]}">${t==='bosluk'?'boşluk':simge(t)}</button>`).join('')}},
 /* küçük ekrandaki bölme düğmesi: görevde hedef sayısı, serbestte ayarlar */
 panelYaz(ok,n){$('#bPanel span').textContent=n?`Hedef ${ok}/${n}`:'Ayarla';$('#bPanel').classList.toggle('tam',!!n&&ok===n);$('#ekUst b').textContent=n?'Hedefler':'Karakter ve sahne'},
 durumYaz(){document.body.classList.toggle('calisiyor',MOTOR.calisiyor)},
 parla(kid,id,v){ed.forEach(e=>e.kid===kid&&e.parla(id,v));if(W&&P.secili===kid)W.getBlockById(id)?.getSvgRoot().classList.toggle('parla',v)},
 parlaSil(){document.querySelectorAll('.parla').forEach(e=>e.classList.remove('parla'))},
 kapat(){const a=$('#acilir');if(!a.hidden){a.hidden=true;a.bitir?.();a.bitir=null}},
 deger(el,o,v,yaz,ad){this.kapat();const a=$('#acilir');a.innerHTML='';a.hidden=false;
  if(o.t==='num'){const out=document.createElement('output');let n=v;const g=()=>out.textContent=String(n).replace('.',','),b=(t,f)=>{const q=document.createElement('button');q.textContent=t;q.onclick=()=>{n=Math.round(Math.max(o.a,Math.min(o.b,f()))*10)/10;g()};return q};a.append(b('−',()=>n-(o.h&&n<=1?.1:1)),out,b('+',()=>n+(o.h&&n<1?.1:1)));const s=document.createElement('div');s.style.cssText='display:flex;gap:6px;flex-wrap:wrap';(o.h||[1,2,3,5,10].filter(x=>x<=o.b)).forEach(x=>s.append(b(String(x).replace('.',','),()=>x)));a.append(s);g();a.bitir=()=>n!==v&&yaz(n)}
  else if(o.t==='yazi'){const i=document.createElement('input');i.id='yaziGir';i.maxLength=80;i.value=v;i.setAttribute('aria-label','Söylenecek söz');const t=document.createElement('button');t.textContent='Tamam';t.onclick=()=>this.kapat();i.onkeydown=e=>e.key==='Enter'&&this.kapat();a.append(i,t);setTimeout(()=>{i.focus();i.select()},30);a.bitir=()=>i.value!==v&&yaz(i.value)}
  else for(const[t,d]of typeof o.o==='function'?o.o():o.o){const q=document.createElement('button');if(ad==='R'){q.className='rk '+d;q.setAttribute('aria-label',t)}else q.textContent=t;if(d===v)q.style.boxShadow='0 0 0 4px var(--turk)';q.onclick=()=>{a.bitir=()=>{if(d!=='yok')yaz(d);if(o===BLOK.B.s_ses.a.F)MOTOR.SES[d]()};this.kapat()};a.append(q)}
  if(o===BLOK.B.s_kayit.a.K){const q=document.createElement('button');q.textContent='Yeni kayıt';q.onclick=()=>{a.bitir=null;this.kapat();KAYIT.ac(id=>yaz(id))};a.append(q)}
  const r=el.getBoundingClientRect(),h=a.offsetHeight,w=a.offsetWidth;a.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';a.style.top=(r.bottom+h+14<innerHeight?r.bottom+10:Math.max(8,r.top-h-12))+'px'}
};
addEventListener('pointerdown',e=>{if(!e.target.closest('#acilir'))UYG.kapat()},true);
/* ekran biçimi: dik telefon ve tablette sahne üstte, kod altta; yan tutulan telefonda yan yana */
const bicim=()=>tahta?'':innerHeight>innerWidth&&innerWidth<=1100?'dar':innerHeight<=520||innerWidth<=820?'yan':'';let bic=null;
function bicimle(ciz){const b=bicim(),y=b!==bic;bic=b;const c=document.body.classList;c.toggle('dar',b==='dar');c.toggle('yan',b==='yan');if(!b)c.remove('cekmece');if(ciz&&y&&window.P)duzenleyici()}
{let z;const f=()=>{clearTimeout(z);z=setTimeout(()=>{/* klavye açılınca yerleşim değişmesin */if(!document.activeElement?.matches?.('input,textarea'))bicimle(true)},120)};addEventListener('resize',f);addEventListener('orientationchange',f)}
const cekmece=v=>document.body.classList.toggle('cekmece',v);
$('#bPanel').onclick=()=>cekmece(!document.body.classList.contains('cekmece'));$('#ekKapat').onclick=()=>cekmece(false);
$('#ek').addEventListener('click',e=>{if(e.target.closest('#karSec,#sahSec,#karCiz,#sahCiz,#sahDuz,#ozDuz,#sesKay,#ozSil,#gHarita,#gSifir'))cekmece(false)});
addEventListener('click',e=>{if(document.body.classList.contains('cekmece')&&e.target===document.body)cekmece(false)});


/* ---- sahne ---- */
/* uzun basınca karakterin üstünde çarpı çıkar, çarpıya dokununca karakter silinir */
let silinen=null,uzunBasti=false;const UZUN=550;
function silCiz(){document.querySelectorAll('.silx').forEach(e=>e.remove());if(!silinen)return;const ad=kacis(P.karakterler.find(k=>k.id===silinen)?.ad||''),x=`<i class="silx" role="button" aria-label="${ad} karakterini sil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/></svg></i>`;
 const e=$('#kr-'+silinen),L=document.querySelectorAll(`#karSerit [data-k="${silinen}"],#mini [data-k="${silinen}"]`);L.forEach(b=>b.insertAdjacentHTML('beforeend',x));if(!e)return;e.insertAdjacentHTML('beforeend',x);
 /* çarpı karakterin sağ üstünde durur, sahnenin dışına taşmaz */const R=$('#sahne').getBoundingClientRect(),r=e.getBoundingClientRect(),n=e.querySelector('.nes')?.22:.1,q=e.lastElementChild,m=26;q.style.left=Math.max(R.left+m,Math.min(R.right-m,r.right-r.width*n))-r.left+'px';q.style.top=Math.max(R.top+m,Math.min(R.bottom-m,r.top+r.height*n))-r.top+'px'}
function silAc(id){if(window.GOREV?.aktif&&!document.body.classList.contains('kendi'))return false;uzunBasti=true;if(P.karakterler.length<2){UYG.bildir('Bu son karakter. Önce yeni bir karakter ekle, sonra bunu silebilirsin.');return true}if(MOTOR.calisiyor){MOTOR.durdur();MOTOR.hazirla()}silinen=id;silCiz();navigator.vibrate?.(30);return true}
function karSil(id){UYG.gecmis();P.karakterler=P.karakterler.filter(k=>k.id!==id);if(P.secili===id)P.secili=P.karakterler[0].id;silinen=null;hepsi();UYG.bildir('Karakter silindi. Geri al düğmesi onu geri getirir.')}
addEventListener('pointerdown',e=>{uzunBasti=false;if(silinen&&!e.target.closest?.('.silx')){silinen=null;silCiz()}},true);
addEventListener('click',e=>{if(e.target.closest?.('.silx')){e.stopPropagation();e.preventDefault();if(silinen&&!uzunBasti)karSil(silinen)}else if(uzunBasti&&e.target.closest?.('#karSerit,#mini')){e.stopPropagation();uzunBasti=false}},true);
for(const s of['#sahne','#karSerit','#mini'])$(s).addEventListener('contextmenu',e=>e.preventDefault());
for(const s of['#karSerit','#mini'])$(s).addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b||e.button>0||e.target.closest('.silx'))return;const x=e.clientX,y=e.clientY,t=setTimeout(()=>{bit();silAc(b.dataset.k)},UZUN),git=v=>{if(Math.hypot(v.clientX-x,v.clientY-y)>9)bit()},bit=()=>{clearTimeout(t);for(const[a,f]of[['pointermove',git],['pointerup',bit],['pointercancel',bit]])removeEventListener(a,f)};for(const[a,f]of[['pointermove',git],['pointerup',bit],['pointercancel',bit]])addEventListener(a,f)});
function sahneCiz(){silinen=null;const s=$('#sahne');s.querySelectorAll('.krk,.soz').forEach(e=>e.remove());
 for(const k of P.karakterler)s.insertAdjacentHTML('beforeend',`<div class="krk" id="kr-${k.id}" data-k="${k.id}"><div>${CIZIM.kar(k.kar,k.kos)}</div></div><div class="soz" id="sz-${k.id}" hidden></div>`);
 MOTOR.durdur();MOTOR.hazirla();serit()}
function serit(){const k=secili();$('#karSerit').innerHTML=P.karakterler.map(k=>`<button data-k="${k.id}" aria-pressed="${k.id===P.secili}">${CIZIM.kar(k.kar,k.kos)}${kacis(k.ad)}</button>`).join('');$('#mini').innerHTML=$('#karSerit').innerHTML+'<button class="art_" data-yeni>+ Karakter</button>';$('#mini').classList.toggle('tek',P.karakterler.length<2);$('#mini [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 $('#sahSerit').innerHTML=P.sahneler.map(s=>`<button data-s="${s}" aria-pressed="${s===P.sahne}"><img alt="" src="${CIZIM.sahne(s)}">${kacis(CIZIM.sahneAd(s))}</button>`).join('');
 $('#ozAd').value=k.ad;$('#ozBoy').textContent='%'+Math.round((k.boy||1)*100);{const t=CIZIM.karakterler[k.kar];$('#ozKos').hidden=!(t?.nesne&&t.serit>1)}$('#ozSil').hidden=P.karakterler.length<2;$('#sahSil').hidden=P.sahneler.length<2;
 $('#kimin').innerHTML=CIZIM.kar(k.kar,k.kos)+`<span>${kacis(k.ad)}</span>`;silCiz()}
$('#mini').onclick=e=>{if(e.target.closest('[data-yeni]'))return karSec();$('#karSerit').onclick(e)};$('#karSerit').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&b.dataset.k!==P.secili)sec(b.dataset.k)};/* seçili nesnenin kostümü */
$('#ozKos').onclick=()=>{const k=secili(),t=CIZIM.karakterler[k.kar];UYG.gecmis();k.kos=((k.kos||0)+1)%t.serit;if(!MOTOR.calisiyor)MOTOR.hazirla();serit();UYG.degisti()};
$('#sahSerit').onclick=e=>{const b=e.target.closest('[data-s]');if(b){P.sahne=b.dataset.s;MOTOR.durdur();MOTOR.hazirla();serit();UYG.degisti()}};
$('#ozAd').onchange=e=>{const v=e.target.value.trim();if(v){UYG.gecmis();secili().ad=v;hepsi()}else serit()};
const boy=o=>{const k=secili();UYG.gecmis();k.boy=Math.round(Math.min(3,Math.max(.3,(k.boy||1)+o))*10)/10;if(!MOTOR.calisiyor)MOTOR.hazirla();serit();UYG.degisti()};$('#ozKuc').onclick=()=>boy(-.1);$('#ozBuy').onclick=()=>boy(.1);
$('#ozSil').onclick=()=>karSil(P.secili);
$('#sahSil').onclick=()=>{UYG.gecmis();P.sahneler=P.sahneler.filter(s=>s!==P.sahne);P.sahne=P.sahneler[0];hepsi();UYG.bildir('Sahne silindi. Geri al düğmesi onu geri getirir.')};
function karEkle(v){UYG.gecmis();const id='k'+Date.now().toString(36),bosX=[240,130,350,70,410,180,300].map(x=>[x,Math.min(...P.karakterler.map(q=>Math.abs(q.x-x)))]).sort((a,b)=>b[1]-a[1])[0][0],k=kar(id,v,bosX,240),n=P.karakterler.filter(q=>q.kar===v).length;if(n)k.ad+=' '+(n+1);P.karakterler.push(k);P.secili=id;hepsi()}
function sahEkle(v){UYG.gecmis();if(!P.sahneler.includes(v)){if(P.sahneler.length===1&&P.sahneler[0]==='beyaz')P.sahneler=[];P.sahneler.push(v)}P.sahne=v;hepsi()}
$('#sesKay').onclick=()=>KAYIT.ac();$('#karSec').onclick=()=>karSec();$('#sahSec').onclick=()=>sahneSec();
$('#karCiz').onclick=()=>CIZER.ac({tur:'kar',bitti:karEkle});$('#sahCiz').onclick=()=>CIZER.ac({tur:'sahne',bitti:v=>{sahEkle(v);SENLIK.beceri('sahnem')}});
$('#ozDuz').onclick=()=>{const k=secili();CIZER.ac({tur:'kar',ad:k.ad,kaynak:CIZIM.karKaynak(k.kar),bitti:id=>{UYG.gecmis();k.kar=id;k.ad=RES[id].ad;hepsi()}})};
$('#sahDuz').onclick=()=>{const s=P.sahne;CIZER.ac({tur:'sahne',ad:s==='beyaz'?'':CIZIM.sahneAd(s),kaynak:s==='beyaz'?[]:[CIZIM.sahne(s)],bitti:id=>{UYG.gecmis();/* bloklar aynı sahneyi göstermeyi sürdürsün */const t=JSON.parse(JSON.stringify(P.karakterler).replaceAll(`"F":"${s}"`,`"F":"${id}"`));P.karakterler=t;P.sahneler=P.sahneler.map(q=>q===s?id:q);P.sahne=id;hepsi()}})};
$('#bBuyut').onclick=()=>document.body.classList.toggle('buyuk');
function sec(id){P.secili=id;serit();duzenleyici();UYG.degisti()}
{const g=e=>{const R=$('#sahne').getBoundingClientRect();if(e.clientX<R.left||e.clientX>R.right||e.clientY<R.top||e.clientY>R.bottom)return;MOTOR.parmak.x=(e.clientX-R.left)/R.width*480;MOTOR.parmak.y=(e.clientY-R.top)/R.height*360};addEventListener('pointermove',g);addEventListener('pointerdown',g);
 const t=$('#tuslar');t.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-t]');if(!b)return;e.preventDefault();e.stopPropagation();MOTOR.tusBas(b.dataset.t,1);b.classList.add('bas');const s=()=>{MOTOR.tusBas(b.dataset.t,0);b.classList.remove('bas');removeEventListener('pointerup',s);removeEventListener('pointercancel',s)};addEventListener('pointerup',s);addEventListener('pointercancel',s)});t.addEventListener('contextmenu',e=>e.preventDefault())}
$('#sahne').addEventListener('pointerdown',e=>{const el=e.target.closest('.krk');if(!el||e.target.closest('.silx'))return;const id=el.dataset.k,k=P.karakterler.find(q=>q.id===id),R=$('#sahne').getBoundingClientRect(),x0=e.clientX,y0=e.clientY,d=MOTOR.D[id],a=d.x,b=d.y;let s=false,u=false;e.preventDefault();
 const uz=setTimeout(()=>{u=!s&&silAc(id)},UZUN),git=v=>{if(u||v.pointerId!==e.pointerId||(!s&&Math.hypot(v.clientX-x0,v.clientY-y0)<7))return;clearTimeout(uz);if(!s){s=true;UYG.gecmis()}d.x=Math.max(20,Math.min(460,a+(v.clientX-x0)/R.width*480));d.y=Math.max(30,Math.min(330,b+(v.clientY-y0)/R.height*360));if(!MOTOR.calisiyor){k.x=Math.round(d.x);k.y=Math.round(d.y)}MOTOR.ciz(id)};
 const bit=v=>{if(v.pointerId!==e.pointerId)return;clearTimeout(uz);removeEventListener('pointermove',git);removeEventListener('pointerup',bit);removeEventListener('pointercancel',bit);if(u)return;if(s)UYG.degisti();else if(!MOTOR.dokun(id)&&P.secili!==id)sec(id)};
 addEventListener('pointermove',git);addEventListener('pointerup',bit);addEventListener('pointercancel',bit)});
$('#bPanel').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5v5M8 14.5v5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span></span>';$('#bBasla').innerHTML=simge('basla')+'Başla';$('#bDur').innerHTML=simge('dur')+'Dur';
$('#bBasla').onclick=()=>{UYG.kapat();if(!MOTOR.basla())UYG.bildir('Henüz “Başla’ya basılınca” bloğu yok. Olaylar bölümünden ekleyebilirsin.')};$('#bDur').onclick=()=>{MOTOR.durdur();MOTOR.hazirla()};

/* ---- pencereler ---- */
function pencere(baslik,ic,tik){const p=$('#perde');p.innerHTML=`<div role="dialog" aria-label="${baslik}"><h2>${baslik}</h2>${ic}</div>`;p.hidden=false;p.onclick=e=>{if(e.target===p){p.hidden=true;return}const b=e.target.closest('[data-v]');if(b){p.hidden=true;tik(b.dataset.v)}}}
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#perde').hidden=true;UYG.kapat()}});
/* listeler gruplara ayrılır, üstteki düğmeler gruba götürür */
function liste(baslik,L,dugme,tik){const g=[...new Set(L.map(([,c])=>c.g).filter(Boolean))];pencere(baslik,`<div class="grp" role="toolbar">${g.map((a,i)=>`<button data-git="${i}">${a}</button>`).join('')}</div>`+g.map((a,i)=>`<h3 data-gb="${i}">${a}</h3><div class="izg">${L.filter(([,c])=>c.g===a).map(dugme).join('')}</div>`).join(''),tik);
 const d=$('#perde>div');d.classList.add('uzl');d.scrollTop=0;d.querySelector('.grp').onclick=e=>{const b=e.target.closest('[data-git]');if(b){const h=d.querySelector(`[data-gb="${b.dataset.git}"]`);d.scrollTo({top:h.offsetTop-d.querySelector('.grp').offsetHeight-6,behavior:'smooth'})}}}
const karSec=()=>liste('Hazır karakterler',Object.entries(CIZIM.karakterler),([k,c])=>`<button data-v="${k}"><img class="kg" alt="" loading="lazy" src="img/${k}_govde.webp"><b>${c.ad}</b>${c.not}</button>`,karEkle);
const sahneSec=()=>liste('Hazır sahneler',Object.entries(CIZIM.sahneler).filter(([,c])=>!c.gizli||SENLIK.usta()).map(([k,c])=>[k,{g:'Oyun sahneleri',...c}]).sort(([,a],[,b])=>(a.g==='Oyun sahneleri')-(b.g==='Oyun sahneleri')),([k,c])=>`<button data-v="${k}"><img alt="" loading="lazy" src="${CIZIM.sahne(k)}"><b>${c.ad}</b>${c.not||''}</button>`,sahEkle);
$('#bProje').onclick=()=>{if(window.GOREV?.aktif)GOREV.cik();pencere('Projeler','<div class="izg">'+Object.entries(PROJE).sort(([a],[b])=>(b==='bos')-(a==='bos')).map(([k,c])=>{const p=c.yap();return`<button data-v="${k}"><img alt="" src="${CIZIM.sahne(p.sahne)}"><b>${c.ad}</b>${c.not}</button>`}).join('')+`<button data-v="_yaz"><b>Dosyaya kaydet</b>Projeyi USB belleğe ya da bilgisayara al</button><button data-v="_ac"><b>Dosyadan aç</b>Kaydettiğin projeyi yükle</button></div><p class="ipucu">Yeni bir proje açınca ekrandaki proje kapanır. Geri al düğmesi onu geri getirir.</p>`,async v=>{
 if(v==='_yaz'){const ad=(P.ad||'projem')+'.blok.json',veri=paket();try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:ad,data:veri});return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([veri],{type:'application/json'}));a.download=ad;a.click()}catch{UYG.bildir('Proje kaydedilmedi.')}return}
 if(v==='_ac'){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const p=denetle(JSON.parse(await i.files[0].text()));UYG.gecmis();window.P=p;hepsi()}catch{UYG.bildir('Bu dosya bir proje dosyası değil.')}};i.click();return}
 UYG.gecmis();window.P=tam({ad:PROJE[v].ad,...PROJE[v].yap()});gor='duz';hepsi()})};
/* dosyadan gelen veriye güvenme: kimlikler ve türler denetlenir */
function denetle(p){const kim=s=>{if(!/^[\w-]{1,40}$/.test(s))throw 0;return s};if(!Array.isArray(p.karakterler)||!p.karakterler.length||!Array.isArray(p.zeka?.siniflar))throw 0;
 for(const[k,r]of Object.entries(p.res||{})){kim(k);if(!/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(r.veri))throw 0;RES[k]={ad:String(r.ad).slice(0,18),tur:r.tur==='sahne'?'sahne':'kar',veri:r.veri,kon:/^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(r.kon||'')?r.kon:undefined}}delete p.res;
 const blok=b=>{if(!b)return;if(!BLOK.B[b.type]&&!['sayi','metin'].includes(b.type))throw 0;if(!/^[\w-]{1,40}$/.test(b.id||''))b.id=BLOK.kimlik();for(const f in b.fields||{})if(!['TEXT','NUM'].includes(f)&&!/^[\w.-]{1,40}$/.test(b.fields[f]))throw 0;for(const i of Object.values(b.inputs||{})){blok(i.block);blok(i.shadow)}blok(b.next?.block)};
 p.karakterler.forEach(k=>{kim(k.id);/* listeden çıkan Tüfi'nin yerini Pars alır */if(k.kar==='tufi'){k.kar='pars';if(k.ad==='Tüfi')k.ad='Pars'}if(k.kos!==undefined)k.kos=Math.max(0,Math.min(7,Math.round(+k.kos)||0));if(!CIZIM.karAd(k.kar))throw 0;k.boy=Math.min(3,Math.max(.3,+k.boy||1));k.x=+k.x||200;k.y=+k.y||260;(k.ws?.blocks?.blocks||[]).forEach(blok)});p.zeka.siniflar.forEach(s=>{kim(s.id);s.ornek=s.ornek.map(o=>o.map(c=>({c:/^#[0-9a-f]{6}$/i.test(c.c)?c.c:'#222222',w:+c.w||9,p:c.p.map(Number)})))});
 if(p.kayit!==undefined){if(!Array.isArray(p.kayit))throw 0;p.kayit=p.kayit.slice(0,20).map(k=>{kim(k.id);if(!/^data:audio\/(webm|mp4|ogg);base64,[A-Za-z0-9+/=]+$/.test(k.veri))throw 0;return{id:k.id,ad:String(k.ad).slice(0,18),veri:k.veri,sn:Math.min(11,Math.max(.1,+k.sn||1))}})}
 const var_=s=>CIZIM.sahneler[s]||RES[s];p.sahneler=(Array.isArray(p.sahneler)?p.sahneler:[p.sahne]).filter(var_);if(!p.sahneler.length)p.sahneler=['beyaz'];if(!p.sahneler.includes(p.sahne))p.sahne=p.sahneler[0];p.v=2;p.seviye=[1,2,3].includes(p.seviye)?p.seviye:1;if(!p.karakterler.some(k=>k.id===p.secili))p.secili=p.karakterler[0].id;return p}

/* ---- düzenleyiciler ---- */
const kar_=(h,o,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-o)+t*o).toString(16).padStart(2,'0')).join('');
const tema=Blockly.Theme.defineTheme('atolye',{base:Blockly.Themes.Classic,blockStyles:{...Object.fromEntries(Object.values(KAT).map(k=>[k.id,{colourPrimary:k.r,colourSecondary:kar_(k.r,.25,255),colourTertiary:kar_(k.r,.28,0)}])),deger:{colourPrimary:'#ffffff',colourSecondary:'#ffffff',colourTertiary:'#b8c6cc'}},categoryStyles:Object.fromEntries(Object.values(KAT).map(k=>[k.id,{colour:k.r}])),fontStyle:{family:'Nunito, Trebuchet MS, sans-serif',weight:'800',size:13}});
function duzenleyici(){const d=$('#duz');if(W){W.dispose();W=null}ed=[];d.innerHTML='';const k=secili();
 document.querySelectorAll('[data-sv]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sv===P.seviye));$('#bIki').hidden=!(tahta&&P.seviye===1);$('#kimin').hidden=iki&&tahta&&P.seviye===1;
 if(P.seviye===1){let l=[k];if(iki&&tahta){const o=P.karakterler.find(q=>q.id!==k.id);if(o)l.push(o);l.sort((a,b)=>P.karakterler.indexOf(a)-P.karakterler.indexOf(b))}
  l.forEach(q=>{const e=document.createElement('div');d.append(e);const s=new SIMGE(e,q.id);if(l.length>1)e.insertAdjacentHTML('afterbegin',`<div class="kimin" style="padding:6px 12px;background:var(--soluk)">${CIZIM.kar(q.kar)}<span>${kacis(q.ad)}</span></div>`);ed.push(s)});return}
 const e=document.createElement('div');e.id='blk';d.append(e);yukleniyor=true;
 const alt=tahta||bic==='dar',kisa=!!bic&&!(bic==='dar'&&innerHeight>=850);Blockly.Scrollbar.scrollbarThickness=bic?9:15;
 W=Blockly.inject(e,{toolbox:BLOK.kutu(P.seviye),renderer:'zelos',theme:tema,media:'lib/media/',sounds:false,trashcan:true,horizontalLayout:alt,toolboxPosition:alt?'end':'start',move:{scrollbars:true,drag:true,wheel:true},zoom:{controls:!bic,wheel:false,pinch:true,startScale:tahta?1.15:bic&&Math.min(innerWidth,innerHeight)<600?.8:.88,maxScale:2,minScale:.4},grid:{spacing:26,length:3,colour:'#cfe5e6',snap:false}});
 try{Blockly.serialization.workspaces.load(kopya(k.ws),W,{recordUndo:false})}catch(h){console.error(h)}
 const V=W,kim=k.id,ortala=()=>{const r=V.getBlocksBoundingBox(),m=V.getMetrics();V.scroll(24-r.left*V.scale,20-r.top*V.scale)},acik=!kisa;if(acik){const tb=V.getToolbox();const fl=tb.getFlyout();fl.autoClose=false;if(alt){const y0=fl.getY.bind(fl);fl.getY=()=>y0()+fl.getHeight()}tb.selectItemByPosition(0)}else if(!(k.ws?.blocks?.blocks||[]).length)V.getToolbox().selectItemByPosition(0);V.clearUndo();
 V.getToolbox().getToolboxItems().forEach(t=>{const k=Object.values(KAT).find(q=>q.ad===t.getName?.()),r=t.getDiv()?.querySelector('.blocklyToolboxCategory');if(k&&r)r.insertAdjacentHTML('afterbegin',`<span class="kt" style="--r:${k.r};float:left;margin-right:8px"><i>${simge(k.i)}</i></span>`)});V.getToolbox().position();V.resize();
 Blockly.renderManagement.finishQueuedRenders().then(()=>{if(V!==W)return;if(k.duzenle){V.cleanUp();delete k.duzenle;k.ws=Blockly.serialization.workspaces.save(V)}ortala();V.getToolbox().position();V.resize();setTimeout(()=>{if(V===W){V.clearUndo();yukleniyor=false}},40)});
 W.addChangeListener(o=>{if(o.isUiEvent||yukleniyor||V!==W)return;const q=P.karakterler.find(c=>c.id===kim);if(q){q.ws=Blockly.serialization.workspaces.save(V);UYG.degisti();UYG.sayaclar()}})}
document.querySelector('.sev').onclick=e=>{const b=e.target.closest('[data-sv]');if(!b)return;if(window.GOREV?.aktif&&!GOREV.seviye(+b.dataset.sv))return;P.seviye=+b.dataset.sv;gorunum('duz');duzenleyici();UYG.degisti()};
$('#bTahta').onclick=()=>{tahta=!tahta;document.body.classList.toggle('tahta',tahta);bicimle();$('#bTahta').setAttribute('aria-pressed',tahta);duzenleyici()};
$('#bIki').onclick=()=>{iki=!iki;$('#bIki').setAttribute('aria-pressed',iki);if(iki&&P.karakterler.length<2)UYG.bildir('İki kişi için sahneye ikinci bir karakter ekleyin.');duzenleyici()};
$('#bGeri').onclick=()=>{if(W&&W.getUndoStack().length){W.undo(false);return}const s=gec.pop();if(!s)return UYG.bildir('Geri alınacak bir şey yok.');window.P=JSON.parse(s);hepsi()};

/* ---- yapay zekâ bölümü ---- */
const tv=$('#tuval'),tx=tv.getContext('2d');
function boya(){tx.clearRect(0,0,600,600);tx.lineCap=tx.lineJoin='round';for(const s of ciz){tx.strokeStyle=s.c;tx.lineWidth=s.w*2;tx.beginPath();tx.moveTo(s.p[0]*2,s.p[1]*2);if(s.p.length===2)tx.lineTo(s.p[0]*2+.1,s.p[1]*2);for(let i=2;i<s.p.length;i+=2)tx.lineTo(s.p[i]*2,s.p[i+1]*2);tx.stroke()}if(!ciz.length){tx.fillStyle='#8aa7b0';tx.font='800 40px Nunito,sans-serif';tx.textAlign='center';tx.fillText('Buraya çiz',300,310)}}
const kalem=new Map();tv.addEventListener('pointerdown',e=>{const r=tv.getBoundingClientRect(),k=Math.min(r.width,r.height)-8,ox=r.left+(r.width-k)/2,oy=r.top+(r.height-k)/2,s={c:renk,w:9,p:[Math.round((e.clientX-ox)/k*300),Math.round((e.clientY-oy)/k*300)]};s.f=[k,ox,oy];kalem.set(e.pointerId,s);ciz.push(s);tv.setPointerCapture(e.pointerId);boya()});
tv.addEventListener('pointermove',e=>{const s=kalem.get(e.pointerId);if(!s)return;const[k,ox,oy]=s.f,x=Math.round((e.clientX-ox)/k*300),yy=Math.round((e.clientY-oy)/k*300);if(Math.hypot(x-s.p.at(-2),yy-s.p.at(-1))>3){s.p.push(x,yy);boya()}});
['pointerup','pointercancel'].forEach(t=>tv.addEventListener(t,e=>{const s=kalem.get(e.pointerId);if(s)delete s.f;kalem.delete(e.pointerId)}));
$('#renkler').innerHTML=[['#d8392f','kırmızı'],['#f0a81c','sarı'],['#4e9e3f','yeşil'],['#2563c9','mavi'],['#7a4a28','kahverengi'],['#222222','siyah']].map(([c,a])=>`<button data-c="${c}" aria-label="${a}" style="background:${c}" aria-pressed="${c===renk}"></button>`).join('');
$('#renkler').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;renk=b.dataset.c;$('#renkler').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b))};
const kucuk=o=>`<svg viewBox="0 0 300 300">${o.map(s=>{let d='M'+s.p[0]+' '+s.p[1];for(let i=2;i<s.p.length;i+=2)d+='L'+s.p[i]+' '+s.p[i+1];return`<path d="${d}" fill="none" stroke="${s.c}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`}).join('')}</svg>`;
function zekaCiz(son){const S=P.zeka.siniflar;$('#snflar').innerHTML=S.map(s=>`<div class="snf ${son?.id===s.id?'on':''}" data-s="${s.id}"><div class="ust"><input id="ad-${s.id}" maxlength="18" value="${kacis(s.ad)}" aria-label="Öğretilen şeyin adı"><button data-sil aria-label="${kacis(s.ad)} sil" style="padding:0 14px">Sil</button></div><div class="cub"><i style="width:${Math.round((son?.ol[s.id]||0)*100)}%"></i></div><div class="orn">${s.ornek.map((o,i)=>`<button data-o="${i}" title="Örneği sil" aria-label="${i+1}. örneği sil">${kucuk(o)}</button>`).join('')}</div><button class="ekle" data-ekle>Çizimi örnek olarak ekle</button></div>`).join('');$('#bOgret').classList.toggle('hazir',eski);$('#bOgret').textContent=eski?'Öğret (yeni örnekler var)':'Öğret';
 if(!son)$('#sonuc').textContent=!S.length?'Önce bir şeyin adını yaz, sonra birkaç kez çizip örnek ver.':'Bir şey çiz ve yapay zekâya göster.'}
function ogret(sessiz){const S=P.zeka.siniflar.filter(s=>s.ornek.length);if(!sessiz){if(S.length<2)return UYG.bildir('Ayırt etmeyi öğrenmesi için en az iki farklı şey gerekir.');const az=S.find(s=>s.ornek.length<3);if(az)return UYG.bildir(`“${az.ad}” için en az üç örnek çiz.`)}model=new ZEKA.Model();model.ogret(S);eski=false;zekaCiz();if(!sessiz&&JSON.stringify(P.karakterler).includes('"Z":"yok"')){P.karakterler=JSON.parse(JSON.stringify(P.karakterler).replaceAll('"Z":"yok"',`"Z":"${S[0].id}"`));UYG.degisti()}if(!sessiz)window.GOREV?.ogrendi();if(!sessiz)$('#sonuc').textContent=`Öğrendi: ${S.map(s=>s.ad).join(', ')}. Şimdi yeni bir çizimle dene.`}
$('#snflar').onclick=e=>{const kart=e.target.closest('.snf'),s=P.zeka.siniflar.find(q=>q.id===kart?.dataset.s);if(!s)return;const o=e.target.closest('[data-o]');
 if(o){UYG.gecmis();s.ornek.splice(+o.dataset.o,1)}else if(e.target.closest('[data-ekle]')){if(!ciz.length)return UYG.bildir('Önce çizim alanına çiz.');UYG.gecmis();s.ornek.push(ciz.map(({c,w,p})=>({c,w,p})));ciz=[];boya()}else if(e.target.closest('[data-sil]')){UYG.gecmis();P.zeka.siniflar=P.zeka.siniflar.filter(q=>q!==s)}else return;eski=true;zekaCiz();UYG.degisti()};
$('#snflar').addEventListener('change',e=>{const s=P.zeka.siniflar.find(q=>q.id===e.target.closest('.snf')?.dataset.s);if(s){s.ad=e.target.value.trim()||'adsız';UYG.degisti()}});
$('#bYeniS').onclick=()=>{if(P.zeka.siniflar.length>=6)return UYG.bildir('En çok altı şey öğretilebilir.');UYG.gecmis();const id='s'+Date.now().toString(36);P.zeka.siniflar.push({id,ad:'',ornek:[]});eski=true;zekaCiz();$('#ad-'+id).focus();UYG.degisti()};
$('#bOgret').onclick=()=>ogret();$('#bSil').onclick=()=>{ciz=[];boya()};
$('#bGoster').onclick=()=>{if(!ciz.length)return UYG.bildir('Önce çizim alanına çiz.');const s=model.sinif.length>1&&model.bak(ciz);if(!s)return UYG.bildir('Yapay zekâ henüz bir şey öğrenmedi. Örnek ekleyip Öğret’e bas.');const ad=P.zeka.siniflar.find(q=>q.id===s.id)?.ad;zekaCiz(s);$('#sonuc').textContent=ad?`Bu bir ${ad} olabilir. Yüzde ${s.emin} eminim.`:'Bunu tanıyamadım. Örneklerime benzemiyor.';if(!MOTOR.gordu({...s,id:ad?s.id:null}))UYG.bildir('Projede bu durum için blok yok. Bloklar bölümünden “yapay zekâ görünce” ekle.')};
function gorunum(g){gor=g;$('#duz').hidden=g!=='duz';$('#zek').hidden=g!=='zek';document.querySelectorAll('[data-gor]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gor===g));if(g==='zek'){W?.hideChaff();zekaCiz();boya()}else duzenleyici()}
$('#sekme').onclick=e=>{const b=e.target.closest('[data-gor]');if(b)gorunum(b.dataset.gor)};

new ResizeObserver(()=>{if(W&&!$('#duz').hidden)Blockly.svgResize(W)}).observe($('#duz'));
{const d=MOTOR.durdur;MOTOR.durdur=(...a)=>{window.KAYIT?.sus();return d.apply(MOTOR,a)}}
bicimle();UYG.panelYaz();
function hepsi(){UYG.kapat();sahneCiz();ogret(true);gorunum(gor);UYG.degisti()}
function basla(d){let p=null;try{p=d?.p?.v===2?denetle(d.p):denetle(JSON.parse(localStorage.getItem(ANAHTAR)))}catch{}window.P=p||tam({ad:'projem',...PROJE.bos.yap()});hepsi();document.fonts?.load('800 20px Nunito').then(()=>boya())}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({p:JSON.parse(paket())}));hot?.ready?hot.ready(basla):basla(hot?.data);
window.__test={PROJE,yukle:k=>{window.P=tam({ad:PROJE[k].ad,...PROJE[k].yap()});hepsi()}};
})();
