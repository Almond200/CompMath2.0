# Who does what: Claude and Codex

This is the one place that records which agent is doing which work (owner, 2026-12-14). Every other file points here. Don't describe the split anywhere else; if another file disagrees with this one, this file is right and the other file needs fixing.

## The rule for every agent

Every agent, Claude or Codex, keeps this file current:

1. **Before you start** a piece of work, read this file. Don't take work that another agent has In progress unless the owner hands it to you. Then add a row under "Current work" with the agent, the work, the branch, the start date and the status In progress.
2. **While you work**, change the row when the status changes: a pull request opened, waiting on the owner, or stopped.
3. **When you finish or stop**, set the row to Done or Stopped with the date and the pull request, and move it under "Finished" once the pull request is merged.
4. **Before you push**, fetch `main` and check for the other agent's newest changes so there are no conflicts (CONTRIBUTING, "Shared files and merges").

Edit this file on your own branch, in the same commit as the work it describes, so the row reaches `main` with the work. Keep each row to one line.

## Current work

| Agent | Work | Branch | Started | Status |
|---|---|---|---|---|
| Codex | Algebra III, A3.1–10 in order, front and back matter and volume review | `codex/algebra-iii-03` | 2026-12-17 | Stopped: the owner asked on 2026-12-17 for Claude to rewrite all of Algebra III (row below). The drafts are on `main`. |
| Claude | Algebra III rewrite, the whole book (owner, 2026-12-17 and 2026-12-20): rewrite A3.1 to A3.10 to the house standard, then front and back matter, the volume review and a full read-through of the book | `claude/algebra-iii` | 2026-12-20 | Stopped at the owner's word (2026-12-22). A3.1 to A3.8 done; A3.9, A3.10, front and back matter, the Review set and the read-through remain: taken over in the row below. |
| Claude | Algebra III: A3.9, A3.10, front and back matter, the Algebra III Review and the read-through of the book (owner, 2026-12-22: "when you finish N3, can you finish A3?"), then a review of the curriculum and its writing | `claude/kind-darwin-0pdd21` | 2026-12-22 | Done 2026-12-22, merged in [#621](https://github.com/Almond200/CompMath2.0/pull/621). Algebra III (A3.9, A3.10, front and back matter, Review, read-through) and the review of the four third volumes as a set ([log](curriculum/reviews/Volume-III-review.md)). |
| Codex | Tier III prerequisite and assessment audit | `codex/tier-iii-core-audit` | 2026-12-15 | Done 2026-12-15. [Audit notes](curriculum/PROGRESSION.md#second-review-of-the-required-lessons) and [pull request](https://github.com/Almond200/CompMath2.0/pulls?q=is%3Apr+head%3Acodex%2Ftier-iii-core-audit). Drafting paused. |
| Codex | Geometry III from G3.2 onward, including figures, verification and the volume review | No active drafting branch | 2026-12-14 | Stopped 2026-12-17: the owner handed Geometry III to Claude (row below). |
| Claude | Geometry III, the whole book (owner, 2026-12-17, after approving the plan): review G3.1, write G3.2 to G3.12 in plan order, then front and back matter and the volume review. A pull request per chapter or two | `claude/channel-1`; G3.10 onward on `claude/kind-darwin-0pdd21` | 2026-12-17 | Resumed 2026-12-19; the owner then said to keep going without stopping between chapters (G3.12, front and back matter, an accuracy review of every chapter, then N3 and C3). Done 2026-12-19, all merged: G3.1 to G3.12, the front and back matter, the Geometry III Review and the accuracy review of every chapter. N3 and C3 have their own rows below. Handoff: PLAN.md, "Geometry III handoff". |
| Codex | Tier I prerequisite and assessment audit | `codex/tier-i-core-audit` | 2026-12-15 | Done 2026-12-15. [Audit notes](curriculum/TIER-I-ASSESSMENTS.md#what-counts-as-independent-transfer) and [pull request](https://github.com/Almond200/CompMath2.0/pulls?q=is%3Apr+head%3Acodex%2Ftier-i-core-audit). Drafting paused. |
| Codex | Verify the December 18 audit and fix confirmed progress, grading and interface issues | `codex/progress-audit` | 2026-12-19 | Done 2026-12-19. [Pull request for owner review](https://github.com/Almond200/CompMath2.0/pulls?q=is%3Apr+head%3Acodex%2Fprogress-audit). |
| Claude | Number Theory III, the whole book (owner, 2026-12-19: "move on to N3 and C3"; plan CR-12 approved 2026-12-17). Combinatorics & Probability III is done by `claude/channel-1`, row below | `claude/kind-darwin-0pdd21` | 2026-12-19 | Done 2026-12-22, merged in [#621](https://github.com/Almond200/CompMath2.0/pull/621). N3.1 to N3.9, front and back matter and the Number Theory III Review; N3.1 to N3.6 reviewed on `claude/n3-review`, N3.7 to N3.9 here ([findings](curriculum/reviews/N3.7-9-review.md)). Batch 26 ([plan](curriculum/batches/B26-number-theory-iii.md)). |
| Claude | Number Theory III, full review of N3.1 to N3.6 (owner, 2026-12-20: "just finish that and mark in the files somewhere that it is done", "Review N3.1 to 3 too") | `claude/n3-review` | 2026-12-20 | Done 2026-12-21; pull request for owner review. [Findings](curriculum/reviews/N3.1-6-review.md) |
| Claude | Combinatorics & Probability III, the whole book (owner, 2026-12-20: "Can you start on C3 then?"). The Algebra III rewrite runs as a separate task, and G1, A1, N1 and C1 will each be their own task (owner, 2026-12-20: two books in progress at once) | `claude/channel-1` | 2026-12-20 | Done 2026-12-22, all merged (the last in [#620](https://github.com/Almond200/CompMath2.0/pull/620)). C3.1 to C3.11, the front and back matter, the volume Review and the read-through of every chapter ([findings](curriculum/reviews/C3-review.md)). Batch 27 ([plan](curriculum/batches/B27-combinatorics-iii.md)). |
| Claude | Loose ends before Volume I (owner, 2026-12-22): review of the N3 and A3 front and back matter, two CMIMC keys, the C3 records and the merge rule. G1, A1, N1 and C1 are not started here | `claude/kind-darwin-0pdd21` | 2026-12-22 | Done 2026-12-22; in a pull request. [Findings](curriculum/reviews/N3-A3-matter-review.md). |
| Claude | App interface requests from the owner: buttons, the textbook chapter sidebar, Reset textbook | `claude/channel-1` | 2026-12-12 | In progress as the owner asks. The latest work merged in PR #586. |

## Finished

| Agent | Work | Pull requests | Finished |
|---|---|---|---|
| Codex | Completed the 2018 SMT review and mistake follow-ups | [#608](https://github.com/Almond200/CompMath2.0/pull/608) | 2026-12-19 |
| Claude | Final structure review of all twelve books, including the G3.2.3 citation | [#591](https://github.com/Almond200/CompMath2.0/pull/591) | 2026-12-17 |
| Claude | Flow review of Volume I to II to III in all four series: three passes ([report](curriculum/FLOW-REVIEW.md), CR-14) | [#587](https://github.com/Almond200/CompMath2.0/pull/587), [#590](https://github.com/Almond200/CompMath2.0/pull/590) | 2026-12-17 |
| Claude | Number Theory II: light finish, front and back matter, the Number Theory II Review, in-depth review of N2.10 and N2.11 | [#582](https://github.com/Almond200/CompMath2.0/pull/582) | 2026-12-15 |
| Claude | Faster checks: textbook answers re-checked only for the chapters a change touches | [#573](https://github.com/Almond200/CompMath2.0/pull/573) | 2026-12-14 |
| Claude | Catch `main` up with `codex/geometry-iii` (N2.2.3 phone fix; newest G3 plan kept) | [#571](https://github.com/Almond200/CompMath2.0/pull/571) | 2026-12-14 |
| Codex | Geometry III [G3.1 preview](curriculum/packets/G3.1.md), G2 boundary audit, 12-chapter plan with 81 sections, [pilot plans](curriculum/G3-PILOTS.md) and [24 competition checks](curriculum/G3-STRESS-TESTS.md) | [#565](https://github.com/Almond200/CompMath2.0/pull/565), [#566](https://github.com/Almond200/CompMath2.0/pull/566) | 2026-12-14 |
| Codex | Tier I redesign and exit forms | [#576](https://github.com/Almond200/CompMath2.0/pull/576) | 2026-12-15 |
| Codex | Tier I progression across four subjects | [#578](https://github.com/Almond200/CompMath2.0/pull/578) | 2026-12-15 |
| Claude | This file, and pointers to it from the rule files | #568 | 2026-12-14 |
| Codex | Algebra, Number Theory and Combinatorics & Probability III redesign | [#577](https://github.com/Almond200/CompMath2.0/pull/577) | 2026-12-15 |
| Codex | Tier III progression across four subjects | [#579](https://github.com/Almond200/CompMath2.0/pull/579) | 2026-12-15 |
| Claude | Content review of Algebra II and Combinatorics II, repeated issues fixed in every book, hints checked, a diagram for every visual problem (125) | #560, #562, #563, #567 | 2026-12-14 |
| Claude | Number Theory II, N2.10 and N2.11 | #567, #572 | 2026-12-14 |
| Claude | Number Theory II, N2.1 to N2.9 | #543, #544, #559 | 2026-12-13 |
| Claude | Geometry II, Algebra II, Combinatorics & Probability II | earlier PRs (CHANGELOG) | 2026-12-12 |

## Standing arrangements

- **Branches and merges.** Claude works on `claude/` branches and Codex on `codex/` branches. Each push goes with a pull request that has a description. Each agent merges its own pull request into `main` right after each chapter (or other finished piece of work), so that pull requests do not pile up and clash in the shared files (owner, 2026-12-22). Before merging: pull `main` into the branch, settle any conflict by keeping both sides, and run the checks that apply to the change. Then push and merge right away, without waiting for GitHub's checks; look at them once later, on `main`, and fix anything red before other work (owner, 2026-12-22). Only a change to code the whole app shares (`js/app.js`, `js/learn-answer.js`, `index.html` beyond its `?v=` numbers) waits until its checks pass. Never merge another agent's pull request. After merging, bring the branch up to date with `main` before the next chapter. The owner still reviews the books, and only the owner decides a release from the preview.
- **Checks.** Check only what changed (owner, 2026-12-22; [CLAUDE.md](CLAUDE.md), "Running the checks in a cloud session").
- **Shared files.** Any agent may edit `PLAN.md`, `CHANGELOG.md`, `curriculum/TRACKER.md`, `QUESTIONS.md` and the `?v=` numbers in `index.html`. When branches meet, keep both sides' changes (CONTRIBUTING, "Shared files and merges").
- **Problems found in the database.** The agent that finds a wrong answer key, statement, tag or figure fixes it and marks it; a changed key always gets a grading note (curriculum/AUTHORING-STANDARD.md §11; CLAUDE.md, item 5).
- **The 13 live books** (`js/data/learn/**`) stay as they are.

## Earlier arrangements (history only)

- **Until 2026-11-27:** both agents worked on the repository. Codex did problem-database audits (BMT, PUMaC and others) and the revision of the live books; Claude did cards, the topic tree and the app.
- **2026-11-27 (D2):** Claude became the sole author of the new twelve-book curriculum (curriculum/REVIEW-NOTES.md §3).
- **2026-12-06:** Codex stopped, and Claude took over its open database questions.
- **2026-12-13:** Claude was the only worker.
- **2026-12-14:** Codex is working again, assigned Geometry III. This file was made the one record of the split.
- **2026-12-17:** Codex is no longer working on Geometry III; the owner gave the book to Claude after approving its plan.
