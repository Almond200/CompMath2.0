<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 13

# Batch 13: finishing Algebra II as one textbook

All 21 core chapters of Algebra II are written (Batch 12 ended 2026-12-11; A2.22 is deferred, D8). This batch finishes the volume in the way AUTHORING-STANDARD §15.2 lays down, with Geometry II's Batch 6 (`B6-geometry-ii-review.md`) as the model.
- The book is read as one course, and the cross-references, arc, repetition, notation and difficulty order are checked across chapters.
- The rendered book is reviewed in the browser.
- The front matter, the back matter and the Algebra II Review are written.
- A review note goes to the owner.

The form of the supporting material is settled by §15.1, so it needs no separate approval (§15.2, step 5).

**Unchanged throughout:** the five item kinds and their quantities (§7, §11), the difficulty system, the editorial rules and the reference cards. No new feature or category is introduced.

Each stage ends with:
- a commit and a push;
- an update to the open PR;
- an updated "Current state" in PLAN.md;
- a CHANGELOG entry.

Section 5 holds the status.

## 1. Order of work

| Stage | What |
|---|---|
| A | **Plan and inventory** (this file): the counts, the hint density, the Examples without figures, the run-in headings and the difficulty order, measured over the whole volume. |
| B | **Second chapter pass**, A2.1 to A2.21 in reading order. Each chapter had its §15.3 pass when it was written (its packet's last section), so this pass looks for what a reading in order reveals: repeated run-in headings, Examples whose solution uses a picture that is not drawn, solutions that use a later chapter's method, and statements that rely on something not yet taught. |
| C | **Volume pass** (§15.4): cross-references, the arc, one home per fact, one notation, difficulty order. |
| D | **Technical and visual review** (§15.5): every stored answer accepted on its page, every link and previous/next, every figure by its first citation, the eye read at 375 px. |
| E | **Supporting material** (§15.1): front matter (Preface, How to Use This Book, Prerequisites with a self-check, Notation and conventions); back matter (the Algebra II Review, the Glossary, the subject index, and the generated theorem index and sources). |
| F | **Review note for the owner** (Section 6). |

## 2. Inventory (Stage A, 2026-12-11)

Measured with a script over the chapter data (the same counts `check-chapters.cjs` prints).

| | Algebra II | Geometry II (benchmark) |
|---|---:|---:|
| Chapters | 21 | 14 |
| Examples | 310 | 165 |
| Checkpoints | 191 | — |
| Practice Problems | 468 | — |
| Review Problems | 270 | — |
| Challenge Problems | 123 | 82 |
| Practice and Review Problems with hints | 114 of 738 (1 in 6.5) | 55 of 483 (1 in 9) |
| Challenge Problems with hints | 123 of 123 | 81 of 82 |
| Hints | 299 | 180 |

**Hints.** Practice and Review Problems carry hints more densely than in Geometry II. The density rises through the volume: 3 or 4 per chapter in A2.1–A2.8, and 9 to 12 in A2.18–A2.20. Stage B checks each hint against §14:
- it goes only on a genuinely hard problem;
- it names an object or asks a question;
- it never gives a method away on a problem that is a direct use.

A hint on a problem that does not need one is removed.

**Examples and figures.** Algebra II is mostly computation, so most Examples need no figure (§15.3: "a computation in one variable needs none").
- Figures are drawn where the solution uses a picture: a graph, a sign chart, an arrangement on the unit circle, a lattice, a state diagram.
- The chapters carry 4 to 6 figures each, but most Examples do not cite one in their own text. A graph drawn in a section's prose can serve the Example that follows it.
- Stage B lists, chapter by chapter, the Examples whose solution reads a picture that is not drawn.

**Run-in headings.** The same bold run-in heading appears three or more times in one chapter in four chapters:
- A2.4: "The conditions." ×4;
- A2.9: "Solve." ×4, "Check." ×4, "Guess." ×3, "The value." ×3;
- A2.10: "The answer." ×5, "Check." ×3, "The limit." ×3, "Solve." ×3;
- A2.12: "Equality." ×8, "The bound." ×3.

§13 and §15.3 forbid repeated run-in headings as a template. Where a heading names a real part of the method (an induction's check, an inequality's equality case), it can stay once or twice. Elsewhere it is rewritten into the prose.

**Difficulty order.** Using the archive ratings and §15.4's rule:
- Practice is reordered only where a problem is more than 250 points harder than a later one in the same section;
- Challenge sets rise;
- our own unrated problems keep their places;
- Review sets stay mixed.

The script finds 39 Practice pairs and 35 Challenge pairs out of order. Stage C reorders them, unless a solution cites an earlier problem.

**Cross-references.** Every chapter or section ID the text cites, in any volume, names an existing chapter or section of the shelf. Stage C checks that each one claims only what its target contains.

## 3. The volume pass (Stage C), what is checked

- **The arc.** Algebra II should read as one course. Each opening says what the previous chapter could not do, and each close's "where this goes next" is true of the chapter it names. The course runs:
  - functions (A2.1–A2.9);
  - sequences and induction (A2.9–A2.10);
  - inequalities (A2.11–A2.12);
  - polynomials and rational functions (A2.13–A2.14);
  - trigonometry (A2.15–A2.19);
  - complex numbers and matrices (A2.20–A2.21).
- **One home per fact.** The facts most at risk of being taught twice:
  - completing the square and the vertex form (A1.5, A2.6);
  - telescoping (A2.10, A2.14, A2.17);
  - Vieta's formulas (A1.5, A2.13, A2.20);
  - the geometric series (A1.9, A2.10, A2.20);
  - the addition formulas (A2.16, A2.20, A2.21);
  - the auxiliary angle (A2.17, A2.12, A2.21);
  - induction (A2.9, used later);
  - inverse functions (A2.8, A2.19).

  The batch plans name each home; every other occurrence must cite it.
- **One notation.** $\log$ without a base, $\ln$, $\lfloor x\rfloor$, $\{x\}$, $f^{-1}$ against $f(x)^{-1}$, $f^{(n)}$ or $f^n$ for iterates, $\sum$ and $\prod$ limits, interval notation, $\arcsin$ against $\sin^{-1}$, degrees against radians, $\operatorname{cis}$, $\bar z$, $\det$. Every symbol is defined at its first use, and the Notation page records the choice.

## 4. The supporting material (Stage E)

As §15.1 lays down, in `js/data/curriculum/algebra-2/matter.js` and `review.js`, checked by `check-matter.cjs` and verified by `tools/curriculum/verify/a2_front.py` and `a2_review.py`.

- **Preface:**
  - the contests, from the middle of the AMC 10/12 to the AIME (§12);
  - the course as one arc;
  - what competition algebra asks: seeing the form, transforming before computing, bounding, and checking the cases a transformation loses.
- **How to Use This Book.** As in Geometry II, with Algebra II's Optional sections and a first-reading route.
- **Prerequisites:**
  - Algebra I (linear and quadratic equations, the quadratic formula and discriminant, sequences and series, exponents, absolute value, inequalities);
  - Geometry I (similar triangles, right-triangle trigonometry as G1 states it, coordinates);
  - a self-check of 10 short problems of our own.
- **Notation and conventions**, checked against the chapters in Stage C.
- **The Algebra II Review:**
  - about 28 problems, each needing at least two chapters, and together using all 21;
  - archive problems no chapter placed, with our own where a chapter is left uncovered;
  - each solution opens with what signalled the method;
  - hints on the hardest three or four.

  Its packet is `packets/A2-review.md`.
- **Glossary.** About 100 to 120 terms, each linked to its defining section and its card.
- **Subject index.** About 250 terms with generated places.
- **Theorem and formula index and References and problem sources**, generated from the chapters.

## 5. Status

| Stage | Status |
|---|---|
| A Plan and inventory | **Done** (2026-12-11): this file. |
| B Second chapter pass | **Done** (2026-12-12). Repeated run-in headings rewritten into prose: A2.12's "Equality." and "The bound." (11), A2.10's "The answer." (5) and "The limit." (3), A2.9's "The value." (3). Kept, as named parts of a method: A2.4's "The conditions.", A2.9's Solve/Guess/Check, A2.10's Check/Solve. Five hints removed from direct-use problems rated 1350 or less (A2.2 2016 Utah 16; A2.9 2013 Utah 13 and 2024 HMMT; A2.11 2018 Columbus; A2.20 2018 CHMMC 4); hints now 294, and 109 of 738 Practice and Review Problems carry one. The optional sections A2.1.7 and A2.16.9 now open with "Extension.", like A2.10.5, A2.10.7, A2.21.6 and A2.21.7. The closes of A2.16 to A2.21 lacked the four standard headings (What this chapter established, Signals to look for, Where this goes next, Reference cards) that A2.1 to A2.15 and Geometry II use; each now has them, with a new Signals list. No Example was found whose solution reads a picture that is not drawn. |
| C Volume pass | **Done** (2026-12-12). Of the 517 cross-references, 8 claimed what their target does not contain and were corrected (A2.9: linear systems A1.3, A1.4 → A1.2, bases N1.7 → N1.5; A2.11: A1.7 → A1.4; A2.16: a citation of the deferred A2.22 removed; A2.17: telescoping A2.14 → A2.10.1, and A2.9, A2.14 → A2.9.2, A2.10.1, A2.14.6; A2.19: four tangent-sum citations A2.16.4 → A2.16.6, and the value of cos(11π/12) → A2.15.2, A2.16.3); A2.14's "the last problem of this section" now cites the problem. Difficulty order: 35 Practice lists and 15 Challenge sets reordered by §15.4's rule (no solution cites an earlier problem by position, so none was held back). The arc, one home per fact (telescoping A2.10.1, the auxiliary angle A2.17.6, Vieta A2.13.1 over A1.5.4) and the notation were consistent; the Notation page records the choices. |
| D Technical review | **Done** (2026-12-12). Every stored answer typed or chosen on its page (207 pages, 956 typed and 60 chosen answers; every link opens): two A2.20 Checkpoints with complex answers ($-1+2i$, $i$) could not be graded, since the answer box compares real values; they now ask for $a+b$ and for $b$, `check-chapters.cjs` fails on any typed answer the box cannot grade, and AUTHORING-STANDARD §11 says so. Wide displays split for 375 px. `check-preview.cjs` over A2.1 to A2.21 and the front and back matter. |
| E Supporting material | **Done** (2026-12-12). `matter.js`: Preface, How to Use This Book, Prerequisites with a 10-item self-check (`verify/a2_front.py`), Notation and conventions; a glossary of 123 terms (each with its place and, for 75, a card) and a subject index of 235 terms. `review.js`: the Algebra II Review, 29 problems (26 archive, 3 our own), each using two or more chapters and all 21 used, hints on the four hardest; packet `packets/A2-review.md`, every answer recomputed in `verify/a2_review.py`. |
| F Review note | **Done** (2026-12-12): Section 6. |

## 6. Review note for the owner

Algebra II is complete as a volume: 21 chapters, the front matter, and the back matter (the Algebra II Review, the glossary, the subject index, the theorem and formula index and the sources). A2.22 (limits) stays deferred (D8). What to look at first, in the preview:

1. **The Algebra II Review** (back matter): 29 problems in rising order, from the 2009 Columbus tangent problem to 1988 AIME 13. Three are our own, to cover sets and mappings, Cauchy–Schwarz and matrices, which the archive rarely mixes with another chapter.
2. **The closes of A2.16 to A2.21**, now in the standard form with a "Signals to look for" list.
3. **The Prerequisites page**, which names exactly what each later chapter takes from Algebra I, Geometry I and the first volumes, and where Geometry II is needed (Section A2.19.5, Chapter A2.21, one solution in A2.20).

Decisions taken without asking, each reversible:
- the two complex-answer Checkpoints in A2.20 ask for a real quantity instead (the answer box cannot take $a+bi$);
- five hints were removed from direct-use problems, and 50 problem sets were reordered by rating;
- the index omits a term when its pattern would match ordinary words (for example "substitution").

On approval the 21 chapters move to S5 (owner-approved), as Geometry II's did.

## 7. Full reading (2026-12-12/13)

At the owner's word (B19 §5), the 14 chapters the teaching read did not cover (A2.1, 2, 4, 5, 6, 7, 8, 12, 14, 15, 17, 18, 19, 21) were read in full: every page, Example, solution, hint and close, for flow, forward references, pointers and the numbers. Every archive key and every number in a solution was recomputed, and the archive statement was reread wherever a hypothesis mattered (positivity, the interval, the printed choices). No key or stored answer was wrong. What was fixed:

- **Forward references.** A2.2's p-amc07 (2007 AMC 10A 9), in A2.2.4, used the equal-exponents fact proved in A2.2.6; it now says so ("Section A2.2.6 proves it"). A2.2's ex-half called Chapter A2.3 a section.
- **Pointers that did not say which.** "As in the Example" where a section has two Examples, and "the Review Problem" where there are several, now link the item: A2.14 (three, to ex-lehigh21), A2.15 ch-75 (to rp-half), A2.17 ex-amc16 and ch-mmaths20 (to ex-amc14 and ex-three).
- **A raw id in prose.** A2.18's counting method printed "lem-mono" twice; it is now a link. A scan of every curriculum chapter found no other bare theorem or lemma id in prose.
- **An unexplained choice.** A2.12's ex-hmmt13 found the equality point by trying $a=1$, $b=2$; it now minimizes $2a^2-2ab+2b^2$ over $a$ (at $a=\frac b2$) and gets $\lambda=\frac32$ from that.
- **A gap in an extension.** A2.21.6 said that A2.21.7 "shows" the $3\times3$ uniqueness fact, which A2.21.7 states without proof, and neither section gave the converse that the homogeneous-system problem uses. A2.21.7 now states both directions (none or infinitely many solutions when the determinant is $0$, as the theorem on two linear equations (A2.21.3) proves for two unknowns), A2.21.6 says "states", and the problem says why a nonzero solution exists exactly when the solution is not unique.
- **A proof mark.** A2.7's r-proof ended with $\blacksquare$, the only proof in the curriculum that did; it now ends like the others.

Consistency across all the new books, done with this reading:

- **Choice letters as printed.** Utah and Columbus State print their choices (a) to (e); 23 solutions that named them (D) now name them (d) (A2.1, A2.2, A2.3, A2.8, A2.9, A2.10, the A2 review, G2.6, N2.1 to N2.3).
- **Prompts write math as math**, as C2's do: 176 prompts such as "Enter m + n." are now "Enter $m+n$.", and 23 mixed ones such as "Enter the smallest value of $a$."
- **American spelling** (the owner, B19 §5): 79 replacements in Geometry II, Algebra II ("disc" is now "disk"), Algebra III and Number Theory II, and 14 in the figure scripts, with the four affected figures regenerated.

No chapter needed a second pass. Together with the teaching read, every chapter of Algebra II has now been read in full.
