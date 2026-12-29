/* Büyük oyun kipi (başlangıç ve bitiş kartı, rekor), Pars'ın ipucu balonu, puan efekti ve “şimdi değiştir” fikirleri */
(function(){
const $=s=>document.querySelector(s);
/* skor: durana kadar oynanır, en yüksek puan rekordur. sure: hedefe ulaşınca biter, en kısa süre rekordur. ötekiler izlenir */
const TUR={oybalon:'skor',oykedi:'skor',oymaymun:'skor',oypong:'skor',oykus:'skor',oyuzay:'skor',oyyilan:'skor',oyelma:'sure',oyrobot:'sure',oyyol:'sure',oykonsol:'sure',oyportakal:'sure',oykopek:'sure',oyengel:'sure',oylabirent:'sure',oysapan:'sure',oytugla:'sure',oykurabiye:'sure'};
const HEDEF={oyelma:'60 saniyede 10 puan topla. Böceklere dikkat!',oykedi:'Kediye yakalanmadan en az 2 peynir topla.',oykus:'Borulara çarpmadan en az 2 geçit geç.',oyyilan:'Kenara değmeden en az 4 elma ye.',oypong:'Topu kaçırmadan en az 5 kez vur.',oyuzay:'Canların bitmeden en az 5 daire vur.',oylabirent:'Labirentin çıkışını bul.'};
const FIKIR={
oyaraba:['Mavi arabayı kazandır. Hangi hızı değiştireceksin?','Yarışa üçüncü bir araç ekle.','Kazanan araba bitişte dans etsin.'],
oyyuru:['Pars daha hızlı yürüsün.','Sahneyi değiştir, Pars başka bir şehirde gezsin.','Pars kenardan dönünce bir şey söylesin.'],
oyroket:['Roket Ay yerine başka bir sahneye insin.','Kalkmadan önce 3, 2, 1 diye geri say.','Astronot Ay’da dans etsin.'],
oypenguen:['Konuşmaları değiştir, kendi fıkranı anlat.','Sahneye üçüncü bir arkadaş ekle.','Sesini kaydet, karakterler senin sesinle konuşsun.'],
oygol:['Topun yerine başka bir eşya koy.','Golden sonra futbolcu sevinsin.','Sahneye bir kaleci ekle.'],
oypiyano:['Beşinci bir meyve ekle, yeni bir nota ver.','Bildiğin bir şarkıyı çalmayı dene.','Çalınca meyveler büyüsün.'],
oyakvaryum:['Yeni bir deniz canlısı ekle.','Balıklar daha yavaş yüzsün.','Balığa dokununca konuşsun.'],
oybalon:['Süreyi 10 saniyeye indir. Kaç balon patlatabilirsin?','Balonu küçült, oyun zorlaşsın.','İkinci bir balon ekle, o 2 puan versin.'],
oykopek:['Balık daha hızlı kaçsın.','Sahneye bir denizanası ekle, değince puan götürsün.','Köpek balığı her balıkta biraz büyüsün.'],
oykedi:['Kedi daha hızlı koşsun.','İkinci bir kedi ekle.','5 peynir toplanınca fare kazansın ve oyun bitsin.'],
oyelma:['Altın elma ekle: daha hızlı düşsün, 3 puan versin.','Süreyi 30 saniye yap. Yine de yetişebilir misin?','Sepet her elmada biraz küçülsün.'],
oyrobot:['Parka iki yeni çöp ekle.','Süre koy: 15 saniyede temizlenmezse oyun bitsin.','Çiçek yerine başka bir sürpriz çıksın.'],
oyyol:['Yola dördüncü bir araç ekle.','Kamyonu hızlandır.','Kurbağa 3 kez geçince oyun bitsin ve kurbağa dans etsin.'],
oykonsol:['Beşinci bir düğme ekle: uçak dönsün.','Yıldıza dokununca uçak büyüsün.','Bir bulut ekle, uçak değince puan götürsün.'],
oyportakal:['Portakalın yerine sevdiğin yemeği koy.','İksir bir kez değil, iki kez küçültsün.','Dinozor her lokmada bir şey söylesin.'],
oyengel:['Kaya daha hızlı gelsin.','Kaya yerine başka bir engel koy.','10 kaya geçince kazanılsın.'],
oymaymun:['Süreyi 30 saniye yap.','Çürük muz ekle, 5 puan götürsün.','Muz her seferinde daha küçük görünsün.'],
oypong:['Topu hızlandır.','Raket her vuruşta küçülmek yerine büyüsün.','Her 5 puanda bir ses çalsın.'],
oylabirent:['Yola bir kedi koy, değince başa dönülsün.','Labirente üç küçük peynir ekle.','30 saniyeyi geçince oyun bitsin.'],
oyquiz:['Soruları değiştir, kendi sorularını yaz.','Yanlış cevapta baykuş ipucu versin.','Beşinci bir soru ekle.'],
oykurabiye:['Robot daha hızlı kurabiye yapsın.','İkinci bir robot ekle, fiyatı 50 olsun.','100 kurabiyede kutlama yap.'],
oyses:['Kedi yerine başka bir karakter uçsun.','Yıldızlar daha sık gelsin.','Ses yerine boşluk tuşuyla uçur.'],
oyalarm:['Alarm sesini değiştir ya da kendi sesini kaydet.','Alarm çalınca bir karakter konuşsun.','Alarmı daha duyarlı yap.'],
oykus:['Geçidi daralt, oyun zorlaşsın.','Yer çekimini azalt. Kuş nasıl uçuyor?','Geçidin ortasına yıldız koy, 2 puan versin.'],
oysapan:['Karpuzların yerini değiştir.','Yer çekimini azalt, top daha uzağa gitsin.','Dördüncü bir hedef ekle.'],
oyuzay:['Daireler daha hızlı insin.','Can sayısını 5 yap.','Bir kalp ekle, roket değince can versin.'],
oytugla:['Tuğlalara bir sıra daha ekle.','Topu hızlandır.','Kırılan her tuğlada raket biraz küçülsün.'],
oyyilan:['Tırtıl daha hızlı gitsin.','Elma yerine başka bir yiyecek koy.','10 elmada oyun kazanılsın.']};
let C=null,t0=0,bitti=false,oldu=false,z=0,bz=0;
const az=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,kac=s=>UYG.kacis(String(s));
const say=n=>String(Math.round(n*10)/10).replace('.',',');
function kart(ic){let e=$('#oykart');if(!e){e=document.createElement('div');e.id='oykart';e.addEventListener('pointerdown',v=>v.stopPropagation());$('#sahne').append(e)}e.classList.remove('sayan');e.innerHTML=`<div class="oyk">${ic}</div>`;
 e.onclick=v=>{const q=v.target.closest('[data-w]')?.dataset.w;if(q==='oyna')geriSay();else if(q==='ben')C.ben()};return e}
/* çocuk hazırlansın: 3, 2, 1 */
function geriSay(){if(!C.tur||MOTOR.hiz<1||C.tur==='misafir'&&!tuslar())return $('#bBasla').click();MOTOR.hazirla();MOTOR.ses();const ben=C;let n=3;(function g(){if(C!==ben||MOTOR.calisiyor)return;if(!n)return $('#bBasla').click();const e=$('#oykart');e.classList.add('sayan');e.innerHTML=`<b class="gsy">${n--}</b>`;MOTOR.ton(n?440:660,0,.15,'sine',.15);z=setTimeout(g,650)})()}
/* oyunun nasıl yönetildiğini kodundan anlar */
function tuslar(){const j=JSON.stringify(P.karakterler),v=t=>j.includes(`"T":"${t}"`),l=[];if(v('sol')||v('sag')||v('yukari')||v('asagi'))l.push('Ok tuşlarıyla');if(v('bosluk'))l.push('Boşluk tuşuyla');if(!l.length&&/"parmak"|"a_px"|"a_py"/.test(j))l.push(j.includes('"a_basili"')?'Basılı tutup çekerek':'Fareyi ya da parmağını gezdirerek');else if(!l.length&&j.includes('"o_dokun"'))l.push('Dokunarak');return l.length?`<p class="tsl">${l.join(' ve ').replace(' ve B',' ve b')} oynanır.</p>`:''}
const rekorYazi=()=>{const r=C.rekor();return r===undefined?'':`<p class="rek">Rekorun: ${C.tur==='skor'?r+' puan':say(r)+' saniye'}</p>`};
const oynaD=m=>`<button class="oyb" data-w="oyna">${BLOK.simge('basla')||''}<span>${m}</span></button>`,benD=()=>`<button class="oyi" data-w="ben">${C.tur==='misafir'?'Kodunu aç':C.senlik?'Şenliğe dön':'Bunu ben yapacağım'}</button>`;
const hedef=(id,dene,ozet)=>HEDEF[id]||(dene||'').replace(/^Başla’ya bas(, sonra |\. |\.)/,'').replace(/^./,q=>q.toLocaleUpperCase('tr'))||ozet||'';
const giris=()=>C.tur==='misafir'?kart(`<h3>${kac(C.ad)}</h3>${C.yapan?`<p class="rek">Yapan: ${kac(C.yapan)}</p>`:''}${C.hedef?`<p>${kac(C.hedef)}</p>`:''}${tuslar()}${oynaD('Oyna')}`):kart(`<h3>${kac(C.ad)}</h3><p>${kac(C.hedef)}</p>${C.tur||/dokun/i.test(C.dene||'')?tuslar():''}${rekorYazi()}${oynaD(C.tur?'Oyna':'Başlat')}`);
function son(){if(bitti||!C)return;bitti=true;clearTimeout(z);const sn=(performance.now()-t0)/1000,p=+MOTOR.sayac.puan||0,r=C.rekor();let rek='',b,m;
 if(C.tur==='misafir'){b='Oyun bitti';m=JSON.stringify(P.karakterler).includes('"V":"puan"')?`${say(p)} puan topladın.`:'Beğendiysen kodunu aç, nasıl yapıldığına bak.'}
 else if(!C.tur){b='İşte böyle çalışıyor!';m='Şimdi sıra sende. Aynısını adım adım yapabilirsin.'}
 else if(C.tur==='skor'){const yeni=p>0&&(r===undefined||p>r);if(yeni)C.rekorYaz(p);b=oldu?'Kazandın!':'Oyun bitti';m=`${p} puan topladın.${oldu?'':' '+C.hedef}`;rek=yeni&&r!==undefined?'<p class="rek yeni">Yeni rekor!</p>':r!==undefined?`<p class="rek">Rekorun: ${Math.max(r,p)} puan</p>`:''}
 else if(oldu){const s=Math.round(sn*10)/10,yeni=r===undefined||s<r;if(yeni)C.rekorYaz(s);b='Kazandın!';m=`${say(s)} saniyede bitirdin.`;rek=yeni&&r!==undefined?'<p class="rek yeni">Yeni rekor!</p>':`<p class="rek">${yeni?'Bir dahaki sefere daha hızlı olabilir misin?':`Rekorun: ${say(r)} saniye`}</p>`}
 else{b='Bu sefer olmadı';m=C.hedef}
 kart(`<h3>${b}</h3><p>${kac(m)}</p>${rek}<div class="oyd">${oynaD(C.tur?'Yeniden oyna':'Bir daha izle')}${benD()}</div>`);if(oldu&&MOTOR.hiz===1){MOTOR.SES.alkis();C.konfeti()}}
/* ---- Pars'ın balonu ---- */
function parsKapat(){clearTimeout(bz);$('#parsB')?.remove()}
function pars(m,{dg,f,sure=0,ses=false}={}){parsKapat();const e=document.createElement('div');e.id='parsB';e.setAttribute('role','status');
 e.innerHTML=`<span class="krk pk">${CIZIM.kar('pars',3)}</span><div class="pm"><p></p><div class="pd">${dg?`<button data-p="1">${kac(dg)}</button>`:''}<button data-p="0" class="pt">Tamam</button></div></div>`;e.querySelector('p').textContent=m;
 e.onclick=v=>{const q=v.target.closest('[data-p]');if(!q)return;parsKapat();ANLAT.dur();if(q.dataset.p==='1')f()};document.body.append(e);
 const r=($('#duz').offsetHeight?$('#duz'):$('#sahne')).getBoundingClientRect(),w=Math.min(470,innerWidth-16);e.style.width=w+'px';e.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px';e.style.bottom=Math.max(10,innerHeight-r.bottom+12)+'px';
 $('#bil').hidden=true;if(ses)ANLAT.oku([['',m]]);if(sure)bz=setTimeout(parsKapat,sure)}
/* ---- puan efekti: puanı değiştiren karakterin yanında +1 uçar ---- */
let sonPu=0;function puanUc(id,n){if(MOTOR.hiz<1||!n||az())return;const s=MOTOR.D[id],t=performance.now();if(!s||t-sonPu<90)return;sonPu=t;const e=document.createElement('i');e.className='puc'+(n<0?' eksi':'');e.textContent=(n>0?'+':'−')+String(Math.abs(n)).replace('.',',');e.style.left=Math.max(8,Math.min(92,s.x/4.8))+'%';e.style.top=Math.max(16,Math.min(88,(s.y-s.zip-30)/3.6))+'%';e.onanimationend=()=>e.remove();$('#sahne').append(e);
 const p=$('#sayac [data-dg="puan"]');p?.animate?.([{transform:'scale(1.35)'},{transform:'scale(1)'}],220)}
addEventListener('keydown',e=>{if(/^Arrow|^ $/.test(e.key))document.body.classList.add('klavye')},true);addEventListener('pointerdown',e=>{if(e.pointerType==='touch')document.body.classList.remove('klavye')},true);
window.OYNAT={hedefi:b=>{const t=b.g.at(-1);return hedef(b.id,t.dene,b.ozet).slice(0,90)},FIKIR,pars,parsKapat,puanUc,get acik(){return!!C},
 kapat(){C=null;document.body.classList.remove('sade');clearTimeout(z);$('#oykart')?.remove();parsKapat()},
 ac(c){C=c;C.tur=c.tur||TUR[c.id];document.body.classList.toggle('sade',!!C.tur&&c.id!=='oykurabiye'||c.id==='oyquiz');$('#bil').hidden=true;C.hedef??=hedef(c.id,c.dene,c.ozet);giris();if(innerWidth>900)$('#oykart .oyb').focus({preventScroll:true})},
 sifirla(){if(!C)return;clearTimeout(z);z=0;bitti=oldu=false;t0=performance.now();giris()},
 bak(tamam){if(!C||oldu||bitti||!MOTOR.calisiyor||C.tur==='misafir'||!tamam())return;oldu=true;if(!C.tur)z=setTimeout(()=>{if(!bitti&&C){son();MOTOR.durdur()}},6000);else if(C.tur==='sure')z=setTimeout(()=>{if(!bitti&&C){son();MOTOR.durdur()}},C.dans?1300:700)},
 durdu(tamam){if(!C||bitti)return;if(!oldu)oldu=tamam();son()},
 bosta(){if(!C||C.tur||!oldu||bitti)return;clearTimeout(z);z=setTimeout(()=>{if(C&&!bitti&&!MOTOR.aktif.size){son();MOTOR.durdur()}},1100)}};
})();
