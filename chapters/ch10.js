/* ==========================================================================
   Chapter 10, level A1: Im Aufzug (In the lift)
   The review of A1. Grammar: verbs, separable verbs and modal verbs; Nominativ,
   Akkusativ, Dativ; questions, time and place; a challenge: what happened yesterday.
   Verbs with extra words: aufmachen, zumachen, warten auf, recht haben.
   Connectors: und, aber, oder, denn, dann, deshalb.
   Listening: a lift that talks, a voicemail from the third floor, two new
   neighbours, a radio quiz; dictation.
   Content only; the page is ch10.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch10',n:10,level:'A1',review:true,
title:'Im Aufzug',
titles:{en:'In the lift',hu:'A liftben'},
blurb:{en:'Six people, one parrot and one bowl of potato salad are stuck in the lift for an hour. Somebody pressed the red button. But who?',hu:'Hat ember, egy papagáj és egy fazék krumplisaláta egy órára bent reked a liftben. Valaki megnyomta a piros gombot. De ki?'},
names:['Lili','Jonas','Brandt','Lauch','Emil','Sonntag','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Ungarn','Deutsch','Berlin','Wien','Freitag','Donnerstag'],

/* ---------- Story ---------- */
pages:
[
["Es ist Freitag, sechs Uhr. Lili hat gearbeitet, und dann hat sie eingekauft: Brot, Milch und einen Kuchen. Sie ist müde, also nimmt sie den Aufzug. Jonas ist schon da, mit einer Gitarre und einem Buch. Dann steigen Frau Brandt mit einem Topf und Herr Lauch mit dem Papagei ein. Zum Schluss kommen Frau Sonntag und Emil.",
"„Guten Tag“, sagen alle. Dann sieht jeder seine Schuhe an, denn im Aufzug spricht man nicht. Jonas hat zuerst gedrückt, also fährt der Aufzug nach ganz oben. Aber hinter dem zweiten Stock bleibt er stehen.",
"„Was war das?“, fragt Lili.",
"Jonas will die Tür aufmachen, aber er kann nicht. An der Wand gibt es ein Telefon, und Frau Brandt ruft den Techniker an. „Er kommt in einer Stunde“, sagt sie. „Wir müssen auf ihn warten.“",
"„Eine Stunde!“, ruft Frau Sonntag. „Ich muss kochen, ich muss waschen, und ich muss meine Mutter anrufen!“",
"„Du kannst sie nicht anrufen“, sagt Emil. „Du hast dein Handy vergessen. Und du kannst hier auch nicht waschen.“ Emil hat recht. Seine Mutter setzt sich auf den Boden. „Eine Stunde“, sagt sie noch einmal, aber jetzt klingt es wie Urlaub.",
"Lili macht ihre Tasche auf. „Wer möchte Brot und Kuchen?“, fragt sie. „Und was ist in Ihrem Topf, Frau Brandt?“",
"„Kartoffelsalat“, sagt Frau Brandt.",
"Es gibt keine Teller, und es gibt nur eine Gabel. Aber alle haben Hunger. Der Topf geht von Hand zu Hand, und Jonas spielt leise Gitarre. Herr Lauch ist sehr still.",
"„Wohnen Sie schon lange hier?“, fragt Lili ihn.",
"„Seit dreißig Jahren“, sagt er.",
"„Und wir kennen uns gar nicht“, sagt Jonas. „Das ist doch dumm. Kommt, wir spielen ein Spiel! Jeder muss eine Frage beantworten: Was hast du gestern gemacht?“"],
["Frau Brandt fängt an. „Gestern war ich tanzen“, sagt sie.",
"„Sie?“, ruft Jonas.",
"„Jeden Donnerstag, seit vierzig Jahren. Mein Partner ist sehr klein, aber er tanzt wunderbar.“",
"„Ich habe gestern ein Gedicht geschrieben“, sagt Jonas. „Für wen, das sage ich nicht.“ Sein Gesicht ist so rot wie Frau Brandts Brille.",
"Frau Sonntag denkt kurz nach. „Ich bin mit meinem Bus zum Schloss gefahren“, sagt sie. „Dort sind alle ausgestiegen. Dann habe ich den Motor ausgemacht und zehn Minuten geschlafen. Es war mein schönster Moment in dieser Woche.“",
"„Ich habe einen Zahn verloren“, sagt Emil stolz und macht den Mund weit auf.",
"„Und ich habe heute Nacht geträumt“, sagt Lili. „Ich war in Ungarn, bei meiner Mutter, und sie hat mich etwas gefragt. Und ich habe auf Deutsch geantwortet! Das war das erste Mal.“",
"Alle klatschen. Dann sehen sie Herrn Lauch an. „Und Sie?“, fragt Lili. „Was haben Sie gestern gemacht?“",
"„Ich habe Suppe gekocht“, sagt er. „Zwei Teller. Und dann habe ich mit niemandem gesprochen, nur mit dem Papagei.“",
"Niemand sagt etwas. In diesem Moment klopft es, und der Techniker macht die Tür auf. „Guten Abend!“, sagt er. „Der Aufzug ist gar nicht kaputt. Jemand hat auf den roten Knopf gedrückt.“",
"Alle sehen Emil an. „Ich war es nicht!“, ruft er. Dann sehen sie den Papagei an, und der Papagei sieht Herrn Lauch an.",
"„Es tut mir leid“, sagt Herr Lauch ganz leise. „Ihr sagt immer Guten Tag, und dann seid ihr weg. Ich hatte nur eine Frage: Wer seid ihr?“",
"Frau Brandt nimmt noch einen Löffel Kartoffelsalat. „Junger Mann“, sagt sie zum Techniker, „machen Sie die Tür bitte wieder zu! Wir sind noch nicht fertig.“",
"Seit diesem Freitag sagt im Haus niemand mehr nur „Guten Tag“. Man sagt: „Guten Tag. Und was hast du gestern gemacht?“ Und Herr Lauch hat jeden Tag eine Antwort. Am Sonntag war sie besonders kurz: „Ich hatte Besuch. Neun Teller!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"eingekauft":["(einkaufen) done the shopping","(einkaufen) bevásárolt"],"Brot":["bread","kenyér"],"Milch":["milk","tej"],"Kuchen":["cake","sütemény"],"müde":["tired","fáradt"],"Aufzug":["lift","lift"],"Jonas":["Jonas","Jonas"],"Gitarre":["guitar","gitár"],"steigen":["(einsteigen) get in","(einsteigen) beszállnak"],
"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"Topf":["pot","fazék, cserép"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Papagei":["parrot","papagáj"],"Schluss":["(zum Schluss) last of all","(zum Schluss) végül"],"Sonntag":["Sunday; Sonntag (surname)","vasárnap; Sonntag (vezetéknév)"],"Emil":["Emil","Emil"],"Schuhe":["shoes","cipők"],"gedrückt":["(drücken) pressed","(drücken) megnyomott"],"Stock":["floor, storey","emelet"],
"aufmachen":["open","kinyitni"],"Wand":["wall","fal"],"ruft":["calls; (anrufen) phones","kiált; (anrufen) felhívja"],"Techniker":["technician","szerelő"],"warten":["wait","várni"],"kochen":["cook","főzni"],"waschen":["wash","mosni"],"anrufen":["call, phone","felhívni"],"vergessen":["forget","felejtse el, elfelejteni"],"recht":["(recht haben) to be right","(recht haben) igaza van"],
"setzt":["(sich setzen) sits down","(sich setzen) leül"],"Boden":["floor","padló"],"klingt":["sounds","hangzik"],"Urlaub":["holiday","szabadság"],"macht":["makes; (aufmachen) opens","csinál; (aufmachen) kinyitja"],"Tasche":["bag","táska"],"Kartoffelsalat":["potato salad","krumplisaláta"],"Teller":["plate","tányér"],"Gabel":["fork","villa"],"Hunger":["(Hunger haben) to be hungry","(Hunger haben) éhesnek lenni"],
"spielt":["plays","játszik"],"still":["quiet","csendes"],"wohnen":["live","lakni, laknak"],"gar":["(gar nichts) nothing at all","(gar nichts) semmit sem"],"dumm":["silly","butaság"],"spielen":["play","játszani"],"Spiel":["game","játék"],"beantworten":["answer","megválaszolni"],"fängt":["(anfangen) begins","(anfangen) kezdődik, elkezdi"],"tanzen":["dance; dancing","táncolnak, táncolni"],
"vierzig":["forty","negyven"],"Partner":["partner","partner"],"tanzt":["dances","táncol"],"wunderbar":["wonderful","csodálatos"],"Gedicht":["poem","vers"],"Gesicht":["face","arc"],"Brandts":["Brandt’s","Brandt …-ja"],"Brille":["glasses","szemüveg"],"Bus":["bus","busz"],"Schloss":["castle","vár, kastély"],
"ausgestiegen":["(aussteigen) got out","(aussteigen) kiszállt"],"Motor":["engine","motor"],"ausgemacht":["(ausmachen) switched off","(ausmachen) kikapcsolt"],"geschlafen":["(schlafen) slept","(schlafen) aludt"],"schönster":["loveliest","legszebb"],"Moment":["moment","pillanat"],"Zahn":["tooth","fog"],"verloren":["(verlieren) lost","(verlieren) elveszített"],"stolz":["proud","büszke"],"Mund":["mouth","száj"],
"weit":["far; wide","messze; nagyra"],"geträumt":["(träumen) dreamt","(träumen) álmodott"],"Ungarn":["Hungary","Magyarország"],"Deutsch":["German","német, németül"],"geantwortet":["(antworten) answered","(antworten) válaszolt"],"klatschen":["clap","tapsolnak"],"Suppe":["soup","leves"],"gekocht":["(kochen) cooked, made","(kochen) főzött"],"klopft":["(es klopft) there’s a knock","(es klopft) kopognak"],"kaputt":["broken","rossz, elromlott"],
"Knopf":["button","gomb"],"tut":["(wehtun) hurts","(wehtun) fáj"],"leid":["(es tut mir leid) I’m sorry","(es tut mir leid) sajnálom"],"Löffel":["spoon","kanál"],"fertig":["finished, ready","kész"],"besonders":["especially","különösen"],"Besuch":["visitors","látogatók"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'In the lift',hu:'A liftben'},words:[
{de:'der Techniker',en:'the technician',hu:'szerelő'},
{de:'die Tür',en:'the door',hu:'ajtó'},
{de:'der Boden',en:'the floor',hu:'padló'},
{de:'der Stock',en:'the floor (of a house)',hu:'emelet'},
{de:'die Minute',en:'the minute',hu:'perc',forms:['Minuten']},
{de:'der Topf',en:'the pot',hu:'fazék'},
{de:'die Gitarre',en:'the guitar',hu:'gitár'},
{de:'das Spiel',en:'the game',hu:'játék'}]},
{name:{en:'People and things',hu:'Emberek és dolgok'},words:[
{de:'der Papagei',en:'the parrot',hu:'papagáj'},
{de:'die Mutter',en:'the mother',hu:'anya'},
{de:'der Partner',en:'the partner',hu:'partner'},
{de:'die Hand',en:'the hand',hu:'kéz'},
{de:'das Gesicht',en:'the face',hu:'arc'},
{de:'der Mund',en:'the mouth',hu:'száj'},
{de:'das Brot',en:'the bread',hu:'kenyér'},
{de:'die Milch',en:'the milk',hu:'tej'}]},
{name:{en:'Verbs in two parts',hu:'Kétrészes igék'},words:[
{de:'aufmachen',en:'to open',hu:'kinyitni',sep:'auf',forms:['macht']},
{de:'zumachen',en:'to close',hu:'becsukni',sep:'zu',forms:['machen Sie die Tür bitte wieder zu']},
{de:'einkaufen',en:'to do the shopping',hu:'bevásárolni',sep:'ein',forms:['eingekauft']},
{de:'anrufen',en:'to call (on the phone)',hu:'felhívni',sep:'an'},
{de:'anfangen',en:'to begin',hu:'elkezdeni',sep:'an',forms:['fängt']},
{de:'aussteigen',en:'to get off, to get out',hu:'kiszállni',sep:'aus',forms:['ausgestiegen']},
{de:'stehen bleiben',en:'to stop (moving)',hu:'megállni',forms:['bleibt er stehen']},
{de:'Hunger haben',en:'to be hungry',hu:'éhesnek lenni',forms:['haben Hunger']}]},
{name:{en:'More verbs',hu:'További igék'},words:[
{de:'warten auf',en:'to wait for',hu:'várni valakire',c:'Akk',forms:['auf ihn warten']},
{de:'recht haben',en:'to be right',hu:'igaza van valakinek',forms:['hat recht']},
{de:'sprechen mit',en:'to talk to',hu:'beszélni valakivel',c:'Dat',forms:['mit niemandem gesprochen']},
{de:'fahren mit',en:'to go by (bus, train)',hu:'utazni valamivel',c:'Dat',forms:['gefahren']},
{de:'kennen',en:'to know (a person)',hu:'ismerni'},
{de:'tanzen',en:'to dance',hu:'táncolni'},
{de:'müssen',en:'must, to have to',hu:'kell, muszáj',forms:['muss']},
{de:'wollen',en:'to want to',hu:'akarni',forms:['will']}]},
{name:{en:'When and how',hu:'Mikor és hogyan'},words:[
{de:'gestern',en:'yesterday',hu:'tegnap'},
{de:'der Freitag',en:'the Friday',hu:'péntek'},
{de:'die Woche',en:'the week',hu:'hét (hétfőtől vasárnapig)'},
{de:'immer',en:'always',hu:'mindig'},
{de:'denn',en:'because',hu:'mert, ugyanis'},
{de:'leise',en:'quietly',hu:'halkan'},
{de:'stolz',en:'proud',hu:'büszke'},
{de:'dumm',en:'stupid, silly',hu:'buta'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Review: verbs, separable verbs and modal verbs',hu:'Ismétlés: igék, elváló igék és módbeli igék'},
targets:['Frau Brandt fängt an','Wir müssen auf ihn warten','Du kannst sie nicht anrufen','Jonas will die Tür aufmachen','Lili macht ihre Tasche auf','machen Sie die Tür bitte wieder zu'],
text:{en:'In a German sentence the verb sits in second place, like a driver. But many sentences have a second part, and it always sits at the very end: the small word (Ich mache die Tür auf) or the whole verb after können, müssen, wollen, dürfen (Ich kann die Tür nicht aufmachen). Between the two there is room for everything else.',hu:'A német mondatban az ige a második helyen ül, mint a sofőr. Sok mondatnak azonban van egy második része is, és az mindig a legvégén áll: az igekötő (Ich mache die Tür auf) vagy können, müssen, wollen, dürfen után a teljes ige (Ich kann die Tür nicht aufmachen). A kettő között minden másnak van helye.'},
table:[['','2nd place','…','end'],['Ich','*wohne*','in Wien.',''],['Ich','*mache*','das Fenster','*auf*.'],['Ich','*muss*','heute noch','*einkaufen*.'],['Wann','*fängt*','das Spiel','*an*?']],
examples:[{de:'Der Film fängt an, mach bitte das Licht aus!',en:'The film’s starting, please turn off the light!',hu:'Kezdődik a film, kapcsold le a villanyt, kérlek!'},{de:'Du musst deine Mutter anrufen.',en:'You have to call your mother.',hu:'Fel kell hívnod az anyádat.'},{de:'Er liest gern, aber er schläft immer ein.',en:'He likes reading, but he always falls asleep.',hu:'Szívesen olvas, de mindig elalszik. (férfi)'}],
drill:[{en:'Please close the window, I’m cold!',hu:'Csukd be, kérlek, az ablakot, fázom!',de:'Mach bitte das Fenster ___, mir ist kalt! (zumachen)',a:'zu'},
{en:'Tom can’t come today.',hu:'Tom ma nem tud jönni.',de:'Tom ___ heute nicht kommen. (können)',a:'kann'},
{en:'On Saturday we get up late.',hu:'Szombaton későn kelünk.',de:'Wir stehen am Samstag spät ___.',a:'auf'},
{en:'Eva speaks German with the children.',hu:'Eva németül beszél a gyerekekkel.',de:'Eva ___ mit den Kindern Deutsch. (sprechen)',a:'spricht'},
{en:'Do you still have to do the shopping today? (you all)',hu:'Ma még be kell vásárolnotok?',de:'Müsst ihr heute noch ___? (einkaufen)',a:'einkaufen'}]},
{title:{en:'Review: Nominativ, Akkusativ, Dativ',hu:'Ismétlés: Nominativ, Akkusativ, Dativ'},
targets:['Der Topf geht von Hand zu Hand','Lili hat gearbeitet','mit einer Gitarre und einem Buch','hinter dem zweiten Stock','der Papagei sieht Herrn Lauch an','mit meinem Bus zum Schloss'],
text:{en:'Three questions help. Who does it? Nominativ: der Hund. Whom or what? Akkusativ: den Hund; only der words change. With whom, or where is it? Dativ: dem Hund, der Katze, dem Kind. After mit, zu, bei, nach, von, aus it’s always the Dativ. After in, an, auf, unter it’s the Dativ when nothing moves: Er sitzt auf dem Boden.',hu:'Három kérdés segít. Ki csinálja? Nominativ: der Hund. Kit, mit? Akkusativ: den Hund; csak a der szavak változnak. Kivel, vagy hol van? Dativ: dem Hund, der Katze, dem Kind. A mit, zu, bei, nach, von, aus után mindig Dativ áll. Az in, an, auf, unter után akkor Dativ, ha semmi sem mozog: Er sitzt auf dem Boden.'},
table:[['','der','die','das'],['Nominativ','*der* / *ein* Hund','*die* / *eine* Katze','*das* / *ein* Kind'],['Akkusativ','*den* / *einen* Hund','*die* / *eine* Katze','*das* / *ein* Kind'],['Dativ','*dem* / *einem* Hund','*der* / *einer* Katze','*dem* / *einem* Kind'],['ich, du, er','mich, dich, ihn','mir, dir, ihm','']],
examples:[{de:'Der Hund sieht den Mann an.',en:'The dog looks at the man.',hu:'A kutya ránéz a férfira.'},{de:'Die Katze schläft auf dem Tisch.',en:'The cat is sleeping on the table.',hu:'A macska az asztalon alszik.'},{de:'Ich gehe mit meiner Schwester zum Markt.',en:'I’m going to the market with my sister.',hu:'A nővéremmel megyek a piacra.'}],
drill:[{en:'Anna has a brother in Berlin.',hu:'Annának van egy bátyja Berlinben.',de:'Anna hat ___ Bruder in Berlin. (ein Bruder)',a:'einen'},
{en:'We’re going by train.',hu:'Vonattal megyünk.',de:'Wir fahren mit ___ Zug. (der Zug)',a:'dem'},
{en:'The keys are in the bag.',hu:'A kulcsok a táskában vannak.',de:'Die Schlüssel sind in ___ Tasche. (die Tasche)',a:'der'},
{en:'I like the skirt. I’m buying it.',hu:'Tetszik a szoknya. Megveszem.',de:'Der Rock gefällt ___. Ich kaufe ihn. (ich)',a:'mir'},
{en:'Where’s Paul? I’m looking for him.',hu:'Hol van Paul? Őt keresem.',de:'Wo ist Paul? Ich suche ___.',a:'ihn'}]},
{title:{en:'Review: questions, time and place',hu:'Ismétlés: kérdések, idő és hely'},
targets:['Was war das','Wer möchte Brot und Kuchen','was ist in Ihrem Topf','Wohnen Sie schon lange hier','Was haben Sie gestern gemacht','Wer seid ihr'],
text:{en:'Two kinds of questions. With a question word: wer, was, wo, wann, wie, warum, woher, wohin; then comes the verb. Without one, for yes and no: the verb goes first. For the answer remember: time before place. And whatever opens the sentence, the verb stays second: Am Freitag um sechs fährt Lili mit dem Aufzug nach oben.',hu:'Kétféle kérdés van. Kérdőszóval: wer, was, wo, wann, wie, warum, woher, wohin; utána az ige jön. Kérdőszó nélkül, ha igen vagy nem a válasz: az ige áll elöl. A válasznál ne feledd: idő a hely előtt. És bármi kezdi a mondatot, az ige a második helyen marad: Am Freitag um sechs fährt Lili mit dem Aufzug nach oben.'},
table:[['question','answer'],['*Wer?*','Frau Brandt'],['*Wo?*','im Aufzug'],['*Wohin?*','nach Hause, zum Markt'],['*Woher?*','aus Ungarn'],['*Wann?*','am Freitag um sechs'],['*Mit wem?*','mit dem Papagei']],
examples:[{de:'Wohin gehst du heute Abend?',en:'Where are you going this evening?',hu:'Hová mész ma este?'},{de:'Mit wem hast du telefoniert?',en:'Who were you on the phone with?',hu:'Kivel telefonáltál?'},{de:'Ich fahre am Montag mit dem Bus nach Wien.',en:'I’m going to Vienna by bus on Monday.',hu:'Hétfőn busszal megyek Bécsbe.'}],
drill:[{en:'Where are you from? – From Italy.',hu:'Honnan jössz? – Olaszországból.',de:'___ kommst du? – Aus Italien.',a:'Woher'},
{en:'Where are you going? – To Hamburg. (polite)',hu:'Hová utazik? – Hamburgba. (magázva)',de:'___ fahren Sie? – Nach Hamburg.',a:'Wohin'},
{en:'Who do you play tennis with?',hu:'Kivel teniszezel?',de:'Mit ___ spielst du Tennis?',a:'wem'},
{en:'When does the concert start? – At eight.',hu:'Mikor kezdődik a koncert? – Nyolckor.',de:'___ fängt das Konzert an? – Um acht.',a:'Wann'},
{en:'On Monday I’m going to the dentist.',hu:'Hétfőn fogorvoshoz megyek.',de:'___ Montag gehe ich zum Zahnarzt.',a:'Am'}]},
{title:{en:'Challenge: tell us about yesterday',hu:'Kihívás: meséld el a tegnapot'},
targets:['Lili hat gearbeitet, und dann hat sie eingekauft','Gestern war ich tanzen','Ich habe gestern ein Gedicht geschrieben','Dort sind alle ausgestiegen','Ich habe einen Zahn verloren','Ich habe Suppe gekocht'],
text:{en:'Five sentences are enough for a whole day. Start with war: Gestern war Sonntag. Then haben or sein in second place and the other part at the end: Ich habe lange geschlafen. Dann bin ich in den Park gegangen. Put dann, danach and deshalb in first place, and the verb follows at once. Finish with a feeling: Es war wunderbar!',hu:'Öt mondat elég egy egész naphoz. Kezdd a war szóval: Gestern war Sonntag. Aztán haben vagy sein a második helyen, a másik rész a végén: Ich habe lange geschlafen. Dann bin ich in den Park gegangen. A dann, danach és deshalb álljon elöl, rögtön utána jön az ige. Fejezd be egy érzéssel: Es war wunderbar!'},
table:[['','first','haben / sein','who','…','end'],['1','Gestern','*habe*','ich','lange','*geschlafen*.'],['2','Dann','*bin*','ich','zum Markt','*gegangen*.'],['3','Deshalb','*hatte*','ich','kein Geld mehr.',''],['4','Am Abend','*haben*','wir','Suppe','*gekocht*.']],
examples:[{de:'Zuerst habe ich Kaffee getrunken, dann bin ich losgegangen.',en:'First I drank coffee, then I set off.',hu:'Először kávét ittam, aztán elindultam.'},{de:'Mein Zug war weg, deshalb habe ich dich angerufen.',en:'My train was gone, so I called you.',hu:'Elment a vonatom, ezért hívtalak fel.'},{de:'Am Ende waren wir alle müde, aber glücklich.',en:'In the end we were all tired but happy.',hu:'A végén mind fáradtak voltunk, de boldogok.'}],
drill:[{en:'Yesterday I went by bike.',hu:'Tegnap biciklivel mentem.',de:'Gestern ___ ich mit dem Rad gefahren.',a:'bin'},
{en:'After that we cooked together.',hu:'Utána együtt főztünk.',de:'Danach haben wir zusammen ___. (kochen)',a:'gekocht'},
{en:'In the morning I had no time.',hu:'Reggel nem volt időm.',de:'Am Morgen ___ ich keine Zeit. (haben)',a:'hatte'},
{en:'Then my grandma came.',hu:'Aztán megjött a nagymamám.',de:'Dann ___ meine Oma gekommen.',a:'ist'},
{en:'What did you do on Saturday?',hu:'Mit csináltál szombaton?',de:'Was hast du am Samstag ___? (machen)',a:'gemacht'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The button',hu:'A gomb'},lines:[
{who:'Mia',de:'Papa, was ist das für ein Knopf?',en:'Dad, what’s this button for?',hu:'Apa, mire való ez a gomb?'},
{who:'Papa',de:'Der rote? Den darfst du nicht drücken!',en:'The red one? You’re not allowed to press that!',hu:'A piros? Azt nem szabad megnyomnod!'},
{who:'Mia',de:'Warum nicht?',en:'Why not?',hu:'Miért nem?'},
{who:'Papa',de:'Dann bleibt der Aufzug stehen, und wir müssen eine Stunde warten.',en:'Then the lift stops, and we have to wait for an hour.',hu:'Mert akkor megáll a lift, és egy órát kell várnunk.'},
{who:'Mia',de:'Eine Stunde mit dir? Ohne Telefon und ohne Arbeit?',en:'An hour with you? Without a phone and without work?',hu:'Egy óra veled? Telefon nélkül és munka nélkül?'},
{who:'Papa',de:'Ja.',en:'Yes.',hu:'Igen.'},
{who:'Mia',de:'Oh! Es tut mir leid, Papa. Ich habe schon gedrückt.',en:'Oh! I’m sorry, Dad. I’ve already pressed it.',hu:'Ó! Bocsánat, apa. Már megnyomtam.'}]},
{title:{en:'The new neighbour',hu:'Az új szomszéd'},lines:[
{who:'Eva',de:'Guten Tag! Wohnen Sie auch hier?',en:'Good day! Do you live here, too? (polite)',hu:'Jó napot! Ön is itt lakik?'},
{who:'Paul',de:'Ja, im dritten Stock. Und Sie?',en:'Yes, on the third floor. And you? (polite)',hu:'Igen, a harmadikon. És Ön?'},
{who:'Eva',de:'Auch im dritten Stock! Seit zehn Jahren.',en:'On the third floor, too! For ten years.',hu:'Én is a harmadikon! Tíz éve.'},
{who:'Paul',de:'Seit zehn Jahren? Ich auch!',en:'For ten years? Me, too!',hu:'Tíz éve? Én is!'},
{who:'Eva',de:'Dann sind Sie der Mann mit der Gitarre!',en:'Then you’re the man with the guitar! (polite)',hu:'Akkor Ön a gitáros férfi!'},
{who:'Paul',de:'Und Sie sind die Frau mit dem Hund!',en:'And you’re the woman with the dog! (polite)',hu:'Ön pedig a kutyás hölgy!'},
{who:'Eva',de:'Ich habe keinen Hund. Ich singe.',en:'I don’t have a dog. I sing.',hu:'Nincs kutyám. Énekelni szoktam.'}]}
],
sort:[
{title:{en:'Akkusativ or Dativ?',hu:'Akkusativ vagy Dativ?'},buckets:['Akkusativ','Dativ'],items:[['mit dem Bus',1],['für den Hund',0],['bei der Oma',1],['einen Kaffee trinken',0],['auf dem Boden sitzen',1],['ich sehe dich',0],['von der Arbeit',1],['ich kenne ihn',0],['das passt mir',1],['es gibt keinen Tisch',0]]},
{title:{en:'Now or yesterday?',hu:'Most vagy tegnap?'},buckets:[{en:'now',hu:'most'},{en:'yesterday',hu:'tegnap'}],items:[['ich gehe',0],['ich bin gegangen',1],['wir haben gekocht',1],['er schläft',0],['sie war',1],['ihr habt Zeit',0],['du hattest',1],['sie isst',0],['er hat gegessen',1],['wir rufen an',0]]}
],
spot:[
{de:'Er hat gestern zu spät gekommen.',bad:'hat',fix:'Er ist gestern zu spät gekommen.',en:'He came too late yesterday.',hu:'Tegnap elkésett. (férfi)',why:{en:'kommen goes with sein',hu:'a kommen mellé sein kell'}},
{de:'Am Freitag wir gehen ins Kino.',bad:'wir',fix:'Am Freitag gehen wir ins Kino.',en:'On Friday we’re going to the cinema.',hu:'Pénteken moziba megyünk.',why:{en:'the verb comes second, then the person',hu:'második az ige, aztán a személy'}},
{de:'Ich muss aufmache das Fenster.',bad:'aufmache',fix:'Ich muss das Fenster aufmachen.',en:'I have to open the window.',hu:'Ki kell nyitnom az ablakot.',why:{en:'the second verb: at the end, dictionary form',hu:'a második ige: a végén, szótári alakban'}},
{de:'Wir warten seit einer Stunde für den Bus.',bad:'für',fix:'Wir warten seit einer Stunde auf den Bus.',en:'We’ve been waiting for the bus for an hour.',hu:'Egy órája várunk a buszra.',why:{en:'to wait for: warten auf',hu:'várni valamire: warten auf'}},
{de:'Die Kinder spielen mit der Hund.',bad:'der',fix:'Die Kinder spielen mit dem Hund.',en:'The children are playing with the dog.',hu:'A gyerekek a kutyával játszanak.',why:{en:'mit takes the Dativ: dem',hu:'mit után Dativ: dem'}},
{de:'Du bist recht, heute ist Dienstag.',bad:'bist',fix:'Du hast recht, heute ist Dienstag.',en:'You’re right, today is Tuesday.',hu:'Igazad van, ma kedd van.',why:{en:'in German you “have” right',hu:'a németben „igazat bírsz”: recht haben'}},
{de:'Ich habe kein Bruder.',bad:'kein',fix:'Ich habe keinen Bruder.',en:'I have no brother.',hu:'Nincs fiútestvérem.',why:{en:'der Bruder, Akkusativ: keinen',hu:'der Bruder, tárgyesetben: keinen'}},
{de:'Sie isst nicht Fleisch, denn Fisch.',bad:'denn',fix:'Sie isst nicht Fleisch, sondern Fisch.',en:'She doesn’t eat meat, she eats fish.',hu:'Nem húst eszik, hanem halat. (nő)',why:{en:'not A, but B: sondern',hu:'nem ez, hanem az: sondern'}}
],
truefalse:[
{de:'Lili fährt mit dem Aufzug, denn sie hat viel Zeit.',ok:false,en:'Lili takes the lift because she has lots of time.',hu:'Lili lifttel megy, mert sok ideje van.',why:{en:'She takes it because she is tired.',hu:'Azért megy lifttel, mert fáradt.'}},
{de:'Der Techniker kommt in einer Stunde.',ok:true,en:'The technician is coming in an hour.',hu:'A szerelő egy óra múlva jön.'},
{de:'Frau Sonntag hat ihr Handy in der Tasche.',ok:false,en:'Mrs Sonntag has her phone in her bag.',hu:'Sonntag asszonynál a táskájában van a telefonja.',why:{en:'She forgot it.',hu:'Elfelejtette.'}},
{de:'Frau Brandt geht jeden Donnerstag tanzen.',ok:true,en:'Mrs Brandt goes dancing every Thursday.',hu:'Brandt asszony minden csütörtökön táncolni jár.'},
{de:'Jonas sagt: „Das Gedicht ist für Lili.“',ok:false,en:'Jonas says: “The poem is for Lili.”',hu:'Jonas azt mondja: „A vers Lilié.”',why:{en:'He doesn’t tell them who it is for.',hu:'Nem árulja el, kinek írta.'}},
{de:'Lili hat auf Deutsch geträumt.',ok:true,en:'Lili dreamt in German.',hu:'Lili németül álmodott.'},
{de:'Der Aufzug ist kaputt.',ok:false,en:'The lift is broken.',hu:'A lift elromlott.',why:{en:'Somebody pressed the red button.',hu:'Valaki megnyomta a piros gombot.'}},
{de:'Herr Lauch hatte am Sonntag viel Besuch.',ok:true,en:'Mr Lauch had a lot of visitors on Sunday.',hu:'Lauch úrnak vasárnap sok vendége volt.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to open the door for a guest',hu:'ajtót nyitni egy vendégnek',de:'die Tür für einen Gast ___',a:'aufmachen',ok:['zumachen']},
{en:'to close the window at night',hu:'éjszakára becsukni az ablakot',de:'in der Nacht das Fenster ___',a:'zumachen',ok:['aufmachen']},
{en:'to wait for the technician',hu:'várni a szerelőre',de:'auf den Techniker ___',a:'warten'},
{en:'to begin with a question',hu:'egy kérdéssel kezdeni',de:'mit einer Frage ___',a:'anfangen'},
{en:'to be right all the time',hu:'mindig igazat állítani',de:'immer recht ___',a:'haben'},
{en:'to talk to the neighbours',hu:'beszélni a szomszédokkal',de:'mit den Nachbarn ___',a:'sprechen'},
{en:'to stop between two stops',hu:'két megálló között megállni',de:'zwischen zwei Haltestellen ___',a:'stehen bleiben',ok:['aussteigen']},
{en:'to sit on the floor',hu:'a földön ülni',de:'auf dem Boden ___',a:'sitzen'},
{en:'to call one’s mother in the evening',hu:'este felhívni az anyját',de:'die Mutter am Abend ___',a:'anrufen'},
{en:'to play the guitar quietly',hu:'halkan gitározni',de:'leise Gitarre ___',a:'spielen'}
],
gaps:[
{en:'The TV is broken. The technician is coming tomorrow.',hu:'Elromlott a tévé. Holnap jön a szerelő.',de:'Der Fernseher ist kaputt. Morgen kommt der ___.',a:'Techniker'},
{en:'You’re right, the film was really bad.',hu:'Igazad van, tényleg rossz volt a film.',de:'Du hast ___, der Film war wirklich schlecht.',a:'recht'},
{en:'There’s a knock. Can you open the door, please?',hu:'Kopognak. Ki tudnád nyitni az ajtót, kérlek?',de:'Es klopft. Kannst du bitte die ___ aufmachen?',a:'Tür'},
{en:'We have no chairs, we sit on the floor.',hu:'Nincsenek székeink, a földön ülünk.',de:'Wir haben keine Stühle, wir sitzen auf dem ___.',a:'Boden'},
{en:'Tom has a new game on his phone.',hu:'Tomnak van egy új játék a telefonján.',de:'Tom hat ein neues ___ auf seinem Handy.',a:'Spiel'},
{en:'My mother calls me every Sunday.',hu:'Az anyám minden vasárnap felhív.',de:'Meine ___ ruft mich jeden Sonntag an.',a:'Mutter',ok:['Tochter']},
{en:'I live on the fourth floor, and there’s no lift.',hu:'A negyedik emeleten lakom, és nincs lift.',de:'Ich wohne im vierten ___, und es gibt keinen Aufzug.',a:'Stock'},
{en:'The train leaves in five minutes. Run!',hu:'Öt perc múlva indul a vonat. Fuss!',de:'Der Zug fährt in fünf ___. Lauf!',a:'Minuten'},
{en:'Today is Saturday, so yesterday was Friday.',hu:'Ma szombat van, tehát tegnap péntek volt.',de:'Heute ist Samstag, also war ___ Freitag.',a:'gestern'},
{en:'Come on, let’s dance together! The music is so lovely.',hu:'Gyere, táncoljunk! Olyan szép a zene.',de:'Komm, wir ___ zusammen! Die Musik ist so schön.',a:'tanzen',ok:['singen']},
{en:'My son got top marks in maths. I’m so proud!',hu:'A fiam ötöst kapott matekból. Olyan büszke vagyok!',de:'Mein Sohn hat eine Eins in Mathematik. Ich bin so ___!',a:'stolz',ok:['glücklich']},
{en:'Please speak quietly, Grandma has a headache.',hu:'Beszélj halkan, kérlek, a nagymamának fáj a feje.',de:'Sprich bitte ___, Oma hat Kopfschmerzen.',a:'leise'}
],

/* ---------- Build ---------- */
build:[
{en:'At six o’clock the lift suddenly stops.',hu:'Hat órakor hirtelen megáll a lift.',de:'Um sechs Uhr bleibt der Aufzug plötzlich stehen.',ok:['Plötzlich bleibt der Aufzug um sechs Uhr stehen.']},
{en:'We’ve been waiting for the technician for a long time.',hu:'Már régóta várunk a szerelőre.',de:'Wir warten schon lange auf den Techniker.',ok:['Auf den Techniker warten wir schon lange.']},
{en:'Could you close the window again, please? (polite)',hu:'Vissza tudná csukni az ablakot, kérem?',de:'Können Sie bitte das Fenster wieder zumachen?',ok:['Können Sie das Fenster bitte wieder zumachen?']},
{en:'Yesterday we ate with the neighbours.',hu:'Tegnap a szomszédokkal ettünk.',de:'Gestern haben wir mit den Nachbarn gegessen.',ok:['Wir haben gestern mit den Nachbarn gegessen.']},
{en:'Unfortunately my partner can’t dance at all.',hu:'A partnerem sajnos egyáltalán nem tud táncolni.',de:'Mein Partner kann leider überhaupt nicht tanzen.',ok:['Leider kann mein Partner überhaupt nicht tanzen.']},
{en:'On Friday Tom went by bus.',hu:'Pénteken Tom busszal ment.',de:'Am Freitag ist Tom mit dem Bus gefahren.',ok:['Tom ist am Freitag mit dem Bus gefahren.']},
{en:'The child isn’t hungry but thirsty.',hu:'A gyerek nem éhes, hanem szomjas.',de:'Das Kind hat keinen Hunger, sondern Durst.'},
{en:'There are only old slips of paper in my bag.',hu:'A táskámban csak régi cédulák vannak.',de:'In meiner Tasche gibt es nur alte Zettel.',ok:['Es gibt in meiner Tasche nur alte Zettel.','Es gibt nur alte Zettel in meiner Tasche.']},
{en:'Every morning my son gives me a picture.',hu:'A fiam minden reggel ad nekem egy képet.',de:'Jeden Morgen gibt mir mein Sohn ein Bild.',ok:['Mein Sohn gibt mir jeden Morgen ein Bild.']},
{en:'Why didn’t you call me yesterday?',hu:'Miért nem hívtál fel tegnap?',de:'Warum hast du mich gestern nicht angerufen?'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Der Aufzug war kaputt, ___ sind wir zu Fuß gegangen.',options:['denn','deshalb','aber','oder'],a:1,en:'The lift was broken, so we walked.',hu:'Elromlott a lift, ezért gyalog mentünk.',why:{en:'the result, with the verb right after it: deshalb',hu:'a következmény, rögtön utána az ige: deshalb'}},
{de:'Wir müssen warten, ___ der Techniker kommt erst um sieben.',options:['denn','deshalb','dann','oder'],a:0,en:'We have to wait because the technician isn’t coming until seven.',hu:'Várnunk kell, mert a szerelő csak hétkor jön.',why:{en:'the reason, normal word order: denn',hu:'az ok, rendes szórend: denn'}},
{de:'Zuerst haben wir gegessen, ___ hat Jonas Gitarre gespielt.',options:['oder','denn','aber','dann'],a:3,en:'First we ate, then Jonas played the guitar.',hu:'Először ettünk, aztán Jonas gitározott.',why:{en:'the next step, verb after it: dann',hu:'a következő lépés, utána az ige: dann'}},
{de:'Paul kocht gern, ___ er wäscht nicht gern ab.',options:['deshalb','denn','aber','dann'],a:2,en:'Paul likes cooking, but he doesn’t like washing up.',hu:'Paul szívesen főz, de mosogatni nem szeret.',why:{en:'yes, then no: aber',hu:'egy igen, aztán egy nem: aber'}},
{de:'Nehmen Sie die Treppe ___ den Aufzug?',options:['oder','denn','aber','dann'],a:0,en:'Are you taking the stairs or the lift? (polite)',hu:'Lépcsőn megy vagy lifttel? (magázva)',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Ich habe Durst, ___ der Saft ist leider leer.',options:['dann','deshalb','oder','aber'],a:3,en:'I’m thirsty, but there’s no juice left, unfortunately.',hu:'Szomjas vagyok, de sajnos elfogyott a gyümölcslé.',why:{en:'a problem comes after it: aber',hu:'utána egy gond jön: aber'}},
{de:'Eva hat ihren Schlüssel verloren, ___ muss sie bei uns schlafen.',options:['denn','deshalb','oder','aber'],a:1,en:'Eva has lost her key, so she has to sleep at our place.',hu:'Eva elvesztette a kulcsát, ezért nálunk kell aludnia.',why:{en:'the result, verb next: deshalb',hu:'a következmény, utána az ige: deshalb'}},
{de:'Emil malt ein Bild, ___ seine Schwester liest.',options:['und','denn','oder','deshalb'],a:0,en:'Emil is drawing a picture, and his sister is reading.',hu:'Emil rajzol, a nővére pedig olvas.',why:{en:'two things at the same time: und',hu:'két dolog egyszerre: und'}}
],
connect:[
{x:'Es ist kalt.',y:'Ich mache das Fenster zu.',use:'deshalb',de:'Es ist kalt, deshalb mache ich das Fenster zu.',ok:['Es ist kalt. Deshalb mache ich das Fenster zu.','Es ist kalt, und deshalb mache ich das Fenster zu.'],en:'It’s cold, so I’m closing the window.',hu:'Hideg van, ezért becsukom az ablakot.'},
{x:'Lili nimmt den Aufzug.',y:'Lili ist müde.',use:'denn',de:'Lili nimmt den Aufzug, denn sie ist müde.',ok:['Lili nimmt den Aufzug, denn Lili ist müde.'],en:'Lili is taking the lift because she’s tired.',hu:'Lili lifttel megy, mert fáradt.'},
{x:'Wir haben zuerst gewartet.',y:'Wir haben den Techniker angerufen.',use:'dann',de:'Wir haben zuerst gewartet, dann haben wir den Techniker angerufen.',ok:['Wir haben zuerst gewartet. Dann haben wir den Techniker angerufen.','Wir haben zuerst gewartet, und dann haben wir den Techniker angerufen.','Wir haben zuerst gewartet und dann den Techniker angerufen.'],en:'First we waited, then we called the technician.',hu:'Először vártunk, aztán felhívtuk a szerelőt.'},
{x:'Herr Lauch hat einen Papagei.',y:'Herr Lauch hat keine Freunde.',use:'aber',de:'Herr Lauch hat einen Papagei, aber er hat keine Freunde.',ok:['Herr Lauch hat einen Papagei, aber keine Freunde.'],en:'Mr Lauch has a parrot, but he has no friends.',hu:'Lauch úrnak van papagája, de nincsenek barátai.'},
{x:'Kommst du heute?',y:'Kommst du morgen?',use:'oder',de:'Kommst du heute oder morgen?',ok:['Kommst du heute, oder kommst du morgen?','Kommst du morgen oder heute?'],en:'Are you coming today or tomorrow?',hu:'Ma jössz vagy holnap?'},
{x:'Ich habe meinen Schirm vergessen.',y:'Ich bin jetzt nass.',use:'deshalb',de:'Ich habe meinen Schirm vergessen, deshalb bin ich jetzt nass.',ok:['Ich habe meinen Schirm vergessen. Deshalb bin ich jetzt nass.','Ich habe meinen Schirm vergessen, und deshalb bin ich jetzt nass.'],en:'I forgot my umbrella, so now I’m wet.',hu:'Elfelejtettem az esernyőmet, ezért most vizes vagyok.'},
{x:'Mia bleibt zu Hause.',y:'Ihre Oma kommt.',use:'denn',de:'Mia bleibt zu Hause, denn ihre Oma kommt.',en:'Mia is staying at home because her grandma’s coming.',hu:'Mia otthon marad, mert jön a nagymamája.'},
{x:'Tom hat gekocht.',y:'Eva hat Brot gekauft.',use:'und',de:'Tom hat gekocht, und Eva hat Brot gekauft.',ok:['Tom hat gekocht und Eva hat Brot gekauft.','Eva hat Brot gekauft, und Tom hat gekocht.'],en:'Tom cooked, and Eva bought bread.',hu:'Tom főzött, Eva pedig kenyeret vett.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I’ve been waiting for you for an hour.',hu:'Egy órája várok rád.',de:'Ich warte seit einer Stunde auf dich.',ok:['Ich warte seit einer Stunde auf Sie.','Seit einer Stunde warte ich auf dich.']},
{en:'Can you open the door, please?',hu:'Ki tudod nyitni az ajtót, kérlek?',de:'Kannst du bitte die Tür aufmachen?',ok:['[Kannst du/Können Sie] bitte die Tür aufmachen?','[Kannst du/Können Sie] die Tür aufmachen, bitte?','[Kannst du/Können Sie] die Tür bitte aufmachen?']},
{en:'Yesterday I was at the cinema with my sister.',hu:'Tegnap a nővéremmel moziban voltam.',de:'Gestern war ich mit meiner Schwester im Kino.',ok:['Ich war gestern mit meiner Schwester im Kino.','Gestern bin ich mit meiner Schwester im Kino gewesen.']},
{en:'You’re right, we have to go now.',hu:'Igazad van, most mennünk kell.',de:'Du hast recht, wir müssen jetzt gehen.',ok:['Du hast recht, jetzt müssen wir gehen.']},
{en:'On Saturday I got up late.',hu:'Szombaton későn keltem.',de:'Am Samstag bin ich spät aufgestanden.',ok:['Ich bin am Samstag spät aufgestanden.']},
{en:'How long have you lived here? (polite)',hu:'Mióta lakik itt? (magázva)',de:'Wie lange wohnen Sie schon hier?',ok:['Seit wann wohnen Sie hier?','Wie lange wohnen Sie hier?']},
{en:'I’ll have the coffee without milk, please.',hu:'Tej nélkül kérem a kávét.',de:'Ich nehme den Kaffee ohne Milch, bitte.',ok:['Ich möchte den Kaffee ohne Milch, bitte.','Den Kaffee ohne Milch, bitte.']},
{en:'He can’t come because he’s ill.',hu:'Nem tud jönni, mert beteg. (férfi)',de:'Er kann nicht kommen, denn er ist krank.'},
{en:'We’re going by train on Friday.',hu:'Pénteken vonattal megyünk.',de:'Wir fahren am Freitag mit dem Zug.',ok:['Am Freitag fahren wir mit dem Zug.']},
{en:'What did you do on Sunday?',hu:'Mit csináltál vasárnap?',de:'Was hast du am Sonntag gemacht?'},
{en:'I like the dress, but it doesn’t fit.',hu:'Tetszik a ruha, de nem jó rám.',de:'Das Kleid gefällt mir, aber es passt nicht.',ok:['Das Kleid gefällt mir, aber es passt mir nicht.']},
{en:'There’s no lift in our house.',hu:'A házunkban nincs lift.',de:'In unserem Haus gibt es keinen Aufzug.',ok:['Es gibt in unserem Haus keinen Aufzug.','Es gibt keinen Aufzug in unserem Haus.','Unser Haus hat keinen Aufzug.']}
],
fromStory:[
{en:'We have to wait for him.',hu:'Meg kell várnunk őt.',de:'Wir müssen auf ihn warten.'},
{en:'Have you lived here for a long time? (polite)',hu:'Régóta lakik itt? (magázva)',de:'Wohnen Sie schon lange hier?'},
{en:'What did you do yesterday?',hu:'Mit csináltál tegnap?',de:'Was hast du gestern gemacht?'},
{en:'I’ve lost a tooth',hu:'Kiesett egy fogam',de:'Ich habe einen Zahn verloren'},
{en:'It wasn’t me!',hu:'Nem én voltam!',de:'Ich war es nicht!'},
{en:'We’re not finished yet.',hu:'Még nem végeztünk.',de:'Wir sind noch nicht fertig.'}
],

/* ---------- Talk ---------- */
talk:{de:'Der Aufzug bleibt stehen, und du hast eine Stunde Zeit. Erzähl den anderen, wer du bist und was du gestern gemacht hast!',en:'The lift stops, and you have an hour. Tell the others who you are and what you did yesterday!',hu:'Megáll a lift, és van egy órád. Meséld el a többieknek, ki vagy, és mit csináltál tegnap!',
steps:[
{name:{en:'Who are you?',hu:'Ki vagy?'},say:['Ich heiße … und komme aus …','Ich wohne im … Stock.']},
{name:{en:'Your day',hu:'A napod'},say:['Ich stehe um … auf.','Dann … ich …']},
{name:{en:'Yesterday',hu:'Tegnap'},say:['Gestern war …','Ich habe …','Danach bin ich …']},
{name:{en:'What do you want to do tomorrow?',hu:'Mit akarsz csinálni holnap?'},say:['Morgen muss / will / kann ich …']},
{name:{en:'A question for the others',hu:'Egy kérdés a többieknek'},say:['Und Sie? Was haben Sie … ?']}],
words:['und','aber','oder','denn','dann','danach','deshalb','gestern','müssen','können','seit'],
model:'Guten Tag! Ich heiße Marta, und ich wohne seit zwei Jahren im vierten Stock. Ich komme aus Spanien und arbeite als Köchin. Gestern war mein freier Tag. Ich habe bis zehn geschlafen, dann bin ich zum Markt gegangen. Dort habe ich zehn Zitronen gekauft, denn sie waren so gelb. Danach habe ich einen Kuchen gebacken, aber er war zu süß. Deshalb habe ich ihn allein gegessen. Morgen muss ich wieder arbeiten. Und Sie? Was haben Sie gestern gemacht?'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'A lift that talks too much.',hu:'Egy lift, amelyik túl sokat beszél.'},lines:[
{who:'Aufzug',de:'Guten Tag! Ich bin Ihr neuer Aufzug. Ich mache jetzt die Tür zu. Zweiter Stock: Hier wohnen drei Studenten. Dritter Stock: Bitte warten, denn Frau Klein kommt immer zu spät. Vierter Stock: Hier steigt niemand aus. Heute sind acht Personen im Aufzug, aber nur sechs dürfen mitfahren. Wer hat gestern Abend zu viel Kuchen gegessen? Bitte steigen Sie aus, und nehmen Sie die Treppe!',en:'Good day! I’m your new lift. I’m closing the door now. Second floor: three students live here. Third floor: please wait, because Mrs Klein is always late. Fourth floor: nobody gets out here. Today there are eight people in the lift, but only six are allowed to ride. Who ate too much cake last night? Please get out and take the stairs! (polite)',hu:'Jó napot! Én vagyok az új liftjük. Most becsukom az ajtót. Második emelet: itt három egyetemista lakik. Harmadik emelet: kérem, várjanak, mert Klein asszony mindig késik. Negyedik emelet: itt senki sem száll ki. Ma nyolcan vannak a liftben, de csak hatan utazhatnak. Ki evett tegnap este túl sok süteményt? Kérem, szálljon ki, és menjen lépcsőn! (magázva)'}],
questions:[
{q:'Wo wohnen die Studenten?',en:'Where do the students live?',hu:'Hol laknak az egyetemisták?',options:['Im zweiten Stock','Im dritten Stock','Im vierten Stock'],a:0},
{q:'Wer kommt immer zu spät?',en:'Who is always late?',hu:'Ki késik mindig?',options:['Der Aufzug','Die Studenten','Frau Klein'],a:2},
{q:'Wie viele Personen dürfen mitfahren?',en:'How many people are allowed to ride?',hu:'Hányan utazhatnak?',options:['Drei','Sechs','Acht'],a:1}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Ben calls his neighbour.',hu:'Ben felhívja a szomszédját.'},lines:[
{who:'Ben',de:'Hallo Eva, hier ist Ben aus dem dritten Stock. Ich war gestern in deiner Küche und habe die Blumen gegossen. Dann ist dein Papagei aus dem Käfig gekommen. Er sitzt jetzt auf dem Kühlschrank und will nicht mehr zurück.',en:'Hello Eva, this is Ben from the third floor. I was in your kitchen yesterday and watered the flowers. Then your parrot came out of its cage. Now it’s sitting on the fridge and doesn’t want to go back.',hu:'Szia, Eva, itt Ben a harmadikról. Tegnap a konyhádban voltam, és megöntöztem a virágokat. Aztán kijött a papagájod a kalitkájából. Most a hűtőn ül, és nem akar visszamenni.'},
{who:'Ben',de:'Ich habe Brot, Käse und Schokolade probiert. Er hat alles gegessen, und jetzt schläft er dort. Was mag er noch? Und wann kommst du nach Hause? Ich möchte auch schlafen.',en:'I’ve tried bread, cheese and chocolate. It ate everything, and now it’s sleeping there. What else does it like? And when are you coming home? I’d like to sleep, too.',hu:'Próbáltam kenyérrel, sajttal és csokoládéval. Mindent megevett, és most ott alszik. Mit szeret még? És mikor jössz haza? Én is szeretnék aludni.'}],
questions:[
{q:'Was hat Ben gestern gemacht?',en:'What did Ben do yesterday?',hu:'Mit csinált tegnap Ben?',options:['Er hat gekocht.','Er hat die Blumen gegossen.','Er hat geschlafen.'],a:1},
{q:'Wo ist der Papagei jetzt?',en:'Where is the parrot now?',hu:'Hol van most a papagáj?',options:['Auf dem Kühlschrank','Im Käfig','Auf dem Tisch'],a:0},
{q:'Was möchte Ben?',en:'What would Ben like?',hu:'Mit szeretne Ben?',options:['Essen','Brot kaufen','Schlafen'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two neighbours meet at the letter boxes.',hu:'Két szomszéd találkozik a postaládáknál.'},lines:[
{who:'Frau Klein',de:'Guten Morgen! Haben Sie gestern Abend Musik gehört?',en:'Good morning! Were you listening to music yesterday evening? (polite)',hu:'Jó reggelt! Zenét hallgatott tegnap este? (magázva)'},
{who:'Tom',de:'Ja. War sie zu laut? Es tut mir leid!',en:'Yes. Was it too loud? I’m sorry!',hu:'Igen. Túl hangos volt? Bocsánat!'},
{who:'Frau Klein',de:'Nein, zu leise. Mein Mann und ich haben im Flur getanzt.',en:'No, too quiet. My husband and I were dancing in the hall.',hu:'Nem, túl halk volt. A férjemmel az előszobában táncoltunk.'},
{who:'Tom',de:'Wirklich? Dann kommen Sie doch am Freitag zu uns!',en:'Really? Then come to our place on Friday! (polite)',hu:'Tényleg? Akkor jöjjenek át hozzánk pénteken!'},
{who:'Frau Klein',de:'Gern! Können wir etwas mitbringen?',en:'Gladly! Can we bring something?',hu:'Szívesen! Vihetünk valamit?'},
{who:'Tom',de:'Ja, zwei Stühle, bitte. Wir haben nur einen Tisch und eine Gitarre.',en:'Yes, two chairs, please. We only have a table and a guitar.',hu:'Igen, két széket, kérem. Nekünk csak egy asztalunk és egy gitárunk van.'}],
questions:[
{q:'Wie war die Musik für Frau Klein?',en:'What was the music like for Mrs Klein?',hu:'Milyen volt a zene Klein asszonynak?',options:['Zu laut','Zu lang','Zu leise'],a:2},
{q:'Was haben Frau Klein und ihr Mann gemacht?',en:'What did Mrs Klein and her husband do?',hu:'Mit csinált Klein asszony és a férje?',options:['Sie haben getanzt.','Sie haben geschlafen.','Sie haben gesungen.'],a:0},
{q:'Was müssen sie am Freitag mitbringen?',en:'What do they have to bring on Friday?',hu:'Mit kell vinniük pénteken?',options:['Einen Kuchen','Zwei Stühle','Eine Gitarre'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A quiz: who am I?',hu:'Kvíz: ki vagyok?'},lines:[
{who:'Moderatorin',de:'Wer bin ich? Hören Sie gut zu! Ich wohne in einem großen Haus, aber ich habe keine Wohnung. Ich fahre den ganzen Tag, aber nie auf der Straße. Ich habe eine Tür, aber kein Fenster. Alle steigen ein und sehen ihre Schuhe an. Gestern bin ich stehen geblieben, und da haben alle zum ersten Mal gesprochen. Rufen Sie uns bis zehn Uhr an!',en:'Who am I? Listen carefully! I live in a big house, but I have no flat. I travel all day but never on the street. I have a door but no window. Everybody gets in and looks at their shoes. Yesterday I stopped, and then everybody talked for the first time. Call us by ten o’clock! (polite)',hu:'Ki vagyok? Figyeljenek jól! Egy nagy házban lakom, de nincs lakásom. Egész nap közlekedem, de sosem az utcán. Van ajtóm, de nincs ablakom. Mindenki beszáll, és nézi a cipőjét. Tegnap megálltam, és akkor mindenki először szólalt meg. Hívjanak minket tíz óráig! (magázva)'}],
questions:[
{q:'Wer spricht hier?',en:'Who is speaking here?',hu:'Ki beszél itt?',options:['Ein Bus','Ein Aufzug','Ein Papagei'],a:1},
{q:'Was hat er nicht?',en:'What doesn’t it have?',hu:'Mije nincs?',options:['Ein Fenster','Eine Tür','Gäste'],a:0},
{q:'Was ist gestern passiert?',en:'What happened yesterday?',hu:'Mi történt tegnap?',options:['Er war kaputt.','Niemand ist gekommen.','Er ist stehen geblieben.'],a:2}]}
],
dictation:[
{de:'Der Aufzug fährt heute nur bis zum dritten Stock.',en:'Today the lift only goes up to the third floor.',hu:'Ma a lift csak a harmadik emeletig megy.'},
{de:'Meine Nachbarin hat gestern einen Kuchen gebracht.',en:'My neighbour brought a cake yesterday.',hu:'A szomszédnőm tegnap hozott egy süteményt.'},
{de:'Um zehn Uhr mache ich das Licht aus.',en:'I turn off the light at ten o’clock.',hu:'Tízkor lekapcsolom a villanyt.'},
{de:'Wir haben zwei Stunden auf den Bus gewartet.',en:'We waited for the bus for two hours.',hu:'Két órát vártunk a buszra.'},
{de:'Kennst du die Leute aus dem ersten Stock?',en:'Do you know the people from the first floor?',hu:'Ismered az embereket az első emeletről?'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Write to your neighbours: who are you, and what would you like to do together?',hu:'Írj a szomszédaidnak: ki vagy, és mit szeretnél velük együtt csinálni?'},words:['der Stock','kennen','der Freitag','das Spiel','warten auf','denn'],model:'Liebe Nachbarn, ich heiße Eva Lang und wohne seit einem Jahr im zweiten Stock. Ich kenne Ihre Schuhe sehr gut, denn wir fahren jeden Tag zusammen mit dem Aufzug. Aber ich kenne Ihre Namen nicht. Kommen Sie am Freitag um sieben zu mir? Es gibt Suppe, Brot und ein lustiges Spiel. Wir warten auf alle, auch auf die Hunde! Ihre Eva Lang'},
{task:{en:'What did you do last weekend? Tell a friend.',hu:'Mit csináltál a múlt hétvégén? Meséld el egy barátodnak!'},words:['gestern','einkaufen','fahren mit','tanzen','leise','die Woche'],model:'Hallo Mia, wie war dein Wochenende? Am Samstag war ich mit meiner Schwester einkaufen, und sie hat acht Hüte probiert. Dann sind wir mit dem Bus zum Schloss gefahren. Gestern hat mein Bruder Musik gemacht, und dann haben alle in der Küche getanzt. Wir waren sehr leise, denn das Kind hat geschlafen. Jetzt bin ich müde, und die Woche fängt erst an! Dein Paul'},
{task:{en:'The lift in your house is broken. Write a note for the door.',hu:'Elromlott a házatokban a lift. Írj cédulát az ajtóra!'},words:['der Techniker','stehen bleiben','aufmachen','zumachen','recht haben','die Tür'],model:'Guten Morgen! Der Aufzug ist leider kaputt. Er will im ersten Stock immer stehen bleiben. Bitte nicht die Tür aufmachen! Und die Leute im Aufzug können sie auch nicht zumachen. Der Techniker kommt heute um elf. Frau Klein sagt: „Die Treppe ist gut für die Beine.“ Sie hat recht! Möchten Sie einen Kaffee? Ich wohne im vierten Stock und warte dort auf Sie. Ihr Ben'}
]
});
