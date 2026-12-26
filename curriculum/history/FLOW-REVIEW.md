# Flow review: Volume I to II to III in each series

> **Finished, kept as a record (2026-12-25).** The review of 2026-12-16 and 2026-12-17. "The preview" is the page the books had before their release on 2026-12-23.

Claude, 2026-12-16, at the owner's request ("an independent review of how the curriculum flows from I to II to III in each of the 4 series ... audit and edit"). Change-log entry: [CR-14](../REVIEW-NOTES.md). This review is independent of [PROGRESSION.md](PROGRESSION.md): it was done from the books themselves, not from that audit.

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

*Taken up by Codex in CR-15; see the third pass below.*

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

## Second pass: stress tests

Claude, later on 2026-12-16, at the owner's request ("check this once again, and do another audit and then another series of review and revision ... make it detailed, and stress test it"). This pass started from the curriculum after the first pass and ran five tests over all 817 sections, written text and specification together.

**What was tested, and what it found**

| Test | How | Result |
|---|---|---|
| 1. First-pass edits | Every changed sentence was checked again against the section it cites (N1.4.3 Legendre, N1.8.4 triples, N2.7.4's line through $(-1,0)$, the N3.2, N3.3.3 and N3.7 titles, A2.13.1 and A2.13.3, C3.3.2). | All hold. |
| 2. Where each topic is first taught | 70 named tools (Legendre, CRT, orders, primitive roots, Pell, Vieta, Newton sums, AM–GM, Cauchy–Schwarz, power means, Schur, roots of unity, matrices, law of cosines, Ptolemy, Stewart, power of a point, homothety, inversion, barycentrics, Ceva, inclusion–exclusion, Catalan, Burnside, Hall, Ramsey, variance, Markov chains and more) were traced through every section in reading order. Every use before the teaching section was read in context. | No written chapter uses a tool before it is taught, within its own series: early mentions are all previews ("Chapter G2.7 gives…"), asides, or local proofs. Across series, three tools are used in a solution with no pointer and no mention in the front matter (below). |
| 3. Volume I entry prerequisites | Each Volume I book states what it assumes (N1 and G1: A1 Chapters 1–3). Every citation and every use of quadratics, sequences, inequalities and absolute value in G1, N1 and C1 was checked. | All four books keep to what they assume; the four places that touch a later A1 or C1 chapter (G1.4.1, N1.2.6, N1.4.6, C1.6.4) already teach the step locally. |
| 4. Volume III against Volumes I and II | For each of the 172 Algebra, Number Theory and Combinatorics III sections, the tools it names were compared with the text of the sections its "Builds on" line cites. | Five sections lean on a Volume II result that their line does not cite (below). Every tool a Volume III section uses is taught somewhere in Volumes I or II, or in Volume III itself (inversion in G3.9, barycentrics in G3.2 and G3.7). |
| 5. Promises, both ways | The 20 Volume II sentences that promise a Volume III section, the 69 "What you need" lines that cite a Volume I section, and the 48 places where a Volume II chapter names a later chapter of its own book, were each read against their target. | Two promises were thin in Volume III (below). The "What you need" lines all match, and every forward mention inside a book is a preview or an aside, never a step that needs the later chapter. |

**Changed**

| Where | Problem | Change |
|---|---|---|
| A3.4.7 | A2.11.4 states Schur's inequality for $t=1$ and explains why AM–GM cannot prove it; A3.4.7 proved it as if new, and its "Builds on" line cited only A3. | Cites A2.11.4 and A2.12.5, and opens from A2.11.4's statement. |
| A3.7.1 | A2.14 promises "factorial and trigonometric telescoping" in A3.7. A3.7.1 had the trigonometric case (added in the first pass) but no factorial one. | Adds factorial weights such as $\frac k{(k+1)!}=\frac1{k!}-\frac1{(k+1)!}$ and $k\cdot k!=(k+1)!-k!$. |
| C3.6.4 | N2.5 promises that Lucas's theorem returns in C3.6.4 for reducing polynomials modulo a prime. C3.6.4 only said "reduce modulo a prime first". | Cites N2.5.6 and names the step $(1+x)^p\equiv1+x^p$ behind Lucas's theorem. |
| C3.3.5 | Counts disjoint path pairs by a two-by-two determinant without citing determinants. | Cites A2.21.2. |
| N3.2.5, N3.2.6 | Both count or combine by the Chinese remainder theorem without citing it; N3.2.6 also uses N3.2.5's count. | Cite N2.1.3 (and N3.2.5). |
| A2.17 (a practice solution), A2 front matter | Uses the Chinese remainder theorem from Number Theory II with no pointer. | The solution cites N2.1.3, and the front matter names it next to the other Geometry and Number Theory II uses. |
| C2 front matter | C2.9 (an example in C2.9.4 and a challenge problem) uses the law of cosines and the extended law of sines, and a C2.11 review problem uses Cauchy–Schwarz. Neither was listed. | Both are now listed, with where they are used. |
| N2.8 (a practice solution) | Uses AM–GM with no pointer. | Cites A2.11. |

**More proposals for Geometry III (Codex owns it, so nothing was edited)**

*All three were taken up by Codex in CR-15; see the third pass below.*

- G3.11.1 and G3.11.4 build a Gram matrix and use its determinant for volume; their "Builds on" lines cite no matrix section. Add A2.21.1–2.
- G3.4.3 solves a two-by-two linear system for the center of a spiral similarity and names its determinant; add A2.21.3.
- G3.9.6 asks for "Ptolemy or the radical axis"; its line cites G2.5.1 (Ptolemy) but not the radical axis. Add G3.3.1 (or G2.6.7).

**Left as they are**

- Volume II solutions that use a tool from another series by name, where the front matter already lists that series (Vieta, AM–GM and Cauchy–Schwarz in Geometry II; inclusion–exclusion in Number Theory II). A pointer on each would add nothing the front matter does not say.
- G1.8.6 counts lattice points on a segment by a gcd and cites N1.3, although Geometry I assumes only arithmetic. It is a second-pass extension section, and a gcd of two small numbers needs no more than arithmetic, so it stays.
- A3.2.2 factors a cyclic difference as $(x-y)(y-z)(z-x)$, which a review problem of A2.21 calls a Vandermonde product. The factoring needs only Algebra I, so no citation was added.

## Checks

`check-spec.py`, `build-curriculum.py --check --allow-edits`, `build-shelf.py --check`, `check-volume-iii.py`, `check-chapters.cjs`, `check-matter.cjs`, `check-display-width.cjs` and `tools/gates.sh` all pass, after the first pass and again after the second.

## CR-15 · Following a student through the four series

I read the “Where this goes next” passages across the 58 written Volume II chapters, then compared each opening and exit with the surrounding volume plans. I looked for places where the student has to change the question they ask about a familiar object. The edits below give students a calculation or decision at each of those points. Volume I and most of Volume III are still specifications, so the evidence there covers planned sequencing. The examples below are in the written Volume II chapters.

| Series | From I into II | Within II | From II into III |
|---|---|---|---|
| Algebra | A2.1 uses two inputs with one square to separate ordered pairs from distinct outputs. | A2.12 skipped ahead to rational functions. The gap in Cauchy–Schwarz is now the discriminant of a quadratic, motivating A2.13 on symmetric expressions in roots. | A2.21 turns reciprocal powers into a two-term state. A3.1 asks the student to spot the substitution that made that state possible. |
| Combinatorics | C2.1 assigns every pair to its smaller member, so a student can check completeness and uniqueness in the coin problem. | C2.4 asks for the maximum and then the number of legal markings on the same row. This explains why a sharp bound gives way to a recurrence in C2.5. | C2.12 compares dividing by two with fixing one member of a group. The latter route prepares for C3.1 when multiplicities vary. |
| Geometry | G2.1 compares two dissections of a dodecagon. The known length determines which is convenient. | G2.6 derives the acute cosine rule from coordinates and leaves the sign of an obtuse projection for G2.7. | G2.14 takes a central section of a sphere and moves one vertex across a chord. G3.1's directed angles unify the two pictures. |
| Number theory | N2.1 asks how the cost of testing remainders changes with the bus interval. | N2.9 follows the same fraction through two algorithms. A terminating continued fraction can have a repeating decimal. The order interpretation requires a reduced denominator coprime to the base. | N2.11 adds a narrow interval to a noncoprime congruence pair. N3.1 builds on choosing which restriction to use first. |

### Geometry follow-through

G1.8.5 now names the lattice and reflection applications that distinguish it from G1.8.4. G3.3.1 starts with the line from G2.6.7 and asks for signed displacement, including the failure at coincident centers. G3.4.3 now points to solving systems, G3.9.6 to the radical axis, and G3.11.1 and G3.11.4 to matrices and determinants. The architecture table and section specifications agree.

A useful reading check for the next student trial is to hide the next heading and ask which part of the example changed the choice of method. The checks here establish mathematical and structural consistency. Student transfer still needs observation.

## CR-16 · Optional prerequisite checks

The executive review recommended section-level detours and clearer evidence of independent work. The preview already has book-level self-checks and chapter prerequisite lists. A student in the middle of a section still had to decide which part of another book to read and how to get back. These four checks sit at the first use of the borrowed idea.

| Section | What the reader can check | Short detour |
|---|---|---|
| A2.21.2 | Why swapping two columns reverses orientation while preserving area | G2.13.4, signed area |
| G2.7.6 | Why the principal inverse sine can miss a second possible angle | A2.19.1, inverse sine |
| N2.4.1 | Why subtracting pairwise intersections loses a triple intersection | C2.2.3, inclusion and exclusion |
| C2.6.6 | How a row of state counts combines with one column of transition counts | A2.21.1, matrix multiplication |

In C2.6 the matrix method is an extension. Students can complete the path tables before they need matrix multiplication. In G2.7 the detour goes straight to inverse sine at the ambiguous case. Reading all five trigonometry chapters would interrupt the triangle argument.

Each explanation opens on request. The review link takes the reader to a written section, with a return link to the original check during that visit. These self-checks generate no scored attempts. The destination follows the existing page-read convention. Proof entries now ask the student to check the logic against the worked solution.

For another example, use a standalone paragraph of the form `{{refresh:A2.21.1|question|reasoning}}` within a numbered section. Use one line and reserve the two vertical bars for separators. Choose a short question whose answer reveals whether the detour would help. Keep such cues out of mixed assessment.

**Evaluation still needed.** Give students a fresh problem without the cue after a delay. Compare the methods they choose and whether they can justify the critical step. Opening a solution or visiting a page supplies no such evidence. Placement, retention scheduling and mastery classification require a broader assessment design.

## Third pass: Codex's revisions and a final check

Claude, 2026-12-17, at the owner's request ("Can you run another in-depth check? Codex made some new revisions, and I want you to do another round of finalization"). This pass started from main after CR-15 and CR-16 (pull requests 588 and 589).

**Codex's revisions, read against what they cite**

| Change | What was checked | Result |
|---|---|---|
| The four Geometry III proposals from the first and second passes (G3.3.1, G3.4.3, G3.9.6, G3.11.1 and G3.11.4), and the matching rows in the Geometry III architecture file | Each new "Builds on" citation and G3.3.1's new opening against the cited section | All four are in, and each citation points to the section that teaches the step. |
| G1.8.5 retitled "Area on lattices and under reflection" | The title against the section and against G1.8.4 | Settles the near-duplicate title that the first pass left as it was. |
| Twelve new chapter openings and exits (A2.1, A2.12, A2.21, C2.1, C2.4, C2.12, G2.1, G2.6, G2.14, N2.1, N2.9, N2.11) | Every worked number, and every chapter or section each one points to | All correct. For example, the C2.4 markings follow $a_n=a_{n-1}+a_{n-2}$ with $a_0=1$, $a_1=2$; the C2.12 split of six people into two groups is $20/2=10=\binom52$; the N2.9 remainders of $1/7$ run $1,3,2,6,4,5,1$; and $x\equiv2\pmod 6$, $x\equiv5\pmod 9$ gives $x\equiv14\pmod{18}$, so $104$ is the one value in $(100,120)$. Each Volume III target it names (A3.1.1, C3.1.1, G3.1.1, N3.1.3, N3.1.5) is about what the exit says. |
| The four optional prerequisite checks (A2.21.2, G2.7.6, N2.4.1, C2.6.6) | Each question and answer, its detour section, and whether that book's front matter already names the other series | All four answers are right ($6$ and $-6$; $30^\circ$ and $150^\circ$; $15+10+6-5-3-2+1=22$, so $8$ are coprime to $30$ up to $30$; $3\cdot2+2\cdot1=8$), each detour teaches the step, and each front matter already lists the book it sends the reader to. |

**The stress tests, run again on the new state**

| Test | Result |
|---|---|
| Where 70 named tools are first taught | Unchanged: no written chapter uses a tool from its own series before it is taught. The new transitions add no early use. |
| Each Volume III section against its "Builds on" sources (Algebra, Number Theory, Combinatorics) | 28 matches to look at, down from 34 before the second pass. Each was read; all are steps taught in a section the line already cites through an earlier Volume III section, or words that match by accident. |
| The same for Geometry III | 10, down from 13 (Codex's CR-15 fixed three). One is real (below). |
| Volume II promises about Volume III | 24 promise sentences, including Codex's new exits. All are kept. |
| "What you need" lines citing Volume I | 69, all match. |
| A Volume II chapter naming a later chapter of its own book | 48, all previews or asides. |
| Volume III "Mastery and onward direction" lines | 57 references to a later Volume III chapter; none points backward or to a chapter that does not exist, and each later chapter's title fits what the line says it does. |
| Tools from another series used with no pointer | Nothing new; Codex's new text uses none. |

**Changed**

Nothing in Volumes I and II or in Algebra, Number Theory and Combinatorics III needed a change this time. This file and the change log entries were updated.

**A new proposal for Geometry III (Codex owns it, so nothing was edited)**

- **G3.2.3** states that at the orthocenter of a nonright triangle the pedal feet lie on the nine-point circle of radius $R/2$, and G3.8.3 builds on that step. G3.2.3's "Builds on" line cites G2.8.1, but the nine-point circle is introduced in G2.8.6 ("Euler line, excenters and radius relations"). Add G2.8.6. G3.2.2 could cite G2.8.6 too, for the exradius area formula, though it derives that formula again in place, so it is optional. *Made in the final structure review below.*

**Where this leaves the curriculum**

Across three passes, every cross-volume citation, every Volume III "Builds on" line, every promise in both directions and every new transition has been read against its source. The one open item is the G3.2.3 citation above, which is Codex's to make. The structure is ready to commit to. What these checks cannot show is how students actually move between the books; CR-15 and CR-16 already name the trials that would.

**Checks**

`check-spec.py`, `build-curriculum.py --check --allow-edits`, `build-shelf.py --check`, `check-volume-iii.py`, `check-g3-architecture.py`, `check-chapters.cjs`, `check-matter.cjs`, `check-display-width.cjs` and `tools/gates.sh` pass on the third-pass state.

## Final structure review (2026-12-17)

Claude, at the owner's request ("can you make all final reviews to the structure until it is in a good point to move forward?"). Main was at the merge of PR #590; Codex had changed nothing since PR #589, and no other branch was ahead of `main`.

**What was checked, over all twelve books**

| Check | Result |
|---|---|
| Section citations (7,518, in the chapter plans and the written books) | All resolve to an existing section or chapter. |
| "Builds on" lines in Volumes II and III (637 citations) | Every one cites an earlier section of the same book or an earlier volume. |
| Numbering | Every chapter's sections run 1, 2, 3, … with no gap; the written books' openings are section 0, as before. |
| Chapter sizes | 4 to 10 sections a chapter. The largest (G2.6, G2.7, both 10) are approved; nothing calls for a split or a merge. |
| Book READMEs | Each chapter table lists every chapter file, and each heading's chapter count is right. |
| Tracker | 139 rows for 139 chapters. Four section counts still showed the counts from before CR-13 and were fixed: A1.3 (8 to 6), G1.7 (7 to 6), N1.9 (7 to 5), C1.6 (5 to 4). |
| `curriculum/data/index.json` | Matches the chapter files (`check-spec.py --write` leaves it unchanged). |
| Geometry III plan against its chapter files | The plan's table and the twelve chapter files agree on all 81 section titles and "Builds on" lines. Codex can write from it once the owner approves it. |
| Volume III plan (CR-12) against the A3, N3 and C3 files | The chapter and section counts agree (57, 50, 65). |
| Front and back matter of the four Volume II books | `check-matter.cjs` passes. |
| Promises between volumes | Unchanged since the third pass, which read every one; the books have not changed since. |

**Changed**

- **G3.2.3** now cites G2.8.6, the section that introduces the nine-point circle, in its chapter file and in the Geometry III plan. Geometry III is Codex's book; this one-line change was made because the owner asked for every final fix. G3.2.2 was left as it is, since it derives the exradius area formula in place.
- **Four tracker counts**, above.
- **Status lines that had fallen behind:** `curriculum/README.md` (its current state still described 2026-12-14), PLAN.md (the shelf count, Number Theory II as still being written, the faster checks' pull request), WHO-DOES-WHAT.md (four finished rows moved under Finished) and QUESTIONS.md, which now lists in one place the decisions that let the work move forward.

**Left as they are, on purpose**

- The shelf counts in `spec/overview.md`, `spec/roadmap.md` and the first table of REVIEW-NOTES.md (136 chapters, 791 sections) describe the owner's original specification at import; the change requests since are recorded after them.
- Volume I has no "Builds on" lines; its plans name their prerequisites in prose, and the second pass checked them.

**Where this leaves the curriculum**

The structure is in a good state to move forward. Nothing structural is left to fix. What remains is the owner's word on the plans and volume reviews listed in [QUESTIONS.md](../../docs/history/QUESTIONS-SETTLED.md#decisions-that-let-the-curriculum-move-forward-2026-12-17).

## CR-17 · Final audit of Volume I before it is written (2026-12-22)

The owner asked for one last look at the four first volumes against the second and third volumes, now that all eight of those are written. All 38 Volume I chapter plans were read in full and checked in three ways:

1. **What the written books cite.** Each of the 313 sentences in the second and third volumes that names a Volume I section was compared with what that section's plan promises.
2. **What nobody teaches.** Every reference card that no written book cites was looked up in the Volume I plans, to find standard contest facts with no home in any of the twelve books.
3. **The plans themselves.** Every "Independent check" was solved again (all 38 answers are right), and every pointer to a later chapter was compared with the section titles that exist.

**Result.** The order of the chapters and sections is right, and none was added, removed, moved or renumbered. The gaps were facts inside sections, and each now has a line in the plan of the section where it belongs.

**Cited by a written book, but not promised by the plan**

| Section | Added | Used by |
|---|---|---|
| A1.4.2 | Exponent laws for rational exponents proved for a positive base; $a<b$ exactly when $a^n<b^n$ for positive numbers | A2.2, A2.11 |
| A1.10.2 | A nonzero polynomial of degree $n$ has at most $n$ roots; the sum of the roots read from an expanded product | A2.5 |
| A1.10.5 | Quotient and remainder are unique, and rational coefficients stay rational | A2.13 |
| G1.4.1 | Acute, right or obtuse from the squares of the sides | A2.16, G2.3 |
| G1.4.2 | Height and area of an equilateral triangle | G2.1 |
| G1.7.2 | The converses: a perpendicular to a radius at its endpoint is a tangent, and a chord is perpendicular to the radius through its midpoint | G2.2 |
| G1.7.5 | Angle between two chords that cross inside a circle | G2.4 |
| N1.7.1 | Powers and integer polynomials respect congruence | N2.2 |
| C1.3.1, C1.3.3 | Subsets with no two consecutive numbers; the name *composition* | C2.3, C2.8 |

**Standard contest facts with no home in Volume I**

Most of these were taught in none of the books. A few were first met later (tangent circles in G2.6.7, the inradius of a right triangle inside G2.8.1, the rectangle identity in a G3.11 solution), although ordinary AMC problems need them early.

- *Algebra:* the square of $a+b+c$ (A1.1.2), the factors of $a^n+b^n$ for odd $n$ (A1.9.2), adding equal ratios (A1.3.1), $|a+b|\le|a|+|b|$ (A1.8.3), and $1^2+\cdots+n^2$ and $1^3+\cdots+n^3$ (A1.9.3; until now only A3.7).
- *Geometry:* the angle between two secants or tangents that meet outside a circle (G1.7.5), tangent circles (G1.7.2), circular segments and the region within a given distance of a polygon (G1.7.3), the midsegment and diagonals of a trapezoid (G1.5.3), area from perpendicular diagonals (G1.5.2), the inradius of a right triangle (G1.6.2), a square inscribed in a triangle (G1.3.1), $PA^2+PC^2=PB^2+PD^2$ in a rectangle (G1.4.5), and the side area of a cone by unrolling (G1.9.2).
- *Number theory:* equal remainders (N1.1.1), primes next to multiples of $6$ (N1.2.1), $1001$, $999$ and repeated blocks (N1.2.2), $a=gx$, $b=gy$ and "when does $n+3$ divide $n^2+5$" (N1.3.1, N1.3.2), factoring out a factorial (N1.4.3), ordered pairs with a given least common multiple (N1.4.6), and placing digits for the largest or smallest result (N1.5.4).
- *Combinatorics:* diagonals of a polygon and handshakes (C1.2.2), and the center of a magic square (C1.10.4).

**Pointers fixed.** N1.5 and C1.5 announced the wrong next chapter. G1.8.6 pointed to C2.7 for lattice points, which C2.7 does not treat; it now points to G2.13.4, where the shoelace formula is proved. In Geometry II, G2.5.5 cited G1.6.2 for the angle bisector theorem; it is G1.3.4.

**Left out on purpose.** Clock and calendar drills stay out (CR-13). Cards marked Olympiad are not given a home in Volume I.

## CR-18 · Section order in A1.1 (2026-12-22)

Made while writing the chapter. The plan opened with the arithmetic check of the old A1.1.6 but numbered that section last. *Arithmetic fluency and exact computation* is now A1.1.1, and the other five sections follow in their old order: notation A1.1.2, identities A1.1.3, factoring A1.1.4, fractions A1.1.5, choosing forms A1.1.6. No content changed. The one book reference to a moved section, in the Number Theory II front matter (now A1.1.3), is updated. Entries above this one use the old numbers.

## CR-19 · Flow between the three volumes, after all twelve books were written (2026-12-23)

The owner approved Volumes I and III and asked for a last look at how the material flows between the volumes, with small changes only. No section moved and no title changed.

**What was compared.** Every "What you need" list of Volumes II and III against the sections it names; all 1,290 section and chapter citations, and the 127 that point forward; all 138 "Where this goes next" paragraphs; and every card taught in two or more sections (230), to see whether the later section names the earlier one.

**Result.** The order is sound. Every fact a later volume relies on is taught before it, and every forward citation is a pointer, never something the reader needs.

**Changed.**
- *C3.9.4 used integrals, which no book teaches.* The Example on a number inside a random interval now quotes one area fact, and the CHMMC problem is solved by cutting at the integers. No other lesson uses an integral.
- *Twelve lessons name the earlier lesson they return to:* A2.2.5 (A1.3.5), A3.7.1 (A2.10.1), G2.14.7 (G1.9.2), G3.1.2 (G1.2.4), G3.3.1 (G2.4.4), G3.4.1 (G2.13.4), N2.8.4 (N1.8.5), N2.10.3 (N1.6.3), C2.9.2 (C1.7.6), C3.1.7 (C1.2.6), C3.1.8 (C1.10.4) and C3.2.3 (C2.5.6).
- *Prerequisite lists that named a whole book* ("N1", "A1, A2") now name the sections, in 13 chapters. C2.1 sent the reader to A2.1.3 for the number of subsets, which C1.1.4 already gives.
- *The last chapters of A1, G1 and C1* say what Volume II opens with. A2.13.6 no longer cites a later optional lesson, and G2.11 no longer points on from one.

## CR-20 · What an outside reader recommended (2026-12-24)

The owner passed on a reader's list of topics to strengthen for the AMC and AIME. Each was compared with the twelve books and with unused archive problems. Every topic was added, because each has either a contest record or a card that no lesson taught. Nothing was moved or renumbered; new sections stand at the end of their chapters.

| Topic | Home | Why there |
|---|---|---|
| Combinatorial games, first steps | C1.10.5 (new) | Follows the chapter's question "does this hold in every case?"; needs only remainders. |
| Winning and losing positions, strategy stealing | C2.4.7 (new) | Uses the pigeonhole principle to prove that the marks repeat, and pairs squares as in the chapter's invariants. C3.10.5 continues with payoffs. |
| Calendar arithmetic | N1.7.6 (new) | The first use of congruences on something familiar; the topic had no section. |
| Beatty's theorem | N3.9.6 (new, optional) | A floor count, beside the floor sums; olympiad background and not needed later. |
| Parity of $\sigma(n)$ | N2.4.2 | One line from the product formula. |
| Largest odd divisors | N3.4.2 | The sum that does not need the divisor exchange. |
| Reciprocal sums over the roots | A3.3.1 | The chapter's opening question is one. |
| Integer-valued polynomials | A3.7.2 | A consequence of the binomial basis; the quadratic case is A2.6.3. |
| Phantom points | G3.1.5 | A route to choose when the direct chase stops. |

Left out: Nim sums and the Sprague–Grundy theorem. The contest problems found are solved by marking, pairing or copying. The count of concept sections is 821.
