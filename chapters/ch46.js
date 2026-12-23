/* ==========================================================================
   Chapter 46, level C1: Das Gehaltsgespräch (The salary talk)
   Grammar: register (too modest, right, too hard); emphasis with Was mir wichtig
   ist, ist …; conditions and offers (unter der Bedingung, dass …); verbs with a
   fixed preposition for money and value.
   Listening: a salary talk that goes wrong, a radio talk about money, a talk
   between two friends; dictation.
   Content only; the page is ch46.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch46',n:46,level:'C1',
title:'Das Gehaltsgespräch',
titles:{en:'The salary talk',hu:'Bértárgyalás'},
blurb:{en:'Nora has practised her salary talk with a mirror, a rubber plant and old Herr Kranich. Then the first sentence comes from the other side.',hu:'Nora egy tükörrel, egy fikusszal és az öreg Kranich úrral gyakorolta a bértárgyalást. Aztán az első mondat a másik oldalról jön.'},
names:['Nora','Adele','Klara','Kranich','Novak','Admiral'],

/* ---------- Story ---------- */
pages:
[
["Nora übte seit einer Woche. Zuerst vor dem Spiegel, der ihr in allem zustimmte. Danach vor dem Gummibaum im Flur, der hart blieb, am vierten Tag aber immerhin ein Blatt verlor. Schließlich bat sie den alten Herrn Kranich um Hilfe, der gerade einen Toaster auseinandernahm.",
"„Ich bin Adele“, sagte er. „Was wollen Sie?“",
"„Es ist sicher ungünstig, aber ich dachte, man könnte vielleicht irgendwann einmal über mein Gehalt sprechen. Nur wenn es keine Umstände macht.“",
"Herr Kranich sah sie lange an. „So bestellt man ein Glas Leitungswasser“, sagte er. „Noch mal.“",
"„Ich verlange fünfzehn Prozent mehr, sonst gehe ich!“",
"„Und so überfällt man eine Bank. Noch mal.“",
"Nora holte Luft. „Ich leite seit dem Frühjahr ein Team von fünf Leuten. Gemessen am Umsatz war es unser bestes Jahr. Im Hinblick darauf möchte ich über mein Gehalt verhandeln. Was mir wichtig ist, ist nicht allein die Summe, sondern dass sie zu der Aufgabe passt.“",
"„Hm“, machte Herr Kranich. „Woran haben Sie sich bei der Summe orientiert?“",
"„An meiner Miete.“",
"„Falsch. Ihre Miete geht Adele nichts an. Orientieren Sie sich an dem, was Ihre Arbeit einbringt.“ Nora schrieb es sich auf den Unterarm. Er schraubte indessen den Toaster wieder zu. „Der Rest war ausgezeichnet. Sie hätten sogar mich überzeugt, zumal ich in vierzig Jahren niemandem freiwillig etwas gegeben habe.“",
"„Adele wird sagen, die Zeiten seien schwierig“, warnte er noch. „Das sagt sie seit 1991.“",
"Beim Hinausgehen hörte sie es hinter sich knallen. Der Toaster blieb gleichwohl ungerührt."],
["Am Dienstag um zehn betrat Nora das Büro der Chefinnen. Sie hatte drei Argumente, zwei Zahlen und ein Glas Leitungswasser dabei. Sie setzte sich. Sie öffnete den Mund.",
"„Bevor Sie anfangen“, sagte Klara, „wir zahlen Ihnen zu wenig.“",
"Auf diesen Satz hatte sie niemand vorbereitet, weder der Spiegel noch der Gummibaum.",
"„Wir haben die Gehälter im Haus mit denen der Branche verglichen“, fuhr Klara fort. „Es war uns peinlich. Bei Ihnen beläuft sich der Unterschied auf vierhundertzwölf Euro im Monat.“",
"„Vierhundertelf“, sagte Adele.",
"Nora hätte jetzt einfach danke sagen können. Damit hätte sich die Nora vom letzten Jahr zufriedengegeben. „Das freut mich sehr“, sagte sie. „Nichtsdestotrotz würde ich gern meine Argumente vortragen. Ich habe sie so lange geübt.“",
"Adele lehnte sich zurück. „Bitte.“",
"Es dauerte vier Minuten. Nora bat um nichts, sie pochte auch auf nichts, sie zählte nur auf, was gewesen war. Adele schrieb mit.",
"„Das war besser als unser Angebot“, sagte sie schließlich. „Vierhundertfünfzig. Und die Überstunden rechnen wir Ihnen auf den Urlaub an.“",
"„Und was entschädigt mich für die Nacht mit dem Hund?“, fragte Nora.",
"Klara holte einen Umschlag hervor. Darin lag ein Foto von Admiral, unterschrieben mit einer Pfote.",
"„Es gibt eine Bedingung“, sagte Adele. „Sie bekommen das alles nur unter der Bedingung, dass Sie Frau Novak beibringen, wie man so etwas macht. Sie arbeitet seit neunzehn Jahren hier und hat noch nie gefragt.“",
"Also stand am Mittwoch Frau Novak vor dem Gummibaum. „Mehr“, sagte sie.",
"„Ein guter Anfang“, sagte Nora. „Vielleicht einen ganzen Satz?“",
"Frau Novak überlegte lange. „Viel mehr“, sagte sie.",
"Sie bekam es."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Nora":["Nora","Nora"],"übte":["practised","gyakorolt"],"Spiegel":["mirror","tükör"],"zustimmte":["agreed","egyetértett"],"Gummibaum":["rubber plant","fikusz (szobafikusz)"],"Flur":["corridor","folyosó"],"hart":["hard","kemény"],"vierten":["fourth","negyedik"],"immerhin":["at least","legalább"],"Blatt":["leaf","levél (növényé)"],
"verlor":["lost","elvesztette"],"bat":["(bitten um) asked","(bitten um) megkérte"],"Kranich":["Kranich (surname; also: crane, the bird)","Kranich (vezetéknév; jelentése: daru, a madár)"],"Hilfe":["help","segítség"],"Toaster":["toaster","kenyérpirító"],"auseinandernahm":["was taking apart","szétszedett"],"Adele":["Adele","Adele"],"sicher":["surely","biztosan"],"ungünstig":["a bad time, inconvenient","alkalmatlan"],"irgendwann":["some time","valamikor"],
"Gehalt":["salary","fizetés"],"Umstände":["(keine Umstände machen) trouble","(keine Umstände machen) gond, kényelmetlenség"],"bestellt":["orders","rendel"],"Glas":["glass","pohár"],"Leitungswasser":["tap water","csapvíz"],"verlange":["demand","követelek"],"fünfzehn":["fifteen","tizenöt"],"Prozent":["per cent","százalék"],"gehe":["leave, go","elmegyek"],"überfällt":["robs","kirabol"],
"Bank":["bank","bank"],"holte":["(Luft holen) took a breath; fetched","(Luft holen) levegőt vett; elővett"],"Luft":["(Luft holen) breath, air","(Luft holen) levegő"],"leite":["lead","vezetek"],"Frühjahr":["spring","tavasz"],"Team":["team","csapat"],"gemessen":["(messen an) measured against","(messen an) valamihez mérve"],"Umsatz":["sales, turnover","forgalom"],"bestes":["best","legjobb"],"Hinblick":["(im Hinblick auf) with regard to","(im Hinblick auf) valamire tekintettel"],
"verhandeln":["(verhandeln über) negotiate","(verhandeln über) tárgyalni"],"Summe":["sum","összeg"],"Aufgabe":["task","feladat"],"passt":["(passen zu) fits, suits","(passen zu) illik hozzá"],"Hm":["hm","hm"],"orientiert":["(sich orientieren an) gone by","(sich orientieren an) igazodott hozzá"],"Miete":["rent","lakbér"],"geht":["(jemanden etwas angehen) is somebody’s business","(jemanden etwas angehen) tartozik valakire"],"orientieren":["(sich orientieren an) go by","(sich orientieren an) igazodjon hozzá"],"einbringt":["brings in","hoz, jövedelmez"],
"Unterarm":["forearm","alkar"],"schraubte":["screwed","csavarozta"],"indessen":["meanwhile","eközben"],"Rest":["rest","többi"],"ausgezeichnet":["excellent","kitűnő"],"sogar":["even","még"],"überzeugt":["convinced","meggyőzött"],"zumal":["especially as","annál is inkább, mert"],"vierzig":["forty","negyven"],"freiwillig":["voluntarily","önként"],
"Zeiten":["times","idők"],"seien":["(sind) are","(sind) vannak"],"schwierig":["difficult","nehéz"],"warnte":["warned","figyelmeztette"],"1991":["1991","1991"],"Hinausgehen":["(beim Hinausgehen) on the way out","(beim Hinausgehen) kifelé menet"],"knallen":["bang","durranni"],"gleichwohl":["nevertheless","mindazonáltal"],"ungerührt":["unmoved","rezzenéstelen"],"betrat":["entered","belépett"],
"Chefinnen":["bosses (female)","főnöknők"],"Argumente":["arguments","érvek"],"Zahlen":["figures","számok"],"öffnete":["opened","kinyitotta"],"Mund":["mouth","száj"],"anfangen":["begin","elkezdi"],"Klara":["Klara","Klara"],"zahlen":["pay","fizetünk"],"vorbereitet":["prepared","felkészített"],"Gehälter":["salaries","fizetések"],
"denen":["those","azok"],"Branche":["line of business, industry","ágazat"],"verglichen":["compared","hasonlítottuk össze"],"fort":["(fortfahren) continued","(fortfahren) folytatta"],"peinlich":["embarrassing","kínos"],"beläuft":["(sich belaufen auf) amounts to","(sich belaufen auf) rúg valamennyire"],"Unterschied":["difference","különbség"],"vierhundertzwölf":["four hundred and twelve","négyszáztizenkettő"],"Euro":["euros","euró"],"vierhundertelf":["four hundred and eleven","négyszáztizenegy"],
"zufriedengegeben":["(sich zufriedengeben mit) been content","(sich zufriedengeben mit) beérte volna vele"],"freut":["pleases","örömet okoz"],"nichtsdestotrotz":["nonetheless","mindennek ellenére"],"gern":["gladly","szívesen"],"vortragen":["present","előadni"],"geübt":["practised","gyakoroltam"],"lehnte":["leaned","hátradőlt"],"dauerte":["took","tartott"],"pochte":["(pochen auf) insisted on","(pochen auf) erősködött"],"zählte":["(aufzählen) listed","(aufzählen) felsorolta"],
"Angebot":["offer","ajánlat"],"vierhundertfünfzig":["four hundred and fifty","négyszázötven"],"Überstunden":["hours of overtime","túlórák"],"rechnen":["(anrechnen auf) count towards","(anrechnen auf) beszámítjuk"],"Urlaub":["holiday","szabadság"],"entschädigt":["(entschädigen für) compensates for","(entschädigen für) kárpótol"],"Hund":["dog","kutya"],"Umschlag":["envelope","boríték"],"hervor":["out","elő"],"darin":["in it","benne"],
"Foto":["photo","fénykép"],"Admiral":["Admiral (the dog’s name)","Admirális (a kutya neve)"],"unterschrieben":["signed","aláírt"],"Pfote":["paw","mancs"],"Bedingung":["condition","feltétel"],"bekommen":["get","megkapja"],"Novak":["Novak (surname)","Novak (vezetéknév)"],"beibringen":["teach","megtanítani"],"neunzehn":["nineteen","tizenkilenc"],"Anfang":["start","kezdet"],
"überlegte":["thought","gondolkodott"],"bekam":["got","megkapta"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'To practise with',hu:'Akikkel gyakorolni lehet'},words:[
{de:'der Spiegel',en:'the mirror',hu:'tükör'},
{de:'der Gummibaum',en:'the rubber plant',hu:'szobafikusz'},
{de:'der Toaster',en:'the toaster',hu:'kenyérpirító'},
{de:'das Leitungswasser',en:'the tap water',hu:'csapvíz'},
{de:'der Unterarm',en:'the forearm',hu:'alkar'},
{de:'die Luft',en:'the air',hu:'levegő',note:{en:'Luft holen: to take a breath.',hu:'Luft holen: levegőt venni.'}},
{de:'der Mund',en:'the mouth',hu:'száj'},
{de:'die Pfote',en:'the paw',hu:'mancs'}]},
{name:{en:'What it is about',hu:'Amiről szó van'},words:[
{de:'das Gehalt',en:'the salary',hu:'fizetés',forms:['Gehälter'],note:{en:'das Gehalt, die Gehälter = salary. der Gehalt = content (of a drink, a text).',hu:'das Gehalt, die Gehälter = fizetés. der Gehalt = tartalom (italé, szövegé).'}},
{de:'die Summe',en:'the sum',hu:'összeg'},
{de:'die Branche',en:'the line of business, industry',hu:'ágazat, szakma'},
{de:'der Unterschied',en:'the difference',hu:'különbség'},
{de:'die Bedingung',en:'the condition',hu:'feltétel'},
{de:'der Umschlag',en:'the envelope',hu:'boríték'},
{de:'die Umstände',en:'the trouble, bother; circumstances',hu:'kényelmetlenség; körülmények'},
{de:'der Anfang',en:'the start, beginning',hu:'kezdet'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich belaufen auf',en:'to amount to',hu:'rúgni valamennyire',c:'Akk',forms:['beläuft']},
{de:'sich orientieren an',en:'to go by, be guided by',hu:'igazodni valamihez',c:'Dat',forms:['orientiert','orientieren Sie sich','orientieren']},
{de:'messen an',en:'to measure against',hu:'mérni valamihez',c:'Dat',forms:['gemessen'],note:{en:'gemessen an + Dativ at the start of a sentence: Gemessen am Preis ist es gut.',hu:'gemessen an + Dativ a mondat elején: Gemessen am Preis ist es gut (az árához képest jó).'}},
{de:'pochen auf',en:'to insist on (a right)',hu:'erősködni, követelni a jogát',c:'Akk',forms:['pochte','gepocht']},
{de:'sich zufriedengeben mit',en:'to be content with, settle for',hu:'megelégedni valamivel',c:'Dat',sep:'zufrieden',forms:['zufriedengegeben']},
{de:'anrechnen auf',en:'to count towards, offset against',hu:'beszámítani valamibe',c:'Akk',sep:'an',forms:['rechnen','angerechnet']},
{de:'entschädigen für',en:'to compensate for',hu:'kárpótolni valamiért',c:'Akk',forms:['entschädigt']},
{de:'verhandeln über',en:'to negotiate about',hu:'tárgyalni valamiről',c:'Akk',forms:['verhandeln','verhandelt']}]},
{name:{en:'What people do in this story',hu:'Mit csinálnak ebben a történetben'},words:[
{de:'überfallen',en:'to rob, attack',hu:'megtámadni, kirabolni',forms:['überfällt']},
{de:'einbringen',en:'to bring in, yield',hu:'(hasznot) hozni, jövedelmezni',sep:'ein',forms:['einbringt','eingebracht']},
{de:'beibringen',en:'to teach (somebody something)',hu:'megtanítani valakinek valamit',sep:'bei',forms:['beibringen','beigebracht']},
{de:'vortragen',en:'to present, put forward',hu:'előadni',sep:'vor',forms:['vortragen','vorgetragen']},
{de:'aufzählen',en:'to list, enumerate',hu:'felsorolni',sep:'auf',forms:['zählte','aufgezählt']},
{de:'auseinandernehmen',en:'to take apart',hu:'szétszedni',sep:'auseinander',forms:['auseinandernahm','auseinandergenommen']},
{de:'knallen',en:'to bang',hu:'durranni',forms:['knallen','geknallt']},
{de:'angehen',en:'to be somebody’s business, concern',hu:'tartozni valakire',sep:'an',forms:['geht'],note:{en:'Das geht dich nichts an: that’s none of your business.',hu:'Das geht dich nichts an: ez nem tartozik rád.'}}]},
{name:{en:'Tone and small words',hu:'Hangnem és kis szavak'},words:[
{de:'im Hinblick auf',en:'with regard to, in view of',hu:'valamire tekintettel',forms:['Hinblick']},
{de:'zumal',en:'especially as',hu:'annál is inkább, mert',note:{en:'Verb at the end, and always second: Ich bleibe hier, zumal es regnet.',hu:'Az ige a végén, és mindig második: Ich bleibe hier, zumal es regnet.'}},
{de:'nichtsdestotrotz',en:'nonetheless',hu:'mindennek ellenére'},
{de:'gleichwohl',en:'nevertheless (formal)',hu:'mindazonáltal'},
{de:'peinlich',en:'embarrassing',hu:'kínos'},
{de:'freiwillig',en:'voluntary, of one’s own free will',hu:'önkéntes(en)'},
{de:'ungünstig',en:'inconvenient, unfavourable',hu:'kedvezőtlen, alkalmatlan'},
{de:'ungerührt',en:'unmoved',hu:'rezzenéstelen, közömbös'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Register: direct, diplomatic, too modest',hu:'Stílus: egyenes, diplomatikus, túl szerény'},
targets:['Nur wenn es keine Umstände macht','Ich verlange fünfzehn Prozent mehr, sonst gehe ich','Im Hinblick darauf möchte ich über mein Gehalt verhandeln','Nichtsdestotrotz würde ich gern meine Argumente vortragen'],
text:{en:'Count the softeners. One is polite: Ich würde gern über mein Gehalt sprechen. Four make you invisible: Ich dachte, man könnte vielleicht eventuell … Delete vielleicht, eigentlich, nur mal kurz and man; say ich. On the other side, verlange, muss and sonst sound like a threat. The middle has three parts: ich möchte, a clear thing, and a reason. zumal adds the strongest reason last.',hu:'Számold meg a tompító szavakat. Egy még udvarias: Ich würde gern über mein Gehalt sprechen. Négytől láthatatlan leszel: Ich dachte, man könnte vielleicht eventuell … Töröld a vielleicht, eigentlich, nur mal kurz és man szavakat; mondd azt, hogy ich. A másik oldalon a verlange, a muss és a sonst fenyegetésnek hangzik. A jó közép három részből áll: ich möchte, egy világos dolog és egy indok. A zumal a legerősebb indokot teszi a végére.'},
table:[['zu bescheiden','genau richtig','zu hart'],['Könnte man vielleicht irgendwann …?','*Ich möchte* heute *über … sprechen.*','Ich will jetzt mehr Geld!'],['Es ist sicher dumm, aber …','*Mein Vorschlag ist* …','So geht das nicht weiter!'],['Das war nur Glück.','*Dafür war ich verantwortlich.*','Ohne mich läuft hier nichts.'],['Schon gut, macht nichts.','*Darüber würde ich gern noch einmal reden.*','Das werden Sie bereuen!']],
examples:[{de:'Ich möchte mit Ihnen über meine Arbeitszeit sprechen.',en:'I’d like to talk to you about my working hours. (polite)',hu:'A munkaidőmről szeretnék Önnel beszélni.'},{de:'Ich halte achtzehn Euro für angemessen.',en:'I consider eighteen euros appropriate.',hu:'Tizennyolc eurót tartok megfelelőnek.'},{de:'Das ist ein Anfang, reicht mir aber noch nicht.',en:'That’s a start, but it isn’t enough for me yet.',hu:'Ez kezdetnek jó, de nekem még nem elég.'}],
drill:[{en:'I’d like to talk about my salary.',hu:'Szeretnék a fizetésemről beszélni.',de:'Ich ___ gern über mein Gehalt sprechen.',a:'würde',ok:['möchte']},
{en:'I consider this sum fair.',hu:'Tisztességesnek tartom ezt az összeget.',de:'Ich halte diese Summe ___ fair.',a:'für'},
{en:'My suggestion is: two days at home, three in the office.',hu:'A javaslatom: két nap otthon, három az irodában.',de:'Mein ___ ist: zwei Tage zu Hause, drei im Büro.',a:'Vorschlag',ok:['Wunsch']},
{en:'I was responsible for this project.',hu:'Ezért a projektért én voltam felelős.',de:'Für dieses Projekt war ich ___.',a:'verantwortlich',ok:['zuständig']},
{en:'I’m sticking to it, especially as the figures speak for me.',hu:'Ragaszkodom hozzá, annál is inkább, mert a számok mellettem szólnak.',de:'Ich bleibe dabei, ___ die Zahlen für mich sprechen.',a:'zumal',ok:['weil','da']}]},
{title:{en:'Emphasis: Was mir wichtig ist, ist …',hu:'Hangsúly: Was mir wichtig ist, ist …'},
targets:['Was mir wichtig ist, ist nicht allein die Summe','Auf diesen Satz hatte sie niemand vorbereitet','Damit hätte sich die Nora vom letzten Jahr zufriedengegeben'],
text:{en:'Two ways to make people listen. The first is a frame: Was mir wichtig ist, ist … / Was mich stört, ist, dass … / Worum es mir geht, ist … The listener waits for the second half. The second is moving something to the front: Auf diesen Satz … / Genau das … / Dafür … Whatever stands in position 1 gets the light, and the verb comes right behind it.',hu:'Két mód, hogy figyeljenek rád. Az első egy keret: Was mir wichtig ist, ist … / Was mich stört, ist, dass … / Worum es mir geht, ist … (ami nekem fontos, az …). A hallgató várja a második felét. A második az, hogy valamit előreviszel: Auf diesen Satz … / Genau das … / Dafür … Ami az első helyen áll, arra esik a fény, és rögtön utána jön az ige.'},
table:[['normal','mit Rahmen','nach vorn'],['Mir ist Zeit wichtig.','*Was mir wichtig ist, ist* Zeit.','*Zeit* ist mir wichtig.'],['Mich stört der Ton.','*Was mich stört, ist* der Ton.','*Der Ton* stört mich.'],['Es geht mir um Respekt.','*Worum es mir geht, ist* Respekt.','*Um Respekt* geht es mir.'],['Ich brauche eine klare Antwort.','*Was ich brauche, ist* eine klare Antwort.','*Eine klare Antwort* brauche ich.']],
examples:[{de:'Was mich überrascht hat, ist der freundliche Ton.',en:'What surprised me is the friendly tone.',hu:'Ami meglepett, az a barátságos hangnem.'},{de:'Worum es mir geht, ist eine faire Lösung.',en:'What I’m concerned about is a fair solution.',hu:'Nekem egy tisztességes megoldás a fontos.'},{de:'Genau darüber wollte ich mit Ihnen reden.',en:'That’s exactly what I wanted to talk to you about. (polite)',hu:'Pontosan erről akartam beszélni Önnel.'}],
drill:[{en:'What I lack is a bit of quiet.',hu:'Ami hiányzik nekem, az egy kis nyugalom.',de:'___ mir fehlt, ist ein bisschen Ruhe.',a:'Was'},
{en:'What I’m concerned about is the children’s safety.',hu:'Nekem a gyerekek biztonsága a fontos.',de:'Worum es mir ___, ist die Sicherheit der Kinder.',a:'geht'},
{en:'What bothers me is that nobody asks.',hu:'Ami zavar, az az, hogy senki sem kérdez.',de:'Was mich stört, ist, ___ niemand fragt.',a:'dass'},
{en:'That’s exactly what I was waiting for.',hu:'Pontosan erre vártam.',de:'Genau ___ habe ich gewartet.',a:'darauf'},
{en:'What I need is a clear answer.',hu:'Amire szükségem van, az egy világos válasz.',de:'Was ich brauche, ___ eine klare Antwort.',a:'ist',ok:['sind']}]},
{title:{en:'Conditions and offers: unter der Bedingung, dass …',hu:'Feltételek és ajánlatok: unter der Bedingung, dass …'},
targets:['unter der Bedingung, dass Sie Frau Novak beibringen','Es gibt eine Bedingung','sonst gehe ich'],
text:{en:'unter der Bedingung, dass … is the strongest form of falls: no condition, no deal. The verb goes to the end. To make an offer, use Konjunktiv II and put your price second: Ich könnte mir vorstellen, … zu …, vorausgesetzt … If the answer is no, don’t leave empty-handed: Wann können wir wieder darüber sprechen? Gäbe es stattdessen die Möglichkeit, … zu …?',hu:'Az unter der Bedingung, dass … a falls legerősebb formája: feltétel nélkül nincs megállapodás. Az ige a végére kerül. Ajánlatnál használj Konjunktiv II-t, és az árat mondd másodiknak: Ich könnte mir vorstellen, … zu …, vorausgesetzt … Ha nem a válasz, ne menj el üres kézzel: Wann können wir wieder darüber sprechen? Gäbe es stattdessen die Möglichkeit, … zu …? Magyarul: azzal a feltétellel, hogy; el tudnám képzelni, hogy.'},
table:[['Schritt','Satz'],['Angebot','*Ich könnte mir vorstellen,* das Team *zu* leiten, …'],['Bedingung','… *unter der Bedingung, dass* ich mitentscheiden darf.'],['Alternative','*Gäbe es stattdessen die Möglichkeit,* freitags zu Hause *zu* arbeiten?'],['später','*Wann können wir* wieder darüber sprechen?'],['schriftlich','*Könnten Sie mir das bitte* kurz *bestätigen?*']],
examples:[{de:'Ich nehme die Stelle unter der Bedingung, dass mein Hund mitkommen darf.',en:'I’ll take the job on condition that my dog may come along.',hu:'Elvállalom az állást azzal a feltétellel, hogy a kutyám is jöhet.'},{de:'Ich könnte mir vorstellen, im Herbst anzufangen.',en:'I could imagine starting in autumn.',hu:'El tudnám képzelni, hogy ősszel kezdjek.'},{de:'Gäbe es die Möglichkeit, weniger zu reisen?',en:'Would there be the possibility of travelling less?',hu:'Lenne rá lehetőség, hogy kevesebbet utazzak?'}],
drill:[{en:'I’ll help you on condition that you cook.',hu:'Segítek azzal a feltétellel, hogy te főzöl.',de:'Ich helfe dir unter der ___, dass du kochst.',a:'Bedingung'},
{en:'I could imagine working two days more.',hu:'El tudnám képzelni, hogy két nappal többet dolgozzak.',de:'Ich könnte mir ___, zwei Tage mehr zu arbeiten.',a:'vorstellen'},
{en:'Would there be the possibility of starting later?',hu:'Lenne lehetőség későbbi kezdésre?',de:'___ es die Möglichkeit, später anzufangen?',a:'Gäbe',ok:['Gibt']},
{en:'We’ll sign on condition that the price stays the same.',hu:'Aláírjuk azzal a feltétellel, hogy az ár nem változik.',de:'Wir unterschreiben unter der Bedingung, dass der Preis gleich ___.',a:'bleibt'},
{en:'Could you please confirm that to me in writing? (polite)',hu:'Megerősítené ezt nekem írásban?',de:'Könnten Sie mir das bitte schriftlich ___?',a:'bestätigen',ok:['geben','schicken']}]},
{title:{en:'Verbs with a fixed preposition: sich belaufen auf, sich orientieren an',hu:'Vonzatos igék: sich belaufen auf, sich orientieren an'},
targets:['Gemessen am Umsatz','über mein Gehalt verhandeln','Orientieren Sie sich an dem','beläuft sich der Unterschied auf vierhundertzwölf Euro','Damit hätte sich die Nora','pochte auch auf nichts','rechnen wir Ihnen auf den Urlaub an','entschädigt mich für die Nacht'],
text:{en:'Numbers: Der Unterschied beläuft sich auf 400 Euro. Yardsticks: sich orientieren an and messen an both take the Dativ: Ich orientiere mich am Durchschnitt; gemessen an der Leistung. Limits: Damit gebe ich mich nicht zufrieden. Swaps: Die Überstunden werden auf den Urlaub angerechnet. pochen auf (ein Recht, einen Vertrag) is strong; keep it for when nice words have failed.',hu:'Számok: Der Unterschied beläuft sich auf 400 Euro (400 euróra rúg). Mércék: a sich orientieren an és a messen an is Dativval áll: Ich orientiere mich am Durchschnitt; gemessen an der Leistung. Határok: Damit gebe ich mich nicht zufrieden (ezzel nem elégszem meg). Cserék: Die Überstunden werden auf den Urlaub angerechnet. A pochen auf (ein Recht, einen Vertrag) erős; tartsd meg arra az esetre, ha a szép szó nem segített.'},
table:[['+ Akkusativ','','+ Dativ',''],['sich belaufen','*auf* 400 Euro','sich orientieren','*an* der Branche'],['pochen','*auf* den Vertrag','messen','*an* der Leistung'],['anrechnen','*auf* den Urlaub','sich zufriedengeben','*mit* der Antwort'],['entschädigen','*für* den Verlust','',''],['verhandeln','*über* das Gehalt','','']],
examples:[{de:'Die Kosten belaufen sich auf neunhundert Euro.',en:'The costs amount to nine hundred euros.',hu:'A költségek kilencszáz euróra rúgnak.'},{de:'Gemessen an seiner Größe isst der Hund erstaunlich viel.',en:'Measured against its size the dog eats an amazing amount.',hu:'A méretéhez képest a kutya meglepően sokat eszik.'},{de:'Das Essen entschädigte uns für das schlechte Hotel.',en:'The food made up for the bad hotel.',hu:'Az étel kárpótolt minket a rossz szállodáért.'}],
drill:[{en:'The bill amounts to eighty euros.',hu:'A számla nyolcvan euróra rúg.',de:'Die Rechnung beläuft sich ___ achtzig Euro.',a:'auf'},
{en:'We go by the competitors’ prices.',hu:'A versenytársak áraihoz igazodunk.',de:'Wir orientieren uns ___ den Preisen der Konkurrenz.',a:'an'},
{en:'Don’t settle for the first answer!',hu:'Ne elégedj meg az első válasszal!',de:'Gib dich nicht ___ der ersten Antwort zufrieden!',a:'mit'},
{en:'He’s insisting on his right.',hu:'A jogát követeli. (férfi)',de:'Er pocht ___ sein Recht.',a:'auf'},
{en:'Who will compensate us for the lost time?',hu:'Ki kárpótol minket az elvesztegetett időért?',de:'Wer entschädigt uns ___ die verlorene Zeit?',a:'für'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Asking for more',hu:'Többet kérni'},lines:[
{who:'Selma',de:'Herr Direktor, ich möchte über mein Gehalt sprechen.',en:'Sir, I’d like to talk about my salary.',hu:'Igazgató úr, a fizetésemről szeretnék beszélni.'},
{who:'Direktor',de:'Ungünstig. Die Zeiten sind schwierig.',en:'Bad timing. Times are hard.',hu:'Rosszkor jön. Nehéz idők járnak.'},
{who:'Selma',de:'Das sagten Sie letztes Jahr auch, vor Ihrem neuen Boot.',en:'You said that last year too, before your new boat. (polite)',hu:'Tavaly is ezt mondta, az új hajója előtt.'},
{who:'Direktor',de:'Woran haben Sie denn gedacht?',en:'What did you have in mind, then? (polite)',hu:'És mire gondolt?'},
{who:'Selma',de:'An acht Prozent. Dabei orientiere ich mich an der Branche, zumal ich seit März zwei Stellen gleichzeitig mache.',en:'Eight per cent. I’m going by the industry, especially as I’ve been doing two jobs at the same time since March.',hu:'Nyolc százalékra. Ebben az ágazathoz igazodom, annál is inkább, mert március óta két állást viszek egyszerre.'},
{who:'Direktor',de:'Fünf.',en:'Five.',hu:'Öt.'},
{who:'Selma',de:'Mit fünf gebe ich mich zufrieden, unter der Bedingung, dass Sie die zweite Stelle besetzen.',en:'I’ll settle for five on condition that you fill the second position. (polite)',hu:'Beérem öttel, azzal a feltétellel, hogy betölti a második állást.'},
{who:'Direktor',de:'Dann lieber acht.',en:'Then I’d rather say eight.',hu:'Akkor inkább nyolc.'}]},
{title:{en:'Pocket money',hu:'Zsebpénz'},lines:[
{who:'Leo',de:'Mama, ich möchte über mein Taschengeld verhandeln.',en:'Mum, I want to negotiate about my pocket money.',hu:'Anya, a zsebpénzemről szeretnék tárgyalni.'},
{who:'Mutter',de:'Setz dich. Was sind deine Argumente?',en:'Sit down. What are your arguments?',hu:'Ülj le. Mik az érveid?'},
{who:'Leo',de:'Gemessen an Pauls Taschengeld bin ich arm.',en:'Measured against Paul’s pocket money I’m poor.',hu:'Paul zsebpénzéhez képest szegény vagyok.'},
{who:'Mutter',de:'Paul mäht dafür den Rasen.',en:'Paul mows the lawn for it.',hu:'Paul ezért füvet nyír.'},
{who:'Leo',de:'Wir haben keinen Rasen.',en:'We haven’t got a lawn.',hu:'Nekünk nincs füvünk.'},
{who:'Mutter',de:'Aber wir haben ein Badezimmer.',en:'But we have a bathroom.',hu:'De van fürdőszobánk.'},
{who:'Leo',de:'Weißt du was? Ich gebe mich mit dem zufrieden, was ich habe.',en:'You know what? I’ll settle for what I’ve got.',hu:'Tudod mit? Beérem azzal, amim van.'}]}
],
sort:[
{title:{en:'Too modest, right or too hard?',hu:'Túl szerény, jó vagy túl kemény?'},buckets:[{en:'too modest',hu:'túl szerény'},{en:'right',hu:'jó'},{en:'too hard',hu:'túl kemény'}],items:[['Ich wollte nur mal ganz kurz fragen …',0],['Ich möchte heute über mein Gehalt sprechen.',1],['Entweder mehr Geld oder ich gehe!',2],['Das war eigentlich nur Glück.',0],['Ich halte sechs Prozent für angemessen.',1],['Ohne mich wären Sie längst pleite.',2],['Entschuldigung, dass ich störe, es ist nicht wichtig.',0],['Für dieses Projekt war ich verantwortlich.',1],['Das ist ja wohl ein Witz!',2]]},
{title:{en:'Argument or wish?',hu:'Érv vagy kívánság?'},buckets:[{en:'argument',hu:'érv'},{en:'wish',hu:'kívánság'}],items:[['Ich leite seit einem Jahr das Team.',0],['Ich hätte gern eine größere Wohnung.',1],['Die Zahl der Beschwerden hat sich halbiert.',0],['Mein Auto ist schon alt.',1],['Ich habe zwei neue Kunden gewonnen.',0],['Ich möchte öfter verreisen.',1],['In der Branche wird mehr bezahlt.',0],['Alles wird immer teurer.',1],['Ich vertrete seit Mai eine Kollegin.',0]]}
],
spot:[
{de:'Was mir wichtig ist, das Vertrauen ist.',bad:'das',fix:'Was mir wichtig ist, ist das Vertrauen.',en:'What’s important to me is the trust.',hu:'Ami nekem fontos, az a bizalom.',why:{en:'after the frame the verb comes at once: ist, ist …',hu:'a keret után rögtön az ige jön: ist, ist …'}},
{de:'Der Schaden beläuft auf hundert Euro.',bad:'beläuft',fix:'Der Schaden beläuft sich auf hundert Euro.',en:'The damage amounts to a hundred euros.',hu:'A kár száz euróra rúg.',why:{en:'it needs sich: sich belaufen auf',hu:'kell a sich: sich belaufen auf'}},
{de:'Ich orientiere mich an den Durchschnitt.',bad:'den',fix:'Ich orientiere mich am Durchschnitt.',en:'I go by the average.',hu:'Az átlaghoz igazodom.',why:{en:'sich orientieren an takes the Dativ: am',hu:'a sich orientieren an Dativval áll: am'}},
{de:'Ich komme mit unter der Bedingung, dass du fährst nicht.',bad:'fährst',fix:'Ich komme mit unter der Bedingung, dass du nicht fährst.',en:'I’ll come along on condition that you don’t drive.',hu:'Veletek megyek azzal a feltétellel, hogy nem te vezetsz.',why:{en:'dass sends the verb to the end',hu:'a dass a végére küldi az igét'}},
{de:'Zumal regnet es, bleiben wir hier.',bad:'Zumal',fix:'Da es regnet, bleiben wir hier.',en:'As it’s raining, we’re staying here.',hu:'Mivel esik, itt maradunk.',why:{en:'zumal never opens the sentence and needs the verb at the end',hu:'a zumal soha nem kezdi a mondatot, és az ige a végén áll'}},
{de:'Das geht dir nichts an.',bad:'dir',fix:'Das geht dich nichts an.',en:'That’s none of your business.',hu:'Ez nem tartozik rád.',why:{en:'angehen takes the Akkusativ: dich',hu:'az angehen Akkusativval áll: dich'}},
{de:'Er hat mich das Kochen beigebringt.',bad:'beigebringt',fix:'Er hat mir das Kochen beigebracht.',en:'He taught me to cook.',hu:'Megtanított főzni. (férfi)',why:{en:'irregular: beigebracht, and the person is in the Dativ',hu:'rendhagyó: beigebracht, és a személy Dativban áll'}},
{de:'Damit gebe ich mir nicht zufrieden.',bad:'mir',fix:'Damit gebe ich mich nicht zufrieden.',en:'I won’t settle for that.',hu:'Ezzel nem elégszem meg.',why:{en:'sich zufriedengeben: mich, Akkusativ',hu:'sich zufriedengeben: mich, Akkusativ'}}
],
truefalse:[
{de:'Nora übt auch mit einer Pflanze.',ok:true,en:'Nora practises with a plant too.',hu:'Nora egy növénnyel is gyakorol.'},
{de:'Der erste Versuch bei Herrn Kranich klingt zu hart.',ok:false,en:'The first attempt with Mr Kranich sounds too hard.',hu:'Az első próbálkozás Kranich úrnál túl keményen hangzik.',why:{en:'The first is too modest, the second too hard.',hu:'Az első túl szerény, a második túl kemény.'}},
{de:'Die Miete ist laut Herrn Kranich kein gutes Argument.',ok:true,en:'According to Mr Kranich the rent isn’t a good argument.',hu:'Kranich úr szerint a lakbér nem jó érv.'},
{de:'Nora sagt im Büro den ersten Satz.',ok:false,en:'Nora says the first sentence in the office.',hu:'Az irodában Nora mondja az első mondatot.',why:{en:'Klara is faster.',hu:'Klara gyorsabb.'}},
{de:'Nora trägt ihre Argumente vor, obwohl sie das Geld schon bekommt.',ok:true,en:'Nora presents her arguments although she’s already getting the money.',hu:'Nora előadja az érveit, pedig már megkapja a pénzt.'},
{de:'Das endgültige Angebot ist niedriger als das erste.',ok:false,en:'The final offer is lower than the first.',hu:'A végső ajánlat alacsonyabb az elsőnél.',why:{en:'It goes up from 412 to 450 euros.',hu:'412-ről 450 euróra nő.'}},
{de:'Frau Novak hat schon oft nach mehr Geld gefragt.',ok:false,en:'Ms Novak has often asked for more money.',hu:'Novak asszony már sokszor kért több pénzt.',why:{en:'In nineteen years she has never asked.',hu:'Tizenkilenc év alatt egyszer sem kért.'}},
{de:'Frau Novak braucht am Ende nur zwei Wörter.',ok:true,en:'In the end Ms Novak only needs two words.',hu:'Novak asszonynak a végén két szó is elég.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to insist on one’s right',hu:'a jogát követelni',de:'auf sein Recht ___',a:'pochen',ok:['bestehen']},
{en:'to settle for little',hu:'kevéssel beérni',de:'sich mit wenig ___',a:'zufriedengeben',ok:['begnügen']},
{en:'to compensate somebody for the damage',hu:'kárpótolni valakit a kárért',de:'jemanden für den Schaden ___',a:'entschädigen'},
{en:'to go by the market',hu:'a piachoz igazodni',de:'sich am Markt ___',a:'orientieren'},
{en:'to count overtime towards the holiday',hu:'a túlórát beszámítani a szabadságba',de:'Überstunden auf den Urlaub ___',a:'anrechnen'},
{en:'to measure success by figures',hu:'számokkal mérni a sikert',de:'den Erfolg an Zahlen ___',a:'messen'},
{en:'to negotiate about the wage',hu:'a bérről tárgyalni',de:'über den Lohn ___',a:'verhandeln',ok:['sprechen','reden']},
{en:'to teach a child to swim',hu:'megtanítani egy gyereket úszni',de:'einem Kind das Schwimmen ___',a:'beibringen'},
{en:'to present one’s arguments',hu:'előadni az érveit',de:'seine Argumente ___',a:'vortragen',ok:['aufzählen']},
{en:'to take a deep breath',hu:'mély levegőt venni',de:'tief Luft ___',a:'holen'}
],
gaps:[
{en:'Look in the mirror, you’ve got toothpaste on your chin.',hu:'Nézz a tükörbe, fogkrém van az álladon.',de:'Schau in den ___, du hast Zahnpasta am Kinn.',a:'Spiegel'},
{en:'It smells funny in here, we need fresh air.',hu:'Furcsa szag van, friss levegő kell.',de:'Hier riecht es komisch, wir brauchen frische ___.',a:'Luft'},
{en:'The letter was in the box without an envelope.',hu:'A levél boríték nélkül volt a ládában.',de:'Der Brief steckte ohne ___ im Kasten.',a:'Umschlag'},
{en:'What’s the difference between a raven and a crow?',hu:'Mi a különbség a holló és a varjú között?',de:'Was ist der ___ zwischen einem Raben und einer Krähe?',a:'Unterschied'},
{en:'Please don’t go to any trouble, a glass of water is enough.',hu:'Kérlek, ne fáradj, elég egy pohár víz.',de:'Mach dir bitte keine ___, ein Glas Wasser genügt.',a:'Umstände',ok:['Mühe']},
{en:'In my line of business almost only women work.',hu:'Az én szakmámban szinte csak nők dolgoznak.',de:'In meiner ___ arbeiten fast nur Frauen.',a:'Branche'},
{en:'The cat has hurt its left paw.',hu:'A macska megsérült a bal mancsán.',de:'Die Katze hat sich an der linken ___ verletzt.',a:'Pfote'},
{en:'The wrong name slipped out. It was so embarrassing!',hu:'Kicsúszott a számon a rossz név. Olyan kínos volt!',de:'Mir ist der falsche Name herausgerutscht. Es war so ___!',a:'peinlich'},
{en:'Nobody forced me, I’m doing it voluntarily.',hu:'Senki sem kényszerített, önként csinálom.',de:'Niemand hat mich gezwungen, ich mache das ___.',a:'freiwillig'},
{en:'You can drink the tap water here without worrying.',hu:'Itt nyugodtan lehet inni a csapvizet.',de:'Man kann das ___ hier ohne Bedenken trinken.',a:'Leitungswasser'},
{en:'This project brought the company a million.',hu:'Ez a projekt egymilliót hozott a cégnek.',de:'Dieses Projekt hat der Firma eine Million ___.',a:'eingebracht'},
{en:'Don’t speak with your mouth full!',hu:'Ne beszélj tele szájjal!',de:'Sprich nicht mit vollem ___!',a:'Mund'}
],

/* ---------- Build ---------- */
build:[
{en:'I’d like to talk to you about my future. (polite)',hu:'A jövőmről szeretnék beszélni Önnel.',de:'Ich möchte mit Ihnen über meine Zukunft sprechen.',ok:['Über meine Zukunft möchte ich mit Ihnen sprechen.']},
{en:'What bothers me most is the noise.',hu:'Ami a legjobban zavar, az a zaj.',de:'Was mich am meisten stört, ist der Lärm.',ok:['Was mich stört, ist am meisten der Lärm.']},
{en:'The repair amounts to three hundred euros.',hu:'A javítás háromszáz euróra rúg.',de:'Die Reparatur beläuft sich auf dreihundert Euro.'},
{en:'Considering the weather it was a successful party.',hu:'Az időjáráshoz képest jól sikerült az ünnepség.',de:'Gemessen am Wetter war es ein gelungenes Fest.',ok:['Es war gemessen am Wetter ein gelungenes Fest.']},
{en:'I’d rather stay here, especially as it’s already getting dark.',hu:'Inkább itt maradok, annál is inkább, mert már sötétedik.',de:'Ich bleibe lieber hier, zumal es schon dunkel wird.'},
{en:'I won’t settle for half an answer.',hu:'Fél válasszal nem érem be.',de:'Mit einer halben Antwort gebe ich mich nicht zufrieden.',ok:['Ich gebe mich mit einer halben Antwort nicht zufrieden.','Ich gebe mich nicht mit einer halben Antwort zufrieden.']},
{en:'My grandmother taught me to knit.',hu:'A nagymamám tanított meg kötni.',de:'Meine Großmutter hat mir das Stricken beigebracht.',ok:['Das Stricken hat mir meine Großmutter beigebracht.']},
{en:'How much I earn is none of your business.',hu:'Hogy mennyit keresek, az nem tartozik rád.',de:'Wie viel ich verdiene, geht dich nichts an.'},
{en:'With regard to the deadline we have to get faster.',hu:'A határidőre tekintettel gyorsabbnak kell lennünk.',de:'Im Hinblick auf den Termin müssen wir schneller werden.',ok:['Wir müssen im Hinblick auf den Termin schneller werden.']},
{en:'It was a bad moment, nevertheless he asked.',hu:'Rossz pillanat volt, mindazonáltal megkérdezte. (férfi)',de:'Es war ein ungünstiger Moment, gleichwohl hat er gefragt.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich nehme den Zug, ___ das Auto in der Werkstatt ist.',options:['gleichwohl','nichtsdestotrotz','zumal','im Hinblick auf'],a:2,en:'I’ll take the train, especially as the car is at the garage.',hu:'Vonattal megyek, annál is inkább, mert az autó a szerelőnél van.',why:{en:'An extra reason, verb at the end: zumal',hu:'Egy további indok, ige a végén: zumal'}},
{de:'Es war spät. ___ wollte niemand nach Hause gehen.',options:['Nichtsdestotrotz','Zumal','Im Hinblick','Sodass'],a:0,en:'It was late. Nonetheless nobody wanted to go home.',hu:'Késő volt. Mindennek ellenére senki sem akart hazamenni.',why:{en:'Against what you’d expect, verb right after it: nichtsdestotrotz',hu:'A várt ellenére, rögtön utána az ige: nichtsdestotrotz'}},
{de:'___ auf die Kosten warten wir noch ein Jahr.',options:['Zumal','Gemessen','Gleichwohl','Im Hinblick'],a:3,en:'With regard to the costs we’ll wait another year.',hu:'A költségekre tekintettel még egy évet várunk.',why:{en:'The set phrase is im Hinblick auf',hu:'Az állandó kifejezés: im Hinblick auf'}},
{de:'___ an ihrem Alter läuft sie erstaunlich schnell.',options:['Im Hinblick','Gemessen','Zumal','Unter der Bedingung'],a:1,en:'Measured against her age she runs amazingly fast.',hu:'A korához képest meglepően gyorsan fut. (nő)',why:{en:'The yardstick with an: gemessen an',hu:'A mérce an-nal: gemessen an'}},
{de:'Du darfst mein Fahrrad nehmen, ___, dass du es putzt.',options:['gleichwohl','zumal','unter der Bedingung','im Hinblick'],a:2,en:'You may take my bicycle on condition that you clean it.',hu:'Elviheted a biciklimet azzal a feltétellel, hogy megpucolod.',why:{en:'Only if: unter der Bedingung, dass',hu:'Csak ha: unter der Bedingung, dass'}},
{de:'Der Film ist lang, ___ keine Minute langweilig.',options:['gleichwohl','zumal','sofern','sodass'],a:0,en:'The film is long, nevertheless not a minute boring.',hu:'A film hosszú, mindazonáltal egy percig sem unalmas.',why:{en:'A formal “but still”: gleichwohl',hu:'Hivatalos „mégis”: gleichwohl'}},
{de:'___ mir fehlt, ist jemand zum Reden.',options:['Das','Was','Dass','Wer'],a:1,en:'What I’m missing is somebody to talk to.',hu:'Ami hiányzik nekem, az valaki, akivel beszélhetek.',why:{en:'The frame opens with was',hu:'A keret was-szal kezdődik'}},
{de:'Ich habe alles aufgeschrieben, ___ ich nichts vergesse.',options:['zumal','gleichwohl','obwohl','damit'],a:3,en:'I’ve written everything down so that I don’t forget anything.',hu:'Mindent felírtam, hogy ne felejtsek el semmit.',why:{en:'A purpose with two subjects or one: damit',hu:'Cél: damit'}}
],
connect:[
{x:'Nora verdient mehr.',y:'Sie leitet seit einem Jahr das Team.',use:'zumal',de:'Nora verdient mehr, zumal sie seit einem Jahr das Team leitet.',en:'Nora deserves more, especially as she’s been leading the team for a year.',hu:'Nora többet érdemel, annál is inkább, mert egy éve vezeti a csapatot.'},
{x:'Die Chefinnen hatten schon Ja gesagt.',y:'Nora trug ihre Argumente vor.',use:'nichtsdestotrotz',de:'Die Chefinnen hatten schon Ja gesagt, nichtsdestotrotz trug Nora ihre Argumente vor.',ok:['Die Chefinnen hatten schon Ja gesagt, Nora trug nichtsdestotrotz ihre Argumente vor.'],en:'The bosses had already said yes; nonetheless Nora presented her arguments.',hu:'A főnöknők már igent mondtak, Nora ennek ellenére előadta az érveit.'},
{x:'Ich übernehme die Aufgabe.',y:'Ich bekomme zwei Tage mehr Urlaub.',use:'unter der Bedingung, dass',de:'Ich übernehme die Aufgabe unter der Bedingung, dass ich zwei Tage mehr Urlaub bekomme.',en:'I’ll take on the task on condition that I get two more days’ holiday.',hu:'Vállalom a feladatot azzal a feltétellel, hogy két nappal több szabadságot kapok.'},
{x:'Die Zeiten sind schwierig.',y:'Wir sparen nicht am Kaffee.',use:'gleichwohl',de:'Die Zeiten sind schwierig, gleichwohl sparen wir nicht am Kaffee.',ok:['Die Zeiten sind schwierig, wir sparen gleichwohl nicht am Kaffee.'],en:'Times are hard; nevertheless we don’t cut back on coffee.',hu:'Nehéz idők járnak, mindazonáltal a kávén nem spórolunk.'},
{x:'Der Umsatz ist klein.',y:'Der Gewinn ist hoch.',use:'gemessen an',de:'Gemessen am Umsatz ist der Gewinn hoch.',ok:['Der Gewinn ist gemessen am Umsatz hoch.'],en:'Measured against the turnover the profit is high.',hu:'A forgalomhoz képest magas a nyereség.'},
{x:'Sie hatte eine Woche geübt.',y:'Der erste Satz überraschte sie.',use:'obwohl',de:'Obwohl sie eine Woche geübt hatte, überraschte sie der erste Satz.',ok:['Der erste Satz überraschte sie, obwohl sie eine Woche geübt hatte.'],en:'Although she had practised for a week, the first sentence surprised her.',hu:'Bár egy hétig gyakorolt, az első mondat meglepte. (nő)'},
{x:'Sie hat nichts verlangt.',y:'Sie hat nur aufgezählt, was gewesen war.',use:'statt … zu',de:'Statt etwas zu verlangen, hat sie nur aufgezählt, was gewesen war.',ok:['Sie hat nur aufgezählt, was gewesen war, statt etwas zu verlangen.'],en:'Instead of demanding anything, she just listed what had happened.',hu:'Ahelyett, hogy bármit követelt volna, csak felsorolta, mi történt. (nő)'},
{x:'Er fragte nie.',y:'Er bekam nie etwas.',use:'weil',de:'Weil er nie fragte, bekam er nie etwas.',ok:['Er bekam nie etwas, weil er nie fragte.'],en:'Because he never asked, he never got anything.',hu:'Mivel soha nem kért, soha nem kapott semmit. (férfi)'}
],

/* ---------- Translate ---------- */
translate:[
{en:'What’s important to me is time for my family.',hu:'Ami nekem fontos, az a családomra szánt idő.',de:'Was mir wichtig ist, ist Zeit für meine Familie.',ok:['Was mir wichtig ist, ist (die) Zeit für meine Familie.']},
{en:'That’s none of your business.',hu:'Ez nem tartozik rád.',de:'Das geht dich nichts an.',ok:['Das geht Sie nichts an.']},
{en:'The costs amount to a thousand euros.',hu:'A költségek ezer euróra rúgnak.',de:'Die Kosten belaufen sich auf tausend Euro.',ok:['Die Kosten [belaufen sich auf/betragen] tausend Euro.']},
{en:'I’d like to negotiate about the sum.',hu:'Szeretnék az összegről tárgyalni.',de:'Ich würde gern über die Summe verhandeln.',ok:['Ich möchte (gern) über die Summe verhandeln.','Über die Summe würde ich gern verhandeln.']},
{en:'I won’t settle for that.',hu:'Ezzel nem elégszem meg.',de:'Damit gebe ich mich nicht zufrieden.',ok:['Ich gebe mich damit nicht zufrieden.','Ich gebe mich nicht damit zufrieden.']},
{en:'Considering the price the hotel is good.',hu:'Az árához képest jó a szálloda.',de:'Gemessen am Preis ist das Hotel gut.',ok:['Das Hotel ist gemessen am Preis gut.','Für den Preis ist das Hotel gut.']},
{en:'Who taught you that?',hu:'Ki tanított meg erre?',de:'Wer hat dir das beigebracht?'},
{en:'I’m coming on condition that you come too.',hu:'Eljövök azzal a feltétellel, hogy te is jössz.',de:'Ich komme unter der Bedingung, dass du auch kommst.',ok:['Ich komme unter der Bedingung, dass auch du kommst.']},
{en:'I’m staying at home, especially as I’m ill.',hu:'Otthon maradok, annál is inkább, mert beteg vagyok.',de:'Ich bleibe zu Hause, zumal ich krank bin.'},
{en:'I was very embarrassed.',hu:'Nagyon kínos volt nekem.',de:'Es war mir sehr peinlich.',ok:['Das war mir sehr peinlich.','Mir war das sehr peinlich.']},
{en:'What do you go by? (polite)',hu:'Mihez igazodik Ön?',de:'Woran orientieren Sie sich?'},
{en:'That’s exactly what I wanted to say.',hu:'Pontosan ezt akartam mondani.',de:'Genau das wollte ich sagen.',ok:['Das ist genau das, was ich sagen wollte.','Das wollte ich gerade sagen.']}
],
fromStory:[
{en:'And that’s how you rob a bank.',hu:'Így meg bankot szokás rabolni.',de:'Und so überfällt man eine Bank.'},
{en:'We were embarrassed.',hu:'Kínos volt nekünk.',de:'Es war uns peinlich.'},
{en:'Last year’s Nora would have been content with that.',hu:'A tavalyi Nora ezzel beérte volna.',de:'Damit hätte sich die Nora vom letzten Jahr zufriedengegeben.'},
{en:'I’ve practised them for so long.',hu:'Olyan sokáig gyakoroltam őket.',de:'Ich habe sie so lange geübt.'},
{en:'That was better than our offer.',hu:'Ez jobb volt, mint a mi ajánlatunk.',de:'Das war besser als unser Angebot'},
{en:'Perhaps a whole sentence?',hu:'Talán egy egész mondatot?',de:'Vielleicht einen ganzen Satz?'}
],

/* ---------- Talk ---------- */
talk:{de:'Führen Sie Ihr Gehaltsgespräch: Eröffnen Sie das Gespräch, nennen Sie zwei Argumente und eine Zahl, und reagieren Sie auf den Satz „Die Zeiten sind schwierig“.',en:'Have your salary talk: open the conversation, give two arguments and a figure, and react to the sentence “Times are hard”. (role play)',hu:'Folytassa le a bértárgyalását: nyissa meg a beszélgetést, mondjon két érvet és egy számot, és reagáljon a „Nehéz idők járnak” mondatra. (szerepjáték)',
steps:[
{name:{en:'Open',hu:'Nyitás'},say:['Ich möchte heute mit Ihnen über … sprechen.','Im Hinblick auf …']},
{name:{en:'Arguments',hu:'Érvek'},say:['Gemessen an …','Seit … bin ich für … verantwortlich, zumal …']},
{name:{en:'Your figure',hu:'A szám'},say:['Ich habe mich an … orientiert.','Ich halte … für angemessen.']},
{name:{en:'“Times are hard”',hu:'„Nehéz idők járnak”'},say:['Das verstehe ich, gleichwohl …','Was mir wichtig ist, ist …']},
{name:{en:'Alternative',hu:'Alternatíva'},say:['Gäbe es stattdessen die Möglichkeit, … zu …?','… unter der Bedingung, dass …']}],
words:['im Hinblick auf','messen an','zumal','sich orientieren an','sich belaufen auf','gleichwohl','sich zufriedengeben mit','anrechnen auf','die Bedingung','das Gehalt'],
model:'Vielen Dank, dass Sie sich Zeit nehmen. Ich möchte heute mit Ihnen über mein Gehalt sprechen. Seit Februar bin ich zusätzlich für die Schulung der neuen Kollegen verantwortlich, und seitdem hat sich die Zahl der Beschwerden halbiert. Gemessen an den Aufgaben, mit denen ich vor drei Jahren angefangen habe, mache ich inzwischen einen anderen Beruf. Ich habe mich an der Branche orientiert und halte dreihundert Euro mehr im Monat für angemessen. Dass die Zeiten schwierig sind, verstehe ich, gleichwohl zahlt sich gute Arbeit gerade dann aus, zumal es teurer wäre, jemanden neu zu suchen. Was mir wichtig ist, ist übrigens nicht allein die Summe. Sollte es dieses Jahr wirklich nicht möglich sein, gäbe es stattdessen die Möglichkeit, freitags frei zu haben? Darauf würde ich mich einlassen, unter der Bedingung, dass wir im Januar noch einmal reden. Mit einem Obstkorb gebe ich mich diesmal allerdings nicht zufrieden. Vom letzten habe ich noch drei Kiwis.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Salary talk',hu:'Bértárgyalás'},setting:{en:'An employee has prepared the wrong way.',hu:'Egy alkalmazott rosszul készült fel.'},lines:[
{who:'Chefin',de:'Sie wollten mich sprechen, Herr Janssen?',en:'You wanted to speak to me, Mr Janssen? (polite)',hu:'Beszélni akart velem, Janssen úr?'},
{who:'Herr Janssen',de:'Ja. Ich verlange zwanzig Prozent mehr. Das habe ich in einem Buch gelesen.',en:'Yes. I demand twenty per cent more. I read that in a book.',hu:'Igen. Húsz százalékkal többet követelek. Egy könyvben olvastam.'},
{who:'Chefin',de:'Was genau stand denn in dem Buch?',en:'What exactly did the book say, then?',hu:'Pontosan mi állt abban a könyvben?'},
{who:'Herr Janssen',de:'Dass man hoch anfangen und dann schweigen soll.',en:'That you should start high and then say nothing.',hu:'Hogy magasról kell kezdeni, aztán hallgatni.'},
{who:'Chefin',de:'Und warum schweigen Sie nicht?',en:'And why aren’t you saying nothing? (polite)',hu:'És miért nem hallgat?'},
{who:'Herr Janssen',de:'Weil Sie mich etwas gefragt haben.',en:'Because you asked me something. (polite)',hu:'Mert kérdezett valamit.'},
{who:'Chefin',de:'Legen Sie das Buch weg, und erzählen Sie mir, was Sie in diesem Jahr gemacht haben. Nur aufzählen, nicht verlangen.',en:'Put the book away and tell me what you’ve done this year. Just list it, don’t demand. (polite)',hu:'Tegye félre a könyvet, és mesélje el, mit csinált idén. Csak sorolja fel, ne követeljen.'},
{who:'Herr Janssen',de:'Na ja. Ich habe das Lager neu geordnet, dadurch sparen wir zwei Fahrten pro Woche. Ich habe Frau Osei vertreten, fünf Monate lang. Und ich habe dem neuen Lehrling beigebracht, mit dem Gabelstapler zu fahren, ohne dass jemand schreit.',en:'Well. I rearranged the storeroom, which saves us two trips a week. I stood in for Ms Osei, for five months. And I taught the new apprentice to drive the forklift without anybody screaming.',hu:'Hát jó. Átrendeztem a raktárt, ezzel heti két utat spórolunk. Öt hónapig helyettesítettem Osei asszonyt. És megtanítottam az új tanoncot targoncát vezetni úgy, hogy senki sem sikoltozik.'},
{who:'Chefin',de:'Davon wusste ich nichts, vom Lager zum Beispiel. Warum haben Sie das nie erwähnt?',en:'I didn’t know about that, about the storeroom for example. Why did you never mention it? (polite)',hu:'Erről nem tudtam, például a raktárról. Miért nem említette soha?'},
{who:'Herr Janssen',de:'Ich dachte, man sieht es.',en:'I thought one could see it.',hu:'Azt hittem, látszik.'},
{who:'Chefin',de:'Man sieht nur, was nicht funktioniert. Zwanzig Prozent sind nicht möglich, neun schon. Und das Buch leihen Sie bitte Frau Osei nicht.',en:'People only see what doesn’t work. Twenty per cent isn’t possible, nine is. And please don’t lend that book to Ms Osei. (polite)',hu:'Csak az látszik, ami nem működik. Húsz százalék nem lehetséges, kilenc igen. A könyvet pedig, kérem, ne adja kölcsön Osei asszonynak.'}],
questions:[
{q:'Wie beginnt Herr Janssen das Gespräch?',en:'How does Mr Janssen begin the talk?',hu:'Hogyan kezdi Janssen úr a beszélgetést?',options:['Zu bescheiden','Mit einem Kompliment','Zu fordernd'],a:2},
{q:'Was überzeugt die Chefin?',en:'What convinces the boss?',hu:'Mi győzi meg a főnöknőt?',options:['Seine konkreten Beispiele','Sein langes Schweigen','Der Rat aus dem Buch'],a:0},
{q:'Warum wusste die Chefin nichts von seiner Leistung?',en:'Why did the boss know nothing about his achievements?',hu:'Miért nem tudott a főnöknő a teljesítményéről?',options:['Sie war fünf Monate weg.','Er hat nie darüber gesprochen.','Frau Osei hat es verschwiegen.'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'An economist talks about money and silence.',hu:'Egy közgazdász a pénzről és a hallgatásról beszél.'},lines:[
{who:'Moderator',de:'Über Geld spricht man nicht, sagt ein deutsches Sprichwort. Frau Doktor Seidel, wem nützt dieser Satz?',en:'You don’t talk about money, says a German saying. Dr Seidel, who does this sentence help?',hu:'Pénzről nem beszélünk, tartja egy német mondás. Seidel doktornő, kinek jó ez a mondat?'},
{who:'Frau Seidel',de:'Vor allem denen, die das Geld auszahlen. Wer nicht weiß, was die Kollegin am Nachbartisch verdient, kann sich an nichts orientieren und gibt sich deshalb schneller zufrieden.',en:'Mainly those who pay out the money. If you don’t know what the colleague at the next desk earns, you have nothing to go by, and so you’re content sooner.',hu:'Elsősorban azoknak, akik fizetnek. Aki nem tudja, mennyit keres a szomszéd asztalnál ülő kolléganő, annak nincs mihez igazodnia, ezért hamarabb beéri kevesebbel.'},
{who:'Moderator',de:'Sie haben für eine Studie tausend Gehaltsgespräche ausgewertet. Was ist Ihnen aufgefallen?',en:'For a study you analysed a thousand salary talks. What did you notice? (polite)',hu:'Egy tanulmányhoz ezer bértárgyalást értékelt ki. Mi tűnt fel Önnek?'},
{who:'Frau Seidel',de:'Die durchschnittliche Dauer beläuft sich auf elf Minuten, und der Satz mit der Zahl fällt meistens in der zehnten. Neun Minuten lang entschuldigen sich die Leute dafür, dass sie da sind.',en:'The average length is eleven minutes, and the sentence with the number usually comes in the tenth. For nine minutes people apologise for being there.',hu:'Az átlagos időtartam tizenegy percre rúg, és a számot tartalmazó mondat általában a tizedikben hangzik el. Kilenc percig bocsánatot kérnek az emberek azért, hogy ott vannak.'},
{who:'Moderator',de:'Sollte man die Zahl also gleich am Anfang nennen?',en:'So should you give the number right at the beginning?',hu:'Akkor rögtön az elején ki kellene mondani a számot?'},
{who:'Frau Seidel',de:'Nach den Argumenten, aber vor dem Wetter. Und bitte eine genaue: Wer vierhundertzwanzig sagt, wirkt besser vorbereitet als jemand, der vierhundert sagt. Gerechnet haben oft beide nicht.',en:'After the arguments, but before the weather. And an exact one, please: anyone who says four hundred and twenty seems better prepared than somebody who says four hundred. Often neither of them has done the sums.',hu:'Az érvek után, de az időjárás előtt. És kérem, pontosat: aki négyszázhúszat mond, felkészültebbnek tűnik, mint aki négyszázat. Gyakran egyikük sem számolt utána.'},
{who:'Moderator',de:'Und wie war Ihr eigenes letztes Gespräch?',en:'And how was your own last talk? (polite)',hu:'És milyen volt a legutóbbi saját tárgyalása?'},
{who:'Frau Seidel',de:'Ich habe neun Minuten über das Wetter geredet.',en:'I talked about the weather for nine minutes.',hu:'Kilenc percig az időjárásról beszéltem.'}],
questions:[
{q:'Wem hilft es laut Frau Seidel, wenn niemand über Geld spricht?',en:'According to Ms Seidel, who does it help when nobody talks about money?',hu:'Seidel asszony szerint kinek jó, ha senki sem beszél a pénzről?',options:['Den Arbeitgebern','Den Beschäftigten','Niemandem'],a:0},
{q:'Was machen die meisten Menschen im Gespräch falsch?',en:'What do most people do wrong in the talk?',hu:'Mit rontanak el a legtöbben?',options:['Sie nennen eine zu hohe Zahl.','Sie reden nur über Kollegen.','Sie kommen viel zu spät zur Sache.'],a:2},
{q:'Warum empfiehlt sie eine genaue Zahl?',en:'Why does she recommend an exact number?',hu:'Miért ajánl pontos számot?',options:['Weil man damit gründlicher wirkt','Weil man genau rechnen muss','Weil runde Zahlen verboten sind'],a:0},
{q:'Was gibt sie am Ende zu?',en:'What does she admit at the end?',hu:'Mit ismer be a végén?',options:['Sie verdient zu viel.','Ihr geht es selbst nicht besser.','Ihre Studie war falsch.'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends talk about a price for a wedding cake.',hu:'Két barátnő egy esküvői torta áráról beszél.'},lines:[
{who:'Wiebke',de:'Meine Cousine möchte, dass ich ihre Hochzeitstorte backe. Fünf Etagen. Was soll ich dafür nehmen?',en:'My cousin wants me to bake her wedding cake. Five tiers. What should I charge for it?',hu:'Az unokatestvérem azt szeretné, hogy én süssem az esküvői tortáját. Öt emelet. Mennyit kérjek érte?'},
{who:'Samira',de:'Was hast du ihr denn gesagt?',en:'What did you tell her?',hu:'Mit mondtál neki?'},
{who:'Wiebke',de:'Dass ich nur die Eier berechne.',en:'That I’d only charge for the eggs.',hu:'Hogy csak a tojást számolom fel.'},
{who:'Samira',de:'Wiebke! Du brauchst dafür drei Tage. Woran hast du dich orientiert, am Preis von Eiern?',en:'Wiebke! You need three days for it. What did you go by, the price of eggs?',hu:'Wiebke! Három napig dolgozol rajta. Mihez igazodtál, a tojás árához?'},
{who:'Wiebke',de:'Sie gehört zur Familie. Es wäre mir peinlich.',en:'She’s family. I’d be embarrassed.',hu:'Családtag. Kínos lenne.'},
{who:'Samira',de:'Peinlich ist nur, wenn du in der Nacht vor der Hochzeit weinst. Was mich an der Sache stört, ist, dass du dich selbst nie mitrechnest.',en:'The only embarrassing thing is if you’re crying the night before the wedding. What bothers me about it is that you never count yourself in.',hu:'Csak az a kínos, ha az esküvő előtti éjjel sírsz. Engem az zavar az egészben, hogy magadat soha nem számolod bele.'},
{who:'Wiebke',de:'Und wenn sie sich dann eine andere Bäckerin sucht?',en:'And if she then looks for a different baker?',hu:'És ha akkor másik cukrászt keres?'},
{who:'Samira',de:'Dann isst du auf der Hochzeit als Gast, im Sitzen. Sag ihr den richtigen Preis und danach: „Die Hälfte rechne ich auf dein Geschenk an.“',en:'Then you’ll eat at the wedding as a guest, sitting down. Tell her the right price and then: “I’ll count half of it as your present.”',hu:'Akkor vendégként eszel az esküvőn, ülve. Mondd meg neki a rendes árat, aztán ezt: „A felét beszámítom az ajándékodba.”'},
{who:'Wiebke',de:'Das klingt gut. Üben wir das? Du bist meine Cousine.',en:'That sounds good. Shall we practise it? You’re my cousin.',hu:'Ez jól hangzik. Elgyakoroljuk? Te vagy az unokatestvérem.'},
{who:'Samira',de:'Gern. „Was, so teuer?“',en:'Gladly. “What, that expensive?”',hu:'Szívesen. „Mi, ilyen drága?”'},
{who:'Wiebke',de:'Entschuldigung, du hast recht, ich nehme nur die Eier.',en:'Sorry, you’re right, I’ll just charge for the eggs.',hu:'Bocsánat, igazad van, csak a tojást kérem.'},
{who:'Samira',de:'Noch mal.',en:'Once more.',hu:'Még egyszer.'}],
questions:[
{q:'Welchen Fehler hat Wiebke gemacht?',en:'What mistake did Wiebke make?',hu:'Milyen hibát követett el Wiebke?',options:['Sie hat ihre Arbeitszeit nicht berechnet.','Sie hat zu viele Eier gekauft.','Sie hat die Hochzeit vergessen.'],a:0},
{q:'Was schlägt Samira vor?',en:'What does Samira suggest?',hu:'Mit javasol Samira?',options:['Den Auftrag abzulehnen','Den vollen Preis zu nennen und die Hälfte zu schenken','Eine kleinere Torte zu backen'],a:1},
{q:'Wie verläuft die erste Übung?',en:'How does the first practice go?',hu:'Hogyan sikerül az első gyakorlás?',options:['Wiebke bleibt hart.','Samira bezahlt sofort.','Wiebke gibt sofort nach.'],a:2}]}
],
dictation:[
{de:'Ich möchte heute mit Ihnen über mein Gehalt sprechen.',en:'Today I’d like to talk to you about my salary. (polite)',hu:'Ma a fizetésemről szeretnék Önnel beszélni.'},
{de:'Was mir fehlt, ist eine klare Antwort.',en:'What I’m missing is a clear answer.',hu:'Ami hiányzik nekem, az egy világos válasz.'},
{de:'Der Unterschied beläuft sich auf zwölf Euro.',en:'The difference amounts to twelve euros.',hu:'A különbség tizenkét euróra rúg.'},
{de:'Er hat nie gefragt, zumal es ihm peinlich war.',en:'He never asked, especially as he was embarrassed.',hu:'Soha nem kérdezte meg, annál is inkább, mert kínos volt neki. (férfi)'},
{de:'Gemessen an ihrer Erfahrung verdient sie zu wenig.',en:'Measured against her experience she earns too little.',hu:'A tapasztalatához képest túl keveset keres. (nő)'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Ask your boss for a talk about your salary. Give one argument, no figure yet.',hu:'Kérj megbeszélést a főnöködtől a fizetésedről. Mondj egy érvet, számot még ne.'},words:['das Gehalt','im Hinblick auf','zumal','verhandeln über','messen an','ungünstig'],model:'Sehr geehrte Frau Kern, im Hinblick auf mein drittes Jahr in der Firma möchte ich gern mit Ihnen über mein Gehalt verhandeln. Gemessen an meinen heutigen Aufgaben passt es nicht mehr, zumal ich seit Mai auch die Lehrlinge betreue. Hätten Sie am Donnerstag eine halbe Stunde Zeit? Sollte der Termin ungünstig sein, komme ich auch am Freitag. Eine Liste mit Beispielen bringe ich mit, sie ist kurz. Mit freundlichen Grüßen, Lars Janssen'},
{task:{en:'Somebody offers you too little for something you made or did. Answer kindly but firmly.',hu:'Valaki túl keveset ajánl valamiért, amit készítettél vagy tettél. Válaszolj kedvesen, de határozottan.'},words:['sich zufriedengeben mit','die Summe','sich orientieren an','die Bedingung','nichtsdestotrotz','der Unterschied'],model:'Liebe Cousine, ich freue mich sehr auf deine Hochzeit. Nichtsdestotrotz müssen wir noch einmal über die Torte sprechen. Mit dreißig Euro kann ich mich leider nicht zufriedengeben, denn allein die Sahne kostet mehr. Ich habe mich an den Preisen im Ort orientiert, die Summe steht unten. Den Unterschied zwischen Freundschaft und Arbeit mache ich so: Die Hälfte schenke ich dir, unter der Bedingung, dass ich nicht auch noch singen muss. Deine Wiebke'},
{task:{en:'Teach somebody something in a short letter: how you learnt to ask for what you want.',hu:'Taníts meg valakit valamire egy rövid levélben: hogyan tanultad meg kérni, amit szeretnél.'},words:['beibringen','der Spiegel','peinlich','die Luft','der Mund','der Anfang'],model:'Lieber Leo, niemand kann dir das Fragen beibringen, aber ich sage dir, wie es bei mir war. Zuerst stand ich vor dem Spiegel, und es war mir schrecklich peinlich. Der Anfang war immer das Schwerste. Dann habe ich gelernt: Luft holen, den Satz sagen, den Mund wieder schließen. Der letzte Teil ist der wichtigste. Die meisten reden weiter, bis sie sich selbst Nein gesagt haben. Probier es am Samstag! Deine Oma'}
]
});
