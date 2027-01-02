# Problem difficulty ratings

Every problem has an Elo rating. Practice, the random problem, mocks, Arena, contest profiles and the textbooks' order of problems use it. Practice offers Any and five levels: Very easy, Easy, Medium, Hard and Very hard. A level is one of **five intervals of similar Elo width within the pool the reader chose** ("Selection" below), so the same problem can be Hard in one pool and Medium in another.

## How a rating is judged

This is the whole rule (owner, 2026-12-27; points 3 and 4 changed 2027-01-01). It replaces every other method described in this file or in the audits.

1. **There is one scale, the app's current one.** It began with LIVE's ratings of AMC and AIME problems, and every estimate and formula was fitted to it. On 2027-01-02 the AMC moved up on it and the AIME down ("Whole contests moved" below), so LIVE's own numbers are no longer the app's. A single LIVE number can still be wrong. A rating stays unless it is way off beside others in its contest and beside modern problems of the same kind.
2. **Solve the problem first.** Then compare it with problems whose routes ask for about as much: what must be known, the hardest step to find, and the work after it. A loose description of a range ("What each range is like" below) helps when a comparison is vague. It never decides alone.
3. **A judgment alone never changes a rating, not even two that agree.** Claude's judgments come out too low, the more so the harder the problem, and the one correction tried so far failed its test ("How far off judgments are" below). A solved problem looks easier than it was to find, and real ratings also count the students who ran out of time. A rating is changed only on evidence:
   - published solve counts of that contest, or
   - a method that first passed a test against real results, on problems it was not fitted to and at the same level. Judging alone has not passed. Pulling an outlier toward its place has ("Odd ratings settled by their place" below).

   Anything else that looks way off goes on the list in [docs/ODD-RATINGS.md](docs/ODD-RATINGS.md). Work on the ratings starts only when the owner asks. Once asked for, the agent decides by this rule and doesn't send a list first (owner, 2026-12-27). Record the old number, the new one and why, on every copy of the problem.
4. **LIVE's ratings can be changed too, by the same rule** (owner, 2026-12-27; approved again 2027-01-01). The owner found AMC problems rated too low and late AIME problems too high, and the 2010 results agree ("Is the AMC too low beside the AIME?" below), so both contests were moved as a whole. Changed one by one so far: the 203 problems of the AMC 10 and 12 of 2010 and 2011 and the AMC 8 of 2009 and 2010, from their official results ("Contests with published percents or counts" below). `tools/import-live-ratings.py` keeps such a rating over LIVE's, and moves LIVE's other values by the rule of their contest. **Ratings from official results stay fixed** (HMMT from 2010 on, Lehigh's years with counts, PUMaC from 2015 on, and the papers in `tools/data/published-results.json`: AMC, Pascal, Cayley, Fermat and SMT). LIVE's values are refreshed only when the owner asks, and what would change is shown first.
5. **Moving a whole contest is the owner's decision.** The owner gave it on 2027-01-02 for one job: the AMC and the AIME, and any other contest where evidence shows that the move makes the ratings fit together better ("Whole contests moved" below). That job is finished when its pull requests are merged; a later move needs a new word from the owner.

A new problem has no old number: place it by step 2, close to trusted ratings at a similar place in a similar contest, since a number guessed from the solution alone comes out too low. Give a one-line reason. A rating that nobody has judged is recorded as not judged (CONVENTIONS §11, "Finishing a problem").

## What each range is like

A loose guide (owner, 2026-12-27), for when a direct comparison is vague. It describes where the app's ratings of **modern problems**, 2020 to 2026, sit now. It was written from the AMC, the AIME and HMMT, whose ratings come from LIVE or nearly all from official solve counts, after reading 161 of their problems spread over the ranges. When the AMC rose and the AIME fell on 2027-01-02, the ranges, places and examples were brought in line from the new medians; the problems were not read again. It is a description, not a rule:

- **It is never a reason by itself to move a rating.** Solve the problem and compare it with others first (the rule above).
- **The edges are soft.** A problem near one fits either side.
- **A question number is only a hint.** Among recent papers of one contest, the ratings at the same number usually spread over 250 to 500 points. The last problem of the 2026 AMC 10A has 2280; the usual one has about 2700.

| Elo | What solving it is like | Usual place in recent papers | A typical one |
|---|---|---|---|
| Below 600 | One operation with small numbers, such as half of 30. Rare: 16 problems, nearly all rated from official results | the easiest questions of a Pascal paper | 2023 Pascal #2 (540): count the shaded squares of a small grid; 99.5% did |
| 600 to 750 | Do the arithmetic the statement asks for | AMC 8 #1 | 2023 AMC 8 #1 (620): the value of an expression |
| 750 to 1050 | Two or three familiar steps in a row: a ratio, a percent, an area | AMC 8 #2 to #5, AMC 10 #1 | 2026 AMC 8 #4 (1020): savings fall by 20%, then grow by 50% |
| 1050 to 1350 | Turn a short story or a figure into one familiar rule, then calculate | AMC 8 #6 to #11, AMC 10 #2 to #4, AMC 12 #1 and #2 | 2021 Spring AMC 10A #5 (1150): the mean of the remaining scores, from totals |
| 1350 to 1650 | A standard technique, with one condition or case to watch | AMC 8 #12 to #14, AMC 10 #5 to #9, AMC 12 #3 to #6 | 2023 AMC 10B #8 (1500): a units digit from two cycles of powers |
| 1650 to 1950 | Choose the right method or set-up. After that it is routine | AMC 8 #15 to #22, AMC 10 #10 to #16, AMC 12 #7 to #13, AIME #1 | 2021 Spring AMC 12A #11 (1850): unfold the path of a laser that bounces twice |
| 1950 to 2200 | One step that isn't obvious, or a careful count with several cases | the last three of an AMC 8, AMC 10 #17 to #19, AMC 12 #14 to #17, AIME #2 to #5 | 2023 AMC 12A #17 (2160): every path of the frog has the same probability, so only the number of paths matters |
| 2200 to 2450 | The statement doesn't suggest the method, or one key idea has to be found and several exact steps follow | AMC 10 #20 to #23, AMC 12 #18 to #21, AIME #6 to #8 | 2022 AMC 10A #23 (2420): subtract squared distances so that the unknowns cancel |
| 2450 to 2700 | A longer chain: a strong idea and careful work, or two ideas that need each other | the last two of an AMC 10, AMC 12 #22 to #24, AIME #9 to #11 | 2025 AIME I #9 (2540): two reflections replace the rotation of a parabola and avoid a quartic |
| 2700 to 3000 | A hidden structure has to be found, and real work is left after it, with cases that are easy to miss | AIME #12 to #15, the last of an AMC 12, HMMT February #6 | 2022 AIME I #15 (2780): a trigonometric substitution turns three equations into sums of angles |
| 3000 to 3400 | Several linked ideas. The natural first approach gets stuck or becomes very long | the hardest AIME #14 and #15, HMMT February #7 and #8 | 2025 AIME I #14 (3000): an inequality used twice gives the least sum of five distances |
| 3400 and up | The hardest short-answer problems. Few strong students solve one during the contest | HMMT February #9 and #10 | 2024 HMMT February Algebra and Number Theory #9 (4130) |

**AIME #5 to #7** have a median of 2250 in recent papers, and most lie between 2170 and 2400.

**Rating and student.** In Arena's formula, a student has an even chance on a problem with the student's own rating. Against a problem 400 points higher the chance is 1 in 11.

**HMMT's last problems** are rated by how many students solved them in the round, so lack of time counts too. A short solution can still have a very high rating: 2024 HMMT February Algebra and Number Theory #9 has 4130.

### Compare with modern problems

Contests have become harder, the AIME most of all, so the same question number means less in an old paper. An old problem is not rated wrongly because it is below the table above.

| Median rating | 1983 to 1989 | 1990 to 1999 | 2000 to 2009 | 2010 to 2019 | 2020 to 2026 |
|---|---:|---:|---:|---:|---:|
| AIME #5 to #7 | 1980 | 2080 | 2180 | 2240 | 2250 |
| AIME #13 to #15 | 2350 | 2350 | 2700 | 2780 | 2830 |
| AMC 12 #21 to #25 | | | 2480 | 2630 | 2630 |
| AMC 10 #21 to #25 | | | 2020 | 2330 | 2390 |
| AMC 8 #21 to #25 | | | 1800 | 1790 | 1950 |

The papers of 2020 to 2026 by fifths, medians again (the AMC and the AIME taken on 2027-01-02, after their move, HMMT on 2026-12-27):

| Contest | First fifth of the paper | Second | Middle | Fourth | Last fifth |
|---|---:|---:|---:|---:|---:|
| AMC 8 | 970 | 1220 | 1410 | 1670 | 1950 |
| AMC 10 | 1250 | 1550 | 1800 | 2050 | 2390 |
| AMC 12 | 1340 | 1730 | 1940 | 2260 | 2630 |
| AIME | 1980 | 2170 | 2440 | 2590 | 2830 |
| HMMT November | 1110 | 1400 | 1730 | 2030 | 2450 |
| HMMT February | 1590 | 2060 | 2460 | 3210 | 3780 |

PUMaC, BMT and SMT are left out on purpose: they carry author estimates, and many were changed twice in November 2026 (the history below).

## How far off judgments are

On 2026-12-27 Claude rated ten recent AMC and AIME problems twice, from the bare text, each time without seeing the contest, the rating or the other judgment. The first judgments were 300 points below LIVE's ratings on average and the second 450. Up to about 1250 the gap was at most 200; from about 2100 up it was mostly 400 to 650. For five of the ten both judgments were more than 300 too low, so a rule of "two judgments that agree" would have lowered five sound ratings. The same test on the 2013 Duke Math Meet came out 190 and 315 below the current ratings, so that set stays as it is. Ten problems are a small sample, but every hard one went the same way.

**The test of 2027-01-01: the corrected judgments failed, and no rating was changed.** Two judges rated 78 problems, each from the problem and its solution only. Their numbers were corrected by 24 HMMT February problems with official solve counts, then tested on 25 hard problems (#5 to #8) of PUMaC Division A, 2016 to 2018, whose official results also give real ratings. The PUMaC field was taken to be as strong as HMMT February's, because the ratings of its easy problems fitted that. **That was wrong** ("PUMaC from the official results" below), so the leans in this table are about 170 off. The method fails with the corrected constant too: 306 against 227 for the ratings of that day, and again 5 of 13.

| On the 25 test problems | Average error | Lean |
|---|---:|---:|
| Current ratings | 316 | 264 too high |
| Judges, corrected (the method tested) | 391 | 336 too high |
| Judges, not corrected | 287 | 194 too low |

- **Against the pass marks:** the method was less accurate than the current ratings, 5 of the 13 ratings it would have moved ended closer instead of 8 in 10, and its lean was over the limit of 75. It failed below 2700 and above it.
- **Why, as far as the numbers show:** on HMMT the judges were 450 too low, on PUMaC only 194. A correction learned on one contest went too far on the other.
- **PUMaC's hard problems seemed about 260 too high** on average. Most of that came from the wrong constant: with PUMaC's own it is about 90.
- **Worth trying next:** below 2700 the uncorrected judgments were off by 156, and the current ratings by 339. This was seen only after the test, so it needs a test of its own on problems not used here, and with PUMaC's own constant the uncorrected judgments are 360 too low as well. All rounds of Division A from 2016 to 2018 are read now, so the results of Division B or of another contest would be needed.

Every number is in [the test's file](tools/data/rating-test-2027-01-01.json), with the solve counts of those seven PUMaC rounds.

## Data and provenance

`js/data/problems/difficulty-ratings.js` is the app's generated backend rating file. Every record has a numeric `elo` and a `source` (`live` or `manual`); all sources use the same selection code. The app shows a problem's rating on its page, under Difficulty.

**On 2026-12-26 all 19,677 problems are rated: 6,600 with LIVE's values and 13,077 with manual ones** (official results or author estimates, by the rules below). Since 2027-01-02 it is 6,349 and 13,328, because official results replaced LIVE's values on 251 AMC problems and copies. The history below records how each contest was rated.

## How each contest was rated (history)

These paragraphs are in order of date, and their counts are of that date. They explain old numbers. The rule for judging a rating today is at the top.

The first snapshot (2026-11-08) held 4,725 problems, 4,665 of them with LIVE values. The importer checked all 6,500 records published across the 18 bands of [LIVE's difficulty archive](https://live.poshenloh.com/past-contests/difficulty), then matched exact contest, year/sitting and problem-number keys. AJHSME maps to AMC 8; Spring 2021 A/B and Fall 2021 C/D are mapped separately for both AMC 10 and AMC 12. Ratings are a dated snapshot of LIVE's evolving estimates, not a network request made while choosing a problem.

The ten 2019 HMMT February Geometry problems and fifty 2026 AMC 10A/12A problems have no LIVE difficulty values in that snapshot. At the owner's explicit request, their statements and solution requirements were reviewed and assigned estimates on the same numerical scale. `tools/data/manual-difficulty-ratings.json` records each estimate, a short rationale and the paper sources (the local 2026 statements retain their per-problem Random Math source URLs). Shared 2026 AMC 10/12 questions have identical estimates. Ratings do not simply increase with question number: for example, AMC 10A #24 is below #23, and HMMT #5 is below #4. These are author judgments, not empirical LIVE measurements. Both kinds of rating live in the same app file. A refresh puts a later LIVE value in place of an estimate, which is why it is run only when the owner asks (rule 4 above).

**2026 AMC 10A review (2026-11-11).** After the owner sat the paper, all 25 estimates were checked against a worked solution of each problem. Six changed: #25 from 2450 to 1900 (far easier than a usual last question), #8 up to 1500, #18 up to 1700, and #16, #20 and #21 down to 1800, 2000 and 1950, with the 12A twins of #16 and #21. LIVE's archive, fetched again that day, still had no values for the paper.

**HMMT February rounds (Step H, from 2026-11-12).** Every HMMT February problem added in Step H gets an author estimate on the same scale, with its one-line reason, in `tools/data/manual-difficulty-ratings.json`; the 2019 Algebra and Number Theory and Combinatorics rounds brought the manual estimates to 80. A problem harder than any AIME one may be rated above 3800, and the charts' scale grows to the bin of the hardest problem.

**HMMT ratings from the official results (2026-11-13, owner: "be accurate").** HMMT publishes, for every February tournament from 2010 on, an extended results file with each student's score on each problem of each individual round. `tools/hmmt-results.py` downloads those files (cached), keeps only the per-problem solve counts (never a name, in `tools/data/hmmt-solve-rates.json` with each file's address) and rates each problem by one fixed rule: with $s$ solvers among the $n$ students who solved at least one problem of that round, rating $= 2030 + 295\ln\frac{n-s+1/2}{s+1/2}$, rounded to 10. Students who solved nothing in a round are left out, since the files list every student under every round whether they sat it or not. The two constants were fitted once to the 265 author estimates of 2010 to 2020 problems with at least three solvers (correlation 0.866) and are fixed so every year is rated alike: half the room solving gives 2030, one in six about 2500, one in sixty about 3220 and nobody about 4100. Ranks agree with HMMT's own published problem weights (median rank correlation 0.98 per round). Every HMMT problem with results is rated this way, 300 at the first run; the 2011 two-subject papers and all rounds before 2010 keep their author estimates. `python3 tools/hmmt-results.py --check`, in `gates.sh`, fails if a rating disagrees with the saved counts; after adding a round from 2010 on, run `python3 tools/hmmt-results.py` and then `python3 tools/import-live-ratings.py`.

**2026 AMC 10A/12A rebuilt on an anchor (2026-11-13).** LIVE still has no 2026 values (checked with `--refresh` that day). Round-hundred guesses are replaced by an anchor and a judgement: each estimate starts from the median LIVE rating at the same question number over the last ten papers of that contest (2021 Fall to 2025, A and B) and moves by a stated amount for what the problem asks, both recorded in its reason ("Usual rating of AMC 10 question 25 over the last ten papers, 2560, −650: ..."). A problem shared by the two papers keeps its AMC 10A value. #25 of the 10A stays far below its anchor (1910), as the owner found when sitting it.

**HMMT November (2026-11-13).** The General and Theme rounds are rated by the same form with constants of their own, $1330 + 230\ln\frac{n-s+1/2}{s+1/2}$, fitted once to 40 author estimates of the 2011 and 2012 problems (correlation 0.97). With February's slope kept and only the intercept refitted the error was half as large again (148 against 99 rating points), so both constants are November's own: its room is weaker and more spread out, and a given share of solvers means an easier problem than in February. An unsolved November problem rates about 2950 against 4100 for February. November 2013 (total scores only), 2020 (no extended results) and the newest tournament before its results appear have author estimates.

**ARML Individual (2026-11-13).** ARML publishes no per-problem solve counts, so all 100 problems (2009 to 2014, 2016 to 2019) carry author estimates, each with a one-line reason. The anchor is ARML's own stated aim, that 80 to 90% of its students solve I-1 and fewer than 5% solve I-10, with five minutes a problem and no calculator. On the collection's scale that puts I-1 near an AMC 12 #5 to #10 (1250 to 1700) and I-10 near an AIME #10 to #13 (2700 to 3050). Problems come in pairs, an easier one with a harder one, so a late odd-numbered problem can be easy (2009 I-9 is rated 1750): each is placed by its own route, not by its number. ARML's papers are compared only with ARML's. **ARML Local** (2009 to 2014, 60 problems), ARML's easier local contest, is rated the same way and runs from 800 to 2300. **Duke Math Meet** (2007 to 2022, 156 problems) the same way, from an easy AMC 10 problem to a mid AIME one (800 to 2900).

**SMT subject tests (2026-11-13).** SMT publishes no solve counts either (2012 is the exception, used since 2027-01-02), so all 480 problems (Algebra, Calculus, Geometry, and Advanced, Discrete or 2021's Combinatorics and Number Theory; 2011 to 2014 and 2018 to 2025) carry author estimates with a one-line reason. Each test is 10 problems in 50 minutes, written for strong students who chose the subject; on the collection's scale its first problem is near an AMC 10 middle one (900 to 1500) and its last near a late HMMT February one (2900 to 3300). Each problem is placed by its route, and the tests are compared only with the same subject (Advanced and Discrete are one series). **CMIMC** (2016 to 2022, 306 problems) the same way, from about 1000 to 3300, a Division 2 repeat carrying its Division 1 rating. **UMD HSMC Part I** (1997 to 2026, 725 problems), a broad 25-question test, is rated the same way from 700 to about 2400. The SMT General test (297 problems) is rated the same way, from 800 to 2700; a General problem that is a subject-test problem word for word carries that problem's rating.

**Math Prize for Girls (2026-11-13).** The test publishes no solve counts, so each problem carries an author estimate with a one-line reason. It is 20 short-answer problems in 150 minutes for strong high-school students; on the collection's scale Problem 1 sits near a middle AMC 10 problem (about 900 to 1400) and Problem 20 near a mid-to-late AIME problem (about 2300 to 2900), each placed by its route rather than its number.

**MMATHS Individual (2026-11-13).** No solve counts either; each of the 12 problems carries an author estimate with a reason. Problem 1 sits near an early AMC 10 problem (about 600 to 1300) and Problem 12 near an early-to-middle AIME problem (about 2200 to 2800).

**Girls in Math at Yale (2026-11-13).** Rated the same way as MMATHS, a little easier at the top: Problem 1 near an early AMC 10 problem (about 600 to 1100), Problem 12 near a late AMC 12 or early AIME problem (about 2100 to 2600).

**Lehigh (2026-11-13).** Lehigh posts how many students solved each problem in most years, so these ratings come from the counts: 1500 + 300 ln((N - s + 1/2)/(s + 1/2)) for the whole field of N students with s solvers, with intercept 1700 when only the top students are counted; rounded to 10 and kept between 500 (600) and 2900. Years without counts get author estimates. On 2027-01-02 every year moved up at the easy end ("Whole contests moved" below), so the ratings are no longer the formula's own numbers.

**PUMaC and BMT (November 2026).** Their author estimates were lowered by about 550 on average on 2026-11-20 (PR #374, the owner's review). On 2026-11-26 and 27 the audits of all PUMaC and BMT papers (PRs #455 to #481) changed about 840 of them again, almost all downward, by 200 to 680 on average in a pull request; most have no entry in the register. The reviews after that (PRs #500 to #522 and #608) changed about 400 more in SMT, BMT and PUMaC. PUMaC publishes solve counts for some years, and the audit used those of 2016 to 2018 as a cross-check ([the audit](docs/history/audits/problems.md)). Judging of this kind runs too low ("How far off judgments are" above), so on 2026-12-27 the owner had 1,058 PUMaC, BMT and SMT ratings put back to their exact values from just before 2026-11-26: every one that had ended up lower, except 38. Those stay for a look one by one: 32 whose accepted answer changed since, four whose current rating fits the published solve count better, one voided, and one whose cut was confirmed by a second solution. The lowering of 2026-11-20 stays in the restored values, and the 75 ratings that ended up higher are untouched.

**Ten reference problems (2026-11-28, no longer used).** Ten problems were placed without looking at existing ratings, as a trial of a new scale (PR #486). Their own file says provisional. The owner dropped this method on 2026-12-27.

The diagnostics register records previous and reviewed estimates alongside the shortest verified route. At the PR #515 checkpoint, 157 of 178 post-pilot estimates changed and 21 were retained (PR #515 alone: 105 of 114, 84 down and 21 up). The pilot rows serve as examples and have no before-and-after rating entry. [The ten reference problems](tools/data/initial-rating-anchors.json) · [Audit register](tools/data/diagnostic-reviews.json)

## Ten contests moved onto the AMC scale (2026-12-24)

The author estimates of Pascal, Cayley, Fermat, UKMT, Calgary Junior, Columbus State, Utah State, MBMT, BmMT and MATHCOUNTS were in a sensible order inside each contest, but far below LIVE's ratings of AMC problems: a Cayley problem at 200 was as hard as an AMC 8 problem at 900. A search for problems that two contests share, or nearly share, showed a gap of about 700 points. The owner approved the correction, which also raises most of the ratings below 100 that they had asked for earlier.

*The rule.* `python3 tools/rescale-ratings.py` moves each contest by one increasing rule, given as points with straight lines between them (`rules` in [the scale file](tools/data/rating-scale-2026-12-24.json)). So the order inside a contest stays. The three CEMC contests and UKMT share one rule, because they overlap and are alike. The rules were set from problems solved again across the length of the papers, each compared with AMC problems of the same kind (`resolved`, 77 problems). These 77 have their own rating, a register entry and a Mark your mistake follow-up. Four ratings that an earlier review had set against AMC problems stay (`kept`). A problem that two papers share has one rating. LIVE values and official ratings were not touched.

*The test.* 69 other problems that match an AMC, AHSME or AJHSME problem with a LIVE rating were not used for the rules (`pairs`). Their median error fell from 720 to 150 points, and the median shift from 720 too low to 20 too low. Single problems can still be off by several hundred points, since the old order inside a paper was itself an estimate; Problem 18 of the 2012 Cayley paper is the worst of the test.

*Weaker evidence.* The app holds no statements for UKMT and MATHCOUNTS, so none of theirs were solved again. UKMT follows the CEMC rule, and the MATHCOUNTS rule was judged from the recorded routes.

| Contest | Median by quarter of the paper, before | After |
|---|---|---|
| Pascal | 40, 200, 300, 500 | 520, 860, 1030, 1370 |
| Cayley | 200, 300, 400, 700 | 860, 1030, 1200, 1780 |
| Fermat | 200, 300, 500, 800 | 860, 1030, 1370, 1930 |
| UKMT | 200, 300, 400, 600 | 860, 1030, 1200, 1570 |
| Calgary Junior | 400, 600, 700, 800 | 1050, 1270, 1360, 1450 |
| Columbus State | 600, 800, 900, 1100 | 1370, 1560, 1690, 1890 |
| Utah State | 1000, 1100, 1100, 1300 | 1260, 1370, 1420, 1540 |
| MBMT | 300, 600, 900, 1200 | 970, 1220, 1550, 1830 |
| BmMT | 200, 400, 600, 800 | 860, 1150, 1440, 1760 |
| MATHCOUNTS | 500, 700, 900, 1100 | 1170, 1430, 1680, 1900 |
| *AMC 8, for comparison* | 720, 1020, 1220, 1470 | unchanged |
| *AMC 10, for comparison* | 1000, 1320, 1600, 1970 | unchanged |

*Going back.* Every old value is in the scale file (`before`), and `--undo` puts them all back. A new paper of one of these contests is rated on the AMC scale directly, not by the old habit.

*Arena.* A saved Arena answer keeps the rating the problem had when it was answered, so a reader's rating, history and graphs do not change. New rounds use the new ratings.

*The books.* Practice lists and Challenge sets were put in order again by the rule in the Authoring Standard, §15.4, where the new ratings broke it, and the rating bands of the Volume I books rose with their problems.

## Contests with published percents or counts (2027-01-02)

Some contests publish what percent of their students chose each answer, or how many solved each problem. `tools/published-results.py` rates a problem from that, and `tools/data/published-results.json` keeps the totals:

| Papers | Problems | Copies |
|---|---:|---:|
| AMC 10 and 12 of 2010 and 2011, AMC 8 of 2009 and 2010 | 203 | 48 |
| Pascal, Cayley and Fermat, 2015 to 2026 | 840 | 53 |
| SMT 2012: Algebra, Advanced, Geometry, General | 50 | 5 |

**The rule.** With $p$ the share of students who really solved the problem, rating $= a + b\ln\frac{1-p}{p}$, rounded to 10: the form used for HMMT, with constants of each paper.

- **Guesses.** On a multiple-choice question some right answers are guesses. $p$ is the percent of right answers less the percent of the least popular wrong answer, which is what pure guessing brings each choice. Other corrections were tried. Taking off the average wrong answer, the usual way, fails on questions with a trap, where one wrong answer draws most students. This one explains the AMC's own score tables and the AIME scores of the same students best together.
- **Blanks** count as not solved.
- **Nearly nobody.** If the right answer was chosen hardly more than the average wrong one (less than 2 percent of the students more), the result only says "at least this hard". The rating then goes up to that limit ($p$ at least 2%) but never down. 40 of the 203 AMC problems are like that, half of them among the last five questions of a paper, and 55 of the 840 Canadian ones.
- **Nearly everybody.** A share above 98% counts as 98%, since the few others mostly slipped.
- **The slope $b$ on the AMC.** The score tables show how far apart the students of a paper are. From that, each percent becomes a distance on one scale of ability. On that scale LIVE's own ratings rise by about 190 points a unit on the AMC 10 and 12 and by 170 on the AMC 8, and the rule keeps those numbers. Arena's formula alone would give 174. So the papers keep their spread.
- **The level $a$ on the AMC.** Each pair of papers of one day (10A with 12A) keeps the average it had, and each AMC 8 its own. The AMC 12 students are stronger than the AMC 10 students of the same day by 0.55 to 0.70 units, measured on the problems both papers had, without any old rating.
- **A problem on both papers** gets the average of the two. The results of two papers agree to within 50 points on average over 95 pairs, all contests together, and no pair is 200 apart.

**What changed on the AMC.** 203 problems: 154 points on average, 59 by 200 or more, 22 stay. The biggest: 2011 AMC 10A #6 (660 to 1360: the smallest union of two sets, 31% right), 2011 AMC 12A #2 (840 to 300, 99% right), 2011 AMC 10A #23 (2110 to 1590, 18% right), 2010 AMC 12A #25 (2520 to 2090, 6% right). Questions 1 to 15 went up by about 75 on average, and 16 to 25 down by about 55.

**What this can't see.** The results count the students who ran out of time or never reached a question, and a percent near the guessing level is rough: among the last questions a rating can be 100 to 200 off.

### Pascal, Cayley and Fermat, 2015 to 2026

The CEMC publishes the percent for each answer, and since 2022 the last five questions ask for a number, so nobody can guess them.

- **One slope, 235.** The score table of 2022 shows that the students of each paper are spread like those of an AMC 10. One unit of ability is worth 180 points here, between the AMC 8 (170) and the AMC 10 and 12 (190), whose scale these contests share.
- **The three levels: 1205, 1285 and 1356** (each 250 higher since the three contests moved with the AMC, "Whole contests moved" below). A level is the rating of a problem that half the students solve. Problems on two of the papers (55 pairs) show that Cayley's students are stronger than Pascal's by 80 points and Fermat's by 150, give or take 15. The old ratings had put them 160 and 290 apart. So the three together keep the average they had, while Pascal as a whole went up by about 90, Fermat down by about 50, and Cayley stayed.
- **The same level every year.** Against the old ratings, the years of one contest differ by 45 points, which is about what chance gives. 2021, when only half as many students sat the papers, is the least certain.
- **Not used:** 2024 Cayley #10 (everybody got credit), 2021 Pascal #25 (withdrawn), 2022 Fermat #24 (the numbers contradict each other), and #25 of the three papers of 2023 and of 2022 Fermat (not printed, since the right answer was not among the five most chosen). They keep their estimates.

840 problems moved by 172 points on average, 289 of them by 200 or more; 420 went up, 388 down. The old ratings had the right order on the whole (correlation 0.88), but came in steps. The biggest: 2019 Cayley #21 (2050 to 1290, 57% right), 2015 Cayley #20 (1370 to 2110, 9% right), 2024 Pascal #20 (1370 to 2100, 10% right), 2023 Pascal #14 (860 to 1550: two of four doors open, 24% right).

### SMT 2012

SMT published how many students solved each problem of 2012. Slope 295, as for HMMT and PUMaC. The three subject tests share one level, 1776 (1906 since SMT 2012 moved up by 130, "Whole contests moved" below). The General test is 295 lower: five problems that it shares with the others were all solved less often there, by nearly the same factor. The 50 problems keep the average they had. They moved by 228 points on average, 29 by 200 or more; the biggest is General #7 (1600 to 2220, 10 of 136). Their 120 to 220 students make a rating rougher than the AMC's, by up to 100 points for most and more for a problem that hardly anybody solved.

### Is the AMC too low beside the AIME?

**It was, by the 2010 results, and both were moved on 2027-01-02** ("Whole contests moved" below). This section has the evidence, with the ratings from before the move. The MAA published how each group of AMC scores did on the 2010 AIME, so the same 6,528 students link the two contests, and no old rating is needed. Placed on one scale of ability, the AIME problems came out much closer to the AMC problems than LIVE's ratings put them.

| 2010 AIME (I and II together) | LIVE's rating, average | On the AMC 10A's line | Gap |
|---|---:|---:|---:|
| #1 to #5 | 2140 | 1770 | 370 |
| #6 to #10 | 2610 | 2030 | 580 |
| #11 to #15 | 3180 | 2300 | 880 |

- **The gap** is 500 to 780 over the whole AIME, depending on which AMC paper it is measured from, and 340 to 900 with other corrections for guessing. It grows along the AIME: late AIME problems are the furthest off.
- **The check:** the same model foretells the average AIME score of each group of AMC scores to within half a point for five groups of six, and within a point for the sixth.
- **Part of it is time.** An AMC question has 3 minutes and an AIME question 12. Some of the AMC's wrong answers are lack of time, so with equal time the gap would be smaller. By how much can't be seen from these numbers.
- **Which of the two is off** can't be settled from them either. A text model trained on the AMC puts HMMT February's problems about 350 below their official ratings, and one trained on the AIME puts them about 400 above. That is weak evidence that both are off, in opposite directions.
- **It is one year of results.** The individual AIME problems of 2010 can't be rated from them, because the MAA added AIME I and II together.

## Whole contests moved (2027-01-02)

`tools/contest_levels.py` moves a whole contest by one rule, and [its data file](tools/data/contest-levels.json) keeps every old rating. `--undo AIME` takes back one move alone, and `--check` (in `check-problems.sh` and `gates.sh`) compares each rating with its old one. A rule is a list of points, old rating and change, with straight lines between them. It depends on the rating alone, not on the question number, so **no two problems of a contest change places**, and problems that were equally hard in two different years still are.

| Contest | Problems | Change |
|---|---:|---|
| AMC 8, 10 and 12, with their older names AJHSME and AHSME | 5,535 | +250, every problem |
| AIME | 1,065 | 100 down for a rating up to 2000, more and more above it, 500 down from 3300 on |
| The ten contests matched to the AMC on 2026-12-24: Pascal, Cayley, Fermat, UKMT, MATHCOUNTS, Columbus State, Utah State, MBMT, BmMT, Calgary Junior | 6,403 | +250, every problem |

**The AMC and the AIME** (the owner approved this move). By the 2010 results the AIME's problems stood 370, 580 and 880 points too high above the AMC's, for the first, the middle and the last third of the paper. The move takes back about two thirds of that:

| 2010 AIME (I and II together) | Average before | Average now | On the AMC 10A's line now | Gap left |
|---|---:|---:|---:|---:|
| #1 to #5 | 2140 | 1990 | 2020 | -30 |
| #6 to #10 | 2610 | 2320 | 2280 | 40 |
| #11 to #15 | 3180 | 2730 | 2550 | 180 |

- **Why a part is left at the end.** Some of the gap comes from the time a question gets (3 minutes on the AMC, 12 on the AIME), and it is one year of results. Measured from the four AMC papers of that year, the gap over the whole AIME was 500 to 780 and is now between -50 and 240.
- **Why by the rating and not by the question number.** The last questions of the 1980s are about as hard as a modern #7, and have about the same rating. By number they would have dropped 500 and a modern #7 only 300. So the older papers moved less: #11 to #15 went down by 275 on average in the 1980s and by 460 since 2020.
- **The AMC 8 and the AHSME moved with the AMC 10 and 12,** because LIVE rates them all on one scale, and a problem of the same level should have the same rating in every one of them.
- **The ratings from official AMC results** moved too. Their level had been set to the average that each paper had before.

**How the other contests were measured** (the owner allowed a move wherever it makes the ratings fit together better). Contests use the same questions again, often with other numbers. A search over all statements and solutions gave about 1,000 candidates. Each pair was judged from the two texts, without its ratings: is it the same question, about equally hard? About 250 were. The gap is the rating of the problem less the rating of its match in the AMC or AIME, after their move.

**The ten contests matched to the AMC on 2026-12-24** had been put on the AMC's old scale, and when the AMC rose they were left 250 behind. So they rose by the same 250:

| Contest | Matches | Average gap before | Average size of the error, before | Now |
|---|---:|---:|---:|---:|
| Utah State | 36 | -300 | 320 | 170 |
| Columbus State | 35 | -280 | 300 | 150 |
| Cayley | 12 | -330 | 340 | 180 |
| MATHCOUNTS | 12 | -250 | 250 | 110 |
| UKMT | 11 | -190 | 330 | 260 |
| BmMT | 10 | -280 | 360 | 240 |
| Fermat | 9 | -310 | 310 | 140 |
| MBMT | 8 | -370 | 400 | 240 |
| Pascal | 5 | -180 | 200 | 180 |
| Calgary Junior | 1 | -230 | 230 | 20 |

Pascal, Cayley and Fermat share one scale by their official results, so they move together. Calgary Junior has one match only; it moved because it had been put on the AMC's scale with the others, by the same method.

**Seven more that were too low at the easy end.** These carry author estimates, or a formula whose level was an estimate. Their matches say that they stood far below the AMC, above all the easier problems. They rise by 250 up to a rating of 1700, then by less and less, and not at all from 2400 on. Their hard problems don't move, because few of the matches were that hard.

| Contest | Problems | Matches | Closer now | Average gap before | Average size of the error, before | Now | Average change |
|---|---:|---:|---:|---:|---:|---:|---:|
| Lehigh | 1,020 | 28 | 21 | -340 | 500 | 350 | +197 |
| UMD | 725 | 15 | 15 | -470 | 470 | 230 | +228 |
| Duke Math Meet | 196 | 10 | 9 | -400 | 410 | 210 | +160 |
| Math Prize for Girls | 340 | 10 | 8 | -370 | 440 | 290 | +146 |
| ARML Local | 60 | 8 | 8 | -490 | 490 | 250 | +203 |
| BMT | 400 | 8 | 6 | -330 | 460 | 300 | +122 |
| SMT | 667 | 7 | 7 | -530 | 530 | 300 | +129 |

The 2012 papers of SMT are rated from their own results, so they move by one number, 130, the average of the other years. After the move UMD, Duke, SMT and ARML Local probably still stand 200 or so too low at the easy end. Ten matches are too few for a bigger step.

**Left alone.** HMMT February (5 matches) and PUMaC Division A (5) stand 50 and 80 below their matches, which is no more than chance. HMMT November, PUMaC Division B, CHMMC, MMATHS, Girls in Math at Yale, ARML and CMIMC have three matches or fewer, which shows nothing either way.

**What the matches can't see.** Most are easy or middling problems, so they say little about ratings above 2400. One person's judgment (Claude's) decided which pairs count as equally hard.

**What changed with the ratings.** The guide table and the medians above; the rating bands in the twelve textbooks; the order of 184 practice lists and 75 Challenge sets, by the rule in the Authoring Standard, §15.4; the ratings at which the app points a reader to Volume II and III (1800 and 2200, before 1600 and 2100); Arena's minutes for each problem; and the ratings from which a star is considered (Authoring Standard, §13). Arena's first problem is still near 1500, or near 800 for the easier start, which are now a little easier problems than before.

## PUMaC from the official results (2027-01-01 and 02)

PUMaC's results pages show each student's eight marks in every individual round from 2015 on, in both divisions. From 2016 on, the score weighs a problem by $1-\ln(\text{share of the field that solved it})$, so the number of students who solved each problem can be worked back: it comes out as a whole number to within 0.1. The pages of 2015 use fixed points, so their marks were counted. Each problem is rated by

$$A+295\ln\frac{n-s+1/2}{s+1/2}$$

for $s$ solvers among the $n$ students who solved at least one problem of the round. `python3 tools/pumac-results.py` does it, `--check` (in `gates.sh` and `check-problems.sh`) compares the ratings with [the counts](tools/data/pumac-solve-counts.json), and `--undo` puts back the old ratings, which are in the same file with their reasons.

| | Division A | Division B |
|---|---:|---:|
| 2016 to 2025: half the room solves it | 2200 | 1780 |
| 2015 | 2050 | 1700 |

**The slope, 295, is HMMT's.** It depends on how far apart the students of a field are, which was measured from the marks without using a rating: 228 in eight rounds of Division A, 231 in 20 rounds of Division B and 221 in nine rounds of HMMT February.

**Division A, 2200.** This is the level that the rounds of 2016 to 2018 had before (fitted the way HMMT's constant was). It is not HMMT's 2030. Three checks that don't rest on PUMaC's old ratings put it even higher: the blind judgments of 2027-01-01 (2300 to 2450), 12 problems with a close match that has a LIVE or HMMT rating (2280, give or take 130), and a simple model of a problem's text and solution, trained on the AMC and AIME or on HMMT and never on PUMaC (about 2400). By them the whole contest may still be 100 to 200 too low. Raising it would move a whole contest, which is the owner's decision (rule 5). These checks were made before the AIME came down and the AMC rose on 2027-01-02. Since then PUMaC fits beside them: five matching problems stand 80 below on average.

**One constant for all years.** It says that Division A is about equally strong every year. The text model supports that: it gives 2320 to 2560 for each year from 2016 to 2025, with no trend (give or take 45 each), and the gap between the divisions doesn't change either. The old estimates said otherwise. Read with these counts, they put 2016 to 2021 at 2120 to 2200, but 2023 at 1880, 2024 at 1780 and 2025 at 1650: the newer papers had simply been estimated too low. So most of 2022 to 2025 went up.

**2015 is lower.** There both the old ratings (2050) and the text model (2160, against 2410 for the other years) say that the field was weaker, in both divisions. It keeps the level of its old ratings.

**Division B, 1780.** The two divisions share 14 to 18 problems a year. On the 189 shared problems of 2016 to 2025 that at least three students solved in both, the odds of solving one are $e^{1.42}$ times as good in Division A, so B's constant is $295\cdot1.42=420$ lower (give or take 12). No old rating enters. A shared problem gets the rating from Division A. Division B's own count gives the same number to within 160 points on average, which also shows how exact one of these ratings is.

**What changed.** 332 problems and 179 copies were added to the 95 and 72 of the first run. Of the new ones, 255 went up and 75 down, by 230 upward on average. 2025 Division A rose most (590 on average), then 2024 (470) and 2023 (380).

**Kept, with their estimates** (`kept` in the data file): problems that the organizers withdrew (2015 Algebra A 2, 2020 Geometry A 3, 2024 Algebra A 2), problems whose official answer was wrong (2015 Combinatorics A 8, 2017 Number Theory A 7, 2021 Combinatorics A 8), one misprinted question (2021 Algebra A 8), and their copies. 2021 has no Geometry in the app.

**What to keep in mind.**
- With none to three solvers, a rating can be off by a few hundred points: one solver more or less moves it that far. A problem that nobody solved gets 3700 to 3900 in Division A, as unsolved HMMT problems do. The results only show that it is hard.
- Some problems are self-check in the app, because their statements leave something open. Their counts are for the official reading.
- 17 shared problems where the two divisions disagree by 300 or more are in [PUBLISHED-RESULTS.md](docs/PUBLISHED-RESULTS.md).
- 2014 and earlier years list only total scores, so those rounds keep their estimates.

## Odd ratings settled by their place (2027-01-02)

Almost all PUMaC ratings of 2015 to 2025 were estimates until the official results replaced them, so the old estimates can be tested. `python3 tools/rating-by-place.py` prints the tests. "Place" is the median real rating at the same division and question number in the other years, so no problem helps to predict itself. 77 ratings were changed, copies included; every old and new number is in [the data file](tools/data/rating-by-place.json).

| Test, against the official results | Problems | Off by, before | After | Lean, before | After |
|---|---:|---:|---:|---:|---:|
| Estimates of 3000 or more that stood 400 or more above their place, 2015 to 2020: keep three tenths of the distance | 29 | 456 | 248 | +435 | -8 |
| The November 2026 cuts, taken back | 238 | 588 | 267 | -575 | -19 |
| Papers estimated by judgment when they were new, 2022 to 2025: move the whole paper to its place | 254 | 276 to 584 | 189 to 328 | -239 to -570 | -209 to +72 |

- **The 19 PUMaC ratings of 2008 to 2014 that looked too high** went to their place plus three tenths of what they stood above it, for example 4000 to 3540 and 3450 to 2800. The share was fitted on one half of the years and tested on the other, both ways round (0.29 each time). It brought 20 of the 29 test problems closer, 7 of 13 in the weaker half, so a single one can still be off by 250 or more.
- **The ratings left out when the November cuts were taken back** now have the value from before the cut too, where there are no official results: 11 PUMaC problems, and the 2019 and 2022 BMT Geometry 10. Where that value would again stand far above the place, the first rule was used (2014 PUMaC Combinatorics A 7, 2017 BMT Geometry 8 and 9). Left alone: 2014 BMT Geometry 4 and 2017 BMT Geometry 6, already far above their place; 2015 BMT Analysis 9, where the printed question is easy; 2020 SMT Geometry 4 and 2024 SMT Discrete 2, which fit their neighbors; and the voided 2018 SMT General 25.
- **2026 BMT** rose as a whole, so the order inside each test stays: Algebra by 260, Discrete Math by 220, Geometry by 360. Its first estimates came from judgment alone, which comes out too low. Their average was 1910, against about 2170 for 2018 to 2025.
- **What the tests can't show:** BMT publishes no results, so its changes lean on a test made with PUMaC.

## Selection

1. Apply the contest and topic or card filters, then select one eligible appearance per recognized problem identity. The AMC 8 family includes its AJHSME years.
2. **Any** keeps every eligible rating. For a named difficulty, divide the inclusive integer range from the lowest to highest Elo in that pool into five intervals of similar width. Equal ratings stay together. Some intervals can be empty. When all ratings are equal, that rating falls in Medium.
3. In Topic and Card practice, draw without replacement from matching unattempted problems first. Saved Practice or mock answers, work on a Learn problem, and Arena attempts or explicit known marks count across aliases. Blank Practice slots and unanswered Arena results remain eligible as new. A statement must load or have an eligible external prompt to take a place in the set.
4. Fill remaining places from previously worked matches only once the available new matches are exhausted. Sample uniformly within each group. Show new matches first and sort each group by Elo, using the slug to break ties. Saved sets retain their selection and order.

For example, Very hard AMC 8 uses the upper Elo interval for the chosen AMC 8 pool. Changing the contest or topic recalculates its bounds. [Difficulty implementation](js/problem-difficulty.js) · [Filtered set browser check](tools/check-practice-history.cjs)

Topic and card sets draw from the selected contests. They admit automatically graded and documented self-check questions, exclude voids, and deduplicate recognized twins. Practice loads local prompts or links to the source paper. The mixed-source generator uses the same eligibility with its format, source and rating filters. Saved sets keep their problems, responses and difficulty label when ratings are refreshed. [Mock details](MOCK-CONTESTS.md)

Contest profiles on cards show the ratings of the card's problems (median, middle half and range) and the question number they usually sit at in each contest. Textbook exercises keep their own teaching order.

## Refresh and validation

```sh
python3 tools/import-live-ratings.py --refresh
python3 tools/import-live-ratings.py --check
```

The importer uses public embedded page data, needs no account/API key, caches under `/tmp/compmath-live-ratings` by default and accepts `--cache PATH`. It validates band counts, source totals, rating bounds, duplicate source identities and manual-reference validity before writing. `--check` compares a rebuild with the saved file without changing its retrieval date. A fresh import may legitimately change ratings, so review its diff and bump the data asset version before publishing. `tests/problem-difficulty.cjs`, which GitHub runs, covers the ratings and the selection; when to run a check yourself is in CLAUDE.md, "Publish a change".

## Personal Arena ratings

Placement is an untimed sequence of 15 problems (owner, 2026-12-11; it was 10). Five pairs alternate between easier and harder questions (350, 250, 150, 100 and 50 Elo either side), and five questions stay near the current estimate. New placement answers record the placement size. A placement finished before the change (10 problems, or 12 before that) keeps its baseline, and one still in progress extends to 15. Save and exit keeps the current question and all progress in the same placement session. Arena shows one problem at a time and updates its estimate from resolved questions before selecting the next. Some questions probe above or below the estimate. A first-try solve earns full rating credit, and a second-try solve earns half; multiple-choice questions are discounted for guessing, as below. It retains previous Arena outcomes when estimating the baseline from an upgraded record.

**An easier start (owner, 2026-12-24).** Before the first placement answer, "First problems" offers the AMC 10 level (the default) or an easier start for readers who are new to contests. The easier start draws the first problem near 800. A first-try solve moves the next target up 150, a miss moves it down 150 (not below 400), and a second-try solve keeps it. From the sixth problem on, the usual draw takes over. The estimate is not lowered: every answer counts against its problem's own rating, as always. The session records `easy`.

For a solver rating $R$ and an individual problem rating $D$, expected success is $p=1/(1+10^{(D-R)/400})$. Placement fits each result against its corresponding $D$, with a normal prior centered at 1500 Elo and standard deviation 600. A submitted set with no attempts does not establish a baseline. All four subjects start at the same provisional Elo.

After placement, each problem updates each tagged subject using $K(s-p)$. On a typed-answer question a first-try solve has $s=1$, a second-try solve has $s=0.5$, and an incorrect or blank answer has $s=0$. A multiple-choice question allows for guessing (owner, 2026-12-11): a first-try solve changes the rating by $0.5K(1-p)$, half the usual gain; a second-try solve by $-0.4Kp$, a loss of 40% of a miss's $-Kp$; and a miss by $-Kp$ as usual. A pure guesser on five choices gains only on problems with $p$ below about $0.13$. Placement fits the same signed results. Placement estimates and subject Elo updates have a floor of 0. A subject uses $K=64$ for its first 18 rated problems and $K=40$ thereafter. After six correctly answered rated problems, that subject leaves provisional status, which the app calls an early estimate. Overall Elo is the rounded average of the three lowest subject ratings. It stays provisional until all four subjects leave provisional status.

Easier subtracts 200 Elo and rounds down to a multiple of 50. At your level rounds to the next higher multiple of 50. Harder adds 150 to that. The Easier target bottoms out at 0. (In the code and in saved sets these are Warm-up, Matched and Stretch.) For example, at 350 Elo the targets are 150, 400 and 550. A subject set uses its subject rating. The draw favors problems within 100 Elo of the target and adjusts later selections to bring the average closer. Within the band, typed-answer questions come before multiple-choice ones, which are served only when no typed-answer question fits. When available within that band, one problem targets a topic with recent misses or second-try solves in Arena and Practice. It uses the nearest available problems when the band runs short. Only the placement mixes the subjects, and it also favors those with fewer attempts; a set after it is of one subject. The rated-set timer sums the minutes for each problem and keeps running when you leave the set. Below 1250 Elo a problem adds 3 minutes. From 1250, 1850, 2250, 2800 and 3400 Elo it adds 4, 6, 10, 15 and 20 minutes. (The first three lines were 1000, 1600 and 2200 until 2027-01-02; they rose with the AMC, so that nine problems in ten keep the minutes they had.) Results are applied in set order. Arena submits when the timer reaches zero or three seconds after the last question is resolved, whichever comes first.
