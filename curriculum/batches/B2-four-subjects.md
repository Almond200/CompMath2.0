<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 2

# Production batch 2: one chapter in each subject (A2.8, C2.5, N2.1, A3.3)

Authorized by the owner on 2026-11-28, after batch 1's review fixes. **Purpose:** show that the authoring approach works in all four subjects and at advanced difficulty. The four chapters are written in this order, each verified, previewed and committed before the next. They stay in preview mode, and the batch stops for review after A3.3.

The standard (AUTHORING-STANDARD.md) applies in full, but the geometry chapters' shape is **not** copied. Each chapter's exposition, figures, examples and practice follow from how its subject is actually done.

## 1. How each subject changes the chapter

| | A2.8 Composite and Inverse Functions | C2.5 Counting with Recurrence Relations | N2.1 Modular Inverses and CRT | A3.3 Advanced Polynomial Structure |
|---|---|---|---|---|
| **Main object** | a function as a rule with a domain | a family of counts indexed by size | a residue class, an arithmetic progression | a polynomial known only through structure |
| **Explanation** | function machines, domain bookkeeping, graphs reflected in $y=x$ | the recurrence argument: a disjoint, reversible case split on the first or last piece; state tables | constructive arithmetic: Euclid, back-substitution, sieving progressions | structural argument: degree, roots with multiplicity, values at special points |
| **Figures** | graphs (a function and its inverse, a restricted branch, the horizontal-line test) | boards and tilings, state diagrams, small grids; tables of values in place of most figures | residue tables and number lines of progressions; few drawn figures | graphs only where root location is the point; tables of differences |
| **Checkpoints** | "is this one-to-one?", domain of a composite | small cases computed by hand before the recurrence | "does an inverse exist?", compatibility of two conditions | degree bounds, "is this determined?" |
| **Proof** | short proofs of properties (associativity, injectivity of composites, symmetry of inverse graphs) | bijective justification of each recurrence | Bézout ⇒ inverse; existence and uniqueness in CRT; noncoprime compatibility | Newton's identities, interpolation uniqueness, divisibility by roots |
| **Verification** | exact algebra (sympy) on compositions and inverses; sampled domain checks | brute-force enumeration of every count | exhaustive search over residues | sympy: power sums, interpolation, remainders, root counts |

## 2. Difficulty

A2.8, C2.5 and N2.1 are Volume II chapters (derive the tools, then non-routine problems); A3.3 is Volume III (remove method labels, compare strategies, AIME-level problems, verification of the exact answer). Each chapter's Challenge Problems reach late-AMC/AIME level; A3.3's Practice already does.

## 3. Prerequisites

| Chapter | Needs | Where |
|---|---|---|
| A2.8 | functions, domain and range, graphs | A1.6, A2.1.5–A2.1.6 |
| | exponential and logarithmic functions (as inverse pairs) | A2.2–A2.4 |
| | odd and even functions | A2.5 |
| | quadratics, vertex form | A2.6 |
| C2.5 | first/last-step recursion, lattice paths, states | C1.8 |
| | permutations, inclusion–exclusion (for derangements) | C1.2, C2.2 |
| | solving linear recurrences in closed form | A2.10, **in parallel**: C2.5 iterates recurrences and needs no closed forms; it cites A2.10 for them |
| N2.1 | congruences, cancellation, linear congruences | N1.7 |
| | gcd, lcm, Euclid's algorithm, Bézout | N1.3, N1.8 |
| | prime factorization, $\omega(m)$ | N1.2 |
| A3.3 | Vieta, Newton sums (first look), interpolation (first look), integer roots | A2.13 |
| | complex numbers and roots of unity | A2.20 |
| | rational functions | A2.14 |
| | substitution and systems | A3.1, A3.2 |

A3.3 builds on A2.13 rather than repeating it: A2.13.1 introduced Newton sums and A2.13.3 interpolation from values; A3.3.1 derives the full power-sum recurrence and transformed-root polynomials, and A3.3.3 adds Lagrange's construction and finite differences.

## 4. Shape

| | Sections | Examples | Checkpoints | Practice | Review | Challenge |
|---|---|---|---|---|---|---|
| A2.8 | 4 | about 7 | about 9 | 15–18 | 12–14 | 5–6 |
| C2.5 | 7 (C2.5.7 extension) | about 9 | about 10 | 18–22 | 12–14 | 6 |
| N2.1 | 6 (N2.1.6 second pass) | about 8 | about 9 | 16–20 | 12–14 | 6 |
| A3.3 | 7 (A3.3.7 second pass) | about 9 | about 8 | 18–22 | 12–14 | 6–8 |

## 5. Tooling

The preview route, the chapter lint, the browser check, the candidate finder and the verification framework are already generic by book. Added for this batch: `figlib.curve`, a polyline for function graphs (axes and their labels use the existing `seg` and `tag`); `LearnAnswer.sameExpression` for answers that are expressions (A2.8). Fixed during C2.5: `tools/gates.sh` ran only the geometry figure and verification scripts (`g*.py`); it now runs every chapter's. A wide table no longer widens a phone page (KaTeX's hidden MathML copy escaped the table's scroller; `.cp-table-wrap` is now `position: relative`).

## 6. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.8 | S4 written and verified | 59 items (10 Examples, 8 Checkpoints, 21 Practice, 14 Review, 6 Challenge); 3 graph figures; `verify/a2_08.py` 47 values; expression answers graded by `LearnAnswer.sameExpression` (new) |
| C2.5 | S4 written and verified | 59 items (11 Examples, 9 Checkpoints, 21 Practice, 12 Review, 6 Challenge); 3 figures (first-column split, cube by distance, a path table); `verify/c2_05.py` 47 values, every count by listing the objects; one stored key disputed (2020 Duke 7, not placed) |
| N2.1 | S4 written and verified | 57 items (10 Examples, 9 Checkpoints, 19 Practice, 13 Review, 6 Challenge); 1 figure (two progressions on a time line) and 3 residue tables; `verify/n2_01.py` 46 values by exhaustive search, theorems checked for every modulus up to 60 |
| A3.3 | S4 written and verified | 61 items (12 Examples, 8 Checkpoints, 22 Practice, 13 Review, 6 Challenge); 2 graphs (a double root; lines across a cubic); `verify/a3_03.py` 48 values from the roots themselves or the stated conditions; 2026 AIME II 11 (Phase 1's unverified pilot) recomputed for every $n$ up to 3000 |

**Batch 2 is complete (2026-11-28) and stops here for the owner's review.** No further chapter is started without authorization.
