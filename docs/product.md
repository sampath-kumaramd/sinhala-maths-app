# Product notes

Last updated 31 December 2026.

## Decided by the owner

- The goal is an app that helps grade 10–11 students learn their subjects more easily.
- Start with maths. The app is in Sinhala.
- Keep it simple so it loads where the signal is weak.
- Keep the app itself simple, in the way SoloLearn is: a clear path of lessons and one thing at a time. This replaced the village look on 31 December 2026.
- Keep the village version for later. It is in the branch `village-version`.
- Time how long a student takes on each question.
- Create questions and answers from the grade 10 and 11 syllabus and past O/L papers.
- Begin with basic fundamentals, chosen from the weak points in the research.
- Each lesson has more questions, going from easy to hard, so that students feel they understand that section better.
- Build it with Next.js, kept simple so it loads fast. Installing on the phone and offline use were taken out for now on 31 December 2026.
- Ask for the student's name and grade on the first visit.
- Three sections: basics before O/L (what is taught in grades 6 to 9), grade 10 and grade 11. Grade 11 shows "coming soon" for now.
- The number pad has separate + and − keys.
- The logo is white stairs with a yellow flag on green, picked from four drawings on 31 December 2026. It is in `public/icon.svg`.
- This app has its own repo, public so that GitHub Pages can publish it for free. It is separate from the owner's Grade 10 maths story game (`grade-10-maths`).

## Assumed, not confirmed

- The syllabus is Sri Lankan O/L.
- The app's name, ගණිත පියවර (maths steps). It was ගණිත ගම (maths village) until the village look was put aside.
- The clock counts up beside the question with no time limit, and only the student sees the times.
- The six fundamentals: directed numbers, order of operations, fractions, percentages, ratio and algebraic expressions. Fractions, brackets and word problems are weak points in the research; the others were added because later lessons need them.
- Three levels per lesson, with 4 clean answers to pass each.
- Which lesson belongs to which grade (`docs/syllabus.md`).
- Everyone starts in the basics, whatever their grade, and can open any section.
- Only grades 10 and 11 can be chosen.
- Six of the grade 10 topics were picked from past papers (`docs/past-papers.md`). Its questions are new, in the style of the papers, not copied.
- Students use it alone, without a teacher.

## Where things stand

- Two sections of nine lessons, each lesson with three levels. A section is a path of lessons, each with its idea, a worked example and questions.
- Every question is timed, and the times stay on the student's phone.
- It needs a signal each time it is opened.
- Published with GitHub Pages at https://sampath-kumaramd.github.io/sinhala-maths-app/
- No student has tried the app, and no maths teacher has checked its Sinhala.

## Open questions

1. Which grade 11 lessons come first? Some questions are already written (`docs/syllabus.md`).
2. Who will check the Sinhala maths wording?
3. Should a teacher or the owner see students' times? That means sending data out, so it needs the owner's decision and legal advice first.

## Suggested next steps

1. Have a Sinhala maths teacher check the app's wording against the textbook.
2. Watch three to five students use it on their own phones, and note where they stop.
3. Fix what they struggled with before adding many more lessons.
4. Get legal advice on children's data before a public launch of anything that collects it.

## Sinhala terms for a teacher to check

සදිශ සංඛ්‍යා (directed numbers), ගණිත කර්මවල අනුපිළිවෙළ (order of operations), බලය (power), පරස්පරය (reciprocal), තුල්‍ය භාග (equivalent fractions), පොදු හරය (common denominator), පංගුව (share in a ratio), සජාතීය පද (like terms), ආදේශ කිරීම (substitution), and the level names පහසු, මධ්‍යම, අභියෝග.

From the exam chapter. Found on O/L lesson pages: සුළු පොලිය, වැල් පොලිය, ලාභාංශය, වෙළෙඳපොළ මිල, පොදු අන්තරය, පොදු අනුපාතය, ඓක්‍යය, සමගාමී සමීකරණ, අසමානතාව, නිඛිල, වෙන් රූප, සම්භාවිතාව, ආපසු නොදමා, සංඛ්‍යාතය, මධ්‍ය අගය, මධ්‍යන්‍යය, උපකල්පිත මධ්‍යන්‍යය. Found in real O/L papers: තීරු බද්ද (import duty). Found in the word lists of the grade 11 teacher's guide: සංගුණකය (coefficient), මේලය (union). Not found, so check these first: බදු රහිත (tax-free), සීමා අගය (boundary value), ආපසු දමා (with replacement). The papers write නිඛිලමය විසඳුම් for integer solutions where the app writes නිඛිල විසඳුම: ask which to use.

In the coming soon list: ත්‍රිකෝණමිතිය (trigonometry), න්‍යාස (matrices), කොටස් (shares).
