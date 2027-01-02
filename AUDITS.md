# Audits and reviews

What has been checked, and what was found. This page lists the records, and keeps the one checkpoint that later work starts from:

| File | What it holds |
|---|---|
| [The topic tree](docs/history/audits/topic-tree.md) | Every tree decision, repair and accuracy review, and the counts behind them. How it was first built, with the retired nodes, is in [a file of its own](docs/history/audits/topic-tree-building.md). |
| [The app](docs/history/audits/app.md) | Interface, accessibility and Arena reviews, and the audits of the whole app. |
| [The textbooks](docs/history/audits/textbooks.md) | Reviews of chapters, and the limits of the check on typed expressions. |
| [Cards, tiers and ratings](docs/history/audits/cards-and-ratings.md) | The reviews of tiers, importance, methods and difficulty. |
| [The problem diagnostics](docs/history/audits/diagnostics.md) | The problems reviewed up to December 2026, with their keys, ratings and grading decisions. |
| [Contest problems](docs/history/audits/problems.md) | The audits of each contest's papers, answer keys, statements and figures. |

A new audit goes in the file of its subject, under a heading with its date.

## Problem diagnostics through PR #515

**Paused.** The diagnostics went back over older problems: each was solved again, and got a Mark your mistake follow-up and an entry in the [register](tools/data/diagnostic-reviews.json). They stopped at pull request #515 (2026-12-04) and start again only when the owner asks (CLAUDE.md, "Problems and answers"). A problem that is added or edited is reviewed and registered as usual.

- **What is left of them** (counted 2027-01-01): about 4,670 problems of the AMC 8, AJHSME, AMC 10, AMC 12 and AIME have no follow-up. Every other problem that isn't voided has one, most of them from the work on the brief solutions, which ended on 2027-01-01.
- **The register** has about 13,900 entries, one for each problem together with its copies. An entry with `steps` says which steps were done. About 750 entries are from before 2026-12-27 and have no `steps`; what those show is in CONVENTIONS §11, "Finishing a problem".
- **The problems reviewed up to PR #515,** with their keys, ratings and the grading decisions, are in [the record of the diagnostics](docs/history/audits/diagnostics.md).
