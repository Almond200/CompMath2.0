<!-- nav --> [Curriculum](../README.md) · [Number Theory II](../books/number-theory-2/README.md) · [Batch B25](../batches/B25-number-theory-ii-review.md) · Packet

# Authoring packet: Number Theory II Review (the volume review set)

`number-theory-2/back/review` · Back matter, not a twelfth chapter · Batch 25 ([plan](../batches/B25-number-theory-ii-review.md)) · Written, verified.

## 1. What the set is

Twenty-six Review Problems at the head of the back matter, titled "Number Theory II Review". It follows the shape of the Geometry II, Algebra II and Combinatorics & Probability II review sets (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/number-theory-2/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and links the results it uses;
- archive problems that no chapter places; hints on the four hardest only (AUTHORING-STANDARD §14).

Every one of the 11 chapters is used at least once. Each answer is recomputed independently in `tools/curriculum/verify/n2_review.py` (direct search, exact big-integer arithmetic, high-precision decimals or counts over residues, never the solution's route) and compared with the live answer key.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2002-lehigh-math-contest-33` | Review | Mixed | 1 | Item 1; uses N2.7, N2.8. Recomputed in n2_review.py. |
| P2 | `2011-amc-12b-15` | Review | Mixed | D | Item 2; uses N2.4, N2.5. Recomputed in n2_review.py. |
| P3 | `2017-amc-10b-23` | Review | Mixed | C | Item 3; uses N2.1, N2.10. Recomputed in n2_review.py. |
| P4 | `2018-hmmt-february-algebra-and-number-theory-3` | Review | Mixed | 52 | Item 4; uses N2.6, N2.7, N2.8. Recomputed in n2_review.py. |
| P5 | `2009-pumac-division-a-number-theory-7` | Review | Mixed | 595 | Item 5; uses N2.1, N2.9. Recomputed in n2_review.py. |
| P6 | `2008-pumac-division-a-number-theory-5` | Review | Mixed | 32 | Item 6; uses N2.1, N2.2, N2.4. Recomputed in n2_review.py. |
| P7 | `2012-hmmt-november-theme-5` | Review | Mixed | 4 | Item 7; uses N2.2, N2.10. Recomputed in n2_review.py. |
| P8 | `2006-aime-i-3` | Review | Mixed | 725 | Item 8; uses N2.8, N2.10. Recomputed in n2_review.py. |
| P9 | `2018-mmaths-individual-10` | Review | Mixed | 19 | Item 9; uses N2.2, N2.4. Recomputed in n2_review.py. |
| P10 | `2010-aime-i-5` | Review | Mixed | 501 | Item 10; uses N2.7, N2.8. Recomputed in n2_review.py. |
| P11 | `2019-amc-10a-25` | Review | Mixed | D | Item 11; uses N2.3, N2.5. Recomputed in n2_review.py. |
| P12 | `2013-arml-individual-9` | Review | Mixed | 53 | Item 12; uses N2.6, N2.10. Recomputed in n2_review.py. |
| P13 | `2006-lehigh-math-contest-32` | Review | Mixed | 990 | Item 13; uses N2.4, N2.5. Recomputed in n2_review.py. |
| P14 | `2018-smt-discrete-8` | Review | Mixed | 1440 | Item 14; uses N2.4, N2.7. Recomputed in n2_review.py. |
| P15 | `2013-aime-ii-6` | Review | Mixed | 282 | Item 15; uses N2.7, N2.8. Recomputed in n2_review.py. |
| P16 | `2004-aime-ii-8` | Review | Mixed | 54 | Item 16; uses N2.4, N2.11. Recomputed in n2_review.py. |
| P17 | `2005-aime-i-12` | Review | Mixed | 25 | Item 17; uses N2.4, N2.7. Recomputed in n2_review.py. |
| P18 | `2023-mmaths-individual-8` | Review | Mixed | 1012 | Item 18; uses N2.1, N2.2, N2.6; 1 hint. Recomputed in n2_review.py. |
| P19 | `2025-hmmt-february-algebra-and-number-theory-6` | Review | Mixed | 1311/2017 | Item 19; uses N2.1, N2.2, N2.3. Recomputed in n2_review.py. |
| P20 | `2016-cmimc-number-theory-6` | Review | Mixed | 831 | Item 20; uses N2.1, N2.4, N2.5. Recomputed in n2_review.py. |
| P21 | `2020-bmt-discrete-math-10` | Review | Mixed | 54 | Item 21; uses N2.1, N2.6. Recomputed in n2_review.py. |
| P22 | `2018-pumac-division-a-number-theory-5` | Review | Mixed | 931 | Item 22; uses N2.1, N2.2, N2.3. Recomputed in n2_review.py. |
| P23 | `2023-pumac-division-a-number-theory-8` | Review | Mixed | 185 | Item 23; uses N2.2, N2.5, N2.6; 1 hint. Recomputed in n2_review.py. |
| P24 | `2022-pumac-division-a-number-theory-5` | Review | Mixed | 71 | Item 24; uses N2.8, N2.10. Recomputed in n2_review.py. |
| P25 | `2023-bmt-discrete-math-10` | Review | Mixed | 970 | Item 25; uses N2.2, N2.5, N2.6; 1 hint. Recomputed in n2_review.py. |
| P26 | `2024-hmmt-february-algebra-and-number-theory-7` | Review | Mixed | 48 | Item 26; uses N2.2, N2.3, N2.5; 2 hints. Recomputed in n2_review.py. |

## 3. Choices and exclusions

- **Coverage.** Counted by `uses`: N2.2 in 9 problems, N2.1 and N2.4 in 8, N2.5 in 7, N2.6, N2.7 and N2.8 in 6, N2.10 in 5, N2.3 in 4, N2.9 and N2.11 in 1. No problem of our own was needed.
- **Dropped.** A problem of our own on $n^2+1=2m^2$ was dropped because N2.9 already solves $x^2-2y^2=-1$. Quadratic reciprocity is not in the book, so 2023 BMT Discrete 10 finds $17^{498}\bmod997$ by repeated squaring instead.
- **Answer key fixed.** 2016 CMIMC Number Theory 6: the published 833 counts the residues 0 and 1, which the condition $1<a<n$ excludes; the key is now 831, with a grading note in `js/data/problems/answer-keys-short.js` and a review record in `tools/data/diagnostic-reviews.json`. The solution's last line says so.
- **Twins.** PUMaC problems are placed by the slug listed. 2022 PUMaC A5 is the same problem as `2022-pumac-division-b-number-theory-7`, which is not placed anywhere else. The 2012 HMMT November Theme problems share only a preamble, so Theme 5 has no twin.
- **Hints.** One hint each on 2023 MMATHS 8, 2023 PUMaC A8 and 2023 BMT Discrete 10, and two on 2024 HMMT February A&NT 7, the four hardest problems.
