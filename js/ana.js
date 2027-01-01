/* Ana sayfa: çalışan örnek program, kaldığı yer, oyun sekmeleri, sınıf kodu, teklif formu */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=window.ANA,oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},kac=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---- Pars'ın programı: bloklar 3B çizim, hepsi aynı açıdan; üst üste gelince tek yığın olur ---- */
const pars=$('#pars'),soz=$('#soz'),ol=$('#prog'),az=matchMedia('(prefers-reduced-motion:reduce)').matches,ILK=24,EN=5;
let x=ILK,y=0,boy=1,sag=true,P=['sag','zipla','soyle','dans'],no=0;
ol.style.setProperty('--adim',A.adim);
const kare=k=>pars.style.backgroundPositionX=k/16*100+'%';
const koy=()=>{pars.style.left=x+'%';pars.style.transform=`translateY(${-y}px) scale(${boy})`;pars.classList.toggle('sol_',!sag);if(!soz.hidden){soz.style.left=Math.max(24,Math.min(76,x))+'%';soz.style.bottom=pars.offsetHeight*boy*.97+y+'px'}};
const sure=(ms,f,n)=>new Promise(r=>{const t0=performance.now();(function a(t){if(n!==no)return r(false);const q=Math.min(1,Math.max(0,(t-t0)/ms));f(q);koy();q<1?requestAnimationFrame(a):r(true)})(t0)});
const yuru=(yon,n)=>{const a=x,h=Math.max(14,Math.min(86,a+yon*19));sag=yon>0;return sure(1150,q=>{x=a+(h-a)*q;kare(4+Math.floor(q*16)%8)},n)};
const YAP={sag:n=>yuru(1,n),sol:n=>yuru(-1,n),zipla:n=>sure(760,q=>{y=Math.sin(q*Math.PI)*pars.offsetHeight*.5;kare(12)},n).then(v=>(y=0,v)),soyle:async n=>{soz.textContent='Merhaba!';soz.hidden=false;const v=await sure(1500,q=>kare(q<.8?2+Math.floor(q*12)%2:0),n);soz.hidden=true;return v},dans:n=>sure(1500,q=>{kare(13+Math.floor(q*10)%4)},n),buyu:n=>{const a=boy,h=Math.min(1.4,a+.18);return sure(600,q=>boy=a+(h-a)*q,n)}};
const res=k=>{const[w,h]=k==='hat'?A.hat:A.blok[k].slice(1);return`<img src="img/ana/v_b_${k}.webp" alt="" width="${w}" height="${h}">`};
const ciz=()=>{ol.innerHTML=`<li style="z-index:40">${res('hat')}<span class="gz">Başla’ya basılınca</span></li>`+P.map((k,i)=>`<li style="z-index:${39-i}" data-i="${i}">${res(k)}<button class="cik" data-i="${i}" style="width:calc(${A.blok[k][1]-24}px*var(--k))" aria-label="${A.blok[k][0]}: programdan çıkar" title="Programdan çıkar"></button></li>`).join('')};
const ad=t=>$('#bas span').textContent=t,simdi=i=>{ol.querySelectorAll('.simdi').forEach(e=>e.classList.remove('simdi'));if(i!=null)ol.querySelector(`li[data-i="${i}"]`)?.classList.add('simdi')};
async function calis(){const n=++no;x=ILK;y=0;boy=1;sag=true;soz.hidden=true;kare(0);koy();ad('Baştan');for(let i=0;i<P.length;i++){simdi(i);if(!await YAP[P[i]](n))return}simdi();kare(0);koy();ad('Başla')}
const dur=()=>{no++;y=0;soz.hidden=true;simdi();kare(0);koy();ad('Başla')};
ciz();koy();$('#tep').innerHTML=Object.keys(A.blok).map(k=>`<button class="bk" data-k="${k}" aria-label="${A.blok[k][0]} bloğunu ekle">${res(k)}</button>`).join('');
$('#bas').onclick=calis;$('#tep').onclick=e=>{const k=e.target.closest('.bk')?.dataset.k;if(!k)return;dur();if(P.length>=EN)P.shift();P.push(k);ciz()};
ol.onclick=e=>{const b=e.target.closest('.cik');if(!b)return;dur();P.splice(+b.dataset.i,1);ciz()};
addEventListener('resize',koy);
/* göz kırpma; bölüm ekrana gelince program bir kez kendiliğinden çalışır */
if(!az){setInterval(()=>{if($('#bas span').textContent==='Başla'&&document.visibilityState==='visible'){const n=no;kare(1);setTimeout(()=>n===no&&kare(0),140)}},3600);
 if('IntersectionObserver'in window){const io=new IntersectionObserver(g=>{if(g[0].isIntersecting){io.disconnect();if(!no)calis()}},{threshold:.55});io.observe($('.sah'))}}
/* ---- kaldığı yer ---- */
const O=oku('blok_ogr'),I=oku('blokyolculuk1')||{},Y=I.yildiz||{},bit=b=>Array.from({length:b.n},(_,g)=>!!Y[b.id+(g+1)]).filter(Boolean).length,bul=id=>A.b.find(b=>b.id===id),ogr=O?.jeton?O:null;
function kaldi(){const yol=A.b.filter(b=>!b.oyun),oy=A.b.filter(b=>b.oyun),t=yol.reduce((a,b)=>a+bit(b),0)+oy.reduce((a,b)=>a+bit(b),0),pr=!!localStorage.getItem('blokatolyesi2');
 for(const b of A.b){const n=bit(b);for(const e of $$(`[data-id="${b.id}"]`)){if(n&&e.matches('.dr a'))e.querySelector('em').textContent=n===b.n?'Bitti':`${n}/${b.n}`;if(n&&e.matches('.oy'))e.querySelector('.ok_').textContent=n===b.n?'Oyunun hazır':`${b.n} adımın ${n} tanesi bitti`}}
 if(ogr){$('#girl').outerHTML=`<a class="kimim" id="girl" href="kodla.html#hesap" aria-label="Hesabım"><i>${kac([...ogr.takma][0]?.toLocaleUpperCase('tr'))}</i>${innerWidth>560?kac(ogr.takma):''}</a>`;$('#hesl').textContent='Hesabım';$('#hesl').href='kodla.html#hesap';$('.hsp').textContent='Hesabım';$('.hsp').href='kodla.html#hesap'}
 if(!t&&!ogr)return;
 const s=yol.find(b=>bit(b)<b.n),q=oy.find(b=>bit(b)&&bit(b)<b.n),od=(Array.isArray(ogr?.odev)?ogr.odev:[]).map(bul).filter(Boolean);
 $('#dev').hidden=false;$('#dev .ic').innerHTML=`<h2>${ogr?`Hoş geldin, ${kac(ogr.takma)}`:'Kaldığın yerden devam et'}</h2>${od.map(b=>`<a class="odv" href="kodla.html#oyun=${b.id}">${bit(b)===b.n?'Ödev bitti':'Ödevin'}: ${b.ad}, ${bit(b)}/${b.n}</a>`).join('')}${q?`<a href="kodla.html#oyun=${q.id}">${q.ad}, ${bit(q)+1}. adım</a>`:''}${pr?'<a href="kodla.html">Son projem</a>':''}${s?`<a class="d d1" href="kodla.html#gorev=${s.id}">${s.ad}, ${bit(s)+1}. görev</a>`:''}`}
kaldi();
/* ödev değişmiş olabilir: yalnızca sorulur, çocuğun ilerlemesi buradan gönderilmez */
if(ogr&&!ogr.tek)fetch(A.su+'/rest/v1/rpc/sinif_esitle',{method:'POST',headers:{apikey:A.an,'content-type':'application/json'},body:JSON.stringify({p_jeton:ogr.jeton,p_veri:null}),signal:AbortSignal.timeout?.(9000)}).then(r=>r.ok?r.json():null).then(r=>{if(r?.odev&&JSON.stringify(r.odev)!==JSON.stringify(ogr.odev)){ogr.odev=r.odev;ogr.sinif=r.sinif;localStorage.setItem('blok_ogr',JSON.stringify(ogr));kaldi()}}).catch(()=>{});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
/* ---- oyun sekmeleri ---- */
const sk=$$('.sv button'),ac=i=>{sk.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});$$('.oys').forEach((e,j)=>e.hidden=i!==j)};
sk.forEach((b,i)=>{b.onclick=()=>ac(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const j=(i+d+sk.length)%sk.length;ac(j);sk[j].focus()}}});
/* ---- sınıf kodu, menü ---- */
$('#sf').onsubmit=e=>{e.preventDefault();const k=$('#sk').value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(k)){$('#sf [role=alert]').textContent='Kod 6 harf ve rakamdan oluşur. Tahtadaki kodu bir daha kontrol et.';$('#sk').focus();return}location.href='kodla.html#s='+k};
$('#mn').addEventListener('click',e=>{if(e.target.closest('a'))$('#mn').open=false});addEventListener('pointerdown',e=>{if($('#mn').open&&!e.target.closest('#mn'))$('#mn').open=false});
/* ---- teklif formu: başvuru yalnızca kaydedilir, dışarıdan okunamaz ---- */
const tf=$('#teklif'),dm=tf.querySelector('[role=status]'),tb=tf.querySelector('button'),de=(c,t)=>{dm.className=c;dm.textContent=t};
tf.onsubmit=async e=>{e.preventDefault();const f=new FormData(tf),g=k=>String(f.get(k)||'').trim(),il=g('iletisim');de('','');
 if(g('web'))return de('tamam','Başvurunuz alındı, teşekkür ederiz.');
 if(g('kurum').length<2)return de('hata','Kurumunuzun adını yazın.'),$('#f1').focus();
 if(g('ad').length<2)return de('hata','Adınızı yazın.'),$('#f2').focus();
 if(!(/@.+\./.test(il)||(il.match(/\d/g)||[]).length>=7))return de('hata','Size ulaşabileceğimiz bir telefon numarası ya da e-posta adresi yazın.'),$('#f3').focus();
 tb.disabled=true;tb.textContent='Gönderiliyor';
 try{const r=await fetch(A.su+'/rest/v1/rpc/teklif_gonder',{method:'POST',headers:{apikey:A.an,'content-type':'application/json'},body:JSON.stringify({p_kurum:g('kurum'),p_ad:g('ad'),p_iletisim:il,p_ogrenci:g('ogrenci')}),signal:AbortSignal.timeout?.(12000)});
  if(!r.ok)throw new Error((await r.json().catch(()=>({}))).message||'sunucu');
  tf.reset();de('tamam','Başvurunuz alındı, teşekkür ederiz. TT Robotics sizinle iletişime geçecek.')}
 catch(h){de('hata',/cok/.test(h.message)?'Şu anda çok başvuru var. Biraz sonra yeniden deneyin.':/iletisim|eksik/.test(h.message)?'Bilgileri kontrol edip yeniden deneyin.':'Gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.')}
 finally{tb.disabled=false;tb.textContent='Teklif iste'}};
})();
