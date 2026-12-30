/* Blokları çalıştıran motor. Üç seviye de aynı blok verisini kullandığı için tek motor yeter. */
(function(){
const ADIM=40,KAR_W=96; const M={calisiyor:false,sayac:{},liste:{},kes:{},gizli:new Set,gorulen:null,emin:0,tur:0,hiz:1,aktif:new Map()};
const D={}; // karakter id -> anlık durum
let ses;const ac=()=>{ses??=new (window.AudioContext||webkitAudioContext)();if(ses.state==='suspended')ses.resume();return ses};
let ana_,yon_;const cikis=a=>{if(!ana_){ana_=a.createGain();yon_=a.createStereoPanner?.();yon_?ana_.connect(yon_).connect(a.destination):ana_.connect(a.destination)}ana_.gain.value=M.duzey??1;if(yon_)yon_.pan.value=M.pan||0;return ana_},sustur=()=>{window.CALGI?.dur();ana_?.disconnect();yon_?.disconnect();ana_=null;window.KAYIT?.sus?.()};
function ton(f,t0,s,tip='triangle',v=.25){const a=ac(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=tip;f*=M.ince||1;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+s);o.connect(g).connect(cikis(a));o.start(t);o.stop(t+s);return o}
function hisir(t0,s,v,fr){const a=ac(),b=a.createBuffer(1,a.sampleRate*s,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;const n=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();n.buffer=b;f.type='bandpass';f.frequency.value=fr;g.gain.value=v;n.connect(f).connect(g).connect(cikis(a));n.start(a.currentTime+t0)}
const SES={
 davul(){[0,.3,.45,.75].forEach((t,i)=>{const o=ton(i%2?170:110,t,.25,'sine',.6);o.frequency.exponentialRampToValueAtTime(45,ac().currentTime+t+.2);hisir(t,.06,.3,i%2?2500:700)});return 1000},
 zil(){[1568,2093,2637].forEach((f,i)=>ton(f,i*.09,.9,'sine',.16));return 800},
 baglama(){[294,330,349,440,392,349,330,294].forEach((f,i)=>{ton(f,i*.16,.35,'sawtooth',.09);ton(f*2,i*.16,.2,'triangle',.07)});return 1450},
 kaval(){[[587,.3],[659,.3],[698,.45],[659,.25],[587,.6]].reduce((t,[f,s])=>{ton(f,t,s*1.2,'sine',.2);return t+s*.9},0);return 1750},
 alkis(){for(let i=0;i<14;i++)hisir(i*.08+Math.random()*.04,.07,.5,1300+Math.random()*900);return 1250},
 korna(){[0,.32].forEach(t=>{ton(349,t,.26,'square',.1);ton(440,t,.26,'square',.1)});return 700},
 pat(){hisir(0,.14,1.6,900);const o=ton(520,0,.12,'sine',.4);o.frequency.exponentialRampToValueAtTime(90,ac().currentTime+.1);return 160},
 ham(){[0,.13].forEach(t=>{hisir(t,.07,1.1,1800);ton(190,t,.08,'square',.12)});return 300},
 hop(){const o=ton(300,0,.28,'sine',.25);o.frequency.exponentialRampToValueAtTime(900,ac().currentTime+.2);return 250}};
class Dur extends Error{}
/* hızlı kipte kısa beklemeler atlanır, ekran arada bir tazelenir */
let adimSay=0;const sn=(ms,t)=>M.turbo&&ms<46&&++adimSay%400?(t.tur===M.tur?Promise.resolve():Promise.reject(new Dur)):new Promise((r,j)=>setTimeout(()=>t.tur===M.tur?r():j(new Dur),ms*M.hiz));
/* sayı işleri beklemeden biter; arka arkaya çok olursa ekrana sıra verilir. Tekrar blokları her turda zaten bekler */
let kisaSay=0;const kisa=t=>t.tur!==M.tur?Promise.reject(new Dur):++kisaSay%60?Promise.resolve():sn(4,t);
function gecis(ms,f,t){return new Promise((r,j)=>{const b=performance.now();(function k(){if(t.tur!==M.tur)return j(new Dur);const u=Math.min(1,(performance.now()-b)/(ms*M.hiz));f(u);u<1?requestAnimationFrame(k):r()})()})}
const kis=(v,a,b)=>Math.max(a,Math.min(b,v));
const durum=k=>({x:k.x,y:k.y,olcek:k.boy||1,aci:+k.aci||0,gor:true,yon:1,zip:0,soz:'',hal:'',bas:0,hiz:1,kos:k.kos,kar:k.kar,kosl:k.kosl,deg:new Set()});
/* ikizler (klonlar): her birinin kendi durumu vardır, kodu asıl karakterinkidir */
const KL=new Map(),ana=id=>KL.get(id)||id,kisi=id=>P.karakterler.find(k=>k.id===ana(id)),ikizleri=k=>[k,...[...KL].filter(([,a])=>a===k).map(([i])=>i)];let klNo=0,cer=null;
function klonSil(id){KL.delete(id);delete D[id];document.getElementById('kr-'+id)?.remove();document.getElementById('sz-'+id)?.remove()}
function klonla(id,k){if(KL.size>=60||!D[k])return;const y=ana(k)+'--'+(++klNo);KL.set(y,ana(k));for(const v in M.sayac)if(v.startsWith(k+'|'))M.sayac[y+v.slice(k.length)]=M.sayac[v];D[y]={...D[k],deg:new Set(),soz:'',hal:'',zip:0,kare:undefined,son:null};const S=document.getElementById('sahne');S.insertAdjacentHTML('beforeend',`<div class="krk" id="kr-${y}" data-k="${ana(k)}" data-kl="${y}"><div>${CIZIM.kar(D[y].kar)}</div></div><div class="soz" id="sz-${y}" hidden></div>`);ciz(y);olay('o_klon',undefined,y)}
function ilkDurum(){for(const k of [...KL.keys()])klonSil(k);for(const k in D)delete D[k];P.karakterler.forEach(k=>D[k.id]=durum(k))}
const T=s=>s.kosl?.length?{nesne:1,serit:s.kosl.length,cizim:1}:CIZIM.karakterler[s.kar]||{},alan=()=>CIZIM.sahneler[M.sahne]?.alan||[40,320];
/* kostüm karesi: canlılarda yürüme kareleri, nesnelerde bütün kareler */
function kostum(s,e){const t=T(s);if(!t.serit)return'';if(t.cizim){const r=s.kosl[(s.kos||0)%t.serit];if(s.resl!==r&&RES[r]){s.resl=r;const g=e.querySelector('.govde');if(g)g.innerHTML=(RES[r].kon?`<image href="${RES[r].kon}" width="200" height="212"/>`:'')+`<image href="${RES[r].veri}" width="200" height="212"/>`}return''}const v=t.nesne?(s.kos||0)%t.serit:s.kos===undefined?0:4+s.kos%8;if(s.kare!==v){s.kare=v;e.querySelector('.kareler').style.setProperty('--k',v)}return!t.nesne&&s.kos!==undefined&&!s.hal&&!s.zip&&!s.soz?' kst':''}
function ciz(id){const s=D[id],e=document.getElementById('kr-'+id);if(!s||!e)return;e.style.left=s.x/4.8+'%';e.style.top=(s.y-s.zip)/3.6+'%';e.style.width=KAR_W*s.olcek/4.8+'%';const et=s.etki||{};e.style.opacity=s.gor?1-Math.max(0,Math.min(100,(s.saydam||0)+(et.saydam||0)))/100:M.calisiyor?0:.35;e.style.zIndex=s.one||'';const rk=((s.renk||0)+(et.renk||0)*1.8)+'|'+(et.parlak||0);if(rk!==s.renkC){s.renkC=rk;const[a,p]=rk.split('|').map(Number);e.firstElementChild.style.filter=a||p?`hue-rotate(${a}deg) brightness(${Math.max(0,1+p/100)})`:''}EK.etki(s,e);kalem(s);e.className='krk '+(s.zip>0&&!s.hal?'zipla':s.hal)+(s.soz?' konus':'')+kostum(s,e);
 e.firstElementChild.style.transform=`rotate(${s.aci}deg) scaleX(${s.yon})`;
 window.GOREV?.konum(id);const b=document.getElementById('sz-'+id);b.hidden=!s.soz||!s.gor;if(s.soz){b.textContent=s.soz;b.style.left=kis(s.x/4.8,17,83)+'%';b.style.bottom=kis(100-(s.y-s.zip-60*s.olcek)/3.6,8,78)+'%'}}
/* kalem: karakterlerin arkasındaki saydam çizim katmanı */
let kat=null;function katman(){if(!kat?.isConnected){kat=document.createElement('canvas');kat.width=960;kat.height=720;kat.id='kalem';document.getElementById('sahne').prepend(kat);M.katK=Object.assign(document.createElement('canvas'),{width:480,height:360}).getContext('2d')}return kat.getContext('2d')}
function kalemSil(){kat?.getContext('2d').clearRect(0,0,960,720);M.katK?.clearRect(0,0,480,360)}
function kalem(s){if(!s.kalem){s.son=null;return}const X=s.x*2,Y=(s.y-s.zip)*2;if(!s.son){s.son=[X,Y];return}if(Math.hypot(X-s.son[0],Y-s.son[1])<.5)return;const c=katman();for(const[q,o]of[[c,1],[M.katK,.5]]){q.globalAlpha=1-(s.ka||0)/100;q.strokeStyle=s.kozel||'#'+(s.krenk||'2563c9');q.lineWidth=(s.kalin||4)*2*o;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(s.son[0]*o,s.son[1]*o);q.lineTo(X*o,Y*o);q.stroke();q.globalAlpha=1}s.son=[X,Y]}
const resim={};async function damga(s){const t=s.kosl?.length?{}:T(s),u=s.resl?RES[s.resl].veri:t.serit?`img/${s.kar}_serit.webp`:CIZIM.karKaynak(s.kar)[0].src||CIZIM.karKaynak(s.kar)[0],v={...s};const im=resim[u]??=new Image;if(!im.src)im.src=u;try{await im.decode()}catch{return}const c=katman(),w=KAR_W*v.olcek*2,h=w*1.06;c.save();c.translate(v.x*2,(v.y-v.zip)*2);c.rotate(v.aci*Math.PI/180);c.scale(v.yon,1);c.globalAlpha=1-(v.saydam||0)/100;if(v.renk)c.filter=`hue-rotate(${v.renk}deg)`;
 if(t.serit){const g=im.width/t.serit,k=t.nesne?(v.kos||0)%t.serit:v.kos===undefined?0:4+v.kos%8;c.drawImage(im,g*k,0,g,im.height,-w*.6,-h/2-w*.12,w*1.2,w*1.3)}else c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
/* ayak altından kalkan toz */
const azHareket=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function toz(id,n,g=1){const s=D[id],k=document.getElementById('sahne');if(!s?.gor||M.hiz<1||azHareket||!k||P.sahne==='beyaz'&&M.sahne!==undefined&&M.sahne==='beyaz')return;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='toz';const yan=(Math.random()-.5)*26*g-(n<4?s.yon*10:0);e.style.cssText=`left:${(s.x+yan*.5)/4.8}%;top:${(s.y+43*s.olcek)/3.6}%;--x:${yan*1.5}px;--y:${-6-Math.random()*13}px;--b:${.7+Math.random()*.8};animation-delay:${i*35}ms`;e.onanimationend=()=>e.remove();k.append(e)}}
/* yüzünü gittiği yöne çevir; balık gibi olanlar eğilir de */
function don(s){if(s.stil==='yok')return;if(s.stil==='tam'){s.yon=1;s.aci=s.bas;return}const c=Math.cos(s.bas*Math.PI/180);if(Math.abs(c)>.02)s.yon=c<0?-1:1;if(T(s).egik){let a=s.yon<0?s.bas-180:s.bas;a=((a+180)%360+360)%360-180;s.aci=a}}
/* raket, tuğla, kutu ve boru gibi köşeli eşyalar dikdörtgenle, ötekiler daireyle çarpışır */
const kutular=s=>{const t=T(s),l=t.kut;if(!l)return null;return(Array.isArray(l[0][0])?l[(s.kos||0)%l.length]:l).map(([x,y,w,h])=>[s.x+x*s.olcek*s.yon,s.y-s.zip+y*s.olcek,w*s.olcek,h*s.olcek])};
const kutuDaire=(l,s)=>{const r=(T(s).r??34)*s.olcek*.9;return l.some(([x,y,w,h])=>Math.hypot(Math.max(0,Math.abs(s.x-x)-w),Math.max(0,Math.abs(s.y-s.zip-y)-h))<r)},kutuKutu=(l,m)=>l.some(a=>m.some(b=>Math.abs(a[0]-b[0])<a[2]+b[2]&&Math.abs(a[1]-b[1])<a[3]+b[3]));
const degiyor=(a,b)=>{const p=D[a],q=D[b];if(!p||!q||!p.gor||!q.gor)return false;const u=kutular(p),v=kutular(q);if(u||v)return u&&v?kutuKutu(u,v):u?kutuDaire(u,q):kutuDaire(v,p);return!!(Math.hypot(p.x-q.x,(p.y-p.zip-q.y+q.zip)*.9)<(T(p).r??34)*p.olcek+(T(q).r??34)*q.olcek)};
/* önceki çarpışmanın kodu daha bitmediyse yenisini kaçırma: bitince yeniden bakılır */
const mesgul=(kim,neye)=>(kisi(kim)?.ws?.blocks?.blocks||[]).some(b=>b.type==='o_degince'&&b.fields.K===ana(neye)&&M.aktif.has(kim+'|'+b.id)),degK=(id,k)=>ikizleri(k).some(q=>q!==id&&degiyor(id,q));
/* başka yere ışınlanan karakterin eski değmeleri unutulur; yeni yerinde yine değiyorsa yeniden sayılır */
const ayir=id=>{const s=D[id];if(!s)return;for(const k of s.deg)D[k]?.deg.delete(id);s.deg.clear()};
function degmeBak(id){if(!D[id])return;const A=ana(id);for(const k in D){if(ana(k)===A)continue;const v=degiyor(id,k),e=D[id].deg.has(k);if(v&&!e){if(mesgul(k,id)||mesgul(id,k))continue;D[id].deg.add(k);D[k].deg.add(id);olay('o_degince',b=>b.fields.K===ana(k),id);if(!D[id])return;if(D[k])olay('o_degince',b=>b.fields.K===A,k)}else if(!v&&e){D[id].deg.delete(k);D[k].deg.delete(id)}}}
/* değer blokları */
const vk=(id,v)=>P.degisken?.find(d=>d.id===v)?.kar?id+'|'+v:v;
const kucuk=v=>String(v).trim().toLocaleLowerCase('tr'),sayiMi=v=>typeof v==='string'&&v.trim()!==''&&!isNaN(+v.replace(',','.'))?+v.replace(',','.'):v;
function deg(b,ad,id,yok){const g=b.inputs?.[ad],x=g?.block||g?.shadow;if(!x)return yok;const f=x.fields||{},s=(a,y)=>deg(x,a,id,y);
 if(EK.deg[x.type])return EK.deg[x.type]({f,id,s,cer});
 switch(x.type){case'sayi':return+f.NUM;case'metin':return f.TEXT;case'z_gordumu':{const c=P.zeka.siniflar.find(q=>q.id===f.Z);return c?.tur?M.zek?.[c.tur]?.id===f.Z:M.gorulen===f.Z}case'z_yuzde':{const c=P.zeka.siniflar.find(q=>q.id===f.Z);return Math.round((c?.tur?M.zek?.[c.tur]?.ol?.[f.Z]:M.sonOl?.[f.Z]||0)*100)||0}case'z_vucut':{const k=M.vucut?.[+f.P];if(k&&k[2]>.2)(M.vson??={})[f.P]=k;const q=M.vson?.[f.P];return q?Math.round(f.E==='x'?kis(q[0],0,1)*480:kis(q[1],0,1)*360):f.E==='x'?240:180}case'z_eminlik':return M.emin;case'z_adi':return P.zeka.siniflar.find(c=>c.id===M.gorulen)?.ad||'bilmiyorum';
 case'm_kiyas':{const x1=s('A',0),y1=s('B',0),a=+x1,c=+y1,sy=x1!==''&&y1!==''&&!isNaN(a)&&!isNaN(c);if(!sy){const q=kucuk(x1).localeCompare(kucuk(y1),'tr');return f.F==='b'?q>0:f.F==='k'?q<0:q===0}return f.F==='b'?a>c:f.F==='k'?a<c:a===c}case'm_ve':return f.F==='ve'?!!(s('A')&&s('B')):!!(s('A')||s('B'));case'm_degil':return!s('A');case'm_degiyor':return degK(id,f.K);
 case'h_x':return Math.round(D[id].x);case'h_y':return Math.round(D[id].y);case'h_b':return Math.round(((D[id].bas%360)+360)%360);case'g_boy':return Math.round(D[id].olcek*100);case'g_kosno':return(D[id].kos||0)+1;case'g_sahad':return CIZIM.sahneAd(M.sahne);
 case'a_cevap':return M.cevap??'';case'a_tus':return f.T==='herhangi'?basili.size>0:basili.has(f.T);case'a_parmak':{const q=D[id];return Math.hypot(M.parmak.x-q.x,M.parmak.y-q.y)<40*q.olcek}case'a_kenar':{const q=D[id],[a0,a1]=alan();return q.x<=27||q.x>=453||q.y<=a0+3||q.y>=a1-3}
 case'a_uzak':{const q=f.K==='parmak'?M.parmak:D[f.K];return q?Math.round(Math.hypot(q.x-D[id].x,q.y-D[id].y)):0}case'a_px':return Math.round(M.parmak.x);case'a_py':return Math.round(M.parmak.y);case'a_sure':return Math.round((performance.now()-(M.saat||0))/100)/10;case'a_zaman':{const d=new Date;return{sa:d.getHours(),dk:d.getMinutes(),sn:d.getSeconds(),gun:d.getDate(),ay:d.getMonth()+1,yil:d.getFullYear()}[f.F]}
 case'm_kalan':{const a=+s('A',0),c=+s('B',0);return c?((a%c)+c)%c:0}case'm_tek':{const a=+s('A',0)||0;return{yuv:Math.round(a),asa:Math.floor(a),yuk:Math.ceil(a),mut:Math.abs(a),kare:a*a,kok:a<0?0:Math.round(Math.sqrt(a)*100)/100,...Object.fromEntries(['sin','cos','tan'].map(k=>[k,Math.round(Math[k](a*Math.PI/180)*1000)/1000])),...Object.fromEntries(['asin','acos','atan'].map(k=>[k,Math.round(Math[k](a)*18000/Math.PI)/100||0])),ln:a>0?Math.round(Math.log(a)*1000)/1000:0,log:a>0?Math.round(Math.log10(a)*1000)/1000:0,e:Math.round(Math.exp(Math.min(a,50))*1000)/1000,on:10**Math.min(a,15)}[f.F]}
 case'm_bir':return''+s('A','')+s('B','');case'm_harf':return[...String(s('A',''))][(+s('N',1)||1)-1]||'';case'm_uzun':return[...String(s('A',''))].length;case'm_icer':return kucuk(s('A','')).includes(kucuk(s('B','')));
 case'l_oge':return M.liste[f.L]?.[(+s('N',1)||1)-1]??'';case'l_sira':{const q=kucuk(s('S',''));return(M.liste[f.L]||[]).findIndex(v=>kucuk(v)===q)+1}case'l_uzun':return(M.liste[f.L]||[]).length;case'l_var':{const q=kucuk(s('S',''));return(M.liste[f.L]||[]).some(v=>kucuk(v)===q)}
 case'f_deger':return cer?.par??0;
 case'm_islem':{const a=+s('A',0),c=+s('B',0);return f.F==='t'?a+c:f.F==='c'?a-c:f.F==='p'?a*c:c?Math.round(a/c*100)/100:0}case'm_rastgele':{const a=+s('A',1),c=+s('B',6),lo=Math.min(a,c),hi=Math.max(a,c);return Math.floor(lo+Math.random()*(hi-lo+1))}case'v_deger':return M.sayac[vk(id,f.V)]??0}return yok}
function seslendir(m){return new Promise(r=>{const y=window.speechSynthesis;const bitir=setTimeout(r,(900+m.length*85)*M.hiz);if(M.hiz<1)return;if(!y)return;const h=y.getVoices(),dl=M.dil||'tr',tr=h.find(v=>v.lang.toLowerCase().startsWith(dl));if(!tr){if(h.length||M.sesUyari===undefined)M.sesUyari??=(setTimeout(()=>!y.getVoices().some(v=>/^tr/i.test(v.lang))&&UYG.bildir('Bu cihazda Türkçe ses yok. Sözler balonda yazılı görünür.'),400),1);if(h.length)return}
 const u=new SpeechSynthesisUtterance(m);u.lang={tr:'tr-TR',en:'en-US',de:'de-DE',fr:'fr-FR',es:'es-ES',ar:'ar-SA'}[dl];if(tr)u.voice=tr;const kn={ince:[1,1.8],kalin:[.9,.5],hizli:[1.5,1.2],yavas:[.6,1],dev:[.65,.1],civciv:[1.35,2]}[M.konus]||[.95,1.15];u.rate=kn[0];u.pitch=kn[1];u.onend=()=>{clearTimeout(bitir);r()};y.speak(u)})}
/* kenardan dönünce, aynı sıradaki sağa/sola (yukarı/aşağı) blokları ters yöne yürür: çocuk "sağa yürü + kenardan dön" yazınca takılmasın.
   Sırada iki yön birden varsa ya da yürüme "eğer"in içindeyse dokunulmaz, tuşla yönetme bozulmaz. */
const tersMi=(t,b)=>(t.kok||t).ters?.has(b.id)?-1:1,
 tersle=(t,zn,a,c)=>{const l=[];for(let q=zn;q;q=q.next?.block)if(q.enabled!==false&&(q.type===a||q.type===c))l.push(q);if(!l.length||l.some(q=>q.type!==l[0].type))return false;const T=(t.kok||t).ters??=new Set;l.forEach(q=>T.has(q.id)?T.delete(q.id):T.add(q.id));return true};
async function yuru(id,dx,dy,n,t){const s=D[id];s.dik=dy;if(dx){s.yon=Math.sign(dx);s.bas=dx>0?0:180}s.hal=dx?'yuru':'suzul';n=kis(n,0,20);for(let i=0;i<n;i++){const x=s.x,y=s.y,X=kis(x+dx*ADIM,24,456),Y=dy?kis(y+dy*ADIM,...alan()):y;dx&&toz(id,2);await gecis(300*s.hiz,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t)}s.hal='';ciz(id);if(!n)await sn(16,t)}
const yaz=v=>typeof v==='number'?String(Math.round(v*1000)/1000).replace('.',','):String(v);
async function yap(b,id,t,zn){const s=D[id],f=b.fields||{},N=()=>+deg(b,'N',id,0)||0;cer=t;
 if(EK.yap[b.type])return EK.yap[b.type]({b,f,s,id,t,N,sn:ms=>sn(ms,t)});
 switch(b.type){
 case'h_yon':s.bas=N();don(s);ciz(id);return kisa(t);
 case'h_xyap':case'h_xart':s.x=kis((b.type==='h_xart'?s.x:0)+N(),24,456);ciz(id);degmeBak(id);return kisa(t);
 case'h_yyap':case'h_yart':s.y=kis((b.type==='h_yart'?s.y:0)+N(),...alan());ciz(id);degmeBak(id);return kisa(t);
 case'h_kay':{const x=s.x,y=s.y,X=kis(+deg(b,'X',id,240)||0,24,456),Y=kis(+deg(b,'Y',id,180)||0,...alan());await gecis(kis(N(),.05,30)*1000,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);return}
 case'g_sureli':case'g_dusun':{const m=yaz(deg(b,'S',id,'')),n=b.type==='g_sureli'?N():.9+m.length*.06;(t.kok||t).dn||window.GOREV?.soz(m);s.soz=b.type==='g_dusun'?'( '+m+' )':m;const kendi=s.soz;ciz(id);await sn(kis(n,0,60)*1000,t);if(s.soz===kendi)s.soz='';ciz(id);return}
 case'g_boyyap':case'g_boyart':s.olcek=kis((b.type==='g_boyart'?s.olcek*100:0)+N(),10,300)/100;ciz(id);degmeBak(id);return sn(16,t);
 case'g_renk':s.renk=((s.renk||0)+N())%360;ciz(id);return sn(16,t);case'g_saydam':s.saydam=kis(N(),0,100);ciz(id);return sn(16,t);case'g_etkisil':s.renk=0;s.saydam=0;s.etki={};ciz(id);return sn(16,t);
 case'g_arka':s.one=0;for(const k in D)if(k!==id&&!D[k].one){D[k].one=1;ciz(k)}ciz(id);return sn(12,t);
 case's_ince':M.ince={ince:1.5,normal:1,kalin:.67}[f.F];return sn(12,t);
 case'h_stil':s.stil=f.F;if(f.F==='yok'){s.yon=1;s.aci=0}don(s);ciz(id);return sn(12,t);
 case'z_vucutgit':{const k=M.vucut?.[+f.P];if(k&&k[2]>.2){const X=kis(kis(k[0],0,1)*480,24,456),Y=kis(kis(k[1],0,1)*360,...alan());s.x+=(X-s.x)*.55;s.y+=(Y-s.y)*.55;ciz(id);degmeBak(id)}return sn(30,t)}
 case'z_calis':if(f.F==='ac')window.OGREN?.basla(true);else window.OGREN?.dur();return sn(16,t);
 case'h_git':case'h_kaygit':{const q=f.K==='parmak'?M.parmak:D[f.K];if(!q)return sn(16,t);const x=s.x,y=s.y,X=kis(q.x,24,456),Y=kis(q.y,...alan());await gecis(b.type==='h_git'?16:kis(N(),.05,30)*1000,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);return}
 case'k_durbu':throw new Dur;case'k_durobur':M.kes[id]={tut:t.kok||t,no:kodNo};return sn(12,t);
 case'g_one':s.one=(M.one=(M.one||1)+1);ciz(id);return sn(12,t);
 case's_nota':{const v=kis(N(),.1,8)*.5;window.CALGI?.nota(M.calgi||'piyano',Math.round(69+12*Math.log2((+f.F||262)/440)),v*1.05)||ton(+f.F||262,0,v*1.1,'triangle',.3);return sn(v*1000,t)}case's_duzey':M.duzey=kis(N(),0,100)/100;cikis(ac());return sn(12,t);
 case'k_kadar':for(let i=0;;i++){cer=t;if(deg(b,'C',id,false))return sn(12,t);await dizi(b.inputs?.DO?.block,id,t);await sn(16,t)}
 case'k_olunca':for(;;){cer=t;if(deg(b,'C',id,false))return;await sn(30,t)}
 case'g_onceki':{const n=T(s).nesne?T(s).serit:8;s.kos=((s.kos??0)-1+n)%n;ciz(id);return sn(18,t)}
 case'k_haberbekle':{const l=[];olay('o_haber',x=>x.fields.R===f.R,undefined,l);await Promise.all(l);if(t.tur!==M.tur)throw new Dur;return sn(30,t)}
 case'k_klon':klonla(id,f.K==='ben'?id:f.K);return sn(16,t);
 case'k_klonsil':if(KL.has(id)){klonSil(id);throw new Dur}return sn(12,t);
 case'a_sor':{const m=yaz(deg(b,'S',id,''));s.soz=m;ciz(id);const c=await UYG.sor(m);if(t.tur!==M.tur)throw new Dur;M.cevap=sayiMi(String(c));s.soz='';ciz(id);return}
 case'a_sifir':M.saat=performance.now();return sn(12,t);
 case'v_goster':case'v_gizle':M.gizli[b.type==='v_gizle'?'add':'delete'](f.V);UYG.sayaclar();return sn(12,t);
 case'l_ekle':{const l=M.liste[f.L]??=[];if(l.length<500)l.push(sayiMi(deg(b,'S',id,'')));UYG.sayaclar();return sn(12,t)}
 case'l_sil':M.liste[f.L]?.splice(Math.max(0,N()-1),N()>0?1:0);UYG.sayaclar();return sn(12,t);case'l_bosalt':M.liste[f.L]=[];UYG.sayaclar();return sn(12,t);
 case'l_araya':{const l=M.liste[f.L]??=[];if(l.length<500)l.splice(kis(N()-1,0,l.length),0,sayiMi(deg(b,'S',id,'')));UYG.sayaclar();return sn(12,t)}
 case'l_yaz':{const l=M.liste[f.L],i=N()-1;if(l&&i>=0&&i<l.length)l[i]=sayiMi(deg(b,'S',id,''));UYG.sayaclar();return sn(12,t)}
 case'f_yap':case'f_ile':case'f_iki':case'f_uc':{/* fonksiyon önce karakterin kendi kodunda, yoksa öteki karakterlerde aranır */const par=b.type!=='f_yap'?sayiMi(deg(b,'N',id,0)):0,par2=sayiMi(deg(b,'N2',id,0)),par3=sayiMi(deg(b,'N3',id,0)),ts=[kisi(id),...P.karakterler].map(k=>(k?.ws?.blocks?.blocks||[]).find(q=>q.type==='f_tanim'&&q.fields.I===f.I)).find(Boolean);
  if(!ts){UYG.bildir('Bu fonksiyonun “tanımla” bloğu yok. Fonksiyonlar bölümünden ekle.');return sn(300,t)}if((t.der||0)>150){UYG.bildir('Fonksiyon kendini çok fazla çağırdı.');M.durdur();throw new Dur}
  UYG.parla(ana(id),ts.id,true);try{await dizi(ts.next?.block,id,{tur:t.tur,kok:t.kok||t,par,par2,par3,der:(t.der||0)+1})}finally{UYG.parla(ana(id),ts.id,false)}return sn(4,t)}
 case'c_indir':s.kalem=1;ciz(id);return sn(12,t);case'c_kaldir':s.kalem=0;ciz(id);return sn(12,t);case'c_renk':s.krenk=f.F;s.kozel=undefined;s.kh=undefined;return sn(8,t);case'c_kalin':s.kalin=kis(N(),1,60);return sn(8,t);case'c_sil':kalemSil();return sn(12,t);case'c_damga':damga(s);return sn(40,t);
 case'h_sag':case'h_sol':{const n=N();return yuru(id,(b.type==='h_sag'?1:-1)*(n<0?-1:1)*tersMi(t,b),0,Math.abs(n),t)}case'h_yukari':case'h_asagi':return yuru(id,0,(b.type==='h_asagi'?1:-1)*tersMi(t,b),N(),t);
 case'h_zipla':{const n=kis(N(),0,20);for(let i=0;i<n;i++){SES.hop();await gecis(600,u=>{s.zip=Math.sin(u*Math.PI)*62;ciz(id)},t);s.zip=0;toz(id,6,1.8)}ciz(id);return}
 case'h_don':{const a=s.aci,n=N();await gecis(420,u=>{s.aci=a+n*u;ciz(id)},t);s.bas+=n;return}
 case'h_hiz':s.hiz=+f.H||1;return sn(12,t);
 case'h_ileri':{if(!s.yakin){const h={3:2.1}[f.H]||+f.H||6,r=s.bas*Math.PI/180;s.x=kis(s.x+Math.cos(r)*h,24,456);s.y=kis(s.y+Math.sin(r)*h,...alan());don(s);if(!T(s).nesne&&s.kos===undefined){s.hal='yuru';clearTimeout(s.hz);s.hz=setTimeout(()=>{s.hal='';ciz(id)},260)}ciz(id);degmeBak(id)}return sn(18,t)}
 case'h_sek':{const r=s.bas*Math.PI/180,c=Math.cos(r),d=Math.sin(r),[a0,a1]=alan();let v=0;if(s.x<=26&&c<-.01||s.x>=454&&c>.01){s.bas=180-s.bas;v=1;tersle(t,zn,'h_sag','h_sol')}if(s.y<=a0+2&&d<-.01||s.y>=a1-2&&d>.01){s.bas=-s.bas;v=1}if(s.dik&&(s.dik<0?s.y<=a0+2:s.y>=a1-2)&&tersle(t,zn,'h_yukari','h_asagi')){s.dik=0;v=1}if(v){don(s);ciz(id);window.GOREV?.blok(id,{type:'_sek'})}return}
 case'h_yonel':{const q=f.K==='parmak'?M.parmak:D[f.K];if(q){const x=q.x-s.x,z=q.y-s.y;s.yakin=Math.hypot(x,z)<(f.K==='parmak'?12:4);if(!s.yakin){s.bas=Math.atan2(z,x)*180/Math.PI;don(s);ciz(id)}}return}
 case'h_rast':{const x=s.x,y=s.y,[a0,a1]=alan(),sec=()=>[45+Math.random()*390,Math.max(a0,55)+Math.random()*(a1-Math.max(a0,55)-25)];/* eski yerinden ve ötekilerden uzak bir yer seç */let[X,Y]=sec();for(let i=0;i<25&&(Math.hypot(X-x,Y-y)<110||Object.entries(D).some(([k,q])=>k!==id&&q.gor&&Math.hypot(q.x-X,q.y-Y)<90));i++)[X,Y]=sec();await gecis(s.gor?260:16,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);ayir(id);return}
 case'g_kostum':s.kos=s.kos===undefined?0:(s.kos+1)%(T(s).nesne?T(s).serit:8);ciz(id);return sn(18,t);
 case'g_kostumyap':s.kos=Math.max(0,N()-1)%(T(s).nesne?T(s).serit:8);ciz(id);return sn(18,t);
 case'h_yer':case'h_eve':{const k=kisi(id),x=s.x,y=s.y,X=b.type==='h_eve'?k.x:kis(+deg(b,'X',id,240),24,456),Y=b.type==='h_eve'?k.y:kis(+deg(b,'Y',id,260),40,320);await gecis(450,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);ayir(id);if(b.type==='h_eve'){s.aci=+k.aci||0;s.bas=0;s.olcek=k.boy||1;s.yon=1;ciz(id)}return}
 case'g_soyle':case's_seslendir':{const m=yaz(deg(b,'S',id,''));(t.kok||t).dn||window.GOREV?.soz(m);s.soz=m;ciz(id);const kendi=m;if(b.type==='g_soyle')await sn(900+m.length*60,t);else{await seslendir(m);if(t.tur!==M.tur)throw new Dur}if(s.soz===kendi)s.soz='';ciz(id);return}
 case'g_dans':s.hal='dans';ciz(id);await sn(1300,t);s.hal='';ciz(id);return;
 case'g_buyu':case'g_kucul':{const a=s.olcek,c=kis(a*(b.type==='g_buyu'?1.3:1/1.3),.35,3);await gecis(300,u=>{s.olcek=a+(c-a)*u;ciz(id)},t);return}
 case'g_gizlen':case'g_gorun':s.gor=b.type==='g_gorun';ciz(id);if(s.gor)degmeBak(id);await sn(120,t);return;
 case'g_sahne':case'g_sonraki':{const l=P.sahneler,y=b.type==='g_sahne'?f.F:l[(l.indexOf(M.sahne)+1)%l.length];M.sahne=y;UYG.sahneGoster(y);olay('o_sahne',q=>q.fields.F===y);return sn(120,t)}
 case's_ses':return sn((SES[f.F]||SES.zil)(),t);
 case's_kayit':{const u=window.KAYIT?.cal(f.K);if(!u){UYG.bildir('Önce sesini kaydet: sahnenin altındaki mikrofona bas.');return sn(100,t)}return sn(u,t)}
 case'k_bekle':return sn(kis(+deg(b,'N',id,0),0,60)*1000,t);
 case'k_tekrar':{const n=kis(N(),0,999);for(let i=0;i<n;i++){await dizi(b.inputs?.DO?.block,id,t);await sn(12,t)}return}
 case'k_surekli':for(;;){await dizi(b.inputs?.DO?.block,id,t);await sn(30,t)}
 case'k_haber':olay('o_haber',x=>x.fields.R===f.R);return sn(60,t);
 case'k_eger':if(deg(b,'C',id,false))await dizi(b.inputs?.DO?.block,id,t);return kisa(t);
 case'k_egerdegil':await dizi(b.inputs?.[deg(b,'C',id,false)?'DO':'EL']?.block,id,t);return kisa(t);
 case'k_dur':M.durdur();throw new Dur;
 case'v_yap':M.sayac[vk(id,f.V)]=sayiMi(deg(b,'N',id,0));UYG.sayaclar();return kisa(t);case'v_artir':M.sayac[vk(id,f.V)]=Math.round(((+M.sayac[vk(id,f.V)]||0)+N())*1000)/1000;UYG.sayaclar();if(/^(puan|can)$/.test(f.V))window.OYNAT?.puanUc(id,N());return kisa(t);
 }}
async function dizi(b,id,t){const zn=b;for(;b;b=b.next?.block){if(b.enabled===false)continue;if(!D[id]||M.kes[id]&&(t.kok||t)!==M.kes[id].tut&&(t.kok||t).no<=M.kes[id].no)throw new Dur;UYG.parla(ana(id),b.id,true);const dn=(t.kok||t).dn;dn||window.GOREV?.blok(ana(id),b);try{await yap(b,id,t,zn)}finally{UYG.parla(ana(id),b.id,false)}dn||window.GOREV?.bak()}}
let kodNo=0;
function baslat(b,id){const k=id+'|'+b.id,t={tur:M.tur,no:++kodNo,dn:b.type==='dn',once:b.once};/* aynı olay yeniden gelirse eskisi bitene kadar yenisi başlamaz */
 if(M.aktif.has(k))return;M.aktif.set(k,1);UYG.parla(ana(id),b.id,true);t.dn||window.GOREV?.blok(ana(id),b);return dizi(b.next?.block,id,t).catch(e=>{if(!(e instanceof Dur)&&D[id])console.error(e)}).finally(()=>{UYG.parla(ana(id),b.id,false);if(t.tur===M.tur){M.aktif.delete(k);UYG.durumYaz();if(!M.aktif.size)if(t.dn){if(!t.once){M.calisiyor=false;UYG.durumYaz()}}else window.GOREV?.bosta()}})}
/* başlığı olmayan bloğa tıklanınca o kod parçası olduğu yerden çalışır (hedeflere sayılmaz); çalışırken bir daha tıklanınca durur */
function dene(b,id){ac();const k='dn_'+b.id;if(M.aktif.has(id+'|'+k)){M.durdur();return false}const once=M.calisiyor;M.calisiyor=true;const s=baslat({type:'dn',id:k,fields:{},once,next:{block:b}},id);UYG.durumYaz();return s}
const olc=(b,id)=>{const v=deg({inputs:{S:{block:b}}},'S',id,'');return v===true?'doğru':v===false?'yanlış':typeof v==='number'?String(Math.round(v*1000)/1000).replace('.',','):Array.isArray(v)?v.join(', '):String(v??'')};
function olay(tip,sart=()=>true,yalniz,topla){if(!M.calisiyor)return 0;let n=0;for(const id of yalniz?[yalniz]:[...P.karakterler.map(k=>k.id),...KL.keys()])for(const b of kisi(id)?.ws?.blocks?.blocks||[])if(b.type===tip&&sart(b)){const p=baslat(b,id);topla?.push(p);n++}UYG.durumYaz();return n}
/* klavye ve ekrandaki tuşlar */
const basili=new Set(),TU=new Proxy({ArrowRight:'sag',ArrowLeft:'sol',ArrowUp:'yukari',ArrowDown:'asagi',' ':'bosluk'},{get(o,k){if(typeof k!=='string'||o[k])return o[k];if(k.length!==1)return;const c=k.toLocaleLowerCase('tr'),q={ç:'cc',ğ:'gg',ı:'ii',ö:'oo',ş:'ss',ü:'uu'}[c]||c;return/^[a-z0-9]+$/.test(q)?q:undefined}});
const tusVar=()=>JSON.stringify(P.karakterler).match(/"(o_tus|a_tus|o_sira)"/);
setInterval(()=>{if(M.calisiyor)for(const t of basili)olay('o_tus',b=>b.fields.T===t||b.fields.T==='herhangi')},45);
function tusBas(t,v){if(!v)return basili.delete(t);if(basili.has(t))return;basili.add(t);if(!M.calisiyor)M.basla();olay('o_tus',b=>b.fields.T===t||b.fields.T==='herhangi');EK.tus(t)}
addEventListener('keydown',e=>{const t=TU[e.key];if(!t||!M.calisiyor||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||!tusVar())return;e.preventDefault();e.stopPropagation();tusBas(t,1)},true);
addEventListener('keyup',e=>TU[e.key]&&tusBas(TU[e.key],0),true);addEventListener('blur',()=>basili.clear());
Object.assign(M,{D,dene,olc,ciz,ton,cikis,sustur,deg,olay,don,alan,degmeBak,yaz,tusBas,tusVar,parmak:{x:240,y:180},ilkDurum,SES,ses:ac,
 hazirla(){M.tur++;M.aktif.clear();M.sayac={};M.liste={};M.kes={};M.gizli=new Set;M.cevap='';M.duzey=1;M.ince=1;M.saat=performance.now();kalemSil();EK.sifirla();UYG.sorKapat();M.gorulen=null;M.emin=0;M.zek={};M.vucut=null;M.vson={};window.speechSynthesis?.cancel();ilkDurum();UYG.parlaSil();M.sahne=P.sahne;UYG.sahneGoster(P.sahne);UYG.sayaclar();window.GOREV?.sifirla();P.karakterler.forEach(k=>ciz(k.id))},
 basla(){ac();M.hazirla();M.calisiyor=true;P.karakterler.forEach(k=>ciz(k.id));const n=olay('o_basla');UYG.durumYaz();window.OGREN?.basla();return n},
 durdur(){window.OGREN?.dur();if(M.calisiyor)sustur();EK.bitir();M.calisiyor=false;M.tur++;M.aktif.clear();UYG.sorKapat();for(const k of [...KL.keys()])klonSil(k);window.speechSynthesis?.cancel();for(const k in D){D[k].hal='';D[k].soz='';D[k].zip=0;ciz(k)}UYG.parlaSil();UYG.durumYaz()},
 dokun(id){if(!M.calisiyor){ac();M.calisiyor=true}const n=olay('o_dokun',undefined,id);UYG.durumYaz();return n},
 tek(b,id){ac();M.calisiyor=true;if(b.type.startsWith('z_')&&b.fields)M.gorulen=b.fields.Z;baslat(b,id);UYG.durumYaz()},
 /* kamera ve mikrofon: tanınan şey değişince olay çalışır */
 algila(s){if(!M.calisiyor)return;if(s.id||s.tur!=='ses')M.gorulen=s.id;M.emin=s.emin;if(s.olay)s.id?olay('z_gorunce',b=>b.fields.Z===s.id):olay('z_tanimayinca')},
 gordu(s){ac();M.gorulen=s.id;M.emin=s.emin;M.sonOl=s.ol;if(!M.calisiyor)M.calisiyor=true;const n=s.id?olay('z_gorunce',b=>b.fields.Z===s.id):olay('z_tanimayinca');UYG.durumYaz();return n}
});
window.MOTOR=M;
})();
