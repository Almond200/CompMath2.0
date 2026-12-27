<!-- nav --> [Curriculum](README.md) · Review notes

# Review notes: completeness, inconsistencies and decisions

## 1. Completeness verification (2026-11-27)

**Method.** The owner's `.docx` was converted once with pandoc to `source/master-roadmap.md`, 6,339 lines. Pandoc recovers the document's headings, tables, display and inline math, links and figures.

- The Word package was inspected for anything pandoc might drop. `comments.xml` and `footnotes.xml` contain no text. The header and footer hold only the running title "COMPMATH / MASTER CURRICULUM & ROADMAP" and page numbers. The three embedded images (Pilots B and D) are extracted to `media/`.
- The import was then read in full, from the executive summary through the last source note. `tools/curriculum/build-curriculum.py` distributes every line to exactly one file and `--check` proves it.
- Each split file, with link targets, nav lines and the added heading marks normalised away, is identical to its source lines.

**Result: nothing is omitted.**

| Book | Chapters | Concept sections | | Book | Chapters | Concept sections |
|---|---:|---:|---|---|---:|---:|
| A1 Algebra I | 10 | 58 | | N1 Number Theory I | 9 | 49 |
| A2 Algebra II | 22 (one optional) | 128 | | N2 Number Theory II | 11 | 59 |
| A3 Algebra III | 10 | 57 | | N3 Number Theory III | 9 | 50 |
| G1 Geometry I | 9 | 53 | | C1 Comb. & Prob. I | 10 | 53 |
| G2 Geometry II | 14 | 97 | | C2 Comb. & Prob. II | 11 | 67 |
| G3 Geometry III | 10 | 55 | | C3 Comb. & Prob. III | 11 | 65 |
| **Total** | | | | | **136** | **791** |

Preserved within the chapters, all counted by the checker's parse:

- 22 Year 2 anchor chapters with their 22 workbook and slide source notes;
- 13 teaching sequences;
- 42 second-pass extensions;
- 29 learning progressions;
- the 8 integrated solution-audit refinements at their homes, with 13 transfer bridges;
- 3 cross-subject transfers;
- every chapter's core premise, mastery and onward direction, and next-chapter link.

Also preserved: every table (shelf, levels, Year 2 map, 19 cross-subject bridges, research and second-pass audits, the 13-problem stress test, the coverage tables, the review queue), the 30 AIME route entries, the exact-check table, the refinement ledger, all four pilots with their exercises and solutions, the acceptance gates, the next authoring batch and every source citation.

**Optional material**, tracked separately:

- Chapter A2.22, Limits, Continuity and Convergence.
- The 13 sections whose titles mark them as extensions: A2.1.7, A2.10.5, A2.16.9, C2.9.4, C3.2.4, C3.6.5, G2.9.6, G2.11.7, G2.14.6, G3.3.5, N2.3.3, N3.2.6 and N3.4.4.
- Further items the prose marks optional inside a section, for example Descartes' theorem in G3.3.5, quadratic reciprocity in N3.5.4, Sprague–Grundy in C3.10.5, and Cayley–Menger in G3.9.4.
- G3.8 (inversion) is described as "selective" but not labelled optional.

**Numbers checked by computation.** 55 checks, all passed. They cover:

- the coverage-audit arithmetic: row sums, the 56.5%, 91.9%, 99.49% and 99.48% figures, the Elo-band and AIME-position totals, and 19,456 − 621 = 18,835;
- every answer in Pilots A–D, by brute force where finite (for example all labellings in Pilot D, and all divisor exponent tuples in Pilot C);
- the audit entries that are pure arithmetic (I #2, #4, #7 by enumerating all 720 permutations, #8; II #3, #4, #5, #13, #14, #15);
- sample in-text values (the C2.5.6 derangement list, 13–14–15 radii, the N2.1.5 CRT residue, the N2.5.5 valuations, C1.6.1, C1.6.4, G2.7.2, A2.11.2).

The 2026 AIME I #10 answer 156 matches the live key. The audit's other answers were not recomputed from their statements; that is Phase 3 work.

## 2. Inconsistencies and open issues in the source

**2.1 Identifier collision (critical, architectural).** The live AIME books use chapter codes A1–A10, G1–G10, N1–N9 and C1–C10, so their lessons are A1.1, G2.7, N3.4 and so on. The new chapter IDs are the same strings: A1.1 means Algebra I, Chapter 1. Live content, summaries, progress keys, topic selections and lesson links are keyed by bare codes, so the spec's IDs cannot be used unqualified in the app. The spec itself says its IDs are "a new authoring namespace, not permission to overwrite live lesson URLs". → Decision D1.

**2.2 C1's chapter count.** The Combinatorics & Probability I header says "9 teaching chapters", but the book has 10. C1.10 was added after the header was written. The shelf table correctly says 10.

**2.3 "Twelve" teaching sequences.** The coverage audit refers to "the twelve worked-out teaching sequences in this edition", and the standards to "the twelve sample teaching sequences". There are 13: A1.1, A2.8, A3.1, G1.2, G2.7, G3.3, N1.4, N2.5, N3.6, C1.2, C1.10, C2.5 and C3.10.

**2.4 Count of existing teaching pages.** The spec's 595 is correct for the live shelf: 103 teaching chapters, 595 teaching pages, plus 52 reference sections, recounted 2026-11-27. TEXTBOOK-REVISION.md on `main` says 593 in two places; that is the stale figure, and it is corrected there.

**2.5 "Next:" sentences that no longer match the following chapter.** Chapters were inserted after the mastery paragraphs were written. The "Next in this volume" links themselves are all correct (the checker verifies them); only these prose sentences are out of date:

| Chapter | Prose says next | Actual next chapter |
|---|---|---|
| A1.2 | powers | A1.3, rates |
| A1.6 | inequalities | A1.7, rational expressions |
| A2.13 | trigonometry | A2.14, rational functions |
| A2.14 | bounds and functional reasoning | A2.15, trigonometry |
| A2.20 | "Readiness for A3" | A2.21 and A2.22 still follow |
| G1.5 | regular figures and circles | G1.6, triangle centres |
| G2.11 | vectors and space | G2.12, transformations |
| N2.2 | count the units, i.e. totient | N2.3, Wilson; totient is N2.4 |
| C1.6 | "in C2" | C1.7 |
| C2.3 | recursion | C2.4, pigeonhole |
| C2.6 | probability | C2.7, generating functions |
| C1.9 | "Readiness for C2" | C1.10, with no next link from C1.9; C1.10 deliberately follows the review |

Fix these during authoring, under change control.

**2.6 Overlapping concept sections.** The roadmap says six overlapping sections were refocused. Many chapters still end with a consolidated section that restates earlier sections of the same chapter, usually as a worked example. The clearest cases:

- A1.1.2/.5; A1.3.4/.5; A1.9.1–2/.5; A1.10.2/.5.
- G1.3.1–3/.5; G1.4.3/.5; G1.5.1/.5; G1.7.4/.5; G1.8.1/.4/.5; G1.9.2/.5.
- G2.11.4/.6/.8 (the polar distance formula three times); G2.12.1/.5.
- N1.1.1/.5; N1.2.3/.5; N1.3.2–3/.5; N1.4.1/.3/.5; N1.5.3/.5; N1.7.2/.5; N1.8.1/.5.
- N2.1.3/.5; N2.2.3/N2.3.2 (order); N2.4.1/.5; N2.5.2/.5; N2.6.1/.5; N2.8.1/.6 (the same reciprocal transformation); N2.8.3/N2.9.4 (Pell).
- C1.1.3–4/.5; C1.2.2/.5; C1.5.3–4/.5; C1.7.2–4/.5–6; C1.8.1–2/.5.
- C2.6.3/.5/.6 (Catalan three times); C2.9.2/.5; C2.10.2/.7; C2.4.1, C2.4.4/C2.11.1–2.

Cross-volume repeats are intended where the objective changes; G1.6/G2.8.1 and C2.6/C3.3.4 are examples. → Decision D11.

**2.7 A deferred proof with no home.** N2.3.3 says the existence of primitive roots modulo a prime is proved "later in N3 or cited". No N3 section proves it; N3.2.4 assumes a known generator. *Settled by CR-4: cited, not proved.* N2.9.4's deferral of Pell completeness does have a home: N3.7.2.

**2.8 A move recorded but not made.** G2.6.10 says the common-tangent-length derivations move from G3.3.3 into G2. G3.3.3 still derives the same two formulas. When authoring, G3.3.3 should become strategic use: G3.3.6 already is.

**2.9 Editorial rationale inside concept sections.** Several sections contain audit-voice sentences addressed to editors rather than learners. Examples:

- "The foundation book currently assumes arithmetic competence" (A1.1.6)
- "The latest outline includes modular calendar/clock residues…" (A1.3.8)
- "The tree includes distinct geometry-counting leaves…" (G2.1.8)
- "Closes a real taxonomy gap" (N2.5.6)
- "The current Pascal/Vandermonde treatment is strong" (C1.4.7)
- "Existing G3.3.3 already names common tangents" (G2.6.10)
- "the current outline discusses divisor counts…" (N1.4.6)

"Current" here means the live 13-book shelf. Keep these as rationale and never copy them into manuscripts.

**2.10 Snapshot data.** The coverage audit is computed from catalog blob `0df84b05…` (retrieved 2026-11-27, before Codex's 2020 and 2021 BMT audits revised ratings). Its figures (314 terminal topic nodes, the Elo bands, strategy flags) are a dated snapshot; recompute them in Phase 3.

- The AMC 12 row lists 1,350 of 3,160 appearances with a stored strategy, while PLAN.md says every indexed AMC 10 and 12 problem has a brief solution. The difference is presumably the AHSME years in that row. (Confirmed 2026-12-25: all 1,350 AMC 12 problems have one, and 1 of the 1,810 AHSME problems does.)
- The 190 topic-to-chapter rules the audit used were not supplied as data (TECHNICAL-CHANGES.md T6).

**2.11 Year 2 source materials.** The 22 anchor chapters cite workbook and slide pages, for example "Lesson 1 workbook, pp. 2–23". Those PDFs are not in the repository. Authors of the anchor chapters will need them. → Decision D10.

**2.12 Optional limits chapter and the no-calculus decision.** The owner removed the Calculus area on 2026-11-17 ("the app keeps no calculus"; TOPIC-TREE.md). The spec agrees that no differential or integral calculus is taught, but keeps A2.22 (intuitive limits, continuity, the intermediate value theorem, the number e) as optional precalculus enrichment. → Decision D8.

**2.13 Not errors, recorded for clarity.**

- The second-pass audit's "134-chapter, 692-concept" figure describes an earlier draft; C1.10, A2.22 and later sections bring it to 136 and 791.
- Pilot A §2 deliberately presents an impossible configuration as a contrast.
- Citation [4] is a grades 4–8 guide, as the document itself notes.
- The document's statement that "no repository files have been changed" remains true of `main`.

## 3. Decisions (owner, 2026-11-27)

**Update to D2 (2026-12-14).** The owner assigned Geometry III to Codex, including the supporting files, verification and volume review. The earlier single-author notes describe the arrangement before this assignment. The current split is recorded only in [WHO-DOES-WHAT.md](../WHO-DOES-WHAT.md).

All twelve decisions are made. Each now governs the work; AUTHORING-STANDARD.md and TECHNICAL-CHANGES.md apply them.

| # | Decision |
|---|---|
| D1 | **Identifiers.** Keep the curriculum's IDs and qualify them by book wherever needed (`geometry-2/G2.7.4`). Legacy identifiers do not change. |
| D2 | **Ownership.** Claude plans, authors and implements the new textbooks under `js/data/curriculum/`. Claude also keeps the problem database, tags and ratings (owner, 2026-12-13). From 2026-12-14 to 2026-12-17 Codex had Geometry III; since then all textbook work is Claude's (WHO-DOES-WHAT.md). |
| D3 | **Preview.** A separate preview route, kept out of normal Learn navigation, search and recommendations until a release is approved. The existing Learn experience is preserved. (PREVIEW-PLAN.md) *Ended with the release of all twelve books on 2026-12-23; there is no preview now.* |
| D4 | **Teaching standard.** The new standard applies to the new books only. Explorations and explanation come before reference cards. Meaningful subheadings are allowed, without a uniform template. The no-hints rule stays: use partly worked examples, staged questions and independent checkpoints. Chapter introductions and summaries are unnumbered. The priority is genuine, coherent teaching that explains how approaches are discovered. (AUTHORING-STANDARD.md) *Changed 2026-11-29: a hard Practice, Review or Challenge Problem may have one or two short hints (AUTHORING-STANDARD §14).* |
| D5 | **Levels.** No Core or Core II; volumes carry the progression. Optional and enrichment distinctions stay. |
| D6 | **Placement.** One primary teaching placement per card that the books teach (a card may have none: owner, 2026-12-26), with intentional revisits that teach a new capability. One primary placement per contest problem, with a justified advanced transfer placement where appropriate. Prefer fresh problems for independent transfer. Use canonical identities to avoid duplication. |
| D7 | **Olympiad books.** Unchanged; decide their future after the twelve-book series is developed. *Settled 2026-12-23: retired with the other old books to `archive/old-textbooks/`.* |
| D8 | **Calculus.** A2.22 is deferred and excluded from the core release. Keep elementary convergence, infinite geometric series and other useful precalculus elsewhere; no differential or integral calculus. (CR-6) |
| D9 | **End-of-book Notes.** Generate useful indexes, glossaries and references for the new books. |
| D10 | **Think Academy PDFs.** The owner supplies them when needed; never claim to have reviewed what is unavailable; never publish them. All 22 were supplied on 2026-11-27 and are not in the repository. Only their structure guides us, never their text or exercises. (YEAR2-SOURCES.md) |
| D11 | **Repeated sections.** Keep the IDs; give each section a distinct purpose (synthesis, contrast, independent application); do not repeat definitions and derivations. (CR-7) |
| D12 | **Branches.** Redesign work stays isolated on `claude/textbook-redesign`; new implementation is not merged without approval. Pull requests are opened for review and not merged. *Replaced 2026-12-22: each agent merges its own pull request (CLAUDE.md, "Publish a change").* |

**Status of §2.** All resolved under change control (§4): 2.1 by D1; 2.2 by CR-1; 2.3 by CR-2; 2.4 on `main` (TEXTBOOK-REVISION.md now says 595); 2.5 by CR-3; 2.6 by CR-7; 2.7 by CR-4 (the existence of primitive roots is cited, not proved; the curriculum is not expanded for it); 2.8 by CR-5; 2.9 by CR-8; 2.10 stays a Phase 3 task (recompute the coverage tables); 2.11 by D10; 2.12 by D8 and CR-6. The frozen import in `source/` is untouched.

## 4. Change log

- **2026-11-27.** Specification imported (136 chapters, 791 sections, every line verified). Tracker, development plan, technical changes, mapping skeleton and this report written. No changes to the curriculum text.
- **2026-11-27, change requests CR-1 to CR-9** (owner's instruction to resolve §2; applied to the chapter and spec files, never to `source/`):
  - **CR-1.** The C1 volume header says 10 teaching chapters.
  - **CR-2.** "Thirteen" teaching sequences, in spec/coverage-audit.md and spec/authoring-standards.md.
  - **CR-3.** Twelve mastery transitions now name the actual next chapter (A1.2, A1.6, A2.13, A2.14, A2.20, A2.21, G1.5, G2.11, N2.2, C1.6, C2.3, C2.6). C1.9 gains its "Next in this volume" link to C1.10, and "Readiness for A3" moves from A2.20 to A2.21.
  - **CR-4.** N2.3.3 cites the existence of primitive roots modulo a prime with its hypotheses, instead of promising a proof in N3.
  - **CR-5.** The common-tangent lengths are derived once, in G2.6.10. G3.3.3 uses them strategically, without a second derivation.
  - **CR-6.** A2.22 is marked deferred, with the core homes of its useful ideas listed. A2.21's link to it is relabelled "Deferred enrichment". A2.2.5 introduces $e$ (stated limit, no proof), because A2.3.1 needs natural logarithms.
  - **CR-7.** 39 overlapping sections each carry a "Role (CR-7)" line giving a distinct purpose and naming the section that owns the shared definition or derivation (D11).
  - **CR-8.** 22 editor-facing rationale passages move out of concept-section prose into "Editorial notes (not student-facing)" at the end of their chapter files.
  - **CR-9.** `curriculum/data/index.json` is now generated from the edited chapter files by `tools/curriculum/check-spec.py --write`, with each chapter's status (core, optional, deferred). `build-curriculum.py` refuses to overwrite the edited files.
- **2026-11-27, Phase 1 artefacts.** AUTHORING-STANDARD.md, YEAR2-SOURCES.md, five packets (`packets/G2.2.md`, `A2.8.md`, `C2.5.md`, `N2.1.md`, `A3.3.md`; G2.2 complete), `tools/curriculum/check-spec.py`, and PREVIEW-PLAN.md.
- **2026-11-28, G2.2 written and implemented.** First complete chapter of the new curriculum, with the preview route (`#/preview`), its renderer `js/curriculum-preview.js`, the progress store `mq-learn2` (carried by Export and Import), the generated shelf and figures, the verification script and the browser checks. No curriculum text changed.

- **2026-11-28, series conventions.** The owner asked for the existing textbook UI and for series-wide editorial, mathematical and visual conventions before any further chapter. The preview now uses the live book view; AUTHORING-STANDARD.md gains §7 Naming and numbering, §8 Mathematical presentation, §9 Figures and §10 Instructional variety; G2.2 is revised to them (packet §10). No other chapter started.
- **2026-11-28, prototype approved.** The owner approved G2.2 as the completed textbook prototype (instructional structure, practice quantity, UI, mathematical presentation, editorial standards) and ended the prototype stage. Production batch 1 (G2.3–G2.6) begins; G2.2 changes only for genuine defects.
- **2026-12-05, Geometry II approved.** The owner approved the whole volume as it stands after batch 6 (`batches/B6-geometry-ii-review.md`, review note §7). All fourteen chapters move to S5 (TRACKER.md). AUTHORING-STANDARD.md gains §15, "The model volume: Geometry II": what a finished volume contains (front matter, detailed contents, the volume review, glossary, indexes, sources, book search), how it is finished, and the chapter-pass, volume-pass and technical-review checklists, with Geometry II's figures as benchmarks; §1, §6 and §11 point to it. DEVELOPMENT-PLAN Phase 4 proposes the next volumes: Algebra II, then Combinatorics & Probability II, then Number Theory II. No curriculum text changed.
- **2026-12-05, Algebra II begun.** The owner gave the go-ahead for the proposed order (Algebra II, Combinatorics & Probability II, Number Theory II). Algebra II is written in Batches 7–12 (`batches/B7`–`B12`). No curriculum text changed.
- **2026-12-06, owner's decisions.** Claude fixes a database item a chapter's problem selection finds, by the established revision procedure, and the general diagnostics program stays paused. The new books get no Mark your mistake panel, and placing a problem in a book does not call for a follow-up. No curriculum text changed.
- **2026-12-11, owner's order.** Finish Algebra II completely (A2.21, then the volume pass with the front and back matter and a full revision, as Geometry II's Batch 6), then scan the documentation for inaccuracies, then Combinatorics & Probability II and Number Theory II.
- **2026-12-12, Algebra II complete.** Batch 13 (`batches/B13-algebra-ii-review.md`) finished the volume by AUTHORING-STANDARD §15; it awaits the owner's review (B13 §6). AUTHORING-STANDARD §11 adds that a typed answer must be a real number the answer box can grade, and `check-chapters.cjs` enforces it. No curriculum text changed: every Algebra II chapter keeps the specification's sections and titles. The documentation scan brings README.md, DEVELOPMENT-PLAN.md, TECHNICAL-CHANGES.md, PREVIEW-PLAN.md and YEAR2-SOURCES.md up to date (the preview is opened by its address and no live page links to it; the phases done; what was built against the plan; which Year 2 lessons the packets record as consulted).
- **2026-12-12, CR-10: a chapter on states and transitions (owner's instruction).** The owner asked for an explicit lesson on dynamic programming on a grid in C2.5, built from the binomial count of lattice paths and a blocked square or odd move that breaks it, leading into a more rigorous chapter on states and transitions in general (tilings, strings with forbidden patterns, paths below a diagonal; "what do you need to know at each step?"), with later chapters using the method and pointing back. Applied to the chapter and spec files, never to `source/`:
  - C2.5.3 becomes "Dynamic programming on grids and graphs" (the grid lesson, then walks on graphs); C2.5.4 keeps "Lattice paths and restricted sequences" and uses the table without re-teaching it; C2.5's "Next" now names C2.6.
  - A new chapter **C2.6 States and Transitions** (six sections, `books/combinatorics-2/C2.06-states-and-transitions.md`) is inserted after C2.5. The import's C2.6–C2.11 become C2.7–C2.12: their files are renamed, and every citation in `books/`, `spec/`, `packets/`, the batch plans, DEVELOPMENT-PLAN.md and the written chapters is renumbered. This log and the frozen import keep the old numbers.
  - C2.7.2 cites the state table instead of teaching it.
  - Totals: 137 chapters and 797 sections. `check-spec.py` expects them; `build-curriculum.py --check` maps the import's file names to the renamed files.
- **2026-12-13, faults list.** At the owner's request, AUTHORING-STANDARD.md §15.3 gains "Faults found before": the thirteen faults the A2/C2 content review found in several chapters, to avoid when writing and to look for when reviewing; §6 points to it. No curriculum text changed.

- **2026-12-14, CR-13 · Tier I architecture for review.** The [audit](history/TIER-I.md) and [assessment forms](TIER-I-ASSESSMENTS.md) revise the 38 proposed first-volume chapters against the written second volumes. Six end sections were removed or absorbed. The current shelf has 139 chapters and 817 sections, including 207 in Tier I. The original import remains historical. No Tier I chapters or contest placements have been published.

*The owner approved every plan below, CR-11, CR-12 and CR-13 included, on 2026-12-17. "Pending", "proposed" and "for review" in an entry are of its date.*

- **2026-12-14, CR-11 · Geometry III architecture proposed, pending owner review.** The [audit](history/G3-AUDIT.md) found substantial overlap with the approved G2. The first proposal at 003e69b2 kept all ten chapter and 55 section IDs. It moved the first signed area coordinates to G3.2, centered G3.4 on spiral similarity, rebuilt G3.6 around inverse and restricted problems, and made spatial feasibility central in the original G3.9. The original G3.7 kept two linked parts. G3.10 tested new intermediate claims before timing. Each chapter must demonstrate both a mathematical and a strategic advance under §12.1. [Competition checks](history/G3-STRESS-TESTS.md) inform the proposal. G3.1 has targeted refinements in preview. Further drafting awaits review. No changes to G2, the frozen import or the volume counts.

- **CR-11 revised after independent review · pending owner approval.** The [revised sequence and crosswalk](history/G3-ARCHITECTURE.md) supersede the ten-chapter allocation. The affine part stays in G3.7 and complex geometry moves to G3.8. Inversion moves to G3.9, geometric optimization occupies G3.10, spatial reasoning moves to G3.11 and synthesis to G3.12. At bfa23413 the proposal had 12 G3 chapters with 75 sections and 139 chapters with 817 sections across the shelf. Counts describe this revision and can change under review. The [expanded checks](history/G3-STRESS-TESTS.md#testing-the-expanded-plan) do not place problems. Preserve the frozen source, approved G2 and written G3.1. Further drafting awaits review.

- **CR-11 second review · pending owner approval.** The [current proposal](history/G3-ARCHITECTURE.md) keeps 12 chapters and allocates 81 G3 sections, giving 139 chapters and 823 sections on this branch. G3.1 retains its section IDs and adds two original tasks. The [lesson plans](history/G3-PILOTS.md) are design checks only. No additional chapter has been drafted or approved.

- **2026-12-14, CR-12 · cross-volume architecture proposed for owner review.** The [chapter audit and shared acceptance criteria](history/VOLUME-III.md) revise the mathematical goals and prerequisites of the 30 A3, N3 and C3 specifications. The 172 section IDs, the A3.3 manuscript, the G3 plan and all placements are preserved. The [author checks](../tools/old/check-volume-iii.py) compare 45 distinct archive answers and exercise changed conditions. Pause all additional Volume III drafting until the four plans have been reviewed.

- **2026-12-16, CR-14 · flow review of Volume I to II to III (owner's request).** An [independent review](history/FLOW-REVIEW.md) checked every cross-volume citation, every Volume III "Builds on" line and every Volume II promise about Volume III. Changes: wrong or vague citations fixed in N2 and its front matter; N2.5.2 and N2.7.4 now acknowledge what N1.4.3 and N1.8.4 already did; N3.6.3 rewritten so it no longer repeats N2.7.4, and N3.3.3 retitled; N1.2.6 derives $a-b\mid a^n-b^n$ in place, with A1.9.2 reading the geometric sum as that factorization; topics that Volume II promised were added to Volume III (Schur and the general power mean in A3.4, arctangent telescoping in A3.7.1, Lagrange's formula in A3.3.3, $R(3,3)=6$ and Mantel's theorem in C3.8.4); C3.10.1 no longer repeats C3.3.2; promises that Volume III does not keep (several-variable and exponential generating functions, stationary distributions, martingales, Lagrange's continued-fraction theorem) were rewritten in C2 and N2. Section IDs and counts are unchanged; one title changed (N3.3.3). Geometry III was not edited; one proposal for it is in the review. **Second pass, same day (owner's request to check again and stress test).** Five stress tests over all 817 sections (first-pass edits, where 70 named tools are first taught, Volume I entry prerequisites, each Volume III section against its "Builds on" sources, and every promise in both directions). Changes: A3.4.7 builds on A2.11.4's statement of Schur's inequality; A3.7.1 adds factorial telescoping, which A2.14 promised; C3.6.4 names the Lucas step from N2.5.6, which N2.5 promised; missing "Builds on" citations added in C3.3.5 (A2.21.2), N3.2.5 and N3.2.6 (N2.1.3); cross-series pointers added in an A2.17 solution (N2.1.3), an N2.8 solution (A2.11) and the A2 and C2 front matter. Three more Geometry III proposals are in the review. **Third pass, 2026-12-17 (owner's request to check again after Codex's revisions).** Read CR-15 and CR-16 against what they cite: the Geometry III proposals are all in, and the twelve new transitions and four prerequisite checks are correct. The stress tests were run again on the new state and found nothing to change in Volumes I and II or in A3, N3 and C3. One new Geometry III proposal (G3.2.3 should cite G2.8.6 for the nine-point circle) is in the review.

- **CR-15 · Student transitions across all four series.** [Flow audit and revisions](history/FLOW-REVIEW.md#cr-15--following-a-student-through-the-four-series). Revised twelve written chapter transitions, distinguished G1.8.5, and incorporated the Geometry III proposals from CR-14. Chapter order and IDs are unchanged.

- **CR-16 · Optional prerequisite checks.** [Executive review follow-up](history/FLOW-REVIEW.md#cr-16--optional-prerequisite-checks) covers the four cross-book examples, return behavior and the limits of self-check evidence.

- **CR-17 · Final audit of Volume I before it is written (owner's request, 2026-12-22).** [Findings](history/FLOW-REVIEW.md#cr-17--final-audit-of-volume-i-before-it-is-written-2026-12-22). All 38 plans checked against the written second and third volumes; missing facts added inside existing sections. Chapter order, section titles and IDs are unchanged.

- **2026-12-17, final structure review (owner's request).** Every book was checked for citations, "Builds on" order, numbering, chapter sizes, READMEs, the tracker, the index and the Volume III plans against their chapter files ([report](history/FLOW-REVIEW.md#final-structure-review-2026-12-17)). Changes: G3.2.3 cites G2.8.6; the tracker's section counts for A1.3, G1.7, N1.9 and C1.6 now match CR-13. No section ID, count or title changed.

- **2026-12-22, CR-18 · Section order in A1.1.** Arithmetic fluency comes first, as A1.1.1, and the other five sections follow in their old order ([details](history/FLOW-REVIEW.md#cr-18--section-order-in-a11-2026-12-22)).

- **2026-12-23, CR-19 · Flow between the three volumes (owner's request).** Twelve sections name the earlier section they return to, prerequisite lists name sections instead of whole books, and one use of integrals was removed. No section moved ([details](history/FLOW-REVIEW.md#cr-19--flow-between-the-three-volumes-after-all-twelve-books-were-written-2026-12-23)).

- **2026-12-24, CR-20 · What an outside reader recommended (owner's request).** Four new sections, C1.10.5, C2.4.7, N1.7.6 and N3.9.6 (optional), and five topics added inside existing sections; 821 sections ([details](history/FLOW-REVIEW.md#cr-20--what-an-outside-reader-recommended-2026-12-24)).

- **2026-12-26, no change of structure.** The owner decided that a card needs no section of its own, that a section written mostly for one card is optional unless other sections rely on it, and that every section stays as it is (AUTHORING-STANDARD §3).
