/* 81 İl (Türkiye Pasaportu) sayfası: harita, bölgeler, duraklar ve damga defteri.
   İlerleme kod sayfasının kaydından (blokyolculuk1) okunur; bu sayfa yalnızca "bütün duraklar açık" seçimini yazar. */
(function(){
const $=s=>document.querySelector(s),P=window.PAS,H=window.IL_HARITA,KAY='blokyolculuk1';
const oku=(k,y)=>{try{return JSON.parse(localStorage.getItem(k))??y}catch{return y}};
let I=oku(KAY,{})||{};const yz=()=>I.yildiz||{};
const kac=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),iki=p=>String(p).padStart(2,'0');
const KILIT='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const yayinda=id=>P.YAYIN.includes(id)&&!!P.BOLUM[id],bolge=id=>H.bolge.find(b=>b.id===id);
const ilBitti=p=>P.ilBitti(p,yz()),durakBitti=d=>P.durakBitti(d,yz()),bolgeSay=b=>b.iller.filter(ilBitti).length;
const baslandi=d=>d.g.some((_,g)=>yz()[d.id+(g+1)]);
/* kod sayfasındaki kuralın aynısı: ücretli il kilitliyse açılmaz; değilse bölge içinde sırayla açılır */
const durakAcik=(L,n)=>!P.kilitli(L[n])&&(!!I.acik||n===0||durakBitti(L[n-1])||baslandi(L[n]));
const finalDurak=id=>{const f=P.FINAL[id];return f&&{...f,pas:id,g:Array.from({length:f.n})}};
const finalAcik=id=>{const f=finalDurak(id),L=P.BOLUM[id].duraklar;return!!f&&!P.kilitli(f)&&(!!I.acik||durakBitti(L.at(-1))||baslandi(f))};
let secili=P.YAYIN[0];

/* sıradaki iş: ilk bitmemiş açık durak, hepsi bittiyse bölge finali */
function siradaki(){for(const id of P.YAYIN){if(!yayinda(id))continue;const L=P.BOLUM[id].duraklar;
  for(let n=0;n<L.length;n++){if(durakBitti(L[n]))continue;if(durakAcik(L,n))return{id,d:L[n]};if(P.kilitli(L[n]))return{id,kilit:L[n]};break}
  const f=finalDurak(id);if(f&&L.every(durakBitti)&&!durakBitti(f)&&finalAcik(id))return{id,f}}return null}

function ozet(){const n=Object.keys(H.il).filter(ilBitti).length,s=siradaki(),a=$('#devam');
 $('#sayi').textContent=n;$('#halka').style.setProperty('--y',n/81*100);
 $('#oz1').textContent=n===0?'Yolculuk başlıyor':n===81?'Türkiye tamam!':n+' ilin damgası sende';
 $('#oz2').textContent=s?.d?`Sırada: ${iki(s.d.plaka)} ${s.d.il}, ${s.d.yer}.`:s?.f?`Bölge finali açıldı: ${s.f.yer}.`:s?.kilit?`Sıradaki durak (${s.kilit.il}) kurum lisansıyla açılır.`:n?'Açık duraklarını bitirdin. Yeni bölgeler hazırlanıyor.':'Bir ilin görevlerini bitirince o ilin damgası pasaportuna basılır.';
 if(s&&!s.kilit){a.href='kodla.html#gorev='+(s.d||s.f).id;a.textContent=s.f?'Bölge finalini aç':(Object.keys(yz()).some(k=>P.YAYIN.some(b=>P.BOLUM[b].duraklar.some(d=>k.startsWith(d.id))))?'Devam et: ':'Başla: ')+s.d.il}
 else{a.href='#bolge';a.textContent='Bölgelere bak'}}

function harita(){const h=$('#hrt');h.querySelectorAll('button,i').forEach(e=>e.remove());
 for(const p of Object.keys(H.il))if(ilBitti(p)){const il=H.il[p],i=document.createElement('i');i.style.left=il.x/4.8+'%';i.style.top=il.y/3.6+'%';h.append(i)}
 for(const b of H.bolge){const e=document.createElement('button');e.type='button';e.style.left=b.x/4.8+'%';e.style.top=b.y/3.6+'%';e.style.width=5+b.ad.length*1.35+'%';
  e.setAttribute('aria-pressed',b.id===secili);e.setAttribute('aria-label',`${b.ad} bölgesi, ${yayinda(b.id)?bolgeSay(b)+' / '+b.iller.length+' il':'hazırlanıyor'}`);e.onclick=()=>{sec(b.id);$('#bolge').scrollIntoView()};h.append(e)}}

function sekmeler(){$('#sek').innerHTML=H.bolge.map(b=>`<button type="button" role="tab" id="s-${b.id}" aria-selected="${b.id===secili}" aria-controls="panel" data-b="${b.id}" style="--r:${b.renk}"><i></i><span><b>${kac(b.ad)}</b><small>${yayinda(b.id)?`${bolgeSay(b)} / ${b.iller.length} il`:'Hazırlanıyor'}</small></span></button>`).join('');
 $('#sek').onclick=v=>{const q=v.target.closest('[data-b]');if(q)sec(q.dataset.b)}}

const pipler=d=>`<div class="gr" aria-label="Görevler">${d.g.map((_,g)=>{const y=yz()[d.id+(g+1)];return`<i class="${y?'ok':''}">${y?'★'.repeat(y):g+1}</i>`}).join('')}</div>`;
function durakKart(L,n){const d=L[n],bt=durakBitti(d),ac=durakAcik(L,n),kl=P.kilitli(d),bs=baslandi(d),yol='kodla.html#gorev='+d.id;
 return`<li class="dk ${bt?'bitti':''} ${ac?'':'kpl'}"><${ac?`a href="${yol}" tabindex="-1" aria-hidden="true"`:'span'} class="dk-r"><img src="img/pas/${d.sah||d.id}.webp" alt="" loading="lazy" width="560" height="420"><img class="dmg" src="img/il/${iki(d.plaka)}.webp" alt="" loading="lazy" width="200" height="200"></${ac?'a':'span'}>
 <div class="dk-m"><small>${n+1}. durak · ${iki(d.plaka)} ${kac(d.il)}${bt?'<span class="gz">, damgası basıldı</span>':''}</small><h3>${kac(d.yer)}</h3><p>${kac(d.ad)}: ${kac(d.konu.toLocaleLowerCase('tr'))}</p>${pipler(d)}
 ${ac?`<a class="d ${bt?'d3':'d1'}" href="${yol}">${bt?'Yeniden oyna':bs?'Devam et':'Başla'}</a>`:kl?`<span class="kl">${KILIT}<span>Kurum lisansıyla açılır. <a href="index.html#teklif">Teklif alın</a></span></span>`:`<span class="kl">${KILIT}Önceki durak bitince açılır</span>`}</div></li>`}
function finalKart(id){const f=finalDurak(id);if(!f)return'';const ac=finalAcik(id),bt=durakBitti(f),kl=P.kilitli(f),yol='kodla.html#gorev='+f.id;
 return`<li class="dk fin ${bt?'bitti':''}"><span class="dk-r"><img src="img/pas/kizkulesi.webp" alt="" loading="lazy" width="560" height="420"><span class="spr" style="background-image:url(img/${f.kar}_serit.webp);background-position:75% 0"></span></span>
 <div class="dk-m"><small>Bölge finali · oyun</small><h3>${kac(f.yer)}</h3><p>${kac(f.ozet)}</p>${pipler(f)}
 ${ac?`<a class="d d1" href="${yol}">${bt?'Yeniden oyna':baslandi(f)?'Devam et':'Oyunu yap'}</a>`:kl?`<span class="kl">${KILIT}<span>Kurum lisansıyla açılır. <a href="index.html#teklif">Teklif alın</a></span></span>`:`<span class="kl">${KILIT}Bölgenin bütün durakları bitince açılır</span>`}</div></li>`}

function panel(){const b=bolge(secili),e=$('#panel'),pl=P.PLAN[b.id]||['',''];e.setAttribute('role','tabpanel');e.setAttribute('aria-labelledby','s-'+b.id);e.style.setProperty('--r',b.renk);
 if(!yayinda(b.id)){e.innerHTML=`<div class="hzr"><b>${kac(b.ad)} hazırlanıyor.</b> Bu bölgede ${kac(pl[0])} eşlik edecek; konu: ${kac(pl[1].toLocaleLowerCase('tr'))}. ${b.iller.length} il var.</div>`;return}
 const B=P.BOLUM[b.id],L=B.duraklar,ana=b.iller.filter(p=>P.ANA[p]);
 e.innerHTML=`<div class="anl"><div class="anl-k"><div class="spr" id="spr" role="img" aria-label="${kac(pl[0])}" style="background-image:url(img/${B.anlatan}_serit.webp)"></div>
  <div><h2><small>${kac(b.ad)} · ${bolgeSay(b)} / ${b.iller.length} il</small>${kac(pl[0])} ile ${kac(B.konu.toLocaleLowerCase('tr'))}</h2><p class="soz">${kac(B.giris)}</p><p class="on">Başlamadan önce: ${kac(B.onKosul.replace(/ bitmiş olmalı\.$/,' bitmiş olursa kolay gelir.'))}</p></div></div>
  <div class="anl-h"><img src="img/pas/${b.sahne}.webp" alt="${kac(b.ad)} bölgesinin illeri" loading="lazy" width="1120" height="840"></div></div>
 <ol class="drk">${L.map((_,n)=>durakKart(L,n)).join('')}${finalKart(b.id)}</ol>
 ${ana.length?`<p class="anail"><span>Bu illerin durağı Yolculuk’ta:</span>${ana.map(p=>`<a class="${ilBitti(p)?'bitti':''}" href="kodla.html#gorev=${P.ANA[p][0]}"><img src="img/il/${iki(p)}.webp" alt="" loading="lazy" width="200" height="200">${iki(p)} ${kac(H.il[p].ad)} · ${kac(P.ANA[p][2])}</a>`).join('')}</p>`:''}
 <label class="ogr"><input type="checkbox" id="hAcik" ${I.acik?'checked':''}> Bütün duraklar açık (öğretmen)</label>`;
 $('#hAcik').onchange=v=>{const k=oku(KAY,{})||{};k.acik=v.target.checked;try{localStorage.setItem(KAY,JSON.stringify(k))}catch{}I=k;ciz()};
 const h=e.querySelector('.anl-h');for(const p of b.iller)if(ilBitti(p)){const il=H.il[p],i=document.createElement('i');i.style.cssText=`position:absolute;translate:-50% -50%;left:${il.bx/4.8}%;top:${(il.by-9)/3.6}%;width:3.4%;aspect-ratio:1;border-radius:50%;background:var(--damga);box-shadow:0 0 0 2px #fff`;h.append(i)}}

function defter(){$('#dft').innerHTML=H.bolge.map(b=>`<div class="dft-g" style="--r:${b.renk}"><h3><i></i>${kac(b.ad)}<span>${bolgeSay(b)} / ${b.iller.length}</span></h3><ul>${[...b.iller].sort((x,y)=>x-y).map(p=>`<li class="${ilBitti(p)?'var':''}" style="--a:${(p*37)%13-6}deg"><img src="img/il/${iki(p)}.webp" alt="${iki(p)} ${kac(H.il[p].ad)}${ilBitti(p)?', damgası basıldı':', damgası yok'}" title="${iki(p)} ${kac(H.il[p].ad)}" loading="lazy" width="200" height="200"></li>`).join('')}</ul></div>`).join('')}

function sec(id,sessiz){if(!bolge(id))return;secili=id;if(!sessiz)history.replaceState(null,'','#'+id);sekmeler();panel();harita()}
function ciz(){ozet();sekmeler();panel();harita();defter()}

/* kod sayfasından dönüş: #bolge/neden/durak */
function bildir(m){const b=$('#bil');b.querySelector('span').textContent=m;b.hidden=false;b.querySelector('button').onclick=()=>b.hidden=true}
function kutla(d){const s0=siradaki(),s=s0&&!s0.kilit?s0:null,k=$('#kut');k.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="kutB"><img src="img/il/${iki(d.plaka)}.webp" alt="" width="200" height="200"><h2 id="kutB">${iki(d.plaka)} ${kac(d.il)} damgan basıldı!</h2><p>${kac(d.yer)} durağını bitirdin.</p><div class="ds">${s?`<a class="d d1" href="kodla.html#gorev=${(s.d||s.f).id}">${s.f?'Bölge finalini aç':'Sıradaki: '+kac(s.d.il)}</a>`:''}<button type="button" class="d d3">Pasaportuma bak</button></div></div>`;
 k.hidden=false;const kapat=()=>{k.hidden=true;document.removeEventListener('keydown',esc)},esc=v=>v.key==='Escape'&&kapat();k.querySelector('button').onclick=kapat;k.onclick=v=>{if(v.target===k)kapat()};/* süslü parantez şart: false dönerse bağlantının tıklaması iptal olur */document.addEventListener('keydown',esc);(k.querySelector('a')||k.querySelector('button')).focus()}
function gelis(){const[b,neden,id]=decodeURIComponent(location.hash.slice(1)).split('/');if(bolge(b))secili=b;if(!neden)return;history.replaceState(null,'','#'+secili);
 const d=yayinda(secili)&&[...P.BOLUM[secili].duraklar,finalDurak(secili)].find(d=>d&&d.id===id);if(!d)return;
 if(neden==='kilit')bildir(`${d.il||d.yer} kilitli. Bu bölüm kurum lisansıyla açılır.`);else if(neden==='sira')bildir(d.plaka?`${d.il} durağı, bir önceki durak bitince açılır.`:`${d.yer}, bölgenin bütün durakları bitince açılır.`);else if(neden==='damga'&&d.plaka&&durakBitti(d))return d}

/* giriş yapmış çocuğun adı (ana sayfadaki gibi) */
const O=oku('blok_ogr',null);if(O?.jeton&&O.takma){const a=$('#girl');a.className='kimim';a.href='kodla.html#hesap';a.innerHTML=`<i>${kac([...O.takma][0].toLocaleUpperCase('tr'))}</i><span>${kac(O.takma)}</span>`}
const damga=gelis();ciz();if(damga)kutla(damga);
addEventListener('hashchange',()=>{const b=location.hash.slice(1).split('/')[0];if(bolge(b)&&b!==secili)sec(b,1)});
addEventListener('pageshow',v=>{if(v.persisted){I=oku(KAY,{})||{};ciz()}});
/* anlatıcı arada göz kırpar */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const s=$('#spr');if(!s)return;s.style.backgroundPositionX='6.25%';setTimeout(()=>s.style.backgroundPositionX='0%',150)},3600);
})();
