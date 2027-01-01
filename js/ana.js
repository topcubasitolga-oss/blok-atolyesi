/* Ana sayfa: çalışan örnek program, kaldığı yer, durak haritası, oyun sekmeleri */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=window.ANA,oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},kac=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---- Pars'ın programı ---- */
const pars=$('#pars'),soz=$('#soz'),ol=$('#prog'),yer=$('#yer'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dar=()=>innerWidth<900,ilkX=()=>innerWidth<560?50:dar()?72:50;let x=ilkX(),y=0,boy=1,sag=true,P=['sag','zipla','soyle','dans'],no=0;
const kare=k=>pars.style.backgroundPositionX=k/16*100+'%',koy=()=>{pars.style.left=x+'%';pars.style.transform=`translateY(${-y}px) scale(${boy})`;pars.classList.toggle('sol_',!sag);if(!soz.hidden){const r=pars.getBoundingClientRect();soz.style.bottom=r.height*.96+'px';const w=soz.offsetWidth/2+10;soz.style.left=Math.max(w,Math.min(innerWidth-w,r.left+r.width/2))+'px'}};
const sure=(ms,f,n)=>new Promise(r=>{const t0=performance.now();(function a(t){if(n!==no)return r(false);const q=Math.min(1,Math.max(0,(t-t0)/ms));f(q);koy();q<1?requestAnimationFrame(a):r(true)})(t0)});
const yuru=(yon,n)=>{const a=x,g=dar()?20:16,h=Math.max(14,Math.min(dar()?86:90,a+yon*g));sag=yon>0;return sure(1150,q=>{x=a+(h-a)*q;kare(4+Math.floor(q*16)%8)},n)};
const YAP={sag:n=>yuru(1,n),sol:n=>yuru(-1,n),zipla:n=>sure(760,q=>{y=Math.sin(q*Math.PI)*92;kare(12)},n).then(v=>(y=0,v)),soyle:async n=>{soz.textContent='Merhaba!';soz.hidden=false;const v=await sure(1500,q=>kare(q<.8?2+Math.floor(q*12)%2:0),n);soz.hidden=true;return v},dans:n=>sure(1500,q=>{kare(13+Math.floor(q*10)%4)},n),buyu:n=>{const a=boy,h=Math.min(1.45,a+.2);return sure(600,q=>boy=a+(h-a)*q,n)}};
const blok=(k,ek='')=>`<button class="b ${ek}" style="--r:${A.blok[k][1]}" data-k="${k}" title="${A.blok[k][0]}" aria-label="${A.blok[k][0]}${ek?', programdan çıkar':' bloğunu ekle'}">${A.blok[k][2]}</button>`;
const ciz=()=>{ol.innerHTML=`<li><span class="b" data-h>${A.basla}</span></li>`+P.map((k,i)=>`<li>${blok(k,'y').replace('data-k',`data-i="${i}" data-k`)}</li>`).join('')};
async function calis(){const n=++no;x=ilkX();y=0;boy=1;sag=true;soz.hidden=true;kare(0);koy();$('#bas span').textContent='Baştan';for(let i=0;i<P.length;i++){ol.querySelectorAll('.simdi').forEach(e=>e.classList.remove('simdi'));const b=ol.querySelector(`[data-i="${i}"]`);b?.classList.add('simdi');if(b)ol.scrollTo({left:b.offsetLeft-ol.offsetLeft-90,behavior:'smooth'});if(!await YAP[P[i]](n))return}ol.querySelectorAll('.simdi').forEach(e=>e.classList.remove('simdi'));kare(0);koy();$('#bas span').textContent='Başla'}
const dur=()=>{no++;y=0;soz.hidden=true;kare(0);koy();$('#bas span').textContent='Başla'};
ciz();koy();$('#tep').insertAdjacentHTML('beforeend',Object.keys(A.blok).map(k=>blok(k)).join(''));
$('#bas').onclick=calis;$('#tep').onclick=e=>{const k=e.target.closest('.b')?.dataset.k;if(!k)return;dur();if(P.length>=12)P.shift();P.push(k);ciz();ol.scrollLeft=ol.scrollWidth};
ol.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;dur();P.splice(+b.dataset.i,1);ciz()};
addEventListener('resize',koy);
/* göz kırpma; sayfa açılınca program bir kez kendiliğinden çalışır */
if(!az){setInterval(()=>{if($('#bas span').textContent==='Başla'&&document.visibilityState==='visible'){const n=no;kare(1);setTimeout(()=>n===no&&kare(0),140)}},3600);const im=new Image();im.onload=()=>setTimeout(()=>{if(!no&&scrollY<200)calis()},900);im.src='img/pars_serit.webp'}
/* ---- kaldığı yer ---- */
const O=oku('blok_ogr'),I=oku('blokyolculuk1')||{},Y=I.yildiz||{},bit=b=>Array.from({length:b.n},(_,g)=>!!Y[b.id+(g+1)]).filter(Boolean).length,bul=id=>A.b.find(b=>b.id===id),ogr=O?.jeton?O:null;
function kaldi(){const yol=A.b.filter(b=>!b.oyun),oy=A.b.filter(b=>b.oyun),t=yol.reduce((a,b)=>a+bit(b),0)+oy.reduce((a,b)=>a+bit(b),0),pr=!!localStorage.getItem('blokatolyesi2');
 for(const b of A.b){const n=bit(b);for(const e of $$(`[data-id="${b.id}"]`)){if(n&&e.matches('.dr a'))e.querySelector('em').textContent=n===b.n?'Bitti':`${n}/${b.n}`;if(n===b.n&&e.matches('.ign'))e.classList.add('ok');if(n&&e.matches('.oy'))e.querySelector('.ok_').textContent=n===b.n?'Oyunun hazır':`${b.n} adımın ${n} tanesi bitti`}}
 if(ogr){$('#girl').outerHTML=`<a class="kimim" id="girl" href="kodla.html#hesap" aria-label="Hesabım"><i>${kac([...ogr.takma][0]?.toLocaleUpperCase('tr'))}</i>${innerWidth>560?kac(ogr.takma):''}</a>`;$('#hesl').textContent='Projelerim';$('#hesl').href='kodla.html#projeler';$('.hsp').textContent='Hesabım';$('.hsp').href='kodla.html#hesap'}
 if(!t&&!ogr)return;
 const s=yol.find(b=>bit(b)<b.n),q=oy.find(b=>bit(b)&&bit(b)<b.n),od=(Array.isArray(ogr?.odev)?ogr.odev:[]).map(bul).filter(Boolean);
 $('#dev').hidden=false;$('#dev .ic').innerHTML=`<h2>${ogr?`Hoş geldin, ${kac(ogr.takma)}`:'Kaldığın yerden devam et'}</h2>${od.map(b=>`<a class="odv" href="kodla.html#oyun=${b.id}">${bit(b)===b.n?'Ödev bitti':'Ödevin'}: ${b.ad}, ${bit(b)}/${b.n}</a>`).join('')}${q?`<a href="kodla.html#oyun=${q.id}">${q.ad}, ${bit(q)+1}. adım</a>`:''}${pr?'<a href="kodla.html">Son projem</a>':''}${s?`<a class="d d1" href="kodla.html#gorev=${s.id}">${s.ad}, ${bit(s)+1}. görev</a>`:''}`}
kaldi();
/* ödev değişmiş olabilir: yalnızca sorulur, çocuğun ilerlemesi buradan gönderilmez */
if(ogr&&!ogr.tek)fetch(A.su+'/rest/v1/rpc/sinif_esitle',{method:'POST',headers:{apikey:A.an,'content-type':'application/json'},body:JSON.stringify({p_jeton:ogr.jeton,p_veri:null}),signal:AbortSignal.timeout?.(9000)}).then(r=>r.ok?r.json():null).then(r=>{if(r?.odev&&JSON.stringify(r.odev)!==JSON.stringify(ogr.odev)){ogr.odev=r.odev;ogr.sinif=r.sinif;localStorage.setItem('blok_ogr',JSON.stringify(ogr));kaldi()}}).catch(()=>{});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
/* ---- harita ---- */
const sec=id=>{for(const e of $$('.ign,.dr a'))e.classList.toggle('sec',e.dataset.id===id);const b=bul(id);$('#hres img').src=`img/ana/${id}.webp`;$('#hres figcaption').textContent=b.ad};
for(const e of $$('.ign,.dr a'))for(const o of['pointerenter','focus'])e.addEventListener(o,()=>sec(e.dataset.id));
/* ---- oyun sekmeleri ---- */
const sk=$$('.sv button'),ac=i=>{sk.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});$$('.oys').forEach((e,j)=>e.hidden=i!==j)};
sk.forEach((b,i)=>{b.onclick=()=>ac(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const j=(i+d+sk.length)%sk.length;ac(j);sk[j].focus()}}});
/* ---- sınıf kodu, menü ---- */
$('#sf').onsubmit=e=>{e.preventDefault();const k=$('#sk').value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(k)){$('#sf [role=alert]').textContent='Kod 6 harf ve rakamdan oluşur. Tahtadaki kodu bir daha kontrol et.';$('#sk').focus();return}location.href='kodla.html#s='+k};
$('#mn').addEventListener('click',e=>{if(e.target.closest('a'))$('#mn').open=false});addEventListener('pointerdown',e=>{if($('#mn').open&&!e.target.closest('#mn'))$('#mn').open=false});
})();
