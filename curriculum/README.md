# CompMath curriculum redesign

**The canonical specification for the new Learn shelf.** On 2026-11-27 the owner adopted the *Master Curriculum and Development Roadmap* as the canonical specification for a complete redesign of the CompMath textbooks. This directory holds it in Markdown, with the plan to build it. It covers twelve textbooks in four subjects, each in three volumes: 136 teaching chapters (one optional) and 791 numbered concept sections. Change request CR-10 (2026-12-12) added C2.6, States and Transitions: 137 chapters and 797 sections (REVIEW-NOTES §4). CR-11 brought the shelf to 139 chapters and 823 sections. The proposed Tier I consolidation (CR-13) leaves 139 chapters and 817 sections.

- **Volume I** builds from basic fluency to independent elementary problem solving. See the [Tier I audit and revised sequence](TIER-I.md) and [exit assessments](TIER-I-ASSESSMENTS.md).
- **Volume II** builds comprehensive intermediate mathematics and technical depth. It is anchored by the 22 supplied Think Academy Year 2 lessons.
- **Volume III** builds advanced competition problem solving: difficult AIME-level problems and synthesis, not formal olympiad proof training.

For Geometry III, [the G2 to G3 authoring standard](AUTHORING-STANDARD.md#121-from-geometry-ii-to-geometry-iii-owner-2026-12-14) explains how to increase mathematical depth and the student's independence in choosing a method.

The aim is genuine teaching resources, not explanatory encyclopedias (spec/overview.md, spec/authoring-standards.md).

## Current state (updated 2026-12-14)

- **All Volume III drafting is paused for architecture review.** The [series audit and chapter map](VOLUME-III.md) connects the Geometry III proposal to [Algebra III](A3-STRESS-TESTS.md), [Number Theory III](N3-STRESS-TESTS.md) and [Combinatorics & Probability III](C3-STRESS-TESTS.md). CR-12 changes the latter three specifications. Only A3.3 and G3.1 have teaching pages in this tier. Run `python3 tools/curriculum/check-volume-iii.py` for the new design checks.

- **Geometry III awaits architecture review.** The [boundary audit](G3-AUDIT.md), [twelve-chapter plan and acceptance tests](G3-ARCHITECTURE.md) and [competition checks](G3-STRESS-TESTS.md) form CR-11. G3.1 is in preview. Further drafting is paused.

- **Geometry II is complete and approved (owner, 2026-12-05).** All fourteen chapters are at S5, with front matter (Preface, How to Use This Book, Prerequisites with a self-check, Notation), detailed contents, and back matter (the Geometry II Review, Glossary, theorem and formula index, subject index, references and sources). It was finished in Batch 6 ([plan](batches/B6-geometry-ii-review.md)). It is the model volume: [AUTHORING-STANDARD §15](AUTHORING-STANDARD.md) records what a finished volume contains and how it is finished.
- **Algebra II is complete and awaits the owner's review (2026-12-12).** Its 21 core chapters were written in Batches 7–12 ([B7](batches/B7-functions-i.md) A2.1–A2.4, [B8](batches/B8-functions-ii.md) A2.5–A2.7 and A2.9 with A2.8's chapter pass, [B9](batches/B9-sequences-and-inequalities.md) A2.10–A2.12, [B10](batches/B10-polynomials-and-rational-functions.md) A2.13–A2.14, [B11](batches/B11-trigonometry-i.md) A2.15–A2.17, [B12](batches/B12-trigonometry-ii-complex-matrices.md) A2.18–A2.21; A2.22 is deferred, D8). [Batch 13](batches/B13-algebra-ii-review.md) finished the volume by §15: the second chapter pass, the volume pass, the technical review, the front and back matter and the Algebra II Review ([packet](packets/A2-review.md)). Its review note for the owner is B13 §6; on approval the chapters move from S4 to S5.
- **Also written (S4):** C2.5, N2.1 and A3.3, from the pilot batch ([plan](batches/B2-four-subjects.md)), approved as pilots on 2026-11-28.
- **Next (owner, 2026-12-11):** an in-depth accuracy scan of this documentation, then Combinatorics & Probability II, then Number Theory II ([DEVELOPMENT-PLAN.md](DEVELOPMENT-PLAN.md), Phase 4).
- **How to read the new books:** `#/preview` on a deployment or a local server (`python3 -m http.server 8765`, then `http://localhost:8765/#/preview`); no page of the live app links to it (the browser check asserts this). Inside the preview, "All new books" in the page menu returns to the shelf. The books stay out of the live Learn, search and recommendations until a release decision (S7).
- **Checks:** `tools/gates.sh` runs the curriculum checks: the specification (`check-spec.py`, `build-curriculum.py`), the shelf (`build-shelf.py --check`), the figure scripts, the chapter data (`check-chapters.cjs`), the front and back matter (`check-matter.cjs`) and every verification script (`tools/curriculum/verify/`). The browser check is `tools/curriculum/check-preview.cjs`; its header comment gives the usage, and `CHAPTERS=A2.1,A2.2` limits it to some chapters.
- **Branches:** Claude works on a `claude/` branch and Codex on a `codex/` branch; the work reaches `main` through pull requests the owner merges; each push updates the branch's open PR, or opens a new one once the last has merged.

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
| `books/<book>/<ID>-<title>.md` | One file per chapter (136): premise, teaching sequence where given, every concept section with its explanation and practice direction, refinements and bridges, mastery and onward direction. |
| [`TRACKER.md`](TRACKER.md) | The chapter-level progress tracker: stages S0–S7, one row per chapter. |
| [`DEVELOPMENT-PLAN.md`](DEVELOPMENT-PLAN.md) | The phases from specification to release, mapped to the roadmap's five stages, with gates. |
| [`TECHNICAL-CHANGES.md`](TECHNICAL-CHANGES.md) | How the current Learn works; every change the new curriculum needs (identifiers, navigation, rendering, problems, search, validation, progress), with recommendations. |
| [`MIGRATION-MAP.md`](MIGRATION-MAP.md) | Skeleton for mapping each of the 103 live teaching chapters to reuse, split, merge, rewrite, reference-only or retire. |
| [`REVIEW-NOTES.md`](REVIEW-NOTES.md) | The completeness verification, the inconsistencies found in the source, the owner's decisions and the change log. |
| [`AUTHORING-STANDARD.md`](AUTHORING-STANDARD.md) | The final teaching standard for the new books. |
| [`packets/`](packets/) | Authoring packets: narrative arc, objectives, dependency check, section plan and verified problem selection; the last section records the chapter pass. `<V>-review.md` is a volume review set's packet. |
| [`batches/`](batches/) | Batch plans: the chapters of each batch, their division against the rest of the shelf, the status table, and for a volume's final batch the review note for the owner. |
| [`PREVIEW-PLAN.md`](PREVIEW-PLAN.md) | The minimal plan for rendering the first chapter in a separate preview. |
| [`YEAR2-SOURCES.md`](YEAR2-SOURCES.md) | What Think Academy material was received, how it may be used, and what has been reviewed. |
| [`data/index.json`](data/index.json) | Generated by `tools/curriculum/check-spec.py --write` from the chapter files: books, chapters (basis, status, file) and concept sections. |
| `source/` | The owner's original `.docx` and its frozen pandoc import (`master-roadmap.md`). |
| `media/` | The three figures used by Pilots B and D. |

The book IDs are `algebra-1`…`algebra-3`, `geometry-1`…`geometry-3`, `number-theory-1`…`number-theory-3` and `combinatorics-1`…`combinatorics-3`. They are approved (D1).

## How to read and change the specification

- An identifier such as G2.7.4 means Geometry, Volume II, Chapter 7, Concept 4. These IDs form **a new authoring namespace**. They are not live lesson codes, and they collide with live AIME lesson codes (REVIEW-NOTES.md §2.1). Always write them with their book when outside this directory.
- The chapter files are the specification's home. The frozen import in `source/` is kept only to verify the split, and is never edited. The source `.docx` is the owner's record.
- **Change control** (spec/roadmap.md, "Status at this baseline"): every change names the affected curriculum ID, its rationale, the supporting problem or source, the prerequisite impact, an acceptance task and a review status. Change the curriculum only when evidence supports it, and prefer deeper teaching to a longer topic list. Record each change in the chapter file and in REVIEW-NOTES.md §4 (change log). Once the first edit is made, run the checker with `--allow-edits`. It then keeps the structural checks (counts, tracker rows, index) and drops the byte comparison with the import.
- After any change, run `python3 tools/curriculum/check-spec.py` (and `--write` after a structural change, to refresh `data/index.json`) and `python3 tools/curriculum/build-curriculum.py --check --allow-edits`, and update TRACKER.md.

## Ownership

Who writes which book is recorded only in [WHO-DOES-WHAT.md](../WHO-DOES-WHAT.md) (owner, 2026-12-14): Claude has written the books so far (D2, owner 2026-11-27), and Codex is writing Geometry III. Every agent records its work there when it starts and finishes. Every issue an agent finds, in a chapter or in the problem database, that agent fixes and marks (a changed answer key gets a grading note, AUTHORING-STANDARD §11), by the established revision procedure (CLAUDE.md, item 5).
