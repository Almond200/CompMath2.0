# Volume III · design review before drafting

> **A finished plan, kept as a record (2026-12-25).** The owner approved it on 2026-12-17, and all four books are written (42 chapters) and live in the app since 2026-12-23. The table's "Plans only", "pilot" and "in preview", and the count of two chapters with teaching pages, are of the day it was written.

[Read the I → II → III progression review](PROGRESSION.md) for the follow-up across all four subjects, worked examples and optional Tier II notes. The follow-up refines section plans, including Geometry III, within the existing chapter structure.

**Original design decision.** Review the four volumes together before writing another chapter. CR-12 revises the Algebra, Number Theory and Combinatorics & Probability specifications. It leaves the [Geometry III proposal](G3-ARCHITECTURE.md) unchanged. The question for each chapter is what a reader can now establish and what they can choose without being told how to start.

| Book | Chapters · sections | Teaching material on this branch | Author checks |
|---|---:|---|---|
| [Algebra III](../books/algebra-3/README.md) | 10 · 57 | [A3.3 pilot](../packets/A3.3.md) | [14 archive cases and constructed variants](A3-STRESS-TESTS.md) |
| [Number Theory III](../books/number-theory-3/README.md) | 9 · 50 | Plans only | [17 archive cases and constructed variants](N3-STRESS-TESTS.md) |
| [Combinatorics & Probability III](../books/combinatorics-3/README.md) | 11 · 65 | Plans only | [15 archive cases and constructed variants](C3-STRESS-TESTS.md) |
| [Geometry III](../books/geometry-3/README.md) | 12 · 81 | G3.1 in preview | [Prior CR-11 checks](G3-STRESS-TESTS.md) and [pilots](G3-PILOTS.md) |

Of 42 chapters, two have teaching pages and 40 are proposals. An archived earlier G3.2 draft does not implement its current plan. CR-12 preserves all chapter and section identifiers. The existing contest references in titles or transfer notes give examples of scope. A contest and problem number never determine the curriculum. Proof serves the solution, especially where a candidate could be spurious or an optimum impossible.

## How to read the audit

The first column links to the full chapter specification, including the prerequisite map at each section. The table identifies where the earlier plan risked repeating Volume II. The last two columns are **separate requirements**. The stress tests name a problem that can expose a missing step. Reviewers should also look for the simpler solution a strong Volume II reader might find.

### Algebra III

Use written A2.1–21. A2.22 is deferred. Begin with how much information a substitution loses. Move to reconstructing functions and sequences from incomplete data. End with the reverse question of which measurements would determine a given target. A3.3 remains in place because it already connects these ideas in a written chapter.

| Chapter | Earlier work to compress | New mathematics to establish | Independent decision to observe |
|---|---|---|---|
| [A3.1](../books/algebra-3/A3.01-strategic-substitutions-and-hidden-variables.md) | A2.6, 13–14 · quadratic range and reciprocal roots | Count preimages through composed maps | Recover every input or work only with the requested statistic |
| [A3.2](../books/algebra-3/A3.02-advanced-systems-of-equations.md) | A2.13 · symmetric variables | Derive an ordered cyclic difference and a quadratic elimination test | Pick the projection and recover branches on an exceptional line |
| [A3.3](../books/algebra-3/A3.03-advanced-polynomial-structure-and-root-problems.md) | A2.13 · power sums and interpolation | Prove identities and reconstruct remainders with multiplicity | Decide whether signed outputs collide and prove existence |
| [A3.4](../books/algebra-3/A3.04-advanced-inequalities-and-constrained-optimization.md) | A2.11–12 · classical inequalities | Construct supporting bounds and derive the feasible cubic interval | Check when two equal entries suffice and when an interior value wins |
| [A3.5](../books/algebra-3/A3.05-functional-equations-iteration-and-hidden-symmetry.md) | A2.8–10 · composition and fixed points | Classify permutation square roots and exceptional orbits | Choose a construction or prove a cycle obstruction |
| [A3.6](../books/algebra-3/A3.06-advanced-recurrences-and-discrete-dynamics.md) | A2.10, 21 · repeated roots and powers | Derive resonance and the minimal eventual recurrence | Distinguish a hidden state from what the observations determine |
| [A3.7](../books/algebra-3/A3.07-advanced-summation-products-and-series.md) | A2.14, 17 · telescoping | Derive binomial inversion and control a discarded tail | Choose a finite transform, pairing or change of order |
| [A3.8](../books/algebra-3/A3.08-advanced-trigonometric-algebra.md) | A2.17–19 · identities and branches | Prove Chebyshev composition and account for repeated samples | Count roots, angles or distinct outputs on the right interval |
| [A3.9](../books/algebra-3/A3.09-advanced-complex-numbers-and-roots-of-unity.md) | A2.20–21 · unity sums and matrices | Recover weighted coefficient classes and reverse root products | Select products, evaluations or a cyclic change of basis |
| [A3.10](../books/algebra-3/A3.10-algebraic-synthesis-late-aime-and-beyond.md) | Mixed execution | Characterize the linear statistics determined by samples | Prove uniqueness, request more data or exhibit a counterexample |

**Pacing risk.** A3.4.4 needs two stages. First establish the cubic discriminant and sign criterion, then hold two symmetric data fixed and vary the third. Keep the supporting bound and integer exchange as different arguments. In A3.6 motivate formal series from one observation before introducing the division proof. In A3.8 defer the hard median estimate to synthesis.

### Number Theory III

Use written N2.1–11, including the Challenges. The volume finish is separate. Start by reconstructing global solutions from local restrictions. Next ask whether the list is complete even when no bound is supplied. The final chapters combine these decisions in a structured search or count.

| Chapter | Earlier work to compress | New mathematics to establish | Independent decision to observe |
|---|---|---|---|
| [N3.1](../books/number-theory-3/N3.01-strategic-modular-arithmetic-and-simultaneous-constraints.md) | N2.1 · generalized CRT and nonunits | Merge sets of residues and prove bounded rational uniqueness | Choose an informative modulus and check a surviving denominator |
| [N3.2](../books/number-theory-3/N3.02-orders-power-towers-and-periodic-residues.md) | N2.2–3, 10 · orders, towers and periods | Prove the least onset and period, retain capped exponents | Determine which exponents may safely be reduced |
| [N3.3](../books/number-theory-3/N3.03-prime-valuations-factorials-and-exponent-lifting.md) | N2.5 · valuations, carries and lifting | Compute stripped factorial units, count borrows and derive order growth | Switch from a valuation to unit information when terms cancel |
| [N3.4](../books/number-theory-3/N3.04-arithmetic-functions-divisor-sums-and-multiplicative-structure.md) | N2.4 · multiplicative tables | Invert divisor sums and group constant quotients | Detect coupled exponent choices or subtract exact gcd classes |
| [N3.5](../books/number-theory-3/N3.05-quadratic-residues-and-modular-solvability.md) | N2.6, 11 · Euler criterion and one-step lifting | Count singular roots and justify reciprocity by lattice parity | Choose a local obstruction or reconstruct valid bounded solutions |
| [N3.6](../books/number-theory-3/N3.06-advanced-diophantine-equations-and-integer-bounds.md) | N2.7–8 · triples, factorization and coin bounds | Prove reversible descent and least-representative certificates | Find seeds or prove the final gap is maximal |
| [N3.7](../books/number-theory-3/N3.07-pell-equations-norms-and-structured-integer-sequences.md) | N2.9 · Pell and continued fractions | Reduce a general norm to a finite strip and derive strong divisibility | Detect missing orbits and distinguish first zero from full return |
| [N3.8](../books/number-theory-3/N3.08-advanced-digits-bases-and-carry-problems.md) | N2.10 · digit sums and carries | Derive two-ended transitions and a cyclic block test | Decide what to remember and how to join partial histories |
| [N3.9](../books/number-theory-3/N3.09-advanced-integer-extremes-floors-and-mixed-number-theory.md) | A2.7, N2.11 · floors and mixed filters | Derive Euclidean floor recursion and primitive triangle counts | Switch between paired terms, lattice counts and constructive bounds |

**Pacing risk.** N3.3.2 needs separate examples for unit restoration and counting indices. Make the unit recursion the first task, with borrow distributions returning in N3.8. N3.5.4 needs a full derivation of the signed-product lemma before the rectangle proof. Keep the general-power extension independent of the core square lift. In N3.7 prove the finite strip using a supplied unit before asking students to find one.

### Combinatorics & Probability III

Use written C2.1–12 with the inserted states chapter at C2.6. Follow one question through the book. When do two different descriptions, starting positions or observations have the same weight? Begin with unequal completion counts, move to structural counting, then test the consequences of changing what is sampled or observed.

| Chapter | Earlier work to compress | New mathematics to establish | Independent decision to observe |
|---|---|---|---|
| [C3.1](../books/combinatorics-3/C3.01-advanced-enumeration-and-multi-constraint-casework.md) | C2.1, 3, 6 · casework and state tables | Derive counts for grouped residual capacities | Prove a relabeling preserves completions or split a class |
| [C3.2](../books/combinatorics-3/C3.02-advanced-inclusion-exclusion-and-restricted-permutations.md) | C2.2, 7 · inclusion–exclusion and surjections | Invert marked-event counts for exact multiplicities | Choose events or classify the surviving structures directly |
| [C3.3](../books/combinatorics-3/C3.03-bijections-double-counting-and-combinatorial-identities.md) | C2.3, 7 · marking and reflection | Prove the cycle lemma and the two-path switch | Find an involution and justify the surviving orientation |
| [C3.4](../books/combinatorics-3/C3.04-restricted-distributions-partitions-and-lattice-paths.md) | C2.7–8 · single barriers and partitions | Derive reflected images and area polynomials | Rebuild the boundary or equality classes after restrictions change |
| [C3.5](../books/combinatorics-3/C3.05-advanced-recurrences-state-models-and-transfer-matrices.md) | C2.5–6 · state merging and trace | Recover missing return modes and count overlapping events | Choose enough memory for weights and circular closure |
| [C3.6](../books/combinatorics-3/C3.06-advanced-generating-functions-and-coefficient-methods.md) | C2.8 · rational series | Derive formal inversion, bivariate marking and modular reduction | Avoid invalid division and track which statistic survives |
| [C3.7](../books/combinatorics-3/C3.07-symmetry-burnsides-lemma-and-counting-up-to-equivalence.md) | C2.3 · constant orbits | Prove Burnside and build restricted fixed configurations | Decide whether a symmetry acts and whether the quotient has loops |
| [C3.8](../books/combinatorics-3/C3.08-advanced-graph-based-counting-and-discrete-structures.md) | C2.11 · matching obstruction and walks | Prove Hall, deficiency, Prüfer reconstruction and score sufficiency | Construct a witness or obstruction before counting |
| [C3.9](../books/combinatorics-3/C3.09-advanced-conditional-probability-and-distributions.md) | C2.9 · Bayes and repeated samples | Derive weighted reporting laws and order statistics from gaps | Identify the protocol and justify the denominator |
| [C3.10](../books/combinatorics-3/C3.10-advanced-expectation-random-processes-and-games.md) | C2.10 · first steps and conditional means | Prove total variance, absorption bounds and optimal policies | Distinguish success probability, duration given success and expected payoff |
| [C3.11](../books/combinatorics-3/C3.11-combinatorial-synthesis-late-aime-and-beyond.md) | Mixed execution | Derive orbit reweighting and a period-sensitive statistic | Choose the experiment and check it under a changed observation |

**Pacing risk.** In C3.3 prove each switch on a small picture before extending to arbitrary paths. In C3.8 give separate sustained arguments for matching and tree codes. Return to winning slots only after the matching proof. In C3.10 assess moments and absorption before introducing decisions. The finite-horizon policy is core. Matrix visits and geometry are second pass. During packet review, split a section if the proof, contrast and independent task cannot all be taught clearly.

## Boundaries between books

No book assumes a reader has completed another Volume III book. Each required result has a local derivation or a Volume II reference. A short connection to a parallel book is useful after the solution. It must never supply a missing premise.

| Shared technique | Where to develop it | What changes in the other subject |
|---|---|---|
| Roots of unity | A3.7 starts at three classes. A3.9 proves weighted recovery and its limits. | C3.6 derives the geometric sum from A2.20 and works over integer coefficients. G3.8 uses the polygon as a geometric model. |
| Generating functions and states | A3.6 proves minimal eventual order. C3.5–6 justify weights, closing conditions and formal products. | N3.8 derives carry transitions directly from columns. Its main issue is arithmetic feasibility. |
| Inversion of finite sums | A3.7 reverses a triangular binomial sum. | C3.2 obtains the coefficients by marking actual events. N3.4 orders inputs by divisibility and can use descending subtraction without optional Möbius notation. |
| Periodicity | N3.2 separates onset and period. N3.7 handles reversible recurrences. | A3.5 studies existence of a map under iteration. C3.7 counts objects after forgetting a start. |
| Symmetric extremes | A3.4 derives the cubic criterion and when an interior target defeats it. | G3.10 checks geometric realizability. Neither book assumes the other has already proved the reduction. |
| Proof of feasibility | N3.6 needs a reversible descent, C3.8 needs an assignment, A3.2 needs a lifted solution. | G3.1 requires a point in the permitted region realizing equality. In every book a bound or a necessary test is only the first step. |

**Access to prerequisite extensions.** A3.5.3 supplies the fixed-point calculation, N3.1.1 the residue lists, N3.2.4 the generator test, N3.6.2 the divisor restrictions from the unit-fraction case and C3.10.2 the variance definitions. A3.3 restates the factor meaning of multiplicity. Supply polynomial continuity where used and geometric decay where needed. Section lines marked **Builds on** list required inputs. A second-pass section may depend on core work. Core work may not depend on it.

## Acceptance before marking a chapter complete

Use the existing [authoring standard](../AUTHORING-STANDARD.md) and [four evidence columns](G3-PILOTS.md#reading-the-work). Carry the following decisions into each authoring packet.

1. **Find the strongest prior solution.** Name the earlier lesson and check a Review or Challenge for hidden overlap. Record the earliest sufficient tools, including a shorter correct alternative. Give that solution full credit. If it bypasses the proposed mathematics, add another assessment.
2. **Budget a discovery and a proof.** Pose the obstacle before naming the representation. State the new claim precisely, derive it, test a direct case and change one hypothesis. Include a false converse, boundary or apparent exception with a reason it succeeds or fails.
3. **Remove the cue.** Move from direct Practice to an uncued choice, then interleave with earlier chapters in Review. Include an unfamiliar Challenge requiring an intermediate result. Keep headings, diagrams, answer formats and hints from disclosing the first move. Compare two viable starts by actual cost and lost information. Include a case where the earlier method wins.
4. **Test transfer.** Reserve a changed problem for later. Record first choice, derivation, validity and delayed transfer separately. A valid exact answer cannot compensate for a supplied first step in an independence assessment. A clever start cannot compensate for a missing existence proof. Timed work follows successful untimed comparison.
5. **Verify before release.** Independently solve every placed item, check the stated conditions and answer format, small cases, keys and figures, and follow the existing problem revision procedure on a discrepancy. Apply the chapter and volume passes in §15. Mark author predictions, live learner observations and computational checks separately.

**Reproducible design checks.** Run `python3 tools/old/check-volume-iii.py` and the separate `python3 tools/old/check-g3-architecture.py`. The first checks the 172 A3/N3/C3 section headings and prerequisite order, exercises constructed cases and compares 45 distinct archive answers. One recurrence is shared between A3 and N3. The tests use exact arithmetic or enumeration for finite examples. They cannot establish the general proofs, lesson pacing or unaided student transfer. The linked tests are editorial material, with no new workbook placements, ratings or chapter approvals.
