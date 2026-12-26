# Batch 30 · Number Theory I

On December 23 the owner asked Claude to write the last two books of Volume I: Number Theory I, then Combinatorics & Probability I. Later that day the owner gave the second book to a separate Claude Duet task ([Batch 31](B31-combinatorics-i.md)), so this batch is Number Theory I alone. The plan is the one approved in CR-13 and completed in [CR-17](../history/FLOW-REVIEW.md#cr-17--final-audit-of-volume-i-before-it-is-written-2026-12-22). New material stays on the preview shelf until the owner decides a release.

## What the student is training for

AMC 8 at the start, substantial AMC 10 and accessible AMC 12 problems at the end, and a few AIME problems with a complete elementary route. The main risk of this book is that number theory becomes a list of tricks for remainders and divisors. So each chapter asks first which small piece of information decides the problem, separates "necessary" from "sufficient", and tests every result in the original statement. The [exit assessments](../TIER-I-ASSESSMENTS.md) say what a finished student can do.

## How each chapter is made

- The student knows the first three chapters of Algebra I. Any other prerequisite is named in "What you need".
- Facts from later chapters are not used early. Unique factorization is used in N1.2 and proved in N1.3; divisor counting waits for N1.4, bases for N1.5, negative floors and irrationality for N1.6, congruences for N1.7. Where an archive problem needs one of these, it is placed later.
- Contest problems come from the whole archive, easiest first within a section. Problems whose answer is a list of ordered pairs stay out, because the app would read the order of the list as part of the answer. Our own problems fill what the archive lacks: proofs, false claims, problems with a hidden condition.
- Number lines, blocks, grids and tables carry the explanations. Every problem with a visual element gets a figure.
- Files: `js/data/curriculum/number-theory-1/n1.NN.js`, figures from `tools/curriculum/figures/n1_NN.py` (shared constructions in `geometry1.py`), checks in `tools/curriculum/verify/n1_NN.py` (shared start in `volume1.py`, which compares each computed value with every printed choice), and a packet.
- Hints follow AUTHORING-STANDARD §14: each Challenge Problem has one or two, and only the hardest Practice and Review Problems have one.

## Status
- N1.1 *Integers, Divisibility and Parity* written and verified in preview by Claude on 2026-12-23 (5 sections; 16 Examples, 6 Checkpoints, 122 Practice, 14 Review, 8 Challenge Problems; 2 proof problems; hints on 13; 8 figures; 153 archive problems; no key changed). See [packet](../packets/N1.1.md).
- N1.2 *Primes and Unique Factorization* written and verified in preview by Claude on 2026-12-23 (6 sections; 15 Examples, 7 Checkpoints, 144 Practice, 15 Review, 9 Challenge Problems; 2 proof problems; hints on 21; 6 figures; 178 archive problems; no key changed). See [packet](../packets/N1.2.md).
- N1.3 *Greatest Common Divisors and Least Common Multiples* written and verified in preview by Claude on 2026-12-23 (5 sections; 13 Examples, 6 Checkpoints, 100 Practice, 14 Review, 8 Challenge Problems; 4 proof problems; hints on 20; 5 figures; 120 archive problems; no key changed). See [packet](../packets/N1.3.md).
- N1.4 *Divisors, Factorials and Prime Exponents* written and verified in preview by Claude on 2026-12-23 (6 sections; 15 Examples, 7 Checkpoints, 144 Practice, 14 Review, 8 Challenge Problems; 2 proof problems; hints on 19; 4 figures; 172 archive problems; no key changed). See [packet](../packets/N1.4.md).
- N1.5 *Digits, Bases and Rational Representations* written and verified in preview by Claude on 2026-12-23 (6 sections; 15 Examples, 7 Checkpoints, 190 Practice, 14 Review, 8 Challenge Problems; 1 proof problem; hints on 15; 4 figures; 219 archive problems; 2026 MBMT Lower NT 8 and Upper NT 6 corrected from 99 to 100 with a grading note). See [packet](../packets/N1.5.md).
- N1.6 *Integer Parts, Rationality and Exact Number Sense* written and verified in preview by Claude on 2026-12-23 (4 sections; 10 Examples, 6 Checkpoints, 147 Practice, 14 Review, 9 Challenge Problems; 8 proof problems; hints on 62; 5 figures; 160 archive problems; one printed choice corrected (2010 Fermat 23) and a second valid answer accepted (2015 Columbus State 28), see AUDITS.md). See [packet](../packets/N1.6.md).
- N1.7 *Modular Arithmetic and Linear Congruences* written and verified in preview by Claude on 2026-12-23 (5 sections; 13 Examples, 6 Checkpoints, 134 Practice, 16 Review, 8 Challenge Problems; 6 proof problems; hints on 50; 6 figures; 155 archive problems; the key of 2020 SMT General 4 corrected from 5 to 8, with a grading note, see AUDITS.md). See [packet](../packets/N1.7.md).
- N1.8 *Elementary Diophantine Equations* written and verified in preview by Claude on 2026-12-23 (5 sections; 12 Examples, 6 Checkpoints, 133 Practice, 16 Review, 10 Challenge Problems; 4 proof problems; hints on 32; 11 figures; 157 archive problems; no key changed). See [packet](../packets/N1.8.md).
- N1.9 *Integrated Integer Problem Solving* written and verified in preview by Claude on 2026-12-23 (5 sections; 11 Examples, 6 Checkpoints, 61 Practice, 16 Review, 9 Challenge Problems; 4 proof problems; hints on 23; 7 figures; 89 archive problems; no key changed). See [packet](../packets/N1.9.md).
- Front and back matter and the *Number Theory I Review* (30 problems, 20 from the archive) written and verified in preview by Claude on 2026-12-23. See [packet](../packets/N1-review.md).
- The whole book read through by Claude on 2026-12-23 ([findings](../reviews/N1-review.md)). Batch 30 is done.
