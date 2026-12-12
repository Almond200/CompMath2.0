<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 6

# Batch 6: finishing Geometry II as one textbook

All fourteen chapters of Geometry II are written (batch 5 ended 2026-11-29). The owner's goal for this batch (2026-11-29) is not more chapters but one exceptional, coherent competition textbook. The book is read as a continuous course, every problem and solution is checked against its purpose, the approved hint policy is implemented, the rendered book is reviewed, and supporting front and back matter is added once its structure is approved. No other volume starts before the owner approves the finished Geometry II.

**Outcome (2026-12-05).** The owner approved Geometry II as it stands; every chapter is at S5. The checklists of Sections 2–4 and the form of Section 5, as they worked in practice, are now AUTHORING-STANDARD §15, the model for the other volumes; this file is the record of how Geometry II was finished.

The work spans several chats. Each stage ends with a commit, a push, a PR, an updated "Current state" in PLAN.md and a CHANGELOG entry. Section 6 holds the status.

**Unchanged throughout:** the five item categories and their quantities (AUTHORING-STANDARD §7, §11), the difficulty system, the editorial rules, and the reference cards. No new features, categories or policies are introduced unless the owner approves them; the proposals in Section 5 wait for that approval.

## 1. Order of work

| Stage | What | Needs approval first? |
|---|---|---|
| A | **Hints**, the approved policy (AUTHORING-STANDARD §14). Implement the Hint lines in `js/curriculum-preview.js`, the lint rules in `check-chapters.cjs` (at most two hints; none on Examples and Checkpoints; a hint never states the answer), and a `check-preview.cjs` test. Hints are written in Stage C, chapter by chapter. | No (approved 2026-11-29) |
| B | **Supporting material**: the owner decides on the proposal in Section 5. | Yes |
| C | **Chapter pass**, G2.1 to G2.14 in reading order, with the checklist in Section 2. One or two chapters per session, each committed separately. | No |
| D | **Volume pass**: continuity across chapters (Section 3). | No |
| E | **Technical and visual review** of the rendered book (Section 4). | No |
| F | **Supporting material**, as approved in Stage B. | After B |
| G | **Finalize**: a review note for the owner; after approval, the conventions that worked go into AUTHORING-STANDARD as the benchmark for the other volumes, and the chapters move to S5. | Owner approval of the volume |

Stages C and D overlap in practice: reading in order is what reveals continuity problems, so they are recorded as they are found and fixed in Stage D.

## 2. Chapter checklist (Stage C)

Read each chapter as a student who has read only the earlier chapters and the stated prerequisites.

**Teaching**
- Does each important idea start from a question, a small case or a picture, before its Definition or Theorem block (§13)?
- Between each new result and the first hard contest problem, is there a direct use and a use that needs one extra observation?
- Does each technique get its *why*, its *when*, its *signal* and a case where it *fails*?
- Could a student do the next Practice Problem from what precedes it? Where not, add the missing explanation, small case or Example.
- Is anything encyclopedic: a result stated for completeness and never used, or a list of facts that is not developed? Cut it, or mark it Optional.
- Is the writing natural? Look for repeated run-in headings ("The signal.", "The answer."), mechanical transitions and filler, and two Examples written to the same template.

**Mathematics**
- Is every statement complete: objects, hypotheses, excluded and degenerate cases, equality cases?
- Is every proof complete, with each hypothesis visibly used?
- Is every solution route complete, not only its answer, including the existence of the configuration and the rejection of extraneous roots? The verification script must check the route's key intermediate values, not only the final answer.

**Problems and solutions**
- Does each problem serve the role its packet gives it? A Practice Problem near the end of a section should not say which section it belongs to.
- Does every Practice, Review and Challenge solution use the chapter's mathematics, or the earlier chapters it builds on? If a problem is really solved by another chapter's method, rewrite the solution through this chapter's method, or move or replace the problem (owner, 2026-11-29). Record each change in the packet.
- Are students prepared for each problem they meet?
- Hints (§14): only on genuinely hard problems; most Practice and most Review Problems have none.

**Diagrams**
- Most Examples get a meaningful, accurate diagram (owner, 2026-11-29). The archive's own diagram counts when it shows what the solution uses; a solution that adds points or lines needs its own figure (§9).
- Every synthetic proof has a figure (§9). Figures are checked by eye at phone width.

**Records**
- Update the packet (changes, counts), TRACKER, `verify/` and `figures/`.
- All gates and `check-preview.cjs` pass.

## 3. Volume pass (Stage D)

- **Arc.** Geometry II should read as one course: circles (G2.2–G2.5) → coordinates (G2.6) → triangle metrics (G2.7–G2.8) → curves (G2.9–G2.11) → maps, vectors, space (G2.12–G2.14), with G2.1 (polygons) as the entry. Each opening should say what the previous chapter could not do, and each close what the next one adds. Check that the closes' "Where this goes next" match the next chapters as actually written.
- **Repetition.** Find facts that are taught twice: for example the section formula (G2.8, G2.10, G2.13), the point–line distance (G2.6, G2.13), $H=A+B+C$ (G2.8, G2.13), and dilations (G2.9, G2.10, G2.12). Keep one home for each (the batch plans name it), and make the others cite it.
- **Notation.** One notation across the book: $\overrightarrow{AB}$ and bold vectors, $[ABC]$ for area, angles in degrees unless stated, signed quantities only through a defined signed quantity (§8).
- **Difficulty progression.** Within each chapter and across the volume, using the archive ratings: Practice Problems rise within a section, and Challenge sets rise within a chapter.
- **Cross-references.** Every "(G2.x.y)" and "Chapter G2.x" points to the right place, and every forward reference is necessary.

## 4. Technical and visual review (Stage E)

In headless Chromium at 375 px and 1280 px, in light and dark themes, using `check-preview.cjs` screenshots plus a read-through by eye:
- **Typography:** KaTeX errors, displays wider than a phone (already a gate), inline math breaking lines badly, and consistent display style across chapters.
- **Diagrams:** placement next to the text that cites them, label legibility (the 11 px floor is a gate), and dark-theme contrast.
- **Numbering and cross-references:** every Example, Figure, Theorem and Checkpoint number, and that a `{{ref:}}` opens the right page and scrolls to its target.
- **Navigation:** the chapter rail, previous and next, the contents page, and the summary and problem-set pages.
- **Answers:** every answer format (numbers, expressions, letters), the Check button, Show and Hide Solution, choices that can be taken back, and proof boxes.
- **Progress:** saved answers, solution visibility and read marks across reloads, and export and import.

## 5. Proposal: supporting material (for the owner's approval)

Decision D9 (REVIEW-NOTES §3) already approved generated End-of-book Notes (Index, Glossary, References and Credits) for the new books. This proposal fills that in for Geometry II, adds front matter, and names the interface changes. Nothing here is implemented until approved.

### 5.1 Front matter

Each item is one page before Chapter G2.1, listed under "Front matter" on the book's contents page.

| Page | Content | Length | How it is made |
|---|---|---|---|
| **Preface** | What the book is for: the competitions it prepares for (AMC 10/12 to AIME, §4); the idea of the book (circles, coordinates, triangle metrics, curves, maps and space, as one course); what "competition geometry" means here: hidden structure, exact computation, choosing a method. | About 1 page | Written |
| **How to Use This Book** | The parts of a chapter (opening, sections, summary, Review and Challenge Problems). The five item kinds and how to use each: try a Checkpoint before reading on; read an Example's solution only after trying it; Practice is to be done alone; hints are used sparingly. Suggested routes: the core chapters in order, which sections are Optional, and what can be skipped on a first reading. How answers are checked (expression answers, letters), and that progress is saved. | About 1 page | Written |
| **Prerequisites** | What Geometry I (and Algebra I, A2) the book assumes, as a short list with IDs (for example "similar triangles, G1.3; the inscribed angle theorem, G1.7.4"), and a self-check of 8–10 short problems with answers, so a reader can tell whether to start here. | 1 page | Written; the self-check problems are our own and verified |
| **Notation and conventions** | A table: $\overrightarrow{AB}$, bold vectors, $[ABC]$, $\angle ABC$ and degrees, signed quantities only when defined, $\overline{AB}$ for a segment, how theorems are cited (by name), how numbering works ("Example 7.4"), and the archive's answer formats. | Under 1 page | Written; checked against the chapters in Stage D |
| **Detailed contents** | Every chapter with its numbered sections and, beneath each section, its Theorems and its Examples by title. | Generated | Generated from the chapter data; the existing contents page gains an expandable detailed view |

### 5.2 Back matter

Each item is one page after Chapter G2.14, under "Back matter". All are generated from the chapter data, so they stay correct as chapters change. Hand-written text is limited to the glossary definitions.

| Page | Content | How it is made |
|---|---|---|
| **Glossary** | About 80–120 terms (for example *power of a point, radical axis, cevian, directrix, eccentricity, homothety, dot product, skew lines, frustum*), each with a one- or two-sentence definition in the book's own words and a link to the section that defines it. It does **not** repeat the reference cards: a term with a card gets the card's link as well, never a copy of its content. | Definitions written once, in a data file; links generated |
| **Theorem and formula index** | The 83 numbered Theorems, Corollaries and Lemmas and the 5 Definitions, listed by chapter with their names as cited in prose ("the tangent–secant theorem"), each linked to its statement block. A second, alphabetical view by name. | Generated from the `:::theorem` blocks |
| **Subject index** | Alphabetical, covering concepts, techniques and problem types ("angle chasing in cyclic quadrilaterals", "unfolding a path", "choosing an origin", "lattice-point areas"). Each entry links to the sections, and the Examples, where the topic is taught or used decisively. | Curated term list (about 250 entries) with generated links; checked by a gate that every link resolves |
| **References and problem sources** | The 536 archive problems placed in the book, grouped by contest and year, each with its label in the book (for example "Example 7.4", "Challenge Problem 12.3") linking to it and to its problem page; the contests' credit lines; and the non-contest sources, if any. | Generated from the items' slugs and the archive's credits |

The live books' End-of-book Notes (CONVENTIONS §14, `tools/build-book-notes.cjs`) are the model. The new books get their own generator under `tools/curriculum/`, so the 13 live books are untouched.

### 5.3 Interface changes

All inside the preview (`#/preview/geometry-2/...`); nothing in the live interface changes.
- **Routes:** `#/preview/geometry-2/front/<page>` and `#/preview/geometry-2/back/<page>`, for example `front/preface` and `back/glossary`.
- **Contents page:** "Front matter" above Chapter G2.1 and "Back matter" after G2.14. The detailed contents is a "Show sections and examples" toggle on the same page, not a separate page.
- **Chapter rail:** gains the front and back matter as entries at its two ends.
- **In-text links:** the first use of a glossary term on a page is not linked automatically (that would clutter the text). The glossary and the indexes link *into* the text, not the reverse.
- **Book search:** the "Search this book…" field that the live books have would search the glossary, the indexes and section titles. This is an existing feature extended to the new books, so it is listed here for approval rather than assumed.

### 5.4 A cumulative volume review (proposal only)

A final problem set after G2.14, **Geometry II Review**, of about 24–30 problems in mixed order. Each problem needs techniques from at least two chapters, and the set is chosen to train recognition: which method, and why. Solutions say what signalled the method and compare an alternative where it teaches something. Problems are archive problems not yet placed (§3, one placement per problem) or our own.

Questions for the owner:
1. Is it wanted at all?
2. Should its items be labelled "Review Problem" and numbered as a 15th unit, or form a separately titled set? Only the five existing categories are used either way, and no new category is introduced.
3. Should it carry hints on its hardest problems, like the Challenge sets?

### 5.5 Decisions needed

**Decided by the owner on 2026-12-05:** all four front-matter pages and the detailed contents (5.1), all four back-matter pages with the proposed generated/written split (5.2), and every interface change including book search (5.3) are approved as proposed. The cumulative review (5.4) is wanted, as a **separately titled set, "Geometry II Review"**, whose items are Review Problems not counted as a 15th unit, with one or two hints on its hardest problems only (§14). G2.2 (decision 5) **gets its missing Example diagram (ex-not-enough) and hints**; nothing else in it changes.

1. Approve, change or drop each front-matter page (5.1).
2. Approve, change or drop each back-matter page (5.2), and the generated-versus-written split.
3. Approve the interface changes (5.3), including the book search.
4. The cumulative review (5.4): yes or no, and its form.
5. **G2.2** was approved as the prototype and is frozen except for genuine defects (2026-11-28). Should the editorial pass also add its missing Example diagram and its hints, which are additive, or leave it entirely as approved?

## 6. Inventory and status

### 6.1 Chapter history

| Chapter | Written | Depth review (§13) | Notes for Stage C |
|---|---|---|---|
| G2.1 | Batch 3 | Revised 2026-11-29 | **Chapter pass done 2026-12-04** (packet §7) |
| G2.2 | Prototype, approved | Before §13 | Frozen except defects (decision 5); defect pass done 2026-12-04 |
| G2.3–G2.6 | Batch 1 | **Before §13** | The closest reading: motivation, intermediate steps, repetitive solution templates |
| G2.7, G2.8 | Batch 3 | Revised 2026-11-29 | G2.7 has 12 Examples without any figure |
| G2.9–G2.14 | Batches 4–5 | Written to §13 | Check continuity and the two new audits |

### 6.2 Examples without any figure

These have no figure of their own, no figure placed next to them, and no diagram in the archive statement: **89 of 165 Examples**, counted with an inventory script (2026-11-29). "Most Examples have a diagram" means drawing roughly 60–70 of them; the rest are algebraic or coordinate computations where a picture adds nothing (to be judged one by one).

| Chapter | Examples | Without any figure |
|---|---:|---|
| G2.1 | 10 | **Done 2026-12-04**: six figures drawn (hex4, arc, hmmt23f, dodec-circle, pentagram, lines); ex-amc01 cites `octagon`; ex-ahsme99 has its own figure |
| G2.2 | 8 | ex-not-enough |
| G2.3 | 6 | **Done 2026-12-04**: figures hmmt17, amc22, amc19 |
| G2.4 | 6 | **Done 2026-12-04**: figures vertex, mbmt22, tangent-test |
| G2.5 | 6 | ex-smt13, ex-kite, ex-pompeiu, ex-pentagon, ex-lehigh05 (done 2026-12-04) |
| G2.6 | 12 | ex-amc17, ex-ahsme63, ex-amc26, ex-power, ex-umd13, ex-chord, ex-amc17b, ex-ahsme96, ex-amc02 (done 2026-12-04 except ex-amc17, solved from the coefficients) |
| G2.7 | 14 | ex-ahsme67, ex-smt22, ex-shared, ex-lehigh19, ex-lehigh09, ex-mbmt18, ex-heron, ex-amc24, ex-amc11, ex-altitudes, ex-pumac09, ex-range (done 2026-12-04 except ex-lehigh09 and ex-range, each an equation in a side) |
| G2.8 | 13 | ex-amc12, ex-aime09, ex-menelaus, ex-aime11, ex-amc02, ex-hmmt19, ex-bmt20 (done 2026-12-04) |
| G2.9 | 14 | **Done 2026-11-29**: nine figures drawn; ex-ahsme71 cites `tangency`; ex-complete is a computation |
| G2.10 | 13 | **Done 2026-11-29**: seven figures drawn; ex-intercept cites `envelope`; ex-smt13 is one-dimensional |
| G2.11 | 14 | **Done 2026-11-29**: six figures drawn (lehigh03, columbus09, symm, rose-meet, hmmt14, amc14); ex-utah13 cites `polar-circle`, ex-cos2 cites `roses`; ex-columbus11, ex-lehigh99 and ex-amc18 are computations |
| G2.12 | 14 | **Done 2026-11-29**: six figures drawn (hmmt15, amc25, duke09, aime20, aime26, tangent); ex-ahsme73 already cites `reflect-path`; ex-aime92 now cites `two-reflections` |
| G2.13 | 15 | none |
| G2.14 | 20 | ex-hmmt01, ex-aime01, ex-matrix (deliberately without a figure) |

### 6.3 Status

| Stage | Status |
|---|---|
| A Hints | **Done** (2026-11-29): renderer, lint (placement, count, answer leak) and browser test; first hints written for the hardest problems of G2.13 and G2.14 (9 each). The other chapters get theirs in Stage C. |
| B Supporting material | **Decided** (owner, 2026-12-05): everything in Section 5 approved; the review is a separately titled set with hints on its hardest problems; G2.2 gets its diagram and hints (Section 5.5) |
| C Chapter pass | Started with the diagrams the owner pointed to: G2.9 to G2.12 gained 28 Example figures (2026-11-29), so every Example in them now has, cites or does not need one. The full checklist runs G2.1→G2.14: **G2.1 done** (2026-12-04; packet G2.1 §7). **G2.2 defect pass done** (2026-12-04; packet G2.2 §12: two cross-references linked, no mathematical defect); its Example diagram and 12 hints were added on 2026-12-05 after decision 5 (packet §13). **G2.3 done** (2026-12-04; packet G2.3 §8). **G2.4 done** (2026-12-04; packet G2.4 §8). **G2.5 done** (2026-12-04; packet G2.5 §8). **G2.6 done** (2026-12-04; packet G2.6 §8). **G2.7 done** (2026-12-04; packet G2.7 §8). **G2.8 done** (2026-12-04; packet G2.8 §10). **G2.9 done** (2026-12-04; packet G2.9 §7). **G2.10 done** (2026-12-04; packet G2.10 §7). **G2.11 done** (2026-12-04; packet G2.11 §7). **G2.12 done** (2026-12-04; packet G2.12 §8). **G2.13 done** (2026-12-05; packet G2.13 §7). **G2.14 done** (2026-12-05; packet G2.14 §7). **Stage C is complete** (2026-12-05). |
| D Volume pass | **Started 2026-12-05.** **D1 cross-references done** (2026-12-05): all 231 references inside the volume and the 36 distinct IDs in other volumes resolve to the right chapter or section; five claimed content their target does not have and were fixed (G2.4 now proves the tangent–secant theorem by similar triangles, as frozen G2.2.3 promises; G2.7.4 no longer credits $2R\sin\frac{180^\circ}n$ to G2.1; G2.9.7 derives the rotation of axes from the sum formulas instead of citing G2.6; G2.13's 13–14–15 check no longer says G2.8 placed the triangle; G2.14.7's radical axis is G2.6's). Forward references are pointers, not dependencies. **D2 arc done** (2026-12-05): each close's "Where this goes next" was read against the next opening and against every chapter it names. The thirteen hand-offs are continuous (G2.2→G2.3 and G2.9→G2.10 by an explicit question or contrast; G2.8→G2.9 is the announced turn to curves) and every opening's backward claim holds (G2.4's "six tests" are G2.3's table). Three closes promised content their target lacks and were rewritten: G2.7 credited the dot product to G2.6 as well as G2.13; G2.9 said G2.12 studies stretches (it studies rotations, reflections and dilations; the axis stretch stays in G2.9); G2.12 said G2.13 computes rotations with the dot product (it finds reflections by projection and quarter turns by $(a,b)\mapsto(-b,a)$). **D3 repetition done** (2026-12-05). The rule applied (owner, 2026-12-05): a fact is taught once, and a later chapter may re-derive it with a new tool when that adds understanding, provided it names the home; repetition is cut only where a fact is taught as if new or credited to the wrong place. The four named facts already meet it: the section formula is G2.8's (G2.10 and G2.13 cite it), $H=A+B+C$ is G2.8's (G2.13 cites it and measures $OH$ with the dot product), the point–line distance is G2.6's (G2.13 re-derives it from the normal and says so, giving the numerator its meaning), and dilations are G2.12's (G2.9 and G2.10 only point there; G2.13 cites it). Also checked: Heron (stated G1.6.5, proved G2.7, cited by G2.5), the shoelace formula (G1.8, used in G2.8; G2.13 is its vector home), the law of cosines as the dot product (G2.13 cites G2.7), the polar distance (G2.13 cites G2.11). Two fixes: G2.13's reflection $P'=2F-P$ now names G2.6's reflection formula, and a G2.14 check called "the section formula" was the Pythagorean theorem. **D4 notation done** (2026-12-05). Vectors: $\overrightarrow{PA}$ for a displacement between named points and bold letters for named vectors, the same in G2.2's signed power (which announces the dot product), G2.4, G2.6, G2.8, G2.13 and G2.14; no $\vec{}$ or other forms. Signed quantities: every one is defined where it appears (G2.2's signed product, G2.8's directed foot distance, G2.13's projection, determinant and normal component, G2.14's signed distance and triple product). Angles are in degrees, except in G2.10 and G2.11, which use radians and list radian measure among their prerequisites. Three fixes: $[ABC]$ was used from G2.1.4 on but never defined, and is now defined at that first use (the Notation page of Stage F will repeat it); G2.13's point–line distance ($ax+by=c$) now states its match with G2.6's $Ax+By+C=0$; one G2.1 degree computation lacked its units. **D5 difficulty done** (2026-12-05), with the ratings after PR #515. Rule, applied only as far as it helps (owner, 2026-12-05): Challenge sets rise within each chapter; a section's Practice Problems are reordered only where one is more than 250 points harder than the next (smaller gaps are within the ratings' noise); our own unrated problems keep their places; Review sets stay deliberately mixed, since their purpose is recognising the tool, not climbing. Twelve Challenge sets (all but G2.2 and G2.11, which already rose) and 22 Practice lists were reordered (G2.3.2, G2.4.1, G2.5.3, G2.6.3, G2.6.4, G2.6.9, G2.7.2, G2.7.3, G2.7.6, G2.7.8, G2.8.3, G2.8.5, G2.8.6, G2.9.2, G2.9.5, G2.12.3, G2.12.5, G2.12.7, G2.13.3, G2.13.4, G2.14.1, G2.14.4). No solution in a reordered list cites a problem now placed after it. G2.2 was then reordered too at the owner's word (2026-12-05): its Challenge set rises, its G2.2.3 Practice block rises, and in G2.2.6 the Practice pairs under each strategy subheading rise (packet G2.2 §13). **Stage D is complete.** |
| E Technical review | **Done** (2026-12-05). Sweeps in headless Chromium beyond `check-preview.cjs`: **answers**, all 682 stored keys (641 typed, 41 choices) entered on their pages and accepted; **references**, all 459 links resolve to an existing page and anchor, previous/next is right on all 153 pages, and every cross-page link clicked on a phone lands on its target (the two that stop short are the last items on their pages); **figures**, all 228 sit by their first citation. Fixed: (1) 47 figures were never cited, against §9.7: each is now cited where first used, and `check-chapters.cjs` enforces it for every book; one more (G2.6 `reflect-path`) is now cited by the sentence it illustrates; (2) a cross-reference to another page drifted up to 1600 px from its target as statements and figures loaded above it: the renderer now re-scrolls while the page settles, until the reader scrolls; (3) KaTeX split short inline formulas over two lines ("$OP=$" / "$10$"): 202 places on a phone, 46 at desktop width, 71 more in archive statements; a formula no wider than a short phrase now stays on one line, and `check-preview.cjs` fails on a split one; (4) 15 inline fractions contained another fraction at script size: the outer one is now `\dfrac`, a rule added to AUTHORING-STANDARD §8 and to the lint. Read by eye at 375 px in both themes: chapter opening, theorem block, table, hints, close and Review pages. |
| F Supporting material | **Done** (2026-12-05), awaiting the owner's review in Stage G. **Front matter** (`js/data/curriculum/geometry-2/matter.js`): Preface, How to Use This Book, Prerequisites with a 10-item self-check (Checkpoints 1–10, verified by `tools/curriculum/verify/g2_front.py`), Notation and conventions; the detailed contents is the book's contents page (`#/preview/geometry-2`), with each chapter's sections and Examples behind "Show sections and examples". **Back matter**: the Geometry II Review (below); a Glossary of 105 terms, each a one- or two-sentence definition linking to its section and, where one exists, its card; the theorem and formula index (by chapter and A–Z) and the References and problem sources (by contest and year, with credits), both generated from the chapters; a subject index of 269 terms (8 of them "see" entries) whose locations are generated from a search pattern per term, with curated places where the pattern alone would mislead. **Interface**: routes `#/preview/<book>/front|back/<page>`, Front and Back matter units at both ends of the rail and on the contents page, book search (sections, statements, Examples, glossary and index terms), no automatic glossary links in the text. `tools/curriculum/check-matter.cjs` (in `gates.sh`) checks every link, place, card, index term and review item; `check-preview.cjs` renders every matter page in both widths and themes and checks the review set's labels, hints, answers and persistence. **Geometry II Review** (`review.js`, packet `curriculum/packets/G2-review.md`): 27 Review Problems, 22 archive problems no chapter placed and 5 of our own (parametric motion, polar data, a focal chord, a parametrized ellipse, skew lines in a cube); each needs at least two chapters (every chapter is used), they come in mixed order, roughly easier first, each solution opens with what signalled its method and most compare a second route; hints on the three hardest only (5 lines). Rebalanced after the volume review (2026-12-05): four problems leaning on G2.7 replaced by cyclic-quadrilateral, Ptolemy and Stewart problems, so G2.7 is in 9 problems, G2.4 in 3 and G2.5 in 5 (packet §3). All 27 answers recomputed independently in `tools/curriculum/verify/g2_review.py` and compared with the live keys. Also at the owner's word: a chapter's section count on the contents page is the introduction, the body sections and the closing pages, and the book covers use the live books' design (the shelf, the contents page and the bar). |
| G Finalize | **Done** (2026-12-05). The review note is Section 7. The owner approved the volume as it stands on 2026-12-05: all fourteen chapters moved to S5 (TRACKER), the conventions that worked are AUTHORING-STANDARD §15 (what a finished volume contains, how it is finished, the chapter pass, the volume pass and the technical review, with Geometry II's figures as benchmarks), and the record of the approval goes to `main` by PR (the volume's content reached `main` with PR #525). It stays in preview until a release decision (S7). The next volume is proposed in DEVELOPMENT-PLAN, Phase 4. |

## 7. Review note for the owner (Stage G, 2026-12-05)

**Decided (owner, 2026-12-05):** 1, the volume is approved as it stands; 2, it goes to `main` by PR (its content already reached `main` with PR #525; the approval records follow); 3, the next volume follows the order of the Volume II books, by Claude's judgement (DEVELOPMENT-PLAN, Phase 4).

Geometry II is complete as one textbook: fourteen chapters, front matter and back matter, on the branch `claude/determined-johnson-59kajp`. Nothing is merged into the live app; the preview is opened at `#/preview` (no live page links to it).

**Where to look first**

| What | Route |
|---|---|
| The contents page (detailed contents, front and back matter) | `#/preview/geometry-2` |
| Preface and Prerequisites with the self-check | `#/preview/geometry-2/front/preface`, `…/front/prerequisites` |
| The Geometry II Review (27 problems) | `#/preview/geometry-2/back/review` |
| Glossary, theorem index, subject index, sources | `#/preview/geometry-2/back/glossary`, `…/theorems`, `…/index`, `…/sources` |
| Book search | the field beside the bar on any page of the book |

**What was done in batch 6.** Hints to AUTHORING-STANDARD §14 (Stage A); every chapter read with the §2 checklist, with the defects listed in each packet's last section (Stage C); the volume pass on cross-references, the arc, repetition, notation and difficulty (Stage D); the technical review: every stored answer accepted on its page, every link right, every figure cited, no split formulas (Stage E); the approved supporting material (Stage F, §6.3). Every number in the book, the self-check and the review set is recomputed independently by `tools/curriculum/verify/`, and `tools/gates.sh` and `tools/curriculum/check-preview.cjs` pass.

**Decisions for the owner**

1. **Approve the volume**, or name what to change. Approval moves the chapters to S5 and lets the conventions that worked go into AUTHORING-STANDARD as the benchmark for the other eleven volumes (the run-in-heading rule, discovery Checkpoints before theorems, one figure per Example that needs one, hints on the hardest problems only, the front/back matter and the volume review).
2. **Merging.** The branch can be merged into main once approved; the live books, Practice and Arena are unaffected either way (the preview reads its own data and its own progress store).
3. **The next volume**, after approval. The DEVELOPMENT-PLAN order resumes; no other volume has been started.

**Points worth a glance.** The Review set's five own problems (1, 7, 12, 15, 19) are new writing; the set runs roughly from easier to harder, without naming chapters. The covers now use the live books' design, as asked. Two archive problems with point answers were left out of the review because the answer box cannot grade a pair; one tagging error found on the way is recorded in QUESTIONS.md for the database lane.
