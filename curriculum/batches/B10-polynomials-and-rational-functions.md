<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 10

# Production batch 10: Algebra II, polynomials and rational functions (A2.13–A2.14)

The fourth batch of Algebra II (`DEVELOPMENT-PLAN.md`, Phase 4). Batches 7–9 built functions, sequences and the principal inequalities. This batch returns to the polynomial, now of any degree: what its coefficients say about its roots, how it is determined, how it factors (A2.13), and what happens when one polynomial is divided by another (A2.14). Both chapters feed the other Volume II books: A2.13 comes before N2.5 (factorizations of $a^n-b^n$ and their divisibility) and A2.14 before C2.7 (partial fractions of generating functions). Volume III's A3.3 (written) is the strategic sequel to A2.13 and cites it by section. The standard is AUTHORING-STANDARD.md, §12–§15, with Geometry II as the model volume and Batches 7–9 as the Algebra II precedent. Each chapter is written, verified and committed separately and goes to the open Algebra II PR as it is finished.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.13** Advanced Polynomials and Symmetric Expressions | What can we learn about the roots of a polynomial without finding them, and what determines a polynomial? | Vieta's formulas for degree $n$ from the expanded product of linear factors, with multiplicity and without assuming the roots are real; power sums by Newton's identities, with the correct initial terms; polynomials whose roots are shifts, multiples, reciprocals and squares of given roots, and the zero-root and degree cautions of $x^nP(1/x)$; a polynomial of degree at most $n$ is determined by $n+1$ values (proved by counting roots), the identity principle, and too few values leaving a family; the rational root theorem, $a-b\mid P(a)-P(b)$ for integer coefficients, conjugate radicals; multiplicity, crossing and touching, end behaviour and sign charts, the fundamental theorem of algebra stated; engineered factorizations ($a^n\pm b^n$, Sophie Germain, adding and subtracting a square) and denesting $\sqrt{u\pm2\sqrt v}$ with its branch check. | Global information from roots, values and structure. A3.3 returns to Newton sums, interpolation and root transformations as strategies; A2.20 supplies the complex roots that A2.13.6 counts. |
| **A2.14** Rational Functions, Partial Fractions and Asymptotic Behavior | When one polynomial is divided by another, which form shows what we want: the domain, the graph, or the cancellation in a sum? | Domain, holes, zeros and poles, with the excluded inputs recorded before cancelling; division $P=SQ+R$ and the asymptote $S$ (horizontal, slant, polynomial), which side the graph approaches, sketching without calculus; partial fractions with distinct linear factors (proved to exist, found by covering up a factor), repeated factors and irreducible quadratics; rational equations $P/Q=k$ with excluded values and a degree that drops at exceptional $k$, ranges by discriminant and by AM–GM; telescoping sums and products from partial fractions, at a gap of one and of two. | Choosing factored, divided or partial-fraction form deliberately. C2.7 uses partial fractions on generating functions; A3.7 returns to harder sums. |

## 2. Dividing overlapping material

- **Polynomials in Volume I.** A1.5 owns quadratic Vieta and the discriminant; A1.10 owns polynomial arithmetic, degree, the factor and remainder theorems, division by a linear or quadratic divisor, and two-variable symmetric expressions ($x+y$, $xy$, $x+\frac1x$). A2.13 cites them and places problems that need degree three or more, three or more variables, or a structural argument; a problem solved by one remainder-theorem evaluation or by $x^2+y^2=(x+y)^2-2xy$ stays with Volume I.
- **Factoring in Volume I.** A1.1.3 owns common factors, difference of squares, and the sum and difference of cubes as identities. A2.13.7 owns factorizations that must be engineered: $a^n-b^n$ for general $n$, $a^n+b^n$ for odd $n$, Sophie Germain's identity, adding and subtracting a square, and denesting. Simplifying $\sqrt{x^2}=|x|$ and rationalizing a denominator stay with A1.4 and A1.7.
- **Polynomials in Volume III.** A3.3 (written) owns Newton sums used strategically (with transformed roots and non-symmetric contrasts), discriminants of cubics, Lagrange's interpolation formula and finite differences, remainders modulo a polynomial with repeated or complex roots, functional polynomial identities, minimal polynomials of algebraic numbers, and root location by intermediate values. A2.13 proves Vieta and Newton for degree $n$ and the uniqueness of interpolation, and places direct applications; its packet names any problem it leaves to A3.3. A3.3's dependency table already points the basic transformation case `2005-amc-10b-16` to A2.13.2.
- **Complex numbers.** A2.20 owns complex arithmetic, conjugate complex roots, de Moivre and roots of unity. A2.13 states the fundamental theorem of algebra (A2.13.6) and uses Vieta without assuming roots are real, but places no problem that needs complex arithmetic; conjugates in A2.13.4 are radical conjugates $a\pm b\sqrt c$.
- **Integer divisibility.** N2.5 owns valuations and divisibility of expressions such as $a^n-b^n$; A2.13.7 proves the factorizations and uses them for primality and simple divisibility, citing N1 for the arithmetic. A2.13.4's $a-b\mid P(a)-P(b)$ is the polynomial fact; number-theoretic uses beyond it are N2's.
- **Rational expressions in Volume I.** A1.7 owns algebraic fractions, rational equations with excluded values, and the hyperbola $y=\frac a{x-h}+k$. A2.14 cites them and places problems that need a numerator or denominator of degree two or more, division before graphing, or a parameter.
- **Telescoping.** A1.9.3 owns telescoping when the difference is visible (including $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$); A2.10.1 owns summing a difference given by a formula in $n$. A2.14.6 owns finding the decomposition: several linear factors, a gap of two or more, a quadratic factor that splits as a difference of squares, and telescoping products. Infinite sums use only what A1.9.5 uses. A3.7 owns harder sums (factorial and trigonometric telescoping, double sums).
- **Ranges and bounds.** A2.6.4 owns the discriminant method for quadratics; A2.11 and A2.12 own AM–GM and Cauchy–Schwarz. A2.14.5 applies them to the range of a rational function and cites both.
- **Limits.** A2.22 (deferred) owns limits. A2.14.2 says that $\frac{R(x)}{Q(x)}$ "becomes as small as we like" when $\deg R<\deg Q$, with a bound proved for large $|x|$, and uses no limit notation beyond that.
- **Generating functions.** C2.7 owns generating functions; A2.14.6 may say that C2.7 uses partial fractions there and places no counting problem.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Expanding, factoring, the cube identities | A1.1 | A2.13 throughout |
| Quadratic Vieta, the discriminant | A1.5 | A2.13.1, A2.14.5 |
| Algebraic fractions, rational equations, the hyperbola | A1.7 | A2.14 |
| Telescoping, infinite geometric series | A1.9.3, A1.9.5 | A2.14.6 |
| Degree, division, factor and remainder theorems, two-variable symmetric expressions | A1.10 | A2.13, A2.14.2 |
| Functions, graphs, monotonicity, transformations | A2.1, A2.5 | A2.13.6, A2.14.1–A2.14.2 |
| Quadratics as functions, discriminant inequalities | A2.6 | A2.13.6, A2.14.5 |
| Induction | A2.9.2 | A2.13.1 (Newton), A2.14.6 |
| Recurrences | A2.10 | A2.13.1 (power sums as a recurrence), A2.14.6 |
| AM–GM | A2.11 | A2.14.5 |
| Divisibility, primes | N1 | A2.13.4, A2.13.7 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.13 | 7 | A2.13.6 (second-pass extension) | 22–26 | 12–14 | 6 |
| A2.14 | 6 | — | 18–22 | 12–14 | 6 |

A2.13.3 and A2.13.5 overlap in the specification (both recover a polynomial from values). The chapter keeps them apart: A2.13.3 is determination by values (uniqueness, the identity principle, reconstructing from data), A2.13.5 is $x-a\mid P(x)-P(a)$ and its multivariable form (substituting $x=y$ to find a factor), with root feasibility under integer coefficients.

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not. The archive is rich here: about 190 unplaced Vieta problems, 120 factor-theorem, 60 symmetric-expression, 60 factorization, 40 denesting, 30 rational-root, 30 partial-fraction and 160 telescoping problems.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.13 | S4 | Written 2026-12-06 ([packet](../packets/A2.13.md)): 19 Examples, 8 Checkpoints, 26 Practice, 13 Review, 6 Challenge, 1 figure; 49 values verified. |
| A2.14 | S4 | Written 2026-12-06 ([packet](../packets/A2.14.md)): 13 Examples, 8 Checkpoints, 22 Practice, 12 Review, 6 Challenge, 1 figure; 44 values verified. **Batch 10 is complete.** |
