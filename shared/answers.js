/* ==========================================================================
   Checking German answers: DE.answers. Pure functions, no page needed, so the
   chapter pages, the speaking training and tools/check.js share one set of rules.

     norm(text)          no capitals, punctuation or extra spaces; ß becomes ss
     expand(pattern)     [a/b] means either, (a) means optional
     list(item)          every accepted answer of an exercise item
     check(text, item)   {s:'ok'} right
                         {s:'near', near}  right, but the spelling differs (ue for ü,
                                           dots left out, a compound in two words)
                         {s:'no', a, hit, miss, order, dots}  wrong: the learner's words,
                                           which are right, how many are missing; order:
                                           right words in another order; dots: only the
                                           dots are wrong and they matter (konnte/könnte)
     same(spoken, answer)   do they sound the same? For speech to text
     uses(word, text)       does a text use this vocabulary word in any normal form?

   Tests: tools/unit_test.js
   ========================================================================== */
DE.answers = (function () {
'use strict';
const norm = s => String(s == null ? '' : s).normalize('NFC').toLowerCase()
  .replace(/ß/g, 'ss').replace(/[’‘`´]/g, "'")
  .replace(/[.,!?;:„“”"»«‚‹›…()*]/g, ' ').replace(/[-‐–—/]/g, ' ')
  .replace(/\s+/g, ' ').trim();
/** ä → a: for people without the dots on their keyboard. */
const bare = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
/** ä → ae: the official way to write German without umlauts. */
const wide = s => String(s).normalize('NFC').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const joined = s => s.replace(/ /g, '');
const words = s => norm(s).split(' ').filter(Boolean);

function expand(pattern) {
  const m = pattern.match(/\(([^()]*)\)|\[([^\[\]]*)\]/);
  if (!m) return [pattern.replace(/\s+/g, ' ').trim()];
  const options = m[1] != null ? [m[1], ''] : m[2].split('/');
  return options.flatMap(x => expand(pattern.slice(0, m.index) + x + pattern.slice(m.index + m[0].length)));
}
const list = q => [q.a || q.de, ...(q.ok || []).flatMap(expand)];

/** Longest common run of words, to underline only the words that are wrong. */
function lcs(a, b) {
  const g = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) g[i][j] = a[i - 1] === b[j - 1] ? g[i - 1][j - 1] + 1 : Math.max(g[i - 1][j], g[i][j - 1]);
  const hit = new Set(); let i = a.length, j = b.length;
  while (i && j) { if (a[i - 1] === b[j - 1]) { hit.add(i - 1); i--; j--; } else if (g[i - 1][j] >= g[i][j - 1]) i--; else j--; }
  return { n: g[a.length][b.length], hit };
}

// Words where the dots change the meaning: konnte (could, was able to) / könnte (could, would be able to)
const DOTS = /^(konnt|musst|durft|mocht|wurd|hatt|war|kam|gab|ging|fand|schon|forder|zahl|druck|nutz|mutter|vater|bruder|tochter)/;
const dotsMatter = (a, b) => { const x = words(a), y = words(b); return x.some((w, i) => w !== y[i] && DOTS.test(bare(w))); };

function check(value, q) {
  const all = list(q), n = norm(value);
  if (all.some(a => norm(a) === n)) return { s: 'ok' };
  let near = all.find(a => wide(norm(a)) === wide(n));
  if (near) return { s: 'near', near };
  near = all.find(a => bare(norm(a)) === bare(n));
  if (near && !dotsMatter(value, near)) return { s: 'near', near };
  const dots = !!near, one = all.find(a => joined(norm(a)) === joined(n));
  if (one) return { s: 'near', near: one };
  const a = words(value); let best = null;
  for (const x of all) { const b = words(x), r = lcs(a, b); if (!best || r.n - b.length / 99 > best.n - best.len / 99) best = Object.assign(r, { len: b.length }); }
  const bag = s => [...words(s)].sort().join(' '), order = a.length > 1 && all.some(x => bag(x) === bag(value));
  return { s: 'no', a, hit: best.hit, miss: best.len - best.n, order, dots };
}

/* ---------- speech: what sounds the same counts as the same ---------- */
const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreissig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
/** 21 → einundzwanzig; up to 999 999. */
function number(n) {
  const one = x => x === 1 ? 'ein' : ONES[x];
  if (n < 20) return ONES[n];
  if (n < 100) return (n % 10 ? one(n % 10) + 'und' : '') + TENS[n / 10 | 0];
  if (n < 1000) return one(n / 100 | 0) + 'hundert' + (n % 100 ? number(n % 100) : '');
  if (n < 1000000) return (n < 2000 ? 'ein' : number(n / 1000 | 0)) + 'tausend' + (n % 1000 ? number(n % 1000) : '');
  return String(n);
}
const ALIKE = { dass: 'das', seid: 'seit', tod: 'tot', mann: 'man', stadt: 'statt', wieder: 'wider', eintausend: 'tausend', einhundert: 'hundert', ok: 'okay' };
function sound(s) {
  const spelled = String(s).replace(/(\d)[.\u00a0 ](?=\d{3}\b)/g, '$1').replace(/(\d+)[:.](\d\d)( Uhr)?/g, (m, h, min) => h + ' Uhr ' + (+min || '')).replace(/%/g, ' Prozent').replace(/€/g, ' Euro')
    .replace(/(\d),(\d)/g, '$1 Komma $2').replace(/\d+/g, n => number(+n));
  return joined(words(spelled).map(w => ALIKE[w] || w).join(' '));
}
const same = (spoken, answer) => sound(spoken) === sound(answer);

/* ---------- does a text use a vocabulary word? ---------- */
const JOINS = { an: ['am', 'ans'], in: ['im', 'ins'], bei: ['beim'], von: ['vom'], zu: ['zum', 'zur'], auf: ['aufs'], für: ['fürs'], um: ['ums'], über: ['übers'], vor: ['vorm'], durch: ['durchs'] };
const PREPS = new Set(['an', 'auf', 'aus', 'bei', 'durch', 'für', 'gegen', 'in', 'mit', 'nach', 'über', 'um', 'unter', 'von', 'vor', 'zu', 'zwischen', 'als', 'gegenüber']);
/** Every way a fixed preposition can appear: auf, aufs, darauf, worauf. */
function partner(p) { const r = /^[aeiouäöü]/.test(p) ? 'r' : ''; return [p, 'da' + r + p, 'wo' + r + p, ...(JOINS[p] || [])]; }
const strip = de => de.replace(/^(der|die|das|ein|eine|einen) /i, '').replace(/^sich /i, '');
const FILL = /^(ein|eine|einen|einem|einer|der|die|das|den|dem|des|etwas|jemanden|jemandem|sich)$/;

/**
 * word: {de, en, forms, sep}. forms are extra forms that count; sep is the prefix that
 * splits off (vor in vorstellen). A verb with a partner (warten auf) needs both.
 */
function uses(word, text) {
  const T = words(text), line = ' ' + T.join(' ') + ' ';
  const has = f => line.includes(' ' + norm(f) + ' ');
  // two-part connectors: zwar … aber
  if (/…/.test(word.de)) { let at = 0; return word.de.split('…').every(part => { const i = line.indexOf(' ' + norm(part) + ' ', at); if (i < 0) return false; at = i + 1; return true; }); }
  let toks = words(strip(word.de)), rest = [];
  if (toks.length > 1 && PREPS.has(toks[toks.length - 1])) rest = [toks.pop()];
  if (rest.some(p => !partner(p).some(x => T.includes(norm(x))))) return false;
  const forms = (word.forms || []).some(has), verb = /^to /.test(word.en || '');
  if (!verb) {
    if (forms) return true;
    const last = toks.pop(), head = toks.map(x => x + ' ').join('');
    return T.some((x, i) => new RegExp('^' + last.replace(/e$/, '') + '(e|en|n|s|es|er|em|ern|innen|nen)?$').test(x) && (!head || (' ' + T.slice(0, i).join(' ') + ' ').endsWith(' ' + head)));
  }
  const inf = toks.pop(), stem = x => x.replace(/(?<=[^e])n$|en$/, '');
  if (!toks.filter(x => !FILL.test(x)).every(x => T.some(y => y.startsWith(x)))) return false;   // eine Entscheidung …
  if (forms) return true;
  const p = word.sep || '', base = stem(inf.slice(p.length));
  return T.some((x, i) => p ? x.startsWith(p + base) || x.startsWith(p + 'ge' + base) || x.startsWith(p + 'zu' + base) || x.startsWith(base) && T.slice(i + 1).includes(p)
    : x.startsWith(base) || x.startsWith('ge' + base));
}
return { norm, bare, wide, expand, list, check, sound, same, uses, words, strip, partner, number };
})();
