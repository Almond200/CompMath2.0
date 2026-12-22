<!-- nav --> [Curriculum](../README.md) · [Geometry III](../books/geometry-3/README.md) · [Batch B24](../batches/B24-geometry-iii-constructions.md) · Packet

# Authoring packet: Geometry III Review (the volume review set)

`geometry-3/back/review` · Back matter, not a thirteenth chapter · Batch 24 ([plan](../batches/B24-geometry-iii-constructions.md)) · Written, verified.

## 1. What the set is

Twenty-four Review Problems at the head of the back matter, titled "Geometry III Review", in the shape AUTHORING-STANDARD §15.1 fixes and Geometry II's set ([G2-review](G2-review.md)) follows:

- 24 to 30 problems in mixed order, roughly easier first (by archive rating), with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/geometry-3/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and, where useful, compares a second route;
- archive problems no chapter places, or our own; hints on the four hardest only (AUTHORING-STANDARD §14).

Every chapter is used at least once: G3.1 in 8, G3.2 in 5, G3.3 in 9, G3.4 in 2, G3.5 in 5, G3.6 in 8, G3.7 in 2, G3.8 in 3, G3.9 in 1, G3.10 in 5, G3.11 in 2, G3.12 in 1. Each answer is recomputed independently in `tools/curriculum/verify/g3_review.py`, which builds each configuration in coordinates and solves the stated conditions numerically (Newton's method or bisection, matched with the exact value to 1e-9), never by the written route, and compares the result with the live answer key.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2026-hmmt-november-general-6` | Review | Mixed | sqrt(105) | Item 1; uses G3.4, G3.6. Recomputed in g3_review.py. |
| P2 | `1988-aime-11` | Review | Mixed | 163 | Item 2; uses G3.7, G3.8. Recomputed in g3_review.py. |
| P3 | `2014-pumac-division-b-geometry-8` | Review | Mixed | 33 | Item 3; uses G3.1, G3.3, G3.6. Recomputed in g3_review.py. |
| P4 | Ours | Review | Mixed | 3sqrt(14)/14 | Item 4; uses G3.10, G3.11. Recomputed in g3_review.py. |
| P5 | `2011-pumac-division-a-geometry-6` | Review | Mixed | 17 | Item 5; uses G3.1, G3.10. Recomputed in g3_review.py. |
| P6 | `2021-cmimc-geometry-division-1-3` | Review | Mixed | 3sqrt(14) | Item 6; uses G3.1, G3.3. Recomputed in g3_review.py. |
| P7 | `2017-hmmt-november-theme-8` | Review | Mixed | 27sqrt(6)*pi/8 | Item 7; uses G3.7, G3.10, G3.11. Recomputed in g3_review.py. |
| P8 | `2025-mmaths-individual-12` | Review | Mixed | 314 | Item 8; uses G3.3, G3.6. Recomputed in g3_review.py. |
| P9 | `2017-hmmt-february-geometry-9` | Review | Mixed | 21sqrt(15)/4 | Item 9; uses G3.4, G3.8. Recomputed in g3_review.py. |
| P10 | Ours | Review | Mixed | 29/5 | Item 10; uses G3.2, G3.3, G3.12. Recomputed in g3_review.py. |
| P11 | `2019-smt-geometry-10` | Review | Mixed | 26 | Item 11; uses G3.1, G3.3. Recomputed in g3_review.py. |
| P12 | `2024-aime-ii-12` | Review | Mixed | 23 | Item 12; uses G3.6, G3.10. Recomputed in g3_review.py. |
| P13 | `2022-smt-geometry-10` | Review | Mixed | (240+180sqrt(2))*pi | Item 13; uses G3.3, G3.6. Recomputed in g3_review.py. |
| P14 | `2022-pumac-division-a-geometry-7` | Review | Mixed | 629 | Item 14; uses G3.2, G3.9; 1 hint. Recomputed in g3_review.py. |
| P15 | `2021-hmmt-february-geometry-8` | Review | Mixed | 24200 | Item 15; uses G3.1, G3.10. Recomputed in g3_review.py. |
| P16 | `2009-hmmt-february-geometry-10` | Review | Mixed | 9 | Item 16; uses G3.5, G3.6. Recomputed in g3_review.py. |
| P17 | `2010-aime-ii-14` | Review | Mixed | 7 | Item 17; uses G3.1, G3.5. Recomputed in g3_review.py. |
| P18 | `2002-aime-ii-15` | Review | Mixed | 282 | Item 18; uses G3.3, G3.6. Recomputed in g3_review.py. |
| P19 | `2018-cmimc-geometry-10` | Review | Mixed | 128 | Item 19; uses G3.2, G3.5; 1 hint. Recomputed in g3_review.py. |
| P20 | `2019-aime-ii-15` | Review | Mixed | 574 | Item 20; uses G3.2, G3.3. Recomputed in g3_review.py. |
| P21 | `2020-aime-ii-15` | Review | Mixed | 717 | Item 21; uses G3.1, G3.5. Recomputed in g3_review.py. |
| P22 | `2021-aime-ii-14` | Review | Mixed | 592 | Item 22; uses G3.1, G3.2. Recomputed in g3_review.py. |
| P23 | `2018-aime-ii-14` | Review | Mixed | 227 | Item 23; uses G3.5, G3.6; 2 hints. Recomputed in g3_review.py. |
| P24 | `2020-aime-i-15` | Review | Mixed | 58 | Item 24; uses G3.3, G3.8; 2 hints. Recomputed in g3_review.py. |

## 3. Choices and exclusions

- **Pool.** Candidates came from `node tools/curriculum/candidates.cjs --tree geo` (unplaced problems rated 1900 to 3700); every key above was recomputed before a problem was chosen. No key needed correcting. The archive ratings run from 1900 to 3500.
- **Dropped for the route.** 2018 HMMT February Geometry 8 (key 304, verified: $K$ is where the tangent at $A$ meets $BC$, so the answer is $KA^2$) was dropped because no proof that $K$ lies on that tangent was found with the book's tools (polars and Brocard's theorem reduce it to an equivalent statement but do not close it). 2025 PuMaC A Geometry 7 needs the general circle equation in barycentrics, which G3.7 does not develop. 2019 PuMaC A Geometry 7, 2015 PuMaC A Geometry 7, 2016 PuMaC A Geometry 8 and 2010 HMMT February Geometry 10 were verified but repeat routes already in the set; they stay unplaced for a later book.
- **Configurations.** Three solutions settle a configuration the statement leaves open, and the verification script checks it: in 2009 HMMT February Geometry 10 the tangent point lies between $D$ and $C$ because otherwise $AB<2$; in 2011 PuMaC A Geometry 6 the minimum is attained at $P=(8,4)$, not at the arc's midpoint (the live grading note already says so); in 2021 AIME II 14 only $17t=180^\circ-11t$ is possible.
- **Our own problems** cover the chapters the archive rarely mixes: a tetrahedron with equal opposite edges and its largest ball (G3.11's box model with G3.10's weighted bound), and a pedal-area condition that is the radical axis in disguise (G3.12's lemma, from G3.2 and G3.3).
- **Figures in the solutions** (added in the [Volume III review](../reviews/Volume-III-review.md), 2026-12-22): 22 of the 24 solutions end with a figure from `tools/curriculum/figures/g3_review.py`; `rv-aime88` and `rv-hmmt17n` have none, since each is one line of coordinates. The statements carry none, because a figure for either problem of our own would give away its method (the box, the radical axis).
