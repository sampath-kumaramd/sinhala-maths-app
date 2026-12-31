# Maths app in Sinhala for grade 10–11

The goal is to help grade 10–11 students in Sri Lanka learn more easily, starting with maths. The app (working name ගණිත ගම, "maths village") finds the step a student is weak at, teaches it, and brings it back for review. Each lesson learned brings one place in a small village to life.

Read `docs/product.md` before planning a feature: it separates what the owner decided from what was only assumed. Read `docs/teaching-research.md` before designing a lesson or choosing a topic.

## Commands

```
npm run dev      # work on the app; no offline use here
npm test         # run after any change to the maths; must say "0 bad"
npm run build    # finished app in out/, with the offline file sw.js
```

## Rules

- **Everything a student reads is in Sinhala.** Use the maths terms from the Sinhala school textbooks. If you are not sure of a term, say so and list it for a teacher to check. Do not guess silently.
- **It must load on a weak signal.** The owner chose Next.js. Next and React are about 115 KB compressed of what a phone downloads the first time; the app itself is about 45 KB, plus a 25 KB heading font that loads last. Add no other runtime libraries, photos or video, and say how many KB a change adds. The village picture must be in the exported HTML, so that it shows before any script arrives.
- **Phone first.** Check screens at about 360 px wide, with buttons at least 44 px tall.
- **Make it feel like a place students want to return to**, not a worksheet. If looks and loading speed conflict, loading speed wins.
- **No accounts, tracking or personal data.** Names and progress stay in the phone's browser (`localStorage`). Ask the owner before anything sends data out.
- **Check every sum by calculation**, never by eye.
- **Be kind about mistakes.** Give a hint before the answer and say what went wrong. No timers or public scores.
- **Work on a branch and let the owner merge.** Never commit secrets, student data or textbook scans.

## Publishing

`.github/workflows/pages.yml` checks the maths and builds every pull request. A push to `main` also publishes `out/` to https://sampath-kumaramd.github.io/sinhala-maths-app/. The app lives in a subfolder there, so the workflow sets `BASE_PATH`; use relative links or `basePath` for any new file. It is a static export: no API routes, server actions or image optimiser.

## How the app is built

Next.js with the Pages Router, chosen because it sends about 20 KB less than the App Router. The owner has not reviewed the village look or its name yet, so both may change.

| File | What it holds |
| --- | --- |
| `lib/fundamentals.js`, `lib/quadratics.js` | One chapter each: lessons, questions, hints and feedback. No page code |
| `lib/maths.js` | How numbers are written, and `check(q, v)`, which marks answers |
| `lib/engine.js` | How a student moves through the app, and saved progress. `act()` takes a state and returns a new one |
| `lib/art.js` | Every picture, as SVG text, and `PLACES`, the place for each lesson |
| `components/`, `pages/index.js` | The screens. They only draw the state |
| `scripts/make-sw.mjs` | Writes `out/sw.js` after the build, which saves the whole app on the phone |
| `verify.mjs` | Checks the maths of every chapter by calculation |

### A chapter

Each chapter file exports the same things:

| Name | What it is |
| --- | --- |
| `SKILLS` | Six lessons in order: name, idea, `can` (what the student can do after each level), `ex` (one worked example per level) and `pre` (the lesson it builds on) |
| `GAPS`, `TEST` | One fill-in-the-blanks question and one first-check question per lesson |
| `gen(s, lv)` | A random question for lesson `s` at level 0 easy, 1 medium or 2 hard, as plain data |
| `build(p)` | Turns that data into question text, answers, hints, worked steps, an optional picture and `why()` feedback |

In text, `` `backticks` `` mark maths. In `tpl`, `{0}` is an answer box, `{+0}` shows its own sign, and `{0}⁄{1}` is a fraction. Use the real minus sign `−`, not a hyphen, and `⁄` for fractions.

`why()` should name the likely mistake, such as a lost sign. That feedback is the main value of the app, so do not replace it with "wrong, try again".

To add a chapter: copy the shape of `fundamentals.js`, add its places and drawings to `art.js`, its progress to `fresh()` and `load()` in `engine.js`, its button to `ROADS` in `Home.js`, its import to `CHAPTERS` in `pages/index.js` so that it loads separately, and its own checks to `verify.mjs`.

### How a student moves through it

1. A six-question check marks each lesson as fine or weak.
2. A lesson starts with a worked example, then one with blanks, then questions alone.
3. Each lesson has three levels: easy, medium, hard. A level needs 4 clean answers (right first time, no hint) and stops after 10 questions. Easy wakes the place in the village, and each level adds a star.
4. After the hard level, or a right answer in the first check, the lesson returns for mixed review after 1, 3, 7, 14 and 30 days. A miss brings it back the next day.

### Saved progress

It is in `localStorage` under `ganitha-gama-2`. `load()` also reads `ganitha-piyawara-1`, from the first single-file version. Changing the number or order of lessons needs a plan for old progress.

### Offline use

The first visit saves every file on the phone, and later visits open from there. A new version downloads in the background and takes over the next time the app is opened, so nobody is interrupted in a question. To test it, build with no `BASE_PATH` and serve `out/` with any static server.

### Changing the village

- Each place drawing takes one value: alive or still grey. A place stays alive once learned. Mistakes never take anything away.
- Light always comes from the left. `SHAPE` in `lib/art.js` holds the outline of each building; `solid()` and `cast()` make its side faces and shadow from that, so a new building needs an outline there, or `[]` if it is not a solid shape.
- `village()` returns three layers, far, land and near. `useDepth` in `Home.js` moves whole layers when the phone tilts, the page scrolls or the mouse moves. Animate whole layers only, never shapes inside a drawing, and avoid blur and filters, so that slow phones stay smooth.
- The parrot, ගිරා, gives the hints. The sky follows the phone's clock, so check a visual change by day and by night.

## Keeping these documents right

When the owner makes a decision, move it into "Decided" in `docs/product.md` in the same change.
