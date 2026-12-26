# Audits: the textbooks

Reviews of chapters, and the limits of the check on typed expressions. Moved here from [AUDITS.md](../../../AUDITS.md) on 2026-12-26, unchanged. Counts and "now" are of each entry's date.

## Instructional-depth review of G2.1, G2.7 and G2.8 (2026-11-29)

The owner reviewed batch 3 (PR #498) and asked for deeper instructional development: intuition before formalism, intermediate steps between a theorem and a hard problem, several structurally different examples, and no mechanical solution patterns (now AUTHORING-STANDARD §13). The review read each section as a student and asked whether the next Practice Problem was reachable from what precedes it. Satisfactory material was left alone.

**Mathematical corrections.**
- **G2.7.10.** The trigonometric-Ceva derivation multiplied the side factors as $\frac cb\cdot\frac ab\cdot\frac bc$ (which is $\frac ab$); the correct factors are $\frac cb\cdot\frac ac\cdot\frac ba=1$. The extremes paragraph claimed every side is at most $2R$ with equality "when a diameter"; equality needs the fixed angle to be acute (for $A\ge90^\circ$ the other sides are less than $a$), now stated, with a contrast Checkpoint. The theorem now includes its converse, proved from the monotonicity of the ratio lemma, which G2.8.8 cites.
- **G2.8.1.** The center-angle theorem covered only acute cases and cited G2.3 for the orthocenter. It now states every case ($\angle BOC=360^\circ-2A$ for obtuse $A$; $\angle BHC=A$ when $B$ or $C$ is obtuse, checked on random triangles) with a self-contained proof and a figure, and a contrast Checkpoint.
- **G2.8.7.** The AIME 2023 I 12 solution assumed the common angle was acute and referred the reader to "the verification"; it now uses signed lengths, so the sign of $\cot\theta$ is found, not assumed. The directions argument, compressed into one sentence, is now a subsection with its derivation and a Checkpoint.
- **Archive keys.** Codex resolved the three disputed keys (PR #500). The student-facing remarks about the archive's keys are removed, the HMMT November 2012 General 9 solution now uses the centroid of triangle $ACG'$, and AUTHORING-STANDARD §11 now says a disputed problem is placed only after Codex resolves its key, with no exception list.

**Instructional additions** (all verified by the chapter scripts):
- G2.1.7: the golden ratio is now discovered (a Checkpoint asks which triangle is similar to $ABP$) before it is stated, and an own Example cuts a diagonal into $\frac1\varphi$, $\frac1{\varphi^2}$, $\frac1\varphi$ before the AMC pentagram problem, whose solution now builds on it.
- G2.7.3: an own Example carries a side across a cevian with all data given, before the Lehigh problem that uses the same move in reverse.
- G2.7.10: the ratio lemma is developed first (with a Checkpoint and its geometric monotonicity); an introductory Example proves the altitudes concur; the PUMaC Example shows how $60^\circ$ is found, not guessed; an own Example on which third sides make an obtuse triangle prepares the AIME Challenge; an own Practice Problem on the largest area with a fixed side and angle.
- G2.8.1: discovery Checkpoints before each theorem; tangent lengths explained (the right-triangle square; the inradius without the area) before the AMC Example.
- G2.8.3: an own Menelaus Example (where the line leaves the triangle; the contrast with Ceva) before the AIME problem.
- G2.8.7: a discovery Checkpoint for the foot sum.

**Solution style.** The run-in labels "The signal", "The answer" and "The other route", repeated in 23 solutions, are removed; the sentences remain as prose, and stage headings that say what a step does in that problem are kept.

## Batch 1 review fixes (2026-11-28)

The owner sampled the four batch-1 chapters after merging them and flagged five issues. Each is fixed and regression-checked; the chapters keep their content otherwise.

| Issue | Fix |
|---|---|
| **G2.3.3, the equal-angle test.** The proof took ray $AD$ to meet the circle again; that fails when the ray leaves the disk at once (for an obtuse $\angle ACB$ and a steep ray). | The proof now uses the midpoint $M$ of $AB$, which is inside the circle: the ray from $M$ through an inside point $D$ must leave the disk, and the segment from an outside $D$ to $M$ must cross the circle, at a point $D'$ on $C$'s side. One of $D$, $D'$ then lies inside the triangle formed by $A$, $B$ and the other, and a point inside a triangle sees a side under a larger angle than the opposite vertex (two exterior angles). Figure 3.4 is redrawn for this argument. |
| **G2.4, the equilateral-centre proof problem.** $P=O$ gives three points, not four. | The statement now assumes $P\ne O$, and the solution says why. |
| **G2.5.6, Bretschneider.** Described as enrichment, but 2011 AMC 12A 24 depended on its consequence. | 2011 AMC 12A 24 is moved forward to G2.7 (G2.5 packet row F1, still recomputed in `verify/g2_05.py`); the Challenge Problem is now 2001 AIME I 13 (four equally spaced points, Ptolemy alone; key 174 recomputed). The Bretschneider paragraph is headed "Enrichment, not used in this chapter", and the close no longer says G2.7 proves it "a second time". |
| **G2.7 specification.** G2.5 promised a later proof that the specification did not list. | G2.7.8 now records the commitment: prove Bretschneider's formula with the law of cosines and the sine area formula, deduce that the cyclic quadrilateral has the largest area for given sides, and place 2011 AMC 12A 24 there. |
| **Diagram quantity.** Fewer redrawn contest diagrams must not leave proofs unillustrated. | Every theorem's proof in the four chapters was audited. Five figures were added: the opposite-angle test and the crossing-product test (G2.3), the secant-product and tangent-length tests (G2.4), the bicentric tangent lengths of 1990 AHSME 28 (G2.5), and three tangent circles (G2.6). AUTHORING-STANDARD §9 now requires a figure for every synthetic proof in the text. |

**A bug found on the way.** Figure captions with a square root showed no radical sign. The preview stylesheet's rule `.cp-fig svg { width: 100%; height: auto }` also matched the small SVG that KaTeX draws for a radical, collapsing it to zero height; this affected G2.2 as well. The rule is now `.cp-fig > svg`, and `tools/curriculum/check-preview.cjs` fails if any KaTeX SVG renders with zero height (it reports three such glyphs on the old stylesheet).

**Checks.** `./tools/gates.sh`, the four chapter verification scripts, the chapter lint, the specification check and `check-preview.cjs` (all five chapters, two widths, both themes) pass; every new figure was inspected in the browser.

---

## Expression answers: limits of the numerical check (2026-11-28)

For technical review (owner, 2026-11-28). The new curriculum's preview grades answers that are expressions in one variable with `LearnAnswer.sameExpression(a, b, variable)` (`js/learn-answer.js`, added for A2.8). The live books do not use it; their `LearnAnswer.same` is unchanged.

**How it works.** Both strings are parsed with the variable allowed. Each is evaluated at seven fixed real points, $0.37, 1.91, -2.43, 3.17, 5.71, -0.83, 7.29$. A point where both are undefined (not finite) is skipped. A point where exactly one is undefined, or where they differ by more than $10^{-9}$ relative to the larger magnitude, rejects the answer. At least three points must be compared.

**What it establishes.** Agreement at the compared points. For two rational functions of low degree this implies identity (if both are $\frac pq$ with $\deg p,\deg q\le2$, agreement at more than four points forces $p_1q_2=p_2q_1$). In general it does not prove identity; it is evidence that two expressions are equal as real functions. Every expression answer in the chapters is also checked by the verification scripts, which compute the expected expression symbolically with sympy and then compare by the same function.

**Known limits, each confirmed by a direct test.**

| Case | Result | Why |
|---|---|---|
| `(x^2-1)/(x-1)` against `x+1` | accepted | the point $1$ is not sampled; domains are not compared |
| `sqrt(x-6)` against itself | rejected | defined at only one sample point ($7.29$), fewer than three |
| `sqrt(x-3)` against itself | accepted | defined at exactly three points |
| `abs(x)` against itself | rejected | the parser has no absolute value (nor `|x|`) |
| `x^(1/3)` against `-((-x)^(1/3))` | accepted since 2026-12-26 | before, odd roots of negative numbers evaluated as undefined |
| `x+10^-12` against `x` | accepted | within the relative tolerance $10^{-9}$ |
| `x` against `x` plus a multiple of $\prod(x-t_i)$ over the seven points | accepted | the sample points are fixed and public; an adversarial answer can agree at all of them |
| `(3x+1)/(4x+1)` against `(6x+2)/(8x+2)` | accepted | equal as functions, as intended |

**Consequences and rules.** No learner is likely to type an expression of the adversarial kind, and the tolerance case cannot arise from a sensible answer, so these two are recorded but not fixed. The two that matter are domain differences (a non-simplified or domain-changing answer is accepted) and restricted-domain answers (a correct answer can be rejected). The authoring standard (§11, "Answers that are expressions") therefore requires the expected answer to be defined at three or more sample points, and says that a domain or a required form must be asked for separately. The five expression answers placed so far ($\frac{3x+1}{4x+1}$ and $\frac{27}{3+x}$ in A2.8; $55x+34$, $y^2-2$ and $100x-99$ in A3.3) are all polynomials or rational functions defined at all seven points.

**Possible later improvements**, not made now because the owner asked for documentation only: random sample points per check; exact rational evaluation of polynomial and rational answers; comparing the sets of points where each side is undefined; adding absolute value to the parser. (Real odd roots were added on 2026-12-26.)

## Pilot review corrections (2026-11-28)

The owner approved the cross-subject pilot batch (A2.8, C2.5, N2.1, A3.3) and asked for targeted corrections, not another broad revision. Each item below was made, checked by the chapter's verification script and the preview check, and nothing else in the chapters was changed.

| Chapter | Correction | Where | Check added |
|---|---|---|---|
| A2.8 | Self-inverse fractions: the exact condition is now a proved theorem. $\frac{ax+b}{cx+d}$ with $ad-bc\ne0$ is its own inverse exactly when $a+d=0$, or when $b=c=0$ and $a=d$ (the identity). The proof also shows that with $d=-a$ the excluded point $\frac ac$ is never a value, so $f\circ f$ is defined on all of $f$'s domain. | A2.8.4, new Theorem; Example 1980 AHSME 14, the 1997 AIME 12 Challenge and the close now cite it | sympy solves the coefficient conditions in general: exactly the two families |
| A2.8 | Iterates keep their domain restrictions: the domain of $f^{[n]}$ is stated, and every cycle claim now says where it holds ($f^{[3]}=\mathrm{id}$ off $\{0,1\}$; $f^{[4]}=\mathrm{id}$ off $\{-1,0,1\}$; $f^{[5]}=\mathrm{id}$ off the chain $0\mapsto\frac1\phi\mapsto1\mapsto\phi$), with a check that each orbit used avoids the excluded points | A2.8.2 text, Example "An iterate that cycles", a Review Problem, two Challenge Problems | the undefined points of each iterate are found by exact iteration over a rational grid; the orbit of $2$ in 2019 Columbus 26 avoids the excluded chain |
| Shared | Limits of the numerical expression-equivalence check documented for technical review (section above); authoring rule added | AUDITS.md; AUTHORING-STANDARD §11; comment in `js/learn-answer.js` | each limit confirmed by a direct test |
| C2.5 | The disputed `2020-duke-math-meet-individual-7` key is left for Codex | QUESTIONS.md, "Answer key to investigate" | none (the key is unchanged) |
| A3.3.1 | Newton's identities: a complete derivation for every $k$, by matching the terms of $e_jp_{k-j}$ (the $ke_k$ term explained). Transformations: the Möbius case stated with its exact root set and degree; clearing denominators loses the roots equal to $\frac\alpha\gamma$ and adds none, while squaring can add roots | A3.3.1 | Newton for $k=1,\dots,5$ on a quintic; a Möbius substitution loses exactly one root and does not vanish at the pole |
| A3.3.2 | Odd against even multiplicity: a new theorem (odd crosses, even touches), proved by continuity of the cofactor; a triple root crosses | A3.3.2; A3.3.7 cites it | sign test for multiplicities $1$ to $5$ |
| A3.3.3 | Finite differences: the hypotheses stated (degree $d\ge1$, step $1$, with the step-$h$ version; unequal spacing and $d=0$ excluded), and the converse used by 1992 AIME 8 (Newton's forward formula) stated and proved | A3.3.3 | the forward formula reproduces a cubic sequence |
| A3.3.4 | The remainder theorem's exact condition: $D$ of degree $k$ with $k$ distinct complex roots (no repeated root); what fails otherwise | A3.3.4 | $(x-1)^2\nmid x^2-1$ |
| A3.3.6 | Irreducibility justified: a lemma ($1,\sqrt p,\sqrt q,\sqrt{pq}$ independent over $\mathbb Q$ for different primes) with proof; 2009 PUMaC B4 and 2017 Duke 9 now prove that nothing of lower degree works and that the polynomial is unique | A3.3.6 | the cubes used in both solutions; `minimal_polynomial` |
| N2.1 | The root bound modulo a prime (Lagrange) used in 2013 PUMaC A7 is now proved in the solution by induction on the degree, with the composite counterexample $x^2\equiv1\pmod8$ | Challenge Problem; packet dependency row | every monic cubic modulo $3,5,7,11$ has at most $3$ roots |
