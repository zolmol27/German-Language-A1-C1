/* ==========================================================================
   Chapter 12, level B2: Die ersten hundert Tage (The first hundred days)
   Grammar: the passive with modal verbs; sich lassen, sein + zu, -bar; steps
   in time (sobald, solange, bis, daraufhin); verbs with a fixed preposition
   for processes.
   Listening: a call to the help desk, an introduction for new people, a radio
   report; dictation.
   Content only; the page is ch12.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch12',n:12,level:'B2',
title:'Die ersten hundert Tage',
titles:{en:'The first hundred days',hu:'Az első száz nap'},
blurb:{en:'Every umbrella needs form 27B. Everybody signs it, nobody knows why. Nora follows one form through the whole house.',hu:'Minden esernyőhöz kell a 27B nyomtatvány. Mindenki aláírja, senki sem tudja, miért. Nora végigkövet egyet az egész házon.'},
names:['Nora','Adele','Klara','Kranich','Yilmaz','Novak','Bolle'],

/* ---------- Story ---------- */
pages:
[
["„Jeder Schirm braucht das Formular 27B“, erklärte Klara Kranich an Noras erstem Tag. „Es muss ausgefüllt, geprüft und von fünf Abteilungen unterschrieben werden. Vorher darf kein Schirm das Haus verlassen.“",
"„Und wozu braucht man es?“, fragte Nora neugierig.",
"Klara sah auf die Uhr. „Arbeiten Sie sich erst einmal in Ruhe ein. Das merken Sie dann schon.“",
"Nora arbeitete sich in die Abläufe ein, lernte elf Passwörter und durfte nach drei Wochen sogar auf die gemeinsamen Ordner zugreifen. Dort ließ sich fast alles finden, auch der Speiseplan von 1998. Nur über 27B stand nirgends ein Wort. Also beschloss sie, einem einzigen Formular durch das ganze Haus zu folgen.",
"Zuerst lag es im Einkauf bei Herrn Yilmaz. Er setzte in jedes Feld ein Häkchen, ohne hinzusehen.",
"„Was prüfen Sie da eigentlich?“, fragte Nora.",
"„Ob alle Felder ausgefüllt sind.“",
"„Und wer füllt sie aus?“",
"„Ich.“",
"Sobald er fertig war, leitete er das Blatt an die Produktion weiter. Dort bekam es von Frau Novak einen Stempel. „Ich richte mich nach dem Einkauf“, sagte sie. „Solange da ein Häkchen ist, kommt von mir ein Stempel. Das ist hier so üblich.“",
"Nora machte sich eine Notiz: Stempel wegen Häkchen. Häkchen wegen Herrn Yilmaz. Herr Yilmaz wegen 27B.",
"Anschließend ging das Formular in die Buchhaltung. Dort bezog man sich auf eine Regel im Handbuch, Seite 112. Nora schlug nach. Das Handbuch hatte 111 Seiten.",
"„Dann muss es die alte Ausgabe sein“, sagte der Buchhalter. „Die ist aber leider nicht mehr zu finden.“ Daraufhin unterschrieb er."],
["Im Versand blieb das Blatt vier Tage liegen, bis ein Kollege aus dem Urlaub zurückkam. Seine Vertretung war nämlich auch im Urlaub. „Ich möchte Sie darauf hinweisen, dass wir hier sehr sorgfältig arbeiten“, sagte er und unterschrieb, ohne die Jacke auszuziehen.",
"Nora zeichnete jeden Schritt auf: siebzehn Pfeile, fünf Unterschriften, neun Tage. Inzwischen kannte sie das Blatt so gut, dass sie es im Dunkeln lesen konnte. Der letzte Pfeil führte zu einer kleinen Tür im Keller.",
"Dahinter saß Herr Bolle zwischen tausend Ordnern. Seit vierzig Jahren sorgte er im Archiv für Ordnung. „Sie fragen nach 27B?“, sagte er und freute sich sichtbar. „Endlich!“",
"Er nahm das Formular, faltete es zweimal und schob es unter ein Bein seines Schreibtischs. Dann legte er vorsichtig einen Bleistift auf die Platte. Der Bleistift blieb liegen. „Hält bis morgen früh“, sagte er zufrieden.",
"„Der Boden ist schief“, erklärte er. „1986 habe ich den Einkauf um ein Stück Papier gebeten. Seitdem kommt jeden Tag eins.“",
"„Und die Unterschriften?“",
"„Darüber habe ich mich auch gewundert. Aber ich wollte niemanden stören.“",
"Am hundertsten Tag stellte Nora ihren Chefinnen das Ergebnis vor. „Der Ablauf lässt sich von neun Tagen auf einen verkürzen“, sagte sie. „Das Formular ist überflüssig und kann abgeschafft werden. Wir brauchen nur ein Stück Holz, ungefähr zwei Zentimeter dick.“",
"Adele und Klara schwiegen lange. Man hörte, wie im Hof jemand einen Schirm öffnete.",
"„Ich unterschreibe das seit meiner Ausbildung“, sagte Adele leise.",
"„Ich auch“, sagte Klara. „Ich dachte immer, du weißt, warum.“",
"Das Stück Holz wurde sofort genehmigt. „Es muss nur noch ein Antrag ausgefüllt werden“, sagte Klara.",
"„Welcher?“, fragte Nora.",
"„27C.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Schirm":["umbrella","ernyő"],"Formular":["form","nyomtatvány"],"27B":["27B","27B"],"27C":["27C","27C"],"erklärte":["explained","magyarázta"],"Klara":["Klara","Klara"],"Kranich":["Kranich (surname; also: crane, the bird)","Kranich (vezetéknév; daru)"],"Noras":["Nora’s","Nora … -ja"],"Nora":["Nora","Nora"],
"erstem":["first","első"],"ausgefüllt":["filled in","kitöltött"],"geprüft":["checked","ellenőrzött"],"Abteilungen":["departments","osztályok"],"unterschrieben":["signed","aláírt"],"verlassen":["to leave","elhagyni"],"neugierig":["curious(ly)","kíváncsian"],
"Ruhe":["(in Ruhe) without hurrying","(in Ruhe) nyugodtan, sietség nélkül"],"merken":["notice, find out","észreveszi, rájön"],"Abläufe":["processes","folyamatok"],"lernte":["learned","megtanult"],"Passwörter":["passwords","jelszavak"],"sogar":["even","sőt, még … is"],
"gemeinsamen":["shared","közös"],"Ordner":["folders","mappák"],"Ordnern":["folders","iratgyűjtők"],"zugreifen":["(zugreifen auf) to access","(zugreifen auf) hozzáférni"],"Speiseplan":["canteen menu","étlap (menza)"],"1998":["1998","1998"],"1986":["1986","1986"],"nirgends":["nowhere","sehol"],
"beschloss":["decided","elhatározta"],"einzigen":["single","egyetlen"],"folgen":["to follow","követni"],"Einkauf":["purchasing (department)","beszerzés (osztály)"],"Yilmaz":["Yilmaz (surname)","Yilmaz (vezetéknév)"],"Feld":["field, box (on a form)","mező, rovat"],"Felder":["fields, boxes","mezők, rovatok"],
"Häkchen":["tick","pipa"],"hinzusehen":["(ohne hinzusehen) without looking","(ohne hinzusehen) oda se nézve"],"prüfen":["check","ellenőriz"],"füllt":["(ausfüllen) fills in","(ausfüllen) kitölti"],"Sobald":["as soon as","amint"],"fertig":["finished","kész"],
"leitete":["(weiterleiten an) passed on to","(weiterleiten an) továbbította"],"Blatt":["sheet of paper","lap"],"Produktion":["production","gyártás"],"bekam":["got","kapott"],"Novak":["Novak (surname)","Novak (vezetéknév)"],"Stempel":["stamp","pecsét"],"richte":["(sich richten nach) go by, follow","(sich richten nach) igazodom"],
"Solange":["as long as","amíg"],"üblich":["usual","szokásos"],"Notiz":["note","jegyzet"],"Anschließend":["after that","ezt követően"],"Buchhaltung":["accounting department","könyvelés"],"Buchhalter":["accountant","könyvelő"],"bezog":["(sich beziehen auf) referred to","(sich beziehen auf) hivatkozott"],
"Regel":["rule","szabály"],"Handbuch":["manual","kézikönyv"],"112":["112","112"],"111":["111","111"],"schlug":["(nachschlagen) looked it up","(nachschlagen) utánanézett"],"Seiten":["pages","oldal"],"Ausgabe":["edition","kiadás"],"Daraufhin":["whereupon, then","erre, ezután"],
"unterschrieb":["signed","aláírta"],"unterschreibe":["sign","aláírom"],"Versand":["dispatch, shipping","kiszállítás (osztály)"],"Urlaub":["holiday, leave","szabadság"],"zurückkam":["came back","visszajött"],"Vertretung":["stand-in, cover","helyettes"],"nämlich":["you see (gives the reason)","ugyanis"],
"hinweisen":["(hinweisen auf) to point out","(hinweisen auf) felhívni a figyelmét"],"sorgfältig":["carefully, thoroughly","gondosan"],"Jacke":["jacket","kabát"],"auszuziehen":["to take off","levenni"],"zeichnete":["(aufzeichnen) drew, sketched","(aufzeichnen) lerajzolta"],"Schritt":["step","lépés"],
"siebzehn":["seventeen","tizenhét"],"Pfeile":["arrows","nyilak"],"Pfeil":["arrow","nyíl"],"Unterschriften":["signatures","aláírások"],"Inzwischen":["by now","időközben, mostanra"],"kannte":["knew","ismerte"],"Dunkeln":["(im Dunkeln) in the dark","(im Dunkeln) sötétben"],"führte":["(führen zu) led to","(führen zu) vezetett"],
"Keller":["cellar, basement","pince"],"Dahinter":["behind it","mögötte"],"Bolle":["Bolle (surname)","Bolle (vezetéknév)"],"vierzig":["forty","negyven"],"sorgte":["(sorgen für) saw to, kept","(sorgen für) gondoskodott"],"Archiv":["archive","irattár"],"Ordnung":["order","rend"],
"freute":["(sich freuen) was pleased","(sich freuen) örült"],"sichtbar":["visibly","láthatóan"],"faltete":["folded","összehajtotta"],"schob":["pushed","betolta"],"Bein":["leg","láb"],"Schreibtischs":["of the desk","íróasztal … -a"],"vorsichtig":["carefully","óvatosan"],"Bleistift":["pencil","ceruza"],"Platte":["desktop, surface","asztallap"],
"früh":["(morgen früh) tomorrow morning","(morgen früh) holnap reggel"],"Hält":["(it) holds","kitart"],"zufrieden":["satisfied, contentedly","elégedetten"],"Boden":["floor","padló"],"schief":["not level, crooked","ferde"],"Stück":["piece","darab"],"gebeten":["(bitten um) asked for","(bitten um) kért"],"Seitdem":["since then","azóta"],
"gewundert":["(sich wundern über) wondered, been surprised","(sich wundern über) csodálkozott"],"stören":["to disturb","zavarni"],"hundertsten":["hundredth","századik"],"Chefinnen":["bosses (female)","főnöknők"],"Ergebnis":["result","eredmény"],"Ablauf":["process","folyamat"],
"verkürzen":["to shorten","lerövidíteni"],"überflüssig":["unnecessary","fölösleges"],"abgeschafft":["abolished, done away with","eltörölt, megszüntetett"],"Holz":["wood","fa (anyag)"],"Zentimeter":["centimetres","centiméter"],"dick":["thick","vastag"],"Adele":["Adele","Adele"],
"schwiegen":["were silent","hallgattak"],"Hof":["courtyard","udvar"],"öffnete":["opened","kinyitott"],"Ausbildung":["training, apprenticeship","szakképzés, tanulóidő"],"genehmigt":["approved","engedélyezett"],"Antrag":["application, request form","kérelem"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Paperwork',hu:'Papírmunka'},words:[
{de:'das Formular',en:'the form',hu:'nyomtatvány, űrlap'},
{de:'das Feld',en:'the field, box',hu:'mező, rovat'},
{de:'das Häkchen',en:'the tick',hu:'pipa (jel)',ok:['der Haken']},
{de:'der Stempel',en:'the stamp (with ink)',hu:'pecsét'},
{de:'die Unterschrift',en:'the signature',hu:'aláírás',forms:['Unterschriften']},
{de:'der Antrag',en:'the application, request',hu:'kérelem',note:{en:'einen Antrag stellen: to submit one. For a job you say die Bewerbung.',hu:'einen Antrag stellen: kérelmet benyújtani. Álláshoz die Bewerbung kell.'}},
{de:'der Ordner',en:'the folder',hu:'mappa, iratgyűjtő'},
{de:'das Handbuch',en:'the manual',hu:'kézikönyv'}]},
{name:{en:'Around the company',hu:'A cégen belül'},words:[
{de:'die Abteilung',en:'the department',hu:'osztály (cégnél)',forms:['Abteilungen']},
{de:'der Einkauf',en:'purchasing',hu:'beszerzés'},
{de:'die Produktion',en:'production',hu:'gyártás',ok:['die Herstellung','die Fertigung']},
{de:'die Buchhaltung',en:'accounting',hu:'könyvelés'},
{de:'der Versand',en:'dispatch, shipping',hu:'kiszállítás'},
{de:'die Vertretung',en:'the stand-in, cover',hu:'helyettesítés, helyettes'},
{de:'der Ablauf',en:'the process, sequence',hu:'folyamat',ok:['der Prozess'],forms:['Abläufe']},
{de:'der Schritt',en:'the step',hu:'lépés'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich einarbeiten in',en:'to learn the ropes of, get up to speed in',hu:'beletanulni valamibe',c:'Akk',sep:'ein',forms:['arbeiten Sie sich … ein','arbeitete','eingearbeitet']},
{de:'weiterleiten an',en:'to forward to, pass on to',hu:'továbbítani valakinek',c:'Akk',sep:'weiter',forms:['leitete … weiter','leitete','weitergeleitet']},
{de:'zugreifen auf',en:'to access',hu:'hozzáférni valamihez',c:'Akk',sep:'zu',forms:['zugreifen','zugegriffen']},
{de:'führen zu',en:'to lead to',hu:'vezetni valamihez',c:'Dat',forms:['führte','geführt']},
{de:'sich richten nach',en:'to go by, be guided by',hu:'igazodni valamihez',c:'Dat',forms:['richte','gerichtet']},
{de:'sorgen für',en:'to see to, make sure of',hu:'gondoskodni arról, hogy legyen',c:'Akk',forms:['sorgte','gesorgt'],note:{en:'sich kümmern um: you look after it. sorgen für: you make sure it exists. für Ruhe sorgen.',hu:'sich kümmern um: törődsz vele. sorgen für: eléred, hogy meglegyen. für Ruhe sorgen.'}},
{de:'hinweisen auf',en:'to point out, draw attention to',hu:'felhívni a figyelmet valamire',c:'Akk',sep:'hin',forms:['hinweisen','hingewiesen']},
{de:'sich beziehen auf',en:'to refer to',hu:'hivatkozni valamire',c:'Akk',forms:['bezog','bezogen']}]},
{name:{en:'What you do with a form',hu:'Mit csinálsz egy űrlappal'},words:[
{de:'ausfüllen',en:'to fill in',hu:'kitölteni',sep:'aus',forms:['ausgefüllt','füllt … aus']},
{de:'unterschreiben',en:'to sign',hu:'aláírni',forms:['unterschrieben','unterschrieb'],note:{en:'Not separable: ich unterschreibe, ich habe unterschrieben.',hu:'Nem válik el: ich unterschreibe, ich habe unterschrieben.'}},
{de:'prüfen',en:'to check, examine',hu:'ellenőrizni',ok:['überprüfen'],forms:['geprüft']},
{de:'genehmigen',en:'to approve',hu:'engedélyezni, jóváhagyni',forms:['genehmigt']},
{de:'beschließen',en:'to decide, resolve',hu:'elhatározni',forms:['beschloss','beschlossen']},
{de:'nachschlagen',en:'to look up (in a book)',hu:'utánanézni (könyvben)',sep:'nach',forms:['schlug nach','schlug','nachgeschlagen']},
{de:'verkürzen',en:'to shorten',hu:'lerövidíteni',forms:['verkürzt']},
{de:'abschaffen',en:'to do away with, abolish',hu:'eltörölni, megszüntetni',sep:'ab',forms:['abgeschafft']}]},
{name:{en:'When and how',hu:'Mikor és hogyan'},words:[
{de:'sobald',en:'as soon as',hu:'amint'},
{de:'solange',en:'as long as',hu:'amíg, mindaddig amíg'},
{de:'daraufhin',en:'whereupon, in response',hu:'erre, ennek hatására'},
{de:'gemeinsam',en:'shared; together',hu:'közös, közösen',forms:['gemeinsamen']},
{de:'nirgends',en:'nowhere',hu:'sehol',ok:['nirgendwo']},
{de:'üblich',en:'usual, customary',hu:'szokásos'},
{de:'sorgfältig',en:'careful, thorough',hu:'gondos, alapos',ok:['gründlich']},
{de:'überflüssig',en:'unnecessary',hu:'fölösleges',ok:['unnötig']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Explaining a process: the passive with modal verbs',hu:'Folyamatot magyarázni: szenvedő szerkezet módbeli igével'},
targets:['Es muss ausgefüllt, geprüft und von fünf Abteilungen unterschrieben werden','kann abgeschafft werden','Es muss nur noch ein Antrag ausgefüllt werden','wurde sofort genehmigt'],
text:{en:'In a process, the thing matters, not the person. Modal verb in position 2, participle + werden at the end: Der Antrag muss geprüft werden. Past: only the modal changes, musste geprüft werden. In a clause the modal goes last: …, dass er geprüft werden muss. Who does it? von + Dativ, if it matters at all.',hu:'Egy folyamatban a dolog a fontos, nem a személy. A módbeli ige a 2. helyen áll, a végén igenév + werden: Der Antrag muss geprüft werden. Múltban csak a módbeli ige változik: musste geprüft werden. Mellékmondatban a módbeli ige kerül a legvégére: …, dass er geprüft werden muss. Ki csinálja? von + Dativ, ha egyáltalán számít. Magyarul többnyire így mondjuk: ellenőrizni kell.'},
table:[['','','Modal','','Partizip + werden'],['heute','Der Antrag','*muss*','noch','geprüft *werden*.'],['heute','Das','*kann*','leicht','geändert *werden*.'],['damals','Die Rechnung','*musste*','dreimal','geschrieben *werden*.'],['im Nebensatz','…, weil das Feld','','','ausgefüllt *werden muss*.']],
examples:[{de:'Vorher müssen alle Kosten genehmigt werden.',en:'Before that, all costs have to be approved.',hu:'Előtte minden költséget jóvá kell hagyatni.'},{de:'Diese Daten dürfen nicht weitergeleitet werden.',en:'This data must not be passed on.',hu:'Ezeket az adatokat nem szabad továbbítani.'},{de:'Der Termin konnte leider nicht verschoben werden.',en:'Unfortunately the date couldn’t be moved.',hu:'Az időpontot sajnos nem lehetett áttenni.'}],
drill:[{en:'The contract has to be signed today.',hu:'A szerződést ma alá kell írni.',de:'Der Vertrag muss heute ___ werden.',a:'unterschrieben',ok:['unterzeichnet']},
{en:'The form can be filled in online.',hu:'Az űrlapot online is ki lehet tölteni.',de:'Das Formular ___ online ausgefüllt werden.',a:'kann'},
{en:'The meeting had to be postponed.',hu:'A megbeszélést el kellett halasztani.',de:'Die Besprechung ___ verschoben werden.',a:'musste'},
{en:'You can see that this has to be checked again.',hu:'Látszik, hogy ezt még egyszer ellenőrizni kell.',de:'Man sieht, dass das noch einmal geprüft ___ muss.',a:'werden',tip:{en:'Order at the end: participle, werden, modal.',hu:'Sorrend a végén: igenév, werden, módbeli ige.'}},
{en:'Every invoice is checked by two people.',hu:'Minden számlát két ember ellenőriz.',de:'Jede Rechnung wird ___ zwei Leuten geprüft.',a:'von'}]},
{title:{en:'Instead of the passive: sich lassen, sein + zu, -bar',hu:'Szenvedő helyett: sich lassen, sein + zu, -bar'},
targets:['Dort ließ sich fast alles finden','lässt sich von neun Tagen auf einen verkürzen','leider nicht mehr zu finden','sichtbar'],
text:{en:'“It can be done” has three short forms, and native speakers use them all the time: Das lässt sich ändern. Das ist zu ändern. Das ist änderbar. sein + zu can also mean “must”: Das Formular ist bis Freitag auszufüllen. The context tells you which.',hu:'A „meg lehet csinálni” három rövid formája: Das lässt sich ändern. Das ist zu ändern. Das ist änderbar. A német anyanyelvűek állandóan használják őket. A sein + zu jelenthet „kell”-t is: Das Formular ist bis Freitag auszufüllen. A szövegkörnyezet dönti el, melyik.'},
table:[['man kann es …','*sich lassen*','*sein + zu*','*-bar*'],['ändern','Das lässt sich ändern.','Das ist zu ändern.','änderbar'],['machen','Das lässt sich machen.','Das ist zu machen.','machbar'],['lesen','Das lässt sich gut lesen.','Das ist gut zu lesen.','lesbar'],['nicht verstehen','Das lässt sich nicht verstehen.','Das ist nicht zu verstehen.','unverständlich (!)']],
examples:[{de:'Das Problem lässt sich schnell lösen.',en:'The problem can be solved quickly.',hu:'A problémát gyorsan meg lehet oldani.'},{de:'Der Unterschied ist kaum zu sehen.',en:'The difference can hardly be seen.',hu:'A különbséget alig lehet látni.'},{de:'Ist das bis Freitag machbar?',en:'Is that doable by Friday?',hu:'Megoldható ez péntekig?'}],
drill:[{en:'That can’t be avoided.',hu:'Ezt nem lehet elkerülni.',de:'Das ___ sich nicht vermeiden.',a:'lässt'},
{en:'The window can’t be opened.',hu:'Az ablakot nem lehet kinyitni.',de:'Das Fenster lässt ___ nicht öffnen.',a:'sich'},
{en:'His handwriting is hard to read.',hu:'Nehéz elolvasni az írását. (férfi)',de:'Seine Schrift ist schwer ___ lesen.',a:'zu'},
{en:'These cups are reusable.',hu:'Ezek a poharak újra felhasználhatók.',de:'Diese Becher sind wiederverwend___.',a:'bar',tip:{en:'-bar: can be done.',hu:'-bar: -ható, -hető.'}},
{en:'The plan can’t be changed any more.',hu:'A terven már nem lehet változtatni.',de:'Der Plan ist nicht mehr ___ ändern.',a:'zu'}]},
{title:{en:'Step by step: sobald, solange, bis, daraufhin',hu:'Lépésről lépésre: sobald, solange, bis, daraufhin'},
targets:['Zuerst lag es im Einkauf','Sobald er fertig war','Solange da ein Häkchen ist','Anschließend ging das Formular','bis ein Kollege aus dem Urlaub zurückkam','Daraufhin unterschrieb er'],
text:{en:'sobald (as soon as), solange (as long as) and bis (until) start a clause: verb at the end. zuerst, anschließend and daraufhin are position 1: the verb comes next. daraufhin is more than “then”: it happens because of what came before.',hu:'A sobald (amint), a solange (amíg tart) és a bis (ameddig, amíg be nem következik) mellékmondatot kezd: az ige a végére kerül. A zuerst, anschließend és daraufhin az első helyen áll: utána rögtön az ige jön. A daraufhin több mint „aztán”: azért történik, ami előtte volt. Vigyázz: a magyar „amíg” lehet solange is, bis is.'},
table:[['','','Verb am Ende','Hauptsatz'],['Punkt','*Sobald* ich mehr','*weiß*,','melde ich mich.'],['Dauer','*Solange* du neu','*bist*,','darfst du alles fragen.'],['Ende','*Bis* die Antwort','*kommt*,','machen wir weiter.'],['','Position 1','Verb auf Platz 2',''],['Folge','*Daraufhin*','*haben*','wir den Ablauf geändert.']],
examples:[{de:'Ich rufe Sie an, sobald das Ergebnis da ist.',en:'I’ll call you as soon as the result is there. (polite)',hu:'Felhívom, amint megvan az eredmény. (magázva)'},{de:'Solange niemand fragt, ändert sich nichts.',en:'As long as nobody asks, nothing changes.',hu:'Amíg senki sem kérdez, semmi sem változik.'},{de:'Zwei Kunden haben sich beschwert. Daraufhin wurde das Handbuch neu geschrieben.',en:'Two customers complained. In response, the manual was rewritten.',hu:'Két ügyfél panaszt tett. Ennek hatására újraírták a kézikönyvet.'}],
drill:[{en:'As soon as I have your signature, I’ll send it off. (polite)',hu:'Amint megvan az aláírása, elküldöm. (magázva)',de:'___ ich Ihre Unterschrift habe, schicke ich es ab.',a:'Sobald'},
{en:'Please wait until your name is called. (polite)',hu:'Kérem, várjon, amíg a nevét szólítják.',de:'Bitte warten Sie, ___ Ihr Name aufgerufen wird.',a:'bis'},
{en:'As long as it’s raining, we’ll stay inside.',hu:'Amíg esik, bent maradunk.',de:'___ es regnet, bleiben wir drinnen.',a:'Solange'},
{en:'He got a bad mark. As a result, he started studying.',hu:'Rossz jegyet kapott. Erre elkezdett tanulni. (férfi)',de:'Er bekam eine schlechte Note. ___ fing er an zu lernen.',a:'Daraufhin'},
{en:'I’ll stay here until everything is finished.',hu:'Itt maradok, amíg minden el nem készül.',de:'Ich bleibe hier, bis alles fertig ___.',a:'ist'}]},
{title:{en:'Verbs with a fixed preposition for processes',hu:'Vonzatos igék a folyamatokhoz'},
targets:['arbeitete sich in die Abläufe ein','auf die gemeinsamen Ordner zugreifen','leitete er das Blatt an die Produktion weiter','Ich richte mich nach dem Einkauf','bezog man sich auf eine Regel','Sie darauf hinweisen','führte zu einer kleinen Tür','sorgte er im Archiv für Ordnung'],
text:{en:'These eight are the glue of every office email: Ich beziehe mich auf …, Ich möchte Sie darauf hinweisen, dass …, Das führt dazu, dass … If a whole sentence follows, da(r)- + preposition announces it: darauf hinweisen, dass; dazu führen, dass; dafür sorgen, dass.',hu:'Ez a nyolc tart össze minden irodai e-mailt: Ich beziehe mich auf …, Ich möchte Sie darauf hinweisen, dass …, Das führt dazu, dass … Ha egész mondat következik, a da(r)- + elöljáró vezeti be: darauf hinweisen, dass; dazu führen, dass; dafür sorgen, dass.'},
table:[['+ Akkusativ','','+ Dativ',''],['sich einarbeiten','*in* ein neues Thema','führen','*zu* neuen Fragen'],['weiterleiten','*an* die Abteilung','sich richten','*nach* den Regeln'],['zugreifen','*auf* die Daten','',''],['hinweisen, sich beziehen','*auf* einen Fehler','',''],['sorgen','*für* Ordnung','','']],
examples:[{de:'Ich beziehe mich auf Ihre E-Mail von gestern.',en:'I’m referring to your email of yesterday. (polite)',hu:'A tegnapi e-mailjére hivatkozom.'},{de:'Wir sorgen dafür, dass alles pünktlich ankommt.',en:'We’ll make sure that everything arrives on time.',hu:'Gondoskodunk róla, hogy minden időben megérkezzen.'},{de:'Das führt dazu, dass niemand mehr nachfragt.',en:'The result is that nobody asks any more.',hu:'Ez oda vezet, hogy már senki sem kérdez rá.'}],
drill:[{en:'Can you access the calendar?',hu:'Hozzáférsz a naptárhoz?',de:'Kannst du ___ den Kalender zugreifen?',a:'auf'},
{en:'I’ve forwarded your message to my colleague.',hu:'Továbbítottam az üzenetedet a kollégámnak.',de:'Ich habe deine Nachricht ___ meine Kollegin weitergeleitet.',a:'an'},
{en:'We go by the customer’s wishes.',hu:'Az ügyfél kívánságaihoz igazodunk.',de:'Wir richten uns ___ den Wünschen des Kunden.',a:'nach'},
{en:'That leads to new problems.',hu:'Ez új problémákhoz vezet.',de:'Das führt ___ neuen Problemen.',a:'zu'},
{en:'I’d like to point out that the price has changed.',hu:'Szeretném felhívni a figyelmet arra, hogy az ár megváltozott.',de:'Ich möchte ___ hinweisen, dass sich der Preis geändert hat.',a:'darauf'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The first morning',hu:'Az első délelőtt'},lines:[
{who:'Selin',de:'Herzlich willkommen! Ich zeige Ihnen heute, wie bei uns alles funktioniert.',en:'Welcome! Today I’ll show you how everything works here. (polite)',hu:'Üdvözlöm! Ma megmutatom, hogyan működik nálunk minden. (magázva)'},
{who:'Paul',de:'Danke. Womit soll ich anfangen?',en:'Thank you. What should I start with?',hu:'Köszönöm. Mivel kezdjem?'},
{who:'Selin',de:'Zuerst brauchen Sie ein Passwort. Ohne das lässt sich hier nichts machen.',en:'First you need a password. Without it nothing can be done here. (polite)',hu:'Először jelszóra van szüksége. Anélkül itt semmit sem lehet csinálni.'},
{who:'Paul',de:'Und wo bekomme ich das?',en:'And where do I get that?',hu:'És azt hol kapok?'},
{who:'Selin',de:'Das muss online beantragt werden.',en:'It has to be requested online.',hu:'Online kell igényelni.'},
{who:'Paul',de:'Aber dafür brauche ich doch schon ein Passwort.',en:'But I already need a password for that.',hu:'De hát ahhoz már kell egy jelszó.'},
{who:'Selin',de:'Richtig. Sie sind der Erste, dem das auffällt.',en:'Right. You’re the first one to notice. (polite)',hu:'Így van. Ön az első, akinek ez feltűnik.'},
{who:'Paul',de:'Dann trinken wir vielleicht zuerst einen Kaffee?',en:'Then perhaps we’ll have a coffee first?',hu:'Akkor talán előbb igyunk egy kávét?'}]},
{title:{en:'Where is my application?',hu:'Hol van a kérelmem?'},lines:[
{who:'Nadja',de:'Guten Morgen! Ich wollte fragen, ob mein Antrag schon genehmigt ist.',en:'Good morning! I wanted to ask whether my request has been approved yet.',hu:'Jó reggelt! Azt szeretném kérdezni, jóváhagyták-e már a kérelmemet.'},
{who:'Herr Kunz',de:'Einen Moment. Er liegt noch in der Buchhaltung.',en:'One moment. It’s still in accounting.',hu:'Egy pillanat. Még a könyvelésen van.'},
{who:'Nadja',de:'Seit drei Wochen? Woran liegt das?',en:'For three weeks? What’s the reason for that?',hu:'Három hete? Mi ennek az oka?'},
{who:'Herr Kunz',de:'Es fehlt eine Unterschrift. Die Kollegin ist krank, und ihre Vertretung sucht den Stift.',en:'A signature is missing. The colleague is ill, and her stand-in is looking for the pen.',hu:'Hiányzik egy aláírás. A kolléganő beteg, a helyettese pedig a tollat keresi.'},
{who:'Nadja',de:'Lässt sich das nicht einfacher regeln?',en:'Can’t that be handled more simply?',hu:'Nem lehet ezt egyszerűbben megoldani?'},
{who:'Herr Kunz',de:'Doch. Sobald ich Zeit habe, bringe ich ihr einen vorbei.',en:'Yes, it can. As soon as I have time, I’ll take her one.',hu:'De igen. Amint lesz időm, viszek neki egyet.'}]}
],
sort:[
{title:{en:'Who does it, or what happens to it?',hu:'Ki csinálja, vagy mi történik vele?'},buckets:[{en:'somebody does it',hu:'valaki csinálja'},{en:'it is done',hu:'megtörténik vele'},{en:'it can be done',hu:'meg lehet csinálni'}],items:[['Sie prüft die Liste.',0],['Die Liste wird geprüft.',1],['Die Liste lässt sich prüfen.',2],['Er schafft die Regel ab.',0],['Die Regel wurde abgeschafft.',1],['Das ist machbar.',2],['Das Datum wird geändert.',1],['Der Fehler ist leicht zu finden.',2],['Wir füllen alles aus.',0],['Das lässt sich vermeiden.',2],['Alles wurde ausgefüllt.',1],['Ich leite es weiter.',0]]},
{title:{en:'Explaining a process: where does it belong?',hu:'Folyamat magyarázata: hova tartozik?'},buckets:[{en:'first',hu:'először'},{en:'then',hu:'aztán'},{en:'at the end',hu:'a végén'}],items:[['als Erstes',0],['im nächsten Schritt',1],['zum Schluss',2],['zunächst',0],['anschließend',1],['zuletzt',2],['am Anfang',0],['danach',1],['ganz am Ende',2],['daraufhin',1]]}
],
spot:[
{de:'Der Antrag muss noch geprüft sein werden.',bad:'sein',fix:'Der Antrag muss noch geprüft werden.',en:'The request still has to be checked.',hu:'A kérelmet még ellenőrizni kell.',why:{en:'modal + participle + werden, nothing else',hu:'módbeli ige + igenév + werden, semmi más'}},
{de:'Das Problem lässt leicht lösen.',bad:'lässt',fix:'Das Problem lässt sich leicht lösen.',en:'The problem can easily be solved.',hu:'A problémát könnyen meg lehet oldani.',why:{en:'“can be done” is sich lassen, with sich',hu:'a „meg lehet” jelentés: sich lassen, sich-kel'}},
{de:'Sobald ich habe Zeit, rufe ich dich an.',bad:'habe',fix:'Sobald ich Zeit habe, rufe ich dich an.',en:'As soon as I have time, I’ll call you.',hu:'Amint lesz időm, felhívlak.',why:{en:'sobald sends the verb to the end',hu:'a sobald a végére küldi az igét'}},
{de:'Ich warte hier, solange du zurückkommst.',bad:'solange',fix:'Ich warte hier, bis du zurückkommst.',en:'I’ll wait here until you come back.',hu:'Itt várok, amíg vissza nem jössz.',why:{en:'until = bis; solange means “during the whole time”',hu:'amíg be nem következik = bis; a solange azt jelenti: egész idő alatt'}},
{de:'Bitte leiten Sie die E-Mail zu Frau Kaya weiter.',bad:'zu',fix:'Bitte leiten Sie die E-Mail an Frau Kaya weiter.',en:'Please forward the email to Ms Kaya. (polite)',hu:'Kérem, továbbítsa az e-mailt Kaya asszonynak.',why:{en:'weiterleiten takes an + Akkusativ',hu:'a weiterleiten vonzata an + Akkusativ'}},
{de:'Die Rechnung wurde bei zwei Leuten geprüft.',bad:'bei',fix:'Die Rechnung wurde von zwei Leuten geprüft.',en:'The invoice was checked by two people.',hu:'A számlát két ember ellenőrizte.',why:{en:'by somebody is von in the passive',hu:'szenvedőben a cselekvő elé von kerül'}},
{de:'Ich beziehe mich an unser Gespräch.',bad:'an',fix:'Ich beziehe mich auf unser Gespräch.',en:'I’m referring to our conversation.',hu:'A beszélgetésünkre hivatkozom.',why:{en:'sich beziehen takes auf',hu:'a sich beziehen vonzata auf'}},
{de:'Haben Sie das Formular schon untergeschrieben?',bad:'untergeschrieben',fix:'Haben Sie das Formular schon unterschrieben?',en:'Have you signed the form yet? (polite)',hu:'Aláírta már az űrlapot? (magázva)',why:{en:'unterschreiben does not split, so no -ge-',hu:'az unterschreiben nem válik el, ezért nincs -ge-'}}
],
truefalse:[
{de:'Fünf Abteilungen unterschreiben das Formular.',ok:true,en:'Five departments sign the form.',hu:'Öt osztály írja alá a nyomtatványt.'},
{de:'Klara erklärt Nora genau, wozu 27B dient.',ok:false,en:'Klara explains to Nora exactly what 27B is for.',hu:'Klara pontosan elmagyarázza Norának, mire való a 27B.',why:{en:'She says Nora will find out, because she doesn’t know herself.',hu:'Azt mondja, Nora majd rájön, mert ő maga sem tudja.'}},
{de:'Herr Yilmaz prüft seine eigenen Häkchen.',ok:true,en:'Mr Yilmaz checks his own ticks.',hu:'Yilmaz úr a saját pipáit ellenőrzi.'},
{de:'Das Handbuch erklärt alles auf Seite 112.',ok:false,en:'The manual explains everything on page 112.',hu:'A kézikönyv a 112. oldalon mindent megmagyaráz.',why:{en:'The manual only has 111 pages.',hu:'A kézikönyv csak 111 oldalas.'}},
{de:'Im Versand passiert vier Tage lang nichts.',ok:true,en:'Nothing happens in dispatch for four days.',hu:'A kiszállításon négy napig nem történik semmi.'},
{de:'Herr Bolle sammelt die Formulare in einem Ordner.',ok:false,en:'Mr Bolle collects the forms in a folder.',hu:'Bolle úr egy mappában gyűjti a nyomtatványokat.',why:{en:'He puts them under a leg of his desk.',hu:'Az íróasztala egyik lába alá teszi őket.'}},
{de:'Die Schwestern wussten beide nicht, warum sie unterschreiben.',ok:true,en:'Neither of the sisters knew why they were signing.',hu:'Egyik nővér sem tudta, miért írja alá.'},
{de:'Am Ende gibt es gar keine Formulare mehr.',ok:false,en:'In the end there are no more forms at all.',hu:'A végén már egyáltalán nincsenek nyomtatványok.',why:{en:'For the piece of wood they need 27C.',hu:'A fadarabhoz kell a 27C.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to fill in a form',hu:'kitölteni egy űrlapot',de:'ein Formular ___',a:'ausfüllen'},
{en:'to submit a request',hu:'kérelmet benyújtani',de:'einen Antrag ___',a:'stellen',ok:['einreichen']},
{en:'to sign a contract',hu:'aláírni egy szerződést',de:'einen Vertrag ___',a:'unterschreiben',ok:['unterzeichnen']},
{en:'to do away with a rule',hu:'eltörölni egy szabályt',de:'eine Regel ___',a:'abschaffen'},
{en:'to access the data',hu:'hozzáférni az adatokhoz',de:'auf die Daten ___',a:'zugreifen'},
{en:'to forward the message to the boss',hu:'továbbítani az üzenetet a főnöknek',de:'die Nachricht an die Chefin ___',a:'weiterleiten'},
{en:'to get up to speed in a new topic',hu:'beletanulni egy új témába',de:'sich in ein neues Thema ___',a:'einarbeiten'},
{en:'to look up a word',hu:'megkeresni egy szót a szótárban',de:'ein Wort ___',a:'nachschlagen'},
{en:'to refer to an email',hu:'egy e-mailre hivatkozni',de:'sich auf eine E-Mail ___',a:'beziehen'},
{en:'to approve the costs',hu:'jóváhagyni a költségeket',de:'die Kosten ___',a:'genehmigen'}
],
gaps:[
{en:'There’s still a signature missing on page three.',hu:'A harmadik oldalon még hiányzik egy aláírás.',de:'Auf Seite drei fehlt noch eine ___.',a:'Unterschrift'},
{en:'Which department do you work in?',hu:'Melyik osztályon dolgozol?',de:'In welcher ___ arbeitest du?',a:'Abteilung'},
{en:'My stand-in answers all emails while I’m on holiday.',hu:'A szabadságom alatt a helyettesem válaszol minden e-mailre.',de:'Im Urlaub beantwortet meine ___ alle E-Mails.',a:'Vertretung'},
{en:'The process is simple: check, sign, send.',hu:'A folyamat egyszerű: ellenőrizni, aláírni, elküldeni.',de:'Der ___ ist einfach: prüfen, unterschreiben, abschicken.',a:'Ablauf',ok:['Prozess']},
{en:'The next step is the most difficult one.',hu:'A következő lépés a legnehezebb.',de:'Der nächste ___ ist der schwierigste.',a:'Schritt'},
{en:'The parcel left dispatch yesterday.',hu:'A csomag tegnap elhagyta a raktárat.',de:'Das Paket hat gestern den ___ verlassen.',a:'Versand'},
{en:'We’ve decided to do without paper.',hu:'Elhatároztuk, hogy nem használunk több papírt.',de:'Wir haben ___, auf Papier zu verzichten.',a:'beschlossen'},
{en:'It’s usual here to be on first-name terms.',hu:'Nálunk az a szokás, hogy tegeződünk.',de:'Es ist bei uns ___, dass man sich duzt.',a:'üblich'},
{en:'Please read the text carefully before you sign.',hu:'Kérlek, alaposan olvasd el a szöveget, mielőtt aláírod.',de:'Lies den Text bitte ___, bevor du unterschreibst.',a:'sorgfältig',ok:['gründlich','genau','aufmerksam']},
{en:'This meeting is unnecessary, an email would do.',hu:'Ez a megbeszélés fölösleges, egy e-mail is elég lenne.',de:'Diese Besprechung ist ___, eine E-Mail würde reichen.',a:'überflüssig',ok:['unnötig']},
{en:'I’ve looked everywhere, but I can’t find the key anywhere.',hu:'Mindenhol kerestem, de sehol sem találom a kulcsot.',de:'Ich habe überall gesucht, aber der Schlüssel ist ___.',a:'nirgends',ok:['nirgendwo']},
{en:'Solar panels see to the electricity.',hu:'Az áramról napelemek gondoskodnak.',de:'Für den Strom ___ Solaranlagen auf dem Dach.',a:'sorgen'}
],

/* ---------- Build ---------- */
build:[
{en:'The costs have to be approved first.',hu:'Előbb jóvá kell hagyatni a költségeket.',de:'Die Kosten müssen zuerst genehmigt werden.',ok:['Zuerst müssen die Kosten genehmigt werden.']},
{en:'That can be explained very quickly.',hu:'Ezt nagyon gyorsan el lehet magyarázni.',de:'Das lässt sich sehr schnell erklären.',ok:['Sehr schnell lässt sich das erklären.']},
{en:'I’ll get in touch as soon as I know more.',hu:'Jelentkezem, amint többet tudok.',de:'Ich melde mich, sobald ich mehr weiß.',ok:['Sobald ich mehr weiß, melde ich mich.']},
{en:'As long as nobody complains, nothing will change.',hu:'Amíg senki sem panaszkodik, semmi sem fog változni.',de:'Solange sich niemand beschwert, wird sich nichts ändern.'},
{en:'I’ve already forwarded your question to a colleague. (polite)',hu:'A kérdését már továbbítottam egy kolléganőmnek.',de:'Ich habe Ihre Frage schon an eine Kollegin weitergeleitet.',ok:['Ihre Frage habe ich schon an eine Kollegin weitergeleitet.']},
{en:'The old rule is to be abolished next year.',hu:'A régi szabályt jövőre el kell törölni.',de:'Die alte Regel soll nächstes Jahr abgeschafft werden.',ok:['Nächstes Jahr soll die alte Regel abgeschafft werden.']},
{en:'I need two weeks to get up to speed.',hu:'Két hét kell nekem, hogy beletanuljak.',de:'Ich brauche zwei Wochen, um mich einzuarbeiten.',ok:['Um mich einzuarbeiten, brauche ich zwei Wochen.']},
{en:'We go by what the customer wants.',hu:'Ahhoz igazodunk, amit az ügyfél szeretne.',de:'Wir richten uns danach, was der Kunde möchte.',ok:['Was der Kunde möchte, danach richten wir uns.']},
{en:'The mistake was hard to find.',hu:'Nehéz volt megtalálni a hibát.',de:'Der Fehler war nur schwer zu finden.',ok:['Nur schwer war der Fehler zu finden.']},
{en:'Who makes sure that everything is ready on time?',hu:'Ki gondoskodik róla, hogy minden időben elkészüljön?',de:'Wer sorgt dafür, dass alles rechtzeitig fertig ist?',ok:['Wer sorgt dafür, dass rechtzeitig alles fertig ist?']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich melde mich wieder, ___ ich Genaueres weiß.',options:['bis','daraufhin','sobald','solange'],a:2,en:'I’ll get back to you as soon as I know more.',hu:'Újra jelentkezem, amint pontosabbat tudok.',why:{en:'One moment starts the other: sobald',hu:'Az egyik pillanat elindítja a másikat: sobald'}},
{de:'Bitte bleiben Sie am Apparat, ___ ein Mitarbeiter frei ist.',options:['bis','sobald','nachdem','anschließend'],a:0,en:'Please hold the line until somebody is available. (polite)',hu:'Kérjük, tartsa a vonalat, amíg fel nem szabadul egy munkatárs.',why:{en:'The waiting ends at that point: bis',hu:'A várakozásnak ez a vége: bis'}},
{de:'Das Gerät darf nicht geöffnet werden, ___ es noch heiß ist.',options:['bis','sobald','daraufhin','solange'],a:3,en:'The device must not be opened as long as it’s still hot.',hu:'A készüléket nem szabad kinyitni, amíg még forró.',why:{en:'It lasts the whole time, noch shows it: solange',hu:'Végig tart, ezt a noch is mutatja: solange'}},
{de:'Ein Kunde hat angerufen. ___ haben wir das Handbuch korrigiert.',options:['Sobald','Daraufhin','Nachdem','Bis'],a:1,en:'A customer called. In response, we corrected the manual.',hu:'Felhívott egy ügyfél. Erre kijavítottuk a kézikönyvet.',why:{en:'It happens because of the call, and the verb comes right after: daraufhin',hu:'A hívás miatt történik, és rögtön utána áll az ige: daraufhin'}},
{de:'Zuerst wird der Betrag geprüft, ___ geht die Rechnung an die Buchhaltung.',options:['nachdem','sobald','anschließend','solange'],a:2,en:'First the amount is checked, after that the invoice goes to accounting.',hu:'Először ellenőrzik az összeget, ezt követően a számla a könyvelésre kerül.',why:{en:'The next step, with the verb right after it: anschließend',hu:'A következő lépés, és rögtön utána áll az ige: anschließend'}},
{de:'Niemand brauchte die Liste. ___ wurde sie jede Woche ausgedruckt.',options:['Trotzdem','Obwohl','Deshalb','Sobald'],a:0,en:'Nobody needed the list. Even so, it was printed out every week.',hu:'Senkinek sem kellett a lista. Ennek ellenére minden héten kinyomtatták.',why:{en:'You wouldn’t expect it, and the verb comes right after: trotzdem',hu:'Nem ezt várnád, és rögtön utána áll az ige: trotzdem'}},
{de:'Die Regel wurde abgeschafft, ___ sie niemand mehr verstanden hat.',options:['denn','deshalb','trotzdem','weil'],a:3,en:'The rule was abolished because nobody understood it any more.',hu:'Eltörölték a szabályt, mert már senki sem értette.',why:{en:'A reason with the verb at the end: weil',hu:'Ok, és az ige a végén áll: weil'}},
{de:'Wir schicken Ihnen alles heute noch, ___ Sie morgen anfangen können.',options:['um','damit','daraufhin','dass'],a:1,en:'We’ll send you everything today so that you can start tomorrow. (polite)',hu:'Még ma mindent elküldünk, hogy holnap el tudja kezdeni. (magázva)',why:{en:'A goal, with a new person in the second part: damit',hu:'Cél, és a második részben más az alany: damit'}}
],
connect:[
{x:'Das Blatt ist unterschrieben.',y:'Ich leite es weiter.',use:'sobald',de:'Sobald das Blatt unterschrieben ist, leite ich es weiter.',ok:['Ich leite das Blatt weiter, sobald es unterschrieben ist.','Ich leite es weiter, sobald das Blatt unterschrieben ist.'],en:'As soon as the sheet has been signed, I’ll pass it on.',hu:'Amint alá van írva a lap, továbbítom.'},
{x:'Ich bin neu hier.',y:'Ich darf viele Fragen stellen.',use:'solange',de:'Solange ich neu hier bin, darf ich viele Fragen stellen.',ok:['Ich darf viele Fragen stellen, solange ich neu hier bin.','Solange ich hier neu bin, darf ich viele Fragen stellen.'],en:'As long as I’m new here, I’m allowed to ask a lot of questions.',hu:'Amíg új vagyok itt, sokat kérdezhetek.'},
{x:'Wir warten.',y:'Die Chefin kommt zurück.',use:'bis',de:'Wir warten, bis die Chefin zurückkommt.',ok:['Bis die Chefin zurückkommt, warten wir.'],en:'We’ll wait until the boss comes back.',hu:'Megvárjuk, amíg visszajön a főnöknő.'},
{x:'Drei Leute haben gekündigt.',y:'Die Abläufe wurden geändert.',use:'daraufhin',de:'Drei Leute haben gekündigt, daraufhin wurden die Abläufe geändert.',ok:['Drei Leute haben gekündigt, die Abläufe wurden daraufhin geändert.','Drei Leute haben gekündigt und daraufhin wurden die Abläufe geändert.'],en:'Three people resigned, and in response the processes were changed.',hu:'Hárman felmondtak, erre megváltoztatták a folyamatokat.'},
{x:'Wir prüfen die Zahlen.',y:'Wir schreiben den Bericht.',use:'zuerst … anschließend',de:'Zuerst prüfen wir die Zahlen, anschließend schreiben wir den Bericht.',ok:['Zuerst prüfen wir die Zahlen und anschließend schreiben wir den Bericht.','Wir prüfen zuerst die Zahlen und schreiben anschließend den Bericht.','Wir prüfen zuerst die Zahlen, anschließend schreiben wir den Bericht.','Zuerst prüfen wir die Zahlen, wir schreiben anschließend den Bericht.'],en:'First we check the figures, after that we write the report.',hu:'Először ellenőrizzük a számokat, ezt követően megírjuk a jelentést.'},
{x:'Das Passwort ist falsch.',y:'Man kann nicht auf die Daten zugreifen.',use:'solange',de:'Solange das Passwort falsch ist, kann man nicht auf die Daten zugreifen.',ok:['Man kann nicht auf die Daten zugreifen, solange das Passwort falsch ist.'],en:'As long as the password is wrong, you can’t access the data.',hu:'Amíg rossz a jelszó, nem lehet hozzáférni az adatokhoz.'},
{x:'Es dauert zwei Wochen.',y:'Der Antrag wird genehmigt.',use:'bis',de:'Es dauert zwei Wochen, bis der Antrag genehmigt wird.',ok:['Bis der Antrag genehmigt wird, dauert es zwei Wochen.'],en:'It takes two weeks until the request is approved.',hu:'Két hétbe telik, amíg jóváhagyják a kérelmet.'},
{x:'Ich hatte mich eingearbeitet.',y:'Ich bekam ein eigenes Projekt.',use:'nachdem',de:'Nachdem ich mich eingearbeitet hatte, bekam ich ein eigenes Projekt.',ok:['Ich bekam ein eigenes Projekt, nachdem ich mich eingearbeitet hatte.'],en:'After I had got up to speed, I got a project of my own.',hu:'Miután beletanultam, saját projektet kaptam.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'The form has to be signed by the boss.',hu:'Az űrlapot a főnöknek alá kell írnia.',de:'Das Formular muss von der Chefin unterschrieben werden.',ok:['Das Formular muss [von der Chefin/vom Chef/von dem Chef] [unterschrieben/unterzeichnet] werden.'],tip:{en:'muss + participle + werden; by = von.',hu:'muss + igenév + werden; a cselekvő elé von.'}},
{en:'That can be changed.',hu:'Ezen lehet változtatni.',de:'Das lässt sich ändern.',ok:['Das kann man ändern.','Das kann geändert werden.','Das ist zu ändern.','Das ist änderbar.']},
{en:'As soon as I have the result, I’ll call you.',hu:'Amint megvan az eredmény, felhívlak.',de:'Sobald ich das Ergebnis habe, rufe ich dich an.',ok:['Ich rufe dich an, sobald ich das Ergebnis habe.','Sobald ich das Ergebnis habe, rufe ich Sie an.','Ich rufe Sie an, sobald ich das Ergebnis habe.']},
{en:'Wait here until I come back.',hu:'Várj itt, amíg vissza nem jövök.',de:'Warte hier, bis ich zurückkomme.',ok:['Warte hier, bis ich [zurück bin/wieder da bin/wiederkomme].','Warten Sie hier, bis ich zurückkomme.']},
{en:'I can’t access the folder.',hu:'Nem férek hozzá a mappához.',de:'Ich kann nicht auf den Ordner zugreifen.',ok:['Ich kann auf den Ordner nicht zugreifen.','Ich habe keinen Zugriff auf den Ordner.']},
{en:'I’ll forward your email to the right department.',hu:'Továbbítom az e-mailedet a megfelelő osztálynak.',de:'Ich leite deine E-Mail an die richtige Abteilung weiter.',ok:['Ich leite [deine/Ihre] [E-Mail/Mail] an die [richtige/zuständige] Abteilung weiter.']},
{en:'We make sure that nobody has to wait.',hu:'Gondoskodunk róla, hogy senkinek ne kelljen várnia.',de:'Wir sorgen dafür, dass niemand warten muss.',ok:['Wir stellen sicher, dass niemand warten muss.']},
{en:'I’m referring to our phone call yesterday.',hu:'A tegnapi telefonbeszélgetésünkre hivatkozom.',de:'Ich beziehe mich auf unser Telefonat von gestern.',ok:['Ich beziehe mich auf [unser Telefonat/unser Telefongespräch] (von) gestern.','Ich beziehe mich auf unser gestriges [Telefonat/Telefongespräch].']},
{en:'It took me three months to learn the ropes.',hu:'Három hónapomba telt, mire beletanultam.',de:'Ich habe drei Monate gebraucht, um mich einzuarbeiten.',ok:['Es hat drei Monate gedauert, bis ich mich eingearbeitet [hatte/habe].','Ich brauchte drei Monate, um mich einzuarbeiten.']},
{en:'This step is unnecessary.',hu:'Ez a lépés fölösleges.',de:'Dieser Schritt ist überflüssig.',ok:['Dieser Schritt ist [unnötig/nicht nötig/nicht notwendig].']},
{en:'The appointment had to be postponed.',hu:'El kellett halasztani az időpontot.',de:'Der Termin musste verschoben werden.',ok:['Der Termin hat verschoben werden müssen.']},
{en:'May I point out a mistake? (polite)',hu:'Felhívhatom a figyelmét egy hibára?',de:'Darf ich Sie auf einen Fehler hinweisen?',ok:['Darf ich auf einen Fehler hinweisen?']}
],
fromStory:[
{en:'What exactly are you checking there? (polite)',hu:'Tulajdonképpen mit ellenőriz ott? (magázva)',de:'Was prüfen Sie da eigentlich?'},
{en:'I go by purchasing.',hu:'Én a beszerzéshez igazodom.',de:'Ich richte mich nach dem Einkauf'},
{en:'That’s the usual way here.',hu:'Nálunk ez így szokás.',de:'Das ist hier so üblich.'},
{en:'But unfortunately it can’t be found any more.',hu:'De azt sajnos már nem lehet megtalálni.',de:'Die ist aber leider nicht mehr zu finden.'},
{en:'All we need is a piece of wood.',hu:'Csak egy darab fára van szükségünk.',de:'Wir brauchen nur ein Stück Holz'},
{en:'All that’s left is to fill in a request.',hu:'Már csak egy kérelmet kell kitölteni.',de:'Es muss nur noch ein Antrag ausgefüllt werden'}
],

/* ---------- Talk ---------- */
talk:{de:'Erklären Sie einen Ablauf aus Ihrem Alltag oder Ihrer Arbeit: Was passiert zuerst, was danach, und was könnte man verbessern?',en:'Explain a process from your everyday life or your work: what happens first, what next, and what could be improved? (interview)',hu:'Magyarázzon el egy folyamatot a mindennapjaiból vagy a munkájából: mi történik először, mi aztán, és mit lehetne javítani? (interjú)',
steps:[
{name:{en:'What it is about',hu:'Miről van szó'},say:['Es geht darum, dass …','Der Ablauf hat … Schritte.']},
{name:{en:'Step by step',hu:'Lépésről lépésre'},say:['Zuerst muss … werden.','Sobald …, …','Anschließend wird … an … weitergeleitet.']},
{name:{en:'What goes wrong',hu:'Mi megy rosszul'},say:['Das Problem ist, dass …','Das führt dazu, dass …','Solange …, …']},
{name:{en:'What you would change',hu:'Mit változtatnál'},say:['Das ließe sich leicht ändern.','Dieser Schritt ist eigentlich überflüssig.','Man könnte dafür sorgen, dass …']}],
words:['zuerst','sobald','anschließend','bis','weiterleiten an','führen zu','sorgen für','sich lassen','prüfen','der Schritt','überflüssig'],
model:'Ich erkläre Ihnen, wie bei uns im Verein eine Reise geplant wird. Es geht darum, dass vierzig Leute einmal im Jahr zusammen wegfahren. Der Ablauf hat eigentlich nur vier Schritte. Zuerst muss ein Ziel gefunden werden. Dafür schickt jeder einen Vorschlag. Sobald alle Vorschläge da sind, wird abgestimmt. Anschließend wird das Ergebnis an die Kasse weitergeleitet, und dort werden die Kosten geprüft. Zum Schluss bucht jemand den Bus. Das Problem ist, dass wir auf jede Antwort warten. Solange zwei Leute nicht antworten, passiert gar nichts. Das führt dazu, dass der günstige Bus meistens schon weg ist. Das ließe sich leicht ändern. Man könnte ein festes Datum nennen, und wer bis dahin nichts sagt, ist einverstanden. Außerdem ist die zweite Abstimmung überflüssig. So wären wir in zwei Wochen fertig statt in zwei Monaten, und niemand müsste mehr im Dezember über den August streiten.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Phone call',hu:'Telefonbeszélgetés'},setting:{en:'A new employee calls the company’s IT help desk.',hu:'Egy új alkalmazott felhívja a cég informatikai segélyvonalát.'},lines:[
{who:'Herr Özdemir',de:'IT-Hilfe, Özdemir, guten Morgen. Was kann ich für Sie tun?',en:'IT help desk, Özdemir, good morning. What can I do for you? (polite)',hu:'Informatikai segítség, Özdemir, jó reggelt. Miben segíthetek?'},
{who:'Frau Lenz',de:'Guten Morgen, Lenz aus dem Einkauf. Ich bin neu hier und kann nicht auf den gemeinsamen Ordner zugreifen.',en:'Good morning, Lenz from purchasing. I’m new here and can’t access the shared folder.',hu:'Jó reggelt, Lenz a beszerzésről. Új vagyok itt, és nem férek hozzá a közös mappához.'},
{who:'Herr Özdemir',de:'Sehen Sie eine Meldung auf dem Bildschirm?',en:'Can you see a message on the screen? (polite)',hu:'Lát valamilyen üzenetet a képernyőn?'},
{who:'Frau Lenz',de:'Ja: „Zugriff muss genehmigt werden.“ Aber da steht nicht, von wem.',en:'Yes: “Access has to be approved.” But it doesn’t say by whom.',hu:'Igen: „A hozzáférést jóvá kell hagyni.” De nem írja, kinek.'},
{who:'Herr Özdemir',de:'Von Ihrer Abteilungsleiterin. Ich kann das Formular von hier aus an sie weiterleiten. Sobald sie zugestimmt hat, funktioniert es automatisch.',en:'By your head of department. I can forward the form to her from here. As soon as she has agreed, it will work automatically. (polite)',hu:'Az osztályvezetőjének. Innen tudom továbbítani neki az űrlapot. Amint hozzájárult, automatikusan működni fog.'},
{who:'Frau Lenz',de:'Sie ist diese Woche leider im Urlaub.',en:'Unfortunately she’s on holiday this week.',hu:'Sajnos ezen a héten szabadságon van.'},
{who:'Herr Özdemir',de:'Dann geht es an ihre Vertretung, das ist Herr Pohl. Ich rufe ihn gleich an, sonst liegt das bis Montag.',en:'Then it goes to her stand-in, that’s Mr Pohl. I’ll call him right away, otherwise it’ll sit there until Monday.',hu:'Akkor a helyetteséhez kerül, az Pohl úr. Rögtön felhívom, különben hétfőig ott fekszik.'},
{who:'Frau Lenz',de:'Das wäre toll. Was mache ich, bis es klappt?',en:'That would be great. What do I do until it works?',hu:'Az nagyszerű lenne. Mit csináljak, amíg nem működik?'},
{who:'Herr Özdemir',de:'Ich schicke Ihnen die drei wichtigsten Dateien per E-Mail. Und wenn Sie im System etwas suchen: Das Handbuch ist besser als sein Ruf.',en:'I’ll send you the three most important files by email. And if you’re looking for something in the system: the manual is better than its reputation. (polite)',hu:'Elküldöm e-mailben a három legfontosabb fájlt. És ha keres valamit a rendszerben: a kézikönyv jobb, mint a híre.'}],
questions:[
{q:'Was funktioniert bei Frau Lenz nicht?',en:'What doesn’t work for Ms Lenz?',hu:'Mi nem működik Lenz asszonynál?',options:['Ihr Bildschirm','Der Zugriff auf einen Ordner','Ihr Telefon'],a:1},
{q:'Wer soll jetzt zustimmen?',en:'Who has to agree now?',hu:'Kinek kell most hozzájárulnia?',options:['Herr Pohl','Die Abteilungsleiterin','Herr Özdemir'],a:0},
{q:'Was bekommt Frau Lenz per E-Mail?',en:'What does Ms Lenz get by email?',hu:'Mit kap Lenz asszony e-mailben?',options:['Das Handbuch','Ein neues Passwort','Drei Dateien'],a:2}]},
{kind:{en:'Introduction',hu:'Bevezetés'},setting:{en:'On your first day, a colleague explains how a business trip works here.',hu:'Az első napodon egy kolléga elmagyarázza, hogyan működik itt egy üzleti út.'},lines:[
{who:'Frau Marković',de:'So, jetzt zum Thema Dienstreisen. Das klingt kompliziert, lässt sich aber in fünf Minuten erklären.',en:'Right, now to the subject of business trips. It sounds complicated, but it can be explained in five minutes.',hu:'Nos, most az üzleti utakról. Bonyolultnak hangzik, de öt perc alatt el lehet magyarázni.'},
{who:'Frau Marković',de:'Zuerst füllen Sie den Antrag aus. Wichtig: Der muss genehmigt sein, bevor Sie etwas buchen. Nicht danach! Der Kollege vor Ihnen hat ein Hotel in Lissabon selbst bezahlt.',en:'First you fill in the request. Important: it has to be approved before you book anything. Not afterwards! The colleague before you paid for a hotel in Lisbon himself. (polite)',hu:'Először kitölti a kérelmet. Fontos: jóvá kell hagyni, mielőtt bármit lefoglal. Nem utána! Az Ön elődje maga fizetett ki egy lisszaboni szállodát.'},
{who:'Frau Marković',de:'Sobald Sie die Genehmigung haben, bucht unser Reisebüro die Fahrt. Bis sechs Stunden nehmen wir grundsätzlich die Bahn.',en:'As soon as you have the approval, our travel office books the journey. Up to six hours, we take the train as a rule. (polite)',hu:'Amint megvan az engedély, az utazási irodánk lefoglalja az utat. Hat óráig alapvetően vonattal megyünk.'},
{who:'Frau Marković',de:'Unterwegs sammeln Sie bitte alle Belege. Wirklich alle, auch den vom Kaffee am Bahnhof. Solange ein Beleg fehlt, kann nichts ausgezahlt werden.',en:'On the way, please collect all the receipts. Really all of them, even the one for the coffee at the station. As long as a receipt is missing, nothing can be paid out. (polite)',hu:'Útközben kérem, gyűjtsön össze minden bizonylatot. Tényleg mindet, a pályaudvari kávéét is. Amíg egy is hiányzik, semmit sem lehet kifizetni.'},
{who:'Frau Marković',de:'Anschließend laden Sie die Belege hoch, am besten noch im Zug. Die Buchhaltung prüft alles, und nach ungefähr zehn Tagen ist das Geld auf Ihrem Konto.',en:'After that you upload the receipts, ideally while you’re still on the train. Accounting checks everything, and after about ten days the money is in your account. (polite)',hu:'Ezt követően feltölti a bizonylatokat, legjobb még a vonaton. A könyvelés mindent ellenőriz, és körülbelül tíz nap múlva a számláján van a pénz.'},
{who:'Frau Marković',de:'Und falls Sie sich wundern: Früher musste das alles in Papierform an vier Stellen geschickt werden. Das hat drei Monate gedauert. Wir sind also fast modern.',en:'And in case you’re wondering: it all used to have to be sent on paper to four different places. That took three months. So we’re almost modern.',hu:'És ha csodálkozna: régen mindezt papíron négy helyre kellett elküldeni. Az három hónapig tartott. Szóval majdnem modernek vagyunk.'}],
questions:[
{q:'Was muss vor dem Buchen passieren?',en:'What has to happen before booking?',hu:'Minek kell megtörténnie a foglalás előtt?',options:['Man muss das Hotel bezahlen.','Man muss die Belege hochladen.','Der Antrag muss genehmigt sein.'],a:2},
{q:'Wann nimmt man die Bahn?',en:'When do you take the train?',hu:'Mikor mennek vonattal?',options:['Bei Fahrten bis zu sechs Stunden','Nur im eigenen Land','Wenn Flüge zu teuer sind'],a:0},
{q:'Was passiert, wenn ein Beleg fehlt?',en:'What happens if a receipt is missing?',hu:'Mi történik, ha hiányzik egy bizonylat?',options:['Man muss die Reise wiederholen.','Es gibt kein Geld.','Die Chefin ruft an.'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A regional programme reports on an unusual competition.',hu:'Egy regionális műsor egy szokatlan versenyről tudósít.'},lines:[
{who:'Moderator',de:'Die Stadt Altenbrück hat ihre Bürger gebeten, das überflüssigste Formular der Verwaltung zu nennen. Yasemin Vogt, wie kam es dazu?',en:'The town of Altenbrück has asked its citizens to name the administration’s most unnecessary form. Yasemin Vogt, how did that come about?',hu:'Altenbrück városa arra kérte polgárait, nevezzék meg a hivatal legfölöslegesebb nyomtatványát. Yasemin Vogt, hogyan jött ez az ötlet?'},
{who:'Reporterin',de:'Der Bürgermeister wollte im Januar einen Baum pflanzen. Dafür musste er sieben Formulare ausfüllen, eines davon mit der Frage, ob der Baum verheiratet ist.',en:'In January the mayor wanted to plant a tree. For that he had to fill in seven forms, one of them asking whether the tree was married.',hu:'A polgármester januárban el akart ültetni egy fát. Ehhez hét nyomtatványt kellett kitöltenie, az egyiken az a kérdés állt, hogy házas-e a fa.'},
{who:'Moderator',de:'Und daraufhin hat er den Wettbewerb gestartet.',en:'And in response he started the competition.',hu:'És erre meghirdette a versenyt.'},
{who:'Reporterin',de:'Genau. Mehr als neunhundert Vorschläge sind gekommen, viel mehr, als man im Rathaus erwartet hatte. Gewonnen hat ein Antrag, mit dem man bestätigt, dass man einen anderen Antrag nicht braucht.',en:'Exactly. More than nine hundred suggestions came in, many more than the town hall had expected. The winner was a request with which you confirm that you don’t need a different request.',hu:'Pontosan. Több mint kilencszáz javaslat érkezett, sokkal több, mint amennyire a városházán számítottak. Egy olyan kérelem győzött, amellyel azt igazolja az ember, hogy egy másik kérelemre nincs szüksége.'},
{who:'Moderator',de:'Wird der jetzt abgeschafft?',en:'Is that going to be abolished now?',hu:'Ezt most eltörlik?'},
{who:'Reporterin',de:'Der und vierzig weitere. Die Mitarbeiterinnen im Rathaus freuen sich übrigens am meisten. Eine hat mir erzählt, dass sie jeden Tag zwei Stunden lang geprüft hat, ob andere richtig geprüft haben.',en:'That one and forty others. By the way, the people working at the town hall are the happiest about it. One told me that she spent two hours every day checking whether others had checked correctly.',hu:'Ezt és még negyven másikat. Egyébként a városháza dolgozói örülnek a legjobban. Egyikük azt mesélte, hogy minden nap két órán át azt ellenőrizte, hogy mások helyesen ellenőriztek-e.'},
{who:'Moderator',de:'Und der Baum?',en:'And the tree?',hu:'És a fa?'},
{who:'Reporterin',de:'Steht seit Freitag vor dem Rathaus. Er ist übrigens noch zu haben.',en:'It’s been standing in front of the town hall since Friday. By the way, it’s still single.',hu:'Péntek óta a városháza előtt áll. Egyébként még szabad.'}],
questions:[
{q:'Warum gab es den Wettbewerb?',en:'Why was there a competition?',hu:'Miért volt a verseny?',options:['Der Bürgermeister hat selbst schlechte Erfahrungen gemacht.','Die Stadt musste Geld sparen.','Die Bürger hatten sich beschwert.'],a:0},
{q:'Wie viele Vorschläge kamen?',en:'How many suggestions came in?',hu:'Hány javaslat érkezett?',options:['Ungefähr vierzig','Genau sieben','Mehr als erwartet'],a:2},
{q:'Was bestätigt das Siegerformular?',en:'What does the winning form confirm?',hu:'Mit igazol a győztes nyomtatvány?',options:['Dass ein Baum gesund ist','Dass man ein anderes Formular nicht braucht','Dass man verheiratet ist'],a:1},
{q:'Wer freut sich am meisten?',en:'Who is the happiest?',hu:'Ki örül a legjobban?',options:['Die Leute im Rathaus','Der Moderator','Die Gewinner'],a:0}]}
],
dictation:[
{de:'Der Antrag muss bis Freitag ausgefüllt werden.',en:'The request has to be filled in by Friday.',hu:'A kérelmet péntekig ki kell tölteni.'},
{de:'Sobald alles geprüft ist, bekommen Sie eine Antwort.',en:'As soon as everything has been checked, you’ll get an answer. (polite)',hu:'Amint mindent ellenőriztünk, választ kap.'},
{de:'Das lässt sich gemeinsam viel schneller lösen.',en:'That can be solved much faster together.',hu:'Ezt közösen sokkal gyorsabban meg lehet oldani.'},
{de:'Bitte leiten Sie das an die Buchhaltung weiter.',en:'Please pass this on to accounting. (polite)',hu:'Kérem, továbbítsa ezt a könyvelésnek.'},
{de:'Ich möchte darauf hinweisen, dass eine Unterschrift fehlt.',en:'I’d like to point out that a signature is missing.',hu:'Szeretném felhívni a figyelmet arra, hogy hiányzik egy aláírás.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'A new colleague starts on Monday. Explain in an email how one thing works in your team.',hu:'Hétfőn új kolléga kezd. Magyarázd el e-mailben, hogyan működik egy dolog a csapatotokban.'},words:['der Ablauf','sobald','weiterleiten an','der Ordner','prüfen','sich einarbeiten in'],model:'Liebe Frau Lenz, damit Sie sich schnell in Ihre Aufgaben einarbeiten können, erkläre ich Ihnen kurz den Ablauf mit den Rechnungen. Alle Rechnungen liegen im gemeinsamen Ordner. Prüfen Sie bitte zuerst den Betrag und das Datum. Sobald alles stimmt, setzen Sie Ihr Kürzel darunter und leiten die Rechnung an Herrn Pohl weiter. Mehr ist es nicht. Fragen Sie mich jederzeit. Viele Grüße, Selin Arslan'},
{task:{en:'Suggest doing away with something that wastes time: a rule, a form or a meeting.',hu:'Javasold, hogy szüntessenek meg valamit, ami időpazarlás: egy szabályt, egy űrlapot vagy egy megbeszélést.'},words:['abschaffen','überflüssig','führen zu','solange','verkürzen','gemeinsam'],model:'Hallo zusammen, ich schlage vor, die Besprechung am Freitag abzuschaffen. Sie ist meiner Meinung nach überflüssig, weil wir dort nur vorlesen, was alle schon kennen. Das führt dazu, dass wir jede Woche fünf Stunden verlieren. Solange wir den gemeinsamen Bericht pünktlich schreiben, braucht niemand diese Runde. Wenn ihr nicht ganz darauf verzichten wollt, könnten wir sie auf zehn Minuten verkürzen. Was meint ihr? Viele Grüße, Paul'},
{task:{en:'Write a friendly reminder: a signature or a form is still missing.',hu:'Írj barátságos emlékeztetőt: még hiányzik egy aláírás vagy egy űrlap.'},words:['die Unterschrift','das Formular','sich beziehen auf','hinweisen auf','genehmigen','die Abteilung'],model:'Sehr geehrter Herr Kunz, ich beziehe mich auf unser Gespräch vom Montag. Das Formular für die neuen Stühle liegt noch bei Ihnen, es fehlt nur Ihre Unterschrift. Ich möchte Sie freundlich darauf hinweisen, dass die Kosten bis Freitag genehmigt werden müssen. Sonst sitzt die ganze Abteilung noch drei Monate auf Kisten. Für Fragen bin ich den ganzen Tag im Büro. Vielen Dank und freundliche Grüße, Nadja Weber'}
]
});
