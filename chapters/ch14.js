/* ==========================================================================
   Chapter 14, level A2: Früher war alles besser (Everything used to be better)
   Grammar: the past of the modal verbs (konnte, musste, durfte, wollte); verbs with
   the Dativ (helfen, glauben, danken, gehören); the first verbs with a fixed
   preposition. Verbs with extra words: aufwachsen in, sich erinnern an, stolz sein auf …
   Listening: an old man on the radio, a voicemail to a teacher, two friends and
   their old school, a museum guide; dictation.
   Content only; the page is ch14.html, the engine ../shared/workbook.js.
   ========================================================================== */
Workbook.chapter({
id:'ch14',n:14,level:'A2',
title:'Früher war alles besser',
titles:{en:'Everything used to be better',hu:'Régen minden jobb volt'},
blurb:{en:'Ten kilometres to school, on foot, in the snow! Herr Lauch tells the children how hard it used to be. Then his big sister rings the bell.',hu:'Tíz kilométer az iskoláig, gyalog, hóban! Lauch úr elmeséli a gyerekeknek, milyen nehéz volt régen. Aztán becsenget a nővére.'},
names:['Lauch','Sonntag','Emil','Trude','Kurti','Rosa'],

/* ---------- Story ---------- */
pages:
[
["Es war Sonntag, und es hat geregnet. Die drei Kinder von Familie Sonntag waren bei Herrn Lauch, weil ihre Eltern arbeiten mussten. Emil wollte keine Hausaufgaben machen.",
"„Die Schule ist zu weit“, hat er gesagt. „Ich muss zehn Minuten laufen!“",
"Herr Lauch hat seine Tasse auf den Tisch gestellt. „Zehn Minuten? Hör gut zu, mein Junge. Ich bin in einem kleinen Dorf aufgewachsen. Früher musste ich jeden Tag zehn Kilometer zur Schule laufen. Zu Fuß! Im Schnee!“",
"„Auch im Sommer?“, hat Emil gefragt.",
"„Auch im Sommer war es kalt“, hat Herr Lauch geantwortet. „Wir hatten keine Heizung. Jedes Kind musste ein Stück Holz mitbringen. Ohne Holz durfte man nicht in die Klasse. Wir waren sechzig Kinder in einem Zimmer, und unser Lehrer konnte alles sehen, denn er hatte auch hinten Augen.“",
"Die Kinder haben mit offenem Mund zugehört. Sogar der Papagei war still.",
"„Durftet ihr in der Pause spielen?“",
"„Spielen? Wir durften nicht einmal lachen! In der Pause mussten wir Wasser holen. Und mittags gab es für alle nur eine Kartoffel.“",
"„Eine für jeden?“",
"„Eine für alle.“",
"Emil hat an sein Pausenbrot gedacht und ist ganz leise geworden. „Und warum sind Sie trotzdem hingegangen?“",
"„Weil wir etwas lernen wollten!“, hat Herr Lauch gerufen. „Ich war sehr fleißig. Ich konnte mit fünf Jahren lesen und mit sechs das ganze Einmaleins. Meine Eltern waren stolz auf mich, und das Dorf war stolz auf mich.“",
"Er hat noch zwei Stunden erzählt: von einem Wolf, von einem Lehrer mit nur einem Schuh und von einem Winter mit vier Meter Schnee. Emil hat seine Hausaufgaben gemacht, sehr schnell und sehr schön. Danach hat er Herrn Lauch sogar seinen letzten Keks gegeben.",
"„Danke“, hat Herr Lauch gesagt. „Einen Keks durften wir damals nur ansehen.“",
"In diesem Moment hat es geklingelt. Vor der Tür hat eine kleine alte Frau mit einem großen Koffer gestanden. „Na, Kurti?“, hat sie gesagt. „Erzählst du wieder Geschichten?“"],
["Es war Trude, die große Schwester von Herrn Lauch. Sie ist fünfundachtzig, und sie vergisst nichts.",
"Die Kinder haben ihr Tee und den besten Stuhl gebracht. „Mussten Sie auch zehn Kilometer laufen?“, hat Emil gefragt.",
"„Zehn Kilometer? Wohin denn?“",
"„Zur Schule!“",
"Trude hat ihren Bruder angesehen. Er hat aus dem Fenster gesehen. „Ich kann mich sehr gut an die Schule erinnern“, hat sie gesagt. „Sie war auf der anderen Straßenseite. Wir konnten vom Bett aus die Tafel sehen.“",
"Es war sehr still im Zimmer.",
"„Aber der Schnee …“, hat Emil gesagt.",
"„Schnee hatten wir auch. 1956, an einem Dienstag.“",
"„Und die Kartoffel?“",
"„Unsere Eltern hatten ein Gasthaus, Kind. Kurti hat jeden Tag zwei Schnitzel gegessen. Er durfte alles, weil er der Kleinste war. Und fleißig war er auch nicht. Ich musste ihm immer bei den Hausaufgaben helfen!“",
"„Hör auf damit, Trude“, hat Herr Lauch leise gesagt. Seine Ohren waren rot. Die Kinder wollten lachen, aber sie konnten nicht, denn er war plötzlich so klein auf seinem Stuhl.",
"Trude hat ihren Tee getrunken und lange nachgedacht. „Nur die zehn Kilometer“, hat sie dann gesagt, „die stimmen. Du bist sie wirklich gelaufen, Kurti. Jeden Tag nach der Schule. Fünf hin und fünf zurück.“",
"„Wohin?“, haben alle drei Kinder gerufen.",
"„Ins nächste Dorf, zu Rosa. Rosa war lange krank und konnte nicht zur Schule gehen. Also hat er ihr jeden Tag die Hausaufgaben gebracht. Auch an diesem Dienstag im Schnee. Niemand hat ihm geglaubt, nicht einmal der Lehrer.“",
"„Und das ganze Jahr hat er ihr geholfen?“",
"„Das ganze Jahr. Deshalb konnte er seine eigenen Hausaufgaben nie machen. Er hatte keine Zeit.“ Sie hat seine Hand genommen. „Wir waren wirklich stolz auf dich. Das habe ich dir nur nie gesagt.“",
"Herr Lauch wollte etwas antworten, aber er konnte nicht. Da ist Emil aufgestanden und hat ihm noch einen Keks gegeben. Dieses Mal durfte Herr Lauch ihn essen.",
"Am Montag musste Emil wieder zehn Minuten zur Schule laufen. „Es war sehr weit“, hat er am Abend erzählt. „Es waren sicher zwanzig Kilometer. Und überall Wölfe!“"]
],

/* ---------- Word translations (common words are in shared/words_base.js) ---------- */
dict:{
"geregnet":["rained","esett az eső"],"Familie":["family","család"],"Lauch":["Lauch (surname; also: leek)","Lauch (vezetéknév; póréhagyma)"],"Eltern":["parents","szülők"],"mussten":["had to","kellett (nekik)"],"Emil":["Emil","Emil"],"wollte":["wanted to","akart"],"Hausaufgaben":["homework","házi feladat"],"Schule":["school","iskola"],"weit":["far","messze, túlságosan"],
"laufen":["walk","gyalogolni"],"Tasse":["cup","csésze"],"Hör":["(gut zuhören) listen","(gut zuhören) figyelj"],"Dorf":["village","falu"],"aufgewachsen":["(aufwachsen) grown up","(aufwachsen) felnőtt"],"Früher":["in the old days","régen"],"musste":["had to","kellett (neki)"],"Kilometer":["kilometres","kilométer"],"Fuß":["foot","láb(fej)"],"Schnee":["snow","hó"],
"Sommer":["summer","nyár"],"geantwortet":["(antworten) answered","(antworten) válaszolt"],"Heizung":["heating","fűtés"],"Stück":["piece","szelet, darab"],"Holz":["wood","fa"],"mitbringen":["to bring along","magával hozni"],"durfte":["was allowed to","szabad volt (neki)"],"Klasse":["classroom, class","osztály"],"sechzig":["sixty","hatvan"],"Lehrer":["teachers","tanárok"],
"konnte":["could","tudott"],"hinten":["at the back","hátul"],"offenem":["open","nyitott"],"Mund":["mouth","száj"],"zugehört":["(zuhören) listened","(zuhören) figyelt, hallgatta"],"Sogar":["even","még … is, sőt"],"Papagei":["parrot","papagáj"],"still":["quiet","csend"],"durftet":["were allowed to","szabad volt (nektek)"],"Pause":["pause","szünet"],
"spielen":["play","játszani"],"durften":["were allowed to","szabad volt (nekik)"],"lachen":["to laugh","nevetni"],"holen":["fetch","hozni"],"mittags":["at midday","délben"],"Kartoffel":["potato","krumpli"],"Pausenbrot":["sandwich for the break","tízórai"],"hingegangen":["(hingehen) gone there","(hingehen) odament"],"lernen":["learn","tanulni"],"wollten":["wanted to","akartak"],
"gerufen":["(rufen) called, shouted","(rufen) kiáltott"],"fleißig":["hard-working","szorgalmas"],"Einmaleins":["times tables","egyszeregy, szorzótábla"],"stolz":["(stolz auf) proud of","(stolz auf) büszke valakire"],"erzählt":["told","mesélt"],"Wolf":["wolf","farkas"],"Schuh":["shoe","cipő"],"Winter":["winter","tél"],"Meter":["metres","méter"],"sogar":["even","sőt, még … is"],
"Keks":["biscuit","keksz"],"damals":["back then","akkoriban"],"ansehen":["look at","megnézni"],"Moment":["moment","pillanat"],"geklingelt":["(klingeln) rung","(klingeln) csöngetett"],"Koffer":["suitcase","bőrönd"],"Na":["well","hát"],"Kurti":["Kurti (short for Kurt)","Kurti (a Kurt becézve)"],"erzählst":["tell","mesélsz"],"Geschichten":["stories","történetek"],
"Trude":["Trude (first name)","Trude (keresztnév)"],"Schwester":["sister","nővér"],"fünfundachtzig":["eighty-five","nyolcvanöt"],"vergisst":["forgets","elfelejt"],"gebracht":["(bringen) brought","(bringen) hozott"],"Bruder":["brother","fiútestvér"],"angesehen":["(ansehen) looked at","(ansehen) ránézett"],"erinnern":["(sich erinnern an) remember","(sich erinnern an) emlékezni valamire"],"Straßenseite":["side of the street","utcaoldal"],"konnten":["could","tudtak"],
"Bett":["bed","ágy"],"Tafel":["blackboard","tábla"],"1956":["1956","1956"],"Gasthaus":["inn, pub","fogadó"],"Schnitzel":["schnitzel(s)","rántott hús"],"gegessen":["eaten","evett"],"kleinste":["smallest, youngest","legkisebb"],"Ohren":["ears","fülek"],"getrunken":["(trinken) drunk","(trinken) ivott"],"nachgedacht":["(nachdenken) thought","(nachdenken) gondolkodott"],
"stimmen":["are true","igazak"],"gelaufen":["(laufen) walked","(laufen) gyalogolt"],"Rosa":["Rosa (first name)","Rosa (keresztnév)"],"krank":["ill","beteg"],"geglaubt":["(glauben) believed","(glauben) hitt"],"aufgestanden":["(aufstehen) stood up","(aufstehen) felállt"],"essen":["eat","megenni"],"sicher":["surely","biztosan"],"überall":["everywhere","mindenhol"],"Wölfe":["wolves","farkasok"]
},

/* ---------- The 40 words ---------- */
vocab:[
{name:{en:'School then',hu:'Az iskola régen'},words:[
{de:'die Hausaufgabe',en:'the homework',hu:'házi feladat',forms:['Hausaufgaben'],note:{en:'Usually plural: die Hausaufgaben.',hu:'Általában többes számban: die Hausaufgaben.'}},
{de:'die Klasse',en:'the class, classroom',hu:'osztály'},
{de:'die Tafel',en:'the blackboard',hu:'tábla (iskolai)'},
{de:'das Pausenbrot',en:'the sandwich for the break',hu:'tízórai'},
{de:'die Heizung',en:'the heating',hu:'fűtés'},
{de:'der Schnee',en:'the snow',hu:'hó'},
{de:'der Winter',en:'the winter',hu:'tél'},
{de:'der Wolf',en:'the wolf',hu:'farkas',forms:['Wölfe']}]},
{name:{en:'Family and home',hu:'Család és otthon'},words:[
{de:'die Eltern',en:'the parents',hu:'szülők'},
{de:'die Schwester',en:'the sister',hu:'nővér, húg'},
{de:'der Junge',en:'the boy',hu:'fiú'},
{de:'die Kartoffel',en:'the potato',hu:'krumpli'},
{de:'das Schnitzel',en:'the schnitzel',hu:'rántott hús'},
{de:'die Geschichte',en:'the story',hu:'történet',forms:['Geschichten']},
{de:'der Kilometer',en:'the kilometre',hu:'kilométer'},
{de:'die Straßenseite',en:'the side of the street',hu:'utcaoldal'}]},
{name:{en:'Verbs with extra words',hu:'Igék plusz szóval'},words:[
{de:'aufwachsen in',en:'to grow up in',hu:'felnőni valahol',c:'Dat',sep:'auf',forms:['aufgewachsen']},
{de:'sich erinnern an',en:'to remember',hu:'emlékezni valamire',c:'Akk',forms:['erinnern']},
{de:'aufhören mit',en:'to stop (doing)',hu:'abbahagyni valamit',c:'Dat',sep:'auf',forms:['Hör auf','aufgehört']},
{de:'zuhören',en:'to listen',hu:'figyelni, hallgatni valakit',sep:'zu',forms:['zugehört','hör gut zu'],note:{en:'With the Dativ: Ich höre dir zu.',hu:'Dativval: Ich höre dir zu.'}},
{de:'denken an',en:'to think of',hu:'gondolni valamire',c:'Akk',forms:['gedacht']},
{de:'stolz sein auf',en:'to be proud of',hu:'büszkének lenni valamire',c:'Akk',forms:['stolz auf']},
{de:'nachdenken',en:'to think (it over)',hu:'gondolkodni',sep:'nach',forms:['nachgedacht']},
{de:'hingehen',en:'to go there',hu:'odamenni',sep:'hin',forms:['hingegangen']}]},
{name:{en:'What people do',hu:'Mit csinálnak az emberek'},words:[
{de:'helfen',en:'to help',hu:'segíteni',forms:['geholfen','hilft']},
{de:'glauben',en:'to believe, think',hu:'hinni, gondolni',forms:['geglaubt']},
{de:'lernen',en:'to learn',hu:'tanulni',forms:['gelernt']},
{de:'laufen',en:'to walk, run',hu:'gyalogolni, futni',forms:['gelaufen']},
{de:'stimmen',en:'to be true, right',hu:'igaznak lenni, stimmelni',forms:['stimmt']},
{de:'vergessen',en:'to forget',hu:'elfelejteni',forms:['vergisst']},
{de:'dürfen',en:'to be allowed to',hu:'szabadnak lenni',forms:['durfte','durften','durftet']},
{de:'essen',en:'to eat',hu:'enni',forms:['gegessen']}]},
{name:{en:'How it was',hu:'Milyen volt'},words:[
{de:'früher',en:'in the old days, earlier',hu:'régen, korábban'},
{de:'fleißig',en:'hard-working',hu:'szorgalmas'},
{de:'krank',en:'ill',hu:'beteg'},
{de:'zu Fuß',en:'on foot',hu:'gyalog'},
{de:'plötzlich',en:'suddenly',hu:'hirtelen'},
{de:'sicher',en:'surely, certain(ly)',hu:'biztos(an)'},
{de:'nicht einmal',en:'not even',hu:'még … sem'},
{de:'weit',en:'far',hu:'messze'}]}
],

/* ---------- Grammar ---------- */
grammar:[
{title:{en:'The past of the modal verbs',hu:'A módbeli igék múlt ideje'},
targets:['weil ihre Eltern arbeiten mussten','Emil wollte keine Hausaufgaben machen','Früher musste ich jeden Tag','Durftet ihr in der Pause spielen','Ich konnte mit fünf Jahren lesen','Er durfte alles','aber sie konnten nicht'],
text:{en:'With können, müssen, wollen, dürfen and sollen you don’t need the Perfekt, even when you speak. Take the short past: no dots, + -te. The second verb stays at the end in its basic form: Ich musste lange warten. ich and er are the same: ich konnte, er konnte. nicht dürfen means “mustn’t”; “didn’t have to” is musste nicht.',hu:'A können, müssen, wollen, dürfen és sollen igénél beszédben sem kell a Perfekt. A rövid múlt idő kell: pontok nélkül, + -te. A második ige alapalakban a végén marad: Ich musste lange warten. Az ich és az er alakja egyforma: ich konnte, er konnte. A nicht dürfen: nem szabad; a musste nicht: nem kellett.'},
table:[['','können','müssen','dürfen','wollen'],['ich, er, sie','konn*te*','muss*te*','durf*te*','woll*te*'],['du','konn*test*','muss*test*','durf*test*','woll*test*'],['wir, sie','konn*ten*','muss*ten*','durf*ten*','woll*ten*'],['ihr','konn*tet*','muss*tet*','durf*tet*','woll*tet*']],
examples:[{de:'Als Kind wollte ich Pilot werden.',en:'As a child I wanted to be a pilot.',hu:'Gyerekként pilóta akartam lenni.'},{de:'Wir konnten gestern nicht kommen.',en:'We couldn’t come yesterday.',hu:'Tegnap nem tudtunk jönni.'},{de:'Musstest du lange warten?',en:'Did you have to wait long?',hu:'Sokáig kellett várnod?'}],
drill:[{en:'In the old days we had to get up at six.',hu:'Régen hatkor kellett kelnünk.',de:'Früher ___ (müssen) wir um sechs aufstehen.',a:'mussten'},
{en:'At the age of four I could already swim.',hu:'Négyévesen már tudtam úszni.',de:'Mit vier Jahren ___ (können) ich schon schwimmen.',a:'konnte'},
{en:'Were you allowed to watch TV for long as a child?',hu:'Gyerekkorodban szabad volt sokáig tévézned?',de:'___ (dürfen) du als Kind lange fernsehen?',a:'Durftest'},
{en:'My parents never wanted a dog.',hu:'A szüleim sosem akartak kutyát.',de:'Meine Eltern ___ (wollen) nie einen Hund.',a:'wollten'},
{en:'He was ill and couldn’t work.',hu:'Beteg volt, és nem tudott dolgozni. (férfi)',de:'Er war krank und ___ (können) nicht arbeiten.',a:'konnte'}]},
{title:{en:'Verbs with the Dativ',hu:'Dativot kérő igék'},
targets:['Ich musste ihm immer bei den Hausaufgaben helfen','Niemand hat ihm geglaubt','das ganze Jahr hat er ihr geholfen'],
text:{en:'Some verbs take the person in the Dativ, although English has a plain object: helfen (help), danken (thank), glauben (believe), gehören (belong to), antworten (answer), gefallen (please), zuhören (listen to). Say mir, dir, ihm, ihr, uns, euch, ihnen: Hilf mir! Ich danke dir. Das gehört ihm.',hu:'Néhány ige mellett a személy Dativban áll, és a magyar -nak, -nek itt sokszor segít: helfen (segíteni valakinek), danken (megköszönni valakinek), glauben (hinni valakinek), gehören (valakié), antworten, gefallen, zuhören. Mondd így: mir, dir, ihm, ihr, uns, euch, ihnen: Hilf mir! Ich danke dir. Das gehört ihm.'},
table:[['','Dativ',''],['Ich helfe','*dir*.',{en:'I help you',hu:'segítek neked'}],['Ich danke','*Ihnen*.',{en:'I thank you (polite)',hu:'köszönöm Önnek'}],['Ich glaube','*ihm*.',{en:'I believe him',hu:'hiszek neki (férfi)'}],['Der Hund gehört','*ihr*.',{en:'the dog belongs to her',hu:'az övé a kutya (nő)'}],['Das Lied gefällt','*uns*.',{en:'we like it',hu:'tetszik nekünk'}]],
examples:[{de:'Kannst du mir kurz helfen?',en:'Can you help me for a moment?',hu:'Tudnál egy kicsit segíteni?'},{de:'Glaub ihm nicht, er macht Spaß!',en:'Don’t believe him, he’s joking!',hu:'Ne higgy neki, viccel! (férfi)'},{de:'Gehört dieses Fahrrad euch?',en:'Does this bike belong to you two?',hu:'A tiétek ez a bicikli?'}],
drill:[{en:'Thank you for your help.',hu:'Köszönöm a segítségedet.',de:'Ich danke ___ (du) für deine Hilfe.',a:'dir'},
{en:'My grandma helps us in the garden.',hu:'A nagymamám segít nekünk a kertben.',de:'Meine Oma hilft ___ (wir) im Garten.',a:'uns'},
{en:'The red bag belongs to the teacher.',hu:'A piros táska a tanárnőé.',de:'Die rote Tasche gehört ___ Lehrerin. (die)',a:'der'},
{en:'He never tells the truth. I don’t believe him.',hu:'Sosem mond igazat. Nem hiszek neki. (férfi)',de:'Er sagt nie die Wahrheit. Ich glaube ___ nicht.',a:'ihm'},
{en:'The children liked the food.',hu:'Ízlett a gyerekeknek az étel.',de:'Das Essen hat ___ Kindern gut geschmeckt. (die)',a:'den'}]},
{title:{en:'First verbs with a fixed preposition',hu:'Első vonzatos igék'},
targets:['Meine Eltern waren stolz auf mich','Emil hat an sein Pausenbrot gedacht','sehr gut an die Schule erinnern','Hör auf damit','das Dorf war stolz auf mich','Wir waren wirklich stolz auf dich'],
text:{en:'Some verbs bring their own little word, and it is often not the one you expect: to think of = denken an. Learn verb + word + case together: denken an + Akkusativ, stolz sein auf + Akkusativ, aufhören mit + Dativ. For a thing you don’t name again, put da- in front: Hör damit auf! Ich denke daran.',hu:'Némelyik igének saját kis szava van, és ez sokszor nem az, amire a magyar alapján számítanál: gondolni valamire = denken an. Az igét, a szót és az esetet együtt tanuld: denken an + Akkusativ, stolz sein auf + Akkusativ, aufhören mit + Dativ. Ha a dolgot nem nevezed meg újra, da- kerül elé: Hör damit auf! Ich denke daran.'},
table:[['denken','*an* + Akk','Ich denke *an dich*.'],['sich erinnern','*an* + Akk','Ich erinnere mich *an den Tag*.'],['stolz sein','*auf* + Akk','Sie ist stolz *auf ihren* Sohn.'],['warten','*auf* + Akk','Wir warten *auf den* Bus.'],['aufhören','*mit* + Dat','Hör auf *mit dem* Lärm!']],
examples:[{de:'Woran denkst du gerade?',en:'What are you thinking about right now?',hu:'Mire gondolsz éppen?'},{de:'Ich erinnere mich gern an unseren Urlaub.',en:'I like remembering our holiday.',hu:'Szívesen emlékszem a nyaralásunkra.'},{de:'Er hat mit dem Rauchen aufgehört.',en:'He’s stopped smoking.',hu:'Abbahagyta a dohányzást. (férfi)'}],
drill:[{en:'Do you sometimes think of your school days?',hu:'Szoktál gondolni az iskolás éveidre?',de:'Denkst du manchmal ___ deine Schulzeit?',a:'an'},
{en:'She’s very proud of her daughter.',hu:'Nagyon büszke a lányára. (nő)',de:'Sie ist sehr stolz ___ ihre Tochter.',a:'auf'},
{en:'Please stop playing that game!',hu:'Kérlek, hagyd abba ezt a játékot!',de:'Hör bitte auf ___ diesem Spiel!',a:'mit'},
{en:'Do you still remember my brother?',hu:'Emlékszel még a bátyámra?',de:'Erinnerst du dich noch ___ meinen Bruder?',a:'an'},
{en:'I grew up in a village.',hu:'Egy faluban nőttem fel.',de:'Ich bin ___ einem Dorf aufgewachsen.',a:'in'}]}
],

/* ---------- Games ---------- */
dialogues:[
{title:{en:'Grandpa and the telephone',hu:'Nagypapa és a telefon'},lines:[
{who:'Enkelin',de:'Opa, hattest du früher auch ein Handy?',en:'Grandpa, did you have a mobile phone too, in the old days?',hu:'Nagypapa, neked is volt régen mobilod?'},
{who:'Opa',de:'Nein. Wir hatten ein Telefon im Flur. Es hing an der Wand, und man durfte nur drei Minuten sprechen.',en:'No. We had a telephone in the hall. It hung on the wall, and you were only allowed to talk for three minutes.',hu:'Nem. Volt egy telefonunk az előszobában. A falon lógott, és csak három percet volt szabad beszélni.'},
{who:'Enkelin',de:'Und Fotos? Konnte es Fotos machen?',en:'And photos? Could it take photos?',hu:'És fényképek? Tudott fényképezni?'},
{who:'Opa',de:'Es konnte klingeln. Das war alles.',en:'It could ring. That was all.',hu:'Csörögni tudott. Ennyi volt.'},
{who:'Enkelin',de:'Wie langweilig! Was wollten die Leute denn damit?',en:'How boring! What did people want it for, then?',hu:'De unalmas! Akkor mire kellett az embereknek?'},
{who:'Opa',de:'Ich wollte mit deiner Oma sprechen. Aber ihr Vater ist immer zuerst ans Telefon gegangen.',en:'I wanted to talk to your grandma. But her father always answered the phone first.',hu:'A nagymamáddal akartam beszélni. De mindig az apja vette fel először.'},
{who:'Enkelin',de:'Und dann?',en:'And then?',hu:'És aztán?'},
{who:'Opa',de:'Dann musste ich mit ihm über Fußball reden. Heute ist er mein bester Freund.',en:'Then I had to talk to him about football. Today he’s my best friend.',hu:'Akkor vele kellett a fociról beszélnem. Ma ő a legjobb barátom.'}]},
{title:{en:'A lost dog',hu:'Egy elveszett kutya'},lines:[
{who:'Junge',de:'Entschuldigung, gehört Ihnen dieser Hund?',en:'Excuse me, is this your dog? (polite)',hu:'Elnézést, az Öné ez a kutya? (magázva)'},
{who:'Frau',de:'Nein, mir gehört nur die Katze dort. Wo hast du ihn gefunden?',en:'No, only the cat over there is mine. Where did you find it?',hu:'Nem, az enyém csak az a macska. Hol találtad?'},
{who:'Junge',de:'Vor der Schule. Er wollte mit in die Klasse kommen.',en:'In front of the school. It wanted to come into the classroom with us.',hu:'Az iskola előtt. Be akart jönni velünk az osztályba.'},
{who:'Frau',de:'Ein fleißiger Hund! Und durfte er?',en:'A hard-working dog! And was it allowed to?',hu:'Szorgalmas kutya! És bejöhetett?'},
{who:'Junge',de:'Ja, eine Stunde lang. Dann hat er meine Hausaufgaben gegessen.',en:'Yes, for an hour. Then it ate my homework.',hu:'Igen, egy órára. Aztán megette a házi feladatomat.'},
{who:'Frau',de:'Glaubt dir das dein Lehrer?',en:'Does your teacher believe you?',hu:'Elhiszi ezt neked a tanárod?'},
{who:'Junge',de:'Nein, nie. Aber heute konnte er zum ersten Mal zusehen!',en:'No, never. But today he could watch for the first time!',hu:'Nem, soha. De ma végre a saját szemével láthatta!'}]}
],
sort:[
{title:{en:'Then or now?',hu:'Régen vagy ma?'},buckets:[{en:'then',hu:'régen'},{en:'now',hu:'ma'}],items:[['ich musste',0],['ich muss',1],['wir durften',0],['er kann',1],['sie konnte',0],['ihr wollt',1],['du wolltest',0],['wir dürfen',1],['sie konnten',0],['ich will',1]]},
{title:{en:'Dativ or Akkusativ?',hu:'Dativ vagy Akkusativ?'},buckets:['Dativ: dir','Akkusativ: dich'],items:[['ich helfe …',0],['ich sehe …',1],['ich danke …',0],['ich glaube …',0],['ich suche …',1],['ich höre … zu',0],['ich liebe …',1],['ich antworte …',0],['ich kenne …',1],['das gehört …',0]]}
],
spot:[
{de:'Ich könnte gestern nicht schlafen.',bad:'könnte',fix:'Ich konnte gestern nicht schlafen.',en:'I couldn’t sleep yesterday.',hu:'Tegnap nem tudtam aludni.',why:{en:'the past has no dots: konnte',hu:'a múltban nincs pont: konnte'}},
{de:'Er hilft mich immer bei der Arbeit.',bad:'mich',fix:'Er hilft mir immer bei der Arbeit.',en:'He always helps me with my work.',hu:'Mindig segít a munkámban. (férfi)',why:{en:'helfen + Dativ: mir',hu:'helfen + Dativ: mir'}},
{de:'Wir müssten früher zu Fuß gehen, es gab keinen Bus.',bad:'müssten',fix:'Wir mussten früher zu Fuß gehen, es gab keinen Bus.',en:'In the old days we had to walk, there was no bus.',hu:'Régen gyalog kellett járnunk, nem volt busz.',why:{en:'the past has no dots: mussten',hu:'a múltban nincs pont: mussten'}},
{de:'Ich denke oft über meine Schwester, sie fehlt mir.',bad:'über',fix:'Ich denke oft an meine Schwester, sie fehlt mir.',en:'I often think of my sister, I miss her.',hu:'Gyakran gondolok a nővéremre, hiányzik.',why:{en:'denken an + Akkusativ',hu:'denken an + Akkusativ'}},
{de:'Sie wollte nicht mitzukommen.',bad:'mitzukommen',fix:'Sie wollte nicht mitkommen.',en:'She didn’t want to come along.',hu:'Nem akart velünk jönni. (nő)',why:{en:'after wollte: the basic form, no zu',hu:'wollte után alapalak, zu nélkül'}},
{de:'Das Auto gehört meinen Vater.',bad:'meinen',fix:'Das Auto gehört meinem Vater.',en:'The car belongs to my father.',hu:'Az autó az apámé.',why:{en:'gehören + Dativ: meinem',hu:'gehören + Dativ: meinem'}},
{de:'Er durftet als Kind nicht schwimmen.',bad:'durftet',fix:'Er durfte als Kind nicht schwimmen.',en:'As a child he wasn’t allowed to swim.',hu:'Gyerekként nem volt szabad úsznia. (férfi)',why:{en:'er: durfte, like ich',hu:'er: durfte, mint az ich'}},
{de:'Bist du stolz für deinen Bruder?',bad:'für',fix:'Bist du stolz auf deinen Bruder?',en:'Are you proud of your brother?',hu:'Büszke vagy a bátyádra?',why:{en:'stolz sein auf',hu:'stolz sein auf'}}
],
truefalse:[
{de:'Emil läuft zehn Minuten zur Schule.',ok:true,en:'Emil walks to school for ten minutes.',hu:'Emil tíz percet gyalogol az iskoláig.'},
{de:'Früher waren sechs Kinder in der Klasse, sagt Herr Lauch.',ok:false,en:'There used to be six children in the class, says Mr Lauch.',hu:'Régen hat gyerek volt az osztályban, mondja Lauch úr.',why:{en:'He says sixty.',hu:'Hatvanat mond.'}},
{de:'Trude ist älter und kann sich an alles erinnern.',ok:true,en:'Trude is older and can remember everything.',hu:'Trude idősebb, és mindenre emlékszik.'},
{de:'Die Schule war fünf Kilometer weit weg.',ok:false,en:'The school was five kilometres away.',hu:'Az iskola öt kilométerre volt.',why:{en:'It was across the street.',hu:'Az utca túloldalán volt.'}},
{de:'Es gab jeden Winter vier Meter Schnee.',ok:false,en:'There were four metres of snow every winter.',hu:'Minden télen négy méter hó volt.',why:{en:'There was snow once, on a Tuesday.',hu:'Egyszer volt hó, egy keddi napon.'}},
{de:'Die Eltern hatten ein Gasthaus.',ok:true,en:'Their parents had an inn.',hu:'A szülőknek fogadójuk volt.'},
{de:'Rosa war krank, und Kurti hat ihr die Hausaufgaben gebracht.',ok:true,en:'Rosa was ill, and Kurti brought her the homework.',hu:'Rosa beteg volt, és Kurti vitte el neki a házi feladatot.'},
{de:'Trude hat ihm immer gesagt: Wir sind stolz auf dich.',ok:false,en:'Trude always told him: we’re proud of you.',hu:'Trude mindig mondta neki: büszkék vagyunk rád.',why:{en:'She tells him today for the first time.',hu:'Ma mondja el neki először.'}}
],

/* ---------- Gaps ---------- */
pairs:[
{en:'to grow up in a big town',hu:'egy nagyvárosban felnőni',de:'in einer großen Stadt ___',a:'aufwachsen'},
{en:'to remember the first day at school',hu:'emlékezni az első iskolai napra',de:'sich an den ersten Schultag ___',a:'erinnern'},
{en:'to stop working',hu:'abbahagyni a munkát',de:'mit der Arbeit ___',a:'aufhören'},
{en:'to listen to the teacher carefully',hu:'jól figyelni a tanárnőre',de:'der Lehrerin gut ___',a:'zuhören'},
{en:'to think of the family',hu:'a családra gondolni',de:'an die Familie ___',a:'denken'},
{en:'to be proud of one’s son',hu:'büszkének lenni a fiára',de:'auf den Sohn stolz ___',a:'sein'},
{en:'to think about a question for a long time',hu:'sokáig gondolkodni egy kérdésen',de:'über eine Frage lange ___',a:'nachdenken'},
{en:'to help an old man',hu:'segíteni egy idős férfinak',de:'einem alten Mann ___',a:'helfen',ok:['zuhören','glauben']},
{en:'to forget the homework at home',hu:'otthon felejteni a házi feladatot',de:'die Hausaufgaben zu Hause ___',a:'vergessen',ok:['machen']},
{en:'to walk five kilometres',hu:'öt kilométert gyalogolni',de:'fünf Kilometer zu Fuß ___',a:'laufen',ok:['gehen']}
],
gaps:[
{en:'The heating is broken; we’re sitting in the office in our coats.',hu:'Elromlott a fűtés, kabátban ülünk az irodában.',de:'Die ___ ist kaputt, wir sitzen mit Mantel im Büro.',a:'Heizung'},
{en:'The teacher writes the word on the board.',hu:'A tanár felírja a szót a táblára.',de:'Der Lehrer schreibt das Wort an die ___.',a:'Tafel'},
{en:'At break I eat my cheese sandwich.',hu:'A szünetben megeszem a sajtos tízóraimat.',de:'In der Pause esse ich mein ___ mit Käse.',a:'Pausenbrot'},
{en:'My parents still live in our old house.',hu:'A szüleim még a régi házunkban laknak.',de:'Meine ___ wohnen noch in unserem alten Haus.',a:'Eltern'},
{en:'In winter it’s already dark here at four.',hu:'Télen itt már négykor sötét van.',de:'Im ___ ist es hier schon um vier Uhr dunkel.',a:'Winter'},
{en:'Tell us a story! But without a wolf, please.',hu:'Mesélj nekünk egy történetet! De kérlek, farkas nélkül.',de:'Erzähl uns eine ___! Aber bitte ohne Wolf.',a:'Geschichte'},
{en:'He studies every evening until nine, he’s very hard-working.',hu:'Minden este kilencig tanul, nagyon szorgalmas. (férfi)',de:'Er lernt jeden Abend bis neun, er ist sehr ___.',a:'fleißig'},
{en:'There was no cinema here in the old days, today there are three.',hu:'Régen nem volt itt mozi, ma három van.',de:'___ gab es hier kein Kino, heute gibt es drei.',a:'Früher'},
{en:'The station isn’t far, just five minutes on foot.',hu:'Az állomás nincs messze, csak öt perc gyalog.',de:'Der Bahnhof ist nicht ___, nur fünf Minuten zu Fuß.',a:'weit'},
{en:'She has a temperature, she’s really ill.',hu:'Lázas, tényleg beteg. (nő)',de:'Sie hat Fieber, sie ist wirklich ___.',a:'krank'},
{en:'The sun was shining, and suddenly it rained.',hu:'Sütött a nap, és hirtelen esni kezdett.',de:'Die Sonne hat geschienen, und ___ hat es geregnet.',a:'plötzlich',ok:['dann']},
{en:'He didn’t even say hello to me!',hu:'Még csak nem is köszönt nekem! (férfi)',de:'Er hat mir nicht ___ Guten Tag gesagt!',a:'einmal'}
],

/* ---------- Build ---------- */
build:[
{en:'We weren’t allowed to talk in class.',hu:'Nem volt szabad beszélgetnünk az órán.',de:'Wir durften im Unterricht nicht sprechen.',ok:['Im Unterricht durften wir nicht sprechen.']},
{en:'My mother already had to work at the age of twelve.',hu:'Anyámnak már tizenkét évesen dolgoznia kellett.',de:'Meine Mutter musste mit zwölf Jahren schon arbeiten.',ok:['Mit zwölf Jahren musste meine Mutter schon arbeiten.']},
{en:'Unfortunately I couldn’t listen to you.',hu:'Sajnos nem tudtam rád figyelni.',de:'Ich konnte dir leider nicht zuhören.',ok:['Leider konnte ich dir nicht zuhören.']},
{en:'Can you remember your first teacher?',hu:'Emlékszel az első tanárnődre?',de:'Kannst du dich an deine erste Lehrerin erinnern?'},
{en:'These shoes belong to my little sister.',hu:'Ez a cipő a húgomé.',de:'Diese Schuhe gehören meiner kleinen Schwester.',ok:['Meiner kleinen Schwester gehören diese Schuhe.']},
{en:'We grew up in a house without heating.',hu:'Fűtés nélküli házban nőttünk fel.',de:'Wir sind in einem Haus ohne Heizung aufgewachsen.'},
{en:'Please stop that noise at last!',hu:'Kérlek, hagyd már abba ezt a zajt!',de:'Bitte hör endlich auf mit diesem Lärm!',ok:['Bitte hör endlich mit diesem Lärm auf!']},
{en:'He didn’t want to go there because he was tired.',hu:'Nem akart odamenni, mert fáradt volt. (férfi)',de:'Er wollte nicht hingehen, denn er war müde.'},
{en:'My grandpa is very proud of his garden.',hu:'A nagypapám nagyon büszke a kertjére.',de:'Mein Opa ist sehr stolz auf seinen Garten.',ok:['Auf seinen Garten ist mein Opa sehr stolz.']},
{en:'We always used to have to walk to school.',hu:'Régen mindig gyalog kellett iskolába járnunk.',de:'Wir mussten früher immer zu Fuß zur Schule gehen.',ok:['Früher mussten wir immer zu Fuß zur Schule gehen.']}
],

/* ---------- Connect ---------- */
choose:[
{de:'Wir hatten wenig Geld, ___ wir waren glücklich.',options:['trotzdem','aber','deshalb','sonst'],a:1,en:'We had little money, but we were happy.',hu:'Kevés pénzünk volt, de boldogok voltunk.',why:{en:'a contrast with normal word order: aber',hu:'ellentét rendes szórenddel: aber'}},
{de:'Wir hatten wenig Geld, ___ waren wir glücklich.',options:['trotzdem','aber','denn','weil'],a:0,en:'We had little money, but we were happy all the same.',hu:'Kevés pénzünk volt, mégis boldogok voltunk.',why:{en:'the verb comes next: trotzdem',hu:'rögtön az ige jön: trotzdem'}},
{de:'Ich konnte nicht schwimmen gehen, ___ ich war krank.',options:['weil','denn','deshalb','sonst'],a:1,en:'I couldn’t go swimming because I was ill.',hu:'Nem tudtam úszni menni, mert beteg voltam.',why:{en:'the reason with normal word order: denn',hu:'az ok rendes szórenddel: denn'}},
{de:'Ich musste lernen, ___ konnte ich nicht kommen.',options:['denn','weil','deshalb','aber'],a:2,en:'I had to study, that’s why I couldn’t come.',hu:'Tanulnom kellett, ezért nem tudtam jönni.',why:{en:'the result: deshalb',hu:'következmény: deshalb'}},
{de:'Er denkt immer ___ Essen.',options:['an das','auf das','über den','mit dem'],a:0,en:'He always thinks about food.',hu:'Mindig az evésre gondol. (férfi)',why:{en:'denken an + Akkusativ',hu:'denken an + Akkusativ'}},
{de:'Das Fahrrad gehört ___.',options:['ich','mich','mir','mein'],a:2,en:'The bike belongs to me.',hu:'A bicikli az enyém.',why:{en:'gehören + Dativ: mir',hu:'gehören + Dativ: mir'}},
{de:'Als Kind ___ ich nie allein in den Wald gehen.',options:['dürfte','darf','durftet','durfte'],a:3,en:'As a child I was never allowed to go into the forest alone.',hu:'Gyerekkoromban sosem mehettem egyedül az erdőbe.',why:{en:'the past with ich: durfte',hu:'múlt idő, ich: durfte'}},
{de:'Sie blieb im Bett, ___ sie Fieber hatte.',options:['denn','weil','deshalb','trotzdem'],a:1,en:'She stayed in bed because she had a temperature.',hu:'Ágyban maradt, mert lázas volt. (nő)',why:{en:'the reason with the verb last: weil',hu:'az ok, az ige a végén: weil'}}
],
connect:[
{x:'Ich wollte Klavier lernen.',y:'Wir hatten kein Klavier.',use:'aber',de:'Ich wollte Klavier lernen, aber wir hatten kein Klavier.',en:'I wanted to learn the piano, but we didn’t have one.',hu:'Zongorázni akartam tanulni, de nem volt zongoránk.'},
{x:'Es war sehr kalt.',y:'Wir durften nicht drinnen spielen.',use:'trotzdem',de:'Es war sehr kalt, trotzdem durften wir nicht drinnen spielen.',ok:['Es war sehr kalt. Trotzdem durften wir nicht drinnen spielen.','Es war sehr kalt, wir durften trotzdem nicht drinnen spielen.'],en:'It was very cold, but we weren’t allowed to play inside all the same.',hu:'Nagyon hideg volt, mégsem játszhattunk bent.'},
{x:'Er musste zu Fuß gehen.',y:'Der Bus war kaputt.',use:'denn',de:'Er musste zu Fuß gehen, denn der Bus war kaputt.',en:'He had to walk because the bus had broken down.',hu:'Gyalog kellett mennie, mert elromlott a busz. (férfi)'},
{x:'Sie konnte nicht kommen.',y:'Sie war krank.',use:'weil',de:'Sie konnte nicht kommen, weil sie krank war.',ok:['Weil sie krank war, konnte sie nicht kommen.'],en:'She couldn’t come because she was ill.',hu:'Nem tudott jönni, mert beteg volt. (nő)'},
{x:'Ich hatte keinen Schlüssel.',y:'Ich musste lange warten.',use:'deshalb',de:'Ich hatte keinen Schlüssel, deshalb musste ich lange warten.',ok:['Ich hatte keinen Schlüssel. Deshalb musste ich lange warten.','Ich hatte keinen Schlüssel, ich musste deshalb lange warten.'],en:'I had no key, that’s why I had to wait for a long time.',hu:'Nem volt kulcsom, ezért sokáig kellett várnom.'},
{x:'Niemand hat ihm geglaubt.',y:'Die Geschichte war wahr.',use:'trotzdem',de:'Niemand hat ihm geglaubt, trotzdem war die Geschichte wahr.',ok:['Niemand hat ihm geglaubt. Trotzdem war die Geschichte wahr.','Niemand hat ihm geglaubt, die Geschichte war trotzdem wahr.'],en:'Nobody believed him, but the story was true all the same.',hu:'Senki sem hitt neki, a történet mégis igaz volt. (férfi)'},
{x:'Früher durfte man hier baden.',y:'Heute ist es verboten.',use:'aber',de:'Früher durfte man hier baden, aber heute ist es verboten.',en:'You used to be allowed to swim here, but today it’s forbidden.',hu:'Régen szabad volt itt fürödni, de ma tilos.'},
{x:'Wir haben laut gesungen.',y:'Opa konnte schlecht hören.',use:'denn',de:'Wir haben laut gesungen, denn Opa konnte schlecht hören.',en:'We sang loudly because Grandpa couldn’t hear well.',hu:'Hangosan énekeltünk, mert nagypapa rosszul hallott.'}
],

/* ---------- Translate ---------- */
translate:[
{en:'I couldn’t sleep.',hu:'Nem tudtam aludni.',de:'Ich konnte nicht schlafen.'},
{en:'We had to wait for a long time.',hu:'Sokáig kellett várnunk.',de:'Wir mussten lange warten.'},
{en:'Were you allowed to drink coffee as a child?',hu:'Ihattál kávét gyerekkorodban?',de:'Durftest du als Kind Kaffee trinken?',ok:['[Durftest du/Durften Sie] als Kind Kaffee trinken?']},
{en:'She didn’t want to go home.',hu:'Nem akart hazamenni. (nő)',de:'Sie wollte nicht nach Hause gehen.',ok:['Sie wollte nicht nach Hause [/gehen].']},
{en:'Can you help me?',hu:'Tudsz nekem segíteni?',de:'Kannst du mir helfen?',ok:['[Kannst du/Können Sie/Könnt ihr] mir helfen?']},
{en:'I don’t believe you.',hu:'Nem hiszek neked.',de:'Ich glaube dir nicht.',ok:['Ich glaube [dir/Ihnen/euch] nicht.']},
{en:'This key belongs to me.',hu:'Ez a kulcs az enyém.',de:'Dieser Schlüssel gehört mir.',ok:['[Dieser/Der] Schlüssel gehört mir.']},
{en:'I often think of you.',hu:'Gyakran gondolok rád.',de:'Ich denke oft an dich.',ok:['Ich denke oft an [dich/euch/Sie].']},
{en:'We’re proud of you.',hu:'Büszkék vagyunk rád.',de:'Wir sind stolz auf dich.',ok:['Wir sind stolz auf [dich/euch/Sie].']},
{en:'Stop it!',hu:'Hagyd abba!',de:'Hör auf damit!',ok:['Hör damit auf!','Hör auf!']},
{en:'I grew up in Hungary.',hu:'Magyarországon nőttem fel.',de:'Ich bin in Ungarn aufgewachsen.'},
{en:'Everything used to be different.',hu:'Régen minden más volt.',de:'Früher war alles anders.'}
],
fromStory:[
{en:'I have to walk for ten minutes!',hu:'Tíz percet kell gyalogolnom!',de:'Ich muss zehn Minuten laufen!'},
{en:'Play? We weren’t even allowed to laugh!',hu:'Játszani? Még nevetni sem volt szabad!',de:'Spielen? Wir durften nicht einmal lachen!'},
{en:'Are you telling stories again?',hu:'Megint meséket mondasz?',de:'Erzählst du wieder Geschichten?'},
{en:'Stop it, Trude',hu:'Hagyd abba, Trude',de:'Hör auf damit, Trude'},
{en:'Nobody believed him, not even the teacher.',hu:'Senki sem hitt neki, még a tanár sem.',de:'Niemand hat ihm geglaubt, nicht einmal der Lehrer.'},
{en:'I just never told you.',hu:'Csak sosem mondtam neked.',de:'Das habe ich dir nur nie gesagt.'}
],

/* ---------- Talk ---------- */
talk:{de:'Wie war deine Schulzeit? Was musstest du machen, was durftest du nicht, und was wolltest du werden?',en:'What was your time at school like? What did you have to do, what weren’t you allowed to do, and what did you want to be?',hu:'Milyen volt az iskolás időd? Mit kellett csinálnod, mit nem volt szabad, és mi akartál lenni?',
steps:[
{name:{en:'Where',hu:'Hol'},say:['Ich bin in … aufgewachsen.','Meine Schule war …']},
{name:{en:'Had to, not allowed to',hu:'Kellett, nem volt szabad'},say:['Wir mussten jeden Tag …','In der Pause durften wir (nicht) …']},
{name:{en:'A person',hu:'Egy ember'},say:['Ich erinnere mich an …','Er / Sie hat mir … geholfen.']},
{name:{en:'Then and now',hu:'Akkor és most'},say:['Damals wollte ich … werden, aber heute …']}],
words:['früher','damals','musste','konnte','durfte','wollte','aber','trotzdem','denn','weil','sich erinnern an','stolz auf'],
model:'Ich bin in einem kleinen Dorf aufgewachsen. Unsere Schule hatte nur zwei Zimmer und einen großen Hof. Wir mussten jeden Morgen ein Lied singen, und wir durften im Unterricht nicht lachen. Das war sehr schwer, denn unser Lehrer hatte einen sprechenden Vogel. Ich konnte gut rechnen, aber ich konnte nie still sitzen. Deshalb musste ich oft vor der Tür stehen. Dort habe ich viel gelernt, zum Beispiel pfeifen. Ich erinnere mich gern an Frau Weber. Sie hat mir beim Lesen geholfen und nie gelacht. Damals wollte ich Pilot werden, aber mir wird im Flugzeug schlecht. Heute arbeite ich in einer Bibliothek. Dort darf man auch nicht laut sein, trotzdem pfeife ich manchmal.'},

/* ---------- Listening ---------- */
listening:[
{kind:{en:'Radio interview',hu:'Rádióinterjú'},setting:{en:'Somebody’s hundredth birthday.',hu:'Valaki századik születésnapja.'},lines:[
{who:'Reporterin',de:'Frau Adler, Sie sind heute hundert Jahre alt geworden. Was war früher anders?',en:'Ms Adler, today you’ve turned a hundred. What was different in the old days? (polite)',hu:'Adler asszony, ma lett százéves. Mi volt más régen? (magázva)'},
{who:'Frau Adler',de:'Alles! Wir hatten kein Auto und keine Heizung. Im Winter mussten vier Kinder in einem Bett schlafen, und der Hund durfte in die Mitte.',en:'Everything! We had no car and no heating. In winter four children had to sleep in one bed, and the dog was allowed in the middle.',hu:'Minden! Nem volt autónk, sem fűtésünk. Télen négy gyereknek kellett egy ágyban aludnia, és a kutya középre fekhetett.'},
{who:'Reporterin',de:'Durften Mädchen damals alles lernen?',en:'Were girls allowed to learn everything back then?',hu:'A lányok akkoriban mindent tanulhattak?'},
{who:'Frau Adler',de:'Nein. Ich wollte Ärztin werden, aber mein Vater hat gesagt: Das ist nichts für dich. Trotzdem bin ich hingegangen.',en:'No. I wanted to become a doctor, but my father said: that’s not for you. I went all the same.',hu:'Nem. Orvos akartam lenni, de az apám azt mondta: ez nem neked való. Én mégis odamentem.'},
{who:'Reporterin',de:'Und war er am Ende stolz auf Sie?',en:'And was he proud of you in the end? (polite)',hu:'És a végén büszke volt Önre?'},
{who:'Frau Adler',de:'Sehr. Ich musste ihm nämlich dreimal das Leben retten.',en:'Very. You see, I had to save his life three times.',hu:'Nagyon. Háromszor kellett ugyanis megmentenem az életét.'}],
questions:[
{q:'Wo durfte der Hund schlafen?',en:'Where was the dog allowed to sleep?',hu:'Hol alhatott a kutya?',options:['Vor der Tür','Im Bett der Kinder','In der Küche'],a:1},
{q:'Was wollte Frau Adler werden?',en:'What did Ms Adler want to be?',hu:'Mi akart lenni Adler asszony?',options:['Ärztin','Lehrerin','Reporterin'],a:0},
{q:'Warum war ihr Vater stolz?',en:'Why was her father proud?',hu:'Miért volt büszke az apja?',options:['Sie hatte viel Geld.','Sie ist hundert geworden.','Sie hat ihm geholfen.'],a:2}]},
{kind:{en:'Voicemail',hu:'Hangposta'},setting:{en:'A father calls the school.',hu:'Egy apa felhívja az iskolát.'},lines:[
{who:'Herr Busch',de:'Guten Morgen, Frau Krüger, hier ist Busch, der Vater von Lena. Lena ist heute krank und kann leider nicht zur Schule kommen. Sie hat Bauchschmerzen.',en:'Good morning, Ms Krüger, this is Busch, Lena’s father. Lena is ill today and unfortunately can’t come to school. She has a stomach ache.',hu:'Jó reggelt, Krüger asszony, itt Busch, Lena apja. Lena ma beteg, és sajnos nem tud iskolába menni. Fáj a hasa.'},
{who:'Herr Busch',de:'Ihre Hausaufgaben hat sie gemacht, das stimmt wirklich. Aber sie wollte mit ihnen ein Schiff bauen, und jetzt sind sie nass.',en:'She did do her homework, that really is true. But she wanted to build a ship out of it, and now it’s wet.',hu:'A házi feladatát megcsinálta, ez tényleg igaz. De hajót akart belőle építeni, és most vizes.'},
{who:'Herr Busch',de:'Kann ihr vielleicht jemand die neuen Aufgaben bringen? Wir wohnen auf der anderen Straßenseite. Vielen Dank, und es gibt Kuchen!',en:'Could somebody maybe bring her the new exercises? We live on the other side of the street. Thank you very much, and there’s cake!',hu:'El tudná hozni neki valaki az új feladatokat? Az utca túloldalán lakunk. Nagyon köszönöm, és van sütemény!'}],
questions:[
{q:'Was hat Lena?',en:'What’s wrong with Lena?',hu:'Mi baja Lenának?',options:['Sie hat Bauchschmerzen.','Sie hat Fieber.','Sie ist müde.'],a:0},
{q:'Wo sind ihre Hausaufgaben?',en:'What about her homework?',hu:'Mi van a házi feladatával?',options:['Sie hat sie vergessen.','Der Hund hat sie gegessen.','Sie sind nass.'],a:2},
{q:'Worum bittet Herr Busch?',en:'What does Mr Busch ask for?',hu:'Mit kér Busch úr?',options:['Um einen Kuchen','Um die neuen Aufgaben','Um ein Schiff'],a:1}]},
{kind:{en:'Conversation',hu:'Beszélgetés'},setting:{en:'Two friends stand in front of their old school.',hu:'Két barát a régi iskolája előtt áll.'},lines:[
{who:'Uwe',de:'Hier sind wir also zur Schule gegangen. Früher war sie viel größer!',en:'So this is where we went to school. It used to be much bigger!',hu:'Szóval ide jártunk iskolába. Régen sokkal nagyobb volt!'},
{who:'Birgit',de:'Nein, wir waren kleiner. Erinnerst du dich an Herrn Falke?',en:'No, we were smaller. Do you remember Mr Falke?',hu:'Nem, mi voltunk kisebbek. Emlékszel Falke úrra?'},
{who:'Uwe',de:'Natürlich! Wir mussten bei ihm immer an die Tafel. Ich konnte nie gut rechnen.',en:'Of course! We always had to go to the board in his class. I could never do sums very well.',hu:'Persze! Nála mindig ki kellett menni a táblához. Sosem tudtam jól számolni.'},
{who:'Birgit',de:'Ich habe dir doch geholfen! Du hast alles von mir abgeschrieben.',en:'But I helped you! You copied everything from me.',hu:'De hát segítettem neked! Mindent rólam másoltál.'},
{who:'Uwe',de:'Das stimmt. Sogar deinen Namen, einmal.',en:'That’s true. Even your name, once.',hu:'Igaz. Egyszer még a nevedet is.'},
{who:'Birgit',de:'Und was machst du heute?',en:'And what do you do today?',hu:'És ma mit csinálsz?'},
{who:'Uwe',de:'Ich arbeite bei der Bank. Aber keine Angst, dort rechnet der Computer.',en:'I work at the bank. But don’t worry, the computer does the sums there.',hu:'Egy bankban dolgozom. De ne félj, ott a számítógép számol.'}],
questions:[
{q:'Was konnte Uwe nicht gut?',en:'What wasn’t Uwe good at?',hu:'Mit nem tudott jól Uwe?',options:['Singen','Rechnen','Schreiben'],a:1},
{q:'Wer hat Uwe geholfen?',en:'Who helped Uwe?',hu:'Ki segített Uwének?',options:['Birgit','Herr Falke','Seine Eltern'],a:0},
{q:'Was hat Uwe einmal abgeschrieben?',en:'What did Uwe once copy?',hu:'Mit másolt le egyszer Uwe?',options:['Ein Lied','Eine Geschichte','Birgits Namen'],a:2}]},
{kind:{en:'Museum guide',hu:'Múzeumi vezetés'},setting:{en:'A guide shows an old classroom.',hu:'Egy vezető megmutat egy régi osztálytermet.'},lines:[
{who:'Führerin',de:'Willkommen im Schulmuseum! Bitte setzen Sie sich, aber leise. So sah 1910 eine Klasse aus. Hier haben siebzig Kinder gelernt.',en:'Welcome to the school museum! Please sit down, but quietly. This is what a classroom looked like in 1910. Seventy children studied here. (polite)',hu:'Üdvözlöm Önöket az iskolamúzeumban! Kérem, üljenek le, de csendben. Így nézett ki egy osztály 1910-ben. Hetven gyerek tanult itt.'},
{who:'Führerin',de:'Die Kinder mussten jeden Morgen ihre Hände zeigen. Waren sie schmutzig, durften sie nicht in die Klasse. Viele wollten das natürlich! Deshalb war der Garten immer sehr voll.',en:'The children had to show their hands every morning. If they were dirty, they weren’t allowed into the classroom. Of course, many wanted exactly that! That’s why the garden was always very full.',hu:'A gyerekeknek minden reggel meg kellett mutatniuk a kezüket. Ha piszkos volt, nem mehettek be az osztályba. Persze sokan pont ezt akarták! Ezért volt mindig tele a kert.'},
{who:'Führerin',de:'Jetzt dürfen Sie an die Tafel schreiben. Und Sie dort hinten: Hören Sie bitte auf mit dem Kaugummi!',en:'Now you may write on the board. And you at the back there: please stop chewing that gum! (polite)',hu:'Most írhatnak a táblára. És Ön ott hátul: hagyja abba, kérem, a rágózást!'}],
questions:[
{q:'Wie viele Kinder waren in der Klasse?',en:'How many children were in the class?',hu:'Hány gyerek volt az osztályban?',options:['Siebzig','Siebzehn','Neunzehn'],a:0},
{q:'Was mussten die Kinder zeigen?',en:'What did the children have to show?',hu:'Mit kellett megmutatniuk a gyerekeknek?',options:['Ihre Hausaufgaben','Ihre Hände','Ihre Schuhe'],a:1},
{q:'Warum war der Garten voll?',en:'Why was the garden full?',hu:'Miért volt tele a kert?',options:['Dort war es warm.','Dort gab es Essen.','Viele Kinder wollten nicht lernen.'],a:2}]}
],
dictation:[
{de:'Wir mussten früher viel zu Fuß gehen.',en:'We used to have to walk a lot.',hu:'Régen sokat kellett gyalogolnunk.'},
{de:'Durfte dein Bruder gestern auch mitkommen?',en:'Was your brother allowed to come along yesterday, too?',hu:'Tegnap a bátyád is veletek mehetett?'},
{de:'Ich habe an unseren alten Lehrer gedacht.',en:'I thought of our old teacher.',hu:'A régi tanárunkra gondoltam.'},
{de:'Der Junge hat seiner Schwester geholfen.',en:'The boy helped his sister.',hu:'A fiú segített a nővérének.'},
{de:'Im Schnee konnten wir den Weg nicht sehen.',en:'In the snow we couldn’t see the path.',hu:'A hóban nem láttuk az utat.'}
],

/* ---------- Write ---------- */
write:[
{task:{en:'What did you want to be as a child? What are you today?',hu:'Mi akartál lenni gyerekkorodban? Mi vagy ma?'},words:['aufwachsen in','die Eltern','stolz sein auf','lernen','früher','glauben'],model:'Ich bin in einer kleinen Stadt aufgewachsen. Früher wollte ich Clown werden. Meine Eltern haben mir nicht geglaubt, aber ich konnte schon mit sechs Jahren auf den Händen laufen. Dann musste ich viel lernen und bin Zahnarzt geworden. Heute lachen die Kinder bei mir trotzdem. Meine Eltern sind sehr stolz auf mich.'},
{task:{en:'Write to an old teacher or a friend from school.',hu:'Írj egy régi tanárodnak vagy iskolai barátodnak.'},words:['sich erinnern an','die Klasse','helfen','zuhören','die Hausaufgabe','vergessen'],model:'Liebe Frau Roth, erinnern Sie sich noch an mich? Ich war in der Klasse 4b und habe immer am Fenster gesessen. Ich konnte nicht gut zuhören, und meine Hausaufgaben waren oft weg. Trotzdem haben Sie mir geholfen. Das habe ich nie vergessen. Heute bin ich selbst Lehrer, und jetzt verstehe ich Sie sehr gut! Herzliche Grüße, Ihr Tim'},
{task:{en:'A long way on foot: tell the story.',hu:'Egy hosszú út gyalog: meséld el!'},words:['zu Fuß','der Kilometer','der Schnee','weit','plötzlich','nachdenken'],model:'Letzten Winter ist mein Auto im Schnee stehen geblieben. Ich musste zu Fuß nach Hause gehen, sechs Kilometer weit. Zuerst war ich wütend, aber dann konnte ich endlich einmal in Ruhe nachdenken. Plötzlich hat ein Reh vor mir gestanden. Wir haben uns lange angesehen. Seit diesem Abend gehe ich oft zu Fuß.'}
]
});
