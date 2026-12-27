/* Çizim tanıyan küçük yapay zekâ. Tamamen bu cihazda çalışır, hiçbir çizim dışarı gönderilmez.
   Bir çizim = çizgi listesi: [{c:renk, w:kalınlık, p:[x,y,x,y,...]}] (0-300 kare tuval) */
(function(g){
const norm=(v,k=1)=>{const s=Math.hypot(...v)||1;return v.map(x=>x/s*k)};
function renkGrubu(c){const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
 if(mx-mn<45)return mx<90?0:1;let h=mx===r?((g-b)/(mx-mn)+6)%6:mx===g?(b-r)/(mx-mn)+2:(r-g)/(mx-mn)+4;h*=60;return h<18||h>330?2:h<48?3:h<75?4:h<170?5:h<255?6:7}
function ozellik(ciz,d){ // d: çoğaltma (küçük döndürme, kaydırma, ölçek)
 const co=Math.cos(d?.a||0),si=Math.sin(d?.a||0);let S=[],x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const s of ciz){const q=[];for(let i=0;i<s.p.length;i+=2){const x=s.p[i]*co-s.p[i+1]*si*1,y=s.p[i]*si+s.p[i+1]*co;q.push(x*(d?.sx||1),y*(d?.sy||1))}S.push({c:s.c,q});for(let i=0;i<q.length;i+=2){x0=Math.min(x0,q[i]);x1=Math.max(x1,q[i]);y0=Math.min(y0,q[i+1]);y1=Math.max(y1,q[i+1])}}
 const W=x1-x0||1,H=y1-y0||1,m=Math.max(W,H,20),ox=(x0+x1)/2-m/2-(d?.dx||0)*m,oy=(y0+y1)/2-m/2-(d?.dy||0)*m;
 const yon=new Array(5*5*4).fill(0),dol=new Array(64).fill(0),ren=new Array(8).fill(0);
 const yay=(dizi,n,x,y,k,w,adim=1,i0=0)=>{const fx=x*n-.5,fy=y*n-.5,ix=Math.floor(fx),iy=Math.floor(fy);for(let a=0;a<2;a++)for(let b=0;b<2;b++){const X=ix+a,Y=iy+b;if(X<0||Y<0||X>=n||Y>=n)continue;dizi[(Y*n+X)*adim+i0]+=w*(a?fx-ix:1-fx+ix)*(b?fy-iy:1-fy+iy)}};
 for(const s of S){const q=s.q,rg=renkGrubu(s.c);if(q.length===2){yay(dol,8,(q[0]-ox)/m,(q[1]-oy)/m,0,.05);ren[rg]+=.05}
  for(let i=2;i<q.length;i+=2){const ax=(q[i-2]-ox)/m,ay=(q[i-1]-oy)/m,bx=(q[i]-ox)/m,by=(q[i+1]-oy)/m,L=Math.hypot(bx-ax,by-ay);if(!L)continue;
   let t=Math.atan2(by-ay,bx-ax);if(t<0)t+=Math.PI;const ft=t/Math.PI*4,t0=Math.floor(ft)%4,k=ft-Math.floor(ft),N=Math.max(1,Math.ceil(L/.05));ren[rg]+=L;
   for(let j=0;j<N;j++){const u=(j+.5)/N,x=ax+(bx-ax)*u,y=ay+(by-ay)*u;yay(yon,5,x,y,0,L/N*(1-k),4,t0);yay(yon,5,x,y,0,L/N*k,4,(t0+1)%4);yay(dol,8,x,y,0,L/N)}}}
 return [...norm(yon.map(Math.sqrt),1),...norm(dol.map(Math.sqrt),1),...norm(ren,.18),Math.max(-.6,Math.min(.6,Math.log(W/H)))];
}
const nokta=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s},kos=(a,b)=>nokta(a,b)/(Math.hypot(...a)*Math.hypot(...b)||1);
class Model{
 constructor(){this.sinif=[]}
 ogret(siniflar){ // siniflar:[{id,ornek:[çizim]}] -> çok sınıflı lojistik regresyon
  const S=siniflar.filter(s=>s.ornek.length);this.sinif=S.map(s=>s.id);this.ham=S.map(s=>s.ornek.map(o=>ozellik(o)));if(!S.length)return;
  let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647-.5,X=[],Y=[];
  S.forEach((s,k)=>{const tekrar=Math.ceil(60/s.ornek.length);s.ornek.forEach(o=>{for(let i=0;i<tekrar;i++){X.push(i?ozellik(o,{a:rnd()*.4,sx:1+rnd()*.3,sy:1+rnd()*.3,dx:rnd()*.08,dy:rnd()*.08}):ozellik(o));Y.push(k)}})});
  const D=X[0].length,C=S.length;this.W=[...Array(C)].map(()=>new Array(D+1).fill(0));
  for(let t=0;t<220;t++){const G=this.W.map(w=>w.map((v,i)=>i<D?v*.002:0));X.forEach((x,i)=>{const p=this.soft(x);for(let c=0;c<C;c++){const e=(p[c]-(Y[i]===c))/X.length;for(let j=0;j<D;j++)G[c][j]+=e*x[j];G[c][D]+=e}});this.W.forEach((w,c)=>{for(let j=0;j<=D;j++)w[j]-=4*G[c][j]})}
 }
 soft(x){const z=this.W.map(w=>nokta(x,w)+w[x.length]),m=Math.max(...z),e=z.map(v=>Math.exp(v-m)),s=e.reduce((a,b)=>a+b);return e.map(v=>v/s)}
 bak(ciz){ // {id|null, olasilik:{id:0-1}}
  if(!this.sinif.length||!ciz.length)return null;const x=ozellik(ciz),p=this.soft(x),i=p.indexOf(Math.max(...p));
  const benzer=this.ham.map(h=>Math.max(...h.map(o=>kos(o,x)))),guven=Math.max(0,Math.min(1,(benzer[i]-.7)/.13)),ol={};
  this.sinif.forEach((s,k)=>ol[s]=p[k]*guven);return{id:ol[this.sinif[i]]>=.5?this.sinif[i]:null,ol,emin:Math.round(ol[this.sinif[i]]*100),benzer:benzer[i]};
 }
}
/* başlangıç örnekleri: çocuk eliyle çizilmiş gibi titrek elma ve armutlar */
function ornekCiz(tur,t){let r=t*7919+(tur==='elma'?3:101);const R=()=>(r=(r*16807)%2147483647)/2147483647-.5;for(let i=0;i<5;i++)R();
 const p=[],e=1+R()*.25,f1=R()*6,f2=R()*6,cx=150+R()*30,cy=165+R()*16,b=80+R()*24;
 for(let i=0;i<=40;i++){const a=i/40*Math.PI*2-Math.PI/2,tit=1+.04*Math.sin(a*3+f1)+.025*Math.sin(a*5+f2);let x,y;
  if(tur==='elma'){const cuk=1-.26*Math.exp(-((Math.abs(a+Math.PI/2)%(Math.PI*2))**2)*7)-(a>4.4?.26*Math.exp(-((a-Math.PI*1.5)**2)*7):0);x=Math.cos(a)*b*e*cuk;y=Math.sin(a)*b*cuk}
  else{const s=Math.sin(a),gen=s<0?.62+.38*(1+s):1;x=Math.cos(a)*b*.82*e*gen;y=s*b*(s<0?1.3:.88)}
  p.push(Math.round(cx+x*tit),Math.round(cy+y*tit))}
 const ust=tur==='elma'?cy-b*.72:cy-b*1.3,o=[{c:tur==='elma'?'#d8392f':'#6f9e2c',w:9,p}];
 o.push({c:'#7a4a28',w:9,p:[cx+R()*6,ust,cx+4+R()*8,ust-16,cx+10+R()*14,ust-32].map(Math.round)});
 if(t%2)o.push({c:'#4e9e3f',w:9,p:[cx+8,ust-20,cx+26,ust-36,cx+48,ust-30,cx+30,ust-16,cx+8,ust-20].map(Math.round)});
 return o}
g.ZEKA={Model,ozellik,ornekCiz};if(typeof module!=='undefined')module.exports=g.ZEKA;
})(typeof window!=='undefined'?window:globalThis);
