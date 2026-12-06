<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 4

# Production batch 4: curves as equations (G2.9, G2.10, G2.11)

The second internal batch of Geometry II's completion (authorized by the owner on 2026-11-28; batch 3, G2.1, G2.7 and G2.8, is complete). The standard is AUTHORING-STANDARD.md with §12 (competition purpose): G2.2 is the benchmark, and G2.7 and G2.8 are the most recent models (verification by coordinates, one purpose per section, every synthetic proof with a figure).

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **G2.9** Conic Sections and Algebraic Loci | Which curves does a distance condition draw, and how do lines meet them? | Parabola (focus–directrix), ellipse (sum), hyperbola (difference) with derivations and converses; the ellipse as a stretched circle (areas $\pi ab$, affine arguments); completing squares and classification; intersections and tangency by the discriminant (tangent condition $k^2=a^2m^2+b^2$), extremes by tangency or Cauchy–Schwarz; reflective properties by distance minimization (extension); rotation of axes, the invariants $A+C$ and $B^2-4AC$ (second pass). | A curve can also be traced by a moving point (G2.10). |
| **G2.10** Parametric Equations and Curves | How does a moving point describe a curve, and what does the parametrization add? | Parametrization and elimination with domains; lines and segments; trigonometric parametrizations and auxiliary angles; restrictions and tracing; motion (meetings, closest approach as a quadratic in time); families and envelopes (second pass). | Radial structure suggests polar coordinates (G2.11). |
| **G2.11** Polar Coordinates and Polar Graphs | What does a direction-and-distance description make easy? | Polar coordinates and equivalent representations; lines and circles; graphing (roses, limaçons, spirals); intersections and the triangle area $\frac12r_1r_2|\sin(\theta_1-\theta_2)|$; polar conics $r=\frac{ed}{1+e\cos\theta}$; radial distance and sectors; cylindrical and spherical coordinates (extension); signed-radius metrics and exact shared regions (second pass). | Maps of the plane (G2.12). |

## 2. Dividing overlapping material

- **Parametrization of the ellipse** $(a\cos t,b\sin t)$: G2.9.2 mentions it only as the stretch of the circle (no parameter); G2.10.3 owns it.
- **Tangent lines by the discriminant**: G2.9.5 owns it for conics; G2.10 uses it for moving lines only by citation.
- **Polar form of conics**: G2.11.5 owns $r=\frac{ed}{1+e\cos\theta}$ and the focus–directrix definition of all three conics with eccentricity; G2.9 defines eccentricity of the ellipse and hyperbola only as $\frac ca$, with the parabola's focus–directrix definition.
- **The law of cosines distance in polar coordinates**: G2.11.6 owns it (CR-7); G2.11.4 owns intersections and the triangle area; G2.11.8 is the signed-radius contrast.
- **Rotation**: G2.9.7 rotates axes for a quadratic; G2.12 owns rotation as a map of the plane.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Distance formula; circle equation; completing the square | G1.8, G2.6 | G2.9 throughout |
| Quadratic discriminant and Vieta | A1, A2 | G2.9.5, G2.10.5 |
| Cauchy–Schwarz (two terms), AM–GM | A2.12, A2.11 | G2.9.5 |
| Sine, cosine, sum formulas, double angle | A2.15–A2.17 | G2.9.7, G2.10.3, G2.11 |
| Law of cosines | G2.7.5 | G2.11.6 |
| Polar form of complex numbers (contrast only) | A2.20 | G2.11.1 |

## 4. Shape

| Chapter | Sections | Second pass / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| G2.9 | 7 | G2.9.6 (extension), G2.9.7 | 20–24 | 13–14 | 7 |
| G2.10 | 6 | G2.10.6 | 16–20 | 12–14 | 6 |
| G2.11 | 8 | G2.11.7 (extension), G2.11.8 | 16–20 | 12–14 | 6 |

## 5. G2.9 working plan (section, Examples, Practice; keys from the archive, to be recomputed by `verify/g2_09.py`)

| Section | Examples | Practice |
|---|---|---|
| G2.9.1 Parabolas | `2014-hmmt-november-theme-7` (140: $AD=AF$, $BC=BF$, so the trapezoid's parallel sides sum to $AB$); `2021-spring-amc-12a-20` (B: $3p^2-40p+41=0$, sum $\frac{40}3$) | `2011-amc-12b-14` (D), `2016-amc-10b-9` (C; twin `2016-amc-12b-6`), `2012-umd-hsmc-part-i-7` (E) |
| G2.9.2 Ellipses | `2019-amc-10b-10` (A; twin `2019-amc-12b-6`: $b=\sqrt{375}<20$, no point); `2017-bmt-geometry-7` ($9\sqrt3$, stretch of the inscribed equilateral triangle) | `2006-amc-12b-21` (C), `2025-amc-12a-14` (D), `2012-pumac-division-a-geometry-4` (21; twin `2012-pumac-division-b-geometry-6`) |
| G2.9.3 Hyperbolas | `2024-aime-i-9` (480) | `2017-amc-10b-24` (C: quartic $(x-1)^2(x^2+4x+1)$), `1956-ahsme-21` (E), own reverse (foci $(\pm5,0)$ through $(5,\frac{16}3)$: $a=3$) |
| G2.9.4 Classification | `2022-amc-12b-8` (D) | `2009-utah-state-math-contest-senior-38` (C), `2011-utah-state-math-contest-senior-31` (C) |
| G2.9.5 Intersections, tangency, extremes | `2018-amc-10a-21` (E; twin `2018-amc-12a-16`); `2026-aime-ii-6` (50: tangent slope by the discriminant; $u=0$ gives $r=41$, $u^2=80$ gives $r=9$) | `1971-ahsme-19` (C), `2018-bmt-geometry-7` (21/10), `2012-amc-12b-10` (B), `2004-amc-12b-21` (C), `2015-columbus-state-tournament-26` (B), `2017-utah-state-math-contest-senior-36` (A: AM–GM $x^4+48\ge32x$) |
| G2.9.6 Reflective properties (extension) | `1985-aime-11` (85) | own (foci $(0,0)$, $(6,8)$, tangent to $y=-1$: $2\sqrt{34}$) |
| G2.9.7 Rotated conics (second pass) | `2021-columbus-state-tournament-28` (B: vertex by a tangent line perpendicular to the axis) | `2012-utah-state-math-contest-junior-28` (E; twin `2012-utah-state-math-contest-senior-19`), `2014-hmmt-november-theme-8` (−1/2), `2021-smt-algebra-5` |

**Review:** `2000-umd-hsmc-part-i-16`, `2004-amc-12b-18`, `2008-amc-12b-17`, `1969-ahsme-26`, `1958-ahsme-22`, `2015-amc-12a-21`, `2001-aime-i-5`, `2014-smt-geometry-6`, `2000-hmmt-february-geometry-7`, `1966-ahsme-17`, `2015-amc-12a-12`, `2018-utah-state-math-contest-senior-30`, `2021-umd-hsmc-part-i-25`, and an own proof.

**Challenge:** `2005-amc-12b-24`, `2013-amc-12b-21`, `2014-amc-12a-25`, `2017-cmimc-geometry-8`, `2025-smt-geometry-6`, `2013-smt-geometry-7`, `2025-hmmt-november-theme-10`.

Hyperbola problems are scarce in the archive (five found); G2.9.3 uses own problems for the reverse and conceptual roles.

## 6. Status

| Chapter | Stage | Notes |
|---|---|---|
| G2.9 | S4 written and verified | 63 items; 7 figures; `verify/g2_09.py` 60 values; written to §13 (exploration before each conic's equation, introductory Examples before contest ones). Changes from §5: `2014-smt-geometry-6` dropped (same problem as `2001-aime-i-5`), `2013-amc-12b-21` dropped (its key fact is not provable here), own Examples and Checkpoints added; see the packet. |
| G2.10 | S4 written and verified | 55 items; 7 figures; `verify/g2_10.py` 47 values. The specification's reflected trajectory is an own Example (unfolding a bouncing path); 2024 AIME II 12 stays reserved for G3.6; five Challenge Problems, since the remaining candidates repeat the swept-region pattern. |
| G2.11 | S4 written and verified | 67 items; 9 figures; `verify/g2_11.py` 52 values. Polar problems are scarce in the archive (seven found), so conversions, graphs and polar conics use own problems; problems where distance and direction from a center are the natural description (concentric circles, rotating runners, regular polygons, focal radii, latitude) carry the contest load. `2025-amc-12b-25` and `2012-aime-i-13` are left for G2.12 (rotation). |

**Batch 4 is complete (2026-11-29).**
