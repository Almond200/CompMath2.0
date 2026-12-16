# Flow review: Volume I to II to III in each series

Claude, 2026-12-16, at the owner's request ("an independent review of how the curriculum flows from I to II to III in each of the 4 series ... audit and edit"). Change-log entry: [CR-14](REVIEW-NOTES.md). This review is independent of [PROGRESSION.md](PROGRESSION.md): it was done from the books themselves, not from that audit.

## How it was checked

- **Every cross-volume citation.** All 438 references from a written chapter (Volume II, the A3.3 and G3.1 previews, front matter) to another volume were listed, and each target was checked to exist and to hold what the citing sentence says it holds. None points to a missing section.
- **Every Volume III "Builds on" line.** All 253 references exist and point backward (`check-volume-iii.py` also checks this).
- **Every promise.** Each Volume II chapter ends with "Where this goes next". Each promise about Volume III was checked against the Volume III specification, and each "What you need" list against what Volume I actually teaches.
- **Repeats.** Sections with the same or nearly the same title across volumes were read side by side to see whether the later one goes deeper or only repeats.

Three kinds of break came up most: a later section that re-teaches something already proved, without saying so; a citation to the wrong section; and a Volume II promise of a Volume III topic that Volume III does not contain. Where a promised topic is standard contest material, it was added to Volume III. Where it is not, the promise was rewritten to say what Volume III really does.

## Number Theory

**Found and changed**

| Where | Problem | Change |
|---|---|---|
| N2.4, N2.11, N2 front matter | The totient proof and the coprime counts use inclusion and exclusion for many sets and cite "Combinatorics I". C1.3.4 deliberately teaches only two sets and leaves the general formula to C2.2.3. | Cite C2.2.3 (C1.3.4 for two sets). The front matter now says to read C2.2 before N2.4 and N2.11. |
| N2.5.2, N2.5 "What you need" | N1.4.3 already derives Legendre's formula for the power of a prime in $n!$. N2.5 described N1 as "trailing zeros by counting fives" and re-derived the formula without saying so. Base $p$ was cited to N1.6; it is N1.5.1. | The list cites N1.4.3 and N1.5.1. N2.5.2 now opens by naming N1.4.3 and saying what is new (the valuation form and the base-$p$ closed form). |
| N2.7.4, N2.7 "What you need" | N1.8.4 already finds the primitive Pythagorean triples by factoring. N2.7.4 found them again as if new. | Both now say N1.8.4 did it by factoring and that N2.7.4 is a second route that also works for other curves. |
| N3.6.3 | Repeated N2.7.4 (rational line through a known point of a conic, completeness, the missing point). | Rewritten to advance: conics such as $x^2+xy+y^2=z^2$ ($120^\circ$ triangles) or $x^2+2y^2=z^2$, where the common factor removed when clearing denominators (a factor $3$ when $m\equiv n\pmod 3$) must be found exactly, then a count of primitive solutions under a bound. |
| N2.9 "Where this goes next" | Promised that N3 proves Lagrange's periodic-expansion theorem and the best-approximation theorems. N3.7 does neither. | Now says what N3.7 does: every Pell solution comes from the fundamental one, $x^2-Dy^2=k$ for other $k$, and approximation as a tool for integer bounds. |
| N2.10 "Where this goes next" | "Orders modulo prime powers (N3.2)": that is N3.3.3. | Fixed. |
| N3.3.3 title | Called "Lifting the exponent (LTE)", but N2.5.4 already teaches LTE; the section is about how orders grow modulo $p^k$. | Retitled "Orders modulo prime powers and exponent lifting". |
| N1.2.6, A1.9.2, N2 front matter | N1.2.6 used the factorization of $a^n-b^n$ and pointed forward to A2.13. Algebra I only teaches squares and cubes, and N1 assumes only A1 Chapters 1 to 3. | N1.2.6 now derives $a-b\mid a^n-b^n$ in place. A1.9.2 reads the finite geometric sum as that factorization. The N2 front matter cites A1.1.2 and A1.9.2. |
| N2 front matter self-check, N1.7.5 | The units-digit problem cited N1.7.5, which is about where two remainder lists meet. | The solution cites N1.7.2. N1.7.5 now opens with units digits ($7^n$ and $3^n$ agree when $n$ is even), so the old link would also make sense. |
| N2.11 "What you need" | "Floor count of multiples (N1.4)": the floor count is N1.1.4 and N1.6.1. | Fixed. |

**Left as they are**

- N1.6.3 (arithmetic in other bases) sits in the floor chapter rather than next to base conversion in N1.5. It is the inverse task and works where it is.
- C3.6.4 says Lucas's theorem returns there; its related home is N2.5.6. Accurate enough.
- N3.1.1's title is a little broader than its content. Not a flow problem.

## Algebra

Algebra I to II is well wired: every A1 "Independent check for A2.x" line points to the right chapter, and every A2 "What you need" list cites what A1 teaches. The problems were all at the II to III step, mostly promises in Volume II that Volume III did not keep.

**Found and changed**

| Where | Problem | Change |
|---|---|---|
| A3.4.7 | A2.11 promised Schur's inequality in A3.4. A3.4 did not have it. | Added: Schur's inequality for $t>0$ by ordering the variables, and its $t=1$ case where AM–GM loses the equality case $a=b$, $c=0$. |
| A3.4.2 | A2.12 promised the general power mean inequality in A3.4. A2.12.3 proves only the doubling step, and A3.4 did not have the general case. | Added, by the same supporting-line move A3.4.2 already teaches: scale the order-$p$ mean to $1$ and use the tangent line of $t^{q/p}$ at $t=1$. |
| A3.7.1 | A2.19 promised that Volume III uses inverse trigonometric functions in harder telescoping sums. A3 never mentions them. | Added: arctangent telescoping where the difference form is hidden, as in $\arctan\frac2{n^2}$, with the multiple of $\pi$ tracked. A2.19's sentence now points to A3.7.1 and A3.8. |
| A3.3.1 and its written section | Newton's identities are proved in A2.13.1. The A3.3 spec said to "keep the coefficient proof" and the written section proved them again as if new. | Both now say A2.13.1 proved them and that A3.3.1 restates them in the coefficient form the chapter uses. |
| A3.3.3 and its written section | A2.13 promised Lagrange's formula in A3.3; the spec did not name it. The written section's main move (make a polynomial vanish at the nodes) is already in A2.13.3. | The spec names Lagrange's formula and what A2.13.3 already did. The written section says the move was met in A2.13.3. |
| A3.8.3 | Derived the rational parameter of the circle by a line through a known point, which N2.7.4 already does. | Now starts from N2.7.4 and shows its slope is $\tan\frac\theta2$. "Builds on" adds N2.7.4. |

**Left as they are**

- The roots-of-unity filter is split between A3.7.5 (residues mod 2 and 3) and A3.9.3 (general order). The split is deliberate and A3.7.5 says so.
- A3.4.3 has the same title topic as A2.12.4 (rearrangement, Chebyshev), but goes on to summation by parts, a real advance.
- A3.6.6 does not cite A2.10.7 on stable fixed points; A2.10.7 is an extension section, and A3.6.6 supplies what it needs.

## Geometry

Geometry I to II and II to III are the best wired of the four series. Every G2 chapter's "What you need" list matches G1, the repeats (centers in G1.6 and G2.8.1, Heron in G1.6.5 and G2.7.7, tangential quadrilaterals in G1.7.6 and G2.5.6) are all acknowledged in the text, and every G3 "Builds on" line uses ranges of G2 sections that exist. No Geometry I or II file was changed.

**Proposals for Geometry III (Codex owns it, so nothing was edited)**

- **G3.3.1 "From two powers to a line".** Its first task is to recover the radical axis by subtracting the two circle equations. G2.6.7 already does exactly that and names the radical axis ("Chapter G3.3 develops it"). Proposal: start G3.3.1 from G2.6.7's line and spend the section on what is new there, the disjoint, nested, tangent and concentric cases and the displacement read from two powers.

**Left as they are**

- G1.8.4 "Coordinate area and method selection" and G1.8.5 "Coordinates and area" have nearly the same title. G1.8.5 has a role line explaining that it applies G1.8.1 and G1.8.4 to lattice and reflection problems, so the content does not repeat. A clearer title would help when Volume I is written.

## Combinatorics

Combinatorics I to II is well wired: C1 leaves the general inclusion–exclusion formula, ranking, variance, Bayes and state design to the right C2 chapters, and C2 picks each up. The breaks were at the II to III step: five C2 chapters promised Volume III topics that the C3 specification does not contain, and two C3 sections did the same thing twice.

**Found and changed**

| Where | Problem | Change |
|---|---|---|
| C3.8.4 | C2.4, C2.11 and C2.12 promised Ramsey's theorem and extremal graph theory. C3 had neither. | Added the two standard contest results: $R(3,3)=6$ (pigeonhole at a vertex, and a $K_5$ coloring with no one-color triangle) and Mantel's theorem (at most $\lfloor n^2/4\rfloor$ edges without a triangle, with the extremal graph). |
| C3.10.1 | Repeated C3.3.2 in the same volume: both computed a second factorial moment from ordered pairs and derived a collision bound. | C3.10.1 now takes C3.3.2's count as known, reads it as $E[X(X-1)]$, and goes on to overlapping indicators (a pattern in a random string) and to deletion: if few bad configurations are expected, remove one point from each. This is the probabilistic method that C2.12 promised. |
| C2.8, C2.9, C2.10, C2.11, C2.12 "Where this goes next" | Promised generating functions in several variables, exponential generating functions, stationary distributions and martingales. C3 has none of them. These are not regular contest topics, so they were not added. | Each sentence now names what C3 really does, with section numbers (C3.6, C3.8.2 to C3.8.4, C3.9, C3.10). |
| C3.6.4 | Derives the roots-of-unity filter "locally" without saying why, although A3.7.5 and A3.9.3 teach it. | Now says it is derived locally so that C3.6 does not wait for A3. |

**Left as they are**

- C3.10.3 and C3.10.8 both treat absorbing chains. C3.10.8 is marked "Second pass" and goes further (expected visits, the inverse, mean return time). Deliberate.
- C3.10.6 is a mixed laboratory placed before C3.10.7 to C3.10.9. It uses only C3.10.1 to C3.10.5, so its place is consistent; moving it would renumber three sections and their stress tests for little gain.
- Same-titled pairs that were read and do advance: C2.3.2/C3.3.2, C2.7.1/C3.4.1, C2.7.6/C3.3.4 (cycle lemma), C2.2.6/C3.2.3 (fixed points and two-cycles together), C2.11.6/C3.8.1, C2.11.8/C3.8.6 (Landau's condition by Hall), C2.9.2/C3.9.2, C2.9.4/C3.9.4. C3.8.3's Prüfer codes are new; C2.11 does not have them.

## Checks

`check-spec.py`, `build-curriculum.py --check --allow-edits`, `build-shelf.py --check`, `check-volume-iii.py`, `check-chapters.cjs`, `check-matter.cjs`, `check-display-width.cjs` and `tools/gates.sh` (answer checks for the 15 changed chapters) all pass.
