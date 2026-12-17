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
| Codex | Tier III prerequisite and assessment audit | `codex/tier-iii-core-audit` | 2026-12-15 | Done 2026-12-15. [Audit notes](curriculum/PROGRESSION.md#second-review-of-the-required-lessons) and [pull request](https://github.com/Almond200/CompMath2.0/pulls?q=is%3Apr+head%3Acodex%2Ftier-iii-core-audit). Drafting paused. |
| Codex | Geometry III from G3.2 onward, including figures, verification and the volume review | No active drafting branch | 2026-12-14 | Waiting for owner review of the [revised plan](curriculum/G3-ARCHITECTURE.md). After approval, start from current `main` and compare the [archived six-section draft](https://github.com/Almond200/CompMath2.0/blob/archive/g3-2-pre-revision/js/data/curriculum/geometry-3/g3.02.js) with the seven-section specification. |
| Codex | Tier I prerequisite and assessment audit | `codex/tier-i-core-audit` | 2026-12-15 | Done 2026-12-15. [Audit notes](curriculum/TIER-I-ASSESSMENTS.md#what-counts-as-independent-transfer) and [pull request](https://github.com/Almond200/CompMath2.0/pulls?q=is%3Apr+head%3Acodex%2Ftier-i-core-audit). Drafting paused. |
| Claude | Flow review of Volume I to II to III in all four series, with edits, a second, stress-tested pass and a third pass after Codex's CR-15 and CR-16 ([report](curriculum/FLOW-REVIEW.md), CR-14). Geometry III only gets proposals, since Codex owns it | `claude/channel-1` | 2026-12-17 | First two passes merged (pull request 587). Third pass in a new pull request, waiting on the owner. One Geometry III proposal (G3.2.3) is for Codex. |
| Claude | Number Theory II: a light finish of the whole volume (checks, wrong keys, hints, formatting), its front and back matter and the Number Theory II Review (owner, 2026-12-14), then an in-depth review of N2.10 and N2.11 | `claude/channel-1` | 2026-12-13 | Done: finish, front and back matter, review set and the in-depth review of N2.10 and N2.11, in [#582](https://github.com/Almond200/CompMath2.0/pull/582), waiting on the owner. No second look at N2.1 to N2.9 for now (owner, 2026-12-15). |
| Claude | App interface requests from the owner: buttons, the textbook chapter sidebar, Reset textbook | `claude/channel-1` | 2026-12-12 | In progress as the owner asks. The latest work merged in PR #567. |
| Claude | Faster checks: re-check textbook answers only for the chapters a change touches, in parallel; full run on every push to `main` | `claude/faster-checks` | 2026-12-14 | Pull request open, waiting on the owner. |
| Claude | Catch `main` up with `codex/geometry-iii`: carry over its N2.2.3 phone fix. Its Dec 13 G3.2 draft is not merged, because the owner keeps only the newest G3 plan (owner, 2026-12-14) | `claude/g3-catch-up` | 2026-12-14 | Pull request open, waiting on the owner. |

## Finished

| Agent | Work | Pull requests | Finished |
|---|---|---|---|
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

- **Branches and merges.** Claude works on `claude/` branches and Codex on `codex/` branches. Only the owner merges into `main`. Each push goes with a pull request that has a description.
- **Shared files.** Any agent may edit `PLAN.md`, `CHANGELOG.md`, `curriculum/TRACKER.md`, `QUESTIONS.md` and the `?v=` numbers in `index.html`. When branches meet, keep both sides' changes (CONTRIBUTING, "Shared files and merges").
- **Problems found in the database.** The agent that finds a wrong answer key, statement, tag or figure fixes it and marks it; a changed key always gets a grading note (curriculum/AUTHORING-STANDARD.md §11; CLAUDE.md, item 5).
- **The 13 live books** (`js/data/learn/**`) stay as they are.

## Earlier arrangements (history only)

- **Until 2026-11-27:** both agents worked on the repository. Codex did problem-database audits (BMT, PUMaC and others) and the revision of the live books; Claude did cards, the topic tree and the app.
- **2026-11-27 (D2):** Claude became the sole author of the new twelve-book curriculum (curriculum/REVIEW-NOTES.md §3).
- **2026-12-06:** Codex stopped, and Claude took over its open database questions.
- **2026-12-13:** Claude was the only worker.
- **2026-12-14:** Codex is working again, assigned Geometry III. This file was made the one record of the split.
