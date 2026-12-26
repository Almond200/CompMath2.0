# CompMath curriculum redesign

**The plans, standards and records of the twelve textbooks in Learn.** All twelve are written, approved and live in the app (2026-12-23): 138 chapters, with one optional chapter (A2.22, Limits, Continuity and Convergence) planned but not to be written (owner, 2026-12-25). The books' text is in `js/data/curriculum/`. This directory holds the specification they were written from, the authoring standard, and the record of how each was made and checked. To change a chapter, read [AUTHORING-STANDARD.md](AUTHORING-STANDARD.md); for how the app uses the books, CONVENTIONS §14.

**The specification.** On 2026-11-27 the owner adopted the *Master Curriculum and Development Roadmap* as the canonical specification for a complete redesign of the CompMath textbooks. It covers four subjects in three volumes each, now 139 chapters and 821 numbered concept sections. (It began with 136 and 791; the changes are CR-10, CR-11, CR-13 and CR-20 in REVIEW-NOTES §4.)

- **Volume I** builds from basic fluency to independent elementary problem solving. See the [Tier I audit and revised sequence](history/TIER-I.md) and [exit assessments](TIER-I-ASSESSMENTS.md).
- **Volume II** builds comprehensive intermediate mathematics and technical depth. It is anchored by the 22 supplied Think Academy Year 2 lessons.
- **Volume III** builds advanced competition problem solving: difficult AIME-level problems and synthesis, not formal olympiad proof training.

For Geometry III, [the G2 to G3 authoring standard](AUTHORING-STANDARD.md#121-from-geometry-ii-to-geometry-iii-owner-2026-12-14) explains how to increase mathematical depth and the student's independence in choosing a method.

The aim is genuine teaching resources, not explanatory encyclopedias (spec/overview.md, spec/authoring-standards.md).

## Current state (updated 2026-12-25)

- **The structure is final, and the owner approved every plan on 2026-12-17.** After the flow review (CR-14, three passes) and Codex's CR-15 and CR-16, a final structure review on 2026-12-17 checked every book: 139 chapters and 817 sections (821 since CR-20, 2026-12-24), every one of the 7,518 section citations resolves, every "Builds on" line in Volumes II and III cites only earlier sections, numbering is unbroken in every chapter, and each book's README, the tracker and `data/index.json` agree with the chapter files. [Report](history/FLOW-REVIEW.md#final-structure-review-2026-12-17). The approvals are recorded in [QUESTIONS.md](../docs/history/QUESTIONS-SETTLED.md#decisions-that-let-the-curriculum-move-forward-2026-12-17).
- **Volume II is written and approved.** Geometry II (owner, 2026-12-05) is the model volume ([AUTHORING-STANDARD §15](AUTHORING-STANDARD.md)). Algebra II (21 core chapters; A2.22 deferred, D8), Combinatorics & Probability II (12 chapters, with CR-10's C2.6) and Number Theory II (11 chapters, finished in PR #582, [Batch 25](batches/B25-number-theory-ii-review.md)) were approved by the owner on 2026-12-17. All four volumes have front and back matter and a review set, and their chapters are at S5. Each volume's batch plans and review note are in [`batches/`](batches/).
- **Volume III is written, approved "for now" (S5, 2026-12-23) and live.** The plans were approved on 2026-12-17: Geometry III's twelve chapters (CR-11: [plan](history/G3-ARCHITECTURE.md), [audit](history/G3-AUDIT.md), [competition checks](history/G3-STRESS-TESTS.md), [pilots](history/G3-PILOTS.md)) and the [series audit and chapter map](history/VOLUME-III.md) (CR-12) for [Algebra III](history/A3-STRESS-TESTS.md), [Number Theory III](history/N3-STRESS-TESTS.md) and [Combinatorics & Probability III](history/C3-STRESS-TESTS.md). Claude wrote all four books (Algebra III rewritten from Codex's drafts), each with front and back matter, a Review set and a read-through of the whole book, and reviewed them together ([log](reviews/Volume-III-review.md)); the chapter reviews are in [`reviews/`](reviews/). `python3 tools/old/check-volume-iii.py` and `check-g3-architecture.py` run the design checks.
- **All twelve books have had the final consistency audit (2026-12-23)** ([findings](reviews/consistency-audit.md); house rules in [AUTHORING-STANDARD §16](AUTHORING-STANDARD.md)). The figure pass, for visual problems without a diagram, is finished (2026-12-23 and 2026-12-25; [the guide](../tools/curriculum/figures/pass/README.md) says how to draw another).
- **Volume I is written, approved "for now" (S5, 2026-12-23) and live.** Geometry I (2026-12-22), Algebra I, Number Theory I and Combinatorics & Probability I (2026-12-23) each have front and back matter, a Review set and a read-through of the whole book ([`reviews/`](reviews/)). The [Tier I audit and revised sequence](history/TIER-I.md) (CR-13) and [exit assessments](TIER-I-ASSESSMENTS.md) were approved on 2026-12-17. The order was G1, A1, N1, C1 (owner, 2026-12-20).
- **The books are live (owner, 2026-12-23).** They are the app's Learn section, `#/learn`, in place of the thirteen old textbooks, which are kept in [archive/old-textbooks/](../archive/old-textbooks/README.md) and not loaded. Home, search, topic and card pages, Practice review and Arena link to their sections ([CONVENTIONS §14](../CONVENTIONS.md)). The preview and its address `#/preview` are gone. What the old books had and these do not, and why, is in [WRITE-LATER.md](history/WRITE-LATER.md) (settled 2026-12-24).
- **Checks:** run only those that apply to what you changed ([rule](../CHECKS.md#running-the-checks-in-a-cloud-session)). `tools/gates.sh` runs the curriculum checks: the specification (`check-spec.py`, `build-curriculum.py`), the shelf (`build-shelf.py --check`), the app's section list (`build-summary.cjs --check`), the figure scripts, the chapter data (`check-chapters.cjs`), the front and back matter (`check-matter.cjs`) and every verification script (`tools/curriculum/verify/`). The browser check is `tools/curriculum/check-pages.cjs`; its header comment gives the usage, and `CHAPTERS=A2.1,A2.2` limits it to some chapters.
- **Branches:** Claude works on a `claude/` branch and Codex on a `codex/` branch; the work reaches `main` through pull requests, and each agent merges its own right after each chapter ([rule](../WHO-DOES-WHAT.md#standing-arrangements)); each push updates the branch's open PR, or opens a new one once the last has merged.

## Layout

| Path | What it holds |
|---|---|
| [`spec/overview.md`](spec/overview.md) | Executive summary; how to use the specification; what the identifiers mean. |
| [`spec/roadmap.md`](spec/roadmap.md) | Non-negotiable design decisions; the five-stage execution sequence and release gates; status at the baseline. |
| [`spec/shelf-and-levels.md`](spec/shelf-and-levels.md) | The twelve-book shelf; what changes between levels; the Year 2 integration map; cross-subject prerequisite bridges. |
| [`spec/research-audits.md`](spec/research-audits.md) | Research-based gap audit; second-pass audit; contest stress test; prerequisite and depth refinements. |
| [`spec/authoring-standards.md`](spec/authoring-standards.md) | Curriculum first, reference second; the lesson and chapter standard; Volume III problem selection; migration and pilot plan; research sources and limits. |
| [`spec/coverage-audit.md`](spec/coverage-audit.md) | Archive-wide coverage of the 19,456 problem appearances; candidate chapter placement; review queues; instructional validation. |
| [`spec/solution-audit.md`](spec/solution-audit.md) | The 30-problem solution audit of both 2026 AIME papers; exact checks; the eight curriculum refinements; sources. |
| [`spec/teaching-pilots.md`](spec/teaching-pilots.md) | The four student-facing model units (Pilots A–D); the acceptance tests; the next authoring batch. |
| [`books/<book>/README.md`](books/) | Each volume's direction, prerequisites, expected mastery, approach and chapter table. |
| `books/<book>/<ID>-<title>.md` | One file per chapter (139): premise, teaching sequence where given, every concept section with its explanation and practice direction, refinements and bridges, mastery and onward direction. |
| [`TRACKER.md`](TRACKER.md) | The chapter-level progress tracker: stages S0–S7, one row per chapter. |
| [`history/DEVELOPMENT-PLAN.md`](history/DEVELOPMENT-PLAN.md) | History: the phases from specification to release, all done. |
| [`history/TECHNICAL-CHANGES.md`](history/TECHNICAL-CHANGES.md) | History: the changes to Learn that the new books needed, as planned before they were made. |
| [`history/MIGRATION-MAP.md`](history/MIGRATION-MAP.md) | History: a table for mapping the old books' 103 chapters to the new ones; never filled in, since the old books were retired whole. |
| [`REVIEW-NOTES.md`](REVIEW-NOTES.md) | The completeness verification, the inconsistencies found in the source, the owner's decisions and the change log. |
| [`AUTHORING-STANDARD.md`](AUTHORING-STANDARD.md) | The final teaching standard for the new books. |
| [`packets/`](packets/) | Authoring packets, kept as records of how each chapter was made (an "awaiting review" is of its date): narrative arc, objectives, dependency check, section plan and verified problem selection; the last section records the chapter pass. `<V>-review.md` is a volume review set's packet. |
| [`batches/`](batches/) | Records of finished work ("in preview", "awaiting review" and "S4" are of their dates). Batch plans: the chapters of each batch, their division against the rest of the shelf, the status table, and for a volume's final batch the review note for the owner. |
| [`history/PREVIEW-PLAN.md`](history/PREVIEW-PLAN.md) | History: the plan for the preview the books had before their release. |
| [`history/`](history/) | The other finished plans and reviews: Volumes I and III, the flow between the volumes, and what the old books had that these leave out. |
| [`YEAR2-SOURCES.md`](YEAR2-SOURCES.md) | What Think Academy material was received, how it may be used, and what has been reviewed. |
| [`data/index.json`](data/index.json) | Generated by `tools/curriculum/check-spec.py --write` from the chapter files: books, chapters (basis, status, file) and concept sections. |
| `source/` | The owner's original `.docx` and its frozen pandoc import (`master-roadmap.md`). |
| `media/` | The three figures used by Pilots B and D. |

The book IDs are `algebra-1`…`algebra-3`, `geometry-1`…`geometry-3`, `number-theory-1`…`number-theory-3` and `combinatorics-1`…`combinatorics-3`. They are approved (D1).

## How to read and change the specification

- An identifier such as G2.7.4 means Geometry, Volume II, Chapter 7, Concept 4. These IDs form **a new authoring namespace**. They are the chapters' numbers in the app. The old textbooks used some of the same codes for other lessons (REVIEW-NOTES.md §2.1), so an old record may mean an old lesson.
- The chapter files are the specification's home. The frozen import in `source/` is kept only to verify the split, and is never edited. The source `.docx` is the owner's record.
- **Change control** (spec/roadmap.md, "Status at this baseline"): every change names the affected curriculum ID, its rationale, the supporting problem or source, the prerequisite impact, an acceptance task and a review status. Change the curriculum only when evidence supports it, and prefer deeper teaching to a longer topic list. Record each change in the chapter file and in REVIEW-NOTES.md §4 (change log). Run the checker with `--allow-edits`, which keeps the structural checks (counts, tracker rows, index) and drops the byte comparison with the import.
- After any change, run `python3 tools/curriculum/check-spec.py --allow-edits` (and `--write` after a structural change, to refresh `data/index.json`) and `python3 tools/curriculum/build-curriculum.py --check --allow-edits`, and update TRACKER.md.

## Ownership

Who writes which book is recorded only in [WHO-DOES-WHAT.md](../WHO-DOES-WHAT.md) (owner, 2026-12-14): Claude writes the books (D2, owner 2026-11-27; since 2026-12-17 all textbook work goes to Claude, including Geometry III and the rewrite of Algebra III). Every agent records its work there when it starts and finishes. Every issue an agent finds, in a chapter or in the problem database, that agent fixes and marks (a changed answer key gets a grading note, AUTHORING-STANDARD §11), by the established revision procedure (CLAUDE.md, "Problems and answers").
