# Batch 31 · Combinatorics & Probability I

The last book of Volume I. The owner gave it to a separate Claude Duet task on December 23, while [Batch 30](B30-number-theory-i.md) writes Number Theory I. The task started on December 23 and works on `claude/combinatorics-i`. The plan is the one approved in CR-13 and completed in [CR-17](../history/FLOW-REVIEW.md#cr-17--final-audit-of-volume-i-before-it-is-written-2026-12-22). New material stays on the preview shelf until the owner decides a release.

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

Each chapter runs its verify script, `check-chapters.cjs` and `check-display-width.cjs`, and its figure script with `--check`. `check-preview.cjs` runs for the pages of the chapter; the other gates run on GitHub after the merge, and their result is read there.

## Status

Started on 2026-12-23. Each chapter is added here when it is merged.

- C1.1 *Counting Objects, Sets and Cases* written and verified in preview by Claude on 2026-12-23 (5 sections; 20 Examples, 8 Checkpoints, 109 Practice, 16 Review, 8 Challenge Problems; 3 proof problems; hints on 15; 11 figures; 145 archive problems; no key changed). See [packet](../packets/C1.1.md).
- C1.2 *Permutations and Combinations* written and verified in preview by Claude on 2026-12-23 (6 sections; 29 Examples, 10 Checkpoints, 109 Practice, 16 Review, 8 Challenge Problems; 3 proof problems; hints on 30; 12 figures; 147 archive problems; one key corrected: 2016 Utah Junior #29 is D). See [packet](../packets/C1.2.md).
- C1.3 *Restricted Arrangements and Distributions* written and verified in preview by Claude on 2026-12-23 (5 sections; 24 Examples, 9 Checkpoints, 94 Practice, 15 Review, 9 Challenge Problems; 2 proof problems; hints on 29; 11 figures; 126 archive problems; no key changed). See [packet](../packets/C1.3.md).
- C1.4 *Binomial Coefficients and Combinatorial Identities* written and verified in preview by Claude on 2026-12-23 (7 sections; 19 Examples, 8 Checkpoints, 74 Practice, 14 Review, 10 Challenge Problems; 5 proof problems; hints on 26; 5 figures; 78 archive problems; no key changed). See [packet](../packets/C1.4.md).
- C1.5 *Finite Probability and Conditional Events* written and verified in preview by Claude on 2026-12-23 (5 sections; 16 Examples, 6 Checkpoints, 121 Practice, 15 Review, 11 Challenge Problems; 1 proof problem; hints on 25; 7 figures; 156 archive problems; no key changed). See [packet](../packets/C1.5.md).
- C1.6 *Statistics, Weighted Averages and Geometric Probability* written and verified in preview by Claude on 2026-12-23 (4 sections; 11 Examples, 5 Checkpoints, 95 Practice, 13 Review, 15 Challenge Problems; 2 proof problems; hints on 38; 15 figures; 126 archive problems; no key changed). See [packet](../packets/C1.6.md).
- C1.7 *Expected Value and Simple Distributions* written and verified in preview by Claude on 2026-12-23 (6 sections; 15 Examples, 7 Checkpoints, 68 Practice, 11 Review, 10 Challenge Problems; 1 proof problem; hints on 21; 6 figures; 89 archive problems; no key changed). See [packet](../packets/C1.7.md).
- C1.8 *Paths, Recursion and Discrete Models* written and verified in preview by Claude on 2026-12-23 (5 sections; 13 Examples, 6 Checkpoints, 55 Practice, 12 Review, 13 Challenge Problems; 1 proof problem; hints on 25; 15 figures; 79 archive problems; no key changed). See [packet](../packets/C1.8.md).
- C1.9 *Integrated Counting and Probability* written and verified in preview by Claude on 2026-12-23 (5 sections; 12 Examples, 6 Checkpoints, 74 Practice, 10 Review, 16 Challenge Problems; 1 proof problem; hints on 30; 7 figures; 103 archive problems; no key changed). See [packet](../packets/C1.9.md).
- C1.10 *Elementary Logic, Deduction and Constraints* written and verified in preview by Claude on 2026-12-23 (4 sections; 9 Examples, 5 Checkpoints, 72 Practice, 12 Review, 17 Challenge Problems; 1 proof problem; hints on 28; 7 figures; 104 archive problems; no key changed). See [packet](../packets/C1.10.md).
- Front and back matter and the *Combinatorics & Probability I Review* (30 problems, 22 from the archive) written and verified in preview by Claude on 2026-12-23. See [packet](../packets/C1-review.md). `2024-amc-10a-9` and `2017-aime-ii-4` aren't in it, because C2.3 and C2.1 already use them.
- The whole book was read through by Claude on 2026-12-23 ([findings](../reviews/C1-review.md)). Batch 31 is done.
