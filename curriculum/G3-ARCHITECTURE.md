# Geometry III · architecture for owner review

**Drafting is paused.** This is the proposed course design, CR-11. Only G3.1 is included as a written chapter on this review branch. The separate pre-pause G3.2 draft is evidence to reuse selectively. The remaining chapters are specifications. Neither an outline nor a successful benchmark counts as a taught chapter.

[Topic map and chapter audit](G3-AUDIT.md) · [Ten specifications](books/geometry-3/README.md) · [Stress tests and revisions](G3-STRESS-TESTS.md) · [Authoring standard](AUTHORING-STANDARD.md#121-from-geometry-ii-to-geometry-iii-owner-2026-12-14)

## Decision

Keep **ten chapters and 55 concept sections**. A G2 graduate already knows powerful mathematics. G3 should make the student able to establish a relationship they could not previously justify and use it when the question does not name it. Each chapter below has two separate outcomes. The last column describes evidence to require in a future set, including a change of conditions that prevents memorizing a route.

| Chapter | What the student can now establish | What the student must decide independently |
|---|---|---|
| 1 · Constructions | Prove a chord test across changes of order. In the second pass prove interior attainment of the three-distance minimum and its transition to a vertex. | Predict an endpoint correspondence before a turn. Compare an invented construction with a shorter cyclic or analytic solution. |
| 2 · Triangle metrics | Derive signed area weights, center-distance identities, the signed pedal-area law and the general ratio locus. | Find a target by a weighted cancellation. Recover an inverse locus and reject an inadmissible point even if all squared equations hold. |
| 3 · Circle systems | Determine the dimension of the equal-power set and construct a coaxial family with prescribed axis, including the disjoint case. | Choose two pairs out of several, infer a missing circle or tangent and decide whether it is needed. Realize a claimed maximum. |
| 4 · Spiral similarity and advanced transformation geometry | Construct a direct similarity from two ordered segments, prove uniqueness or diagnose a translation, and recover a second correspondence. | Detect the hidden pair and center. Test reflected placements and verify a third image when available. |
| 5 · Trigonometric geometry | Establish signed trigonometric concurrency and collinearity criteria and eliminate scales across a cycle of triangles. | Choose between incidence, an angular relation or a metric product. Recover the feasible interval, including the parallel and endpoint cases. |
| 6 · Analytic geometry | Derive an inverse contact relation and classify admissible members of a restricted family. Reduce a transformed intersection without losing components. | Distinguish unique parameter, unique curve and unique point. Test the presumed symmetry and reconstruct every candidate. |
| 7 · Affine and complex models | Derive a metric on coefficient differences, an area determinant, unit-circle chord and reflection equations, and geometric intersections. | Change from an incidence model to a metric one, or leave a circle off center when another origin simplifies the target. |
| 8 · Inversion | Prove the reciprocal distance identity and image laws. Recover the radius of an original circle from the inverted configuration. | Pick the pole and scale, verify contact order and reconstruct every solution. Explain when an ordinary power calculation is enough. |
| 9 · Spatial reconstruction | Construct a solid from its metric data or prove it impossible. Connect Gram determinants, face areas, angles and volume. | Choose between reconstruction, sections and a contact bound. Establish feasibility without assuming symmetry or the equality case. |
| 10 · Synthesis | Derive new cross-chapter criteria, including the equivalence of a weighted pedal-area condition and a power difference, then handle unsigned branches. | Find the intermediate claim unaided, recover after a plausible approach stalls and verify a complete solution before timing it. |

## Why this order works

- **1–3.** Move from one helpful line to one encoded point to a whole system of circles. In the first chapter compare two starts explicitly. By the end of G3.3 remove that invitation and check the reasoning in the solution. An optional Fermat proof cannot be a prerequisite.
- **4–5.** Try to match whole figures. If a single transformation fails, match ratios across several figures. Line turns in G3.1 forget a half turn. Ray turns in G3.4 retain it. Only the latter determine a sine sign in G3.5.
- **6–8.** First reduce an equation without dropping a branch. Next choose a better representation. Finally change the geometry and recover the original solution. The direction of an implication matters in all three.
- **9–10.** G3.9 is a spatial branch, independent of inversion. It requires reconstruction before optimization. G3.10 joins the branches, including an actual three-dimensional lift and an inverse planar condition. Change both the surface appearance and the givens on the delayed revisit.

**Keep G3.7 together.** The first two sections work with area weights, distances and incidence. The next two work with complex lines and circles. The fifth compares what they preserve. Reclaim the space by assigning the first definition of barycentric coordinates to G3.2 and basic complex arithmetic to A2.20. If a full direct use, a changed condition and an independent use of each core representation cannot fit, trim harmonic sums first. Reconsider the split only if those proofs and practice still compete for space.

**Limit the scope.** Keep the second pass in G3.1.6, Descartes in G3.3.5 and Cayley–Menger in G3.9.7 optional. Do not require an optional result later, including in model solutions. Inversion is a core chapter with selective use. The legacy title of G3.10 indicates difficulty. No competition gets a quota or priority. No calculus or spectral theory is required.

## Prerequisite map

The table names direct prior tools for every section. A range in the final column is inclusive. Earlier definitions in the same section are developed in the order stated in its linked specification. These are mathematical dependencies, separate from the reading order. G2 denotes the approved teaching material. A2.6 supplies quadratic reasoning, A2.11–13 inequalities and algebraic elimination, A2.16–19 trigonometry, A2.20 complex arithmetic and A2.21 linear systems and determinants. Recall the relevant fact where needed. Do not assume complex geometry, barycentric geometry or inversion from an outside source.

| Section | Home of the instruction | Direct inputs |
|---|---|---|
| [G3.1.1](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Directed angles and robust configuration reasoning | G2.2.1, G2.3.3 |
| [G3.1.2](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Constructing equal triangles and similar triangles | G2.12.1–3, G2.8.2 |
| [G3.1.3](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Creating hidden circles | G3.1.1, G2.2.2–5, G2.4.4 |
| [G3.1.4](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Auxiliary equilateral and isosceles triangles | G2.12.2, G2.5.1, G2.7.5 |
| [G3.1.5](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Choosing a solution route | G3.1.1–4, G2.6.2, G2.7.4–5, G2.13.3–4, A2.16.4–5, A2.17.5 |
| [G3.1.6](books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Configuration repair and geometric inequalities | G3.1.1, G3.1.4, G2.5.2, G2.13.2–3 |
| [G3.2.1](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Signed division and area coordinates | G2.8.2–5, G2.13.1, G2.13.4, G3.1.2 |
| [G3.2.2](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Triangle centers through weighted squared distances | G3.2.1, G2.7.7, G2.8.6, G2.13.5 |
| [G3.2.3](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Pedal area, reflections and the orthocenter | G3.1.1, G3.2.2, G2.5.4, G2.7.4, G2.8.6 |
| [G3.2.4](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Apollonius circles and simultaneous constraints | G3.2.1, G2.6.7–8, G2.8.2 |
| [G3.2.5](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Inverse metric problems and attainable extrema | G3.2.2–4, G2.5.5, G2.13.3–5 |
| [G3.2.6](books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Choosing a directional or cevian representation | G3.2.1–5, G2.8.7–8 |
| [G3.3.1](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | From two powers to a line | G2.2.5, G2.6.4–7, G3.2.4 |
| [G3.3.2](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Radical centers and coaxial families | G3.3.1, G2.6.1 |
| [G3.3.3](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Tangencies as equal-power constraints | G3.3.1–2, G2.6.10 |
| [G3.3.4](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Hidden circles, power and Ptolemy | G3.3.2–3, G2.4.4, G2.5.1 |
| [G3.3.5](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Chains and contact constraints | G3.3.3, G2.7.5 |
| [G3.3.6](books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Choosing the circles | G3.3.1–4, G2.1.8, G2.13.3 |
| [G3.4.1](books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Ordered segments and direct similarities | G2.12.1–2, G2.13.1–2, G3.1.1 |
| [G3.4.2](books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Locating a spiral center | G3.4.1, G3.1.1, G3.2.4 |
| [G3.4.3](books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Existence and the second correspondence | G3.4.1–2, G2.12.5, G2.13.1–2, A2.16.4–5 |
| [G3.4.4](books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Composition about different centers | G3.4.3, G2.12.4 |
| [G3.4.5](books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Selecting a correspondence | G3.4.2–4, G3.3.4, G2.5.1 |
| [G3.5.1](books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Eliminating scales across circumcircles | G2.7.2–7, G3.1.1, A2.16.4–5 |
| [G3.5.2](books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Selecting a metric elimination | G3.5.1, G2.5.1, G2.5.5, G2.7.8–9 |
| [G3.5.3](books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Directed trigonometric Ceva and Menelaus | G3.2.1, G3.4.1, G2.7.10, G2.8.3 |
| [G3.5.4](books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Optimizing over feasible triangles | G3.5.1–3, A2.17.1–2, A2.18.4, A2.19.3–5 |
| [G3.5.5](books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Closure and polygon constraints | G3.5.1–4, G2.1.7, G2.13.2, A2.17.5–7 |
| [G3.6.1](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Choosing coordinates that eliminate a constraint | G2.6.1–4, G2.9.7, G2.13.4, G3.1.5 |
| [G3.6.2](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Contact equations and inverse tangency | G2.9.1, G2.9.5, G2.13.2, A2.6.1–2 |
| [G3.6.3](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Counting members of a restricted family | G2.10.4–6, G2.11.1, G3.6.2 |
| [G3.6.4](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Transformed curves and competing eliminations | G3.6.1–3, G2.9.7, A2.13.4, A2.16.4–5 |
| [G3.6.5](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Loci with hidden exclusions | G3.6.3–4, G2.10.1–4, G2.11.4 |
| [G3.6.6](books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Uniqueness and geometric feasibility | G3.6.2–5, G3.2.4, G3.5.4 |
| [G3.7.1](books/geometry-3/G3.07-vector-barycentric-and-complex-geometry.md) | Affine combinations and metric constraints | G3.2.1–2, G2.13.1–5, G3.5.5 |
| [G3.7.2](books/geometry-3/G3.07-vector-barycentric-and-complex-geometry.md) | Incidence and area in barycentric coordinates | G3.7.1, G3.2.1, G2.13.4, A2.21.2, A2.21.6–7 |
| [G3.7.3](books/geometry-3/G3.07-vector-barycentric-and-complex-geometry.md) | Complex lines, circles and reflection | A2.20.1–2, G2.6.3–4, G3.4.1 |
| [G3.7.4](books/geometry-3/G3.07-vector-barycentric-and-complex-geometry.md) | Intersections, rotations and finite sums | G3.7.3, A2.20.3–5, G3.4.3–4 |
| [G3.7.5](books/geometry-3/G3.07-vector-barycentric-and-complex-geometry.md) | Choosing and changing representation | G3.7.1–4, G3.6.1 |
| [G3.8.1](books/geometry-3/G3.08-inversion-and-selected-advanced-circle-transformations.md) | A reciprocal map motivated by tangency | G2.2.5, G2.12.1, G3.3.3 |
| [G3.8.2](books/geometry-3/G3.08-inversion-and-selected-advanced-circle-transformations.md) | Deriving the images of lines and circles | G3.8.1, G2.6.4–7, G2.13.2 |
| [G3.8.3](books/geometry-3/G3.08-inversion-and-selected-advanced-circle-transformations.md) | Contacts and chains | G3.8.2, G3.3.3 |
| [G3.8.4](books/geometry-3/G3.08-inversion-and-selected-advanced-circle-transformations.md) | Choosing a pole and scale | G3.8.1–3, G2.2.5, G2.12.5, G3.3.2 |
| [G3.8.5](books/geometry-3/G3.08-inversion-and-selected-advanced-circle-transformations.md) | Return to the original figure | G3.8.1–4, G3.3.4, G2.5.1 |
| [G3.9.1](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Reconstruction from pairwise distances | G2.7.5, G2.13.2, G2.14.1–2 |
| [G3.9.2](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Gram determinants and feasibility | G3.9.1, G2.14.2, A2.21.2, A2.21.7 |
| [G3.9.3](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Opposite edges, heights and sphere centers | G3.9.1–2, G2.14.1–5, G3.2.1 |
| [G3.9.4](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Face areas, dihedral angles and volume | G3.9.2–3, G2.14.2–3 |
| [G3.9.5](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Volume by comparison of sections | G3.9.3–4, G2.14.4–5 |
| [G3.9.6](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Feasible packings and sharp bounds | G3.9.2–5, G2.14.3–5, A2.11.3 |
| [G3.9.7](books/geometry-3/G3.09-advanced-solid-geometry-and-spatial-reasoning.md) | Ambiguous metric reconstruction | G3.9.1–6, G2.13.2 |
| [G3.10.1](books/geometry-3/G3.10-geometric-synthesis-late-aime-and-beyond.md) | Recovering a hidden constraint | G3.2.2–5, G3.3.1–2 |
| [G3.10.2](books/geometry-3/G3.10-geometric-synthesis-late-aime-and-beyond.md) | Combining models | G3.4.2–4, G3.5.1–4, G3.7.1–3, G3.9.2–4, G2.13.2 |
| [G3.10.3](books/geometry-3/G3.10-geometric-synthesis-late-aime-and-beyond.md) | Recovering from a stalled approach | G3.3.2–4, G3.6.2–6, G3.7.3–5, G3.8.3–5 |
| [G3.10.4](books/geometry-3/G3.10-geometric-synthesis-late-aime-and-beyond.md) | Timed mixed practice and validation | G3.10.1–3, all earlier core sections |

## Chapter acceptance · both tests must pass

Use this with [the full authoring checks](AUTHORING-STANDARD.md#15-the-model-volume-geometry-ii-owner-2026-12-05). The packet should answer these questions with actual section and item IDs. A missing item means the evidence is pending.

| Test | Required evidence | Send back for revision if… |
|---|---|---|
| Mathematical advance | Cite the strongest matching G2 result or earlier G3 problem. State the stronger claim, its hypotheses and the derivation. Include a variation testing the delicate step. | Only the numbers, diagram complexity or contest rating changed. A named formula is quoted where the student needs the proof. |
| Strategic advance | Show a motivating question, a direct use, a changed or hidden use and a genuinely independent transfer. Include a comparison of viable starts and what each introduces or removes. | The heading, statement, figure or first hint supplies the decisive choice. The alternative route is dismissed without showing its cost. |
| Validity | Name the intermediate claim left for the student. For a locus, prove the reverse inclusion. For an extremum, give a bound and a witness or prove non-attainment. Check applicable orientation, signs, branch and boundary cases. | Squaring, division, reflection or a diagram silently selects a case. A computed candidate has no realization. |
| Transfer and progression | Interleave the Review. Require the Challenge set to combine earlier work with the new mathematics. Inspect a delayed task with the original cues removed. Use the §11 and §15 difficulty checks separately. | All late work can be solved by repeating the last Example or all new mathematics is confined to optional material. |
| Editorial and technical | Read the chapter in sequence. Validate prerequisites, keys, diagrams, LaTeX, placement and grading by the existing gates and phone/desktop preview. Record checks performed, open issues and owner decision separately. | A route relies on a later proof, an optional result or an unverified diagram. Calculations pass but the chapter lacks one of the two advances. |

A short exact-answer problem can still demand a substantial argument. Let the reader attempt the intermediate claim before opening the solution. Use written work or a proof item where appropriate. The numerical grader cannot certify reasoning. Technical verification, editorial review, owner approval and observed learner performance remain separate stages.

**Volume check.** For each assessment record the earliest chapter that suffices, the first decision, its plausible rival and the check that could invalidate the result. If G2 suffices, classify it as recall or strategy practice. For G3.10 and the separate cumulative review, require actual dependencies across chapters, not a list of alternative methods. Account for all ten chapters, keep the final problems fresh and review the reasoning untimed before introducing a timed set.

## Review gate

Confirm the chapter homes, the use of one two-part G3.7 and the proposed scope of the core. The next authorized step after approval would be a selective pass on the existing G3.2 draft against the new specification, then an assessment of G3.3's provisional selections. Hold both until review.
