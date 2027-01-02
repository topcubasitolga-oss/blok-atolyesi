/* CodePars · TÜRKİYE PASAPORTU · ortak yardımcılar
   Bölüm dosyaları (gorevler-marmara.js … gorevler-guneydogu.js) bunu kullanır; onlardan ÖNCE yüklenir.
   Blok adları ve alanları canlı sitedeki BLOK.B listesinden alındı (1 Ocak 2027, ?v=43).
   Sitede Y = BLOK.yeni olur; denetim betiğinde (dene.js) düz nesne üretir. */
(function(){
const Y=(window.BLOK&&BLOK.yeni)||((t,a)=>({t,...(a||{})}));
const k=(id,kar,x,y=262,o)=>({id,kar,x,y,...(o||{})});
const cini=(...l)=>l.map(([x,y=262])=>({t:'cini',x,y})),kilim=(x,y=262)=>({t:'kilim',x,y}),kaya=(x,y=262)=>({t:'kaya',x,y});
/* şartlar: sitedeki gorev.js'in tanıdığı türler (topla, dur, kullan, enCok, calis, sira, sayac, soz, vardi, enaz) */
const S={topla:{t:'topla',m:'Bütün çinileri topla',e:'Toplanmamış çini kaldı.'},
 dur:(x,y=262,kim='k1',m='Kilimin üstünde dur')=>({t:'dur',x,y,k:kim,m,e:'Henüz olmadı: '+m+'.'}),
 kullan:(b,m)=>({t:'kullan',b,m,e:'Bu görevde şunu da kullan: '+m.replace(/ kullan$/,'')+'.'}),
 enCok:n=>({t:'enCok',n,m:`En çok ${n} blok kullan`,e:`Çözüm doğru ama ${n} bloktan fazla. Daha kısa yolunu bul.`}),
 calis:(b,n,m,kim)=>({t:'calis',b:[].concat(b),n,k:kim,m,e:'Henüz olmadı: '+m+'.'}),
 sira:(l,m)=>({t:'sira',l,m,e:'Sıra karışmış. '+m+'.'}),
 sayac:(s,n)=>({t:'sayac',s,n,m:`${s} ${n} olsun`,e:`${s} sayacı ${n} olmadı.`}),
 enaz:(s,n,m)=>({t:'enaz',s,n,m:m||`${s} en az ${n} olsun`,e:'Henüz olmadı: '+(m||`${s} en az ${n} olsun`)+'.'}),
 soz:(s,m)=>({t:'soz',s:String(s),m,e:'Doğru söz balonda görünmedi: '+m+'.'}),
 vardi:(kim,x,m)=>({t:'vardi',k:kim,x,m,e:'Henüz olmadı: '+m+'.'})};
/* blok kısaltmaları */
const K={
 basla:(...b)=>[Y('o_basla'),...b],dokun:(...b)=>[Y('o_dokun'),...b],tus:(t,...b)=>[Y('o_tus',{T:t}),...b],
 gelince:(r,...b)=>[Y('o_haber',{R:r}),...b],degince:(kim,...b)=>[Y('o_degince',{K:kim}),...b],tanim:(i,...b)=>[Y('f_tanim',{I:i}),...b],
 sag:n=>Y('h_sag',{N:n}),sol:n=>Y('h_sol',{N:n}),yuk:n=>Y('h_yukari',{N:n}),asa:n=>Y('h_asagi',{N:n}),zip:(n=1)=>Y('h_zipla',{N:n}),
 ilerle:n=>Y('h_adim',{N:n}),don:n=>Y('h_don',{N:n}),yon:n=>Y('h_yon',{N:n}),yer:(x,y)=>Y('h_yer',{X:x,Y:y}),suzul:(n,x,y)=>Y('h_kay',{N:n,X:x,Y:y}),
 yonum:()=>Y('h_b'),xyap:n=>Y('h_xyap',{N:n}),xart:n=>Y('h_xart',{N:n}),yyap:n=>Y('h_yyap',{N:n}),yart:n=>Y('h_yart',{N:n}),x:()=>Y('h_x'),y:()=>Y('h_y'),
 eve:()=>Y('h_eve'),rastYer:()=>Y('h_rast'),hiz:h=>Y('h_hiz',{H:h}), /* sitedeki seçenekler: '1.8' yavaş, '1' orta, '0.6' hızlı (sayı, adımın süresini çarpar) */
 yonel:kim=>Y('h_yonel',{K:kim}),git:kim=>Y('h_git',{K:kim}),sonrakiSahne:()=>Y('g_sonraki'),
 de:s=>Y('g_soyle',{S:s}),dans:()=>Y('g_dans'),buyu:()=>Y('g_buyu'),kucul:()=>Y('g_kucul'),gizlen:()=>Y('g_gizlen'),gorun:()=>Y('g_gorun'),
 kostum:()=>Y('g_kostum'),kostumNo:n=>Y('g_kostumyap',{N:n}),sahne:f=>Y('g_sahne',{F:f}),
 ses:f=>Y('s_ses',{F:f}),sesBasla:f=>Y('s_baslat',{F:f}),vur:(f,n=0.5)=>Y('mz_vur',{F:f,N:n}),es:(n=0.5)=>Y('mz_es',{N:n}),nota:(a,n=0.5)=>Y('mz_nota',{A:a,N:n}),
 calgi:f=>Y('mz_calgi',{F:f}),tempo:n=>Y('mz_tempo',{N:n}),
 bekle:n=>Y('k_bekle',{N:n}),tek:(n,...d)=>Y('k_tekrar',{N:n,DO:d}),hep:(...d)=>Y('k_surekli',{DO:d}),
 eger:(c,...d)=>Y('k_eger',{C:c,DO:d}),yoksa:(c,d,e)=>Y('k_egerdegil',{C:c,DO:d,EL:e}),kadar:(c,...d)=>Y('k_kadar',{C:c,DO:d}),
 haber:r=>Y('k_haber',{R:r}),haberBekle:r=>Y('k_haberbekle',{R:r}),dur:()=>Y('k_dur'),
 yap:(v,n)=>Y('v_yap',{V:v,N:n}),art:(v,n=1)=>Y('v_artir',{V:v,N:n}),deg:v=>Y('v_deger',{V:v}),goster:v=>Y('v_goster',{V:v}),
 buyuk:(a,b)=>Y('m_kiyas',{A:a,F:'b',B:b}),kucuk:(a,b)=>Y('m_kiyas',{A:a,F:'k',B:b}),esit:(a,b)=>Y('m_kiyas',{A:a,F:'e',B:b}),
 arti:(a,b)=>Y('m_islem',{A:a,F:'t',B:b}),eksi:(a,b)=>Y('m_islem',{A:a,F:'c',B:b}),carpi:(a,b)=>Y('m_islem',{A:a,F:'p',B:b}),
 rast:(a,b)=>Y('m_rastgele',{A:a,B:b}),degiyor:kim=>Y('m_degiyor',{K:kim}),ve:(a,b)=>Y('m_ve',{A:a,F:'ve',B:b}),birles:(a,b)=>Y('m_bir',{A:a,B:b}),icer:(a,b)=>Y('m_icer',{A:a,B:b}),
 tusBasili:t=>Y('a_tus',{T:t}),kenar:()=>Y('a_kenar'),sure:()=>Y('a_sure'),sureSifir:()=>Y('a_sifir'),uzak:kim=>Y('a_uzak',{K:kim}),
 indir:()=>Y('c_indir'),kaldir:()=>Y('c_kaldir'),renk:f=>Y('c_renk',{F:f}),kalin:n=>Y('c_kalin',{N:n}),damga:()=>Y('c_damga'),sil:()=>Y('c_sil'),
 cagir:i=>Y('f_yap',{I:i}),cagirN:(i,n)=>Y('f_ile',{I:i,N:n}),gelen:()=>Y('f_deger'),
 sahneOlunca:(f,...b)=>[Y('o_sahne',{F:f}),...b],olunca:c=>Y('k_olunca',{C:c}),sureli:(n,s)=>Y('g_sureli',{N:n,S:s}),sor:s=>Y('a_sor',{S:s}),cevap:()=>Y('a_cevap'),simdi:f=>Y('a_zaman',{F:f}),kalan:(a,b)=>Y('m_kalan',{A:a,B:b})};
/* kalem renkleri (c_renk seçenekleri) */
const RENK={kirmizi:'e03a2f',turuncu:'f0742b',sari:'f5b301',yesil:'2f9a45',mavi:'2563c9',mor:'7b46b5',pembe:'e86aa6',siyah:'1d2433',beyaz:'ffffff'};
/* bir görevin çözümünde geçen sayaç (değişken) ve fonksiyon adları: görev açılırken hazır gelmeleri için */
const adlar=(t,alan,tipler)=>{const s=new Set(),g=b=>{if(!b||typeof b!=='object')return;if(Array.isArray(b))return b.forEach(g);
  const tip=b.t||b.type;if(tipler.includes(tip)){const v=b[alan]??b.fields?.[alan];if(v!=null)s.add(v)}Object.values(b).forEach(g)};g(t.coz());if(t.hazir)g(t.hazir());return [...s]};
const sayaclar=t=>adlar(t,'V',['v_yap','v_artir','v_deger','v_goster','v_gizle']),islevler=t=>adlar(t,'I',['f_tanim','f_yap','f_ile','f_iki']);
/* durak: sahne kimliği = durak kimliği. Yer adı ve bilgi metni IL_BILGI'den (js/cizimler-81il.js) gelir; istenirse elle verilir. */
const bul=id=>((window.IL_BILGI||[]).find(b=>b.id===id))||{};
/* sitede sahne = (gorev.sahneler || [durak.id])[0]; durak başka sahnede oynanacaksa (o.sah) görevlere sahneler eklenir.
   deg: durağın sayaçları (gorev.js bunu projeye degisken olarak verir: bl.deg). */
/* UNESCO Dünya Mirası Listesi'ne giriş yılı (whc.unesco.org, 1 Ocak 2027'de bakıldı). Sitedeki durak giriş kartı yil alanı olan durakta
   “… yılından beri UNESCO Dünya Mirası Listesi’nde.” yazar; yil yoksa Yerebatan için yazılmış cümleyi basar (SENARYO.md, 8. bölüm, 21. madde). */
const UNESCO={selimiye:2011,divrigi:1985,ani:2016,arslantepe:2021,diyarbakirsur:2015,safranbolu:1994,hattusa:1986,zamanhattusa:1986,zamanefes:2015,sardes:2025,afrodisias:2017};
const durak=(id,il,plaka,ad,konu,g,o)=>{o=o||{};if(o.sah)g.forEach(t=>{t.sahneler=t.sahneler||[o.sah]});
 const sy=[...new Set(g.flatMap(t=>sayaclar(t)))],kay=bul(id).yer?bul(id):bul(o.sah||'');return{id,yer:kay.yer||id,il,...(UNESCO[id]?{yil:UNESCO[id]}:{}),plaka,ad,konu,bilgi:kay.bilgi||'',g,...(sy.length?{deg:sy.map(v=>({id:v,ad:v}))}:{}),...o}};
/* oyun adımları: D(n,[adım,blok üreten fonksiyon],…) n. adıma kadar açılmış blokları verir (oyunlar.js'teki D ile aynı iş) */
const D=(n,...l)=>l.filter(([a])=>a<=n).map(([,f])=>f());
window.PAS={Y,k,cini,kilim,kaya,S,K,RENK,durak,sayaclar,islevler,D,UNESCO,BOLUM:{},ACIK:{},OYUN:[],OZEL:[],EK:[]};
/* Sitede (YOL.ACIK) açıklaması olmayan, birden çok bölümde geçen bloklar. Bölüme özel olanlar kendi dosyasında eklenir. */
Object.assign(PAS.ACIK,{a_uzak:'Bu karakterle seçtiğin karakter arasında kaç nokta olduğunu söyleyen sayıdır. Yaklaştıkça küçülür.',
 a_zaman:'Şu anki yılı, ayı, günü ya da saati söyleyen sayıdır. Hangisini istediğini listeden seçersin.',
 m_icer:'Bir sorudur: ilk sözün içinde ikinci söz geçiyor mu? Büyük ve küçük harf fark etmez.'});
})();
