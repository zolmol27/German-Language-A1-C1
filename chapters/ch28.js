/* ==========================================================================
   Chapter 28, level B1: Hier wird nicht gehupt (No honking here)
   Grammar: the passive now and in the past (wird gehupt, wurde gelacht); the
   passive with müssen, dürfen, können; lassen; verbs with a fixed preposition
   (sich halten an, sich wenden an, protestieren gegen …).
   Listening: an announcement in a park, a voicemail from an office, a conversation
   about a parking ticket, a radio item; dictation.
   Content only; the page is ch28.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch28',n:28,level:'B1',
title:'Hier wird nicht gehupt',
titles:{en:'No honking here',hu:'Itt nem dudálunk'},
blurb:{en:'Every night a new sign appears in Nora’s street: “Please greet the tree”, “No sighing”. The office says it can’t be them. So who is it?',hu:'Minden éjjel új tábla jelenik meg Nora utcájában: „Köszönj a fának”, „Sóhajtani tilos”. A hivatal szerint nem ők voltak. Akkor ki?'},
names:['Nora','Brandt','Lauch','Krause'],

/* ---------- Story ---------- */
pages:
[
["Eines Morgens stand in Noras Straße ein neues Schild. Es war blau und rund, und darauf stand: „Hier wird nicht gehupt.“",
"„Endlich tut die Stadt etwas für uns!“, sagte Frau Brandt. Und wirklich: An diesem Tag wurde kein einziges Mal gehupt. Die Autofahrer lasen das Schild und nahmen die Hand vom Lenkrad. Plötzlich hörte man die Vögel.",
"Am nächsten Morgen hing ein zweites Schild daneben: „Der Baum muss gegrüßt werden.“ Das war die alte Linde an der Ecke. Zuerst wurde gelacht, dann wurde gegrüßt. Herr Lauch nahm sogar den Hut ab. In Deutschland hält man sich eben an Schilder.",
"Am Mittwoch stand dort: „Seufzen verboten. Montags erlaubt.“ Und am Donnerstag: „In dieser Straße darf langsam gegangen werden.“ Jeden Tag kamen mehr Leute. Es wurde fotografiert, über die Schilder diskutiert und sehr langsam gegangen.",
"Dann kam ein Brief vom Ordnungsamt: „Die Schilder in Ihrer Straße wurden nicht von uns aufgestellt. Sie müssen bis Montag entfernt werden.“",
"„Das lassen wir uns nicht gefallen!“, rief Frau Brandt. Im Treppenhaus stimmten alle dafür, gegen den Brief zu protestieren.",
"„Nora soll mit dem Amt reden“, sagte Herr Lauch. „Sie ist neu in der Stadt. Sie wird dort noch freundlich behandelt.“",
"Also wandte sich Nora an das Ordnungsamt. Sie musste eine Nummer ziehen und warten, bis sie an der Reihe war. In Zimmer zwölf saß ein blasser Mann mit einer grauen Krawatte, Herr Krause. An der Wand hinter ihm hingen zwanzig kleine Schilder: „Rauchen verboten“, „Ballspielen verboten“, „Betreten verboten“.",
"„Ich möchte mich nach den neuen Schildern in unserer Straße erkundigen“, sagte Nora."],
["„Von uns sind sie nicht“, sagte Herr Krause. „Ein Schild ist eine ernste Sache. Zuerst muss ein Antrag geschrieben werden. Dann wird er geprüft und gestempelt, und es werden vier Kopien gemacht. Das dauert elf Monate. Ihre Schilder dagegen wurden über Nacht aufgestellt.“ Es klang fast ein bisschen stolz.",
"„Aber sie sorgen für gute Laune“, sagte Nora. „Seit einer Woche wird bei uns nicht mehr gehupt, jedoch viel mehr gelacht.“",
"Herr Krause legte den Stift weg. „Wurde der Baum wirklich gegrüßt?“, fragte er leise.",
"„Jeden Tag. Sogar von den Hunden, auf ihre Art.“",
"Herr Krause musste husten. Dabei sah Nora einen kleinen Fleck an seinem Ärmel. Der Fleck war blau.",
"In der Nacht auf Montag ließ Nora das Licht aus und setzte sich ans Fenster. Um drei kam ein Fahrrad mit einem Anhänger. Ein Mann mit einer grauen Krawatte stieg ab. Er holte einen Hammer, einen Pinsel sowie eine Taschenlampe heraus und sah sich vorsichtig um.",
"„Soll ich das Schild halten?“, rief Nora hinunter.",
"Vor Schreck ließ Herr Krause den Hammer fallen. Als Nora auf die Straße kam, saß er unter der Linde. „Seit dreißig Jahren mache ich Schilder“, sagte er. „Auf jedem steht, was man nicht darf. Ich wollte nur einmal welche machen, über die sich jemand freut.“",
"„Und jetzt?“",
"„Jetzt müssen sie entfernt werden. Von mir. Ich habe den Brief ja selbst geschrieben.“",
"Nora dachte nach. „Was passiert eigentlich, solange ein Antrag geprüft wird?“",
"Herr Krause sah sie an. „Nichts“, sagte er langsam. „Solange er geprüft wird, bleibt alles, wie es ist.“",
"Am Montagmorgen wurde in Zimmer zwölf ein Antrag abgegeben, mit hundertvierzig Unterschriften und einem Blatt von der Linde. Herr Krause kämpfte dafür wie ein Löwe. Er ließ den Antrag von allen Abteilungen prüfen, sehr genau und eine nach der anderen. Das kann noch viele Jahre dauern.",
"In Noras Straße wird seitdem gegrüßt, gelacht und nur noch montags geseufzt. Und an der Tür von Zimmer zwölf hängt jetzt ein neues kleines Schild. Es ist blau und rund. „Bitte warten“, steht darauf, „bis Sie angelächelt werden.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Morgens":["morning","reggel"],"Noras":["Nora’s","Nora … -ja"],"Schild":["sign","tábla"],"rund":["round","kerek"],"gehupt":["honked","dudáltak"],"tut":["does","tesz"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"einziges":["(kein einziges Mal) not a single time","(kein einziges Mal) egyetlenegyszer sem"],"Autofahrer":["drivers","autósok"],"lasen":["read","elolvasták"],
"Lenkrad":["steering wheel","kormány"],"Vögel":["birds","madarak"],"hing":["hung, was hanging","lógott"],"daneben":["next to it","mellette"],"Baum":["tree","fa"],"gegrüßt":["greeted","köszöntek neki"],"Linde":["lime tree","hársfa"],"Ecke":["corner","sarok"],"gelacht":["laughed","nevettek"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],
"sogar":["even","sőt, még … is"],"Hut":["hat","kalap"],"Deutschland":["Germany","Németország"],"eben":["just, simply","egyszerűen, hát"],"Schilder":["signs","táblák"],"Seufzen":["sighing","sóhajtozás"],"verboten":["forbidden","tilos"],"Montags":["on Mondays","hétfőnként"],"erlaubt":["allowed","megengedett"],"fotografiert":["(it was) photographed, people took photos","fényképeztek"],
"diskutiert":["(diskutieren über) discussed","(diskutieren über) vitatkoztak valamiről"],"Ordnungsamt":["public order office","rendészeti hivatal"],"aufgestellt":["put up","felállították"],"entfernt":["removed","eltávolították"],"gefallen":["(sich etwas gefallen lassen) put up with something","(sich etwas gefallen lassen) eltűrni valamit"],"Treppenhaus":["stairwell","lépcsőház"],"stimmten":["(stimmen für) voted for","(stimmen für) megszavaztak valamit"],"protestieren":["(protestieren gegen) protest against","(protestieren gegen) tiltakozni valami ellen"],"Nora":["Nora","Nora"],"Amt":["office, authority","hivatal"],
"freundlich":["friendly","barátságosan"],"behandelt":["treated","bánnak vele"],"wandte":["(sich wenden an) turned to","(sich wenden an) fordult valakihez"],"Nummer":["number","szám"],"ziehen":["take, draw","húzni"],"warten":["wait","várni"],"Reihe":["(an der Reihe sein) be next in line","(an der Reihe sein) sorra kerülni"],"blasser":["pale","sápadt"],"grauen":["grey","szürke"],"Krawatte":["tie","nyakkendő"],
"Krause":["Krause (surname)","Krause (vezetéknév)"],"Wand":["wall","fal"],"hingen":["were hanging","lógtak"],"Rauchen":["smoking","dohányzás"],"Ballspielen":["ball games","labdázás"],"Betreten":["entering","belépés"],"Schildern":["signs","táblák"],"erkundigen":["(sich erkundigen nach) ask about","(sich erkundigen nach) érdeklődni valami felől"],"ernste":["serious","komoly"],"Antrag":["application, request form","kérelem"],
"geprüft":["checked","ellenőrzött"],"gestempelt":["stamped","lepecsételik"],"Kopien":["copies","másolatok"],"dauert":["takes (time)","tart (időben)"],"klang":["sounded","hangzott"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"stolz":["proudly","büszkén"],"sorgen":["(sorgen für) provide, take care of","(sorgen für) gondoskodnak valamiről"],"Laune":["mood","kedv, hangulat"],"Stift":["pen","toll"],
"Hunden":["dogs","kutyák"],"Art":["way","mód"],"husten":["cough","köhögni"],"Fleck":["spot, stain","folt"],"Ärmel":["sleeve","ruhaujj"],"Licht":["light","villany, fény"],"Fahrrad":["bicycle","kerékpár"],"Anhänger":["trailer","utánfutó"],"stieg":["(absteigen) got off","(absteigen) leszállt"],"holte":["(herausholen) took out","(herausholen) elővett"],
"Hammer":["hammer","kalapács"],"Pinsel":["brush","ecset"],"sowie":["as well as","valamint"],"Taschenlampe":["torch","zseblámpa"],"heraus":["(herausholen) out","(herausholen) elő"],"vorsichtig":["carefully","óvatosan"],"hinunter":["down","le"],"Schreck":["fright","ijedtség"],"fallen":["(fallen lassen) drop","(fallen lassen) elejteni"],"mache":["make","teszek"],
"freut":["(sich freuen über) is pleased about","(sich freuen über) örül valaminek"],"passiert":["happens","történik"],"Montagmorgen":["Monday morning","hétfő reggel"],"abgegeben":["handed in","benyújtottak"],"hundertvierzig":["a hundred and forty","száznegyven"],"Unterschriften":["signatures","aláírások"],"Blatt":["leaf","falevél"],"kämpfte":["(kämpfen für) fought for","(kämpfen für) harcolt valamiért"],"Löwe":["lion","oroszlán"],"Abteilungen":["departments","osztályok"],
"prüfen":["check","ellenőrizni"],"dauern":["take (time)","tartani (időben)"],"montags":["on Mondays","hétfőnként"],"geseufzt":["sighed","sóhajtoznak"],"hängt":["hangs","lóg"],"angelächelt":["smiled at","rámosolyognak"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'In the street',hu:'Az utcán'},words:[
{de:'die Linde',en:'the lime tree',hu:'hársfa'},
{de:'der Vogel',en:'the bird',hu:'madár',forms:['Vögel']},
{de:'der Autofahrer',en:'the driver',hu:'autós'},
{de:'das Lenkrad',en:'the steering wheel',hu:'kormánykerék'},
{de:'der Anhänger',en:'the trailer',hu:'utánfutó'},
{de:'der Hammer',en:'the hammer',hu:'kalapács'},
{de:'der Pinsel',en:'the paintbrush',hu:'ecset'},
{de:'der Fleck',en:'the stain, spot',hu:'folt'}]},
{name:{en:'In the office',hu:'A hivatalban'},words:[
{de:'das Ordnungsamt',en:'the public order office',hu:'rendészeti hivatal',note:{en:'It looks after parking, noise, dogs and signs.',hu:'A parkolással, zajjal, kutyákkal, táblákkal foglalkozik.'}},
{de:'die Nummer',en:'the number',hu:'szám'},
{de:'die Kopie',en:'the copy',hu:'másolat',forms:['Kopien']},
{de:'das Blatt',en:'the leaf; sheet',hu:'levél; lap',note:{en:'A tree has Blätter, and so does a notebook.',hu:'A fának is Blätter-ei vannak, és a füzetnek is.'}},
{de:'die Krawatte',en:'the tie',hu:'nyakkendő'},
{de:'der Ärmel',en:'the sleeve',hu:'ruhaujj'},
{de:'der Hut',en:'the hat',hu:'kalap'},
{de:'der Schreck',en:'the fright',hu:'ijedtség'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich halten an',en:'to stick to (a rule)',hu:'betartani valamit',c:'Akk',forms:['hält','halten','halte','gehalten']},
{de:'sich wenden an',en:'to turn to, contact',hu:'fordulni valakihez',c:'Akk',forms:['wandte','wende']},
{de:'protestieren gegen',en:'to protest against',hu:'tiltakozni valami ellen',c:'Akk',forms:['protestieren','protestiert']},
{de:'kämpfen für',en:'to fight for',hu:'harcolni valamiért',c:'Akk',forms:['kämpfte','kämpfe','gekämpft']},
{de:'sich erkundigen nach',en:'to ask about',hu:'érdeklődni valami felől',c:'Dat',forms:['erkundigen','erkundige','erkundigt']},
{de:'sorgen für',en:'to provide, take care of',hu:'gondoskodni valamiről',c:'Akk',forms:['sorgt','gesorgt']},
{de:'diskutieren über',en:'to discuss',hu:'vitatkozni valamiről',c:'Akk',forms:['diskutiert']},
{de:'stimmen für',en:'to vote for',hu:'szavazni valamire',c:'Akk',forms:['stimmten','gestimmt','stimmt']}]},
{name:{en:'Rules and signs',hu:'Szabályok és táblák'},words:[
{de:'fotografieren',en:'to take photos',hu:'fényképezni',forms:['fotografiert']},
{de:'grüßen',en:'to greet',hu:'köszönni valakinek',forms:['gegrüßt','grüßt']},
{de:'aufstellen',en:'to put up',hu:'felállítani',sep:'auf',forms:['aufgestellt']},
{de:'entfernen',en:'to remove',hu:'eltávolítani',forms:['entfernt']},
{de:'stempeln',en:'to stamp',hu:'lepecsételni',forms:['gestempelt']},
{de:'behandeln',en:'to treat',hu:'bánni valakivel',forms:['behandelt']},
{de:'betreten',en:'to enter',hu:'belépni valahova'},
{de:'fallen lassen',en:'to drop',hu:'elejteni',forms:['ließ … fallen','lasse … fallen','lässt … fallen']}]},
{name:{en:'Describing and connecting',hu:'Leírás és összekötés'},words:[
{de:'verboten',en:'forbidden',hu:'tilos'},
{de:'erlaubt',en:'allowed',hu:'megengedett'},
{de:'ernst',en:'serious',hu:'komoly',forms:['ernste']},
{de:'jedoch',en:'however, but',hu:'azonban'},
{de:'dagegen',en:'on the other hand',hu:'ellenben, viszont'},
{de:'sowie',en:'as well as',hu:'valamint'},
{de:'über Nacht',en:'overnight',hu:'egyik napról a másikra'},
{de:'sich gefallen lassen',en:'to put up with',hu:'eltűrni',forms:['lassen wir uns nicht gefallen','lasse ich mir nicht gefallen']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'The passive: wird gehupt, wurde gelacht',hu:'Szenvedő szerkezet: wird gehupt, wurde gelacht'},
targets:['Hier wird nicht gehupt','wurde kein einziges Mal gehupt','Zuerst wurde gelacht, dann wurde gegrüßt','wurden nicht von uns aufgestellt','Dann wird er geprüft und gestempelt','Wurde der Baum wirklich gegrüßt'],
text:{en:'Who does it doesn’t matter, only what happens: werden + Partizip II at the end. Now: Das Auto wird repariert. In the past: Das Auto wurde repariert. If you want to name the doer, add von + Dativ. A special German trick: with es or nothing at all as the subject, it turns into “people do”: Hier wird gelacht (people laugh here).',hu:'Nem az a fontos, ki csinálja, hanem hogy mi történik: werden + Partizip II a végén. Most: Das Auto wird repariert (javítják). Régen: Das Auto wurde repariert (megjavították). Ha kell a cselekvő: von + Dativ. Magyarul többnyire többes szám harmadik személlyel mondjuk. Különleges német fogás: alany nélkül is működik: Hier wird gelacht (itt nevetnek).'},
table:[['','now','in the past'],['das Schild','*wird* aufgestellt','*wurde* aufgestellt'],['die Schilder','*werden* aufgestellt','*wurden* aufgestellt'],['ich','*werde* gefragt','*wurde* gefragt'],['(people)','hier *wird* getanzt','hier *wurde* getanzt']],
examples:[{de:'Das Haus wurde 1890 gebaut.',en:'The house was built in 1890.',hu:'A házat 1890-ben építették.'},{de:'In der Schweiz werden vier Sprachen gesprochen.',en:'Four languages are spoken in Switzerland.',hu:'Svájcban négy nyelvet beszélnek.'},{de:'Ich wurde von einer Biene gestochen.',en:'I was stung by a bee.',hu:'Megcsípett egy méh.'}],
drill:[{en:'The parcels are being delivered today.',hu:'Ma hozzák a csomagokat.',de:'Die Pakete ___ heute gebracht.',a:'werden',ok:['wurden']},
{en:'My bicycle was stolen last night.',hu:'Múlt éjjel ellopták a kerékpáromat.',de:'Letzte Nacht ___ mein Fahrrad gestohlen.',a:'wurde'},
{en:'There’s a lot of singing in this house.',hu:'Ebben a házban sokat énekelnek.',de:'In diesem Haus wird viel ___ (singen).',a:'gesungen'},
{en:'The picture was painted by a child.',hu:'A képet egy gyerek festette.',de:'Das Bild wurde ___ einem Kind gemalt.',a:'von'},
{en:'No English is spoken here.',hu:'Itt nem beszélnek angolul.',de:'Hier ___ kein Englisch gesprochen.',a:'wird',ok:['wurde']}]},
{title:{en:'The passive with müssen, dürfen, können',hu:'Szenvedő szerkezet müssen, dürfen, können igével'},
targets:['Der Baum muss gegrüßt werden','darf langsam gegangen werden','Sie müssen bis Montag entfernt werden','muss ein Antrag geschrieben werden','Jetzt müssen sie entfernt werden'],
text:{en:'For rules and jobs to do. The modal verb changes, and Partizip II + werden stand at the end: Das muss gemacht werden (it has to be done). In the past only the modal verb changes: Das musste gemacht werden. darf nicht … werden is “must not be …ed”.',hu:'Szabályokhoz és elintézendő dolgokhoz. A módbeli ige változik, a végén Partizip II + werden áll: Das muss gemacht werden (ezt meg kell csinálni). Múlt időben csak a módbeli ige változik: Das musste gemacht werden. A darf nicht … werden jelentése: nem szabad.'},
table:[['','modal verb','…','end'],['Der Müll','*muss*','heute','*gebracht werden*.'],['Die Tür','*darf nicht*','offen','*gelassen werden*.'],['Der Text','*kann*','noch','*geändert werden*.'],['Der Brief','*musste*','gestern','*geschickt werden*.']],
examples:[{de:'Die Blumen müssen jeden Tag gegossen werden.',en:'The flowers have to be watered every day.',hu:'A virágokat minden nap meg kell öntözni.'},{de:'Hier darf nicht geparkt werden.',en:'You mustn’t park here.',hu:'Itt nem szabad parkolni.'},{de:'Kann das bis morgen repariert werden?',en:'Can this be repaired by tomorrow?',hu:'Meg lehet ezt holnapig javítani?'}],
drill:[{en:'The form still has to be signed.',hu:'Az űrlapot még alá kell írni.',de:'Das Formular muss noch ___ (unterschreiben) werden.',a:'unterschrieben'},
{en:'The cheese has to be kept cold.',hu:'A sajtot hidegen kell tárolni.',de:'Der Käse muss kalt gelagert ___.',a:'werden'},
{en:'You mustn’t take photos in the museum.',hu:'A múzeumban nem szabad fényképezni.',de:'Im Museum ___ nicht fotografiert werden.',a:'darf',ok:['kann']},
{en:'The windows have to be cleaned, you can’t see anything any more.',hu:'Meg kell pucolni az ablakokat, már semmi sem látszik.',de:'Die Fenster ___ geputzt werden, man sieht nichts mehr.',a:'müssen',ok:['sollten']},
{en:'Yesterday everything had to be done quickly.',hu:'Tegnap mindent gyorsan kellett csinálni.',de:'Gestern ___ alles schnell gemacht werden.',a:'musste'}]},
{title:{en:'lassen: let it, leave it, have it done',hu:'lassen: hagyni, engedni, csináltatni'},
targets:['Das lassen wir uns nicht gefallen','ließ Nora das Licht aus','ließ Herr Krause den Hammer fallen','Er ließ den Antrag von allen Abteilungen prüfen'],
text:{en:'One verb, three jobs. Let: Lass mich schlafen! Leave: Ich lasse das Licht an. Have it done by somebody else: Ich lasse mein Auto reparieren (I’m having my car repaired). The second verb goes to the end without zu. In the Perfekt it stays lassen: Ich habe es reparieren lassen.',hu:'Egy ige, három feladat. Engedni: Lass mich schlafen! Hagyni: Ich lasse das Licht an. Mással csináltatni: Ich lasse mein Auto reparieren (megjavíttatom az autómat); ez a magyar -tat, -tet. A második ige a végére kerül, zu nélkül. Perfektben lassen marad: Ich habe es reparieren lassen.'},
table:[['','now','in the past'],['ich','*lasse*','*ließ*'],['du','*lässt*','*ließest*'],['er, sie','*lässt*','*ließ*'],['Perfekt','Ich habe es','reparieren *lassen*']],
examples:[{de:'Ich lasse mir die Haare schneiden.',en:'I’m having my hair cut.',hu:'Levágatom a hajamat.'},{de:'Lass die Tür bitte offen!',en:'Leave the door open, please!',hu:'Kérlek, hagyd nyitva az ajtót!'},{de:'Meine Eltern ließen mich nie allein reisen.',en:'My parents never let me travel alone.',hu:'A szüleim sosem engedtek egyedül utazni.'}],
drill:[{en:'He’s having his passport renewed.',hu:'Meghosszabbíttatja az útlevelét. (férfi)',de:'Er ___ seinen Pass verlängern.',a:'lässt',ok:['ließ']},
{en:'Leave me alone, please!',hu:'Hagyj békén, kérlek!',de:'___ mich bitte in Ruhe!',a:'Lass',ok:['Lasst']},
{en:'We’ve had the kitchen painted.',hu:'Kifestettük a konyhát. (mással)',de:'Wir haben die Küche malen ___.',a:'lassen'},
{en:'Yesterday she left her phone on the bus.',hu:'Tegnap a buszon hagyta a telefonját. (nő)',de:'Gestern ___ sie das Handy im Bus liegen.',a:'ließ'},
{en:'I’m having the wardrobe delivered to my home.',hu:'Házhoz szállíttatom a szekrényt.',de:'Ich lasse mir den Schrank nach Hause ___ (bringen).',a:'bringen',ok:['liefern']}]},
{title:{en:'Verbs with a fixed preposition: sich halten an, sich wenden an',hu:'Vonzatos igék: sich halten an, sich wenden an'},
targets:['hält man sich eben an Schilder','über die Schilder diskutiert','gegen den Brief zu protestieren','wandte sich Nora an das Ordnungsamt','nach den neuen Schildern in unserer Straße erkundigen','sie sorgen für gute Laune','Herr Krause kämpfte dafür'],
text:{en:'The language of rules, letters and complaints. Bitte wenden Sie sich an … is in every official letter: contact this person. sich erkundigen nach is a polite “to ask about”. All but erkundigen nach take the Akkusativ here. Past of wenden: wandte or wendete.',hu:'A szabályok, hivatalos levelek és panaszok nyelve. A Bitte wenden Sie sich an … minden hivatalos levélben ott van: forduljon hozzá. A sich erkundigen nach udvarias „érdeklődni”. Itt az erkundigen nach kivételével mind Akkusativval áll. A wenden múlt ideje: wandte vagy wendete.'},
table:[['+ Akkusativ','','+ Dativ',''],['sich halten, sich wenden','*an* die Regel, *an* das Büro','sich erkundigen','*nach* dem Preis'],['protestieren','*gegen* das Verbot','',''],['kämpfen, sorgen, stimmen','*für* den Park','',''],['diskutieren','*über* die Idee','','']],
examples:[{de:'Bitte wenden Sie sich an meine Kollegin.',en:'Please contact my colleague. (polite)',hu:'Kérem, forduljon a kolléganőmhöz. (magázva)'},{de:'Wer sorgt am Samstag für die Musik?',en:'Who’s taking care of the music on Saturday?',hu:'Ki gondoskodik szombaton a zenéről?'},{de:'Ich halte mich immer an den Plan.',en:'I always stick to the plan.',hu:'Én mindig tartom magam a tervhez.'}],
drill:[{en:'Everybody has to stick to the rules.',hu:'Mindenkinek be kell tartania a szabályokat.',de:'Alle müssen sich ___ die Regeln halten.',a:'an'},
{en:'He asked about the opening hours.',hu:'A nyitvatartás felől érdeklődött. (férfi)',de:'Er hat sich ___ den Öffnungszeiten erkundigt.',a:'nach'},
{en:'The pupils are protesting against the new ban.',hu:'A diákok tiltakoznak az új tiltás ellen.',de:'Die Schüler protestieren ___ das neue Verbot.',a:'gegen'},
{en:'We all voted for pizza.',hu:'Mindannyian pizzára szavaztunk.',de:'Wir haben alle ___ Pizza gestimmt.',a:'für'},
{en:'If you have questions, please contact the office. (polite)',hu:'Ha kérdése van, kérem, forduljon az irodához.',de:'Bei Fragen wenden Sie sich bitte ___ das Büro.',a:'an'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the counter',hu:'A pultnál'},lines:[
{who:'Frau Yilmaz',de:'Guten Tag, ich möchte mich nach meinem Antrag erkundigen.',en:'Hello, I’d like to ask about my application.',hu:'Jó napot, a kérelmem felől szeretnék érdeklődni.'},
{who:'Beamter',de:'Haben Sie eine Nummer gezogen?',en:'Have you taken a number? (polite)',hu:'Húzott sorszámot?'},
{who:'Frau Yilmaz',de:'Ja, die Vierzig. Aber hier wird seit einer Stunde niemand aufgerufen.',en:'Yes, number forty. But nobody has been called here for an hour.',hu:'Igen, negyvenes. De itt egy órája nem hívnak senkit.'},
{who:'Beamter',de:'Weil Mittagspause ist. In der Pause darf nicht gearbeitet werden.',en:'Because it’s lunch break. You’re not allowed to work during the break.',hu:'Mert ebédszünet van. A szünetben nem szabad dolgozni.'},
{who:'Frau Yilmaz',de:'Und warum sitzen Sie dann hier?',en:'And why are you sitting here then? (polite)',hu:'És akkor Ön miért ül itt?'},
{who:'Beamter',de:'Hier ist es ruhig. Zu Hause wird den ganzen Tag gestritten.',en:'It’s quiet here. At home there’s arguing all day.',hu:'Itt csend van. Otthon egész nap veszekednek.'},
{who:'Frau Yilmaz',de:'Dann lasse ich Sie in Ruhe und setze mich einfach dazu.',en:'Then I’ll leave you in peace and simply join you. (polite)',hu:'Akkor békén hagyom, és egyszerűen ideülök. (magázva)'}]},
{title:{en:'The new haircut',hu:'Az új frizura'},lines:[
{who:'Fritz',de:'Was ist denn mit deinen Haaren passiert?',en:'What happened to your hair?',hu:'Mi történt a hajaddal?'},
{who:'Lea',de:'Ich habe sie schneiden lassen.',en:'I had it cut.',hu:'Levágattam.'},
{who:'Fritz',de:'Von wem? Von einem Autofahrer?',en:'By whom? By a driver?',hu:'Kivel? Egy autóssal?'},
{who:'Lea',de:'Von meiner kleinen Schwester. Sie hat dabei einen Film gesehen.',en:'By my little sister. She was watching a film while she did it.',hu:'A kishúgommal. Közben filmet nézett.'},
{who:'Fritz',de:'Und das hast du dir gefallen lassen?',en:'And you put up with that?',hu:'És ezt hagytad?'},
{who:'Lea',de:'Ich habe es erst gemerkt, als sie vor Schreck die Schere fallen ließ.',en:'I only noticed when she dropped the scissors in fright.',hu:'Csak akkor vettem észre, amikor ijedtében elejtette az ollót.'},
{who:'Fritz',de:'Setz einen Hut auf, bis es wieder gewachsen ist.',en:'Wear a hat until it’s grown back.',hu:'Vegyél fel egy kalapot, amíg meg nem nő.'}]}
],
sort:[
{title:{en:'Active or passive?',hu:'Cselekvő vagy szenvedő?'},buckets:[{en:'active',hu:'cselekvő'},{en:'passive',hu:'szenvedő'}],items:[['Er wird müde.',0],['Er wird gefragt.',1],['Die Suppe wird gekocht.',1],['Die Suppe wird kalt.',0],['Wir werden abgeholt.',1],['Sie wird Ärztin.',0],['Das Fenster wurde geöffnet.',1],['Hier wird getanzt.',1],['Es wurde dunkel.',0]]},
{title:{en:'Must it be done, or may it be done?',hu:'Meg kell tenni, vagy szabad?'},buckets:[{en:'must be done',hu:'meg kell tenni'},{en:'may be done',hu:'szabad'},{en:'must not be done',hu:'tilos'}],items:[['Der Müll muss getrennt werden.',0],['Hier darf gegrillt werden.',1],['Hier darf nicht geraucht werden.',2],['Die Rechnung muss bezahlt werden.',0],['Fotografieren verboten!',2],['Hunde sind erlaubt.',1],['Die Tür darf nicht geöffnet werden.',2],['Im Garten darf gespielt werden.',1],['Das Formular muss abgegeben werden.',0]]}
],
spot:[
{de:'Das Auto wird gestern repariert.',bad:'wird',fix:'Das Auto wurde gestern repariert.',en:'The car was repaired yesterday.',hu:'Az autót tegnap megjavították.',why:{en:'gestern: past, so wurde',hu:'gestern: múlt, tehát wurde'}},
{de:'Die Schilder wurde alle entfernt.',bad:'wurde',fix:'Die Schilder wurden alle entfernt.',en:'The signs were all removed.',hu:'A táblákat mind eltávolították.',why:{en:'plural: wurden',hu:'többes szám: wurden'}},
{de:'Der Brief muss heute geschrieben sein werden.',bad:'sein',fix:'Der Brief muss heute geschrieben werden.',en:'The letter has to be written today.',hu:'A levelet ma meg kell írni.',why:{en:'only Partizip II + werden at the end',hu:'a végén csak Partizip II + werden áll'}},
{de:'Ich lasse mein Rad zu reparieren.',bad:'zu',fix:'Ich lasse mein Rad reparieren.',en:'I’m having my bike repaired.',hu:'Megjavíttatom a biciklimet.',why:{en:'lassen takes the second verb without zu',hu:'a lassen után a második ige zu nélkül áll'}},
{de:'Das Bild wurde bei meiner Tante gemalt.',bad:'bei',fix:'Das Bild wurde von meiner Tante gemalt.',en:'The picture was painted by my aunt.',hu:'A képet a nagynéném festette.',why:{en:'the doer: von + Dativ',hu:'a cselekvő: von + Dativ'}},
{de:'Bitte wenden Sie sich zu das Sekretariat.',bad:'zu',fix:'Bitte wenden Sie sich an das Sekretariat.',en:'Please contact the secretary’s office. (polite)',hu:'Kérem, forduljon a titkársághoz.',why:{en:'sich wenden an + Akkusativ',hu:'sich wenden an + Akkusativ'}},
{de:'Er hält sich nie auf die Regeln.',bad:'auf',fix:'Er hält sich nie an die Regeln.',en:'He never sticks to the rules.',hu:'Sosem tartja be a szabályokat. (férfi)',why:{en:'sich halten an + Akkusativ',hu:'sich halten an + Akkusativ'}},
{de:'Hier darf nicht geraucht worden.',bad:'worden',fix:'Hier darf nicht geraucht werden.',en:'You mustn’t smoke here.',hu:'Itt nem szabad dohányozni.',why:{en:'after a modal verb: werden',hu:'módbeli ige után: werden'}}
],
truefalse:[
{de:'Auf dem ersten Schild steht, dass man nicht hupen soll.',ok:true,en:'The first sign says that you shouldn’t honk.',hu:'Az első táblán az áll, hogy ne dudáljanak.'},
{de:'Die Leute ärgern sich über das zweite Schild.',ok:false,en:'People are annoyed about the second sign.',hu:'Az emberek bosszankodnak a második táblán.',why:{en:'They laugh and then greet the tree.',hu:'Nevetnek, aztán köszönnek a fának.'}},
{de:'Das Ordnungsamt möchte, dass die Schilder bleiben.',ok:false,en:'The office wants the signs to stay.',hu:'A hivatal azt szeretné, hogy maradjanak a táblák.',why:{en:'They must go by Monday.',hu:'Hétfőig el kell tűnniük.'}},
{de:'An Herrn Krauses Ärmel ist blaue Farbe.',ok:true,en:'There’s blue paint on Mr Krause’s sleeve.',hu:'Krause úr ruhaujján kék festék van.'},
{de:'Nora erwischt ihn in der Nacht.',ok:true,en:'Nora catches him at night.',hu:'Nora éjszaka rajtakapja.'},
{de:'Herr Krause stellt die Schilder auf, um Geld zu verdienen.',ok:false,en:'Mr Krause puts up the signs to earn money.',hu:'Krause úr pénzért állítja fel a táblákat.',why:{en:'He wants signs that make people happy.',hu:'Olyan táblákat akar, amelyeknek örülnek az emberek.'}},
{de:'Solange der Antrag geprüft wird, dürfen die Schilder bleiben.',ok:true,en:'As long as the application is being checked, the signs may stay.',hu:'Amíg a kérelmet vizsgálják, a táblák maradhatnak.'},
{de:'Der Antrag war nach einer Woche fertig geprüft.',ok:false,en:'The application had been checked after a week.',hu:'A kérelem vizsgálata egy hét alatt kész lett.',why:{en:'It can still take years.',hu:'Még évekig tarthat.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to stick to the rules',hu:'betartani a szabályokat',de:'sich an die Regeln ___',a:'halten'},
{en:'to turn to a colleague',hu:'egy kolléganőhöz fordulni',de:'sich an eine Kollegin ___',a:'wenden'},
{en:'to keep things tidy',hu:'rendet tartani',de:'für Ordnung ___',a:'sorgen'},
{en:'to take a number',hu:'sorszámot húzni',de:'eine Nummer ___',a:'ziehen'},
{en:'to greet the neighbours in a friendly way',hu:'barátságosan köszönni a szomszédoknak',de:'die Nachbarn freundlich ___',a:'grüßen'},
{en:'to put up a sign',hu:'felállítani egy táblát',de:'ein Schild ___',a:'aufstellen',ok:['entfernen','malen']},
{en:'to remove a stain',hu:'eltávolítani egy foltot',de:'einen Fleck ___',a:'entfernen'},
{en:'to make an application',hu:'kérelmet benyújtani',de:'einen Antrag ___',a:'stellen',ok:['abgeben','schreiben','prüfen']},
{en:'to drop the cup in fright',hu:'ijedtében elejteni a csészét',de:'vor Schreck die Tasse fallen ___',a:'lassen'},
{en:'to ask the way',hu:'érdeklődni az út felől',de:'sich nach dem Weg ___',a:'erkundigen'}
],
gaps:[
{en:'A little bird is sitting on the roof, singing.',hu:'A tetőn egy kis madár ül és énekel.',de:'Auf dem Dach sitzt ein kleiner ___ und singt.',a:'Vogel'},
{en:'When driving, both hands belong on the steering wheel.',hu:'Vezetés közben mindkét kéz a kormányon legyen.',de:'Beim Fahren gehören beide Hände ans ___.',a:'Lenkrad'},
{en:'You’ve got a stain on your shirt. Is that ketchup?',hu:'Folt van az ingeden. Ketchup?',de:'Du hast einen ___ auf dem Hemd. Ist das Ketchup?',a:'Fleck'},
{en:'He’s even wearing a tie for the wedding.',hu:'Az esküvőre még nyakkendőt is vesz. (férfi)',de:'Zur Hochzeit trägt er sogar eine ___.',a:'Krawatte'},
{en:'Please make a copy of your passport. (polite)',hu:'Kérem, készítsen másolatot az útleveléről.',de:'Machen Sie bitte eine ___ von Ihrem Pass.',a:'Kopie'},
{en:'In autumn one leaf after another falls from the tree.',hu:'Ősszel egyik levél a másik után hullik le a fáról.',de:'Im Herbst fällt ein ___ nach dem anderen vom Baum.',a:'Blatt'},
{en:'Smoking is forbidden here, please go outside. (polite)',hu:'Itt tilos dohányozni, kérem, menjen ki.',de:'Rauchen ist hier ___, bitte gehen Sie nach draußen.',a:'verboten'},
{en:'Is parking allowed here? – Yes, until eight.',hu:'Szabad itt parkolni? – Igen, nyolcig.',de:'Ist es ___, hier zu parken? – Ja, bis acht Uhr.',a:'erlaubt',ok:['möglich']},
{en:'My brother is loud; I, on the other hand, am very quiet.',hu:'A bátyám hangos, én viszont nagyon csendes vagyok.',de:'Mein Bruder ist laut, ich ___ bin sehr ruhig.',a:'dagegen',ok:['jedoch','aber']},
{en:'The boy looks very serious. Has something happened?',hu:'A fiú nagyon komolyan néz. Történt valami?',de:'Der Junge schaut sehr ___. Ist etwas passiert?',a:'ernst'},
{en:'The bicycle has a trailer for the children.',hu:'A kerékpárnak van egy utánfutója a gyerekeknek.',de:'Das Fahrrad hat einen ___ für die Kinder.',a:'Anhänger'},
{en:'That gave me quite a fright!',hu:'Ezzel jól megijesztettél!',de:'Das hat mir einen großen ___ eingejagt!',a:'Schreck',ok:['Schrecken']}
],

/* ---------- Build ---------- */
build:[
{en:'There’s a lot of laughter in this office.',hu:'Ebben az irodában sokat nevetnek.',de:'In diesem Büro wird viel gelacht.',ok:['Viel wird in diesem Büro gelacht.']},
{en:'The cake was baked by my grandma.',hu:'A süteményt a nagymamám sütötte.',de:'Der Kuchen wurde von meiner Oma gebacken.',ok:['Von meiner Oma wurde der Kuchen gebacken.']},
{en:'The form has to be handed in by Friday.',hu:'Az űrlapot péntekig le kell adni.',de:'Das Formular muss bis Freitag abgegeben werden.',ok:['Bis Freitag muss das Formular abgegeben werden.']},
{en:'I’m having my hair cut tomorrow.',hu:'Holnap levágatom a hajamat.',de:'Ich lasse mir morgen die Haare schneiden.',ok:['Morgen lasse ich mir die Haare schneiden.']},
{en:'As long as it’s raining, we’re staying under the lime tree.',hu:'Amíg esik, a hársfa alatt maradunk.',de:'Solange es regnet, bleiben wir unter der Linde.',ok:['Wir bleiben unter der Linde, solange es regnet.']},
{en:'Please wait here until it’s your turn.',hu:'Kérlek, várj itt, amíg sorra nem kerülsz.',de:'Bitte warte hier, bis du an der Reihe bist.'},
{en:'Everybody protested against the new sign.',hu:'Mindenki tiltakozott az új tábla ellen.',de:'Alle haben gegen das neue Schild protestiert.'},
{en:'She asked about the next train.',hu:'A következő vonat felől érdeklődött. (nő)',de:'Sie erkundigte sich nach dem nächsten Zug.'},
{en:'Who’s taking care of the food today?',hu:'Ma ki gondoskodik az ételről?',de:'Wer sorgt heute für das Essen?'},
{en:'Unfortunately you mustn’t take photos here.',hu:'Itt sajnos nem szabad fényképezni.',de:'Hier darf leider nicht fotografiert werden.',ok:['Leider darf hier nicht fotografiert werden.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Das Rathaus ___ 1901 gebaut.',options:['wird','wurde','hat','war'],a:1,en:'The town hall was built in 1901.',hu:'A városházát 1901-ben építették.',why:{en:'passive in the past: wurde',hu:'szenvedő múlt: wurde'}},
{de:'___ der Aufzug repariert wird, nehmen wir die Treppe.',options:['Bis','Solange','Sowie','Jedoch'],a:1,en:'As long as the lift is being repaired, we’ll take the stairs.',hu:'Amíg javítják a liftet, lépcsőn járunk.',why:{en:'during that whole time: solange',hu:'az egész idő alatt: solange'}},
{de:'Ich warte, ___ du fertig bist.',options:['solange','während','bis','sowie'],a:2,en:'I’ll wait until you’re ready.',hu:'Megvárom, amíg elkészülsz.',why:{en:'up to that moment: bis',hu:'addig a pillanatig: bis'}},
{de:'Mitbringen: Stift, Papier ___ gute Laune.',options:['jedoch','dagegen','solange','sowie'],a:3,en:'Please bring: pen, paper and also a good mood.',hu:'Kérjük, hozzon: tollat, papírt, valamint jókedvet.',why:{en:'a formal und in a list: sowie',hu:'hivatalos „és” felsorolásban: sowie'}},
{de:'Das Hotel ist schön, ___ sehr teuer.',options:['jedoch','sowie','solange','bis'],a:0,en:'The hotel is nice, but very expensive.',hu:'A szálloda szép, azonban nagyon drága.',why:{en:'a formal aber: jedoch',hu:'hivatalos „de”: jedoch'}},
{de:'Ich ___ mein Handy reparieren.',options:['lasse','werde','wurde','muss lassen'],a:0,en:'I’m having my phone repaired.',hu:'Megjavíttatom a telefonomat.',why:{en:'somebody else does it: lassen',hu:'más csinálja meg: lassen'}},
{de:'Die Rechnung muss noch ___.',options:['bezahlen','bezahlt','bezahlt werden','werden bezahlt'],a:2,en:'The bill still has to be paid.',hu:'A számlát még ki kell fizetni.',why:{en:'modal verb … Partizip II + werden',hu:'módbeli ige … Partizip II + werden'}},
{de:'Der Süden stimmte dafür, der Norden ___.',options:['jedoch','dagegen','sowie','bis'],a:1,en:'The south voted for it, the north against it.',hu:'A dél mellette szavazott, az észak ellene.',why:{en:'against it: dagegen',hu:'ellene: dagegen'}}
],
connect:[
{x:'Das Schild hängt hier.',y:'Niemand hupt.',use:'solange',de:'Solange das Schild hier hängt, hupt niemand.',ok:['Niemand hupt, solange das Schild hier hängt.'],en:'As long as the sign is hanging here, nobody honks.',hu:'Amíg itt lóg a tábla, senki sem dudál.'},
{x:'Wir warten.',y:'Die Ampel wird grün.',use:'bis',de:'Wir warten, bis die Ampel grün wird.',en:'We’re waiting until the traffic light turns green.',hu:'Várunk, amíg zöld nem lesz a lámpa.'},
{x:'Er wollte pünktlich sein.',y:'Der Bus kam nicht.',use:'jedoch',de:'Er wollte pünktlich sein, jedoch kam der Bus nicht.',ok:['Er wollte pünktlich sein, der Bus kam jedoch nicht.','Er wollte pünktlich sein. Der Bus kam jedoch nicht.','Er wollte pünktlich sein. Jedoch kam der Bus nicht.'],en:'He wanted to be on time, but the bus didn’t come.',hu:'Pontos akart lenni, azonban nem jött a busz. (férfi)'},
{x:'Mein Hund liebt den Regen.',y:'Meine Katze hasst ihn.',use:'dagegen',de:'Mein Hund liebt den Regen, meine Katze dagegen hasst ihn.',ok:['Mein Hund liebt den Regen, meine Katze hasst ihn dagegen.','Mein Hund liebt den Regen. Meine Katze dagegen hasst ihn.','Mein Hund liebt den Regen, dagegen hasst ihn meine Katze.'],en:'My dog loves the rain; my cat, on the other hand, hates it.',hu:'A kutyám imádja az esőt, a macskám viszont utálja.'},
{x:'Wir brauchen Stühle.',y:'Wir brauchen auch einen Tisch.',use:'sowie',de:'Wir brauchen Stühle sowie einen Tisch.',en:'We need chairs as well as a table.',hu:'Székekre, valamint egy asztalra van szükségünk.'},
{x:'Du hast Fieber.',y:'Du bleibst im Bett.',use:'solange',de:'Solange du Fieber hast, bleibst du im Bett.',ok:['Du bleibst im Bett, solange du Fieber hast.'],en:'As long as you have a temperature, you’re staying in bed.',hu:'Amíg lázas vagy, ágyban maradsz.'},
{x:'Bleib sitzen.',y:'Deine Nummer wird aufgerufen.',use:'bis',de:'Bleib sitzen, bis deine Nummer aufgerufen wird.',en:'Stay seated until your number is called.',hu:'Maradj ülve, amíg a számodat nem szólítják.'},
{x:'Die Idee war gut.',y:'Niemand stimmte dafür.',use:'jedoch',de:'Die Idee war gut, jedoch stimmte niemand dafür.',ok:['Die Idee war gut, niemand stimmte jedoch dafür.','Die Idee war gut. Jedoch stimmte niemand dafür.','Die Idee war gut, es stimmte jedoch niemand dafür.'],en:'The idea was good, but nobody voted for it.',hu:'Az ötlet jó volt, azonban senki sem szavazott rá.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'German is spoken here.',hu:'Itt németül beszélnek.',de:'Hier wird Deutsch gesprochen.',ok:['Hier spricht man Deutsch.']},
{en:'The house was built in 1920.',hu:'A házat 1920-ban építették.',de:'Das Haus wurde 1920 gebaut.',ok:['Das Haus [wurde/ist] 1920 gebaut [/worden].','Man hat das Haus 1920 gebaut.']},
{en:'This has to be done today.',hu:'Ezt ma meg kell csinálni.',de:'Das muss heute gemacht werden.',ok:['[Das/Dies/Es] muss heute [gemacht/erledigt] werden.','Heute muss das gemacht werden.','Das muss man heute machen.']},
{en:'You mustn’t park here.',hu:'Itt nem szabad parkolni.',de:'Hier darf nicht geparkt werden.',ok:['Hier darf man nicht parken.']},
{en:'I’m having my car repaired.',hu:'Megjavíttatom az autómat.',de:'Ich lasse mein Auto reparieren.'},
{en:'Leave me alone!',hu:'Hagyj békén!',de:'Lass mich in Ruhe!',ok:['[Lass/Lasst] mich [bitte/] in Ruhe!']},
{en:'I won’t put up with that!',hu:'Ezt nem tűröm el!',de:'Das lasse ich mir nicht gefallen!',ok:['Ich lasse mir das nicht gefallen!']},
{en:'Wait until I come back!',hu:'Várj, amíg visszajövök!',de:'Warte, bis ich zurückkomme!',ok:['Warte, bis ich [zurückkomme/zurück bin/wiederkomme]!']},
{en:'I’d like to ask about the price.',hu:'Az ár felől szeretnék érdeklődni.',de:'Ich möchte mich nach dem Preis erkundigen.',ok:['Ich möchte nach dem Preis fragen.','Ich würde mich gern nach dem Preis erkundigen.']},
{en:'We stick to the rules.',hu:'Betartjuk a szabályokat.',de:'Wir halten uns an die Regeln.'},
{en:'As long as you’re here, I’m happy.',hu:'Amíg itt vagy, boldog vagyok.',de:'Solange du hier bist, bin ich glücklich.',ok:['Ich bin glücklich, solange du [hier/da] bist.','Solange du da bist, bin ich glücklich.']},
{en:'My phone was stolen yesterday.',hu:'Tegnap ellopták a telefonomat.',de:'Mein Handy wurde gestern gestohlen.',ok:['Gestern wurde mein [Handy/Telefon] gestohlen.','Mein Telefon wurde gestern gestohlen.','Mir wurde gestern das Handy gestohlen.']}
],
fromStory:[
{en:'At last the town is doing something for us!',hu:'Végre tesz értünk valamit a város!',de:'Endlich tut die Stadt etwas für uns!'},
{en:'They must be removed by Monday.',hu:'Hétfőig el kell távolítani őket.',de:'Sie müssen bis Montag entfernt werden.'},
{en:'First an application has to be written.',hu:'Először kérelmet kell írni.',de:'Zuerst muss ein Antrag geschrieben werden.'},
{en:'Shall I hold the sign?',hu:'Tartsam a táblát?',de:'Soll ich das Schild halten?'},
{en:'Each one says what you’re not allowed to do.',hu:'Mindegyiken az áll, mit nem szabad.',de:'Auf jedem steht, was man nicht darf.'},
{en:'As long as it’s being checked, everything stays as it is.',hu:'Amíg vizsgálják, minden marad, ahogy van.',de:'Solange er geprüft wird, bleibt alles, wie es ist.'}
],

/* ---------- Talk ---------- */
talk:{de:'Welche Regel würdest du in deiner Straße oder Stadt einführen?',en:'Which rule would you introduce in your street or town?',hu:'Milyen szabályt vezetnél be az utcádban vagy a városodban?',
steps:[
{name:{en:'The rule',hu:'A szabály'},say:['Bei uns sollte … ge… werden.','In meiner Straße darf nicht mehr …']},
{name:{en:'Why',hu:'Miért'},say:['Im Moment wird …','Das sorgt für …']},
{name:{en:'How it works',hu:'Hogyan működik'},say:['Zuerst muss … aufgestellt werden.','Wer sich nicht daran hält, …']},
{name:{en:'The other side',hu:'A másik oldal'},say:['Manche würden dagegen protestieren, jedoch …','Solange …, …']}],
words:['es wird ge…','muss … werden','solange','bis','jedoch','dagegen','lassen','sich halten an','sorgen für','verboten','erlaubt'],
model:'In meiner Straße sollte jeden Sonntag zusammen gefrühstückt werden, und zwar draußen. Im Moment kennen wir uns kaum. Es wird kurz gegrüßt, dann verschwinden alle hinter ihren Türen. Meine Regel wäre einfach: Von neun bis elf dürfen hier keine Autos fahren. Zuerst müssen Tische aufgestellt werden, und jeder bringt etwas mit. Wer sich nicht daran hält, muss danach abspülen. Natürlich würden einige Autofahrer dagegen protestieren. Solange sie aber Kaffee bekommen, wird sicher nicht lange diskutiert. Mein Nachbar, der sonst immer hupt, backt nämlich sehr guten Kuchen. Er weiß nur nicht, wem er ihn geben soll. Im Winter ist es schwieriger, jedoch nicht unmöglich, denn Suppe wärmt. Ich glaube, dass so ein Frühstück für mehr gute Laune sorgen würde als jedes neue Schild.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'A loudspeaker in the town park on Sunday.',hu:'Hangosbemondó a városi parkban vasárnap.'},lines:[
{who:'Durchsage',de:'Liebe Besucher, herzlich willkommen im Stadtpark! Heute darf auf der großen Wiese gegrillt werden, jedoch nur bis zwanzig Uhr. Bitte lassen Sie keinen Müll liegen.',en:'Dear visitors, a warm welcome to the town park! Today barbecues are allowed on the big lawn, but only until eight o’clock. Please don’t leave any rubbish behind. (polite)',hu:'Kedves látogatók, szeretettel üdvözöljük a városi parkban! Ma a nagy réten szabad grillezni, azonban csak húsz óráig. Kérjük, ne hagyjanak szemetet.'},
{who:'Durchsage',de:'Hunde müssen an der Leine geführt werden. Das gilt auch für den braunen Hund, der gerade mit einer Wurst zum See läuft.',en:'Dogs must be kept on a lead. That also goes for the brown dog that’s just running to the lake with a sausage.',hu:'A kutyákat pórázon kell vezetni. Ez arra a barna kutyára is vonatkozik, amelyik épp egy kolbásszal fut a tó felé.'},
{who:'Durchsage',de:'Außerdem wurde am Spielplatz ein kleiner Junge gefunden. Er heißt Matti und lässt seinen Eltern sagen, dass es ihm gut geht. Er sitzt bei uns am Eingang und isst schon das dritte Eis.',en:'Also, a little boy was found at the playground. His name is Matti, and he sends word to his parents that he’s fine. He’s sitting with us at the entrance, eating his third ice cream.',hu:'Ezenkívül a játszótéren találtak egy kisfiút. Mattinak hívják, és azt üzeni a szüleinek, hogy jól van. Nálunk ül a bejáratnál, és már a harmadik fagyit eszi.'}],
questions:[
{q:'Bis wann darf man grillen?',en:'Until when are you allowed to barbecue?',hu:'Meddig szabad grillezni?',options:['Bis achtzehn Uhr','Bis zwanzig Uhr','Den ganzen Abend'],a:1},
{q:'Was hat der braune Hund?',en:'What does the brown dog have?',hu:'Mi van a barna kutyánál?',options:['Eine Wurst','Ein Eis','Einen Ball'],a:0},
{q:'Wo ist Matti jetzt?',en:'Where is Matti now?',hu:'Hol van most Matti?',options:['Am Spielplatz','Am See','Am Eingang'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'An office calls back.',hu:'Egy hivatal visszahív valakit.'},lines:[
{who:'Frau Seidel',de:'Guten Tag, Herr Omar, hier spricht Seidel vom Bürgeramt. Sie haben sich nach Ihrem neuen Pass erkundigt. Er wurde gestern geliefert und kann ab sofort abgeholt werden.',en:'Hello, Mr Omar, this is Seidel from the citizens’ office. You asked about your new passport. It was delivered yesterday and can be picked up from now on. (polite)',hu:'Jó napot, Omar úr, itt Seidel az okmányirodából. Az új útlevele felől érdeklődött. Tegnap megérkezett, és mostantól átvehető.'},
{who:'Frau Seidel',de:'Bitte bringen Sie den alten Pass sowie eine Bankkarte mit. Bei uns kann leider nicht bar bezahlt werden. Einen Termin brauchen Sie nicht, Sie ziehen einfach eine Nummer.',en:'Please bring the old passport as well as a bank card. Unfortunately you can’t pay in cash here. You don’t need an appointment, you simply take a number. (polite)',hu:'Kérem, hozza magával a régi útlevelét, valamint egy bankkártyát. Nálunk sajnos nem lehet készpénzzel fizetni. Időpont nem kell, egyszerűen húz egy sorszámot.'},
{who:'Frau Seidel',de:'Noch ein Tipp: Kommen Sie am besten am Mittwoch. Am Montag wird bei uns so viel gewartet, dass manche Leute ein Kissen mitbringen.',en:'One more tip: it’s best to come on Wednesday. On Mondays there’s so much waiting here that some people bring a cushion. (polite)',hu:'Még egy tipp: a legjobb szerdán jönni. Hétfőn annyit kell nálunk várni, hogy egyesek párnát hoznak.'}],
questions:[
{q:'Was ist mit dem Pass?',en:'What about the passport?',hu:'Mi van az útlevéllel?',options:['Er kann abgeholt werden.','Er wird noch geprüft.','Er ist verloren gegangen.'],a:0},
{q:'Wie muss Herr Omar bezahlen?',en:'How does Mr Omar have to pay?',hu:'Hogyan kell Omar úrnak fizetnie?',options:['Bar','Gar nicht','Mit Karte'],a:2},
{q:'Warum soll er nicht am Montag kommen?',en:'Why should he not come on Monday?',hu:'Miért ne hétfőn menjen?',options:['Weil geschlossen ist','Weil man lange wartet','Weil Frau Seidel nicht da ist'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'A driver and a woman from the public order office.',hu:'Egy autós és a rendészeti hivatal egyik munkatársa.'},lines:[
{who:'Fahrer',de:'Entschuldigung! Warum wird mein Auto fotografiert?',en:'Excuse me! Why is my car being photographed?',hu:'Elnézést! Miért fényképezik az autómat?'},
{who:'Beamtin',de:'Weil es vor einer Einfahrt steht. Parken ist hier verboten, auch für fünf Minuten.',en:'Because it’s standing in front of a driveway. Parking is forbidden here, even for five minutes.',hu:'Mert egy behajtó előtt áll. Itt tilos parkolni, öt percre is.'},
{who:'Fahrer',de:'Aber es ist meine eigene Einfahrt!',en:'But it’s my own driveway!',hu:'De ez a saját behajtóm!'},
{who:'Beamtin',de:'Das kann jeder sagen. Das muss geprüft werden.',en:'Anybody can say that. It has to be checked.',hu:'Ezt bárki mondhatja. Ezt ellenőrizni kell.'},
{who:'Fahrer',de:'Gern. Klingeln Sie doch. Meine Mutter sitzt am Fenster und winkt.',en:'By all means. Ring the bell. My mother’s sitting at the window, waving. (polite)',hu:'Tessék. Csöngessen be. Az anyám az ablaknál ül és integet. (magázva)'},
{who:'Beamtin',de:'Sie winkt nicht. Sie zeigt auf Ihr Auto und ruft: „Endlich tut jemand etwas!“',en:'She isn’t waving. She’s pointing at your car and shouting: “At last somebody’s doing something!” (polite)',hu:'Nem integet. Az Ön autójára mutat, és azt kiáltja: „Végre valaki tesz valamit!”'},
{who:'Fahrer',de:'Also gut. Ich fahre ihn weg, bevor sie herunterkommt.',en:'All right then. I’ll drive it away before she comes down.',hu:'Na jó. Elviszem, mielőtt lejön.'}],
questions:[
{q:'Was macht die Frau vom Amt?',en:'What is the woman from the office doing?',hu:'Mit csinál a hivatal munkatársa?',options:['Sie fotografiert das Auto.','Sie klingelt an der Tür.','Sie parkt vor der Einfahrt.'],a:0},
{q:'Wem gehört die Einfahrt?',en:'Who owns the driveway?',hu:'Kié a behajtó?',options:['Der Stadt','Dem Fahrer','Der Beamtin'],a:1},
{q:'Was findet die Mutter?',en:'What does the mother think?',hu:'Mit gondol az anya?',options:['Das Auto muss weg.','Die Beamtin ist gemein.','Ihr Sohn hat recht.'],a:0}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A strange story from a small town.',hu:'Furcsa történet egy kisvárosból.'},lines:[
{who:'Sprecherin',de:'In Niederbach wurde gestern über eine wichtige Frage abgestimmt: Sollen die Kirchenglocken nachts weiter läuten? Seit Monaten wurde darüber diskutiert und gestritten.',en:'In Niederbach there was a vote yesterday on an important question: should the church bells go on ringing at night? For months it had been discussed and argued about.',hu:'Niederbachban tegnap egy fontos kérdésről szavaztak: szóljanak-e továbbra is éjszaka a templomi harangok? Hónapok óta vitatkoztak és veszekedtek róla.'},
{who:'Sprecherin',de:'Die eine Hälfte der Stadt kämpfte für den Schlaf, die andere dagegen für die Tradition. Am Ende stimmten genau vierhundert Menschen dafür und vierhundert dagegen.',en:'One half of the town fought for sleep, the other half for tradition. In the end exactly four hundred people voted for it and four hundred against.',hu:'A város egyik fele az alvásért harcolt, a másik viszont a hagyományért. A végén pontosan négyszázan szavaztak mellette, és négyszázan ellene.'},
{who:'Sprecherin',de:'Nun wurde eine Lösung gefunden: Die Glocken läuten weiter, jedoch nur noch in geraden Wochen. Der Pfarrer selbst hat nicht gewählt. Er lässt sich von den Glocken nicht stören, denn er schläft seit Jahren mit Ohrstöpseln.',en:'Now a solution has been found: the bells will go on ringing, but only every second week. The priest himself didn’t vote. He doesn’t let the bells disturb him, because he’s been sleeping with earplugs for years.',hu:'Most találtak megoldást: a harangok tovább szólnak, azonban csak a páros heteken. A pap maga nem szavazott. Őt nem zavarják a harangok, mert évek óta füldugóval alszik.'}],
questions:[
{q:'Worüber wurde abgestimmt?',en:'What was voted on?',hu:'Miről szavaztak?',options:['Über eine neue Kirche','Über die Glocken in der Nacht','Über den Pfarrer'],a:1},
{q:'Wie ging die Abstimmung aus?',en:'How did the vote end?',hu:'Mi lett a szavazás eredménye?',options:['Alle waren dafür.','Die meisten waren dagegen.','Beide Seiten hatten gleich viele Stimmen.'],a:2},
{q:'Was ist mit dem Pfarrer?',en:'What about the priest?',hu:'Mi van a pappal?',options:['Er hört die Glocken nicht.','Er wollte die Glocken verkaufen.','Er hat dagegen gestimmt.'],a:0}]}
],
dictation:[
{de:'In diesem Park darf laut gesungen werden.',en:'You’re allowed to sing loudly in this park.',hu:'Ebben a parkban szabad hangosan énekelni.'},
{de:'Der alte Baum wurde gestern leider entfernt.',en:'Unfortunately the old tree was removed yesterday.',hu:'Az öreg fát tegnap sajnos eltávolították.'},
{de:'Ich lasse meine Schuhe nie im Flur stehen.',en:'I never leave my shoes in the hall.',hu:'Sosem hagyom a cipőmet az előszobában.'},
{de:'Bitte wenden Sie sich an den Herrn mit dem Hut.',en:'Please speak to the gentleman with the hat. (polite)',hu:'Kérem, forduljon a kalapos úrhoz.'},
{de:'Solange niemand protestiert, bleibt alles erlaubt.',en:'As long as nobody protests, everything stays allowed.',hu:'Amíg senki sem tiltakozik, minden megengedett marad.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Invent three signs for your house or your street, and explain one of them.',hu:'Találj ki három táblát a házadba vagy az utcádba, és magyarázd el az egyiket.'},words:['verboten','erlaubt','grüßen','betreten','sich halten an','ernst'],model:'Im Treppenhaus: „Hier wird gegrüßt. Singen erlaubt.“ An der Tür meiner Schwester: „Betreten ohne Schokolade verboten.“ In der Küche: „Wer den letzten Kaffee trinkt, muss neuen kochen.“ Das dritte Schild ist besonders wichtig, denn bei uns wird sehr viel Kaffee getrunken. Mein Bruder hält sich nie an die Regel. Er sagt mit ernstem Gesicht: „Ich habe nur den vorletzten getrunken.“ Leider glaubt ihm das niemand mehr.'},
{task:{en:'Write to an office: something in your street has to be repaired or removed.',hu:'Írj egy hivatalnak: valamit meg kell javítani vagy el kell távolítani az utcádban.'},words:['das Ordnungsamt','sich wenden an','aufstellen','entfernen','jedoch','der Autofahrer'],model:'Sehr geehrte Damen und Herren vom Ordnungsamt, ich wende mich an Sie, weil vor unserer Schule ein Schild fehlt. Es wurde im Mai entfernt, jedoch nie wieder aufgestellt. Seitdem fahren die Autofahrer dort viel zu schnell. Gestern musste ein Kind zur Seite springen. Könnte bitte bald ein neues Schild aufgestellt werden? Wir Eltern helfen gern mit. Mit freundlichen Grüßen, Eva Brunner'},
{task:{en:'You want to save something in your town: a tree, a café, a pool. Win people over.',hu:'Meg akarsz menteni valamit a városodban: egy fát, egy kávézót, egy uszodát. Győzd meg az embereket.'},words:['kämpfen für','stimmen für','die Linde','protestieren gegen','sich gefallen lassen','der Vogel'],model:'Liebe Nachbarn, unsere alte Linde soll gefällt werden, damit drei Autos mehr parken können. Das lassen wir uns nicht gefallen! In diesem Baum wohnen mehr Vögel als Menschen in unserer Straße. Kommt am Samstag um zehn, um gegen den Plan zu protestieren! Am Montag wird im Rathaus abgestimmt. Wer für die Linde stimmt, bekommt von mir ein Glas Honig. Lasst uns zusammen für sie kämpfen!'}
]
});
