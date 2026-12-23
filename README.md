# Raus mit der Sprache! German A1–C1

Version 1.3.1 · [What changed in each version](CHANGELOG.md)

A German course for people who want to **speak**, not only understand. It has a roadmap of 50 chapters from A1 to C1 and a daily speaking training. Every explanation and translation is in English and Hungarian. Everything works offline except speaking your answers, which needs the internet. There is no account and no server.

*Raus mit der Sprache!* ("Out with the language!") is what Germans say when it's time to spit it out.

## Start

Open `index.html` in this folder, or the website once GitHub Pages is switched on (see [Putting it on the web](#putting-it-on-the-web)).

| Line | Chapters | Story | Status |
|---|---|---|---|
| **A1**, beginner | 1 to 10 | Lili arrives in Frau Brandt’s house with three words of German | all 10 ready |
| **A2**, elementary | 11 to 20 | Lili and her neighbours in Frau Brandt’s house | all 10 ready |
| **B1**, intermediate | 21 to 30 | Nora moves to Regenfurt, into a flat without a kitchen | all 10 ready |
| **B2**, upper intermediate | 31 to 40 | Nora's new job in an umbrella factory | all 10 ready |
| **C1**, advanced | 41 to 50 | Decisions, negotiation, reading between the lines | all 10 ready |

**Where to begin:** from zero, start at chapter 1. It needs no German at all: every word has its translation, and the first sentences have two to five words. With only the basics, start at chapter 11. With some German already, start at chapter 21. B1 doesn't rely on words from the A chapters. B2 and C1 are about work: interviews, explaining a project or a process, meetings, decisions.

All 50 chapters are written. Each one has a button that writes the prompt to build it again, with your own story idea or words. The last chapter of each level (10, 20, 30, 40, 50) is a **challenge and review** chapter.

## How it makes you speak

**1. Speaking training** (`training.html`, in the menu of the roadmap). Ten minutes a day:

- **Today:** you see a sentence in English or Hungarian and say it in German before the clock runs out. Then you turn the card and judge yourself: not yet, slowly, or fluent. Cards you find hard come back sooner. Sentences from the chapters you have started join in.
- **Verbs:** 124 verbs and adjectives with their fixed preposition, with drills for the preposition and its case.
- **Noun + verb:** 50 fixed phrases such as *eine Entscheidung treffen*.
- **Connectors:** 65 connectors, sorted by what they do and by the word order they need, with several ways to say the same thing.
- **Talk:** 16 questions, many of them from job interviews. You answer each one three times, in 2:00, 1:30 and 1:00 minutes, with less help each time. **My own key words** keeps your own facts for each answer. They stay in your browser.

**2. Three tabs in every chapter:** **Connect** joins two sentences with a given connector, **Translate** goes only from English or Hungarian into German, and **Talk** is one longer answer in three rounds.

### The "verbs with an extra word"

| What it is called | Example | Where |
|---|---|---|
| **Verben mit festen Präpositionen** | warten **auf**, sich bewerben **um** | eight in every chapter from B1 on, and the Verbs training |
| **Nomen-Verb-Verbindungen** | eine Entscheidung **treffen** | chapters from B2 on, and the Noun + verb training |
| **Trennbare Verben** | **an**rufen: ich rufe dich **an** | taught at A1 and A2, used everywhere |

## The tabs in each chapter

| Tab | What you do |
|---|---|
| Story | Read two A4 pages; hover or tap a word for its meaning; listen; print |
| Grammar | A rule card for each grammar point: rule, table, examples, five gaps |
| Words | Study the 40 new words, then test yourself (with the article) |
| Games | Sort, memory, put a dialogue in order, spot the mistake, true or false |
| Gaps | Word partners, then new sentences |
| Build | Tap the words of a sentence into the right order |
| Connect | Choose the right connector, then join two sentences with it |
| Translate | Translate into German by typing, speaking or recording yourself |
| Talk | One question, three rounds, less help and less time each round |
| Listening | Exam practice in the style of the Goethe-Zertifikat, then a dictation |
| Crossword | German words, English or Hungarian clues |
| Write | Three short texts with six words to use, and an example answer |

Answer checking ignores capitals and punctuation, and accepts *ae, oe, ue, ss* for *ä, ö, ü, ß*. When an answer is wrong, the page marks which words are wrong without giving the answer away.

## Speaking and listening

**Speaking needs the internet.** Your browser's own speech service (Google for Chrome, Apple for Safari and every browser on an iPad or iPhone) turns your voice into words, and the page checks them. Press **Speak**, answer the browser's question with **Allow**, and take your time: it keeps listening while you think.

| Device | Browser |
|---|---|
| iPad, iPhone | Safari or Chrome. Turn on **Dictation** in Settings, General, Keyboard |
| Mac | Safari (turn on **Dictation** in System Settings, Keyboard) or Chrome |
| Windows, Chromebook | Chrome or Edge |
| Android | Chrome |
| A browser without speech recognition, such as Firefox | The button becomes **Record** |

If it doesn't work, open **Microphone test** on the roadmap. It checks four things and says what to do. You can always choose **Record myself instead**: it works offline, and the recording is never saved or sent.

The recordings in the Listening tab are read by your device's own German voice. To add voices on an iPad: Settings, Accessibility, Spoken Content, Voices, German.

## Progress

Progress is saved in the browser on that device, separately for English and Magyar, so two people can share one device. It does not move between devices. Clearing the browser's data deletes it.

The page follows your device: yellow by day, dark blue at night. The sun and the moon in the header overrule that on every page. Printed stories always stay white.

If something goes wrong, open **Problem log** at the bottom of the roadmap. It lists each problem once and says what you can do about it; the number counts the problems of the version you are using. The log never contains what you say or write, and nothing is sent. If it says that the page itself has a mistake, copy the log into a Claude chat.

## Changing a chapter or making a new one

1. On the roadmap, open the chapter and press **Make the prompt to build it**. You can add a story idea, words you want, or other wishes.
2. Start a new Claude chat. Paste the prompt and attach this whole folder as a zip.
3. Put the two files you get back, `chNN.js` and `chNN.html`, in `chapters/`. The roadmap finds them by itself.

The prompt fits the level: chapters 1 to 20 are written for real beginners, 21 to 50 for people who understand a lot and want to speak.

To change what every future chapter contains, edit `RULES` in `shared/prompts.js`. To change the plan, edit `shared/plan_a1.js` to `plan_c1.js` and run `node tools/coverage.js`.

## Putting it on the web

In the repository on GitHub: **Settings, Pages, Deploy from a branch**, choose `main` and `/ (root)`, and save. After a minute or two the course is at `https://zolmol27.github.io/German-Language-A1-C1/`. On an iPad, open it in Safari, tap **Share** and **Add to Home Screen**.

On a computer you can also run `node tools/serve.js` and open http://localhost:8000. There the browser can remember that the microphone is allowed.

## Folder

```
index.html            the roadmap: plan, progress, prompts
training.html         the speaking training
chapters/
  ch21.html           a chapter page (the same small file for every chapter)
  ch21.js             its content; ch21.js is the reference for the format
shared/
  levels.js           the five levels and everything that differs by level
  plan_a1.js … c1.js  checklist and plan of each level
  words_base.js       common words that every story may use
  workbook.js, .css   the engine and the look of a chapter page
  menu.js, roadmap.css   the roadmap page
  prompts.js          writes the prompt that builds a chapter
  training.js, .css   the speaking training
  train_*.js          its lists: verbs, noun + verb, connectors, talks
  talk.js             the three-round Talk, used by chapters and training
  answers.js          compares an answer with the right ones
  core.js, log.js     small helpers, saved data, version number; the problem log
  theme.js            day and night colours, and their switch
  voice.js            German text to speech
  mic.js, net.js, platform.js, recorder.js, speaking.js,
  speech_check.js, speech_text.js, transcript.js   speech to text and recording
tools/                the checks below, and serve.js
```

## Quality checks

They need Node; the two browser tests need Python with Playwright and Chrome.

| Command | What it checks |
|---|---|
| `node tools/check.js all` | Each chapter matches its plan: story length, a translation for every word, 40 new words used in the story, the verbs with their case, returning words, grammar in the story, exercise counts, no sentence used twice, polite and gender marks |
| `node tools/check_training.js` | The lists of the speaking training |
| `node tools/coverage.js` | 50 complete chapters in both languages; every checklist item of A1 to C1 is covered |
| `node tools/unit_test.js` | The answer checker, and that every page asks for the files of this version |
| `node tools/stamp.js` | No check: writes the version into every page. Run it after changing `VERSION` or adding a chapter |
| `node tools/speech_unit_test.js` | The parts of the speech code that need no browser |
| `python3 tools/browser_test.py all` | Plays every tab of every chapter and the training to the end, in both languages, on a computer and a phone; each printed story page fits one A4 sheet |
| `python3 tools/speech_test.py` | Speaking on eight simulated devices, on good and bad days |
