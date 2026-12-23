/* ==========================================================================
   The speaking training (training.html).

   Its aim is speed: turning German you already know into German you can say.
   Five views, all drawn from the lists in shared/train_*.js:
     today        cards against the clock. See a sentence in English or Hungarian,
                  say it in German, turn the card, judge yourself (or let the
                  microphone judge). Cards come back after 1, 3, 7, 16 and 35 days.
     verbs        verbs with a fixed preposition: a drill and the whole list
     nouns        nouns with their verb: a drill and the whole list
     connectors   a map by meaning and word order, "which one fits?", "say it another way"
     talks        questions to answer aloud in three rounds (DE.talk)

   Saved on this device:
     train        {cards: {id: {b: box 0-5, d: day it is due, n: times seen}},
                   set: the learner's choices, days: {day: cards done}}
     talk:ID      the results of one question

   Contents: 1 wording  2 cards and boxes  3 today  4 drills  5 verbs, nouns
             6 connectors  7 talks  8 page and events
   Tests: tools/check_training.js (the lists), tools/browser_test.py (the page).
   ========================================================================== */
DE.training = (function () {
'use strict';
// A page kept by the browser from before version 1.2 has no theme.js: fetch the page again, once
if (!DE.theme) {
  let tried = true; try { tried = sessionStorage.getItem('deB:fresh'); sessionStorage.setItem('deB:fresh', '1'); } catch (e) {}
  if (!tried && window.fetch) { window.Workbook = window.Workbook || { chapter() {} }; fetch(location.href.split('#')[0], { cache: 'reload' }).then(() => location.reload(), () => location.reload()); return; }
  DE.theme = { html: () => '' };
}
const { $, $$, esc, store, mic, voice, answers } = DE;

/* ---------- 1. Wording ---------- */
let L = store.get('lang') === 'hu' ? 'hu' : 'en';
const HU = {
  'Back to the roadmap': 'Vissza a térképhez', 'Translations in': 'Fordítás nyelve', 'Views': 'Nézetek',
  'You already know a lot of German. Here you practise getting it out: one sentence, a few seconds, out loud.': 'Sokat tudsz már németül. Itt azt gyakorlod, hogy ki is mondd: egy mondat, néhány másodperc, hangosan.',
  'Today': 'Mai kártyák', 'Verbs': 'Igék', 'Noun + verb': 'Főnév + ige', 'Connectors': 'Kötőszók', 'Talk': 'Beszéd',
  'cards are waiting today': 'kártya vár ma', 'cards in training': 'kártya gyakorlás alatt', 'cards are fluent': 'kártya már folyékony', 'days in a row': 'nap egymás után',
  'Cards against the clock': 'Kártyák az óra ellen',
  'Read the sentence, say it in German out loud, then turn the card. Be honest: only “fluent” if it came without searching.': 'Olvasd el a mondatot, mondd ki hangosan németül, aztán fordítsd meg a kártyát. Légy őszinte: csak akkor „folyékony”, ha keresgélés nélkül jött.',
  'What': 'Mit', 'Verbs with their preposition': 'Igék a vonzatukkal', 'Nouns with their verb': 'Főnevek az igéjükkel', 'Sentences from your chapters': 'Mondatok a fejezeteidből',
  'Level': 'Szint', 'How many': 'Hány kártya', 'Time per card': 'Idő kártyánként', '{n} s': '{n} mp',
  'Listen to me with the microphone': 'Hallgasson a mikrofonnal', 'Needs the internet. Without it you judge yourself.': 'Internet kell hozzá. Nélküle te értékeled magad.',
  'Read the answer aloud': 'Olvassa fel a választ', 'Start': 'Indítás', 'Choose at least one kind of card and one level.': 'Válassz legalább egy kártyafajtát és egy szintet.',
  'Your chapter sentences appear here once you have started a chapter.': 'A fejezetek mondatai akkor jelennek meg itt, ha már elkezdtél egy fejezetet.',
  'Card {a} of {b}': '{a}. kártya / {b}', 'Say it in German': 'Mondd németül', 'Turn the card': 'Megfordítom', 'Stop': 'Befejezem', 'Time is up': 'Lejárt az idő',
  'Not yet': 'Még nem megy', 'Slowly': 'Lassan', 'Fluent': 'Folyékonyan', 'Listen': 'Meghallgatom', 'How did it go?': 'Hogy ment?',
  'Keys: space turns the card, then 1, 2 or 3.': 'Billentyűk: a szóköz megfordítja a kártyát, aztán 1, 2 vagy 3.',
  'Right, in {s} seconds.': 'Helyes, {s} másodperc alatt.', 'Right, but it took {s} seconds.': 'Helyes, de {s} másodpercig tartott.', 'I heard:': 'Ezt hallottam:', 'I’m listening …': 'Hallgatlak …', 'One moment …': 'Egy pillanat …',
  'also:': 'így is jó:', 'Done for now': 'Mára ennyi', 'fluent': 'folyékony', 'slow': 'lassú', 'not yet': 'még nem megy',
  'On average {s} seconds per card.': 'Kártyánként átlagosan {s} másodperc.', 'Last time it was {s}.': 'Legutóbb {s} volt.',
  'Same cards, faster': 'Ugyanezek, gyorsabban', 'New round': 'Új kör', 'These need another look': 'Ezeket nézd meg újra',
  'The cards that were hard come back tomorrow, the easy ones in a few days.': 'A nehéz kártyák holnap jönnek újra, a könnyűek néhány nap múlva.',
  'Verbs with extra words: they have a name': 'Igék, amelyekhez még egy szó tartozik: van nevük',
  'In German they are called “Verben mit festen Präpositionen”: verbs with a fixed preposition. The verb chooses its preposition, the preposition chooses the case, and neither follows English. So learn the pair as one word: not “warten” but “warten auf + Akkusativ”.': 'Németül „Verben mit festen Präpositionen” a nevük, magyarul vonzatos igék. Az ige választja az elöljárót, az elöljáró pedig az esetet, és ez ritkán egyezik a magyarral. Ezért a párt egy szóként tanuld: nem „warten”, hanem „warten auf + Akkusativ”.',
  'Which case?': 'Melyik eset?', 'Only one case is possible': 'Csak egy eset lehetséges', 'With an, auf and in it is mostly Akkusativ. These take Dativ:': 'Az an, auf és in után többnyire Akkusativ áll. Ezek Dativval járnak:',
  'A thing or a person?': 'Dolog vagy személy?', 'thing': 'dolog', 'person': 'személy',
  'For things, the preposition joins da- or wo-. For people it stays on its own.': 'Dolgoknál az elöljáró da- vagy wo- előtagot kap. Személyeknél önállóan marad.',
  'Which preposition?': 'Melyik elöljáró?', 'Which verb?': 'Melyik ige?', 'Which one fits?': 'Melyik illik ide?', 'Ten quick questions. Say the whole sentence when it is complete.': 'Tíz gyors kérdés. Mondd ki az egész mondatot, amikor kész.',
  'And the case?': 'És az eset?', 'Right.': 'Helyes.', 'Not quite. The answer is:': 'Nem egészen. A helyes válasz:', 'Next': 'Tovább', '{a} of {b} right': '{a}/{b} helyes', 'Ten more': 'Még tíz', 'Eight more': 'Még nyolc',
  'All {n} verbs': 'Mind a {n} ige', 'All {n} phrases': 'Mind a {n} kifejezés', 'Search in German, English or Hungarian': 'Keresés németül, angolul vagy magyarul', 'No word matches.': 'Nincs találat.', '{n} verbs': '{n} ige', '1 verb': '1 ige',
  'Tap a sentence to hear it.': 'Koppints egy mondatra, és meghallod.',
  'You don’t “make” a decision in German': 'Németül a döntést nem „hozzák”',
  'You meet it: eine Entscheidung treffen. These pairs are called “Nomen-Verb-Verbindungen”. They sound professional, you hear them in every meeting, and you can’t guess the verb. So learn the pair.': 'Hanem „találják”: eine Entscheidung treffen. Ezeket a párokat „Nomen-Verb-Verbindungen”-nek hívják. Professzionálisan hangzanak, minden megbeszélésen hallod őket, és az igét nem lehet kitalálni. Ezért a párt tanuld.',
  'Two questions for every connector': 'Két kérdés minden kötőszóhoz', 'What is the logic? And where does the verb go? The small picture shows the second one: the red dot is the connector, the dark block is the verb.': 'Mi a logika? És hová kerül az ige? A kis rajz a másodikat mutatja: a piros pont a kötőszó, a sötét négyzet az ige.',
  'Tap a word order to see only its connectors.': 'Koppints egy szórendre, és csak annak a kötőszói látszanak.', 'Show all': 'Mutasd mindet',
  'Look at the verb: it often decides between two connectors that mean the same.': 'Figyeld az igét: gyakran az dönt két azonos jelentésű kötőszó között.',
  'Say it another way': 'Mondd másképp', 'One idea, several connectors. Say each version aloud before you turn it over.': 'Egy gondolat, több kötőszó. Mondd ki hangosan mindegyiket, mielőtt felfeded.', 'Show': 'Mutasd', 'Another one': 'Másik',
  'Answer out loud': 'Válaszolj hangosan', 'Real questions, from small talk to the interview. Three rounds each: first with a plan, then with key words, then with nothing.': 'Valódi kérdések a könnyed beszélgetéstől az interjúig. Mindegyik három kör: először vázlattal, aztán kulcsszavakkal, végül segítség nélkül.',
  'All questions': 'Összes kérdés', 'Done {a} of {b} rounds': '{a}/{b} kör kész'
};
const t = (s, v) => { let x = L === 'hu' && HU[s] || s; for (const k in v || {}) x = x.split('{' + k + '}').join(v[k]); return x; };
const X = v => L === 'hu' && v.hu || v.en;
/** *…* in the German is shown in red. */
const red = s => esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const plain = s => s.replace(/\*/g, '');
const rnd = n => Math.floor(Math.random() * n);
function shuffle(list) { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = rnd(i + 1); [out[i], out[j]] = [out[j], out[i]]; } return out; }
const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
/** A German sentence that is read aloud when tapped. */
const hearable = (de, cls = '') => `<button type="button" class="sayIt ${cls}" data-hear="${esc(plain(de))}" lang="de"><span>${red(de)}</span>${voice.available() ? icon : ''}</button>`;

/* ---------- 2. Cards and boxes ---------- */
// Each card has a box from 0 to 5; the box says after how many days it comes back.
const DAYS = [0, 1, 3, 7, 16, 35], FLUENT = 4;
const DECKS = [['v', 'Verbs with their preposition'], ['n', 'Nouns with their verb'], ['c', 'Connectors'], ['s', 'Sentences from your chapters']];
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const T = Object.assign({ cards: {}, days: {} }, store.get('train'));
T.set = Object.assign({ decks: ['v', 'n', 'c'], levels: ['B1', 'B2', 'C1'], n: 10, sec: 10, mic: false, read: true }, T.set);
const save = () => store.set('train', T);
const read = s => ({ en: s[0], hu: s[1], de: s[2], ok: s[3] || [] });
const caseName = k => k === 'A' ? 'Akk' : 'Dat';

const verbs = TRAIN.verbs.map(([v, k, en, hu, l, s]) => ({ id: 'v:' + v, deck: 'v', l, name: `${v} + ${caseName(k)}`, v, k, p: v.split(' ').pop(), en, hu, s: s.map(read) }));
const nouns = TRAIN.nouns.map(([v, en, hu, l, verb, no, s]) => ({ id: 'n:' + v, deck: 'n', l, name: v, v, verb, no, en, hu, s: [read(s)] }));
const links = TRAIN.connectors.map(([v, order, means, en, hu, l, s]) => ({ id: 'c:' + v, deck: 'c', l, name: v, v, order, means, en, hu, s: [read(s)] }));
let chapterCards = [];
const all = () => [...verbs, ...nouns, ...links, ...chapterCards];
const box = c => (T.cards[c.id] || {}).b || 0;
const due = () => Object.values(T.cards).filter(c => c.d <= today()).length;
/** Days in a row with at least one card, counting back from today or yesterday. */
function streak() { let d = today(), n = 0; if (!T.days[d]) d--; while (T.days[d]) { n++; d--; } return n; }

/** The cards of one session: those that are due, then new ones, then the next ones due. */
function pick(n) {
  const pool = all().filter(c => T.set.decks.includes(c.deck) && (c.deck === 's' || T.set.levels.includes(c.l)));
  const seen = c => T.cards[c.id], now = today(), by = (a, b) => seen(a).d - seen(b).d;
  const old = pool.filter(seen).sort(by), waiting = old.filter(c => seen(c).d <= now), later = old.filter(c => seen(c).d > now);
  return shuffle([...waiting, ...shuffle(pool.filter(c => !seen(c))), ...later].slice(0, n));
}
/** r: 0 not yet, 1 slowly, 2 fluent. again: it already failed in this session, so it can only climb one box. */
function rate(c, r, again) {
  const old = T.cards[c.id], b = !r ? 0 : again ? 1 : r === 1 ? Math.max(1, Math.min(old ? old.b : 1, 3)) : old ? Math.min(5, old.b + 1) : 2;
  T.cards[c.id] = { b, d: today() + DAYS[b], n: (old ? old.n : 0) + 1 };
  T.days[today()] = (T.days[today()] || 0) + 1;
  save();
}

/* ---------- 3. Today: cards against the clock ---------- */
let S = null;      // the session: {queue, at, total, sec, card, from, open, late, heard, results, times}
let timer = null;

function setup() {
  const known = Object.values(T.cards), s = T.set, seg = (name, list, on, label) => `<div class="seg" role="group" aria-label="${t(name)}">${list.map(x => `<button type="button" data-set="${name}" data-v="${x}" aria-pressed="${x === on}">${label(x)}</button>`).join('')}</div>`;
  const chip = (kind, v, label, off) => `<button type="button" class="pickme" data-pick="${kind}" data-v="${v}" aria-pressed="${!off && s[kind].includes(v)}" ${off ? 'disabled' : ''}>${label}</button>`;
  return `<div class="counts"><p><b>${due()}</b>${t('cards are waiting today')}</p><p><b>${known.length}</b>${t('cards in training')}</p><p><b>${known.filter(c => c.b >= FLUENT).length}</b>${t('cards are fluent')}</p>${streak() ? `<p><b>${streak()}</b>${t('days in a row')}</p>` : ''}</div>
  <div class="sheet setup"><h2>${t('Cards against the clock')}</h2><p class="lead">${t('Read the sentence, say it in German out loud, then turn the card. Be honest: only “fluent” if it came without searching.')}</p>
  <div class="rows"><h3>${t('What')}</h3><div class="picks">${DECKS.map(([k, n]) => chip('decks', k, t(n), k === 's' && !chapterCards.length)).join('')}</div>
  <h3>${t('Level')}</h3><div class="picks">${LEVELS.filter(l => all().some(c => c.l === l.id)).map(l => chip('levels', l.id, l.id)).join('')}</div>
  <h3>${t('How many')}</h3>${seg('n', [10, 20, 30], s.n, x => x)}
  <h3>${t('Time per card')}</h3>${seg('sec', [15, 10, 7, 5], s.sec, x => t('{n} s', { n: x }))}</div>
  ${chapterCards.length ? '' : `<p class="trq">${t('Your chapter sentences appear here once you have started a chapter.')}</p>`}
  <div class="ticks">${mic.supported ? `<label class="chk"><input type="checkbox" data-flag="mic" ${s.mic ? 'checked' : ''}><span>${t('Listen to me with the microphone')} <small>${t('Needs the internet. Without it you judge yourself.')}</small></span></label>` : ''}
  ${voice.available() ? `<label class="chk"><input type="checkbox" data-flag="read" ${s.read ? 'checked' : ''}><span>${t('Read the answer aloud')}</span></label>` : ''}</div>
  <button type="button" class="big" data-start>${t('Start')}</button><p class="note" role="status"></p></div>`;
}

const line = '<svg class="cord" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M-5 2 Q50 22 105 2" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>';
function card() {
  const c = S.card, q = S.q, n = S.results.length;
  return `<div class="run"><div class="runTop"><p>${t('Card {a} of {b}', { a: Math.min(n + 1, S.total), b: S.total })}</p><button type="button" class="txt" data-stop>${t('Stop')}</button></div>
  <div class="hung">${line}<i class="peg"></i>
  <article class="postcard${S.open ? ' open' : ''}">
    <div class="drain" aria-hidden="true"><i></i></div>
    <p class="kind"><span class="pill lv-${c.l.toLowerCase()}">${c.l}</span>${S.open ? `<b lang="de">${esc(c.name)}</b>${c.deck === 's' ? '' : ` <span>${esc(X(c))}</span>`}` : esc(t(DECKS.find(d => d[0] === c.deck)[1]))}</p>
    <p class="front" lang="${L}">${esc(X(q))}</p>
    ${S.open ? `<div class="back">${hearable(q.de, 'bigSay')}${S.note ? `<p class="noted" role="status">${S.note}</p>` : ''}</div>
    <div class="rate" role="group" aria-label="${t('How did it go?')}">${['Not yet', 'Slowly', 'Fluent'].map((x, r) => `<button type="button" data-rate="${r}" class="r${r}${S.hint === r ? ' hint' : ''}" ${r === 2 && S.late ? 'disabled' : ''}><b>${t(x)}</b><kbd>${r + 1}</kbd></button>`).join('')}</div>`
    : `<p class="ear" role="status" ${S.mic ? '' : 'hidden'}>${t('One moment …')}</p><button type="button" class="big" data-turn>${t('Turn the card')}</button>`}
  </article></div>
  <p class="trq keysHint">${t('Keys: space turns the card, then 1, 2 or 3.')}</p></div>`;
}
function summary() {
  const count = r => S.results.filter(x => x.r === r).length, bad = S.results.filter(x => x.r === 0), mean = list => (list.reduce((a, b) => a + b, 0) / list.length / 1000).toFixed(1), now = S.times.length ? mean(S.times) : 0;
  return `<div class="sheet"><h2>${t('Done for now')}</h2><div class="counts in"><p><b>${count(2)}</b>${t('fluent')}</p><p><b>${count(1)}</b>${t('slow')}</p><p><b>${count(0)}</b>${t('not yet')}</p></div>
  <p>${S.times.length ? t('On average {s} seconds per card.', { s: fmt(now) }) : ''} ${S.before ? t('Last time it was {s}.', { s: fmt(S.before) }) : ''} ${t('The cards that were hard come back tomorrow, the easy ones in a few days.')}</p>
  ${bad.length ? `<h3>${t('These need another look')}</h3><ul class="again">${bad.map(x => `<li><b lang="de">${esc(x.c.name)}</b>${hearable(x.q.de)}<span lang="${L}">${esc(X(x.q))}</span></li>`).join('')}</ul>` : ''}
  <div class="btns" style="margin-top:24px">${S.cards.length ? `<button type="button" data-faster>${t('Same cards, faster')}</button>` : ''}<button type="button" class="alt" data-new>${t('New round')}</button></div></div>`;
}
const fmt = s => L === 'hu' ? String(s).replace('.', ',') : String(s);

function start(cards, sec, before) {
  if (!cards.length) { const n = $('.setup .note'); if (n) n.textContent = t('Choose at least one kind of card and one level.'); return; }
  S = { cards, queue: cards.map(c => ({ c })), total: cards.length, sec, results: [], times: [], before, mic: T.set.mic && mic.supported };
  next();
}
function next() {
  quiet();
  const item = S.queue.shift();
  if (!item) { S.done = true; return draw(); }
  const c = item.c, seen = (T.cards[c.id] || {}).n || 0;
  Object.assign(S, { card: c, item, q: c.s[(item.again ? seen - 1 : seen) % c.s.length] || c.s[0], open: false, late: false, note: '', hint: null, from: Date.now() });
  draw();
  timer = setInterval(tick, 100);
  if (S.mic) listenFor(S);
}
function tick() {
  if (!S || S.open) return clearInterval(timer);
  const left = 1 - (Date.now() - S.from) / (S.sec * 1000), bar = $('.drain i');
  if (bar) bar.style.width = Math.max(0, left * 100) + '%';
  if (left > 0) return;
  S.late = true;
  if (!S.mic || Date.now() - S.from > S.sec * 1000 + 5000) turn(t('Time is up'));   // somebody who is speaking may finish
}
/** The microphone: a right sentence turns the card by itself. */
function listenFor(me) {
  const q = me.q, good = x => answers.list({ de: plain(q.de), ok: q.ok }).some(a => answers.same(x, a)), mine = () => S === me && me.q === q && !me.open;
  const right = () => { const s = ((Date.now() - me.from) / 1000).toFixed(1), late = me.late; mic.finish(); turn(t(late ? 'Right, but it took {s} seconds.' : 'Right, in {s} seconds.', { s: fmt(s) }), late ? 1 : 2); };
  const say = x => { const e = $('.ear'); if (e) e.textContent = x; };
  mic.start({
    onState(s) { if (mine()) { if (s === 'listening') { me.from = Date.now(); me.late = false; } say(t(s === 'listening' ? 'I’m listening …' : 'One moment …')); } },
    onText(x) { if (!mine()) return; me.heard = x; say(x); if (good(x)) right(); },
    onDone({ text, error, cancelled }) {
      if (!mine() || cancelled) return;
      if (error) { say(DE.speechText('err-' + error, L)); me.mic = false; return; }
      if (good(text || '')) return right();
      if (text) { me.heard = text; turn(); }
    }
  });
}
function turn(note = '', hint = null) {
  if (!S || S.open) return;
  clearInterval(timer);
  const heard = S.mic && S.heard && hint == null ? S.heard : '';
  if (!note.startsWith(t('Time is up'))) S.times.push(Date.now() - S.from);
  if (S.mic && hint == null) mic.cancel();
  const also = S.q.ok.length ? `${t('also:')} <span lang="de">${esc(answers.expand(S.q.ok[0])[0])}</span>` : '';
  Object.assign(S, { open: true, hint, heard: '', note: [esc(note), heard ? `${t('I heard:')} <span lang="de">${esc(heard)}</span>` : '', also].filter(Boolean).join(' · ') });
  draw();
  if (T.set.read && voice.available()) voice.speak(plain(S.q.de));
  const b = $(hint == null ? '.rate button' : `.rate [data-rate="${hint}"]`); if (b) b.focus({ preventScroll: true });
}
function judge(r) {
  if (!S || !S.open || r === 2 && S.late) return;
  const { card: c, q, item } = S;
  rate(c, r, item.again);
  if (!item.again) S.results.push({ c, q, r });                                  // the first try counts in the summary
  if (!r && (item.tries || 0) < 2) S.queue.splice(3, 0, { c, again: true, tries: (item.tries || 0) + 1 });   // it comes back three cards later
  next();
}
function quiet() { clearInterval(timer); voice.stop(); mic.cancel(); }
const todayView = () => !S ? setup() : S.done ? summary() : card();

/* ---------- 4. Drills: a gap, a few options, one tap ---------- */
let D = null;      // {kind, items, i, right, picked, step}
const PREPS = ['auf', 'an', 'über', 'um', 'für', 'mit', 'von', 'zu', 'nach', 'vor', 'aus', 'in', 'gegen', 'bei'];
// Prepositions that would also be possible in the sentence, so they are never offered as wrong
const ALSO = { 'sich freuen über': 'auf', 'sich freuen auf': 'über', 'sich bewerben um': 'auf', 'erzählen von': 'über', 'informieren über': 'von', 'einladen zu': 'auf in', 'sich anmelden für': 'zu', 'schützen vor': 'gegen', 'steigen um': 'auf', 'verhandeln über': 'um', 'sich äußern zu': 'über', 'sich einigen auf': 'über', 'verschieben auf': 'um', 'ersetzen durch': 'mit', 'stehen zu': 'vor für bei nach', 'sich unterhalten über': 'mit', 'sich erkundigen nach': 'über bei', 'abstimmen über': 'für', 'sich verabschieden von': 'bei', 'arbeiten an': 'mit in', 'zugreifen auf': 'in', 'weiterleiten an': 'zu', 'sich konzentrieren auf': 'bei', 'antworten auf': 'nach', 'danken für': 'nach', 'schließen aus': 'nach', 'sich orientieren an': 'nach', 'denken an': 'vor', 'aufhören mit': 'bei nach vor', 'beginnen mit': 'vor nach', 'träumen von': 'in', 'zusammenarbeiten mit': 'bei für', 'riechen nach': 'aus', 'sich beteiligen an': 'in bei', 'vermitteln zwischen': 'bei in' };
const TWO_WAY = /^(an|auf|in)$/;
/** The verb's sentence with a gap for the preposition, if it stands there exactly once. */
function gapOf(c) {
  for (const s of shuffle(c.s)) { const w = plain(s.de).split(' '), at = w.map((x, i) => x.replace(/[.,!?]/g, '').toLowerCase() === c.p ? i : -1).filter(i => i >= 0); if (at.length === 1) return { s, de: w.map((x, i) => i === at[0] ? '___' + x.slice(c.p.length) : x).join(' ') }; }
  return { s: c.s[0], de: c.v.slice(0, -c.p.length) + '___' };
}
const DRILLS = {
  verbs: { title: 'Which preposition?', lead: 'Ten quick questions. Say the whole sentence when it is complete.', more: 'Ten more', n: 10, pool: () => verbs,
    make(c) { const g = gapOf(c), no = PREPS.filter(p => p !== c.p && !(ALSO[c.v] || '').split(' ').includes(p) && !verbs.some(x => x !== c && x.v === c.v.replace(/\S+$/, p))); return { de: g.de, full: g.s.de, ask: X(g.s), name: c.name, options: shuffle([c.p, ...shuffle(no).slice(0, 3)]), right: c.p, k: TWO_WAY.test(c.p) ? c.k : '' }; } },
  nouns: { title: 'Which verb?', lead: 'Ten quick questions. Say the whole sentence when it is complete.', more: 'Ten more', n: 10, pool: () => nouns,
    make(c) { return { de: c.v.replace(c.verb, '___'), full: c.s[0].de, ask: X(c), name: c.v, options: shuffle([c.verb, ...c.no]), right: c.verb }; } },
  connectors: { title: 'Which one fits?', lead: 'Look at the verb: it often decides between two connectors that mean the same.', more: 'Eight more', n: 8, pool: () => TRAIN.fits,
    make(q) { return { de: q.de, full: q.de.replace('___', `*${q.o[q.a]}*`), ask: X(q), name: '', options: shuffle(q.o), right: q.o[q.a], why: X(q.why) + '.' }; } }
};
let seenFits = [];
function newDrill(kind) {
  const d = DRILLS[kind]; let pool = shuffle(d.pool());
  if (kind === 'connectors') { pool = pool.filter(q => !seenFits.includes(q)); if (pool.length < d.n) { seenFits = []; pool = shuffle(d.pool()); } pool = pool.slice(0, d.n); seenFits.push(...pool); }
  D = { kind, items: pool.slice(0, d.n).map(d.make), i: 0, right: 0, picked: null, step: 0 };
}
function drill(kind) {
  if (!D || D.kind !== kind) newDrill(kind);
  const d = DRILLS[kind], q = D.items[D.i], done = D.i >= D.items.length;
  if (done) return `<div class="sheet drillBox"><h2>${t(d.title)}</h2><p class="lead">${t('{a} of {b} right', { a: D.right, b: D.items.length })}</p><button type="button" data-drill-new="${kind}">${t(d.more)}</button></div>`;
  const p = D.picked, ok = p === q.right, ready = p != null && (!q.k || D.c != null || !ok);
  const [x, y] = q.de.split('___'), cases = q.k && ok ? `<p class="lead">${t('And the case?')}</p><div class="opts" lang="de">${['Akkusativ', 'Dativ'].map(c => `<button type="button" class="alt${D.c ? c[0] === q.k ? ' right' : c === D.c ? ' pick' : '' : ''}" data-case="${c}" ${D.c ? 'disabled' : ''}>${c}</button>`).join('')}</div>` : '';
  return `<div class="sheet drillBox"><div class="head"><h2>${t(d.title)}</h2><p class="score">${D.i + 1}/${D.items.length}</p></div><p class="lead">${t(d.lead)}</p>
  <p class="gapLine" lang="de">${esc(x)}<span class="slot">${p != null ? esc(q.right.replace(/,$/, '')) : ' … '}</span>${esc(y)}</p><p class="trq" lang="${L}">${esc(q.ask)}</p>
  <div class="opts" lang="de">${q.options.map(o => `<button type="button" class="alt${p != null && o === q.right ? ' right' : p === o ? ' pick' : ''}" data-opt="${esc(o)}" ${p != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>${cases}
  <div class="msg" role="status">${ready ? `<p>${t(ok && (!D.c || D.c[0] === q.k) ? 'Right.' : 'Not quite. The answer is:')} ${q.name ? `<b lang="de">${esc(q.name)}</b>` : ok ? '' : `<b lang="de">${esc(q.right)}</b>`}</p>${hearable(q.full)}${q.why ? `<p>${esc(q.why)}</p>` : ''}<button type="button" data-drill-next>${t('Next')}</button>` : ''}</div></div>`;
}

/* ---------- 5. Verbs with their preposition, nouns with their verb ---------- */
let query = '';
const dots = c => `<span class="boxes" title="${box(c)}/5" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= box(c) ? 'f' : ''}"></i>`).join('')}</span>`;
const entry = c => `<li data-s="${esc(answers.bare(answers.norm([c.v, c.en, c.hu].join(' '))))}"><div class="entryTop"><strong lang="de">${esc(c.v)}${c.k ? ` <small class="case">+ ${caseName(c.k)}</small>` : ''}</strong><span lang="${L}">${esc(X(c))}</span>${dots(c)}</div>${c.s.map(s => hearable(s.de)).join('')}</li>`;
const search = () => `<label class="search"><span class="sr">${t('Search in German, English or Hungarian')}</span><input type="search" id="q" placeholder="${t('Search in German, English or Hungarian')}" value="${esc(query)}" autocomplete="off"></label><p class="none" hidden>${t('No word matches.')}</p>`;
function verbsView() {
  const by = PREPS.concat('durch', 'zwischen').map(p => [p, verbs.filter(c => c.p === p)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
  const dat = verbs.filter(c => TWO_WAY.test(c.p) && c.k === 'D').map(c => c.v);
  return `<div class="sheet intro"><h2>${t('Verbs with extra words: they have a name')}</h2><p>${t('In German they are called “Verben mit festen Präpositionen”: verbs with a fixed preposition. The verb chooses its preposition, the preposition chooses the case, and neither follows English. So learn the pair as one word: not “warten” but “warten auf + Akkusativ”.')}</p>
  <div class="twoCols"><div><h3>${t('Which case?')}</h3><p><b>${t('Only one case is possible')}:</b> <span lang="de">mit, von, zu, nach, aus, bei, vor + Dat · für, um, über, gegen, durch + Akk</span></p><p>${t('With an, auf and in it is mostly Akkusativ. These take Dativ:')} <span lang="de">${dat.map(esc).join(', ')}.</span></p></div>
  <div><h3>${t('A thing or a person?')}</h3><p>${t('For things, the preposition joins da- or wo-. For people it stays on its own.')}</p><table class="gt" lang="de"><tr><th lang="${L}">${t('thing')}</th><td><b>Worauf</b> wartest du?</td><td>Ich warte <b>darauf</b>.</td></tr><tr><th lang="${L}">${t('person')}</th><td><b>Auf wen</b> wartest du?</td><td>Ich warte <b>auf ihn</b>.</td></tr></table></div></div></div>
  <div id="drill">${drill('verbs')}</div>
  <div class="sheet"><h2>${t('All {n} verbs', { n: verbs.length })}</h2><p class="lead">${t('Tap a sentence to hear it.')}</p>${search()}${by.map(([p, list]) => `<details class="grp"><summary><b lang="de">${p}</b><span>${list.length === 1 ? t('1 verb') : t('{n} verbs', { n: list.length })}</span></summary><ul class="entries">${list.map(entry).join('')}</ul></details>`).join('')}</div>`;
}
function nounsView() {
  return `<div class="sheet intro"><h2>${t('You don’t “make” a decision in German')}</h2><p>${t('You meet it: eine Entscheidung treffen. These pairs are called “Nomen-Verb-Verbindungen”. They sound professional, you hear them in every meeting, and you can’t guess the verb. So learn the pair.')}</p></div>
  <div id="drill">${drill('nouns')}</div>
  <div class="sheet"><h2>${t('All {n} phrases', { n: nouns.length })}</h2><p class="lead">${t('Tap a sentence to hear it.')}</p>${search()}${LEVELS.map(l => `<details class="grp" open><summary><b>${l.id}</b><span>${esc(X(l.name))}</span></summary><ul class="entries">${nouns.filter(c => c.l === l.id).map(entry).join('')}</ul></details>`).join('')}</div>`;
}
function filter() {
  const q = answers.bare(answers.norm(query)); let any = false;
  $$('.grp').forEach(g => { let n = 0; $$('li', g).forEach(li => { const m = !q || li.dataset.s.includes(q); li.hidden = !m; if (m) n++; }); g.hidden = !n; if (q) g.open = n > 0; if (n) any = true; });
  const none = $('.none'); if (none) none.hidden = any;
}

/* ---------- 6. Connectors ---------- */
let only = null, shownLink = 'weil', way = 0, opened = new Set();
/** Where the verb stands: a red dot for the connector, a dark block for the verb. */
function picture(order) {
  const dot = x => `<circle cx="${x + 5}" cy="7" r="4.5" fill="var(--red)"/>`, open = (x, w = 12) => `<rect x="${x + .8}" y="2.8" width="${w - 1.6}" height="8.4" rx="2" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/>`, verb = x => `<rect x="${x}" y="2" width="12" height="10" rx="2" fill="currentColor"/>`;
  const by = { zero: dot(0) + open(14) + verb(30) + open(46), first: dot(0) + verb(14) + open(30) + open(46), end: dot(0) + open(14) + open(30) + verb(46), two: dot(0) + open(14) + dot(31) + open(46), zu: dot(0) + open(14) + dot(31) + verb(46), noun: dot(0) + `<rect x="14" y="2.8" width="12" height="8.4" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/>` + verb(30) + open(46) };
  return `<svg class="wo" viewBox="0 0 58 14" aria-hidden="true">${by[order]}</svg>`;
}
function connectorsView() {
  const c = links.find(x => x.v === shownLink), w = TRAIN.ways[way % TRAIN.ways.length];
  return `<div class="sheet"><h2>${t('Two questions for every connector')}</h2><p class="lead">${t('What is the logic? And where does the verb go? The small picture shows the second one: the red dot is the connector, the dark block is the verb.')}</p>
  <div class="orders">${Object.entries(TRAIN.orders).map(([k, o]) => `<button type="button" data-order="${k}" aria-pressed="${only === k}">${picture(k)}<span>${esc(X(o))}</span><i lang="de">${red(o.how)}</i></button>`).join('')}</div>
  <p class="trq">${t('Tap a word order to see only its connectors.')} ${only ? `<button type="button" class="txt" data-order="">${t('Show all')}</button>` : ''}</p>
  <div class="linkMap"><div class="means">${Object.entries(TRAIN.meanings).map(([k, m]) => { const list = links.filter(x => x.means === k && (!only || x.order === only)); return list.length ? `<h3>${esc(X(m))}</h3><div class="linkRow" lang="de">${list.map(x => `<button type="button" data-link="${esc(x.v)}" aria-pressed="${x.v === shownLink}">${picture(x.order)}<span>${esc(x.v)}</span></button>`).join('')}</div>` : ''; }).join('')}</div>
  <aside class="linkCard" aria-live="polite"><p class="kind"><span class="pill lv-${c.l.toLowerCase()}">${c.l}</span>${dots(c)}</p><h3 lang="de">${esc(c.v)}</h3><p>${esc(X(c))}</p><p class="wo2">${picture(c.order)} ${esc(X(TRAIN.orders[c.order]))}</p>${hearable(c.s[0].de)}<p class="trq" lang="${L}">${esc(X(c.s[0]))}</p></aside></div></div>
  <div id="drill">${drill('connectors')}</div>
  <div class="sheet"><div class="head"><h2>${t('Say it another way')}</h2><p class="score"><span class="pill lv-${w.l.toLowerCase()}">${w.l}</span></p></div><p class="lead">${t('One idea, several connectors. Say each version aloud before you turn it over.')}</p>
  <p class="gapLine" lang="de">${esc(w.x)} ${esc(w.y)}</p><p class="trq" lang="${L}">${esc(X(w))}</p>
  <ul class="ways">${w.w.map(([u, de], i) => `<li><b class="use" lang="de">${esc(u)}</b>${opened.has(i) ? hearable(de) : `<button type="button" class="alt" data-way="${i}">${t('Show')}</button>`}</li>`).join('')}</ul><button type="button" data-way-next>${t('Another one')}</button></div>`;
}

/* ---------- 7. Talks ---------- */
let topic = null;
const talkState = id => store.get('talk:' + id) || {};
function talksView() {
  return `<div class="intro plainIntro"><h2>${t('Answer out loud')}</h2><p>${t('Real questions, from small talk to the interview. Three rounds each: first with a plan, then with key words, then with nothing.')}</p></div>
  ${LEVELS.map(l => `<div class="sheet talkList lv-${l.id.toLowerCase()}"><h3><span class="pill">${l.id}</span>${esc(X(l.name))}</h3><ul>${TRAIN.talks.filter(k => k.l === l.id).map(k => { const [a, b] = DE.talk.score(talkState(k.id)); return `<li><button type="button" data-topic="${k.id}"><span><strong lang="de">${esc(k.de)}</strong><span lang="${L}">${esc(X(k))}</span></span><span class="three" role="img" aria-label="${t('Done {a} of {b} rounds', { a, b })}">${[1, 2, 3].map(i => `<i class="${i <= a ? 'f' : ''}"></i>`).join('')}</span></button></li>`; }).join('')}</ul></div>`).join('')}`;
}
function openTopic() {
  const k = TRAIN.talks.find(x => x.id === topic), state = talkState(topic);
  DE.talk.open($('#view'), { talk: k, state, language: L, id: k.id, save: () => store.set('talk:' + k.id, state), speak: x => { voice.stop(); voice.speak(x); },
    heading: (h, lead) => `<button type="button" class="txt back" data-topic="">← ${t('All questions')}</button><p class="lead">${lead}</p>` });
}

/* ---------- 8. Page and events ---------- */
const VIEWS = [['today', 'Today', todayView], ['verbs', 'Verbs', verbsView], ['nouns', 'Noun + verb', nounsView], ['connectors', 'Connectors', connectorsView], ['talks', 'Talk', talksView]];
let view = 'today';
const fromHash = () => { const [v, k] = location.hash.slice(1).split('/'); if (VIEWS.some(x => x[0] === v)) view = v; topic = view === 'talks' && TRAIN.talks.some(x => x.id === k) ? k : null; };
function draw() {
  document.documentElement.lang = L;
  document.body.classList.toggle('running', !!S && !S.done && view === 'today');
  $('#app').innerHTML = `<header class="hero small"><div class="wrap"><div class="top"><div><a class="crumb" href="index.html">${t('Back to the roadmap')}</a><h1 lang="de">Sprechtraining</h1><p class="sub">${t('You already know a lot of German. Here you practise getting it out: one sentence, a few seconds, out loud.')}</p></div>
  <div class="acts2">${DE.theme.html(L)}<div class="langs" role="group" aria-label="${t('Translations in')}"><button type="button" data-lang="en" lang="en" aria-pressed="${L === 'en'}">English</button><button type="button" data-lang="hu" lang="hu" aria-pressed="${L === 'hu'}">Magyar</button></div></div></div>
  <nav class="views" role="tablist" aria-label="${t('Views')}">${VIEWS.map(([k, n]) => `<button type="button" role="tab" data-view="${k}" aria-selected="${view === k}">${t(n)}</button>`).join('')}</nav></div></header>
  <main class="wrap train" id="view"></main>`;
  if (view === 'talks' && topic) openTopic(); else $('#view').innerHTML = VIEWS.find(v => v[0] === view)[2]();
  if (query) filter();
}
function go(v, k) {
  leave(); view = v; topic = k || null; query = ''; D = null;
  try { history.replaceState(null, '', '#' + view + (topic ? '/' + topic : '')); } catch (e) { /* file:// in some browsers */ }
  draw(); scrollTo(0, 0);
}
/** Turns off the clock, the microphone and the voice before the page changes. */
function leave() { quiet(); DE.talk.cancel(); S = null; }
const redrawDrill = () => { $('#drill').innerHTML = drill(D.kind); const b = $('[data-drill-next],[data-case]:not(:disabled)'); if (b) b.focus({ preventScroll: true }); };

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.hear != null) { voice.stop(); voice.speak(d.hear); }
  else if (d.lang) { leave(); L = d.lang; store.set('lang', L); D = null; draw(); }
  else if (d.view) { go(d.view); const x = $(`[data-view="${view}"]`); if (x) x.focus(); }
  else if (d.set) { T.set[d.set] = +d.v; save(); draw(); }
  else if (d.pick) { const a = T.set[d.pick], i = a.indexOf(d.v); if (i < 0) a.push(d.v); else a.splice(i, 1); save(); draw(); }
  else if (d.start != null) start(pick(T.set.n), T.set.sec);
  else if (d.turn != null) turn();
  else if (d.rate != null) judge(+d.rate);
  else if (d.stop != null) { quiet(); if (S.results.length) { S.done = true; S.queue = []; } else S = null; draw(); }
  else if (d.faster != null) { const faster = [15, 10, 7, 5, 4, 3], sec = faster.find(x => x < S.sec) || 3, mean = S.times.length ? (S.times.reduce((a, x) => a + x, 0) / S.times.length / 1000).toFixed(1) : 0; start(shuffle(S.cards), sec, mean); }
  else if (d.new != null) { S = null; draw(); }
  else if (d.opt != null) { D.picked = d.opt; if (d.opt === D.items[D.i].right && !D.items[D.i].k) D.right++; redrawDrill(); }
  else if (d.case) { D.c = d.case; if (d.case[0] === D.items[D.i].k) D.right++; redrawDrill(); }
  else if (d.drillNext != null) { D.i++; D.picked = D.c = null; redrawDrill(); const f = $('#drill .opts button'); if (f) f.focus({ preventScroll: true }); }
  else if (d.drillNew) { newDrill(d.drillNew); redrawDrill(); }
  else if (d.order != null) { only = d.order === only ? null : d.order || null; const y = scrollY; draw(); scrollTo(0, y); }
  else if (d.link) { shownLink = d.link; const y = scrollY; draw(); scrollTo(0, y); const x = $(`[data-link="${CSS.escape(shownLink)}"]`); if (x) x.focus({ preventScroll: true }); }
  else if (d.way != null) { opened.add(+d.way); const y = scrollY; draw(); scrollTo(0, y); }
  else if (d.wayNext != null) { way++; opened = new Set(); const y = scrollY; draw(); scrollTo(0, y); }
  else if (d.topic != null) go('talks', d.topic);
});
document.addEventListener('change', e => { const f = e.target.dataset.flag; if (f) { T.set[f] = e.target.checked; save(); } });
document.addEventListener('input', e => { if (e.target.id === 'q') { query = e.target.value; filter(); } });
document.addEventListener('keydown', e => {
  if (!S || S.done || view !== 'today' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!S.open && e.key === ' ') { e.preventDefault(); turn(); }
  else if (S.open && /^[123]$/.test(e.key)) { e.preventDefault(); judge(+e.key - 1); }
});
addEventListener('hashchange', () => { const was = view + topic; leave(); fromHash(); if (view + topic !== was) draw(); });
addEventListener('pagehide', leave);
voice.onchange(() => { if (!S && !DE.talk.active()) draw(); });

/* Sentences of the chapters the learner has started: each chapter file calls Workbook.chapter() */
window.Workbook = { chapter(c) {
  const mine = (c.translate || []).map((q, i) => ['t', q, i]).concat((c.connect || []).map((q, i) => ['j', q, i]));
  chapterCards.push(...mine.map(([k, q, i]) => ({ id: `s:${c.id}:${k}${i}`, deck: 's', l: c.level, name: `${c.n}. ${c.title}`, s: [{ en: q.en, hu: q.hu, de: q.de, ok: q.ok || [] }] })));
} };
const begun = ROADMAP.filter(c => ['en', 'hu'].some(l => { const s = store.get('s:' + c.id + ':' + l); return s && s.d > 0; }));
Promise.all(begun.map(c => new Promise(done => { const s = document.createElement('script'); s.src = 'chapters/' + c.id + '.js?v=' + DE.VERSION; s.onload = s.onerror = () => { s.remove(); done(); }; document.head.appendChild(s); }))).then(() => { if (begun.length && !S && !topic) draw(); });

fromHash(); draw();
return { rate, pick, today, DAYS, cards: all, _test: { state: () => ({ S, D, T, view, topic, L }), gapOf, verbs } };
})();
