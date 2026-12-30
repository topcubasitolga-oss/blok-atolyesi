/* 1. seviye: simge blok düzenleyicisi. Blockly ile aynı veriyi okur ve yazar; bu yüzden seviye değişince proje aynı kalır.
   Aynı anda iki düzenleyici açılabilir (tahtada iki öğrenci). */
(function(){
const {B,KAT,simge,yeni,kimlik}=BLOK;
const coz=b=>{const l=[];while(b){const s=b.next?.block,o={...b};delete o.next;l.push({b:o,ic:Object.fromEntries((B[b.type]?.ic||[]).map(d=>[d,coz(b.inputs?.[d]?.block)]))});b=s}return l};
const kur=l=>{let son=null;for(let i=l.length-1;i>=0;i--){const o={...l[i].b,inputs:{...l[i].b.inputs}};for(const d in l[i].ic){const k=kur(l[i].ic[d]);k?o.inputs[d]={block:k}:delete o.inputs[d]}if(!Object.keys(o.inputs).length)delete o.inputs;if(son)o.next={block:son};son=o}return son};
class Simge{
 constructor(kap,kid){this.kid=kid;this.el=kap;kap.classList.add('sed');kap.innerHTML='<div class="sat"></div><div class="palet"><div class="sek"></div><div class="tas"></div></div>';
  this.sat=kap.querySelector('.sat');this.tas=kap.querySelector('.tas');this.sek=kap.querySelector('.sek');this.kat='olay';
  this.sek.innerHTML=Object.values(KAT).filter(k=>Object.entries(B).some(([t,b])=>b.k===k.id&&b.lv===1&&(!BLOK.izin||BLOK.izin.includes(t)))).map(k=>`<button data-k="${k.id}" class="kt" style="--r:${k.r}"><i>${simge(k.i)}</i>${k.ad}</button>`).join('')+(BLOK.izin?'':`<button data-ileri class="kt" style="--r:#4a5872"><i>${simge('islev')}</i>Daha fazla blok</button>`);
  this.sek.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.ileri!==undefined)return document.querySelector('[data-sv="3"]').click();if(b){this.kat=b.dataset.k;this.paletCiz()}};
  this.el.addEventListener('pointerdown',e=>this.bas(e));this.yukle();this.paletCiz()}
 get kar(){return P.karakterler.find(k=>k.id===this.kid)}
 yukle(){this.dizi=(this.kar?.ws?.blocks?.blocks||[]).slice().sort((a,b)=>(a.y||0)-(b.y||0)).map(b=>({x:b.x,y:b.y,l:coz(b)}));this.ciz()}
 kaydet(){UYG.gecmis();this.dizi=this.dizi.filter(d=>d.l.length);this.kar.ws={blocks:{languageVersion:0,blocks:this.dizi.map((d,i)=>({...kur(d.l),x:30,y:30+i*10}))}};this.kar.duzenle=true;UYG.degisti();this.ciz()}
 paletCiz(){this.sek.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===this.kat));this.tas.innerHTML=Object.entries(B).filter(([t,b])=>b.k===this.kat&&b.lv===1&&(!BLOK.izin||BLOK.izin.includes(t))).map(([t])=>`<div class="yer">${this.tasCiz({b:yeni(t,t==='z_gorunce'?{}:{}),ic:{}},t)}<small>${B[t].kisa}</small></div>`).join('')}
 deger(n){const {b}=n,t=B[b.type],a=Object.entries(t.a||{})[0];if(!a)return'';const[ad,o]=a,g=b.inputs?.[ad];if(o.t!=='sec'&&g?.block)return'<i class="dg">?</i>';
  if(o.t==='num')return`<i class="dg">${String(+g?.shadow?.fields.NUM||0).replace('.',',')}</i>`;if(o.t==='yazi')return`<i class="dg yz">${UYG.kacis(g?.shadow?.fields.TEXT||'')}</i>`;
  const v=b.fields?.[ad];if(ad==='R'&&!(P.haber||[]).some(h=>h.id===v))return`<i class="dg rk ${v}"></i>`;const l=(typeof o.o==='function'?o.o():o.o).find(x=>x[1]===v);return`<i class="dg yz">${UYG.kacis(l?.[0]||'?')}</i>`}
 tasCiz(n,palet){const t=B[n.b.type];if(!t)return'';const kilit=t.lv>1&&!palet;return`<div class="blk ${t.hat?'hat':''} ${t.son?'son':''} ${kilit?'kil':''}" ${palet?`data-yeni="${palet}"`:`data-id="${n.b.id}"`} style="--r:${KAT[t.k].r}" role="button" tabindex="0" title="${UYG.kacis(t.kisa||'')}">${simge(t.i)}${kilit?`<i class="dg yz">${UYG.kacis(t.kisa)}</i>`:this.deger(n)}</div>`}
 zincirCiz(l,yol){return l.map((n,i)=>{const t=B[n.b.type],y=`${yol}.${i}`;const yv=`<b class="yuva" data-y="${yol}" data-i="${i}"></b>`;
   if(!t?.ic)return yv+this.tasCiz(n);return yv+`<div class="kap" data-kap="${n.b.id}" style="--r:${KAT[t.k].r}">${this.tasCiz(n)}${t.ic.map(d=>`<div class="ici">${this.zincirCiz(n.ic[d],y+'.'+d)}</div>`).join('')}</div>`}).join('')+`<b class="yuva" data-y="${yol}" data-i="${l.length}"></b>`}
 ciz(){this.sat.innerHTML=this.dizi.map((d,i)=>`<div class="dz">${this.zincirCiz(d.l,''+i)}</div>`).join('')+(this.dizi.length?'':`<p class="bos">Kod sayfan boş.<br>Bir blok seç ve buraya sürükle.</p>`)}
 liste(yol){const p=yol.split('.');let l=this.dizi[+p[0]].l;for(let i=1;i<p.length;i+=2)l=l[+p[i]].ic[p[i+1]];return l}
 bul(id,l,yol){if(!l){for(let i=0;i<this.dizi.length;i++){const r=this.bul(id,this.dizi[i].l,''+i);if(r)return r}return null}for(let i=0;i<l.length;i++){if(l[i].b.id===id)return{l,i,yol,n:l[i]};for(const d in l[i].ic){const r=this.bul(id,l[i].ic[d],`${yol}.${i}.${d}`);if(r)return r}}return null}
 bas(e){const el=e.target.closest('.blk');if(!el||!this.el.contains(el)||e.button>0)return;e.preventDefault();UYG.kapat();
  const x0=e.clientX,y0=e.clientY,pid=e.pointerId,kayitli=el.dataset.id;let gol=null,grup=null,hedef=null,ust=null;const r0=el.getBoundingClientRect();
  const basla=()=>{if(kayitli){const r=this.bul(kayitli);grup=r.l.splice(r.i);const kopan=[...this.sat.querySelectorAll('[data-id]')].filter(q=>this.icinde(grup,q.dataset.id));kopan.forEach(q=>(q.closest(`[data-kap="${q.dataset.id}"]`)||q).classList.add('gidiyor'))}else grup=[{b:yeni(el.dataset.yeni),ic:Object.fromEntries((B[el.dataset.yeni].ic||[]).map(d=>[d,[]]))}];
   gol=document.createElement('div');gol.className='golge dz';gol.innerHTML=this.zincirCiz(grup,'g');gol.style.setProperty('--t',getComputedStyle(this.el).getPropertyValue('--t'));document.body.append(gol)};
  const git=v=>{if(v.pointerId!==pid)return;if(!gol){if(Math.hypot(v.clientX-x0,v.clientY-y0)<9)return;basla()}
   const X=r0.left+v.clientX-x0,Y=r0.top+v.clientY-y0;gol.style.transform=`translate(${X}px,${Y}px)`;ust?.classList.remove('acik');ust=null;hedef=null;
   const pal=this.el.querySelector('.palet').getBoundingClientRect(),alan=this.sat.getBoundingClientRect();const at=(v.clientX>=pal.left&&v.clientX<=pal.right&&v.clientY>=pal.top&&v.clientY<=pal.bottom)||v.clientY>alan.bottom||v.clientX<alan.left||v.clientX>alan.right||v.clientY<alan.top;this.el.classList.toggle('sil',at&&!!kayitli);if(at)return;
   hedef='yeni';if(B[grup[0].b.type].hat)return;const h=r0.height;let en=h*1.1;
   this.sat.querySelectorAll('.yuva').forEach(q=>{if(q.closest('.gidiyor'))return;const l=q.dataset.y,i=+q.dataset.i,z=l.split('.').length===1,d=this.liste(l);if(i>d.length)return;if(z&&i===0&&d.length&&B[d[0].b.type]?.hat)return;if(i>0&&B[d[i-1]?.b.type]?.son)return;const r=q.getBoundingClientRect(),m=Math.hypot(r.left-X,(r.top+r.height/2-Y-h/2)*1.2);if(m<en){en=m;ust=q}});if(ust){ust.classList.add('acik');hedef=ust}};
  const bit=v=>{if(v.pointerId!==pid)return;removeEventListener('pointermove',git);removeEventListener('pointerup',bit);removeEventListener('pointercancel',bit);this.el.classList.remove('sil');
   if(!gol){if(kayitli)this.dokun(kayitli,el,y0<r0.top+r0.height*.42);else{const g=[{b:yeni(el.dataset.yeni),ic:Object.fromEntries((B[el.dataset.yeni].ic||[]).map(d=>[d,[]]))}];this.ekleSona(g)}return}
   gol.remove();if(hedef==='yeni')this.dizi.push({l:grup});else if(hedef){const l=this.liste(hedef.dataset.y),i=+hedef.dataset.i;if(B[grup.at(-1).b.type].son&&i<l.length){const k=l.splice(i);this.dizi.push({l:k})}l.splice(i,0,...grup)}this.kaydet()};
  addEventListener('pointermove',git);addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
 icinde(l,id){return l.some(n=>n.b.id===id||Object.values(n.ic).some(k=>this.icinde(k,id)))}
 ekleSona(g){const s=this.dizi.at(-1)?.l;if(!s||B[g[0].b.type].hat||B[s.at(-1)?.b.type]?.son)this.dizi.push({l:g});else s.push(...g);this.kaydet();this.sat.scrollTop=1e6}
 dokun(id,el,ustten){const r=this.bul(id);if(!r)return;/* üst yarısına dokununca kod çalışır, değerine dokununca değer açılır */const cal=()=>{const d=this.dizi.find(d=>this.icinde(d.l,id));d&&UYG.calistir(()=>kur(d.l),this.kid)};const b=r.n.b,t=B[b.type];if(t.lv>1)return UYG.bildir('Bu blok üst seviyede yapılmış. Değiştirmek için Blok ya da İleri seviyeye geç.');
  const a=Object.entries(t.a||{})[0];if(!a||ustten)return cal();const[ad,o]=a;if(b.type==='s_ses')return UYG.sesSec(b.fields.F,v=>{const q=this.bul(id).n.b;q.fields={...q.fields,F:v};this.kaydet()});if(o.t!=='sec'&&b.inputs?.[ad]?.block)return UYG.bildir('Bu değer İleri seviyede bir blokla hesaplanıyor.');
  UYG.deger(el,o,o.t==='num'?+b.inputs[ad].shadow.fields.NUM:o.t==='yazi'?b.inputs[ad].shadow.fields.TEXT:b.fields[ad],v=>{const q=this.bul(id).n.b;if(o.t==='sec')q.fields={...q.fields,[ad]:v};else q.inputs={...q.inputs,[ad]:{shadow:{...q.inputs[ad].shadow,fields:o.t==='num'?{NUM:v}:{TEXT:v}}}};this.kaydet()},ad)}
 parla(id,v){this.sat.querySelector(`[data-id="${id}"]`)?.classList.toggle('parla',v)}
}
/* yalnızca göstermek için: çözüm kodu */
Simge.goster=(l,yeniMi)=>{const s=Object.create(Simge.prototype),e=document.createElement('div');e.className='sed gos';e.innerHTML='<div class="sat">'+l.map((b,i)=>`<div class="dz">${s.zincirCiz(coz(b),''+i)}</div>`).join('')+'</div>';e.querySelectorAll('[data-id]').forEach(q=>{q.removeAttribute('tabindex');if(yeniMi(q.dataset.id))q.classList.add('yenib')});return e};
window.SIMGE=Simge;
})();
