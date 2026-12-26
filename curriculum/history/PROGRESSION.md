# From the first book to the third

> **A finished plan, kept as a record (2026-12-25).** The review was done when only Volume II was written. All twelve books are now written and live in the app (2026-12-23), so "plans" and "teaching previews" below are of its time.

[Volume I plan](TIER-I.md) · [Volume I exit forms](../TIER-I-ASSESSMENTS.md) · [Volume III design](VOLUME-III.md) · [Geometry III plan](G3-ARCHITECTURE.md)

**Recommendation.** Keep the chapter order in all four subjects. Bring a few decisions into the first books earlier, then make the third books test what happens when a reliable second-book shortcut breaks. The biggest scheduling issue lies between algebra and geometry. The biggest risk of repeating material lies in counting and number theory, where even some advanced techniques appear in the second books' challenges.

**Evidence.** The middle column below describes the 58 written chapters, including N2.11 as the mixed finish and excluding deferred A2.22. Problem IDs point into the chapter files or volume reviews under [the curriculum source](../../js/data/curriculum). The outer columns describe design goals. All 38 first-book chapters are plans. Only G3.1 and A3.3 have teaching previews among the 42 third-book chapters. The checks below are for authors. Keep the answers, method names and alternative routes off the student's first attempt. No learner results or problem placements are implied.

## Algebra

**I → II.** A1 ends in polynomial reconstruction, but the first demand in A2 is being precise about sets and rules. A student who can factor a cubic may still confuse removing a route to an output with removing the output. Check that distinction twice, in a finite table and in an interval problem.

**II → III.** A2 already varies parameters and even solves a recurrence hidden in a function on successive squares (volume review, `rv-utah15`). Require A3 students to describe the full set of possible inputs, or justify why a requested statistic survives without that information.

| I develops | II already teaches | III must add |
|---|---|---|
| A1.1–3, 6–8 · model a situation, track restrictions and distinguish “both” from “either” | A2.1–5, 7–9 · mappings, exponential and logarithmic domains, periodicity, inverses and functional equations | A3.1–2, 5 · count branches after projection, reconstruct exceptional solutions and decide whether an iterated rule exists |
| A1.4–5, 10 · test signs and recover symmetric quantities or a polynomial | A2.6, 13–14 · quadratic families, interpolation, transformed roots and rational ranges | A3.2–3 · justify which reduced systems lift and when different roots give the same output |
| A1.8 · attain an elementary bound | A2.11–12 · AM–GM, Cauchy and equality | A3.4 · derive the feasible range for a symmetric constraint and test both the boundary and interior |
| A1.9 · derive an update and justify a geometric sum | A2.10, 21 · solve recurrences and evolve a vector | A3.6–7 · prove least eventual order after cancellation, handle resonance and reverse a finite sum |
| A1.5–6, 9–10 · work with imaginary roots, graphs, sums and coefficients | A2.15–20 · angle identities, inverse branches, polar multiplication and roots of unity | A3.8–10 · use composition and weighted sampling, then exhibit two polynomials with identical samples if the target is undetermined |

**Worked check.** In A2.14 `pp-one`, setting a rational function equal to $k$ gives $(2-k)x^2+x+3-k=0$. The two double-root values and the linear case $k=2$ give three answers. A3.1.1 changes what the reader has to count. For $u=x+1/x$ followed by $y=u+9/u$, the inner equation has zero, one or two distinct real inputs according as $|u|$ lies below, at or above 2. For $y>0$, the two possible intermediate values have product 9. They coalesce at $u=3$ when $y=6$. The smaller reaches 2 at $y=2+9/2=13/2$. Negating both readings gives the negative half.

| Final magnitude | Below 6 | 6 | Between 6 and 13/2 | 13/2 | Above 13/2 |
|---|---:|---:|---:|---:|---:|
| Distinct original inputs | 0 | 2 | 4 | 3 | 2 |

**Later check.** In A3.10.3 give a solution that counts a repeated intermediate value twice. Ask for a repair without suggesting substitution. If a student struggles to solve one quadratic, return to A2.6. If both quadratics are solved but the counts are added incorrectly, return to the A3.1 input table.

## Geometry

**I → II.** G2.1 already requires the inscribed-angle theorem. G1.7 should complete the diameter proof, including subtraction, before asking for recognition in a crowded picture. Moving a point across an endpoint in G1.5 prepares the same habit with lengths and areas.

**II → III.** G2.12 already uses rotations to find lengths and G2.14 already solves spatial coordinate problems. Keep the strategic G3.1 opening. Require a choice of correspondence and a feasibility proof later, even if a drawing looks convincing.

| I develops | II already teaches | III must add |
|---|---|---|
| G1.1–4, 7 · match vertices and identify the intercepted arc | G2.1–5 · regular figures, power, cyclic converses, Ptolemy and Stewart | G3.1, 3, 9 · invent a construction, select circle pairs for equal powers, choose an inversion and recover all original contacts |
| G1.3, 5–6 · compare unsigned areas and locate centers | G2.7–8, 13 · triangle metrics, interior trigonometric Ceva, mass points, determinants and projections | G3.2, 5, 7 · derive signed pedal area, justify directed tests including parallels, then decide which affine data determine a metric |
| G1.3–4, 8 · use a reflected copy or choose axes | G2.6, 9–12 · loci, conics, parameters, polar curves and transformations | G3.4, 6, 8 · recover a spiral center, prove inverse tangency conditions and choose when complex coordinates preserve the target |
| G1.5, 8–9 · check scale, sections and actual surface paths | G2.12–14 · shortest paths, projections and spatial products, including a cone section comparison in review `rv-chmmc12` | G3.10–12 · prove a minimum exists, reconstruct a tetrahedron from distances and recover a hidden condition by combining models |

**Worked check.** G2.3 `c-arcs` uses the two arcs of $130^\circ$ and $230^\circ$ to get $65^\circ$ and $115^\circ$. In G2.12 `c-open` the center and turn are given. For G3.4.3 use $A=(0,0), B=(2,0), C=(1,1), D=(1,5)$. Ask which point stays fixed when the ordered segment $AB$ goes to $CD$ by a direct similarity. The support lines meet at $(1,0)$, which goes to $(1,3)$. The map $(x,y)\mapsto(1-2y,1+2x)$ fixes $(-1/5,3/5)$. Reversing the target gives $(1+2y,5-2x)$ with center $(11/5,3/5)$. For the first center the turn from the ray to $A$ to the ray to $C$ is a positive quarter-turn. The second center fails this test. Reflecting in $AB$ before the first map leaves both endpoint images unchanged but sends $(0,1)$ to $(3,1)$ instead of $(-1,1)$. A third image can decide orientation.

**Later check.** In G3.11.2 the equilateral base has circumradius 2, so the squared height is $r^2-4$. The three proposed edge lengths give impossibility, a flat realization and height $3/2$. Put the base vertices at $(2,0),(-1,\pm\sqrt3)$ in the plane $z=0$. Shortening the first apex edge from $5/2$ to 2 gives $x=3/8$, $y=0$, $z^2=87/64$. The first calculation rewards symmetry. The changed data reward reconstruction. In G3.12 require both the reason for changing methods and a check of the recovered object.

## Number theory

**I → II.** N2.1 opens by listing two bus schedules (`open-bus`, first meeting at 31), then asks for a general construction. A student who can spot the first hit still needs to justify the repeat interval and recognize an impossible target. The N1.7 congruence and the N1.9 dial problem expose these differences.

**II → III.** Generalized CRT, exponent reduction and a simple root lift are already available. Ask what the residues determine uniquely, how many branches survive and which local conditions actually give an integer in range.

| I develops | II already teaches | III must add |
|---|---|---|
| N1.1–3, 7 · produce a Bézout witness, cancel legally and find all small classes | N2.1–3 · inverses, CRT with shared factors, orders and exponent cycles | N3.1–2 · reconstruct a bounded fraction, select the most informative modulus and prove when a sampled sequence first repeats |
| N1.2–5 · encode exponents, divisors and carries | N2.4–5, 10 · multiplicative functions, valuations, lifting and decimal periods | N3.3–4, 8 · recover unit information after cancellation, separate exact gcd classes and design carry states that work from both ends |
| N1.7–9 · choose a square obstruction or bound an integer family | N2.6–8, 11 · quadratic residues, sums of squares, Diophantine methods and mixed lifting | N3.5–6 · classify singular branches and prove a descent or construction exhausts the possibilities |
| N1.5–6, 8–9 · bound rational and integer candidates and handle endpoints | N2.9–11 · continued fractions, Pell equations, bases and synthesis | N3.7, 9 · prove all seeds are represented and reduce signed floor sums by counting lattice layers |

**Worked check.** In N2.1 `r-sq105` three independent sign choices give eight residues. In N3.1.5 a unique residue need not determine a unique fraction. If two reduced fractions represent $r$, the modulus divides their cross difference. Its absolute value is at most $2AB$, so $2AB<m$ forces equality of the fractions. For $m=37$, $A=3$, $B=5$ and $r=15$, the possible multiples $15b-a$ lie from 12 through 78. Only 37 and 74 need testing. No allowed $15b$ is within 3 of 37. The second multiple gives $b=5$, $a=1$. Residue 4 has no witness since $4b$ lies from 4 to 20. Modulo 27 the distinct fractions $3/5$ and $-3/4$ both give residue 6. At the exact boundary, $A=3$, $B=1$, $m=6$, the integers $3$ and $-3$ coincide modulo 6. Failure of the strict bound alone decides nothing for a particular residue.

**Later checks.** N2.11 `ch-aime24` lifts each of four roots uniquely from 17 to 289. In N3.5.3, modulo 729 the square targets 81, 27 and 0 have 18, 0 and 27 roots respectively. For 81 write $x=9u$ and count $u$ modulo 81 with $u\equiv\pm1$ modulo 9. An odd valuation below 6 is impossible. For zero, $27$ must divide $x$. In N3.9 disguise a different choice in a schedule. Modulo 56, $2^{1+2j}$ starts $2,8,32,16,8,\ldots$ while $2^{1+3j}$ starts $2,16,16,\ldots$. Both delays are one. Modulo 8 the terms vanish after the start, while modulo 7 the order of 2 is three, giving least periods three and one. Require both minimality and existence.

## Combinatorics and probability

**I → II.** Listing and probability should meet before formal conditioning problems. A repeated-letter word can have a uniform number of labeled versions and still belong to a first-letter group of unequal size. Students should identify the random choice before dividing. The same issue appears with legal continuations in C1.8.

**II → III.** C2.1 `r-perm` already recovers permutation 3672451 at rank 2026. C2.6 `p-bmt24` already uses a trace to count 46 closed assignments and remove two. The C2 review `rv-pumac14` already uses forced parity entries. A third-book problem needs a reason that sorting, merging or weighting changes the answer.

| I develops | II already teaches | III must add |
|---|---|---|
| C1.1–4, 10 · partition lists, justify division and prove a small identity | C2.1–4 · ranks, inclusion–exclusion, double counting and extremal arguments | C3.1–3 · recover a constrained rank, classify several violations and justify a reversible switch |
| C1.3–4, 8 · distribute objects and build a path table | C2.5–8 · recurrences, states, restricted distributions and generating functions | C3.4–6 · handle multiple barriers, preserve boundary data under reduction and extract weighted coefficients |
| C1.2–3, 8, 10 · state what counts as the same circle, pairing or walk | C2.3, 11–12 · symmetry cases, matching obstructions, graphs and synthesis | C3.7–8 · prove the orbit count and matching criterion, then construct an assignment or a witness of failure |
| C1.5–7, 9 · identify the sample space, condition and add expectations | C2.9–10, 12 · Bayes, repeated samples, indicators and first steps | C3.9–11 · reconstruct the reporting rule, prove finite duration when claimed and correct unequal class weights |

**Worked checks.** In C3.1.4, group the admissible numbers below 423 by hundreds digit. The sizes are 4, 8, 4 and 2. The last group is 402 and 420, so the eighteenth is 420. Including 423 adds the nineteenth. The recurrence must count completions conditioned on the used digits, the current residue, position and whether the prefix still matches the bound.

For C3.5.4 the transition matrix has diagonal entries 2 and off-diagonal entries 1. The sum and difference evolve by factors 3 and 1. For $n\ge1$ the one-state trace gives $3^n$, but the true trace is $3^n+1$. For a specified start there are $(3^n+1)/2$ returns. Deleting all loops leaves one alternating path per start, so the trace is zero for odd lengths and two for even lengths. An ordinary total of open paths would miss the distinction.

**Later check.** In C3.9 and C3.11, two of the six labeled rings alternate. Under uniform labeled sampling four rings have different colors at sites 1 and 2, including both alternating ones. The conditional probability is $1/2$. Under uniform rotation classes, the two classes start with equal weight and the report has likelihoods 1 and $1/2$. The result becomes $2/3$. Ask the student to invent a way to sample classes fairly when only a uniform labeled generator is available. Accept with probability reciprocal to class size, repeat on rejection and prove that every class contributes the same mass.

## Reading across subjects

- **Entering II.** C1.2 supplies unordered pairs for G2.1. C1.1 and C1.4 supply the counting used in A2.1. C1.4.3 supplies the subset count needed at C2.1 independently of A2.1.3. A1.9 gives the geometric sums for C2.9. N2.1 can start directly from N1.
- **Angles.** Work through the trigonometric prerequisites in A2.15–18 and principal values in A2.19.1 before G2.7. Use the triangle laws in G2.8 and continue through G2.13 before the application set A2.19.5. A reader who reaches those applications earlier can defer just that section.
- **Matrices.** G2.13 provides signed area for A2.21. For the optional spatial applications, take G2.14.2 and A2.21.1–2 before G2.14.6, then A2.21.7. G3.11.2 defines its own three-dimensional determinant so neither extension becomes compulsory. Only the last part of C2.6.6 needs matrix multiplication. Revisit it before C3.5.4.
- **Entering III.** A2.20 provides complex arithmetic for G3.8 and the finite root sums for C3.6. A3.6.5 gives its own short formal division argument. N3.5.3 derives the square lift even if the general second pass N3.3.6 was skipped. No new requirement to finish another third book.

## Optional notes for a future Tier II review

These suggestions concern existing examples only. All four progressions work with the current text.

| Place | Small change to consider | Why it might help |
|---|---|---|
| A2.14 `pp-one` | After the solution, ask which output loses a second input without reaching the edge of the range. | Separates the linear case from the two double roots before A3.1. |
| G2.12 `c-open` | After the length is known, ask how many placements survive if the direction of the turn is omitted. | Both turns give the same distance. An ordered image matters later in G3.4. |
| N2.11 `ch-aime24` | Ask which coefficient made the next digit unique. | The learner can identify exactly what must be reconsidered in N3.5. |
| C2.6 `p-bmt24` | Ask how many starting states represent one valid seating with a fixed seat marked. | Checks why the trace counts each labeled seating once before C3.5 changes the encoding. |

## Second review of the required lessons

**Scope.** I compared the prerequisite lines in the 253 third-book sections with the written second-book sections and checked whether the first-book assessments could reward a shortcut that bypasses the intended reasoning. The examples below are author checks. Use the small case for discovery, then change the condition in a later mixed set. Replacing a routine exercise keeps the chapter lengths stable.

### Algebra · how much evidence is enough?

A2.10 teaches how to continue a known recurrence. A3.6 now asks when two *different* rules must give the same sequence. Five matching outputs do not suffice. Start both sequences at $0,0,1$ and use $u_{n+3}=u_n$ and $v_{n+3}=2v_n$. Their sixth terms are 1 and 2. Six matching outputs do suffice if each fixed homogeneous recurrence has order at most three and holds from the initial block. With forward shift $S$ and monic recurrence polynomials $P,Q$, the product $P(S)Q(S)$ annihilates the difference. Its degree is at most six, so the matching initial block forces zero forever. A known shared recurrence needs only its own order. Without a bound on when the recurrence starts, even a long run of zeros can hide a later isolated nonzero term.

The same distinction matters for A3.4.4. Finding repeated roots gives possible endpoints. Use A2.13.6 and A2.20.1 to test the entire intervening interval. For nonnegative sum, pair sum and product, the monic cubic $x^3-sx^2+qx-r$ is strictly negative at negative inputs. Once the discriminant test gives three real roots, none can be negative. A zero product permits a zero length in the algebraic problem. Recheck strict positivity in a geometric application.

### Geometry · what counts as one object?

At $x=1/2$ in G3.6.5 put $u=t^2$. A line of slope $2u$ reaches height $u(1-u)$. Distinct $u$ give distinct lines, while every positive $u$ in the allowed range has two parameter values. Compare the two counts before suggesting the substitution.

| Height | Below 0 | 0 | Between 0 and 1/4 | 1/4 | Above 1/4 |
|---|---:|---:|---:|---:|---:|
| Distinct lines | 0 | 2 | 2 | 1 | 0 |
| Parameters in $[-1,1]$ | 0 | 3 | 4 | 2 | 0 |

Requiring $t\ge0$ changes only the second count. In G3.11.2, ask the reverse question. Can all the separate triangles arise from the same four points? For consecutive distances 1 around $ABCD$ and diagonals 2, both $B$ and $D$ must be the midpoint of $AC$. This contradicts $BD=2$. An example with all four points actually on one line separates impossibility from a flat realization. Reordering the base cannot repair a lack of any positive-area face.

### Number theory · counting without a list

**Prerequisite repaired.** N2.8.6 explicitly allows readers to skip it. N3.6.2 previously required it and repeated its divisor filtering. Start instead at N2.8.1 and reconstruct the restriction, then use the residue counts from N3.4.1.

For $1/x+1/y=m/n$ in lowest terms let $d=mx-n$. Then $d>0$ and $d(my-n)=n^2$. For $m>1$, $d\equiv-n\pmod m$ implies $d$ is a unit and its paired divisor is also $-n$ modulo $m$. Hence each accepted divisor gives exactly one ordered pair. A diagonal occurs exactly when $m$ divides 2, since $x=y=2n/m$. Add the diagonal count before halving the ordered count.

For $m=3$ and $n=2^a5^b$, write $d=2^i5^j$. The condition is $i+j\equiv a+b+1\pmod2$. In the exponent rectangle there is one more even sum than odd sum, by alternating signs in each direction. There is no diagonal. The unordered count is
$$\frac{(2a+1)(2b+1)+(-1)^{a+b+1}}4.$$
For $(a,b)=(1,1)$ the two pairs are $(4,20)$ and $(5,10)$. For $(10,7)$ there are 79. Replacing 5 by 7 changes the parity test to $i\equiv a+1\pmod2$. All $2b+1$ choices of $j$ now qualify for each accepted $i$. This change detects a memorized formula.

### Probability · can the process fail to finish?

C2.10.2 supplies the tail sum. C3.10.3 must first justify that the required terminal set will be reached. In a finite time-homogeneous chain the uniform block argument needs every reachable nonterminal state, including any closed class. To see why, start at a state that each turn chooses equally among winning, restarting and entering a trap that loops forever. The only transient state has a one-step chance of winning. Yet a trap is reached with probability $1/2$, so the mean time to a win over all runs is infinite.

For C3.10.4 let $p$ be the win probability and let $h$ be the mean of a payoff equal to elapsed time on a win and zero otherwise. Then $p=(1+p)/3=1/2$ and $h=p+h/3=3/4$. The mean duration given a win is $h/p=3/2$. Change the trap into an immediate terminal loss. The conditional mean stays the same, while the time to a decision now has finite mean $3/2$. Ask which stopping time the student's equation actually computes.

## Before treating a transition as secure

For each row, try an untitled problem with only the preceding book's tools. If those tools already settle it, credit that route and change the condition being assessed. A week later, change one feature and record the first move, the justification, the answer check and any prompt separately. A missed prerequisite calls for a short return to its home lesson. A correct calculation after the method was supplied calls for another independent choice. Only repeated difficulties in that comparison would justify lengthening the course.
