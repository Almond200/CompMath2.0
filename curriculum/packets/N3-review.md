<!-- nav --> [Curriculum](../README.md) · [Number Theory III](../books/number-theory-3/README.md) · [Batch B26](../batches/B26-number-theory-iii.md) · Packet

# Authoring packet: Number Theory III Review (the volume review set)

`number-theory-3/back/review` · Back matter, not a tenth chapter · Batch 26 ([plan](../batches/B26-number-theory-iii.md)) · Written, verified.

## 1. What the set is

Twenty-five Review Problems at the head of the back matter, titled "Number Theory III Review". It follows the shape of the Number Theory II and Geometry III review sets (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/number-theory-3/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and links the results it uses;
- archive problems that no chapter places, and one of our own where the archive leaves a chapter uncovered; hints on the four hardest only (AUTHORING-STANDARD §14).

Every one of the 9 chapters is used at least once: N3.1 in 11 problems, N3.3 in 9, N3.4 and N3.9 in 8, N3.2 in 7, N3.6 in 6, N3.8 in 2, N3.5 and N3.7 in 1. Each answer is recomputed independently in `tools/curriculum/verify/n3_review.py` (direct search, exact big-integer arithmetic, a rank over GF(257) or counts over residues, never the solution's route) and compared with the live answer key. The front matter's self-check is recomputed in `tools/curriculum/verify/n3_front.py`.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2020-pumac-division-a-number-theory-4` | Review | Mixed | 706 | Item 1; uses N3.1, N3.3. Recomputed in n3_review.py. |
| P2 | `2025-amc-12b-23` | Review | Mixed | E | Item 2; uses N3.1, N3.4. Recomputed in n3_review.py. |
| P3 | `2008-duke-math-meet-individual-8` | Review | Mixed | 24 | Item 3; uses N3.1, N3.2. Recomputed in n3_review.py. |
| P4 | `2022-chmmc-individual-15` | Review | Mixed | 65460 | Item 4; uses N3.1, N3.4. Recomputed in n3_review.py. |
| P5 | `2017-cmimc-number-theory-5` | Review | Mixed | 1152 | Item 5; uses N3.3, N3.4. Recomputed in n3_review.py. |
| P6 | `2017-cmimc-number-theory-6` | Review | Mixed | 987546 | Item 6; uses N3.2, N3.8. Recomputed in n3_review.py. |
| P7 | `2014-smt-advanced-8` | Review | Mixed | 2^1007*3^671 | Item 7; uses N3.3, N3.9. Recomputed in n3_review.py. |
| P8 | `2021-cmimc-algebra-and-number-theory-division-2-7` | Review | Mixed | 1481 | Item 8; uses N3.3, N3.4. Recomputed in n3_review.py. |
| P9 | `2020-aime-ii-5` | Review | Mixed | 151 | Item 9; uses N3.8, N3.9. Recomputed in n3_review.py. |
| P10 | `2017-aime-i-13` | Review | Mixed | 59 | Item 10; uses N3.6, N3.9. Recomputed in n3_review.py. |
| P11 | `2008-pumac-division-a-number-theory-10` | Review | Mixed | 9 | Item 11; uses N3.6, N3.9. Recomputed in n3_review.py. |
| P12 | Ours | Review | Mixed | 43 | Item 12; uses N3.7, N3.2, N3.9. Recomputed in n3_review.py. |
| P13 | `2013-smt-advanced-10` | Review | Mixed | 652 | Item 13; uses N3.1, N3.3, N3.4. Recomputed in n3_review.py. |
| P14 | `1999-aime-7` | Review | Mixed | 650 | Item 14; uses N3.3, N3.4. Recomputed in n3_review.py. |
| P15 | `2018-cmimc-number-theory-8` | Review | Mixed | 19 | Item 15; uses N3.1, N3.6. Recomputed in n3_review.py. |
| P16 | `2023-aime-ii-5` | Review | Mixed | 719 | Item 16; uses N3.1, N3.6. Recomputed in n3_review.py. |
| P17 | `2021-cmimc-algebra-and-number-theory-division-1-6` | Review | Mixed | 7800 | Item 17; uses N3.1, N3.9. Recomputed in n3_review.py. |
| P18 | `2016-arml-individual-10` | Review | Mixed | 1321 | Item 18; uses N3.2, N3.3. Recomputed in n3_review.py. |
| P19 | `2026-amc-12b-25` | Review | Mixed | D | Item 19; uses N3.2, N3.4. Recomputed in n3_review.py. |
| P20 | `2021-fall-amc-12b-25` | Review | Mixed | C | Item 20; uses N3.1, N3.9. Recomputed in n3_review.py. |
| P21 | `2002-aime-i-9` | Review | Mixed | 757 | Item 21; uses N3.1, N3.9. Recomputed in n3_review.py. |
| P22 | `2024-smt-discrete-8` | Review | Mixed | 257^248 | Item 22; uses N3.2, N3.3; 1 hint. Recomputed in n3_review.py. |
| P23 | `2020-cmimc-algebra-and-number-theory-9` | Review | Mixed | 30024 | Item 23; uses N3.5, N3.6; 1 hint. Recomputed in n3_review.py. |
| P24 | `2019-aime-ii-12` | Review | Mixed | 47 | Item 24; uses N3.4, N3.6; 1 hint. Recomputed in n3_review.py. |
| P25 | `2019-cmimc-algebra-and-number-theory-10` | Review | Mixed | 19 | Item 25; uses N3.1, N3.2, N3.3; 2 hints. Recomputed in n3_review.py. |

## 3. Choices and exclusions

- **Pool.** Candidates came from `node tools/curriculum/candidates.cjs --tree nt` (unplaced problems rated 2000 to 3600, all filings in the number theory tree). Every key above was recomputed before a problem was chosen.
- **Answer key fixed.** 2016 CMIMC Number Theory 4 ($R(n)\mid Q(n)$ for $n\le70$): the official solution counts 18, 50 and 54 as failures, but for $18=2\cdot3^2$, $R=4$ divides $Q=2^2\cdot3^3$, for $50=2\cdot5^2$, $R=4$ divides $Q=2^2\cdot5^5$, and for $54=2\cdot3^3$, $R=27$ divides $Q=108$. The answer is 57, not 54; the key is now 57, with a grading note in `js/data/problems/answer-keys-short.js`, a review record in `tools/data/diagnostic-reviews.json` and a follow-up in `js/data/problems/review-guidance.js`. The official solution was read in the organizers' repository (`howard36/cmimc-official`, `2016_NumberTheory_S.tex`). The problem was not placed in the set.
- **Large answers.** The app's answer comparison evaluates numerically, so it cannot compare $257^{248}$ or $2^{1007}3^{671}$ with anything. The set therefore asks for the exponent of $257$ (2024 SMT Discrete 8) and for the two exponents of $a_{2014}$ (2014 SMT Advanced 8); `n3_review.py` checks the live keys $257^{248}$ and $2^{1007}\cdot3^{671}$ exactly against the computed values.
- **Dropped for the route.** 2021 HMMT February A&NT 8 (key 20, verified: the solutions are $n=5k^2-1$) needs the fact that $x_n$ is squarefree, which a computation confirms for $p\le53$ and $n<2100$ but for which no short proof with the book's tools was found. 2012 PUMaC A Number Theory 5 (key 2008, verified) needs the density of $n\alpha$ modulo $1$ for irrational $\alpha$, which no chapter develops. 2012 PUMaC A Number Theory 8 has exponents $2^n-1$ with $n\le100$, too large to recompute independently. 2022 UMD HSMC Part I 23 repeats the route of 2016 ARML I-10 (the order of $2$ modulo the primes of $x^2\pm x+1$).
- **Our own problem.** No unplaced archive problem needs N3.7, so `rv-balanced` asks how many $n<10^{100}$ with $1+\cdots+n$ a square are multiples of $7$: the Pell chain of $x^2-8y^2=1$, its period modulo $7$, and a size bound.
- **Twins.** 2008 PUMaC A10 is the same problem as `2008-pumac-division-b-number-theory-10`, which is not placed anywhere else. The 2021 CMIMC A&NT Division 2 problem 7 has no Division 1 copy.
- **Hints.** One hint each on 2024 SMT Discrete 8, 2020 CMIMC A&NT 9 and 2019 AIME II 12, and two on 2019 CMIMC A&NT 10, the four hardest problems (2017 AIME I 13 is rated 3160 but short once the failing blocks are written down).
