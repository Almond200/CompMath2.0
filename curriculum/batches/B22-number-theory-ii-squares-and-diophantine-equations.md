<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 22

# Production batch 22: Number Theory II, squares and Diophantine equations (N2.7–N2.9)

The fourth batch of Number Theory II, after Batch 21 (N2.5–N2.6). Batch 21 used square residues to rule equations out. This batch turns to constructing and counting solutions: which numbers are sums and differences of two squares (N2.7), how factoring, bounding and descent finish harder Diophantine equations (N2.8), and how continued fractions find good approximations and the fundamental solution of Pell's equation (N2.9). The batch was started on the owner's go-ahead of 2026-12-13, before the Combinatorics II approval that PLAN.md had listed first.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **N2.7** Sums of Squares and Integer Quadratic Forms | Which numbers are differences or sums of two squares, and in how many ways? | Differences of squares by factor pairs; the product identity; primes $3\pmod4$ in $a^2+b^2$; Fermat's two-squares theorem (optional proof) and the criterion; the count $4\prod(e_i+1)$; rational points on the circle and primitive triples; bounding positive quadratic forms. | Indefinite forms are unbounded: Pell's equation comes in N2.8.3. |
| **N2.8** Advanced Diophantine Equations and Bounds | How do factoring, size bounds and descent combine on equations with no formula? | Reciprocal equations and their counts; the two-coin theorem and remainder classes for more coins; Pell generation by norms, descent for $D=2$, negative Pell by congruence; order, bound and cover; Simon's trick as a reversible transformation; $\frac ax+\frac by=c$ (extension); exponential equations by congruences, factoring and size. | Continued fractions and finding Pell's fundamental solution (N2.9). |
| **N2.9** Rational Approximation, Continued Fractions and Pell Equations | How are especially good fractions found, and how do they give exact integer solutions? | Mediants and Farey neighbors; continued fractions as the Euclidean algorithm; the convergent recurrences and determinant; alternating error bounds; best approximation and Legendre quoted; the period theorem for Pell's equation quoted; triangular squares, consecutive legs and near-integer powers. | Residues again: periodic decimals (N2.10). |

## 2. Dividing overlapping material

- **Sums of two squares.** N2.6 owns square residues as obstructions; N2.7 owns which numbers are sums of two squares and the count. A problem whose main step is $p\equiv3\pmod4$ dividing both squares goes to N2.7.
- **Pythagorean triples.** G1.4 owns the theorem and the common triples; N2.7.4 owns the parametrization and problems that need it (a given leg or hypotenuse, primitive conditions).
- **Factoring equations.** N1.8 owns $xy+ax+by=c$ (Simon's trick). N2.7.1 owns $x^2-y^2=n$; N2.8 owns factoring of higher degree and mixed equations.
- **Pell's equation.** N2.8.3 introduces it and generates solutions by multiplying $x+y\sqrt D$; N2.9.4 finds the fundamental solution with continued fractions. N2.7.5 only shows that an indefinite form is not bounded.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Prime factorization, divisor count | N1.2, N1.4 | N2.7.1, N2.7.3 |
| Squares modulo $4$, $8$; $-1$ a residue exactly for $p\equiv1\pmod4$ | N2.6.1, N2.6.3 | N2.7.2, N2.7.3 |
| Pythagorean theorem | G1.4 | N2.7.4 |
| Valuations, descent | N2.5, N2.6.5 | N2.8 |
| Euclidean algorithm, Bézout | N1.3, N1.8 | N2.9.2 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| N2.7 | 5 | Optional proof of Fermat's two-squares theorem (N2.7.3) | 18 | 10 | 7 |
| N2.8 | 7 | 1 second-pass extension | 20–24 | 10–12 | 6–7 |
| N2.9 | 5 | Best approximation and Legendre's theorem quoted as an extension paragraph (N2.9.3) | 15–18 | 10 | 6 |

Problems with a visual element get a figure (the owner's rule of 2026-12-12): lattice points on circles, ellipses and right-triangle configurations in N2.7; the floor and box problems in N2.8; the triangles of N2.9.5 and its Challenge Problems.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| N2.7 | S4 | Written and verified 2026-12-13 ([packet](../packets/N2.7.md)): 11 Examples, 6 Checkpoints, 18 Practice, 10 Review, 7 Challenge, 6 figures, 41 values verified. |
| N2.8 | S4 | Written and verified 2026-12-13 ([packet](../packets/N2.8.md)); 25 Practice, one above the planned range, because N2.8.5 and N2.8.7 each needed five to cover their checks. |
| N2.9 | S4 | Written and verified 2026-12-13 ([packet](../packets/N2.9.md)): 13 Examples, 6 Checkpoints, 16 Practice, 10 Review, 6 Challenge, 5 figures, 51 values verified. |
