<!-- nav --> [Curriculum](../README.md) · [Combinatorics & Probability III](../books/combinatorics-3/README.md) · [Batch B27](../batches/B27-combinatorics-iii.md) · Packet

# Authoring packet: Combinatorics & Probability III Review (the volume review set)

`combinatorics-3/back/review` · Back matter, not a twelfth chapter · Batch 27 ([plan](../batches/B27-combinatorics-iii.md)) · Written, verified.

## 1. What the set is

Twenty-five Review Problems at the head of the back matter, titled "Combinatorics & Probability III Review", in the shape of the earlier volumes' review sets (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/combinatorics-3/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method and, where useful, compares a second route;
- archive problems that no chapter places, plus two of the book's own; hints on the four hardest only (AUTHORING-STANDARD §14).

Every one of the 11 chapters is used at least once. Each answer is recomputed independently in `tools/curriculum/verify/c3_review.py` and compared with the live answer key: exhaustive enumeration, an exact recursion over outcomes or states, or brute force on small cases that confirms a formula used at full size. No live key had to change.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2004-hmmt-february-combinatorics-10` | Review | Mixed | 1/3+1/(3*2^2003) | Item 1; uses C3.5, C3.10. Recomputed in c3_review.py (the three-state chain to the 2004th power). |
| P2 | `2018-cmimc-combinatorics-5` | Review | Mixed | 55/7 | Item 2; uses C3.9, C3.10. Exact recursion over the deck. |
| P3 | `2016-cmimc-combinatorics-6` | Review | Mixed | 184 | Item 3; uses C3.9, C3.2. Every placement of the slips. |
| P4 | `2020-smt-discrete-8` | Review | Mixed | 4356 | Item 4; uses C3.5, C3.1. Paths point by point. |
| P5 | own `rv-ballot` | Review | Mixed | 7/15 | Item 5; uses C3.3, C3.9. Every order of the ballots. |
| P6 | `2008-hmmt-february-combinatorics-8` | Review | Mixed | 2025 | Item 6; uses C3.1, C3.3. Every sequence of subsets. |
| P7 | `2017-pumac-division-a-combinatorics-7` | Review | Mixed | 840 | Item 7; uses C3.3, C3.1. The forcing checked by brute force on a 4×4 board; the 8×8 count by column capacities. |
| P8 | `2025-smt-discrete-8` | Review | Mixed | 157/40 | Item 8; uses C3.10, C3.2. All 8! permutations. |
| P9 | `2019-hmmt-february-combinatorics-6` | Review | Mixed | 1225/16384 | Item 9; uses C3.4, C3.3. All 4^8 sequences of reflections. |
| P10 | `1997-aime-14` | Review | Mixed | 582 | Item 10; uses C3.9, C3.6. Every pair, numerically with a margin. |
| P11 | own `rv-necklace` | Review | Mixed | 1/6 | Item 11; uses C3.7, C3.8, C3.11. All 3^8 colorings grouped into rotation classes. |
| P12 | `2021-pumac-division-a-combinatorics-6` | Review | Mixed | 383 | Item 12; uses C3.10, C3.2. The exact chain on the counts of names. |
| P13 | `2016-hmmt-february-combinatorics-5` | Review | Mixed | 63/2 | Item 13; uses C3.10, C3.9. The exact distribution of M modulo 64. |
| P14 | `2005-hmmt-february-combinatorics-8` | Review | Mixed | 15/44 | Item 14; uses C3.10, C3.5. The four-state chain, unmerged. |
| P15 | `2017-cmimc-combinatorics-8` | Review | Mixed | 35/64 | Item 15; uses C3.10, C3.1. Every run of the process. |
| P16 | `2018-cmimc-combinatorics-8` | Review | Mixed | 25/46 | Item 16; uses C3.5, C3.10. The 12-state chain on x modulo 13, without logarithms. |
| P17 | `2022-hmmt-november-theme-10` | Review | Mixed | 47/42 | Item 17; uses C3.10, C3.9. Exact recursion on the players left. |
| P18 | `2012-lehigh-math-contest-39` | Review | Mixed | 21/26 | Item 18; uses C3.10, C3.5. All run-length states. |
| P19 | `2020-pumac-division-a-combinatorics-5` | Review | Mixed | 1515 | Item 19; uses C3.10, C3.8. Brute force over small figure-eights confirms the formula. |
| P20 | `2003-hmmt-february-combinatorics-8` | Review | Mixed | 13/8 | Item 20; uses C3.3, C3.10. All 2^15 subsets. |
| P21 | `2010-aime-ii-11` | Review | Mixed | 68 | Item 21; uses C3.1, C3.2. All 126 grids. |
| P22 | `2011-aime-i-12` | Review | Mixed | 594 | Item 22; uses C3.9, C3.4. Strings built letter by letter for each number of women. Hint. |
| P23 | `2018-aime-i-10` | Review | Mixed | 4 | Item 23; uses C3.5, C3.6. The walks step by step. Hint. |
| P24 | `2018-bmt-discrete-math-9` | Review | Mixed | 7065 | Item 24; uses C3.7, C3.1. A search of the permutations that commute with the reversal, checked against all permutations for 5 and 7 elements. Two hints. |
| P25 | `2020-hmmt-february-combinatorics-7` | Review | Mixed | 837/208 | Item 25; uses C3.10, C3.3. Exact expectation over the drawing order. Two hints. |

## 3. Considered and left out

- `2023-pumac-division-a-combinatorics-7` (810): correct (matrix-tree count), but a clean solution needs weighted spanning-tree counts beyond the book.
- `2012-pumac-division-a-combinatorics-7` (78): correct (the counts are $2\cdot3^{n-2}$), but the proof of that pattern is long casework.
- `2004-aime-i-15` (511): correct, but the count rests on a carry analysis with no clean route through the book's methods.

**Figures in the solutions** (added in the [Volume III review](../reviews/Volume-III-review.md), 2026-12-22): `rv-smt20`, `rv-pumac17`, `rv-hmmt19`, `rv-necklace` and `rv-aime10`, drawn by `tools/curriculum/figures/c3_review.py`.
