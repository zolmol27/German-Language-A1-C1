/* ==========================================================================
   Chapter 15, level A2: Das größte Brot der Stadt (The biggest bread in town)
   Grammar: comparing with als and so … wie; the superlative (am besten, das beste
   Brot); welcher and dieser. Verbs with extra words: schmecken nach, vergleichen mit,
   ausgeben für, zufrieden sein mit, teilnehmen an …
   Listening: a supermarket announcement, a voicemail about a cake competition, a
   customer at the cheese counter, a market report; dictation.
   Content only; the page is ch15.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch15',n:15,level:'A2',
title:'Das größte Brot der Stadt',
titles:{en:'The biggest bread in town',hu:'A város legnagyobb kenyere'},
blurb:{en:'Two bakeries in the same street. One bakes a bigger loaf, so the other bakes an even bigger one. On Friday the bread no longer fits through the door.',hu:'Két pékség egy utcában. Az egyik nagyobb kenyeret süt, mire a másik még nagyobbat. Pénteken a kenyér már nem fér ki az ajtón.'},
names:['Krume','Semmel','Lili','Emil','Brandt','Lauch'],

/* ---------- Story ---------- */
pages:
[
["In der Lindenstraße gibt es zwei Bäckereien. Links ist die Bäckerei Krume, rechts ist die Bäckerei Semmel. Seit dreißig Jahren sehen sich Herr Krume und Frau Semmel jeden Morgen durch das Fenster an, und keiner sagt Guten Tag.",
"Am Montag hat Frau Semmel ein neues Schild an ihre Tür gehängt: „Hier gibt es das größte Brot der Stadt! Zwei Kilo!“",
"Herr Krume hat das Schild dreimal gelesen. „Lili“, hat er gesagt, „mach den Ofen heiß!“",
"Am Dienstag war das Brot von Herrn Krume größer als das Brot von Frau Semmel: vier Kilo. Am Mittwoch hat Frau Semmel eins mit sieben Kilo gebacken. Es war so schwer wie ein kleiner Hund. Die Leute sind von einem Laden zum anderen gelaufen und haben die Brote verglichen.",
"„Welches ist denn besser?“, hat eine Kundin gefragt. „Dieses hier oder das von gegenüber?“",
"„Dieses natürlich“, hat Herr Krume gesagt. „Unseres ist frischer, dunkler und schöner. Das andere schmeckt nach Papier.“",
"„Und welches ist billiger?“",
"Lili hat nichts gesagt. Beide Brote waren so teuer wie ein Mittagessen, und kaufen konnte sie niemand. Wer braucht schon sieben Kilo Brot?",
"Am Mittwochabend hat ein Zettel in jedem Briefkasten gelegen. Das Rathaus sucht das beste Brot der Stadt! Am Freitag um fünf kommt der Bürgermeister. Der erste Preis: ein neuer Ofen.",
"„Unser Ofen ist älter als ich“, hat Lili gesagt. „Nehmen wir daran teil?“",
"Herr Krume hat keine Antwort gegeben. Er war schon im Keller und hat Mehl gezählt. Er hat für das Mehl mehr Geld ausgegeben als im ganzen letzten Monat.",
"Sie haben die ganze Nacht gearbeitet. Der Teig ist gewachsen und gewachsen. Zuerst war er so groß wie ein Koffer, dann so groß wie ein Bett. Er war höher als der Tisch und breiter als der Ofen. Deshalb hat Herr Krume die Ofentür abgebaut.",
"Am Freitagmorgen um fünf war das Brot fertig. Es war das größte Brot im ganzen Land, und es war wunderschön. Nur aus der Bäckerei ist es nicht mehr herausgekommen. Die Tür war zu klein."],
["Um acht Uhr haben die ersten Kunden vor der Tür gestanden. Sie konnten nicht hinein. Hinter der Tür war kein Laden mehr, dort war nur noch Brot.",
"„Hallo?“, hat Lili gerufen. Zum Glück war sie noch draußen, mit zwei Kilo Butter in der Tasche. „Herr Krume? Wo sind Sie?“",
"„Hier hinten!“, hat eine leise Stimme geantwortet. „Neben der Kasse. Es ist warm hier, und es riecht sehr gut. Aber ich habe nicht mehr viel Platz.“",
"Lili hat die Tür angesehen, dann das Brot und dann die Leute. Schließlich hat sie einen Löffel aus der Tasche genommen. „Wer hat Hunger?“, hat sie gefragt.",
"Zuerst haben zehn Leute gegessen, dann zwanzig, dann die ganze Straße. Am schnellsten war Emil, am langsamsten war Frau Brandt, denn sie hat jedes Stück lange ausgesucht und mit dem letzten verglichen. Der Polizist hat Marmelade gebracht, die Lehrerin Käse und Herr Lauch seine Zwiebeln. Es war das längste Frühstück des Jahres.",
"Um zehn waren sie einen Meter weit im Brot, um zwölf zwei Meter. Dann war die Butter leer. Alle haben Lili angesehen.",
"Da ist auf der anderen Straßenseite eine Tür aufgegangen. Frau Semmel ist langsam über die Straße gekommen. In den Armen hatte sie die größte Butter der Stadt. „Ich möchte nur probieren“, hat sie gesagt. Sie hat ein Stück Brot genommen, sehr lange gekaut und nichts gesagt. Dann hat sie den größten Löffel genommen und mitgemacht.",
"Um halb fünf war ein Loch im Brot, und im Loch war ein Bart mit Mehl. Herr Krume ist herausgekommen. Vor ihm hat Frau Semmel gestanden.",
"„Zu viel Salz“, hat sie gesagt.",
"„Ich weiß“, hat er geantwortet. „Ihr Brot ist besser als meins.“",
"„Aber Ihres ist größer.“ Es waren die ersten freundlichen Worte seit dreißig Jahren.",
"Um fünf ist der Bürgermeister gekommen. Auf dem Boden waren nur noch ein paar Krümel. Er hat den größten genommen und ihn probiert. „Das ist das kleinste Brot der Stadt“, hat er gesagt. „Aber alle hier sind mit ihm zufrieden. So ein Brot habe ich noch nie gesehen.“",
"Den neuen Ofen haben sie zusammen bekommen. Er steht jetzt am Montag links und am Dienstag rechts. Man muss ihn nur jeden Abend über die Straße tragen. Das ist schwerer als backen, aber es sind immer genug Leute da."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lindenstraße":["Lindenstraße (street of the lime trees)","Lindenstraße (Hársfa utca)"],"Bäckereien":["bakeries","pékségek"],"Bäckerei":["bakery","pékség"],"Krume":["Krume (surname; also: crumb)","Krume (vezetéknév; morzsa)"],"Semmel":["Semmel (surname; also: roll)","Semmel (vezetéknév; zsemle)"],"Schild":["sign","tábla"],"gehängt":["(hängen) hung","(hängen) felakasztott"],"größte":["biggest","legnagyobb"],"Brot":["bread","kenyér"],"Kilo":["kilos","kiló"],
"dreimal":["three times","háromszor"],"Lili":["Lili","Lili"],"mach":["make","csináld, melegítsd"],"Ofen":["oven","kemence"],"heiß":["hot","forró"],"gebacken":["(backen) baked","(backen) sütött"],"Hund":["dog","kutya"],"Laden":["shop","üzlet"],"gelaufen":["(laufen) walked","(laufen) ment, járt"],"Brote":["loaves","kenyerek"],
"verglichen":["(vergleichen mit) compared with","(vergleichen mit) összehasonlította valamivel"],"Kundin":["customer (woman)","vevő (nő)"],"gegenüber":["(von gegenüber) from across the road","(von gegenüber) a szemközti"],"frischer":["fresher","frissebb"],"dunkler":["darker","sötétebb"],"schmeckt":["(schmecken nach) tastes of","(schmecken nach) valamilyen íze van"],"billiger":["cheaper","olcsóbb"],"teuer":["expensive","drága"],"Mittagessen":["lunch","ebéd"],"kaufen":["to buy","megvenni"],
"Mittwochabend":["Wednesday evening","szerda este"],"Zettel":["note, slip of paper","cédula"],"Briefkasten":["letterbox","postaláda"],"gelegen":["(liegen) lain","(liegen) feküdt"],"Rathaus":["town hall","városháza"],"sucht":["is looking for","keres"],"Bürgermeister":["mayor","polgármester"],"Preis":["prize","díj"],"älter":["older","öregebb"],"teil":["(teilnehmen an) take part in","(teilnehmen an) részt venni valamin"],
"Keller":["cellar, basement","pince"],"Mehl":["flour","liszt"],"gezählt":["(zählen) counted","(zählen) megszámolt"],"ausgegeben":["(ausgeben für) spent on","(ausgeben für) költött valamire"],"Teig":["dough","nyers tészta"],"gewachsen":["(wachsen) grown","(wachsen) nőtt"],"Koffer":["suitcase","bőrönd"],"Bett":["bed","ágy"],"höher":["higher","magasabb"],"breiter":["wider","szélesebb"],
"Ofentür":["oven door","kemenceajtó"],"abgebaut":["(abbauen) taken off","(abbauen) leszerelt"],"Freitagmorgen":["Friday morning","péntek reggel"],"fertig":["done","kész"],"wunderschön":["beautiful","gyönyörű"],"herausgekommen":["(herauskommen) come out","(herauskommen) kijött"],"Kunden":["customers","vevők"],"hinein":["in, into it","bele"],"Hallo":["hello","halló"],"gerufen":["(rufen) called, shouted","(rufen) kiáltott"],
"Glück":["(zum Glück) luckily","(zum Glück) szerencsére"],"Butter":["butter","vaj"],"Tasche":["pocket","zseb"],"hinten":["at the back","hátul"],"geantwortet":["(antworten) answered","(antworten) válaszolt"],"Kasse":["cash desk","pénztár"],"riecht":["smells","illata van"],"angesehen":["(ansehen) looked at","(ansehen) ránézett"],"Löffel":["spoon","kanál"],"Hunger":["hunger; (Hunger haben) to be hungry","éhség; (Hunger haben) éhes"],
"gegessen":["eaten","evett"],"schnellsten":["(am schnellsten) fastest","(am schnellsten) a leggyorsabban"],"Emil":["Emil","Emil"],"langsamsten":["(am langsamsten) slowest","(am langsamsten) a leglassabban"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"Stück":["piece","szelet, darab"],"ausgesucht":["(aussuchen) picked, chosen","(aussuchen) kiválasztott"],"Polizist":["policeman","rendőr"],"Marmelade":["jam","lekvár"],"Lehrerin":["teacher (woman)","tanárnő"],
"Käse":["cheese","sajt"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Zwiebeln":["onions","hagymák"],"längste":["longest","leghosszabb"],"Frühstück":["breakfast","reggeli"],"Jahres":["(of the) year","év(ének)"],"Meter":["metres","méter"],"weit":["far","messze, túlságosan"],"Straßenseite":["side of the street","utcaoldal"],"aufgegangen":["(aufgehen) opened","(aufgehen) kinyílt"],
"Armen":["arms","karok"],"probieren":["try, taste","megkóstolni"],"gekaut":["(kauen) chewed","(kauen) rágott"],"größten":["biggest","legnagyobb"],"mitgemacht":["(mitmachen) joined in","(mitmachen) beszállt"],"Loch":["hole","lyuk"],"Bart":["beard","szakáll"],"Salz":["salt","só"],"meins":["mine","az enyém"],"freundlichen":["friendly","barátságos"],
"Boden":["floor","padló"],"paar":["(ein paar) a few","(ein paar) néhány"],"Krümel":["crumb(s)","morzsa"],"probiert":["(probieren) tried, tasted","(probieren) megkóstolt"],"kleinste":["smallest, youngest","legkisebb"],"zufrieden":["satisfied, contentedly","elégedetten"],"bekommen":["got","kaptak"],"tragen":["carry","vinni, cipelni"],"schwerer":["harder; heavier","nehezebb"],"backen":["bake","sütni"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Shopping',hu:'Vásárlás'},words:[
{de:'die Bäckerei',en:'the bakery',hu:'pékség',forms:['Bäckereien']},
{de:'der Laden',en:'the shop',hu:'üzlet, bolt',ok:['das Geschäft']},
{de:'die Kundin',en:'the customer (woman)',hu:'vevő (nő)'},
{de:'die Kasse',en:'the till, cash desk',hu:'pénztár'},
{de:'das Kilo',en:'the kilo',hu:'kiló'},
{de:'der Preis',en:'the prize; price',hu:'díj; ár'},
{de:'das Mittagessen',en:'the lunch',hu:'ebéd'},
{de:'das Frühstück',en:'the breakfast',hu:'reggeli'}]},
{name:{en:'Food and the town',hu:'Étel és a város'},words:[
{de:'der Käse',en:'the cheese',hu:'sajt'},
{de:'die Marmelade',en:'the jam',hu:'lekvár'},
{de:'der Krümel',en:'the crumb',hu:'morzsa'},
{de:'die Zwiebel',en:'the onion',hu:'hagyma',forms:['Zwiebeln']},
{de:'der Bürgermeister',en:'the mayor',hu:'polgármester'},
{de:'das Rathaus',en:'the town hall',hu:'városháza'},
{de:'das Schild',en:'the sign',hu:'tábla, felirat'},
{de:'der Meter',en:'the metre',hu:'méter'}]},
{name:{en:'Verbs with extra words',hu:'Igék plusz szóval'},words:[
{de:'schmecken nach',en:'to taste of',hu:'valamilyen íze van',c:'Dat',forms:['schmeckt','geschmeckt']},
{de:'vergleichen mit',en:'to compare with',hu:'összehasonlítani valamivel',c:'Dat',forms:['verglichen']},
{de:'aussuchen',en:'to choose, pick',hu:'kiválasztani',sep:'aus',forms:['ausgesucht']},
{de:'ausgeben für',en:'to spend on',hu:'költeni valamire',c:'Akk',sep:'aus',forms:['ausgegeben']},
{de:'zufrieden sein mit',en:'to be satisfied with',hu:'elégedettnek lenni valamivel',c:'Dat',forms:['mit ihm zufrieden','zufrieden mit']},
{de:'teilnehmen an',en:'to take part in',hu:'részt venni valamin',c:'Dat',sep:'teil',forms:['Nehmen wir daran teil','teilgenommen']},
{de:'mitmachen',en:'to join in',hu:'beszállni, részt venni',sep:'mit',forms:['mitgemacht']},
{de:'abbauen',en:'to take down',hu:'leszerelni',sep:'ab',forms:['abgebaut']}]},
{name:{en:'What happens to bread',hu:'Mi történik a kenyérrel?'},words:[
{de:'probieren',en:'to try, taste',hu:'megkóstolni, kipróbálni',forms:['probiert']},
{de:'wachsen',en:'to grow',hu:'nőni',forms:['gewachsen']},
{de:'zählen',en:'to count',hu:'megszámolni',forms:['gezählt']},
{de:'kauen',en:'to chew',hu:'rágni',forms:['gekaut']},
{de:'riechen',en:'to smell',hu:'illata van; szagolni',forms:['riecht','gerochen']},
{de:'bekommen',en:'to get',hu:'kapni'},
{de:'aufgehen',en:'to open; to rise',hu:'kinyílni; megkelni',sep:'auf',forms:['aufgegangen']},
{de:'ansehen',en:'to look at',hu:'megnézni',sep:'an',forms:['angesehen','sehen sich … an']}]},
{name:{en:'What it is like',hu:'Milyen?'},words:[
{de:'billig',en:'cheap',hu:'olcsó',forms:['billiger','billigste']},
{de:'teuer',en:'expensive',hu:'drága',forms:['teure']},
{de:'frisch',en:'fresh',hu:'friss',forms:['frischer']},
{de:'dunkel',en:'dark',hu:'sötét',forms:['dunkler']},
{de:'freundlich',en:'friendly',hu:'barátságos',forms:['freundlichen']},
{de:'gegenüber',en:'opposite',hu:'szemben'},
{de:'heiß',en:'hot',hu:'forró'},
{de:'langsam',en:'slow(ly)',hu:'lassú, lassan',forms:['langsamsten']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Comparing: größer als, so groß wie',hu:'Összehasonlítás: größer als, so groß wie'},
targets:['größer als das Brot von Frau Semmel','so schwer wie ein kleiner Hund','Unseres ist frischer, dunkler und schöner','so teuer wie ein Mittagessen','Unser Ofen ist älter als ich','höher als der Tisch und breiter als der Ofen','Das ist schwerer als backen'],
text:{en:'Different: adjective + -er + als: schneller als ich. The same: so + adjective + wie: so schnell wie ich. German never says “mehr schön”; the ending -er is enough, even with long words: interessanter. Many short words change their vowel: alt, älter; groß, größer; jung, jünger. Three to learn by heart: gut, besser; viel, mehr; gern, lieber.',hu:'Különböző: melléknév + -er + als: schneller als ich (gyorsabb nálam). Egyforma: so + melléknév + wie: so schnell wie ich (olyan gyors, mint én). „Mehr schön” nincs, elég az -er végződés, hosszú szavaknál is: interessanter. Sok rövid szó magánhangzót vált: alt, älter; groß, größer; jung, jünger. Hármat kívülről kell tudni: gut, besser; viel, mehr; gern, lieber.'},
table:[['','+ -er als','so … wie'],['klein','klein*er als*','*so* klein *wie*'],['alt','*ä*lt*er als*','*so* alt *wie*'],['teuer','teu*rer als*','*so* teuer *wie*'],['gut','*besser als*','*so* gut *wie*'],['viel','*mehr als*','*so* viel *wie*']],
examples:[{de:'Mein Bruder ist jünger als ich.',en:'My brother is younger than me.',hu:'Az öcsém fiatalabb nálam.'},{de:'Deine Suppe ist so scharf wie Feuer.',en:'Your soup is as hot as fire.',hu:'A levesed olyan csípős, mint a tűz.'},{de:'Ich trinke lieber Tee als Kaffee.',en:'I prefer tea to coffee.',hu:'Szívesebben iszom teát, mint kávét.'}],
drill:[{en:'The bus is slower than the train.',hu:'A busz lassabb, mint a vonat.',de:'Der Bus ist ___ (langsam) als der Zug.',a:'langsamer'},
{en:'It’s warmer today than yesterday.',hu:'Ma melegebb van, mint tegnap.',de:'Heute ist es wärmer ___ gestern.',a:'als'},
{en:'You’re as tall as your father.',hu:'Olyan magas vagy, mint az apád.',de:'Du bist so groß ___ dein Vater.',a:'wie'},
{en:'This hotel is good, but the other one is better.',hu:'Ez a szálloda jó, de a másik jobb.',de:'Dieses Hotel ist gut, aber das andere ist ___ (gut).',a:'besser'},
{en:'My grandma is older than my grandpa.',hu:'A nagymamám idősebb, mint a nagypapám.',de:'Meine Oma ist ___ (alt) als mein Opa.',a:'älter'}]},
{title:{en:'The superlative: am besten, das beste Brot',hu:'Felsőfok: am besten, das beste Brot'},
targets:['Hier gibt es das größte Brot der Stadt','sucht das beste Brot der Stadt','Am schnellsten war Emil','am langsamsten war Frau Brandt','Es war das längste Frühstück des Jahres','die größte Butter der Stadt','Das ist das kleinste Brot der Stadt'],
text:{en:'Two ways. Before a noun: der, die, das + -ste: das kleinste Haus. Without a noun, with a verb: am + -sten: Sie läuft am schnellsten. The vowel changes as in the comparison: der älteste, am größten. After t, d, s an extra e helps: am kältesten. Learn: gut, am besten; viel, am meisten; gern, am liebsten; hoch, am höchsten.',hu:'Kétféleképpen. Főnév előtt: der, die, das + -ste: das kleinste Haus (a legkisebb ház). Főnév nélkül, igével: am + -sten: Sie läuft am schnellsten (ő fut a leggyorsabban). A magánhangzó itt is változik: der älteste, am größten. t, d, s után jön egy segítő e: am kältesten. Tanuld meg: gut, am besten; viel, am meisten; gern, am liebsten; hoch, am höchsten.'},
table:[['','before a noun','with a verb'],['schnell','der schnell*ste* Zug','*am* schnell*sten*'],['alt','die *ä*lt*este* Stadt','*am ä*lt*esten*'],['gut','das *beste* Eis','*am besten*'],['gern','mein *liebster* Platz','*am liebsten*'],['viel','die *meisten* Leute','*am meisten*']],
examples:[{de:'Das ist der schönste Tag meines Lebens.',en:'This is the best day of my life.',hu:'Ez életem legszebb napja.'},{de:'Am liebsten esse ich Nudeln.',en:'I like pasta best.',hu:'A tésztát szeretem a legjobban.'},{de:'Wer von euch kann am besten kochen?',en:'Which of you is the best cook?',hu:'Ki főz közületek a legjobban?'}],
drill:[{en:'February is the shortest month.',hu:'A február a legrövidebb hónap.',de:'Der Februar ist der ___ (kurz) Monat.',a:'kürzeste'},
{en:'It’s nicest here in winter.',hu:'Télen a legszebb itt.',de:'Im Winter ist es hier am ___ (schön).',a:'schönsten'},
{en:'Which animal runs fastest?',hu:'Melyik állat fut a leggyorsabban?',de:'Welches Tier läuft am ___ (schnell)?',a:'schnellsten'},
{en:'She’s the best teacher in the world.',hu:'Ő a világ legjobb tanárnője.',de:'Sie ist die ___ (gut) Lehrerin der Welt.',a:'beste'},
{en:'I like hot chocolate best.',hu:'A forró csokoládét szeretem a legjobban.',de:'Am ___ (gern) trinke ich heiße Schokolade.',a:'liebsten'}]},
{title:{en:'welcher and dieser',hu:'welcher és dieser'},
targets:['Welches ist denn besser','Dieses hier oder das von gegenüber','Dieses natürlich','Und welches ist billiger'],
text:{en:'welcher asks for one out of several, dieser points at one: Welcher Zug? Dieser hier. Both take the endings of der, die, das: der, dieser, welcher; die, diese, welche; das, dieses, welches; den, diesen, welchen. They can stand with a noun or alone.',hu:'A welcher több közül kérdez rá egyre (melyik?), a dieser rámutat egyre (ez a): Welcher Zug? Dieser hier. Mindkettő a der, die, das végződéseit kapja: der, dieser, welcher; die, diese, welche; das, dieses, welches; den, diesen, welchen. Állhatnak főnévvel és egyedül is.'},
table:[['','der','die','das','Plural'],['Nom.','welch*er*, dies*er*','welch*e*, dies*e*','welch*es*, dies*es*','welch*e*, dies*e*'],['Akk.','welch*en*, dies*en*','welch*e*, dies*e*','welch*es*, dies*es*','welch*e*, dies*e*'],['Dat.','welch*em*, dies*em*','welch*er*, dies*er*','welch*em*, dies*em*','welch*en*, dies*en*']],
examples:[{de:'Welchen Kuchen möchten Sie?',en:'Which cake would you like? (polite)',hu:'Melyik süteményt kéri? (magázva)'},{de:'Diese Schuhe sind mir zu klein.',en:'These shoes are too small for me.',hu:'Ez a cipő kicsi rám.'},{de:'Mit welchem Bus fährst du?',en:'Which bus are you taking?',hu:'Melyik busszal mész?'}],
drill:[{en:'Which colour do you like better, red or blue?',hu:'Melyik szín tetszik jobban, a piros vagy a kék?',de:'___ Farbe gefällt dir besser, Rot oder Blau?',a:'Welche'},
{en:'This chair is broken, take the other one!',hu:'Ez a szék rossz, vedd a másikat!',de:'___ Stuhl ist kaputt, nimm den anderen!',a:'Dieser',ok:['Der']},
{en:'I’ll take this coat here.',hu:'Ezt a kabátot veszem meg.',de:'Ich nehme ___ Mantel hier. (dies-)',a:'diesen'},
{en:'Which street do you live in?',hu:'Melyik utcában laksz?',de:'In ___ Straße wohnst du? (welch-)',a:'welcher'},
{en:'Which book are you reading at the moment?',hu:'Melyik könyvet olvasod éppen?',de:'___ Buch liest du gerade?',a:'Welches',ok:['Was für ein']}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the market',hu:'A piacon'},lines:[
{who:'Kunde',de:'Guten Morgen! Welche Tomaten sind besser, diese oder die kleinen dort?',en:'Good morning! Which tomatoes are better, these ones or the small ones there?',hu:'Jó reggelt! Melyik paradicsom jobb, ez vagy az a kicsi ott?'},
{who:'Verkäuferin',de:'Die kleinen sind süßer. Aber die großen sind billiger.',en:'The small ones are sweeter. But the big ones are cheaper.',hu:'A kicsi édesebb. De a nagy olcsóbb.'},
{who:'Kunde',de:'Und welche mögen Sie am liebsten?',en:'And which ones do you like best? (polite)',hu:'És Ön melyiket szereti a legjobban?'},
{who:'Verkäuferin',de:'Ich mag keine Tomaten.',en:'I don’t like tomatoes.',hu:'Én nem szeretem a paradicsomot.'},
{who:'Kunde',de:'Darf ich vielleicht eine probieren?',en:'May I try one, perhaps?',hu:'Megkóstolhatnék egyet?'},
{who:'Verkäuferin',de:'Natürlich. Das ist schon Ihre fünfte.',en:'Of course. It’s your fifth already. (polite)',hu:'Persze. Ez már az ötödik. (magázva)'},
{who:'Kunde',de:'Die fünfte war die beste. Ich nehme eine.',en:'The fifth one was the best. I’ll take one.',hu:'Az ötödik volt a legjobb. Egyet kérek.'}]},
{title:{en:'My dad is stronger',hu:'Az én apám erősebb'},lines:[
{who:'Finn',de:'Mein Papa ist stärker als deiner.',en:'My dad is stronger than yours.',hu:'Az én apukám erősebb, mint a tiéd.'},
{who:'Mara',de:'Aber meiner ist größer. Er ist so groß wie eine Tür!',en:'But mine’s taller. He’s as tall as a door!',hu:'De az enyém magasabb. Olyan magas, mint egy ajtó!'},
{who:'Finn',de:'Meiner kann am lautesten singen.',en:'Mine can sing loudest.',hu:'Az enyém tud a leghangosabban énekelni.'},
{who:'Mara',de:'Das stimmt. Man hört ihn bis in unsere Küche.',en:'That’s true. You can hear him all the way to our kitchen.',hu:'Igaz. A mi konyhánkig hallatszik.'},
{who:'Finn',de:'Und welcher Papa kann besser kochen?',en:'And which dad is the better cook?',hu:'És melyik apuka főz jobban?'},
{who:'Mara',de:'Meiner kocht nur Eier. Er zählt dabei bis dreihundert.',en:'Mine only cooks eggs. He counts to three hundred while he does it.',hu:'Az enyém csak tojást főz. Közben háromszázig számol.'},
{who:'Finn',de:'Meiner auch! Aber am besten kochen die Omas.',en:'Mine does, too! But grandmas are the best cooks.',hu:'Az enyém is! De a nagymamák főznek a legjobban.'}]}
],
sort:[
{title:{en:'als or wie?',hu:'als vagy wie?'},buckets:['als','wie'],items:[['älter … ich',0],['so alt … ich',1],['mehr … hundert',0],['so schnell … möglich',1],['besser … gestern',0],['genauso teuer … hier',1],['kälter … im Winter',0],['nicht so weit … Berlin',1],['lieber … Kaffee',0]]},
{title:{en:'-er or am …-sten?',hu:'-er vagy am …-sten?'},buckets:[{en:'comparing two: -er',hu:'kettő közül: -er'},{en:'the most: -sten',hu:'a leg-: -sten'}],items:[['jünger',0],['am jüngsten',1],['höher',0],['am meisten',1],['lieber',0],['am kältesten',1],['teurer',0],['am liebsten',1],['mehr',0],['am besten',1]]}
],
spot:[
{de:'Berlin ist größer wie Hamburg.',bad:'wie',fix:'Berlin ist größer als Hamburg.',en:'Berlin is bigger than Hamburg.',hu:'Berlin nagyobb, mint Hamburg.',why:{en:'after -er: als',hu:'középfok után: als'}},
{de:'Heute ist es mehr kalt als gestern.',bad:'mehr',fix:'Heute ist es kälter als gestern.',en:'It’s colder today than yesterday.',hu:'Ma hidegebb van, mint tegnap.',why:{en:'one word with -er: kälter',hu:'egy szó -er végződéssel: kälter'}},
{de:'Sie ist so nett als ihre Schwester.',bad:'als',fix:'Sie ist so nett wie ihre Schwester.',en:'She’s as nice as her sister.',hu:'Olyan kedves, mint a nővére. (nő)',why:{en:'the same: so … wie',hu:'egyforma: so … wie'}},
{de:'Dieser Kaffee schmeckt guter als der andere.',bad:'guter',fix:'Dieser Kaffee schmeckt besser als der andere.',en:'This coffee tastes better than the other one.',hu:'Ez a kávé finomabb, mint a másik.',why:{en:'gut, besser, am besten',hu:'gut, besser, am besten'}},
{de:'Welcher Kuchen möchtest du probieren?',bad:'Welcher',fix:'Welchen Kuchen möchtest du probieren?',en:'Which cake would you like to try?',hu:'Melyik süteményt szeretnéd megkóstolni?',why:{en:'Akkusativ: den, so welchen',hu:'Akkusativ: den, tehát welchen'}},
{de:'Meine Schwester ist die älter von uns.',bad:'älter',fix:'Meine Schwester ist die älteste von uns.',en:'My sister is the oldest of us.',hu:'A nővérem a legidősebb közülünk.',why:{en:'the most, after die: -ste',hu:'felsőfok die után: -ste'}},
{de:'Der Kuchen schmeckt auf Zitrone.',bad:'auf',fix:'Der Kuchen schmeckt nach Zitrone.',en:'The cake tastes of lemon.',hu:'A süteménynek citromíze van.',why:{en:'schmecken nach + Dativ',hu:'schmecken nach + Dativ'}},
{de:'Ich möchte dieser Hut hier kaufen.',bad:'dieser',fix:'Ich möchte diesen Hut hier kaufen.',en:'I’d like to buy this hat here.',hu:'Ezt a kalapot szeretném megvenni.',why:{en:'Akkusativ: den, so diesen',hu:'Akkusativ: den, tehát diesen'}}
],
truefalse:[
{de:'Herr Krume und Frau Semmel sind alte Freunde.',ok:false,en:'Mr Krume and Ms Semmel are old friends.',hu:'Krume úr és Semmel asszony régi barátok.',why:{en:'They haven’t said hello for thirty years.',hu:'Harminc éve nem köszönnek egymásnak.'}},
{de:'Das Brot von Mittwoch hat sieben Kilo.',ok:true,en:'Wednesday’s bread weighs seven kilos.',hu:'A szerdai kenyér hétkilós.'},
{de:'Der erste Preis ist ein großes Brot.',ok:false,en:'The first prize is a big loaf.',hu:'Az első díj egy nagy kenyér.',why:{en:'It’s a new oven.',hu:'Egy új kemence.'}},
{de:'Das Brot passt nicht durch die Tür.',ok:true,en:'The bread doesn’t fit through the door.',hu:'A kenyér nem fér ki az ajtón.'},
{de:'Herr Krume ist hinter dem Brot, neben der Kasse.',ok:true,en:'Mr Krume is behind the bread, next to the till.',hu:'Krume úr a kenyér mögött van, a pénztár mellett.'},
{de:'Frau Semmel bringt Käse mit.',ok:false,en:'Ms Semmel brings cheese.',hu:'Semmel asszony sajtot hoz.',why:{en:'She brings butter.',hu:'Vajat hoz.'}},
{de:'Um fünf Uhr sind nur noch Krümel da.',ok:true,en:'At five o’clock there are only crumbs left.',hu:'Öt órakor már csak morzsák vannak.'},
{de:'Der neue Ofen gehört nur Herrn Krume.',ok:false,en:'The new oven belongs only to Mr Krume.',hu:'Az új kemence csak Krume úré.',why:{en:'They share it: one day left, one day right.',hu:'Közös: egyik nap balra, másik nap jobbra áll.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to taste of garlic',hu:'fokhagymaízűnek lenni',de:'nach Knoblauch ___',a:'schmecken',ok:['riechen']},
{en:'to compare the price with another one',hu:'összehasonlítani az árat egy másikkal',de:'den Preis mit einem anderen ___',a:'vergleichen'},
{en:'to choose a present in the shop',hu:'ajándékot választani az üzletben',de:'im Laden ein Geschenk ___',a:'aussuchen',ok:['ansehen','bekommen']},
{en:'to spend a lot of money on books',hu:'sok pénzt költeni könyvekre',de:'viel Geld für Bücher ___',a:'ausgeben'},
{en:'to be satisfied with the food',hu:'elégedettnek lenni az étellel',de:'mit dem Essen zufrieden ___',a:'sein'},
{en:'to take part in a course',hu:'részt venni egy tanfolyamon',de:'an einem Kurs ___',a:'teilnehmen'},
{en:'to try a piece of cheese',hu:'megkóstolni egy darab sajtot',de:'ein Stück Käse ___',a:'probieren',ok:['bekommen','kauen']},
{en:'to count to a hundred',hu:'százig számolni',de:'bis hundert ___',a:'zählen'},
{en:'to join in the game',hu:'beszállni a játékba',de:'beim Spiel ___',a:'mitmachen'},
{en:'to look at an old photo',hu:'megnézni egy régi fényképet',de:'sich ein altes Foto ___',a:'ansehen'}
],
gaps:[
{en:'Please pay at the till at the front! (polite)',hu:'Kérem, elöl a pénztárnál fizessen!',de:'Zahlen Sie bitte vorne an der ___!',a:'Kasse'},
{en:'We always have soup for lunch.',hu:'Nálunk ebédre mindig leves van.',de:'Zum ___ gibt es bei uns immer Suppe.',a:'Mittagessen'},
{en:'On Sundays we have breakfast in bed.',hu:'Vasárnaponként ágyban reggelizünk.',de:'Sonntags essen wir das ___ im Bett.',a:'Frühstück'},
{en:'I’d like a kilo of potatoes.',hu:'Kérnék egy kiló krumplit.',de:'Ich hätte gern ein ___ Kartoffeln.',a:'Kilo'},
{en:'The sign says: “Please don’t feed!”',hu:'A táblán ez áll: „Kérjük, ne etesse!”',de:'Auf dem ___ steht: „Bitte nicht füttern!“',a:'Schild'},
{en:'The mayor has opened the new swimming pool.',hu:'A polgármester megnyitotta az új uszodát.',de:'Der ___ hat das neue Schwimmbad geöffnet.',a:'Bürgermeister'},
{en:'Careful, the tea is still very hot!',hu:'Vigyázz, még nagyon forró a tea!',de:'Vorsicht, der Tee ist noch sehr ___!',a:'heiß'},
{en:'The milk isn’t fresh any more, it smells funny.',hu:'A tej már nem friss, furcsa szaga van.',de:'Die Milch ist nicht mehr ___, sie riecht komisch.',a:'frisch'},
{en:'The baker’s is right opposite the station.',hu:'A pékség pont az állomással szemben van.',de:'Der Bäcker ist direkt ___ vom Bahnhof.',a:'gegenüber'},
{en:'The shop assistant was very friendly and helped me.',hu:'Az eladó nagyon barátságos volt, és segített nekem.',de:'Die Verkäuferin war sehr ___ und hat mir geholfen.',a:'freundlich'},
{en:'In winter it’s dark by five o’clock.',hu:'Télen már ötkor sötét van.',de:'Im Winter ist es schon um fünf Uhr ___.',a:'dunkel',ok:['kalt']},
{en:'These shoes are too expensive for me, I only have twenty euros.',hu:'Ez a cipő túl drága nekem, csak húsz euróm van.',de:'Diese Schuhe sind mir zu ___, ich habe nur zwanzig Euro.',a:'teuer'}
],

/* ---------- Build ---------- */
build:[
{en:'My new phone is smaller than the old one.',hu:'Az új telefonom kisebb, mint a régi.',de:'Mein neues Handy ist kleiner als das alte.'},
{en:'The cat is almost as heavy as the dog.',hu:'A macska majdnem olyan nehéz, mint a kutya.',de:'Die Katze ist fast so schwer wie der Hund.',ok:['Der Hund ist fast so schwer wie die Katze.']},
{en:'Which dress do you like best?',hu:'Melyik ruha tetszik neked a legjobban?',de:'Welches Kleid gefällt dir am besten?'},
{en:'That was the best lunch in years.',hu:'Ez volt az elmúlt évek legjobb ebédje.',de:'Das war das beste Mittagessen seit Jahren.'},
{en:'We’d like to take part in this course.',hu:'Szeretnénk részt venni ezen a tanfolyamon.',de:'Wir möchten an diesem Kurs teilnehmen.'},
{en:'This cheese smells stronger than my socks.',hu:'Ennek a sajtnak erősebb szaga van, mint a zoknimnak.',de:'Dieser Käse riecht stärker als meine Socken.'},
{en:'She spends the most money on shoes.',hu:'Cipőre költi a legtöbb pénzt. (nő)',de:'Für Schuhe gibt sie am meisten Geld aus.',ok:['Sie gibt am meisten Geld für Schuhe aus.']},
{en:'Are you satisfied with your work?',hu:'Elégedett vagy a munkáddal?',de:'Bist du mit deiner Arbeit zufrieden?'},
{en:'On foot we’re faster than by car.',hu:'Gyalog gyorsabbak vagyunk, mint autóval.',de:'Zu Fuß sind wir schneller als mit dem Auto.'},
{en:'The shop on the other side is cheaper.',hu:'A túloldali üzlet olcsóbb.',de:'Der Laden auf der anderen Seite ist billiger.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich trinke heute keinen Kaffee, ___ Tee.',options:['aber','sondern','außerdem','als'],a:1,en:'I’m not drinking coffee today but tea.',hu:'Ma nem kávét iszom, hanem teát.',why:{en:'not this but that: sondern',hu:'nem ez, hanem az: sondern'}},
{de:'Der Laden ist klein, ___ er hat alles.',options:['sondern','als','aber','wie'],a:2,en:'The shop is small, but it has everything.',hu:'Kicsi az üzlet, de minden van benne.',why:{en:'a contrast without nicht or kein: aber',hu:'ellentét nicht vagy kein nélkül: aber'}},
{de:'Das Brot ist frisch, ___ ist es billig.',options:['sondern','außerdem','denn','als'],a:1,en:'The bread is fresh, and it’s cheap, too.',hu:'A kenyér friss, ráadásul olcsó is.',why:{en:'one more good point: außerdem',hu:'még egy előny: außerdem'}},
{de:'Meine Tasche ist schwerer ___ deine.',options:['wie','als','sondern','so'],a:1,en:'My bag is heavier than yours.',hu:'Az én táskám nehezebb, mint a tiéd.',why:{en:'after -er: als',hu:'középfok után: als'}},
{de:'Er ist nicht so schnell ___ du.',options:['als','sondern','wie','außerdem'],a:2,en:'He isn’t as fast as you.',hu:'Nem olyan gyors, mint te. (férfi)',why:{en:'so … wie',hu:'so … wie'}},
{de:'Das ist nicht mein Hund, ___ der Hund von Paul.',options:['aber','sondern','außerdem','trotzdem'],a:1,en:'That isn’t my dog but Paul’s.',hu:'Ez nem az én kutyám, hanem Paulé.',why:{en:'not this but that: sondern',hu:'nem ez, hanem az: sondern'}},
{de:'Die Suppe ist zu salzig, ___ ist sie kalt.',options:['außerdem','aber','sondern','weil'],a:0,en:'The soup is too salty, and it’s cold as well.',hu:'Túl sós a leves, ráadásul hideg is.',why:{en:'one more bad point: außerdem',hu:'még egy hiba: außerdem'}},
{de:'Ich nehme das kleinste Brot, ___ ich allein wohne.',options:['deshalb','denn','sondern','weil'],a:3,en:'I’m taking the smallest loaf because I live alone.',hu:'A legkisebb kenyeret kérem, mert egyedül élek.',why:{en:'the reason with the verb last: weil',hu:'az ok, az ige a végén: weil'}}
],
connect:[
{x:'Das ist kein Hund.',y:'Das ist ein Wolf.',use:'sondern',de:'Das ist kein Hund, sondern ein Wolf.',ok:['Das ist kein Hund, sondern das ist ein Wolf.'],en:'That’s not a dog but a wolf.',hu:'Ez nem kutya, hanem farkas.'},
{x:'Die Wohnung ist hell.',y:'Sie liegt zentral.',use:'außerdem',de:'Die Wohnung ist hell, außerdem liegt sie zentral.',ok:['Die Wohnung ist hell. Außerdem liegt sie zentral.','Die Wohnung ist hell, sie liegt außerdem zentral.'],en:'The flat is bright, and it’s central as well.',hu:'A lakás világos, ráadásul központi helyen van.'},
{x:'Der Bus ist billig.',y:'Der Zug ist noch billiger.',use:'aber',de:'Der Bus ist billig, aber der Zug ist noch billiger.',en:'The bus is cheap, but the train is even cheaper.',hu:'A busz olcsó, de a vonat még olcsóbb.'},
{x:'Mein Koffer ist schwer.',y:'Dein Koffer ist genauso schwer.',use:'so … wie',de:'Mein Koffer ist so schwer wie dein Koffer.',ok:['Mein Koffer ist so schwer wie deiner.','Dein Koffer ist so schwer wie mein Koffer.','Dein Koffer ist so schwer wie meiner.','Mein Koffer ist genau so schwer wie dein Koffer.','Mein Koffer ist genau so schwer wie deiner.'],en:'My suitcase is as heavy as your suitcase.',hu:'Az én bőröndöm olyan nehéz, mint a te bőröndöd.'},
{x:'Lena ist 1,70 m groß.',y:'Tom ist 1,80 m groß.',use:'größer als',de:'Tom ist größer als Lena.',en:'Tom is taller than Lena.',hu:'Tom magasabb, mint Lena.'},
{x:'Wir fahren nicht heute.',y:'Wir fahren morgen.',use:'sondern',de:'Wir fahren nicht heute, sondern morgen.',ok:['Wir fahren nicht heute, sondern wir fahren morgen.'],en:'We’re not leaving today but tomorrow.',hu:'Nem ma megyünk, hanem holnap.'},
{x:'Sie kann singen.',y:'Sie spielt Gitarre.',use:'außerdem',de:'Sie kann singen, außerdem spielt sie Gitarre.',ok:['Sie kann singen. Außerdem spielt sie Gitarre.','Sie kann singen, und außerdem spielt sie Gitarre.','Sie kann singen, sie spielt außerdem Gitarre.'],en:'She can sing, and she plays the guitar as well.',hu:'Tud énekelni, ráadásul gitározik is. (nő)'},
{x:'Das Brot schmeckt gut.',y:'Es ist sehr hart.',use:'trotzdem',de:'Das Brot schmeckt gut, trotzdem ist es sehr hart.',ok:['Das Brot schmeckt gut. Trotzdem ist es sehr hart.','Das Brot ist sehr hart, trotzdem schmeckt es gut.','Das Brot schmeckt gut, es ist trotzdem sehr hart.'],en:'The bread tastes good, but it’s very hard all the same.',hu:'A kenyér finom, mégis nagyon kemény.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'This train is faster.',hu:'Ez a vonat gyorsabb.',de:'Dieser Zug ist schneller.',ok:['[Dieser/Der] Zug ist schneller.']},
{en:'You’re older than me.',hu:'Idősebb vagy nálam.',de:'Du bist älter als ich.',ok:['[Du bist/Sie sind] älter als ich [/bin].']},
{en:'He’s as tall as me.',hu:'Olyan magas, mint én. (férfi)',de:'Er ist so groß wie ich.',ok:['Er ist [so/genauso] groß wie ich.']},
{en:'Which cheese would you like? (polite)',hu:'Melyik sajtot kéri? (magázva)',de:'Welchen Käse möchten Sie?',ok:['Welchen Käse [möchten/wollen] Sie [/haben]?']},
{en:'This is the best restaurant in town.',hu:'Ez a város legjobb étterme.',de:'Das ist das beste Restaurant der Stadt.',ok:['Das ist das beste Restaurant [der Stadt/in der Stadt].']},
{en:'I like bread and butter best.',hu:'A vajas kenyeret szeretem a legjobban.',de:'Am liebsten esse ich Brot mit Butter.',ok:['Ich esse am liebsten Brot mit Butter.','Am liebsten esse ich Butterbrot.','Ich esse am liebsten Butterbrot.']},
{en:'That’s too expensive for me.',hu:'Ez nekem túl drága.',de:'Das ist mir zu teuer.',ok:['Das ist zu teuer für mich.']},
{en:'I’m satisfied with the flat.',hu:'Elégedett vagyok a lakással.',de:'Ich bin mit der Wohnung zufrieden.',ok:['Ich bin [mit der Wohnung zufrieden/zufrieden mit der Wohnung].']},
{en:'I’m feeling better today.',hu:'Ma jobban vagyok.',de:'Heute geht es mir besser.',ok:['Mir geht es heute besser.','Es geht mir heute besser.','Ich fühle mich heute besser.']},
{en:'How much did you spend?',hu:'Mennyit költöttél?',de:'Wie viel hast du ausgegeben?',ok:['Wie viel [Geld/] [hast du/haben Sie/habt ihr] ausgegeben?']},
{en:'The ice cream tastes of coffee.',hu:'Kávéíze van a fagylaltnak.',de:'Das Eis schmeckt nach Kaffee.'},
{en:'Can I try that?',hu:'Megkóstolhatom?',de:'Kann ich das probieren?',ok:['[Kann/Darf] ich [das/es/den/ihn/die/sie] probieren?']}
],
fromStory:[
{en:'Which one is better, then?',hu:'Hát melyik a jobb?',de:'Welches ist denn besser?'},
{en:'Who needs seven kilos of bread anyway?',hu:'Kinek kell hét kiló kenyér?',de:'Wer braucht schon sieben Kilo Brot?'},
{en:'Who’s hungry?',hu:'Ki éhes?',de:'Wer hat Hunger?'},
{en:'I’d just like to try some',hu:'Csak meg szeretném kóstolni',de:'Ich möchte nur probieren'},
{en:'Your bread is better than mine. (polite)',hu:'Az Ön kenyere jobb, mint az enyém.',de:'Ihr Brot ist besser als meins.'},
{en:'I’ve never seen a loaf like that.',hu:'Ilyen kenyeret még sosem láttam.',de:'So ein Brot habe ich noch nie gesehen.'}
],

/* ---------- Talk ---------- */
talk:{de:'Wo kaufst du ein? Vergleich zwei Läden oder zwei Restaurants. Welches ist besser, und warum?',en:'Where do you do your shopping? Compare two shops or two restaurants. Which one is better, and why?',hu:'Hol vásárolsz? Hasonlíts össze két üzletet vagy két éttermet! Melyik a jobb, és miért?',
steps:[
{name:{en:'The two places',hu:'A két hely'},say:['In meiner Straße gibt es … und …','Das eine ist …, das andere …']},
{name:{en:'Comparing',hu:'Összehasonlítás'},say:['… ist billiger als …','… ist nicht so … wie …']},
{name:{en:'The best thing',hu:'A legjobb dolog'},say:['Am besten schmeckt …','Dort gibt es den / die / das beste …']},
{name:{en:'Your choice',hu:'A választásod'},say:['Ich gehe lieber …, weil …','Außerdem …']}],
words:['größer als','so … wie','am besten','lieber','am liebsten','welcher','dieser','aber','sondern','außerdem','zufrieden mit'],
model:'In meiner Straße gibt es zwei Cafés. Das erste ist modern und hell, das zweite ist älter und viel kleiner. Im ersten ist der Kaffee so teuer wie ein Mittagessen, aber die Stühle sind weicher. Dieser Kaffee schmeckt nach Blumen, ich weiß nicht, warum. Im zweiten ist alles billiger, und die Kellnerin ist die freundlichste Frau der Stadt. Sie kennt nicht meinen Namen, sondern meinen Kuchen: „Hallo, Apfel mit Sahne!“ Außerdem darf man dort stundenlang sitzen. Am liebsten gehe ich morgens hin, weil es dann am ruhigsten ist. Ich vergleiche jede Woche beide Cafés, denn Vergleichen macht Spaß. Aber ich bin ehrlich: Mit dem kleinen bin ich zufriedener. Es riecht dort immer nach Sonntag.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Shop announcement',hu:'Áruházi közlemény'},setting:{en:'A supermarket has special offers.',hu:'Egy szupermarket akciókat hirdet.'},lines:[
{who:'Durchsage',de:'Liebe Kunden, heute ist alles billiger! Unser bester Käse kostet nur neunzig Cent, er ist aber auch der älteste. Bitte riechen Sie zuerst.',en:'Dear customers, today everything is cheaper! Our best cheese costs only ninety cents, but it’s also the oldest. Please smell it first. (polite)',hu:'Kedves vásárlóink, ma minden olcsóbb! A legjobb sajtunk csak kilencven cent, igaz, a legöregebb is. Kérjük, először szagolják meg.'},
{who:'Durchsage',de:'An der Kasse zwei geht es heute am schnellsten, denn dort sitzt Frau Blitz. An der Kasse fünf sitzt Herr Sommer. Er ist langsamer, aber er kennt die schönsten Geschichten.',en:'It’s fastest at till two today, because Ms Blitz is sitting there. Mr Sommer is at till five. He’s slower, but he knows the best stories.',hu:'A kettes pénztárnál ma a leggyorsabb, mert ott Blitz asszony ül. Az ötös pénztárnál Sommer úr ül. Ő lassabb, de ő tudja a legszebb történeteket.'},
{who:'Durchsage',de:'Und probieren Sie unsere neue Marmelade! Sie schmeckt nach Karotten und Zitrone. Kinder mögen sie nicht so gern, Kaninchen am liebsten.',en:'And try our new jam! It tastes of carrots and lemon. Children don’t like it that much, rabbits like it best. (polite)',hu:'És kóstolják meg az új lekvárunkat! Répa- és citromíze van. A gyerekek nem szeretik annyira, a nyulak viszont nagyon.'}],
questions:[
{q:'Warum ist der Käse so billig?',en:'Why is the cheese so cheap?',hu:'Miért olyan olcsó a sajt?',options:['Er ist klein.','Er ist alt.','Er ist aus der Schweiz.'],a:1},
{q:'Wo geht es am schnellsten?',en:'Where is it fastest?',hu:'Hol a leggyorsabb?',options:['An der Kasse zwei','An der Kasse fünf','An der Käsetheke'],a:0},
{q:'Wonach schmeckt die Marmelade?',en:'What does the jam taste of?',hu:'Milyen ízű a lekvár?',options:['Nach Zwiebeln','Nach Käse','Nach Karotten'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Aunt Gerda calls after a competition.',hu:'Gerda néni egy verseny után telefonál.'},lines:[
{who:'Tante Gerda',de:'Hallo Anton, hier ist deine Tante Gerda. Ich habe gestern am Kuchenwettbewerb teilgenommen, und stell dir vor: Ich bin Zweite geworden!',en:'Hello Anton, this is your aunt Gerda. I took part in the cake competition yesterday, and just imagine: I came second!',hu:'Szia, Anton, itt Gerda nénikéd. Tegnap részt vettem a süteményversenyen, és képzeld: második lettem!'},
{who:'Tante Gerda',de:'Der erste Preis ist an Frau Moll gegangen. Ihr Kuchen war höher als meiner, aber meiner war süßer. Der Bürgermeister hat drei Stücke gegessen, von meinem!',en:'First prize went to Ms Moll. Her cake was higher than mine, but mine was sweeter. The mayor ate three pieces, of mine!',hu:'Az első díjat Moll asszony kapta. Az ő süteménye magasabb volt, mint az enyém, de az enyém édesebb. A polgármester három szeletet evett, az enyémből!'},
{who:'Tante Gerda',de:'Nächstes Jahr backe ich den größten Kuchen der Welt. Hast du noch die alte Badewanne im Keller? Die brauche ich als Schüssel.',en:'Next year I’m going to bake the biggest cake in the world. Do you still have the old bathtub in the cellar? I need it as a bowl.',hu:'Jövőre én sütöm a világ legnagyobb süteményét. Megvan még a pincében a régi fürdőkád? Az kell tálnak.'}],
questions:[
{q:'Welchen Platz hat Tante Gerda bekommen?',en:'Which place did Aunt Gerda get?',hu:'Hányadik lett Gerda néni?',options:['Den ersten','Den zweiten','Den dritten'],a:1},
{q:'Wie war der Kuchen von Frau Moll?',en:'What was Ms Moll’s cake like?',hu:'Milyen volt Moll asszony süteménye?',options:['Höher','Süßer','Kleiner'],a:0},
{q:'Was möchte Gerda von Anton haben?',en:'What would Gerda like from Anton?',hu:'Mit kér Gerda Antontól?',options:['Ein Rezept','Einen Ofen','Eine Badewanne'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'A customer at the cheese counter.',hu:'Egy vevő a sajtpultnál.'},lines:[
{who:'Verkäufer',de:'Guten Tag! Welchen Käse möchten Sie?',en:'Hello! Which cheese would you like? (polite)',hu:'Jó napot! Melyik sajtot kéri? (magázva)'},
{who:'Kundin',de:'Welcher ist denn der mildeste?',en:'Which one is the mildest?',hu:'Melyik a legenyhébb?'},
{who:'Verkäufer',de:'Dieser hier. Er schmeckt nach Milch und Gras.',en:'This one here. It tastes of milk and grass.',hu:'Ez itt. Tej- és fűíze van.'},
{who:'Kundin',de:'Und dieser dunkle dort? Er sieht älter aus als ich.',en:'And that dark one there? It looks older than me.',hu:'És az a sötét ott? Idősebbnek látszik nálam.'},
{who:'Verkäufer',de:'Das ist unser stärkster. Probieren Sie! Aber bitte langsam kauen.',en:'That’s our strongest. Try it! But please chew slowly. (polite)',hu:'Az a legerősebb sajtunk. Kóstolja meg! De kérem, lassan rágja.'},
{who:'Kundin',de:'Oh! Das ist ja so stark wie mein Mann nach dem Sport.',en:'Oh! That’s as strong as my husband after sport.',hu:'Hű! Ez olyan erős, mint a férjem edzés után.'},
{who:'Verkäufer',de:'Nehmen Sie also lieber den milden?',en:'So would you rather take the mild one? (polite)',hu:'Akkor inkább az enyhét kéri?'},
{who:'Kundin',de:'Nein, den starken. Dann merkt niemand den Unterschied.',en:'No, the strong one. Then nobody will notice the difference.',hu:'Nem, az erőset. Akkor senki sem veszi észre a különbséget.'}],
questions:[
{q:'Wie schmeckt der erste Käse?',en:'What does the first cheese taste like?',hu:'Milyen ízű az első sajt?',options:['Nach Gras','Nach Salz','Nach Zitrone'],a:0},
{q:'Was soll die Kundin langsam machen?',en:'What should the customer do slowly?',hu:'Mit csináljon lassan a vevő?',options:['Riechen','Zahlen','Kauen'],a:2},
{q:'Welchen Käse kauft sie?',en:'Which cheese does she buy?',hu:'Melyik sajtot veszi meg?',options:['Den milden','Den starken','Keinen'],a:1}]},
{kind:{en:'Radio report',hu:'Rádiós tudósítás'},setting:{en:'A reporter visits a vegetable market.',hu:'Egy riporter meglátogat egy zöldségpiacot.'},lines:[
{who:'Reporter',de:'Ich stehe heute vor dem Rathaus, auf dem größten Zwiebelmarkt im Land. Hier riecht es stärker als in jeder Küche, und die meisten Leute weinen. Trotzdem sind alle sehr zufrieden.',en:'Today I’m standing in front of the town hall, at the biggest onion market in the country. It smells stronger here than in any kitchen, and most people are crying. All the same, everybody is very happy.',hu:'Ma a városháza előtt állok, az ország legnagyobb hagymapiacán. Itt erősebb a szag, mint bármelyik konyhában, és a legtöbb ember sír. Mégis mindenki nagyon elégedett.'},
{who:'Reporter',de:'Die schwerste Zwiebel kommt aus einem kleinen Garten. Sie ist so groß wie ein Fußball und kostet mehr als mein Fahrrad.',en:'The heaviest onion comes from a small garden. It’s as big as a football and costs more than my bike.',hu:'A legnehezebb hagyma egy kis kertből való. Olyan nagy, mint egy focilabda, és többe kerül, mint a biciklim.'},
{who:'Reporter',de:'Der Bürgermeister wollte eine kurze Rede halten. Nach drei Wörtern musste auch er weinen. Es war seine kürzeste Rede und, sagen die Leute, seine beste.',en:'The mayor wanted to make a short speech. After three words he had to cry, too. It was his shortest speech and, people say, his best.',hu:'A polgármester rövid beszédet akart mondani. Három szó után ő is sírni kezdett. Ez volt a legrövidebb beszéde, és az emberek szerint a legjobb is.'}],
questions:[
{q:'Wo ist der Markt?',en:'Where is the market?',hu:'Hol van a piac?',options:['Vor dem Bahnhof','In einem Garten','Vor dem Rathaus'],a:2},
{q:'Wie groß ist die schwerste Zwiebel?',en:'How big is the heaviest onion?',hu:'Mekkora a legnehezebb hagyma?',options:['So groß wie ein Ei','So groß wie ein Fußball','So groß wie ein Fahrrad'],a:1},
{q:'Wie war die Rede?',en:'What was the speech like?',hu:'Milyen volt a beszéd?',options:['Sehr kurz','Sehr lang','Sehr langweilig'],a:0}]}
],
dictation:[
{de:'Mein Frühstück war größer als dein Mittagessen.',en:'My breakfast was bigger than your lunch.',hu:'Az én reggelim nagyobb volt, mint a te ebéded.'},
{de:'Diese Marmelade schmeckt nach Sommer.',en:'This jam tastes of summer.',hu:'Ennek a lekvárnak nyáríze van.'},
{de:'Am schnellsten fährt der letzte Bus.',en:'The last bus goes fastest.',hu:'Az utolsó busz megy a leggyorsabban.'},
{de:'Der neue Laden ist nicht so teuer wie der alte.',en:'The new shop isn’t as expensive as the old one.',hu:'Az új üzlet nem olyan drága, mint a régi.'},
{de:'Welchen Preis hast du denn bekommen?',en:'Which prize did you get, then?',hu:'Hát melyik díjat kaptad?'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Compare two people in your family.',hu:'Hasonlíts össze két embert a családodból!'},words:['langsam','freundlich','billig','teuer','aussuchen','das Frühstück'],model:'Mein Bruder ist älter als ich, aber ich bin größer. Er ist sehr freundlich und so langsam wie eine Schnecke. Sein Frühstück dauert zwei Stunden. Im Laden sucht er immer das billigste Brot aus, ich kaufe lieber das teure. Am liebsten sitzen wir zusammen in der Küche und streiten: Wer von uns ist der Schönste? Unsere Mutter sagt nichts.'},
{task:{en:'Write a review of a shop or a café.',hu:'Írj véleményt egy üzletről vagy kávézóról!'},words:['der Laden','frisch','schmecken nach','die Kasse','zufrieden sein mit','riechen'],model:'Dieser Laden ist der schönste in der ganzen Straße. Das Brot ist immer frisch, und es riecht schon an der Tür nach Kaffee. Der Apfelkuchen schmeckt nach Zimt, genau wie bei meiner Oma. Nur an der Kasse muss man manchmal warten, weil die Verkäuferin so gern erzählt. Ich bin sehr zufrieden mit allem und gebe fünf Sterne.'},
{task:{en:'Your town has a competition. Which one? Who takes part, and who wins?',hu:'A városodban verseny van. Milyen? Ki vesz részt rajta, és ki nyer?'},words:['der Bürgermeister','teilnehmen an','der Preis','der Käse','mitmachen','der Meter'],model:'In unserer Stadt gibt es jedes Jahr ein Käserennen. Der Käse rollt den Berg hinunter, hundert Meter weit, und alle laufen hinterher. Letztes Jahr hat auch der Bürgermeister an dem Rennen teilgenommen. Er war am langsamsten, aber am lautesten. Der erste Preis ist natürlich der Käse. Dieses Jahr möchte ich auch mitmachen, denn ich habe Hunger.'}
]
});
