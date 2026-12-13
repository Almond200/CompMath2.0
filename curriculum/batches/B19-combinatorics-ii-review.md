<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 19

# Batch 19: finishing Combinatorics & Probability II as one textbook

All twelve chapters of Combinatorics & Probability II are written and verified (Batch 18 ended 2026-12-12). This batch finishes the volume as AUTHORING-STANDARD §15.2 lays down, with Algebra II's Batch 13 (`B13-algebra-ii-review.md`) and Geometry II's Batch 6 as the models:
- the book is read as one course, and its cross-references, arc, notation and difficulty order are checked across chapters;
- the rendered book is reviewed in the browser;
- the front matter, the back matter and the Combinatorics & Probability II Review are written;
- a review note goes to the owner.

**Unchanged throughout:** the five item kinds and their quantities (§7, §11), the difficulty system, the editorial rules and the reference cards. No new feature or category is introduced.

## 1. Order of work

| Stage | What |
|---|---|
| A | **Plan and inventory** (this file). |
| B | **Second chapter pass**, C2.1 to C2.12 in reading order: repeated run-in headings, hints on problems that do not need them, statements that rely on something not yet taught. |
| B2 | **Full reading** (owner, 2026-12-12): every chapter read from opening to close, every solution included, for flow between sections and chapters, editorial mistakes (garbled or unclear sentences, typos, wrong words), solutions that skip a step or argue loosely, and claims that do not match what was taught. Fixes are made as found and listed per chapter in Section 4. |
| C | **Volume pass** (§15.4): cross-references, the arc, one home per fact, one notation, difficulty order. |
| D | **Technical and visual review** (§15.5): every stored answer accepted on its page, the eye read at 375 px. |
| E | **Supporting material** (§15.1): front matter (Preface, How to Use This Book, Prerequisites with a self-check, Notation and conventions); back matter (the Combinatorics & Probability II Review, the Glossary, the subject index, and the generated theorem index and sources). |
| F | **Review note for the owner** (Section 5). |

## 2. Inventory (Stage A, 2026-12-12)

Measured with a script over the chapter data (the counts `check-chapters.cjs` prints).

| | Combinatorics & Probability II |
|---|---:|
| Chapters | 12 (73 sections) |
| Examples | 183 |
| Checkpoints | 130 |
| Practice Problems | 301 |
| Review Problems | 146 |
| Challenge Problems | 72 |
| Practice and Review Problems with hints | 31 of 447 (1 in 14) |
| Challenge Problems with hints | 50 of 72 |
| Hints | 88 |

**Hints** are sparser than in Algebra II (1 in 6.5) and Geometry II (1 in 9): the chapters gave hints only to hard problems from the start, so Stage B removes none.

**Run-in headings.** Repeated three or more times in one chapter:
- "Proof." (C2.2–C2.11), the label of a proof;
- the steps of the states method: "The state.", "The recurrence.", "The table." (C2.5, C2.6), "States.", "Equations.", "Solve." (C2.10);
- "The generating function." and "Extract." (C2.8);
- "Count." (C2.7, C2.11);
- "The bound." and "The construction." (C2.12), the two halves of an extreme value, which that chapter teaches;
- "Check." and "Comparison." (C2.12.5), the laboratory's two required parts;
- "Add." ×4, "Sum." ×3 and "Average." ×3 (C2.10), which name no step of a method.

**Difficulty order.** By the archive ratings and §15.4's rule (Practice reordered where a problem is more than 250 points harder than a later one in the same section; Challenge sets rise; our own unrated problems keep their places; Review sets stay mixed), 47 pairs were out of order, in C2.9–C2.12.

**Cross-references.** 427 citations of a chapter or section, in any volume.

## 3. Status

| Stage | Status |
|---|---|
| A Plan and inventory | **Done** (2026-12-12): this file. |
| B Second chapter pass | **Done** (2026-12-12). C2.10's "Add.", "Sum." and "Average." (9 headings) are folded into the prose. The other repeated headings name the steps of a method and stay, as B13 kept A2.9's Solve, Guess and Check. No hint was removed: the 31 hints in Practice and Review are on archive problems rated 1860 or more, or on three of our own multi-step problems. |
| B2 Full reading | **Done** (2026-12-12): every page of the twelve chapters read; fixes in §4. |
| C Volume pass | **Done** (2026-12-12). All 427 citations name an existing chapter or section; the 114 that cite another chapter's section were read against their targets, and one was wrong (C2.10 sent derangements to C2.2.4; they are in C2.2.6). Difficulty order: 13 Practice lists and 3 Challenge sets reordered in C2.9–C2.12 (no solution cites another problem by position); the packets of C2.10–C2.12 now describe the new Challenge order. One notation throughout: $\binom nk$, $P(A)$, $P(A\mid B)$, $E[X]$, $\operatorname{Var}(X)$, $[x^n]$, $\overline A$ for a complement, $|A|$ for a size. The arc (counting C2.1–C2.4, recursion and states C2.5–C2.8, probability C2.9–C2.10, graphs C2.11, synthesis C2.12) and the homes of the shared facts (B14 §3) were already consistent. |
| D Technical review | **Done** (2026-12-12). Every stored answer typed or chosen on its page: 121 pages, 603 typed and 19 chosen answers, all accepted, no page errors. `check-preview.cjs`: C2.1–C2.12 clean at 375 px in light and dark (nine C2.12 displays were split in Batch 18). |
| E Supporting material | **Done** (2026-12-12). `matter.js`: Preface, How to Use This Book, Prerequisites with a 10-item self-check (`verify/c2_front.py`), Notation and conventions; a glossary of 104 terms (each with its place and, for 82, a card) and a subject index of 261 terms (49 with curated places, 28 "see" entries). `review.js`: the Combinatorics & Probability II Review, 29 archive problems, each using two or more chapters and all 12 used, hints on the four hardest; packet `packets/C2-review.md`, every answer recomputed in `verify/c2_review.py`. `check-matter.cjs` passes; `check-preview.cjs` renders every matter page at 1280 and 375 px in both themes (six wide displays in the review set were split). Four British spellings missed earlier (C2.3 "Centre", "labellings"; C2.11 "neighbours", "colouring") are now American. |
| F Review note | **Done** (2026-12-12): Section 5. |

## 4. Full reading (Stage B2)

One entry per chapter, in reading order, with what was changed.

**C2.9 to C2.12, all chapters.** The practice heading was "#### Practice Problems" in four chapters; it is now "### Practice", as in C2.1 to C2.8.

**C2.1.** Read in full. Five fixes:
- ex-rankof: the lead-in now says what the blocks avoid ("Writing out the list as far as $35142$ is exactly what the blocks let us avoid").
- Increasing digits: the converse is stated ("each nonempty set of digits from $1$ to $9$ gives such a number").
- c-tree: the solution says why the third letter has one choice (it must differ from the second and from the first, which the fourth repeats).
- r-perm: the step from remainder $2$ to the order $5,1$ is spelled out.
- r-umd15: the solution opens with why it reads the number backward.

**C2.2.** Read in full. Two fixes:
- p-lamps: "give" corrected to "gives".
- p-hmmt02: the intersection sentence was ungrammatical ("as does all three"). It now reads "any two of them, or all three, intersect in the customers whose meals contain all three ingredients".

The rest of C2.2 reads well, including the ménage challenge: its counts $1,12,54,112,105,36,2$ match $\frac{12}{12-j}\binom{12-j}{j}$.

**C2.3.** Read in full. One mathematical error and three wording fixes:
- ex-pumac22: the case with a prime $p\ge11$ said the largest product of prime powers with sum at most $18$ is $4\cdot5\cdot9=180$. In fact $2\cdot3\cdot5\cdot7=210$ is larger (sum $17$). The bound is now $11\cdot210=2310$, still below $2520$, so the answer stands. The verification script now checks these bounds ($210$, $140$, $60$) by computation.
- c-msets: the question "Of which set of sets is this map a bijection onto?" now reads "Onto which collection of sets is this map a bijection?".
- p-aime01: the circular opening ("at least as large as the one before exactly when the rolls are nondecreasing") now says what the condition means.
- ex-hmmt04: "solved at most all the problems" simplified to "Since $0\le x\le p$".

**C2.4.** Read in full. One wrong remark, five solutions tightened:
- "When the counting bound is not sharp" said the second argument in ex-teams was parity. It was not: it counted the $9$ pairs split by the first game, and how many of them one later game can cover. Corrected.
- p-umd15: the step $W-L-s>20-10$ uses $s\le10$, which the statement gives; that is now said.
- p-jerry: "falls by at most $4-1=3$" (for three even numbers erased) now reads "falls by $2$ or by $3$".
- p-duke17: says that groups of one square are excluded by the second condition.
- ch-aime89: the last nine numbers are bounded by the block $1981,\dots,1991$ of eleven, replacing a confusing sentence about "the pattern".
- ch-aime12: the reason every reachable point has $u+v$ even is now the right one (each jump changes $u+v$ by an even number), not a formula that does not show it.

**All chapters: spelling.** The app writes American spelling (CONVENTIONS, "American spellings in anything you write"; the reference data has "color" 2,398 times against "colour" 6). C2 was mixed: C2.5 to C2.8 were American, the rest British. Every chapter and figure description is now American: color, neighbor, center, labeled, favorable, traveler, canceled, practiced, about 540 words in all. Card links and ids were not touched. The figure scripts were changed and the figures rebuilt. Other books still have a few British forms: Algebra II has "centre" 30 times against "center" 18, plus "colour", "neighbour" and "labelled". Geometry II has "neighbour" 10 times and "centre" once. Algebra III has "labelled" once. Those are listed for the owner and left alone.

**C2.5.** Read in full. Two of our own problems replaced, one wording fix:
- p-hats repeated C2.2's r-hats almost exactly (seven hats, with "at most one right" here and "at least two" there). It now asks for $D_8$ from $D_7$ by the second recurrence: $\frac{14833}{40320}=\frac{2119}{5760}$, verified.
- r-proof asked the reader to redo the proof of $D_n=nD_{n-1}+(-1)^n$ given in full in Section C2.5.6, and called a table check "a direct counting proof". It now asks for a new proof from the same recurrence: $D_n$ is even exactly when $n$ is odd. The verification script checks this for $n<30$.
- Left for the owner: ex-mmaths16 (exactly one of six letters correct, $\frac{11}{30}$) has the same numbers as C2.2's p-hmmt00 (exactly one of six hats correct). Both are archive problems placed by their packets. Swapping one out would change a packet, so it is noted, not changed.

**C2.6.** Read in full. Two fixes:
- pp-notstate (a Practice problem of C2.6.1) cited the same-future theorem, which is only proved in C2.6.2. The forward citation is removed; the argument does not need it.
- "Their formula ... are C2.7.3 and C2.7.5" now reads "are in Sections C2.7.3 and C2.7.5".

**C2.7.** Read in full. No mathematical or wording faults. One book-wide fix found here: 65 multiple-choice prompts across C2.7 to C2.12 read "Choose the letter." where the rest of C2 and every other book say "Enter the letter of your choice."; and four C2.12 prompts read "Enter m + n." for "Enter $m+n$.". All are now uniform.

**C2.8.** Read in full. Two wording fixes:
- p-bmt20 justified $b=2020$ with "$\frac13$ is not a power of a fraction with a larger exponent"; it now says that $3$ is prime, so $\frac13$ is no square, cube or higher power of a fraction.
- The proof of the partition generating functions said "the multiplicity of $k$, contributing $x^{k}$ to the power of the multiplicity"; it now says that using $k$ exactly $m$ times contributes $x^{mk}$.

**C2.9.** Read in full. Five fixes:
- The opening repeated its checkpoint's solution almost word for word; the paragraph now says only why $\frac12$ is tempting and why the red–red card is twice as likely.
- c-repl said "as the text explains" of the paragraph after it; now "as the next paragraph explains".
- "The theorem-like part of this section is a warning" is now "The main lesson of this section is a warning".
- p-aime20 found two areas by integrals, though the book assumes no calculus; it now finds them as trapezoids, width times average height (same values, $\frac{51}{256}$ and $\frac{35}{256}$).
- ex-report wrote $\frac58=\frac{42.5}{68}$; it now compares $\frac{85}{136}$ with $\frac{86}{136}$.

**C2.10.** Read in full. One error, one repetition:
- p-pumac17's worked line said that in the wait for $0010$ the wrong bit in state $2$ gives $001$; it gives $000$ (the right bit there is $1$). The table and the answer, $19$, were right and are unchanged.
- The opening repeated its checkpoint's solution; it now points to it.

**C2.11.** Read in full. The close used "Summary", "Common mistakes" and "Where this leads", unlike the ten chapters before it and the other volumes. It now has "What this chapter established" (a paragraph), "Signals to look for" (the old common mistakes folded in as signals), "Where this goes next" and "Reference cards".

**C2.12.** Read in full. Five fixes:
- The close was restructured as in C2.11.
- 47 answers were set in bold ($\mathbf{\dots}$) and 16 as "choice __(B)__", unlike every other chapter and book; they are now plain, as "(B)".
- ex-amc16 found a volume as "the integral of $1-x-y$ over the triangle"; it now names the tetrahedron and uses $\frac13\cdot$ base $\cdot$ height.
- ex-sudoku ended with an unverified claim about a computer search; the sentence is removed.
- British forms missed by the spelling pass ("disc", "recognising", and "Practising" in C2.6) are now "disk", "recognizing", "practicing"; the C2.12 figure was rebuilt.

**Stage B2 is complete.** In all: three mathematical errors (C2.3 ex-pumac22, C2.10 p-pumac17's worked line, and C2.4's wrong remark about parity), two of our own problems replaced (C2.5), about 25 solutions or sentences tightened, and four book-wide consistency fixes (practice headings, spelling, prompts, closes and answer style). Every verification script passes after the edits.

## 5. Review note for the owner

Combinatorics & Probability II is complete as a volume: 12 chapters (73 sections), the front matter, and the back matter (the Combinatorics & Probability II Review, the glossary, the subject index, the theorem and formula index and the sources). Every chapter has been through the second pass, a full reading of every page and solution, the volume pass and the technical review. What to look at first, in the preview:

1. **The Combinatorics & Probability II Review** (back matter): 29 archive problems in rising order, from 2023 MMATHS 7 (a grid of lights) to 2026 HMMT November General 10 (expected components of a random funding graph). Each needs two or more chapters; the hardest four have hints.
2. **The Preface and How to Use This Book**, which describe the course as one arc and say how to use small cases as a check.
3. **The closes of C2.11 and C2.12**, now in the standard four-heading form, and the two solutions that no longer use calculus (C2.9 AIME 2020, C2.12 AMC 2016).

Decisions taken without asking, each reversible:
- the review set uses only archive problems (no problem of our own was needed to cover a chapter);
- 2024 HMMT February Combinatorics 6 was left out of the review set because its natural solution needs a coloring fact the book does not prove (packet §3);
- 2016 HMMT November Theme 8 says "line"; the solution follows the official answer and reads it as a segment, and says so;
- the index omits a term when its pattern would match ordinary words, and gives curated places instead where a pattern would mislead.

Questions for the owner:
- C2.5 ex-mmaths16 (exactly one of six letters correct, $\frac{11}{30}$) has the same numbers as C2.2 p-hmmt00 (exactly one of six hats correct). Keep both, or replace one?
- Algebra II is now in American English (#552), apart from "disc" (13 times, the Tower of Hanoi), which would be "disk". Geometry II still has about 25 British forms ("neighbour" and its forms 12 times, "recognise" and "recognising" 7, "disc" 3, "colour", "centred", "favours") and Algebra III two ("labelled", "recognising"). Convert them as C2 was converted?
- Should Algebra II get the same full reading (every page and solution) that C2 has had?

The owner's answers (2026-12-12):
- **Same numbers:** keep both. They are different problems from different competitions (MMATHS and HMMT).
- **British spellings:** convert them. Done: 79 replacements in the chapter files and figures of Geometry II, Algebra II ("disc" is now "disk"), Algebra III and the Number Theory II chapters, with their figure scripts. Two forms missed in C2 were also fixed (C2.3 "Totaling", C2.12 "Characterize").
- **Algebra II:** yes, read in full, but only the chapters the teaching read of 2026-12-12 did not cover (that read did A2.3, A2.9, A2.10, A2.11, A2.13, A2.16 and A2.20). The reading is recorded in B13 §7.

On approval the 12 chapters move to S5 (owner-approved), as Geometry II's and Algebra II's did.
