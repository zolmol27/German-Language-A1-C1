/* ==========================================================================
   Content check for a chapter file. Run it after writing or changing one:

       node tools/check.js chapters/ch22.js        one chapter
       node tools/check.js all                     every chapter in the folder

   It checks the data against the rules in shared/prompts.js: completeness in
   English and Hungarian, story length, grammar actually used in the story,
   words recycled from earlier chapters, no repeated sentences, gender marks,
   and the size of every exercise. It prints every problem and ends with "OK"
   when there are none. Needs Node.js only.

   The browser test (tools/browser_test.py) then plays the chapter for real.
   ========================================================================== */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* ---------- loading ---------- */
const { ROADMAP, LEVELS } = require('./plan.js');
function load(file) {
  let c = null;
  global.Workbook = { chapter(x) { c = x; } };
  eval(fs.readFileSync(file, 'utf8'));
  return c;
}
const chapterFiles = () => fs.readdirSync(path.join(ROOT, 'chapters')).filter(f => /^ch\d\d\.js$/.test(f)).sort().map(f => path.join(ROOT, 'chapters', f));

/* ---------- the same text rules as the site ---------- */
global.DE = {};
for (const f of ['answers.js', 'words_base.js']) (0, eval)(fs.readFileSync(path.join(ROOT, 'shared', f), 'utf8'));
const { norm, strip, uses, partner } = DE.answers, BASE = DE.BASE;
const core = w => strip(w.de);
const PREP = new Set('an auf aus bei durch für gegen in mit nach über um von vor zu zwischen unter'.split(' '));
const words = s => s.split(/\s+/).filter(x => /[\p{L}\d]/u.test(x)).length;
const plainText = p => p.replace(/\[([^|\]]+)\|[^\]]*\]/g, '$1');
const used = (V, word, text) => uses(V.find(v => norm(v.de) === norm(word)) || { de: word }, text);
const LABELS = (0, eval)('(' + fs.readFileSync(path.join(ROOT, 'shared/workbook.js'), 'utf8').match(/const LABELS = (\{[\s\S]*?\n\});/)[1] + ')');
const ENGLISH = /\b(the|a|time|verb|who|whom|when|what|yes|no|many|short|ending|one|two|first|second|2nd|place|with|but|then|rest|how|where|true|both|reason|words?|example|question|answer|German|English|not|and|or|to|for|of|is|it|you|he|she|polite|person|people|things?|past|same|only|next|last|start|noun|pronoun|adjective|participle|now|ago|direct|indirect|formal|separable|connector|upright|flat|name|from|home|your|singular|plural|year|news|story|earlier|imagined|real|nothing|changes|happens|somebody|still|too|say|before|after)\b(?![äöüß])/;
const HUNGARIAN = /[őűáéíóú]|\b(egy|nem|igen|van|vagy|neki)\b/i;
const POLITE = /(?!^)(?<![.!?„] )\b(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/;   // not at the start of a sentence, where it can mean "she"

function checkChapter(file) {
  const C = load(file), problems = [], warn = m => problems.push(m);
  if (!C) return [`${path.basename(file)}: the file does not call Workbook.chapter({...}).`];
  const plan = ROADMAP.find(r => r.id === C.id), LV = LEVELS.find(l => l.id === C.level) || LEVELS[LEVELS.length - 1];
  const both = (v, where) => { if (!v || typeof v !== 'object' || !v.en || !v.hu) warn(`${where}: needs {en, hu}`); };
  const pair = (q, where) => { if (!q.en || !q.hu) warn(`${where}: needs "en" and "hu"`); if (!q.de) warn(`${where}: needs "de"`); };

  /* 1. Identity and plan */
  ['id', 'n', 'level', 'title'].forEach(k => { if (C[k] == null) warn(`missing "${k}"`); });
  if (C.id !== path.basename(file, '.js')) warn(`id "${C.id}" should match the file name ${path.basename(file)}`);
  if (!plan) warn(`${C.id} is not in the plan (shared/plan_*.js)`);
  else {
    if (plan.n !== C.n || plan.level !== C.level) warn(`n and level must match the plan (${plan.n}, ${plan.level})`);
    if (!!plan.review !== !!C.review) warn(`review must be ${!!plan.review} as in the plan`);
    if ((C.grammar || []).length < plan.grammar.length) warn(`grammar: ${(C.grammar || []).length} cards, but the plan lists ${plan.grammar.length} grammar points (one card each)`);
  }
  both(C.titles, 'titles'); both(C.blurb, 'blurb');
  if (!fs.existsSync(file.replace(/\.js$/, '.html'))) warn(`${path.basename(file, '.js')}.html is missing`);

  /* 2. Story: two full pages, every word translated */
  if (!Array.isArray(C.pages) || C.pages.length !== 2) warn('pages: needs exactly 2 pages');
  const tokens = new Set(), phrases = new Set(), seenKeys = new Set(); let text = '';
  (C.pages || []).forEach((pg, i) => {
    let n = 0;
    pg.forEach((p, j) => {
      for (const m of p.matchAll(/\[([^\]]*)\]/g)) {
        const x = m[1].split('|');
        if (x.length !== 3 || x.some(s => !s.trim())) warn(`page ${i + 1}, paragraph ${j + 1}: [${m[1]}] needs three parts [German|English|Hungarian]`);
        else phrases.add(norm(x[0]));
      }
      const plain = plainText(p);
      text += ' ' + plain; n += words(plain);
      if (/["«»]/.test(plain)) warn(`page ${i + 1}, paragraph ${j + 1}: write speech in „…“`);
      for (const m of p.replace(/\[[^\]]*\]/g, ' ').matchAll(/[\p{L}\d]+(?:['-][\p{L}\d]+)*/gu)) {
        const w = m[0], l = w.toLowerCase(); tokens.add(norm(w));
        const k = C.dict[w] ? w : C.dict[l] ? l : ''; if (k) seenKeys.add(k);
        const d = k ? C.dict[k] : BASE[w] || BASE[l];
        if (!d) warn(`dict: "${w}" (page ${i + 1}) has no translation`);
        else if (!Array.isArray(d) || d.length !== 2 || !d[0] || !d[1]) warn(`dict: "${w}" needs ["English","Hungarian"]`);
      }
    });
    if (n < 240 || n > 400) warn(`page ${i + 1}: ${n} words (needs 240 to 400; the browser test then checks that it fills one A4 page)`);
  });
  for (const k in C.dict) if (!seenKeys.has(k)) warn(`dict: "${k}" is not in the story (remove it)`);
  if (!/„[^“]+“/.test(text)) warn('story: needs some dialogue in „…“');
  const T = ' ' + norm(text) + ' ';
  const inStory = f => T.includes(' ' + norm(f) + ' ') || phrases.has(norm(f)) || uses({ de: f, en: '' }, text) && /…/.test(f);

  /* 3. The 40 words */
  const V = (C.vocab || []).flatMap(g => { both(g.name, 'vocab group name'); return g.words || []; });
  if (V.length !== 40) warn(`vocab: ${V.length} words (should be 40, in 5 groups of 8)`);
  const seen = { en: {}, hu: {} };
  V.forEach(w => {
    pair(w, `vocab "${w.de}"`);
    ['en', 'hu'].forEach(l => { if (seen[l][w[l]]) warn(`vocab: "${w[l]}" is used twice`); seen[l][w[l]] = 1; });
    if (w.note) both(w.note, `vocab "${w.de}" note`);
    if (!(/…/.test(w.de) ? uses(w, text) : [core(w), ...(w.forms || [])].some(inStory))) warn(`vocab "${w.de}": not found in the story (use it, or list its story form in "forms")`);
  });

  // The verbs with an extra word: those with a preposition need the case it takes
  const VP = V.filter(w => w.c), needsCase = plan && !C.review ? plan.vp.filter(x => PREP.has(x.split(' ').pop())).length : 0;
  if (VP.length < needsCase) warn(`vocab: ${VP.length} words with a fixed preposition (the plan has ${needsCase}; give the case in "c")`);
  VP.forEach(w => {
    if (!/^(Akk|Dat)$/.test(w.c)) warn(`vocab "${w.de}": "c" must be "Akk" or "Dat"`);
    const p = norm(w.de).split(' ').pop();
    if (!partner(p).some(x => T.includes(' ' + norm(x) + ' '))) warn(`vocab "${w.de}": the story never uses "${p}"`);
  });
  if (plan && !C.review) plan.vp.forEach(x => { if (!V.some(w => norm(w.de) === norm(x))) warn(`vocab: the plan's verb "${x}" is missing`); });
  V.forEach(w => { if (/^[A-ZÄÖÜ]/.test(w.de) && !/^to /.test(w.en)) warn(`vocab "${w.de}": a noun needs its article`); });

  /* 4. Recycling and new words, compared with earlier chapters in the folder */
  // (only from the level where a learner may have started: A1 or B1, see levels.js)
  const start = Math.max(1, ...LEVELS.filter(l => l.start && l.chapters[0] <= C.n).map(l => l.chapters[0]));
  const earlier = chapterFiles().map(load).filter(e => e && e.n < C.n && e.n >= start), planned = new Set(plan ? plan.vp.map(norm) : []);
  const old = new Map();   // word → chapter
  earlier.forEach(e => e.vocab.flatMap(g => g.words).forEach(w => old.set(norm(w.de), e.n)));
  if (earlier.length) {
    const reused = earlier.flatMap(e => e.vocab.flatMap(g => g.words)).filter(w => [core(w), ...(w.forms || [])].some(inStory));
    const need = Math.min(C.review ? 60 : 10, earlier.length * 3);
    if (reused.length < need) warn(`recycling: the story reuses ${reused.length} words from earlier chapters (needs ${need} or more)`);
    if (C.review) {
      const fromBefore = V.filter(w => old.has(norm(w.de))).length;
      if (fromBefore < 30) warn(`review chapter: only ${fromBefore} of the 40 words come from earlier chapters (needs 30 or more)`);
    } else V.forEach(w => { if (old.has(norm(w.de)) && !planned.has(norm(w.de))) warn(`vocab "${w.de}" was already taught in chapter ${old.get(norm(w.de))}; choose a new word`); });
  }

  /* 5. Grammar cards: rule, table, examples, drill, and each rule used in the story */
  const G = C.grammar || [];
  G.forEach((g, i) => (g.table || []).forEach(r => {
    r.forEach(c => { if (typeof c === 'string' && (ENGLISH.test(c.replace(/\*[^*]*\*/g, '')) || HUNGARIAN.test(c)) && !Object.hasOwn(LABELS, c)) warn(`grammar ${i + 1}: the table label "${c}" is in one language only (write {en, hu}, or add it to LABELS in shared/workbook.js)`); });
  }));
  G.forEach((g, i) => {
    both(g.title, `grammar ${i + 1} title`); both(g.text, `grammar ${i + 1} text`);
    if (!Array.isArray(g.table) || g.table.length < 3) warn(`grammar ${i + 1}: needs a table of at least 2 rows`);
    if ((g.examples || []).length < 3) warn(`grammar ${i + 1}: needs 3 or 4 examples`);
    (g.examples || []).forEach((e, j) => pair(e, `grammar ${i + 1} example ${j + 1}`));
    if ((g.drill || []).length !== 5) warn(`grammar ${i + 1}: needs a drill of 5 items`);
    if (!Array.isArray(g.targets) || g.targets.length < 3) warn(`grammar ${i + 1}: needs "targets", at least 3 forms of this rule that appear in the story`);
    else g.targets.forEach(f => { if (!inStory(f)) warn(`grammar ${i + 1}: target "${f}" is not in the story`); });
  });

  /* 6. Exercises: size, completeness, gaps, no repeats */
  const counts = { pairs: 10, gaps: 12, build: 10, choose: 8, connect: 8, translate: 12, fromStory: 6, write: 3, spot: 8, truefalse: 8 };
  for (const k in counts) if ((C[k] || []).length !== counts[k]) warn(`${k}: ${(C[k] || []).length} items (should be ${counts[k]})`);
  const drills = G.flatMap(g => g.drill || []);
  [['drill', drills], ['pairs', C.pairs || []], ['gaps', C.gaps || []]].forEach(([k, list]) => list.forEach((q, i) => {
    pair(q, `${k} ${i + 1}`);
    if ((q.de || '').split('___').length !== 2) warn(`${k} ${i + 1}: "de" needs exactly one ___`);
    if (!q.a) warn(`${k} ${i + 1}: needs "a" (the answer)`);
    if (q.tip) both(q.tip, `${k} ${i + 1} tip`);
  }));
  ['build', 'translate', 'fromStory'].forEach(k => (C[k] || []).forEach((q, i) => { pair(q, `${k} ${i + 1}`); if (q.tip) both(q.tip, `${k} ${i + 1} tip`); }));
  (C.build || []).forEach((q, i) => {
    const w = q.de.replace(/[.,!?;:„“]/g, '').trim().split(/\s+/), first = w[0], low = first.toLowerCase();
    if (w.length < 5 || w.length > 12) warn(`build ${i + 1}: ${w.length} words (use 5 to 12)`);
    // tiles start in lower case; a noun, a name or the polite Sie must keep its capital
    if (!q.cap && !(C.names || []).includes(first) && !BASE[low] && !C.dict[low]) warn(`build ${i + 1}: is "${first}" a noun? Then add cap:true (or put it in names)`);
    if (new Set(DE.answers.list(q).map(a => [...norm(a).split(' ')].sort().join(' '))).size > 1) warn(`build ${i + 1}: every order in "ok" must use the same words`);
  });
  // Connectors: which one fits, and two sentences made into one
  const spots = [0, 0, 0, 0];
  (C.choose || []).forEach((q, i) => {
    const name = `choose ${i + 1}`; pair(q, name);
    if ((q.de || '').split('___').length !== 2) warn(`${name}: "de" needs exactly one ___`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options.map(norm)).size !== 4) warn(`${name}: needs 4 different options`);
    if (!(q.a >= 0 && q.a < 4)) warn(`${name}: "a" must be the index (0 to 3) of the right option`); else spots[q.a]++;
    if (q.why) both(q.why, `${name} why`); else warn(`${name}: needs "why"`);
  });
  (C.connect || []).forEach((q, i) => {
    const name = `connect ${i + 1}`; pair(q, name);
    if (!q.x || !q.y || !q.use) warn(`${name}: needs the two sentences "x" and "y" and the connector "use"`);
    else DE.answers.list(q).forEach(a => { if (!uses({ de: q.use, en: '' }, a)) warn(`${name}: "${a}" does not use "${q.use}"`); });
  });
  // Talk: a question, a plan with phrases, key words and an example answer
  const K = C.talk || {}; pair(K, 'talk');
  if (!(K.steps || []).length || K.steps.length < 3 || K.steps.length > 5) warn('talk: needs 3 to 5 steps');
  (K.steps || []).forEach((x, i) => { both(x.name, `talk step ${i + 1}`); if (!(x.say || []).length || x.say.length > 4) warn(`talk step ${i + 1}: needs 1 to 4 phrases`); });
  if ((K.words || []).length < 6 || K.words.length > 12) warn('talk: needs 6 to 12 key words');
  const nm = words(K.model || ''); [talkMin, talkMax] = LV.talk; if (nm < talkMin || nm > talkMax) warn(`talk: the example answer has ${nm} words (use ${talkMin} to ${talkMax})`);
  (C.fromStory || []).forEach((q, i) => { if (!T.includes(' ' + norm(q.de) + ' ')) warn(`fromStory ${i + 1}: "${q.de}" is not word for word in the story`); });
  if (C.review) (C.translate || []).forEach((q, i) => { if (words(q.de) < 6) warn(`translate ${i + 1}: challenge sentences need 6 words or more`); });
  // the same German sentence twice across exercises
  const all = [...drills.map(q => q.de.replace('___', q.a)), ...(C.gaps || []).map(q => q.de.replace('___', q.a)), ...(C.build || []).map(q => q.de), ...(C.translate || []).map(q => q.de), ...(C.fromStory || []).map(q => q.de), ...(C.connect || []).map(q => q.de), ...(C.dictation || []).map(q => q.de)];
  const dup = all.map(norm).filter((x, i, a) => a.indexOf(x) !== i);
  [...new Set(dup)].forEach(d => warn(`the sentence "${d}" is used twice in the exercises`));
  // Hungarian has no he/she: mark it where the learner writes the subject
  // "you" can be du, ihr or Sie: the polite one is marked in both languages
  [...(C.translate || []), ...(C.fromStory || []), ...(C.connect || [])].forEach(q => {
    const f = q.de || '', other = re => (q.ok || []).some(o => re.test(o));
    if (/^(She|Her) /.test(q.en) && /^(Sie|Ihr) /.test(f) && !/\(nő\)/.test(q.hu || '') && !other(/^(Er|Sein) /)) warn(`"${q.hu}": add (nő), the German starts with "${f.split(' ')[0]}"`);
    if (/^(He|His) /.test(q.en) && /^(Er|Sein) /.test(f) && !/\(férfi\)|\(fiú\)/.test(q.hu || '') && !other(/^(Sie|Ihr) /)) warn(`"${q.hu}": add (férfi)`);
    if (/\b(you|your)\b/i.test(q.en) && POLITE.test(f)) {
      if (!/\(polite/.test(q.en)) warn(`"${q.en}": add (polite)`);
      if (!/magázva|(^|[^\p{L}])Ön/u.test(q.hu || '')) warn(`"${q.hu}": mark the polite form with (magázva) or Ön`);
    }
  });

  /* 7. Games */
  if ((C.sort || []).length < 2) warn('sort: needs 2 games');
  (C.sort || []).forEach((g, i) => {
    both(g.title, `sort ${i + 1} title`);
    if (g.items.length < 8 || g.items.length > 12) warn(`sort ${i + 1}: ${g.items.length} items (use 8 to 12)`);
    g.items.forEach(([w, b]) => { if (!(b >= 0 && b < g.buckets.length)) warn(`sort ${i + 1}: "${w}" points to a box that doesn't exist`); });
  });
  (C.spot || []).forEach((q, i) => {
    const n = q.de.split(' ').filter(x => norm(x) === norm(q.bad)).length;
    if (n !== 1) warn(`spot ${i + 1}: the wrong word "${q.bad}" must appear exactly once (found ${n})`);
    if (!q.fix || norm(q.fix) === norm(q.de)) warn(`spot ${i + 1}: "fix" must be the corrected sentence`);
    pair(q, `spot ${i + 1}`); if (q.why) both(q.why, `spot ${i + 1} why`); else warn(`spot ${i + 1}: needs "why"`);
  });
  const tf = C.truefalse || [], yes = tf.filter(q => q.ok === true).length;
  tf.forEach((q, i) => { if (typeof q.ok !== 'boolean') warn(`truefalse ${i + 1}: "ok" must be true or false`); pair(q, `truefalse ${i + 1}`); if (!q.ok && !q.why) warn(`truefalse ${i + 1}: a false statement needs "why"`); });
  if (tf.length && (yes < 3 || yes > 5)) warn(`truefalse: ${yes} true and ${tf.length - yes} false (mix them, 3 to 5 of each)`);
  const D = C.dialogues || [];
  if (D.length < 1 || D.length > 2) warn('dialogues: needs 1 or 2 dialogues');
  D.forEach((d, i) => { both(d.title, `dialogue ${i + 1} title`); if (d.lines.length < 5 || d.lines.length > 8) warn(`dialogue ${i + 1}: ${d.lines.length} lines (use 5 to 8)`); d.lines.forEach((l, j) => pair(l, `dialogue ${i + 1} line ${j + 1}`)); });

  /* 8b. Listening: exam-style documents and a dictation */
  const LD = C.listening || [], DT = C.dictation || [];
  const level = LEVELS.find(l => l.id === C.level) || {}, [least, most] = level.words || [0, Infinity];
  if (level.exam) {
    if (LD.length < 3 || LD.length > 4) warn(`listening: ${LD.length} documents (needs 3 or 4)`);
    if (new Set(LD.map(d => d.kind && d.kind.en)).size < Math.min(3, LD.length)) warn('listening: use different kinds of document (announcement, voicemail, conversation, radio …)');
    if (DT.length !== 5) warn(`dictation: ${DT.length} sentences (should be 5)`);
  }
  let nq = 0; const at = [0, 0, 0];
  LD.forEach((d, i) => {
    const name = `listening ${i + 1}`;
    both(d.kind, `${name} kind`); both(d.setting, `${name} setting`);
    if (!(d.lines || []).length) return warn(`${name}: no lines`);
    d.lines.forEach((l, j) => pair(l, `${name} line ${j + 1}`));
    const text = d.lines.map(l => l.de).join(' '), n = words(text);
    if (n < least || n > most) warn(`${name}: ${n} words (${level.exam} documents are about ${least} to ${most} words)`);
    if (!V.some(w => used(V, w.de, text))) warn(`${name}: uses none of this chapter's 40 words`);
    if ((d.questions || []).length < 3 || d.questions.length > 4) warn(`${name}: ${(d.questions || []).length} questions (use 3 or 4)`);
    (d.questions || []).forEach((q, j) => {
      nq++;
      if (!q.q || !/\?$/.test(q.q.trim())) warn(`${name} question ${j + 1}: "q" must be a question in German ending with ?`);
      if (!q.en || !q.hu) warn(`${name} question ${j + 1}: needs the question's meaning in "en" and "hu"`);
      if (!Array.isArray(q.options) || q.options.length !== 3) warn(`${name} question ${j + 1}: needs 3 options`);
      else if (new Set(q.options.map(norm)).size !== 3) warn(`${name} question ${j + 1}: two options are the same`);
      if (!(q.a >= 0 && q.a < (q.options || []).length)) warn(`${name} question ${j + 1}: "a" must be the index (0, 1 or 2) of the right option`);
      else at[q.a]++;
    });
  });
  if (nq && nq < 10) warn(`listening: only ${nq} questions (want 10 or more)`);
  if (nq && Math.max(...at) > nq * .5) warn(`listening: the right answer is in the same place too often (${at.join(' / ')}); mix the positions`);
  DT.forEach((q, i) => { pair(q, `dictation ${i + 1}`); const n = words(q.de); if (n < 5 || n > 14) warn(`dictation ${i + 1}: ${n} words (use 5 to 14)`); });

  /* 8. Writing tasks */
  (C.write || []).forEach((w, i) => {
    both(w.task, `write ${i + 1} task`);
    if (w.words.length !== 6) warn(`write ${i + 1}: needs 6 words`);
    const n = words(w.model || ''), min = LV.write[0] + (C.review ? 25 : 0), max = LV.write[1] + (C.review ? 30 : 0);
    if (n < min || n > max) warn(`write ${i + 1}: the example has ${n} words (use ${min} to ${max})`);
    w.words.forEach(x => { if (!V.some(v => norm(v.de) === norm(x))) warn(`write ${i + 1}: "${x}" is not in vocab`); else if (!used(V, x, w.model)) warn(`write ${i + 1}: the example does not use "${x}"`); });
  });

  /* 9. Crossword */
  const single = V.filter(w => /^\p{L}{3,11}$/u.test(core(w))).length;
  if (single < 12) warn(`crossword: only ${single} single words of 3 to 11 letters (want 12 or more)`);
  return problems;
}

/* ---------- run ---------- */
const arg = process.argv[2];
if (!arg) { console.log('Usage: node tools/check.js chapters/chNN.js   or   node tools/check.js all'); process.exit(1); }
const files = arg === 'all' ? chapterFiles() : [path.resolve(arg)];
let bad = 0;
for (const f of files) {
  const p = checkChapter(f), name = path.basename(f);
  if (p.length) { bad++; console.log(`${name}: ${p.length} problem(s)\n` + p.map(x => '  - ' + x).join('\n')); }
  else console.log(`${name}: OK`);
}
process.exit(bad ? 1 : 0);
