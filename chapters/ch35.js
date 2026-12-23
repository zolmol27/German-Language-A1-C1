/* ==========================================================================
   Chapter 35, level B2: Der Fehler im System (The error in the system)
   Grammar: results (sodass, folglich, infolgedessen, andernfalls); causes with a
   noun (aufgrund, infolge, durch); what would have helped (hätte, wäre in the
   past); verbs with a fixed preposition for errors.
   Listening: a call to the supplier, a railway announcement, a radio report;
   dictation.
   Content only; the page is ch35.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch35',n:35,level:'B2',
title:'Der Fehler im System',
titles:{en:'The error in the system',hu:'Hiba a rendszerben'},
blurb:{en:'Overnight the system orders ten thousand umbrellas for left-handed people. Nora has two minutes to explain why.',hu:'A rendszer egy éjszaka alatt tízezer balkezes esernyőt rendel. Norának két perce van elmagyarázni, miért.'},
names:['Nora','Klara','Adele','Yilmaz','Novak','Bolle'],

/* ---------- Story ---------- */
pages:
[
["Am Montagmorgen um sechs standen vier Lastwagen vor der Schirmfabrik. „Zehntausend Schirme für Linkshänder“, sagte der erste Fahrer. „Wo sollen die hin?“ Hinter ihm hupten die anderen drei.",
"Nora war nur so früh gekommen, um in Ruhe einen Kaffee zu trinken. Sie unterschrieb erst einmal nichts und rief den Lieferanten an. Dort bedankte man sich herzlich für den größten Auftrag des Jahres. Zurücknehmen konnte man leider nichts.",
"Die Bestellung war echt. In der Nacht zum Donnerstag hatte das neue System sie automatisch an den Lieferanten geschickt, sodass niemand etwas gemerkt hatte. Infolge der Lieferung war der Hof voll, der Keller auch. Im Flur standen überall Kartons; infolgedessen kam man nur noch durch das Fenster in die Kantine. Herrn Bolle im Archiv ließ die Köchin die Suppe in einem Eimer hinunter.",
"„Wer war das?“, rief Klara.",
"„Fragen wir lieber, woran es lag“, sagte Nora. „Das geht schneller, und man macht sich weniger Feinde.“",
"„Einverstanden“, sagte Adele. „Um zwölf informieren Sie uns über die Ursache. Sie haben zwei Minuten.“",
"Nora prüfte die Bestellung auf Fehler und stieß zuerst auf einen Punkt. Es war ein ganz kleiner Punkt. Herr Yilmaz hatte am Mittwoch zehn Muster bestellen wollen. Er hatte „10.000“ eingetippt, denn das Programm kam aus England und verlangte drei Stellen hinter dem Punkt. Seit dem letzten Update sprach das Programm aber Deutsch. Folglich las es: zehntausend.",
"„Und die Linkshänder?“, fragte Herr Yilmaz, der sehr blass geworden war.",
"Unter „Bemerkung“ hatte jemand zwei Buchstaben geschrieben: LH."],
["„Das war ich“, gab Frau Novak zu. „LH heißt ‚Lager hinten‘. Das schreibe ich seit zwanzig Jahren.“",
"Das System kannte kein Lager hinten. Es kannte nur Linkshänder. „Ein Mensch hätte das verstanden“, sagte Frau Novak.",
"Um zwölf stand Nora vor den beiden Chefinnen. „Der Fehler lässt sich auf zwei kleine Missverständnisse zurückführen“, begann sie. „Aufgrund eines Updates wurden aus zehn Schirmen zehntausend, und durch eine Abkürzung wurden sie für Linkshänder. Niemand hat etwas falsch gemacht, und genau das ist das Problem. Das System beruht nämlich auf der Idee, dass Menschen keine Fehler machen. Hätte es nur einmal nachgefragt, wäre nichts passiert. Ab heute fragt es bei jeder großen Bestellung einen von uns. Andernfalls erfahren wir es beim nächsten Mal wieder vom Fahrer.“",
"„Eine Minute fünfzig“, sagte Klara zufrieden.",
"„Ich habe vor diesem System gewarnt“, sagte Herr Bolle, der gar nicht eingeladen war. „Allerdings auf Papier.“",
"„Das alles bewahrt uns nicht vor zehntausend Schirmen“, sagte Adele. „Wer kauft denn so etwas? Und was ist daran überhaupt anders?“",
"Nora hatte einen mitgebracht. „Der Knopf sitzt auf der anderen Seite, und der Griff dreht sich in die andere Richtung.“",
"Adele nahm ihn in die linke Hand. Es machte klack. Der Schirm öffnete sich leicht und leise, gleich beim ersten Versuch. Sie schloss ihn und öffnete ihn noch einmal. Dann sagte sie sehr lange nichts.",
"„Ich leite seit dreißig Jahren eine Schirmfabrik“, sagte sie schließlich, „und jedes Mal klemme ich mir den Daumen ein. Ich dachte immer, es liegt an mir.“",
"„Jeder zehnte Mensch ist Linkshänder“, sagte Nora.",
"Klara rechnete kurz. „Dann“, sagte sie, „haben wir zu wenige bestellt.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Montagmorgen":["Monday morning","hétfő reggel"],"Lastwagen":["lorries, trucks","teherautók"],"Schirmfabrik":["umbrella factory","esernyőgyár"],"zehntausend":["ten thousand","tízezer"],"Schirme":["umbrellas","esernyők"],"Linkshänder":["left-handed person, left-handed people","balkezes(ek)"],"Fahrer":["driver","sofőr"],"hupten":["were hooting, honking","dudáltak"],"Nora":["Nora","Nora"],"früh":["early","korán"],
"Ruhe":["(in Ruhe) in peace","(in Ruhe) nyugodtan"],"trinken":["drink","inni"],"unterschrieb":["signed","írt alá"],"Lieferanten":["supplier","beszállító"],"bedankte":["(sich bedanken für) thanked","(sich bedanken für) megköszönte"],"herzlich":["warmly","szívélyesen"],"größten":["biggest","legnagyobb"],"Auftrag":["order","megrendelés"],"Jahres":["(of the) year","év(ének)"],"zurücknehmen":["take back","visszavenni"],
"Bestellung":["order","megrendelés"],"echt":["real, genuine","valódi"],"System":["system","rendszer"],"automatisch":["automatically","automatikusan"],"geschickt":["sent","elküldte"],"sodass":["so that (result)","úgyhogy"],"gemerkt":["noticed","észrevett"],"infolge":["as a result of","valaminek következtében"],"Lieferung":["delivery","szállítmány"],"Hof":["courtyard","udvar"],
"Keller":["cellar","pince"],"Flur":["corridor","folyosó"],"überall":["everywhere","mindenhol"],"Kartons":["cardboard boxes","kartondobozok"],"infolgedessen":["as a result","ennek következtében"],"Kantine":["canteen","menza"],"Bolle":["Bolle (surname)","Bolle (vezetéknév)"],"Archiv":["archive","irattár"],"Köchin":["cook (female)","szakácsnő"],"Suppe":["soup","leves"],
"Eimer":["bucket","vödör"],"hinunter":["(hinunterlassen) let down","(hinunterlassen) leeresztette"],"Klara":["Klara","Klara"],"lieber":["rather","inkább"],"schneller":["faster","gyorsabb"],"Feinde":["enemies","ellenségek"],"einverstanden":["agreed","rendben, egyetértek"],"Adele":["Adele","Adele"],"informieren":["(informieren über) inform about","(informieren über) tájékoztatni"],"Ursache":["cause","ok (kiváltó)"],
"prüfte":["(prüfen auf) checked for","(prüfen auf) átnézte, van-e benne"],"Fehler":["mistake(s)","hiba"],"stieß":["(stoßen auf) came across","(stoßen auf) rábukkant"],"Punkt":["dot, point","pont"],"Yilmaz":["Yilmaz (surname)","Yilmaz (vezetéknév)"],"Muster":["samples","mintadarabok"],"bestellen":["order","rendelni"],"10":["ten","tíz"],"000":["thousand","ezer"],"eingetippt":["typed in","beírt"],
"Programm":["program","program"],"England":["England","Anglia"],"verlangte":["demanded, required","megkövetelt"],"Stellen":["digits, places","számjegy, hely"],"Update":["update","frissítés"],"Deutsch":["German","németül"],"folglich":["consequently","következésképpen"],"blass":["pale","sápadt"],"Bemerkung":["remark, comment","megjegyzés"],"Buchstaben":["letters","betűk"],
"LH":["LH (an abbreviation)","LH (rövidítés)"],"Novak":["Novak (surname)","Novak (vezetéknév)"],"Lager":["storeroom, warehouse","raktár"],"hinten":["at the back","hátul"],"schreibe":["write","írom"],"Chefinnen":["bosses (female)","főnöknők"],"Missverständnisse":["misunderstandings","félreértések"],"zurückführen":["(zurückführen auf) trace back to","(zurückführen auf) visszavezetni"],"aufgrund":["because of","valami miatt"],"Updates":["(of the) update","frissítés"],
"Schirmen":["umbrellas","esernyők"],"Abkürzung":["abbreviation","rövidítés"],"beruht":["(beruhen auf) is based on","(beruhen auf) alapul"],"nämlich":["you see (gives the reason)","ugyanis"],"nachgefragt":["asked back","rákérdezett"],"passiert":["happened","történt"],"andernfalls":["otherwise","különben"],"erfahren":["find out","megtudjuk"],"fünfzig":["fifty","ötven"],"zufrieden":["satisfied, contentedly","elégedetten"],
"gewarnt":["(warnen vor) warned about","(warnen vor) figyelmeztettem"],"gar":["(gar nicht) not at all","(gar nicht) egyáltalán nem"],"eingeladen":["invited","meghívott"],"allerdings":["mind you","igaz, hogy"],"bewahrt":["(bewahren vor) save, protect from","(bewahren vor) megóv"],"kauft":["buys","vesz"],"überhaupt":["at all, actually","egyáltalán"],"mitgebracht":["brought along","magával hozott"],"Knopf":["button","gomb"],"Griff":["handle","fogantyú"],
"dreht":["(sich drehen) turns","(sich drehen) forog"],"Richtung":["direction","irány"],"linke":["left","bal"],"klack":["click","katt"],"Schirm":["umbrella","ernyő"],"öffnete":["opened","kinyílt"],"Versuch":["attempt","próbálkozás"],"schloss":["(abschließen) locked","(abschließen) bezárta"],"leite":["run, manage","vezetek"],"klemme":["(sich etwas einklemmen) get caught, pinch","(sich etwas einklemmen) becsípem"],
"Daumen":["thumb","hüvelykujj"],"zehnte":["(jeder zehnte) one in ten","(jeder zehnte) minden tizedik"],"rechnete":["calculated","számolt"],"bestellt":["ordered","rendeltünk"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'What went wrong',hu:'Mi sült el rosszul'},words:[
{de:'der Fehler',en:'the mistake, error',hu:'hiba',note:{en:'einen Fehler machen: to make a mistake.',hu:'einen Fehler machen: hibázni.'}},
{de:'die Ursache',en:'the cause',hu:'ok (kiváltó)',note:{en:'die Ursache is what made it happen; der Grund is why somebody does something.',hu:'A die Ursache a kiváltó ok; a der Grund az, amiért valaki tesz valamit.'}},
{de:'das Missverständnis',en:'the misunderstanding',hu:'félreértés',forms:['Missverständnisse']},
{de:'die Abkürzung',en:'the abbreviation',hu:'rövidítés'},
{de:'der Buchstabe',en:'the letter (of the alphabet)',hu:'betű',forms:['Buchstaben']},
{de:'die Bemerkung',en:'the remark, comment',hu:'megjegyzés'},
{de:'das System',en:'the system',hu:'rendszer'},
{de:'das Programm',en:'the program',hu:'program'}]},
{name:{en:'In the yard',hu:'Az udvaron'},words:[
{de:'die Lieferung',en:'the delivery',hu:'szállítmány'},
{de:'der Lieferant',en:'the supplier',hu:'beszállító',forms:['Lieferanten']},
{de:'der Auftrag',en:'the order, assignment',hu:'megbízás, megrendelés'},
{de:'der Lastwagen',en:'the lorry, truck',hu:'teherautó',ok:['der LKW','der Laster']},
{de:'der Karton',en:'the cardboard box',hu:'kartondoboz',forms:['Kartons']},
{de:'der Linkshänder',en:'the left-handed person',hu:'balkezes (ember)'},
{de:'der Knopf',en:'the button',hu:'gomb'},
{de:'der Daumen',en:'the thumb',hu:'hüvelykujj'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'liegen an',en:'to be due to',hu:'múlni valamin, valami miatt lenni',c:'Dat',forms:['lag','liegt','gelegen'],note:{en:'Woran liegt es? What’s the reason? Es liegt an mir: it’s my fault.',hu:'Woran liegt es? Mi az oka? Es liegt an mir: én vagyok az oka.'}},
{de:'zurückführen auf',en:'to trace back to, attribute to',hu:'visszavezetni valamire',c:'Akk',sep:'zurück',forms:['zurückführen','zurückgeführt']},
{de:'stoßen auf',en:'to come across',hu:'rábukkanni valamire',c:'Akk',forms:['stieß','gestoßen']},
{de:'beruhen auf',en:'to be based on',hu:'alapulni valamin',c:'Dat',forms:['beruht']},
{de:'informieren über',en:'to inform about',hu:'tájékoztatni valamiről',c:'Akk',forms:['informieren','informiert']},
{de:'warnen vor',en:'to warn about',hu:'figyelmeztetni valamire (veszélyre)',c:'Dat',forms:['gewarnt']},
{de:'prüfen auf',en:'to check for',hu:'megvizsgálni, van-e benne valami',c:'Akk',forms:['prüfte','geprüft']},
{de:'bewahren vor',en:'to save from, protect from',hu:'megóvni valamitől',c:'Dat',forms:['bewahrt']}]},
{name:{en:'What people and machines do',hu:'Mit csinálnak az emberek és a gépek'},words:[
{de:'eintippen',en:'to type in',hu:'beírni (gépbe)',sep:'ein',ok:['eingeben'],forms:['eingetippt']},
{de:'verlangen',en:'to demand, require',hu:'megkövetelni',forms:['verlangte','verlangt']},
{de:'zugeben',en:'to admit',hu:'beismerni',sep:'zu',forms:['gab Frau Novak zu','zugegeben']},
{de:'zurücknehmen',en:'to take back',hu:'visszavenni',sep:'zurück',forms:['zurücknehmen','zurückgenommen']},
{de:'hupen',en:'to hoot, honk',hu:'dudálni',forms:['hupten','gehupt']},
{de:'sich drehen',en:'to turn, revolve',hu:'forogni',forms:['dreht sich','gedreht']},
{de:'rechnen',en:'to calculate',hu:'számolni',forms:['rechnete','gerechnet']},
{de:'sich einklemmen',en:'to get (a finger) caught',hu:'becsípni (az ujját)',sep:'ein',forms:['klemme ich mir','eingeklemmt'],note:{en:'Ich klemme mir den Finger ein: mir, not mich.',hu:'Ich klemme mir den Finger ein: mir, nem mich.'}}]},
{name:{en:'Cause and effect',hu:'Ok és következmény'},words:[
{de:'sodass',en:'with the result that',hu:'úgyhogy',ok:['so dass']},
{de:'folglich',en:'consequently',hu:'következésképpen'},
{de:'infolgedessen',en:'as a result of this',hu:'ennek következtében'},
{de:'aufgrund',en:'because of (formal)',hu:'valami alapján, valami miatt',ok:['auf Grund','wegen'],note:{en:'aufgrund + Genitiv: aufgrund eines Fehlers.',hu:'aufgrund + Genitiv: aufgrund eines Fehlers.'}},
{de:'infolge',en:'as a consequence of',hu:'valaminek következtében'},
{de:'andernfalls',en:'otherwise',hu:'különben',ok:['sonst']},
{de:'automatisch',en:'automatic(ally)',hu:'automatikus(an)'},
{de:'blass',en:'pale',hu:'sápadt'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Results: sodass, folglich, infolgedessen, andernfalls',hu:'Következmény: sodass, folglich, infolgedessen, andernfalls'},
targets:['sodass niemand etwas gemerkt hatte','infolgedessen kam man nur noch','Folglich las es','Andernfalls erfahren wir es'],
text:{en:'sodass starts a clause: the verb goes to the end, and it always comes second. folglich and infolgedessen are position 1: the verb follows at once. They sound like a report; when you talk, deshalb is enough. andernfalls says what happens if you don’t. Don’t mix up sodass (result) and damit (goal): Es war laut, sodass ich nichts verstand. Ich schreie, damit du mich verstehst.',hu:'A sodass mellékmondatot kezd: az ige a végén, és mindig a második helyen áll. A folglich és az infolgedessen az első helyen áll: utána rögtön az ige. Jelentésbe valók; beszédben elég a deshalb. Az andernfalls azt mondja meg, mi lesz, ha nem. Ne keverd a sodass-t (következmény: úgyhogy) és a damit-ot (cél: hogy).'},
table:[['Wort','Verb','Beispiel'],['*sodass*','am Ende','Der Strom fiel aus, *sodass* wir nichts drucken *konnten*.'],['*folglich*','gleich danach','*Folglich* *mussten* wir warten.'],['*infolgedessen*','gleich danach','*Infolgedessen* *kam* alles zu spät.'],['*andernfalls*','gleich danach','Rufen Sie an, *andernfalls* *wird* der Termin abgesagt.']],
examples:[{de:'Der Drucker war kaputt, sodass wir alles mit der Hand geschrieben haben.',en:'The printer was broken, so we wrote everything by hand.',hu:'Elromlott a nyomtató, úgyhogy mindent kézzel írtunk.'},{de:'Zwei Fahrer sind krank. Folglich dauert es länger.',en:'Two drivers are ill. Consequently it takes longer.',hu:'Két sofőr beteg. Következésképpen tovább tart.'},{de:'Speichern Sie die Datei, andernfalls ist alles weg.',en:'Save the file, otherwise everything will be gone. (polite)',hu:'Mentse el a fájlt, különben minden elvész. (magázva)'}],
drill:[{en:'It was dark, so you couldn’t see anything.',hu:'Sötét volt, úgyhogy semmit sem lehetett látni.',de:'Es war dunkel, ___ man nichts sehen konnte.',a:'sodass',ok:['so dass']},
{en:'The train was cancelled, so I came too late.',hu:'Kimaradt a vonat, úgyhogy elkéstem.',de:'Der Zug fiel aus, sodass ich zu spät ___.',a:'kam',ok:['ankam','war']},
{en:'Hurry up, otherwise we’ll miss the bus.',hu:'Siessetek, különben lekéssük a buszt.',de:'Beeilt euch, ___ verpassen wir den Bus.',a:'andernfalls',ok:['sonst']},
{en:'Demand is rising. Consequently prices are rising too.',hu:'Nő a kereslet. Következésképpen az árak is emelkednek.',de:'Die Nachfrage steigt. Folglich ___ auch die Preise.',a:'steigen'},
{en:'The warehouse burned. As a result, nothing could be delivered.',hu:'Leégett a raktár. Ennek következtében semmit sem lehetett kiszállítani.',de:'Das Lager brannte. ___ konnte nichts geliefert werden.',a:'Infolgedessen',ok:['Folglich','Deshalb','Daher','Deswegen','Darum']}]},
{title:{en:'Causes with a noun: aufgrund, infolge, durch',hu:'Okok főnévvel: aufgrund, infolge, durch'},
targets:['Infolge der Lieferung','Aufgrund eines Updates','durch eine Abkürzung'],
text:{en:'With a whole sentence you say weil. With only a noun, reports use aufgrund and infolge + Genitiv: aufgrund eines Fehlers, infolge des Sturms. aufgrund gives the reason, infolge what came as a consequence of an event. durch + Akkusativ names what did it: durch einen Fehler. When you speak, wegen does for all of them.',hu:'Egész mondattal weil. Csak főnévvel a jelentésekben aufgrund és infolge + Genitiv: aufgrund eines Fehlers, infolge des Sturms. Az aufgrund az okot adja meg, az infolge egy esemény következményét. A durch + Akkusativ azt nevezi meg, ami okozta: durch einen Fehler. Beszédben mindegyikre jó a wegen.'},
table:[['Wort','Fall','Beispiel'],['*weil*','ganzer Satz','*weil* der Sturm so stark war'],['*wegen*','Genitiv (Alltag: Dativ)','*wegen* des Sturms'],['*aufgrund*','Genitiv','*aufgrund* des schlechten Wetters'],['*infolge*','Genitiv','*infolge* eines Unfalls'],['*durch*','Akkusativ','*durch* einen Fehler im Programm']],
examples:[{de:'Aufgrund der hohen Kosten wurde der Plan geändert.',en:'Because of the high costs the plan was changed.',hu:'A magas költségek miatt megváltoztatták a tervet.'},{de:'Infolge des Streiks fahren heute keine Busse.',en:'As a result of the strike there are no buses today.',hu:'A sztrájk következtében ma nem járnak a buszok.'},{de:'Durch einen kleinen Fehler ging alles verloren.',en:'Through a small mistake everything was lost.',hu:'Egy apró hiba miatt minden elveszett.'}],
drill:[{en:'Because of a technical problem we’re starting later.',hu:'Műszaki probléma miatt később kezdünk.',de:'___ eines technischen Problems beginnen wir später.',a:'Aufgrund',ok:['Wegen','Infolge']},
{en:'As a result of the accident the road was closed.',hu:'A baleset következtében le volt zárva az út.',de:'Infolge ___ Unfalls war die Straße gesperrt.',a:'des',ok:['eines']},
{en:'I found the flat by chance.',hu:'Véletlenül találtam a lakást.',de:'Durch ___ Zufall habe ich die Wohnung gefunden.',a:'einen'},
{en:'Because of the great demand there are no tickets left.',hu:'A nagy kereslet miatt elfogytak a jegyek.',de:'Aufgrund der ___ Nachfrage gibt es keine Karten mehr.',a:'großen',ok:['hohen','starken'],tip:{en:'Genitive ending after der: -en.',hu:'Genitivben der után: -en.'}},
{en:'We’ll be late because the car won’t start.',hu:'Később érünk oda, mert nem indul az autó.',de:'Wir kommen später, ___ das Auto nicht anspringt.',a:'weil',ok:['da']}]},
{title:{en:'What would have helped: hätte, wäre in the past',hu:'Mi segített volna: hätte, wäre múlt időben'},
targets:['Ein Mensch hätte das verstanden','Hätte es nur einmal nachgefragt','wäre nichts passiert'],
text:{en:'It didn’t happen, but you can still talk about it: hätte or wäre + participle. Take the helper the verb has in the Perfekt: ich bin gekommen → ich wäre gekommen; ich habe gefragt → ich hätte gefragt. Both halves of the sentence use it: Wenn du gefragt hättest, hätte ich geholfen. You can drop wenn and start with the verb: Hättest du gefragt, …',hu:'Nem történt meg, de lehet róla beszélni: hätte vagy wäre + igenév. A segédige ugyanaz, mint Perfektben: ich bin gekommen → ich wäre gekommen; ich habe gefragt → ich hätte gefragt. A mondat mindkét felében ez áll: Wenn du gefragt hättest, hätte ich geholfen. A wenn el is maradhat, akkor az ige kerül előre: Hättest du gefragt, … Magyarul: ha kérdeztél volna, segítettem volna.'},
table:[['','wirklich passiert','wäre möglich gewesen'],['haben','Ich habe nicht gefragt.','Ich *hätte* gefragt.'],['sein','Ich bin nicht gekommen.','Ich *wäre* gekommen.'],['mit wenn','Es gab keinen Test.','*Wenn* es einen Test gegeben *hätte*, …'],['ohne wenn','Es gab keinen Test.','*Hätte* es einen Test gegeben, …']],
examples:[{de:'Mit einem Test hätten wir den Fehler sofort gefunden.',en:'With a test we’d have found the mistake at once.',hu:'Egy teszttel azonnal megtaláltuk volna a hibát.'},{de:'Wenn ich das gewusst hätte, wäre ich zu Hause geblieben.',en:'If I’d known that, I’d have stayed at home.',hu:'Ha ezt tudtam volna, otthon maradok.'},{de:'Ohne dich wäre das nie gelungen.',en:'Without you that would never have worked.',hu:'Nélküled ez sosem sikerült volna.'}],
drill:[{en:'If you’d called, I’d have come.',hu:'Ha felhívtál volna, elmentem volna.',de:'Wenn du angerufen ___, wäre ich gekommen.',a:'hättest'},
{en:'Without the map we’d have got lost.',hu:'Térkép nélkül eltévedtünk volna.',de:'Ohne die Karte ___ wir uns verlaufen.',a:'hätten'},
{en:'I almost fell asleep.',hu:'Majdnem elaludtam.',de:'Fast ___ ich eingeschlafen.',a:'wäre',tip:{en:'einschlafen has sein in the Perfekt.',hu:'Az einschlafen Perfektben sein-nel áll.'}},
{en:'Had I asked earlier, I’d have saved time.',hu:'Ha hamarabb kérdezek, időt spóroltam volna.',de:'___ ich früher gefragt, hätte ich Zeit gespart.',a:'Hätte'},
{en:'One phone call would have been enough.',hu:'Egy telefonhívás elég lett volna.',de:'Ein Anruf hätte ___.',a:'genügt',ok:['gereicht']}]},
{title:{en:'Verbs with a fixed preposition for errors',hu:'Vonzatos igék a hibákhoz'},
targets:['woran es lag','prüfte die Bestellung auf Fehler','stieß zuerst auf einen Punkt','informieren Sie uns über die Ursache','auf zwei kleine Missverständnisse zurückführen','beruht nämlich auf der Idee','vor diesem System gewarnt','bewahrt uns nicht vor zehntausend Schirmen'],
text:{en:'To explain an error calmly, start with Es liegt daran, dass … It names a cause, not a guilty person. In a report: Der Fehler lässt sich auf … zurückführen. Note the two auf: zurückführen, stoßen, prüfen take the Akkusativ, beruhen takes the Dativ (auf einem Missverständnis). warnen and bewahren take vor + Dativ.',hu:'Ha nyugodtan akarsz hibát magyarázni, kezdd így: Es liegt daran, dass … Okot nevez meg, nem bűnöst. Jelentésben: Der Fehler lässt sich auf … zurückführen. Figyelj a két auf-ra: zurückführen, stoßen, prüfen Akkusativval, beruhen Dativval áll (auf einem Missverständnis). A warnen és a bewahren vonzata vor + Dativ.'},
table:[['+ Dativ','','+ Akkusativ',''],['liegen','*an* dem Programm','zurückführen, stoßen','*auf* einen Fehler'],['beruhen','*auf* einem Irrtum','prüfen','*auf* Fehler'],['warnen, bewahren','*vor* dem Risiko','informieren','*über* die Ursache']],
examples:[{de:'Es liegt daran, dass niemand Zeit hatte.',en:'The reason is that nobody had time.',hu:'Azért van, mert senkinek sem volt ideje.'},{de:'Das Ganze beruht auf einem Missverständnis.',en:'The whole thing is based on a misunderstanding.',hu:'Az egész egy félreértésen alapul.'},{de:'Ich habe euch davor gewarnt.',en:'I warned you about that.',hu:'Figyelmeztettelek erre titeket.'}],
drill:[{en:'What’s the reason the printer isn’t working?',hu:'Mi az oka, hogy nem megy a nyomtató?',de:'Woran ___ es, dass der Drucker nicht geht?',a:'liegt'},
{en:'While tidying up I came across old letters.',hu:'Rendrakás közben régi levelekre bukkantam.',de:'Beim Aufräumen bin ich ___ alte Briefe gestoßen.',a:'auf'},
{en:'The sign warns about the dog.',hu:'A tábla a kutyára figyelmeztet.',de:'Das Schild warnt ___ dem Hund.',a:'vor'},
{en:'Please inform us about every change. (polite)',hu:'Kérem, minden változásról tájékoztasson minket.',de:'Bitte informieren Sie uns ___ jede Änderung.',a:'über'},
{en:'The story is based on a true event.',hu:'A történet igaz eseményen alapul.',de:'Die Geschichte beruht auf einer wahren ___.',a:'Begebenheit',ok:['Geschichte']}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Who was it?',hu:'Ki volt az?'},lines:[
{who:'Frau Albers',de:'Wer hat die Klimaanlage auf vierzehn Grad gestellt?',en:'Who set the air conditioning to fourteen degrees?',hu:'Ki állította tizennégy fokra a klímát?'},
{who:'Herr Costa',de:'Das ist nicht die richtige Frage. Woran liegt es, dass es immer wieder passiert?',en:'That’s not the right question. What’s the reason that it keeps happening?',hu:'Nem ez a jó kérdés. Mi az oka, hogy mindig megismétlődik?'},
{who:'Frau Albers',de:'Weil jemand auf den Knopf drückt?',en:'Because somebody presses the button?',hu:'Mert valaki megnyomja a gombot?'},
{who:'Herr Costa',de:'Der Knopf sieht genauso aus wie der Lichtschalter. Folglich drückt ihn jeder, der Licht machen will.',en:'The button looks exactly like the light switch. Consequently everybody who wants to turn on the light presses it.',hu:'A gomb pont úgy néz ki, mint a villanykapcsoló. Következésképpen mindenki megnyomja, aki villanyt akar gyújtani.'},
{who:'Frau Albers',de:'Dann hätte ein Aufkleber genügt.',en:'Then a sticker would have been enough.',hu:'Akkor egy matrica is elég lett volna.'},
{who:'Herr Costa',de:'Hatten wir. Er ist wegen der Kälte abgefallen.',en:'We had one. It fell off because of the cold.',hu:'Volt. Leesett a hideg miatt.'}]},
{title:{en:'Explaining a mistake to a customer',hu:'Hibát magyarázni egy ügyfélnek'},lines:[
{who:'Kundin',de:'Ich hatte drei Stühle bestellt und habe dreißig bekommen.',en:'I ordered three chairs and got thirty.',hu:'Három széket rendeltem, és harmincat kaptam.'},
{who:'Mitarbeiter',de:'Das tut mir sehr leid. Aufgrund eines Tippfehlers wurde eine Null zu viel eingegeben.',en:'I’m very sorry. Because of a typing error, one zero too many was entered.',hu:'Nagyon sajnálom. Egy elírás miatt eggyel több nullát ütöttek be.'},
{who:'Kundin',de:'Und was machen wir jetzt?',en:'And what do we do now?',hu:'És most mit csinálunk?'},
{who:'Mitarbeiter',de:'Wir holen die übrigen Stühle morgen kostenlos ab, sodass Sie wieder Platz haben.',en:'We’ll collect the other chairs tomorrow free of charge, so you’ll have room again. (polite)',hu:'A többi széket holnap ingyen elvisszük, úgyhogy újra lesz helye.'},
{who:'Kundin',de:'Hätten Sie nicht vorher anrufen können?',en:'Couldn’t you have called beforehand? (polite)',hu:'Nem tudtak volna előbb telefonálni?'},
{who:'Mitarbeiter',de:'Doch. Genau das ändern wir: Ab zehn Stück fragen wir ab heute nach.',en:'Yes, we could. That’s exactly what we’re changing: from today we check with the customer from ten pieces up.',hu:'De igen. Pontosan ezen változtatunk: mától tíz darabtól rákérdezünk.'},
{who:'Kundin',de:'Gut. Und lassen Sie bitte sechs hier. Meine Schwiegermutter kommt.',en:'Good. And please leave six here. My mother-in-law is coming. (polite)',hu:'Jó. És hatot hagyjanak itt, kérem. Jön az anyósom.'}]}
],
sort:[
{title:{en:'Cause, effect or solution?',hu:'Ok, következmény vagy megoldás?'},buckets:[{en:'cause',hu:'ok'},{en:'effect',hu:'következmény'},{en:'solution',hu:'megoldás'}],items:[['Es liegt an einem Tippfehler.',0],['Folglich blieb das Lager leer.',1],['Ab heute prüfen zwei Personen.',2],['aufgrund des Updates',0],['sodass niemand Bescheid wusste',1],['Wir ändern das Programm.',2],['Das lässt sich auf Stress zurückführen.',0],['Infolgedessen kam alles zu spät.',1],['In Zukunft fragen wir nach.',2],['weil das Passwort falsch war',0]]},
{title:{en:'Did it really happen?',hu:'Tényleg megtörtént?'},buckets:[{en:'it happened',hu:'megtörtént'},{en:'it would have been possible',hu:'lehetett volna'}],items:[['Wir haben zu spät angefangen.',0],['Ein Test hätte geholfen.',1],['Sie ist rechtzeitig gekommen.',0],['Ich wäre gern geblieben.',1],['Hätten Sie doch angerufen!',1],['Das System hatte einen Fehler.',0],['Der Fahrer hat gehupt.',0],['Fast wäre alles gut gegangen.',1],['Niemand hat nachgefragt.',0],['Mit mehr Zeit wäre es gelungen.',1]]}
],
spot:[
{de:'Es regnete, sodass wir blieben zu Hause.',bad:'blieben',fix:'Es regnete, sodass wir zu Hause blieben.',en:'It was raining, so we stayed at home.',hu:'Esett, úgyhogy otthon maradtunk.',why:{en:'sodass sends the verb to the end',hu:'a sodass a végére küldi az igét'}},
{de:'Wenn ich Zeit gehabt hätte, hätte ich gekommen.',bad:'gekommen',fix:'Wenn ich Zeit gehabt hätte, wäre ich gekommen.',en:'If I’d had time, I’d have come.',hu:'Ha lett volna időm, eljöttem volna.',why:{en:'kommen has sein, so wäre gekommen',hu:'a kommen segédigéje sein, tehát wäre gekommen'}},
{de:'Aufgrund den hohen Kosten warten wir.',bad:'den',fix:'Aufgrund der hohen Kosten warten wir.',en:'Because of the high costs we’re waiting.',hu:'A magas költségek miatt várunk.',why:{en:'aufgrund takes the genitive',hu:'az aufgrund Genitivvel áll'}},
{de:'Es liegt auf dem Wetter, dass alle müde sind.',bad:'auf',fix:'Es liegt am Wetter, dass alle müde sind.',en:'It’s because of the weather that everybody is tired.',hu:'Az időjárás miatt van, hogy mindenki fáradt.',why:{en:'the reason is liegen an: am Wetter',hu:'az okot a liegen an fejezi ki: am Wetter'}},
{de:'Der Fehler beruht auf ein Missverständnis.',bad:'ein',fix:'Der Fehler beruht auf einem Missverständnis.',en:'The mistake is based on a misunderstanding.',hu:'A hiba félreértésen alapul.',why:{en:'beruhen auf takes the Dativ',hu:'a beruhen auf Dativval áll'}},
{de:'Ich habe dich über dem Hund gewarnt.',bad:'über',fix:'Ich habe dich vor dem Hund gewarnt.',en:'I warned you about the dog.',hu:'Figyelmeztettelek a kutyára.',why:{en:'warnen takes vor',hu:'a warnen vonzata vor'}},
{de:'Speichern Sie alles, andernfalls Sie verlieren die Daten.',bad:'verlieren',fix:'Speichern Sie alles, andernfalls verlieren Sie die Daten.',en:'Save everything, otherwise you’ll lose the data. (polite)',hu:'Mentsen el mindent, különben elvesznek az adatok.',why:{en:'the verb comes right after andernfalls',hu:'az andernfalls után rögtön az ige jön'}},
{de:'Wir sind durch ein altes Problem gestoßen.',bad:'durch',fix:'Wir sind auf ein altes Problem gestoßen.',en:'We came across an old problem.',hu:'Egy régi problémára bukkantunk.',why:{en:'to come across = stoßen auf',hu:'rábukkanni = stoßen auf'}}
],
truefalse:[
{de:'Das System hat die Schirme nachts von allein bestellt.',ok:true,en:'The system ordered the umbrellas by itself at night.',hu:'A rendszer éjszaka magától rendelte meg az ernyőket.'},
{de:'Der Lieferant nimmt die Hälfte zurück.',ok:false,en:'The supplier takes half of them back.',hu:'A beszállító a felét visszaveszi.',why:{en:'Nothing can be taken back.',hu:'Semmit sem lehet visszavenni.'}},
{de:'Herr Yilmaz wollte eigentlich nur zehn Stück.',ok:true,en:'Mr Yilmaz actually only wanted ten.',hu:'Yilmaz úr tulajdonképpen csak tíz darabot akart.'},
{de:'„LH“ bedeutet bei Frau Novak „Linkshänder“.',ok:false,en:'For Ms Novak, “LH” means “left-handed”.',hu:'Novak asszonynál az „LH” balkezest jelent.',why:{en:'She writes it for “Lager hinten”.',hu:'Ő a „Lager hinten” (hátsó raktár) rövidítésének szánta.'}},
{de:'Nora sagt, dass niemand allein schuld ist.',ok:true,en:'Nora says that nobody alone is to blame.',hu:'Nora azt mondja, senki sem egyedül hibás.'},
{de:'Herr Bolle hatte dem neuen System sofort vertraut.',ok:false,en:'Mr Bolle had trusted the new system at once.',hu:'Bolle úr rögtön megbízott az új rendszerben.',why:{en:'He had warned about it, on paper.',hu:'Figyelmeztetett rá, papíron.'}},
{de:'Adele merkt erst jetzt, dass sie Linkshänderin ist.',ok:true,en:'Only now does Adele realise that she’s left-handed.',hu:'Adele csak most jön rá, hogy balkezes.'},
{de:'Klara möchte alle Schirme wegwerfen.',ok:false,en:'Klara wants to throw all the umbrellas away.',hu:'Klara ki akarja dobni az összes ernyőt.',why:{en:'She thinks they ordered too few.',hu:'Szerinte túl keveset rendeltek.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to make a mistake',hu:'hibát elkövetni',de:'einen Fehler ___',a:'machen',ok:['begehen']},
{en:'to look for the cause',hu:'keresni az okot',de:'nach der Ursache ___',a:'suchen',ok:['fragen']},
{en:'to warn of a danger',hu:'veszélyre figyelmeztetni',de:'vor einer Gefahr ___',a:'warnen'},
{en:'to come across a mistake',hu:'hibára bukkanni',de:'auf einen Fehler ___',a:'stoßen'},
{en:'to inform the customers about the delivery',hu:'tájékoztatni a vevőket a szállításról',de:'die Kunden über die Lieferung ___',a:'informieren'},
{en:'to be based on a misunderstanding',hu:'félreértésen alapulni',de:'auf einem Missverständnis ___',a:'beruhen'},
{en:'to admit a mistake',hu:'beismerni egy hibát',de:'einen Fehler ___',a:'zugeben',ok:['eingestehen']},
{en:'to get your finger caught',hu:'becsípni az ujját',de:'sich den Finger ___',a:'einklemmen'},
{en:'to type in a number',hu:'beütni egy számot',de:'eine Zahl ___',a:'eintippen',ok:['eingeben']},
{en:'to check a list for mistakes',hu:'ellenőrizni, van-e hiba egy listában',de:'eine Liste auf Fehler ___',a:'prüfen',ok:['überprüfen','kontrollieren']}
],
gaps:[
{en:'The delivery is coming tomorrow between eight and ten.',hu:'A szállítmány holnap nyolc és tíz között érkezik.',de:'Die ___ kommt morgen zwischen acht und zehn.',a:'Lieferung'},
{en:'Our supplier called: the wood is coming later.',hu:'Telefonált a beszállítónk: később jön a fa.',de:'Unser ___ hat angerufen: Das Holz kommt später.',a:'Lieferant'},
{en:'Sorry, that was a misunderstanding. I meant Tuesday.',hu:'Elnézést, félreértés volt. Keddet értettem.',de:'Entschuldigung, das war ein ___. Ich meinte Dienstag.',a:'Missverständnis'},
{en:'“Usw.” is the abbreviation for “and so on”.',hu:'Az „usw.” az „und so weiter” rövidítése.',de:'„Usw.“ ist die ___ für „und so weiter“.',a:'Abkürzung'},
{en:'The word “Schirm” has six letters.',hu:'A „Schirm” szó hat betűből áll.',de:'Das Wort „Schirm“ hat sechs ___.',a:'Buchstaben'},
{en:'The cause of the fire isn’t known yet.',hu:'A tűz oka még nem ismert.',de:'Die ___ des Feuers ist noch nicht bekannt.',a:'Ursache'},
{en:'She went quite pale with shock.',hu:'Ijedtében egészen elsápadt.',de:'Vor Schreck wurde sie ganz ___.',a:'blass',ok:['bleich','weiß']},
{en:'The door opens automatically when you stand in front of it.',hu:'Az ajtó automatikusan kinyílik, ha elé állsz.',de:'Die Tür öffnet sich ___, wenn man davorsteht.',a:'automatisch',ok:['von selbst','von allein']},
{en:'Can I return the shirt? It doesn’t fit.',hu:'Visszavihetem az inget? Nem jó rám.',de:'Kann ich das Hemd ___? Es passt nicht.',a:'zurückgeben',ok:['umtauschen']},
{en:'He writes with his left hand, he’s left-handed.',hu:'Bal kézzel ír, balkezes.',de:'Er schreibt mit links, er ist ___.',a:'Linkshänder'},
{en:'Press the red button, then the door opens.',hu:'Nyomd meg a piros gombot, akkor kinyílik az ajtó.',de:'Drück auf den roten ___, dann geht die Tür auf.',a:'Knopf'},
{en:'We’ve got the order and will start in May.',hu:'Megkaptuk a megbízást, májusban kezdünk.',de:'Wir haben den ___ bekommen und fangen im Mai an.',a:'Auftrag'}
],

/* ---------- Build ---------- */
build:[
{en:'The error can be traced back to an update.',hu:'A hiba egy frissítésre vezethető vissza.',de:'Der Fehler lässt sich auf ein Update zurückführen.',ok:['Auf ein Update lässt sich der Fehler zurückführen.']},
{en:'The power went out, so nobody could work.',hu:'Elment az áram, úgyhogy senki sem tudott dolgozni.',de:'Der Strom fiel aus, sodass niemand arbeiten konnte.'},
{en:'With a test that wouldn’t have happened.',hu:'Egy teszttel ez nem történt volna meg.',de:'Mit einem Test wäre das nicht passiert.',ok:['Das wäre mit einem Test nicht passiert.']},
{en:'If you had asked, I’d have helped.',hu:'Ha kérdeztetek volna, segítettem volna.',de:'Wenn ihr gefragt hättet, hätte ich geholfen.',ok:['Ich hätte geholfen, wenn ihr gefragt hättet.']},
{en:'Because of the weather the flight was cancelled.',hu:'Az időjárás miatt törölték a járatot.',de:'Aufgrund des Wetters wurde der Flug abgesagt.',ok:['Der Flug wurde aufgrund des Wetters abgesagt.']},
{en:'The whole thing is based on a small misunderstanding.',hu:'Az egész egy apró félreértésen alapul.',de:'Das Ganze beruht auf einem kleinen Missverständnis.',ok:['Auf einem kleinen Missverständnis beruht das Ganze.']},
{en:'What’s the reason that nobody answers?',hu:'Mi az oka, hogy senki sem válaszol?',de:'Woran liegt es, dass niemand antwortet?'},
{en:'Please inform us at once about every error. (polite)',hu:'Kérem, azonnal tájékoztasson minket minden hibáról.',de:'Bitte informieren Sie uns sofort über jeden Fehler.',ok:['Bitte informieren Sie uns über jeden Fehler sofort.']},
{en:'Consequently we have to rewrite the whole list.',hu:'Következésképpen újra kell írnunk az egész listát.',de:'Folglich müssen wir die ganze Liste neu schreiben.',ok:['Wir müssen folglich die ganze Liste neu schreiben.','Die ganze Liste müssen wir folglich neu schreiben.']},
{en:'I warned you about this supplier.',hu:'Figyelmeztettelek erre a beszállítóra.',de:'Ich habe dich vor diesem Lieferanten gewarnt.',ok:['Vor diesem Lieferanten habe ich dich gewarnt.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Das Paket war nass, ___ man die Adresse nicht mehr lesen konnte.',options:['damit','folglich','sodass','andernfalls'],a:2,en:'The parcel was wet, so you couldn’t read the address any more.',hu:'Vizes volt a csomag, úgyhogy már nem lehetett elolvasni a címet.',why:{en:'A result, with the verb at the end: sodass',hu:'Következmény, az ige a végén: sodass'}},
{de:'Bitte antworten Sie bis Freitag, ___ geht der Platz an jemand anderen.',options:['andernfalls','sodass','infolgedessen','damit'],a:0,en:'Please answer by Friday, otherwise the place goes to somebody else. (polite)',hu:'Kérem, péntekig válaszoljon, különben másé lesz a hely.',why:{en:'What happens if you don’t: andernfalls',hu:'Mi lesz, ha nem: andernfalls'}},
{de:'___ eines Rechenfehlers fehlten am Ende tausend Euro.',options:['Weil','Sodass','Folglich','Aufgrund'],a:3,en:'Because of a miscalculation, a thousand euros were missing in the end.',hu:'Egy számolási hiba miatt a végén ezer euró hiányzott.',why:{en:'A cause with a noun in the genitive: aufgrund',hu:'Ok, birtokos esetű főnévvel: aufgrund'}},
{de:'Drei Maschinen stehen still. ___ schaffen wir nur die Hälfte.',options:['Aufgrund','Infolgedessen','Sodass','Damit'],a:1,en:'Three machines are standing still. As a result, we only manage half.',hu:'Három gép áll. Ennek következtében csak a felét tudjuk elkészíteni.',why:{en:'A new sentence with the verb right after it: infolgedessen',hu:'Új mondat, rögtön utána az ige: infolgedessen'}},
{de:'Ich schreibe es auf, ___ ich es nicht vergesse.',options:['sodass','folglich','damit','aufgrund'],a:2,en:'I’m writing it down so that I don’t forget it.',hu:'Leírom, hogy el ne felejtsem.',why:{en:'A goal, not a result: damit',hu:'Cél, nem következmény: damit'}},
{de:'___ des Sturms sind viele Bäume umgefallen.',options:['Folglich','Infolge','Damit','Andernfalls'],a:1,en:'As a result of the storm many trees fell over.',hu:'A vihar következtében sok fa kidőlt.',why:{en:'An event and its consequences, with a noun: infolge',hu:'Egy esemény és következményei, főnévvel: infolge'}},
{de:'Niemand hat den Müll rausgebracht. ___ riecht es jetzt so.',options:['Deshalb','Sodass','Aufgrund','Weil'],a:0,en:'Nobody took out the rubbish. That’s why it smells like this now.',hu:'Senki sem vitte ki a szemetet. Ezért van most ilyen szag.',why:{en:'Everyday speech, the verb comes right after: deshalb',hu:'Hétköznapi beszéd, rögtön utána az ige: deshalb'}},
{de:'Er hat den Fehler sofort zugegeben, ___ er Angst vor der Chefin hatte.',options:['sodass','andernfalls','infolge','obwohl'],a:3,en:'He admitted the mistake at once although he was afraid of the boss.',hu:'Azonnal beismerte a hibát, pedig félt a főnöknőtől.',why:{en:'You wouldn’t expect it: obwohl',hu:'Nem ezt várnád: obwohl'}}
],
connect:[
{x:'Das Update kam nachts.',y:'Niemand hat es gemerkt.',use:'sodass',de:'Das Update kam nachts, sodass es niemand gemerkt hat.',ok:['Das Update kam nachts, sodass niemand es gemerkt hat.'],en:'The update came at night, so nobody noticed it.',hu:'A frissítés éjszaka jött, úgyhogy senki sem vette észre.'},
{x:'Der Hof war voll.',y:'Der Lastwagen musste auf der Straße warten.',use:'folglich',de:'Der Hof war voll, folglich musste der Lastwagen auf der Straße warten.',ok:['Der Hof war voll, der Lastwagen musste folglich auf der Straße warten.'],en:'The yard was full, and consequently the lorry had to wait in the road.',hu:'Tele volt az udvar, következésképpen a teherautónak az utcán kellett várnia.'},
{x:'Wir prüfen jede Bestellung.',y:'Es passiert wieder.',use:'andernfalls',de:'Wir prüfen jede Bestellung, andernfalls passiert es wieder.',ok:['Wir prüfen jede Bestellung, es passiert andernfalls wieder.'],en:'We check every order, otherwise it’ll happen again.',hu:'Minden rendelést ellenőrzünk, különben megint megtörténik.'},
{x:'Das System hat einen Fehler.',y:'Die Rechnung ist falsch.',use:'aufgrund',de:'Aufgrund eines Fehlers im System ist die Rechnung falsch.',ok:['Die Rechnung ist aufgrund eines Fehlers im System falsch.','Aufgrund eines Systemfehlers ist die Rechnung falsch.'],en:'Because of an error in the system the invoice is wrong.',hu:'A rendszer hibája miatt rossz a számla.'},
{x:'Niemand hat nachgefragt.',y:'Der Fehler wurde nicht gefunden.',use:'weil',de:'Weil niemand nachgefragt hat, wurde der Fehler nicht gefunden.',ok:['Der Fehler wurde nicht gefunden, weil niemand nachgefragt hat.'],en:'Because nobody asked, the mistake wasn’t found.',hu:'Mivel senki sem kérdezett rá, nem találták meg a hibát.'},
{x:'Du hast nicht gefragt.',y:'Ich habe nichts gesagt.',use:'wenn … hättest',de:'Wenn du gefragt hättest, hätte ich etwas gesagt.',ok:['Ich hätte etwas gesagt, wenn du gefragt hättest.'],en:'If you had asked, I’d have said something.',hu:'Ha kérdeztél volna, mondtam volna valamit.'},
{x:'Zwei Fahrer sind krank.',y:'Die Lieferung dauert länger.',use:'infolgedessen',de:'Zwei Fahrer sind krank, infolgedessen dauert die Lieferung länger.',ok:['Zwei Fahrer sind krank, die Lieferung dauert infolgedessen länger.'],en:'Two drivers are ill, and as a result the delivery takes longer.',hu:'Két sofőr beteg, ennek következtében tovább tart a szállítás.'},
{x:'Die Straße war gesperrt.',y:'Wir sind pünktlich angekommen.',use:'trotzdem',de:'Die Straße war gesperrt, trotzdem sind wir pünktlich angekommen.',ok:['Die Straße war gesperrt, wir sind trotzdem pünktlich angekommen.'],en:'The road was closed, but we still arrived on time.',hu:'Le volt zárva az út, mégis időben megérkeztünk.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'What’s the reason for that?',hu:'Mi ennek az oka?',de:'Woran liegt das?',ok:['Woran liegt es?','Was ist [der Grund/die Ursache] dafür?'],tip:{en:'liegen an: what is it due to?',hu:'liegen an: min múlik?'}},
{en:'The computer was broken, so I couldn’t work.',hu:'Elromlott a számítógép, úgyhogy nem tudtam dolgozni.',de:'Der Computer war kaputt, sodass ich nicht arbeiten konnte.',ok:['Der [Computer/Rechner] war [kaputt/defekt], [sodass/so dass] ich nicht arbeiten konnte.']},
{en:'If I’d known that, I would have called you.',hu:'Ha ezt tudtam volna, felhívtalak volna.',de:'Wenn ich das gewusst hätte, hätte ich dich angerufen.',ok:['Ich hätte dich angerufen, wenn ich das gewusst hätte.','Hätte ich das gewusst, hätte ich dich angerufen.'],tip:{en:'hätte + participle in both halves.',hu:'hätte + igenév mindkét félben.'}},
{en:'That wouldn’t have happened.',hu:'Ez nem történt volna meg.',de:'Das wäre nicht passiert.',ok:['Es wäre nicht passiert.','Das wäre nicht geschehen.']},
{en:'Because of a mistake we have to repeat everything.',hu:'Egy hiba miatt mindent meg kell ismételnünk.',de:'Aufgrund eines Fehlers müssen wir alles wiederholen.',ok:['[Wegen/Aufgrund] eines Fehlers müssen wir alles [wiederholen/noch einmal machen].','Wir müssen aufgrund eines Fehlers alles wiederholen.']},
{en:'I warned you about that. (polite)',hu:'Figyelmeztettem erre. (magázva)',de:'Ich habe Sie davor gewarnt.',ok:['Davor habe ich Sie gewarnt.','Ich hatte Sie davor gewarnt.']},
{en:'That’s based on a misunderstanding.',hu:'Ez félreértésen alapul.',de:'Das beruht auf einem Missverständnis.'},
{en:'Hurry up, otherwise we’ll miss the train.',hu:'Siess, különben lekéssük a vonatot.',de:'Beeil dich, andernfalls verpassen wir den Zug.',ok:['Beeil dich, sonst verpassen wir den Zug.','Beeilen Sie sich, [andernfalls/sonst] verpassen wir den Zug.']},
{en:'I admit that I was wrong.',hu:'Beismerem, hogy tévedtem.',de:'Ich gebe zu, dass ich mich geirrt habe.',ok:['Ich gebe zu, dass ich [unrecht hatte/einen Fehler gemacht habe/falsch lag].']},
{en:'We’ve come across a problem.',hu:'Egy problémába ütköztünk.',de:'Wir sind auf ein Problem gestoßen.'},
{en:'Please inform me about the result. (polite)',hu:'Kérem, tájékoztasson az eredményről.',de:'Bitte informieren Sie mich über das Ergebnis.',ok:['Informieren Sie mich bitte über das Ergebnis.','Bitte informieren Sie mich über die Ergebnisse.']},
{en:'It’s not because of you.',hu:'Nem miattad van.',de:'Es liegt nicht an dir.',ok:['Es liegt nicht an Ihnen.','An dir liegt es nicht.']}
],
fromStory:[
{en:'Where do you want these?',hu:'Ezek hova kerüljenek?',de:'Wo sollen die hin?'},
{en:'It’s quicker, and you make fewer enemies.',hu:'Az gyorsabb, és kevesebb ellenséget szerez az ember.',de:'Das geht schneller, und man macht sich weniger Feinde.'},
{en:'It was a very small dot.',hu:'Egy egészen kicsi pont volt.',de:'Es war ein ganz kleiner Punkt.'},
{en:'I’ve been writing that for twenty years.',hu:'Húsz éve így írom.',de:'Das schreibe ich seit zwanzig Jahren.'},
{en:'A human being would have understood that.',hu:'Egy ember ezt megértette volna.',de:'Ein Mensch hätte das verstanden'},
{en:'I always thought it was my fault.',hu:'Mindig azt hittem, én vagyok az oka.',de:'Ich dachte immer, es liegt an mir.'}
],

/* ---------- Talk ---------- */
talk:{de:'Erklären Sie einen Fehler oder eine Panne, die Sie erlebt haben: Was ist passiert, woran lag es, und was wurde danach geändert?',en:'Explain an error or a breakdown you’ve experienced: what happened, what was the cause, and what was changed afterwards? (interview)',hu:'Magyarázzon el egy hibát vagy üzemzavart, amelyet átélt: mi történt, mi volt az oka, és mit változtattak meg utána? (interjú)',
steps:[
{name:{en:'What happened',hu:'Mi történt'},say:['Folgendes ist passiert: …','Aufgrund … konnten wir nicht …','…, sodass …']},
{name:{en:'Why',hu:'Miért'},say:['Zuerst dachten alle, dass …','Es lag daran, dass …','Das ließ sich auf … zurückführen.']},
{name:{en:'What would have helped',hu:'Mi segített volna'},say:['Mit … wäre das nicht passiert.','Hätten wir …, hätten wir …']},
{name:{en:'What changed',hu:'Mi változott'},say:['Seitdem prüfen wir … auf …','Ab jetzt …, andernfalls …']}],
words:['liegen an','sodass','folglich','aufgrund','andernfalls','zurückführen auf','die Ursache','der Fehler','das Missverständnis','informieren über','prüfen auf'],
model:'Folgendes ist passiert: Bei der Hochzeit meiner Kollegin standen achtzig Gäste vor einem geschlossenen Restaurant. Es regnete, sodass sich alle unter drei Schirme drängten. Zuerst dachten wir, dass der Wirt krank ist. Es lag aber an etwas ganz anderem. Die Braut hatte „am 3.7.“ geschrieben, und der Wirt kommt aus Amerika. Dort steht der Monat vorn, folglich hatte er uns für den siebten März eingetragen. Damals hatte er mit achtzig Portionen Lachs auf uns gewartet und sich sehr geärgert. Der Fehler ließ sich also auf zwei Zahlen zurückführen. Hätte einer von beiden kurz angerufen, wäre das nicht passiert. Am Ende haben wir beim Imbiss gegenüber gefeiert, und es war wunderbar. Seitdem schreibe ich jeden Monat als Wort. Außerdem informiere ich alle zwei Tage vorher noch einmal über Ort und Zeit, andernfalls schlafe ich schlecht.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Phone call',hu:'Telefonbeszélgetés'},setting:{en:'A bakery owner calls the mill about the last delivery.',hu:'Egy pék felhívja a malmot az utolsó szállítmány miatt.'},lines:[
{who:'Frau Seidel',de:'Mühle Seidel, guten Morgen.',en:'Seidel mill, good morning.',hu:'Seidel malom, jó reggelt.'},
{who:'Herr Okafor',de:'Okafor, Bäckerei am Markt. Frau Seidel, meine Brote sind heute flach wie Teller. Woran kann das liegen?',en:'Okafor, the bakery at the market. Ms Seidel, my loaves are as flat as plates today. What can be the reason?',hu:'Okafor, a piactéri pékség. Seidel asszony, a kenyereim ma laposak, mint a tányér. Mi lehet az oka?'},
{who:'Frau Seidel',de:'Oje. Haben Sie an Ihrem Rezept etwas geändert?',en:'Oh dear. Have you changed anything in your recipe? (polite)',hu:'Jaj. Változtatott valamit a recepten?'},
{who:'Herr Okafor',de:'Nein, gar nichts. Aber auf den Säcken von gestern steht eine andere Nummer, 405 statt 1050.',en:'No, nothing at all. But there’s a different number on yesterday’s sacks, 405 instead of 1050.',hu:'Nem, semmit. De a tegnapi zsákokon más szám áll, 405 az 1050 helyett.'},
{who:'Frau Seidel',de:'Dann haben wir es schon. Das ist Mehl für Kuchen. Zwei Bestellungen wurden verwechselt. Die Konditorei Blum hat folglich Ihr Brotmehl bekommen.',en:'Then we’ve got it. That’s flour for cakes. Two orders were mixed up. Consequently the Blum pastry shop got your bread flour. (polite)',hu:'Akkor meg is van. Az süteményliszt. Két rendelést összecseréltek. Következésképpen a Blum cukrászda kapta az Ön kenyérlisztjét.'},
{who:'Herr Okafor',de:'Darum hat Herr Blum heute früh so schlecht gelaunt gegrüßt.',en:'That’s why Mr Blum said good morning in such a bad mood today.',hu:'Ezért köszönt Blum úr ma reggel olyan rosszkedvűen.'},
{who:'Frau Seidel',de:'Es tut mir sehr leid. Unser Fahrer bringt Ihnen bis zehn Uhr das richtige Mehl, und die falsche Lieferung kostet Sie nichts.',en:'I’m very sorry. Our driver will bring you the right flour by ten, and the wrong delivery won’t cost you anything. (polite)',hu:'Nagyon sajnálom. A sofőrünk tíz óráig elviszi a megfelelő lisztet, és a téves szállítmány Önnek semmibe sem kerül.'},
{who:'Herr Okafor',de:'Einverstanden. Und die flachen Brote verkaufe ich als Spezialität.',en:'Agreed. And I’ll sell the flat loaves as a speciality.',hu:'Rendben. A lapos kenyereket meg különlegességként adom el.'}],
questions:[
{q:'Was stimmt mit den Broten nicht?',en:'What’s wrong with the loaves?',hu:'Mi a baj a kenyerekkel?',options:['Sie sind zu dunkel.','Sie sind zu flach.','Sie schmecken süß.'],a:1},
{q:'Was war die Ursache?',en:'What was the cause?',hu:'Mi volt az ok?',options:['Ein neues Rezept','Ein kaputter Ofen','Eine Verwechslung'],a:2},
{q:'Was macht Herr Okafor mit den Broten?',en:'What does Mr Okafor do with the loaves?',hu:'Mit csinál Okafor úr a kenyerekkel?',options:['Er verkauft sie trotzdem.','Er gibt sie Herrn Blum.','Er schickt sie zurück.'],a:0}]},
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'You’re sitting in a train that has been standing still for ten minutes.',hu:'Egy vonaton ülsz, amely már tíz perce áll.'},lines:[
{who:'Zugbegleiterin',de:'Meine Damen und Herren, hier spricht noch einmal Ihre Zugbegleiterin. Sie haben es sicher gemerkt: Wir stehen. Das liegt diesmal weder an einem Signal noch an der Technik.',en:'Ladies and gentlemen, this is your train attendant again. I’m sure you’ve noticed: we’re standing still. This time it’s due neither to a signal nor to technical problems. (polite)',hu:'Hölgyeim és uraim, ismét a jegyvizsgáló beszél. Bizonyára észrevették: állunk. Ennek ezúttal sem jelző, sem műszaki hiba nem oka.'},
{who:'Zugbegleiterin',de:'Infolge des Sturms ist ein Trampolin auf die Gleise geweht worden. Ja, ein Trampolin. Es ist ziemlich groß, sodass wir es nicht selbst wegtragen können.',en:'As a result of the storm a trampoline has been blown onto the tracks. Yes, a trampoline. It’s rather big, so we can’t carry it away ourselves.',hu:'A vihar következtében egy trambulint fújt a szél a sínekre. Igen, egy trambulint. Elég nagy, úgyhogy magunk nem tudjuk elvinni.'},
{who:'Zugbegleiterin',de:'Die Feuerwehr ist informiert und in etwa zwanzig Minuten hier. Wir erreichen Kassel folglich mit einer Verspätung von rund einer Dreiviertelstunde. Der Anschluss nach Göttingen wartet auf uns, der nach Fulda leider nicht.',en:'The fire brigade has been informed and will be here in about twenty minutes. Consequently we’ll reach Kassel about three quarters of an hour late. The connection to Göttingen will wait for us, the one to Fulda unfortunately won’t.',hu:'A tűzoltókat értesítettük, körülbelül húsz perc múlva itt lesznek. Következésképpen nagyjából háromnegyed óra késéssel érünk Kasselba. A göttingeni csatlakozás megvár minket, a fuldai sajnos nem.'},
{who:'Zugbegleiterin',de:'Reisende nach Fulda melden sich bitte bei mir in Wagen fünf. Ich habe eine Liste, einen Stift und Schokolade. Bitte steigen Sie auf keinen Fall aus, auch nicht für ein Foto.',en:'Passengers for Fulda, please come to me in coach five. I’ve got a list, a pen and chocolate. Please don’t get out under any circumstances, not even for a photo. (polite)',hu:'A Fuldába utazókat kérem, jelentkezzenek nálam az ötös kocsiban. Van listám, tollam és csokoládém. Kérem, semmiképp se szálljanak ki, még egy fotó kedvéért sem.'},
{who:'Zugbegleiterin',de:'Und falls jemand von Ihnen ein Trampolin vermisst: Es ist blau.',en:'And in case one of you is missing a trampoline: it’s blue. (polite)',hu:'És ha valakinek hiányozna egy trambulin: kék.'}],
questions:[
{q:'Warum steht der Zug?',en:'Why is the train standing still?',hu:'Miért áll a vonat?',options:['Wegen eines Signals','Wegen eines Gegenstands auf den Gleisen','Wegen eines technischen Fehlers'],a:1},
{q:'Welcher Anschluss wartet?',en:'Which connection waits?',hu:'Melyik csatlakozás vár?',options:['Der nach Göttingen','Der nach Fulda','Keiner'],a:0},
{q:'Was sollen Reisende nach Fulda tun?',en:'What are passengers for Fulda supposed to do?',hu:'Mit tegyenek a Fuldába utazók?',options:['In Kassel aussteigen','Die Feuerwehr rufen','Zu Wagen fünf gehen'],a:2}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A programme about famous small mistakes with big consequences.',hu:'Egy műsor híres apró hibákról, amelyeknek nagy következményük lett.'},lines:[
{who:'Moderator',de:'Heute geht es um kleine Fehler mit großen Folgen. Bei mir ist die Ingenieurin Paula Wirth, die beruflich Pannen untersucht. Frau Wirth, was ist die häufigste Ursache?',en:'Today it’s about small mistakes with big consequences. With me is the engineer Paula Wirth, who investigates breakdowns for a living. Ms Wirth, what’s the most common cause?',hu:'Ma nagy következményű kis hibákról lesz szó. Vendégem Paula Wirth mérnök, aki hivatásszerűen vizsgál üzemzavarokat. Wirth asszony, mi a leggyakoribb ok?'},
{who:'Frau Wirth',de:'Fast nie die Technik. Die meisten Pannen lassen sich darauf zurückführen, dass jemand etwas bemerkt, aber nichts gesagt hat.',en:'Almost never the technology. Most breakdowns can be traced back to the fact that somebody noticed something but didn’t say anything.',hu:'Szinte sosem a technika. A legtöbb üzemzavar arra vezethető vissza, hogy valaki észrevett valamit, de nem szólt.'},
{who:'Moderator',de:'Haben Sie ein Beispiel?',en:'Do you have an example? (polite)',hu:'Tud példát mondani?'},
{who:'Frau Wirth',de:'In einem Schwimmbad war das Wasser über Nacht plötzlich rosa. Man vermutete Chemie, sogar Sabotage. Tatsächlich hatte ein Kollege sein rotes Handtuch in der Pumpe vergessen.',en:'In a swimming pool the water was suddenly pink overnight. People suspected chemicals, even sabotage. In fact a colleague had left his red towel in the pump.',hu:'Egy uszodában a víz egy éjszaka alatt hirtelen rózsaszín lett. Vegyszerre, sőt szabotázsra gyanakodtak. Valójában egy kolléga a szivattyúban felejtette a piros törölközőjét.'},
{who:'Moderator',de:'Und er hat es gemerkt?',en:'And he noticed?',hu:'És észrevette?'},
{who:'Frau Wirth',de:'Sofort. Aber er hat sich geschämt. Hätte er angerufen, wäre das Bad eine Stunde geschlossen gewesen. So waren es neun Tage, und es kostete vierzigtausend Euro.',en:'At once. But he was embarrassed. If he’d called, the pool would have been closed for an hour. As it was, it was nine days, and it cost forty thousand euros.',hu:'Azonnal. De szégyellte. Ha telefonál, egy órára zárt volna be az uszoda. Így kilenc nap lett belőle, és negyvenezer euróba került.'},
{who:'Moderator',de:'Was raten Sie Firmen?',en:'What do you advise companies? (polite)',hu:'Mit tanácsol a cégeknek?'},
{who:'Frau Wirth',de:'Fragen Sie nie zuerst, wer es war. Andernfalls erfahren Sie beim nächsten Mal gar nichts mehr. Und bedanken Sie sich bei dem, der einen Fehler meldet.',en:'Never ask first who it was. Otherwise next time you won’t find out anything at all. And thank the person who reports a mistake. (polite)',hu:'Soha ne azt kérdezze először, ki volt. Különben legközelebb már semmit sem tud meg. És köszönje meg annak, aki jelent egy hibát.'}],
questions:[
{q:'Was ist laut Frau Wirth die häufigste Ursache?',en:'According to Ms Wirth, what’s the most common cause?',hu:'Wirth asszony szerint mi a leggyakoribb ok?',options:['Dass niemand etwas sagt','Schlechte Technik','Zu wenig Personal'],a:0},
{q:'Warum war das Wasser rosa?',en:'Why was the water pink?',hu:'Miért volt rózsaszín a víz?',options:['Durch Chemie','Durch Sabotage','Durch ein Handtuch'],a:2},
{q:'Warum hat der Kollege nicht angerufen?',en:'Why didn’t the colleague call?',hu:'Miért nem telefonált a kolléga?',options:['Er hatte es nicht bemerkt.','Es war ihm peinlich.','Er war im Urlaub.'],a:1},
{q:'Was soll man nicht zuerst fragen?',en:'What shouldn’t you ask first?',hu:'Mit ne kérdezzünk először?',options:['Wer schuld ist','Was es kostet','Wie lange es dauert'],a:0}]}
],
dictation:[
{de:'Woran liegt es, dass die Lieferung fehlt?',en:'What’s the reason that the delivery is missing?',hu:'Mi az oka, hogy hiányzik a szállítmány?'},
{de:'Aufgrund eines Fehlers wurde alles doppelt bestellt.',en:'Because of a mistake everything was ordered twice.',hu:'Egy hiba miatt mindent kétszer rendeltek meg.'},
{de:'Der Hof war voll, sodass niemand parken konnte.',en:'The yard was full, so nobody could park.',hu:'Tele volt az udvar, úgyhogy senki sem tudott parkolni.'},
{de:'Hätte jemand nachgefragt, wäre das nicht passiert.',en:'Had somebody asked, that wouldn’t have happened.',hu:'Ha valaki rákérdez, ez nem történt volna meg.'},
{de:'Bitte informieren Sie uns, andernfalls suchen wir weiter.',en:'Please inform us, otherwise we’ll keep looking. (polite)',hu:'Kérem, tájékoztasson minket, különben tovább keresünk.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Explain an error to a customer: what happened, why, and what you’re doing about it.',hu:'Magyarázz el egy hibát egy ügyfélnek: mi történt, miért, és mit teszel.'},words:['der Fehler','aufgrund','die Lieferung','zurücknehmen','sodass','der Auftrag'],model:'Sehr geehrter Herr Baumann, bei Ihrem Auftrag vom 4. Mai ist uns leider ein Fehler passiert. Aufgrund einer falschen Nummer haben Sie blaue statt grüne Fliesen bekommen. Die falsche Lieferung nehmen wir selbstverständlich kostenlos zurück. Unser Fahrer kommt schon morgen um acht, sodass Ihr Bad wie geplant am Freitag fertig wird. Ich entschuldige mich für den Ärger. Mit freundlichen Grüßen, Ella Wirth'},
{task:{en:'Write a short report for your boss: cause, effect, solution.',hu:'Írj rövid jelentést a főnöködnek: ok, következmény, megoldás.'},words:['die Ursache','zurückführen auf','folglich','das System','andernfalls','prüfen auf'],model:'Kurzer Bericht zum Ausfall am Montag: Die Ursache ist gefunden. Der Ausfall lässt sich auf ein altes Kabel zurückführen. Das System startete deshalb alle zehn Minuten neu, folglich konnten wir bis Mittag keine Rechnungen schicken. Das Kabel ist ersetzt. Mein Vorschlag: Wir lassen auch die anderen Kabel auf Schäden prüfen. Andernfalls haben wir im Winter dasselbe Problem wieder. Die Kosten liegen bei etwa dreihundert Euro.'},
{task:{en:'Admit a mistake to a colleague or friend. Say what you’d do differently.',hu:'Ismerj be egy hibát egy kollégának vagy barátnak. Írd le, mit csinálnál másképp.'},words:['zugeben','liegen an','das Missverständnis','blass','warnen vor','die Bemerkung'],model:'Lieber Karim, ich gebe es zu: Es lag an mir. Als ich gestern dein Gesicht sah, bin ich ganz blass geworden. Meine Bemerkung über das Geschenk war ein Missverständnis. Ich dachte, Lena weiß schon Bescheid. Hätte ich vorher gefragt, wäre es noch eine Überraschung. Du hattest mich sogar davor gewarnt, dass sie im Nebenzimmer sitzt. Darf ich das nächste Geschenk bezahlen? Dein Paul'}
]
});
