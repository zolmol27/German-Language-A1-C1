/* ==========================================================================
   Chapter 36, level B2: Was der Kunde wirklich gesagt hat (What the customer really said)
   Grammar: reported speech (er habe, sie sei, sie würden); reported questions
   and requests (ob, solle); according to (laut, zufolge, angeblich); verbs with
   a fixed preposition for customers.
   Listening: a complaint on the phone, a voicemail passed on, a radio report
   about rumours; dictation.
   Content only; the page is ch36.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch36',n:36,level:'B2',
title:'Was der Kunde wirklich gesagt hat',
titles:{en:'What the customer really said',hu:'Amit az ügyfél valójában mondott'},
blurb:{en:'A customer calls about one missing screw. By the time the news reaches the fourth floor, it is about a missing sister.',hu:'Egy ügyfél egy hiányzó csavar miatt telefonál. Mire a hír a negyedik emeletre ér, már egy hiányzó nővérről szól.'},
names:['Nora','Adele','Klara','Kranich','Emil','Novak','Yilmaz','Johanna','Bremen'],

/* ---------- Story ---------- */
pages:
[
["Um fünf nach neun rief ein Kunde aus Bremen an. „Der Schirm ist wunderbar“, sagte er. „Es fehlt nur eine Schraube. Könnten Sie mir eine schicken?“",
"Am Telefon saß Emil, der Praktikant. Es war sein erster Tag im Kundendienst. Er wollte mitschreiben, aber sein Stift war leer, also verließ er sich auf sein Gedächtnis.",
"Um zwanzig nach neun berichtete er Frau Novak, ein Herr aus Bremen habe angerufen. An seinem Schirm fehle etwas, er sei enttäuscht und bestehe auf einer schnellen Lösung.",
"„Er ist also wütend“, sagte Frau Novak. „Eigentlich klang er nett“, sagte Emil, aber da war sie schon im Treppenhaus.",
"Dort gab sie es an Herrn Yilmaz weiter. Laut Emil sei der Kunde außer sich, sagte sie. Er beklage sich über die ganze Firma und habe gefragt, ob man ihn für dumm halte. Jemand von oben solle sich persönlich bei ihm entschuldigen.",
"Herr Yilmaz klagte seit Tagen über den Lärm im Treppenhaus, und auch jetzt verstand er nur die Hälfte. In der Buchhaltung erzählte er, der Mann sei angeblich schon auf dem Weg hierher. Es fehle nämlich etwas sehr Wichtiges. Was genau, wisse er nicht, aber es fange mit „Sch“ an.",
"„Mit Sch?“, fragte der Buchhalter. „Schirme?“",
"„Nein, die haben wir ja. Es fehlt.“",
"Der Buchhalter dachte nach. Er verwies auf das alte Schild über der Tür: „Kranich & Töchter“. In diesem Haus gab es außer Schirmen nur eines, was wichtig war und mit „Sch“ anfing. Er nahm die Treppe, drei Stufen auf einmal."],
["„Ein Mann aus Bremen kommt!“, rief er im vierten Stock, völlig außer Atem. Der Mann erkundige sich nach einer Schwester, die fehle.",
"Adele wurde blass. Klara setzte sich.",
"„Woher weiß er das?“, flüsterte sie.",
"Man hörte nur noch die Uhr. Schließlich erklärte Adele, sie seien ursprünglich zu dritt gewesen. Johanna, die Jüngste, sei vor zwanzig Jahren im Streit gegangen, wegen eines Taschenschirms. Seitdem habe hier niemand mehr ihren Namen ausgesprochen. „Auf dem Schild steht Töchter“, sagte sie. „Wie viele, steht da nicht.“",
"Nora zweifelte nicht an der Geschichte, aber sie zweifelte an dem Mann aus Bremen. „Inwiefern hat er etwas mit Ihrer Schwester zu tun?“, fragte sie. „Ich frage ihn lieber direkt.“",
"Sie rief an, stellte drei Fragen und schrieb mit. Dann wiederholte sie, was sie verstanden hatte, und wartete, bis er Ja sagte.",
"„Und?“, fragte Adele.",
"„Es ist eine Schraube“, sagte Nora. „Vier Millimeter. Er bedankt sich schon jetzt bei uns. Hinsichtlich der Schwester konnte er mir leider nicht weiterhelfen.“",
"Alle lachten, Klara am kürzesten.",
"Die Schraube ging noch am Vormittag zur Post. Emil entschuldigte sich bei allen und bekam einen Stift geschenkt, der schrieb. Dem Buchhalter zufolge war es ohnehin nur ein kleines Missverständnis.",
"Als Nora am Abend ihre Jacke holte, brannte im vierten Stock noch Licht. Klara saß am Telefon. Vor ihr lag ein Zettel mit einer sehr langen Nummer.",
"„Ich bin es, Klara“, sagte sie. „Nein, es ist nichts passiert.“ Sie machte eine Pause. „Hier fehlt etwas. Es fängt mit Sch an.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Kunde":["customer","ügyfél"],"Bremen":["Bremen (city)","Bréma (város)"],"Schirm":["umbrella","ernyő"],"wunderbar":["wonderful","csodálatos"],"fehlt":["is missing","hiányzik"],"Schraube":["screw","csavar"],"schicken":["send","küldeni"],"Emil":["Emil","Emil"],"Praktikant":["intern","gyakornok"],"Kundendienst":["customer service","ügyfélszolgálat"],
"mitschreiben":["write it down (while listening)","jegyzetelni"],"Stift":["pen","toll"],"verließ":["(sich verlassen auf) relied on","(sich verlassen auf) hagyatkozott"],"Gedächtnis":["memory","emlékezet"],"berichtete":["reported","beszámolt"],"Novak":["Novak (surname)","Novak (vezetéknév)"],"angerufen":["called","telefonált"],"fehle":["(reported:) is missing","(függő beszéd:) hiányzik"],"sei":["(reported:) is","(függő beszéd:) van, … volt"],"enttäuscht":["disappointed","csalódott"],
"bestehe":["(bestehen auf; reported:) insists on","(bestehen auf; függő beszéd:) ragaszkodik hozzá"],"schnellen":["quick","gyors"],"Lösung":["solution","megoldás"],"wütend":["furious, angry","dühös"],"klang":["sounded","hangzott"],"nett":["nice","kedves"],"Treppenhaus":["stairwell","lépcsőház"],"Yilmaz":["Yilmaz (surname)","Yilmaz (vezetéknév)"],"außer":["(außer sich) beside himself; except for","(außer sich) magánkívül; kivéve"],"beklage":["(sich beklagen über; reported:) complains about","(sich beklagen über; függő beszéd:) panaszkodik"],
"dumm":["stupid","buta"],"halte":["(halten für; reported:) consider to be","(halten für; függő beszéd:) tartja valaminek"],"solle":["(reported:) should","(függő beszéd:) -jon, -jen"],"persönlich":["in person, personally","személyesen"],"entschuldigen":["(sich entschuldigen bei) apologise to","(sich entschuldigen bei) bocsánatot kérni"],"klagte":["(klagen über) complained about","(klagen über) panaszkodott"],"Lärm":["noise","zaj, lárma"],"Hälfte":["half","fele"],"Buchhaltung":["accounting department","könyvelés"],"erzählte":["told","mesélte"],
"angeblich":["supposedly","állítólag"],"hierher":["here","ide"],"nämlich":["you see (gives the reason)","ugyanis"],"Wichtiges":["(something) important","fontos (dolog)"],"wisse":["(reported:) knows","(függő beszéd:) tudja"],"fange":["(anfangen; reported:) begins","(anfangen; függő beszéd:) kezdődik"],"Sch":["the letters Sch","az Sch betűk"],"Buchhalter":["accountant","könyvelő"],"Schirme":["umbrellas","esernyők"],"verwies":["(verweisen auf) referred, pointed to","(verweisen auf) utalt"],
"Schild":["sign","tábla"],"Kranich":["Kranich (surname; also: crane, the bird)","Kranich (vezetéknév; daru)"],"Töchter":["daughters","lányai"],"Schirmen":["umbrellas","esernyők"],"anfing":["began","kezdődött"],"Treppe":["stairs","lépcső"],"Stufen":["steps","lépcsőfokok"],"vierten":["fourth","negyedik"],"Stock":["floor","emelet"],"völlig":["completely","teljesen"],
"Atem":["(außer Atem) out of breath","(außer Atem) kifulladva"],"erkundige":["(sich erkundigen nach; reported:) is asking about","(sich erkundigen nach; függő beszéd:) érdeklődik"],"Schwester":["sister","nővér"],"Adele":["Adele","Adele"],"blass":["pale","sápadt"],"Klara":["Klara","Klara"],"flüsterte":["whispered","suttogta"],"erklärte":["explained","magyarázta"],"seien":["(reported:) are, had","(függő beszéd:) vannak, voltak"],"ursprünglich":["originally","eredetileg"],
"dritt":["(zu dritt) three of them","(zu dritt) hárman"],"Johanna":["Johanna","Johanna"],"Jüngste":["youngest","legfiatalabb"],"Streit":["quarrel","veszekedés"],"Taschenschirms":["(of a) folding umbrella","összecsukható esernyő"],"ausgesprochen":["pronounced, said","kimondta"],"Nora":["Nora","Nora"],"zweifelte":["(zweifeln an) doubted","(zweifeln an) kételkedett"],"Geschichte":["story","történet"],"inwiefern":["in what way","mennyiben"],
"tun":["(zu tun haben mit) have to do with","(zu tun haben mit) köze van hozzá"],"frage":["(nachfragen) ask, check","(nachfragen) rákérdezek"],"lieber":["rather","inkább"],"direkt":["directly","közvetlenül"],"wiederholte":["repeated","megismételte"],"wartete":["waited","várt"],"Millimeter":["millimetres","milliméter"],"bedankt":["(sich bedanken bei) thanks","(sich bedanken bei) megköszöni"],"hinsichtlich":["with regard to","valamit illetően"],"weiterhelfen":["help (any further)","továbbsegíteni"],
"kürzesten":["(am kürzesten) shortest","(am kürzesten) a legrövidebben"],"Vormittag":["morning","délelőtt"],"Post":["post","posta"],"entschuldigte":["(sich entschuldigen bei) apologised to","(sich entschuldigen bei) bocsánatot kért"],"bekam":["(bekam … geschenkt) was given","(bekam … geschenkt) kapott ajándékba"],"geschenkt":["(bekam … geschenkt) was given","(bekam … geschenkt) kapott ajándékba"],"zufolge":["according to","szerint"],"ohnehin":["anyway","úgyis, amúgy is"],"Missverständnis":["misunderstanding","félreértés"],"Jacke":["jacket","kabát"],
"holte":["fetched","elhozta"],"brannte":["(das Licht) was on","(das Licht) égett"],"Licht":["light","villany, fény"],"Zettel":["slip of paper","cédula"],"Nummer":["number","szám"],"passiert":["happened","történt"],"Pause":["pause","szünet"],"fängt":["(anfangen) begins","(anfangen) kezdődik"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'In the stairwell',hu:'A lépcsőházban'},words:[
{de:'die Schraube',en:'the screw',hu:'csavar'},
{de:'der Stift',en:'the pen, pencil',hu:'toll, ceruza'},
{de:'das Schild',en:'the sign',hu:'tábla'},
{de:'der Lärm',en:'the noise',hu:'zaj, lárma'},
{de:'die Stufe',en:'the step (of a staircase)',hu:'lépcsőfok',forms:['Stufen']},
{de:'der Stock',en:'the floor, storey',hu:'emelet',ok:['die Etage']},
{de:'das Licht',en:'the light',hu:'fény, villany'},
{de:'das Gedächtnis',en:'the memory (ability)',hu:'emlékezet, memória'}]},
{name:{en:'What is it about?',hu:'Miről van szó?'},words:[
{de:'die Lösung',en:'the solution',hu:'megoldás'},
{de:'die Hälfte',en:'the half',hu:'valaminek a fele'},
{de:'der Atem',en:'the breath',hu:'lélegzet',note:{en:'außer Atem sein: to be out of breath.',hu:'außer Atem sein: kifulladni.'}},
{de:'der Vormittag',en:'the morning (until noon)',hu:'délelőtt'},
{de:'die Schwester',en:'the sister',hu:'nővér, húg'},
{de:'die Tochter',en:'the daughter',hu:'valaki lánya',forms:['Töchter']},
{de:'der Streit',en:'the quarrel, argument',hu:'veszekedés'},
{de:'die Geschichte',en:'the story; history',hu:'történet; történelem'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'sich beklagen über',en:'to complain about (formally)',hu:'panaszt tenni valami miatt',c:'Akk',forms:['beklage sich','beklagt']},
{de:'bestehen auf',en:'to insist on',hu:'ragaszkodni valamihez',c:'Dat',forms:['bestehe','bestanden'],note:{en:'bestehen auf + Dativ: Ich bestehe auf einer Antwort.',hu:'bestehen auf + Dativ: Ich bestehe auf einer Antwort.'}},
{de:'verweisen auf',en:'to refer to, point to',hu:'utalni valamire',c:'Akk',forms:['verwies','verwiesen']},
{de:'sich erkundigen nach',en:'to enquire about',hu:'érdeklődni valami felől',c:'Dat',forms:['erkundige sich','erkundigt']},
{de:'zweifeln an',en:'to doubt',hu:'kételkedni valamiben',c:'Dat',forms:['zweifelte','zweifle','gezweifelt']},
{de:'sich entschuldigen bei',en:'to apologise to (somebody)',hu:'bocsánatot kérni valakitől',c:'Dat',forms:['entschuldigte sich','entschuldigt'],note:{en:'bei the person, für the thing: Ich entschuldige mich bei dir für den Lärm.',hu:'bei + a személy, für + a dolog: Ich entschuldige mich bei dir für den Lärm.'}},
{de:'sich bedanken bei',en:'to thank (somebody)',hu:'köszönetet mondani valakinek',c:'Dat',forms:['bedankt sich','bedankt'],note:{en:'bei the person, für the thing: Ich bedanke mich bei Ihnen für die Hilfe.',hu:'bei + a személy, für + a dolog: Ich bedanke mich bei Ihnen für die Hilfe.'}},
{de:'klagen über',en:'to complain, moan about',hu:'panaszkodni valamire',c:'Akk',forms:['klagte','geklagt']}]},
{name:{en:'Passing things on',hu:'Továbbadni'},words:[
{de:'berichten',en:'to report',hu:'beszámolni',forms:['berichtete','berichtet']},
{de:'mitschreiben',en:'to write down (while listening)',hu:'jegyzetelni',sep:'mit',forms:['mitschreiben','schrieb mit','mitgeschrieben']},
{de:'weitergeben',en:'to pass on',hu:'továbbadni',sep:'weiter',forms:['gab sie es','weitergegeben']},
{de:'fehlen',en:'to be missing',hu:'hiányozni',forms:['fehlt','fehle','gefehlt']},
{de:'flüstern',en:'to whisper',hu:'suttogni',forms:['flüsterte','geflüstert']},
{de:'aussprechen',en:'to pronounce, utter',hu:'kimondani',sep:'aus',forms:['ausgesprochen']},
{de:'weiterhelfen',en:'to help (somebody further)',hu:'továbbsegíteni',sep:'weiter',forms:['weiterhelfen','weitergeholfen']},
{de:'brennen',en:'to burn; to be on (light)',hu:'égni',forms:['brannte','gebrannt']}]},
{name:{en:'How people put it',hu:'Hogyan mondják'},words:[
{de:'laut',en:'according to (before the noun)',hu:'szerint (a főnév előtt)',note:{en:'laut + Dativ: laut dem Bericht (in writing also laut des Berichts). Names and headings go without an article: laut Emil, laut Bericht.',hu:'laut + Dativ: laut dem Bericht (írásban laut des Berichts is). Névnél névelő nélkül: laut Emil, laut Bericht.'}},
{de:'zufolge',en:'according to (after the noun)',hu:'szerint (a főnév után)',note:{en:'After the noun, with the Dativ: dem Bericht zufolge.',hu:'A főnév után áll, Dativval: dem Bericht zufolge.'}},
{de:'angeblich',en:'supposed(ly)',hu:'állítólag(os)'},
{de:'hinsichtlich',en:'with regard to',hu:'valamit illetően',ok:['bezüglich']},
{de:'inwiefern',en:'in what way, to what extent',hu:'mennyiben'},
{de:'enttäuscht',en:'disappointed',hu:'csalódott'},
{de:'wütend',en:'furious',hu:'dühös',ok:['zornig']},
{de:'persönlich',en:'personal(ly), in person',hu:'személyes(en)'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Reported speech: er habe, sie sei, sie würden',hu:'Függő beszéd: er habe, sie sei, sie würden'},
targets:['ein Herr aus Bremen habe angerufen','er sei enttäuscht','fehle etwas','sie seien ursprünglich zu dritt gewesen','habe hier niemand mehr ihren Namen ausgesprochen'],
text:{en:'The Konjunktiv I says: these are somebody else’s words, I only pass them on. Form: stem + -e: er habe, er komme, er wisse, er könne; only sein is special: er sei, sie seien. If the form looks like the normal present (sie haben), use the Konjunktiv II instead: sie hätten, sie würden kommen. Past: er habe angerufen, sie sei gegangen. When you talk, dass + normal form is fine; in the news and in minutes you need this.',hu:'A Konjunktiv I azt jelzi: ezek más szavai, én csak továbbadom. Alakja: szótő + -e: er habe, er komme, er wisse, er könne; csak a sein különleges: er sei, sie seien. Ha az alak olyan, mint a sima jelen (sie haben), akkor Konjunktiv II kell: sie hätten, sie würden kommen. Múlt: er habe angerufen, sie sei gegangen. Beszédben elég a dass + sima alak; hírekben és jegyzőkönyvben ez kell. Magyarul: azt mondta, hogy …; állítólag.'},
table:[['','er/sie sagt:','Er sagt, …'],['sein','„Ich *bin* krank.“','er *sei* krank.'],['haben','„Ich *habe* Zeit.“','er *habe* Zeit.'],['können','„Ich *kann* nicht kommen.“','er *könne* nicht kommen.'],['Vergangenheit','„Ich *habe* angerufen.“','er *habe* angerufen.'],['Plural (!)','„Wir *haben* Zeit.“','sie *hätten* Zeit.']],
examples:[{de:'Der Kunde sagt, er habe nichts bestellt.',en:'The customer says he hasn’t ordered anything.',hu:'Az ügyfél azt mondja, nem rendelt semmit.'},{de:'Die Chefin meinte, das sei kein Problem.',en:'The boss said that it wasn’t a problem.',hu:'A főnöknő azt mondta, ez nem gond.'},{de:'Sie sagen, sie hätten keine Rechnung bekommen.',en:'They say they haven’t received an invoice.',hu:'Azt mondják, nem kaptak számlát.'}],
drill:[{en:'He says he was informed too late.',hu:'Azt mondja, túl későn tájékoztatták. (férfi)',de:'Er sagt, er ___ zu spät informiert worden.',a:'sei'},
{en:'She claims she didn’t know anything.',hu:'Azt állítja, nem tudott semmiről. (nő)',de:'Sie behauptet, sie ___ nichts gewusst.',a:'habe',ok:['hätte']},
{en:'The minister explained that he couldn’t change it.',hu:'A miniszter kijelentette, hogy ezen nem tud változtatni.',de:'Der Minister erklärte, er ___ das nicht ändern.',a:'könne',ok:['könnte']},
{en:'The neighbours say they didn’t hear anything.',hu:'A szomszédok azt mondják, nem hallottak semmit.',de:'Die Nachbarn sagen, sie ___ nichts gehört.',a:'hätten',tip:{en:'haben would look like the normal present, so take hätten.',hu:'A haben a sima jelennel egyezne, ezért hätten.'}},
{en:'The email says the parcel is arriving tomorrow.',hu:'Az e-mail szerint a csomag holnap érkezik.',de:'In der Mail steht, das Paket ___ morgen an.',a:'komme',ok:['kommt','käme']}]},
{title:{en:'Reported questions and requests: ob, solle',hu:'Függő kérdés és kérés: ob, solle'},
targets:['habe gefragt, ob man ihn für dumm halte','Was genau, wisse er nicht','solle sich persönlich bei ihm entschuldigen'],
text:{en:'A yes/no question becomes ob: „Haben Sie Zeit?“ → Er fragt, ob ich Zeit habe. A question with a question word keeps it, and the verb goes to the end: Sie will wissen, wann die Lieferung kommt. A request or an order becomes sollen: „Rufen Sie mich an!“ → Er sagt, ich solle ihn anrufen. Watch the pronouns: Sie becomes ich, mich becomes ihn.',hu:'Az eldöntendő kérdésből ob lesz: „Haben Sie Zeit?“ → Er fragt, ob ich Zeit habe. A kérdőszavas kérdés megtartja a kérdőszót, az ige a végére kerül: Sie will wissen, wann die Lieferung kommt. Kérésből, parancsból sollen lesz: „Rufen Sie mich an!“ → Er sagt, ich solle ihn anrufen. Figyelj a névmásokra: a Sie-ből ich, a mich-ből ihn lesz.'},
table:[['','gesagt','weitergegeben'],['Frage ohne Fragewort','„Ist das richtig?“','Sie fragt, *ob* das richtig *ist*.'],['Frage mit Fragewort','„Wann kommt er?“','Sie fragt, *wann* er *kommt*.'],['Bitte','„Warten Sie bitte!“','Er sagt, ich *solle* warten.'],['Befehl im Alltag','„Komm sofort!“','Er sagt, ich *soll* sofort kommen.']],
examples:[{de:'Der Kunde möchte wissen, ob wir auch samstags liefern.',en:'The customer would like to know whether we also deliver on Saturdays.',hu:'Az ügyfél szeretné tudni, szombaton is szállítunk-e.'},{de:'Sie fragt, wer dafür zuständig ist.',en:'She’s asking who is responsible for that.',hu:'Azt kérdezi, ki felel ezért.'},{de:'Er bat darum, man solle ihn zurückrufen.',en:'He asked to be called back.',hu:'Azt kérte, hívják vissza.'}],
drill:[{en:'He’d like to know whether we still have tickets.',hu:'Szeretné tudni, van-e még jegyünk.',de:'Er möchte wissen, ___ wir noch Karten haben.',a:'ob'},
{en:'She’s asking when the technician is coming.',hu:'Azt kérdezi, mikor jön a szerelő.',de:'Sie fragt, wann der Techniker ___.',a:'kommt',ok:['komme']},
{en:'The doctor says I should sleep more.',hu:'Az orvosnő azt mondja, aludjak többet.',de:'Die Ärztin sagt, ich ___ mehr schlafen.',a:'solle',ok:['soll','sollte']},
{en:'Please ask him what it costs.',hu:'Kérdezd meg tőle, mennyibe kerül.',de:'Frag ihn bitte, ___ das kostet.',a:'was',ok:['wie viel','wieviel']},
{en:'Nobody knows whether that’s true.',hu:'Senki sem tudja, igaz-e.',de:'Niemand weiß, ob das wahr ___.',a:'ist',ok:['sei']}]},
{title:{en:'According to: laut, zufolge, angeblich',hu:'Valaki szerint: laut, zufolge, angeblich'},
targets:['Laut Emil sei der Kunde außer sich','angeblich schon auf dem Weg','Dem Buchhalter zufolge','Hinsichtlich der Schwester','Inwiefern hat er etwas'],
text:{en:'Three ways to name your source in a few words. laut stands before the noun, zufolge after it, both with the Dativ: laut dem Bericht, dem Bericht zufolge. They are neutral. angeblich adds doubt: Er ist angeblich krank (I’m not so sure). hinsichtlich + Genitiv names the subject in formal emails, inwiefern asks for details without attacking.',hu:'Három rövid mód a forrás megnevezésére. A laut a főnév előtt áll, a zufolge utána, mindkettő Dativval: laut dem Bericht, dem Bericht zufolge. Ezek semlegesek. Az angeblich kételyt is jelez: Er ist angeblich krank (nem vagyok benne biztos). A hinsichtlich + Genitiv a témát nevezi meg hivatalos e-mailben, az inwiefern támadás nélkül kér részleteket.'},
table:[['Wort','Platz und Fall','Beispiel'],['*laut*','vor dem Nomen + Dativ','*laut* dem Vertrag'],['*zufolge*','nach dem Nomen + Dativ','dem Vertrag *zufolge*'],['*angeblich*','Adverb, mit Zweifel','Er kommt *angeblich* morgen.'],['*hinsichtlich*','+ Genitiv, formell','*hinsichtlich* des Termins'],['*inwiefern*','fragt nach Details','*Inwiefern* stört Sie das?']],
examples:[{de:'Laut Wetterbericht scheint morgen die Sonne.',en:'According to the weather forecast the sun will shine tomorrow.',hu:'Az időjárás-jelentés szerint holnap süt a nap.'},{de:'Einer Studie zufolge schlafen wir zu wenig.',en:'According to a study we sleep too little.',hu:'Egy tanulmány szerint túl keveset alszunk.'},{de:'Er war angeblich den ganzen Tag im Büro.',en:'Supposedly he was at the office all day.',hu:'Állítólag egész nap az irodában volt.'}],
drill:[{en:'According to the timetable the bus comes at eight.',hu:'A menetrend szerint a busz nyolckor jön.',de:'___ Fahrplan kommt der Bus um acht.',a:'Laut'},
{en:'According to the police nobody was hurt.',hu:'A rendőrség szerint senki sem sérült meg.',de:'Der Polizei ___ wurde niemand verletzt.',a:'zufolge'},
{en:'Supposedly he’s forgotten everything, but I don’t believe him.',hu:'Állítólag mindent elfelejtett, de nem hiszek neki.',de:'___ hat er alles vergessen, aber ich glaube ihm nicht.',a:'Angeblich'},
{en:'In what way has your work changed? (polite)',hu:'Mennyiben változott meg a munkája?',de:'___ hat sich Ihre Arbeit verändert?',a:'Inwiefern',ok:['Wie','Inwieweit']},
{en:'With regard to the price we don’t agree yet.',hu:'Az árat illetően még nem jutottunk megegyezésre.',de:'Hinsichtlich ___ Preises sind wir noch nicht einig.',a:'des'}]},
{title:{en:'Verbs with a fixed preposition for customers',hu:'Vonzatos igék az ügyfelekhez'},
targets:['bestehe auf einer schnellen Lösung','beklage sich über die ganze Firma','sich persönlich bei ihm entschuldigen','klagte seit Tagen über den Lärm','verwies auf das alte Schild','erkundige sich nach einer Schwester','zweifelte nicht an der Geschichte','bedankt sich schon jetzt bei uns'],
text:{en:'sich entschuldigen and sich bedanken have two partners: bei the person, für the thing. bestehen auf takes the Dativ (auf einer Antwort), verweisen auf the Akkusativ (auf den Vertrag). sich beklagen is a real complaint, klagen über is moaning: Er klagt über Kopfschmerzen.',hu:'A sich entschuldigen és a sich bedanken két vonzattal áll: bei + a személy, für + a dolog. A bestehen auf Dativval áll (auf einer Antwort), a verweisen auf Akkusativval (auf den Vertrag). A sich beklagen valódi panasz, a klagen über inkább panaszkodás: Er klagt über Kopfschmerzen.'},
table:[['+ Dativ','','+ Akkusativ',''],['bestehen','*auf* einer Antwort','verweisen','*auf* den Vertrag'],['sich erkundigen','*nach* dem Preis','sich beklagen, klagen','*über* den Service'],['zweifeln','*an* der Geschichte','sich bedanken, sich entschuldigen','*für* die Hilfe, *für* den Fehler'],['sich bedanken, sich entschuldigen','*bei* der Kundin','','']],
examples:[{de:'Ich möchte mich bei Ihnen für die Verspätung entschuldigen.',en:'I’d like to apologise to you for the delay. (polite)',hu:'Szeretnék elnézést kérni Öntől a késésért.'},{de:'Sie besteht darauf, dass wir das Geld zurückzahlen.',en:'She insists that we pay the money back.',hu:'Ragaszkodik hozzá, hogy visszafizessük a pénzt. (nő)'},{de:'Er hat sich nach den Öffnungszeiten erkundigt.',en:'He enquired about the opening hours.',hu:'A nyitvatartásról érdeklődött. (férfi)'}],
drill:[{en:'Have you apologised to her?',hu:'Bocsánatot kértél tőle?',de:'Hast du dich ___ ihr entschuldigt?',a:'bei'},
{en:'I don’t doubt your honesty.',hu:'Nem kételkedem az őszinteségedben.',de:'Ich zweifle nicht ___ deiner Ehrlichkeit.',a:'an'},
{en:'The guest insists on a room with a balcony.',hu:'A vendég ragaszkodik egy erkélyes szobához.',de:'Der Gast besteht ___ einem Zimmer mit Balkon.',a:'auf'},
{en:'Many customers complain about the long waiting times.',hu:'Sok ügyfél panaszkodik a hosszú várakozás miatt.',de:'Viele Kunden beklagen sich ___ die langen Wartezeiten.',a:'über'},
{en:'Did you enquire about the price? (polite)',hu:'Érdeklődött az ár felől? (magázva)',de:'Haben Sie sich ___ dem Preis erkundigt?',a:'nach'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Passing on a message',hu:'Üzenetet továbbadni'},lines:[
{who:'Rosa',de:'Herr Ahmadi hat angerufen, als du in der Pause warst.',en:'Mr Ahmadi called while you were on your break.',hu:'Ahmadi úr telefonált, amíg szünetet tartottál.'},
{who:'Finn',de:'Was hat er gesagt? War er wütend?',en:'What did he say? Was he furious?',hu:'Mit mondott? Dühös volt?'},
{who:'Rosa',de:'Nein. Er sagt, er habe die Rechnung zweimal bekommen.',en:'No. He says he got the invoice twice.',hu:'Nem. Azt mondja, kétszer kapta meg a számlát.'},
{who:'Finn',de:'Oje. Und jetzt soll ich zurückrufen?',en:'Oh dear. And now I’m supposed to call back?',hu:'Jaj. És most vissza kell hívnom?'},
{who:'Rosa',de:'Er wollte wissen, ob er beide bezahlen soll. Ich glaube, das war ein Witz.',en:'He wanted to know whether he should pay both. I think that was a joke.',hu:'Azt akarta tudni, ki kell-e fizetnie mindkettőt. Szerintem vicc volt.'},
{who:'Finn',de:'Und was hast du ihm gesagt?',en:'And what did you tell him?',hu:'És mit mondtál neki?'},
{who:'Rosa',de:'Dass du dich persönlich bei ihm meldest. Laut Kalender hast du um drei Zeit.',en:'That you’ll get in touch with him personally. According to the calendar you’re free at three.',hu:'Hogy személyesen jelentkezel nála. A naptár szerint háromkor ráérsz.'}]},
{title:{en:'A calm answer to a complaint',hu:'Nyugodt válasz egy panaszra'},lines:[
{who:'Frau Pohl',de:'Ich möchte mich beklagen! Ihre Kaffeemaschine macht einen schrecklichen Lärm.',en:'I’d like to complain! Your coffee machine makes a terrible noise. (polite)',hu:'Panaszt szeretnék tenni! A kávégépük szörnyű zajt csap.'},
{who:'Herr Lindner',de:'Das ist ärgerlich. Darf ich fragen, seit wann?',en:'That’s annoying. May I ask since when?',hu:'Ez bosszantó. Megkérdezhetem, mióta?'},
{who:'Frau Pohl',de:'Seit gestern. Mein Mann sagt, das sei normal.',en:'Since yesterday. My husband says that’s normal.',hu:'Tegnap óta. A férjem szerint ez normális.'},
{who:'Herr Lindner',de:'Und Sie zweifeln daran.',en:'And you doubt that. (polite)',hu:'Ön pedig kételkedik ebben.'},
{who:'Frau Pohl',de:'Allerdings! Die Nachbarin hat sich schon nach unserem Hund erkundigt. Wir haben keinen Hund.',en:'I certainly do! The neighbour has already asked about our dog. We don’t have a dog.',hu:'Naná! A szomszédasszony már a kutyánkról érdeklődött. Nincs kutyánk.'},
{who:'Herr Lindner',de:'Wenn ich Sie richtig verstehe, möchten Sie die Maschine umtauschen?',en:'If I understand you correctly, you’d like to exchange the machine? (polite)',hu:'Ha jól értem, szeretné kicserélni a gépet?'},
{who:'Frau Pohl',de:'Ja. Oder mir den passenden Hund dazu schicken.',en:'Yes. Or have you send me the dog that goes with it.',hu:'Igen. Vagy küldjenek hozzá egy illő kutyát.'}]}
],
sort:[
{title:{en:'Said it, or passing it on?',hu:'Ő mondja, vagy továbbadják?'},buckets:[{en:'the person says it',hu:'maga mondja'},{en:'passed on',hu:'továbbadják'}],items:[['„Ich habe keine Zeit.“',0],['Sie habe keine Zeit.',1],['Er sei krank.',1],['„Ich bin krank.“',0],['Das könne man nicht ändern.',1],['„Rufen Sie mich an!“',0],['Man solle ihn anrufen.',1],['„Wir kommen morgen.“',0],['Sie würden morgen kommen.',1],['„Wo ist die Rechnung?“',0]]},
{title:{en:'Fact or claim?',hu:'Tény vagy állítás?'},buckets:[{en:'neutral',hu:'semleges'},{en:'with doubt',hu:'kételkedve'}],items:[['Die Rechnung ist bezahlt.',0],['Er hat angeblich bezahlt.',1],['laut Vertrag',0],['Das behauptet er jedenfalls.',1],['dem Bericht zufolge',0],['Sie will nichts gewusst haben.',1],['Das steht im Protokoll.',0],['Er war angeblich im Stau.',1],['nach Angaben der Polizei',0],['So sagt er zumindest.',1]]}
],
spot:[
{de:'Er fragt, wenn wir auch samstags offen haben.',bad:'wenn',fix:'Er fragt, ob wir auch samstags offen haben.',en:'He’s asking whether we’re also open on Saturdays.',hu:'Azt kérdezi, szombaton is nyitva vagyunk-e.',why:{en:'whether = ob',hu:'„-e” kérdésben: ob'}},
{de:'Sie sagt, sie sei keine Zeit.',bad:'sei',fix:'Sie sagt, sie habe keine Zeit.',en:'She says she has no time.',hu:'Azt mondja, nincs ideje. (nő)',why:{en:'to have time: haben, so habe',hu:'a Zeit haben igéje haben, tehát habe'}},
{de:'Angeblich dem Kunden ist die Ware kaputt.',bad:'Angeblich',fix:'Laut dem Kunden ist die Ware kaputt.',en:'According to the customer the goods are broken.',hu:'Az ügyfél szerint hibás az áru.',why:{en:'angeblich stands alone; before a noun use laut',hu:'az angeblich egyedül áll; főnév elé laut kell'}},
{de:'Ich habe mich an ihm entschuldigt.',bad:'an',fix:'Ich habe mich bei ihm entschuldigt.',en:'I apologised to him.',hu:'Bocsánatot kértem tőle.',why:{en:'bei the person',hu:'a személy elé bei kerül'}},
{de:'Wir bestehen an einer Antwort.',bad:'an',fix:'Wir bestehen auf einer Antwort.',en:'We insist on an answer.',hu:'Ragaszkodunk a válaszhoz.',why:{en:'bestehen auf + Dativ',hu:'bestehen auf + Dativ'}},
{de:'Ich möchte mich über den Preis erkundigen.',bad:'über',fix:'Ich möchte mich nach dem Preis erkundigen.',en:'I’d like to enquire about the price.',hu:'Az ár felől szeretnék érdeklődni.',why:{en:'sich erkundigen nach + Dativ',hu:'sich erkundigen nach + Dativ'}},
{de:'Er sagt, dass er hat angerufen.',bad:'hat',fix:'Er sagt, dass er angerufen hat.',en:'He says that he called.',hu:'Azt mondja, hogy telefonált. (férfi)',why:{en:'after dass the verb goes to the end',hu:'a dass után az ige a végére kerül'}},
{de:'Sie klagt für den Lärm.',bad:'für',fix:'Sie klagt über den Lärm.',en:'She complains about the noise.',hu:'Panaszkodik a zajra. (nő)',why:{en:'klagen über + Akkusativ',hu:'klagen über + Akkusativ'}}
],
truefalse:[
{de:'Der Kunde ist mit dem Schirm eigentlich zufrieden.',ok:true,en:'The customer is actually happy with the umbrella.',hu:'Az ügyfél tulajdonképpen elégedett az esernyővel.'},
{de:'Emil schreibt das Gespräch genau mit.',ok:false,en:'Emil writes down the conversation exactly.',hu:'Emil pontosan lejegyzi a beszélgetést.',why:{en:'His pen is empty, he relies on his memory.',hu:'Kifogyott a tolla, az emlékezetére hagyatkozik.'}},
{de:'Mit jeder Person wird die Geschichte schlimmer.',ok:true,en:'With each person the story gets worse.',hu:'Minden emberrel rosszabb lesz a történet.'},
{de:'Der Mann aus Bremen steht plötzlich vor der Tür.',ok:false,en:'The man from Bremen is suddenly standing at the door.',hu:'A brémai férfi hirtelen az ajtóban áll.',why:{en:'He never comes, he only wanted a screw.',hu:'Nem jön el, csak egy csavart szeretett volna.'}},
{de:'Adele und Klara haben noch eine Schwester.',ok:true,en:'Adele and Klara have another sister.',hu:'Adelének és Klarának van még egy nővére.'},
{de:'Johanna ist wegen eines Hundes gegangen.',ok:false,en:'Johanna left because of a dog.',hu:'Johanna egy kutya miatt ment el.',why:{en:'It was because of a folding umbrella.',hu:'Egy összecsukható esernyő miatt.'}},
{de:'Nora wiederholt, was sie verstanden hat.',ok:true,en:'Nora repeats what she has understood.',hu:'Nora megismétli, amit megértett.'},
{de:'Am Abend ruft Klara den Kunden in Bremen an.',ok:false,en:'In the evening Klara calls the customer in Bremen.',hu:'Este Klara a brémai ügyfelet hívja fel.',why:{en:'She calls her sister.',hu:'A húgát hívja fel.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to complain about the service',hu:'panaszt tenni a kiszolgálás miatt',de:'sich über den Service ___',a:'beklagen',ok:['beschweren']},
{en:'to insist on an answer',hu:'ragaszkodni a válaszhoz',de:'auf einer Antwort ___',a:'bestehen'},
{en:'to enquire about the price',hu:'érdeklődni az ár felől',de:'sich nach dem Preis ___',a:'erkundigen'},
{en:'to refer to the contract',hu:'a szerződésre utalni',de:'auf den Vertrag ___',a:'verweisen',ok:['hinweisen']},
{en:'to doubt the truth',hu:'kételkedni az igazságban',de:'an der Wahrheit ___',a:'zweifeln'},
{en:'to apologise to the customer',hu:'bocsánatot kérni az ügyféltől (nő)',de:'sich bei der Kundin ___',a:'entschuldigen'},
{en:'to pass on a message',hu:'továbbadni egy üzenetet',de:'eine Nachricht ___',a:'weitergeben',ok:['weiterleiten']},
{en:'to find a solution',hu:'megoldást találni',de:'eine Lösung ___',a:'finden'},
{en:'to take the stairs',hu:'lépcsőn menni',de:'die Treppe ___',a:'nehmen'},
{en:'to be out of breath',hu:'kifulladni',de:'außer Atem ___',a:'sein'}
],
gaps:[
{en:'A screw was missing from the packaging.',hu:'A csomagolásból hiányzott egy csavar.',de:'In der Verpackung fehlte eine ___.',a:'Schraube'},
{en:'I’ve got a bad memory for names.',hu:'Rossz a névmemóriám.',de:'Ich habe ein schlechtes ___ für Namen.',a:'Gedächtnis'},
{en:'We live on the third floor, without a lift.',hu:'A harmadik emeleten lakunk, lift nélkül.',de:'Wir wohnen im dritten ___, ohne Aufzug.',a:'Stock'},
{en:'I can’t concentrate with this noise.',hu:'Ebben a zajban nem tudok koncentrálni.',de:'Bei dem ___ kann ich mich nicht konzentrieren.',a:'Lärm'},
{en:'The sign says: “Please don’t feed.”',hu:'A táblán ez áll: „Kérjük, ne etessék”.',de:'Auf dem ___ steht: „Bitte nicht füttern“.',a:'Schild'},
{en:'Careful, the last step is higher!',hu:'Vigyázat, az utolsó lépcsőfok magasabb!',de:'Vorsicht, die letzte ___ ist höher!',a:'Stufe'},
{en:'Half of the guests have already gone.',hu:'A vendégek fele már elment.',de:'Die ___ der Gäste ist schon gegangen.',a:'Hälfte'},
{en:'Do you have a pen? I’d like to take notes. (polite)',hu:'Van egy tolla? Szeretnék jegyzetelni. (magázva)',de:'Haben Sie einen ___? Ich möchte mitschreiben.',a:'Stift'},
{en:'She spoke so quietly that it was almost a whisper.',hu:'Olyan halkan beszélt, hogy szinte suttogás volt.',de:'Sie sprach so leise, dass es fast ein ___ war.',a:'Flüstern'},
{en:'We were very disappointed with the hotel.',hu:'Nagyon csalódottak voltunk a szálloda miatt.',de:'Wir waren vom Hotel sehr ___.',a:'enttäuscht'},
{en:'The light was still on in his room at midnight.',hu:'Éjfélkor még égett a villany a szobájában.',de:'In seinem Zimmer ___ um Mitternacht noch Licht.',a:'brannte',ok:['brennt','war']},
{en:'I’d like to speak to the boss in person, please.',hu:'A főnöknővel személyesen szeretnék beszélni.',de:'Ich möchte die Chefin bitte ___ sprechen.',a:'persönlich',ok:['direkt','selbst']}
],

/* ---------- Build ---------- */
build:[
{en:'The customer says he hasn’t ordered anything.',hu:'Az ügyfél azt mondja, nem rendelt semmit.',de:'Der Kunde sagt, er habe nichts bestellt.'},
{en:'She’d like to know whether the parcel has arrived.',hu:'Szeretné tudni, megérkezett-e a csomag. (nő)',de:'Sie möchte wissen, ob das Paket angekommen ist.'},
{en:'I’d like to apologise to you personally. (polite)',hu:'Személyesen szeretnék bocsánatot kérni Öntől.',de:'Ich möchte mich bei Ihnen persönlich entschuldigen.',ok:['Persönlich möchte ich mich bei Ihnen entschuldigen.','Ich möchte mich persönlich bei Ihnen entschuldigen.']},
{en:'According to the contract we have to deliver by Friday.',hu:'A szerződés szerint péntekig szállítanunk kell.',de:'Laut Vertrag müssen wir bis Freitag liefern.',ok:['Wir müssen laut Vertrag bis Freitag liefern.','Bis Freitag müssen wir laut Vertrag liefern.']},
{en:'According to the customer the goods were broken.',hu:'Az ügyfél (nő) szerint hibás volt az áru.',de:'Der Kundin zufolge war die Ware kaputt.',ok:['Die Ware war der Kundin zufolge kaputt.']},
{en:'He insists that we call him back today.',hu:'Ragaszkodik hozzá, hogy ma visszahívjuk. (férfi)',de:'Er besteht darauf, dass wir ihn heute zurückrufen.'},
{en:'Have you enquired about the date yet? (polite)',hu:'Érdeklődött már az időpont felől? (magázva)',de:'Haben Sie sich schon nach dem Termin erkundigt?'},
{en:'Nobody told me when the meeting starts.',hu:'Senki sem mondta meg, mikor kezdődik az ülés.',de:'Niemand hat mir gesagt, wann die Sitzung beginnt.'},
{en:'They said they had paid the invoice long ago.',hu:'Azt mondták, régen kifizették a számlát.',de:'Sie sagten, sie hätten die Rechnung längst bezahlt.'},
{en:'In what way are the two models different from each other?',hu:'Mennyiben különbözik egymástól a két modell?',de:'Inwiefern unterscheiden sich die beiden Modelle voneinander?'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Die Kollegin fragt, ___ du morgen Zeit hast.',options:['dass','wenn','ob','als'],a:2,en:'The colleague is asking whether you have time tomorrow.',hu:'A kolléganő azt kérdezi, ráérsz-e holnap.',why:{en:'A yes/no question passed on: ob',hu:'Továbbadott eldöntendő kérdés: ob'}},
{de:'___ Betriebsanleitung darf das Gerät nicht nass werden.',options:['Laut','Zufolge','Angeblich','Inwiefern'],a:0,en:'According to the manual the device mustn’t get wet.',hu:'A használati utasítás szerint a készüléket nem érheti víz.',why:{en:'The source stands right after it: laut',hu:'Rögtön utána áll a forrás: laut'}},
{de:'Einem Zeugen ___ war das Auto grün.',options:['laut','hinsichtlich','angeblich','zufolge'],a:3,en:'According to a witness the car was green.',hu:'Egy tanú szerint zöld volt az autó.',why:{en:'The source stands before it, in the Dativ: zufolge',hu:'A forrás előtte áll, Dativban: zufolge'}},
{de:'Er war ___ krank, aber ich habe ihn im Kino gesehen.',options:['laut','angeblich','inwiefern','persönlich'],a:1,en:'He was supposedly ill, but I saw him at the cinema.',hu:'Állítólag beteg volt, de én láttam a moziban.',why:{en:'He says so, I doubt it: angeblich',hu:'Ő ezt mondja, én kételkedem: angeblich'}},
{de:'___ des Preises gibt es noch Fragen.',options:['Hinsichtlich','Laut','Zufolge','Obwohl'],a:0,en:'With regard to the price there are still questions.',hu:'Az árat illetően még vannak kérdések.',why:{en:'Names the subject, with the genitive: hinsichtlich',hu:'A témát nevezi meg, birtokos esettel: hinsichtlich'}},
{de:'Können Sie mir erklären, ___ dieses Modell besser ist?',options:['dass','angeblich','inwiefern','laut'],a:2,en:'Can you explain to me in what way this model is better? (polite)',hu:'El tudná magyarázni, mennyiben jobb ez a modell?',why:{en:'Asks for the details: inwiefern',hu:'A részletekre kérdez: inwiefern'}},
{de:'Die Kundin behauptet, ___ sie nie einen Brief bekommen hat.',options:['ob','wann','weil','dass'],a:3,en:'The customer claims that she never got a letter.',hu:'Az ügyfél azt állítja, hogy sosem kapott levelet.',why:{en:'She states it, she doesn’t ask: dass',hu:'Állítja, nem kérdezi: dass'}},
{de:'Zuerst hört man zu, ___ wiederholt man, was man verstanden hat.',options:['dann','sodass','indem','ob'],a:0,en:'First you listen, then you repeat what you’ve understood.',hu:'Előbb meghallgatjuk, aztán megismételjük, amit megértettünk.',why:{en:'The next step, with the verb right after it: dann',hu:'A következő lépés, rögtön utána az ige: dann'}}
],
connect:[
{x:'Der Kunde fragt.',y:'„Ist die Rechnung bezahlt?“',use:'ob',de:'Der Kunde fragt, ob die Rechnung bezahlt ist.',ok:['Der Kunde fragt, ob die Rechnung bezahlt sei.'],en:'The customer is asking whether the invoice has been paid.',hu:'Az ügyfél azt kérdezi, ki van-e fizetve a számla.'},
{x:'Der Kunde sagt.',y:'„Ich habe zweimal angerufen.“',use:'er habe',de:'Der Kunde sagt, er habe zweimal angerufen.',en:'The customer says he called twice.',hu:'Az ügyfél azt mondja, kétszer telefonált.'},
{x:'Sie möchte wissen.',y:'„Wann kommt der Techniker?“',use:'wann',de:'Sie möchte wissen, wann der Techniker kommt.',ok:['Sie möchte wissen, wann der Techniker komme.'],en:'She’d like to know when the technician is coming.',hu:'Szeretné tudni, mikor jön a szerelő. (nő)'},
{x:'Der Bericht sagt es.',y:'Die Kosten steigen.',use:'laut',de:'Laut dem Bericht steigen die Kosten.',ok:['Laut Bericht steigen die Kosten.','Die Kosten steigen laut dem Bericht.','Die Kosten steigen laut Bericht.'],en:'According to the report the costs are rising.',hu:'A jelentés szerint nőnek a költségek.'},
{x:'Die Chefin sagt es.',y:'Alles ist genehmigt.',use:'zufolge',de:'Der Chefin zufolge ist alles genehmigt.',ok:['Alles ist der Chefin zufolge genehmigt.'],en:'According to the boss everything has been approved.',hu:'A főnöknő szerint minden engedélyezve van.'},
{x:'Emil hat nicht mitgeschrieben.',y:'Es gab ein Missverständnis.',use:'weil',de:'Weil Emil nicht mitgeschrieben hat, gab es ein Missverständnis.',ok:['Es gab ein Missverständnis, weil Emil nicht mitgeschrieben hat.','Weil Emil nicht mitgeschrieben hatte, gab es ein Missverständnis.'],en:'Because Emil didn’t take notes, there was a misunderstanding.',hu:'Mivel Emil nem jegyzetelt, félreértés történt.'},
{x:'Ich gebe die Nachricht weiter.',y:'Ich wiederhole sie.',use:'bevor',de:'Bevor ich die Nachricht weitergebe, wiederhole ich sie.',ok:['Ich wiederhole die Nachricht, bevor ich sie weitergebe.','Ich wiederhole sie, bevor ich die Nachricht weitergebe.'],en:'Before I pass on the message, I repeat it.',hu:'Mielőtt továbbadom az üzenetet, megismétlem.'},
{x:'Alle haben zugehört.',y:'Niemand hat nachgefragt.',use:'zwar … aber',de:'Alle haben zwar zugehört, aber niemand hat nachgefragt.',ok:['Zwar haben alle zugehört, aber niemand hat nachgefragt.'],en:'Everybody listened, it’s true, but nobody asked back.',hu:'Mindenki figyelt ugyan, de senki sem kérdezett rá.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'He says he’s ill.',hu:'Azt mondja, beteg. (férfi)',de:'Er sagt, er sei krank.',ok:['Er sagt, [dass er krank ist/er ist krank/dass er krank sei/er wäre krank].'],tip:{en:'Reported: sein → sei.',hu:'Függő beszéd: sein → sei.'}},
{en:'She’s asking whether we have time.',hu:'Azt kérdezi, ráérünk-e. (nő)',de:'Sie fragt, ob wir Zeit haben.',ok:['Sie fragt, ob wir Zeit hätten.','Sie möchte wissen, ob wir Zeit haben.']},
{en:'According to the contract we have to deliver by Monday.',hu:'A szerződés szerint hétfőig szállítanunk kell.',de:'Laut dem Vertrag müssen wir bis Montag liefern.',ok:['Laut [Vertrag/des Vertrags] müssen wir bis Montag liefern.','Dem Vertrag zufolge müssen wir bis Montag liefern.','Wir müssen laut (dem) Vertrag bis Montag liefern.']},
{en:'I’d like to thank you. (polite)',hu:'Szeretném megköszönni Önnek.',de:'Ich möchte mich bei Ihnen bedanken.',ok:['Ich möchte Ihnen danken.','Ich würde mich gern bei Ihnen bedanken.']},
{en:'We insist on an answer.',hu:'Ragaszkodunk a válaszhoz.',de:'Wir bestehen auf einer Antwort.'},
{en:'I doubt it.',hu:'Kételkedem benne.',de:'Ich zweifle daran.',ok:['Das bezweifle ich.','Ich bezweifle [es/das].','Daran zweifle ich.']},
{en:'In what way does that help us?',hu:'Mennyiben segít ez nekünk?',de:'Inwiefern hilft uns das?',ok:['Inwieweit hilft uns das?']},
{en:'The customer said I should call him back.',hu:'Az ügyfél azt mondta, hívjam vissza.',de:'Der Kunde sagte, ich solle ihn zurückrufen.',ok:['Der Kunde sagte, ich [soll/sollte] ihn zurückrufen.','Der Kunde sagte, dass ich ihn zurückrufen [soll/solle/sollte].','Der Kunde hat gesagt, (dass) ich [solle/soll] ihn zurückrufen.']},
{en:'They say they didn’t hear anything.',hu:'Azt mondják, nem hallottak semmit.',de:'Sie sagen, sie hätten nichts gehört.',ok:['Sie sagen, dass sie nichts gehört [haben/hätten].','Sie sagen, sie haben nichts gehört.']},
{en:'Supposedly everything is fine.',hu:'Állítólag minden rendben van.',de:'Angeblich ist alles in Ordnung.',ok:['Es ist angeblich alles in Ordnung.','Alles ist angeblich in Ordnung.']},
{en:'I’ll pass on the message.',hu:'Továbbadom az üzenetet.',de:'Ich gebe die Nachricht weiter.',ok:['Ich leite die Nachricht weiter.','Ich richte es aus.']},
{en:'Did you apologise to her? (polite)',hu:'Bocsánatot kért tőle? (magázva)',de:'Haben Sie sich bei ihr entschuldigt?',ok:['Hast du dich bei ihr entschuldigt?','Habt ihr euch bei ihr entschuldigt?']}
],
fromStory:[
{en:'There’s only one screw missing.',hu:'Csak egy csavar hiányzik.',de:'Es fehlt nur eine Schraube.'},
{en:'Could you send me one? (polite)',hu:'Tudna küldeni egyet? (magázva)',de:'Könnten Sie mir eine schicken?'},
{en:'How does he know that?',hu:'Honnan tudja ezt?',de:'Woher weiß er das?'},
{en:'It doesn’t say how many.',hu:'Hogy hány, az nincs odaírva.',de:'Wie viele, steht da nicht.'},
{en:'I’d rather ask him directly.',hu:'Inkább közvetlenül tőle kérdezem meg.',de:'Ich frage ihn lieber direkt.'},
{en:'No, nothing has happened.',hu:'Nem, nem történt semmi.',de:'Nein, es ist nichts passiert.'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzählen Sie einer Kollegin von einem Gespräch mit einem unzufriedenen Kunden: Was hat er gesagt, was wollte er wissen, und was haben Sie vereinbart?',en:'Tell a colleague about a conversation with an unhappy customer: what did he say, what did he want to know, and what did you agree?',hu:'Mesélj egy kolléganőnek egy elégedetlen ügyféllel folytatott beszélgetésről: mit mondott, mit akart tudni, és miben állapodtatok meg?',
steps:[
{name:{en:'Who called and why',hu:'Ki telefonált és miért'},say:['Heute hat … angerufen und sich über … beklagt.','Er sagt, er habe …']},
{name:{en:'What he wanted',hu:'Mit szeretett volna'},say:['Er wollte wissen, ob …','Außerdem hat er darauf bestanden, dass …']},
{name:{en:'What you did',hu:'Mit tettél'},say:['Ich habe mich zuerst bei ihm entschuldigt.','Dann habe ich wiederholt, was …','Laut unserem System …']},
{name:{en:'What happens next',hu:'Mi lesz ezután'},say:['Wir haben vereinbart, dass …','Kannst du bitte weitergeben, dass …?']}],
words:['sich beklagen über','bestehen auf','sich erkundigen nach','sich entschuldigen bei','laut','angeblich','hinsichtlich','die Lösung','enttäuscht','weitergeben'],
model:'Heute Vormittag hat ein Herr Santos angerufen und sich über unser neues Regal beklagt. Er war enttäuscht, aber höflich. Er sagt, er habe es zweimal aufgebaut und es stehe trotzdem schief. Außerdem fehle eine Schraube, und in der Anleitung sei Seite drei auf Finnisch. Er wollte wissen, ob das ein Witz sei. Ich habe mich zuerst bei ihm entschuldigt, dann habe ich wiederholt, was ich verstanden hatte. Laut unserem System wurde das Regal im März verpackt, und damals gab es tatsächlich Probleme mit den Anleitungen. Er hat darauf bestanden, dass ihm jemand persönlich hilft. Wir haben vereinbart, dass am Mittwoch ein Kollege vorbeikommt und eine Schraube mitbringt, am besten gleich fünf. Hinsichtlich der Kosten habe ich ihm gesagt, dass er nichts bezahlen muss. Kannst du das bitte an die Werkstatt weitergeben? Seine Frau kann übrigens Finnisch, aber das hat er erst am Ende erzählt.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Phone call',hu:'Telefonbeszélgetés'},setting:{en:'A hotel guest calls reception from his room.',hu:'Egy szállodai vendég a szobájából hívja a recepciót.'},lines:[
{who:'Rezeption',de:'Rezeption, Sie sprechen mit Frau Eder. Was kann ich für Sie tun?',en:'Reception, Ms Eder speaking. What can I do for you? (polite)',hu:'Recepció, Eder vagyok. Miben segíthetek?'},
{who:'Herr Falk',de:'Falk, Zimmer 412. Ich möchte mich über den Lärm beklagen. Über mir tanzt jemand, und zwar seit elf Uhr.',en:'Falk, room 412. I’d like to complain about the noise. Somebody is dancing above me, and has been since eleven o’clock.',hu:'Falk, 412-es szoba. A zaj miatt szeretnék panaszt tenni. Fölöttem valaki táncol, mégpedig tizenegy óta.'},
{who:'Rezeption',de:'Das tut mir leid, Herr Falk. Allerdings sind Sie im obersten Stock. Über Ihnen ist nur noch das Dach.',en:'I’m sorry, Mr Falk. But you’re on the top floor. There’s only the roof above you. (polite)',hu:'Sajnálom, Falk úr. Csakhogy Ön a legfelső emeleten van. Ön fölött már csak a tető van.'},
{who:'Herr Falk',de:'Dann tanzt eben jemand auf dem Dach!',en:'Then somebody’s dancing on the roof!',hu:'Akkor hát a tetőn táncol valaki!'},
{who:'Rezeption',de:'Ich schicke sofort einen Kollegen nach oben. Darf ich Sie in fünf Minuten zurückrufen?',en:'I’ll send a colleague up at once. May I call you back in five minutes? (polite)',hu:'Azonnal felküldök egy kollégát. Visszahívhatom öt perc múlva?'},
{who:'Herr Falk',de:'Ich bitte darum.',en:'Please do.',hu:'Megköszönném.'},
{who:'Rezeption',de:'Herr Falk, hier noch einmal Eder. Der Kollege sagt, es seien zwei Marder. Einer habe ihn sehr unfreundlich angesehen.',en:'Mr Falk, this is Eder again. My colleague says it’s two martens. One of them looked at him in a very unfriendly way.',hu:'Falk úr, ismét Eder. A kollégám szerint két nyest az. Az egyik nagyon barátságtalanul nézett rá.'},
{who:'Herr Falk',de:'Und was machen wir jetzt?',en:'And what do we do now?',hu:'És most mit csinálunk?'},
{who:'Rezeption',de:'Ich kann Ihnen ein Zimmer im zweiten Stock anbieten, ruhig, mit Blick auf den See. Das Frühstück geht morgen auf uns.',en:'I can offer you a room on the second floor, quiet, with a view of the lake. Breakfast is on us tomorrow. (polite)',hu:'Tudok ajánlani egy szobát a második emeleten, csendes, a tóra néz. A holnapi reggelit mi álljuk.'},
{who:'Herr Falk',de:'Einverstanden. Richten Sie den beiden bitte aus, dass ich ihnen einen schönen Abend wünsche.',en:'Agreed. Please tell the two of them that I wish them a nice evening. (polite)',hu:'Rendben. Kérem, adja át nekik, hogy szép estét kívánok.'}],
questions:[
{q:'Worüber beklagt sich Herr Falk?',en:'What is Mr Falk complaining about?',hu:'Mire panaszkodik Falk úr?',options:['Über das Frühstück','Über Geräusche von oben','Über den Blick'],a:1},
{q:'Wer macht den Lärm?',en:'Who’s making the noise?',hu:'Ki csapja a zajt?',options:['Tiere auf dem Dach','Ein Gast im fünften Stock','Der Kollege von Frau Eder'],a:0},
{q:'Was ist die Lösung?',en:'What’s the solution?',hu:'Mi a megoldás?',options:['Das Dach wird repariert.','Der Gast reist ab.','Der Gast bekommt ein anderes Zimmer.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangüzenet'},setting:{en:'A colleague passes on what a customer wanted.',hu:'Egy kolléga továbbadja, mit szeretett volna egy ügyfél.'},lines:[
{who:'Tarek',de:'Hallo Miriam, hier ist Tarek. Ich weiß, du bist im Zug, deshalb kurz: Die Frau vom Theater hat angerufen, Frau Lorenz.',en:'Hello Miriam, this is Tarek. I know you’re on the train, so briefly: the woman from the theatre called, Ms Lorenz.',hu:'Szia, Miriam, Tarek vagyok. Tudom, hogy vonaton ülsz, ezért röviden: telefonált a színháztól Lorenz asszony.'},
{who:'Tarek',de:'Sie hat sich nach den Kostümen erkundigt. Sie sagt, laut Vertrag sollten die letzte Woche fertig sein. Ich habe nachgesehen: Da hat sie recht.',en:'She asked about the costumes. She says that according to the contract they were supposed to be finished last week. I checked: she’s right.',hu:'A jelmezek felől érdeklődött. Azt mondja, a szerződés szerint múlt héten el kellett volna készülniük. Megnéztem: igaza van.'},
{who:'Tarek',de:'Sie war nicht wütend, eher enttäuscht, und das ist schlimmer. Sie wollte wissen, ob sie wenigstens die Hüte bis Samstag bekommt, da sei nämlich die erste Probe mit Publikum.',en:'She wasn’t furious, more disappointed, and that’s worse. She wanted to know whether she can at least have the hats by Saturday, because that’s the first rehearsal with an audience.',hu:'Nem volt dühös, inkább csalódott, és ez rosszabb. Azt szerette volna tudni, legalább a kalapokat megkapja-e szombatig, mert akkor lesz az első próba közönséggel.'},
{who:'Tarek',de:'Ich habe gesagt, du meldest dich heute noch persönlich. Bitte tu das wirklich! Sie hat darauf bestanden, dass kein anderer anruft als du.',en:'I said you’d get in touch personally today. Please really do that! She insisted that nobody else but you calls.',hu:'Azt mondtam, még ma személyesen jelentkezel. Kérlek, tényleg tedd meg! Ragaszkodott hozzá, hogy senki más ne hívja, csak te.'},
{who:'Tarek',de:'Die Nummer schicke ich dir. Und noch etwas: Sie sagt, der König sei krank geworden, der neue habe einen viel größeren Kopf. Frag mich bitte nicht, wie groß. Bis später!',en:'I’ll send you the number. And one more thing: she says the king has fallen ill, and the new one has a much bigger head. Please don’t ask me how big. See you later!',hu:'A számot elküldöm. És még valami: azt mondja, a király megbetegedett, és az újnak sokkal nagyobb a feje. Kérlek, ne kérdezd, mekkora. Szia!'}],
questions:[
{q:'Was sollte letzte Woche fertig sein?',en:'What was supposed to be finished last week?',hu:'Minek kellett volna múlt hétre elkészülnie?',options:['Die Kostüme','Der Vertrag','Die Bühne'],a:0},
{q:'Wie war Frau Lorenz am Telefon?',en:'How was Ms Lorenz on the phone?',hu:'Milyen volt Lorenz asszony a telefonban?',options:['Sehr wütend','Zufrieden','Enttäuscht'],a:2},
{q:'Was hat sich beim König geändert?',en:'What has changed about the king?',hu:'Mi változott a királlyal kapcsolatban?',options:['Er braucht keinen Hut mehr.','Er wird von jemand anderem gespielt.','Er kommt erst später.'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A researcher explains how a rumour changes.',hu:'Egy kutató elmagyarázza, hogyan változik egy szóbeszéd.'},lines:[
{who:'Moderatorin',de:'Jeder kennt das Spiel „Stille Post“. Professor Nowak hat daraus ein Experiment gemacht. Herr Nowak, was haben Sie untersucht?',en:'Everybody knows the game “Chinese whispers”. Professor Nowak has made an experiment out of it. Mr Nowak, what did you investigate? (polite)',hu:'Mindenki ismeri a „telefonos” játékot. Nowak professzor kísérletet csinált belőle. Nowak úr, mit vizsgált?'},
{who:'Herr Nowak',de:'Wir haben zwanzig Personen in einer Firma gebeten, eine kurze Geschichte weiterzugeben: Eine Kundin ruft an und fragt freundlich, ob ihre Lampe auch in Grün lieferbar ist.',en:'We asked twenty people in a company to pass on a short story: a customer calls and asks in a friendly way whether her lamp is also available in green.',hu:'Megkértünk egy cégnél húsz embert, hogy adjanak tovább egy rövid történetet: egy ügyfél telefonál, és kedvesen megkérdezi, kapható-e a lámpája zöldben is.'},
{who:'Moderatorin',de:'Und was kam am Ende heraus?',en:'And what came out at the end?',hu:'És mi lett belőle a végén?'},
{who:'Herr Nowak',de:'Die zwanzigste Person berichtete, eine Frau in Grün habe gedroht, eine Lampe durch das Fenster zu werfen.',en:'The twentieth person reported that a woman in green had threatened to throw a lamp through the window.',hu:'A huszadik ember arról számolt be, hogy egy zöld ruhás nő azzal fenyegetőzött, hogy kihajít egy lámpát az ablakon.'},
{who:'Moderatorin',de:'Wie kann das passieren?',en:'How can that happen?',hu:'Hogy történhet ilyen?'},
{who:'Herr Nowak',de:'Es gibt zwei Gründe. Erstens merkt sich das Gedächtnis Gefühle besser als Fakten. Zweitens glaubt jeder, eine Geschichte ohne Streit sei langweilig, und fügt ein bisschen hinzu.',en:'There are two reasons. First, memory retains feelings better than facts. Second, everybody believes a story without a quarrel is boring, and adds a little.',hu:'Két oka van. Először is az emlékezet jobban megjegyzi az érzelmeket, mint a tényeket. Másodszor mindenki azt hiszi, hogy egy történet veszekedés nélkül unalmas, és hozzátesz egy kicsit.'},
{who:'Moderatorin',de:'Was hilft dagegen?',en:'What helps against that?',hu:'Mi segít ez ellen?'},
{who:'Herr Nowak',de:'In einer zweiten Runde durfte jeder mitschreiben und musste das Gehörte einmal wiederholen. Da blieb die Geschichte bis zum Schluss fast gleich. Nur die Lampe wurde ein bisschen größer.',en:'In a second round everybody was allowed to take notes and had to repeat once what they’d heard. Then the story stayed almost the same until the end. Only the lamp got a little bigger.',hu:'A második körben mindenki jegyzetelhetett, és egyszer meg kellett ismételnie a hallottakat. Így a történet végig szinte ugyanaz maradt. Csak a lámpa lett egy kicsit nagyobb.'}],
questions:[
{q:'Was wollte die Kundin in der Geschichte wissen?',en:'What did the customer in the story want to know?',hu:'Mit szeretett volna tudni az ügyfél a történetben?',options:['Ob es die Lampe in einer anderen Farbe gibt','Warum die Lampe kaputt ist','Was die Lampe kostet'],a:0},
{q:'Was erzählte die letzte Person?',en:'What did the last person tell?',hu:'Mit mesélt az utolsó ember?',options:['Eine Geschichte ohne Streit','Genau dasselbe','Etwas viel Dramatischeres'],a:2},
{q:'Warum fügt man laut Herrn Nowak etwas hinzu?',en:'Why do people add something, according to Mr Nowak?',hu:'Nowak úr szerint miért teszünk hozzá valamit?',options:['Weil man schlecht hört','Damit es interessanter ist','Um jemandem zu schaden'],a:1},
{q:'Was half in der zweiten Runde?',en:'What helped in the second round?',hu:'Mi segített a második körben?',options:['Mitschreiben und wiederholen','Schneller sprechen','Weniger Personen'],a:0}]}
],
dictation:[
{de:'Der Kunde sagt, er habe keine Rechnung bekommen.',en:'The customer says he hasn’t received an invoice.',hu:'Az ügyfél azt mondja, nem kapott számlát.'},
{de:'Sie wollte wissen, ob die Schraube noch fehlt.',en:'She wanted to know whether the screw is still missing.',hu:'Azt szerette volna tudni, hiányzik-e még a csavar. (nő)'},
{de:'Laut Vertrag bekommen Sie Ihr Geld zurück.',en:'According to the contract you’ll get your money back. (polite)',hu:'A szerződés szerint visszakapja a pénzét.'},
{de:'Ich möchte mich bei Ihnen für den Lärm entschuldigen.',en:'I’d like to apologise to you for the noise. (polite)',hu:'Szeretnék elnézést kérni Öntől a zajért.'},
{de:'Angeblich hat niemand die Nachricht weitergegeben.',en:'Supposedly nobody passed on the message.',hu:'Állítólag senki sem adta tovább az üzenetet.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Pass on a customer’s call by email: what he said, what he asked, what has to be done.',hu:'Add tovább e-mailben egy ügyfél hívását: mit mondott, mit kérdezett, mi a teendő.'},words:['sich beklagen über','sich erkundigen nach','bestehen auf','persönlich','laut','weitergeben'],model:'Hallo Miriam, ich möchte dir einen Anruf weitergeben. Herr Santos hat sich über die Lieferung vom Montag beklagt. Er sagt, zwei Stühle seien kaputt angekommen. Laut Lieferschein war alles in Ordnung. Er hat sich nach neuen Stühlen erkundigt und besteht auf einer Antwort bis morgen. Kannst du ihn bitte persönlich anrufen? Er ist ab acht Uhr erreichbar. Danke und viele Grüße, Tarek'},
{task:{en:'Answer a disappointed customer: apologise, say what you’ve understood, offer a solution.',hu:'Válaszolj egy csalódott ügyfélnek: kérj bocsánatot, írd le, mit értettél meg, kínálj megoldást.'},words:['sich entschuldigen bei','enttäuscht','die Lösung','hinsichtlich','fehlen','sich bedanken bei'],model:'Sehr geehrte Frau Lorenz, Sie schreiben, dass in Ihrem Paket zwei Hüte fehlen und dass Sie sehr enttäuscht sind. Das verstehe ich gut und möchte mich bei Ihnen entschuldigen. Hinsichtlich der Probe am Samstag habe ich eine Lösung: Ein Kollege bringt Ihnen die Hüte noch heute Abend vorbei. Ich bedanke mich bei Ihnen für Ihre Geduld und Ihre offenen Worte. Mit freundlichen Grüßen, Miriam Haddad'},
{task:{en:'Write to a friend about a rumour at work: what people say, and what is really true.',hu:'Írj egy barátodnak egy munkahelyi szóbeszédről: mit mondanak, és mi az igazság.'},words:['angeblich','die Geschichte','zweifeln an','wütend','der Streit','flüstern'],model:'Liebe Nele, bei uns flüstern alle im Treppenhaus. Angeblich hat es im vierten Stock einen großen Streit gegeben, und der Chef soll so wütend gewesen sein, dass eine Tasse geflogen ist. Ich zweifle ein bisschen an dieser Geschichte. Ich habe nämlich seine Assistentin gefragt. Die Tasse ist ihr aus der Hand gefallen, und der Chef hat den Boden gewischt. Aber das will hier niemand hören. Dein Tarek'}
]
});
