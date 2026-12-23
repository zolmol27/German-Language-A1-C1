/* ==========================================================================
   Prompt generator: writes the request that builds a chapter.

   The roadmap page calls Prompts.chapter(n, wishes, built) and shows the text,
   ready to copy into a new Claude chat with the folder attached. The prompt
   carries everything a new chat needs: the chapter's plan (plan_*.js), the
   level checklist items it covers, what earlier chapters taught, the content
   rules, the file format, and the quality-assurance steps to finish with.

   To change what every future chapter must contain, edit RULES or QA below.
   ========================================================================== */
window.Prompts = (function () {
'use strict';
const R = () => window.ROADMAP, LV = id => window.LEVELS.find(x => x.id === id), SYL = () => window.SYLLABUS || {};

// Rules every chapter follows. tools/check.js enforces the measurable ones.
const RULES = `CONTENT RULES
Story
- The next episode of the story (Lili in A1 and A2, Nora from B1 on): original and playful, with a small mystery or surprise, real dialogue in „…“, characters with a personality, and a warm or funny ending. It must also make sense to somebody who opens only this chapter.
- Exactly 2 pages of about 260 to 330 words each (fewer when there are many short dialogue lines; the checker allows 240 to 400), so each page fills an A4 sheet when printed without spilling over; the browser test measures this.
- Use this chapter's grammar, connectors and verbs many times, naturally. For each grammar card, list in "targets" at least 3 forms of that rule that appear in the story.
- Reuse at least 10 words from earlier chapters (60 in a review chapter), so learners meet them again.
- Every word shows its meaning on hover. Common words are in shared/words_base.js already; put every other word in "dict" as "Wort":["English","Hungarian"] (nouns with a capital). Write [German|English|Hungarian] around phrases that only make sense together (auf einmal, es sei denn, kommt … an), and around a polite "Sie" at the start of a sentence.
- Level: keep to the story language given under THIS CHAPTER.

Words
- 40 new words in 5 groups of 8, all in the story and none taught in an earlier chapter: nouns with their article, verbs in the infinitive (English starts with "to "), adjectives without an ending. "forms": the other forms in the story; "ok": other accepted answers; "sep": the prefix that splits off (vor in vorstellen); "note" {en,hu} optional.
- One group holds the verbs with an extra word from the plan. From B1 on these are eight verbs with a fixed preposition; at A1 and A2 they are a mix of separable verbs, verbs with a preposition and fixed phrases. Write those with a preposition "warten auf", with the case in "c":"Akk" or "Dat". They may repeat a verb from an earlier chapter; the other words may not. Include connectors or linking phrases, and from B2 on noun-and-verb phrases (eine Entscheidung treffen).
- Practical words: what people really use when they talk about their life and their work. No rare words for their own sake.
- No English or Hungarian meaning twice. At least 12 single words of 3 to 11 letters (for the crossword).

Grammar
- One rule card per grammar point in the plan, in the plan's order: a title and 2 to 4 plain sentences in English and Hungarian, a table (write *word* to show it in red, and a label that isn't German as {en, hu}), 3 or 4 examples, and a drill of 5 sentences with one gap each. Say where the verb goes.

Games (make them fun and different from the previous chapter)
- 2 "sort into boxes" games of 8 to 12 items about this chapter's grammar.
- 1 or 2 dialogues of 5 to 8 lines to put in order, with a speaker name for each line.
- 8 "spot the mistake" sentences with exactly one wrong word each: the typical mistake with this grammar, with a short "why" (no full stop at the end).
- 8 true-or-false statements in German about the story: 3 to 5 true, the rest false with a "why".

Connect and Talk: the heart of the chapter
- choose: 8 sentences with one gap for a connector and 4 options. All options are real connectors; only one fits both the meaning and the word order. "why" says which of the two decides.
- connect: 8 pairs of sentences (x, y) and the connector to use. "de" is the joined sentence; put every other correct order in "ok".
- talk: one question to answer aloud for two minutes, about the learner's own life or work (from B2 on: something an interviewer or a colleague could ask). 3 to 5 steps with ready-made phrases ("Dadurch konnten wir …"), 6 to 12 key words, and an example answer that uses the phrases (its length is under THIS CHAPTER).

Exercises
- 10 word partners with a word bank (pairs), 12 new everyday sentences with one gap (gaps), 10 sentences of 5 to 12 words to put in order (build; list other correct orders in "ok", cap:true when the first word is a noun or the polite Sie), 12 new sentences to translate (translate), 6 short sentences copied word for word from the story (fromStory), 3 writing tasks with 6 words each from the list and an example answer that uses all six (write; its length is under THIS CHAPTER).
- No German sentence twice across the exercises.
- The learner always goes from English or Hungarian into German, never the reverse.
- "you" means du. Where the German uses the polite Sie, mark it: (polite) in English, (magázva) or Ön in Hungarian.
- Hungarian has no "he" or "she": in translate, connect and fromStory, add (nő) or (férfi) to the Hungarian when the German depends on it.
- Accept every common correct variant in "ok": [a/b] means either, (a) means optional. Think of what a learner might rightly write (word order, Perfekt or Präteritum, weil or da).

Listening (practice for the exam named under THIS CHAPTER)
- 3 or 4 short documents of different kinds: an announcement, a voicemail, a radio item and a conversation, each of the length given under THIS CHAPTER, natural spoken German, with one speaker name per line ("who").
- Each document: "kind" and "setting" in English and Hungarian, lines with their meaning, and 3 or 4 multiple-choice questions in German (q, with en and hu), 3 options each and "a", the index of the right one; at least 10 questions in all, with the right answer in different positions.
- Use this chapter's grammar and some of its 40 words in the documents, but not the story's sentences.
- 5 dictation sentences of 5 to 14 words that use the chapter's grammar.`;

const REVIEW = `THIS IS A CHALLENGE-AND-REVIEW CHAPTER
- The story brings back characters and places from the whole level, and uses the grammar of every chapter of the level.
- At least 30 of the 40 words come from earlier chapters of the level (the ones learners most often forget); up to 10 are new.
- One review card per grammar group in the plan, then the challenge card: each card's text sums up the rules briefly, and its drill mixes them.
- Challenge: the translate sentences are longer (6 words or more) and combine two grammar points; the example answers of the writing tasks are 25 words longer; the connector tasks mix the whole level.`;

// Compact description of the file, in case the example chapter isn't attached
const FORMAT = `FILE FORMAT (follow chapters/ch21.js exactly; this is a summary)
Workbook.chapter({
  id:'chNN', n:NN, level:'B1' (or A1, A2, B2, C1), review:true only for the last chapter of a level (10, 20, 30, 40, 50), title:'German title',
  titles:{en,hu}, blurb:{en,hu}, names:['Names that keep their capital letter in Build'],
  pages:[[paragraphs of page 1],[paragraphs of page 2]],
  dict:{'Wort':['English','Hungarian']},
  vocab:[{name:{en,hu}, words:[{de:'der Koffer', en:'the suitcase', hu:'bőrönd', forms:[], ok:[], note:{en,hu}}, {de:'warten auf', en:'to wait for', hu:'várni vkire', c:'Akk', forms:['wartete']}]}],
  grammar:[{title:{en,hu}, targets:['forms in the story'], text:{en,hu}, table:[[header cells],[row cells]], examples:[{de,en,hu}], drill:[{en,hu,de:'Ich ___ müde.', a:'bin', ok:[], tip:{en,hu}}]}],
  dialogues:[{title:{en,hu}, lines:[{who:'Nora', de, en, hu}]}],
  sort:[{title:{en,hu}, buckets:['weil','deshalb'] or [{en,hu}], items:[['word', box number]]}],
  spot:[{de:'Ich warte für den Bus.', bad:'für', fix:'Ich warte auf den Bus.', en, hu, why:{en,hu}}],
  truefalse:[{de, ok:true or false, en, hu, why:{en,hu}}],
  pairs:[{en,hu, de:'eine Entscheidung ___', a:'treffen', tip:{en,hu}}], gaps:[{en,hu,de,a,ok,tip}],
  build:[{en,hu,de,ok,cap}],
  choose:[{de:'Ich bleibe hier, ___ es regnet.', options:['weil','deshalb','denn','trotzdem'], a:0, en, hu, why:{en,hu}}],
  connect:[{x:'Es regnet.', y:'Wir gehen raus.', use:'obwohl', de:'Wir gehen raus, obwohl es regnet.', ok:['Obwohl es regnet, gehen wir raus.'], en, hu}],
  translate:[{en,hu,de,ok,tip}], fromStory:[{en,hu,de}],
  talk:{de:'the question', en, hu, steps:[{name:{en,hu}, say:['Ich arbeite seit …','Dadurch …']}], words:['key words'], model:'example answer'},
  listening:[{kind:{en,hu}, setting:{en,hu}, lines:[{who:'Ansage', de, en, hu}], questions:[{q:'Wann … ?', en, hu, options:['…','…','…'], a:0}]}],
  dictation:[{de, en, hu}],
  write:[{task:{en,hu}, words:[six words from vocab, exactly as written there], model:'German example'}]
});`;

// The quality-assurance workflow. Every chapter goes through all of it.
const QA = n => `QUALITY ASSURANCE (do all of it, in this order, and fix everything before handing over)
1. Plan first: write down the grammar points, the checklist items above, the story outline (beginning, mystery, turning point, ending) and the 40 words. Check the words are new and the grammar is right for the level.
2. Write the chapter.
3. Content check: node tools/check.js chapters/ch${n}.js until it says OK.
4. Browser test: python3 tools/browser_test.py ch${n} until it says OK. It plays every tab with the right answers, checks both languages, the printed A4 pages, a phone screen, speaking, and the roadmap.
5. Level check: node tools/coverage.js still says every item is covered.
6. Read it as a teacher, slowly, sentence by sentence:
   - Is every German sentence correct and natural? Check the verb's place, cases and endings, commas before clauses, and which preposition the verb takes.
   - Do the English and the Hungarian sound natural, and does each mean exactly what the German says?
   - Does every gap, connector and spot-the-mistake have only one right answer, or are the other right answers in "ok"?
   - Would somebody really say the Talk phrases at work or at a table with friends?
   - Is the story fun to read, with a clear ending?
7. Look at the screenshots in tools/out/ (story, connect, talk, grammar in Hungarian, phone).
8. Report what you checked and anything you are unsure about.`;

const list = a => a.map(x => '- ' + x).join('\n');

/** n: chapter number; w: {idea, words, wishes, review}; built: {id: chapter data} found in the folder */
function chapter(n, w, built) {
  // Somebody may start at A1 or at B1 (start in levels.js), so only chapters from there on count as known
  const c = R().find(x => x.n === n), start = Math.max(...window.LEVELS.filter(l => l.start && l.chapters[0] <= n).map(l => l.chapters[0]));
  const before = R().filter(x => x.n < n && x.n >= start), beginner = c.level[0] === 'A', pad = String(n).padStart(2, '0'), plan = `shared/plan_${c.level.toLowerCase()}.js`;
  const learned = before.flatMap(b => built[b.id] ? built[b.id].vocab.flatMap(g => g.words.map(v => v.de)) : []);
  const missing = before.filter(b => !built[b.id]).map(b => b.n);
  const lv = LV(c.level), items = Object.values(SYL()).flat().filter(x => (c.covers || []).includes(x.id));
  return `Build chapter ${n} of my German workbook "Raus mit der Sprache!": offline HTML pages for levels A1 to C1, 10 chapters per level.

WHO IT IS FOR
${beginner ? `- ${c.level === 'A1' ? 'Beginners who start from zero' : 'People who have finished level A1'}. They want to speak from the first chapter: short sentences they can use the same day, said aloud, again and again. Go in small steps, repeat a lot, and explain without grammar jargon.`
    : "- I understand a lot of German but I can't speak it fluently. I need to translate into German, connect my sentences and say them aloud, again and again."}
- Everything the learner reads is in English and Hungarian ({en, hu}); the German is the same for both.
${beginner ? '- Everyday life comes first: people, food, home, the city, health, work.' : '- B2 and C1 lean towards work: explaining projects and processes, and answering in interviews.'}

WHAT I'M ATTACHING
- The project folder as a zip. Read README.md, shared/levels.js, ${plan}, chapters/${/B2|C1/.test(c.level) ? 'ch31.js' : 'ch21.js'} (the reference for the format and the quality${beginner ? '; its German is too difficult for this level' : ''}), tools/check.js and tools/browser_test.py first. If the zip is missing, ask me for it before you start.

THIS CHAPTER
- Files to make: chapters/ch${pad}.js (the content) and chapters/ch${pad}.html (a copy of ch21.html with the title and the last script line changed).
- Chapter ${n}, level ${c.level}${c.review ? ', challenge and review' : ''}: "${c.title}" (${c.titles.en}; ${c.titles.hu})
- Story language: ${lv.story}
- Listening: like the listening paper of the ${lv.exam}, ${lv.words[0]} to ${lv.words[1]} words per document
- Example answers: ${lv.talk[0]} to ${lv.talk[1]} words in Talk, ${lv.write[0]} to ${lv.write[1]} words in Write
- Theme and word field: ${c.theme.en}
- Grammar to teach, one rule card each:
${list(c.grammar.map(g => g.en))}
- Connectors to train: ${c.conn.join(', ')}
- ${beginner ? 'Verbs with an extra word' : 'Verbs with a fixed preposition'} to teach: ${c.vp.join(', ')}
- Level checklist items this chapter must cover (${plan}):
${list(items.map(x => `${x.id}: ${x.en}`))}
- Story idea: ${w.idea && w.idea.trim() || c.idea.en}
- Ideas for the sort games: ${c.sort}${w.words && w.words.trim() ? `\n- Words I want among the 40: ${w.words.trim()}` : ''}${w.wishes && w.wishes.trim() ? `\n- My extra wishes: ${w.wishes.trim()}` : ''}

WHAT CAME BEFORE
- Grammar already taught (use it freely, don't teach it again):
${before.length ? list(before.map(b => `Chapter ${b.n}: ${b.grammar.map(g => g.en).join('; ')}`)) : beginner ? '- Nothing yet: this is the very first chapter.' : '- Nothing yet in this part of the course: B1 starts with solid A2.'}
- Earlier stories, all about ${beginner ? 'Lili and the house of Frau Brandt in Regenfurt' : 'Nora'} (keep to them, don't repeat them):
${before.length ? list(before.map(b => `${b.title}: ${b.idea.en}`)) : `- None: ${beginner ? 'Lili' : 'Nora'}'s story begins here.`}${w.review !== false && learned.length ? `
- Words already learned. Reuse them in the story and exercises for review, but don't make them new words:
${learned.join(', ')}` : ''}${missing.length ? `
- Chapters ${missing.join(', ')} are not built yet; assume their grammar is known anyway.` : ''}

${RULES}
${c.review ? '\n' + REVIEW + '\n' : ''}
${FORMAT}

${QA(pad)}

Don't change anything in shared/ or tools/ unless it's impossible otherwise; if you do, tell me what and why, and run the browser test on every chapter afterwards. Give me the two new files to put into the chapters folder.`;
}

return { chapter, RULES, REVIEW, FORMAT, QA };
})();
