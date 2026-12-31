# Maths app in Sinhala for grade 10–11

The goal is to help grade 10–11 students in Sri Lanka learn more easily, starting with maths. The app (working name ගණිත පියවර, "maths steps") finds the step a student is weak at, teaches it, and brings it back for review. It is laid out simply, like SoloLearn: a path of lessons, and one thing on the screen at a time.

Read `docs/product.md` before planning a feature: it separates what the owner decided from what was only assumed. Read `docs/teaching-research.md` and `docs/syllabus.md` before designing a lesson or choosing a topic.

## Commands

```
npm run dev      # work on the app
npm test         # run after any change to the maths; must say "0 bad"
npm run build    # finished app in out/
```

## Rules

- **Everything a student reads is in Sinhala.** Use the maths terms from the Sinhala school textbooks. If you are not sure of a term, say so and list it for a teacher to check. Do not guess silently.
- **It must load on a weak signal.** The owner chose Next.js. Next and React are about 115 KB compressed of what a phone downloads the first time; the app itself is about 35 KB. Add no other runtime libraries, photos or video, and say how many KB a change adds. The first screen, the name and grade form, must be in the exported HTML, so that it shows before any script arrives.
- **Phone first.** Check screens at about 360 px wide, with buttons at least 44 px tall.
- **Keep it simple.** One clear button per screen, no decoration that does not teach. Follow SoloLearn's structure, never its name, artwork or colours. If looks and loading speed conflict, loading speed wins.
- **No accounts, tracking or personal data.** Names, grades and progress stay in the phone's browser (`localStorage`). Ask the owner before anything sends data out.
- **Check every sum by calculation**, never by eye.
- **Be kind about mistakes.** Give a hint before the answer and say what went wrong. The question clock only counts up: no time limits, countdowns or public scores.
- **Work on a branch and let the owner merge.** Never commit secrets, student data or textbook scans.

## Publishing

`.github/workflows/pages.yml` checks the maths and builds every pull request. A push to `main` also publishes `out/` to https://sampath-kumaramd.github.io/sinhala-maths-app/. The app lives in a subfolder there, so the workflow sets `BASE_PATH`; use relative links or `basePath` for any new file. It is a static export: no API routes, server actions or image optimiser.

## How the app is built

Next.js with the Pages Router, chosen because it sends about 20 KB less than the App Router. The owner has not reviewed the name yet, so it may change. The earlier village version is kept in the branch `village-version`: do not delete it, and do not merge it.

| File | What it holds |
| --- | --- |
| `lib/fundamentals.js`, `lib/quadratics.js`, `lib/exam.js` | One chapter each: lessons, questions, hints and feedback. No page code |
| `lib/basics.js`, `lib/grade10.js` | The sections a student sees: which lessons, in which order. `lib/sections.js` puts them together |
| `lib/maths.js` | How numbers are written, and `check(q, v)`, which marks answers |
| `lib/engine.js` | How a student moves through the app, and saved progress. `act()` takes a state and returns a new one |
| `components/`, `pages/index.js` | The screens. They only draw the state |
| `public/sw.js` | Removes the old offline version from phones that still have it. Keep it |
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

A question may also have `tab`, a small table shown above the answer boxes: the first row is the heading.

The topics in `exam.js` come from past papers: see `docs/past-papers.md`. Write new questions in the style of the papers; never copy one. Its check in `verify.mjs` solves each question from the printed text without using the chapter's formulas. Keep it that way.

`why()` should name the likely mistake, such as a lost sign. That feedback is the main value of the app, so do not replace it with "wrong, try again".

To add a chapter: copy the shape of `fundamentals.js`, add its lessons to a section and its own checks to `verify.mjs`. To open grade 11: make `lib/grade11.js` like `grade10.js`, add it to `SIZE`, `fresh()` and `load()` in `engine.js` and to `SECTIONS` in `pages/index.js` so that it loads separately, and remove `Soon` from `Home.js` and `soon` from `engine.js`. `later()` in `exam.js` already holds some questions.

Add new lessons at the end of a section, because saved progress goes by position.

### How a student moves through it

1. The first visit asks for a name and a grade. Everyone starts in the basics and can open any section.
2. A check with one question per lesson marks each lesson as fine or weak.
3. A lesson starts with a worked example, then one with blanks, then questions alone.
4. Each lesson has three levels: easy, medium, hard. A level needs 4 clean answers (right first time, no hint) and stops after 10 questions. Each level fills one bar on the lesson path.
5. After the hard level, or a right answer in the first check, the lesson returns for mixed review after 1, 3, 7, 14 and 30 days. A miss brings it back the next day.

### Saved progress

It is in `localStorage` under `ganitha-piyawara-2`. `load()` also reads `ganitha-gama-2`, from when there were three chapters of six lessons, and `ganitha-piyawara-1`, from the first single-file version. It leaves both in place, and the village version still uses `ganitha-gama-2`. Changing the order of lessons needs a plan for old progress.

### The question clock

`se.clock` in `engine.js` holds the time on the current question. Hints and second tries count. It stops when the question is settled and while the app is in the background. Each round lists its times on the results screen (`times`), and each lesson keeps `tm`: for each level, how many questions were solved and the total milliseconds. The times are never sent anywhere.

### Offline use

The owner took installing and offline use out for now. Do not add a service worker or manifest back without asking. The last version with them is commit `bf90ef9`.

## Keeping these documents right

When the owner makes a decision, move it into "Decided" in `docs/product.md` in the same change.
