<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 12

# Production batch 12: Algebra II, trigonometry II, complex numbers and matrices (A2.18–A2.21)

The sixth batch of Algebra II (`DEVELOPMENT-PLAN.md`, Phase 4). Batch 11 built the trigonometric functions and their identities; every question it answered was a value, an identity or an extremum over all angles. This batch turns to the functions as functions and to the two algebraic systems that grow out of rotation: the graphs and the complete solution of equations (A2.18), the inverse functions and the angle recovered from a ratio (A2.19), the complex numbers, whose multiplication is rotation and scaling (A2.20), and the matrices, which make linear rules, rotations and recurrence steps into objects that compose (A2.21). Written chapters already point here: A2.10 leaves complex characteristic roots to A2.20, A2.13 states the fundamental theorem of algebra and leaves conjugate pairs and roots of unity to A2.20, A2.14 leaves $x^2+1=(x-i)(x+i)$ to A2.20, Geometry II's G2.7 cites A2.19.1 for the acute value of $\arcsin$, and G2.11 contrasts polar coordinates with A2.20's polar form. Those promises are kept. The standard is AUTHORING-STANDARD.md, §12–§15, with Geometry II as the model volume and Batches 7–11 as the Algebra II precedent. Each chapter is written, verified and committed separately and goes to the open Algebra II PR as it is finished.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.18** Trigonometric Functions, Graphs and Equations | What do the graphs of the trigonometric functions look like, and how many times does a trigonometric equation hold on an interval? | The graphs of sine, cosine and tangent read off the unit circle (zeros, symmetry, monotone pieces, asymptotes); $A\sin(\omega x+\varphi)+C$ with amplitude, period $\frac{2\pi}{|\omega|}$, phase and midline; counting intersections on an interval from the graphs and from periodicity; extrema on a restricted range; the graphs of cotangent, secant and cosecant from reciprocals. | Every trigonometric equation located and counted on an interval. A2.19 names the solutions exactly. |
| **A2.19** Inverse Trigonometric Functions and Trigonometric Equations | Given a value, which angles have it, and how do we name one of them? | The principal branches of $\arcsin$, $\arccos$, $\arctan$ and their graphs; why $\arcsin(\sin x)\ne x$ in general; compositions by a right triangle; $\arcsin x+\arccos x=\frac\pi2$ and the arctangent sum $\arctan a+\arctan b$ with its branch; complete solution families of $\sin x=s$, $\cos x=c$, $\tan x=t$; equations reduced by substitution, factoring and multiple angles, with the zero branch never divided away; angles recovered from slopes and ratios. | The complete solution of trigonometric equations. A2.20 replaces the angle-addition bookkeeping with multiplication. |
| **A2.20** Complex Numbers and Roots of Unity | What number system makes every quadratic solvable, and why does its multiplication rotate the plane? | $a+bi$ with conjugate and modulus; division; the complex plane; polar form, with moduli multiplying and arguments adding (from A2.16's sums); De Moivre's theorem and the $n$th roots of any nonzero number as a regular polygon; roots of unity and $1+\zeta+\dots+\zeta^{n-1}=0$; conjugate pairs for real polynomials (A2.13's promise); $e^{i\theta}$ as notation; trigonometric sums and products recovered by complex methods. | Exact algebra of rotations. A2.21 represents the same rotations by matrices; A3.9 uses complex numbers as a strategy. |
| **A2.21** Matrices, Linear Systems and Linear Transformations | How can a linear rule be written so that applying two rules in turn is a single multiplication? | Matrices as linear maps of the plane, fixed by the images of $(1,0)$ and $(0,1)$; the product as composition, and why $AB\ne BA$; the determinant as signed area scale; the inverse and $2\times2$ systems, singular systems classified; rotation, reflection, scaling and shear matrices; powers as repeated steps (a recurrence, walks on a small graph); optional sections on elimination with rank for three variables and on $3\times3$ determinants. | Small matrices as transformations and recurrence operators. Volume III's A3.9.5 compares them with complex multiplication; C2.11 and C3.5 count walks and states with them. |

## 2. Dividing overlapping material

- **Graphs and equations versus inverse functions.** A2.18 owns graphs, transformations of graphs and the number and location of solutions on an interval, found from the graph and periodicity; it names solutions only by special values or as "the angle in $(0,\frac\pi2)$ with $\tan x=2$". A2.19 owns $\arcsin$, $\arccos$, $\arctan$, principal values, compositions and the general solution families written with them. A problem that counts solutions by comparing two graphs (a line or a logarithm against a sine, $\tan x$ against a line) or by counting periods of one function goes to A2.18. A problem that needs the solution families ($\sin u=\sin v$ exactly when $u=v+2k\pi$ or $u=\pi-v+2k\pi$), even to count, goes to A2.19.3–A2.19.4, and so does one whose answer or statement contains an inverse function.
- **Extrema.** A2.17.6 owns $|a\sin x+b\cos x|\le\sqrt{a^2+b^2}$ and quadratic forms over all angles. A2.18.4 owns extrema on a restricted range and of expressions whose frequencies differ (where the auxiliary angle alone does not apply).
- **Triangles.** G2.7 (written) owns the law of sines, the ambiguous SSA case and the triangle laws; A2.19.5 recovers angles from ratios, slopes and vectors and cites G2.7.6 for the ambiguous case rather than reteaching it.
- **Polar coordinates and rotations in Geometry II.** G2.11 (written) owns polar coordinates and polar graphs; G2.12 owns rotations as geometric maps and their composition; G2.13 owns vectors and the dot product. A2.20.2 owns the polar form of a complex number and multiplication as rotation; A2.21.4 owns rotation and reflection matrices. Problems that are synthetic geometry with a rotation stay in G2.12; problems whose question is algebraic (a power, a product, a matrix) come here.
- **Complex numbers in Algebra I and Volume III.** A1.5.7 previews $i$ for a negative discriminant. A2.20 builds the system: arithmetic, the plane, polar form, De Moivre, roots, roots of unity, conjugate pairs. A3.9 owns complex numbers as a strategy: roots-of-unity filters, products of distances from a vertex of a regular polygon (when they need $\frac{x^n-1}{x-1}$ evaluated at $1$ as a technique), loci $|z-a|=|z-b|$ in harder problems, and complex geometry. A2.20.4 proves $1+\zeta+\dots+\zeta^{n-1}=0$, factors $x^n-1$ and evaluates sums and products over all $n$th roots; filters are A3.9.3's.
- **Trigonometric sums.** A2.17.7 sums $\sum\sin(a+kd)$ by $2\sin\frac d2$; A2.20.4 rederives such sums as the real part of a geometric series and places problems that need roots of unity (such as $\sum_k\cos\frac{2\pi k}n$ or $\prod\sin\frac{k\pi}n$ for a small $n$). A3.8 keeps $\prod\sin\frac{k\pi}n$ for general $n$ as a technique.
- **Polynomials.** A2.13 owns Vieta, Newton sums and the fundamental theorem (stated). A2.20.1 proves that nonreal roots of a real polynomial come in conjugate pairs and places problems that need it; A3.3 and A3.9.1 own their strategic use.
- **Recurrences and counting.** A2.10 owns linear recurrences, including the characteristic method; A2.20 shows complex characteristic roots as one Example. A2.21.5 writes a recurrence as a matrix power and counts walks on a graph of at most four vertices with $A^k$; C2.11 owns adjacency matrices as a counting tool and C3.5 transfer matrices.
- **Systems of equations.** A1.2 solves linear systems by substitution and elimination. A2.21.3 owns $2\times2$ systems through the inverse and the determinant (including parameter values for which a system has no solution or infinitely many), and the optional A2.21.6 three-variable systems with rank; A3.2 owns advanced systems.
- **Calculus.** No limit or derivative is used. Graphs are justified from the unit circle, monotone pieces and periodicity; $\frac{\sin x}x$ near $0$ is A2.22's (deferred).

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Functions, graphs, transformations of graphs, inverse functions | A2.1, A2.5, A2.8 | A2.18, A2.19 |
| The functions of any angle, reduction, addition formulas | A2.16 | A2.18–A2.21 |
| Double angles, the auxiliary angle, spaced sums | A2.17 | A2.18.4, A2.19.4, A2.20.4 |
| Quadratics, polynomials, Vieta, the fundamental theorem (stated) | A1.5, A2.6, A2.13 | A2.20 |
| Geometric series, linear recurrences | A1.9, A2.10 | A2.20.4, A2.21.5 |
| Coordinates, rotations, vectors | G1.8, G2.12, G2.13 | A2.20.2, A2.21 |
| The law of sines, the ambiguous case | G2.7 | A2.19.5 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.18 | 6 | — | 22–26 | 12–14 | 6 |
| A2.19 | 5 | — | 20–24 | 12–14 | 6 |
| A2.20 | 5 | — | 22–26 | 12–14 | 6 |
| A2.21 | 7 | A2.21.6–A2.21.7 (second-pass extensions) | 20–24 | 12–14 | 5–6 |

Volume II's level (§12): AMC 10/12 to AIME. The archive has about 110 unplaced problems citing `complex-basics`, 130 `roots-of-unity` and 40 `de-moivre`, so A2.20 has a wide choice; A2.16's and A2.17's packets set aside about 30 problems that count solutions or need inverse functions for A2.18–A2.19 (§5, "Considered and not placed"), and `inverse-trig-identities` and `arctan-telescoping` add about 20. Matrices are rare in the contests the archive holds (about 30 problems cite a matrix or determinant card), so A2.21 will use more problems of our own, with the archive's matrix, determinant and walk-counting problems where they exist.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.18 | S4 | Written and verified 2026-12-06 ([packet](../packets/A2.18.md)): 12 Examples, 7 Checkpoints, 23 Practice, 13 Review, 6 Challenge, 6 figures. |
| A2.19 | S4 | Written and verified 2026-12-06 ([packet](../packets/A2.19.md)): 16 Examples, 6 Checkpoints, 23 Practice, 12 Review, 6 Challenge, 5 figures. The 2020 Columbus 39 key is corrected to (d) on the way. |
| A2.20 | S4 | Written and verified 2026-12-11 ([packet](../packets/A2.20.md)): 22 Examples, 6 Checkpoints, 28 Practice, 13 Review, 6 Challenge, 4 figures. The 2012 CHMMC Fall Individual 6 key is corrected to 1027 on the way (the official answer, 21, counts only the odd squares). |
| A2.21 | S4 | Written and verified 2026-12-11 ([packet](../packets/A2.21.md)): 19 Examples, 8 Checkpoints, 26 Practice, 14 Review, 5 Challenge, 4 figures, 50 values verified. Batch 12 is complete. |
