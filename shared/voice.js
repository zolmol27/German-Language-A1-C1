/* ==========================================================================
   German text to speech with the device's own voice: DE.voice.
   Used to read stories, words and listening documents aloud.
   Every time the page makes a sound it sends the event "de:sound", because
   Apple's speech recogniser needs to know (see mic.js).
   ========================================================================== */
DE.voice = (function () {
'use strict';
const live = new Set();   // texts being read or waiting (keeping them also stops browsers from forgetting their end)
/** German voices on this device, those from Germany first. */
function all() {
  try { return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => /de-DE/i.test(b.lang) - /de-DE/i.test(a.lang)); } catch (e) { return []; }
}
const sound = () => document.dispatchEvent(new Event('de:sound'));
/** Only when something is being read: a needless cancel() disturbs the microphone on an iPad. */
const stop = () => { try { if (speechSynthesis.speaking || speechSynthesis.pending || live.size) { live.clear(); speechSynthesis.cancel(); sound(); } } catch (e) { /* no speech here */ } };

/**
 * Queues one text and returns when it is over. All sentences of a page are queued
 * at once, which iPad Safari needs (it only speaks what was started from a tap).
 * o: {voice, pitch, rate, onstart}
 */
function speak(text, o = {}) {
  return new Promise(done => {
    let u;
    const resolve = () => { live.delete(u); sound(); done(); };
    try {
      u = new SpeechSynthesisUtterance(text); live.add(u); sound();
      u.lang = 'de-DE'; u.rate = o.rate || .9; u.pitch = o.pitch || 1;
      const v = o.voice || all()[0]; if (v) u.voice = v;
      if (o.onstart) u.onstart = o.onstart;
      u.onend = resolve;
      u.onerror = e => { if (!/interrupted|canceled/.test(e.error)) DE.log('voice-error', { error: e.error }); resolve(); };
      speechSynthesis.speak(u);
    } catch (e) { DE.log('voice-error', { error: e.message }); resolve(); }
  });
}
return { all, speak, stop, available: () => all().length > 0, onchange(f) { try { speechSynthesis.onvoiceschanged = f; } catch (e) { /* no speech here */ } } };
})();
