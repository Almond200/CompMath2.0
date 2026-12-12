<!-- nav --> [Curriculum](../README.md) · [Combinatorics & Probability II](../books/combinatorics-2/README.md) · [Batch B19](../batches/B19-combinatorics-ii-review.md) · Packet

# Authoring packet: Combinatorics & Probability II Review (the volume review set)

`combinatorics-2/back/review` · Back matter, not a thirteenth chapter · Batch 19 ([plan](../batches/B19-combinatorics-ii-review.md)) · Written, verified.

## 1. What the set is

Twenty-nine Review Problems at the head of the back matter, titled "Combinatorics & Probability II Review". It follows the shape that Geometry II's review set established and Algebra II's followed (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/combinatorics-2/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and, where useful, compares a second route;
- archive problems that no chapter places; hints on the four hardest only (AUTHORING-STANDARD §14).

Every one of the 12 chapters is used at least once. Each answer is recomputed independently in `tools/curriculum/verify/c2_review.py` and compared with the live answer key. The recomputations are exhaustive enumeration, exact recursion over outcomes, simulation of the process, or brute force on small cases that confirms the pattern a full-size count uses; none follows the solution's route.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2023-mmaths-individual-7` | Review | Mixed | 1022121 | Item 1; uses C2.3, C2.12. Recomputed in c2_review.py. |
| P2 | `2020-utah-state-math-contest-senior-9` | Review | Mixed | D | Item 2; uses C2.2, C2.9. Recomputed in c2_review.py. |
| P3 | `2012-amc-12a-11` | Review | Mixed | B | Item 3; uses C2.7, C2.9. Recomputed in c2_review.py. |
| P4 | `2025-hmmt-february-combinatorics-2` | Review | Mixed | 29 | Item 4; uses C2.11, C2.2. Recomputed in c2_review.py. |
| P5 | `2014-pumac-division-b-combinatorics-6` | Review | Mixed | 247 | Item 5; uses C2.3, C2.4. Recomputed in c2_review.py. |
| P6 | `2004-lehigh-math-contest-25` | Review | Mixed | 14 | Item 6; uses C2.11, C2.3. Recomputed in c2_review.py. |
| P7 | `2013-pumac-division-b-combinatorics-1` | Review | Mixed | 17280 | Item 7; uses C2.7, C2.1. Recomputed in c2_review.py. |
| P8 | `2026-hmmt-february-combinatorics-1` | Review | Mixed | 2/5 | Item 8; uses C2.2, C2.9. Recomputed in c2_review.py. |
| P9 | `2024-smt-general-20` | Review | Mixed | 2/7 | Item 9; uses C2.10, C2.9. Recomputed in c2_review.py. |
| P10 | `2015-lehigh-math-contest-39` | Review | Mixed | 10 | Item 10; uses C2.6, C2.9. Recomputed in c2_review.py. |
| P11 | `2023-hmmt-february-combinatorics-4` | Review | Mixed | 1680 | Item 11; uses C2.7, C2.12. Recomputed in c2_review.py. |
| P12 | `2010-hmmt-february-combinatorics-5` | Review | Mixed | 20503 | Item 12; uses C2.7, C2.8. Recomputed in c2_review.py. |
| P13 | `2019-cmimc-combinatorics-and-computer-science-2` | Review | Mixed | 114 | Item 13; uses C2.11, C2.1. Recomputed in c2_review.py. |
| P14 | `2020-mmaths-individual-9` | Review | Mixed | 232 | Item 14; uses C2.5, C2.3. Recomputed in c2_review.py. |
| P15 | `2025-lehigh-math-contest-19` | Review | Mixed | 5690 | Item 15; uses C2.1, C2.6. Recomputed in c2_review.py. |
| P16 | `2011-hmmt-november-theme-5` | Review | Mixed | 8287 | Item 16; uses C2.3, C2.10. Recomputed in c2_review.py. |
| P17 | `2016-hmmt-november-theme-8` | Review | Mixed | 54/7 | Item 17; uses C2.10, C2.1. Recomputed in c2_review.py. |
| P18 | `2010-aime-i-4` | Review | Mixed | 515 | Item 18; uses C2.8, C2.9. Recomputed in c2_review.py. |
| P19 | `2005-hmmt-february-combinatorics-3` | Review | Mixed | 1/2 | Item 19; uses C2.9, C2.3. Recomputed in c2_review.py. |
| P20 | `1993-aime-7` | Review | Mixed | 5 | Item 20; uses C2.7, C2.9. Recomputed in c2_review.py. |
| P21 | `2019-smt-discrete-6` | Review | Mixed | 1/182 | Item 21; uses C2.6, C2.9. Recomputed in c2_review.py. |
| P22 | `2005-umd-hsmc-part-i-22` | Review | Mixed | D | Item 22; uses C2.11, C2.4. Recomputed in c2_review.py. |
| P23 | `2025-bmt-discrete-math-7` | Review | Mixed | 845 | Item 23; uses C2.5, C2.3. Recomputed in c2_review.py. |
| P24 | `2010-amc-12a-25` | Review | Mixed | C | Item 24; uses C2.7, C2.3. Recomputed in c2_review.py. |
| P25 | `2024-amc-12b-25` | Review | Mixed | A | Item 25; uses C2.9, C2.2, C2.7. Recomputed in c2_review.py. |
| P26 | `2017-pumac-division-a-combinatorics-6` | Review | Mixed | 13446 | Item 26; uses C2.9, C2.10, C2.3; 1 hint. Recomputed in c2_review.py. |
| P27 | `2025-pumac-division-a-combinatorics-3` | Review | Mixed | 12 | Item 27; uses C2.4, C2.11; 2 hints. Recomputed in c2_review.py. |
| P28 | `2008-pumac-division-b-combinatorics-4` | Review | Mixed | (2008*2009/2)^2 | Item 28; uses C2.4, C2.11; 2 hints. Equals 4068434225296 (the answer the book prints); recomputed in c2_review.py. |
| P29 | `2026-hmmt-november-general-10` | Review | Mixed | 4950/197 | Item 29; uses C2.11, C2.10; 2 hints. Recomputed in c2_review.py. |

## 3. Choices and exclusions

- **How the candidates were found.** Every card the twelve chapters cite was mapped to its chapters. The candidates were the unplaced archive problems that show their statement in the app, have no figure, and cite cards from at least two chapters: 423 problems. The ones rated about 1300 to 2600 were then read. A card's chapters are only a hint: each chosen problem's `uses` names the chapters its solution actually needs.
- **Coverage.** Counted by `uses`: C2.9 in 11 problems, C2.3 in 9, C2.7 and C2.11 in 7, C2.10 in 5; C2.1, C2.2 and C2.4 in 4; C2.6 in 3; C2.5, C2.8 and C2.12 in 2. No problem of our own was needed. The archive mixes generating functions (C2.8) with another chapter rarely, outside the problems C2.8 already places.
- **Dropped for the method.** 2024 HMMT February Combinatorics 6 (the diagonals of a $4\times4$ grid) needs the fact that a map whose inner vertices all have even degree can be properly two-colored, which the book does not prove, so the problem was dropped. 2009 Utah State 27 (a soccer table) is pure casework, a long elimination of cases, and teaches nothing the set lacks. 2025 BMT Discrete 9 needs a degree argument beyond Section C2.11.1, and 2020 Duke 9 leaves "randomly split" ambiguous.
- **Readings.** 2016 HMMT November Theme 8 says "line" for what the official answer treats as the segment between two vertices; the solution says so.
- **Twins.** PUMaC problems are placed by the slug listed; their other-division twins (2017 A6 = B8, 2025 A3 = B5) are not placed anywhere else. No AMC twin is involved.
- **Hints.** One hint on 2017 PUMaC A6, and two each on 2025 PUMaC A3, 2008 PUMaC B4 and 2026 HMMT November General 10, the four hardest problems.
