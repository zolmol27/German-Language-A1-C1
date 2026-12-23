/* ==========================================================================
   Chapter 11, level B2: Das Vorstellungsgespräch im Regen (The job interview
   in the rain)
   Grammar: your career in order (nachdem, anschließend, seitdem, derzeit);
   adjectives and nouns with a fixed preposition; two-part connectors; verbs
   with a fixed preposition for the job interview.
   Listening: a voicemail, a radio interview, a job interview; dictation.
   Content only; the page is ch11.html, the engine ../shared/workbook.js.
   This chapter is the reference for the format of the B2 and C1 chapters.
   ========================================================================== */
Workbook.chapter({
id:'ch11',n:11,level:'B2',
title:'Das Vorstellungsgespräch im Regen',
titles:{en:'The job interview in the rain',hu:'Állásinterjú az esőben'},
blurb:{en:'Two bosses, three questions and an umbrella that won’t open. Nora has to decide what she says about it.',hu:'Két főnöknő, három kérdés és egy esernyő, amely nem nyílik ki. Norának el kell döntenie, mit mond róla.'},
names:['Nora','Adele','Klara','Kranich','Graz'],

/* ---------- Story ---------- */
pages:
[
["Nora hatte sich um eine Stelle beworben, die es seit fast fünfzig Jahren nicht mehr gab. Die Anzeige stand auf der Rückseite eines alten Briefs. Trotzdem hatte die Schirmfabrik Kranich & Töchter sofort geantwortet: „Vorstellungsgespräch am Donnerstag um zehn, im Hof. Es soll regnen. Bitte keinen Schirm mitbringen.“",
"Es regnete. Mitten im Hof stand ein Tisch mit drei Stühlen. Dort saßen die beiden Chefinnen, Adele und Klara Kranich. Zwischen ihnen lag Noras Lebenslauf und löste sich langsam auf. Auf dem dritten Stuhl lag ein roter Regenschirm.",
"„Wir führen solche Gespräche nur draußen“, erklärte Adele. „Im Büro ist jeder überzeugend. Erzählen Sie etwas über sich, aber bitte kurz. Unser Kaffee wird immer mehr.“",
"Nora hatte weder einen Hut noch trockene Schuhe, aber sie hatte geübt. „Nach meinem Abschluss habe ich zunächst in einem Reisebüro gearbeitet. Anschließend war ich vier Jahre lang in einem Möbelhaus für den Kundendienst zuständig und habe mich auf schwierige Beschwerden spezialisiert. Nachdem das Möbelhaus geschlossen hatte, bin ich nach Regenfurt gezogen. Derzeit helfe ich im Fundbüro am Bahnhof aus.“",
"„Haben Sie Erfahrung mit Regenschirmen?“, fragte Klara.",
"„Mein erster hat mir das Gesicht blau gefärbt. Seitdem bin ich vorsichtig“, sagte Nora. „Im Fundbüro bekommen wir jede Woche ungefähr vierzig Stück. Ich kenne also sowohl die guten als auch die schlechten.“",
"Klara machte sich eine Notiz, die der Regen sofort wieder wegwischte. „Zweite Frage. Was ist Ihre größte Schwäche?“",
"„Ich höre zu lange zu. Einmal hat mir ein Kunde zwei Stunden lang von seiner Scheidung erzählt. Eigentlich ging es um ein Sofa.“",
"„Und wie haben Sie das Problem gelöst?“",
"„Er hat zwei Sessel gekauft.“"],
["„Das ist keine Schwäche, das ist eine Stärke“, sagte Adele trocken. „Ich verfüge nicht über so viel Geduld.“ Auf die Scheidung ging sie nicht weiter ein. Sie zeigte auf den roten Schirm. „Dritte Frage. Das ist unser neues Modell. Wir haben ein Jahr daran gearbeitet. Öffnen Sie es bitte und sagen Sie uns Ihre ehrliche Meinung dazu.“",
"Nora drückte auf den Knopf. Nichts. Sie drückte noch einmal, sie zog, sie schüttelte. Der Schirm blieb zu. Das Wasser lief ihr in die Schuhe, und die Schwestern sahen ihr zu, freundlich und völlig nass.",
"Was sagt man in so einem Moment? Dass der Griff gut in der Hand liegt? Dass Rot eine mutige Farbe ist?",
"„Er geht nicht auf“, sagte Nora schließlich. „Und ich glaube, das wissen Sie. Aber wenn es Ihnen niemand sagt, liegt er nächstes Jahr bei mir im Fundbüro.“",
"Es wurde still. Dann lachte Klara so laut, dass im dritten Stock jemand ans Fenster kam. „Vor Ihnen waren elf Bewerber hier. Vier haben sich beim Schirm entschuldigt, sechs haben die Farbe gelobt, und einer hat sogar behauptet, dass ein geschlossener Schirm moderner ist.“",
"„Wir suchen jemanden, der sich nicht nur mit Produkten befasst, sondern auch mit Menschen“, sagte Adele. „Ich finde, Sie eignen sich sehr gut für die Stelle.“",
"„Für welche denn?“, fragte Nora. „In der Anzeige von 1975 suchen Sie einen Lehrling, der Griffe poliert.“",
"„Die richtige Stelle müssen wir erst noch erfinden“, sagte Klara. „Dazu können Sie gleich etwas beitragen. Montag um acht?“",
"In diesem Moment machte es klack. Der rote Schirm öffnete sich, ganz von allein, elf Minuten zu spät und wunderschön.",
"„Er braucht eben etwas Zeit“, sagte Adele.",
"„Wie die meisten von uns“, sagte Nora und hielt ihn über den Tisch. Zum ersten Mal an diesem Vormittag wurde niemand mehr nass. Nur der Lebenslauf war nicht zu retten."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Nora":["Nora","Nora"],"Noras":["Nora’s","Nora … -ja"],"beworben":["(sich bewerben um) applied for","(sich bewerben um) megpályázta"],"Stelle":["job, position","állás"],"fünfzig":["fifty","ötven"],"Anzeige":["advertisement","hirdetés"],
"Rückseite":["back (of a page)","hátoldal"],"Briefs":["of a letter","levél … -ja"],"Schirmfabrik":["umbrella factory","esernyőgyár"],"Kranich":["Kranich (surname; also: crane, the bird)","Kranich (vezetéknév; daru)"],"Töchter":["daughters","lányai"],
"geantwortet":["answered","válaszolt"],"Vorstellungsgespräch":["job interview","állásinterjú"],"Hof":["courtyard","udvar"],"regnen":["to rain","esni (eső)"],"Schirm":["umbrella","ernyő"],"mitbringen":["to bring along","magával hozni"],
"regnete":["was raining","esett az eső"],"Mitten":["right in the middle","a kellős közepén"],"Stühlen":["chairs","székek"],"Chefinnen":["bosses (female)","főnöknők"],"Adele":["Adele","Adele"],"Klara":["Klara","Klara"],"Lebenslauf":["CV","önéletrajz"],
"löste":["(sich auflösen) was dissolving","(sich auflösen) feloldódott"],"Regenschirm":["umbrella","esernyő"],"Regenschirmen":["umbrellas","esernyők"],"führen":["(ein Gespräch führen) to have a conversation","(ein Gespräch führen) beszélgetést folytatni"],"Gespräche":["conversations, interviews","beszélgetések, interjúk"],
"erklärte":["explained","magyarázta"],"überzeugend":["convincing","meggyőző"],"Erzählen":["(erzählen Sie) tell us","(erzählen Sie) meséljen"],"Hut":["hat","kalap"],"trockene":["dry","száraz"],"trocken":["drily","szárazon"],"Schuhe":["shoes","cipők"],"geübt":["practised","gyakorolt"],
"Abschluss":["degree, final exam","végzettség"],"zunächst":["at first","eleinte, először"],"Reisebüro":["travel agency","utazási iroda"],"Anschließend":["after that","ezt követően"],"Möbelhaus":["furniture store","bútoráruház"],"Kundendienst":["customer service","ügyfélszolgálat"],
"zuständig":["(zuständig für) in charge of","(zuständig für) felelős valamiért"],"schwierige":["difficult","nehéz"],"Beschwerden":["complaints","panaszok"],"spezialisiert":["(sich spezialisieren auf) specialised in","(sich spezialisieren auf) szakosodott"],
"geschlossen":["closed","bezárt"],"geschlossener":["closed","csukott"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"gezogen":["moved","költözött"],"Derzeit":["at present","jelenleg"],"helfe":["(aushelfen) help out","(aushelfen) kisegítek"],
"Fundbüro":["lost property office","talált tárgyak osztálya"],"Bahnhof":["station","pályaudvar"],"Erfahrung":["experience","tapasztalat"],"Gesicht":["face","arc"],"gefärbt":["dyed","festette"],"vorsichtig":["careful","óvatos"],"bekommen":["get","kapunk"],
"vierzig":["forty","negyven"],"Stück":["(vierzig Stück) forty of them","(vierzig Stück) negyven darab"],"kenne":["know","ismerem"],"schlechten":["bad ones","rosszak"],"Notiz":["note","jegyzet"],"wegwischte":["wiped away","letörölte"],
"größte":["biggest","legnagyobb"],"Schwäche":["weakness","gyengeség"],"höre":["(zuhören) listen","(zuhören) meghallgatok"],"Kunde":["customer","ügyfél"],"Scheidung":["divorce","válás"],"erzählt":["told","mesélt"],"Sofa":["sofa","kanapé"],
"gelöst":["solved","megoldotta"],"Sessel":["armchairs","fotel"],"gekauft":["bought","vett"],"Stärke":["strength","erősség"],"verfüge":["(verfügen über) have, possess","(verfügen über) rendelkezem"],"Geduld":["patience","türelem"],
"Modell":["model","modell"],"Öffnen":["(öffnen Sie) open","(öffnen Sie) nyissa ki"],"ehrliche":["honest","őszinte"],"Meinung":["opinion","vélemény"],"drückte":["pressed","megnyomta"],"Knopf":["button","gomb"],"zog":["pulled","húzta"],"schüttelte":["shook","rázta"],
"lief":["ran","folyt"],"Schwestern":["sisters","nővérek"],"freundlich":["friendly","barátságosan"],"völlig":["completely","teljesen"],"nass":["wet","vizes"],"Moment":["moment","pillanat"],"Griff":["handle","fogantyú"],"Griffe":["handles","fogantyúk"],
"Rot":["red","a piros"],"mutige":["bold, brave","merész"],"Farbe":["colour","szín"],"still":["silent","csend"],"Stock":["floor, storey","emelet"],"Bewerber":["applicants","pályázók"],"entschuldigt":["(sich entschuldigen) apologised","(sich entschuldigen) bocsánatot kért"],
"gelobt":["praised","dicsérte"],"sogar":["even","sőt, még … is"],"behauptet":["claimed","azt állította"],"moderner":["more modern","modernebb"],"suchen":["are looking for","keresünk"],"Produkten":["products","termékek"],"befasst":["(sich befassen mit) deals with","(sich befassen mit) foglalkozik"],
"finde":["think, find","úgy találom"],"eignen":["(sich eignen für) are suited to","(sich eignen für) alkalmas"],"1975":["1975","1975"],"Lehrling":["apprentice","tanonc"],"poliert":["polishes","políroz"],"erfinden":["to invent","kitalálni"],"beitragen":["(beitragen zu) to contribute to","(beitragen zu) hozzájárulni"],
"klack":["click","katt"],"öffnete":["opened","kinyílt"],"spät":["late","késő"],"wunderschön":["beautiful","gyönyörű"],"eben":["just, simply","egyszerűen, hát"],"meisten":["most","legtöbb"],"Mal":["(zum ersten Mal) for the first time","(zum ersten Mal) először"],"Vormittag":["morning","délelőtt"],
"retten":["(nicht zu retten) beyond saving","(nicht zu retten) menthetetlen"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Applying for a job',hu:'Állásra jelentkezni'},words:[
{de:'das Vorstellungsgespräch',en:'the job interview',hu:'állásinterjú',ok:['das Bewerbungsgespräch']},
{de:'die Stelle',en:'the job, position',hu:'állás'},
{de:'der Bewerber',en:'the applicant',hu:'pályázó'},
{de:'der Lebenslauf',en:'the CV',hu:'önéletrajz'},
{de:'der Abschluss',en:'the degree, qualification',hu:'végzettség'},
{de:'die Erfahrung',en:'the experience',hu:'tapasztalat',note:{en:'As a skill mostly singular: viel Erfahrung mit Kunden.',hu:'Szakmai értelemben többnyire egyes szám: viel Erfahrung mit Kunden.'}},
{de:'die Stärke',en:'the strength',hu:'erősség'},
{de:'die Schwäche',en:'the weakness',hu:'gyengeség'}]},
{name:{en:'In the company',hu:'A cégnél'},words:[
{de:'der Kunde',en:'the customer',hu:'ügyfél, vevő'},
{de:'der Kundendienst',en:'the customer service',hu:'ügyfélszolgálat'},
{de:'die Beschwerde',en:'the complaint',hu:'panasz',forms:['Beschwerden']},
{de:'das Produkt',en:'the product',hu:'termék',forms:['Produkten','Produkte']},
{de:'das Modell',en:'the model',hu:'modell'},
{de:'die Geduld',en:'the patience',hu:'türelem'},
{de:'die Meinung',en:'the opinion',hu:'vélemény'},
{de:'der Hof',en:'the courtyard',hu:'udvar'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich bewerben um',en:'to apply for',hu:'megpályázni valamit',c:'Akk',ok:['sich bewerben auf'],forms:['beworben','bewirbt'],note:{en:'auf is common too: sich auf eine Stelle bewerben.',hu:'Az auf is gyakori: sich auf eine Stelle bewerben.'}},
{de:'verfügen über',en:'to have, possess (formal)',hu:'rendelkezni valamivel',c:'Akk',forms:['verfüge','verfügt']},
{de:'arbeiten an',en:'to work on',hu:'dolgozni valamin',c:'Dat',forms:['gearbeitet','arbeite']},
{de:'sich befassen mit',en:'to deal with (a topic)',hu:'foglalkozni valamivel',c:'Dat',forms:['befasst']},
{de:'beitragen zu',en:'to contribute to',hu:'hozzájárulni valamihez',c:'Dat',sep:'bei',forms:['beitragen','beigetragen']},
{de:'sich spezialisieren auf',en:'to specialise in',hu:'szakosodni valamire',c:'Akk',forms:['spezialisiert']},
{de:'eingehen auf',en:'to respond to, go into',hu:'kitérni valamire, reagálni rá',c:'Akk',sep:'ein',forms:['ging … ein','eingegangen','geht … ein']},
{de:'sich eignen für',en:'to be suited to',hu:'alkalmasnak lenni valamire',c:'Akk',forms:['eignen','eignet']}]},
{name:{en:'What you do at work',hu:'Amit a munkában csinálsz'},words:[
{de:'ein Gespräch führen',en:'to have a talk, hold an interview',hu:'beszélgetést folytatni',forms:['führen solche Gespräche','führen','Gespräche geführt','Gespräch geführt']},
{de:'lösen',en:'to solve',hu:'megoldani',forms:['gelöst']},
{de:'loben',en:'to praise',hu:'megdicsérni',forms:['gelobt']},
{de:'behaupten',en:'to claim',hu:'állítani (mondani)',forms:['behauptet']},
{de:'erfinden',en:'to invent, make up',hu:'kitalálni',forms:['erfunden']},
{de:'aushelfen',en:'to help out',hu:'kisegíteni',sep:'aus',forms:['helfe … aus','helfe','ausgeholfen']},
{de:'zuhören',en:'to listen (to somebody)',hu:'odafigyelni valakire',sep:'zu',forms:['höre zu lange zu','höre','zugehört']},
{de:'aufgehen',en:'to open (by itself)',hu:'kinyílni',sep:'auf',forms:['geht nicht auf','ging auf','aufgegangen'],note:{en:'You open it: aufmachen, öffnen. It opens: aufgehen. A file does it too: Die Datei geht nicht auf.',hu:'Te nyitod ki: aufmachen, öffnen. Magától nyílik: aufgehen. Fájlnál is: Die Datei geht nicht auf.'}}]},
{name:{en:'Your story in order',hu:'A történeted sorrendben'},words:[
{de:'zunächst',en:'at first',hu:'eleinte',ok:['zuerst']},
{de:'anschließend',en:'after that',hu:'ezt követően',ok:['danach']},
{de:'seitdem',en:'since then',hu:'azóta',ok:['seither']},
{de:'derzeit',en:'at present',hu:'jelenleg',ok:['zurzeit','momentan','aktuell']},
{de:'sowohl … als auch',en:'both … and',hu:'… is, … is',forms:['sowohl']},
{de:'nicht nur … sondern auch',en:'not only … but also',hu:'nemcsak … hanem … is',forms:['sondern']},
{de:'überzeugend',en:'convincing',hu:'meggyőző'},
{de:'ehrlich',en:'honest',hu:'őszinte',forms:['ehrliche']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Your career in order: nachdem, anschließend, seitdem, derzeit',hu:'A pályád sorrendben: nachdem, anschließend, seitdem, derzeit'},
targets:['nach meinem Abschluss habe ich zunächst','Anschließend war ich','nachdem das Möbelhaus geschlossen hatte','Seitdem bin ich vorsichtig','Derzeit helfe ich'],
text:{en:'Four steps tell your whole career: zunächst, anschließend, seitdem, derzeit. They are position 1, so the verb comes next. nachdem starts a clause: verb at the end, and one step further back in time (hatte or war + participle). seitdem and derzeit go with the present when it is still true: Seitdem leite ich ein Team.',hu:'Négy lépésben elmondható az egész pályád: zunächst, anschließend, seitdem, derzeit. Ezek az első helyen állnak, utánuk rögtön az ige jön. A nachdem mellékmondatot kezd: az ige a végére kerül, és egy lépéssel régebbi múltban áll (hatte vagy war + igenév). A seitdem és a derzeit jelen idővel jár, ha a dolog még tart: Seitdem leite ich ein Team.'},
table:[['Wann?','','das Verb',''],['zuerst','*Zunächst*','habe','ich im Verkauf gearbeitet.'],['danach','*Anschließend*','bin','ich nach Wien gegangen.'],['von da an','*Seitdem*','leite','ich ein kleines Team.'],['jetzt','*Derzeit*','arbeite','ich an zwei Projekten.'],['vorher','*Nachdem* ich gekündigt *hatte*,','habe','ich mich selbstständig gemacht.']],
examples:[{de:'Nachdem ich zwei Jahre ausgeholfen hatte, bekam ich eine feste Stelle.',en:'After I had helped out for two years, I got a permanent job.',hu:'Miután két évig kisegítettem, állandó állást kaptam.'},{de:'Seitdem führe ich jede Woche drei Gespräche.',en:'Since then I’ve been holding three interviews a week.',hu:'Azóta hetente három interjút tartok.'},{de:'Ich war lange im Kundendienst. Anschließend bin ich in die Planung gewechselt.',en:'I was in customer service for a long time. After that I moved to planning.',hu:'Sokáig az ügyfélszolgálaton voltam. Ezt követően a tervezéshez kerültem.'}],
drill:[{en:'After I had finished my degree, I worked in Vienna.',hu:'Miután befejeztem a tanulmányaimat, Bécsben dolgoztam.',de:'Nachdem ich mein Studium abgeschlossen ___, habe ich in Wien gearbeitet.',a:'hatte',tip:{en:'One step further back: hatte + participle.',hu:'Egy lépéssel régebben: hatte + igenév.'}},
{en:'First I was an assistant. After that I changed departments.',hu:'Először asszisztens voltam. Ezt követően osztályt váltottam.',de:'Zuerst war ich in der Assistenz. ___ habe ich die Abteilung gewechselt.',a:'Anschließend',ok:['Danach','Dann']},
{en:'We moved in 2021. Since then our costs have gone down.',hu:'2021-ben költöztünk. Azóta csökkentek a költségeink.',de:'2021 sind wir umgezogen. ___ sind unsere Kosten gesunken.',a:'Seitdem',ok:['Seither']},
{en:'At present I’m leading a team of four.',hu:'Jelenleg egy négyfős csapatot vezetek.',de:'___ leite ich ein Team von vier Leuten.',a:'Derzeit',ok:['Zurzeit','Momentan','Aktuell','Im Moment','Gegenwärtig']},
{en:'Since I started working here, I’ve learned a lot.',hu:'Mióta itt dolgozom, sokat tanultam.',de:'Seitdem ich hier ___, habe ich viel gelernt.',a:'arbeite',tip:{en:'Still true, so present tense. As a conjunction, seitdem sends the verb to the end.',hu:'Még tart, ezért jelen idő. Kötőszóként a seitdem a végére küldi az igét.'}}]},
{title:{en:'Adjectives and nouns with a fixed preposition',hu:'Melléknevek és főnevek állandó elöljáróval'},
targets:['für den Kundendienst zuständig','Erfahrung mit Regenschirmen','ehrliche Meinung dazu'],
text:{en:'Not only verbs have a fixed partner. Adjectives and nouns do too, and in an interview you need them in every second sentence. Nouns often keep the preposition of their verb: sich interessieren für, but Interesse an! The preposition can come before or after the adjective: Ich bin für die Planung zuständig. Ich bin zuständig für die Planung.',hu:'Nemcsak az igéknek van állandó párjuk, hanem a mellékneveknek és a főneveknek is, és egy interjún minden második mondatban kellenek. Vigyázz: sich interessieren für, de Interesse an! Az elöljárós rész állhat a melléknév előtt és után is: Ich bin für die Planung zuständig. Ich bin zuständig für die Planung.'},
table:[['*für* + Akk','*mit* + Dat','*an* + Dat','*auf* + Akk','*von* + Dat'],['zuständig','Erfahrung','Interesse','stolz','überzeugt'],['verantwortlich','zufrieden','interessiert','neugierig','abhängig'],['der Grund','beschäftigt','beteiligt','vorbereitet','begeistert']],
examples:[{de:'Ich bin für die Berichte verantwortlich.',en:'I’m responsible for the reports.',hu:'Én felelek a jelentésekért.'},{de:'Womit sind Sie derzeit beschäftigt?',en:'What are you busy with at present? (polite)',hu:'Mivel foglalkozik jelenleg?'},{de:'Darauf bin ich wirklich stolz.',en:'I’m really proud of that.',hu:'Arra igazán büszke vagyok.'}],
drill:[{en:'I have a lot of experience with big orders.',hu:'Sok tapasztalatom van nagy megrendelésekkel.',de:'Ich habe viel Erfahrung ___ großen Aufträgen.',a:'mit'},
{en:'Who is in charge of the invoices?',hu:'Ki felel a számlákért?',de:'Wer ist ___ die Rechnungen zuständig?',a:'für'},
{en:'We’re very proud of the result.',hu:'Nagyon büszkék vagyunk az eredményre.',de:'Wir sind sehr stolz ___ das Ergebnis.',a:'auf'},
{en:'I’m very interested in further training.',hu:'Nagyon érdekel a továbbképzés.',de:'Ich habe großes Interesse ___ einer Weiterbildung.',a:'an',tip:{en:'The noun takes an + Dativ, the verb takes für.',hu:'A főnév an + Dativval áll, az ige für-rel.'}},
{en:'I’m convinced of this idea.',hu:'Meg vagyok győződve erről az ötletről.',de:'Ich bin ___ dieser Idee überzeugt.',a:'von'}]},
{title:{en:'Two-part connectors',hu:'Kétrészes kötőszók'},
targets:['sowohl die guten als auch die schlechten','nicht nur mit Produkten befasst sondern auch mit Menschen','weder einen Hut noch trockene Schuhe'],
text:{en:'Two-part connectors make you sound organised. sowohl … als auch and nicht nur … sondern auch add, and the second one puts the weight on the last part. weder … noch means neither … nor and already contains the “not”. zwar … aber admits one thing and answers with another. The two parts stand directly before the words they connect.',hu:'A kétrészes kötőszóktól rendezettnek hangzik, amit mondasz. A sowohl … als auch és a nicht nur … sondern auch hozzátesz, a második az utolsó részt hangsúlyozza. A weder … noch jelentése sem … sem, és már benne van a tagadás. A zwar … aber elismer valamit, és másvalamivel válaszol. A két rész közvetlenül azok előtt a szavak előtt áll, amelyeket összeköt.'},
table:[['','Teil 1','','Teil 2',''],['beides','*sowohl*','schnell','*als auch*','genau'],['und noch mehr','*nicht nur*','schnell,','*sondern auch*','genau'],['nichts davon','*weder*','schnell','*noch*','genau'],['eins von zwei','*entweder*','heute','*oder*','morgen'],['ja, aber','*zwar*','langsam,','*aber*','genau']],
examples:[{de:'Er verfügt nicht nur über Erfahrung, sondern auch über Humor.',en:'He has not only experience but also a sense of humour.',hu:'Nemcsak tapasztalata van, hanem humora is.'},{de:'Zwar bin ich neu hier, aber ich lerne schnell.',en:'I may be new here, but I learn fast.',hu:'Ugyan új vagyok itt, de gyorsan tanulok.'},{de:'Die Stelle ist sowohl spannend als auch gut bezahlt.',en:'The job is both exciting and well paid.',hu:'Az állás izgalmas is, és jól is fizet.'}],
drill:[{en:'The new solution is not only faster but also cheaper.',hu:'Az új megoldás nemcsak gyorsabb, hanem olcsóbb is.',de:'Die neue Lösung ist nicht nur schneller, ___ auch billiger.',a:'sondern'},
{en:'She speaks both Polish and Spanish.',hu:'Lengyelül is, spanyolul is beszél. (nő)',de:'Sie spricht sowohl Polnisch ___ auch Spanisch.',a:'als'},
{en:'There’s neither coffee nor tea here.',hu:'Itt se kávé, se tea nincs.',de:'Hier gibt es ___ Kaffee noch Tee.',a:'weder'},
{en:'The offer may be expensive, but it’s good.',hu:'Az ajánlat drága ugyan, de jó.',de:'Das Angebot ist ___ teuer, aber gut.',a:'zwar'},
{en:'We’ll meet either on Monday or on Wednesday.',hu:'Vagy hétfőn, vagy szerdán találkozunk.',de:'Wir treffen uns entweder am Montag ___ am Mittwoch.',a:'oder'}]},
{title:{en:'Verbs with a fixed preposition for the interview',hu:'Vonzatos igék az interjúhoz'},
targets:['um eine Stelle beworben','auf schwierige Beschwerden spezialisiert','verfüge nicht über','ein Jahr daran gearbeitet','mit Produkten befasst','eignen sich sehr gut für die Stelle','dazu können Sie gleich etwas beitragen'],
text:{en:'These eight sound professional at once. Two traps: arbeiten an takes the Dativ (an einem Projekt), eingehen auf takes the Akkusativ (auf eine Frage). And eingehen and beitragen split: Ich gehe gern darauf ein. Das trägt zum Erfolg bei.',hu:'Ez a nyolc rögtön szakszerűen hangzik. Két csapda: az arbeiten an Dativot kér (an einem Projekt), az eingehen auf Akkusativot (auf eine Frage). Az eingehen és a beitragen elválik: Ich gehe gern darauf ein. Das trägt zum Erfolg bei.'},
table:[['+ Akkusativ','','+ Dativ',''],['sich bewerben','*um* eine Stelle','arbeiten','*an* einem Projekt'],['verfügen','*über* Erfahrung','sich befassen','*mit* einem Thema'],['sich spezialisieren','*auf* kleine Firmen','beitragen','*zum* Erfolg'],['eingehen','*auf* eine Frage','',''],['sich eignen','*für* eine Aufgabe','','']],
examples:[{de:'Womit befassen Sie sich in Ihrer Abteilung?',en:'What do you deal with in your department? (polite)',hu:'Mivel foglalkozik az osztályán?'},{de:'Darauf gehe ich später noch ein.',en:'I’ll come to that later.',hu:'Arra később még kitérek.'},{de:'Jeder kann etwas dazu beitragen.',en:'Everybody can contribute something to it.',hu:'Mindenki hozzájárulhat valamivel.'}],
drill:[{en:'I’d like to apply for this position.',hu:'Szeretném megpályázni ezt az állást.',de:'Ich möchte mich ___ diese Stelle bewerben.',a:'um',ok:['auf']},
{en:'She has a good knowledge of statistics.',hu:'Jó statisztikai ismeretekkel rendelkezik. (nő)',de:'Sie verfügt ___ gute Kenntnisse in Statistik.',a:'über'},
{en:'Everybody contributed to the result.',hu:'Mindenki hozzájárult az eredményhez.',de:'Alle haben ___ Ergebnis beigetragen.',a:'zum',ok:['zu dem']},
{en:'He didn’t respond to that question.',hu:'Arra a kérdésre nem tért ki. (férfi)',de:'Auf diese Frage ist er nicht ___.',a:'eingegangen'},
{en:'This program is well suited to small teams.',hu:'Ez a program jól illik kis csapatokhoz.',de:'Dieses Programm eignet sich gut ___ kleine Teams.',a:'für'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The invitation by phone',hu:'A telefonos meghívás'},lines:[
{who:'Frau Seidel',de:'Guten Tag, Seidel von der Firma Nordlicht. Sie haben sich bei uns beworben.',en:'Hello, this is Seidel from Nordlicht. You applied to us. (polite)',hu:'Jó napot, Seidel vagyok a Nordlicht cégtől. Ön nálunk pályázott.'},
{who:'Tarek',de:'Ja, genau, um die Stelle im Einkauf. Schön, dass Sie anrufen!',en:'Yes, that’s right, for the job in purchasing. How nice of you to call! (polite)',hu:'Igen, így van, a beszerzési állásra. Örülök, hogy hív!'},
{who:'Frau Seidel',de:'Ihr Lebenslauf hat uns gefallen. Hätten Sie nächste Woche Zeit für ein Gespräch?',en:'We liked your CV. Would you have time for an interview next week? (polite)',hu:'Tetszett nekünk az önéletrajza. Volna ideje jövő héten egy beszélgetésre?'},
{who:'Tarek',de:'Sehr gern. Am liebsten Dienstag oder Mittwoch.',en:'I’d be delighted. Preferably Tuesday or Wednesday.',hu:'Nagyon szívesen. Leginkább kedden vagy szerdán.'},
{who:'Frau Seidel',de:'Dann Dienstag um elf. Es dauert ungefähr eine Stunde.',en:'Tuesday at eleven, then. It takes about an hour.',hu:'Akkor kedden tizenegykor. Körülbelül egy óráig tart.'},
{who:'Tarek',de:'Das passt gut. Darf ich fragen, mit wem ich sprechen werde?',en:'That suits me well. May I ask who I’ll be talking to?',hu:'Az jó. Megkérdezhetem, kivel fogok beszélni?'},
{who:'Frau Seidel',de:'Mit der Abteilungsleiterin und mit mir. Sie müssen nichts vorbereiten.',en:'With the head of department and with me. You don’t have to prepare anything. (polite)',hu:'Az osztályvezetővel és velem. Semmit sem kell előkészítenie.'},
{who:'Tarek',de:'Vielen Dank. Dann bis Dienstag!',en:'Thank you very much. See you on Tuesday, then!',hu:'Nagyon köszönöm. Akkor kedden találkozunk!'}]},
{title:{en:'After the interview',hu:'Az interjú után'},lines:[
{who:'Lea',de:'Und, wie ist dein Gespräch gelaufen?',en:'So, how did your interview go?',hu:'Na, hogy ment az interjúd?'},
{who:'Tarek',de:'Zunächst ziemlich gut. Bis zur Frage nach meinen Schwächen.',en:'Pretty well at first. Until the question about my weaknesses.',hu:'Eleinte egész jól. A gyengeségeimről szóló kérdésig.'},
{who:'Lea',de:'Was hast du geantwortet?',en:'What did you answer?',hu:'Mit válaszoltál?'},
{who:'Tarek',de:'Dass ich Namen vergesse. Und dann habe ich die Chefin mit dem falschen Namen angesprochen.',en:'That I forget names. And then I called the boss by the wrong name.',hu:'Hogy elfelejtem a neveket. Aztán rossz néven szólítottam a főnöknőt.'},
{who:'Lea',de:'Oje. Und wie hat sie reagiert?',en:'Oh dear. And how did she react?',hu:'Jaj! És ő hogy reagált?'},
{who:'Tarek',de:'Sie hat gelacht und gesagt, dass ich wenigstens ehrlich bin. Montag fange ich an.',en:'She laughed and said that at least I’m honest. I start on Monday.',hu:'Nevetett, és azt mondta, hogy legalább őszinte vagyok. Hétfőn kezdek.'}]}
],
sort:[
{title:{en:'Which preposition belongs to it?',hu:'Melyik elöljáró tartozik hozzá?'},buckets:['für','mit','an','auf'],items:[['zuständig',0],['Erfahrung',1],['stolz',3],['Interesse',2],['zufrieden',1],['verantwortlich',0],['beteiligt',2],['spezialisiert',3],['beschäftigt',1],['der Grund',0],['interessiert',2],['neugierig',3]]},
{title:{en:'When was that?',hu:'Mikor volt ez?'},buckets:[{en:'over',hu:'elmúlt'},{en:'from then until now',hu:'azóta, máig'},{en:'now',hu:'most'}],items:[['damals',0],['seitdem',1],['derzeit',2],['nach meinem Abschluss',0],['seit 2021',1],['zurzeit',2],['vor drei Jahren',0],['seither',1],['momentan',2],['zunächst',0]]}
],
spot:[
{de:'Ich bin zuständig von der Planung.',bad:'von',fix:'Ich bin zuständig für die Planung.',en:'I’m in charge of the planning.',hu:'Én felelek a tervezésért.',why:{en:'zuständig takes für + Akkusativ',hu:'a zuständig vonzata für + Akkusativ'}},
{de:'Nachdem wir lange gewartet haben, kam endlich der Chef.',bad:'haben',fix:'Nachdem wir lange gewartet hatten, kam endlich der Chef.',en:'After we had waited for a long time, the boss finally came.',hu:'Miután sokáig vártunk, végre megjött a főnök.',why:{en:'the waiting came before the past event, so hatten',hu:'a várakozás megelőzte a másik múltbeli eseményt, ezért hatten'}},
{de:'Seitdem arbeite ich hier, habe ich viel gelernt.',bad:'arbeite',fix:'Seitdem ich hier arbeite, habe ich viel gelernt.',en:'Since I’ve been working here, I’ve learned a lot.',hu:'Mióta itt dolgozom, sokat tanultam.',why:{en:'here seitdem starts a clause, so its verb goes to the end',hu:'itt a seitdem mellékmondatot kezd, ezért az ige a végére kerül'}},
{de:'Die Arbeit ist nicht nur interessant, aber auch gut bezahlt.',bad:'aber',fix:'Die Arbeit ist nicht nur interessant, sondern auch gut bezahlt.',en:'The work is not only interesting but also well paid.',hu:'A munka nemcsak érdekes, hanem jól is fizetik.',why:{en:'nicht nur always goes with sondern auch',hu:'a nicht nur párja mindig sondern auch'}},
{de:'Sowohl der Chef und auch das Team waren zufrieden.',bad:'und',fix:'Sowohl der Chef als auch das Team waren zufrieden.',en:'Both the boss and the team were satisfied.',hu:'A főnök is és a csapat is elégedett volt.',why:{en:'sowohl goes with als auch',hu:'a sowohl párja als auch'}},
{de:'Sie verfügt auf viel Erfahrung.',bad:'auf',fix:'Sie verfügt über viel Erfahrung.',en:'She has a lot of experience.',hu:'Sok tapasztalattal rendelkezik. (nő)',why:{en:'verfügen takes über',hu:'a verfügen vonzata über'}},
{de:'Ich interessiere mich an dieser Aufgabe.',bad:'an',fix:'Ich interessiere mich für diese Aufgabe.',en:'I’m interested in this task.',hu:'Érdekel ez a feladat.',why:{en:'the verb takes für; only Interesse and interessiert take an',hu:'az ige für-rel áll; csak az Interesse és az interessiert kap an-t'}},
{de:'Wir arbeiten seit einem Jahr auf diesem Projekt.',bad:'auf',fix:'Wir arbeiten seit einem Jahr an diesem Projekt.',en:'We’ve been working on this project for a year.',hu:'Egy éve dolgozunk ezen a projekten.',why:{en:'to work on something is arbeiten an',hu:'dolgozni valamin: arbeiten an'}}
],
truefalse:[
{de:'Die Anzeige war schon fast fünfzig Jahre alt.',ok:true,en:'The advertisement was almost fifty years old.',hu:'A hirdetés már majdnem ötvenéves volt.'},
{de:'Das Gespräch findet im Büro der Chefinnen statt.',ok:false,en:'The interview takes place in the bosses’ office.',hu:'Az interjú a főnöknők irodájában zajlik.',why:{en:'It takes place in the courtyard, in the rain.',hu:'Az udvaron zajlik, az esőben.'}},
{de:'Nora hat früher in einem Möbelhaus gearbeitet.',ok:true,en:'Nora used to work in a furniture store.',hu:'Nora régebben egy bútoráruházban dolgozott.'},
{de:'Nora sagt, dass sie zu schnell ungeduldig wird.',ok:false,en:'Nora says that she gets impatient too quickly.',hu:'Nora azt mondja, hogy túl gyorsan elfogy a türelme.',why:{en:'She says that she listens for too long.',hu:'Azt mondja, túl sokáig hallgat meg másokat.'}},
{de:'Ein Bewerber fand geschlossene Schirme moderner.',ok:true,en:'One applicant thought closed umbrellas were more modern.',hu:'Az egyik pályázó modernebbnek tartotta a csukott ernyőket.'},
{de:'Nora lobt zunächst die Farbe des Schirms.',ok:false,en:'At first Nora praises the colour of the umbrella.',hu:'Nora először megdicséri az ernyő színét.',why:{en:'She says honestly that it won’t open.',hu:'Őszintén megmondja, hogy nem nyílik ki.'}},
{de:'Der rote Schirm geht am Ende doch noch auf.',ok:true,en:'In the end the red umbrella opens after all.',hu:'A piros ernyő a végén mégis kinyílik.'},
{de:'Nora soll in der Fabrik Griffe polieren.',ok:false,en:'Nora is supposed to polish handles in the factory.',hu:'Norának fogantyúkat kell políroznia a gyárban.',why:{en:'That was the job in 1975; hers has yet to be invented.',hu:'Az az 1975-ös állás volt; az övét még ki kell találni.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to apply for a job',hu:'megpályázni egy állást',de:'sich um eine Stelle ___',a:'bewerben'},
{en:'to hold a conversation',hu:'beszélgetést folytatni',de:'ein Gespräch ___',a:'führen'},
{en:'to have a lot of experience',hu:'nagy tapasztalattal rendelkezni',de:'über viel Erfahrung ___',a:'verfügen'},
{en:'to contribute to the success',hu:'hozzájárulni a sikerhez',de:'zum Erfolg ___',a:'beitragen'},
{en:'to respond to a question',hu:'kitérni egy kérdésre',de:'auf eine Frage ___',a:'eingehen'},
{en:'to handle a complaint',hu:'elintézni egy panaszt',de:'eine Beschwerde ___',a:'bearbeiten'},
{en:'to work on a project',hu:'egy projekten dolgozni',de:'an einem Projekt ___',a:'arbeiten'},
{en:'to admit a mistake',hu:'beismerni egy hibát',de:'einen Fehler ___',a:'zugeben'},
{en:'to take on responsibility',hu:'felelősséget vállalni',de:'Verantwortung ___',a:'übernehmen'},
{en:'to deal with a topic',hu:'foglalkozni egy témával',de:'sich mit einem Thema ___',a:'befassen'}
],
gaps:[
{en:'I have a job interview at a bank tomorrow.',hu:'Holnap állásinterjúm van egy banknál.',de:'Morgen habe ich ein ___ bei einer Bank.',a:'Vorstellungsgespräch',ok:['Bewerbungsgespräch','Jobinterview']},
{en:'Eighty people have applied for this job.',hu:'Nyolcvanan pályázták meg ezt az állást.',de:'Auf diese ___ haben sich achtzig Leute beworben.',a:'Stelle',ok:['Position']},
{en:'Please send us your CV as a PDF. (polite)',hu:'Kérjük, küldje el nekünk az önéletrajzát PDF-ben.',de:'Bitte schicken Sie uns Ihren ___ als PDF.',a:'Lebenslauf'},
{en:'You need a lot of patience with small children.',hu:'Kisgyerekekhez sok türelem kell.',de:'Mit kleinen Kindern braucht man viel ___.',a:'Geduld'},
{en:'What’s your honest opinion of this draft?',hu:'Mi az őszinte véleményed erről a vázlatról?',de:'Was ist deine ehrliche ___ zu diesem Entwurf?',a:'Meinung'},
{en:'We take every complaint seriously.',hu:'Minden panaszt komolyan veszünk.',de:'Wir nehmen jede ___ ernst.',a:'Beschwerde'},
{en:'He claims that he never got the email.',hu:'Azt állítja, hogy sosem kapta meg az e-mailt. (férfi)',de:'Er ___, dass er die E-Mail nie bekommen hat.',a:'behauptet'},
{en:'My boss rarely praises me, but when she does, she means it.',hu:'A főnököm ritkán dicsér meg, de ha igen, akkor komolyan.',de:'Meine Chefin ___ mich selten, aber wenn, dann richtig.',a:'lobt'},
{en:'The file won’t open. Can you send it again?',hu:'Nem nyílik meg a fájl. El tudod küldeni még egyszer?',de:'Die Datei geht nicht ___. Kannst du sie noch einmal schicken?',a:'auf'},
{en:'Her argument was very convincing.',hu:'Az érve nagyon meggyőző volt. (nő)',de:'Ihr Argument war sehr ___.',a:'überzeugend'},
{en:'At first I was in sales, then in purchasing.',hu:'Eleinte az értékesítésen voltam, aztán a beszerzésen.',de:'Ich war ___ im Vertrieb, dann im Einkauf.',a:'zunächst',ok:['zuerst','erst','anfangs']},
{en:'Be honest: do you like the suggestion?',hu:'Légy őszinte: tetszik a javaslat?',de:'Sei ___: Gefällt dir der Vorschlag?',a:'ehrlich'}
],

/* ---------- Build ---------- */
build:[
{en:'Since then I’ve been leading a small team in Graz.',hu:'Azóta egy kis csapatot vezetek Grazban.',de:'Seitdem leite ich ein kleines Team in Graz.',ok:['Seitdem leite ich in Graz ein kleines Team.','Ich leite seitdem ein kleines Team in Graz.','Ich leite seitdem in Graz ein kleines Team.','In Graz leite ich seitdem ein kleines Team.']},
{en:'I have a very good knowledge of accounting.',hu:'Nagyon jó könyvelési ismeretekkel rendelkezem.',de:'Ich verfüge über sehr gute Kenntnisse in der Buchhaltung.',ok:['In der Buchhaltung verfüge ich über sehr gute Kenntnisse.']},
{en:'After I had resigned, I slept for a long time.',hu:'Miután felmondtam, sokat aludtam.',de:'Nachdem ich gekündigt hatte, habe ich lange geschlafen.',ok:['Ich habe lange geschlafen, nachdem ich gekündigt hatte.']},
{en:'What are you in charge of in your team? (polite)',hu:'Miért felel a csapatában? (magázva)',de:'Wofür sind Sie in Ihrem Team zuständig?'},
{en:'That was not only expensive but also unnecessary.',hu:'Ez nemcsak drága volt, hanem fölösleges is.',de:'Das war nicht nur teuer, sondern auch überflüssig.',ok:['Das war nicht nur überflüssig, sondern auch teuer.']},
{en:'Which project are you working on at present? (polite)',hu:'Melyik projekten dolgozik jelenleg? (magázva)',de:'An welchem Projekt arbeiten Sie derzeit?'},
{en:'Everybody in the department contributed to it.',hu:'Az osztályon mindenki hozzájárult.',de:'Dazu haben alle in der Abteilung beigetragen.',ok:['Alle in der Abteilung haben dazu beigetragen.','In der Abteilung haben alle dazu beigetragen.']},
{en:'Could you go into this point once more? (polite)',hu:'Kitérne még egyszer erre a pontra? (magázva)',de:'Könnten Sie auf diesen Punkt noch einmal eingehen?',ok:['Könnten Sie noch einmal auf diesen Punkt eingehen?']},
{en:'We dealt with this question for a long time.',hu:'Sokáig foglalkoztunk ezzel a kérdéssel.',de:'Mit dieser Frage haben wir uns lange befasst.',ok:['Wir haben uns lange mit dieser Frage befasst.','Wir haben uns mit dieser Frage lange befasst.','Lange haben wir uns mit dieser Frage befasst.']},
{en:'You only have a few seconds for the first impression.',hu:'Az első benyomásra csak néhány másodperced van.',de:'Für den ersten Eindruck hat man nur wenige Sekunden.',ok:['Man hat nur wenige Sekunden für den ersten Eindruck.','Man hat für den ersten Eindruck nur wenige Sekunden.','Nur wenige Sekunden hat man für den ersten Eindruck.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ ich mein Studium beendet hatte, bin ich nach Köln gezogen.',options:['Nachdem','Anschließend','Danach','Derzeit'],a:0,en:'After I had finished my studies, I moved to Cologne.',hu:'Miután befejeztem az egyetemet, Kölnbe költöztem.',why:{en:'The verb is at the end and one step further back in time: nachdem',hu:'Az ige a végén áll, és egy lépéssel régebbi múltban: nachdem'}},
{de:'Ich war zwei Jahre im Vertrieb. ___ habe ich in den Einkauf gewechselt.',options:['Nachdem','Während','Anschließend','Bevor'],a:2,en:'I was in sales for two years. After that I moved to purchasing.',hu:'Két évig az értékesítésen voltam. Ezt követően a beszerzéshez kerültem.',why:{en:'The verb comes right after the gap; the other three send it to the end',hu:'Az ige rögtön a hézag után áll; a másik három a végére küldené'}},
{de:'2022 habe ich die Leitung übernommen. ___ sind die Beschwerden stark zurückgegangen.',options:['Nachdem','Seitdem','Zunächst','Obwohl'],a:1,en:'In 2022 I took over as head. Since then complaints have dropped sharply.',hu:'2022-ben átvettem a vezetést. Azóta erősen csökkentek a panaszok.',why:{en:'From then until now, with the verb right after it: seitdem',hu:'Azóta máig, és rögtön utána áll az ige: seitdem'}},
{de:'Im Moment ist viel los: Ich arbeite ___ an drei Projekten gleichzeitig.',options:['nachdem','damals','bevor','derzeit'],a:3,en:'There’s a lot going on: at present I’m working on three projects at once.',hu:'Most sok a dolog: jelenleg három projekten dolgozom egyszerre.',why:{en:'It is happening now, and the verb is in the present: derzeit',hu:'Most történik, és az ige jelen időben áll: derzeit'}},
{de:'Das neue System ist nicht nur sicherer, ___ auch einfacher.',options:['aber','und','als','sondern'],a:3,en:'The new system is not only safer but also simpler.',hu:'Az új rendszer nemcsak biztonságosabb, hanem egyszerűbb is.',why:{en:'nicht nur has one partner only: sondern auch',hu:'A nicht nur egyetlen párja: sondern auch'}},
{de:'Sie hat sowohl im Verkauf ___ in der Planung gearbeitet.',options:['als auch','und auch','sondern auch','noch'],a:0,en:'She has worked both in sales and in planning.',hu:'Az értékesítésen is, a tervezésen is dolgozott.',why:{en:'sowohl has one partner only: als auch',hu:'A sowohl egyetlen párja: als auch'}},
{de:'Im Gespräch war er weder nervös ___ unhöflich.',options:['oder','und','noch','sondern'],a:2,en:'In the interview he was neither nervous nor rude.',hu:'Az interjún se ideges, se udvariatlan nem volt.',why:{en:'weder has one partner only: noch',hu:'A weder egyetlen párja: noch'}},
{de:'Die Bezahlung ist zwar nicht hoch, ___ das Team ist großartig.',options:['sondern','aber','obwohl','trotzdem'],a:1,en:'The pay may not be high, but the team is great.',hu:'A fizetés ugyan nem magas, de a csapat nagyszerű.',why:{en:'zwar admits something, and aber answers it; obwohl would send the verb to the end',hu:'A zwar elismer valamit, az aber válaszol rá; az obwohl a végére küldené az igét'}}
],
connect:[
{x:'Ich habe die Schule beendet.',y:'Ich bin ein Jahr gereist.',use:'nachdem',de:'Nachdem ich die Schule beendet hatte, bin ich ein Jahr gereist.',ok:['Ich bin ein Jahr gereist, nachdem ich die Schule beendet hatte.'],en:'After I had finished school, I travelled for a year.',hu:'Miután befejeztem az iskolát, egy évig utaztam.'},
{x:'Er hat in Linz studiert.',y:'Er hat drei Jahre in einer Bank gearbeitet.',use:'anschließend',de:'Er hat in Linz studiert und anschließend drei Jahre in einer Bank gearbeitet.',ok:['Er hat in Linz studiert, anschließend hat er drei Jahre in einer Bank gearbeitet.','Er hat in Linz studiert, er hat anschließend drei Jahre in einer Bank gearbeitet.','Er hat in Linz studiert und hat anschließend drei Jahre in einer Bank gearbeitet.'],en:'He studied in Linz and after that worked in a bank for three years.',hu:'Linzben tanult, ezt követően pedig három évig egy bankban dolgozott. (férfi)'},
{x:'Sie spricht Türkisch.',y:'Sie spricht Französisch.',use:'sowohl … als auch',de:'Sie spricht sowohl Türkisch als auch Französisch.',ok:['Sie spricht sowohl Französisch als auch Türkisch.'],en:'She speaks both Turkish and French.',hu:'Törökül is, franciául is beszél. (nő)'},
{x:'Die Lösung ist günstig.',y:'Sie ist schnell.',use:'nicht nur … sondern auch',de:'Die Lösung ist nicht nur günstig, sondern auch schnell.',ok:['Die Lösung ist nicht nur schnell, sondern auch günstig.'],en:'The solution is not only cheap but also fast.',hu:'A megoldás nemcsak olcsó, hanem gyors is.'},
{x:'Ich leite das Team seit März.',y:'Ich schlafe schlechter.',use:'seitdem',de:'Ich leite das Team seit März, seitdem schlafe ich schlechter.',ok:['Ich leite das Team seit März, ich schlafe seitdem schlechter.','Seitdem ich das Team leite, schlafe ich schlechter.','Ich schlafe schlechter, seitdem ich das Team leite.'],en:'I’ve been leading the team since March, and since then I’ve slept worse.',hu:'Március óta vezetem a csapatot, azóta rosszabbul alszom.'},
{x:'Ich habe keine Zeit.',y:'Ich habe keine Lust.',use:'weder … noch',de:'Ich habe weder Zeit noch Lust.',ok:['Ich habe weder Lust noch Zeit.'],en:'I have neither the time nor the desire.',hu:'Se időm, se kedvem.'},
{x:'Wir haben ein Jahr daran gearbeitet.',y:'Das Modell war endlich fertig.',use:'nachdem',de:'Nachdem wir ein Jahr daran gearbeitet hatten, war das Modell endlich fertig.',ok:['Das Modell war endlich fertig, nachdem wir ein Jahr daran gearbeitet hatten.'],en:'After we had worked on it for a year, the model was finally ready.',hu:'Miután egy évig dolgoztunk rajta, végre elkészült a modell.'},
{x:'Die Aufgabe ist interessant.',y:'Sie ist schlecht bezahlt.',use:'zwar … aber',de:'Die Aufgabe ist zwar interessant, aber schlecht bezahlt.',ok:['Die Aufgabe ist zwar interessant, aber sie ist schlecht bezahlt.','Zwar ist die Aufgabe interessant, aber (sie ist) schlecht bezahlt.'],en:'The task may be interesting, but it’s badly paid.',hu:'A feladat ugyan érdekes, de rosszul fizetik.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I’m applying for this position.',hu:'Megpályázom ezt az állást.',de:'Ich bewerbe mich um diese Stelle.',ok:['Ich bewerbe mich [um/auf/für] diese [Stelle/Position].']},
{en:'What are you working on at present?',hu:'Min dolgozol jelenleg?',de:'Woran arbeitest du derzeit?',ok:['Woran arbeitest du [zurzeit/momentan/gerade/aktuell/im Moment/im Augenblick]?','An was arbeitest du [derzeit/zurzeit/gerade/im Moment]?'],tip:{en:'arbeiten an, so woran.',hu:'arbeiten an, tehát woran.'}},
{en:'I have a lot of experience with customers.',hu:'Sok tapasztalatom van ügyfelekkel.',de:'Ich habe viel Erfahrung mit Kunden.',ok:['Ich habe viel Erfahrung im Umgang mit Kunden.','Ich verfüge über viel Erfahrung (im Umgang) mit Kunden.']},
{en:'After my degree I first worked in a small company.',hu:'A diploma után eleinte egy kis cégnél dolgoztam.',de:'Nach meinem Abschluss habe ich zunächst in einer kleinen Firma gearbeitet.',ok:['Nach meinem [Abschluss/Studium] habe ich [zunächst/zuerst] [in einer kleinen Firma/in einem kleinen Unternehmen/bei einer kleinen Firma] gearbeitet.','Nach dem Studium habe ich [zunächst/zuerst] [in einer kleinen Firma/in einem kleinen Unternehmen] gearbeitet.','Nach meinem Abschluss arbeitete ich [zunächst/zuerst] [in einer kleinen Firma/in einem kleinen Unternehmen].']},
{en:'Who is in charge of the budget?',hu:'Ki felel a költségvetésért?',de:'Wer ist für das Budget zuständig?',ok:['Wer ist [zuständig/verantwortlich] für das Budget?','Wer ist für das Budget verantwortlich?']},
{en:'She not only listens, she also asks good questions.',hu:'Nemcsak odafigyel, hanem jó kérdéseket is tesz fel. (nő)',de:'Sie hört nicht nur zu, sondern stellt auch gute Fragen.',ok:['Sie hört nicht nur zu, sie stellt auch gute Fragen.','Sie hört nicht nur zu, sondern sie stellt auch gute Fragen.']},
{en:'That contributed a lot to the success.',hu:'Ez sokban hozzájárult a sikerhez.',de:'Das hat viel zum Erfolg beigetragen.',ok:['Das hat [sehr/stark] zum Erfolg beigetragen.','Das trug viel zum Erfolg bei.']},
{en:'I’d like to go into your question.',hu:'Szeretnék kitérni a kérdésedre.',de:'Ich möchte auf deine Frage eingehen.',ok:['Ich würde [gern/gerne] auf deine Frage eingehen.','Auf deine Frage möchte ich eingehen.']},
{en:'One of my strengths is patience.',hu:'Az egyik erősségem a türelem.',de:'Eine meiner Stärken ist Geduld.',ok:['Eine meiner Stärken ist (die) Geduld.','Eine von meinen Stärken ist (die) Geduld.','Geduld ist eine meiner Stärken.']},
{en:'Since then a lot has changed.',hu:'Azóta sok minden megváltozott.',de:'Seitdem hat sich viel verändert.',ok:['[Seitdem/Seither] hat sich [viel/vieles] [verändert/geändert].','Es hat sich [seitdem/seither] viel [verändert/geändert].']},
{en:'You’re very well suited to this task.',hu:'Nagyon alkalmas vagy erre a feladatra.',de:'Du eignest dich sehr gut für diese Aufgabe.',ok:['Du bist sehr gut für diese Aufgabe geeignet.','Du bist für diese Aufgabe sehr gut geeignet.']},
{en:'He claims that he solved the problem alone.',hu:'Azt állítja, hogy egyedül oldotta meg a problémát. (férfi)',de:'Er behauptet, dass er das Problem allein gelöst hat.',ok:['Er behauptet, das Problem allein gelöst zu haben.','Er behauptet, er [hat/habe] das Problem allein gelöst.']}
],
fromStory:[
{en:'It’s supposed to rain.',hu:'Állítólag esni fog.',de:'Es soll regnen.'},
{en:'Tell us something about yourself. (polite)',hu:'Meséljen magáról valamit. (magázva)',de:'Erzählen Sie etwas über sich'},
{en:'At present I’m helping out in the lost property office at the station.',hu:'Jelenleg a pályaudvari talált tárgyak osztályán segítek ki.',de:'Derzeit helfe ich im Fundbüro am Bahnhof aus.'},
{en:'What is your greatest weakness? (polite)',hu:'Mi a legnagyobb gyengesége? (magázva)',de:'Was ist Ihre größte Schwäche?'},
{en:'We’ve been working on it for a year.',hu:'Egy évig dolgoztunk rajta.',de:'Wir haben ein Jahr daran gearbeitet.'},
{en:'I think you’re very well suited to the job. (polite)',hu:'Szerintem Ön nagyon alkalmas az állásra.',de:'Ich finde, Sie eignen sich sehr gut für die Stelle.'}
],

/* ---------- Talk ---------- */
talk:{de:'Stellen Sie sich bitte vor: Was haben Sie bisher gemacht, und was können Sie besonders gut?',en:'Please introduce yourself: what have you done so far, and what are you particularly good at? (interview)',hu:'Kérem, mutatkozzon be: mit csinált eddig, és miben különösen jó? (interjú)',
steps:[
{name:{en:'Then: how you began',hu:'Akkor: hogyan kezdted'},say:['Nach meinem Abschluss habe ich zunächst …','Dort war ich für … zuständig.']},
{name:{en:'Next: what followed',hu:'Aztán: mi következett'},say:['Anschließend …','Nachdem ich … hatte, …','Seitdem …']},
{name:{en:'Now: what you do',hu:'Most: mit csinálsz'},say:['Derzeit arbeite ich an …','Dabei befasse ich mich vor allem mit …']},
{name:{en:'What you are good at, with an example',hu:'Miben vagy jó, egy példával'},say:['Eine meiner Stärken ist …','Ich kann nicht nur …, sondern auch …','Damit habe ich dazu beigetragen, dass …']}],
words:['zunächst','anschließend','seitdem','derzeit','zuständig für','Erfahrung mit','arbeiten an','die Stärke','nicht nur … sondern auch','beitragen zu'],
model:'Sehr gern. Nach meinem Abschluss habe ich zunächst in einem kleinen Verlag angefangen. Dort war ich für die Organisation von Lesungen zuständig. Nachdem ich drei Jahre lang Säle, Hotels und nervöse Autoren betreut hatte, wollte ich größere Veranstaltungen planen. Anschließend bin ich deshalb zu einer Agentur gewechselt. Seitdem habe ich mich auf Kongresse spezialisiert. Derzeit arbeite ich an einer Konferenz mit vierhundert Gästen. Dabei befasse ich mich vor allem mit dem Zeitplan und mit den Kosten. Eine meiner Stärken ist, dass ich ruhig bleibe, wenn etwas schiefgeht. Im letzten Herbst ist zum Beispiel am ersten Tag der Strom ausgefallen. Ich konnte nicht nur schnell einen zweiten Raum finden, sondern auch das Programm so ändern, dass niemand warten musste. Damit habe ich dazu beigetragen, dass der Kunde sofort wieder bei uns gebucht hat. Jetzt suche ich eine Aufgabe, bei der ich mehr Verantwortung übernehmen kann.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Voicemail',hu:'Hangüzenet'},setting:{en:'You have applied for a job. The company calls while you are out.',hu:'Megpályáztál egy állást. A cég akkor hív, amikor nem vagy otthon.'},lines:[
{who:'Herr Aydin',de:'Guten Tag, mein Name ist Aydin, ich rufe von der Firma Holzmann an. Sie haben sich bei uns um die Stelle in der Projektplanung beworben.',en:'Hello, my name is Aydin, I’m calling from Holzmann. You applied to us for the position in project planning. (polite)',hu:'Jó napot, Aydin vagyok a Holzmann cégtől. Ön nálunk pályázott a projekttervezési állásra.'},
{who:'Herr Aydin',de:'Eigentlich waren wir für Mittwoch um neun verabredet. Leider ist unsere Abteilungsleiterin krank geworden, deshalb müssen wir das Gespräch verschieben.',en:'We had actually agreed on Wednesday at nine. Unfortunately our head of department has fallen ill, so we have to postpone the interview.',hu:'Eredetileg szerda kilencben állapodtunk meg. Sajnos az osztályvezetőnk megbetegedett, ezért el kell halasztanunk a beszélgetést.'},
{who:'Herr Aydin',de:'Ginge es bei Ihnen auch am Freitag, entweder um zehn oder um vierzehn Uhr? Das Gespräch findet nicht in der Zentrale statt, sondern im neuen Gebäude gegenüber, dritter Stock.',en:'Would Friday also work for you, either at ten or at two? The interview isn’t taking place at head office but in the new building opposite, third floor. (polite)',hu:'Megfelelne Önnek a péntek is, tízkor vagy két órakor? A beszélgetés nem a központban lesz, hanem az új épületben szemben, a harmadik emeleten.'},
{who:'Herr Aydin',de:'Sie brauchen weder Zeugnisse noch einen Vortrag mitzubringen. Schön wäre es aber, wenn Sie uns ein Projekt beschreiben könnten, an dem Sie zuletzt gearbeitet haben.',en:'You don’t need to bring certificates or a presentation. But it would be nice if you could describe a project you worked on recently. (polite)',hu:'Sem bizonyítványokat, sem előadást nem kell hoznia. De jó lenne, ha be tudna mutatni egy projektet, amelyen legutóbb dolgozott.'},
{who:'Herr Aydin',de:'Bitte rufen Sie mich bis morgen Mittag kurz zurück. Vielen Dank und auf Wiederhören.',en:'Please call me back briefly by noon tomorrow. Thank you and goodbye. (polite)',hu:'Kérem, hívjon vissza holnap délig. Köszönöm, viszonthallásra.'}],
questions:[
{q:'Warum wird das Gespräch verschoben?',en:'Why is the interview being postponed?',hu:'Miért halasztják el az interjút?',options:['Die Leiterin ist krank.','Der Raum ist besetzt.','Herr Aydin ist im Urlaub.'],a:0},
{q:'Wo findet es statt?',en:'Where does it take place?',hu:'Hol lesz?',options:['In der Zentrale','Am Telefon','Im Gebäude gegenüber'],a:2},
{q:'Was soll man vorbereiten?',en:'What should you prepare?',hu:'Mit kell előkészíteni?',options:['Einen Vortrag mit Folien','Ein Beispiel aus der eigenen Arbeit','Alle Zeugnisse'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A career adviser answers questions on the radio.',hu:'Egy karrier-tanácsadó válaszol a rádióban.'},lines:[
{who:'Moderatorin',de:'Herr Brückner, Sie haben mehr als tausend Vorstellungsgespräche geführt. Welche Frage beantworten die meisten schlecht?',en:'Mr Brückner, you’ve held more than a thousand job interviews. Which question do most people answer badly? (polite)',hu:'Brückner úr, Ön több mint ezer állásinterjút tartott. Melyik kérdésre válaszolnak a legtöbben rosszul?'},
{who:'Herr Brückner',de:'Die allererste: „Erzählen Sie etwas über sich.“ Viele lesen dann ihren Lebenslauf vor. Den kenne ich aber schon.',en:'The very first one: “Tell us something about yourself.” Many then read out their CV. But I already know that.',hu:'A legelsőre: „Meséljen magáról.” Sokan ilyenkor felolvassák az önéletrajzukat. Csakhogy azt én már ismerem.'},
{who:'Moderatorin',de:'Und was wäre besser?',en:'And what would be better?',hu:'És mi lenne jobb?'},
{who:'Herr Brückner',de:'Drei Schritte, eine Minute. Erstens: Was machen Sie derzeit? Zweitens: Was haben Sie vorher gelernt, das dazu passt? Drittens: Warum sitzen Sie heute hier? Das reicht.',en:'Three steps, one minute. First: what do you do at present? Second: what did you learn before that fits? Third: why are you sitting here today? That’s enough. (polite)',hu:'Három lépés, egy perc. Először: mivel foglalkozik jelenleg? Másodszor: mit tanult korábban, ami ide illik? Harmadszor: miért ül ma itt? Ennyi elég.'},
{who:'Moderatorin',de:'Was sagt man, wenn nach Schwächen gefragt wird?',en:'What do you say when they ask about weaknesses?',hu:'Mit mond az ember, ha a gyengeségeiről kérdezik?'},
{who:'Herr Brückner',de:'Bitte nicht: „Ich bin zu perfekt.“ Das behaupten alle, und niemand glaubt es. Nennen Sie lieber eine echte, kleine Schwäche und erzählen Sie anschließend, was Sie dagegen tun.',en:'Please not: “I’m too much of a perfectionist.” Everybody claims that, and nobody believes it. Better to name a real, small weakness and then say what you’re doing about it. (polite)',hu:'Csak azt ne: „Túlságosan maximalista vagyok.” Ezt mindenki állítja, és senki sem hiszi el. Inkább nevezzen meg egy valódi, kis gyengeséget, aztán mondja el, mit tesz ellene.'},
{who:'Moderatorin',de:'Und wenn man etwas nicht weiß?',en:'And if you don’t know something?',hu:'És ha az ember nem tud valamit?'},
{who:'Herr Brückner',de:'Dann sagt man das. Ein ehrliches „Das weiß ich nicht, aber ich würde es so herausfinden“ ist überzeugender als eine erfundene Antwort. Und noch etwas: Machen Sie Pausen. Wer nachdenkt, wirkt nicht unsicher, sondern interessiert.',en:'Then you say so. An honest “I don’t know that, but this is how I’d find out” is more convincing than an invented answer. And one more thing: take pauses. Somebody who thinks doesn’t seem unsure but interested. (polite)',hu:'Akkor ezt mondja. Egy őszinte „Ezt nem tudom, de így járnék utána” meggyőzőbb, mint egy kitalált válasz. És még valami: tartson szüneteket. Aki gondolkodik, nem bizonytalannak tűnik, hanem érdeklődőnek.'}],
questions:[
{q:'Was machen viele bei der ersten Frage falsch?',en:'What do many people do wrong with the first question?',hu:'Mit rontanak el sokan az első kérdésnél?',options:['Sie sprechen zu leise.','Sie wiederholen den Lebenslauf.','Sie erzählen von der Familie.'],a:1},
{q:'Womit soll die Antwort beginnen?',en:'What should the answer begin with?',hu:'Mivel kezdődjön a válasz?',options:['Mit der aktuellen Tätigkeit','Mit der Schulzeit','Mit den Schwächen'],a:0},
{q:'Welche Schwäche soll man nennen?',en:'Which weakness should you name?',hu:'Milyen gyengeséget érdemes említeni?',options:['Gar keine','Dass man zu perfekt ist','Eine kleine, aber echte'],a:2},
{q:'Was hält Herr Brückner von Pausen?',en:'What does Mr Brückner think of pauses?',hu:'Mit gondol Brückner úr a szünetekről?',options:['Sie zeigen Interesse.','Sie wirken unsicher.','Man soll sie vermeiden.'],a:0}]},
{kind:{en:'Interview',hu:'Interjú'},setting:{en:'Part of a job interview in a bicycle company.',hu:'Részlet egy állásinterjúból egy kerékpárcégnél.'},lines:[
{who:'Frau Lindner',de:'Sie schreiben, dass Sie zuletzt im Lager gearbeitet haben. Was genau haben Sie dort gemacht?',en:'You write that you most recently worked in the warehouse. What exactly did you do there? (polite)',hu:'Azt írja, hogy legutóbb a raktárban dolgozott. Pontosan mit csinált ott?'},
{who:'Emre',de:'Zunächst habe ich Pakete gepackt. Nach einem halben Jahr war ich für die Planung der Schichten zuständig, weil ich gemerkt hatte, dass freitags immer zu wenige Leute da waren.',en:'At first I packed parcels. After six months I was in charge of planning the shifts, because I had noticed that there were always too few people on Fridays.',hu:'Eleinte csomagoltam. Fél év után én feleltem a műszakok tervezéséért, mert észrevettem, hogy péntekenként mindig kevesen voltunk.'},
{who:'Frau Lindner',de:'Und das hat Ihnen niemand gesagt?',en:'And nobody had told you that? (polite)',hu:'És ezt senki sem mondta Önnek?'},
{who:'Emre',de:'Nein. Ich habe eine Liste gemacht und sie meiner Chefin gezeigt. Anschließend haben wir den Plan geändert. Seitdem gehen die Pakete am selben Tag raus.',en:'No. I made a list and showed it to my boss. After that we changed the plan. Since then the parcels go out the same day.',hu:'Nem. Készítettem egy listát, és megmutattam a főnökömnek. Ezt követően megváltoztattuk a beosztást. Azóta a csomagok még aznap elmennek.'},
{who:'Frau Lindner',de:'Das gefällt mir. Verfügen Sie auch über Erfahrung mit Kunden?',en:'I like that. Do you also have experience with customers? (polite)',hu:'Ez tetszik. Van tapasztalata ügyfelekkel is?'},
{who:'Emre',de:'Direkt mit Kunden bisher kaum, das ist ehrlich gesagt neu für mich. Aber ich habe jeden Tag mit den Fahrern gesprochen, und die beschweren sich lauter als jeder Kunde.',en:'Hardly any directly with customers so far; to be honest, that’s new to me. But I talked to the drivers every day, and they complain louder than any customer.',hu:'Közvetlenül ügyfelekkel eddig alig, őszintén szólva ez új nekem. De minden nap beszéltem a sofőrökkel, és ők hangosabban panaszkodnak, mint bármelyik ügyfél.'},
{who:'Frau Lindner',de:'Das glaube ich sofort. Was reizt Sie an unserer Firma?',en:'I can well believe that. What appeals to you about our company? (polite)',hu:'Ezt elhiszem. Mi vonzza a cégünkben?'},
{who:'Emre',de:'Ich repariere seit zehn Jahren Fahrräder, nicht nur meine eigenen, sondern auch die der ganzen Straße. Hier könnte ich beides verbinden.',en:'I’ve been repairing bicycles for ten years, not only my own but the whole street’s. Here I could combine both.',hu:'Tíz éve javítok bicikliket, nemcsak a sajátomat, hanem az egész utcáét. Itt össze tudnám kötni a kettőt.'},
{who:'Frau Lindner',de:'Gut. Dann habe ich nur noch eine Frage: Meins steht unten und quietscht. Hätten Sie kurz Zeit?',en:'Good. Then I have just one more question: mine is downstairs and it squeaks. Would you have a moment? (polite)',hu:'Jó. Akkor már csak egy kérdésem van: az enyém lent áll, és nyikorog. Lenne egy perce?'}],
questions:[
{q:'Was hat Emre im Lager verbessert?',en:'What did Emre improve in the warehouse?',hu:'Min javított Emre a raktárban?',options:['Die Qualität der Pakete','Den Plan für die Schichten','Die Bezahlung der Fahrer'],a:1},
{q:'Was gibt Emre offen zu?',en:'What does Emre openly admit?',hu:'Mit ismer be Emre nyíltan?',options:['Dass er Pausen braucht','Dass er freitags fehlte','Dass er kaum Erfahrung mit Kunden hat'],a:2},
{q:'Was verbindet Emre mit der Firma?',en:'What connects Emre to the company?',hu:'Mi köti Emrét a céghez?',options:['Er repariert gern Fahrräder.','Er kennt die Chefin.','Er wohnt in derselben Straße.'],a:0},
{q:'Was möchte Frau Lindner am Ende?',en:'What does Ms Lindner want at the end?',hu:'Mit szeretne Lindner asszony a végén?',options:['Eine Kopie der Liste','Ein zweites Gespräch','Hilfe bei ihrem Fahrrad'],a:2}]}
],
dictation:[
{de:'Seit zwei Jahren bin ich für den Kundendienst zuständig.',en:'I’ve been in charge of customer service for two years.',hu:'Két éve én felelek az ügyfélszolgálatért.'},
{de:'Nachdem ich gekündigt hatte, habe ich mich sofort neu beworben.',en:'After I had resigned, I immediately applied for something new.',hu:'Miután felmondtam, rögtön új állásra jelentkeztem.'},
{de:'Er verfügt sowohl über Geduld als auch über Humor.',en:'He has both patience and a sense of humour.',hu:'Türelme is van, humora is.'},
{de:'Auf Ihre Frage gehe ich gleich noch ein.',en:'I’ll come to your question in a moment.',hu:'A kérdésére mindjárt kitérek.'},
{de:'Derzeit befassen wir uns mit einem neuen Modell.',en:'At present we’re dealing with a new model.',hu:'Jelenleg egy új modellel foglalkozunk.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Write the first lines of a cover letter for a job you would really like.',hu:'Írd meg egy motivációs levél első sorait egy állásra, amelyet nagyon szeretnél.'},words:['sich bewerben um','die Stelle','derzeit','verfügen über','der Kundendienst','sich eignen für'],model:'Sehr geehrte Frau Lindner, hiermit bewerbe ich mich um die Stelle in Ihrem Büro. Derzeit leite ich den Kundendienst in einem Hotel mit achtzig Zimmern. Dort spreche ich täglich mit Gästen aus der ganzen Welt. Ich verfüge über gute Kenntnisse in drei Sprachen und bleibe auch dann ruhig, wenn es laut wird. Ich bin überzeugt, dass ich mich gut für diese Aufgabe eigne. Über eine Einladung freue ich mich sehr.'},
{task:{en:'A colleague is nervous before an interview. Write a message with your three best tips.',hu:'Egy kollégád ideges egy interjú előtt. Írj neki üzenetet a három legjobb tippeddel.'},words:['das Vorstellungsgespräch','ehrlich','die Schwäche','zuhören','nicht nur … sondern auch','eingehen auf'],model:'Liebe Lea, morgen ist dein Vorstellungsgespräch, und du schaffst das! Hier sind meine drei Tipps. Erstens: Hör genau zu und gehe wirklich auf die Fragen ein. Zweitens: Sei ehrlich. Wenn sie nach einer Schwäche fragen, nenn eine echte und erzähl, was du dagegen tust. Drittens: Stell selbst Fragen, nicht nur zum Gehalt, sondern auch zum Team. Und iss vorher etwas! Ruf mich danach an. Dein Tarek'},
{task:{en:'Describe a problem you solved at work or at home: what it was, what you did, what is different today.',hu:'Írj le egy problémát, amelyet a munkában vagy otthon megoldottál: mi volt, mit tettél, mi más ma.'},words:['die Beschwerde','der Kunde','zunächst','anschließend','lösen','seitdem'],model:'Vor einem Jahr bekamen wir jede Woche dieselbe Beschwerde: Kein Kunde fand den Eingang zu unserem Büro. Zunächst dachten wir, dass die Leute die E-Mail nicht richtig lesen. Dann bin ich den Weg selbst gegangen und habe mich zweimal verlaufen. Anschließend haben wir das Problem mit fünf gelben Pfeilen gelöst. Das hat zwanzig Euro gekostet. Seitdem kommen alle pünktlich, und niemand ruft mehr vom Parkplatz an.'}
]
});
