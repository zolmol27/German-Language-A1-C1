/* ==========================================================================
   Chapter 5, level A1: Vier Uhr morgens (Four in the morning)
   Grammar: telling the time; separable verbs; um, am, im, von … bis, and the verb
   in second place. Verbs with extra words: aufstehen, anfangen, einkaufen,
   fernsehen. Connectors: zuerst, dann, danach.
   Listening: a radio programme at six, a voicemail from the boss, two students, an
   announcement in a shop; dictation.
   Content only; the page is ch05.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch05',n:5,level:'A1',
title:'Vier Uhr morgens',
titles:{en:'Four in the morning',hu:'Hajnali négy'},
blurb:{en:'Lili’s new job starts at four in the morning. Her alarm clock wakes the whole house, except Lili.',hu:'Lili új munkája hajnali négykor kezdődik. Az ébresztőórája felébreszti az egész házat, kivéve Lilit.'},
names:['Lili','Krume','Emil','Jonas','Brandt','Lauch','Anna','Tom','Paul','Eva','Mia','Ben','Marco','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],

/* ---------- Story ---------- */
pages:
[
["Lili braucht Arbeit. An der Bäckerei Krume hängt ein Zettel: „Wir suchen Hilfe! Montag bis Freitag.“ Lili geht sofort hinein.",
"„Backst du gern?“, fragt Herr Krume. Er hat Mehl [im Bart|in his beard|a szakállában].",
"„Ja, sehr gern! Wann fange ich an?“",
"„Am Montag um vier.“",
"„Um vier Uhr am Nachmittag?“",
"„Nein“, sagt Herr Krume. „Um vier Uhr morgens. Um sechs Uhr kommen die Leute, und dann ist das Brot schon fertig.“",
"Lili kauft einen Wecker. Er ist klein und rot, und er ist sehr laut. Am Sonntag geht sie früh ins Bett. Sie stellt den Wecker auf Viertel nach drei. Dann schläft sie ein.",
"Um Viertel nach drei klingelt der Wecker. Frau Brandt wacht auf. Herr Lauch wacht auf, und der Papagei wacht auch auf. Jonas steht auf und duscht, denn er denkt: Es ist sieben! Im zweiten Stock macht Familie Sonntag das Licht an. Nur eine Person schläft weiter: Lili.",
"Um halb vier stehen sechs Nachbarn vor ihrer Tür, alle im Schlafanzug. Sie klopfen, und sie rufen: „Lili! Steh auf!“",
"Der Wecker klingelt immer noch. Endlich, um Viertel vor vier, öffnet Lili die Tür. „Guten Morgen“, sagt sie. „Warum seid ihr schon so früh wach?“",
"Sie zieht schnell ihre Schuhe an und läuft los. Um fünf nach vier ist sie in der Bäckerei.",
"„Du kommst zu spät“, sagt Herr Krume.",
"„Fünf Minuten!“, sagt Lili.",
"„Der Ofen ist seit sechzig Jahren pünktlich“, sagt Herr Krume.",
"Die Arbeit fängt sofort an. Zuerst macht Lili zweihundert Brötchen. Dann kocht sie Kaffee, und danach räumt sie auf. Um zwölf hört sie auf. Sie kauft noch schnell ein, sieht ein bisschen fern und schläft auf dem Stuhl ein."],
["Am Dienstag hat Lili zwei Wecker. Um Viertel nach drei klingeln beide, und die Hunde in der ganzen Straße wachen auf. Lili schläft.",
"Am Mittwoch stellt sie die zwei Wecker in einen großen Topf. Jetzt ist es so laut wie im Bahnhof. In der Straße gehen vierzig Lichter an. Lili schläft.",
"Am Donnerstagabend sitzen alle Nachbarn auf der Treppe. Sie sind blass und sehr müde. Frau Brandt schläft ein, mit der Tasse in der Hand.",
"„Ich arbeite von vier bis zwölf“, sagt Lili leise. „Und ihr steht jeden Tag mit mir auf. Das tut mir so leid! Vielleicht höre ich mit der Arbeit auf.“",
"„Nein!“, rufen alle. „Dein Brot ist so gut!“",
"In der Nacht klingelt der Wecker wieder. Dieses Mal ist Lilis Tür offen, und die Nachbarn kommen herein. Sie singen, sie klatschen, und Herr Lauch spielt Trompete. Lili schläft.",
"Emil steht neben dem Bett. Er ist müde, und er hat Hunger. „Gibt es heute Kuchen?“, fragt er ganz leise.",
"Lili öffnet sofort die Augen. „Kuchen? Wo?“",
"Alle sehen Emil an. Dann sehen sie den Papagei an. „Kuchen“, sagt der Papagei leise. „Sehr gut.“",
"Seit diesem Tag braucht Lili keinen Wecker mehr. Der Papagei schläft in der Woche bei ihr. Um Viertel nach drei sagt er nur ein Wort, und sie steht auf. Zuerst duscht sie, dann frühstückt sie, und um halb vier geht sie los. Das Haus schläft. Es ist ganz still.",
"Aber am Montag um vier klopft es an der Tür von der Bäckerei. Herr Krume öffnet. Draußen ist es dunkel, und dort stehen sechs Leute im Schlafanzug.",
"„Wir wachen jetzt immer um Viertel nach drei auf“, sagt Frau Brandt. „Gibt es schon Kaffee?“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"Bäckerei":["bakery","pékség"],"Krume":["Krume (surname; also: crumb)","Krume (vezetéknév; morzsa)"],"hängt":["hangs","lóg"],"Zettel":["note, slip of paper","cédula"],"suchen":["look for","keresünk, keressük"],"Hilfe":["help","segítség"],"geht":["goes","megy"],"hinein":["in, into it","be"],"backst":["bake","sütsz"],
"gern":["gladly, with pleasure","szívesen"],"Mehl":["flour","liszt"],"fange":["(anfangen) begin","(anfangen) kezdek"],"Nachmittag":["afternoon","délután"],"morgens":["in the morning","reggel"],"Brot":["bread","kenyér"],"fertig":["finished, ready","kész"],"kauft":["buys","vesz"],"Wecker":["alarm clock","ébresztőóra"],"Sonntag":["Sunday; Sonntag (surname)","vasárnap; Sonntag (vezetéknév)"],
"früh":["early","korán"],"Bett":["bed","ágy"],"stellt":["puts","teszi, állítja"],"Viertel":["quarter","negyed"],"schläft":["sleeps; (einschlafen) falls asleep","alszik; (einschlafen) elalszik"],"klingelt":["rings","csörög"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"wacht":["(aufwachen) wakes up","(aufwachen) felébred"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Papagei":["parrot","papagáj"],
"Jonas":["Jonas","Jonas"],"steht":["stands; (aufstehen) gets up","áll; (aufstehen) felkel"],"duscht":["has a shower","zuhanyozik"],"Stock":["floor, storey","emelet"],"macht":["makes; (anmachen) switches on","készít; (anmachen) felkapcsolja"],"Familie":["family","család"],"Licht":["light","villany, fény"],"Person":["person","személy"],"stehen":["stand","állnak"],"Nachbarn":["neighbours","szomszédok"],
"Schlafanzug":["pyjamas","pizsama"],"klopfen":["knock","kopognak"],"rufen":["call, shout","kiáltanak"],"steh":["(aufstehen) get up","(aufstehen) kelj fel"],"öffnet":["opens","kinyitja"],"wach":["awake","ébren"],"zieht":["pulls","húzza"],"Schuhe":["shoes","cipők"],"läuft":["(loslaufen) runs off","(loslaufen) elfut"],"kommst":["come","jössz"],
"spät":["late","késő, későn"],"Ofen":["oven","kemence, sütő"],"sechzig":["sixty","hatvan"],"pünktlich":["on time","pontos"],"fängt":["(anfangen) begins","(anfangen) kezdődik, elkezdi"],"zweihundert":["two hundred","kétszáz"],"Brötchen":["rolls","zsemlék"],"kocht":["cooks, makes","főz"],"räumt":["(aufräumen) tidies up","(aufräumen) rendet rak"],"hört":["hears","hall"],
"sieht":["(fernsehen) watches TV","(fernsehen) tévét néz"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"fern":["(fernsehen) watch TV","(fernsehen) tévézni"],"klingeln":["ring","csörögnek"],"Hunde":["dogs","kutyák"],"wachen":["(aufwachen) wake up","(aufwachen) felébrednek"],"Topf":["pot","fazék, cserép"],"Bahnhof":["station","pályaudvar"],"vierzig":["forty","negyven"],"Lichter":["lights","fények"],
"Donnerstagabend":["Thursday evening","csütörtök este"],"Treppe":["stairs","lépcső"],"blass":["pale","sápadt"],"müde":["tired","fáradt"],"Tasse":["cup","csésze"],"arbeite":["work","dolgozom"],"tut":["(wehtun) hurts","(wehtun) fáj"],"leid":["(es tut mir leid) I’m sorry","(es tut mir leid) sajnálom"],"höre":["(aufhören) stop","(aufhören) abbahagyom"],"Lilis":["Lili’s","Lilié, Lili …-ja"],
"offen":["open","nyitva"],"herein":["in","be"],"singen":["sing","énekelnek"],"klatschen":["clap","tapsolnak"],"spielt":["plays","játszik"],"Trompete":["trumpet","trombita"],"Emil":["Emil","Emil"],"Hunger":["(Hunger haben) to be hungry","(Hunger haben) éhesnek lenni"],"gibt":["(es gibt) there is","(es gibt) van"],"Kuchen":["cake","sütemény"],
"frühstückt":["has breakfast","reggelizik"],"still":["quiet","csendes"],"klopft":["(es klopft) there’s a knock","(es klopft) kopognak"],"dunkel":["dark","sötét"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Time',hu:'Idő'},words:[
{de:'der Wecker',en:'the alarm clock',hu:'ébresztőóra'},
{de:'das Viertel',en:'the quarter',hu:'negyed'},
{de:'der Nachmittag',en:'the afternoon',hu:'délután'},
{de:'die Nacht',en:'the night',hu:'éjszaka'},
{de:'die Woche',en:'the week',hu:'hét (hétfőtől vasárnapig)'},
{de:'der Montag',en:'the Monday',hu:'hétfő'},
{de:'der Freitag',en:'the Friday',hu:'péntek'},
{de:'der Sonntag',en:'the Sunday',hu:'vasárnap'}]},
{name:{en:'Work and home',hu:'Munka és otthon'},words:[
{de:'die Arbeit',en:'the work',hu:'munka'},
{de:'die Hilfe',en:'the help',hu:'segítség'},
{de:'das Brot',en:'the bread',hu:'kenyér'},
{de:'der Topf',en:'the pot',hu:'fazék'},
{de:'der Schlafanzug',en:'the pyjamas',hu:'pizsama'},
{de:'die Person',en:'the person',hu:'személy'},
{de:'der Stock',en:'the floor (of a house)',hu:'emelet'},
{de:'die Minute',en:'the minute',hu:'perc',forms:['Minuten']}]},
{name:{en:'Verbs in two parts',hu:'Kétrészes igék'},words:[
{de:'aufstehen',en:'to get up',hu:'felkelni',sep:'auf',forms:['steht']},
{de:'anfangen',en:'to begin',hu:'elkezdeni',sep:'an',forms:['fange','fängt']},
{de:'einkaufen',en:'to do the shopping',hu:'bevásárolni',sep:'ein',forms:['kauft']},
{de:'fernsehen',en:'to watch TV',hu:'tévét nézni',sep:'fern',forms:['sieht ein bisschen fern']},
{de:'aufwachen',en:'to wake up',hu:'felébredni',sep:'auf',forms:['wacht','wachen']},
{de:'einschlafen',en:'to fall asleep',hu:'elaludni',sep:'ein',forms:['schläft']},
{de:'aufhören',en:'to stop, to finish',hu:'abbahagyni',sep:'auf',forms:['hört','höre']},
{de:'losgehen',en:'to set off (on foot)',hu:'elindulni (gyalog)',sep:'los',forms:['geht']}]},
{name:{en:'Morning words',hu:'Reggeli szavak'},words:[
{de:'duschen',en:'to have a shower',hu:'zuhanyozni',forms:['duscht']},
{de:'frühstücken',en:'to have breakfast',hu:'reggelizni',forms:['frühstückt']},
{de:'klatschen',en:'to clap',hu:'tapsolni'},
{de:'früh',en:'early',hu:'korán'},
{de:'spät',en:'late',hu:'későn'},
{de:'pünktlich',en:'on time',hu:'pontosan'},
{de:'laut',en:'loud',hu:'hangos'},
{de:'leise',en:'quietly',hu:'halkan'}]},
{name:{en:'When?',hu:'Mikor?'},words:[
{de:'um',en:'at (three o’clock)',hu:'-kor (órakor)'},
{de:'am',en:'on (Monday)',hu:'-n, -on (napokkal)'},
{de:'von … bis',en:'from … to',hu:'-tól … -ig'},
{de:'dann',en:'then',hu:'aztán'},
{de:'schon',en:'already',hu:'már'},
{de:'sofort',en:'at once',hu:'azonnal'},
{de:'endlich',en:'at last',hu:'végre'},
{de:'wach',en:'awake',hu:'ébren'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'What time is it?',hu:'Hány óra van?'},
targets:['um halb vier','auf Viertel nach drei','um Viertel vor vier','Um fünf nach vier','Um vier Uhr morgens'],
text:{en:'The question is Wie spät ist es? For the first half of the hour use nach, for the second half vor: zehn nach vier, zehn vor fünf. A quarter is Viertel. Now the trap: halb vier is half past THREE, half of the way to four. On timetables and on the radio you hear 24 hours: fünfzehn Uhr dreißig.',hu:'A kérdés: Wie spät ist es? Az óra első felében nach, a másodikban vor kell: zehn nach vier (négy óra tíz), zehn vor fünf (tíz perc múlva öt). A Viertel negyedet jelent. A halb vier pont olyan, mint a magyar „fél négy”: 3:30. Vigyázz: a Viertel nach drei az negyed négy! Menetrendben és rádióban 24 órás idő van: fünfzehn Uhr dreißig.'},
table:[['time','German'],['4:00','vier Uhr'],['4:10','zehn *nach* vier'],['4:15','Viertel *nach* vier'],['4:30','*halb fünf*'],['4:45','Viertel *vor* fünf'],['4:50','zehn *vor* fünf']],
examples:[{de:'Wie spät ist es? – Es ist halb neun.',en:'What time is it? – It’s half past eight.',hu:'Hány óra van? – Fél kilenc.'},{de:'Der Film fängt um Viertel nach acht an.',en:'The film starts at a quarter past eight.',hu:'A film negyed kilenckor kezdődik.'},{de:'Es ist kurz vor zwölf.',en:'It’s just before twelve.',hu:'Mindjárt tizenkettő.'}],
drill:[{en:'It’s half past seven.',hu:'Fél nyolc van.',de:'Es ist 7:30 Uhr: Es ist halb ___.',a:'acht'},
{en:'It’s a quarter past nine.',hu:'Negyed tíz van.',de:'Es ist 9:15 Uhr: Es ist Viertel ___ neun.',a:'nach'},
{en:'It’s a quarter to eleven.',hu:'Háromnegyed tizenegy van.',de:'Es ist 10:45 Uhr: Es ist Viertel ___ elf.',a:'vor'},
{en:'What time is it, please?',hu:'Hány óra van, kérem?',de:'Wie ___ ist es, bitte?',a:'spät',ok:['viel Uhr']},
{en:'It’s five to twelve.',hu:'Öt perc múlva tizenkettő.',de:'Es ist 11:55 Uhr: Es ist fünf vor ___.',a:'zwölf'}]},
{title:{en:'Separable verbs: ich stehe auf',hu:'Elváló igék: ich stehe auf'},
targets:['Frau Brandt wacht auf','Wann fange ich an','Die Arbeit fängt sofort an','Sie kauft noch schnell ein','Um zwölf hört sie auf','geht sie los'],
text:{en:'Many verbs have a small word in front: auf-stehen, ein-kaufen, an-fangen. In a normal sentence the verb itself stands in second place, and the small word goes to the very end: Ich stehe um sechs Uhr auf. So wait for the end of the sentence before you know what the verb means! In the dictionary the two are one word again.',hu:'Sok ige előtt egy kis szó áll, mint a magyar igekötő: auf-stehen (fel-kelni), ein-kaufen (be-vásárolni). A mondatban maga az ige a második helyen áll, a kis szó pedig a legvégére kerül: Ich stehe um sechs Uhr auf. Ezért várd meg a mondat végét, csak akkor derül ki, mit jelent az ige! A szótárban a kettő ismét egy szó.'},
table:[['','verb','…','end'],['Ich','*stehe*','um sechs Uhr','*auf*.'],['Wir','*kaufen*','am Samstag','*ein*.'],['Wann','*fängt*','der Film','*an*?'],['*Rufst*','du','mich morgen','*an*?']],
examples:[{de:'Ich kaufe heute nicht ein.',en:'I’m not doing the shopping today.',hu:'Ma nem vásárolok be.'},{de:'Meine Kinder sehen am Sonntag fern.',en:'My children watch TV on Sunday.',hu:'A gyerekeim vasárnap tévéznek.'},{de:'Wachst du ohne Wecker auf?',en:'Do you wake up without an alarm clock?',hu:'Ébresztőóra nélkül ébredsz?'}],
drill:[{en:'I get up at seven every day.',hu:'Mindennap hétkor kelek.',de:'Ich stehe jeden Tag um sieben ___.',a:'auf'},
{en:'The German course begins at nine.',hu:'A némettanfolyam kilenckor kezdődik.',de:'Der Deutschkurs ___ um neun an. (anfangen)',a:'fängt'},
{en:'We do the shopping on Friday.',hu:'Pénteken vásárolunk be.',de:'Wir ___ am Freitag ein. (einkaufen)',a:'kaufen'},
{en:'Tom always watches TV in the evening.',hu:'Tom este mindig tévézik.',de:'Tom sieht am Abend immer ___.',a:'fern'},
{en:'When do you finish today?',hu:'Ma mikor végzel?',de:'Wann ___ du heute auf? (aufhören)',a:'hörst'}]},
{title:{en:'um, am, im, von … bis, and the verb in second place',hu:'um, am, im, von … bis, és az ige a második helyen'},
targets:['Am Montag um vier','Montag bis Freitag','Ich arbeite von vier bis zwölf','Am Dienstag hat Lili zwei Wecker','Dann schläft sie ein','Am Sonntag geht sie früh ins Bett'],
text:{en:'um for the clock (um drei Uhr), am for days and parts of the day (am Montag, am Abend; but: in der Nacht), im for months and seasons (im Mai, im Sommer), von … bis for “from … to”. If the time opens the sentence, the verb still comes second, and the person moves behind it: Am Montag arbeite ich.',hu:'Az órához um kell (um drei Uhr), a napokhoz és napszakokhoz am (am Montag, am Abend; de: in der Nacht), a hónapokhoz és évszakokhoz im (im Mai, im Sommer), a „-tól -ig” pedig von … bis. Ha az idő áll a mondat elején, az ige akkor is a második helyen marad, a személy pedig mögé kerül: Am Montag arbeite ich.'},
table:[['first place','verb','who','rest'],['Ich','*arbeite*','–','am Montag.'],['Am Montag','*arbeite*','ich','bis drei.'],['Um sechs','*steht*','Tom','auf.'],['Dann','*trinken*','wir','Kaffee.']],
examples:[{de:'Am Samstag schlafe ich bis zehn.',en:'On Saturday I sleep until ten.',hu:'Szombaton tízig alszom.'},{de:'Im Juli haben wir Ferien.',en:'We’re on holiday in July.',hu:'Júliusban szünetünk van.'},{de:'Das Café ist von neun bis sechs offen.',en:'The café is open from nine to six.',hu:'A kávézó kilenctől hatig van nyitva.'}],
drill:[{en:'On Sunday I cook for everybody.',hu:'Vasárnap mindenkinek főzök.',de:'___ Sonntag koche ich für alle.',a:'Am'},
{en:'The bus comes at eight ten.',hu:'A busz nyolc óra tízkor jön.',de:'Der Bus kommt ___ acht Uhr zehn.',a:'um'},
{en:'Emil’s birthday is in May.',hu:'Emil születésnapja májusban van.',de:'Emil hat ___ Mai Geburtstag.',a:'im'},
{en:'I work from nine to five.',hu:'Kilenctől ötig dolgozom.',de:'Ich arbeite von neun ___ fünf.',a:'bis'},
{en:'My father is cooking today.',hu:'Ma apám főz.',de:'Heute ___ (kochen) mein Vater.',a:'kocht'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Too early',hu:'Túl korán'},lines:[
{who:'Ben',de:'Guten Morgen, Anna! Bist du schon wach?',en:'Good morning, Anna! Are you awake already?',hu:'Jó reggelt, Anna! Ébren vagy már?'},
{who:'Anna',de:'Ben? Wie spät ist es?',en:'Ben? What time is it?',hu:'Ben? Hány óra van?'},
{who:'Ben',de:'Viertel nach fünf. Die Sonne ist schon da!',en:'A quarter past five. The sun’s already up!',hu:'Negyed hat. Már fent van a nap!'},
{who:'Anna',de:'Heute ist Sonntag. Ich stehe um zehn auf.',en:'Today’s Sunday. I get up at ten.',hu:'Ma vasárnap van. Tízkor kelek.'},
{who:'Ben',de:'Aber der Flohmarkt fängt um sechs an.',en:'But the flea market starts at six.',hu:'De a bolhapiac hatkor kezdődik.'},
{who:'Anna',de:'Dann kauf einen Wecker, und schenk ihn deiner Oma.',en:'Then buy an alarm clock and give it to your grandma.',hu:'Akkor vegyél egy ébresztőórát, és ajándékozd a nagymamádnak.'},
{who:'Ben',de:'Meine Oma ist schon seit vier Uhr auf dem Flohmarkt!',en:'My grandma’s been at the flea market since four!',hu:'A nagymamám már négy óta a bolhapiacon van!'}]},
{title:{en:'The new job',hu:'Az új munka'},lines:[
{who:'Chefin',de:'Wann stehen Sie normalerweise auf?',en:'When do you usually get up? (polite)',hu:'Mikor szokott felkelni? (magázva)'},
{who:'Marco',de:'Sehr früh. Um elf.',en:'Very early. At eleven.',hu:'Nagyon korán. Tizenegykor.'},
{who:'Chefin',de:'Um elf? Wir fangen hier um acht an.',en:'At eleven? We start at eight here.',hu:'Tizenegykor? Mi itt nyolckor kezdünk.'},
{who:'Marco',de:'Um acht am Abend? Kein Problem!',en:'At eight in the evening? No problem!',hu:'Este nyolckor? Semmi gond!'},
{who:'Chefin',de:'Nein, um acht am Morgen.',en:'No, at eight in the morning.',hu:'Nem, reggel nyolckor.'},
{who:'Marco',de:'Und wann hört die Arbeit auf?',en:'And when does work finish?',hu:'És mikor van vége a munkának?'},
{who:'Chefin',de:'Für Sie? Jetzt.',en:'For you? Now. (polite)',hu:'Önnek? Most.'}]}
],
sort:[
{title:{en:'um, am or im?',hu:'um, am vagy im?'},buckets:['um','am','im'],items:[['drei Uhr',0],['Montag',1],['Mai',2],['halb acht',0],['Abend',1],['Sommer',2],['Viertel vor zehn',0],['Wochenende',1],['Januar',2],['Mitternacht',0],['Nachmittag',1],['Winter',2]]},
{title:{en:'Does the verb split?',hu:'Kettéválik az ige?'},buckets:[{en:'it splits',hu:'kettéválik'},{en:'it stays together',hu:'egyben marad'}],items:[['aufstehen',0],['arbeiten',1],['einkaufen',0],['frühstücken',1],['fernsehen',0],['duschen',1],['anfangen',0],['verstehen',1],['aufwachen',0],['bezahlen',1]]}
],
spot:[
{de:'Ich aufstehe um sieben Uhr.',bad:'aufstehe',fix:'Ich stehe um sieben Uhr auf.',en:'I get up at seven o’clock.',hu:'Hétkor kelek.',why:{en:'the small word goes to the end',hu:'az igekötő a végére kerül'}},
{de:'Am Montag ich arbeite nicht.',bad:'ich',fix:'Am Montag arbeite ich nicht.',en:'I don’t work on Monday.',hu:'Hétfőn nem dolgozom.',why:{en:'the verb comes second, then the person',hu:'második az ige, aztán jön a személy'}},
{de:'Der Film fängt in neun Uhr an.',bad:'in',fix:'Der Film fängt um neun Uhr an.',en:'The film starts at nine o’clock.',hu:'A film kilenckor kezdődik.',why:{en:'the clock: um',hu:'óránál um'}},
{de:'Um Freitag kaufen wir ein.',bad:'Um',fix:'Am Freitag kaufen wir ein.',en:'We do the shopping on Friday.',hu:'Pénteken vásárolunk be.',why:{en:'days: am',hu:'napoknál am'}},
{de:'Dann wir trinken einen Kaffee.',bad:'wir',fix:'Dann trinken wir einen Kaffee.',en:'Then we have a coffee.',hu:'Aztán iszunk egy kávét.',why:{en:'after dann comes the verb',hu:'dann után az ige jön'}},
{de:'Tom seht jeden Abend fern.',bad:'seht',fix:'Tom sieht jeden Abend fern.',en:'Tom watches TV every evening.',hu:'Tom minden este tévézik.',why:{en:'er: e becomes ie',hu:'er mellett az e-ből ie lesz'}},
{de:'Das Café ist von acht nach zehn offen.',bad:'nach',fix:'Das Café ist von acht bis zehn offen.',en:'The café is open from eight to ten.',hu:'A kávézó nyolctól tízig van nyitva.',why:{en:'from … to: von … bis',hu:'-tól -ig: von … bis'}},
{de:'Wann fangt der Kurs an?',bad:'fangt',fix:'Wann fängt der Kurs an?',en:'When does the course begin?',hu:'Mikor kezdődik a tanfolyam?',why:{en:'er, sie, es: a becomes ä',hu:'er, sie, es mellett az a-ból ä lesz'}}
],
truefalse:[
{de:'Die Arbeit in der Bäckerei fängt um sechs an.',ok:false,en:'Work in the bakery starts at six.',hu:'A munka a pékségben hatkor kezdődik.',why:{en:'It starts at four; the customers come at six.',hu:'Négykor kezdődik; a vevők jönnek hatkor.'}},
{de:'Lilis Wecker ist klein und rot.',ok:true,en:'Lili’s alarm clock is small and red.',hu:'Lili ébresztőórája kicsi és piros.'},
{de:'Lili steht um Viertel nach drei sofort auf.',ok:false,en:'Lili gets up at once at a quarter past three.',hu:'Lili negyed négykor rögtön felkel.',why:{en:'She sleeps on; the neighbours wake up.',hu:'Tovább alszik, a szomszédok ébrednek fel.'}},
{de:'Am ersten Tag kommt Lili fünf Minuten zu spät.',ok:true,en:'On the first day Lili is five minutes late.',hu:'Az első nap Lili öt percet késik.'},
{de:'Am Mittwoch kauft Lili drei Wecker.',ok:false,en:'On Wednesday Lili buys three alarm clocks.',hu:'Szerdán Lili három ébresztőórát vesz.',why:{en:'She puts her two alarm clocks in a pot.',hu:'A két ébresztőóráját egy fazékba teszi.'}},
{de:'Das Wort „Kuchen“ weckt Lili.',ok:true,en:'The word “Kuchen” wakes Lili.',hu:'A „Kuchen” szó felébreszti Lilit.'},
{de:'Der Papagei schläft in der Woche bei Lili.',ok:true,en:'During the week the parrot sleeps at Lili’s.',hu:'A papagáj hétköznap Lilinél alszik.'},
{de:'Am Ende schlafen die Nachbarn bis sieben.',ok:false,en:'In the end the neighbours sleep until seven.',hu:'A végén a szomszédok hétig alszanak.',why:{en:'They wake up at a quarter past three now.',hu:'Most már ők is negyed négykor ébrednek.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to get up early in the morning',hu:'reggel korán kelni',de:'am Morgen früh ___',a:'aufstehen',ok:['frühstücken','aufwachen']},
{en:'to begin work',hu:'elkezdeni a munkát',de:'mit der Arbeit ___',a:'anfangen',ok:['aufhören']},
{en:'to do the shopping at the supermarket',hu:'bevásárolni a szupermarketben',de:'im Supermarkt ___',a:'einkaufen'},
{en:'to watch TV on the sofa in the evening',hu:'este a kanapén tévézni',de:'am Abend auf dem Sofa ___',a:'fernsehen',ok:['einschlafen']},
{en:'to have a hot or a cold shower',hu:'forró vagy hideg vízzel zuhanyozni',de:'heiß oder kalt ___',a:'duschen'},
{en:'to have bread and cheese for breakfast with the family',hu:'kenyeret és sajtot reggelizni a családdal',de:'mit der Familie Brot und Käse ___',a:'frühstücken'},
{en:'to wake up without an alarm clock',hu:'ébresztőóra nélkül felébredni',de:'ohne Wecker ___',a:'aufwachen',ok:['aufstehen']},
{en:'to fall asleep at the cinema',hu:'elaludni a moziban',de:'im Kino ___',a:'einschlafen'},
{en:'to clap loudly after the song',hu:'hangosan tapsolni a dal után',de:'nach dem Lied laut ___',a:'klatschen'},
{en:'to set off from home at three on time',hu:'pontosan háromkor elindulni otthonról',de:'pünktlich um drei von zu Hause ___',a:'losgehen'}
],
gaps:[
{en:'My alarm clock rings every morning at six.',hu:'Az ébresztőórám minden reggel hatkor csörög.',de:'Mein ___ klingelt jeden Morgen um sechs.',a:'Wecker'},
{en:'After Sunday comes Monday.',hu:'Vasárnap után hétfő jön.',de:'Nach dem Sonntag kommt der ___.',a:'Montag'},
{en:'It’s ten to eight. You still have ten minutes.',hu:'Tíz perc múlva nyolc. Még tíz perced van.',de:'Es ist zehn vor acht. Du hast noch zehn ___.',a:'Minuten'},
{en:'I wear old blue pyjamas in bed.',hu:'Az ágyban egy régi kék pizsamát viselek.',de:'Ich trage im Bett einen alten blauen ___.',a:'Schlafanzug'},
{en:'The soup is cooking in a big pot.',hu:'A leves egy nagy fazékban fő.',de:'Die Suppe kocht in einem großen ___.',a:'Topf'},
{en:'A week has seven days.',hu:'Egy hét hét napból áll.',de:'Eine ___ hat sieben Tage.',a:'Woche'},
{en:'The train is always on time, at nine and not at five past nine.',hu:'A vonat mindig pontosan jön, kilenckor, és nem öt perccel később.',de:'Der Zug kommt immer ___, um 9:00 Uhr und nicht um 9:05 Uhr.',a:'pünktlich'},
{en:'Shh! Please speak quietly! The child’s asleep.',hu:'Pszt! Beszélj halkan, kérlek! Alszik a gyerek.',de:'Pst! Sprich bitte ___! Das Kind schläft.',a:'leise'},
{en:'The wardrobe is so heavy! I need help.',hu:'Olyan nehéz a szekrény! Segítségre van szükségem.',de:'Der Schrank ist so schwer! Ich brauche ___.',a:'Hilfe'},
{en:'My work starts at eight and finishes at four.',hu:'A munkám nyolckor kezdődik, és négykor ér véget.',de:'Meine ___ fängt um acht an und hört um vier auf.',a:'Arbeit'},
{en:'For breakfast I always have bread and cheese.',hu:'Reggelire mindig sajtos kenyeret eszem.',de:'Zum Frühstück esse ich immer ___ mit Käse.',a:'Brot'},
{en:'It’s eleven at night, and the children are still awake!',hu:'Este tizenegy óra van, és a gyerekek még ébren vannak!',de:'Es ist elf Uhr nachts, und die Kinder sind noch ___!',a:'wach'}
],

/* ---------- Build ---------- */
build:[
{en:'On Saturday I get up at nine.',hu:'Szombaton kilenckor kelek.',de:'Am Samstag stehe ich um neun auf.',ok:['Ich stehe am Samstag um neun auf.']},
{en:'The German course begins at eight o’clock.',hu:'Nyolc órakor kezdődik a némettanfolyam.',de:'Um acht Uhr fängt der Deutschkurs an.',ok:['Der Deutschkurs fängt um acht Uhr an.']},
{en:'First Paul has a shower, then he has breakfast.',hu:'Paul először lezuhanyozik, aztán reggelizik.',de:'Zuerst duscht Paul, dann frühstückt er.'},
{en:'Are we going shopping today or tomorrow?',hu:'Ma megyünk bevásárolni vagy holnap?',de:'Gehen wir heute oder morgen einkaufen?',ok:['Gehen wir morgen oder heute einkaufen?']},
{en:'My parents watch TV every evening.',hu:'A szüleim minden este tévéznek.',de:'Meine Eltern sehen jeden Abend fern.',ok:['Jeden Abend sehen meine Eltern fern.']},
{en:'After that we go to work together.',hu:'Azután együtt megyünk dolgozni.',de:'Danach gehen wir zusammen zur Arbeit.',ok:['Wir gehen danach zusammen zur Arbeit.']},
{en:'The child falls asleep at half past seven.',hu:'A gyerek fél nyolckor elalszik.',de:'Das Kind schläft um halb acht ein.',ok:['Um halb acht schläft das Kind ein.']},
{en:'When does the concert finish tonight?',hu:'Mikor van vége ma este a koncertnek?',de:'Wann hört das Konzert heute Abend auf?',ok:['Wann hört heute Abend das Konzert auf?']},
{en:'I work a lot from Monday to Friday.',hu:'Hétfőtől péntekig sokat dolgozom.',de:'Von Montag bis Freitag arbeite ich viel.',ok:['Ich arbeite viel von Montag bis Freitag.','Ich arbeite von Montag bis Freitag viel.']},
{en:'The bus leaves at a quarter past six.',hu:'A busz negyed hétkor indul.',de:'Der Bus fährt um Viertel nach sechs.',ok:['Um Viertel nach sechs fährt der Bus.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ dusche ich, dann frühstücke ich.',options:['Zuerst','Danach','Denn','Aber'],a:0,en:'First I have a shower, then I have breakfast.',hu:'Először lezuhanyozom, aztán reggelizem.',why:{en:'the first step: zuerst',hu:'az első lépés: zuerst'}},
{de:'Ich kaufe ein, ___ koche ich eine Suppe.',options:['denn','dann','und','oder'],a:1,en:'I do the shopping, then I cook a soup.',hu:'Bevásárolok, aztán levest főzök.',why:{en:'the next step, with the verb right after it: dann',hu:'a következő lépés, rögtön utána az ige: dann'}},
{de:'Tom ist müde, ___ er steht um fünf auf.',options:['dann','zuerst','denn','oder'],a:2,en:'Tom is tired because he gets up at five.',hu:'Tom fáradt, mert ötkor kel.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Wir essen um eins. ___ schläft Opa eine Stunde.',options:['Denn','Aber','Oder','Danach'],a:3,en:'We eat at one. After that Grandpa sleeps for an hour.',hu:'Egykor eszünk. Utána a nagypapa alszik egy órát.',why:{en:'after it, with the verb next: danach',hu:'utána, és rögtön az ige: danach'}},
{de:'Es ist schon acht, ___ die Kinder schlafen noch.',options:['aber','dann','danach','oder'],a:0,en:'It’s eight already, but the children are still asleep.',hu:'Már nyolc óra van, de a gyerekek még alszanak.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Stehst du um sechs ___ um sieben auf?',options:['dann','oder','denn','aber'],a:1,en:'Do you get up at six or at seven?',hu:'Hatkor vagy hétkor kelsz?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Ich arbeite von acht ___ fünf.',options:['dann','um','bis','am'],a:2,en:'I work from eight to five.',hu:'Nyolctól ötig dolgozom.',why:{en:'from … to: von … bis',hu:'-tól -ig: von … bis'}},
{de:'___ Sonntag schlafe ich lange.',options:['Um','Im','Bis','Am'],a:3,en:'On Sunday I sleep late.',hu:'Vasárnap sokáig alszom.',why:{en:'days: am',hu:'napoknál am'}}
],
connect:[
{x:'Zuerst wache ich auf.',y:'Ich trinke einen Kaffee.',use:'dann',de:'Zuerst wache ich auf, dann trinke ich einen Kaffee.',ok:['Zuerst wache ich auf. Dann trinke ich einen Kaffee.','Zuerst wache ich auf, und dann trinke ich einen Kaffee.','Zuerst wache ich auf und dann trinke ich einen Kaffee.'],tip:{en:'After dann comes the verb.',hu:'A dann után az ige jön.'},en:'First I wake up, then I have a coffee.',hu:'Először felébredek, aztán iszom egy kávét.'},
{x:'Eva kauft ein.',y:'Eva kocht.',use:'danach',de:'Eva kauft ein, danach kocht sie.',ok:['Eva kauft ein. Danach kocht sie.','Eva kauft ein, und danach kocht sie.','Eva kauft ein und kocht danach.'],en:'Eva does the shopping, after that she cooks.',hu:'Eva bevásárol, utána főz.'},
{x:'Ich gehe früh ins Bett.',y:'Ich stehe um fünf auf.',use:'denn',de:'Ich gehe früh ins Bett, denn ich stehe um fünf auf.',en:'I go to bed early because I get up at five.',hu:'Korán lefekszem, mert ötkor kelek.'},
{x:'Wir frühstücken.',y:'Wir gehen los.',use:'dann',de:'Wir frühstücken, dann gehen wir los.',ok:['Wir frühstücken. Dann gehen wir los.','Wir frühstücken, und dann gehen wir los.','Wir frühstücken und gehen dann los.','Wir frühstücken und dann gehen wir los.'],en:'We have breakfast, then we set off.',hu:'Reggelizünk, aztán elindulunk.'},
{x:'Der Wecker klingelt.',y:'Tom steht nicht auf.',use:'aber',de:'Der Wecker klingelt, aber Tom steht nicht auf.',en:'The alarm clock rings, but Tom doesn’t get up.',hu:'Csörög az ébresztőóra, de Tom nem kel fel.'},
{x:'Paul sieht fern.',y:'Paul schläft ein.',use:'und',de:'Paul sieht fern und schläft ein.',ok:['Paul sieht fern, und er schläft ein.','Paul sieht fern und er schläft ein.'],en:'Paul watches TV and falls asleep.',hu:'Paul tévézik, és elalszik.'},
{x:'Am Montag arbeite ich bis sechs.',y:'Ich gehe zum Deutschkurs.',use:'danach',de:'Am Montag arbeite ich bis sechs, danach gehe ich zum Deutschkurs.',ok:['Am Montag arbeite ich bis sechs. Danach gehe ich zum Deutschkurs.','Am Montag arbeite ich bis sechs, und danach gehe ich zum Deutschkurs.','Am Montag arbeite ich bis sechs und gehe danach zum Deutschkurs.'],en:'On Monday I work until six, after that I go to my German course.',hu:'Hétfőn hatig dolgozom, utána németre megyek.'},
{x:'Fängt der Film um acht an?',y:'Fängt der Film um neun an?',use:'oder',de:'Fängt der Film um acht oder um neun an?',ok:['Fängt der Film um neun oder um acht an?','Fängt der Film um acht oder neun an?','Fängt der Film um acht an oder um neun?'],en:'Does the film start at eight or at nine?',hu:'A film nyolckor vagy kilenckor kezdődik?'}
],

/* ---------- Translate ---------- */
translate:[
{en:'What time is it?',hu:'Hány óra van?',de:'Wie spät ist es?',ok:['Wie viel Uhr ist es?']},
{en:'It’s half past five.',hu:'Fél hat van.',de:'Es ist halb sechs.',ok:['Es ist fünf Uhr dreißig.']},
{en:'I get up at seven o’clock.',hu:'Hét órakor kelek.',de:'Ich stehe um sieben Uhr auf.',ok:['Um sieben Uhr stehe ich auf.','Ich stehe um sieben auf.']},
{en:'When does work start?',hu:'Mikor kezdődik a munka?',de:'Wann fängt die Arbeit an?',ok:['Wann beginnt die Arbeit?']},
{en:'I don’t work on Friday.',hu:'Pénteken nem dolgozom.',de:'Am Freitag arbeite ich nicht.',ok:['Ich arbeite am Freitag nicht.','Freitags arbeite ich nicht.']},
{en:'I do the shopping on Saturday.',hu:'Szombaton vásárolok be.',de:'Ich kaufe am Samstag ein.',ok:['Am Samstag kaufe ich ein.','Samstags kaufe ich ein.']},
{en:'First I drink coffee.',hu:'Először kávét iszom.',de:'Zuerst trinke ich Kaffee.',ok:['Ich trinke zuerst Kaffee.','Zuerst trinke ich einen Kaffee.']},
{en:'She’s always late.',hu:'Mindig késik. (nő)',de:'Sie kommt immer zu spät.',ok:['Sie ist immer zu spät.','Sie ist immer spät dran.']},
{en:'The film finishes at ten.',hu:'A film tízkor ér véget.',de:'Der Film hört um zehn auf.',ok:['Der Film [endet/ist] um zehn [zu Ende/].','Um zehn hört der Film auf.']},
{en:'I work from nine to one.',hu:'Kilenctől egyig dolgozom.',de:'Ich arbeite von neun bis eins.'},
{en:'We watch TV in the evening.',hu:'Este tévézünk.',de:'Am Abend sehen wir fern.',ok:['Wir sehen am Abend fern.','Abends sehen wir fern.','Wir schauen am Abend fern.']},
{en:'Are you awake already?',hu:'Ébren vagy már?',de:'Bist du schon wach?'}
],
fromStory:[
{en:'When do I start?',hu:'Mikor kezdek?',de:'Wann fange ich an?'},
{en:'At four o’clock in the morning.',hu:'Hajnali négykor.',de:'Um vier Uhr morgens.'},
{en:'Then she falls asleep.',hu:'Aztán elalszik. (nő)',de:'Dann schläft sie ein.'},
{en:'You’re late',hu:'Elkéstél',de:'Du kommst zu spät'},
{en:'She finishes at twelve.',hu:'Tizenkettőkor végez. (nő)',de:'Um zwölf hört sie auf.'},
{en:'Is there any coffee yet?',hu:'Van már kávé?',de:'Gibt es schon Kaffee?'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzähl von deinem Tag! Wann stehst du auf, was machst du zuerst, und wann gehst du ins Bett?',en:'Talk about your day! When do you get up, what do you do first, and when do you go to bed?',hu:'Mesélj a napodról! Mikor kelsz, mit csinálsz először, és mikor fekszel le?',
steps:[
{name:{en:'The morning',hu:'A reggel'},say:['Ich stehe um … auf.','Zuerst … ich, dann …']},
{name:{en:'Work or school',hu:'Munka vagy iskola'},say:['Die Arbeit fängt um … an.','Ich arbeite von … bis …']},
{name:{en:'The afternoon',hu:'A délután'},say:['Am Nachmittag … ich …','Danach kaufe ich ein.']},
{name:{en:'The evening',hu:'Az este'},say:['Am Abend sehe ich fern.','Um … schlafe ich ein.']}],
words:['zuerst','dann','danach','um','am','von … bis','aufstehen','anfangen','einkaufen','fernsehen'],
model:'Ich stehe jeden Tag um halb sieben auf. Zuerst trinke ich einen Kaffee, dann dusche ich, und dann ist es schon Viertel nach sieben. Um acht fängt meine Arbeit an. Ich arbeite von acht bis vier, aber von zwölf bis eins mache ich Pause. Am Nachmittag kaufe ich ein. Danach koche ich für meine Kinder. Am Abend sehen wir ein bisschen fern. Um zehn gehe ich ins Bett. Am Sonntag ist alles anders: Da stehe ich um elf auf!'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'The morning programme.',hu:'A reggeli műsor.'},lines:[
{who:'Moderatorin',de:'Guten Morgen! Es ist sechs Uhr, und Sie sind schon wach. Sehr gut! Zuerst hören Sie Musik, um halb sieben kommt das Wetter, und danach sprechen wir mit einem Bäcker. Er steht seit dreißig Jahren jeden Tag um zwei Uhr auf. Unsere Frage ist: Wann schläft dieser Mann? Rufen Sie uns an! Wir sind von sechs bis zehn für Sie da.',en:'Good morning! It’s six o’clock, and you’re already awake. Very good! First you’ll hear some music, at half past six there’s the weather, and after that we talk to a baker. He’s got up at two o’clock every day for thirty years. Our question is: when does this man sleep? Call us! We’re here for you from six to ten. (polite)',hu:'Jó reggelt! Hat óra van, és Önök már ébren vannak. Nagyon jó! Először zenét hallanak, fél hétkor jön az időjárás, utána pedig egy pékkel beszélgetünk. Harminc éve minden nap kettőkor kel. A kérdésünk: mikor alszik ez az ember? Hívjanak minket! Hattól tízig itt vagyunk. (magázva)'}],
questions:[
{q:'Wann kommt das Wetter?',en:'When is the weather on?',hu:'Mikor jön az időjárás?',options:['Um 6:30 Uhr','Um 7:30 Uhr','Um 6:00 Uhr'],a:0},
{q:'Wann steht der Bäcker auf?',en:'When does the baker get up?',hu:'Mikor kel a pék?',options:['Um sechs Uhr','Um zehn Uhr','Um zwei Uhr'],a:2},
{q:'Bis wann ist die Moderatorin da?',en:'Until when is the presenter there?',hu:'Meddig van ott a műsorvezető?',options:['Bis sieben','Bis zehn','Bis dreißig'],a:1}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Ben’s boss calls.',hu:'Ben főnöke telefonál.'},lines:[
{who:'Frau Stein',de:'Guten Tag, Herr Lang, hier ist Stein. Wo sind Sie? Die Arbeit fängt um acht an, und es ist schon Viertel vor neun. Ihre Kollegen trinken Ihren Kaffee, und Ihr Telefon klingelt sehr laut.',en:'Good day, Mr Lang, this is Stein. Where are you? Work starts at eight, and it’s already a quarter to nine. Your colleagues are drinking your coffee, and your phone is ringing very loudly. (polite)',hu:'Jó napot, Lang úr, itt Stein. Hol van? A munka nyolckor kezdődik, és már háromnegyed kilenc. A kollégái megisszák a kávéját, a telefonja pedig nagyon hangosan csörög. (magázva)'},
{who:'Frau Stein',de:'Moment … Heute ist ja Samstag! Warum bin ich hier? Entschuldigung, Herr Lang. Schlafen Sie gut, und bis Montag!',en:'One moment … Today’s Saturday, isn’t it! Why am I here? Sorry, Mr Lang. Sleep well, and see you on Monday! (polite)',hu:'Egy pillanat … Hiszen ma szombat van! Miért vagyok én itt? Elnézést, Lang úr. Aludjon jól, és viszlát hétfőn! (magázva)'}],
questions:[
{q:'Wie spät ist es?',en:'What time is it?',hu:'Hány óra van?',options:['8:15 Uhr','8:45 Uhr','9:15 Uhr'],a:1},
{q:'Was macht das Telefon von Herrn Lang?',en:'What is Mr Lang’s phone doing?',hu:'Mit csinál Lang úr telefonja?',options:['Es klingelt.','Es ist kaputt.','Es ist weg.'],a:0},
{q:'Welcher Tag ist heute?',en:'What day is it today?',hu:'Milyen nap van ma?',options:['Montag','Freitag','Samstag'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two students plan their Friday.',hu:'Két egyetemista a péntekjét tervezi.'},lines:[
{who:'Eva',de:'Paul, wann hört dein Kurs am Freitag auf?',en:'Paul, when does your course finish on Friday?',hu:'Paul, pénteken mikor van vége a tanfolyamodnak?'},
{who:'Paul',de:'Um halb vier. Danach kaufe ich ein. Warum?',en:'At half past three. After that I do the shopping. Why?',hu:'Fél négykor. Utána bevásárolok. Miért?'},
{who:'Eva',de:'Um fünf fängt im Kino ein Film an. Er ist sehr lustig!',en:'There’s a film starting at the cinema at five. It’s very funny!',hu:'Ötkor kezdődik egy film a moziban. Nagyon vicces!'},
{who:'Paul',de:'Um fünf? Da schlafe ich im Kino immer ein.',en:'At five? I always fall asleep in the cinema then.',hu:'Ötkor? Olyankor mindig elalszom a moziban.'},
{who:'Eva',de:'Das macht nichts. Ich brauche nur deine Jacke. Dort ist es so kalt!',en:'That doesn’t matter. I only need your jacket. It’s so cold in there!',hu:'Nem baj. Csak a kabátod kell. Ott olyan hideg van!'}],
questions:[
{q:'Wann ist Pauls Kurs zu Ende?',en:'When is Paul’s course over?',hu:'Mikor ér véget Paul tanfolyama?',options:['Um 15:30 Uhr','Um 16:30 Uhr','Um 17:00 Uhr'],a:0},
{q:'Was macht Paul immer im Kino?',en:'What does Paul always do at the cinema?',hu:'Mit csinál Paul mindig a moziban?',options:['Er lacht.','Er schläft ein.','Er isst.'],a:1},
{q:'Was braucht Eva von Paul?',en:'What does Eva need from Paul?',hu:'Mire van szüksége Evának Paultól?',options:['Seinen Wecker','Sein Geld','Seine Jacke'],a:2},
{q:'Wie ist der Film?',en:'What is the film like?',hu:'Milyen a film?',options:['Lustig','Traurig','Lang'],a:0}]}
],
dictation:[
{de:'Mein Wecker klingelt um Viertel vor sieben.',en:'My alarm clock rings at a quarter to seven.',hu:'Az ébresztőórám háromnegyed hétkor csörög.'},
{de:'Am Sonntag steht Anna um zehn auf.',en:'On Sunday Anna gets up at ten.',hu:'Vasárnap Anna tízkor kel.'},
{de:'Zuerst kaufe ich ein, dann koche ich.',en:'First I do the shopping, then I cook.',hu:'Először bevásárolok, aztán főzök.'},
{de:'Der Kurs fängt um halb neun an.',en:'The course begins at half past eight.',hu:'A tanfolyam fél kilenckor kezdődik.'},
{de:'Von Montag bis Freitag arbeitet er in Wien.',en:'From Monday to Friday he works in Vienna.',hu:'Hétfőtől péntekig Bécsben dolgozik. (férfi)'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Describe your Sunday.',hu:'Írd le a vasárnapodat!'},words:['der Sonntag','aufwachen','frühstücken','fernsehen','der Nachmittag','spät'],model:'Am Sonntag wache ich spät auf, denn ich habe keinen Wecker. Um elf frühstücke ich im Bett. Am Nachmittag kommt meine Schwester, und wir trinken Kaffee. Am Abend sehe ich fern. Um zehn schlafe ich auf dem Sofa ein.'},
{task:{en:'Write to your new neighbour, who has a very loud alarm clock.',hu:'Írj az új szomszédodnak, akinek nagyon hangos az ébresztőórája!'},words:['der Wecker','aufstehen','laut','die Nacht','die Minute','leise'],model:'Lieber Nachbar, Ihr Wecker ist sehr laut. Er klingelt um fünf Uhr, und Sie stehen nicht auf! Nach zehn Minuten klingelt er wieder. Für mich ist das noch Nacht. Haben Sie vielleicht auch einen leisen Wecker? Vielen Dank! Ihre müde Nachbarin'},
{task:{en:'Tell a friend about your new job.',hu:'Mesélj egy barátodnak az új munkádról!'},words:['die Arbeit','anfangen','von … bis','pünktlich','einkaufen','dann'],model:'Hallo Mia, ich habe eine neue Arbeit in einem Café! Ich fange um sechs an und bin immer pünktlich. Ich arbeite von sechs bis zwei. Dann kaufe ich ein und schlafe eine Stunde. Der Chef ist nett, und der Kuchen ist wunderbar.'}
]
});
