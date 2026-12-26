# Geometry III · architecture for owner review

> **A finished plan, kept as a record (2026-12-25).** The owner approved it on 2026-12-17, and all twelve chapters are written and live in the app since 2026-12-23. The text below is as it was proposed; "paused", "proposed" and "for review" are of its time.

**CR-11 · Drafting is paused for review.** The earlier G3.2 draft is held separately. Only G3.1 has teaching pages on this branch. The remaining chapters are specifications.

[Topic map and chapter audit](G3-AUDIT.md) · [Twelve specifications](../books/geometry-3/README.md) · [Stress tests and revisions](G3-STRESS-TESTS.md) · [Authoring standard](../AUTHORING-STANDARD.md#121-from-geometry-ii-to-geometry-iii-owner-2026-12-14)

## Decision

**Propose twelve chapters.** The revised proposal has **81 concept sections**. Compared with the 75-section version reviewed at bfa23413, the six additional sections separate coaxial families from radical centers, introduce reconstruction from contacts, give nonregular polygons a home, split disk existence from the contact proof, and add directional width and symmetric extrema. The count is provisional. The [lesson pilots and acceptance problems](G3-PILOTS.md) describe how to decide whether each proof and independent task has enough space.

G3.1 now includes the changed path constraint and an unlabeled Review transfer. The optional vertex-threshold variation remains a proposed author check. All other chapters below describe intended capabilities.

The [original audit](G3-AUDIT.md) found that the earlier plan spent too much time on familiar G2 methods. The independent review of that revision identified a different problem. For instance, one section of the combined G3.7 had to cover quotient tests, a general circle, a chord equation, reflection and indirect similarity. A student could finish such a section without ever deciding what to normalize. Separate chapters give both coordinate systems room for a derivation, a failed choice and a later transfer. G3.8.6 explicitly compares them.

Optimization also earns its own chapter. Earlier chapters establish particular bounds. G3.10 develops a general reason why a small set of contacts can determine a global optimum, then tests it with a changed constraint. G3.11 transfers that argument to supporting planes. The [additional tests](G3-STRESS-TESTS.md#testing-the-expanded-plan) include problems where G2 still provides the shortest solution.

| Chapter | What the student can now establish | What the student must decide independently |
|---|---|---|
| 1 · Constructions | Prove a chord test across changes of order. Separate a lower bound from the construction attaining it. In the second pass prove interior attainment of the three-distance minimum and its transition to a vertex. | Predict an endpoint correspondence before a turn. Compare an invented construction with a shorter cyclic or analytic solution. |
| 2 · Triangle metrics | Derive signed area weights, center-distance identities, the signed pedal-area law, an orthic perimeter identity and the general ratio locus. Couple a cevian product with an arc condition to reconstruct lengths. | Find a target by a weighted cancellation. Recover an inverse locus and reject an inadmissible point even if all squared equations hold. |
| 3 · Circle systems | Determine the dimension of the equal-power set and construct a coaxial family with prescribed axis, including the disjoint case. Establish when three linked circles share a point. | Choose two pairs out of several, infer a missing circle or tangent and decide whether it is needed. Reconstruct every admissible circle from contacts. Realize a claimed maximum. |
| 4 · Spiral similarity and advanced transformation geometry | Construct a direct similarity from two ordered segments, prove uniqueness or diagnose a translation, and recover a second correspondence. Compose indirect maps. | Detect the hidden pair and center. Test reflected placements and verify a third image when available. |
| 5 · Trigonometric geometry | Establish signed trigonometric concurrency and collinearity criteria and eliminate scales across a cycle of triangles. Derive displacement closure and area from ordered edge directions. | Choose between incidence, an angular relation or a metric product. Recover a feasible polygon and reject a crossing or a negative length. |
| 6 · Analytic geometry | Prove polar reciprocity, derive a projection invariant and classify admissible members of a restricted family. Reduce a transformed intersection without losing components. | Distinguish unique parameter, unique curve and unique point. Test the presumed symmetry and reconstruct every candidate. |
| 7 · Affine, vector and barycentric geometry | Derive incidence, perpendicularity and circle tests in weights. Recover both conjugation maps and their exceptional sets. | Decide whether an affine change preserves the target. Reject a conjugate that fails to represent a finite point. |
| 8 · Complex geometry | Derive chord, intersection, reflection and center formulas. Encode both orientations and exploit polygon cancellation. | Choose the origin from the target. Abandon the unit circle when a midpoint saves more work. |
| 9 · Inversion | Prove the distance and image laws, the criterion for an orthogonal invariant circle and the change of interior. | Choose pole and radius in a chain or at a transverse intersection. Return every candidate and compare with direct power. |
| 10 · Geometric optimization | Derive direction and contact bounds, a certificate using at most three contacts of a minimum enclosing disk, width formulas and the repeated-root condition for symmetric extrema. | Identify the constraints that force the bound. Exhibit equality or an approaching family when equality is impossible. |
| 11 · Spatial reconstruction | Prove Gram feasibility and connect sections, dihedral angles and prismatoid volumes. | Choose a reconstruction, a section comparison or a contact argument. Recover a solid from a planar calculation and reject impossible data. |
| 12 · Geometric synthesis | Derive new criteria across chapters, including a weighted pedal-area condition that becomes a power difference and the metric needed to lift a planar enclosure. | Invent the intermediate claim, restore unsigned branches and recover from a stalled route before timing a fresh attempt. |

## Why this order works

- **1–3.** Move from one helpful line to one encoded point to a whole system of circles. In the first chapter compare two starts explicitly. By the end of G3.3 remove that invitation and check the reasoning in the solution. An optional Fermat proof cannot be a prerequisite.
- **4–5.** Try to match whole figures. If a single transformation fails, match ratios across several figures. Line turns in G3.1 forget a half turn. Ray turns in G3.4 retain it. Only the latter determine a sine sign in G3.5.
- **6–9.** Reduce a contact or projection to an equation. Then choose a triangle frame for division ratios or complex coordinates for circles and turns. Inversion changes the shape of a configuration. It needs no complex prerequisites.
- **10–12.** Prove what forces equality, determine whether a configuration exists in space and finally choose methods without labels. A direct solution using G2 remains welcome. Test new mathematical knowledge separately.

**Scope.** Preserve the full Fermat construction in G3.1.6 as a second pass. Require the witness principle in G3.1.5 and develop the projection argument independently in G3.10.2. Descartes in G3.3.5 and Cayley–Menger in G3.11.8 are optional. Re-establish any needed focal reflection argument instead of requiring the G2.9 extension. Keep projection ratios concrete. No general projective classification, calculus, spectral theory or contest quota is needed.

## Crosswalk from the ten-chapter review

The left column uses the identifiers at commit 003e69b2. The right column uses the current proposal. The original G2 teaching pages, historical packets and frozen source remain unchanged. In older references to future topics, G2.2's inversion radius points to G3.9.4 today and G2.14's affine heights to G3.11.3. All written G3.1 IDs stay fixed.

| Former sections | Current homes and additions |
|---|---|
| 1.1–6, 2.1–5 | Same IDs. The changed equality case is in 1.5. |
| 2.6 | 2.7, following orthic perimeter in 2.6. |
| 3.1–5 and 3.6 | 3.1–5 and 3.9, with linked circles, families and inverse contacts in 3.6–8. |
| 4.1–4 and 4.5 | 4.1–4 and 4.6, with indirect and iterated maps in 4.5. |
| 5.1–5 and 6.1–2 | Same IDs. Half-angle elimination joins 5.2 and nonregular polygons follow in 5.6. |
| 6.3–6 | 6.5–8 after polar reciprocity and projection ratios. |
| 7.1–2 | 7.1–2, extended by 7.3–5 on metric equations, conjugation and inverse conditions. |
| 7.3–4 and 7.5 | 8.1–5 develop complex methods. 7.6 and 8.6 share the comparison work. |
| 8.1–4 and 8.5 | 9.1–4 and 9.6, with invariant circles and transverse poles in 9.5. |
| Earlier isolated optimization examples | Retain their local purpose. New 10.1–9 develops and generalizes the arguments. |
| 9.1–5 and 9.6–7 | 11.1–5 and 11.7–8, with prismatoids in 11.6. |
| 10.1–4 | 12.1–4, drawing on both representations and optimization. |

## Prerequisite map

The table names direct prior tools for every section. A range in the final column is inclusive. Earlier definitions in the same section are developed in the order stated in its linked specification. These are mathematical dependencies, separate from the reading order. G2 denotes the approved teaching material. A2.6 supplies quadratic reasoning, A2.11–13 inequalities and algebraic elimination, A2.16–19 trigonometry, A2.20 complex arithmetic and A2.21 linear systems and determinants. Second-pass extensions can shorten a solution. The core path supplies its own excenter and reflected-foot facts in G3.2, rotation substitution and parameter boundary in G3.6, affine dependence in G3.7, polynomial bracketing in G3.10 and the triple-product calculation in G3.11. Do not assume complex geometry, barycentric geometry or inversion from an outside source.

| Section | Home of the instruction | Direct inputs |
|---|---|---|
| [G3.1.1](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Directed angles and robust configuration reasoning | G2.2.1, G2.3.3 |
| [G3.1.2](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Constructing equal triangles and similar triangles | G2.12.1–3, G2.8.2 |
| [G3.1.3](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Creating hidden circles | G3.1.1, G2.2.2–5, G2.4.4 |
| [G3.1.4](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Auxiliary equilateral and isosceles triangles | G2.12.2, G2.5.1, G2.7.5 |
| [G3.1.5](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Choosing a solution route | G3.1.1–4, G2.6.2, G2.7.4–5, G2.13.3–4, A2.16.4–5, A2.17.5 |
| [G3.1.6](../books/geometry-3/G3.01-auxiliary-constructions-and-strategic-angle-chasing.md) | Configuration repair and geometric inequalities (Optional) | G3.1.1, G3.1.4, G2.5.2, G2.13.2–3 |
| [G3.2.1](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Signed division and area coordinates | G2.8.2–5, G2.13.1, G2.13.4, G3.1.2 |
| [G3.2.2](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Triangle centers through weighted squared distances | G3.2.1, G2.7.7, G2.8.1–2, G2.13.5 |
| [G3.2.3](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Pedal area, reflections and the orthocenter | G3.1.1, G3.2.2, G2.5.4, G2.7.4, G2.8.1, G2.13.3–4 |
| [G3.2.4](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Apollonius circles and simultaneous constraints | G3.2.1, G2.6.7–8, G2.8.2 |
| [G3.2.5](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Inverse metric problems and attainable extrema | G3.2.2–4, G2.5.5, G2.13.3–5 |
| [G3.2.6](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Orthic lengths and perimeter from projections (Optional) | G3.2.3, G2.7.4–5, G2.8.1, A2.17.1, A2.17.5 |
| [G3.2.7](../books/geometry-3/G3.02-advanced-triangle-configurations-and-metric-relations.md) | Cevian products and reconstruction | G3.2.1–5, G2.2.5, G2.8.7–8 |
| [G3.3.1](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | From two powers to a line | G2.2.5, G2.6.4–7, G3.2.4 |
| [G3.3.2](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Radical centers and exceptional configurations | G3.3.1, G2.6.1 |
| [G3.3.3](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Tangencies as equal-power constraints | G3.3.1–2, G2.6.10 |
| [G3.3.4](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Hidden circles, power and Ptolemy | G3.3.2–3, G2.4.4, G2.5.1 |
| [G3.3.5](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Chains and contact constraints | G3.3.3, G2.7.5 |
| [G3.3.6](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | A common point of three linked circles | G3.1.1, G3.3.2, G2.4.4 |
| [G3.3.7](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Coaxial families and prescribed constraints | G3.3.1–3, G2.6.4–7, A2.6.1 |
| [G3.3.8](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Reconstructing a circle from contacts | G3.3.3, G3.3.7, G2.6.3–4, G2.12.1, A2.6.1–2 |
| [G3.3.9](../books/geometry-3/G3.03-advanced-circle-configurations-and-radical-axes.md) | Choosing the circles | G3.3.1–8, G2.1.8, G2.13.3 |
| [G3.4.1](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Ordered segments and direct similarities | G2.12.1–2, G2.13.1–2, G3.1.1 |
| [G3.4.2](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Locating a spiral center | G3.4.1, G3.1.1, G3.2.4 |
| [G3.4.3](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Existence and the second correspondence | G3.4.1–2, G2.12.5, G2.13.1–2, A2.16.4–5, A2.21.3 |
| [G3.4.4](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Composition about different centers | G3.4.3, G2.12.4 |
| [G3.4.5](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Indirect similarity and iterated maps | G3.4.1–4, G2.12.3–4, G2.13.4 |
| [G3.4.6](../books/geometry-3/G3.04-spiral-similarity-rotations-and-homothety.md) | Selecting a correspondence | G3.4.2–5, G3.3.4, G3.3.6, G2.5.1, G3.3.8 |
| [G3.5.1](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Eliminating scales across circumcircles | G2.7.2–7, G3.1.1, A2.16.4–5 |
| [G3.5.2](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Selecting a metric elimination | G3.5.1, G2.5.1, G2.5.5, G2.7.8–9, A2.17.1–2 |
| [G3.5.3](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Directed trigonometric Ceva and Menelaus | G3.2.1, G3.4.1, G2.7.10, G2.8.3 |
| [G3.5.4](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Optimizing over feasible triangles | G3.5.1–3, A2.17.1–2, A2.18.4, A2.19.3–5 |
| [G3.5.5](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Scale and angle closure in linked triangles | G3.5.1–4, G2.1.7, G2.13.2, A2.17.5–7 |
| [G3.5.6](../books/geometry-3/G3.05-advanced-trigonometric-geometry.md) | Nonregular polygons from prescribed directions | G3.5.5, G3.4.4, G2.13.1–4, A2.21.3 |
| [G3.6.1](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Choosing coordinates that eliminate a constraint | G2.6.1–4, G2.12.2, G2.13.4, G3.1.5, A2.16.4–5 |
| [G3.6.2](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Contact equations and inverse tangency | G2.9.1, G2.9.5, G2.13.2, A2.6.1–2 |
| [G3.6.3](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Polars and reciprocal incidence | G3.6.1–2, G2.9.2, G2.9.5, G2.13.2 |
| [G3.6.4](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Projection and a ratio that survives | G3.2.1, G3.5.1, G3.6.3, G2.5.1, G2.6.2, A2.14.1, A2.14.5 |
| [G3.6.5](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Counting members of a restricted family | G2.10.4–5, G2.11.1, G3.6.2–3 |
| [G3.6.6](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Transformed curves and competing eliminations | G3.6.1–3, G3.6.5, G2.12.2, A2.13.4, A2.16.4–5, G2.9.4–5 |
| [G3.6.7](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Loci with hidden exclusions | G3.6.4–6, G2.10.1–4, G2.11.4 |
| [G3.6.8](../books/geometry-3/G3.06-advanced-coordinate-geometry-loci-and-conics.md) | Uniqueness and geometric feasibility | G3.6.2–7, G3.2.4, G3.5.4 |
| [G3.7.1](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Affine combinations and metric constraints | G3.2.1–2, G2.13.1–5, G3.5.6 |
| [G3.7.2](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Incidence and area in barycentric coordinates | G3.7.1, G3.2.1, G2.13.4, A2.21.2–3, G2.14.2 |
| [G3.7.3](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Equations for circles and perpendiculars in weights | G3.2.2, G3.7.1–2, G2.13.2 |
| [G3.7.4](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Isotomic and isogonal conjugation | G3.2.7, G3.7.2–3, G2.8.3, G2.8.8 |
| [G3.7.5](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Inverse constraints and affine changes | G3.7.1–4, G3.6.4, G2.13.4 |
| [G3.7.6](../books/geometry-3/G3.07-affine-vector-and-barycentric-geometry.md) | Choosing what to preserve | G3.7.1–5, G3.2.5, G3.5.6 |
| [G3.8.1](../books/geometry-3/G3.08-complex-geometry.md) | Angles and the choice of origin | A2.20.1–2, G3.1.1, G3.4.1, G2.13.2–4 |
| [G3.8.2](../books/geometry-3/G3.08-complex-geometry.md) | Unit circles, lines and intersections | G3.8.1, G2.6.3–4, A2.21.3 |
| [G3.8.3](../books/geometry-3/G3.08-complex-geometry.md) | Reflection and centers | G3.8.2, G2.8.1, G3.2.3 |
| [G3.8.4](../books/geometry-3/G3.08-complex-geometry.md) | Complex similarities and orientation | G3.8.1–3, G3.4.3–5, A2.20.5 |
| [G3.8.5](../books/geometry-3/G3.08-complex-geometry.md) | Regular polygons and cancellation | G3.8.1–2, A2.20.3–5, G3.5.5 |
| [G3.8.6](../books/geometry-3/G3.08-complex-geometry.md) | When to leave the circle off center | G3.7.6, G3.8.1–5, G3.3.4 |
| [G3.9.1](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | A reciprocal map motivated by tangency | G2.2.5, G2.12.1, G3.3.3 |
| [G3.9.2](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | Deriving the images of lines and circles | G3.9.1, G2.6.4–7, G2.13.2 |
| [G3.9.3](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | Contacts and chains | G3.9.2, G3.3.3, G3.3.8 |
| [G3.9.4](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | Choosing a pole and scale | G3.9.1–3, G2.2.5, G2.12.5, G3.3.2 |
| [G3.9.5](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | Orthogonal circles and a pole at an intersection | G3.9.1–2, G3.9.4, G3.3.2, G3.3.4 |
| [G3.9.6](../books/geometry-3/G3.09-inversion-and-selected-advanced-circle-transformations.md) | Return to the original figure | G3.9.1–5, G3.3.4, G2.5.1, G3.3.1 |
| [G3.10.1](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Weighted centers and nearest feasible points | G3.2.2, G3.7.1, G2.13.3–5 |
| [G3.10.2](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Balancing directions for sums of distances | G3.1.5, G2.13.2–3, G2.12.3 |
| [G3.10.3](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Existence of a smallest enclosing disk | G3.10.1, G2.6.2–4, G2.13.2–3 |
| [G3.10.4](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Determining contacts and proving minimality | G3.10.1, G3.10.3, G3.7.1–2, G2.8.1 |
| [G3.10.5](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Inscribed figures and active constraints | G3.10.1, G3.10.4, G2.6.2, G2.13.3, A2.21.3 |
| [G3.10.6](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Directional width and rotating enclosures | G3.5.6, G3.10.5, G2.13.3, A2.17.1–2, A2.19.3–5 |
| [G3.10.7](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Area bounds with moving vertices | G3.10.4–6, G3.7.2, G2.13.4, A2.11.3 |
| [G3.10.8](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Symmetric constraints and repeated roots | G3.5.4, G3.6.8, A2.13.1, A2.13.4–5 |
| [G3.10.9](../books/geometry-3/G3.10-geometric-optimization-and-inequalities.md) | Competing extrema and missing endpoints | G3.10.1–8, G3.5.4, G3.6.5–8 |
| [G3.11.1](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Reconstruction from pairwise distances | G2.7.5, G2.13.2, G2.14.1–2, A2.21.1–2 |
| [G3.11.2](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Gram determinants and feasibility | G3.11.1, G2.14.2, A2.21.1–2 |
| [G3.11.3](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Opposite edges, heights and sphere centers | G3.11.1–2, G2.14.1–5, G3.2.1 |
| [G3.11.4](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Face areas, dihedral angles and volume | G3.11.2–3, G2.14.2–3, A2.21.1–2 |
| [G3.11.5](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Volume by comparison of sections | G3.11.3–4, G2.14.4–5 |
| [G3.11.6](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Prismatoids and the middle section | G3.11.4–5, G2.14.4–5, G2.13.4 |
| [G3.11.7](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Feasible packings and sharp bounds | G3.11.2–6, G3.10.3–5, G3.10.8, G2.14.3–5, A2.11.3 |
| [G3.11.8](../books/geometry-3/G3.11-advanced-solid-geometry-and-spatial-reasoning.md) | Ambiguous metric reconstruction | G3.11.1–7, G2.13.2 |
| [G3.12.1](../books/geometry-3/G3.12-geometric-synthesis.md) | Recovering a hidden constraint | G3.2.2–5, G3.3.1–2 |
| [G3.12.2](../books/geometry-3/G3.12-geometric-synthesis.md) | Combining models | G3.4.2–5, G3.5.1–6, G3.7.1–4, G3.10.2, G3.10.6, G3.11.2–6 |
| [G3.12.3](../books/geometry-3/G3.12-geometric-synthesis.md) | Recovering from a stalled approach | G3.3.2–9, G3.6.2–8, G3.8.2–6, G3.9.3–6, G3.10.9 |
| [G3.12.4](../books/geometry-3/G3.12-geometric-synthesis.md) | Timed mixed practice and validation | G3.12.1–3, all earlier core sections |

## Chapter acceptance · both tests must pass

Use this with [the full authoring checks](../AUTHORING-STANDARD.md#15-the-model-volume-geometry-ii-owner-2026-12-05). The packet should answer these questions with actual section and item IDs. A missing item means the evidence is pending.

| Test | Required evidence | Send back for revision if… |
|---|---|---|
| Mathematical advance | Cite the strongest matching G2 result or earlier G3 problem. State the stronger claim, its hypotheses and the derivation. Include a variation testing the delicate step. | Only the numbers, diagram complexity or contest rating changed. A named formula is quoted where the student needs the proof. |
| Strategic advance | Show a motivating question, a direct use, a changed or hidden use and a genuinely independent transfer. Include a comparison of viable starts and what each introduces or removes. | The heading, statement, figure or first hint supplies the decisive choice. The alternative route is dismissed without showing its cost. |
| Validity | Name the intermediate claim left for the student. For a locus, prove the reverse inclusion. For an extremum, give a bound and a witness or prove non-attainment. Check applicable orientation, signs, branch and boundary cases. | Squaring, division, reflection or a diagram silently selects a case. A computed candidate has no realization. |
| Transfer and progression | Interleave the Review. Require the Challenge set to combine earlier work with the new mathematics. Inspect a delayed task with the original cues removed. Use the §11 and §15 difficulty checks separately. | All late work can be solved by repeating the last Example or all new mathematics is confined to optional material. |
| Editorial and technical | Read the chapter in sequence. Validate prerequisites, keys, diagrams, LaTeX, placement and grading by the existing gates and phone/desktop preview. Record checks performed, open issues and owner decision separately. | A route relies on a later proof, an optional result or an unverified diagram. Calculations pass but the chapter lacks one of the two advances. |

A short exact-answer problem can still demand a substantial argument. Let the reader attempt the intermediate claim before opening the solution. Use written work or a proof item where appropriate. The numerical grader cannot certify reasoning. Technical verification, editorial review, owner approval and observed learner performance remain separate stages.

**Design the progression before selecting archive items.** Begin with a visible obstruction, ask for a prediction, then derive the result and use it directly. Change one condition that breaks a tempting shortcut. Remove the cues in a fresh problem and revisit the decision later with a different target. Record the earliest sufficient tools, the first choice, a plausible alternative and the check that could invalidate the solution.

| Delayed transfer | What changes | What an independent solution must establish |
|---|---|---|
| 1.5 → 10.2 → 12.2 | A straight path becomes a weighted sum, then a spatial minimum. | Supply directions that cancel and a valid equality point, or explain why a vertex takes over. |
| 2.3 + 3.2 → 12.1 | Signed pedal data become ordinary areas on two figures. | Find both loci and test a point on the branch that squaring could obscure. |
| 3.6 → 4.6 → 8.4 | A shared point becomes a candidate map center, then the handedness changes. | Verify the actual ordered images. Concurrency alone cannot certify a direct map. |
| 6.3 → 9.5 → 12.3 | A contact condition becomes a constraint on a transformed circle. | Distinguish the polar line from the inverse point, recover contacts and explain exceptions at the pole. |
| 7.4 → 8.6 | A ratio constraint is followed by an angle target. | Decide when a change of model is worth the conversion. Give a second viable start. |
| 5.6 → 7.1 → 10.6 → 12.2 | A closed edge path becomes a diagonal, a width and then a tilted enclosure. | Reconstruct the ordered edges and prove which projected lengths survive a change of plane. |
| 3.8 → 4.6 → 9.3 | Contact data become a correspondence and then a transformed strip. | Select the allowed side and recover every contact after changing models. |
| 10.5 → 11.7 | Lines become face planes. | Identify active contacts and check every unused face before claiming a packing. |

**Assessment roles.** Use the Volume III Mixed role in the authoring standard for independent delayed transfers. Mark these items explicitly in the author packet and interleave them in the existing unlabeled Review or Challenge pages. Keep the role invisible to the student. This proposal uses the existing renderer. No extra page or duplicate placement is assumed. Chapter Review checks recognition, Challenge combines ideas and Mixed reaches back to a previous chapter. For G3.1 use G2 as the source of a delayed choice. In G3.12 prove and compare routes untimed before a fresh timed set. Reserve separate unseen problems covering all twelve chapters for the cumulative review.

Classify each item by its shortest complete route. Record G2-sufficient practice, a genuine G3 dependency or competing G3 routes. A late set must include an uncued use of its new mathematics and a changed-condition task. A short prerequisite solution counts as strategic judgment, never as sole evidence for the mathematical advance.

## Review gate

The twelve-chapter sequence and the assessment arrangement are ready for owner review. Review the [dense lesson plans and separate reasoning criteria](G3-PILOTS.md) before drafting. After approval, start with G3.2.2–3 from the held draft and a contrasting G3.9 inversion pilot. Compare a direct and an independent use, a failed approach and a changed hypothesis with verified solutions in each. For an early inversion pilot supply the contact distinctions from G3.3.3 and G3.3.8, then retest in book order. These are proposed checks for future writing. Further writing awaits owner review.
