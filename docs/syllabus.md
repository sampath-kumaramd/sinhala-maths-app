# Which grade each lesson belongs to

Checked 31 December 2026 against the English teacher's guides for grade 9 and grade 10 (e-thaksalawa). They were read through a tool that summarised most of each guide, not the last pages, so check a line against the guide before quoting it. The grade 11 topics come from the lesson list in `teaching-research.md` and the grade 11 guide's syllabus table (`past-papers.md`).

| Section | Lessons | Why here |
| --- | --- | --- |
| Basics, grades 6 to 9 (`lib/basics.js`) | Directed numbers, order of operations, fractions, percentages, ratio, algebraic expressions, removing brackets, product of two brackets, simple equations | The grade 9 guide covers fractions with BODMAS, directed numbers in substitution, products of two binomials and linear equations with brackets. The number topics start earlier |
| Grade 10 (`lib/grade10.js`) | Factors of quadratics, quadratic equations by factors, word problems, simple interest and taxes, arithmetic progressions, simultaneous equations, inequalities, two sets and probability, mean of a frequency table | Each is a learning outcome in the grade 10 guide |
| Grade 11 (coming soon) | None yet | See below |

## Taken out of the grade 10 lessons

These were live in the exam course. The questions are written and still checked by `npm test` (`later()` in `lib/exam.js`), but no student sees them until grade 11 opens.

- Shares and dividends, and compound interest
- Geometric progressions
- Inequalities with `x` on both sides
- Probability of taking two without putting the first back. The grade 10 guide names independent events only
