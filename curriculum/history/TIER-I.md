# Tier I curriculum audit and redesign

> **A finished plan, kept as a record (2026-12-25).** The owner approved it on 2026-12-17, and all four Volume I books are written and live in the app since 2026-12-23. "Proposal" and "specifications" below are of its time.

**CR-13 · Proposal for review.** Keep an easy entrance. By graduation, students should be able to solve an unfamiliar problem with elementary tools, explain how they chose the model and verify that their answer works. Tier II can then spend time on the mathematics the elementary approach cannot yet reach.

[Exit forms and worked checks](../TIER-I-ASSESSMENTS.md) · [Series standard](../AUTHORING-STANDARD.md) · [Level guide](../spec/shelf-and-levels.md) · [Verification script](../../tools/old/check-tier-i.py)

## What the audit found

The original plans contained substantial mathematics. Their biggest weakness was the jump from a worked example to a harder question that still announced the method. A learner could repeat a derivation and finish a section without ever having to find the useful relationship. The difficulty labels also disagreed about where the books ended.

I checked the review suggestions against the 38 specifications, the written prerequisite pages for A2, G2 and C2, and the opening requirements in the 58 written Tier II chapters. N2.1 explicitly starts with coprime linear congruences, Bézout and integer equations. Its bus example moves from listing times to constructing a simultaneous solution. That is a useful boundary for the entire series. Students should arrive able to build and check the small model. Tier II develops more general tools and proves when they work.

All Tier I chapters are **specifications**. Each chapter file now gives a specific design change, an independent question, a reviewer solution or check, and a destination in Tier II. These describe intended instruction. No Tier I manuscripts, problem placements, learner results or release decisions are implied.

| Book | Sections before → proposed | Main risk | Decision |
|---|---:|---|---|
| [Algebra I](../books/algebra-1/README.md) | 58 → 56 | Students can execute a printed operation but cannot choose what to eliminate. | Rebuild the progression around switching forms and recovering inputs. |
| [Geometry I](../books/geometry-1/README.md) | 53 → 52 | The diagram already contains the solution. | Prioritize similarity, area, contacts and constructing a missing line. |
| [Number Theory I](../books/number-theory-1/README.md) | 49 → 47 | The plan uses notation before teaching it and sometimes stops at one example. | Fix the sequence and make reconstruction and completeness central. |
| [Combinatorics & Probability I](../books/combinatorics-1/README.md) | 53 → 52 | Learners inherit a partition, an equally likely sample space or a recurrence. | Require them to build and defend each one. |

### What earns a full section

Retain a section when it teaches a reusable relationship, supplies a real prerequisite or changes a student's decision in a way a short example cannot. Remove exercises that only change the story. A topic appearing in a contest is insufficient by itself.

- **Algebra.** Fold the inverse bill model into A1.3.5. Rounding belongs with error bounds in A1.3.4. Drop the dedicated money and clock lessons. Head starts and changing rates already teach relative motion.
- **Geometry.** Remove the rolling-circle and belt section. G2.12 introduces its rolling model locally. A student entering G2 needs chord distances, arcs, tangent lengths and the ability to draw a useful perpendicular. Keep one net and a realizable path. Drop the survey of all five regular solids.
- **Number theory.** Remove the two standalone lessons on figurate numbers and power intervals from the finale. Reuse integer bounds and square/cube overlap in mixed work. Drop calendar drills. Keep carry constraints and proofs of digit tests.
- **Counting.** Absorb chart reading into a single missing-data investigation. Move formal variance entirely to its written treatment in C2.10.4. Use that time to check geometric sample spaces, reverse conditioning and the effect of changing a rule.

Six end sections disappear. No surviving section changes number. The base arithmetic section keeps its ID because N2.10 explicitly refers to N1.6.3. Its first instruction moves to N1.5.1 and its later task now works backwards.

## What to teach before Tier II

A destination below describes a later use, not a requirement to teach the destination's theorem early. Check outside-subject knowledge when first needed. Only ask a student to study another subject in advance when the local example really needs it.

### Algebra

| Sequence | What the student should independently accomplish | What Tier II adds |
|---|---|---|
| A1.1–3 | Start with arithmetic repair when needed. Factor in either direction, recover a requested combination even with free variables, reverse a changing baseline and reject impractical solutions. | A2.1 formalizes sets and mappings. A2.2 develops power functions. A2.21 generalizes systems with matrices. |
| A1.4–5 | Distinguish reversible powering from a sign restriction. Compare parameters, construct symmetric quantities and verify root counts before calculating roots. | A2.6 studies quadratic families, A2.13 higher degrees, A2.20 complex algebra. |
| A1.6–8 | Compose two simple rules, reverse a restricted graph, keep holes through simplification and prove an elementary optimum can occur. | A2.7–8 formalize piecewise functions and inverses. A2.11–12 develop general inequalities. A2.14 treats rational functions systematically. |
| A1.9–10 | Derive an update from a process, recognize a legitimate infinite sum and reconstruct a polynomial from constraints. | A2.10 develops recurrence solution methods. A2.13 extends reconstruction to interpolation and transformed roots. |

**Previously easy to skip.** A2 explicitly expects cube identities, three-variable elimination, an introduction to $i$ and infinite geometric series. Their elementary versions are core. A1.4.5 no longer depends on a quadratic formula taught later. A1.5.5 returns to the postponed radical equation. Give the graph of a point locally in A1.2, before formal graph study.

### Geometry

| Sequence | What the student should independently accomplish | What Tier II adds |
|---|---|---|
| G1.1–2 | Separate markings from appearances. Justify a converse and add a segment that makes congruent triangles visible. | G2.1 organizes angle and polygon arguments in larger configurations. |
| G1.3–4 | Match reversed vertices, link two scale factors and invent a parallel or an altitude. Handle a foot on an extension. | G2.2–5 use these arguments within circle systems, cyclic criteria, power, Ptolemy and Stewart. |
| G1.5–7 | Recover lengths from areas, connect a center to its defining distances and decide which arc or contact length matters. | G2.4, G2.7 and G2.8 combine those facts with quadrilateral, general triangle and cevian methods. |
| G1.8–9 | Put axes where they eliminate an unknown, compare a synthetic start and locate a genuine section of a solid. | G2.6 develops analytic loci. G2.12–14 build systematic transformations, vectors and spatial analysis. |

**Previously hidden dependencies.** Supply the area argument for scaling in G1.3.3, radical basics in G1.4.1, and the local contact proof in G1.6.2. Supply any sector formula used before G1.7. Teach the equal tangent and opposite-side sum properties in core G1.7.6 because G2.4–6 use them. G1.7 has a measurement exit and a separate reasoning exit. For the first, ask for an arc and sector with known central angle. For the second, remove the central angle and vary the angle vertex. Whole-book review follows solid geometry.

### Number theory

| Sequence | What the student should independently accomplish | What Tier II adds |
|---|---|---|
| N1.1–3 | Count complete groups, prove divisibility by writing an equation, reconstruct prime exponents and use a Bézout combination as a witness. | N2.1 constructs inverses, classifies modular division and proves CRT. |
| N1.4–6 | Reverse factorial and divisor questions. Infer a base from columns. Convert a signed floor condition into exact integer bounds. | N2.4–5 develop multiplicative functions, valuation rules and lifting. N2.10 turns remainder patterns into period formulas. |
| N1.7–8 | Find the nonrepeating part of a short cycle, choose a useful obstruction, intersect short lists and bound every integer solution of a family. | N2.2–3 establish order and exponent reduction. N2.6–8 develop residue obstructions and structured integer equations. |
| N1.9 | Select a representation when several fit and prove why a first surviving candidate suffices or why no candidate works. | N2.9 and N2.11 require longer chains of arithmetic reasoning. |

**Previously hidden dependencies.** Floor starts with nonnegative groups in N1.1.4. N1.3 closes uniqueness of prime factorization. N1.4.6 provides its own separator count and overlap correction. N1.5 teaches carries before puzzles, using divisibility without assuming formal congruences. N1.7 compares unit and nonunit examples without assuming Fermat, Euler or order formulas.

### Combinatorics and probability

| Sequence | What the student should independently accomplish | What Tier II adds |
|---|---|---|
| C1.1–3 | Specify the object, reverse its encoding, prove every case occurs once, check multiplicities and repair two overlapping exclusions. | C2.1–4 extend enumeration, inclusion–exclusion, bijections and extremal arguments. |
| C1.4–5 | Count term selections in a product, build a weighted tree and recover an earlier choice from an observed event. | C2.7–9 develop constrained distributions, generating functions and general conditional models. |
| C1.6–7 | Interpret weights and areas, test a uniform model and count dependent occurrences using indicators. | C2.9–10 develop repeated inference, waiting times, variance and first-step methods. |
| C1.8–10 | Invent a two-state recurrence, verify its start, challenge a false uniqueness claim and count all surviving branches. | C2.5–6 generalize recurrences and states. C2.11 introduces graph structure. |

**Previously hidden dependencies.** Introduce elementary set operations, implications, one pigeonhole argument and parity in C1.1. Teach multinomial choice in C1.4.6 before C2.7. The fixed-trial and waiting-time preview needs only short histories. Keep the full formulas separate. Give a rectangle-area reminder for probability and a local place-value expansion for cross-subject counting. C1.9 is an interim laboratory. The cumulative form comes after C1.10.

## Checking the transition to the written second books

Use these as replacements for routine practice or as follow-ups to a missed [exit problem](../TIER-I-ASSESSMENTS.md). Keep the prompts apart in time. The right column is an author key. A student who supplies the answer after a diagram, table or equation was suggested still needs an independent attempt on a changed example.

| Subject and handoff | What to look for before moving on | If the argument breaks down |
|---|---|---|
| Algebra · A1.6–8 → A2.1.4–6, A2.8, A2.14 | Removing one input can leave its output available. The A1.6.4 square table first loses a route to 1, then loses 1 itself. A1.8.5 gives $[1,2]$ for both conditions and $(-2,4)$ for either or both. | Ask for a surviving input for each claimed output, then reverse the question. Retry on the restricted machine in exit 2. Keep formal image and inverse notation in II. |
| Geometry · G1.5–7 → G2.1–3, G2.8 | Given only the lengths in G1.5.5, there are two orders. With $D$ outside, $[ABD]/[ABC]=4/3$. Inside it is $2/3$. For a minor arc of $110^\circ$, the angles from the two open arcs are $55^\circ$ and $125^\circ$. | Redraw before calculating. Ask which part must be removed and which arc the vertex avoids. Try the chord problem in exit 3 without supplying the position of the center. Reserve signed coordinates for III. |
| Number theory · N1.3, N1.7–9 → N2.1.1–5 | In N1.7.3 the solution is 3 modulo 12, then none. In N1.9.3 the press counts are $2,5,8,11,14,17,20$. The step repeats after three presses. Target 7 is impossible because the counter stays 2 modulo 4. | If only the first hit is given, ask what repeats and why. If only a divisibility test is given, ask for an actual hit. Retry with both schedules in exit 4. General modular division and CRT belong to II. |
| Counting · C1.1–2, C1.5, C1.8 → C2.1, C2.6, C2.9 | The AABC experiment gives $6/9=2/3$ for a uniform word and $1/2$ for a uniform first letter after excluding C. In the bead problem RBR fails at the join, BBR succeeds. | Ask which choices are uniform or find two histories with different futures. Return to the bags or robot in exits 2 and 4. Keep general state recursions in II. |

**When subjects are studied separately.** For A2.1 have C1.1 and the subset choices in C1.2 and C1.4 available. C1.4.3 already proves the subset count that C2.1 cites from A2.1.3. A student starting with counting can use that proof directly. For G2.1 check unordered pairs from C1.2 alongside G1.3–5 and G1.7. For C2.9 revisit A1.9 geometric sums when an experiment can continue indefinitely. N2.1 can start entirely from N1. These are specific lessons to revisit on demand. They impose no order on the four whole books.

## Decision rule for future chapters

1. **Start low.** Give a simple situation and one direct check. Repair the specific missing skill. A learner with exact arithmetic can move straight to constructing a model.
2. **Change one condition.** Ask which step still works and why. Use a contrasting case in which the method fails or a cheaper route becomes available.
3. **Withdraw the cue.** Mix two previous strands into Review. Ask for a first move before a hint. Supply neither the auxiliary line, the variable, the modulus nor the state table. Accept a sound shorter solution. If it bypasses the intended skill, test that skill separately.
4. **Return later.** Use the [assessment forms](../TIER-I-ASSESSMENTS.md). Review the written setup, execution, validity and delayed transfer separately. Mark each independent, prompted or missing. Record the exact hint and whether a wrong answer came from arithmetic or from an invalid model.
5. **Decide what needs repair.** A student who can model, justify and adapt a new case independently is ready for the corresponding II work. A student who succeeds only after the representation is supplied needs another uncued task after a short targeted lesson. A failed stretch problem alone is no reason to repeat a volume. A correct guess cannot compensate for missing reasoning.

Before marking any chapter complete, show a derivation, a direct check, an independent problem with no usable heading clue, a changed condition and a later mixed task in the packet. Follow the [series review and verification requirements](../AUTHORING-STANDARD.md). Before setting numerical graduation thresholds, pilot the forms with learners who have and have not seen the archive cases. Compare setup quality, hint use and retention. The route checks show the proposed tools suffice. They cannot establish workload, teaching effectiveness or a student pass rate.
