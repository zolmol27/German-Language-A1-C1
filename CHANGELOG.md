# What changed

The newest version is first. The version you are using is shown at the bottom of the roadmap page. Your saved progress stays when a new version arrives.

When you make a new version: add a section here, and change `VERSION` in `shared/core.js` and the version at the top of `README.md`. Then run `node tools/stamp.js`.

## Version 1.3.1 (23 December 2026)

**Changed**
- The speaking training is now an item in the roadmap's menu, like the others, and no longer a big red box.

## Version 1.3 (23 December 2026)

**New**
- **A1 is complete, and with it the whole course: all 50 chapters are ready.** Chapters 1 to 10 are for people who start from zero. Lili arrives in Frau Brandt's house with three words of German: a parrot that corrects her, a waiter who sells kitchens, a table that is wider than the door, eleven people in one photo, an alarm clock that wakes everybody except her, a city tour by accident, a party in yellow, a birthday nobody has time for, a doctor who writes down the wrong recipe, and an hour in the lift with the neighbours (the A1 review).
- On the first visit the roadmap offers two places to begin: chapter 1 from zero, or chapter 21 with some German.

**Fixed**
- Labels in the grammar tables ("verb", "first place", "the reason") were always in English, and a few always in Hungarian. They now follow the language you choose, and `tools/check.js` looks after it.
- Chapter 20: *Basilikum* is a *das* word, not a *der* word.

**Changed**
- Chapters 11, 17 and 18 teach four new words in place of *aufmachen*, *anrufen*, *wehtun* and *aufstehen*, which are now taught in A1.

## Version 1.2.1 (23 December 2026)

**Fixed**
- After an update the page could stay at "Loading the roadmap…", because the browser combined the saved old page with new scripts. Every file now carries the version in its address, and an old page fetches itself again.
- One chapter file that doesn't answer no longer keeps the roadmap empty.

## Version 1.2 (23 December 2026)

**New**
- **Day and night switch** (sun and moon) in the header of every page. Without a choice the page follows your device, as before. Printed stories stay white at night too.
- **B1 is complete.** Chapters 23 to 30: Grandma on a skateboard in 1974, a party in the backyard, a cold with too many helpers, the man at the repair café who built the umbrella, a swimming lesson for grown-ups, a protest for a tree, a quiz night without phones, and a letter from 1975 (the B1 review).
- **A2 is complete.** Chapters 11 to 20, a year in Frau Brandt's house before Nora moves in: a lost key, a trip to the sea that goes the wrong way, a sofa stuck in the lift, ten kilometres to school in the snow, the biggest loaf in town, a very polite post office, a silent parrot, a note on the oven, the man who loses everything, and a kitchen that moves out (the A2 review). Only A1, chapters 1 to 10, is still planned.

**Fixed**
- Microphone test: the menu buttons touched the white sheet below them, and the test's own buttons stood too close to the text.
- Crossword: typing a letter before a word was chosen stopped the page with an error.
- Leaving the page while your own recording started to play was noted as an error, although nothing was wrong.
- Reading aloud: when a German voice fails, for example an online voice without internet, the next one is used. A device without a German voice now says so in the vocabulary.
- Errors of browser extensions could be blamed on the page.

**Changed: the problem log**
- The number counts only real problems of the version you are using. Before, every answer with the microphone was counted, even a good one.
- Each problem is listed once, in English or Hungarian, with what you can do about it. The technical lines are still below it, to copy or download.

## Version 1.1 (23 December 2026)

**B2 and C1 are complete.** Sixteen new chapters, so all of 31 to 50 is ready.

- **B2, chapters 33 to 40:** an umbrella that changes colour in the rain, a meeting that never ends, ten thousand umbrellas for left-handers, a missing screw that becomes a missing sister, two bosses who don't speak to each other, a presentation in a power cut, a negotiation won by saying nothing, and the second job interview (the B2 review).
- **C1, chapters 43 to 50:** an assistant that promises a cake, five sentences before six o'clock, a new system and an old card index, the salary talk, an honest conversation, a speech in front of two hundred people, an evening of failures, and *Der Schirm* (the C1 review).
- Each chapter has 40 new words, eight verbs with a fixed preposition, connectors, a Talk question for work or an interview, three listening texts and three writing tasks.

**Planned**
- 28 chapters: 1 to 20 (A1 and A2) and 23 to 30 (B1). Each one has a button on the roadmap that writes the prompt to build it.

## Version 1.0 (23 December 2026)

The first version. It is built like *Mon voyage en français*, with more speaking.

**Ready to use**
- The roadmap with all 50 chapters planned from A1 to C1: story, grammar, connectors and verbs for each.
- Six chapters: 21 and 22 (B1), 31 and 32 (B2, the job interview and explaining a process), 41 and 42 (C1, arguing for a decision and reading between the lines).
- The speaking training: cards against the clock, verbs with their preposition, noun and verb phrases, connectors, and 16 questions to talk about.

**New compared with the French course**
- **Connect** and **Talk** tabs in every chapter.
- Eight verbs with a fixed preposition in every chapter from B1 on, each with its case.
- Common words are translated once in `shared/words_base.js` instead of in every chapter.

**Planned**
- The remaining 44 chapters, including all of A1 and A2. Each one has a button on the roadmap that writes the prompt to build it.
