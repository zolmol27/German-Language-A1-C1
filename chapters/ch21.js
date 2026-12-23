/* ==========================================================================
   Chapter 21, level B1: Der falsche Koffer (The wrong suitcase)
   Grammar: Perfekt or Präteritum; weil and da with the verb at the end; denn,
   deshalb, nämlich with the verb second; verbs with a fixed preposition.
   Listening: a station announcement, a voicemail, a radio item, a conversation.
   Content only; the page is ch21.html, the engine ../shared/workbook.js.
   This chapter is the reference for the format of all the others.
   ========================================================================== */
Workbook.chapter({
id:'ch21',n:21,level:'B1',
title:'Der falsche Koffer',
titles:{en:'The wrong suitcase',hu:'A rossz bőrönd'},
blurb:{en:'Nora arrives in a new city and opens her suitcase. Fifteen white shirts, a strange umbrella and a note: none of it is hers.',hu:'Nora megérkezik egy új városba, és kinyitja a bőröndjét. Tizenöt fehér ing, egy furcsa esernyő és egy cédula: egyik sem az övé.'},
names:['Nora','Regenfurt','Hannover','Wien'],

/* ---------- Story ---------- */
pages:
[
["Nora kam mit zwei Stunden Verspätung in Regenfurt an. Sie hatte den Anschluss in Hannover verpasst, lange auf den nächsten Zug gewartet und war dann eingeschlafen. Als sie die Durchsage hörte, stand der Zug schon im Bahnhof. Sie nahm einen blauen Koffer, sprang auf den Bahnsteig, und hinter ihr ging die Tür zu.",
"Es regnete. Nora kannte hier noch niemanden, denn sie wollte in dieser Stadt [ein neues Leben anfangen|start a new life|új életet kezdeni]. Außer ihr war nur eine Taube da, und auch die sah müde aus.",
"In der Pension legte sie den Koffer aufs Bett. Sie war erschöpft und wollte nur noch ihren Schlafanzug anziehen. Da der Schlüssel nicht passte, zog sie einmal kräftig am Schloss. Es ging sofort auf.",
"Im Koffer lag kein Schlafanzug. Dort lagen fünfzehn weiße Hemden, alle frisch gebügelt. Darunter fand sie einen alten Regenschirm. Der Griff war aus Holz und sah aus wie der Kopf eines Kranichs. Daran hing ein Zettel: „Nur bei Sonne öffnen! K.“",
"Nora setzte sich auf den Boden. Sie ärgerte sich über sich selbst, weil sie im Zug nicht genau hingesehen hatte. Dann dachte sie an ihren eigenen Koffer: an ihre Zeugnisse, an die warmen Socken und vor allem an Omas Apfelkuchen.",
"Um halb zwölf rief sie das Fundbüro an. „Guten Abend, ich habe im Zug mein Gepäck verwechselt“, sagte sie. „Jetzt habe ich fünfzehn Hemden, aber keinen Schlafanzug.“",
"„Dann sind Sie das!“, rief die Frau am Telefon. „Ein Herr hat nämlich vor zehn Minuten nach seinen Hemden gefragt. Er war sehr aufgeregt, weil er sie morgen früh braucht. Können Sie um sieben am Bahnhof sein?“",
"Nora legte auf und las noch einmal den Zettel. Wer war K.? Und warum durfte man einen Regenschirm nur bei Sonne öffnen?"],
["Am nächsten Morgen stand Nora pünktlich vor dem Fundbüro. Dort warteten schon fünfzehn Männer. Sie trugen schwarze Hosen, schwarze Schuhe und bunte T-Shirts. Auf einem stand: „Bester Opa der Welt“.",
"„Wir gehören zu einem Chor“, erklärte ein Mann mit grauem Bart. In der Hand hielt er Noras Koffer. „Um acht singen wir im Radio. Deshalb brauchen wir die Hemden so dringend.“",
"„Aber im Radio sieht Sie doch niemand!“",
"„Das stimmt“, sagte der Mann ernst. „Aber ohne weiße Hemden singen wir falsch.“",
"Nora entschuldigte sich für das Chaos. „Ich bin zu spät aufgewacht und habe einfach den ersten blauen Koffer genommen.“",
"„Wir müssen uns auch entschuldigen“, sagte der Mann leise, „nämlich für den Apfelkuchen. Wir haben erst im Hotel gemerkt, dass der Koffer uns nicht gehört. Aber da war der Kuchen schon weg.“",
"Nora freute sich so sehr über ihre Socken, dass sie den Kuchen sofort vergaß. „Und der Regenschirm? Wer ist K.?“",
"Der Mann [zuckte mit den Schultern|shrugged|vállat vont]. „Der Schirm war schon drin, als ich den Koffer auf dem Flohmarkt gekauft habe. An den Verkäufer erinnere ich mich leider nicht mehr. Behalten Sie den Schirm, als Dank!“",
"Dann zogen sich fünfzehn Männer mitten im Bahnhof um. Und weil sie noch ein bisschen Zeit hatten, sangen sie ein Lied nur für Nora. Sogar die Taube blieb stehen.",
"Als Nora aus dem Bahnhof kam, regnete es natürlich. Sie dachte an den Zettel, aber sie war neugierig, und ihre Haare waren schon nass. Also öffnete sie den Schirm. Innen war ein Himmel gemalt, hellblau mit kleinen weißen Wolken.",
"Zehn Minuten später blieb ein Mädchen vor ihr stehen. „Mama“, flüsterte es, „die Frau hat den Himmel im Gesicht!“ Nora schaute in ein Schaufenster. Ihre Nase war hellblau, und auf ihrer Stirn saß eine Wolke. Die Farbe war nämlich nicht wasserfest.",
"Nora lachte so laut, dass sich die Leute umdrehten. In einer neuen Stadt muss man auffallen, dachte sie. Das hatte sie schon geschafft."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Nora":["Nora","Nora"],"Noras":["Nora’s","Nora … -ja"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"Hannover":["Hanover","Hannover"],
"Verspätung":["delay","késés"],"Anschluss":["connection, connecting train","csatlakozás"],"verpasst":["missed","lekéste"],"Zug":["train","vonat"],"gewartet":["waited","várt"],
"eingeschlafen":["fallen asleep","elaludt"],"Durchsage":["announcement","bemondás"],"Bahnhof":["station","pályaudvar"],"Koffer":["suitcase","bőrönd"],"sprang":["jumped","ugrott"],
"Bahnsteig":["platform","peron"],"regnete":["was raining","esett az eső"],"Außer":["except for, besides","rajta kívül"],"Taube":["pigeon","galamb"],"müde":["tired","fáradt"],
"Pension":["guesthouse","panzió"],"aufs":["onto the","a …-ra, -re"],"Bett":["bed","ágy"],"erschöpft":["exhausted","kimerült"],"Schlafanzug":["pyjamas","pizsama"],"anziehen":["to put on","felvenni"],
"Schlüssel":["key","kulcs"],"passte":["fitted","illett bele"],"zog":["pulled","húzott"],"kräftig":["hard, with strength","erősen"],"Schloss":["lock","zár"],
"lagen":["lay, were","feküdtek, voltak"],"fünfzehn":["fifteen","tizenöt"],"Hemden":["shirts","ingek"],"frisch":["freshly","frissen"],"gebügelt":["ironed","vasalt"],
"Darunter":["underneath","alattuk"],"Regenschirm":["umbrella","esernyő"],"Griff":["handle","fogantyú"],"Holz":["wood","fa (anyag)"],"Kranichs":["of a crane (the bird)","daru (madár) … -ja"],
"Daran":["on it","rajta"],"hing":["hung, was hanging","lógott"],"Zettel":["note, slip of paper","cédula"],"Sonne":["sun(shine)","napsütés"],"öffnen":["to open","kinyitni"],"K":["K. (an initial)","K. (kezdőbetű)"],
"Boden":["floor","padló"],"ärgerte":["(sich ärgern über) was annoyed","(sich ärgern über) bosszankodott"],"hingesehen":["looked (closely)","odanézett"],
"Zeugnisse":["certificates","bizonyítványok"],"warmen":["warm","meleg"],"Socken":["socks","zokni"],"Omas":["Grandma’s","nagymama … -ja"],"Apfelkuchen":["apple cake","almás sütemény"],
"Fundbüro":["lost property office","talált tárgyak osztálya"],"Gepäck":["luggage","poggyász"],"verwechselt":["mixed up","összecserélt"],"nämlich":["you see (gives the reason)","ugyanis"],
"aufgeregt":["nervous, excited","izgatott"],"früh":["early","korán"],"pünktlich":["on time","pontosan"],"warteten":["were waiting","vártak"],"trugen":["wore","viseltek"],"Hosen":["trousers","nadrágok"],
"Schuhe":["shoes","cipők"],"bunte":["colourful","színes"],"T-Shirts":["T-shirts","pólók"],"Bester":["best","legjobb"],"Opa":["grandpa","nagypapa"],"gehören":["(gehören zu) to belong to, be part of","(gehören zu) tartozni vhová"],
"Chor":["choir","kórus"],"erklärte":["explained","magyarázta"],"grauem":["grey","ősz, szürke"],"Bart":["beard","szakáll"],"singen":["(to) sing","énekelni, éneklünk"],"Radio":["radio","rádió"],
"dringend":["urgently","sürgősen"],"stimmt":["(das stimmt) that’s true","(das stimmt) ez igaz"],"ernst":["seriously","komolyan"],"entschuldigte":["(sich entschuldigen für) apologised","(sich entschuldigen für) bocsánatot kért"],
"Chaos":["chaos, mess","káosz, zűrzavar"],"spät":["late","későn"],"aufgewacht":["woken up","felébredt"],"entschuldigen":["(sich entschuldigen für) to apologise","(sich entschuldigen für) bocsánatot kérni"],
"Hotel":["hotel","szálloda"],"gemerkt":["noticed","észrevett"],"Kuchen":["cake","sütemény"],"freute":["(sich freuen über) was happy about","(sich freuen über) örült"],"vergaß":["forgot","elfelejtette"],
"Schirm":["umbrella","ernyő"],"drin":["inside","benne"],"Flohmarkt":["flea market","bolhapiac"],"gekauft":["bought","vett, vásárolt"],"Verkäufer":["seller","eladó"],"erinnere":["(sich erinnern an) remember","(sich erinnern an) emlékszem"],
"Behalten":["keep (behalten Sie: polite)","tartsa meg (behalten Sie: magázva)"],"Dank":["(als Dank) as a thank-you","(als Dank) köszönetképpen"],"zogen":["(zogen sich um) got changed","(zogen sich um) átöltöztek"],
"mitten":["right in the middle","a kellős közepén"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"sangen":["sang","énekeltek"],"Lied":["song","dal"],"Sogar":["even","még … is, sőt"],
"neugierig":["curious","kíváncsi"],"Haare":["hair","haj"],"nass":["wet","vizes"],"öffnete":["opened","kinyitotta"],"Innen":["on the inside","belül"],"Himmel":["sky","ég, égbolt"],"gemalt":["painted","festve"],
"hellblau":["light blue","világoskék"],"Wolken":["clouds","felhők"],"später":["later","később"],"Mädchen":["girl","kislány"],"Mama":["Mum","anya"],"flüsterte":["whispered","suttogta"],"Gesicht":["face","arc"],
"schaute":["looked","nézett"],"Schaufenster":["shop window","kirakat"],"Nase":["nose","orr"],"Stirn":["forehead","homlok"],"Wolke":["cloud","felhő"],"Farbe":["paint, colour","festék, szín"],
"wasserfest":["waterproof","vízálló"],"umdrehten":["(sich umdrehten) turned round","(sich umdrehten) megfordultak"],"auffallen":["to stand out, be noticed","feltűnni"],"geschafft":["managed, done","sikerült neki"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Arriving',hu:'Megérkezés'},words:[
{de:'der Bahnsteig',en:'the platform',hu:'peron'},
{de:'die Verspätung',en:'the delay',hu:'késés'},
{de:'der Anschluss',en:'the connection (train)',hu:'csatlakozás (vonat)'},
{de:'die Durchsage',en:'the announcement',hu:'bemondás (hangosbemondó)'},
{de:'das Gepäck',en:'the luggage',hu:'poggyász'},
{de:'das Fundbüro',en:'the lost property office',hu:'talált tárgyak osztálya'},
{de:'die Pension',en:'the guesthouse',hu:'panzió'},
{de:'das Schaufenster',en:'the shop window',hu:'kirakat'}]},
{name:{en:'In the suitcase',hu:'A bőröndben'},words:[
{de:'der Koffer',en:'the suitcase',hu:'bőrönd'},
{de:'das Hemd',en:'the shirt',hu:'ing',forms:['Hemden']},
{de:'der Schlafanzug',en:'the pyjamas',hu:'pizsama'},
{de:'der Regenschirm',en:'the umbrella',hu:'esernyő',ok:['der Schirm']},
{de:'der Griff',en:'the handle',hu:'fogantyú'},
{de:'der Zettel',en:'the note, slip of paper',hu:'cédula'},
{de:'das Schloss',en:'the lock',hu:'zár',note:{en:'das Schloss is also a castle.',hu:'A das Schloss kastélyt is jelent.'}},
{de:'das Zeugnis',en:'the certificate, school report',hu:'bizonyítvány',forms:['Zeugnisse']}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'warten auf',en:'to wait for',hu:'várni valakire',c:'Akk',forms:['wartete','warteten','gewartet','warte']},
{de:'denken an',en:'to think of',hu:'gondolni valakire',c:'Akk',forms:['dachte','gedacht'],note:{en:'Not „über“: that is nachdenken über, to think about, to consider.',hu:'Nem „über”: az a nachdenken über, vagyis gondolkodni valamin.'}},
{de:'sich erinnern an',en:'to remember',hu:'emlékezni valakire',c:'Akk',forms:['erinnere','erinnert']},
{de:'sich entschuldigen für',en:'to apologise for',hu:'bocsánatot kérni valamiért',c:'Akk',forms:['entschuldigte','entschuldigt']},
{de:'sich ärgern über',en:'to be annoyed about',hu:'bosszankodni valamin',c:'Akk',forms:['ärgerte','geärgert']},
{de:'fragen nach',en:'to ask for, ask about',hu:'érdeklődni valami után',c:'Dat',forms:['fragte','gefragt']},
{de:'gehören zu',en:'to belong to, be part of',hu:'tartozni valahová',c:'Dat',note:{en:'Being part of a group: gehören zu. Owning something: Der Koffer gehört mir, without zu.',hu:'Egy csoport tagja: gehören zu. Valakinek a tulajdona: Der Koffer gehört mir, zu nélkül.'}},
{de:'sich freuen über',en:'to be happy about',hu:'örülni valaminek',c:'Akk',forms:['freute','gefreut'],note:{en:'über: it is already here. auf: it is still to come (Ich freue mich auf den Urlaub).',hu:'über: már itt van. auf: még csak lesz (Ich freue mich auf den Urlaub).'}}]},
{name:{en:'What happens on the way',hu:'Ami útközben történik'},words:[
{de:'verpassen',en:'to miss (a train)',hu:'lekésni',forms:['verpasst']},
{de:'verwechseln',en:'to mix up, confuse',hu:'összecserélni',forms:['verwechselt']},
{de:'einschlafen',en:'to fall asleep',hu:'elaludni',sep:'ein',forms:['eingeschlafen','schlief ein']},
{de:'aufwachen',en:'to wake up',hu:'felébredni',sep:'auf',forms:['aufgewacht']},
{de:'auflegen',en:'to hang up (the phone)',hu:'letenni a telefont',sep:'auf',forms:['legte auf','aufgelegt']},
{de:'merken',en:'to notice',hu:'észrevenni',ok:['bemerken'],forms:['gemerkt']},
{de:'behalten',en:'to keep',hu:'megtartani',forms:['behält','behielt']},
{de:'sich umziehen',en:'to get changed',hu:'átöltözni',sep:'um',forms:['zogen sich … um','umgezogen'],note:{en:'umziehen without sich means to move house.',hu:'Az umziehen sich nélkül költözést jelent.'}}]},
{name:{en:'How it was, and why',hu:'Milyen volt, és miért'},words:[
{de:'erschöpft',en:'exhausted',hu:'kimerült'},
{de:'neugierig',en:'curious',hu:'kíváncsi'},
{de:'aufgeregt',en:'excited, nervous',hu:'izgatott'},
{de:'pünktlich',en:'on time, punctual',hu:'pontos (idő)'},
{de:'wasserfest',en:'waterproof',hu:'vízálló'},
{de:'nämlich',en:'you see (giving a reason)',hu:'ugyanis'},
{de:'vor allem',en:'above all',hu:'mindenekelőtt'},
{de:'sogar',en:'even',hu:'sőt, még … is'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Perfekt or Präteritum in one story',hu:'Perfekt vagy Präteritum egy történetben'},
targets:['kam','regnete','dachte sie','ich habe im Zug mein Gepäck verwechselt','ich bin zu spät aufgewacht','wir haben erst im Hotel gemerkt'],
text:{en:'Both mean the same past. When you speak, use the Perfekt: Ich habe gewartet. When you write a story, use the Präteritum: Sie wartete. A few verbs prefer the Präteritum even when you speak: war, hatte, es gab, and können, müssen, wollen. In the Perfekt, sein goes with movement from A to B and with a change (einschlafen, aufwachen), and also with bleiben.',hu:'Mindkettő ugyanazt a múltat jelenti. Beszédben a Perfekt a szokásos: Ich habe gewartet. Írott történetben a Präteritum: Sie wartete. Néhány ige beszédben is inkább Präteritumban áll: war, hatte, es gab, valamint können, müssen, wollen. A Perfektben sein áll a helyváltoztatással és az állapotváltozással (einschlafen, aufwachen), és a bleiben igével is.'},
table:[['','Du sprichst: Perfekt','Du schreibst: Präteritum'],['warten','ich *habe* gewartet','ich wartete'],['verpassen','ich *habe* verpasst','ich verpasste'],['kommen','ich *bin* gekommen','ich kam'],['einschlafen','ich *bin* eingeschlafen','ich schlief ein'],['sein, haben','','ich *war*, ich *hatte* (immer)']],
examples:[{de:'Ich habe im Zug mein Gepäck verwechselt.',en:'I mixed up my luggage on the train.',hu:'A vonaton összecseréltem a poggyászomat.'},{de:'Bist du schon wieder eingeschlafen?',en:'Did you fall asleep again?',hu:'Már megint elaludtál?'},{de:'Der Zug war voll, und es gab keinen Kaffee.',en:'The train was full and there was no coffee.',hu:'A vonat tele volt, és nem volt kávé.'},{de:'Sie öffnete den Koffer und erschrak.',en:'She opened the suitcase and got a fright.',hu:'Kinyitotta a bőröndöt, és megijedt.'}],
drill:[{en:'I fell asleep at the station.',hu:'Elaludtam az állomáson.',de:'Ich ___ am Bahnhof eingeschlafen.',a:'bin',tip:{en:'Falling asleep is a change, so the helper is sein.',hu:'Az elalvás állapotváltozás, ezért sein a segédige.'}},
{en:'Did you miss the train?',hu:'Lekésted a vonatot?',de:'Hast du den Zug ___?',a:'verpasst',tip:{en:'Verbs with ver- have no ge-.',hu:'A ver- kezdetű igék nem kapnak ge- előtagot.'}},
{en:'We waited for a long time.',hu:'Sokáig vártunk.',de:'Wir ___ lange gewartet.',a:'haben',ok:['hatten']},
{en:'When I arrived, nobody was there.',hu:'Amikor megérkeztem, senki sem volt ott.',de:'Als ich ankam, ___ niemand da.',a:'war',tip:{en:'sein: Präteritum, also when you speak.',hu:'sein: beszédben is Präteritum.'}},
{en:'How long did you stay in Berlin?',hu:'Meddig maradtál Berlinben?',de:'Wie lange ___ du in Berlin geblieben?',a:'bist',tip:{en:'bleiben goes with sein.',hu:'A bleiben sein segédigét kap.'}}]},
{title:{en:'weil and da: the verb goes to the end',hu:'weil és da: az ige a végére kerül'},
targets:['weil sie im Zug nicht genau hingesehen hatte','weil er sie morgen früh braucht','da der Schlüssel nicht passte','weil sie noch ein bisschen Zeit hatten'],
text:{en:'weil and da both give the reason, and both send the verb to the end of their part. weil is the normal word. da is a little more formal and likes to come first: the reason is already known. If the reason comes first, the main part starts with its verb: Weil es regnet, bleibe ich hier.',hu:'A weil és a da is az okot adja meg, és mindkettő a mellékmondat végére küldi az igét. A weil a hétköznapi szó. A da kicsit hivatalosabb, és szívesen áll elöl: az ok már ismert. Ha az ok áll elöl, a főmondat az igével kezdődik: Weil es regnet, bleibe ich hier.'},
table:[['','','','das Verb'],['Ich nehme ein Taxi,','*weil*','mein Koffer schwer','*ist*.'],['Ich nehme ein Taxi,','*weil*','ich den Bus','*verpasst habe*.'],['*Da* der Schlüssel nicht','*passt*,','','*rufe* ich an.']],
examples:[{de:'Sie ist erschöpft, weil sie kaum geschlafen hat.',en:'She is exhausted because she hardly slept.',hu:'Kimerült, mert alig aludt.'},{de:'Da das Fundbüro schon zu ist, komme ich morgen wieder.',en:'As the lost property office is already closed, I’ll come back tomorrow.',hu:'Mivel a talált tárgyak osztálya már zárva van, holnap visszajövök.'},{de:'Warum lachst du? Weil du blaue Haare hast!',en:'Why are you laughing? Because you’ve got blue hair!',hu:'Miért nevetsz? Mert kék a hajad!'}],
drill:[{en:'I’m tired because I slept badly.',hu:'Fáradt vagyok, mert rosszul aludtam.',de:'Ich bin müde, weil ich schlecht geschlafen ___.',a:'habe'},
{en:'He’s nervous because he’s singing on the radio today.',hu:'Izgatott, mert ma a rádióban énekel.',de:'Er ist aufgeregt, ___ er heute im Radio singt.',a:'weil',ok:['da']},
{en:'Because the train was late, I missed my connection.',hu:'Mivel késett a vonat, lekéstem a csatlakozást.',de:'Weil der Zug Verspätung hatte, ___ ich den Anschluss verpasst.',a:'habe',tip:{en:'The weil part is position 1, so the verb comes next.',hu:'A weil-es rész az első hely, ezért utána rögtön az ige jön.'}},
{en:'As it was already dark, I took a taxi.',hu:'Mivel már sötét volt, taxiba ültem.',de:'Da es schon dunkel war, ___ ich ein Taxi.',a:'nahm'},
{en:'She came too late because she had taken the wrong bus.',hu:'Túl későn jött, mert rossz buszra szállt.',de:'Sie kam zu spät, weil sie den falschen Bus genommen ___.',a:'hatte',ok:['hat']}]},
{title:{en:'denn, deshalb, nämlich: the verb stays in second place',hu:'denn, deshalb, nämlich: az ige a második helyen marad'},
targets:['denn sie wollte in dieser Stadt','deshalb brauchen wir die Hemden','ein Herr hat nämlich vor zehn Minuten','die Farbe war nämlich nicht wasserfest'],
text:{en:'These three keep normal word order. denn gives the reason and doesn’t count: after it, start a normal sentence. deshalb gives the result and is position 1, so the verb comes right after it. nämlich also gives the reason, but it never comes first: put it after the verb.',hu:'Ez a három megtartja a rendes szórendet. A denn az okot adja meg, és nem számít bele a szórendbe: utána rendes mondat kezdődik. A deshalb a következményt mondja, és ő az első hely, ezért rögtön utána jön az ige. A nämlich szintén okot ad meg, de sosem áll elöl: az ige után a helye.'},
table:[['','','1','2: das Verb',''],['Grund','*denn*','ich','*bin*','müde.'],['Folge','','*deshalb*','*gehe*','ich schlafen.'],['Grund','','Ich','*bin*','*nämlich* müde.']],
examples:[{de:'Ich rufe an, denn ich habe eine Frage.',en:'I’m calling because I have a question.',hu:'Azért hívom, mert van egy kérdésem.'},{de:'Ich habe eine Frage. Deshalb rufe ich an.',en:'I have a question. That’s why I’m calling.',hu:'Van egy kérdésem. Ezért hívom.'},{de:'Ich rufe an. Ich habe nämlich eine Frage.',en:'I’m calling. I have a question, you see.',hu:'Telefonálok. Van ugyanis egy kérdésem.'}],
drill:[{en:'I’m staying at home, because I’m ill.',hu:'Itthon maradok, mert beteg vagyok.',de:'Ich bleibe zu Hause, ___ ich bin krank.',a:'denn',tip:{en:'The verb is in second place, so not weil.',hu:'Az ige a második helyen áll, tehát nem weil.'}},
{en:'My phone is broken. That’s why I’m writing a letter.',hu:'Elromlott a telefonom. Ezért levelet írok.',de:'Mein Handy ist kaputt. ___ schreibe ich einen Brief.',a:'Deshalb',ok:['Deswegen','Darum','Daher']},
{en:'I’m taking a taxi. I have a lot of luggage, you see.',hu:'Taxival megyek. Sok csomagom van ugyanis.',de:'Ich nehme ein Taxi. Ich habe ___ viel Gepäck.',a:'nämlich'},
{en:'The train was full, so I stood the whole time.',hu:'Tele volt a vonat, ezért végig álltam.',de:'Der Zug war voll, deshalb ___ ich die ganze Zeit.',a:'stand'},
{en:'She asks again, because she didn’t understand the announcement.',hu:'Újra megkérdezi, mert nem értette a bemondást.',de:'Sie fragt noch einmal, denn sie ___ die Durchsage nicht verstanden.',a:'hat'}]},
{title:{en:'Verbs with a fixed preposition',hu:'Vonzatos igék'},
targets:['auf den nächsten Zug gewartet','ärgerte sich über sich selbst','dachte sie an ihren eigenen Koffer','nach seinen Hemden gefragt','gehören zu einem Chor','freute sich so sehr über ihre Socken'],
text:{en:'Many German verbs bring their own preposition, and the preposition decides the case. English is no help (to wait for = warten auf), so learn the pair as one word. For a thing, use da- and wo-: Worauf wartest du? Darauf! For a person, keep the preposition: Auf wen wartest du? Auf ihn!',hu:'Sok német igének saját elöljárója van, és az dönti el az esetet. A magyar vonzat csak ritkán segít, ezért a párt egy szóként tanuld. Dolgoknál da- és wo- áll: Worauf wartest du? Darauf! Személynél marad az elöljáró: Auf wen wartest du? Auf ihn!'},
table:[['','+ Akkusativ','','+ Dativ'],['warten','*auf* den Zug','fragen','*nach* dem Weg'],['denken','*an* den Urlaub','gehören','*zu* einem Chor'],['sich erinnern','*an* den Tag','',''],['sich entschuldigen','*für* den Fehler','',''],['sich freuen, sich ärgern','*über* den Brief','','']],
examples:[{de:'Worauf wartest du? Auf besseres Wetter.',en:'What are you waiting for? For better weather.',hu:'Mire vársz? Jobb időre.'},{de:'An wen denkst du gerade?',en:'Who are you thinking of right now?',hu:'Kire gondolsz épp?'},{de:'Ich habe mich sehr über deine Karte gefreut.',en:'I was very happy about your card.',hu:'Nagyon örültem a lapodnak.'},{de:'Daran erinnere ich mich nicht.',en:'I don’t remember that.',hu:'Arra nem emlékszem.'}],
drill:[{en:'I’ve been waiting for you for an hour.',hu:'Már egy órája várok rád.',de:'Ich warte schon eine Stunde ___ dich.',a:'auf'},
{en:'What are you annoyed about?',hu:'Min bosszankodsz?',de:'___ ärgerst du dich?',a:'Worüber',tip:{en:'A thing: wo + r + über.',hu:'Dolog: wo + r + über.'}},
{en:'Do you sometimes think of your school days?',hu:'Szoktál az iskolás éveidre gondolni?',de:'Denkst du manchmal ___ deine Schulzeit?',a:'an'},
{en:'He apologised for being late.',hu:'Bocsánatot kért a késésért.',de:'Er hat sich ___ seine Verspätung entschuldigt.',a:'für'},
{en:'What a nice present! I’m very happy about it.',hu:'Milyen szép ajándék! Nagyon örülök neki.',de:'Was für ein schönes Geschenk! Ich freue mich sehr ___.',a:'darüber'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the lost property office',hu:'A talált tárgyak osztályán'},lines:[
{who:'Mann',de:'Guten Morgen. Ich suche einen grünen Rucksack.',en:'Good morning. I’m looking for a green rucksack.',hu:'Jó reggelt! Egy zöld hátizsákot keresek.'},
{who:'Frau',de:'Wo haben Sie ihn denn verloren?',en:'Where did you lose it? (polite)',hu:'Hol vesztette el?'},
{who:'Mann',de:'Im Zug aus Bremen. Ich bin eingeschlafen und musste dann schnell aussteigen.',en:'On the train from Bremen. I fell asleep and then had to get off quickly.',hu:'A brémai vonaton. Elaludtam, aztán gyorsan le kellett szállnom.'},
{who:'Frau',de:'Und was war in dem Rucksack?',en:'And what was in the rucksack?',hu:'És mi volt a hátizsákban?'},
{who:'Mann',de:'Ein Pullover, ein Buch und ein Käsebrot.',en:'A jumper, a book and a cheese sandwich.',hu:'Egy pulóver, egy könyv és egy sajtos szendvics.'},
{who:'Frau',de:'Den Pullover und das Buch haben wir gefunden.',en:'We found the jumper and the book.',hu:'A pulóvert és a könyvet megtaláltuk.'},
{who:'Mann',de:'Und wo ist das Brot?',en:'And where’s the sandwich?',hu:'És hol a szendvics?'},
{who:'Frau',de:'Tja, mein Kollege hatte Hunger.',en:'Well, my colleague was hungry.',hu:'Hát, a kollégám éhes volt.'}]},
{title:{en:'Is this seat taken?',hu:'Szabad ez a hely?'},lines:[
{who:'Lena',de:'Entschuldigung, ich glaube, das ist mein Platz.',en:'Excuse me, I think that’s my seat.',hu:'Elnézést, azt hiszem, ez az én helyem.'},
{who:'Paul',de:'Wirklich? Ich habe Wagen fünf, Platz zwölf.',en:'Really? I’ve got coach five, seat twelve.',hu:'Tényleg? Nekem az ötös kocsi, tizenkettes hely van meg.'},
{who:'Lena',de:'Ich auch. Aber Moment, wohin fahren Sie denn?',en:'Me too. But wait, where are you going? (polite)',hu:'Nekem is. De várjunk csak, hová utazik?'},
{who:'Paul',de:'Nach Leipzig natürlich.',en:'To Leipzig, of course.',hu:'Természetesen Lipcsébe.'},
{who:'Lena',de:'Dieser Zug fährt aber nach München.',en:'But this train is going to Munich.',hu:'Ez a vonat viszont Münchenbe megy.'},
{who:'Paul',de:'Oh nein! Dann ist es wirklich Ihr Platz.',en:'Oh no! Then it really is your seat. (polite)',hu:'Jaj, ne! Akkor ez tényleg az Ön helye.'}]}
],
sort:[
{title:{en:'haben or sein? How do you say it in the Perfekt?',hu:'haben vagy sein? Hogy mondod Perfektben?'},buckets:['ich habe …','ich bin …'],items:[['einschlafen',1],['warten',0],['ankommen',1],['verpassen',0],['aufwachen',1],['merken',0],['bleiben',1],['verwechseln',0],['sich umziehen',0],['springen',1]]},
{title:{en:'Where does the verb go after this word?',hu:'Hová kerül az ige ez után a szó után?'},buckets:[{en:'second place',hu:'második hely'},{en:'the end',hu:'a végére'}],items:[['weil',1],['denn',0],['deshalb',0],['da (= weil)',1],['obwohl',1],['trotzdem',0],['dass',1],['aber',0],['als',1],['dann',0]]}
],
spot:[
{de:'Ich warte für den Bus.',bad:'für',fix:'Ich warte auf den Bus.',en:'I’m waiting for the bus.',hu:'A buszra várok.',why:{en:'warten always takes auf, whatever English says',hu:'a warten mindig auf vonzattal áll'}},
{de:'Ich bleibe im Bett, weil ich bin krank.',bad:'bin',fix:'Ich bleibe im Bett, weil ich krank bin.',en:'I’m staying in bed because I’m ill.',hu:'Ágyban maradok, mert beteg vagyok.',why:{en:'after weil the verb goes to the end',hu:'weil után az ige a végére kerül'}},
{de:'Wir haben gestern sehr spät angekommen.',bad:'haben',fix:'Wir sind gestern sehr spät angekommen.',en:'We arrived very late yesterday.',hu:'Tegnap nagyon későn érkeztünk meg.',why:{en:'ankommen is movement, so the helper is sein',hu:'az ankommen helyváltoztatás, ezért sein a segédige'}},
{de:'Es regnet, weil bleibe ich hier.',bad:'weil',fix:'Es regnet, deshalb bleibe ich hier.',en:'It’s raining, so I’m staying here.',hu:'Esik az eső, ezért itt maradok.',why:{en:'staying is the result, and the verb comes right after the connector',hu:'a maradás a következmény, és az ige rögtön a kötőszó után áll'}},
{de:'Ich denke gerade über meine Oma.',bad:'über',fix:'Ich denke gerade an meine Oma.',en:'I’m thinking of my grandma right now.',hu:'Épp a nagymamámra gondolok.',why:{en:'to think of somebody is denken an',hu:'valakire gondolni: denken an'}},
{de:'Ich lerne viel, denn ich bald eine Prüfung habe.',bad:'denn',fix:'Ich lerne viel, weil ich bald eine Prüfung habe.',en:'I’m studying a lot because I have an exam soon.',hu:'Sokat tanulok, mert hamarosan vizsgám lesz.',why:{en:'the verb is at the end, so it must be weil',hu:'az ige a végén áll, tehát weil kell'}},
{de:'Erinnerst du dich noch auf den Mann mit dem Bart?',bad:'auf',fix:'Erinnerst du dich noch an den Mann mit dem Bart?',en:'Do you still remember the man with the beard?',hu:'Emlékszel még a szakállas férfira?',why:{en:'sich erinnern takes an',hu:'a sich erinnern vonzata an'}},
{de:'Sie hat sich für der Fehler entschuldigt.',bad:'der',fix:'Sie hat sich für den Fehler entschuldigt.',en:'She apologised for the mistake.',hu:'Bocsánatot kért a hibáért.',why:{en:'für always takes the Akkusativ',hu:'a für után mindig Akkusativ áll'}}
],
truefalse:[
{de:'Nora kam zu spät an, weil sie einen Anschluss verpasst hatte.',ok:true,en:'Nora arrived late because she had missed a connection.',hu:'Nora későn érkezett, mert lekésett egy csatlakozást.'},
{de:'Der Schlüssel passte sofort.',ok:false,en:'The key fitted straight away.',hu:'A kulcs rögtön beleillett.',why:{en:'It didn’t fit, so she pulled at the lock.',hu:'Nem illett bele, ezért meghúzta a zárat.'}},
{de:'Der Griff vom Schirm sieht aus wie ein Vogel.',ok:true,en:'The handle of the umbrella looks like a bird.',hu:'Az esernyő fogantyúja madárra hasonlít.'},
{de:'Die Männer brauchen die Hemden für das Fernsehen.',ok:false,en:'The men need the shirts for television.',hu:'A férfiaknak a tévéhez kellenek az ingek.',why:{en:'They are singing on the radio.',hu:'A rádióban énekelnek.'}},
{de:'Der Chor hat Noras Kuchen gegessen.',ok:true,en:'The choir ate Nora’s cake.',hu:'A kórus megette Nora süteményét.'},
{de:'Der Regenschirm gehört dem Mann mit dem Bart.',ok:false,en:'The umbrella belongs to the man with the beard.',hu:'Az esernyő a szakállas férfié.',why:{en:'It was already in the suitcase when he bought it.',hu:'Már a bőröndben volt, amikor megvette.'}},
{de:'Der Chor singt ein Lied am Bahnhof.',ok:true,en:'The choir sings a song at the station.',hu:'A kórus elénekel egy dalt a pályaudvaron.'},
{de:'Am Ende sind Noras Haare rot.',ok:false,en:'At the end Nora’s hair is red.',hu:'A végén Nora haja piros.',why:{en:'Her nose is light blue, because the paint isn’t waterproof.',hu:'Az orra világoskék, mert a festék nem vízálló.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to miss the connection',hu:'lekésni a csatlakozást',de:'den Anschluss ___',a:'verpassen'},
{en:'to wait for a taxi',hu:'taxira várni',de:'auf ein Taxi ___',a:'warten'},
{en:'to hear an announcement',hu:'bemondást hallani',de:'eine Durchsage ___',a:'hören'},
{en:'to pack the suitcase',hu:'bepakolni a bőröndbe',de:'den Koffer ___',a:'packen'},
{en:'to iron a shirt',hu:'inget vasalni',de:'ein Hemd ___',a:'bügeln'},
{en:'to apologise for a mistake',hu:'bocsánatot kérni egy hibáért',de:'sich für einen Fehler ___',a:'entschuldigen'},
{en:'to remember a name',hu:'emlékezni egy névre',de:'sich an einen Namen ___',a:'erinnern'},
{en:'to ask a question',hu:'kérdést feltenni',de:'eine Frage ___',a:'stellen',tip:{en:'In German you “put” a question.',hu:'A kérdést németül is „felteszik”: stellen.'}},
{en:'to think of the future',hu:'a jövőre gondolni',de:'an die Zukunft ___',a:'denken'},
{en:'to belong to a team',hu:'egy csapathoz tartozni',de:'zu einem Team ___',a:'gehören'}
],
gaps:[
{en:'We’re two hours late.',hu:'Két óra késésünk van.',de:'Wir haben zwei Stunden ___.',a:'Verspätung'},
{en:'Which platform does the train to Cologne leave from?',hu:'Melyik peronról indul a kölni vonat?',de:'Von welchem ___ fährt der Zug nach Köln ab?',a:'Bahnsteig',ok:['Gleis']},
{en:'I picked up my umbrella from the lost property office.',hu:'Elhoztam az esernyőmet a talált tárgyak osztályáról.',de:'Ich habe meinen Schirm im ___ abgeholt.',a:'Fundbüro'},
{en:'Please turn off the light, I’m completely exhausted.',hu:'Kapcsold le a villanyt, kérlek, teljesen kimerült vagyok.',de:'Mach bitte das Licht aus, ich bin völlig ___.',a:'erschöpft',ok:['fertig','kaputt']},
{en:'The children are excited because they’re going on holiday tomorrow.',hu:'A gyerekek izgatottak, mert holnap nyaralni mennek.',de:'Die Kinder sind ___, weil sie morgen in den Urlaub fahren.',a:'aufgeregt'},
{en:'Please be on time, the film starts at eight.',hu:'Légy pontos, kérlek, nyolckor kezdődik a film.',de:'Sei bitte ___, der Film fängt um acht an.',a:'pünktlich'},
{en:'I wanted to explain it to her, but she just hung up.',hu:'El akartam neki magyarázni, de egyszerűen letette.',de:'Ich wollte es ihr erklären, aber sie hat einfach ___.',a:'aufgelegt'},
{en:'It’s easy to mix up the two sisters.',hu:'A két nővért könnyű összekeverni.',de:'Die beiden Schwestern kann man leicht ___.',a:'verwechseln'},
{en:'Somebody is asking for you at reception.',hu:'Valaki téged keres a recepción.',de:'An der Rezeption fragt jemand ___ dir.',a:'nach'},
{en:'I’ll come later. I still have to go shopping, you see.',hu:'Később jövök. Még vásárolnom kell ugyanis.',de:'Ich komme später. Ich muss ___ noch einkaufen.',a:'nämlich'},
{en:'Is the jacket really waterproof?',hu:'Tényleg vízálló a kabát?',de:'Ist die Jacke auch wirklich ___?',a:'wasserfest',ok:['wasserdicht']},
{en:'Wait a moment, I just have to get changed.',hu:'Várj egy pillanatot, csak átöltözöm.',de:'Warte kurz, ich muss mich nur noch ___.',a:'umziehen'}
],

/* ---------- Build ---------- */
build:[
{en:'I’m never annoyed about the weather.',hu:'Sosem bosszankodom az időjáráson.',de:'Ich ärgere mich nie über das Wetter.',ok:['Über das Wetter ärgere ich mich nie.']},
{en:'Because it’s raining, we’re taking the bus today.',hu:'Mivel esik az eső, ma busszal megyünk.',de:'Weil es regnet, nehmen wir heute den Bus.',ok:['Wir nehmen heute den Bus, weil es regnet.','Heute nehmen wir den Bus, weil es regnet.']},
{en:'Do you still remember our first holiday?',hu:'Emlékszel még az első nyaralásunkra?',de:'Kannst du dich noch an unseren ersten Urlaub erinnern?',ok:['Kannst du dich an unseren ersten Urlaub noch erinnern?']},
{en:'Who have you been waiting for all this time?',hu:'Kire vársz már ilyen régóta?',de:'Auf wen wartest du schon so lange?'},
{en:'He left his bag on the train.',hu:'A vonaton felejtette a táskáját. (férfi)',de:'Er hat im Zug seine Tasche vergessen.',ok:['Er hat seine Tasche im Zug vergessen.','Im Zug hat er seine Tasche vergessen.','Seine Tasche hat er im Zug vergessen.']},
{en:'I have to go, because my train is leaving soon.',hu:'Mennem kell, mert mindjárt indul a vonatom.',de:'Ich muss los, denn mein Zug fährt gleich.'},
{en:'We arrived in Vienna tired in the evening.',hu:'Este fáradtan érkeztünk meg Bécsbe.',de:'Wir sind am Abend müde in Wien angekommen.',ok:['Am Abend sind wir müde in Wien angekommen.','Müde sind wir am Abend in Wien angekommen.']},
{en:'Who did the woman just ask for?',hu:'Kit keresett épp az a nő?',de:'Nach wem hat die Frau gerade gefragt?'},
{en:'As I was ill, I stayed at home.',hu:'Mivel beteg voltam, otthon maradtam.',de:'Da ich krank war, bin ich zu Hause geblieben.',ok:['Ich bin zu Hause geblieben, da ich krank war.']},
{en:'I woke up at five, so I’m tired now.',hu:'Ötkor felébredtem, ezért most fáradt vagyok.',de:'Ich bin um fünf aufgewacht, deshalb bin ich jetzt müde.',ok:['Um fünf bin ich aufgewacht, deshalb bin ich jetzt müde.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich nehme den Schirm mit, ___ es später regnen soll.',options:['weil','deshalb','denn','nämlich'],a:0,en:'I’m taking the umbrella because it’s supposed to rain later.',hu:'Viszem az esernyőt, mert később állítólag esni fog.',why:{en:'The verb (soll) is at the end, so only weil fits',hu:'Az ige (soll) a végén áll, így csak a weil illik ide'}},
{de:'Der Akku war leer. ___ konnte ich nicht anrufen.',options:['Weil','Denn','Deshalb','Nämlich'],a:2,en:'The battery was empty. That’s why I couldn’t call.',hu:'Lemerült az akku. Ezért nem tudtam telefonálni.',why:{en:'Not calling is the result, and the verb comes right after deshalb',hu:'Ez a következmény, és a deshalb után rögtön az ige jön'}},
{de:'Sie lernt jeden Abend, ___ sie hat bald eine Prüfung.',options:['da','deshalb','weil','denn'],a:3,en:'She studies every evening, because she has an exam soon.',hu:'Minden este tanul, mert hamarosan vizsgája lesz.',why:{en:'A reason with the verb in second place: denn',hu:'Ok, és az ige a második helyen: denn'}},
{de:'Ich kann heute nicht mitkommen. Ich muss ___ arbeiten.',options:['weil','nämlich','denn','trotzdem'],a:1,en:'I can’t come along today. I have to work, you see.',hu:'Ma nem tudok veletek menni. Dolgoznom kell ugyanis.',why:{en:'It’s the reason, and it stands after the verb: only nämlich can do that',hu:'Ez az ok, és az ige után áll: erre csak a nämlich képes'}},
{de:'___ ich den Weg nicht kannte, habe ich jemanden gefragt.',options:['Denn','Da','Deshalb','Nämlich'],a:1,en:'As I didn’t know the way, I asked somebody.',hu:'Mivel nem ismertem az utat, megkérdeztem valakit.',why:{en:'The verb (kannte) is at the end of its part, so it must be da',hu:'Az ige (kannte) a mellékmondat végén áll, tehát da kell'}},
{de:'Das Restaurant war voll, ___ haben wir zu Hause gekocht.',options:['deshalb','weil','denn','obwohl'],a:0,en:'The restaurant was full, so we cooked at home.',hu:'Tele volt az étterem, ezért otthon főztünk.',why:{en:'Cooking at home is the result, and the verb comes next',hu:'Az otthoni főzés a következmény, és rögtön az ige jön'}},
{de:'Ich habe den Bus verpasst, ___ ich nicht aufgewacht bin.',options:['denn','deshalb','weil','nämlich'],a:2,en:'I missed the bus because I didn’t wake up.',hu:'Lekéstem a buszt, mert nem ébredtem fel.',why:{en:'The verb (bin) is at the very end: weil',hu:'Az ige (bin) a legvégén áll: weil'}},
{de:'Wir essen heute drinnen, ___ draußen ist es zu kalt.',options:['weil','denn','da','deshalb'],a:1,en:'We’re eating inside today, because it’s too cold outside.',hu:'Ma bent eszünk, mert kint túl hideg van.',why:{en:'After the gap comes a normal sentence with the verb second: denn',hu:'A hézag után rendes mondat jön, az ige a második helyen: denn'}}
],
connect:[
{x:'Nora war müde.',y:'Sie schlief im Zug ein.',use:'weil',de:'Nora schlief im Zug ein, weil sie müde war.',ok:['Weil Nora müde war, schlief sie im Zug ein.','Weil sie müde war, schlief Nora im Zug ein.','Sie schlief im Zug ein, weil Nora müde war.'],en:'Nora fell asleep on the train because she was tired.',hu:'Nora elaludt a vonaton, mert fáradt volt.'},
{x:'Der Zug hatte Verspätung.',y:'Wir haben den Anschluss verpasst.',use:'deshalb',de:'Der Zug hatte Verspätung, deshalb haben wir den Anschluss verpasst.',ok:['Der Zug hatte Verspätung, wir haben deshalb den Anschluss verpasst.'],en:'The train was late, so we missed the connection.',hu:'Késett a vonat, ezért lekéstük a csatlakozást.'},
{x:'Ich nehme ein Taxi.',y:'Mein Koffer ist zu schwer.',use:'denn',de:'Ich nehme ein Taxi, denn mein Koffer ist zu schwer.',en:'I’m taking a taxi, because my suitcase is too heavy.',hu:'Taxival megyek, mert túl nehéz a bőröndöm.'},
{x:'Er antwortet nicht.',y:'Er hat sein Handy verloren.',use:'nämlich',de:'Er antwortet nicht. Er hat nämlich sein Handy verloren.',ok:['Er antwortet nicht. Er hat sein Handy nämlich verloren.'],en:'He isn’t answering. He’s lost his phone, you see.',hu:'Nem válaszol. (férfi) Elvesztette ugyanis a telefonját.'},
{x:'Es war schon spät.',y:'Wir sind zu Hause geblieben.',use:'da',de:'Da es schon spät war, sind wir zu Hause geblieben.',ok:['Wir sind zu Hause geblieben, da es schon spät war.'],en:'As it was already late, we stayed at home.',hu:'Mivel már késő volt, otthon maradtunk.'},
{x:'Ich freue mich über das Paket.',y:'Es kommt von meiner Schwester.',use:'weil',de:'Ich freue mich über das Paket, weil es von meiner Schwester kommt.',ok:['Weil das Paket von meiner Schwester kommt, freue ich mich darüber.','Weil es von meiner Schwester kommt, freue ich mich über das Paket.'],en:'I’m happy about the parcel because it’s from my sister.',hu:'Örülök a csomagnak, mert a nővéremtől jött.'},
{x:'Sie hat den Namen vergessen.',y:'Sie fragt noch einmal danach.',use:'deshalb',de:'Sie hat den Namen vergessen, deshalb fragt sie noch einmal danach.',ok:['Sie hat den Namen vergessen, sie fragt deshalb noch einmal danach.'],en:'She has forgotten the name, so she asks for it again.',hu:'Elfelejtette a nevet, ezért még egyszer megkérdezi. (nő)'},
{x:'Ich erinnere mich nicht an ihn.',y:'Wir haben uns nur einmal gesehen.',use:'denn',de:'Ich erinnere mich nicht an ihn, denn wir haben uns nur einmal gesehen.',en:'I don’t remember him, because we’ve only met once.',hu:'Nem emlékszem rá, mert csak egyszer találkoztunk.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I missed the train.',hu:'Lekéstem a vonatot.',de:'Ich habe den Zug verpasst.',ok:['Ich verpasste den Zug.']},
{en:'What are you waiting for?',hu:'Mire vársz?',de:'Worauf wartest du?',ok:['Auf was wartest du?'],tip:{en:'A thing: wo(r) + auf.',hu:'Dolog: wo(r) + auf.'}},
{en:'I’m late because the bus didn’t come.',hu:'Elkéstem, mert nem jött a busz.',de:'Ich bin zu spät, weil der Bus nicht gekommen ist.',ok:['Ich bin zu spät, weil der Bus nicht kam.','Ich komme zu spät, weil der Bus nicht [gekommen ist/kam].','Ich bin (zu) spät dran, weil der Bus nicht [gekommen ist/kam].','Ich habe mich verspätet, weil der Bus nicht [gekommen ist/kam].'],tip:{en:'weil: the verb at the end.',hu:'weil: az ige a végén.'}},
{en:'Do you remember her?',hu:'Emlékszel rá? (nő)',de:'Erinnerst du dich an sie?',ok:['Kannst du dich (noch) an sie erinnern?','Erinnerst du dich noch an sie?']},
{en:'I apologise for the mess.',hu:'Bocsánatot kérek a rendetlenségért.',de:'Ich entschuldige mich für das Chaos.',ok:['Ich entschuldige mich für die Unordnung.','Ich [möchte/muss] mich für [das Chaos/die Unordnung] entschuldigen.']},
{en:'She fell asleep in the cinema.',hu:'Elaludt a moziban. (nő)',de:'Sie ist im Kino eingeschlafen.',ok:['Sie schlief im Kino ein.','Im Kino ist sie eingeschlafen.'],tip:{en:'A change, so sein.',hu:'Állapotváltozás, ezért sein.'}},
{en:'It was late, so we took a taxi.',hu:'Késő volt, ezért taxival mentünk.',de:'Es war spät, deshalb haben wir ein Taxi genommen.',ok:['Es war spät, [also/darum/deswegen/daher] haben wir ein Taxi genommen.','Es war spät, [deshalb/also/darum/deswegen/daher] nahmen wir ein Taxi.','Es war spät, [deshalb/also/darum/deswegen/daher] sind wir mit dem Taxi gefahren.']},
{en:'I often think of my grandmother.',hu:'Gyakran gondolok a nagymamámra.',de:'Ich denke oft an meine Großmutter.',ok:['Ich denke oft an meine Oma.','Ich denke häufig an meine [Großmutter/Oma].','Oft denke ich an meine [Großmutter/Oma].']},
{en:'You can keep the pen.',hu:'Megtarthatod a tollat.',de:'Du kannst den Stift behalten.',ok:['Du [kannst/darfst] den [Stift/Kugelschreiber/Kuli] behalten.','Den [Stift/Kugelschreiber/Kuli] [kannst/darfst] du behalten.']},
{en:'Are you annoyed with me?',hu:'Bosszankodsz rám?',de:'Ärgerst du dich über mich?',ok:['Bist du [sauer/böse] auf mich?','Hast du dich über mich geärgert?']},
{en:'I was so excited that I couldn’t sleep.',hu:'Olyan izgatott voltam, hogy nem tudtam aludni.',de:'Ich war so aufgeregt, dass ich nicht schlafen konnte.',ok:['Ich war so aufgeregt, dass ich nicht einschlafen konnte.','Ich bin so aufgeregt gewesen, dass ich nicht [schlafen/einschlafen] konnte.']},
{en:'We were very happy about your letter.',hu:'Nagyon örültünk a levelednek.',de:'Wir haben uns sehr über deinen Brief gefreut.',ok:['Wir freuten uns sehr über deinen Brief.','Über deinen Brief haben wir uns sehr gefreut.','Wir haben uns über deinen Brief sehr gefreut.']}
],
fromStory:[
{en:'She was exhausted.',hu:'Kimerült volt. (nő)',de:'Sie war erschöpft'},
{en:'He was very nervous.',hu:'Nagyon izgatott volt. (férfi)',de:'Er war sehr aufgeregt'},
{en:'Who was K.?',hu:'Ki volt K.?',de:'Wer war K.?'},
{en:'We belong to a choir.',hu:'Egy kórushoz tartozunk.',de:'Wir gehören zu einem Chor'},
{en:'Even the pigeon stopped and stood still.',hu:'Még a galamb is megállt.',de:'Sogar die Taube blieb stehen.'},
{en:'The paint wasn’t waterproof, you see.',hu:'A festék ugyanis nem volt vízálló.',de:'Die Farbe war nämlich nicht wasserfest.'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzähl von einer Reise, bei der etwas schiefgegangen ist.',en:'Tell me about a trip where something went wrong.',hu:'Mesélj egy utazásról, amelyen valami balul sült el.',
steps:[
{name:{en:'Where and when',hu:'Hol és mikor'},say:['Vor … Jahren bin ich nach … gefahren.','Ich war mit … unterwegs.']},
{name:{en:'What went wrong',hu:'Mi ment félre'},say:['Aber dann habe ich gemerkt, dass …','Ich hatte nämlich …','Weil …, haben wir … verpasst.']},
{name:{en:'What you did',hu:'Mit csináltál'},say:['Ich habe jemanden nach … gefragt.','Deshalb mussten wir …']},
{name:{en:'How it ended',hu:'Hogy végződött'},say:['Zuerst habe ich mich über … geärgert, aber …','Heute erinnere ich mich gern daran.']}],
words:['weil','deshalb','nämlich','verpassen','merken','warten auf','fragen nach','sich ärgern über','sich erinnern an'],
model:'Vor drei Jahren bin ich mit einer Freundin nach Prag gefahren. Wir waren sehr aufgeregt, weil es unsere erste gemeinsame Reise war. Am Bahnhof haben wir lange auf den Zug gewartet und die ganze Zeit geredet. Erst nach einer Stunde habe ich gemerkt, dass wir am falschen Bahnsteig standen. Unser Zug war nämlich schon weg! Zuerst haben wir uns sehr über uns selbst geärgert. Dann habe ich eine Frau nach dem nächsten Zug gefragt. Der fuhr erst am Abend, deshalb mussten wir sechs Stunden warten. Also sind wir in die Stadt gegangen und haben das beste Eis unseres Lebens gegessen. In Prag sind wir um Mitternacht angekommen, müde, aber glücklich. An die Stadt erinnere ich mich kaum noch, an das Eis schon.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Bemondás'},setting:{en:'You are waiting at Hanover station.',hu:'A hannoveri pályaudvaron vársz.'},lines:[
{who:'Ansage',de:'Achtung an Gleis sieben: Der Intercity nach Hamburg, Abfahrt 14:10 Uhr, hat heute etwa vierzig Minuten Verspätung.',en:'Attention on track seven: the Intercity to Hamburg, departing at 14:10, is about forty minutes late today.',hu:'Figyelem a hetes vágánynál: a 14:10-kor induló hamburgi Intercity ma körülbelül negyven percet késik.'},
{who:'Ansage',de:'Der Grund dafür ist ein Baum auf der Strecke.',en:'The reason is a tree on the line.',hu:'Ennek oka egy pályára dőlt fa.'},
{who:'Ansage',de:'Reisende nach Kiel verpassen deshalb in Hamburg ihren Anschluss. Bitte nehmen Sie den Regionalzug um 14:25 Uhr von Gleis drei.',en:'Passengers to Kiel will therefore miss their connection in Hamburg. Please take the regional train at 14:25 from track three.',hu:'A Kielbe utazók ezért Hamburgban lekésik a csatlakozásukat. Kérjük, szálljanak fel a 14:25-ös regionális vonatra a hármas vágányon.'},
{who:'Ansage',de:'Ihre Fahrkarte ist auch dort gültig.',en:'Your ticket is valid there too.',hu:'A jegyük ott is érvényes.'},
{who:'Ansage',de:'Kostenlosen Tee und Kaffee bekommen Sie in der Bahnhofshalle. Wir entschuldigen uns für die Verspätung und danken für Ihr Verständnis.',en:'You can get free tea and coffee in the station hall. We apologise for the delay and thank you for your understanding.',hu:'A csarnokban ingyenes teát és kávét kapnak. Elnézést kérünk a késésért, és köszönjük a megértésüket.'}],
questions:[
{q:'Warum hat der Zug Verspätung?',en:'Why is the train late?',hu:'Miért késik a vonat?',options:['Weil ein Baum auf der Strecke liegt.','Weil das Personal fehlt.','Weil es zu viel geschneit hat.'],a:0},
{q:'Was sollen Reisende nach Kiel tun?',en:'What should passengers to Kiel do?',hu:'Mit tegyenek a Kielbe utazók?',options:['Auf den Intercity warten.','Eine neue Fahrkarte kaufen.','Einen anderen Zug nehmen.'],a:2},
{q:'Was gibt es in der Halle umsonst?',en:'What is free in the hall?',hu:'Mi van ingyen a csarnokban?',options:['Etwas zu essen','Warme Getränke','Einen Stadtplan'],a:1}]},
{kind:{en:'Voicemail',hu:'Hangüzenet'},setting:{en:'Jule leaves a message for her friend Ben.',hu:'Jule üzenetet hagy a barátjának, Bennek.'},lines:[
{who:'Jule',de:'Hallo Ben, hier ist Jule. Ärger dich bitte nicht über mich, aber ich habe vorhin im Café die falsche Jacke mitgenommen.',en:'Hi Ben, it’s Jule. Please don’t be annoyed with me, but I took the wrong jacket from the café earlier.',hu:'Szia, Ben, Jule vagyok. Ne haragudj rám, kérlek, de az előbb a kávézóból rossz kabátot hoztam el.'},
{who:'Jule',de:'Deine ist auch schwarz, deshalb habe ich es erst vor meiner Wohnung gemerkt. Der Schlüssel in der Tasche passt nämlich nicht zu meiner Tür.',en:'Yours is black too, so I only noticed in front of my flat. The key in the pocket doesn’t fit my door, you see.',hu:'A tiéd is fekete, ezért csak a lakásom előtt vettem észre. A zsebben lévő kulcs ugyanis nem nyitja az ajtómat.'},
{who:'Jule',de:'Jetzt sitze ich bei meiner Nachbarin und warte auf dich. Kannst du meine Jacke nach der Arbeit vorbeibringen? Ich bin bis sieben hier, die Klingel ganz oben.',en:'Now I’m sitting at my neighbour’s, waiting for you. Can you bring my jacket round after work? I’ll be here until seven, the top doorbell.',hu:'Most a szomszédomnál ülök, és rád várok. El tudod hozni a kabátomat munka után? Hétig itt vagyok, a legfelső csengő.'},
{who:'Jule',de:'Und erinnerst du dich an die Schokolade? Die ist in meiner Jacke. Du darfst sie behalten. Bis später!',en:'And do you remember the chocolate? It’s in my jacket. You can keep it. See you later!',hu:'És emlékszel a csokira? A kabátomban van. Megtarthatod. Később találkozunk!'}],
questions:[
{q:'Was ist passiert?',en:'What happened?',hu:'Mi történt?',options:['Jule hat ihre Jacke im Bus verloren.','Jule hat Bens Jacke mitgenommen.','Ben hat seinen Schlüssel vergessen.'],a:1},
{q:'Wo hat Jule den Fehler gemerkt?',en:'Where did Jule notice the mistake?',hu:'Hol vette észre Jule a tévedést?',options:['Im Café','Bei der Arbeit','Vor ihrer Wohnung'],a:2},
{q:'Was darf Ben behalten?',en:'What can Ben keep?',hu:'Mit tarthat meg Ben?',options:['Die Schokolade','Den Schlüssel','Die Jacke'],a:0}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A short item about a lost property office.',hu:'Rövid riport egy talált tárgyak osztályáról.'},lines:[
{who:'Moderator',de:'Frau Yilmaz, Sie arbeiten seit zwanzig Jahren im Fundbüro der Bahn. Was vergessen die Leute am häufigsten?',en:'Ms Yilmaz, you’ve been working in the railway’s lost property office for twenty years. What do people leave behind most often?',hu:'Yilmaz asszony, Ön húsz éve dolgozik a vasút talált tárgyak osztályán. Mit felejtenek el az emberek a leggyakrabban?'},
{who:'Frau Yilmaz',de:'Früher waren es Regenschirme. Heute sind es Kopfhörer, denn die sind klein und fallen leicht aus der Tasche.',en:'It used to be umbrellas. Today it’s headphones, because they’re small and easily fall out of your pocket.',hu:'Régen az esernyőket. Ma a fülhallgatókat, mert kicsik, és könnyen kiesnek a zsebből.'},
{who:'Moderator',de:'Und was war das Verrückteste?',en:'And what was the craziest thing?',hu:'És mi volt a legőrültebb?'},
{who:'Frau Yilmaz',de:'Einmal hat jemand ein Hochzeitskleid gebracht. Die Braut war so aufgeregt, dass sie in Köln ohne ihr Gepäck ausgestiegen ist.',en:'Once somebody brought in a wedding dress. The bride was so nervous that she got off in Cologne without her luggage.',hu:'Egyszer valaki egy menyasszonyi ruhát hozott be. A menyasszony annyira izgult, hogy Kölnben a poggyásza nélkül szállt le.'},
{who:'Moderator',de:'Hat sie es zurückbekommen?',en:'Did she get it back?',hu:'Visszakapta?'},
{who:'Frau Yilmaz',de:'Ja, zwei Stunden vor der Hochzeit. Sie hat sich so darüber gefreut, dass sie uns alle eingeladen hat.',en:'Yes, two hours before the wedding. She was so happy about it that she invited all of us.',hu:'Igen, két órával az esküvő előtt. Annyira örült neki, hogy mindannyiunkat meghívott.'},
{who:'Moderator',de:'Und was passiert mit den Sachen, nach denen niemand fragt?',en:'And what happens to the things nobody asks for?',hu:'És mi lesz azokkal a dolgokkal, amelyeket senki sem keres?'},
{who:'Frau Yilmaz',de:'Die behalten wir drei Monate. Danach verkaufen wir sie. Schmuck, Fahrräder, sogar ein Klavier!',en:'We keep them for three months. After that we sell them. Jewellery, bicycles, even a piano!',hu:'Három hónapig megőrizzük őket. Utána eladjuk. Ékszert, biciklit, sőt még egy zongorát is!'}],
questions:[
{q:'Was finden die Leute vom Fundbüro heute am häufigsten?',en:'What does the lost property office get most often today?',hu:'Mi kerül ma leggyakrabban a talált tárgyak osztályára?',options:['Regenschirme','Kopfhörer','Fahrräder'],a:1},
{q:'Warum hat die Braut ihr Kleid vergessen?',en:'Why did the bride leave her dress behind?',hu:'Miért felejtette el a ruháját a menyasszony?',options:['Sie war sehr aufgeregt.','Sie ist eingeschlafen.','Der Zug hatte Verspätung.'],a:0},
{q:'Was passiert nach drei Monaten?',en:'What happens after three months?',hu:'Mi történik három hónap után?',options:['Man wirft die Sachen weg.','Man bringt sie nach Köln.','Man verkauft die Sachen.'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Breakfast in the guesthouse. The owner has a question for Nora.',hu:'Reggeli a panzióban. A tulajdonosnőnek van egy kérdése Norához.'},lines:[
{who:'Wirtin',de:'Guten Morgen! Haben Sie gut geschlafen?',en:'Good morning! Did you sleep well? (polite)',hu:'Jó reggelt! Jól aludt?'},
{who:'Nora',de:'Ja, danke. Ich bin erst um neun aufgewacht.',en:'Yes, thank you. I didn’t wake up until nine.',hu:'Igen, köszönöm. Csak kilenckor ébredtem fel.'},
{who:'Wirtin',de:'Das freut mich. Nur eine Frage: Warum sind die Handtücher in Ihrem Zimmer blau?',en:'I’m glad. Just one question: why are the towels in your room blue?',hu:'Örülök. Csak egy kérdés: miért kékek a törölközők a szobájában?'},
{who:'Nora',de:'Oh. Dafür muss ich mich entschuldigen. Es lag an meinem Regenschirm.',en:'Oh. I have to apologise for that. It was my umbrella’s fault.',hu:'Ó. Azért bocsánatot kell kérnem. Az esernyőm miatt van.'},
{who:'Wirtin',de:'An Ihrem Regenschirm? Normalerweise macht der Regen die Leute nass, nicht blau.',en:'Your umbrella’s? Normally the rain makes people wet, not blue.',hu:'Az esernyője miatt? Az esőtől általában vizesek lesznek az emberek, nem kékek.'},
{who:'Nora',de:'Der Schirm ist innen bemalt, und die Farbe hält leider nicht. Ich bezahle die Handtücher natürlich.',en:'The umbrella is painted on the inside, and unfortunately the colour doesn’t stay on. I’ll pay for the towels, of course.',hu:'Az ernyő belülről be van festve, és a festék sajnos nem tartós. Természetesen kifizetem a törölközőket.'},
{who:'Wirtin',de:'Ach was, behalten Sie Ihr Geld. Blau gefällt mir besser. Weiße Handtücher hat jede Pension.',en:'Oh, never mind, keep your money. I like blue better. Every guesthouse has white towels.',hu:'Ugyan már, tartsa meg a pénzét. A kék jobban tetszik. Fehér törölközője minden panziónak van.'},
{who:'Nora',de:'Sie sind wirklich nicht böse?',en:'You’re really not angry? (polite)',hu:'Tényleg nem haragszik?'},
{who:'Wirtin',de:'Nein. Aber ich bin neugierig: Können Sie mir den Schirm heute Nachmittag leihen? Ich habe nämlich auch noch zwanzig weiße Tischdecken.',en:'No. But I’m curious: could you lend me the umbrella this afternoon? I still have twenty white tablecloths too, you see.',hu:'Nem. De kíváncsi vagyok: kölcsönadná nekem délután az ernyőt? Van ugyanis még húsz fehér abroszom is.'}],
questions:[
{q:'Wonach fragt die Wirtin?',en:'What does the owner ask about?',hu:'Mi felől érdeklődik a tulajdonosnő?',options:['Nach den blauen Handtüchern','Nach Noras Gepäck','Nach der Rechnung'],a:0},
{q:'Wie reagiert die Wirtin?',en:'How does the owner react?',hu:'Hogyan reagál a tulajdonosnő?',options:['Sie will Geld von Nora.','Sie ärgert sich über Nora.','Sie mag die neue Farbe.'],a:2},
{q:'Was möchte sie am Ende?',en:'What would she like at the end?',hu:'Mit szeretne a végén?',options:['Weiße Tischdecken kaufen','Den Schirm leihen','Das Zimmer neu malen'],a:1}]}
],
dictation:[
{de:'Der Zug hat eine Stunde Verspätung.',en:'The train is an hour late.',hu:'A vonat egy órát késik.'},
{de:'Ich rufe an, weil ich meinen Koffer verwechselt habe.',en:'I’m calling because I mixed up my suitcase.',hu:'Azért telefonálok, mert összecseréltem a bőröndömet.'},
{de:'Sie ist im Bus eingeschlafen und erst am Ende aufgewacht.',en:'She fell asleep on the bus and only woke up at the end.',hu:'Elaludt a buszon, és csak a végén ébredt fel.'},
{de:'Er war sehr neugierig, deshalb hat er den Zettel gelesen.',en:'He was very curious, so he read the note.',hu:'Nagyon kíváncsi volt, ezért elolvasta a cédulát.'},
{de:'Wir freuen uns über jede Antwort.',en:'We’re happy about every answer.',hu:'Minden válasznak örülünk.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'You left something on a train. Write to the lost property office: what, when, where, and what it looks like.',hu:'Valamit a vonaton felejtettél. Írj a talált tárgyak osztályának: mit, mikor, hol, és hogy néz ki.'},words:['der Koffer','die Verspätung','verwechseln','merken','der Griff','fragen nach'],model:'Guten Tag, ich möchte nach meinem Koffer fragen. Am Montag bin ich mit dem Zug von Köln nach Bremen gefahren. Weil wir viel Verspätung hatten, musste ich schnell aussteigen. Dabei habe ich meinen Koffer verwechselt. Ich habe es leider erst zu Hause gemerkt. Mein Koffer ist klein und schwarz, der Griff ist gelb. Haben Sie ihn gefunden? Mit freundlichen Grüßen, Lea Winter'},
{task:{en:'Write a message to a friend: you’re going to be late. Give the reason and apologise.',hu:'Írj üzenetet egy barátodnak: késni fogsz. Mondd el az okát, és kérj bocsánatot.'},words:['verpassen','der Bahnsteig','warten auf','sich entschuldigen für','sich ärgern über','pünktlich'],model:'Hallo Mia, ich komme leider eine Stunde später. Ich wollte pünktlich sein, aber ich habe den Zug verpasst. Ich stand nämlich am falschen Bahnsteig! Jetzt sitze ich hier und warte auf den nächsten. Ich ärgere mich so über mich selbst. Fangt bitte schon ohne mich an. Für die Verspätung entschuldige ich mich mit einem großen Eis. Bis gleich, dein Tom'},
{task:{en:'Describe your first evening in a new place: how you felt, what surprised you.',hu:'Írd le az első estédet egy új helyen: hogy érezted magad, mi lepett meg.'},words:['die Pension','erschöpft','neugierig','denken an','aufwachen','vor allem'],model:'An meinem ersten Abend in Wien war ich erschöpft, aber auch neugierig. Ich habe in einer kleinen Pension gewohnt. Die Straße war laut, deshalb bin ich in der Nacht dreimal aufgewacht. Ich habe an meine Freunde und vor allem an mein eigenes Bett gedacht. Am Morgen hat es überall nach Kaffee gerochen. Da habe ich gewusst: Hier bleibe ich.'}
]
});
