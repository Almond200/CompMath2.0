# Audits: cards, tiers and ratings

The reviews of tiers, importance, methods and difficulty. Moved here from [AUDITS.md](../../../AUDITS.md) on 2026-12-26, unchanged. Counts and "now" are of each entry's date.

## Owner review of tiers, importance, methods and difficulty (2026-11-20)

At the owner's request ("prune the app and add to it now that we have seen how the thing holds up in practice"), with 19,515 problems filed. Only clear outliers were changed; a card one importance level from its usage rank was left alone as a judgement call.

**Missing methods.** 134 problems cited proof-method cards (`proof-by-construction` 57, `induction` 53, `pigeonhole-argument` 27, `strong-induction` 7, `proof-by-contradiction` 4) as stand-ins, nearly all HMMT, PUMaC, Duke, UMD and CMIMC problems. Their official statements were read: the contest routes are two moves no card held. New methods `bound-and-construct` (the largest or smallest possible value: a bound plus an example meeting it) and `small-cases-pattern` (work out small $n$, find the rule, confirm it from the recursion), P77 and P78. 84 problems were retagged one by one (60 HMMT, 24 others); a few had a wrong card, e.g. 2011 HMMT February A&C #5 ($a\star b=ab+a+b$) is `defined-operation` + `sfft`, 2018 HMMT February C6 is `backward-induction`, 1986 AJHSME #22 is `contrapositive`, 1999 UMD #20 is `injectivity-surjectivity`. Three HMMT problems keep pigeonhole, which they do use. Later the same day CMIMC's 7 were read from the cached official papers and BMT's 4 from its archive, and retagged (95 in all): CMIMC 2017 Computer Science #4 counts transitive tournaments (`round-robin-tournaments`, `permutations-combinations`), the rest are bound-and-construct or small cases. **Pending:** PUMaC's 34; its archive returned 503 to every request and its certificate fails through this container's proxy.

**CMIMC links repaired.** Every `cmimc.math.cmu.edu/archive/...` URL now returns 404, the archive index included. The same papers and solutions are in the source repository of CMIMC's own site (`howard36/cmimc-official`, `public/assets/docs/past-tests/`, last updated July 2022, so it covers exactly the filed 2016 to 2022); at the owner's word the links now open them in GitHub's PDF viewer. All 33 papers and their 33 solution files behind the 306 problems were checked against the repository's file list.

**Tiers (CONVENTIONS, Tiers).** A tier is where a card is first needed. Evidence counted only the main route of AMC 8/10/12, AHSME (the AMC 12) and AJHSME (the AMC 8) problems, and AIME 1 to 10 against 11 to 15; alternative routes (`trickFormulas`) and the invitational contests do not count. 103 cards moved down to where they are first needed:

- AIME Early → AMC (50): `arctan-telescoping`, `box-tetrahedron`, `burnsides-lemma`, `catalan-numbers`, `complex-bash`, `concyclicity-tests`, `cone-insphere`, `cross-section-method`, `crt-solution-counting`, `descartes-rule-signs`, `determinant-geometric`, `dihedral-angle`, `double-counting`, `double-summation`, `function-symmetry-equation`, `homothety-monge`, `incenter-excenter-lemma`, `inverse-trig-identities`, `lagrange-interpolation`, `lattice-points-circle`, `lcm-pair-counting`, `menelaus-theorem`, `modular-inverse`, `nested-subset-pairs`, `newtons-sums`, `orthocenter-properties`, `p-adic-valuation`, `parking-functions`, `perp-to-angle-bisector`, `pitots-theorem`, `polya-urn`, `polynomial-crt`, `rearrangement`, `reflection-composition`, `reflection-principle`, `root-transformations`, `rotated-line-angle`, `rotation-reflection-matrices`, `rotation-trick`, `square-crossing-segments`, `squeeze-between-squares`, `steiner-neighborhood`, `strategy-stealing`, `subtract-and-factor`, `surjections`, `trig-substitution`, `triple-angle`, `unfold-the-bounces`, `vector-bash`, `vector-dot-product`
- AIME Late → AIME Early (2): `barycentric-coordinates`, `conic-perpendicular-radii`
- AIME Late → AMC (35): `affine-transformations`, `arbelos`, `archimedes-broken-chord`, `brahmagupta-fibonacci`, `cauchy-functional-equations`, `closing-polygon-vectors`, `conic-classification`, `corner-circle-chain`, `cramers-rule`, `determinant-basics`, `equiangular-hexagon-area`, `exradii`, `generalized-binomial-series`, `graph-coloring`, `hensel-lifting`, `insphere-radius`, `linear-change-of-variables`, `lucas-theorem`, `median-triangle-area`, `monovariant`, `multiplicative-order`, `orthic-triangle`, `pell-equation`, `pisano-periods`, `plane-intercept-form`, `point-plane-distance`, `power-minus-self`, `projection-formula`, `ptolemy-equilateral`, `reciprocal-power-sums`, `rouths-theorem`, `skew-lines-distance`, `trig-telescoping-product`, `useful-factorizations`, `vector-projection`
- Olympiad → AIME Early (2): `cross-ratio`, `shooting-lemma`
- Olympiad → AIME Late (5): `carnots-perpendicularity-theorem`, `inversion-properties`, `minkowski-inequality`, `power-of-a-point-linearity`, `steiner-ratio-theorem`
- Olympiad → AMC (9): `contrapositive`, `cyclotomic-polynomials`, `farey-sequences`, `hook-length-formula`, `leibniz-formula`, `proof-by-construction`, `smoothing-method`, `sprague-grundy`, `wlog-symmetry`

`derivative-extremum` was not moved: its only AMC citation (2025 AMC 10A #9) used a derivative, against the owner's no-calculus rule, and was rewritten with one sample value ($100(-\tfrac18+\tfrac12)=37.5\gt25$) instead. The card itself is calculus and is left for the owner to keep or retire; four other problems (CMIMC, Math Prize for Girls) cite it.

**Importance (judged within the subsection).** Each subsection was ranked by usage, AMC/AIME problems counted fully and other contests at a quarter. Changed: cards two or more levels below their rank with at least five AMC/AIME uses; the Lowest cards that now have tagged problems, which CONVENTIONS forbids; and Medium cards no problem uses, moved one level to Low. The proof-method subject was left alone. Shown as (all problems/AMC and AIME):

- low → high: `regular-tetrahedron` (24/5), `inscribed-square` (20/9), `percent-change` (188/111), `mean-median-mode` (110/69), `joined-shapes-perimeter` (15/14), `vector-bash` (14/11), `painted-cubes` (20/10), `defined-operation` (86/59), `palindromes` (35/18), `truth-tellers-logic` (54/28), `counting-shapes` (18/13)
- lower → high: `steiner-neighborhood` (9/8), `lattice-points-circle` (7/5), `farey-sequences` (13/5), `placing-digits-extremes` (25/18), `reading-graphs` (52/49)
- lower → medium: `parallel-lines-distance` (7/5), `only-even-prime` (30/11), `round-up-whole-items` (16/13), `scoring-rules` (13/8), `magic-squares` (29/7)
- lowest → lower: `arbelos` (1/1), `poncelet-closure` (1/0), `mobius-transformations` (6/0), `resultant-discriminant` (14/0), `cardano-cubic` (5/0), `eigenvalues-characteristic` (1/0), `dirichlet-convolution` (5/0), `dirichlet-primes-progression` (3/0), `carmichael-numbers` (1/0), `floor-sum-reciprocity` (2/0), `stirling-first-kind` (2/0), `probability-generating-functions` (4/0)
- medium → low: `incenter-area-split` (0/0), `perpendicularity-lemma` (0/0), `contact-triangle` (0/0), `euler-line-parallel-side` (0/0), `fundamental-theorem-symmetric` (0/0), `squared-binomial-sum` (0/0), `expected-fixed-points` (0/0), `planar-graph-bound` (0/0), `konigs-theorem` (0/0), `scale-one-level` (0/0), `shared-leg-pythagoras` (0/0), `ravi-substitution` (0/0), `equal-edge-tetrahedron` (0/0)

The newly High formula cards whose subsection has a section in its Core list joined it (`regular-tetrahedron`, `inscribed-square`, `percent-change`, `mean-median-mode`, `lattice-points-circle`).

**Difficulty inflation.** Median rating by fifth of the paper, papers from 2015 (HMMT from official solve counts):

| Contest | 1st | 2nd | 3rd | 4th | 5th |
|---|---|---|---|---|---|
| HMMT February | 1635 | 2100 | 2490 | 3125 | 3770 |
| HMMT November | 1150 | 1435 | 1755 | 1990 | 2375 |
| PUMaC A, before → after | 2250 → 1650 | 2850 → 2050 | 3250 → 2450 | 3550 → 2900 | 3850 → 3450 |
| PUMaC B, before → after | 1600 → 1300 | 2300 → 1680 | 2700 → 1950 | 3150 → 2350 | 3500 → 2820 |
| BMT, before → after | 1275 → 1250 | 1900 → 1650 | 2475 → 2005 | 2900 → 2450 | 3500 → 3100 |

PUMaC sat above HMMT February at every position and BMT level with it. Each was mapped by one increasing scale (Codex's order kept; PUMaC problems shared by both divisions stay equal), and each reason says so. The other contests sit sensibly against LIVE's AMC/AIME anchors. (Corrected on 2026-12-24: ten of them sat about 700 points too low; see DIFFICULTY-RATINGS.md, "Ten contests moved onto the AMC scale".) Separately, 415 estimates pinned at a floor of 100 now run from 10 to 90.

## Proof Methods kept olympiad-only (2026-11-21)

Owner: Proof Methods is for olympiad proof techniques; the cards the 2026-11-20 review moved to the AMC tier stay there as proof cards, and their AMC uses get a card in a regular section.

- Back to Olympiad tier and level: `contrapositive`, `disproof-by-counterexample`, `wlog-symmetry`, `proof-by-construction`, `proof-by-cases` (the five Proof Methods cards at AMC). Their Contest profiles now point to the AMC card. `contrapositive` and `wlog-symmetry` gained proof exercises (they had too few practice problems once their AMC problems moved).
- New AMC methods in Counting & Probability, group Reading Statements: `if-then-statements` (P79; the 30 problems that cited `contrapositive`) and `settle-with-an-example` (P80; 14 from `disproof-by-counterexample`, 2 from `proof-by-construction`). Testing the Answer in Checking Your Work now holds `settle-with-an-example`.
- `wlog-symmetry`'s 16 AMC and SMT uses went to the existing Symmetry Arguments (`symmetry-probability`), broadened to counting, fixing one choice, equal unknowns and ordering symmetric variables, rather than a second symmetry card.
- PUMaC problems citing these cards (7 counterexample, 2 construction, 1 WLOG) wait with PUMaC's other proof-tagged problems for its archive (certificate error from here).

Tag fixes found while importing SMT statements:

- 2023 SMT General #10: `right-triangle-inradius` / `geo.tri.radii.in` → `folded-paper`, `pythagorean-theorem` / `geo.basic.pyth.fold` (reflecting a triangle over the diagonal is a fold; no inradius in the route).
- 2020 SMT General #6: `grid-paths`, `complementary-counting` / `cp.struct.paths.obstacle` → `time-per-leg`, `pythagorean-theorem` / `alg.word.rates.motion` (a timing problem; nothing is counted).

Tag fixes found while importing BMT statements:

- 2016 BMT Geometry #9: `rotation-reflection-matrices` → `law-of-cosines` (squares on the sides of a right triangle: $DG^2=4a^2+b^2$ and $EI^2=a^2+4b^2$ by the law of cosines at $B$ and $A$; no transformation matrices are used).
- 2020 BMT Algebra #9: `determinant-basics`, `matrix-inverse` → `cubes-minus-3abc` (the equation is $x^3+y^3+z^3-3xyz=1$ with $x=a$, $y=\sqrt[3]{3}\,b$, $z=\sqrt[3]{9}\,c$; no matrix is inverted).
- 2024 BMT Discrete #1: added `palindromes` (the route lists three-digit palindromes and tests divisibility by 3), as on 2023 BMT Discrete #1.

Calculus problems added to mixed rounds (owner, 2026-11-21): BMT Analysis 2013 #3, 5, 8, 9, 10; 2014 #5, 9; 2015 #9, 10; 2016 #6, 8, 9; 2017 #3, 8, 9. Each is `formulas: []`, `calculus: true`, no tree, rated by author estimate (manual ratings file) and given a statement from the official paper. The difficulty snapshot was patched by hand (15 lines and the manual count) because re-running `tools/import-live-ratings.py` pulls a newer LIVE snapshot and rewrites about 1,100 unrelated lines.
- 2019 ARML Individual #8: `orthocenter-properties` / `geo.tri.centers.ortho` → `coordinate-bash` / `geo.poly.quad.para` (no orthocenter appears: the midline $PQ\parallel AR$ of a parallelogram, a right angle at $X$, and $IA=IL$ put $I$ on the perpendicular bisector of $AL$ through $Q$; a coordinate set-up is the route).

Gaps filled (owner, 2026-11-21): see CHANGELOG. Ratings are author estimates from each problem's level in its paper. Columbus 2018 #44 and #49 are the same problem printed twice in the paper. Columbus 1994 #41: the printed figure has only BC = 150; the figure looks like a 30-60-90 triangle with the sector centred at A, area about 2568 (choice (d) is 2586), so any answer key would be a guess.

Tag fixes found while importing CMIMC statements (2026-11-21): 2018 Geometry #2 lost `derivative-extremum` (no calculus is used); 2018 Number Theory #8 `cubes-minus-3abc` → `modular-basics`; 2021 Combinatorics and Computer Science Div 1 #1 and Div 2 #3 (choose 5 of 15 balls with exactly two adjacent gaps equal to 1) `expected-value`, `hockey-stick` / `cp.exp.basic` → `stars-and-bars`, `casework-method` / `cp.basic.comb.gaps`.

Tag fix found while importing MMATHS statements (2026-11-21): 2015 Individual #8 and #9 had each other's tags (#8 counts even-sum subsets of the divisors of 700, `bijection-method`, `number-of-divisors`, `cp.basic.comb.subsets`; #9 minimises $\cos 2x+3\cos x$, `double-angle`, `vertex-form`, `alg.ineq.optimize.quad`); swapped. Duke Math Meet (156 problems) needed no tag change.

Tag fixes found while importing UMD HSMC statements (1997 to 2015, 2026-11-21): 1999 Part I #22 (domino cover of a checkerboard with squares removed) `casework-method` / `cp.struct.paths.walks` → `invariants-coloring`, `settle-with-an-example` / `cp.logic.invariant.parity`; 2000 #7 (three pigs losing money at rates) `percent-change` → `work-rates` / `alg.word.rates.work`; 2002 #14 (red chocolate on Friday) `working-backwards` → `symmetry-probability` / `cp.prob.basic.count`; 2010 #16 `squeeze-between-squares` → `functional-substitution` (no squares appear); 2014 #12 (pyramid with all edges 1) `regular-tetrahedron` → `prism-pyramid-volumes`. Noted, not changed: the pizza-area comparisons (1997 #2, 2000 #2, 2010 #2, 2003 #13, 2004 #3) sit under `geo.poly.composite.arcs`, which names arcs, not circle areas; a plain circle-area node would fit better.

Tag fixes found while importing Lehigh statements (2010 to 2026 checked; 2004 to 2009 so far, 2026-11-21): 2004 #31 ($2^8+2^{11}+2^n$ a perfect square) and #32 (the shaded region in a square cut by four lines) had each other's tags, swapped; 2008 #30 (smallest circle containing a semicircle on a unit square) `geometric-probability` / `cp.prob.geom.region` → `pythagorean-theorem`, `circle-basics` / `geo.comb.extreme.maxmin` (no probability is involved). Noted: 2005 #30 (a shortest path winding twice round a cylinder) sits under `geo.solid.round.cone`, the only round-solids node that takes a cylinder.
Lehigh statements complete (1,020 problems, 1999 to 2026): 1999 #10 (six bets of half the money, three won and three lost) `proportion-properties` / `alg.word.ratio.prop` → `percent-change` / `alg.word.ratio.percent` (each bet multiplies the money by 3/2 or 1/2, so the order does not matter). 1999 and 2000 are HTML pages whose figures were taken from the page. No other change in 1999 to 2003 and 2006.

MBMT statements complete (640 problems, 2015 to 2026 without 2020 and 2021; Lower and Upper divisions; all rounds read against their pages). Tag fix: 2022 Lower Counting #4 and Upper Counting #2 (two different positive integers sum to 10: how many products) `nt.div.prime.factor` / no card → `casework-method` / `cp.basic.case.cases`. Noted: MBMT 2024 Lower Geometry #4 and #5 say "below" and "diagram" but the posted PDF carries no figure for them, so their statements have none.

Calgary Junior Part A statements complete (189 problems, 2004 to 2025 without 2020; every paper read against its pages, 31 figures). Tag fixes: 2004 #9 (rhombus with side 10 and area 60, shorter diagonal) `symmetric-polynomial-strategies` → `trapezoid-parallelogram-areas`, `pythagorean-theorem`; 2012 #7 (Danielle's wins from the other three players' wins) and 2021 #6 (a linear equation in $a$ and $b$) lost `permutations-combinations` and `exponent-laws`, which they do not use; 2005 #9 and 2013 #5 (a quadrilateral and a trapezoid circumscribing a circle) `geo.circ.cyclic` → `geo.circ.tangent`. Noted: the 2021 and 2022 papers have the name block on page 1 and 2 respectively, the others on page 2; Calgary 2020 was not held in this form.

Tag fixes found while importing Columbus State statements (2019 to 2022, 2026-11-21): 2019 #10 (reduce $t^8$ with $t^3=t+2$) lost `vietas-general`, which is not used; 2019 #35 (the distance between two edge midpoints of an octahedron) `regular-polygon-area` → `regular-octahedron`. Noted: the posted 2022 paper holds only problems 21 to 30, so problems 1 to 20 have no statements; 2021's file is the booklet with solutions, and the statements leave the solution and the boxed answer out.

Columbus State 2016 #50 (a system with $xyz+z=0$, solved by factoring $z(xy+1)$ and casework) lost `vietas-general`, which it does not use.

Columbus State 2015 tag fixes: #13 (the remainder of $1006^{2015}+1007^{2015}+2016$ modulo $2013$, where $1007\equiv-1006$ and the odd power cancels) lost `fermats-little-theorem`; #4 ($2015^5-2015$ factored as $x(x^2-1)(x^2+1)$) `lte` → `difference-of-squares`. Noted: #43 (the length of a chord from the central angle) sits at `geo.circ.power.chord`, which does not fit; no tree node takes a chord-length formula. #36's statement prints $\overline{AA_2},\overline{AB_2},\overline{AC_2}$ as the segments whose midpoints are $A_2,B_2,C_2$ (presumably $AA_1$, $AB_1$, $AC_1$), and the statement shows it as printed.

Columbus State 2014 #36 ($\sqrt{(n!)^2+13}$ an integer, solved by factoring $k^2-(n!)^2=13$) `wilsons-theorem` → `difference-of-squares`.

Columbus State 2010 #46 (the centre of a unit-diameter ball rolling round the inside of a $1$, $25$, $49$, $25$ trapezoid: the path is a similar trapezoid shrunk by the inradius-type offset) `reflection-coordinates` / `geo.coord.transform.reflect` → no card / `geo.poly.quad.trap` (no reflection is used).

Columbus State 2009: the posted paper is headed "Draft 2" on every page, so its wording may differ from the printed contest; #17 (the last three digits of $3^{98}$) has no answer choices in it. Tag fix: #22 (a polar equation written as a line) `alg.trig.identity.sum` → `geo.coord.line.slope`.

Columbus State 2007 #21 (which third side a triangle with sides $3$ and $10$ can have) `geo.tri.area.base` → `geo.tri.ineq.valid`.

Columbus State 2005 #34 (the $x$-coordinate of the point where a chord of two circles meets the axis) lost `rationalizing`, which the route does not need.

PUMaC 2023 Algebra A #4 prints its equation without "=0" (the paper has `... + 3a^2 has exactly two nonreal solutions`); the statement adds the "=0". PUMaC 2025 Number Theory B #2 reads $\nu_p(2^{2p}-1)$ in the paper.

PUMaC statements (2014 to 2025, 2026-11-21): Division B repeats most of Division A's problems, so the statements are the same text. 2014 Division B Geometry #3 says "as given in figure" but the posted paper carries no figure for it, so its statement has none. The 2015 and 2014 papers print point values in brackets, which are left out. 2023 Algebra A #4 prints its equation without "=0"; the statement adds it.
PUMaC 2013 Geometry A #4 and B #6 say "Look at the diagram" but the posted papers carry no diagram, so those statements have none.
PUMaC 2012 Combinatorics B #1 refers to the point value of each question (printed in brackets before each problem, which the statements leave out), so its statement adds the eight values $3,3,4,4,5,6,7,8$ in a closing sentence.
PUMaC 2011 Number Theory B #2 prints "I communicate in base 10, which interestingly is a perfect square" (base 10 is not a square); the statement keeps it as printed.

## Independent difficulty anchors (2026-11-28)

Six provisional difficulty levels, each fixed by worked problems placed without using their existing ratings or paper positions (Codex PR #486). The training reference for each level (solution, answer, placement rationale and an editorial uncertainty range) is in `tools/data/initial-rating-anchors.json`. Practice and Arena keep their existing ratings until calibration. The three LIVE examples flagged earlier are held out.

| Elo | Anchors |
|---:|---|
| 800 | 2019 AMC 8 #1 |
| 1200 | 2019 AMC 8 #20 |
| 1600 | 2017 AMC 10A #16 and #19; 2018 PUMaC Division B Geometry #2 |
| 2000 | 2018 AMC 10B #16 and #17; 2018 PUMaC Division B Number Theory #2 |
| 2400 | 2007 AIME I #9 |
| 2800 | 2007 AIME I #14 |

**What the levels mean.** The origin and spacing are editorial conventions for a first, unaided attempt. 800 is direct execution; 1200 a familiar rule with a branch; 1600 choosing a standard representation; 2000 discovering an unstated structural relationship that makes the rest routine; 2400 (the geometry anchor) coupling several local deductions; 2800 (the recurrence anchor) constructing an invariant and proving the target falls on the correct side of an integer. The ranges record single-reviewer uncertainty, and each upper level has one subject so far: add independent cross-subject anchors there before using the scale for bulk changes, and validate it with first-attempt outcomes from comparable solver cohorts when there is enough data.

**Checks.** All ten keys checked; direct enumeration reproduced the seating count, the earliest five-horse return and the modular exponent count. The octagon solution proves the symmetry of the setbacks, and the recurrence solution proves both bounds needed for the floor; worked explanations were added for the two PUMaC problems. Formula roles and tree filings reviewed; difficulty tests and the generated catalog pass.

## The first Elo ratings: how they were tested (PR #298, 2026-11-08)

Moved from DIFFICULTY-RATINGS.md on 2026-12-26. The following records the original Elo batch’s validation in PR #298; the repository now has five regression suites, including mock contests.

`tests/problem-difficulty.cjs` covers rating coverage/provenance, shared estimates, uniform Any, rank groups across 125 pool sizes, ties, tiny topics, early high-rated questions and distinct contest-relative ranges. The source refresh was also checked independently against a freshly downloaded set of all 18 bands. All repository gates, all four regression suites, generated-notes/shelf checks and the cached/fresh-source import checks passed. Chromium passed 228 UI checks at 1280/375 pixels in light/dark plus 53 independent topic-pool/route checks, covering all six slider positions, all contest families, topic generation/reload, tiny topics, no-match states, uniform-Any endpoints and paper-specific/legacy routes. No page errors, KaTeX errors or horizontal overflow were observed. The browser topic audit captured the actual topic-filtered pool, independently calculated its Elo bounds and checked the selected members. A further 13 ten-question generation/reload checks verified ascending Elo at every difficulty level, across default subjects and both widths/themes, with no duplicates and saved order preserved. Screenshots of both themes and widths were inspected.
