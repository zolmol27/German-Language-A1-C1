/* ==========================================================================
   Chapter 39, level B2: Angebot und Nachfrage (Supply and demand)
   Grammar: conditions (falls, sofern, vorausgesetzt); exceptions (es sei denn,
   außer, sonst); offers with Wenn Sie …, könnten wir …; verbs with a fixed
   preposition for negotiating.
   Listening: a phone call about a caravan, a podcast about negotiating, a
   conversation about a flat; dictation.
   Content only; the page is ch39.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch39',n:39,level:'B2',
title:'Angebot und Nachfrage',
titles:{en:'Supply and demand',hu:'Kereslet és kínálat'},
blurb:{en:'A hotel wants two thousand umbrellas by Friday, for half the price. Nora has no idea what to say, and that is her best move.',hu:'Egy szálloda kétezer esernyőt akar péntekig, fél áron. Nora nem tudja, mit mondjon, és ez a legjobb húzása.'},
names:['Nora','Klara','Sandoval','Regenfurt','Yilmaz'],

/* ---------- Story ---------- */
pages:
[
["„Zweitausend Schirme bis Freitag“, sagte Herr Sandoval, „und zwar zum halben Preis.“ Er war Einkäufer einer großen Hotelkette, und er sagte es wie jemand, der diesen Satz schon oft gesagt und meistens Erfolg damit gehabt hat.",
"Nora verhandelte zum ersten Mal allein über einen so großen Auftrag. Klara hatte ihr nur einen einzigen Rat mitgegeben: „Falls Sie nicht weiterwissen, schweigen Sie. Es wirkt klug.“",
"„Über halbe Preise entscheide ich nicht“, sagte Nora. „So weit können wir von der Liste nicht abweichen.“",
"„Dann kaufe ich eben woanders.“",
"Nora hätte jetzt gern etwas Kluges gesagt, aber es fiel ihr nichts ein. Also schwieg sie und sah ihn freundlich an. Fünf Sekunden. Zehn. Man hörte den Kühlschrank in der Kantine.",
"„Es sei denn“, sagte Herr Sandoval schließlich, „Sie kommen mir ein bisschen entgegen. Sagen wir vierzig Prozent.“",
"Nora hatte gar nichts getan. Sie war beeindruckt. „Das ist sehr freundlich von Ihnen“, sagte sie und schwieg weiter. Diesmal trank sie dabei einen Schluck Tee.",
"„Dreißig“, sagte er. „Aber an dem Termin halte ich fest!“",
"„Warum eigentlich ausgerechnet Freitag?“, fragte Nora.",
"Herr Sandoval sah aus dem Fenster. „Am Freitag beginnt in Regenfurt ein Kongress mit zweitausend Gästen“, sagte er. „Es soll vier Tage lang regnen. Und die Gäste sind …“ Er seufzte. „Es sind Meteorologen. Falls die bei uns nass werden, steht es am Samstag in jeder Zeitung.“",
"Endlich wusste Nora, worum es ging. Der Preis war ihm gar nicht so wichtig. Er hatte nur damit angefangen, weil man das eben so macht."],
["„Dann mache ich Ihnen ein Angebot“, sagte Nora. „Wir liefern schon am Donnerstagabend, vorausgesetzt, Sie schicken uns drei Leute, die beim Verpacken helfen. Und beim Preis bleiben wir, außer Sie nehmen die Schirme mit dem Knopf auf der anderen Seite. Davon haben wir noch einige. Die gebe ich Ihnen zehn Prozent günstiger.“",
"„Schirme für Linkshänder?“, fragte er.",
"„Meteorologen brauchen die rechte Hand zum Messen und Schreiben“, sagte Nora. „Den Schirm halten sie links.“",
"Nun schwieg Herr Sandoval. Nora zählte im Kopf bis zwölf. Bei dreizehn wurde ihr warm, bei vierzehn hätte sie ihm die Schirme beinahe geschenkt. Da dachte sie an Klara und biss in einen Keks.",
"„Darauf lasse ich mich ein“, sagte er endlich. „Im Gegenzug möchte ich unseren Namen auf jedem Schirm.“",
"„Gern, sofern er klein ist.“",
"„Und auf die drei Leute würde ich lieber verzichten.“",
"„Dann wird es leider Samstag“, sagte Nora.",
"Er schickte vier.",
"Sie einigten sich auf achtzehn Euro pro Stück. „Von einer Strafe bei Verspätung sehe ich ab“, sagte Herr Sandoval, als er den Vertrag unterschrieb. „Sie verhandeln hart. So lange hat mich noch niemand angeschwiegen.“",
"Am Freitag regnete es in Regenfurt nicht. Es war der schönste Tag des Jahres. Vor dem Hotel standen zweitausend Meteorologen unter einem tiefblauen Himmel, jeder mit einem Schirm in der linken Hand, und machten ein ernstes Gesicht.",
"„Und was machen wir, falls die Kunden alles zurückgeben wollen?“, fragte Herr Yilmaz besorgt.",
"Nora sah ihn freundlich an und schwieg.",
"„Verstehe“, sagte er nach einer Weile. „Dann bestelle ich schon mal Material nach.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"zweitausend":["two thousand","kétezer"],"Schirme":["umbrellas","esernyők"],"Sandoval":["Sandoval (surname)","Sandoval (vezetéknév)"],"Preis":["price","ár"],"Einkäufer":["buyer","beszerző"],"Hotelkette":["hotel chain","szállodalánc"],"meistens":["usually","többnyire"],"Erfolg":["success","siker"],"Nora":["Nora","Nora"],"verhandelte":["(verhandeln über) was negotiating","(verhandeln über) tárgyalt"],
"Auftrag":["order","megrendelés"],"Klara":["Klara","Klara"],"einzigen":["single","egyetlen"],"Rat":["advice","tanács"],"mitgegeben":["given (to take along)","adott útravalóul"],"falls":["in case, if","ha, amennyiben"],"weiterwissen":["know what to do next","tudja, hogyan tovább"],"schweigen":["say nothing","hallgatni"],"wirkt":["seems","hat, tűnik"],"klug":["clever","okos"],
"Preise":["prices","árak"],"entscheide":["(entscheiden über) decide on","(entscheiden über) döntök"],"weit":["far","messzire"],"Liste":["list","lista"],"abweichen":["(abweichen von) depart from","(abweichen von) eltérni"],"kaufe":["buy","veszek"],"eben":["then, just","hát, épp"],"woanders":["somewhere else","máshol"],"gern":["gladly, happily","szívesen"],"Kluges":["something clever","okosat"],
"fiel":["(einfallen) occurred","(einfallen) jutott eszébe"],"schwieg":["said nothing","hallgatott"],"freundlich":["friendly, kind","barátságos(an)"],"Sekunden":["seconds","másodperc"],"Kühlschrank":["refrigerator","hűtő"],"Kantine":["canteen","étkezde"],"sei":["(es sei denn) unless","(es sei denn) hacsak nem"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"entgegen":["(entgegenkommen) meet halfway","(entgegenkommen) engednek"],"vierzig":["forty","negyven"],
"Prozent":["per cent","százalék"],"gar":["(gar nichts) nothing at all","(gar nichts) egyáltalán semmit"],"getan":["done","tett"],"beeindruckt":["impressed","le volt nyűgözve"],"diesmal":["this time","ezúttal"],"trank":["drank","ivott"],"Schluck":["sip","korty"],"Termin":["date, deadline","határidő"],"halte":["(festhalten an) insist on","(festhalten an) ragaszkodom hozzá"],"fest":["(festhalten an) insist on","(festhalten an) ragaszkodom hozzá"],
"ausgerechnet":["of all things","éppen, pont"],"beginnt":["begins","kezdődik"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"Kongress":["congress","kongresszus"],"Gästen":["guests","vendégek"],"regnen":["to rain","esni (eső)"],"Gäste":["guests","vendégek"],"seufzte":["sighed","sóhajtott"],"Meteorologen":["meteorologists","meteorológusok"],"nass":["wet","vizes"],
"Zeitung":["newspaper","újság"],"worum":["(worum es ging) what it was about","(worum es ging) miről van szó"],"angefangen":["started","kezdte"],"mache":["make","teszek"],"Angebot":["offer","ajánlat"],"liefern":["deliver","szállítunk"],"Donnerstagabend":["Thursday evening","csütörtök este"],"vorausgesetzt":["provided that","feltéve, hogy"],"schicken":["send","küldenek"],"Verpacken":["packing","csomagolás"],
"außer":["unless, except if","kivéve, ha"],"Knopf":["button","gomb"],"gebe":["give","adom"],"günstiger":["cheaper","olcsóbban"],"Linkshänder":["left-handed person, left-handed people","balkezes(ek)"],"rechte":["right","jobb"],"Messen":["measuring","mérés"],"Schirm":["umbrella","esernyő"],"nun":["now","most"],"zählte":["counted","számolt"],
"dreizehn":["thirteen","tizenhárom"],"vierzehn":["fourteen","tizennégy"],"beinahe":["almost","majdnem"],"geschenkt":["given as a present","ajándékozta"],"biss":["bit","harapott"],"Keks":["biscuit","keksz"],"lasse":["(sich einlassen auf) agree to","(sich einlassen auf) belemegyek"],"Gegenzug":["(im Gegenzug) in return","(im Gegenzug) cserébe"],"sofern":["provided that, as long as","amennyiben"],"lieber":["rather","inkább"],
"verzichten":["(verzichten auf) do without","(verzichten auf) lemondani róla"],"schickte":["sent","küldött"],"einigten":["(sich einigen auf) agreed on","(sich einigen auf) megegyeztek"],"achtzehn":["eighteen","tizennyolc"],"Euro":["euros","euró"],"pro":["per","darabonként, -onként"],"Stück":["piece","darab"],"Strafe":["penalty","kötbér, büntetés"],"Verspätung":["delay","késés"],"sehe":["(absehen von) refrain from","(absehen von) eltekintek tőle"],
"Vertrag":["contract","szerződés"],"unterschrieb":["signed","aláírta"],"verhandeln":["negotiate","tárgyal"],"hart":["hard, tough","keményen"],"angeschwiegen":["(jemanden anschweigen) met with silence","(jemanden anschweigen) hallgatott rám"],"regnete":["rained","esett"],"schönste":["most beautiful","legszebb"],"Jahres":["year","év"],"Hotel":["hotel","szálloda"],"tiefblauen":["deep blue","mélykék"],
"Himmel":["sky","ég"],"linken":["left","bal"],"ernstes":["serious","komoly"],"Gesicht":["face","arc"],"Kunden":["customers","ügyfelek"],"zurückgeben":["give back","visszaadni"],"Yilmaz":["Yilmaz (surname)","Yilmaz (vezetéknév)"],"besorgt":["worried(ly)","aggódva"],"verstehe":["I see","értem"],"Weile":["while","(egy) idő"],
"bestelle":["(nachbestellen) order more","(nachbestellen) utánrendelek"],"Material":["material","anyag"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'At the negotiating table',hu:'A tárgyalóasztalnál'},words:[
{de:'der Einkäufer',en:'the buyer (for a company)',hu:'beszerző'},
{de:'die Hotelkette',en:'the hotel chain',hu:'szállodalánc'},
{de:'der Kongress',en:'the congress, convention',hu:'kongresszus'},
{de:'der Gast',en:'the guest',hu:'vendég',forms:['Gästen','Gäste']},
{de:'der Rat',en:'the piece of advice',hu:'tanács',note:{en:'No normal plural: ein Rat, zwei Ratschläge.',hu:'Nincs szokásos többes száma: ein Rat, zwei Ratschläge.'}},
{de:'die Strafe',en:'the penalty, punishment',hu:'büntetés, kötbér'},
{de:'das Stück',en:'the piece',hu:'darab',note:{en:'Achtzehn Euro pro Stück: each. After a number it stays singular: zwei Stück.',hu:'Achtzehn Euro pro Stück: darabonként. Szám után egyes számban marad: zwei Stück.'}},
{de:'die Liste',en:'the list',hu:'lista'}]},
{name:{en:'While nobody speaks',hu:'Miközben senki sem beszél'},words:[
{de:'der Schluck',en:'the sip, mouthful',hu:'korty'},
{de:'der Keks',en:'the biscuit',hu:'keksz'},
{de:'die Kantine',en:'the canteen',hu:'üzemi étkezde'},
{de:'die Sekunde',en:'the second',hu:'másodperc',forms:['Sekunden']},
{de:'die Weile',en:'the while',hu:'kis idő'},
{de:'der Himmel',en:'the sky',hu:'ég, égbolt'},
{de:'der Meteorologe',en:'the meteorologist (male)',hu:'meteorológus',forms:['Meteorologen']},
{de:'das Gesicht',en:'the face',hu:'arc'}]},
{name:{en:'Verbs with their preposition',hu:'Igék a vonzatukkal'},words:[
{de:'verhandeln über',en:'to negotiate about',hu:'tárgyalni valamiről',c:'Akk',forms:['verhandelte','verhandelt']},
{de:'sich einlassen auf',en:'to agree to, get involved in',hu:'belemenni valamibe',c:'Akk',sep:'ein',forms:['lasse ich mich ein','lasse','eingelassen']},
{de:'abweichen von',en:'to depart from, differ from',hu:'eltérni valamitől',c:'Dat',sep:'ab',forms:['abweichen','abgewichen']},
{de:'absehen von',en:'to refrain from',hu:'eltekinteni valamitől',c:'Dat',sep:'ab',forms:['sehe ich ab','abgesehen'],note:{en:'Formal. abgesehen von … means apart from.',hu:'Hivatalos szó. abgesehen von … = valamitől eltekintve.'}},
{de:'festhalten an',en:'to stick to, insist on',hu:'ragaszkodni valamihez',c:'Dat',sep:'fest',forms:['halte ich fest','halte','festgehalten']},
{de:'verzichten auf',en:'to do without, give up',hu:'lemondani valamiről',c:'Akk',forms:['verzichten','verzichtet']},
{de:'sich einigen auf',en:'to agree on',hu:'megegyezni valamiben',c:'Akk',forms:['einigten','geeinigt'],note:{en:'The thing you agree on: auf. The person: mit.',hu:'Amiben megegyeztek: auf. Akivel: mit.'}},
{de:'entscheiden über',en:'to decide about (have the say)',hu:'dönteni valamiről',c:'Akk',forms:['entscheide','entschieden']}]},
{name:{en:'What you do at the table',hu:'Mit teszel az asztalnál'},words:[
{de:'schweigen',en:'to say nothing',hu:'hallgatni, nem szólni',forms:['schwieg','geschwiegen']},
{de:'liefern',en:'to deliver',hu:'szállítani',forms:['liefern','geliefert']},
{de:'verpacken',en:'to pack, wrap',hu:'becsomagolni',forms:['Verpacken','verpackt']},
{de:'einfallen',en:'to occur to, come to mind',hu:'eszébe jutni',sep:'ein',forms:['fiel','eingefallen'],note:{en:'The idea is the subject: Mir fällt nichts ein.',hu:'Az ötlet az alany: Mir fällt nichts ein.'}},
{de:'entgegenkommen',en:'to meet halfway, make a concession to',hu:'engedni valakinek, elébe menni',sep:'entgegen',forms:['entgegen','entgegengekommen']},
{de:'seufzen',en:'to sigh',hu:'sóhajtani',forms:['seufzte','geseufzt']},
{de:'beißen',en:'to bite',hu:'harapni',forms:['biss','gebissen']},
{de:'zurückgeben',en:'to give back',hu:'visszaadni',sep:'zurück',forms:['zurückgeben','zurückgegeben']}]},
{name:{en:'Conditions and little words',hu:'Feltételek és kis szavak'},words:[
{de:'falls',en:'in case, if',hu:'ha, abban az esetben, ha'},
{de:'sofern',en:'as long as, provided that',hu:'amennyiben',note:{en:'A little more formal than wenn.',hu:'Kicsit hivatalosabb, mint a wenn.'}},
{de:'vorausgesetzt',en:'provided (that)',hu:'feltéve, hogy'},
{de:'es sei denn',en:'unless',hu:'hacsak nem',forms:['sei'],note:{en:'After es sei denn comes a main clause: es sei denn, es regnet.',hu:'Az es sei denn után főmondat jön: es sei denn, es regnet.'}},
{de:'außer',en:'except (if)',hu:'kivéve (ha)'},
{de:'im Gegenzug',en:'in return',hu:'cserébe',forms:['Gegenzug']},
{de:'ausgerechnet',en:'of all things, of all people',hu:'éppen, pont (az)'},
{de:'beinahe',en:'almost, nearly',hu:'majdnem',ok:['fast']}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'Conditions: falls, sofern, vorausgesetzt',hu:'Feltételek: falls, sofern, vorausgesetzt'},
targets:['Falls Sie nicht weiterwissen, schweigen Sie','Gern, sofern er klein ist','vorausgesetzt, Sie schicken uns drei Leute','falls die Kunden alles zurückgeben wollen'],
text:{en:'wenn can mean when or if. falls only means if: maybe it happens, maybe not. sofern is an if with a condition attached: yes, as long as … Both send the verb to the end. vorausgesetzt is even stricter; after it you can put a dass-clause (verb at the end) or simply a main clause: vorausgesetzt, Sie helfen mit.',hu:'A wenn jelenthet amikort és hát. A falls csak ha: lehet, hogy megtörténik, lehet, hogy nem. A sofern feltételhez kötött ha: igen, amennyiben … Mindkettőnél a végére megy az ige. A vorausgesetzt még szigorúbb; utána állhat dass-os mondat (ige a végén) vagy egyszerűen főmondat: vorausgesetzt, Sie helfen mit. Magyarul: ha; amennyiben; feltéve, hogy.'},
table:[['Wort','Bedeutung','Verb','Beispiel'],['*falls*','vielleicht passiert es','am Ende','*Falls* es regnet, bleiben wir hier.'],['*sofern*','ja, aber mit Bedingung','am Ende','Ich komme, *sofern* ich Zeit habe.'],['*vorausgesetzt, dass*','nur dann','am Ende','…, *vorausgesetzt, dass* Sie zahlen.'],['*vorausgesetzt,*','nur dann','Position 2','…, *vorausgesetzt,* Sie zahlen.']],
examples:[{de:'Falls du später kommst, liegt der Schlüssel unter der Matte.',en:'In case you come later, the key is under the mat.',hu:'Ha később jönnél, a kulcs a lábtörlő alatt van.'},{de:'Sie können früher gehen, sofern alles fertig ist.',en:'You can leave earlier, as long as everything is done. (polite)',hu:'Korábban elmehet, amennyiben minden kész.'},{de:'Wir sind im Mai fertig, vorausgesetzt, niemand wird krank.',en:'We’ll be finished in May, provided nobody falls ill.',hu:'Májusban készen vagyunk, feltéve, hogy senki sem betegszik meg.'}],
drill:[{en:'If you have any questions, call me. (polite)',hu:'Ha kérdése van, hívjon fel.',de:'___ Sie Fragen haben, rufen Sie mich an.',a:'Falls',ok:['Wenn','Sofern']},
{en:'I’ll help you as long as you help me afterwards too.',hu:'Segítek, amennyiben utána te is segítesz nekem.',de:'Ich helfe dir, ___ du mir danach auch hilfst.',a:'sofern',ok:['wenn','falls']},
{en:'We’re coming, provided the trains are running.',hu:'Jövünk, feltéve, hogy járnak a vonatok.',de:'Wir kommen, ___, dass die Züge fahren.',a:'vorausgesetzt'},
{en:'If it rains tomorrow, we’ll go by car.',hu:'Ha holnap esik, autóval megyünk.',de:'Falls es morgen ___, fahren wir mit dem Auto.',a:'regnet'},
{en:'He’ll pay, provided the goods arrive on time.',hu:'Fizet, feltéve, hogy az áru pontosan megjön.',de:'Er zahlt, vorausgesetzt, die Ware ___ pünktlich.',a:'kommt',tip:{en:'No dass, so the verb stays in position 2.',hu:'Nincs dass, ezért az ige a második helyen marad.'}}]},
{title:{en:'Exceptions: es sei denn, außer, sonst',hu:'Kivételek: es sei denn, außer, sonst'},
targets:['Es sei denn','außer Sie nehmen die Schirme','Dann wird es leider Samstag'],
text:{en:'es sei denn = unless: first the rule, then the one exception. A main clause follows: Ich komme, es sei denn, ich bin krank. außer wenn does the same with the verb at the end; in speech you also hear außer and a main clause. sonst turns it round: first the condition, then what happens if not: Beeil dich, sonst fährt der Zug ohne dich.',hu:'es sei denn = hacsak nem: előbb a szabály, aztán az egy kivétel. Főmondat jön utána: Ich komme, es sei denn, ich bin krank. Az außer wenn ugyanezt tudja, ige a végén; beszédben az außer után főmondatot is hallasz. A sonst megfordítja: előbb a feltétel, aztán az, ami különben történik: Beeil dich, sonst fährt der Zug ohne dich. Magyarul: hacsak nem; kivéve, ha; különben.'},
table:[['Wort','Verb','Beispiel'],['*es sei denn,*','Position 2','Wir essen draußen, *es sei denn, es regnet*.'],['*außer wenn*','am Ende','Wir essen draußen, *außer wenn* es regnet.'],['*sonst*','gleich danach','Nimm einen Schirm, *sonst wirst* du nass.'],['*außer* + Dativ','–','Alle *außer dir* sind da.']],
examples:[{de:'Der Laden ist immer offen, es sei denn, der Chef ist angeln.',en:'The shop is always open unless the boss is fishing.',hu:'A bolt mindig nyitva van, hacsak nem horgászik a főnök.'},{de:'Ich trinke keinen Kaffee, außer wenn ich müde bin.',en:'I don’t drink coffee except when I’m tired.',hu:'Nem iszom kávét, kivéve, ha fáradt vagyok.'},{de:'Wir brauchen eine Antwort bis Mittwoch, sonst wird es teurer.',en:'We need an answer by Wednesday, otherwise it’ll get more expensive.',hu:'Szerdáig válasz kell, különben drágább lesz.'}],
drill:[{en:'I’ll be there at eight unless the bus is late.',hu:'Nyolcra ott vagyok, hacsak nem késik a busz.',de:'Ich bin um acht da, es sei ___, der Bus hat Verspätung.',a:'denn'},
{en:'Write it down, otherwise you’ll forget it.',hu:'Írd fel, különben elfelejted.',de:'Schreib es auf, ___ vergisst du es.',a:'sonst',ok:['andernfalls']},
{en:'Everybody was on time except me.',hu:'Mindenki pontos volt, kivéve engem.',de:'Alle waren pünktlich, ___ mir.',a:'außer'},
{en:'He never says anything except when it’s about football.',hu:'Soha nem szól semmit, kivéve, ha fociról van szó.',de:'Er sagt nie etwas, ___ wenn es um Fußball geht.',a:'außer'},
{en:'The price holds unless you order fewer than ten. (polite)',hu:'Az ár érvényes, hacsak nem rendel tíz darabnál kevesebbet.',de:'Der Preis gilt, es sei denn, Sie ___ weniger als zehn Stück.',a:'bestellen',ok:['kaufen','nehmen']}]},
{title:{en:'Offers: Wenn Sie …, könnten wir …',hu:'Ajánlatok: Wenn Sie …, könnten wir …'},
targets:['Dann mache ich Ihnen ein Angebot','Im Gegenzug möchte ich','auf die drei Leute würde ich lieber verzichten','Die gebe ich Ihnen zehn Prozent günstiger'],
text:{en:'Never give anything away for nothing; tie it to an if. Put your condition first: Wenn Sie heute bestellen, könnten wir … könnten, würde and wäre möglich keep the door open. Mit können wir it’s a promise, with könnten wir it’s an idea. im Gegenzug names what you get back. And a polite no: Das ist leider nicht möglich, aber …',hu:'Semmit se adj ingyen, kösd ha-hoz. A feltételedet tedd előre: Wenn Sie heute bestellen, könnten wir … A könnten, a würde és a wäre möglich nyitva hagyja az ajtót. A können wir ígéret, a könnten wir csak ötlet. Az im Gegenzug megnevezi, mit kapsz cserébe. Udvarias nem: Das ist leider nicht möglich, aber … Magyarul: ha Ön …, mi tudnánk …'},
table:[['Schritt','Satz'],['Bedingung zuerst','*Wenn Sie* tausend Stück nehmen, …'],['Idee','… *könnten wir* beim Preis etwas machen.'],['Gegenleistung','*Im Gegenzug* bräuchten wir drei Tage mehr Zeit.'],['höflich nein','*So weit können wir leider nicht gehen, aber* …'],['Ende','*Darauf können wir uns einigen.*']],
examples:[{de:'Wenn Sie sofort bezahlen, könnte ich Ihnen fünf Prozent geben.',en:'If you pay at once, I could give you five per cent. (polite)',hu:'Ha rögtön fizet, tudnék Önnek öt százalékot adni.'},{de:'Wir könnten schneller liefern. Im Gegenzug bräuchten wir den ganzen Betrag vorher.',en:'We could deliver faster. In return we’d need the whole amount beforehand.',hu:'Tudnánk gyorsabban szállítani. Cserébe előre kérnénk a teljes összeget.'},{de:'Was wäre, wenn wir uns in der Mitte treffen?',en:'What if we met in the middle?',hu:'Mi lenne, ha középen találkoznánk?'}],
drill:[{en:'If you take two, we could do something about the price. (polite)',hu:'Ha kettőt visz, tudnánk engedni az árból.',de:'Wenn Sie zwei nehmen, ___ wir beim Preis etwas machen.',a:'könnten',ok:['können']},
{en:'In return I’d like a longer guarantee.',hu:'Cserébe hosszabb garanciát szeretnék.',de:'Im ___ möchte ich eine längere Garantie.',a:'Gegenzug'},
{en:'What if we didn’t start until June?',hu:'Mi lenne, ha csak júniusban kezdenénk?',de:'Was wäre, ___ wir erst im Juni anfangen?',a:'wenn'},
{en:'I’d like to make you an offer. (polite)',hu:'Szeretnék Önnek ajánlatot tenni.',de:'Ich ___ Ihnen gern ein Angebot machen.',a:'würde',ok:['möchte']},
{en:'Unfortunately we can’t go that far.',hu:'Sajnos addig nem mehetünk el.',de:'So weit können wir ___ nicht gehen.',a:'leider'}]},
{title:{en:'Verbs with a fixed preposition: verhandeln über, sich einlassen auf',hu:'Vonzatos igék: verhandeln über, sich einlassen auf'},
targets:['verhandelte zum ersten Mal allein über','Über halbe Preise entscheide ich nicht','von der Liste nicht abweichen','an dem Termin halte ich fest','Darauf lasse ich mich ein','auf die drei Leute würde ich lieber verzichten','einigten sich auf achtzehn Euro','Von einer Strafe bei Verspätung sehe ich ab'],
text:{en:'Say it with da: Darüber können wir verhandeln, darauf lasse ich mich nicht ein, daran halten wir fest, davon sehen wir ab. With these four you can answer almost every demand. festhalten an takes the Dativ, because you’re holding on to something that’s already there.',hu:'Mondd da-val: Darüber können wir verhandeln (erről tárgyalhatunk), darauf lasse ich mich nicht ein (ebbe nem megyek bele), daran halten wir fest (ehhez ragaszkodunk), davon sehen wir ab (ettől eltekintünk). Ezzel a néggyel szinte minden követelésre tudsz válaszolni. A festhalten an Dativval áll, mert olyasmibe kapaszkodsz, ami már megvan.'},
table:[['Ja','Nein','Vielleicht'],['*Darauf* lasse ich mich ein.','*Daran* halten wir fest.','*Darüber* können wir verhandeln.'],['*Darauf* können wir uns einigen.','*Davon* können wir nicht abweichen.','*Darüber* entscheidet meine Chefin.'],['*Darauf* können wir verzichten.','*Darauf* können wir nicht verzichten.','*Davon* würde ich absehen, falls …']],
examples:[{de:'Über den Preis können wir noch verhandeln.',en:'We can still negotiate about the price.',hu:'Az árról még tárgyalhatunk.'},{de:'Auf die Garantie möchte ich nicht verzichten.',en:'I don’t want to do without the guarantee.',hu:'A garanciáról nem szeretnék lemondani.'},{de:'Wir halten an unserem Plan fest.',en:'We’re sticking to our plan.',hu:'Ragaszkodunk a tervünkhöz.'}],
drill:[{en:'We’re sticking to this date.',hu:'Ragaszkodunk ehhez az időponthoz.',de:'Wir halten ___ diesem Termin fest.',a:'an'},
{en:'Can we negotiate about the price?',hu:'Tárgyalhatunk az árról?',de:'Können wir ___ den Preis verhandeln?',a:'über'},
{en:'Don’t agree to this deal!',hu:'Ne menj bele ebbe az üzletbe!',de:'Lass dich nicht ___ diesen Handel ein!',a:'auf'},
{en:'As an exception we’ll refrain from a penalty.',hu:'Kivételesen eltekintünk a büntetéstől.',de:'Ausnahmsweise sehen wir ___ einer Strafe ab.',a:'von'},
{en:'The plan differs a lot from the first version.',hu:'A terv erősen eltér az első változattól.',de:'Der Plan weicht stark ___ der ersten Fassung ab.',a:'von'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'The old sofa',hu:'A régi kanapé'},lines:[
{who:'Verkäufer',de:'Das Sofa kostet neunzig Euro.',en:'The sofa costs ninety euros.',hu:'A kanapé kilencven euró.'},
{who:'Käuferin',de:'Es hat ein Loch, und auf der Seite wohnt offenbar eine Katze.',en:'It’s got a hole, and a cat apparently lives on that side.',hu:'Van rajta egy lyuk, és azon az oldalon láthatólag egy macska lakik.'},
{who:'Verkäufer',de:'Siebzig, sofern Sie es heute noch abholen.',en:'Seventy, as long as you pick it up today. (polite)',hu:'Hetven, amennyiben még ma elviszi.'},
{who:'Käuferin',de:'Ich könnte es sofort mitnehmen, falls Sie mir beim Tragen helfen.',en:'I could take it right away if you help me carry it. (polite)',hu:'Rögtön el tudnám vinni, ha segít cipelni.'},
{who:'Verkäufer',de:'Vierter Stock, ohne Aufzug. Dann bleibt es bei neunzig.',en:'Fourth floor, no lift. Then it stays at ninety.',hu:'Negyedik emelet, lift nélkül. Akkor marad a kilencven.'},
{who:'Käuferin',de:'Einverstanden, vorausgesetzt, die Katze kommt mit.',en:'Agreed, provided the cat comes too.',hu:'Rendben, feltéve, hogy a macska is jön.'},
{who:'Verkäufer',de:'Über die Katze verhandle ich nicht.',en:'I don’t negotiate about the cat.',hu:'A macskáról nem tárgyalok.'}]},
{title:{en:'A favour for a favour',hu:'Szívesség szívességért'},lines:[
{who:'Leyla',de:'Könntest du am Samstag meine Schicht übernehmen?',en:'Could you take over my shift on Saturday?',hu:'Át tudnád venni szombaton a műszakomat?'},
{who:'Jonas',de:'Ausgerechnet am Samstag? Da spielt meine Band.',en:'Saturday of all days? My band is playing then.',hu:'Pont szombaton? Akkor játszik a zenekarom.'},
{who:'Leyla',de:'Bitte! Im Gegenzug arbeite ich an deinem Geburtstag.',en:'Please! In return I’ll work on your birthday.',hu:'Kérlek! Cserébe dolgozom a szülinapodon.'},
{who:'Jonas',de:'Der ist an einem Sonntag. Da haben wir geschlossen.',en:'It’s on a Sunday. We’re closed then.',hu:'Az vasárnapra esik. Akkor zárva vagyunk.'},
{who:'Leyla',de:'Na gut. Zwei Montage?',en:'All right. Two Mondays?',hu:'Na jó. Két hétfő?'},
{who:'Jonas',de:'Zwei Montage, und du kommst nie wieder zu spät, sonst gilt es nicht.',en:'Two Mondays, and you’ll never be late again, otherwise it doesn’t count.',hu:'Két hétfő, és soha többé nem késel, különben nem érvényes.'},
{who:'Leyla',de:'Einigen wir uns auf drei Montage.',en:'Let’s settle on three Mondays.',hu:'Egyezzünk meg három hétfőben.'}]}
],
sort:[
{title:{en:'Offer, condition or refusal?',hu:'Ajánlat, feltétel vagy elutasítás?'},buckets:[{en:'offer',hu:'ajánlat'},{en:'condition',hu:'feltétel'},{en:'refusal',hu:'elutasítás'}],items:[['Wir könnten Ihnen fünf Prozent geben.',0],['vorausgesetzt, Sie zahlen sofort',1],['Darauf lasse ich mich nicht ein.',2],['sofern die Ware pünktlich kommt',1],['Ich würde Ihnen zwei Tage schenken.',0],['Daran halten wir fest.',2],['nur wenn Sie heute bestellen',1],['So weit können wir nicht gehen.',2],['Was halten Sie von achtzehn Euro?',0]]},
{title:{en:'“If” or “unless”?',hu:'„Ha” vagy „hacsak nem”?'},buckets:[{en:'if',hu:'ha'},{en:'unless, except',hu:'hacsak nem, kivéve'}],items:[['falls',0],['es sei denn',1],['sofern',0],['außer wenn',1],['vorausgesetzt',0],['wenn',0],['Alle kommen, außer es schneit.',1],['Ich gehe, es sei denn, du brauchst mich.',1],['Hast du Hunger, dann iss etwas.',0]]}
],
spot:[
{de:'Ich komme, es sei denn, dass ich bin krank.',bad:'dass',fix:'Ich komme, es sei denn, ich bin krank.',en:'I’m coming unless I’m ill.',hu:'Jövök, hacsak nem leszek beteg.',why:{en:'the verb is in position 2, so there’s no dass',hu:'az ige a második helyen áll, tehát nincs dass'}},
{de:'Falls regnet es, bleiben wir zu Hause.',bad:'regnet',fix:'Falls es regnet, bleiben wir zu Hause.',en:'If it rains, we’ll stay at home.',hu:'Ha esik, otthon maradunk.',why:{en:'falls sends the verb to the end',hu:'a falls a végére küldi az igét'}},
{de:'Wir halten an den Termin fest.',bad:'den',fix:'Wir halten an dem Termin fest.',en:'We’re sticking to the date.',hu:'Ragaszkodunk az időponthoz.',why:{en:'festhalten an takes the Dativ',hu:'a festhalten an Dativval áll'}},
{de:'Ich lasse mich nicht darüber ein.',bad:'darüber',fix:'Ich lasse mich nicht darauf ein.',en:'I’m not agreeing to that.',hu:'Ebbe nem megyek bele.',why:{en:'sich einlassen auf, so darauf',hu:'sich einlassen auf, tehát darauf'}},
{de:'Wir haben uns für zwanzig Euro geeinigt.',bad:'für',fix:'Wir haben uns auf zwanzig Euro geeinigt.',en:'We’ve agreed on twenty euros.',hu:'Húsz euróban egyeztünk meg.',why:{en:'sich einigen auf + Akkusativ',hu:'sich einigen auf + Akkusativ'}},
{de:'Nimm eine Jacke mit, sonst du frierst.',bad:'du',fix:'Nimm eine Jacke mit, sonst frierst du.',en:'Take a jacket with you, otherwise you’ll be cold.',hu:'Vigyél kabátot, különben fázni fogsz.',why:{en:'the verb comes right after sonst',hu:'a sonst után rögtön az ige jön'}},
{de:'Ich falle kein gutes Argument ein.',bad:'Ich',fix:'Mir fällt kein gutes Argument ein.',en:'I can’t think of a good argument.',hu:'Nem jut eszembe jó érv.',why:{en:'the idea is the subject, the person is in the Dativ',hu:'az ötlet az alany, a személy Dativban áll'}},
{de:'Alle außer ich haben Kekse bekommen.',bad:'ich',fix:'Alle außer mir haben Kekse bekommen.',en:'Everybody except me got biscuits.',hu:'Rajtam kívül mindenki kapott kekszet.',why:{en:'außer takes the Dativ: mir',hu:'az außer Dativval áll: mir'}}
],
truefalse:[
{de:'Herr Sandoval will tausend Schirme zum vollen Preis.',ok:false,en:'Mr Sandoval wants a thousand umbrellas at full price.',hu:'Sandoval úr ezer esernyőt akar teljes áron.',why:{en:'He wants two thousand at half price.',hu:'Kétezret akar, fél áron.'}},
{de:'Klaras Rat war, im Zweifel nichts zu sagen.',ok:true,en:'Klara’s advice was to say nothing when in doubt.',hu:'Klara tanácsa az volt, hogy kétség esetén hallgasson.'},
{de:'Nora schweigt, weil sie einen Plan hat.',ok:false,en:'Nora says nothing because she has a plan.',hu:'Nora azért hallgat, mert van egy terve.',why:{en:'She simply can’t think of anything.',hu:'Egyszerűen nem jut eszébe semmi.'}},
{de:'Für Herrn Sandoval ist der Termin wichtiger als der Preis.',ok:true,en:'For Mr Sandoval the date is more important than the price.',hu:'Sandoval úrnak fontosabb a határidő, mint az ár.'},
{de:'Meteorologen sollen den Schirm links halten.',ok:true,en:'Meteorologists are to hold the umbrella in their left hand.',hu:'A meteorológusok bal kézben tartsák az esernyőt.'},
{de:'Der Einkäufer schickt drei Leute zum Verpacken.',ok:false,en:'The buyer sends three people to do the packing.',hu:'A beszerző három embert küld csomagolni.',why:{en:'He sends four.',hu:'Négyet küld.'}},
{de:'Während des Kongresses regnet es am Freitag stark.',ok:false,en:'During the congress it rains hard on Friday.',hu:'A kongresszus alatt pénteken nagyon esik.',why:{en:'It’s the most beautiful day of the year.',hu:'Az az év legszebb napja.'}},
{de:'Am Ende schweigt Nora sogar bei Herrn Yilmaz mit Erfolg.',ok:true,en:'In the end Nora’s silence even works on Mr Yilmaz.',hu:'A végén Nora hallgatása még Yilmaz úrnál is beválik.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to negotiate about the price',hu:'tárgyalni az árról',de:'über den Preis ___',a:'verhandeln'},
{en:'to agree on a compromise',hu:'megegyezni egy kompromisszumban',de:'sich auf einen Kompromiss ___',a:'einigen',ok:['einlassen','verständigen']},
{en:'to stick to a rule',hu:'ragaszkodni egy szabályhoz',de:'an einer Regel ___',a:'festhalten'},
{en:'to do without sugar',hu:'lemondani a cukorról',de:'auf Zucker ___',a:'verzichten'},
{en:'to depart from the plan',hu:'eltérni a tervtől',de:'vom Plan ___',a:'abweichen'},
{en:'to refrain from a penalty',hu:'eltekinteni a büntetéstől',de:'von einer Strafe ___',a:'absehen'},
{en:'to deliver the goods on time',hu:'pontosan szállítani az árut',de:'die Ware pünktlich ___',a:'liefern',ok:['verschicken']},
{en:'to wrap a present nicely',hu:'szépen becsomagolni egy ajándékot',de:'ein Geschenk schön ___',a:'verpacken',ok:['einpacken']},
{en:'to bite into an apple',hu:'beleharapni egy almába',de:'in einen Apfel ___',a:'beißen'},
{en:'to give back a borrowed book',hu:'visszaadni egy kölcsönkönyvet',de:'ein geliehenes Buch ___',a:'zurückgeben',ok:['zurückbringen']}
],
gaps:[
{en:'Can I have a sip of water?',hu:'Kaphatok egy korty vizet?',de:'Kann ich einen ___ Wasser haben?',a:'Schluck'},
{en:'At midday we all eat in the canteen.',hu:'Délben mindnyájan az étkezdében eszünk.',de:'Mittags essen wir alle in der ___.',a:'Kantine'},
{en:'My father gave me good advice.',hu:'Apám jó tanácsot adott.',de:'Mein Vater hat mir einen guten ___ gegeben.',a:'Rat',ok:['Tipp']},
{en:'There’s a heavy fine for illegal parking.',hu:'A tilosban parkolásért magas büntetés jár.',de:'Auf Falschparken steht eine hohe ___.',a:'Strafe'},
{en:'More than a hundred guests came to the party.',hu:'Több mint száz vendég jött az ünnepségre.',de:'Zu der Feier kamen über hundert ___.',a:'Gäste',ok:['Leute','Personen']},
{en:'His name didn’t come to mind.',hu:'Nem jutott eszembe a neve.',de:'Mir ist sein Name nicht ___.',a:'eingefallen'},
{en:'Wait a second, I’m almost ready.',hu:'Várj egy másodpercet, mindjárt kész vagyok.',de:'Warte eine ___, ich bin gleich fertig.',a:'Sekunde',ok:['Minute','Weile']},
{en:'The car almost hit me.',hu:'Az autó majdnem elütött.',de:'Der Wagen hätte mich ___ angefahren.',a:'beinahe',ok:['fast']},
{en:'Why are you late today of all days?',hu:'Miért éppen ma késel?',de:'Warum kommst du ___ heute zu spät?',a:'ausgerechnet'},
{en:'There’s not a single cloud in the sky.',hu:'Egyetlen felhő sincs az égen.',de:'Am ___ ist keine einzige Wolke.',a:'Himmel'},
{en:'Everybody was talking, only Paul said nothing.',hu:'Mindenki beszélt, csak Paul hallgatott.',de:'Alle haben geredet, nur Paul hat ___.',a:'geschwiegen'},
{en:'Did you put milk on the list?',hu:'Felírtad a tejet a listára?',de:'Hast du Milch auf die ___ geschrieben?',a:'Liste'}
],

/* ---------- Build ---------- */
build:[
{en:'If you have any questions, you can call me any time. (polite)',hu:'Ha kérdése van, bármikor felhívhat. (magázva)',de:'Falls Sie Fragen haben, können Sie mich jederzeit anrufen.',ok:['Sie können mich jederzeit anrufen, falls Sie Fragen haben.']},
{en:'We’ll deliver on Monday, provided you order today. (polite)',hu:'Hétfőn szállítunk, feltéve, hogy még ma rendel. (magázva)',de:'Wir liefern am Montag, vorausgesetzt, Sie bestellen noch heute.',ok:['Am Montag liefern wir, vorausgesetzt, Sie bestellen noch heute.']},
{en:'I’ll come along as long as there’s still a free seat.',hu:'Veletek megyek, amennyiben van még szabad hely.',de:'Ich komme mit, sofern noch ein Platz frei ist.',ok:['Sofern noch ein Platz frei ist, komme ich mit.']},
{en:'We’re having a barbecue in the garden unless it rains.',hu:'A kertben grillezünk, hacsak nem esik.',de:'Wir grillen im Garten, es sei denn, es regnet.'},
{en:'Unfortunately I can’t agree to that.',hu:'Ebbe sajnos nem mehetek bele.',de:'Darauf kann ich mich leider nicht einlassen.',ok:['Leider kann ich mich darauf nicht einlassen.','Ich kann mich darauf leider nicht einlassen.']},
{en:'We can still negotiate about the date.',hu:'Az időpontról még tárgyalhatunk.',de:'Über den Termin können wir noch verhandeln.',ok:['Wir können noch über den Termin verhandeln.','Wir können über den Termin noch verhandeln.']},
{en:'In return we’d like two more days.',hu:'Cserébe két nappal több időt szeretnénk.',de:'Im Gegenzug möchten wir zwei Tage mehr Zeit.',ok:['Wir möchten im Gegenzug zwei Tage mehr Zeit.']},
{en:'If you order more, we could deliver more cheaply. (polite)',hu:'Ha többet rendel, olcsóbban tudnánk szállítani. (magázva)',de:'Wenn Sie mehr bestellen, könnten wir günstiger liefern.',ok:['Wir könnten günstiger liefern, wenn Sie mehr bestellen.']},
{en:'Unfortunately I couldn’t think of a better solution.',hu:'Sajnos nem jutott eszembe jobb megoldás.',de:'Mir ist leider keine bessere Lösung eingefallen.',ok:['Leider ist mir keine bessere Lösung eingefallen.']},
{en:'We have to leave at once, otherwise the bus will go without us.',hu:'Azonnal indulnunk kell, különben nélkülünk megy el a busz.',de:'Wir müssen sofort los, sonst fährt der Bus ohne uns.'}
],

/* ---------- Connect ---------- */
choose:[
{de:'Ich lade dich ein, ___ du bringst den Nachtisch mit.',options:['vorausgesetzt,','falls','sofern','sonst'],a:0,en:'I’ll invite you, provided you bring the dessert.',hu:'Meghívlak, feltéve, hogy hozod a desszertet.',why:{en:'The verb is in position 2, so only vorausgesetzt fits',hu:'Az ige a második helyen áll, ezért csak a vorausgesetzt jó'}},
{de:'Zieh dich warm an, ___ wirst du krank.',options:['falls','sofern','sonst','außer'],a:2,en:'Dress warmly, otherwise you’ll get ill.',hu:'Öltözz melegen, különben beteg leszel.',why:{en:'What happens if you don’t: sonst',hu:'Ami akkor történik, ha nem: sonst'}},
{de:'___ Sie den Schlüssel finden, melden Sie sich bitte.',options:['Sonst','Falls','Es sei denn','Im Gegenzug'],a:1,en:'If you find the key, please get in touch. (polite)',hu:'Ha megtalálja a kulcsot, kérem, jelentkezzen.',why:{en:'Maybe it happens, verb at the end: falls',hu:'Lehet, hogy megtörténik, ige a végén: falls'}},
{de:'Wir fahren ans Meer, ___, das Auto ist noch kaputt.',options:['falls','vorausgesetzt','sofern','es sei denn'],a:3,en:'We’re going to the sea unless the car is still broken.',hu:'A tengerhez megyünk, hacsak nem rossz még az autó.',why:{en:'The one exception: es sei denn',hu:'Az egyetlen kivétel: es sei denn'}},
{de:'Ich passe auf deine Katze auf. ___ gießt du meine Blumen.',options:['Im Gegenzug','Falls','Es sei denn','Außer'],a:0,en:'I’ll look after your cat. In return you water my flowers.',hu:'Vigyázok a macskádra. Cserébe te megöntözöd a virágaimat.',why:{en:'You give, you get: im Gegenzug',hu:'Adsz és kapsz: im Gegenzug'}},
{de:'Niemand ___ dem Hund hat etwas gehört.',options:['sofern','falls','außer','sonst'],a:2,en:'Nobody except the dog heard anything.',hu:'A kutyán kívül senki sem hallott semmit.',why:{en:'An exception with a noun in the Dativ: außer',hu:'Kivétel Dativban álló főnévvel: außer'}},
{de:'Den Preis können wir senken, ___ Sie mehr als hundert Stück nehmen.',options:['sonst','sofern','im Gegenzug','es sei denn'],a:1,en:'We can lower the price as long as you take more than a hundred. (polite)',hu:'Csökkenthetjük az árat, amennyiben száznál többet vesz.',why:{en:'Yes, with a condition, verb at the end: sofern',hu:'Igen, feltétellel, ige a végén: sofern'}},
{de:'Der Regen hörte auf, ___ wir den neuen Schirm gekauft hatten.',options:['sonst','falls','außer','nachdem'],a:3,en:'The rain stopped after we had bought the new umbrella.',hu:'Elállt az eső, miután megvettük az új esernyőt.',why:{en:'First the buying, then the end of the rain: nachdem',hu:'Előbb a vásárlás, aztán az eső vége: nachdem'}}
],
connect:[
{x:'Es regnet vielleicht.',y:'Der Kongress findet im Saal statt.',use:'falls',de:'Falls es regnet, findet der Kongress im Saal statt.',ok:['Der Kongress findet im Saal statt, falls es regnet.'],en:'If it rains, the congress will take place in the hall.',hu:'Ha esik, a teremben lesz a kongresszus.'},
{x:'Ich nehme das Zimmer.',y:'Das Zimmer muss ruhig sein.',use:'sofern',de:'Ich nehme das Zimmer, sofern es ruhig ist.',ok:['Sofern es ruhig ist, nehme ich das Zimmer.','Sofern das Zimmer ruhig ist, nehme ich es.','Ich nehme das Zimmer, sofern das Zimmer ruhig ist.'],en:'I’ll take the room as long as it’s quiet.',hu:'Kiveszem a szobát, amennyiben csendes.'},
{x:'Wir unterschreiben heute.',y:'Sie müssen den Preis senken.',use:'vorausgesetzt',de:'Wir unterschreiben heute, vorausgesetzt, Sie senken den Preis.',ok:['Wir unterschreiben heute, vorausgesetzt, dass Sie den Preis senken.'],en:'We’ll sign today, provided you lower the price. (polite)',hu:'Ma aláírjuk, feltéve, hogy csökkenti az árat. (magázva)'},
{x:'Ich gehe jeden Tag laufen.',y:'Nur wenn es schneit, gehe ich nicht.',use:'es sei denn',de:'Ich gehe jeden Tag laufen, es sei denn, es schneit.',en:'I go running every day unless it’s snowing.',hu:'Minden nap futni megyek, hacsak nem havazik.'},
{x:'Wir liefern schneller.',y:'Sie bezahlen früher.',use:'im Gegenzug',de:'Wir liefern schneller, im Gegenzug bezahlen Sie früher.',ok:['Wir liefern schneller, und im Gegenzug bezahlen Sie früher.','Wir liefern schneller, Sie bezahlen im Gegenzug früher.'],en:'We’ll deliver faster; in return you’ll pay earlier. (polite)',hu:'Gyorsabban szállítunk, cserébe Ön korábban fizet.'},
{x:'Ruf ihn an.',y:'Er macht sich Sorgen, wenn du es nicht tust.',use:'sonst',de:'Ruf ihn an, sonst macht er sich Sorgen.',en:'Call him, otherwise he’ll worry.',hu:'Hívd fel, különben aggódni fog.'},
{x:'Nora sagte nichts.',y:'Herr Sandoval senkte den Preis selbst.',use:'weil',de:'Herr Sandoval senkte den Preis selbst, weil Nora nichts sagte.',ok:['Weil Nora nichts sagte, senkte Herr Sandoval den Preis selbst.'],en:'Mr Sandoval lowered the price himself because Nora said nothing.',hu:'Sandoval úr maga engedett az árból, mert Nora nem szólt semmit.'},
{x:'Er hat lange geschwiegen.',y:'Er hat unterschrieben.',use:'nachdem',de:'Nachdem er lange geschwiegen hatte, hat er unterschrieben.',ok:['Er hat unterschrieben, nachdem er lange geschwiegen hatte.','Nachdem er lange geschwiegen hatte, unterschrieb er.'],en:'After he had said nothing for a long time, he signed.',hu:'Miután sokáig hallgatott, aláírta. (férfi)'}
],

/* ---------- Translate ---------- */
translate:[
{en:'If you need help, call me.',hu:'Ha segítségre van szükséged, hívj fel.',de:'Falls du Hilfe brauchst, ruf mich an.',ok:['[Falls/Wenn/Sofern] du Hilfe brauchst, ruf mich (bitte) an.','Ruf mich an, [falls/wenn] du Hilfe brauchst.']},
{en:'I’m not agreeing to that.',hu:'Ebbe nem megyek bele.',de:'Darauf lasse ich mich nicht ein.',ok:['Ich lasse mich darauf nicht ein.','Ich lasse mich nicht darauf ein.']},
{en:'I’m coming unless I have to work.',hu:'Jövök, hacsak nem kell dolgoznom.',de:'Ich komme, es sei denn, ich muss arbeiten.',ok:['Ich komme, außer wenn ich arbeiten muss.','Ich komme, außer ich muss arbeiten.']},
{en:'Can you meet me halfway a little? (polite)',hu:'Tudna egy kicsit engedni? (magázva)',de:'Können Sie mir etwas entgegenkommen?',ok:['[Können/Könnten] Sie mir [etwas/ein bisschen/ein wenig] entgegenkommen?']},
{en:'I can’t think of anything.',hu:'Nem jut eszembe semmi.',de:'Mir fällt nichts ein.',ok:['Es fällt mir nichts ein.']},
{en:'We’ve agreed on fifty euros.',hu:'Ötven euróban egyeztünk meg.',de:'Wir haben uns auf fünfzig Euro geeinigt.',ok:['Wir haben uns auf fünfzig Euro verständigt.','Wir einigten uns auf fünfzig Euro.']},
{en:'Hurry up, otherwise we’ll be late.',hu:'Siess, különben elkésünk.',de:'Beeil dich, sonst kommen wir zu spät.',ok:['Beeil dich, [andernfalls/sonst] kommen wir zu spät.']},
{en:'We’re sticking to our plan.',hu:'Ragaszkodunk a tervünkhöz.',de:'Wir halten an unserem Plan fest.',ok:['An unserem Plan halten wir fest.']},
{en:'Today of all days I don’t have an umbrella.',hu:'Pont ma nincs nálam esernyő.',de:'Ausgerechnet heute habe ich keinen Schirm.',ok:['[Ausgerechnet/Gerade] heute habe ich keinen Schirm (dabei).']},
{en:'I could give you ten per cent. (polite)',hu:'Tudnék Önnek tíz százalékot adni.',de:'Ich könnte Ihnen zehn Prozent geben.',ok:['Ich könnte Ihnen zehn Prozent [Rabatt geben/Rabatt anbieten/anbieten].']},
{en:'Everybody except you knew.',hu:'Rajtad kívül mindenki tudta.',de:'Alle außer dir wussten es.',ok:['Alle außer dir haben es gewusst.','Außer dir wussten es alle.']},
{en:'My boss (female) decides about that.',hu:'Erről a főnöknőm dönt.',de:'Darüber entscheidet meine Chefin.',ok:['Meine Chefin entscheidet darüber.','Das entscheidet meine Chefin.']}
],
fromStory:[
{en:'It seems clever.',hu:'Okosnak tűnik.',de:'Es wirkt klug.'},
{en:'Then I’ll just buy somewhere else.',hu:'Akkor hát máshol veszem.',de:'Dann kaufe ich eben woanders.'},
{en:'But I insist on the date!',hu:'De a határidőhöz ragaszkodom!',de:'Aber an dem Termin halte ich fest!'},
{en:'Then I’m afraid it’ll be Saturday.',hu:'Akkor sajnos szombat lesz belőle.',de:'Dann wird es leider Samstag'},
{en:'He sent four.',hu:'Négyet küldött. (férfi)',de:'Er schickte vier.'},
{en:'Nobody has ever met me with silence for that long.',hu:'Ilyen sokáig még senki sem hallgatott rám.',de:'So lange hat mich noch niemand angeschwiegen.'}
],

/* ---------- Talk ---------- */
talk:{de:'Sie möchten etwas haben, das die andere Seite nicht gern gibt: mehr Zeit, einen besseren Preis oder einen Gefallen. Verhandeln Sie!',en:'You want something the other side doesn’t like to give: more time, a better price or a favour. Negotiate! (role play)',hu:'Olyasmit szeretne, amit a másik fél nem ad szívesen: több időt, jobb árat vagy egy szívességet. Tárgyaljon! (szerepjáték)',
steps:[
{name:{en:'What you want',hu:'Mit szeretnél'},say:['Ich würde gern über … sprechen.','Mir geht es vor allem um …']},
{name:{en:'Your offer with a condition',hu:'Ajánlat feltétellel'},say:['Wenn Sie …, könnte ich …','…, vorausgesetzt, …','sofern …']},
{name:{en:'Say no politely',hu:'Udvarias nem'},say:['So weit kann ich leider nicht gehen, aber …','Daran muss ich festhalten.']},
{name:{en:'Agreement',hu:'Megegyezés'},say:['Einigen wir uns auf …','Darauf lasse ich mich ein, es sei denn, …']}],
words:['falls','sofern','vorausgesetzt','es sei denn','im Gegenzug','verhandeln über','sich einlassen auf','festhalten an','verzichten auf','sich einigen auf'],
model:'Ich würde gern über den Abgabetermin sprechen. Ich weiß, der Bericht soll am Freitag fertig sein, und an der Qualität möchte ich auf jeden Fall festhalten. Mir geht es deshalb um drei Tage mehr. Wenn Sie mir bis Mittwoch Zeit geben, könnte ich auch die Zahlen vom letzten Jahr einbauen, die Sie so gern gehabt hätten. Falls das nicht möglich ist, gibt es einen zweiten Weg: Ich gebe am Freitag den ersten Teil ab, und den zweiten bekommen Sie am Dienstag, vorausgesetzt, die Kollegin aus der Buchhaltung ist nicht wieder im Urlaub. Auf den Anhang mit den Fotos könnten wir meiner Meinung nach verzichten, es sei denn, der Kunde fragt danach. Im Gegenzug halte ich den Vortrag am Donnerstag allein, dann müssen Sie nicht nach Kassel fahren. Dienstag? Gut, einigen wir uns auf Dienstag um zwölf. Darauf lasse ich mich ein.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Phone call',hu:'Telefonbeszélgetés'},setting:{en:'A man calls about a caravan he has seen in an advert.',hu:'Egy férfi egy hirdetésben látott lakókocsi miatt telefonál.'},lines:[
{who:'Herr Winkler',de:'Winkler, guten Tag. Ich rufe wegen des Wohnwagens an. Ist er noch zu haben?',en:'Winkler, hello. I’m calling about the caravan. Is it still available?',hu:'Winkler, jó napot. A lakókocsi miatt hívom. Megvan még?'},
{who:'Frau Öztürk',de:'Ja, aber es gibt noch zwei andere Interessenten.',en:'Yes, but two other people are interested as well.',hu:'Igen, de van még két másik érdeklődő is.'},
{who:'Herr Winkler',de:'Viertausend steht in der Anzeige. Können wir über den Preis verhandeln?',en:'Four thousand, it says in the advert. Can we negotiate about the price?',hu:'Négyezer van a hirdetésben. Tárgyalhatunk az árról?'},
{who:'Frau Öztürk',de:'Kommt darauf an. Was haben Sie sich vorgestellt?',en:'That depends. What did you have in mind? (polite)',hu:'Attól függ. Mire gondolt?'},
{who:'Herr Winkler',de:'Dreitausendzweihundert. Der Wagen ist immerhin sechzehn Jahre alt.',en:'Three thousand two hundred. The caravan is sixteen years old, after all.',hu:'Háromezer-kétszáz. A kocsi azért tizenhat éves.'},
{who:'Frau Öztürk',de:'Dafür war er nur auf einem einzigen Platz, nämlich in meinem Garten. Meine Töchter haben darin geschlafen. Dreitausendachthundert, und darunter gehe ich nicht, es sei denn, Sie zahlen bar und holen ihn am Wochenende ab.',en:'But it’s only ever been in one place, namely my garden. My daughters slept in it. Three thousand eight hundred, and I won’t go below that unless you pay cash and pick it up at the weekend. (polite)',hu:'Viszont egyetlen helyen állt, mégpedig a kertemben. A lányaim aludtak benne. Háromezer-nyolcszáz, és ez alá nem megyek, hacsak nem fizet készpénzben, és viszi el a hétvégén.'},
{who:'Herr Winkler',de:'Und falls ich beides mache?',en:'And if I do both?',hu:'És ha mindkettőt megteszem?'},
{who:'Frau Öztürk',de:'Dreieinhalb. Im Gegenzug lasse ich die Vorhänge drin. Die mit den Dinosauriern.',en:'Three and a half. In return I’ll leave the curtains in. The ones with the dinosaurs.',hu:'Három és fél. Cserébe benne hagyom a függönyöket. A dinoszauruszosakat.'},
{who:'Herr Winkler',de:'Auf die Vorhänge könnte ich verzichten.',en:'I could do without the curtains.',hu:'A függönyökről le tudnék mondani.'},
{who:'Frau Öztürk',de:'Dann dreitausendsechshundert.',en:'Then three thousand six hundred.',hu:'Akkor háromezer-hatszáz.'},
{who:'Herr Winkler',de:'Ich liebe Dinosaurier.',en:'I love dinosaurs.',hu:'Imádom a dinoszauruszokat.'}],
questions:[
{q:'Wie viel wollte Herr Winkler zuerst zahlen?',en:'How much did Mr Winkler want to pay at first?',hu:'Mennyit akart először fizetni Winkler úr?',options:['3.500 Euro','3.200 Euro','3.800 Euro'],a:1},
{q:'Wo stand der Wohnwagen bisher?',en:'Where has the caravan been until now?',hu:'Hol állt eddig a lakókocsi?',options:['Bei Frau Öztürk im Garten','Auf vielen Campingplätzen','Vor der Schule ihrer Töchter'],a:0},
{q:'Was muss er tun, um ihn billiger zu bekommen?',en:'What does he have to do to get it cheaper?',hu:'Mit kell tennie, hogy olcsóbban kapja meg?',options:['Neue Vorhänge kaufen','Die anderen Interessenten anrufen','Bar zahlen und ihn bald abholen'],a:2}]},
{kind:{en:'Podcast',hu:'Podcast'},setting:{en:'“Fünf Minuten Mut”: today about negotiating.',hu:'„Öt perc bátorság”: ma a tárgyalásról.'},lines:[
{who:'Tarek',de:'Willkommen bei „Fünf Minuten Mut“. Die meisten Menschen verhandeln nicht gern, dabei tun sie es ständig: mit Kindern über das Zubettgehen, mit dem Partner über den Urlaub, mit sich selbst über das letzte Stück Kuchen.',en:'Welcome to “Five Minutes of Courage”. Most people don’t like negotiating, although they do it all the time: with children about bedtime, with their partner about the holiday, with themselves about the last piece of cake.',hu:'Üdv az „Öt perc bátorságban”. A legtöbb ember nem szeret tárgyalni, pedig folyton ezt teszi: a gyerekekkel a lefekvésről, a párjával a nyaralásról, önmagával az utolsó szelet tortáról.'},
{who:'Tarek',de:'Drei Dinge helfen. Erstens: Nennen Sie einen Grund. Studien zeigen, dass Menschen viel öfter Ja sagen, sobald ein „weil“ im Satz steht, sogar wenn der Grund nicht besonders gut ist.',en:'Three things help. First: give a reason. Studies show that people say yes far more often as soon as there’s a “because” in the sentence, even if the reason isn’t particularly good. (polite)',hu:'Három dolog segít. Először: mondjon indokot. Kutatások szerint az emberek sokkal gyakrabban mondanak igent, ha van egy „mert” a mondatban, még ha az indok nem is különösebben jó.'},
{who:'Tarek',de:'Zweitens: Geben Sie nie etwas, ohne etwas dafür zu bekommen. Es muss nichts Großes sein. Sagen Sie zum Beispiel: „Gern, sofern ich dafür am Freitag früher gehen kann.“ So bleibt es ein Geschäft und wird kein Geschenk.',en:'Second: never give anything without getting something for it. It doesn’t have to be anything big. Say, for example: “Gladly, as long as I can leave earlier on Friday in return.” That way it stays a deal and doesn’t become a present. (polite)',hu:'Másodszor: soha ne adjon semmit úgy, hogy nem kap érte valamit. Nem kell, hogy nagy dolog legyen. Mondja például: „Szívesen, amennyiben cserébe pénteken korábban elmehetek.” Így üzlet marad, és nem lesz belőle ajándék.'},
{who:'Tarek',de:'Drittens, und das ist am schwersten: Halten Sie nach Ihrem Vorschlag den Mund. Wer nach der Zahl weiterredet, verhandelt gegen sich selbst. Zählen Sie im Kopf bis zehn. Falls Sie das nicht aushalten, trinken Sie etwas.',en:'Third, and this is the hardest: keep your mouth shut after your suggestion. Anyone who goes on talking after the number is negotiating against themselves. Count to ten in your head. If you can’t bear it, drink something. (polite)',hu:'Harmadszor, és ez a legnehezebb: a javaslata után maradjon csendben. Aki a szám után tovább beszél, az önmaga ellen tárgyal. Számoljon fejben tízig. Ha nem bírja, igyon valamit.'},
{who:'Tarek',de:'Und wann sollte man gar nicht verhandeln? Wenn man müde oder hungrig ist. Meine Großmutter hat einmal ein Klavier für einen Teller Suppe verkauft. Sie sagt bis heute, es war eine ausgezeichnete Suppe.',en:'And when shouldn’t you negotiate at all? When you’re tired or hungry. My grandmother once sold a piano for a plate of soup. To this day she says it was an excellent soup.',hu:'És mikor ne tárgyaljunk egyáltalán? Amikor fáradtak vagy éhesek vagyunk. A nagymamám egyszer eladott egy zongorát egy tányér levesért. A mai napig azt mondja, kitűnő leves volt.'}],
questions:[
{q:'Warum soll man einen Grund nennen?',en:'Why should you give a reason?',hu:'Miért mondjunk indokot?',options:['Weil man sonst unhöflich wirkt','Weil dann mehr Leute zustimmen','Weil es das Gesetz verlangt'],a:1},
{q:'Was ist laut Tarek der zweite Rat?',en:'According to Tarek, what’s the second piece of advice?',hu:'Tarek szerint mi a második tanács?',options:['Immer eine Gegenleistung verlangen','Immer zuerst Nein sagen','Am Freitag verhandeln'],a:0},
{q:'Was sollte man direkt nach dem eigenen Vorschlag tun?',en:'What should you do right after your own suggestion?',hu:'Mit tegyünk rögtön a saját javaslatunk után?',options:['Ihn genauer erklären','Den Raum verlassen','Still sein'],a:2},
{q:'Was zeigt das Beispiel mit der Großmutter?',en:'What does the example with the grandmother show?',hu:'Mit mutat a nagymama példája?',options:['Klaviere sind nicht viel wert.','Mit Hunger verhandelt man schlecht.','Alte Menschen verhandeln am besten.'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'A couple talk about whether to take a flat.',hu:'Egy pár arról beszélget, kivegyenek-e egy lakást.'},lines:[
{who:'Mira',de:'Also, nehmen wir sie? Die Vermieterin will bis sechs Uhr eine Antwort.',en:'So, are we taking it? The landlady wants an answer by six.',hu:'Na, kivesszük? A háziasszony hatig választ vár.'},
{who:'Aron',de:'Ich nehme sie, vorausgesetzt, wir bekommen das Zimmer zum Hof als Schlafzimmer.',en:'I’ll take it, provided we get the room facing the courtyard as our bedroom.',hu:'Kiveszem, feltéve, hogy az udvarra néző szoba lesz a hálószoba.'},
{who:'Mira',de:'Da wollte ich eigentlich arbeiten. Zur Straße hin kann ich nicht telefonieren, da fährt alle vier Minuten die Straßenbahn.',en:'I actually wanted to work there. I can’t make calls in the room facing the street, there’s a tram every four minutes.',hu:'Én pedig ott akartam dolgozni. Az utca felé nem tudok telefonálni, négypercenként jár a villamos.'},
{who:'Aron',de:'Und ich kann da nicht schlafen, es sei denn, ich bin krank.',en:'And I can’t sleep there unless I’m ill.',hu:'Én meg ott nem tudok aludni, hacsak nem vagyok beteg.'},
{who:'Mira',de:'Dann machen wir es so: Nachts gehört das Hofzimmer uns beiden, tagsüber mir. Wir kaufen ein Bett, das man in den Schrank klappen kann.',en:'Then let’s do it like this: at night the courtyard room belongs to both of us, during the day to me. We’ll buy a bed that folds up into the cupboard.',hu:'Akkor csináljuk így: éjjel az udvari szoba mindkettőnké, nappal az enyém. Veszünk egy ágyat, amit fel lehet hajtani a szekrénybe.'},
{who:'Aron',de:'Darauf lasse ich mich ein, sofern ich nicht jeden Morgen das Bett machen muss.',en:'I’ll agree to that as long as I don’t have to make the bed every morning.',hu:'Ebbe belemegyek, amennyiben nem nekem kell minden reggel beágyazni.'},
{who:'Mira',de:'Bei so einem Bett ist das Pflicht, sonst fallen dir die Kissen auf den Kopf.',en:'With a bed like that you have to, otherwise the pillows will fall on your head.',hu:'Ilyen ágynál ez kötelező, különben a fejedre esnek a párnák.'},
{who:'Aron',de:'Also montags bis mittwochs ich, donnerstags bis samstags du.',en:'So Mondays to Wednesdays me, Thursdays to Saturdays you.',hu:'Akkor hétfőtől szerdáig én, csütörtöktől szombatig te.'},
{who:'Mira',de:'Und sonntags?',en:'And Sundays?',hu:'És vasárnap?'},
{who:'Aron',de:'Sonntags stehen wir einfach nicht auf. Ruf sie an!',en:'On Sundays we just don’t get up. Call her!',hu:'Vasárnap egyszerűen nem kelünk fel. Hívd fel!'}],
questions:[
{q:'Was stört an dem Zimmer zur Straße?',en:'What’s the problem with the room facing the street?',hu:'Mi a baj az utcai szobával?',options:['Der Lärm der Straßenbahn','Das fehlende Fenster','Die hohe Miete'],a:0},
{q:'Wie lösen die beiden das Problem?',en:'How do the two solve the problem?',hu:'Hogyan oldják meg ketten a problémát?',options:['Sie nehmen eine andere Wohnung.','Mira arbeitet im Büro.','Sie nutzen das ruhige Zimmer zu zwei Zwecken.'],a:2},
{q:'Worüber verhandeln sie zuletzt?',en:'What do they negotiate about last?',hu:'Miről tárgyalnak a végén?',options:['Über die Farbe der Kissen','Über das Bettenmachen','Über den Anruf bei der Vermieterin'],a:1}]}
],
dictation:[
{de:'Falls Sie Fragen haben, bin ich bis fünf Uhr hier.',en:'If you have any questions, I’m here until five. (polite)',hu:'Ha kérdése van, öt óráig itt vagyok.'},
{de:'Wir haben uns auf einen neuen Termin geeinigt.',en:'We’ve agreed on a new date.',hu:'Megegyeztünk egy új időpontban.'},
{de:'Ich komme gern mit, sofern ich fahren darf.',en:'I’d be happy to come along as long as I’m allowed to drive.',hu:'Szívesen megyek, amennyiben én vezethetek.'},
{de:'Wir liefern pünktlich, es sei denn, es schneit wieder.',en:'We’ll deliver on time unless it snows again.',hu:'Pontosan szállítunk, hacsak nem havazik megint.'},
{de:'Ausgerechnet am Freitag war der Himmel tiefblau.',en:'On Friday of all days the sky was deep blue.',hu:'Pont pénteken volt mélykék az ég.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'A customer wants a lower price. Write a friendly answer with an offer and a condition.',hu:'Egy ügyfél alacsonyabb árat kér. Írj barátságos választ ajánlattal és feltétellel.'},words:['liefern','sofern','im Gegenzug','das Stück','abweichen von','entgegenkommen'],model:'Sehr geehrter Herr Sandoval, vielen Dank für Ihre Anfrage. Leider können wir von unserer Preisliste nicht stark abweichen. Ich möchte Ihnen aber gern entgegenkommen: Sofern Sie mindestens fünfhundert Lampen nehmen, kostet das Stück nur noch elf Euro. Im Gegenzug bitten wir Sie, die Ware selbst abzuholen, denn wir können im Mai nicht nach Süden liefern. Geben Sie mir bis Montag Bescheid? Mit freundlichen Grüßen, Tarek Haddad'},
{task:{en:'Suggest a swap to a friend or neighbour: what you offer and what you want for it.',hu:'Javasolj cserét egy barátnak vagy szomszédnak: mit adsz, és mit kérsz érte.'},words:['falls','vorausgesetzt','zurückgeben','die Weile','der Keks','es sei denn'],model:'Liebe Mira, hast du noch das große Zelt? Ich würde es gern für zwei Wochen leihen, vorausgesetzt, ihr braucht es nicht selbst. Ich verspreche, dass ich es trocken und sauber zurückgeben werde, es sei denn, ein Bär kommt vorbei. Dafür backe ich dir jede Woche Kekse, und zwar eine ganze Weile lang. Du isst doch gern Kekse, oder? Falls nicht, nimmt sie bestimmt Aron. Liebe Grüße, Jonas'},
{task:{en:'Tell a friend about a time you got something without saying much.',hu:'Mesélj egy barátnak arról, amikor szinte szó nélkül kaptál meg valamit.'},words:['schweigen','einfallen','der Schluck','sich einigen auf','beinahe','seufzen'],model:'Lieber Kofi, gestern wollte ich ein altes Fahrrad kaufen. Der Mann verlangte achtzig Euro. Mir ist einfach nichts eingefallen, also habe ich geschwiegen und einen Schluck Wasser getrunken. „Na gut, siebzig“, sagte er. Ich habe weiter geschwiegen. Er seufzte. „Sechzig!“ Beinahe hätte ich gelacht. Am Ende haben wir uns auf fünfzig geeinigt, und das Schloss gab es dazu. Schweigen ist billiger als Reden. Deine Leyla'}
]
});
