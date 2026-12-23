/* ==========================================================================
   A small problem log: DE.log(event, details).

   - Kept in this browser only (localStorage), the last 200 lines. Nothing is
     sent anywhere on the web.
   - DE.log.problems() are the lines that are real problems of this version.
     The other lines are notes: how the microphone was used, errors of browser
     extensions, and lines from older versions.
   - Read it, copy it or download it at the bottom of the roadmap page.
   - When the site runs from  node tools/serve.js  on a computer, each line is
     also written to logs/ there. That folder is never committed to git.
   - Script errors are caught by themselves. Never log what the learner says
     or writes: only what happened (state, error code, length).
   ========================================================================== */
(function () {
'use strict';
const KEY = 'log', MAX = 200;
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // maybe tools/serve.js
const page = location.pathname.split('/').pop() || 'index.html';

function log(event, details) {
  const line = Object.assign({ at: new Date().toISOString(), v: DE.VERSION, page, event }, details);
  const all = log.all(); all.push(line);
  DE.store.set(KEY, all.slice(-MAX));
  if (LOCAL) try { fetch('/__log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(line), keepalive: true }).catch(() => {}); } catch (e) { /* another server */ }
}
log.all = () => { const a = DE.store.get(KEY); return Array.isArray(a) ? a : []; };
const CALM = /^(words|no words|left)$/;   // how an answer may end when nothing is wrong
const isProblem = x => x.event === 'script-error' || x.event === 'voice-error' || x.event === 'recorder-error' && x.error !== 'used the raw sound' || x.event === 'mic-answer' && !CALM.test(x.result);
log.problems = () => log.all().filter(x => x.v === DE.VERSION && isProblem(x));
log.clear = () => DE.store.set(KEY, []);
/** The whole log as text, one JSON line per event, with the device on the first line. */
log.text = () => [{ version: DE.VERSION, device: DE.platform.device, on: DE.platform.browser, browser: navigator.userAgent, from: location.protocol }, ...log.all()].map(x => JSON.stringify(x)).join('\n');
log.download = () => {
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([log.text()], { type: 'text/plain' }));
  a.href = url; a.download = `deutsch-${new Date().toISOString().slice(0, 10)}.log`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
DE.log = log;

const where = (file, line) => (file || '').split('/').pop() + ':' + (line || 0);
let outside = false;   // errors of extensions are logged once per page, or they would fill the log
addEventListener('error', e => {
  if (!e.message) return;
  const own = DE.ownError(e);
  if (own || !outside) log(own ? 'script-error' : 'outside-error', { message: e.message, where: where(e.filename, e.lineno) });
  if (!own) outside = true;
});
addEventListener('unhandledrejection', e => {
  const r = e.reason, own = !(r && r.stack && /-extension:|webkit-masked-url/.test(r.stack));
  if (own || !outside) log(own ? 'script-error' : 'outside-error', { message: String(r && r.message || r) });
  if (!own) outside = true;
});
})();
