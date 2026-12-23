/* ==========================================================================
   Chapter 17, level A2: Der Papagei schweigt (The parrot is silent)
   Grammar: reflexive verbs (ich fühle mich, du fühlst dich, er fühlt sich); giving
   advice with du solltest; wenn with the verb at the end. Verbs with extra words:
   sich kümmern um, sich ärgern über, sich Sorgen machen um, verzichten auf …
   Listening: a doctor on the radio, a voicemail from a worried mother, two friends
   after a football match, a relaxation course; dictation.
   Content only; the page is ch17.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch17',n:17,level:'A2',
title:'Der Papagei schweigt',
titles:{en:'The parrot is silent',hu:'A papagáj hallgat'},
blurb:{en:'The parrot hasn’t said a word for three days. Everybody comes with good advice, and everybody really means somebody else: themselves.',hu:'A papagáj három napja egy szót sem szól. Mindenki jó tanáccsal érkezik, és valójában mindenki valaki másra gondol: saját magára.'},
names:['Lili','Emil','Jonas','Brandt','Sonntag','Lauch'],

/* ---------- Story ---------- */
pages:
[
["Es war Juni, und im Haus war etwas anders als sonst. Am Mittwoch hat Herr Lauch endlich gemerkt, was es war.",
"„Der Papagei schweigt!“, hat er im Treppenhaus gerufen. „Seit drei Tagen! Kein Wort, kein Lied, nicht einmal ‚Bitte wenden‘!“",
"Alle haben sich Sorgen um ihn gemacht und sind nach der Arbeit vorbeigekommen. Der Papagei hat in seinem Käfig gesessen und aus dem Fenster gesehen. Er hatte keinen Appetit, nicht einmal auf Kekse.",
"Zuerst war Jonas da. „Du siehst müde aus“, hat er gesagt. „Du solltest mehr schlafen. Wenn man jede Nacht bis drei Uhr am Computer sitzt, wird man krank.“ Dann hat er kurz nachgedacht. „Also, ich meine natürlich dich.“",
"Danach ist Frau Sonntag mit einem Korb voll Wäsche gekommen. „Du solltest nicht immer alles allein machen“, hat sie gesagt. „Man kann sich nicht um die Arbeit, um drei Kinder und um die Wäsche kümmern. Wenn du Hilfe brauchst, musst du es sagen!“",
"„Er hat doch gar keine Wäsche“, hat Emil gesagt.",
"Seine Mutter hat sich auf einen Stuhl gesetzt. „Nein“, hat sie leise gesagt. „Er nicht.“",
"Frau Brandt hat Kamillentee gebracht. „Du ärgerst dich zu viel“, hat sie dem Papagei erklärt. „Über die Fahrräder im Flur, über die Schuhe auf der Treppe, über alles! Das ist schlecht für das Herz. Wenn du wütend bist, solltest du tief atmen und bis zehn zählen.“ Sie hat selbst tief geatmet und langsam bis zehn gezählt. „Oh“, hat sie überrascht gesagt. „Ich fühle mich schon besser.“",
"Zum Schluss hat Herr Lauch die Tierärztin geholt. Sie hat den Papagei lange untersucht: die Augen, die Flügel, den Bauch. „Er ist gesund“, hat sie gesagt. „Aber er sollte auf Zucker verzichten und sich mehr bewegen. Wenn man immer nur sitzt, wird man traurig.“ Dann hat sie ihren dritten Keks gegessen und ist mit dem Auto nach Hause gefahren. Sie wohnt auf der anderen Straßenseite."],
["Am Donnerstag war es im Haus sehr ruhig. Jonas hat schon um zehn geschlafen. Herr Sonntag hat die Wäsche aufgehängt, und Frau Sonntag hat sich ausgeruht, eine ganze Stunde lang. Frau Brandt hat im Flur ein Fahrrad gesehen, bis zehn gezählt und ist einfach weitergegangen. Die Tierärztin ist zu Fuß vorbeigekommen. Nur dem Papagei ging es nicht besser.",
"Am Abend hat sich Lili zu ihm gesetzt. Sie hatte keinen Rat mehr, sie war nur müde.",
"„Ich weiß auch nicht, was du hast“, hat sie gesagt. „Aber ich verstehe dich. Manchmal vermisse ich meine Mutter so sehr, dass mir der Bauch wehtut. Das habe ich noch niemandem gesagt. Alle denken, dass ich immer fröhlich bin.“",
"Der Papagei ist langsam zu ihr gekommen und hat seinen Kopf an ihre Hand gelegt. So haben sie zusammen am offenen Fenster gesessen, und es ist langsam dunkel geworden. Die Uhr im Wohnzimmer hat zehnmal geschlagen.",
"„Hörst du das?“, hat Herr Lauch gefragt.",
"„Ich höre nichts“, hat Lili gesagt.",
"„Genau! Jeden Abend um zehn hat jemand im Haus Klavier gespielt. Seit Sonntag ist es still.“",
"Sie haben sich angesehen. Wer im Haus hatte ein Klavier? Niemand wusste es.",
"Da hat Lili einen kleinen Kuchen auf einen Teller gelegt und einen Zettel dazu geschrieben: „Wir vermissen Ihre Musik. Wenn Sie etwas brauchen, kommen Sie vorbei. Ihre Nachbarn.“ Den Teller hat sie ganz oben auf die Treppe gestellt. Am nächsten Morgen war er leer und sauber.",
"Am Freitag um zehn haben alle am Fenster gewartet. Zuerst ist nur ein Ton gekommen, dann noch einer. Es war das alte Lied, aber sehr langsam und nur mit einer Hand. Kurz vor dem Ende hat es aufgehört.",
"„Der Schluss fehlt“, hat Emil geflüstert.",
"Lange war es still. Dann hat sich der Papagei geschüttelt und tief geatmet.",
"„Du solltest mehr schlafen“, hat er gesagt.",
"Seit diesem Abend gibt er allen im Haus Ratschläge. „Ruh dich aus!“, ruft er, wenn Frau Sonntag die Treppe hinaufläuft. „Bis zehn zählen!“, ruft er, wenn Frau Brandt ein Fahrrad sieht. Und wenn Lili müde von der Arbeit kommt, sagt er ganz leise: „Ruf deine Mutter an!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Juni":["June","június"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"gemerkt":["noticed","észrevett"],"Papagei":["parrot","papagáj"],"schweigt":["(schweigen) says nothing","(schweigen) hallgat, nem szól"],"Treppenhaus":["stairwell","lépcsőház"],"gerufen":["(rufen) called, shouted","(rufen) kiáltott"],"Lied":["song","dal"],"wenden":["turn round","visszafordulni"],"Sorgen":["worries","gondok"],
"vorbeigekommen":["(vorbeikommen) dropped in","(vorbeikommen) benézett"],"Käfig":["cage","kalitka"],"gesessen":["(sitzen) sat","(sitzen) ült"],"Appetit":["appetite","étvágy"],"Kekse":["biscuits","keksz"],"Jonas":["Jonas","Jonas"],"siehst":["(aussehen) look","(aussehen) látszol"],"müde":["tired","fáradt"],"solltest":["should","kellene"],"schlafen":["(to) sleep","aludni"],
"Computer":["computer","számítógép"],"krank":["ill","beteg"],"nachgedacht":["(nachdenken) thought","(nachdenken) gondolkodott"],"Korb":["basket","kosár"],"Wäsche":["washing, laundry","mosás, szennyes"],"kümmern":["(sich kümmern um) look after","(sich kümmern um) gondoskodni valamiről"],"Hilfe":["help","segítség"],"brauchst":["need","kell (neked)"],"gar":["(gar keine) no … at all","(gar keine) egyáltalán nincs"],"Emil":["Emil","Emil"],
"gesetzt":["(sich setzen) sat down","(sich setzen) leült"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"Kamillentee":["camomile tea","kamillatea"],"ärgerst":["(sich ärgern über) get annoyed at","(sich ärgern über) bosszankodsz valamin"],"erklärt":["explained","elmagyarázta"],"Fahrräder":["bikes","biciklik"],"Flur":["corridor","folyosó"],"Schuhe":["shoes","cipők"],"Treppe":["stairs","lépcső"],"Herz":["heart","szív"],
"wütend":["furious, angry","dühös"],"tief":["deeply","mélyen"],"atmen":["breathe","lélegezni"],"zählen":["count","számolni"],"geatmet":["(atmen) breathed","(atmen) lélegzett"],"gezählt":["(zählen) counted","(zählen) megszámolt"],"Oh":["oh","ó"],"überrascht":["surprised","meglepett"],"fühle":["(sich fühlen) feel","(sich fühlen) érzem magam"],"Schluss":["the end","vége"],
"Tierärztin":["vet","állatorvos"],"geholt":["(holen) fetched","(holen) odahozott"],"untersucht":["(untersuchen) examined","(untersuchen) megvizsgált"],"Flügel":["wings","szárnyak"],"Bauch":["tummy, stomach","has"],"gesund":["well, healthy","egészséges"],"Zucker":["sugar","cukor"],"verzichten":["(verzichten auf) do without","(verzichten auf) lemondani róla"],"bewegen":["(sich bewegen) move, get exercise","(sich bewegen) mozogni"],"traurig":["sad(ly)","szomorú(an)"],
"Keks":["biscuit","keksz"],"gegessen":["eaten","evett"],"Auto":["car","autó"],"wohnt":["lives","lakik"],"Straßenseite":["side of the street","utcaoldal"],"ruhig":["calm","nyugodt"],"geschlafen":["(schlafen) slept","(schlafen) aludt"],"aufgehängt":["(aufhängen) hung up","(aufhängen) kiteregetett"],"ausgeruht":["(sich ausruhen) rested","(sich ausruhen) pihent"],"Fahrrad":["bicycle","kerékpár"],
"weitergegangen":["(weitergehen) walked on","(weitergehen) továbbment"],"Fuß":["foot","láb(fej)"],"Lili":["Lili","Lili"],"Rat":["(piece of) advice","tanács"],"verstehe":["understand","értem, értelek"],"vermisse":["miss","hiányzik (nekem)"],"wehtut":["(wehtun) hurts","(wehtun) fáj"],"fröhlich":["cheerfully","vidáman"],"gelegt":["(legen) put, laid","(legen) fektette, tette"],"offenen":["open","nyitott"],
"dunkel":["dark","sötét"],"Wohnzimmer":["living room","nappali"],"zehnmal":["ten times","tízszer"],"geschlagen":["(schlagen) struck","(schlagen) ütött"],"Hörst":["(do you) hear","hallod"],"höre":["hear","hallok"],"Klavier":["piano","zongora"],"gespielt":["played","játszotta"],"still":["quiet","csend"],"angesehen":["(ansehen) looked at","(ansehen) ránézett"],
"Kuchen":["cake","sütemény"],"Teller":["plates","tányér"],"Zettel":["note, slip of paper","cédula"],"vermissen":["miss","hiányzik (nekünk)"],"Musik":["music","zene"],"vorbei":["(vorbeikommen) drop in","(vorbeikommen) benézni"],"Nachbarn":["neighbours","szomszédok"],"sauber":["clean","tiszta"],"gewartet":["waited","várt"],"Ton":["sound","hang"],
"aufgehört":["(aufhören mit) stopped","(aufhören mit) abbahagyta"],"fehlt":["is missing","hiányzik"],"geflüstert":["whispered","suttogta"],"geschüttelt":["(sich schütteln) shaken itself","(sich schütteln) megrázta magát"],"Ratschläge":["pieces of advice","tanácsok"],"Ruh":["(sich ausruhen) rest","(sich ausruhen) pihenj"],"ruft":["calls, shouts","kiáltja"],"hinaufläuft":["(hinauflaufen) runs up","(hinauflaufen) felszalad"],"ruf":["(ruf … an) call","(ruf … an) hívj fel"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Body and health',hu:'Test és egészség'},words:[
{de:'das Herz',en:'the heart',hu:'szív'},
{de:'der Bauch',en:'the tummy, stomach',hu:'has'},
{de:'der Flügel',en:'the wing',hu:'szárny'},
{de:'der Appetit',en:'the appetite',hu:'étvágy'},
{de:'die Tierärztin',en:'the vet (woman)',hu:'állatorvos (nő)'},
{de:'das Auge',en:'the eye',hu:'szem',forms:['Augen']},
{de:'der Rat',en:'the (piece of) advice',hu:'tanács',note:{en:'The plural is die Ratschläge.',hu:'Többes száma: die Ratschläge.'}},
{de:'der Tee',en:'the tea',hu:'tea',forms:['Kamillentee']}]},
{name:{en:'Things at home',hu:'Dolgok otthon'},words:[
{de:'die Wäsche',en:'the washing, laundry',hu:'mosás, szennyes'},
{de:'der Korb',en:'the basket',hu:'kosár'},
{de:'der Computer',en:'the computer',hu:'számítógép'},
{de:'das Fahrrad',en:'the bike',hu:'bicikli',ok:['das Rad'],forms:['Fahrräder']},
{de:'der Schuh',en:'the shoe',hu:'cipő',forms:['Schuhe']},
{de:'der Ton',en:'the sound, note',hu:'hang'},
{de:'der Teller',en:'the plate',hu:'tányér'},
{de:'der Schluss',en:'the end',hu:'vége valaminek',ok:['das Ende']}]},
{name:{en:'Verbs with extra words',hu:'Igék plusz szóval'},words:[
{de:'sich kümmern um',en:'to look after',hu:'gondoskodni valakiről, valamiről',c:'Akk',forms:['kümmern','kümmert']},
{de:'sich ärgern über',en:'to get annoyed at',hu:'bosszankodni valamin',c:'Akk',forms:['ärgerst','ärgern']},
{de:'sich ausruhen',en:'to rest',hu:'pihenni',sep:'aus',forms:['ausgeruht','Ruh dich aus']},
{de:'sich Sorgen machen um',en:'to worry about',hu:'aggódni valakiért',c:'Akk',forms:['Sorgen um ihn gemacht','Sorgen'],note:{en:'With the Dativ: ich mache mir Sorgen, du machst dir Sorgen.',hu:'Dativval: ich mache mir Sorgen, du machst dir Sorgen.'}},
{de:'vorbeikommen',en:'to drop in',hu:'benézni valakihez',sep:'vorbei',forms:['vorbeigekommen']},
{de:'verzichten auf',en:'to do without',hu:'lemondani valamiről',c:'Akk',forms:['verzichten']},
{de:'sich setzen',en:'to sit down',hu:'leülni',forms:['gesetzt']},
{de:'anrufen',en:'to call, phone',hu:'felhívni (telefonon)',sep:'an',forms:['Ruf deine Mutter an','angerufen'],note:{en:'With the Akkusativ: Ich rufe dich an.',hu:'Akkusativval: Ich rufe dich an.'}}]},
{name:{en:'How you are',hu:'Hogy vagy?'},words:[
{de:'sich fühlen',en:'to feel',hu:'érezni magát',forms:['fühle','fühlt']},
{de:'sich bewegen',en:'to move, get some exercise',hu:'mozogni',forms:['bewegen','bewegt']},
{de:'vermissen',en:'to miss (somebody)',hu:'hiányolni valakit',forms:['vermisse']},
{de:'schweigen',en:'to say nothing, be silent',hu:'hallgatni, nem szólni',forms:['schweigt']},
{de:'untersuchen',en:'to examine',hu:'megvizsgálni',forms:['untersucht']},
{de:'wehtun',en:'to hurt',hu:'fájni',sep:'weh',forms:['wehtut','tut mir der Rücken weh']},
{de:'merken',en:'to notice',hu:'észrevenni',forms:['gemerkt']},
{de:'atmen',en:'to breathe',hu:'lélegezni',forms:['geatmet']}]},
{name:{en:'Feelings, and one small word',hu:'Érzések, és egy kis szó'},words:[
{de:'wenn',en:'if, when(ever)',hu:'ha, amikor'},
{de:'wütend',en:'furious, angry',hu:'dühös'},
{de:'gesund',en:'healthy',hu:'egészséges'},
{de:'müde',en:'tired',hu:'fáradt'},
{de:'fröhlich',en:'cheerful',hu:'vidám'},
{de:'ruhig',en:'calm, quiet',hu:'nyugodt, csendes'},
{de:'sauber',en:'clean',hu:'tiszta'},
{de:'überrascht',en:'surprised',hu:'meglepett'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Reflexive verbs: mich, dich, sich',hu:'Visszaható igék: mich, dich, sich'},
targets:['Du ärgerst dich zu viel','Ich fühle mich schon besser','Er sollte auf Zucker verzichten und sich mehr bewegen','Frau Sonntag hat sich ausgeruht','hat sich Lili zu ihm gesetzt','Ruh dich aus','Seine Mutter hat sich auf einen Stuhl gesetzt'],
text:{en:'With some verbs German adds a small “myself”, even where English says nothing: Ich fühle mich gut (I feel fine), Setz dich! (Sit down!). mich goes with ich, dich with du, uns with wir, euch with ihr; er, sie, es and polite Sie all take sich. In a main clause it comes right after the verb. With Sorgen it’s the Dativ: Ich mache mir Sorgen.',hu:'Néhány igéhez a német hozzáteszi a kis „magam” szót, sokszor ott is, ahol a magyarban -kodik, -ul, -ül végződés van: Ich ärgere mich (bosszankodom), Setz dich! (Ülj le!). Az ich mellett mich, a du mellett dich, a wir mellett uns, az ihr mellett euch áll; az er, sie, es és a magázó Sie mind sich. Főmondatban közvetlenül az ige után jön. A Sorgen mellett Dativ kell: Ich mache mir Sorgen.'},
table:[['','Akkusativ','Dativ (Sorgen)'],['ich','ich fühle *mich*','ich mache *mir* Sorgen'],['du','du fühlst *dich*','du machst *dir* Sorgen'],['er, sie, es','er fühlt *sich*','sie macht *sich* Sorgen'],['wir','wir fühlen *uns*','wir machen *uns* Sorgen'],['ihr','ihr fühlt *euch*','ihr macht *euch* Sorgen'],['sie, Sie','sie fühlen *sich*','sie machen *sich* Sorgen']],
examples:[{de:'Ich freue mich auf das Wochenende.',en:'I’m looking forward to the weekend.',hu:'Örülök a hétvégének.'},{de:'Setzt euch, das Essen ist fertig!',en:'Sit down, you two, the food’s ready!',hu:'Üljetek le, kész az étel!'},{de:'Habt ihr euch gut ausgeruht?',en:'Did you two have a good rest?',hu:'Jól kipihentétek magatokat?'}],
drill:[{en:'I don’t feel well today.',hu:'Ma nem érzem jól magam.',de:'Ich fühle ___ heute nicht gut.',a:'mich'},
{en:'Why are you annoyed at the rain?',hu:'Miért bosszankodsz az eső miatt?',de:'Warum ärgerst du ___ über den Regen?',a:'dich'},
{en:'My grandma gets a lot of exercise, she likes dancing.',hu:'A nagymamám sokat mozog, szeret táncolni.',de:'Meine Oma bewegt ___ viel, sie tanzt gern.',a:'sich'},
{en:'We sat down at the table.',hu:'Leültünk az asztalhoz.',de:'Wir haben ___ an den Tisch gesetzt.',a:'uns'},
{en:'I’m worried about my brother.',hu:'Aggódom a bátyámért.',de:'Ich mache ___ Sorgen um meinen Bruder.',a:'mir'}]},
{title:{en:'Giving advice: du solltest',hu:'Tanácsot adni: du solltest'},
targets:['Du solltest mehr schlafen','Du solltest nicht immer alles allein machen','solltest du tief atmen und bis zehn zählen','er sollte auf Zucker verzichten'],
text:{en:'du solltest is friendly advice: “you should”. It isn’t an order (du musst) and not what somebody else wants (du sollst). The second verb goes to the end in its basic form. ich and er are the same: ich sollte, er sollte. To be softer still, start with vielleicht: Vielleicht solltest du mal schlafen.',hu:'A du solltest barátságos tanács: „-nod kellene”. Nem parancs (du musst), és nem az, amit más akar tőled (du sollst). A második ige alapalakban a végén áll. Az ich és az er alakja egyforma: ich sollte, er sollte. Még lágyabb, ha vielleicht szóval kezded: Vielleicht solltest du mal schlafen.'},
table:[['','sollte','…','verb'],['Ich','soll*te*','früher','*aufstehen*.'],['Du','soll*test*','weniger Kaffee','*trinken*.'],['Er','soll*te*','zum Arzt','*gehen*.'],['Wir','soll*ten*','jetzt nach Hause','*fahren*.'],['Ihr','soll*tet*','eine Pause','*machen*.'],['Sie','soll*ten*','das nicht','*essen*!']],
examples:[{de:'Du siehst müde aus, du solltest dich ausruhen.',en:'You look tired, you should have a rest.',hu:'Fáradtnak látszol, pihenned kellene.'},{de:'Ihr solltet eure Eltern öfter besuchen.',en:'You two should visit your parents more often.',hu:'Gyakrabban kellene meglátogatnotok a szüleiteket.'},{de:'Sollten wir vielleicht ein Taxi nehmen?',en:'Should we take a taxi, perhaps?',hu:'Esetleg taxival kellene mennünk?'}],
drill:[{en:'You should drink more water.',hu:'Több vizet kellene innod.',de:'Du ___ mehr Wasser trinken.',a:'solltest'},
{en:'He shouldn’t drive so fast.',hu:'Nem kellene ilyen gyorsan vezetnie. (férfi)',de:'Er ___ nicht so schnell fahren.',a:'sollte'},
{en:'You two really should be quieter.',hu:'Tényleg halkabbnak kellene lennetek.',de:'Ihr ___ wirklich leiser sein.',a:'solltet'},
{en:'You should talk to a doctor, Mr Moser. (polite)',hu:'Beszélnie kellene egy orvossal, Moser úr. (magázva)',de:'Sie ___ mit einem Arzt sprechen, Herr Moser.',a:'sollten'},
{en:'What do you think, should I call him?',hu:'Mit gondolsz, fel kellene hívnom? (férfit)',de:'Was meinst du, ___ ich ihn anrufen?',a:'sollte',ok:['soll']}]},
{title:{en:'wenn: if and whenever',hu:'wenn: ha és amikor'},
targets:['Wenn man jede Nacht bis drei Uhr am Computer sitzt, wird man krank','Wenn du Hilfe brauchst, musst du es sagen','Wenn man immer nur sitzt, wird man traurig','Wenn Sie etwas brauchen, kommen Sie vorbei','wenn Lili müde von der Arbeit kommt, sagt er ganz leise'],
text:{en:'wenn is both “if” and “whenever”. It works like weil: comma, and the verb goes to the end. If the wenn part comes first, the main part starts with its verb: Wenn es regnet, bleibe ich hier. So two verbs meet at the comma. You may put dann in between: Wenn es regnet, dann bleibe ich hier.',hu:'A wenn egyszerre „ha” és „amikor, valahányszor”. Úgy működik, mint a weil: vessző, és az ige a végére kerül. Ha a wenn-es rész áll elöl, a főmondat az igével kezdődik: Wenn es regnet, bleibe ich hier. A vesszőnél tehát két ige találkozik. Közéjük tehetsz egy dann szót: Wenn es regnet, dann bleibe ich hier.'},
table:[['wenn …','verb,','verb','…'],['Wenn ich müde','*bin*,','*trinke*','ich Kaffee.'],['Wenn du Zeit','*hast*,','*komm*','vorbei!'],['Wenn es kalt','*ist*,','*tut*','mir das Knie weh.']],
examples:[{de:'Wenn ich Zeit habe, lese ich gern.',en:'When I have time, I like reading.',hu:'Ha van időm, szívesen olvasok.'},{de:'Ruf mich an, wenn du zu Hause bist!',en:'Call me when you’re home!',hu:'Hívj fel, ha otthon vagy!'},{de:'Wenn das Baby schläft, müssen alle leise sein.',en:'When the baby’s asleep, everybody has to be quiet.',hu:'Ha alszik a baba, mindenkinek csendben kell lennie.'}],
drill:[{en:'If it rains, I take the bus.',hu:'Ha esik, busszal megyek.',de:'Wenn es ___ (regnen), nehme ich den Bus.',a:'regnet'},
{en:'I’ll gladly help you if you want.',hu:'Szívesen segítek, ha akarod.',de:'Ich helfe dir gern, ___ du willst.',a:'wenn'},
{en:'If you’re hungry, make yourself a sandwich!',hu:'Ha éhes vagy, csinálj magadnak egy szendvicset!',de:'Wenn du Hunger ___, mach dir ein Brot!',a:'hast'},
{en:'When she has time, she visits her grandma.',hu:'Ha van ideje, meglátogatja a nagymamáját. (nő)',de:'Wenn sie Zeit hat, ___ sie ihre Oma. (besuchen)',a:'besucht'},
{en:'What do you do when you can’t sleep?',hu:'Mit csinálsz, ha nem tudsz aludni?',de:'Was machst du, wenn du nicht schlafen ___ (können)?',a:'kannst'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the doctor’s',hu:'Az orvosnál'},lines:[
{who:'Ärztin',de:'Guten Tag, Herr Vogel. Wie fühlen Sie sich?',en:'Hello, Mr Vogel. How do you feel? (polite)',hu:'Jó napot, Vogel úr! Hogy érzi magát? (magázva)'},
{who:'Herr Vogel',de:'Schlecht. Wenn ich den Arm hebe, tut er weh.',en:'Bad. When I lift my arm, it hurts.',hu:'Rosszul. Ha felemelem a karomat, fáj.'},
{who:'Ärztin',de:'Dann sollten Sie ihn nicht heben.',en:'Then you shouldn’t lift it. (polite)',hu:'Akkor nem kellene felemelnie.'},
{who:'Herr Vogel',de:'Aber ich muss! Ich bin Kellner.',en:'But I have to! I’m a waiter.',hu:'De muszáj! Pincér vagyok.'},
{who:'Ärztin',de:'Haben Sie sich in letzter Zeit über etwas geärgert?',en:'Have you been annoyed at something lately? (polite)',hu:'Bosszankodott mostanában valamin?'},
{who:'Herr Vogel',de:'Nur über meine Gäste. Und über das Wetter. Und über meinen Arm.',en:'Only at my guests. And at the weather. And at my arm.',hu:'Csak a vendégeimen. Meg az időjáráson. Meg a karomon.'},
{who:'Ärztin',de:'Sie sollten sich ausruhen. Zwei Wochen lang, ohne Teller.',en:'You should have a rest. For two weeks, without plates. (polite)',hu:'Pihennie kellene. Két hétig, tányérok nélkül.'}]},
{title:{en:'A tired friend',hu:'Egy fáradt barát'},lines:[
{who:'Svenja',de:'Du siehst müde aus. Was ist los?',en:'You look tired. What’s wrong?',hu:'Fáradtnak látszol. Mi a baj?'},
{who:'Malte',de:'Ich kann nicht schlafen. Wenn ich mich ins Bett lege, denke ich an die Arbeit.',en:'I can’t sleep. When I lie down in bed, I think of work.',hu:'Nem tudok aludni. Ha lefekszem az ágyba, a munkára gondolok.'},
{who:'Svenja',de:'Du solltest abends auf das Handy verzichten. Und ein warmes Bad hilft auch.',en:'You should do without your phone in the evening. And a warm bath helps, too.',hu:'Este le kellene mondanod a telefonról. És egy meleg fürdő is segít.'},
{who:'Malte',de:'Das habe ich gestern gemacht. Ich habe sehr gut geschlafen.',en:'I did that yesterday. I slept very well.',hu:'Tegnap megcsináltam. Nagyon jól aludtam.'},
{who:'Svenja',de:'Siehst du! Und warum bist du dann müde?',en:'You see! And why are you tired, then?',hu:'Na látod! És akkor miért vagy fáradt?'},
{who:'Malte',de:'Ich habe in der Badewanne geschlafen.',en:'I slept in the bathtub.',hu:'A fürdőkádban aludtam.'}]}
],
sort:[
{title:{en:'mich, dich or sich?',hu:'mich, dich vagy sich?'},buckets:['mich','dich','sich'],items:[['ich fühle …',0],['du ärgerst …',1],['er bewegt …',2],['sie ruht … aus',2],['ich setze …',0],['wenn du … ausruhst',1],['Kümmern Sie …!',2],['ich habe … geärgert',0],['du solltest … setzen',1],['die Kinder freuen …',2]]},
{title:{en:'Good or bad advice?',hu:'Jó vagy rossz tanács?'},buckets:[{en:'good',hu:'jó'},{en:'bad',hu:'rossz'}],items:[['Du solltest mehr schlafen.',0],['Du solltest nur Kuchen essen.',1],['Du solltest dich bewegen.',0],['Du solltest nie lachen.',1],['Du solltest bis zehn zählen.',0],['Du solltest deine Oma anrufen.',0],['Du solltest im Schnee schlafen.',1],['Du solltest mit Schuhen duschen.',1]]}
],
spot:[
{de:'Ich fühle heute mir viel besser.',bad:'mir',fix:'Ich fühle mich heute viel besser.',en:'I feel much better today.',hu:'Ma sokkal jobban érzem magam.',why:{en:'sich fühlen: ich … mich, right after the verb',hu:'sich fühlen: ich … mich, rögtön az ige után'}},
{de:'Wenn ich bin müde, trinke ich Tee.',bad:'bin',fix:'Wenn ich müde bin, trinke ich Tee.',en:'When I’m tired, I drink tea.',hu:'Ha fáradt vagyok, teát iszom.',why:{en:'after wenn the verb goes last',hu:'wenn után az ige a végére kerül'}},
{de:'Du solltest zum Arzt zu gehen.',bad:'zu',fix:'Du solltest zum Arzt gehen.',en:'You should go to the doctor.',hu:'Orvoshoz kellene menned.',why:{en:'after solltest: the basic form without zu',hu:'solltest után alapalak zu nélkül'}},
{de:'Er macht sich Sorgen für seine Tochter.',bad:'für',fix:'Er macht sich Sorgen um seine Tochter.',en:'He’s worried about his daughter.',hu:'Aggódik a lányáért. (férfi)',why:{en:'sich Sorgen machen um + Akkusativ',hu:'sich Sorgen machen um + Akkusativ'}},
{de:'Setz sich bitte neben mich, hier ist Platz!',bad:'sich',fix:'Setz dich bitte neben mich, hier ist Platz!',en:'Please sit down next to me, there’s room here!',hu:'Ülj le mellém, kérlek, itt van hely!',why:{en:'du: dich',hu:'du: dich'}},
{de:'Wann es regnet, bleiben wir immer zu Hause.',bad:'Wann',fix:'Wenn es regnet, bleiben wir immer zu Hause.',en:'Whenever it rains, we always stay at home.',hu:'Ha esik, mindig otthon maradunk.',why:{en:'wann is only for questions; if, whenever = wenn',hu:'a wann csak kérdez; ha, valahányszor = wenn'}},
{de:'Sie ärgert sich immer auf den Lärm.',bad:'auf',fix:'Sie ärgert sich immer über den Lärm.',en:'She always gets annoyed at the noise.',hu:'Mindig bosszankodik a zaj miatt. (nő)',why:{en:'sich ärgern über + Akkusativ',hu:'sich ärgern über + Akkusativ'}},
{de:'Er solltet weniger arbeiten und mehr schlafen.',bad:'solltet',fix:'Er sollte weniger arbeiten und mehr schlafen.',en:'He should work less and sleep more.',hu:'Kevesebbet kellene dolgoznia, és többet aludnia. (férfi)',why:{en:'er: sollte, like ich',hu:'er: sollte, mint az ich'}}
],
truefalse:[
{de:'Der Papagei hat seit drei Tagen kein Wort gesagt.',ok:true,en:'The parrot hasn’t said a word for three days.',hu:'A papagáj három napja egy szót sem szólt.'},
{de:'Jonas geht jeden Abend früh ins Bett.',ok:false,en:'Jonas goes to bed early every evening.',hu:'Jonas minden este korán lefekszik.',why:{en:'He sits at the computer until three.',hu:'Háromig ül a számítógép előtt.'}},
{de:'Frau Brandt bringt dem Papagei eine Suppe.',ok:false,en:'Ms Brandt brings the parrot some soup.',hu:'Brandt asszony levest visz a papagájnak.',why:{en:'She brings camomile tea.',hu:'Kamillateát visz.'}},
{de:'Die Tierärztin isst drei Kekse und fährt mit dem Auto nach Hause.',ok:true,en:'The vet eats three biscuits and drives home.',hu:'Az állatorvos megeszik három kekszet, és autóval megy haza.'},
{de:'Der Papagei ist krank, sagt die Tierärztin.',ok:false,en:'The parrot is ill, says the vet.',hu:'A papagáj beteg, mondja az állatorvos.',why:{en:'She says that he’s healthy.',hu:'Azt mondja, hogy egészséges.'}},
{de:'Lili vermisst ihre Mutter.',ok:true,en:'Lili misses her mother.',hu:'Lilinek hiányzik az édesanyja.'},
{de:'Lili stellt eine Flasche Wasser auf die Treppe.',ok:false,en:'Lili puts a bottle of water on the stairs.',hu:'Lili egy üveg vizet tesz a lépcsőre.',why:{en:'She puts a plate with a cake there.',hu:'Egy tányér süteményt tesz oda.'}},
{de:'Am Freitag hört man das Klavier wieder, aber der Schluss fehlt.',ok:true,en:'On Friday you can hear the piano again, but the end is missing.',hu:'Pénteken megint hallani a zongorát, de hiányzik a dal vége.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to look after the sick dog',hu:'gondoskodni a beteg kutyáról',de:'sich um den kranken Hund ___',a:'kümmern'},
{en:'to get annoyed at the traffic jam',hu:'bosszankodni a dugó miatt',de:'sich über den Stau ___',a:'ärgern'},
{en:'to worry about the future',hu:'aggódni a jövő miatt',de:'sich Sorgen um die Zukunft ___',a:'machen'},
{en:'to drop in for a moment after work',hu:'munka után röviden benézni',de:'nach der Arbeit kurz ___',a:'vorbeikommen',ok:['anrufen']},
{en:'to do without chocolate for a week',hu:'egy hétig lemondani a csokoládéról',de:'eine Woche auf Schokolade ___',a:'verzichten'},
{en:'to sit down on the sofa',hu:'leülni a kanapéra',de:'sich auf das Sofa ___',a:'setzen'},
{en:'to call one’s parents in the evening',hu:'este felhívni a szüleinket',de:'abends die Eltern ___',a:'anrufen',ok:['vermissen']},
{en:'to breathe deeply through one’s nose',hu:'mélyen lélegezni az orrunkon át',de:'tief durch die Nase ___',a:'atmen'},
{en:'to examine a sick animal',hu:'megvizsgálni egy beteg állatot',de:'ein krankes Tier ___',a:'untersuchen'},
{en:'to rest on holiday',hu:'kipihenni magunkat a nyaraláson',de:'sich im Urlaub ___',a:'ausruhen',ok:['bewegen']}
],
gaps:[
{en:'I have no appetite, I don’t want to eat anything.',hu:'Nincs étvágyam, nem kérek enni.',de:'Ich habe keinen ___, ich möchte nichts essen.',a:'Appetit',ok:['Hunger']},
{en:'The basket is full, we’ve found all the apples.',hu:'Tele van a kosár, minden almát megtaláltunk.',de:'Der ___ ist voll, wir haben alle Äpfel gefunden.',a:'Korb'},
{en:'Can you give me some advice? What should I do?',hu:'Tudsz nekem tanácsot adni? Mit csináljak?',de:'Kannst du mir einen ___ geben? Was soll ich machen?',a:'Rat'},
{en:'The washing is still wet, please hang it up.',hu:'A mosott ruha még vizes, kérlek, teregesd ki.',de:'Die ___ ist noch nass, häng sie bitte auf.',a:'Wäsche'},
{en:'My computer is broken, I can’t write e-mails.',hu:'Elromlott a számítógépem, nem tudok e-mailt írni.',de:'Mein ___ ist kaputt, ich kann keine E-Mails schreiben.',a:'Computer'},
{en:'The bird has hurt its left wing and can’t fly.',hu:'A madár megsérült a bal szárnyán, és nem tud repülni.',de:'Der Vogel hat sich den linken ___ verletzt und kann nicht fliegen.',a:'Flügel'},
{en:'After the marathon she was very tired and slept for twelve hours.',hu:'A maraton után nagyon fáradt volt, és tizenkét órát aludt. (nő)',de:'Nach dem Marathon war sie sehr ___ und hat zwölf Stunden geschlafen.',a:'müde'},
{en:'He was so angry that he was quite red in the face.',hu:'Olyan dühös volt, hogy egészen vörös lett az arca. (férfi)',de:'Er war so ___, dass er ganz rot im Gesicht war.',a:'wütend'},
{en:'Fruit and vegetables are healthy, chips unfortunately aren’t.',hu:'A gyümölcs és a zöldség egészséges, a sült krumpli sajnos nem.',de:'Obst und Gemüse sind ___, Pommes leider nicht.',a:'gesund'},
{en:'Stay calm! It’s only a small spider.',hu:'Maradj nyugodt! Csak egy kis pók.',de:'Bleib ganz ___! Es ist nur eine kleine Spinne.',a:'ruhig'},
{en:'I’ve cleaned, now the kitchen is clean again.',hu:'Takarítottam, most megint tiszta a konyha.',de:'Ich habe geputzt, jetzt ist die Küche wieder ___.',a:'sauber'},
{en:'She was very surprised because she hadn’t expected the letter.',hu:'Nagyon meglepődött, mert nem várta a levelet. (nő)',de:'Sie war sehr ___, denn sie hatte den Brief nicht erwartet.',a:'überrascht'}
],

/* ---------- Build ---------- */
build:[
{en:'You should rest a bit.',hu:'Pihenned kellene egy kicsit.',de:'Du solltest dich ein bisschen ausruhen.'},
{en:'If you need help, call me.',hu:'Ha segítség kell, hívj fel!',de:'Wenn du Hilfe brauchst, ruf mich an.',ok:['Ruf mich an, wenn du Hilfe brauchst.']},
{en:'We’re very worried about you.',hu:'Nagyon aggódunk érted.',de:'Wir machen uns große Sorgen um dich.'},
{en:'My husband is looking after the children today.',hu:'Ma a férjem vigyáz a gyerekekre.',de:'Mein Mann kümmert sich heute um die Kinder.',ok:['Heute kümmert sich mein Mann um die Kinder.']},
{en:'I don’t get annoyed at the weather any more.',hu:'Már nem bosszankodom az időjárás miatt.',de:'Ich ärgere mich nicht mehr über das Wetter.',ok:['Über das Wetter ärgere ich mich nicht mehr.']},
{en:'You two shouldn’t sit at the computer for so long.',hu:'Nem kellene ilyen sokáig a számítógép előtt ülnötök.',de:'Ihr solltet nicht so lange am Computer sitzen.'},
{en:'When I run, my knee hurts.',hu:'Ha futok, fáj a térdem.',de:'Wenn ich laufe, tut mir das Knie weh.',ok:['Mir tut das Knie weh, wenn ich laufe.','Das Knie tut mir weh, wenn ich laufe.']},
{en:'Has she sat down at the table yet?',hu:'Leült már az asztalhoz? (nő)',de:'Hat sie sich schon an den Tisch gesetzt?'},
{en:'I feel at home here.',hu:'Otthon érzem magam itt.',de:'Ich fühle mich hier wie zu Hause.',ok:['Hier fühle ich mich wie zu Hause.']},
{en:'I can’t do without sugar.',hu:'A cukorról nem tudok lemondani.',de:'Auf Zucker kann ich nicht verzichten.',ok:['Ich kann nicht auf Zucker verzichten.','Ich kann auf Zucker nicht verzichten.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ ich krank bin, bleibe ich im Bett.',options:['Dass','Wenn','Sonst','Denn'],a:1,en:'When I’m ill, I stay in bed.',hu:'Ha beteg vagyok, ágyban maradok.',why:{en:'whenever: wenn',hu:'valahányszor: wenn'}},
{de:'Zieh eine Jacke an, ___ wirst du krank!',options:['wenn','dass','weil','sonst'],a:3,en:'Put on a jacket, or else you’ll get ill!',hu:'Vegyél fel kabátot, különben megbetegszel!',why:{en:'or else: sonst',hu:'különben: sonst'}},
{de:'Ich glaube, ___ du dich zu viel ärgerst.',options:['dass','wenn','sonst','denn'],a:0,en:'I think that you get annoyed too much.',hu:'Azt hiszem, hogy túl sokat bosszankodsz.',why:{en:'after glauben: dass',hu:'glauben után: dass'}},
{de:'Komm doch vorbei, ___ du Zeit hast!',options:['dass','sonst','wenn','deshalb'],a:2,en:'Do drop in when you have time!',hu:'Nézz be, ha van időd!',why:{en:'if: wenn',hu:'ha: wenn'}},
{de:'Wir haben ___ auf eine Bank gesetzt.',options:['sich','euch','mich','uns'],a:3,en:'We sat down on a bench.',hu:'Leültünk egy padra.',why:{en:'wir: uns',hu:'wir: uns'}},
{de:'Sie sind müde? Dann ___ Sie eine Pause machen.',options:['sollten','sollte','solltest','solltet'],a:0,en:'You’re tired? Then you should take a break. (polite)',hu:'Fáradt? Akkor szünetet kellene tartania. (magázva)',why:{en:'polite Sie: sollten',hu:'magázó Sie: sollten'}},
{de:'Er schläft wenig, ___ ist er immer müde.',options:['weil','wenn','deshalb','dass'],a:2,en:'He doesn’t sleep much, that’s why he’s always tired.',hu:'Keveset alszik, ezért mindig fáradt. (férfi)',why:{en:'the result: deshalb',hu:'következmény: deshalb'}},
{de:'Er kümmert sich ___ seinen alten Vater.',options:['für','um','auf','über'],a:1,en:'He looks after his old father.',hu:'Gondoskodik az idős édesapjáról. (férfi)',why:{en:'sich kümmern um + Akkusativ',hu:'sich kümmern um + Akkusativ'}}
],
connect:[
{x:'Es regnet.',y:'Ich fahre mit dem Bus.',use:'wenn',de:'Wenn es regnet, fahre ich mit dem Bus.',ok:['Ich fahre mit dem Bus, wenn es regnet.'],en:'When it rains, I go by bus.',hu:'Ha esik, busszal megyek.'},
{x:'Iss etwas!',y:'Du wirst krank.',use:'sonst',de:'Iss etwas, sonst wirst du krank!',en:'Eat something, or else you’ll get ill!',hu:'Egyél valamit, különben beteg leszel!'},
{x:'Ich merke es.',y:'Du bist traurig.',use:'dass',de:'Ich merke, dass du traurig bist.',en:'I notice that you’re sad.',hu:'Észreveszem, hogy szomorú vagy.'},
{x:'Du hast Fragen.',y:'Du solltest mich anrufen.',use:'wenn',de:'Wenn du Fragen hast, solltest du mich anrufen.',ok:['Du solltest mich anrufen, wenn du Fragen hast.'],en:'If you have questions, you should call me.',hu:'Ha kérdésed van, hívj fel nyugodtan!'},
{x:'Sie ist wütend.',y:'Sie zählt bis zehn.',use:'wenn',de:'Wenn sie wütend ist, zählt sie bis zehn.',ok:['Sie zählt bis zehn, wenn sie wütend ist.'],en:'When she’s angry, she counts to ten.',hu:'Ha dühös, elszámol tízig. (nő)'},
{x:'Wir müssen leise sein.',y:'Das Baby wacht auf.',use:'sonst',de:'Wir müssen leise sein, sonst wacht das Baby auf.',en:'We have to be quiet, or else the baby will wake up.',hu:'Csendben kell lennünk, különben felébred a baba.'},
{x:'Ich bin überrascht.',y:'Du hast an mich gedacht.',use:'dass',de:'Ich bin überrascht, dass du an mich gedacht hast.',en:'I’m surprised that you thought of me.',hu:'Meglep, hogy gondoltál rám.'},
{x:'Er ist gesund.',y:'Er fühlt sich müde.',use:'trotzdem',de:'Er ist gesund, trotzdem fühlt er sich müde.',ok:['Er ist gesund. Trotzdem fühlt er sich müde.','Er ist gesund, er fühlt sich trotzdem müde.'],en:'He’s healthy, but he feels tired all the same.',hu:'Egészséges, mégis fáradtnak érzi magát. (férfi)'}
],

/* ---------- Translate ---------- */
translate:[
{en:'How do you feel?',hu:'Hogy érzed magad?',de:'Wie fühlst du dich?',ok:['Wie [fühlst du dich/fühlen Sie sich/fühlt ihr euch] [heute/]?']},
{en:'I have to rest.',hu:'Pihennem kell.',de:'Ich muss mich ausruhen.'},
{en:'Sit down!',hu:'Ülj le!',de:'Setz dich!',ok:['[Setz dich/Setzen Sie sich/Setzt euch] [bitte/]!']},
{en:'You should work less.',hu:'Kevesebbet kellene dolgoznod.',de:'Du solltest weniger arbeiten.',ok:['[Du solltest/Sie sollten/Ihr solltet] weniger arbeiten.']},
{en:'When I have time, I like cooking.',hu:'Ha van időm, szívesen főzök.',de:'Wenn ich Zeit habe, koche ich gern.',ok:['Ich koche gern, wenn ich Zeit habe.']},
{en:'I’m worried about you.',hu:'Aggódom érted.',de:'Ich mache mir Sorgen um dich.',ok:['Ich mache mir Sorgen um [dich/Sie/euch].']},
{en:'My back hurts.',hu:'Fáj a hátam.',de:'Mir tut der Rücken weh.',ok:['[Der Rücken tut mir/Mein Rücken tut] weh.','Ich habe Rückenschmerzen.']},
{en:'I miss you.',hu:'Hiányzol.',de:'Ich vermisse dich.',ok:['[Ich vermisse dich/Du fehlst mir/Ich vermisse Sie/Ich vermisse euch].']},
{en:'Call me when you arrive!',hu:'Hívj fel, ha megérkezel!',de:'Ruf mich an, wenn du ankommst!',ok:['[Ruf/Rufe] mich an, wenn du [ankommst/da bist/angekommen bist]!']},
{en:'He gets annoyed at everything.',hu:'Mindenen bosszankodik. (férfi)',de:'Er ärgert sich über alles.'},
{en:'She looks after the children.',hu:'Ő vigyáz a gyerekekre. (nő)',de:'Sie kümmert sich um die Kinder.'},
{en:'I feel better.',hu:'Jobban érzem magam.',de:'Ich fühle mich besser.',ok:['Ich fühle mich [schon/] besser.','Es geht mir besser.','Mir geht es besser.']}
],
fromStory:[
{en:'Well, I mean you, of course.',hu:'Szóval, persze rólad beszélek.',de:'Also, ich meine natürlich dich.'},
{en:'But he doesn’t have any washing at all',hu:'De hát neki nincs is szennyese',de:'Er hat doch gar keine Wäsche'},
{en:'I haven’t told anybody yet.',hu:'Ezt még senkinek sem mondtam el.',de:'Das habe ich noch niemandem gesagt.'},
{en:'Who in the house had a piano?',hu:'Kinek volt zongorája a házban?',de:'Wer im Haus hatte ein Klavier?'},
{en:'The next morning it was empty and clean.',hu:'Másnap reggel üres volt és tiszta.',de:'Am nächsten Morgen war er leer und sauber.'},
{en:'Shortly before the end it stopped.',hu:'Kevéssel a vége előtt abbamaradt.',de:'Kurz vor dem Ende hat es aufgehört.'}
],

/* ---------- Talk ---------- */
talk:{de:'Ein Freund ist immer müde und ärgert sich über alles. Was sollte er tun? Und was machst du, wenn du einen schlechten Tag hast?',en:'A friend is always tired and gets annoyed at everything. What should he do? And what do you do when you have a bad day?',hu:'Egy barátod mindig fáradt, és mindenen bosszankodik. Mit kellene tennie? És te mit csinálsz, ha rossz napod van?',
steps:[
{name:{en:'The problem',hu:'A gond'},say:['Mein Freund … fühlt sich …','Er ärgert sich über …']},
{name:{en:'Advice',hu:'Tanács'},say:['Du solltest …','Vielleicht solltest du dich …']},
{name:{en:'If … then',hu:'Ha … akkor'},say:['Wenn du …, …','Mach das, sonst …']},
{name:{en:'And you?',hu:'És te?'},say:['Wenn ich einen schlechten Tag habe, …','Dann rufe ich … an.']}],
words:['wenn','sonst','dass','deshalb','du solltest','vielleicht','sich fühlen','sich ärgern über','sich ausruhen','sich kümmern um','verzichten auf','sich Sorgen machen um'],
model:'Mein Freund Theo ist immer müde. Er ärgert sich über den Bus, über den Kaffee und über seine Schuhe. Ich mache mir Sorgen um ihn. Theo, du solltest dich mehr bewegen! Wenn das Wetter schön ist, solltest du zu Fuß zur Arbeit gehen. Und du solltest abends auf das Handy verzichten, sonst kannst du nicht schlafen. Wenn du dich allein fühlst, ruf mich einfach an. Ich weiß, dass gute Ratschläge leicht sind. Wenn ich selbst einen schlechten Tag habe, mache ich nämlich alles falsch. Ich setze mich vor den Fernseher und esse Eis. Dann ruft meine Schwester an und sagt: „Du solltest dich mehr bewegen!“ Deshalb gehen Theo und ich jetzt zusammen spazieren. Wir ärgern uns noch immer, aber draußen macht es mehr Spaß.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio advice',hu:'Rádiós tanácsadás'},setting:{en:'A doctor answers a listener.',hu:'Egy orvos válaszol egy hallgatónak.'},lines:[
{who:'Moderator',de:'Frau Doktor Stein, ein Hörer schreibt: „Wenn ich am Computer arbeite, tun mir nach einer Stunde die Augen weh. Was soll ich machen?“',en:'Dr Stein, a listener writes: “When I work at the computer, my eyes hurt after an hour. What should I do?” (polite)',hu:'Stein doktornő, egy hallgató ezt írja: „Ha számítógépen dolgozom, egy óra után fáj a szemem. Mit csináljak?”'},
{who:'Dr. Stein',de:'Er sollte jede Stunde aufstehen und aus dem Fenster sehen, am besten auf einen Baum. Wenn man keinen Baum hat, geht auch ein Nachbar.',en:'He should get up every hour and look out of the window, ideally at a tree. If you don’t have a tree, a neighbour will do, too.',hu:'Óránként fel kellene állnia, és kinéznie az ablakon, legjobb egy fára. Ha nincs fa, egy szomszéd is megteszi.'},
{who:'Moderator',de:'Und was machen Sie selbst, wenn Sie müde sind?',en:'And what do you do yourself when you’re tired? (polite)',hu:'És Ön mit csinál, ha fáradt?'},
{who:'Dr. Stein',de:'Ich lege mich zehn Minuten unter den Tisch. Meine Patienten haben sich schon oft Sorgen um mich gemacht.',en:'I lie down under the table for ten minutes. My patients have often been worried about me.',hu:'Tíz percre lefekszem az asztal alá. A betegeim már sokszor aggódtak értem.'}],
questions:[
{q:'Was tut dem Hörer weh?',en:'What hurts the listener?',hu:'Mi fáj a hallgatónak?',options:['Der Bauch','Die Augen','Der Rücken'],a:1},
{q:'Was sollte er ansehen?',en:'What should he look at?',hu:'Mit kellene néznie?',options:['Den Fernseher','Ein Buch','Einen Baum'],a:2},
{q:'Wo ruht sich Frau Doktor Stein aus?',en:'Where does Dr Stein rest?',hu:'Hol pihen Stein doktornő?',options:['Unter dem Tisch','Im Garten','Auf dem Sofa'],a:0}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'A mother calls her son.',hu:'Egy anya hívja a fiát.'},lines:[
{who:'Mama',de:'Hallo, mein Schatz, hier ist Mama. Du hast seit zwei Tagen nicht angerufen, und natürlich mache ich mir Sorgen. Isst du genug? Du solltest nicht nur Nudeln essen!',en:'Hello, darling, it’s Mum. You haven’t called for two days, and of course I’m worried. Are you eating enough? You shouldn’t eat only pasta!',hu:'Szia, kincsem, itt anya. Két napja nem hívtál, és persze aggódom. Eszel eleget? Nem csak tésztát kellene enned!'},
{who:'Mama',de:'Und zieh warme Schuhe an, sonst wirst du krank. Ich weiß, dass es Juli ist. Trotzdem.',en:'And put on warm shoes, or else you’ll get ill. I know that it’s July. All the same.',hu:'És vegyél fel meleg cipőt, különben megbetegszel. Tudom, hogy július van. Akkor is.'},
{who:'Mama',de:'Wenn du mich vermisst, komm einfach vorbei. Du wohnst ja nur im zweiten Stock, und ich wohne im dritten.',en:'If you miss me, just drop in. After all, you live on the second floor and I live on the third.',hu:'Ha hiányzom, csak nézz be. Hiszen te a másodikon laksz, én meg a harmadikon.'}],
questions:[
{q:'Wie lange hat der Sohn nicht angerufen?',en:'How long has the son not called?',hu:'Mióta nem telefonált a fiú?',options:['Seit zwei Tagen','Seit zwei Wochen','Seit Juli'],a:0},
{q:'Was sollte er anziehen?',en:'What should he put on?',hu:'Mit kellene felvennie?',options:['Einen Mantel','Warme Schuhe','Eine Mütze'],a:1},
{q:'Wo wohnt die Mutter?',en:'Where does the mother live?',hu:'Hol lakik az anya?',options:['In einer anderen Stadt','Im zweiten Stock','Im dritten Stock'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends after a football match.',hu:'Két barát egy focimeccs után.'},lines:[
{who:'Arne',de:'Au! Mir tut alles weh. Sogar die Ohren.',en:'Ouch! Everything hurts. Even my ears.',hu:'Au! Mindenem fáj. Még a fülem is.'},
{who:'Rolf',de:'Du hast doch nur zehn Minuten gespielt!',en:'But you only played for ten minutes!',hu:'De hát csak tíz percet játszottál!'},
{who:'Arne',de:'Ja, aber mit dem Herzen! Und dann habe ich mich über den Ball geärgert.',en:'Yes, but with my heart! And then I got annoyed at the ball.',hu:'Igen, de szívvel-lélekkel! Aztán bosszankodtam a labda miatt.'},
{who:'Rolf',de:'Warum denn über den Ball?',en:'Why at the ball?',hu:'Miért pont a labda miatt?'},
{who:'Arne',de:'Er war immer woanders. Ich glaube, dass er mich nicht mag.',en:'It was always somewhere else. I think that it doesn’t like me.',hu:'Mindig máshol volt. Azt hiszem, nem kedvel engem.'},
{who:'Rolf',de:'Du solltest dich mehr bewegen. Wenn du willst, laufen wir morgen zusammen.',en:'You should get more exercise. If you like, we’ll go running together tomorrow.',hu:'Többet kellene mozognod. Ha akarod, holnap futunk együtt.'},
{who:'Arne',de:'Gern! Aber zuerst muss ich mich ausruhen. Sagen wir: im September?',en:'Gladly! But first I have to rest. Shall we say: in September?',hu:'Szívesen! De előbb pihennem kell. Mondjuk szeptemberben?'}],
questions:[
{q:'Wie lange hat Arne gespielt?',en:'How long did Arne play?',hu:'Mennyi ideig játszott Arne?',options:['Zehn Stunden','Neunzig Minuten','Zehn Minuten'],a:2},
{q:'Worüber hat er sich geärgert?',en:'What did he get annoyed at?',hu:'Min bosszankodott?',options:['Über den Ball','Über Rolf','Über das Wetter'],a:0},
{q:'Was möchte Rolf mit ihm machen?',en:'What would Rolf like to do with him?',hu:'Mit szeretne vele csinálni Rolf?',options:['Fußball spielen','Laufen','Schwimmen'],a:1}]},
{kind:{en:'Course',hu:'Tanfolyam'},setting:{en:'A relaxation course begins.',hu:'Kezdődik egy relaxációs tanfolyam.'},lines:[
{who:'Trainerin',de:'Setzen Sie sich bitte bequem hin. Atmen Sie tief. Wenn Sie an die Arbeit denken, lächeln Sie und denken Sie an das Meer.',en:'Please sit down comfortably. Breathe deeply. When you think of work, smile and think of the sea. (polite)',hu:'Kérem, üljenek le kényelmesen. Lélegezzenek mélyen. Ha a munkára gondolnak, mosolyogjanak, és gondoljanak a tengerre.'},
{who:'Trainerin',de:'Sehr schön. Ihr Kopf ist leer, Ihr Bauch ist weich, Ihre Hände sind warm. Sie ärgern sich über nichts.',en:'Very nice. Your head is empty, your tummy is soft, your hands are warm. You aren’t annoyed at anything. (polite)',hu:'Nagyon szép. A fejük üres, a hasuk puha, a kezük meleg. Semmin sem bosszankodnak.'},
{who:'Trainerin',de:'Ganz ruhig … Wessen Handy klingelt da? Zum dritten Mal! Oh. Entschuldigung. Es ist meins.',en:'Very calm … Whose phone is ringing there? For the third time! Oh. Sorry. It’s mine.',hu:'Egészen nyugodtan … Kinek a telefonja csörög? Már harmadszor! Ó. Elnézést. Az enyém.'}],
questions:[
{q:'Woran sollten die Leute denken?',en:'What should the people think of?',hu:'Mire kellene gondolniuk az embereknek?',options:['An das Meer','An die Arbeit','An das Essen'],a:0},
{q:'Wie ist der Bauch?',en:'What is the tummy like?',hu:'Milyen a has?',options:['Leer','Warm','Weich'],a:2},
{q:'Wem gehört das Handy?',en:'Whose phone is it?',hu:'Kié a telefon?',options:['Einem Mann','Der Trainerin','Niemandem'],a:1}]}
],
dictation:[
{de:'Wenn mir der Bauch wehtut, trinke ich Tee.',en:'When my tummy hurts, I drink tea.',hu:'Ha fáj a hasam, teát iszom.'},
{de:'Du solltest dich um dein Fahrrad kümmern.',en:'You should look after your bike.',hu:'Törődnöd kellene a bicikliddel.'},
{de:'Sie hat sich zum Schluss auf den Boden gesetzt.',en:'In the end she sat down on the floor.',hu:'A végén leült a földre. (nő)'},
{de:'Mach dir keine Sorgen um mich!',en:'Don’t worry about me!',hu:'Ne aggódj értem!'},
{de:'Wir haben gemerkt, dass er schweigt.',en:'We’ve noticed that he isn’t saying anything.',hu:'Észrevettük, hogy hallgat. (férfi)'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'A friend is ill. Write a message with good advice.',hu:'Egy barátod beteg. Írj neki üzenetet jó tanácsokkal!'},words:['sich fühlen','der Tee','sich ausruhen','wenn','vorbeikommen','gesund'],model:'Liebe Anna, wie fühlst du dich heute? Du solltest viel Tee trinken und dich gut ausruhen. Wenn du möchtest, kann ich nach der Arbeit vorbeikommen und Suppe bringen. Meine Suppe ist nicht schön, aber sie ist gesund. Und bitte schreib heute keine E-Mails, dein Chef lebt noch! Alles Gute, deine Mia'},
{task:{en:'What do you get annoyed at, and what helps?',hu:'Min szoktál bosszankodni, és mi segít?'},words:['sich ärgern über','wütend','atmen','das Fahrrad','ruhig','merken'],model:'Ich ärgere mich oft über andere Leute im Verkehr. Wenn jemand sein Auto auf den Radweg stellt, bin ich sofort wütend. Dann steige ich von meinem Fahrrad ab, atme tief und zähle bis zehn. Meistens werde ich dann wieder ruhig. Gestern habe ich aber gemerkt, dass es mein eigenes Auto war.'},
{task:{en:'An animal is ill or strange. Who looks after it?',hu:'Egy állat beteg vagy furcsa. Ki gondoskodik róla?'},words:['die Tierärztin','untersuchen','sich Sorgen machen um','sich kümmern um','der Appetit','überrascht'],model:'Unser Kater Oskar hatte drei Tage lang keinen Appetit. Wir haben uns große Sorgen um ihn gemacht. Die Tierärztin hat ihn untersucht und gesagt: „Er ist zu dick.“ Wir waren sehr überrascht. Am Abend hat unsere Nachbarin angerufen: „Oskar isst seit Montag bei mir.“ Jetzt kümmern sich zwei Familien um ihn, und er ist sehr zufrieden.'}
]
});
