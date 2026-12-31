# Maths app in Sinhala for grade 10–11

The goal is to help grade 10–11 students in Sri Lanka learn more easily, starting with maths. The app (working name ගණිත ගම, "maths village") finds the step a student is weak at, teaches it, and brings it back for review. Each step learned brings one place in a small village to life.

Read `docs/product.md` before planning a feature: it separates what the owner decided from what was only assumed. Read `docs/teaching-research.md` before designing a lesson or choosing a topic.

## Commands

```
node verify.js     # run after any change to the maths; must say "0 bad"
```

`verify.js` exits with 0 even when it finds mistakes, so read its output. To run the app, open `ganitha-gama.html` in a browser.

## Rules

- **Everything a student reads is in Sinhala.** Use the maths terms from the Sinhala school textbooks. If you are not sure of a term, say so and list it for a teacher to check. Do not guess silently.
- **It must load on a weak signal.** No frameworks, no new runtime libraries, no video. The whole app is about 38 KB compressed (`gzip -c ganitha-gama.html | wc -c`). Say how many KB a change adds.
- **Phone first.** Check screens at about 360 px wide, with buttons at least 44 px tall.
- **Make it feel like a place students want to return to**, not a worksheet. If looks and loading speed conflict, loading speed wins.
- **No accounts, tracking or personal data.** Names and progress stay in the phone's browser (`localStorage`). Ask the owner before anything sends data out.
- **Check every sum by calculation**, never by eye.
- **Be kind about mistakes.** Give a hint before the answer and say what went wrong. No timers or public scores.
- **Work on a branch and let the owner merge.** Never commit secrets, student data or textbook scans.

## Publishing

Every push to `main` checks the maths and then puts the app online through `.github/workflows/pages.yml`, at https://sampath-kumaramd.github.io/sinhala-maths-app/. A maths mistake stops it. Only `ganitha-gama.html` is published, as `index.html`; if the app ever needs a second file, add it to that workflow.

## How the app is built

One HTML file, `ganitha-gama.html`, with no build step and no libraries. Open it in a browser to run it. The owner has not reviewed the village look or its name yet, so both may change.

### Two scripts in the file

- `<script id="core">` holds the maths and touches no page elements. `verify.js` finds it by that exact tag, so keep the tag and keep the page out of it.
- The second script draws the screens and the village, and saves progress.

In the core script:

| Name | What it is |
| --- | --- |
| `SKILLS` | The steps in order: Sinhala name, idea, worked example (`ex`), and the step it builds on (`pre`) |
| `GAPS` | One fill-in-the-blanks question per step |
| `TEST` | The six questions of the first check |
| `gen(s)` | Makes a random question for step `s`, as plain data |
| `build(p)` | Turns that data into the question text, answers, hints, worked steps and `why()` feedback |
| `check(q, v)` | Marks each answer box; boxes paired in `q.un` may be in either order |

In text, `` `backticks` `` mark maths. In `tpl`, `{0}` is an answer box and `{+0}` is one that shows its own sign. Use the real minus sign `−`, not a hyphen.

### How a student moves through it

1. A six-question check marks each step as fine or weak.
2. A weak step is taught with a worked example, then one with blanks, then solo questions.
3. A step is passed after 3 clean answers: right first time, without a hint. A round stops after 8 questions.
4. Passed steps return for mixed review after 1, 3, 7, 14 and 30 days. A miss brings the step back the next day.

`why()` should name the likely mistake, such as a lost sign. That feedback is the main value of the app, so do not replace it with "wrong, try again".

### Changing the maths

- Run `node verify.js`. It makes 1,500 questions per step and checks answers and worked steps by calculation.
- `verify.js` and the page script assume six steps, and `verify.js` has rules for each step number. A new chapter needs its own checks, not only new content.
- Progress is stored under the key `ganitha-piyawara-1`. Saves whose step count is not six are ignored, so plan how old progress carries over before changing the steps.
- Keep that key even though the app was renamed, or students lose their progress.

### Changing the village

- `PL` lists the six places in the same order as `SKILLS`, and `PIC` holds their drawings. Each drawing takes one value: alive or still grey.
- Every picture is inline SVG drawn in code. Do not add photos, web fonts or anything downloaded separately.
- A place stays alive once learned. Mistakes never take anything away from the village.
- The heading font is built into the file and cut down to the letters used so far. A new heading may need letters it lacks, so look at each new heading in a browser.
- The parrot, ගිරා, gives the hints. The sky follows the phone's clock, so check a visual change by day and by night.

## Keeping these documents right

When the owner makes a decision, move it into "Decided" in `docs/product.md` in the same change.
