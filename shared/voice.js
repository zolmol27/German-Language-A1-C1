/* ==========================================================================
   German text to speech with the device's own voice: DE.voice.
   Used to read stories, words and listening documents aloud.
   Every time the page makes a sound it sends the event "de:sound", because
   Apple's speech recogniser needs to know (see mic.js).
   ========================================================================== */
DE.voice = (function () {
'use strict';
const live = new Set();   // texts being read or waiting (keeping them also stops browsers from forgetting their end)
const broken = new Set(), logged = new Set();   // voices that failed on this page; errors already in the log
/** German voices on this device: those that failed last, those from Germany first. */
function all() {
  const de = v => /de-DE/i.test(v.lang), bad = v => broken.has(v.name);
  try { return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => bad(a) - bad(b) || de(b) - de(a)); } catch (e) { return []; }
}
const sound = () => document.dispatchEvent(new Event('de:sound'));
/** Only when something is being read: a needless cancel() disturbs the microphone on an iPad. */
const stop = () => { try { if (speechSynthesis.speaking || speechSynthesis.pending || live.size) { live.clear(); speechSynthesis.cancel(); sound(); } } catch (e) { /* no speech here */ } };

/**
 * Queues one text; gives true when it has been read (or stopped), false if the device
 * could not. A voice that fails, such as an online one without internet, is only used
 * again if there is no other, and a single text is read once more with the next voice.
 * All sentences of a page are queued at once, which iPad Safari needs (it only speaks
 * what was started from a tap).
 * o: {voice, pitch, rate, onstart}
 */
function speak(text, o = {}) {
  return new Promise(done => {
    let u;
    const resolve = (ok = true) => { live.delete(u); sound(); done(ok); };
    const say = (v, again) => {
      u = new SpeechSynthesisUtterance(text); live.add(u); sound();
      u.lang = 'de-DE'; u.rate = o.rate || .9; u.pitch = o.pitch || 1;
      if (v) u.voice = v;
      if (o.onstart) u.onstart = o.onstart;
      u.onend = () => resolve();
      u.onerror = e => {
        if (/interrupted|canceled/.test(e.error)) return resolve();
        if (v && e.error !== 'not-allowed') broken.add(v.name);
        const next = all()[0];
        if (again && next && !broken.has(next.name) && live.size === 1) { live.delete(u); return say(next, false); }
        if (v && !logged.has(e.error)) { logged.add(e.error); DE.log('voice-error', { error: e.error }); }   // without a German voice nothing is broken
        resolve(false);
      };
      speechSynthesis.speak(u);
    };
    try { say(o.voice || all()[0], true); }
    catch (e) { if (available()) DE.log('voice-error', { error: e.message }); resolve(false); }
  });
}
const available = () => all().length > 0;
return { all, speak, stop, available, onchange(f) { try { speechSynthesis.onvoiceschanged = f; } catch (e) { /* no speech here */ } } };
})();
