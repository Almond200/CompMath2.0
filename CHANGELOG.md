# Changelog

This month's changes, newest first. Earlier: [December 2026](docs/history/changelog/2026-12.md) · [November 2026](docs/history/changelog/2026-11.md) · [September and October 2026](docs/history/changelog/2026-10.md). When a month ends, its entries move to a file of their own there.

**Twelve HMMT Calculus questions (Claude, 2027-01-02; asked for by the owner).** They come from the HMMT February Calculus rounds of 1998 to 2010 and are for the new textbook Calculus, which is being written. Each was solved by hand and by computer and agrees with the official solution. Each has its statement, answer, brief solution, cards, rating, key idea and Mark your mistake. The app still takes no calculus tests: a round's page shows only these questions, says so, and makes no comparisons and no mock. The two from 2010 are rated from the official results, which now also cover that year's Calculus round.

**A list of calculus cards (Claude, 2027-01-02; asked for by the owner).** "Calculus Techniques", under Configurations on the study lists page, holds 24 cards that use calculus on ordinary contest problems: the seven new ones and 17 that were already there. Its five sections go by what the derivative or the area does.

**Calculus techniques for contest problems (Claude, 2027-01-02; asked for by the owner).** An audit looked for the places where a derivative or an area solves an ordinary contest problem. There is still no Calculus area and no calculus test; the cards sit in the algebra topics they serve.
- *Seven new cards* (P92 to P98), each with proofs, a figure or a worked formula, and practice: Derivative Rules & Tangent Lines, Repeated Roots & the Derivative, Logarithmic Derivative: Sums over the Roots, Counting Solutions from Rise and Fall, Lagrange Multipliers, Area Under a Curve, and Comparing $a^b$ and $b^a$. The first one links to the others, and the AMC algebra list has a short section for them.
- *Six cards improved.* Products over the Roots is about products only, and sums of reciprocals have their own card. Using a Derivative to Find an Extremum no longer says that the library has no calculus cards, and its short illustration isn't its worked example again. Partial Fractions, the arithmetico-geometric series, the Binomial Theorem and Estimating to Choose an Answer each got the one fact that calculus adds. Seven more cards link to the new ones.
- *70 problems,* five of them copies, cite the cards their solutions use. 29 of them have a calculus method as a second solution, such as 2014 AMC 12B 17, 1986 AIME 11 and 2024 SMT Algebra 8. Wrong tags found on the way are corrected, among them the tangent line trick on 2022 SMT General 13 and a circle card on two Utah problems about parabolas. No answer or rating changed.
- *Searches.* "derivative", "tangent line to a curve", "double root", "integral", "area between two curves" and "Lagrange multipliers" now find the right card first. The older 264 searches keep their places. A few that mix words with a typed formula still rank low.
- *Rules reworded:* TOPIC-TREE.md and CONVENTIONS §15 say what kind of calculus the app has. The textbooks are unchanged and use none.
- *Two tools:* `practice-set.js` broke the problem file when a solution had more than one paragraph, and is repaired. `patch-search-index.py` is new: it updates the search index for changed cards when the model can't be downloaded.

**Second technical audit (Claude, 2027-01-02; asked for by the owner).** It looked where the first one hadn't: the cards' tools, Safari's and Firefox's engines, printing, larger text, a browser without storage, and every calculation in the texts. The findings are in [the app's audits](docs/history/audits/app.md). Repaired:
- *Formulas cut off on phones.* A formula on a line of its own in a card's explanation ran past the edge of the screen on about one card in six, and its end could not be reached. It is now set a little smaller, and if it is still too wide it scrolls on its own with a fade at its edge. With larger text, the tables of a card, a topic and a contest paper lost their last column; their headings now break over two lines.
- *Tables of a card's or topic's profile* ran past the edge in narrow windows, on small tablets, and on paper in Safari and Firefox. Their headings wrap and their bars are shorter there. (Follow-up: the rule for narrow phones uses the allowed width 500px, and the key ideas' files of eight years were rebuilt after the calculus cards.)
- *Ten draggable figures could say something false.* When corners were dragged past each other, Ptolemy's theorem said 11.34 = 37.25, and opposite angles of 20° and 121° were "supplementary". Ptolemy, Brahmagupta, the cyclic quadrilateral, Ceva, the isogonal conjugate and the butterfly now stay in the case they are about; Pick's theorem says when its polygon crosses itself; the tangent and chord figure measures the right one of its two angles; the Fermat point moves to the vertex when an angle is 120° or more; and the angle of two chords or secants uses the right arcs (a third of the positions gave a wrong angle).
- *The butterfly figure* opened with its two points far off the picture. It now opens as a butterfly, with its points named.
- *Three typed-in tools misread what was typed.* The absolute value tool took -x^2 for (-x)^2 and |2|x|-3| for 6x; the function grapher took sin(x)^2 for sin(x^2), sin 2x for sin(2)·x and 1.2.3 for 1.2.
- *Two tools stated a wrong result:* the reflection principle counted -9 good paths when the end lies beyond the barrier, and called every path good when the bad ones are very rare; Fermat's little theorem and the modular inverse showed a negative number without its brackets.
- *The warning that nothing can be saved* never appeared to a new visitor whose browser blocks storage.
- *Printing.* The charts of a topic or contest page came out empty, and so did the colored squares beside contest names. From the dark theme the text printed pale gray; a print is now always in the light theme, and the reader's theme comes back afterwards. A printed card left out the contests folded under "Show more", though it gave their number.
- *An exported file* carried tomorrow's date on an American evening.
- *Three slips in the texts:* the lost bar in 1997 AHSME 29 (7.07 repeating), a wrong sum in the check of 2010 AMC 8 7, and roundings in 2018 Columbus State 31. "1 card link to" is "1 card links to".

**All 14 suggestions of the polish audit (Claude, 2027-01-02; asked for by the owner).** The audit looked for small things that would make the app nicer to use, and for formulas that were missing.
- *Answer a problem where you read it.* A problem's page and the Problem of the day have an "Answer this problem" button, which opens the problem in Practice. An unfinished one is opened again instead of a second copy. On a problem's page it is the second, gray button; the link that opens the problem at its source stays first (owner).
- *Built and removed the same day:* a button on a finished set that made a new set of the missed problems. The owner found that it doesn't do much (2027-01-02).
- *Main formulas on a phone.* A formula with several parts side by side now stacks them, and one that is still too long gets smaller, then scrolls with a fade at its edge. Before, 47 of 159 cards looked at were cut off.
- *Home Screen.* The app has icons and a manifest, so it can be put on a phone's Home Screen and opens without the browser's bars. Settings says how, beside Export.
- *The theme can follow the device* (Settings, "Match device").
- *Leftover wording and empty sections.* Nothing says any more that a card is not "written up", and a card's Related sections are left out when they would be empty.
- *Missing key forms* on 24 cards, each proved on its card: the square root form of Cauchy–Schwarz, perpendicular medians, a belt around equal circles, the reciprocal version of the committee–chair identity, pairs of people, the tangent of three angles and more. The five formula cards that had no Key forms section have one.
- *Two new cards:* Sums of Consecutive Integers (P90) and Surface Area of Prisms and Cylinders (P91), both AMC, medium. 22 problems cite them, one copy included. Eleven more problems, and one copy, got a card whose new form their solution uses.
- *Two merges.* Pick's Theorem with Holes is now part of Pick's Theorem, and Product of Pairwise Sums part of More Factorizations Worth Knowing. Old links, stars and lists lead to the new place.
- *Searches.* "3-4-5 triangle", "odds", "permutations with repetition", "crossing ladders" and thirteen others now find their card first. Each formula in a card's box is compared with a typed formula separately, and a keyword also counts as it was typed. The older 247 searches keep their first places (227); one moved from third to fourth.
- *Not tried:* a real phone, and Safari itself.

**Technical audit of the app (Claude, 2027-01-02; asked for by the owner).** Every problem's statement, solution, answer and follow-up was checked by program, and about 870 pages were opened on a phone and a laptop, light and dark. The findings are in [the app's audits](docs/history/audits/app.md). Repaired:
- *Practice and the home page downloaded the key ideas and follow-ups of all 19,677 problems.* That file had grown from 2.4 to 18 MB since December 26, so opening Practice took 6.6 MB compressed. The follow-ups are now also written one file per contest year, and a page loads only the years of the problems it shows: opening Practice takes 3.5 MB. If such a file is slow or missing, a review opens without it after 1.5 seconds, and the key idea and questions join when it arrives.
- *A choice marked under Mark your mistake could lose its follow-ups* when the page opened before that file was there. Saved marks now stay as they are.
- *The home page could suggest from unfinished data,* since it read the marked mistakes before the answers and follow-ups had loaded.
- *Typed formulas:* about 4,450 lines in the key ideas and follow-ups showed `x^2`, `a_{n-1}` or `sqrt(3)` as typed. They now show raised and lowered characters and a root sign, in grading notes too (`js/plain-math.js`).
- *220 follow-up tasks ended with a card's internal name,* such as "[law-of-cosines]". They now link to the card. `tools/add-problems.py` stores the card properly and refuses a name in the text.
- *Small mistakes:* "the the" in six statements, two solutions that stopped before the answer (2018 CMIMC Computer Science 8 and 2019 CMIMC Combinatorics and Computer Science 8), ten follow-ups with two choices of the same name, and number boxes without a name for screen readers in two card tools.
- *1,450 key ideas of AMC and AIME problems that stated no idea.* Most were written in the last days and gave only a number or a fragment, such as "Each crawls 9." or "Legs 8 and 10.". Each now says the idea in one sentence, written from the problem's statement and solution. Ratings, tags, answers and the Mark your mistake questions are unchanged. CONVENTIONS §16 now says that a key idea names the step and is never only a number.
- *A very long search word* made the results page wider than the screen; it now breaks.
- *Search this book* found nothing for "practice problem no 3.12"; "no" before a number is now passed over.
- *The A to Z list of Number Theory II's theorems* had two groups A, because a title that starts with φ went under its first Latin letter. It has its own group at the end.

**Key ideas that asked a question now say the idea (Claude, started 2027-01-02; asked for by the owner).** The key idea stands at the top of Next steps after an attempt, and 2,064 of them asked something ("Which small power of 2 leaves 1?"). All 2,064 are reworded, each after reading the problem and working through its solution again. No rating, tag or Mark your mistake question changed.
- *Rule:* a key idea says the idea and doesn't ask for it (CONVENTIONS §16). `tools/add-problems.py` refuses one with a question mark.
- *Found while working through them:* three brief solutions had lost the words that open a case, so they read as half sentences. They are back in 2024 HMMT November Theme 9, 2020 HMMT November Theme 7 and 2015 PUMaC A Combinatorics 1. Nine solutions and statements had no space between two sentences. In five solutions the closing paragraph stood in the middle of the list; it is back at the end (2018, 2020 and 2024 Pascal 25, 2019 SMT General 15 and 22).

**2015 AIME I #12 has a second solution (Claude, 2027-01-02; asked for by the owner).** It writes the sum of the least elements as a triangle and adds the columns instead of the rows, with the triangle shown. So the problem now cites Swapping the Order of Summation and the Hockey Stick Identity. The first solution says more exactly what its bijection matches, and the problem got a key idea, a check and a Mark your mistake question. Answer, rating and topic are unchanged.

**Arena's study suggestions keep their order (Claude, 2027-01-02).** When results came only seconds apart, as after a placement, two suggestions could nearly tie, and the passing time then swapped them on the next visit. Near ties now keep one order (`js/arena.js`, with a test in `tests/arena.cjs`). This was also why GitHub's Arena check failed now and then.

**Mark your mistake and key ideas for the AMC and AIME (Claude, started 2027-01-02; asked for by the owner).** Finished on 2027-01-02: all 4,059 (about 4,670 with the copies in a second paper) have a key idea that says the idea, a check of the answer and a Mark your mistake question, so every problem in the app that is not voided now has them. Each one was solved again and compared with its solution, cards and topic; the numbers were checked by computer where that was possible, and the rest by hand. No wrong answer key turned up. Two brief solutions on shared problems (2011 AMC 12B #1 and 2013 AMC 10B #1) now match the other paper.

**The odd ratings are settled (Claude, 2027-01-02; asked for by the owner).** 77 ratings changed, copies included.
- *19 PUMaC problems of 2008 to 2014 that looked too high* came down by 110 to 740. Their new number is the usual real rating at their place in the round, plus three tenths of what they stood above it. On 29 problems of the same kind with official results, this halved the error (456 to 248).
- *13 problems of PUMaC and BMT that were cut in November* and left out when the other cuts were taken back have their older, higher rating again or one near it, and so do 2014 PUMaC Combinatorics A 7 and 2017 BMT Geometry 8 and 9. On 238 problems with official results, those cuts were 575 too low on average.
- *2026 BMT* rose by 220 to 360 a test. The order inside each test stays.
- *New tool:* `tools/rating-by-place.py` prints the tests. *Rule:* DIFFICULTY-RATINGS.md, rule 3, now names this method as one that passed. Every old and new number is in `tools/data/rating-by-place.json`.
- One practice list in Combinatorics II (C2.10.2) has a new order. No answer, solution or tag changed.

**The books, the guide and Arena's minutes brought in line with the moved ratings (Claude, 2027-01-02; asked for by the owner).**
- *Books:* 184 practice lists and 75 Challenge sets are in a new order, because a problem stood before one that is now more than 250 easier. The rule is the old one (Authoring Standard, §15.4). No problem was added or taken out. Two sentences in Geometry II, Chapter 2, that name a problem by its place were corrected. The rating bands on "How to Use This Book" follow the books' problems, in all twelve books.
- *App:* it points a reader rated 1800 or more to Volume II and 2200 or more to Volume III (before: 1600 and 2100). In Arena, a problem gets 4 minutes from 1250, 6 from 1850 and 10 from 2250 (before: 1000, 1600 and 2200), so that nine problems in ten keep the minutes they had.
- *Rule changed:* the ratings from which a star is considered are now about 2100, 2400 and 2650 for Volumes I, II and III (before: 1900, 2300 and 2800; Authoring Standard, §13). No star was changed.
- *Guide:* the ranges, usual places, examples and medians in DIFFICULTY-RATINGS.md.
- *Checks:* `check-browse` reads a rating from the data instead of a fixed number. The pages of changed chapters are checked in parts of 20 chapters. `check-accessibility` no longer fails when GitHub's browser opens no tab for a Ctrl+click; it checks that the app leaves the click to the browser.

**Seven more contests moved up at the easy end (Claude, 2027-01-02; asked for by the owner).** Lehigh, UMD, Duke Math Meet, Math Prize for Girls, ARML Local, BMT and SMT: 3,408 problems rise by 250 up to a rating of 1700, then by less, and not at all from 2400 on. The papers of SMT 2012, rated from their results, rise by 130 each.
- *Checked* on 86 problems that are nearly the same as an AMC or AIME problem: 74 of them are closer now, and in each of the seven contests the average error fell (before 410 to 530 points, now 210 to 350).
- *Left alone:* HMMT February and PUMaC Division A, which fit already, and HMMT November, PUMaC Division B, CHMMC, MMATHS, Girls in Math at Yale, ARML and CMIMC, which have too few matches to tell.
- *Undo:* each contest by itself, for example `tools/contest_levels.py --undo BMT`.
- No answer, solution or tag changed.

**Ten more contests moved up with the AMC (Claude, 2027-01-02; asked for by the owner).** Pascal, Cayley, Fermat, UKMT, MATHCOUNTS, Columbus State, Utah State, MBMT, BmMT and Calgary Junior were put on the AMC's scale on 2026-12-24. When the AMC rose by 250 they were left behind, so their 6,403 problems rise by 250 too.
- *Checked* on 139 problems that are nearly the same as an AMC or AIME problem: the average error fell from 310 to 170 points, in every one of the ten contests.
- *Undo:* each contest by itself, for example `tools/contest_levels.py --undo UKMT` (the three Canadian contests together).
- No answer, solution or tag changed.

**The AMC moved up and the AIME down on the rating scale (Claude, 2027-01-02; asked for by the owner).** By the results of 2010, when the same students sat both, the two contests were 500 to 780 points too far apart. Now every AMC problem (AMC 8, 10 and 12, AJHSME and AHSME; 5,535) is rated 250 higher, and every AIME problem (1,065) lower: by 100 for the easiest and by up to 500 for the hardest, 274 on average.
- *What is left of the gap in 2010:* nothing for AIME #1 to #10, and about 180 for #11 to #15, part of which comes from the time a question gets.
- *Order:* no two problems of a contest changed places.
- *Undo:* `tools/contest_levels.py --undo AMC AIME` puts every old rating back. `tools/import-live-ratings.py` applies the same move to LIVE's values, so an import doesn't bring the old ones back.
- *Arena:* a saved answer keeps the rating its problem had then, so a reader's rating and history don't change. New problems come with the new ratings.
- No answer, solution or tag changed.

**Pascal, Cayley and Fermat 2015 to 2026, and SMT 2012, rated from the official results (Claude, 2027-01-02; asked for by the owner).** With this, every problem whose contest published results for single problems is rated from them, as far as they could be found and opened. 890 more problems and 58 copies.
- *Pascal, Cayley, Fermat:* 840 problems moved by 172 points on average, 289 of them by 200 or more. The biggest: 2019 Cayley #21 (2050 to 1290) and 2015 Cayley #20 (1370 to 2110). The three contests are closer together than the estimates had them, so Pascal went up by about 90 as a whole and Fermat down by about 50.
- *SMT 2012:* 50 problems moved by 228 on average, and keep their overall level.
- *Rule:* these ratings stay fixed too. New in the rule: a share above 98% counts as 98%. It changed one AMC rating of the entry below.
- No answer, solution or tag changed.

**AMC 10 and 12 of 2010 and 2011, and AMC 8 of 2009 and 2010, rated from the official results (Claude, 2027-01-02; asked for by the owner).** The MAA published what percent of students chose each answer. 203 problems and 48 copies now have a rating from that, with guesses and blanks allowed for. They moved by 155 points on average, 59 of them by 200 or more; each contest keeps its level.
- *The biggest changes:* 2011 AMC 10A #6 (660 to 1360), 2011 AMC 12A #2 (840 to 300), 2011 AMC 10A #23 (2110 to 1590) and 2010 AMC 12A #25 (2520 to 2090).
- *AMC against AIME:* the same students sat both in 2010, and their results say the two contests are 500 to 780 points too far apart on the scale, the late AIME problems most. Nothing was moved for it; that is the owner's decision (DIFFICULTY-RATINGS.md, "Is the AMC too low beside the AIME?").
- *Rule:* these are the first of LIVE's ratings to change. They stay fixed, and `tools/import-live-ratings.py` now keeps a rating from official results instead of putting LIVE's value back.
- *New tool:* `tools/published-results.py`, with `--check` (in `check-problems.sh` and `gates.sh`) and `--undo`, which brings LIVE's values back.
- No answer, solution or tag changed.

**PUMaC 2015 to 2025 rated from the official results, both divisions (Claude, 2027-01-02; asked for by the owner).** PUMaC's results pages exist for every year from 2015 on. 332 more problems and 179 more copies now have a rating from how many students solved them; with the first run that makes 427 problems and 251 copies. Of the new ones 255 went up and 75 down, by 350 on average.
- *The newer years went up most:* Division A of 2025 by 590 on average, 2024 by 470 and 2023 by 380. Their estimates had been far lower than those of 2016 to 2021 for the same share of solvers.
- *Division B has a constant of its own,* 420 below Division A's, from 189 problems that both divisions had. No old rating was used for it. 2015 has lower constants, because its field was weaker.
- *The biggest changes:* 2025 Geometry A 7 (2450 to 3900, nobody solved it), 2025 Geometry A 6 (1920 to 3130), 2019 Number Theory B 6 (3500 to 2280) and 2019 Number Theory A 5 (3450 to 2510).
- *Rule:* these ratings stay fixed too (DIFFICULTY-RATINGS.md, rule 4). `python3 tools/pumac-results.py --undo` puts all the old ratings back, and `--undo 2025` only those of a year.
- *New page:* [docs/PUBLISHED-RESULTS.md](docs/PUBLISHED-RESULTS.md) says which contests published results for each problem, which did not, and what could not be opened.
- No answer, solution or tag changed.

**PUMaC Division A, 2016 to 2018, rated from the official results (Claude, 2027-01-01; asked for by the owner).** PUMaC's results pages show how many students solved each problem. 95 problems and their 72 copies in Division B now have a rating from those counts, by HMMT's formula with a constant of PUMaC's own. 47 went up and 48 down, by 245 on average, and the average of the set stays where it was. The biggest changes: 2017 Combinatorics 3 (1460 to 2320), 2017 Combinatorics 8 (3450 to 2660), 2016 Algebra 6 (3550 to 2790) and 2016 Number Theory 6 (3180 to 2440). 2017 Number Theory 7 keeps its rating, because its official answer was wrong.
- *Correction:* the test earlier that day took PUMaC's field to be as strong as HMMT February's. Three checks say it is not so, and that the hard problems were therefore about 90 too high on average, not 260. The test fails either way.
- *Rule:* these ratings stay fixed, like HMMT's (DIFFICULTY-RATINGS.md, rule 4). `tools/pumac-results.py --check` watches them, and `--undo` puts the old ones back.
- No answer, solution or tag changed.

**The status files match the app again (Claude, 2027-01-01; asked for by the owner).** The Markdown files that say where the app stands were checked against the code, the data and the merged pull requests. No app code, problem, card or textbook text changed, and no rule.

- *One place:* `PLAN.md` says where the app stands, what is open and what the owner does not want. It said that the brief solutions were in progress, and that about 12,500 problems had none; they are finished, and every problem that isn't voided has one. Its lists of finished contests are in PLAN-HISTORY.md.
- *Open question:* whether to reword the key ideas that are written as questions now stands in `QUESTIONS.md`.
- *Shorter files:* December's changelog is in `docs/history/changelog/2026-12.md`. The finished rows of WHO-DOES-WHAT.md up to December are in `docs/history/WHO-DID-WHAT.md`, and the tables of the problem diagnostics in `docs/history/audits/diagnostics.md`. Nothing was dropped.
- *Counts corrected:* 41 problems are voided and 36 are left to self-check (the README said 39 and about 30); 75 stand outside the topic tree (the tree's page said 76); the review register has about 13,900 entries (the plan said 2,364).
- *One instruction put right:* the guide for drawing figures told agents to run three checks before merging. It now points to CLAUDE.md, where the owner's newer rule is: don't run the test suites.

**A test of judging ratings, and no rating changed (Claude, 2027-01-01; asked for by the owner).** Two judges rated 78 problems without seeing the contest or the current rating, and their numbers were corrected by HMMT's official results. On 25 hard PUMaC problems with official solve counts the corrected numbers were off by 391 on average and the current ratings by 316, so the method failed and every rating stays. The rule in DIFFICULTY-RATINGS.md now says that only real results, or a method that passed such a test, can change a rating, that LIVE's ratings can change by the same rule, and that no list goes to the owner first. docs/ODD-RATINGS.md lists the 28 PUMaC ratings that look too high.

**14 problems compared with the official papers (Claude, 2027-01-01; asked for by the owner).** Ten corrected answers and four statements from BmMT, MBMT, Lehigh and UMD were waiting for this. No answer and no question changed: all 14 answers in the app are right for the questions it shows. What the papers say:
- *The official answer is the same as ours* (the old value was a copying mistake here): BmMT 2017 Problems 2 and 19, Lehigh 2006 Problem 34 and 2018 Problem 20. The statements of Lehigh 2019 Problem 31 and UMD 2001 Problem 6 are as in the paper.
- *The official answer is wrong, and ours stays:* BmMT 2012 Problem 7 and 2014 Problems 11, 13 and 18, MBMT 2019 Upper Algebra 6.
- *The paper itself has a misprint, and the app keeps the repaired question:* UMD 2000 Problem 1 (missing parentheses) and MBMT 2024 Upper Geometry 7 (AB in place of PA).
- *Half done:* MBMT's site was down, so the official solutions of 2024 Upper Geometry 5 and 7 were not read. The paper was, in a stored copy.

The notes beside the solutions now say what the official paper has. UMD 2001 Problem 1 is the same question as 2000 Problem 1, so the two are linked as copies. No rating changed.

**Key idea looks like the other headings (Claude, 2027-01-01; asked for by the owner).** In Next steps, "Key idea" was bold text inside its sentence, so it had the size of the sentence and looked bigger than "Cards to study" and the other headings. Now it is a heading of the same style, with the idea on the line below.

**The last 15 solutions have their follow-ups (Claude, 2027-01-01; asked for by the owner).** Fifteen problems from 2015 to 2019 (HMMT, BMT and PUMaC) had a solution but no review record, and 12 of them no follow-up (the three from PUMaC had one in an older form). They were solved again, their solutions are shorter now, and two have a new figure. Every problem that isn't voided now has a solution. In the review register, 286 Math Prize for Girls and UKMT Senior entries said that a textbook solution was read; the problems were in fact solved from the linked papers, and the entries now say so. No answer and no rating changed.

**No stray word under a figure (Claude, 2027-01-01).** 84 of the newest solution figures, in MATHCOUNTS and UKMT, showed the word "undefined" where a caption would stand, because they have no caption. They now show none. `tools/check-diagrams.py` finds this kind of mistake from now on.

**UKMT SMC 2023 to 2026: our own solutions (Claude, 2027-01-01; asked for by the owner).** 100 UKMT problems now have a solution in our own words, a Mark your mistake follow-up and a register entry. The questions stay on the linked papers. 3 of them have a figure of our own. No answer and no rating changed.

**UKMT Intermediate Challenge 2016 and 2015: our own solutions (Claude, 2027-01-01; asked for by the owner).** The 50 problems of the UKMT Intermediate Mathematical Challenge 2016 and 2015 now have a solution in our own words, a follow-up for mistakes and a register entry. The questions stay on the linked papers. Eight problems have a figure of our own.

**The key idea always shows (Claude, 2027-01-01; asked for by the owner).** In the review of a problem in Practice and Arena, Next steps now opens with the problem's key idea wherever one is written. Before, it showed only after a reason was picked under Mark your mistake, and went away again once the follow-up question was answered; a correct answer never showed it. Problems without a key idea look as before.

**UKMT Intermediate Challenge 2018 and 2017: our own solutions (Claude, 2027-01-01; asked for by the owner).** The 50 problems of the UKMT Intermediate Mathematical Challenge 2018 and 2017 now have a solution in our own words, a follow-up for mistakes and a register entry. The questions stay on the linked papers. Nine problems have a figure of our own.
