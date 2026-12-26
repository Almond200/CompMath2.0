# Competition Math Reference: status and plan

**A new chat starts here.** Read "Current state", then "What is left". This file says what is open and in what order, and nothing else:
- the rules, and which file holds which: `CLAUDE.md`, "Where a rule is kept";
- what changed and when: [the project changelog](CHANGELOG.md);
- approvals waiting on the owner: `QUESTIONS.md`;
- what each textbook, chapter and section contains: `curriculum/README.md`;
- the topic tree and its rules: `TOPIC-TREE.md`;
- finished work, with the procedures it used: [PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md). There is no need to read it first.

How and when to update this file is in [CLAUDE.md](CLAUDE.md), "Start, and hand over". A finished entry moves to `docs/history/PLAN-HISTORY.md`, so that this file stays about two pages.

## Current state (updated 2026-12-26)

**Start here.** The app is complete in its main parts, and everything on `main` is live:
- **The cards** are all written, on the template of their kind, with proofs read and completed. No card rewriting is planned (CONVENTIONS, opening).
- **The twelve textbooks** are written, audited, approved by the owner (Volumes I and III "for now", 2026-12-23) and live as the Learn section since 2026-12-23. The figure pass is finished (2026-12-25): the visual problems, Checkpoints and Examples have diagrams; what is left without one was judged from its text, so a stray one may turn up, and how to draw it is in [the guide](tools/curriculum/figures/pass/README.md). The thirteen old ones are in [archive/old-textbooks/](archive/old-textbooks/README.md), not loaded or linked.
- **The problems** are filed in the topic tree, rated and, except for a few, keyed. Special:Statistics in the app has the current counts.
- **Practice, Arena, the search** and the rest of the app work; the reviews of the interface, the code and the content of December 2026 are done.

**New on Learn:** 16 Quizzes (388 questions) and 12 Flashcard packs (192 cards), asked for by the owner on 2026-12-26 (CONVENTIONS §16, "Quizzes and Flashcards"; CHANGELOG). The round that made them quick is finished: quizzes for instant recall, flashcards for formulas, drawings where they help, one size for every card. The owner has not called them final; start nothing more on them, new sets included, until asked.

**Clear instructions (2026-12-26):** every point of the instructions audit is fixed (CHANGELOG, "Clearer words across the app"); CONVENTIONS §16, "One name for each thing", has the names to use.

**Running:** nothing here. Other chats' work is in WHO-DOES-WHAT.md. The four repairs from the student walk-through of 2026-12-26 are done, and so are the tests of what it left out, with three repairs (CHANGELOG); only Safari itself is still untried.

The technical, learning and cleanup audit of 2026-12-26 is worked through ([PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md)). Its small remaining points are done too (pull requests #825 to #831, in CHANGELOG): practice for the thin sections, a worked example for A2.1.7, the corrected key of 2018 CMIMC Computer Science #8, a card for Landau's Theorem, and the full width of search, tag pages and Settings. Then every guide was read against the others and against the app, and corrected (CHANGELOG, "Every guide read in full"). The owner decided the choices from the scan of the textbooks on 2026-12-26: every section stays as it is.

A third set of audits by the friend is worked through too (2026-12-26; [AUDITS.md](docs/history/audits/app.md#third-set-of-audits-by-the-owners-friend-2026-12-26)): answer checking in the textbooks, Arena restore, links to an exercise, 11 repeated questions linked, and repairs to the tools.

The friend's final set is worked through as well (2026-12-26; [AUDITS.md](docs/history/audits/app.md#final-set-of-audits-by-the-owners-friend-2026-12-26)): exact answers in the textbooks, importing practice sets, failed saves, the starting level of recommended sets and scores that wait for a self-check.

Its update of the same day is done too ([AUDITS.md](docs/history/audits/app.md#update-of-the-final-audits-by-the-owners-friend-2026-12-26)): degrees inside sin, cos and tan in the textbooks, and review tasks that stay with their own problem.

Finished before it, 2026-12-26: the friend's follow-up audit ([AUDITS.md](docs/history/audits/app.md#follow-up-audit-by-the-owners-friend-2026-12-26)), and before it brief solutions with the full treatment for all 232 problems that had neither a solution of ours nor a linked one ([PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md)).

## What is left

### Asked for

Nothing at the moment.

The 2026 papers not posted anywhere on 2026-12-25: PUMaC, SMT, Calgary Junior and MATHCOUNTS National; the 2026 BMT, BmMT and MMATHS have no official solutions yet.

### Long term, when the owner asks

1. **Brief solutions for the rest of the archive.** AMC 8, AMC 10, AMC 12 and AIME are complete; about 14,300 problems, mostly of the other contests and the AHSME, have an answer key and no brief solution (2026-12-25). Full written solutions are deferred (owner, 2026-10-16).
2. **The problem diagnostics** (re-solving problems and writing Mark your mistake follow-ups), paused at 840 reviewed problems (PR #515; with those done since for other reasons, the register has 1,068 on 2026-12-26) ([checkpoint](AUDITS.md#problem-diagnostics-through-pr-515)).

### Not wanted (owner)

A proof-writing book (2026-12-24); a study history page and links for sharing lists, since Finished sets, Arena's contest history and a list's Export already do the job (2026-12-25); separate screen reader descriptions for the figures in contest statements (2026-12-25); proof-based contests, rankings and accounts; a chapter on limits, continuity and convergence (planned as A2.22; 2026-12-25; what else the books leave out is in [WRITE-LATER.md](curriculum/history/WRITE-LATER.md)).

**On hold indefinitely:** the experimental Formula Web stays in Settings → Experimental and is not developed further (owner, 2026-12-25; [LQ9](docs/history/QUESTIONS-SETTLED.md)). The other three experimental pages, Topic tree, Quiz and Flashcards, were removed on 2026-12-26 at the owner's request; Learn has its own Quizzes and Flashcards.

## The model

The owner's blueprint, "Learn + Practice for Competition Math Reference": **Reference** (the cards) stores the mathematics, **Learn** organizes how a student acquires it, and **Practice** is for solving problems on your own.

## Where things are

- Project: the current repository checkout, on the branch the session names.
- Code and data: a static JS site with `js/app.js` and the area files beside it (README.md lists them), `css/styles.css`, data in `js/data/`, write-ups in `js/data/details/`, and the gates in `tools/` (`./tools/gates.sh` runs them; the list is in `CHECKS.md`).
- The app's addresses: https://almond200.github.io/CompMath2.0/ (repo `Almond200/CompMath2.0`) and https://competition-math-reference.vercel.app/.
- Helpers: `tools/add-cards.py`, `tools/add-to-list.py`, `tools/add-tag.js`, `tools/bump-versions.py --changed`, `tools/check-pages.js`, `tools/practice-scan.js`, `tools/show.js` (README, Structure).
- The textbooks: the specification, tracker, batch plans and packets in `curriculum/` (start at `curriculum/README.md`); the books' data in `js/data/curriculum/` (chapter files, `matter.js`, `review.js`, figures); the app's code for them, `js/textbooks.js`; the curriculum tools in `tools/curriculum/` (checks, figure scripts, verification scripts).
- LIVE's concept tags are in `tools/live-cache/`. Use them as hints only.
