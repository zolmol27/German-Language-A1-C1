/* ==========================================================================
   Chapter 4, level A1: Elf Personen auf einem Foto (Eleven people in one photo)
   Grammar: possessives (mein, dein, sein, ihr, unser); haben, and saying your age
   with sein; verbs that change their vowel. Verbs with extra words: telefonieren
   mit, spielen mit, anrufen, verheiratet sein mit. Connectors: und, aber, denn.
   Listening: a radio birthday greeting, a voicemail from Grandma, a talk about a
   photo, an announcement; dictation.
   Content only; the page is ch04.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch04',n:4,level:'A1',
title:'Elf Personen auf einem Foto',
titles:{en:'Eleven people in one photo',hu:'Tizenegy ember egy fotón'},
blurb:{en:'Eleven people in one family photo, and everybody can name ten of them. Who is the thin man with the plate?',hu:'Tizenegy ember egy családi fotón, és mindenki tízet tud megnevezni. Ki az a vékony férfi a tányérral?'},
names:['Lili','Emil','Ernst','Peter','Tom','Rosi','Anna','Paul','Eva','Mia','Ben','Marco','Oma','Opa','Mama','Papa','Jonas'],

/* ---------- Story ---------- */
pages:
[
["Am Sonntag ist Lili bei Familie Sonntag. Frau Sonntag kocht Tee, Herr Sonntag schneidet den Kuchen, und Emil spielt mit seiner Katze. [An der Wand|on the wall|a falon] hängt ein großes Foto.",
"„Das ist unsere Familie“, sagt Frau Sonntag. „Meine Mutter hat Geburtstag. Sie ist achtzig. Siehst du? Es sind elf Personen.“",
"„Wer ist das?“, fragt Lili.",
"„Das ist mein Vater. Er schläft, denn er ist immer müde. Das ist mein Bruder Tom, er ist ledig. Und das ist meine Tante Rosi. Sie isst gern, und sie spricht viel.“",
"„Und die Frau mit den langen Haaren?“",
"„Das ist ihre Tochter. Sie ist verheiratet mit einem Zahnarzt, und ihr Sohn ist lustig, aber sehr frech. Hier, der Kleine mit der Sahne im Gesicht. Das sind meine Kinder. Und hier ist unser Hund.“",
"Lili zählt. Oma, Opa, Tom, Tante Rosi, die Tochter, der Zahnarzt, der Sohn, Emil und seine zwei Geschwister. „Das sind zehn“, sagt sie. „Und wer ist der Mann mit dem Teller?“",
"Der Mann ist groß und dünn. Er steht hinten, neben der Torte. Er isst, und er lacht nicht.",
"Frau Sonntag nimmt das Foto. „Das ist ein Cousin von meinem Mann“, sagt sie.",
"„Von mir?“, fragt Herr Sonntag. „Nein! Das ist doch dein Onkel.“",
"„Mein Onkel hat einen Bart!“",
"„Vielleicht ist es sein Freund.“",
"„Mama, das ist Nummer elf“, sagt Emil. „Er ist immer da. Er nimmt immer drei Stück Torte.“",
"Frau Sonntag holt noch mehr Fotos. Oma ist neunundsiebzig, Oma ist achtundsiebzig, Oma ist siebenundsiebzig. Auf jedem Foto steht der dünne Mann neben der Torte.",
"„Ich rufe meine Mutter an“, sagt Frau Sonntag."],
["Oma ist zweiundachtzig, und sie hört nicht gut. Frau Sonntag telefoniert sehr laut mit ihr.",
"„Mama, wer ist der Mann auf deinem Foto?“",
"„Das ist doch dein Vater, Kind!“",
"„Nein, der andere! Er ist dünn, und er isst Torte.“",
"„Ach, der! Ein lieber Junge. Er ist der Bruder von Peter.“",
"„Wer ist Peter?“",
"„Das weiß ich nicht“, sagt Oma. „Aber er bringt immer Blumen.“",
"Dann ruft Oma Tante Rosi an, und Tante Rosi ruft ihre Tochter an. Herr Sonntag telefoniert mit seinen Eltern. Alle kennen den Mann, aber niemand kennt seinen Namen. Ihre Familie denkt: Er ist ein Sonntag. Seine Familie denkt: Das ist kein Sonntag!",
"Lili sieht das Foto noch einmal an. Der Mann ist so ernst. Und er sitzt … nein, er steht sehr gerade. Da lacht sie laut. „Ich kenne ihn!“, ruft sie. „Das ist mein Kellner!“",
"Am Montag geht Lili ins Café. „Herr Ernst“, fragt sie, „sind Sie die Nummer elf?“",
"Herr Ernst sagt lange nichts. Dann nimmt er einen Stuhl. „Jedes Jahr bringe ich eine Torte zu diesem Geburtstag“, sagt er leise. „Ich stelle die Torte auf den Tisch, und eine alte Dame sagt: Junge, warum isst du nichts? Und dann macht jemand ein Foto.“",
"„Und Ihre Familie?“",
"„Ich bin geschieden, und mein Bruder hat nie Zeit.“ Er sieht auf seine Hände. „Ihre Torte ist sehr gut. Und sie fragt immer: Schläfst du genug?“",
"Im Dezember hat Oma wieder Geburtstag. Auf dem neuen Foto sind zwölf Personen. Herr Ernst steht nicht mehr hinten, er sitzt neben Oma. Jetzt kennen alle seinen Vornamen: Er heißt Peter. Und wer ist dann der Bruder?",
"„Das ist ein schönes Foto“, sagt Oma. „Aber sagt mal: Wer ist die junge Frau da? Sie isst schon ihr drittes Stück!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Sonntag":["Sunday; Sonntag (surname)","vasárnap; Sonntag (vezetéknév)"],"Lili":["Lili","Lili"],"Familie":["family","család"],"kocht":["cooks, makes","főz"],"schneidet":["cuts","szeleteli"],"Kuchen":["cake","sütemény"],"Emil":["Emil","Emil"],"spielt":["plays","játszik"],"Katze":["cat","macska"],"hängt":["hangs","lóg"],
"Foto":["photo","fotó"],"Geburtstag":["birthday","születésnap"],"achtzig":["eighty","nyolcvan"],"siehst":["see","látod"],"Personen":["people","személy"],"schläft":["sleeps","alszik"],"müde":["tired","fáradt"],"Bruder":["brother","testvér, báty"],"Tom":["Tom","Tom"],"ledig":["single","egyedülálló"],
"Tante":["aunt","nagynéni"],"Rosi":["Rosi","Rosi"],"isst":["eats","eszik"],"gern":["gladly, with pleasure","szívesen"],"Haaren":["hair","haj"],"Tochter":["daughter","lánya"],"verheiratet":["married","házas"],"Zahnarzt":["dentist","fogorvos"],"ihr":["her; to her","az ő … (nő); vele"],"Sohn":["son","fia"],
"lustig":["funny","vicces"],"frech":["cheeky","szemtelen"],"Kleine":["(der Kleine) the little one","(der Kleine) a kicsi"],"Sahne":["cream","tejszínhab"],"Gesicht":["face","arc"],"Hund":["dog","kutya"],"zählt":["counts","számol"],"Oma":["grandma","nagymama"],"Opa":["grandpa","nagypapa"],"Geschwister":["brothers and sisters","testvérek"],
"Teller":["plate","tányér"],"dünn":["thin","vékony"],"hinten":["at the back","hátul"],"Torte":["cake, gateau","torta"],"lacht":["laughs","nevet"],"Cousin":["cousin","unokatestvér"],"Onkel":["uncle","nagybácsi"],"Bart":["beard","szakáll"],"sein":["his","az ő … (férfi)"],"Mama":["Mum","anya"],
"Nummer":["number","szám"],"Stück":["piece","darab, szelet"],"holt":["fetches","hozza"],"Fotos":["photos","fotók"],"neunundsiebzig":["seventy-nine","hetvenkilenc"],"achtundsiebzig":["seventy-eight","hetvennyolc"],"siebenundsiebzig":["seventy-seven","hetvenhét"],"dünne":["thin","vékony"],"rufe":["(anrufen) call","(anrufen) felhívom"],"zweiundachtzig":["eighty-two","nyolcvankettő"],
"hört":["hears","hall"],"telefoniert":["is on the phone","telefonál"],"Ach":["oh","á"],"lieber":["dear; rather","kedves; inkább"],"Peter":["Peter","Peter"],"Blumen":["flowers","virágok"],"ruft":["calls, shouts","kiált, hív"],"Eltern":["parents","szülők"],"ernst":["serious","komoly"],"kenne":["know","ismerem"],
"Kellner":["waiter","pincér"],"Café":["café","kávézó"],"bringe":["bring","hozok"],"stelle":["put","teszem"],"Dame":["lady","hölgy"],"geschieden":["divorced","elvált"],"schläfst":["sleep","alszol"],"Dezember":["December","december"],"Vornamen":["first name","keresztnév"],"drittes":["third","harmadik"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Family',hu:'Család'},words:[
{de:'die Mutter',en:'the mother',hu:'anya'},
{de:'der Vater',en:'the father',hu:'apa'},
{de:'der Bruder',en:'the brother',hu:'fiútestvér'},
{de:'der Sohn',en:'the son',hu:'fia valakinek'},
{de:'die Tochter',en:'the daughter',hu:'lánya valakinek'},
{de:'die Oma',en:'the grandma',hu:'nagymama'},
{de:'der Opa',en:'the grandpa',hu:'nagypapa'},
{de:'die Tante',en:'the aunt',hu:'nagynéni'}]},
{name:{en:'More people and animals',hu:'Még több ember és állat'},words:[
{de:'der Onkel',en:'the uncle',hu:'nagybácsi'},
{de:'der Cousin',en:'the cousin',hu:'unokatestvér'},
{de:'die Geschwister',en:'the brothers and sisters',hu:'testvérek'},
{de:'der Freund',en:'the friend',hu:'barát'},
{de:'der Zahnarzt',en:'the dentist',hu:'fogorvos'},
{de:'der Hund',en:'the dog',hu:'kutya'},
{de:'die Katze',en:'the cat',hu:'macska'},
{de:'der Vorname',en:'the first name',hu:'keresztnév',forms:['Vornamen']}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'telefonieren mit',en:'to be on the phone with',hu:'telefonálni valakivel',c:'Dat',forms:['telefoniert']},
{de:'spielen mit',en:'to play with',hu:'játszani valakivel',c:'Dat',forms:['spielt']},
{de:'anrufen',en:'to call (on the phone)',hu:'felhívni',sep:'an',forms:['ruft','rufe']},
{de:'verheiratet sein mit',en:'to be married to',hu:'valaki házastársának lenni',c:'Dat',forms:['verheiratet mit']},
{de:'schlafen',en:'to sleep',hu:'aludni',forms:['schläft','schläfst']},
{de:'kennen',en:'to know (a person)',hu:'ismerni',forms:['kenne']},
{de:'kochen',en:'to cook',hu:'főzni',forms:['kocht']},
{de:'schneiden',en:'to cut',hu:'vágni',forms:['schneidet']}]},
{name:{en:'On the photo',hu:'A fotón'},words:[
{de:'das Foto',en:'the photo',hu:'fotó'},
{de:'der Geburtstag',en:'the birthday',hu:'születésnap'},
{de:'die Torte',en:'the big cake',hu:'torta'},
{de:'das Stück',en:'the piece',hu:'darab, szelet'},
{de:'der Bart',en:'the beard',hu:'szakáll'},
{de:'das Haar',en:'the hair',hu:'haj',forms:['Haaren']},
{de:'das Gesicht',en:'the face',hu:'arc'},
{de:'die Nummer',en:'the number',hu:'szám'}]},
{name:{en:'What are they like?',hu:'Milyenek?'},words:[
{de:'ledig',en:'single',hu:'egyedülálló'},
{de:'geschieden',en:'divorced',hu:'elvált'},
{de:'lustig',en:'funny',hu:'vicces'},
{de:'frech',en:'cheeky',hu:'szemtelen'},
{de:'dünn',en:'thin',hu:'vékony'},
{de:'lieb',en:'dear, kind',hu:'kedves',forms:['lieber']},
{de:'immer',en:'always',hu:'mindig'},
{de:'genug',en:'enough',hu:'eleget'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'mein, dein, sein, ihr, unser',hu:'mein, dein, sein, ihr, unser'},
targets:['Das ist unsere Familie','Das ist mein Vater','das ist meine Tante Rosi','Das ist ihre Tochter','Emil spielt mit seiner Katze','Das ist doch dein Onkel'],
text:{en:'These words take the same endings as ein: mein Vater, meine Mutter, mein Kind, and meine for more than one. In the Akkusativ only der words change: Ich rufe meinen Bruder an. Careful with sein and ihr: a man’s dog is sein Hund, a woman’s dog is ihr Hund. unser means “our”.',hu:'Ezek a szavak ugyanolyan végződést kapnak, mint az ein: mein Vater, meine Mutter, mein Kind, többes számban meine. Tárgyesetben csak a der szavak változnak: Ich rufe meinen Bruder an. A magyarban csak „a kutyája” van, a németben két szó: egy férfi kutyája sein Hund, egy nő kutyája ihr Hund. Az unser azt jelenti: a mi …-nk.'},
table:[['','der, das','die, plural'],['ich','*mein* Vater','*meine* Mutter'],['du','*dein* Kind','*deine* Tante'],['er','*sein* Hund','*seine* Katze'],['sie','*ihr* Hund','*ihre* Katze'],['wir','*unser* Haus','*unsere* Kinder']],
examples:[{de:'Tom und seine Schwester sind hier.',en:'Tom and his sister are here.',hu:'Tom és a nővére itt vannak.'},{de:'Anna sucht ihren Hund.',en:'Anna is looking for her dog.',hu:'Anna keresi a kutyáját.'},{de:'Wo sind deine Eltern?',en:'Where are your parents?',hu:'Hol vannak a szüleid?'}],
drill:[{en:'That’s my brother.',hu:'Ez a bátyám.',de:'Das ist ___ Bruder. (ich)',a:'mein'},
{en:'Anna and her husband live in Vienna.',hu:'Anna és a férje Bécsben laknak.',de:'Anna und ___ Mann wohnen in Wien. (Annas Mann)',a:'ihr'},
{en:'Paul loves his cat.',hu:'Paul szereti a macskáját.',de:'Paul liebt ___ Katze. (Pauls Katze)',a:'seine'},
{en:'What’s your daughter’s name?',hu:'Hogy hívják a lányodat?',de:'Wie heißt ___ Tochter? (du)',a:'deine'},
{en:'Our house is old but beautiful.',hu:'A házunk régi, de szép.',de:'___ Haus ist alt, aber schön. (wir)',a:'Unser'}]},
{title:{en:'haben, and how old you are',hu:'haben, és hány éves vagy'},
targets:['Meine Mutter hat Geburtstag','Sie ist achtzig','Mein Onkel hat einen Bart','Oma ist zweiundachtzig','mein Bruder hat nie Zeit'],
text:{en:'haben is a little irregular: the b disappears in du hast and er hat. You “have” brothers and sisters, time, hunger and a birthday. But your age goes with sein, as in English: Ich bin dreißig, or Ich bin dreißig Jahre alt. The question is: Wie alt bist du?',hu:'A haben kicsit rendhagyó: a b eltűnik a du hast és az er hat alakból. A német azt mondja: „bírok” testvért, időt, éhséget és születésnapot: Ich habe einen Bruder (van egy bátyám). Az életkorhoz viszont sein kell: Ich bin dreißig, vagy Ich bin dreißig Jahre alt. A kérdés: Wie alt bist du?'},
table:[['','haben','sein'],['ich','*habe* Zeit','*bin* zwanzig'],['du','*hast* Geburtstag','*bist* zwanzig'],['er, sie','*hat* zwei Söhne','*ist* zwanzig'],['wir, Sie','*haben* einen Hund','*sind* zwanzig'],['ihr','*habt* Hunger','*seid* zwanzig']],
examples:[{de:'Ich habe zwei Brüder.',en:'I have two brothers.',hu:'Két fiútestvérem van.'},{de:'Mein Sohn ist acht Jahre alt.',en:'My son is eight years old.',hu:'A fiam nyolcéves.'},{de:'Wann hast du Geburtstag?',en:'When is your birthday?',hu:'Mikor van a születésnapod?'}],
drill:[{en:'How old is your grandma?',hu:'Hány éves a nagymamád?',de:'Wie alt ___ deine Oma?',a:'ist'},
{en:'My uncle has three children.',hu:'A nagybátyámnak három gyereke van.',de:'Mein Onkel ___ drei Kinder.',a:'hat'},
{en:'Do you have brothers and sisters?',hu:'Vannak testvéreid?',de:'___ du Geschwister?',a:'Hast'},
{en:'I’m thirty-four years old.',hu:'Harmincnégy éves vagyok.',de:'Ich ___ vierunddreißig Jahre alt.',a:'bin'},
{en:'We don’t have a dog, but we have two cats.',hu:'Nincs kutyánk, de van két macskánk.',de:'Wir ___ keinen Hund, aber zwei Katzen.',a:'haben'}]},
{title:{en:'er isst, sie schläft: a new vowel',hu:'er isst, sie schläft: új magánhangzó'},
targets:['Er schläft, denn er ist immer müde','Sie isst gern, und sie spricht viel','Schläfst du genug','Er nimmt immer drei Stück Torte','warum isst du nichts'],
text:{en:'Some short, common verbs change their vowel, but only with du and with er or sie. a becomes ä: schlafen, er schläft. e becomes i or ie: essen, er isst; lesen, er liest. All the other forms are regular: ich schlafe, wir essen. Learn them in pairs, said aloud: ich spreche, er spricht.',hu:'Néhány rövid, gyakori ige magánhangzója megváltozik, de csak du, illetve er vagy sie mellett. Az a-ból ä lesz: schlafen, er schläft. Az e-ből i vagy ie: essen, er isst; lesen, er liest. A többi alak szabályos: ich schlafe, wir essen. Párokban tanuld meg, hangosan: ich spreche, er spricht.'},
table:[['','ich','du','er, sie'],['schlafen','schlafe','schl*ä*fst','schl*ä*ft'],['fahren','fahre','f*ä*hrst','f*ä*hrt'],['essen','esse','*i*sst','*i*sst'],['sprechen','spreche','spr*i*chst','spr*i*cht'],['lesen','lese','l*ie*st','l*ie*st'],['nehmen','nehme','n*imm*st','n*imm*t']],
examples:[{de:'Mein Vater liest die Zeitung.',en:'My father is reading the newspaper.',hu:'Az apám újságot olvas.'},{de:'Fährst du nach Berlin?',en:'Are you going to Berlin?',hu:'Berlinbe utazol?'},{de:'Sie sieht ihre Oma jeden Tag.',en:'She sees her grandma every day.',hu:'Mindennap látja a nagymamáját. (nő)'}],
drill:[{en:'My dog sleeps in my bed.',hu:'A kutyám az ágyamban alszik.',de:'Mein Hund ___ (schlafen) in meinem Bett.',a:'schläft'},
{en:'What do you have for breakfast?',hu:'Mit eszel reggelire?',de:'Was ___ (essen) du zum Frühstück?',a:'isst'},
{en:'Aunt Rosi speaks very loudly.',hu:'Rosi néni nagyon hangosan beszél.',de:'Tante Rosi ___ (sprechen) sehr laut.',a:'spricht'},
{en:'Are you reading the book?',hu:'Olvasod a könyvet?',de:'___ (lesen) du das Buch?',a:'Liest'},
{en:'My brother drives an old car.',hu:'A bátyám egy régi autót vezet.',de:'Mein Bruder ___ (fahren) ein altes Auto.',a:'fährt'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The new photo',hu:'Az új fotó'},lines:[
{who:'Mia',de:'Wer ist das auf dem Foto?',en:'Who’s that in the photo?',hu:'Ki az ott a fotón?'},
{who:'Ben',de:'Das ist mein Bruder mit seiner Frau.',en:'That’s my brother with his wife.',hu:'Az a bátyám a feleségével.'},
{who:'Mia',de:'Und das Kind? Ist das ihr Sohn?',en:'And the child? Is that their son?',hu:'És a gyerek? Az ő fiuk?'},
{who:'Ben',de:'Ja, das ist Leo. Er ist drei, und er schläft nie.',en:'Yes, that’s Leo. He’s three, and he never sleeps.',hu:'Igen, ő Leo. Hároméves, és sosem alszik.'},
{who:'Mia',de:'Er sieht aus wie dein Vater!',en:'He looks like your father!',hu:'Úgy néz ki, mint az apád!'},
{who:'Ben',de:'Stimmt. Beide haben keine Haare.',en:'True. Neither of them has any hair.',hu:'Tényleg. Egyiküknek sincs haja.'}]},
{title:{en:'Family lunch',hu:'Családi ebéd'},lines:[
{who:'Oma',de:'Warum isst du nichts, Kind?',en:'Why aren’t you eating anything, child?',hu:'Miért nem eszel semmit, gyermekem?'},
{who:'Paul',de:'Oma, ich esse schon mein drittes Stück!',en:'Grandma, I’m already eating my third piece!',hu:'Nagyi, már a harmadik szeletemet eszem!'},
{who:'Oma',de:'Das ist nicht genug. Du bist so dünn.',en:'That’s not enough. You’re so thin.',hu:'Az nem elég. Olyan vékony vagy.'},
{who:'Paul',de:'Oma, ich bin nicht dünn.',en:'Grandma, I’m not thin.',hu:'Nagyi, nem vagyok vékony.'},
{who:'Oma',de:'Opa, wo ist meine Brille?',en:'Grandpa, where are my glasses?',hu:'Papa, hol a szemüvegem?'},
{who:'Opa',de:'Auf deiner Nase.',en:'On your nose.',hu:'Az orrodon.'},
{who:'Oma',de:'Dann ist sie nicht gut genug.',en:'Then they’re not good enough.',hu:'Akkor nem elég jó.'}]}
],
sort:[
{title:{en:'mein or meine?',hu:'mein vagy meine?'},buckets:['mein','meine'],items:[['Vater',0],['Mutter',1],['Bruder',0],['Tante',1],['Kind',0],['Kinder',1],['Onkel',0],['Tochter',1],['Hund',0],['Geschwister',1]]},
{title:{en:'Does the vowel change with er and sie?',hu:'Változik a magánhangzó er és sie mellett?'},buckets:[{en:'it changes',hu:'változik'},{en:'it stays',hu:'marad'}],items:[['schlafen',0],['kochen',1],['essen',0],['spielen',1],['lesen',0],['wohnen',1],['fahren',0],['kaufen',1],['nehmen',0],['kennen',1]]}
],
spot:[
{de:'Mein Mutter hat heute Geburtstag.',bad:'Mein',fix:'Meine Mutter hat heute Geburtstag.',en:'It’s my mother’s birthday today.',hu:'Ma van az anyám születésnapja.',why:{en:'die Mutter, so meine',hu:'die Mutter, tehát meine'}},
{de:'Er schlaft bis zehn Uhr.',bad:'schlaft',fix:'Er schläft bis zehn Uhr.',en:'He sleeps until ten o’clock.',hu:'Tízig alszik. (férfi)',why:{en:'er and sie: a becomes ä',hu:'er és sie mellett az a-ból ä lesz'}},
{de:'Ich habe dreißig Jahre alt.',bad:'habe',fix:'Ich bin dreißig Jahre alt.',en:'I’m thirty years old.',hu:'Harmincéves vagyok.',why:{en:'your age goes with sein',hu:'az életkorhoz sein kell'}},
{de:'Anna ruft sein Mann an.',bad:'sein',fix:'Anna ruft ihren Mann an.',en:'Anna calls her husband.',hu:'Anna felhívja a férjét.',why:{en:'Anna is a woman: ihr; Akkusativ: ihren',hu:'Anna nő: ihr; tárgyesetben ihren'}},
{de:'Mein Opa sprecht kein Englisch.',bad:'sprecht',fix:'Mein Opa spricht kein Englisch.',en:'My grandpa doesn’t speak English.',hu:'A nagypapám nem beszél angolul.',why:{en:'er: e becomes i',hu:'er mellett az e-ből i lesz'}},
{de:'Sie ist verheiratet von einem Arzt.',bad:'von',fix:'Sie ist verheiratet mit einem Arzt.',en:'She’s married to a doctor.',hu:'Egy orvos a férje. (nő)',why:{en:'married “with”: mit',hu:'a verheiratet mellé mit kell'}},
{de:'Habst du einen Bruder?',bad:'Habst',fix:'Hast du einen Bruder?',en:'Do you have a brother?',hu:'Van egy bátyád?',why:{en:'the b disappears: du hast',hu:'a b eltűnik: du hast'}},
{de:'Wir spielen mit unsere Katze.',bad:'unsere',fix:'Wir spielen mit unserer Katze.',en:'We’re playing with our cat.',hu:'A macskánkkal játszunk.',why:{en:'after mit: die becomes der, unsere becomes unserer',hu:'mit után a die-ből der, az unsere-ből unserer lesz'}}
],
truefalse:[
{de:'Oma ist auf dem großen Foto achtzig.',ok:true,en:'Grandma is eighty in the big photo.',hu:'A nagymama nyolcvanéves a nagy fotón.'},
{de:'Tom ist verheiratet.',ok:false,en:'Tom is married.',hu:'Tom házas.',why:{en:'He is single.',hu:'Egyedülálló.'}},
{de:'Der dünne Mann isst nichts.',ok:false,en:'The thin man doesn’t eat anything.',hu:'A vékony férfi semmit sem eszik.',why:{en:'He always has three pieces of cake.',hu:'Mindig három szelet tortát eszik.'}},
{de:'Der Mann ist auf jedem Foto.',ok:true,en:'The man is in every photo.',hu:'A férfi minden fotón rajta van.'},
{de:'Frau Sonntag kennt den Mann.',ok:false,en:'Mrs Sonntag knows the man.',hu:'Sonntag asszony ismeri a férfit.',why:{en:'She thinks he is from her husband’s family.',hu:'Azt hiszi, a férje családjából való.'}},
{de:'Lili kennt den Mann aus dem Café.',ok:true,en:'Lili knows the man from the café.',hu:'Lili a kávézóból ismeri a férfit.'},
{de:'Herr Ernst ist geschieden.',ok:true,en:'Mr Ernst is divorced.',hu:'Ernst úr elvált.'},
{de:'Auf dem neuen Foto sind elf Personen.',ok:false,en:'There are eleven people in the new photo.',hu:'Az új fotón tizenegyen vannak.',why:{en:'There are twelve now.',hu:'Most már tizenketten vannak.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to be on the phone with Grandma',hu:'telefonálni a nagymamával',de:'mit der Oma ___',a:'telefonieren',ok:['spielen','kochen']},
{en:'to play with the dog',hu:'játszani a kutyával',de:'mit dem Hund ___',a:'spielen'},
{en:'to call one’s father on Sunday',hu:'vasárnap felhívni az apját',de:'den Vater am Sonntag ___',a:'anrufen'},
{en:'to be married to a dentist',hu:'egy fogorvos házastársának lenni',de:'mit einem Zahnarzt verheiratet ___',a:'sein'},
{en:'to sleep in bed until ten',hu:'tízig az ágyban aludni',de:'bis zehn Uhr im Bett ___',a:'schlafen',ok:['bleiben']},
{en:'to cut the cake into twelve pieces',hu:'tizenkét szeletre vágni a tortát',de:'die Torte in zwölf Stücke ___',a:'schneiden'},
{en:'to cook a soup',hu:'levest főzni',de:'eine Suppe ___',a:'kochen'},
{en:'to have one’s birthday today',hu:'ma ünnepelni a születésnapját',de:'heute Geburtstag ___',a:'haben'},
{en:'to know all the neighbours well',hu:'jól ismerni minden szomszédot',de:'alle Nachbarn gut ___',a:'kennen'},
{en:'to take a photo of the family',hu:'fotót készíteni a családról',de:'ein Foto von der Familie ___',a:'machen',ok:['haben']}
],
gaps:[
{en:'My mother’s mother is my grandma.',hu:'Az anyám anyja a nagymamám.',de:'Die Mutter von meiner Mutter ist meine ___.',a:'Oma'},
{en:'My father’s brother is my uncle.',hu:'Az apám bátyja a nagybátyám.',de:'Der Bruder von meinem Vater ist mein ___.',a:'Onkel'},
{en:'My tooth hurts. I’m going to the dentist.',hu:'Fáj a fogam. Fogorvoshoz megyek.',de:'Mein Zahn tut weh. Ich gehe zum ___.',a:'Zahnarzt'},
{en:'The cat is sitting on the wardrobe, looking at the dog.',hu:'A macska a szekrényen ül, és nézi a kutyát.',de:'Die ___ sitzt auf dem Schrank und sieht den Hund an.',a:'Katze'},
{en:'My grandpa has a long white beard.',hu:'A nagypapámnak hosszú fehér szakálla van.',de:'Mein Opa hat einen langen weißen ___.',a:'Bart'},
{en:'Anna has no husband and no children. She’s single.',hu:'Annának nincs férje, és nincsenek gyerekei. Egyedülálló.',de:'Anna hat keinen Mann und keine Kinder. Sie ist ___.',a:'ledig'},
{en:'Uncle Tom is very funny. Everybody always laughs.',hu:'Tom bácsi nagyon vicces. Mindig mindenki nevet.',de:'Onkel Tom ist sehr ___. Alle lachen immer.',a:'lustig'},
{en:'Would you like another piece of cake?',hu:'Szeretnél még egy szelet süteményt?',de:'Möchtest du noch ein ___ Kuchen?',a:'Stück'},
{en:'Eva has two children: a daughter and a son.',hu:'Evának két gyereke van: egy lánya és egy fia.',de:'Eva hat zwei Kinder: eine ___ und einen Sohn.',a:'Tochter'},
{en:'I eat a lot, but I’m very thin.',hu:'Sokat eszem, de nagyon vékony vagyok.',de:'Ich esse viel, aber ich bin sehr ___.',a:'dünn'},
{en:'How many brothers and sisters do you have? – A brother and two sisters.',hu:'Hány testvéred van? – Egy bátyám és két nővérem.',de:'Wie viele ___ hast du? – Einen Bruder und zwei Schwestern.',a:'Geschwister'},
{en:'My first name is Eva, and my surname is Groß.',hu:'A keresztnevem Eva, a vezetéknevem Groß.',de:'Mein ___ ist Eva, und mein Nachname ist Groß.',a:'Vorname'}
],

/* ---------- Build ---------- */
build:[
{en:'My sister is married and has two children.',hu:'A nővérem házas, és két gyereke van.',de:'Meine Schwester ist verheiratet und hat zwei Kinder.',ok:['Meine Schwester hat zwei Kinder und ist verheiratet.']},
{en:'Our grandpa sleeps every day after lunch.',hu:'A nagypapánk minden ebéd után alszik.',de:'Unser Opa schläft jeden Tag nach dem Essen.',ok:['Jeden Tag nach dem Essen schläft unser Opa.','Nach dem Essen schläft unser Opa jeden Tag.']},
{en:'I call my mother on Sunday.',hu:'Vasárnap felhívom az anyámat.',de:'Ich rufe meine Mutter am Sonntag an.',ok:['Am Sonntag rufe ich meine Mutter an.','Ich rufe am Sonntag meine Mutter an.']},
{en:'How old are your brothers and sisters?',hu:'Hány évesek a testvéreid?',de:'Wie alt sind deine Geschwister?'},
{en:'His brother works as a dentist in Berlin.',hu:'A bátyja fogorvosként dolgozik Berlinben. (férfi)',de:'Sein Bruder arbeitet als Zahnarzt in Berlin.',ok:['Sein Bruder arbeitet in Berlin als Zahnarzt.']},
{en:'The child is playing with its dog in the courtyard.',hu:'A gyerek a kutyájával játszik az udvarban.',de:'Das Kind spielt mit seinem Hund im Hof.',ok:['Das Kind spielt im Hof mit seinem Hund.']},
{en:'She’s on the phone with her daughter every evening.',hu:'Minden este telefonál a lányával. (nő)',de:'Sie telefoniert jeden Abend mit ihrer Tochter.',ok:['Jeden Abend telefoniert sie mit ihrer Tochter.','Sie telefoniert mit ihrer Tochter jeden Abend.']},
{en:'My son only eats pasta with butter.',hu:'A fiam csak vajas tésztát eszik.',de:'Mein Sohn isst nur Nudeln mit Butter.'},
{en:'Our aunt knows everybody in town.',hu:'A nagynénénk mindenkit ismer a városban.',de:'Unsere Tante kennt alle Leute in der Stadt.'},
{en:'He always takes the last piece of cake.',hu:'Mindig elveszi az utolsó szelet tortát. (férfi)',de:'Er nimmt immer das letzte Stück Torte.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Opa schläft, ___ er ist müde.',options:['denn','aber','oder','wo'],a:0,en:'Grandpa is asleep because he’s tired.',hu:'A nagypapa alszik, mert fáradt.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Anna hat zwei Brüder, ___ sie hat keine Schwester.',options:['oder','aber','denn','wie'],a:1,en:'Anna has two brothers, but she has no sister.',hu:'Annának két bátyja van, de nincs nővére.',why:{en:'yes, then no: aber',hu:'egy igen, aztán egy nem: aber'}},
{de:'Ich rufe Oma an, ___ sie hat heute Geburtstag.',options:['aber','oder','denn','auch'],a:2,en:'I’m calling Grandma because it’s her birthday today.',hu:'Felhívom a nagymamát, mert ma van a születésnapja.',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'Ist er dein Bruder ___ dein Cousin?',options:['und','denn','aber','oder'],a:3,en:'Is he your brother or your cousin?',hu:'A bátyád vagy az unokatestvéred?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Tom ist sehr lieb, ___ manchmal ist er frech.',options:['aber','denn','oder','wer'],a:0,en:'Tom is very kind, but sometimes he’s cheeky.',hu:'Tom nagyon kedves, de néha szemtelen.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Mein Vater kocht, ___ meine Mutter liest die Zeitung.',options:['oder','und','denn','wo'],a:1,en:'My father cooks, and my mother reads the newspaper.',hu:'Az apám főz, az anyám pedig újságot olvas.',why:{en:'two things at the same time: und',hu:'két dolog egyszerre: und'}},
{de:'Wir essen Torte, ___ Mia ist heute sechs!',options:['aber','oder','wie','denn'],a:3,en:'We’re eating cake because Mia is six today!',hu:'Tortát eszünk, mert Mia ma hatéves!',why:{en:'the reason: denn',hu:'az ok: denn'}},
{de:'___ ist der Mann neben deiner Tante?',options:['Wo','Wer','Woher','Denn'],a:1,en:'Who’s the man next to your aunt?',hu:'Ki az a férfi a nagynénéd mellett?',why:{en:'a person: wer',hu:'személy: wer'}}
],
connect:[
{x:'Emil lacht.',y:'Sein Onkel ist lustig.',use:'denn',de:'Emil lacht, denn sein Onkel ist lustig.',en:'Emil is laughing because his uncle is funny.',hu:'Emil nevet, mert vicces a nagybátyja.'},
{x:'Meine Oma ist alt.',y:'Meine Oma tanzt gern.',use:'aber',de:'Meine Oma ist alt, aber sie tanzt gern.',ok:['Meine Oma ist alt, aber meine Oma tanzt gern.','Meine Oma ist alt, aber tanzt gern.'],en:'My grandma is old, but she likes dancing.',hu:'A nagymamám idős, de szeret táncolni.'},
{x:'Tom ist nicht hier.',y:'Seine Tochter ist krank.',use:'denn',de:'Tom ist nicht hier, denn seine Tochter ist krank.',en:'Tom isn’t here because his daughter is ill.',hu:'Tom nincs itt, mert beteg a lánya.'},
{x:'Eva hat einen Sohn.',y:'Eva hat eine Tochter.',use:'und',de:'Eva hat einen Sohn und eine Tochter.',ok:['Eva hat eine Tochter und einen Sohn.','Eva hat einen Sohn, und sie hat eine Tochter.'],en:'Eva has a son and a daughter.',hu:'Evának van egy fia és egy lánya.'},
{x:'Ich kenne den Mann.',y:'Ich kenne seinen Namen nicht.',use:'aber',de:'Ich kenne den Mann, aber ich kenne seinen Namen nicht.',ok:['Ich kenne den Mann, aber seinen Namen kenne ich nicht.','Ich kenne den Mann, aber nicht seinen Namen.','Ich kenne den Mann, aber seinen Namen nicht.'],en:'I know the man, but I don’t know his name.',hu:'Ismerem a férfit, de nem tudom a nevét.'},
{x:'Wir kaufen eine Torte.',y:'Papa hat Geburtstag.',use:'denn',de:'Wir kaufen eine Torte, denn Papa hat Geburtstag.',en:'We’re buying a cake because it’s Dad’s birthday.',hu:'Tortát veszünk, mert Apának születésnapja van.'},
{x:'Der Hund schläft im Flur.',y:'Die Katze schläft im Bett.',use:'und',de:'Der Hund schläft im Flur, und die Katze schläft im Bett.',ok:['Der Hund schläft im Flur und die Katze im Bett.','Der Hund schläft im Flur und die Katze schläft im Bett.','Die Katze schläft im Bett, und der Hund schläft im Flur.','Der Hund schläft im Flur, und die Katze im Bett.'],en:'The dog sleeps in the hall, and the cat sleeps in the bed.',hu:'A kutya az előszobában alszik, a macska pedig az ágyban.'},
{x:'Mein Cousin ist geschieden.',y:'Mein Cousin ist glücklich.',use:'aber',de:'Mein Cousin ist geschieden, aber glücklich.',ok:['Mein Cousin ist geschieden, aber er ist glücklich.'],en:'My cousin is divorced but happy.',hu:'Az unokatestvérem elvált, de boldog.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'This is my sister.',hu:'Ez a nővérem.',de:'Das ist meine Schwester.'},
{en:'Do you have a sister?',hu:'Van nővéred?',de:'Hast du eine Schwester?',ok:['[Hast du/Haben Sie] eine Schwester?']},
{en:'How old is your son?',hu:'Hány éves a fiad?',de:'Wie alt ist dein Sohn?',ok:['Wie alt ist [dein/Ihr] Sohn?']},
{en:'I’m twenty years old.',hu:'Húszéves vagyok.',de:'Ich bin zwanzig Jahre alt.',ok:['Ich bin zwanzig.']},
{en:'Her husband is very funny.',hu:'A férje nagyon vicces. (nő)',de:'Ihr Mann ist sehr lustig.'},
{en:'My father is still asleep.',hu:'Az apám még alszik.',de:'Mein Vater schläft noch.'},
{en:'It’s my birthday today.',hu:'Ma van a születésnapom.',de:'Ich habe heute Geburtstag.',ok:['Heute habe ich Geburtstag.','Heute ist mein Geburtstag.']},
{en:'His parents live in Vienna.',hu:'A szülei Bécsben laknak. (férfi)',de:'Seine Eltern wohnen in Wien.'},
{en:'Don’t you eat meat?',hu:'Nem eszel húst?',de:'Isst du kein Fleisch?',ok:['[Isst du/Essen Sie] kein Fleisch?']},
{en:'I’ll call you tomorrow.',hu:'Holnap felhívlak.',de:'Ich rufe dich morgen an.',ok:['Morgen rufe ich dich an.','Ich rufe [Sie/euch] morgen an.']},
{en:'I’m on the phone with my mother.',hu:'Az anyámmal telefonálok.',de:'Ich telefoniere mit meiner Mutter.'},
{en:'Are you married or single?',hu:'Házas vagy, vagy egyedülálló?',de:'Bist du verheiratet oder ledig?',ok:['[Sind Sie/Bist du] verheiratet oder ledig?','Bist du ledig oder verheiratet?']}
],
fromStory:[
{en:'This is my father.',hu:'Ez az apám.',de:'Das ist mein Vater.'},
{en:'He’s asleep because he’s always tired.',hu:'Alszik, mert mindig fáradt. (férfi)',de:'Er schläft, denn er ist immer müde.'},
{en:'My uncle has a beard!',hu:'A nagybátyámnak szakálla van!',de:'Mein Onkel hat einen Bart!'},
{en:'I’m calling my mother',hu:'Felhívom az anyámat',de:'Ich rufe meine Mutter an'},
{en:'That’s my waiter!',hu:'Ez az én pincérem!',de:'Das ist mein Kellner!'},
{en:'And your family? (polite)',hu:'És az Ön családja?',de:'Und Ihre Familie?'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzähl von deiner Familie oder von deinen Freunden! Wer sind sie, wie alt sind sie, und wie sind sie?',en:'Talk about your family or your friends! Who are they, how old are they, and what are they like?',hu:'Mesélj a családodról vagy a barátaidról! Kik ők, hány évesek, és milyenek?',
steps:[
{name:{en:'How many are you?',hu:'Hányan vagytok?'},say:['Wir sind … Personen.','Ich habe … Geschwister.']},
{name:{en:'One person',hu:'Egy személy'},say:['Das ist mein / meine …','Er / Sie heißt … und ist … Jahre alt.']},
{name:{en:'What does he or she do?',hu:'Mit csinál?'},say:['Er / Sie arbeitet als …','Er / Sie schläft / isst / liest gern …']},
{name:{en:'Something special',hu:'Valami különleges'},say:['Er / Sie ist sehr lustig, denn …','Aber …']}],
words:['mein','meine','sein','ihr','und','aber','denn','verheiratet','Geschwister','immer'],
model:'Meine Familie ist klein. Wir sind vier Personen: meine Mutter, mein Bruder, unsere Katze und ich. Meine Mutter heißt Maria, und sie ist einundfünfzig. Sie arbeitet als Zahnärztin. Sie isst nie Schokolade, aber sie kauft sie immer für uns. Mein Bruder ist achtzehn, und er schläft bis zwölf. Unsere Katze ist alt und sehr dick, denn sie frühstückt zweimal: zuerst mit meiner Mutter und dann mit mir. Meine Oma wohnt in Wien. Ich rufe sie jeden Sonntag an.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A birthday greeting on the radio.',hu:'Születésnapi köszöntés a rádióban.'},lines:[
{who:'Moderator',de:'Guten Morgen! Heute hat Opa Karl Geburtstag. Er ist neunzig Jahre alt, und er hört unser Radio jeden Tag. Seine Tochter sagt: „Papa, du bist der Beste!“ Seine fünf Enkel sagen: „Opa, wir kommen heute um drei, denn wir haben Hunger!“ Und seine Frau sagt: „Karl, mach bitte das Radio leise! Die Nachbarn schlafen noch.“',en:'Good morning! It’s Grandpa Karl’s birthday today. He’s ninety years old, and he listens to our radio station every day. His daughter says: “Dad, you’re the best!” His five grandchildren say: “Grandpa, we’re coming at three today because we’re hungry!” And his wife says: “Karl, please turn the radio down! The neighbours are still asleep.”',hu:'Jó reggelt! Ma van Karl nagypapa születésnapja. Kilencvenéves, és mindennap a mi rádiónkat hallgatja. A lánya azt mondja: „Apa, te vagy a legjobb!” Az öt unokája azt mondja: „Papa, ma háromkor jövünk, mert éhesek vagyunk!” A felesége pedig azt mondja: „Karl, kérlek, halkítsd le a rádiót! A szomszédok még alszanak.”'}],
questions:[
{q:'Wie alt ist Opa Karl?',en:'How old is Grandpa Karl?',hu:'Hány éves Karl nagypapa?',options:['Neunzehn','Neunzig','Neunundneunzig'],a:1},
{q:'Wer kommt um drei Uhr?',en:'Who’s coming at three o’clock?',hu:'Ki jön három órakor?',options:['Seine Enkel','Seine Nachbarn','Seine Geschwister'],a:0},
{q:'Was sagt seine Frau?',en:'What does his wife say?',hu:'Mit mond a felesége?',options:['Du bist der Beste.','Ich habe Hunger.','Das Radio ist zu laut.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Grandma Eva calls Jonas.',hu:'Eva nagymama felhívja Jonast.'},lines:[
{who:'Oma Eva',de:'Jonas, hier ist deine Oma! Isst du genug? Schläfst du genug? Ich habe ein neues Foto von dir, und du bist so dünn!',en:'Jonas, this is your grandma! Are you eating enough? Are you sleeping enough? I have a new photo of you, and you’re so thin!',hu:'Jonas, itt a nagymamád! Eszel eleget? Alszol eleget? Van egy új fotóm rólad, és olyan vékony vagy!'},
{who:'Oma Eva',de:'Dein Cousin Paul hat jetzt einen Bart. Er sieht aus wie dein Opa. Und deine Tante Rosi ist wieder verheiratet, mit ihrem Zahnarzt! Ruf mich an, mein Junge. Aber nicht um acht, denn da sehe ich meine Serie.',en:'Your cousin Paul has a beard now. He looks like your grandpa. And your aunt Rosi is married again, to her dentist! Call me, my boy. But not at eight, because that’s when I watch my series.',hu:'Paul unokatestvérednek most szakálla van. Úgy néz ki, mint a nagyapád. Rosi nénikéd pedig megint férjhez ment, a fogorvosához! Hívj fel, kisfiam. De ne nyolckor, mert akkor nézem a sorozatomat.'}],
questions:[
{q:'Wer hat einen Bart?',en:'Who has a beard?',hu:'Kinek van szakálla?',options:['Paul','Jonas','Der Zahnarzt'],a:0},
{q:'Mit wem ist Rosi verheiratet?',en:'Who is Rosi married to?',hu:'Ki Rosi férje?',options:['Mit Opa','Mit ihrem Cousin','Mit ihrem Zahnarzt'],a:2},
{q:'Was macht Oma um acht?',en:'What does Grandma do at eight?',hu:'Mit csinál a nagymama nyolckor?',options:['Sie schläft.','Sie sieht ihre Serie.','Sie kocht.'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two colleagues talk about their children.',hu:'Két kolléga a gyerekeiről beszél.'},lines:[
{who:'Herr Wolf',de:'Haben Sie Kinder, Frau Berg?',en:'Do you have children, Mrs Berg? (polite)',hu:'Vannak gyerekei, Berg asszony? (magázva)'},
{who:'Frau Berg',de:'Ja, drei. Meine Tochter ist sieben, und meine Söhne sind vier. Und Sie?',en:'Yes, three. My daughter is seven, and my sons are four. And you?',hu:'Igen, három. A lányom hét-, a fiaim négyévesek. És Önnek?'},
{who:'Herr Wolf',de:'Ich habe einen Sohn. Er liest viel, er spielt Klavier, und er kocht sehr gut.',en:'I have a son. He reads a lot, he plays the piano, and he cooks very well.',hu:'Egy fiam van. Sokat olvas, zongorázik, és nagyon jól főz.'},
{who:'Frau Berg',de:'Oh, wie schön! Wie alt ist er?',en:'Oh, how lovely! How old is he?',hu:'Ó, de jó! Hány éves?'},
{who:'Herr Wolf',de:'Zweiundvierzig. Und er wohnt noch bei uns.',en:'Forty-two. And he still lives with us.',hu:'Negyvenkettő. És még mindig nálunk lakik.'}],
questions:[
{q:'Wie viele Kinder hat Frau Berg?',en:'How many children does Mrs Berg have?',hu:'Hány gyereke van Berg asszonynak?',options:['Vier','Sieben','Drei'],a:2},
{q:'Wie alt ist die Tochter von Frau Berg?',en:'How old is Mrs Berg’s daughter?',hu:'Hány éves Berg asszony lánya?',options:['Vier','Sieben','Drei'],a:1},
{q:'Was macht der Sohn von Herrn Wolf gut?',en:'What does Mr Wolf’s son do well?',hu:'Mit csinál jól Wolf úr fia?',options:['Er kocht.','Er tanzt.','Er malt.'],a:0},
{q:'Wie alt ist er?',en:'How old is he?',hu:'Hány éves?',options:['24','42','14'],a:1}]}
],
dictation:[
{de:'Meine Tante hat drei Kinder und einen Hund.',en:'My aunt has three children and a dog.',hu:'A nagynénémnek három gyereke és egy kutyája van.'},
{de:'Sein Vater ist sechzig Jahre alt.',en:'His father is sixty years old.',hu:'Az apja hatvanéves. (férfi)'},
{de:'Mein Bruder isst viel, aber er ist dünn.',en:'My brother eats a lot, but he’s thin.',hu:'A bátyám sokat eszik, de vékony.'},
{de:'Unsere Oma telefoniert gern mit ihrer Tochter.',en:'Our grandma likes talking to her daughter on the phone.',hu:'A nagymamánk szívesen telefonál a lányával.'},
{de:'Liest du die Zeitung oder schläfst du?',en:'Are you reading the newspaper, or are you asleep?',hu:'Újságot olvasol, vagy alszol?'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Write about somebody in your family.',hu:'Írj valakiről a családodból!'},words:['die Oma','der Hund','kochen','immer','lustig','das Gesicht'],model:'Das ist meine Oma. Sie ist neunundsiebzig, und sie ist sehr lustig. Sie kocht gern, und sie lacht immer. Sie hat ein liebes Gesicht und eine große Brille. Ihr Hund heißt Otto. Er schläft auf ihrem Bett und isst Kuchen.'},
{task:{en:'Describe a photo: who is in it, and what are they doing?',hu:'Írj le egy fotót: kik vannak rajta, és mit csinálnak?'},words:['das Foto','der Geburtstag','der Vater','die Torte','schneiden','die Tante'],model:'Auf dem Foto sind fünf Personen. Meine Mutter hat Geburtstag. Mein Vater schneidet die Torte, und meine Tante trinkt Kaffee. Mein Bruder isst schon. Hinten steht der Hund, denn er hat auch Hunger. Ich bin nicht auf dem Foto. Ich mache es!'},
{task:{en:'Write a message to an aunt you haven’t seen for years.',hu:'Írj üzenetet egy nagynéninek, akit évek óta nem láttál!'},words:['telefonieren mit','anrufen','verheiratet sein mit','der Sohn','genug','lieb'],model:'Liebe Tante Rosi, wie geht es dir? Ich bin jetzt verheiratet mit Paul, und wir haben einen Sohn. Er heißt Ben. Er ist lieb, aber er schläft nicht genug. Mama telefoniert oft mit dir. Rufst du mich auch einmal an? Deine Eva'}
]
});
