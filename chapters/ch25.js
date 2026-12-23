/* ==========================================================================
   Chapter 25, level B1: Wenn ich du wäre (If I were you)
   Grammar: würde, hätte, wäre, könnte; imagined situations with wenn; advice and
   polite requests (sollte, an deiner Stelle); verbs with a fixed preposition
   (achten auf, verzichten auf, raten zu …).
   Listening: a voicemail from a worried mother, a radio doctor, a conversation at
   the chemist’s; dictation.
   Content only; the page is ch25.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch25',n:25,level:'B1',
title:'Wenn ich du wäre',
titles:{en:'If I were you',hu:'Ha én te lennék'},
blurb:{en:'Nora has a cold, and the whole house knows the only right cure. Seven neighbours, seven opinions, one onion in a sock.',hu:'Nora megfázott, és az egész ház tudja az egyetlen jó gyógymódot. Hét szomszéd, hét vélemény, egy hagyma a zokniban.'},
names:['Nora','Emil','Lauch','Jonas','Brandt','Winter','Sonntag'],

/* ---------- Story ---------- */
pages:
[
["Am Montagmorgen musste Nora im Treppenhaus dreimal niesen. Das war ein Fehler. In diesem Haus hörte man nämlich alles.",
"Um neun stand Herr Lauch vor der Tür. „Ich habe nur eine Erkältung“, sagte Nora im Schlafanzug. „Wenn ich ein bisschen schlafen könnte, wäre morgen alles wieder gut.“",
"„Schlafen?“ Herr Lauch schüttelte den Kopf. „An deiner Stelle würde ich eine Zwiebel nehmen. Klein schneiden, in eine Socke stecken und auf das Ohr legen. Meine Mutter ist damit siebenundneunzig geworden!“ Die Zwiebel hatte er schon dabei.",
"Um zehn kam Frau Brandt und machte das Fenster auf. „Du solltest mehr auf frische Luft achten!“ Um halb elf kam Frau Sonntag und machte es wieder zu. „Bei dieser Kälte könntest du dir den Tod holen! Falls du Fieber bekommst, ruf mich sofort an. Ich hätte auch noch einen Schal für dich.“",
"Dann kam Herr Sonntag mit einem Topf Hühnersuppe. „Wenn ich du wäre, würde ich heute auf Kaffee verzichten“, sagte er und trank ihren Kaffee aus.",
"Um zwölf sah Jonas herein, der Student aus dem dritten Stock. Er studierte Philosophie. „Woran leidest du genau?“, fragte er. „Und wärst du auch krank, wenn niemand davon wüsste?“ Nora dachte kurz darüber nach. Danach hatte sie auch noch Kopfschmerzen.",
"Frau Winter brachte Tee mit Honig und riet ihr zu langsamer Musik. Fünf Minuten später hörte man das Klavier.",
"Am Nachmittag lag Nora im Bett, mit kalter Luft, warmen Schals und einer Zwiebel am Ohr. Sie roch nach Gemüse. Alle waren zurückgekommen, saßen in ihrem Zimmer und stritten über die beste Medizin. Das Fenster ging auf und zu, auf und zu.",
"„Ich habe mich in meinen Mann verliebt, als er krank war“, erzählte Frau Sonntag. „Er konnte nicht weglaufen.“",
"Nora zweifelte langsam an ihrem Verstand. Sechs Nachbarn, sechs Meinungen, und niemand hatte gefragt, was sie selbst wollte."],
["Da ging die Tür noch einmal auf. Es war Emil, der kleinste Sonntag. Er war sieben Jahre alt und der siebte Nachbar an diesem Tag.",
"„Hast du auch einen Rat für mich?“, fragte Nora schwach.",
"Emil überlegte lange. „Wenn ich du wäre“, sagte er dann, „würde ich auf keinen Fall gesund werden. Morgen haben wir nämlich Mathe.“",
"Zum ersten Mal an diesem Tag musste Nora lachen.",
"„Und wenn du dir etwas wünschen könntest?“, fragte Emil. „Was hättest du am liebsten?“",
"Es wurde still im Zimmer. Diese Frage hatte ihr noch niemand gestellt.",
"„Ruhe“, flüsterte Nora, damit es die anderen nicht hörten. „Ich würde so gern schlafen. Nur schlafen. Aber alle sind so nett zu mir und sorgen sich um mich. Deswegen kann ich sie nicht wegschicken.“",
"Emil nickte. „Ich schon“, sagte er.",
"Er schob die Erwachsenen aus dem Zimmer, einen nach dem anderen, sogar seine eigene Mutter. Nora hörte die Wohnungstür. Und danach hörte sie zum ersten Mal seit dem Morgen gar nichts.",
"Sie schlief vierzehn Stunden. Als sie aufwachte, schien die Sonne ins Zimmer. Der Husten war weg, und sie hatte Hunger. Vorsichtig öffnete sie die Wohnungstür. Auf der Fußmatte saß Emil auf einem Kissen und las. Über ihm hing ein Zettel mit großen, schiefen Buchstaben: „Wenn ich Sie wäre, würde ich jetzt gehen. Sonst wecke ich den Papagei.“",
"Am Abend trafen sich alle in Noras Küche.",
"„Das war die Zwiebel“, sagte Herr Lauch zufrieden.",
"„Die frische Luft!“, rief Frau Brandt.",
"„Die warme Luft“, sagte Frau Sonntag.",
"Herr Sonntag zeigte auf den leeren Suppentopf. Jonas meinte, dass Nora vielleicht gar nicht krank gewesen war.",
"„Wenn ich wählen müsste“, sagte Nora und sah zu Emil, „würde ich mich für den letzten Rat entscheiden.“",
"„Welchen denn?“, fragten alle.",
"Aber dazu kam sie nicht mehr. Herr Lauch machte nämlich plötzlich ein seltsames Gesicht. Er hob den Kopf, schloss die Augen und nieste. Einmal, zweimal, dreimal.",
"Alle sahen ihn an. Frau Brandt ging zum Fenster. Frau Sonntag suchte einen Schal.",
"„An deiner Stelle würde ich mich hinlegen“, sagte Nora freundlich. „Ich hätte da noch eine Zwiebel.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Montagmorgen":["Monday morning","hétfő reggel"],"Nora":["Nora","Nora"],"Treppenhaus":["stairwell","lépcsőház"],"dreimal":["three times","háromszor"],"niesen":["to sneeze","tüsszenteni"],"Fehler":["mistake","hiba"],"nämlich":["you see (gives the reason)","ugyanis"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Erkältung":["cold","megfázás"],"Schlafanzug":["pyjamas","pizsama"],
"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"schlafen":["(to) sleep","aludni"],"schüttelte":["shook","rázta"],"Stelle":["(an deiner Stelle) if I were you","(an deiner Stelle) a te helyedben"],"Zwiebel":["onion","hagyma"],"schneiden":["cut, chop","felvágni"],"Socke":["sock","zokni"],"stecken":["put, stick","belerakni"],"Ohr":["ear","fül"],"legen":["(to) put, lay","rátenni"],
"siebenundneunzig":["ninety-seven","kilencvenhét"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"solltest":["should","kellene"],"frische":["fresh","friss"],"Luft":["air","levegő"],"achten":["(achten auf) pay attention to","(achten auf) ügyelni valamire"],"Kälte":["cold","hideg"],"könntest":["could","(meg)tehetnéd"],"Tod":["(sich den Tod holen) catch your death","(sich den Tod holen) halálra fázni"],"holen":["catch, get","(itt) elkapni"],
"Falls":["If, in case","Ha, amennyiben"],"Fieber":["a temperature, fever","láz"],"bekommst":["get","kapsz"],"ruf":["(ruf … an) call","(ruf … an) hívj fel"],"Schal":["scarf","sál"],"Topf":["pot","fazék"],"Hühnersuppe":["chicken soup","tyúkhúsleves"],"verzichten":["(verzichten auf) do without","(verzichten auf) lemondani róla"],"trank":["(trank … aus) drank up","(trank … aus) kiitta"],"Jonas":["Jonas","Jonas"],
"herein":["(hereinsehen) in, round the door","(hereinsehen) be"],"Student":["student","egyetemista"],"Stock":["floor, storey","emelet"],"studierte":["was studying","(egyetemen) tanult"],"Philosophie":["philosophy","filozófia"],"leidest":["(leiden an) suffer from","(leiden an) szenvedsz valamiben"],"wärst":["would … be","lennél"],"krank":["ill","beteg"],"wüsste":["knew","tudna"],"Kopfschmerzen":["headache","fejfájás"],
"Winter":["Winter (surname)","Winter (vezetéknév)"],"Honig":["honey","méz"],"riet":["(raten zu) advised","(raten zu) tanácsolta"],"langsamer":["slow","lassú"],"Musik":["music","zene"],"später":["later","később"],"Klavier":["piano","zongora"],"Nachmittag":["afternoon","délután"],"Bett":["bed","ágy"],"kalter":["cold","hideg"],
"warmen":["warm","meleg"],"Schals":["scarves","sálak"],"roch":["smelled","szaglott, illatozott"],"Gemüse":["vegetables","zöldség"],"zurückgekommen":["come back","visszajöttek"],"stritten":["argued","vitatkoztak"],"Medizin":["medicine","orvosság"],"verliebt":["(sich verlieben in) fell in love with","(sich verlieben in) beleszeretett"],"erzählte":["told","mesélt"],"weglaufen":["run away","elfutni"],
"zweifelte":["(zweifeln an) doubted","(zweifeln an) kételkedett"],"Verstand":["(common) sense, mind","józan ész"],"Nachbarn":["neighbours","szomszédok"],"Meinungen":["opinions","vélemények"],"Emil":["Emil","Emil"],"kleinste":["smallest, youngest","legkisebb"],"siebte":["seventh","hetedik"],"Nachbar":["neighbour","szomszéd"],"Rat":["(piece of) advice","tanács"],"schwach":["weakly","gyengén"],
"überlegte":["thought","gondolkodott"],"Fall":["(auf keinen Fall) on no account","(auf keinen Fall) semmiképpen"],"gesund":["well, healthy","egészséges"],"Mathe":["maths","matek"],"lachen":["to laugh","nevetni"],"wünschen":["(sich wünschen) wish for","(sich wünschen) kívánni"],"hättest":["would … have","(ha választhatnál) szeretnél"],"liebsten":["(am liebsten) most of all","(am liebsten) legszívesebben"],"still":["quiet","csend"],"Ruhe":["peace and quiet","nyugalom"],
"flüsterte":["whispered","suttogta"],"hörten":["heard","hallják"],"gern":["gladly, of course","szívesen"],"nett":["nice, kind","kedves"],"sorgen":["(sich sorgen um) worry about","(sich sorgen um) aggódnak valakiért"],"wegschicken":["send away","elküldeni"],"nickte":["nodded","bólogatott"],"schob":["pushed","betolta"],"Erwachsenen":["grown-ups","felnőttek"],"sogar":["even","sőt, még … is"],
"Wohnungstür":["front door of the flat","lakásajtó"],"gar":["(gar nichts) nothing at all","(gar nichts) egyáltalán semmi"],"schlief":["slept","aludt"],"vierzehn":["fourteen","tizennégy"],"aufwachte":["woke up","felébredt"],"schien":["was shining","sütött"],"Sonne":["sun(shine)","napsütés"],"Husten":["cough","köhögés"],"Hunger":["hunger; (Hunger haben) to be hungry","éhség; (Hunger haben) éhes"],"vorsichtig":["careful","óvatos"],
"öffnete":["opened","kinyitotta az ajtót"],"Fußmatte":["doormat","lábtörlő"],"Kissen":["cushion","párna"],"hing":["hung, was hanging","lógott"],"Zettel":["note, slip of paper","cédula"],"schiefen":["crooked","ferde"],"Buchstaben":["letters","betűk"],"wecke":["wake up","felébresztem"],"Papagei":["parrot","papagáj"],"trafen":["(sich treffen) met","(sich treffen) találkoztak"],
"Noras":["Nora’s","Nora … -ja"],"Küche":["kitchen","konyha"],"zufrieden":["satisfied, contentedly","elégedetten"],"warme":["warm","meleg"],"Suppentopf":["soup pot","levesesfazék"],"meinte":["thought, said","azt mondta, úgy vélte"],"wählen":["choose","választani"],"entscheiden":["(sich entscheiden für) decide on","(sich entscheiden für) dönteni valami mellett"],"fragten":["asked","kérdezték"],"seltsames":["strange","furcsa"],
"Gesicht":["face","arc"],"hob":["raised","felemelte"],"schloss":["closed","becsukta"],"nieste":["sneezed","tüsszentett"],"suchte":["looked for","keresett"],"hinlegen":["(sich hinlegen) lie down","(sich hinlegen) lefeküdni"],"freundlich":["friendly","barátságosan"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'When you’re ill',hu:'Ha beteg vagy'},words:[
{de:'die Erkältung',en:'the cold (illness)',hu:'megfázás'},
{de:'das Fieber',en:'the fever, temperature',hu:'láz'},
{de:'der Husten',en:'the cough',hu:'köhögés'},
{de:'die Kopfschmerzen',en:'the headache',hu:'fejfájás',note:{en:'Plural in German: Ich habe Kopfschmerzen.',hu:'A németben többes szám: Ich habe Kopfschmerzen.'}},
{de:'die Medizin',en:'the medicine',hu:'orvosság'},
{de:'das Ohr',en:'the ear',hu:'fül'},
{de:'der Honig',en:'the honey',hu:'méz'},
{de:'das Gemüse',en:'the vegetables',hu:'zöldség',note:{en:'Always singular: Das Gemüse ist frisch.',hu:'Mindig egyes szám: Das Gemüse ist frisch.'}}]},
{name:{en:'In Nora’s flat',hu:'Nora lakásában'},words:[
{de:'die Socke',en:'the sock',hu:'zokni'},
{de:'der Schal',en:'the scarf',hu:'sál',forms:['Schals','Schal']},
{de:'das Kissen',en:'the cushion, pillow',hu:'párna'},
{de:'die Fußmatte',en:'the doormat',hu:'lábtörlő'},
{de:'der Erwachsene',en:'the grown-up, adult',hu:'felnőtt',forms:['Erwachsenen','Erwachsene']},
{de:'die Musik',en:'the music',hu:'zene'},
{de:'der Verstand',en:'the mind, common sense',hu:'józan ész'},
{de:'der Tod',en:'the death',hu:'halál'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'achten auf',en:'to pay attention to',hu:'ügyelni valamire',c:'Akk',forms:['achten','geachtet']},
{de:'verzichten auf',en:'to do without',hu:'lemondani valamiről',c:'Akk',forms:['verzichten','verzichtet']},
{de:'leiden an',en:'to suffer from',hu:'szenvedni valamiben',c:'Dat',forms:['leidest','litt','gelitten']},
{de:'raten zu',en:'to advise (to do or take)',hu:'tanácsolni valamit',c:'Dat',forms:['riet','rät','geraten'],note:{en:'The person is in the Dativ too: Ich rate dir zu einer Pause.',hu:'A személy is Dativban áll: Ich rate dir zu einer Pause.'}},
{de:'sich entscheiden für',en:'to decide on',hu:'dönteni valami mellett',c:'Akk',forms:['entscheiden','entschied','entschieden']},
{de:'zweifeln an',en:'to doubt',hu:'kételkedni valamiben',c:'Dat',forms:['zweifelte','zweifle','gezweifelt']},
{de:'sich sorgen um',en:'to worry about',hu:'aggódni valakiért',c:'Akk',forms:['sorgen sich','gesorgt'],note:{en:'Also: sich Sorgen machen um.',hu:'Így is: sich Sorgen machen um.'}},
{de:'sich verlieben in',en:'to fall in love with',hu:'beleszeretni valakibe',c:'Akk',forms:['verliebt']}]},
{name:{en:'What people do',hu:'Mit csinálnak az emberek'},words:[
{de:'niesen',en:'to sneeze',hu:'tüsszenteni',forms:['niesen','nieste','geniest']},
{de:'schneiden',en:'to cut',hu:'vágni',forms:['schneiden','schnitt','geschnitten']},
{de:'stecken',en:'to stick, put (into)',hu:'belerakni',forms:['stecken','steckte','gesteckt']},
{de:'überlegen',en:'to think (it over)',hu:'gondolkodni, megfontolni',forms:['überlegte','überlegt']},
{de:'sich wünschen',en:'to wish for',hu:'kívánni (magának)',forms:['wünschen','wünscht','gewünscht']},
{de:'wecken',en:'to wake (somebody) up',hu:'felébreszteni',forms:['wecke','geweckt']},
{de:'schieben',en:'to push',hu:'tolni',forms:['schob','geschoben']},
{de:'studieren',en:'to study (at university)',hu:'egyetemre járni',forms:['studierte','studiert']}]},
{name:{en:'How things are',hu:'Milyenek a dolgok'},words:[
{de:'gesund',en:'healthy, well',hu:'egészséges'},
{de:'schwach',en:'weak',hu:'gyenge'},
{de:'schief',en:'crooked',hu:'ferde',forms:['schiefen']},
{de:'seltsam',en:'strange',hu:'furcsa',ok:['komisch'],forms:['seltsames']},
{de:'auf keinen Fall',en:'on no account',hu:'semmiképpen'},
{de:'am liebsten',en:'most of all',hu:'legszívesebben'},
{de:'an deiner Stelle',en:'if I were you (in your place)',hu:'a te helyedben'},
{de:'deswegen',en:'that’s why',hu:'emiatt, ezért',ok:['deshalb']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Konjunktiv II: würde, hätte, wäre',hu:'Feltételes mód: würde, hätte, wäre'},
targets:['wäre morgen alles wieder gut','Ich hätte auch noch einen Schal','Ich würde so gern schlafen','Was hättest du am liebsten','wärst du auch krank'],
text:{en:'This is the form for everything that isn’t real, or not yet. For almost all verbs use würde + infinitive at the end: Ich würde gern schlafen. haben, sein and the modal verbs have their own short forms: hätte, wäre, könnte, müsste, dürfte, sollte. Nobody says würde haben or würde sein in normal talk.',hu:'Ez az alak mindenre, ami nem valós, vagy még nem az. Szinte minden igénél: würde + főnévi igenév a végén: Ich würde gern schlafen. A haben, a sein és a módbeli igék saját rövid alakot kapnak: hätte, wäre, könnte, müsste, dürfte, sollte. Beszédben nem mondjuk, hogy würde haben vagy würde sein. Magyarul: -na, -ne.'},
table:[['','sein','haben','können','andere Verben'],['ich, er, sie','*wäre*','*hätte*','*könnte*','*würde* … schlafen'],['du','*wärst*','*hättest*','*könntest*','*würdest* … schlafen'],['wir, sie, Sie','*wären*','*hätten*','*könnten*','*würden* … schlafen']],
examples:[{de:'Ich hätte gern mehr Zeit.',en:'I’d like to have more time.',hu:'Szeretném, ha több időm lenne.'},{de:'Das wäre wunderbar!',en:'That would be wonderful!',hu:'Az csodálatos lenne!'},{de:'Was würdest du mit einer Million machen?',en:'What would you do with a million?',hu:'Mit csinálnál egymillióval?'}],
drill:[{en:'I’d like to be by the sea now.',hu:'Szeretnék most a tengernél lenni.',de:'Ich ___ jetzt gern am Meer.',a:'wäre'},
{en:'We’d like to have a dog, but the flat is too small.',hu:'Szeretnénk egy kutyát, de túl kicsi a lakás.',de:'Wir ___ gern einen Hund, aber die Wohnung ist zu klein.',a:'hätten'},
{en:'What would you say to him?',hu:'Mit mondanál neki?',de:'Was ___ du ihm sagen?',a:'würdest'},
{en:'A coffee would be nice now.',hu:'Jó lenne most egy kávé.',de:'Ein Kaffee ___ jetzt schön.',a:'wäre'},
{en:'My sister would never say something like that.',hu:'A nővérem sosem mondana ilyet.',de:'Meine Schwester würde nie so etwas ___.',a:'sagen',ok:['machen','tun']}]},
{title:{en:'Imagined situations: Wenn ich …, würde ich …',hu:'Elképzelt helyzetek: Wenn ich …, würde ich …'},
targets:['Wenn ich ein bisschen schlafen könnte, wäre','Wenn ich du wäre, würde ich','wenn du dir etwas wünschen könntest','Wenn ich wählen müsste','wenn niemand davon wüsste'],
text:{en:'Both halves take the Konjunktiv II, because both are only in your head. In the wenn half the verb goes to the end, and the main half starts with its verb: Wenn ich Zeit hätte, würde ich kommen. Two verbs meet at the comma. With real chances use the normal present: Wenn ich Zeit habe, komme ich.',hu:'Mindkét fél feltételes módban áll, mert mindkettő csak a fejedben létezik. A wenn-es részben az ige a végére kerül, a főmondat az igével kezdődik: Wenn ich Zeit hätte, würde ich kommen. A vesszőnél két ige találkozik. Ha valódi az esély, sima jelen idő kell: Wenn ich Zeit habe, komme ich. Magyarul: ha lenne időm, jönnék; de: ha lesz időm, jövök.'},
table:[['Wenn-Teil (Verb am Ende)','Hauptsatz (Verb zuerst)'],['Wenn ich reich *wäre*,','*würde* ich weniger *arbeiten*.'],['Wenn du mich *fragen würdest*,','*wäre* die Antwort Ja.'],['Wenn sie Zeit *hätte*,','*könnte* sie mitkommen.'],['möglich: Wenn sie Zeit *hat*,','*kommt* sie mit.']],
examples:[{de:'Wenn ich ein Vogel wäre, würde ich im Winter nach Süden fliegen.',en:'If I were a bird, I’d fly south in winter.',hu:'Ha madár lennék, télen délre repülnék.'},{de:'Was würdest du tun, wenn du unsichtbar wärst?',en:'What would you do if you were invisible?',hu:'Mit tennél, ha láthatatlan lennél?'},{de:'Wenn das Wetter besser wäre, könnten wir grillen.',en:'If the weather were better, we could have a barbecue.',hu:'Ha jobb lenne az idő, grillezhetnénk.'}],
drill:[{en:'If I had more money, I’d travel round the world.',hu:'Ha több pénzem lenne, világ körüli útra mennék.',de:'Wenn ich mehr Geld ___, würde ich eine Weltreise machen.',a:'hätte'},
{en:'If you weren’t so tired, we could go dancing.',hu:'Ha nem lennél ilyen fáradt, elmehetnénk táncolni.',de:'Wenn du nicht so müde ___, könnten wir tanzen gehen.',a:'wärst'},
{en:'If he got up earlier, he wouldn’t miss the bus.',hu:'Ha korábban kelne, nem késné le a buszt.',de:'Wenn er früher aufstehen würde, ___ er den Bus nicht verpassen.',a:'würde'},
{en:'We’d come more often if you (all) didn’t live so far away.',hu:'Gyakrabban jönnénk, ha nem laknátok ilyen messze.',de:'Wir würden öfter kommen, wenn ihr nicht so weit weg wohnen ___.',a:'würdet'},
{en:'If I could do magic, the washing-up would be done already.',hu:'Ha tudnék varázsolni, már kész lenne a mosogatás.',de:'Wenn ich zaubern ___, wäre der Abwasch schon fertig.',a:'könnte'}]},
{title:{en:'Advice and polite requests: sollte, könnte, an deiner Stelle',hu:'Tanács és udvarias kérés: sollte, könnte, an deiner Stelle'},
targets:['An deiner Stelle würde ich eine Zwiebel nehmen','Du solltest mehr auf frische Luft achten','Wenn ich du wäre','An deiner Stelle würde ich mich hinlegen'],
text:{en:'Three ways to give advice, from soft to clear: Du könntest … (one idea), An deiner Stelle würde ich … (what I would do), Du solltest … (you really should). The same forms make a request polite: Könntest du mir helfen? Hättest du kurz Zeit? The plain form Hilf mir! sounds like an order.',hu:'Három módja a tanácsadásnak, a puhától az egyértelműig: Du könntest … (egy ötlet), An deiner Stelle würde ich … (én ezt tenném), Du solltest … (tényleg kellene). Ugyanezek az alakok teszik udvariassá a kérést: Könntest du mir helfen? Hättest du kurz Zeit? A sima Hilf mir! parancsnak hangzik. Magyarul: tehetnéd; a helyedben; kellene.'},
table:[['Wie stark?','Form','Beispiel'],['eine Idee','*Du könntest …*','Du könntest einen Tee trinken.'],['mein Rat','*An deiner Stelle würde ich …*','An deiner Stelle würde ich schlafen.'],['deutlich','*Du solltest …*','Du solltest zum Arzt gehen.'],['Bitte','*Könntest du …? Hättest du …?*','Hättest du kurz Zeit?']],
examples:[{de:'Du solltest weniger Kaffee trinken.',en:'You should drink less coffee.',hu:'Kevesebb kávét kellene innod.'},{de:'An deiner Stelle würde ich sofort anrufen.',en:'If I were you, I’d call at once.',hu:'A helyedben azonnal telefonálnék.'},{de:'Könnten Sie bitte das Fenster schließen?',en:'Could you close the window, please? (polite)',hu:'Becsukná kérem az ablakot?'}],
drill:[{en:'If I were you, I wouldn’t say anything.',hu:'A helyedben nem szólnék semmit.',de:'An deiner ___ würde ich nichts sagen.',a:'Stelle'},
{en:'You really should take a break.',hu:'Tényleg pihenned kellene egy kicsit.',de:'Du ___ wirklich mal Pause machen.',a:'solltest',ok:['könntest','müsstest']},
{en:'Could you pass me the salt, please?',hu:'Ideadnád a sót, kérlek?',de:'___ du mir bitte das Salz geben?',a:'Könntest',ok:['Würdest','Kannst']},
{en:'Would you have a moment for me? (polite)',hu:'Lenne egy perce rám? (magázva)',de:'___ Sie einen Moment Zeit für mich?',a:'Hätten',ok:['Haben']},
{en:'If I were you, I’d take the red dress.',hu:'Ha a helyedben lennék, a piros ruhát venném meg.',de:'Wenn ich du ___, würde ich das rote Kleid nehmen.',a:'wäre'}]},
{title:{en:'Verbs with a fixed preposition: achten auf, verzichten auf',hu:'Vonzatos igék: achten auf, verzichten auf'},
targets:['auf frische Luft achten','auf Kaffee verzichten','Woran leidest du','riet ihr zu langsamer Musik','in meinen Mann verliebt','zweifelte langsam an ihrem Verstand','sorgen sich um mich','für den letzten Rat entscheiden'],
text:{en:'The words of doctors, friends and mothers. raten needs two Dative: Ich rate dir zu einer Pause. Feelings go in a direction: sich verlieben in + Akkusativ, sich sorgen um + Akkusativ. leiden an and zweifeln an take the Dativ. If a whole sentence follows, use da- or zu: Achte darauf, dass du genug trinkst. Ich verzichte darauf, dich zu wecken.',hu:'Az orvosok, barátok és anyák szavai. A raten két Dativot kér: Ich rate dir zu einer Pause. Az érzéseknek iránya van: sich verlieben in + Akkusativ, sich sorgen um + Akkusativ. A leiden an és a zweifeln an vonzata Dativ. Ha egész mondat követi, da- vagy zu kell: Achte darauf, dass du genug trinkst. Ich verzichte darauf, dich zu wecken.'},
table:[['+ Akkusativ','','+ Dativ',''],['achten','*auf* das Essen','leiden','*an* einer Erkältung'],['verzichten','*auf* Zucker','zweifeln','*an* seinem Plan'],['sich entscheiden','*für* den blauen','raten (+ Dativ)','*zu* einer Pause'],['sich sorgen','*um* dich','sich verlieben (Akk.!)','*in* einen Kollegen']],
examples:[{de:'Achte bitte auf die Stufe!',en:'Please mind the step!',hu:'Vigyázz a lépcsőfokra!'},{de:'Ich könnte nie auf Brot verzichten.',en:'I could never do without bread.',hu:'Sosem tudnék lemondani a kenyérről.'},{de:'Wofür hast du dich entschieden?',en:'What did you decide on?',hu:'Mi mellett döntöttél?'}],
drill:[{en:'My doctor advised me to take more exercise.',hu:'Az orvosom több mozgást tanácsolt.',de:'Meine Ärztin hat mir ___ mehr Bewegung geraten.',a:'zu'},
{en:'Mum always worries about us.',hu:'Anya mindig aggódik értünk.',de:'Mama sorgt sich immer ___ uns.',a:'um'},
{en:'He’s fallen in love with a Spanish woman.',hu:'Beleszeretett egy spanyol nőbe. (férfi)',de:'Er hat sich ___ eine Spanierin verliebt.',a:'in'},
{en:'I don’t doubt you.',hu:'Nem kételkedem benned.',de:'Ich zweifle nicht ___ dir.',a:'an'},
{en:'Pay attention to the date! (polite)',hu:'Figyeljen a dátumra!',de:'Achten Sie ___ das Datum!',a:'auf'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the pharmacy',hu:'A gyógyszertárban'},lines:[
{who:'Apothekerin',de:'Guten Tag, was kann ich für Sie tun?',en:'Hello, what can I do for you? (polite)',hu:'Jó napot, miben segíthetek?'},
{who:'Ben',de:'Ich hätte gern etwas gegen Husten. Es sollte aber nach nichts schmecken.',en:'I’d like something for a cough. But it should taste of nothing.',hu:'Köhögésre szeretnék valamit. De ne legyen semmilyen íze.'},
{who:'Apothekerin',de:'Da würde ich Ihnen zu diesen Tabletten raten. Haben Sie auch Fieber?',en:'Then I’d recommend these tablets. Do you have a temperature too? (polite)',hu:'Akkor ezt a tablettát ajánlanám. Láza is van?'},
{who:'Ben',de:'Nein, nur Kopfschmerzen. Aber ich habe heute auf Kaffee verzichtet.',en:'No, only a headache. But I’ve gone without coffee today.',hu:'Nem, csak a fejem fáj. De ma nem ittam kávét.'},
{who:'Apothekerin',de:'Dann würde ich mich an Ihrer Stelle zuerst für einen Kaffee entscheiden.',en:'Then if I were you, I’d go for a coffee first. (polite)',hu:'Akkor az Ön helyében először egy kávé mellett döntenék.'},
{who:'Ben',de:'Sie sind die beste Apothekerin der Welt.',en:'You’re the best pharmacist in the world. (polite)',hu:'Ön a világ legjobb gyógyszerésze.'}]},
{title:{en:'In love, or just ill?',hu:'Szerelmes, vagy csak beteg?'},lines:[
{who:'Mira',de:'Du siehst schrecklich aus. Bist du krank?',en:'You look terrible. Are you ill?',hu:'Borzasztóan nézel ki. Beteg vagy?'},
{who:'Tom',de:'Ich kann nicht schlafen und nicht essen. Und mein Herz klopft wie verrückt.',en:'I can’t sleep and I can’t eat. And my heart is pounding like mad.',hu:'Nem tudok aludni, sem enni. És úgy ver a szívem, mint az őrült.'},
{who:'Mira',de:'Seit wann? Seit dem neuen Kollegen aus Rom?',en:'Since when? Since the new colleague from Rome?',hu:'Mióta? Az új római kolléga óta?'},
{who:'Tom',de:'Wie kommst du denn darauf?',en:'What makes you think that?',hu:'Ezt meg honnan veszed?'},
{who:'Mira',de:'Wenn du nur eine Erkältung hättest, würdest du nicht seit gestern Italienisch lernen.',en:'If you only had a cold, you wouldn’t have been learning Italian since yesterday.',hu:'Ha csak megfáztál volna, nem tanulnál tegnap óta olaszul.'},
{who:'Tom',de:'Was würdest du an meiner Stelle tun?',en:'What would you do in my place?',hu:'Te mit tennél a helyemben?'},
{who:'Mira',de:'Ich würde ihn zum Eis einladen. Und vorher duschen.',en:'I’d invite him for an ice cream. And have a shower first.',hu:'Meghívnám egy fagyira. És előtte zuhanyoznék.'}]}
],
sort:[
{title:{en:'Real or imagined?',hu:'Valós vagy elképzelt?'},buckets:[{en:'real',hu:'valós'},{en:'imagined',hu:'elképzelt'}],items:[['Wenn ich Zeit habe, komme ich.',0],['Wenn ich Zeit hätte, käme ich.',1],['Ich wäre gern reich.',1],['Ich bin müde.',0],['Er könnte Pilot sein.',1],['Sie kann gut kochen.',0],['Wir würden gern bleiben.',1],['Ich hatte ein Fahrrad.',0],['Ich hätte gern ein Fahrrad.',1],['Wir waren in Rom.',0]]},
{title:{en:'Advice, wish or request?',hu:'Tanács, kívánság vagy kérés?'},buckets:[{en:'advice',hu:'tanács'},{en:'wish',hu:'kívánság'},{en:'request',hu:'kérés'}],items:[['Du solltest früher schlafen.',0],['Ich wäre jetzt gern am Meer.',1],['Könntest du leiser sein?',2],['An deiner Stelle würde ich warten.',0],['Ich hätte gern einen Garten.',1],['Würden Sie bitte hier unterschreiben?',2],['Du könntest ihm schreiben.',0],['Wenn ich nur fliegen könnte!',1],['Hättest du kurz Zeit?',2]]}
],
spot:[
{de:'Wenn ich reich bin, würde ich nur noch reisen.',bad:'bin',fix:'Wenn ich reich wäre, würde ich nur noch reisen.',en:'If I were rich, I’d only travel.',hu:'Ha gazdag lennék, csak utaznék.',why:{en:'imagined: both halves need the Konjunktiv II',hu:'elképzelt: mindkét fél feltételes módban áll'}},
{de:'Ich hatte gern ein Glas Wasser, bitte.',bad:'hatte',fix:'Ich hätte gern ein Glas Wasser, bitte.',en:'I’d like a glass of water, please.',hu:'Egy pohár vizet kérnék.',why:{en:'a wish needs the two dots: hätte',hu:'a kívánsághoz két pont kell: hätte'}},
{de:'An deiner Stelle wurde ich zum Arzt gehen.',bad:'wurde',fix:'An deiner Stelle würde ich zum Arzt gehen.',en:'If I were you, I’d see a doctor.',hu:'A helyedben elmennék orvoshoz.',why:{en:'wurde means “became”; advice needs würde',hu:'a wurde azt jelenti: lett; tanácshoz würde kell'}},
{de:'Wenn das Wetter schöner wäre, wir würden grillen.',bad:'wir',fix:'Wenn das Wetter schöner wäre, würden wir grillen.',en:'If the weather were nicer, we’d have a barbecue.',hu:'Ha szebb lenne az idő, grilleznénk.',why:{en:'the verb comes right after the comma',hu:'a vessző után rögtön az ige jön'}},
{de:'Bitte achte an deine Gesundheit!',bad:'an',fix:'Bitte achte auf deine Gesundheit!',en:'Please look after your health!',hu:'Kérlek, vigyázz az egészségedre!',why:{en:'achten auf + Akkusativ',hu:'achten auf + Akkusativ'}},
{de:'Sie hat sich mit ihren Lehrer verliebt.',bad:'mit',fix:'Sie hat sich in ihren Lehrer verliebt.',en:'She’s fallen in love with her teacher.',hu:'Beleszeretett a tanárába. (nő)',why:{en:'sich verlieben in + Akkusativ',hu:'sich verlieben in + Akkusativ'}},
{de:'Ich rate dich zu einer Pause.',bad:'dich',fix:'Ich rate dir zu einer Pause.',en:'I advise you to take a break.',hu:'Azt tanácsolom, tarts szünetet.',why:{en:'raten takes the person in the Dativ',hu:'a raten mellett a személy Dativban áll'}},
{de:'Könntest du mir hilfst?',bad:'hilfst',fix:'Könntest du mir helfen?',en:'Could you help me?',hu:'Tudnál segíteni?',why:{en:'könntest needs an infinitive',hu:'a könntest után főnévi igenév áll'}}
],
truefalse:[
{de:'Nora hat eine Erkältung und möchte schlafen.',ok:true,en:'Nora has a cold and wants to sleep.',hu:'Nora megfázott, és aludni szeretne.'},
{de:'Herr Lauch würde ihr Kaffee geben.',ok:false,en:'Mr Lauch would give her coffee.',hu:'Lauch úr kávét adna neki.',why:{en:'He recommends an onion in a sock.',hu:'Ő hagymát ajánl egy zokniban.'}},
{de:'Frau Brandt und Frau Sonntag geben ihr denselben Rat.',ok:false,en:'Ms Brandt and Ms Sonntag give her the same advice.',hu:'Brandt asszony és Sonntag asszony ugyanazt tanácsolja.',why:{en:'One opens the window, the other closes it.',hu:'Az egyik kinyitja az ablakot, a másik becsukja.'}},
{de:'Herr Sonntag trinkt Noras Kaffee.',ok:true,en:'Mr Sonntag drinks Nora’s coffee.',hu:'Sonntag úr megissza Nora kávéját.'},
{de:'Emil würde gern Mathe lernen.',ok:false,en:'Emil would like to learn maths.',hu:'Emil szívesen tanulna matekot.',why:{en:'He’d rather be ill than do maths.',hu:'Inkább lenne beteg, mint hogy matekozzon.'}},
{de:'Emil fragt als Erster, was Nora will.',ok:true,en:'Emil is the first to ask what Nora wants.',hu:'Emil kérdezi meg elsőként, mit szeretne Nora.'},
{de:'Nora schläft vierzehn Stunden.',ok:true,en:'Nora sleeps for fourteen hours.',hu:'Nora tizennégy órát alszik.'},
{de:'Am Ende ist Frau Brandt krank.',ok:false,en:'In the end Ms Brandt is ill.',hu:'A végén Brandt asszony beteg.',why:{en:'It’s Mr Lauch who sneezes.',hu:'Lauch úr tüsszent.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to have a temperature',hu:'lázasnak lenni',de:'Fieber ___',a:'haben',ok:['messen']},
{en:'to cut the bread into slices',hu:'szeletekre vágni a kenyeret',de:'das Brot in Scheiben ___',a:'schneiden'},
{en:'to study medicine',hu:'orvosira járni',de:'Medizin ___',a:'studieren'},
{en:'to wake the children at seven',hu:'hétkor felébreszteni a gyerekeket',de:'die Kinder um sieben ___',a:'wecken'},
{en:'to do without sugar',hu:'lemondani a cukorról',de:'auf Zucker ___',a:'verzichten',ok:['achten']},
{en:'to look after one’s health',hu:'ügyelni az egészségre',de:'auf die Gesundheit ___',a:'achten'},
{en:'to suffer from headaches',hu:'fejfájásban szenvedni',de:'an Kopfschmerzen ___',a:'leiden'},
{en:'to fall in love with a colleague',hu:'beleszeretni egy kolléganőbe',de:'sich in eine Kollegin ___',a:'verlieben'},
{en:'to put the key in one’s pocket',hu:'zsebre tenni a kulcsot',de:'den Schlüssel in die Tasche ___',a:'stecken',ok:['tun']},
{en:'to worry about one’s parents',hu:'aggódni a szüleinkért',de:'sich um die Eltern ___',a:'sorgen',ok:['kümmern']}
],
gaps:[
{en:'Do you have a temperature? Your forehead is really hot.',hu:'Lázas vagy? Nagyon forró a homlokod.',de:'Hast du ___? Deine Stirn ist ganz heiß.',a:'Fieber'},
{en:'Put on a scarf, it’s minus ten degrees outside.',hu:'Vegyél sálat, odakint mínusz tíz fok van.',de:'Zieh einen ___ an, draußen sind minus zehn Grad.',a:'Schal'},
{en:'The picture is hanging crooked, the left side is too low.',hu:'Ferdén lóg a kép, a bal oldala túl mélyen van.',de:'Das Bild hängt ___, die linke Seite ist zu tief.',a:'schief'},
{en:'You should eat fruit and vegetables every day.',hu:'Gyümölcsöt és zöldséget minden nap kellene enni.',de:'Obst und ___ sollte man jeden Tag essen.',a:'Gemüse'},
{en:'I still have to think it over, I’ll let you know tomorrow.',hu:'Ezt még át kell gondolnom, holnap szólok.',de:'Ich muss mir das noch ___, ich sage dir morgen Bescheid.',a:'überlegen'},
{en:'What do you wish for on your birthday?',hu:'Mit kívánsz a születésnapodra?',de:'Was ___ du dir zum Geburtstag?',a:'wünschst'},
{en:'There’s a strange smell here. Have you burnt something?',hu:'Furcsa szag van itt. Odaégettél valamit?',de:'Hier riecht es ___. Hast du etwas verbrannt?',a:'seltsam',ok:['komisch','schlecht']},
{en:'We had to push the car, the engine was broken.',hu:'Tolnunk kellett az autót, elromlott a motor.',de:'Wir mussten das Auto ___, der Motor war kaputt.',a:'schieben'},
{en:'I’m still a bit weak, but the fever has gone.',hu:'Még egy kicsit gyenge vagyok, de elmúlt a lázam.',de:'Ich bin noch etwas ___, aber das Fieber ist weg.',a:'schwach',ok:['müde']},
{en:'Children pay five euros, adults ten.',hu:'A gyerekek öt eurót fizetnek, a felnőttek tízet.',de:'Kinder zahlen fünf Euro, ___ zehn.',a:'Erwachsene'},
{en:'On no account do that alone, it’s dangerous!',hu:'Semmiképp se csináld egyedül, veszélyes!',de:'Mach das auf ___ Fall allein, das ist gefährlich!',a:'keinen'},
{en:'I have an exam tomorrow, that’s why I’m going to bed early today.',hu:'Holnap vizsgázom, ezért ma korán lefekszem.',de:'Morgen habe ich Prüfung, ___ gehe ich heute früh ins Bett.',a:'deswegen',ok:['deshalb','darum']}
],

/* ---------- Build ---------- */
build:[
{en:'If I were you, I’d write to him.',hu:'A helyedben írnék neki.',de:'Wenn ich du wäre, würde ich ihm schreiben.',ok:['Ich würde ihm schreiben, wenn ich du wäre.']},
{en:'You should take more care of your back.',hu:'Jobban kellene ügyelned a hátadra.',de:'Du solltest mehr auf deinen Rücken achten.'},
{en:'I’d like a room with a view of the lake.',hu:'Tóra néző szobát szeretnék.',de:'Ich hätte gern ein Zimmer mit Blick auf den See.'},
{en:'Could you wake me at six tomorrow?',hu:'Fel tudnál ébreszteni holnap hatkor?',de:'Könntest du mich morgen um sechs wecken?',ok:['Könntest du mich um sechs morgen wecken?']},
{en:'If I were you, I’d think it over again.',hu:'A helyedben még egyszer átgondolnám.',de:'An deiner Stelle würde ich noch einmal überlegen.',ok:['Ich würde an deiner Stelle noch einmal überlegen.']},
{en:'The doctor advised me to get more sleep.',hu:'Az orvos több alvást tanácsolt.',de:'Der Arzt hat mir zu mehr Schlaf geraten.',ok:['Zu mehr Schlaf hat mir der Arzt geraten.']},
{en:'If the coffee were stronger, I could fly.',hu:'Ha erősebb lenne a kávé, tudnék repülni.',de:'Wenn der Kaffee stärker wäre, könnte ich fliegen.',ok:['Ich könnte fliegen, wenn der Kaffee stärker wäre.']},
{en:'She couldn’t decide on any dress.',hu:'Egyik ruha mellett sem tudott dönteni. (nő)',de:'Sie konnte sich für kein Kleid entscheiden.',ok:['Für kein Kleid konnte sie sich entscheiden.']},
{en:'My parents always worry about my health.',hu:'A szüleim mindig aggódnak az egészségemért.',de:'Meine Eltern sorgen sich immer um meine Gesundheit.',ok:['Um meine Gesundheit sorgen sich meine Eltern immer.','Immer sorgen sich meine Eltern um meine Gesundheit.']},
{en:'It’s raining hard, that’s why we’re staying at home.',hu:'Nagyon esik, ezért otthon maradunk.',de:'Es regnet stark, deswegen bleiben wir zu Hause.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'___ du Hunger hast: Im Kühlschrank ist noch Suppe.',options:['Sonst','Falls','Deswegen','Als'],a:1,en:'In case you’re hungry: there’s still soup in the fridge.',hu:'Ha éhes vagy: van még leves a hűtőben.',why:{en:'Maybe, maybe not, with the verb at the end: falls',hu:'Talán igen, talán nem, az ige a végén: falls'}},
{de:'Zieh dich warm an, ___ wirst du krank.',options:['sonst','wenn','falls','deswegen'],a:0,en:'Dress warmly, otherwise you’ll get ill.',hu:'Öltözz fel melegen, különben megbetegszel.',why:{en:'What happens if you don’t: sonst',hu:'Mi történik, ha nem teszed: sonst'}},
{de:'Ich habe Kopfschmerzen. ___ gehe ich heute nicht aus.',options:['Sonst','Falls','Wenn','Deswegen'],a:3,en:'I’ve got a headache. That’s why I’m not going out today.',hu:'Fáj a fejem. Ezért ma nem megyek el itthonról.',why:{en:'A result, and the verb comes next: deswegen',hu:'Következmény, és rögtön az ige jön: deswegen'}},
{de:'___ ich fliegen könnte, würde ich dich jeden Tag besuchen.',options:['Als','Sonst','Wenn','Deswegen'],a:2,en:'If I could fly, I’d visit you every day.',hu:'Ha tudnék repülni, minden nap meglátogatnálak.',why:{en:'An imagined situation: wenn + Konjunktiv II',hu:'Elképzelt helyzet: wenn + feltételes mód'}},
{de:'___ würde ich den Chef direkt fragen.',options:['An deiner Stelle','Falls','Wenn','Weil'],a:0,en:'If I were you, I’d ask the boss directly.',hu:'A helyedben közvetlenül a főnököt kérdezném.',why:{en:'Advice, and the verb comes next: an deiner Stelle',hu:'Tanács, és rögtön az ige jön: an deiner Stelle'}},
{de:'Wir müssen jetzt los, ___ verpassen wir den Bus.',options:['deswegen','sonst','wenn','damit'],a:1,en:'We have to go now, otherwise we’ll miss the bus.',hu:'Most mennünk kell, különben lekéssük a buszt.',why:{en:'What happens if we don’t: sonst',hu:'Mi történik, ha nem: sonst'}},
{de:'Ich würde kommen, ___ ihr mich braucht.',options:['sonst','deswegen','trotzdem','falls'],a:3,en:'I’d come in case you (all) need me.',hu:'Jönnék, ha szükségetek van rám.',why:{en:'A condition with the verb at the end: falls',hu:'Feltétel, az ige a végén: falls'}},
{de:'Sie liebt Tiere, ___ studiert sie Tiermedizin.',options:['deswegen','weil','wenn','sonst'],a:0,en:'She loves animals, that’s why she’s studying to be a vet.',hu:'Szereti az állatokat, ezért állatorvosnak tanul. (nő)',why:{en:'A result, and the verb comes next: deswegen',hu:'Következmény, és rögtön az ige jön: deswegen'}}
],
connect:[
{x:'Ich habe keine Zeit.',y:'Ich lerne nicht Klavier.',use:'wenn',de:'Wenn ich Zeit hätte, würde ich Klavier lernen.',ok:['Ich würde Klavier lernen, wenn ich Zeit hätte.'],tip:{en:'Imagine the opposite: hätte, würde.',hu:'Képzeld el az ellenkezőjét: hätte, würde.'},en:'If I had time, I’d learn the piano.',hu:'Ha lenne időm, zongorázni tanulnék.'},
{x:'Er ist nicht hier.',y:'Er kann uns nicht helfen.',use:'wenn',de:'Wenn er hier wäre, könnte er uns helfen.',ok:['Er könnte uns helfen, wenn er hier wäre.'],tip:{en:'Imagine the opposite: wäre, könnte.',hu:'Képzeld el az ellenkezőjét: wäre, könnte.'},en:'If he were here, he could help us.',hu:'Ha itt lenne, tudna segíteni nekünk. (férfi)'},
{x:'Nimm einen Schirm mit.',y:'Du wirst nass.',use:'sonst',de:'Nimm einen Schirm mit, sonst wirst du nass.',en:'Take an umbrella, otherwise you’ll get wet.',hu:'Vigyél esernyőt, különben megázol.'},
{x:'Ich habe die ganze Nacht gehustet.',y:'Ich bleibe heute im Bett.',use:'deswegen',de:'Ich habe die ganze Nacht gehustet, deswegen bleibe ich heute im Bett.',ok:['Ich habe die ganze Nacht gehustet. Ich bleibe deswegen heute im Bett.'],en:'I coughed all night, that’s why I’m staying in bed today.',hu:'Egész éjjel köhögtem, ezért ma ágyban maradok.'},
{x:'Du brauchst vielleicht Hilfe.',y:'Ruf mich an!',use:'falls',de:'Falls du Hilfe brauchst, ruf mich an!',ok:['Ruf mich an, falls du Hilfe brauchst!'],en:'In case you need help, call me!',hu:'Ha segítségre van szükséged, hívj fel!'},
{x:'Das Haus ist nicht billig.',y:'Wir kaufen es nicht.',use:'wenn',de:'Wenn das Haus billig wäre, würden wir es kaufen.',ok:['Wir würden es kaufen, wenn das Haus billig wäre.','Wir würden das Haus kaufen, wenn es billig wäre.','Wenn das Haus billiger wäre, würden wir es kaufen.'],en:'If the house were cheap, we’d buy it.',hu:'Ha olcsó lenne a ház, megvennénk.'},
{x:'Sprich bitte leiser.',y:'Das Baby wacht auf.',use:'sonst',de:'Sprich bitte leiser, sonst wacht das Baby auf.',en:'Please speak more quietly, otherwise the baby will wake up.',hu:'Beszélj halkabban, kérlek, különben felébred a baba.'},
{x:'Morgen ist Feiertag.',y:'Die Läden sind zu.',use:'deswegen',de:'Morgen ist Feiertag, deswegen sind die Läden zu.',en:'Tomorrow is a public holiday, that’s why the shops are closed.',hu:'Holnap ünnepnap van, ezért zárva vannak a boltok.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'If I were you, I’d stay at home.',hu:'A helyedben otthon maradnék.',de:'Wenn ich du wäre, würde ich zu Hause bleiben.',ok:['An deiner Stelle würde ich zu Hause bleiben.','Ich würde zu Hause bleiben, wenn ich du wäre.','Ich würde an deiner Stelle zu Hause bleiben.'],tip:{en:'wäre … würde: two verbs meet at the comma.',hu:'wäre … würde: a vesszőnél két ige találkozik.'}},
{en:'I’d like a tea with honey.',hu:'Egy mézes teát szeretnék.',de:'Ich hätte gern einen Tee mit Honig.',ok:['Ich möchte [gern/] einen Tee mit Honig.','Einen Tee mit Honig, bitte.']},
{en:'You should sleep more.',hu:'Többet kellene aludnod.',de:'Du solltest mehr schlafen.'},
{en:'Could you help me?',hu:'Tudnál segíteni nekem?',de:'Könntest du mir helfen?',ok:['[Könntest/Kannst/Würdest] du mir [bitte/] helfen?']},
{en:'I’ve got a headache, that’s why I’m going to bed.',hu:'Fáj a fejem, ezért lefekszem.',de:'Ich habe Kopfschmerzen, deswegen gehe ich ins Bett.',ok:['Ich habe Kopfschmerzen, [deshalb/darum/also] gehe ich ins Bett.','Ich habe Kopfschmerzen. [Deswegen/Deshalb/Darum] gehe ich ins Bett.']},
{en:'I could never do without coffee.',hu:'A kávéról sosem tudnék lemondani.',de:'Auf Kaffee könnte ich nie verzichten.',ok:['Ich könnte nie auf Kaffee verzichten.']},
{en:'What would you do in my place?',hu:'Mit csinálnál a helyemben?',de:'Was würdest du an meiner Stelle machen?',ok:['Was würdest du [an meiner Stelle/wenn du ich wärst] tun?','Was würdest du machen, wenn du ich wärst?']},
{en:'If I had money, I’d buy a house.',hu:'Ha lenne pénzem, vennék egy házat.',de:'Wenn ich Geld hätte, würde ich ein Haus kaufen.',ok:['Ich würde ein Haus kaufen, wenn ich Geld hätte.']},
{en:'Don’t worry about me.',hu:'Ne aggódj miattam.',de:'Sorg dich nicht um mich.',ok:['Mach dir keine Sorgen um mich.','Mach dir um mich keine Sorgen.']},
{en:'I’ve fallen in love with Berlin.',hu:'Beleszerettem Berlinbe.',de:'Ich habe mich in Berlin verliebt.'},
{en:'What would you decide on?',hu:'Mi mellett döntenél?',de:'Wofür würdest du dich entscheiden?',ok:['Für was würdest du dich entscheiden?']},
{en:'Hurry up, otherwise we’ll be late!',hu:'Siess, különben elkésünk!',de:'Beeil dich, sonst kommen wir zu spät!',ok:['Beeil dich, [sonst/ansonsten] verspäten wir uns!','Mach schnell, sonst kommen wir zu spät!']}
],
fromStory:[
{en:'That was a mistake.',hu:'Ez hiba volt.',de:'Das war ein Fehler.'},
{en:'He couldn’t run away.',hu:'Nem tudott elfutni. (férfi)',de:'Er konnte nicht weglaufen.'},
{en:'Do you have some advice for me too?',hu:'Neked is van tanácsod számomra?',de:'Hast du auch einen Rat für mich?'},
{en:'Nobody had asked her this question yet.',hu:'Ezt a kérdést még senki sem tette fel neki.',de:'Diese Frage hatte ihr noch niemand gestellt.'},
{en:'The cough was gone, and she was hungry.',hu:'Elmúlt a köhögés, és éhes volt. (nő)',de:'Der Husten war weg, und sie hatte Hunger.'},
{en:'I’d still have an onion.',hu:'Van még itt egy hagymám.',de:'Ich hätte da noch eine Zwiebel.'}
],

/* ---------- Talk ---------- */
talk:{de:'Was würdest du anders machen, wenn du ein Jahr lang nicht arbeiten müsstest?',en:'What would you do differently if you didn’t have to work for a year?',hu:'Mit csinálnál másképp, ha egy évig nem kellene dolgoznod?',
steps:[
{name:{en:'First',hu:'Először'},say:['Wenn ich ein Jahr frei hätte, würde ich zuerst …','Ich hätte endlich Zeit für …']},
{name:{en:'Then',hu:'Aztán'},say:['Danach könnte ich …','Am liebsten würde ich …']},
{name:{en:'What you’d do without',hu:'Miről mondanál le'},say:['Auf … würde ich gern verzichten.','… würde mir fehlen.']},
{name:{en:'Advice to yourself',hu:'Tanács magadnak'},say:['Eigentlich sollte ich schon jetzt mehr auf … achten.','Falls das nie passiert, …']}],
words:['wenn','falls','sonst','deswegen','am liebsten','achten auf','verzichten auf','sich entscheiden für','sich wünschen','gesund'],
model:'Wenn ich ein Jahr frei hätte, würde ich zuerst zwei Wochen schlafen. Ich hätte endlich Zeit für alles, was ich seit Jahren verschiebe. Danach könnte ich zum Beispiel einen Kurs besuchen und richtig kochen lernen. Am liebsten würde ich mit dem Zug durch ganz Europa fahren, langsam und ohne Plan. Wenn mir eine Stadt gefallen würde, könnte ich einfach bleiben. Vielleicht würde ich mich sogar in ein kleines Dorf am Meer verlieben. Auf mein Handy würde ich gern verzichten, wenigstens am Wochenende. Meine Kollegen würden mir fehlen, denn wir lachen viel zusammen. Deswegen würde ich sie ab und zu zum Essen einladen. Nach einem Jahr wäre ich gesund, braun und wahrscheinlich ohne Geld. Eigentlich sollte ich schon jetzt mehr auf mich achten, sonst bleibt das alles nur ein Traum. Falls das Jahr nie kommt, nehme ich wenigstens einen freien Freitag.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'A mother leaves a message for her son in another city.',hu:'Egy anya üzenetet hagy a más városban élő fiának.'},lines:[
{who:'Mutter',de:'Leon, hier ist Mama. Deine Schwester sagt, du hast eine Erkältung. Warum erfahre ich das von deiner Schwester?',en:'Leon, it’s Mum. Your sister says you’ve got a cold. Why do I hear that from your sister?',hu:'Leon, itt anya. A nővéred azt mondja, megfáztál. Miért a nővéredtől kell ezt megtudnom?'},
{who:'Mutter',de:'Also, du solltest viel trinken, am besten Tee mit Honig. Und zieh warme Socken an! Wenn ich bei dir wäre, würde ich dir jeden Tag Suppe kochen. Aber ich bin leider vierhundert Kilometer weit weg.',en:'So, you should drink a lot, ideally tea with honey. And put on warm socks! If I were with you, I’d make you soup every day. But unfortunately I’m four hundred kilometres away.',hu:'Szóval sokat kellene innod, leginkább mézes teát. És vegyél meleg zoknit! Ha ott lennék, minden nap főznék neked levest. De sajnos négyszáz kilométerre vagyok.'},
{who:'Mutter',de:'Falls du Fieber bekommst, ruf bitte Doktor Hahn an. Ich sorge mich nicht, ich frage nur. … Doch, ich sorge mich. Ich nehme morgen den Zug um acht.',en:'If you get a temperature, please call Doctor Hahn. I’m not worried, I’m only asking. … Yes, I am worried. I’m taking the train at eight tomorrow.',hu:'Ha belázasodnál, kérlek, hívd fel Hahn doktort. Nem aggódom, csak kérdezem. … De, aggódom. Holnap a nyolcas vonattal jövök.'}],
questions:[
{q:'Woher weiß die Mutter, dass Leon krank ist?',en:'How does the mother know that Leon is ill?',hu:'Honnan tudja az anya, hogy Leon beteg?',options:['Von Doktor Hahn','Von ihrer Tochter','Von Leon selbst'],a:1},
{q:'Was sollte Leon tun?',en:'What should Leon do?',hu:'Mit kellene tennie Leonnak?',options:['Viel trinken','Suppe kochen','Nach Hause fahren'],a:0},
{q:'Was macht die Mutter am Ende?',en:'What does the mother do in the end?',hu:'Mit tesz végül az anya?',options:['Sie ruft den Arzt an.','Sie schickt ein Paket.','Sie fährt zu ihrem Sohn.'],a:2}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A doctor answers questions on the morning programme.',hu:'Egy orvos kérdésekre válaszol a reggeli műsorban.'},lines:[
{who:'Moderator',de:'Frau Doktor Linke, halb Deutschland niest im Moment. Was sollten wir tun?',en:'Doctor Linke, half of Germany is sneezing at the moment. What should we do?',hu:'Linke doktornő, most fél Németország tüsszög. Mit kellene tennünk?'},
{who:'Dr. Linke',de:'Am besten wenig. Eine Erkältung dauert mit Medizin eine Woche und ohne Medizin sieben Tage.',en:'Ideally, little. A cold takes a week with medicine and seven days without it.',hu:'Leginkább keveset. A megfázás gyógyszerrel egy hétig tart, gyógyszer nélkül hét napig.'},
{who:'Moderator',de:'Und die Mittel unserer Großmütter? Zwiebeln, Honig, Hühnersuppe?',en:'And our grandmothers’ remedies? Onions, honey, chicken soup?',hu:'És a nagymamáink gyógymódjai? Hagyma, méz, tyúkhúsleves?'},
{who:'Dr. Linke',de:'Die Suppe ist gut, weil sie warm ist und weil jemand sie für Sie gekocht hat. Das hilft mehr, als man denkt. Honig beruhigt den Husten, aber Kinder unter einem Jahr dürfen auf keinen Fall Honig essen.',en:'The soup is good because it’s warm and because somebody made it for you. That helps more than people think. Honey soothes a cough, but children under one must on no account eat honey. (polite)',hu:'A leves jó, mert meleg, és mert valaki Önnek főzte. Ez többet segít, mint gondolnánk. A méz csillapítja a köhögést, de egyévesnél kisebb gyerek semmiképp sem ehet mézet.'},
{who:'Moderator',de:'Wann sollte man zum Arzt gehen?',en:'When should you see a doctor?',hu:'Mikor kellene orvoshoz menni?'},
{who:'Dr. Linke',de:'Wenn das Fieber länger als drei Tage bleibt oder das Atmen wehtut. Sonst würde ich Ihnen zu Schlaf raten. Und bitte bleiben Sie zu Hause! Ihre Kollegen möchten Ihre Erkältung nämlich nicht haben.',en:'If the fever lasts longer than three days or if breathing hurts. Otherwise I’d recommend sleep. And please stay at home! Your colleagues don’t want your cold, you see. (polite)',hu:'Ha a láz három napnál tovább tart, vagy fáj a légzés. Egyébként alvást javasolnék. És kérem, maradjanak otthon! A kollégák ugyanis nem kérnek a megfázásból.'}],
questions:[
{q:'Was sagt die Ärztin über Medizin gegen Erkältung?',en:'What does the doctor say about medicine for a cold?',hu:'Mit mond az orvos a megfázás elleni gyógyszerről?',options:['Sie macht fast keinen Unterschied.','Sie hilft sehr schnell.','Sie ist gefährlich.'],a:0},
{q:'Wer darf keinen Honig essen?',en:'Who mustn’t eat honey?',hu:'Ki nem ehet mézet?',options:['Erwachsene mit Fieber','Großmütter','Sehr kleine Kinder'],a:2},
{q:'Wann sollte man zum Arzt gehen?',en:'When should you see a doctor?',hu:'Mikor kellene orvoshoz menni?',options:['Sofort, wenn man niest','Nach drei Tagen Fieber','Nach sieben Tagen Husten'],a:1},
{q:'Warum soll man zu Hause bleiben?',en:'Why should you stay at home?',hu:'Miért kell otthon maradni?',options:['Damit die Kollegen gesund bleiben','Weil es draußen kalt ist','Um Suppe zu kochen'],a:0}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends are talking in the lunch break.',hu:'Két barát beszélget az ebédszünetben.'},lines:[
{who:'Katrin',de:'Du isst ja nur Salat! Bist du krank?',en:'You’re only eating salad! Are you ill?',hu:'Te csak salátát eszel! Beteg vagy?'},
{who:'Uwe',de:'Nein, ich verzichte diesen Monat auf Zucker, Brot und Kaffee. Mein Bruder hat mir dazu geraten.',en:'No, this month I’m doing without sugar, bread and coffee. My brother advised me to.',hu:'Nem, ebben a hónapban lemondok a cukorról, a kenyérről és a kávéról. A bátyám tanácsolta.'},
{who:'Katrin',de:'Und wie fühlst du dich?',en:'And how do you feel?',hu:'És hogy érzed magad?'},
{who:'Uwe',de:'Schwach. Gestern habe ich im Traum eine Bäckerei geheiratet.',en:'Weak. Yesterday I dreamt I married a bakery.',hu:'Gyengén. Tegnap álmomban feleségül vettem egy pékséget.'},
{who:'Katrin',de:'An deiner Stelle würde ich nicht auf alles gleichzeitig verzichten. Du könntest mit dem Zucker anfangen.',en:'If I were you, I wouldn’t give up everything at the same time. You could start with sugar.',hu:'A helyedben nem mondanék le mindenről egyszerre. Kezdhetnéd a cukorral.'},
{who:'Uwe',de:'Und wenn ich nur am Dienstag verzichten würde?',en:'And if I only went without on Tuesdays?',hu:'És ha csak kedden mondanék le?'},
{who:'Katrin',de:'Heute ist Dienstag.',en:'Today is Tuesday.',hu:'Ma kedd van.'},
{who:'Uwe',de:'Dann wäre Mittwoch besser. Gibst du mir ein Stück von deinem Kuchen?',en:'Then Wednesday would be better. Will you give me a piece of your cake?',hu:'Akkor jobb lenne a szerda. Adsz egy darabot a süteményedből?'}],
questions:[
{q:'Worauf verzichtet Uwe?',en:'What is Uwe doing without?',hu:'Miről mond le Uwe?',options:['Auf Salat','Auf Zucker, Brot und Kaffee','Nur auf Kuchen'],a:1},
{q:'Wer hatte die Idee?',en:'Whose idea was it?',hu:'Kinek az ötlete volt?',options:['Uwes Bruder','Katrin','Der Arzt'],a:0},
{q:'Was würde Katrin machen?',en:'What would Katrin do?',hu:'Mit tenne Katrin?',options:['Mehr Salat essen','Eine Bäckerei suchen','Nur mit einer Sache anfangen'],a:2}]}
],
dictation:[
{de:'An deiner Stelle würde ich heute im Bett bleiben.',en:'If I were you, I’d stay in bed today.',hu:'A helyedben ma ágyban maradnék.'},
{de:'Wenn sie mehr Zeit hätte, wäre sie öfter hier.',en:'If she had more time, she’d be here more often.',hu:'Ha több ideje lenne, gyakrabban lenne itt. (nő)'},
{de:'Du solltest auf deine Ohren achten.',en:'You should look after your ears.',hu:'Vigyáznod kellene a fülednekre.'},
{de:'Könnten Sie mir zu einem guten Buch raten?',en:'Could you recommend a good book to me? (polite)',hu:'Tudna nekem egy jó könyvet ajánlani?'},
{de:'Zieh Socken an, sonst bekommst du eine Erkältung.',en:'Put on socks, otherwise you’ll catch a cold.',hu:'Vegyél zoknit, különben megfázol.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'A friend has a cold. Write a message with good advice.',hu:'Egy barátod megfázott. Írj neki üzenetet jó tanácsokkal.'},words:['die Erkältung','das Fieber','der Honig','das Kissen','an deiner Stelle','auf keinen Fall'],model:'Lieber Uwe, Katrin hat mir von deiner Erkältung erzählt. Du Armer! An deiner Stelle würde ich viel Tee mit Honig trinken und mit drei Kissen schlafen, dann bekommst du besser Luft. Geh auf keinen Fall zur Arbeit! Falls du Fieber hast, solltest du morgen zum Arzt gehen. Ich könnte dir am Abend eine Suppe vorbeibringen. Hättest du Lust? Gute Besserung, deine Mira'},
{task:{en:'Write to an advice column: you’ve fallen in love and don’t know what to do.',hu:'Írj egy tanácsadó rovatnak: szerelmes lettél, és nem tudod, mit tegyél.'},words:['sich verlieben in','am liebsten','überlegen','zweifeln an','seltsam','schwach'],model:'Liebe Frau Herz, ich habe mich in meinen Nachbarn verliebt. Jedes Mal, wenn ich ihn sehe, werden meine Knie schwach, und ich sage seltsame Sätze über den Müll. Am liebsten würde ich ihn zum Essen einladen. Seit Wochen überlege ich, wie. Aber dann zweifle ich wieder an mir. Was würden Sie an meiner Stelle tun? Vielen Dank für Ihren Rat, Ihre Pauline aus dem dritten Stock'},
{task:{en:'Describe your perfect lazy day: what would you do, what would you do without?',hu:'Írd le a tökéletes lusta napodat: mit csinálnál, és miről mondanál le?'},words:['die Musik','verzichten auf','wecken','die Socke','sich wünschen','gesund'],model:'Ich wünsche mir einen Tag ohne Termine. Niemand würde mich wecken, und ich hätte bis mittags Zeit für mein Buch. Ich würde dicke Socken tragen, alte Musik hören und Pfannkuchen zum Frühstück essen. Das wäre vielleicht nicht besonders gesund, aber sehr schön. Auf mein Handy könnte ich an diesem Tag leicht verzichten. Nur auf Kaffee nicht. Abends würde ich früh ins Bett gehen, ganz ohne schlechtes Gewissen.'}
]
});
