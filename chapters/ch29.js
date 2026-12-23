/* ==========================================================================
   Chapter 29, level B1: Je später der Abend (The later the evening)
   Grammar: comparing with als, wie, am besten; je … desto; entweder … oder,
   weder … noch, sowohl … als auch; werden for the future and for guesses. Verbs with
   a fixed preposition: sich verlassen auf, vergleichen mit, rechnen mit …
   Listening: a radio advert for a quiz, a voicemail about a prize, two friends in
   front of a map, a sports report on a chicken race; dictation.
   Content only; the page is ch29.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch29',n:29,level:'B1',
title:'Je später der Abend',
titles:{en:'The later the evening',hu:'Minél később, annál szebb'},
blurb:{en:'Quiz night without phones. The Onions have come last for two years. Tonight they have a plan: Nora’s grandmother.',hu:'Kvízest telefon nélkül. A Hagymák két éve mindig utolsók. Ma este van egy tervük: Nora nagymamája.'},
names:['Nora','Lauch','Brandt','Jonas','Walter','Hanna','Huber','Klug'],

/* ---------- Story ---------- */
pages:
[
["Jeden ersten Freitag im Monat war im Gasthaus „Zur letzten Haltestelle“ Quizabend. Und jeden ersten Freitag im Monat wurde das Team „Die Zwiebeln“ Letzter, seit genau zwei Jahren.",
"Die Zwiebeln, das waren Herr Lauch, Frau Brandt, Jonas und seit dem Sommer auch Nora. Man konnte sie nicht mit den anderen Teams vergleichen. Sie wussten sowohl zu wenig als auch das Falsche. Herr Lauch verwechselte Österreich mit Australien, und Jonas fand jede Frage interessanter als die Antwort.",
"Am Tisch daneben saßen „Die Alleswisser“, vier Lehrer vom Gymnasium. „Ihr werdet wohl wieder Letzte“, sagte ihr Chef, Herr Doktor Klug.",
"„Heute nicht“, sagte Herr Lauch. „Entweder gewinnen wir heute, oder wir kommen nie wieder. Wollen wir wetten?“",
"Nora wurde blass. „Hast du wenigstens einen Plan?“, flüsterte sie.",
"„Natürlich“, sagte Herr Lauch. „Deine Oma.“",
"Oma war seit gestern bei Nora zu Besuch. Sie hatte sich für acht Uhr mit ihnen verabredet, aber jetzt war es schon halb neun. Der Wirt ging mit einem großen Topf von Tisch zu Tisch. „Alle Handys hinein! Hier wird mit dem Kopf gespielt.“",
"Die erste Runde war so schlecht wie immer. Die zweite war noch schlechter als die erste. Je länger das Quiz dauerte, desto tiefer rutschte Jonas unter den Tisch. Die Alleswisser hatten zwanzig Punkte, die Zwiebeln drei.",
"Da ging die Tür auf. Oma kam herein, mit einem Blumenstrauß für den Wirt und einem Helm unter dem Arm. „Je später der Abend, desto schöner die Gäste!“, rief sie. „Entschuldigt, ich habe den Weg am Fluss genommen. Der ist zwar länger als die Straße, aber viel glatter.“",
"Nora fragte lieber nicht weiter."],
["Mit Oma wurde es besser. Sie wusste, wie viele Knochen ein Huhn hat, wer 1974 Weltmeister wurde und was man gegen Rotwein auf dem Teppich tut. Man konnte sich auf sie verlassen. Bei Königen waren die Lehrer stärker, aber bei allem, was man im Leben braucht, war Oma am besten. Je mehr Punkte die Zwiebeln bekamen, desto leiser wurde es am Tisch daneben. Um elf stand es dreißig zu dreißig. Damit hatte niemand gerechnet.",
"„Die letzte Frage!“, rief der Wirt. „Nennen Sie eine Telefonnummer, die nicht Ihre eigene ist. Wir rufen sofort an. Wenn der Richtige antwortet, haben Sie gewonnen.“",
"Es wurde sehr still. Alle sahen zu dem Topf mit den Handys. Herr Doktor Klug wusste weder die Nummer seiner Frau noch die Nummer seiner Schule. Schließlich nannte er eine Zahl und hoffte auf sein Glück. Es meldete sich eine Pizzeria in Bremen.",
"Oma schrieb langsam ein paar Zahlen auf einen Zettel. „Das ist die Nummer von Walter“, sagte sie. „Aus dem Jahr 1974.“",
"„Oma!“, rief Nora. „Er wird heute eine andere Nummer haben! Oder er wohnt längst in Amerika.“",
"„Walter neigt nicht zu Veränderungen“, sagte Oma. „Darin unterscheidet er sich von mir.“",
"Das Telefon klingelte. Einmal, fünfmal, neunmal. Herr Doktor Klug lächelte schon.",
"„Huber“, sagte eine alte Stimme.",
"„Walter, hier ist Hanna.“",
"Man hörte nur, wie dreißig Gäste atmeten. „Hanna“, sagte die Stimme endlich. „Fährst du immer noch so schnell?“",
"„Schneller als früher“, sagte Oma. „Aber jetzt kann ich bremsen.“",
"Das ganze Gasthaus klatschte, sogar die Lehrer. Herr Lauch weinte, sowohl vor Freude als auch wegen der Zwiebelsuppe, die jetzt für alle kam.",
"„Wirst du dich mit ihm treffen?“, fragte Nora auf dem Weg nach Hause.",
"„Am Sonntag. Entweder hat er sich verändert, dann wird es interessant. Oder er kann noch so schön staunen wie damals, dann wird es wunderbar.“",
"Erst zu Hause merkten sie, dass sie den ersten Preis im Gasthaus vergessen hatten. Niemand aus dem Team wollte ihn holen. Es war ein neues Handy."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Gasthaus":["inn, pub","fogadó"],"Haltestelle":["(bus) stop","megálló"],"Quizabend":["quiz night","kvízest"],"Team":["team","csapat"],"Zwiebeln":["onions","hagymák"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"Jonas":["Jonas","Jonas"],"Sommer":["summer","nyár"],"Nora":["Nora","Nora"],
"Teams":["teams","csapatok"],"vergleichen":["(vergleichen mit) compare with","(vergleichen mit) hasonlítsa össze"],"verwechselte":["(verwechseln mit) mixed up with","(verwechseln mit) összekeverte valamivel"],"Österreich":["Austria","Ausztria"],"Australien":["Australia","Ausztrália"],"interessanter":["more interesting","érdekesebb"],"daneben":["next to it","mellette"],"Alleswisser":["know-alls","mindentudók"],"Lehrer":["teachers","tanárok"],"Gymnasium":["grammar school","gimnázium"],
"werdet":["will be","lesztek"],"wohl":["probably","valószínűleg"],"Doktor":["doctor","doktor"],"Klug":["Klug (surname; also: clever)","Klug (vezetéknév; okos)"],"gewinnen":["win","nyerni"],"wetten":["bet","fogadni"],"blass":["pale","sápadt"],"wenigstens":["at least","legalább"],"Plan":["plan","terv"],"flüsterte":["whispered","suttogta"],
"Oma":["Grandma","nagymama"],"Besuch":["(zu Besuch) visiting","(zu Besuch) látogatóban"],"verabredet":["(sich verabreden mit) arranged to meet","(sich verabreden mit) találkozót beszélt meg"],"Wirt":["landlord (of a pub)","kocsmáros"],"Topf":["pot","fazék"],"Handys":["mobile phones","telefonok"],"hinein":["in, into it","bele"],"gespielt":["played","játszotta"],"Runde":["round","forduló"],"schlechter":["worse","rosszabb"],
"Je":["(je … desto) the …","(je … desto) minél"],"länger":["longer","tovább"],"Quiz":["quiz","kvíz"],"dauerte":["lasted","tartott"],"desto":["(je … desto) the …","(je … desto) annál"],"tiefer":["deeper","mélyebbre"],"rutschte":["slid","csúszott"],"Punkte":["points","pontok"],"herein":["(hereinkommen) in","(hereinkommen) be"],"Blumenstrauß":["bunch of flowers","virágcsokor"],
"Helm":["helmet","sisak"],"Arm":["arm","kar"],"später":["later","később"],"Gäste":["guests","vendégek"],"Entschuldigt":["sorry","bocsánat"],"Fluss":["river","folyó"],"glatter":["smoother","simább"],"lieber":["rather","inkább"],"Knochen":["bones","csontok"],"Huhn":["chicken","tyúk"],
"1974":["1974","1974"],"Weltmeister":["world champion","világbajnok"],"Rotwein":["red wine","vörösbor"],"Teppich":["carpet","szőnyeg"],"tut":["does","tesz"],"verlassen":["(sich verlassen auf) rely on","(sich verlassen auf) számítani valakire"],"Königen":["kings","királyok"],"stärker":["stronger","erősebb"],"Leben":["life","élet"],"bekamen":["got","kaptak"],
"leiser":["quieter","halkabb"],"gerechnet":["(rechnen mit) expected","(rechnen mit) számított valamire"],"Nennen":["name","nevezzen meg"],"Telefonnummer":["phone number","telefonszám"],"rufen":["(anrufen) call","(anrufen) felhívjuk"],"antwortet":["answers","válaszol"],"gewonnen":["won","nyert"],"still":["silent","csend"],"Nummer":["number","szám"],"Schule":["school","iskola"],
"nannte":["named","megnevezett"],"Zahl":["number","szám"],"hoffte":["(hoffen auf) hoped for","(hoffen auf) remélt valamit"],"Glück":["luck","szerencse"],"meldete":["(sich melden) answered (the phone)","(sich melden) jelentkezett"],"Pizzeria":["pizzeria","pizzéria"],"Bremen":["Bremen (city)","Bréma (város)"],"paar":["(ein paar) a few","(ein paar) néhány"],"Zahlen":["figures, numbers","számok"],"Zettel":["note, slip of paper","cédula"],
"Walter":["Walter","Walter"],"wohnt":["lives","lakik"],"längst":["long since","rég"],"Amerika":["America","Amerika"],"neigt":["(neigen zu) tends towards","(neigen zu) hajlik valamire"],"Veränderungen":["changes","változások"],"Darin":["in it","benne"],"unterscheidet":["(sich unterscheiden von) differs from","(sich unterscheiden von) különbözik valakitől"],"klingelte":["rang","csörgött"],"fünfmal":["five times","ötször"],
"neunmal":["nine times","kilencszer"],"lächelte":["smiled","mosolygott"],"Huber":["Huber (surname)","Huber (vezetéknév)"],"Hanna":["Hanna","Hanna"],"atmeten":["breathed","lélegeztek"],"Fährst":["(Fährst du) do you … ride","(Fährst du) mész"],"schneller":["faster","gyorsabb"],"früher":["in the old days","régen"],"bremsen":["brake","fékezni"],"klatschte":["clapped","tapsolt"],
"sogar":["even","sőt, még … is"],"weinte":["wept","sírt"],"Freude":["joy","öröm"],"Zwiebelsuppe":["onion soup","hagymaleves"],"treffen":["(sich treffen mit) meet","(sich treffen mit) találkozni valakivel"],"verändert":["(sich verändern) changed","(sich verändern) megváltozott"],"interessant":["interesting","érdekes"],"staunen":["to be amazed","csodálkozni"],"damals":["back then","akkoriban"],"wunderbar":["wonderful","csodálatos"],
"merkten":["noticed","észrevették"],"Preis":["prize","díj"],"vergessen":["forgotten","elfelejtett"],"holen":["fetch, get","elhozni"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Quiz night',hu:'Kvízest'},words:[
{de:'das Quiz',en:'the quiz',hu:'kvíz'},
{de:'das Gasthaus',en:'the inn, pub',hu:'fogadó'},
{de:'der Wirt',en:'the landlord (of a pub)',hu:'kocsmáros'},
{de:'die Runde',en:'the round',hu:'forduló'},
{de:'das Team',en:'the team',hu:'csapat',forms:['Teams']},
{de:'der Preis',en:'the prize; price',hu:'díj; ár'},
{de:'die Zahl',en:'the number, figure',hu:'szám (érték)',forms:['Zahlen'],note:{en:'die Zahl is the figure 7; die Nummer belongs to something: a phone, a room.',hu:'die Zahl a 7-es szám; die Nummer valaminek a száma: telefoné, szobáé.'}},
{de:'die Telefonnummer',en:'the phone number',hu:'telefonszám'}]},
{name:{en:'People, animals and things',hu:'Emberek, állatok és dolgok'},words:[
{de:'der Lehrer',en:'the teacher',hu:'tanár'},
{de:'das Gymnasium',en:'the grammar school',hu:'gimnázium',note:{en:'A school, not a place for sport.',hu:'Iskola, nem tornaterem.'}},
{de:'der König',en:'the king',hu:'király',forms:['Königen']},
{de:'das Huhn',en:'the chicken',hu:'tyúk'},
{de:'der Knochen',en:'the bone',hu:'csont'},
{de:'der Fluss',en:'the river',hu:'folyó'},
{de:'die Haltestelle',en:'the (bus) stop',hu:'megálló'},
{de:'die Freude',en:'the joy',hu:'öröm'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich verlassen auf',en:'to rely on',hu:'számítani valakire',c:'Akk',forms:['verlassen','verlasse','verlässt']},
{de:'vergleichen mit',en:'to compare with',hu:'összehasonlítani valamivel',c:'Dat',forms:['vergleichen','verglichen']},
{de:'sich unterscheiden von',en:'to differ from',hu:'különbözni valamitől',c:'Dat',forms:['unterscheidet','unterscheide']},
{de:'verwechseln mit',en:'to mix up with',hu:'összekeverni valamivel',c:'Dat',forms:['verwechselte','verwechselt']},
{de:'hoffen auf',en:'to hope for',hu:'remélni valamit',c:'Akk',forms:['hoffte','hoffe']},
{de:'sich verabreden mit',en:'to arrange to meet',hu:'találkozót megbeszélni valakivel',c:'Dat',forms:['verabredet']},
{de:'rechnen mit',en:'to expect, reckon with',hu:'számítani valamire',c:'Dat',forms:['gerechnet','rechne']},
{de:'neigen zu',en:'to tend towards',hu:'hajlamos lenni valamire',c:'Dat',forms:['neigt','neige']}]},
{name:{en:'What people do',hu:'Mit csinálnak az emberek'},words:[
{de:'gewinnen',en:'to win',hu:'nyerni',forms:['gewonnen','gewinnt','gewann']},
{de:'wetten',en:'to bet',hu:'fogadni (valamire)',forms:['gewettet']},
{de:'nennen',en:'to name',hu:'megnevezni',forms:['nannte','genannt']},
{de:'lächeln',en:'to smile',hu:'mosolyogni',forms:['lächelte','gelächelt','lächelt']},
{de:'atmen',en:'to breathe',hu:'lélegezni',forms:['atmeten','atmet']},
{de:'dauern',en:'to take, last',hu:'tartani (időben)',forms:['dauerte','dauert','gedauert']},
{de:'sich melden',en:'to answer, get in touch',hu:'jelentkezni',forms:['meldete','gemeldet','melde']},
{de:'sich verändern',en:'to change',hu:'megváltozni',forms:['verändert']}]},
{name:{en:'Comparing and connecting',hu:'Összehasonlítás és összekötés'},words:[
{de:'je … desto',en:'the … the …',hu:'minél … annál'},
{de:'entweder … oder',en:'either … or',hu:'vagy … vagy'},
{de:'weder … noch',en:'neither … nor',hu:'sem … sem'},
{de:'wohl',en:'probably',hu:'valószínűleg'},
{de:'wenigstens',en:'at least',hu:'legalább'},
{de:'immer noch',en:'still',hu:'még mindig'},
{de:'tief',en:'deep',hu:'mély',forms:['tiefer','tiefe']},
{de:'interessant',en:'interesting',hu:'érdekes',forms:['interessanter','interessante']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Comparing: als, wie, am besten',hu:'Összehasonlítás: als, wie, am besten'},
targets:['jede Frage interessanter als die Antwort','so schlecht wie immer','noch schlechter als die erste','länger als die Straße','aber viel glatter','war Oma am besten','Schneller als früher'],
text:{en:'Different: -er + als (schneller als du). Equal: so … wie (so schnell wie du). The most: am …-sten (am schnellsten), or der, die, das …-ste before a noun. Never “mehr schnell”. Short words often get dots: alt, älter; groß, größer. Four to learn by heart: gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten; hoch, höher, am höchsten.',hu:'Különböző: -er + als (schneller als du: gyorsabb nálad). Egyforma: so … wie (so schnell wie du: olyan gyors, mint te). A leg-: am …-sten (am schnellsten), főnév előtt der, die, das …-ste. Sosem „mehr schnell”. A rövid szavak gyakran umlautot kapnak: alt, älter; groß, größer. Négyet kívülről: gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten; hoch, höher, am höchsten.'},
table:[['','+','++'],['schnell','schnell*er*','am schnell*sten*'],['alt','*ä*lt*er*','am *ä*lt*esten*'],['gut','*besser*','am *besten*'],['gern','*lieber*','am *liebsten*'],['so alt *wie* ich','älter *als* ich','der *älteste* von allen']],
examples:[{de:'Heute ist es wärmer als gestern.',en:'It’s warmer today than yesterday.',hu:'Ma melegebb van, mint tegnap.'},{de:'Mein Koffer ist so schwer wie ein Pferd.',en:'My suitcase is as heavy as a horse.',hu:'A bőröndöm olyan nehéz, mint egy ló.'},{de:'Von allen Fächern mochte ich Musik am liebsten.',en:'Of all subjects I liked music best.',hu:'Az összes tantárgy közül a zenét szerettem a legjobban.'}],
drill:[{en:'The train is faster than the bus.',hu:'A vonat gyorsabb, mint a busz.',de:'Der Zug ist schneller ___ der Bus.',a:'als'},
{en:'I’m just as tired as you are.',hu:'Ugyanolyan fáradt vagyok, mint te.',de:'Ich bin genauso müde ___ du.',a:'wie'},
{en:'It’s hottest in August.',hu:'Augusztusban van a legmelegebb.',de:'Im August ist es am ___ (heiß).',a:'heißesten',ok:['heissesten']},
{en:'My father cooks better than I do.',hu:'Apám jobban főz, mint én.',de:'Mein Vater kocht ___ (gut) als ich.',a:'besser'},
{en:'Which mountain is higher, the left one or the right one?',hu:'Melyik hegy magasabb, a bal vagy a jobb oldali?',de:'Welcher Berg ist ___ (hoch), der linke oder der rechte?',a:'höher'}]},
{title:{en:'je … desto',hu:'je … desto'},
targets:['Je länger das Quiz dauerte, desto tiefer rutschte Jonas','Je später der Abend, desto schöner die Gäste','Je mehr Punkte die Zwiebeln bekamen, desto leiser wurde es'],
text:{en:'“The more …, the better …”. After je comes an -er word and the verb goes to the end, like after weil. After desto comes the second -er word, then at once the verb, then the subject: Je länger ich warte, desto müder werde ich. In short sayings both verbs can go: Je mehr, desto besser.',hu:'„Minél több …, annál jobb …”. A je után középfokú szó áll, és az ige a végére kerül, mint a weil után. A desto után jön a második középfokú szó, rögtön utána az ige, aztán az alany: Je länger ich warte, desto müder werde ich. Rövid mondásokban mindkét ige elmaradhat: Je mehr, desto besser.'},
table:[['je + -er','… verb,','desto + -er','verb + …'],['*Je* älter','ich *werde*,','*desto* weniger','*schlafe* ich.'],['*Je* mehr','du *übst*,','*desto* leichter','*wird* es.'],['*Je* später','wir *gehen*,','*desto* voller','*ist* der Bus.']],
examples:[{de:'Je weniger er redet, desto klüger wirkt er.',en:'The less he talks, the cleverer he seems.',hu:'Minél kevesebbet beszél, annál okosabbnak tűnik. (férfi)'},{de:'Je länger man wartet, desto größer wird der Hunger.',en:'The longer you wait, the hungrier you get.',hu:'Minél tovább vár az ember, annál éhesebb.'},{de:'Je früher, desto besser!',en:'The sooner, the better!',hu:'Minél előbb, annál jobb!'}],
drill:[{en:'The older the cheese is, the stronger it smells.',hu:'Minél öregebb a sajt, annál erősebb a szaga.',de:'___ älter der Käse ist, desto stärker riecht er.',a:'Je'},
{en:'The more I learn, the more I forget.',hu:'Minél többet tanulok, annál többet felejtek.',de:'Je mehr ich lerne, ___ mehr vergesse ich.',a:'desto',ok:['umso']},
{en:'The closer we get, the louder the music becomes.',hu:'Minél közelebb érünk, annál hangosabb a zene.',de:'Je näher wir kommen, desto lauter ___ (werden) die Musik.',a:'wird'},
{en:'The colder it is, the more tea I drink.',hu:'Minél hidegebb van, annál több teát iszom.',de:'Je ___ (kalt) es ist, desto mehr Tee trinke ich.',a:'kälter'},
{en:'The longer I know you, the more I like you.',hu:'Minél régebben ismerlek, annál jobban kedvellek.',de:'Je länger ich dich ___ (kennen), desto lieber mag ich dich.',a:'kenne'}]},
{title:{en:'entweder … oder, weder … noch, sowohl … als auch',hu:'entweder … oder, weder … noch, sowohl … als auch'},
targets:['sowohl zu wenig als auch das Falsche','Entweder gewinnen wir heute, oder wir kommen nie wieder','weder die Nummer seiner Frau noch die Nummer seiner Schule','sowohl vor Freude als auch wegen der Zwiebelsuppe','Entweder hat er sich verändert'],
text:{en:'Three pairs. One of two: entweder … oder. None of the two: weder … noch, and no other nicht. Both: sowohl … als auch, a more careful und. Between two sentences: Entweder comes first with the verb right after it (Entweder gewinnen wir, oder …), and weder … noch puts the verb after noch too: Er hat weder angerufen, noch hat er geschrieben.',hu:'Három pár. A kettőből az egyik: entweder … oder (vagy … vagy). Egyik sem: weder … noch (sem … sem), további nicht nélkül! Mindkettő: sowohl … als auch (… is, … is). Két mondat között: az Entweder után rögtön az ige jön (Entweder gewinnen wir, oder …), és a noch után is az ige áll: Er hat weder angerufen, noch hat er geschrieben.'},
table:[['how many?','',''],['1 of 2','*entweder* Tee *oder* Kaffee',{en:'either … or',hu:'vagy … vagy'}],['0 of 2','*weder* Tee *noch* Kaffee',{en:'neither … nor',hu:'sem … sem'}],['2 of 2','*sowohl* Tee *als auch* Kaffee',{en:'both … and',hu:'… is, … is'}]],
examples:[{de:'Ich esse weder Fleisch noch Fisch.',en:'I eat neither meat nor fish.',hu:'Sem húst, sem halat nem eszem.'},{de:'Entweder du hörst auf, oder ich gehe.',en:'Either you stop or I’m leaving.',hu:'Vagy abbahagyod, vagy elmegyek.'},{de:'Sie spricht sowohl Deutsch als auch Polnisch.',en:'She speaks both German and Polish.',hu:'Németül is, lengyelül is beszél. (nő)'}],
drill:[{en:'We’re going either to the sea or to the mountains.',hu:'Vagy a tengerhez megyünk, vagy a hegyekbe.',de:'Wir fahren entweder ans Meer ___ in die Berge.',a:'oder'},
{en:'He has neither the time nor the inclination.',hu:'Se ideje, se kedve. (férfi)',de:'Er hat ___ Zeit noch Lust.',a:'weder'},
{en:'The room is both bright and quiet.',hu:'A szoba világos is, csendes is.',de:'Das Zimmer ist sowohl hell ___ auch ruhig.',a:'als'},
{en:'I know neither his name nor his address.',hu:'Sem a nevét, sem a címét nem tudom. (férfi)',de:'Ich weiß weder seinen Namen ___ seine Adresse.',a:'noch'},
{en:'It’s either raining or snowing.',hu:'Vagy esik, vagy havazik.',de:'___ regnet es, oder es schneit.',a:'Entweder'}]},
{title:{en:'werden for the future and for guesses',hu:'werden jövő időre és feltételezésre'},
targets:['Ihr werdet wohl wieder Letzte','Er wird heute eine andere Nummer haben','Wirst du dich mit ihm treffen','dann wird es interessant','dann wird es wunderbar'],
text:{en:'werden + basic form at the end has two uses. A promise, plan or prediction: Ich werde dich nie vergessen. A guess about now, often with wohl: Er wird wohl im Stau stehen (he’s probably stuck in traffic). For normal plans Germans just use the present: Morgen fahre ich nach Köln. And werden alone means “become, get”: Es wird spät.',hu:'A werden + főnévi igenév a végén kétféleképpen használható. Ígéret, terv, jóslat: Ich werde dich nie vergessen. Feltételezés a jelenről, gyakran wohl-lal: Er wird wohl im Stau stehen (biztosan dugóban áll). Hétköznapi tervekhez elég a jelen idő: Morgen fahre ich nach Köln. A werden egyedül annyi, mint „lesz valamilyenné”: Es wird spät.'},
table:[['','werden','…','end'],['ich','*werde*','dich nie','*vergessen*'],['du','*wirst*','das schon','*schaffen*'],['er, sie, es','*wird*','wohl krank','*sein*'],['wir, sie','*werden*','es bald','*sehen*'],['ihr','*werdet*','euch','*wundern*']],
examples:[{de:'Eines Tages werde ich ein Buch schreiben.',en:'One day I’ll write a book.',hu:'Egy nap könyvet fogok írni.'},{de:'Wo ist Tim? – Er wird wohl noch schlafen.',en:'Where’s Tim? – He’s probably still asleep.',hu:'Hol van Tim? – Valószínűleg még alszik.'},{de:'Keine Sorge, das wird schon klappen.',en:'Don’t worry, it’ll work out.',hu:'Ne aggódj, sikerülni fog.'}],
drill:[{en:'I’ll explain everything to you.',hu:'Mindent meg fogok magyarázni neked.',de:'Ich ___ dir alles erklären.',a:'werde'},
{en:'You’ll never believe this!',hu:'Ezt sosem fogod elhinni!',de:'Du ___ das nie glauben!',a:'wirst'},
{en:'She isn’t answering the phone. She’s probably at the cinema.',hu:'Nem veszi fel. Valószínűleg moziban van. (nő)',de:'Sie geht nicht ans Telefon. Sie ___ wohl im Kino sein.',a:'wird'},
{en:'Tomorrow we’re going to laze about all day.',hu:'Holnap egész nap lustálkodni fogunk.',de:'Morgen werden wir den ganzen Tag ___ (faulenzen).',a:'faulenzen'},
{en:'It gets dark earlier in October.',hu:'Októberben korábban sötétedik.',de:'Im Oktober ___ es früher dunkel.',a:'wird'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the quiz table',hu:'A kvízasztalnál'},lines:[
{who:'Wirt',de:'Frage sieben: Welcher Fluss ist länger, der Rhein oder die Donau?',en:'Question seven: which river is longer, the Rhine or the Danube?',hu:'Hetedik kérdés: melyik folyó hosszabb, a Rajna vagy a Duna?'},
{who:'Elif',de:'Die Donau! Darauf würde ich mein Fahrrad wetten.',en:'The Danube! I’d bet my bike on it.',hu:'A Duna! A biciklimet teszem rá.'},
{who:'Paul',de:'Das hast du letztes Mal auch gesagt. Seitdem gehst du zu Fuß.',en:'That’s what you said last time. You’ve been going on foot since then.',hu:'Múltkor is ezt mondtad. Azóta gyalog jársz.'},
{who:'Elif',de:'Diesmal bin ich sicherer als sonst. Verlass dich auf mich!',en:'This time I’m surer than usual. Rely on me!',hu:'Most biztosabb vagyok, mint máskor. Számíthatsz rám!'},
{who:'Paul',de:'Je sicherer du bist, desto nervöser werde ich.',en:'The surer you are, the more nervous I get.',hu:'Minél biztosabb vagy, annál idegesebb leszek.'},
{who:'Wirt',de:'Die Donau ist richtig. Ein Punkt!',en:'The Danube is right. One point!',hu:'A Duna helyes. Egy pont!'},
{who:'Elif',de:'Siehst du? Entweder glaubst du mir jetzt, oder du zahlst die nächste Limonade.',en:'See? Either you believe me now or you’re paying for the next lemonade.',hu:'Látod? Vagy hiszel nekem, vagy te fizeted a következő limonádét.'}]},
{title:{en:'Twenty years later',hu:'Húsz év múlva'},lines:[
{who:'Ruth',de:'Bist du es, Bernd? Du hast dich überhaupt nicht verändert!',en:'Is that you, Bernd? You haven’t changed at all!',hu:'Te vagy az, Bernd? Egyáltalán nem változtál meg!'},
{who:'Bernd',de:'Danke. Du auch nicht. Und wer bist du?',en:'Thanks. Neither have you. And who are you?',hu:'Köszönöm. Te sem. És te ki vagy?'},
{who:'Ruth',de:'Ruth! Wir waren zusammen auf dem Gymnasium.',en:'Ruth! We were at school together.',hu:'Ruth! Együtt jártunk gimnáziumba.'},
{who:'Bernd',de:'Du hast mich wohl mit meinem Bruder verwechselt. Ich war weder auf dem Gymnasium noch in dieser Stadt.',en:'You’ve probably mixed me up with my brother. I was neither at that school nor in this town.',hu:'Biztosan összekeversz a bátyámmal. Én se gimnáziumba nem jártam, se ebben a városban.'},
{who:'Ruth',de:'Oh. Und wie geht es deinem Bruder?',en:'Oh. And how is your brother?',hu:'Ó. És hogy van a bátyád?'},
{who:'Bernd',de:'Gut. Er hofft seit zwanzig Jahren darauf, dass sich eine Ruth meldet.',en:'Fine. He’s been hoping for twenty years that a Ruth will get in touch.',hu:'Jól. Húsz éve reméli, hogy jelentkezik egy bizonyos Ruth.'}]}
],
sort:[
{title:{en:'Future or guess?',hu:'Jövő vagy feltételezés?'},buckets:[{en:'future, promise',hu:'jövő, ígéret'},{en:'guess about now',hu:'feltételezés a jelenről'}],items:[['Ich werde dir jeden Tag schreiben.',0],['Er wird wohl noch schlafen.',1],['Wir werden nächstes Jahr heiraten.',0],['Das wird wohl der Postbote sein.',1],['Eines Tages wirst du mich verstehen.',0],['Sie wird jetzt im Zug sitzen.',1],['Ich werde nie wieder wetten!',0],['Der Schlüssel wird wohl in der Jacke sein.',1]]},
{title:{en:'Both, one of the two, or none?',hu:'Mindkettő, az egyik vagy egyik sem?'},buckets:[{en:'both',hu:'mindkettő'},{en:'one of the two',hu:'az egyik'},{en:'none',hu:'egyik sem'}],items:[['sowohl Hunde als auch Katzen',0],['entweder heute oder morgen',1],['weder reich noch schön',2],['Brot und Käse',0],['mit Zucker oder ohne',1],['kein Salz und kein Pfeffer',2],['weder gestern noch heute',2],['entweder du oder ich',1],['sowohl laut als auch falsch',0]]}
],
spot:[
{de:'Mein Bruder ist größer wie ich.',bad:'wie',fix:'Mein Bruder ist größer als ich.',en:'My brother is taller than I am.',hu:'A bátyám magasabb nálam.',why:{en:'after -er: als',hu:'középfok után: als'}},
{de:'Dieser Film war mehr interessant als das Buch.',bad:'mehr',fix:'Dieser Film war interessanter als das Buch.',en:'This film was more interesting than the book.',hu:'Ez a film érdekesebb volt, mint a könyv.',why:{en:'one word with -er: interessanter',hu:'egy szó -er végződéssel: interessanter'}},
{de:'Du bist so stark als ein Bär.',bad:'als',fix:'Du bist so stark wie ein Bär.',en:'You’re as strong as a bear.',hu:'Olyan erős vagy, mint egy medve.',why:{en:'so … wie for what is equal',hu:'egyformánál so … wie'}},
{de:'Je kürzer die Nacht, als länger der Tag.',bad:'als',fix:'Je kürzer die Nacht, desto länger der Tag.',en:'The shorter the night, the longer the day.',hu:'Minél rövidebb az éjszaka, annál hosszabb a nappal.',why:{en:'the pair is je … desto',hu:'a pár: je … desto'}},
{de:'Er hat weder nicht angerufen noch geschrieben.',bad:'nicht',fix:'Er hat weder angerufen noch geschrieben.',en:'He has neither called nor written.',hu:'Se nem telefonált, se nem írt. (férfi)',why:{en:'weder already means not',hu:'a weder már tagad'}},
{de:'Sie ist sowohl klug und lustig.',bad:'und',fix:'Sie ist sowohl klug als auch lustig.',en:'She’s both clever and funny.',hu:'Okos is, vicces is. (nő)',why:{en:'the pair is sowohl … als auch',hu:'a pár: sowohl … als auch'}},
{de:'Ich hoffe, dass du morgen kommen wird.',bad:'wird',fix:'Ich hoffe, dass du morgen kommen wirst.',en:'I hope that you’ll come tomorrow.',hu:'Remélem, hogy holnap jönni fogsz.',why:{en:'du wirst, er wird',hu:'du wirst, er wird'}},
{de:'Verlass dich nicht zu den Wetterbericht!',bad:'zu',fix:'Verlass dich nicht auf den Wetterbericht!',en:'Don’t rely on the weather forecast!',hu:'Ne bízz az időjárás-jelentésben!',why:{en:'sich verlassen auf + Akkusativ',hu:'sich verlassen auf + Akkusativ'}}
],
truefalse:[
{de:'Die Zwiebeln haben schon oft gewonnen.',ok:false,en:'The Onions have often won.',hu:'A Hagymák már sokszor nyertek.',why:{en:'They have come last for two years.',hu:'Két éve mindig utolsók.'}},
{de:'Alle Handys müssen in einen Topf.',ok:true,en:'All the phones have to go into a pot.',hu:'Minden telefon egy fazékba kerül.'},
{de:'Oma kommt eine halbe Stunde zu spät.',ok:true,en:'Grandma arrives half an hour late.',hu:'Nagymama fél órát késik.'},
{de:'Die Lehrer wissen alles, was man im Leben braucht.',ok:false,en:'The teachers know everything you need in life.',hu:'A tanárok mindent tudnak, ami az életben kell.',why:{en:'In that Grandma is best.',hu:'Abban nagymama a legjobb.'}},
{de:'Herr Doktor Klug kennt die Nummer seiner Frau.',ok:false,en:'Dr Klug knows his wife’s number.',hu:'Klug doktor úr tudja a felesége számát.',why:{en:'He knows neither hers nor his school’s.',hu:'Se az övét, se az iskoláét nem tudja.'}},
{de:'Omas Nummer ist fast fünfzig Jahre alt.',ok:true,en:'Grandma’s number is almost fifty years old.',hu:'Nagymama telefonszáma majdnem ötvenéves.'},
{de:'Walter hat eine neue Telefonnummer.',ok:false,en:'Walter has a new phone number.',hu:'Walternek új telefonszáma van.',why:{en:'It’s still the one from 1974.',hu:'Még mindig az 1974-es.'}},
{de:'Der erste Preis war ein Handy.',ok:true,en:'The first prize was a mobile phone.',hu:'Az első díj egy telefon volt.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to rely on a friend',hu:'számítani egy barátra',de:'sich auf einen Freund ___',a:'verlassen'},
{en:'to compare apples with pears',hu:'almát a körtével összehasonlítani',de:'Äpfel mit Birnen ___',a:'vergleichen',ok:['verwechseln']},
{en:'to arrange to meet a friend',hu:'találkozót megbeszélni egy barátnővel',de:'sich mit einer Freundin ___',a:'verabreden',ok:['treffen']},
{en:'to hope for a miracle',hu:'csodában reménykedni',de:'auf ein Wunder ___',a:'hoffen',ok:['warten']},
{en:'to expect problems',hu:'problémákra számítani',de:'mit Problemen ___',a:'rechnen'},
{en:'to win the first prize',hu:'megnyerni az első díjat',de:'den ersten Preis ___',a:'gewinnen',ok:['bekommen']},
{en:'to bet ten euros',hu:'tíz euróban fogadni',de:'um zehn Euro ___',a:'wetten',ok:['spielen']},
{en:'to breathe deeply through the nose',hu:'mélyen lélegezni az orron át',de:'tief durch die Nase ___',a:'atmen'},
{en:'to answer the phone with your name',hu:'névvel jelentkezni a telefonban',de:'sich am Telefon mit Namen ___',a:'melden'},
{en:'to be prone to headaches',hu:'hajlamosnak lenni a fejfájásra',de:'zu Kopfschmerzen ___',a:'neigen'}
],
gaps:[
{en:'Give me your phone number, please, and I’ll call you.',hu:'Add meg a telefonszámodat, és felhívlak.',de:'Gib mir bitte deine ___, dann rufe ich dich an.',a:'Telefonnummer',ok:['Nummer']},
{en:'The bus stops right outside; the stop is called “Rathaus”.',hu:'A busz a ház előtt áll meg, a megálló neve „Rathaus”.',de:'Der Bus hält direkt vor der Tür, die ___ heißt „Rathaus“.',a:'Haltestelle'},
{en:'My maths teacher could explain very well.',hu:'A matektanárom nagyon jól tudott magyarázni.',de:'Mein ___ in Mathe konnte sehr gut erklären.',a:'Lehrer'},
{en:'Our dog has hidden the bone in the garden.',hu:'A kutyánk elrejtette a csontot a kertben.',de:'Unser Hund hat den ___ im Garten versteckt.',a:'Knochen'},
{en:'Every morning the chicken lays an egg.',hu:'A tyúk minden reggel tojik egy tojást.',de:'Jeden Morgen legt das ___ ein Ei.',a:'Huhn'},
{en:'Sweden still has a king.',hu:'Svédországban még van király.',de:'In Schweden gibt es noch einen ___.',a:'König'},
{en:'The number seven brings me luck.',hu:'A hetes szám szerencsét hoz nekem.',de:'Die ___ sieben bringt mir Glück.',a:'Zahl',ok:['Nummer']},
{en:'The film takes almost three hours.',hu:'A film majdnem három óráig tart.',de:'Der Film ___ fast drei Stunden.',a:'dauert',ok:['dauerte']},
{en:'You didn’t bring anything? At least call first!',hu:'Nem hoztál semmit? Legalább telefonálj előtte!',de:'Du hast nichts mitgebracht? Ruf ___ vorher an!',a:'wenigstens'},
{en:'He’s eighty and still plays football.',hu:'Nyolcvanéves, és még mindig focizik. (férfi)',de:'Er ist achtzig und spielt ___ noch Fußball.',a:'immer'},
{en:'Careful, the lake is very deep here!',hu:'Vigyázz, itt nagyon mély a tó!',de:'Vorsicht, der See ist hier sehr ___!',a:'tief',ok:['kalt']},
{en:'The child jumped through the whole flat for joy.',hu:'A gyerek örömében végigugrált a lakáson.',de:'Vor ___ sprang das Kind durch die ganze Wohnung.',a:'Freude'}
],

/* ---------- Build ---------- */
build:[
{en:'My grandma is faster and braver than all of us.',hu:'A nagymamám gyorsabb és bátrabb mindannyiunknál.',de:'Meine Oma ist schneller und mutiger als wir alle.'},
{en:'Either you come along or you stay at home.',hu:'Vagy velünk jössz, vagy itthon maradsz.',de:'Entweder kommst du mit, oder du bleibst zu Hause.'},
{en:'She has neither called nor sent a message.',hu:'Se nem telefonált, se üzenetet nem küldött. (nő)',de:'Sie hat weder angerufen noch eine Nachricht geschickt.'},
{en:'The river is just as cold as the lake.',hu:'A folyó ugyanolyan hideg, mint a tó.',de:'Der Fluss ist genauso kalt wie der See.',ok:['Der See ist genauso kalt wie der Fluss.']},
{en:'He’s probably still at the office.',hu:'Valószínűleg még az irodában van. (férfi)',de:'Er wird wohl noch im Büro sein.'},
{en:'Nobody had expected so many guests.',hu:'Ennyi vendégre senki sem számított.',de:'Mit so vielen Gästen hatte niemand gerechnet.',ok:['Niemand hatte mit so vielen Gästen gerechnet.']},
{en:'One day we’ll win the first prize.',hu:'Egy nap megnyerjük az első díjat.',de:'Eines Tages werden wir den ersten Preis gewinnen.',ok:['Wir werden eines Tages den ersten Preis gewinnen.']},
{en:'I can always rely on my sister.',hu:'A nővéremre mindig számíthatok.',de:'Auf meine Schwester kann ich mich immer verlassen.',ok:['Ich kann mich immer auf meine Schwester verlassen.']},
{en:'I mixed up the salt and the sugar.',hu:'Összekevertem a sót a cukorral.',de:'Ich habe das Salz mit dem Zucker verwechselt.'},
{en:'That was the most interesting evening of the whole year.',hu:'Ez volt az egész év legérdekesebb estéje.',de:'Das war der interessanteste Abend des ganzen Jahres.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Heute ist es noch kälter ___ gestern.',options:['wie','als','desto','noch'],a:1,en:'Today it’s even colder than yesterday.',hu:'Ma még hidegebb van, mint tegnap.',why:{en:'after -er: als',hu:'középfok után: als'}},
{de:'___ schneller du läufst, desto früher sind wir da.',options:['Je','Desto','Als','Entweder'],a:0,en:'The faster you walk, the sooner we’ll be there.',hu:'Minél gyorsabban mész, annál előbb odaérünk.',why:{en:'the first half of the pair: je',hu:'a pár első fele: je'}},
{de:'Ich habe weder Hunger ___ Durst.',options:['oder','und','als','noch'],a:3,en:'I’m neither hungry nor thirsty.',hu:'Se éhes, se szomjas nem vagyok.',why:{en:'weder … noch',hu:'weder … noch'}},
{de:'Er ist ___ als Lehrer als auch als Musiker bekannt.',options:['weder','entweder','sowohl','je'],a:2,en:'He’s known both as a teacher and as a musician.',hu:'Tanárként is, zenészként is ismert. (férfi)',why:{en:'both: sowohl … als auch',hu:'mindkettő: sowohl … als auch'}},
{de:'Bestell jetzt, ___ ist die Küche zu!',options:['entweder','sonst','weder','desto'],a:1,en:'Order now, otherwise the kitchen will be closed!',hu:'Rendelj most, különben bezár a konyha!',why:{en:'or else: sonst',hu:'különben: sonst'}},
{de:'Es klingelt. Das ___ wohl Oma sein.',options:['wird','hat','wurde','werdet'],a:0,en:'The bell’s ringing. That’s probably Grandma.',hu:'Csengetnek. Ez valószínűleg nagymama.',why:{en:'a guess: wird … sein',hu:'feltételezés: wird … sein'}},
{de:'Von allen Tagen mag ich den Freitag ___.',options:['am mehrsten','lieber','am liebsten','besser'],a:2,en:'Of all days I like Friday best.',hu:'Az összes nap közül a pénteket szeretem a legjobban.',why:{en:'gern, lieber, am liebsten',hu:'gern, lieber, am liebsten'}},
{de:'Entweder du fragst ihn, ___ ich frage ihn.',options:['noch','oder','als','desto'],a:1,en:'Either you ask him or I will.',hu:'Vagy te kérdezed meg, vagy én.',why:{en:'entweder … oder',hu:'entweder … oder'}}
],
connect:[
{x:'Ich warte lange.',y:'Ich werde müde.',use:'je … desto',de:'Je länger ich warte, desto müder werde ich.',tip:{en:'lange becomes länger, müde becomes müder.',hu:'lange: länger, müde: müder.'},en:'The longer I wait, the more tired I get.',hu:'Minél tovább várok, annál fáradtabb vagyok.'},
{x:'Wir fahren mit dem Zug.',y:'Oder wir nehmen den Bus.',use:'entweder … oder',de:'Entweder fahren wir mit dem Zug, oder wir nehmen den Bus.',ok:['Wir fahren entweder mit dem Zug, oder wir nehmen den Bus.','Entweder wir fahren mit dem Zug, oder wir nehmen den Bus.'],en:'Either we go by train or we take the bus.',hu:'Vagy vonattal megyünk, vagy busszal.'},
{x:'Er trinkt keinen Kaffee.',y:'Er trinkt keinen Tee.',use:'weder … noch',de:'Er trinkt weder Kaffee noch Tee.',ok:['Er trinkt weder Tee noch Kaffee.'],en:'He drinks neither coffee nor tea.',hu:'Se kávét, se teát nem iszik. (férfi)'},
{x:'Sie spielt Klavier.',y:'Sie spielt auch Trompete.',use:'sowohl … als auch',de:'Sie spielt sowohl Klavier als auch Trompete.',ok:['Sie spielt sowohl Trompete als auch Klavier.'],en:'She plays both the piano and the trumpet.',hu:'Zongorázik is, trombitál is. (nő)'},
{x:'Das Rad ist teuer.',y:'Das Auto ist noch teurer.',use:'als',de:'Das Auto ist teurer als das Rad.',en:'The car is more expensive than the bike.',hu:'Az autó drágább, mint a kerékpár.'},
{x:'Man übt viel.',y:'Es wird leicht.',use:'je … desto',de:'Je mehr man übt, desto leichter wird es.',tip:{en:'viel becomes mehr.',hu:'viel: mehr.'},en:'The more you practise, the easier it gets.',hu:'Minél többet gyakorol az ember, annál könnyebb lesz.'},
{x:'Du sagst es ihm.',y:'Oder ich sage es ihm.',use:'entweder … oder',de:'Entweder sagst du es ihm, oder ich sage es ihm.',ok:['Entweder du sagst es ihm, oder ich sage es ihm.','Entweder du sagst es ihm oder ich.','Entweder sagst du es ihm oder ich.'],en:'Either you tell him or I will.',hu:'Vagy te mondod el neki, vagy én.'},
{x:'Der Test war nicht schwer.',y:'Er war auch nicht lang.',use:'weder … noch',de:'Der Test war weder schwer noch lang.',ok:['Der Test war weder lang noch schwer.'],en:'The test was neither difficult nor long.',hu:'A teszt se nehéz, se hosszú nem volt.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'She’s older than I am.',hu:'Idősebb nálam. (nő)',de:'Sie ist älter als ich.',ok:['Sie ist älter als ich [bin/].']},
{en:'You’re as tall as your father.',hu:'Olyan magas vagy, mint az apád.',de:'Du bist so groß wie dein Vater.',ok:['Du bist [genauso/so] groß wie dein Vater.']},
{en:'The more, the better!',hu:'Minél több, annál jobb!',de:'Je mehr, desto besser!',ok:['Je mehr, [desto/umso] besser!']},
{en:'The more I practise, the better I speak.',hu:'Minél többet gyakorlok, annál jobban beszélek.',de:'Je mehr ich übe, desto besser spreche ich.',ok:['Je mehr ich übe, [desto/umso] besser spreche ich.']},
{en:'I have neither time nor money.',hu:'Se időm, se pénzem.',de:'Ich habe weder Zeit noch Geld.',ok:['Ich habe weder Geld noch Zeit.']},
{en:'Either today or tomorrow.',hu:'Vagy ma, vagy holnap.',de:'Entweder heute oder morgen.'},
{en:'I can rely on you.',hu:'Számíthatok rád.',de:'Ich kann mich auf dich verlassen.',ok:['Auf dich kann ich mich verlassen.','Auf dich ist Verlass.']},
{en:'I didn’t expect that.',hu:'Erre nem számítottam.',de:'Damit habe ich nicht gerechnet.',ok:['[Damit/Mit dem] [habe/hatte] ich nicht gerechnet.','Ich [habe/hatte] nicht damit gerechnet.']},
{en:'It’ll work out.',hu:'Sikerülni fog.',de:'Das wird schon klappen.',ok:['[Das/Es] wird [schon/] klappen.']},
{en:'He’s probably ill.',hu:'Valószínűleg beteg. (férfi)',de:'Er wird wohl krank sein.',ok:['Er ist wohl krank.','Er wird wahrscheinlich krank sein.','Er ist wahrscheinlich krank.']},
{en:'You mixed me up with my sister.',hu:'Összekevertél a nővéremmel.',de:'Du hast mich mit meiner Schwester verwechselt.',ok:['Sie haben mich mit meiner Schwester verwechselt.']},
{en:'Which town do you like best?',hu:'Melyik város tetszik neked a legjobban?',de:'Welche Stadt gefällt dir am besten?',ok:['Welche Stadt [gefällt dir/magst du] am [besten/liebsten]?']}
],
fromStory:[
{en:'Do you at least have a plan?',hu:'Van legalább egy terved?',de:'Hast du wenigstens einen Plan?'},
{en:'The later the evening, the nicer the guests!',hu:'Minél később van, annál szebbek a vendégek!',de:'Je später der Abend, desto schöner die Gäste!'},
{en:'You could rely on her.',hu:'Számítani lehetett rá.',de:'Man konnte sich auf sie verlassen.'},
{en:'Nobody had expected that.',hu:'Erre senki sem számított.',de:'Damit hatte niemand gerechnet.'},
{en:'Do you still ride so fast?',hu:'Még mindig olyan gyorsan mész?',de:'Fährst du immer noch so schnell?'},
{en:'Will you meet him?',hu:'Találkozni fogsz vele?',de:'Wirst du dich mit ihm treffen?'}
],

/* ---------- Talk ---------- */
talk:{de:'Was war früher besser, und was ist heute besser? Vergleich dein Leben vor zehn Jahren mit heute.',en:'What was better in the past, and what is better today? Compare your life ten years ago with today.',hu:'Mi volt régen jobb, és mi jobb ma? Hasonlítsd össze a tíz évvel ezelőtti életedet a maival.',
steps:[
{name:{en:'Then and now',hu:'Akkor és most'},say:['Vor zehn Jahren war ich … als heute.','Damals habe ich weder … noch …']},
{name:{en:'What is better today',hu:'Mi jobb ma'},say:['Heute … am liebsten …','Je älter ich werde, desto …']},
{name:{en:'What I miss',hu:'Mi hiányzik'},say:['Früher war es …','Das ist nicht mehr so … wie damals.']},
{name:{en:'The future',hu:'A jövő'},say:['In zehn Jahren werde ich wohl …','Entweder …, oder …']}],
words:['als','so … wie','am besten','je … desto','entweder … oder','weder … noch','sowohl … als auch','werden','wohl','vergleichen mit','immer noch'],
model:'Vor zehn Jahren hatte ich weder eine eigene Wohnung noch einen Plan, aber viel mehr Haare als heute. Ich habe mit vier Leuten zusammengewohnt, und die Küche war immer lauter als eine Haltestelle. Heute ist es ruhiger, und am liebsten sitze ich abends allein auf dem Balkon. Je älter ich werde, desto weniger brauche ich. Mein Fahrrad ist immer noch dasselbe, es quietscht nur schöner. Was war früher besser? Man hat sich einfach verabredet und war dann da. Heute schreibt man vorher zwanzig Nachrichten, und am Ende kommt trotzdem keiner pünktlich. In zehn Jahren werde ich wohl sowohl eine Lesebrille als auch einen Hund haben. Entweder lebe ich dann am Meer, oder ich träume immer noch davon. Mit beidem kann ich gut leben.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio advert',hu:'Rádióreklám'},setting:{en:'A pub invites people to its quiz.',hu:'Egy vendéglő kvízestre hív.'},lines:[
{who:'Sprecher',de:'Wissen Sie, wie viele Knochen ein Mensch hat? Oder welcher König gegen seinen eigenen Hund Schach gespielt hat? Dann kommen Sie zum großen Quiz im Gasthaus „Goldenes Huhn“!',en:'Do you know how many bones a human being has? Or which king played chess against his own dog? Then come to the big quiz at the “Golden Chicken”! (polite)',hu:'Tudja, hány csontja van az embernek? Vagy hogy melyik király sakkozott a saját kutyája ellen? Akkor jöjjön el a nagy kvízre az „Arany Tyúk” fogadóba!'},
{who:'Sprecher',de:'Jeden zweiten Dienstag ab halb acht. Ein Team besteht aus drei bis sechs Personen. Je mehr Sie wissen, desto weniger zahlen Sie: Für jede richtige Antwort wird Ihr Getränk zehn Cent billiger.',en:'Every second Tuesday from half past seven. A team consists of three to six people. The more you know, the less you pay: for each right answer your drink becomes ten cents cheaper. (polite)',hu:'Minden második kedden fél nyolctól. Egy csapat három-hat emberből áll. Minél többet tud, annál kevesebbet fizet: minden jó válasz után tíz centtel olcsóbb az itala.'},
{who:'Sprecher',de:'Der Bus hält direkt vor der Tür. Aber Achtung: Der letzte fährt um elf. Wer ihn verpasst, hilft dem Wirt beim Aufräumen.',en:'The bus stops right outside. But careful: the last one leaves at eleven. Anybody who misses it helps the landlord tidy up.',hu:'A busz a ház előtt áll meg. De vigyázat: az utolsó tizenegykor megy. Aki lekési, segít a kocsmárosnak takarítani.'}],
questions:[
{q:'Wann beginnt das Quiz?',en:'When does the quiz begin?',hu:'Mikor kezdődik a kvíz?',options:['Um halb acht','Um acht','Um elf'],a:0},
{q:'Was bekommt man für eine richtige Antwort?',en:'What do you get for a right answer?',hu:'Mit kap az ember egy jó válaszért?',options:['Ein Getränk','Zehn Euro','Ein billigeres Getränk'],a:2},
{q:'Was passiert, wenn man den Bus verpasst?',en:'What happens if you miss the bus?',hu:'Mi történik, ha az ember lekési a buszt?',options:['Man muss zu Fuß gehen.','Man muss aufräumen.','Man darf dort schlafen.'],a:1}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Somebody has won something.',hu:'Valaki nyert valamit.'},lines:[
{who:'Frau Moll',de:'Guten Tag, Frau Sander, hier ist Moll von der Buchhandlung am Fluss. Sie haben bei unserem Quiz mitgemacht, und ich habe gute Nachrichten: Sie haben gewonnen!',en:'Hello, Ms Sander, this is Moll from the bookshop by the river. You took part in our quiz, and I have good news: you’ve won! (polite)',hu:'Jó napot, Sander asszony, itt Moll a folyóparti könyvesboltból. Részt vett a kvízünkön, és jó hírem van: nyert! (magázva)'},
{who:'Frau Moll',de:'Den ersten Preis, eine Reise nach Wien, hat leider jemand anders bekommen. Sie haben den vierten Preis: hundert Postkarten mit Bildern von unserem Fluss.',en:'Unfortunately somebody else got the first prize, a trip to Vienna. You have the fourth prize: a hundred postcards with pictures of our river. (polite)',hu:'Az első díjat, egy bécsi utat, sajnos valaki más kapta. Öné a negyedik díj: száz képeslap a folyónkról.'},
{who:'Frau Moll',de:'Sie können sie entweder bis Samstag im Geschäft abholen, oder wir schicken sie Ihnen. Melden Sie sich bitte kurz bei mir. Und ich verlasse mich darauf, dass Sie mir auch eine Karte schreiben!',en:'You can either pick them up from the shop by Saturday, or we’ll send them to you. Please get in touch with me briefly. And I’m relying on you to write me a card too! (polite)',hu:'Szombatig vagy átveheti őket az üzletben, vagy elküldjük Önnek. Kérem, jelentkezzen nálam röviden. És számítok rá, hogy nekem is ír egy lapot!'}],
questions:[
{q:'Was hat Frau Sander gewonnen?',en:'What has Ms Sander won?',hu:'Mit nyert Sander asszony?',options:['Eine Reise','Postkarten','Ein Buch'],a:1},
{q:'Wie kann sie den Preis bekommen?',en:'How can she get the prize?',hu:'Hogyan kaphatja meg a díjat?',options:['Nur im Geschäft','Nur mit der Post','Auf zwei Arten'],a:2},
{q:'Was wünscht sich Frau Moll?',en:'What would Ms Moll like?',hu:'Mit szeretne Moll asszony?',options:['Eine Karte von Frau Sander','Eine Reise nach Wien','Dass Frau Sander ein Buch kauft'],a:0}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends are lost on a hike.',hu:'Két barát eltévedt túrázás közben.'},lines:[
{who:'Finn',de:'Gib es zu: Du hast die Karte mit der Speisekarte verwechselt.',en:'Admit it: you mixed up the map with the menu.',hu:'Valld be: összekeverted a térképet az étlappal.'},
{who:'Kira',de:'Sehr lustig. Entweder gehen wir am Fluss entlang, oder wir nehmen den Weg durch den Wald.',en:'Very funny. Either we walk along the river or we take the path through the forest.',hu:'Nagyon vicces. Vagy a folyó mellett megyünk, vagy az erdei úton.'},
{who:'Finn',de:'Welcher ist kürzer?',en:'Which one is shorter?',hu:'Melyik a rövidebb?'},
{who:'Kira',de:'Der durch den Wald. Aber der am Fluss ist schöner.',en:'The one through the forest. But the one by the river is nicer.',hu:'Az erdei. De a folyóparti szebb.'},
{who:'Finn',de:'Je kürzer, desto besser. Ich habe seit dem Frühstück nichts gegessen.',en:'The shorter, the better. I haven’t eaten anything since breakfast.',hu:'Minél rövidebb, annál jobb. Reggeli óta nem ettem semmit.'},
{who:'Kira',de:'Im Wald gibt es weder ein Gasthaus noch eine Bank. Am Fluss gibt es Kuchen.',en:'There’s neither an inn nor a bench in the forest. By the river there’s cake.',hu:'Az erdőben se fogadó, se pad nincs. A folyónál van sütemény.'},
{who:'Finn',de:'Warum sagst du das nicht gleich? Der längste Weg ist manchmal der beste.',en:'Why didn’t you say so at once? The longest way is sometimes the best.',hu:'Miért nem ezzel kezdted? Néha a leghosszabb út a legjobb.'}],
questions:[
{q:'Wie ist der Weg durch den Wald?',en:'What is the path through the forest like?',hu:'Milyen az erdei út?',options:['Schöner','Kürzer','Länger'],a:1},
{q:'Was gibt es im Wald nicht?',en:'What isn’t there in the forest?',hu:'Mi nincs az erdőben?',options:['Ein Gasthaus','Einen Weg','Bäume'],a:0},
{q:'Wofür entscheidet sich Finn?',en:'What does Finn decide on?',hu:'Mi mellett dönt Finn?',options:['Für den Wald','Für den Bus','Für den Fluss'],a:2}]},
{kind:{en:'Sports report',hu:'Sporttudósítás'},setting:{en:'A race with unusual runners.',hu:'Verseny szokatlan futókkal.'},lines:[
{who:'Reporterin',de:'Herzlich willkommen beim Hühnerrennen von Oberfeld! Am Start stehen acht Hühner. Das schwarze Huhn dort heißt Olga und hat letztes Jahr gewonnen. Damals lief sie die Strecke schneller als mancher Hund.',en:'Welcome to the Oberfeld chicken race! Eight chickens are at the start. That black one there is called Olga, and she won last year. Back then she ran the course faster than some dogs.',hu:'Szeretettel üdvözlök mindenkit az oberfeldi tyúkversenyen! A rajtnál nyolc tyúk áll. Azt a feketét Olgának hívják, és tavaly ő nyert. Akkor gyorsabban futotta le a távot, mint némelyik kutya.'},
{who:'Reporterin',de:'Und los! Olga läuft nicht. Sie steht einfach da. Je lauter die Leute rufen, desto ruhiger wird sie. Vorne ist jetzt die kleine weiße Berta, damit hat niemand gerechnet!',en:'And they’re off! Olga isn’t running. She’s just standing there. The louder the people shout, the calmer she gets. In front now is little white Berta; nobody expected that!',hu:'Rajt! Olga nem fut. Csak áll. Minél hangosabban kiabálnak az emberek, annál nyugodtabb. Most a kis fehér Berta vezet, erre senki sem számított!'},
{who:'Reporterin',de:'Berta gewinnt! Und was macht Olga? Sie hat ein Ei gelegt, genau auf die Startlinie. Meine Damen und Herren, das wird wohl das berühmteste Ei des Jahres werden.',en:'Berta wins! And what’s Olga doing? She’s laid an egg, exactly on the starting line. Ladies and gentlemen, this will probably be the most famous egg of the year.',hu:'Berta nyer! És mit csinál Olga? Tojt egy tojást, pontosan a rajtvonalra. Hölgyeim és uraim, valószínűleg ez lesz az év leghíresebb tojása.'}],
questions:[
{q:'Wer hat letztes Jahr gewonnen?',en:'Who won last year?',hu:'Ki nyert tavaly?',options:['Berta','Olga','Ein Hund'],a:1},
{q:'Wie reagiert Olga auf den Lärm?',en:'How does Olga react to the noise?',hu:'Hogyan reagál Olga a zajra?',options:['Sie wird ruhiger.','Sie läuft weg.','Sie wird schneller.'],a:0},
{q:'Warum gewinnt Olga nicht?',en:'Why doesn’t Olga win?',hu:'Miért nem Olga nyer?',options:['Sie ist krank.','Sie läuft in die falsche Richtung.','Sie legt lieber ein Ei.'],a:2}]}
],
dictation:[
{de:'Je öfter ich verliere, desto lieber spiele ich.',en:'The more often I lose, the more I like playing.',hu:'Minél többször veszítek, annál szívesebben játszom.'},
{de:'Der Lehrer konnte weder tanzen noch singen.',en:'The teacher could neither dance nor sing.',hu:'A tanár se táncolni, se énekelni nem tudott.'},
{de:'Das nächste Gasthaus liegt direkt am Fluss.',en:'The next inn is right by the river.',hu:'A következő fogadó közvetlenül a folyónál van.'},
{de:'Morgen werde ich mich bei dir melden.',en:'I’ll get in touch with you tomorrow.',hu:'Holnap jelentkezni fogok nálad.'},
{de:'Ich hatte mit einer viel höheren Zahl gerechnet.',en:'I had expected a much higher number.',hu:'Sokkal nagyobb számra számítottam.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Compare two places you know well: two towns, two flats, two cafés.',hu:'Hasonlíts össze két helyet, amelyet jól ismersz: két várost, két lakást, két kávézót.'},words:['vergleichen mit','sich unterscheiden von','das Gasthaus','der Wirt','interessant','immer noch'],model:'Ich habe mein altes Café mit dem Gasthaus an der Ecke verglichen. Das Café ist schöner, aber auch viel teurer. Im Gasthaus sind die Stühle so hart wie Steine, und es riecht immer noch nach Zwiebeln. Trotzdem unterscheidet es sich von allen anderen Orten in der Stadt: Der Wirt kennt jeden Namen und erzählt interessante Geschichten. Am liebsten sitze ich deshalb dort. Den besseren Kaffee trinke ich vorher.'},
{task:{en:'You had a bet with a friend and lost. Tell the story.',hu:'Fogadtál egy barátoddal, és veszítettél. Meséld el!'},words:['wetten','gewinnen','sich verlassen auf','das Huhn','dauern','lächeln'],model:'Ich habe mit Mia gewettet, dass ein Huhn nicht fliegen kann. „Verlass dich nicht zu sehr auf dein Wissen“, sagte sie und lächelte. Wir gingen in den Garten ihrer Oma. Es dauerte nicht lange, da saß das dickste Huhn auf dem Dach. Je lauter ich rief, desto höher kletterte es. Mia hat gewonnen, und ich musste entweder das Huhn holen oder eine Woche für sie kochen. Ich habe gekocht.'},
{task:{en:'What will your town be like in fifty years? Write about it.',hu:'Milyen lesz a városod ötven év múlva? Írj róla!'},words:['sich verändern','hoffen auf','wohl','je … desto','der Fluss','die Haltestelle'],model:'In fünfzig Jahren wird sich unsere Stadt sehr verändert haben. Autos wird es wohl keine mehr geben, weder laute noch leise. An jeder Haltestelle wird ein kleiner Garten wachsen. Je heißer die Sommer werden, desto wichtiger wird der Fluss: Alle werden dort baden. Entweder fliegen wir dann zur Arbeit, oder wir arbeiten gar nicht mehr. Ich hoffe auf das Zweite. Nur der Bäcker am Markt wird immer noch dieselben Brötchen backen.'}
]
});
