/* ==========================================================================
   The roadmap page (index.html).

   1. Draws the plan as five underground lines, A1 to C1 (levels.js, plan_*.js).
   2. Finds out which chapters exist: it loads chapters/chNN.js for every
      planned chapter. A file that loads is a built chapter; one that fails
      simply isn't there yet. This works offline and on a web host.
   3. Shows each built chapter's progress from what the chapter page saved.
   4. For every chapter, makes the prompt that builds it (shared/prompts.js).
   5. Two more views: grammar by level (drawn from the G items of SYLLABUS),
      and every word of the built chapters, by chapter, with a word counter.
      The speaking training is a page of its own (training.html).
   6. The microphone test (shared/speech_check.js).
   7. At the bottom: the version and the problem log (shared/log.js).
   ========================================================================== */
(function(){
'use strict';
// A page kept by the browser from before version 1.2 has no theme.js: fetch the page again, once
if (!DE.theme) {
  let tried = true; try { tried = sessionStorage.getItem('deB:fresh'); sessionStorage.setItem('deB:fresh', '1'); } catch (e) {}
  if (!tried && window.fetch) { window.Workbook = window.Workbook || { chapter() {} }; fetch(location.href.split('#')[0], { cache: 'reload' }).then(() => location.reload(), () => location.reload()); return; }
  DE.theme = { html: () => '' };
}
const {$,$$,esc,store:LS}=DE;
const typo=s=>String(s).replace(/'/g,'’');
let L=LS.get('lang')==='hu'?'hu':'en';
const HU={'German from A1 to C1, to say it and not only to understand it. Fifty short stories, each with its connectors, its verbs and something to say out loud. From B2 on it is about work, projects and interviews.':'Német A1-től C1-ig, hogy ne csak értsd, hanem mondd is. Ötven rövid történet, mindegyikben kötőszók, vonzatos igék és valami, amit hangosan kell elmondani. A B2-től a munkáról, projektekről és állásinterjúkról szól.',
'“Out with the language!” is what Germans say when it’s time to spit it out.':'„Ki a nyelvvel!” Így mondják a németek, amikor ideje kibökni valamit.',
'Speaking training':'Beszédtréning','Ten minutes a day: see a sentence, say it in German before the clock runs out. Verbs with their prepositions, connectors, interview questions.':'Napi tíz perc: látsz egy mondatot, és kimondod németül, mielőtt lejár az idő. Vonzatos igék, kötőszók, interjúkérdések.',
'Start training':'Tréning indítása','{n} cards are waiting today':'Ma {n} kártya vár','Connectors':'Kötőszók','Verbs with their preposition':'Igék a vonzatukkal',
'Translations in':'Fordítás nyelve','Continue with chapter {n}':'Folytatás: {n}. fejezet','Start with chapter {n}':'Kezdés: {n}. fejezet','Start from zero: chapter {n}':'Kezdés a nulláról: {n}. fejezet','I know some German: chapter {n}':'Tudok már valamennyit: {n}. fejezet','Verbs with an extra word':'Igék kiegészítő szóval','Planned: {n} chapters':'Tervben: {n} fejezet',
'chapters ready':'fejezet kész','done in the ready chapters':'megoldva a kész fejezetekben',
'Line {l}':'{l}-es vonal','{name}: chapters {a} to {b}':'{name}: {a}–{b}. fejezet','Levels':'Szintek','Challenge':'Kihívás',
'What you can do after {l}':'Amit az {l} után tudsz','Ticked when the chapters that teach it are finished.':'Kipipálva, ha az ezt tanító fejezeteket befejezted.','Chapter':'Fejezet',
'Not built yet':'Még nincs kész','Ready':'Kész','{p}% done':'{p}% kész','Open chapter {n}':'A(z) {n}. fejezet megnyitása','Grammar':'Nyelvtan','Theme':'Téma','Your progress':'Haladásod',
'Make the prompt to build it':'Készítsd el a promptot','Make the prompt to rebuild it':'Prompt az újraépítéshez',
'Story idea (leave empty to use the one above)':'Történetötlet (ha üres, a fenti marad)','Words you want among the 40 (optional)':'Szavak, amelyek legyenek a 40 között (nem kötelező)',
'Other wishes (optional)':'Egyéb kívánságok (nem kötelező)','Review words from earlier chapters':'Korábbi fejezetek szavainak ismétlése','The prompt':'A prompt',
'Copy the prompt':'Prompt másolása','Copied. Paste it into a new Claude chat and attach this folder as a zip.':'Kimásolva. Illeszd be egy új Claude-csevegésbe, és csatold ezt a mappát zipként.',
'Select the text and copy it.':'Jelöld ki a szöveget, és másold ki.',
'How to add a chapter':'Új fejezet hozzáadása','Open the chapter on its line and make the prompt.':'Nyisd meg a fejezetet a vonalon, és készítsd el a promptot.',
'Start a new Claude chat, paste the prompt and attach this whole folder as a zip.':'Indíts új Claude-csevegést, illeszd be a promptot, és csatold az egész mappát zipként.',
'Put the two files you get back (chNN.js and chNN.html) into the chapters folder. This page finds them by itself.':'A kapott két fájlt (chNN.js és chNN.html) tedd a chapters mappába. Ez az oldal magától megtalálja őket.',
'Story':'Történet','Words':'Szavak','Games':'Játékok','Gaps':'Pótlás','Build':'Építés','Translate':'Fordítás','Crossword':'Rejtvény','Write':'Írás','Connect':'Kötőszók','Talk':'Beszéd','Listening':'Hallás',
'Roadmap':'Útiterv','Grammar A1–C1':'Nyelvtan A1–C1','Vocabulary':'Szókincs','Microphone test':'Mikrofonteszt','Views':'Nézetek',
'Grammar by level':'Nyelvtan szintenként','What each level adds. The chapter numbers open the chapter that teaches each point; grey ones are planned.':'Mit adnak hozzá az egyes szintek. A fejezetszámok megnyitják azt a fejezetet, amely az adott pontot tanítja; a szürkék még csak tervben vannak.',
'chapter {n}':'{n}. fejezet','not built yet':'még nincs kész',
'All the words':'Az összes szó','The 40 words of every built chapter, by chapter. Tap a German word to hear it.':'Minden kész fejezet 40 szava, fejezetenként. Koppints egy német szóra, és meghallod.',
'words to learn':'tanulandó szó','in {n} chapters':'{n} fejezetben','words you got right in a test':'szó helyes a tesztben','Search in German, English or Hungarian':'Keresés németül, angolul vagy magyarul',
'No word matches.':'Nincs találat.','{a} of {b} right in the test':'{a}/{b} helyes a tesztben','from chapter {n}':'a(z) {n}. fejezetből','Build a chapter to see its words here.':'Készíts el egy fejezetet, és itt megjelennek a szavai.',
'Version {v}':'{v} verzió','What changed':'Mi változott','Problem log':'Hibanapló',
'If something goes wrong, such as the microphone, the details are written here. They stay on this device and never contain your answers.':'Ha valami nem működik, például a mikrofon, a részletek ide kerülnek. Ezen az eszközön maradnak, és soha nem tartalmazzák a válaszaidat.',
'Nothing has gone wrong so far.':'Eddig nem volt hiba.','The lines below are only notes, or come from an older version.':'Az alábbi sorok csak jegyzetek, vagy egy régebbi verzióból valók.',
'The page itself has a mistake. Copy the log and paste it into a Claude chat, so it can be fixed.':'Magában az oldalban van hiba. Másold ki a naplót, és illeszd be egy Claude-csevegésbe, hogy ki lehessen javítani.','The device could not read German aloud. Reload the page. If it happens again, add a German voice in the settings of the device.':'Az eszköz nem tudta németül felolvasni a szöveget. Töltsd újra az oldalt. Ha megint előfordul, adj hozzá német hangot az eszköz beállításaiban.','The browser would not play your recording. Record it once more.':'A böngésző nem játszotta le a felvételt. Vedd fel még egyszer.',
'This device has no German voice, so it can’t read the words aloud. On an iPad, add one in Settings, Accessibility, Spoken Content, Voices.':'Ezen az eszközön nincs német hang, ezért nem tudja felolvasni a szavakat. iPaden itt adhatsz hozzá: Beállítások, Kisegítő lehetőségek, Felolvasott tartalom, Hangok.','Download the log':'Napló letöltése','Copy the log':'Napló másolása','Clear the log':'Napló törlése','Copied.':'Kimásolva.',
'e.g. a small mystery at a train station':'pl. egy kis rejtély egy vasútállomáson','e.g. more speaking practice, a funny ending':'pl. több beszédgyakorlás, vicces befejezés'};
const t=(s,v)=>{let o=L==='hu'&&HU[s]||s;if(v)for(const k in v)o=o.split('{'+k+'}').join(v[k]);return o};
const X=v=>v==null?'':typeof v==='string'?v:(L==='hu'&&v.hu||v.en||'');
const TABS=[['story','Story'],['grammar','Grammar'],['words','Words'],['games','Games'],['gaps','Gaps'],['build','Build'],['connect','Connect'],['translate','Translate'],['talk','Talk'],['listen','Listening'],['crossword','Crossword'],['write','Write']];
const REPO='https://github.com/zolmol27/German-Language-A1-C1';
const R=window.ROADMAP,built={},open=new Set(),asked=new Set(),wish={};
const VIEWS=[['map','Roadmap'],['grammar','Grammar A1–C1'],['words','Vocabulary'],['speech','Microphone test']];
let view=VIEWS.some(v=>v[0]===location.hash.slice(1))?location.hash.slice(1):'map',query='';
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,"'");

// Each chapter file calls Workbook.chapter(); on this page that only registers it
window.Workbook={chapter(c){built[c.id]=c}};
let pending=R.length;
R.forEach(c=>{const s=document.createElement('script');s.src='chapters/'+c.id+'.js?v='+DE.VERSION;
  s.onload=s.onerror=()=>{s.remove();if(--pending===0)draw()};document.head.appendChild(s)});
setTimeout(()=>{if(pending>0)draw()},8000);   // a file that hangs must not keep the page empty; it is drawn again when all have answered

const sum=c=>LS.get('s:'+c.id+':'+L);                 // saved by the chapter page
const pct=c=>{const s=sum(c);return s&&s.n?Math.round(s.d/s.n*100):0};

function station(c){
  const b=!!built[c.id],p=pct(c),s=sum(c),isOpen=open.has(c.id);
  return`<li class="st${b?'':' todo'}${c.review?' star':''}" style="--p:${p}">
  <button type="button" class="stb" aria-expanded="${isOpen}" aria-controls="d-${c.id}" data-st="${c.id}">
    <span class="dot" aria-hidden="true"><b>${c.n}</b></span>
    <span class="txt">${c.review?`<em class="badge">${t('Challenge')}</em>`:''}<strong lang="de">${esc(typo(c.title))}</strong><span>${esc(X(c.titles))}</span><small>${esc(X(c.focus))}</small></span>
    <span class="tag">${b?(p?t('{p}% done',{p}):t('Ready')):t('Not built yet')}</span></button>
  <div class="det" id="d-${c.id}" ${isOpen?'':'hidden'}>
    <p class="idea">${esc(X(c.idea))}</p>
    <h4>${t('Grammar')}</h4><ul>${c.grammar.map(g=>`<li>${esc(X(g))}</li>`).join('')}</ul>
    <h4>${t('Connectors')}</h4><p class="tags" lang="de">${c.conn.map(x=>`<span>${esc(x)}</span>`).join('')}</p>
    <h4>${t(c.level[0]==='A'?'Verbs with an extra word':'Verbs with their preposition')}</h4><p class="tags" lang="de">${c.vp.map(x=>`<span>${esc(x)}</span>`).join('')}</p>
    <h4>${t('Theme')}</h4><p>${esc(X(c.theme))}</p>
    ${b&&s?`<h4>${t('Your progress')}</h4><div class="bars">${TABS.map(([k,n])=>{const[a,z]=(s.tabs||{})[k]||[0,0];return`<div><span>${t(n)}</span><i style="--w:${z?a/z*100:0}%"></i><em>${a}/${z}</em></div>`}).join('')}</div>`:''}
    <div class="btns">${b?`<a class="btn" href="chapters/${c.id}.html">${t('Open chapter {n}',{n:c.n})}</a>`:''}<button type="button" class="${b?'alt':''}" data-ask="${c.id}" aria-expanded="${asked.has(c.id)}">${t(b?'Make the prompt to rebuild it':'Make the prompt to build it')}</button></div>
    ${asked.has(c.id)?promptBox(c):''}
  </div></li>`}

function promptBox(c){const w=wish[c.id]||(wish[c.id]={idea:'',words:'',wishes:'',review:true});
  return`<form class="pg" data-pg="${c.id}" onsubmit="return false">
    <label><span>${t('Story idea (leave empty to use the one above)')}</span><textarea id="idea-${c.id}" data-f="idea" rows="2">${esc(w.idea)}</textarea></label>
    <label><span>${t('Words you want among the 40 (optional)')}</span><input id="words-${c.id}" data-f="words" value="${esc(w.words)}"></label>
    <label><span>${t('Other wishes (optional)')}</span><input id="wishes-${c.id}" data-f="wishes" value="${esc(w.wishes)}" placeholder="${esc(t('e.g. more speaking practice, a funny ending'))}"></label>
    <label class="chk"><input type="checkbox" id="review-${c.id}" data-f="review" ${w.review?'checked':''}><span>${t('Review words from earlier chapters')}</span></label>
    <label><span>${t('The prompt')}</span><textarea class="out" id="out-${c.id}" rows="12" readonly>${esc(Prompts.chapter(c.n,w,built))}</textarea></label>
    <div class="btns"><button type="button" data-copy="${c.id}">${t('Copy the prompt')}</button><p class="note" role="status"></p></div></form>`}

// The level's "can do" list: ticked when every chapter that covers it is 80% done
function cando(lv){const items=(window.SYLLABUS[lv]||[]).filter(x=>x.k==='C');
  return`<details class="cando"><summary>${t('What you can do after {l}',{l:lv})}</summary><p class="lead">${t('Ticked when the chapters that teach it are finished.')}</p><ul>${items.map(x=>{const ch=R.filter(c=>(c.covers||[]).includes(x.id)),done=ch.length&&ch.every(c=>built[c.id]&&pct(c)>=80);
    return`<li class="${done?'yes':''}"><span aria-hidden="true">${done?'✓':''}</span>${esc(X(x))} <small>${ch.map(c=>c.n).join(', ')}</small></li>`}).join('')}</ul></details>`}

function draw(){
  DE.speechCheck.close();
  document.documentElement.lang=L;
  setTimeout(()=>{if(view==='words'&&query)filter()});
  const ready=R.filter(c=>built[c.id]),done=ready.length?Math.round(ready.reduce((n,c)=>n+pct(c),0)/ready.length):0;
  const last=R.find(c=>c.id===LS.get('last')&&built[c.id])||ready.find(c=>pct(c)<100)||ready[0];
  // Nothing opened and nothing done yet: offer both places where the course can begin (levels.js, "start"), from zero and with some German
  const starts=LS.get('last')||ready.some(c=>pct(c))?[]:LEVELS.filter(l=>l.start).map(l=>ready.find(c=>c.n===l.chapters[0])).filter(Boolean);
  $('#app').innerHTML=`
<header class="hero"><div class="wrap"><div class="top">
  <div><h1 lang="de">Raus mit der Sprache!</h1><p class="sub">${t('German from A1 to C1, to say it and not only to understand it. Fifty short stories, each with its connectors, its verbs and something to say out loud. From B2 on it is about work, projects and interviews.')}</p><p class="idiom">${t('“Out with the language!” is what Germans say when it’s time to spit it out.')}</p></div>
  <div class="acts2">${DE.theme.html(L)}<div class="langs" role="group" aria-label="${t('Translations in')}"><button type="button" data-lang="en" lang="en" aria-pressed="${L==='en'}">English</button><button type="button" data-lang="hu" lang="hu" aria-pressed="${L==='hu'}">Magyar</button></div></div></div>
  <div class="stats"><p><b>${ready.length}/${R.length}</b> ${t('chapters ready')}</p><p><b>${done}%</b> ${t('done in the ready chapters')}</p>
  ${starts.length>1?`<div class="starts">${starts.map(c=>`<a class="btn big" href="chapters/${c.id}.html">${t(c.n===1?'Start from zero: chapter {n}':'I know some German: chapter {n}',{n:c.n})}</a>`).join('')}</div>`
    :last?`<a class="btn big" href="chapters/${last.id}.html">${t(pct(last)?'Continue with chapter {n}':'Start with chapter {n}',{n:last.n})}</a>`:''}</div>
  <a class="drillCard" href="training.html"><span><b>${t('Speaking training')}</b><span>${t('Ten minutes a day: see a sentence, say it in German before the clock runs out. Verbs with their prepositions, connectors, interview questions.')}</span>${waiting()?`<em>${t('{n} cards are waiting today',{n:waiting()})}</em>`:''}</span><span class="btn">${t('Start training')}</span></a></div></header>
<nav class="wrap views" role="tablist" aria-label="${t('Views')}">${VIEWS.map(([k,n])=>`<button type="button" role="tab" data-view="${k}" aria-selected="${view===k}">${t(n)}</button>`).join('')}</nav>
${view==='grammar'?grammarView():view==='words'?wordsView():view==='speech'?`<main class="wrap mt"><div class="sheet sc" id="speechCheck"></div></main><footer class="wrap how">${about()}</footer>`:`<nav class="wrap jump" aria-label="${t('Levels')}">${LEVELS.map(({id})=>`<a href="#line-${id}" class="pill lv-${id.toLowerCase()}">${id}</a>`).join('')}</nav>
<main class="wrap map">${LEVELS.map(line).join('')}</main>
<footer class="wrap how"><h2>${t('How to add a chapter')}</h2><ol>${['Open the chapter on its line and make the prompt.','Start a new Claude chat, paste the prompt and attach this whole folder as a zip.','Put the two files you get back (chNN.js and chNN.html) into the chapters folder. This page finds them by itself.'].map(s=>`<li>${t(s)}</li>`).join('')}</ol>${about()}</footer>`}`;
  if(view==='speech')DE.speechCheck.open($('#speechCheck'),L)}

/** Cards of the speaking training that are due today (saved by shared/training.js). */
function waiting(){const d=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);return Object.values((LS.get('train')||{}).cards||{}).filter(c=>c.d<=d).length}

/** One line: a level with its ten stations. While no chapter of it is ready, the plan is folded up. */
const unfolded=new Set();
function line({id,name,about,chapters:[a,b]}){const mine=R.filter(c=>c.level===id),ready=mine.some(c=>built[c.id]),list=`<ol class="stations">${mine.map(station).join('')}</ol>`;
  return`<section class="lineCard lv-${id.toLowerCase()}" id="line-${id}"><h2><span class="pill">${id}</span>${t('Line {l}',{l:id})}</h2><p class="lead">${t('{name}: chapters {a} to {b}',{name:X(name),a,b})}. ${esc(X(about))}</p>${ready?list:`<details class="planned" data-plan="${id}" ${unfolded.has(id)?'open':''}><summary>${t('Planned: {n} chapters',{n:mine.length})}</summary>${list}</details>`}${cando(id)}</section>`}

/* ---------- Version and problem log ---------- */
const WHY={'script-error':'The page itself has a mistake. Copy the log and paste it into a Claude chat, so it can be fixed.','voice-error':'The device could not read German aloud. Reload the page. If it happens again, add a German voice in the settings of the device.',playback:'The browser would not play your recording. Record it once more.'};
/** Each kind of problem once, the newest first, with what to do about it. */
function problems(){const seen=new Map();DE.log.problems().reverse().forEach(x=>{const k=x.event==='mic-answer'?x.result:x.error==='playback'?x.error:x.event==='recorder-error'?x.error:x.event;if(!seen.has(k))seen.set(k,x)});
  return[...seen].map(([k,x])=>`<li>${WHY[k]?t(WHY[k]):esc(DE.speechText('err-'+k,L))}<small>${esc(new Date(x.at).toLocaleString(L))}</small></li>`).join('')}
function about(){const n=DE.log.all().length,bad=DE.log.problems().length;
  return`<p class="ver">${t('Version {v}',{v:DE.VERSION})} · <a href="${REPO}/blob/main/CHANGELOG.md">${t('What changed')}</a></p>
  <details class="logbox"><summary>${t('Problem log')} (${bad})</summary><p class="lead">${t('If something goes wrong, such as the microphone, the details are written here. They stay on this device and never contain your answers.')}</p>
  ${bad?`<ul>${problems()}</ul>`:`<p>${t('Nothing has gone wrong so far.')}${n?' '+t('The lines below are only notes, or come from an older version.'):''}</p>`}
  ${n?`<pre tabindex="0">${esc(DE.log.text())}</pre><div class="btns"><button type="button" data-log="download">${t('Download the log')}</button><button type="button" class="alt" data-log="copy">${t('Copy the log')}</button><button type="button" class="alt" data-log="clear">${t('Clear the log')}</button><p class="note" role="status"></p></div>`:''}</details>`}
function logAction(b){const box=b.closest('.logbox'),note=$('.note',box);
  if(b.dataset.log==='download')DE.log.download();
  if(b.dataset.log==='copy')copy($('pre',box),DE.log.text(),note,'Copied.');
  if(b.dataset.log==='clear'){DE.log.clear();draw();$('.logbox').open=true}}

/** Copies text; if the browser refuses, selects it on the page so it can be copied by hand. */
function copy(el,text,note,done){
  const manual=()=>{getSelection().selectAllChildren(el);if(el.select){el.focus();el.select()}note.textContent=t('Select the text and copy it.')};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(()=>{note.textContent=t(done)},manual);else manual()}

/* ---------- Grammar by level: the G items of SYLLABUS and the chapters that cover them ---------- */
function grammarView(){
  const chip=c=>built[c.id]?`<a class="chch" href="chapters/${c.id}.html#grammar">${t('chapter {n}',{n:c.n})}</a>`:`<span class="chch off" title="${t('not built yet')}">${t('chapter {n}',{n:c.n})}</span>`;
  return`<main class="wrap gl"><h2>${t('Grammar by level')}</h2><p class="lead">${t('What each level adds. The chapter numbers open the chapter that teaches each point; grey ones are planned.')}</p>
  <p class="jump">${LEVELS.map(({id})=>`<a href="#lv-${id}" class="pill lv-${id.toLowerCase()}">${id}</a>`).join('')}</p>
  ${LEVELS.map(l=>`<section class="lvCard lv-${l.id.toLowerCase()}" id="lv-${l.id}"><h3><span class="pill">${l.id}</span>${esc(X(l.name))}</h3>
    <p class="can">${esc(X(l.about))}</p>
    <ul class="ggrid">${SYLLABUS[l.id].filter(x=>x.k==='G').map(i=>`<li><span>${esc(X(i))}</span><i lang="de">${esc(typo(i.ex))}</i><span class="chs">${R.filter(c=>c.covers.includes(i.id)).map(chip).join('')}</span></li>`).join('')}</ul></section>`).join('')}</main>`}

/* ---------- Vocabulary: every word of the built chapters ---------- */
function vocabData(){
  const first=new Map();let total=0,right=0;
  const ch=R.filter(c=>built[c.id]).map(c=>{
    const P=LS.get('p:'+c.id+':'+L)||{},ok=P.words||{};let i=0,got=0;
    const groups=built[c.id].vocab.map(g=>({name:g.name,words:g.words.map(w=>{const k=norm(w.de),from=first.has(k)?first.get(k):(first.set(k,c.n),null),r=!!(ok[i++]||{}).ok;
      if(r)got++;if(from==null){total++;if(r)right++}return{w,from,r}})}));
    return{c,groups,got,n:i}});
  return{ch,total,right}}
function wordsView(){
  const{ch,total,right}=vocabData();
  if(!ch.length)return`<main class="wrap vw"><p>${t('Build a chapter to see its words here.')}</p></main>`;
  return`<main class="wrap vw"><h2>${t('All the words')}</h2>
  <div class="stats wc"><p><b>${total}</b> ${t('words to learn')} ${t('in {n} chapters',{n:ch.length})}</p><p><b>${right}</b> ${t('words you got right in a test')}</p></div>
  <p class="lead">${t('The 40 words of every built chapter, by chapter. Tap a German word to hear it.')}</p>
  <label class="search"><span class="sr">${t('Search in German, English or Hungarian')}</span><input type="search" id="wq" placeholder="${t('Search in German, English or Hungarian')}" value="${esc(query)}" autocomplete="off"></label>
  <p class="none" hidden>${t('No word matches.')}</p>
  ${ch.map(({c,groups,got,n})=>`<details class="vch" data-ch="${c.n}"><summary><span class="pill lv-${c.level.toLowerCase()}">${c.n}</span><strong lang="de">${esc(typo(c.title))}</strong><span>${esc(X(c.titles))}</span><em>${t('{a} of {b} right in the test',{a:got,b:n})}</em></summary>
    ${groups.map(g=>`<h4>${esc(X(g.name))}</h4><ul class="wl">${g.words.map(({w,from,r})=>`<li class="${r?'ok':''}" data-s="${esc(norm([w.de,w.en,w.hu].join(' ')))}"><button type="button" class="wde" lang="de" data-hear="${esc(w.de)}">${esc(typo(w.de))}</button><span>${esc(L==='hu'&&w.hu||w.en)}</span>${from?`<small>${t('from chapter {n}',{n:from})}</small>`:''}${r?'<b aria-label="✓">✓</b>':''}</li>`).join('')}</ul>`).join('')}</details>`).join('')}</main>`}
/** Shows only the words that match the search, and opens the chapters that hold them. */
function filter(){const q=norm(query.trim()),boxes=$$('.vch');let any=false;
  boxes.forEach(b=>{let n=0;$$('li',b).forEach(li=>{const m=!q||li.dataset.s.includes(q);li.hidden=!m;if(m)n++});
    b.hidden=!n;if(q)b.open=n>0;$$('h4',b).forEach(h=>{h.hidden=!$$('li:not([hidden])',h.nextElementSibling).length});if(n)any=true});
  const none=$('.vw .none');if(none)none.hidden=any}
document.addEventListener('click',e=>{
  const vw=e.target.closest('[data-view]');if(vw){view=vw.dataset.view;try{history.replaceState(null,'','#'+view)}catch(x){}draw();const b=$(`[data-view="${view}"]`);if(b)b.focus();return}
  const hr=e.target.closest('[data-hear]');if(hr){DE.voice.stop();DE.voice.speak(hr.dataset.hear).then(ok=>{const p=$('.vw>.lead');if(!ok&&p&&!DE.voice.available())p.textContent=t('This device has no German voice, so it can’t read the words aloud. On an iPad, add one in Settings, Accessibility, Spoken Content, Voices.')});return}
  const lg=e.target.closest('[data-log]');if(lg){logAction(lg);return}
  const lang=e.target.closest('[data-lang]');if(lang){L=lang.dataset.lang;LS.set('lang',L);draw();return}
  const st=e.target.closest('[data-st]');if(st){const id=st.dataset.st;open.has(id)?open.delete(id):open.add(id);redraw(id);return}
  const ask=e.target.closest('[data-ask]');if(ask){const id=ask.dataset.ask;asked.has(id)?asked.delete(id):asked.add(id);redraw(id);const f=$(`#idea-${id}`);if(f)f.focus();return}
  const cp=e.target.closest('[data-copy]');if(cp){const out=$('#out-'+cp.dataset.copy);
    copy(out,out.value,$('.note',cp.parentNode),'Copied. Paste it into a new Claude chat and attach this folder as a zip.')}});
// Keeps the prompt in step with the wishes typed into it
document.addEventListener('input',e=>{if(e.target.id==='wq'){query=e.target.value;filter();return}const f=e.target.dataset.f,form=e.target.closest('[data-pg]');if(!f||!form)return;const id=form.dataset.pg,w=wish[id];
  w[f]=f==='review'?e.target.checked:e.target.value;$('#out-'+id).value=Prompts.chapter(R.find(c=>c.id===id).n,w,built)});
function redraw(id){const li=$(`[data-st="${id}"]`).closest('li'),c=R.find(x=>x.id===id);li.outerHTML=station(c)}
// Remembers which plans are open when the page is drawn again
document.addEventListener('toggle',e=>{const id=e.target.dataset&&e.target.dataset.plan;if(id)e.target.open?unfolded.add(id):unfolded.delete(id)},true);
// A link or the back button can change the view
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(VIEWS.some(v=>v[0]===h)&&h!==view){view=h;draw()}});
// Coming back from a chapter: show its new progress
addEventListener('pageshow',e=>{if(e.persisted&&pending===0)draw()});
})();
