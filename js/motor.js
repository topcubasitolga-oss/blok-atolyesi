/* Blokları çalıştıran motor. Üç seviye de aynı blok verisini kullandığı için tek motor yeter. */
(function(){
const ADIM=40,KAR_W=96; const M={calisiyor:false,sayac:{},gorulen:null,emin:0,tur:0,hiz:1,aktif:new Map()};
const D={}; // karakter id -> anlık durum
let ses;const ac=()=>{ses??=new (window.AudioContext||webkitAudioContext)();if(ses.state==='suspended')ses.resume();return ses};
function ton(f,t0,s,tip='triangle',v=.25){const a=ac(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=tip;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+s);o.connect(g).connect(a.destination);o.start(t);o.stop(t+s);return o}
function hisir(t0,s,v,fr){const a=ac(),b=a.createBuffer(1,a.sampleRate*s,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;const n=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();n.buffer=b;f.type='bandpass';f.frequency.value=fr;g.gain.value=v;n.connect(f).connect(g).connect(a.destination);n.start(a.currentTime+t0)}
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
const sn=(ms,t)=>new Promise((r,j)=>setTimeout(()=>t===M.tur?r():j(new Dur),ms*M.hiz));
function gecis(ms,f,t){return new Promise((r,j)=>{const b=performance.now();(function k(){if(t!==M.tur)return j(new Dur);const u=Math.min(1,(performance.now()-b)/(ms*M.hiz));f(u);u<1?requestAnimationFrame(k):r()})()})}
const kis=(v,a,b)=>Math.max(a,Math.min(b,v));
const durum=k=>({x:k.x,y:k.y,olcek:k.boy||1,aci:0,gor:true,yon:1,zip:0,soz:'',hal:'',bas:0,hiz:1,kos:k.kos,kar:k.kar,deg:new Set()});
function ilkDurum(){for(const k in D)delete D[k];P.karakterler.forEach(k=>D[k.id]=durum(k))}
const T=s=>CIZIM.karakterler[s.kar]||{},alan=()=>CIZIM.sahneler[M.sahne]?.alan||[40,320];
/* kostüm karesi: canlılarda yürüme kareleri, nesnelerde bütün kareler */
function kostum(s,e){const t=T(s);if(!t.serit)return'';const v=t.nesne?(s.kos||0)%t.serit:s.kos===undefined?0:4+s.kos%8;if(s.kare!==v){s.kare=v;e.querySelector('.kareler').style.setProperty('--k',v)}return!t.nesne&&s.kos!==undefined&&!s.hal&&!s.zip&&!s.soz?' kst':''}
function ciz(id){const s=D[id],e=document.getElementById('kr-'+id);if(!s||!e)return;e.style.left=s.x/4.8+'%';e.style.top=(s.y-s.zip)/3.6+'%';e.style.width=KAR_W*s.olcek/4.8+'%';e.style.opacity=s.gor?1:M.calisiyor?0:.35;e.className='krk '+(s.zip>0&&!s.hal?'zipla':s.hal)+(s.soz?' konus':'')+kostum(s,e);
 e.firstElementChild.style.transform=`rotate(${s.aci}deg) scaleX(${s.yon})`;
 window.GOREV?.konum(id);const b=document.getElementById('sz-'+id);b.hidden=!s.soz||!s.gor;if(s.soz){b.textContent=s.soz;b.style.left=kis(s.x/4.8,17,83)+'%';b.style.bottom=kis(100-(s.y-s.zip-60*s.olcek)/3.6,8,78)+'%'}}
/* ayak altından kalkan toz */
const azHareket=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function toz(id,n,g=1){const s=D[id],k=document.getElementById('sahne');if(!s?.gor||M.hiz<1||azHareket||!k||P.sahne==='beyaz'&&M.sahne!==undefined&&M.sahne==='beyaz')return;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='toz';const yan=(Math.random()-.5)*26*g-(n<4?s.yon*10:0);e.style.cssText=`left:${(s.x+yan*.5)/4.8}%;top:${(s.y+43*s.olcek)/3.6}%;--x:${yan*1.5}px;--y:${-6-Math.random()*13}px;--b:${.7+Math.random()*.8};animation-delay:${i*35}ms`;e.onanimationend=()=>e.remove();k.append(e)}}
/* yüzünü gittiği yöne çevir; balık gibi olanlar eğilir de */
function don(s){const c=Math.cos(s.bas*Math.PI/180);if(Math.abs(c)>.02)s.yon=c<0?-1:1;if(T(s).egik){let a=s.yon<0?s.bas-180:s.bas;a=((a+180)%360+360)%360-180;s.aci=a}}
const degiyor=(a,b)=>{const p=D[a],q=D[b];return!!(p&&q&&p.gor&&q.gor&&Math.hypot(p.x-q.x,(p.y-p.zip-q.y+q.zip)*.9)<(T(p).r??34)*p.olcek+(T(q).r??34)*q.olcek)};
/* önceki çarpışmanın kodu daha bitmediyse yenisini kaçırma: bitince yeniden bakılır */
const mesgul=(kim,neye)=>(P.karakterler.find(k=>k.id===kim)?.ws?.blocks?.blocks||[]).some(b=>b.type==='o_degince'&&b.fields.K===neye&&M.aktif.has(b.id));
function degmeBak(id){for(const k of P.karakterler){if(k.id===id)continue;const v=degiyor(id,k.id),e=D[id].deg.has(k.id);if(v&&!e){if(mesgul(k.id,id)||mesgul(id,k.id))continue;D[id].deg.add(k.id);D[k.id].deg.add(id);olay('o_degince',b=>b.fields.K===k.id,id);olay('o_degince',b=>b.fields.K===id,k.id)}else if(!v&&e){D[id].deg.delete(k.id);D[k.id].deg.delete(id)}}}
/* değer blokları */
function deg(b,ad,id,yok){const g=b.inputs?.[ad],x=g?.block||g?.shadow;if(!x)return yok;const f=x.fields||{},s=(a,y)=>deg(x,a,id,y);
 switch(x.type){case'sayi':return+f.NUM;case'metin':return f.TEXT;case'z_gordumu':return M.gorulen===f.Z;case'z_eminlik':return M.emin;case'z_adi':return P.zeka.siniflar.find(c=>c.id===M.gorulen)?.ad||'bilmiyorum';
 case'm_kiyas':{const a=+s('A',0),c=+s('B',0);return f.F==='b'?a>c:f.F==='k'?a<c:a===c}case'm_ve':return f.F==='ve'?!!(s('A')&&s('B')):!!(s('A')||s('B'));case'm_degil':return!s('A');case'm_degiyor':return degiyor(id,f.K);
 case'm_islem':{const a=+s('A',0),c=+s('B',0);return f.F==='t'?a+c:f.F==='c'?a-c:f.F==='p'?a*c:c?Math.round(a/c*100)/100:0}case'm_rastgele':{const a=+s('A',1),c=+s('B',6),lo=Math.min(a,c),hi=Math.max(a,c);return Math.floor(lo+Math.random()*(hi-lo+1))}case'v_deger':return M.sayac[f.V]||0}return yok}
function seslendir(m){return new Promise(r=>{const y=window.speechSynthesis;const bitir=setTimeout(r,(900+m.length*85)*M.hiz);if(M.hiz<1)return;if(!y)return;const h=y.getVoices(),tr=h.find(v=>/^tr/i.test(v.lang));if(!tr){if(h.length||M.sesUyari===undefined)M.sesUyari??=(setTimeout(()=>!y.getVoices().some(v=>/^tr/i.test(v.lang))&&UYG.bildir('Bu cihazda Türkçe ses yok. Sözler balonda yazılı görünür.'),400),1);if(h.length)return}
 const u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';if(tr)u.voice=tr;u.rate=.95;u.pitch=1.15;u.onend=()=>{clearTimeout(bitir);r()};y.speak(u)})}
async function yuru(id,dx,dy,n,t){const s=D[id];if(dx){s.yon=Math.sign(dx);s.bas=dx>0?0:180}s.hal=dx?'yuru':'suzul';n=kis(n,0,20);for(let i=0;i<n;i++){const x=s.x,y=s.y,X=kis(x+dx*ADIM,24,456),Y=dy?kis(y+dy*ADIM,...alan()):y;dx&&toz(id,2);await gecis(300*s.hiz,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t)}s.hal='';ciz(id);if(!n)await sn(16,t)}
async function yap(b,id,t){const s=D[id],f=b.fields||{},N=()=>+deg(b,'N',id,0)||0;
 switch(b.type){
 case'h_sag':{const n=N();return yuru(id,n<0?-1:1,0,Math.abs(n),t)}case'h_sol':{const n=N();return yuru(id,n<0?1:-1,0,Math.abs(n),t)}case'h_yukari':return yuru(id,0,-1,N(),t);case'h_asagi':return yuru(id,0,1,N(),t);
 case'h_zipla':{const n=kis(N(),0,20);for(let i=0;i<n;i++){SES.hop();await gecis(600,u=>{s.zip=Math.sin(u*Math.PI)*62;ciz(id)},t);s.zip=0;toz(id,6,1.8)}ciz(id);return}
 case'h_don':{const a=s.aci,n=N();await gecis(420,u=>{s.aci=a+n*u;ciz(id)},t);s.bas+=n;return}
 case'h_hiz':s.hiz=+f.H||1;return sn(12,t);
 case'h_ileri':{if(!s.yakin){const h={3:2.1}[f.H]||+f.H||6,r=s.bas*Math.PI/180;s.x=kis(s.x+Math.cos(r)*h,24,456);s.y=kis(s.y+Math.sin(r)*h,...alan());don(s);if(!T(s).nesne&&s.kos===undefined){s.hal='yuru';clearTimeout(s.hz);s.hz=setTimeout(()=>{s.hal='';ciz(id)},260)}ciz(id);degmeBak(id)}return sn(18,t)}
 case'h_sek':{const r=s.bas*Math.PI/180,c=Math.cos(r),d=Math.sin(r),[a0,a1]=alan();let v=0;if(s.x<=26&&c<-.01||s.x>=454&&c>.01){s.bas=180-s.bas;v=1}if(s.y<=a0+2&&d<-.01||s.y>=a1-2&&d>.01){s.bas=-s.bas;v=1}if(v){don(s);ciz(id);window.GOREV?.blok(id,{type:'_sek'})}return}
 case'h_yonel':{const q=f.K==='parmak'?M.parmak:D[f.K];if(q){const x=q.x-s.x,z=q.y-s.y;s.yakin=Math.hypot(x,z)<(f.K==='parmak'?12:4);if(!s.yakin){s.bas=Math.atan2(z,x)*180/Math.PI;don(s);ciz(id)}}return}
 case'h_rast':{const x=s.x,y=s.y,[a0,a1]=alan(),sec=()=>[45+Math.random()*390,Math.max(a0,55)+Math.random()*(a1-Math.max(a0,55)-25)];/* eski yerinden ve ötekilerden uzak bir yer seç */let[X,Y]=sec();for(let i=0;i<25&&(Math.hypot(X-x,Y-y)<110||Object.entries(D).some(([k,q])=>k!==id&&q.gor&&Math.hypot(q.x-X,q.y-Y)<90));i++)[X,Y]=sec();await gecis(s.gor?260:16,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);return}
 case'g_kostum':s.kos=s.kos===undefined?0:(s.kos+1)%(T(s).nesne?T(s).serit:8);ciz(id);return sn(18,t);
 case'g_kostumyap':s.kos=Math.max(0,N()-1)%(T(s).nesne?T(s).serit:8);ciz(id);return sn(18,t);
 case'h_yer':case'h_eve':{const k=P.karakterler.find(z=>z.id===id),x=s.x,y=s.y,X=b.type==='h_eve'?k.x:kis(+deg(b,'X',id,240),24,456),Y=b.type==='h_eve'?k.y:kis(+deg(b,'Y',id,260),40,320);await gecis(450,u=>{s.x=x+(X-x)*u;s.y=y+(Y-y)*u;ciz(id);degmeBak(id)},t);if(b.type==='h_eve'){s.aci=0;s.bas=0;s.olcek=k.boy||1;s.yon=1;ciz(id)}return}
 case'g_soyle':case's_seslendir':{const m=String(deg(b,'S',id,''));window.GOREV?.soz(m);s.soz=m;ciz(id);const kendi=m;if(b.type==='g_soyle')await sn(900+m.length*60,t);else{await seslendir(m);if(t!==M.tur)throw new Dur}if(s.soz===kendi)s.soz='';ciz(id);return}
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
 case'k_eger':if(deg(b,'C',id,false))await dizi(b.inputs?.DO?.block,id,t);return sn(12,t);
 case'k_egerdegil':await dizi(b.inputs?.[deg(b,'C',id,false)?'DO':'EL']?.block,id,t);return sn(12,t);
 case'k_dur':M.durdur();throw new Dur;
 case'v_yap':M.sayac[f.V]=N();UYG.sayaclar();return sn(12,t);case'v_artir':M.sayac[f.V]=(M.sayac[f.V]||0)+N();UYG.sayaclar();return sn(12,t);
 }}
async function dizi(b,id,t){for(;b;b=b.next?.block){if(b.enabled===false)continue;UYG.parla(id,b.id,true);window.GOREV?.blok(id,b);try{await yap(b,id,t)}finally{UYG.parla(id,b.id,false)}window.GOREV?.bak()}}
function baslat(b,id){const k=b.id,t=M.tur;/* aynı olay yeniden gelirse eskisi bitene kadar yenisi başlamaz */
 if(M.aktif.has(k))return;M.aktif.set(k,1);UYG.parla(id,k,true);window.GOREV?.blok(id,b);dizi(b.next?.block,id,t).catch(e=>{if(!(e instanceof Dur))console.error(e)}).finally(()=>{UYG.parla(id,k,false);if(t===M.tur){M.aktif.delete(k);UYG.durumYaz();if(!M.aktif.size)window.GOREV?.bosta()}})}
function olay(tip,sart=()=>true,yalniz){if(!M.calisiyor)return 0;let n=0;for(const k of P.karakterler){if(yalniz&&k.id!==yalniz)continue;for(const b of k.ws?.blocks?.blocks||[])if(b.type===tip&&sart(b)){baslat(b,k.id);n++}}UYG.durumYaz();return n}
/* klavye ve ekrandaki tuşlar */
const basili=new Set(),TU={ArrowRight:'sag',ArrowLeft:'sol',ArrowUp:'yukari',ArrowDown:'asagi',' ':'bosluk'};
const tusVar=()=>JSON.stringify(P.karakterler).includes('"o_tus"');
setInterval(()=>{if(M.calisiyor)for(const t of basili)olay('o_tus',b=>b.fields.T===t)},45);
function tusBas(t,v){if(!v)return basili.delete(t);if(basili.has(t))return;basili.add(t);if(!M.calisiyor)M.basla();olay('o_tus',b=>b.fields.T===t)}
addEventListener('keydown',e=>{const t=TU[e.key];if(!t||!M.calisiyor||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||!tusVar())return;e.preventDefault();e.stopPropagation();tusBas(t,1)},true);
addEventListener('keyup',e=>TU[e.key]&&tusBas(TU[e.key],0),true);addEventListener('blur',()=>basili.clear());
Object.assign(M,{D,ciz,tusBas,tusVar,parmak:{x:240,y:180},ilkDurum,SES,ses:ac,
 hazirla(){M.tur++;M.aktif.clear();M.sayac={};M.gorulen=null;M.emin=0;window.speechSynthesis?.cancel();ilkDurum();UYG.parlaSil();M.sahne=P.sahne;UYG.sahneGoster(P.sahne);UYG.sayaclar();window.GOREV?.sifirla();P.karakterler.forEach(k=>ciz(k.id))},
 basla(){ac();M.hazirla();M.calisiyor=true;P.karakterler.forEach(k=>ciz(k.id));const n=olay('o_basla');UYG.durumYaz();return n},
 durdur(){M.calisiyor=false;M.tur++;M.aktif.clear();window.speechSynthesis?.cancel();for(const k in D){D[k].hal='';D[k].soz='';D[k].zip=0;ciz(k)}UYG.parlaSil();UYG.durumYaz()},
 dokun(id){if(!M.calisiyor){ac();M.calisiyor=true}const n=olay('o_dokun',undefined,id);UYG.durumYaz();return n},
 tek(b,id){ac();M.calisiyor=true;if(b.type.startsWith('z_')&&b.fields)M.gorulen=b.fields.Z;baslat(b,id);UYG.durumYaz()},
 gordu(s){ac();M.gorulen=s.id;M.emin=s.emin;if(!M.calisiyor)M.calisiyor=true;const n=s.id?olay('z_gorunce',b=>b.fields.Z===s.id):olay('z_tanimayinca');UYG.durumYaz();return n}
});
window.MOTOR=M;
})();
