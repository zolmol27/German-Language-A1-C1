/* ==========================================================================
   Meanings of the most common German words: DE.BASE = {word: [English, Hungarian]}.
   A story looks up each word in its chapter's own dict first and then here, so a
   chapter only has to list its rarer words (and words with a special meaning in it).

   One line per word: every form that shares the meaning | English | Hungarian.
   Nouns have their capital letter; everything else is in lower case.
   ========================================================================== */
DE.BASE = Object.fromEntries(`
der,die,das|the; who, that|a, az; aki, ami
den|the; whom|a, az; akit, amit
dem|the; whom|a, az (-nak, -nek); akinek
des|of the|a … -ja, -je
ein,eine,einen,einem,einer|a, one|egy
eines|of a, one|egy … -ja; egy
kein,keine,keinen,keinem,keiner|no, not a|nem (egy), semmilyen
ich|I|én
mich|me; myself|engem; magam
mir|me, to me|nekem; magamnak
du|you|te
dich|you; yourself|téged; magad
dir|you, to you|neked; magadnak
er|he, it|ő, az (férfi)
ihn|him, it|őt, azt
ihm|him, to him, to it|neki, annak
sie|she, it; they|ő (nő), az; ők
Sie|you (polite)|Ön, Önök
Ihnen|you, to you (polite)|Önnek, Önöknek
ihnen|them, to them|nekik
es|it|az, azt
wir|we|mi
uns|us; ourselves|minket, nekünk; magunkat
ihr|you (all); her; their|ti; az ő … (nő, ők)
euch|you (all)|titeket, nektek
sich|himself, herself, itself; each other|magát, magának; egymást
man|one, people, you|az ember
mein,meine,meinen,meinem,meiner,meines|my|az én … -m
dein,deine,deinen,deinem,deiner,deines|your|a te … -d
sein|his, its; to be|az ő … (férfi); lenni
seine,seinen,seinem,seiner,seines|his, its|az ő … (férfi)
ihre,ihren,ihrem,ihrer,ihres|her; their|az ő … (nő, ők)
Ihr,Ihre,Ihren,Ihrem,Ihrer,Ihres|your (polite)|az Ön … -ja, -je
unser,unsere,unseren,unserem,unserer,unseres|our|a mi … -nk
euer,eure,euren,eurem,eurer|your (of you all)|a ti … -tok
dieser,diese,dieses,diesen,diesem|this, these|ez, ezek
jener,jene,jenes,jenen,jenem|that, those|az, azok
jeder,jede,jedes,jeden,jedem|every, each|minden, mindegyik
alle,allen,aller|all, everybody|minden, mindenki
alles,allem|everything|minden
beide,beiden,beides|both|mindkettő, mindkét
jemand,jemanden,jemandem|somebody|valaki
niemand,niemanden,niemandem|nobody|senki
etwas|something; a little|valami; egy kicsit
nichts|nothing|semmi
viel,viele,vielen,vieler|much, many, a lot|sok
wenig,wenige,wenigen|little, few|kevés
mehr|more|több, inkább
weniger|less, fewer|kevesebb
einige,einigen|some, a few|néhány
mehrere,mehreren|several|több
andere,anderen,anderer,anderes,anderem|other|más, másik
anders|differently, different|másképp, más
selbst|himself, herself, itself; even|maga; sőt
eigene,eigenen,eigener,eigenes|own|saját
solche,solchen|such|ilyen
und|and|és
oder|or|vagy
aber|but, however|de, azonban
denn|because, for; then|mert; hát
sondern|but (rather)|hanem
weil|because|mert
da|there; as, because|ott; mivel
dass|that|hogy
ob|whether, if|vajon, -e
wenn|if, when|ha, amikor
als|when; than; as|amikor; mint; -ként
obwohl|although|bár, noha
trotzdem|all the same, even so|mégis, ennek ellenére
deshalb,deswegen|that’s why, so|ezért
also|so|tehát, szóval
dann|then|aztán, akkor
danach|after that|azután
vorher|before that|előtte
zuerst|first|először
bevor|before|mielőtt
nachdem|after|miután
während|while; during|miközben; közben, alatt
bis|until, to|-ig, amíg
seit|since, for|óta
seitdem|since then; since|azóta (hogy)
damit|so that; with it|hogy, azért hogy; azzal
außerdem|besides, also|azonkívül, ráadásul
sonst|otherwise, else|különben, egyébként
jedoch|however|azonban
sowohl|both (… and)|mind
weder|neither|sem
noch|still, yet; else|még
entweder|either|vagy
zwar|admittedly, it’s true|ugyan
nicht|not|nem
nur|only, just|csak
auch|also, too|is, szintén
schon|already|már
erst|only, not until; first|csak, először
immer|always|mindig
nie|never|soha
manchmal|sometimes|néha
oft|often|gyakran
wieder|again|újra, megint
jetzt|now|most
gerade|just now; straight|épp, éppen; egyenes
gleich|in a moment; the same|mindjárt; egyforma
bald|soon|hamarosan
heute|today|ma
gestern|yesterday|tegnap
morgen|tomorrow|holnap
Morgen|morning|reggel
Abend|evening|este
Nacht|night|éjszaka
Tag|day|nap
Tage,Tagen|days|napok
Woche|week|hét
Wochen|weeks|hetek
Monat|month|hónap
Monate,Monaten|months|hónapok
Jahr|year|év
Jahre,Jahren|years|évek
Stunde|hour|óra
Stunden|hours|órák
Minute|minute|perc
Minuten|minutes|percek
Uhr|o’clock; clock, watch|óra
Zeit|time|idő
Montag|Monday|hétfő
Dienstag|Tuesday|kedd
Mittwoch|Wednesday|szerda
Donnerstag|Thursday|csütörtök
Freitag|Friday|péntek
Samstag|Saturday|szombat
Sonntag|Sunday|vasárnap
hier|here|itt
dort|there|ott
wo|where|hol
wohin|where (to)|hová
woher|where from|honnan
wie|how; like, as|hogyan; mint
solange|as long as|amíg
angesichts|in view of|tekintettel valamire
wenngleich|although|noha
ungeachtet|regardless of|valamitől függetlenül
insofern|in that respect|ennyiben
sobald|as soon as|amint
worauf|on what, for what|min, mire
woran|on what, of what|min, mire
worüber|about what|miről, min
wovon|from what, of what|miről, mitől
wofür|for what|mire, miért
womit|with what|mivel
wozu|what for, to what|minek, mihez
daran|on it, of it|rajta, arra
darauf|on it, for it|rajta, arra
darüber|about it, over it|arról, fölötte
davon|from it, of it|arról, attól
dafür|for it|arra, azért
dazu|to it, with it|ahhoz, hozzá
dabei|while doing it, with it|közben, nála
dagegen|against it|ellene
darum|that’s why; around it|ezért; akörül
wer|who|ki
wen|whom|kit
wem|whom, to whom|kinek
was|what; something|mi, mit; valami
wann|when|mikor
warum|why|miért
welche,welcher,welches,welchen,welchem|which|melyik
wessen|whose|kinek a
in|in, into|-ban, -ben, -ba, -be
im|in the|-ban, -ben
ins|into the|-ba, -be
an|at, on|-nál, -on, -hoz
am|at the, on the|-nál, -on
ans|to the, at the|-hoz, -hez
auf|on, onto; open|-on, -ra; nyitva
aus|out of, from; off|-ból, -ből; ki
bei|at, near, with|-nál, -nél
beim|at the, while|-nál; közben
mit|with|-val, -vel
nach|after; to|után; -ba, -be
von|from, of, by|-tól, -ról, -nak a
vom|from the, of the|-tól, -ról
zu|to; too|-hoz, -hez; túl
zum,zur|to the|-hoz, -hez
für|for|-ért, számára
fürs|for the|-ért
gegen|against; around|ellen; körül, felé
ohne|without|nélkül
um|around; at; in order to|körül; -kor; hogy, azért hogy
durch|through, by|át, által
über|over, about|fölött, -ról, -ről
unter|under, among|alatt, között
vor|before, in front of; ago|előtt; ezelőtt
hinter|behind|mögött, mögé
neben|next to|mellett, mellé
zwischen|between|között, közé
wegen|because of|miatt
trotz|despite|ellenére
statt|instead of|helyett
ab|from; off|-tól; el
gegenüber|opposite; towards|szemben
bin|am|vagyok
bist|are|vagy
ist|is|van
sind|are|vannak, vagyunk
seid|are|vagytok
war|was|volt
warst|were|voltál
waren|were|voltak, voltunk
gewesen|been|volt
wäre|would be|lenne
wären|would be|lennének
haben|have; to have|van neki; birtokolni
habe|have|van nekem
hast|have|van neked
hat|has|van neki
habt|have|van nektek
hatte|had|volt neki
hatten|had|volt nekik
gehabt|had|volt neki
hätte|would have|lenne neki
hätten|would have|lenne nekik
werden|will; become; be (done)|fog; válik; (szenvedő)
werde|will; become|fogok; leszek
wirst|will; become|fogsz; leszel
wird|will; becomes; is (done)|fog; lesz; (szenvedő)
wurde|became; was (done)|lett; (szenvedő múlt)
wurden|became; were (done)|lettek; (szenvedő múlt)
worden|been (done)|(szenvedő múlt)
geworden|become|lett
würde|would|(feltételes) -na, -ne
würden|would|(feltételes) -nának
kann|can|tud, -hat, -het
kannst|can|tudsz
können|can; to be able to|tudnak, tudni
konnte|could, was able to|tudott
konnten|could, were able to|tudtak
könnte|could, might|tudna, -hatna
könnten|could, might|tudnának
muss|must, has to|kell
musst|must, have to|kell (neked)
müssen|must, have to|kell
musste|had to|kellett
mussten|had to|kellett (nekik)
müsste|should, would have to|kellene
will|wants to; claims to|akar; állítja
willst|want to|akarsz
wollen|want to|akarnak, akarni
wollte|wanted to|akart
wollten|wanted to|akartak
soll|should, is supposed to|kell, állítólag
sollen|should, are supposed to|kell, állítólag
sollte|should|kellene
sollten|should|kellene
darf|may, is allowed to|szabad
dürfen|may, to be allowed to|szabad
durfte|was allowed to|szabad volt
mag|likes|szeret, kedvel
möchte|would like to|szeretne
möchten|would like to|szeretnének
mögen|to like|szeretni, kedvelni
lassen|to let, to leave, have done|hagyni, csináltatni
lässt|lets, leaves|hagy, csináltat
ließ|let, left|hagyott
gehen|to go|menni
geht|goes|megy
ging|went|ment
gingen|went|mentek
gegangen|gone|ment
kommen|to come|jönni
kommt|comes|jön
kam|came|jött
kamen|came|jöttek
gekommen|come|jött
machen|to make, to do|csinálni
macht|makes, does|csinál
machte|made, did|csinált
machten|made, did|csináltak
gemacht|made, done|csinált
sagen|to say|mondani
sage|say|mondok
sagt|says|mond
sagte|said|mondta
sagten|said|mondták
gesagt|said|mondott
fragen|to ask|kérdezni
fragt|asks|kérdez
fragte|asked|kérdezte
gefragt|asked|kérdezett
antworten|to answer|válaszolni
antwortete|answered|válaszolta
sehen|to see|látni
sieht|sees; looks|lát; kinéz
sah|saw; looked|látott; nézett
sahen|saw|láttak
gesehen|seen|látott
wissen|to know|tudni
weiß|know, knows; white|tud; fehér
weißt|know|tudsz
wusste|knew|tudta
wussten|knew|tudták
gewusst|known|tudta
finden|to find|találni
findet|finds|talál
fand|found|talált
fanden|found|találtak
gefunden|found|talált
geben|to give|adni
gibt|gives; there is|ad; van
gab|gave; there was|adott; volt
gegeben|given|adott
nehmen|to take|venni, fogni
nimmt|takes|vesz, fog
nahm|took|vett, fogott
nahmen|took|vettek
genommen|taken|vett
stehen|to stand|állni
steht|stands; it says|áll; írva van
stand|stood; it said|állt; írva volt
standen|stood|álltak
gestanden|stood|állt
liegen|to lie|feküdni, lenni
liegt|lies, is|fekszik, van
lag|lay, was|feküdt, volt
sitzen|to sit|ülni
sitzt|sits|ül
saß|sat|ült
saßen|sat|ültek
bleiben|to stay|maradni
bleibt|stays|marad
blieb|stayed|maradt
geblieben|stayed|maradt
bringen|to bring|hozni, vinni
bringt|brings|hoz
brachte|brought|hozott
gebracht|brought|hozott
denken|to think|gondolni
denkt|thinks|gondol
dachte|thought|gondolta
gedacht|thought|gondolt
glauben|to believe|hinni
glaube|believe, think|hiszem
glaubt|believes|hiszi
arbeiten|to work|dolgozni
arbeitet|works|dolgozik
arbeitete|worked|dolgozott
gearbeitet|worked|dolgozott
heißen|to be called|hívni (név)
heißt|is called; means|hívják; azt jelenti
hieß|was called|hívták
hören|to hear|hallani
hörte|heard|hallotta
gehört|heard; belongs|hallott; tartozik
lesen|to read|olvasni
liest|reads|olvas
las|read|olvasta
gelesen|read|olvasott
schreiben|to write|írni
schreibt|writes|ír
schrieb|wrote|írt
geschrieben|written|írt
sprechen|to speak|beszélni
spricht|speaks|beszél
sprach|spoke|beszélt
gesprochen|spoken|beszélt
reden|to talk|beszélni
stellen|to put; to ask|tenni; feltenni
stellte|put; asked|tett; feltett
gestellt|put; asked|tett; feltett
legte|put, laid|tett, fektetett
setzte|sat, put|ült, tett
fahren|to go, to drive|menni, vezetni
fährt|goes, drives|megy, vezet
fuhr|went, drove|ment, vezetett
gefahren|gone, driven|ment, vezetett
halten|to hold; to stop|tartani; megállni
hält|holds; stops|tart; megáll
hielt|held; stopped|tartott; megállt
zeigen|to show|mutatni
zeigt|shows|mutat
zeigte|showed|mutatott
gezeigt|shown|mutatott
brauchen|to need|kell, szüksége van
braucht|needs|szüksége van
brauchte|needed|szüksége volt
kennen|to know|ismerni
kennt|knows|ismer
kannte|knew|ismert
helfen|to help|segíteni
hilft|helps|segít
half|helped|segített
geholfen|helped|segített
lachte|laughed|nevetett
lachten|laughed|nevettek
rief|called|hívott, kiáltott
begann|began|kezdett
begonnen|begun|kezdett
verstanden|understood|értett
verstand|understood|értett
verstehen|to understand|érteni
versteht|understands|ért
kein|no|semmilyen
ja|yes; (as you know)|igen; hiszen
nein|no|nem
doch|yes, but; after all|de igen; hiszen
bitte|please|kérem
danke|thank you|köszönöm
gut,gute,guten,gutes,guter,gutem|good, well|jó, jól
besser,bessere,besseren|better|jobb, jobban
beste,besten|best|legjobb
groß,große,großen,großes,großer|big, tall|nagy
größer|bigger|nagyobb
klein,kleine,kleinen,kleines,kleiner|small|kicsi
neu,neue,neuen,neues,neuer|new|új
alt,alte,alten,altes,alter|old|régi, öreg
jung,junge,jungen,junger|young|fiatal
lang,lange,langen,langes,langer|long|hosszú; sokáig
kurz,kurze,kurzen,kurzer,kurzes|short, briefly|rövid, röviden
schnell|fast, quickly|gyors, gyorsan
langsam|slow, slowly|lassú, lassan
schön,schöne,schönen,schöner,schönes|beautiful, nice|szép
schlecht,schlechte,schlechten|bad, badly|rossz, rosszul
leicht|easy, light|könnyű
schwer|difficult, heavy|nehéz
richtig,richtige,richtigen|right, really|helyes, igazán
falsch,falsche,falschen,falscher|wrong|rossz, téves
wichtig,wichtige,wichtigen|important|fontos
einfach|simple; simply|egyszerű; egyszerűen
ganz,ganze,ganzen,ganzes,ganzer|whole; quite|egész; egészen
halb,halbe,halben|half|fél
hoch|high|magas
kalt,kalte,kalten|cold|hideg
warm|warm|meleg
leise|quiet, quietly|halk, halkan
laut|loud, loudly|hangos, hangosan
leer,leere,leeren|empty|üres
voll,volle,vollen|full|tele, teli
schwarz,schwarze,schwarzen|black|fekete
rot,rote,roten,roter|red|piros
blau,blaue,blauen|blue|kék
grün,grüne,grünen|green|zöld
weiße,weißen,weißer,weißes|white|fehér
sehr|very|nagyon
so|so, like this|így, úgy, olyan
zusammen|together|együtt
allein|alone|egyedül
fast|almost|majdnem
genau|exactly|pontosan
wirklich|really|tényleg, igazán
natürlich|of course|természetesen
vielleicht|perhaps|talán
leider|unfortunately|sajnos
plötzlich|suddenly|hirtelen
endlich|finally|végre
schließlich|finally, after all|végül, végtére is
sofort|at once|azonnal
eigentlich|actually|tulajdonképpen
ungefähr|about, roughly|körülbelül
genug|enough|elég
zurück|back|vissza
weiter|on, further|tovább
weg|away, gone|el, eltűnt
Weg|way, path|út
los|off, go|el, gyerünk
hin|there, to|oda
her|here; ago|ide; óta
draußen|outside|kint
drinnen|inside|bent
oben|upstairs, up|fent
unten|downstairs, down|lent
links|on the left|balra
rechts|on the right|jobbra
mal|once; just|egyszer; csak
einmal|once|egyszer
zweimal|twice|kétszer
eins|one|egy
zwei|two|kettő, két
drei|three|három
vier|four|négy
fünf|five|öt
sechs|six|hat
sieben|seven|hét
acht|eight|nyolc
neun|nine|kilenc
zehn|ten|tíz
elf|eleven|tizenegy
zwölf|twelve|tizenkettő
zwanzig|twenty|húsz
dreißig|thirty|harminc
hundert|a hundred|száz
tausend|a thousand|ezer
erste,ersten,erster,erstes|first|első
zweite,zweiten,zweiter,zweites|second|második
dritte,dritten|third|harmadik
letzte,letzten,letzter,letztes|last|utolsó, múlt
nächste,nächsten,nächster,nächstes|next|következő
Mann|man|férfi
Männer|men|férfiak
Frau|woman; Mrs|nő; asszony
Frauen|women|nők
Herr,Herrn|Mr; gentleman|úr
Kind|child|gyerek
Kinder,Kindern|children|gyerekek
Leute,Leuten|people|emberek
Mensch|person, human|ember
Menschen|people|emberek
Freund|friend|barát
Freunde,Freunden|friends|barátok
Freundin|friend (female)|barátnő
Mutter|mother|anya
Vater|father|apa
Name,Namen|name|név
Haus|house|ház
Hause|home|otthon
Zimmer|room|szoba
Tür|door|ajtó
Fenster|window|ablak
Tisch|table|asztal
Stuhl|chair|szék
Straße|street|utca
Stadt|city, town|város
Welt|world|világ
Land|country|ország
Arbeit|work|munka
Geld|money|pénz
Hand|hand|kéz
Hände,Händen|hands|kezek
Kopf|head|fej
Augen|eyes|szemek
Wort|word|szó
Worte,Wörter,Worten|words|szavak
Satz|sentence|mondat
Sätze|sentences|mondatok
Frage|question|kérdés
Fragen|questions|kérdések
Antwort|answer|válasz
Problem|problem|probléma
Idee|idea|ötlet
Ende|end|vége
Anfang|beginning|kezdet
Wasser|water|víz
Kaffee|coffee|kávé
Tee|tea|tea
Regen|rain|eső
Seite|page, side|oldal
Buch|book|könyv
Brief|letter|levél
Papier|paper|papír
Bild|picture|kép
Stimme|voice|hang
Sache|thing, matter|dolog
Sachen|things|dolgok
Teil|part|rész
Platz|place, room, seat|hely
Kollegin|colleague (female)|kolléganő
Kollege,Kollegen|colleague|kolléga
Chefin|boss (female)|főnöknő
Chef|boss|főnök
Firma|company|cég
Büro|office|iroda
E-Mail|email|e-mail
Telefon|telephone|telefon
Handy|mobile phone|mobiltelefon
`.trim().split('\n').flatMap(line => { const [forms, en, hu] = line.split('|'); return forms.split(',').map(f => [f, [en, hu]]); }));
