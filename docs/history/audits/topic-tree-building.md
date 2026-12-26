# How the topic tree was built

Moved unchanged from [TOPIC-TREE.md](../../../TOPIC-TREE.md) on 2026-12-26. Everything here is done, and the counts, node names and ids are of their dates. The tree, its rules and the owner's decisions TQ1 to TQ5 are in TOPIC-TREE.md; the later reviews are in [topic-tree.md](topic-tree.md).

## Introductory pruning review (owner-requested)

The attached *Topic Tree Audit & Refinement Plan* was assessed as recommendations. Its 4,090/4,725 snapshot matched the fetched data. The owner authorized pruning before continuing T3. This pass retires 17 nodes, keeping the four subjects and every card:

| Retired ids | Surviving home / disposition |
|---|---|
| `cp.exp.basic.list`, `cp.exp.basic.payoff` | `cp.exp.basic`: outcomes and payoffs both compute an expectation from outcomes |
| `cp.exp.linear.indicator`, `cp.exp.linear.count` | `cp.exp.linear`: one pool for expected counts and sums |
| `cp.exp.states.trials`, `cp.exp.states.recursion` | `cp.exp.states`: waiting times and expected values of processes |
| `cp.exp.var.var`, `cp.exp.var.dist` | `cp.exp.var`: retain distributions and variance together, distinct from waiting-time questions |
| `cp.logic.game.positions`, `cp.logic.game.pairing` | `cp.logic.game`: game problems share a pool; the strategy remains on its card |
| `cp.basic.case.overcount` | No filings; Uniform Overcount is a general method and now has no subject home |
| `cp.logic.invariant.mono` | No filings; Monovariants is a general method and now has no subject home |
| `nt.dio.bound.mod` | No filings or card homes; existing `nt.mod.basic.rule` already covers ruling out cases by a modulus |
| `nt.dio.factor.recip` | No filings or card homes; reciprocal equations transform into the existing `nt.dio.factor.sfft` archetype |
| `alg.eq.identity.prove` | No filings; its identity cards home at `alg.eq.identity` |
| `alg.ineq.means.convex` | No filings; inequality formulas and their subject-specific methods home at `alg.ineq.means` |
| `geo.tri.ratio.routh` | No filings; Routh's Theorem homes at `geo.tri.ratio.area` |

All affected filings and card homes were remapped; retired ids are never reused. Surviving ids retain their meanings. Expected-value/game mergers combine related practice pools, rather than forcing unrelated small leaves together. Reference cards, textbook links and problem slugs are unchanged.

Specific corrections: laps (2017 AMC 10B #2), pair partitions (2018 AMC 10B #3), cryptarithms (2001 AMC 10 #13 / 12 #6), exponent arithmetic (2009 AMC 10A #13 / 12A #6), distinct people/animals into rooms/stores (2014 AMC 12A #13; 2013 AMC 12A #15), sampling without replacement (2016 AMC 10A #12), and fixed-step probabilities (2017 AMC 12B #22). The complete Casework review also moves the absolute-value expression, tree-height puzzle, dice sums, ordered-difference puzzle, complex powers and digit-sequence count to their actual subjects. Only 2019 AIME I #4 keeps Casework. Cards still carry case splits used in a route.

At that introductory checkpoint, retained for later review: unit-cube views/stacking/surface branches (the unread older papers contain these configurations), direct/inverse variation, infinite radicals, parallel-line angle problems and quadratic residues. Their small or zero populations alone do not establish redundancy. Similar triangles, arithmetic sequences and root sums stay intact. Classical inequalities remain separate when their problem structures differ. That final long-tail review is now complete in [Tree finalization](topic-tree.md#tree-finalization-after-the-full-tagging-pass).

Travel follow-through: TQ20 was reviewed with nine distinct examples and is now implemented as Multi-stage journeys and stops. The full 89-problem finite-probability fallback was also reviewed, with the complete disposition register in the [tree repair log](topic-tree.md#tree-repair-log).

`node tools/tree-audit.js --census` now reports unused and 1–4-distinct terminal leaves with affected card homes and up to five representative problems/card links, direct assignments on internal nodes, and frequent leaves ranked by sole-label proportion. Distinct counts conservatively collapse one same-year/season/letter AMC 10/12 pair with identical strategies; reworded twins can remain separate. Minimum populations are review prompts, never gate failures. `tests/tree-audit.cjs` covers count and twin-grouping edge cases.

## Larger area regrouping (owner-requested)

After the full-corpus synthesis in topic-tree.md (Topic-tree restructuring review), the owner asked to continue. Arithmetic and word problems now has three areas; Counting & Probability has five; Divisibility, Divisors and Primes share one area. All nine destination pools match their planned unions exactly, including card homes; all four subject pools are unchanged. The problem database and card-home file were not edited.

Retired empty wrappers: `alg.word` (children distributed among `alg.arithmetic`, `alg.applied` and promoted `alg.word.stats`), `alg.word.units` (conversion under arithmetic, calendars under applied quantities), `cp.tech` and `cp.struct` (children distributed among the five counting areas), `nt.divisor` and `nt.prime` (children moved under `nt.div`). Only `alg.arithmetic` and `alg.applied` are new ids. Existing area ids are retained and renamed where their scope expands; `cp.exp` becomes a topic under Probability and expectation. No retired id had a direct filing or card home; none may be reused.

This changes 486 nodes to 482 and 31 areas to 28, preserving all 337 leaves. The builder, gate and audit now follow explicit parents rather than inferring ancestry from id prefixes; regression checks enforce valid moves, roots, cycles, subjects, depth and nonredundant filings. The experimental viewer already derives its hierarchy from indentation. The later geometry and semantic leaf pruning are complete in the [tree repair log](topic-tree.md#tree-repair-log).

Further targeted reviews: [Accuracy review 1: common tree labels](topic-tree.md#accuracy-review-1-common-tree-labels) records the four common-label pools; [Accuracy review 2: geometry and progression controls](topic-tree.md#accuracy-review-2-geometry-and-progression-controls) records area/spatial/right-triangle and progression controls. [Accuracy review 3: progressions, solids and transformations](topic-tree.md#accuracy-review-3-progressions-solids-and-transformations) adds AP cofilings, nets/polyhedra and mixed-transformation controls. Heron is retired as a problem kind; its cards survive at Triangle area.

## Semantic repairs (owner-authorized)

[Tree repair log](topic-tree.md#tree-repair-log) records the per-problem decisions and every affected card home. The first batch leaves 479 nodes. Retired ids: `alg.eq.system.combine` and `alg.eq.system.sub` → `alg.eq.system`; `alg.fn.feq.sub` → `alg.fn.feq`. Literal wrong-kind filings move separately to their actual subjects. Retired ids are never reused. The test filings below are not current assignments.

## Test: the 2025 AMC 10A (2026-11-06)

Every problem of the 2025 AMC 10A was filed by hand from its statement and written strategy, to check that the tree has a natural home for real problems. All 25 found one; two needed a node the draft lacked, and both were added (marked *new*).

1. Two cyclists leave an hour apart: `alg.word.rates.motion.meet`.
2. Adding a second nut mix: `alg.word.ratio.mix`.
3. Integer isosceles triangles with longest side 2025: `geo.tri.ineq.count` (*new*: the draft had no home for the triangle inequality), `cp.basic.case.cases`.
4. Ash changes two team averages: `alg.word.stats.mean`.
5. The 2025th term of a rising and falling sequence: `alg.seq.period.nth`.
6. Trisected angles of an equilateral triangle: `geo.basic.angle.polygon`.
7. Two remainders of a cubic: `alg.poly.remainder.thm`.
8. Four statements about how many are true: `cp.logic.puzzle.truth`.
9. Shifted cubic through a point: `alg.fn.graph.transform`, `alg.fn.graph.intersect`.
10. Semicircle with a smaller semicircle cut out: `geo.circ.power.chord`, `geo.poly.composite.arcs`.
11. Arithmetic and geometric sequences sharing ends: `alg.seq.ap.arith`, `alg.seq.ap.geom`.
12. Passcodes with one even and one prime digit: `cp.struct.words.digits`.
13. Infinitely many nested squares, alternately shaded: `alg.seq.ap.infinite`, `geo.poly.composite.add`.
14. Students and teachers at a round table: `cp.prob.basic.count`, `cp.struct.seat.circle`.
15. Similar triangles in a rectangle: `geo.basic.sim.similar`.
16. Expected size of the fullest jar: `cp.exp.basic.list` (*new*: the draft had only linearity and states, not expected value computed from the outcomes).
17. Two remainders give $N$: `nt.mod.basic.arith`, `nt.div.gcd.euclid`.
18. Harmonic mean of the roots of 2025 quadratics: `alg.poly.vieta.basic`.
19. A Pascal-like array whose rows are $(-x^2+3x+1)(x+1)^n$: `alg.poly.construct.coeff`, `cp.binom.identity.hockey` (Pascal's rule).
20. A sight line tangent to a silo: `geo.coord.line.point`, `geo.circ.power.tangent`.
21. The largest sum-free subset of $\{1,\ldots,20\}$: `cp.graph.sets`, `cp.logic.pigeon.bounds`.
22. Four mutually tangent circles: `geo.circ.tangent.mutual`.
23. Bisector meets altitude: `geo.tri.trig.cosines`, `geo.tri.cevian.bisector`.
24. Fair numbers (unimodal digit strings): `cp.struct.words.monotone`.
25. $AP$ is the middle side of $\triangle APB$: `cp.prob.geom.region`.

Spread by first node: 10 problems in Algebra, 7 in Counting & Probability, 7 in Geometry and 1 in Number Theory; 11 problems also take a second node. No problem needed more than two nodes.

The same pass also audited every leaf. Topics that had no subtopics now have them (operations, generating functions, variance, tournaments, set systems, matrices, polygons in general); five subtopics that lumped distinct kinds of problem got a fifth level (motion problems, deduction puzzles, grid puzzles, unit cubes, classical triangle lemmas); and four common kinds of contest problem got homes: folding and creases, counting multiples in a range, cryptarithms, and acute, right or obtuse from the side lengths. (Later, under the archetype rule, the subtopics of generating functions, tournaments, set systems and matrices were merged back, and the fifth levels under passing trains, grid puzzles and triangle lemmas removed, because too few problems fit them.)

## Test: the 2025 AIME I (2026-11-06)

All 15 problems found a home; five needed a node the draft lacked (*new*). Two of the five were later merged into broader nodes under the archetype rule, because few other problems fit them.

1. $17_b$ divides $97_b$: `nt.digit.base.arith`, `nt.div.rules.expr`.
2. A heptagon built by reflecting points of a triangle: `geo.tri.ratio.area`, `geo.coord.transform.reflect`.
3. Ice-cream assignments with $c\gt v\gt s$: `cp.basic.perm.repeat`, `cp.basic.case.cases`.
4. Integer points on $12x^2-xy-6y^2=0$: `nt.dio.factor.squares` (a quadratic form that factors into two lines; first added as its own node, then merged because few problems fit it).
5. Eight-digit numbers divisible by $22$: `nt.div.rules.tests`, `cp.basic.perm.restrict`.
6. An isosceles trapezoid with an incircle: `geo.circ.cyclic.tangential`, `geo.poly.quad.trap`.
7. The last of six alphabetized pairs contains $G$: `cp.prob.basic.count`, `cp.graph.tour` (pairings).
8. A circle and a perpendicular bisector in the complex plane meet once: `alg.cx.polar.plane`, `geo.coord.line.point`.
9. A parabola and its $60^\circ$ rotation: `geo.coord.transform.rotate`, `geo.coord.conic.parabola`.
10. Fillings of a $3\times9$ Sudoku band: `cp.struct.tile.fill` (*new*: counting number fillings of a grid).
11. A sawtooth function meets $x=34y^2$: `alg.fn.graph.periodic` (*new*), `alg.poly.vieta.basic`.
12. A finite region of the plane $x+y+z=75$: `geo.solid.coord.planes`, `alg.ineq.solve.rational`.
13. Expected regions cut by random chords: `cp.exp.linear.indicator`, `geo.comb.count.regions` (*new*).
14. Minimizing $AX+BX+CX+DX+EX$ for a pentagon: `geo.comb.extreme.maxmin` (minimizing a sum of distances; first added as its own node, then merged), `geo.tri.special.right`.
15. Triples with $3^7 \mid a^3+b^3+c^3$: `nt.prime.val.lte`, `nt.mod.basic.arith`.

Spread by first node: 5 Geometry, 4 Number Theory, 4 Counting & Probability, 2 Algebra; 13 problems take a second node. The AIME tested the upper end of the tree more than the AMC 10A did, and all five gaps were at that end.

## Test: the 2026 AMC 10A (2026-11-06)

Filed when the paper was added to the app. All 25 found a home; two needed a node the draft lacked, both added (*new*).

1. LP and EP records: `alg.word.ratio.prop`.
2. The share of a $27\%$ tax in the total: `alg.word.ratio.percent`.
3. A triangle cut from a square by a diagonal: `geo.basic.sim.similar`, `geo.tri.ratio.area`.
4. A polygon with angles of $150^\circ$ and $190^\circ$: `geo.basic.angle.polygon`.
5. Each term the mean of the earlier ones: `alg.word.stats.mean`, `alg.seq.rec.nonlinear`.
6. A right triangle inscribed in a circle: `geo.circ.arc.sector`, `geo.basic.pyth.triples`.
7. Positive solutions of two linear equations: `alg.eq.linear.system`, `nt.dio.linear.solve`.
8. A highway sign with rounded distance and time: `alg.word.compute.round` (*new*: rounding and the range of a rounded value), `alg.word.rates.motion`.
9. Two similar triangles sharing sides $9$ and $12$: `geo.basic.sim.similar`.
10. Mean $32\%$ above the median of the squares: `alg.word.stats.median`, `alg.seq.sum.powers`.
11. One of six numbers is the lcm: `nt.div.gcd.basic`.
12. Socks drawn until one colour runs out: `cp.prob.dice.draw`.
13. Handshakes within and between two clubs: `cp.graph.basic.degree`, `alg.eq.system.combine`.
14. Side lengths $t^2+1$, $5t+7$, $4t+4$: `geo.tri.ineq.valid`, `alg.ineq.solve.quad`.
15. The level of $\tfrac{20}{27}$ in a fraction tree: `nt.div.gcd.euclid`.
16. The lowest score from an urn: `cp.prob.dice.draw`, `cp.basic.case.cases`.
17. The hexagon inside six squares: `geo.poly.regular.hex`, `geo.poly.composite.overlap`.
18. A halving recurrence of integers: `alg.seq.rec.linear`.
19. A hemisphere over three cubes: `geo.solid.round.sphere`, `geo.solid.coord.dist`.
20. Boxes of volume $510510$: `nt.divisor.count.factor` (*new*: counting factorizations), `cp.struct.part.set`.
21. Cutting a $3\times3$ grid into trominoes: `cp.struct.tile.tiling`, `cp.prob.basic.count`.
22. Seven touching ellipses: `geo.coord.conic.ellipse`, `geo.circ.tangent.inscribed`.
23. Multiples of $2$ and $3$ in a run of integers: `nt.div.rules.count`.
24. $f(3+\sqrt5)=f(3-\sqrt5)$ for a monic cubic: `alg.poly.construct.given`.
25. Evening out twenty rooms of nuts: `cp.logic.pigeon.bounds`, `cp.logic.invariant.ops`.

Spread by first node: 8 Algebra, 8 Geometry, 5 Counting & Probability, 4 Number Theory; 15 problems take a second node. Problem 23 used a node added by the leaf audit (counting multiples in a range).

## Test: the 2026 AMC 12A (2026-11-06)

Filed when the paper was added. Eleven problems are shared with the 2026 AMC 10A and take the same nodes as their 10A twins: 12A #1 to #6, #10, #11, #16, #17 and #20 are 10A #2, #3, #4, #5, #7, #10, #15, #16, #21, #22 and #24. The other 14 all found a home, and none needed a new node.

7. $(1+i)^{20}+(1-i)^{20}$: `alg.cx.polar.demoivre`.
8. A school averages two attendance percentages: `alg.word.stats.weighted`, `alg.word.ratio.percent`.
9. A system with $|x^2-y^2|=4$: `alg.eq.system.sub`, `alg.eq.abs.eq`.
12. Numbers meeting at least one of five congruences: `nt.mod.crt.system`.
13. Four die rolls placed at random in increasing order: `cp.prob.dice.dice`, `cp.basic.perm.distinct`.
14. Two open boxes that hold a third: `geo.solid.prism.box`.
15. $\log_2\big(\sin(a+b)\sin(a-b)\big)$: `alg.trig.identity.sum`, `alg.exp.log.rules`.
18. A sphere cut by three perpendicular planes: `geo.solid.round.sphere`, `geo.solid.coord.dist`.
19. $\sin x+\sin2x+\sin3x=1+\cos x+\cos2x$: `alg.trig.eq.solve`, `alg.trig.identity.product`.
21. A random cut point in a hexagonal cookie: `cp.prob.geom.region`, `geo.poly.regular.hex`.
22. Formations of eight birds: `cp.graph.basic.trees`, `cp.tech.rec.count`.
23. An infinite product when $x^3+x^2=1$: `alg.seq.sum.telescope`, `alg.poly.higher.cubic`.
24. Two tangent circles in a right trapezoid: `geo.circ.tangent.inscribed`, `geo.coord.line.point`.
25. At least $50$ solutions of $x^2\equiv1\pmod m$: `nt.mod.crt.split`.

Spread of the 14 by first node: 6 Algebra, 3 Counting & Probability, 3 Geometry, 2 Number Theory; 11 take a second node. That no node was missing on a fourth paper suggests the tree is close to complete at the AMC level.

## The tagging pass (T3) revised these filings (2026-11-07)

The test filings above are a record of the test. The problems' own `tree` fields, written in the tagging pass, are the filings now, and on re-reading four of them changed. 2026 AMC 10A #5 is `alg.word.stats.mean` with `alg.seq.rec` (each term is the mean of all earlier ones, which is not a nonlinear recurrence). #6 is `geo.circ.arc.sector` with `geo.circ.inscribed.thm` (Thales' theorem is the step, not the triple $8,15,17$). #13 is `cp.graph.basic.degree` with `alg.poly.vieta.basic` (two sizes from their sum and product). #22, and its twin 12A #17, is `geo.coord.conic.ellipse` with `geo.coord.transform` (a stretch turns the ellipses into touching circles; no circle is inscribed in a polygon).

Later papers, read again rather than copied from their tests: 2025 AMC 10A #17 is `nt.div.gcd.basic` with `nt.mod.basic.arith` (it works with numbers, not the expressions of `nt.div.gcd.euclid`). In the 2025 AIME I, #7 is `cp.prob.basic.count` with `cp.basic.case.cases` (random pairings are not tournaments; see TQ7), #12 is `geo.solid.coord.planes` with `geo.coord.area.region` (the region is cut out by inequalities, which nothing solves), and #14 is `geo.comb.extreme.maxmin` with `geo.circ.cyclic.ptolemy` (Ptolemy's inequality is the bound).

## Steps (all done)

1. **T1, draft the tree** (this file). Done: the owner's answers to TQ1 to TQ5 are recorded above.
2. **T2, the data file:** `js/data/topic-tree.js` with ids, names, parents and a home node for every card; generate this page from it.
3. **T3, file the problems:** seed from cards, read the rest, and add the gate.
4. **T4, Practice:** tree-only searchable topic options are implemented (owner, 2026-11-10); a node draws from its whole subtree. Method targets and expandable browsing are deferred; [Tree-only Practice](topic-tree.md#tree-only-practice-a-topic) records this first scoped implementation.
5. **T5, labels:** a problem's page and the practice review show its topic breadcrumbs.
6. **T6, contest profiles:** card profiles show where their problems fall in the tree; each topic node gets a profile of its own.
