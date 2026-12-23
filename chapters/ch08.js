/* ==========================================================================
   Chapter 8, level A1: Leider kann ich nicht (Unfortunately I can’t)
   Grammar: können and müssen; wollen, möchte and dürfen; denn and nicht … sondern.
   Verbs with extra words: Zeit haben, mitkommen, absagen, Fußball spielen.
   Connectors: denn, aber, sondern.
   Listening: a call to the doctor's, a voicemail with too many excuses, a rule list
   at the swimming pool, two friends planning a surprise; dictation.
   Content only; the page is ch08.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch08',n:8,level:'A1',
title:'Leider kann ich nicht',
titles:{en:'Unfortunately I can’t',hu:'Sajnos nem tudok'},
blurb:{en:'It’s Lili’s birthday on Friday, but nobody has time. Frau Brandt has to go swimming, and Jonas has to play football. He has never played football.',hu:'Pénteken van Lili születésnapja, de senki sem ér rá. Brandt asszonynak úsznia kell, Jonasnak fociznia. Pedig sosem focizik.'},
names:['Lili','Brandt','Jonas','Lauch','Emil','Ernst','Krume','Sonntag','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Freitag','Samstag','Donnerstag','März'],

/* ---------- Story ---------- */
pages:
[
["Am Freitag hat Lili Geburtstag. Sie sagt es niemandem, denn sie will keine Geschenke. Aber sie will auch nicht allein sein. Also backt sie einen Kuchen und fragt zuerst Frau Brandt.",
"„Können Sie am Freitag um sieben zu mir kommen?“",
"„Am Freitag?“, sagt Frau Brandt. „Da kann ich leider nicht. Da muss ich … schwimmen.“",
"„Sie? Im März?“",
"„Ja. Man muss etwas für seinen Rücken tun.“ Und schon ist die Tür zu.",
"Herr Lauch kann auch nicht. „Der Papagei ist müde“, sagt er. „Er muss am Freitag früh schlafen, und ich darf ihn nicht allein lassen.“",
"„Ich bin nicht müde“, sagt der Papagei.",
"„Doch!“, sagt Herr Lauch.",
"„Hast du am Freitag Zeit?“, fragt Lili den Studenten.",
"„Schade, nein“, sagt Jonas. „Ich muss Fußball spielen.“",
"„Aber du spielst nie Fußball!“",
"„Das stimmt. Ich fange am Freitag an.“",
"Frau Sonntag sagt auch ab. „Ich habe Kopfschmerzen“, sagt sie.",
"„Jetzt?“",
"„Nein, am Freitag.“",
"Herr Ernst sagt gar nichts. Er holt einen Zettel und liest: „Ich möchte gern kommen, aber ich muss meine Oma besuchen.“ Seine Ohren sind rot. Er kann viel, aber er kann nicht lügen.",
"Und Herr Krume? „Am Freitag will ich nicht feiern, sondern backen“, sagt er.",
"„Und am Samstag?“",
"„Am Samstag kann ich. Aber dann ist es ja zu spät.“ Er hält die Hand vor den Mund und geht schnell in den Keller.",
"Am Abend sitzt Lili allein in der Küche. Sie kann das nicht verstehen. Ein Haus mit neun Personen, und alle haben am Freitag einen Termin! Der Kuchen ist für zehn Leute. Sie darf ihn nicht allein essen, denn dann ist sie am Samstag krank."],
["Am Donnerstag ist es im Haus sehr seltsam. Herr Sonntag trägt eine große Kiste in den Keller. „Das sind Kartoffeln“, sagt er. Aus der Kiste kommt Musik. Frau Brandt trägt neun Stühle nach unten. „Ich will putzen“, sagt sie. Auf der Treppe liegt ein roter Luftballon, und niemand will ihn kennen.",
"Am Freitag um drei klopft es an Lilis Tür. Es ist Emil. „Kannst du mir helfen?“, fragt er. „Ich kann meinen Schuh nicht zumachen.“",
"Lili hilft ihm gern. „Und was machst du heute Abend?“, fragt sie.",
"„Das darf ich nicht sagen“, sagt Emil. „Es ist ein Geheimnis.“",
"„Dann darfst du es nicht sagen.“",
"Emil denkt lange nach. „Nein“, sagt er. „Aber ich kann es malen.“",
"Er malt einen Tisch, viele Leute und einen grünen Vogel. Er malt eine Torte mit Kerzen. In der Mitte steht eine Frau mit einer Schürze. „Das bist du“, sagt Emil. „Wir sind im Keller, um sieben Uhr. Oh!“",
"Jetzt ist er so weiß wie Mehl. Lili lacht, und sie weint auch ein bisschen. „Keine Angst“, sagt sie. „Ich kann auch ein Geheimnis haben. Ich weiß nichts.“",
"Um sieben steht Frau Brandt vor der Tür. „Kannst du bitte schnell mitkommen, Kind? Wir haben ein Problem im Keller. Ein großes!“",
"Im Keller ist es dunkel. „Oh!“, ruft Lili laut. „Nein! So eine Überraschung!“",
"Dann macht jemand das Licht an, und alle singen. Es gibt Musik, Luftballons und Kartoffelsalat. Jonas trägt Fußballschuhe. Herr Ernst muss heute nicht lügen, sondern Torte essen. „Und deine Kopfschmerzen?“, fragt Lili. „Die kommen morgen“, sagt Frau Sonntag und tanzt weiter.",
"„Woher wisst ihr das mit dem Geburtstag?“",
"„Das steht im Mietvertrag“, sagt Frau Brandt. „Dort steht alles.“ Dann sagt sie leise: „Du kannst auch nicht lügen, Lili. Das Licht ist noch aus, und du rufst schon ‚Oh!‘.“",
"Lili sieht zu Emil. Er schläft unter dem Tisch, mit seinem Bild in der Hand. „Sagen Sie es ihm bitte nicht“, sagt sie. „Es ist ein Geheimnis.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"Geburtstag":["birthday","születésnap"],"sagt":["says; (absagen) cancels","mond; (absagen) lemondja"],"Geschenke":["presents","ajándékok"],"backt":["bakes","süt"],"Kuchen":["cake","sütemény"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"schwimmen":["swim","úszni"],"März":["March","március"],"Rücken":["back","hát"],
"tun":["do","tenni"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Papagei":["parrot","papagáj"],"müde":["tired","fáradt"],"früh":["early","korán"],"schlafen":["sleep","aludni"],"Studenten":["students; student","egyetemisták; egyetemista"],"schade":["a pity","kár"],"Jonas":["Jonas","Jonas"],"Fußball":["football","futball"],
"spielen":["play","játszani"],"spielst":["play","játszol"],"stimmt":["(das stimmt) that’s true","(das stimmt) ez igaz"],"fange":["(anfangen) begin","(anfangen) kezdek"],"Sonntag":["Sunday; Sonntag (surname)","vasárnap; Sonntag (vezetéknév)"],"Kopfschmerzen":["headache","fejfájás"],"Ernst":["Ernst (name; ernst means serious)","Ernst (név; ernst: komoly)"],"gar":["(gar nichts) nothing at all","(gar nichts) semmit sem"],"holt":["fetches","hozza"],"Zettel":["note, slip of paper","cédula"],
"gern":["gladly, with pleasure","szívesen"],"Oma":["grandma","nagymama"],"besuchen":["visit","meglátogatni"],"Ohren":["ears","fülek"],"lügen":["lie, tell lies","hazudni"],"Krume":["Krume (surname; also: crumb)","Krume (vezetéknév; morzsa)"],"feiern":["celebrate","ünnepelni"],"backen":["bake","sütni"],"spät":["late","késő, későn"],"Mund":["mouth","száj"],
"Keller":["cellar","pince"],"Küche":["kitchen","konyha"],"Personen":["people","személy"],"Termin":["appointment","időpont, programja"],"essen":["eat","esznek, enni"],"krank":["ill","beteg"],"seltsam":["strange","furcsa"],"trägt":["carries; wears","viszi; visel"],"Kiste":["box","láda"],"Kartoffeln":["potatoes","krumplik"],
"kommt":["comes","jön"],"Musik":["music","zene"],"Stühle":["chairs","székek"],"putzen":["clean","takarítani"],"Treppe":["stairs","lépcső"],"Luftballon":["balloon","léggömb"],"klopft":["(es klopft) there’s a knock","(es klopft) kopognak"],"Lilis":["Lili’s","Lilié, Lili …-ja"],"Emil":["Emil","Emil"],"Schuh":["shoe","cipő"],
"zumachen":["close, do up","becsukni, bekötni"],"machst":["do, are doing","csinálsz"],"Geheimnis":["secret","titok"],"darfst":["may, are allowed to","szabad (neked)"],"malen":["paint, draw","festeni, rajzolni"],"malt":["paints, draws","fest, rajzol"],"Vogel":["bird","madár"],"Torte":["cake, gateau","torta"],"Kerzen":["candles","gyertyák"],"Mitte":["middle","közép"],
"Schürze":["apron","kötény"],"Oh":["oh","ó"],"Mehl":["flour","liszt"],"lacht":["laughs","nevet"],"weint":["cries","sír"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"Angst":["fear","félelem"],"mitkommen":["come along","velem jönni"],"dunkel":["dark","sötét"],"ruft":["calls, shouts","kiált, hív"],
"Überraschung":["surprise","meglepetés"],"macht":["makes; (anmachen) switches on","csinál; (anmachen) felkapcsolja"],"Licht":["light","villany, fény"],"singen":["sing","énekelnek"],"Luftballons":["balloons","léggömbök"],"Kartoffelsalat":["potato salad","krumplisaláta"],"Fußballschuhe":["football boots","futballcipő"],"tanzt":["dances","táncol"],"wisst":["know","tudjátok"],"Mietvertrag":["rental contract","bérleti szerződés"],
"rufst":["call, shout","kiáltasz"],"schläft":["sleeps","alszik"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'The party',hu:'A buli'},words:[
{de:'das Geschenk',en:'the present',hu:'ajándék',forms:['Geschenke']},
{de:'die Überraschung',en:'the surprise',hu:'meglepetés'},
{de:'das Geheimnis',en:'the secret',hu:'titok'},
{de:'die Kerze',en:'the candle',hu:'gyertya',forms:['Kerzen']},
{de:'der Luftballon',en:'the balloon',hu:'léggömb'},
{de:'die Musik',en:'the music',hu:'zene'},
{de:'der Kartoffelsalat',en:'the potato salad',hu:'krumplisaláta'},
{de:'die Leute',en:'the people',hu:'emberek'}]},
{name:{en:'Dates and problems',hu:'Időpontok és gondok'},words:[
{de:'der Termin',en:'the appointment',hu:'időpont'},
{de:'das Problem',en:'the problem',hu:'probléma'},
{de:'die Kopfschmerzen',en:'the headache',hu:'fejfájás'},
{de:'der Mietvertrag',en:'the rental contract',hu:'lakásbérleti szerződés',forms:['im Mietvertrag']},
{de:'der Donnerstag',en:'the Thursday',hu:'csütörtök'},
{de:'der Samstag',en:'the Saturday',hu:'szombat'},
{de:'der März',en:'the March',hu:'március'},
{de:'heute Abend',en:'this evening',hu:'ma este'}]},
{name:{en:'Can, must, want',hu:'Tud, kell, akar'},words:[
{de:'können',en:'can, to be able to',hu:'tudni, -hat, -het',forms:['kann']},
{de:'müssen',en:'must, to have to',hu:'kell, muszáj',forms:['muss']},
{de:'wollen',en:'to want to',hu:'akarni',forms:['will']},
{de:'Zeit haben',en:'to have time',hu:'ráérni',forms:['Hast du am Freitag Zeit']},
{de:'mitkommen',en:'to come along',hu:'vele jönni valakivel',sep:'mit'},
{de:'absagen',en:'to cancel, to say no',hu:'lemondani (egy találkozót)',sep:'ab',forms:['sagt']},
{de:'Fußball spielen',en:'to play football',hu:'focizni',forms:['spielst nie Fußball']},
{de:'besuchen',en:'to visit',hu:'meglátogatni'}]},
{name:{en:'More verbs',hu:'További igék'},words:[
{de:'feiern',en:'to celebrate',hu:'ünnepelni'},
{de:'tanzen',en:'to dance',hu:'táncolni',forms:['tanzt']},
{de:'lesen',en:'to read',hu:'olvasni',forms:['liest']},
{de:'fragen',en:'to ask',hu:'kérdezni',forms:['fragt']},
{de:'lügen',en:'to lie (not tell the truth)',hu:'hazudni'},
{de:'putzen',en:'to clean',hu:'takarítani'},
{de:'schwimmen',en:'to swim',hu:'úszni'},
{de:'tun',en:'to do',hu:'tenni, csinálni'}]},
{name:{en:'Small words',hu:'Kis szavak'},words:[
{de:'leider',en:'unfortunately',hu:'sajnos'},
{de:'schade',en:'a pity',hu:'kár, de kár'},
{de:'allein',en:'alone',hu:'egyedül'},
{de:'nie',en:'never',hu:'soha'},
{de:'schnell',en:'quickly',hu:'gyorsan'},
{de:'denn',en:'because',hu:'mert, ugyanis'},
{de:'sondern',en:'but (instead)',hu:'hanem'},
{de:'gar nichts',en:'nothing at all',hu:'egyáltalán semmi'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'können and müssen',hu:'können és müssen'},
targets:['Da kann ich leider nicht','Er muss am Freitag früh schlafen','Ich muss Fußball spielen','Sie kann das nicht verstehen','Kannst du mir helfen','Ich kann meinen Schuh nicht zumachen'],
text:{en:'können means can, müssen means must or have to. Two things are special. First, ich and er have the same form and no ending: ich kann, er kann. Second, the other verb goes to the very end, in the dictionary form: Ich muss heute bis acht Uhr arbeiten. A verb in two parts becomes one word again: Ich muss früh aufstehen.',hu:'A können azt jelenti: tud, -hat, -het; a müssen azt: kell. Két dolog különleges. Először: az ich és az er alakja egyforma, végződés nélkül: ich kann, er kann. Másodszor: a másik ige a mondat legvégére kerül, szótári alakban: Ich muss heute bis acht Uhr arbeiten. Az elváló ige itt újra egy szó: Ich muss früh aufstehen.'},
table:[['','können','müssen'],['ich, er, sie','*kann*','*muss*'],['du','*kannst*','*musst*'],['wir, Sie','*können*','*müssen*'],['ihr','*könnt*','*müsst*']],
examples:[{de:'Ich kann heute nicht kommen.',en:'I can’t come today.',hu:'Ma nem tudok jönni.'},{de:'Müssen Sie am Samstag arbeiten?',en:'Do you have to work on Saturday? (polite)',hu:'Szombaton dolgoznia kell? (magázva)'},{de:'Anna kann sehr gut kochen.',en:'Anna can cook very well.',hu:'Anna nagyon jól tud főzni.'}],
drill:[{en:'Tom has to work late today.',hu:'Tomnak ma sokáig kell dolgoznia.',de:'Tom ___ (müssen) heute lange arbeiten.',a:'muss'},
{en:'Can you help me, please?',hu:'Tudnál segíteni, kérlek?',de:'___ (können) du mir bitte helfen?',a:'Kannst'},
{en:'We have to get up at six.',hu:'Hatkor kell kelnünk.',de:'Wir ___ (müssen) um sechs aufstehen.',a:'müssen'},
{en:'The child can read already.',hu:'A gyerek már tud olvasni.',de:'Das Kind ___ (können) schon lesen.',a:'kann'},
{en:'I still have to do the shopping today.',hu:'Ma még be kell vásárolnom.',de:'Ich muss heute noch ___. (einkaufen)',a:'einkaufen'}]},
{title:{en:'wollen, möchte and dürfen',hu:'wollen, möchte és dürfen'},
targets:['Ich will putzen','niemand will ihn kennen','Ich möchte gern kommen','ich darf ihn nicht allein lassen','Das darf ich nicht sagen','Sie darf ihn nicht allein essen'],
text:{en:'wollen is a strong wish: Ich will schlafen! To be polite, say möchte: Ich möchte einen Tee trinken. dürfen means you’re allowed: Darf ich hier sitzen? And nicht dürfen means it’s forbidden. Careful: nicht müssen isn’t “must not”, it means you don’t have to. The second verb is at the end every time.',hu:'A wollen erős akarat: Ich will schlafen! Udvariasan möchte kell: Ich möchte einen Tee trinken (szeretnék). A dürfen azt jelenti: szabad. Darf ich hier sitzen? A nicht dürfen pedig azt: tilos. Vigyázz, a nicht müssen nem tiltás, hanem: nem kell. A második ige mindig a végén áll.'},
table:[['','wollen','dürfen','möchte'],['ich, er, sie','*will*','*darf*','*möchte*'],['du','*willst*','*darfst*','*möchtest*'],['wir, Sie','*wollen*','*dürfen*','*möchten*'],['ihr','*wollt*','*dürft*','*möchtet*']],
examples:[{de:'Meine Tochter will Ärztin werden.',en:'My daughter wants to be a doctor.',hu:'A lányom orvos akar lenni.'},{de:'Hier darf man nicht rauchen.',en:'You’re not allowed to smoke here.',hu:'Itt nem szabad dohányozni.'},{de:'Möchtest du mit uns essen?',en:'Would you like to eat with us?',hu:'Szeretnél velünk enni?'}],
drill:[{en:'Mia doesn’t want to eat any soup.',hu:'Mia nem akar levest enni.',de:'Mia ___ (wollen) keine Suppe essen.',a:'will'},
{en:'May I open the window?',hu:'Kinyithatom az ablakot?',de:'___ (dürfen) ich das Fenster aufmachen?',a:'Darf'},
{en:'We want to go to the cinema this evening.',hu:'Ma este moziba akarunk menni.',de:'Wir ___ (wollen) heute Abend ins Kino gehen.',a:'wollen'},
{en:'Dogs aren’t allowed in the supermarket.',hu:'Kutyák nem mehetnek be a szupermarketbe.',de:'Hunde ___ (dürfen) nicht in den Supermarkt.',a:'dürfen'},
{en:'What would you like to have for your birthday?',hu:'Mit szeretnél a születésnapodra?',de:'Was ___ (möchte) du zum Geburtstag haben?',a:'möchtest'}]},
{title:{en:'denn, and nicht … sondern',hu:'denn és nicht … sondern'},
targets:['denn sie will keine Geschenke','denn dann ist sie am Samstag krank','will ich nicht feiern, sondern backen','muss heute nicht lügen, sondern Torte essen'],
text:{en:'denn gives the reason, and the word order doesn’t change: Ich bleibe hier, denn ich bin müde. For “not this, but that” German has a word of its own: sondern. It needs a nicht or kein before it, and it puts the right thing in place of the wrong one: Ich trinke nicht Kaffee, sondern Tee. If both things are true, use aber.',hu:'A denn megmondja az okot, a szórend nem változik: Ich bleibe hier, denn ich bin müde. A „nem ez, hanem az” külön szót kap, akárcsak a magyarban: sondern = hanem. Előtte nicht vagy kein áll: Ich trinke nicht Kaffee, sondern Tee. Ha mindkét dolog igaz, aber kell (de).'},
table:[['word','when?','example'],['*denn*','the reason','…, denn es regnet.'],['*aber*','both are true','klein, aber schön'],['*sondern*','not A, but B','nicht klein, sondern groß']],
examples:[{de:'Das ist nicht mein Hund, sondern Annas Hund.',en:'That’s not my dog but Anna’s.',hu:'Ez nem az én kutyám, hanem Annáé.'},{de:'Ich esse kein Fleisch, sondern nur Gemüse.',en:'I don’t eat meat, only vegetables.',hu:'Nem eszem húst, csak zöldséget.'},{de:'Tom singt, denn er ist glücklich.',en:'Tom is singing because he’s happy.',hu:'Tom énekel, mert boldog.'}],
drill:[{en:'Today isn’t Monday but Tuesday.',hu:'Ma nem hétfő van, hanem kedd.',de:'Heute ist nicht Montag, ___ Dienstag.',a:'sondern'},
{en:'I’m going to bed because it’s late already.',hu:'Megyek aludni, mert már késő van.',de:'Ich gehe schlafen, ___ es ist schon spät.',a:'denn'},
{en:'The room is small but bright.',hu:'A szoba kicsi, de világos.',de:'Das Zimmer ist klein, ___ hell.',a:'aber'},
{en:'We’re not going by bus but by bike.',hu:'Nem busszal megyünk, hanem biciklivel.',de:'Wir fahren nicht mit dem Bus, ___ mit dem Rad.',a:'sondern'},
{en:'Eva isn’t coming along because she has no time.',hu:'Eva nem jön velünk, mert nem ér rá.',de:'Eva kommt nicht mit, ___ sie hat keine Zeit.',a:'denn'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Do you have time?',hu:'Ráérsz?'},lines:[
{who:'Paul',de:'Hast du am Samstag Zeit?',en:'Do you have time on Saturday?',hu:'Ráérsz szombaton?'},
{who:'Eva',de:'Am Samstag muss ich leider putzen.',en:'On Saturday I have to clean, unfortunately.',hu:'Szombaton sajnos takarítanom kell.'},
{who:'Paul',de:'Schade! Ich habe zwei Karten für ein Konzert.',en:'What a pity! I have two tickets for a concert.',hu:'De kár! Van két jegyem egy koncertre.'},
{who:'Eva',de:'Oh! Ich kann auch am Sonntag putzen.',en:'Oh! I can clean on Sunday, too.',hu:'Ó! Vasárnap is tudok takarítani.'},
{who:'Paul',de:'Super! Meine Mutter singt.',en:'Great! My mother’s singing.',hu:'Szuper! Az anyám énekel.'},
{who:'Eva',de:'Am Sonntag? Nein, da kann ich nicht. Ich muss wirklich am Samstag putzen.',en:'On Sunday? No, I can’t then. I really have to clean on Saturday.',hu:'Vasárnap? Nem, akkor nem tudok. Tényleg szombaton kell takarítanom.'}]},
{title:{en:'At the museum',hu:'A múzeumban'},lines:[
{who:'Mia',de:'Darf ich hier ein Foto machen?',en:'May I take a photo here?',hu:'Lehet itt fotózni?'},
{who:'Herr Alt',de:'Nein, das dürfen Sie leider nicht.',en:'No, you’re not allowed to, unfortunately. (polite)',hu:'Nem, sajnos nem lehet.'},
{who:'Mia',de:'Darf ich hier etwas trinken?',en:'May I drink something here?',hu:'Ihatok itt valamit?'},
{who:'Herr Alt',de:'Nein, hier darf man auch nicht trinken.',en:'No, you’re not allowed to drink here either.',hu:'Nem, itt inni sem szabad.'},
{who:'Mia',de:'Und was machen Sie dann hier den ganzen Tag?',en:'And what do you do here all day, then? (polite)',hu:'És akkor Ön mit csinál itt egész nap?'},
{who:'Herr Alt',de:'Ich sage Nein. Das kann ich sehr gut.',en:'I say no. I’m very good at it.',hu:'Nemet mondok. Azt nagyon jól tudom.'}]}
],
sort:[
{title:{en:'Can, must, may',hu:'Tud, kell, szabad'},buckets:[{en:'Ich kann das.',hu:'Tudom.'},{en:'Ich muss das.',hu:'Muszáj.'},{en:'Ich darf das nicht.',hu:'Nem szabad.'}],items:[['gut schwimmen',0],['jeden Tag arbeiten',1],['im Museum essen',2],['drei Sprachen sprechen',0],['die Rechnung bezahlen',1],['im Kino telefonieren',2],['Gitarre spielen',0],['zum Zahnarzt gehen',1],['bei Rot über die Straße gehen',2]]},
{title:{en:'Yes, no or maybe?',hu:'Igen, nem vagy talán?'},buckets:[{en:'yes',hu:'igen'},{en:'no',hu:'nem'},{en:'maybe',hu:'talán'}],items:[['Ja, gern!',0],['Da kann ich leider nicht.',1],['Vielleicht, ich weiß es noch nicht.',2],['Super, ich komme!',0],['Schade, ich muss arbeiten.',1],['Ich muss meine Frau fragen.',2],['Natürlich habe ich Zeit!',0],['Ich habe schon einen Termin.',1],['Mal sehen!',2]]}
],
spot:[
{de:'Ich kann gut schwimme.',bad:'schwimme',fix:'Ich kann gut schwimmen.',en:'I can swim well.',hu:'Jól tudok úszni.',why:{en:'the second verb: dictionary form',hu:'a második ige szótári alakban áll'}},
{de:'Er musst heute arbeiten.',bad:'musst',fix:'Er muss heute arbeiten.',en:'He has to work today.',hu:'Ma dolgoznia kell. (férfi)',why:{en:'er muss: no ending',hu:'er muss: nincs végződés'}},
{de:'Ich muss gehen jetzt nach Hause.',bad:'gehen',fix:'Ich muss jetzt nach Hause gehen.',en:'I have to go home now.',hu:'Most haza kell mennem.',why:{en:'the second verb goes to the end',hu:'a második ige a végére kerül'}},
{de:'Das ist nicht Tee, aber Kaffee.',bad:'aber',fix:'Das ist nicht Tee, sondern Kaffee.',en:'This isn’t tea but coffee.',hu:'Ez nem tea, hanem kávé.',why:{en:'not A, but B: sondern',hu:'nem ez, hanem az: sondern'}},
{de:'Willt du mit uns tanzen?',bad:'Willt',fix:'Willst du mit uns tanzen?',en:'Do you want to dance with us?',hu:'Akarsz velünk táncolni?',why:{en:'du willst',hu:'du willst'}},
{de:'Ich kann nicht mitkommen, sondern ich habe Kopfschmerzen.',bad:'sondern',fix:'Ich kann nicht mitkommen, denn ich habe Kopfschmerzen.',en:'I can’t come along because I have a headache.',hu:'Nem tudok veletek menni, mert fáj a fejem.',why:{en:'this is the reason: denn',hu:'ez az ok: denn'}},
{de:'Darfe ich hier sitzen?',bad:'Darfe',fix:'Darf ich hier sitzen?',en:'May I sit here?',hu:'Leülhetek ide?',why:{en:'ich darf: no ending',hu:'ich darf: nincs végződés'}},
{de:'Mein Sohn will nicht aufsteht.',bad:'aufsteht',fix:'Mein Sohn will nicht aufstehen.',en:'My son doesn’t want to get up.',hu:'A fiam nem akar felkelni.',why:{en:'the verb is one word again, dictionary form',hu:'az ige újra egy szó, szótári alakban'}}
],
truefalse:[
{de:'Lili sagt allen: „Ich habe Geburtstag.“',ok:false,en:'Lili tells everybody: “It’s my birthday.”',hu:'Lili mindenkinek elmondja: „Születésnapom van.”',why:{en:'She doesn’t tell anybody.',hu:'Senkinek sem mondja el.'}},
{de:'Jonas spielt nie Fußball.',ok:true,en:'Jonas never plays football.',hu:'Jonas sosem focizik.'},
{de:'Herr Ernst kann sehr gut lügen.',ok:false,en:'Mr Ernst can lie very well.',hu:'Ernst úr nagyon jól tud hazudni.',why:{en:'He can’t lie; his ears are red.',hu:'Nem tud hazudni, vörös a füle.'}},
{de:'Frau Brandt trägt neun Stühle in den Keller.',ok:true,en:'Mrs Brandt carries nine chairs into the cellar.',hu:'Brandt asszony kilenc széket visz a pincébe.'},
{de:'Emil sagt Lili kein Wort und malt auch nichts.',ok:false,en:'Emil doesn’t say a word to Lili and doesn’t draw anything either.',hu:'Emil egy szót sem szól Lilinek, és nem is rajzol semmit.',why:{en:'He draws the whole party.',hu:'Lerajzolja az egész bulit.'}},
{de:'Die Party ist im Keller.',ok:true,en:'The party is in the cellar.',hu:'A buli a pincében van.'},
{de:'Frau Brandt kennt den Geburtstag von Emil.',ok:false,en:'Mrs Brandt knows about the birthday from Emil.',hu:'Brandt asszony Emiltől tud a születésnapról.',why:{en:'It is in the rental contract.',hu:'A bérleti szerződésben áll.'}},
{de:'Lili ruft zu spät „Oh!“.',ok:false,en:'Lili calls “Oh!” too late.',hu:'Lili túl későn kiált „Oh!”-t.',why:{en:'She calls it too early: the light is still off.',hu:'Túl korán: még nem ég a lámpa.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to have time on Friday',hu:'pénteken ráérni',de:'am Freitag Zeit ___',a:'haben'},
{en:'to come along to the cinema',hu:'eljönni a moziba valakivel',de:'ins Kino ___',a:'mitkommen'},
{en:'to cancel the appointment',hu:'lemondani az időpontot',de:'den Termin ___',a:'absagen'},
{en:'to play football in the park',hu:'focizni a parkban',de:'im Park Fußball ___',a:'spielen'},
{en:'to visit Grandma in Vienna',hu:'meglátogatni a nagymamát Bécsben',de:'die Oma in Wien ___',a:'besuchen'},
{en:'to clean the flat all Saturday',hu:'egész szombaton a lakást takarítani',de:'den ganzen Samstag die Wohnung ___',a:'putzen'},
{en:'to swim in the sea',hu:'a tengerben úszni',de:'im Meer ___',a:'schwimmen'},
{en:'to sing a song',hu:'elénekelni egy dalt',de:'ein Lied ___',a:'singen'},
{en:'to have a secret',hu:'titkot rejtegetni',de:'ein Geheimnis ___',a:'haben'},
{en:'to light a candle',hu:'gyertyát gyújtani',de:'eine Kerze ___',a:'anmachen',ok:['haben']}
],
gaps:[
{en:'Shh! That’s a secret! Don’t tell anybody!',hu:'Pszt! Ez titok! Ne mondd el senkinek!',de:'Pst! Das ist ein ___! Sag es niemandem!',a:'Geheimnis'},
{en:'There are six candles on the cake because Mia is turning six.',hu:'Hat gyertya van a tortán, mert Mia hatéves lesz.',de:'Auf der Torte sind sechs ___, denn Mia wird sechs.',a:'Kerzen'},
{en:'I have a dentist’s appointment at three.',hu:'Háromkor időpontom van a fogorvosnál.',de:'Um drei habe ich einen ___ beim Zahnarzt.',a:'Termin'},
{en:'You’re not coming? What a pity!',hu:'Nem jössz? De kár!',de:'Du kommst nicht? Wie ___!',a:'schade'},
{en:'After eight hours at the computer I always have a headache.',hu:'Nyolc óra számítógépezés után mindig fáj a fejem.',de:'Nach acht Stunden am Computer habe ich immer ___.',a:'Kopfschmerzen'},
{en:'My husband is in Berlin, and the children are at school. I’m all alone at home.',hu:'A férjem Berlinben van, a gyerekek iskolában. Teljesen egyedül vagyok otthon.',de:'Mein Mann ist in Berlin, und die Kinder sind in der Schule. Ich bin ganz ___ zu Hause.',a:'allein'},
{en:'Please turn the music down! I want to sleep.',hu:'Halkítsd le, kérlek, a zenét! Aludni akarok.',de:'Mach bitte die ___ leise! Ich will schlafen.',a:'Musik'},
{en:'I’ll make coffee, and you buy the presents for Grandma. (you all)',hu:'Én kávét főzök, ti pedig megveszitek a nagymama ajándékait.',de:'Ich mache Kaffee, und ihr kauft die ___ für Oma.',a:'Geschenke'},
{en:'That isn’t sugar, it’s salt!',hu:'Ez nem cukor, hanem só!',de:'Das ist nicht Zucker, ___ Salz!',a:'sondern'},
{en:'Paul never drinks coffee. He doesn’t like it.',hu:'Paul sosem iszik kávét. Nem szereti.',de:'Paul trinkt ___ Kaffee. Er mag ihn nicht.',a:'nie'},
{en:'Come quickly! The bus leaves in a minute!',hu:'Gyere gyorsan! Egy perc múlva indul a busz!',de:'Komm ___! Der Bus fährt in einer Minute!',a:'schnell',ok:['mit']},
{en:'In the rental contract it says: no dogs, no cats and no loud music.',hu:'A bérleti szerződésben ez áll: se kutya, se macska, se hangos zene.',de:'Im ___ steht: Keine Hunde, keine Katzen und keine laute Musik.',a:'Mietvertrag'}
],

/* ---------- Build ---------- */
build:[
{en:'Unfortunately I can’t come along on Saturday.',hu:'Sajnos szombaton nem tudok veletek menni.',de:'Leider kann ich am Samstag nicht mitkommen.',ok:['Ich kann am Samstag leider nicht mitkommen.','Am Samstag kann ich leider nicht mitkommen.']},
{en:'My daughter has to play the piano every evening.',hu:'A lányomnak minden este zongoráznia kell.',de:'Meine Tochter muss jeden Abend Klavier spielen.',ok:['Jeden Abend muss meine Tochter Klavier spielen.']},
{en:'May I have your phone for a moment? (polite)',hu:'Elkérhetem egy percre a telefonját?',de:'Darf ich kurz Ihr Telefon haben?'},
{en:'We want to cook together this evening.',hu:'Ma este együtt akarunk főzni.',de:'Wir wollen heute Abend zusammen kochen.',ok:['Heute Abend wollen wir zusammen kochen.']},
{en:'I don’t drink coffee, I drink tea.',hu:'Nem kávét iszom, hanem teát.',de:'Ich trinke nicht Kaffee, sondern Tee.'},
{en:'Paul is cancelling because he’s ill.',hu:'Paul lemondja, mert beteg.',de:'Paul sagt ab, denn er ist krank.'},
{en:'My father can dance very well.',hu:'Az apám nagyon jól tud táncolni.',de:'Mein Vater kann sehr gut tanzen.'},
{en:'Do you have a bit of time on Thursday?',hu:'Van egy kis időd csütörtökön?',de:'Hast du am Donnerstag ein bisschen Zeit?',cap:true},
{en:'Unfortunately you’re not allowed to swim here.',hu:'Itt sajnos nem szabad úszni.',de:'Hier darf man leider nicht schwimmen.',ok:['Leider darf man hier nicht schwimmen.']},
{en:'When do the children have to go to bed?',hu:'Mikor kell a gyerekeknek lefeküdniük?',de:'Wann müssen die Kinder ins Bett gehen?'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich kann nicht kommen, ___ ich muss arbeiten.',options:['denn','sondern','aber','oder'],a:0,en:'I can’t come because I have to work.',hu:'Nem tudok jönni, mert dolgoznom kell.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Das ist nicht mein Bruder, ___ mein Cousin.',options:['aber','sondern','denn','dann'],a:1,en:'That’s not my brother but my cousin.',hu:'Ez nem a bátyám, hanem az unokatestvérem.',why:{en:'not A, but B: sondern',hu:'nem ez, hanem az: sondern'}},
{de:'Ich möchte gern mitkommen, ___ ich habe keine Zeit.',options:['sondern','denn','aber','oder'],a:2,en:'I’d like to come along, but I have no time.',hu:'Szívesen veletek mennék, de nincs időm.',why:{en:'a wish, then a problem: aber',hu:'egy kívánság, aztán egy gond: aber'}},
{de:'Wir gehen nicht ins Café, ___ in den Park.',options:['denn','aber','dann','sondern'],a:3,en:'We’re not going to the café but to the park.',hu:'Nem a kávézóba megyünk, hanem a parkba.',why:{en:'not A, but B: sondern',hu:'nem ez, hanem az: sondern'}},
{de:'Mia ist traurig, ___ sie darf keinen Hund haben.',options:['denn','aber','oder','sondern'],a:0,en:'Mia is sad because she isn’t allowed to have a dog.',hu:'Mia szomorú, mert nem lehet kutyája.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Der Kuchen ist nicht schön, ___ er ist sehr lecker.',options:['denn','aber','dann','oder'],a:1,en:'The cake isn’t pretty, but it’s delicious.',hu:'A sütemény nem szép, de nagyon finom.',why:{en:'both things are true: aber',hu:'mindkettő igaz: aber'}},
{de:'Müsst ihr am Samstag arbeiten, ___ habt ihr frei?',options:['sondern','denn','oder','aber'],a:2,en:'Do you have to work on Saturday, or are you off? (you all)',hu:'Szombaton dolgoznotok kell, vagy szabadok vagytok?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Zuerst muss ich putzen, ___ kann ich mitkommen.',options:['sondern','dann','denn','aber'],a:1,en:'First I have to clean, then I can come along.',hu:'Először takarítanom kell, aztán veletek tudok menni.',why:{en:'the next step, with the verb right after it: dann',hu:'a következő lépés, rögtön utána az ige: dann'}}
],
connect:[
{x:'Ich gehe nicht schwimmen.',y:'Das Wasser ist zu kalt.',use:'denn',de:'Ich gehe nicht schwimmen, denn das Wasser ist zu kalt.',en:'I’m not going swimming because the water is too cold.',hu:'Nem megyek úszni, mert túl hideg a víz.'},
{x:'Eva will tanzen.',y:'Eva hat keine Schuhe.',use:'aber',de:'Eva will tanzen, aber sie hat keine Schuhe.',ok:['Eva will tanzen, aber Eva hat keine Schuhe.','Eva will tanzen, aber hat keine Schuhe.'],en:'Eva wants to dance, but she has no shoes.',hu:'Eva táncolni akar, de nincs cipője.'},
{x:'Das ist kein Problem.',y:'Das ist eine Idee.',use:'sondern',de:'Das ist kein Problem, sondern eine Idee.',ok:['Das ist kein Problem, sondern das ist eine Idee.'],en:'That’s not a problem but an idea.',hu:'Ez nem probléma, hanem egy ötlet.'},
{x:'Die Party ist nicht am Freitag.',y:'Die Party ist am Samstag.',use:'sondern',de:'Die Party ist nicht am Freitag, sondern am Samstag.',en:'The party isn’t on Friday but on Saturday.',hu:'A buli nem pénteken lesz, hanem szombaton.'},
{x:'Tom muss absagen.',y:'Seine Tochter hat Fieber.',use:'denn',de:'Tom muss absagen, denn seine Tochter hat Fieber.',en:'Tom has to cancel because his daughter has a temperature.',hu:'Tomnak le kell mondania, mert a lánya lázas.'},
{x:'Ich kann singen.',y:'Ich kann nicht tanzen.',use:'aber',de:'Ich kann singen, aber ich kann nicht tanzen.',ok:['Ich kann singen, aber nicht tanzen.','Ich kann singen, aber tanzen kann ich nicht.'],en:'I can sing, but I can’t dance.',hu:'Énekelni tudok, de táncolni nem.'},
{x:'Paul wohnt nicht allein.',y:'Paul wohnt bei seiner Oma.',use:'sondern',de:'Paul wohnt nicht allein, sondern bei seiner Oma.',ok:['Paul wohnt nicht allein, sondern er wohnt bei seiner Oma.'],en:'Paul doesn’t live alone but with his grandma.',hu:'Paul nem egyedül lakik, hanem a nagymamájánál.'},
{x:'Wir müssen leise sein.',y:'Das Kind schläft.',use:'denn',de:'Wir müssen leise sein, denn das Kind schläft.',en:'We have to be quiet because the child’s asleep.',hu:'Halkan kell lennünk, mert alszik a gyerek.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I can’t today.',hu:'Ma nem tudok.',de:'Ich kann heute nicht.',ok:['Heute kann ich nicht.']},
{en:'I have to go now.',hu:'Most mennem kell.',de:'Ich muss jetzt gehen.',ok:['Jetzt muss ich gehen.','Ich muss jetzt los.']},
{en:'Can you come along?',hu:'Velem tudsz jönni?',de:'Kannst du mitkommen?',ok:['[Können Sie/Kannst du/Könnt ihr] mitkommen?']},
{en:'May I sit here?',hu:'Leülhetek ide?',de:'Darf ich hier sitzen?',ok:['[Darf/Kann] ich [hier/mich hier] [sitzen/hinsetzen]?']},
{en:'He doesn’t want to sleep.',hu:'Nem akar aludni. (férfi)',de:'Er will nicht schlafen.'},
{en:'Do you have time tomorrow?',hu:'Ráérsz holnap?',de:'Hast du morgen Zeit?',ok:['[Hast du/Haben Sie/Habt ihr] morgen Zeit?']},
{en:'Unfortunately I have to work.',hu:'Sajnos dolgoznom kell.',de:'Leider muss ich arbeiten.',ok:['Ich muss leider arbeiten.']},
{en:'I’d like an appointment, please.',hu:'Szeretnék egy időpontot kérni.',de:'Ich möchte einen Termin, bitte.',ok:['Ich [möchte/brauche] einen Termin, bitte.','Ich [möchte/brauche] bitte einen Termin.']},
{en:'This isn’t tea, it’s coffee.',hu:'Ez nem tea, hanem kávé.',de:'Das ist kein Tee, sondern Kaffee.',ok:['Das ist nicht Tee, sondern Kaffee.']},
{en:'We don’t have to get up.',hu:'Nem kell felkelnünk.',de:'Wir müssen nicht aufstehen.'},
{en:'She can cook well.',hu:'Jól tud főzni. (nő)',de:'Sie kann gut kochen.',ok:['Sie kocht gut.']},
{en:'Happy birthday!',hu:'Boldog születésnapot!',de:'Alles Gute zum Geburtstag!',ok:['Herzlichen Glückwunsch zum Geburtstag!']}
],
fromStory:[
{en:'Do you have time on Friday?',hu:'Ráérsz pénteken?',de:'Hast du am Freitag Zeit?'},
{en:'I have a headache',hu:'Fáj a fejem',de:'Ich habe Kopfschmerzen'},
{en:'Can you help me?',hu:'Tudsz segíteni?',de:'Kannst du mir helfen?'},
{en:'I’m not allowed to say that',hu:'Ezt nem mondhatom el',de:'Das darf ich nicht sagen'},
{en:'It’s a secret.',hu:'Ez titok.',de:'Es ist ein Geheimnis.'},
{en:'We have a problem in the cellar.',hu:'Van egy kis gondunk a pincében.',de:'Wir haben ein Problem im Keller.'}
],

/* ---------- Talk ---------- */
talk:{de:'Lade einen Freund ein! Er kann nicht. Findet einen neuen Termin!',en:'Invite a friend! They can’t come. Find a new date!',hu:'Hívd meg egy barátodat! Nem tud jönni. Keressetek új időpontot!',
steps:[
{name:{en:'The question',hu:'A kérdés'},say:['Hast du am … Zeit?','Möchtest du … ?','Kommst du mit?']},
{name:{en:'The problem',hu:'A gond'},say:['Leider kann ich nicht, denn …','Ich muss …']},
{name:{en:'A new date',hu:'Új időpont'},say:['Kannst du am … ?','Nicht am …, sondern am …']},
{name:{en:'What can you do together?',hu:'Mit csinálhattok együtt?'},say:['Wir können …','Ich will nicht …, sondern …']}],
words:['können','müssen','wollen','dürfen','möchten','denn','aber','sondern','leider','Zeit haben','mitkommen'],
model:'Hallo Eva! Hast du am Freitag Zeit? Wir wollen in den Park gehen und Fußball spielen. Möchtest du mitkommen? Du musst nicht spielen, du kannst auch nur Kuchen essen. Ach, du musst arbeiten? Schade! Kannst du am Samstag? Dann gehen wir nicht in den Park, sondern in den Keller, denn am Samstag regnet es. Dort dürfen wir laut sein. Ich bringe Musik mit, aber ich kann nicht tanzen. Kannst du es mir zeigen?'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Phone call',hu:'Telefonhívás'},setting:{en:'A call to the doctor’s.',hu:'Hívás az orvosi rendelőbe.'},lines:[
{who:'Frau Weiß',de:'Praxis Doktor Kern, guten Tag!',en:'Doctor Kern’s surgery, good day!',hu:'Kern doktornő rendelője, jó napot!'},
{who:'Marco',de:'Guten Tag, ich brauche einen Termin. Ich habe seit gestern Kopfschmerzen.',en:'Good day, I need an appointment. I’ve had a headache since yesterday.',hu:'Jó napot, időpontra van szükségem. Tegnap óta fáj a fejem.'},
{who:'Frau Weiß',de:'Können Sie am Donnerstag um neun?',en:'Can you come on Thursday at nine? (polite)',hu:'Csütörtökön kilenckor megfelel Önnek?'},
{who:'Marco',de:'Da muss ich leider arbeiten.',en:'I have to work then, unfortunately.',hu:'Akkor sajnos dolgoznom kell.'},
{who:'Frau Weiß',de:'Und am Freitag um vier?',en:'And on Friday at four?',hu:'És pénteken négykor?'},
{who:'Marco',de:'Da spiele ich Fußball. Darf ich am Samstag kommen?',en:'I play football then. May I come on Saturday?',hu:'Akkor focizom. Jöhetek szombaton?'},
{who:'Frau Weiß',de:'Am Samstag ist hier niemand. Aber die Kopfschmerzen sind dann vielleicht auch weg.',en:'On Saturday there’s nobody here. But maybe the headache will be gone by then, too.',hu:'Szombaton nincs itt senki. De addigra talán a fejfájás is elmúlik.'}],
questions:[
{q:'Was hat Marco?',en:'What’s wrong with Marco?',hu:'Mi baja van Marcónak?',options:['Fieber','Kopfschmerzen','Keine Zeit'],a:1},
{q:'Was macht er am Freitag um vier?',en:'What does he do on Friday at four?',hu:'Mit csinál pénteken négykor?',options:['Er spielt Fußball.','Er arbeitet.','Er schläft.'],a:0},
{q:'Warum kann er am Samstag nicht kommen?',en:'Why can’t he come on Saturday?',hu:'Miért nem jöhet szombaton?',options:['Er muss arbeiten.','Er hat Geburtstag.','Dann ist niemand da.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Ben can’t come tonight.',hu:'Ben nem tud jönni ma este.'},lines:[
{who:'Ben',de:'Hallo Mia, hier ist Ben. Ich kann heute Abend leider nicht zu deiner Party kommen. Ich muss lernen, denn morgen habe ich eine Prüfung.',en:'Hello Mia, this is Ben. Unfortunately I can’t come to your party tonight. I have to study because I have an exam tomorrow.',hu:'Szia, Mia, itt Ben. Ma este sajnos nem tudok elmenni a bulidra. Tanulnom kell, mert holnap vizsgám van.'},
{who:'Ben',de:'Nein, das stimmt nicht. Ich kann nicht lügen. Ich habe kein Geschenk für dich, und ich kann auch nicht tanzen. Aber ich habe eine große Torte. Darf ich vielleicht nur die Torte bringen?',en:'No, that isn’t true. I can’t lie. I don’t have a present for you, and I can’t dance either. But I have a big cake. Maybe I can just bring the cake?',hu:'Nem, ez nem igaz. Nem tudok hazudni. Nincs ajándékom számodra, és táncolni sem tudok. De van egy nagy tortám. Esetleg elvihetem csak a tortát?'}],
questions:[
{q:'Was sagt Ben zuerst?',en:'What does Ben say first?',hu:'Mit mond Ben először?',options:['Ich muss lernen.','Ich bin krank.','Ich muss arbeiten.'],a:0},
{q:'Was hat Ben nicht?',en:'What doesn’t Ben have?',hu:'Mije nincs Bennek?',options:['Eine Torte','Ein Geschenk','Ein Telefon'],a:1},
{q:'Was will er bringen?',en:'What does he want to bring?',hu:'Mit akar vinni?',options:['Musik','Einen Luftballon','Eine Torte'],a:2}]},
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'At the swimming pool.',hu:'Az uszodában.'},lines:[
{who:'Ansage',de:'Liebe Gäste, bitte denken Sie an unsere Regeln: Sie müssen zuerst duschen, dann dürfen Sie schwimmen. Sie dürfen im Wasser nicht essen. Kinder unter sechs dürfen nicht allein schwimmen, sondern nur mit Mama oder Papa. Und noch etwas: Singen Sie bitte nicht unter der Dusche! Sie können es leider alle nicht.',en:'Dear guests, please remember our rules: you have to shower first, then you may swim. You’re not allowed to eat in the water. Children under six may not swim alone but only with Mum or Dad. And one more thing: please don’t sing in the shower! Unfortunately none of you can. (polite)',hu:'Kedves vendégeink, kérjük, gondoljanak a szabályainkra: először zuhanyozni kell, aztán szabad úszni. A vízben nem szabad enni. Hat év alatti gyerekek nem úszhatnak egyedül, hanem csak anyával vagy apával. És még valami: kérjük, ne énekeljenek a zuhany alatt! Sajnos egyikük sem tud. (magázva)'}],
questions:[
{q:'Was muss man zuerst tun?',en:'What do you have to do first?',hu:'Mit kell először csinálni?',options:['Essen','Duschen','Singen'],a:1},
{q:'Wer darf nicht allein schwimmen?',en:'Who isn’t allowed to swim alone?',hu:'Ki nem úszhat egyedül?',options:['Kinder unter sechs','Mama und Papa','Alle Gäste'],a:0},
{q:'Wo darf man nicht singen?',en:'Where are you not allowed to sing?',hu:'Hol nem szabad énekelni?',options:['Im Wasser','Im Café','Unter der Dusche'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends plan a surprise.',hu:'Két barát meglepetést tervez.'},lines:[
{who:'Tom',de:'Anna wird am Samstag dreißig. Wollen wir feiern?',en:'Anna’s turning thirty on Saturday. Shall we celebrate?',hu:'Anna szombaton harmincéves lesz. Ünnepeljünk?'},
{who:'Eva',de:'Ja! Aber sie darf nichts wissen. Es ist eine Überraschung!',en:'Yes! But she mustn’t know anything. It’s a surprise!',hu:'Igen! De nem tudhat róla. Ez meglepetés!'},
{who:'Tom',de:'Kannst du die Musik machen?',en:'Can you do the music?',hu:'Tudod intézni a zenét?'},
{who:'Eva',de:'Ja, und du musst die Kerzen kaufen. Dreißig!',en:'Yes, and you have to buy the candles. Thirty!',hu:'Igen, és neked kell gyertyát venned. Harmincat!'},
{who:'Tom',de:'Und wo feiern wir?',en:'And where do we celebrate?',hu:'És hol ünneplünk?'},
{who:'Eva',de:'Bei Anna. Ihre Wohnung ist so schön groß.',en:'At Anna’s. Her flat is so nice and big.',hu:'Annánál. Olyan szép nagy a lakása.'},
{who:'Tom',de:'Aber dann müssen wir sie doch fragen!',en:'But then we have to ask her!',hu:'De akkor meg kell kérdeznünk!'}],
questions:[
{q:'Wie alt wird Anna?',en:'How old is Anna going to be?',hu:'Hány éves lesz Anna?',options:['Dreizehn','Dreißig','Dreiunddreißig'],a:1},
{q:'Was muss Tom kaufen?',en:'What does Tom have to buy?',hu:'Mit kell Tomnak vennie?',options:['Kerzen','Musik','Luftballons'],a:0},
{q:'Wo wollen sie feiern?',en:'Where do they want to celebrate?',hu:'Hol akarnak ünnepelni?',options:['Bei Tom','Im Keller','Bei Anna'],a:2}]}
],
dictation:[
{de:'Ich kann am Donnerstag leider nicht kommen.',en:'Unfortunately I can’t come on Thursday.',hu:'Csütörtökön sajnos nem tudok jönni.'},
{de:'Wir müssen heute noch die Küche putzen.',en:'We still have to clean the kitchen today.',hu:'Ma még ki kell takarítanunk a konyhát.'},
{de:'Darfst du am Abend allein ins Kino gehen?',en:'Are you allowed to go to the cinema alone in the evening?',hu:'Elmehetsz este egyedül moziba?'},
{de:'Das ist kein Problem, sondern eine Überraschung.',en:'That’s not a problem but a surprise.',hu:'Ez nem probléma, hanem meglepetés.'},
{de:'Meine Oma will mit achtzig noch schwimmen lernen.',en:'My grandma wants to learn to swim at eighty.',hu:'A nagymamám nyolcvanévesen még meg akar tanulni úszni.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'You can’t come to a party. Cancel politely and give the reason.',hu:'Nem tudsz elmenni egy buliba. Mondd le udvariasan, és írd meg az okát!'},words:['absagen','leider','müssen','der Samstag','denn','schade'],model:'Liebe Mia, ich muss leider absagen. Ich kann am Samstag nicht zu deiner Party kommen, denn ich muss arbeiten. Das ist so schade! Darf ich dich am Sonntag besuchen? Ich bringe Kuchen mit. Dein Tom'},
{task:{en:'Write to your neighbours: there’s going to be a party, and it will be loud.',hu:'Írj a szomszédaidnak: buli lesz, és hangos!'},words:['feiern','die Musik','die Leute','tanzen','das Problem','heute Abend'],model:'Liebe Nachbarn, ich feiere heute Abend meinen Geburtstag. Es kommen viele Leute, und wir wollen tanzen. Die Musik ist vielleicht ein bisschen laut. Ist das ein Problem? Dann kommen Sie bitte mit! Es gibt Torte für alle. Ihre Eva'},
{task:{en:'What can you do well, what do you have to do every day, and what do you never want to do?',hu:'Mit tudsz jól, mit kell minden nap csinálnod, és mit nem akarsz soha?'},words:['können','müssen','wollen','schwimmen','putzen','nie'],model:'Ich kann gut schwimmen, und ich kann auch ein bisschen kochen. Jeden Tag muss ich früh aufstehen und arbeiten. Am Samstag muss ich putzen. Das mache ich nicht gern. Ich will nie in einem Büro arbeiten, denn ich kann nicht lange sitzen.'}
]
});
