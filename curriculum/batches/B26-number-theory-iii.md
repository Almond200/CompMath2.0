# Batch 26 · Number Theory III

On December 17 the owner approved the Volume III plan (CR-12: "I approve all the plans"). On December 19 the owner asked Claude to go on from Geometry III to Number Theory III and Combinatorics & Probability III without stopping for review between chapters ("I will review later"). Keep new material on the preview shelf, one chapter per commit, with the owner's review before release.

## What the student is training for

The same aim as Geometry III (Batch 24): difficult problems with exact answers, chosen for the idea they teach, from the whole archive and our own problems. AUTHORING-STANDARD §12.2 states the Number Theory test: a modular restriction must lead to a complete list or a valid obstruction. Each packet records what the reader can now establish beyond N2, what the reader must decide without a cue, and the chapter's stress test from [N3-STRESS-TESTS.md](../N3-STRESS-TESTS.md).

## How each chapter is made

The model is Geometry III's: the chapter file `js/data/curriculum/number-theory-3/n3.NN.js`, a verify script that recomputes every answer by search and checks the theorems on small cases (`tools/curriculum/verify/n3_NN.py`), a figure script for every visual item (`tools/curriculum/figures/n3_NN.py`), and a packet (`curriculum/packets/N3.N.md`). Hints follow the rule of the Geometry III hint pass: every Challenge item has one, two only for an especially hard one, and a Practice or Review item has one only when it is among the hardest archive problems of the chapter.

## Status

- N3.1 *Strategic Modular Arithmetic and Simultaneous Constraints* written and verified in preview by Claude on 2026-12-19 (five sections, 14 Examples, 8 Checkpoints, 29 Practice, 9 Review, 5 Challenge; 38 archive keys recomputed, none changed). See [packet](../packets/N3.1.md).
- N3.2 *Orders, Power Towers and Periodic Residues* written and verified in preview by Claude on 2026-12-19 (six sections, the sixth an extension; 15 Examples, 9 Checkpoints, 27 Practice, 7 Review, 7 Challenge; 34 archive keys recomputed, none changed; the stress-test note for 2021 SMT Number Theory 8 corrected). See [packet](../packets/N3.2.md).
- N3.3 *Prime Valuations, Factorials and Exponent Lifting* written and verified in preview by Claude on 2026-12-19 (six sections, the sixth an extension; 16 Examples, 10 Checkpoints, 30 Practice, 7 Review, 7 Challenge; 34 archive keys recomputed, none changed). See [packet](../packets/N3.3.md).
- N3.4 *Arithmetic Functions, Divisor Sums and Multiplicative Structure* written and verified in preview by Claude on 2026-12-20 (five sections, the fourth an extension; 15 Examples, 10 Checkpoints, 23 Practice, 9 Review, 7 Challenge; 43 archive keys recomputed, none changed; 2019 HMMT February A&NT 8 made an Example because its key overflows the app's answer check). See [packet](../packets/N3.4.md).
- N3.5 *Quadratic Residues and Modular Solvability* written and verified in preview by Claude on 2026-12-20 (five sections; 13 Examples, 12 Checkpoints, 17 Practice, 5 Review, 5 Challenge; 18 archive keys recomputed, none changed; the pool of unplaced archive problems on residues is thin, so more items are our own; the database statement of 2025 HMMT February A&NT 9 had lost the definition of $f$ and is restored from the official paper). See [packet](../packets/N3.5.md).
- N3.6 *Advanced Diophantine Equations and Integer Bounds* written and verified in preview by Claude on 2026-12-20 (six sections; 14 Examples, 11 Checkpoints, 21 Practice, 6 Review, 5 Challenge; 27 archive keys recomputed, none changed; three figures: a solution band, the $120^\circ$ conic and a Vieta staircase). See [packet](../packets/N3.6.md).
- N3.7 *Pell Equations, Norms and Structured Integer Sequences* written and verified in preview by Claude on 2026-12-20 (six sections; 15 Examples, 12 Checkpoints, 15 Practice, 6 Review, 5 Challenge; 16 archive keys recomputed, none changed; two figures: the two chains of $x^2-2y^2=7$ on the hyperbola and on a logarithmic scale). See [packet](../packets/N3.7.md).
- N3.8 *Advanced Digits, Bases and Carry Problems* written and verified in preview by Claude on 2026-12-20 (six sections; 13 Examples, 9 Checkpoints, 23 Practice, 6 Review, 5 Challenge; 29 archive keys recomputed, one corrected: 2024 GIM Individual #11, 10841 to 10829; two figures: the columns and carries of a reverse sum, and the rotations of 142857). See [packet](../packets/N3.8.md).
- Next: N3.9 *Advanced Integer Extremes, Floors and Mixed Number Theory*.
