/* ==========================================================================
   The three levels of the course: one place for everything that differs by level.
   Used by the roadmap page, the prompt generator and tools/check.js.

     id, chapters   the level and its first and last chapter
     name           for the roadmap
     about          what the level is about, for the roadmap
     exam           the exam its listening tab prepares for
     words          [min, max] words of one listening document
     story          the language level of the story, for the prompt

   The chapters are planned in plan_b1.js, plan_b2.js and plan_c1.js; the last
   chapter of each level is a challenge-and-review chapter.
   ========================================================================== */
window.LEVELS = [
{id:'B1',chapters:[1,10],name:{en:'Intermediate',hu:'Középhaladó'},exam:'Goethe-Zertifikat B1',words:[60,260],
 about:{en:'Everyday life: telling what happened, giving reasons, plans, advice.',hu:'Hétköznapok: elmesélni, mi történt, indokolni, tervezni, tanácsot adni.'},
 story:'all A2 grammar freely, clear sentences with one or two clauses, everyday idioms'},
{id:'B2',chapters:[11,20],name:{en:'Upper intermediate',hu:'Középfok'},exam:'Goethe-Zertifikat B2',words:[90,340],
 about:{en:'Work: the interview, your tasks, projects, meetings, problems and results.',hu:'Munka: az állásinterjú, a feladataid, projektek, megbeszélések, problémák és eredmények.'},
 story:'all B1 grammar freely, natural spoken German at work, reasons and consequences, practical working words rather than rare ones'},
{id:'C1',chapters:[21,30],name:{en:'Advanced',hu:'Felsőfok'},exam:'Goethe-Zertifikat C1',words:[120,420],
 about:{en:'Leading and convincing: decisions, negotiation, change, reading between the lines.',hu:'Vezetni és meggyőzni: döntések, tárgyalás, változás, olvasni a sorok között.'},
 story:'precise, natural professional German in several registers, implicit meaning and irony; still practical: words people use when they explain work, not literary rarities'}
];
