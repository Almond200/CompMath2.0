<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 3

# Production batch 3: polygons and triangle metrics (G2.1, G2.7, G2.8)

The first internal batch of Geometry II's completion, authorized by the owner on 2026-11-28 after the pilot phase was approved ("complete all remaining Geometry II chapters autonomously, using internal batches of three to five chapters, with mathematical verification, prerequisite checks, regression testing and separate commits for each chapter"). The remaining chapters are G2.1 and G2.7–G2.14:

| Internal batch | Chapters | Theme |
|---|---|---|
| **B3** (this file) | G2.1 Polygons; G2.7 Law of Sines and Law of Cosines; G2.8 Triangle Centers, Cevians and Concurrency | lengths, angles and areas in polygons and triangles |
| B4 | G2.9 Conics; G2.10 Parametric Equations; G2.11 Polar Coordinates | curves as equations |
| B5 | G2.12 Transformations; G2.13 Vectors; G2.14 Three-dimensional Geometry | maps, vectors and space |

After B5, a whole-volume review goes to the owner. The standard is AUTHORING-STANDARD.md, with G2.2 (approved prototype) as the benchmark and G2.3–G2.6 as the batch-1 model; depth, practice quantity (§11) and UI conventions are kept.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **G2.1** Polygons | How does symmetry turn a polygon into triangles you know? | Regular polygons: center, circumradius, apothem, $K=\frac12Pa$; interior, exterior and central angles; hexagons, octagons and dodecagons as equilateral, right isosceles and $30^\circ$ pieces; the shared-angle area ratio ("bird-head" model); pentagons, pentagrams and equiangular hexagons; incidence counting and regions. | Circles hidden in polygons lead into G2.2. |
| **G2.7** Laws of Sines and Cosines | How do three sides and three angles constrain each other without a right angle? | Data and solvability; the sine area formula; the law of sines and the extended law ($2R$); the law of cosines; SSA; Heron and $r,R$; cevians, Stewart by cosines, Bretschneider (the G2.5.6 commitment); choosing the law; trigonometric Ceva and extremes. | Trigonometry gives lengths; G2.8 asks where special lines meet. |
| **G2.8** Triangle Centers, Cevians and Concurrency | How does a condition locate a point? | The four centers; angle-bisector ratios and mass points; Ceva and Menelaus with converses; metric cevians (Stewart, medians, bisector length); area methods; Euler line, excenters, nine-point circle; Viviani and projections; symmedians and isogonal reflection. | Coordinates (G2.9 onward) make loci systematic. |

## 2. Dividing overlapping material

- **Stewart's theorem.** Proved in G2.5.4 with two right triangles. G2.7.8 re-derives it from the law of cosines in a few lines, as a comparison, and does not restate it as new. G2.8.4 uses it (citing G2.5) for medians and bisector lengths.
- **Heron's formula.** Stated in G1.6.5; G2.7.7 proves it from the sine area formula and the law of cosines. G2.5.6 used it as given.
- **Bretschneider's formula.** G2.5.6 quotes it as enrichment; G2.7.8 proves it (the G2.7.8 specification records this commitment) and places `2011-amc-12a-24` (forward row F1 in the G2.5 packet).
- **Angle-bisector theorem.** G1.6.2 states the incenter; G2.8.2 proves the ratio theorem and its external version; G2.7.8 compares the sine-law proof.
- **Trigonometric Ceva.** G2.7.10 derives it from the law of sines and ordinary Ceva, so ordinary Ceva must be available: G2.7.10 proves Ceva's area form in one paragraph (as G2.8.5 does fully) or cites G2.8. Decision: G2.7.10 states trigonometric Ceva with the area proof of ordinary Ceva inlined in two lines, and G2.8.3 cites it as the trigonometric form.
- **Centers.** G1.6 constructs the four centers; G2.8.1 recalls existence briefly and spends its time on location in acute, right and obtuse triangles and on metric relations; G2.3/G2.4 used the orthocenter's cyclic quadrilaterals, which G2.8 cites.
- **Regular polygons in circles.** G2.1 works with circumradius and apothem by triangles (no trigonometry beyond special angles); G2.7.4 revisits chords $2R\sin\frac{180^\circ}n$. G2.5 used Ptolemy in regular polygons; G2.1 does not need Ptolemy.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Polygon angle sums; regularity | G1.7.1 | G2.1 |
| Area by shared heights, ratios, decomposition | G1.5.1, G1.5.5 | G2.1.4, G2.8 |
| Special right triangles; Pythagoras | G1.4 | G2.1, G2.7 |
| Similarity | G1.3 | all |
| Centers, incircle, $K=rs$, Heron (statement) | G1.6 | G2.7.7, G2.8 |
| Counting pairs, $\binom n2$ | C1.2 | G2.1.8 |
| Acute trigonometry, special values | A2.15 | G2.7, G2.8 |
| Sine and cosine of obtuse angles ($\sin(180^\circ-\theta)$, $\cos(180^\circ-\theta)$), identities | A2.16, A2.18 | G2.7 |
| Inscribed angles, cyclic quadrilaterals | G2.2–G2.4 | G2.7.4, G2.7.8, G2.8.6 |
| Ptolemy, Stewart | G2.5 | G2.7.8, G2.8.4 |
| Coordinates and vectors in the plane (Euler line by vectors, second pass) | G1.8, G2.6 | G2.8.6 |

## 4. Shape

| Chapter | Sections | Second pass | Practice | Review | Challenge |
|---|---|---|---|---|---|
| G2.1 | 8 | — | 18–22 | 12–14 | 6 |
| G2.7 | 10 | — | 20–25 | 12–15 | 6–7 |
| G2.8 | 8 | G2.8.6 | 18–22 | 12–14 | 6 |

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| G2.1 | S4 written and verified | 60 items (9 Examples, 8 Checkpoints, 24 Practice, 13 Review, 6 Challenge); 7 figures; `verify/g2_01.py` 50 values; `2023-smt-geometry-5` key was disputed (official $64\sqrt3$, stored $\sqrt{643}$); corrected by Codex, 2026-11-28 |
| G2.7 | S4 written and verified | 68 items (11 Examples, 12 Checkpoints, 24 Practice, 14 Review, 7 Challenge); 11 figures; `verify/g2_07.py` 65 values; no disputed keys. The drafting notes ([B3-G2.7-notes.md](B3-G2.7-notes.md)) are superseded by the [packet](../packets/G2.7.md) |
| G2.8 | S4 written and verified | 63 items (12 Examples, 9 Checkpoints, 22 Practice, 14 Review, 6 Challenge); 11 figures; `verify/g2_08.py` 61 values; two keys were disputed (`2012-hmmt-november-general-9`, `2013-smt-general-24`); corrected by Codex, 2026-11-28. The packet gives each section one purpose, so the bisector theorem and Ceva are not taught twice. **Batch 3 complete.** |
