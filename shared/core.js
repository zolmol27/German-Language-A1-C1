/* ==========================================================================
   Core helpers, shared by the roadmap page and every chapter page.

   Everything shared lives on one global, DE. The other modules add to it:
     core.js          DE.VERSION, DE.$, DE.$$, DE.esc, DE.store   (this file, first, in the head)
     theme.js         DE.theme       day and night colours
     log.js           DE.log         a small problem log, kept in this browser
     platform.js      DE.platform    which browser and device, and how it behaves
     net.js           DE.net         is there an internet connection?
     transcript.js    DE.transcript  speech results to text (pure functions)
     speech_text.js   DE.speechText  every message about speaking, in two languages
     voice.js         DE.voice       German text to speech
     mic.js           DE.mic         German speech to text
     recorder.js      DE.recorder    records a voice to listen back
     speaking.js      DE.speaking    the Speak buttons of a chapter
     speech_check.js  DE.speechCheck the microphone test on the roadmap
   They are plain scripts, not ES modules, because browsers refuse to load
   modules when index.html is opened straight from a folder (file://).
   ========================================================================== */
window.DE = {
  /** Shown on the roadmap and written into every log. Bump it with CHANGELOG.md, then run node tools/stamp.js. */
  VERSION: '1.3.1',

  $: (sel, root = document) => root.querySelector(sel),
  $$: (sel, root = document) => [...root.querySelectorAll(sel)],

  /** Escapes text for use inside HTML. Every value from data goes through this. */
  esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),

  /**
   * Did this script error come from the site itself? Browser extensions run in the
   * page too; the browser reports their errors without a file, or with another address.
   */
  ownError(e) {
    if (/^ResizeObserver loop/.test(e.message)) return false;   // a harmless notice some extensions cause
    if (location.protocol === 'file:') return true;   // here browsers hide the file of every error
    try { return new URL(e.filename).origin === location.origin; } catch (x) { return false; }
  },

  /** localStorage that never throws (private browsing, full storage, corrupt data). */
  store: {
    get(k) { try { return JSON.parse(localStorage.getItem('deB:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('deB:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  }
};
