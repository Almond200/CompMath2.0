<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Number Theory I](../books/number-theory-1/README.md) · N1 review

# Number Theory I: the whole book read through (2026-12-23)

**Status: done.** N1.1 to N1.9 were read in order, as a student would read them: opening, sections, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass) and the findings for [Geometry I](G1-review.md) and [Algebra I](A1-review.md). The front and back matter and the Number Theory I Review had their own check when they were written ([packet](../packets/N1-review.md)).

## Judgement

The book holds together. Each chapter uses what came before it, and each close leads into the next chapter. No error in a result was found, and the read-through changed no answer key. N1.1 and N1.6 needed no change.

## Fixed

- **Solutions that were hard to follow.** Six were rewritten or got the missing step:
  - N1.2 `k-22b` now shows the shift by k places, and `ch-13a` does its last check backward, pirate by pirate.
  - N1.4 `f-96a` and `a-19b` each had one sentence that didn't say what it meant.
  - N1.9 `r-13c` now has one reason for all years from 2000 to 2012 (two equal digits), and `r-21p` says why the third divisor is p² or a second prime.
- **Used before it was explained.** N1.3 `b-71a` has the word "congruent" in its statement, four chapters before N1.7. The solution now says what it means there.
- **A reason was missing.** N1.8.5 gave the number of integers from u to v without a word about the "plus one". It now lists them.
- **Vague references.** N1.5 `ch-08a` now links to the practice problem it uses, and N1.8.4 names N1.8.2 instead of "the last section but one".
- **Division written with a colon.** Three places in N1.9 now use ÷. A colon stays for ratios.
- **Wording.** Five sentences in N1.2, N1.4 and N1.7 read more naturally.

## Checks

The verify scripts of the seven changed chapters (1,093 values), `check-chapters.cjs`, the display-width check, and the browser check of these chapters at both widths and in both themes pass.
