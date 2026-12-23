# Batch 31 · Combinatorics & Probability I

The last book of Volume I. The owner gave it to a separate Claude Duet task on December 23, while [Batch 30](B30-number-theory-i.md) writes Number Theory I. The task started on December 23 and works on `claude/combinatorics-i`. The plan is the one approved in CR-13 and completed in [CR-17](../FLOW-REVIEW.md#cr-17--final-audit-of-volume-i-before-it-is-written-2026-12-22). New material stays on the preview shelf until the owner decides a release.

## What the student is training for

AMC 8 at the start, substantial AMC 10 and accessible AMC 12 problems at the end, and a few AIME problems with a complete elementary route. The main risk of this book is that counting becomes a choice of formula from a keyword. So each chapter asks first what one outcome is, checks that every outcome is counted once, and tests the count on a small case. The [exit assessments](../TIER-I-ASSESSMENTS.md) say what a finished student can do.

## How each chapter is made

- The student knows arithmetic, fractions and simple algebra. Any other prerequisite is named in "What you need".
- Facts from later chapters are not used early. Where an archive problem needs one, it is placed later.
- Contest problems come from the whole archive, easiest first within a section. Our own problems fill what the archive lacks: proofs, false claims, problems with a hidden condition.
- Lists, tables, trees, slots and grids carry the explanations. Every problem with a visual element gets a figure.
- Files: `js/data/curriculum/combinatorics-1/c1.NN.js`, figures from `tools/curriculum/figures/c1_NN.py`, checks in `tools/curriculum/verify/c1_NN.py` (shared start in `volume1.py`), and a packet. Counts are verified by listing the outcomes wherever that is possible.
- Hints follow AUTHORING-STANDARD §14: each Challenge Problem has one or two, and only the hardest Practice and Review Problems have one.

## Where each kind of problem goes

Counting problems can often be solved by tools from several chapters, so each archive problem is placed where its intended route first becomes available. The order of tools is fixed by the plan:

- **C1.1** has no formula for choosing. Lists, trees, sums of disjoint cases and products of choices only; a problem whose short route needs $\binom nk$ waits for C1.2.
- **Two overlapping sets.** C1.1.3 counts them by cutting the picture into disjoint regions (only $A$, only $B$, both), which is the repair of an overlapping case split. The formula with the correction term, and the complement of a union, are stated in C1.3.4. Venn problems are shared between the two places by this rule.
- **Logic.** C1.1.1 has sets, "every" and "some" as inclusion, implication, its converse and a counterexample. Contrapositive, inverse, negation of quantifiers and the card-turning tests wait for C1.10.1.
- **Probability** waits for C1.5, geometric probability and averages for C1.6, expected value for C1.7, lattice paths and recurrences for C1.8.
- Problems that need ideas from Volume II (general inclusion–exclusion, generating functions, Bayes in general, states with more than two columns) are not placed.

## Problems kept out of the chapters

- The five archive problems of the [exit assessments' calibration](../TIER-I-ASSESSMENTS.md#counting) (`2024-amc-10a-9`, `2023-amc-12b-8`, `2022-amc-12b-12`, `2026-amc-10b-16`, `2017-aime-ii-4`) are kept for the Combinatorics & Probability I Review.
- The archive repeats many problems under two contests (a Pascal and a Cayley problem, the lower and upper MBMT rounds, the Utah junior and senior papers, the PUMaC divisions). Only one of each pair is placed; the packet names the twin.

## Checks

Each chapter runs its verify script, `check-chapters.cjs` and `check-display-width.cjs`, and its figure script with `--check`. This cloud computer has no browser, so `check-preview.cjs` runs on GitHub with the other gates after each merge, and its result is read there.

## Status

Started on 2026-12-23. Each chapter is added here when it is merged.

- C1.1 *Counting Objects, Sets and Cases* written and verified in preview by Claude on 2026-12-23 (5 sections; 20 Examples, 8 Checkpoints, 109 Practice, 16 Review, 8 Challenge Problems; 3 proof problems; hints on 15; 11 figures; 145 archive problems; no key changed). See [packet](../packets/C1.1.md).

## Handoff (2026-12-23)

The owner moved the rest of this book from the Claude Duet task to the Claude Code chat that writes Number Theory I. Where things stand:

- **Done and merged:** C1.1, with its packet, figures and verify script, registered in `shelf.js` and `index.html`.
- **Half done:** C1.2. The opening, every section body, the close, all C1.2.1 items and the finished figure script are in [B31-drafts/C1.2](B31-drafts/C1.2/README.md). The README there lists every remaining item id with its problem and checked key, and the steps to finish. Nothing of C1.2 is registered in the app yet.
- **Problems chosen for C1.2** are listed in that README and are not yet in a packet, so `candidates.cjs` still offers them. Don't place them in another chapter.
- **Keys:** every key checked so far matches the live key; none was changed.
- **Not started:** C1.3 to C1.10, the front and back matter, the C1 Review (keep the five calibration problems above for it) and the read-through with findings in `curriculum/reviews/C1-review.md`.
- **Next step:** finish C1.2 from the draft folder, then delete the draft folder in the same change.
