# Batch 27 · Combinatorics & Probability III

On December 17 the owner approved the Volume III plan (CR-12: "I approve all the plans"). On December 20 the owner asked Claude to start Combinatorics & Probability III ("Can you start on C3 then?") and set the order of work after it: the Algebra III rewrite, then the Volume I books G1, A1, N1 and C1. The owner also asked that the full checks run on GitHub, periodically, rather than in the session. New material stays on the preview shelf, one chapter per commit, with the owner's review before release.

## What the student is training for

The same aim as Geometry III (Batch 24) and Number Theory III (Batch 26): difficult problems with exact answers, chosen for the idea they teach, from the whole archive and our own problems. AUTHORING-STANDARD §12.2 states the Combinatorics & Probability test: a state must preserve the correct counts or weights. Each packet records what the reader can now establish beyond C2, what the reader must decide without a cue, and the chapter's stress test from [C3-STRESS-TESTS.md](../C3-STRESS-TESTS.md).

## How each chapter is made

The model is Number Theory III's: the chapter file `js/data/curriculum/combinatorics-3/c3.NN.js`, a verify script that recomputes every answer by enumeration and checks the theorems on small cases (`tools/curriculum/verify/c3_NN.py`), a figure script for every visual item (`tools/curriculum/figures/c3_NN.py`), and a packet (`curriculum/packets/C3.N.md`). Hints follow the rule of the Geometry III hint pass: every Challenge item has one, two only for an especially hard one, and a Practice or Review item has one only when it is among the hardest archive problems of the chapter. Figures for archive Review and Challenge problems go in their solutions, as in Combinatorics & Probability II.

## Status

- C3.1 *Advanced Enumeration and Multi-Constraint Casework* written and verified in preview by Claude on 2026-12-20 (eight sections, the sixth an optional second pass; 14 Examples, 9 Checkpoints, 16 Practice, 7 Review, 5 Challenge; 29 archive keys recomputed, none changed; 16 figures). See [packet](../packets/C3.1.md).
- C3.2 *Advanced Inclusion–Exclusion and Restricted Permutations* written and verified in preview by Claude on 2026-12-20 (five sections, the fourth an optional extension; 9 Examples, 8 Checkpoints, 11 Practice, 7 Review, 4 Challenge; 18 archive keys recomputed, none changed; the unplaced pool for exact multiplicities and surjections is thin, so more items are our own; 12 figures). See [packet](../packets/C3.2.md).
- C3.3 *Bijections, Double Counting and Combinatorial Identities* written and verified in preview by Claude on 2026-12-20 (five sections; 16 Examples, 12 Checkpoints, 15 Practice, 7 Review, 4 Challenge; 21 archive keys recomputed, none changed; the unplaced pool for ballots is thin, so Section 4 uses more of our own problems; 8 figures). See [packet](../packets/C3.3.md).
- C3.4 *Restricted Distributions, Partitions and Lattice Paths* written and verified in preview by Claude on 2026-12-20 (six sections; 11 Examples, 9 Checkpoints, 17 Practice, 7 Review, 4 Challenge; 20 archive keys recomputed, none changed; no unplaced archive problem has two walls, so Section 3 is our own; 7 figures). See [packet](../packets/C3.4.md).
- C3.5 *Advanced Recurrences, State Models and Transfer Matrices* written and verified in preview by Claude on 2026-12-21 (seven sections, the sixth optional; 12 Examples, 7 Checkpoints, 13 Practice, 6 Review, 3 Challenge; 17 archive keys recomputed, none changed; 2 figures). See [packet](../packets/C3.5.md).
- C3.6 *Advanced Generating Functions and Coefficient Methods* written and verified in preview by Claude on 2026-12-21 (five sections, the fifth optional; 11 Examples, 10 Checkpoints, 21 Practice, 6 Review, 3 Challenge; 23 archive keys recomputed, none changed; 3 figures). See [packet](../packets/C3.6.md).
