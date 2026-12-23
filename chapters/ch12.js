/* ==========================================================================
   Chapter 12, level A2: Ans Meer, fast (To the sea, almost)
   Grammar: weil with the verb at the end; deshalb and trotzdem with the verb next;
   time with seit, vor, nach, bis. Verbs with extra words: losfahren, sich freuen
   auf, übernachten in …
   Listening: the radio with traffic news, a voicemail from the train, a couple in a
   car, a weather report; dictation.
   Content only; the page is ch12.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch12',n:12,level:'A2',
title:'Ans Meer, fast',
titles:{en:'To the sea, almost',hu:'A tengerhez, majdnem'},
blurb:{en:'Four neighbours, one small car, and three of them know the shortest way to the sea. The parrot has an opinion, too.',hu:'Négy szomszéd, egy kis autó, és hárman is tudják a legrövidebb utat a tengerhez. A papagájnak is van véleménye.'},
names:['Lili','Lauch','Brandt','Jonas','Regenfurt'],

/* ---------- Story ---------- */
pages:
[
["Lili wohnt seit acht Monaten in Regenfurt, aber sie hat noch nie das Meer gesehen.",
"„Noch nie?“, hat Herr Lauch gefragt. „Es ist doch nur zwei Stunden von hier!“",
"Deshalb haben am Samstag um sieben vier Leute vor einem kleinen roten Auto gestanden: Lili, Herr Lauch, Frau Brandt und Jonas, der Student aus dem dritten Stock. Der Papagei war auch dabei, weil er nicht gern allein ist.",
"Das Auto gehört Frau Brandt. Sie sind pünktlich losgefahren, und Frau Brandt hat am Lenkrad gesessen, weil sie den Weg seit fünfzig Jahren kennt. Herr Lauch hat vorne gesessen, weil er einen kurzen Weg kennt. Und Jonas hatte sein Handy in der Hand, weil es jeden Weg kennt. Lili hat hinten gesessen und sich auf das Meer gefreut. Auf ihren Knien hatte sie die Badetücher, den Kuchen und den Papagei.",
"„Nicht auf die Autobahn!“, hat Herr Lauch gerufen. „Dort ist immer Stau. Fahren wir durch den Wald!“",
"„Bitte wenden!“, hat das Handy gesagt.",
"Nach einer Stunde sind sie in ein kleines Dorf gekommen. Vor der Kirche hat ein Huhn geschlafen. Nach zwei Stunden sind sie wieder in ein Dorf gekommen. Es hatte auch eine Kirche, und davor hat ein Huhn geschlafen.",
"„Das ist ein anderes Dorf“, hat Herr Lauch gesagt.",
"„Das Huhn hat uns aber gegrüßt“, hat Jonas geantwortet.",
"Um elf haben sie eine Pause gemacht, weil alle Hunger hatten. Sie haben den Kuchen gegessen und auf drei verschiedene Karten gesehen. Frau Brandt hatte eine Karte von 1974, Herr Lauch hatte eine Karte im Kopf, und Jonas hatte kein Netz mehr. Trotzdem haben alle drei gesagt: „Ich weiß genau, wo wir sind.“",
"Danach hat es geregnet. Dann hat die Sonne geschienen, dann hat es wieder geregnet. „Das Wetter am Meer!“, hat Frau Brandt zufrieden gesagt. „Wir sind fast da.“",
"„Bitte wenden!“, hat jemand gerufen. Aber das Handy war aus. Es war der Papagei.",
"Um vier Uhr hat das Auto ein kleines Geräusch gemacht, und dann hat es gar nichts mehr gemacht. Links war ein Feld, rechts war ein Feld, und vor ihnen war ein sehr kleiner Bauernhof."],
["Herr Lauch hat seinen Werkzeugkasten genommen und lange in das Auto gesehen. „Es ist nicht kaputt“, hat er schließlich gesagt. „Es hat nur Durst.“ Seit Regenfurt hat niemand getankt.",
"Vom Bauernhof ist eine Frau mit einem Hund gekommen. „Wohin möchten Sie denn?“, hat sie gefragt.",
"„Ans Meer!“, haben alle vier gesagt.",
"Die Bäuerin hat ein bisschen gelacht. „Das Meer ist im Norden. Und Sie sind im Süden. Hier ist die nächste Tankstelle, und die macht morgen um neun auf.“",
"Es war ganz still im Auto. Lili hat aus dem Fenster gesehen. Dann hat der Papagei gesagt: „Bitte wenden.“ Und alle haben so laut gelacht, bis der Hund auch mitgemacht hat.",
"Sie haben bei der Bäuerin übernachtet, in einem kleinen Haus voll Stroh. Ein Hotel war nicht in der Nähe, deshalb hat die Bäuerin ihnen Decken, Suppe und frisches Brot gebracht. „Und das Meer?“, hat Herr Lauch traurig gefragt. „Lili hat sich doch so gefreut.“",
"Vor dem Essen ist Frau Brandt in die Küche gegangen. Sie ist mit einer großen Schüssel zurückgekommen, voll mit warmem Wasser. „Schuhe aus!“, hat sie gesagt. Dann hat sie Salz in das Wasser geworfen, eine ganze Packung.",
"Vier Leute haben auf einer Bank gesessen, acht Füße waren im Salzwasser. Die Sonne ist langsam untergegangen. Der Wind ist über das grüne Feld gelaufen und hat Wellen gemacht, eine nach der anderen. Jonas hat auf seinem Handy ein Video gesucht, und schließlich haben sie auch Möwen gehört. Der Papagei hat sofort geantwortet.",
"„Ist es am Meer auch so?“, hat Lili gefragt.",
"„Ja“, hat Frau Brandt gesagt. „Aber dort ist kein Platz auf der Bank.“",
"Sie sind bis elf Uhr draußen geblieben, trotzdem war niemand müde.",
"Am Sonntag nach dem Frühstück haben sie getankt und sind abgefahren, dieses Mal auf der Autobahn. Nach vierzig Minuten sind sie in Regenfurt angekommen. Niemand hat etwas dazu gesagt.",
"Lili hat noch am Abend eine Karte an ihre Mutter geschrieben: „Liebe Mama, das Meer war wunderbar. Es ist grün, und es riecht nach Suppe. Nächstes Jahr fahren wir wieder fast hin.“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"Lili":["Lili","Lili"],"wohnt":["lives","lakik"],"Regenfurt":["Regenfurt (an invented town)","Regenfurt (kitalált város)"],"Meer":["sea","tenger"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Auto":["car","autó"],"Brandt":["Brandt (a surname)","Brandt (vezetéknév)"],"Jonas":["Jonas","Jonas"],"Student":["student","egyetemista"],"Stock":["floor, storey","emelet"],
"Papagei":["parrot","papagáj"],"gern":["gladly, of course","szívesen"],"pünktlich":["on time","pontosan"],"losgefahren":["(losfahren) set off","(losfahren) elindult (járművel)"],"Lenkrad":["steering wheel","kormánykerék"],"gesessen":["(sitzen) sat","(sitzen) ült"],"fünfzig":["fifty","ötven"],"vorne":["in front","elöl"],"hinten":["at the back","hátul"],"gefreut":["(sich freuen auf) looked forward to","(sich freuen auf) előre örült valaminek"],
"Knien":["knees","térdek"],"Badetücher":["bath towels","fürdőlepedők"],"Kuchen":["cake","sütemény"],"Autobahn":["motorway","autópálya"],"gerufen":["(rufen) called, shouted","(rufen) kiáltott"],"Stau":["traffic jam","dugó"],"Wald":["forest","erdő"],"wenden":["turn round","visszafordulni"],"Dorf":["village","falu"],"Kirche":["church","templom"],
"Huhn":["chicken","tyúk"],"geschlafen":["(schlafen) slept","(schlafen) aludt"],"davor":["in front of it","előtte"],"gegrüßt":["(grüßen) said hello to","(grüßen) köszönt"],"geantwortet":["(antworten) answered","(antworten) válaszolt"],"Pause":["pause","szünet"],"Hunger":["hunger; (Hunger haben) to be hungry","éhség; (Hunger haben) éhes"],"gegessen":["eaten","evett"],"verschiedene":["different","különböző"],"Karten":["maps","térképek"],
"Karte":["map; card","térkép; lap"],"1974":["1974","1974"],"Netz":["network, signal","hálózat, térerő"],"geregnet":["rained","esett az eső"],"Sonne":["sun(shine)","napsütés"],"geschienen":["(scheinen) shone","(scheinen) sütött (a nap)"],"Wetter":["weather","időjárás"],"zufrieden":["satisfied, contentedly","elégedetten"],"Geräusch":["noise","zaj"],"gar":["(gar nichts) nothing at all","(gar nichts) egyáltalán semmi"],
"Feld":["field","szántóföld"],"Bauernhof":["farm","tanya, parasztgazdaság"],"Werkzeugkasten":["toolbox","szerszámosláda"],"kaputt":["broken","elromlott"],"Durst":["thirst; (Durst haben) to be thirsty","szomjúság; (Durst haben) szomjas"],"getankt":["(tanken) filled up with petrol","(tanken) tankolt"],"Hund":["dog","kutya"],"Bäuerin":["farmer (woman)","parasztasszony, gazdaasszony"],"bisschen":["(ein bisschen) a little","(ein bisschen) egy kicsit"],"gelacht":["laughed","nevettek"],
"Norden":["north","észak"],"Süden":["south","dél"],"Tankstelle":["petrol station","benzinkút"],"still":["quiet","csend"],"mitgemacht":["(mitmachen) joined in","(mitmachen) beszállt"],"übernachtet":["(übernachten) stayed the night","(übernachten) éjszakázott"],"Stroh":["straw","szalma"],"Hotel":["hotel","szálloda"],"Nähe":["(in der Nähe) nearby","(in der Nähe) a közelben"],"Decken":["blankets","takarók"],
"Suppe":["soup","leves"],"frisches":["fresh","friss"],"Brot":["bread","kenyér"],"traurig":["sad(ly)","szomorú(an)"],"Essen":["food, meal","étel"],"Küche":["kitchen","konyha"],"Schüssel":["bowl","tál"],"zurückgekommen":["come back","visszajöttek"],"warmem":["warm","meleg"],"Schuhe":["shoes","cipők"],
"Salz":["salt","só"],"geworfen":["(werfen) thrown","(werfen) dobott"],"Packung":["packet","csomag"],"Bank":["bench","pad"],"Füße":["feet","lábak"],"Salzwasser":["salt water","sós víz"],"untergegangen":["(untergehen) gone down","(untergehen) lement (a nap)"],"Wind":["wind","szél"],"gelaufen":["run","futott"],"Wellen":["waves","hullámok"],
"Video":["video","videó"],"gesucht":["looked for","kereste"],"Möwen":["seagulls","sirályok"],"müde":["tired","fáradt"],"Frühstück":["breakfast","reggeli"],"abgefahren":["(abfahren) left","(abfahren) elindult"],"vierzig":["forty","negyven"],"angekommen":["arrived","megérkezett"],"Liebe":["Dear","Kedves"],"Mama":["Mum","anya"],
"wunderbar":["wonderful","csodálatos"],"riecht":["smells","illata van"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'On the road',hu:'Úton'},words:[
{de:'das Auto',en:'the car',hu:'autó'},
{de:'die Autobahn',en:'the motorway',hu:'autópálya'},
{de:'der Stau',en:'the traffic jam',hu:'dugó'},
{de:'die Tankstelle',en:'the petrol station',hu:'benzinkút'},
{de:'die Karte',en:'the map; card',hu:'térkép; kártya, lap',forms:['Karten']},
{de:'der Norden',en:'the north',hu:'észak'},
{de:'der Süden',en:'the south',hu:'dél'},
{de:'das Netz',en:'the network, signal',hu:'hálózat, térerő'}]},
{name:{en:'Outside',hu:'A szabadban'},words:[
{de:'das Meer',en:'the sea',hu:'tenger'},
{de:'die Welle',en:'the wave',hu:'hullám',forms:['Wellen']},
{de:'die Möwe',en:'the seagull',hu:'sirály',forms:['Möwen']},
{de:'der Wald',en:'the forest',hu:'erdő'},
{de:'das Feld',en:'the field',hu:'szántóföld'},
{de:'der Wind',en:'the wind',hu:'szél'},
{de:'das Wetter',en:'the weather',hu:'időjárás'},
{de:'die Sonne',en:'the sun',hu:'nap (égitest)'}]},
{name:{en:'Verbs with extra words',hu:'Igék plusz szóval'},words:[
{de:'losfahren',en:'to set off',hu:'elindulni (járművel)',sep:'los',forms:['losgefahren']},
{de:'abfahren',en:'to leave, depart',hu:'elindulni, távozni',sep:'ab',forms:['abgefahren']},
{de:'ankommen in',en:'to arrive in',hu:'megérkezni valahová',c:'Dat',sep:'an',forms:['angekommen']},
{de:'sich freuen auf',en:'to look forward to',hu:'előre örülni valaminek',c:'Akk',forms:['gefreut']},
{de:'übernachten in',en:'to stay the night in',hu:'éjszakázni valahol',c:'Dat',forms:['übernachtet']},
{de:'eine Pause machen',en:'to take a break',hu:'szünetet tartani',forms:['eine Pause gemacht']},
{de:'wenden',en:'to turn round',hu:'visszafordulni',ok:['umdrehen']},
{de:'tanken',en:'to fill up with petrol',hu:'tankolni',forms:['getankt']}]},
{name:{en:'On the farm',hu:'A tanyán'},words:[
{de:'die Bäuerin',en:'the farmer (woman)',hu:'parasztasszony'},
{de:'der Bauernhof',en:'the farm',hu:'tanya, parasztgazdaság'},
{de:'das Badetuch',en:'the bath towel',hu:'fürdőlepedő',forms:['Badetücher']},
{de:'die Suppe',en:'the soup',hu:'leves'},
{de:'das Salz',en:'the salt',hu:'só'},
{de:'die Packung',en:'the packet',hu:'csomag, doboz'},
{de:'der Hunger',en:'the hunger',hu:'éhség',note:{en:'Ich habe Hunger: I’m hungry.',hu:'Ich habe Hunger: éhes vagyok.'}},
{de:'der Durst',en:'the thirst',hu:'szomjúság',note:{en:'Ich habe Durst: I’m thirsty.',hu:'Ich habe Durst: szomjas vagyok.'}}]},
{name:{en:'Why, when, where',hu:'Miért, mikor, hol'},words:[
{de:'weil',en:'because (the verb goes last)',hu:'mert (az ige a végén)'},
{de:'deshalb',en:'that’s why',hu:'ezért',ok:['darum','deswegen']},
{de:'trotzdem',en:'all the same, anyway',hu:'mégis, ennek ellenére'},
{de:'seit',en:'since, for',hu:'óta'},
{de:'bis',en:'until',hu:'-ig'},
{de:'vorne',en:'in front',hu:'elöl'},
{de:'hinten',en:'at the back',hu:'hátul'},
{de:'fast',en:'almost',hu:'majdnem'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'weil: the verb goes to the end',hu:'weil: az ige a végére kerül'},
targets:['weil er nicht gern allein ist','weil sie den Weg seit fünfzig Jahren kennt','weil er einen kurzen Weg kennt','weil es jeden Weg kennt','weil alle Hunger hatten'],
text:{en:'weil gives the reason. After weil the verb waits until the very end: Ich bleibe hier, weil ich müde bin. In the Perfekt, haben or sein is last of all: weil ich gearbeitet habe. If the weil part comes first, the main part begins with its verb: Weil ich müde bin, bleibe ich hier. denn means the same but changes nothing: denn ich bin müde.',hu:'A weil az okot adja meg. A weil után az ige a legvégéig vár: Ich bleibe hier, weil ich müde bin. Perfektben a haben vagy a sein kerül a legvégére: weil ich gearbeitet habe. Ha a weil-es rész áll elöl, a főmondat az igével kezdődik: Weil ich müde bin, bleibe ich hier. A denn ugyanazt jelenti, de nem változtat semmin: denn ich bin müde.'},
table:[['','weil','…','verb'],['Ich esse,','*weil*','ich Hunger','*habe*.'],['Wir fahren ans Meer,','*weil*','die Sonne','*scheint*.'],['Sie ist müde,','*weil*','sie viel gearbeitet','*hat*.']],
examples:[{de:'Ich trinke Tee, weil ich krank bin.',en:'I’m drinking tea because I’m ill.',hu:'Teát iszom, mert beteg vagyok.'},{de:'Er kommt nicht, weil er arbeiten muss.',en:'He isn’t coming because he has to work.',hu:'Nem jön, mert dolgoznia kell. (férfi)'},{de:'Weil der Bus nicht gekommen ist, bin ich gelaufen.',en:'Because the bus didn’t come, I walked.',hu:'Mivel nem jött a busz, gyalog mentem.'}],
drill:[{en:'I’m closing the window because it’s cold.',hu:'Becsukom az ablakot, mert hideg van.',de:'Ich mache das Fenster zu, weil es kalt ___ (sein).',a:'ist'},
{en:'We’re staying here because it’s raining.',hu:'Itt maradunk, mert esik.',de:'Wir bleiben hier, ___ es regnet.',a:'weil'},
{en:'She’s learning German because she’d like to work in Cologne.',hu:'Németül tanul, mert Kölnben szeretne dolgozni. (nő)',de:'Sie lernt Deutsch, weil sie in Köln arbeiten ___ (möchten).',a:'möchte'},
{en:'He has a stomach ache because he ate too much.',hu:'Fáj a hasa, mert túl sokat evett. (férfi)',de:'Er hat Bauchschmerzen, weil er zu viel gegessen ___.',a:'hat'},
{en:'Because I have no money, I’m staying at home.',hu:'Mivel nincs pénzem, otthon maradok.',de:'Weil ich kein Geld habe, ___ ich zu Hause. (bleiben)',a:'bleibe'}]},
{title:{en:'deshalb and trotzdem: the verb comes next',hu:'deshalb és trotzdem: utánuk az ige jön'},
targets:['Deshalb haben am Samstag um sieben','Trotzdem haben alle drei gesagt','deshalb hat die Bäuerin ihnen','trotzdem war niemand müde'],
text:{en:'deshalb (that’s why) gives the result you expect. trotzdem (all the same) gives the surprise. Both take first place in their sentence, so the verb comes at once and the person after it: Es regnet, deshalb nehme ich den Schirm. Es regnet, trotzdem gehe ich raus.',hu:'A deshalb (ezért) a várható következményt mondja, a trotzdem (mégis) a meglepetést. Mindkettő a mondata első helyén áll, ezért rögtön az ige jön, és csak utána a személy: Es regnet, deshalb nehme ich den Schirm. Es regnet, trotzdem gehe ich raus.'},
table:[['','1','verb','person …'],['Es regnet,','*deshalb*','*bleibe*','ich zu Hause.'],['Es regnet,','*trotzdem*','*gehe*','ich spazieren.'],['Ich bin krank,','*deshalb*','*trinke*','ich Tee.'],['Ich bin krank,','*trotzdem*','*arbeite*','ich.']],
examples:[{de:'Heute ist Sonntag, deshalb schlafen wir lange.',en:'Today is Sunday, that’s why we’re sleeping late.',hu:'Ma vasárnap van, ezért sokáig alszunk.'},{de:'Der Film war langweilig, trotzdem bin ich geblieben.',en:'The film was boring, but I stayed all the same.',hu:'A film unalmas volt, mégis maradtam.'},{de:'Meine Katze ist alt. Trotzdem springt sie auf jeden Schrank.',en:'My cat is old. She still jumps onto every cupboard.',hu:'A macskám öreg. Mégis felugrik minden szekrényre.'}],
drill:[{en:'I’m hungry, that’s why I’m making soup.',hu:'Éhes vagyok, ezért levest főzök.',de:'Ich habe Hunger, ___ koche ich eine Suppe.',a:'deshalb',ok:['darum','deswegen']},
{en:'The car is old, but it goes very well all the same.',hu:'Az autó régi, mégis nagyon jól megy.',de:'Das Auto ist alt, ___ fährt es sehr gut.',a:'trotzdem'},
{en:'It’s late, that’s why we’re going home.',hu:'Késő van, ezért hazamegyünk.',de:'Es ist spät, deshalb ___ (gehen) wir nach Hause.',a:'gehen'},
{en:'He’s ill, but he went to the office anyway.',hu:'Beteg, mégis bement az irodába. (férfi)',de:'Er ist krank, trotzdem ___ (sein) er ins Büro gefahren.',a:'ist'},
{en:'I don’t like fish, that’s why I eat pizza without tuna.',hu:'Nem szeretem a halat, ezért tonhal nélkül eszem a pizzát.',de:'Ich mag keinen Fisch, ___ esse ich die Pizza ohne Thunfisch.',a:'deshalb',ok:['darum','deswegen']}]},
{title:{en:'Time: seit, vor, nach, bis',hu:'Idő: seit, vor, nach, bis'},
targets:['Lili wohnt seit acht Monaten in Regenfurt','Nach einer Stunde sind sie','Seit Regenfurt hat niemand getankt','Vor dem Essen ist Frau Brandt','bis elf Uhr draußen geblieben','Nach vierzig Minuten sind sie'],
text:{en:'seit is for something that began in the past and still goes on, so German uses the present: Ich wohne seit einem Jahr hier. vor + time means “ago”: vor einem Jahr. nach means “after”: nach dem Essen. bis is the end point: bis elf Uhr. seit, vor and nach take the Dativ when they tell the time.',hu:'A seit olyasmihez kell, ami a múltban kezdődött, és még tart, ezért a németben jelen idő áll: Ich wohne seit einem Jahr hier. A vor + idő jelentése „ezelőtt”: vor einem Jahr. A nach jelentése „után”: nach dem Essen. A bis a végpont: bis elf Uhr. A seit, a vor és a nach időhatározóként Dativval áll.'},
table:[['*seit* einem Jahr',{en:'for a year, still now',hu:'egy éve (még most is)'}],['*vor* einem Jahr',{en:'a year ago',hu:'egy évvel ezelőtt'}],['*nach* einem Jahr',{en:'after a year',hu:'egy év múlva, egy év után'}],['*bis* Montag',{en:'until Monday',hu:'hétfőig'}]],
examples:[{de:'Vor einer Stunde war der Zug noch da.',en:'An hour ago the train was still here.',hu:'Egy órája a vonat még itt volt.'},{de:'Nach der Arbeit gehe ich schwimmen.',en:'After work I go swimming.',hu:'Munka után úszni megyek.'},{de:'Die Bibliothek ist bis acht Uhr offen.',en:'The library is open until eight.',hu:'A könyvtár nyolcig van nyitva.'}],
drill:[{en:'We’ve known each other since our school days, so for twenty years.',hu:'Az iskola óta ismerjük egymást, tehát húsz éve.',de:'Wir kennen uns ___ der Schulzeit, also seit zwanzig Jahren.',a:'seit'},
{en:'I arrived in Vienna two weeks ago.',hu:'Két hete érkeztem Bécsbe.',de:'Ich bin ___ zwei Wochen in Wien angekommen.',a:'vor'},
{en:'After breakfast I brush my teeth.',hu:'Reggeli után fogat mosok.',de:'___ dem Frühstück putze ich mir die Zähne.',a:'Nach',ok:['Vor']},
{en:'The shop is only open until six.',hu:'Az üzlet csak hatig van nyitva.',de:'Das Geschäft ist nur ___ sechs Uhr offen.',a:'bis'},
{en:'I’ve had a cat for a month.',hu:'Egy hónapja van egy macskám.',de:'Seit ___ (ein) Monat habe ich eine Katze.',a:'einem'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'At the petrol station',hu:'A benzinkútnál'},lines:[
{who:'Mann',de:'Entschuldigung, fahren wir hier richtig nach Hamburg?',en:'Excuse me, is this the right way to Hamburg?',hu:'Elnézést, jó felé megyünk Hamburgba?'},
{who:'Kassiererin',de:'Nach Hamburg? Das ist im Norden. Sie sind fast in der Schweiz!',en:'To Hamburg? That’s in the north. You’re almost in Switzerland! (polite)',hu:'Hamburgba? Az északon van. Önök majdnem Svájcban vannak!'},
{who:'Mann',de:'Ich habe es doch gesagt! Seit drei Stunden sage ich es!',en:'I said so! I’ve been saying it for three hours!',hu:'Én mondtam! Három órája mondom!'},
{who:'Frau',de:'Du hast gar nichts gesagt, weil du geschlafen hast.',en:'You didn’t say anything at all because you were asleep.',hu:'Semmit sem mondtál, mert aludtál.'},
{who:'Mann',de:'Trotzdem habe ich recht.',en:'I’m still right.',hu:'Mégis igazam van.'},
{who:'Kassiererin',de:'Bis Hamburg sind es achthundert Kilometer. Möchten Sie einen Kaffee?',en:'It’s eight hundred kilometres to Hamburg. Would you like a coffee? (polite)',hu:'Hamburgig nyolcszáz kilométer. Kérnek egy kávét? (magázva)'},
{who:'Frau',de:'Zwei, bitte. Und eine Karte. Eine große.',en:'Two, please. And a map. A big one.',hu:'Kettőt kérünk. És egy térképet. Egy nagyot.'}]},
{title:{en:'Holiday plans',hu:'Nyaralási tervek'},lines:[
{who:'Oskar',de:'Ich freue mich so auf den Urlaub! Zwei Wochen nur Sonne.',en:'I’m looking forward to the holiday so much! Two weeks of nothing but sunshine.',hu:'Annyira várom a nyaralást! Két hét, csupa napsütés.'},
{who:'Vera',de:'Wohin fahrt ihr denn?',en:'Where are you going?',hu:'Hová mentek?'},
{who:'Oskar',de:'Nach Island.',en:'To Iceland.',hu:'Izlandra.'},
{who:'Vera',de:'Nach Island? Dort regnet es doch immer!',en:'To Iceland? But it always rains there!',hu:'Izlandra? Hiszen ott mindig esik!'},
{who:'Oskar',de:'Deshalb war die Reise auch so billig.',en:'That’s why the trip was so cheap.',hu:'Ezért is volt olyan olcsó az út.'},
{who:'Vera',de:'Und trotzdem freust du dich auf die Sonne?',en:'And you’re looking forward to the sun all the same?',hu:'És te mégis a napsütést várod?'},
{who:'Oskar',de:'Natürlich. Sie scheint dort im Sommer bis Mitternacht. Hinter den Wolken.',en:'Of course. In summer it shines there until midnight. Behind the clouds.',hu:'Persze. Nyáron ott éjfélig süt. A felhők mögött.'}]}
],
sort:[
{title:{en:'weil or deshalb?',hu:'weil vagy deshalb?'},buckets:['weil','deshalb'],items:[['…, ___ ich müde bin.',0],['…, ___ bin ich müde.',1],['…, ___ nehme ich den Bus.',1],['…, ___ der Bus nicht kommt.',0],['…, ___ es heute regnet.',0],['…, ___ bleiben wir zu Hause.',1],['…, ___ sie Geburtstag hat.',0],['…, ___ kaufe ich Blumen.',1]]},
{title:{en:'seit, vor or nach?',hu:'seit, vor vagy nach?'},buckets:[{en:'seit: still going on',hu:'még most is tart'},{en:'vor: ago',hu:'ezelőtt'},{en:'nach: after',hu:'után'}],items:[['Ich lerne ___ einem Jahr Deutsch.',0],['Er ist ___ fünf Minuten gegangen.',1],['___ dem Kino essen wir Pizza.',2],['Wir sind ___ 2010 verheiratet.',0],['Das Haus hat ___ hundert Jahren ein König gebaut.',1],['___ der Schule spielt sie Fußball.',2],['Es regnet ___ drei Tagen.',0],['Der Zug ist ___ einer Stunde abgefahren.',1]]}
],
spot:[
{de:'Ich gehe nicht raus, weil es ist kalt.',bad:'ist',fix:'Ich gehe nicht raus, weil es kalt ist.',en:'I’m not going out because it’s cold.',hu:'Nem megyek ki, mert hideg van.',why:{en:'after weil the verb goes last',hu:'weil után az ige a végére kerül'}},
{de:'Er ist krank, deshalb er bleibt im Bett.',bad:'bleibt',fix:'Er ist krank, deshalb bleibt er im Bett.',en:'He’s ill, that’s why he’s staying in bed.',hu:'Beteg, ezért ágyban marad. (férfi)',why:{en:'after deshalb the verb comes next',hu:'deshalb után rögtön az ige jön'}},
{de:'Ich wohne vor drei Jahren in Berlin.',bad:'vor',fix:'Ich wohne seit drei Jahren in Berlin.',en:'I’ve been living in Berlin for three years.',hu:'Három éve Berlinben lakom.',why:{en:'it’s still going on: seit',hu:'még most is tart: seit'}},
{de:'Wir sind seit einer Stunde angekommen.',bad:'seit',fix:'Wir sind vor einer Stunde angekommen.',en:'We arrived an hour ago.',hu:'Egy órája érkeztünk meg.',why:{en:'ago: vor',hu:'ezelőtt: vor'}},
{de:'Die Suppe ist kalt, deshalb schmeckt sie gut.',bad:'deshalb',fix:'Die Suppe ist kalt, trotzdem schmeckt sie gut.',en:'The soup is cold, but it tastes good all the same.',hu:'A leves hideg, mégis finom.',why:{en:'a surprise: trotzdem',hu:'meglepetés: trotzdem'}},
{de:'Ich freue mich über den Urlaub im nächsten Jahr.',bad:'über',fix:'Ich freue mich auf den Urlaub im nächsten Jahr.',en:'I’m looking forward to next year’s holiday.',hu:'Előre örülök a jövő évi nyaralásnak.',why:{en:'it’s still to come: sich freuen auf',hu:'még csak lesz: sich freuen auf'}},
{de:'Weil es regnet, wir nehmen den Bus.',bad:'wir',fix:'Weil es regnet, nehmen wir den Bus.',en:'Because it’s raining, we’re taking the bus.',hu:'Mivel esik, busszal megyünk.',why:{en:'the main part begins with its verb',hu:'a főmondat az igével kezdődik'}},
{de:'Nach das Essen trinken wir Kaffee.',bad:'das',fix:'Nach dem Essen trinken wir Kaffee.',en:'After the meal we drink coffee.',hu:'Étkezés után kávét iszunk.',why:{en:'nach + Dativ: dem',hu:'nach + Dativ: dem'}}
],
truefalse:[
{de:'Lili war schon oft am Meer.',ok:false,en:'Lili has often been to the sea.',hu:'Lili már sokszor járt a tengernél.',why:{en:'She has never seen it.',hu:'Még sosem látta.'}},
{de:'Das Auto gehört Frau Brandt.',ok:true,en:'The car belongs to Frau Brandt.',hu:'Az autó Brandt asszonyé.'},
{de:'Sie fahren von Anfang an auf der Autobahn.',ok:false,en:'They take the motorway from the start.',hu:'Az elejétől az autópályán mennek.',why:{en:'Mr Lauch wants to go through the forest.',hu:'Lauch úr az erdőn át akar menni.'}},
{de:'Das Auto fährt nicht mehr, weil niemand getankt hat.',ok:true,en:'The car won’t go because nobody filled up.',hu:'Az autó nem megy tovább, mert senki sem tankolt.'},
{de:'Das Meer ist nicht weit vom Bauernhof.',ok:false,en:'The sea isn’t far from the farm.',hu:'A tenger nincs messze a tanyától.',why:{en:'It’s in the north and they are in the south.',hu:'Északon van, ők pedig délen.'}},
{de:'Alle vier haben ihre Füße im Salzwasser.',ok:true,en:'All four have their feet in salt water.',hu:'Mind a négyüknek sós vízben van a lába.'},
{de:'Die Fahrt nach Hause dauert den ganzen Tag.',ok:false,en:'The journey home takes all day.',hu:'A hazaút egész nap tart.',why:{en:'Only forty minutes on the motorway.',hu:'Csak negyven perc az autópályán.'}},
{de:'Lili hat ihrer Mutter eine Karte geschrieben.',ok:true,en:'Lili wrote her mother a card.',hu:'Lili írt egy lapot az édesanyjának.'}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to look forward to the weekend',hu:'előre örülni a hétvégének',de:'sich auf das Wochenende ___',a:'freuen'},
{en:'to stay the night in a small hotel',hu:'egy kis szállodában megszállni',de:'in einem kleinen Hotel ___',a:'übernachten',ok:['ankommen','wohnen']},
{en:'to take a break after three hours',hu:'három óra után szünetet tartani',de:'nach drei Stunden eine Pause ___',a:'machen'},
{en:'to fill up at the petrol station',hu:'tankolni a benzinkútnál',de:'an der Tankstelle ___',a:'tanken',ok:['ankommen']},
{en:'to set off at five in the morning',hu:'hajnali ötkor elindulni',de:'um fünf Uhr morgens ___',a:'losfahren',ok:['abfahren','ankommen']},
{en:'to arrive in Vienna on time',hu:'pontosan megérkezni Bécsbe',de:'pünktlich in Wien ___',a:'ankommen'},
{en:'to turn the car round on the road',hu:'megfordulni az autóval az úton',de:'auf der Straße mit dem Auto ___',a:'wenden',ok:['fahren']},
{en:'to be very hungry',hu:'nagyon éhesnek lenni',de:'großen Hunger ___',a:'haben',ok:['bekommen']},
{en:'to swim in the sea',hu:'úszni a tengerben',de:'im Meer ___',a:'schwimmen',ok:['baden']},
{en:'to sit in the back of the car',hu:'hátul ülni az autóban',de:'im Auto hinten ___',a:'sitzen',ok:['schlafen']}
],
gaps:[
{en:'There’s a traffic jam on the motorway. We’ve been stuck for an hour.',hu:'Dugó van az autópályán. Egy órája állunk.',de:'Auf der Autobahn ist ein ___. Wir stehen seit einer Stunde.',a:'Stau'},
{en:'There’s no signal here, I can’t call you.',hu:'Itt nincs térerő, nem tudlak felhívni.',de:'Hier gibt es kein ___, ich kann dich nicht anrufen.',a:'Netz'},
{en:'The Alps are in the south of Germany.',hu:'Németország déli részén vannak az Alpok.',de:'Im ___ von Deutschland liegen die Alpen.',a:'Süden'},
{en:'The sun is shining; we’re eating in the garden today.',hu:'Süt a nap, ma a kertben eszünk.',de:'Die ___ scheint, wir essen heute im Garten.',a:'Sonne'},
{en:'I’m very thirsty. Is there any water here?',hu:'Nagyon szomjas vagyok. Van itt víz?',de:'Ich habe großen ___. Gibt es hier Wasser?',a:'Durst'},
{en:'A seagull took the roll out of my hand on the beach.',hu:'A tengerparton egy sirály kikapta a zsemlét a kezemből.',de:'Eine ___ hat mir am Strand das Brötchen aus der Hand genommen.',a:'Möwe'},
{en:'The wind was so strong, my hat’s gone!',hu:'Olyan erős volt a szél, hogy elvitte a kalapomat!',de:'Der ___ war so stark, mein Hut ist weg!',a:'Wind'},
{en:'The soup tastes of nothing, it needs salt.',hu:'A levesnek nincs íze, só kell bele.',de:'Die Suppe schmeckt nach nichts, sie braucht ___.',a:'Salz'},
{en:'Children under twelve have to sit in the back.',hu:'A tizenkét év alatti gyerekeknek hátul kell ülniük.',de:'Kinder unter zwölf Jahren müssen ___ sitzen.',a:'hinten'},
{en:'Please wait until tomorrow, then I’ll have more time.',hu:'Kérlek, várj holnapig, akkor több időm lesz.',de:'Warte bitte ___ morgen, dann habe ich mehr Zeit.',a:'bis'},
{en:'The food is almost ready, just five more minutes.',hu:'Majdnem kész az étel, már csak öt perc.',de:'Das Essen ist ___ fertig, nur noch fünf Minuten.',a:'fast',ok:['schon','gleich']},
{en:'Cows, pigs and twelve cats live on the farm.',hu:'A tanyán tehenek, disznók és tizenkét macska él.',de:'Auf dem ___ leben Kühe, Schweine und zwölf Katzen.',a:'Bauernhof'}
],

/* ---------- Build ---------- */
build:[
{en:'I’m really looking forward to the summer.',hu:'Nagyon várom a nyarat.',de:'Ich freue mich sehr auf den Sommer.'},
{en:'We slept in a tent because all the hotels were full.',hu:'Sátorban aludtunk, mert minden szálloda tele volt.',de:'Wir haben im Zelt übernachtet, weil alle Hotels voll waren.'},
{en:'The map was old, that’s why we didn’t find the way.',hu:'Régi volt a térkép, ezért nem találtuk meg az utat.',de:'Die Karte war alt, deshalb haben wir den Weg nicht gefunden.'},
{en:'It was very cold, but they swam in the sea all the same.',hu:'Nagyon hideg volt, mégis megfürödtek a tengerben.',de:'Es war sehr kalt, trotzdem haben sie im Meer gebadet.'},
{en:'My father has been working in this company for thirty years.',hu:'Apám harminc éve dolgozik ennél a cégnél.',de:'Mein Vater arbeitet seit dreißig Jahren in dieser Firma.',ok:['Seit dreißig Jahren arbeitet mein Vater in dieser Firma.']},
{en:'A week ago the lake was still warm.',hu:'Egy hete még meleg volt a tó.',de:'Vor einer Woche war der See noch warm.',ok:['Der See war vor einer Woche noch warm.']},
{en:'After the meal we’re taking a short break.',hu:'Evés után tartunk egy rövid szünetet.',de:'Nach dem Essen machen wir eine kurze Pause.',ok:['Wir machen nach dem Essen eine kurze Pause.']},
{en:'Unfortunately the train has already left.',hu:'A vonat sajnos már elment.',de:'Der Zug ist leider schon abgefahren.',ok:['Leider ist der Zug schon abgefahren.']},
{en:'Our dog doesn’t like the car because it has to sit in the back.',hu:'A kutyánk nem szereti az autót, mert hátul kell ülnie.',de:'Unser Hund mag das Auto nicht, weil er hinten sitzen muss.'},
{en:'When did you all set off this morning?',hu:'Mikor indultatok el ma reggel?',de:'Wann seid ihr heute Morgen losgefahren?',ok:['Wann seid ihr losgefahren heute Morgen?']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Sie fährt langsam, ___ die Straße nass ist.',options:['deshalb','weil','denn','trotzdem'],a:1,en:'She’s driving slowly because the road is wet.',hu:'Lassan vezet, mert nedves az út. (nő)',why:{en:'the reason, with the verb last: weil',hu:'az ok, az ige a végén: weil'}},
{de:'Ich habe keine Zeit, ___ komme ich heute nicht.',options:['weil','trotzdem','deshalb','denn'],a:2,en:'I don’t have time, that’s why I’m not coming today.',hu:'Nincs időm, ezért ma nem megyek.',why:{en:'the result, with the verb next: deshalb',hu:'következmény, rögtön az ige: deshalb'}},
{de:'Der Hund ist satt, ___ möchte er noch ein Würstchen.',options:['trotzdem','weil','deshalb','bis'],a:0,en:'The dog is full, but it still wants another sausage.',hu:'A kutya jóllakott, mégis kér még egy virslit.',why:{en:'a surprise: trotzdem',hu:'meglepetés: trotzdem'}},
{de:'Wir warten ___ zehn Minuten auf den Kellner.',options:['vor','seit','bis','nach'],a:1,en:'We’ve been waiting for the waiter for ten minutes.',hu:'Tíz perce várunk a pincérre.',why:{en:'it’s still going on: seit',hu:'még most is tart: seit'}},
{de:'Das Museum ist montags ___ 20 Uhr offen.',options:['seit','vor','nach','bis'],a:3,en:'On Mondays the museum is open until 8 p.m.',hu:'A múzeum hétfőnként 20 óráig van nyitva.',why:{en:'the end point: bis',hu:'a végpont: bis'}},
{de:'Ich ziehe den Mantel an, ___ es ist kalt.',options:['weil','denn','deshalb','trotzdem'],a:1,en:'I’m putting on my coat because it’s cold.',hu:'Felveszem a kabátot, mert hideg van.',why:{en:'the reason with normal word order: denn',hu:'az ok rendes szórenddel: denn'}},
{de:'___ dem Konzert war die Bar noch leer, danach war sie voll.',options:['Vor','Nach','Seit','Bis'],a:0,en:'Before the concert the bar was still empty, after it, it was full.',hu:'A koncert előtt még üres volt a bár, utána tele lett.',why:{en:'before something: vor',hu:'valami előtt: vor'}},
{de:'Die Fahrt war lang, ___ sie war schön.',options:['deshalb','weil','aber','seit'],a:2,en:'The journey was long, but it was nice.',hu:'Hosszú volt az út, de szép.',why:{en:'a contrast with normal word order: aber',hu:'ellentét rendes szórenddel: aber'}}
],
connect:[
{x:'Ich nehme den Bus.',y:'Es regnet.',use:'weil',de:'Ich nehme den Bus, weil es regnet.',ok:['Weil es regnet, nehme ich den Bus.'],en:'I’m taking the bus because it’s raining.',hu:'Busszal megyek, mert esik.'},
{x:'Es regnet.',y:'Wir gehen spazieren.',use:'trotzdem',de:'Es regnet, trotzdem gehen wir spazieren.',ok:['Es regnet. Trotzdem gehen wir spazieren.','Es regnet, wir gehen trotzdem spazieren.'],en:'It’s raining, but we’re going for a walk all the same.',hu:'Esik, mégis elmegyünk sétálni.'},
{x:'Der Laden ist zu.',y:'Ich habe kein Brot.',use:'deshalb',de:'Der Laden ist zu, deshalb habe ich kein Brot.',ok:['Der Laden ist zu. Deshalb habe ich kein Brot.','Der Laden ist zu, ich habe deshalb kein Brot.'],en:'The shop is closed, that’s why I have no bread.',hu:'Zárva van a bolt, ezért nincs kenyerem.'},
{x:'Sie ist glücklich.',y:'Sie hat eine Wohnung gefunden.',use:'weil',de:'Sie ist glücklich, weil sie eine Wohnung gefunden hat.',ok:['Weil sie eine Wohnung gefunden hat, ist sie glücklich.'],en:'She’s happy because she’s found a flat.',hu:'Boldog, mert talált egy lakást. (nő)'},
{x:'Das Hotel war teuer.',y:'Es war sehr laut.',use:'trotzdem',de:'Das Hotel war teuer, trotzdem war es sehr laut.',ok:['Das Hotel war teuer. Trotzdem war es sehr laut.','Das Hotel war teuer, es war trotzdem sehr laut.'],en:'The hotel was expensive, but it was very noisy all the same.',hu:'Drága volt a szálloda, mégis nagyon hangos volt.'},
{x:'Wir haben den Zug verpasst.',y:'Wir sind zu spät gekommen.',use:'deshalb',de:'Wir haben den Zug verpasst, deshalb sind wir zu spät gekommen.',ok:['Wir haben den Zug verpasst. Deshalb sind wir zu spät gekommen.','Wir haben den Zug verpasst, wir sind deshalb zu spät gekommen.'],en:'We missed the train, that’s why we came too late.',hu:'Lekéstük a vonatot, ezért késtünk el.'},
{x:'Er lacht.',y:'Der Papagei hat etwas gesagt.',use:'weil',de:'Er lacht, weil der Papagei etwas gesagt hat.',ok:['Weil der Papagei etwas gesagt hat, lacht er.'],en:'He’s laughing because the parrot said something.',hu:'Nevet, mert a papagáj mondott valamit. (férfi)'},
{x:'Ich esse keine Suppe.',y:'Ich bin nicht krank.',use:'denn',de:'Ich esse keine Suppe, denn ich bin nicht krank.',en:'I’m not eating soup because I’m not ill.',hu:'Nem eszem levest, mert nem vagyok beteg.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I’m tired because I’ve worked a lot.',hu:'Fáradt vagyok, mert sokat dolgoztam.',de:'Ich bin müde, weil ich viel gearbeitet habe.',ok:['Weil ich viel gearbeitet habe, bin ich müde.','Ich bin müde, denn ich habe viel gearbeitet.']},
{en:'It’s raining, that’s why we’re staying at home.',hu:'Esik, ezért otthon maradunk.',de:'Es regnet, deshalb bleiben wir zu Hause.',ok:['Es regnet, [deshalb/darum/deswegen] bleiben wir [zu Hause/daheim].','Es regnet. Deshalb bleiben wir zu Hause.']},
{en:'I’m ill, but I’m going to work anyway.',hu:'Beteg vagyok, mégis megyek dolgozni.',de:'Ich bin krank, trotzdem gehe ich zur Arbeit.',ok:['Ich bin krank, trotzdem gehe ich [zur Arbeit/arbeiten].','Ich bin krank, aber ich gehe trotzdem zur Arbeit.']},
{en:'How long have you been living here?',hu:'Mióta laksz itt?',de:'Seit wann wohnst du hier?',ok:['[Seit wann/Wie lange] [wohnst du/wohnen Sie] [hier/schon hier]?']},
{en:'I’ve been learning German for a year.',hu:'Egy éve tanulok németül.',de:'Ich lerne seit einem Jahr Deutsch.',ok:['Seit einem Jahr lerne ich Deutsch.','Ich lerne [schon/] seit einem Jahr Deutsch.']},
{en:'Two days ago I was still at the seaside.',hu:'Két napja még a tengernél voltam.',de:'Vor zwei Tagen war ich noch am Meer.',ok:['Ich war vor zwei Tagen noch am Meer.']},
{en:'I’m looking forward to the weekend.',hu:'Várom már a hétvégét.',de:'Ich freue mich auf das Wochenende.',ok:['Ich freue mich [auf das/aufs] Wochenende.']},
{en:'When do we arrive in Hamburg?',hu:'Mikor érkezünk meg Hamburgba?',de:'Wann kommen wir in Hamburg an?',ok:['Wann sind wir in Hamburg?']},
{en:'Let’s take a break!',hu:'Tartsunk szünetet!',de:'Machen wir eine Pause!',ok:['[Machen wir/Lass uns/Lasst uns] eine Pause [/machen]!']},
{en:'Are you hungry?',hu:'Éhes vagy?',de:'Hast du Hunger?',ok:['[Hast du/Haben Sie/Habt ihr] Hunger?','Bist du hungrig?']},
{en:'He’s waiting until eight o’clock.',hu:'Nyolc óráig vár. (férfi)',de:'Er wartet bis acht Uhr.',ok:['Er wartet bis [acht/acht Uhr].']},
{en:'We’re setting off after breakfast.',hu:'Reggeli után elindulunk.',de:'Nach dem Frühstück fahren wir los.',ok:['Wir fahren nach dem Frühstück los.']}
],
fromStory:[
{en:'But it’s only two hours from here!',hu:'Hiszen csak két óra innen!',de:'Es ist doch nur zwei Stunden von hier!'},
{en:'There’s always a traffic jam there.',hu:'Ott mindig dugó van.',de:'Dort ist immer Stau.'},
{en:'We’re almost there.',hu:'Majdnem ott vagyunk.',de:'Wir sind fast da.'},
{en:'It’s only thirsty.',hu:'Csak szomjas.',de:'Es hat nur Durst.'},
{en:'Where would you like to go? (polite)',hu:'Hová szeretnének menni? (magázva)',de:'Wohin möchten Sie denn?'},
{en:'But there’s no room on the bench there.',hu:'De ott nincs hely a padon.',de:'Aber dort ist kein Platz auf der Bank.'}
],

/* ---------- Talk ---------- */
talk:{de:'Erzähl von einem Ausflug oder einer Reise. Was hat nicht geklappt, und warum war es trotzdem schön?',en:'Talk about a trip. What went wrong, and why was it nice all the same?',hu:'Mesélj egy kirándulásról vagy utazásról. Mi nem sikerült, és miért volt mégis szép?',
steps:[
{name:{en:'Where and when',hu:'Hol és mikor'},say:['Vor … bin ich mit … nach … gefahren.','Ich habe mich auf … gefreut.']},
{name:{en:'The journey',hu:'Az út'},say:['Wir sind um … losgefahren.','Nach … Stunden haben wir eine Pause gemacht, weil …']},
{name:{en:'What went wrong',hu:'Mi nem sikerült'},say:['Leider …','…, deshalb …']},
{name:{en:'Why it was nice',hu:'Miért volt szép'},say:['Trotzdem …','Bis heute erzähle ich davon.']}],
words:['weil','deshalb','trotzdem','seit','vor','nach','bis','zuerst','danach','fast','leider'],
model:'Vor zwei Jahren bin ich mit meinem Bruder in die Berge gefahren. Ich habe mich sehr auf den Schnee gefreut. Wir sind um sechs Uhr losgefahren, weil am Morgen kein Stau ist. Nach drei Stunden haben wir eine Pause gemacht, und mein Bruder hat gefragt: „Wo sind eigentlich die Skier?“ Sie waren noch im Keller. Deshalb sind wir ohne Skier angekommen. Es hat auch gar nicht geschneit, es hat geregnet. Trotzdem war es wunderbar. Wir haben in einem alten Haus übernachtet, drei Tage Karten gespielt und sehr viel Suppe gegessen. Seit dieser Reise verstehen wir uns wirklich gut. Und die Skier? Wir haben sie vor einer Woche verkauft.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Traffic news',hu:'Közlekedési hírek'},setting:{en:'The radio, on a Friday afternoon.',hu:'A rádió, egy péntek délután.'},lines:[
{who:'Sprecherin',de:'Es ist sechzehn Uhr, hier sind die Verkehrsnachrichten. Auf der Autobahn sieben nach Norden gibt es zwölf Kilometer Stau. Der Grund sind drei Kühe.',en:'It’s 4 p.m., here is the traffic news. On motorway seven going north there’s a twelve-kilometre traffic jam. The reason is three cows.',hu:'Tizenhat óra, közlekedési hírek következnek. A hetes autópályán északi irányban tizenkét kilométeres a dugó. Az ok három tehén.'},
{who:'Sprecherin',de:'Sie sind vor einer Stunde von einem Bauernhof gekommen und machen jetzt auf der Straße eine Pause. Bitte fahren Sie langsam, und machen Sie das Radio leise, weil eine Kuh Angst vor Musik hat.',en:'They came from a farm an hour ago and are now taking a break on the road. Please drive slowly and turn down the radio, because one cow is afraid of music. (polite)',hu:'Egy órája jöttek át egy tanyáról, és most az úton pihennek. Kérjük, vezessenek lassan, és halkítsák le a rádiót, mert az egyik tehén fél a zenétől.'},
{who:'Sprecherin',de:'Fahren Sie heute ans Meer? Dann warten Sie bis achtzehn Uhr. Der Bauer ist auf dem Weg. Und das Wetter an der Küste bleibt schön.',en:'Are you going to the seaside today? Then wait until 6 p.m. The farmer is on his way. And the weather on the coast stays fine. (polite)',hu:'Ma a tengerhez utazik? Akkor várjon tizennyolc óráig. A gazda már úton van. És a parton szép marad az idő.'}],
questions:[
{q:'Warum gibt es einen Stau?',en:'Why is there a traffic jam?',hu:'Miért van dugó?',options:['Es regnet stark.','Kühe stehen auf der Straße.','Ein Auto ist kaputt.'],a:1},
{q:'Was sollen die Autofahrer machen?',en:'What should the drivers do?',hu:'Mit kell csinálniuk az autósoknak?',options:['Das Radio leise machen','Laut singen','Schnell fahren'],a:0},
{q:'Bis wann soll man warten?',en:'Until when should you wait?',hu:'Meddig kell várni?',options:['Bis sieben Uhr','Bis sechzehn Uhr','Bis achtzehn Uhr'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'Hanna is on the train and calls her friend.',hu:'Hanna a vonaton ül, és felhívja a barátját.'},lines:[
{who:'Hanna',de:'Hallo Max, hier ist Hanna. Ich bin im Zug, aber ich komme später an. Wir stehen seit vierzig Minuten in einem Wald.',en:'Hi Max, this is Hanna. I’m on the train, but I’ll be arriving later. We’ve been standing in a forest for forty minutes.',hu:'Szia, Max, itt Hanna. A vonaton vagyok, de később érkezem. Negyven perce egy erdőben állunk.'},
{who:'Hanna',de:'Niemand weiß, warum. Trotzdem ist die Stimmung gut, weil eine Frau hier Geburtstag hat. Sie hat eine große Torte dabei, und der ganze Wagen hat gesungen.',en:'Nobody knows why. The mood is good all the same, because a woman here has a birthday. She has a big cake with her, and the whole carriage sang.',hu:'Senki sem tudja, miért. Ennek ellenére jó a hangulat, mert egy nőnek itt születésnapja van. Nagy torta van nála, és az egész kocsi énekelt.'},
{who:'Hanna',de:'Hol mich bitte erst um neun ab. Und koch nichts, ich habe keinen Hunger mehr!',en:'Please don’t pick me up until nine. And don’t cook anything, I’m not hungry any more!',hu:'Kérlek, csak kilencre gyere értem. És ne főzz semmit, már nem vagyok éhes!'}],
questions:[
{q:'Wo steht der Zug?',en:'Where has the train stopped?',hu:'Hol áll a vonat?',options:['Im Bahnhof','In einem Wald','Am Meer'],a:1},
{q:'Warum ist die Stimmung gut?',en:'Why is the mood good?',hu:'Miért jó a hangulat?',options:['Jemand hat Geburtstag.','Der Zug fährt wieder.','Die Fahrt ist kostenlos.'],a:0},
{q:'Warum soll Max nicht kochen?',en:'Why shouldn’t Max cook?',hu:'Miért ne főzzön Max?',options:['Hanna ist krank.','Hanna kommt nicht.','Hanna hat schon gegessen.'],a:2}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'A couple in a car. It’s getting dark.',hu:'Egy pár az autóban. Sötétedik.'},lines:[
{who:'Sie',de:'Seit wann ist diese rote Lampe an?',en:'How long has this red light been on?',hu:'Mióta világít ez a piros lámpa?'},
{who:'Er',de:'Welche Lampe? Ach, die. Seit Dienstag.',en:'What light? Oh, that one. Since Tuesday.',hu:'Melyik lámpa? Ja, az. Kedd óta.'},
{who:'Sie',de:'Seit Dienstag? Wir müssen tanken!',en:'Since Tuesday? We have to fill up!',hu:'Kedd óta? Tankolnunk kell!'},
{who:'Er',de:'Nein, nein. Bis nach Hause sind es nur zehn Kilometer.',en:'No, no. It’s only ten kilometres home.',hu:'Nem, nem. Hazáig csak tíz kilométer.'},
{who:'Sie',de:'Das hast du auch vor einem Jahr gesagt. Danach sind wir zehn Kilometer gelaufen, im Regen!',en:'You said that a year ago, too. After that we walked ten kilometres, in the rain!',hu:'Egy éve is ezt mondtad. Utána tíz kilométert gyalogoltunk, esőben!'},
{who:'Er',de:'Aber es war sehr romantisch.',en:'But it was very romantic.',hu:'De nagyon romantikus volt.'},
{who:'Sie',de:'Du fährst jetzt zur Tankstelle, weil ich heute neue Schuhe habe.',en:'You’re driving to the petrol station now, because I have new shoes on today.',hu:'Most a benzinkúthoz mész, mert ma új cipő van rajtam.'}],
questions:[
{q:'Was ist das Problem?',en:'What’s the problem?',hu:'Mi a baj?',options:['Das Auto braucht Benzin.','Das Licht ist kaputt.','Es gibt einen Stau.'],a:0},
{q:'Was war vor einem Jahr?',en:'What happened a year ago?',hu:'Mi történt egy éve?',options:['Sie haben im Auto geschlafen.','Sie sind zu Fuß gegangen.','Sie haben ein Auto gekauft.'],a:1},
{q:'Warum möchte die Frau nicht laufen?',en:'Why doesn’t the woman want to walk?',hu:'Miért nem akar gyalogolni a nő?',options:['Es regnet.','Sie ist krank.','Sie hat neue Schuhe.'],a:2}]},
{kind:{en:'Weather report',hu:'Időjárás-jelentés'},setting:{en:'A radio station on the coast.',hu:'Egy tengerparti rádióadó.'},lines:[
{who:'Sprecher',de:'Guten Morgen von der Nordsee! Im Norden scheint heute die Sonne, aber der Wind ist sehr stark. Die Wellen sind bis zu drei Meter hoch.',en:'Good morning from the North Sea! In the north the sun is shining today, but the wind is very strong. The waves are up to three metres high.',hu:'Jó reggelt az Északi-tengertől! Északon ma süt a nap, de nagyon erős a szél. A hullámok akár három méter magasak.'},
{who:'Sprecher',de:'Deshalb fahren heute keine Schiffe. Trotzdem ist unser Strand voll, weil heute das große Drachenfest ist. Bringen Sie eine warme Jacke mit, und halten Sie Ihren Drachen gut fest!',en:'That’s why no ships are sailing today. Our beach is full all the same, because today is the big kite festival. Bring a warm jacket, and hold on to your kite! (polite)',hu:'Ezért ma nem járnak hajók. A strandunk mégis tele van, mert ma van a nagy sárkányeregető ünnep. Hozzon meleg kabátot, és jól fogja a sárkányát!'},
{who:'Sprecher',de:'Und noch etwas: Die Möwen haben seit gestern gelernt, Eistüten zu öffnen. Essen Sie Ihr Eis also bitte schnell, am besten im Auto.',en:'And one more thing: since yesterday the seagulls have learnt how to open ice-cream cones. So please eat your ice cream quickly, preferably in the car. (polite)',hu:'És még valami: a sirályok tegnap óta tudják, hogyan kell fagylaltot lopni. Kérjük, egye meg gyorsan a fagylaltját, lehetőleg az autóban.'}],
questions:[
{q:'Warum fahren keine Schiffe?',en:'Why are there no ships?',hu:'Miért nem járnak a hajók?',options:['Es ist Sonntag.','Es ist zu windig.','Es regnet.'],a:1},
{q:'Was gibt es heute am Strand?',en:'What’s on at the beach today?',hu:'Mi van ma a strandon?',options:['Ein Drachenfest','Ein Konzert','Einen Markt'],a:0},
{q:'Wer nimmt den Leuten das Eis weg?',en:'Who takes people’s ice cream?',hu:'Ki veszi el az emberek fagylaltját?',options:['Die Kinder','Der Wind','Die Möwen'],a:2}]}
],
dictation:[
{de:'Wir haben im Wald eine Pause gemacht.',en:'We took a break in the forest.',hu:'Az erdőben tartottunk egy szünetet.'},
{de:'Ich habe Durst, weil die Suppe so salzig war.',en:'I’m thirsty because the soup was so salty.',hu:'Szomjas vagyok, mert olyan sós volt a leves.'},
{de:'Der Bus ist vor fünf Minuten abgefahren.',en:'The bus left five minutes ago.',hu:'A busz öt perce ment el.'},
{de:'Seit gestern weht ein starker Wind.',en:'There’s been a strong wind since yesterday.',hu:'Tegnap óta erős szél fúj.'},
{de:'Das Wetter ist schlecht, trotzdem lachen alle.',en:'The weather is bad, but everybody is laughing all the same.',hu:'Rossz az idő, mégis mindenki nevet.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'Write a postcard from a trip. Not everything went well.',hu:'Írj képeslapot egy utazásról. Nem minden sikerült.'},words:['das Meer','das Wetter','sich freuen auf','trotzdem','weil','die Welle'],model:'Lieber Jan, wir sind endlich am Meer! Ich habe mich seit Wochen auf die Sonne gefreut, aber das Wetter ist sehr schlecht. Trotzdem gehen wir jeden Tag schwimmen, weil das Wasser warm ist. Gestern hat eine große Welle Papas Hut mitgenommen. Jetzt trägt ihn vielleicht ein Fisch. Bis bald, deine Emma'},
{task:{en:'You’re late. Write a message and explain why.',hu:'Késel. Írj üzenetet, és magyarázd meg, miért.'},words:['der Stau','losfahren','deshalb','seit','die Autobahn','der Hunger'],model:'Liebe Frau Kern, ich komme heute leider später an. Ich bin um sieben losgefahren, aber auf der Autobahn ist ein langer Stau. Wir stehen hier seit einer Stunde, und niemand weiß, warum. Deshalb bin ich erst um zehn im Büro. Bitte beginnen Sie ohne mich. Und lassen Sie mir ein Brötchen übrig, ich habe großen Hunger! Viele Grüße, Paul Stein'},
{task:{en:'Where do you like to go at the weekend, and why?',hu:'Hová mész szívesen hétvégén, és miért?'},words:['der Wald','ankommen in','eine Pause machen','weil','bis','die Suppe'],model:'Am Sonntag fahre ich gern in ein kleines Dorf im Wald, weil es dort so ruhig ist. Nach einer Stunde komme ich in Altbach an. Zuerst gehe ich zwei Stunden spazieren, dann mache ich eine Pause im Gasthaus. Dort gibt es eine gute Suppe und einen dicken Hund. Er schläft bis drei Uhr auf meinen Füßen, deshalb bleibe ich immer sehr lange.'}
]
});
