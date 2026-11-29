<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 5

# Production batch 5: maps, vectors and space (G2.12, G2.13, G2.14)

The third and last internal batch of Geometry II's completion (authorized by the owner on 2026-11-28; batches 3 and 4 are complete). The standard is AUTHORING-STANDARD.md with §12 (competition purpose) and §13 (instructional development); G2.9–G2.11 are the most recent models. After this batch comes the whole-volume review for the owner; no other volume starts.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **G2.12** Geometric Transformations and Similarity Maps | Which motion of the plane makes this figure simpler? | Dilations (negative factors, centers of homothety); translations and rotations (moving a segment next to another; $60^\circ$ and $90^\circ$ rotations in equilateral and square configurations); reflections and shortest paths; compositions (two reflections make a rotation or a translation; rotations about different centers); the area law and centers of similarity; constructions as reasoning (second pass); rolling and folding. | Motions are additions and scalings of displacements: vectors (G2.13). |
| **G2.13** Vectors, Dot Products and Analytic Geometry | What can be computed from displacements alone? | Vectors and linear combinations (points against free vectors, the section formula again, external division); the dot product from the law of cosines, with perpendicularity and angles; projections, feet and reflections; the determinant as signed area, collinearity and the shoelace formula; vector proofs with a chosen origin (Varignon, centroid, orthocenter from the circumcenter). | The same tools in three dimensions (G2.14). |
| **G2.14** Three-Dimensional Analytic Geometry and Advanced Solids | How are spatial figures set in coordinates? | Lines and planes (normal vectors, skew lines, coplanarity); the cross product and triple product (normals, areas, volumes); angles and distances (point to plane, skew lines); cross-sections and nets; similar solids and frustums, inscribed spheres; $3\times3$ matrices (extension); spheres and their plane sections, quadric surfaces (second pass). | Geometry III. |

## 2. Dividing overlapping material

- **Rotations**: G2.11 describes rotation about the pole as adding to $\theta$ (no map); G2.12.2 owns rotation as a map, and the triangles with vertices on concentric circles (`2025-amc-12b-25`, `2012-aime-i-13`, set aside in G2.11) are placed there.
- **Reflections and unfolding**: G2.10.5 unfolds a bouncing path (coordinates, forward reference); G2.12.3 owns reflections and shortest broken paths in the plane; G2.14.4 owns unfolding the surface of a solid (nets).
- **Dilations**: G2.10 (a midpoint locus) and G2.9 (the ellipse as a stretch) mention them; G2.12.1 owns the dilation, G2.12.5 its area law and centers of similarity.
- **The section formula and $P=A+t(B-A)$**: G2.8.2 proves the section formula, G2.10.2 parametrizes lines; G2.13.1 restates both in vector language and adds external division, without re-deriving.
- **The dot product**: G2.11.7–G2.11.8 use only the coordinate expression with its law-of-cosines meaning; G2.13.2 owns the dot product.
- **Signed area**: the shoelace formula is used in earlier chapters as a computation; G2.13.4 owns the determinant, orientation and the proof of the shoelace formula.
- **Spherical coordinates**: G2.11.7 (extension); G2.14 uses Cartesian coordinates and cites G2.11.7 only for latitude problems.
- **Matrices**: A2 owns $2\times2$ matrices; G2.14.6 (extension) adds only the $3\times3$ determinant and composition needed in space.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Similar triangles, ratio of areas | G1, G2.1 | G2.12.1, G2.12.5 |
| Congruence, isosceles and equilateral triangles; angle chasing; cyclic quadrilaterals | G1, G2.3 | G2.12.2–G2.12.4 |
| Tangent lines, common tangents | G2.4, G2.6 | G2.12.3, G2.12.7 |
| Law of cosines, sine area | G2.7 | G2.12.2, G2.13.2 |
| Section formula, centroid, orthocenter | G2.8 | G2.13.1, G2.13.5 |
| Lines and circles in coordinates, point–line distance | G2.6 | G2.13.3 |
| Parametric lines | G2.10.2 | G2.13.1, G2.14.1 |
| Polar form, rotation as adding to $\theta$ | G2.11 | G2.12.2 |
| $2\times2$ matrices and determinants | A2 | G2.13.4, G2.14.6 |
| Pyramids, cones, spheres, basic volumes | G1 | G2.14 |

## 4. Shape

| Chapter | Sections | Second pass / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| G2.12 | 7 | G2.12.6 (second pass) | 18–24 | 12–14 | 6 |
| G2.13 | 5 | — | 16–20 | 12–14 | 6 |
| G2.14 | 7 | G2.14.6 (extension), G2.14.7 (second pass) | 18–24 | 12–14 | 6 |

The specification's transfer checks: 2026 AIME I 5 and 10 (G2.12.4: recover an angle or translation and choose the valid orientation); 2026 AIME I 12 and II 12 (G2.14.1–G2.14.3: construct coordinates and verify equal face distances).

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| G2.12 | S4 written and verified | 64 items; 7 figures; `verify/g2_12.py` 49 values. The transfer checks 2026 AIME I 5 (Example) and 10 (Challenge) are placed; 2007 AIME II 11's rolling count is the chapter's warning about tracking the turning of the contact direction. |
| G2.13 | S4 written and verified | 67 items; 20 figures (arrows and bold vector labels added to `figlib.py`); `verify/g2_13.py` 65 values. Opens with 2018 AMC 12A 23 and finishes it in G2.13.1; the dot product is discovered from the law of cosines, the determinant from the box method; G2.8's $H=A+B+C$ is cited and extended to $OH^2=9R^2-\sum a^2$. |
| G2.14 | S4 written and verified | 71 items; 21 figures (an oblique projection matching the contest diagrams); `verify/g2_14.py` 67 values. Opens with 2011 AIME I 13 (the hanging cube) and finishes it in G2.14.3; the thread is the height function (a plane's height, or a signed distance, is linear), which carries the pillars, the cross-section procedure, balanced planes and the transfer problem 2026 AIME I 12. 2012 AIME I 8 is placed as a frustum lying on its side, so no calculus is needed. G2.14.6 is short and Optional. **Batch 5 complete; Geometry II is fully written.** |
