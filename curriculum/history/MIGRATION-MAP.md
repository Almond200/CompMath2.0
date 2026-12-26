<!-- nav --> [Curriculum](../README.md) · Old-to-new mapping

# Old-to-new mapping (skeleton)

**History only (2026-12-23).** The books are live in the app, the thirteen old textbooks are in `archive/old-textbooks/`, and `#/preview` no longer exists. How the app uses the books now is in CONVENTIONS.md §14. The paths and routes below are the ones of their time.

Roadmap Stage 4 maps every existing teaching page to one of: **reuse**, **split**, **merge**, **rewrite**, **reference-only** or **retire**, with its destination IDs in the new curriculum. This skeleton lists the 103 live teaching chapters (595 teaching pages, counted from `js/data/learn/shelf.js` on 2026-11-27) with no decision yet. The 13 End-of-book Notes chapters (52 sections) are generated reference material and are not mapped. Decide at the chapter level first, then refine page by page. Never change a live URL until its mapping is reviewed and a redirect is tested (TECHNICAL-CHANGES.md, T3).

Decision values: `unmapped` (default), `reuse`, `split`, `merge`, `rewrite`, `reference-only`, `retire`.

## AMC Algebra (`amc-algebra`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| L1 | Expressions and exponents | Core | 6 | unmapped | | |
| L2 | Equations and word problems | Core | 7 | unmapped | | |
| L3 | Quadratics | Core | 5 | unmapped | | |
| L4 | Functions, graphs, absolute values and floors | Core | 7 | unmapped | | |
| L5 | Substitutions and symmetric expressions | Core | 4 | unmapped | | |
| L6 | Sequences and series | Core | 6 | unmapped | | |
| L7 | Polynomials | Core | 4 | unmapped | | |
| L8 | Inequalities, extremes and estimates | Core | 7 | unmapped | | |
| L9 | Logarithms and exponential equations | Core | 4 | unmapped | | |
| L10 | Advanced polynomials | Core II | 7 | unmapped | | |
| L11 | Functional equations, recurrences and inequalities | Core II | 6 | unmapped | | |
| L12 | Trigonometry | Core II | 7 | unmapped | | |
| L13 | Complex numbers | Core | 5 | unmapped | | |
| L14 | From the AMC to the AIME: algebra | Core | 5 | unmapped | | |

## AMC Number Theory (`amc-number-theory`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| M1 | Primes, divisibility, gcd and lcm | Core | 6 | unmapped | | |
| M2 | Digits, bases and decimals | Core | 7 | unmapped | | |
| M3 | Divisors and factorials | Core | 6 | unmapped | | |
| M4 | Remainders | Core | 7 | unmapped | | |
| M5 | Integer equations | Core | 7 | unmapped | | |
| M6 | Advanced number theory | Core II | 6 | unmapped | | |
| M7 | From the AMC to the AIME: number theory | Core | 5 | unmapped | | |

## AMC Counting & Probability (`amc-counting`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| R1 | Counting from scratch | Core | 6 | unmapped | | |
| R2 | Probability from scratch | Core | 5 | unmapped | | |
| R3 | Arrangements | Core | 6 | unmapped | | |
| R4 | Distributions and binomial coefficients | Core | 6 | unmapped | | |
| R5 | Recursion, paths and processes | Core | 6 | unmapped | | |
| R6 | Probability tools | Core | 6 | unmapped | | |
| R7 | Sets, graphs and logic | Core | 8 | unmapped | | |
| R8 | Advanced counting | Core II | 5 | unmapped | | |
| R9 | Advanced probability | Core II | 5 | unmapped | | |
| R10 | From the AMC to the AIME: counting and probability | Core | 5 | unmapped | | |

## AMC Geometry (`amc-geometry`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| S1 | Angles, triangles and area | Core | 6 | unmapped | | |
| S2 | Quadrilaterals, circles and coordinates: the basics | Core | 6 | unmapped | | |
| S3 | Similar triangles and area ratios | Core | 6 | unmapped | | |
| S4 | Right, equilateral and general triangles | Core | 7 | unmapped | | |
| S5 | Circles | Core | 7 | unmapped | | |
| S6 | Polygons and counting in figures | Core | 5 | unmapped | | |
| S7 | Coordinates and transformations | Core | 7 | unmapped | | |
| S8 | Solids | Core | 6 | unmapped | | |
| S9 | Advanced triangles and circles | Core | 7 | unmapped | | |
| S10 | Analytic geometry | Core II | 7 | unmapped | | |
| S11 | Space | Core | 4 | unmapped | | |
| S12 | From the AMC to the AIME: geometry | Core | 5 | unmapped | | |

## AIME Algebra (`aime-algebra`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| A1 | Equations, substitutions and systems | Core | 7 | unmapped | | |
| A2 | Polynomials and root expressions | Core | 7 | unmapped | | |
| A3 | Sequences, recurrences and sums | Core | 7 | unmapped | | |
| A4 | Functions, logs and exponentials | Core | 7 | unmapped | | |
| A5 | Inequalities and bounds | Core | 7 | unmapped | | |
| A6 | Complex numbers and roots of unity | Core II | 6 | unmapped | | |
| A7 | Trigonometric algebra | Core II | 6 | unmapped | | |
| A8 | Algebraic structure and synthesis | Core II | 6 | unmapped | | |
| A9 | Algebra extensions | Extension | 6 | unmapped | | |

## AIME Number Theory (`aime-number-theory`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| N1 | Prime factorization and divisors | Core | 7 | unmapped | | |
| N2 | Linear congruences and CRT | Core | 7 | unmapped | | |
| N3 | Cycles, exponentiation and order | Core | 7 | unmapped | | |
| N4 | Valuations and factorial divisibility | Core II | 7 | unmapped | | |
| N5 | Diophantine equations and constraints | Core | 7 | unmapped | | |
| N6 | Bases, digits and decimals | Core | 7 | unmapped | | |
| N7 | Residue patterns and special constraints | Core II | 6 | unmapped | | |
| N8 | Number theory extensions | Extension | 6 | unmapped | | |

## AIME Geometry (`aime-geometry`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| G1 | Triangle ratios, similarity and area | Core | 7 | unmapped | | |
| G2 | Circles and cyclic figures | Core | 7 | unmapped | | |
| G3 | Trigonometric geometry | Core | 7 | unmapped | | |
| G4 | Coordinate and analytic geometry | Core | 7 | unmapped | | |
| G5 | Triangle centers and special figures | Core II | 7 | unmapped | | |
| G6 | Transformations and vectors | Core II | 6 | unmapped | | |
| G7 | Polygons, regular figures and grids | Core | 7 | unmapped | | |
| G8 | Three-dimensional geometry | Core II | 7 | unmapped | | |
| G9 | Geometry extensions | Extension | 6 | unmapped | | |

## AIME Counting & Probability (`aime-counting`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| C1 | Systematic counting and cases | Core | 7 | unmapped | | |
| C2 | Arrangements and selections | Core | 7 | unmapped | | |
| C3 | Inclusion-exclusion and complements | Core | 6 | unmapped | | |
| C4 | Bijections, symmetry and double counting | Core | 6 | unmapped | | |
| C5 | Recursion, states and processes | Core | 8 | unmapped | | |
| C6 | Probability through counting | Core | 7 | unmapped | | |
| C7 | Expected value and random processes | Core II | 6 | unmapped | | |
| C8 | Graphs, grids and combinatorial structures | Core II | 6 | unmapped | | |
| C9 | Counting and probability extensions | Extension | 6 | unmapped | | |

## Olympiad Proofs (`olympiad-proofs`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| P1 | What a proof is | Core | 4 | unmapped | | |
| P2 | Induction | Core | 4 | unmapped | | |
| P3 | Extremal arguments and descent | Core | 4 | unmapped | | |
| P4 | Existence proofs | Core | 4 | unmapped | | |

## Olympiad Algebra (`olympiad-algebra`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| E1 | Symmetric inequalities | Core | 4 | unmapped | | |
| E2 | The classical inequalities | Core | 4 | unmapped | | |
| E3 | Methods for inequalities | Core | 4 | unmapped | | |
| E4 | Polynomials | Core | 5 | unmapped | | |
| E5 | Functional equations, sums and matrices | Core | 5 | unmapped | | |

## Olympiad Number Theory (`olympiad-number-theory`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| D1 | Quadratic residues | Core | 4 | unmapped | | |
| D2 | Primes, valuations and special numbers | Core | 4 | unmapped | | |
| D3 | Additive number theory | Core | 4 | unmapped | | |
| D4 | Arithmetic functions and approximation | Core | 5 | unmapped | | |

## Olympiad Combinatorics (`olympiad-combinatorics`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| K1 | Advanced enumeration | Core | 4 | unmapped | | |
| K2 | Extremal set theory and Ramsey-type results | Core | 4 | unmapped | | |
| K3 | Graph theory | Core | 4 | unmapped | | |
| K4 | Algebraic, probabilistic and game methods | Core | 5 | unmapped | | |
| K5 | Combinatorial geometry | Core | 4 | unmapped | | |

## Olympiad Geometry (`olympiad-geometry`)

| Live chapter | Title | Level | Pages | Decision | New destination(s) | Notes |
|---|---|---|---:|---|---|---|
| O1 | Methods | Core | 5 | unmapped | | |
| O2 | Triangle theorems | Core | 4 | unmapped | | |
| O3 | Olympiad lemmas | Core | 4 | unmapped | | |
| O4 | Derived triangles and conjugates | Core | 4 | unmapped | | |
| O5 | Centers and lines of the triangle | Core | 4 | unmapped | | |
| O6 | Circles | Core | 5 | unmapped | | |
| O7 | Projective geometry | Core | 5 | unmapped | | |
