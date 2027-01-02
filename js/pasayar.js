/* 81 İl (Türkiye Pasaportu) ayarları. kodla.html ve pasaport.html birlikte kullanır; pasortak.js ve bölge dosyalarından SONRA yüklenir.

   ---- ÜCRET ANAHTARI ----
   ucretli:false  → bütün iller ücretsiz ve açıktır (şimdiki durum).
   ucretli:true   → acikKalan listesindeki duraklar dışındaki bütün iller kilitlenir: 81 İl sayfasında kilitli görünür,
                    kod sayfası o ili açmaz; doğrudan bağlantı (kodla.html#gorev=…) da açmaz.
   Kilidi yalnızca PAS.lisans() true dönerse açar. Kurum lisansı hazır olunca doğrulama oraya bağlanacak.
   Not: bu kilit tarayıcıdadır. İçeriği gerçekten korumak için ücretli dönemde görevlerin sunucudan, lisansla verilmesi gerekir. */
(function(){const P=window.PAS;if(!P)return;
P.UCRET={ucretli:false,acikKalan:['selimiye']};
P.lisans=()=>false;
P.kilitli=d=>!!(d&&d.pas&&P.UCRET.ucretli&&!P.UCRET.acikKalan.includes(d.id)&&!P.lisans());
/* yayındaki bölgeler (sırayla) ve bütün bölgelerin anlatıcısı ile konusu */
P.YAYIN=['marmara'];
P.PLAN={marmara:['Mimar Sinan','Kalemle çizim'],ege:['Arkeolog Defne','Hata ayıklama'],akdeniz:['Piri Reis','Koordinatlar'],icanadolu:['Evliya Çelebi','Sayaçlar'],
 karadeniz:['Temel ile Fadime','Müzik, ritim ve rastgele sayılar'],doguanadolu:['Telli Turna','Tuşlar ve çarpışma'],guneydogu:['El-Cezeri','Fonksiyonlar']};
/* Yolculuk'ta zaten durağı olan 7 il: plaka → [durak kimliği, görev sayısı, yer adı]. O durak bitince ilin damgası da basılır. */
P.ANA={50:['kapadokya',5,'Kapadokya'],63:['gobeklitepe',6,'Göbekli Tepe'],34:['yerebatan',5,'Yerebatan Sarnıcı'],35:['efes',5,'Efes'],2:['nemrut',4,'Nemrut Dağı'],20:['pamukkale',5,'Pamukkale'],17:['truva',8,'Truva']};
/* bölge finali oyunları (81 İl sayfası oyun dosyasını yüklemeden gösterebilsin diye özet) */
P.FINAL={marmara:{id:'oyhezarfen',yer:'Hezarfen’in uçuşu',kar:'hezarfen',n:4,ozet:'Hezarfen Galata Kulesi’nden havalanacak. Kanat çırpmazsan alçalır; onu karşı kıyıya ulaştır.'}};
for(const b of P.YAYIN)(P.BOLUM[b]?.duraklar||[]).forEach(d=>{d.pas=b});
/* ilerleme: kod sayfasının kaydından (blokyolculuk1) okunur. yz: {kimlik+sıra: yıldız} */
P.durakBitti=(d,yz)=>d.g.every((_,g)=>yz[d.id+(g+1)]);
P.ilBitti=(plaka,yz)=>{const a=P.ANA[plaka];if(a)return Array.from({length:a[1]},(_,g)=>yz[a[0]+(g+1)]).every(Boolean);
 for(const b of P.YAYIN){const d=P.BOLUM[b].duraklar.find(d=>d.plaka===+plaka);if(d)return P.durakBitti(d,yz)}return false};
})();
