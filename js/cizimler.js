/* Karakter ve sahne resimleri img/ klasöründedir. Hepsi kendi 3B modellerimizden çizildi; bütün hareket kareleri yan yana tek resimdedir (<ad>_serit.webp).
   Canlı karakterler 17 kare: 0 duruş, 1 göz kırpma, 2-3 konuşma, 4-11 yürüme (8 kostüm), 12 zıplama, 13-16 dans.
   Nesnelerde (nesne:1) her kare bir kostümdür. r: çarpışma yarıçapı, egik: gittiği yöne eğilir. Sahnede alan: ayakların basabileceği üst ve alt sınır. */
window.CIZIM={
 karakterler:{
  "pars":{"ad": "Pars", "not": "Anadolu parsı, yol arkadaşın", "serit": 17},
  "kedi":{"ad": "Kedi", "not": "Gri tekir, hızlı koşar", "serit": 17, "r": 24},
  "fare":{"ad": "Fare", "not": "Peynir sever", "serit": 17, "r": 24},
  "robot":{"ad": "Çark", "not": "Göğsü ekranlı robot", "serit": 17},
  "blok":{"ad": "Tıkır", "not": "Kod bloklarından yapılmış", "serit": 17},
  "ucar":{"ad": "Uçar", "not": "Gezgin sıcak hava balonu", "serit": 17},
  "karetta":{"ad": "Karetta", "not": "Caretta caretta", "serit": 17},
  "comar":{"ad": "Çomar", "not": "Kangal yavrusu", "serit": 17},
  "telli":{"ad": "Telli", "not": "Telli turna", "serit": 17},
  "karagoz":{"ad": "Karagöz", "not": "Gölge oyunu perdesinden", "serit": 17},
  "araba":{"ad": "Araba", "not": "4 kostümü var: 4 renk", "serit": 4, "nesne": 1, "r": 30},
  "ucanbalon":{"ad": "Uçan balon", "not": "5 kostüm: 4 renk ve patlamış hâli", "serit": 5, "nesne": 1},
  "balik":{"ad": "Balık", "not": "4 kostümü var: 4 renk", "serit": 4, "nesne": 1, "egik": 1, "r": 26},
  "kbalik":{"ad": "Köpek balığı", "not": "2 kostüm: ağzı kapalı ve açık", "serit": 2, "nesne": 1, "egik": 1},
  "baloncuk":{"ad": "Baloncuk", "not": "Su baloncuğu", "serit": 1, "nesne": 1},
  "peynir":{"ad": "Peynir", "not": "Farenin en sevdiği", "serit": 1, "nesne": 1},
  "engel":{"ad": "Kaya", "not": "Üstünden atlanır", "serit": 1, "nesne": 1, "r": 0},
  "elma":{"ad": "Elma", "not": "Kırmızı elma", "serit": 1, "nesne": 1},
  "armut":{"ad": "Armut", "not": "Sulu armut", "serit": 1, "nesne": 1},
  "simit":{"ad": "Simit", "not": "Susamlı", "serit": 1, "nesne": 1},
  "balon":{"ad": "Sıcak hava balonu", "not": "Kapadokya’dan", "serit": 1, "nesne": 1}
 },
 /* görev eşyaları, karakter listesinde görünmez */
 esya:{cini:1,kilim:1,kaya:1},
 sahneler:{
  "kapadokya":{"ad": "Kapadokya"},
  "kuzguncuk":{"ad": "Kuzguncuk", "alan": [225, 318]},
  "perde":{"ad": "Karagöz perdesi"},
  "kumsal":{"ad": "Caretta kumsalı"},
  "gobeklitepe":{"ad": "Göbekli Tepe"},
  "yerebatan":{"ad": "Yerebatan Sarnıcı"},
  "efes":{"ad": "Efes"},
  "nemrut":{"ad": "Nemrut Dağı"},
  "pamukkale":{"ad": "Pamukkale"},
  "truva":{"ad": "Truva"},
  "istanbul":{"ad": "İstanbul"},
  "pist":{"ad": "Yarış pisti", "alan": [215, 318]},
  "gokyuzu":{"ad": "Gökyüzü"},
  "akvaryum":{"ad": "Deniz altı"},
  "mutfak":{"ad": "Mutfak", "alan": [205, 322]},
  "senlik":{"ad": "Oyun şenliği", "gizli": 1}
 },
 kiyafet:'',
 kar(id,kos=0,kiy=this.kiyafet){const k=this.karakterler[id],r=id==='pars'&&kiy?'pars_'+kiy:id;if(k)return `<svg viewBox="0 0 200 212" class="kar ${k.nesne?'nes':'srt'}" aria-hidden="true"><svg x="-20" y="-24" width="240" height="260" viewBox="0 0 240 260"><g class="kareler" style="--k:${kos}"><image href="img/${r}_serit.webp" width="${240*k.serit}" height="260" preserveAspectRatio="none"/></g></svg></svg>`;return `<svg viewBox="0 0 200 212" class="kar" aria-hidden="true">${['_k',''].map(e=>`<image href="img/${id}_govde${e}.webp" x="-20" y="-24" width="240" height="260"/>`).join('')}</svg>`},
 sahne:id=>`img/${id}.webp`
};
