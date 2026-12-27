<!-- nav --> [Curriculum](../README.md) · Research-based gap audit, second-pass audit, contest stress test and refinements

*This is the plan of November 2026, kept as it was adopted. Where it differs from [AUTHORING-STANDARD.md](../AUTHORING-STANDARD.md) or from the finished books (138 chapters), those are right.*

## Research-based gap audit

AoPS public curricula provide an external coverage benchmark, not a prescribed order. In particular, its intermediate algebra and precalculus courses cover a broader toolkit than the uploaded 22 lessons alone. The revised CompMath progression deliberately incorporates that breadth in Volume II and reserves Volume III for advanced use.

| **Coverage question**  | **Revised placement / decision**                                                                                                      |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Law of Sines           | [G2.7](../books/geometry-2/G2.07-law-of-sines-and-law-of-cosines.md): Combined LOS and LOC chapter: derivations, SSA, extended sine law, Heron, cevians and optimization.                    |
| Polar Coordinates      | [G2.11](../books/geometry-2/G2.11-polar-coordinates-and-polar-graphs.md): Dedicated polar coordinate and graph chapter, including equivalent representations, roses, intersections and conics. |
| Parametric Equations   | [G2.10](../books/geometry-2/G2.10-parametric-equations-and-curves.md): Separate parametric equations, motion and locus chapter.                                                             |
| Conic Sections         | [G2.9](../books/geometry-2/G2.09-conic-sections-and-algebraic-loci.md): Parabolas, ellipses, hyperbolas, focal definitions and intersections.                                                  |
| Rational Functions     | [A2.14](../books/algebra-2/A2.14-rational-functions-partial-fractions-and-asymptotic-behavior.md): Domain, asymptotes, partial fractions and telescoping.                                                               |
| Inverse Trigonometric  | [A2.19](../books/algebra-2/A2.19-inverse-trigonometric-functions-and-trigonometric-equations.md): Principal branches, equations and geometric applications.                                                            |
| Functional Equations   | [A2.9](../books/algebra-2/A2.09-functional-equations-and-mathematical-induction.md): Intermediate functional reasoning and induction before the advanced book.                                              |
| Cauchy                 | [A2.12](../books/algebra-2/A2.12-cauchy-schwarz-weighted-means-and-optimization.md): Cauchy–Schwarz, weighted means and optimization.                                                                     |
| Matrices               | [A2.21](../books/algebra-2/A2.21-matrices-linear-systems-and-linear-transformations.md): Systems, matrices, determinants and transformations.                                                                 |
| Vectors, Dot           | [G2.13](../books/geometry-2/G2.13-vectors-dot-products-and-analytic-geometry.md): Vector representation, projections, area and geometric arguments.                                                    |
| Three-Dimensional      | [G2.14](../books/geometry-2/G2.14-three-dimensional-analytic-geometry-and-advanced-solids.md): 3D lines and planes, cross product, determinants, cross-sections and solids.                                         |
| Triangle Centers       | [G1.6](../books/geometry-1/G1.06-triangle-centers-incircles-and-circumcircles.md): Move elementary triangle centers into foundations.                                                                     |
| Wilson                 | [N2.3](../books/number-theory-2/N2.03-wilsons-theorem-residue-products-and-primitive-roots.md): Modular products, exact order, primitive roots and discrete log reasoning.                                             |
| Sums of Squares        | [N2.7](../books/number-theory-2/N2.07-sums-of-squares-and-integer-quadratic-forms.md): Quadratic forms and sum-of-two-squares criterion.                                                                      |
| Rational Approximation | [N2.9](../books/number-theory-2/N2.09-rational-approximation-continued-fractions-and-pell-equations.md): Continued fractions and Pell solutions.                                                                                |
| Statistics             | [C1.6](../books/combinatorics-1/C1.06-statistics-weighted-averages-and-geometric-probability.md): Descriptive statistics, weighted means and geometric probability.                                                      |
| Pigeonhole             | [C2.4](../books/combinatorics-2/C2.04-pigeonhole-extremal-reasoning-and-constructive-proof.md): Intermediate existence, invariant and extremal reasoning.                                                              |
| Generating Functions   | [C2.8](../books/combinatorics-2/C2.08-generating-functions-for-counting-and-recurrences.md): Formal coefficient models and elementary recurrence extraction.                                                        |
| Graph Theory           | [C2.11](../books/combinatorics-2/C2.11-graph-theory-and-discrete-networks.md): Graph degrees, walks, connectivity, trees, coloring and planarity.                                                   |

The same audit adds substantive advanced chapters for polynomial and nonlinear system problems, trigonometric summations, multi-circle configurations, complex and spatial geometry, exponent towers, valuations, digit constraints, restricted assignments, state modeling, generating functions, orbit counts and conditional random processes. Differential and integral calculus, abstract algebra, projective geometry, advanced Ramsey theory and full proof-olympiad specialization are deliberately not core requirements; selected tools may be offered later as extensions.

**Depth rule for authors.** Do not add an isolated result solely to check a coverage box. Each new chapter should explain a mathematical need, derive or motivate the relevant machinery, connect it to earlier concepts, and demonstrate a progression from direct practice to transfer. Where a concept reappears in III, the new task is strategic use rather than repeating its introductory treatment.

## Second-pass research and editorial audit

The second-pass audit reopens the 134-chapter, 692-concept revised document and checks its chapter and concept headings and selected instructional passages against public curricular benchmarks and representative contest solutions. It retains the full Year 2 anchor material, the four subject ladders, the previous chapter IDs and the revised late-AIME direction. This is not a claim of exhaustive problem-bank coverage or a reconstruction of unseen courses.

**Coverage result.** The first revision already provides a strong intermediate toolkit: combined triangle laws (G2.7), polar coordinates (G2.11), conics, matrices, generating functions, arithmetic functions and advanced probability. The second pass prioritizes genuinely missing or underdeveloped concepts, sequence repairs and transfer. The optional new A2.22 provides a precalculus bridge without making calculus a contest requirement.

| **Area**                      | **Second-pass decision**                                                                                                                                                                                                                                                                            |
|-------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Algebra foundations           | Expand complex roots, systems, rate of change, percent/compound growth and feasible regions (A1.2–A1.8).                                                                                                                                                                                            |
| Algebra II and III            | Add root multiplicities, convergence checks, reciprocal trig graphs, elimination and determinant methods, harmonic sequences and mixed constraints.                                                                                                                                                 |
| Geometry foundations          | Add tangential figures, lattice polygons, polyhedra and net reasoning (G1.7–G1.9).                                                                                                                                                                                                                  |
| Geometry II and III           | Add cyclic/tangential area relationships, Euler line and excenters, rotated conics, envelopes, constructions, polar metric reasoning and spatial surfaces.                                                                                                                                          |
| Number theory                 | Strengthen base arithmetic, CRT solution counts, unit fractions, prime-power lifting, nonunit periods and unknown-base problems.                                                                                                                                                                    |
| Combinatorics and probability | Strengthen multinomial models, ballot paths, stopping distributions, total expectation, Euler trails, constrained grids, residue-state models and random intersections.                                                                                                                             |
| Advanced scope                | Keep uncommon general machinery as enrichment: primitive roots, full reciprocity, inversion, barycentric formalism, Carmichael periods, Möbius inversion, transfer matrices and advanced graph theory. Core progress depends on direct problem-solving competence, not knowing every named theorem. |

## Representative contest stress test

The following problems were inspected using the publicly available LIVE by Po-Shen Loh contest archive. They are original curricular diagnoses, not reproduced statements. They were chosen for contrasting mathematical structures; this sample is not a statistically representative frequency analysis or a verified exercise placement. See the source links at the end.

| **Contest problem** | **Mathematical demand**                                                                 | **Candidate home / cross-link** |
|---------------------|-----------------------------------------------------------------------------------------|---------------------------------|
| 2025 AIME I \#5     | Divisibility tests interact with restricted permutations and complementary casework.    | N1.5 → C2.1; C3.1 transfer      |
| 2025 AIME I \#6     | Tangent-length relationships plus trapezoid area and Pythagoras.                        | G1.7 → G2.5                     |
| 2024 AIME II \#10   | Recover a triangle metric from center distances and radii.                              | G2.7/G2.8 → G3.2                |
| 2024 AIME II \#11   | Center a symmetric polynomial around the mean; count overlapping integer families.      | A3.2/A3.10 → C2.2               |
| 2024 AIME II \#12   | Analyze uniqueness within a family of fixed-length intercept segments.                  | G2.10 → G3.6                    |
| 2024 AIME II \#13   | Factor a polynomial inside a product over complex roots of unity.                       | A2.20 → A3.9                    |
| 2024 AIME II \#14   | Translate a digit condition into a coprime product congruence, then minimize a modulus. | N2.1 → N3.8                     |
| 2024 AIME II \#15   | Count rectangles in a regular polygon using direction classes and metric constraints.   | G2.1 → C3.1/G3.5                |
| 2025 AIME I \#9     | Intersect a rotated parabola with its original using coordinate symmetry.               | G2.9/G2.12 → G3.6               |
| 2025 AIME I \#10    | Count constrained grid fillings by canonical blocks and forced completions.             | C2.1 → C3.1                     |
| 2025 AIME I \#12    | Factor inequalities and exploit coordinate-permutation symmetry on a plane.             | A1.8/G2.14 → A3.10              |
| 2025 AIME I \#13    | Combine geometric crossing events with indicator expectation.                           | C2.10/G1.7 → C3.10               |
| 2025 AIME I \#15    | Count power-residue fibers, classify prime valuations and recurse on smaller moduli.    | N3.3/N3.5 ↔ C3.5                |

**Editorial implication.** The contest-level difference is primarily the discovery of a model. Volume II should explicitly teach a method and then vary the data and configuration; Volume III should remove that cue and make students decide whether to factor, change coordinates, use a residue, or count a complementary family. Difficulty ratings and actual solutions should guide final placements; a problem number is only a rough benchmark.

## Prerequisite and depth refinements

- A1.5 introduces nonreal quadratic roots before A2.13 uses the fundamental theorem of algebra; A2.20 develops polar complex numbers and roots of unity. A2.18 teaches graphs and graphical intersections; A2.19 owns inverse branches and complete equations.
- N2.2 establishes direct cycles and Fermat’s theorem, previews Euler’s theorem via permutation of units, and links to N2.4 for totient and composite-modulus applications; primitive roots in N2.3 are optional.
- G1.7 introduces equal tangent lengths before G2.5; G2.8 can use the midpoint/parallel proof of the Euler line or the targeted vector prerequisite in G2.13. G2.9 rotated-conic work uses A2.21, while G2.10 introduces parameter-family geometry before G3.6.
- Separate necessary from sufficient conditions; verify solution branches, finite-domain endpoints, denominators, geometric feasibility, and initial states. Keep optional results off the core prerequisite graph. For each extension, test whether a direct elementary solution suffices before requiring more elaborate machinery.

**Depth calibration.** A named method is not a lesson unless students understand its motivating question, derive or justify it, solve at least two structurally distinct applications, and recognize when it cannot be used. Add delayed, unlabeled review problems after each cluster rather than postponing all mixed practice until the end of a volume. The IES What Works Clearinghouse practice guides on algebra instruction and organizing study support using worked examples, analyzing algebraic structure, and mixing examples with problem solving. These are general educational recommendations, not direct evidence about this app or AIME scores.
