<!-- nav --> [Curriculum](../README.md) · [Algebra II](../books/algebra-2/README.md) · [Batch B13](../batches/B13-algebra-ii-review.md) · Packet

# Authoring packet: Algebra II Review (the volume review set)

`algebra-2/back/review` · Back matter, not a twenty-second chapter · Batch 13 ([plan](../batches/B13-algebra-ii-review.md)) · Written, verified.

## 1. What the set is

Twenty-nine Review Problems at the head of the back matter, titled "Algebra II Review", in the shape Geometry II's review set established (B6 §5.5, owner, 2026-12-05):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/algebra-2/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and, where useful, compares a second route;
- archive problems no chapter places, or our own; hints on the four hardest only (AUTHORING-STANDARD §14).

Every one of the 21 chapters is used at least once. Each answer is recomputed independently in `tools/curriculum/verify/a2_review.py` (direct computation, root finding or exhaustive search, not the solution's route) and compared with the live answer key.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2009-columbus-state-tournament-39` | Review | Mixed | A | Item 1; uses A2.16, A2.11. Recomputed in a2_review.py. |
| P2 | `2023-girls-in-math-at-yale-individual-4` | Review | Mixed | 6 | Item 2; uses A2.3, A2.10. Recomputed in a2_review.py. |
| P3 | `1999-umd-hsmc-part-i-7` | Review | Mixed | B | Item 3; uses A2.2, A2.4. Recomputed in a2_review.py. |
| P4 | `2015-utah-state-math-contest-senior-13` | Review | Mixed | E | Item 4; uses A2.9, A2.10. Recomputed in a2_review.py. |
| P5 | Ours | Review | Mixed | 41 | Item 5; uses A2.1, A2.8. Recomputed in a2_review.py. |
| P6 | `2014-mmaths-individual-3` | Review | Mixed | 0 | Item 6; uses A2.9, A2.20, A2.13. Recomputed in a2_review.py. |
| P7 | Ours | Review | Mixed | 13 | Item 7; uses A2.12, A2.16, A2.17. Recomputed in a2_review.py. |
| P8 | `2009-pumac-division-b-algebra-2` | Review | Mixed | 17 | Item 8; uses A2.10, A2.13. Recomputed in a2_review.py. |
| P9 | `2019-pumac-division-b-algebra-2` | Review | Mixed | 81 | Item 9; uses A2.2, A2.3. Recomputed in a2_review.py. |
| P10 | Ours | Review | Mixed | -512 | Item 10; uses A2.21, A2.20. Recomputed in a2_review.py. |
| P11 | `2016-utah-state-math-contest-senior-33` | Review | Mixed | E | Item 11; uses A2.20, A2.6. Recomputed in a2_review.py. |
| P12 | `2019-pumac-division-a-algebra-2` | Review | Mixed | 35 | Item 12; uses A2.8, A2.6. Recomputed in a2_review.py. |
| P13 | `2006-umd-hsmc-part-i-18` | Review | Mixed | D | Item 13; uses A2.18, A2.5. Recomputed in a2_review.py. |
| P14 | `2004-amc-12b-17` | Review | Mixed | A | Item 14; uses A2.13, A2.3. Recomputed in a2_review.py. |
| P15 | `2012-pumac-division-a-algebra-5` | Review | Mixed | 2015 | Item 15; uses A2.20, A2.13. Recomputed in a2_review.py. |
| P16 | `1991-ahsme-21` | Review | Mixed | A | Item 16; uses A2.8, A2.15. Recomputed in a2_review.py. |
| P17 | `2023-smt-algebra-4` | Review | Mixed | 1012/2023 | Item 17; uses A2.6, A2.3, A2.10. Recomputed in a2_review.py. |
| P18 | `2012-pumac-division-a-algebra-7` | Review | Mixed | 2037 | Item 18; uses A2.7, A2.9, A2.10. Recomputed in a2_review.py. |
| P19 | `1972-ahsme-29` | Review | Mixed | C | Item 19; uses A2.3, A2.8. Recomputed in a2_review.py. |
| P20 | `2020-amc-12b-17` | Review | Mixed | C | Item 20; uses A2.20, A2.13. Recomputed in a2_review.py. |
| P21 | `2010-arml-individual-4` | Review | Mixed | 567/4 | Item 21; uses A2.13, A2.15. Recomputed in a2_review.py. |
| P22 | `2014-smt-algebra-5` | Review | Mixed | 10pi-29 | Item 22; uses A2.19, A2.17, A2.5; 2 hints. Recomputed in a2_review.py. |
| P23 | `2023-umd-hsmc-part-i-23` | Review | Mixed | E | Item 23; uses A2.16, A2.17. Recomputed in a2_review.py. |
| P24 | `2019-amc-12a-23` | Review | Mixed | D | Item 24; uses A2.9, A2.3, A2.10. Recomputed in a2_review.py. |
| P25 | `1998-hmmt-february-algebra-9` | Review | Mixed | 67/20 | Item 25; uses A2.9, A2.21. Recomputed in a2_review.py. |
| P26 | `2025-aime-ii-4` | Review | Mixed | 106 | Item 26; uses A2.3, A2.10. Recomputed in a2_review.py. |
| P27 | `2010-amc-12b-24` | Review | Mixed | C | Item 27; uses A2.14, A2.13; 2 hints. Recomputed in a2_review.py. |
| P28 | `2024-amc-12a-23` | Review | Mixed | B | Item 28; uses A2.20, A2.13, A2.15; 2 hints. Recomputed in a2_review.py. |
| P29 | `1988-aime-13` | Review | Mixed | 987 | Item 29; uses A2.10, A2.13, A2.21; 2 hints. Recomputed in a2_review.py. |

## 3. Choices and exclusions

- **How the candidates were found.** `tools/curriculum/candidates.cjs` with every card the 21 chapters cite, keeping unplaced problems with a statement in the app, no figure, and cards from at least two chapters (297 problems), then reading the ones rated 1100 to 2400. Most were single-idea logarithm drills or telescoping sums, which the chapters already practise.
- **Coverage.** The archive rarely mixes sets and mappings (A2.1) or Cauchy–Schwarz (A2.12) with another chapter, so three of our own problems cover them and the matrices (A2.21): counting idempotent functions (A2.1, A2.8), a Cauchy–Schwarz bound on a trigonometric expression (A2.12, A2.16, A2.17) and a pair of linear recurrences that is a rotation and a stretch (A2.21, A2.20). Counted by `uses`: A2.13 in 9 problems, A2.10 in 8, A2.3 in 7, A2.20 in 6; A2.1, A2.4, A2.7, A2.11, A2.12, A2.14, A2.18 and A2.19 in one each.
- **Dropped for the method.** 2010 PUMaC B Algebra 4 ($4^x=x^4$) needs the fact that a line meets the graph of an exponential at most twice, which the book does not state; 1999 UMD Part I 7 covers A2.2 and A2.4 instead.
- **Dropped for the key.** 2010 PUMaC B Algebra 5 has no stored key; 2024 HMMT February Algebra and Number Theory 1 has a list key that repeats its values. 2012 Lehigh 25 has an expression answer in a letter other than $x$, which the set avoids.
- **Twins.** 2019 PUMaC A Algebra 2 (also B4) and 2012 PUMaC A Algebra 7 (also B8) are placed by their Division A slugs; the alias table folds the twins.
- **A key with a note.** 2006 UMD Part I 18 ($\sin x=\frac x{100}$) has 63 solutions; a naive sign count on a grid finds 64 because it counts the root at $0$ twice, which the verification script avoids by counting the positive roots arch by arch.
