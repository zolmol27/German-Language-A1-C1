/* ==========================================================================
   Chapter 1, level A1: Drei Wörter Deutsch (Three words of German)
   Grammar: sein and the pronouns; regular verbs; questions with wer, wie, wo,
   woher; du or Sie, and spelling your name. Verbs with extra words: kommen aus,
   wohnen in, sprechen mit, arbeiten als. Connectors: und, aber.
   Listening: a language course, a voicemail, a phone call with spelling, an
   announcement; dictation.
   Content only; the page is ch01.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch01',n:1,level:'A1',
title:'Drei Wörter Deutsch',
titles:{en:'Three words of German',hu:'Három szó németül'},
blurb:{en:'Lili arrives with a suitcase, a pot of basil and three German words. By evening the whole house calls her Mrs Thank-you.',hu:'Lili megérkezik egy bőrönddel, egy cserép bazsalikommal és három német szóval. Estére az egész ház Köszönöm asszonynak hívja.'},
names:['Lili','Varga','Brandt','Lauch','Emil','Jonas','Anna','Tom','Marco','Ben','Paul','Eva','Maria','Peter','Berlin','Wien','Ungarn','Deutsch'],

/* ---------- Story ---------- */
pages:
[
["Das ist Lili. Sie [kommt aus|comes from|… származik] Ungarn, und sie ist neu in Regenfurt. Sie ist jung, aber ihr Koffer ist sehr alt. [In der Hand|in her hand|a kezében] hat sie ein Basilikum. Und [im Kopf|in her head|a fejében] hat sie drei Wörter Deutsch: „hallo“, „danke“ und „Kartoffelsalat“.",
"Hier ist das Haus. Es ist groß und gelb. Eine kleine Frau mit roter Brille öffnet die Tür.",
"„Guten Tag! [Wer sind Sie?|Who are you? (polite)|Ki Ön?]“",
"„Hallo!“, sagt Lili.",
"„[Wie heißen Sie?|What’s your name? (polite)|Hogy hívják Önt?]“",
"Das versteht Lili. „Lili“, sagt sie.",
"„Und wie ist Ihr Nachname?“",
"Das versteht Lili nicht. Aber sie ist höflich. „Danke“, sagt sie.",
"„Frau Danke! Das ist ein schöner Name. Ich heiße Brandt, und das ist mein Haus. Woher kommen Sie, Frau Danke?“",
"„Kartoffelsalat“, sagt Lili.",
"Frau Brandt lacht. Dann schreibt sie groß auf den Briefkasten: LILI DANKE.",
"Auf der Treppe wartet ein Mann. Er ist alt, und sein Hut ist auch alt. „Guten Tag, Frau Danke!“, sagt er. „Ich heiße Lauch, und ich wohne im [ersten Stock|first floor|első emelet]. [Wie geht es Ihnen?|How are you? (polite)|Hogy van? (magázva)]“",
"„Danke!“, sagt Lili.",
"Im [zweiten Stock|second floor|második emelet] wohnt Familie Sonntag. Frau Sonntag arbeitet als Busfahrerin, und Herr Sonntag arbeitet als Koch. Ein Kind fragt sofort: „Hallo! Ich bin Emil. Ich bin fünf. Und wer bist du? Wo wohnst du?“",
"„Hallo!“, sagt Lili. „Danke!“",
"Ganz oben wohnt ein Student. „Hallo, ich bin Jonas“, sagt er. „[Wie geht’s?|How are you?|Hogy vagy?] Kommst du aus Italien?“",
"„Kartoffelsalat“, sagt Lili.",
"„Ja, der ist gut“, sagt Jonas.",
"Lili ist müde. Sie sagt „Tschüss!“ und schließt die Tür. Das Haus ist sehr freundlich, denkt sie. Und alle sagen immer danke!"],
["„Guten Morgen! Wie heißt du?“",
"Es ist sieben Uhr. Lili öffnet das Fenster. Wer spricht da? Sie sieht niemanden. Aber die Stimme ist schön, und sie spricht sehr langsam.",
"„Ich … heiße Lili“, sagt sie.",
"„Woher kommst du?“",
"„Ich … komme aus Ungarn!“",
"„Sehr gut!“, sagt die Stimme. „Wo wohnst du?“",
"„Ich wohne hier. Ich wohne in Regenfurt!“",
"„Sehr gut!“",
"Lili lernt den ganzen Morgen. Die Stimme fragt, und Lili antwortet. Dann geht sie die Treppe hinunter, zu Herrn Lauch.",
"„Guten Morgen“, sagt sie. „Wer spricht hier so gut Deutsch?“",
"„Ich“, sagt Herr Lauch. „Und der Papagei.“",
"Neben dem Fenster sitzt ein grüner Vogel. „Wie heißt du?“, fragt er. „Und wie ist dein Nachname?“",
"Nachname! Jetzt versteht Lili das Wort. „Varga!“, ruft sie. „Ich heiße Lili Varga!“",
"„Nicht Danke?“, fragt Herr Lauch. „Bitte buchstabieren Sie das!“",
"„V, A, R, G, A.“",
"„V wie Vogel“, sagt der Papagei. Er kennt jeden Buchstaben, und Lili spricht mit einem Vogel!",
"Zusammen gehen sie zu Frau Brandt. „Guten Tag“, sagt Lili. „Ich heiße nicht Danke. Ich heiße Varga. Ich komme aus Ungarn, und ich spreche Ungarisch, Englisch und [ein bisschen|a little|egy kicsit] Deutsch.“",
"Frau Brandt sagt lange nichts. „Und was ist mit Kartoffelsalat?“, fragt sie dann.",
"„Ja, bitte!“, sagt Lili.",
"Zehn Minuten später sitzen alle auf der Treppe und essen Kartoffelsalat.",
"„Kind“, sagt Frau Brandt, „ich bin alt, und du bist jung. Ich sage du. Aber du sagst Sie, bitte.“",
"„Danke, Frau Brandt.“",
"„Bitte, Lili.“",
"Am Abend zählt Lili ihre Wörter. Das sind nicht drei, das sind hundert! Auf dem Briefkasten ist jetzt ein neuer Name: LILI VARGA. Und unter dem Namen ist noch ein Wort. Frau Brandt findet es so schön. Da steht: DANKE.",
"„Gute Nacht, Lili!“, ruft der Papagei. „Wie heißt du?“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"Ungarn":["Hungary","Magyarország"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"Koffer":["suitcase","bőrönd"],"Basilikum":["basil","bazsalikom"],"Deutsch":["German","német, németül"],"hallo":["hello","szia, helló"],"Kartoffelsalat":["potato salad","krumplisaláta"],"gelb":["yellow","sárga"],"Brille":["glasses","szemüveg"],
"öffnet":["opens","kinyitja"],"Nachname":["surname","vezetéknév"],"höflich":["polite","udvarias"],"heiße":["am called","(engem) … hívnak"],"Brandt":["Brandt (surname)","Brandt (vezetéknév)"],"kommen":["come","jön"],"lacht":["laughs","nevet"],"Briefkasten":["letterbox","postaláda"],"LILI":["LILI","LILI"],"Treppe":["stairs","lépcső"],
"wartet":["waits","vár"],"Hut":["hat","kalap"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"wohne":["live","lakom"],"wohnt":["lives","lakik"],"Familie":["family","család"],"Sonntag":["Sonntag (surname; also: Sunday)","Sonntag (vezetéknév; vasárnap)"],"Busfahrerin":["bus driver (woman)","buszvezető (nő)"],"Koch":["cook","szakács"],"Emil":["Emil","Emil"],
"wohnst":["live","laksz"],"Student":["student","egyetemista"],"Jonas":["Jonas","Jonas"],"kommst":["come","jössz"],"Italien":["Italy","Olaszország"],"müde":["tired","fáradt"],"tschüss":["bye","szia (búcsúzáskor)"],"schließt":["closes","becsukja"],"freundlich":["friendly","barátságos"],"komme":["come","jövök"],
"lernt":["learns","tanul"],"antwortet":["answers","válaszol"],"hinunter":["down","le"],"Papagei":["parrot","papagáj"],"grüner":["green","zöld"],"Vogel":["bird","madár"],"Varga":["Varga (surname)","Varga (vezetéknév)"],"ruft":["calls, shouts","kiált, hív"],"buchstabieren":["spell","betűzni"],"V":["V","V"],
"A":["A","A"],"R":["R","R"],"G":["G","G"],"Buchstaben":["letter (of the alphabet)","betűt"],"spreche":["speak","beszélek"],"Ungarisch":["Hungarian","magyar, magyarul"],"Englisch":["English","angol, angolul"],"später":["later","később"],"essen":["eat","esznek, enni"],"sagst":["say","mondod"],
"zählt":["counts","számol"],"VARGA":["VARGA","VARGA"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Hello and goodbye',hu:'Szia és viszlát'},words:[
{de:'hallo',en:'hello',hu:'szia'},
{de:'danke',en:'thank you',hu:'köszönöm'},
{de:'bitte',en:'please; you’re welcome',hu:'kérem; szívesen'},
{de:'guten Tag',en:'good day, hello (polite)',hu:'jó napot'},
{de:'guten Morgen',en:'good morning',hu:'jó reggelt'},
{de:'gute Nacht',en:'good night',hu:'jó éjszakát'},
{de:'tschüss',en:'bye',hu:'viszlát, szia (búcsúzáskor)',ok:['auf Wiedersehen']},
{de:'wie geht’s',en:'how are you',hu:'hogy vagy',ok:['wie geht es dir']}]},
{name:{en:'People',hu:'Emberek'},words:[
{de:'der Name',en:'the name',hu:'név',forms:['Namen']},
{de:'der Nachname',en:'the surname',hu:'vezetéknév'},
{de:'die Frau',en:'the woman',hu:'nő, asszony'},
{de:'der Mann',en:'the man',hu:'férfi'},
{de:'das Kind',en:'the child',hu:'gyerek'},
{de:'die Familie',en:'the family',hu:'család'},
{de:'der Student',en:'the student',hu:'egyetemista'},
{de:'der Papagei',en:'the parrot',hu:'papagáj'}]},
{name:{en:'In the house',hu:'A házban'},words:[
{de:'das Haus',en:'the house',hu:'ház'},
{de:'die Tür',en:'the door',hu:'ajtó'},
{de:'das Fenster',en:'the window',hu:'ablak'},
{de:'die Treppe',en:'the stairs',hu:'lépcső'},
{de:'der Koffer',en:'the suitcase',hu:'bőrönd'},
{de:'der Briefkasten',en:'the letterbox',hu:'postaláda'},
{de:'das Wort',en:'the word',hu:'szó',forms:['Wörter']},
{de:'der Buchstabe',en:'the letter (a, b, c)',hu:'betű',forms:['Buchstaben']}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'kommen aus',en:'to come from',hu:'származni valahonnan',c:'Dat',forms:['kommt','kommst','komme']},
{de:'wohnen in',en:'to live in',hu:'lakni valahol',c:'Dat',forms:['wohnt','wohnst','wohne']},
{de:'sprechen mit',en:'to speak with',hu:'beszélni valakivel',c:'Dat',forms:['spricht']},
{de:'arbeiten als',en:'to work as',hu:'dolgozni valamiként',forms:['arbeitet']},
{de:'heißen',en:'to be called',hu:'hívni valahogy',forms:['heiße','heißt']},
{de:'sein',en:'to be',hu:'lenni',forms:['bin','bist','ist','sind']},
{de:'verstehen',en:'to understand',hu:'érteni',forms:['versteht']},
{de:'buchstabieren',en:'to spell',hu:'betűzni'}]},
{name:{en:'Big, small and questions',hu:'Nagy, kicsi és kérdések'},words:[
{de:'neu',en:'new',hu:'új'},
{de:'jung',en:'young',hu:'fiatal'},
{de:'alt',en:'old',hu:'öreg, régi'},
{de:'groß',en:'big, tall',hu:'nagy, magas'},
{de:'wer',en:'who',hu:'ki'},
{de:'wie',en:'how',hu:'hogyan'},
{de:'wo',en:'where',hu:'hol'},
{de:'woher',en:'where from',hu:'honnan'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'sein: ich bin, du bist',hu:'sein: ich bin, du bist'},
targets:['Ich bin Emil','Und wer bist du','Er ist alt','Sie ist jung','Wer sind Sie'],
text:{en:'sein means “to be”. It is irregular, so learn it as a little song: ich bin, du bist, er ist. German always needs the small word in front: ich, du, er. “It is” is es ist. The polite Sie always takes sind.',hu:'A sein azt jelenti: lenni. Rendhagyó, ezért tanuld meg úgy, mint egy kis dalt: ich bin, du bist, er ist. A németben mindig ki kell mondani a személyt is: ich, du, er. A magázó Sie mellett mindig sind áll. A magyarban sokszor nincs ige (Lili fáradt), a németben mindig van: Lili ist müde.'},
table:[['one','many'],['ich *bin*','wir *sind*'],['du *bist*','ihr *seid*'],['er, sie, es *ist*','sie *sind*'],['polite: Sie *sind*','polite: Sie *sind*']],
examples:[{de:'Ich bin müde.',en:'I’m tired.',hu:'Fáradt vagyok.'},{de:'Bist du Jonas?',en:'Are you Jonas?',hu:'Te vagy Jonas?'},{de:'Wir sind neu hier.',en:'We’re new here.',hu:'Újak vagyunk itt.'}],
drill:[{en:'I’m new in Berlin.',hu:'Új vagyok Berlinben.',de:'Ich ___ neu in Berlin.',a:'bin'},
{en:'You’re very young.',hu:'Nagyon fiatal vagy.',de:'Du ___ sehr jung.',a:'bist'},
{en:'That’s my house.',hu:'Ez az én házam.',de:'Das ___ mein Haus.',a:'ist'},
{en:'We’re from Hungary.',hu:'Magyarországról jöttünk.',de:'Wir ___ aus Ungarn.',a:'sind',ok:['kommen']},
{en:'Are you Mrs Brandt? (polite)',hu:'Ön Brandt asszony?',de:'___ Sie Frau Brandt?',a:'Sind'}]},
{title:{en:'Verbs: ich wohne, du wohnst, er wohnt',hu:'Igék: ich wohne, du wohnst, er wohnt'},
targets:['Ich heiße Lauch','Ich wohne hier','Wo wohnst du','Im zweiten Stock wohnt Familie Sonntag','Frau Sonntag arbeitet als Busfahrerin','Ich komme aus Ungarn','Und alle sagen immer danke'],
text:{en:'Take away the -en and add an ending: ich -e, du -st, er or sie -t. The polite Sie and wir keep -en, exactly like the dictionary form. If the stem ends in -t, an extra e makes it easier to say: er arbeitet. And heißen only adds -t: du heißt.',hu:'Vedd le az -en végződést, és tedd hozzá az újat: ich -e, du -st, er vagy sie -t. A magázó Sie és a wir megtartja az -en végződést, pont olyan, mint a szótári alak. Ha a tő -t-re végződik, kell egy kis e, hogy könnyebb legyen kimondani: er arbeitet. A heißen csak -t-t kap: du heißt.'},
table:[['','wohnen','kommen','arbeiten'],['ich','wohn*e*','komm*e*','arbeit*e*'],['du','wohn*st*','komm*st*','arbeit*est*'],['er, sie','wohn*t*','komm*t*','arbeit*et*'],['wir, Sie','wohn*en*','komm*en*','arbeit*en*']],
examples:[{de:'Ich wohne in Wien.',en:'I live in Vienna.',hu:'Bécsben lakom.'},{de:'Du kommst aus Berlin.',en:'You come from Berlin.',hu:'Berlinből jöttél.'},{de:'Er arbeitet als Koch.',en:'He works as a cook.',hu:'Szakácsként dolgozik. (férfi)'}],
drill:[{en:'I come from Italy.',hu:'Olaszországból jövök.',de:'Ich ___ (kommen) aus Italien.',a:'komme'},
{en:'Where do you work?',hu:'Hol dolgozol?',de:'Wo ___ (arbeiten) du?',a:'arbeitest'},
{en:'Anna lives in Berlin.',hu:'Anna Berlinben lakik.',de:'Anna ___ (wohnen) in Berlin.',a:'wohnt'},
{en:'What’s your parrot called?',hu:'Hogy hívják a papagájodat?',de:'Wie ___ (heißen) dein Papagei?',a:'heißt'},
{en:'We don’t understand a word.',hu:'Egy szót sem értünk.',de:'Wir ___ (verstehen) kein Wort.',a:'verstehen'}]},
{title:{en:'Questions: wer, wie, wo, woher',hu:'Kérdések: wer, wie, wo, woher'},
targets:['Wie heißt du','Wo wohnst du','Woher kommst du','Kommst du aus Italien','Wer spricht hier so gut Deutsch'],
text:{en:'With a question word, the verb comes right after it: Wo wohnst du? Without a question word, the verb goes first: Wohnst du hier? German has no “do” in questions. Careful: wer is “who”, and wo is “where”.',hu:'Kérdőszó után rögtön az ige jön: Wo wohnst du? Ha nincs kérdőszó, az ige áll legelöl: Wohnst du hier? Vigyázz: a wer azt jelenti, ki, a wo pedig azt, hol. A woher a honnan.'},
table:[['question word','verb','who'],['*Wie*','heißt','du?'],['*Wo*','wohnt','er?'],['*Woher*','kommen','Sie?'],['–','*Kommst*','du aus Wien?']],
examples:[{de:'Wer ist das?',en:'Who’s that?',hu:'Ki az?'},{de:'Wohnst du in Wien?',en:'Do you live in Vienna?',hu:'Bécsben laksz?'},{de:'Wie geht es dir?',en:'How are you?',hu:'Hogy vagy?'}],
drill:[{en:'Who are you? – I’m Tom.',hu:'Ki vagy te? – Tom vagyok.',de:'___ bist du? – Ich bin Tom.',a:'Wer'},
{en:'Where does Maria live? – In Berlin.',hu:'Hol lakik Maria? – Berlinben.',de:'___ wohnt Maria? – In Berlin.',a:'Wo'},
{en:'Where does Marco come from? – From Italy.',hu:'Honnan jött Marco? – Olaszországból.',de:'___ kommt Marco? – Aus Italien.',a:'Woher'},
{en:'What’s the child called? – Emil.',hu:'Hogy hívják a gyereket? – Emilnek.',de:'___ heißt das Kind? – Emil.',a:'Wie'},
{en:'Do you speak English? – Yes. (polite)',hu:'Beszél Ön angolul? – Igen.',de:'___ (sprechen) Sie Englisch? – Ja.',a:'Sprechen'}]},
{title:{en:'du or Sie, and spelling your name',hu:'du vagy Sie, és a neved betűzése'},
targets:['Woher kommen Sie, Frau Danke','Ich sage du','du sagst Sie','Bitte buchstabieren Sie das','V wie Vogel'],
text:{en:'Say du to friends, family, children and other students. Say Sie to adults you don’t know, at work and in shops. This Sie has a capital S, and its verb ends in -en: Kommen Sie? On the phone Germans spell with example words: V wie Vogel. The letter V sounds like “fow”, and W like “vay”.',hu:'Tegezz (du) barátot, családtagot, gyereket, diáktársat. Magázz (Sie) minden ismeretlen felnőttet, munkahelyen és boltban is. Ez a Sie nagy S-sel kezdődik, és az igéje -en végű: Kommen Sie? Telefonban a németek példaszavakkal betűznek: V wie Vogel. A V betű neve „fau”, a W-é „vé”.'},
table:[['','du','Sie'],['name','Wie heißt *du*?','Wie heißen *Sie*?'],['from','Woher kommst *du*?','Woher kommen *Sie*?'],['home','Wo wohnst *du*?','Wo wohnen *Sie*?'],['your','*dein* Name','*Ihr* Name']],
examples:[{de:'Wie ist Ihr Name, bitte?',en:'What’s your name, please? (polite)',hu:'Hogy hívják, kérem? (magázva)'},{de:'Wie ist dein Nachname?',en:'What’s your surname?',hu:'Mi a vezetékneved?'},{de:'K wie Koffer, O, C, H.',en:'K as in Koffer, O, C, H.',hu:'K mint Koffer, O, C, H.'}],
drill:[{en:'Hello, Emil! Where do you live?',hu:'Szia, Emil! Hol laksz?',de:'Hallo, Emil! Wo wohnst ___?',a:'du'},
{en:'Good day, Mr Lauch! How are you? (polite)',hu:'Jó napot, Lauch úr! Hogy van? (magázva)',de:'Guten Tag, Herr Lauch! Wie geht es ___?',a:'Ihnen'},
{en:'Mrs Brandt, do you come from Berlin? (polite)',hu:'Brandt asszony, Ön Berlinből jött?',de:'Frau Brandt, ___ (kommen) Sie aus Berlin?',a:'kommen'},
{en:'Jonas, do you understand that?',hu:'Jonas, érted ezt?',de:'Jonas, ___ (verstehen) du das?',a:'verstehst'},
{en:'Please spell that! (polite)',hu:'Kérem, betűzze ezt!',de:'Bitte ___ (buchstabieren) Sie das!',a:'buchstabieren'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The new neighbour',hu:'Az új szomszéd'},lines:[
{who:'Eva',de:'Hallo! Wer bist du?',en:'Hello! Who are you?',hu:'Szia! Ki vagy te?'},
{who:'Marco',de:'Hallo, ich bin Marco. Ich bin neu hier.',en:'Hello, I’m Marco. I’m new here.',hu:'Szia, Marco vagyok. Új vagyok itt.'},
{who:'Eva',de:'Woher kommst du, Marco?',en:'Where do you come from, Marco?',hu:'Honnan jöttél, Marco?'},
{who:'Marco',de:'Ich komme aus Italien. Und du?',en:'I come from Italy. And you?',hu:'Olaszországból. És te?'},
{who:'Eva',de:'Ich komme aus Berlin, aber ich wohne schon lange hier.',en:'I come from Berlin, but I’ve lived here for a long time.',hu:'Berlinből, de már régóta itt lakom.'},
{who:'Marco',de:'Und wer ist das? Ist das dein Kind?',en:'And who’s that? Is that your child?',hu:'És ez ki? Ez a gyereked?'},
{who:'Eva',de:'Nein! Das ist mein Papagei.',en:'No! That’s my parrot.',hu:'Nem! Ez a papagájom.'}]},
{title:{en:'On the phone',hu:'Telefonon'},lines:[
{who:'Herr Koch',de:'Guten Tag! Wie ist Ihr Name, bitte?',en:'Good day! What’s your name, please? (polite)',hu:'Jó napot! Hogy hívják, kérem? (magázva)'},
{who:'Frau Groß',de:'Ich heiße Groß.',en:'My name is Groß.',hu:'Groß a nevem.'},
{who:'Herr Koch',de:'Bitte buchstabieren Sie das!',en:'Please spell that! (polite)',hu:'Kérem, betűzze!'},
{who:'Frau Groß',de:'G, R, O, und dann ein ß.',en:'G, R, O, and then an ß.',hu:'G, R, O, és aztán egy ß.'},
{who:'Herr Koch',de:'Ein S?',en:'An S?',hu:'Egy S?'},
{who:'Frau Groß',de:'Nein. Ein ß. Es ist groß und heißt „scharfes S“.',en:'No. An ß. It’s big, and it’s called “sharp S”.',hu:'Nem. Egy ß. Nagy, és „éles S” a neve.'},
{who:'Herr Koch',de:'Danke, Frau Klein.',en:'Thank you, Mrs Small.',hu:'Köszönöm, Kis asszony.'}]}
],
sort:[
{title:{en:'du or Sie?',hu:'du vagy Sie?'},buckets:['du','Sie'],items:[['Emil, fünf Jahre alt',0],['Frau Brandt',1],['mein Bruder',0],['der Mann auf der Straße',1],['meine Mutter',0],['Herr Lauch',1],['meine Freundin Anna',0],['die Chefin',1],['der Papagei',0],['Doktor Kern',1]]},
{title:{en:'Does it need a question word?',hu:'Kell bele kérdőszó?'},buckets:[{en:'… heißt du?',hu:'… heißt du?'},{en:'no question word',hu:'nincs kérdőszó'}],items:[['___ wohnst du?',0],['Kommst du aus Wien?',1],['___ kommt Marco?',0],['Ist das dein Haus?',1],['___ ist der Mann da?',0],['Bist du müde?',1],['___ geht es Ihnen?',0],['Sprechen Sie Deutsch?',1]]}
],
spot:[
{de:'Ich bist neu hier.',bad:'bist',fix:'Ich bin neu hier.',en:'I’m new here.',hu:'Új vagyok itt.',why:{en:'ich needs bin',hu:'az ich mellé bin kell'}},
{de:'Du wohnen in Berlin.',bad:'wohnen',fix:'Du wohnst in Berlin.',en:'You live in Berlin.',hu:'Berlinben laksz.',why:{en:'du needs -st',hu:'a du mellé -st végződés kell'}},
{de:'Wo heißt du?',bad:'Wo',fix:'Wie heißt du?',en:'What’s your name?',hu:'Hogy hívnak?',why:{en:'the name question starts with wie',hu:'a név kérdése: wie'}},
{de:'Woher wohnt Maria?',bad:'Woher',fix:'Wo wohnt Maria?',en:'Where does Maria live?',hu:'Hol lakik Maria?',why:{en:'woher is “where from”',hu:'a woher azt jelenti: honnan'}},
{de:'Er kommt in Italien.',bad:'in',fix:'Er kommt aus Italien.',en:'He comes from Italy.',hu:'Olaszországból jött. (férfi)',why:{en:'from a country: aus',hu:'egy országból: aus'}},
{de:'Frau Brandt, wie heißt Sie?',bad:'heißt',fix:'Frau Brandt, wie heißen Sie?',en:'Mrs Brandt, what’s your name? (polite)',hu:'Brandt asszony, hogy hívják Önt?',why:{en:'the polite Sie needs -en',hu:'a magázó Sie mellé -en kell'}},
{de:'Anna arbeitest als Koch.',bad:'arbeitest',fix:'Anna arbeitet als Koch.',en:'Anna works as a cook.',hu:'Anna szakácsként dolgozik.',why:{en:'Anna is “she”: -et',hu:'Anna harmadik személy: -et'}},
{de:'Wo ist das? – Das ist mein Mann.',bad:'Wo',fix:'Wer ist das? – Das ist mein Mann.',en:'Who’s that? – That’s my husband.',hu:'Ki az? – Az a férjem.',why:{en:'a person: wer',hu:'személy: wer'}}
],
truefalse:[
{de:'Lili kommt aus Ungarn.',ok:true,en:'Lili comes from Hungary.',hu:'Lili Magyarországról jött.'},
{de:'Lili hat drei Koffer.',ok:false,en:'Lili has three suitcases.',hu:'Lilinek három bőröndje van.',why:{en:'She has one suitcase and three German words.',hu:'Egy bőröndje van, és három német szava.'}},
{de:'Frau Brandt heißt Frau Danke.',ok:false,en:'Frau Brandt’s name is Mrs Thank-you.',hu:'Brandt asszonyt Köszönöm asszonynak hívják.',why:{en:'She thinks that is Lili’s name.',hu:'Ő azt hiszi, Lilit hívják így.'}},
{de:'Herr Lauch wohnt im ersten Stock.',ok:true,en:'Mr Lauch lives on the first floor.',hu:'Lauch úr az első emeleten lakik.'},
{de:'Frau Sonntag arbeitet als Koch.',ok:false,en:'Mrs Sonntag works as a cook.',hu:'Sonntag asszony szakácsként dolgozik.',why:{en:'She is a bus driver; her husband is the cook.',hu:'Ő buszvezető, a férje a szakács.'}},
{de:'Emil ist fünf.',ok:true,en:'Emil is five.',hu:'Emil ötéves.'},
{de:'Der Papagei spricht sehr gut Deutsch.',ok:true,en:'The parrot speaks very good German.',hu:'A papagáj nagyon jól beszél németül.'},
{de:'Lili heißt Lili Vogel.',ok:false,en:'Lili’s name is Lili Vogel.',hu:'Lilit Lili Vogelnek hívják.',why:{en:'Her name is Varga, with V as in Vogel.',hu:'Varga a neve, V mint Vogel.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to come from Italy',hu:'Olaszországból származni',de:'aus Italien ___',a:'kommen',ok:['sein']},
{en:'to live in Berlin',hu:'Berlinben lakni',de:'in Berlin ___',a:'wohnen',ok:['arbeiten','sein']},
{en:'to speak with Mrs Brandt',hu:'Brandt asszonnyal beszélni',de:'mit Frau Brandt ___',a:'sprechen',ok:['arbeiten','wohnen']},
{en:'to work as a cook',hu:'szakácsként dolgozni',de:'als Koch ___',a:'arbeiten'},
{en:'to be called Lili Varga',hu:'Lili Vargának hívni valakit',de:'Lili Varga ___',a:'heißen'},
{en:'to understand every word',hu:'minden szót érteni',de:'jedes Wort ___',a:'verstehen',ok:['buchstabieren']},
{en:'to spell the name',hu:'lebetűzni a nevet',de:'den Namen ___',a:'buchstabieren',ok:['verstehen']},
{en:'to be very tired',hu:'nagyon fáradtnak lenni',de:'sehr müde ___',a:'sein'},
{en:'to say good day',hu:'jó napot kívánni',de:'Guten Tag ___',a:'sagen'},
{en:'to open the door',hu:'kinyitni az ajtót',de:'die Tür ___',a:'öffnen'}
],
gaps:[
{en:'Hello! My name is Tom.',hu:'Szia! A nevem Tom.',de:'Hallo! Mein ___ ist Tom.',a:'Name'},
{en:'Tom is my first name, and Klein is my surname.',hu:'Tom a keresztnevem, Klein a vezetéknevem.',de:'Tom ist mein Vorname, und Klein ist mein ___.',a:'Nachname'},
{en:'That’s my suitcase. It’s big and very old.',hu:'Ez a bőröndöm. Nagy és nagyon régi.',de:'Das ist mein ___. Er ist groß und sehr alt.',a:'Koffer'},
{en:'The parrot speaks German, and it’s green.',hu:'A papagáj németül beszél, és zöld.',de:'Der ___ spricht Deutsch, und er ist grün.',a:'Papagei'},
{en:'A is the first letter, and Z is the last.',hu:'Az A az első betű, a Z az utolsó.',de:'A ist der erste ___, und Z ist der letzte.',a:'Buchstabe'},
{en:'It’s seven o’clock. Good morning!',hu:'Hét óra van. Jó reggelt!',de:'Es ist sieben Uhr. Guten ___!',a:'Morgen'},
{en:'I’m tired. Good night!',hu:'Fáradt vagyok. Jó éjszakát!',de:'Ich bin müde. Gute ___!',a:'Nacht'},
{en:'Many thanks! – You’re welcome.',hu:'Nagyon köszönöm! – Szívesen.',de:'Vielen ___! – Bitte.',a:'Dank'},
{en:'Emil is five. He’s still very young.',hu:'Emil ötéves. Még nagyon fiatal.',de:'Emil ist fünf. Er ist noch sehr ___.',a:'jung',ok:['klein']},
{en:'“Danke” is a lovely word.',hu:'A „danke” szép szó.',de:'„Danke“ ist ein schönes ___.',a:'Wort'},
{en:'Our house has ten windows.',hu:'A házunknak tíz ablaka van.',de:'Unser ___ hat zehn Fenster.',a:'Haus'},
{en:'My brother is a student. He studies in Berlin.',hu:'A bátyám egyetemista. Berlinben tanul.',de:'Mein Bruder ist ___. Er lernt in Berlin.',a:'Student'}
],

/* ---------- Build ---------- */
build:[
{en:'I come from Vienna and live in Berlin.',hu:'Bécsből jöttem, és Berlinben lakom.',de:'Ich komme aus Wien und wohne in Berlin.'},
{en:'My name is Anna, and I’m new.',hu:'Anna a nevem, és új vagyok.',de:'Mein Name ist Anna, und ich bin neu.',ok:['Ich bin neu, und mein Name ist Anna.']},
{en:'What’s the man with the suitcase called?',hu:'Hogy hívják a férfit a bőrönddel?',de:'Wie heißt der Mann mit dem Koffer?'},
{en:'Where does the word “Kartoffel” come from?',hu:'Honnan jön a „Kartoffel” szó?',de:'Woher kommt das Wort „Kartoffel“?'},
{en:'The woman is speaking with a parrot.',hu:'A nő egy papagájjal beszél.',de:'Die Frau spricht mit einem Papagei.'},
{en:'Paul works as a cook in Vienna.',hu:'Paul szakácsként dolgozik Bécsben.',de:'Paul arbeitet als Koch in Wien.',ok:['Paul arbeitet in Wien als Koch.','In Wien arbeitet Paul als Koch.']},
{en:'The house is old but very beautiful.',hu:'A ház régi, de nagyon szép.',de:'Das Haus ist alt, aber sehr schön.'},
{en:'Do you speak German or English? (polite)',hu:'Németül vagy angolul beszél? (magázva)',de:'Sprechen Sie Deutsch oder Englisch?',ok:['Sprechen Sie Englisch oder Deutsch?']},
{en:'I understand a little German.',hu:'Értek egy kicsit németül.',de:'Ich verstehe ein bisschen Deutsch.'},
{en:'We’re new in town.',hu:'Újak vagyunk a városban.',de:'Wir sind neu in der Stadt.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ heißt du? – Ich heiße Ben.',options:['Wo','Wie','Wer','Woher'],a:1,en:'What’s your name? – My name’s Ben.',hu:'Hogy hívnak? – Bennek.',why:{en:'the name: wie',hu:'a név: wie'}},
{de:'___ kommst du? – Aus Ungarn.',options:['Woher','Wo','Wie','Wer'],a:0,en:'Where do you come from? – From Hungary.',hu:'Honnan jöttél? – Magyarországról.',why:{en:'the answer has aus: woher',hu:'a válaszban aus van: woher'}},
{de:'___ wohnst du? – In Wien.',options:['Wer','Woher','Wo','Wie'],a:2,en:'Where do you live? – In Vienna.',hu:'Hol laksz? – Bécsben.',why:{en:'the answer has in: wo',hu:'a válaszban in van: wo'}},
{de:'___ ist das? – Das ist Frau Brandt.',options:['Wie','Wo','Woher','Wer'],a:3,en:'Who’s that? – That’s Mrs Brandt.',hu:'Ki az? – Az Brandt asszony.',why:{en:'a person: wer',hu:'személy: wer'}},
{de:'Das Haus ist alt, ___ es ist schön.',options:['aber','wer','oder','wo'],a:0,en:'The house is old, but it’s beautiful.',hu:'A ház régi, de szép.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Ich heiße Eva, ___ ich komme aus Berlin.',options:['oder','und','wie','woher'],a:1,en:'My name’s Eva, and I come from Berlin.',hu:'Eva a nevem, és Berlinből jöttem.',why:{en:'one more fact: und',hu:'még egy adat: und'}},
{de:'Bist du Tom ___ bist du Ben?',options:['aber','und','oder','wo'],a:2,en:'Are you Tom, or are you Ben?',hu:'Te vagy Tom, vagy te vagy Ben?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Ich spreche Englisch, ___ ich spreche kein Deutsch.',options:['wie','aber','wer','oder'],a:1,en:'I speak English, but I don’t speak German.',hu:'Beszélek angolul, de nem beszélek németül.',why:{en:'yes here, no there: aber',hu:'itt igen, ott nem: aber'}}
],
connect:[
{x:'Ich heiße Paul.',y:'Ich komme aus Wien.',use:'und',de:'Ich heiße Paul, und ich komme aus Wien.',ok:['Ich heiße Paul und komme aus Wien.','Ich komme aus Wien, und ich heiße Paul.','Ich komme aus Wien und heiße Paul.'],en:'My name’s Paul, and I come from Vienna.',hu:'Paul a nevem, és Bécsből jöttem.'},
{x:'Der Koffer ist alt.',y:'Der Koffer ist schön.',use:'aber',de:'Der Koffer ist alt, aber schön.',ok:['Der Koffer ist alt, aber er ist schön.','Der Koffer ist alt, aber der Koffer ist schön.'],en:'The suitcase is old but beautiful.',hu:'A bőrönd régi, de szép.'},
{x:'Emil ist klein.',y:'Emil spricht viel.',use:'aber',de:'Emil ist klein, aber er spricht viel.',ok:['Emil ist klein, aber Emil spricht viel.','Emil ist klein, aber spricht viel.'],en:'Emil is little, but he talks a lot.',hu:'Emil kicsi, de sokat beszél.'},
{x:'Eva ist jung.',y:'Eva ist müde.',use:'und',de:'Eva ist jung und müde.',ok:['Eva ist müde und jung.','Eva ist jung, und sie ist müde.','Eva ist jung und sie ist müde.'],en:'Eva is young and tired.',hu:'Eva fiatal és fáradt.'},
{x:'Ich verstehe das Wort.',y:'Ich verstehe den Satz nicht.',use:'aber',de:'Ich verstehe das Wort, aber ich verstehe den Satz nicht.',ok:['Ich verstehe das Wort, aber den Satz verstehe ich nicht.','Ich verstehe das Wort, aber den Satz nicht.','Ich verstehe das Wort, aber nicht den Satz.'],en:'I understand the word, but I don’t understand the sentence.',hu:'Értem a szót, de nem értem a mondatot.'},
{x:'Wir wohnen in Berlin.',y:'Wir arbeiten in Berlin.',use:'und',de:'Wir wohnen und arbeiten in Berlin.',ok:['Wir wohnen in Berlin, und wir arbeiten in Berlin.','Wir wohnen in Berlin und arbeiten in Berlin.','Wir arbeiten und wohnen in Berlin.'],en:'We live and work in Berlin.',hu:'Berlinben lakunk és dolgozunk.'},
{x:'Maria kommt aus Italien.',y:'Maria wohnt in Wien.',use:'aber',de:'Maria kommt aus Italien, aber sie wohnt in Wien.',ok:['Maria wohnt in Wien, aber sie kommt aus Italien.','Maria kommt aus Italien, aber wohnt in Wien.','Maria wohnt in Wien, aber kommt aus Italien.'],en:'Maria comes from Italy, but she lives in Vienna.',hu:'Maria Olaszországból jött, de Bécsben lakik.'},
{x:'Das ist Lili.',y:'Das ist ihr Basilikum.',use:'und',de:'Das ist Lili, und das ist ihr Basilikum.',ok:['Das ist Lili und das ist ihr Basilikum.','Das sind Lili und ihr Basilikum.'],en:'That’s Lili, and that’s her basil.',hu:'Ez Lili, és ez a bazsalikoma.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'What’s your name?',hu:'Hogy hívnak?',de:'Wie heißt du?',ok:['Wie ist dein Name?','Wie heißen Sie?','Wie ist Ihr Name?']},
{en:'I come from England.',hu:'Angliából jöttem.',de:'Ich komme aus England.',ok:['Ich bin aus England.']},
{en:'Where do you live?',hu:'Hol laksz?',de:'Wo wohnst du?',ok:['Wo wohnen Sie?']},
{en:'I live in Berlin.',hu:'Berlinben lakom.',de:'Ich wohne in Berlin.'},
{en:'Who is the woman?',hu:'Ki az a nő?',de:'Wer ist die Frau?',ok:['Wer ist [diese/die] Frau [da/]?']},
{en:'He’s my brother.',hu:'Ő a bátyám. (férfi)',de:'Er ist mein Bruder.',ok:['Das ist mein Bruder.']},
{en:'I work as a cook.',hu:'Szakácsként dolgozom.',de:'Ich arbeite als Koch.',ok:['Ich bin Koch.','Ich arbeite als Köchin.','Ich bin Köchin.']},
{en:'I don’t understand that.',hu:'Ezt nem értem.',de:'Ich verstehe das nicht.',ok:['Das verstehe ich nicht.']},
{en:'Please speak slowly! (polite)',hu:'Kérem, beszéljen lassan!',de:'Bitte sprechen Sie langsam!',ok:['Sprechen Sie bitte langsam!']},
{en:'How are you? (polite)',hu:'Hogy van? (magázva)',de:'Wie geht es Ihnen?',ok:['Wie geht’s Ihnen?']},
{en:'Fine, thanks. And you?',hu:'Köszönöm, jól. És te?',de:'Danke, gut. Und dir?',ok:['Gut, danke. Und dir?','[Danke, gut/Gut, danke]. Und [Ihnen/du]?']},
{en:'Are you a student?',hu:'Egyetemista vagy?',de:'Bist du Student?',ok:['Bist du Studentin?','[Sind Sie] [Student/Studentin]?']}
],
fromStory:[
{en:'And who are you?',hu:'És te ki vagy?',de:'Und wer bist du?'},
{en:'Do you come from Italy?',hu:'Olaszországból jöttél?',de:'Kommst du aus Italien?'},
{en:'A man is waiting on the stairs.',hu:'A lépcsőn egy férfi vár.',de:'Auf der Treppe wartet ein Mann.'},
{en:'Who speaks such good German here?',hu:'Ki beszél itt ilyen jól németül?',de:'Wer spricht hier so gut Deutsch?'},
{en:'And what’s your surname?',hu:'És mi a vezetékneved?',de:'Und wie ist dein Nachname?'},
{en:'My name isn’t Thank-you.',hu:'Nem Köszönömnek hívnak.',de:'Ich heiße nicht Danke.'}
],

/* ---------- Talk ---------- */
talk:{de:'Wer bist du? Stell dich vor!',en:'Who are you? Introduce yourself!',hu:'Ki vagy? Mutatkozz be!',
steps:[
{name:{en:'Your name',hu:'A neved'},say:['Hallo! Ich heiße …','Mein Nachname ist …','… wie …']},
{name:{en:'Where from, and where now',hu:'Honnan, és most hol'},say:['Ich komme aus …','Ich wohne jetzt in …']},
{name:{en:'Your job and your languages',hu:'A munkád és a nyelveid'},say:['Ich arbeite als …','Ich spreche … und ein bisschen …']},
{name:{en:'Your family or friends',hu:'A családod vagy a barátaid'},say:['Das ist …','Er / Sie ist …']}],
words:['heißen','kommen aus','wohnen in','arbeiten als','sprechen mit','und','aber','neu','jung','alt'],
model:'Guten Tag! Ich heiße Paul Kiss: K, I, S, S. Ich komme aus Ungarn, aber ich wohne jetzt in Wien. Ich bin dreißig, und ich arbeite als Busfahrer. Ich spreche Ungarisch, Englisch und ein bisschen Deutsch. Mein Bruder wohnt auch hier. Er heißt Marco, und er ist Student. Wir wohnen zusammen. Das Haus ist alt, aber sehr schön. Und wer bist du?'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Language course',hu:'Nyelvtanfolyam'},setting:{en:'The first evening of a German course.',hu:'Egy németkurzus első estéje.'},lines:[
{who:'Lehrer',de:'Guten Abend! Ich heiße Peter Braun. Und wer sind Sie?',en:'Good evening! My name is Peter Braun. And who are you? (polite)',hu:'Jó estét! Peter Braun vagyok. És Ön kicsoda?'},
{who:'Ana',de:'Ich bin Ana. Ich komme aus Spanien, und ich arbeite als Köchin.',en:'I’m Ana. I come from Spain, and I work as a cook.',hu:'Ana vagyok. Spanyolországból jöttem, és szakácsnőként dolgozom.'},
{who:'Lehrer',de:'Sehr gut! Wo wohnen Sie, Ana?',en:'Very good! Where do you live, Ana? (polite)',hu:'Nagyon jó! Hol lakik, Ana? (magázva)'},
{who:'Ana',de:'Ich wohne hier. Im ersten Stock!',en:'I live here. On the first floor!',hu:'Itt lakom. Az első emeleten!'},
{who:'Lehrer',de:'Hier im Haus? Das ist gut. Dann kommen Sie nie zu spät!',en:'Here in this house? That’s good. Then you’ll never be late! (polite)',hu:'Itt a házban? Ez jó. Akkor sosem késik el! (magázva)'}],
questions:[
{q:'Woher kommt Ana?',en:'Where does Ana come from?',hu:'Honnan jött Ana?',options:['Aus Ungarn','Aus Spanien','Aus Italien'],a:1},
{q:'Als was arbeitet Ana?',en:'What does Ana work as?',hu:'Mi Ana munkája?',options:['Als Köchin','Als Lehrerin','Als Busfahrerin'],a:0},
{q:'Wo wohnt sie?',en:'Where does she live?',hu:'Hol lakik?',options:['In Spanien','Bei Peter Braun','Im ersten Stock'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Somebody has called the wrong number.',hu:'Valaki rossz számot hívott.'},lines:[
{who:'Frau Alt',de:'Guten Tag, Herr Jung! Hier ist Alt. Maria Alt, A, L, T. Ich bin Ihre neue Nachbarin. Ich wohne im zweiten Stock.',en:'Good day, Mr Young! This is Old. Maria Old, A, L, T. I’m your new neighbour. I live on the second floor. (polite)',hu:'Jó napot, Fiatal úr! Itt Öreg. Maria Alt, A, L, T. Én vagyok az új szomszédja. A második emeleten lakom.'},
{who:'Frau Alt',de:'Ihr Papagei ist hier. Er ist sehr freundlich, und er spricht viel. Aber ich verstehe ihn nicht. Spricht er Italienisch? Danke, und tschüss!',en:'Your parrot is here. It’s very friendly, and it talks a lot. But I don’t understand it. Does it speak Italian? Thank you, and bye! (polite)',hu:'Itt van az Ön papagája. Nagyon barátságos, és sokat beszél. De nem értem. Olaszul beszél? Köszönöm, viszlát!'}],
questions:[
{q:'Wie heißt die Frau?',en:'What’s the woman’s name?',hu:'Hogy hívják a nőt?',options:['Maria Jung','Maria Stock','Maria Alt'],a:2},
{q:'Wo wohnt sie?',en:'Where does she live?',hu:'Hol lakik?',options:['Im zweiten Stock','Im ersten Stock','In Italien'],a:0},
{q:'Wer ist jetzt bei Frau Alt?',en:'Who is with Mrs Alt now?',hu:'Ki van most Alt asszonynál?',options:['Herr Jung','Ein Papagei','Ein Kind'],a:1}]},
{kind:{en:'Phone call',hu:'Telefonhívás'},setting:{en:'A student calls a hotel.',hu:'Egy egyetemista felhív egy szállodát.'},lines:[
{who:'Hotel',de:'Hotel Sonne, guten Morgen! Wie ist Ihr Name?',en:'Hotel Sonne, good morning! What’s your name? (polite)',hu:'Sonne szálloda, jó reggelt! Hogy hívják? (magázva)'},
{who:'Ben',de:'Guten Morgen! Ich heiße Ben Koffer.',en:'Good morning! My name is Ben Koffer.',hu:'Jó reggelt! Ben Koffer vagyok.'},
{who:'Hotel',de:'Koffer? Wie der Koffer?',en:'Koffer? Like a suitcase?',hu:'Koffer? Mint a bőrönd?'},
{who:'Ben',de:'Ja. K, O, zwei F, E, R.',en:'Yes. K, O, double F, E, R.',hu:'Igen. K, O, két F, E, R.'},
{who:'Hotel',de:'Danke. Und woher kommen Sie, Herr Koffer?',en:'Thank you. And where do you come from, Mr Koffer? (polite)',hu:'Köszönöm. És honnan jön, Koffer úr? (magázva)'},
{who:'Ben',de:'Aus Berlin. Aber mein Koffer kommt aus Wien. Er kommt morgen.',en:'From Berlin. But my suitcase is coming from Vienna. It’s coming tomorrow.',hu:'Berlinből. De a bőröndöm Bécsből jön. Holnap érkezik.'}],
questions:[
{q:'Wie ist der Nachname von Ben?',en:'What is Ben’s surname?',hu:'Mi Ben vezetékneve?',options:['Sonne','Koffer','Berlin'],a:1},
{q:'Woher kommt Ben?',en:'Where does Ben come from?',hu:'Honnan jön Ben?',options:['Aus Berlin','Aus Wien','Aus Ungarn'],a:0},
{q:'Was kommt morgen?',en:'What is coming tomorrow?',hu:'Mi érkezik holnap?',options:['Das Hotel','Die Familie','Der Koffer'],a:2}]},
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'In a big shop.',hu:'Egy nagy áruházban.'},lines:[
{who:'Ansage',de:'Guten Tag! Hier ist ein Kind, und es ist allein. Es heißt Tim, es ist vier, und es kommt aus Wien. Tim sagt: „Mein Vater ist groß, und er heißt Papa.“ Papa, wo sind Sie? Bitte kommen Sie zur Information!',en:'Good day! There’s a child here, and he’s alone. His name is Tim, he’s four, and he comes from Vienna. Tim says: “My father is tall, and his name is Dad.” Dad, where are you? Please come to the information desk! (polite)',hu:'Jó napot! Van itt egy gyerek, és egyedül van. Timnek hívják, négyéves, és Bécsből jött. Tim azt mondja: „Az apám magas, és Apának hívják.” Apa, hol van Ön? Kérem, jöjjön az információs pulthoz!'}],
questions:[
{q:'Wie alt ist Tim?',en:'How old is Tim?',hu:'Hány éves Tim?',options:['Fünf','Vierzehn','Vier'],a:2},
{q:'Wer ist nicht da?',en:'Who isn’t there?',hu:'Ki nincs ott?',options:['Der Vater','Das Kind','Die Mutter'],a:0},
{q:'Wie ist Tims Vater?',en:'What is Tim’s father like?',hu:'Milyen Tim apja?',options:['Alt','Groß','Klein'],a:1}]}
],
dictation:[
{de:'Ich heiße Anna und wohne in Wien.',en:'My name’s Anna, and I live in Vienna.',hu:'Anna a nevem, és Bécsben lakom.'},
{de:'Woher kommt deine neue Freundin?',en:'Where does your new friend come from?',hu:'Honnan jött az új barátnőd?'},
{de:'Der Mann ist alt, aber nicht müde.',en:'The man is old but not tired.',hu:'A férfi idős, de nem fáradt.'},
{de:'Wir sprechen Englisch und ein bisschen Deutsch.',en:'We speak English and a little German.',hu:'Beszélünk angolul és egy kicsit németül.'},
{de:'Wie ist Ihr Name, und wo wohnen Sie?',en:'What’s your name, and where do you live? (polite)',hu:'Mi a neve, és hol lakik? (magázva)'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Introduce yourself to your new neighbours. Write a note for the front door.',hu:'Mutatkozz be az új szomszédaidnak! Írj egy cédulát a kapura!'},words:['hallo','heißen','kommen aus','neu','wohnen in','die Tür'],model:'Hallo! Ich heiße Marco, und ich bin neu im Haus. Ich komme aus Italien. Ich wohne in der Wohnung ganz oben. Die Tür ist grün. Ich spreche ein bisschen Deutsch und koche sehr gut. Tschüss, Marco'},
{task:{en:'Who is who? Write about a family you know.',hu:'Ki kicsoda? Írj egy családról, amelyet ismersz!'},words:['die Familie','die Frau','der Mann','das Kind','arbeiten als','alt'],model:'Das ist Familie Klein. Der Mann heißt Tom, und er arbeitet als Koch. Die Frau heißt Eva, und sie ist Studentin. Das Kind ist drei Jahre alt. Es heißt Mia und spricht nur ein Wort: Nein!'},
{task:{en:'A letter from the parrot: who is it, and where does it live?',hu:'Levél a papagájtól: ki ő, és hol lakik?'},words:['der Papagei','sein','das Fenster','sprechen mit','das Wort','gute Nacht'],model:'Guten Tag! Ich bin der Papagei. Ich bin grün und sehr schön. Ich wohne bei Herrn Lauch, neben dem Fenster. Ich spreche mit allen Leuten im Haus. Mein erstes Wort ist „Kuchen“. Verstehen Sie das? Gute Nacht!'}
]
});
