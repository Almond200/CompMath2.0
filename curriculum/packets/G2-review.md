<!-- nav --> [Curriculum](../README.md) · [Geometry II](../books/geometry-2/README.md) · [Batch B6](../batches/B6-geometry-ii-review.md) · Packet

# Authoring packet: Geometry II Review (the volume review set)

`geometry-2/back/review` · Back matter, not a fifteenth chapter · Batch 6 ([plan](../batches/B6-geometry-ii-review.md), §5.5) · Written, verified.

## 1. What the set is

Twenty-seven Review Problems at the head of the back matter, titled "Geometry II Review". The approved shape (B6 §5.5, owner, 2026-12-05):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/geometry-2/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading, so the set does not read as a template) and, where useful, compares a second route;
- archive problems no chapter places, or our own; hints on the three hardest only (AUTHORING-STANDARD §14).

Every chapter is used at least once. Each answer is recomputed independently in `tools/curriculum/verify/g2_review.py` (coordinates or direct computation, not the solution's route) and compared with the live answer key.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | Ours | Review | Mixed | 4sqrt(5) | Item 1; uses G2.10, G2.6. Recomputed in g2_review.py. |
| P2 | `2007-hmmt-february-geometry-7` | Review | Mixed | 8 | Item 2; uses G2.3, G2.5, G2.7. Recomputed in g2_review.py. |
| P3 | `2009-amc-12a-22` | Review | Mixed | E | Item 3; uses G2.1, G2.14. Recomputed in g2_review.py. |
| P4 | `2008-pumac-division-a-geometry-4` | Review | Mixed | 12 | Item 4; uses G2.6, G2.9. Recomputed in g2_review.py. |
| P5 | `2012-chmmc-spring-individual-7` | Review | Mixed | 48pi/7 | Item 5; uses G2.12, G2.14. Recomputed in g2_review.py. |
| P6 | `2021-spring-amc-12b-11` | Review | Mixed | D | Item 6; uses G2.5, G2.6. Recomputed in g2_review.py. |
| P7 | Ours | Review | Mixed | 5sqrt(3) | Item 7; uses G2.11, G2.7, G2.13. Recomputed in g2_review.py. |
| P8 | `2026-lehigh-math-contest-22` | Review | Mixed | (7-3sqrt(5))/2 | Item 8; uses G2.1, G2.12. Recomputed in g2_review.py. |
| P9 | `2014-hmmt-november-general-6` | Review | Mixed | 3sqrt(14)/5 | Item 9; uses G2.8, G2.12. Recomputed in g2_review.py. |
| P10 | `2022-chmmc-individual-3` | Review | Mixed | 448/3 | Item 10; uses G2.8, G2.14. Recomputed in g2_review.py. |
| P11 | `2026-amc-12b-20` | Review | Mixed | D | Item 11; uses G2.6, G2.9. Recomputed in g2_review.py. |
| P12 | Ours | Review | Mixed | 32/5 | Item 12; uses G2.11, G2.9. Recomputed in g2_review.py. |
| P13 | `2006-amc-12a-19` | Review | Mixed | E | Item 13; uses G2.6, G2.12. Recomputed in g2_review.py. |
| P14 | `1996-aime-13` | Review | Mixed | 65 | Item 14; uses G2.5, G2.7. Recomputed in g2_review.py. |
| P15 | Ours | Review | Mixed | sqrt(6) | Item 15; uses G2.13, G2.14. Recomputed in g2_review.py. |
| P16 | `2012-amc-12a-16` | Review | Mixed | E | Item 16; uses G2.2, G2.4. Recomputed in g2_review.py. |
| P17 | `2012-pumac-division-a-geometry-7` | Review | Mixed | 541 | Item 17; uses G2.4, G2.5, G2.13, G2.14. Recomputed in g2_review.py. |
| P18 | `2021-fall-amc-12b-24` | Review | Mixed | C | Item 18; uses G2.2, G2.3, G2.7. Recomputed in g2_review.py. |
| P19 | Ours | Review | Mixed | 3sqrt(7) | Item 19; uses G2.10, G2.9, G2.7. Recomputed in g2_review.py. |
| P20 | `2024-hmmt-february-geometry-5` | Review | Mixed | 4sqrt(5)-sqrt(7) | Item 20; uses G2.2, G2.6, G2.12. Recomputed in g2_review.py. |
| P21 | `2010-aime-ii-9` | Review | Mixed | 11 | Item 21; uses G2.1, G2.6, G2.7. Recomputed in g2_review.py. |
| P22 | `2025-bmt-geometry-8` | Review | Mixed | 8sqrt(13)+2sqrt(73) | Item 22; uses G2.2, G2.3, G2.4. Recomputed in g2_review.py. |
| P23 | `1995-aime-12` | Review | Mixed | 5 | Item 23; uses G2.7, G2.14. Recomputed in g2_review.py. |
| P24 | `2024-bmt-geometry-8` | Review | Mixed | 81/20 | Item 24; uses G2.2, G2.14. Recomputed in g2_review.py. |
| P25 | `1995-aime-14` | Review | Mixed | 378 | Item 25; uses G2.2, G2.7; 1 hint. Recomputed in g2_review.py. |
| P26 | `2021-aime-i-11` | Review | Mixed | 301 | Item 26; uses G2.5, G2.13; 2 hints. Recomputed in g2_review.py. |
| P27 | `2017-amc-12a-24` | Review | Mixed | A | Item 27; uses G2.2, G2.3, G2.7, G2.12; 2 hints. Recomputed in g2_review.py. |

## 3. Choices and exclusions

- **Dropped for answer format.** 1999 Lehigh 38 and 2006 Lehigh 28 have points as answers, which the answer box cannot grade.
- **Dropped as repeats.** 2020 AMC 12A 24 (the rotation trick with three distances) repeats Example "Three distances to the vertices" in G2.12 too closely. 2019 Lehigh 32 repeats the Ptolemy point-on-arc idea already in item 2's second route.
- **Dropped as untaught.** 2020 PUMaC A6 (the smallest ellipse through a triangle) needs affine maps, which G2.12 does not teach.
- **Our own problems** cover the chapters the archive rarely mixes: parametric motion (ships, the ellipse's focal product), polar coordinates (a triangle from polar data, a focal chord), and vectors in space (skew lines in a cube).
- **Rebalanced (2026-12-05).** A review of the volume found the set lopsided: G2.7 in 13 of the 27 problems, G2.4 in one and G2.5 in two, so the cyclic-quadrilateral material was barely reviewed. Four problems that leaned on the law of sines or cosines gave way to unplaced problems on cyclic quadrilaterals, Ptolemy and Stewart: 2020 BMT Geometry 7, 2013 HMMT February Geometry 5, 2024 AMC 12B 23 and 2018 HMMT November General 8 were replaced by 2021 Spring AMC 12B 11 (Stewart), 2012 AMC 12A 16 (the tangent test and tangent–secant, with Ptolemy as the comparison), 2012 PUMaC A Geometry 7 (perpendicular chords, Ptolemy and a solid) and 2021 AIME I 11 (Ptolemy and the dot product). G2.7 is now in 9 problems, G2.4 in 3 and G2.5 in 5; every chapter is still used. The four dropped problems stay unplaced and may serve a later chapter or review.
- **Card error noticed.** 2020 CHMMC Individual 14 is filed under `ellipse-properties`, but its two equations say the focal segment is seen at $60^\circ$ or $120^\circ$: the loci are circular arcs. Recorded in QUESTIONS.md ("Tags to check") for the database lane; not used here.
