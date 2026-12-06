<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 11

# Production batch 11: Algebra II, trigonometry I (A2.15–A2.17)

The fifth batch of Algebra II (`DEVELOPMENT-PLAN.md`, Phase 4). Batches 7–10 built functions, sequences, the principal inequalities and polynomials. This batch builds the trigonometric functions and their identities: the acute-angle ratios (A2.15), the functions of any angle and the addition formulas (A2.16), and the multiple-angle, product and auxiliary-angle identities (A2.17). Geometry II, already written and approved, cites these chapters by section for the triangle laws, polar and parametric curves and rotations: A2.15 for the acute values, A2.16.2 for sine and cosine of any angle, A2.16.4–A2.16.5 for the addition formulas and A2.17.1–A2.17.2 for the double- and half-angle formulas. Those section numbers are kept. The standard is AUTHORING-STANDARD.md, §12–§15, with Geometry II as the model volume and Batches 7–10 as the Algebra II precedent. Each chapter is written, verified and committed separately and goes to the open Algebra II PR as it is finished.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.15** Introduction to Trigonometry | Why does an angle determine the ratios of a right triangle, and what can we compute from them? | The six ratios of an acute angle, well defined by similarity; the special values from the $45$–$45$–$90$ and $30$–$60$–$90$ triangles, and $15^\circ$, $75^\circ$, $18^\circ$ by construction; ranges and monotonicity on $(0^\circ,90^\circ)$, proved from the unit quarter circle; $\sin^2+\cos^2=1$, $1+\tan^2=\sec^2$ and the cofunction relations; solving right triangles, including figures that become right triangles after an altitude; heights and distances. | Exact right-triangle trigonometry. A2.16 extends the functions to every angle. |
| **A2.16** Trigonometric Identities I | How do sine and cosine extend to every angle, and how do they behave under a sum of angles? | Angles as rotations, radians, coterminal angles; sine and cosine as unit-circle coordinates, signs by quadrant; the same-angle identities and the reduction formulas, derived from the symmetries of the circle (and tied to A2.5's parity and period); the addition and subtraction formulas for sine, cosine and tangent, proved (cosine of a difference from the distance between two points on the circle); combining $a\sin x+b\cos x$ when the coefficients are special; systems in two angles by squaring and adding; an extension on trigonometric bounds in a triangle. | The addition formulas, used forwards and backwards. A2.17 derives everything else from them. |
| **A2.17** Trigonometric Identities II | What follows from the addition formulas when the angles are equal, halved, tripled, added or multiplied? | Double-, half- and triple-angle formulas with the sign of a half-angle chosen by quadrant; power reduction; product-to-sum and sum-to-product; the auxiliary angle $a\sin x+b\cos x=R\sin(x+\varphi)$ and the extrema $\pm R$; triple angles and cubic equations ($\cos20^\circ$ as a root); sums that telescope after multiplying by $2\sin\frac d2$, and products that collapse by repeated doubling. | A complete identity toolkit. A2.18 studies the graphs and A2.19 the equations; A3.8 uses the identities when they are hidden. |

## 2. Dividing overlapping material

- **Right triangles in Geometry I.** G1.4.4 previews the acute ratios as similarity invariants and the special triangles. A2.15 owns the ratios as a system (all six, their ranges, monotonicity, identities, exact values beyond $30^\circ$, $45^\circ$, $60^\circ$) and solving right triangles with ratios. A problem that needs only a $30$–$60$–$90$ or $45$–$45$–$90$ triangle, with no ratio, stays with G1.4.
- **The triangle laws.** G2.7 (written) owns the law of sines, the law of cosines, the sine area formula and trigonometric triangle geometry; A2.15.5 solves only right triangles, with auxiliary altitudes. A2.16.8 and A2.17 may place identities in the angles of a triangle ($A+B+C=\pi$) when the work is algebraic and no side lengths are involved.
- **Parity and periodicity.** A2.5 (written) owns odd, even and periodic functions and placed no trigonometric problem. A2.16.3 derives the reduction formulas and cites A2.5 for the language; periodic sums such as $\sum\sin\frac{n\pi}4$ are placed here.
- **Graphs, equations and inverse functions.** A2.18 owns graphs, amplitude and phase, graphical solutions, optimization on restricted domains and modeling; A2.19 owns the inverse functions and complete solution sets of equations. A2.16–A2.17 place problems whose question is a value, an identity, or an extremum over all real arguments; an equation is placed only when it reduces to one special value in a stated range. Problems that count solutions in an interval, or need $\arcsin$, wait for A2.18–A2.19.
- **Complex numbers.** A2.20 owns de Moivre's formula and roots of unity. A2.16–A2.17 prove everything with real methods and place no problem that needs complex numbers (for instance, sums like $\sum\cos\frac{2\pi k}{n}$ by roots of unity).
- **Advanced trigonometric algebra and sums.** A3.8 owns concealed identities, the tangent half-angle substitution as a strategy, multiple frequencies with branch control, and products of evenly spaced angles such as $\prod\sin\frac{k\pi}n$. A3.7 owns harder trigonometric telescoping. A2.17.7 owns the two standard devices: multiplying an equally spaced sum by $2\sin\frac d2$, and collapsing $\prod\cos2^kx$ by repeated doubling, with cotangent differences such as $\cot x-\cot2x=\csc2x$.
- **Inequalities.** A2.11 and A2.12 own AM–GM and Cauchy–Schwarz; A2.17.6 cites them where a bound is algebraic, and owns the bound $|a\sin x+b\cos x|\le\sqrt{a^2+b^2}$ with its equality case.
- **Acute or any angle.** A2.15 knows only acute angles (and the endpoint values at $0^\circ$ and $90^\circ$). It places a problem only when its angles are acute in the statement or the figure, or are angles of a right triangle; an identity stated for a real $x$, even one whose algebra uses only $\sin^2x+\cos^2x=1$, is placed in A2.16.3. Problems that need $\tan(\alpha\pm\beta)$ or a double angle wait for A2.16–A2.17 even when the angles are acute; A2.15 reaches $15^\circ$, $22.5^\circ$ and $7.5^\circ$ by the halving construction instead.
- **Calculus.** No limit or derivative is used; $\frac{\sin x}x$ near $0$ is A2.22's.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Similar triangles, the Pythagorean theorem, special right triangles | G1.3, G1.4 | A2.15 |
| Inscribed angles, the unit circle, arc length | G1.7 | A2.16.1–A2.16.2 |
| Distance formula, rotation about the origin | G1.8 | A2.16.5 |
| Functions, inverse functions, odd, even and periodic functions | A2.1, A2.5, A2.8 | A2.16 |
| Quadratics, discriminants | A1.5, A2.6 | A2.15.4, A2.16.8, A2.17 |
| Polynomials, Vieta for a cubic | A2.13 | A2.17.3 |
| Telescoping | A1.9.3, A2.14.6 | A2.17.7 |
| AM–GM, Cauchy–Schwarz | A2.11, A2.12 | A2.16.9, A2.17.6 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.15 | 6 | — | 18–22 | 12–14 | 6 |
| A2.16 | 9 | A2.16.9 (extension) | 24–28 | 12–14 | 6 |
| A2.17 | 7 | — | 24–28 | 12–14 | 6 |

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not. The archive has about 370 unplaced problems with a trigonometric function in the statement, and among the cards about 90 unplaced `angle-addition`, 90 `double-angle`, 70 `pythagorean-identities`, 35 `product-sum`, 30 `reduction-identities`, 25 `half-angle`, 20 `triple-angle` and 15 `common-angle-values` problems. Many trigonometric problems are geometric and were placed in Geometry II; right-triangle problems with a ratio in the statement are fewer, so A2.15 will use some problems of our own.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.15 | S4 | Written 2026-12-06 ([packet](../packets/A2.15.md)): 12 Examples, 7 Checkpoints, 22 Practice, 12 Review, 6 Challenge, 5 figures; 43 values verified. |
| A2.16 | S4 | Written 2026-12-06 ([packet](../packets/A2.16.md)): 20 Examples, 10 Checkpoints, 28 Practice, 14 Review, 6 Challenge, 5 figures; 54 values verified. |
| A2.17 | S4 | Written 2026-12-06 ([packet](../packets/A2.17.md)): 20 Examples, 8 Checkpoints, 28 Practice, 13 Review, 6 Challenge, 3 figures; 51 values verified. |

Batch 11 is complete (2026-12-06). Batch 12 (A2.18–A2.21) is next.
