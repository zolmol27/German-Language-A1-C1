/* ==========================================================================
   The five levels of the course: one place for everything that differs by level.
   Used by the roadmap page, the prompt generator and tools/check.js.

     id, chapters   the level and its first and last chapter
     start          a learner can begin the course here (A1: from zero; B1: with
                    some German): words of earlier levels are not taken for granted
     name           for the roadmap
     about          what the level is about, for the roadmap
     exam           the exam its listening tab prepares for
     words          [min, max] words of one listening document
     verbs          how many "verbs with an extra word" one chapter teaches (vp in the plan)
     talk, write    [min, max] words of the example answers in Talk and Write
     story          the language level of the story, for the prompt

   The chapters are planned in plan_a1.js, plan_a2.js, plan_b1.js, plan_b2.js
   and plan_c1.js; the last chapter of each level is a challenge-and-review chapter.
   ========================================================================== */
window.LEVELS = [
{id:'A1',chapters:[1,10],start:true,name:{en:'Beginner',hu:'Kezdő'},exam:'Goethe-Zertifikat A1',words:[30,110],verbs:4,talk:[40,90],write:[25,50],
 about:{en:'First steps: who you are, ordering, shopping, the time, the way, what hurts.',hu:'Első lépések: ki vagy, rendelés, vásárlás, az idő, az út, mi fáj.'},
 story:'present tense and short main clauses, plus only what earlier chapters taught (separable verbs from chapter 5, the Dativ in full from chapter 6, modal verbs from chapter 8, first past forms from chapter 9); everyday words, short lines of dialogue, and the most useful of them repeated often'},
{id:'A2',chapters:[11,20],name:{en:'Elementary',hu:'Alapfok'},exam:'Goethe-Zertifikat A2',words:[40,170],verbs:6,talk:[60,130],write:[35,65],
 about:{en:'Getting along: telling what happened, comparing, asking politely, helping each other.',hu:'Boldogulni: elmesélni, mi történt, összehasonlítani, udvariasan kérni, segíteni egymásnak.'},
 story:'all A1 grammar freely, told in the Perfekt with war and hatte, short clauses with weil, dass and wenn once they have been taught, everyday words'},
{id:'B1',chapters:[21,30],start:true,name:{en:'Intermediate',hu:'Középhaladó'},exam:'Goethe-Zertifikat B1',words:[60,260],verbs:8,talk:[90,200],write:[45,80],
 about:{en:'Everyday life: telling what happened, giving reasons, plans, advice.',hu:'Hétköznapok: elmesélni, mi történt, indokolni, tervezni, tanácsot adni.'},
 story:'all A2 grammar freely, clear sentences with one or two clauses, everyday idioms'},
{id:'B2',chapters:[31,40],name:{en:'Upper intermediate',hu:'Középfok'},exam:'Goethe-Zertifikat B2',words:[90,340],verbs:8,talk:[90,200],write:[45,80],
 about:{en:'Work: the interview, your tasks, projects, meetings, problems and results.',hu:'Munka: az állásinterjú, a feladataid, projektek, megbeszélések, problémák és eredmények.'},
 story:'all B1 grammar freely, natural spoken German at work, reasons and consequences, practical working words rather than rare ones'},
{id:'C1',chapters:[41,50],name:{en:'Advanced',hu:'Felsőfok'},exam:'Goethe-Zertifikat C1',words:[120,420],verbs:8,talk:[90,200],write:[45,80],
 about:{en:'Leading and convincing: decisions, negotiation, change, reading between the lines.',hu:'Vezetni és meggyőzni: döntések, tárgyalás, változás, olvasni a sorok között.'},
 story:'precise, natural professional German in several registers, implicit meaning and irony; still practical: words people use when they explain work, not literary rarities'}
];
