<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 14

# Production batch 14: Combinatorics & Probability II, counting I (C2.1–C2.4)

The first batch of Combinatorics & Probability II, the volume after Algebra II (owner, 2026-12-11: finish Algebra II, scan the documentation, then Combinatorics & Probability II, then Number Theory II; DEVELOPMENT-PLAN, Phase 4). The standard is AUTHORING-STANDARD.md, with §12 (competition purpose), §13 (instructional development), §14 (hints) and §15 (the model volume). Each chapter is written, verified and committed separately and goes to the open PR as it is finished.

**The volume's batches.** Combinatorics & Probability II has 12 chapters and 73 sections; C2.5 is written (pilot, 2026-11-28).

**Plan change, 2026-12-12 (owner; CR-10 in REVIEW-NOTES §4).** The owner asked for an explicit lesson on dynamic programming on a grid, built the usual way (the binomial count of lattice paths, then a blocked square or an odd move that breaks the formula, so that the student discovers that each point's count is the sum of the counts at the points leading into it), leading into a more rigorous chapter on states and transitions in general. The lesson is C2.5.3, "Dynamic programming on grids and graphs"; the chapter is a new **C2.6 States and Transitions** (six sections), inserted after C2.5. The specification's C2.6–C2.11 become C2.7–C2.12. Later chapters use the method and point back to C2.5.3 and C2.6 instead of teaching it again. The volume needs one more batch, B19; the B15–B18 numbers were already reserved for this volume (Number Theory II begins at B20). Also from 2026-12-12, every chapter's introduction is numbered as section 0 (C2.1.0), a renderer change made on `main`.

| Batch | Chapters | Sections |
|---|---|---:|
| B14 Counting I | C2.1 Enumeration Basics, C2.2 Inclusion and Exclusion, C2.3 Bijections, Double Counting and Binomial Structure, C2.4 Pigeonhole, Extremal Reasoning and Constructive Proof | 23 |
| B15 States | C2.5's chapter pass with the new grid lesson (C2.5.3, rewritten; C2.5.4 reworked to use it), C2.6 States and Transitions | 6 (+7) |
| B16 Counting II | C2.7 Restricted Distributions, Lattice Paths and Catalan Structure, C2.8 Generating Functions | 12 |
| B17 Probability | C2.9 Conditional Probability and Distributions, C2.10 Expectations, Indicators and Random Processes | 12 |
| B18 Graphs and synthesis | C2.11 Graph Theory and Discrete Networks, C2.12 Combinatorial Reasoning and Synthesis | 13 |
| B19 Finishing the volume | Chapter pass, volume pass, technical review, front and back matter with the Combinatorics & Probability II Review, review note (§15.2); [plan](B19-combinatorics-ii-review.md) | |

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **C2.1** Enumeration Basics | When no formula fits, how do we list every case exactly once? | A fixed order (lexicographic listing) that makes a list complete and shows its structure, with increasing digit strings as subsets; tree diagrams for dependent choices, pruning dead branches; counting figures by size, shape and position, or by reducing a picture to its connections; nested casework chosen so that the cases are disjoint and the largest case is counted by formula; digit occurrences counted by position. | Counting what is left after overlaps are removed (C2.2). |
| **C2.2** Inclusion and Exclusion | How do we count a union when the sets overlap? | Two and three sets, proved by counting each element's contributions; "exactly $k$" against "at least one"; the general formula, proved by the alternating sum $\sum(-1)^j\binom mj=0$, with complementary counting of "none"; divisibility counts with $\lfloor N/d\rfloor$ and lcm intersections; Euler's $\varphi$ by inclusion–exclusion over the prime divisors; derangements $D_n=n!\sum(-1)^k/k!$ and restricted permutations. | Counting by matching one set with another (C2.3). |
| **C2.3** Bijections and Double Counting | When is one set easier to count through another? | Bijections with both maps shown (subsets and increasing strings, selections without neighbours and gaps); counting incidences two ways (degree sums, committees); Vandermonde's identity and convolutions; symmetry classes and why some orbits are small (rotations of short strings, preparing Burnside in C3); marking a member ($\sum k\binom nk=n2^{n-1}$); permutation cycles, order as the lcm of cycle lengths, counting by cycle type, involutions. | Arguments that prove something must exist (C2.4). |
| **C2.4** Pigeonhole and Extremal Reasoning | How do we prove that a configuration must exist, or cannot? | Pigeonhole and $\lceil N/k\rceil$, with the boxes designed (remainders, intervals, regions) and the threshold shown sharp; partial sums and zero-sum blocks; the extremal principle (largest, smallest, closest) and minimal counterexamples; invariants against monovariants (parity, colourings, a decreasing quantity); constructions and sharpness; "the most possible" answered by a bound and a matching example. | Counting by building objects step by step (C2.5, written). |

## 2. Dividing overlapping material

- **Volume I.** C1.1.2 (systematic enumeration), C1.2 (permutations, combinations), C1.3.1 (gaps), C1.3.3 (stars and bars) and C1.3.4 (complements and two-set overlaps) are assumed, cited by ID, not re-taught. C2.1 adds lexicographic order, pruned trees, figure counting and nested casework at Volume II difficulty.
- **Two-set counting.** A1 and A2.1.4 (Venn regions) have it; C2.2.1 recalls it in one line and proves it by contributions, the proof that generalizes.
- **The totient.** C2.2.5 owns the formula $\varphi(n)=n\prod(1-1/p)$ as an inclusion–exclusion count. N2.4 owns multiplicativity, Euler's theorem and the arithmetic-function view; C2.2.5 points to it.
- **Derangements.** C2.2.6 owns the inclusion–exclusion formula; C2.5.6 (written) owns the recurrences and cites C2.2.
- **Double counting and identities.** C1.4.4–C1.4.7 introduce double counting, the binomial theorem, Pascal and hockey stick. C2.3 owns Vandermonde, marking ($k\binom nk=n\binom{n-1}{k-1}$), and the incidence count as a method; C2.8.5 owns identities by generating functions.
- **Symmetry.** C2.3.4 counts orbits by explicit casework only; Burnside's lemma is C3's. Circular arrangements are C1.3.2's.
- **Permutation cycles.** C2.3.6 owns cycle decomposition and order; A2.8 (written) owns composition and inverses of functions, and N2.2 owns orders modulo $n$. C2.3.6 cites A2.8.
- **Pigeonhole and invariants.** C2.4 owns them in the core; C2.12.1–C2.12.2 revisit them in mixed problems and must not re-teach them. Graph language in C2.4.3 (a longest path) is kept to what a sentence defines; graphs are C2.11's.
- **Grading.** Existence and impossibility results are proof problems with written solutions; a typed answer is always a real number (AUTHORING-STANDARD §11).

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Multiplication and addition principles, permutations, combinations, gaps, stars and bars, complements | C1.1–C1.3 | All |
| Binomial coefficients, Pascal, the binomial theorem, double counting (introduction) | C1.4 | C2.2.3, C2.3 |
| Sets, unions, intersections, mappings, one-to-one and onto | A2.1 | C2.2, C2.3.1 |
| Composition and inverses of functions | A2.8 | C2.3.6 |
| Divisibility, primes, gcd and lcm, floor | N1 | C2.2.4–C2.2.5, C2.4.2 |
| Residues modulo $m$ | N1 | C2.4.1–C2.4.2 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| C2.1 | 5 | — | 18–22 | 12–14 | 5–6 |
| C2.2 | 6 | — | 18–22 | 12–14 | 6 |
| C2.3 | 6 | — | 18–22 | 12–14 | 6 |
| C2.4 | 6 | — | 16–20 (several proofs) | 12–14 | 5–6 |

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| C2.1 | S4 | Written and verified ([packet](../packets/C2.1.md)). |
| C2.2 | S4 | Written and verified ([packet](../packets/C2.2.md)). |
| C2.3 | S4 | Written and verified ([packet](../packets/C2.3.md)). |
| C2.4 | S4 | Written and verified ([packet](../packets/C2.4.md)), 2026-12-12. Batch 14 is complete. |
| C2.5 | S4 | Revised for CR-10 in Batch 15 ([packet](../packets/C2.5.md)): C2.5.3 is the grid lesson. |
| C2.6 | S4 | Written and verified ([packet](../packets/C2.6.md)), 2026-12-12. Batch 15 is complete; Batch 16 (C2.7 and C2.8) is next. |
| C2.7 | S4 | Written and verified ([packet](../packets/C2.7.md)), 2026-12-12. C2.8 is next, to complete Batch 16. |
| C2.8 | S4 | Written and verified ([packet](../packets/C2.8.md)), 2026-12-12. Batch 16 is complete; Batch 17 (C2.9, C2.10) is next. |
| C2.9 | S4 | Written and verified ([packet](../packets/C2.9.md)), 2026-12-12. C2.10 is next, to complete Batch 17. |
| C2.10 | S4 | Written and verified ([packet](../packets/C2.10.md)), 2026-12-12. Batch 17 is complete; Batch 18 (C2.11, C2.12) is next. |
| C2.11 | S4 | Written and verified ([packet](../packets/C2.11.md)), 2026-12-12. C2.12 is next, to complete Batch 18. |
| C2.12 | S4 | Written and verified ([packet](../packets/C2.12.md)), 2026-12-12. Batch 18 is complete; Batch 19 (the volume's front and back matter, review set and review passes) is next. |
