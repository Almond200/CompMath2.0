<!-- nav --> [Curriculum](../README.md) · [Calculus](../books/calculus/README.md) · Packet

# Authoring packet: Calculus Review (the volume review set)

`calculus/back/review` · Back matter, not a tenth chapter · Written, verified.

## 1. What the set is

Twenty-five Review Problems at the head of the back matter, titled "Calculus Review". It follows the shape of the other review sets (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/calculus/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- seventeen contest problems and eight of our own; hints on three of them (AUTHORING-STANDARD §14).

Every chapter is used at least once. Number of problems: K1.6 in 12, K1.4 in 9, K1.8 in 7, K1.2 in 6, K1.1 in 5, K1.3 in 4, K1.5 in 4, K1.9 in 3, K1.7 in 2. Each answer is recomputed in `tools/curriculum/verify/k1_review.py` (scans, numerical integration, numerical roots, a simulation, never the solution's route) and compared with the live answer key. The front matter's self-check is recomputed in `tools/curriculum/verify/k1_front.py`.

## 2. The problems

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2016-cmimc-algebra-4` | Review | Mixed | 50 | Item 1; uses K1.1, K1.6. Recomputed in k1_review.py. |
| P2 | own (`rv-tele`) | Review | Mixed | 10 | Item 2; uses K1.3, K1.8. Recomputed in k1_review.py. |
| P3 | `1965-ahsme-34` | Review | Mixed | B | Item 3; uses K1.1, K1.6. Recomputed in k1_review.py. |
| P4 | `1967-ahsme-35` | Review | Mixed | B | Item 4; uses K1.3, K1.4. Recomputed in k1_review.py. |
| P5 | `2012-smt-general-19` | Review | Mixed | -125 | Item 5; uses K1.5, K1.7. Recomputed in k1_review.py. |
| P6 | own (`rv-line`) | Review | Mixed | 4/3 | Item 6; uses K1.6, K1.8. Recomputed in k1_review.py. |
| P7 | `2002-lehigh-math-contest-40` | Review | Mixed | 2sqrt(6) | Item 7; uses K1.1, K1.6. Recomputed in k1_review.py. |
| P8 | own (`rv-inverse`) | Review | Mixed | 5/4 | Item 8; uses K1.5, K1.8. Recomputed in k1_review.py. |
| P9 | `2023-hmmt-november-theme-6` | Review | Mixed | 21/2 | Item 9; uses K1.2, K1.4. Recomputed in k1_review.py. |
| P10 | own (`rv-prodder`) | Review | Mixed | -81 | Item 10; uses K1.1, K1.3. Recomputed in k1_review.py. |
| P11 | `1983-aime-9` | Review | Mixed | 12 | Item 11; uses K1.4, K1.6. Recomputed in k1_review.py. |
| P12 | own (`rv-cubic`) | Review | Mixed | 27/4 | Item 12; uses K1.2, K1.8. Recomputed in k1_review.py. |
| P13 | own (`rv-powersums`) | Review | Mixed | 6 | Item 13; uses K1.3, K1.4, K1.9. Recomputed in k1_review.py. |
| P14 | `2026-lehigh-math-contest-16` | Review | Mixed | -4 | Item 14; uses K1.5, K1.6. Recomputed in k1_review.py. |
| P15 | `2023-smt-general-22` | Review | Mixed | 121/34 | Item 15; uses K1.2, K1.4. Recomputed in k1_review.py. |
| P16 | `2022-umd-hsmc-part-i-21` | Review | Mixed | D | Item 16; uses K1.4, K1.6. Recomputed in k1_review.py. |
| P17 | `2020-columbus-state-tournament-31` | Review | Mixed | C | Item 17; uses K1.6, K1.7. Recomputed in k1_review.py. |
| P18 | `1981-ahsme-28` | Review | Mixed | D | Item 18; uses K1.1, K1.4. Recomputed in k1_review.py. |
| P19 | `2014-smt-algebra-6` | Review | Mixed | 5/cbrt(68) | Item 19; uses K1.4, K1.6. Recomputed in k1_review.py. |
| P20 | `2012-smt-algebra-5` | Review | Mixed | -24 | Item 20; uses K1.2, K1.4. Recomputed in k1_review.py. |
| P21 | own (`rv-coin`) | Review | Mixed | 1/11 | Item 21; uses K1.8, K1.9. Recomputed in k1_review.py. |
| P22 | own (`rv-partial`) | Review | Mixed | proof | Item 22; uses K1.2, K1.6, K1.9; 1 hint. Read twice; the root claims are tested in k1_review.py. |
| P23 | `2018-amc-12a-24` | Review | Mixed | B | Item 23; uses K1.6, K1.8. Recomputed in k1_review.py. |
| P24 | `2015-hmmt-february-geometry-5` | Review | Mixed | pi/3 | Item 24; uses K1.5, K1.8; 1 hint. Recomputed in k1_review.py. |
| P25 | `2023-smt-algebra-8` | Review | Mixed | -1 | Item 25; uses K1.2, K1.6; 2 hints. Recomputed in k1_review.py. |

## 3. Choices and exclusions

- **Problems that other books place too.** Fourteen of the seventeen contest problems are also in an algebra or geometry book, solved there without calculus. The owner allowed this for this book (CR-21): a problem may come back when calculus solves it in another way.
- **2002, not 2011, Lehigh.** 2011 Lehigh 11 has the answer BADC, an order of letters that the app's answer box cannot compare. 2002 Lehigh 40 took its place.
- **2019 Columbus State 33 left out.** It is 2013 Columbus State 43 with another question at the end, and that problem is an Example of Section K1.5.3. Our own problem on the integral of an inverse function took its place.
- **Hints.** One each on the proof about the partial sums of $e^x$ and on 2015 HMMT Geometry 5, and two on 2023 SMT Algebra 8.
