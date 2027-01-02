/* 81 İl (Türkiye Pasaportu): yayındaki bölgelerin duraklarını ve bölge finali oyununu Yolculuk motoruna (gorev.js) bağlar.
   oynat.js'ten sonra, gorev.js'ten ÖNCE yüklenir. Duraklar YOL.B'nin sonuna eklenir; pas alanı hangi bölgeden olduğunu söyler.
   Yolculuk ve Oyun yap listeleri pas alanı olanları göstermez; bunlar 81 İl sayfasından (pasaport.html) açılır. */
(function(){const P=window.PAS;if(!P||!window.YOL)return;const B=YOL.B;
for(const id of P.YAYIN){const bl=P.BOLUM[id];if(!bl)continue;
 for(const d of bl.duraklar){d.pas=id;B.push(d)}
 const o=P.OYUN.find(o=>o.bolge===id);if(!o)continue;
 /* oyunlar.js'teki döngünün aynısı: adımlara karakter, çözüm ve önceki adımın kodu eklenir */
 o.oyun=1;o.ad=o.yer;o.pas=id;o.final=1;o.g.forEach((t,i)=>{const n=i+1;t.oyun=1;t.kar=o.kar(n);t.coz=()=>o.kod(n);t.onceki=i?()=>o.kod(i):null;t.sahneler=o.sahneler||[o.sah];if(o.hazir&&!i)t.hazir=o.hazir});
 B.push(o);if(P.FIKIR?.[o.id]&&window.OYNAT?.FIKIR)OYNAT.FIKIR[o.id]=P.FIKIR[o.id]}
/* yeni blokların açıklamaları: sitede olanın üstüne yazılmaz */
for(const[k,v]of Object.entries(P.ACIK))if(!YOL.ACIK[k])YOL.ACIK[k]=v;
/* bir bölgenin durakları ve finali, YOL.B içindeki sıra numaralarıyla */
P.sirali=bolge=>B.map((b,i)=>b.pas===bolge?i:-1).filter(i=>i>=0);
/* 81 İl sayfasına dön. neden: 'kilit' (ücretli il), 'sira' (önceki durak bitmedi), 'damga' (il bitti) */
P.don=(d,neden)=>{location.href='pasaport.html#'+(d?.pas||'')+(neden?'/'+neden+'/'+d.id:'')};
})();
