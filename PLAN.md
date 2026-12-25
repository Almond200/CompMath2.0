# Competition Math Reference: status and plan

**A new chat starts here.** Read "Current state", then "What is left". This file says what is open and in what order, and nothing else:
- how things are done: `CONVENTIONS.md` (§13 holds the rules that used to live here);
- what changed and when: [the project changelog](CHANGELOG.md);
- approvals waiting on the owner: `QUESTIONS.md`;
- what each textbook, chapter and section contains: `curriculum/README.md`;
- the topic tree and its rules: `TOPIC-TREE.md`;
- finished work, with the procedures it used: [PLAN-HISTORY.md](PLAN-HISTORY.md). There is no need to read it first.

**The handoff rule.** After every major change, every finished step, and the start of every new step: update "Current state", add an entry to `CHANGELOG.md`, commit and push. A finished entry moves to `PLAN-HISTORY.md`, so that this file stays about two pages.

## Current state (updated 2026-12-25)

**Start here.** The app is complete in its main parts, and everything on `main` is live:
- **The cards** are all written, on the template of their kind, with proofs read and completed. No card rewriting is planned (CONVENTIONS, opening).
- **The twelve textbooks** are written, audited, approved by the owner (Volumes I and III "for now", 2026-12-23) and live as the Learn section since 2026-12-23. The thirteen old ones are in [archive/old-textbooks/](archive/old-textbooks/README.md), not loaded or linked.
- **The problems** are filed in the topic tree, rated and, except for a few, keyed. Special:Statistics in the app has the current counts.
- **Practice, Arena, the search** and the rest of the app work; the reviews of the interface, the code and the content of December 2026 are done.

**Running:** the figure pass, second round (item 1 below).

*How to work:* start no work the owner has not asked for, and never resume after a usage limit unless the owner says so (CLAUDE.md, Standing preferences). Write and edit textbook pages to AUTHORING-STANDARD (§16 for house style). Push, open a pull request with a description, merge it yourself without running the test suites, and look at GitHub's checks now and then.

## What is left

### Asked for

1. **The figure pass.** A diagram for every visual problem, Checkpoint and Example of the textbooks. The first round covered all of Geometry I, II and III and about 240 visual problems of the other books. The second round (since 2026-12-25) does what it missed, by a rough estimate 150 to 200 items: G2.2 to G2.6 and G1 are done; next G3, A1.5, A1.6, A2.6, A2.21, C1.7, C1.8, C2.11 and C3.7, then N2 and N3. `node tools/curriculum/figures/pass/nofig.cjs <chapter>` lists the items without one, and [the guide](tools/curriculum/figures/pass/README.md) says how to draw them.

2. **Use the app as a student would** (owner, 2026-12-25), after the figure pass. Follow real study paths between Learn, the cards and Practice, on a computer and a phone, and mend what gets in the way.
3. **The 2026 papers** (owner, 2026-12-25), after that: check the problems of the papers that are in the app, and add the contests that have been posted since (`tools/add-problems.py`). Still missing on 2026-12-25: PUMaC and SMT 2026; the ten 2026 Math Prize for Girls filings are to be checked again when the official solutions appear.

After these three, stop and explain the small study features (6) to the owner.

### Long term, when the owner asks

4. **Brief solutions for the rest of the archive.** AMC 8, AMC 10, AMC 12 and AIME are complete; about 14,300 problems, mostly of the other contests and the AHSME, have an answer key and no brief solution (2026-12-25). Full written solutions are deferred (owner, 2026-10-16).
5. **The problem diagnostics** (re-solving problems and writing Mark your mistake follow-ups), paused at 840 reviewed problems ([checkpoint](AUDITS.md#problem-diagnostics-through-pr-515)).
6. **Small study features,** such as a study history or sharing lists.

### Not wanted (owner)

A proof-writing book (2026-12-24); separate screen reader descriptions for the figures in contest statements (2026-12-25); proof-based contests, rankings and accounts; a chapter on limits, continuity and convergence (planned as A2.22; 2026-12-25; what else the books leave out is in [curriculum/WRITE-LATER.md](curriculum/WRITE-LATER.md)).

**On hold indefinitely:** Flashcards, Quiz and Formula Web stay in Settings → Experimental and are not developed further, since the app is not about memorizing formulas (owner, 2026-12-25; `QUESTIONS.md`, LQ9).

## Limits every step keeps

The model (the owner's blueprint, "Learn + Practice for Competition Math Reference"): **Reference** (the cards) stores the mathematics, **Learn** organizes how a student acquires it, and **Practice** is for solving problems on your own.

- No separate problem search page or box, no general in-app find, no hints, no level filter. The exceptions, all asked for: a few problems found by their text inside the main search (2026-12-24), the search inside a book, and hints on the textbooks' hard problems (2026-11-29; `curriculum/AUTHORING-STANDARD.md` §14).
- One fact, one home: the cards stay the compact statement of each fact. A lesson may define, derive and prove what a coherent explanation needs, links the card, and never copies its text.
- Every number is checked by computation.
- A lesson problem is chosen because its written route uses what the lesson teaches, never because of tags alone or LIVE's concepts.

## Where things are

- Project: the current repository checkout, on the branch the session names.
- Code and data: a static JS site with `js/app.js` and the area files beside it (README.md lists them), `css/styles.css`, data in `js/data/`, write-ups in `js/data/details/`, and the gates in `tools/` (`./tools/gates.sh` runs them; the list is in `CLAUDE.md`).
- The app's addresses: https://almond200.github.io/CompMath2.0/ (repo `Almond200/CompMath2.0`) and https://competition-math-reference.vercel.app/.
- Helpers: `tools/add-cards.py`, `tools/add-to-list.py`, `tools/add-tag.js`, `tools/bump-versions.py --changed`, `tools/check-pages.js`, `tools/practice-scan.js`, `tools/show.js` (README, Structure).
- The textbooks: the specification, tracker, batch plans and packets in `curriculum/` (start at `curriculum/README.md`); the books' data in `js/data/curriculum/` (chapter files, `matter.js`, `review.js`, figures); the app's code for them, `js/textbooks.js`; the curriculum tools in `tools/curriculum/` (checks, figure scripts, verification scripts).
- LIVE's concept tags are in `tools/live-cache/`. Use them as hints only.
- Plain writing goes ahead without asking. The owner is asked only about new cards, judgment calls in `QUESTIONS.md`, and real choices.
