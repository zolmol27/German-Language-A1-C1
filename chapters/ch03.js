/* ==========================================================================
   Chapter 3, level A1: Der Tisch und die Tür (The table and the door)
   Grammar: the plural of nouns; es gibt with the Akkusativ; where? in, an, auf,
   neben, unter with the Dativ. Verbs with extra words: aussehen, passen in,
   aufhängen, zurückgeben. Connectors: und, aber, auch.
   Listening: a flea market announcement, a voicemail about a wardrobe, a flat
   viewing, a radio advert; dictation.
   Content only; the page is ch03.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch03',n:3,level:'A1',
title:'Der Tisch und die Tür',
titles:{en:'The table and the door',hu:'Az asztal és az ajtó'},
blurb:{en:'A wonderful table for five euros! There is only one problem: it is ten centimetres wider than the door. And there are eleven names under it.',hu:'Egy csodálatos asztal öt euróért! Csak egy baj van: tíz centivel szélesebb, mint az ajtó. És tizenegy név áll az alján.'},
names:['Lili','Jonas','Emil','Brandt','Lauch','Anna','Tom','Paul','Eva','Mia','Ben','Marco'],

/* ---------- Story ---------- */
pages:
[
["Lilis Zimmer ist groß, aber es ist leer. Es gibt ein Bett, ein Fenster und einen Koffer. Es gibt keinen Tisch, keine Stühle und keinen Schrank. Lili isst [auf dem Boden|on the floor|a padlón], neben dem Koffer.",
"„Am Samstag gibt es einen Flohmarkt“, sagt Jonas. „Dort kostet alles nur ein paar Euro.“",
"Der Flohmarkt ist auf dem Platz neben der Kirche. Es gibt Bücher und Bilder, Uhren und Vasen, Spiegel und Decken. Es gibt sogar einen Hund, aber er ist nicht zu verkaufen. Lili kauft zwei Stühle und drei Lampen. Dann sieht sie den Tisch.",
"Er steht in der Ecke, unter einem Baum. Er ist aus Holz, lang und breit, mit vier dicken Beinen. Er sieht wunderbar aus!",
"„Wie viel kostet der Tisch?“, fragt Lili.",
"„Fünf Euro“, sagt die Verkäuferin.",
"„Fünf Euro? Warum ist er so billig? Ist er kaputt?“",
"„Nein, nein. Er ist sehr gut. Er ist nur … groß.“ Die Verkäuferin sieht auf den Boden. „Und ich nehme keine Tische zurück!“",
"Jonas trägt den Tisch vorne, und Lili trägt ihn hinten. Die Stühle sind auf dem Tisch, und die Lampen sind auf den Stühlen. Sie gehen über den Platz und durch drei Straßen. Alle Leute sehen aus dem Fenster.",
"Vor dem Haus machen sie eine Pause. Dann tragen sie den Tisch in den zweiten Stock. Jetzt sind sie vor der Wohnungstür. Jonas zieht, und Lili schiebt. Nichts!",
"„Der Tisch passt nicht in die Wohnung“, sagt Jonas.",
"Herr Lauch kommt mit einem Maßband. Er misst die Tür: achtzig Zentimeter. Er misst den Tisch: neunzig Zentimeter.",
"„Zehn Zentimeter“, sagt er. „Das ist nicht viel, aber es ist zu viel. Messen Sie immer zuerst, Frau Varga!“"],
["Der Tisch steht im Treppenhaus zwischen zwei Türen. Man kommt nicht mehr nach oben, und man kommt auch nicht mehr nach unten.",
"„Ich möchte ihn zurückgeben“, sagt Lili traurig.",
"In diesem Moment ruft Emil: „Hier gibt es Wörter!“ Emil sitzt unter dem Tisch. Dort ist es dunkel, aber er hat eine Lampe.",
"„Was steht da?“, fragt Lili.",
"Emil ist fünf, und er liest noch nicht. Also sitzt jetzt auch Jonas unter dem Tisch. „Familie Klein, 1988: Passt nicht“, liest er. „Herr Vogel, 1993: Passt auch nicht. Zwei Studenten, 2004: Passt nicht, aber er ist schön!“ Es gibt elf Namen und elf Jahre.",
"„Der arme Tisch!“, sagt Lili. „Er hat elf Familien, aber kein Zimmer.“",
"„Hier an der Ecke ist noch ein Name“, sagt Jonas. „Der erste. Frau Brandt, 1974: Passt nicht.“",
"Es ist sehr still. Alle sehen Frau Brandt an. Ihre Ohren sind so rot wie ihre Brille. „Er sieht so wunderbar aus“, sagt sie leise. „Aber die Türen in diesem Haus sind schmal.“",
"Dann geht sie in den Keller und holt etwas. Es ist lang, flach und aus Holz. „Das ist eine alte Tür“, sagt sie. „Sie ist genau achtzig Zentimeter breit.“",
"Die Tür passt durch die Tür! Lili legt sie auf zwei Kisten, und das ist jetzt ihr Tisch. Auf der Tür steht das Basilikum, neben der Tür stehen die Stühle. Eine Lampe steht auf dem Boden, eine ist am Bett, und eine hängt Lili im Bad auf. An der Wand gibt es auch ein Bild: Emil malt es. Man sieht einen Tisch und eine Tür. Der Tisch weint.",
"Und der große Tisch? Er steht im Hof unter dem Baum. Dort gibt es keine Türen. Am Sonntag sitzen alle Nachbarn an diesem Tisch und essen Kuchen: neun Personen und ein Papagei. Jeder hat Platz.",
"Unter dem Tisch steht jetzt auch ein neuer Satz. Lili schreibt ihn selbst: „Lili und alle Nachbarn. Passt!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lilis":["Lili’s","Lilié, Lili …-ja"],"gibt":["(es gibt) there is, there are","(es gibt) van, vannak"],"Bett":["bed","ágy"],"Koffer":["suitcase","bőrönd"],"Stühle":["chairs","székek"],"Schrank":["wardrobe","szekrény"],"Lili":["Lili","Lili"],"isst":["eats","eszik"],"Flohmarkt":["flea market","bolhapiac"],"Jonas":["Jonas","Jonas"],
"kostet":["costs","kerül (valamennyibe)"],"paar":["(ein paar) a few","(ein paar) néhány"],"Euro":["euros","euró"],"Kirche":["church","templom"],"Bücher":["books","könyvek"],"Bilder":["pictures","képek"],"Uhren":["clocks","órák"],"Vasen":["vases","vázák"],"Spiegel":["mirror, mirrors","tükör, tükrök"],"Decken":["blankets","takarók"],
"sogar":["even","még … is"],"Hund":["dog","kutya"],"verkaufen":["sell","eladni"],"kauft":["buys","vesz"],"Lampen":["lamps","lámpák"],"sieht":["(aussehen) looks; sees","(aussehen) kinéz; lát"],"steht":["stands; is written","áll"],"Ecke":["corner","sarok"],"Baum":["tree","fa"],"Holz":["wood","fa (anyag)"],
"breit":["wide","széles"],"dicken":["thick, fat","vastag"],"Beinen":["legs","lábak"],"wunderbar":["wonderful","csodálatos"],"Verkäuferin":["shop assistant, seller (woman)","eladónő"],"billig":["cheap","olcsó"],"kaputt":["broken","rossz, elromlott"],"Boden":["floor","padló"],"nehme":["take, have","veszek, kérek"],"Tische":["tables","asztalok"],
"trägt":["carries; wears","viszi; visel"],"vorne":["in front, at the front","elöl"],"hinten":["at the back","hátul"],"Stühlen":["chairs","székek"],"Straßen":["streets","utcák"],"Pause":["break","szünet"],"tragen":["carry; wear","viszik; viselni"],"Stock":["floor, storey","emelet"],"Wohnungstür":["front door of the flat","lakásajtó"],"zieht":["pulls","húzza"],
"schiebt":["pushes","tolja"],"passt":["fits","belefér, illik"],"Wohnung":["flat","lakás"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Maßband":["tape measure","mérőszalag"],"misst":["measures","megméri"],"achtzig":["eighty","nyolcvan"],"Zentimeter":["centimetres","centiméter"],"neunzig":["ninety","kilencven"],"messen":["measure","mérje meg"],
"Varga":["Varga (surname)","Varga (vezetéknév)"],"Treppenhaus":["stairwell","lépcsőház"],"Türen":["doors","ajtók"],"zurückgeben":["give back","visszaadni"],"traurig":["sad, sadly","szomorú, szomorúan"],"Moment":["moment","pillanat"],"ruft":["calls, shouts","kiált, hív"],"Emil":["Emil","Emil"],"dunkel":["dark","sötét"],"Lampe":["lamp","lámpa"],
"Familie":["family","család"],"Klein":["Klein (surname; also: small)","Klein (vezetéknév; kicsi)"],"1988":["1988","1988"],"Vogel":["Vogel (surname; also: bird)","Vogel (vezetéknév; madár)"],"1993":["1993","1993"],"Studenten":["students; student","egyetemisták; egyetemista"],"2004":["2004","2004"],"arme":["poor","szegény"],"Familien":["families","családok"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],
"1974":["1974","1974"],"still":["quiet","csendes"],"Ohren":["ears","fülek"],"Brille":["glasses","szemüveg"],"schmal":["narrow","keskeny"],"Keller":["cellar","pince"],"holt":["fetches","hozza"],"flach":["flat","lapos"],"legt":["puts, lays","leteszi"],"Kisten":["boxes","ládák"],
"Basilikum":["basil","bazsalikom"],"hängt":["hangs","lóg"],"Bad":["bathroom","fürdőszoba"],"Wand":["wall","fal"],"malt":["paints, draws","fest, rajzol"],"weint":["cries","sír"],"Hof":["courtyard","udvar"],"Nachbarn":["neighbours","szomszédok"],"essen":["eat","esznek, enni"],"Kuchen":["cake","sütemény"],
"Personen":["people","személy"],"Papagei":["parrot","papagáj"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'In the room',hu:'A szobában'},words:[
{de:'der Tisch',en:'the table',hu:'asztal',forms:['Tische']},
{de:'der Stuhl',en:'the chair',hu:'szék',forms:['Stühle']},
{de:'der Schrank',en:'the wardrobe',hu:'szekrény'},
{de:'der Spiegel',en:'the mirror',hu:'tükör'},
{de:'das Bild',en:'the picture',hu:'kép',forms:['Bilder']},
{de:'die Uhr',en:'the clock',hu:'óra',forms:['Uhren']},
{de:'die Vase',en:'the vase',hu:'váza',forms:['Vasen']},
{de:'die Decke',en:'the blanket',hu:'takaró',forms:['Decken']}]},
{name:{en:'Places',hu:'Helyek'},words:[
{de:'das Zimmer',en:'the room',hu:'szoba'},
{de:'die Ecke',en:'the corner',hu:'sarok'},
{de:'der Boden',en:'the floor',hu:'padló'},
{de:'der Keller',en:'the cellar',hu:'pince'},
{de:'der Hof',en:'the courtyard',hu:'udvar'},
{de:'die Straße',en:'the street',hu:'utca',forms:['Straßen']},
{de:'der Platz',en:'the square; the space',hu:'tér; hely'},
{de:'der Baum',en:'the tree',hu:'fa'}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'aussehen',en:'to look (nice, tired …)',hu:'kinézni valahogy',sep:'aus',forms:['sieht wunderbar aus']},
{de:'passen in',en:'to fit into',hu:'beleférni valamibe',c:'Akk',forms:['passt']},
{de:'aufhängen',en:'to hang up',hu:'felakasztani',sep:'auf',forms:['hängt']},
{de:'zurückgeben',en:'to give back',hu:'visszaadni',sep:'zurück'},
{de:'kaufen',en:'to buy',hu:'venni',forms:['kauft']},
{de:'holen',en:'to fetch',hu:'elhozni',forms:['holt']},
{de:'malen',en:'to paint, to draw',hu:'festeni, rajzolni',forms:['malt']},
{de:'weinen',en:'to cry',hu:'sírni',forms:['weint']}]},
{name:{en:'Where and how much',hu:'Hol és mennyi'},words:[
{de:'es gibt',en:'there is, there are',hu:'van, vannak',forms:['gibt es']},
{de:'in',en:'in',hu:'-ban, -ben',forms:['im']},
{de:'auf',en:'on',hu:'-on, -en, -ön (rajta)'},
{de:'an',en:'at, on (a wall)',hu:'-nál, -nél; -on (falon)',forms:['am']},
{de:'neben',en:'next to',hu:'mellett'},
{de:'unter',en:'under',hu:'alatt'},
{de:'zwischen',en:'between',hu:'között'},
{de:'wie viel',en:'how much',hu:'mennyi'}]},
{name:{en:'More useful words',hu:'További hasznos szavak'},words:[
{de:'wunderbar',en:'wonderful',hu:'csodálatos'},
{de:'schmal',en:'narrow',hu:'keskeny'},
{de:'flach',en:'flat',hu:'lapos'},
{de:'arm',en:'poor',hu:'szegény',forms:['arme']},
{de:'das Holz',en:'the wood',hu:'fa (anyag)'},
{de:'die Kiste',en:'the box',hu:'láda',forms:['Kisten']},
{de:'die Verkäuferin',en:'the shop assistant (woman)',hu:'eladónő'},
{de:'der Zentimeter',en:'the centimetre',hu:'centiméter'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'The plural: ein Tisch, zwei Tische',hu:'Többes szám: ein Tisch, zwei Tische'},
targets:['zwei Stühle und drei Lampen','Es gibt Bücher und Bilder, Uhren und Vasen','zwischen zwei Türen','auf zwei Kisten','Es gibt elf Namen und elf Jahre'],
text:{en:'In the plural there is only one word for “the”: die. The noun itself changes, and there are five patterns. Nouns in -e nearly always add -n (die Lampe, die Lampen), and foreign words like Foto or Sofa add -s. The rest you learn with the noun: der Stuhl, die Stühle. After a number German always uses the plural.',hu:'Többes számban csak egyetlen névelő van: die. Maga a főnév is változik, öt minta szerint. Az -e végű szavak szinte mindig -n végződést kapnak (die Lampe, die Lampen), a Foto vagy a Sofa típusú szavak -s-et. A többit a főnévvel együtt kell megtanulni: der Stuhl, die Stühle. Szám után a németben többes szám áll, nem úgy, mint a magyarban: zwei Stühle (két szék).'},
table:[['ending','one','two'],['-e','der Tisch','zwei Tisch*e*'],['¨-e','der Stuhl','zwei St*ü*hl*e*'],['-(e)n','die Tür','zwei Tür*en*'],['¨-er','das Buch','zwei B*ü*ch*er*'],['-s','das Foto','zwei Foto*s*'],['–','der Spiegel','zwei Spiegel']],
examples:[{de:'Ich habe zwei Betten und vier Decken.',en:'I have two beds and four blankets.',hu:'Van két ágyam és négy takaróm.'},{de:'Die Bilder sind sehr alt.',en:'The pictures are very old.',hu:'Nagyon régiek a képek.'},{de:'Wir brauchen sechs Stühle.',en:'We need six chairs.',hu:'Hat székre van szükségünk.'}],
drill:[{en:'The room has three windows.',hu:'A szobának három ablaka van.',de:'Das Zimmer hat drei ___. (das Fenster)',a:'Fenster'},
{en:'Anna buys five books.',hu:'Anna öt könyvet vesz.',de:'Anna kauft fünf ___. (das Buch)',a:'Bücher'},
{en:'There are two trees in the courtyard.',hu:'Két fa áll az udvarban.',de:'Im Hof stehen zwei ___. (der Baum)',a:'Bäume'},
{en:'The lamps are broken.',hu:'Elromlottak a lámpák.',de:'Die ___ (die Lampe) sind kaputt.',a:'Lampen'},
{en:'Do you have photos of your house?',hu:'Vannak fotóid a házadról?',de:'Hast du ___ (das Foto) von deinem Haus?',a:'Fotos'}]},
{title:{en:'es gibt: there is, there are',hu:'es gibt: van, vannak'},
targets:['Es gibt keinen Tisch, keine Stühle','Am Samstag gibt es einen Flohmarkt','Es gibt ein Bett','Es gibt sogar einen Hund','Dort gibt es keine Türen'],
text:{en:'es gibt means “there is” and also “there are”; it never changes. After it comes the Akkusativ, so der words need einen or keinen: Es gibt einen Tisch. If another word opens the sentence, the verb stays in second place: Hier gibt es keinen Aufzug. In a question it goes first: Gibt es hier ein Café?',hu:'Az es gibt azt jelenti: van, vannak; sosem változik. Tárgyeset áll utána, ezért a der szavak mellé einen vagy keinen kell: Es gibt einen Tisch. Ha más szó kezdi a mondatot, az ige akkor is a második helyen marad: Hier gibt es keinen Aufzug. Kérdésben elöl áll: Gibt es hier ein Café?'},
table:[['','singular','plural'],['der','es gibt *einen* Tisch','es gibt zwei Tische'],['die','es gibt *eine* Lampe','es gibt *keine* Lampen'],['das','es gibt *ein* Bett','es gibt viele Betten']],
examples:[{de:'Gibt es hier ein Café?',en:'Is there a café here?',hu:'Van itt egy kávézó?'},{de:'Heute gibt es Suppe.',en:'There’s soup today.',hu:'Ma leves van.'},{de:'In der Küche gibt es keinen Herd.',en:'There’s no stove in the kitchen.',hu:'A konyhában nincs tűzhely.'}],
drill:[{en:'There’s no lift here.',hu:'Itt nincs lift.',de:'Hier gibt es ___ Aufzug. (keinen, keine, kein?)',a:'keinen'},
{en:'There’s a wardrobe in my room.',hu:'A szobámban van egy szekrény.',de:'In meinem Zimmer gibt es ___ Schrank. (einen, eine, ein?)',a:'einen'},
{en:'Is there a kitchen here?',hu:'Van itt konyha?',de:'___ es hier eine Küche?',a:'Gibt'},
{en:'There are a lot of old boxes in the cellar.',hu:'Sok régi láda van a pincében.',de:'Im Keller gibt es viele alte ___. (die Kiste)',a:'Kisten'},
{en:'There’s no bread at the market.',hu:'A piacon nincs kenyér.',de:'Auf dem Markt gibt es ___ Brot. (keinen, keine, kein?)',a:'kein'}]},
{title:{en:'Where? in, an, auf, neben, unter',hu:'Hol? in, an, auf, neben, unter'},
targets:['auf dem Platz neben der Kirche','Er steht in der Ecke, unter einem Baum','Emil sitzt unter dem Tisch','Die Stühle sind auf dem Tisch','Auf der Tür steht das Basilikum','Er steht im Hof unter dem Baum'],
text:{en:'To say where something is, use in, an, auf, neben, unter, zwischen with the Dativ. der and das become dem, die becomes der, ein becomes einem, eine becomes einer. in dem is said im, and an dem is said am. auf is for “on top”; an is for walls and windows: das Bild an der Wand.',hu:'Ha azt mondod, hol van valami, az in, an, auf, neben, unter, zwischen után Dativ áll. A der és a das helyett dem, a die helyett der, az ein helyett einem, az eine helyett einer. Az in dem rövidítve im, az an dem pedig am. Az auf azt jelenti, a tetején; az an falnál és ablaknál kell: das Bild an der Wand.'},
table:[['','the','a'],['der','unter *dem* Tisch','unter *einem* Tisch'],['die','neben *der* Tür','neben *einer* Tür'],['das','auf *dem* Bett','auf *einem* Bett'],['short','*im* Hof, *am* Fenster','']],
examples:[{de:'Die Lampe steht auf dem Schrank.',en:'The lamp is on the wardrobe.',hu:'A lámpa a szekrényen áll.'},{de:'Mein Koffer ist unter dem Bett.',en:'My suitcase is under the bed.',hu:'A bőröndöm az ágy alatt van.'},{de:'Das Café ist neben der Post.',en:'The café is next to the post office.',hu:'A kávézó a posta mellett van.'}],
drill:[{en:'The parrot is sitting on the chair.',hu:'A papagáj a széken ül.',de:'Der Papagei sitzt auf ___ Stuhl. (dem oder der?)',a:'dem'},
{en:'The picture is hanging on the wall.',hu:'A kép a falon lóg.',de:'Das Bild hängt an ___ Wand. (dem oder der?)',a:'der'},
{en:'The children are playing in the courtyard.',hu:'A gyerekek az udvarban játszanak.',de:'Die Kinder spielen ___ Hof. (in dem)',a:'im'},
{en:'The bed is next to a window.',hu:'Az ágy egy ablak mellett áll.',de:'Das Bett steht neben ___ Fenster. (einem oder einer?)',a:'einem'},
{en:'The milk is in the kitchen.',hu:'A tej a konyhában van.',de:'Die Milch ist in ___ Küche. (dem oder der?)',a:'der'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the flea market',hu:'A bolhapiacon'},lines:[
{who:'Tom',de:'Entschuldigung, wie viel kostet die Uhr?',en:'Excuse me, how much is the clock?',hu:'Elnézést, mennyibe kerül az óra?'},
{who:'Verkäuferin',de:'Zehn Euro. Sie ist sehr alt.',en:'Ten euros. It’s very old.',hu:'Tíz euró. Nagyon régi.'},
{who:'Tom',de:'Ist sie kaputt? Es ist immer zwölf Uhr!',en:'Is it broken? It’s always twelve o’clock!',hu:'Elromlott? Mindig tizenkét óra van rajta!'},
{who:'Verkäuferin',de:'Zweimal am Tag ist das richtig.',en:'Twice a day that’s right.',hu:'Naponta kétszer ez pontos.'},
{who:'Tom',de:'Und wie viel kosten die zwei Stühle?',en:'And how much are the two chairs?',hu:'És a két szék mennyibe kerül?'},
{who:'Verkäuferin',de:'Sie kosten nichts. Sie haben nur drei Beine.',en:'They cost nothing. They only have three legs.',hu:'Ingyen vannak. Csak három lábuk van.'},
{who:'Tom',de:'Jeder Stuhl?',en:'Each chair?',hu:'Minden széknek?'},
{who:'Verkäuferin',de:'Nein, zusammen.',en:'No, together.',hu:'Nem, együtt.'}]},
{title:{en:'Where is my phone?',hu:'Hol a telefonom?'},lines:[
{who:'Eva',de:'Mein Handy ist weg! Ist es auf dem Tisch?',en:'My phone’s gone! Is it on the table?',hu:'Eltűnt a telefonom! Az asztalon van?'},
{who:'Paul',de:'Nein. Auf dem Tisch gibt es nur eine Vase.',en:'No. There’s only a vase on the table.',hu:'Nem. Az asztalon csak egy váza van.'},
{who:'Eva',de:'Unter dem Bett?',en:'Under the bed?',hu:'Az ágy alatt?'},
{who:'Paul',de:'Da sind zwei Socken und ein Brötchen.',en:'There are two socks and a roll there.',hu:'Ott két zokni és egy zsemle van.'},
{who:'Eva',de:'Vielleicht ist es im Schrank.',en:'Maybe it’s in the wardrobe.',hu:'Talán a szekrényben van.'},
{who:'Paul',de:'Eva, mit wem telefonierst du gerade?',en:'Eva, who are you on the phone with right now?',hu:'Eva, éppen kivel telefonálsz?'},
{who:'Eva',de:'Mit dir! Du bist doch in der Küche. – Oh.',en:'With you! You’re in the kitchen, after all. – Oh.',hu:'Veled! Hiszen te a konyhában vagy. – Ó.'}]}
],
sort:[
{title:{en:'One or more than one?',hu:'Egy vagy több?'},buckets:[{en:'one',hu:'egy'},{en:'more than one',hu:'több'}],items:[['Tisch',0],['Stühle',1],['Lampen',1],['Tür',0],['Bilder',1],['Schrank',0],['Uhren',1],['Buch',0],['Fotos',1],['Kiste',0]]},
{title:{en:'dem or der?',hu:'dem vagy der?'},buckets:['auf / unter / neben dem','auf / unter / neben der'],items:[['Tisch',0],['Tür',1],['Bett',0],['Lampe',1],['Schrank',0],['Kirche',1],['Fenster',0],['Kiste',1],['Baum',0],['Treppe',1]]}
],
spot:[
{de:'Das Bild hängt an die Wand.',bad:'die',fix:'Das Bild hängt an der Wand.',en:'The picture is hanging on the wall.',hu:'A kép a falon lóg.',why:{en:'where? die becomes der',hu:'hol? a die-ből der lesz'}},
{de:'Ich habe drei Stuhl in der Küche.',bad:'Stuhl',fix:'Ich habe drei Stühle in der Küche.',en:'I have three chairs in the kitchen.',hu:'Három székem van a konyhában.',why:{en:'after a number: plural',hu:'szám után többes szám kell'}},
{de:'Es gibt ein Tisch im Zimmer.',bad:'ein',fix:'Es gibt einen Tisch im Zimmer.',en:'There’s a table in the room.',hu:'Van egy asztal a szobában.',why:{en:'es gibt takes the Akkusativ',hu:'az es gibt után tárgyeset áll'}},
{de:'Der Hund schläft unter das Bett.',bad:'das',fix:'Der Hund schläft unter dem Bett.',en:'The dog is sleeping under the bed.',hu:'A kutya az ágy alatt alszik.',why:{en:'where? das becomes dem',hu:'hol? a das-ból dem lesz'}},
{de:'Hier geben es keine Lampen.',bad:'geben',fix:'Hier gibt es keine Lampen.',en:'There are no lamps here.',hu:'Itt nincsenek lámpák.',why:{en:'always gibt, for one or many',hu:'mindig gibt, egy és több dolognál is'}},
{de:'Die Fenstern sind sehr alt.',bad:'Fenstern',fix:'Die Fenster sind sehr alt.',en:'The windows are very old.',hu:'Nagyon régiek az ablakok.',why:{en:'Fenster stays the same in the plural',hu:'a Fenster többes számban nem változik'}},
{de:'Der Tisch passt nicht im Auto.',bad:'im',fix:'Der Tisch passt nicht ins Auto.',en:'The table doesn’t fit into the car.',hu:'Az asztal nem fér be az autóba.',why:{en:'into: Akkusativ, ins',hu:'befelé: tárgyeset, ins'}},
{de:'Der Schrank sieht sehr schön auf.',bad:'auf',fix:'Der Schrank sieht sehr schön aus.',en:'The wardrobe looks very nice.',hu:'Nagyon szépen néz ki a szekrény.',why:{en:'to look nice: aussehen',hu:'kinézni valahogy: aussehen'}}
],
truefalse:[
{de:'Lili kauft drei Stühle und zwei Lampen.',ok:false,en:'Lili buys three chairs and two lamps.',hu:'Lili három széket és két lámpát vesz.',why:{en:'Two chairs and three lamps.',hu:'Két széket és három lámpát.'}},
{de:'Der große Tisch kostet nur fünf Euro.',ok:true,en:'The big table costs only five euros.',hu:'A nagy asztal csak öt euróba kerül.'},
{de:'Der Tisch ist achtzig Zentimeter breit.',ok:false,en:'The table is eighty centimetres wide.',hu:'Az asztal nyolcvan centi széles.',why:{en:'It is ninety; the door is eighty.',hu:'Kilencven centi; az ajtó nyolcvan.'}},
{de:'Unter dem Tisch gibt es elf Namen.',ok:true,en:'There are eleven names under the table.',hu:'Tizenegy név van az asztal alján.'},
{de:'Emil liest die Namen.',ok:false,en:'Emil reads the names.',hu:'Emil felolvassa a neveket.',why:{en:'Emil can’t read yet; Jonas reads them.',hu:'Emil még nem tud olvasni, Jonas olvassa fel őket.'}},
{de:'Der erste Name ist Frau Brandt.',ok:true,en:'The first name is Mrs Brandt.',hu:'Az első név Brandt asszonyé.'},
{de:'Lilis neuer Tisch ist ein altes Fenster.',ok:false,en:'Lili’s new table is an old window.',hu:'Lili új asztala egy régi ablak.',why:{en:'It is an old door.',hu:'Egy régi ajtó.'}},
{de:'Der große Tisch steht jetzt im Hof.',ok:true,en:'The big table is now in the courtyard.',hu:'A nagy asztal most az udvaron áll.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to hang up a picture on the wall',hu:'felakasztani egy képet a falra',de:'ein Bild an der Wand ___',a:'aufhängen'},
{en:'to give the book back at school',hu:'visszaadni a könyvet az iskolában',de:'das Buch in der Schule ___',a:'zurückgeben',ok:['lesen','holen','kaufen']},
{en:'not to fit into the suitcase',hu:'nem beleférni a bőröndbe',de:'nicht in den Koffer ___',a:'passen'},
{en:'to look very tired today',hu:'ma nagyon fáradtnak látszani',de:'heute sehr müde ___',a:'aussehen'},
{en:'to buy apples at the market',hu:'almát venni a piacon',de:'auf dem Markt Äpfel ___',a:'kaufen',ok:['holen']},
{en:'to fetch a blanket from the wardrobe',hu:'elővenni egy takarót a szekrényből',de:'eine Decke aus dem Schrank ___',a:'holen'},
{en:'to draw a house with a red roof',hu:'rajzolni egy piros tetős házat',de:'ein Haus mit einem roten Dach ___',a:'malen',ok:['kaufen']},
{en:'to cry quietly in the corner',hu:'halkan sírni a sarokban',de:'leise in der Ecke ___',a:'weinen',ok:['lesen']},
{en:'to sit on a chair',hu:'egy széken ülni',de:'auf einem Stuhl ___',a:'sitzen'},
{en:'to read a book under the tree',hu:'könyvet olvasni a fa alatt',de:'unter dem Baum ein Buch ___',a:'lesen'}
],
gaps:[
{en:'We always eat at the table in the kitchen.',hu:'Mindig a konyhaasztalnál eszünk.',de:'Wir essen immer am ___ in der Küche.',a:'Tisch'},
{en:'Sit down! There’s a chair free here.',hu:'Ülj le! Itt van még egy szabad szék.',de:'Setz dich! Hier ist noch ein ___ frei.',a:'Stuhl',ok:['Platz']},
{en:'I’m cold. Do you have a blanket for me?',hu:'Fázom. Van egy takaród számomra?',de:'Mir ist kalt. Hast du eine ___ für mich?',a:'Decke'},
{en:'It’s eight already? My clock is broken!',hu:'Már nyolc van? Elromlott az órám!',de:'Es ist schon acht? Meine ___ ist kaputt!',a:'Uhr'},
{en:'My room is small, but it has a big window.',hu:'A szobám kicsi, de nagy ablaka van.',de:'Mein ___ ist klein, aber es hat ein großes Fenster.',a:'Zimmer'},
{en:'Our car is on the street in front of the house.',hu:'Az autónk az utcán áll, a ház előtt.',de:'Unser Auto steht auf der ___ vor dem Haus.',a:'Straße'},
{en:'It’s dark and cold in the cellar.',hu:'A pincében sötét van és hideg.',de:'Im ___ ist es dunkel und kalt.',a:'Keller'},
{en:'The flowers are in a vase on the table.',hu:'A virágok egy vázában állnak az asztalon.',de:'Die Blumen stehen in einer ___ auf dem Tisch.',a:'Vase'},
{en:'The books are in a big wooden box.',hu:'A könyvek egy nagy faládában vannak.',de:'Die Bücher sind in einer großen ___ aus Holz.',a:'Kiste'},
{en:'The café is next to the church. You see it at once.',hu:'A kávézó a templom mellett van. Rögtön látni.',de:'Das Café ist ___ der Kirche. Man sieht es sofort.',a:'neben'},
{en:'I look in the mirror: my nose is red!',hu:'Belenézek a tükörbe: piros az orrom!',de:'Ich sehe in den ___: Meine Nase ist rot!',a:'Spiegel'},
{en:'The cake looks wonderful! I’ll have two pieces.',hu:'Csodásan néz ki a sütemény! Két szeletet kérek.',de:'Der Kuchen sieht ___ aus! Ich nehme zwei Stück.',a:'wunderbar',ok:['lecker','gut']}
],

/* ---------- Build ---------- */
build:[
{en:'There’s no wardrobe in my room.',hu:'A szobámban nincs szekrény.',de:'In meinem Zimmer gibt es keinen Schrank.',ok:['Es gibt in meinem Zimmer keinen Schrank.','Es gibt keinen Schrank in meinem Zimmer.']},
{en:'The lamp is on the table.',hu:'A lámpa az asztalon áll.',de:'Die Lampe steht auf dem Tisch.',ok:['Auf dem Tisch steht die Lampe.']},
{en:'The suitcase doesn’t fit under the bed.',hu:'A bőrönd nem fér be az ágy alá.',de:'Der Koffer passt nicht unter das Bett.'},
{en:'How much are the two pictures?',hu:'Mennyibe kerül a két kép?',de:'Wie viel kosten die zwei Bilder?'},
{en:'The café is between the church and the market.',hu:'A kávézó a templom és a piac között van.',de:'Das Café ist zwischen der Kirche und dem Markt.'},
{en:'There are old clocks at the flea market.',hu:'A bolhapiacon régi órák vannak.',de:'Auf dem Flohmarkt gibt es alte Uhren.',ok:['Es gibt alte Uhren auf dem Flohmarkt.','Es gibt auf dem Flohmarkt alte Uhren.']},
{en:'The dog sleeps next to the fridge.',hu:'A kutya a hűtő mellett alszik.',de:'Der Hund schläft neben dem Kühlschrank.',ok:['Neben dem Kühlschrank schläft der Hund.']},
{en:'Anna buys a chair and two blankets.',hu:'Anna vesz egy széket és két takarót.',de:'Anna kauft einen Stuhl und zwei Decken.',ok:['Anna kauft zwei Decken und einen Stuhl.']},
{en:'Your room looks very nice today.',hu:'Ma nagyon szépen néz ki a szobád.',de:'Dein Zimmer sieht heute sehr schön aus.',ok:['Heute sieht dein Zimmer sehr schön aus.']},
{en:'There’s a big tree in the courtyard.',hu:'Egy nagy fa áll az udvarban.',de:'Im Hof steht ein großer Baum.',ok:['Ein großer Baum steht im Hof.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich habe einen Tisch, ___ ich habe keine Stühle.',options:['aber','oder','wo','auch'],a:0,en:'I have a table, but I have no chairs.',hu:'Van asztalom, de nincsenek székeim.',why:{en:'yes, then no: aber',hu:'egy igen, aztán egy nem: aber'}},
{de:'Anna kauft eine Lampe. Tom kauft ___ eine Lampe.',options:['oder','aber','auch','und'],a:2,en:'Anna buys a lamp. Tom buys a lamp, too.',hu:'Anna vesz egy lámpát. Tom is vesz egy lámpát.',why:{en:'the same thing again: auch',hu:'még egyszer ugyanaz: auch'}},
{de:'Der Schrank ist alt, ___ er ist auch sehr groß.',options:['wo','und','oder','wie'],a:1,en:'The wardrobe is old, and it’s also very big.',hu:'A szekrény régi, és nagyon nagy is.',why:{en:'one more fact: und',hu:'még egy adat: und'}},
{de:'Steht das Bett am Fenster ___ an der Wand?',options:['aber','auch','und','oder'],a:3,en:'Is the bed by the window or against the wall?',hu:'Az ágy az ablaknál áll, vagy a falnál?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Das Zimmer ist klein, ___ es ist sehr hell.',options:['aber','oder','auch','wo'],a:0,en:'The room is small, but it’s very bright.',hu:'A szoba kicsi, de nagyon világos.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'___ steht der Tisch? – Im Hof.',options:['Wie','Wer','Wo','Woher'],a:2,en:'Where is the table? – In the courtyard.',hu:'Hol áll az asztal? – Az udvaron.',why:{en:'the answer is a place: wo',hu:'a válasz egy hely: wo'}},
{de:'Ich nehme die Vase ___ den Spiegel. Das macht zwölf Euro.',options:['oder','und','aber','auch'],a:1,en:'I’ll take the vase and the mirror. That’s twelve euros.',hu:'Kérem a vázát és a tükröt. Tizenkét euró lesz.',why:{en:'both things: und',hu:'mindkettő: und'}},
{de:'Es gibt eine Küche, und es gibt ___ ein Bad.',options:['oder','aber','wo','auch'],a:3,en:'There’s a kitchen, and there’s also a bathroom.',hu:'Van konyha, és van fürdőszoba is.',why:{en:'“also”: auch',hu:'„is”: auch'}}
],
connect:[
{x:'Der Tisch ist alt.',y:'Der Tisch sieht wunderbar aus.',use:'aber',de:'Der Tisch ist alt, aber er sieht wunderbar aus.',ok:['Der Tisch ist alt, aber der Tisch sieht wunderbar aus.','Der Tisch ist alt, aber sieht wunderbar aus.'],en:'The table is old, but it looks wonderful.',hu:'Az asztal régi, de csodásan néz ki.'},
{x:'Im Zimmer gibt es ein Bett.',y:'Im Zimmer gibt es einen Schrank.',use:'und',de:'Im Zimmer gibt es ein Bett und einen Schrank.',ok:['Im Zimmer gibt es einen Schrank und ein Bett.','Im Zimmer gibt es ein Bett, und es gibt einen Schrank.'],en:'There’s a bed and a wardrobe in the room.',hu:'A szobában van egy ágy és egy szekrény.'},
{x:'Lili kauft eine Lampe.',y:'Jonas kauft eine Lampe.',use:'auch',de:'Lili kauft eine Lampe, und Jonas kauft auch eine Lampe.',ok:['Lili kauft eine Lampe. Jonas kauft auch eine Lampe.','Lili kauft eine Lampe, und Jonas auch.','Lili kauft eine Lampe und Jonas auch.','Lili kauft eine Lampe, Jonas kauft auch eine Lampe.','Lili kauft eine Lampe. Auch Jonas kauft eine Lampe.'],tip:{en:'auch comes after the verb.',hu:'Az auch az ige után áll.'},en:'Lili buys a lamp, and Jonas buys a lamp, too.',hu:'Lili vesz egy lámpát, és Jonas is vesz egy lámpát.'},
{x:'Das Sofa ist schön.',y:'Das Sofa passt nicht in das Auto.',use:'aber',de:'Das Sofa ist schön, aber es passt nicht in das Auto.',ok:['Das Sofa ist schön, aber es passt nicht ins Auto.','Das Sofa ist schön, aber passt nicht [in das/ins] Auto.'],en:'The sofa is nice, but it doesn’t fit into the car.',hu:'Szép a kanapé, de nem fér be az autóba.'},
{x:'Ist der Spiegel im Bad?',y:'Ist der Spiegel im Zimmer?',use:'oder',de:'Ist der Spiegel im Bad oder im Zimmer?',ok:['Ist der Spiegel im Zimmer oder im Bad?'],en:'Is the mirror in the bathroom or in the room?',hu:'A tükör a fürdőszobában van, vagy a szobában?'},
{x:'Die Stühle sind neu.',y:'Der Tisch ist neu.',use:'auch',de:'Die Stühle sind neu, und der Tisch ist auch neu.',ok:['Die Stühle sind neu. Der Tisch ist auch neu.','Die Stühle sind neu, und der Tisch auch.','Die Stühle sind neu, und auch der Tisch ist neu.','Die Stühle sind neu, der Tisch ist auch neu.'],en:'The chairs are new, and the table is new, too.',hu:'A székek újak, és az asztal is új.'},
{x:'Es gibt einen Hof.',y:'Es gibt keinen Baum.',use:'aber',de:'Es gibt einen Hof, aber es gibt keinen Baum.',ok:['Es gibt einen Hof, aber keinen Baum.'],en:'There’s a courtyard, but there’s no tree.',hu:'Van udvar, de nincs fa.'},
{x:'Emil malt ein Bild.',y:'Seine Mutter hängt es auf.',use:'und',de:'Emil malt ein Bild, und seine Mutter hängt es auf.',ok:['Emil malt ein Bild und seine Mutter hängt es auf.'],en:'Emil paints a picture, and his mother hangs it up.',hu:'Emil fest egy képet, és az anyja felakasztja.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'There’s no café here.',hu:'Itt nincs kávézó.',de:'Es gibt hier kein Café.',ok:['Hier gibt es kein Café.']},
{en:'How much is the chair?',hu:'Mennyibe kerül a szék?',de:'Wie viel kostet der Stuhl?',ok:['Was kostet der Stuhl?']},
{en:'The shoes are under the bed.',hu:'A cipők az ágy alatt vannak.',de:'Die Schuhe sind unter dem Bett.',ok:['Die Schuhe [stehen/liegen] unter dem Bett.']},
{en:'We have two books.',hu:'Van két könyvünk.',de:'Wir haben zwei Bücher.'},
{en:'The house looks nice.',hu:'Szépen néz ki a ház.',de:'Das Haus sieht schön aus.'},
{en:'It doesn’t fit into the suitcase. (the coat: der)',hu:'Nem fér be a bőröndbe. (a kabát: der)',de:'Er passt nicht in den Koffer.'},
{en:'I’m giving the book back.',hu:'Visszaadom a könyvet.',de:'Ich gebe das Buch zurück.'},
{en:'My room is small but nice.',hu:'A szobám kicsi, de szép.',de:'Mein Zimmer ist klein, aber schön.'},
{en:'The car is in the courtyard.',hu:'Az autó az udvaron áll.',de:'Das Auto steht im Hof.',ok:['Das Auto ist im Hof.']},
{en:'Is there any cake left?',hu:'Van még sütemény?',de:'Gibt es noch Kuchen?',ok:['Ist noch Kuchen da?']},
{en:'The pictures are hanging on the wall.',hu:'A képek a falon lógnak.',de:'Die Bilder hängen an der Wand.',ok:['Die Bilder [hängen/sind] an der Wand.']},
{en:'I live next to a church.',hu:'Egy templom mellett lakom.',de:'Ich wohne neben einer Kirche.'}
],
fromStory:[
{en:'How much is the table?',hu:'Mennyibe kerül az asztal?',de:'Wie viel kostet der Tisch?'},
{en:'Why is it so cheap?',hu:'Miért ilyen olcsó?',de:'Warum ist er so billig?'},
{en:'The table doesn’t fit into the flat',hu:'Az asztal nem fér be a lakásba',de:'Der Tisch passt nicht in die Wohnung'},
{en:'Emil is sitting under the table.',hu:'Emil az asztal alatt ül.',de:'Emil sitzt unter dem Tisch.'},
{en:'The door fits through the door!',hu:'Az ajtó átfér az ajtón!',de:'Die Tür passt durch die Tür!'},
{en:'There are no doors there.',hu:'Ott nincsenek ajtók.',de:'Dort gibt es keine Türen.'}
],

/* ---------- Talk ---------- */
talk:{de:'Wie sieht dein Zimmer oder deine Wohnung aus? Was gibt es dort, und wo steht alles?',en:'What does your room or your flat look like? What is there, and where is everything?',hu:'Milyen a szobád vagy a lakásod? Mi van benne, és hol áll minden?',
steps:[
{name:{en:'How big, how many rooms?',hu:'Mekkora, hány szoba?'},say:['Meine Wohnung ist …','Es gibt … Zimmer.']},
{name:{en:'What is where?',hu:'Mi hol van?'},say:['Neben dem / der … steht …','An der Wand hängt …']},
{name:{en:'What is missing?',hu:'Mi hiányzik?'},say:['Es gibt keinen / keine / kein …']},
{name:{en:'Your favourite place',hu:'A kedvenc helyed'},say:['Mein Platz ist auf / an / in …','… sieht … aus.']}],
words:['es gibt','in','an','auf','neben','unter','zwischen','und','aber','auch','aussehen'],
model:'Meine Wohnung ist klein, aber sehr schön. Es gibt zwei Zimmer, eine Küche und ein Bad. In meinem Zimmer steht das Bett am Fenster. Neben dem Bett steht eine Kiste aus Holz, und auf der Kiste liegen viele Bücher. An der Wand hängen drei Bilder und eine alte Uhr. Es gibt auch einen Tisch, aber es gibt nur einen Stuhl. Mein Platz ist auf dem Boden, unter der Lampe. Dort lese ich. Der Stuhl ist für die Katze.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'At a flea market on Saturday.',hu:'Egy szombati bolhapiacon.'},lines:[
{who:'Ansage',de:'Guten Morgen, liebe Gäste! Auf unserem Flohmarkt gibt es heute zweihundert Tische. Bücher und Bilder finden Sie auf dem Platz neben der Kirche. Stühle, Schränke und Lampen gibt es im Hof. Kaffee und Kuchen gibt es unter dem großen Baum. Und noch eine Bitte: Der Hund neben der Kasse ist nicht zu verkaufen. Er arbeitet hier.',en:'Good morning, dear guests! There are two hundred tables at our flea market today. You’ll find books and pictures on the square next to the church. There are chairs, wardrobes and lamps in the courtyard. There’s coffee and cake under the big tree. And one more thing, please: the dog next to the till is not for sale. He works here. (polite)',hu:'Jó reggelt, kedves vendégek! A bolhapiacunkon ma kétszáz asztal van. Könyveket és képeket a templom melletti téren találnak. Székek, szekrények és lámpák az udvarban vannak. Kávé és sütemény a nagy fa alatt. És még egy kérés: a pénztár melletti kutya nem eladó. Ő itt dolgozik.'}],
questions:[
{q:'Wo gibt es Bücher?',en:'Where are there books?',hu:'Hol vannak könyvek?',options:['Im Hof','Auf dem Platz','Unter dem Baum'],a:1},
{q:'Was gibt es im Hof?',en:'What is there in the courtyard?',hu:'Mi van az udvarban?',options:['Lampen und Stühle','Kaffee und Kuchen','Bilder'],a:0},
{q:'Wo gibt es Kaffee?',en:'Where is there coffee?',hu:'Hol van kávé?',options:['In der Kirche','Unter dem Baum','Neben der Kasse'],a:1},
{q:'Was macht der Hund?',en:'What does the dog do?',hu:'Mit csinál a kutya?',options:['Er schläft.','Er kostet fünf Euro.','Er arbeitet.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Paul calls his friend Marco.',hu:'Paul felhívja a barátját, Marcót.'},lines:[
{who:'Paul',de:'Hallo Marco, hier ist Paul. Ich habe ein Problem. Mein neuer Schrank ist wunderbar, aber er ist zu groß. Er passt nicht in mein Zimmer. Er steht jetzt in der Küche, zwischen dem Herd und der Tür.',en:'Hello Marco, this is Paul. I have a problem. My new wardrobe is wonderful, but it’s too big. It doesn’t fit into my room. It’s in the kitchen now, between the stove and the door.',hu:'Szia, Marco, itt Paul. Van egy problémám. Az új szekrényem csodálatos, de túl nagy. Nem fér be a szobámba. Most a konyhában áll, a tűzhely és az ajtó között.'},
{who:'Paul',de:'Ich bin auch in der Küche, und die Tür geht nicht auf. Hast du Zeit? Im Kühlschrank gibt es noch Brot für zwei Tage. Bitte komm schnell!',en:'I’m in the kitchen, too, and the door won’t open. Do you have time? There’s still bread for two days in the fridge. Please come quickly!',hu:'Én is a konyhában vagyok, és nem nyílik az ajtó. Ráérsz? A hűtőben még két napra van kenyér. Kérlek, gyere gyorsan!'}],
questions:[
{q:'Wo steht der Schrank?',en:'Where is the wardrobe?',hu:'Hol áll a szekrény?',options:['In der Küche','Im Zimmer','Auf der Straße'],a:0},
{q:'Warum ist Paul noch in der Küche?',en:'Why is Paul still in the kitchen?',hu:'Miért van Paul még mindig a konyhában?',options:['Er kocht.','Er hat Hunger.','Die Tür geht nicht auf.'],a:2},
{q:'Was gibt es im Kühlschrank?',en:'What is there in the fridge?',hu:'Mi van a hűtőben?',options:['Nichts','Brot','Milch'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Mia looks at a room.',hu:'Mia megnéz egy szobát.'},lines:[
{who:'Herr Roth',de:'Das ist das Zimmer. Es ist zwölf Quadratmeter groß.',en:'This is the room. It’s twelve square metres.',hu:'Ez a szoba. Tizenkét négyzetméter.'},
{who:'Mia',de:'Schön! Gibt es auch einen Schrank?',en:'Nice! Is there a wardrobe, too?',hu:'Szép! Szekrény is van?'},
{who:'Herr Roth',de:'Nein, aber es gibt zwei Betten.',en:'No, but there are two beds.',hu:'Nincs, de két ágy van.'},
{who:'Mia',de:'Zwei Betten? Ich bin allein!',en:'Two beds? I’m on my own!',hu:'Két ágy? Egyedül vagyok!'},
{who:'Herr Roth',de:'Eins ist für die Katze. Sie wohnt schon sehr lange hier.',en:'One is for the cat. She’s been living here for a very long time.',hu:'Az egyik a macskáé. Ő már nagyon régóta itt lakik.'},
{who:'Mia',de:'Und wie viel kostet das Zimmer?',en:'And how much is the room?',hu:'És mennyibe kerül a szoba?'},
{who:'Herr Roth',de:'Dreihundert Euro. Die Katze bezahlt nichts.',en:'Three hundred euros. The cat pays nothing.',hu:'Háromszáz euró. A macska nem fizet semmit.'}],
questions:[
{q:'Was gibt es im Zimmer nicht?',en:'What isn’t there in the room?',hu:'Mi nincs a szobában?',options:['Eine Katze','Einen Schrank','Zwei Betten'],a:1},
{q:'Wer wohnt schon im Zimmer?',en:'Who already lives in the room?',hu:'Ki lakik már a szobában?',options:['Eine Katze','Ein Student','Herr Roth'],a:0},
{q:'Wie viel kostet das Zimmer?',en:'How much is the room?',hu:'Mennyibe kerül a szoba?',options:['120 Euro','200 Euro','300 Euro'],a:2}]}
],
dictation:[
{de:'Neben der Tür steht ein alter Schrank.',en:'There’s an old wardrobe next to the door.',hu:'Az ajtó mellett egy régi szekrény áll.'},
{de:'Es gibt vier Stühle und zwei Tische.',en:'There are four chairs and two tables.',hu:'Négy szék és két asztal van.'},
{de:'Die Katze schläft auf dem Boden.',en:'The cat is sleeping on the floor.',hu:'A macska a padlón alszik.'},
{de:'Der Spiegel passt nicht in das Bad.',en:'The mirror doesn’t fit into the bathroom.',hu:'A tükör nem fér be a fürdőszobába.'},
{de:'Unter dem Fenster steht eine Kiste aus Holz.',en:'There’s a wooden box under the window.',hu:'Az ablak alatt egy faláda áll.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Describe your room to a friend.',hu:'Írd le a szobádat egy barátodnak!'},words:['das Zimmer','es gibt','das Bild','neben','der Stuhl','aussehen'],model:'Hallo Ben! Mein Zimmer ist neu. Es gibt ein Bett, einen Tisch und einen Stuhl. Neben dem Bett steht eine Lampe. An der Wand hängt ein Bild von meinem Hund. Das Zimmer sieht sehr schön aus. Komm und sieh es an!'},
{task:{en:'Sell something at the flea market. Write the sign.',hu:'Adj el valamit a bolhapiacon! Írd meg a táblát!'},words:['der Tisch','das Holz','kaufen','wunderbar','wie viel','der Zentimeter'],model:'Kaufen Sie diesen Tisch! Er ist aus Holz, und er sieht wunderbar aus. Er ist neunzig Zentimeter breit. Er hat vier Beine, und alle sind gut. Wie viel kostet er? Nur zehn Euro! Aber messen Sie bitte zuerst Ihre Tür!'},
{task:{en:'Your neighbour has borrowed five things. Write a friendly note.',hu:'A szomszédod öt dolgot kölcsönkért. Írj egy barátságos cédulát!'},words:['zurückgeben','die Vase','die Decke','der Spiegel','passen in','arm'],model:'Lieber Tom, du hast meine Vase, zwei Decken, einen Spiegel und mein Bett. Mein Zimmer ist jetzt leer! Ich schlafe auf dem Boden. Bitte alles zurückgeben! Nur den Schrank brauche ich nicht, er passt nicht in mein Zimmer. Deine arme Nachbarin Eva'}
]
});
