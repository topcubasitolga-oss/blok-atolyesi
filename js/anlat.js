/* Sesli anlatım ve ses kaydı. Hazır sesler ses/ klasöründedir (js/sesler.js listesi); hazır sesi olmayan metni cihazın Türkçe sesi okur. */
(function(){
const $=s=>document.querySelector(s),VAR=new Set(window.SESLER||[]),KAY='blokanlat1';let calan=null,dugme=null,sira=0,oto;try{oto=localStorage.getItem(KAY)}catch{}
const trSes=()=>window.speechSynthesis?.getVoices().find(v=>/^tr/i.test(v.lang));
const isaret=b=>{dugme?.classList.remove('okuyor');dugme=b||null;dugme?.classList.add('okuyor')};
function dur(){sira++;if(calan){calan.pause();calan=null}window.speechSynthesis?.cancel();isaret()}
/* biter bitmez true, kesilirse ya da ses yoksa false */
function cal(id,metin){const ben=sira;return new Promise(r=>{
 if(VAR.has(id)){const a=calan=new Audio(`ses/${id}.mp3${location.protocol==="file:"?"":"?v=26"}`);a.onended=()=>r(ben===sira);a.onerror=()=>r(false);a.onpause=()=>a.ended||r(false);a.play().catch(()=>r(false));return}
 const v=trSes();if(!v||!metin)return r(false);const u=new SpeechSynthesisUtterance(metin);u.lang='tr-TR';u.voice=v;u.rate=.95;u.onend=()=>r(ben===sira);u.onerror=()=>r(false);speechSynthesis.speak(u)})}
const A=window.ANLAT={VAR,dur,otoMu:kucuk=>oto===null||oto===undefined?!!kucuk:oto==='1',otoYaz(v){oto=v?'1':'0';try{localStorage.setItem(KAY,oto)}catch{}},
 async oku(l,b){const ayni=b&&b===dugme;dur();if(ayni)return true;const ben=sira;isaret(b);let oldu=false;for(const[id,m]of l){if(ben!==sira)return oldu;oldu=await cal(id,m)||oldu}if(ben===sira)isaret();return oldu},
 okurMu:id=>VAR.has(id)||!!trSes(),
 /* hazır sesi olmayan metni cihazın Türkçe sesi okur */
 dugme:(id,buyuk,metin)=>VAR.has(id)||metin&&trSes()?`<button class="dinle ${buyuk?'':'kck'}" data-din="${id}" data-met="${UYG.kacis(metin||'')}" aria-label="Dinle">${BLOK.simge('hoparlor')}${buyuk?'<span>Dinle</span>':''}</button>`:''};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-din]');if(b){e.stopPropagation();A.oku([[b.dataset.din,b.dataset.met]],b)}},true);
document.addEventListener('change',e=>{if(e.target.matches?.('[data-oto]')){A.otoYaz(e.target.checked);if(!e.target.checked)dur()}});

/* ---- ses kaydı: kayıtlar projenin içinde (P.kayit) durur, hiçbir yere gönderilmez ---- */
const EN=10;let kay=null,kcal=null;
const sus=()=>{if(kcal){kcal.pause();kcal=null}};
const K=window.KAYIT={sus,cal(id){sus();const k=(P.kayit||[]).find(q=>q.id===id);if(!k)return 0;const a=kcal=new Audio(k.veri);a.play().catch(()=>{});return k.sn*1000+60},
 ac(bitti){dur();MOTOR.durdur();MOTOR.hazirla();const p=$('#perde');let akis=null,yeni=null,z=0,bas=0;
  const kapat=()=>{clearInterval(z);if(kay&&kay.state!=='inactive'){kay.onstop=null;kay.stop()}kay=null;akis?.getTracks().forEach(t=>t.stop());akis=null;sus();p.hidden=true};
  const ciz=hal=>{const l=P.kayit||[];p.innerHTML=`<div role="dialog" aria-label="Ses kaydet" class="kyt"><h2>Sesini kaydet</h2><button class="kmik ${hal==='kayit'?'acik':''}" data-r="mik" aria-label="${hal==='kayit'?'Kaydı bitir':'Kaydı başlat'}">${BLOK.simge(hal==='kayit'?'dur':'mikrofon')}</button><div class="kbar"><i></i></div><p>${hal==='kayit'?'Konuş! Bitince ortadaki kareye bas.':hal==='hazir'?'Beğendin mi? Beğenmediysen mikrofona bir daha bas.':`Mikrofona bas ve konuş. En çok ${EN} saniye.`}</p>${hal==='hazir'?`<div class="kd"><button data-r="dinle">Dinle</button><button class="ana" data-r="tamam">Bunu kullan</button></div>`:''}${l.length&&hal!=='kayit'?`<h3>Kayıtlarım</h3><ul class="kls">${l.map(k=>`<li><button data-r="cal" data-i="${k.id}">${BLOK.simge('hoparlor')}<span>${UYG.kacis(k.ad)}</span></button><button data-r="sil" data-i="${k.id}" aria-label="${UYG.kacis(k.ad)} kaydını sil">Sil</button></li>`).join('')}</ul>`:''}<button data-r="kapat" class="kkp">Kapat</button></div>`;p.hidden=false};
  const bitir=()=>{clearInterval(z);if(kay?.state==='recording')kay.stop()};
  p.onclick=async e=>{const b=e.target.closest('[data-r]');if(e.target===p||b?.dataset.r==='kapat')return kapat();if(!b)return;const r=b.dataset.r;
   if(r==='mik'){if(kay?.state==='recording')return bitir();sus();
    if((P.kayit||[]).length>=20)return UYG.bildir('En çok 20 kayıt olabilir. Önce birini sil.');
    try{akis=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(h){return UYG.bildir(h?.name==='NotFoundError'?'Bu cihazda mikrofon bulunamadı.':'Mikrofon kapalı. Tarayıcıda mikrofona izin vermen gerekiyor.')}
    if(p.hidden){akis.getTracks().forEach(t=>t.stop());return}
    const tur=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t)),par=[];kay=new MediaRecorder(akis,{...(tur&&{mimeType:tur}),audioBitsPerSecond:24000});kay.ondataavailable=v=>v.data.size&&par.push(v.data);
    kay.onstop=()=>{const sn=Math.min(EN+.5,(performance.now()-bas)/1000);akis?.getTracks().forEach(t=>t.stop());akis=null;const o=new FileReader;o.onload=()=>{if(p.hidden)return;yeni={veri:String(o.result).replace(/^data:(audio\/\w+)[^,]*,/,'data:$1;base64,'),sn:Math.round(sn*10)/10};if(sn<.4){yeni=null;ciz();return UYG.bildir('Çok kısa oldu, bir daha dene.')}ciz('hazir')};o.readAsDataURL(new Blob(par,{type:kay.mimeType}))};
    kay.start();bas=performance.now();ciz('kayit');z=setInterval(()=>{const g=(performance.now()-bas)/1000,i=p.querySelector('.kbar i');if(i)i.style.width=Math.min(100,g/EN*100)+'%';if(g>=EN)bitir()},100);return}
   if(r==='dinle'){sus();kcal=new Audio(yeni.veri);kcal.play();return}
   if(r==='cal'){K.cal(b.dataset.i);return}
   if(r==='sil'){UYG.gecmis();P.kayit=P.kayit.filter(k=>k.id!==b.dataset.i);UYG.degistirAlan(b.dataset.i,P.kayit[0]?.id||'yok');ciz();UYG.bildir('Kayıt silindi. Geri al düğmesi onu geri getirir.');return}
   if(r==='tamam'){UYG.gecmis();P.kayit??=[];let n=1;while(P.kayit.some(k=>k.ad==='sesim '+n))n++;const id='ses'+Date.now().toString(36);P.kayit.push({id,ad:'sesim '+n,...yeni});kapat();bitti?bitti(id):0;UYG.degistirAlan('yok',id);UYG.bildir('Kaydın hazır. Ses bölümündeki mikrofonlu blok onu çalar.')}};
  ciz()}};
})();
