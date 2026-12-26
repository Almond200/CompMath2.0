# Optional lessons

**Where it stands (2026-12-26): 32 optional sections and 784 main ones, 816 in the app.** The rule for new and changed sections is AUTHORING-STANDARD §3 and §7: a section that is there mostly for one card is optional, unless other sections rely on it. Since the plan below, N3.9.6 (Beatty's theorem) was added as an optional section (2026-12-24).

**Applied 2026-12-23.** The plan below is kept as it was approved on that day, with its counts. What came out differently when every Review and Challenge Problem was read:

- **31 lessons, not 32: A2.21.7 stays main.** G3.6.6, G3.7.2 and G3.11.2 use its 3×3 determinants without having named it. It no longer uses A2.21.6 or G2.14.6, so those two carry the ordinary note, and only C2.10.4 names a section that uses it (C3.10.2; the field `usedBy` in the chapter file).
- **Five more problems moved:** the period modulo 2700 (N3.2 Review, to N3.2.6), the conic with a focus at the pole (G2.11 Review) and the focal chord of a parabola (G2.11 Challenge), both to G2.11.5, the distance in spherical coordinates (G2.11 Review, to G2.11.7), and the trees with two given degrees (C3.8 Review, to C3.8.3).
- **More solutions made independent:** G3.2 Review (2021 SMT Geometry 8), A3.5 Review (2017 BMT Discrete 6, now counted without Cayley's formula), and closing remarks in the Geometry III and Combinatorics & Probability III Reviews.
- **Volume I has no optional lesson,** so its How to Use This Book says that every section is part of the course and what "(Optional)" means in the later volumes.
- `check-chapters.cjs` and `build-summary.cjs` now enforce the rule.

## The idea

Every lesson is part of the course unless it is marked optional. An optional lesson is marked the same way everywhere:

1. **Its title ends in "(Optional)".** The contents page, the page heading, the page menu and search all show it.
2. **A short note stands at the top of the page.**

Nothing else changes. Lessons keep their numbers and their places, and every chapter still ends with the Summary, Review Problems and Challenge Problems. Main lessons get no label.

### The note

> **Optional.** You can skip this section. No other section builds on it or requires it, and the Review and Challenge Problems do not use it.

(The books call a lesson a "section", so the note does too.)

Three optional lessons are used by one other optional lesson. Their note reads:

> **Optional.** You can skip this section. Only Section A2.21.7, which is also optional, uses it, and the Review and Challenge Problems do not.

### Example: how a chapter would look

> **G2.11 Polar Coordinates and Polar Graphs**
> G2.11.1 to G2.11.4
> G2.11.5 Polar conics and focus-based equations **(Optional)**
> G2.11.6 Radial distance, sectors and geometric interpretation
> G2.11.7 Cylindrical and spherical coordinates **(Optional)**
> G2.11.8 Polar metric formulas and exact region reasoning **(Optional)**
> Summary · Review Problems · Challenge Problems

## The rule

A lesson may be marked optional only if:
1. no main lesson builds on it or requires it, in its own book or any other;
2. no Review or Challenge Problem uses it;
3. contest problems rarely need it.

If a later change breaks one of these, the lesson becomes main. A passing mention elsewhere is fine if the reader can ignore it.

## The list

**32 optional lessons and 780 main lessons.**

| Subject | Volume I | Volume II | Volume III |
|---|---|---|---|
| Algebra | 0 | 6 | 3 |
| Geometry | 0 | 6 | 2 |
| Number Theory | 0 | 1 | 1 |
| Combinatorics & Probability | 0 | 3 | 10 |

"Marked" means the lesson is already called optional in some way today. "New" means it is an ordinary lesson today.

### Algebra II

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **A2.1.7** Russell’s paradox **(Optional)** | Marked | A set-theory curiosity with a worked example, one Checkpoint and two Practice Problems. |
| **A2.10.5** Fixed-point methods **(Optional)** | Marked | Linear-fractional recurrences. The usual contest case is one reciprocal substitution. |
| **A2.16.9** Trigonometric inequalities and optimization **(Optional)** | Marked | Bounds in a triangle; the everyday method is in A2.18.4. |
| **A2.18.5** Graph transformations and periodic modeling **(Optional)** | New | Tides, wheels and springs. No contest problem is placed here. |
| **A2.21.6** Gaussian elimination, rank and linear-system classification **(Optional)** | Marked | Row reduction and rank. Ordinary elimination is already in A1.2.6. *Used only by A2.21.7.* |
| **A2.21.7** Determinant computation and change of coordinates **(Optional)** | Marked | 3×3 determinants. |

### Algebra III

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **A3.3.7** Root-location and intersection-count problems **(Optional)** | Marked | Locating roots that cannot be found. |
| **A3.4.7** Symmetric inequalities and equality-driven reduction **(Optional)** | New | Schur's inequality. No problem in the database is tagged with it. |
| **A3.9.5** Complex and matrix methods for repeated transformations **(Optional)** | New | Repeated rules on a cycle, solved with roots of unity. |

### Geometry II

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **G2.9.6** Focal and reflective properties **(Optional)** | Marked | The reflective property of conics. |
| **G2.11.5** Polar conics and focus-based equations **(Optional)** | New | Conics in polar form. |
| **G2.11.7** Cylindrical and spherical coordinates **(Optional)** | Marked | Cylindrical and spherical coordinates. |
| **G2.11.8** Polar metric formulas and exact region reasoning **(Optional)** | Marked | Distances with negative radii, and exact areas of polar regions. |
| **G2.12.6** Geometric constructions as executable reasoning **(Optional)** | Marked | Constructions as intersections of loci. |
| **G2.14.6** Three-dimensional matrices **(Optional)** | Marked | 3×3 matrices as maps of space. *Used only by A2.21.7.* |

### Geometry III

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **G3.1.6** Configuration repair and geometric inequalities **(Optional)** | Marked | The full Fermat-point construction. |
| **G3.2.6** Orthic lengths and perimeter from projections **(Optional)** | New | Side lengths and perimeter of the orthic triangle. |

### Number Theory II

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **N2.8.6** Unit fractions and divisor parameterization **(Optional)** | Marked | Unit fractions with other numerators. |

### Number Theory III

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **N3.2.6** Carmichael periods and efficient nonunit exponent towers **(Optional)** | Marked | The Carmichael exponent. One problem in the database is tagged with it. |

### Combinatorics & Probability II

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **C2.4.2** Partial sums and zero-sum subsequences **(Optional)** | New | Blocks whose sum is divisible by n. No contest problem is placed here. |
| **C2.8.5** Coefficient transformations and binomial identities **(Optional)** | New | A second proof of Vandermonde's identity, which C2.3.3 already proves. |
| **C2.10.4** Variance and dependence **(Optional)** | Marked | Variance and covariance. *Used only by C3.10.2.* |

### Combinatorics & Probability III

| Lesson, with its new title | Today | What it covers |
|---|---|---|
| **C3.1.6** Canonical representatives and row/column constraint grids **(Optional)** | Marked | Sudoku-like grids. |
| **C3.2.4** Rook-polynomial method **(Optional)** | Marked | Rook numbers. |
| **C3.5.6** Residue-state and carrying models across subjects **(Optional)** | Marked | Carries as states. |
| **C3.6.3** Partition identities and product transformations **(Optional)** | New | Identities between partition products. |
| **C3.6.5** Catalan and recursive generating functions **(Optional)** | Marked | The Catalan generating function. |
| **C3.8.3** Trees, spanning structures and Prüfer codes **(Optional)** | New | Prüfer codes. Four problems in the database use Cayley’s formula. |
| **C3.8.6** Tournament feasibility and bracket structure **(Optional)** | New | Which score lists a round robin can have. It has no Practice Problems. |
| **C3.10.2** Variance, covariance and second moments **(Optional)** | New | Variance of dependent sums. |
| **C3.10.7** Expected geometric configurations and random intersections **(Optional)** | Marked | Random chords and regions. It has no Practice Problems. |
| **C3.10.8** Absorbing Markov models and finite-state expected time **(Optional)** | Marked | Expected visits by matrices. It has no Practice Problems. |

Volume I has none: its lessons are foundations or standard AMC topics.

## Changed because of the stricter rule

The last draft let a lesson be optional with a line such as "read before G3.6". The new note promises that nothing builds on the lesson, so these five become main:

| Lesson | What builds on it |
|---|---|
| **G2.9.7** Rotated conics and mixed quadratic terms | G3.6 lists it as needed, and G3.6.1 continues from it. |
| **G2.10.6** Parametric curve families and envelopes | G3.6 lists it as needed, and G3.6.5 studies the same kind of family of lines. |
| **N2.3.5** Residue products and application selection | N3.2 lists it as needed, and N3.2.5 extends its result. |
| **C2.7.6** Ballot paths, reflections and boundary conventions | C3.3 lists it as needed, and C3.3.4 starts from it. |
| **C2.11.6** Walk counting and state transitions | C3.8 lists it as needed, and C3.8.1 goes further with the same walks. |

## Marked optional today, main in this plan

| Lesson | Why |
|---|---|
| **A2.10.7** Convergence of recurrences and stable fixed points | A2.10.8 uses its results. |
| **G2.5.6** Cyclic, tangential and bicentric quadrilaterals | G2.7.8 builds on Brahmagupta's formula. |
| **G2.8.6** Euler line, excenters and radius relations | The owner's decision. Volume III returns to all of it. |
| **G2.14.7** Spatial coordinates, sections of spheres and curved surfaces | Spheres and distance in space are common in contests. |
| **G2.9.7** and **G2.10.6** | The stricter rule, above. |

N2.3.3 (primitive roots) and N3.4.4 (Möbius inversion) have "extension" in their titles, and N3.3.6 (lifting power residues) has it in its text. Main lessons use all three, so they would lose the word.

## What would have to change to make the note true

**Eight problems move into the optional lesson they need:**

| Problem | From | To |
|---|---|---|
| 2023 HMMT February, Algebra and Number Theory 6 | A2.10 Challenge | A2.10.5 |
| 2017 PUMaC Division A, Algebra 8 | A2.10 Challenge | A2.10.5 |
| 2022 AMC 10B 18 | A2.21 Challenge | A2.21.6 |
| The focal chord problem | Geometry II Review | G2.11.5 |
| 2020 PUMaC Division A, Number Theory 7 | N3.2 Challenge | N3.2.6 |
| 2022 PUMaC Division A, Combinatorics 7 | C2.10 Challenge | C2.10.4 |
| Score lists for six players | C3.8 Challenge | C3.8.6 |
| The variance of a die | C3.10 Review | C3.10.2 |

**Two problems stay and need a small edit:** the Vandermonde sum in the C2.8 Review cites C2.3.3 instead of C2.8.5, and the path count in the C3.8 Review drops its second solution, which uses C3.8.3.

**Two "What you need" lists change:** C3.8 stops listing C3.2.4, which none of its lessons names, and C3.10 lists C2.10.4 only for the optional C3.10.2.

**"How to Use This Book" gets one line in every book:** "A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it." This replaces the separate lists, which do not match the pages today.

**Optional passages inside a main lesson** (for example Descartes' relation in G3.3.5) are not lessons, so they are outside this plan.

## Close calls, decided

The owner decided on 2026-12-23 that the five lessons under the stricter rule are main, and that these three stay optional:

| Lesson | The case for main that was weighed |
|---|---|
| **A3.3.7** Root-location and intersection-count problems | Two of its problems are from the AMC 12. |
| **C3.1.6** Canonical representatives and row/column constraint grids | Its Example is 2025 AIME I 10. |
| **N2.8.6** Unit fractions and divisor parameterization | One Example is 1996 AIME 8. |

## How far this was checked

A script searched all 812 lessons, the chapter introductions and every Review and Challenge Problem for links and section numbers. I read the openings of about 180 lessons, not the full text. A lesson that uses an earlier one without naming it could be missed, so each lesson should be read in full before it gets the note.
