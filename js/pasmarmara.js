/* CodePars · TÜRKİYE PASAPORTU · MARMARA · Mimar Sinan ile Kalem
   Konu: kalemle çizim (kalemi indir/kaldır, renk, kalınlık, damga), ilerle + dön ile şekiller, iç içe tekrar.
   Yön kuralı (motor.js): 0 = sağ, 90 = aşağı, 180 = sol, 270 = yukarı; "dön" saat yönünde döndürür.
   Denetim: çiniler çizilecek şeklin köşelerine konur; kalem o köşelerden geçerse şekil doğrudur. */
(function(){
const {k,cini,kilim,S,K,RENK:R,durak}=PAS;
const {basla,sag,sol,yuk,asa,ilerle,don,yon,tek,indir,kaldir,renk,kalin,damga,kostum}=K;
const P=(x,y=262)=>[k('k1','pars',x,y)],KL=(x,y)=>[k('k1','kalem',x,y,{boy:.6})];
const D=[
durak('selimiye','Edirne',22,'Kalemi indir','Kalemle çizgi çizme',[
 {ad:'İlk çizgi',is:'Mimar Sinan, Selimiye’nin planını çizmeye başlıyor. Önce kalemi indir, sonra sağa 4 adım yürü. Pars yürürken arkasında çizgi bırakacak.',yeni:['c_indir'],elim:1,kar:P(120),esya:cini([280]),
  coz:()=>({k1:[basla(indir(),sag(4))]}),sart:[S.topla,S.sira(['c_indir','h_sag'],'Önce kalemi indir, sonra yürü')]},
 {ad:'Kalemi kaldır',is:'İki ayrı duvar çiz. 2 adım çiz, kalemi kaldır, 2 adım boş geç, kalemi yeniden indir ve 2 adım daha çiz. Kilimde dur.',yeni:['c_kaldir'],kar:P(80),esya:[kilim(320)],
  coz:()=>({k1:[basla(indir(),sag(2),kaldir(),sag(2),indir(),sag(2))]}),sart:[S.dur(320),S.sira(['c_indir','h_sag','c_kaldir','h_sag','c_indir','h_sag'],'Çiz, kaldır, geç, indir, çiz')]},
 {ad:'Minare',yaris:1,is:'Selimiye’nin minaresini çiz: kalemi indir, yukarı 4 adım çık, kalemi kaldır ve yere geri in. İnerken çizgi çıkmasın.',kar:P(200),esya:cini([200,102]),
  coz:()=>({k1:[basla(indir(),yuk(4),kaldir(),asa(4))]}),sart:[S.topla,S.sira(['c_indir','h_yukari','c_kaldir','h_asagi'],'Çık, kalemi kaldır, in'),S.dur(200,262,'k1','Pars yere dönsün')]}]),
durak('longoz','Kırklareli',39,'Renk ve kalınlık','Kalem rengi ve kalınlığı',[
 {ad:'Yeşil patika',is:'Longoz ormanında yeşil bir patika çiz. Önce kalem rengini yeşil yap, sonra kalemi indir ve sağa 4 adım yürü.',yeni:['c_renk'],elim:1,kar:P(80),esya:cini([240]),
  coz:()=>({k1:[basla(renk(R.yesil),indir(),sag(4))]}),sart:[S.topla,S.sira(['c_renk','c_indir','h_sag'],'Önce rengi seç, sonra çiz')]},
 {ad:'Kalın dere',is:'Ormanın içinden geçen dereyi çiz. Dere mavi ve kalın olsun: kalınlığı 12 yap.',yeni:['c_kalin'],kar:P(80),esya:[kilim(360)],
  coz:()=>({k1:[basla(renk(R.mavi),kalin(12),indir(),sag(7))]}),sart:[S.dur(360),S.kullan('c_kalin','kalem kalınlığı bloğunu kullan'),S.sira(['c_indir','h_sag'],'Kalemi indirip yürü')]},
 {ad:'İki renkli yol',yaris:1,is:'Yolun ilk 3 adımı yeşil, sonraki 3 adımı mavi olsun. Rengi yürürken değiştir, kalemi hiç kaldırma.',kar:P(100),esya:[kilim(340)],
  coz:()=>({k1:[basla(indir(),renk(R.yesil),sag(3),renk(R.mavi),sag(3))]}),sart:[S.dur(340),S.sira(['c_renk','h_sag','c_renk','h_sag'],'Renk, yürü, renk, yürü')]}]),
durak('rakoczi','Tekirdağ',59,'Köşeli çizim','Adımlarla köşe ve kare',[
 {ad:'Köşe',is:'Evin duvar köşesini çiz: kalemi indir, sağa 3 adım, sonra yukarı 3 adım.',elim:1,kar:P(120),esya:cini([240],[240,142]),
  coz:()=>({k1:[basla(indir(),sag(3),yuk(3))]}),sart:[S.topla,S.kullan('c_indir','kalemi indir bloğunu kullan')]},
 {ad:'Pencere',is:'Bir pencere çiz: sağa, yukarı, sola ve aşağı üçer adım. Başladığın yere dönersen kare kapanır.',kar:P(120),esya:cini([240],[240,142],[120,142]),
  coz:()=>({k1:[basla(indir(),sag(3),yuk(3),sol(3),asa(3))]}),sart:[S.topla,S.dur(120,262,'k1','Başladığın yere dön'),S.kullan('c_indir','kalemi indir bloğunu kullan')]},
 {ad:'İki pencere',yaris:1,is:'Yan yana iki pencere çiz. İlk kareyi bitirince kalemi kaldır, 5 adım sağa geç, kalemi indir ve ikinci kareyi çiz. Kareler ikişer adımlık.',kar:P(80),esya:cini([160,182],[80,182],[360,182],[280,182]),
  coz:()=>({k1:[basla(indir(),sag(2),yuk(2),sol(2),asa(2),kaldir(),sag(5),indir(),sag(2),yuk(2),sol(2),asa(2))]}),sart:[S.topla,S.dur(280,262,'k1','İkinci karenin başında dur'),S.calis(['c_kaldir'],1,'Karelerin arasında kalemi kaldır')]}]),
durak('cunda','Balıkesir',10,'Tekrarla çiz','Tekrar ile merdiven ve zikzak',[
 {ad:'Basamaklar',is:'Cunda’nın taş merdivenini çiz. “Sağa 1, yukarı 1” ikilisini 3 kez tekrarla. En çok 5 blok!',elim:1,kar:P(120),esya:cini([160,222],[200,182],[240,142]),
  coz:()=>({k1:[basla(indir(),tek(3,sag(1),yuk(1)))]}),sart:[S.topla,S.kullan('k_tekrar','tekrarla bloğunu kullan'),S.enCok(5)]},
 {ad:'Çatı',is:'Önce 3 basamak çık, sonra 3 basamak in. İki tekrar bloğu kullan; ikincisinde “yukarı” yerine “aşağı” olsun.',kar:P(80),esya:[...cini([200,142]),kilim(320)],
  coz:()=>({k1:[basla(indir(),tek(3,sag(1),yuk(1)),tek(3,sag(1),asa(1)))]}),sart:[S.topla,S.dur(320),S.calis(['k_tekrar'],2,'İki tekrar kullan')]},
 {ad:'Değirmen merdiveni',yaris:1,is:'Yel değirmenine çıkan merdiven turuncu ve kalın olsun (kalınlık 8), 4 basamağı olsun. En çok 7 blok.',kar:P(120),esya:cini([280,102]),
  coz:()=>({k1:[basla(renk(R.turuncu),kalin(8),indir(),tek(4,sag(1),yuk(1)))]}),sart:[S.topla,S.kullan('c_kalin','kalem kalınlığı bloğunu kullan'),S.enCok(7)]}]),
durak('ulucami','Bursa',16,'İlerle ve dön','İlerle ve dön ile kare',[
 {ad:'Dön ve ilerle',is:'Şimdi kalemin kendisi çiziyor. 120 nokta ilerle, 90 derece dön, 120 nokta daha ilerle. Kalem döndüğü yöne doğru gider.',yeni:['h_adim','h_don'],elim:1,kar:KL(160,120),esya:cini([280,120],[280,240]),
  coz:()=>({k1:[basla(indir(),ilerle(120),don(90),ilerle(120))]}),sart:[S.topla,S.kullan('h_don','dön bloğunu kullan')]},
 {ad:'Kare',is:'Ulu Cami’nin kubbeleri kare bölmelerin üstünde durur. “120 nokta ilerle, 90 derece dön” ikilisini 4 kez tekrarla: kare kendiliğinden kapanır.',kar:KL(160,120),esya:cini([280,120],[280,240],[160,240]),
  coz:()=>({k1:[basla(indir(),tek(4,ilerle(120),don(90)))]}),sart:[S.topla,S.dur(160,120,'k1','Başladığın köşeye dön'),S.enCok(5)]},
 {ad:'İki kubbe yeri',yaris:1,is:'Yan yana iki kare çiz (kenar 80). İlk kareden sonra kalemi kaldır, 200 nokta ilerle, kalemi indir ve ikinci kareyi çiz.',kar:KL(80,120),esya:cini([160,200],[80,200],[360,200],[280,200]),
  coz:()=>({k1:[basla(indir(),tek(4,ilerle(80),don(90)),kaldir(),ilerle(200),indir(),tek(4,ilerle(80),don(90)))]}),sart:[S.topla,S.dur(280,120,'k1','İkinci karenin köşesinde dur'),S.calis(['k_tekrar'],2,'İki kare için iki tekrar kullan')]}]),
durak('ertugrulgazi','Bilecik',11,'Üçgen ve altıgen','Açı değişince şekil değişir',[
 {ad:'Üçgen',is:'Üçgenin 3 kenarı var ve her köşede 120 derece dönülür. “120 ilerle, 120 dön” ikilisini 3 kez tekrarla.',elim:1,kar:KL(180,120),esya:cini([300,120],[240,224]),
  coz:()=>({k1:[basla(indir(),tek(3,ilerle(120),don(120)))]}),sart:[S.topla,S.dur(180,120,'k1','Üçgeni kapat')]},
 {ad:'Altıgen',is:'Altıgenin 6 kenarı var. Kenar 60 nokta, her köşede 60 derece dön. Kaç kez tekrarlaman gerektiğini sen bul.',kar:KL(210,100),esya:cini([300,152],[270,204],[210,204],[180,152]),
  coz:()=>({k1:[basla(indir(),tek(6,ilerle(60),don(60)))]}),sart:[S.topla,S.dur(210,100,'k1','Altıgeni kapat')]},
 {ad:'Şenlik bayrakları',yaris:1,is:'Yan yana 3 üçgen bayrak çiz (kenar 60). Bir üçgeni çizen tekrarı, başka bir tekrarın içine koy. Her üçgenden sonra kalemi kaldır, 100 ilerle, kalemi indir.',kar:KL(100,140),esya:cini([130,192],[230,192],[330,192]),
  coz:()=>({k1:[basla(indir(),tek(3,tek(3,ilerle(60),don(120)),kaldir(),ilerle(100),indir()))]}),sart:[S.topla,S.dur(400,140,'k1','Üç bayrağı da çiz'),S.calis(['k_tekrar'],4,'Tekrarın içine tekrar koy')]}]),
durak('izmitsaat','Kocaeli',41,'Damga','Damga basma',[
 {ad:'İlk damga',is:'Saat kulesinin bahçesine çiçek dik. “Damga bas” çiçeğin bir kopyasını sahneye bırakır. Damga bas, sağa 2 adım git, bir damga daha bas.',yeni:['c_damga'],elim:1,kar:[k('k1','cicek',160)],esya:[kilim(240)],
  coz:()=>({k1:[basla(damga(),sag(2),damga())]}),sart:[S.calis(['c_damga'],2,'İki damga bas'),S.dur(240)]},
 {ad:'Çiçek sırası',is:'Yol boyunca 5 çiçek dik. “Damga bas, sağa 2 adım git” ikilisini tekrarla.',kar:[k('k1','cicek',40)],esya:[kilim(440)],
  coz:()=>({k1:[basla(tek(5,damga(),sag(2)))]}),sart:[S.calis(['c_damga'],5,'Beş damga bas'),S.kullan('k_tekrar','tekrarla bloğunu kullan'),S.dur(440)]},
 {ad:'Saat kadranı',yaris:1,is:'Saatin kadranında 12 işaret vardır. Yıldızla 12 damgayı çember biçiminde bas: “damga bas, 30 ilerle, 30 derece dön” üçlüsünü 12 kez tekrarla.',kar:[k('k1','yildiz',240,100,{boy:.5})],
  coz:()=>({k1:[basla(tek(12,damga(),ilerle(30),don(30)))]}),sart:[S.calis(['c_damga'],12,'12 damga bas'),S.dur(240,100,'k1','Çemberi tamamla'),S.kullan('h_don','dön bloğunu kullan')]}]),
durak('justinianus','Sakarya',54,'Kemerler','Yön ve yay çizme',[
 {ad:'Tek kemer',is:'Köprü kemeri çiz. Önce kalem yukarı baksın: “270 derece yönüne bak”. Sonra “30 ilerle, 30 dön” ikilisini 7 kez tekrarla.',yeni:['h_yon'],elim:1,kar:KL(120,240),esya:cini([191,169],[232,240]),
  coz:()=>({k1:[basla(yon(270),indir(),tek(7,ilerle(30),don(30)))]}),sart:[S.topla,S.kullan('h_yon','yönüne bak bloğunu kullan')]},
 {ad:'Üç kemerli köprü',is:'Justinianus Köprüsü’nün kemerleri yan yanadır. Bir kemeri çizen kodu 3 kez tekrarla. Her kemerden önce kalem yeniden yukarı bakmalı.',kar:KL(60,240),esya:cini([172,240],[284,240],[396,240]),
  coz:()=>({k1:[basla(indir(),tek(3,yon(270),tek(7,ilerle(30),don(30))))]}),sart:[S.topla,S.calis(['h_yon'],3,'Her kemerden önce yukarı bak')]},
 {ad:'Büyük kemer, küçük kemer',yaris:1,is:'Önce büyük bir kemer (40 ilerle), hemen yanına küçük bir kemer (20 ilerle) çiz. Dönüş açısı ve tekrar sayısı aynı kalsın.',kar:KL(80,250),esya:cini([229,250],[304,250]),
  coz:()=>({k1:[basla(indir(),yon(270),tek(7,ilerle(40),don(30)),yon(270),tek(7,ilerle(20),don(30)))]}),sart:[S.topla,S.calis(['h_yon'],2,'Her kemerden önce yukarı bak')]}]),
durak('yuruyenkosk','Yalova',77,'Yıldız ve çiçek','Desen çizme',[
 {ad:'Yıldız',is:'Beş köşeli yıldız çiz: “120 ilerle, 144 derece dön” ikilisini 5 kez tekrarla.',elim:1,kar:KL(180,140),esya:cini([300,140],[203,211],[240,96],[277,211]),
  coz:()=>({k1:[basla(indir(),tek(5,ilerle(120),don(144)))]}),sart:[S.topla,S.dur(180,140,'k1','Yıldızı tamamla')]},
 {ad:'Çınar çiçeği',is:'Bir kare çiz (kenar 50), sonra 60 derece dön ve yeniden kare çiz. Bunu 6 kez yaparsan kareler çiçek gibi açılır. Kareyi çizen tekrarı büyük tekrarın içine koy.',kar:KL(240,180),esya:cini([290,230],[222,248],[172,198],[190,130],[258,112],[308,162]),
  coz:()=>({k1:[basla(indir(),tek(6,tek(4,ilerle(50),don(90)),don(60)))]}),sart:[S.topla,S.dur(240,180,'k1','Çiçeği tamamla'),S.calis(['h_adim'],24,'Altı kare çiz')]},
 {ad:'Sinan’ın imzası',yaris:1,is:'Son görev senin desenin! En az 3 kez renk değiştir ve en az 12 çizgi çiz. Açıları ve sayıları değiştirip ne çıktığına bak.',kar:KL(240,120),
  coz:()=>({k1:[basla(indir(),kalin(6),tek(6,renk(R.mor),ilerle(50),don(60),renk(R.turuncu),ilerle(50),don(60)))]}),sart:[S.calis(['c_renk'],3,'En az üç kez renk değiştir'),S.calis(['h_adim'],12,'En az 12 çizgi çiz'),S.kullan('c_indir','kalemi indir bloğunu kullan')]}])];
PAS.BOLUM.marmara={ad:'Marmara',anlatan:'sinan',konu:'Kalemle çizim',damga:0,harita:'harita_marmara',
 giris:'Ben Mimar Sinan. Bir yapı önce kâğıt üstünde çizilir. Marmara’yı dolaşırken sana kalemle çizmeyi öğreteceğim.',
 onKosul:'Yolculuğun ilk 3 durağı (yürüme, tekrar) bitmiş olmalı.',duraklar:D};
Object.assign(PAS.ACIK,{c_indir:'Kalemi indirir. Karakter bundan sonra yürüdüğü her yere çizgi çizer.',c_kaldir:'Kalemi kaldırır. Karakter yürür ama çizgi çıkmaz.',
 c_renk:'Kalemin rengini değiştirir. Bundan sonra çizilen çizgiler bu renkte olur.',c_kalin:'Çizginin kalınlığını ayarlar. Sayı büyüdükçe çizgi kalınlaşır.',
 c_damga:'Karakterin bir kopyasını sahneye basar. Karakter yürüyüp gitse de damga yerinde kalır.',c_sil:'Sahnedeki bütün çizgileri ve damgaları siler.'});
})();
