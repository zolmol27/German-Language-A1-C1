/* ==========================================================================
   Chapter 7, level A1: Bitte in Gelb! (Yellow, please!)
   Grammar: mich, dich, ihn (the pronouns in the Akkusativ); gefallen, passen and
   stehen with mir, dir, ihm; gern, lieber, am liebsten. Verbs with extra words:
   anziehen, ausziehen, anprobieren, passen zu. Connectors: denn, aber, oder.
   Listening: the weather report, a voicemail from a lost-looking friend, in a shoe
   shop, a shop announcement; dictation.
   Content only; the page is ch07.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch07',n:7,level:'A1',
title:'Bitte in Gelb!',
titles:{en:'Yellow, please!',hu:'Sárgában, kérem!'},
blurb:{en:'Everybody has to come in yellow. Lili owns one pair of yellow boots, and basil is growing in one of them.',hu:'Mindenkinek sárgában kell jönnie. Lilinek egy pár sárga csizmája van, és az egyikben bazsalikom nő.'},
names:['Lili','Ernst','Jonas','Emil','Lauch','Brandt','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Peter','Gelb','Blau'],

/* ---------- Story ---------- */
pages:
[
["Am Montag liegt eine Einladung in Lilis Briefkasten. „Bitte in Gelb!“, liest sie. „Ich werde fünfzig. Meine Party ist am Samstag um sechs im Café. Ziehen Sie etwas Gelbes an! Peter Ernst“",
"„In Gelb?“, fragt Lili. „Herr Ernst trägt doch immer Schwarz!“",
"„Ich finde Gelb schrecklich“, sagt Jonas. „Ich trage gern Grün, noch lieber Blau und am liebsten meinen alten Pullover.“",
"Es ist Februar. Seit drei Wochen regnet es in Regenfurt, und der Himmel ist grau. Lili öffnet ihren Schrank. Sie hat eine blaue Hose, zwei weiße Hemden, einen roten Rock und eine grüne Jacke. Nur ihre Gummistiefel sind gelb. Aber im linken Stiefel wohnt das Basilikum, denn sein Topf ist kaputt. Der Stiefel gefällt ihm sehr gut.",
"Am Mittwoch geht Lili mit Jonas in ein Geschäft. Die Verkäuferin bringt ihr ein gelbes Kleid, und Lili probiert es an.",
"„Das Kleid steht Ihnen wunderbar!“, sagt die Verkäuferin.",
"Lili sieht in den Spiegel. Eine Banane sieht zurück. „Es passt mir nicht“, sagt sie. „Es ist oben zu eng und unten zu lang.“ Sie zieht es wieder aus.",
"Dann probiert sie einen Pullover an. „Der gefällt mir“, sagt Jonas. „Nimm ihn!“",
"„Mir gefällt er auch“, sagt Lili, „aber er kostet neunzig Euro.“",
"„Und diese Socke?“, fragt die Verkäuferin. „Die kostet nur einen Euro.“",
"„Eine Socke? Und wo ist die andere?“",
"„Wir suchen sie noch“, sagt die Verkäuferin.",
"Am Ende kauft Jonas eine gelbe Hose. Sie passt ihm, aber sie passt zu nichts. Lili kauft nichts. Sie geht im Regen nach Hause und sieht ihre Stiefel an. Einer ist besetzt, aber einer ist noch frei."],
["Am Samstag regnet es immer noch. Um sechs steht das ganze Haus auf der Treppe. Frau Brandt trägt einen runden gelben Hut und sieht aus wie eine Zitrone. Herr Lauch trägt einen langen gelben Mantel. „Das ist kein Mantel“, sagt er. „Das ist mein Vorhang aus dem Bad.“ Emil ist ein kleines Huhn, und der Papagei ist grün.",
"„Wir malen ihn gelb an“, sagt Emil.",
"„Nein, danke“, sagt der Papagei.",
"Und Lili? Sie trägt ein weißes Hemd, eine blaue Hose, einen schwarzen Schuh und einen gelben Gummistiefel. Den anderen Stiefel hat sie im Arm, mit dem Basilikum.",
"Im Café wartet Herr Ernst. Er trägt Schwarz, wie immer. Er sieht die Zitrone an, dann den Vorhang, das Huhn und die Hose. Er sagt kein Wort.",
"„Warum tragen Sie kein Gelb?“, fragt ihn Emil.",
"„Gelb steht mir nicht“, sagt Herr Ernst.",
"„Und warum tragen wir es dann?“",
"Herr Ernst geht zum Fenster. Draußen ist es dunkel und nass. „Ich habe im Februar Geburtstag“, sagt er leise. „Da scheint nie die Sonne. Jedes Jahr sitze ich hier, und es regnet. Ich mag den Regen nicht, ich mag die Sonne. Aber sie besucht mich nie.“ Er sieht seine Gäste an. „Heute habe ich zehn Sonnen.“",
"Es ist ganz still. Lili gibt ihm den Stiefel. „Das ist für Sie“, sagt sie. „Aber nur bis morgen. Ich brauche ihn wieder.“",
"Herr Ernst nimmt ihn und stellt ihn auf den Tisch. „Er gefällt mir“, sagt er. „Und wo ist der andere?“",
"Lili zeigt ihm ihren Fuß. Und dann macht Herr Ernst etwas Neues: Er lacht. Es ist sehr kurz, und es klingt wie eine alte Tür. Frau Brandt vergisst ihren Kuchen.",
"„Trinken Sie lieber Kaffee oder lieber Tee?“, fragt er schnell.",
"Sie tanzen bis zwölf, und am liebsten tanzt der Vorhang. Am Sonntag gibt es keine Wolken mehr, und die Sonne scheint. Herr Ernst steht vor dem Café und sieht den Himmel an. Er trägt Schwarz, natürlich. Aber an einem Fuß trägt er eine gelbe Socke."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Einladung":["invitation","meghívó"],"Lilis":["Lili’s","Lilié, Lili …-ja"],"Briefkasten":["letterbox","postaláda"],"gelb":["yellow","sárga"],"fünfzig":["fifty","ötven"],"Party":["party","buli"],"Café":["café","kávézó"],"ziehen":["(anziehen) put on","(anziehen) felvenni"],"Gelbes":["(etwas Gelbes) something yellow","(etwas Gelbes) valami sárga"],"Peter":["Peter","Peter"],
"ernst":["serious","komoly"],"Lili":["Lili","Lili"],"trägt":["carries; wears","viszi; visel"],"finde":["find, think","találom"],"schrecklich":["awful","szörnyű"],"Jonas":["Jonas","Jonas"],"trage":["wear","hordok"],"gern":["gladly, with pleasure","szívesen"],"lieber":["dear; rather","kedves; inkább"],"liebsten":["(am liebsten) most of all","(am liebsten) a legszívesebben"],
"Pullover":["pullover","pulóver"],"Februar":["February","február"],"regnet":["(es regnet) it’s raining","(es regnet) esik"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"Himmel":["sky","ég"],"grau":["grey","szürke"],"öffnet":["opens","kinyitja"],"Schrank":["wardrobe","szekrény"],"Hose":["trousers","nadrág"],"Hemden":["shirts","ingek"],
"Rock":["skirt","szoknya"],"Jacke":["jacket","dzseki, kabát"],"Gummistiefel":["rubber boot, rubber boots","gumicsizma"],"linken":["left","bal"],"Stiefel":["boot, boots","csizma"],"wohnt":["lives","lakik"],"Basilikum":["basil","bazsalikom"],"Topf":["pot","fazék, cserép"],"kaputt":["broken","rossz, elromlott"],"gefällt":["(es gefällt mir) I like it","(es gefällt mir) tetszik nekem"],
"Geschäft":["shop","üzlet"],"Verkäuferin":["shop assistant, seller (woman)","eladónő"],"gelbes":["yellow","sárga"],"Kleid":["dress","ruha"],"probiert":["(anprobieren) tries on; (probieren) tasted","(anprobieren) felpróbál; (probieren) megkóstolt"],"steht":["stands; (es steht mir) it suits me","áll; (es steht mir) jól áll nekem"],"wunderbar":["wonderful","csodálatos"],"sieht":["looks","néz; kinéz"],"Spiegel":["mirror, mirrors","tükör, tükrök"],"Banane":["banana","banán"],
"passt":["fits","belefér, illik"],"eng":["tight","szűk"],"zieht":["(ausziehen) takes off","(ausziehen) leveszi"],"nimm":["take","vedd meg"],"kostet":["costs","kerül (valamennyibe)"],"neunzig":["ninety","kilencven"],"Euro":["euros","euró"],"Socke":["sock","zokni"],"suchen":["look for","keresünk, keressük"],"kauft":["buys","vesz"],
"gelbe":["yellow","sárga"],"besetzt":["taken, occupied","foglalt"],"frei":["free","szabad"],"Treppe":["stairs","lépcső"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"runden":["round","kerek"],"gelben":["yellow","sárga"],"Hut":["hat","kalap"],"Zitrone":["lemon","citrom"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],
"Mantel":["coat","kabát"],"Vorhang":["curtain","függöny"],"Bad":["bathroom","fürdőszoba"],"Emil":["Emil","Emil"],"Huhn":["chicken","csirke"],"Papagei":["parrot","papagáj"],"malen":["(anmalen) paint","(anmalen) befestjük"],"Hemd":["shirt","ing"],"Schuh":["shoe","cipő"],"Arm":["arm","kar"],
"wartet":["waits","vár"],"tragen":["carry; wear","viszik; viselni"],"dunkel":["dark","sötét"],"nass":["wet","vizes"],"Geburtstag":["birthday","születésnap"],"scheint":["shines","süt (a nap)"],"Sonne":["sun","nap"],"sitze":["sit","ülök"],"besucht":["visits","meglátogat"],"Gäste":["guests, customers","vendégek"],
"Sonnen":["suns","napok (égitestek)"],"still":["quiet","csendes"],"brauche":["need","szükségem van rá"],"stellt":["puts","teszi, állítja"],"Fuß":["foot","láb"],"lacht":["laughs","nevet"],"klingt":["sounds","hangzik"],"vergisst":["forgets","elfelejti"],"Kuchen":["cake","sütemény"],"trinken":["drink","inni"],
"tanzen":["dance; dancing","táncolnak, táncolni"],"tanzt":["dances","táncol"],"Wolken":["clouds","felhők"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Clothes',hu:'Ruhák'},words:[
{de:'die Jacke',en:'the jacket',hu:'dzseki'},
{de:'die Hose',en:'the trousers',hu:'nadrág'},
{de:'das Hemd',en:'the shirt',hu:'ing',forms:['Hemden']},
{de:'das Kleid',en:'the dress',hu:'ruha'},
{de:'der Rock',en:'the skirt',hu:'szoknya'},
{de:'der Pullover',en:'the pullover',hu:'pulóver'},
{de:'der Gummistiefel',en:'the rubber boot',hu:'gumicsizma'},
{de:'die Socke',en:'the sock',hu:'zokni'}]},
{name:{en:'Colours and sizes',hu:'Színek és méretek'},words:[
{de:'gelb',en:'yellow',hu:'sárga'},
{de:'grün',en:'green',hu:'zöld'},
{de:'blau',en:'blue',hu:'kék'},
{de:'schwarz',en:'black',hu:'fekete'},
{de:'weiß',en:'white',hu:'fehér',forms:['weiße','weißes']},
{de:'rot',en:'red',hu:'piros',forms:['roten']},
{de:'eng',en:'tight',hu:'szűk'},
{de:'lang',en:'long',hu:'hosszú'}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'anziehen',en:'to put on',hu:'felvenni (ruhát)',sep:'an',forms:['Ziehen']},
{de:'ausziehen',en:'to take off',hu:'levenni (ruhát)',sep:'aus',forms:['zieht']},
{de:'anprobieren',en:'to try on',hu:'felpróbálni',sep:'an',forms:['probiert']},
{de:'passen zu',en:'to go with (another colour)',hu:'illeni valamihez',c:'Dat',forms:['passt']},
{de:'gefallen',en:'to please (I like it)',hu:'tetszeni',forms:['gefällt']},
{de:'regnen',en:'to rain',hu:'esni (az eső)',forms:['regnet']},
{de:'scheinen',en:'to shine',hu:'sütni (a nap)',forms:['scheint']},
{de:'mögen',en:'to like',hu:'szeretni, kedvelni',forms:['mag']}]},
{name:{en:'Weather and party',hu:'Időjárás és buli'},words:[
{de:'der Regen',en:'the rain',hu:'eső'},
{de:'der Himmel',en:'the sky',hu:'ég'},
{de:'die Wolke',en:'the cloud',hu:'felhő',forms:['Wolken']},
{de:'der Februar',en:'the February',hu:'február'},
{de:'die Party',en:'the party',hu:'buli'},
{de:'die Einladung',en:'the invitation',hu:'meghívó'},
{de:'das Geschäft',en:'the shop',hu:'üzlet'},
{de:'der Vorhang',en:'the curtain',hu:'függöny'}]},
{name:{en:'What do you like?',hu:'Mit szeretsz?'},words:[
{de:'gern',en:'gladly, with pleasure',hu:'szívesen'},
{de:'lieber',en:'rather, preferably',hu:'inkább'},
{de:'am liebsten',en:'most of all',hu:'a legszívesebben'},
{de:'zu',en:'too (big, small …)',hu:'túl (nagy, kicsi …)'},
{de:'schrecklich',en:'awful',hu:'szörnyű'},
{de:'besetzt',en:'taken, occupied',hu:'foglalt'},
{de:'die Zitrone',en:'the lemon',hu:'citrom'},
{de:'die Banane',en:'the banana',hu:'banán'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'mich, dich, ihn: me, you, him',hu:'mich, dich, ihn: engem, téged, őt'},
targets:['Nimm ihn','Wir suchen sie noch','Wir malen ihn gelb an','sie besucht mich nie','Ich brauche ihn wieder','fragt ihn Emil'],
text:{en:'The Akkusativ has small words of its own: mich (me), dich (you), ihn (him). sie, es, uns, euch and Sie are easy. Things have a gender, too: der Pullover is ihn, die Hose is sie, das Kleid is es. So “I’ll take it” can be Ich nehme ihn, sie or es. It depends on the thing!',hu:'A tárgyesetnek saját kis szavai vannak: mich (engem), dich (téged), ihn (őt, azt). A sie, es, uns, euch és Sie könnyű. A magyarban sokszor ki sem mondjuk: „Megveszem.” A németben ki kell mondani, és a tárgy neme dönt: der Pullover: Ich nehme ihn; die Hose: Ich nehme sie; das Kleid: Ich nehme es.'},
table:[['who','whom'],['ich','*mich*'],['du','*dich*'],['er (der Rock)','*ihn*'],['sie (die Hose)','*sie*'],['es (das Hemd)','*es*'],['wir, ihr','*uns*, *euch*']],
examples:[{de:'Der Rock ist schön. Ich nehme ihn.',en:'The skirt is lovely. I’ll take it.',hu:'Szép a szoknya. Megveszem.'},{de:'Ich verstehe dich nicht.',en:'I don’t understand you.',hu:'Nem értelek.'},{de:'Kennst du Anna? – Ja, ich kenne sie gut.',en:'Do you know Anna? – Yes, I know her well.',hu:'Ismered Annát? – Igen, jól ismerem.'}],
drill:[{en:'Where’s my hat? I’m looking for it.',hu:'Hol a kalapom? Azt keresem.',de:'Wo ist mein Hut? Ich suche ___.',a:'ihn'},
{en:'The jacket is cheap. I’ll buy it.',hu:'Olcsó a dzseki. Megveszem.',de:'Die Jacke ist billig. Ich kaufe ___.',a:'sie'},
{en:'Can you hear me? This is Tom!',hu:'Hallasz engem? Itt Tom!',de:'Hörst du ___? Hier ist Tom! (me)',a:'mich'},
{en:'The shirt doesn’t fit. I’m giving it back.',hu:'Nem jó rám az ing. Visszaadom.',de:'Das Hemd passt nicht. Ich gebe ___ zurück.',a:'es'},
{en:'I’ll call you tomorrow, Eva!',hu:'Holnap felhívlak, Eva!',de:'Ich rufe ___ morgen an, Eva! (you)',a:'dich'}]},
{title:{en:'Das gefällt mir: mir, dir, ihm',hu:'Das gefällt mir: mir, dir, ihm'},
targets:['Der gefällt mir','Das Kleid steht Ihnen wunderbar','Sie passt ihm','Es passt mir nicht','Gelb steht mir nicht','Lili gibt ihm den Stiefel'],
text:{en:'With gefallen, the thing is the boss of the sentence: Der Rock gefällt mir, “the skirt pleases me”. More than one thing? Die Schuhe gefallen mir. Three verbs for clothes work like this: gefallen (I like it), passen (the size is right), stehen (it suits me). The person is in the Dativ: mir, dir, ihm, ihr, uns, euch, Ihnen.',hu:'A gefallen pont úgy működik, mint a magyar „tetszik”: a tárgy az alany. Der Rock gefällt mir: tetszik nekem a szoknya. Többes számban: Die Schuhe gefallen mir. Ruháknál három ige működik így: gefallen (tetszik), passen (jó a mérete), stehen (jól áll). A személy Dativban van: mir, dir, ihm, ihr, uns, euch, Ihnen (nekem, neked, neki …).'},
table:[['who','to whom',''],['ich','*mir*','Das gefällt *mir*.'],['du','*dir*','Das steht *dir*.'],['er','*ihm*','Das passt *ihm*.'],['sie','*ihr*','Das passt *ihr*.'],['Sie','*Ihnen*','Das steht *Ihnen*.']],
examples:[{de:'Gefällt dir mein neuer Rock?',en:'Do you like my new skirt?',hu:'Tetszik az új szoknyám?'},{de:'Die Hose passt mir nicht mehr.',en:'The trousers don’t fit me any more.',hu:'Már nem jó rám a nadrág.'},{de:'Blau steht deiner Mutter sehr gut.',en:'Blue suits your mother very well.',hu:'A kék nagyon jól áll az anyádnak.'}],
drill:[{en:'The pullover is too small. It doesn’t fit me.',hu:'Kicsi a pulóver. Nem jó rám.',de:'Der Pullover ist zu klein. Er passt ___ nicht. (me)',a:'mir'},
{en:'I like the shoes a lot.',hu:'Nagyon tetszenek a cipők.',de:'Die Schuhe ___ (gefallen) mir sehr.',a:'gefallen'},
{en:'Tom, the colour suits you!',hu:'Tom, jól áll neked ez a szín!',de:'Tom, die Farbe steht ___ gut! (you)',a:'dir'},
{en:'Paul is sad. He doesn’t like his present.',hu:'Paul szomorú. Nem tetszik neki az ajándéka.',de:'Paul ist traurig. Sein Geschenk gefällt ___ nicht. (him)',a:'ihm'},
{en:'Mrs Lang, how do you like our town? (polite)',hu:'Lang asszony, hogy tetszik Önnek a városunk?',de:'Frau Lang, wie ___ (gefallen) Ihnen unsere Stadt?',a:'gefällt'}]},
{title:{en:'gern, lieber, am liebsten',hu:'gern, lieber, am liebsten'},
targets:['Ich trage gern Grün, noch lieber Blau und am liebsten meinen alten Pullover','Trinken Sie lieber Kaffee oder lieber Tee','am liebsten tanzt der Vorhang'],
text:{en:'To say what you like doing, add gern after the verb: Ich tanze gern, “I like dancing”. If you like something else more: lieber. And the winner: am liebsten. For things and people you can also use mögen: Ich mag Regen, er mag dich. nicht gern means you don’t like doing it.',hu:'Ha azt mondod, mit csinálsz szívesen, tedd a gern szót az ige után: Ich tanze gern (szeretek táncolni). Ha valamit jobban szeretsz: lieber (inkább). A győztes: am liebsten (a legszívesebben). Dolgokhoz és emberekhez a mögen is jó: Ich mag Regen (szeretem az esőt), er mag dich. A nicht gern azt jelenti: nem szívesen.'},
table:[['+','++','+++'],['*gern*','*lieber*','*am liebsten*'],['Ich trinke *gern* Tee.','Ich trinke *lieber* Kaffee.','Ich trinke *am liebsten* Kakao.']],
examples:[{de:'Ich koche nicht gern, ich esse lieber.',en:'I don’t like cooking, I prefer eating.',hu:'Nem szeretek főzni, inkább enni szeretek.'},{de:'Was machst du am liebsten?',en:'What do you like doing best?',hu:'Mit csinálsz a legszívesebben?'},{de:'Magst du Bananen?',en:'Do you like bananas?',hu:'Szereted a banánt?'}],
drill:[{en:'I like reading in bed.',hu:'Szeretek ágyban olvasni.',de:'Ich lese ___ im Bett. (I like it)',a:'gern'},
{en:'Tea is good, but I prefer coffee.',hu:'A tea jó, de inkább kávét iszom.',de:'Tee ist gut, aber ich trinke ___ Kaffee. (more)',a:'lieber'},
{en:'I like chocolate best of all.',hu:'A legszívesebben csokoládét eszem.',de:'Am ___ esse ich Schokolade.',a:'liebsten'},
{en:'Do you like dogs or cats?',hu:'A kutyákat szereted vagy a macskákat?',de:'___ (mögen) du Hunde oder Katzen?',a:'Magst'},
{en:'Eva doesn’t like dancing. Her dress is too tight.',hu:'Eva nem szívesen táncol. Szűk a ruhája.',de:'Eva tanzt nicht ___. Ihr Kleid ist zu eng.',a:'gern'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'In the shop',hu:'Az üzletben'},lines:[
{who:'Verkäufer',de:'Guten Tag! Kann ich Ihnen helfen?',en:'Good day! Can I help you? (polite)',hu:'Jó napot! Segíthetek? (magázva)'},
{who:'Eva',de:'Ja, ich suche eine Hose. Diese hier gefällt mir.',en:'Yes, I’m looking for trousers. I like these here.',hu:'Igen, nadrágot keresek. Ez itt tetszik.'},
{who:'Verkäufer',de:'Probieren Sie sie an! Dort links, bitte.',en:'Try them on! Over there on the left, please. (polite)',hu:'Próbálja fel! Ott balra, kérem.'},
{who:'Eva',de:'Sie ist zu eng. Haben Sie sie auch in Größe 42?',en:'They’re too tight. Do you also have them in size 42? (polite)',hu:'Szűk. Van 42-es méretben is? (magázva)'},
{who:'Verkäufer',de:'Leider nur in Orange.',en:'Only in orange, unfortunately.',hu:'Sajnos csak narancssárgában.'},
{who:'Eva',de:'In Orange? Dann esse ich lieber weniger.',en:'In orange? Then I’d rather eat less.',hu:'Narancssárgában? Akkor inkább kevesebbet eszem.'}]},
{title:{en:'What shall I put on?',hu:'Mit vegyek fel?'},lines:[
{who:'Tom',de:'Wie gefällt dir mein Hemd?',en:'How do you like my shirt?',hu:'Hogy tetszik az ingem?'},
{who:'Mia',de:'Es passt nicht zu deiner Hose.',en:'It doesn’t go with your trousers.',hu:'Nem illik a nadrágodhoz.'},
{who:'Tom',de:'Gut, dann ziehe ich die Hose aus.',en:'All right, then I’ll take the trousers off.',hu:'Jó, akkor leveszem a nadrágot.'},
{who:'Mia',de:'Und was ziehst du an?',en:'And what will you put on?',hu:'És mit veszel fel?'},
{who:'Tom',de:'Nichts. Ich trage lieber nur das Hemd.',en:'Nothing. I’d rather wear just the shirt.',hu:'Semmit. Inkább csak az inget viselem.'},
{who:'Mia',de:'Tom! In fünf Minuten kommt meine Mutter!',en:'Tom! My mother’s coming in five minutes!',hu:'Tom! Öt perc múlva itt az anyám!'}]}
],
sort:[
{title:{en:'mich or mir?',hu:'mich vagy mir?'},buckets:['mich','mir'],items:[['Er kennt ___.',0],['Das gefällt ___.',1],['Sie besucht ___.',0],['Die Hose passt ___.',1],['Verstehst du ___?',0],['Blau steht ___.',1],['Ruf ___ an!',0],['Gib ___ den Hut!',1],['Siehst du ___?',0]]},
{title:{en:'Sun, rain or snow?',hu:'Nap, eső vagy hó?'},buckets:[{en:'sun',hu:'nap'},{en:'rain',hu:'eső'},{en:'snow',hu:'hó'}],items:[['die Sonnenbrille',0],['der Gummistiefel',1],['die Handschuhe',2],['das T-Shirt',0],['der Schirm',1],['der dicke Pullover',2],['die kurze Hose',0],['die Regenjacke',1],['die Mütze aus Wolle',2]]}
],
spot:[
{de:'Der Rock ist schön. Ich nehme er.',bad:'er',fix:'Der Rock ist schön. Ich nehme ihn.',en:'The skirt is lovely. I’ll take it.',hu:'Szép a szoknya. Megveszem.',why:{en:'der Rock, Akkusativ: ihn',hu:'der Rock, tárgyesetben: ihn'}},
{de:'Dein Pullover gefällt mich sehr.',bad:'mich',fix:'Dein Pullover gefällt mir sehr.',en:'I like your pullover a lot.',hu:'Nagyon tetszik a pulóvered.',why:{en:'gefallen takes mir',hu:'a gefallen mellé mir kell'}},
{de:'Diese Schuhe gefällt mir nicht.',bad:'gefällt',fix:'Diese Schuhe gefallen mir nicht.',en:'I don’t like these shoes.',hu:'Nem tetszenek ezek a cipők.',why:{en:'more than one thing: gefallen',hu:'több dolog: gefallen'}},
{de:'Ich trinke Tee gerner als Kaffee.',bad:'gerner',fix:'Ich trinke Tee lieber als Kaffee.',en:'I prefer tea to coffee.',hu:'Jobban szeretem a teát, mint a kávét.',why:{en:'gern, lieber, am liebsten',hu:'gern, lieber, am liebsten'}},
{de:'Ich mage keine Bananen.',bad:'mage',fix:'Ich mag keine Bananen.',en:'I don’t like bananas.',hu:'Nem szeretem a banánt.',why:{en:'ich mag: no ending',hu:'ich mag: nincs végződés'}},
{de:'Ziehst du heute dein Kleid auf?',bad:'auf',fix:'Ziehst du heute dein Kleid an?',en:'Are you putting on your dress today?',hu:'Ma ruhát veszel fel?',why:{en:'to put on: anziehen',hu:'felvenni: anziehen'}},
{de:'Die Socken passen nicht mit der Hose.',bad:'mit',fix:'Die Socken passen nicht zu der Hose.',en:'The socks don’t go with the trousers.',hu:'A zokni nem illik a nadrághoz.',why:{en:'to go with: passen zu',hu:'illeni valamihez: passen zu'}},
{de:'Frau Lang, das Kleid steht dir sehr gut!',bad:'dir',fix:'Frau Lang, das Kleid steht Ihnen sehr gut!',en:'Mrs Lang, the dress suits you very well! (polite)',hu:'Lang asszony, nagyon jól áll Önnek ez a ruha!',why:{en:'the polite form is Ihnen',hu:'a magázó alak: Ihnen'}}
],
truefalse:[
{de:'Herr Ernst wird fünfzig.',ok:true,en:'Mr Ernst is turning fifty.',hu:'Ernst úr ötvenéves lesz.'},
{de:'Jonas mag die Farbe Gelb.',ok:false,en:'Jonas likes the colour yellow.',hu:'Jonas szereti a sárga színt.',why:{en:'He thinks yellow is awful.',hu:'Szörnyűnek találja a sárgát.'}},
{de:'Das gelbe Kleid passt Lili sehr gut.',ok:false,en:'The yellow dress fits Lili very well.',hu:'A sárga ruha nagyon jó Lilire.',why:{en:'It is too tight at the top and too long at the bottom.',hu:'Felül szűk, alul hosszú.'}},
{de:'Jonas kauft eine gelbe Hose.',ok:true,en:'Jonas buys yellow trousers.',hu:'Jonas vesz egy sárga nadrágot.'},
{de:'Herr Lauch trägt einen gelben Mantel.',ok:false,en:'Mr Lauch is wearing a yellow coat.',hu:'Lauch úr sárga kabátot visel.',why:{en:'It is the curtain from his bathroom.',hu:'A fürdőszobája függönye az.'}},
{de:'Herr Ernst trägt auf der Party Gelb.',ok:false,en:'Mr Ernst wears yellow at the party.',hu:'Ernst úr sárgát visel a bulin.',why:{en:'He wears black, as always.',hu:'Feketét visel, mint mindig.'}},
{de:'Im Februar scheint die Sonne nie für Herrn Ernst.',ok:true,en:'In February the sun never shines for Mr Ernst.',hu:'Februárban Ernst úrnak sosem süt a nap.'},
{de:'Am Sonntag trägt Herr Ernst eine gelbe Socke.',ok:true,en:'On Sunday Mr Ernst wears a yellow sock.',hu:'Vasárnap Ernst úr egy sárga zoknit visel.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to put on a warm jacket',hu:'felvenni egy meleg kabátot',de:'eine warme Jacke ___',a:'anziehen',ok:['ausziehen','anprobieren','tragen']},
{en:'to take off one’s shoes in the house',hu:'levenni a cipőt a házban',de:'im Haus die Schuhe ___',a:'ausziehen',ok:['anprobieren','anziehen','tragen']},
{en:'to try on a dress in the shop',hu:'felpróbálni egy ruhát az üzletben',de:'im Geschäft ein Kleid ___',a:'anprobieren',ok:['anziehen','ausziehen']},
{en:'to go with the blue trousers',hu:'illeni a kék nadrághoz',de:'zu der blauen Hose ___',a:'passen'},
{en:'to please everybody',hu:'mindenkinek tetszeni',de:'allen Leuten ___',a:'gefallen'},
{en:'to rain all day (the sky is grey)',hu:'egész nap esni (szürke az ég)',de:'den ganzen Tag ___ (der Himmel ist grau)',a:'regnen'},
{en:'to shine warmly (the sun)',hu:'melegen sütni (a nap)',de:'warm ___ (die Sonne)',a:'scheinen'},
{en:'to wear glasses',hu:'szemüveget viselni',de:'eine Brille ___',a:'tragen',ok:['anprobieren']},
{en:'to dance until midnight',hu:'éjfélig táncolni',de:'bis Mitternacht ___',a:'tanzen'},
{en:'to get an invitation',hu:'meghívót kapni',de:'eine Einladung ___',a:'bekommen'}
],
gaps:[
{en:'I’m cold. Where’s my jacket?',hu:'Fázom. Hol a dzsekim?',de:'Mir ist kalt. Wo ist meine ___?',a:'Jacke',ok:['Hose']},
{en:'In summer the sun is big and yellow.',hu:'Nyáron a nap nagy és sárga.',de:'Die Sonne ist im Sommer groß und ___.',a:'gelb'},
{en:'The sky is completely blue today. There are no clouds.',hu:'Ma egészen kék az ég. Nincsenek felhők.',de:'Der Himmel ist heute ganz ___. Es gibt keine Wolken.',a:'blau'},
{en:'It’s raining! Put on your rubber boots!',hu:'Esik! Vedd fel a gumicsizmádat!',de:'Es regnet! Zieh deine ___ an!',a:'Gummistiefel',ok:['Jacke']},
{en:'I only have one sock. Where’s the second one?',hu:'Csak egy zoknim van. Hol a másik?',de:'Ich habe nur eine ___. Wo ist die zweite?',a:'Socke'},
{en:'The trousers are too tight. I eat too much cake.',hu:'Szűk a nadrág. Túl sok süteményt eszem.',de:'Die Hose ist zu ___. Ich esse zu viel Kuchen.',a:'eng'},
{en:'At the office Paul always wears a white shirt.',hu:'Paul az irodában mindig fehér inget visel.',de:'Im Büro trägt Paul immer ein weißes ___.',a:'Hemd'},
{en:'February has only twenty-eight days.',hu:'A február csak huszonnyolc napos.',de:'Der ___ hat nur achtundzwanzig Tage.',a:'Februar'},
{en:'Tea with lemon is good for the throat.',hu:'A citromos tea jót tesz a toroknak.',de:'Tee mit ___ ist gut für den Hals.',a:'Zitrone'},
{en:'Is this seat free? – No, it’s taken, I’m afraid.',hu:'Szabad ez a hely? – Nem, sajnos foglalt.',de:'Ist der Platz frei? – Nein, er ist leider ___.',a:'besetzt'},
{en:'We’re having a party on Saturday. Are you coming, too?',hu:'Szombaton bulit rendezünk. Te is jössz?',de:'Am Samstag machen wir eine ___. Kommst du auch?',a:'Party'},
{en:'Please close the curtain, the sun is so bright!',hu:'Húzd be, kérlek, a függönyt, olyan erős a nap!',de:'Mach bitte den ___ zu, die Sonne ist so hell!',a:'Vorhang'}
],

/* ---------- Build ---------- */
build:[
{en:'I like this skirt very much.',hu:'Nagyon tetszik nekem ez a szoknya.',de:'Dieser Rock gefällt mir sehr gut.',ok:['Mir gefällt dieser Rock sehr gut.']},
{en:'I’m trying on the black trousers.',hu:'Felpróbálom a fekete nadrágot.',de:'Ich probiere die schwarze Hose an.'},
{en:'The red shirt suits you wonderfully.',hu:'Csodásan áll neked a piros ing.',de:'Das rote Hemd steht dir wunderbar.',ok:['Dir steht das rote Hemd wunderbar.']},
{en:'The pullover doesn’t go with your skirt.',hu:'A pulóver nem illik a szoknyádhoz.',de:'Der Pullover passt nicht zu deinem Rock.'},
{en:'Most of all I like wearing old jeans.',hu:'A legszívesebben régi farmert hordok.',de:'Am liebsten trage ich alte Jeans.',ok:['Ich trage am liebsten alte Jeans.']},
{en:'Today the sun is shining all day.',hu:'Ma egész nap süt a nap.',de:'Heute scheint die Sonne den ganzen Tag.',ok:['Die Sonne scheint heute den ganzen Tag.','Den ganzen Tag scheint heute die Sonne.']},
{en:'How do you like the green dress? (polite)',hu:'Hogy tetszik Önnek a zöld ruha?',de:'Wie gefällt Ihnen das grüne Kleid?'},
{en:'My mother visits me every Sunday.',hu:'Az anyám minden vasárnap meglátogat.',de:'Meine Mutter besucht mich jeden Sonntag.',ok:['Jeden Sonntag besucht mich meine Mutter.']},
{en:'Do you prefer tea or coffee?',hu:'Teát iszol inkább vagy kávét?',de:'Trinkst du lieber Tee oder Kaffee?',ok:['Trinkst du lieber Kaffee oder Tee?'],cap:true},
{en:'It’s raining, but I like going out.',hu:'Esik, de szívesen megyek ki.',de:'Es regnet, aber ich gehe gern raus.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich ziehe die Jacke an, ___ es ist kalt.',options:['denn','oder','dann','aber'],a:0,en:'I’m putting on the jacket because it’s cold.',hu:'Felveszem a dzsekit, mert hideg van.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Das Kleid ist schön, ___ es ist zu eng.',options:['denn','aber','oder','dann'],a:1,en:'The dress is lovely, but it’s too tight.',hu:'Szép a ruha, de szűk.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Nimmst du den Rock ___ die Hose?',options:['aber','denn','dann','oder'],a:3,en:'Are you taking the skirt or the trousers?',hu:'A szoknyát viszed vagy a nadrágot?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Tom kauft die Schuhe nicht, ___ sie gefallen ihm nicht.',options:['oder','dann','denn','zuerst'],a:2,en:'Tom isn’t buying the shoes because he doesn’t like them.',hu:'Tom nem veszi meg a cipőt, mert nem tetszik neki.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Zuerst probiere ich das Hemd an, ___ kaufe ich es.',options:['dann','denn','aber','oder'],a:0,en:'First I try on the shirt, then I buy it.',hu:'Először felpróbálom az inget, aztán megveszem.',why:{en:'the next step, with the verb right after it: dann',hu:'a következő lépés, rögtön utána az ige: dann'}},
{de:'Ich tanze gern, ___ ich singe nicht gern.',options:['dann','oder','zuerst','aber'],a:3,en:'I like dancing, but I don’t like singing.',hu:'Szeretek táncolni, de énekelni nem.',why:{en:'yes, then no: aber',hu:'egy igen, aztán egy nem: aber'}},
{de:'Tee trinke ich gern, aber Kaffee trinke ich noch ___.',options:['gern','lieber','am liebsten','zu'],a:1,en:'I like drinking tea, but I like coffee even more.',hu:'A teát is szeretem, de a kávét még inkább.',why:{en:'two things, one wins: lieber',hu:'két dolog közül az egyik nyer: lieber'}},
{de:'Es regnet, und die Sonne scheint. ___ kommt der Regenbogen!',options:['Denn','Oder','Dann','Aber'],a:2,en:'It’s raining, and the sun is shining. Then comes the rainbow!',hu:'Esik, és süt a nap. Aztán jön a szivárvány!',why:{en:'the next thing, with the verb after it: dann',hu:'a következő dolog, utána az ige: dann'}}
],
connect:[
{x:'Lili kauft das Kleid nicht.',y:'Das Kleid ist zu lang.',use:'denn',de:'Lili kauft das Kleid nicht, denn es ist zu lang.',ok:['Lili kauft das Kleid nicht, denn das Kleid ist zu lang.'],en:'Lili isn’t buying the dress because it’s too long.',hu:'Lili nem veszi meg a ruhát, mert túl hosszú.'},
{x:'Die Jacke gefällt mir.',y:'Die Jacke passt mir nicht.',use:'aber',de:'Die Jacke gefällt mir, aber sie passt mir nicht.',ok:['Die Jacke gefällt mir, aber die Jacke passt mir nicht.','Die Jacke gefällt mir, aber passt mir nicht.'],en:'I like the jacket, but it doesn’t fit me.',hu:'Tetszik a dzseki, de nem jó rám.'},
{x:'Trägst du Blau?',y:'Trägst du Grün?',use:'oder',de:'Trägst du Blau oder Grün?',ok:['Trägst du Grün oder Blau?'],en:'Are you wearing blue or green?',hu:'Kéket viselsz vagy zöldet?'},
{x:'Wir bleiben zu Hause.',y:'Es regnet.',use:'denn',de:'Wir bleiben zu Hause, denn es regnet.',en:'We’re staying at home because it’s raining.',hu:'Itthon maradunk, mert esik.'},
{x:'Ich mag den Sommer.',y:'Ich mag den Winter lieber.',use:'aber',de:'Ich mag den Sommer, aber ich mag den Winter lieber.',ok:['Ich mag den Sommer, aber den Winter mag ich lieber.','Ich mag den Sommer, aber den Winter lieber.'],en:'I like summer, but I like winter more.',hu:'Szeretem a nyarat, de a telet jobban szeretem.'},
{x:'Eva zieht ihre Schuhe aus.',y:'Ihre Schuhe sind nass.',use:'denn',de:'Eva zieht ihre Schuhe aus, denn sie sind nass.',ok:['Eva zieht ihre Schuhe aus, denn ihre Schuhe sind nass.'],en:'Eva is taking off her shoes because they’re wet.',hu:'Eva leveszi a cipőjét, mert vizes.'},
{x:'Gehen wir ins Kino?',y:'Tanzen wir lieber?',use:'oder',de:'Gehen wir ins Kino, oder tanzen wir lieber?',ok:['Gehen wir ins Kino oder tanzen wir lieber?'],en:'Shall we go to the cinema, or would we rather dance?',hu:'Moziba menjünk, vagy inkább táncoljunk?'},
{x:'Die Hose ist billig.',y:'Ich kaufe sie nicht.',use:'aber',de:'Die Hose ist billig, aber ich kaufe sie nicht.',en:'The trousers are cheap, but I’m not buying them.',hu:'Olcsó a nadrág, de nem veszem meg.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I like it.',hu:'Ez tetszik nekem.',de:'Das gefällt mir.',ok:['[Es/Das] gefällt mir.','Mir gefällt [das/es].']},
{en:'I’ll take it. (the skirt: der)',hu:'Ezt kérem. (a szoknya: der)',de:'Ich nehme ihn.'},
{en:'What are you putting on?',hu:'Mit veszel fel?',de:'Was ziehst du an?'},
{en:'The shoes don’t fit me.',hu:'Nem jó rám a cipő.',de:'Die Schuhe passen mir nicht.'},
{en:'It’s raining again.',hu:'Már megint esik.',de:'Es regnet schon wieder.',ok:['Es regnet wieder.']},
{en:'I prefer water.',hu:'Inkább vizet iszom.',de:'Ich trinke lieber Wasser.',ok:['Ich trinke lieber ein Wasser.','Ich möchte lieber Wasser.']},
{en:'Red suits you.',hu:'Jól áll neked a piros.',de:'Rot steht dir gut.',ok:['Rot steht [dir/Ihnen] [gut/sehr gut/].','Dir steht Rot gut.']},
{en:'Do you like winter?',hu:'Szereted a telet?',de:'Magst du den Winter?',ok:['[Magst du/Mögen Sie] [den Winter/Winter]?']},
{en:'I don’t understand you. (polite)',hu:'Nem értem Önt.',de:'Ich verstehe Sie nicht.'},
{en:'Do you have the shirt in blue? (polite)',hu:'Van ez az ing kékben? (magázva)',de:'Haben Sie das Hemd in Blau?',ok:['Haben Sie [das/dieses] Hemd [in Blau/auch in Blau]?']},
{en:'I don’t like dancing.',hu:'Nem szeretek táncolni.',de:'Ich tanze nicht gern.',ok:['Ich mag nicht tanzen.']},
{en:'Do you know her?',hu:'Ismered őt? (nőt)',de:'Kennst du sie?'}
],
fromStory:[
{en:'It doesn’t fit me',hu:'Nem jó rám',de:'Es passt mir nicht'},
{en:'I like that one (the pullover)',hu:'Az tetszik nekem (a pulóver)',de:'Der gefällt mir'},
{en:'And where’s the other one?',hu:'És hol a másik?',de:'Und wo ist die andere?'},
{en:'Why aren’t you wearing yellow? (polite)',hu:'Miért nem visel sárgát? (magázva)',de:'Warum tragen Sie kein Gelb?'},
{en:'I need it back. (the boot)',hu:'Vissza kell kapnom. (a csizmát)',de:'Ich brauche ihn wieder.'},
{en:'They dance until twelve',hu:'Tizenkettőig táncolnak',de:'Sie tanzen bis zwölf'}
],

/* ---------- Talk ---------- */
talk:{de:'Was trägst du gern, und was trägst du nicht gern? Erzähl auch vom Wetter bei dir!',en:'What do you like wearing, and what don’t you like wearing? Tell us about the weather where you live, too!',hu:'Mit viselsz szívesen, és mit nem? Mesélj az időjárásról is nálatok!',
steps:[
{name:{en:'What are you wearing today?',hu:'Mi van ma rajtad?'},say:['Heute trage ich …','Die Hose ist …']},
{name:{en:'What do you like?',hu:'Mi tetszik?'},say:['Ich trage gern …','Am liebsten trage ich …']},
{name:{en:'What don’t you like?',hu:'Mi nem tetszik?'},say:['… gefällt mir nicht, denn …','… steht mir nicht.']},
{name:{en:'The weather',hu:'Az időjárás'},say:['Bei uns regnet es …','Im Sommer scheint …']}],
words:['gern','lieber','am liebsten','gefallen','passen','passen zu','anziehen','denn','aber','oder'],
model:'Heute trage ich eine blaue Hose und einen weißen Pullover. Der Pullover ist alt, aber er gefällt mir sehr. Ich trage gern Blau und Grün, aber Gelb steht mir nicht. Am liebsten trage ich große, warme Jacken, denn bei uns regnet es oft. Meine Schwester trägt lieber Kleider. Im Sommer scheint die Sonne, und dann ziehe ich ein T-Shirt an. Hüte mag ich nicht. Mein Kopf ist zu groß!'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'The weather report.',hu:'Időjárás-jelentés.'},lines:[
{who:'Sprecher',de:'Und jetzt das Wetter: Heute regnet es im Norden, und der Himmel bleibt grau. Ziehen Sie Ihre Gummistiefel an! Im Süden scheint die Sonne, und es sind zwanzig Grad. Am Mittwoch kommen auch dort Wolken. Und das Wochenende? Das wissen wir nicht. Wir mögen das Wetter sehr, aber manchmal verstehen wir es nicht.',en:'And now the weather: it’s raining in the north today, and the sky will stay grey. Put on your rubber boots! In the south the sun is shining, and it’s twenty degrees. On Wednesday there’ll be clouds there, too. And the weekend? We don’t know. We like the weather very much, but sometimes we don’t understand it. (polite)',hu:'És most az időjárás: ma északon esik, és szürke marad az ég. Vegyék fel a gumicsizmát! Délen süt a nap, és húsz fok van. Szerdán ott is jönnek a felhők. És a hétvége? Azt nem tudjuk. Nagyon szeretjük az időjárást, de néha nem értjük. (magázva)'}],
questions:[
{q:'Wo regnet es heute?',en:'Where is it raining today?',hu:'Hol esik ma?',options:['Im Süden','Im Norden','Überall'],a:1},
{q:'Was ist am Mittwoch im Süden?',en:'What’s it like in the south on Wednesday?',hu:'Mi lesz szerdán délen?',options:['Es gibt Wolken.','Es sind zwanzig Grad.','Es regnet stark.'],a:0},
{q:'Wie ist das Wetter am Wochenende?',en:'What’s the weather like at the weekend?',hu:'Milyen lesz az idő a hétvégén?',options:['Schön','Schlecht','Das weiß niemand.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Mia calls her friend before a party.',hu:'Mia egy buli előtt felhívja a barátnőjét.'},lines:[
{who:'Mia',de:'Eva, hier ist Mia. Was ziehst du heute Abend an? Ich probiere seit zwei Stunden alles an. Das rote Kleid ist zu eng, der schwarze Rock gefällt mir nicht mehr, und die grüne Hose passt zu nichts.',en:'Eva, this is Mia. What are you putting on tonight? I’ve been trying on everything for two hours. The red dress is too tight, I don’t like the black skirt any more, and the green trousers don’t go with anything.',hu:'Eva, itt Mia. Mit veszel fel ma este? Két órája mindent felpróbálok. A piros ruha szűk, a fekete szoknya már nem tetszik, a zöld nadrág pedig semmihez sem illik.'},
{who:'Mia',de:'Jetzt trage ich wieder meinen Schlafanzug, und er steht mir sehr gut. Ich glaube, ich bleibe lieber zu Hause. Kommst du zu mir? Zieh auch einen Schlafanzug an!',en:'Now I’m wearing my pyjamas again, and they suit me very well. I think I’d rather stay at home. Will you come to my place? Put on pyjamas, too!',hu:'Most megint a pizsamám van rajtam, és nagyon jól áll. Azt hiszem, inkább itthon maradok. Átjössz? Vegyél fel te is pizsamát!'}],
questions:[
{q:'Was ist zu eng?',en:'What is too tight?',hu:'Mi szűk?',options:['Das Kleid','Der Rock','Die Hose'],a:0},
{q:'Was trägt Mia jetzt?',en:'What is Mia wearing now?',hu:'Mi van most Mián?',options:['Ein Kleid','Einen Schlafanzug','Einen Rock'],a:1},
{q:'Was macht Mia heute Abend lieber?',en:'What would Mia rather do this evening?',hu:'Mit csinál inkább ma este Mia?',options:['Sie tanzt.','Sie kauft ein Kleid.','Sie bleibt zu Hause.'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'In a shoe shop.',hu:'Egy cipőboltban.'},lines:[
{who:'Verkäuferin',de:'Guten Tag! Gefallen Ihnen die braunen Schuhe?',en:'Good day! Do you like the brown shoes? (polite)',hu:'Jó napot! Tetszik Önnek a barna cipő?'},
{who:'Herr Groß',de:'Ja, aber sie passen mir nicht. Meine Füße sind zu groß.',en:'Yes, but they don’t fit me. My feet are too big.',hu:'Igen, de nem jó rám. Túl nagy a lábam.'},
{who:'Verkäuferin',de:'Welche Größe haben Sie?',en:'What size are you? (polite)',hu:'Milyen méretet hord? (magázva)'},
{who:'Herr Groß',de:'Neunundvierzig.',en:'Forty-nine.',hu:'Negyvenkilencest.'},
{who:'Verkäuferin',de:'Oh. In dieser Größe haben wir nur Gummistiefel in Rot.',en:'Oh. In that size we only have red rubber boots.',hu:'Ó. Ebben a méretben csak piros gumicsizmánk van.'},
{who:'Herr Groß',de:'Sehr gut, ich nehme sie! Ich bin Clown.',en:'Very good, I’ll take them! I’m a clown.',hu:'Nagyon jó, megveszem! Bohóc vagyok.'}],
questions:[
{q:'Warum nimmt Herr Groß die braunen Schuhe nicht?',en:'Why doesn’t Mr Groß take the brown shoes?',hu:'Miért nem veszi meg Groß úr a barna cipőt?',options:['Sie sind zu klein.','Sie sind zu teuer.','Er mag Braun nicht.'],a:0},
{q:'Was kauft er?',en:'What does he buy?',hu:'Mit vesz?',options:['Braune Schuhe','Nichts','Rote Gummistiefel'],a:2},
{q:'Was ist er von Beruf?',en:'What is his job?',hu:'Mi a foglalkozása?',options:['Verkäufer','Clown','Bäcker'],a:1},
{q:'Welche Größe hat er?',en:'What size is he?',hu:'Milyen méretet hord?',options:['49','94','39'],a:0}]}
],
dictation:[
{de:'Der blaue Rock gefällt mir am besten.',en:'I like the blue skirt best.',hu:'A kék szoknya tetszik a legjobban.'},
{de:'Heute regnet es, und der Himmel ist grau.',en:'It’s raining today, and the sky is grey.',hu:'Ma esik, és szürke az ég.'},
{de:'Ich probiere das Kleid an, denn es ist billig.',en:'I’m trying on the dress because it’s cheap.',hu:'Felpróbálom a ruhát, mert olcsó.'},
{de:'Trägst du lieber Schwarz oder Weiß?',en:'Do you prefer wearing black or white?',hu:'Feketét hordasz inkább vagy fehéret?'},
{de:'Die Hose passt ihm nicht mehr.',en:'The trousers don’t fit him any more.',hu:'A nadrág már nem jó rá. (férfira)'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Invite your friends to a party in one colour.',hu:'Hívd meg a barátaidat egy buliba, ahol mindenki egy színt visel!'},words:['die Party','anziehen','blau','gern','das Hemd','die Hose'],model:'Liebe Freunde, am Samstag um acht mache ich eine Party! Bitte zieht etwas Blaues an: ein Hemd, eine Hose oder nur eine Socke. Ich koche blaue Suppe, und wir tanzen. Kommt ihr? Ich lache so gern mit euch! Eure Eva'},
{task:{en:'You bought something online, and it isn’t right. Write to the shop.',hu:'Rendeltél valamit, és nem jó. Írj az üzletnek!'},words:['das Kleid','das Geschäft','anprobieren','eng','gefallen','zu'],model:'Guten Tag! Ich habe ein Kleid aus Ihrem Geschäft. Ich probiere es gerade an. Oben ist es zu eng, und unten ist es zu lang. Die Farbe gefällt mir auch nicht. Haben Sie das Kleid in Größe 40 und in Grün? Vielen Dank! Maria Klein'},
{task:{en:'What’s the weather like today, and what do you do in this weather?',hu:'Milyen ma az idő, és mit csinálsz ilyenkor?'},words:['regnen','der Himmel','die Wolke','die Jacke','lieber','schrecklich'],model:'Heute regnet es wieder. Der Himmel ist grau, und ich sehe nur Wolken. Das Wetter ist schrecklich! Ich ziehe meine Jacke an und gehe mit dem Hund in den Park. Der Hund bleibt lieber zu Hause. Danach trinke ich Tee und lese.'}
]
});
