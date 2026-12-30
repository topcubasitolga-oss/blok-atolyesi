/* Ses kitaplığı ve sözlük tabloları. Müzikler ve çalgılar gerçek kayıtlardan (calgi.js), öteki sesler cihazda üretilir. */
window.SESKIT={
 Müzikler:'neşeli gün:neseli,neşeli yürüyüş:yuruyus,kutlama:kutla,macera:macera,zafer:zafer,yarış:yaris,bilgisayar oyunu:bitoyun,gizli görev:gizem2,korkulu şato:korku,uzay yolculuğu:uzay,deniz altı:denizalti,orman gezisi:orman,sakin:sakin,ninni:ninni,şakacı:komik,sirk geldi:sirk,dans ritmi:dans,pop şarkısı:pop,rock konseri:rock,caz kulübü:caz,reggae:reggae,samba:samba,sokak ritmi:hiphop,gitar ezgisi:gitarm,piyano ezgisi:piyanom,keman ezgisi:kemanm',
 'Bizim ezgiler':'halay:halay,zeybek:zeybek,horon:horon,çiftetelli:ciftetelli,roman havası:roman,bozkır:bozkir,ney ezgisi:neym,mehter:mehter',
 'Bilinen ezgiler':'iyi ki doğdun:dogum,Daha Dün Annemizin:dahadun,Ali Baba’nın Çiftliği:ciftlik,kış çanları:kis,Türk Marşı:turk,Für Elise:elise,Neşeye Övgü:nese,Bahar:bahar,Dağ Kralı:dagkrali,Kan Kan:kankan,Brahms’ın ninnisi:brahms,menüet:menuet',
 Ritimler:'darbuka ritmi:ritim1,bateri ritmi:ritim2,davul gümbürtüsü:ritim3,orman davulları:ritim4,trampet:marsvur,seviye atladın:bolum',
 Çalgılar:'davul:davul,zil:zil,bağlama:baglama,kaval:kaval,kanun:kanun,ney:neyy,darbuka:darb,def:def,zurna:zurna,gitar:gitt,piyano:piya,keman:kemans,trompet:trmp,saksafon:saks,flüt:flutt,akordeon:akord,arp:arps,bateri:bate,ksilofon:ksil,ağız mızıkası:miz,org:orgg,müzik kutusu:kutu,gong:gong,çan:cann',
 Hayvanlar:'miyav:miyav,hav hav:hav,möö:moo,mee:mee,gıdak:gidak,ü-ürü-üü:horoz,vak vak:vak,vırak:virak,cik cik:cik,bülbül:bulbul,vız:viz,aslan kükremesi:kukre,at kişnemesi:kisne,dört nala:nal,baykuş:uhu,kurt uluması:ulu,fil:fill,martı:marti,cırcır böceği:circir,yılan:tiss,balina:balina,maymun:maym,eşek:esek,fare:fare',
 Oyun:'hop:hop,pat:pat,ham:ham,puan:puan,altın:altin,kazandın:kazan,kaybettin:kaybet,seviye atladı:seviye,lazer:lazer,ışınlan:isinlan,büyü:buyu,zıplama:boing,vızıldayan ok:vin,patlama:patla,hata:hata,seçim:sec,güç topla:guc,süre bitiyor:tiktak,sürpriz:tada,gizem:gizem',
 'Taşıt ve şehir':'korna:korna,motor:motor,siren:siren,tren düdüğü:tren,bisiklet zili:bzil,helikopter:heli,uçak:ucak,roket:roket,vapur düdüğü:vapur,fren:fren,telefon:telefon,kapı zili:kapi,kapı gıcırtısı:gicir,tık tık:tikt,saat:saat,düdük:duduk,daktilo:dakti,cam kırıldı:cam',
 'İnsan ve spor':'alkış:alkis,yaşasın:yasa,kahkaha:kahk,horlama:horla,hapşu:hapsu,öpücük:opucuk,ıslık:islik,parmak şıklatma:siklat,ayak sesi:adimm,kalp atışı:kalpp,top sekmesi:sek,basket:basket,tenis vuruşu:teni,hakem düdüğü:hakem,suya atlama:cup',
 Doğa:'yağmur:yagmur,gök gürültüsü:gok,rüzgâr:ruzgar,dalga:dalga,su damlası:damla,köpük:kopuk,ateş:ates,yaprak:yaprak,dere:dere',
 Uzay:'uzay gemisi:gemi,robot:robo,bip bip:bip,uzaylı:uzayli,yıldız tozu:toz,sinyal:sinyal'};
window.SESLISTE=Object.values(SESKIT).flatMap(s=>s.split(',').map(x=>x.split(':')));
/* çeviri eklentisinin sözlüğü: Türkçe|İngilizce|Almanca|Fransızca|İspanyolca */
window.SOZLUK=`merhaba|hello|hallo|bonjour|hola
günaydın|good morning|guten Morgen|bonjour|buenos días
iyi geceler|good night|gute Nacht|bonne nuit|buenas noches
hoşça kal|goodbye|auf Wiedersehen|au revoir|adiós
teşekkür ederim|thank you|danke|merci|gracias
teşekkürler|thanks|danke|merci|gracias
lütfen|please|bitte|s’il vous plaît|por favor
evet|yes|ja|oui|sí
hayır|no|nein|non|no
tamam|okay|okay|d’accord|vale
özür dilerim|I am sorry|Entschuldigung|pardon|lo siento
nasılsın|how are you|wie geht es dir|comment ça va|cómo estás
iyiyim|I am fine|mir geht es gut|je vais bien|estoy bien
adın ne|what is your name|wie heißt du|comment tu t’appelles|cómo te llamas
seni seviyorum|I love you|ich liebe dich|je t’aime|te quiero
hoş geldin|welcome|willkommen|bienvenue|bienvenido
aferin|well done|gut gemacht|bravo|bien hecho
hadi|let’s go|los geht’s|allons-y|vamos
dur|stop|halt|arrête|para
başla|start|los|commence|empieza
kedi|cat|Katze|chat|gato
köpek|dog|Hund|chien|perro
kuş|bird|Vogel|oiseau|pájaro
balık|fish|Fisch|poisson|pez
at|horse|Pferd|cheval|caballo
inek|cow|Kuh|vache|vaca
koyun|sheep|Schaf|mouton|oveja
tavşan|rabbit|Hase|lapin|conejo
aslan|lion|Löwe|lion|león
fil|elephant|Elefant|éléphant|elefante
ayı|bear|Bär|ours|oso
maymun|monkey|Affe|singe|mono
fare|mouse|Maus|souris|ratón
kelebek|butterfly|Schmetterling|papillon|mariposa
arı|bee|Biene|abeille|abeja
penguen|penguin|Pinguin|pingouin|pingüino
kurbağa|frog|Frosch|grenouille|rana
kaplumbağa|turtle|Schildkröte|tortue|tortuga
tavuk|chicken|Huhn|poule|gallina
ördek|duck|Ente|canard|pato
pars|leopard|Leopard|léopard|leopardo
ejderha|dragon|Drache|dragon|dragón
dinozor|dinosaur|Dinosaurier|dinosaure|dinosaurio
kırmızı|red|rot|rouge|rojo
mavi|blue|blau|bleu|azul
sarı|yellow|gelb|jaune|amarillo
yeşil|green|grün|vert|verde
turuncu|orange|orange|orange|naranja
mor|purple|lila|violet|morado
pembe|pink|rosa|rose|rosa
siyah|black|schwarz|noir|negro
beyaz|white|weiß|blanc|blanco
kahverengi|brown|braun|marron|marrón
bir|one|eins|un|uno
iki|two|zwei|deux|dos
üç|three|drei|trois|tres
dört|four|vier|quatre|cuatro
beş|five|fünf|cinq|cinco
altı|six|sechs|six|seis
yedi|seven|sieben|sept|siete
sekiz|eight|acht|huit|ocho
dokuz|nine|neun|neuf|nueve
on|ten|zehn|dix|diez
elma|apple|Apfel|pomme|manzana
armut|pear|Birne|poire|pera
muz|banana|Banane|banane|plátano
çilek|strawberry|Erdbeere|fraise|fresa
portakal|orange|Orange|orange|naranja
karpuz|watermelon|Wassermelone|pastèque|sandía
ekmek|bread|Brot|pain|pan
su|water|Wasser|eau|agua
süt|milk|Milch|lait|leche
peynir|cheese|Käse|fromage|queso
yumurta|egg|Ei|œuf|huevo
çay|tea|Tee|thé|té
dondurma|ice cream|Eis|glace|helado
pasta|cake|Kuchen|gâteau|pastel
çorba|soup|Suppe|soupe|sopa
ev|house|Haus|maison|casa
okul|school|Schule|école|escuela
kitap|book|Buch|livre|libro
kalem|pencil|Bleistift|crayon|lápiz
masa|table|Tisch|table|mesa
kapı|door|Tür|porte|puerta
pencere|window|Fenster|fenêtre|ventana
oyun|game|Spiel|jeu|juego
top|ball|Ball|ballon|pelota
araba|car|Auto|voiture|coche
otobüs|bus|Bus|bus|autobús
tren|train|Zug|train|tren
uçak|airplane|Flugzeug|avion|avión
bisiklet|bicycle|Fahrrad|vélo|bicicleta
gemi|ship|Schiff|bateau|barco
roket|rocket|Rakete|fusée|cohete
güneş|sun|Sonne|soleil|sol
ay|moon|Mond|lune|luna
yıldız|star|Stern|étoile|estrella
bulut|cloud|Wolke|nuage|nube
yağmur|rain|Regen|pluie|lluvia
kar|snow|Schnee|neige|nieve
deniz|sea|Meer|mer|mar
dağ|mountain|Berg|montagne|montaña
ağaç|tree|Baum|arbre|árbol
çiçek|flower|Blume|fleur|flor
orman|forest|Wald|forêt|bosque
dünya|world|Welt|monde|mundo
anne|mother|Mutter|mère|madre
baba|father|Vater|père|padre
kardeş|sibling|Geschwister|frère|hermano
abla|older sister|ältere Schwester|grande sœur|hermana mayor
abi|older brother|älterer Bruder|grand frère|hermano mayor
arkadaş|friend|Freund|ami|amigo
arkadaşım|my friend|mein Freund|mon ami|mi amigo
çocuk|child|Kind|enfant|niño
kız|girl|Mädchen|fille|niña
erkek|boy|Junge|garçon|niño
öğretmen|teacher|Lehrer|professeur|maestro
doktor|doctor|Arzt|médecin|médico
robot|robot|Roboter|robot|robot
el|hand|Hand|main|mano
göz|eye|Auge|œil|ojo
kulak|ear|Ohr|oreille|oreja
burun|nose|Nase|nez|nariz
ağız|mouth|Mund|bouche|boca
kalp|heart|Herz|cœur|corazón
büyük|big|groß|grand|grande
küçük|small|klein|petit|pequeño
güzel|beautiful|schön|beau|bonito
iyi|good|gut|bon|bueno
hızlı|fast|schnell|rapide|rápido
yavaş|slow|langsam|lent|lento
sıcak|hot|heiß|chaud|caliente
soğuk|cold|kalt|froid|frío
mutlu|happy|glücklich|heureux|feliz
üzgün|sad|traurig|triste|triste
yeni|new|neu|nouveau|nuevo
bugün|today|heute|aujourd’hui|hoy
yarın|tomorrow|morgen|demain|mañana
gel|come|komm|viens|ven
git|go|geh|va|ve
bak|look|schau|regarde|mira
zıpla|jump|spring|saute|salta
koş|run|lauf|cours|corre
oyna|play|spiel|joue|juega
dans et|dance|tanz|danse|baila
ben|I|ich|je|yo
sen|you|du|tu|tú
ve|and|und|et|y
bu|this|dies|ceci|esto`.split('\n').map(s=>s.split('|'));
