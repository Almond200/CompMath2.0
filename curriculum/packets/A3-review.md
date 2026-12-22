<!-- nav --> [Curriculum](../README.md) · [Algebra III](../books/algebra-3/README.md) · [Read-through](../reviews/A3-review.md) · Packet

# Authoring packet: Algebra III Review (the volume review set)

`algebra-3/back/review` · Back matter, not an eleventh chapter · Written, verified.

## 1. What the set is

Twenty-five Review Problems at the head of the back matter, titled "Algebra III Review". It follows the shape of the Number Theory III and Geometry III review sets (AUTHORING-STANDARD §15.1):

- 24 to 30 problems in mixed order, roughly easier first, with nothing on the page naming a chapter or method;
- every problem needs ideas from at least two chapters (the `uses` field in `js/data/curriculum/algebra-3/review.js`, checked by `tools/curriculum/check-matter.cjs` but never shown);
- every solution opens by naming what in the statement called for its method (without a run-in heading) and links the results it uses;
- archive problems that no chapter places, all twenty-five; hints on four of them (AUTHORING-STANDARD §14).

Every chapter is used at least once. Number of problems: A3.3 in 10, A3.2 in 8, A3.1 in 7, A3.9 in 7, A3.6 in 6, A3.4 in 5, A3.5 in 4, A3.7 in 3, A3.8 in 3, A3.10 in 2. Each answer is recomputed independently in `tools/curriculum/verify/a3_review.py` (numerical roots, exact iteration, linear algebra or a scan, never the solution's route) and compared with the live answer key. The front matter's self-check is recomputed in `tools/curriculum/verify/a3_front.py`.

## 2. The problems

Archive slugs below are the problems this set places; the candidate tool treats them as used.

| # | Problem | Role | Placement | Key | Check |
|---|---|---|---|---|---|
| P1 | `2005-hmmt-february-algebra-8` | Review | Mixed | 1/2 | Item 1; uses A3.1, A3.7. Recomputed in a3_review.py. |
| P2 | `2022-bmt-algebra-8` | Review | Mixed | 2022!+2^2022-1 | Item 2; uses A3.3, A3.10. Recomputed in a3_review.py. |
| P3 | `2006-hmmt-february-algebra-8` | Review | Mixed | (1+i*sqrt(7))/2,(1-i*sqrt(7))/2,(-1+i*sqrt(11))/2,(-1-i*sqrt(11))/2 | Item 3; uses A3.3, A3.5. Recomputed in a3_review.py. |
| P4 | `2017-cmimc-algebra-6` | Review | Mixed | 24+12sqrt(3) | Item 4; uses A3.4, A3.9. Recomputed in a3_review.py. |
| P5 | `2006-hmmt-february-algebra-6` | Review | Mixed | -37 | Item 5; uses A3.2, A3.3. Recomputed in a3_review.py. |
| P6 | `2017-bmt-analysis-6` | Review | Mixed | -336 | Item 6; uses A3.3, A3.6. Recomputed in a3_review.py. |
| P7 | `2021-smt-algebra-9` | Review | Mixed | 69 | Item 7; uses A3.1, A3.4. Recomputed in a3_review.py. |
| P8 | `2020-lehigh-math-contest-35` | Review | Mixed | -5 | Item 8; uses A3.3, A3.5. Recomputed in a3_review.py. |
| P9 | `2012-hmmt-february-algebra-6` | Review | Mixed | 2^1006*sqrt(2^2010+2)-2^2011 | Item 9; uses A3.2, A3.6. Recomputed in a3_review.py. |
| P10 | `2022-pumac-division-a-algebra-6` | Review | Mixed | 2205 | Item 10; uses A3.2, A3.10; 1 hint; figure. Recomputed in a3_review.py. |
| P11 | `2020-smt-algebra-7` | Review | Mixed | -(sqrt(6)+sqrt(2))/2 | Item 11; uses A3.6, A3.8. Recomputed in a3_review.py. |
| P12 | `2016-cmimc-algebra-8` | Review | Mixed | 240 | Item 12; uses A3.3, A3.9. Recomputed in a3_review.py. |
| P13 | `2012-hmmt-february-algebra-7` | Review | Mixed | sqrt(2) | Item 13; uses A3.1, A3.5. Recomputed in a3_review.py. |
| P14 | `2014-hmmt-february-algebra-6` | Review | Mixed | 41/2 | Item 14; uses A3.2, A3.4, A3.9. Recomputed in a3_review.py. |
| P15 | `2012-aime-ii-8` | Review | Mixed | 40 | Item 15; uses A3.1, A3.2, A3.9. Recomputed in a3_review.py. |
| P16 | `1988-ahsme-30` | Review | Mixed | E | Item 16; uses A3.5, A3.6, A3.8. Recomputed in a3_review.py. |
| P17 | `2013-hmmt-february-algebra-7` | Review | Mixed | 15309/256 | Item 17; uses A3.6, A3.7. Recomputed in a3_review.py. |
| P18 | `2017-hmmt-february-algebra-and-number-theory-7` | Review | Mixed | -1008/2017 | Item 18; uses A3.4, A3.6. Recomputed in a3_review.py. |
| P19 | `2009-hmmt-february-algebra-9` | Review | Mixed | 8 | Item 19; uses A3.1, A3.4. Recomputed in a3_review.py. |
| P20 | `2014-aime-i-14` | Review | Mixed | 263 | Item 20; uses A3.1, A3.2. Recomputed in a3_review.py. |
| P21 | `2013-aime-ii-12` | Review | Mixed | 540 | Item 21; uses A3.3, A3.9. Recomputed in a3_review.py. |
| P22 | `2010-hmmt-february-algebra-5` | Review | Mixed | -90 | Item 22; uses A3.1, A3.3, A3.9; 1 hint. Recomputed in a3_review.py. |
| P23 | `2004-hmmt-february-algebra-10` | Review | Mixed | -2010012/2010013 | Item 23; uses A3.2, A3.3. Recomputed in a3_review.py. |
| P24 | `2003-aime-ii-15` | Review | Mixed | 15 | Item 24; uses A3.7, A3.8, A3.9; 1 hint. Recomputed in a3_review.py. |
| P25 | `2007-hmmt-february-algebra-9` | Review | Mixed | 1±sqrt(5),-2 | Item 25; uses A3.2, A3.3; 2 hints. Recomputed in a3_review.py. |

## 3. Choices and exclusions

- **Pool.** Candidates came from `node tools/curriculum/candidates.cjs` (unplaced problems filed in the algebra tree). Every key above was recomputed before a problem was chosen.
- **Answer key fixed.** 2016 CMIMC Algebra 8 (the sum of $\frac1{r^2+1}$ over the roots of $x^{20}-7x^3+1$): the official solution reaches $-\frac{(21-20i)(2-7i)}{53}$ and writes the imaginary part as $182$, but $147+40=187$. The sum is $\frac{187}{53}$, so $m+n=240$, not $235$; the twenty roots computed numerically give $3.5283\ldots$. The key is now $240$, with a grading note in `js/data/problems/answer-keys-short.js`, a review record in `tools/data/diagnostic-reviews.json`, a follow-up in `js/data/problems/review-guidance.js` and a note at the end of the book's solution.
- **Answers that cannot be typed or compared.** The app's answer comparison evaluates real numbers of ordinary size. So the set asks for $a$, $b$, $c$ in $a!+2^b-c$ (2022 BMT Algebra 8) and in $2^a\sqrt{2^b+2}-2^c$ (2012 HMMT Algebra 6), and for the squares of the imaginary parts of the four complex solutions (2006 HMMT Algebra 8). `a3_review.py` compares the three live keys with the computed values separately.
- **Steps the usual solutions leave out.** 2010 HMMT Algebra 5: the ten roots of the power sum are shown to be different, without which "the sum of all possible values" is not the sum of the roots. 2022 PUMaC Algebra A6: a point $O$ with the required angles is shown to exist, so the bound is reached. 2012 AIME II 8: the smaller product is shown to come from an actual pair $(z,w)$. 2004 HMMT Algebra 10: the five squares are shown to be different.
- **Twins.** 2022 PUMaC A6 is the same problem as `2022-pumac-division-b-algebra-8`, which is not placed anywhere else.
- **Hints.** One each on 2022 PUMaC A6, 2010 HMMT Algebra 5 and 2003 AIME II 15, and two on 2007 HMMT Algebra 9.
- **Figure.** One, in the solution of 2022 PUMaC A6: the three quadratic forms as three triangles at one point. It is drawn from exact data by `tools/curriculum/figures/a3_review.py`, and is the first figure on a review page; `check-matter.cjs` now fails if a matter page names a figure that does not exist.
