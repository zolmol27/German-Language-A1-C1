/* ==========================================================================
   Level A1: its checklist and the plan of chapters 1 to 10.

   SYLLABUS[level]: what the level should cover. Three kinds of item:
     G  grammar (with a short German example, "ex")   V  vocabulary topics   C  what you can do
   Every chapter lists the items it covers ("covers"); tools/coverage.js checks
   that nothing is left out, the roadmap ticks the "can do" items, and its
   Grammar view is drawn from the G items.

   ROADMAP: one entry per chapter.
     focus, theme, grammar, idea   shown on the roadmap and given to the prompt
     conn    the connectors the chapter trains
     vp      its verbs with an extra word. At A1 and A2: separable verbs
             (aufstehen), verbs with a preposition (fahren mit) and fixed
             phrases (Hunger haben). From B1 on: eight verbs with a fixed
             preposition (Verben mit festen Präpositionen). How many: levels.js
     sort    ideas for the sorting games

   A1 and A2 are the story of Lili and the house of Frau Brandt in Regenfurt.
   It ends where Nora's story (B1) begins: Lili moves out and takes her kitchen
   with her, and Nora looks at the flat without a kitchen.
   ========================================================================== */
window.SYLLABUS = {};
window.ROADMAP = [];
SYLLABUS.A1 = [
{id:'a1g1',k:'G',en:'sein, haben and the pronouns ich, du, er, sie …',hu:'sein, haben és a névmások: ich, du, er, sie …',ex:'Ich bin neu hier. Hast du Zeit?'},
{id:'a1g2',k:'G',en:'Regular verbs in the present',hu:'Szabályos igék jelen időben',ex:'Ich wohne hier. Wo wohnst du?'},
{id:'a1g3',k:'G',en:'The verb is in second place',hu:'Az ige a második helyen áll',ex:'Heute koche ich.'},
{id:'a1g4',k:'G',en:'Questions with and without a question word',hu:'Kérdések kérdőszóval és anélkül',ex:'Woher kommst du? Kommst du aus Wien?'},
{id:'a1g5',k:'G',en:'du or Sie',hu:'du vagy Sie: tegezés, magázás',ex:'Wie heißt du? Wie heißen Sie?'},
{id:'a1g6',k:'G',en:'der, die, das and ein, eine',hu:'der, die, das és ein, eine',ex:'Das ist ein Stuhl. Der Stuhl ist alt.'},
{id:'a1g7',k:'G',en:'nicht and kein',hu:'nicht és kein',ex:'Ich habe kein Auto. Das ist nicht mein Hund.'},
{id:'a1g8',k:'G',en:'The plural of nouns',hu:'A főnevek többes száma',ex:'ein Tisch, zwei Tische; ein Buch, drei Bücher'},
{id:'a1g9',k:'G',en:'The Akkusativ: den, einen, keinen',hu:'A tárgyeset: den, einen, keinen',ex:'Ich möchte einen Kaffee.'},
{id:'a1g10',k:'G',en:'es gibt',hu:'es gibt: van, létezik',ex:'Hier gibt es keinen Aufzug.'},
{id:'a1g11',k:'G',en:'Possessives: mein, dein, sein, ihr',hu:'Birtokos névmások: mein, dein, sein, ihr',ex:'Das sind meine Eltern und ihr Hund.'},
{id:'a1g12',k:'G',en:'Verbs that change their vowel: du fährst, er isst',hu:'Tőhangváltó igék: du fährst, er isst',ex:'Er schläft lange und isst viel.'},
{id:'a1g13',k:'G',en:'Separable verbs: the first part goes to the end',hu:'Elváló igekötők: az igekötő a végére kerül',ex:'Ich stehe um sechs Uhr auf.'},
{id:'a1g14',k:'G',en:'Modal verbs: können, müssen, wollen, dürfen, möchte',hu:'Módbeli igék: können, müssen, wollen, dürfen, möchte',ex:'Ich muss heute arbeiten.'},
{id:'a1g15',k:'G',en:'Time: um, am, im, von … bis',hu:'Idő: um, am, im, von … bis',ex:'am Montag um halb acht'},
{id:'a1g16',k:'G',en:'Numbers, prices and spelling your name',hu:'Számok, árak és a név betűzése',ex:'Das macht vier Euro zwanzig.'},
{id:'a1g17',k:'G',en:'The imperative: Geh! Geht! Gehen Sie!',hu:'Felszólító mód: Geh! Geht! Gehen Sie!',ex:'Gehen Sie hier links!'},
{id:'a1g18',k:'G',en:'Where? in, an, auf, neben with the Dativ',hu:'Hol? in, an, auf, neben + Dativ',ex:'Die Bank ist neben der Post.'},
{id:'a1g19',k:'G',en:'mit, zu, bei, nach, von, aus with the Dativ',hu:'mit, zu, bei, nach, von, aus + Dativ',ex:'Ich fahre mit dem Bus zum Bahnhof.'},
{id:'a1g20',k:'G',en:'Me, you, him: mich, dich, ihn and mir, dir, ihm',hu:'Engem, téged; nekem, neked: mich, dich, mir, dir',ex:'Das Kleid gefällt mir. Ich nehme es.'},
{id:'a1g21',k:'G',en:'gern, lieber, am liebsten',hu:'gern, lieber, am liebsten',ex:'Ich trinke gern Tee, aber lieber Kaffee.'},
{id:'a1g22',k:'G',en:'Linking: und, aber, oder, denn, dann',hu:'Összekötés: und, aber, oder, denn, dann',ex:'Ich bleibe hier, denn es regnet.'},
{id:'a1g23',k:'G',en:'First steps in the past: war, hatte',hu:'Első lépések a múltban: war, hatte',ex:'Gestern war ich krank.'},
{id:'a1g24',k:'G',en:'First steps in the past: the Perfekt',hu:'Első lépések a múltban: a Perfekt',ex:'Ich habe viel gelernt. Ich bin nach Hause gegangen.'},
{id:'a1g25',k:'G',en:'Word order: time before place',hu:'Szórend: idő a hely előtt',ex:'Ich gehe heute in den Park.'},
{id:'a1v1',k:'V',en:'Greetings and introductions',hu:'Köszönés és bemutatkozás'},
{id:'a1v2',k:'V',en:'Countries and languages',hu:'Országok és nyelvek'},
{id:'a1v3',k:'V',en:'Food, drink and the café',hu:'Étel, ital, kávézó'},
{id:'a1v4',k:'V',en:'Home and furniture',hu:'Otthon és bútorok'},
{id:'a1v5',k:'V',en:'Family and age',hu:'Család és életkor'},
{id:'a1v6',k:'V',en:'The time, days and the daily routine',hu:'Az idő, a napok és a napi rutin'},
{id:'a1v7',k:'V',en:'The city and transport',hu:'A város és a közlekedés'},
{id:'a1v8',k:'V',en:'Clothes, colours and the weather',hu:'Ruhák, színek, időjárás'},
{id:'a1v9',k:'V',en:'Free time and invitations',hu:'Szabadidő és meghívások'},
{id:'a1v10',k:'V',en:'The body and the doctor',hu:'A test és az orvos'},
{id:'a1v11',k:'V',en:'Jobs',hu:'Foglalkozások'},
{id:'a1c1',k:'C',en:'Introduce yourself and spell your name',hu:'Bemutatkozni és lebetűzni a neved'},
{id:'a1c2',k:'C',en:'Order food and drink, ask the price and pay',hu:'Ételt, italt rendelni, árat kérdezni, fizetni'},
{id:'a1c3',k:'C',en:'Describe your home and what is in it',hu:'Leírni az otthonodat és ami benne van'},
{id:'a1c4',k:'C',en:'Talk about your family',hu:'A családodról beszélni'},
{id:'a1c5',k:'C',en:'Say what time it is and describe your day',hu:'Megmondani, hány óra van, és elmesélni a napodat'},
{id:'a1c6',k:'C',en:'Ask the way and buy a ticket',hu:'Utat kérdezni és jegyet venni'},
{id:'a1c7',k:'C',en:'Buy clothes and talk about the weather',hu:'Ruhát venni, és az időjárásról beszélni'},
{id:'a1c8',k:'C',en:'Invite somebody, accept and say no politely',hu:'Meghívni valakit, elfogadni és udvariasan nemet mondani'},
{id:'a1c9',k:'C',en:'Say what hurts and make an appointment',hu:'Elmondani, mi fáj, és időpontot kérni'},
{id:'a1c10',k:'C',en:'Tell in a few sentences what you did yesterday',hu:'Néhány mondatban elmesélni, mit csináltál tegnap'}];
ROADMAP.push(
{id:'ch01',n:1,level:'A1',title:'Drei Wörter Deutsch',titles:{en:'Three words of German',hu:'Három szó németül'},
 focus:{en:'ich bin, ich heiße, ich komme aus',hu:'ich bin, ich heiße, ich komme aus'},
 theme:{en:'Arriving, greetings, names, countries and languages',hu:'Érkezés, köszönés, nevek, országok és nyelvek'},
 grammar:[{en:'sein and the pronouns: ich bin, du bist',hu:'sein és a névmások: ich bin, du bist'},{en:'Regular verbs: ich wohne, du wohnst',hu:'Szabályos igék: ich wohne, du wohnst'},{en:'Questions: wer, wie, wo, woher',hu:'Kérdések: wer, wie, wo, woher'},{en:'du or Sie, and spelling your name',hu:'du vagy Sie, és a név betűzése'}],
 idea:{en:'Lili arrives at Frau Brandt’s house with a suitcase, a pot of basil and three German words. Everybody in the stairwell says hello. The one with the best German is a parrot.',hu:'Lili megérkezik Brandt asszony házába egy bőrönddel, egy cserép bazsalikommal és három német szóval. A lépcsőházban mindenki köszön neki. A legszebb németsége egy papagájnak van.'},
 sort:'du / Sie; question word / no question word',conn:['und','aber'],
 vp:['kommen aus','wohnen in','sprechen mit','arbeiten als'],covers:['a1g1','a1g2','a1g3','a1g4','a1g5','a1g16','a1v1','a1v2','a1v11','a1c1']},
{id:'ch02',n:2,level:'A1',title:'Eine Küche, bitte!',titles:{en:'A kitchen, please!',hu:'Egy konyhát kérek!'},
 focus:{en:'der, die, das; einen Kaffee; kein',hu:'der, die, das; einen Kaffee; kein'},
 theme:{en:'In the café: ordering, prices, paying',hu:'A kávézóban: rendelés, árak, fizetés'},
 grammar:[{en:'der, die, das and ein, eine',hu:'der, die, das és ein, eine'},{en:'The Akkusativ after möchte, nehmen, haben',hu:'Tárgyeset a möchte, nehmen, haben után'},{en:'kein and nicht',hu:'kein és nicht'},{en:'Numbers and prices',hu:'Számok és árak'}],
 idea:{en:'Lili is hungry and wants a cake, “einen Kuchen”. She orders “eine Küche”, a kitchen. The waiter is a very serious man and asks: “With or without a stove?”',hu:'Lili éhes, és süteményt szeretne, „einen Kuchen”. De „eine Küche”-t rendel, egy konyhát. A pincér nagyon komoly ember, és visszakérdez: „Tűzhellyel vagy anélkül?”'},
 sort:'der / die / das; ein / eine / einen',conn:['und','oder','aber'],
 vp:['mitnehmen','bezahlen mit','Hunger haben','Durst haben'],covers:['a1g6','a1g7','a1g9','a1g16','a1v3','a1c2']},
{id:'ch03',n:3,level:'A1',title:'Der Tisch und die Tür',titles:{en:'The table and the door',hu:'Az asztal és az ajtó'},
 focus:{en:'plurals, es gibt, in, on, next to',hu:'többes szám, es gibt, -ban, -on, mellett'},
 theme:{en:'A room, furniture, the flea market',hu:'Egy szoba, bútorok, bolhapiac'},
 grammar:[{en:'The plural of nouns',hu:'A főnevek többes száma'},{en:'es gibt with the Akkusativ',hu:'es gibt + tárgyeset'},{en:'Where? in, an, auf, neben, unter with the Dativ',hu:'Hol? in, an, auf, neben, unter + Dativ'}],
 idea:{en:'At the flea market Lili buys two chairs, three lamps and a big table for five euros. The table is wonderful. It is also ten centimetres wider than the door.',hu:'A bolhapiacon Lili két széket, három lámpát és egy nagy asztalt vesz öt euróért. Az asztal gyönyörű. És tíz centivel szélesebb, mint az ajtó.'},
 sort:'singular / plural; in / auf / neben',conn:['und','aber','auch'],
 vp:['aussehen','passen in','aufhängen','zurückgeben'],covers:['a1g8','a1g10','a1g18','a1g6','a1v4','a1c3']},
{id:'ch04',n:4,level:'A1',title:'Elf Personen auf einem Foto',titles:{en:'Eleven people in one photo',hu:'Tizenegy ember egy fotón'},
 focus:{en:'mein, dein, sein, ihr; er isst, sie schläft',hu:'mein, dein, sein, ihr; er isst, sie schläft'},
 theme:{en:'Family, age, what people are like',hu:'Család, életkor, milyenek az emberek'},
 grammar:[{en:'Possessives: mein, dein, sein, ihr, unser',hu:'Birtokos névmások: mein, dein, sein, ihr, unser'},{en:'haben, and saying your age with sein',hu:'haben, és az életkor sein-nel'},{en:'Verbs that change their vowel: er isst, sie schläft',hu:'Tőhangváltó igék: er isst, sie schläft'}],
 idea:{en:'The Sonntag family on the second floor shows Lili a photo from Grandma’s birthday. There are eleven people in it. Everybody in the family can name ten of them.',hu:'A második emeleti Sonntag család mutat Lilinek egy fotót nagymama születésnapjáról. Tizenegyen vannak rajta. A családban mindenki tízet tud megnevezni.'},
 sort:'mein / meine; vowel changes / stays',conn:['und','aber','denn'],
 vp:['telefonieren mit','spielen mit','anrufen','verheiratet sein mit'],covers:['a1g11','a1g12','a1g1','a1v5','a1c4']},
{id:'ch05',n:5,level:'A1',title:'Vier Uhr morgens',titles:{en:'Four in the morning',hu:'Hajnali négy'},
 focus:{en:'ich stehe auf; um, am, im',hu:'ich stehe auf; um, am, im'},
 theme:{en:'The time, the daily routine, a new job in a bakery',hu:'Az idő, a napi rutin, új munka egy pékségben'},
 grammar:[{en:'Telling the time: halb acht, Viertel nach',hu:'Az óra: halb acht, Viertel nach'},{en:'Separable verbs: ich stehe auf',hu:'Elváló igekötők: ich stehe auf'},{en:'um, am, im, von … bis, and the verb in second place',hu:'um, am, im, von … bis, és az ige a második helyen'}],
 idea:{en:'Lili starts work in a bakery at four in the morning. Her alarm clock is very loud. It wakes the whole house, except Lili.',hu:'Lili hajnali négykor kezd egy pékségben. Az ébresztőórája nagyon hangos. Felébreszti az egész házat, kivéve Lilit.'},
 sort:'um / am / im; separable / not separable',conn:['zuerst','dann','danach'],
 vp:['aufstehen','anfangen','einkaufen','fernsehen'],covers:['a1g13','a1g15','a1g3','a1v6','a1v11','a1c5']},
{id:'ch06',n:6,level:'A1',title:'Immer geradeaus',titles:{en:'Straight on, always',hu:'Mindig egyenesen'},
 focus:{en:'Gehen Sie links! mit dem Bus, zum Bahnhof',hu:'Gehen Sie links! mit dem Bus, zum Bahnhof'},
 theme:{en:'The city, asking the way, bus and train',hu:'A város, útbaigazítás, busz és vonat'},
 grammar:[{en:'The imperative: Geh! Geht! Gehen Sie!',hu:'Felszólító mód: Geh! Geht! Gehen Sie!'},{en:'mit, zu, bei, nach, von, aus with the Dativ',hu:'mit, zu, bei, nach, von, aus + Dativ'},{en:'Time before place',hu:'Idő a hely előtt'}],
 idea:{en:'A tourist asks Lili the way to the castle. She goes along for a few steps, to be nice. Ten minutes later, twelve people with cameras are following her.',hu:'Egy turista megkérdezi Lilitől, merre van a vár. Lili kedvességből elkíséri pár lépésen. Tíz perc múlva tizenkét ember követi fényképezőgéppel.'},
 sort:'zum / zur; du / ihr / Sie',conn:['zuerst','dann','oder'],
 vp:['fahren mit','einsteigen in','aussteigen','umsteigen'],covers:['a1g17','a1g19','a1g25','a1v7','a1c6']},
{id:'ch07',n:7,level:'A1',title:'Bitte in Gelb!',titles:{en:'Yellow, please!',hu:'Sárgában, kérem!'},
 focus:{en:'mir gefällt, ich nehme ihn; lieber',hu:'mir gefällt, ich nehme ihn; lieber'},
 theme:{en:'Clothes, colours, the weather, shopping',hu:'Ruhák, színek, időjárás, vásárlás'},
 grammar:[{en:'mich, dich, ihn: the pronouns in the Akkusativ',hu:'mich, dich, ihn: névmások tárgyesetben'},{en:'gefallen, passen, stehen with mir, dir, ihm',hu:'gefallen, passen, stehen: mir, dir, ihm'},{en:'gern, lieber, am liebsten',hu:'gern, lieber, am liebsten'}],
 idea:{en:'An invitation says: “Everybody comes in yellow!” Lili owns one yellow thing, a pair of rubber boots. And in one of them the basil is already growing.',hu:'Egy meghívón ez áll: „Mindenki sárgában jöjjön!” Lilinek egyetlen sárga holmija van, egy pár gumicsizma. Az egyikben már nő a bazsalikom.'},
 sort:'mich / mir; clothes for sun / rain / snow',conn:['denn','aber','oder'],
 vp:['anziehen','ausziehen','anprobieren','passen zu'],covers:['a1g20','a1g21','a1v8','a1c7']},
{id:'ch08',n:8,level:'A1',title:'Leider kann ich nicht',titles:{en:'Unfortunately I can’t',hu:'Sajnos nem tudok'},
 focus:{en:'können, müssen, wollen, dürfen',hu:'können, müssen, wollen, dürfen'},
 theme:{en:'Free time, the days of the week, invitations and excuses',hu:'Szabadidő, a hét napjai, meghívások és kifogások'},
 grammar:[{en:'können and müssen: the second verb goes to the end',hu:'können és müssen: a második ige a végére kerül'},{en:'wollen, möchte, dürfen',hu:'wollen, möchte, dürfen'},{en:'Saying why: denn, and nicht … sondern',hu:'Megindokolni: denn, valamint nicht … sondern'}],
 idea:{en:'Lili invites the whole house for Friday. Nobody can come: sport, headache, a tired parrot. She is quite sad, until the smallest Sonntag forgets that it is a secret.',hu:'Lili péntekre meghívja az egész házat. Senki sem ér rá: edzés, fejfájás, fáradt papagáj. Lili szomorú, amíg a legkisebb Sonntag el nem felejti, hogy ez titok.'},
 sort:'können / müssen / dürfen; yes / no / maybe',conn:['denn','aber','sondern'],
 vp:['Zeit haben','mitkommen','absagen','Fußball spielen'],covers:['a1g14','a1g22','a1g7','a1v9','a1c8']},
{id:'ch09',n:9,level:'A1',title:'Aua!',titles:{en:'Ouch!',hu:'Jaj!'},
 focus:{en:'mein Kopf tut weh; ich habe gegessen, ich war',hu:'mein Kopf tut weh; ich habe gegessen, ich war'},
 theme:{en:'The body, being ill, at the doctor’s',hu:'A test, betegség, az orvosnál'},
 grammar:[{en:'war and hatte',hu:'war és hatte'},{en:'The Perfekt with haben: ich habe gegessen',hu:'Perfekt haben-nel: ich habe gegessen'},{en:'The Perfekt with sein: ich bin gegangen',hu:'Perfekt sein-nel: ich bin gegangen'}],
 idea:{en:'Lili’s stomach hurts. The doctor asks what she ate yesterday, and she tells her everything: the cream, the plums, the eleven rolls. The doctor writes it all down. She wants the recipe.',hu:'Lilinek fáj a hasa. Az orvos megkérdezi, mit evett tegnap, és Lili mindent elmond: a tejszínt, a szilvát, a tizenegy zsemlét. Az orvos mindent felír. A receptet szeretné.'},
 sort:'haben / sein in the Perfekt; parts of the body: one / two / ten',conn:['dann','deshalb','denn'],
 vp:['wehtun','Angst haben vor','im Bett bleiben','gehen zu'],covers:['a1g23','a1g24','a1v10','a1c9','a1c10']},
{id:'ch10',n:10,level:'A1',review:true,title:'Im Aufzug',titles:{en:'In the lift',hu:'A liftben'},
 focus:{en:'everything from A1',hu:'minden az A1-ből'},
 theme:{en:'Neighbours, the house, everything from level A1',hu:'Szomszédok, a ház, minden az A1 szintről'},
 grammar:[{en:'Review: verbs, separable verbs and modal verbs',hu:'Ismétlés: igék, elváló és módbeli igék'},{en:'Review: Nominativ, Akkusativ, Dativ',hu:'Ismétlés: Nominativ, Akkusativ, Dativ'},{en:'Review: questions, time and place',hu:'Ismétlés: kérdések, idő és hely'},{en:'Challenge: telling what happened yesterday',hu:'Kihívás: elmesélni, mi történt tegnap'}],
 idea:{en:'The lift stops between the second and the third floor, with Lili, five neighbours and the parrot in it. They have lived in the same house for years. Now they have an hour to say more than hello.',hu:'A lift megáll a második és a harmadik emelet között, benne Lili, öt szomszéd és a papagáj. Évek óta egy házban laknak. Most van egy órájuk, hogy a köszönésnél többet is mondjanak.'},
 sort:'Akkusativ / Dativ; now / yesterday',conn:['und','aber','oder','denn','dann','deshalb'],
 vp:['aufmachen','zumachen','warten auf','recht haben'],covers:['a1g3','a1g4','a1g14','a1g19','a1g22','a1g24','a1v6','a1c10','a1c1']}
);
