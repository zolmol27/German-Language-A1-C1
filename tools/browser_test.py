"""
Browser test: plays a chapter page for real, the way a learner would.

    python3 tools/browser_test.py ch22          one chapter
    python3 tools/browser_test.py all           every chapter in the folder

Needs Python with Playwright (pip install playwright) and Chrome or Chromium.
Pass --chrome /path/to/chrome if it isn't found on its own. Screenshots go to
tools/out/. Exit code 0 means every check passed. tools/speech_test.py
tests speaking on many devices (refusals, slow answers, no internet).

What it checks, for each chapter:
  1. The page loads without script errors.
  2. Every story word has a translation, in English and in Hungarian.
  3. Printed, each story page fills most of an A4 sheet and doesn't overflow.
  4. Every tab can be finished with the right answers, and reaches full marks:
     grammar, words, games (sort, memory, dialogue, spot, true/false), gaps,
     build, connect, translate, talk, listening, crossword, write.
  5. A wrong answer gets a helpful message, not a crash.
  6. In Hungarian, every exercise prompt and tab label is Hungarian.
  7. On a phone-sized screen no tab is wider than the screen.
  8. Speaking works for several sentences in a row with an iPad-like
     recogniser that never reports when it has stopped.
  9. The roadmap page finds the chapter and shows its progress.

    python3 tools/browser_test.py training      only the speaking training

The training page (training.html) is played as well: a round of cards with the
keyboard and with the microphone, the drills, the connectors, a talk, the lists
in both languages, and the sentences of a chapter that has been started.
The answer checker has its own test: node tools/unit_test.js
"""
import asyncio, json, os, re, sys, glob, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'out')
URL = 'file://' + ROOT.replace(' ', '%20') + '/'

# A recogniser that behaves like iPad Safari: a second one can't start while
# the first is alive, and stop() never reports an end. SAY holds what is "heard".
IPAD = '''(()=>{const LIST=a=>{const o={length:a.length,item:i=>a[i]};a.forEach((x,i)=>{o[i]=x});return o};let alive=null;window.SAY=[];window.SRlog=[];
class SR{start(){if(alive&&alive!==this)throw new DOMException('busy','InvalidStateError');alive=this;SRlog.push('start');
  setTimeout(()=>{this.onstart&&this.onstart();const said=SAY.shift()||'';const R=(t,f)=>{const x=LIST([{transcript:t}]);x.isFinal=f;return x};
  const w=said.split(' ');setTimeout(()=>this.onresult&&this.onresult({results:LIST([R(w.slice(0,2).join(' '),false)])}),60);
  setTimeout(()=>this.onresult&&this.onresult({results:LIST([R(said,false)])}),160)},30)}
 stop(){SRlog.push('stop')} abort(){SRlog.push('abort');if(alive===this)alive=null}}
window.SpeechRecognition=window.webkitSpeechRecognition=SR;
// Text to speech with two German voices; each utterance "plays" for 15 ms. SPOKEN logs what was said.
window.SPOKEN=[];const V=[{name:'Anna',lang:'de-DE'},{name:'Markus',lang:'de-DE'}];let q=[],busy=false;
const next=()=>{const u=q.shift();if(!u){busy=false;return}busy=true;SPOKEN.push({text:u.text,voice:u.voice&&u.voice.name,pitch:u.pitch});
  u.onstart&&u.onstart();setTimeout(()=>{u.onend&&u.onend();next()},15)};
window.SpeechSynthesisUtterance=class{constructor(t){this.text=t;this.pitch=1;this.rate=1}};
Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>V,speak:u=>{q.push(u);if(!busy)next()},cancel:()=>{q=[]},onvoiceschanged:null}})})()'''


class Report:
    def __init__(self, name):
        self.name, self.fails, self.passes = name, [], 0

    def ok(self, cond, what):
        if cond:
            self.passes += 1
        else:
            self.fails.append(what)
        return cond


def find_chrome(argv):
    if '--chrome' in argv:
        return argv[argv.index('--chrome') + 1]
    for p in ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe']:
        if os.path.exists(p):
            return p
    return None  # Playwright's own Chromium


async def score(pg, tab):
    a, b = await pg.evaluate(f"(()=>{{const t=document.querySelector('#t-{tab}').getAttribute('aria-label').match(/(\\d+)\\D+(\\d+)/);return [+t[1],+t[2]]}})()")
    return a, b


async def play(pg, S, r, cid=''):
    """Answers every exercise correctly and checks each tab reaches full marks."""
    async def full(tab):
        a, b = await score(pg, tab)
        r.ok(b > 0 and a == b, f'{tab}: {a} of {b} after answering everything correctly')

    # story
    for i in range(len(S['pages'])):
        await pg.click(f'[data-read="{i}"]')
    await full('story')

    # grammar drills (one wrong first, to check the message)
    await pg.click('#t-grammar')
    drills = [q for g in S['grammar'] for q in g['drill']]
    await pg.fill('#drill-0', 'xyz');
    await pg.press('#drill-0', 'Enter')
    msg = await pg.inner_text('[data-row="drill-0"] .msg')
    r.ok(len(msg) > 5, 'a wrong answer shows a message')
    for i, q in enumerate(drills):
        await pg.fill(f'#drill-{i}', q['a'])
        await pg.press(f'#drill-{i}', 'Enter')
    await full('grammar')

    # words
    await pg.click('#t-words')
    await pg.click('[data-mode=test]')
    V = [w for g in S['vocab'] for w in g['words']]
    for i, w in enumerate(V):
        await pg.fill(f'#words-{i}', w['de'])
        await pg.press(f'#words-{i}', 'Enter')
    await full('words')

    # games
    await pg.click('#t-games')
    for gi, g in enumerate(S['sort']):
        for ii, (w, b) in enumerate(g['items']):
            await pg.click(f'.sortbox[data-g="{gi}"] [data-si="{ii}"]')
            await pg.click(f'.sortbox[data-g="{gi}"] [data-bi="{b}"]')
    # memory: the engine tells the test where each pair lies
    cards = await pg.evaluate('Workbook._test.cards()')
    for w in sorted(set(c['w'] for c in cards)):
        a, b = [i for i, c in enumerate(cards) if c['w'] == w]
        await pg.click(f'[data-card="{a}"]'); await pg.click(f'[data-card="{b}"]')
    r.ok(await pg.locator('.card.got').count() == len(cards), 'memory: not every pair could be found')
    for i, d in enumerate(S['dialogues']):
        for j, line in enumerate(d['lines']):
            await pg.click(f'.dlg[data-d="{i}"] [data-line="{j}"]')
    for i, q in enumerate(S['spot']):
        ws, clean = q['de'].split(' '), lambda x: re.sub(r'[.,!?;:„“]', '', x).strip().lower()
        bad = [j for j, x in enumerate(ws) if clean(x) == clean(q['bad'])][0]
        await pg.click(f'[data-sp="{i}"][data-j="{bad}"]')
    for i, q in enumerate(S['truefalse']):
        await pg.click(f'[data-tf="{i}"][data-v="{str(q["ok"]).lower()}"]')
    await full('games')

    # gaps: the word bank, then typing
    await pg.click('#t-gaps')
    for i in range(len(S['pairs'])):
        await pg.click(f'#bank [data-w="{i}"]')
    for i, q in enumerate(S['gaps']):
        await pg.fill(f'#gaps-{i}', q['a']); await pg.press(f'#gaps-{i}', 'Enter')
    await full('gaps')

    # build: tap the tiles in sentence order
    await pg.click('#t-build')
    for i, q in enumerate(S['build']):
        n = len(re.sub(r'[.,!?;:„“]', '', q['de']).split())
        for _ in range(n):
            left = await pg.eval_on_selector_all(f'[data-b="{i}"] .tiles:not(.put) button', 'b=>b.map(x=>+x.dataset.t)')
            await pg.click(f'[data-b="{i}"] .tiles:not(.put) [data-t="{min(left)}"]')
    await full('build')

    # connect: pick the connector (one wrong first), then join the sentences
    await pg.click('#t-connect')
    for i, q in enumerate(S['choose']):
        await pg.click(f'[data-ch="{i}"][data-o="{q["a"]}"]')
    for i, q in enumerate(S['connect']):
        await pg.fill(f'#connect-{i}', q['de']); await pg.press(f'#connect-{i}', 'Enter')
    await pg.screenshot(path=os.path.join(OUT, f'{cid}-connect.png'), full_page=True)
    await full('connect')

    # talk: three rounds; the test lowers the 15 seconds a round needs to count
    await pg.click('#t-talk')
    await pg.screenshot(path=os.path.join(OUT, f'{cid}-talk.png'), full_page=True)
    await pg.evaluate('DE.talk.LIMITS.count=1')
    r.ok(await pg.locator('.phrase').count() == sum(len(x['say']) for x in S['talk']['steps']), 'talk: round 1 does not show every phrase')
    await pg.evaluate(f'SAY.push({json.dumps(S["talk"]["model"])})')
    await pg.click('[data-go]'); await pg.wait_for_timeout(700)
    r.ok(await pg.locator('.phrase.y').count() > 0, 'talk: no phrase turns green although it was said')
    await pg.click('[data-go]'); await pg.wait_for_selector('.after', timeout=6000)
    r.ok('words per minute' in await pg.inner_text('.after'), 'talk: no speed is shown after the round')
    await pg.check('[name=talkmode][value=clock]')
    for i in range(2):
        await pg.click('[data-go]'); await pg.wait_for_timeout(300)
        r.ok(await pg.locator('.help .phrase').count() == (len(S['talk']['words']) if i == 0 else 0), f'talk: round {i + 2} shows the wrong help')
        await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    await full('talk')

    # translate: type all but three; speak three in a row with the iPad-like recogniser
    await pg.click('#t-translate')
    spoken = [('translate', len(S['translate']) - 1), ('fromStory', 0), ('fromStory', len(S['fromStory']) - 1)]
    for k in ['translate', 'fromStory']:
        for i, q in enumerate(S[k]):
            if (k, i) in spoken: continue
            await pg.fill(f'#{k}-{i}', q['de']); await pg.press(f'#{k}-{i}', 'Enter')
    texts = [re.sub(r"[.!?]", '', S[k][i]['de']).replace("'", "'").strip() for k, i in spoken]
    await pg.evaluate(f'SAY.push(...{json.dumps(texts)})')
    for k, i in spoken:
        await pg.click(f'[data-mic="{k}-{i}"]')
        try:   # as soon as it is accepted; a recogniser that never ends takes about three seconds
            await pg.wait_for_function(f"document.querySelector('[data-row=\"{k}-{i}\"]').className==='ok'", timeout=4500)
            await pg.wait_for_function('!Workbook._test.state().rec', timeout=4500)
        except Exception:
            pass
        cls = await pg.get_attribute(f'[data-row="{k}-{i}"]', 'class')
        r.ok(cls == 'ok', f'speaking {k} {i + 1}: not accepted (heard "{await pg.input_value(f"#{k}-{i}")}")')
    await full('translate')

    # listening: locked until heard; each speaker keeps a voice; one wrong pick, redo, then all right
    if S.get('listening'):
        await pg.click('#t-listen')
        r.ok(await pg.locator('[data-lq="0-0"][disabled]').count() == 3, 'listening: the answers are open before the document is played')
        for i, d in enumerate(S['listening']):
            await pg.evaluate('SPOKEN.length=0')
            await pg.click(f'[data-play="{i}"]')
            await pg.wait_for_timeout(40 * len(d['lines']) + 300)
            said = await pg.evaluate('SPOKEN')
            r.ok(len(said) == len(d['lines']), f'listening {i + 1}: {len(said)} of {len(d["lines"])} lines were spoken')
            who = {}
            for l, x in zip(d['lines'], said):
                who.setdefault(l.get('who', ''), set()).add(x['voice'])
            r.ok(all(len(v) == 1 for v in who.values()), f'listening {i + 1}: a speaker changes voice')
            if len(who) > 1: r.ok(len(set().union(*who.values())) > 1, f'listening {i + 1}: two speakers share one voice')
        q0 = S['listening'][0]['questions'][0]
        await pg.click(f'[data-lq="0-0"][data-o="{(q0["a"] + 1) % 3}"]')
        r.ok('Not quite' in await pg.inner_text('[data-row="listen-0-0"] .msg'), 'listening: a wrong pick shows the right answer')
        await pg.click('#p-listen [data-act=redo]')
        for i, d in enumerate(S['listening']):
            for j, q in enumerate(d['questions']):
                await pg.click(f'[data-lq="{i}-{j}"][data-o="{q["a"]}"]')
            r.ok(await pg.locator(f'.doc[data-doc="{i}"] details:not([hidden])').count() == 1, f'listening {i + 1}: the transcript does not open after answering')
        for i, q in enumerate(S.get('dictation', [])):
            await pg.fill(f'#dictation-{i}', q['de']); await pg.press(f'#dictation-{i}', 'Enter')
        await pg.screenshot(path=os.path.join(OUT, f'{cid}-listen.png'), full_page=True)
        await full('listen')

    # crossword: reveal every word
    await pg.click('#t-crossword')
    n = await pg.locator('[data-clue]').count()
    r.ok(n >= 10, f'crossword: only {n} words placed')
    for k in range(n):
        await pg.click(f'[data-clue="{k}"]'); await pg.click('#cwWord')
    await full('crossword')

    # write: the example answers use every word
    await pg.click('#t-write')
    for i, w in enumerate(S['write']):
        await pg.fill(f'#write-{i}', w['model'])
    await full('write')


async def kept_page(browser, r):
    """After an update the browser may still have the old page: it must fetch itself again, not stay at "Loading"."""
    import re
    async def one(page):
        ctx = await browser.new_context(); pg = await ctx.new_page(); first = [True]
        async def serve(route):
            f = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0]; path = os.path.join(ROOT, f)
            if not os.path.exists(path): return await route.fulfill(status=404, body='')
            body = open(path, 'rb').read()
            if f == page and first[0]:   # the page as version 1.1 had it
                first[0] = False
                body = re.sub(r'\?v=[^"]*|<script src="[^"]*theme.js[^>]*></script>', '', body.decode()).encode()
            kind = {'.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html'}.get(os.path.splitext(f)[1], 'application/octet-stream')
            await route.fulfill(body=body, content_type=kind)
        await pg.route('http://kept.test/**', serve)
        await pg.goto('http://kept.test/' + page, wait_until='commit')
        try: await pg.wait_for_selector('[data-set-theme]', timeout=10000)
        except Exception: r.ok(False, f'an old {page} kept by the browser stays at "Loading"')
        else: r.ok(True, '')
        await ctx.close()
    for page in ['index.html', 'training.html', 'chapters/ch21.html']: await one(page)


async def day_and_night(browser, r):
    """The switch in the header: on every page, remembered, and printed pages stay white."""
    ground = 'getComputedStyle(document.body).backgroundColor'
    DAY, NIGHT = 'rgb(255, 205, 46)', 'rgb(26, 33, 68)'
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, color_scheme='light')
    pg = await ctx.new_page()
    await pg.goto(URL + 'index.html'); await pg.wait_for_timeout(900)
    r.ok(await pg.evaluate(ground) == DAY, 'day and night: does not follow the device (day)')
    await pg.click('[data-set-theme=dark]')
    r.ok(await pg.evaluate(ground) == NIGHT, 'day and night: the switch does nothing')
    for page in ['index.html', 'training.html', 'chapters/ch21.html']:
        await pg.goto(URL + page); await pg.wait_for_timeout(700)
        r.ok(await pg.evaluate(ground) == NIGHT, f'day and night: forgotten on {page}')
        r.ok(await pg.get_attribute('[data-set-theme=dark]', 'aria-pressed') == 'true', f'day and night: {page} presses the wrong button')
        r.ok(await pg.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, f'day and night: {page} is wider than the phone')
    await pg.click('[data-lang=hu]')
    r.ok(await pg.get_attribute('[data-set-theme=dark]', 'aria-label') == 'Éjszaka', 'day and night: not in Hungarian')
    await pg.emulate_media(media='print')
    r.ok(await pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()") == '#1a2350', 'day and night: prints in night colours')
    await pg.emulate_media(media='screen', color_scheme='dark')
    await pg.click('[data-set-theme=light]')
    r.ok(await pg.evaluate(ground) == DAY, 'day and night: day cannot be chosen on a dark device')
    await pg.click('[data-set-theme=dark]')
    r.ok(await pg.evaluate("document.documentElement.dataset.theme") is None, 'day and night: does not follow the device again')
    # a letter typed before a word was chosen (it once stopped the crossword)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.evaluate("location.hash='crossword'"); await pg.wait_for_timeout(200)
    await pg.evaluate("(i=>{i.value='a';i.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector('.cell input'))")
    r.ok(not errs and await pg.locator('.cell.hl').count() > 1, f'crossword: a letter typed before choosing a word fails {errs}')
    await ctx.close()


async def test_chapter(p, chrome, cid):
    r = Report(cid)
    browser = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else await p.chromium.launch()
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    await ctx.add_init_script(IPAD)
    pg = await ctx.new_page()
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    await pg.goto(URL + f'chapters/{cid}.html')
    await pg.wait_for_timeout(700)
    r.ok(await pg.locator('#banner').count() == 0, 'the page shows a problem banner: ' + (await pg.inner_text('#banner') if await pg.locator('#banner').count() else ''))
    S = await pg.evaluate('Workbook._test.state().S')

    # 2. translations on every word, both languages
    for lang in ['en', 'hu']:
        if lang == 'hu':
            await pg.click('[data-lang=hu]'); await pg.wait_for_timeout(150)
        missing = await pg.evaluate("[...document.querySelectorAll('#pages .w')].filter(w=>!w.dataset.g).map(w=>w.textContent)")
        r.ok(not missing, f'{lang}: words without a translation: {missing[:8]}')
    await pg.click('[data-lang=en]'); await pg.wait_for_timeout(150)
    under = await pg.locator('.w.k').count()
    r.ok(under >= 40, f'only {under} words underlined')
    await pg.screenshot(path=os.path.join(OUT, f'{cid}-story.png'), full_page=True)

    # 3. printing: each page fills an A4 sheet without overflowing
    await pg.set_viewport_size({'width': 794, 'height': 1123})   # an A4 sheet at 96 dpi
    await pg.emulate_media(media='print')
    fill = await pg.evaluate("""[...document.querySelectorAll('.page')].map(p=>{const ps=[...p.querySelectorAll('p')];const last=ps[ps.length-1].getBoundingClientRect(),box=p.getBoundingClientRect();
      const cs=getComputedStyle(p),inner=box.height-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);return {over:p.scrollHeight>p.clientHeight+2,fill:(last.bottom-box.top-parseFloat(cs.paddingTop))/inner}})""")
    for i, f in enumerate(fill):
        r.ok(not f['over'], f'printed page {i + 1} overflows its A4 sheet')
        r.ok(f['fill'] >= 0.78, f'printed page {i + 1} is only {f["fill"]:.0%} full (story too short)')
    await pg.pdf(path=os.path.join(OUT, f'{cid}-story.pdf'), prefer_css_page_size=True)
    await pg.emulate_media(media='screen')
    await pg.set_viewport_size({'width': 1280, 'height': 900})

    # 4–5. play every tab
    await play(pg, S, r, cid)
    await pg.click('#t-games'); await pg.screenshot(path=os.path.join(OUT, f'{cid}-games.png'), full_page=True)

    # 6. Hungarian prompts and labels
    await pg.click('[data-lang=hu]'); await pg.wait_for_timeout(150)
    labels = await pg.evaluate("[...document.querySelectorAll('#rope span')].map(s=>s.textContent)")
    r.ok(labels[0] == 'Történet' and labels[-1] == 'Írás', f'Hungarian tab labels: {labels}')
    en_left = await pg.evaluate("""(()=>{const S=Workbook._test.state().S;const items=[...S.drills,...S.pairs,...S.gaps,...S.build,...S.choose,...S.connect,...S.translate,...S.fromStory];
      const shown=[...document.querySelectorAll('.en')].map(e=>e.textContent);return items.filter(q=>!q.hu).map(q=>q.en)})()""")
    r.ok(not en_left, f'items without Hungarian: {en_left[:5]}')
    await pg.click('#t-grammar'); await pg.screenshot(path=os.path.join(OUT, f'{cid}-grammar-hu.png'), full_page=False)
    await pg.click('[data-lang=en]')

    # 1. no script errors
    r.ok(not errors, f'script errors: {errors[:3]}')
    await ctx.close()

    # 7. phone width
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
    pg = await ctx.new_page()
    await pg.goto(URL + f'chapters/{cid}.html'); await pg.wait_for_timeout(500)
    await pg.tap('.w.k >> nth=2'); await pg.wait_for_timeout(80)
    r.ok(await pg.is_visible('#tip'), 'tapping a word on a phone shows its translation')
    for k in ['story', 'grammar', 'words', 'games', 'gaps', 'build', 'connect', 'translate', 'talk'] + (['listen'] if S.get('listening') else []) + ['crossword', 'write']:
        await pg.evaluate(f"location.hash='{k}'"); await pg.wait_for_timeout(80)
        over = await pg.evaluate('document.documentElement.scrollWidth-innerWidth')
        r.ok(over <= 0, f'phone: the {k} tab is {over}px wider than the screen')
    await pg.screenshot(path=os.path.join(OUT, f'{cid}-phone.png'))
    await ctx.close()

    # 9. the roadmap finds it
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    pg = await ctx.new_page()
    await pg.goto(URL + 'index.html'); await pg.wait_for_timeout(900)
    r.ok(await pg.locator(f'.st:not(.todo) [data-st="{cid}"]').count() == 1, 'the roadmap does not show the chapter as built')
    if cid == 'ch21':   # the roadmap's other views, checked once
        await day_and_night(browser, r)
        await kept_page(browser, r)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        # a new visitor can begin from zero or with some German; after the first chapter there is one link to go on
        r.ok(await pg.evaluate("[...document.querySelectorAll('.starts a')].map(a=>a.getAttribute('href')).join()") == 'chapters/ch01.html,chapters/ch21.html', 'roadmap: a new visitor is not offered chapters 1 and 21')
        await pg.goto(URL + 'chapters/ch01.html'); await pg.wait_for_timeout(500)
        await pg.goto(URL + 'index.html'); await pg.wait_for_timeout(900)
        r.ok(await pg.locator('.starts').count() == 0 and await pg.locator('.stats a.btn[href="chapters/ch01.html"]').count() == 1, 'roadmap: the chapter opened last is not the one to go on with')
        r.ok(await pg.locator('.lineCard').count() == 5 and await pg.locator('.st').count() == 50, 'roadmap: not five lines with 50 chapters')
        levels = {(int(os.path.basename(f)[2:4]) - 1) // 10 for f in glob.glob(os.path.join(ROOT, 'chapters', 'ch[0-9][0-9].js'))}
        r.ok(await pg.locator('.planned:not([open])').count() == 5 - len(levels), 'roadmap: a level without chapters is not folded up')
        if len(levels) < 5:   # its plan opens, and so does a planned chapter in it
            await pg.click('.planned summary'); await pg.click('.planned[open] [data-st]'); await pg.wait_for_timeout(100)
            r.ok(await pg.locator('.planned[open] .det:not([hidden]) .idea').count() == 1, 'roadmap: a planned chapter does not open')
        r.ok(await pg.evaluate("Prompts.chapter(47,{},{}).includes(LEVELS[4].exam)"), 'roadmap: the prompt for a C1 chapter does not name its exam')
        r.ok(await pg.evaluate("(p=>p.includes('start from zero')&&p.includes('Lili')&&!p.includes('about Nora'))(Prompts.chapter(3,{},{}))"), 'roadmap: the prompt for an A1 chapter is not written for beginners')
        r.ok(await pg.locator('a[href="training.html"]').count() == 1, 'roadmap: no link to the speaking training')
        await pg.click('[data-view=speech]'); await pg.wait_for_timeout(200)
        gap = await pg.evaluate("document.querySelector('.sc').getBoundingClientRect().top-Math.max(...[...document.querySelectorAll('.views button')].map(b=>b.getBoundingClientRect().bottom))")
        r.ok(gap >= 16, f'microphone test: only {gap}px between the menu and the sheet')
        await pg.click('[data-view=map]')
        await pg.evaluate("DE.log('test',{note:'<b>'});DE.log('mic-answer',{result:'words'})"); await pg.reload(); await pg.wait_for_timeout(900)
        r.ok('(0)' in await pg.inner_text('.logbox summary'), 'problem log: a note is counted as a problem')
        await pg.evaluate("DE.log('mic-answer',{result:'nomic'});DE.log('mic-answer',{result:'nomic'})"); await pg.reload(); await pg.wait_for_timeout(900)
        r.ok('(2)' in await pg.inner_text('.logbox summary'), 'problem log: the problems are not counted')
        r.ok(await pg.locator('.logbox li').count() == 1 and 'No microphone' in await pg.text_content('.logbox li'), 'problem log: does not say once what to do')
        await pg.click('.logbox summary')
        r.ok('"note":"<b>"' in await pg.inner_text('.logbox pre'), 'problem log: the event is not shown')
        await pg.click('[data-log=clear]')
        r.ok(await pg.locator('.logbox pre').count() == 0, 'problem log: not cleared')
        await pg.click('[data-view=grammar]'); await pg.wait_for_timeout(200)
        r.ok(await pg.locator('.lvCard').count() == 5, 'grammar view: not five levels (A1 to C1)')
        r.ok(await pg.locator('.lvCard a.chch').count() > 3, 'grammar view: chapter links missing')
        await pg.screenshot(path=os.path.join(OUT, 'roadmap-grammar.png'))
        await pg.click('[data-view=words]'); await pg.wait_for_timeout(200)
        n = int(await pg.inner_text('.wc p:first-child b'))
        built = len(glob.glob(os.path.join(ROOT, 'chapters', 'ch[0-9][0-9].js')))
        items, again = await pg.locator('.wl li').count(), await pg.locator('.wl li small').count()   # a word from an earlier chapter says so
        r.ok(items == 40 * built and n == items - again, f'vocabulary view: {n} words counted, but {items} listed, {again} of them again ({built} chapters)')
        await pg.fill('#wq', 'verspatung'); await pg.wait_for_timeout(100)
        shown = await pg.locator('.wl li:not([hidden])').count()
        r.ok(1 <= shown <= 3, f'vocabulary search without the dots shows {shown} words')
        await pg.screenshot(path=os.path.join(OUT, 'roadmap-words.png'))
        await pg.click('[data-view=speech]'); await pg.wait_for_timeout(200)
        r.ok(await pg.locator('.chkStep').count() == 4, 'microphone test: not four steps')
        r.ok(not errs, f'roadmap views: script errors {errs[:2]}')
    await ctx.close()
    await browser.close()
    return r


async def test_training(p, chrome):
    """The speaking training: every view, a round of cards, the drills and a talk."""
    r = Report('training')
    browser = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else await p.chromium.launch()
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    await ctx.add_init_script(IPAD)
    pg = await ctx.new_page(); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name, **k: pg.screenshot(path=os.path.join(OUT, f'training-{name}.png'), **k)
    state = lambda js: pg.evaluate(f'(()=>{{const {{S,D,T}}=DE.training._test.state();return {js}}})()')
    await pg.goto(URL + 'training.html'); await pg.wait_for_timeout(300); await shot('today')

    # a round with the keyboard: one card not known (it comes back), one slowly, the others fluent
    await pg.uncheck('[data-flag=read]'); await pg.click('[data-start]'); await shot('front')
    first = await state('S.card.id')
    r.ok(await pg.locator('.bigSay').count() == 0, 'cards: the answer shows before the card is turned')
    await pg.keyboard.press('Space'); await pg.keyboard.press('1')
    await pg.keyboard.press('Space'); await shot('back'); await pg.keyboard.press('2')
    back = False
    for _ in range(12):
        if await state('S.done'): break
        back = back or await state('S.card.id') == first
        await pg.keyboard.press('Space'); await pg.keyboard.press('3')
    r.ok(back, 'cards: a card that was not known does not come back in the same round')
    r.ok(await state('S.done') and await state('S.results.length') == 10, 'cards: the round does not end after ten cards')
    r.ok(await state('Object.keys(T.cards).length') == 10, 'cards: ten cards were not saved')
    boxes = await state(f'[T.cards[{json.dumps(first)}].b, Object.values(T.cards).filter(c=>c.b===2).length]')
    r.ok(boxes == [1, 8], f'cards: wrong boxes after the round: {boxes}')
    await shot('done')
    await pg.click('[data-faster]'); r.ok(await state('S.sec') == 7, 'cards: "Same cards, faster" is not faster'); await pg.click('[data-stop]')

    # time runs out: the card turns by itself and "fluent" is off
    await state('(T.set.sec=1,1)'); await pg.click('[data-start]'); await pg.wait_for_timeout(1400)
    r.ok(await pg.locator('.postcard.open [data-rate="2"][disabled]').count() == 1, 'cards: when time is up the card does not turn, or "fluent" is still possible')
    await pg.click('[data-stop]'); await state('(T.set.sec=10,1)')

    # the microphone: a right sentence turns the card
    await pg.check('[data-flag=mic]'); await state('(T.set.decks=["v"],1)')
    await pg.evaluate("window.SAY=[];Object.defineProperty(SAY,'shift',{value:()=>DE.training._test.state().S.q.de.replace(/[*.,!?]/g,'')})")
    await pg.click('[data-start]')
    try:
        await pg.wait_for_selector('.rate .r2.hint', timeout=6000)
    except Exception:
        r.ok(False, 'cards: a right sentence said aloud does not turn the card')
    await pg.click('[data-stop]'); await state('(T.set.mic=false,1)')

    # drills, with the right answers and one wrong one
    for v in ['verbs', 'nouns', 'connectors']:
        await pg.click(f'[data-view={v}]'); await shot(v, full_page=True)
        n = await state('D.items.length'); wrong = 0
        for i in range(n):
            q = await state('D.items[D.i]')
            r.ok(len(set(q['options'])) == 4 and q['right'] in q['options'] and '___' in q['de'], f'{v} drill: bad question "{q["de"]}"')
            pick = q['right'] if i else [o for o in q['options'] if o != q['right']][0]
            await pg.click(f'[data-opt="{pick}"]')
            if i and q.get('k'):
                await pg.click('[data-case="Akkusativ"]' if q['k'] == 'A' else '[data-case="Dativ"]')
            if i == 1: await pg.locator('#drill').screenshot(path=os.path.join(OUT, f'training-{v}-drill.png'))
            await pg.click('[data-drill-next]')
        r.ok(await state('D.right') == n - 1, f'{v} drill: {await state("D.right")} of {n} right after one mistake')
        await pg.click('[data-drill-new]')
    # every gap that a verb drill can show has the preposition exactly once
    r.ok(await pg.evaluate("DE.training._test.verbs.filter(c=>!DE.training._test.gapOf(c).de.includes('___')).length") == 0, 'verbs drill: a sentence without a gap')
    # search, without the dots
    await pg.click('[data-view=verbs]'); await pg.fill('#q', 'argern'); await pg.wait_for_timeout(50)
    r.ok(await pg.locator('.grp[open] li:visible').count() == 1, 'verbs: the search does not find "ärgern" written without dots')
    # connectors: a word order as a filter, a card, another way to say it
    await pg.click('[data-view=connectors]'); await pg.click('[data-order=noun]')
    r.ok(4 < await pg.locator('[data-link]').count() < 12, 'connectors: the word order does not filter the list')
    await pg.click('[data-link="trotz"]'); r.ok(await pg.inner_text('.linkCard h3') == 'trotz', 'connectors: tapping one does not show it')
    await pg.click('[data-way="0"]'); r.ok(await pg.locator('.ways .sayIt').count() == 1, 'connectors: the sentence is not shown')
    # talk
    await pg.click('[data-view=talks]'); await shot('talks', full_page=True); await pg.click('[data-topic=projekt]')
    await pg.evaluate('DE.talk.LIMITS.count=1'); await pg.check('[name=talkmode][value=clock]'); await pg.click('[data-go]'); await pg.wait_for_timeout(200); await pg.click('[data-go]'); await pg.wait_for_timeout(200)
    await pg.click('[data-topic=""]')
    r.ok(await pg.locator('[data-topic=projekt] .three .f').count() == 1, 'talk: the finished round is not shown in the list')

    # a chapter that has been started adds its sentences
    if os.path.exists(os.path.join(ROOT, 'chapters', 'ch21.js')):
        await pg.evaluate("DE.store.set('s:ch21:en',{d:3,n:100,tabs:{},at:1})"); await pg.goto(URL + 'training.html'); await pg.wait_for_timeout(500)
        r.ok(await pg.evaluate("DE.training.cards().filter(c=>c.deck==='s').length") == 20, 'cards: the sentences of a started chapter are missing')
        r.ok(await pg.locator('[data-pick=decks][data-v=s]:not([disabled])').count() == 1, 'cards: the chapter sentences can not be chosen')

    # Hungarian, everywhere: no English interface text left
    await pg.click('[data-lang=hu]')
    for v in ['today', 'verbs', 'nouns', 'connectors', 'talks']:
        await pg.click(f'[data-view={v}]'); text = await pg.inner_text('#app')
        left = [w for w in ['Which', 'Start', 'Show', 'Search', 'Level', 'the ', 'Tap '] if re.search((r'^' if w == 'Start' else r'\b') + w, text, re.M)]   # "dem Start" in an example is German
        r.ok(not left, f'{v}: English left in the Hungarian page: {left}')
    await pg.click('[data-view=today]'); await shot('hu')
    r.ok(not errors, f'script errors: {errors[:3]}')
    await ctx.close()

    # phone width
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
    pg = await ctx.new_page(); await pg.goto(URL + 'training.html'); await pg.wait_for_timeout(300)
    for v in ['today', 'verbs', 'nouns', 'connectors', 'talks']:
        await pg.evaluate(f"document.querySelector('[data-view={v}]').click()"); await pg.wait_for_timeout(60)
        over = await pg.evaluate('document.documentElement.scrollWidth-innerWidth')
        r.ok(over <= 0, f'phone: {v} is {over}px wider than the screen')
        await pg.screenshot(path=os.path.join(OUT, f'training-phone-{v}.png'))
    await pg.tap('[data-view=today]'); await pg.tap('[data-start]'); await pg.wait_for_timeout(100); await pg.tap('[data-turn]')
    over = await pg.evaluate('document.documentElement.scrollWidth-innerWidth'); r.ok(over <= 0, f'phone: the card is {over}px too wide')
    await pg.screenshot(path=os.path.join(OUT, 'training-phone-card.png'))
    await ctx.close(); await browser.close()
    return r


async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    arg = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else None
    if not arg:
        print(__doc__); sys.exit(1)
    ids = sorted(os.path.basename(f)[:4] for f in glob.glob(os.path.join(ROOT, 'chapters', 'ch[0-9][0-9].js'))) if arg == 'all' else [] if arg == 'training' else [arg.replace('.js', '').split('/')[-1]]
    chrome = find_chrome(sys.argv)
    failed = 0
    async with async_playwright() as p:
        gate = asyncio.Semaphore(min(4, os.cpu_count() or 1))   # up to four chapters at a time

        async def one(cid):
            async with gate:
                return await test_chapter(p, chrome, cid)

        async def training():
            async with gate:
                return await test_training(p, chrome)

        jobs = [one(cid) for cid in ids] + ([training()] if arg in ('all', 'training') else [])
        for task in [asyncio.create_task(j) for j in jobs]:
            r = await task
            cid = r.name
            if r.fails:
                failed += 1
                print(f'{cid}: {len(r.fails)} problem(s), {r.passes} checks passed')
                for f in r.fails: print('  - ' + f)
            else:
                print(f'{cid}: OK ({r.passes} checks passed)')
    sys.exit(1 if failed else 0)

if __name__ == '__main__':
    asyncio.run(main())
