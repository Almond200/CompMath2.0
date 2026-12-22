<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Geometry I](../books/geometry-1/README.md) · G1 review

# Geometry I: the whole book read through (2026-12-22)

**Status: done.** G1.1 to G1.9 were read in order, as a student would read them: opening, sections, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass). The front and back matter and the Geometry I Review had their own check when they were written ([packet](../packets/G1-review.md)).

## Judgement

The book holds together. Each chapter uses only what came before it, the same tool keeps the same name, and each close leads into the next chapter. No mathematical error was found, and no archive key was changed.

## Fixed

- **Answers printed just above the question.** Four Checkpoints:
  - G1.7 `c-turn` asked for the sum the theorem had just given. It now asks how many sides a convex polygon with only acute angles can have.
  - G1.7 `c-arcs` keeps its question, and the sentence above it that answered it is now in the solution.
  - G1.8 `c-fold` repeated the first line of the theorem. It now asks where the crease lies when a corner lands on the opposite corner.
  - G1.9 `c-sec` repeated the rule for parallel faces. It now asks which polygon cannot be a section of a cube, and the rule gives the answer.
- **Wrong reference.** G1.9 `ex-hexa` cited G1.7.2 for the regular hexagon, which is in G1.7.1.
- **Theorem names in sentences.** About thirty references read badly, such as "by isosceles triangles" or "By medians and area". Ten theorems have a clearer name in prose (for example "the isosceles triangle theorem"), and the references have their article.
- **A fact proved twice without saying so.** Points equally far from the sides of an angle are in G1.2.5 and again in G1.6.2. G1.6 now says so and lists it under "What you need".
- **Wording.** The last paragraph of G1.1 and the solution of G1.4 `p-cayley04`.

## Checks

The verify scripts of G1.7 to G1.9, `check-chapters.cjs`, `check-matter.cjs`, the display-width check, and the browser check of all nine chapters at both widths and in both themes pass.
