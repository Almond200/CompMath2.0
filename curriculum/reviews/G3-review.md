<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · [Geometry III](../books/geometry-3/README.md) · G3 review

# Geometry III, and N2.10 and N2.11: read for teaching (2026-12-22)

**Status: done.** G3.1 to G3.12, N2.10 and N2.11 were each read in full as a student would read them: opening, sections, every item, solution and hint, and the close, against the list of past faults in [AUTHORING-STANDARD §15.3](../AUTHORING-STANDARD.md#153-the-chapter-pass). Until now these fourteen chapters had an accuracy review only. With this read, every chapter of the eight written books has been read for teaching.

## Answer keys

No archive key was changed.

## Errors fixed

- **False or backward sentences.**
  - G3.3 `c-sign` said the radical axis is nearer the smaller circle. It is nearer the edge of the larger one.
  - G3.12.2 said unbalanced unit vectors point where the sum of distances increases fastest. They point where it decreases fastest.
  - N2.11.2 introduced the 2000 AIME problem with the two halves of the argument exchanged: each smaller $n$ is ruled out by one bad factorization, and the answer needs a proof that it has none.
- **Incomplete.** G3.7 `p-locus2` also leaves out the second point where the line meets the circumcircle.
- **Wrong reference.** G3.4 cited G3.3.4 three times for centers of similarity, which are in G3.3.8.
- **Unclear.** G3.11.4 now explains why the projection identity becomes the sum of three squares at a right corner. The counterexample for Cavalieri's principle moved from a Checkpoint into G3.11.5, where the text needs it.

## Teaching fixes

- **Answers printed just above the question (fault 10).** This was the main fault of the book. Forty-six Checkpoints asked for a fact the text had just stated, and each has a new question on the same idea that the reader has to work out:
  - G3.2 `c-half`, `c-equal`; G3.4 `c-reverse`, `c-scaled`, `c-contact`; G3.5 `c-branch`, `c-degree`, `c-half`, `c-test`, `c-order`;
  - G3.6 `c-rotate`, `c-stretch`, `c-vertical`, `c-center`, `c-inside`, `c-tangent`, `c-pole`, `c-family1`, `c-family2`, `c-circles`;
  - G3.7 `c-shear`, `c-zeros`, `c-stretch`; G3.8 `c-zero`, `c-par`, `c-off`, `c-compose`, `c-route`; G3.9 `c-side`, `c-back`, `c-two`, `c-neg`, `c-admit`;
  - G3.10 `c-120`, `c-three`, `c-shift`, `c-width`, `c-repeat`; G3.11 `c-r2`, `c-supp`, `c-proj`, `c-cav`, `c-reduce`, `c-sign`; G3.12 `c-lost`, `c-valid`.
- **A Checkpoint before its tool.** G3.5 `c-degree` used the half-angle substitution before the text introduced it. It now follows the theorem and its example.
- **Repeated problems.** G3.4 `r-reverse`, G3.5 `p-chord`, G3.7 `p-unlabeled`, G3.9 `r-outer` and G3.10 `r-713` repeated an earlier problem or its answer. Each asks something new, with a new or redrawn figure where it has one.
- **Layout.** Three displays had the next sentence on their last line, and three formulas in N2.11 were too wide for a phone.

## Left as they are

- G3.7 `p-ellipse` has the same ellipse and answer as an Example in G3.6. The method is different, and the solution now says how the two are related.
- `\boxed` appears in some practice solutions and not in others across Volume III. No rule asks for either.

## Checks

The verify scripts of G3.2 to G3.12 and N2.11 pass with the new answers, and so do `check-chapters.cjs`, the display-width check and the browser check of every changed chapter at both widths and in both themes.
