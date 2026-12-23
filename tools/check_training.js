/* ==========================================================================
   Checks the lists of the speaking training (shared/train_*.js):
       node tools/check_training.js
   Every entry is complete in English and Hungarian, every German sentence uses
   what it is meant to train and marks it with *…*, nothing appears twice, the
   wrong options of the drills are different from the right one, and the polite
   form is marked in both languages.
   ========================================================================== */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
global.window = global; global.DE = {};
for (const f of ['answers', 'levels', 'train_verbs', 'train_nouns', 'train_connectors', 'train_talks']) (0, eval)(fs.readFileSync(path.join(ROOT, 'shared', f + '.js'), 'utf8'));
const { norm, words, partner, uses, expand } = DE.answers, levels = LEVELS.map(l => l.id);
let bad = 0, n = 0;
const need = (ok, msg) => { n++; if (!ok) { bad++; console.log('  - ' + msg); } };
const plain = s => s.replace(/\*/g, ''), marks = s => [...s.matchAll(/\*([^*]+)\*/g)].map(m => m[1]).join(' ');
const seen = new Set(), once = (x, what) => { need(!seen.has(norm(x)), `${what}: "${x}" appears twice`); seen.add(norm(x)); };
const POLITE = /(?<=[^.!?„] )(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/;

function sentence(s, name) {
  const [en, hu, de, ok] = s;
  need(en && hu && de, `${name}: a sentence needs English, Hungarian and German`);
  need(/[.!?]$/.test(plain(de)) && /^[\p{Lu}…]/u.test(plain(de)), `${name}: "${de}" needs a capital letter and a full stop`);
  need((de.match(/\*/g) || []).length % 2 === 0 && marks(de), `${name}: "${de}" needs *marks*`);
  need(words(de).length <= 16, `${name}: "${de}" is too long to say in ten seconds`);
  once(plain(de), name);
  need(!/\*/.test((ok || []).join('')), `${name}: no *marks* in other answers`);
  (ok || []).flatMap(expand).forEach(x => need(norm(x) !== norm(plain(de)), `${name}: "${x}" is the same as the main answer`));
  if (POLITE.test(de) && /\byou|your\b/i.test(en)) need(/\(polite/.test(en) && /magázva|Ön|kérem|Miért pályázza|Hogyan kezeli|Mire hivatkozik|Mire következtet/i.test(hu), `${name}: mark the polite form in "${en}" and "${hu}"`);
  need(!/^(He|His) /.test(en) || /\(férfi\)/.test(hu), `${name}: add (férfi) to "${hu}"`);
  need(!/^(She|Her) /.test(en) || /\(nő\)/.test(hu), `${name}: add (nő) to "${hu}"`);
}
for (const [v, k, en, hu, l, list] of TRAIN.verbs) {
  need(/^[AD]$/.test(k) && en && hu && levels.includes(l), `${v}: case, meaning or level`); once(v, 'verbs');
  need(list.length === 2, `${v}: needs two sentences`);
  const p = v.split(' ').pop();
  list.forEach(s => {
    sentence(s, v);
    need(partner(p).some(x => words(marks(s[2])).includes(norm(x))) || p === 'zwischen' || /voneinander|miteinander/.test(s[2]), `${v}: "${s[2]}" does not mark "${p}"`);
    (s[3] || []).flatMap(expand).forEach(x => need(partner(p).concat(v === 'sich bewerben um' ? ['auf'] : v === 'einladen zu' ? ['auf'] : []).some(y => words(x).includes(norm(y))), `${v}: "${x}" has no "${p}"`));
  });
}
for (const [v, en, hu, l, verb, no, s] of TRAIN.nouns) {
  need(en && hu && levels.includes(l), `${v}: meaning or level`); once(v, 'nouns'); sentence(s, v);
  need(v.split(' ').includes(verb), `${v}: "${verb}" is not in it`);
  need(no.length === 3 && new Set(no.concat(verb)).size === 4, `${v}: needs three different wrong verbs`);
}
for (const [v, order, means, en, hu, l, s] of TRAIN.connectors) {
  need(TRAIN.orders[order] && TRAIN.meanings[means] && en && hu && levels.includes(l), `${v}: word order, meaning or level`); once(v, 'connectors'); sentence(s, v);
  need(uses({ de: v, en: '' }, plain(s[2])), `${v}: "${s[2]}" does not use it`);
}
TRAIN.fits.forEach((q, i) => {
  const name = `fits ${i + 1}`; once(q.de, name);
  need(q.de.split('___').length === 2 && q.o.length === 4 && new Set(q.o).size === 4 && q.o[q.a], `${name}: one gap, four options, the right index`);
  need(q.en && q.hu && q.why.en && q.why.hu && !/\.$/.test(q.why.en + q.why.hu) && levels.includes(q.l), `${name}: meaning, why (without a full stop) or level`);
});
TRAIN.ways.forEach((q, i) => {
  need(q.x && q.y && q.en && q.hu && q.w.length >= 3 && levels.includes(q.l), `ways ${i + 1}: incomplete`);
  q.w.forEach(([u, de]) => { need(uses({ de: u, en: '' }, plain(de)) || u === 'zuerst … dann', `ways ${i + 1}: "${de}" does not use "${u}"`); need(marks(de), `ways ${i + 1}: "${de}" needs *marks*`); });
});
const ids = new Set();
TRAIN.talks.forEach(k => {
  need(!ids.has(k.id), `talk ${k.id}: twice`); ids.add(k.id);
  need(k.de && k.en && k.hu && levels.includes(k.l) && k.steps.length >= 3 && k.steps.length <= 5 && k.words.length >= 6, `talk ${k.id}: incomplete`);
  k.steps.forEach(x => need(x.name.en && x.name.hu && x.say.length, `talk ${k.id}: step "${x.name.en}"`));
  const m = words(k.model).length; need(m >= 90 && m <= 160, `talk ${k.id}: the example has ${m} words (use 90 to 160)`);
});
console.log(bad ? `training lists: ${bad} problem(s)` : `training lists: OK (${TRAIN.verbs.length} verbs, ${TRAIN.nouns.length} noun + verb, ${TRAIN.connectors.length} connectors, ${TRAIN.talks.length} questions; ${n} checks)`);
process.exit(bad ? 1 : 0);
