<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 9

# Production batch 9: Algebra II, sequences and inequalities (A2.10–A2.12)

The third batch of Algebra II (`DEVELOPMENT-PLAN.md`, Phase 4). Batches 7 and 8 built functions: families, structure, special rules, composition, functional equations and induction. This batch turns to two tools that the rest of the shelf leans on. Recurrences (A2.10) are what C2.5 counts with, and their closed forms are the bridge it marks as optional. AM–GM (A2.11) and Cauchy–Schwarz (A2.12) are the inequalities that Geometry II already cites for its extreme-value problems. The standard is AUTHORING-STANDARD.md, §12–§15, with Geometry II as the model volume and Batches 7 and 8 as the Algebra II precedent. Each chapter is written, verified and committed separately and goes to the open Algebra II PR as it is finished.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.10** Recursive Sequences | A rule tells us how to get the next term. How do we get the hundredth, or the limit, without computing everything in between? | Adding up differences and multiplying up ratios (telescoping, with A1.9.3 cited for sums); $a_{n+1}=pa_n+q$ by shifting to the fixed point; $a_{n+1}=p(n)a_n+q(n)$ by dividing by a product (normalization) or by a well-chosen auxiliary sequence; second-order linear recurrences and the characteristic equation, distinct and repeated roots, proved by checking and by uniqueness from two initial terms; linear-fractional recurrences, where reciprocals or a fixed point turn the sequence arithmetic or geometric; modeling (the Tower of Hanoi, a token passed around a ring) with the base case set first; convergence of $a_{n+1}=pa_n+q$ by $|p|<1$, the trap of solving $L=f(L)$ for a sequence that has no limit, and monotone bounded sequences; nested radicals and continued fractions as recurrences of their truncations. | Each technique is a change of sequence that makes a familiar one appear (constant, arithmetic, geometric). A3.6 returns to higher order, generating functions and nonlinear dynamics. |
| **A2.11** Inequality of Arithmetic and Geometric Means | When a sum is fixed, how large can a product be, and how do we prove it without calculus? | Two-term AM–GM from a square, with its equality case; $n$ terms by doubling and filling in (Cauchy's forward–backward induction), and by smoothing; the chain $HM\le GM\le AM\le RMS$ with proofs and a picture; optimization: arranging a constant sum or a constant product, splitting a term into equal parts, and checking that equality can happen in the domain; proofs: adding several AM–GMs, symmetric sums, Nesbitt's inequality by a substitution. | The chapter that every bound in later books cites. A2.12 adds the second general mechanism. |
| **A2.12** Cauchy–Schwarz, Weighted Means and Optimization | Which inequality fits a given constraint, and how do we know its bound is the true extreme? | Cauchy–Schwarz from a quadratic with no real roots (A2.6.4's discriminant method, returned to as promised) and from Lagrange's identity, with equality for proportional lists; linear expressions on a circle or sphere; the Engel form (Titu's lemma) and reciprocal sums; weighted AM–GM for rational weights by repeating terms, and uneven exponents; the rearrangement inequality and Chebyshev's sum inequality; choosing a bound by what is held constant, with a plausible equality point that violates the domain. | The intermediate inequalities complete. A3.4 returns to weighted bounds, supporting lines and symmetric reductions. |

## 2. Dividing overlapping material

- **Sequences in Volume I.** A1.9 owns arithmetic and geometric sequences and their sums, telescoping sums and finite differences, recursive definitions with cycles found by listing, and infinite geometric series. A2.10 cites them and adds methods for recurrences: A2.10.1 places problems where the difference or ratio of consecutive terms is given by a formula in $n$ and must be summed or multiplied; a sequence whose period is found by listing stays with A1.9.4, and one whose period is derived from the relation was placed in A2.5.6.
- **Iteration and functional equations.** A2.8.2 owns iteration of a function and its cycles; A2.9 owns functional equations, induction, and recursions on integers defined by cases (such as $f(2n)$ and $f(2n+1)$). A2.10.5 places only recurrences $a_{n+1}=f(a_n)$ solved by a transformed sequence or a fixed point, and cites A2.8.2 for iteration.
- **Recursive counting.** C2.5 (written) owns setting up a recurrence from a counting problem (tilings, rings, walks, lattice paths) and computing by a table. A2.10.6 places modeling problems that end in a closed form (the Tower of Hanoi, a quantity that changes by a fixed rule each step) and points to C2.5 for counting; no C2.5 problem is placed again.
- **Limits.** Continuity and limits are A2.22's (deferred). A2.10.7 and A2.10.8 use only what Volume I's infinite geometric series uses: a quantity that shrinks by a fixed factor tends to $0$, and an increasing sequence bounded above has a limit, stated and used without proof (the same footing as A1.9.5). Problems that need calculus, such as $\lim x_n/\sqrt n$, are excluded.
- **Linear recurrences with matrices.** A2.21 owns matrix powers; A2.10.4 solves systems of two first-order recurrences by eliminating one sequence, and leaves the matrix view to A2.21.5.
- **Two-term inequalities before A2.11.** A1.8.4 owns vertex-form bounds; A2.6.4 proved two-term inequalities from a discriminant and promised that A2.12 returns to the method. A2.11.1 cites both and owns AM–GM and its equality case.
- **Inequalities in Volume III.** A3.4 owns choosing equality cases first, tangent-line (supporting) bounds, reduction to two variables and symmetric-inequality strategy, and Schur. A2.11 and A2.12 prove and apply the principal inequalities; their proof problems stay with sums of AM–GMs, Cauchy–Schwarz and rearrangement, and each says when a problem needs A3.4's methods instead.
- **Trigonometric optimization.** Bounds such as $a\sin x+b\cos x\le\sqrt{a^2+b^2}$ are A2.16–A2.17's. A2.12.1 may state the Cauchy–Schwarz form and say that A2.16 returns to it; no trigonometric problem is placed in this batch.
- **Geometry II's citations.** Geometry II cites AM–GM to A2.11 correctly, but cites Cauchy–Schwarz to A2.11 in three places (G2.9's and G2.10's prerequisite lists and the volume's Prerequisites page). Cauchy–Schwarz is A2.12's; the three references are corrected to A2.12 in this batch.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Arithmetic and geometric sequences and sums, telescoping, infinite geometric series | A1.9 | A2.10 throughout |
| Quadratic equations, the discriminant, Vieta | A1.5 | A2.10.4 (characteristic roots), A2.12.1 |
| Square roots and radicals; rationalizing | A1.2, A1.7 | A2.10.8, A2.11 |
| Inequalities, sign analysis, vertex-form bounds | A1.8 | A2.11, A2.12 |
| Functions, iteration, cycles | A2.1, A2.8.2 | A2.10.5, A2.10.7 |
| Exponentials and logarithms | A2.2–A2.4 | A2.10.2 (growth), A2.11.3 |
| Monotonicity | A2.5.1 | A2.10.7, A2.10.8 |
| Quadratics as functions, discriminant inequalities | A2.6 | A2.10.4, A2.12.1 |
| Induction | A2.9.2 | A2.10 (every closed form is proved), A2.11.1 ($n$-term AM–GM) |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.10 | 8 | A2.10.5 (extension), A2.10.7 (second-pass extension) | 20–24 | 12–14 | 6 |
| A2.11 | 4 | — | 15–18 | 12–14 | 6 |
| A2.12 | 5 | — | 16–20 | 12–14 | 6 |

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not. The archive has many recurrence problems (about 150 unplaced, filed under `alg.seq.rec`, plus continued fractions and nested radicals filed elsewhere). It has many AM–GM problems but few that are proofs, so A2.11.4 and A2.12's proof sections use our own proof problems, each written fresh for a role the archive cannot fill, and the packet says which.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.10 | S4 | Written 2026-12-06 ([packet](../packets/A2.10.md)): 17 Examples, 11 Checkpoints, 24 Practice, 14 Review, 6 Challenge, 1 figure; 52 values verified. |
| A2.11 | S4 | Written 2026-12-06 ([packet](../packets/A2.11.md)): 11 Examples, 5 Checkpoints, 18 Practice, 14 Review, 6 Challenge, 1 figure; 38 values verified. |
| A2.12 | S4 | Written 2026-12-06 ([packet](../packets/A2.12.md)): 13 Examples, 6 Checkpoints, 21 Practice, 12 Review, 6 Challenge, 1 figure; 40 values verified. Geometry II's three Cauchy–Schwarz citations corrected to A2.12. **Batch 9 is complete.** |

## 6. A2.10 candidates (noted while planning)

Unplaced archive problems to read first; each is to be solved and checked against §2 before it is placed. Duplicates noted while reading: 2000 Lehigh 34 and 2012 Lehigh 21 are the same continued fraction; 2018 Duke 7 and 2020 Columbus 21 have the same value; the PUMaC A/B pairs are one problem each.

- Differences and products: 2016 Lehigh 15, 2015 CHMMC 6, 2021 UMD 19, 2026 UMD 21, 1985 AIME 1, 2020 Girls in Math at Yale 6.
- First order with constant coefficients: 2011 UMD 17, 2019 AMC 10B 18, 2013 SMT Algebra 2, 2012 CHMMC Fall 9, 2026 Lehigh 8, 2026 AMC 10A 18, 2017 PUMaC A4, 1999 UMD 16, 1999 HMMT February Advanced Topics 2.
- Variable coefficients: 2026 HMMT November Theme 4, 2015 PUMaC A4, 2010 PUMaC B7, 2022 Duke 9, 2024 AMC 12A 21, 2023 HMMT February Algebra and Number Theory 6.
- Second order: 2008 AMC 10B 11, 2012 Utah Junior 15, 2012 Utah Senior 29, 1997 AHSME 14, 2011 SMT General 2, 2011 PUMaC A6, 2017 Lehigh 36, 2007 HMMT February Algebra 7, 1990 AHSME 30, 1990 AIME 15, 2016 HMMT February Algebra 5, 2023 SMT Algebra 7, 1964 AHSME 31.
- Fixed points and linear-fractional: 2019 AMC 10A 15, 2019 Columbus 27, 2022 MBMT Upper Algebra 8, 2023 UMD 22, 2021 Fall AMC 12B 18, 2019 AMC 10B 24, 2022 MMATHS 9.
- Modeling: 2018 CMIMC Computer Science 2, 2023 AMC 12A 20, 2003 AIME II 13, 2026 Lehigh 24.
- Convergence: 2019 Columbus 12, 2016 Utah Senior 26, 2016 Utah Senior 40, 2017 Utah Senior 33, 2016 CHMMC 7, 2022 Lehigh 9.
- Nested radicals and continued fractions: 1951 AHSME 42, 2021 Lehigh 3, 2000 Lehigh 34, 2018 Duke 7, 2013 CHMMC 13, 2012 PUMaC A1, 2025 PUMaC A1, 2022 SMT General 1, 2020 Utah Senior 38, 2017 PUMaC A8.
