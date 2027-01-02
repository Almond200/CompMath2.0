# Competition Math Reference: where the app stands

**A new chat starts here.** This is the one place that says where the app stands, what is open and what the owner does not want. Read "Current state", then "What is left". Everything else has its own file:
- the rules, and which file holds which: [CLAUDE.md](CLAUDE.md), "Where a rule is kept";
- who is working on what right now: [WHO-DOES-WHAT.md](WHO-DOES-WHAT.md);
- questions waiting for the owner: [QUESTIONS.md](QUESTIONS.md);
- the pages of the app, and every file and tool: [README.md](README.md);
- what changed this month: [CHANGELOG.md](CHANGELOG.md);
- finished work, with the procedures it used: [docs/history/](docs/history/README.md). There is no need to read it first.

How and when to update this file is in [CLAUDE.md](CLAUDE.md), "Start, and hand over". A finished entry moves to [PLAN-HISTORY.md](docs/history/PLAN-HISTORY.md), so that this file stays about two pages.

## Current state (updated 2027-01-02)

The app is complete in its main parts, and everything on `main` is live. What this section says about the cards, the books and the problems was counted from the app's data on 2027-01-01. Special:Statistics in the app shows the current counts.

- **The cards** are all written. No card rewriting is planned.
- **Calculus techniques** have seven cards since 2027-01-02 (CHANGELOG). There is no Calculus area, and the twelve textbooks use none.
- **The twelve textbooks** are written, audited, approved by the owner (Volumes I and III "for now", 2026-12-23) and live in Learn: 138 chapters. The thirteen books they replaced are in [archive/old-textbooks/](archive/old-textbooks/README.md), not loaded or linked.
- **The problems** are all rated, and all but the calculus and physics questions of mixed rounds are filed in the topic tree. Every problem that isn't voided has a brief solution on its own page, the linked contests included (MATHCOUNTS, UKMT, Math Prize for Girls). All but a few dozen are graded automatically; those are left to self-check.
- **Mark your mistake and the key idea:** every problem that isn't voided has both (since 2027-01-02).
- **Quizzes and Flashcards** on Learn are final (owner, 2026-12-26). Start nothing more on them, new sets included, unless asked.
- **The polish audit of 2027-01-02** is built (CHANGELOG). Two things in it were not tried on a real device: the app's Home Screen icon and the phone layout of the main formulas.
- **Practice, Arena, the search and the rest of the app** work. Every audit of December 2026 is worked through, and so are the two technical audits of 2027-01-02 ([the record](docs/history/audits/app.md)); nothing from them is open.
- **GitHub's checks** were all green on `main` at pull request #1134 (2027-01-02).

## What is left

The owner has asked for what is under "Asked for"; look in [WHO-DOES-WHAT.md](WHO-DOES-WHAT.md) whether someone is on it. Start nothing else here until the owner asks.

### Asked for

**The textbook Calculus** (owner, 2027-01-02): a thirteenth book, calculus explained from nothing for a reader who is strong in contest math, last on the shelf and treated in the code like the other twelve. Nine chapters: slopes and derivatives; repeated roots and tangency; the derivative over the polynomial; graphs and counting solutions; greatest and least values; inequalities; motion and estimates; area; series. The whole book is written, read through for teaching and finished with its front and back matter, and then the owner reviews it. Done so far: the 12 HMMT Calculus questions it uses are in the archive.

**Two official MBMT solutions to read: 2024 Upper Geometry 5 and 7** (owner, 2027-01-01). They are what is left of the 14 problems that were to be compared with the official papers; the other 12 are done (CHANGELOG). MBMT's site, mbmt.mbhs.edu, answered only with an error on 2027-01-01. Our answers, 4π/3 + √3/2 and 500, are right for the questions in the app. Read the official solutions to make the notes beside them exact: the paper prints AB in Problem 7 where the app has PA.

**Four jobs, all done** (owner, 2027-01-02):
1. The odd ratings: done.
2. The 2026 papers that were not posted on 2026-12-25 (PUMaC, SMT, Calgary Junior, MATHCOUNTS National): looked for again on 2027-01-02, and none is posted. PUMaC and SMT show only results.
3. Mark your mistake and key ideas for the AMC and AIME: done, all 4,059 problems (about 4,670 with copies).
4. Key ideas written as questions: done, all 2,064 reworded so that they say the idea.

### The ratings

**Done on 2027-01-02:** every problem whose contest published how many students solved it has its rating from those results, and the AMC (up 250) and the AIME (down 100 to 500) moved closer together. Seventeen other contests moved up after them, where nearly identical problems showed that they stood too low. The rating guide, the textbooks' rating bands, the order of their practice lists and Arena's minutes follow. Start no further work on ratings until the owner asks. The rule is at the top of [DIFFICULTY-RATINGS.md](DIFFICULTY-RATINGS.md), and which contests published results is in [docs/PUBLISHED-RESULTS.md](docs/PUBLISHED-RESULTS.md).
- *Done:* the survey of all contests; PUMaC 2015 to 2025, both divisions (427 problems and 251 copies); the AMC 10 and 12 of 2010 and 2011 and the AMC 8 of 2009 and 2010 (203 problems and 48 copies); Pascal, Cayley and Fermat 2015 to 2026 (840 and 53); SMT 2012 (50 and 5). Before that: 1,058 PUMaC, BMT and SMT ratings put back to their values from before the November audits (2026-12-27), and one test of judging ratings blind, which failed (2027-01-01).
- *The best lead for more:* the AMC's statistics site (`amc-reg.maa.org`) lists item results for recent AMC and AIME papers, but its server was down. If it comes back, most modern AMC papers could be rated from results.
- *PUMaC as a whole* looked 100 to 200 too low beside the AIME. Since the AIME came down it fits: five matching problems stand 80 below, which is no more than chance.
- *What is left of the distance between contests:* AIME #11 to #15 may still be up to 180 too high beside the AMC, and the easy problems of UMD, Duke, SMT and ARML Local about 200 too low. The evidence is thin for both (DIFFICULTY-RATINGS.md, "Whole contests moved").
- *The odd ratings are settled* (2027-01-02): the 19 PUMaC ratings that looked too high, the rest of the 38 that were left out when the 1,058 were put back, and 2026 BMT (DIFFICULTY-RATINGS.md, "Odd ratings settled by their place"). [docs/ODD-RATINGS.md](docs/ODD-RATINGS.md) is empty.
- *Stars:* 26 textbook problems without a star, or with one, sit far from their rating (`tools/curriculum/check-stars.cjs`); stars are picked by hand and were not changed.

### Open, when the owner asks

1. **The 2026 papers that were not posted on 2026-12-25:** PUMaC, SMT, Calgary Junior and MATHCOUNTS National. None was posted on 2027-01-02 either. The 2026 BMT, BmMT and MMATHS are in the app, but had no official solutions yet.
2. **The card search index.** It was last rebuilt on 2026-12-26 and covers every card. The entries of the cards added or edited since were computed without the model, because its host was blocked; they agree with the model's almost exactly, and the next rebuild replaces them (CONVENTIONS §7 and §13).
3. **Full written solutions** are deferred (owner, 2026-10-16).

**Not tried:** the app on a real phone, and in Safari itself. GitHub's checks open it at phone sizes and in Safari's engine.

### Not wanted (owner)

- A proof-writing book (2026-12-24).
- A study history page, and links for sharing lists: Finished sets, Arena's contest history and a list's Export already do the job (2026-12-25).
- Separate screen reader descriptions for the figures in contest statements (2026-12-25).
- Proof-based contests, rankings and accounts.
- A button on a finished practice set that makes a new set of the missed problems: built and removed on 2027-01-02.
- A chapter on limits, continuity and convergence, planned as A2.22 (2026-12-25). What else the books leave out is in [WRITE-LATER.md](curriculum/history/WRITE-LATER.md).
- Changes to the textbook sections named in the scan of 2026-12-26: every section stays as it is.

What was removed and must not come back is in [CLAUDE.md](CLAUDE.md), "Never".

**On hold indefinitely:** the experimental Formula Web stays in Settings → Experimental and is not developed further (owner, 2026-12-25; [LQ9](docs/history/QUESTIONS-SETTLED.md)).

## The model

The owner's blueprint, "Learn + Practice for Competition Math Reference": **Reference** (the cards) stores the mathematics, **Learn** organizes how a student acquires it, and **Practice** is for solving problems on your own.

## Where things are

- **The app:** https://almond200.github.io/CompMath2.0/ and https://competition-math-reference.vercel.app/. Both publish `main`.
- **The repository:** `Almond200/CompMath2.0`. It is a static site with no server: [README.md](README.md), "Structure", lists every file and tool, and [CHECKS.md](CHECKS.md) how the code is laid out.
- **The textbooks:** their plans and records are in `curriculum/` ([start here](curriculum/README.md)), their text is in `js/data/curriculum/`.
