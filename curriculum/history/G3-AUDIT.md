# Geometry III · prerequisite boundary and audit

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Geometry III is written and live since 2026-12-23. The text below is of 14 December 2026.

**For review · 14 December 2026.** [Proposed architecture and dependencies](G3-ARCHITECTURE.md) · [Review standard](../AUTHORING-STANDARD.md#121-from-geometry-ii-to-geometry-iii-owner-2026-12-14)

**Finding.** G3.1 is a strong transition after focused revision. The existing G3.2 manuscript has a real mathematical core but spends too long rediscovering G2. The sharpest risks in the original numbering were G3.6, G3.9 and G3.4. Their original outlines devote central sections to methods already derived in G2. Move their strongest new mathematics to the center of the course. The [current revision and crosswalk](G3-ARCHITECTURE.md) expand that original ten-chapter design to twelve. Further drafting awaits review.

## Evidence and limits

The evidence table and §2 retain the original chapter numbers so the source comparison can be reproduced. The topic map and §3 use the revised numbering.

The baseline is the [approved G2 teaching files](../../js/data/curriculum/geometry-2/) on main at `4364f9dc`, including problems and worked solutions. An inventory across 14 chapters found 97 sections, 165 Examples, 149 Checkpoints, 307 Practice, 176 Review and 82 Challenge items. The comparison below uses the actual derivations and selected exercises, including material beyond the section titles. This is a curriculum audit, not an independent regrading of G2.

| Material examined | Evidence available | Limit of the verdict |
|---|---|---|
| G3.1 | Original chapter on main, then the [focused revision](../../js/data/curriculum/geometry-3/g3.01.js) in this review. Both have six sections, 12 Examples, 7 Checkpoints and 6 Challenge problems. Practice grew from 15 to 19 and Review from 12 to 13. | Authored and checked. Owner review and learner evidence are distinct from code checks. |
| G3.2 | [Pre-pause branch manuscript](https://github.com/Almond200/CompMath2.0/blob/bc0c4be9/js/data/curriculum/geometry-3/g3.02.js) and its placement packet. Six sections, 12 Examples, 5 Checkpoints, 18 Practice, 12 Review and 6 Challenge problems. | Authored on a separate branch before the pause. It is absent from main and excluded from the architecture proposal's preview. Reuse selectively after review. |
| G3.3 | Six-section specification, partial working prose, seven opening/first-section items and a provisional list of 12 Practice, 9 Review and 6 Challenge archive candidates. | No complete teaching file, diagram set, assembled mixed sets or verified chapter. Selections are leads. |
| G3.4–G3.10 | All seven original specifications, including practice directions, extensions, transfer notes and named benchmarks where present. | No new-curriculum manuscripts or actual Practice, Review or Challenge sets to assess. Design judgments only. Old live lessons with similar codes are not evidence. |

## 1. Topic map · where G2 ends

The second column is for a brief recall or a reference when needed. The last two columns are proposed G3 outcomes. An outcome counts only once a lesson develops it and a problem tests it without giving away the first move.

| Topic | Already taught or assumed | New mathematics to establish | Independent decision |
|---|---|---|---|
| Angles and cyclicity | [G2.3](../../js/data/curriculum/geometry-2/g2.03.js) equal and supplementary angles, [G2.4](../../js/data/curriculum/geometry-2/g2.04.js) converses and tangent tests | G3.1 proves the directed chord criterion modulo a half turn, including its exclusions. | Choose a chord, transfer a turn across a change of order, recover the ordinary angle. |
| Building a figure | G2.12.1–6 similarity, center finding, two reflections, composition, moving lengths, shortest paths | G3.1 couples oriented constructions with an equality proof. G3.4 establishes the fixed center of a direct similarity that changes both lengths and directions. | Specify the desired image before drawing, choose the correspondence, reject a wrong sense of rotation. |
| Distance minima | [G2.5](../../js/data/curriculum/geometry-2/g2.05.js) Challenge `ch-fermat` gives the Ptolemy bound and necessary arc/segment condition | G3.1.6 constructs and proves interior attainment and treats the vertex regime. | Separate a universal lower bound from a feasible equality case. Use a projection bound when the construction leaves the region. |
| Division and area | G2.8.2–5 mass points, signed Ceva/Menelaus, cevian shares. G2.13.1,4 affine averages and determinants | G3.2 defines normalized signed area coordinates, proves uniqueness and the external division rule. G3.7 introduces homogeneous triples and derives incidence and metric tests on them. | Detect cancellation, a negative weight or a direction with no finite intersection. |
| Centers and metrics | [G2.8](../../js/data/curriculum/geometry-2/g2.08.js) Euler line, excenters, nine points, isogonals, symmedians. [G2.13](../../js/data/curriculum/geometry-2/g2.13.js) squared distances and $OH^2$ | G3.2 derives the weighted power identity and $OI^2$, $OI_a^2$ with opposite signs. | Choose the origin and weights that eliminate the vertices. Decide whether the given radii are possible. |
| Pedal geometry | G2.5.4 proves Simson, G2.8.6 proves the nine-point theorem, G2.8.7 covers projections | G3.2 relates signed pedal area to power, recovering collinearity as a zero and the change of orientation beyond the circle. | Read a locus from an area and keep both signs where ordinary area hides them. |
| Ratio loci | [G2.6.8](../../js/data/curriculum/geometry-2/g2.06.js) `ex-apollonius` solves a fixed 2-to-1 case | G3.2 proves the general internal/external diameter rule and its converse, including the perpendicular bisector exception. | Intersect a ratio locus with another restriction. Check both centers for a prescribed circumradius and distinguish positions from values. |
| Power and circle systems | [G2.2](../../js/data/curriculum/geometry-2/g2.02.js) signed power. G2.4 converses. G2.6.7 and `r-radical` already subtract equations, including disjoint circles. G2.6.10 gives both tangent lengths. | G3.3 proves radical-center alternatives, constructs coaxial families and interprets a shared power geometrically. | Pick two useful pairs, invent a third circle or skip it when a common tangent is enough. |
| Chord and cevian products | G2.5 proves Ptolemy, its inequality and converse, and Stewart. G2.7 already eliminates a cosine across a cevian. | G3.3 derives a product on a deliberately constructed system. G3.5 eliminates scales across a whole circuit. | Decide whether two products use the same secant, or whether a diagonal or signed ratio is cheaper. |
| Trigonometric transfer | [G2.7.10](../../js/data/curriculum/geometry-2/g2.07.js) proves **interior trigonometric Ceva and its converse**. G2.8.3 already uses signs. | G3.5 derives oriented sine ratios, trigonometric Menelaus and the finite versus parallel alternatives for external Ceva. | Identify a transversal or a pencil of lines from the data, recover the right branch, check closure. |
| Angular sums and extrema | [G2.1](../../js/data/curriculum/geometry-2/g2.01.js) polygons, G2.7.2–10 radii, SSA and optimization. A2.16–19 identities and branches | G3.5 derives a scale-free relation across multiple circumcircles and a sharp bound on a restricted angular family. | Parameterize the actual feasible set and distinguish an attained extremum from a limiting value. |
| Conics and transformed intersections | G2.6 axes, [G2.9.5–7](../../js/data/curriculum/geometry-2/g2.09.js) discriminants, degree loss, tangency and rotation. Even `ch-hmmt25` uses a family through four intersections. | G3.6 derives a contact chord and a reversible reduction of two transformed equations. | Choose the relation to eliminate, restore cancelled branches, verify all intersections in both original curves. |
| Families and tracing | [G2.10.6](../../js/data/curriculum/geometry-2/g2.10.js) counts members and finds the sliding-ladder envelope. [G2.11](../../js/data/curriculum/geometry-2/g2.11.js) equivalent polar descriptions and intersections | G3.6 classifies changes in **admissible** member count under a clipped or non-injective parameter. | Distinguish root, member and point. Recover witnesses for a locus and test excluded parameters and endpoints. |
| Complex geometry | G2.13 vectors, projections and area. [A2.20](../../js/data/curriculum/algebra-2/a2.20.js) conjugates, rotations, unity sums | G3.8 derives chord, reflection and intersection formulas on a normalized circle and a geometric distance sum. | Decide what to normalize, when the metric survives, and when a homogeneous or real vector calculation is shorter. |
| Inversion | G2.2 power, G2.12 similarity, G3.3 circle systems | G3.9 proves reciprocal distance, image laws and preservation of angle magnitude away from the center. | Choose the pole and radius, recognize a bad inversion, reconstruct the original contact and length. |
| Spatial metrics | [G2.14.1–5,7](../../js/data/curriculum/geometry-2/g2.14.js) normals, skew distances, triple product, sections, spheres and $3V=rS$ for tangential polyhedra | G3.11 reconstructs an edge Gram matrix, proves the determinant volume formula and gives a constructive feasibility test. | Distinguish a valid tetrahedron from individually plausible triangles. Check signs and degeneracy before extracting a volume. |
| Spatial comparison | G2.14 nets, frustums, sections and distances | G3.11 derives a section-area law and a volume comparison, then establishes a contact bound with an actual packing. | Choose a slicing direction or metric representation, identify every active constraint, exhibit a witness. |
| Synthesis | G2 already mixes techniques and compares solutions. | G3.12 requires new intermediate deductions linking results from different G3 chapters, with converses or sharp equality conditions. | Diagnose a stalled route, switch models, and defend completeness before timed work. |
| Orthic triangles and linked circles | G2.5 Simson and G2.8 nine points | G3.2.6 derives orthic perimeter and G3.3.6 proves a three-circle incidence. | Choose a projection or a circle and test altered point order. |
| Contact and projection | G2.6 and G2.9 tangents, G2.11 polar coordinates | G3.6.3–4 derive reciprocal incidence and fractional-linear projection. A polar line is distinct from polar coordinates. | Recover a missing contact or ratio and detect an excluded image. |
| Conjugation | G2.8 conjugate directions and G3.2 signed weights | G3.7.3–5 turn three cevian relations into a point map and derive its exceptional set. | Decide whether an apparent image is finite and recover an inverse locus. |
| Cevian products | G2.2 signed power, G2.8 angle bisectors and symmedians | G3.2.7 combines a chord product with a second similarity at the arc midpoint. | Remove a bisector condition and identify the information lost. |
| Inverse contacts | G2.6 tangents and G2.12 homothety | G3.3.8 eliminates an unknown center and radius with signed line and circle constraints. | Enumerate contact types before squaring, then check segments and containment. |
| Nonregular polygons | G2.1 angle sums, G2.13 vectors and oriented area | G3.5.6 recovers side lengths and area from edge directions. G3.10.6 develops support widths. | Detect a closed path in the wrong order or a rotation that changes the limiting width. |
| Optimization | G2.12 reflection, G2.13 dot products, G3.5 feasible angles | G3.10 develops weighted balance, supporting lines, minimal enclosing disks, area bounds and a repeated-root argument for symmetric constraints. | Construct a sharp bound from active constraints and reject a non-attainable candidate. |
| Polyhedra | G2.14 sections and frustums | G3.11.6 derives a three-section volume formula for prismatoids. | Choose the levels where the law must be split. |

## 2. Chapter audit · before changing the specifications

### G3.1 · Keep the chapter, refine the transition

The opening paired a chord angle and a length effectively, but its immediate diameter choices disclosed the construction. The $3,4,5$ rotation is essentially the $8,6,10$ opening of [G2.12](../../js/data/curriculum/geometry-2/g2.12.js) at a different scale. The original §5 had two good route comparisons but only two independent applications. The original proof moved from a necessary arc condition to an interior solution too quickly.

**Disposition.** The focused pass postpones the choices to §3, makes both turns visible, and inserts three uncued problems into §5. A moving chord, two square centers and a forced path equality test different decisions. In §6 the diagonal crossing, second intersection, impossible point order and orientation of the image each get a justification. A fourth addition, p-limit, removes the reflected equality point and proves the actual endpoint minimum. The delayed r-pair requires the reader to find a center and a chord from different clues. The original mixed Review and Challenge items remain, including the three-power and second-circle problems. The transition now meets both design tests. Since §6 is second-pass material, the core advance is the directed chord criterion and its use across changed order.

### G3.2 · Retain the metric core, redesign the weaker middle

The separate draft already derives normalized weights in §1 **before** using them. That resolves the apparent dependency in the outline. Its weighted-square derivation of Euler's incenter and excenter relations is substantial. The general ratio locus and `p-radius` keep both circumcenters. The opening cancellation, however, is explicitly anticipated by G2.12 `ex-hmmt15`, down to the arbitrary shared point and the area factor $1/9$. Simson, nine points, median sums and a reflection minimum occupy too much of sections 3–5. The opening should acknowledge that recall.

Practice `p-sum` exploits complementary areas. Review `r-cancel` eliminates a dot product and `r-short` distinguishes distance to a line from distance to a segment. Challenge `h-two` constructs a second circle and checks the converse. Keep these. Replace routine repetition with the signed pedal-area law, an inverse center or area locus, and an uncued metric problem requiring feasibility. Defer zero-total triples and their interpretation to G3.7.2. **Partial pass** pending those changes. The existing answer checks establish arithmetic, not readiness under this standard.

### G3.3 · Promote systems above two-circle calculation

The three-contact opening and the proposed nine-circle count are promising. The first working examples extract a line and a power difference. But two-circle subtraction, disjoint axes, common tangents and the converse of power are already in G2. The proposed selection has **no archive placement in §2**, the very section introducing systems. Several packing candidates could be finished with a G2 right triangle.

Keep the equal-power discovery brief. Require an original construction with a nonintersecting coaxial family, a triple with no finite common point and a hidden third circle in mixed work. The nine-circle maximum needs both a bound and a configuration with no extra coincidences. Keep Descartes optional. No candidate count or draft derivation establishes a completed chapter.


### G3.4 · Rebuild around the unknown center

The outline spends its first two sections on turns and homothety and much of §4 on reflections and folding, all substantial G2.12 content. The complex multiplier arrives ahead of G3.7. Keep the cyclic segment problems. Start with two ordered pairs that differ in length and direction. Give a synthetic center construction with a fallback when a circle construction collapses. Require an explanation of the identity and translation exceptions. A later unlabeled problem should force the correspondence before students can choose between similarity and Ptolemy.

### G3.5 · Make the signs and closure the new work

The old §3 promises both theorems but develops mostly interior concurrency. G2.7.10 already proves this, uses its converse and solves a missing angle. The proposed golden-ratio and basic area exercises also duplicate G2.1 and G2.7. Preserve the network idea. Require signed external cases, a derived collinearity criterion, a parallel counterexample to an overstrong converse and elimination across distinct circumradii. Reserve roots of unity for G3.7. A mixed problem should have an attractive but invalid supplementary branch. A separate extremum needs the complete feasible interval.

### G3.6 · Highest duplication risk

The outline makes transformed intersections and uniqueness an extension, while axis choice, the elementary discriminant, focus-distance paths, polar intersections and a familiar envelope occupy the core. G2.9 even handles the failure of a quadratic coefficient and G2.10 already treats a sliding segment. Bring the inverse problem into the core. Derive the chord of contact of two tangents, then analyze restricted families where a root count alone gives the wrong answer. Require a transformed intersection solved by both direct elimination and a structural reduction. Record the exact rejected branch. Retain polar or parametric notation only if it simplifies a real restriction.

### G3.7 · Original recommendation to keep two parts together (superseded)

The first two outline sections repeat G2 vector operations and the new G3.2 definition. The complex half risks compressing several new proofs into a formula list. Use the saved space for incidence versus metric in affine coordinates, then unit-circle lines, intersections and reflection. The hinge is what survives a change of representation. Preserve the final comparison section. If a reader cannot derive the chord and reflection laws and solve one transfer task for each, drop an enrichment sum before compressing those proofs. The first review deferred a split. The expanded scope now calls for separate chapters as explained in §3.

### G3.8 · Keep, with an explicit return journey

The outline has the clearest new tool. Its risk is listing image rules before a useful question and silently losing the contact at the inversion center. Begin with a chain between two tangent circles. Separate a contact at the pole from one elsewhere. Require a proof of the metric identity and the image laws in both directions. In mixed work give a plausible case where a power product is faster. Recover the original distances, order and contacts. A diagram of two parallel lines alone does not establish the original configuration.

### G3.9 · Put reconstruction before formulas

The old first five sections repeat much of G2.14, including a proof of skew distance, the triple product and the insphere identity. The real advance in §7 comes too late. Move a constructive Gram test to the beginning, and make all six edge lengths, face geometry and volume part of one reconstruction. Distinguish parallelepiped volume squared from tetrahedron volume squared. Preserve the section and packing extension as core comparisons. Test an impossible collection of pairwise data as well as a sharp bound that can be realized.

### G3.10 · Make success depend on G3

Backward planning, recovery and delayed timing are worth keeping. The old specification could be satisfied by difficult G2 problems alone. Require a derivation bridging at least two G3 results, such as a pedal-area restriction becoming a power system, and a proof that candidates lift back to the original geometry. Assess a stalled approach by the missing condition the replacement resolves. Use fresh problems for timed work and reserve a separate cumulative review. No speed result can compensate for a missing converse.

## 3. Decisions after independent review

**Prerequisite check.** The approved books include second-pass topics. Previous drafts used some of them as required inputs. G3.2 supplies the short excenter and orthocenter arguments, G3.6 derives the specific rotated and parameter equations it uses, G3.7 derives the needed affine dependence, G3.10 brackets positive roots locally and G3.11 uses the scalar triple product for Gram volume. These bridges support readers who skipped the extensions. They earn no extra credit toward the new mathematics. The four-point conic family is in G2.9 Challenge `ch-hmmt25`. The earlier citation to `ch-cmimc17` concerned a directrix.

1. Keep G3.1 and the core requirement to establish attainment. A restricted path and the uncued midpoint problem now test the core. The extra vertex-threshold exercise stays in the optional pilot. Preserve the optional long proof.
2. Add orthic metrics, a three-circle incidence proof and indirect similarities in G3.2–4. Extend G3.5–6 to direction constraints, concrete contact duality and projection ratios with useful inverse problems.
3. Split the two representations. Proving the exceptional cases of the conjugation maps in G3.7 and deriving reflection and center equations in G3.8 each need practice and independent transfer. Keep a shared comparison at the end of G3.8.
4. Expand G3.9 beyond chains. Give G3.10 its own mathematical core through extremal contact arguments. Require the distinction between a supporting bound and an actual placement in G3.11. Keep G3.12 and the cumulative review separate.
5. The [current section map](G3-ARCHITECTURE.md) supersedes the first allocation. [Stress tests](G3-STRESS-TESTS.md) support the design but do not certify any unwritten lesson.
