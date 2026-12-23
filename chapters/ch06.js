/* ==========================================================================
   Chapter 6, level A1: Immer geradeaus (Straight on, always)
   Grammar: the imperative for du, ihr and Sie; mit, zu, bei, nach, von, aus with
   the Dativ; time before place. Verbs with extra words: fahren mit, einsteigen in,
   aussteigen, umsteigen. Connectors: zuerst, dann, oder.
   Listening: a bus announcement, a voicemail with directions, a talk at the ticket
   office, a guided tour; dictation.
   Content only; the page is ch06.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch06',n:6,level:'A1',
title:'Immer geradeaus',
titles:{en:'Straight on, always',hu:'Mindig egyenesen'},
blurb:{en:'A tourist asks Lili the way to the castle. Ten minutes later, twelve people with cameras are following her.',hu:'Egy turista megkérdezi Lilitől, merre van a vár. Tíz perc múlva tizenkét ember követi fényképezőgéppel.'},
names:['Lili','Krume','Brandt','Sonntag','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Emil','Berlin','Wien','Hamburg'],

/* ---------- Story ---------- */
pages:
[
["Am Samstag hat Lili frei. Sie geht um zehn Uhr zum Markt, denn sie braucht Äpfel. An der Ampel steht eine Frau mit einer Kamera und einem Stadtplan.",
"„Entschuldigung“, sagt die Frau langsam. „Wie komme ich zum Schloss?“",
"Lili ist sehr stolz. Sonst fragt immer sie nach dem Weg! „Gehen Sie hier geradeaus“, sagt sie. „Gehen Sie dann links, an der Kirche rechts und über die Brücke.“",
"Die Frau sieht nach links, dann sieht sie nach rechts. Sie versteht kein Wort.",
"„Kommen Sie mit mir!“, sagt Lili. „Ich gehe ein paar Meter mit.“",
"Nach fünf Minuten sind sie an der Kirche. Lili sieht zurück. Hinter der Frau geht jetzt ein Mann, auch mit einer Kamera. Hinter dem Mann gehen zwei Frauen. Nach zehn Minuten sind es zwölf Leute, und alle folgen Lili.",
"„Das ist die Kirche“, sagt Lili freundlich. Zwölf Kameras machen klick.",
"„Das ist die Bäckerei Krume. Hier arbeite ich.“ Klick!",
"„Und das ist mein Chef.“ Herr Krume steht vor der Tür und hat Mehl auf der Nase. Klick, klick, klick!",
"„Wo ist denn Ihr Schirm?“, fragt der Mann mit der Kamera.",
"„Zu Hause“, sagt Lili. „Es regnet heute nicht.“",
"An der Haltestelle bleibt sie stehen, denn zum Schloss ist es noch weit. „Zuerst fahren wir mit dem Bus zum Bahnhof“, sagt sie. „Dort steigen wir um.“",
"Sie kauft dreizehn Fahrkarten, und da kommt schon der Bus. „Steigen Sie bitte ein!“, ruft Lili. „Kinder, lauft nicht so schnell! Und Sie da hinten, vergessen Sie Ihren Rucksack nicht!“",
"Am Lenkrad sitzt Frau Sonntag. „Lili!“, sagt sie. „Komm, steig schnell ein! Wer sind diese Leute?“",
"„Das weiß ich nicht“, sagt Lili. „Aber sie kommen alle mit.“"],
["Frau Sonntag nimmt das Mikrofon. „Links sehen Sie die Schule von meinen Kindern“, sagt sie. „Rechts sehen Sie meinen Mann. Er kommt gerade vom Supermarkt.“ Klick!",
"Am Bahnhof steigen alle aus. Der Bus zum Schloss fährt aber erst in einer Stunde. „Möchten Sie warten oder lieber Kaffee trinken?“, fragt Lili. „Ich wohne gleich um die Ecke.“",
"So kommen zwölf Touristen zu Lilis Haus. „Gehen Sie nicht über das Gras!“, ruft Frau Brandt aus dem Fenster. Klick! Der Papagei sitzt auf dem Balkon. „Guten Tag! Wie heißen Sie?“, fragt er, und alle zwölf antworten. Dann sitzen sie im Hof an dem großen Tisch, essen Kuchen mit Sahne und lesen die elf Namen unter dem Tisch.",
"Um fünf Uhr sind sie endlich beim Schloss. Es ist groß, es ist weiß, und es ist geschlossen.",
"Vor der Tür sitzt ein Mann mit einem roten Schirm. Er sieht sehr traurig aus. „Ich bin der Stadtführer“, sagt er. „Seit zehn Uhr suche ich meine Gruppe. Es sind zwölf Personen mit Kameras!“",
"Lili ist rot bis zu den Ohren. „Oh! Hier sind sie“, sagt sie leise. „Entschuldigung.“",
"Der Mann steht auf. „Und das Schloss?“, fragt er seine Gruppe. „Ihr seht es heute nicht mehr!“",
"„Das ist nicht so wichtig“, sagt die Frau mit dem Stadtplan. „Schlösser gibt es in jeder Stadt. Aber ein Papagei mit Fragen, das ist neu!“ Sie zeigt ihm hundert Fotos.",
"Der Stadtführer sieht jedes Foto genau an. „Welche Tour ist das?“, fragt er.",
"„Das ist keine Tour“, sagt Lili. „Das ist mein Weg nach Hause.“",
"Am Sonntag um zehn Uhr stehen vierundzwanzig Leute vor dem Haus. Ganz vorne steht der Stadtführer mit seinem Schirm.",
"„Entschuldigung“, sagt er. „Wie kommen wir zum Papagei?“",
"„Immer geradeaus!“, ruft Frau Brandt. „Und gehen Sie nicht über das Gras!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"frei":["free","szabad"],"Markt":["market","piac"],"Äpfel":["apples","almák"],"Ampel":["traffic light","jelzőlámpa"],"steht":["stands; (aufstehen) gets up","áll; (aufstehen) feláll"],"Kamera":["camera","fényképezőgép"],"Stadtplan":["map (of the town)","várostérkép"],"Entschuldigung":["excuse me, sorry","elnézést"],"komme":["come","jövök"],
"Schloss":["castle","vár, kastély"],"stolz":["proud","büszke"],"geradeaus":["straight on","egyenesen"],"Kirche":["church","templom"],"Brücke":["bridge","híd"],"sieht":["looks; (aussehen) looks","néz; (aussehen) kinéz"],"gehe":["go","megyek"],"paar":["(ein paar) a few","(ein paar) néhány"],"Meter":["metres","méter"],"folgen":["follow","követik"],
"freundlich":["friendly","barátságos"],"Kameras":["cameras","fényképezőgépek"],"klick":["click","katt"],"Bäckerei":["bakery","pékség"],"Krume":["Krume (surname; also: crumb)","Krume (vezetéknév; morzsa)"],"arbeite":["work","dolgozom"],"Mehl":["flour","liszt"],"Nase":["nose","orr"],"Schirm":["umbrella","esernyő"],"regnet":["(es regnet) it’s raining","(es regnet) esik"],
"Haltestelle":["bus stop","megálló"],"weit":["far; wide","messze; nagyra"],"Bus":["bus","busz"],"Bahnhof":["station","pályaudvar"],"steigen":["(einsteigen, aussteigen, umsteigen) get on, get off, change","(einsteigen, aussteigen, umsteigen) fel-, le-, átszállnak"],"kauft":["buys","vesz"],"dreizehn":["thirteen","tizenhárom"],"Fahrkarten":["tickets","jegyek"],"ruft":["calls, shouts","kiált, hív"],"lauft":["run","fussatok"],
"hinten":["at the back","hátul"],"vergessen":["forget","felejtse el, elfelejteni"],"Rucksack":["rucksack","hátizsák"],"Lenkrad":["steering wheel","kormány"],"Sonntag":["Sunday; Sonntag (surname)","vasárnap; Sonntag (vezetéknév)"],"komm":["come","gyere"],"steig":["(einsteigen) get in","(einsteigen) szállj fel"],"Mikrofon":["microphone","mikrofon"],"Schule":["school","iskola"],"gerade":["just (now)","éppen"],
"Supermarkt":["supermarket","szupermarket"],"warten":["wait","várni"],"lieber":["dear; rather","kedves; inkább"],"trinken":["drink","inni"],"wohne":["live","lakom"],"Ecke":["corner","sarok"],"Touristen":["tourists","turisták"],"Lilis":["Lili’s","Lilié, Lili …-ja"],"Gras":["grass","fű"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],
"Papagei":["parrot","papagáj"],"Balkon":["balcony","erkély"],"Hof":["courtyard","udvar"],"essen":["eat","esznek, enni"],"Kuchen":["cake","sütemény"],"Sahne":["cream","tejszínhab"],"geschlossen":["closed","zárva"],"traurig":["sad, sadly","szomorú, szomorúan"],"Stadtführer":["city guide","idegenvezető"],"suche":["am looking for","keresem"],
"Gruppe":["group","csoport"],"Personen":["people","személy"],"Ohren":["ears","fülek"],"Oh":["oh","ó"],"seht":["see","látjátok"],"Schlösser":["castles","várak, kastélyok"],"Fotos":["photos","fotók"],"Foto":["photo","fotó"],"Tour":["tour","túra, séta"],"vierundzwanzig":["twenty-four","huszonnégy"],
"vorne":["in front, at the front","elöl"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'In the city',hu:'A városban'},words:[
{de:'das Schloss',en:'the castle',hu:'vár, kastély',forms:['Schlösser']},
{de:'die Kirche',en:'the church',hu:'templom'},
{de:'die Brücke',en:'the bridge',hu:'híd'},
{de:'der Markt',en:'the market',hu:'piac'},
{de:'die Stadt',en:'the town',hu:'város'},
{de:'die Schule',en:'the school',hu:'iskola'},
{de:'die Ampel',en:'the traffic light',hu:'jelzőlámpa'},
{de:'die Haltestelle',en:'the bus stop',hu:'megálló'}]},
{name:{en:'On the way',hu:'Útközben'},words:[
{de:'der Bus',en:'the bus',hu:'busz'},
{de:'die Fahrkarte',en:'the ticket',hu:'menetjegy',forms:['Fahrkarten']},
{de:'der Stadtplan',en:'the town map',hu:'várostérkép'},
{de:'die Kamera',en:'the camera',hu:'fényképezőgép'},
{de:'der Schirm',en:'the umbrella',hu:'esernyő'},
{de:'der Rucksack',en:'the rucksack',hu:'hátizsák'},
{de:'der Weg',en:'the way',hu:'út'},
{de:'das Gras',en:'the grass',hu:'fű'}]},
{name:{en:'Verbs of movement',hu:'Mozgást jelentő igék'},words:[
{de:'fahren mit',en:'to go by (bus, train)',hu:'utazni valamivel',c:'Dat',forms:['fahren wir mit']},
{de:'einsteigen in',en:'to get into (a bus)',hu:'beszállni valamibe',c:'Akk',sep:'ein',forms:['steig','Steigen']},
{de:'aussteigen',en:'to get off',hu:'leszállni, kiszállni',sep:'aus',forms:['steigen']},
{de:'umsteigen',en:'to change (buses, trains)',hu:'átszállni',sep:'um',forms:['steigen']},
{de:'mitgehen',en:'to go along',hu:'vele menni valakivel',sep:'mit',forms:['gehe']},
{de:'folgen',en:'to follow',hu:'követni'},
{de:'stehen bleiben',en:'to stop (walking)',hu:'megállni',forms:['bleibt sie stehen']},
{de:'gehen',en:'to go, to walk',hu:'menni (gyalog)',forms:['geht','gehe']}]},
{name:{en:'Which way?',hu:'Merre?'},words:[
{de:'geradeaus',en:'straight on',hu:'egyenesen'},
{de:'links',en:'left',hu:'balra'},
{de:'rechts',en:'right',hu:'jobbra'},
{de:'um die Ecke',en:'round the corner',hu:'a sarkon túl'},
{de:'nach Hause',en:'home (where to?)',hu:'haza'},
{de:'zu Hause',en:'at home',hu:'otthon'},
{de:'hinter',en:'behind',hu:'mögött'},
{de:'über',en:'over, across',hu:'át valamin'}]},
{name:{en:'On the tour',hu:'A városnézésen'},words:[
{de:'der Stadtführer',en:'the city guide',hu:'idegenvezető'},
{de:'die Gruppe',en:'the group',hu:'csoport'},
{de:'die Tour',en:'the tour',hu:'túra, városnézés'},
{de:'die Entschuldigung',en:'the apology; excuse me',hu:'bocsánatkérés; elnézést'},
{de:'frei',en:'free',hu:'szabad'},
{de:'stolz',en:'proud',hu:'büszke'},
{de:'geschlossen',en:'closed',hu:'zárva'},
{de:'wichtig',en:'important',hu:'fontos'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'The imperative: Geh! Geht! Gehen Sie!',hu:'Felszólító mód: Geh! Geht! Gehen Sie!'},
targets:['Gehen Sie hier geradeaus','Kommen Sie mit mir','Kinder, lauft nicht so schnell','Komm, steig schnell ein','Steigen Sie bitte ein','vergessen Sie Ihren Rucksack nicht'],
text:{en:'To tell somebody what to do, start with the verb. For du, take the du form without -st and without du: du gehst, so Geh! For ihr, take the ihr form without ihr: Geht! For Sie, keep the Sie: Gehen Sie! Verbs like fahren stay without the dots: Fahr! But essen and nehmen change: Iss! Nimm! And one bitte makes it friendly.',hu:'Ha megmondod valakinek, mit tegyen, az igével kezdj. A du esetén vedd a du alakot -st és du nélkül: du gehst, tehát Geh! Az ihr esetén az ihr alak kell ihr nélkül: Geht! A Sie esetén a Sie ott marad: Gehen Sie! A fahren típusú igék pont nélkül maradnak: Fahr! De az essen és a nehmen változik: Iss! Nimm! Egy bitte barátságossá teszi az egészet.'},
table:[['','du','ihr','Sie'],['gehen','*Geh!*','*Geht!*','*Gehen Sie!*'],['fahren','*Fahr!*','*Fahrt!*','*Fahren Sie!*'],['nehmen','*Nimm!*','*Nehmt!*','*Nehmen Sie!*'],['einsteigen','*Steig ein!*','*Steigt ein!*','*Steigen Sie ein!*'],['sein','*Sei* leise!','*Seid* leise!','*Seien Sie* leise!']],
examples:[{de:'Nimm den Bus Nummer vier!',en:'Take bus number four!',hu:'Szállj a négyes buszra!'},{de:'Kinder, wartet bitte hier!',en:'Children, please wait here!',hu:'Gyerekek, várjatok itt, legyetek szívesek!'},{de:'Fahren Sie nicht so schnell!',en:'Don’t drive so fast! (polite)',hu:'Ne vezessen olyan gyorsan! (magázva)'}],
drill:[{en:'Emil, please come quickly!',hu:'Emil, gyere gyorsan, kérlek!',de:'Emil, ___ (kommen) bitte schnell!',a:'komm'},
{en:'Mr Lauch, go left at the traffic light! (polite)',hu:'Lauch úr, menjen balra a jelzőlámpánál!',de:'Herr Lauch, ___ (gehen) Sie an der Ampel links!',a:'gehen'},
{en:'Children, please be quiet!',hu:'Gyerekek, legyetek csendben, kérlek!',de:'Kinder, ___ (sein) bitte leise!',a:'seid'},
{en:'Have another piece of cake, Anna!',hu:'Vegyél még egy szelet süteményt, Anna!',de:'___ (nehmen) noch ein Stück Kuchen, Anna!',a:'Nimm'},
{en:'Please get off at the station! (polite)',hu:'Kérem, szálljon le a pályaudvarnál!',de:'Steigen ___ bitte am Bahnhof aus!',a:'Sie'}]},
{title:{en:'mit, zu, bei, nach, von, aus',hu:'mit, zu, bei, nach, von, aus'},
targets:['Wie komme ich zum Schloss','mit dem Bus zum Bahnhof','mit einer Kamera und einem Stadtplan','Er kommt gerade vom Supermarkt','sind sie endlich beim Schloss','ruft Frau Brandt aus dem Fenster'],
text:{en:'After these six words German always uses the Dativ: der and das become dem, die becomes der. Some melt together: zu dem is zum, zu der is zur, bei dem is beim, von dem is vom. Where to? To people and places in town: zu. To cities and most countries: nach (nach Berlin). And one exception to learn by heart: nach Hause means “home”, zu Hause “at home”.',hu:'E hat szó után mindig Dativ áll: a der és a das helyett dem, a die helyett der. Néhány összeolvad: zu dem = zum, zu der = zur, bei dem = beim, von dem = vom. Hová? Emberekhez és városi helyekre: zu. Városokba és a legtöbb országba: nach (nach Berlin). Két kifejezést tanulj meg kívülről: nach Hause (haza), zu Hause (otthon).'},
table:[['','der','die','das'],['mit','mit *dem* Bus','mit *der* Kamera','mit *dem* Kind'],['zu','*zum* Markt','*zur* Schule','*zum* Schloss'],['von','*vom* Bahnhof','von *der* Arbeit','*vom* Hotel'],['bei','*beim* Bäcker','bei *der* Kirche','*beim* Schloss']],
examples:[{de:'Ich fahre mit dem Zug nach Hamburg.',en:'I’m going to Hamburg by train.',hu:'Vonattal megyek Hamburgba.'},{de:'Tom kommt um sechs von der Arbeit.',en:'Tom comes home from work at six.',hu:'Tom hatkor jön a munkából.'},{de:'Wie komme ich zur Post?',en:'How do I get to the post office?',hu:'Hogy jutok el a postára?'}],
drill:[{en:'We’re going to the market on Saturday.',hu:'Szombaton a piacra megyünk.',de:'Wir gehen am Samstag ___ Markt. (zu)',a:'zum'},
{en:'Are you going by car?',hu:'Autóval mész?',de:'Fährst du mit ___ Auto? (das)',a:'dem'},
{en:'Emil goes to school at eight.',hu:'Emil nyolckor megy iskolába.',de:'Emil geht um acht ___ Schule. (zu)',a:'zur'},
{en:'On Sunday we’re going to Vienna.',hu:'Vasárnap Bécsbe utazunk.',de:'Am Sonntag fahren wir ___ Wien.',a:'nach'},
{en:'Anna still lives with her mother.',hu:'Anna még az anyjánál lakik.',de:'Anna wohnt noch bei ___ Mutter. (ihre)',a:'ihrer'}]},
{title:{en:'Time before place',hu:'Idő a hely előtt'},
targets:['Sie geht um zehn Uhr zum Markt','Um fünf Uhr sind sie endlich beim Schloss','Am Sonntag um zehn Uhr stehen vierundzwanzig Leute vor dem Haus'],
text:{en:'English says “I’m going to the park today”. German turns it round: first when, then where. Ich gehe heute in den Park. If there is a how, it stands in the middle: Ich fahre morgen mit dem Bus nach Berlin. You can also put the time in first place; then the verb comes right after it: Heute gehe ich in den Park.',hu:'A német sorrend szigorúbb, mint a magyar: előbb az idő, aztán a hely. Ich gehe heute in den Park. Ha van módja is, az középen áll: Ich fahre morgen mit dem Bus nach Berlin. Az időt a mondat elejére is teheted, akkor rögtön utána jön az ige: Heute gehe ich in den Park.'},
table:[['who','verb','when','how','where'],['Ich','*fahre*','morgen','mit dem Bus','zum Schloss.'],['Tom','*geht*','um acht','zu Fuß','zur Arbeit.'],['Wir','*sind*','am Sonntag','–','zu Hause.']],
examples:[{de:'Ich bin heute Abend im Café.',en:'I’m at the café this evening.',hu:'Ma este a kávézóban vagyok.'},{de:'Mia fährt jeden Tag mit dem Rad zur Schule.',en:'Mia goes to school by bike every day.',hu:'Mia mindennap biciklivel jár iskolába.'},{de:'Um neun steht der Bus vor der Tür.',en:'At nine the bus is outside the door.',hu:'Kilenckor a busz az ajtó előtt áll.'}],
drill:[{en:'I’m going to the market tomorrow.',hu:'Holnap a piacra megyek. (Melyik jön előbb: morgen vagy mit Tom?)',de:'Ich gehe ___ zum Markt. (morgen / mit Tom: which one comes first?)',a:'morgen'},
{en:'On Monday we’re going to Berlin by train.',hu:'Hétfőn vonattal megyünk Berlinbe.',de:'Wir fahren am Montag ___ dem Zug nach Berlin.',a:'mit'},
{en:'Eva is at home today.',hu:'Eva ma otthon van.',de:'Eva ist heute ___ Hause.',a:'zu'},
{en:'Today we’re going to the cinema.',hu:'Ma moziba megyünk.',de:'Heute ___ (gehen) wir ins Kino.',a:'gehen'},
{en:'The bus goes to the castle at nine.',hu:'A busz kilenckor megy a várhoz.',de:'Der Bus fährt um neun ___ Schloss. (zu)',a:'zum'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The way to the station',hu:'Út a pályaudvarra'},lines:[
{who:'Herr Wolf',de:'Entschuldigung, wie komme ich zum Bahnhof?',en:'Excuse me, how do I get to the station?',hu:'Elnézést, hogy jutok el a pályaudvarra?'},
{who:'Kind',de:'Gehen Sie hier geradeaus und an der Ampel links.',en:'Go straight on here and left at the traffic light. (polite)',hu:'Menjen itt egyenesen, és a jelzőlámpánál balra.'},
{who:'Herr Wolf',de:'Danke! Ist es weit?',en:'Thank you! Is it far?',hu:'Köszönöm! Messze van?'},
{who:'Kind',de:'Für mich nicht. Ich brauche fünf Minuten.',en:'Not for me. It takes me five minutes.',hu:'Nekem nem. Öt perc alatt odaérek.'},
{who:'Herr Wolf',de:'Und für mich?',en:'And for me?',hu:'És nekem?'},
{who:'Kind',de:'Sie haben vier Koffer. Nehmen Sie den Bus!',en:'You have four suitcases. Take the bus! (polite)',hu:'Önnek négy bőröndje van. Menjen busszal!'}]},
{title:{en:'On the wrong bus',hu:'Rossz buszon'},lines:[
{who:'Eva',de:'Fährt dieser Bus zur Kirche?',en:'Does this bus go to the church?',hu:'Ez a busz a templomhoz megy?'},
{who:'Fahrer',de:'Nein, wir fahren zum Schloss.',en:'No, we’re going to the castle.',hu:'Nem, mi a várhoz megyünk.'},
{who:'Eva',de:'Oh! Dann bin ich im falschen Bus.',en:'Oh! Then I’m on the wrong bus.',hu:'Ó! Akkor rossz buszon vagyok.'},
{who:'Fahrer',de:'Steigen Sie am Markt aus, und nehmen Sie die Nummer zwei.',en:'Get off at the market and take number two. (polite)',hu:'Szálljon le a piacnál, és szálljon át a kettesre. (magázva)'},
{who:'Eva',de:'Und wann kommt die Nummer zwei?',en:'And when does number two come?',hu:'És mikor jön a kettes?'},
{who:'Fahrer',de:'Morgen früh um sechs.',en:'Tomorrow morning at six.',hu:'Holnap reggel hatkor.'}]}
],
sort:[
{title:{en:'zum or zur?',hu:'zum vagy zur?'},buckets:['zum','zur'],items:[['Bahnhof',0],['Schule',1],['Schloss',0],['Kirche',1],['Markt',0],['Post',1],['Café',0],['Arbeit',1],['Zahnarzt',0],['Haltestelle',1]]},
{title:{en:'Who are you talking to?',hu:'Kihez beszélsz?'},buckets:['du','ihr','Sie'],items:[['Komm!',0],['Wartet!',1],['Nehmen Sie Platz!',2],['Lies das!',0],['Seid leise!',1],['Steigen Sie ein!',2],['Iss mehr!',0],['Geht nach Hause!',1],['Fahren Sie langsam!',2]]}
],
spot:[
{de:'Wie komme ich zu der Bahnhof?',bad:'der',fix:'Wie komme ich zu dem Bahnhof?',en:'How do I get to the station?',hu:'Hogy jutok el a pályaudvarra?',why:{en:'der becomes dem after zu (short: zum)',hu:'zu után a der-ből dem lesz (röviden: zum)'}},
{de:'Ich fahre mit den Bus zur Arbeit.',bad:'den',fix:'Ich fahre mit dem Bus zur Arbeit.',en:'I go to work by bus.',hu:'Busszal járok dolgozni.',why:{en:'mit takes the Dativ: dem',hu:'a mit után Dativ áll: dem'}},
{de:'Gehst Sie bitte geradeaus!',bad:'Gehst',fix:'Gehen Sie bitte geradeaus!',en:'Please go straight on! (polite)',hu:'Kérem, menjen egyenesen!',why:{en:'Sie needs -en: Gehen Sie',hu:'a Sie mellé -en kell: Gehen Sie'}},
{de:'Paul fährt am Freitag zu Berlin.',bad:'zu',fix:'Paul fährt am Freitag nach Berlin.',en:'Paul is going to Berlin on Friday.',hu:'Paul pénteken Berlinbe utazik.',why:{en:'cities: nach',hu:'városoknál nach'}},
{de:'Ich bin müde und gehe zu Hause.',bad:'zu',fix:'Ich bin müde und gehe nach Hause.',en:'I’m tired and I’m going home.',hu:'Fáradt vagyok, és hazamegyek.',why:{en:'where to? nach Hause',hu:'hová? nach Hause'}},
{de:'Wir steigen am Markt um den Bus aus.',bad:'um',fix:'Wir steigen am Markt aus dem Bus aus.',en:'We get off the bus at the market.',hu:'A piacnál szállunk le a buszról.',why:{en:'out of the bus: aus dem Bus',hu:'a buszból ki: aus dem Bus'}},
{de:'Nehm den Schirm mit, es regnet!',bad:'Nehm',fix:'Nimm den Schirm mit, es regnet!',en:'Take the umbrella with you, it’s raining!',hu:'Vidd magaddal az esernyőt, esik!',why:{en:'du nimmst, so Nimm',hu:'du nimmst, tehát Nimm'}},
{de:'Kinder, komm bitte ins Haus!',bad:'komm',fix:'Kinder, kommt bitte ins Haus!',en:'Children, please come into the house!',hu:'Gyerekek, gyertek be, kérlek, a házba!',why:{en:'more than one child: ihr kommt',hu:'több gyerek: ihr kommt'}}
],
truefalse:[
{de:'Die Frau mit dem Stadtplan sucht das Schloss.',ok:true,en:'The woman with the map is looking for the castle.',hu:'A térképes nő a várat keresi.'},
{de:'Lili arbeitet als Stadtführerin.',ok:false,en:'Lili works as a city guide.',hu:'Lili idegenvezetőként dolgozik.',why:{en:'She works in the bakery.',hu:'A pékségben dolgozik.'}},
{de:'Zwanzig Leute folgen Lili.',ok:false,en:'Twenty people follow Lili.',hu:'Húsz ember követi Lilit.',why:{en:'There are twelve.',hu:'Tizenketten vannak.'}},
{de:'Frau Sonntag fährt den Bus.',ok:true,en:'Mrs Sonntag drives the bus.',hu:'Sonntag asszony vezeti a buszt.'},
{de:'Um fünf ist das Schloss noch offen.',ok:false,en:'At five the castle is still open.',hu:'Ötkor a vár még nyitva van.',why:{en:'It is closed.',hu:'Már zárva van.'}},
{de:'Der Stadtführer sucht seine Gruppe seit zehn Uhr.',ok:true,en:'The guide has been looking for his group since ten.',hu:'Az idegenvezető tíz óta keresi a csoportját.'},
{de:'Die Gruppe findet den Papagei wunderbar.',ok:true,en:'The group finds the parrot wonderful.',hu:'A csoport csodálatosnak találja a papagájt.'},
{de:'Am Sonntag will niemand zu Lilis Haus.',ok:false,en:'On Sunday nobody wants to go to Lili’s house.',hu:'Vasárnap senki sem akar Lili házához menni.',why:{en:'Twenty-four people are waiting there.',hu:'Huszonnégyen várnak ott.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to go to work by bus',hu:'busszal menni dolgozni',de:'mit dem Bus zur Arbeit ___',a:'fahren'},
{en:'to get on the train to Vienna',hu:'felszállni a bécsi vonatra',de:'in den Zug nach Wien ___',a:'einsteigen'},
{en:'to change to number three at the station',hu:'a pályaudvaron átszállni a hármasra',de:'am Bahnhof in die Nummer drei ___',a:'umsteigen',ok:['einsteigen']},
{en:'to get off at the next stop',hu:'leszállni a következő megállónál',de:'an der nächsten Haltestelle ___',a:'aussteigen',ok:['umsteigen','stehen bleiben','einsteigen']},
{en:'to ask the way',hu:'megkérdezni az utat',de:'nach dem Weg ___',a:'fragen'},
{en:'to buy a ticket from the machine',hu:'jegyet venni az automatából',de:'am Automaten eine Fahrkarte ___',a:'kaufen'},
{en:'to follow the man with the umbrella',hu:'követni az esernyős férfit',de:'dem Mann mit dem Schirm ___',a:'folgen'},
{en:'to stop at the traffic light',hu:'megállni a jelzőlámpánál',de:'an der Ampel ___',a:'stehen bleiben',ok:['aussteigen','umsteigen','einsteigen']},
{en:'to read the town map',hu:'olvasni a várostérképet',de:'den Stadtplan ___',a:'lesen',ok:['kaufen']},
{en:'to walk home',hu:'gyalog hazamenni',de:'zu Fuß nach Hause ___',a:'gehen'}
],
gaps:[
{en:'The traffic light is red. Stop!',hu:'Piros a lámpa. Állj meg!',de:'Die ___ ist rot. Bleib stehen!',a:'Ampel'},
{en:'The bus is coming in three minutes. We’re waiting at the bus stop.',hu:'Három perc múlva jön a busz. A megállóban várunk.',de:'Der Bus kommt in drei Minuten. Wir warten an der ___.',a:'Haltestelle'},
{en:'Do you have a ticket yet? – No, how much is it? (polite)',hu:'Van már jegye? – Nincs, mennyibe kerül?',de:'Haben Sie schon eine ___? – Nein, was kostet sie?',a:'Fahrkarte'},
{en:'It’s raining! Do you have an umbrella?',hu:'Esik! Van esernyőd?',de:'Es regnet! Hast du einen ___?',a:'Schirm'},
{en:'An old bridge crosses the river.',hu:'A folyón egy régi híd vezet át.',de:'Über den Fluss geht eine alte ___.',a:'Brücke'},
{en:'On Sunday my grandparents go to church.',hu:'Vasárnap a nagyszüleim templomba mennek.',de:'Am Sonntag gehen meine Großeltern in die ___.',a:'Kirche'},
{en:'My rucksack is heavy. There are ten books in it.',hu:'Nehéz a hátizsákom. Tíz könyv van benne.',de:'Mein ___ ist schwer. Es sind zehn Bücher darin.',a:'Rucksack'},
{en:'The king lives in a castle.',hu:'A király egy kastélyban lakik.',de:'Der König wohnt in einem ___.',a:'Schloss'},
{en:'Don’t go left and don’t go right, just go straight on! (polite)',hu:'Ne menjen se balra, se jobbra, menjen mindig egyenesen!',de:'Gehen Sie nicht links und nicht rechts, gehen Sie immer ___!',a:'geradeaus'},
{en:'I’m not working today, I have the day off.',hu:'Ma nem dolgozom, szabadnapom van.',de:'Heute arbeite ich nicht, ich habe ___.',a:'frei'},
{en:'The supermarket is closed on Sunday.',hu:'A szupermarket vasárnap zárva van.',de:'Der Supermarkt ist am Sonntag ___.',a:'geschlossen'},
{en:'The group has twenty people and one guide.',hu:'A csoportban húsz ember van és egy idegenvezető.',de:'Die ___ hat zwanzig Personen und einen Stadtführer.',a:'Gruppe'}
],

/* ---------- Build ---------- */
build:[
{en:'Excuse me, how do I get to the museum?',hu:'Elnézést, hogy jutok el a múzeumhoz?',de:'Entschuldigung, wie komme ich zum Museum?',cap:true},
{en:'Take the bus to the bridge! (polite)',hu:'Menjen busszal a hídhoz!',de:'Fahren Sie mit dem Bus zur Brücke!',ok:['Fahren Sie zur Brücke mit dem Bus!']},
{en:'I’m going to the market with Anna tomorrow.',hu:'Holnap Annával megyek a piacra.',de:'Ich gehe morgen mit Anna zum Markt.',ok:['Morgen gehe ich mit Anna zum Markt.']},
{en:'First you go left, then straight on. (polite)',hu:'Először balra megy, aztán végig egyenesen. (magázva)',de:'Zuerst gehen Sie links, dann immer geradeaus.'},
{en:'We get on the train at the station.',hu:'A pályaudvaron szállunk fel a vonatra.',de:'Wir steigen am Bahnhof in den Zug ein.',ok:['Am Bahnhof steigen wir in den Zug ein.']},
{en:'The hotel is just round the corner.',hu:'A szálloda rögtön a sarkon túl van.',de:'Das Hotel ist gleich um die Ecke.',ok:['Gleich um die Ecke ist das Hotel.']},
{en:'Paul comes home from work at five.',hu:'Paul ötkor jön a munkából.',de:'Paul kommt um fünf von der Arbeit.',ok:['Um fünf kommt Paul von der Arbeit.']},
{en:'There’s a small park behind the school.',hu:'Az iskola mögött van egy kis park.',de:'Hinter der Schule ist ein kleiner Park.',ok:['Ein kleiner Park ist hinter der Schule.']},
{en:'My daughter goes by bike every day.',hu:'A lányom mindennap biciklivel jár.',de:'Meine Tochter fährt jeden Tag mit dem Rad.',ok:['Jeden Tag fährt meine Tochter mit dem Rad.']},
{en:'Please buy two tickets to Hamburg!',hu:'Kérlek, vegyél két jegyet Hamburgba!',de:'Bitte kauf zwei Fahrkarten nach Hamburg!'}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ gehen Sie links, dann über die Brücke.',options:['Zuerst','Oder','Aber','Denn'],a:0,en:'First go left, then across the bridge. (polite)',hu:'Először menjen balra, aztán át a hídon.',why:{en:'the first step: zuerst',hu:'az első lépés: zuerst'}},
{de:'Fahren wir mit dem Bus ___ gehen wir zu Fuß?',options:['dann','oder','denn','zuerst'],a:1,en:'Shall we take the bus, or shall we walk?',hu:'Busszal menjünk, vagy gyalog?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Zuerst fahren wir zum Bahnhof, ___ steigen wir um.',options:['denn','aber','oder','dann'],a:3,en:'First we go to the station, then we change.',hu:'Először a pályaudvarra megyünk, aztán átszállunk.',why:{en:'the next step, with the verb right after it: dann',hu:'a következő lépés, rögtön utána az ige: dann'}},
{de:'Ich nehme den Schirm mit, ___ es regnet.',options:['dann','oder','denn','zuerst'],a:2,en:'I’m taking the umbrella because it’s raining.',hu:'Viszem az esernyőt, mert esik.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Das Schloss ist schön, ___ es ist heute geschlossen.',options:['aber','dann','zuerst','oder'],a:0,en:'The castle is beautiful, but it’s closed today.',hu:'Szép a vár, de ma zárva van.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Wir kaufen Brot. ___ gehen wir nach Hause.',options:['Denn','Danach','Oder','Aber'],a:1,en:'We buy bread. After that we go home.',hu:'Kenyeret veszünk. Utána hazamegyünk.',why:{en:'after it, with the verb next: danach',hu:'utána, és rögtön az ige: danach'}},
{de:'Ist das Café links ___ rechts?',options:['dann','denn','und','oder'],a:3,en:'Is the café on the left or on the right?',hu:'A kávézó bal oldalon van, vagy jobb oldalon?',why:{en:'one of two: oder',hu:'kettő közül az egyik: oder'}},
{de:'Der Bus kommt nicht, ___ wir warten noch.',options:['zuerst','oder','aber','dann'],a:2,en:'The bus isn’t coming, but we’re still waiting.',hu:'Nem jön a busz, de még várunk.',why:{en:'a contrast, normal word order: aber',hu:'ellentét, rendes szórend: aber'}}
],
connect:[
{x:'Zuerst kaufen wir die Fahrkarten.',y:'Wir steigen ein.',use:'dann',de:'Zuerst kaufen wir die Fahrkarten, dann steigen wir ein.',ok:['Zuerst kaufen wir die Fahrkarten. Dann steigen wir ein.','Zuerst kaufen wir die Fahrkarten, und dann steigen wir ein.'],en:'First we buy the tickets, then we get on.',hu:'Először megvesszük a jegyeket, aztán felszállunk.'},
{x:'Gehen Sie zu Fuß?',y:'Nehmen Sie den Bus?',use:'oder',de:'Gehen Sie zu Fuß, oder nehmen Sie den Bus?',ok:['Gehen Sie zu Fuß oder nehmen Sie den Bus?','Nehmen Sie den Bus, oder gehen Sie zu Fuß?','Nehmen Sie den Bus oder gehen Sie zu Fuß?'],en:'Are you walking, or are you taking the bus? (polite)',hu:'Gyalog megy, vagy busszal? (magázva)'},
{x:'Geh zuerst geradeaus!',y:'Geh an der Ampel rechts!',use:'dann',de:'Geh zuerst geradeaus und dann an der Ampel rechts!',ok:['Geh zuerst geradeaus, dann an der Ampel rechts!','Geh zuerst geradeaus, und geh dann an der Ampel rechts!','Geh zuerst geradeaus und geh dann an der Ampel rechts!','Geh zuerst geradeaus und an der Ampel dann rechts!'],en:'First go straight on and then right at the traffic light!',hu:'Először menj egyenesen, aztán a jelzőlámpánál jobbra!'},
{x:'Der Weg ist weit.',y:'Der Weg ist sehr schön.',use:'aber',de:'Der Weg ist weit, aber sehr schön.',ok:['Der Weg ist weit, aber er ist sehr schön.'],en:'It’s a long way but a very beautiful one.',hu:'Hosszú az út, de nagyon szép.'},
{x:'Wir fahren nicht mit dem Auto.',y:'Das Auto ist kaputt.',use:'denn',de:'Wir fahren nicht mit dem Auto, denn es ist kaputt.',ok:['Wir fahren nicht mit dem Auto, denn das Auto ist kaputt.'],en:'We’re not going by car because it’s broken.',hu:'Nem autóval megyünk, mert elromlott.'},
{x:'Eva kommt aus der Schule.',y:'Eva isst einen Apfel.',use:'dann',de:'Eva kommt aus der Schule, dann isst sie einen Apfel.',ok:['Eva kommt aus der Schule. Dann isst sie einen Apfel.','Eva kommt aus der Schule, und dann isst sie einen Apfel.','Eva kommt aus der Schule und isst dann einen Apfel.'],en:'Eva comes home from school, then she eats an apple.',hu:'Eva hazajön az iskolából, aztán eszik egy almát.'},
{x:'Steigen wir am Markt aus?',y:'Steigen wir an der Kirche aus?',use:'oder',de:'Steigen wir am Markt oder an der Kirche aus?',ok:['Steigen wir an der Kirche oder am Markt aus?','Steigen wir am Markt aus oder an der Kirche?'],en:'Do we get off at the market or at the church?',hu:'A piacnál vagy a templomnál szállunk le?'},
{x:'Der Stadtführer hat einen Schirm.',y:'Die Gruppe folgt ihm.',use:'und',de:'Der Stadtführer hat einen Schirm, und die Gruppe folgt ihm.',ok:['Der Stadtführer hat einen Schirm und die Gruppe folgt ihm.'],en:'The guide has an umbrella, and the group follows him.',hu:'Az idegenvezetőnek esernyője van, és a csoport követi.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'How do I get to the station?',hu:'Hogy jutok el a pályaudvarra?',de:'Wie komme ich zum Bahnhof?'},
{en:'Go left here! (polite)',hu:'Menjen itt balra!',de:'Gehen Sie hier links!',ok:['Gehen Sie hier nach links!']},
{en:'I’m going by bus.',hu:'Busszal megyek.',de:'Ich fahre mit dem Bus.',ok:['Ich nehme den Bus.']},
{en:'Please come quickly!',hu:'Gyere gyorsan, kérlek!',de:'Komm bitte schnell!',ok:['Bitte komm schnell!','Komm schnell, bitte!']},
{en:'Where do we change?',hu:'Hol szállunk át?',de:'Wo steigen wir um?'},
{en:'I’m going home now.',hu:'Most hazamegyek.',de:'Ich gehe jetzt nach Hause.',ok:['Jetzt gehe ich nach Hause.']},
{en:'She’s not at home.',hu:'Nincs otthon. (nő)',de:'Sie ist nicht zu Hause.',ok:['Sie ist nicht [zuhause/daheim].']},
{en:'A ticket to Berlin, please.',hu:'Egy jegyet kérek Berlinbe.',de:'Eine Fahrkarte nach Berlin, bitte.',ok:['Ich möchte eine Fahrkarte nach Berlin, bitte.','Einmal nach Berlin, bitte.']},
{en:'Is it far?',hu:'Messze van?',de:'Ist es weit?',ok:['Ist das weit?']},
{en:'The school is round the corner.',hu:'Az iskola a sarkon túl van.',de:'Die Schule ist um die Ecke.',ok:['Die Schule ist gleich um die Ecke.']},
{en:'We’re going to the market today.',hu:'Ma a piacra megyünk.',de:'Wir gehen heute zum Markt.',ok:['Heute gehen wir zum Markt.','Wir gehen heute auf den Markt.']},
{en:'Please get in!',hu:'Szállj be, kérlek!',de:'Steig bitte ein!',ok:['Bitte steig ein!']}
],
fromStory:[
{en:'How do I get to the castle?',hu:'Hogy jutok el a várhoz?',de:'Wie komme ich zum Schloss?'},
{en:'Come with me! (polite)',hu:'Jöjjön velem!',de:'Kommen Sie mit mir!'},
{en:'We change there.',hu:'Ott átszállunk.',de:'Dort steigen wir um.'},
{en:'Who are these people?',hu:'Kik ezek az emberek?',de:'Wer sind diese Leute?'},
{en:'Which tour is this?',hu:'Melyik túra ez?',de:'Welche Tour ist das?'},
{en:'This is my way home.',hu:'Ez az utam hazafelé.',de:'Das ist mein Weg nach Hause.'}
],

/* ---------- Talk ---------- */
talk:{de:'Ein Gast ist bei dir zu Hause und möchte in die Stadt. Erklär den Weg!',en:'A guest is at your place and wants to go into town. Explain the way!',hu:'Egy vendég nálad van, és be szeretne menni a városba. Magyarázd el az utat!',
steps:[
{name:{en:'The first step',hu:'Az első lépés'},say:['Zuerst gehst du …','Geh geradeaus / links / rechts!']},
{name:{en:'The bus or the train',hu:'A busz vagy a vonat'},say:['Fahr mit …','Steig am … aus / um!']},
{name:{en:'What do you see on the way?',hu:'Mit látsz útközben?'},say:['Links siehst du …','Hinter … ist …']},
{name:{en:'The way home',hu:'Az út haza'},say:['Dann fährst du mit … nach Hause.','Vergiss … nicht!']}],
words:['zuerst','dann','danach','oder','links','rechts','geradeaus','mit','zu','aussteigen','umsteigen'],
model:'Zuerst gehst du aus dem Haus und dann nach rechts. Geh immer geradeaus bis zur Ampel! Dort ist die Haltestelle. Nimm den Bus Nummer fünf oder sieben! Links siehst du unsere alte Schule. Steig nach vier Haltestellen am Markt aus! Dort gibt es am Samstag wunderbaren Käse. Dann gehst du über die Brücke zum Schloss. Um sechs fährst du mit dem Bus nach Hause. Vergiss den Schirm nicht, und bring bitte auch Käse mit!'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'On a bus.',hu:'Egy buszon.'},lines:[
{who:'Fahrerin',de:'Guten Morgen! Das ist der Bus Nummer neun zum Bahnhof. Die nächste Haltestelle ist der Markt. Möchten Sie zum Schloss? Dann steigen Sie bitte am Markt aus und in die Nummer drei um. Und der Herr hinten mit dem Kuchen: Essen Sie bitte nicht im Bus! Oder kommen Sie nach vorne, und geben Sie mir auch ein Stück.',en:'Good morning! This is bus number nine to the station. The next stop is the market. Would you like to go to the castle? Then please get off at the market and change to number three. And the gentleman at the back with the cake: please don’t eat on the bus! Or come to the front and give me a piece, too. (polite)',hu:'Jó reggelt! Ez a kilences busz a pályaudvarra. A következő megálló a piac. A várhoz szeretnének menni? Akkor szálljanak le a piacnál, és szálljanak át a hármasra. Az az úr pedig ott hátul a süteménnyel: kérem, ne egyen a buszon! Vagy jöjjön előre, és adjon nekem is egy szeletet. (magázva)'}],
questions:[
{q:'Wohin fährt der Bus?',en:'Where is the bus going?',hu:'Hová megy a busz?',options:['Zum Schloss','Zum Markt','Zum Bahnhof'],a:2},
{q:'Welcher Bus fährt zum Schloss?',en:'Which bus goes to the castle?',hu:'Melyik busz megy a várhoz?',options:['Die Nummer drei','Die Nummer neun','Die Nummer zwei'],a:0},
{q:'Was möchte die Fahrerin?',en:'What would the driver like?',hu:'Mit szeretne a buszvezető?',options:['Eine Fahrkarte','Ein Stück Kuchen','Einen Kaffee'],a:1}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Tom explains the way to his party.',hu:'Tom elmagyarázza az utat a bulijához.'},lines:[
{who:'Tom',de:'Hallo Anna, hier ist Tom. Der Weg zu mir ist ganz einfach. Steig an der Kirche aus, und geh dann geradeaus bis zur Ampel. Geh dort links! Hinter der Schule siehst du drei gelbe Häuser.',en:'Hello Anna, this is Tom. The way to my place is quite simple. Get off at the church, and then go straight on to the traffic light. Go left there! Behind the school you’ll see three yellow houses.',hu:'Szia, Anna, itt Tom. Hozzám egészen egyszerű az út. Szállj le a templomnál, aztán menj egyenesen a jelzőlámpáig. Ott menj balra! Az iskola mögött három sárga házat látsz.'},
{who:'Tom',de:'Ich wohne im zweiten Haus. Nein, Moment, im dritten! Oder komm einfach zur lauten Musik. Bring bitte Eis mit!',en:'I live in the second house. No, wait, in the third! Or just come to the loud music. Please bring some ice cream!',hu:'A második házban lakom. Nem, várj, a harmadikban! Vagy csak gyere a hangos zene felé. Hozz, kérlek, fagyit!'}],
questions:[
{q:'Wo steigt Anna aus?',en:'Where does Anna get off?',hu:'Hol száll le Anna?',options:['An der Kirche','An der Schule','An der Ampel'],a:0},
{q:'Wo wohnt Tom?',en:'Where does Tom live?',hu:'Hol lakik Tom?',options:['Im ersten Haus','Im zweiten Haus','Im dritten Haus'],a:2},
{q:'Was bringt Anna mit?',en:'What is Anna to bring?',hu:'Mit vigyen Anna?',options:['Musik','Eis','Einen Stadtplan'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'At the ticket office.',hu:'A jegypénztárnál.'},lines:[
{who:'Marco',de:'Guten Tag! Zwei Fahrkarten nach Hamburg, bitte.',en:'Good day! Two tickets to Hamburg, please.',hu:'Jó napot! Két jegyet kérek Hamburgba.'},
{who:'Frau Kurz',de:'Für heute oder für morgen?',en:'For today or for tomorrow?',hu:'Mára vagy holnapra?'},
{who:'Marco',de:'Für heute. Wann fährt der Zug?',en:'For today. When does the train leave?',hu:'Mára. Mikor indul a vonat?'},
{who:'Frau Kurz',de:'Um zehn nach drei. Sie steigen in Hannover um. Das macht achtzig Euro.',en:'At ten past three. You change in Hanover. That’s eighty euros. (polite)',hu:'Három óra tízkor. Hannoverben szállnak át. Nyolcvan euró lesz.'},
{who:'Marco',de:'Und wie komme ich zum Zug?',en:'And how do I get to the train?',hu:'És hogy jutok a vonathoz?'},
{who:'Frau Kurz',de:'Dort hinten links. Laufen Sie bitte schnell! Es ist acht Minuten nach drei.',en:'Back there on the left. Please run fast! It’s eight minutes past three. (polite)',hu:'Ott hátul balra. Fussanak gyorsan, kérem! Három óra nyolc perc van.'}],
questions:[
{q:'Wohin fährt Marco?',en:'Where is Marco going?',hu:'Hová utazik Marco?',options:['Nach Hannover','Nach Hamburg','Nach Hause'],a:1},
{q:'Wann fährt der Zug?',en:'When does the train leave?',hu:'Mikor indul a vonat?',options:['Um 15:10 Uhr','Um 15:08 Uhr','Um 10:03 Uhr'],a:0},
{q:'Wie viele Fahrkarten kauft er?',en:'How many tickets does he buy?',hu:'Hány jegyet vesz?',options:['Eine','Drei','Zwei'],a:2},
{q:'Wie viel Zeit hat Marco noch?',en:'How much time does Marco have left?',hu:'Mennyi ideje van még Marcónak?',options:['Zehn Minuten','Zwei Minuten','Drei Stunden'],a:1}]}
],
dictation:[
{de:'Gehen Sie bitte an der Ampel rechts!',en:'Please go right at the traffic light! (polite)',hu:'Kérem, menjen jobbra a jelzőlámpánál!'},
{de:'Wir fahren morgen mit dem Zug nach Wien.',en:'We’re going to Vienna by train tomorrow.',hu:'Holnap vonattal utazunk Bécsbe.'},
{de:'Die Haltestelle ist gleich hinter der Kirche.',en:'The bus stop is just behind the church.',hu:'A megálló rögtön a templom mögött van.'},
{de:'Kinder, wartet bitte vor der Schule!',en:'Children, please wait in front of the school!',hu:'Gyerekek, várjatok az iskola előtt, kérlek!'},
{de:'Zuerst steigen wir um, dann essen wir ein Eis.',en:'First we change, then we have an ice cream.',hu:'Először átszállunk, aztán eszünk egy fagyit.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'A friend is coming to your place. Write down the way.',hu:'Egy barátod hozzád jön. Írd le az utat!'},words:['der Bus','die Haltestelle','aussteigen','geradeaus','links','um die Ecke'],model:'Liebe Eva, nimm den Bus Nummer sechs, und steig an der Haltestelle „Markt“ aus. Geh zuerst geradeaus und dann links. Mein Haus ist gleich um die Ecke, neben dem Café. Ich wohne im ersten Stock. Bis Samstag!'},
{task:{en:'Write a postcard from a town you like.',hu:'Írj képeslapot egy városból, amely tetszik neked!'},words:['die Stadt','das Schloss','die Brücke','die Tour','gehen','der Schirm'],model:'Liebe Mama, die Stadt ist wunderbar! Am Morgen gehen wir zum Markt, und am Nachmittag machen wir eine Tour mit dem Bus. Das Schloss ist alt, und die Brücke ist sehr lang. Leider regnet es, und unser Schirm ist kaputt. Dein Paul'},
{task:{en:'Tell your visitors what they must not forget.',hu:'Mondd el a látogatóidnak, mit ne felejtsenek el!'},words:['die Kamera','die Fahrkarte','der Rucksack','der Stadtplan','wichtig','nach Hause'],model:'Hallo Tom und Mia! Nehmt bitte die Kamera und den Stadtplan mit. Und kauft zuerst eine Fahrkarte, das ist wichtig! Vergesst den Rucksack nicht im Bus. Kommt um sieben nach Hause, denn ich koche für euch. Viel Spaß!'}
]
});
