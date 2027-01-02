# Who does what: Claude and Codex

This is the one place that records which agent is doing which work (owner, 2026-12-14). Every other file points here. Don't describe the split anywhere else; if another file disagrees with this one, this file is right and the other file needs fixing.

## The rule for every agent

Every agent, Claude or Codex, keeps this file current (CLAUDE.md, rule 5):

1. **Before you start** a piece of work, read this file. Don't take work that another agent has In progress unless the owner hands it to you. Then add a row under "Current work" with the agent, the work, the branch, the start date and the status In progress.
2. **While you work**, change the row when the status changes: a pull request opened, waiting on the owner, or stopped.
3. **When you finish or stop**, set the row to Done or Stopped with the date and the pull request, and move it under "Finished" once the pull request is merged.
4. **Before you push**, fetch `main` and check for the other agent's newest changes so there are no conflicts (CONTRIBUTING, "Shared files and merges").

Edit this file on your own branch, in the same commit as the work it describes, so the row reaches `main` with the work. Keep each row to one line.

## Current work

| Agent | Work | Branch | Started | Status |
|---|---|---|---|---|
| Claude | The textbook Calculus, all nine chapters, with 12 HMMT Calculus questions (PLAN.md, "Asked for") | `claude/project-thread-vki6we` | 2027-01-02 | In progress |

What is open but not being worked on is in [PLAN.md](PLAN.md), "What is left".

## Finished

This month's work. Earlier work, and the earlier arrangements between Claude and Codex, are in [WHO-DID-WHAT.md](docs/history/WHO-DID-WHAT.md); when a month ends, its rows move there.

| Agent | Work | Pull requests | Finished |
|---|---|---|---|
| Claude | Calculus techniques for contest problems: the audit, seven cards (P92 to P98), six improved cards, 70 problems, and a list of 24 cards | [#1141](https://github.com/Almond200/CompMath2.0/pull/1141), CHANGELOG | 2027-01-02 |
| Claude | Second technical audit: the cards' tools, Safari's and Firefox's engines, printing, larger text and every calculation ([the record](docs/history/audits/app.md)) | [#1139](https://github.com/Almond200/CompMath2.0/pull/1139), CHANGELOG | 2027-01-02 |
| Claude | All 14 suggestions of the polish audit: app changes, missing key forms, two new cards (P90, P91), two merges, searches | CHANGELOG | 2027-01-02 |
| Claude | Technical audit of the app: bugs found, confirmed and repaired, with 1,450 key ideas that stated no idea ([the record](docs/history/audits/app.md)) | [#1134](https://github.com/Almond200/CompMath2.0/pull/1134), CHANGELOG | 2027-01-02 |
| Claude | Odd ratings, the missing 2026 papers (none posted), and Mark your mistake and key ideas for all 4,059 AMC and AIME problems (PLAN.md, "Asked for") | CHANGELOG | 2027-01-02 |
| Claude | Key ideas written as questions, reworded: all 2,064 (PLAN.md, "Asked for", job 4) | CHANGELOG | 2027-01-02 |
| Claude | A second solution for 2015 AIME I #12, by swapping the order of summation | CHANGELOG | 2027-01-02 |
| Claude | Whole contests moved on the rating scale: AMC and AIME, then 17 others with evidence; the guide, the books' bands and practice order, and Arena's minutes after them (PLAN.md, "The ratings") | [#1081](https://github.com/Almond200/CompMath2.0/pull/1081), [#1082](https://github.com/Almond200/CompMath2.0/pull/1082) | 2027-01-02 |
| Claude | Ratings from published results, every contest that has them: PUMaC, AMC, Pascal, Cayley, Fermat, SMT 2012 (PLAN.md, "The ratings") | CHANGELOG | 2027-01-02 |
| Claude | PUMaC Division A, 2016 to 2018, rated from the official solve counts (PLAN.md, "The ratings") | CHANGELOG | 2027-01-01 |
| Claude | 14 corrected problems from BmMT, MBMT, Lehigh and UMD compared with the official papers; two MBMT solutions still to read | CHANGELOG | 2027-01-01 |
| Claude | The status files checked against the app: PLAN, README, this file, the changelog, the audits and the curriculum's page | CHANGELOG | 2027-01-01 |
| Claude | One test of judging ratings blind; it failed, so no rating changed. The rule and the notes to go on from (PLAN.md, "The ratings") are updated | [#1073](https://github.com/Almond200/CompMath2.0/pull/1073) | 2027-01-01 |
| Claude | Solutions, first part: HMMT, BMT, AHSME, Duke, CMIMC, CHMMC, MMATHS, Girls in Math at Yale, ARML, BmMT, MBMT, Calgary Junior, Lehigh, UMD, Math Prize for Girls and UKMT Senior | CHANGELOG | 2027-01-01 |
| Claude | Solutions, second part: PUMaC, SMT, Pascal, Cayley, Fermat, Utah, Columbus State, the AMC and AIME review, MATHCOUNTS, UKMT Junior and Intermediate | 918 to 1068 | 2027-01-01 |
| Claude | The key idea always shows at the top of Next steps | CHANGELOG | 2027-01-01 |

## Standing arrangements

They are in [CLAUDE.md](CLAUDE.md): branches, shared files and who writes the textbooks in "Branches and shared files"; pull requests, merging and the checks in "Publish a change"; problems found in the database in "Problems and answers"; a new book in "Textbooks". When a branch meets `main`, CONTRIBUTING, "Shared files and merges", says how to settle a conflict.
