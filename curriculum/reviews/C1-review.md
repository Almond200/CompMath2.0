<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Combinatorics & Probability I](../books/combinatorics-1/README.md) · C1 review

# Combinatorics & Probability I: the whole book read through (2026-12-23)

**Status: done.** C1.1 to C1.10 and the Combinatorics & Probability I Review were read in order, as a student would read them: opening, sections, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass) and the findings for [Geometry I](G1-review.md), [Algebra I](A1-review.md) and [Number Theory I](N1-review.md). The front matter, glossary and index had their own check when they were written ([packet](../packets/C1-review.md)).

## Judgement

The book holds together. Each chapter uses what came before it, and each close leads into the next chapter. No wrong answer was found, and the read-through changed no answer key. One explanation was wrong (C1.1 `ex-07b`), and one Review Problem repeated an Example. C1.2 and C1.10 needed no change.

## Fixed

- **A counterexample that didn't do its job.** C1.1 `ex-07b` (2007 AMC 10B 5) used one creature to refute three choices, and it refuted none of them. It now has three creatures, and the solution says which one refutes which choice.
- **The same question twice.** The Review had 2020 Lehigh 25, which asks the same as the Example 2019 AMC 10A 20 in C1.9.5. It's replaced by 2018 MBMT Upper Counting 6 (`rv-draft`), a draft in three stages.
- **An Example that gave away the next problem.** C1.9 `ex-exp` found the probability that two people sit side by side at a table for six, and the first practice problem asks for its opposite. The Example now has four couples and eight chairs.
- **Terms introduced twice.** C1.3.4 and C1.5.2 explained union and intersection as if they were new. They now point back to C1.1.1, and C1.5.2 says that the bar for the opposite event is the complement written with a small c before.
- **A reason was missing or loose.** C1.4 `g-165` now counts the pairs instead of naming a pile of balls. C1.6 `r-claim` now says why a median of 10 stays 10. C1.7 `d-22d` says "exactly if" where both directions are needed.
- **A wrong section reference.** The list "What you need" in C1.5 sent the reader to C1.1 for counting the complement. That's Section C1.3.4.
- **A missing heading.** C1.1.5 had no "Practice" line before its first practice problem.
- **Wording.** Four sentences in C1.4, C1.6, C1.7 and C1.8 read more naturally.

## Checks

The verify scripts of the eight changed chapters (927 values) and of the Review (29), `check-chapters.cjs`, `check-matter.cjs`, the display-width check, and the browser check of these chapters at both widths and in both themes pass.
