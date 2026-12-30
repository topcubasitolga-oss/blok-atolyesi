/* Bütün blokların tek tanımı. Üç seviye de bu tablodan beslenir.
   lv: blok hangi seviyede görünür (1 simge, 2 blok, 3 ileri). Metindeki {X} parçaları alan adıdır. */
(function(){
const KAT={
 olay:{ad:'Olaylar',r:'#e09a0b'},hareket:{ad:'Hareket',r:'#2563c9'},gorunum:{ad:'Görünüm',r:'#8b45b5'},ses:{ad:'Ses',r:'#cf3f7c'},
 kontrol:{ad:'Kontrol',r:'#e06a26'},zeka:{ad:'Yapay zekâ',r:'#0b8f86'},algi:{ad:'Algılama',r:'#1286ad'},mantik:{ad:'Mantık',r:'#448a35'},sayac:{ad:'Değişkenler',r:'#a8452f'},liste:{ad:'Listeler',r:'#9a6a12'},islev:{ad:'Fonksiyonlar',r:'#c2336b'},kalem:{ad:'Kalem',r:'#0e8f62'},muzik:{ad:'Müzik',r:'#a8359b'},video:{ad:'Kamera',r:'#4b63b5'},dil:{ad:'Dil',r:'#23788f'}};
const RENKB=[['kırmızı','kirmizi'],['sarı','sari'],['mavi','mavi'],['yeşil','yesil'],['mor','mor'],['turuncu','turuncu']],RENK=()=>[...RENKB,...(window.P?.haber||[]).map(d=>[d.ad,d.id])],RENKLER=[['kırmızı','kirmizi'],['turuncu','turuncu'],['sarı','sari'],['yeşil','yesil'],['turkuaz','turkuaz'],['mavi','mavi'],['lacivert','lacivert'],['mor','mor'],['pembe','pembe'],['kahverengi','kahverengi'],['siyah','siyah'],['gri','gri'],['beyaz','beyaz']];
const SES=SESLISTE;
const SABIT=[['puan','puan'],['can','can'],['tur','tur'],['süre','sure']],SAY=()=>[...SABIT,...(window.P?.degisken||[]).filter(d=>!d.kar||d.kar===window.P.secili).map(d=>[d.ad,d.id])];
const LIS=()=>{const s=(window.P?.liste||[]).map(d=>[d.ad,d.id]);return s.length?s:[['liste yok','yok']]},ISL=()=>{const s=(window.P?.islev||[]).map(d=>[d.ad,d.id]);return s.length?s:[['fonksiyon yok','yok']]};
const NOTA=[['do','262'],['re','294'],['mi','330'],['fa','349'],['sol','392'],['la','440'],['si','494'],['ince do','523']],KRENK=[['kırmızı','e03a2f'],['turuncu','f0742b'],['sarı','f5b301'],['yeşil','2f9a45'],['mavi','2563c9'],['mor','7b46b5'],['pembe','e86aa6'],['siyah','1d2433'],['beyaz','ffffff']];
const KOZ=[['renk','kh'],['doygunluk','ks'],['parlaklık','kv'],['saydamlık','ka']];
const ikizler=()=>[['kendimin','ben'],...digerleri().filter(x=>x[1]!=='yok')];
const HIZ=[['yavaş','3'],['orta','6'],['hızlı','10']],TUS=[['sağ ok','sag'],['sol ok','sol'],['yukarı ok','yukari'],['aşağı ok','asagi'],['boşluk','bosluk'],['herhangi bir','herhangi'],...[...'abcçdefgğhıijklmnoöprsştuüvyzxwq'].map(h=>[h,{ç:'cc',ğ:'gg',ı:'ii',ö:'oo',ş:'ss',ü:'uu'}[h]||h]),...[...'0123456789'].map(h=>[h,h])],hedefler=()=>[['fare imleci','parmak'],...digerleri().filter(x=>x[1]!=='yok')];
const sahneler=()=>{const s=(window.P?.sahneler||[]).map(k=>[CIZIM.sahneAd(k),k]);return s.length?s:[['sahne','beyaz']]};
const VUCUT=[['burnum','0'],['sol elim','9'],['sağ elim','10'],['sol dirseğim','7'],['sağ dirseğim','8'],['sol omzum','5'],['sağ omzum','6'],['sol dizim','13'],['sağ dizim','14'],['sol ayağım','15'],['sağ ayağım','16']];
const siniflar=()=>{const s=(window.P?.zeka.siniflar||[]).filter(c=>!c.bos&&(c.ad||!c.tur||c.ornek?.length)).map(c=>[c.ad||'adsız',c.id]);return s.length?s:[['öğretilmedi','yok']]};
const kayitlar=()=>{const s=(window.P?.kayit||[]).map(k=>[k.ad,k.id]);return s.length?s:[['kayıt yok','yok']]};
const digerleri=()=>{const s=(window.P?.karakterler||[]).filter(k=>k.id!==window.P.secili).map(k=>[k.ad,k.id]);return s.length?s:[['kimse','yok']]};
const ETKI=[['renk','renk'],['parlaklık','parlak'],['saydamlık','saydam'],['balık gözü','balik'],['girdap','girdap'],['piksel','piksel'],['mozaik','mozaik']];
const n=(v,a=0,b=999)=>({t:'num',v,a,b}),yz=v=>({t:'yazi',v}),sec=o=>({t:'sec',o}),kosul={t:'kosul'};
const B={
 o_basla:{k:'olay',lv:1,m:'Başla’ya basılınca',hat:1,i:'basla',kisa:'başlayınca'},
 o_dokun:{k:'olay',lv:1,m:'bana dokununca',hat:1,i:'dokun',kisa:'dokununca'},
 o_tus:{k:'olay',lv:1,m:'{T} tuşuna basınca',hat:1,i:'tus',a:{T:sec(TUS)},kisa:'tuşa basınca'},
 o_haber:{k:'olay',lv:1,m:'{R} haber gelince',hat:1,i:'mektup',a:{R:sec(RENK)},kisa:'haber gelince'},
 o_degince:{k:'olay',lv:2,m:'{K} bana değince',hat:1,i:'degme',a:{K:sec(digerleri)},kisa:'değince'},
 o_sahne:{k:'olay',lv:2,m:'sahne {F} olunca',hat:1,i:'sahne',a:{F:sec(sahneler)},kisa:'sahne olunca'},
 o_gecince:{k:'olay',lv:3,m:'{F} {N} sayısını geçince',hat:1,i:'hiz',a:{F:sec([['ses yüksekliği','ses'],['kronometre','kron'],['kamera hareketi','video']]),N:n(10,0,999)},kisa:'geçince'},
 o_sira:{k:'olay',lv:3,m:'sırayla {S} tuşlarına basınca',hat:1,i:'tus',a:{S:sec([['sol, yukarı, sağ','a'],['sağ, aşağı, sol','b'],['sol, sağ, sol','c'],['yukarı, aşağı, yukarı','d'],['üç kez boşluk','e'],['sol, yukarı, sağ, aşağı','f'],['yukarı, yukarı, aşağı, aşağı, sol, sağ, sol, sağ','g']])},kisa:'tuş sırası'},
 h_adim:{k:'hareket',lv:3,m:'{N} nokta ilerle',i:'ileri',a:{N:n(10,-480,480)},kisa:'ilerle'},
 h_sag:{k:'hareket',lv:1,m:'sağa {N} adım yürü',i:'sag',a:{N:n(2,0,20)},kisa:'sağa'},
 h_sol:{k:'hareket',lv:1,m:'sola {N} adım yürü',i:'sol',a:{N:n(2,0,20)},kisa:'sola'},
 h_yukari:{k:'hareket',lv:1,m:'yukarı {N} adım git',i:'yukari',a:{N:n(1,0,20)},kisa:'yukarı'},
 h_asagi:{k:'hareket',lv:1,m:'aşağı {N} adım git',i:'asagi',a:{N:n(1,0,20)},kisa:'aşağı'},
 h_zipla:{k:'hareket',lv:1,m:'{N} kez zıpla',i:'zipla',a:{N:n(1,0,20)},kisa:'zıpla'},
 h_ileri:{k:'hareket',lv:1,m:'{H} ileri git',i:'ileri',a:{H:sec(HIZ)},kisa:'ileri git'},
 h_sek:{k:'hareket',lv:1,m:'kenara gelince geri dön',i:'sek',kisa:'kenardan dön'},
 h_hiz:{k:'hareket',lv:1,m:'yürüme hızını {H} yap',i:'hiz',a:{H:sec([['yavaş','1.8'],['orta','1'],['hızlı','0.6']])},kisa:'hız'},
 h_rast:{k:'hareket',lv:1,m:'rastgele bir yere git',i:'zar',kisa:'rastgele yer'},
 h_yonel:{k:'hareket',lv:1,m:'şuna dön: {K}',i:'yonel',a:{K:sec(hedefler)},kisa:'ona doğru dön'},
 h_don:{k:'hareket',lv:2,m:'{N} derece dön',i:'don',a:{N:n(90,-360,360)},kisa:'dön'},
 h_kay:{k:'hareket',lv:3,m:'{N} saniyede yatay {X} dikey {Y} noktasına süzül',i:'yer',a:{N:n(1,0,30),X:n(240,0,480),Y:n(180,0,360)},kisa:'süzül'},
 h_git:{k:'hareket',lv:2,m:'{K} yerine git',i:'yer',a:{K:sec(hedefler)},kisa:'yerine git'},
 h_kaygit:{k:'hareket',lv:3,m:'{N} saniyede {K} yerine süzül',i:'yer',a:{N:n(1,0,30),K:sec(hedefler)},kisa:'süzül'},
 h_stil:{k:'hareket',lv:3,m:'dönüşüm {F} olsun',i:'don',a:{F:sec([['sağa sola','yan'],['her yöne','tam'],['hiç dönmesin','yok']])},kisa:'dönüş biçimi'},
 h_yer:{k:'hareket',lv:3,m:'yatay {X} dikey {Y} noktasına git',i:'yer',a:{X:n(240,0,480),Y:n(260,0,360)},kisa:'noktaya git'},
 h_eve:{k:'hareket',lv:1,m:'ilk yerine dön',i:'ev',kisa:'yerine dön'},
 h_yon:{k:'hareket',lv:3,m:'{N} derece yönüne bak',i:'don',a:{N:n(0,-360,360)},kisa:'yöne bak'},
 h_xyap:{k:'hareket',lv:3,m:'yatay yerimi {N} yap',i:'yer',a:{N:n(240,0,480)},kisa:'yatay yap'},
 h_xart:{k:'hareket',lv:3,m:'yatay yerimi {N} artır',i:'sag',a:{N:n(10,-480,480)},kisa:'yatay artır'},
 h_yyap:{k:'hareket',lv:3,m:'dikey yerimi {N} yap',i:'yer',a:{N:n(180,0,360)},kisa:'dikey yap'},
 h_yart:{k:'hareket',lv:3,m:'dikey yerimi {N} artır',i:'asagi',a:{N:n(10,-360,360)},kisa:'dikey artır'},
 h_x:{k:'hareket',lv:3,m:'yatay yerim',c:'sayi'},h_y:{k:'hareket',lv:3,m:'dikey yerim',c:'sayi'},h_b:{k:'hareket',lv:3,m:'yönüm',c:'sayi'},
 g_soyle:{k:'gorunum',lv:1,m:'{S} de',i:'soyle',a:{S:yz('Merhaba!')},kisa:'de'},
 g_kostum:{k:'gorunum',lv:1,m:'sonraki kostüme geç',i:'kostum',kisa:'sonraki kostüm'},
 g_kostumyap:{k:'gorunum',lv:1,m:'{N} numaralı kostümü giy',i:'kostum',a:{N:n(1,1,8)},kisa:'kostüm giy'},
 g_sureli:{k:'gorunum',lv:2,m:'{N} saniye boyunca {S} de',i:'soyle',a:{N:n(2,0,30),S:yz('Merhaba!')},kisa:'süreli de'},
 g_dusun:{k:'gorunum',lv:2,m:'{S} diye düşün',i:'soyle',a:{S:yz('Acaba?')},kisa:'düşün'},
 g_dans:{k:'gorunum',lv:1,m:'dans et',i:'dans',kisa:'dans et'},
 g_buyu:{k:'gorunum',lv:1,m:'büyü',i:'buyu',kisa:'büyü'},
 g_kucul:{k:'gorunum',lv:1,m:'küçül',i:'kucul',kisa:'küçül'},
 g_gizlen:{k:'gorunum',lv:1,m:'gizlen',i:'gizle',kisa:'gizlen'},
 g_gorun:{k:'gorunum',lv:1,m:'görün',i:'goster',kisa:'görün'},
 g_sahne:{k:'gorunum',lv:2,m:'sahneyi {F} yap',i:'sahne',a:{F:sec(sahneler)},kisa:'sahne'},
 g_sonraki:{k:'gorunum',lv:1,m:'sonraki sahneye geç',i:'sahne',kisa:'sonraki sahne'},
 g_onceki:{k:'gorunum',lv:2,m:'önceki kostüme geç',i:'kostum',kisa:'önceki kostüm'},
 g_dusunsn:{k:'gorunum',lv:3,m:'{N} saniye boyunca {S} diye düşün',i:'soyle',a:{N:n(2,0,30),S:yz('Acaba?')},kisa:'süreli düşün'},
 g_efekt:{k:'gorunum',lv:3,m:'{F} etkisini {N} yap',i:'dans',a:{F:sec(ETKI),N:n(50,-999,999)},kisa:'etki'},
 g_efart:{k:'gorunum',lv:3,m:'{F} etkisini {N} artır',i:'dans',a:{F:sec(ETKI),N:n(25,-999,999)},kisa:'etki artır'},
 g_katman:{k:'gorunum',lv:3,m:'{N} katman {F} git',i:'goster',a:{N:n(1,0,60),F:sec([['öne','one'],['arkaya','arka']])},kisa:'katman'},
 g_sahbekle:{k:'gorunum',lv:3,m:'sahneyi {F} yap ve bekle',i:'sahne',a:{F:sec(sahneler)},kisa:'sahne ve bekle'},
 g_sahno:{k:'gorunum',lv:3,m:'sahnenin numarası',c:'sayi'},
 g_boyyap:{k:'gorunum',lv:2,m:'boyumu yüzde {N} yap',i:'buyu',a:{N:n(100,10,300)},kisa:'boy yap'},
 g_boyart:{k:'gorunum',lv:3,m:'boyumu {N} artır',i:'buyu',a:{N:n(10,-300,300)},kisa:'boy artır'},
 g_renk:{k:'gorunum',lv:2,m:'rengimi {N} değiştir',i:'kostum',a:{N:n(25,-360,360)},kisa:'renk değiştir'},
 g_saydam:{k:'gorunum',lv:3,m:'saydamlığımı yüzde {N} yap',i:'gizle',a:{N:n(50,0,100)},kisa:'saydamlık'},
 g_etkisil:{k:'gorunum',lv:2,m:'renk ve saydamlığı temizle',i:'goster',kisa:'etki temizle'},
 g_one:{k:'gorunum',lv:3,m:'en öne gel',i:'goster',kisa:'öne gel'},
 g_arka:{k:'gorunum',lv:3,m:'en arkaya git',i:'gizle',kisa:'arkaya git'},
 g_boy:{k:'gorunum',lv:3,m:'boyum',c:'sayi'},g_kosno:{k:'gorunum',lv:3,m:'kostüm numaram',c:'sayi'},g_sahad:{k:'gorunum',lv:3,m:'sahnenin adı',c:'yazi'},
 s_ses:{k:'ses',lv:1,m:'{F} çal',i:'nota',a:{F:sec(SES)},kisa:'çal'},
 s_seslendir:{k:'ses',lv:1,m:'{S} seslendir',i:'hoparlor',a:{S:yz('Merhaba!')},kisa:'seslendir'},
 s_kayit:{k:'ses',lv:1,m:'{K} kaydını çal',i:'mikrofon',a:{K:sec(kayitlar)},kisa:'sesim'},
 s_nota:{k:'ses',lv:2,m:'{F} notasını {N} vuruş çal',i:'nota',a:{F:sec(NOTA),N:n(1,.1,8)},kisa:'nota'},
 s_baslat:{k:'ses',lv:2,m:'{F} çalmaya başla, bekleme',i:'nota',a:{F:sec(SES)},kisa:'çalmaya başla'},
 s_sustur:{k:'ses',lv:2,m:'bütün sesleri sustur',i:'dur',kisa:'sustur'},
 s_incart:{k:'ses',lv:3,m:'ses inceliğini {N} artır',i:'nota',a:{N:n(10,-360,360)},kisa:'inceliği artır'},
 s_yon:{k:'ses',lv:3,m:'sesi {F} ver',i:'hoparlor',a:{F:sec([['sola','sol'],['ortaya','orta'],['sağa','sag']])},kisa:'ses yönü'},
 s_temiz:{k:'ses',lv:3,m:'ses etkilerini temizle',i:'hoparlor',kisa:'ses temizle'},
 s_duzart:{k:'ses',lv:3,m:'ses düzeyini {N} artır',i:'hoparlor',a:{N:n(-10,-100,100)},kisa:'düzeyi artır'},
 s_duz:{k:'ses',lv:3,m:'ses düzeyi',c:'sayi'},
 s_ince:{k:'ses',lv:3,m:'sesi {F} yap',i:'nota',a:{F:sec([['ince','ince'],['normal','normal'],['kalın','kalin']])},kisa:'ses inceliği'},
 s_duzey:{k:'ses',lv:3,m:'ses düzeyini yüzde {N} yap',i:'hoparlor',a:{N:n(100,0,100)},kisa:'ses düzeyi'},
 k_bekle:{k:'kontrol',lv:1,m:'{N} saniye bekle',i:'bekle',a:{N:{...n(1,0,60),h:[.1,.2,.5,1,2]}},kisa:'bekle'},
 k_tekrar:{k:'kontrol',lv:1,m:'{N} kez tekrarla',i:'tekrar',a:{N:n(3,0,99)},ic:['DO'],kisa:'tekrarla'},
 k_surekli:{k:'kontrol',lv:1,m:'hep tekrarla',i:'sonsuz',ic:['DO'],son:1,kisa:'hep tekrarla'},
 k_haber:{k:'kontrol',lv:1,m:'{R} haber gönder',i:'gonder',a:{R:sec(RENK)},kisa:'haber gönder'},
 k_eger:{k:'kontrol',lv:3,m:'eğer {C} ise',i:'eger',a:{C:kosul},ic:['DO'],kisa:'eğer'},
 k_egerdegil:{k:'kontrol',lv:3,m:'eğer {C} ise',i:'eger',a:{C:kosul},ic:['DO','EL'],ara:'değilse',kisa:'eğer / değilse'},
 k_kadar:{k:'kontrol',lv:3,m:'{C} olana kadar tekrarla',i:'tekrar',a:{C:kosul},ic:['DO'],kisa:'olana kadar'},
 k_olunca:{k:'kontrol',lv:3,m:'{C} olana kadar bekle',i:'bekle',a:{C:kosul},kisa:'olunca'},
 k_haberbekle:{k:'kontrol',lv:2,m:'{R} haber gönder ve bitmesini bekle',i:'gonder',a:{R:sec(RENK)},kisa:'haber ve bekle'},
 k_durbu:{k:'kontrol',lv:3,m:'bu kodu durdur',i:'dur',son:1,kisa:'bu kodu durdur'},
 k_durobur:{k:'kontrol',lv:3,m:'bu karakterin öteki kodlarını durdur',i:'dur',kisa:'ötekileri durdur'},
 o_klon:{k:'kontrol',lv:3,m:'ikiz olarak doğunca',hat:1,i:'dans',kisa:'ikiz doğunca'},
 k_klon:{k:'kontrol',lv:3,m:'{K} ikizini oluştur',i:'dans',a:{K:sec(ikizler)},kisa:'ikiz oluştur'},
 k_klonsil:{k:'kontrol',lv:3,m:'bu ikizi sil',i:'gizle',son:1,kisa:'ikizi sil'},
 k_hizli:{k:'kontrol',lv:3,m:'{F} çalış',i:'hiz',a:{F:sec([['çok hızlı','hizli'],['normal hızda','normal']])},kisa:'hızlı kip'},
 k_dur:{k:'kontrol',lv:3,m:'her şeyi durdur',i:'dur',son:1,kisa:'durdur'},
 z_gorunce:{k:'zeka',lv:1,m:'yapay zekâ {Z} tanıyınca',hat:1,i:'goz',a:{Z:sec(siniflar)},kisa:'tanıyınca'},
 z_tanimayinca:{k:'zeka',lv:1,m:'yapay zekâ tanıyamayınca',hat:1,i:'soru',kisa:'tanıyamayınca'},
 z_gordumu:{k:'zeka',lv:3,m:'şu an tanıdığın {Z} mı?',i:'goz',a:{Z:sec(siniflar)},c:'kosul'},
 z_yuzde:{k:'zeka',lv:3,m:'{Z} yüzde kaç',i:'goz',a:{Z:sec(siniflar)},c:'sayi'},
 z_vucutgit:{k:'zeka',lv:2,m:'{P} neredeyse oraya git',i:'yer',a:{P:sec(VUCUT)},kisa:'vücudumu izle'},
 z_vucut:{k:'zeka',lv:3,m:'{P} yerim, {E}',i:'yer',a:{P:sec(VUCUT),E:sec([['yatay','x'],['dikey','y']])},c:'sayi'},
 z_calis:{k:'zeka',lv:3,m:'yapay zekâyı {F}',i:'goz',a:{F:sec([['aç','ac'],['kapat','kapat']])},kisa:'aç, kapat'},
 z_eminlik:{k:'zeka',lv:3,m:'ne kadar emin (%)',i:'goz',c:'sayi'},
 z_adi:{k:'zeka',lv:3,m:'son tanıdığının adı',i:'goz',c:'yazi'},
 a_sor:{k:'algi',lv:2,m:'{S} diye sor ve cevabı bekle',i:'soru',a:{S:yz('Adın ne?')},kisa:'sor'},
 a_cevap:{k:'algi',lv:2,m:'cevap',c:'her'},
 a_tus:{k:'algi',lv:3,m:'{T} tuşu basılı mı?',a:{T:sec(TUS)},c:'kosul'},
 a_parmak:{k:'algi',lv:3,m:'fare imleci bana değiyor mu?',c:'kosul'},
 a_kenar:{k:'algi',lv:3,m:'kenara değiyor muyum?',c:'kosul'},
 a_renk:{k:'algi',lv:3,m:'{R} renge değiyor muyum?',a:{R:sec(RENKLER)},c:'kosul'},
 a_renkrenk:{k:'algi',lv:3,m:'{A} yerim {R} renge değiyor mu?',a:{A:sec(RENKLER),R:sec(RENKLER)},c:'kosul'},
 a_basili:{k:'algi',lv:3,m:'fare basılı mı?',c:'kosul'},
 a_suruk:{k:'algi',lv:3,m:'çalışırken beni sürüklemek {F}',i:'dokun',a:{F:sec([['serbest olsun','evet'],['kapalı olsun','hayir']])},kisa:'sürükleme'},
 a_sesy:{k:'algi',lv:3,m:'ses yüksekliği',c:'sayi'},
 a_ozellik:{k:'algi',lv:3,m:'{K} karakterinin {F}',a:{K:sec(digerleri),F:sec([['yatay yeri','x'],['dikey yeri','y'],['yönü','yon'],['boyu','boy'],['kostüm numarası','kos'],['adı','ad']])},c:'her'},
 a_gun:{k:'algi',lv:3,m:'2000 yılından bu yana gün sayısı',c:'sayi'},
 a_ad:{k:'algi',lv:3,m:'oyuncunun adı',c:'yazi'},
 a_cev:{k:'algi',lv:3,m:'internet var mı?',c:'kosul'},
 a_uzak:{k:'algi',lv:3,m:'{K} ile aramdaki uzaklık',a:{K:sec(hedefler)},c:'sayi'},
 a_px:{k:'algi',lv:3,m:'fare imlecinin yatay yeri',c:'sayi'},
 a_py:{k:'algi',lv:3,m:'fare imlecinin dikey yeri',c:'sayi'},
 a_sure:{k:'algi',lv:3,m:'kronometre',c:'sayi'},
 a_sifir:{k:'algi',lv:3,m:'kronometreyi sıfırla',i:'bekle',kisa:'kronometre'},
 a_zaman:{k:'algi',lv:3,m:'şu anki {F}',a:{F:sec([['saat','sa'],['dakika','dk'],['saniye','sn'],['gün','gun'],['ay','ay'],['yıl','yil']])},c:'sayi'},
 m_kiyas:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:{...n(1),her:1},F:sec([['>','b'],['=','e'],['<','k']]),B:{...n(5),her:1}},c:'kosul'},
 m_ve:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:kosul,F:sec([['ve','ve'],['veya','veya']]),B:kosul},c:'kosul'},
 m_degil:{k:'mantik',lv:3,m:'{A} değil',a:{A:kosul},c:'kosul'},
 m_degiyor:{k:'algi',lv:3,m:'{K} bana değiyor mu?',a:{K:sec(digerleri)},c:'kosul'},
 m_islem:{k:'mantik',lv:3,m:'{A} {F} {B}',a:{A:n(1),F:sec([['+','t'],['−','c'],['×','p'],['÷','l']]),B:n(1)},c:'sayi'},
 m_rastgele:{k:'mantik',lv:3,m:'{A} ile {B} arasında rastgele sayı',a:{A:n(1),B:n(6)},c:'sayi'},
 m_kalan:{k:'mantik',lv:3,m:'{A} ÷ {B} işleminden kalan',a:{A:n(7),B:n(2)},c:'sayi'},
 m_tek:{k:'mantik',lv:3,m:'{A} sayısının {F}',a:{A:n(9),F:sec([['yuvarlanmışı','yuv'],['aşağı yuvarlanmışı','asa'],['yukarı yuvarlanmışı','yuk'],['mutlak değeri','mut'],['karesi','kare'],['karekökü','kok'],['sinüsü','sin'],['kosinüsü','cos'],['tanjantı','tan'],['ters sinüsü','asin'],['ters kosinüsü','acos'],['ters tanjantı','atan'],['doğal logaritması','ln'],['logaritması','log'],['e üssü','e'],['10 üssü','on']])},c:'sayi'},
 m_bir:{k:'mantik',lv:3,m:'{A} ile {B} birleştir',a:{A:yz('Mer'),B:yz('haba')},c:'yazi'},
 m_harf:{k:'mantik',lv:3,m:'{A} sözünün {N}. harfi',a:{A:yz('Pars'),N:n(1,1)},c:'yazi'},
 m_uzun:{k:'mantik',lv:3,m:'{A} sözünün uzunluğu',a:{A:yz('Pars')},c:'sayi'},
 m_icer:{k:'mantik',lv:3,m:'{A} içinde {B} var mı?',a:{A:yz('elma'),B:yz('l')},c:'kosul'},
 v_yap:{k:'sayac',lv:3,m:'{V} değişkenini {N} yap',i:'sayac',a:{V:sec(SAY),N:{...n(0,-999),her:1}},kisa:'değişken'},
 v_artir:{k:'sayac',lv:3,m:'{V} değişkenini {N} artır',i:'sayac',a:{V:sec(SAY),N:n(1,-999)},kisa:'artır'},
 v_deger:{k:'sayac',lv:3,m:'{V}',a:{V:sec(SAY)},c:'her'},
 v_goster:{k:'sayac',lv:3,m:'{V} değişkenini sahnede göster',i:'goster',a:{V:sec(SAY)},kisa:'göster'},
 v_gizle:{k:'sayac',lv:3,m:'{V} değişkenini sahnede gizle',i:'gizle',a:{V:sec(SAY)},kisa:'gizle'},
 l_ekle:{k:'liste',lv:3,m:'{L} listesine {S} ekle',i:'sayac',a:{L:sec(LIS),S:yz('elma')},kisa:'listeye ekle'},
 l_sil:{k:'liste',lv:3,m:'{L} listesinden {N}. ögeyi sil',i:'gizle',a:{L:sec(LIS),N:n(1,1)},kisa:'listeden sil'},
 l_bosalt:{k:'liste',lv:3,m:'{L} listesini boşalt',i:'gizle',a:{L:sec(LIS)},kisa:'listeyi boşalt'},
 l_yaz:{k:'liste',lv:3,m:'{L} listesinin {N}. ögesini {S} yap',i:'sayac',a:{L:sec(LIS),N:n(1,1),S:yz('armut')},kisa:'ögeyi değiştir'},
 l_araya:{k:'liste',lv:3,m:'{L} listesinde {N}. sıraya {S} koy',i:'sayac',a:{L:sec(LIS),N:n(1,1),S:yz('nar')},kisa:'araya koy'},
 l_sira:{k:'liste',lv:3,m:'{L} listesinde {S} kaçıncı?',a:{L:sec(LIS),S:yz('elma')},c:'sayi'},
 l_goster:{k:'liste',lv:3,m:'{L} listesini sahnede göster',i:'goster',a:{L:sec(LIS)},kisa:'listeyi göster'},
 l_gizle:{k:'liste',lv:3,m:'{L} listesini sahnede gizle',i:'gizle',a:{L:sec(LIS)},kisa:'listeyi gizle'},
 l_oge:{k:'liste',lv:3,m:'{L} listesinin {N}. ögesi',a:{L:sec(LIS),N:n(1,1)},c:'her'},
 l_uzun:{k:'liste',lv:3,m:'{L} listesinin uzunluğu',a:{L:sec(LIS)},c:'sayi'},
 l_var:{k:'liste',lv:3,m:'{L} listesinde {S} var mı?',a:{L:sec(LIS),S:yz('elma')},c:'kosul'},
 f_tanim:{k:'islev',lv:3,m:'tanımla: {I}',hat:1,i:'tekrar',a:{I:sec(ISL)},kisa:'tanımla'},
 f_yap:{k:'islev',lv:3,m:'{I}',i:'basla',a:{I:sec(ISL)},kisa:'fonksiyon'},
 f_ile:{k:'islev',lv:3,m:'{I} , değer: {N}',i:'basla',a:{I:sec(ISL),N:{...n(1,-999),her:1}},kisa:'fonksiyon'},
 f_iki:{k:'islev',lv:3,m:'{I} , değerler: {N} {N2}',i:'basla',a:{I:sec(ISL),N:{...n(1,-999),her:1},N2:{...n(1,-999),her:1}},kisa:'fonksiyon'},
 f_uc:{k:'islev',lv:3,m:'{I} , değerler: {N} {N2} {N3}',i:'basla',a:{I:sec(ISL),N:{...n(1,-999),her:1},N2:{...n(1,-999),her:1},N3:{...n(1,-999),her:1}},kisa:'fonksiyon'},
 f_deger:{k:'islev',lv:3,m:'gelen değer',c:'her'},
 f_deger2:{k:'islev',lv:3,m:'ikinci değer',c:'her'},
 f_deger3:{k:'islev',lv:3,m:'üçüncü değer',c:'her'},
 c_indir:{k:'kalem',lv:2,m:'kalemi indir',i:'kalem',kisa:'kalemi indir'},
 c_kaldir:{k:'kalem',lv:2,m:'kalemi kaldır',i:'kalem',kisa:'kalemi kaldır'},
 c_renk:{k:'kalem',lv:2,m:'kalem rengini {F} yap',i:'kalem',a:{F:sec(KRENK)},kisa:'kalem rengi'},
 c_kalin:{k:'kalem',lv:2,m:'kalem kalınlığını {N} yap',i:'kalem',a:{N:n(4,1,60)},kisa:'kalınlık'},
 c_damga:{k:'kalem',lv:2,m:'damga bas',i:'kostum',kisa:'damga'},
 c_sil:{k:'kalem',lv:2,m:'çizimleri sil',i:'gizle',kisa:'çizimleri sil'},
 c_kalinart:{k:'kalem',lv:3,m:'kalem kalınlığını {N} artır',i:'kalem',a:{N:n(1,-100,100)},kisa:'kalınlık artır'},
 c_oz:{k:'kalem',lv:3,m:'kalemin {F} ayarını {N} yap',i:'kalem',a:{F:sec(KOZ),N:n(50,0,100)},kisa:'kalem ayarı'},
 c_ozart:{k:'kalem',lv:3,m:'kalemin {F} ayarını {N} artır',i:'kalem',a:{F:sec(KOZ),N:n(10,-100,100)},kisa:'ayarı artır'},
 mz_vur:{k:'muzik',lv:2,m:'{F} vur, {N} vuruş',i:'nota',a:{F:sec([['davul','davul'],['trampet','trampet'],['büyük davul','bas'],['zil','zil'],['kapalı zil','kzil'],['açık zil','azil'],['def','def'],['el çırpma','alkis'],['ritim çubuğu','cubuk'],['tahta blok','tahta'],['inek çanı','can'],['üçgen','ucgen'],['bongo','bongo'],['konga','konga'],['darbuka düm','darbd'],['darbuka tek','darbt'],['marakas','cakil'],['güiro','guiro'],['titreşim','titresim'],['kuika','kuika'],['tom','tom'],['ince tom','tomi'],['gong','gongv'],['timpani','timpani'],['çıngırak','marakas']]),N:n(.25,0,100)},kisa:'vur'},
 mz_es:{k:'muzik',lv:2,m:'{N} vuruş sus',i:'bekle',a:{N:n(.25,0,100)},kisa:'es'},
 mz_nota:{k:'muzik',lv:2,m:'{A} numaralı notayı {N} vuruş çal',i:'nota',a:{A:n(60,0,130),N:n(.25,0,100)},kisa:'nota'},
 mz_calgi:{k:'muzik',lv:2,m:'çalgı {F} olsun',i:'nota',a:{F:sec([['piyano','piyano'],['elektrikli piyano','epiyano'],['org','org'],['gitar','gitar'],['elektro gitar','egitar'],['bas gitar','bas'],['bağlama','baglama'],['kanun','kanun'],['ney','ney'],['keman (çekme)','pizz'],['çello','cello'],['trombon','trombon'],['klarnet','klarnet'],['saksafon','saksafon'],['flüt','flut'],['tahta flüt','tflut'],['fagot','fagot'],['koro','koro'],['vibrafon','vibrafon'],['müzik kutusu','kutu'],['çelik davul','celik'],['marimba','marimba'],['elektronik','synth'],['yumuşak elektronik','pad'],['keman','keman'],['trompet','trompet'],['akordeon','akordeon'],['arp','arp'],['ağız mızıkası','mizika'],['zurna','zurna'],['kemençe','kemence'],['ksilofon','ksilofon']])},kisa:'çalgı'},
 mz_tempo:{k:'muzik',lv:2,m:'tempoyu {N} yap',i:'hiz',a:{N:n(60,20,500)},kisa:'tempo'},
 mz_tempart:{k:'muzik',lv:3,m:'tempoyu {N} artır',i:'hiz',a:{N:n(20,-480,480)},kisa:'tempo artır'},
 mz_tempod:{k:'muzik',lv:3,m:'tempo',c:'sayi'},
 vd_ac:{k:'video',lv:2,m:'kamerayı {F}',i:'goz',a:{F:sec([['aç','ac'],['aynasız aç','duz'],['kapat','kapat']])},kisa:'kamera'},
 vd_saydam:{k:'video',lv:2,m:'kamera saydamlığını {N} yap',i:'gizle',a:{N:n(50,0,100)},kisa:'saydamlık'},
 vd_hareket:{k:'video',lv:3,m:'{F} kamera hareketi',a:{F:sec([['üstümdeki','ben'],['sahnedeki','sahne']])},c:'sayi'},
 sk_ses:{k:'dil',lv:2,m:'konuşma sesi {F} olsun',i:'hoparlor',a:{F:sec([['normal','normal'],['ince','ince'],['kalın','kalin'],['hızlı','hizli'],['yavaş','yavas'],['dev','dev'],['civciv','civciv']])},kisa:'konuşma sesi'},
 sk_dil:{k:'dil',lv:2,m:'{F} konuş',i:'soyle',a:{F:sec([['Türkçe','tr'],['İngilizce','en'],['Almanca','de'],['Fransızca','fr'],['İspanyolca','es'],['Arapça','ar']])},kisa:'dil'},
 ct_cevir:{k:'dil',lv:2,m:'{S} sözünün {F} karşılığı',a:{S:yz('merhaba'),F:sec([['İngilizce','en'],['Almanca','de'],['Fransızca','fr'],['İspanyolca','es']])},c:'yazi'},
 ct_dil:{k:'dil',lv:3,m:'bu cihazın dili',c:'yazi'}
};
/* beyaz simgeler, 48x48 */
const c=(d,e='')=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,f=d=>`<path d="${d}" fill="#fff"/>`;
const I={
 basla:f('M15 9q0-4 4-2l19 14q4 3 0 6L19 41q-4 2-4-2z'),dokun:c('M18 27V12q0-4 4-4t4 4v11l9 2q5 2 4 7l-2 9H22l-9-12q3-5 7-1M12 13q1-8 10-8t10 8'),
 mektup:c('M7 13h34v23H7zM8 14l16 13 16-13'),degme:c('M5 24h12M43 24H31M13 18l6 6-6 6M35 18l-6 6 6 6M24 8v6M24 34v6'),
 sag:c('M8 24h30M27 12l12 12-12 12'),sol:c('M40 24H10M21 12L9 24l12 12'),yukari:c('M24 40V10M12 21L24 9l12 12'),asagi:c('M24 8v30M12 27l12 12 12-12'),
 tus:c('M8 14h32v22H8z')+c('M18 25h12M25 20l5 5-5 5','stroke-width="4"'),ileri:c('M6 16h9M6 32h9M4 24h8')+f('M19 11q0-3 3-2l19 13q3 2 0 4L22 39q-3 1-3-2z'),sek:c('M40 7v34M8 14l22 10L8 36M8 36l9 0M8 36l3-8'),hiz:c('M8 36a18 18 0 1 1 32 0M24 32l9-13')+'<circle cx="24" cy="33" r="4" fill="#fff"/>',zar:c('M9 9h30v30H9z')+'<g fill="#fff"><circle cx="17" cy="17" r="3.4"/><circle cx="31" cy="17" r="3.4"/><circle cx="24" cy="24" r="3.4"/><circle cx="17" cy="31" r="3.4"/><circle cx="31" cy="31" r="3.4"/></g>',yonel:c('M24 8v6M24 34v6M8 24h6M34 24h6M24 15a9 9 0 1 0 0 18a9 9 0 1 0 0-18')+'<circle cx="24" cy="24" r="3.5" fill="#fff"/>',kostum:c('M17 8L6 15l4 9 5-2v18h18V22l5 2 4-9-11-7q-7 7-14 0z'),
 zipla:c('M7 38q17-52 34-2M32 31l9 6 3-11'),don:c('M38 30a16 16 0 1 1-1-14M39 6v11H28'),yer:c('M24 42q-14-16-14-24a14 14 0 0 1 28 0q0 8-14 24z')+'<circle cx="24" cy="18" r="4" fill="#fff"/>',ev:c('M7 24L24 9l17 15M12 21v19h24V21M21 40V29h6v11'),
 soyle:c('M7 9h34v23H24l-9 9v-9H7z')+c('M15 20h.1M24 20h.1M33 20h.1'),dans:c('M24 22v9l-9 10M24 31l10 8M24 22l-12-7M24 22l13-9')+'<circle cx="24" cy="11" r="5" fill="#fff"/>',
 buyu:c('M28 8h12v12M40 8L27 21M20 40H8V28M8 40l13-13'),kucul:c('M27 9v12h12M27 21L41 7M21 39V27H9M21 27L7 41'),
 gizle:c('M5 24q19-24 38 0-19 24-38 0zM8 41L40 7'),goster:c('M5 24q19-24 38 0-19 24-38 0z')+'<circle cx="24" cy="24" r="6" fill="#fff"/>',sahne:c('M6 9h36v30H6zM7 35l11-13 9 9 6-6 8 9')+'<circle cx="32" cy="18" r="3.5" fill="#fff"/>',
 nota:c('M18 36V11l20-4v25')+'<circle cx="13" cy="36" r="6" fill="#fff"/><circle cx="33" cy="32" r="6" fill="#fff"/>',hoparlor:f('M6 18h9l12-10v32L15 30H6z')+c('M33 17q5 7 0 14M39 11q9 13 0 26'),
 mikrofon:c('M12 22q0 14 12 14t12-14M24 36v7M16 43h16')+'<rect x="17" y="4" width="14" height="25" rx="7" fill="#fff"/>',
 kalem:c('M9 39l2-9L31 9q3-3 6 0t0 6L18 36zM27 13l7 7'),
 bekle:c('M13 7h22M13 41h22M15 7q0 11 9 17-9 6-9 17M33 7q0 11-9 17 9 6 9 17'),tekrar:c('M9 22q2-12 15-12h13M31 4l7 6-7 6M39 26q-2 12-15 12H11M17 44l-7-6 7-6'),
 sonsuz:c('M24 24q-7-10-13-10a10 10 0 0 0 0 20q6 0 13-10t13-10a10 10 0 0 1 0 20q-6 0-13-10'),gonder:c('M6 22L42 7 29 41l-7-14zM22 27L41 8'),
 eger:c('M24 43V27M24 27Q12 24 12 8M24 27q12-3 12-19M6 14l6-7 6 7M30 14l6-7 6 7'),dur:f('M12 12h24v24H12z'),goz:c('M4 24q20-24 40 0-20 24-40 0z')+'<circle cx="24" cy="24" r="7" fill="#fff"/>'+c('M24 5V2M9 9L7 6M39 9l2-3','stroke-width="4"'),
 liste:c('M18 12h22M18 24h22M18 36h22')+'<g fill="#fff"><circle cx="9" cy="12" r="3.6"/><circle cx="9" cy="24" r="3.6"/><circle cx="9" cy="36" r="3.6"/></g>',islev:c('M31 8q-9-2-10 8l-3 19q-1 7-8 5M12 21h17M30 29l9 11M39 29l-9 11','stroke-width="4.4"'),
 soru:c('M15 17q0-10 9-10t9 9q0 6-9 11v4M24 40v.1'),sayac:c('M7 13h34v22H7zM24 13v22M15 20v8M33 20v8'),kilit:c('M12 22h24v18H12zM16 22v-5q0-9 8-9t8 9v5')
};
const simge=(i,b='')=>`<svg viewBox="0 0 48 48" aria-hidden="true" ${b}>${I[i]||I.kilit}</svg>`;

/* Blockly tanımları */
Object.entries(KAT).forEach(([k,v])=>v.id=k);Object.entries({olay:'basla',hareket:'yer',gorunum:'soyle',ses:'hoparlor',kontrol:'tekrar',zeka:'goz',mantik:'soru',sayac:'sayac',algi:'dokun',liste:'liste',islev:'islev',kalem:'kalem',muzik:'nota',video:'goz',dil:'soyle'}).forEach(([k,i])=>KAT[k].i=i);
Object.assign(Blockly.config,{snapRadius:60,connectingSnapRadius:90,currentConnectionPreference:10});
const CIKIS={kosul:'Boolean',sayi:'Number',yazi:'String',her:null};
Blockly.Blocks.sayi={init(){this.appendDummyInput().appendField(new Blockly.FieldNumber(1),'NUM');this.setOutput(true,'Number');this.setStyle('deger')}};
Blockly.Blocks.metin={init(){this.appendDummyInput().appendField(new Blockly.FieldTextInput('Merhaba!'),'TEXT');this.setOutput(true,'String');this.setStyle('deger')}};
/* ses seçimi: uzun açılır liste yerine gruplu, dinlenebilir pencere */
class SesAlani extends Blockly.FieldDropdown{showEditor_(){UYG.sesSec(this.getValue(),v=>this.setValue(v))}}
for(const [tip,b] of Object.entries(B)){
 Blockly.Blocks[tip]={init(){
  let bek=[];const bos=()=>{if(bek.length){const g=this.appendDummyInput();bek.forEach(x=>g.appendField(...x));bek=[]}};
  for(const p of b.m.split(/(\{\w+\})/)){
   const m=p.match(/^\{(\w+)\}$/);
   if(!m){if(p.trim())bek.push([p.trim()]);continue}
   const a=b.a[m[1]];
   if(a.t==='sec')bek.push([new(a.o===SES?SesAlani:Blockly.FieldDropdown)(a.o),m[1]]);
   else{const g=this.appendValueInput(m[1]);bek.forEach(x=>g.appendField(...x));bek=[];if(!a.her)g.setCheck(a.t==='kosul'?'Boolean':a.t==='num'?'Number':['String','Number'])}
  }
  bos();
  (b.ic||[]).forEach((d,i)=>{if(i)this.appendDummyInput().appendField(b.ara);this.appendStatementInput(d)});
  this.setInputsInline(true);this.setStyle(b.k);
  if(b.c)this.setOutput(true,CIKIS[b.c]);else{if(!b.hat)this.setPreviousStatement(true);if(!b.son)this.setNextStatement(true)}
  if(b.hat)this.hat='cap';
 }};
}
/* yeni blok verisi (Blockly kayıt biçiminde) */
let say=Date.now()%1e6;const kimlik=()=>'b'+(say++).toString(36)+Math.random().toString(36).slice(2,6);
function yeni(tip,deg={}){
 const b=B[tip],o={type:tip,id:kimlik()};
 for(const [ad,a] of Object.entries(b.a||{})){
  if(a.t==='sec'){(o.fields??={})[ad]=deg[ad]??(typeof a.o==='function'?a.o():a.o)[0][1]}
  else if(a.t!=='kosul'){const w=typeof deg[ad]==='object'?a.v:deg[ad]??a.v;(o.inputs??={})[ad]={shadow:a.t==='num'?{type:'sayi',id:kimlik(),fields:{NUM:w}}:{type:'metin',id:kimlik(),fields:{TEXT:w}}}}
 }
 if(deg.DO)(o.inputs??={}).DO={block:zincir(deg.DO)};if(deg.EL)o.inputs.EL={block:zincir(deg.EL)};
 for(const ad in deg)if(b.a?.[ad]&&deg[ad]&&typeof deg[ad]==='object')(o.inputs??={})[ad]={...(b.a[ad].t==='kosul'?{}:o.inputs[ad]),block:deg[ad]};
 return o;
}
function zincir(l){for(let i=0;i<l.length-1;i++)l[i].next={block:l[i+1]};return l[0]}
window.BLOK={izin:null,SABIT,KAT,B,simge,yeni,zincir,kimlik,siniflar,digerleri,
 kutu:sv=>{const temiz=x=>{delete x.id;Object.values(x.inputs||{}).forEach(y=>y.shadow&&temiz(y.shadow));return x},blok=(t,d)=>({kind:'block',...temiz(yeni(t,d))}),dug=(text,callbackkey)=>({kind:'button',text,callbackkey}),izin=BLOK.izin;
  const L=Object.values(KAT).map(k=>{let c=Object.entries(B).filter(([t,b])=>b.k===k.id&&(izin?izin.includes(t):b.lv<=sv)).map(([t])=>t);
   if(!izin&&sv>2){/* çocuğun kendi oluşturdukları */
    if(k.id==='olay')return{k,c:[...c.map(t=>blok(t)),dug('Haber adı oluştur','haber')]};
    if(k.id==='sayac')return{k,c:[dug('Değişken oluştur','degisken'),...c.map(t=>blok(t,SAY().length>4?{V:SAY().at(-1)[1]}:{}))]};
    if(k.id==='liste')return{k,c:[dug('Liste oluştur','liste'),...(P.liste?.length?c.map(t=>blok(t,{L:P.liste.at(-1).id})):[])]};
    if(k.id==='islev')return{k,c:[dug('Fonksiyon oluştur','islev'),...(P.islev||[]).flatMap(f=>[blok(['f_yap','f_ile','f_iki','f_uc'][f.deger||0],{I:f.id}),blok('f_tanim',{I:f.id})]),...['f_deger','f_deger2','f_deger3'].filter((_,i)=>(P.islev||[]).some(f=>f.deger>i)).map(t=>blok(t))]}}
   return{k,c:c.map(t=>blok(t))}}).filter(q=>q.c.length).map(q=>({kind:'category',name:q.k.ad,categorystyle:q.k.id,contents:q.c}));
  if(!izin&&sv===2)L.push({kind:'category',name:'Daha fazla',categorystyle:'sayac',contents:[dug('İleri blokları aç','ileri')]});
  return{kind:'categoryToolbox',contents:L}}
};
})();
