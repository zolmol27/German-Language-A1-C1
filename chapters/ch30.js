/* ==========================================================================
   Chapter 30, level B1: Der Brief vom Bahnhof (The letter from the station)
   The review of B1. Grammar: where the verb goes with every connector so far; verbs
   with a fixed preposition and darauf, worauf; relative clauses and adjective
   endings; Konjunktiv II and the passive; a letter in every past tense.
   Listening: an announcement at the station, a voicemail about a job, two neighbours,
   a radio item about a letter in a bottle; dictation.
   Content only; the page is ch30.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch30',n:30,level:'B1',review:true,
title:'Der Brief vom Bahnhof',
titles:{en:'The letter from the station',hu:'A levél a pályaudvarról'},
blurb:{en:'Behind a shelf in the lost property office lies a letter from 1975. It is about an umbrella, and on the back there is a job that nobody ever applied for.',hu:'A talált tárgyak osztályán egy polc mögött egy 1975-ös levél lapul. Egy esernyőről szól, a hátoldalán pedig egy állás van, amelyre soha senki nem jelentkezett.'},
names:['Nora','Otto','Kranich','Lauch','Brandt','Jonas','Winter','Emil'],

/* ---------- Story ---------- */
pages:
[
["Seit drei Wochen half Nora im Fundbüro am Bahnhof. Eigentlich hatte sie sich nur noch einmal für ihre Socken bedanken wollen, aber die Frau am Schalter brauchte dringend jemanden. „Sie kennen sich doch mit verwechselten Koffern aus“, hatte sie gesagt.",
"Die Arbeit gefiel Nora. Jeden Morgen wurden neue Dinge gebracht: ein Helm, eine Brille, einmal sogar ein Klavier. Alles, was gefunden wurde, musste auf einen Zettel geschrieben werden.",
"Am Montag fiel eine Dose mit Pflastern hinter das alte Regal. Nora kletterte auf einen Stuhl, um sie zu holen. Statt der Dose fand sie einen Brief. Er war gelb und schief, und auf dem Stempel stand: 3. April 1975.",
"„Den wird jemand auf dem Bahnsteig verloren haben“, sagte die Frau. „Dann ist er hinter das Regal gerutscht und niemand hat ihn gesucht.“",
"„Dürfen wir ihn öffnen?“",
"„Es gibt weder einen Absender noch eine Adresse, die man lesen kann. Also müssen wir sogar.“",
"Nora öffnete ihn vorsichtig. Der Brief begann mit einem Fleck. Der Fleck war hellblau.",
"„Lieber Otto“, las sie, „ich wende mich an dich, weil du bei der Zeitung arbeitest. Gestern ist der Schirm fertig geworden, von dem ich dir erzählt habe. Innen ist der Himmel. Leider ist die Farbe nicht wasserfest. Als ich ihn im Regen öffnete, hatte ich plötzlich eine Wolke auf der Stirn. Zuerst ärgerte ich mich darüber. Aber nachdem meine Töchter eine Stunde lang gelacht hatten, musste ich auch lachen.",
"Seitdem weiß ich, wen ich für meine Fabrik suche. Ich brauche keinen Lehrling, der alles kann, sondern jemanden, der über sich selbst lacht. Bitte druck die Anzeige, die auf der Rückseite steht. Dein K.“",
"Noras Hände zitterten. Dieses Blau kannte sie. Sie hatte es selbst schon im Gesicht gehabt."],
["Auf der Rückseite stand: „Schirmfabrik Kranich & Töchter sucht einen Lehrling, der Griffe poliert. Gute Laune bei schlechtem Wetter ist wichtiger als ein gutes Zeugnis. Schreiben Sie an uns!“",
"„Die Anzeige wurde nie gedruckt“, sagte die Frau leise. „Und er hat auf eine Antwort gewartet.“",
"Nora nahm einen Stift. „Dann sollte endlich jemand darauf antworten“, sagte sie.",
"Am Abend saß das halbe Haus in ihrer Küche. Jeder wusste, wie man sich um eine Stelle bewirbt, und jeder wusste es besser als die anderen.",
"„An deiner Stelle würde ich mit dem Wetter beginnen“, sagte Herr Lauch.",
"„Du solltest auf die Kommas achten“, riet Frau Brandt.",
"„Was versteht man eigentlich unter guter Laune?“, fragte Jonas. Frau Winter spielte leise Klavier, damit sich Nora besser konzentrieren konnte. Der Papagei pfiff den Schluss.",
"„Und wenn sie über dich lachen?“, fragte Emil.",
"„Dann wäre ich genau die Richtige“, sagte Nora.",
"Um Mitternacht rief sie Oma an. „Ich bewerbe mich um eine Stelle, die es seit fast fünfzig Jahren nicht mehr gibt. Ich habe weder Griffe poliert noch eine Fabrik von innen gesehen. Ist das verrückt?“",
"„Je verrückter, desto besser“, sagte Oma. „Als ich zum ersten Mal auf dem Brett stand, konnte ich auch nicht bremsen. Wovor fürchtest du dich?“",
"Nora dachte an den Abend, an dem sie hier angekommen war, erschöpft, mit einem falschen Koffer und ohne einen einzigen Freund. Jetzt gab es in diesem Treppenhaus lauter Menschen, auf die sie sich verlassen konnte. „Vor nichts“, sagte sie überrascht.",
"Dann schrieb sie. Sie erzählte von dem blauen Koffer, von der Wolke auf ihrer Stirn und von dem Mädchen, das geflüstert hatte. Sie legte ihren Lebenslauf dazu, obwohl kein einziger Griff darin vorkam. Der letzte Satz hieß: „Entschuldigen Sie bitte die Verspätung.“",
"Der alte Brief war fast fünfzig Jahre unterwegs gewesen, Noras Brief nur eine Nacht. Schon am Mittwoch lag die Antwort im Briefkasten. Sie bestand aus drei kurzen Sätzen. Nora las sie im Treppenhaus laut vor, und alle gratulierten ihr zu der Einladung. Nur Emil verstand etwas nicht.",
"„Warum sollst du denn keinen Schirm mitbringen?“, fragte er.",
"„Weil es regnen wird“, sagte Nora. Sie freute sich schon darauf."]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Nora":["Nora","Nora"],"Fundbüro":["lost property office","talált tárgyak osztálya"],"Bahnhof":["station","pályaudvar"],"Socken":["socks","zokni"],"bedanken":["(sich bedanken für) say thank you for","(sich bedanken für) megköszönni valamit"],"Schalter":["counter","pult"],"dringend":["urgently","sürgősen"],"verwechselten":["mixed-up","elcserélt"],"Koffern":["suitcases","bőröndök"],"gefiel":["appealed to, pleased","tetszett"],
"Dinge":["things","dolgok"],"Helm":["helmet","sisak"],"Brille":["glasses","szemüveg"],"sogar":["even","sőt, még … is"],"Klavier":["piano","zongora"],"Zettel":["note, slip of paper","cédula"],"fiel":["fell","leesett"],"Dose":["tin, can","doboz, konzerv"],"Pflastern":["plasters","ragtapaszok"],"Regal":["shelf","polc"],
"kletterte":["climbed","felmászott"],"holen":["fetch","elővenni"],"gelb":["yellow","sárga"],"schief":["not level, crooked","ferde"],"Stempel":["stamp","pecsét"],"3":["3rd","3."],"April":["April","április"],"1975":["1975","1975"],"Bahnsteig":["platform","peron"],"verloren":["lost","elveszítette"],
"gerutscht":["slid","csúszott"],"gesucht":["looked for","kereste"],"öffnen":["to open","kinyitni"],"Absender":["sender","feladó"],"Adresse":["address","cím"],"öffnete":["opened","kinyílt"],"vorsichtig":["carefully","óvatosan"],"Fleck":["stain","folt"],"hellblau":["light blue","világoskék"],"Lieber":["Dear","Kedves"],
"Otto":["Otto","Otto"],"wende":["(sich wenden an) am turning to","(sich wenden an) fordulok valakihez"],"Zeitung":["newspaper","újság"],"arbeitest":["work","dolgozol"],"Schirm":["umbrella","ernyő"],"fertig":["finished","kész"],"erzählt":["told","mesélt"],"Innen":["on the inside","belül"],"Himmel":["sky","ég, égbolt"],"Farbe":["colour","szín"],
"wasserfest":["waterproof","vízálló"],"Wolke":["cloud","felhő"],"Stirn":["forehead","homlok"],"ärgerte":["(sich ärgern über) was annoyed","(sich ärgern über) bosszankodott"],"Töchter":["daughters","lányai"],"gelacht":["laughed","nevettek"],"lachen":["to laugh","nevetni"],"Fabrik":["factory","gyár"],"suche":["(suchen nach) am looking for","(suchen nach) keresek"],"brauche":["need","szükségem van"],
"Lehrling":["apprentice","tanonc"],"lacht":["laughs","nevet"],"druck":["print","nyomtasd ki"],"Anzeige":["ad","hirdetés"],"Rückseite":["back (of a page)","hátoldal"],"K":["K. (an initial)","K. (kezdőbetű)"],"Noras":["Nora’s","Nora … -ja"],"zitterten":["trembled","remegtek"],"Gesicht":["face","arc"],"Schirmfabrik":["umbrella factory","esernyőgyár"],
"Kranich":["Kranich (surname; also: crane, the bird)","Kranich (vezetéknév; daru)"],"sucht":["is looking for","keres"],"Griffe":["handles","fogantyúk"],"poliert":["polishes","políroz"],"Laune":["mood","kedv, hangulat"],"schlechtem":["bad","rossz"],"Wetter":["weather","időjárás"],"wichtiger":["more important","fontosabb"],"Zeugnis":["reference","referencia"],"gedruckt":["printed","kinyomtatták"],
"gewartet":["waited","várt"],"Stift":["pen","toll"],"Küche":["kitchen","konyha"],"Stelle":["job, position","állás"],"bewirbt":["(sich bewerben um) applies for","(sich bewerben um) pályázik valamire"],"beginnen":["begin","kezdődnek"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"solltest":["should","kellene"],"Kommas":["commas","vesszők"],"achten":["(achten auf) pay attention to","(achten auf) ügyelni valamire"],
"riet":["(raten zu) advised","(raten zu) tanácsolta"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"versteht":["(verstehen unter) understands by","(verstehen unter) ért valamin"],"Jonas":["Jonas","Jonas"],"Winter":["Winter (surname)","Winter (vezetéknév)"],"spielte":["played","játszott"],"konzentrieren":["(sich konzentrieren) concentrate","(sich konzentrieren) összpontosítani"],"Papagei":["parrot","papagáj"],"pfiff":["whistled","fütyült"],"Schluss":["end","befejezés, vége"],
"Emil":["Emil","Emil"],"Mitternacht":["midnight","éjfél"],"rief":["(anrufen) called","(anrufen) felhívta"],"Oma":["Grandma","nagymama"],"bewerbe":["(sich bewerben um) am applying for","(sich bewerben um) pályázom valamire"],"fünfzig":["fifty","ötven"],"innen":["inside","belül"],"verrückt":["crazy","őrültség"],"Je":["(je … desto) the …","(je … desto) minél"],"verrückter":["crazier","őrültebb"],
"desto":["(je … desto) the …","(je … desto) annál"],"Brett":["board","deszka"],"bremsen":["brake","fékezni"],"wovor":["what … of","mitől"],"fürchtest":["are afraid","félsz"],"angekommen":["arrived","megérkezett"],"erschöpft":["exhausted","kimerült"],"Koffer":["suitcase","bőrönd"],"einzigen":["single","egyetlen"],"Treppenhaus":["stairwell","lépcsőház"],
"lauter":["nothing but","csupa"],"verlassen":["(sich verlassen auf) rely on","(sich verlassen auf) számítani valakire"],"überrascht":["surprised","meglepett"],"erzählte":["told","mesélt"],"Mädchen":["girl","kislány"],"geflüstert":["whispered","suttogta"],"Lebenslauf":["CV","önéletrajz"],"einziger":["single","egyetlen"],"Griff":["handle","fogantyú"],"darin":["in it","benne"],
"vorkam":["(vorkommen) appeared","(vorkommen) előfordult"],"Entschuldigen":["excuse","elnézést kérek"],"Verspätung":["delay","késés"],"unterwegs":["on the way","úton"],"Briefkasten":["letterbox","postaláda"],"bestand":["(bestehen aus) consisted of","(bestehen aus) állt valamiből"],"Sätzen":["sentences","mondatok"],"gratulierten":["(gratulieren zu) congratulated on","(gratulieren zu) gratuláltak valamihez"],"Einladung":["invitation","meghívás"],"sollst":["are supposed to","kell"],
"mitbringen":["to bring along","magával hozni"],"regnen":["to rain","esni (eső)"],"freute":["(sich freuen) was pleased","(sich freuen) örült"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Lost and found',hu:'Elveszett és megtalált dolgok'},words:[
{de:'das Fundbüro',en:'the lost property office',hu:'talált tárgyak osztálya'},
{de:'der Bahnsteig',en:'the platform',hu:'peron'},
{de:'der Koffer',en:'the suitcase',hu:'bőrönd',forms:['Koffern']},
{de:'der Griff',en:'the handle',hu:'fogantyú',forms:['Griffe']},
{de:'der Zettel',en:'the note, slip of paper',hu:'cédula'},
{de:'die Dose',en:'the tin, can',hu:'doboz, konzerv'},
{de:'der Helm',en:'the helmet',hu:'sisak'},
{de:'die Brille',en:'the glasses',hu:'szemüveg'}]},
{name:{en:'The letter and the job',hu:'A levél és az állás'},words:[
{de:'der Absender',en:'the sender',hu:'feladó'},
{de:'die Rückseite',en:'the back (of a page)',hu:'hátoldal'},
{de:'der Fleck',en:'the stain, spot',hu:'folt'},
{de:'die Anzeige',en:'the ad',hu:'hirdetés'},
{de:'das Zeugnis',en:'the certificate, school report',hu:'bizonyítvány',forms:['Zeugnisse']},
{de:'die Fabrik',en:'the factory',hu:'gyár'},
{de:'der Briefkasten',en:'the letterbox',hu:'postaláda'},
{de:'die Verspätung',en:'the delay',hu:'késés'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'antworten auf',en:'to answer, reply to',hu:'válaszolni valamire',c:'Akk',forms:['antworten','geantwortet','antworte']},
{de:'schreiben an',en:'to write to',hu:'írni valakinek',c:'Akk',forms:['geschrieben','schreibe','schrieb']},
{de:'sich bewerben um',en:'to apply for',hu:'pályázni valamire',c:'Akk',forms:['bewirbt','bewerbe','beworben'],note:{en:'bei + the company: Ich bewerbe mich bei der Bahn um eine Stelle.',hu:'bei + a cég: Ich bewerbe mich bei der Bahn um eine Stelle.'}},
{de:'gratulieren zu',en:'to congratulate on',hu:'gratulálni valamihez',c:'Dat',forms:['gratulierten','gratuliert','gratuliere']},
{de:'sich bedanken für',en:'to say thank you for',hu:'megköszönni valamit',c:'Akk',forms:['bedanken','bedankt','bedanke']},
{de:'beginnen mit',en:'to begin with',hu:'kezdeni valamivel',c:'Dat',forms:['beginnen','begann','begonnen','beginnt']},
{de:'verstehen unter',en:'to understand by',hu:'érteni valamin',c:'Dat',forms:['versteht','verstehe']},
{de:'warten auf',en:'to wait for',hu:'várni valakire',c:'Akk',forms:['wartete','gewartet','warte']}]},
{name:{en:'More verbs from B1',hu:'További igék a B1-ből'},words:[
{de:'sich verlassen auf',en:'to rely on',hu:'számítani valakire',c:'Akk',forms:['verlassen','verlasse']},
{de:'sich konzentrieren auf',en:'to concentrate on',hu:'összpontosítani valamire',c:'Akk',forms:['konzentrieren','konzentriere','konzentriert']},
{de:'achten auf',en:'to pay attention to',hu:'ügyelni valamire',c:'Akk',forms:['achten','achte','achtet','geachtet']},
{de:'sich fürchten vor',en:'to be afraid of',hu:'félni valamitől',c:'Dat',forms:['fürchtest','fürchtete','fürchte']},
{de:'sich wenden an',en:'to turn to, contact',hu:'fordulni valakihez',c:'Akk',forms:['wende','wandte']},
{de:'bremsen',en:'to brake',hu:'fékezni',forms:['gebremst']},
{de:'holen',en:'to fetch',hu:'odahozni, elhozni',forms:['geholt']},
{de:'gefallen',en:'to please, appeal to',hu:'tetszeni',forms:['gefiel','gefällt']}]},
{name:{en:'Describing and connecting',hu:'Leírás és összekötés'},words:[
{de:'erschöpft',en:'exhausted',hu:'kimerült'},
{de:'wasserfest',en:'waterproof',hu:'vízálló'},
{de:'verrückt',en:'crazy',hu:'őrült',forms:['verrückter','verrückte']},
{de:'vorsichtig',en:'careful',hu:'óvatos'},
{de:'eigentlich',en:'actually',hu:'tulajdonképpen'},
{de:'statt',en:'instead of',hu:'ahelyett, helyett'},
{de:'zum ersten Mal',en:'for the first time',hu:'először életében'},
{de:'an deiner Stelle',en:'if I were you (in your place)',hu:'a te helyedben'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Review: where the verb goes, with every connector so far',hu:'Ismétlés: az ige helye minden eddigi kötőszóval'},
targets:['aber die Frau am Schalter brauchte dringend jemanden','weil du bei der Zeitung arbeitest','Als ich ihn im Regen öffnete, hatte ich plötzlich','nachdem meine Töchter eine Stunde lang gelacht hatten, musste ich','damit sich Nora besser konzentrieren konnte','obwohl kein einziger Griff darin vorkam','Dann schrieb sie'],
text:{en:'Three families. Zero: und, aber, oder, denn, sondern change nothing. Turn-around: deshalb, trotzdem, dann, außerdem, sonst, jedoch take the first place, so the verb comes at once and the subject after it. To the end: weil, dass, wenn, als, obwohl, damit, nachdem, seit, solange, bis, falls, sobald. If such a part comes first, the main part begins with its verb: verb, comma, verb.',hu:'Három család. Semmi sem változik: und, aber, oder, denn, sondern. Fordul: deshalb, trotzdem, dann, außerdem, sonst, jedoch az első helyen áll, rögtön utána az ige, aztán az alany. Az ige a végére kerül: weil, dass, wenn, als, obwohl, damit, nachdem, seit, solange, bis, falls, sobald. Ha ilyen rész áll elöl, a főmondat az igével kezdődik: ige, vessző, ige.'},
table:[['nothing changes','verb next','verb last'],['und, aber, oder','deshalb, trotzdem','weil, obwohl, damit'],['denn, sondern','dann, außerdem, sonst','wenn, als, nachdem'],['…, *denn* ich *bin* müde','*Deshalb gehe* ich','…, *weil* ich müde *bin*']],
examples:[{de:'Es war spät, trotzdem brannte noch Licht.',en:'It was late, but there was still a light on.',hu:'Késő volt, mégis égett még a villany.'},{de:'Falls du Hunger hast, steht Suppe auf dem Herd.',en:'In case you’re hungry, there’s soup on the stove.',hu:'Ha éhes lennél, van leves a tűzhelyen.'},{de:'Ruf an, sobald du etwas weißt!',en:'Call as soon as you know something!',hu:'Telefonálj, amint tudsz valamit!'}],
drill:[{en:'He stayed at home because he had a temperature.',hu:'Otthon maradt, mert lázas volt. (férfi)',de:'Er blieb zu Hause, ___ er Fieber hatte.',a:'weil',ok:['da']},
{en:'It rained, but we had the party anyway.',hu:'Esett, mégis megtartottuk az ünnepséget.',de:'Es regnete, ___ haben wir das Fest gefeiert.',a:'trotzdem',ok:['dennoch']},
{en:'After she had read the letter, she sat down.',hu:'Miután elolvasta a levelet, leült. (nő)',de:'___ sie den Brief gelesen hatte, setzte sie sich.',a:'Nachdem',ok:['Als']},
{en:'Put some shoes on, or you’ll be cold!',hu:'Vegyél cipőt, különben fázni fogsz!',de:'Zieh Schuhe an, ___ frierst du!',a:'sonst'},
{en:'I’m speaking quietly so that nobody wakes up.',hu:'Halkan beszélek, hogy senki ne ébredjen fel.',de:'Ich spreche leise, ___ niemand aufwacht.',a:'damit'}]},
{title:{en:'Review: verbs with a fixed preposition, darauf, worauf',hu:'Ismétlés: vonzatos igék, darauf, worauf'},
targets:['für ihre Socken bedanken','Zuerst ärgerte ich mich darüber','Dann sollte endlich jemand darauf antworten','wie man sich um eine Stelle bewirbt','Was versteht man eigentlich unter guter Laune','Wovor fürchtest du dich','alle gratulierten ihr zu der Einladung','Sie freute sich schon darauf'],
text:{en:'Verb and preposition are one word in two pieces. For things: da- (darauf, dafür, darüber), in questions wo- (worauf, wofür, wovor). For people: preposition + person (auf ihn, vor wem?). In B1 you’ve met some seventy of these verbs. Say them in a whole sentence about yourself, that way they stay.',hu:'Az ige és az elöljárója egy szó két darabban. Dolgoknál: da- (darauf, dafür, darüber), kérdésben wo- (worauf, wofür, wovor). Embereknél: elöljáró + személy (auf ihn, vor wem?). A B1-ben vagy hetven ilyen igével találkoztál. Mondd ki őket egy egész mondatban, magadról: úgy maradnak meg.'},
table:[['verb','thing','person','question'],['antworten auf','*darauf*','(dir)','*Worauf?*'],['sich bedanken für','*dafür*','bei dir','*Wofür?*'],['sich bewerben um','*darum*','','*Worum?*'],['sich fürchten vor','*davor*','vor ihr','*Wovor?*'],['gratulieren zu','*dazu*','dir','*Wozu?*']],
examples:[{de:'Ich möchte mich bei Ihnen für die Hilfe bedanken.',en:'I’d like to thank you for your help. (polite)',hu:'Szeretném megköszönni Önnek a segítséget.'},{de:'Er hat nie auf meine Fragen geantwortet.',en:'He never answered my questions.',hu:'Sosem válaszolt a kérdéseimre. (férfi)'},{de:'Womit wollen wir beginnen?',en:'What shall we begin with?',hu:'Mivel kezdjük?'}],
drill:[{en:'We congratulate you on your birthday!',hu:'Gratulálunk a születésnapodhoz!',de:'Wir gratulieren dir ___ deinem Geburtstag!',a:'zu'},
{en:'My sister is applying for a place at the school.',hu:'A nővérem egy iskolai helyre pályázik.',de:'Meine Schwester bewirbt sich ___ einen Platz an der Schule.',a:'um',ok:['für']},
{en:'What did you say thank you for?',hu:'Mit köszöntél meg?',de:'___ hast du dich denn bedankt?',a:'Wofür'},
{en:'That’s a good question. But I can’t answer it.',hu:'Ez jó kérdés. De nem tudok rá válaszolni.',de:'Das ist eine gute Frage. Ich kann aber nicht ___ antworten.',a:'darauf'},
{en:'What do you understand by happiness?',hu:'Mit értesz boldogságon?',de:'Was verstehst du ___ Glück?',a:'unter'}]},
{title:{en:'Review: relative clauses and adjective endings',hu:'Ismétlés: vonatkozó mellékmondatok és melléknévragozás'},
targets:['hinter das alte Regal','der Schirm fertig geworden, von dem ich dir erzählt habe','die Anzeige, die auf der Rückseite steht','einen Lehrling, der Griffe poliert','mit einem falschen Koffer und ohne einen einzigen Freund','lauter Menschen, auf die sie sich verlassen konnte'],
text:{en:'Relative: der, den, dem, dessen agree with the noun, the case comes from the job in the new part, a preposition goes to the front, the verb to the end. Adjectives: after der, die, das only -e or -en; after ein the adjective shows what ein doesn’t (ein alter Brief, ein altes Haus); without an article it takes the ending of der, die, das (guter Kaffee, bei gutem Wetter). In the Dativ after an article it’s always -en.',hu:'Vonatkozó szó: der, den, dem, dessen a főnévvel egyezik, az esetet az új részben betöltött szerep adja, az elöljáró elöl, az ige hátul áll. Melléknév: der, die, das után csak -e vagy -en; ein után a melléknév mutatja, amit az ein nem (ein alter Brief, ein altes Haus); névelő nélkül a der, die, das végződését kapja (guter Kaffee, bei gutem Wetter). Névelő utáni Dativban mindig -en.'},
table:[['','der','die','das','Plural'],['Nom.','der alt*e*, ein alt*er*','die, eine alt*e*','das alt*e*, ein alt*es*','die alt*en*, alt*e*'],['Akk.','den, einen alt*en*','die, eine alt*e*','das alt*e*, ein alt*es*','die alt*en*, alt*e*'],['Dat.','dem, einem alt*en*','der, einer alt*en*','dem, einem alt*en*','den alt*en*, alt*en*']],
examples:[{de:'Sie trägt einen grünen Hut, der ihr zu groß ist.',en:'She’s wearing a green hat that’s too big for her.',hu:'Zöld kalapot visel, amely túl nagy rá. (nő)'},{de:'Das ist das kleine Café, in dem wir uns kennengelernt haben.',en:'That’s the little café where we met.',hu:'Ez az a kis kávézó, ahol megismerkedtünk.'},{de:'Bei schlechtem Wetter bleibt der alte Hund im Bett.',en:'In bad weather the old dog stays in bed.',hu:'Rossz időben az öreg kutya az ágyban marad.'}],
drill:[{en:'I’m looking for a small table for the kitchen.',hu:'Egy kis asztalt keresek a konyhába.',de:'Ich suche einen ___ (klein) Tisch für die Küche.',a:'kleinen'},
{en:'That’s the teacher I told you about.',hu:'Ez az a tanár, akiről meséltem.',de:'Das ist der Lehrer, von ___ ich dir erzählt habe.',a:'dem'},
{en:'She lives in an old house by the river.',hu:'Egy régi házban lakik a folyónál. (nő)',de:'Sie wohnt in einem ___ (alt) Haus am Fluss.',a:'alten'},
{en:'The cake you baked tastes wonderful.',hu:'A süteményed, amelyet sütöttél, csodálatos.',de:'Der Kuchen, ___ du gebacken hast, schmeckt wunderbar.',a:'den'},
{en:'That was a long day!',hu:'Hosszú nap volt!',de:'Das war ein ___ (lang) Tag!',a:'langer'}]},
{title:{en:'Review: Konjunktiv II and the passive',hu:'Ismétlés: feltételes mód és szenvedő szerkezet'},
targets:['An deiner Stelle würde ich','Du solltest auf die Kommas achten','Dann wäre ich genau die Richtige','wurden neue Dinge gebracht','musste auf einen Zettel geschrieben werden','Die Anzeige wurde nie gedruckt'],
text:{en:'Two helpers that look alike: würde (would) and wurde (was …ed, became). Dots mean imagined: würde, wäre, hätte, könnte. No dots mean real and past. würde goes with the basic form (würde schreiben), wurde with Partizip II (wurde geschrieben). They can even meet: Es würde gelesen werden.',hu:'Két hasonló segédige: würde (tenne valamit) és wurde (tettek vele valamit; lett). A pontok elképzelt dolgot jeleznek: würde, wäre, hätte, könnte. Pontok nélkül: valós és múlt. A würde főnévi igenévvel áll (würde schreiben), a wurde Partizip II-vel (wurde geschrieben). Akár találkozhatnak is: Es würde gelesen werden.'},
table:[['imagined','real, in the past'],['ich *würde* schreiben','es *wurde* geschrieben'],['ich *wäre* froh','ich *war* froh'],['ich *hätte* Zeit','ich *hatte* Zeit'],['es *könnte* repariert werden','es *konnte* repariert werden']],
examples:[{de:'Der Brief wurde erst nach Jahren gefunden.',en:'The letter was only found years later.',hu:'A levelet csak évek múlva találták meg.'},{de:'Ich würde gern wissen, wer ihn geschrieben hat.',en:'I’d like to know who wrote it.',hu:'Szeretném tudni, ki írta.'},{de:'Das könnte ein Fehler sein.',en:'That could be a mistake.',hu:'Ez lehet, hogy tévedés.'}],
drill:[{en:'The suitcase was finally brought yesterday.',hu:'Tegnap végre meghozták a bőröndöt.',de:'Gestern ___ der Koffer endlich gebracht.',a:'wurde'},
{en:'I’d like to go to Iceland one day.',hu:'Szívesen elutaznék egyszer Izlandra.',de:'Ich ___ gern mal nach Island fahren.',a:'würde',ok:['möchte']},
{en:'If I were braver, I’d sing.',hu:'Ha bátrabb lennék, énekelnék.',de:'Wenn ich mutiger ___, würde ich singen.',a:'wäre'},
{en:'The parcels still have to be picked up today.',hu:'A csomagokat még ma el kell hozni.',de:'Die Pakete müssen heute noch abgeholt ___.',a:'werden'},
{en:'If I had wings, I’d be there already.',hu:'Ha lenne szárnyam, már ott lennék.',de:'___ ich Flügel, wäre ich schon da.',a:'Hätte'}]},
{title:{en:'Challenge: a letter that mixes every past tense',hu:'Kihívás: levél minden múlt idővel'},
targets:['Gestern ist der Schirm fertig geworden, von dem ich dir erzählt habe','Als ich ihn im Regen öffnete','eine Stunde lang gelacht hatten','Sie hatte es selbst schon im Gesicht gehabt','war fast fünfzig Jahre unterwegs gewesen','Seit drei Wochen half Nora'],
text:{en:'In a letter you mix them. News that still matters: Perfekt (Gestern ist der Schirm fertig geworden). Telling the story step by step: Präteritum (ich öffnete, ich hatte, ich ärgerte mich). What had happened even earlier: Plusquamperfekt (nachdem sie gelacht hatten). For sein, haben and the modal verbs the Präteritum is normal, also when speaking. Read page 1 again and look for all three.',hu:'Egy levélben keverednek. Friss hír, ami még fontos: Perfekt (Gestern ist der Schirm fertig geworden). A történet lépésről lépésre: Präteritum (ich öffnete, ich hatte, ich ärgerte mich). Ami még korábban történt: Plusquamperfekt (nachdem sie gelacht hatten). A sein, haben és a módbeli igék beszédben is Präteritumban állnak. Olvasd el újra az 1. oldalt, és keresd meg mind a hármat.'},
table:[['news','story','even earlier'],['ich *habe* geschrieben','ich *schrieb*','ich *hatte* geschrieben'],['er *ist* gekommen','er *kam*','er *war* gekommen'],['es *hat* geregnet','es *regnete*','es *hatte* geregnet']],
examples:[{de:'Stell dir vor, ich habe den Schlüssel gefunden!',en:'Just imagine, I’ve found the key!',hu:'Képzeld, megtaláltam a kulcsot!'},{de:'Er lag im Garten, wo ich ihn im Mai verloren hatte.',en:'It was lying in the garden, where I had lost it in May.',hu:'A kertben volt, ahol májusban elvesztettem.'},{de:'Zuerst lachte sie, dann wurde sie plötzlich still.',en:'First she laughed, then she suddenly went quiet.',hu:'Először nevetett, aztán hirtelen elhallgatott. (nő)'}],
drill:[{en:'When I came home, there was still a light on.',hu:'Amikor hazaértem, még égett a villany.',de:'Als ich nach Hause ___ (kommen), brannte noch Licht.',a:'kam'},
{en:'After we had eaten, we went for a walk.',hu:'Miután ettünk, elmentünk sétálni.',de:'Nachdem wir gegessen ___, gingen wir spazieren.',a:'hatten'},
{en:'I wrote you a card yesterday.',hu:'Tegnap írtam neked egy képeslapot.',de:'Ich ___ dir gestern eine Karte geschrieben.',a:'habe'},
{en:'The train had already left when we arrived.',hu:'A vonat már elment, amikor megérkeztünk.',de:'Der Zug ___ schon abgefahren, als wir ankamen.',a:'war'},
{en:'There used to be a factory here.',hu:'Régen volt itt egy gyár.',de:'Früher ___ (geben) es hier eine Fabrik.',a:'gab'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the lost property office',hu:'A talált tárgyak osztályán'},lines:[
{who:'Herr Blum',de:'Guten Tag, ich suche etwas, das ich 1998 verloren habe.',en:'Hello, I’m looking for something I lost in 1998.',hu:'Jó napot, valami olyat keresek, amit 1998-ban veszítettem el.'},
{who:'Angestellte',de:'Da kommen Sie mit ein bisschen Verspätung.',en:'You’re a little late, then. (polite)',hu:'Akkor egy kicsit késett. (magázva)'},
{who:'Herr Blum',de:'Ich hatte es eigentlich längst vergessen. Aber gestern ist mir wieder eingefallen, wie sehr es mir gefallen hat.',en:'I had actually forgotten it long ago. But yesterday I remembered again how much I liked it.',hu:'Tulajdonképpen rég elfelejtettem. De tegnap megint eszembe jutott, mennyire tetszett.'},
{who:'Angestellte',de:'Worum handelt es sich denn?',en:'What is it, then?',hu:'Miről van szó?'},
{who:'Herr Blum',de:'Um einen Helm, auf den jemand eine Katze gemalt hatte.',en:'A helmet on which somebody had painted a cat.',hu:'Egy sisakról, amelyre valaki egy macskát festett.'},
{who:'Angestellte',de:'Moment. Rot, mit einem Fleck auf der Rückseite?',en:'Just a moment. Red, with a stain on the back?',hu:'Egy pillanat. Piros, a hátulján egy folttal?'},
{who:'Herr Blum',de:'Ja! Den gibt es noch?',en:'Yes! It still exists?',hu:'Igen! Még megvan?'},
{who:'Angestellte',de:'Natürlich. An Ihrer Stelle würde ich ihn aber vorsichtig aufsetzen. Darin wohnt seit Jahren unsere echte Katze.',en:'Of course. But if I were you, I’d put it on carefully. Our real cat has been living in it for years. (polite)',hu:'Persze. De az Ön helyében óvatosan venném fel. Évek óta benne lakik az igazi macskánk.'}]},
{title:{en:'The application',hu:'A jelentkezés'},lines:[
{who:'Tarik',de:'Ich habe mich um eine Stelle beworben, bei der man den ganzen Tag schlafen darf.',en:'I’ve applied for a job where you’re allowed to sleep all day.',hu:'Olyan állásra pályáztam, ahol egész nap aludni szabad.'},
{who:'Judith',de:'Was versteht man denn unter so einer Stelle?',en:'What do people mean by a job like that?',hu:'Mit kell ilyen álláson érteni?'},
{who:'Tarik',de:'Man testet Betten. Danach muss ein Bericht geschrieben werden.',en:'You test beds. Afterwards a report has to be written.',hu:'Ágyakat tesztel az ember. Utána jelentést kell írni.'},
{who:'Judith',de:'Und haben sie schon auf deinen Brief geantwortet?',en:'And have they answered your letter yet?',hu:'És válaszoltak már a leveledre?'},
{who:'Tarik',de:'Ja. Das Gespräch war gestern um acht.',en:'Yes. The interview was yesterday at eight.',hu:'Igen. A beszélgetés tegnap nyolckor volt.'},
{who:'Judith',de:'Und, wie ist es gelaufen?',en:'And how did it go?',hu:'És hogy ment?'},
{who:'Tarik',de:'Ich weiß es nicht. Ich habe verschlafen.',en:'I don’t know. I overslept.',hu:'Nem tudom. Elaludtam.'},
{who:'Judith',de:'Dann gratuliere ich dir. Besser kann man sich nicht vorbereiten!',en:'Then congratulations. You can’t prepare any better than that!',hu:'Akkor gratulálok. Ennél jobban nem lehet felkészülni!'}]}
],
sort:[
{title:{en:'Verb second or verb last?',hu:'Ige a második helyen vagy a végén?'},buckets:[{en:'verb last',hu:'ige a végén'},{en:'verb next',hu:'rögtön az ige'},{en:'nothing changes',hu:'semmi sem változik'}],items:[['obwohl',0],['trotzdem',1],['denn',2],['damit',0],['deshalb',1],['sondern',2],['nachdem',0],['außerdem',1],['solange',0],['aber',2],['falls',0],['jedoch',1]]},
{title:{en:'Which preposition?',hu:'Melyik elöljáró?'},buckets:['auf','für','zu','vor'],items:[['antworten',0],['sich bedanken',1],['gratulieren',2],['sich fürchten',3],['warten',0],['sorgen',1],['raten',2],['schützen',3],['achten',0],['sich entschuldigen',1],['neigen',2],['sich verlassen',0]]}
],
spot:[
{de:'Ich blieb zu Hause, trotzdem ich gesund war.',bad:'trotzdem',fix:'Ich blieb zu Hause, obwohl ich gesund war.',en:'I stayed at home although I was well.',hu:'Otthon maradtam, pedig egészséges voltam.',why:{en:'the verb is last, so obwohl',hu:'az ige a végén áll, tehát obwohl'}},
{de:'Danke, dass du mir an meinen Brief geantwortet hast.',bad:'an',fix:'Danke, dass du mir auf meinen Brief geantwortet hast.',en:'Thank you for answering my letter.',hu:'Köszönöm, hogy válaszoltál a levelemre.',why:{en:'antworten auf + Akkusativ',hu:'antworten auf + Akkusativ'}},
{de:'Wir möchten uns bei euch vor den schönen Abend bedanken.',bad:'vor',fix:'Wir möchten uns bei euch für den schönen Abend bedanken.',en:'We’d like to thank you for the lovely evening.',hu:'Szeretnénk megköszönni nektek a szép estét.',why:{en:'sich bedanken für',hu:'sich bedanken für'}},
{de:'Das ist der Hund, vor den ich mich fürchte.',bad:'den',fix:'Das ist der Hund, vor dem ich mich fürchte.',en:'That’s the dog I’m afraid of.',hu:'Ez az a kutya, amelyiktől félek.',why:{en:'sich fürchten vor + Dativ: vor dem',hu:'sich fürchten vor + Dativ: vor dem'}},
{de:'Wenn ich Zeit hatte, würde ich dir helfen.',bad:'hatte',fix:'Wenn ich Zeit hätte, würde ich dir helfen.',en:'If I had time, I’d help you.',hu:'Ha lenne időm, segítenék.',why:{en:'imagined: hätte, with dots',hu:'elképzelt: hätte, pontokkal'}},
{de:'Die Briefe wurde gestern alle verschickt.',bad:'wurde',fix:'Die Briefe wurden gestern alle verschickt.',en:'The letters were all sent yesterday.',hu:'A leveleket tegnap mind elküldték.',why:{en:'plural: wurden',hu:'többes szám: wurden'}},
{de:'Sie kaufte ein blauen Koffer für die Reise.',bad:'ein',fix:'Sie kaufte einen blauen Koffer für die Reise.',en:'She bought a blue suitcase for the trip.',hu:'Vett egy kék bőröndöt az útra. (nő)',why:{en:'der Koffer in the Akkusativ: einen blauen',hu:'der Koffer Akkusativban: einen blauen'}},
{de:'Nachdem er gegessen hat, ging er schlafen.',bad:'hat',fix:'Nachdem er gegessen hatte, ging er schlafen.',en:'After he had eaten, he went to sleep.',hu:'Miután evett, lefeküdt. (férfi)',why:{en:'before the Präteritum: Plusquamperfekt',hu:'Präteritum előtt Plusquamperfekt áll'}}
],
truefalse:[
{de:'Nora arbeitet jetzt im Fundbüro mit.',ok:true,en:'Nora is helping at the lost property office now.',hu:'Nora most a talált tárgyak osztályán segít.'},
{de:'Der Brief lag in einer Dose.',ok:false,en:'The letter was in a tin.',hu:'A levél egy dobozban volt.',why:{en:'It lay behind the old shelf.',hu:'A régi polc mögött volt.'}},
{de:'Der Absender hatte den Brief 1975 geschrieben.',ok:true,en:'The sender had written the letter in 1975.',hu:'A feladó 1975-ben írta a levelet.'},
{de:'Otto hat die Anzeige in der Zeitung gedruckt.',ok:false,en:'Otto printed the ad in the newspaper.',hu:'Otto kinyomtatta a hirdetést az újságban.',why:{en:'The letter never reached him.',hu:'A levél sosem ért el hozzá.'}},
{de:'Herr Kranich suchte jemanden, der über sich selbst lachen kann.',ok:true,en:'Mr Kranich was looking for somebody who can laugh at themselves.',hu:'Kranich úr olyan embert keresett, aki tud nevetni magán.'},
{de:'Die Nachbarn finden, dass Nora sich nicht bewerben sollte.',ok:false,en:'The neighbours think that Nora shouldn’t apply.',hu:'A szomszédok szerint Norának nem kellene jelentkeznie.',why:{en:'They all help her with it.',hu:'Mind segítenek neki.'}},
{de:'Nora bekommt nie eine Antwort.',ok:false,en:'Nora never gets an answer.',hu:'Nora sosem kap választ.',why:{en:'It comes on Wednesday.',hu:'Szerdán megjön.'}},
{de:'Nora soll ohne Schirm kommen.',ok:true,en:'Nora is supposed to come without an umbrella.',hu:'Norának esernyő nélkül kell mennie.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to apply for a job',hu:'állásra pályázni',de:'sich um eine Stelle ___',a:'bewerben'},
{en:'to answer a question',hu:'válaszolni egy kérdésre',de:'auf eine Frage ___',a:'antworten'},
{en:'to wish somebody a happy birthday',hu:'gratulálni valakinek a születésnapjára',de:'jemandem zum Geburtstag ___',a:'gratulieren'},
{en:'to say thank you for the help',hu:'megköszönni a segítséget',de:'sich für die Hilfe ___',a:'bedanken'},
{en:'to begin work',hu:'elkezdeni a munkát',de:'mit der Arbeit ___',a:'beginnen',ok:['anfangen']},
{en:'to mind the commas',hu:'ügyelni a vesszőkre',de:'auf die Kommas ___',a:'achten'},
{en:'to contact the lost property office',hu:'a talált tárgyak osztályához fordulni',de:'sich an das Fundbüro ___',a:'wenden'},
{en:'to be afraid of spiders',hu:'félni a pókoktól',de:'sich vor Spinnen ___',a:'fürchten',ok:['schützen']},
{en:'to wait for the bus',hu:'várni a buszra',de:'auf den Bus ___',a:'warten'},
{en:'to rely on friends',hu:'számítani a barátokra',de:'sich auf Freunde ___',a:'verlassen'}
],
gaps:[
{en:'Without my glasses I can’t read the newspaper.',hu:'A szemüvegem nélkül nem tudom elolvasni az újságot.',de:'Ohne meine ___ kann ich die Zeitung nicht lesen.',a:'Brille'},
{en:'The train to Bonn is twenty minutes late.',hu:'A bonni vonat húsz percet késik.',de:'Der Zug nach Bonn hat zwanzig Minuten ___.',a:'Verspätung'},
{en:'There’s no sender on the letter. Who is it from?',hu:'A levélen nincs feladó. Kitől van?',de:'Auf dem Brief steht kein ___. Von wem ist er?',a:'Absender'},
{en:'Look at the back, the text goes on there.',hu:'Nézd meg a hátoldalát, ott folytatódik a szöveg.',de:'Schau auf die ___, dort geht der Text weiter.',a:'Rückseite'},
{en:'The letterbox is full of advertising, but there’s no letter.',hu:'A postaláda tele van reklámmal, de levél nincs.',de:'Der ___ ist voller Werbung, aber kein Brief ist da.',a:'Briefkasten'},
{en:'When cycling, you should wear a helmet.',hu:'Kerékpározáskor sisakot kellene viselned.',de:'Beim Radfahren solltest du einen ___ tragen.',a:'Helm'},
{en:'After the long journey everybody was exhausted.',hu:'A hosszú út után mindenki kimerült volt.',de:'Nach der langen Reise waren alle ___.',a:'erschöpft',ok:['müde']},
{en:'Careful, the paint isn’t waterproof! It runs in the rain.',hu:'Vigyázz, a festék nem vízálló! Esőben lefolyik.',de:'Vorsicht, die Farbe ist nicht ___! Sie läuft im Regen.',a:'wasserfest'},
{en:'Are you crazy? The water is only five degrees!',hu:'Megőrültél? Csak öt fokos a víz!',de:'Bist du ___? Das Wasser hat nur fünf Grad!',a:'verrückt'},
{en:'Instead of the car we’re taking the bike today.',hu:'Autó helyett ma kerékpárral megyünk.',de:'___ des Autos nehmen wir heute das Rad.',a:'Statt',ok:['Anstatt']},
{en:'I liked your piano playing very much. (polite)',hu:'Nagyon tetszett a zongorajátéka. (magázva)',de:'Ihr Klavierspiel hat mir sehr gut ___.',a:'gefallen'},
{en:'Bicycles are built in the factory.',hu:'A gyárban kerékpárokat készítenek.',de:'In der ___ werden Fahrräder gebaut.',a:'Fabrik'}
],

/* ---------- Build ---------- */
build:[
{en:'Although the letter was old, you could read it well.',hu:'Bár a levél régi volt, jól el lehetett olvasni.',de:'Obwohl der Brief alt war, konnte man ihn gut lesen.'},
{en:'The man we’re waiting for wears glasses.',hu:'A férfi, akire várunk, szemüveget visel.',de:'Der Mann, auf den wir warten, trägt eine Brille.'},
{en:'She thanked everybody for their help.',hu:'Mindenkinek megköszönte a segítséget. (nő)',de:'Sie bedankte sich bei allen für die Hilfe.'},
{en:'If I were you, I’d apply at once.',hu:'A helyedben azonnal jelentkeznék.',de:'An deiner Stelle würde ich mich sofort bewerben.',ok:['Ich würde mich an deiner Stelle sofort bewerben.']},
{en:'The suitcases were all taken to the lost property office yesterday.',hu:'A bőröndöket tegnap mind a talált tárgyak osztályára vitték.',de:'Die Koffer wurden gestern alle ins Fundbüro gebracht.',ok:['Gestern wurden die Koffer alle ins Fundbüro gebracht.']},
{en:'After she had answered, she felt better.',hu:'Miután válaszolt, jobban érezte magát. (nő)',de:'Nachdem sie geantwortet hatte, fühlte sie sich besser.'},
{en:'Please mind the wet patch on the floor!',hu:'Kérlek, vigyázz a nedves foltra a padlón!',de:'Bitte achte auf den nassen Fleck am Boden!'},
{en:'What do I have to look out for in my application?',hu:'Mire kell ügyelnem a jelentkezésemben?',de:'Worauf muss ich bei meiner Bewerbung achten?'},
{en:'The handle she’s polishing belongs to an old umbrella.',hu:'A fogantyú, amelyet políroz, egy régi esernyőhöz tartozik. (nő)',de:'Der Griff, den sie poliert, gehört zu einem alten Schirm.'},
{en:'As a child I was afraid of the dark cellar.',hu:'Gyerekkoromban féltem a sötét pincétől.',de:'Als Kind fürchtete ich mich vor dem dunklen Keller.',ok:['Ich fürchtete mich als Kind vor dem dunklen Keller.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Er hat sich beworben, ___ er kein Zeugnis hatte.',options:['trotzdem','obwohl','denn','deshalb'],a:1,en:'He applied although he had no certificate.',hu:'Jelentkezett, pedig nem volt bizonyítványa. (férfi)',why:{en:'a surprise with the verb at the end: obwohl',hu:'meglepetés, az ige a végén: obwohl'}},
{de:'Wir haben lange auf dich gewartet, ___ sind wir gegangen.',options:['nachdem','bis','dann','sodass'],a:2,en:'We waited for you for a long time, then we left.',hu:'Sokáig vártunk rád, aztán elmentünk.',why:{en:'the verb comes next: dann',hu:'rögtön az ige jön: dann'}},
{de:'Ich hebe den Zettel auf, ___ ich die Nummer nicht vergesse.',options:['damit','um','trotzdem','weder'],a:0,en:'I’m keeping the note so that I don’t forget the number.',hu:'Megőrzöm a cédulát, hogy ne felejtsem el a számot.',why:{en:'a purpose with ich and the verb last: damit',hu:'cél, saját alannyal, az ige a végén: damit'}},
{de:'Danke für das Geschenk! ___ freue ich mich riesig.',options:['Darauf','Darüber','Damit','Davon'],a:1,en:'Thank you for the present! I’m really pleased about it.',hu:'Köszönöm az ajándékot! Nagyon örülök neki.',why:{en:'you have it now: sich freuen über',hu:'már megvan: sich freuen über'}},
{de:'Die Frau, ___ Koffer ich gefunden habe, heißt Lili.',options:['die','der','dessen','deren'],a:3,en:'The woman whose suitcase I found is called Lili.',hu:'A nőt, akinek megtaláltam a bőröndjét, Lilinek hívják.',why:{en:'whose, and die Frau: deren',hu:'akinek a, és die Frau: deren'}},
{de:'Die Anzeige ___ morgen gedruckt.',options:['wird','würde','hat','ist'],a:0,en:'The ad is being printed tomorrow.',hu:'A hirdetést holnap nyomtatják.',why:{en:'passive, now or soon: wird',hu:'szenvedő, most vagy hamarosan: wird'}},
{de:'___ der Verspätung haben wir den Anfang gesehen.',options:['Wegen','Obwohl','Trotz','Trotzdem'],a:2,en:'In spite of the delay we saw the beginning.',hu:'A késés ellenére láttuk az elejét.',why:{en:'a surprise in front of a noun: trotz',hu:'meglepetés főnév előtt: trotz'}},
{de:'Frag lieber noch einmal, ___ machst du einen Fehler.',options:['falls','sonst','weil','solange'],a:1,en:'Better ask again, or you’ll make a mistake.',hu:'Inkább kérdezd meg még egyszer, különben hibázol.',why:{en:'or else, with the verb next: sonst',hu:'különben, rögtön az ige: sonst'}}
],
connect:[
{x:'Der Koffer war schwer.',y:'Sie trug ihn allein.',use:'trotzdem',de:'Der Koffer war schwer, trotzdem trug sie ihn allein.',ok:['Der Koffer war schwer. Trotzdem trug sie ihn allein.','Der Koffer war schwer, sie trug ihn trotzdem allein.'],en:'The suitcase was heavy, but she carried it by herself anyway.',hu:'A bőrönd nehéz volt, mégis egyedül vitte. (nő)'},
{x:'Er hatte den Brief gelesen.',y:'Er begann zu lachen.',use:'nachdem',de:'Nachdem er den Brief gelesen hatte, begann er zu lachen.',ok:['Er begann zu lachen, nachdem er den Brief gelesen hatte.'],en:'After he had read the letter, he began to laugh.',hu:'Miután elolvasta a levelet, nevetni kezdett. (férfi)'},
{x:'Das ist die Stelle.',y:'Ich habe mich um sie beworben.',use:'um die',de:'Das ist die Stelle, um die ich mich beworben habe.',en:'That’s the job I applied for.',hu:'Ez az az állás, amelyre jelentkeztem.'},
{x:'Ich schreibe dir.',y:'Du machst dir keine Sorgen.',use:'damit',de:'Ich schreibe dir, damit du dir keine Sorgen machst.',en:'I’m writing to you so that you don’t worry.',hu:'Írok neked, hogy ne aggódj.'},
{x:'Es ist kalt.',y:'Der Kaffee schmeckt gut.',use:'je … desto',de:'Je kälter es ist, desto besser schmeckt der Kaffee.',tip:{en:'kalt becomes kälter, gut becomes besser.',hu:'kalt: kälter, gut: besser.'},en:'The colder it is, the better the coffee tastes.',hu:'Minél hidegebb van, annál jobban ízlik a kávé.'},
{x:'Du brauchst Hilfe.',y:'Ruf mich an!',use:'falls',de:'Falls du Hilfe brauchst, ruf mich an!',ok:['Ruf mich an, falls du Hilfe brauchst!'],en:'In case you need help, call me!',hu:'Ha segítség kellene, hívj fel!'},
{x:'Sie sagte nichts.',y:'Sie holte ihren Mantel.',use:'statt',de:'Statt etwas zu sagen, holte sie ihren Mantel.',ok:['Sie holte ihren Mantel, statt etwas zu sagen.'],tip:{en:'nichts becomes statt etwas zu …',hu:'nichts, ebből: statt etwas zu …'},en:'Instead of saying anything, she fetched her coat.',hu:'Ahelyett, hogy mondott volna valamit, hozta a kabátját. (nő)'},
{x:'Der Regen war stark.',y:'Das Fest fand draußen statt.',use:'trotz',de:'Trotz des starken Regens fand das Fest draußen statt.',ok:['Das Fest fand trotz des starken Regens draußen statt.','Trotz dem starken Regen fand das Fest draußen statt.'],en:'In spite of the heavy rain the party took place outside.',hu:'Az erős eső ellenére az ünnepséget a szabadban tartották.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'Although I was tired, I waited for you.',hu:'Bár fáradt voltam, vártam rád.',de:'Obwohl ich müde war, habe ich auf dich gewartet.',ok:['Ich habe auf dich gewartet, obwohl ich müde war.','Obwohl ich müde war, wartete ich auf dich.']},
{en:'I’d like to apply for this job.',hu:'Szeretnék erre az állásra jelentkezni.',de:'Ich möchte mich um diese Stelle bewerben.',ok:['Ich möchte mich [um/für/auf] [diese/die] Stelle bewerben.','Ich würde mich gern um diese Stelle bewerben.']},
{en:'He didn’t answer my letter.',hu:'Nem válaszolt a levelemre. (férfi)',de:'Er hat nicht auf meinen Brief geantwortet.',ok:['Er hat auf meinen Brief nicht geantwortet.','Er antwortete nicht auf meinen Brief.']},
{en:'Congratulations on your new flat!',hu:'Gratulálok az új lakásodhoz!',de:'Ich gratuliere dir zu deiner neuen Wohnung!',ok:['Ich gratuliere [dir/euch/Ihnen] [zu deiner/zur/zu eurer/zu Ihrer] neuen Wohnung!','Herzlichen Glückwunsch [zur/zu deiner] neuen Wohnung!']},
{en:'That’s the woman I told you about.',hu:'Ez az a nő, akiről meséltem neked.',de:'Das ist die Frau, von der ich dir erzählt habe.',ok:['Das ist die Frau, von der ich erzählt habe.']},
{en:'If I were you, I wouldn’t wait so long.',hu:'A helyedben nem várnék ilyen sokáig.',de:'An deiner Stelle würde ich nicht so lange warten.',ok:['Ich würde an deiner Stelle nicht so lange warten.','Wenn ich du wäre, würde ich nicht so lange warten.']},
{en:'What do you actually understand by a good friend?',hu:'Mit értesz tulajdonképpen jó baráton?',de:'Was verstehst du eigentlich unter einem guten Freund?',ok:['Was verstehst du unter einem guten Freund?','Was verstehst du [eigentlich/denn] unter [einem guten Freund/einer guten Freundin]?']},
{en:'The letter was found yesterday in an old tin.',hu:'A levelet tegnap egy régi dobozban találták meg.',de:'Der Brief wurde gestern in einer alten Dose gefunden.',ok:['Gestern wurde der Brief in einer alten Dose gefunden.','Der Brief ist gestern in einer alten Dose gefunden worden.']},
{en:'Instead of writing she called me.',hu:'Írás helyett felhívott. (nő)',de:'Statt zu schreiben, hat sie mich angerufen.',ok:['[Statt/Anstatt] zu schreiben, [hat sie mich angerufen/rief sie mich an].','Sie hat mich angerufen, statt zu schreiben.']},
{en:'If I had more time, I’d write to you more often.',hu:'Ha több időm lenne, gyakrabban írnék neked.',de:'Wenn ich mehr Zeit hätte, würde ich dir öfter schreiben.',ok:['Ich würde dir öfter schreiben, wenn ich mehr Zeit hätte.','Hätte ich mehr Zeit, würde ich dir öfter schreiben.']},
{en:'I’d like to thank you all for everything.',hu:'Szeretnék nektek mindent megköszönni.',de:'Ich möchte mich bei euch für alles bedanken.',ok:['Ich [möchte/will] mich für alles bei euch bedanken.','Ich möchte euch für alles danken.']},
{en:'The longer I wait for it, the more nervous I get.',hu:'Minél tovább várok rá, annál idegesebb leszek.',de:'Je länger ich darauf warte, desto nervöser werde ich.',ok:['Je länger ich darauf warte, umso nervöser werde ich.','Je länger ich warte, desto nervöser werde ich.']}
],
fromStory:[
{en:'May we open it?',hu:'Kinyithatjuk?',de:'Dürfen wir ihn öffnen?'},
{en:'Then somebody should finally answer it',hu:'Akkor valakinek végre válaszolnia kellene rá',de:'Dann sollte endlich jemand darauf antworten'},
{en:'Then I’d be exactly the right one',hu:'Akkor én lennék a tökéletes jelölt',de:'Dann wäre ich genau die Richtige'},
{en:'What are you afraid of?',hu:'Mitől félsz?',de:'Wovor fürchtest du dich?'},
{en:'The crazier, the better',hu:'Minél őrültebb, annál jobb',de:'Je verrückter, desto besser'},
{en:'It consisted of three short sentences.',hu:'Három rövid mondatból állt.',de:'Sie bestand aus drei kurzen Sätzen.'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzähl von einem Brief, einer Nachricht oder einem Fund, der etwas verändert hat.',en:'Tell us about a letter, a message or a find that changed something.',hu:'Mesélj egy levélről, üzenetről vagy leletről, amely megváltoztatott valamit.',
steps:[
{name:{en:'Before',hu:'Előtte'},say:['Damals wohnte ich …','Ich hatte gerade …, als …']},
{name:{en:'The moment',hu:'A pillanat'},say:['Eines Tages fand ich / bekam ich …, der / die / das …','Zuerst …, dann …']},
{name:{en:'What you did',hu:'Mit tettél'},say:['Obwohl …, habe ich …','Statt … zu …, …']},
{name:{en:'What came of it',hu:'Mi lett belőle'},say:['Seitdem …','Wenn ich damals nicht …, …','Ich freue mich noch heute darüber.']}],
words:['als','nachdem','obwohl','trotzdem','damit','statt … zu','seitdem','der, von dem','darauf','antworten auf','warten auf','an deiner Stelle'],
model:'Vor sechs Jahren wohnte ich in einem kleinen Zimmer über einer Bäckerei. Ich hatte gerade meine Stelle verloren und wartete auf bessere Zeiten. Eines Morgens fand ich auf der Rückseite einer Brötchentüte eine Nachricht, die jemand mit der Hand geschrieben hatte: „Wer singt da jeden Tag um sieben?“ Zuerst fürchtete ich mich vor der Antwort. Ich singe nämlich laut, wenn ich dusche, und zwar nicht besonders schön. Obwohl es mir peinlich war, schrieb ich zurück: „Entschuldigung, ich bin es.“ Statt sich zu beschweren, lud mich der Bäcker in seinen Chor ein. Dort wurde jeden Montag geübt und danach sehr viel Kuchen gegessen. Seitdem singe ich mit dreißig Leuten, auf die ich mich verlassen kann. Eine von ihnen suchte damals eine Kollegin für ihr Büro, und so habe ich auch meine neue Stelle gefunden. An deiner Stelle würde ich also immer beide Seiten einer Tüte lesen.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Announcement',hu:'Közlemény'},setting:{en:'On a platform, early in the morning.',hu:'Egy peronon, kora reggel.'},lines:[
{who:'Durchsage',de:'Achtung an Gleis vier! Der Regionalexpress nach Regenfurt hat heute ungefähr fünfzehn Minuten Verspätung. Grund dafür ist eine Gans, die auf den Schienen sitzt und sich vor nichts fürchtet.',en:'Attention on platform four! The regional express to Regenfurt is about fifteen minutes late today. The reason is a goose that is sitting on the tracks and isn’t afraid of anything.',hu:'Figyelem a negyedik vágánynál! A Regenfurtba tartó regionális expressz ma körülbelül tizenöt percet késik. Ennek oka egy liba, amely a síneken ül, és semmitől sem fél.'},
{who:'Durchsage',de:'Reisende, die in Regenfurt umsteigen möchten, wenden sich bitte an das Personal am Bahnsteig. Dort bekommen Sie auch kostenlosen Kaffee, solange er reicht.',en:'Passengers who want to change in Regenfurt, please speak to the staff on the platform. You’ll also get free coffee there while it lasts. (polite)',hu:'Akik Regenfurtban szeretnének átszállni, kérjük, forduljanak a peronon dolgozókhoz. Ott ingyen kávét is kapnak, amíg van.'},
{who:'Durchsage',de:'Im Fundbüro wurde außerdem ein brauner Koffer abgegeben, aus dem leise Musik kommt. Falls er Ihnen gehört, holen Sie ihn bitte ab. Das Lied gefällt uns, aber wir hören es seit gestern Abend.',en:'A brown suitcase with quiet music coming out of it has also been handed in at the lost property office. In case it’s yours, please collect it. We like the song, but we’ve been hearing it since last night. (polite)',hu:'A talált tárgyak osztályán ezenkívül leadtak egy barna bőröndöt, amelyből halk zene szól. Ha az Öné, kérjük, vigye el. Tetszik nekünk a dal, de tegnap este óta halljuk.'}],
questions:[
{q:'Warum kommt der Zug später?',en:'Why is the train late?',hu:'Miért késik a vonat?',options:['Wegen des Wetters','Wegen einer Gans','Wegen einer Reparatur'],a:1},
{q:'Was bekommt man auf dem Bahnsteig?',en:'What do you get on the platform?',hu:'Mit kap az ember a peronon?',options:['Kaffee','Eine neue Fahrkarte','Ein Taxi'],a:0},
{q:'Was ist mit dem Koffer?',en:'What about the suitcase?',hu:'Mi van a bőrönddel?',options:['Er ist kaputt.','Er ist leer.','Er macht Musik.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Somebody calls about an application.',hu:'Valaki egy jelentkezés miatt telefonál.'},lines:[
{who:'Frau Tamm',de:'Guten Tag, Herr Reis, hier ist Tamm von der Gärtnerei Tamm. Sie haben sich bei uns um die Stelle als Gärtner beworben. Ihr Brief hat uns allen sehr gefallen, vor allem der Satz über die Tomaten.',en:'Hello, Mr Reis, this is Tamm from Tamm’s nursery. You applied to us for the job as a gardener. We all liked your letter very much, especially the sentence about the tomatoes. (polite)',hu:'Jó napot, Reis úr, itt Tamm a Tamm kertészetből. Kertésznek jelentkezett hozzánk. A levele mindannyiunknak nagyon tetszett, főleg a paradicsomokról szóló mondat.'},
{who:'Frau Tamm',de:'Wir würden Sie gern kennenlernen. Hätten Sie am Donnerstag um zehn Zeit? Ziehen Sie bitte alte Schuhe an, statt sich schön zu machen, denn wir beginnen mit einem Gang durch die Beete.',en:'We’d like to meet you. Would you have time on Thursday at ten? Please put on old shoes instead of dressing up, because we’ll begin with a walk through the flower beds. (polite)',hu:'Szeretnénk megismerni. Ráérne csütörtökön tízkor? Kérem, szép ruha helyett régi cipőt vegyen, mert egy ágyások közti sétával kezdünk.'},
{who:'Frau Tamm',de:'Ihre Zeugnisse brauchen wir nicht. Mein Vater sagt immer: Wer mit Pflanzen spricht, der ist hier richtig. Falls Sie also mit Pflanzen sprechen, erzählen Sie uns, worüber! Wir warten auf Ihren Anruf.',en:'We don’t need your certificates. My father always says: anybody who talks to plants is in the right place here. So in case you talk to plants, tell us what about! We’re waiting for your call. (polite)',hu:'A bizonyítványaira nincs szükség. Az apám mindig azt mondja: aki beszél a növényekhez, az itt jó helyen van. Szóval ha beszélget a növényekkel, mesélje el, miről! Várjuk a hívását.'}],
questions:[
{q:'Worum hat sich Herr Reis beworben?',en:'What did Mr Reis apply for?',hu:'Mire jelentkezett Reis úr?',options:['Um eine Stelle als Koch','Um eine Stelle als Gärtner','Um eine Wohnung'],a:1},
{q:'Was soll er anziehen?',en:'What should he wear?',hu:'Mit vegyen fel?',options:['Alte Schuhe','Einen Anzug','Einen Helm'],a:0},
{q:'Was ist Frau Tamms Vater wichtig?',en:'What matters to Ms Tamm’s father?',hu:'Mi fontos Tamm asszony apjának?',options:['Gute Zeugnisse','Schöne Kleidung','Dass jemand mit Pflanzen spricht'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two neighbours meet at the letterbox.',hu:'Két szomszéd találkozik a postaládánál.'},lines:[
{who:'Hilde',de:'Warten Sie auf etwas Bestimmtes, Herr Roth? Sie stehen seit einer Stunde vor dem Briefkasten.',en:'Are you waiting for something in particular, Mr Roth? You’ve been standing in front of the letterbox for an hour. (polite)',hu:'Vár valami különösre, Roth úr? Egy órája áll a postaláda előtt. (magázva)'},
{who:'Herr Roth',de:'Auf eine Antwort. Ich habe zum ersten Mal in meinem Leben an eine Zeitung geschrieben.',en:'For an answer. I’ve written to a newspaper for the first time in my life.',hu:'Egy válaszra. Életemben először írtam egy újságnak.'},
{who:'Hilde',de:'Worüber haben Sie sich denn beschwert?',en:'What did you complain about, then? (polite)',hu:'Mire panaszkodott? (magázva)'},
{who:'Herr Roth',de:'Über nichts. Ich habe mich für das Kreuzworträtsel bedankt.',en:'About nothing. I thanked them for the crossword.',hu:'Semmire. A keresztrejtvényt köszöntem meg.'},
{who:'Hilde',de:'Das macht doch sonst niemand!',en:'But nobody else does that!',hu:'De hát ilyet senki sem szokott!'},
{who:'Herr Roth',de:'Eben. Deshalb dachte ich, dass sie schnell antworten.',en:'Exactly. That’s why I thought they’d answer quickly.',hu:'Pontosan. Ezért gondoltam, hogy gyorsan válaszolnak.'},
{who:'Hilde',de:'Wann haben Sie den Brief denn abgeschickt?',en:'When did you send the letter, then? (polite)',hu:'És mikor adta fel a levelet? (magázva)'},
{who:'Herr Roth',de:'Abgeschickt? Ach du meine Güte. Er liegt noch auf dem Küchentisch.',en:'Send it? Oh my goodness. It’s still lying on the kitchen table.',hu:'Feladni? Te jó ég. Még a konyhaasztalon van.'}],
questions:[
{q:'Worauf wartet Herr Roth?',en:'What is Mr Roth waiting for?',hu:'Mire vár Roth úr?',options:['Auf ein Paket','Auf die Zeitung','Auf eine Antwort'],a:2},
{q:'Warum hat er geschrieben?',en:'Why did he write?',hu:'Miért írt?',options:['Um sich zu bedanken','Um sich zu beschweren','Um sich zu bewerben'],a:0},
{q:'Was ist das Problem?',en:'What’s the problem?',hu:'Mi a baj?',options:['Die Adresse war falsch.','Er hat den Brief nicht abgeschickt.','Die Zeitung hat keine Zeit.'],a:1}]},
{kind:{en:'Radio',hu:'Rádió'},setting:{en:'A true-sounding story from the coast.',hu:'Egy igaznak tűnő történet a tengerpartról.'},lines:[
{who:'Sprecherin',de:'An der Nordsee wurde letzte Woche eine Flasche gefunden, in der ein Zettel steckte. Ein Mädchen hatte ihn vor dreißig Jahren geschrieben: „Wer das liest, soll mir bitte antworten. Ich heiße Wiebke und warte.“',en:'Last week a bottle with a note in it was found on the North Sea coast. A girl had written it thirty years ago: “Whoever reads this, please answer me. My name is Wiebke and I’m waiting.”',hu:'Az Északi-tengernél múlt héten találtak egy palackot, amelyben egy cédula volt. Egy kislány írta harminc éve: „Aki ezt olvassa, kérem, válaszoljon. Wiebkének hívnak, és várok.”'},
{who:'Sprecherin',de:'Der Finder, ein junger Koch, wandte sich an unser Radio. Nachdem wir den Namen genannt hatten, klingelte nach nur vier Minuten das Telefon. Wiebke arbeitet heute auf einem Schiff und lachte so laut, dass wir das Gespräch zweimal beginnen mussten.',en:'The finder, a young cook, turned to our radio station. After we had said the name, the phone rang only four minutes later. Today Wiebke works on a ship, and she laughed so loudly that we had to begin the conversation twice.',hu:'A megtaláló, egy fiatal szakács, a rádiónkhoz fordult. Miután bemondtuk a nevet, mindössze négy perc múlva csengett a telefon. Wiebke ma egy hajón dolgozik, és olyan hangosan nevetett, hogy kétszer kellett elkezdenünk a beszélgetést.'},
{who:'Sprecherin',de:'Am Samstag treffen sich die beiden zum ersten Mal. Der Koch bringt Fischsuppe mit, Wiebke eine neue Flasche. Sie sagt: „Eigentlich hatte ich mit einem Piraten gerechnet.“',en:'On Saturday the two are meeting for the first time. The cook is bringing fish soup, Wiebke a new bottle. She says: “Actually, I had expected a pirate.”',hu:'Szombaton találkoznak először. A szakács halászlevet hoz, Wiebke egy új palackot. Azt mondja: „Tulajdonképpen egy kalózra számítottam.”'}],
questions:[
{q:'Wie alt ist der Zettel?',en:'How old is the note?',hu:'Milyen régi a cédula?',options:['Vier Jahre','Dreizehn Jahre','Dreißig Jahre'],a:2},
{q:'Wie hat man Wiebke gefunden?',en:'How was Wiebke found?',hu:'Hogyan találták meg Wiebkét?',options:['Durch das Radio','Durch eine Zeitung','Auf einem Schiff'],a:0},
{q:'Mit wem hatte Wiebke gerechnet?',en:'Who had Wiebke expected?',hu:'Kire számított Wiebke?',options:['Mit einem Koch','Mit einem Piraten','Mit einem Kind'],a:1}]}
],
dictation:[
{de:'Der Zettel, den du suchst, klebt auf der Rückseite.',en:'The note you’re looking for is stuck to the back.',hu:'A cédula, amelyet keresel, a hátoldalára van ragasztva.'},
{de:'Nachdem der Zug gebremst hatte, wurde es ganz still.',en:'After the train had braked, it became very quiet.',hu:'Miután a vonat fékezett, egészen csend lett.'},
{de:'Bewirb dich doch, statt nur davon zu träumen!',en:'Why don’t you apply instead of just dreaming of it!',hu:'Jelentkezz már, ahelyett, hogy csak álmodozol róla!'},
{de:'Der Absender hat vergessen, seinen Namen zu schreiben.',en:'The sender forgot to write their name.',hu:'A feladó elfelejtette odaírni a nevét.'},
{de:'Wenn die Farbe wasserfest wäre, gäbe es keinen Fleck.',en:'If the paint were waterproof, there’d be no stain.',hu:'Ha a festék vízálló lenne, nem lenne folt.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Answer an ad for an unusual job. Say why you’re the right one.',hu:'Válaszolj egy szokatlan állás hirdetésére. Írd meg, miért te vagy a megfelelő ember.'},words:['die Anzeige','sich bewerben um','das Zeugnis','sich verlassen auf','sich fürchten vor','statt'],model:'Sehr geehrte Frau Holm, ich habe Ihre Anzeige gelesen und bewerbe mich um die Stelle als Nachtwächter im Zoo. Ich habe zwar kein Zeugnis als Tierpfleger, aber ich habe drei Brüder. Seitdem fürchte ich mich vor nichts mehr. Nachts bin ich wacher als am Tag, und statt auf mein Handy zu schauen, höre ich gern zu. Man kann sich auf mich verlassen: In meinem letzten Beruf habe ich acht Jahre lang jeden Morgen um vier Brötchen gebacken. Wenn Sie möchten, könnte ich schon im März beginnen. Ich würde mich über ein Gespräch sehr freuen. Mit freundlichen Grüßen, Anton Weiler'},
{task:{en:'Write a letter to somebody you haven’t seen for years. Mix the past tenses.',hu:'Írj levelet valakinek, akit évek óta nem láttál. Keverd a múlt időket.'},words:['schreiben an','sich bedanken für','der Helm','bremsen','eigentlich','zum ersten Mal'],model:'Liebe Rosa, eigentlich wollte ich schon vor zehn Jahren an dich schreiben. Gestern habe ich beim Aufräumen deinen alten Helm gefunden, und plötzlich war alles wieder da: der Sommer, in dem du mir das Radfahren beigebracht hast, der steile Weg und mein Schreien. Du hattest mir erklärt, wie man bremst, aber ich hatte nicht zugehört. Als ich im Fluss lag, hast du zuerst gelacht und mich dann herausgeholt. Damals habe ich mich nie dafür bedankt. Das mache ich jetzt zum ersten Mal. Wohnst du noch in dem Haus mit der blauen Tür? Ich würde dich so gern besuchen. Deine Lotte'},
{task:{en:'Tell the story of an object that was lost and came back. Use at least five connectors.',hu:'Mesélj egy tárgyról, amely elveszett, és visszakerült. Használj legalább öt kötőszót.'},words:['das Fundbüro','die Brille','der Bahnsteig','sich wenden an','erschöpft','der Koffer'],model:'Als ich im Mai nach Wien fuhr, war ich so erschöpft, dass ich meine Brille im Zug vergaß. Ich merkte es erst auf dem Bahnsteig, weil ich die Uhr nicht lesen konnte. Zuerst wandte ich mich an das Fundbüro, aber dort gab es nur eine Brille mit Sternen. Trotzdem nahm ich sie mit, denn sie war besser als nichts. Nachdem ich eine Woche lang wie ein Rockstar ausgesehen hatte, kam ein Paket. Eine Frau, die neben mir gesessen hatte, hatte meine Brille in ihrem Koffer gefunden. „Meine hat Sterne“, schrieb sie. „Haben Sie die vielleicht gesehen?“'}
]
});
