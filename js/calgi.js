/* Gerçek çalgı kayıtları ve müzikler. Dosyalar ses/calgi/ içindedir, yalnızca gerekince yüklenir.
   Kaynak: MuseScore General (MIT) ve Versilian Community Sample Library (CC0). Ezgiler özgün ya da telifi bitmiş eserlerdir. */
(function(){
const M=MOTOR,T=window.CALGI_LISTE||{nota:{},vur:[],sure:{}},Y={},H={};window.SESV={};
const cozucu=()=>new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100);let cz;
const dizi=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
/* baştaki sessizlik atlanır ki ses bloğa basınca hemen gelsin */
const ac=b=>new Promise((r,j)=>{cz??=cozucu();cz.decodeAudioData(dizi(b),r,j)}).then(b=>{const d=b.getChannelData(0),n=Math.min(d.length,6000);let i=0;while(i<n&&Math.abs(d[i])<.004)i++;return{b,bas:Math.max(0,i-20)/b.sampleRate}});
/* dosya script olarak gelir: internetsiz sürümde de çalışır */
function yukle(ad){return Y[ad]??=new Promise((r,j)=>{const e=document.createElement('script');e.src=`ses/calgi/${ad}.js?v=2`;e.onload=async()=>{e.remove();try{const v=SESV[ad];delete SESV[ad];if(typeof v==='string')H[ad]=await ac(v);else{const o={};await Promise.all(Object.entries(v).map(async([k,b])=>o[k]=await ac(b)));H[ad]=o}r(H[ad])}catch(q){j(q)}};e.onerror=()=>{e.remove();delete Y[ad];j(Error('yok'))};document.head.append(e)})}
function cal(s,{hiz=1,duzey=1,sn=0,son=.12}={}){const a=M.ses(),k=a.createBufferSource(),g=a.createGain(),t=a.currentTime;k.buffer=s.b;k.playbackRate.value=hiz*(M.ince||1);g.gain.value=duzey;if(sn){g.gain.setValueAtTime(duzey,t+sn);g.gain.exponentialRampToValueAtTime(.001,t+sn+son)}k.connect(g).connect(M.cikis(a));k.start(t,s.bas);if(sn)k.stop(t+sn+son+.02);return k}
/* uzun süren çalgılar yumuşak, telliler tınlayarak biter */
const TINLAR=new Set(['piyano','epiyano','gitar','baglama','kanun','arp','vibrafon','kutu','celik','marimba','ksilofon','pizz']);
function nota(ad,m,sn){if(!T.nota[ad])return false;const h=H[ad];if(!h){yukle(ad).catch(()=>{});return false}let k=0;for(const n in h)if(!k||Math.abs(n-m)<Math.abs(k-m))k=+n;cal(h[k],{hiz:2**((m-k)/12),duzey:.75,sn,son:TINLAR.has(ad)?.45:.14});return true}
function vur(ad){if(!T.vur.includes(ad))return false;if(!H.vurmali){yukle('vurmali').catch(()=>{});return false}const s=H.vurmali[ad];if(!s)return false;cal(s,{duzey:.9});return true}
/* hazır ses ya da müzik: yüklenmemişse yüklenir yüklenmez çalar; o arada durdurulduysa çalmaz */
let sira=0;function kayit(ad){const n=T.sure[ad];if(!n)return 0;const f=dos(ad);if(H[f])cal(H[f],{duzey:n>6000?.62:.85});else{const no=sira,z=Date.now();yukle(f).then(s=>{if(no===sira&&Date.now()-z<6000)cal(s,{duzey:n>6000?.62:.85})}).catch(()=>{if(no===sira)eski[ad]?.()})}return n/(M.ince||1)}
const KS=new Set(T.kisa||[]),dos=ad=>KS.has(ad)?'k_'+ad:ad,eski={};for(const ad in T.sure){eski[ad]=M.SES[ad];M.SES[ad]=()=>kayit(ad)}
/* projede geçen sesleri önceden getir */
let son='';function hazirla(p=window.P){if(!p)return;const s=JSON.stringify(p.karakterler?.map(k=>k.ws)||'');if(s===son)return;son=s;const l=new Set;if(window.GOREV?.aktif)yukle('k_bolum').catch(()=>{});for(const[,k]of s.matchAll(/"F":"(\w+)"/g)){if(T.sure[k])l.add(dos(k));if(T.nota[k]&&s.includes('mz_calgi'))l.add(k)}if(/"mz_nota"|"s_nota"/.test(s))l.add('piyano');if(s.includes('"mz_vur"'))l.add('vurmali');[...l].slice(0,14).forEach(k=>yukle(k).catch(()=>{}))}
setInterval(()=>{if(document.visibilityState==='visible')hazirla()},1500);
window.CALGI={nota,vur,kayit,yukle,hazirla,dur(){sira++},get hazir(){return Object.keys(H)}};
})();
