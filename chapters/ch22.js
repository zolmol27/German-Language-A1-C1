/* ==========================================================================
   Chapter 22, level B1: Die Wohnung ohne Küche (The flat without a kitchen)
   Grammar: dass and ob; indirect questions; the infinitive with zu; verbs with
   a fixed preposition (suchen nach, sich kümmern um, abhängen von …).
   Listening: a voicemail, an announcement, a conversation, a radio item.
   Content only; the page is ch22.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch22',n:22,level:'B1',
title:'Die Wohnung ohne Küche',
titles:{en:'The flat without a kitchen',hu:'A lakás konyha nélkül'},
blurb:{en:'Forty people want the same flat. The landlady has only one question: can you cook without a stove?',hu:'Negyven ember akarja ugyanazt a lakást. A tulajdonosnőnek egyetlen kérdése van: tudsz tűzhely nélkül főzni?'},
names:['Nora','Brandt'],

/* ---------- Story ---------- */
pages:
[
["Nora wohnte seit zwei Wochen in der Pension und träumte von einer eigenen Wohnung. Elf hatte sie schon besichtigt. Eine lag im Keller, eine roch nach Fisch, und in einer saß der alte Mieter noch in der Badewanne. Alle Vermieter hatten versprochen, bald anzurufen. Angerufen hatte niemand.",
"Dann fand sie diese Anzeige: „Zwei Zimmer, hell, Balkon, günstig. Küche: Sehen Sie selbst!“",
"Zur Besichtigung kamen vierzig Leute. Sie standen im Treppenhaus bis auf die Straße. Oben wartete Frau Brandt, die Vermieterin, eine kleine Frau mit roter Brille. „Ich weiß, dass Sie alle pünktlich bezahlen und nie laut sind“, sagte sie. „Das sagt nämlich jeder. Ich möchte nur wissen, ob Sie kochen können.“ Alle nickten. Ein junger Mann nickte so stark, dass er seinen Hut verlor.",
"„Und ich möchte wissen, wo die Küche ist!“, rief ein Mann aus dem Zimmer hinten links. Es war leer. Kein Herd, kein Kühlschrank, [nicht einmal|not even|még … sem] eine Spüle. Aus der Wand hingen drei Kabel.",
"„In Deutschland ist das ganz normal“, erklärte Frau Brandt. „Hier bringt man seine Küche mit.“",
"„Wissen Sie, was das kostet?“, fragte der Mann und ging. Zwanzig Leute gingen mit. Die anderen wollten wissen, ob die Miete dann niedriger ist.",
"Nora fragte nichts. Sie stand am Fenster und interessierte sich für den Balkon. Dort wuchs Basilikum in einem gelben Gummistiefel.",
"„Es hängt alles von einer Sache ab“, sagte Frau Brandt. „Kochen Sie heute Abend für mich. Hier, in diesem Zimmer. Um sieben habe ich Hunger.“",
"„Ohne Herd?“",
"„Ohne Herd.“",
"Danach war das Treppenhaus ziemlich leer. Übrig blieben ein Student, ein Paar und Nora."],
["Nora versuchte, ruhig zu bleiben. In ihrem Koffer hatte sie ein Messer, eine Taschenlampe und ihren Regenschirm, aber kein Rezept. Den Wasserkocher lieh sie sich in der Pension. Außerdem bat sie die Nachbarn um Hilfe.",
"Im ersten Stock öffnete ein alter Mann. „Können Sie mir sagen, ob Sie Zwiebeln haben?“, fragte sie.",
"„Das kommt darauf an“, antwortete er. „Was haben Sie denn damit vor?“",
"Um sieben war Frau Brandt da. Der Student hatte vergessen einzukaufen. Stattdessen hatte er eine Pizza bestellt. Das Paar konnte sich nicht auf ein Gericht einigen und stritt noch im Treppenhaus.",
"In Noras Zimmer war es dunkel. Der Koffer war der Tisch. Der Regenschirm hing offen unter der Decke und drehte sich langsam. Darin lag die Taschenlampe, und über die Wände zogen hellblaue Wolken. Es roch nach Zitrone und Basilikum. „Couscous“, sagte Nora. „Dafür braucht man nur heißes Wasser.“",
"Frau Brandt aß zwei Teller, ohne ein Wort zu sagen. Dann legte sie die Gabel weg. „Wissen Sie, wie lange ich schon nach jemandem suche? Vier Monate! Alle wollen eine Küche. Kochen will niemand. Können Sie sich vorstellen, hier zu wohnen?“",
"„An die Kabel muss ich mich erst gewöhnen“, sagte Nora. „Aber ich habe keine Lust, noch länger zu suchen.“",
"Sie einigten sich auf vierhundert Euro Miete und jeden Freitag ein Abendessen.",
"Am Samstag klingelte es. Vor der Tür standen Frau Brandt, der alte Mann mit den Zwiebeln und ein Herd. Der Herd war weiß, sauber und fast neu.",
"„Der stand die ganze Zeit bei mir im Keller“, sagte Frau Brandt zufrieden. „Ich wollte nur wissen, wer auch ohne ihn kocht.“",
"„Und wer kümmert sich um den Anschluss?“, fragte Nora.",
"Der alte Mann hob seinen Werkzeugkasten. „Das hängt davon ab“, sagte er, „was es zu essen gibt.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Nora":["Nora","Nora"],"Noras":["Nora’s","Nora … -ja"],"wohnte":["lived","lakott"],"Pension":["guesthouse","panzió"],"träumte":["(träumen von) dreamed","(träumen von) álmodozott"],"Wohnung":["flat","lakás"],
"besichtigt":["viewed, looked at","megnézett"],"Keller":["cellar, basement","pince"],"roch":["smelled","szaglott, illatozott"],"Fisch":["fish","hal"],"Mieter":["tenant","bérlő"],"Badewanne":["bathtub","fürdőkád"],
"Vermieter":["landlords","főbérlők"],"versprochen":["promised","megígérte"],"anzurufen":["to phone","telefonálni"],"Angerufen":["phoned","telefonált"],
"Anzeige":["ad, advertisement","hirdetés"],"hell":["bright","világos"],"Balkon":["balcony","erkély"],"günstig":["good value, cheap","kedvező árú"],"Küche":["kitchen","konyha"],"Besichtigung":["viewing","lakásnézés"],
"vierzig":["forty","negyven"],"Treppenhaus":["stairwell","lépcsőház"],"wartete":["was waiting","várt"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"Vermieterin":["landlady","főbérlőnő"],"Brille":["glasses","szemüveg"],
"pünktlich":["on time","pontosan"],"bezahlen":["pay","fizetnek"],"nämlich":["you see (gives the reason)","ugyanis"],"kochen":["to cook","főzni"],"nickten":["nodded","bólintottak"],"nickte":["nodded","bólogatott"],"stark":["hard, strongly","erősen"],"Hut":["hat","kalap"],"verlor":["lost","elvesztette"],
"hinten":["at the back","hátul"],"Herd":["stove","tűzhely"],"Kühlschrank":["fridge","hűtőszekrény"],"Spüle":["sink","mosogató"],"Wand":["wall","fal"],"Wände":["walls","falak"],"hingen":["were hanging","lógtak"],"Kabel":["cables","kábelek"],
"Deutschland":["Germany","Németország"],"normal":["normal","normális"],"bringt":["(bringt … mit) brings along","(bringt … mit) magával hozza"],"erklärte":["explained","magyarázta"],"kostet":["costs","kerül valamennyibe"],"Miete":["rent","lakbér"],"niedriger":["lower","alacsonyabb"],
"interessierte":["(sich interessieren für) was interested in","(sich interessieren für) érdeklődött"],"wuchs":["was growing","nőtt"],"Basilikum":["basil","bazsalikom"],"gelben":["yellow","sárga"],"Gummistiefel":["rubber boot","gumicsizma"],
"hängt":["(abhängen von) depends on","(abhängen von) függ valamitől"],"Hunger":["hunger; (Hunger haben) to be hungry","éhség; (Hunger haben) éhes"],"ziemlich":["rather, pretty","meglehetősen"],"Übrig":["(übrig bleiben) to be left","(übrig bleiben) megmaradni"],
"blieben":["were left, stayed","maradtak"],"Student":["student","egyetemista"],"Paar":["couple","pár"],"versuchte":["tried","megpróbált"],"ruhig":["calm","nyugodt"],"Koffer":["suitcase","bőrönd"],"Messer":["knife","kés"],
"Taschenlampe":["torch","zseblámpa"],"Regenschirm":["umbrella","esernyő"],"Rezept":["recipe","recept"],"Wasserkocher":["kettle","vízforraló"],"lieh":["(sich leihen) borrowed","(sich leihen) kölcsönkért"],"bat":["(bitten um) asked for","(bitten um) kért"],
"Nachbarn":["neighbours","szomszédok"],"Hilfe":["help","segítség"],"Stock":["floor, storey","emelet"],"öffnete":["opened","kinyitotta az ajtót"],"Zwiebeln":["onions","hagymák"],"darauf":["(es kommt darauf an) it depends","(es kommt darauf an) attól függ"],
"vergessen":["forgotten","elfelejtett"],"einzukaufen":["to go shopping","bevásárolni"],"Stattdessen":["instead","ehelyett"],"Pizza":["pizza","pizza"],"bestellt":["ordered","rendelt"],"Gericht":["dish","étel"],"einigen":["(sich einigen auf) to agree on","(sich einigen auf) megegyezni valamiben"],
"einigten":["(sich einigen auf) agreed on","(sich einigen auf) megegyeztek"],"stritt":["was arguing","veszekedett"],"dunkel":["dark","sötét"],"hing":["hung, was hanging","lógott"],"offen":["open","nyitva"],"Decke":["ceiling","mennyezet"],
"drehte":["(sich drehen) turned","(sich drehen) forgott"],"Darin":["in it","benne"],"zogen":["drifted, moved","vonultak"],"hellblaue":["light blue","világoskék"],"Wolken":["clouds","felhők"],"Zitrone":["lemon","citrom"],"Couscous":["couscous","kuszkusz"],
"Dafür":["for that","ahhoz"],"heißes":["hot","forró"],"aß":["ate","evett"],"Teller":["plates","tányér"],"Gabel":["fork","villa"],"suche":["(suchen nach) am looking for","(suchen nach) keresek"],"suchen":["to search","keresni"],"vorstellen":["(sich vorstellen) to imagine","(sich vorstellen) elképzelni"],
"wohnen":["to live","lakni"],"gewöhnen":["(sich gewöhnen an) to get used to","(sich gewöhnen an) hozzászokni"],"Lust":["(Lust haben) to feel like it","(Lust haben) kedve van hozzá"],"länger":["longer","tovább"],"vierhundert":["four hundred","négyszáz"],"Euro":["euros","euró"],
"Abendessen":["dinner","vacsora"],"klingelte":["(es klingelte) the doorbell rang","(es klingelte) csengettek"],"sauber":["clean","tiszta"],"zufrieden":["satisfied, contentedly","elégedetten"],"kocht":["cooks","főz"],"kümmert":["(sich kümmern um) sees to","(sich kümmern um) intézi, gondoskodik"],
"Anschluss":["connection (of the stove)","bekötés"],"hob":["lifted","felemelte"],"Werkzeugkasten":["toolbox","szerszámosláda"],"davon":["(das hängt davon ab) that depends","(das hängt davon ab) attól függ"],"essen":["(to) eat","enni"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'Looking for a flat',hu:'Lakáskeresés'},words:[
{de:'die Anzeige',en:'the ad',hu:'hirdetés'},
{de:'die Besichtigung',en:'the viewing',hu:'lakásnézés',forms:['Zur Besichtigung']},
{de:'die Miete',en:'the rent',hu:'lakbér'},
{de:'der Mieter',en:'the tenant',hu:'bérlő'},
{de:'die Vermieterin',en:'the landlady',hu:'főbérlőnő',note:{en:'Man: der Vermieter.',hu:'Férfi: der Vermieter.'}},
{de:'der Balkon',en:'the balcony',hu:'erkély'},
{de:'der Keller',en:'the cellar, basement',hu:'pince'},
{de:'das Treppenhaus',en:'the stairwell',hu:'lépcsőház'}]},
{name:{en:'In the kitchen',hu:'A konyhában'},words:[
{de:'der Herd',en:'the stove, cooker',hu:'tűzhely'},
{de:'der Kühlschrank',en:'the fridge',hu:'hűtőszekrény'},
{de:'die Spüle',en:'the sink',hu:'mosogató'},
{de:'der Wasserkocher',en:'the kettle',hu:'vízforraló'},
{de:'das Rezept',en:'the recipe',hu:'recept'},
{de:'das Gericht',en:'the dish, meal',hu:'fogás, étel',note:{en:'das Gericht is also a court of law.',hu:'A das Gericht bíróságot is jelent.'}},
{de:'die Zwiebel',en:'the onion',hu:'hagyma',forms:['Zwiebeln']},
{de:'die Taschenlampe',en:'the torch',hu:'zseblámpa'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'suchen nach',en:'to search for',hu:'keresni valamit',c:'Dat',forms:['suche','gesucht'],note:{en:'Also without nach: Ich suche eine Wohnung. With nach it sounds longer and harder.',hu:'nach nélkül is jó: Ich suche eine Wohnung. A nach hosszabb, nehezebb keresést sejtet.'}},
{de:'sich kümmern um',en:'to look after, see to',hu:'gondoskodni valamiről',c:'Akk',forms:['kümmert','gekümmert']},
{de:'sich interessieren für',en:'to be interested in',hu:'érdeklődni valami iránt',c:'Akk',forms:['interessierte','interessiert']},
{de:'träumen von',en:'to dream of',hu:'álmodozni valamiről',c:'Dat',forms:['träumte','geträumt']},
{de:'bitten um',en:'to ask for (a favour, help)',hu:'kérni valamit',c:'Akk',forms:['bat','gebeten'],note:{en:'fragen nach: you want information. bitten um: you want help or a thing.',hu:'fragen nach: információt kérsz. bitten um: segítséget vagy dolgot kérsz.'}},
{de:'sich gewöhnen an',en:'to get used to',hu:'hozzászokni valamihez',c:'Akk',forms:['gewöhnen','gewöhnt']},
{de:'abhängen von',en:'to depend on',hu:'függni valamitől',c:'Dat',sep:'ab',forms:['hängt … ab','abhängt']},
{de:'sich einigen auf',en:'to agree on (after talking)',hu:'megegyezni valamiben',c:'Akk',forms:['einigten','geeinigt']}]},
{name:{en:'What people do',hu:'Amit az emberek csinálnak'},words:[
{de:'besichtigen',en:'to view, look round',hu:'megnézni (lakást)',forms:['besichtigt']},
{de:'versuchen',en:'to try',hu:'megpróbálni',forms:['versuchte','versucht']},
{de:'bestellen',en:'to order',hu:'rendelni',forms:['bestellt']},
{de:'streiten',en:'to argue, quarrel',hu:'veszekedni',forms:['stritt','gestritten']},
{de:'klingeln',en:'to ring (the doorbell)',hu:'csengetni',forms:['klingelte','geklingelt']},
{de:'vorhaben',en:'to have plans, intend',hu:'tervezni, szándékozni',sep:'vor',forms:['haben … vor','vor','vorgehabt']},
{de:'sich vorstellen',en:'to imagine',hu:'elképzelni',sep:'vor',forms:['vorstellen','vorgestellt'],note:{en:'Ich stelle mir das vor: I imagine it. Ich stelle mich vor: I introduce myself.',hu:'Ich stelle mir das vor: elképzelem. Ich stelle mich vor: bemutatkozom.'}},
{de:'sich leihen',en:'to borrow',hu:'kölcsönkérni',ok:['sich ausleihen'],forms:['lieh','leiht','geliehen']}]},
{name:{en:'Describing and connecting',hu:'Leírni és összekötni'},words:[
{de:'hell',en:'bright, light',hu:'világos'},
{de:'günstig',en:'good value',hu:'kedvező árú',ok:['preiswert']},
{de:'niedrig',en:'low',hu:'alacsony (ár, szám)',forms:['niedriger']},
{de:'zufrieden',en:'satisfied',hu:'elégedett'},
{de:'außerdem',en:'besides, what’s more',hu:'ezenkívül'},
{de:'stattdessen',en:'instead (of that)',hu:'ehelyett'},
{de:'es kommt darauf an',en:'it depends',hu:'attól függ',ok:['das kommt darauf an','es hängt davon ab'],forms:['Das kommt darauf an']},
{de:'Lust haben',en:'to feel like doing something',hu:'kedve van valamihez',forms:['habe keine Lust','hast du Lust']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'dass and ob',hu:'dass és ob'},
targets:['dass Sie alle pünktlich bezahlen','ob Sie kochen können','ob die Miete dann niedriger ist','ob Sie Zwiebeln haben'],
text:{en:'dass introduces a fact: Ich weiß, dass er kommt. ob introduces an open yes-or-no question: Ich weiß nicht, ob er kommt. Both send the verb to the end. Careful: English “if” is ob when you could also say “whether”. wenn means “when” or “on condition that”.',hu:'A dass tényt vezet be: Ich weiß, dass er kommt. Az ob nyitott eldöntendő kérdést: Ich weiß nicht, ob er kommt. Mindkettő a végére küldi az igét. Vigyázz: ahol magyarul „vajon” vagy „-e” áll (jön-e), ott ob kell, nem wenn.'},
table:[['','','','das Verb'],['Ich weiß,','*dass*','du viel Arbeit','*hast*.'],['Ich hoffe,','*dass*','wir uns bald','*sehen*.'],['Ich weiß nicht,','*ob*','er heute','*kommt*.'],['Sie fragt,','*ob*','das Zimmer frei','*ist*.']],
examples:[{de:'Ich finde es schade, dass du schon gehen musst.',en:'I think it’s a pity that you have to go already.',hu:'Kár, hogy már menned kell.'},{de:'Der Vermieter fragt, ob ich ein Haustier habe.',en:'The landlord is asking whether I have a pet.',hu:'A főbérlő azt kérdezi, van-e háziállatom.'},{de:'Ob das klappt, weiß niemand.',en:'Nobody knows whether that will work.',hu:'Senki sem tudja, hogy sikerül-e.'}],
drill:[{en:'I know that you work a lot.',hu:'Tudom, hogy sokat dolgozol.',de:'Ich weiß, ___ du viel arbeitest.',a:'dass'},
{en:'Do you know whether the shop is still open?',hu:'Tudod, hogy nyitva van-e még a bolt?',de:'Weißt du, ___ der Laden noch offen ist?',a:'ob'},
{en:'He’s asking whether the flat is still free.',hu:'Azt kérdezi, szabad-e még a lakás. (férfi)',de:'Er fragt, ob die Wohnung noch frei ___.',a:'ist'},
{en:'I hope that you’ll like it here.',hu:'Remélem, hogy tetszeni fog neked itt.',de:'Ich hoffe, dass es dir hier ___.',a:'gefällt',ok:['gefallen wird']},
{en:'I’m not sure whether I’ll have time tomorrow.',hu:'Nem vagyok biztos benne, hogy holnap ráérek-e.',de:'Ich bin nicht sicher, ___ ich morgen Zeit habe.',a:'ob'}]},
{title:{en:'Indirect questions: Wissen Sie, wo …?',hu:'Függő kérdések: Wissen Sie, wo …?'},
targets:['wo die Küche ist','was das kostet','wie lange ich schon nach jemandem suche','wer auch ohne ihn kocht'],
text:{en:'A question inside another sentence is more polite: Können Sie mir sagen, wo …? The question word stays, and the verb moves to the end. Without a question word, use ob.',hu:'A mondatba épített kérdés udvariasabb: Können Sie mir sagen, wo …? A kérdőszó megmarad, az ige a végére kerül. Ha nincs kérdőszó, ob áll.'},
table:[['Direkt','Indirekt'],['Wo *ist* der Bahnhof?','Wissen Sie, *wo* der Bahnhof *ist*?'],['Was *kostet* das?','Können Sie mir sagen, *was* das *kostet*?'],['Wann *hat* er angerufen?','Ich weiß nicht, *wann* er angerufen *hat*.'],['*Ist* hier noch frei?','Wissen Sie, *ob* hier noch frei *ist*?']],
examples:[{de:'Weißt du noch, wie das Restaurant hieß?',en:'Do you still remember what the restaurant was called?',hu:'Emlékszel még, hogy hívták az éttermet?'},{de:'Ich verstehe nicht, warum das so lange dauert.',en:'I don’t understand why it’s taking so long.',hu:'Nem értem, miért tart ilyen sokáig.'},{de:'Können Sie mir sagen, an wen ich mich wenden soll?',en:'Can you tell me who I should turn to? (polite)',hu:'Meg tudná mondani, kihez forduljak?'}],
drill:[{en:'Do you know where the key is?',hu:'Tudod, hol van a kulcs?',de:'Weißt du, ___ der Schlüssel liegt?',a:'wo'},
{en:'Can you tell me when the next bus is coming? (polite)',hu:'Meg tudná mondani, mikor jön a következő busz?',de:'Können Sie mir sagen, wann der nächste Bus ___?',a:'kommt',ok:['fährt']},
{en:'I don’t know how much the flat costs.',hu:'Nem tudom, mennyibe kerül a lakás.',de:'Ich weiß nicht, wie viel die Wohnung ___.',a:'kostet'},
{en:'She wants to know who is taking the rubbish out.',hu:'Azt akarja tudni, ki viszi le a szemetet. (nő)',de:'Sie möchte wissen, ___ den Müll runterbringt.',a:'wer'},
{en:'I don’t understand why he was on the phone for so long.',hu:'Nem értem, miért telefonált olyan sokáig. (férfi)',de:'Ich verstehe nicht, warum er so lange telefoniert ___.',a:'hat'}]},
{title:{en:'The infinitive with zu',hu:'Főnévi igenév zu-val'},
targets:['versuchte ruhig zu bleiben','vergessen einzukaufen','ohne ein Wort zu sagen','noch länger zu suchen','hier zu wohnen'],
text:{en:'After verbs like versuchen, vergessen, hoffen, anfangen, after Lust, Zeit, Angst haben, and after es ist schön, schwer, möglich …, the second verb takes zu and goes to the end. With separable verbs, zu slips in between: einzukaufen. No zu after können, müssen, wollen, dürfen, sollen, lassen, sehen, hören.',hu:'A versuchen, vergessen, hoffen, anfangen igék után, a Lust, Zeit, Angst haben után, és az es ist schön, schwer, möglich … után a második ige zu-t kap, és a végére kerül. Elváló igekötőnél a zu középre kerül: einzukaufen. Nincs zu a können, müssen, wollen, dürfen, sollen, lassen, sehen, hören után.'},
table:[['mit *zu*','ohne zu'],['Ich versuche, leise *zu* sein.','Ich *muss* leise sein.'],['Ich habe Zeit, dir *zu* helfen.','Ich *kann* dir helfen.'],['Vergiss nicht, ein*zu*kaufen!','Ich *will* einkaufen.'],['Er geht, *ohne* etwas *zu* sagen.','Er *lässt* mich warten.']],
examples:[{de:'Hast du Lust, heute ins Kino zu gehen?',en:'Do you feel like going to the cinema today?',hu:'Van kedved ma moziba menni?'},{de:'Ich habe vergessen, dich anzurufen.',en:'I forgot to call you.',hu:'Elfelejtettelek felhívni.'},{de:'Es ist schön, wieder zu Hause zu sein.',en:'It’s nice to be home again.',hu:'Jó újra itthon lenni.'}],
drill:[{en:'I don’t feel like cooking today.',hu:'Ma nincs kedvem főzni.',de:'Ich habe heute keine Lust ___ kochen.',a:'zu'},
{en:'He’s trying to be quiet.',hu:'Próbál csendben lenni. (férfi)',de:'Er versucht, leise zu ___.',a:'sein'},
{en:'Don’t forget to lock the door.',hu:'Ne felejtsd el bezárni az ajtót.',de:'Vergiss nicht, die Tür ___.',a:'abzuschließen',ok:['zuzuschließen','abzusperren'],tip:{en:'abschließen: zu goes in the middle.',hu:'abschließen: a zu középre kerül.'}},
{en:'I still have to go shopping today.',hu:'Ma még be kell vásárolnom.',de:'Ich muss heute noch ___.',a:'einkaufen',tip:{en:'No zu after müssen.',hu:'müssen után nincs zu.'}},
{en:'It isn’t easy to find a flat here.',hu:'Nem könnyű itt lakást találni.',de:'Es ist nicht leicht, hier eine Wohnung ___ finden.',a:'zu'}]},
{title:{en:'More verbs with a fixed preposition',hu:'Még több vonzatos ige'},
targets:['träumte von einer eigenen Wohnung','interessierte sich für den Balkon','bat sie die Nachbarn um Hilfe','einigten sich auf vierhundert Euro','kümmert sich um den Anschluss','Das hängt davon ab'],
text:{en:'von, nach, mit, zu always take the Dativ; für, um always the Akkusativ. With an and auf it is almost always the Akkusativ in these pairs. If a whole sentence follows instead of a noun, da- points to it: Das hängt davon ab, was es zu essen gibt.',hu:'A von, nach, mit, zu mindig Dativot kér; a für, um mindig Akkusativot. Az an és az auf ezekben a párokban szinte mindig Akkusativval áll. Ha főnév helyett egész mondat következik, a da- mutat rá: Das hängt davon ab, was es zu essen gibt.'},
table:[['','+ Akkusativ','','+ Dativ'],['sich interessieren','*für* den Garten','träumen','*von* einem Haus'],['sich kümmern, bitten','*um* den Müll','abhängen','*vom* Wetter'],['sich gewöhnen','*an* den Lärm','suchen','*nach* dem Schlüssel'],['sich einigen','*auf* einen Preis','','']],
examples:[{de:'Ob wir grillen, hängt vom Wetter ab.',en:'Whether we have a barbecue depends on the weather.',hu:'Az időjárástól függ, hogy grillezünk-e.'},{de:'Darf ich dich um etwas bitten?',en:'May I ask you for something?',hu:'Kérhetek tőled valamit?'},{de:'Daran habe ich mich schnell gewöhnt.',en:'I got used to that quickly.',hu:'Ahhoz gyorsan hozzászoktam.'}],
drill:[{en:'Are you interested in music?',hu:'Érdekel a zene?',de:'Interessierst du dich ___ Musik?',a:'für'},
{en:'What do you dream of?',hu:'Miről álmodozol?',de:'___ träumst du?',a:'Wovon',ok:['Von was']},
{en:'Who’s looking after the flowers?',hu:'Ki gondoskodik a virágokról?',de:'Wer kümmert sich ___ die Blumen?',a:'um'},
{en:'I can’t get used to the noise.',hu:'Nem tudom megszokni a zajt.',de:'Ich kann mich nicht ___ den Lärm gewöhnen.',a:'an'},
{en:'They agreed on Friday.',hu:'Péntekben egyeztek meg.',de:'Sie haben sich ___ Freitag geeinigt.',a:'auf'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'A call about the flat',hu:'Telefon a lakás ügyében'},lines:[
{who:'Omar',de:'Guten Tag, ich rufe wegen Ihrer Anzeige an.',en:'Hello, I’m calling about your ad. (polite)',hu:'Jó napot! A hirdetése miatt telefonálok.'},
{who:'Frau Roth',de:'Ah, die Zweizimmerwohnung in der Gartenstraße?',en:'Ah, the two-room flat in Gartenstraße?',hu:'Á, a kétszobás lakás a Gartenstraßéban?'},
{who:'Omar',de:'Genau die. Ich wollte fragen, ob sie noch frei ist.',en:'That’s the one. I wanted to ask whether it’s still free.',hu:'Pontosan. Azt szeretném kérdezni, szabad-e még.'},
{who:'Frau Roth',de:'Im Moment ja. Können Sie morgen um fünf zur Besichtigung kommen?',en:'At the moment, yes. Can you come to view it at five tomorrow? (polite)',hu:'Jelenleg igen. El tud jönni holnap ötkor megnézni?'},
{who:'Omar',de:'Leider arbeite ich bis sechs. Geht es auch etwas später?',en:'Unfortunately I work until six. Would a little later be possible?',hu:'Sajnos hatig dolgozom. Lehetne kicsit később is?'},
{who:'Frau Roth',de:'Gut, dann um halb sieben. Wissen Sie, wie Sie zu uns kommen?',en:'All right, half past six then. Do you know how to get to us? (polite)',hu:'Jó, akkor fél hétkor. Tudja, hogyan jut el hozzánk?'},
{who:'Omar',de:'Ja, mit der Linie vier. Vielen Dank und bis morgen!',en:'Yes, with line four. Thank you very much and see you tomorrow!',hu:'Igen, a négyes vonallal. Nagyon köszönöm, viszlát holnap!'}]},
{title:{en:'Three people, one dinner',hu:'Három ember, egy vacsora'},lines:[
{who:'Mia',de:'Ich habe Hunger. Hat jemand Lust zu kochen?',en:'I’m hungry. Does anybody feel like cooking?',hu:'Éhes vagyok. Van kedve valakinek főzni?'},
{who:'Jan',de:'Das kommt darauf an, was wir im Kühlschrank haben.',en:'That depends on what we have in the fridge.',hu:'Attól függ, mi van a hűtőben.'},
{who:'Mia',de:'Eine Zwiebel und ein halbes Glas Senf.',en:'One onion and half a jar of mustard.',hu:'Egy hagyma és egy fél üveg mustár.'},
{who:'Jan',de:'Daraus kann nicht einmal ich etwas machen.',en:'Not even I can make something out of that.',hu:'Abból még én sem tudok semmit csinálni.'},
{who:'Ella',de:'Dann bestellen wir eben. Können wir uns auf Pizza einigen?',en:'Then we’ll just order. Can we agree on pizza?',hu:'Akkor rendelünk. Megegyezhetünk a pizzában?'},
{who:'Mia',de:'Ja! Aber bitte ohne Zwiebeln, davon habe ich genug.',en:'Yes! But no onions please, I’ve got enough of those.',hu:'Igen! De hagyma nélkül, kérlek, abból van elég.'}]}
],
sort:[
{title:{en:'What comes next: dass or ob?',hu:'Mi következik: dass vagy ob?'},buckets:['dass','ob'],items:[['Ich bin sicher, …',0],['Ich frage mich, …',1],['Ich glaube, …',0],['Er möchte wissen, …',1],['Es tut mir leid, …',0],['Niemand kann mir sagen, …',1],['Ich hoffe, …',0],['Sie hat gefragt, …',1],['Es ist schön, …',0],['Ich habe keine Ahnung, …',1]]},
{title:{en:'With zu or without?',hu:'zu-val vagy nélküle?'},buckets:[{en:'with zu',hu:'zu-val'},{en:'without zu',hu:'zu nélkül'}],items:[['Ich versuche, …',0],['Ich muss …',1],['Ich habe Lust, …',0],['Ich lasse dich …',1],['Ich habe vergessen, …',0],['Ich darf …',1],['Es ist schwer, …',0],['Ich höre dich …',1],['Ich habe Angst, …',0],['Ich möchte …',1],['Ich habe vor, …',0],['Ich kann …',1]]}
],
spot:[
{de:'Weißt du, wo ist mein Handy?',bad:'ist',fix:'Weißt du, wo mein Handy ist?',en:'Do you know where my phone is?',hu:'Tudod, hol van a telefonom?',why:{en:'in an indirect question the verb goes to the end',hu:'a függő kérdésben az ige a végére kerül'}},
{de:'Ich glaube, das er recht hat.',bad:'das',fix:'Ich glaube, dass er recht hat.',en:'I think that he’s right.',hu:'Azt hiszem, igaza van. (férfi)',why:{en:'the connector is written dass',hu:'a kötőszót dass-nak írjuk'}},
{de:'Wir wissen nicht, wenn die Wohnung noch frei ist.',bad:'wenn',fix:'Wir wissen nicht, ob die Wohnung noch frei ist.',en:'We don’t know if the flat is still free.',hu:'Nem tudjuk, szabad-e még a lakás.',why:{en:'if = whether, so ob',hu:'szabad-e: eldöntendő kérdés, tehát ob'}},
{de:'Ich muss heute noch zu einkaufen.',bad:'zu',fix:'Ich muss heute noch einkaufen.',en:'I still have to go shopping today.',hu:'Ma még be kell vásárolnom.',why:{en:'no zu after müssen',hu:'müssen után nincs zu'}},
{de:'Er träumt über einem eigenen Haus.',bad:'über',fix:'Er träumt von einem eigenen Haus.',en:'He dreams of a house of his own.',hu:'Saját házról álmodozik. (férfi)',why:{en:'träumen takes von',hu:'a träumen vonzata von'}},
{de:'Ich habe mich schon auf den Lärm gewöhnt.',bad:'auf',fix:'Ich habe mich schon an den Lärm gewöhnt.',en:'I’ve already got used to the noise.',hu:'Már hozzászoktam a zajhoz.',why:{en:'sich gewöhnen takes an',hu:'a sich gewöhnen vonzata an'}},
{de:'Es ist schön, dich wieder sehen.',bad:'sehen',fix:'Es ist schön, dich wieder zu sehen.',en:'It’s nice to see you again.',hu:'Jó újra látni téged.',why:{en:'after es ist schön the verb needs zu',hu:'es ist schön után zu kell az ige elé'}},
{de:'Darf ich Sie für einen Gefallen bitten?',bad:'für',fix:'Darf ich Sie um einen Gefallen bitten?',en:'May I ask you a favour? (polite)',hu:'Kérhetek Öntől egy szívességet?',why:{en:'to ask somebody for something is bitten um',hu:'kérni valamit: bitten um'}}
],
truefalse:[
{de:'Nora hat schon elf Wohnungen gesehen.',ok:true,en:'Nora has already seen eleven flats.',hu:'Nora már tizenegy lakást látott.'},
{de:'Die Wohnung hat keinen Balkon.',ok:false,en:'The flat has no balcony.',hu:'A lakásnak nincs erkélye.',why:{en:'It has one, with basil in a rubber boot.',hu:'Van, bazsalikommal egy gumicsizmában.'}},
{de:'Frau Brandt möchte wissen, ob die Leute kochen können.',ok:true,en:'Ms Brandt wants to know whether the people can cook.',hu:'Brandt asszony azt akarja tudni, tudnak-e főzni az emberek.'},
{de:'Der Student kocht eine Suppe.',ok:false,en:'The student makes a soup.',hu:'Az egyetemista levest főz.',why:{en:'He forgot to go shopping and ordered a pizza.',hu:'Elfelejtett bevásárolni, és pizzát rendelt.'}},
{de:'Nora braucht für ihr Essen nur heißes Wasser.',ok:true,en:'Nora only needs hot water for her meal.',hu:'Norának csak forró víz kell az ételéhez.'},
{de:'Das Paar kocht zusammen für Frau Brandt.',ok:false,en:'The couple cook together for Ms Brandt.',hu:'A pár együtt főz Brandt asszonynak.',why:{en:'They couldn’t agree on a dish.',hu:'Nem tudtak megegyezni egy fogásban.'}},
{de:'Nora kocht jetzt jeden Freitag.',ok:true,en:'Nora cooks every Friday now.',hu:'Nora most már minden pénteken főz.'},
{de:'Frau Brandt hat am Samstag einen neuen Herd gekauft.',ok:false,en:'Ms Brandt bought a new stove on Saturday.',hu:'Brandt asszony szombaton új tűzhelyet vett.',why:{en:'It had been in her cellar the whole time.',hu:'Egész idő alatt a pincéjében volt.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to view a flat',hu:'megnézni egy lakást',de:'eine Wohnung ___',a:'besichtigen'},
{en:'to ask for help',hu:'segítséget kérni',de:'um Hilfe ___',a:'bitten'},
{en:'to look after the garden',hu:'gondozni a kertet',de:'sich um den Garten ___',a:'kümmern'},
{en:'to ring at the door',hu:'becsöngetni',de:'an der Tür ___',a:'klingeln'},
{en:'to order a pizza',hu:'pizzát rendelni',de:'eine Pizza ___',a:'bestellen'},
{en:'to look for a solution',hu:'megoldást keresni',de:'nach einer Lösung ___',a:'suchen'},
{en:'to dream of a house by the sea',hu:'tengerparti házról álmodozni',de:'von einem Haus am Meer ___',a:'träumen'},
{en:'to be interested in art',hu:'érdeklődni a művészet iránt',de:'sich für Kunst ___',a:'interessieren'},
{en:'to agree on a date',hu:'megegyezni egy időpontban',de:'sich auf einen Termin ___',a:'einigen'},
{en:'to place an ad',hu:'hirdetést feladni',de:'eine Anzeige ___',a:'aufgeben',tip:{en:'aufgeben also means to give up.',hu:'Az aufgeben azt is jelenti: feladni valamit, abbahagyni.'}}
],
gaps:[
{en:'Eighty people answered the ad.',hu:'Nyolcvanan jelentkeztek a hirdetésre.',de:'Auf die ___ haben sich achtzig Leute gemeldet.',a:'Anzeige'},
{en:'The rent has gone up again.',hu:'Már megint emelkedett a lakbér.',de:'Die ___ ist schon wieder gestiegen.',a:'Miete'},
{en:'The milk is in the fridge.',hu:'A tej a hűtőben van.',de:'Die Milch steht im ___.',a:'Kühlschrank'},
{en:'Can I borrow your bike until tomorrow?',hu:'Kölcsönkérhetem holnapig a biciklidet?',de:'Kann ich mir bis morgen dein Fahrrad ___?',a:'leihen',ok:['ausleihen','borgen','ausborgen']},
{en:'The room is small but nice and bright.',hu:'A szoba kicsi, de szép világos.',de:'Das Zimmer ist klein, aber schön ___.',a:'hell'},
{en:'Do you have plans for Saturday yet?',hu:'Van már terved szombatra?',de:'Hast du am Samstag schon etwas ___?',a:'vor'},
{en:'The children are arguing about the last biscuit again.',hu:'A gyerekek megint az utolsó kekszen veszekednek.',de:'Die Kinder ___ schon wieder um den letzten Keks.',a:'streiten'},
{en:'Which recipe did you use for the soup?',hu:'Melyik recept szerint főzted a levest?',de:'Nach welchem ___ hast du die Suppe gekocht?',a:'Rezept'},
{en:'The doorbell rang. Can you get it?',hu:'Csengettek. Kinyitod?',de:'Es hat ___. Machst du bitte auf?',a:'geklingelt'},
{en:'Are you coming along? – It depends.',hu:'Velünk jössz? – Attól függ.',de:'Kommst du mit? – Das kommt ___ an.',a:'darauf',ok:['drauf']},
{en:'The hotel is good value, and it’s central.',hu:'A szálloda kedvező árú, és központi helyen van.',de:'Das Hotel ist ___ und liegt zentral.',a:'günstig',ok:['preiswert','billig']},
{en:'Are you happy with your new flat?',hu:'Elégedett vagy az új lakásoddal?',de:'Bist du mit deiner neuen Wohnung ___?',a:'zufrieden',ok:['glücklich']}
],

/* ---------- Build ---------- */
build:[
{en:'Do you know when the viewing starts?',hu:'Tudod, mikor kezdődik a lakásnézés?',de:'Weißt du, wann die Besichtigung anfängt?'},
{en:'I’m not interested in expensive cars.',hu:'Nem érdekelnek a drága autók.',de:'Ich interessiere mich nicht für teure Autos.',ok:['Für teure Autos interessiere ich mich nicht.']},
{en:'Do you feel like cooking together tonight?',hu:'Van kedved ma este együtt főzni?',de:'Hast du Lust, heute Abend zusammen zu kochen?',ok:['Hast du heute Abend Lust, zusammen zu kochen?']},
{en:'We have to agree on a date.',hu:'Meg kell egyeznünk egy időpontban.',de:'Wir müssen uns auf einen Termin einigen.',ok:['Auf einen Termin müssen wir uns einigen.']},
{en:'She forgot to close the window.',hu:'Elfelejtette becsukni az ablakot. (nő)',de:'Sie hat vergessen, das Fenster zuzumachen.',ok:['Das Fenster zuzumachen hat sie vergessen.']},
{en:'Can you tell me where the lift is? (polite)',hu:'Meg tudná mondani, hol van a lift?',de:'Können Sie mir sagen, wo der Aufzug ist?'},
{en:'I’ll see to the rubbish tomorrow.',hu:'Holnap elintézem a szemetet.',de:'Ich kümmere mich morgen um den Müll.',ok:['Morgen kümmere ich mich um den Müll.','Um den Müll kümmere ich mich morgen.']},
{en:'What did you dream about last night?',hu:'Miről álmodtál tegnap éjjel?',de:'Wovon hast du letzte Nacht geträumt?'},
{en:'May I ask you a favour?',hu:'Kérhetek tőled egy szívességet?',de:'Darf ich dich um einen Gefallen bitten?'},
{en:'We don’t have a table, so we eat on the floor.',hu:'Nincs asztalunk, így a padlón eszünk.',de:'Wir haben keinen Tisch, also essen wir auf dem Boden.',ok:['Wir haben keinen Tisch, wir essen also auf dem Boden.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich frage mich, ___ der Supermarkt am Sonntag offen ist.',options:['ob','dass','wenn','also'],a:0,en:'I wonder whether the supermarket is open on Sunday.',hu:'Kíváncsi vagyok, nyitva van-e vasárnap a szupermarket.',why:{en:'An open question, yes or no: ob',hu:'Nyitott, eldöntendő kérdés: ob'}},
{de:'Es freut mich sehr, ___ dir die Wohnung gefällt.',options:['ob','denn','dass','stattdessen'],a:2,en:'I’m very glad that you like the flat.',hu:'Nagyon örülök, hogy tetszik a lakás.',why:{en:'It is a fact, and the verb is at the end: dass',hu:'Ez tény, és az ige a végén áll: dass'}},
{de:'Wir wollten kochen, aber der Herd war kaputt. ___ haben wir Pizza bestellt.',options:['Denn','Weil','Außerdem','Stattdessen'],a:3,en:'We wanted to cook, but the stove was broken. Instead we ordered pizza.',hu:'Főzni akartunk, de elromlott a tűzhely. Ehelyett pizzát rendeltünk.',why:{en:'One thing takes the place of the other: stattdessen',hu:'Az egyik a másik helyére lép: stattdessen'}},
{de:'Die Wohnung ist hell und ruhig. ___ hat sie einen Balkon.',options:['Trotzdem','Außerdem','Denn','Stattdessen'],a:1,en:'The flat is bright and quiet. What’s more, it has a balcony.',hu:'A lakás világos és csendes. Ráadásul erkélye is van.',why:{en:'One more good thing: außerdem',hu:'Még egy jó tulajdonság: außerdem'}},
{de:'Niemand hat aufgemacht, ___ sind wir wieder gegangen.',options:['weil','also','denn','dass'],a:1,en:'Nobody opened the door, so we left again.',hu:'Senki sem nyitott ajtót, így elmentünk.',why:{en:'It’s the result, and the verb comes right after it: also',hu:'Ez a következmény, és rögtön utána áll az ige: also'}},
{de:'Wir nehmen die Wohnung nicht, ___ die Miete ist zu hoch.',options:['denn','weil','also','ob'],a:0,en:'We’re not taking the flat, because the rent is too high.',hu:'Nem vesszük ki a lakást, mert túl magas a bérleti díj.',why:{en:'The reason, with the verb in second place: denn',hu:'Az ok, és az ige a második helyen áll: denn'}},
{de:'Der Vermieter möchte wissen, ___ ich ein Haustier habe.',options:['wenn','dass','denn','ob'],a:3,en:'The landlord wants to know whether I have a pet.',hu:'A főbérlő azt szeretné tudni, van-e háziállatom.',why:{en:'He doesn’t know the answer yet: ob',hu:'Még nem tudja a választ: ob'}},
{de:'Ich habe gehört, ___ im dritten Stock ein Zimmer frei wird.',options:['ob','außerdem','dass','also'],a:2,en:'I’ve heard that a room is becoming free on the third floor.',hu:'Azt hallottam, hogy a harmadikon felszabadul egy szoba.',why:{en:'You are passing on a piece of news: dass',hu:'Egy hírt adsz tovább: dass'}}
],
connect:[
{x:'Du hast viel zu tun.',y:'Ich weiß das.',use:'dass',de:'Ich weiß, dass du viel zu tun hast.',ok:['Dass du viel zu tun hast, weiß ich.'],en:'I know that you have a lot to do.',hu:'Tudom, hogy sok dolgod van.'},
{x:'Ist das Zimmer noch frei?',y:'Ich möchte das wissen.',use:'ob',de:'Ich möchte wissen, ob das Zimmer noch frei ist.',ok:['Ob das Zimmer noch frei ist, möchte ich wissen.'],en:'I’d like to know whether the room is still free.',hu:'Szeretném tudni, szabad-e még a szoba.'},
{x:'Der Herd ist kaputt.',y:'Wir essen heute Brot.',use:'also',de:'Der Herd ist kaputt, also essen wir heute Brot.',ok:['Der Herd ist kaputt, wir essen also heute Brot.','Der Herd ist kaputt, wir essen heute also Brot.'],en:'The stove is broken, so we’re having bread today.',hu:'Elromlott a tűzhely, így ma kenyeret eszünk.'},
{x:'Das Zimmer ist klein.',y:'Es ist ziemlich dunkel.',use:'außerdem',de:'Das Zimmer ist klein, außerdem ist es ziemlich dunkel.',ok:['Das Zimmer ist klein, es ist außerdem ziemlich dunkel.'],en:'The room is small, and what’s more, it’s rather dark.',hu:'A szoba kicsi, ráadásul elég sötét.'},
{x:'Er kocht nie.',y:'Er bestellt jeden Abend etwas.',use:'stattdessen',de:'Er kocht nie, stattdessen bestellt er jeden Abend etwas.',ok:['Er kocht nie, er bestellt stattdessen jeden Abend etwas.'],en:'He never cooks; instead he orders something every evening.',hu:'Sosem főz, ehelyett minden este rendel valamit. (férfi)'},
{x:'Kommt sie mit?',y:'Das hängt von der Arbeit ab.',use:'ob',de:'Ob sie mitkommt, hängt von der Arbeit ab.',ok:['Es hängt von der Arbeit ab, ob sie mitkommt.','Das hängt von der Arbeit ab, ob sie mitkommt.'],en:'Whether she’s coming along depends on work.',hu:'A munkától függ, hogy velünk jön-e. (nő)'},
{x:'Die Nachbarn sind so nett.',y:'Ich freue mich darüber.',use:'dass',de:'Ich freue mich darüber, dass die Nachbarn so nett sind.',ok:['Ich freue mich, dass die Nachbarn so nett sind.','Dass die Nachbarn so nett sind, freut mich.','Darüber, dass die Nachbarn so nett sind, freue ich mich.'],en:'I’m happy that the neighbours are so nice.',hu:'Örülök, hogy ilyen kedvesek a szomszédok.'},
{x:'Ich habe den Schlüssel vergessen.',y:'Ich musste im Treppenhaus warten.',use:'also',de:'Ich habe den Schlüssel vergessen, also musste ich im Treppenhaus warten.',ok:['Ich habe den Schlüssel vergessen, ich musste also im Treppenhaus warten.'],en:'I forgot the key, so I had to wait in the stairwell.',hu:'Otthon felejtettem a kulcsot, így a lépcsőházban kellett várnom.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'Do you know where my key is?',hu:'Tudod, hol van a kulcsom?',de:'Weißt du, wo mein Schlüssel ist?',ok:['Weißt du, wo mein Schlüssel liegt?'],tip:{en:'The verb goes to the end.',hu:'Az ige a végére kerül.'}},
{en:'I dream of a flat with a balcony.',hu:'Erkélyes lakásról álmodozom.',de:'Ich träume von einer Wohnung mit Balkon.',ok:['Ich träume von einer Wohnung mit einem Balkon.']},
{en:'I don’t know if he’s at home.',hu:'Nem tudom, otthon van-e. (férfi)',de:'Ich weiß nicht, ob er zu Hause ist.',ok:['Ich weiß nicht, ob er daheim ist.','Ob er zu Hause ist, weiß ich nicht.'],tip:{en:'if = whether: ob.',hu:'„-e”: ob.'}},
{en:'Who looks after the children?',hu:'Ki gondoskodik a gyerekekről?',de:'Wer kümmert sich um die Kinder?',ok:['Wer passt auf die Kinder auf?']},
{en:'I don’t feel like working today.',hu:'Ma nincs kedvem dolgozni.',de:'Ich habe heute keine Lust zu arbeiten.',ok:['Heute habe ich keine Lust zu arbeiten.','Ich habe keine Lust, heute zu arbeiten.']},
{en:'That depends on the price.',hu:'Ez az ártól függ.',de:'Das hängt vom Preis ab.',ok:['[Das/Es] hängt [vom/von dem] Preis ab.','[Das/Es] kommt auf den Preis an.']},
{en:'She tried to open the door.',hu:'Megpróbálta kinyitni az ajtót. (nő)',de:'Sie hat versucht, die Tür zu öffnen.',ok:['Sie versuchte, die Tür [zu öffnen/aufzumachen].','Sie hat versucht, die Tür aufzumachen.']},
{en:'We agreed on a price.',hu:'Megegyeztünk egy árban.',de:'Wir haben uns auf einen Preis geeinigt.',ok:['Wir einigten uns auf einen Preis.']},
{en:'Can you tell me how much that costs?',hu:'Meg tudod mondani, mennyibe kerül?',de:'Kannst du mir sagen, wie viel das kostet?',ok:['Kannst du mir sagen, was das kostet?']},
{en:'I asked the neighbours for help.',hu:'Segítséget kértem a szomszédoktól.',de:'Ich habe die Nachbarn um Hilfe gebeten.',ok:['Ich bat die Nachbarn um Hilfe.']},
{en:'You’ll get used to the noise.',hu:'Majd hozzászoksz a zajhoz.',de:'Du wirst dich an den Lärm gewöhnen.',ok:['Du gewöhnst dich (schon/noch) an den Lärm.','Du gewöhnst dich schon an den Lärm.','Du gewöhnst dich noch an den Lärm.']},
{en:'I’m interested in this flat.',hu:'Érdekel ez a lakás.',de:'Ich interessiere mich für diese Wohnung.',ok:['Ich interessiere mich für die Wohnung.','Ich bin an dieser Wohnung interessiert.','Diese Wohnung interessiert mich.']}
],
fromStory:[
{en:'I’d just like to know whether you can cook. (polite)',hu:'Csak azt szeretném tudni, tud-e főzni. (magázva)',de:'Ich möchte nur wissen, ob Sie kochen können.'},
{en:'Do you know what that costs? (polite)',hu:'Tudja, mennyibe kerül az? (magázva)',de:'Wissen Sie, was das kostet?'},
{en:'Nora tried to stay calm.',hu:'Nora megpróbált nyugodt maradni.',de:'Nora versuchte, ruhig zu bleiben.'},
{en:'It all depends on one thing.',hu:'Minden egy dologtól függ.',de:'Es hängt alles von einer Sache ab'},
{en:'All you need for it is hot water.',hu:'Csak forró víz kell hozzá.',de:'Dafür braucht man nur heißes Wasser.'},
{en:'And who’ll see to the connection?',hu:'És ki intézi a bekötést?',de:'Und wer kümmert sich um den Anschluss?'}
],

/* ---------- Talk ---------- */
talk:{de:'Wie wohnst du, und wovon träumst du?',en:'What is your home like, and what do you dream of?',hu:'Hogyan laksz, és miről álmodozol?',
steps:[
{name:{en:'Where you live',hu:'Hol laksz'},say:['Ich wohne seit … in …','Die Wohnung ist … und außerdem …']},
{name:{en:'What you like, what you don’t',hu:'Mi tetszik, mi nem'},say:['Mir gefällt, dass …','An … musste ich mich erst gewöhnen.','Leider gibt es kein … Stattdessen …']},
{name:{en:'The home you dream of',hu:'Az álmaid otthona'},say:['Ich träume von …','Ich interessiere mich für …','Es ist mir wichtig, … zu …']},
{name:{en:'What it depends on',hu:'Mitől függ'},say:['Ob ich umziehe, hängt davon ab, …','Ich weiß noch nicht, ob …']}],
words:['dass','ob','außerdem','stattdessen','sich gewöhnen an','träumen von','abhängen von','die Miete','der Balkon','Lust haben'],
model:'Ich wohne seit vier Jahren in einer kleinen Wohnung im dritten Stock. Sie ist hell, und außerdem ist die Miete ziemlich niedrig. Mir gefällt, dass ich zu Fuß zur Arbeit gehen kann. An die Straßenbahn vor dem Fenster musste ich mich erst gewöhnen, aber heute höre ich sie nicht mehr. Leider gibt es keinen Balkon. Stattdessen habe ich einen Stuhl am Fenster, dort trinke ich morgens meinen Kaffee. Ich träume von einer Wohnung mit einer großen Küche, weil ich gern für Freunde koche. Es ist mir wichtig, genug Platz für einen langen Tisch zu haben. Ob ich bald umziehe, hängt davon ab, wie viel so eine Wohnung kostet. Im Moment habe ich keine Lust, jeden Samstag Anzeigen zu lesen. Vielleicht nächstes Jahr!'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Voicemail',hu:'Hangüzenet'},setting:{en:'A landlord leaves you a message.',hu:'Egy főbérlő üzenetet hagy neked.'},lines:[
{who:'Herr Sommer',de:'Guten Tag, hier ist Sommer. Sie haben gefragt, ob die Wohnung in der Hafenstraße noch frei ist.',en:'Hello, this is Mr Sommer. You asked whether the flat in Hafenstraße is still free. (polite)',hu:'Jó napot, itt Sommer. Ön azt kérdezte, szabad-e még a Hafenstraße-i lakás.'},
{who:'Herr Sommer',de:'Ja, das ist sie. Die Besichtigung ist am Donnerstag um 17:30 Uhr. Bitte klingeln Sie bei Weber, nicht bei Sommer, denn der alte Mieter wohnt noch dort.',en:'Yes, it is. The viewing is on Thursday at 5:30 pm. Please ring at Weber, not Sommer, because the old tenant still lives there.',hu:'Igen, szabad. A lakásnézés csütörtökön fél hatkor lesz. Kérem, Webernél csöngessen, ne Sommernél, mert a régi bérlő még ott lakik.'},
{who:'Herr Sommer',de:'Sie wollten auch wissen, was mit der Küche ist. Den Herd und die Spüle können Sie behalten, den Kühlschrank nimmt Herr Weber mit.',en:'You also wanted to know about the kitchen. You can keep the stove and the sink; Mr Weber is taking the fridge with him.',hu:'Azt is tudni szerette volna, mi a helyzet a konyhával. A tűzhelyet és a mosogatót megtarthatja, a hűtőt Weber úr elviszi.'},
{who:'Herr Sommer',de:'Und eine Bitte: Vergessen Sie nicht, Ihren Ausweis mitzubringen. Auf Wiederhören!',en:'And one request: don’t forget to bring your ID. Goodbye!',hu:'És egy kérés: ne felejtse el elhozni a személyi igazolványát. Viszonthallásra!'}],
questions:[
{q:'Wo soll man klingeln?',en:'Where should you ring?',hu:'Hol kell csöngetni?',options:['Bei Sommer','Bei Weber','Beim Nachbarn'],a:1},
{q:'Was bleibt nicht in der Wohnung?',en:'What does not stay in the flat?',hu:'Mi nem marad a lakásban?',options:['Der Herd','Die Spüle','Der Kühlschrank'],a:2},
{q:'Was soll man mitbringen?',en:'What should you bring?',hu:'Mit kell elhozni?',options:['Den Ausweis','Das Geld für die Miete','Den Schlüssel'],a:0}]},
{kind:{en:'Announcement',hu:'Bemondás'},setting:{en:'You are in a furniture shop.',hu:'Egy bútoráruházban vagy.'},lines:[
{who:'Ansage',de:'Liebe Kundinnen und Kunden, träumen Sie von einer neuen Küche? Dann kommen Sie in den zweiten Stock!',en:'Dear customers, do you dream of a new kitchen? Then come to the second floor!',hu:'Kedves vásárlóink! Új konyháról álmodoznak? Akkor jöjjenek a második emeletre!'},
{who:'Ansage',de:'Nur heute bekommen Sie zu jedem Herd einen Wasserkocher geschenkt. Sie wissen nicht, ob alles in Ihre Küche passt? Unsere Kollegin Frau Lang plant mit Ihnen am Computer, natürlich kostenlos.',en:'Only today, you get a free kettle with every stove. You don’t know whether everything will fit into your kitchen? Our colleague Ms Lang will plan it with you on the computer, free of charge of course.',hu:'Csak ma minden tűzhelyhez ajándék vízforraló jár. Nem tudják, minden befér-e a konyhájukba? Kolléganőnk, Lang asszony számítógépen megtervezi Önökkel, természetesen ingyen.'},
{who:'Ansage',de:'Und wenn Sie vom Suchen müde sind: Im Restaurant im Erdgeschoss kostet das Tagesgericht heute nur fünf Euro.',en:'And if you’re tired from searching: in the restaurant on the ground floor, the dish of the day is only five euros today.',hu:'És ha elfáradtak a keresgélésben: a földszinti étteremben a napi menü ma csak öt euró.'},
{who:'Ansage',de:'Bitte denken Sie daran, dass wir samstags schon um 18 Uhr schließen.',en:'Please remember that on Saturdays we close at 6 pm.',hu:'Kérjük, ne feledjék, hogy szombatonként már 18 órakor zárunk.'}],
questions:[
{q:'Was bekommt man heute zu einem Herd?',en:'What do you get with a stove today?',hu:'Mit kap ma az ember egy tűzhelyhez?',options:['Einen Wasserkocher','Ein Essen','Einen neuen Computer'],a:0},
{q:'Was macht Frau Lang?',en:'What does Ms Lang do?',hu:'Mit csinál Lang asszony?',options:['Sie kocht im Restaurant.','Sie hilft beim Planen.','Sie bringt die Möbel nach Hause.'],a:1},
{q:'Wo ist das Restaurant?',en:'Where is the restaurant?',hu:'Hol van az étterem?',options:['Im zweiten Stock','Neben den Küchen','Ganz unten im Haus'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Three people share a flat. Tonight they are making rules.',hu:'Hárman laknak együtt. Ma este szabályokat hoznak.'},lines:[
{who:'Mia',de:'Also, so geht es nicht weiter. Gestern habe ich im Kühlschrank etwas gefunden, das mich angeschaut hat.',en:'Right, we can’t go on like this. Yesterday I found something in the fridge that looked at me.',hu:'Na, ez így nem mehet tovább. Tegnap találtam valamit a hűtőben, ami visszanézett rám.'},
{who:'Jan',de:'Das war mein Käse. An den muss man sich gewöhnen.',en:'That was my cheese. You have to get used to it.',hu:'Az az én sajtom volt. Azt meg kell szokni.'},
{who:'Mia',de:'Ich will mich nicht an deinen Käse gewöhnen! Können wir uns auf ein paar Regeln einigen?',en:'I don’t want to get used to your cheese! Can we agree on a few rules?',hu:'Nem akarok hozzászokni a sajtodhoz! Meg tudunk egyezni néhány szabályban?'},
{who:'Ella',de:'Gute Idee. Ich schlage vor, dass jeder eine Aufgabe bekommt. Ich kümmere mich um die Küche.',en:'Good idea. I suggest that everybody gets a job. I’ll look after the kitchen.',hu:'Jó ötlet. Azt javaslom, hogy mindenki kapjon egy feladatot. Én gondoskodom a konyháról.'},
{who:'Jan',de:'Und ich mich um den Müll. Aber nur, wenn ihr mich nicht jeden Tag fragt, ob ich ihn schon runtergebracht habe.',en:'And I’ll look after the rubbish. But only if you don’t ask me every day whether I’ve already taken it out.',hu:'Én meg a szemétről. De csak akkor, ha nem kérdezitek meg minden nap, hogy levittem-e már.'},
{who:'Mia',de:'Das hängt davon ab, ob du ihn runterbringst.',en:'That depends on whether you take it out.',hu:'Az attól függ, hogy leviszed-e.'},
{who:'Ella',de:'Und du, Mia?',en:'And you, Mia?',hu:'És te, Mia?'},
{who:'Mia',de:'Ich nehme das Bad. Und außerdem den Käse. Der wohnt ab heute auf dem Balkon.',en:'I’ll take the bathroom. And the cheese as well. From today it lives on the balcony.',hu:'Enyém a fürdőszoba. És a sajt is. Mától az erkélyen lakik.'},
{who:'Jan',de:'Bei zwei Grad? Weißt du, wie empfindlich der ist?',en:'At two degrees? Do you know how sensitive it is?',hu:'Két fokban? Tudod, milyen érzékeny az?'},
{who:'Mia',de:'Ich leihe ihm meinen Schal.',en:'I’ll lend it my scarf.',hu:'Kölcsönadom neki a sálamat.'}],
questions:[
{q:'Worüber ärgert sich Mia?',en:'What is Mia annoyed about?',hu:'Min bosszankodik Mia?',options:['Über Jans Käse','Über den Müll','Über die Miete'],a:0},
{q:'Wer kümmert sich um die Küche?',en:'Who looks after the kitchen?',hu:'Ki gondoskodik a konyháról?',options:['Mia','Jan','Ella'],a:2},
{q:'Was möchte Jan nicht?',en:'What does Jan not want?',hu:'Mit nem szeretne Jan?',options:['Das Bad putzen','Dass man ihn jeden Tag fragt','Auf dem Balkon essen'],a:1},
{q:'Wo wohnt der Käse ab heute?',en:'Where does the cheese live from today?',hu:'Hol lakik mától a sajt?',options:['Im Keller','Im Kühlschrank','Draußen'],a:2}]}
],
dictation:[
{de:'Ich möchte wissen, ob das Zimmer ruhig ist.',en:'I’d like to know whether the room is quiet.',hu:'Szeretném tudni, csendes-e a szoba.'},
{de:'Sie träumt von einem Balkon mit Blick auf den Fluss.',en:'She dreams of a balcony with a view of the river.',hu:'Folyóra néző erkélyről álmodozik.'},
{de:'Vergiss nicht, den Schlüssel mitzunehmen.',en:'Don’t forget to take the key.',hu:'Ne felejtsd el magaddal vinni a kulcsot.'},
{de:'Wir haben uns auf eine niedrige Miete geeinigt.',en:'We agreed on a low rent.',hu:'Alacsony lakbérben egyeztünk meg.'},
{de:'Außerdem hängt es davon ab, wie laut die Straße ist.',en:'Besides, it depends on how loud the street is.',hu:'Ezenkívül attól függ, mennyire hangos az utca.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Answer an ad for a flat: who you are, why you’re interested, and two polite questions.',hu:'Válaszolj egy lakáshirdetésre: ki vagy, miért érdekel, és tegyél fel két udvarias kérdést.'},words:['die Anzeige','sich interessieren für','die Miete','die Besichtigung','bitten um','hell'],model:'Sehr geehrte Frau Roth, ich habe Ihre Anzeige gelesen und interessiere mich sehr für die Wohnung. Sie sieht hell und freundlich aus. Ich arbeite in der Nähe, rauche nicht und bin abends meistens zu Hause. Können Sie mir sagen, ob die Miete mit Heizung ist? Und wissen Sie schon, wann die Besichtigung stattfindet? Ich bitte um eine kurze Antwort. Mit freundlichen Grüßen, Omar Haddad'},
{task:{en:'Tell a friend about a dinner where almost everything went wrong.',hu:'Mesélj egy barátodnak egy vacsoráról, ahol szinte minden balul sült el.'},words:['das Rezept','der Herd','versuchen','stattdessen','bestellen','zufrieden'],model:'Hallo Ben, gestern habe ich versucht, für acht Leute zu kochen. Das Rezept war von meiner Oma, also ganz einfach, dachte ich. Um sechs war der Herd plötzlich kalt, und nichts ging mehr. Ich wollte schon alle anrufen. Stattdessen haben wir Brot und Käse auf den Tisch gestellt und noch zwei Pizzen bestellt. Am Ende waren alle zufrieden. Nur Oma darf es nicht wissen!'},
{task:{en:'Write a note for the stairwell: you’re having a party. Ask for understanding.',hu:'Írj egy cédulát a lépcsőházba: bulit tartasz. Kérj megértést.'},words:['das Treppenhaus','klingeln','Lust haben','vorhaben','außerdem','der Keller'],model:'Liebe Nachbarn, am Samstag habe ich vor, meinen Geburtstag zu feiern. Es kann im Treppenhaus etwas lauter werden. Wenn es zu laut ist, klingelt bitte einfach bei mir. Außerdem möchte ich euch alle einladen: Wer Lust hat, kommt ab acht Uhr in den Keller. Dort gibt es Suppe, Kuchen und Musik. Ich hoffe, dass ihr kommt! Eure Nora aus dem zweiten Stock'}
]
});
