/* ==========================================================================
   Chapter 2, level A1: Eine Küche, bitte! (A kitchen, please!)
   Grammar: der, die, das and ein, eine; the Akkusativ after möchte, nehmen, haben;
   kein and nicht; numbers and prices. Verbs with extra words: mitnehmen, bezahlen
   mit, Hunger haben, Durst haben. Connectors: und, oder, aber.
   Listening: at a kiosk, a supermarket announcement, a voicemail, two friends in a
   café; dictation.
   Content only; the page is ch02.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch02',n:2,level:'A1',
title:'Eine Küche, bitte!',
titles:{en:'A kitchen, please!',hu:'Egy konyhát kérek!'},
blurb:{en:'Lili is hungry and orders a kitchen instead of a cake. The waiter never laughs. He only asks: with or without a stove?',hu:'Lili éhes, és sütemény helyett konyhát rendel. A pincér sosem nevet. Csak annyit kérdez: tűzhellyel vagy anélkül?'},
names:['Lili','Ernst','Anna','Tom','Ben','Eva','Paul','Mia','Marco','Hunger','Durst'],

/* ---------- Story ---------- */
pages:
[
["Es ist Mittwoch. Lili hat Hunger, und sie hat Durst. Ihre Wohnung ist schön, aber sie ist leer. Lili hat ein Bett, einen Koffer und ein Basilikum. Das Basilikum ist klein, und es ist kein Frühstück.",
"[Neben dem Haus|next to the house|a ház mellett] ist ein Café. Der Kellner ist groß und dünn, und er ist sehr ernst. Er heißt auch so: Herr Ernst. Er bringt die Speisekarte.",
"„Guten Tag. [Was möchten Sie?|What would you like? (polite)|Mit szeretne? (magázva)]“",
"Lili liest. Kaffee: 2,80 Euro. Wasser: 2,20 Euro. Saft, Milch, Eis … Und da ist ein Bild! Der Kuchen ist braun und rund, mit viel Sahne. Den möchte sie!",
"„Ich nehme einen Kaffee, ein Wasser und eine Küche, bitte“, sagt Lili.",
"Herr Ernst schreibt alles auf einen Zettel. Er lacht nicht. Er lacht nie. „Einen Kaffee, ein Wasser, eine Küche“, sagt er. „Mit oder ohne Herd?“",
"Herd? Das Wort kennt Lili nicht. Der Herd ist sicher die Sahne, denkt sie. „Mit Herd, bitte! Mit viel Herd!“",
"„Gern. Möchten Sie auch einen Kühlschrank?“",
"„Nein, danke. Ich nehme keinen Kühlschrank. Ich habe schon einen Kaffee.“",
"„Und die Küche, ist sie [für hier|to eat here|helyben] oder möchten Sie sie mitnehmen?“",
"Lili denkt an die leere Wohnung. „Ich möchte sie mitnehmen“, sagt sie.",
"„Das ist schwer“, sagt Herr Ernst.",
"„Das ist gut!“, sagt Lili. „Ich habe Hunger!“",
"[Im Café|in the café|a kávézóban] ist es jetzt ganz still. Ein Gast trinkt seinen Kaffee nicht mehr. Eine Frau hat Eis [auf der Nase|on her nose|az orrán].",
"„Welche Farbe möchten Sie?“, fragt Herr Ernst.",
"„Braun“, sagt Lili. „Mit Schokolade.“",
"Herr Ernst schreibt: eine Küche, groß und braun, mit Herd und Schokolade, zum Mitnehmen."],
["Nach fünf Minuten kommt der Kellner zurück. Er bringt einen Kaffee, ein Wasser und eine Rechnung. Lili liest: Kaffee 2,80 Euro, Wasser 2,20 Euro, Küche 200 Euro.",
"„Zweihundert Euro?“, ruft sie. „Das ist viel Geld für einen Kuchen!“",
"„Ein Kuchen kostet drei Euro fünfzig“, sagt Herr Ernst. „Aber Sie möchten keinen Kuchen. Sie möchten eine Küche.“ Er nimmt eine Serviette und einen Stift. „Das ist ein Kuchen, sehen Sie? Und das ist eine Küche.“",
"Lili sieht einen Kuchen. Dann sieht sie einen Herd, einen Kühlschrank und einen Tisch. Sie ist jetzt rot wie eine Tomate. Alle Gäste lachen, nur Herr Ernst nicht.",
"„Oh! Dann nehme ich keine Küche“, sagt Lili. „Ich nehme einen Kuchen, bitte.“",
"Der Kuchen kommt sofort, und er ist sehr lecker. Lili isst und denkt. Dann legt sie die Gabel auf den Teller.",
"„Herr Ernst, ich habe eine Wohnung, aber ich habe wirklich keine Küche. Ich habe keinen Herd und keinen Kühlschrank. Ich habe nur ein Bad.“",
"„Das ist nicht gut“, sagt Herr Ernst.",
"„Haben Sie vielleicht eine Küche?“",
"„Natürlich“, sagt er. „Mein Bruder hat zwei. Eine ist braun.“",
"„Mit Herd?“",
"„Mit Herd.“",
"„Und mit Schokolade?“",
"Herr Ernst denkt kurz nach. „Die Schokolade kostet extra.“",
"Aber Lili hat keine zweihundert Euro. Sie hat nur zwanzig. „Ich habe nicht viel Geld“, sagt sie leise. „Aber ich backe gut.“",
"„Dann bezahlen Sie mit Kuchen“, sagt der Kellner. „Ein Kuchen im Monat. Sie backen, ich esse.“",
"Am Samstag kommt die Küche. Sie ist groß, braun und ein bisschen alt. Am Sonntag kommt Herr Ernst. Er sitzt sehr gerade und isst ein Stück, dann noch ein Stück. Er sagt kein Wort. Ist der Kuchen nicht gut?",
"Dann nimmt er seinen Stift und schreibt eine Bestellung: „Noch einen Kuchen, bitte. Ohne Herd.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"Hunger":["(Hunger haben) to be hungry","(Hunger haben) éhesnek lenni"],"Durst":["(Durst haben) to be thirsty","(Durst haben) szomjasnak lenni"],"Wohnung":["flat","lakás"],"Bett":["bed","ágy"],"Koffer":["suitcase","bőrönd"],"Basilikum":["basil","bazsalikom"],"Frühstück":["breakfast","reggeli"],"Café":["café","kávézó"],"Kellner":["waiter","pincér"],
"dünn":["thin","vékony"],"ernst":["serious","komoly"],"Speisekarte":["menu","étlap"],"2":["two","kettő"],"80":["eighty","nyolcvan"],"Euro":["euros","euró"],"20":["twenty","húsz"],"Saft":["juice","gyümölcslé"],"Milch":["milk","tej"],"Eis":["ice cream","fagylalt"],
"Kuchen":["cake","sütemény"],"braun":["brown","barna"],"rund":["round","kerek"],"Sahne":["cream","tejszínhab"],"nehme":["take, have","veszek, kérek"],"Küche":["kitchen","konyha"],"Zettel":["note, slip of paper","cédula"],"lacht":["laughs","nevet"],"Herd":["stove","tűzhely"],"sicher":["surely","biztosan"],
"gern":["gladly, with pleasure","szívesen"],"Kühlschrank":["fridge","hűtő"],"mitnehmen":["take away, take along","elvinni"],"still":["quiet","csendes"],"Gast":["guest, customer","vendég"],"trinkt":["drinks","iszik"],"Farbe":["colour","szín"],"Schokolade":["chocolate","csokoládé"],"kommt":["comes","jön"],"Rechnung":["bill","számla"],
"200":["two hundred","kétszáz"],"zweihundert":["two hundred","kétszáz"],"ruft":["calls, shouts","kiált, hív"],"kostet":["costs","kerül (valamennyibe)"],"fünfzig":["fifty","ötven"],"Serviette":["napkin","szalvéta"],"Stift":["pen","toll, ceruza"],"Tomate":["tomato","paradicsom"],"Gäste":["guests, customers","vendégek"],"lachen":["laugh","nevetnek"],
"Oh":["oh","ó"],"lecker":["delicious","finom"],"isst":["eats","eszik"],"legt":["puts, lays","leteszi"],"Gabel":["fork","villa"],"Teller":["plate","tányér"],"Bad":["bathroom","fürdőszoba"],"Bruder":["brother","testvér, báty"],"extra":["extra","külön"],"backe":["bake","sütök"],
"bezahlen":["pay","fizetni"],"backen":["bake","sütni"],"esse":["eat","eszem"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"Stück":["piece","darab, szelet"],"Bestellung":["order","rendelés"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Drinks and sweet things',hu:'Italok és édességek'},words:[
{de:'der Kaffee',en:'the coffee',hu:'kávé'},
{de:'das Wasser',en:'the water',hu:'víz'},
{de:'die Milch',en:'the milk',hu:'tej'},
{de:'der Saft',en:'the juice',hu:'gyümölcslé'},
{de:'der Kuchen',en:'the cake',hu:'sütemény'},
{de:'das Eis',en:'the ice cream',hu:'fagylalt'},
{de:'die Schokolade',en:'the chocolate',hu:'csokoládé'},
{de:'die Sahne',en:'the cream',hu:'tejszínhab'}]},
{name:{en:'In the café',hu:'A kávézóban'},words:[
{de:'das Café',en:'the café',hu:'kávézó'},
{de:'der Kellner',en:'the waiter',hu:'pincér'},
{de:'der Gast',en:'the guest, the customer',hu:'vendég',forms:['Gäste']},
{de:'die Speisekarte',en:'the menu',hu:'étlap'},
{de:'die Rechnung',en:'the bill',hu:'számla'},
{de:'der Zettel',en:'the slip of paper',hu:'cédula'},
{de:'die Serviette',en:'the napkin',hu:'szalvéta'},
{de:'die Bestellung',en:'the order',hu:'rendelés'}]},
{name:{en:'Home and money',hu:'Otthon és pénz'},words:[
{de:'die Wohnung',en:'the flat',hu:'lakás'},
{de:'die Küche',en:'the kitchen',hu:'konyha'},
{de:'der Herd',en:'the stove',hu:'tűzhely'},
{de:'der Kühlschrank',en:'the fridge',hu:'hűtő'},
{de:'das Bad',en:'the bathroom',hu:'fürdőszoba'},
{de:'das Bett',en:'the bed',hu:'ágy'},
{de:'der Euro',en:'the euro',hu:'euró'},
{de:'das Geld',en:'the money',hu:'pénz'}]},
{name:{en:'Verbs',hu:'Igék'},words:[
{de:'mitnehmen',en:'to take away, to take along',hu:'elvinni',sep:'mit'},
{de:'bezahlen mit',en:'to pay with',hu:'fizetni valamivel',c:'Dat',forms:['bezahlen']},
{de:'Hunger haben',en:'to be hungry',hu:'éhesnek lenni',forms:['hat Hunger','habe Hunger']},
{de:'Durst haben',en:'to be thirsty',hu:'szomjasnak lenni',forms:['hat Durst']},
{de:'nehmen',en:'to take',hu:'venni, kérni',forms:['nehme','nimmt']},
{de:'trinken',en:'to drink',hu:'inni',forms:['trinkt']},
{de:'bringen',en:'to bring',hu:'hozni',forms:['bringt']},
{de:'ich möchte',en:'I would like',hu:'szeretnék',forms:['möchten']}]},
{name:{en:'Little words',hu:'Kis szavak'},words:[
{de:'kein',en:'no, not a',hu:'nem egy, semmilyen',forms:['keinen','keine']},
{de:'nicht',en:'not',hu:'nem'},
{de:'ohne',en:'without',hu:'nélkül'},
{de:'oder',en:'or',hu:'vagy'},
{de:'nur',en:'only',hu:'csak'},
{de:'viel',en:'a lot, much',hu:'sok'},
{de:'ernst',en:'serious',hu:'komoly'},
{de:'lecker',en:'delicious',hu:'finom'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'der, die, das and ein, eine',hu:'der, die, das és ein, eine'},
targets:['Der Kellner ist groß','Der Kuchen ist braun','Das ist ein Kuchen','das ist eine Küche','Ein Gast trinkt seinen Kaffee'],
text:{en:'Every German noun is der, die or das, and you learn the little word with the noun, like a first name. der and das become ein, die becomes eine. The gender often has nothing to do with the meaning: der Herd, die Küche, das Bad. A help: nouns in -e are mostly die (die Küche, die Sahne), and nouns in -ung are always die (die Wohnung).',hu:'Minden német főnév der, die vagy das, és ezt a kis szót a főnévvel együtt kell megtanulni, mint egy keresztnevet. A der és a das mellé ein, a die mellé eine tartozik. A nemnek sokszor semmi köze a jelentéshez: der Herd, die Küche, das Bad. Segítség: az -e végű szavak többnyire die (die Küche, die Sahne), az -ung végűek mindig die (die Wohnung).'},
table:[['','the','a, an'],['der','*der* Kuchen','*ein* Kuchen'],['die','*die* Küche','*eine* Küche'],['das','*das* Eis','*ein* Eis'],['many','*die* Gäste','Gäste']],
examples:[{de:'Das ist ein Café. Das Café ist klein.',en:'This is a café. The café is small.',hu:'Ez egy kávézó. A kávézó kicsi.'},{de:'Die Milch ist kalt.',en:'The milk is cold.',hu:'Hideg a tej.'},{de:'Hier ist eine Rechnung für Sie.',en:'Here’s a bill for you. (polite)',hu:'Itt van egy számla Önnek.'}],
drill:[{en:'The coffee is very good.',hu:'Nagyon jó a kávé.',de:'___ Kaffee ist sehr gut.',a:'Der'},
{en:'Is the flat big?',hu:'Nagy a lakás?',de:'Ist ___ Wohnung groß?',a:'die'},
{en:'This is a menu.',hu:'Ez egy étlap.',de:'Das ist ___ Speisekarte. (ein oder eine?)',a:'eine'},
{en:'The bathroom is small but nice.',hu:'A fürdőszoba kicsi, de szép.',de:'___ Bad ist klein, aber schön.',a:'Das'},
{en:'Tom is a guest from Vienna.',hu:'Tom egy bécsi vendég.',de:'Tom ist ___ Gast aus Wien. (ein oder eine?)',a:'ein'}]},
{title:{en:'The Akkusativ: einen Kaffee, bitte!',hu:'A tárgyeset: einen Kaffee, bitte!'},
targets:['Ich nehme einen Kaffee','Er bringt einen Kaffee, ein Wasser und eine Rechnung','Sie möchten eine Küche','Lili hat ein Bett, einen Koffer','Ich nehme einen Kuchen'],
text:{en:'After möchte, nehmen, haben, bringen and most other verbs, the thing you want is in the Akkusativ. Only der changes: der becomes den, ein becomes einen. die, das, eine and ein stay the same. So in a café you need exactly one new ending: einen.',hu:'A möchte, nehmen, haben, bringen és a legtöbb ige után tárgyeset áll, mint a magyarban a -t. A németben csak a der változik: a der-ből den, az ein-ből einen lesz. A die, das, eine marad. Egy kávézóban tehát egyetlen új végződés kell: einen.'},
table:[['','Nominativ','Akkusativ'],['der','*der* / *ein* Saft','*den* / *einen* Saft'],['die','*die* / *eine* Milch','*die* / *eine* Milch'],['das','*das* / *ein* Eis','*das* / *ein* Eis']],
examples:[{de:'Ich möchte einen Saft und ein Eis.',en:'I’d like a juice and an ice cream.',hu:'Szeretnék egy gyümölcslevet és egy fagyit.'},{de:'Nimmst du den Kuchen oder das Brot?',en:'Are you having the cake or the bread?',hu:'A süteményt kéred vagy a kenyeret?'},{de:'Er hat einen Kühlschrank und einen Herd.',en:'He has a fridge and a stove.',hu:'Van egy hűtője és egy tűzhelye. (férfi)'}],
drill:[{en:'I’ll have a coffee, please.',hu:'Egy kávét kérek.',de:'Ich nehme ___ Kaffee, bitte. (einen, eine, ein?)',a:'einen'},
{en:'Would you like an ice cream? (polite)',hu:'Szeretne egy fagyit? (magázva)',de:'Möchten Sie ___ Eis? (einen, eine, ein?)',a:'ein'},
{en:'We already have the suitcase.',hu:'A bőrönd már megvan.',de:'Wir haben ___ Koffer schon. (den, die, das?)',a:'den'},
{en:'The waiter brings the bill.',hu:'A pincér hozza a számlát.',de:'Der Kellner bringt ___ Rechnung. (den, die, das?)',a:'die'},
{en:'Tom would like a cake with cream.',hu:'Tom egy süteményt szeretne tejszínhabbal.',de:'Tom möchte ___ Kuchen mit Sahne. (einen, eine, ein?)',a:'einen'}]},
{title:{en:'kein and nicht',hu:'kein és nicht'},
targets:['Er lacht nicht','Ich nehme keinen Kühlschrank','Aber Sie möchten keinen Kuchen','Das ist nicht gut','ich habe wirklich keine Küche','Er sagt kein Wort'],
text:{en:'Use kein with a noun that would have ein or nothing: Ich habe kein Geld. It takes the same endings as ein: kein, keine, keinen. Use nicht for everything else: verbs, adjectives, names, and nouns with der or mein. nicht usually stands near the end: Ich verstehe das nicht. Before an adjective it comes first: nicht gut.',hu:'A kein olyan főnévhez kell, amely előtt ein vagy semmi sem állna: Ich habe kein Geld (nincs pénzem). A végződései olyanok, mint az ein végződései: kein, keine, keinen. Minden más esetben nicht kell: igénél, melléknévnél, névnél, és ha a főnév előtt der vagy mein áll. A nicht általában a mondat vége felé áll: Ich verstehe das nicht. Melléknévnél előtte: nicht gut.'},
table:[['yes','no'],['Ich habe *einen* Herd.','Ich habe *keinen* Herd.'],['Ich habe Geld.','Ich habe *kein* Geld.'],['Er lacht.','Er lacht *nicht*.'],['Das ist gut.','Das ist *nicht* gut.']],
examples:[{de:'Ich habe heute keine Zeit.',en:'I have no time today.',hu:'Ma nincs időm.'},{de:'Das ist nicht mein Kaffee.',en:'That’s not my coffee.',hu:'Ez nem az én kávém.'},{de:'Trinkst du keine Milch?',en:'Don’t you drink milk?',hu:'Nem iszol tejet?'}],
drill:[{en:'We have no milk.',hu:'Nincs tejünk.',de:'Wir haben ___ Milch.',a:'keine'},
{en:'The coffee isn’t good.',hu:'Nem jó a kávé.',de:'Der Kaffee ist ___ gut.',a:'nicht'},
{en:'I’m not hungry.',hu:'Nem vagyok éhes.',de:'Ich habe ___ Hunger.',a:'keinen'},
{en:'Lili doesn’t understand the word.',hu:'Lili nem érti a szót.',de:'Lili versteht das Wort ___.',a:'nicht'},
{en:'The café has no menu.',hu:'A kávézónak nincs étlapja.',de:'Das Café hat ___ Speisekarte.',a:'keine'}]},
{title:{en:'Numbers and prices',hu:'Számok és árak'},
targets:['Sie hat nur zwanzig','Ein Kuchen kostet drei Euro fünfzig','Aber Lili hat keine zweihundert Euro'],
text:{en:'From 13 to 19 it’s the small number plus zehn: vierzehn. The tens end in -zig: vierzig, fünfzig (but dreißig). From 21 on, German says the small number first and joins it with und: fünfundzwanzig is “five and twenty”. Prices: euros, then cents, without the word Cent: drei Euro fünfzig. To ask, say: Was kostet das?',hu:'13-tól 19-ig a kis szám plusz zehn: vierzehn. A tízesek végződése -zig: vierzig, fünfzig (de dreißig). 21-től a kis szám jön előbb, és az und köti össze: fünfundzwanzig, vagyis „öt és húsz”. Áraknál előbb az euró, aztán a cent, a Cent szó nélkül: drei Euro fünfzig. Így kérdezz: Was kostet das?'},
table:[['3','13','30','33'],['drei','drei*zehn*','drei*ßig*','drei*und*dreißig'],['vier','vier*zehn*','vier*zig*','vier*und*vierzig'],['sechs','*sech*zehn','*sech*zig','sechs*und*sechzig'],['sieben','*sieb*zehn','*sieb*zig','sieben*und*siebzig']],
examples:[{de:'Das macht zwölf Euro achtzig.',en:'That’s twelve euros eighty.',hu:'Tizenkét euró nyolcvan lesz.'},{de:'Was kostet der Saft? – Zwei Euro zehn.',en:'What does the juice cost? – Two euros ten.',hu:'Mennyibe kerül a gyümölcslé? – Kettő tíz.'},{de:'Ich bin einundzwanzig.',en:'I’m twenty-one.',hu:'Huszonegy éves vagyok.'}],
drill:[{en:'The ice cream costs four euros.',hu:'A fagyi négy euró.',de:'Das Eis kostet ___ (4) Euro.',a:'vier'},
{en:'My father is fifty.',hu:'Az apám ötvenéves.',de:'Mein Vater ist ___ (50).',a:'fünfzig'},
{en:'Our house is number seventeen.',hu:'A házunk a tizenhetes szám.',de:'Unser Haus ist Nummer ___ (17).',a:'siebzehn'},
{en:'That’s twenty-five euros, please.',hu:'Huszonöt euró lesz.',de:'Das macht ___ (25) Euro, bitte.',a:'fünfundzwanzig'},
{en:'A week has seven days, a month has thirty.',hu:'Egy hét hét nap, egy hónap harminc.',de:'Eine Woche hat sieben Tage, ein Monat hat ___ (30).',a:'dreißig'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'In the café',hu:'A kávézóban'},lines:[
{who:'Kellnerin',de:'Guten Tag! Was möchten Sie?',en:'Good day! What would you like? (polite)',hu:'Jó napot! Mit szeretne? (magázva)'},
{who:'Paul',de:'Ich möchte einen Kaffee, bitte.',en:'I’d like a coffee, please.',hu:'Egy kávét szeretnék.'},
{who:'Kellnerin',de:'Mit Milch oder ohne Milch?',en:'With milk or without milk?',hu:'Tejjel vagy tej nélkül?'},
{who:'Paul',de:'Ohne Milch, aber mit Zucker.',en:'Without milk, but with sugar.',hu:'Tej nélkül, de cukorral.'},
{who:'Kellnerin',de:'Möchten Sie auch einen Kuchen?',en:'Would you like a cake, too? (polite)',hu:'Süteményt is szeretne? (magázva)'},
{who:'Paul',de:'Nein danke, ich habe keinen Hunger. Was kostet der Kaffee?',en:'No, thank you, I’m not hungry. How much is the coffee?',hu:'Nem, köszönöm, nem vagyok éhes. Mennyibe kerül a kávé?'},
{who:'Kellnerin',de:'Zwei Euro achtzig.',en:'Two euros eighty.',hu:'Kettő nyolcvan.'}]},
{title:{en:'An empty fridge',hu:'Az üres hűtő'},lines:[
{who:'Mia',de:'Papa, ich habe Durst!',en:'Dad, I’m thirsty!',hu:'Apa, szomjas vagyok!'},
{who:'Papa',de:'Dann trink ein Glas Milch.',en:'Then drink a glass of milk.',hu:'Akkor igyál egy pohár tejet.'},
{who:'Mia',de:'Wir haben keine Milch.',en:'We have no milk.',hu:'Nincs tejünk.'},
{who:'Papa',de:'Haben wir Saft?',en:'Do we have juice?',hu:'Van gyümölcslevünk?'},
{who:'Mia',de:'Nein. Wir haben nur Eis.',en:'No. We only have ice cream.',hu:'Nincs. Csak fagyink van.'},
{who:'Papa',de:'Eis? Das ist nicht gut für die Zähne.',en:'Ice cream? That’s not good for your teeth.',hu:'Fagyi? Az nem jó a fogaknak.'},
{who:'Mia',de:'Dann nehme ich zwei!',en:'Then I’ll have two!',hu:'Akkor kettőt kérek!'}]}
],
sort:[
{title:{en:'der, die or das?',hu:'der, die vagy das?'},buckets:['der','die','das'],items:[['Kaffee',0],['Milch',1],['Eis',2],['Kuchen',0],['Wohnung',1],['Bad',2],['Herd',0],['Schokolade',1],['Bett',2],['Saft',0],['Rechnung',1],['Geld',2]]},
{title:{en:'Ich möchte … : einen, eine or ein?',hu:'Ich möchte … : einen, eine vagy ein?'},buckets:['einen','eine','ein'],items:[['Kaffee',0],['Suppe',1],['Wasser',2],['Saft',0],['Serviette',1],['Eis',2],['Kühlschrank',0],['Küche',1],['Bett',2],['Koffer',0]]}
],
spot:[
{de:'Ich möchte ein Kaffee, bitte.',bad:'ein',fix:'Ich möchte einen Kaffee, bitte.',en:'I’d like a coffee, please.',hu:'Egy kávét szeretnék.',why:{en:'der Kaffee, so Akkusativ: einen',hu:'der Kaffee, tárgyesetben: einen'}},
{de:'Ich habe nicht Geld.',bad:'nicht',fix:'Ich habe kein Geld.',en:'I have no money.',hu:'Nincs pénzem.',why:{en:'a noun without an article: kein',hu:'névelő nélküli főnév: kein'}},
{de:'Die Kuchen ist sehr lecker.',bad:'Die',fix:'Der Kuchen ist sehr lecker.',en:'The cake is delicious.',hu:'Nagyon finom a sütemény.',why:{en:'Kuchen is a der word',hu:'a Kuchen der szó'}},
{de:'Das Wasser ist kein kalt.',bad:'kein',fix:'Das Wasser ist nicht kalt.',en:'The water isn’t cold.',hu:'Nem hideg a víz.',why:{en:'an adjective: nicht',hu:'melléknév: nicht'}},
{de:'Wir nehmen der Tisch am Fenster.',bad:'der',fix:'Wir nehmen den Tisch am Fenster.',en:'We’ll take the table by the window.',hu:'Az ablaknál lévő asztalt kérjük.',why:{en:'Akkusativ: der becomes den',hu:'tárgyeset: a der-ből den lesz'}},
{de:'Ich bin Hunger.',bad:'bin',fix:'Ich habe Hunger.',en:'I’m hungry.',hu:'Éhes vagyok.',why:{en:'in German you “have” hunger',hu:'a német azt mondja: éhségem van'}},
{de:'Mein Opa ist achtzigfünf.',bad:'achtzigfünf',fix:'Mein Opa ist fünfundachtzig.',en:'My grandpa is eighty-five.',hu:'A nagypapám nyolcvanöt éves.',why:{en:'the small number comes first',hu:'a kis szám jön előbb'}},
{de:'Möchtest du eine Eis?',bad:'eine',fix:'Möchtest du ein Eis?',en:'Would you like an ice cream?',hu:'Szeretnél egy fagyit?',why:{en:'das Eis, so ein',hu:'das Eis, tehát ein'}}
],
truefalse:[
{de:'Lili hat kein Frühstück zu Hause.',ok:true,en:'Lili has no breakfast at home.',hu:'Lilinek nincs otthon reggelije.'},
{de:'Der Kellner lacht laut.',ok:false,en:'The waiter laughs loudly.',hu:'A pincér hangosan nevet.',why:{en:'He never laughs.',hu:'Ő sosem nevet.'}},
{de:'Lili möchte einen Kühlschrank mitnehmen.',ok:false,en:'Lili wants to take a fridge away.',hu:'Lili egy hűtőt szeretne elvinni.',why:{en:'She says no: she already has a coffee.',hu:'Nemet mond: már van egy kávéja.'}},
{de:'Der Kaffee kostet zwei Euro achtzig.',ok:true,en:'The coffee costs two euros eighty.',hu:'A kávé kettő nyolcvanba kerül.'},
{de:'Lili hat zweihundert Euro.',ok:false,en:'Lili has two hundred euros.',hu:'Lilinek kétszáz eurója van.',why:{en:'She only has twenty.',hu:'Csak húsz eurója van.'}},
{de:'Der Bruder von Herrn Ernst hat zwei Küchen.',ok:true,en:'Mr Ernst’s brother has two kitchens.',hu:'Ernst úr testvérének két konyhája van.'},
{de:'Lili bezahlt mit Kuchen.',ok:true,en:'Lili pays with cake.',hu:'Lili süteménnyel fizet.'},
{de:'Herr Ernst findet den Kuchen nicht gut.',ok:false,en:'Mr Ernst doesn’t think the cake is good.',hu:'Ernst úrnak nem ízlik a sütemény.',why:{en:'He orders another one.',hu:'Rendel még egyet.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to take a pizza away',hu:'elvinni egy pizzát',de:'eine Pizza ___',a:'mitnehmen',ok:['bringen','nehmen']},
{en:'to pay with twenty euros',hu:'húsz euróval fizetni',de:'mit zwanzig Euro ___',a:'bezahlen'},
{en:'to be very hungry',hu:'nagyon éhesnek lenni',de:'großen Hunger ___',a:'haben'},
{en:'to drink a glass of water',hu:'meginni egy pohár vizet',de:'ein Glas Wasser ___',a:'trinken',ok:['bringen','nehmen','mitnehmen']},
{en:'to bring the bill',hu:'kihozni a számlát',de:'die Rechnung ___',a:'bringen',ok:['nehmen','lesen','mitnehmen']},
{en:'to take the bus',hu:'buszra szállni',de:'den Bus ___',a:'nehmen'},
{en:'to read the menu',hu:'elolvasni az étlapot',de:'die Speisekarte ___',a:'lesen',ok:['bringen','nehmen','mitnehmen']},
{en:'to bake a cake',hu:'süteményt sütni',de:'einen Kuchen ___',a:'backen',ok:['nehmen','bringen','mitnehmen']},
{en:'to cost only a little money',hu:'csak kevés pénzbe kerülni',de:'nur wenig Geld ___',a:'kosten',ok:['haben','mitnehmen','nehmen','bringen']},
{en:'to work in a café',hu:'egy kávézóban dolgozni',de:'in einem Café ___',a:'arbeiten'}
],
gaps:[
{en:'I’m thirsty. Do you have a glass of water?',hu:'Szomjas vagyok. Van egy pohár vized?',de:'Ich habe ___. Hast du ein Glas Wasser?',a:'Durst'},
{en:'The milk is in the fridge. It’s cold.',hu:'A tej a hűtőben van. Hideg.',de:'Die Milch ist im ___. Sie ist kalt.',a:'Kühlschrank'},
{en:'The waiter brings the coffee and laughs.',hu:'A pincér hozza a kávét, és nevet.',de:'Der ___ bringt den Kaffee und lacht.',a:'Kellner'},
{en:'Our flat has two rooms and a bathroom.',hu:'A lakásunk kétszobás, és van egy fürdőszobája.',de:'Unsere ___ hat zwei Zimmer und ein Bad.',a:'Wohnung'},
{en:'The coffee is hot. I drink it with cold milk.',hu:'Forró a kávé. Hideg tejjel iszom.',de:'Der Kaffee ist heiß. Ich trinke ihn mit kalter ___.',a:'Milch'},
{en:'I’ll have the cake with lots of cream.',hu:'Sok tejszínhabbal kérem a süteményt.',de:'Ich nehme den Kuchen mit viel ___.',a:'Sahne',ok:['Schokolade']},
{en:'I’d like to pay. The bill, please!',hu:'Fizetni szeretnék. A számlát, kérem!',de:'Ich möchte bezahlen. Die ___, bitte!',a:'Rechnung'},
{en:'Anna is tired. She’s already in bed.',hu:'Anna fáradt. Már ágyban van.',de:'Anna ist müde. Sie liegt schon im ___.',a:'Bett'},
{en:'A loaf of bread costs three euros.',hu:'Egy kenyér három euró.',de:'Ein Brot kostet drei ___.',a:'Euro'},
{en:'Do you drink your coffee with or without sugar? (polite)',hu:'Cukorral vagy cukor nélkül issza a kávét? (magázva)',de:'Trinken Sie den Kaffee mit oder ___ Zucker?',a:'ohne'},
{en:'The cake is delicious! I’ll have another piece.',hu:'Nagyon finom a sütemény! Kérek még egy szeletet.',de:'Der Kuchen ist sehr ___! Ich nehme noch ein Stück.',a:'lecker',ok:['gut']},
{en:'I only have two euros, and the ice cream costs three.',hu:'Csak két euróm van, a fagyi pedig három.',de:'Ich habe ___ zwei Euro, und das Eis kostet drei.',a:'nur'}
],

/* ---------- Build ---------- */
build:[
{en:'I’d like a coffee and a glass of water.',hu:'Egy kávét és egy vizet szeretnék.',de:'Ich möchte einen Kaffee und ein Wasser.',ok:['Ich möchte ein Wasser und einen Kaffee.']},
{en:'Would you like to take the cake away? (polite)',hu:'El szeretné vinni a süteményt? (magázva)',de:'Möchten Sie den Kuchen mitnehmen?'},
{en:'We have no milk and no bread.',hu:'Nincs tejünk, és nincs kenyerünk.',de:'Wir haben keine Milch und kein Brot.',ok:['Wir haben kein Brot und keine Milch.']},
{en:'My flat has no fridge.',hu:'A lakásomban nincs hűtő.',de:'Meine Wohnung hat keinen Kühlschrank.'},
{en:'The customer pays with fifty euros.',hu:'A vendég ötven euróval fizet.',de:'Der Gast bezahlt mit fünfzig Euro.'},
{en:'How much is an ice cream with cream?',hu:'Mennyibe kerül egy fagylalt tejszínhabbal?',de:'Was kostet ein Eis mit Sahne?'},
{en:'Are we having the juice or the water?',hu:'A gyümölcslevet kérjük, vagy a vizet?',de:'Nehmen wir den Saft oder das Wasser?',ok:['Nehmen wir das Wasser oder den Saft?']},
{en:'The waiter is serious but very polite.',hu:'A pincér komoly, de nagyon udvarias.',de:'Der Kellner ist ernst, aber sehr höflich.'},
{en:'I drink my coffee without sugar.',hu:'Cukor nélkül iszom a kávémat.',de:'Ich trinke meinen Kaffee ohne Zucker.',ok:['Meinen Kaffee trinke ich ohne Zucker.']},
{en:'Here’s the bill, that’s ten euros.',hu:'Itt a számla, tíz euró lesz.',de:'Hier ist die Rechnung, das macht zehn Euro.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Möchten Sie Tee ___ Kaffee?',options:['oder','aber','wo','wer'],a:0,en:'Would you like tea or coffee? (polite)',hu:'Teát szeretne, vagy kávét?',why:{en:'a choice: oder',hu:'választás: oder'}},
{de:'Der Kuchen ist klein, ___ er ist sehr lecker.',options:['oder','aber','wie','woher'],a:1,en:'The cake is small, but it’s delicious.',hu:'A sütemény kicsi, de nagyon finom.',why:{en:'a contrast: aber',hu:'ellentét: aber'}},
{de:'Ich nehme einen Saft ___ ein Eis, bitte. Ich habe Hunger und Durst.',options:['aber','wo','und','wie'],a:2,en:'I’ll have a juice and an ice cream, please. I’m hungry and thirsty.',hu:'Kérek egy gyümölcslevet és egy fagyit. Éhes és szomjas vagyok.',why:{en:'both things: und',hu:'mindkettő: und'}},
{de:'Ich habe Durst, ___ ich habe kein Geld.',options:['wer','oder','wo','aber'],a:3,en:'I’m thirsty, but I have no money.',hu:'Szomjas vagyok, de nincs pénzem.',why:{en:'a problem after it: aber',hu:'utána egy probléma jön: aber'}},
{de:'Bezahlen Sie mit Geld ___ mit Kuchen?',options:['oder','aber','woher','wer'],a:0,en:'Do you pay with money or with cake? (polite)',hu:'Pénzzel fizet, vagy süteménnyel? (magázva)',why:{en:'one of two: oder',hu:'kettő közül az egyik: oder'}},
{de:'Anna trinkt Kaffee, ___ Tom trinkt auch Kaffee.',options:['oder','und','wie','wo'],a:1,en:'Anna drinks coffee, and Tom drinks coffee, too.',hu:'Anna kávét iszik, és Tom is kávét iszik.',why:{en:'auch means “too”: und',hu:'auch: is, tehát und'}},
{de:'Die Wohnung hat ein Bad, ___ sie hat keine Küche.',options:['wo','wie','aber','oder'],a:2,en:'The flat has a bathroom, but it has no kitchen.',hu:'A lakásban van fürdő, de nincs konyha.',why:{en:'yes, then no: aber',hu:'egy igen, aztán egy nem: aber'}},
{de:'___ kostet der Saft? – Zwei Euro.',options:['Wer','Was','Wo','Wie'],a:1,en:'How much is the juice? – Two euros.',hu:'Mennyibe kerül a gyümölcslé? – Két euró.',why:{en:'the price question starts with was',hu:'az ár kérdése: was'}}
],
connect:[
{x:'Ich nehme einen Kaffee.',y:'Ich nehme ein Eis.',use:'und',de:'Ich nehme einen Kaffee und ein Eis.',ok:['Ich nehme ein Eis und einen Kaffee.','Ich nehme einen Kaffee, und ich nehme ein Eis.'],en:'I’ll have a coffee and an ice cream.',hu:'Egy kávét és egy fagyit kérek.'},
{x:'Möchten Sie Wasser?',y:'Möchten Sie Saft?',use:'oder',de:'Möchten Sie Wasser oder Saft?',ok:['Möchten Sie Saft oder Wasser?'],en:'Would you like water or juice? (polite)',hu:'Vizet szeretne, vagy gyümölcslevet? (magázva)'},
{x:'Ich habe Hunger.',y:'Ich habe kein Brot.',use:'aber',de:'Ich habe Hunger, aber ich habe kein Brot.',ok:['Ich habe Hunger, aber kein Brot.'],en:'I’m hungry, but I have no bread.',hu:'Éhes vagyok, de nincs kenyerem.'},
{x:'Das Café ist klein.',y:'Das Café ist schön.',use:'aber',de:'Das Café ist klein, aber schön.',ok:['Das Café ist klein, aber es ist schön.','Das Café ist klein, aber das Café ist schön.'],en:'The café is small but nice.',hu:'A kávézó kicsi, de szép.'},
{x:'Tom hat einen Herd.',y:'Tom hat keinen Kühlschrank.',use:'aber',de:'Tom hat einen Herd, aber keinen Kühlschrank.',ok:['Tom hat einen Herd, aber er hat keinen Kühlschrank.','Tom hat keinen Kühlschrank, aber er hat einen Herd.','Tom hat keinen Kühlschrank, aber einen Herd.'],en:'Tom has a stove but no fridge.',hu:'Tomnak van tűzhelye, de nincs hűtője.'},
{x:'Trinkst du Milch?',y:'Trinkst du keine Milch?',use:'oder',de:'Trinkst du Milch oder trinkst du keine Milch?',ok:['Trinkst du Milch oder keine Milch?','Trinkst du Milch oder nicht?'],en:'Do you drink milk, or don’t you drink milk?',hu:'Iszol tejet, vagy nem iszol tejet?'},
{x:'Der Kellner bringt die Rechnung.',y:'Der Gast bezahlt.',use:'und',de:'Der Kellner bringt die Rechnung, und der Gast bezahlt.',ok:['Der Kellner bringt die Rechnung und der Gast bezahlt.'],en:'The waiter brings the bill, and the customer pays.',hu:'A pincér hozza a számlát, és a vendég fizet.'},
{x:'Ich möchte ein Stück Kuchen.',y:'Ich möchte keine Sahne.',use:'aber',de:'Ich möchte ein Stück Kuchen, aber keine Sahne.',ok:['Ich möchte ein Stück Kuchen, aber ich möchte keine Sahne.'],en:'I’d like a piece of cake, but no cream.',hu:'Egy szelet süteményt szeretnék, de tejszínhab nélkül.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'A coffee, please.',hu:'Egy kávét kérek.',de:'Einen Kaffee, bitte.',ok:['Ich [möchte/nehme] einen Kaffee, bitte.','Ich hätte gern einen Kaffee, bitte.']},
{en:'I’m hungry.',hu:'Éhes vagyok.',de:'Ich habe Hunger.',ok:['Ich bin hungrig.']},
{en:'I have no time.',hu:'Nincs időm.',de:'Ich habe keine Zeit.'},
{en:'How much is that?',hu:'Mennyibe kerül ez?',de:'Was kostet das?',ok:['Wie viel kostet das?']},
{en:'The bill, please!',hu:'A számlát, kérem!',de:'Die Rechnung, bitte!',ok:['Zahlen, bitte!','Ich möchte bezahlen, bitte.','Ich möchte zahlen, bitte.']},
{en:'Would you like an ice cream?',hu:'Szeretnél egy fagyit?',de:'Möchtest du ein Eis?',ok:['[Möchten Sie/Möchtest du/Willst du] ein Eis?']},
{en:'I’ll have the water without ice.',hu:'Jég nélkül kérem a vizet.',de:'Ich nehme das Wasser ohne Eis.',ok:['Ich möchte das Wasser ohne Eis.']},
{en:'That’s not my suitcase.',hu:'Ez nem az én bőröndöm.',de:'Das ist nicht mein Koffer.'},
{en:'We have no fridge.',hu:'Nincs hűtőnk.',de:'Wir haben keinen Kühlschrank.'},
{en:'To take away, please.',hu:'Elvitelre kérem.',de:'Zum Mitnehmen, bitte.',ok:['Ich möchte es mitnehmen, bitte.','Bitte zum Mitnehmen.']},
{en:'The cake is delicious.',hu:'Finom a sütemény.',de:'Der Kuchen ist lecker.',ok:['Der Kuchen [ist/schmeckt] [sehr/] [lecker/gut].']},
{en:'She doesn’t drink coffee.',hu:'Nem iszik kávét. (nő)',de:'Sie trinkt keinen Kaffee.'}
],
fromStory:[
{en:'With or without a stove?',hu:'Tűzhellyel vagy anélkül?',de:'Mit oder ohne Herd?'},
{en:'He never laughs.',hu:'Sosem nevet. (férfi)',de:'Er lacht nie.',ok:['Er lacht nie']},
{en:'I already have a coffee.',hu:'Már van egy kávém.',de:'Ich habe schon einen Kaffee.'},
{en:'I’d like to take it away (the kitchen)',hu:'El szeretném vinni (a konyhát)',de:'Ich möchte sie mitnehmen'},
{en:'I don’t have much money',hu:'Nincs sok pénzem',de:'Ich habe nicht viel Geld'},
{en:'Then pay with cake (polite)',hu:'Akkor fizessen süteménnyel (magázva)',de:'Dann bezahlen Sie mit Kuchen'}
],

/* ---------- Talk ---------- */
talk:{de:'Du bist im Café. Was möchtest du? Bestell etwas, frag nach dem Preis und bezahl!',en:'You’re in a café. What would you like? Order something, ask the price and pay!',hu:'Egy kávézóban vagy. Mit szeretnél? Rendelj, kérdezd meg az árat, és fizess!',
steps:[
{name:{en:'Say hello and order',hu:'Köszönj, és rendelj'},say:['Guten Tag! Ich möchte einen / eine / ein …','Ich nehme …, bitte.']},
{name:{en:'How would you like it?',hu:'Hogy szeretnéd?'},say:['Mit … , aber ohne …','Zum Mitnehmen, bitte.']},
{name:{en:'Something you don’t want',hu:'Valami, amit nem kérsz'},say:['Nein danke, ich möchte keinen / keine / kein …','Ich habe keinen Hunger.']},
{name:{en:'Pay',hu:'Fizess'},say:['Was kostet das?','Die Rechnung, bitte!','Ich bezahle mit …']}],
words:['ich möchte','nehmen','und','oder','aber','mit','ohne','kein','mitnehmen','bezahlen mit'],
model:'Guten Tag! Ich habe Hunger und Durst. Ich möchte einen Kaffee mit Milch, aber ohne Zucker, bitte. Was kostet der Kuchen? Vier Euro? Gut, ich nehme ein Stück mit viel Sahne. Nein danke, ich möchte kein Eis. Es ist heute so kalt. Und ich nehme noch einen Saft für meine Tochter. Den Saft möchte ich mitnehmen. Der Kuchen ist sehr lecker! Die Rechnung, bitte! Ich bezahle mit Geld, nicht mit Kuchen.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'At a kiosk in front of the station.',hu:'Egy büfénél az állomás előtt.'},lines:[
{who:'Anna',de:'Hallo! Einen Kaffee mit Milch, bitte. Zum Mitnehmen.',en:'Hello! A coffee with milk, please. To take away.',hu:'Jó napot! Egy tejes kávét kérek. Elvitelre.'},
{who:'Verkäufer',de:'Gern. Klein oder groß?',en:'Of course. Small or large?',hu:'Szívesen. Kicsit vagy nagyot?'},
{who:'Anna',de:'Groß, bitte. Was kostet das?',en:'Large, please. How much is that?',hu:'Nagyot kérek. Mennyi lesz?'},
{who:'Verkäufer',de:'Drei Euro vierzig. Möchten Sie auch einen Kuchen? Er ist sehr lecker.',en:'Three euros forty. Would you like a cake, too? It’s delicious. (polite)',hu:'Három negyven. Süteményt is szeretne? Nagyon finom. (magázva)'},
{who:'Anna',de:'Nein danke, ich habe nur vier Euro.',en:'No, thank you, I only have four euros.',hu:'Nem, köszönöm, csak négy euróm van.'},
{who:'Verkäufer',de:'Dann bekommen Sie ein kleines Stück ohne Geld. Ich backe zu viel!',en:'Then you’ll get a small piece without money. I bake too much! (polite)',hu:'Akkor kap egy kis szeletet pénz nélkül. Túl sokat sütök! (magázva)'}],
questions:[
{q:'Was möchte Anna?',en:'What would Anna like?',hu:'Mit szeretne Anna?',options:['Einen Kaffee ohne Milch','Einen Kaffee mit Milch','Ein Glas Milch'],a:1},
{q:'Was kostet der Kaffee?',en:'How much is the coffee?',hu:'Mennyibe kerül a kávé?',options:['3,40 Euro','4,30 Euro','4 Euro'],a:0},
{q:'Wie viel Geld hat Anna?',en:'How much money does Anna have?',hu:'Mennyi pénze van Annának?',options:['Drei Euro','Zwanzig Euro','Vier Euro'],a:2},
{q:'Was bekommt Anna auch?',en:'What does Anna get, too?',hu:'Mit kap még Anna?',options:['Einen Saft','Vier Euro','Ein Stück Kuchen'],a:2}]},
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'In a supermarket.',hu:'Egy szupermarketben.'},lines:[
{who:'Ansage',de:'Liebe Kunden! Haben Sie Hunger? Heute kostet die Pizza nur zwei Euro neunzig. Das Eis mit Schokolade kostet einen Euro zwanzig, und der Saft kostet nur neunundneunzig Cent. Haben Sie kein Geld? Dann bezahlen Sie mit Karte. Haben Sie keine Karte? Dann haben wir ein Problem. Guten Appetit!',en:'Dear customers! Are you hungry? Today the pizza costs only two euros ninety. The ice cream with chocolate costs one euro twenty, and the juice costs only ninety-nine cents. No money? Then pay by card. No card? Then we have a problem. Enjoy your meal! (polite)',hu:'Kedves vásárlóink! Éhesek? Ma a pizza csak kettő kilencven. A csokoládés fagylalt egy húsz, a gyümölcslé pedig csak kilencvenkilenc cent. Nincs Önnél pénz? Akkor fizessen kártyával. Nincs kártyája? Akkor van egy problémánk. Jó étvágyat! (magázva)'}],
questions:[
{q:'Was kostet die Pizza?',en:'How much is the pizza?',hu:'Mennyibe kerül a pizza?',options:['2,90 Euro','1,20 Euro','9,20 Euro'],a:0},
{q:'Was kostet 99 Cent?',en:'What costs 99 cents?',hu:'Mi kerül 99 centbe?',options:['Das Eis','Der Saft','Die Schokolade'],a:1},
{q:'Wie bezahlt man ohne Geld?',en:'How do you pay without money?',hu:'Hogyan fizet, akinek nincs pénze?',options:['Mit einem Zettel','Mit Kuchen','Mit Karte'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Ben calls his mother.',hu:'Ben felhívja az anyját.'},lines:[
{who:'Ben',de:'Hallo Mama, hier ist Ben! Meine Wohnung ist wunderbar. Ich habe ein Bett, einen Tisch und ein Bad. Aber ich habe keine Küche, und ich habe immer Hunger.',en:'Hello Mum, this is Ben! My flat is wonderful. I have a bed, a table and a bathroom. But I have no kitchen, and I’m always hungry.',hu:'Szia, anya, itt Ben! Csodás a lakásom. Van egy ágyam, egy asztalom és egy fürdőszobám. De nincs konyhám, és mindig éhes vagyok.'},
{who:'Ben',de:'Hast du vielleicht noch den alten Kühlschrank? Und einen Herd? Nein? Dann komme ich am Sonntag zum Essen. Und am Montag auch. Tschüss!',en:'Do you still have the old fridge, by any chance? And a stove? No? Then I’ll come for lunch on Sunday. And on Monday, too. Bye!',hu:'Megvan még esetleg a régi hűtő? És egy tűzhely? Nincs? Akkor vasárnap nálad ebédelek. És hétfőn is. Szia!'}],
questions:[
{q:'Was hat Ben nicht?',en:'What doesn’t Ben have?',hu:'Mije nincs Bennek?',options:['Ein Bad','Eine Küche','Ein Bett'],a:1},
{q:'Was möchte Ben von seiner Mutter?',en:'What would Ben like from his mother?',hu:'Mit szeretne Ben az anyjától?',options:['Einen Kühlschrank','Einen Koffer','Eine Rechnung'],a:0},
{q:'Wann kommt Ben?',en:'When is Ben coming?',hu:'Mikor jön Ben?',options:['Heute','Am Samstag','Am Sonntag und am Montag'],a:2}]}
],
dictation:[
{de:'Ich möchte ein Wasser ohne Eis.',en:'I’d like a water without ice.',hu:'Egy vizet szeretnék jég nélkül.'},
{de:'Das macht acht Euro fünfzig, bitte.',en:'That’s eight euros fifty, please.',hu:'Nyolc ötven lesz.'},
{de:'Der Kellner bringt einen Saft und eine Rechnung.',en:'The waiter brings a juice and a bill.',hu:'A pincér hoz egy gyümölcslevet és egy számlát.'},
{de:'Haben Sie auch Kuchen ohne Schokolade?',en:'Do you also have cake without chocolate? (polite)',hu:'Van süteményük csokoládé nélkül is? (magázva)'},
{de:'Meine Küche ist klein, aber sie hat einen Herd.',en:'My kitchen is small, but it has a stove.',hu:'A konyhám kicsi, de van benne tűzhely.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Write about your favourite café: what do you have there, and what does it cost?',hu:'Írj a kedvenc kávézódról: mit kérsz ott, és mennyibe kerül?'},words:['das Café','der Kellner','der Kaffee','nehmen','der Kuchen','der Euro'],model:'Mein Café ist klein und schön. Der Kellner heißt Marco, und er lacht immer. Ich nehme dort einen Kaffee und ein Stück Kuchen. Das macht fünf Euro. Der Kaffee ist gut, aber der Kuchen ist sehr gut.'},
{task:{en:'What do you have in your kitchen, and what is missing?',hu:'Mi van a konyhádban, és mi nincs?'},words:['die Küche','der Herd','der Kühlschrank','kein','die Milch','nur'],model:'Meine Küche ist klein. Ich habe einen Herd und einen Kühlschrank. Der Kühlschrank ist alt und laut. Heute ist er leer: Ich habe keine Milch und kein Brot. Ich habe nur ein Ei und viel Schokolade.'},
{task:{en:'You’re at work and you’re hungry. Write a message to a friend.',hu:'Dolgozol, és éhes vagy. Írj üzenetet egy barátodnak!'},words:['Hunger haben','Durst haben','mitnehmen','ich möchte','der Saft','das Geld'],model:'Hallo Eva! Ich habe Hunger und Durst, aber ich habe kein Geld. Kommst du heute ins Café? Ich möchte einen Saft trinken und einen Kuchen mitnehmen. Danke, danke, danke! Dein Tom'}
]
});
