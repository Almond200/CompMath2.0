# Contributing: finished work of 2026

Moved here from [CONTRIBUTING.md](../../CONTRIBUTING.md) on 2026-12-25, word for word except three headings that read as open work. **Nothing here is a task or a current rule.** Counts, card names and descriptions of the app are of their dates; "none" in the register of missing coverage means none at the time. Current rules are in CONVENTIONS.md and CONTRIBUTING.md.

## The register of missing coverage, 2026-09

#### Written so far

| gap | kind | sightings | card |
|---|---|---|---|
| order of a permutation is the lcm of its cycle lengths; count by cycle type | formula | 2026 I #7 | `permutation-cycle-structure` |
| find where a sequence peaks by the consecutive ratio crossing 1 | **method** | 1991 #3 | `largest-term-ratio` |
| two tangent circles: the touch point is on the line of centers, so $d = R \pm r$ | formula | 2023 12A #18, and bedrock throughout | `tangent-circles` |
| graph a relation in $|x|$ and $|y|$ by solving one quadrant and reflecting, including nested bars | **method** | 2023 12B #9, 2022 12A #5 | `abs-value-relations` |
| triangular numbers, $T_n=\frac{n(n+1)}2$, and $T_{n-1}+T_n=n^2$ | formula | 1994 #3 | `triangular-numbers` (Sequences & Series); it unblocked the trick route on 1994 #3 |
| Euclid's lemma, $\gcd(a,b)=1$ and $b \mid an \implies b \mid n$ | formula | 1994 #12, 1992 #11 | `euclids-lemma` (Divisibility & GCD) |
| composing two reflections in lines at angle $\theta$ is a rotation by $2\theta$ | formula | 1992 #11 | `reflection-composition` (Coordinate & Grid Geometry) |
| multi-leg distance-rate-time: the leg times $\frac{d_i}{v_i}$ add to the total while the distances add to $D$ | **method** | 2013 I #1, 2012 I #4, 2012 II #4, 2008 II #2 | `multi-leg-rates` (Methods › Algebra). 2007 I #2 was recorded as a fifth sighting and was a mis-sighting: each walker there moves at a single speed, so nothing is multi-leg. It is retagged on `casework-method`, its actual crux |
| counting with a uniform overcount: build every object exactly $k$ times, divide by $k$, and repair the objects built fewer times | **method** | 1997 #10, 2002 I #5, 1993 #8 | `uniform-overcount` (Methods › Counting & Probability) |
| adding two numbers drops the digit sum by $9$ per carry, $s(a+b)=s(a)+s(b)-9c$ | formula | 2015 I #8, 1999 #5 | `digit-sum-carries` (Bases, Digits & Decimals) |
| the set of points equidistant from $A$ and $B$ is exactly the perpendicular bisector of $AB$ | formula | 14 sightings, incl. 1997 #4, 2013 I #9, 2003 II #11, 2023 10A #22 | `perpendicular-bisector-locus` (Fundamentals). The strongest by evidence in the batch: every one of the fourteen was tagged with whatever arithmetic surrounded the step, and the only mention anywhere was one clause inside `distance-midpoint` framed as a coordinate trick. Ten were tagged; **three were read and rejected**, since a scan finding the phrase is not evidence that the step is the card |
| the centre of a rotation is the intersection of the perpendicular bisectors of the point-image segments | **pattern** | 2020 II #4, 2023 10A #19 | `rotation-center` (Patterns &rsaquo; Geometry), the direct specialisation of the locus card above |
| the cotangent rule, $\cot A = \frac{b^2+c^2-a^2}{4K}$, with $\cot A + \cot B = \frac{c^2}{2K}$ | formula | 1989 #10 | `cotangent-rule` (Advanced Triangle Theorems). Verified on 400 random scalene triangles before shipping |
| a region swept by independent parameters is a zonogon, so its perimeter is twice the total generator length | **pattern** | 2023 10B #24 | `zonogon-minkowski` (Patterns &rsaquo; Geometry) |
| a symmetric or cyclic linear system: add all $n$ equations to collapse the symmetric part into the grand total, or substitute around the loop | **method** | 1986 #4, 1986 #14, 2024 II #4, 2024 10B #25 | `symmetric-linear-system` (Methods &rsaquo; Algebra). All four had been tagged with whatever the surrounding algebra happened to be |
| expanding a determinant along its sparsest row, which turns a banded family into a linear recurrence | **method** | 2011 II #11 | `cofactor-expansion` (Methods &rsaquo; Algebra). 2011 II #11 hands you a tridiagonal matrix outright and was tagged `linear-recurrence` alone |
| orthogonal projection onto a plane multiplies every area by $\cos\theta$, so a slanted section is its shadow divided by $\cos\theta$ | formula | 2015 I #15, 2019 HMMT Feb Geo #9 | `projected-area-cosine` (Solid Geometry). **Two of this row's original sightings were wrong and were dropped on reading them**: 1996 #4 is a point-light shadow, which is a central projection scaling by similar triangles, and 2008 II #11 projects a length rather than an area |

#### Closed by a clause on a card that already existed

| gap | resolved on |
|---|---|
| perpendicular bisector of a chord passes through the center | `equal-chords-arcs` — it carried the forward direction, not the locus reading that finds a circumcenter |
| a step of size $k$ around an $n$-cycle splits into $\gcd(n,k)$ cycles | `permutation-cycle-structure` — it reasoned about orbits but never stated the count |
| a polyline whose segments share an angle has net displacement (length)$\cdot\cos\theta$ | `projection-formula` — it stated the triangle case only |
| in a regular polygon, $R^2 = a^2 + (s/2)^2$ | `regular-polygon-area` — it named the apothem without relating it to $R$ and $s$. The clause also records why the annulus between the two circles depends only on the side length |
| reflecting a **graph** in $y = x$ gives the inverse relation | `reflection-coordinates` — it had the point-level swap $(x,y) \to (y,x)$ but not the function-level reading |
| the three-dimensional lattice-crossing count | `lattice-points-gcd` — the same inclusion-exclusion one dimension up. 1996 #14 was tagged `gcd-lcm-product`, which is the product identity and is not used there; it now carries `lattice-points-gcd` |

#### Closed as already covered

| gap | already stated by |
|---|---|
| homogenize a two-variable equation by dividing by $y^2$ and solve for the ratio | `normalization` — "only the ratios matter, so you may fix one quantity for free" |
| probability symmetry: drop the irrelevant player, the rest is a fair coin | `symmetry-probability` — the general statement; the sighting was one instance of it |
| alligation: the mixing volumes split in inverse ratio to the distances from the target concentration | `weighted-average` ("Weighted Averages & Mixtures") — states the mixing ratio $\frac{w_1}{w_2} = \frac{x_2-\bar x}{\bar x-x_1}$ and names the alligation seesaw outright. It was recorded as missing because the search looked in the "Rates, Work & Mixtures" subsection, where it is not; the card sits in algebra. Search by keyword, not by section |
| the inclusion-exclusion principle | `pie` ("Principle of Inclusion-Exclusion (PIE)", `patterns.js`) — it carries the full alternating form, a Key-forms write-up and an example, and was already tagged on about twenty problems. **A card was built before this was caught, then removed.** The search that "proved" it missing was `grep -riE 'inclusion' js/data/*.js | head -8`, and the eight lines it printed were all keyword hits from other files; `patterns.js` came later in the output and was cut off. Never pipe a does-this-exist search through `head`, and search card names across `patterns.js` as well as the four subject files, since a card's id can be nothing like its name |
| the ratio of adjacent binomial coefficients, $\frac{\binom n{k+1}}{\binom nk}=\frac{n-k}{k+1}$ | folded into `pascals-identity`, which already owned the other two relations between binomial coefficients (the additive one between rows, and the symmetry). **A separate card was built first and removed**: read next to `largest-term-ratio` it plainly duplicated it, since that card already claims binomial terms as its usual target. A new card must be distinguishable from its neighbours on the page, not just absent from the index |

#### Dropped as too narrow

- pair consecutive factorials, $k!\,(k+1)! = (k!)^2(k+1)$, to expose square factors. One problem's
  algebra. It reads as a solution, not a pattern, which is exactly what the first bar above rejects.

#### Candidates open in September 2026

This table predates `QUESTIONS.md` (2026-10-16), which is now where every candidate goes, as the next P-number, for the owner's approval. Of the rows below, the magic-square fact is now on the pattern card `magic-squares`; the others have not been proposed, and step D should propose one in `QUESTIONS.md` when a problem it writes needs it.

| gap | kind | sightings | nearest existing card |
|---|---|---|---|
| unwind a recursion that terminates only on a sparse set of inputs into a closed form on each interval between them | **method** | 2021 II #15 | none; `first-order-recurrence` and `linear-recurrence` both assume a fixed-step recurrence |
| invert a digit-sum condition using the fact that the least positive integer with base-$b$ digit sum $s$ is strictly increasing in $s$ | **method** | 2020 II #5 | none; `base-conversion` handles representation, not this monotonicity |
| a circle of radius $r$ rolling without slipping around the outside of a radius-$R$ circle turns through $\frac Rr + 1$ full rotations, not $\frac Rr$ | formula | 2014 I #10 | written: the pattern `rolling-without-slipping` (P40, 2026-10-25) |
| the full solution set of a basic trig equation: $\sin\theta = \sin\alpha$ exactly when $\theta = \alpha + 2\pi k$ or $\theta = \pi - \alpha + 2\pi k$, with the analogous families for cosine and tangent | formula | 2002 II #10 | none; `common-angle-values` gives the value table and the reference-angle rule, and the addition and double-angle cards give identities, but no card states which angles share a given sine |
| a $3\times3$ magic square's center is one third of the common line sum, and any two cells symmetric about it add to twice the center | formula | 1996 #1 | none; nothing in the library mentions magic squares, so the nearest owner used was `proportion-properties` for the averaging step |
| a sum over all tuples of a product of per-coordinate terms factors into a product of per-coordinate sums, $\sum_{d_1,\ldots,d_k}\prod_i f(d_i) = \prod_i\left(\sum_d f(d)\right)$ | **method** | 1994 #5 | none states it directly. `sum-of-divisors` is the most familiar instance ($\sigma$ as a product of geometric sums) but presents it as a divisor formula, and `generating-function-method` is the coefficient-extraction version, which hides that the same expansion evaluated at $1$ totals every tuple |
| the number of ways to split $n=ab$ with $\gcd(a,b)=1$ is $2^{\omega(n)}$, since each prime power must go wholly to one side; halve it for unordered or for $a\lt b$ | formula | 1991 #5 | none. `number-of-divisors` gives $d(n)=\prod(e_i+1)$ from the same factorization, but counts every divisor rather than the coprime splits, and no card mentions $\omega(n)$, the count of distinct primes |
| the combinatorial reading of the Fibonacci numbers: tilings of a $1 \times n$ strip by squares and dominoes, and binary strings with no two adjacent $1$s, both number $F_{n+2}$ | **method** | 1990 #9 | **partly a misrecord, now corrected.** `binets-formula` does carry the sequence and its identities (closed form, Cassini, $\gcd(F_m,F_n)=F_{\gcd(m,n)}$, $\sum F_i = F_{n+2}-1$) and its keywords include Fibonacci, so the earlier claim that nothing covered Fibonacci was wrong. It was found by searching card *names* only. What is genuinely absent is the counting interpretation, which is how the sequence actually enters AMC/AIME problems; `binets-formula` is purely algebraic and `non-adjacent-selection` gives only the fixed-$k$ closed form |
| an extremal set cut out by gap conditions is bounded by its densest periodic block: find the shortest repeating window, work out the most elements it can hold, then tile the range with copies and add the tail | **method** | 2024 10A #20 | none. `gap-method` supplies the minimum-gap bookkeeping and is what that problem is tagged with, but it counts selections of a fixed size rather than maximizing the size, and no card states the tile-the-range bound |

Detailed per-year findings and the defect tally live in `tools/notes/RETAG-NOTES.md`.

## Coverage work that is done

### Done, recorded here because the reasoning is worth keeping

**Viviani's theorem now states the cases it was hiding.** The card gave only the interior case.
Counting a distance as negative when $P$ lies beyond that side makes $d_1 + d_2 + d_3 = h$ true
for every point of the plane, by the same area decomposition read with signed areas, and the
same decomposition on a general triangle gives $a\,d_a + b\,d_b + c\,d_c = 2[ABC]$, of which
Viviani is the equilateral case. The widget was actively hiding this: it clamped $P$ back inside
the triangle, so the outside cases were unreachable and a constant sum looked like a property of
interior points. It now lets $P$ go anywhere, draws a negative distance in red, extends a side
dashed to its foot when the perpendicular lands past the segment, and marks each foot with a
right-angle bracket. Verified over a grid of 7,326 points covering all three regions: the signed
sum equals the altitude to $1.1 \times 10^{-13}$ px.

**Three hub cards were restating facts that other cards own.** Found by sorting write-ups by
length, which is a decent proxy for a card doing two jobs. `angle-chasing` re-explained the
cyclic-quadrilateral fact, `solid-tactics` re-explained taking a cross-section and unfolding a
net, and `symmetric-polynomial-strategies` linked roots-of-unity *filtering* to the general
`roots-of-unity` card rather than to `roots-of-unity-filter`. That last one is a mis-targeted
link, the same defect class as tagging a problem with the wrong card: it sends the reader to
study the adjacent thing. All four now point at the owner.

The four angle-chasing facts with no owning card (triangle sum, exterior angle, isosceles base
angles, parallel-line transfer) are correctly owned by the hub. They sit below the library's
floor as standalone cards.

**A generic alias is worse than no alias.** Adding `cross-section` as an alias so the linker
could find that card produced nine candidates of which seven were the everyday geometric term,
not the method: "the geometric-mean cross-section", "every cross-section parallel to the base".
It went on the denylist with `quadratic` and `pick`, and the two genuine links were written by
hand. Reword the prose to match a *specific* alias, or hand-write the link; do not widen an
alias until it matches common nouns.

## The to-do list of September 2026 (both done)

Recorded, not built. Each has its research already done so it can be picked up cold.

### The 3D British Flag theorem belongs on `british-flag-theorem` — DONE 2026-09-20

The card said only that the planar statement "holds even if $P$ is outside the rectangle or off its
plane", which is weaker than the box version 2021 AIME I #6 actually uses. The latex now carries

$$PA^2 + PG^2 = PB^2 + PH^2 = PC^2 + PE^2 = PD^2 + PF^2,$$

and the description gives the doubled form $2PA^2 + PG^2 = PB^2 + PC^2 + PD^2$.

**No retag followed, and the original note was wrong about why.** It claimed 2021 I #6 "could
reasonably be tagged to this card instead of to `coordinate-bash`". Reading the entry, the problem
already carries `british-flag-theorem` in `alternateCards`, with trick prose that derives exactly
this box form. That is the correct classification under the rule in CONVENTIONS &sect;11 — the
dividing line is feasibility, and coordinate-bashing it is entirely feasible, so British Flag is a
shortcut over a standard route rather than a required tool. The real gap was that the card did not
state what its own trick used.

### A way to draw real 3D figures — BUILT

The recommendation below was followed and the helpers now exist in
`js/data/diagrams/geometry-diagrams.js`: `proj3(O, scale, axes)` returns a `(x, y, z)` projector,
`depth3` orders points front to back, `box3` emits a wireframe box with the hidden corner's three
edges dashed, and `AX3` / `AX3_ISO` are the two axis sets. First uses: the box panel on
`british-flag-theorem` (the form 2021 I #6 actually needs) and the five-sphere panel on
`descartes-sphere-theorem`. See CONVENTIONS.md §4 for the two rules that came out of building them.
The nineteen hand-tuned Solid Geometry figures are still hand-tuned; converting them is optional
and should only happen where a figure is actually wrong.

The honest finding is the opposite of the obvious guess: **stay in SVG and put the 3D in the
coordinates.** Projecting real $(x,y,z)$ points down to 2D gives genuine three dimensions, and it
keeps every existing pass working. A rotatable figure is reachable too, since `mountGeo`
(`js/geo-interactive.js`) already maps pointer events through `getScreenCTM().inverse()`, so a
drag could set azimuth and elevation instead of moving a point.

**What exists now.** No projection maths, no `<canvas>`, no WebGL, no CSS 3D anywhere in the app.
All 19 Solid Geometry cards fake depth by hand, and four of them independently open-code the *same*
oblique box shift with *different* tuned constants — `dx,dy` of `70,50`, `65,45`, `60,45`, `64,48`
in `js/data/diagrams/geometry-diagrams.js`. Tetrahedra are four
literal screen points; round solids use a squashed ellipse; `regular-octahedron` says
`// Schematic projection:` outright. A shared projector would unify all of that.

**There is working prior art, used once and never generalised** —
`js/data/diagrams/geometry-diagrams.js`, inside `plane-intercept-form`:

```js
const ex = [-0.62, 0.36], ey = [1, 0.17], ez = [0, -1];
const P = (u, v, w) => [O[0] + ex[0]*u + ey[0]*v + ez[0]*w, O[1] + ex[1]*u + ey[1]*v + ez[1]*w];
```

**What it would take:** roughly 60–100 lines in the shared helper block — `P(x,y,z)`, 3-vector
`add3/sub3/cross3/norm3`, faces emitted back-to-front by centroid depth, and a hidden-edge test so
occluded edges come out dashed the way the hand-drawn boxes already do.

**Why not canvas, CSS 3D or WebGL.** `MATH_DIAGRAMS` entries are inert HTML strings inserted by
`innerHTML` in three places (`js/app.js`) with **no mount hook**, and the
same string can be live in two places at once (card face plus hover preview). So any non-SVG
surface needs a new mount contract, device-pixel-ratio handling, and a theme-redraw hook — the
theme toggle (`js/app.js`) re-renders nothing today, because SVG recolours for free from CSS
variables. On top of that, all three lose the same four working features:

- **copy-asy silently no-ops.** The button still appears, since `hasDiagram` only checks that a
  `MATH_DIAGRAMS` entry exists (`js/app.js`), but the handler finds zero `svg` elements
  (`js/app.js`) and neither copies nor reports a failure.
- **Label de-collision stops running** — `tidyDiagrams` selects `".diagram svg"` (`js/card-face.js`).
- **Dead-height trimming stops** — `cropDiagramHeight` rewrites a viewBox (`js/card-face.js`).
- **The out-of-viewBox check has no analogue**, and that check is the acceptance test the diagram
  checklist above depends on.

One gotcha for whoever builds it: `tidyDiagram` re-appends every filled circle of radius $\le 7$ to
the end of the SVG (`js/card-face.js`), so a vertex dot drawn *behind* a face gets hoisted in front
of it. Use a larger radius or an unfilled marker on projected solids.

## Configurations considered and deliberately left out — 2026-09-25

Thirty less-common geometry configurations were tested against the library. **Two were false
alarms**: Van Schooten's theorem is already present as `ptolemy-equilateral`, and "the radical axis
of two tangent circles is their common tangent" is already owned by `radical-axis`. Eight were
added (`steiner-line`, `anticomplementary-triangle`, `ptolemy-second-theorem`, `poncelet-closure`,
`sawayama-thebault`, `conway-circle`, `japanese-theorem`, `pappus-hexagon`).

The remaining **thirteen are named-centre results and were excluded on purpose**: the Nagel line,
the Mittenpunkt, the Bevan point, the Exeter point, the Kosnita point, the Schiffler point, the
Parry point, the Steiner point (the one on the circumcircle, not `steiner-line`), the Tarry point,
the Gray/ETC-style listed centres generally, the orthopole, the Simson line's envelope
(the Steiner deltoid), and the de Longchamps point. The last of these is not lost — it is a clause
inside `anticomplementary-triangle`, which is where it is actually usable.

The reason is uniform: each names a point that a problem must hand you outright before the fact
helps, none has a sighting in the 1367-problem database, and none pairs with a card already in the
library the way the eight that were added do. **Do not re-open this from scratch.** If one of them
turns up in a real official solution, that is a new argument and it should be added; absent that,
the list above is the answer.

## Filing: the moves made in September 2026

Moved into `patterns.js` as methods, because each body is a procedure:

| card | was | why |
|---|---|---|
| `area-method` | Geometry → Triangle Areas & Radii | its own keywords say "area method", "mass points alternative", "method"; the results it quotes are owned by the cevian-ratio cards |
| `factor-pair-counting` | Number Theory → Diophantine & Additive | "rearrange into a product, then count divisor pairs"; its one stated fact belongs to `number-of-divisors` |
| `double-summation` | Algebra → Sequences & Series | "the three moves that turn most intimidating double sums into routine ones" |
| `rationalizing` | Algebra → Floors, Radicals & Absolute Value | gerund name, and its sibling `denesting-radicals` was already a method |

**Deliberately left as formulas**, despite procedure-shaped names: `linear-recurrence`, whose
latex states four closed forms (distinct roots, repeated root, complex pair) and so is a body of
results; and `euclidean-algorithm`, whose content is the identity
$\gcd(a,b) = \gcd(b, a \bmod b)$. Both are bedrock that readers expect to find in their subject.

Subsections corrected at the same time. The pattern in most of them is a card filed by an
adjacent keyword rather than by its content:

- four "any quadrilateral" results (`van-aubel`, `varignons-theorem`, `euler-quadrilateral`,
  `bretschneiders-formula`) sat under *Cyclic & Tangential* Quadrilaterals; `van-aubel` says
  "even non-convex" in its own description. All four now sit under Polygons & Quadrilaterals.
- `pascals-theorem` is a projective result about a hexagon in a conic and now sits beside its
  dual `brianchon-theorem` in Projective Geometry; `harmonic-quadrilateral` joins it there,
  since its content is poles, tangents and a harmonic division, not triangle centers.
- `floor-multiples` is divisibility counting and moved out of Primes, Factorials & Valuations.
- `plane-regions` joined `moser-circle` in Advanced Counting; they are one topic.
- `zeckendorf-theorem` moved **files**, from `counting.js` to `number-theory.js`, next to
  `pisano-periods` and `beatty-theorem`. Its write-up moved with it, because details files are
  organized by subject rather than by section — the same treatment `recognition-numbers` got.

Three subsections were added on 2026-09-20, and unlike the 2026-09-14 batch these carry new cards
rather than only moving old ones:

- **Algebra &rsaquo; Matrices, Determinants & Linear Systems** (5 cards). The library already
  invoked a determinant, a matrix power, a cofactor or an eigenvalue on eleven cards -- Heron,
  Cayley-Menger, the cross product, the Sylvester matrix, Stirling numbers of the first kind,
  Matrix-Tree, LGV, barycentrics, affine maps, Markov states, the transfer matrix -- and defined
  none of them. Matrices are off the AMC/AIME syllabus; the justification is internal consistency
  plus 2011 AIME II #11, which hands you a tridiagonal matrix and asks for its determinant.
- **Geometry &rsaquo; Conics** (7 cards, one of them the existing `conic-sections` moved in and
  retargeted as the overview). One `medium` card had been carrying all three curves across six
  tagged problems, and the word "eccentricity" appeared nowhere in the library although 2025 AMC
  12A #14 turns entirely on it.
- A **Systems & Determinants** cluster inside Methods &rsaquo; Algebra, for the two method cards.

When a card moves into a new subsection, check the curated lists as well as the routes: see the
duplicate-placement gate in CONVENTIONS &sect;9, which exists because this batch broke it.

Merged and added on 2026-09-27. Each merge removed a card that said the same thing as another,
not a card that was merely close:

| removed | into | why |
|---|---|---|
| `digit-sum-mod-9` | `divisibility-rules` | both explained $10 \equiv 1 \pmod 9$ and $10 \equiv -1 \pmod{11}$; the survivor gained the extension of the rule for $11$ to $101$, $1001$ and the other factors of $10^k \pm 1$ |
| `vp-factorial` | `legendres-formula` | the same formula for $v_p(n!)$ under two names; the survivor took the MATHCOUNTS level and all 12 problems |
| `angle-bisector-reflection` | `perp-to-angle-bisector` | reflecting a vertex across a bisector is the construction that card already teaches |

`linear-change-of-variables` (Methods, in the Transformations & Inversion cluster: $m = ax + by$,
$n = cx + dy$ and the area factor $|ad - bc|$) and `polar-coordinates` (Geometry, after
`circle-equation`) were added the same day.

## Search, September 2026

### Standing state, measured 2026-09-20 against a verified-fresh index

**Compare warm to warm, and say which you ran.** The semantic index loads lazily, so a cold first
run and a warm re-run disagree on a handful of near-tied queries in both directions; warm runs are
reproducible to the individual query (three consecutive runs gave identical output). Over 539 cards
the original 171 queries give **154 warm**, against the **155 warm** recorded before this work and
the **153** stored in `eval-baseline.json`, which was itself a cold capture. Warm to warm that is a
**net loss of one query out of 171** while the corpus grew 4%, and the four configuration cards
added afterwards took it back up from 153. The full set is **165/183, MRR 0.9323**.

**Every point lost was traced, and one of them was a genuine defect worth recording.** Adding
`euler-line-parallel-side` dropped the score by two, and the reason was not jostling: the new card
took first place on `line through the circumcenter centroid and orthocenter`, a query whose answer
is the Euler line card itself. Its keywords had included `circumcenter and orthocenter same height`
and `orthocenter divides the altitude 2:1`, phrases that name the general objects rather than the
special configuration, so a card about one case out-ranked the card about the rule. Narrowing them
to what is distinctive -- the parallel condition, $\tan B\tan C = 3$, the $2:1$ division --
recovered the point. **A special case must never out-rank the general card it specialises; check
for it by name whenever you add one.** The other point went to
`complex numbers on the unit circle`, where `complex-bash` edged out `roots-of-unity`; that one is
a semantic near-tie with no honest fix, since `roots-of-unity` already carries `unit circle` as a
keyword and adding more would be gaming the metric.

The query set is now **183**. Twelve were added for the matrices, conics and projection cards, and
**eleven of the twelve rank first**; the miss is `is this equation an ellipse or a hyperbola`,
where `conic-sections` takes the top slot and `conic-classification` sits third, which is a
defensible answer to that phrasing rather than a failure.

Two long-standing misses are unchanged and still deliberately unfixed:

- `ratio between circumradius and inradius` expects `euler-distance-theorem` and does not reach
  the top three, behind `equilateral-triangle-facts`, `right-triangle-inradius` and
  `regular-tetrahedron`. It is present in the **lexical** ranking too, so it is content growth in
  those cards rather than semantic drift. This query has already cost one reverted promotion (the
  $\frac rR$ clause in `inradius-area`), so it should be addressed by a measured change, not by eye.
- `quadrilateral whose vertices lie on a circle` expects `cyclic-opposite-angles` and returns
  `concyclicity-tests` first, which is arguably the better answer to the literal question.

No card added on 2026-09-20 appears in the top three of any query it was not written for, so the
new content is not displacing correct answers; the movement came from re-embedding a corpus that
grew 3%. The one clear casualty is `area of triangle formed by connecting midpoints of the sides`,
where `varignons-theorem` now edges out `medial-triangle`. Varignon's keywords were the generic
`midpoints, parallelogram, half area, varignon` -- four, the documented floor -- and were rewritten
to be quadrilateral-specific, which is a better card either way but **did not move the ranking**:
that query is decided by the semantic vector, not the keyword field. Recorded here so the next
person does not repeat the attempt.

Do **not** press "Download as baseline" to make a regression disappear. The baseline is the
record of what was true when the ranking was last deliberately tuned.

## Reorganising the taxonomy

Seven new subsections were added on 2026-09-14, all **intra-file moves** of existing cards. The card
count did not change (512 before and after), and search held at 154/171.

| New subsection | n | out of |
|---|---|---|
| Geometry › Derived Triangles & Conjugates | 7 | Advanced Triangle Theorems 29 → 22 |
| Geometry › Tangent Circles & Chains | 7 | Circles 24 → 17 |
| Geometry › Vectors & Coordinates in Space | 7 | Solid Geometry 20 → 14, Coordinate & Grid 16 → 12 |
| Geometry › Transformations in the Coordinate Plane | 3 | Coordinate & Grid |
| Number Theory › Quadratic Residues | 5 | Modular Arithmetic 19 → 14 |
| Number Theory › Continued Fractions & Representations | 5 | Special Numbers & Sequences 14 → 9 |
| Counting › Expectation & Variance | 6 | Probability 16 → 10 |

**The rule that governed all of it:** cards in `patterns.js` carry `type` and `subject`; cards in the
four subject files carry neither. A cross-file move changes a card's type, drops it out of
Methods/Patterns browsing, and forces a search-index rebuild. So every move was intra-file, and that
single constraint rejected functional equations, conics, generating functions and region counting,
each of which had only one or two cards inside the relevant file.

Two title-dependent chips had to be handled:

- `point-plane-distance` held `solid-geometry` **only because its old title said "Solid"** — its own
  keywords matched nothing in that regex. Rather than contort the new title, the keyword
  `"solid geometry"` was added so the card earns the chip. That is the general fix for this class.
- "Transformations in the Coordinate Plane" keeps the word **Coordinate** deliberately. "Transformations
  of the Plane" or "Isometries of the Plane" would strip `coordinate-geometry` from all three cards.

The move also **fixed a bug**: `expected-fixed-points`, `variance-independence` and `order-statistics`
were missing the `expected-value` chip and now have it.

Two corrections to the original audit below: the quadratic-residue block is **five** cards, not seven
(`primitive-roots`, `multiplicative-order` and `carmichael-function` are order theory, not
residuacity), and `CARD_DIAGRAM_IDS` is a **set of card ids**, read as `CARD_DIAGRAM_IDS.has(f.id)`,
so it is **not** a risk for any move — it was wrongly listed as something to check.

### The original audit (what was undone in September 2026)

Raised because the library has roughly doubled and the section titles were set when it was much
smaller. This is written up rather than done, because the cost is unusually asymmetric: the content
gain is zero and several things read subsection titles as data. What follows is the evidence, so a
later pass can act on it without re-deriving anything.

### What breaks on a rename, and how loudly

| Mechanism | Where | Failure mode |
|---|---|---|
| `ALSO_LISTED_IN` | `js/app.js` | Hardcodes the literal string `"Trigonometric Identities"` and the section id `"algebra"`. `find(x => x.title === title)` then `if (!sub) return;` — renaming that subsection **silently drops five mirrored cards** with no warning. The single most fragile string in the file. |
| `TOPIC_RULES` | `js/app.js` | `sub.title` is concatenated into the haystack the topic regexes run against, so subsection titles *create* topic chips. Renaming changes which cards a topic's tag page (`#/tag/...`) lists. Roughly 30 topic assignments exist only because of a title. |
| `ctxWords` | `js/app.js` | Section and subsection titles are an indexed search field. Renaming moves keyword-search rankings. |
| Addresses | `sectionHash` / `getRoute` in `js/app.js` | A formula section's id, and the slug of every subject, topic, method group and pattern family title, is part of its address (`#/formulas/geometry/circles`). Renaming one breaks bookmarks to it; the subject page itself still opens. |

Subsection *order* is safe: anchors are positional but regenerated every render, and no route
addresses them. Card ids are safe everywhere — details, examples, diagrams, problems, built-in lists,
`link-aliases.json` and the search vectors are all id-keyed. `tools/build-search-index.py` keys
`section` off the **file name**, not the section object, so moving a card between subsections needs no
index rebuild; moving it between files does.

### A bug that was worth fixing on its own — FIXED 2026-09-20

`TOPIC_RULES` matched against subsection titles, so several subsections mis-tagged their contents.
Measured before the fix: **38 cards carried a chip their subsection title awarded and the card did
not deserve**, and **20 cards carried no chip at all**, which made them unreachable by topic
browsing. Both are now zero, gated by `tools/check-topics.py`.

The fix is described in CONVENTIONS &sect;8. In short: the assignment moved into a named
`topicsForCard` function so the gate can lift it verbatim instead of restating it; Methods and
Patterns subsection titles are never fed in, because they are subject names; and a four-entry
`TITLE_STOP` vetoes a specific topic on a specific subsection, but only when the card's own words
do not independently earn it, so **zero correct chips were lost**.

One design was tried and rejected, recorded so it is not retried: *use the title only when the
card's own words yield nothing.* It loses 56 correct chips and still leaves 10 wrong ones.

Three loose regexes were tightened at the same time, each measured first: `/factor/` was matching
`cofactor`, `factorial` and "scale factor"; `/similar/` put a `triangles` chip on "similar conics";
a bare `/degree/` matched "second degree equation". Exactly seven chips were dropped and all seven
were false positives.

Six cross-section topics were added, since the taxonomy splits these clusters across files and a
cross-file move is forbidden: `conics` (11 cards), `linear-algebra` (14), `transformations` (39),
`floors-abs` (21), `convexity` (8), `games` (3). The last of these also gives the one-card
"Combinatorial Game Theory" subsection somewhere to belong without moving anything.

### Titles that no longer describe their contents

- ~~**Geometry › "Projective Geometry & Inversion" (8) contains no inversion card.**~~ **Done
  2026-09-20**: renamed to **"Projective Geometry & Cross-Ratio"**, which describes the actual
  contents (cross-ratio, harmonic bundle, harmonic quadrilateral, Möbius) and removed the word that
  was awarding a false `circles` chip to `desargues-theorem` and `harmonic-bundle`. Moving an
  inversion card in was the alternative and was rejected: both live in `patterns.js`, so it would
  have been a cross-file move.
- ~~**Counting › "Pigeonhole & Double Counting" (4) contains no double-counting card**~~ **Done
  2026-09-20**: `handshake-lemma` moved to Graph Theory beside `eulerian-paths`, which already
  depends on it, and the remainder renamed to **"Pigeonhole & Ramsey Theory"** for its actual
  contents (`pigeonhole`, `ramsey-33`, `erdos-szekeres`). Neither rename moved search: warm-to-warm
  the eval is unchanged at 165/183, 154/171, MRR 0.9332.
- **Geometry › "Advanced Triangle Theorems" (29)** is three groups wearing one title: fundamentals
  that are not advanced (`law-of-sines`, `law-of-cosines`, `angle-bisector-theorem`,
  `projection-formula`), five derived triangles (`pedal-`, `orthic-`, `medial-`, `contact-`,
  `excentral-triangle`), and two conjugacies (`isogonal-`, `isotomic-conjugate`). All seven of the
  latter are already grouped as `"triangle centers"` in `TAG_GROUPS`, which is a ready-made answer.
- **Geometry › "Ratios & Constants to Memorize" (5)** holds two things that are not constants
  (`isoperimetric-facts`, `inscribed-square`).

### Sizes

Geometry, before the 2026-09-14 split `[4, 5, 8, 10, 12, 13, 16, 18, 18, 20, 24, 29]` · Algebra `[4, 4, 5, 5, 11, 14, 15, 18, 20]` ·
Number Theory `[5, 8, 10, 10, 12, 14, 19]` · Counting `[1, 3, 4, 7, 8, 8, 9, 9, 16]`.

Counting has a **one-card subsection** (`sprague-grundy` alone under "Combinatorial Game Theory"),
which renders as a heading over a single card and takes a full sidebar row. It would become a real
subsection by absorbing `losing-positions` and `turn-based-games`, which are the same subject filed
elsewhere. The 19-card "Modular Arithmetic" contains a self-contained seven-card quadratic-residue
block that is the most obvious clean split in the library.

### Clusters split across sections

Roots of unity (5 places), generating functions (4), combinatorial game theory (3), symmetry/group
counting (2), the floor function (5), absolute value (5), and the twelvefold way (4). `TOPIC_RULES`
already has cross-section topics for `generating-functions` and `functions` precisely because no
subsection holds them — which is the argument that topics, not subsections, are the right home for
these, and that the taxonomy may not need to change at all.

## The interface, and what the redesign taught (2026-10-02)

The app has four spaces (Formulas, Methods, Patterns, Practice), one per kind; README "Four
kinds, four spaces" describes the pages and addresses. A few rules came out of several rounds of
review and are worth keeping:

- **No link lands partway down a page without context.** A group link opens the subject's single
  scrolling page with that group's heading placed just under the top bar (`scrollForRoute`), and
  it is placed again once fonts settle, unless the reader has scrolled. An earlier version
  scrolled to a cluster and left the page title off screen, which read as "a random spot".
- **No holes from alignment.** Card grids are even rows: each face shows at most as many rows of
  its formulas as the Formula lines setting allows, 1 by default (`cardFormulaHtml` and `formulaRows`, with "+ N more lines"), a long formula is scaled to fit and,
  when that would be unreadable, cut back to its first equality or stacked at its arrows
  (`fitBatch`), and the summary is clamped to four lines. Figures on card faces are optional.
- **Measure in batches, and only what is on screen.** Fitting formulas one card at a time forced a
  layout of the whole page per card; Geometry (203 cards) took five seconds to open. `fitBatch`
  clears, reads, writes and checks in fixed passes, and `fitCardFormulas` hands it only the cards
  an IntersectionObserver reports near the viewport. Geometry now opens in about half a second.
- **Search, tag pages and special pages belong to no space.** They span every kind, so they run
  full width with no sidebar and nothing highlighted in the switcher. Search results are one
  list in order of relevance, not grouped by kind.
- **Practice is the only way into problems and lists.** The separate problem database and lists
  overview, each with its own navigator, were removed; a contest year and a single list are
  plain pages that link back to Practice.
- **Formulas, Methods and Patterns have no main page.** Rankings, "essentials" and usage bars
  were tried and judged "interesting at a glance but useless in the long run"; the index page
  that replaced them was then judged unnecessary too. A space's address opens its last-visited
  subject (`spaceEntry`), and its purpose and recently opened cards sit behind the "i" beside
  its name in the sidebar (`.nsh-info`, which opens a centered dialog in the Filters modal's
  style, `openSpaceInfo`). Practice keeps its page: it is the only way into problems and lists.
- **The front page is mostly navigation.** The search box, the four space tiles, and the panels:
  Did you know?, Newest cards, Practice at a glance, Continue where you left off, Problem of the day
  (with its statement), Card of the day and Your library. The four-step chain left it in the
  home-page rework (PLAN 2.3, 2026-10-16).
- **A problem page leads with the problem.** The statement with its figures and credit comes
  first, then a link to the solutions on AoPS, then "How this problem works": the strategy, the
  "Alternatively" route when there is one, and the Pattern → Method → Formulas chain.
- **Scroll speed is ours only when the reader asks.** At Normal the wheel handler does nothing.
  Otherwise it scales each wheel step and applies it to the innermost box that can still scroll
  that way (sidebar, dialog), else the page; small steps (a trackpad's) apply at once, a mouse
  notch glides. Its scrolls pass `behavior: "instant"`, because the page has CSS smooth
  scrolling, which would otherwise make every step asynchronous.
- **The settings preview is a fixed panel**, not part of the page: right of the settings, below
  the top bar, behind a border, its three screens sized in `fillSettingsPreview` to fit its
  height. The border sits midway between the settings and the screens, and the screens midway
  between the border and the window's edge. The page does not bounce past its ends there
  (`overscroll-behavior-y: none`): on a Mac the bounce moves the document but not a fixed panel,
  which then poked out above the top bar or below the page.
- **Custom list grouping.** A new or older custom list without a grouping choice opens flat.
  At eight visible cards, Group saves the current card IDs in that list's `groupedIds`.
  Later additions appear under New cards. The same button becomes Regroup with the Filters dot
  until the reader applies it, then returns to Ungroup. Refresh the sidebar as well as the card
  grid when list membership changes.
- **List sidebars.** `buildListToc` draws named sections under On this list. Lists without
  named sections have no sidebar. Use the shared `state.tools` preference for the actions below
  the section links. Hide page tools saves that preference for list and card pages. Settings
  lets the reader turn it back on.
- **List descriptions and previews.** Store an optional custom description in `blurb`, escape
  it for display and render it beneath the title with the same `topic-blurb` class as built-in
  lists. Keep descriptions when importing lists. Add-card search results are inserted after the
  page renders, so call `renderMath(results)` after each results update and include `.lar-name`
  among the inline math selectors.
- **A query can name a problem by reference** in any order and spelling ("amc10 a2025 problem 1",
  "2025 AMC 10A #1", "aime ii 2019 p 15"): `parseProblemQuery` splits glued letters and digits,
  reads contest, version, year and number, and needs at least two of contest, year and number,
  so ordinary queries are never read as references. The named problems lead the results and the
  loose word matches on problems are dropped; card results are unchanged.
- **Search works from a copy opened straight from disk.** Browsers refuse `fetch()` on
  `file://`, which silently left such copies lexical-only. The index build also writes
  `js/data/search-vectors.js` (the header and vectors in one script, base64), and
  `js/search-semantic.js` loads it through a `<script>` tag on `file://`, or when the fetch fails.
  It is requested on the first search only. Search words fold accents ("Erdős" matches "erdos"),
  in `normWord` and in the builder's `norm_word` alike.
- **Dropdowns and dialogs contain their scrolling** (`overscroll-behavior: contain`), and the
  scroll-speed handler respects it, so reaching the end of a list never scrolls the page behind.
- **The A to Z subject page has a sticky row of letters**, the same `letter-jump` row as
  Special:AllCards.
- **A clicked "On this page" link stays marked** (`tocPinned`) until the reader scrolls by hand
  (wheel, touch, or a scrolling key): the last sections of a page can never reach the marking
  line, so scroll position alone could not mark them.
- **Card math is typeset as cards near the screen** on subject pages and study lists
  (`renderMath(container, true)` marks cards `data-math="0"`; the formula-fitting observer
  typesets each one before fitting it). Typeset math was 48,000 of Geometry's 54,000 elements;
  the page now opens with about 4,000. The two main KaTeX fonts are preloaded in index.html so
  late-typeset math does not flash invisible.
- **Punctuation stays with its math.** `bindMathPunctuation` wraps short inline math and the
  comma, period or bracket touching it in one unbreakable span, so ", so" never wraps alone.
- **Split cards share practice problems** (`splitCards` in `tools/build-problem-catalog.cjs`: LTE, PIE, homothety, symmetric
  polynomials, inversion, Lagrange): a problem tagged on either half lists on both, and neither
  counts its twin as a statistical neighbour.
- **Hand-picked and statistical lists are labelled apart.** "Related formulas / methods /
  patterns" (hand-picked, `connected.js`) shows on every card, "None yet" when empty; the
  contest profile's "Related Methods" and "Related Patterns" rows are co-occurrence, and its note
  says "(Statistically generated)". "Used by methods" reads "Methods that name it as a formula".
- **Problem hints stay in the data** (`hints` on 28 problem-db entries) but are not shown or
  searched. Whether the strategy shows at once or behind a button is a setting (Settings, Practice).
- **Long subject pages skip offscreen cards** (`content-visibility: auto` on grid cards) and the
  top bar is opaque rather than a translucent blur; together they cut Geometry's scrolling cost
  by about nine times. A card's contents are clipped to its box (paint containment), so menus
  and previews attach to the page body.
- **A card page is one article, not tabs.** Sections run in reading order: summary, figures,
  Key forms, the write-up, the formulas a method uses ("Formulas it uses" lists each card in
  `uses` with the authored line saying how it enters), Common traps, the widget, Contest profile,
  Examples, and Practice Problems, then the links outward (Used by methods / Suggested by
  patterns, Related formulas from `connected.js`, Tags; the computed Related row was removed). Every section heading carries a one-line note (`SECTION_NOTES` in
  `js/app.js`), and the sidebar lists the sections under "On this page" (`buildPageToc`). The
  co-occurrence statistic in Contest profile is called "Often used with", so it is not mistaken
  for the formulas a method depends on. Every paragraph and list item on card and problem pages
  shares one size and colour (the summary's), lists are plain bullets, and the name, kind, level
  range and importance sit on one line.
- **Contest profile is labelled rows:** Problems, Difficulty (the median, middle half and range of its
  problems' ratings), Contests (each contest's count, share and typical question number), how its share changed over time, Role (the authored sentence plus how often the card is the recorded main idea), and the common
  partners: a formula lists Common methods; a method lists Common patterns and "Often used with"
  (formulas that appear beside it in problems, kept distinct from "Formulas it uses"); a pattern
  lists "Often used with" formulas only, since its methods are already in "Methods and Formulas
  to Try". Converted methods, like patterns, show a formula on the browsing card as a thumbnail;
  a method's own page leaves it out.
  Pattern cards show their formula on the browsing card for the gist; the
  Look for / Try box leads their own page.
