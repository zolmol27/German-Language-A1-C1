/* ==========================================================================
   Tests the parts of the site that need no browser:
       node tools/unit_test.js
     shared/answers.js   checking German answers, numbers, words in a text
   ========================================================================== */
const fs = require('fs'), path = require('path'), assert = require('assert');
global.DE = {};
(0, eval)(fs.readFileSync(path.join(__dirname, '..', 'shared', 'answers.js'), 'utf8'));
const A = DE.answers;
let n = 0, bad = 0;
const test = (name, got, want = true) => { n++; try { assert.deepStrictEqual(got, want); } catch (e) { bad++; console.log(`${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); } };
const s = (text, de, ok) => A.check(text, { de, ok }).s;

test('capitals and full stops', s('ich warte auf den bus', 'Ich warte auf den Bus.'), 'ok');
test('ss for ß', s('Ich weiss es nicht', 'Ich weiß es nicht.'), 'ok');
test('ue for ü', s('fuer dich', 'für dich'), 'near');
test('dots left out', s('fur dich', 'für dich'), 'near');
test('dots that matter', s('Ich konnte kommen', 'Ich könnte kommen.'), 'no');
test('dots that matter: hint', A.check('Ich konnte kommen', { de: 'Ich könnte kommen.' }).dots);
test('oe is fine where dots matter', s('Ich koennte kommen', 'Ich könnte kommen.'), 'near');
test('an ending is not a spelling', s('neu', 'neue'), 'no');
test('compound in two words', s('Projekt Leiter', 'Projektleiter'), 'near');
test('variants', s('Heute habe ich keine Zeit', 'Ich habe heute keine Zeit.', ['Heute habe ich keine Zeit.']), 'ok');
test('either and optional', A.expand('Ich [habe/hab] (heute) Zeit').length, 4);
test('order', A.check('weil ich habe Zeit', { de: 'weil ich Zeit habe' }).order);
test('missing words', A.check('Ich warte den Bus', { de: 'Ich warte auf den Bus' }).miss, 1);

[[0, 'null'], [1, 'eins'], [16, 'sechzehn'], [21, 'einundzwanzig'], [30, 'dreissig'], [101, 'einhunderteins'], [250, 'zweihundertfünfzig'], [2027, 'zweitausendsiebenundzwanzig'], [12000, 'zwölftausend']].forEach(([a, b]) => test('number ' + a, A.number(a), b));
test('spoken numbers', A.same('Ich arbeite seit 5 Jahren hier', 'Ich arbeite seit fünf Jahren hier.'));
test('spoken time', A.same('um 8:30 Uhr', 'um acht Uhr dreißig'));
test('spoken percent', A.same('20 % weniger', 'zwanzig Prozent weniger'));
test('das / dass', A.same('Ich glaube das er kommt', 'Ich glaube, dass er kommt.'));
test('spoken compound', A.same('der Projekt Plan', 'der Projektplan'));
test('different words', A.same('Ich warte auf dich', 'Ich warte für dich'), false);

const u = (de, en, text, more) => A.uses(Object.assign({ de, en }, more), text);
test('verb', u('kündigen', 'to resign', 'Sie kündigte am Montag.'));
test('verb participle', u('buchen', 'to book', 'Ich habe es gebucht.'));
test('verb with its partner', u('warten auf', 'to wait for', 'Wir warten seit Tagen darauf.'));
test('verb without its partner', u('warten auf', 'to wait for', 'Wir warten seit Tagen.'), false);
test('contraction', u('teilnehmen an', 'to take part in', 'Er nimmt am Kurs teil.', { sep: 'teil', forms: ['nimmt'] }));
test('reflexive', u('sich kümmern um', 'to take care of', 'Ich kümmere mich um alles.'));
test('separable apart', u('vorstellen', 'to introduce', 'Ich stelle dich gern vor.', { sep: 'vor' }));
test('separable together', u('vorstellen', 'to introduce', 'Ich habe ihn vorgestellt.', { sep: 'vor' }));
test('separable with zu', u('vorstellen', 'to introduce', 'Ich freue mich, ihn vorzustellen.', { sep: 'vor' }));
test('separable: only the stem', u('vorstellen', 'to introduce', 'Ich stelle es hin.', { sep: 'vor' }), false);
test('noun', u('die Besprechung', 'the meeting', 'Alle Besprechungen fallen aus.'));
test('noun, part of another word', u('der Rat', 'the advice', 'Das Rathaus ist alt.'), false);
test('two-part connector', u('zwar … aber', 'admittedly … but', 'Es ist zwar klein, aber hell.'));
test('two-part connector, wrong order', u('zwar … aber', 'admittedly … but', 'Aber es ist zwar klein.'), false);
test('noun and verb', u('eine Entscheidung treffen', 'to make a decision', 'Wir haben gestern eine wichtige Entscheidung getroffen.', { forms: [] }), false);
test('noun and verb, with form', u('eine Entscheidung treffen', 'to make a decision', 'Wir haben eine Entscheidung getroffen.', { forms: ['getroffen'] }));
test('noun and verb, without the noun', u('eine Entscheidung treffen', 'to make a decision', 'Wir haben uns getroffen.', { forms: ['getroffen'] }), false);
test('adjective with partner', u('verantwortlich für', 'responsible for', 'Dafür bin ich verantwortlich.'));
test('adjective with ending', u('zuverlässig', 'reliable', 'ein zuverlässiger Mensch'));
// Every page asks for the files of this version (tools/stamp.js)
test('version in every page', require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'stamp.js'), '--check']).status, 0);
console.log(bad ? `${bad} of ${n} failed` : `unit tests: OK (${n} checks)`);
process.exit(bad ? 1 : 0);
