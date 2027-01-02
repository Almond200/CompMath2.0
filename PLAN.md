# Competition Math Reference: status and plan

**A new chat starts here.** Read "Current state", then "What is left". This file says what is open and in what order, and nothing else:
- the rules, and which file holds which: `CLAUDE.md`, "Where a rule is kept";
- what changed and when: [the project changelog](CHANGELOG.md);
- approvals waiting on the owner: `QUESTIONS.md`;
- what each textbook, chapter and section contains: `curriculum/README.md`;
- the topic tree and its rules: `TOPIC-TREE.md`;
- finished work, with the procedures it used: [PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md). There is no need to read it first.

How and when to update this file is in [CLAUDE.md](CLAUDE.md), "Start, and hand over". A finished entry moves to `docs/history/PLAN-HISTORY.md`, so that this file stays about two pages.

## Current state (updated 2026-12-27)

**Start here.** The app is complete in its main parts, and everything on `main` is live:
- **The cards** are all written, on the template of their kind, with proofs read and completed. No card rewriting is planned (CONVENTIONS, opening).
- **The twelve textbooks** are written, audited, approved by the owner (Volumes I and III "for now", 2026-12-23) and live as the Learn section since 2026-12-23. The figure pass is finished (2026-12-25): the visual problems, Checkpoints and Examples have diagrams; what is left without one was judged from its text, so a stray one may turn up, and how to draw it is in [the guide](tools/curriculum/figures/pass/README.md). The thirteen old ones are in [archive/old-textbooks/](archive/old-textbooks/README.md), not loaded or linked.
- **The problems** are filed in the topic tree, rated and, except for a few, keyed. Special:Statistics in the app has the current counts.
- **Practice, Arena, the search** and the rest of the app work; the reviews of the interface, the code and the content of December 2026 are done.

**New on Learn:** 16 Quizzes (388 questions) and 12 Flashcard packs (192 cards), asked for by the owner on 2026-12-26 (CONVENTIONS §16, "Quizzes and Flashcards"; CHANGELOG). The round that made them quick is finished: quizzes for instant recall, flashcards for formulas, drawings where they help, one size for every card. They are final (owner, 2026-12-26); start nothing more on them, new sets included, unless asked.

**Clear instructions (2026-12-26):** every point of the instructions audit is fixed (CHANGELOG, "Clearer words across the app"); CONVENTIONS §16, "One name for each thing", has the names to use.

**The brief solutions: in progress in two chats since 2026-12-27.** WHO-DOES-WHAT.md says which contests each chat has. The owner lets this one job go on by itself after a usage limit. What is done and what comes next is under "Asked for" below. The order the owner approved the same day:
1. Every problem with no solution anywhere gets one, with everything in the table of CONVENTIONS §11, "Finishing a problem", except new ratings.
2. When all of step 1 is done: the other problems. A problem solved only in a textbook gets a brief solution on its own page, and missing steps are filled in. Wrong solutions are repaired. AMC and AIME solutions that are too brief to follow, or badly laid out, are explained further or rewritten.
3. At the end, the contests that are only linked (MATHCOUNTS, UKMT, Math Prize for Girls): our own solutions from the linked papers, without copying the question. Papers that can't be opened are skipped and listed.

No rating changes: ratings that look odd are only listed for the owner. Other chats' work is in WHO-DOES-WHAT.md. Only Safari itself is still untried.

**Finished audits:** every audit and review of December 2026 is worked through, the friend's latest included, and nothing from them is open. What each found and what was done is in [PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md#the-audits-of-december-26-as-recorded-in-the-plan-2026-12-26). The owner's decision on the scan of the textbooks stands: every section stays as it is (2026-12-26).

## What is left

### Asked for, in progress (2026-12-27)

**Brief solutions for the problems with none anywhere** (owner, 2026-12-26). 7,549 problems had none on their page or in a textbook lesson, not counting voided ones. The owner's order: HMMT, PUMaC, SMT and BMT, then the rest of the AHSME; the other contests after that. Each gets everything in the table of CONVENTIONS §11, "Finishing a problem" (`tools/add-problems.py --finish`). The problems below have their solution, follow-up and register entry. PUMaC is finished by the table; the other contests in the list still miss some steps.

What is next, in the owner's order:
1. *Problems with no solution anywhere:* done (2026-12-27).
2. *The other problems:* done (2026-12-30), in two chats. Every problem that was solved only in a textbook has a solution on its own page. Who did what:
   - `claude/solutions-a`: HMMT, BMT, AHSME, CMIMC, CHMMC, MMATHS, Girls in Math at Yale, Duke, ARML, BmMT, MBMT, Calgary Junior, Lehigh, UMD.
   - `claude/solutions-b`: first every AMC 8, AMC 10, AMC 12 (from 2000) and AIME solution read again (AMC 8, AMC 10, AMC 12 and AIME are done), then PUMaC, SMT, Pascal, Cayley, Fermat, Utah and Columbus State.
3. *The contests that are only linked:* done (2027-01-01). Our own solutions, written from the linked papers: MATHCOUNTS (460), Math Prize for Girls (340) and UKMT (725: Junior 100, Intermediate 300, Senior 325). The papers were read in the browser, because the work computer's network settings block both sites. Every problem in the app that isn't voided now has a solution on its own page. No rating work starts until the owner says so.

**Then the problems solved only in a textbook** (started 2026-12-28; 6,409 of them): each gets a solution on its own page, taken from the textbook's own where that one is short and stands alone, plus the follow-up, a figure for geometry and the register entry. `claude/solutions-a` takes HMMT, BMT, AHSME, CMIMC, CHMMC, MMATHS, Girls in Math at Yale, Duke, ARML, BmMT, MBMT, Calgary Junior, Lehigh and UMD (3,784); `claude/solutions-b` takes PUMaC, SMT, Pascal, Cayley, Fermat, Utah and Columbus State, then the AMC and AIME review. Finished:
- HMMT February: all years, 1998 to 2026 (463 problems), 2026-12-28.
- HMMT November: all years, 2011 to 2026 (202 problems), 2026-12-28.
- BMT: all years, 2013 to 2025 (124 problems), 2026-12-28.
- AHSME: 1230 of 1,230 problems, from 1999 back to 1950.
- CMIMC: all 147 problems, 2016 to 2022, 2026-12-29.
- CHMMC: all 119 problems, 2010 to 2026, 2026-12-29.
- MMATHS and Girls in Math at Yale: all 121 problems, 2014 to 2026, 2026-12-29.
- Duke Math Meet: all 70 problems, 2007 to 2022, 2026-12-29.
- ARML and ARML Local: all 92 problems, 2009 to 2019, 2026-12-29.
- BmMT: all 116 problems, 2012 to 2025, 2026-12-29.
- MBMT: all 225 problems, 2016 to 2026, 2026-12-30.
- Calgary Junior: all 63 problems, 2004 to 2025, 2026-12-30.
- Lehigh 2021 to 2026: all 76 problems, 2021 to 2026, 2026-12-30.
- Lehigh 2017 to 2021: all 78 problems, 2026-12-30.
- Lehigh 2013 to 2017: all 87 problems, 2026-12-30.
- Lehigh 2009 to 2013: all 89 problems, 2026-12-30.
- Lehigh 2004 to 2009: all 97 problems, 2026-12-30.
- Lehigh 1999 to 2006: all 87 problems, 2026-12-30.
- UMD 2022 to 2026: all 73 problems, 2026-12-30.
- UMD 2016 to 2022: all 81 problems, 2026-12-30.
- UMD 2011 to 2016: all 77 problems, 2026-12-30.
- UMD 2006 to 2011: all 75 problems, 2026-12-30.
- UMD 1998 to 2006: all 108 problems, 2026-12-30.

Ratings that look way off are listed in [docs/ODD-RATINGS.md](docs/ODD-RATINGS.md), for the owner; none is changed.

Notes and drafts that are not in the repository are in the files of the owner's Claude project, in the folder `brief-solutions/`: `STATE.md` says what each one is (checked answers for PUMaC 2008 and 2009, coordinates for HMMT figures, the reasons why 92 AHSME problems need no figure, and the small tools). Solutions written so far:
- CMIMC: all 140 problems.
- CHMMC: all 128 problems (2010 to 2026).
- MMATHS: all 57 problems without one (2014 to 2025).
- Girls in Math at Yale: all 46 problems without one (2019 to 2026).
- ARML and ARML Local: all 68 problems without one (2009 to 2019).
- BmMT: all 159 problems without one (2012 to 2025). Six corrected answers (2012 Problem 7; 2014 Problems 11, 13, 18; 2017 Problems 2, 19) should still be compared with the official papers.
- MBMT: all 197 problems without one, 2016 to 2026 (254 with their copies in the other division). 2019 Upper Algebra 6 (answer), 2024 Upper Geometry 5 (answer) and 7 (statement) should still be compared with the official papers.
- Calgary Junior: all 126 problems without one (2004 to 2025), 2026-12-27.
- Lehigh: all 503 problems (1999 to 2026), 2026-12-27. 2006 Problem 34 and 2018 Problem 20 (answers) and 2019 Problem 31 (statement) should still be compared with the official papers.
- UMD Part I: all 284 problems (1998 to 2026), 2026-12-27. The statements of 2000 Problem 1 and 2001 Problem 6 should still be compared with the official papers.
- AHSME 1993 to 1999: 60 problems.
- PUMaC: 366 of 366 problems (2008 to 2025), finished by the table.
- MATHCOUNTS, our own solutions from the linked papers: done, 460 of 460 (Chapter and State 2026, National 2025, 2024, 2021, 2017, 2016, 2015, 2014 and 2012), 2026-12-31.
- UKMT, our own solutions from the linked papers: done, 725 of 725 (every Junior, Intermediate and Senior paper in the app), 2027-01-01.
- Math Prize for Girls, our own solutions from the linked papers: 340 of 340, 2026-12-31.
- Columbus State, solved only in a textbook: all 466 done, 2026-12-30.
- Utah State, solved only in a textbook: all 312 of 2009 to 2020, 2026-12-30.
- Fermat, solved only in a textbook: all 243 of 1998 to 2025, 2026-12-29.
- Cayley, solved only in a textbook: all 224 of 1998 to 2025, 2026-12-29.
- Pascal, solved only in a textbook: all 197 of 1998 to 2025, 2026-12-29.
- SMT, solved only in a textbook: all 213 of 2011 to 2025, 2026-12-29.
- PUMaC, solved only in a textbook: all of 2008 to 2025, 2026-12-29.
- Columbus State: 2002 to 2021, complete (501 problems), 2026-12-27.
- Utah State: all of it, 2009 to 2020 (419 problems), 2026-12-27.
- Fermat: all of it, 1998 to 2026 (360 problems, the shared ones came with Pascal and Cayley), 2026-12-27.
- Cayley: all of it, 1998 to 2026 (437 problems), 2026-12-27.
- Pascal: all 527 problems (1998 to 2026), done 2026-12-27.
- SMT: all 176 problems, 2026-12-27.
- HMMT: all 525 problems (February 1998 to 2026 and November 2011 to 2025).
- BMT: 83 of 83 problems (2013 to 2025).
- AHSME 1950 to 1992: all 519 problems, 2026-12-27.

The 2026 papers not posted anywhere on 2026-12-25: PUMaC, SMT, Calgary Junior and MATHCOUNTS National; the 2026 BMT, BmMT and MMATHS have no official solutions yet.

### Long term, when the owner asks

1. **Brief solutions for the rest of the archive.** AMC 8, AMC 10, AMC 12 and AIME are complete; about 12,500 problems, mostly of the other contests, have an answer key and no brief solution (2026-12-27); those without a textbook solution either are under "Asked for". Full written solutions are deferred (owner, 2026-10-16).
2. **The problem diagnostics** (re-solving problems and writing Mark your mistake follow-ups), paused at 840 reviewed problems (PR #515). The brief solutions do the same work for their problems, so together the register has 2,364 entries on 2026-12-27 ([checkpoint](AUDITS.md#problem-diagnostics-through-pr-515)).

3. **The ratings.** Stopped on 2027-01-01 after one small goal, as the owner asked; the owner goes on with it in another chat. Start nothing until the owner says so. The rule is at the top of [DIFFICULTY-RATINGS.md](DIFFICULTY-RATINGS.md).
   - *Done:* the loose guide to the ranges; 1,058 PUMaC, BMT and SMT ratings put back to their values from before the November audits (2026-12-27); one test of judging ratings blind and correcting the numbers by HMMT's results (2027-01-01). The test failed, so no rating was changed. The method, the numbers and the likely reason are in DIFFICULTY-RATINGS.md, "How far off judgments are"; every judgment is in [the test's file](tools/data/rating-test-2027-01-01.json).
   - *Good first step:* PUMaC's official results for 2016 to 2018 give real solve counts, and the rule lets those change a rating. Seven Division A rounds are already read, in the test's file. They show hard problems (#5 to #8) rated about 260 too high on average; 2016 Division A Algebra 6, for example, has 3550 and comes out at 2620. The network settings of the work computer block the site; the web page reader opens it.
   - *Then:* a second test of judging, on problems the first did not use. Below 2700 the uncorrected judgments look promising.
   - *Still open:* the 28 PUMaC ratings that look too high ([docs/ODD-RATINGS.md](docs/ODD-RATINGS.md)); the 38 ratings left out when the 1,058 were put back; 2024 PUMaC, 2025 PUMaC and 2026 BMT, which look low beside the other years; AMC (the owner finds it too low) and late AIME (too high), for which the MAA published the percent correct of the [2010](https://www.maa.org/node/125515) and [2011](https://www.maa.org/node/125880) AMC 10 and 12; then the other contests. Before the first LIVE rating changes, `tools/import-live-ratings.py` has to keep corrected ratings.
   - *Stars:* 21 more textbook problems without a star, or with one, sit far from their rating (`tools/curriculum/check-stars.cjs`); stars are picked by hand and were not changed.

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
