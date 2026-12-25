<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Algebra III Review packet](../packets/A3-review.md) · Algebra III read-through

# Algebra III: read-through of the ten chapters (2026-12-22)

**Status: done.** A3.1 to A3.10 were read in order after the last chapter was written: opening, sections, proofs, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass) and against each other (forward references, repeated ideas, notation).

## Answer keys

No key of a problem placed in a chapter was changed: each was recomputed when its chapter was written, and the verify scripts still pass. One key was corrected while the volume Review was chosen: 2016 CMIMC Algebra 8, $235$ to $240$ ([packet](../packets/A3-review.md)).

Two more keys that looked wrong while the chapters were being written are now corrected, each with a grading note. Neither problem is placed in a book.

- `2022-smt-algebra-10`: 4072 to 4060. The official solution writes the sum as $-2c_3/c_1$ and then drops the factor $2$.
- `2023-girls-in-math-at-yale-individual-12`: 133 to 147. The organizer published only the answer; the printed test agrees with our statement.

## Errors fixed

- **Wrong numbers.**
  - A3.3, 2018 BMT Algebra 3: one product of differences in the interpolating polynomial was wrong (60 for 40). The conclusion is the same.
  - A3.6, 2016 Lehigh: the errors of the Fibonacci ratios shrink by a factor of about $\varphi^2$, not $\varphi$.
- **Lost characters.** A3.3, 1976 AHSME 25: a lost backslash printed "6 e0" for $6\ne0$.
- **Missing hypotheses (A3.4).** The theorem on contact at an interior maximum needs a nonconstant polynomial, and the supporting line of a convex sequence needs $n\ge0$.
- **Incomplete arguments.** A3.3, the comparison of five roots: (A) against (C) and the linear choice (E) were not compared. A3.4, the continued fraction with the numbers $1$ to $5$: the order in which the numbers are assigned is now justified.
- **Notation.** A3.2 called a product $\pi$; it is now $m$.
- **Forward references.** The closes of A3.4, A3.5, A3.6 and A3.8 announced things the later chapters do not do. They now say what the chapters contain.
- **Internal wording.** A mention of "the specification" in the text of A3.2. A3.5 used Cayley's formula without a source; it now names Chapter C3.8.

## Hints

Hints that handed over the method were rewritten as questions or pointers (AUTHORING-STANDARD §14): 3 in A3.1, 6 in A3.2, 6 in A3.4, 8 in A3.5, 12 in A3.6, 13 in A3.7 and 15 in A3.8, and one in A3.8 was removed. Those of A3.3, A3.9 and A3.10 were read and left as they are.

## Checks

`check-chapters.cjs`, `check-matter.cjs` and the display-width check report no errors, and `check-preview.cjs` (now `check-pages.cjs`) passes on all ten chapters and the front and back matter at both widths and in both themes.
