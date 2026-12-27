/* Çizim masası: sahneyi ve karakteri çocuk kendisi çizer. Çizilen resimler RES içinde durur, projeler kimliğiyle kullanır. */
window.RES={};
(function(){
const RENK=['#1d2433','#7b8794','#ffffff','#7a4a28','#d8392f','#f0742b','#ffc928','#8fc23c','#2f8f46','#19a7a0','#5db7ee','#2563c9','#7b46b5','#e86aa6','#f2c39b','#a9693c'];
const ARAC=[['firca','Fırça','M8 40q2-10 9-11l5 5q-1 8-14 6zM19 27L38 6l5 5-20 20z'],['doldur','Boya','M8 26L24 8l16 16-16 14zM24 8l-6-5M41 30q6 9 0 11-6-2 0-11z'],['silgi','Silgi','M7 31L26 10l15 13-16 18H15zM16 20l16 14'],['cizgi','Çizgi','M8 40L40 8'],['kare','Kare','M9 11h30v26H9z'],['daire','Daire','M24 8a16 16 0 1 0 .1 0z']];
const ac=({tur,ad='',kaynak,bitti})=>{
 const W=tur==='sahne'?960:800,H=tur==='sahne'?720:848,d=document.createElement('div');d.id='cizer';d.setAttribute('role','dialog');d.setAttribute('aria-label','Çizim masası');
 d.innerHTML=`<div class="cz-ust"><b>${tur==='sahne'?'Sahneni çiz':'Karakterini çiz'}</b><input id="czAd" maxlength="18" aria-label="Adı" placeholder="Adı ne olsun?"><button id="czYukle">Resim yükle</button><button id="czGeri">Geri al</button><button id="czSil">Temizle</button><button id="czVaz">Vazgeç</button><button id="czTamam">Bitti</button></div>
 <div class="cz-orta"><div class="cz-arac">${ARAC.map(([k,a,p])=>`<button data-a="${k}"><svg viewBox="0 0 48 48"><path d="${p}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>${a}</button>`).join('')}</div>
 <div class="cz-alan"><canvas id="czT" width="${W}" height="${H}" class="${tur}"></canvas></div>
 <div class="cz-renk">${RENK.map(r=>`<button data-r="${r}" style="background:${r}" aria-label="renk ${r}"></button>`).join('')}<label>Başka renk<input type="color" id="czRenk" value="#2563c9"></label><div class="cz-kalin">${[8,20,44].map(k=>`<button data-k="${k}" aria-label="kalınlık ${k}"><i style="width:${8+k*.5}px;height:${8+k*.5}px"></i></button>`).join('')}</div></div></div>`;
 document.body.append(d);const q=s=>d.querySelector(s),T=q('#czT'),x=T.getContext('2d',{willReadFrequently:true});q('#czAd').value=ad;let arac='firca',renk='#2563c9',kal=20,gec=[],el=new Map();
 const zemin=()=>{x.globalCompositeOperation='source-over';if(tur==='sahne'){x.fillStyle='#fff';x.fillRect(0,0,W,H)}else x.clearRect(0,0,W,H)};zemin();
 const sakla=()=>{gec.push(x.getImageData(0,0,W,H));if(gec.length>25)gec.shift()};
 const sec=()=>{d.querySelectorAll('[data-a]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===arac));d.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===renk));d.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===kal))};sec();
 const koy=(im,tam)=>{const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,o=tam?Math.max(W/w,H/h):Math.min(W/w,H/h);x.drawImage(im,(W-w*o)/2,(H-h*o)/2,w*o,h*o)};
 (async()=>{for(const u of kaynak||[]){const im=new Image;im.src=u.src||u;try{await im.decode()}catch{continue}u.kutu?x.drawImage(im,...u.kutu.map((v,i)=>v*(i%2?H/212:W/200))):koy(im,tur==='sahne')}})();
 const yer=e=>{const r=T.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 function kalem(){x.lineCap=x.lineJoin='round';x.lineWidth=kal*(arac==='silgi'?1.6:1);x.strokeStyle=x.fillStyle=arac==='silgi'?'#fff':renk;x.globalCompositeOperation=arac==='silgi'&&tur!=='sahne'?'destination-out':'source-over'}
 function doldur(X,Y){X=X|0;Y=Y|0;if(X<0||Y<0||X>=W||Y>=H)return;const im=x.getImageData(0,0,W,H),p=new Uint32Array(im.data.buffer),b=im.data,i0=(Y*W+X)*4,h=[b[i0],b[i0+1],b[i0+2],b[i0+3]],n=parseInt(renk.slice(1),16),yeni=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;
  const ben=k=>{const i=k*4;return Math.abs(b[i+3]-h[3])<90&&(h[3]<40||Math.abs(b[i]-h[0])+Math.abs(b[i+1]-h[1])+Math.abs(b[i+2]-h[2])<90)},gor=new Uint8Array(W*H),y=[Y*W+X];gor[y[0]]=1;const l=[];
  while(y.length){const k=y.pop();l.push(k);const c=k%W;for(const m of[c?k-1:-1,c<W-1?k+1:-1,k-W,k+W])if(m>=0&&m<W*H&&!gor[m]&&ben(m)){gor[m]=1;y.push(m)}}
  /* kenarda boşluk kalmasın diye boya bir piksel taşar */
  for(const k of l){p[k]=yeni;const c=k%W;for(const m of[c?k-1:-1,c<W-1?k+1:-1,k-W,k+W])if(m>=0&&m<W*H&&!gor[m])p[m]=yeni}x.putImageData(im,0,0)}
 T.onpointerdown=e=>{if(e.button>0)return;e.preventDefault();T.setPointerCapture(e.pointerId);const[a,b]=yer(e);if(!el.size)sakla();if(arac==='doldur'){x.globalCompositeOperation='source-over';doldur(a,b);return}el.set(e.pointerId,{a,b,ilk:gec.at(-1),x0:a,y0:b});kalem();if(arac==='firca'||arac==='silgi'){x.beginPath();x.arc(a,b,x.lineWidth/2,0,7);x.fill()}};
 T.onpointermove=e=>{const s=el.get(e.pointerId);if(!s)return;const l=e.getCoalescedEvents?.()||[];for(const v of l.length?l:[e]){const[a,b]=yer(v);kalem();if(arac==='firca'||arac==='silgi'){x.beginPath();x.moveTo(s.a,s.b);x.lineTo(a,b);x.stroke()}else{x.putImageData(s.ilk,0,0);x.beginPath();if(arac==='cizgi'){x.moveTo(s.x0,s.y0);x.lineTo(a,b)}else if(arac==='kare')x.rect(Math.min(a,s.x0),Math.min(b,s.y0),Math.abs(a-s.x0),Math.abs(b-s.y0));else x.ellipse((a+s.x0)/2,(b+s.y0)/2,Math.abs(a-s.x0)/2,Math.abs(b-s.y0)/2,0,0,7);x.stroke()}s.a=a;s.b=b}};
 T.onpointerup=T.onpointercancel=e=>el.delete(e.pointerId);
 const kapat=()=>{removeEventListener('keydown',tus);d.remove()},geri=()=>{const g=gec.pop();if(g)x.putImageData(g,0,0)},tus=e=>{if(e.target.tagName==='INPUT')return;if((e.ctrlKey||e.metaKey)&&e.key==='z')geri()};addEventListener('keydown',tus);
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset;if(v.a)arac=v.a;if(v.r){renk=v.r;if(arac==='silgi')arac='firca'}if(v.k)kal=+v.k;sec();if(b.id==='czGeri')geri();if(b.id==='czSil'){sakla();zemin()}if(b.id==='czVaz')kapat();
  if(b.id==='czYukle'){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{try{const u=URL.createObjectURL(i.files[0]),im=new Image;im.src=u;await im.decode();sakla();x.globalCompositeOperation='source-over';koy(im,tur==='sahne');URL.revokeObjectURL(u)}catch{UYG.bildir('Bu resim açılamadı.')}};i.click()}
  if(b.id==='czTamam'){const s=son();if(!s)return UYG.bildir('Önce bir şey çiz.');const id=(tur==='sahne'?'s':'c')+'z'+Date.now().toString(36);RES[id]={ad:q('#czAd').value.trim()||(tur==='sahne'?'sahnem':'çizimim'),tur,...(tur==='sahne'?{veri:s}:s)};kapat();bitti(id)}};
 q('#czRenk').oninput=e=>{renk=e.target.value;if(arac==='silgi')arac='firca';sec()};
 function son(){if(tur==='sahne')return T.toDataURL('image/webp',.86);/* karakterin çevresindeki boşluğu at */const b=x.getImageData(0,0,W,H).data;let a0=W,b0=H,a1=-1,b1=-1;for(let i=0;i<W*H;i++)if(b[i*4+3]>12){const X=i%W,Y=i/W|0;if(X<a0)a0=X;if(X>a1)a1=X;if(Y<b0)b0=Y;if(Y>b1)b1=Y}if(a1<0)return null;const w=a1-a0+1,h=b1-b0+1,o=Math.min(480/w,500/h),c=document.createElement('canvas');c.width=500;c.height=530;c.getContext('2d').drawImage(T,a0,b0,w,h,(500-w*o)/2,520-h*o,w*o,h*o);/* beyaz çerçeve: karakter her sahnede seçilsin */const m=document.createElement('canvas');m.width=500;m.height=530;const y=m.getContext('2d');for(let i=0;i<24;i++)y.drawImage(c,Math.cos(i*.2618)*9,Math.sin(i*.2618)*9);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,500,530);return{veri:c.toDataURL('image/webp',.9),kon:m.toDataURL('image/webp',.7)}}
};
window.CIZER={ac};
/* çizilen resimleri de tanı */
const K=CIZIM.kar.bind(CIZIM),S=CIZIM.sahne;CIZIM.sahneler={beyaz:{ad:'Boş sahne'},...CIZIM.sahneler};
CIZIM.kar=(id,kos,kiy)=>RES[id]?`<svg viewBox="0 0 200 212" class="kar" aria-hidden="true"><g class="govde">${RES[id].kon?`<image href="${RES[id].kon}" width="200" height="212"/>`:""}<image href="${RES[id].veri}" width="200" height="212"/></g></svg>`:CIZIM.karakterler[id]||CIZIM.esya[id]?K(id,kos,kiy):'';
CIZIM.sahne=id=>RES[id]?RES[id].veri:id==='beyaz'||!CIZIM.sahneler[id]?"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Cpath d='M0 0h4v3H0z' fill='white'/%3E%3C/svg%3E":S(id);
CIZIM.sahneAd=id=>RES[id]?.ad||CIZIM.sahneler[id]?.ad||'sahne';CIZIM.karAd=id=>RES[id]?.ad||CIZIM.karakterler[id]?.ad;
CIZIM.karKaynak=id=>RES[id]?[RES[id].veri]:[{src:`img/${id}_govde.webp`,kutu:[-20,-24,240,260]}];
})();
