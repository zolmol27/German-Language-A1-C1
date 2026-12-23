/* ==========================================================================
   Chapter 9, level A1: Aua! (Ouch!)
   Grammar: war and hatte; the Perfekt with haben; the Perfekt with sein. Verbs with
   extra words: wehtun, Angst haben vor, im Bett bleiben, gehen zu. Connectors:
   dann, deshalb, denn.
   Listening: at the doctor's, a voicemail from the office, at the pharmacy, a radio
   tip; dictation.
   Content only; the page is ch09.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch09',n:9,level:'A1',
title:'Aua!',
titles:{en:'Ouch!',hu:'Jaj!'},
blurb:{en:'The doctor asks what Lili ate yesterday, and she writes down a lot: how much sugar, how many minutes in the oven …',hu:'A doktornő megkérdezi, mit evett tegnap Lili, és sokat ír: mennyi cukor, hány perc a sütőben …'},
names:['Lili','Krume','Varga','Kern','Brandt','Emil','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Montag','Dienstag','Mittwoch','Donnerstag','Sonntag','Aua','Berlin','Wien'],

/* ---------- Story ---------- */
pages:
[
["Am Montag kann Lili nicht aufstehen. Ihr Kopf tut weh, ihr Bauch tut weh, und ihre Beine sind schwer.",
"„Geh sofort zur Ärztin!“, sagt Herr Krume am Telefon. „Und bleib dann im Bett!“",
"Lili geht nicht gern zur Ärztin, denn sie hat Angst vor Spritzen. Im Wartezimmer sitzen ein Mann mit einem dicken Finger und ein Kind mit einer Erbse in der Nase. Niemand spricht. Nach einer Stunde ruft jemand: „Frau Varga, bitte!“",
"Doktor Kern ist klein und freundlich. „Guten Tag. Was tut Ihnen weh?“, fragt sie.",
"„Alles“, sagt Lili. „Aber besonders der Bauch.“",
"„Seit wann?“",
"„Seit gestern Abend.“",
"„Machen Sie bitte den Mund auf!“ Die Ärztin sieht in den Hals, dann in die Ohren. „Husten Sie einmal! Gut. Sie haben kein Fieber. Was haben Sie gestern gemacht?“",
"Lili denkt nach. „Gestern war Sonntag. Ich war in der Bäckerei, und ich hatte viel Zeit. Ich habe einen Kuchen mit Pflaumen gebacken.“",
"„Und dann haben Sie ihn gegessen?“",
"„Ja, aber er war noch nicht richtig. Deshalb habe ich einen zweiten gebacken. Der war besser. Dann habe ich noch einen gebacken, denn ich hatte eine Idee.“",
"„Wie viele Kuchen haben Sie probiert?“, fragt die Ärztin.",
"Lili zählt an den Fingern. Dann hat sie keine Finger mehr. „Elf“, sagt sie leise.",
"Doktor Kern sagt nichts. Sie nimmt einen Stift und viel Papier. „Und was haben Sie noch gegessen?“",
"„Ein bisschen Sahne. Einen Liter. Und dann war es schon Abend, und ich hatte Hunger. Da habe ich noch Brötchen gegessen.“",
"„Ein Brötchen oder zwei?“",
"„Auch elf“, sagt Lili."],
["Die Ärztin schreibt und schreibt. „Wie viel Zucker haben Sie genommen?“, fragt sie.",
"„Hundert Gramm“, sagt Lili überrascht.",
"„Und wie lange war der Kuchen im Ofen?“",
"„Vierzig Minuten. Ist das wichtig für meinen Bauch?“",
"„Sehr wichtig“, sagt Doktor Kern. „Haben Sie auch Zimt genommen?“",
"„Ja, und noch etwas. Aber das ist ein Geheimnis. Meine Oma hat es nur mir gesagt.“",
"„Ich bin Ärztin. Ich darf nichts weitersagen.“",
"Lili sagt es ihr leise ins Ohr. „Ach so!“, ruft die Ärztin und schreibt es auf. Dann legt sie den Stift weg. „Sie sind nicht krank, Frau Varga. Sie sind nur voll. Trinken Sie dreimal täglich Kamillentee, und bleiben Sie zwei Tage im Bett. Ich schreibe Ihnen ein Rezept. Gute Besserung!“",
"In der Apotheke liest der Apotheker das Papier lange. Dann liest er es noch einmal. „Ein Kilo Pflaumen“, sagt er langsam. „Hundert Gramm Zucker, Zimt, vierzig Minuten im Ofen. Das haben wir leider nicht.“",
"Lili nimmt das Papier. Es ist wirklich ein Rezept, aber es ist das falsche!",
"Am Dienstag ist sie im Bett geblieben. Frau Brandt hat Tee gekocht, Emil hat ihr ein Bild gemalt, und der Papagei hat dreimal täglich „Aua!“ gerufen. Am Mittwoch war alles wieder gut.",
"Am Donnerstag ist Doktor Kern in die Bäckerei gekommen. Sie hatte einen Teller in der Hand, und darauf war etwas Braunes. Es war sehr flach.",
"„Ich habe Ihr Rezept verloren“, hat sie gesagt. „Auf meinem Papier war nur Kamillentee, dreimal täglich. Also habe ich einen Kuchen mit Kamillentee gebacken.“",
"„Und?“, hat Lili gefragt. „War er gut?“",
"„Er war schrecklich“, hat die Ärztin gesagt. „Aber meine drei Kinder sind sofort ins Bett gegangen. Sie haben noch nie so gut geschlafen!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"aufstehen":["get up","felkelni"],"tut":["(wehtun) hurts","(wehtun) fáj"],"weh":["(wehtun) hurt","(wehtun) fáj"],"Bauch":["stomach","has"],"Beine":["legs","lábak"],"geh":["go","menj"],"Ärztin":["doctor (woman)","orvosnő"],"Krume":["Krume (surname; also: crumb)","Krume (vezetéknév; morzsa)"],"bleib":["stay","maradj"],
"Bett":["bed","ágy"],"gern":["gladly, with pleasure","szívesen"],"Angst":["fear","félelem"],"Spritzen":["injections","injekciók"],"Wartezimmer":["waiting room","váróterem"],"dicken":["thick, fat","vastag"],"Finger":["finger","ujj"],"Erbse":["pea","borsó"],"Nase":["nose","orr"],"ruft":["calls, shouts","kiált, hív"],
"Varga":["Varga (surname)","Varga (vezetéknév)"],"Doktor":["doctor","doktor"],"Kern":["Kern (surname; also: core)","Kern (vezetéknév; mag)"],"freundlich":["friendly","barátságos"],"besonders":["especially","különösen"],"machen":["(aufmachen) open","(aufmachen) kinyitni"],"Mund":["mouth","száj"],"Hals":["throat","torok"],"Ohren":["ears","fülek"],"husten":["cough","köhögjön"],
"Fieber":["fever","láz"],"gemacht":["(machen) done, made","(machen) csinált"],"Bäckerei":["bakery","pékség"],"Kuchen":["cake","sütemény"],"Pflaumen":["plums","szilvák"],"gebacken":["(backen) baked","(backen) sütött"],"gegessen":["(essen) eaten","(essen) evett"],"probiert":["(anprobieren) tries on; (probieren) tasted","(anprobieren) felpróbál; (probieren) megkóstolt"],"zählt":["counts","számol"],"Fingern":["fingers","ujjak"],
"Stift":["pen","toll, ceruza"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"Sahne":["cream","tejszínhab"],"Liter":["litre","liter"],"Hunger":["(Hunger haben) to be hungry","(Hunger haben) éhesnek lenni"],"Brötchen":["rolls","zsemlék"],"schreibt":["writes; (aufschreiben) writes down","ír; (aufschreiben) felírja"],"Zucker":["sugar","cukor"],"Gramm":["grams","gramm"],"überrascht":["surprised","meglepetten"],
"Ofen":["oven","kemence, sütő"],"Vierzig":["forty","negyven"],"Zimt":["cinnamon","fahéj"],"Geheimnis":["secret","titok"],"Oma":["grandma","nagymama"],"weitersagen":["pass on, tell others","továbbadni"],"Ohr":["ear","fül"],"Ach":["oh","á"],"legt":["puts, lays","leteszi"],"krank":["ill","beteg"],
"trinken":["drink","inni"],"dreimal":["three times","háromszor"],"täglich":["a day, daily","naponta"],"Kamillentee":["camomile tea","kamillatea"],"schreibe":["write","írok"],"Rezept":["prescription; recipe","recept (orvosi és konyhai is)"],"Besserung":["(gute Besserung) get well soon","(gute Besserung) jobbulást"],"Apotheke":["chemist’s, pharmacy","gyógyszertár"],"Apotheker":["chemist, pharmacist","gyógyszerész"],"Kilo":["kilo","kiló"],
"vierzig":["forty","negyven"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"gekocht":["(kochen) cooked, made","(kochen) főzött"],"Emil":["Emil","Emil"],"gemalt":["(malen) painted, drawn","(malen) festett, rajzolt"],"Papagei":["parrot","papagáj"],"Aua":["ouch","jaj, au"],"gerufen":["(rufen) called, shouted","(rufen) kiáltott"],"Teller":["plate","tányér"],"Braunes":["(etwas Braunes) something brown","(etwas Braunes) valami barna"],
"flach":["flat","lapos"],"verloren":["(verlieren) lost","(verlieren) elveszített"],"schrecklich":["awful","szörnyű"],"geschlafen":["(schlafen) slept","(schlafen) aludt"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'The body',hu:'A test'},words:[
{de:'der Kopf',en:'the head',hu:'fej'},
{de:'der Hals',en:'the throat, the neck',hu:'torok, nyak'},
{de:'das Ohr',en:'the ear',hu:'fül',forms:['Ohren']},
{de:'die Nase',en:'the nose',hu:'orr'},
{de:'der Mund',en:'the mouth',hu:'száj'},
{de:'das Bein',en:'the leg',hu:'láb',forms:['Beine']},
{de:'der Finger',en:'the finger',hu:'ujj',forms:['Fingern']},
{de:'die Hand',en:'the hand',hu:'kéz'}]},
{name:{en:'At the doctor’s',hu:'Az orvosnál'},words:[
{de:'die Ärztin',en:'the doctor (woman)',hu:'orvosnő'},
{de:'das Wartezimmer',en:'the waiting room',hu:'váróterem'},
{de:'das Rezept',en:'the prescription; the recipe',hu:'recept'},
{de:'die Apotheke',en:'the pharmacy',hu:'gyógyszertár'},
{de:'der Apotheker',en:'the pharmacist',hu:'gyógyszerész'},
{de:'das Fieber',en:'the temperature, fever',hu:'láz'},
{de:'die Spritze',en:'the injection',hu:'injekció',forms:['Spritzen']},
{de:'der Kamillentee',en:'the camomile tea',hu:'kamillatea'}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'wehtun',en:'to hurt',hu:'fájni',sep:'weh',forms:['tut weh','tut Ihnen weh']},
{de:'Angst haben vor',en:'to be afraid of',hu:'félni valamitől',c:'Dat',forms:['hat Angst vor']},
{de:'im Bett bleiben',en:'to stay in bed',hu:'ágyban maradni',forms:['im Bett geblieben','bleib dann im Bett']},
{de:'gehen zu',en:'to go to (a person)',hu:'menni valakihez',c:'Dat',forms:['Geh sofort zur Ärztin']},
{de:'husten',en:'to cough',hu:'köhögni'},
{de:'weitersagen',en:'to tell others, to pass on',hu:'továbbmondani',sep:'weiter'},
{de:'schreiben',en:'to write',hu:'írni',forms:['schreibt']},
{de:'rufen',en:'to call out',hu:'kiáltani',forms:['ruft','gerufen']}]},
{name:{en:'When and how often',hu:'Mikor és hányszor'},words:[
{de:'gestern',en:'yesterday',hu:'tegnap'},
{de:'gestern Abend',en:'yesterday evening',hu:'tegnap este'},
{de:'seit wann',en:'since when',hu:'mióta'},
{de:'dreimal',en:'three times',hu:'háromszor'},
{de:'täglich',en:'daily',hu:'naponta'},
{de:'noch einmal',en:'once more',hu:'még egyszer'},
{de:'noch etwas',en:'something else',hu:'még valami'},
{de:'gute Besserung',en:'get well soon',hu:'jobbulást'}]},
{name:{en:'Doctor’s words, baker’s words',hu:'Orvosszavak, pékszavak'},words:[
{de:'der Liter',en:'the litre',hu:'liter'},
{de:'das Gramm',en:'the gram',hu:'gramm'},
{de:'der Zimt',en:'the cinnamon',hu:'fahéj'},
{de:'das Papier',en:'the paper',hu:'papír'},
{de:'falsch',en:'wrong',hu:'rossz, téves',forms:['falsche']},
{de:'voll',en:'full',hu:'tele'},
{de:'schwer',en:'heavy',hu:'nehéz'},
{de:'wirklich',en:'really',hu:'tényleg'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'war and hatte: was and had',hu:'war és hatte: volt'},
targets:['Gestern war Sonntag','Ich war in der Bäckerei, und ich hatte viel Zeit','denn ich hatte eine Idee','Am Mittwoch war alles wieder gut','Sie hatte einen Teller in der Hand'],
text:{en:'For sein and haben, Germans use the short past: ich war (I was), ich hatte (I had). ich and er have the same form and no ending. The other endings you know already: du warst, wir waren. With these two words you can tell half of your day: Gestern war ich müde. Ich hatte Hunger.',hu:'A sein és a haben múlt idejére a németek a rövid alakot használják: ich war (voltam), ich hatte (nekem volt). Az ich és az er alakja egyforma, végződés nélkül. A többi végződést már ismered: du warst, wir waren. A magyarban mindkettő „volt”: Ich war müde (fáradt voltam), Ich hatte Zeit (volt időm).'},
table:[['','sein','haben'],['ich, er, sie','*war*','*hatte*'],['du','*warst*','*hattest*'],['wir, Sie','*waren*','*hatten*'],['ihr','*wart*','*hattet*']],
examples:[{de:'Wo warst du gestern Abend?',en:'Where were you yesterday evening?',hu:'Hol voltál tegnap este?'},{de:'Wir hatten kein Geld.',en:'We had no money.',hu:'Nem volt pénzünk.'},{de:'Das Wetter war wunderbar.',en:'The weather was wonderful.',hu:'Csodálatos volt az idő.'}],
drill:[{en:'I was ill yesterday.',hu:'Tegnap beteg voltam.',de:'Ich ___ gestern krank. (sein)',a:'war'},
{en:'We had no more milk.',hu:'Már nem volt tejünk.',de:'Wir ___ keine Milch mehr. (haben)',a:'hatten'},
{en:'Have you ever been to Berlin? (polite)',hu:'Járt már Berlinben? (magázva)',de:'___ Sie schon einmal in Berlin? (sein)',a:'Waren'},
{en:'It was Mia’s birthday yesterday.',hu:'Miának tegnap volt a születésnapja.',de:'Mia ___ gestern Geburtstag. (haben)',a:'hatte'},
{en:'Why weren’t you at school?',hu:'Miért nem voltál iskolában?',de:'Warum ___ du nicht in der Schule? (sein)',a:'warst'}]},
{title:{en:'The Perfekt with haben: ich habe gegessen',hu:'Perfekt haben-nel: ich habe gegessen'},
targets:['Was haben Sie gestern gemacht','Ich habe einen Kuchen mit Pflaumen gebacken','Da habe ich noch Brötchen gegessen','Frau Brandt hat Tee gekocht','Wie viel Zucker haben Sie genommen'],
text:{en:'To talk about the past, take haben and a second form of the verb: Ich habe Tee gekocht. haben stands in second place, and the other part goes to the very end. Most verbs: ge- and -t (gekocht, gemacht). Many common ones: ge- and -en (gegessen, getrunken). Verbs in -ieren have no ge-: telefoniert, probiert. Learn the special ones by heart.',hu:'A múlthoz haben kell és az ige második alakja: Ich habe Tee gekocht (teát főztem). A haben a második helyen áll, a másik rész a mondat legvégén. A legtöbb ige: ge- és -t (gekocht, gemacht). Sok gyakori ige: ge- és -en (gegessen, getrunken). Az -ieren végű igék nem kapnak ge- részt: telefoniert, probiert. A különleges alakokat tanuld meg kívülről!'},
table:[['verb','who','haben','…','end'],['kochen','Ich','*habe*','Suppe','*ge*koch*t*.'],['kaufen','Du','*hast*','ein Brot','*ge*kauf*t*.'],['essen','Er','*hat*','nichts','*ge*gess*en*.'],['trinken','Wir','*haben*','Tee','*ge*trunk*en*.'],['anrufen','Tom','*hat*','mich','an*ge*ruf*en*.']],
examples:[{de:'Ich habe heute viel gearbeitet.',en:'I’ve worked a lot today.',hu:'Ma sokat dolgoztam.'},{de:'Hast du gut geschlafen?',en:'Did you sleep well?',hu:'Jól aludtál?'},{de:'Wir haben gestern ferngesehen.',en:'We watched TV yesterday.',hu:'Tegnap tévéztünk.'}],
drill:[{en:'Anna cooked a soup.',hu:'Anna levest főzött.',de:'Anna hat eine Suppe ___. (kochen)',a:'gekocht'},
{en:'What did you do yesterday?',hu:'Mit csináltál tegnap?',de:'Was ___ du gestern gemacht?',a:'hast'},
{en:'I ate two rolls.',hu:'Két zsemlét ettem.',de:'Ich habe zwei Brötchen ___. (essen)',a:'gegessen'},
{en:'We bought a new lamp.',hu:'Vettünk egy új lámpát.',de:'Wir haben eine neue Lampe ___. (kaufen)',a:'gekauft'},
{en:'My husband drank too much wine.',hu:'A férjem túl sok bort ivott.',de:'Mein Mann hat zu viel Wein ___. (trinken)',a:'getrunken'}]},
{title:{en:'The Perfekt with sein: sie ist gekommen',hu:'Perfekt sein-nel: sie ist gekommen'},
targets:['Am Dienstag ist sie im Bett geblieben','Am Donnerstag ist Doktor Kern in die Bäckerei gekommen','meine drei Kinder sind sofort ins Bett gegangen'],
text:{en:'Some verbs take sein, not haben. They’re the verbs that take you from A to B (gehen, fahren, kommen, fliegen) or from one state to another (aufstehen, einschlafen). And one odd friend that doesn’t move at all: bleiben. Ich bin gekommen, ich bin aufgestanden, ich bin geblieben. The rest is the same: the second part goes to the end.',hu:'Néhány ige nem haben-nel, hanem sein-nel áll. Ezek azok az igék, amelyek A-ból B-be visznek (gehen, fahren, kommen, fliegen), vagy egyik állapotból a másikba (aufstehen, einschlafen). És egy furcsa barát, amelyik nem is mozog: bleiben. Ich bin gekommen, ich bin aufgestanden, ich bin geblieben. A többi ugyanaz: a második rész a végén áll.'},
table:[['verb','with sein'],['gehen','ich *bin gegangen*'],['fahren','du *bist gefahren*'],['kommen','er *ist gekommen*'],['aufstehen','wir *sind aufgestanden*'],['bleiben','sie *sind geblieben*']],
examples:[{de:'Tom ist mit dem Zug gefahren.',en:'Tom went by train.',hu:'Tom vonattal ment.'},{de:'Ich bin heute spät aufgestanden.',en:'I got up late today.',hu:'Ma későn keltem.'},{de:'Wann seid ihr nach Hause gekommen?',en:'When did you come home? (you all)',hu:'Mikor jöttetek haza?'}],
drill:[{en:'Eva went to Vienna.',hu:'Eva Bécsbe utazott.',de:'Eva ist nach Wien ___. (fahren)',a:'gefahren'},
{en:'We went on foot.',hu:'Gyalog mentünk.',de:'Wir ___ zu Fuß gegangen.',a:'sind'},
{en:'I stayed at home yesterday.',hu:'Tegnap otthon maradtam.',de:'Ich ___ gestern zu Hause geblieben.',a:'bin'},
{en:'When did the bus come?',hu:'Mikor jött a busz?',de:'Wann ist der Bus ___? (kommen)',a:'gekommen'},
{en:'Paul fell asleep at the cinema.',hu:'Paul elaludt a moziban.',de:'Paul ___ im Kino eingeschlafen.',a:'ist'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the dentist’s',hu:'A fogorvosnál'},lines:[
{who:'Zahnarzt',de:'Guten Tag! Welcher Zahn tut Ihnen weh?',en:'Good day! Which tooth hurts? (polite)',hu:'Jó napot! Melyik foga fáj? (magázva)'},
{who:'Tom',de:'Keiner. Ich habe nur Angst vor Ihnen.',en:'None. I’m only afraid of you. (polite)',hu:'Egyik sem. Csak félek Öntől.'},
{who:'Zahnarzt',de:'Warum sind Sie dann gekommen?',en:'Then why did you come? (polite)',hu:'Akkor miért jött el? (magázva)'},
{who:'Tom',de:'Meine Frau hat den Termin gemacht.',en:'My wife made the appointment.',hu:'A feleségem kérte az időpontot.'},
{who:'Zahnarzt',de:'Und wo ist Ihre Frau?',en:'And where’s your wife? (polite)',hu:'És hol a felesége?'},
{who:'Tom',de:'Draußen, vor der Tür. Sie hält die Tür zu.',en:'Outside, in front of the door. She’s holding the door shut.',hu:'Kint, az ajtó előtt. Tartja az ajtót.'}]},
{title:{en:'How was your weekend?',hu:'Milyen volt a hétvégéd?'},lines:[
{who:'Mia',de:'Wie war dein Wochenende?',en:'How was your weekend?',hu:'Milyen volt a hétvégéd?'},
{who:'Paul',de:'Schrecklich. Ich hatte Fieber und bin im Bett geblieben.',en:'Awful. I had a temperature and stayed in bed.',hu:'Szörnyű. Lázas voltam, és ágyban maradtam.'},
{who:'Mia',de:'Oje! Hast du etwas gegessen?',en:'Oh dear! Did you eat anything?',hu:'Jaj! Ettél valamit?'},
{who:'Paul',de:'Ja, meine Mutter hat Hühnersuppe gebracht. Fünf Liter.',en:'Yes, my mother brought chicken soup. Five litres.',hu:'Igen, az anyám hozott húslevest. Öt litert.'},
{who:'Mia',de:'Und jetzt bist du wieder gesund?',en:'And now you’re well again?',hu:'És most már jól vagy?'},
{who:'Paul',de:'Ja. Jetzt habe ich nur noch Angst vor Suppe.',en:'Yes. Now I’m only afraid of soup.',hu:'Igen. Most már csak a levestől félek.'}]}
],
sort:[
{title:{en:'haben or sein in the Perfekt?',hu:'haben vagy sein a Perfektben?'},buckets:['ich habe …','ich bin …'],items:[['gegessen',0],['gegangen',1],['gekauft',0],['gefahren',1],['getrunken',0],['geblieben',1],['gearbeitet',0],['aufgestanden',1],['geschlafen',0],['gekommen',1],['gelesen',0],['eingeschlafen',1]]},
{title:{en:'How many do you have?',hu:'Hány van belőle?'},buckets:[{en:'one',hu:'egy'},{en:'two',hu:'kettő'},{en:'ten',hu:'tíz'}],items:[['Nase',0],['Augen',1],['Finger',2],['Mund',0],['Ohren',1],['Zehen',2],['Kopf',0],['Beine',1],['Hals',0],['Hände',1]]}
],
spot:[
{de:'Ich habe gestern nach Berlin gefahren.',bad:'habe',fix:'Ich bin gestern nach Berlin gefahren.',en:'I went to Berlin yesterday.',hu:'Tegnap Berlinbe utaztam.',why:{en:'from A to B: sein',hu:'A-ból B-be: sein'}},
{de:'Wir haben Suppe gekochen.',bad:'gekochen',fix:'Wir haben Suppe gekocht.',en:'We cooked soup.',hu:'Levest főztünk.',why:{en:'kochen: ge- and -t',hu:'kochen: ge- és -t'}},
{de:'Er hat gegessen einen Apfel.',bad:'gegessen',fix:'Er hat einen Apfel gegessen.',en:'He ate an apple.',hu:'Evett egy almát. (férfi)',why:{en:'the second part goes to the end',hu:'a második rész a végére kerül'}},
{de:'Mein Beine tun weh.',bad:'Mein',fix:'Meine Beine tun weh.',en:'My legs hurt.',hu:'Fáj a lábam.',why:{en:'two legs: meine',hu:'két láb: meine'}},
{de:'Gestern ich war müde.',bad:'ich',fix:'Gestern war ich müde.',en:'I was tired yesterday.',hu:'Tegnap fáradt voltam.',why:{en:'first the time, then the verb',hu:'előbb az idő, aztán az ige'}},
{de:'Das Kind hat Angst von dem Hund.',bad:'von',fix:'Das Kind hat Angst vor dem Hund.',en:'The child is afraid of the dog.',hu:'A gyerek fél a kutyától.',why:{en:'Angst haben vor',hu:'Angst haben vor'}},
{de:'Mein Kopf tut mich weh.',bad:'mich',fix:'Mein Kopf tut mir weh.',en:'My head hurts.',hu:'Fáj a fejem.',why:{en:'it hurts “to me”: mir',hu:'„nekem fáj”: mir'}},
{de:'Eva ist gestern im Bett gebleibt.',bad:'gebleibt',fix:'Eva ist gestern im Bett geblieben.',en:'Eva stayed in bed yesterday.',hu:'Eva tegnap ágyban maradt.',why:{en:'bleiben, geblieben',hu:'bleiben, geblieben'}}
],
truefalse:[
{de:'Lili geht gern zur Ärztin.',ok:false,en:'Lili likes going to the doctor.',hu:'Lili szívesen megy orvoshoz.',why:{en:'She is afraid of injections.',hu:'Fél az injekcióktól.'}},
{de:'Lili hat elf Kuchen probiert.',ok:true,en:'Lili tried eleven cakes.',hu:'Lili tizenegy süteményt kóstolt meg.'},
{de:'Lili hat Fieber.',ok:false,en:'Lili has a temperature.',hu:'Lili lázas.',why:{en:'She has no temperature; she is just full.',hu:'Nincs láza, csak tele van.'}},
{de:'Lili sagt der Ärztin ihr Geheimnis.',ok:true,en:'Lili tells the doctor her secret.',hu:'Lili elárulja a titkát a doktornőnek.'},
{de:'In der Apotheke gibt es ein Kilo Pflaumen.',ok:false,en:'The pharmacy has a kilo of plums.',hu:'A gyógyszertárban van egy kiló szilva.',why:{en:'They don’t have that; the paper is a cake recipe.',hu:'Az nincs; a papíron egy süteményrecept áll.'}},
{de:'Der Papagei ruft dreimal täglich „Aua!“.',ok:true,en:'The parrot calls “Ouch!” three times a day.',hu:'A papagáj naponta háromszor azt kiáltja: „Aú!”'},
{de:'Der Kuchen von der Ärztin war sehr gut.',ok:false,en:'The doctor’s cake was very good.',hu:'A doktornő süteménye nagyon jó volt.',why:{en:'It was awful.',hu:'Szörnyű volt.'}},
{de:'Die Kinder von der Ärztin haben gut geschlafen.',ok:true,en:'The doctor’s children slept well.',hu:'A doktornő gyerekei jól aludtak.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to be afraid of big dogs',hu:'félni a nagy kutyáktól',de:'Angst vor großen Hunden ___',a:'haben'},
{en:'to stay in bed with a temperature',hu:'lázasan ágyban maradni',de:'mit Fieber im Bett ___',a:'bleiben'},
{en:'to go to the dentist',hu:'fogorvoshoz menni',de:'zum Zahnarzt ___',a:'gehen'},
{en:'to pass on a secret',hu:'továbbadni egy titkot',de:'ein Geheimnis ___',a:'weitersagen'},
{en:'to call loudly for help',hu:'hangosan segítségért kiáltani',de:'laut um Hilfe ___',a:'rufen'},
{en:'to cough a lot at night',hu:'éjszaka sokat köhögni',de:'in der Nacht viel ___',a:'husten'},
{en:'to write Grandma a card',hu:'lapot írni a nagymamának',de:'der Oma eine Karte ___',a:'schreiben'},
{en:'to open one’s mouth wide',hu:'nagyra nyitni a száját',de:'den Mund weit ___',a:'aufmachen'},
{en:'to show the prescription at the pharmacy',hu:'megmutatni a receptet a gyógyszertárban',de:'in der Apotheke das Rezept ___',a:'zeigen'},
{en:'to drink tea three times a day',hu:'naponta háromszor teát inni',de:'dreimal täglich Tee ___',a:'trinken'}
],
gaps:[
{en:'I’ve read too much. Now my head hurts.',hu:'Túl sokat olvastam. Most fáj a fejem.',de:'Ich habe zu viel gelesen. Jetzt tut mir der ___ weh.',a:'Kopf'},
{en:'Close your mouth! You’re eating.',hu:'Csukd be a szád! Éppen eszel.',de:'Mach den ___ zu! Du isst gerade.',a:'Mund'},
{en:'My grandpa can’t hear anything with his left ear.',hu:'A nagypapám a bal fülére nem hall.',de:'Mein Opa hört nichts mit dem linken ___.',a:'Ohr'},
{en:'The child is hot. Does it have a temperature?',hu:'Forró a gyerek. Lázas?',de:'Das Kind ist heiß. Hat es ___?',a:'Fieber'},
{en:'You can get the tea at the pharmacy next to the surgery. (polite)',hu:'A teát a rendelő melletti gyógyszertárban kapja meg. (magázva)',de:'Den Tee bekommen Sie in der ___ neben der Praxis.',a:'Apotheke'},
{en:'Ten people are sitting in the waiting room, and they’re all coughing.',hu:'Tíz ember ül a váróban, és mind köhög.',de:'Im ___ sitzen zehn Leute, und alle husten.',a:'Wartezimmer'},
{en:'Drink a glass of salt water three times a day! (polite)',hu:'Igyon naponta háromszor egy pohár sós vizet!',de:'Trinken Sie dreimal ___ ein Glas Wasser mit Salz!',a:'täglich'},
{en:'You’re ill? Get well soon!',hu:'Beteg vagy? Jobbulást!',de:'Du bist krank? ___ Besserung!',a:'Gute'},
{en:'That’s the wrong number. There’s no Anna living here.',hu:'Ez rossz szám. Itt nem lakik semmiféle Anna.',de:'Das ist die ___ Nummer. Hier wohnt keine Anna.',a:'falsche'},
{en:'Since when has your leg been hurting? (polite)',hu:'Mióta fáj a lába? (magázva)',de:'Seit ___ tut Ihnen das Bein weh?',a:'wann'},
{en:'The bus is full. We have to stand.',hu:'Tele van a busz. Állnunk kell.',de:'Der Bus ist ___. Wir müssen stehen.',a:'voll'},
{en:'A hand has five fingers.',hu:'Egy kézen öt ujj van.',de:'Eine Hand hat fünf ___.',a:'Finger'}
],

/* ---------- Build ---------- */
build:[
{en:'Yesterday I worked all day.',hu:'Tegnap egész nap dolgoztam.',de:'Gestern habe ich den ganzen Tag gearbeitet.',ok:['Ich habe gestern den ganzen Tag gearbeitet.']},
{en:'We went to the doctor by bus.',hu:'Busszal mentünk az orvoshoz.',de:'Wir sind mit dem Bus zur Ärztin gefahren.'},
{en:'Have you ever had an injection?',hu:'Kaptál már injekciót?',de:'Hast du schon einmal eine Spritze bekommen?',cap:true},
{en:'My brother got up at ten o’clock.',hu:'A bátyám tízkor kelt fel.',de:'Mein Bruder ist um zehn Uhr aufgestanden.',ok:['Um zehn Uhr ist mein Bruder aufgestanden.']},
{en:'My throat has been hurting since yesterday evening.',hu:'Tegnap este óta fáj a torkom.',de:'Seit gestern Abend tut mir der Hals weh.',ok:['Mir tut seit gestern Abend der Hals weh.','Der Hals tut mir seit gestern Abend weh.']},
{en:'She had a temperature and stayed at home.',hu:'Lázas volt, és otthon maradt. (nő)',de:'Sie hatte Fieber und ist zu Hause geblieben.'},
{en:'What did you eat this morning? (polite)',hu:'Mit evett ma reggel? (magázva)',de:'Was haben Sie heute Morgen gegessen?'},
{en:'The pharmacist didn’t understand the prescription.',hu:'A gyógyszerész nem értette a receptet.',de:'Der Apotheker hat das Rezept nicht verstanden.'},
{en:'As a child I was afraid of cats.',hu:'Gyerekkoromban féltem a macskáktól.',de:'Als Kind hatte ich Angst vor Katzen.',ok:['Ich hatte als Kind Angst vor Katzen.']},
{en:'Please stay in bed for three days! (polite)',hu:'Kérem, maradjon három napig ágyban!',de:'Bleiben Sie bitte drei Tage im Bett!'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Paul war krank, ___ ist er im Bett geblieben.',options:['denn','deshalb','aber','oder'],a:1,en:'Paul was ill, so he stayed in bed.',hu:'Paul beteg volt, ezért ágyban maradt.',why:{en:'the result, with the verb right after it: deshalb',hu:'a következmény, rögtön utána az ige: deshalb'}},
{de:'Paul ist im Bett geblieben, ___ er war krank.',options:['denn','deshalb','dann','oder'],a:0,en:'Paul stayed in bed because he was ill.',hu:'Paul ágyban maradt, mert beteg volt.',why:{en:'the reason, normal word order: denn',hu:'az ok, rendes szórend: denn'}},
{de:'Zuerst war ich bei der Ärztin, ___ bin ich zur Apotheke gegangen.',options:['denn','aber','dann','oder'],a:2,en:'First I was at the doctor’s, then I went to the pharmacy.',hu:'Először az orvosnál voltam, aztán elmentem a gyógyszertárba.',why:{en:'the next step: dann',hu:'a következő lépés: dann'}},
{de:'Mein Hals tut weh, ___ trinke ich Tee.',options:['denn','aber','oder','deshalb'],a:3,en:'My throat hurts, so I’m drinking tea.',hu:'Fáj a torkom, ezért teát iszom.',why:{en:'the result, verb next: deshalb',hu:'a következmény, utána az ige: deshalb'}},
{de:'Emil hat geweint, ___ er hat Angst vor Spritzen.',options:['denn','dann','deshalb','oder'],a:0,en:'Emil cried because he’s afraid of injections.',hu:'Emil sírt, mert fél az injekciótól.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Ich hatte Hunger, ___ der Kühlschrank war leer.',options:['deshalb','dann','aber','oder'],a:2,en:'I was hungry, but the fridge was empty.',hu:'Éhes voltam, de üres volt a hűtő.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Der Bus ist nicht gekommen. ___ sind wir zu Fuß gegangen.',options:['Denn','Deshalb','Oder','Aber'],a:1,en:'The bus didn’t come. That’s why we went on foot.',hu:'Nem jött a busz. Ezért gyalog mentünk.',why:{en:'the result, verb next: Deshalb',hu:'a következmény, utána az ige: Deshalb'}},
{de:'Das ist kein Tee, ___ Suppe!',options:['denn','deshalb','dann','sondern'],a:3,en:'This isn’t tea, it’s soup!',hu:'Ez nem tea, hanem leves!',why:{en:'not A, but B: sondern',hu:'nem ez, hanem az: sondern'}}
],
connect:[
{x:'Ich hatte Kopfschmerzen.',y:'Ich bin früh ins Bett gegangen.',use:'deshalb',de:'Ich hatte Kopfschmerzen, deshalb bin ich früh ins Bett gegangen.',ok:['Ich hatte Kopfschmerzen. Deshalb bin ich früh ins Bett gegangen.','Ich hatte Kopfschmerzen und bin deshalb früh ins Bett gegangen.'],tip:{en:'After deshalb comes the verb.',hu:'A deshalb után az ige jön.'},en:'I had a headache, so I went to bed early.',hu:'Fájt a fejem, ezért korán lefeküdtem.'},
{x:'Eva ist zum Zahnarzt gegangen.',y:'Ihr Zahn hat wehgetan.',use:'denn',de:'Eva ist zum Zahnarzt gegangen, denn ihr Zahn hat wehgetan.',en:'Eva went to the dentist because her tooth hurt.',hu:'Eva fogorvoshoz ment, mert fájt a foga.'},
{x:'Wir haben gegessen.',y:'Wir haben Karten gespielt.',use:'dann',de:'Wir haben gegessen, dann haben wir Karten gespielt.',ok:['Wir haben gegessen. Dann haben wir Karten gespielt.','Wir haben gegessen, und dann haben wir Karten gespielt.','Wir haben gegessen und dann haben wir Karten gespielt.','Wir haben gegessen und dann Karten gespielt.'],en:'We ate, then we played cards.',hu:'Ettünk, aztán kártyáztunk.'},
{x:'Tom hat drei Pizzas gegessen.',y:'Sein Bauch tut weh.',use:'deshalb',de:'Tom hat drei Pizzas gegessen, deshalb tut sein Bauch weh.',ok:['Tom hat drei Pizzas gegessen. Deshalb tut sein Bauch weh.','Tom hat drei Pizzas gegessen, und deshalb tut sein Bauch weh.'],en:'Tom ate three pizzas, so his stomach hurts.',hu:'Tom három pizzát evett, ezért fáj a hasa.'},
{x:'Ich war in der Apotheke.',y:'Die Apotheke war zu.',use:'aber',de:'Ich war in der Apotheke, aber sie war zu.',ok:['Ich war in der Apotheke, aber die Apotheke war zu.'],en:'I went to the pharmacy, but it was closed.',hu:'Voltam a gyógyszertárban, de zárva volt.'},
{x:'Mia ist nicht zur Schule gegangen.',y:'Mia hatte Fieber.',use:'denn',de:'Mia ist nicht zur Schule gegangen, denn sie hatte Fieber.',ok:['Mia ist nicht zur Schule gegangen, denn Mia hatte Fieber.'],en:'Mia didn’t go to school because she had a temperature.',hu:'Mia nem ment iskolába, mert lázas volt.'},
{x:'Paul hat seine Brille vergessen.',y:'Paul hat nichts gesehen.',use:'deshalb',de:'Paul hat seine Brille vergessen, deshalb hat er nichts gesehen.',ok:['Paul hat seine Brille vergessen. Deshalb hat er nichts gesehen.','Paul hat seine Brille vergessen und deshalb nichts gesehen.'],en:'Paul forgot his glasses, so he didn’t see anything.',hu:'Paul elfelejtette a szemüvegét, ezért nem látott semmit.'},
{x:'Ich bin aufgestanden.',y:'Ich habe Kaffee getrunken.',use:'dann',de:'Ich bin aufgestanden, dann habe ich Kaffee getrunken.',ok:['Ich bin aufgestanden. Dann habe ich Kaffee getrunken.','Ich bin aufgestanden, und dann habe ich Kaffee getrunken.','Ich bin aufgestanden und dann habe ich Kaffee getrunken.','Ich bin aufgestanden und habe dann Kaffee getrunken.'],en:'I got up, then I drank coffee.',hu:'Felkeltem, aztán kávét ittam.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'My stomach hurts.',hu:'Fáj a hasam.',de:'Mein Bauch tut weh.',ok:['Mir tut der Bauch weh.','Der Bauch tut mir weh.','Ich habe Bauchschmerzen.']},
{en:'I have a temperature.',hu:'Lázas vagyok.',de:'Ich habe Fieber.'},
{en:'I was tired yesterday.',hu:'Tegnap fáradt voltam.',de:'Gestern war ich müde.',ok:['Ich war gestern müde.']},
{en:'We had no time.',hu:'Nem volt időnk.',de:'Wir hatten keine Zeit.'},
{en:'What did you eat?',hu:'Mit ettél?',de:'Was hast du gegessen?'},
{en:'I slept well.',hu:'Jól aludtam.',de:'Ich habe gut geschlafen.'},
{en:'He went home.',hu:'Hazament. (férfi)',de:'Er ist nach Hause gegangen.'},
{en:'Since when have you been ill? (polite)',hu:'Mióta beteg? (magázva)',de:'Seit wann sind Sie krank?'},
{en:'She’s afraid of dogs.',hu:'Fél a kutyáktól. (nő)',de:'Sie hat Angst vor Hunden.'},
{en:'I stayed at home.',hu:'Otthon maradtam.',de:'Ich bin zu Hause geblieben.'},
{en:'Did you drink tea?',hu:'Ittál teát?',de:'Hast du Tee getrunken?'},
{en:'Get well soon!',hu:'Jobbulást!',de:'Gute Besserung!'}
],
fromStory:[
{en:'What hurts? (polite)',hu:'Mi fáj Önnek?',de:'Was tut Ihnen weh?'},
{en:'Since yesterday evening.',hu:'Tegnap este óta.',de:'Seit gestern Abend.'},
{en:'You don’t have a temperature. (polite)',hu:'Nincs láza. (magázva)',de:'Sie haben kein Fieber.'},
{en:'Unfortunately we don’t have that.',hu:'Az sajnos nincs.',de:'Das haben wir leider nicht.'},
{en:'You’re just full. (polite)',hu:'Csak tele van. (magázva)',de:'Sie sind nur voll.'},
{en:'My grandma only told me.',hu:'A nagymamám csak nekem mondta el.',de:'Meine Oma hat es nur mir gesagt.'}
],

/* ---------- Talk ---------- */
talk:{de:'Du bist krank und gehst zur Ärztin. Was tut dir weh, seit wann, und was hast du gestern gemacht?',en:'You’re ill and you go to the doctor. What hurts, since when, and what did you do yesterday?',hu:'Beteg vagy, és orvoshoz mész. Mi fáj, mióta, és mit csináltál tegnap?',
steps:[
{name:{en:'What hurts?',hu:'Mi fáj?'},say:['Mein / Meine … tut / tun weh.','Ich habe Kopfschmerzen / Fieber.']},
{name:{en:'Since when?',hu:'Mióta?'},say:['Seit gestern …','Am Montag war ich …']},
{name:{en:'What did you do yesterday?',hu:'Mit csináltál tegnap?'},say:['Ich habe … gegessen / getrunken.','Ich bin … gegangen.']},
{name:{en:'What do you want to know?',hu:'Mit szeretnél tudni?'},say:['Muss ich im Bett bleiben?','Darf ich …?']}],
words:['war','hatte','dann','deshalb','denn','seit','gestern','wehtun','im Bett bleiben','Angst haben vor'],
model:'Guten Tag, Frau Doktor! Mein Hals tut weh, und ich huste viel. Ich bin seit Sonntag krank. Am Samstag war ich im Park. Es war warm, deshalb habe ich drei Eis gegessen. Dann hat es geregnet, und ich bin ohne Schirm nach Hause gegangen. Am Abend hatte ich schon Fieber. Gestern bin ich im Bett geblieben und habe viel Tee getrunken. Muss ich eine Spritze bekommen? Ich habe Angst vor Spritzen!'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'At the doctor’s.',hu:'Az orvosnál.'},lines:[
{who:'Doktor Kern',de:'Was tut Ihnen weh, Herr Blum?',en:'What hurts, Mr Blum? (polite)',hu:'Mi fáj Önnek, Blum úr?'},
{who:'Herr Blum',de:'Mein Bein. Seit Samstag.',en:'My leg. Since Saturday.',hu:'A lábam. Szombat óta.'},
{who:'Doktor Kern',de:'Haben Sie Sport gemacht?',en:'Did you do any sport? (polite)',hu:'Sportolt? (magázva)'},
{who:'Herr Blum',de:'Ich habe Fußball gesehen. Vier Stunden, auf dem Sofa.',en:'I watched football. Four hours, on the sofa.',hu:'Focit néztem. Négy órát, a kanapén.'},
{who:'Doktor Kern',de:'Davon tut das Bein nicht weh.',en:'That doesn’t make a leg hurt.',hu:'Attól nem fáj a láb.'},
{who:'Herr Blum',de:'Doch! Meine Katze hat auf meinem Bein geschlafen, und sie ist sehr schwer.',en:'It does! My cat slept on my leg, and she’s very heavy.',hu:'De igen! A macskám a lábamon aludt, és nagyon nehéz.'},
{who:'Doktor Kern',de:'Dann bleiben Sie im Bett. Aber ohne Katze!',en:'Then stay in bed. But without the cat! (polite)',hu:'Akkor maradjon ágyban. De macska nélkül!'}],
questions:[
{q:'Was tut Herrn Blum weh?',en:'What hurts Mr Blum?',hu:'Mi fáj Blum úrnak?',options:['Der Kopf','Das Bein','Der Hals'],a:1},
{q:'Was hat er am Samstag gemacht?',en:'What did he do on Saturday?',hu:'Mit csinált szombaton?',options:['Er hat Fußball gesehen.','Er hat Fußball gespielt.','Er ist spazieren gegangen.'],a:0},
{q:'Wer hat auf seinem Bein geschlafen?',en:'Who slept on his leg?',hu:'Ki aludt a lábán?',options:['Sein Hund','Seine Frau','Seine Katze'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Eva calls her boss.',hu:'Eva a főnökét hívja.'},lines:[
{who:'Eva',de:'Guten Morgen, Herr Stein, hier ist Eva Lang. Ich kann heute leider nicht zur Arbeit kommen. Ich habe seit gestern Abend Fieber, und mein Kopf tut weh. Um neun gehe ich zur Ärztin.',en:'Good morning, Mr Stein, this is Eva Lang. Unfortunately I can’t come to work today. I’ve had a temperature since yesterday evening, and my head hurts. I’m going to the doctor at nine.',hu:'Jó reggelt, Stein úr, itt Eva Lang. Ma sajnos nem tudok bemenni dolgozni. Tegnap este óta lázas vagyok, és fáj a fejem. Kilenckor megyek orvoshoz.'},
{who:'Eva',de:'Und noch etwas: In meinem Büro steht ein Käsekuchen. Bitte essen Sie ihn nicht! Ich habe ihn gestern probiert.',en:'And one more thing: there’s a cheesecake in my office. Please don’t eat it! I tried it yesterday.',hu:'És még valami: az irodámban van egy túrótorta. Kérem, ne egyen belőle! Tegnap megkóstoltam.'}],
questions:[
{q:'Seit wann hat Eva Fieber?',en:'Since when has Eva had a temperature?',hu:'Mióta lázas Eva?',options:['Seit heute Morgen','Seit Sonntag','Seit gestern Abend'],a:2},
{q:'Wann geht sie zur Ärztin?',en:'When is she going to the doctor?',hu:'Mikor megy orvoshoz?',options:['Um neun','Um acht','Am Abend'],a:0},
{q:'Was hat sie gestern gegessen?',en:'What did she eat yesterday?',hu:'Mit evett tegnap?',options:['Suppe','Käsekuchen','Nichts'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'At the pharmacy.',hu:'A gyógyszertárban.'},lines:[
{who:'Mia',de:'Guten Tag! Ich brauche etwas gegen Husten.',en:'Good day! I need something for a cough.',hu:'Jó napot! Köhögésre kérek valamit.'},
{who:'Apotheker',de:'Für Sie?',en:'For you? (polite)',hu:'Önnek?'},
{who:'Mia',de:'Nein, für meinen Mann. Er hustet die ganze Nacht, und ich kann nicht schlafen.',en:'No, for my husband. He coughs all night, and I can’t sleep.',hu:'Nem, a férjemnek. Egész éjjel köhög, és nem tudok aludni.'},
{who:'Apotheker',de:'Dieser Saft hier ist gut, dreimal täglich. Er schläft dann wie ein Kind.',en:'This syrup here is good, three times a day. He’ll sleep like a child then.',hu:'Ez a szirup jó, naponta háromszor. Attól úgy fog aludni, mint egy gyerek.'},
{who:'Mia',de:'Wunderbar! Und haben Sie auch etwas für meine Ohren?',en:'Wonderful! And do you have something for my ears, too? (polite)',hu:'Csodás! És a fülemre is van valamijük?'},
{who:'Apotheker',de:'Warum, tun sie weh?',en:'Why, do they hurt?',hu:'Miért, fáj?'},
{who:'Mia',de:'Nein. Aber er singt auch.',en:'No. But he also sings.',hu:'Nem. De énekel is.'}],
questions:[
{q:'Wer hustet?',en:'Who has a cough?',hu:'Ki köhög?',options:['Mia','Mias Mann','Mias Kind'],a:1},
{q:'Wie oft muss er den Saft nehmen?',en:'How often does he have to take the syrup?',hu:'Hányszor kell bevennie a szirupot?',options:['Dreimal täglich','Einmal täglich','Nur in der Nacht'],a:0},
{q:'Warum braucht Mia etwas für die Ohren?',en:'Why does Mia need something for her ears?',hu:'Miért kell Miának valami a fülére?',options:['Sie tun weh.','Sie hat Fieber.','Ihr Mann singt.'],a:2}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A health tip.',hu:'Egészségügyi tanács.'},lines:[
{who:'Moderator',de:'Liebe Hörer, waren Sie heute müde? Hatten Sie Kopfschmerzen? Dann haben Sie vielleicht zu wenig getrunken. Trinken Sie täglich zwei Liter Wasser! Kaffee zählt leider nicht. Meine Kollegin hat gestern acht Tassen Kaffee getrunken. Sie ist um elf ins Bett gegangen, und um drei hat sie die Küche geputzt.',en:'Dear listeners, were you tired today? Did you have a headache? Then maybe you drank too little. Drink two litres of water a day! Coffee doesn’t count, unfortunately. My colleague drank eight cups of coffee yesterday. She went to bed at eleven, and at three she cleaned the kitchen. (polite)',hu:'Kedves hallgatóink, fáradtak voltak ma? Fájt a fejük? Akkor talán túl keveset ittak. Igyanak naponta két liter vizet! A kávé sajnos nem számít. A kolléganőm tegnap nyolc csésze kávét ivott. Tizenegykor lefeküdt, háromkor pedig kitakarította a konyhát. (magázva)'}],
questions:[
{q:'Wie viel Wasser soll man trinken?',en:'How much water should you drink?',hu:'Mennyi vizet kell inni?',options:['Acht Tassen','Zwei Liter am Tag','Drei Liter am Tag'],a:1},
{q:'Wann ist die Kollegin ins Bett gegangen?',en:'When did the colleague go to bed?',hu:'Mikor feküdt le a kolléganő?',options:['Um acht','Um drei','Um elf'],a:2},
{q:'Was hat die Kollegin um drei gemacht?',en:'What did the colleague do at three?',hu:'Mit csinált a kolléganő háromkor?',options:['Sie hat geputzt.','Sie hat geschlafen.','Sie hat Kaffee getrunken.'],a:0}]}
],
dictation:[
{de:'Mein Finger ist dick und tut sehr weh.',en:'My finger is swollen and hurts a lot.',hu:'Fel van dagadva az ujjam, és nagyon fáj.'},
{de:'Gestern hatten wir Besuch aus Berlin.',en:'Yesterday we had visitors from Berlin.',hu:'Tegnap vendégeink voltak Berlinből.'},
{de:'Hast du das Rezept in der Apotheke gezeigt?',en:'Did you show the prescription at the pharmacy?',hu:'Megmutattad a receptet a gyógyszertárban?'},
{de:'Am Montag bin ich um fünf aufgestanden.',en:'On Monday I got up at five.',hu:'Hétfőn ötkor keltem.'},
{de:'Der Koffer war schwer, deshalb haben wir ein Taxi genommen.',en:'The suitcase was heavy, so we took a taxi.',hu:'Nehéz volt a bőrönd, ezért taxival mentünk.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'You can’t go to work or to school today. Write a message.',hu:'Ma nem tudsz munkába vagy iskolába menni. Írj üzenetet!'},words:['das Fieber','der Hals','gestern Abend','die Ärztin','im Bett bleiben','wehtun'],model:'Guten Morgen, Frau Berg! Ich bin krank. Gestern Abend hatte ich schon Fieber, und heute ist mein Hals ganz rot. Ich gehe um zehn zur Ärztin. Hoffentlich bekomme ich keine Spritze, denn das kann wehtun! Heute muss ich im Bett bleiben. Viele Grüße, Paul Wolf'},
{task:{en:'What did you do yesterday? Write about your day.',hu:'Mit csináltál tegnap? Írj a napodról!'},words:['gestern','schreiben','wirklich','noch einmal','voll','rufen'],model:'Gestern war wirklich schön. Ich habe lange geschlafen. Dann bin ich mit Mia in den Park gegangen, aber der Park war voll. Wir haben Eis gegessen, dann noch einmal Eis. Am Abend hat meine Mutter gerufen, und wir haben gekocht. Jetzt muss ich Oma eine Karte schreiben.'},
{task:{en:'Write down your grandma’s best advice for a cold.',hu:'Írd le a nagymamád legjobb tanácsát megfázás ellen!'},words:['der Kamillentee','dreimal','täglich','husten','die Nase','gute Besserung'],model:'Lieber Ben, du musst immer noch husten? Meine Oma sagt: Trink dreimal täglich Kamillentee, und iss viel Suppe. Deine Nase ist rot? Dann bleib zu Hause! Und meine Oma sagt noch: Kein Handy im Bett! Sie hatte noch nie Fieber. Sie ist neunzig. Gute Besserung! Deine Eva'}
]
});
