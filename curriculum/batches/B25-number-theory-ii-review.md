<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 25

# Batch 25: finishing Number Theory II as one textbook

All eleven chapters of Number Theory II are written and verified (Batch 23 ended 2026-12-14). This batch finishes the volume with Combinatorics & Probability II's Batch 19 (`B19-combinatorics-ii-review.md`) as the model, but lighter: the owner asked for no full content review of the chapters (2026-12-13), and for the front and back matter and the review set (2026-12-14, "Add them too").

**Unchanged throughout:** the five item kinds and their quantities (§7, §11), the difficulty system, the editorial rules and the reference cards. No new feature or category is introduced.

## 1. Order of work

| Stage | What | Status |
|---|---|---|
| A | **Light finish** of N2.1 to N2.11: difficulty order of the problem lists (§15.4), hints, a diagram for every visual problem, a misconception Checkpoint in every chapter. | Done 2026-12-14 |
| B | **Supporting material** (§15.1): front matter (Preface, How to Use This Book, Prerequisites with a self-check, Notation and conventions); back matter (the Number Theory II Review, the Glossary, the subject index, and the generated theorem index and sources). | Done 2026-12-14 |
| C | **In-depth review of N2.10 and N2.11** (owner, 2026-12-14): every solution read for gaps and loose arguments. N2.1 to N2.9 again if there is room. | N2.10 and N2.11 done 2026-12-15; N2.1 to N2.9 done 2026-12-22 ([findings](../reviews/N2.1-9-review.md)); N2.10 and N2.11 also read for teaching 2026-12-22 ([findings](../reviews/G3-review.md)) |

## 2. Light finish (Stage A)

- **Order.** 15 Practice lists with a step of more than 250 rating points reordered, and 10 Challenge sets sorted to rise. Problems of our own keep their places, and no solution comes before one it cites. The Review sets of N2.2, N2.7 and N2.8 now open with the easier problems.
- **Hints.** N2.1 had none; 9 were added. 9 hints in N2.2, N2.4, N2.10 and N2.11 that stated the key fact or gave an order are now questions.
- **Diagram.** The nine-card shuffle of 2014 CHMMC 7 (N2.2 Review).
- **Checkpoints.** A misconception Checkpoint each for N2.9 (the mediant is not the average), N2.10 (reduce before judging a terminating decimal) and N2.11 (lifting the exponent for $p=2$), which had none.
- **Cross-references.** N2.3.3 says which later chapters use primitive roots. N2.6's "What you need" said primitive roots are used in N2.6.3; they are used in N2.6.5.

## 3. Supporting material (Stage B)

- **Front matter** (`js/data/curriculum/number-theory-2/matter.js`): Preface, How to Use This Book, Prerequisites with ten self-check items (verified in `tools/curriculum/verify/n2_front.py`), Notation and conventions.
- **Glossary** of 91 terms and a **subject index** of 254 terms, each placed where the term is taught. Terms whose search pattern found the wrong sections got hand-placed locations; terms the text never teaches were left out (quadratic reciprocity among them).
- **Number Theory II Review**: 26 archive problems, each using at least two chapters ([packet](../packets/N2-review.md); `js/data/curriculum/number-theory-2/review.js`; every answer recomputed in `tools/curriculum/verify/n2_review.py`).
- **Answer key fixed.** 2016 CMIMC Number Theory 6: 833 to 831, because the condition $1<a<2016$ excludes the residues $0$ and $1$. A grading note, a review record and review guidance go with it.

## 4. In-depth review of N2.10 and N2.11 (Stage C)

Every theorem, Example, Checkpoint, Practice, Review and Challenge solution in N2.10 and N2.11 was read line by line and its arithmetic redone. No answer was wrong. Four small fixes:

- N2.10, 2019 UMD Part I 17: the case $c=0$ was skipped; one clause now rules it out.
- N2.10, 2017 PUMaC Number Theory (the base-sum ratio): the problem asks for the nearest integer, and the last sentence now says why $5394$ is nearest instead of "within $1$".
- N2.10, the period of $\frac1{99^2}$: a doubled comma.
- N2.11, the last three digits of $2^{2026}$: the list of numbers $\equiv114\pmod{125}$ below $1000$ left out $989$.
