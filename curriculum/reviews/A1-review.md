<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Algebra I](../books/algebra-1/README.md) · A1 review

# Algebra I: the whole book read through (2026-12-23)

**Status: done.** A1.1 to A1.10 were read in order, as a student would read them: opening, sections, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass). The front and back matter and the Algebra I Review had their own check when they were written ([packet](../packets/A1-review.md)).

## Judgement

The book holds together. Each chapter uses what came before it, and each close leads into the next chapter. No error in a result was found, and the read-through changed no answer key.

## Fixed

- **The text worked a practice problem.** Three places in the text did the main step of a problem in the same section, so their numbers changed:
  - A1.4.3 used √48 = 2√12, the first step of `ex-18f`. It now uses √40.
  - A1.4.4 compared √2 with ∛3, which is most of `p-05v`. It now compares √3 with ∛5.
  - A1.5.1 factored the equation of `ex-10f`. The text now factors 3x² − 10x + 8, and the Example does its own factoring.
- **The same thing taught twice.** A1.10.3 solved the equation 2x⁴ − 9x³ + 14x² − 9x + 2 = 0 again in full, although A1.7.2 had solved it. It now points back and says what is new. A1.5.1 now says that the zero-product rule is known from A1.1.4.
- **A question that came too early.** The opening Checkpoint of A1.6 stood above the table that its solution uses. It now follows the table and the graph.
- **"What you need" was incomplete.** A1.1, A1.5 and A1.8 use the Pythagorean theorem and now list it. A1.6 lists the distance between points. A1.3 said that A1.1.1 covers percent, which it doesn't.
- **Used before it was explained.** The graph of an equation (A1.1 `p-16a`), the floor symbol (A1.4 `p-10a`), the number e (A1.6 `r-08r`), and the sum of the first odd numbers (A1.8 `r-24a`, proved in A1.9.1).
- **Wrong reference.** A1.10.4 cited A1.7 for testing results after squaring, which is A1.4.
- **Division written with a colon.** A1.1 and A1.9 wrote division as a : b. They now use ÷; a colon stays for ratios.
- **Spelling and wording.** British spellings (centre, neighbour, colour, kilometre) now match the other books, and about ten questions and sentences read more naturally, such as "How many fixed points does f have?"

## Checks

The verify scripts of A1.1 to A1.10, `check-chapters.cjs`, `check-matter.cjs`, the display-width check, and the browser check of all ten chapters at both widths and in both themes pass.
