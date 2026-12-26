# Audits: contest problems

The audits of each contest's papers, answer keys, statements and figures. Moved here from [AUDITS.md](../../../AUDITS.md) on 2026-12-26, unchanged. Counts and "now" are of each entry's date.

## 2018 SMT diagnostics

The December 19 review completes all 55 appearances across Algebra, Discrete, Geometry and General. Four problems already had reviews. The other 51 appearances added 49 distinct reviews to the [register](../../../tools/data/diagnostic-reviews.json), bringing the total to 371 distinct problems across 453 appearances.

- General #7 repeats Discrete #1, and General #22 repeats Discrete #4. Each pair shares a solution, difficulty, topic filing and follow-up while retaining both paper links.
- Of the 49 new reviews, 17 raised the manual rating, 20 lowered it and 12 kept it. Each entry records its reasoning.
- [Grading notes](../../../tools/answer-keys/short-answers.md#source-discrepancies) cover the corrected radicals in Geometry #1 and #7 and the Practice ruling for General #25.
- Discrete #6 first exceeds 100 ways at 210 jellybeans whether the two jumps from 180 to 210 count once or twice. General #17 uses the convex covering hexagon intended by the published solution.

## Practice grading and answer-key audit

The final pass reconciled the full problem index with the live key registries. The 19,456 entries have 19,419 automatic grades, 20 voids and 17 self-checks. The final self-check review voided five printed questions with undefined results and the 2015 MMATHS probability question whose exact threshold is impractical to compute by hand. The remaining cases have review notes and are listed by problem. [Short-response audit and inventory](../../../tools/answer-keys/short-answers.md) · [Multiple-choice audit](../../../tools/answer-keys/README.md)

Validation covers every indexed grading disposition, every registered short-answer submission, mixed correct and incorrect alternatives, persisted grades and void behavior. The browser checks exercise a past-paper flow and verify that a voided slot requires no answer and appears in review. [Test and handoff instructions](../../../PLAN.md) (Current state, "Practice grading handoff")

## HMMT February (Step H)

### Coverage gaps and official-source issues, 2004 to 2020 (recorded 2026-11-13)

Codex added the 2018 to 2004 rounds and the 2011 two-subject papers (PRs #328 to #330, 450 paper references) and reported, as handoff notes, what no card or node covers and where the official papers are wrong. Each was filtered with common sense before a QUESTIONS row was opened (CLAUDE.md: propose what contests actually use).

**Raised as candidates:** P72, the continuous Intermediate Value Theorem (five problems); P73, polynomials over the integers mod $p$ (three problems, with Claude's 2020 A10).

**Recorded, not proposed** (each seen once, and not used on the AMC or AIME; the problem cites the nearest card or none): Motzkin numbers and noncrossing partial matchings (2008 C7); the Newton polytope (2012 A10); geometry of the high-dimensional cross-polytope (2012 G7); waiting times for overlapping patterns (2012 C7); circulant matrices and their Fourier eigenvalues (2016 A9); the smallest enclosing circle (2017 G3); the shooting lemma for an internally tangent circle and its arc midpoint (2017 G7); van Aubel's theorem on squares on the sides (2017 G9); two-recipient subset coverage (2016 C10); bitwise sum, OR and AND identities (2018 A8); binary digit-parity weighted sums (2009 C5); greedy Egyptian fractions (2010 A2); commuting polynomials (2010 A10). Squared face areas of a right-corner tetrahedron (2005 G7) is De Gua's theorem, which has a card (`de-guas-theorem`); the problem asks for exactly that theorem (the official route proves it by coordinates), so the card was added to its tags on 2026-11-13.

**Official-source errors, as reported** (our pages link the official paper and solutions unchanged; a reader should know): 2012 Algebra #9 gives 18 triples where there are 17; 2012 Geometry #6 says minimize where it means maximize; 2010 Algebra #7 lacks a nonzero hypothesis; 2010 Combinatorics #8 has an official correction; 2016 Combinatorics #4 counts the empty subset and #7 assumes positive labels; 2006 Combinatorics #10 read literally gives 113, the official 253 is for the intended reading; 2007 Combinatorics #4 has its $x$ and $y$ ranges swapped and 2007 Algebra #3 allows $x=y=0$; 2008 Combinatorics #1 is ambiguous between one slice and the whole cube; problem 18 of the 2011 Algebra/Geometry and Combinatorics/Geometry papers leaves the order of points ambiguous. Smaller slips in official proofs are in the PR descriptions.

**From Claude's lane (2019 to 2026):** the official 2024 Algebra and Number Theory #1 solution notes that it missed the case $s=t$, which gives $s=-6$ besides $29$; both answers were accepted at the contest. Our page links the official solution, which carries that remark.

**HMMT November (2011 to 2026), Claude's lane:** no source error was noticed while filing. The estimated years were checked against the rated ones (see CHANGELOG, 2026-11-13).

**Counting.** The 2011 papers have 60 references for 27 distinct questions (each subject pair is a separate paper with permuted numbering), and the 2004 committee question repeats one from 2007, so paper references, not distinct questions, are the unit of progress. **Decided (owner, 2026-11-13):** the calculus questions in the 2011 two-subject papers stay, although the separate Calculus papers are not added.

## ARML Individual

### Sources and coverage (recorded 2026-11-13)

ARML's public pages (`www.arml.com/ARML/arml_2019/page/index.php?page_type=public&page=4`) link two contest files: the 2009–2014 book (contests, Power and Local) and the 2019 booklet. The 2016, 2017 and 2018 booklets are on the same server under the same naming (`public_contest_files/<year>_contest_file/<year>_Contest_Final_Version.pdf`) though not linked; 2015 and 2020 on are not there under any name tried, and the site's book page mentions a 2015–2020 book that is not public. The earlier contests (1976 to 2008) are only in printed books. So the coverage is 2009 to 2014 and 2016 to 2019, 100 problems. ARML's notice on each page allows reproduction for non-commercial educational use and forbids posting entire contests; the app reproduces no statement or solution, only links the official file, opened at the round (`#page=`), the PDF pages checked by hand.

**Filing.** Each problem was read with its official solution (and alternate solutions) before filing. No new node or card was needed. Judgement calls: 2018 I-1 is factoring by grouping, which is the first identity on the SFFT card (`sfft`), so it cites that card; 2014 I-9 cites Lucas's Theorem, the official alternate route (the main route compares 7-adic valuations of a binomial ratio); 2017 I-10, a rhombus on the graph of $\lfloor x\rfloor - \{x\}$, cites only Floor Basics, since the rest is slope reasoning with no card. No source error was noticed.

### ARML Local (recorded 2026-11-13)

The 2009–2014 book also holds ARML Local, ARML's own local contest; its Individual round (10 problems a year) is filed from the book's problems and solutions, 60 problems. No later ARML Local contest is public. No new node or card was needed, and no source error was noticed.

## SMT subject tests

### Sources and coverage (recorded 2026-11-13)

`stanfordmathtournament.com/past-tests/problems` lists SMT 2011 to 2014 and 2018 to 2025; the pages for 2015 to 2017 and 2026 exist but hold no files. Each test is a pair of PDFs, `/pdfs/smt<year>/<subject>-problems.pdf` and `-solutions.pdf`, which the app links. The fourth subject changed name: Advanced (2011 to 2014), Discrete (2018 on), and in 2021 two tests, Combinatorics and Number Theory, in its place. Calculus (110 problems; no Calculus test in 2021) is filed under a new Calculus area, `alg.calc` (TQ21, added for the owner's request for all four tests). Most Calculus problems cite no card, since the collection has almost no calculus cards; they cite one only where the route really uses it (a derivative extremum, a symmetry pairing $x \to a - x$, a geometric or exponential series, an inverse-function substitution).

**Reading.** Every problem was read with its official solution. The 2024 solution PDFs lose their mathematics in text extraction (the formulas are in fonts without a character map), so 2024 was filed from the problem papers, which extract cleanly, and the solutions' prose. **Judgement calls:** three problems cite no card because none fits their route: 2013 Advanced #9 (a candle-timing puzzle), 2019 Algebra #9 (an increasing function whose compositions are arithmetic) and 2025 Algebra #10 (distinct roots of compositions of three linear maps). No new node or card was needed apart from TQ21, and no source error was noticed.

### SMT General test (recorded 2026-11-13)

The General test (25 problems in 110 minutes; 22 in 2021) is SMT's individual round for students who take no subject tests. It reuses subject-test problems: 63 of the 297 are word for word the same as a subject-test problem of that year, found by comparing statements (`difflib` ratio above 0.85 on the first 250 characters), plus 2023 #12 and the 2025 matches, done by hand because those PDFs extract poorly. A twin copies its subject-test problem's cards, nodes and rating, and its rating reason names the twin; like the 2011 HMMT two-subject papers, twins are counted once per paper in contest figures. 2025's General problems were read from the solutions PDF, whose text extracts cleanly where the problems PDF does not. Six General problems cite no card: 2012 #1, 2013 #1 and #2, 2014 #2 and 2025 #1 are one-step word or substitution problems, and 2025 #9 (counting the equations students build term by term) has no fitting card. No new node or card was needed.

## UMD HSMC Part I

### Sources and coverage (recorded 2026-11-13)

`mathcomp.math.umd.edu/past-contests/` posts Part I (25 multiple-choice questions, 75 minutes) and its solutions for 1997 to 2026, except 2020 (no contest) and 1997 (no solutions); 2003's paper is `2003p1.pdf`. The files sit in different upload folders, so `UMD_FILES` in `js/app.js` lists each year's exact path; the competition's addresses redirect to the university's file host and load. Part II is proof-based and is not added. The 1997 and 1998 papers extract as garbled text (fonts without a character map), so they were read from page images; for 1999 to 2003 the solution files' text did not split by problem, so those years were filed from the statements, checked against the posted answers where they could be read. Part I is a broad test written for every high-school level: ratings run from 700 (an easy AMC 10 question) to about 2400. 22 problems cite no card (one-step arithmetic or logic questions). No new node or card was needed, and no source error was noticed.

## Duke Math Meet

### Sources and coverage (recorded 2026-11-13)

`math.duke.edu/duke-math-meet` lists the past rounds. The Individual round is posted there for 2007 to 2022 (none for 2006). The contest's own archive, `dukemathmeet.org/archive`, posts 2023 to 2026 too, with official solutions; 2026 was added from it on 2026-12-25, its ten answers computed independently and equal to the official ones, and 2023 to 2025 (30 problems) followed the same day. All thirty answers were worked out independently. Twenty-eight agree. 2024 #1 is keyed 10 with a grading note, since the official 9 assumes that averaging two numbers into one keeps the sum; 2024 #3 was voided by the organizers because its lengths and its area contradict each other; 2007 and 2008 have 8 problems, later years 10. Solutions are posted for 2012, 2013 and 2019 to 2022 (2020 in one booklet with the problems); 2007 to 2009 have answer sheets only, which the app does not present as solutions; the other years have nothing. The older files moved from `services.math.duke.edu` to `sites.math.duke.edu`, so the app links the new address. The 2022 files have generic names (`Individual Round.pdf`, `Solution Booklet.pdf`); their contents were checked to be 2022's. The meet labelled 2013 was held in February 2014. Where no solution was posted, the filing follows the route the problem calls for, checked against the posted answer. Three problems cite no card: 2008 #3 (two ducks racing along curves), 2015 #9 (observers covering an interval) and 2022 #8 (a fire-blocking game). No new node or card was needed.

## CMIMC

### Sources and coverage (recorded 2026-11-13)

`cmimc.math.cmu.edu/math/past-problems` lists every individual test from 2016 to 2026. Its PDFs load inside a browser but return 404 to scripted requests, and a scripted bulk download was refused by the session's safety check as getting around the site's bot protection. The official papers and solutions for 2016 to 2022 are also kept, under the same file names, in the CMIMC website's source repository (`howard36/cmimc-official` on GitHub, `public/assets/docs/past-tests/`, last updated July 2022), which was read instead; every link the app builds was checked against the archive's own listing. 2023 to 2026 are not in that repository and no other official copy was found (a third-party transcription exists and was not used), so those years were skipped at the owner's word (2026-11-13: "skip cmimc"). The 2021 papers are scanned images; their solution PDFs carry the statements as text and were read from those. Each 2020 test's 11th question is an estimation question and is not filed. In 2021 and 2022 the Division 2 test repeats four Division 1 problems; those copy the Division 1 problem's cards, nodes and rating. The Computer Science tests (2016 to 2018) are algorithmic puzzles filed under the nearest counting and graph nodes. No new node or card was needed, and no source error was noticed.

## Math Prize for Girls

### Sources and coverage (recorded 2026-11-13)

The Advantage Testing Foundation's page `mathprize.atfoundation.org/resources` links each year's 20-question test and its solutions as PDFs at `/resources/past-tests/<year>/mathprize<year>problems.pdf` and `...solutions.pdf` (2009's names are capitalized, `MathPrize2009...`). There was no contest in 2020. 2026's solutions were posted later and are linked since 2026-12-25. The proof-based Math Prize Olympiad papers on the same page are left out. Every problem is read from the official solutions file (statement, answer and solution together), or from the test alone for 2026. Family Math Prize for Girls; a reference is "2019 Math Prize for Girls, Problem 7"; links come from `mathPrizePdf` in `js/app.js`, and every URL pattern was checked to return the PDF.

### Filing (2026-11-13, done)

All 340 problems, 2009 to 2019 and 2021 to 2026, are filed, tagged and rated. Ratings are author estimates on the collection's scale (the contest publishes no solve counts): Problem 1 near an AMC 10 middle problem (about 900 to 1400), Problem 20 near a mid-to-late AIME problem (about 2300 to 2900). Two problems cite no card because none fits the route: 2011 #14 (a minimax of a function linear in each variable, decided at the endpoints) and 2018 #8 (the area between two cosine curves, found from their symmetry about the midlines); neither is a card candidate. The browser checks (`check-browse`, `check-contest-page`, `check-contest-profile`) pass, and a 2019 problem page and year page were checked in both themes at 1280 and 375 px: both PDFs linked, no overflow, no KaTeX error.

**2026, checked against the official solutions (2026-12-25).** All twenty answers agree. Three filings changed: #4 cites Harmonic Addition instead of a derivative; #13 cites Pigeonhole Arguments instead of the Extremal Principle and is filed under the distance from a point to a line; #20 cites Eigenvalues instead of backward induction and is rated 2900 (it was 2700). #2, #7, #8, #12, #14, #15 and #17 stand. The next paragraph is the record from before.

2026's solutions were not posted then, so its problems were filed from the test alone; the paper numbers its instructions 1 to 4 like problems, and the reader was checked against the raw text so that Problems 1 to 4 are the real ones. The routes of Problems 1, 3, 5, 6, 9, 10, 11, 16, 18 and 19 were confirmed by computation: 46 ratios for #3; 20 permutations of seven with two inversions for #5; 9,600 triples for #6; the polynomial of #9 is (z + 1)^8 - z^8; #10 factors as -4 sin(t/2) sin 4t sin(7t/2); n = 200 for #11; #16 telescopes through 16n^4 + 4 = (4n^2 - 4n + 2)(4n^2 + 4n + 2); #18's matrix has 1 as its only eigenvalue, so M = I + N with N nilpotent; and #19 has 1,092 arrangements. The other ten (2, 4, 7, 8, 12, 13, 14, 15, 17, 20) are filed from a read of the problem, and their cards and ratings should be rechecked when the official solutions appear. 2026 #17 needs the area of a spherical polygon (Girard's angle-excess formula), which has no card; it cites the icosahedron card only, and Girard is not proposed as a card because contests at this level almost never use it.

## MMATHS Individual

### Sources and coverage (recorded 2026-11-13)

Yale Math Competitions' archive (`www.mmaths.org/archive`, a script-built page) serves each year's MMATHS Individual test and its solutions from `yalemathcompetitions-files.s3.amazonaws.com/mmaths_<year>_individual.pdf` and `..._individual_solutions.pdf` (2021 and 2022: `..._individual_key.pdf`, answers only). The archive itself notes that the 2014 test was overwritten (its solutions restate the problems and stand in for the paper, so a 2014 page links one PDF) and that all 2017 files are lost. Each test has 12 problems: 131 are filed from 2014 to 2016 and 2018 to 2025. 2016 #4 was thrown out at the contest ("Nobody received points for this question") and is left out. Family MMATHS; a reference is "2019 MMATHS Individual, Problem 4"; links come from `mmathsPdf` in `js/app.js`, and every file was downloaded once to check it.

### Filing (2026-11-13, done)

Statements were read from the solutions files, because the papers' two-column layout scrambles the problem order in extracted text (2015's #8, #9 and #12 came out misplaced, so that layout was not used). 2021 and 2022 have answer keys only, so their filings rest on a read of each problem (2021's key numbers Problems 4 to 12 as 13 to 21). 2023 #12's official solution reads "Full solution in progress"; its filing rests on a read of the problem. Two problems cite no card: 2014 #12 (a linear operator on functions, pinned down by its two properties) and 2021 #10 (a circle tangent to the circumcircle through the line OI, whose route was not settled without a solution). 2024 #10: the official solution names Wilson's theorem, but the fact it uses, C(an, n) congruent to a mod a prime n, is Lucas's theorem, and the problem cites the Lucas card. Ratings are author estimates, about 600 to 2800. The browser checks pass, and the 2014, 2016 and 2021 pages were checked in both themes at 1280 and 375 px; the 2016 year page lists 11 problems, without #4.

## Girls in Math at Yale, Individual round

### Sources and filing (2026-11-13, done)

The same archive (`www.mmaths.org/archive`) and file store hold the Girls in Math at Yale Individual round for 2019 to 2026, 12 problems a year: `gim_<year>_individual.pdf` (2022: `..._individual_round.pdf`), with full solutions for 2020 and 2024 to 2026 (`..._individual_solutions.pdf`) and answer keys for 2019 and 2021 to 2023 (`..._individual_key.pdf`). All 96 problems are filed, tagged and rated (author estimates, about 600 to 2600). The 2019 and 2021 papers are scanned images and were read as rendered page images; for the answer-key years each filing rests on a read of the problem. Three problems cite no card: 2019 #4 (a six-square dissection), 2019 #11 (a nested fraction, monotone in each variable) and 2021 #9 (independent cut choices between consecutive vowels); 2022 #11 also cites none, because no route could be settled from the answer key. Family Girls in Math at Yale; a reference is "2024 Girls in Math at Yale Individual, Problem 5"; links come from `gimPdf` in `js/app.js` and were checked against the downloaded file names. The browser checks pass, and the 2019, 2022 and 2024 pages were checked in both themes at 1280 and 375 px.

## Lehigh University High School Math Contest

### Sources and rating rule (recorded 2026-11-13)

Lehigh's mathematics department posts the contest for 1999 to 2026 (no contest in 2023) at `www.lehigh.edu/~dmd1/oldcontests.html`: one file a year, usually the exam with its solutions (2015, 2000 and 1999 have them separately; 2000's and 1999's exams are web pages). It is a two-hour individual test without calculators: 40 questions up to 2021, 30 in 2022 and 2024, 25 in 2025 and 2026. Family Lehigh; a reference is "2025 Lehigh Math Contest, Problem 7"; links come from `LEHIGH_FILES` and `lehighPdf` in `js/app.js`. Most years are annotated with how many students solved each problem, either the whole field (2021: 137; 2022: 114; 2024: 75; 2025: 106; 2026: 116, given as top 23 plus the other 93) or only the top students (2020: the top 82). Each rating is set from that count by 1500 + 300 ln((N - s + 1/2)/(s + 1/2)), with N students and s solvers, rounded to 10 and kept between 500 and 2900; for counts over the top students only, the intercept is 1700 and the floor 600, since those students are stronger than the field. With these constants the first problem lands near an early AMC 10 problem and the last near an early AIME one. Years without counts get author estimates. Where a count was missing in the file (2024 #7, #14, #24), the rating is an estimate.

### Filing (2026-11-13, done)

All years, 1999 to 2026 (no 2023), are filed: 1,020 problems. 1999, 2000, 2003, 2004, 2005 and 2007 have no counts and carry author estimates. 2001 (159 students), 2002 (181) and 2006 (187) count the whole field. 2019, 2006 and 2001 to 2003 are scans or garbled text and were read from page images, and 1999 and 2000 are web pages whose formulas are images, read from screenshots; 2002's solutions are headed "2001", a typo, since its problems mention 2002; 2019 counts the top 54 (1700 intercept), 2006 the whole field of 187 (the top 36 and 151 others). In 2010, 2011 and 2013 to 2018 the counts cover only the top scorers (54, 46, 72, 49, 49, 54, 55 and 56), so those years use the 1700 intercept; 2008 (257), 2009 (209) and 2012 (360) count the whole field. Where a count was missing from a file but present in its solutions (2008 #15, #16, #21, #32), it was read from there. Problems were read from the exam and its solutions. Three cite no card: 2020 #1 (one fraction) and 2024 #12 (two linear inequalities), whose routes use no card, and 2024 #2 cites only the estimating card. The 2026 problems were read from the "[n pts]" tags, because the exam's header is itself numbered. With the new filings Ptolemy's theorem outgrew the "mid-sized card" case of `tools/check-contest-profile.cjs` (8 to 29 problems); that case now uses Stewart's theorem, and the check passes.

## Utah State Math Contest

### Sources and filing (2026-11-13, in progress)

Weber State University posts the Utah State Math Contest's Junior and Senior exams with their solutions for 2006 to 2020 at `weber.edu/statemathcontest/exams.html`; each is 40 multiple-choice questions (30 or 32 in a few years). Three of the listed links are dead (they redirect to an error page), but every year and level has a working exam and solutions file; `UTAH_FILES` in `js/app.js` lists only the files that downloaded as PDFs. Family Utah State Math Contest, two papers a year ("2010 Utah State Math Contest Senior, Problem 28"). Many Senior problems repeat Junior ones; those pairs were found by text matching (a check reruns the matcher against each spec) and copy the Junior problem's cards, nodes and rating. Calculus questions (limits, continuity, derivatives) are left out at the owner's word (2026-11-13), so a Senior paper may list fewer than 40 problems: 2009 #36 and #39, 2010 #30, the 2014 Psi question 2017 Senior #11 (related rates) and #36 (shortest distance to a parabola), 2018 Senior #39 (an antiderivative), 2019 Senior #2, #7, #10, #13 and #20 (a derivative, related rates, a cycloid's area, minimizing a can's surface, a shrinking ball's rate) and 2020 Senior #26, #30 and #33 (a differential equation, the mean value theorem, arc length). Ratings are author estimates. All years from 2006 to 2020 are filed, 1,055 problems (2026-11-14); 2006 to 2008, 2012, 2013 and 2014 have 30 questions a paper. 2006 to 2008 and 2013 are scans, read from page images, with every answer worked and the doubtful ones checked against the official solutions; further calculus left out there: 2006 Senior #28 (a limit of an integral), 2007 Senior #16 (a limit) and #29 (an integral), 2008 Junior #25 / Senior #20 (the area under sin x), Senior #26 (a volume by integration), #28 (a power series) and #29 (differentiability), and 2013 Senior #21 (a derivative argument). Source slips noted in the reasons: 2013 Junior #5 / Senior #4's magic square is determined only with its diagonals; 2013 Senior #3's official answer (1000) counts a leading zero, the count being 900; 2008 Junior #20 / Senior #16's official 85 percent averages two possible coin purses as if equally likely. 2006 Senior #21's determinant (-240, so "none of these") and #14's cryptarithm were checked by computation. Six earlier set-diagram questions were refiled from Extremal subsets and set families to Two and three sets; Venn diagrams. 2014 is a themed exam; its shared Junior and Senior problems open with identical long introductions, so the twin matcher was overruled by comparing each pair's actual question, and the Psi-function question (a logarithmic derivative) is left out on both papers. In 2015 the Junior paper's Problem 2 ends with "1, 3, 7, and 9.", which the reader took for Problem 9; the real Problem 9 (a distance read off a graph) was found in the text. In 2017 the matcher missed three exact repeats (Senior 20, 32 and 37 are Junior 15, 25 and 38), added by hand; Junior 38 is a cube-root identity whose formula is set as graphics, read from the solutions. In 2019 the Senior paper's "less than 40." in Problem 26 was read as Problem 40; the real Problem 40 was found in the solutions.

## MATHCOUNTS (Step H, 2026-11-14)

The MATHCOUNTS Foundation posts only the latest year's Chapter and State competitions free (`mathcounts.org/pastcompetition`: Sprint, Target, Team and Countdown rounds, answer keys and solutions), replacing them each year; other years and the National competition are sold, and the Internet Archive was not reachable from the cloud session. The 2026 Chapter and State Sprint (30 questions) and Target (8) rounds are filed, 76 problems: "2026 MATHCOUNTS Chapter Sprint, Problem 4", families MATHCOUNTS Chapter and MATHCOUNTS State (MATHCOUNTS National reserved), the round in the paper toggle. Team and Countdown rounds are left out, as for other contests. The text was read from the official PDFs; every answer was compared with the official key, and the counting answers (Chapter Sprint #27 and #29, Target #5 and #8; State Sprint #14, #17, #22, #26 and #30, Target #4 and #5) were recomputed by brute force. Ratings are author estimates, Chapter from 200 to 1300 and State from 300 to 1600. The links (`MC_FILES` in `js/app.js`) name the 2026 files and will break when the foundation replaces them; the archive page link stays.

## MBMT, the Montgomery Blair Math Tournament (Step H, 2026-11-14)

The official archive (`mbmt.mbhs.edu/archive`) has two divisions a year, renamed each year, each with Algebra, Geometry, Counting and Number Theory rounds of 8 questions, for 2015 to 2019 and 2022 to 2026 (no individual rounds in 2020 or 2021): 640 problems, all filed. The page says the harder division is listed second; that holds except in 2015, where the Fermat rounds (listed second) contain Euler's easier problems verbatim and are therefore the Lower division (`MBMT_DIVS` maps each year's [Lower, Upper] names). Each Upper division repeats 20 or more Lower problems, matched by reading and copying the Lower filing. Solutions: 2015 has none posted, and the 2023 Lower (Bernoulli) Counting solutions PDF is damaged at the source; those answers were worked by hand, the counting and number-theory ones checked by computation (2015 NT 7 is 6/37 and NT 8 is 196). Statements whose text extraction lost exponents were read from the solutions (2026 NT 7 is about 20^26). Ratings are author estimates, the Lower division from 100 to about 1300 and the Upper to about 1700. Team, Guts and Fun rounds are left out. The problem pages' solution fallback was corrected at the same time: an archive contest without posted solutions now shows no solution link instead of its archive labelled as AoPS.

## Calgary Junior Mathematics Contest (Step H, 2026-11-14)

The University of Calgary posts the English papers and solutions of its Junior High School Mathematics Contest for 2004 to 2025 (no 2020) on its archive page; French versions and results are left aside. Each paper has Part A, 9 short-answer questions, and Part B, written solutions marked for completeness; only Part A is filed, as UMD's proof-based Part II was left out: 189 problems, "2025 Calgary Junior Math Contest, Problem 3" being A3. Statements and answers were read from the PDFs' text and the official solutions; the reasons give the route, and the arithmetic in them was checked (2025 A9 leaves DEF 6/25 of ABC, so 75; 2008 A9's perimeter is (2 + sqrt 2)^2 = 6 + 4 sqrt 2; 2004 A9's shorter diagonal is 2 sqrt 10). Ratings are author estimates from 100 to 1100, an easy AMC 8 problem to an early AMC 10 one. One tag was withdrawn while filing: 2007 A4, a game analysed backward from the end, does not use Strategy Stealing.

## Columbus State Invitational Mathematics Tournament (Step H, 2026-11-14)

Columbus State University posts the Individual test of its invitational tournament (50 multiple-choice questions in increasing difficulty; 54 in 2006, 30 in 2021 and 2022) with solutions for 2004 to 2022 on its tournament page; the ciphering rounds are left aside. 863 problems were filed for 2004 to 2022, then 2003 and 2002 (scans, with solutions) 2001, 1997, 1994 and 1993 (scans), 2000, 1999 and 1998 (no solutions for any of the seven, every answer computed here; 2000 #27 balances only if just the four gifts are wrapped, giving 19.95; 1998 #32's digit string could also end 6, 8, 5, 1, 7, but only 4 is offered; 1994 #41 is left out because its figure gives only BC = 150, and the angle that would match an answer, about 56.9 degrees, is no natural reading; 1993 #37, naming Euler, is history rather than mathematics and is left out) the same day, 1,310 in all, every year the department posts (1995 and 1996 are not posted), "2009 Columbus State Tournament, Problem 26" being question 26 of that year. Statements were read from the PDFs' text where it is clean and from rendered pages where it is not (the split misnumbers 2005 to 2009 and 2015, and 2022 is three scans read page by page); answers were taken from the official solutions where the reasons depend on them and otherwise computed, and every number in the reasons was checked by computation. A few results worth noting: 2009 #50 is A = 20 from 2 sin(A/2)(1 + 2 cos A) = 1; 2009 #42's altitudes 210, 195, 182 make a 13-14-15 triangle with area 22181.25; 2006 #34 counts 26 routes (the official solution); 2006 #39's stacking order is B, F, C, G, E, A, D, H; 2022 #18 means the conditional probability, 1/2 once the rays meet (they meet with probability 1/4), and 2022 #11 is 221. Questions that need calculus are left out (limits, derivatives, integrals, Riemann sums, a differential equation, and 2022 #25, which needs the arctan series; 2004 #49 and 2008 #48, tangent lines found by a double root, and 2005 #35, a supremum found by rationalizing, stay), as are three physics questions (2011 #49 and #50, 2022 #30). Ratings are author estimates from 200 to 1300, an easy AMC 10 question to a mid AIME one, the reason naming the test's length. Tags withdrawn or corrected while filing: Power of a Point on 2020 #14, the Roots of Unity Filter on 2017 #27 and 2010 #49, Simon's Favourite Factoring on 2009 #34 (it is a = 7b), and a wrong step in 2021 #2's reason before filing; the 2008 batch was first committed without its problems (a node id failed and a pipe hid the exit status) and was added in the next commit.

## CEMC Fermat Contest (Step H, 2026-11-14)

The Centre for Education in Mathematics and Computing (University of Waterloo) posts the Fermat Contest (Grade 11) and its solutions for 1998 to 2025 at standard addresses; 699 problems are filed, "2024 Fermat Contest, Problem 16" being question 16 of that year. Statements were read from the PDFs' text, with figures and garbled symbols checked against the official solutions; every answer was compared with the official answer, and the numbers in the reasons were checked by computation (for example 2018 #25 counts 4043 quadruples, 2016 #24 sums to 999999000, 2003 #25 has 7 values from (2a - b)(2a + b) = 6336, and 2002 #25 allows sixth edges 31 to 33 and 57 to 59). 2005 #25 is left out: the CEMC's own solutions say the question had a problem discovered after the contest. 2018 #15 and 2024 #16 are the same grid puzzle, filed under both years. No question needs calculus (2020 #25, a probability on the unit cube, is done with two pyramids). Ratings are author estimates from 100 to 1300, an easy AMC 8 question to a mid AIME one. Tags withdrawn while filing, before adding: Simon's Favourite Factoring on 2024 #22, the Binomial Theorem on 2024 #25, the number-of-divisors card on 2025 #11 and 2021 #25, the reflection principle and sum-of-two-squares cards on 2007 #22 and #25, and a parity card on 2023 #16; reasons with a wrong count (2023 #20, 2016 #24, 2008 #22) were corrected against computation before filing.

## CEMC Cayley Contest (Step H, 2026-11-14)

The Cayley Contest (Grade 10) comes from the same CEMC archive as Fermat, at the same kind of address; 700 problems are filed, every question of 1998 to 2025, "2003 Cayley Contest, Problem 25" being question 25 of that year. As with Fermat, statements were read from the PDFs' text and checked against the official solutions where symbols or figures were garbled, every answer was compared with the official one, and the numbers in the reasons were checked by computation (for example 2004 #25 has x = 44, 50 and 60, 2003 #24 counts 72 quadruples, 2002 #24 gives 3114 pi, 2001 #24 counts 36 palindrome pairs and 1998 #25 packs 11443 circles in 115 rows). Many Cayley questions repeat a Fermat question of the same year (PLAN item 16 lists them); these keep the Fermat filing so the two copies agree. Nothing is left out, and no question needs calculus (2015 #25 finds its maximum by completing the square). Ratings are author estimates from 100 to 1200, a little below Fermat. Reasons corrected against the official solutions before filing: 2004 #11, #12, #19 and #24 (#24's area is sqrt 15 x^2, not 15x^2) and 2004 #22. While filing, a check of the coordinate node Distance from a point to a line found 36 problems wrongly filed there; the refiling follows.

## CEMC Pascal Contest (Step H, 2026-11-14)

The Pascal Contest (Grade 9) completes the three CEMC senior-division contests: 700 problems, every question of 1998 to 2025, "2010 Pascal Contest, Problem 23" being question 23 of that year. Every paper and solution answers at the standard address except the 2024 solutions, which the CEMC keeps in its 2026 folder; `fermatPdf` links that one file there (checked in a browser). Statements were read from the PDFs' text and checked against the official solutions wherever symbols or figures were garbled (for example 2008 #10 puts P at -14, 2004 #24 asks about 3/7, and 2000 #10 runs from -sqrt 8); every answer was compared with the official one, and the numbers in the reasons were checked by computation (2023 #25 counts 3 066 364 lists, 2021 #24 gives 83, 2010 #23 needs the run 8975 to 8979, 2007 #24 finds 1832 and 2190 around 2007, 2005 #24 counts 42 perfect powers up to 1042). Many Pascal questions repeat a Cayley or Fermat question of the same year, and one repeats within Pascal (2017 #12 and 2025 #10); PLAN item 17 lists them, and each keeps the earlier filing. Nothing is left out and no question needs calculus. Ratings are author estimates from 100 to 900, an easy AMC 8 question to a mid AMC 10 one. Tags withdrawn before filing because the route does not use them include stars and bars (2023 #25), Last Digits of Squares and Cubes mod 9 (2022 #22, replaced by Finding the Period, and 2005 #18), the GCD-LCM product (2021 #18, 2020 #25, 2014 #25), the shoelace formula (2015 #21), the Fibonacci and period cards (2004 #19, #20) and the triple parametrization (2025 #13).

## UKMT Senior Mathematical Challenge (Step H, 2026-11-14)

The UKMT posts the Senior Mathematical Challenge paper and its solutions free for 2013 and 2015 to 2026; 2014 is listed without a file and older papers are sold, so they are not linked. The files sit in upload-month folders with irregular names, so `UKMT_SMC_FILES` lists all 26 (each downloaded and checked; 2013 has only the extended solutions). 325 problems are filed, "2025 UKMT SMC, Problem 3" being question 3 of that year. Statements and answers come from the official files: most years print the answers beside short solutions; 2013 and 2019 have an answer grid; the 2018 paper and short solutions use a scrambled font encoding, so 2018 was read from the extended solutions; and 2026 changed format, with integer answers for #23 to #25 (129, 140, 528). Reasons were checked against the official solutions and by computation where possible (for example 2025 #18's 405-cycle ending, 2023 #25's area 1/4, 2022 #25's volume (16/3) sqrt 23, 2016 #23's cube of side 14, 2016 #25's units digit 6). Nothing is left out: no question needs calculus, and the trigonometric graph questions (2023 #22, 2019 #19, 2026 #20) and the trigonometric area questions are kept. Ratings are author estimates from 100 to 1000, an easy AMC 10 question to an early AIME one. Tags withdrawn before filing because the route does not use them include completing the square (2020 #22), AM-GM (2017 #18, which uses only the definitions), working backwards (2017 #17), the GCD-LCM product (2021 #10), denesting (2019 #24), graph colouring (2026 #21) and an average-speed card that does not exist.

## UKMT Intermediate Mathematical Challenge (Step H, 2026-11-14)

The UKMT posts the Intermediate Mathematical Challenge paper and solutions free for 2015 to 2026 (2014 is listed without a file). An IMC is sat in late January or early February and is named by that year. `UKMT_IMC_FILES` lists the 24 files (each downloaded and checked), and `ukmtPdf` serves both challenges. 300 problems are filed, "2026 UKMT IMC, Problem 3" being question 3 of that year. Every year prints its answers beside short solutions, and the reasons were checked against them and by computation (for example 2026 #25's 21 of 35 day sets, 2023 #23's 36 + 72 = 108, 2019 #23's n = 3 and 4 with n = 9 failing the triangle inequality, 2019 #24's N = 17, 2018 #20's twelve-digit multiple of 72, 2015 #23's 112th place). Where the extracted text garbled a question, the official solution settled it: 2017 #24's factors are square roots, so the product telescopes to sqrt((n + 2)/2), and 2018 #25's distance is sqrt 3. Nothing is left out and no question needs calculus. Ratings are author estimates from 100 to 700, an easy AMC 8 question to a late AMC 10 one. Reasons corrected after filing: 2019 #4 (the list of times) and 2017 #13 (RS = 20/3 and PS = 25/3).

### Refiling: distance from a point to a line (2026-11-14)

A check of the 57 problems filed at `geo.coord.line.point` (Distance from a point to a line) found 36 whose route never measures a distance from a point to a line: fourth vertices of rectangles and parallelograms, midpoints and points dividing a segment, intercepts and points on a line, lattice points on a segment. Most were from the CEMC Fermat and Cayley filings; the rest from Columbus State, Utah State, Lehigh, UMD, Duke, Math Prize for Girls and SMT. They now sit at Distance and midpoint (`geo.coord.line.dist`), Slopes, intercepts and equations of lines (`geo.coord.line.slope`), Lattice points and Pick's theorem (`geo.coord.area.pick`), Rectangles and squares, Parallelograms and rhombi, Medians and the centroid, or The incircle (the two SMT incenter-coordinate problems). The two parallelogram fourth-vertex problems (1998 Fermat #3, 2011 Cayley #15) now cite Parallelogram Vertices Using Vectors. The 21 left at the node do use a point-to-line or line-to-line distance (or, for 2022 Math Prize for Girls #19, a pole and polar line).

### Retagging: the Pythagorean triple parametrization (2026-11-14)

The card Pythagorean Triple Parametrization is the formula (m^2 - n^2, 2mn, m^2 + n^2). Seven problems cited it while their routes only recognise or use a familiar right triangle (3-4-5, 5-12-13, 7-24-25), or the converse of the Pythagorean theorem: 2020 Columbus State #30, 2002 #9 and 2001 #30, 2012 Fermat #22, 2000 Fermat #17, 2019 Cayley #17 and 2000 Cayley #16. They now cite the Pythagorean Theorem. The parametrization stays on 2014 Columbus State #47 (generating the triples), 2003 Columbus State #50 (every triple gives a rational point) and 2005 Cayley #25 (scaled triples).

## CHMMC and the Caltech Math Meet (Step H, 2026-11-15)

Added at the owner's request with the official Individual rounds and solutions from `caltechmathmeet.org/problems`. Answers were checked by computation where practical (2026 #3, #4, #5, #7, #9; 2025 #1, #2, #3, #5; 2024 #1, #10, #15; 2022 #5, #8, #9, #10, #12, #15; 2021 #2, #3, #6, #12, #14). Findings:

- **2021 #14, official answer wrong.** The solution lists 93 among the primes 1 mod 4 (93 = 3 x 31) and leaves out 43 and 47, which divide 2021 and so make (2m + 1)^2 + 2021^2 divisible for 2m + 1 a multiple of them. A direct count gives 17 g-friendly odd n below 100 (1, the eleven primes 1 mod 4, 43, 47, 25, 65, 85); the reason records 17 and the error.
- **2025 #10:** the archive's solution says the answer is 6 and that 7 was accepted at the contest; filed with 6.
- **2025 #3:** the solution's last line ("floor(n + sqrt(n + 1)) at most 2025 exactly for n at most 1980") is loose (n = 1981 also satisfies that inequality), but a direct check of the original condition over all integer parts confirms 1980.
- **2012 Fall #6, official answer wrong.** The product of all pairwise distances of n equally spaced points on the unit circle is n^(n/2) (checked numerically for n = 2 to 9), rational for every even n and for the odd squares: 1027 values of n from 2 to 2013. The official 21 counts only the odd squares.
- **2013 #13 and #15:** the posted solution sheet answers different questions (a set of reciprocals; digits summing to n/57). The paper's questions were solved and checked: the continued fraction gives y = (27 + 21 sqrt 5)/82, sum 135; 133^5 + 110^5 + 84^5 + 27^5 = 144^5.
- **2014 #3:** the solution's shortcut formula ties group sizes 19 and 38, but counting blocked groups too (the opponent kept below 2/3) gives 696 votes at size 19, the official answer.
- **2012 Fall #7** (when a series converges) is left out as calculus. **2010 Fall #4 and #5** are 2013 #7 and #9 again and share their filings.
- **More checks by computation:** 2020 #2, #3, #5, #9, #11; 2019 #2, #6, #12; 2018 #2, #7, #9, #12; 2017 #2, #9, #10, #11, #15; 2016 #6, #15; 2015 #8; 2014 #6, #12, #14, #15; 2013 #2, #13, #15; 2012 Fall #6, #11, #15; 2012 Spring #1, #2, #8, #9, #12, #15; 2010 Fall #1, #3, #6, #7, #8, #10, #12, #13; 2010 Winter #13.
- **Reading:** `pdftotext -layout` drops pieces of formulas (2021 #3's last term read as "1"; 2021 #12's square root vanished); every paper is now read with `-raw`.

## UKMT Junior Mathematical Challenge (Step H, 2026-11-14 to 2026-11-15)

The same links and credits as the SMC and IMC. Questions shared with the IMC of the same year were looked for by text overlap; none of the high-overlap pairs is the same question. 2023 to 2026 filed; the rest follows.

## Utah State statements, 2018 to 2020 (2026-11-21)

Statements for 240 problems (Junior and Senior, 2018 to 2020) were read from the PDFs' text layer and checked against page images; 12 figures were cropped with generous margins and passed `edgecheck.py`. Source quirks kept as printed: 2019 Senior #26 (a) reads "412" (4^12 without its exponent), 2020 Senior #24 (choices (b) and (e) both print 17,280), 2018 Junior #22 refers to a drawing the posted paper does not contain. Obvious typos in the papers ("difference colors", "child?s") were corrected. Tags corrected while filing: 2020 Junior #9 (palindromes divide by 11, not a digit-sum problem), Junior #35 and Senior #9 (cereal toys: counting and surjections, not expected value), Senior #7 (helix: cylinder, not a cone), Senior #21 (the box volume is an AM-GM maximum, not a vertex form); 2019 Junior #27 and Senior #30 (complementary counting), Junior #34 (circle area), Senior #33 (Vieta's product of roots); 2018 Junior #23 and Senior #8 (Pythagorean theorem), Senior #16 (no card), Senior #31 (a continued fraction, not a linear equation).

## Figure edge audit (2026-11-21)

Every statement figure was scanned for ink touching an image edge (`edgecheck.py`). The CMIMC, Duke, MBMT, Calgary, Columbus, PUMaC, Utah, UMD, Lehigh, SMT, BMT and ARML figures were clean except three with stray text specks from the line above (CMIMC 2017 Combinatorics #10, Duke 2021 #7, MBMT 2018 Upper Counting #8), trimmed, and Duke 2021 #1, whose dashed laser ray runs past the corner by design. The 269 CEMC figures that touch an edge are tight crops of drawn figures; 102 with the longest touching runs were checked on contact sheets and none clips a label or a stroke.

## BmMT Individual Round (2026-11-21)

All 300 problems of the 15 Individual Round papers were read from the posted PDFs (text layer, with page images for the exponents and fractions the text layer drops: 2015 #4 is $10^{1/x}=x$, 2016 #17 is $20^{16}$ over $16^{20}$, 2017 #10 is $2017^{(2017^2)}$). 2018 #9 reads "three 3 candies" in the paper; it is given as three red candies. The 2012 and 2013 papers are headed Berkeley Math Tournament, Fall 2012 and BmMT 2013 and are filed with BmMT. The ratings run from about 100 (first problems) to 1100 (the last of each paper); no tree node, card or rating was copied from another contest. Questions checked while filing: the answers of 2012 #7 and #10, 2013 #20 and 2014 #11 were not worked out in full, so their routes are described only in general terms.

## Utah State statements 2009 to 2017 and removals (2026-11-22)

- **Read from page images** (the 2009 to 2012 papers are Word exports whose equations have no text layer; 2013 is a scan and was skipped). Every figure was cropped on solid white, with the statement text whitened out and the figure's own labels kept, and edge-checked (`tools/` working copies only; the app shows each on its white plate, which also looks right in dark mode). Doubtful characters were checked against zoomed crops (for example Senior 2011 #40, where the printed choices (b) and (d) are both 128sqrt3/3, kept as printed).
- **Tags corrected while reading:** 2014 Junior 3 and Senior 2 (a Venn diagram, not divisibility rules), 14 and 15 and Junior 16 and Senior 17 (the zeta series is not geometric; the psi-function sum telescopes), Senior 29 (no binomial probability); 2012 Junior 12, 19, Senior 15, 25, 27, 30; 2011 Junior 14, 38, Senior 5, 13, 30; 2010 Junior 5, 6, 15, 26, 32, 34, 39, Senior 9, 16, 17, 37; 2009 Junior 16, 39.
- **Removed at the owner's word:** Columbus State Tournament 1993, 1994 and 1997 to 2001 (350 problems; no solutions are posted before 2002) and Utah State Math Contest 2006 to 2008 (180 problems; poor scans and rough solutions). Ratings, paper links and the credit text were updated; no card or tree node depended on them (all gates and the regression suites pass).

## HMMT archive tag audit (2026-11-26)

Reconciled all 16 batches of the supplied *Problem-tag audit* against the 1,220 HMMT appearances from 1998 through 2026. The source card and topic lists agreed with the current database. Applied direct corrections using existing IDs, with 966 card updates and 150 topic updates across 981 appearances. Synchronized the shared 2011 February entries and five exact duplicate pairs from 1999 and 2001. Checked selected official solutions and written routes, including the tail-sum argument in 2020 February Combinatorics #7 and the floor groups in 2004 February Algebra #4. [2020 solution](https://hmmt-archive.s3.amazonaws.com/tournaments/2020/feb/comb/solutions.pdf) · [2004 solution](https://hmmt-archive.s3.amazonaws.com/tournaments/2004/feb/alg/solutions.pdf)

Conditional suggestions, proposed card extensions, and distinct alternate routes remain in the source audit. For example, the current bounce method covers rectangular grids, which leaves the triangular billiard in 1998 February Geometry #10 outside its scope. The general triangle-area formula in the proposed tags for 2019 February Geometry #4 is covered by the already-tagged area comparisons in the written solution. The 2001 February Geometry #2 key accepts both the central octahedron and the union of bounded regions, as documented in the grading notes. [Grading notes](../../../tools/answer-keys/short-answers.md)

- **1998 February Algebra #6 and #8.** Restore `a ≤ b` and the excluded endpoint `−9/2` from the organizer's printed statements. [Official paper](https://hmmt-archive.s3.amazonaws.com/tournaments/1998/feb/alg/problems.pdf)
- **2001 February Algebra #1 and Advanced Topics #1.** Void both appearances. Factoring the fourth-power difference using the given sum gives `x − y = 4/3`. The given sum and sum of squares also give `(x − y)² = 3`, which is inconsistent with that value. [Official algebra solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2001/feb/alg/solutions.pdf)
- **2001 February Advanced Topics #3.** Void the coefficient-sum question. The nonconstant factor with constant term 1 cannot divide a monomial. [Official solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2001/feb/adv/solutions.pdf)
- **2001 February Algebra #9 and Advanced Topics #8.** Grade 9. Equal exponents `x = y` are forced by divisibility and yield `n = 2` and `z = x + 1`. The allowed values of `z` run from 2 through 10. [Official algebra solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2001/feb/alg/solutions.pdf)
- **2010 February Algebra #7.** Void the question. With `a = b = c = 0`, choosing `x = 0` gives `yz = 67` and `xyz = 0`. Choosing `x = 1` gives `yz = −1942` and `xyz = −1942`. In each case `y` and `z` are the roots of the quadratic with the required sum and product, and none of the three denominators is zero. [Official paper](https://hmmt-archive.s3.amazonaws.com/tournaments/2010/feb/alg/problems.pdf)
- **2012 February Algebra #9.** Grade 17. Equating the two coefficients using Viète's relations gives candidate angles `kπ/7` for `k = 1,…,6` when `tan y` is repeated, odd multiples of `π/8` when `tan 2y` is repeated, and `kπ/9` for `k = 1,…,8` when `tan 3y` is repeated. Comparing the 18 root multisets by their angles modulo `π` identifies one duplicate pair. Both `π/3` and `2π/3` give `x⁴ − 3x²`. [Official solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2012/feb/alg/solutions.pdf)

## BMT problem audit, 2013 Geometry and 2014 individual rounds (2026-11-26)

Solved and checked the 30 indexed short-answer questions on these three papers. The 2014 booklets publish numerical keys for these questions. The checks below derive those results independently. The 2013 Geometry booklet also has worked solutions, which were compared with an independent route for each question. Elo entries are author estimates. Revisions use the required insights and calculations, with the recent 2,400 estimate for 2014 Geometry #7 and the app's other BMT problems as references. The 2014 keys required one correction and five voids, while the 2013 paper required one further correction. Two corrected problems now have original in-app solutions. [2014 Analysis paper](https://berkeley.mt/archives/bmt-2014/AnaS2014.pdf) · [2014 Analysis key](https://berkeley.mt/archives/bmt-2014/AnaS2014A.pdf) · [2014 Geometry paper](https://berkeley.mt/archives/bmt-2014/GeoS2014.pdf) · [2014 Geometry key](https://berkeley.mt/archives/bmt-2014/GeoS2014A.pdf) · [2013 Geometry paper](https://berkeley.mt/archives/bmt-2013/GeoS2013.pdf) · [2013 Geometry solutions](https://berkeley.mt/archives/bmt-2013/GeoS2013S.pdf)

### 2014 Analysis

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Put $t=2^x>0$. The quadratic $t^2-4t+3$ has roots 1 and 3, giving the printed pair $0,\log_2 3$. Tag repeated-block substitution. | 1,390 |
| 2 | Divide the cubic by $x-2$. The quotient $x^2-7x+8$ has positive roots on opposite sides of 2, so the smallest is $(7-\sqrt{17})/2$. | 1,460 |
| 3 | The train covers 12 miles. Eleven markers span 10 gaps. Placing one omitted marker on either side of the 11 observed ones gives the other bound of 12 gaps. With closed observation endpoints the spacing range is $(1,6/5]$. Open endpoints give $[1,6/5)$. A half-open interval excludes both endpoints of that spacing range. The published $1/5$ is the difference of the infimum and supremum. Void the requested difference of attained extrema and tag fencepost counting. | 1,710, voided |
| 4 | The five roots sum to 20, so the middle root is 4. With common difference $d$, the shifted polynomial is $f(4+t)=t(t^2-d^2)(t^2-4d^2)$. Thus $f(8)=-f(0)=-24$. Tag oddness and file with shifted roots. | 2,450 |
| 5 | Divide both numerator and denominator by $\sqrt{x}$. The result tends to $1/(1+1)=1/2$. One scaling step gives the limit. | 1,500 → 1,050 |
| 6 | Substitution at $1,-1$ gives $4f(1)+2f(-1)=2$ and $2f(1)+4f(-1)=0$. This gives $f(1)=2/3$. At 2, $4f(2)+4f(1)=9$, so $f(2)=19/12$. Tag elimination and rate it as a short substitution cycle. | 2,560 → 2,100 |
| 7 | Relative to 4, the four root sums are $i(\pm\sqrt{18}\pm1)$. Pair opposite signs in the product at 4 to obtain $(18-1)^2=289$. Tag the difference-of-squares simplification. This is a direct conjugate pairing. | 2,830 → 2,280 |
| 8 | The even prefix at $n=0$ requires $f(0)=4-e^{-1}\in(3,4)$, inconsistent with integer values. Under a real-valued repair, summation by parts gives half the sum of the weighted prefixes. The odd log prefixes cancel by shifting the index, and the even prefixes form a geometric series giving the published value. Void the printed problem. | 3,160, voided |
| 9 | Set $u=xt$, so $x^{3/2}I(x)=\int_0^\infty\sqrt{x+u}\,e^{-u}du$. Replacing $\sqrt{x+u}$ by $\sqrt u$ changes the integral by at most $\sqrt x$. Its limit is positive and finite, forcing $\alpha=3/2$. One scaling and a uniform bound set the difficulty. | 3,300 → 2,900 |
| 10 | First-order shifts give centers $-1-5\cdot10^{-7},10^{-6},1-5\cdot10^{-7}$. Exact rational evaluations give opposite signs at the two half-rounding cutoffs around each center. The disjoint brackets contain all three cubic roots, certifying $(-10^8-50,100,10^8-50)$. The shared approximation and three bracketing checks support the revised estimate. | 3,100 → 2,800 |

### 2014 Geometry

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The apothem is $s\sqrt3/2$. Divide the incircle area $3\pi s^2/4$ by the hexagon area $3\sqrt3s^2/2$ to get $\pi\sqrt3/6$. | 1,390 |
| 2 | Reflection through $OB$ exchanges $A,C$, making $P$ the midpoint of $AC$. Triangle $OPC$ is half an area-$\sqrt3$ center triangle. Add the full center triangle $OCD$ to get $3\sqrt3/2$. Tag the reflection symmetry. | 1,590 |
| 3 | Write $BC=c$ and $CD=t$. The two right triangles with altitude $AD$ give $AC^2=2ct$. The circle gives a right angle at $E$ and the altitude projection gives $CE^2=ct$. Hence $CE=\sqrt2$. Use the diameter and hypotenuse-projection cards. | 1,920 |
| 4 | A sphere of radius $r$ has cross-section center at most $6-r$ from the axis, so the axial gap for radii $r,s$ is at least $\sqrt{(r+s)^2-(12-r-s)^2}$. Middle radii 3, 4, and 5 give lower bounds $9+2\sqrt6+4\sqrt3$, $8+2\sqrt6+6\sqrt2$, and $7+4\sqrt3+6\sqrt2$. The first is attained with signed radial positions $2,-3,1$ in radius order $4,3,5$. Both consecutive pairs touch and the outer axial gap exceeds 9. Correct the key and tag distance bounds and construction. | 3,160 → 3,000 |
| 5 | A center tangent to 100 faces must choose one side per coordinate. Its distance to the cube's center is $10(1/2-r)=2r$, forcing $r=5/12$. All corner choices would be occupied, so neighboring centers are $1/6$ apart, less than the diameter $5/6$. Void and use the squared-distance card. | 3,100, voided |
| 6 | Place $A=(0,0)$, $B=(5,0)$, $C=(5,5)$ and $E=(5/2,0)$. The line is $y=2x-5$. The circle gives $5x(x-4)=0$. The point on the segment is $(4,3)$, one unit from $BC$. The resulting quadratic factors directly. | 2,080 → 1,820 |
| 7 | Set $AE/AD=t$. Along $BE$, the fractions from $B$ to $F,G$ are $1/(1+t)$ and $1/t$. The segment order requires $t\ge1$. From $BF=EG$, obtain $1/(1+t)=1-1/t$ and $t=(1+\sqrt5)/2$. The key and the recent estimate agree with the verified route. | 2,400 |
| 8 | Since $D$ bisects arc $AC$, $OD$ is perpendicular to $AC$. The diameter gives $BC\perp AC$, so $OD\parallel BC$. Adding triangle $DBC$ to the circular segment cancels the subtracted triangle $OBC$ because they share a base and height. The resulting $45^\circ$ sector has area $9\pi/2$. Tag the diameter and equal-height comparison. | 2,560 → 2,250 |
| 9 | With $A$ at the origin and the equilateral triangles external, write $B'=\omega C$ and $C'=\overline\omega B$ for a unit $60^\circ$ rotation $\omega$ in the appropriate orientation. Then $BB'$ and $CC'$ have directions related by $-\omega$. The distance from $C$ to line $BB'$ is $5\sin60^\circ>4=BC$. Void the question and tag the rotation that gives the contradiction. | 3,220, voided |
| 10 | Enumerating the 256 equiprobable subsets gives $825/128$ under independence. The full octagon has area 14. Showing all eight points together half the time and none otherwise preserves the printed marginals and gives expectation 7. Void the underdetermined model. | 3,400, voided |

### 2013 Geometry

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | $a^2+b^2=121$ and $ab=24$ give $(a+b)^2=169$. The perimeter is 26. The app already accounts for the published semiperimeter. | 1,330 |
| 2 | Both tangent centers lie on the internal bisector and are at twice their radii from the vertex. The correct equation is $84-2r=42+r$, so $r=14$. The published 21 makes the centers only 42 units apart for radii summing to 63. Correct the key. | 1,620 |
| 3 | The unit tetrahedron has circumradius $\sqrt6/4$. The cosine law gives $\cos\angle AOB=-1/3$, so the sine is $2\sqrt2/3$. | 1,920 |
| 4 | The equations $a^3=6b^2$ and $a^2=b$ give $a=1/6,b=1/36$. Thus $6a^2/b^3=7776$. The app already uses the corrected key. The work is a short substitution. | 1,890 → 1,650 |
| 5 | Center the chord at the origin and use $\cot\angle APB=(x^2+y^2-1/4)/|y|$. The $120^\circ$ bound gives two equal minor segments of radius $1/\sqrt3$ and central angle $120^\circ$. The sum is $2(\pi/9-\sqrt3/12)=2\pi/9-\sqrt3/6$. This accounts for a factor-of-two slip in the solution's intermediate expression. | 2,190 |
| 6 | Cyclic angles give similarity ratio 2 between the two exterior secant triangles. Taking $x=XA,y=XB$, solve $x+5=2y,y+11=2x$ to get $x=9,y=7$. The published solution interchanges the two names. Heron's formula on sides $4,7,9$ gives $6\sqrt5$. Add the cyclic-angle and elimination tags. | 2,500 → 2,300 |
| 7 | Let $p=AP$ and $q=AQ$. Half-area gives $pq=6$, and the distance expression becomes $p+9/p$ for $2\le p\le4$. AM–GM gives 6 at $p=3$. The upper inequality reduces to $(p-2)(p-9/2)\le0$, with equality at 2. Continuity yields $[6,13/2]$. Add the area and attained-bound tags. | 2,670 → 2,220 |
| 8 | Put $B=(0,0)$, $A=(1,0)$, $C=(0,1)$. The incenter and excenter are $(r,r),(R,R)$ with $r=1-\sqrt2/2,R=1+\sqrt2/2$. The second triangle has right-isosceles leg $2R-1$, so its incenter is $(-\sqrt2/2,2+\sqrt2/2)$. The determinant gives area $1+\sqrt2$. This route bypasses an inconsistent length in the printed derivation. Tag the coordinate route. | 2,990 → 2,710 |
| 9 | Miquel puts $X$ on circle $AEF$. The side lengths of $ABC$ are $20,21,29$, so $\angle A=90^\circ$. With $AE=AF=10$, the diameter is $EF=10\sqrt2$ and the radius is $5\sqrt2$. The converse Pythagorean theorem identifies the right angle in one step. | 3,220 → 2,520 |
| 10 | The intended proof projects a harmonic quadruple. Independently, put $D=(0,0),B=(-10,0),C=(11,0)$, $A=(-5/21,20\sqrt{143}/21)$, and incircle center $(0,5\sqrt{143}/13)$. Intersecting $AD$ with that circle and projecting the contact points through $T$ gives $E'=(440/19,0)$ and $F'=(-440/23,0)$. The signed reciprocal difference is $-1/110$ and the absolute value explicitly printed on the paper is $1/110$. Tag the tangent-length step. | 3,520 → 3,150 |

## BMT problem audit, remaining 2013 papers and 2015–2016 individual rounds (2026-11-26)

Independently solved the 70 indexed short-answer questions on these seven papers and checked them against the displayed statements and the organizers' papers and keys. This completes the audit through 2016. The review uses the published paper when it differs from the solution booklet. Elo changes reflect the route described in each row and remain author estimates.

### 2013 Analysis

[Problem paper](https://berkeley.mt/archives/bmt-2013/AnaS2013.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2013/AnaS2013S.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Add the two sums containing $a$ and subtract the third to get $2a=53$. | 980 |
| 2 | Cauchy gives $(x^2+y^2)^2\le2(x^4+y^4)=2$, attained at $x^2=y^2$. The maximum distance is $2^{1/4}$. | 1,710 → 1,490 |
| 3 | After division by $x$, the numerator tends to 2 and the denominator to $3-(-3)=6$. The limit is $1/3$. | 1,500 |
| 4 | Write $z=x+iy$. The imaginary equation is $y(2x-1)=0$. With $y=0$, $x=0$ or 1. Otherwise $x=1/2$ and $(y+1/2)^2=0$. The moduli are $0,1,1/\sqrt2$. | 1,950 → 1,740 |
| 5 | The power series is $(1+x)^{-2}$ on $|x|<1$. Its left limit at 1 is $1/4$. | 2,300 |
| 6 | Set $t=2\cos(\pi/7)=z+z^{-1}$ with $z=e^{i\pi/7}$. Divide $(z^7+1)/(z+1)=0$ by $z^3$ to get $t^3-t^2-2t+1=0$. Neither $1$ nor $-1$ is a root, so the cubic is irreducible. Substituting $t=-2$ and dividing by 8 gives $-7/8$. | 3,050 |
| 7 | For $a=\sqrt{y/3}$, the expression $x^3-xy+2a^3$ factors as $(x-a)^2(x+2a)$ and is minimized at $x=a$. Thus the smallest feasible $y$ satisfies $1-y^3-2(y/3)^{3/2}=0$. Solving gives $y=\sqrt[3]{29-4\sqrt7}/3$. | 3,280 |
| 8 | At $x=1$, the runner is at $y=\sqrt{5/2}$ and has $x'=4y/\sqrt{25+16y^2}$. The clockwise bearing rate about $(1,0)$ is $x'/y=4/\sqrt{65}$. | 2,200 |
| 9 | The function $\sqrt{1-(1-x)^3}$ has inverse $1-\sqrt[3]{1-x^2}$. Their integrals on $[0,1]$ sum to 1, canceling the first and last terms as printed. The two powers contribute $3/5-2/5=1/5$. | 3,300 → 2,850 |
| 10 | For $t=1/x$, divide each iterate by $x^3$. The recurrence becomes $g_1(t)=|1-t|$, $g_{n+1}(t)=|g_n(t)-1|$. It has a linear tail $t-n$ and alternating values 0 and 1 at the consecutive integer corners. The positive corner sums are over even $j$ for odd $n$ and odd $j$ for even $n$, each with weight $j^{-3}$. Their limiting ratio is $1/7$. | 3,400 |

### 2013 Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2013/DisS2013.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2013/DisS2013S.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The first two remainders combine to $n\equiv106\pmod{225}$. The candidates in range are 556 and 781, of which 781 is odd. | 1,230 |
| 2 | A shared factor can be 2 or 3. There are 32 rolls with both sum and product even and 13 with both divisible by 3. Six orders of $(1,2,3)$ are counted in both. Thus $(64-32-13+6)/64=25/64$. | 1,590 |
| 3 | With $m$ steps there are at most $2^m$ distinct subsets of step amounts, including the empty subset. Represent every pile in binary to attain the bound with 11 steps. | 2,080 |
| 4 | The iterate is $2+2^k(x-2)$. Fermat reduces the power for $k=2013$ to $2^3$ modulo 2011, giving $2005$. | 2,130 |
| 5 | For $0<k<2013$, the selected roots are the nonprimitive ones. There are $2013-\varphi(2013)=813$, and conjugate pairs cancel their unit factors. For the printed range, $k=0$ selects all roots and the product is $2^{2013}$. Practice retains both accepted readings. | 2,780 |
| 6 | Append HTT to a length-nine string avoiding HTT. Earlier occurrences cannot overlap the final pattern. After the first H, all remaining T's must be nonconsecutive, so the prefix count is $1+\sum_{j=0}^8 F_{j+2}=143$. Divide by $2^{12}$. | 2,780 → 2,530 |
| 7 | It suffices to represent 32 as $3m+xn$ because 18 is already a multiple of 3. For $x\equiv2$ modulo 3 the least possible $n$ is 1, giving $x\le32$. For $x\equiv1$ the least $n$ is 2, giving $x\le16$. The two arithmetic sums total 238. | 2,720 → 2,420 |
| 8 | Average the conditional means $(j-1)/2$ for $1\le j\le21$ with the absorbing case $j=0$. This gives $105/22$. | 2,130 |
| 9 | From residue 0, at each step add $\pm3,\pm11,\pm61$ modulo 2013 to the current frontier and discard previously reached residues. The first 22 layers after 0 reach 2,000 more residues. Layer 23 reaches the last 12, including 947, so the diameter is 23. | 3,220 |
| 10 | Assign each maximal prime power dividing $k$ to a cycle whose length it divides. The product of the powers assigned to a cycle is at least their sum. Separate cycles attain the lower bound, and for $k=1$ one fixed point suffices. Use self-check and show the general solution. The booklet's 75 applies to $k=2013$. | 3,100 |

### 2015 Analysis

[Problem paper](https://berkeley.mt/archives/bmt-2015/AnaS2015.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2015/AnaS2015S.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The binary expansion of $24.375$ has four nonzero digits, at exponents $4,3,-2,-3$. Any repeated exponent would carry and reduce the number of digits, so the exponents are forced and their product is 72. | 1,860 |
| 2 | Multiplying by $1+x+x^2+\cdots$ makes the $x^{2015}$ coefficient $1+\cdots+2016=\binom{2017}{2}$. | 1,800 → 1,570 |
| 3 | Subtract the first two equations to get $(x-z)(x+z)=24$. The same-parity factor pairs give $|x|=7$ or 5. The first equation excludes 7 and then gives $|z|=1,|y|=2$. The last equation fixes the signs up to overall negation, giving $(5,-2,1)$ and $(-5,2,-1)$. | 1,980 |
| 4 | From $a_3=u,a_4=v$ the repeating tail is $u,v,v-u,-u,-v,u-v$. The requested sum is $1+2v$, with $v$ free because the recurrence starts at 3. Void the printed problem. | 2,290, voided |
| 5 | Completing the square yields a unit circle centered at $(2,0)$. The extreme squared distances are 9 and 1, so their difference is 8. | 1,890 → 1,600 |
| 6 | If $m$ is the middle root, reciprocation reverses the progression and divides it by $m^2$. Thus $m^2=180/20=9$. The root product is $m^5$, so $|D|=243$. | 2,340 → 2,130 |
| 7 | The sum is $\operatorname{Re}(1+i)^{75}$. Powers of $(1+i)^4=-4$ reduce it to $(-4)^{18}(1+i)^3$, whose real part is $-2^{37}$. | 2,500 |
| 8 | For the roots $\alpha,\beta$ of $t^2-t-1=0$, the product over seventh roots of unity equals $-(\alpha^7-1)(\beta^7-1)=\alpha^7+\beta^7$. The power sums obey $s_n=s_{n-1}+s_{n-2}$ from $2,1$, so $s_7=29$. | 3,160 → 2,830 |
| 9 | Each radical is at most $n$, so the printed sum after division by $n^3$ lies in $[0,1/n]$. The key remains zero. | 2,600 → 1,250 |
| 10 | For $I=\int_0^{\pi/2}\ln\sin x\,dx$, reflection gives the same integral with cosine. Adding gives $2I=I-(\pi/2)\ln2$ by the double-angle identity and symmetry of sine on $[0,\pi]$. Adding the $\ln4$ term yields $(\pi/2)\ln2$. | 3,000 → 2,650 |

### 2015 Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2015/GeoS2015.pdf) · [Official key](https://berkeley.mt/archives/bmt-2015/GeoS2015A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The two bisected angles sum to $(180^\circ-80^\circ)/2=50^\circ$. Thus $\angle BDC=130^\circ$. | 1,180 |
| 2 | With outer circumradius 1, place one vertex at $(1,0)$. The overlap has vertices such as $(1/2,1/(2\sqrt3))$ from intersecting the sides of the two equilateral triangles. Its regular hexagon has circumradius $1/\sqrt3$, giving area ratio $1/3$. | 1,620 |
| 3 | The altitude to $BC$ is at most $AM=3$ and equals 3 when $AM\perp BC$. The maximum area is $9\cdot3/2=27/2$. | 1,680 → 1,400 |
| 4 | For the sum $s$ of the radii, the center distance gives $(18-s)^2+(25-s)^2=s^2$. The roots are 13 and 73. The radii are each at most 9, and equal radii $13/2$ fit, so $s=13$. | 1,980 |
| 5 | The fourth vertices are $(1,1),(1,-1),(-1,1)$ from the three choices of opposite vertex. The resulting triangle has area 2. | 1,710 → 1,460 |
| 6 | Write points on the line as $(14t,5t,2-2t)$. The sphere equation reduces to $225t^2-4t=0$. The second point is $t=4/225$, giving chord length $15t=4/15$. | 2,030 → 1,850 |
| 7 | Reflect $A$ through the plane to $A'=A-\tfrac23(1,1,1)$. Segment $A'B$ meets the plane and is shortest, with squared length $10/3$. | 2,400 |
| 8 | Scale to the unit circle. The area is at most half the product of the two diagonals, hence at most 2. Equality forces perpendicular diameters and a square. The next vertex after scaling back is $(-\sqrt3/2,1)$. | 2,720 → 2,440 |
| 9 | The diameter makes $F,E$ the orthogonal projections of $C,B$. In unit side directions $u,v$ from $A$, $F=(4/3)u$, $E=(4/\sqrt{10})v$, and the median runs along $3u+\sqrt{10}v$. Comparing the two coefficients of the affine intersection with $EF$ gives $EX/XF=9/10$. | 3,100 → 2,600 |
| 10 | For a tangent circle of radius $r$, the square of the distance from the contact point to any point on the circle is $2r$ times its height above the tangent. The height ratio is $2\sin C/\sin B=8/5$. With $L=BC=\sqrt{21}$, equal powers give $(L-BD)^2-2BD^2=2$. The root $BD=2\sqrt{10}-\sqrt{21}$ lies on the segment and the two distances satisfy $5ED^2=8FD^2$ there, so a circle through both points exists. Keep the published answer and replace the earlier rationale that rejected the configuration. | 3,160 → 2,580 |

### 2016 Analysis

[Problem paper](https://berkeley.mt/archives/bmt-2016/AnaS2016.pdf) · [Official key](https://berkeley.mt/archives/bmt-2016/AnaS2016A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Factor the difference of cubes. The gap is one, leaving $1001^2+1001\cdot1000+1000^2=3003001$. | 880 |
| 2 | Substitution verifies $2^{16}$ and $16^2=2^8$ for $(x,y)=(16,2)$. The prompt asks for one pair. | 1,520 |
| 3 | The runner covers $1+1/2$ miles along the ground at 100 mph. In that time Steve moves $10(1.5/100)=3/20$ mile along the train. | 1,620 |
| 4 | If $N$ is even, the endpoint sum gives $r^{N-1}=16384$. The odd-minus-even sum gives $(r^N-1)/(r+1)=13107$. These give $r=4$ and $N=8$, which satisfy both totals. | 2,130 |
| 5 | Each pair of complementary angles contributes $t/(1+t)+1/(1+t)=1$. The 44 pairs and the $45^\circ$ term give $89/2$. | 1,950 → 1,640 |
| 6 | The closed curve $xe^y-ye^x=0$ cannot approach $(1,-1)$ because its defining expression is $e^{-1}+e>0$ there. The printed assumption is inconsistent. Void. | 2,700, voided |
| 7 | The 22 linear factors have coefficient sum $-12$ and sum of squared coefficients $1012$. Their second elementary symmetric sum is $(144-1012)/2=-434$. | 2,240 → 2,090 |
| 8 | The series is $(1-x)^{-2}$. Taking logarithms gives $-2\ln(1-x)/x\to2$, hence $e^2$. | 2,000 |
| 9 | Integration gives $p=x^4/3+2x^3/3+x^2+d$. Newton's sums give $s_3=10$ and $s_4=-14-12d$, yielding $d=-2$. In the shifted basis, $a_3=3/2$, $a_4=-7/6$, $a_2=32$, and $a_1=-26/3$, so $d=a_0-81/2$. Correct the key to $77/2$. | 2,900 → 3,030 |
| 10 | The binomial expansion of $(1-z)^{-1/2}$ has coefficients $\binom{2k}{k}/4^k$. Evaluate it at $z=-1/2$ to get $\sqrt{2/3}$. | 2,880 → 2,540 |

### 2016 Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2016/DisS2016.pdf) · [Official key](https://berkeley.mt/archives/bmt-2016/DisS2016A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The 10-cent average requires three nickels per quarter. One quarter and three nickels attain the minimum. | 980 |
| 2 | Count multiples of each divisor and subtract the overlap twice to get $672+288-2(96)=768$. | 1,180 |
| 3 | Choose the rank with three cards and the rank with two in $13\cdot12$ ways. Choose suits in $\binom43\binom42$ ways. The product is 3744. | 1,360 |
| 4 | If $k$ socks travel from A to B, conservation forces $k$ to travel on each edge of that directed three-cycle and $3-k$ on each edge of the reverse cycle. Sum $\binom3k^3$ over $0\le k\le3$ to obtain 56. | 1,860 → 1,940 |
| 5 | The cycle of 9 modulo 100 has length 10. Its exponent is $8^{7^{6^{\cdots^2}}}$, where the exponent of 7 is even, so the exponent of 8 is $1$ modulo 4. Thus the exponent of 9 is 8 modulo 10, and $9^8\equiv21\pmod{100}$. | 2,130 |
| 6 | A merge tree gives each leaf a power of 2 as its coefficient. For child sizes $a,b$, induction bounds the count of coefficients at least $2^j$ by $\max(a-j+1,0)+\max(b-j,0)\le a+b-j$ for $1\le j<a+b$. Thus the sorted coefficients are bounded by $2^{n-1},\ldots,1$. Doubling the running total while adding labels in descending order attains that assignment, whose weighted sum is $2^n(n-1)+1$. | 2,610 → 2,780 |
| 7 | The powers $1,2,\dots,512$ of 2 form a clique of size 10. Color by the number of prime factors counted with multiplicity, which strictly increases along divisibility edges and takes values from 0 through 9. | 2,560 → 2,310 |
| 8 | Each edge gives $2x_ix_j\ge-x_i^2-x_j^2$. Sum over the $n$-regular graph to bound the ratio below by $-n/2$. Use signs $(-1)^{\text{Hamming weight}}$ to attain equality. | 2,880 → 2,510 |
| 9 | With $\alpha=13+2\sqrt{42}$ and $\beta=1/\alpha$, the integer trace $T_j=\alpha^j+\beta^j$ starts at 2 and 26 and obeys $T_j=26T_{j-1}-T_{j-2}$. Modulo 100, $T_{500}=74$. Subtracting the positive conjugate power in $(0,1)$ gives last digits 73. | 3,100 → 2,700 |
| 10 | The number of dominoes crossing a cut has the parity of the area on either side and must be positive. With one or two rows the bound across vertical cuts rules out the strip, with the $2\times2$ square also requiring two horizontal crossings. For three rows and even $n$, the vertical cuts need $3n/2-2$ crossings and the horizontal cuts need four more, exceeding $3n/2$. The $4\times4$, $4\times5$ and $4\times6$ boards require at least 12, 12 and 16 crossings, respectively. A $5\times6$ witness has rows `ABCCDD`, `ABEFFG`, `HHEIJG`, `KLLIJM`, `KNNOOM`, with equal letters forming a domino. Every cut is crossed, so the minimum is 30. | 3,280 → 3,000 |

### 2016 Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2016/GeoS2016.pdf) · [Official key](https://berkeley.mt/archives/bmt-2016/GeoS2016A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The volume is 64, so the cube has edge 4 and surface area 96. The prism has area 112, giving difference 16. | 980 |
| 2 | The semiperimeter is 13. Brahmagupta gives $\sqrt{7\cdot6\cdot6\cdot7}=42$. | 1,460 |
| 3 | The third side $c$ ranges from 5 to 35. The two relevant acute conditions are $20^2<16^2+c^2$ and $c^2<20^2+16^2$, giving $c=13,\ldots,25$ and probability $13/31$. | 1,830 → 1,640 |
| 4 | If the square side is $s$, the equilateral side is $s+s/\sqrt3$ by the $60^\circ$ slope of $BC$. The ratio is $(\sqrt3/4)(1+1/\sqrt3)^2=1/2+\sqrt3/3$. | 1,980 → 1,750 |
| 5 | Trace $A,C,E,B,D,A$ as a pentagram. It turns through $720^\circ$, so the five tip angles sum to $180^\circ$. The missing angle is $180^\circ-20^\circ-16^\circ-3^\circ-12^\circ=129^\circ$. | 2,560 → 2,110 |
| 6 | The three vectors from the centroid sum to zero, so they form a triangle by concatenation. If the vectors are $u,v,w$, then $(v-u)\times(w-u)=3u\times v$, giving an area one-third of the original. Heron's formula gives original area 84 and requested area 28. | 2,400 → 2,090 |
| 7 | Use $A=(0,0), C=(2\sqrt2,0), B=(\sqrt2,\sqrt2)$. The $30^\circ$–$60^\circ$ triangle on the side giving the obtuse angle at $C$ has $D=(3\sqrt2/2,-\sqrt6/2)$. The determinant for $BCD$ gives $(1+\sqrt3)/2$. | 2,240 |
| 8 | In the zero-sum hyperplane of $\mathbb R^8$, center the eight coordinate unit vectors and divide by $\sqrt2$. Then all sides are one, and each squared norm is $(1-1/8)/2=7/16$. The radius is $\sqrt7/4$. | 2,940 → 2,530 |
| 9 | For $C=(0,0), A=(a,0), B=(0,b)$ the square rotations give $DG^2=a^2+4b^2$ and $EI^2=4a^2+b^2$. Adding gives $5FH^2=19^2+22^2$, so $FH=13$. | 3,100 → 2,430 |
| 10 | Heron gives inradius $\sqrt2$ and $\sin(B/2)=1/3$. Consecutive tangent radii on the internal bisector have ratio $1/2$ or 2. Halving at every step gives $8\pi/3$. The sequence may return to the incircle after the first halving, then shrink again, adding a positive extra area while satisfying the same tangencies. Void the printed recursion. | 3,100, voided |

## BMT problem audit, 2017 individual rounds (2026-11-27)

Solved all 30 problems and compared the results with the three official keys. Geometry uses the archived copy of the paper linked in the app. Elo revisions reflect the shortest verified human routes.

### Analysis

[Problem paper](https://berkeley.mt/archives/bmt-2017/AnaS2017.pdf) · [Official key](https://berkeley.mt/archives/bmt-2017/AnaS2017A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The total score is 30. If $k$ students score 7, the minimum total is $10+6k$, so $k\le3$. Three 7s, two 2s, and five 1s attain the bound. | 1,270 |
| 2 | Set $u=3^x$. The quadratic $u^2-9u+18=0$ gives $u=3,6$, hence $x=1,\log_3 6$. | 1,460 |
| 3 | The factor $\cos(x^2)$ is even, so the integrand is odd and its symmetric integral vanishes. | 1,100 |
| 4 | Write $S=\sum_{n\ge1}n^2/2^n$. Subtract $S/2$ to get $S/2=2\sum n/2^n-\sum1/2^n=4-1=3$. Thus $S=6$. | 1,890 → 1,920 |
| 5 | Solve $\lvert x-1\rvert=4\pm y$. For $0<y<4$ there are four roots, and for $y>4$ there are two. At $y=4$ the zero inner value gives one root alongside the two for inner value 8. The cases $y=0$ and $y<0$ give two and zero. | 1,710 |
| 6 | The coordinate sum is invariant and equals 4. Each application subtracts twice a cyclic permutation of the input from the constant vector $(4,4,4)$. After three applications the new roots are $12-8r_i$. Their pair sum is $432-192(4)+64(0)=-336$. | 2,880 → 2,450 |
| 7 | Partial fractions turn the sum into half of the difference between the two alternating odd-reciprocal series. They start at $-1$ and $-1/3$ and sum to $-\pi/4$ and $\pi/4-1$, respectively. The result is $(2-\pi)/4$. | 2,670 → 2,420 |
| 8 | Reflect $x$ to $1-x$. The floors sum to 2016 off a finite set, giving the integral $I=1008(2017!)^2/4035!$. If $a$ can be positive rational, taking $n=1$ and $m\to\infty$ gives $a=I/(m!)^2\to0$. Void the printed minimum. With positive integers the published triple is optimal: the prime 4049 rules out $4049\le n<8098$ for $a\le1008$ because its exponent in $n!$ is one. For larger $n$, Bertrand's postulate supplies a prime between $n/2$ and $n$, with the same obstruction. An exact factorial sweep for $n<4049$ finds only $(a,m,n)=(1008,2017,4035)$ with $1\le a\le1008$. | 3,200, voided |
| 9 | Summing equal pairs and both directions of the nonzero offsets gives $M(t)=(1+t^n)/[(1-t^2)(1-t^n)]$. Set $t=e^{-s}$. The constant terms of $nM(e^{-s})$ and $(1-e^{-s})^{-2}$ are $(n^2+4)/12$ and $5/12$, and both have singular part $s^{-2}+s^{-1}$. Thus $P(n)=(n^2-1)/12$ and $P(0)=-1/12$. | 3,400 → 3,230 |
| 10 | Substitute $H_n=\int_0^1(1-t^n)/(1-t)\,dt$. The alternating binomial sum gives $-\int_0^1(1-t)^{2016}\,dt=-1/2017$. | 3,220 → 2,840 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2017/DisS2017.pdf) · [Official key](https://berkeley.mt/archives/bmt-2017/DisS2017A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | After the first sock, four of the remaining 44 match it. The probability is $1/11$. | 980 |
| 2 | Choose the repeated focus in three ways, its pair of years in six ways, and the order of the other two in two ways. The total is 36. | 1,390 → 1,210 |
| 3 | Eight total divisors require exponent patterns $7$, $(3,1)$, or $(1,1,1)$. The corresponding minima are 128, 24 and 30. | 1,390 |
| 4 | The digit sum of all five digits is 25. To get a four-digit multiple of 9, remove 7 and arrange the rest in descending order, giving 9531. | 1,390 |
| 5 | A set with no adjacent elements either omits the last element or uses it and omits its predecessor. The counts start with 1 and 2 and obey the Fibonacci recurrence, giving 89. | 1,830 → 1,580 |
| 6 | Evaluating $f^6$ in two ways gives $f(1)=1$. Every vertex reaches 1, so the other five arrows form a labeled tree oriented toward 1. Conversely every such tree has depth at most five and works. Cayley gives $6^4=1296$. | 2,560 |
| 7 | Under independence the origin contributes $1/4$. On shell $d\ge1$ the four corners each contribute $4^{-d}/2$ and the other $8d-4$ sites each contribute $4^{-d}$. The sum is $113/36$. With one uniform draw shared by every light, each of the eight sites on shell 1 alone has all neighbors on with probability $1/2$, giving at least 4. Void the unspecified dependence model. | 2,990, voided |
| 8 | The weakest player's potential meeting round $j$ has seeding probability $2^{j-1}/1023$, with survival probability $4^{-(j-1)}$. Meeting that player triples the baseline $4^{-10}$. The resulting geometric sum gives $257/2^{28}$. Restore the superscript from the organizer's printed key. | 3,160 → 2,940 |
| 9 | The occupancy of the chosen box is binomial with parameters $n,1/n$. Expand $b^4=(b)_4+6(b)_3+7(b)_2+(b)_1$. Each factorial moment tends to 1, giving 15. | 3,280 → 2,670 |
| 10 | Reverse the floor sum. For each $m\le64$ the signed divisor sum is $m-2q$, with $q$ the odd part of $m$. The odd parts sum to $32^2+16^2+8^2+4^2+2^2+1+1=1366$. The total is $2080-2(1366)=-652$. | 3,340 → 2,910 |

### Geometry

[Archived problem paper](https://oss.linstitute.net/wechatimg/2019/10/bmt2017geometry.pdf) · [Official key](https://berkeley.mt/archives/bmt-2017/GeoS2017A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The distinct exterior angles are positive integers summing to 360. The smallest 27 sum to 378. The angles $1,2,\ldots,25,35$ sum to 360 and can be realized by consecutive normal directions of tangent sides to a circle. | 1,980 → 1,770 |
| 2 | The three possible fourth vertices give a triangle with the three stated points as its side midpoints. The stated triangle has area $15/2$ by a determinant, so the larger area is 30. | 1,390 |
| 3 | Use opposite hexagon vertices $(\pm1,0)$ as the square's diagonal. In the first quadrant, the excluded triangle has top edge on $y=\sqrt3/2$, of length $\sqrt3/2-1/2$, and height $\sqrt3/2$. Four copies give $(3-\sqrt3)/2$. | 1,890 |
| 4 | Count the five integer coordinates with square sum at most 9. One square 9 gives 10 choices, two squares 4 give 280, one square 4 gives 810, and coordinates all in $\{0,\pm1\}$ give 243. The total is 1343. | 2,340 |
| 5 | The cubic is $(x-9)((x-9)^2-21)$. The side inequality fails because $18-\sqrt{21}<9+\sqrt{21}$. The product 10 comes from the formal expression $abc/(4s)$, but the specified triangle does not exist. Void. | 1,620, voided |
| 6 | For $m$ uniform cuts on an edge, the spacings are uniform in the unit simplex. Inclusion-exclusion for the event that at least one gap exceeds $t$, followed by integrating in $t$, gives mean longest gap $\frac{1}{m+1}\sum_{i=1}^{m+1}(-1)^{i+1}\binom{m+1}{i}/i$. The three means are $3/4,11/18,25/48$. Multiplication gives $275/1152$. Correct the published $35/192$. | 3,400 → 3,150 |
| 7 | Stretch the unit circle by factors 3 and 4. On the circle the area is $2\sin A\sin B\sin C$, maximized at equal angles by concavity of $\ln\sin x$ on $(0,\pi)$. Thus the desired triangles are stretches of inscribed equilateral triangles, each with area $9\sqrt3$. | 2,670 → 2,360 |
| 8 | On the unrestricted reading, disjoint triangles are allowed and the intersection is empty. Inside the disk a side missing the center leaves a cap containing area at most 625 for the triangle. For a side at distance $d$ with the center on the triangle's side, the area is at most $(25+d)\sqrt{625-d^2}$, increasing up to $d=25/2$. This equals 768 at $d=7$, and a chord and opposite apex attain equality. Rotating the construction gives intersection area $49\pi$. Accept both readings. | 3,460 → 2,940 |
| 9 | The chord of contact makes $D,F$ harmonic conjugates on $BC$. Tangent-chord similarity gives $BF/FC=DB/DC=(AB/AC)^2$. Then $\sin C=(2/\sqrt5)\sin B\le2/\sqrt5$. With $B=(0,0), C=(1,0), A=(0,2)$, the tangent meets $BC$ at $(-4,0)$ and attains equality. Correct the published $(5+\sqrt5)/8$. | 3,580 → 2,710 |
| 10 | A strip of latitude has area proportional to the sine difference between its boundaries. Both strips have the same longitude width and radius factor. Their ratio is $(\sin45^\circ-\sin41^\circ)/(\sin41^\circ-\sin37^\circ)$. | 2,240 |

## BMT problem audit, 2018 individual rounds (2026-11-27)

Solved all 30 questions while reviewing the steps required and comparing the resulting difficulty with the existing author estimates. The answer key changes include one arithmetic correction, one restored radical coefficient, and one additional accepted interpretation.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2018/ALSP18.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2018/ALSP18A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | From 0 to 180 mph takes 18 seconds, and braking takes another 12 seconds. Both stages have average speed 90 mph, so the limiting runway length is $90(30/3600)=3/4$ mile. | 1,460 |
| 2 | One distinct root forces a triple root. Matching the quadratic coefficient gives $8(x+1/2)^3$, so $k=6$. | 1,430 |
| 3 | Write $f(x)=-3+(x^2-1)g(x)$. The required values of $g$ at $-2,2,3$ are $2,3,1$. The slopes differ, so $g$ needs degree at least 2, and interpolation attains it. Hence $f$ has minimum degree 4. | 1,890 |
| 4 | Include the zero term at $i=0$. Pair $i$ with $2016-i\equiv-2-i$ modulo 2018. The products are negatives of one another. At the middle index $1008$, the factors include an even integer and 1009, so that term also vanishes. | 1,920 → 1,460 |
| 5 | Each cubic root $r$ gives $d=-(r^2+3)/r$. The cubic has simple roots, and two different roots giving the same $d$ would have product 3 and leave $-4/3$ as the third root, which fails. The cubic takes value $-2$ at both $\pm i\sqrt3$, so $\prod(r^2+3)=4$. The root product is $-4$, giving the requested product 1. | 2,560 → 2,340 |
| 6 | Put $s=x^2+y^2+z^2$. AM–GM gives $xyz\le(s/3)^{3/2}$, hence $12\le7s+9(s/3)^{3/2}$. Equality occurs at $x=y=z=2/3$, so the minimum is $4/3$ and $a+b=7$. | 2,340 → 2,050 |
| 7 | The binomial integral gives $h_n=\int_0^2(1+t)^n\,dt=(3^{n+1}-1)/(n+1)$. Division by $n!$ turns the sum into the difference of the exponential series with constant terms removed, $e^3-e$. | 2,670 → 2,260 |
| 8 | For $a_n=\sum_j(-1)^j\binom{n-j}{j}2^{n-2j}$, Pascal's identity gives $a_n=2a_{n-1}-a_{n-2}$. From $a_0=1,a_1=2$ we have $a_n=n+1$. The requested sum is $a_{2017}=2018$. | 2,990 → 2,530 |
| 9 | Set $t=(x-1)^2$. Remove the constant parts from the three ratios to get $1/(t-9)+1/(t-25)-2/(t-49)=0$. Clearing denominators gives $-64t+1216=0$. Thus $t=19$ is valid and $x=1+\sqrt{19}$ is the positive root, giving 20. | 2,400 |
| 10 | The first five power sums are $0,2(2018),-3(2018),2(2018)^2,-5(2018)^2$. The pairs with $q\le2$ fail. For $q=3$, $p=1$ fails and $p=2$ works, giving $p^2+q^2=13$. | 3,100 → 2,470 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2018/COSP18.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2018/COSP18A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Filling each pen with one color permits repeated colors, giving $11^3=1331$. Requiring distinct colors gives the published $11\cdot10\cdot9=990$. Accept both readings. | 1,230 |
| 2 | The five counts sum to 12 and lie from 0 to 6. To realize them, place the subjects in contiguous blocks and pair positions $i$ and $i+6$. No block contains a complete pair. Stars and bars gives $\binom{16}{4}-5\binom94=1190$. The published arithmetic omits four of the five exclusions. | 1,770 → 2,010 |
| 3 | There are $\binom92^2=1296$ rectangles. To contain $(4,4)$ strictly, both coordinate pairs must straddle 4, giving $(4\cdot4)^2=256$. The difference is 1040. | 1,710 → 1,450 |
| 4 | Consider the five possible start positions for 2018 in eight digits. Since the word cannot overlap itself, only the first and fifth occurrences can coexist. The probability is $5/4^4-1/4^8=1279/2^{16}$. | 1,950 |
| 5 | Any connected graph with a cycle permits a safe deletion, while a tree permits none. The fixed number of safe moves is $\binom n2-(n-1)$, odd for $n\equiv0,3\pmod4$. The two arithmetic sums are 1300 and 1275, totaling 2575. | 2,340 |
| 6 | On the diagonal $i+j=n$, the binomial coefficients sum to $2^n$. The nonnegative double sum becomes $\sum_{n\ge0}(2/3)^n=3$. | 1,920 → 1,600 |
| 7 | Among $\binom{210}{2}$ segment pairs, $21\binom{20}{2}$ share a vertex. Each set of four vertices gives exactly one crossing pair. Thus the probability is $(3990+5985)/21945=5/11$. | 2,130 |
| 8 | Cut the cycle at a proposed last vertex, making absorbing endpoints 0 and 10. After the walk reaches either neighbor 1 or 9, it must hit the opposite neighbor before the nearer endpoint. The ruin probability of that crossing is $1/9$ from either side. Hence all nine candidates are equally likely and the expected distance is $(2(1+2+3+4)+5)/9=25/9$. | 2,880 → 2,530 |
| 9 | The middle point is fixed because $f$ commutes with the reversal. The six swapped pairs form blocks with cycle length $2\ell$, where $n\equiv\ell\pmod{2\ell}$. Thus all block sizes must have the same 2-adic valuation, which is also sufficient. Each labeled block of size $\ell$ has $2^{\ell-1}(\ell-1)!$ cycles. The partitions $1^6,3+1^3,3+3,5+1,2+2+2,6$ give counts $1,160,640,2304,120,3840$, totaling 7065. | 3,280 |
| 10 | The first column is a monochromatic vertical tile in two ways, or is mixed and forces an identical neighbor in two ways. The greedy split is canonical, so $a_n=2a_{n-1}+2a_{n-2}$ with $a_0=1,a_1=2$. The desired probability is $\sum_{n\ge1}a_n/8^n=(1-2/8-2/64)^{-1}-1=9/23$. | 3,220 → 2,800 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2018/GEOSP18.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2018/GEOSP18A.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Using $S=6s^2$ and $V=s^3$ gives $S^3/V^2=6^3=216$. | 980 |
| 2 | The chord through the two shared square vertices is a diameter of $m$. On the side away from $A$, subtract the unit-circle segment, of area $\pi/4-1/2$, from the half-disk of area $\pi/4$. This leaves $1/2$. | 1,620 |
| 3 | Heron gives $A^2=s(s-a)(s-b)(s-c)$ with $s=1/2$. The last three factors sum to $1/2$, so AM–GM gives $A^2\le(1/2)(1/6)^3=1/432$, attained by the equilateral triangle. | 1,680 |
| 4 | The six lines have 15 pairwise intersections counted with multiplicity. Each line meets only five others, so it can pass through at most two triple points. At most four triples are possible, leaving at least $15-2(4)=7$ distinct points. Join every pair among $(0,0),(1,0),(0,1),(2,3)$ to attain four triples with no parallel lines. | 2,500 → 2,050 |
| 5 | Rescale the square to side 2. A triangle is obtuse exactly when the chosen point is inside the side's inward unit semicircle. Opposite semicircles cannot overlap in positive area. The lenses from adjacent sides have area $\pi/2-1$ each, so four lenses divided by square area 4 give the same value. | 2,130 |
| 6 | If one of the two sides at most 10 is at most 9, area is bounded by 45. The sides $10,10,14$ exceed that bound. For the $10,10,c$ family, area squared is $c^2(400-c^2)/16$, maximized when $c^2$ is closest to 200. Thus $c=14$ gives $7\sqrt{51}$. Restore the printed coefficient from outside the radical. | 2,030 |
| 7 | Write the tangent as $y-mx=29$. The maximum of $y-mx$ on the ellipse is $\sqrt{400+100m^2}$ by Cauchy, attained at a point on the ellipse. Thus the positive slope is $21/10$. | 2,290 → 1,900 |
| 8 | Let the tangent lengths adjacent to the side of length 39 be $x,y$, and the third be $z$. Then $x+y=39$, $x,y\ge z$, and Heron gives $xy=100+3900/z$. Since $xy\ge z(39-z)$, the increasing lower bound and decreasing right-hand side imply $z\le15$. Equality at $(15,24,15)$ gives area $10(39+15)=540$. | 2,940 → 2,840 |
| 9 | Heron gives $A^2=3a^2(a^2-4)/16$. For integral area, write $a^2-3k^2=4$. Reduction modulo 4 makes $a,k$ both even, giving the Pell equation in $a/2,k/2$. Multiplying by $2-\sqrt3$ descends to $(1,0)$, so the first $a$ are $2,4,14,52$. For $a=52$ the area is integral. | 2,780 |
| 10 | At a cut offset $t\ge0$, the curved cap areas are $2\pi(1\pm t)$, giving $t=1/2$ and disk area $3\pi/4$. Adding the disk to each surface changes the ratio to $(3+2t-t^2)/(3-2t-t^2)$, which equals 3 at $t=\sqrt7-2$. The disk area is then $(4\sqrt7-10)\pi$. Practice marks both readings beside the source. | 1,920 |

## BMT problem audit, 2019 individual rounds (2026-11-27)

Solved all 30 questions and reviewed each statement, answer, card filing, and author estimate. Shorter routes reduced several estimates. The biased-coin question went up because the published construction does not prove the requested minimum.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2019/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2019/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The quadratic factors as $(x-3)(x-6)$, so only 4 and 5 work. | 930 |
| 2 | The reflection sends $(x,2x)$ to $(2x,x)$. Their distance is $\sqrt2x$, so the point is $(4,8)$. | 1,080 |
| 3 | Complete squares to get $(a-2)^2+(b-4)^2=50$. The offsets are signed permutations of $(1,7)$ and $(5,5)$, giving 12 points. The offsets cancel by central symmetry, leaving $12(2+4)=72$. | 1,460 |
| 4 | The disk has radius $\sqrt{10}$ and lies wholly in the $20$-by-$20$ sampling square. The area ratio is $\pi/40$. | 1,390 |
| 5 | Base 1 gives two roots summing to 10. Exponent 0 gives two further roots summing to $-5$, neither with base zero. Base $-1$ occurs at $x=-1,11$, with respective even exponents $-2,178$. These add 10, for a total of 15. | 1,770 |
| 6 | The circle is centered at $(4,3)$ with radius $\sqrt5$, so $y$ is positive throughout. A line $x=ky$ touches it when $(4-3k)^2=5(1+k^2)$. The two extreme ratios are $1/2$ and $11/2$. | 2,030 → 1,820 |
| 7 | Newton's sums reduce the condition to $a(3b-a^2)=4$. Testing the positive and negative divisors of 4 yields $(-4,5),(-1,-1),(2,2)$, so the count is 3. | 2,130 |
| 8 | For head and tail probabilities $p,q$, the fourth-root filter gives $[1+(q-p)^{100}+2\operatorname{Re}(q+ip)^{100}]/4$. The complex number has argument $75^\circ$ and squared modulus $2/3$. The correction is $(1+2^{50})/(4\cdot3^{50})$. The tuple $(4,25,4,9,25)$ attains 67. For minimality let $N=1+2^{50}$, $D=4\cdot3^{50}$, which are coprime. Enumerate positive $a,b$ with $a+b\le64$, keep pairs with $N$ dividing $1+a^b$, then test positive $c,d,e$ with $c+d+e\le67-a-b$ against $cd^e=D(1+a^b)/N$. Exact integer arithmetic finds just the tuple above. | 2,670 → 3,150 |
| 9 | For each $n$, the exponent in turns is $[1+\cdots+\lfloor(n-1)/2\rfloor]/(2n)$. Summing over the ten values gives the reduced fraction $3403/1260$. Thus the smallest positive exponent is 1260. | 2,340 → 2,160 |
| 10 | The quadratic form is $[(2x+y+z)^2+5(y-z)^2]/2$. For $y=z$, the first linear form is $-2,0,2$, giving $200+201+200=601$ triples. For $y-z=\pm1$ that form is $\pm1$, giving 200 for each of four choices. The inclusive bound yields 1401. | 2,560 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2019/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2019/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | A run reaches length 2019 with probability $p=2^{-2018}$. Independent runs alternate faces. The desired event is that the first successful run is even-numbered, with probability $p(1-p)/(1-(1-p)^2)=(2^{2018}-1)/(2^{2019}-1)$. The official final value is correct, but its recurrence counts an initial successful run toward the opposite-face event. | 2,130 → 1,820 |
| 2 | Condition on a tail. The two-tailed coin contributes weight 1 out of $1+9/2$, giving $2/11$. | 1,360 |
| 3 | The sum of the 15 degrees is 150. Each mutual hug corresponds to an edge counted twice, giving 75. | 1,080 |
| 4 | Rearrange to $(2a-35)(2b-35)=1225$. Positivity and $a<100$ exclude all distinct factor pairs except $(49,25)$ in the given order. Thus $a=42,b=30$, with sum 72. The solution booklet reverses the labels. | 1,740 |
| 5 | Modulo 11 the power is 1. Modulo 101 it reduces to $2^{10}\equiv14$. The number 1024 is in range and has both residues. | 1,740 |
| 6 | From $n(n+1)/2\le1000$ get $n\le44$. For $n=2k$, primes $k$ with $2k+1$ prime are $2,3,5,11$. For $n=2k-1$, primes $k$ with $2k-1$ prime are $2,3,7,19$. That gives eight values. | 1,830 → 1,880 |
| 7 | Only three-digit numbers can change direction. For middle digit $m$, there are $m(m-1)$ peaks and $(9-m)^2$ valleys, as the leading digit is nonzero. The total $240+285=525$ gives average $525/999=175/333$. | 2,130 → 1,870 |
| 8 | A prime divisor has $p-1$ dividing 20, so it is 2, 3, 5, or 11. Including 11 leaves totient 2, giving $33,44,66$. Without 11, the factor 5 in the totient requires $5^2$, giving $25,50$. Their sum is 218. | 2,190 |
| 9 | The fourteen values $ze^{ki\pi/7}$ are the roots of $X^{14}-z^{14}$. The logarithmic derivative at 1 gives $14/(1-z^{14})=14/(1+i)=7-7i$. Thus $a+b=14$. | 2,450 → 2,290 |
| 10 | Use inclusion-exclusion on the multiples of $p,q$. Writing $Q=pq$, the scaled square sum $6S(Q)/Q^2$ simplifies to $2Q-2p-2q+3-(1/p+1/q-1/Q)$. The bracketed fraction is strictly between zero and one. The integer part in the requested form is $7561$. | 2,990 → 2,350 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2019/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2019/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The diagram gives $EK=1$, $AS=4$, and four triangular-lattice levels between the parallel sides, for height $2\sqrt3$. The trapezoid area is $5\sqrt3$. | 1,130 |
| 2 | No point can lie inside a triangle formed by three others, since one of the three angles around it would be at least $120^\circ$. Thus every four points form a convex quadrilateral with all angles at most $90^\circ$, hence a rectangle. Three vertices of a rectangle determine its fourth vertex, so a fifth point is impossible. A square attains four. | 2,030 |
| 3 | Since $D-A=C-B$, the second parallelogram gives $N=M-(C-B)$. Thus $C-N$ has length $3BC/2=51/2$. | 1,390 → 1,210 |
| 4 | The product of the legs is 8 and their squared sum is 144. The leg sum is $\sqrt{144+16}=4\sqrt{10}$, so the perimeter is $12+4\sqrt{10}$. | 1,520 |
| 5 | The ellipse has focal separation 5 and major axis length $5\sqrt2$. Its semiaxes are $5\sqrt2/2$ and $5/2$, giving area $25\sqrt2\pi/4$. | 1,830 |
| 6 | Put $A=(0,0)$, $E=(5,0)$ and $B=(9/5,12/5)$. The bisector theorem gives $P=(3,3/2)$. Since $D=2E$ and $CD\parallel BE$, intersection $M$ is $2P$. Thus $PM=3\sqrt5/2$ and the ratio to perimeter 12 is $\sqrt5/8$. | 1,920 |
| 7 | Place the longer base at horizontal coordinates $[-1,1]$ and the upper base at height $h=\sqrt3/2$ over $[-1/2,1/2]$. Let $e$ be the coordinate of $E$. Reflecting the two lines about the vertical axis gives $\tan(\angle AGB/2)=|e+1/2|/h$. The excluded interval has length $2h\tan15^\circ$, so the probability is $1-h\tan15^\circ=5/2-\sqrt3$. | 2,450 → 2,290 |
| 8 | The perpendicular bisector of the two reflections of $G$ across the sides through $A$ passes through $A$ and is the isogonal of $AG$. Thus $AO_G$ is the $A$-symmedian and $BX:XC=169:225$. Subtracting $BX=1183/197$ from 7 gives $196/197$. | 2,990 → 2,460 |
| 9 | Normalize the two equal orthogonal edges to 1. Pitot fixes the symmetric locations of $E,G$, and the formulas below bound the section area for every valid height. The limiting area ratio is $\sqrt{225-96\sqrt2}/7$, so the answer remains 330. The printed claim of a valid section at every height is unnecessary and fails for small heights. | 3,580 |
| 10 | Put $B=(-6,0),C=(6,0),A=(0,h)$. Eliminating the proportional squared distances gives the circle centered at $(-82/3,0)$ with radius $80/3$ and the line $(92/3)x+2hy=h^2-36$. For one intersection, tangency requires $(h^2-1260)(h^2+20)=0$. The positive height is $6\sqrt{35}$ and the area is $36\sqrt{35}$. The worked solution uses base 18 instead of the printed 12. | 3,280 → 2,860 |

For Geometry #9, take $B=(0,0,0)$, $A=(1,0,0)$, $C=(0,1,0)$, $D=(0,0,h)$ and let $L=\sqrt{1+h^2}$. Write $F=(0,0,f)$ and $E=(1-s,0,sh)$. Pitot on $AEFB$ gives $EF=sL+f-1$. Squaring gives $s[1-L+(h+L)f]=f$, so symmetry gives the same $s$ for $G$. Pitot on $CGEA$ then gives $s=2/(1+\sqrt2L)$. Let $u=1-s$, $q=sh-f$ and $K=s(L+h)-1$. The equation $\sqrt{u^2+q^2}+q=K$ gives $K>0$ and $q=(K^2-u^2)/(2K)$. The area ratio is $u\sqrt{u^2+2q^2}$.

Write $r_0=\sqrt2$ and $t=L-h$. For $q<0$, $K<u$ gives $h/L<r_0-1$, hence $h<1/2$ and $|q|\le uh<1/2$. For $q\ge0$ we have $t^2\le r_0-1$. Put $W=1+r_0t+t^2$ so $K>0$ gives $W<2r_0$. Substitution shows that $q_\infty-q$ has the sign of $3-t(t^2+1-3r_0)-3(1+r_0)t^2$, where $q_\infty=(6\sqrt2-4)/7$. The sign is positive because $t^2\le r_0-1$. Thus $|q|<q_\infty$ for all valid finite heights. For large $h$, $s\to0$ and $f\to(4+\sqrt2)/7$, which lies strictly between 0 and $h$. The convex sections then satisfy Pitot and have inscribed circles by its converse. As $h\to\infty$, $u\to1$ and $q\to q_\infty$, proving the stated supremum.

## BMT problem audit, 2020 individual rounds (2026-11-27)

Solved all 30 questions from the printed papers and compared the verified routes with the recorded difficulty, cards and topics. All answer values agree with the current keys. Two Geometry solution notes flag errors in the published reasoning. Fourteen author estimates were revised. Codex's PR #463 (merged as 04cfdcc) carries the data; it recorded a pause after 2020 at the owner's request, and PR #464 then resumed with 2021.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2020/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2020/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | There are twelve five-second blocks, with one through twelve tosses per second. The total is $5(1+\cdots+12)=390$. | 880 |
| 2 | Viète gives $a+b=-2020$ and $ab=c$. The ratio sum is $(a+b)^2/c-2=98$, so $\sqrt c=202$. | 1,270 |
| 3 | The remaining monic linear factor repeats one root $j$ from 1 through 2020. The value at 2021 is $2020!(2021-j)$ and its mean is $2021!/2$. This exceeds $2020!$, so the minimum factorial index is 2021 and the requested sum is 2023. | 1,650 |
| 4 | From $\varphi^2=\varphi+1$, the coefficients of $\varphi$ are $F_n$ starting at $F_0=0$. The sum through $F_{10}$ is $F_{12}-1=143$. | 1,650 |
| 5 | Substituting $y=1$ gives $f(1)=2$. Then $x=y$ gives $f(x^2)=f(x)^2-2$. Starting at 3, the last two digits alternate between 07 and 47 after the first step. The even iterate 2020 gives 47. | 2,080 → 1,860 |
| 6 | Cancel factorials to get $18/[(n-2)(n-1)n(n+1)]$. This is six times the difference of the consecutive three-factor reciprocals. The sum is $6(1/6-1/990)=164/165$, giving 329. | 1,920 → 1,740 |
| 7 | The three differences have sum zero, so the sum of their cubes is three times their product. Multiplying gives $(ab-1)(bc-1)(ca-1)/5$. The middle coefficients cancel since $ab+bc+ca=5(a+b+c)$. This gives $72/5$, hence 77. | 2,240 |
| 8 | Cauchy applied to $(x^2-2,2x)$ and $(2,y^2)$ bounds $2(x^2+xy^2)-4$ by the displayed radical. Swapping $x,y$ gives the companion inequality. Average them and use equality at $(2,2)$ to get $C=4$. | 2,940 → 2,490 |
| 9 | Exact enumeration over the 90 possible values of each variable leaves only $(52,36,25)$, checked directly in the printed cubic. The sum is 113. The sum-of-cubes factorization also rewrites the left-hand difference as a positive linear factor times half the sum of squared differences among $a,\sqrt[3]3b,\sqrt[3]9c$. | 3,280 |
| 10 | The quotient is the normalized dot product of $(a_k-2,1)$ and $(a_{k+1}-2,1)$. Their angles decrease from $\pi/2$ to 0, so the principal inverse cosines telescope to $\pi/2$. The floor is 157. | 3,280 → 2,600 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2020/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2020/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | There are $5!-4!=96$ arrangements after excluding those starting with B. | 830 |
| 2 | A valid pair contains a multiple of 4, or consists of two numbers congruent to 2 modulo 4. The count is $\binom{100}{2}-\binom{75}{2}+\binom{25}{2}=2475$. The probability is $1/2$ and the requested sum is 3. | 1,430 |
| 3 | Wilson gives $-1\equiv100!\equiv2(98!)\pmod{101}$. Thus the remainder is 50. | 1,550 |
| 4 | The middle light is on after three guaranteed switches. Each end light is switched with probability $2/3$ each time, and the probability of odd parity is $14/27$. The expectation is $55/27$, giving 82. | 1,890 → 1,710 |
| 5 | The expected sign of one factor is $1/3$, so $2P-1=(1/3)^{2020}$. Its denominator has only prime 3, so the largest possible exponent is 2020. The sum is 2024. | 2,080 → 1,790 |
| 6 | The subset count is $2^{1000}(2^{1020}-1)$. LTE gives $v_3(4^{510}-1)=v_3(3)+v_3(510)=2$. | 2,190 |
| 7 | Shift the variables by one and sort them as $x\le y\le z$. The equation is $z(xy-2)=2(x+y+2)$, so all are positive and $x(y^2-2)\le4y+4$. The only integral solutions in order are $(1,3,12),(1,4,7),(2,2,6)$. Their permutations give $6+6+3=15$. | 2,500 |
| 8 | Keep ambassadors whose subtree contains at least 71 people including themselves. An executive has two children in this forest, and the number of leaves is the number of such branch vertices plus the number of components. Leaf subtrees are disjoint and each uses at least 71 people. Thus $2019\ge72E+71$ and $E\le27$. A full binary tree with 27 internal vertices and 28 leaves, each expanded to a 71-person chain, fits with four spare people. | 2,880 → 2,640 |
| 9 | On the torus the shuffle is multiplication by the integer matrix $A=\begin{pmatrix}3&1\\1&2\end{pmatrix}$. Fixed points of the third iterate correspond to cosets of $(A^3-I)\mathbb Z^2$ in $\mathbb Z^2$. Their count is $|34\cdot14-20^2|=76$. | 3,050 → 2,630 |
| 10 | For odd moduli, $4(x^2+x)+1=(2x+1)^2$ counts square residues. At $p^k$, count zero and add $\phi(p^{k-2j})/2$ for each even valuation $2j<k$. The sums through exponent 4 are 49 at $p=3$ and 329 at $p=5$. CRT gives product $7^3\cdot47$, and the prime sum is 54. | 3,340 → 2,770 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2020/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2020/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Eight cuts add 16 circular faces with radius $5/2$. The increase is $16\pi(5/2)^2=100\pi$. | 880 |
| 2 | Center distances give $r_1+r_2=1$. Then $r_1^2+r_2^2=2(r_1-1/2)^2+1/2$ is minimized at equal radii. The answer is 3. The second official proof uses a variable lower bound that alone does not give the minimum. | 1,360 |
| 3 | The rectangle's diagonal gives $AB=1,BE=\sqrt3$. The right triangular base has $BC=\sqrt3$, so the prism volume is $3/2$ and the requested sum is 5. | 1,520 |
| 4 | The tangency rays exit the large circle at $(-5,\pm5\sqrt3)$ when Alice is at $(10,0)$. The wedge inside both rays has area $100\pi/3+50\sqrt3$. Within it, the visible region in front of the pillar contributes $25\sqrt3-25\pi/3$. The total visible area is $175\pi/3-25\sqrt3$, giving 156. | 1,860 → 2,110 |
| 5 | Each smaller square combines perpendicular side directions with weights $1/2020$ and $2019/2020$. The area ratio is $(1+2019^2)/2020^2$. The series sums to $2\cdot1010^2/2019$ in lowest terms, so the answer is 3031. | 2,130 |
| 6 | The two length-6 edges are opposite, and the four other edges are 5. Realize them by alternating corners of a box with coordinate half-lengths $u,v,w$ satisfying $u^2=v^2=9/2,w^2=7/4$. The determinant gives volume $8uvw/3$, hence squared volume 252. | 2,290 → 2,440 |
| 7 | The chord $AC=12$ gives $\cos\angle AOC=7/25$, so the half-angle cosine is $4/5$. The circumcenter $P$ lies on the bisector and the perpendicular bisector of $AO$, giving $AP=OP=25/4$. The projection of $AO$ onto $AQ$ is $50/AP=8$, so $AQ=16$ and $AP/AQ=25/64$, giving 89. | 2,400 → 2,070 |
| 8 | The reflected medians are symmedians. Their squared-side ratios give $[KAB]:[KBC]:[KCA]=17^2:14^2:12^2$. These are collectively coprime and sum to 629. | 2,830 → 2,340 |
| 9 | At a minimum there cannot be four strict corners. Flex the three sides through four successive corners with the closing chord fixed. Bretschneider's formula and the strict increase of the opposite angle sum with the opposite diagonal allow a small area decrease while preserving convexity. The perimeter $F_{2022}-1$ is odd, so a flat polygon is impossible. Among integer triangles of odd perimeter $2L+1$, the three Heron factors are at least $1/2$ and have fixed sum, so their product is smallest when two equal $1/2$. Reserve one side of length 1 and divide the remaining Fibonacci sides into equal groups using $F_{3j-1}+F_{3j}=F_{3j+1}$. This gives area $\sqrt{(F_{2022}-2)^2-1}/4$. Squaring any proposed encoding forces $4\mid d$ since the radicand is odd. Under a total at most 2029, $a\le2023$, with $a\le2021$ too small and $a=2023$ forcing $b=c=1,d=4$, which is too large. Only $(2022,2,1,4)$ works. | 3,580 |
| 10 | Take $R=(-5,0),S=(5,0),A=(0,12)$ and $P=(10,36)$. Set $L=SP=\sqrt{1321}$ and $B=S+t(P-S)$. The ellipse condition yields $100t+52L|t|=576$. The intersection $Q=R+v(B-R)$ with $AS$ gives $v=1/(1+2t)$, selecting $t=576/(100-52L)<0$ by $v>1$. Then $RQ+SQ=(26+(L-39)t)/(1+2t)=39+L$. The perimeter is $78+2L$, giving $78+5284=5362$. | 3,700 → 3,050 |

Validation (Codex): repository gates, generated book notes and the seven CI unit suites passed; the regenerated difficulty snapshot matches its source data; Chromium showed both 2020 Geometry notes to the right of the official solution link in Practice and Arena review.

## BMT problem audit, 2021 individual rounds (2026-11-27)

Independently solved all 30 questions from the 2021 individual papers and reviewed the existing cards, topics and author-estimated difficulty. Sixteen Elo estimates were revised. The import had placed the coefficient under the radical in the official answers to Geometry #3, #7 and #10; those answers are restored, as is the eight-term example in the statement of Discrete Math #3. Notes beside the official solution links flag two Algebra write-up slips and two Geometry optimality arguments. Codex's PR #464 (merged as ea04837) carries the data. Validation (Codex): the full gate suite; exact-answer checks of the corrected radical forms and the scoring dispositions; Chromium placement of the grading notes in Practice and Arena review; the 2021 statement check parsed 205 KaTeX formulas with zero errors.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2021/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2021/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Subtract the equations to get $2x=6$, so $x^4=81$. | 780 |
| 2 | Both affine compositions have the same linear coefficient. Their difference is constant, so the next value remains 20. | 1,300 → 1,030 |
| 3 | The floor equation requires $8\le x\lfloor x+2\rfloor<9$. On the nonnegative bands this gives $[2,9/4)$. On the negative bands only $x=-4$ works. The smallest strict upper bound is $9/4$, even though the official prose omits two valid endpoints. | 1,590 → 1,400 |
| 4 | With $u=\sin\theta+\cos\theta$, the condition is $u^2-(u^2-1)^2/4=0$. The only feasible values are $u=\pm(\sqrt2-1)$. The objective is $(1+u)^2/2$, so its maximum is 1. | 1,770 |
| 5 | For integer part $m$ and fractional part $t$, solve $t=2020m/(m-2020)$. The restriction $0\le t<1$ leaves $m=0,-1$. The two real solutions sum to $-1/2021$. | 1,830 |
| 6 | At $x=1/2$ and $x=-1$, the other two function values cancel when the equations are added. Thus $2f(1/2)=9+9/4$. The official prose misnames its second substitution, though its displayed equation uses the correct input. | 2,130 → 1,840 |
| 7 | For a nontrivial 2021st root, $z^{2020}=1/z$. The terms for $z$ and $1/z$ sum to 1, giving 1010 pairs. | 2,030 → 1,810 |
| 8 | If $c$ is the hypotenuse, then $r^2=2c^2+2s$, so $s/c^2=\sqrt2+1/2$. This is the maximum of $u+(u^2-1)/2$ for $u=(a+b)/c\le\sqrt2$, forcing equal legs. The root product gives leg cube $4/27$ and area $\sqrt[3]2/9$. | 2,290 |
| 9 | For $n\ge3$, a factorization of $P=x^n+x+1$ with no factor in common with its reciprocal would give $PP^*=KK^*$ by reversing just one factor. The middle coefficient 3 is the sum of squares of the coefficients of $K$. Its two end coefficients have modulus 1 and comparing supports forces its remaining monomial to have degree 1 or $n-1$, giving $K=\pm P$ or $\pm P^*$. Either forces a common factor after all. A common root satisfies $x^{n-2}=1$ and $x^2+x+1=0$, so the feasible degrees are 5, 8, …, 98. Exact factorization over $\mathbb{Q}$ for all 100 degrees also gives sum 1648. | 3,340 |
| 10 | The diagonal sum counts each integer up to $n$ once by its square-free part, so its two contributions total $2n^2$. The cross term changes by $\sum_{k\mid n,\ k\text{ square-free}}\tau(n/k)=\tau(n^2)$. Hence the difference is $4n-2-6\tau(n^2)$. The exact divisor counts give a negative difference at 60 and none from 61 through 100. | 3,520 → 2,940 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2021/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2021/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Subtract the two monochromatic sets from $\binom63$ to get 18. | 930 |
| 2 | The common values are $13$ modulo $20$. The values $13,33,\ldots,2013$ give 101 terms. | 1,230 |
| 3 | Reserve one of every number. The four remaining terms give sums from 4 to 40 in steps of 3, all attainable using four offsets in $\{0,1,2,3\}$. There are 13 values. Restore the printed example $1+1+1+4+7+7+10+10=41$. | 1,390 → 1,290 |
| 4 | The process is invariant under all relabelings, so its 16 captains form a uniformly distributed 16-subset of 64. The chance for the two named players is $(16/64)(15/63)=5/84$. | 1,520 → 1,240 |
| 5 | Let $s=a+c$. The sum is $101s+20b$. The three-digit palindromes require $1\le s\le9$ and $0\le b\le4$, giving $5(1+\cdots+9)=225$. A four-digit palindrome starts and ends in 1, so $s=11$ and the only possibility is $1111$. This gives eight more, totaling 233. | 1,710 |
| 6 | For $n=\prod p_i^{e_i}$ the divisor count is $\prod(ne_i+1)=5^2\cdot13$. One prime gives $ne=324$, with only $n=3^4=81$. Two primes give factor pairs $(5,65)$ or $(13,25)$, and the common divisors of their decremented factors leave only $n=12$. Three primes would force $n\mid4$. The sum is 93. | 2,080 |
| 7 | Starting at $2m$, delaying the first halving by $2r$ increments costs at least $r$ more than halving first and then making $r$ increments. An odd input must increment first. Reversing the optimal steps gives moves of costs 1 and 2 from every node except 1, which has only the move to 2. The count is $1+\sum_{j=0}^{11}F_{j+1}=377$. | 2,450 |
| 8 | The conditional mean of the next digit given $p_i$ is $(p_i+9)/2$, so $\mathbb E p_i=9-(9/2)2^{-i}$. The discounted decimal sum is $1-9/19=10/19$. | 2,560 → 2,130 |
| 9 | Multiplying by $101!$ gives terms $k!(101-k)!$. Wilson reduces each to $(-1)^kk$ modulo 101. The five consecutive odd/even pairs each contribute 1. | 2,720 → 2,080 |
| 10 | A shortest odd cycle would have length 5, 7, or 9. Each outside vertex can connect to at most half its vertices, rounded down. Mantel on the outside graph gives total edge bounds 21, 18, and 13, respectively. Thus the graph is bipartite. It is connected because a disconnected triangle-free graph on ten vertices has at most 20 edges. Its unique parts have sizes 4+6 or 5+5. Count $\binom{10}{4}\binom{24}{2}+\tfrac12\binom{10}{5}\binom{25}{3}$ and divide by $9!$ to get $23/24$. | 3,340 → 3,060 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2021/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2021/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The cut adds twice its length to the original perimeter. The diagonal has length 29, so the maximum total is $82+58=140$. | 980 |
| 2 | Six centers separated by at least 2 fit in an equilateral triangle of side 4. Offsetting gives an outer side of $4+2\sqrt3$ and area $12+7\sqrt3$. Oler's packing inequality verifies that no other triangle does better, as detailed below. | 1,950 → 3,150 |
| 3 | The two horizontal sides are 7 and 4 and their vertical separation is $3\sqrt3$. Reflecting $B$ in $CD$ straightens the equal-angle route. Its length is $\sqrt{11^2+27}=2\sqrt{37}$. Restore the printed radical coefficient. | 1,800 |
| 4 | The turning angles $165^\circ$ and $-120^\circ$ repeat eight times. At each reflex vertex the two unit sides form an equilateral notch. The notch chords bound a unit regular octagon, so the area is $2+2\sqrt2-2\sqrt3$. | 1,950 |
| 5 | The right angle gives $AB=10$ and $MT=5$ for its midpoint $M$. Equal tangent powers put $M$ on $PQ$ and give $MP\cdot MQ=25$. The nearer tangent is on the $Q$ side, so $MP=9$, $MQ=25/9$, and $PQ=56/9$. | 2,030 |
| 6 | The official unfolding supplies a route of length $\sqrt{41}$. An exact enumeration on the 72 unit surface faces finds no shorter route, including routes through an intermediate surface vertex. See the method below. | 2,560 → 3,210 |
| 7 | With $B$ at the origin and the line horizontal, write $A=(u,7)$, $C=(v,-4)$. Their squared lengths are $s^2$, and the $120^\circ$ dot product gives $uv=28-s^2/2$. Squaring gives $(s^2-49)(s^2-16)=(28-s^2/2)^2$. Thus $s^2=148/3$ and the area is $74\sqrt3$. Restore the printed radical coefficient. | 2,720 → 2,230 |
| 8 | Put $B=(0,0),C=(14,0),A=(9,12)$, so $O=(7,33/8)$. In coordinates translated to $A$, the two circle equations have vertical linear coefficients $123/40$ and $253/24$. Their negatives give the second roots on the vertical line, with difference $112/15$. | 2,880 → 2,480 |
| 9 | With $C=(0,0),D=(3,0)$ take $P=(\sqrt3,1)$ by reflection. The valid equilateral completion is $A=(3/2+\sqrt3,3\sqrt3/2-1)$, and $B$ is $A$ rotated $60^\circ$ about $C$. The midpoints are $B/2$ and $(A+B)/2$. Their area determinant with $P$ gives $(12+5\sqrt3)/16$. | 3,100 → 2,740 |
| 10 | Each line minimum is a reflected-focus distance. Put $c=BC$, $r=\sqrt{14}$, and $d=\sqrt{c^2+r^2}$. Set $A=(0,0)$, $I=(d,0)$ and the antipodes at $(d+r^2/d,\pm cr/d)$. For each target line the square of the reflected distance is $PQ^2+4d_Pd_Q$, with $d_P,d_Q$ the signed point distances. As detailed below, the four squares are 72. The sum is $24\sqrt2$. Restore the printed radical coefficient. | 3,700 → 3,180 |

**Geometry #2 lower bound.** For an enclosing triangle with area $K$ and perimeter $P$, the inward parallel triangle for the centers has scale $f=1-P/(2K)$. Its area and perimeter are $Kf^2$ and $Pf$. Oler's inequality for centers at distance at least 2 bounds their number by $Kf^2/(2\sqrt3)+Pf/4+1$. At fixed $K$ this right side decreases with $P$: the derivative is $1/4-1/(2\sqrt3)+(P/K)(1/(4\sqrt3)-1/4)<0$. The equilateral triangle minimizes $P$ at fixed $K$. At the candidate area its inward triangle has side 4 and the bound is exactly six, and for a smaller feasible area the equilateral bound is strictly below six.

**Geometry #6 verification.** Keep cube cells whose three indices have at least two coordinates outside the central index. Every edge of the 72 exposed unit squares has two incident faces. A shortest path between vertices decomposes into straight unfoldings, split wherever it visits a surface vertex. From each of the 64 surface vertices and each incident face, enumerate the 21 positive primitive integer directions $(a,b)$ with $a^2+b^2\le41$ in that face's first quadrant. Trace each direction across edges in rational crossing order, reflecting the next square into the planar grid, until its next grid vertex. Include the unit edge walks. This covers all vertex-to-vertex segments that could belong to a path at most the candidate length. The shortest direct unfolding has squared length 41. In the graph without the direct edge, Dijkstra with every length rounded down to $10^{-8}$ gives lower bound $6.41421356>\sqrt{41}$.

**Geometry #10 signed offsets.** Write $w=cr/d$, so $PQ^2=4w^2$. On $EF$ both distances are $2r^2/d$. On each side tangent from $A$ the distances are $2r$ and $2r^3/d^2$. On $BC$ the inward normal has horizontal component $-3r/d$ because the altitude from $A$ is $4r$. Its vertical component has squared magnitude $1/7$. The two distances are $5r/7\pm w/\sqrt7$ with product $16/3$. Substituting each pair gives squared length 72. Each reflected line segment crosses its line because the original signed distances have the same sign, so the four minima are individually attained.

## BMT problem audit, 2022 individual rounds (2026-11-27)

Independently solved the 30 Algebra, Discrete Math and Geometry problems and revised 20 author estimates, raising those that need long casework or geometric coverage arguments. Geometry #7 and #10 have their radical coefficients restored, and #10 accepts both geometrically valid values. The underspecified #5 is excluded from scoring. #9 is marked for self-check after a counterexample to the official minimum, so its exact minimum remains open. The explanations for Geometry #5, #7, #9 and #10 sit beside the official PDF link in Practice and Arena review. Codex's PR #464 (merged as ea04837) carries the data.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2022/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2022/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The repeated map $x\mapsto12x-220$ fixes 20. | 690 |
| 2 | For $u=2^x$ the equation is $(u-2)(u-8)=0$. The exponents sum to 4. | 1,230 → 1,010 |
| 3 | For geometric ratio $r$, arithmetic continuation gives $d/a=2r^2-r$. Completing the square yields the attained minimum $-1/8$. | 1,390 |
| 4 | If $m=\lceil x\rceil>0$, then $m(m-1)<mx\le m^2$ forces $m=45$. If $m=-k<0$, then $mx\in[k^2,k(k+1))$. For $k\le44$ this is below 1980, and for $k\ge45$ it starts at 2025 or higher. The answer is $[674/15,2023/45)$. | 1,550 |
| 5 | Reflection about $(24,24,24)$ preserves the sum and sum of squares. It sends $T$ to $48-T$, so the two extrema sum to 48. | 1,710 → 1,390 |
| 6 | $g(x)=f(x+6)-f(x)$ equals $x^4+\lambda\prod_{j=1}^5(x-j)$. Evaluate at $-3,3,9$. The product is odd about 3 and cancels, leaving $81+81+6561=6723$. | 2,080 → 1,860 |
| 7 | Split $1/(1-r^2)$ into the two simple fractions. Summing gives $\tfrac12(P'(1)/P(1)-P'(-1)/P(-1))=2025/2023$. | 1,980 → 1,840 |
| 8 | $G(t)=\prod(x_i+t)$ is monic of degree 2022, with $\Delta^{2022}G(0)=2022!$. The corresponding difference of $2^t$ is 1. Since the earlier samples agree, their final samples differ by $2022!-1$. | 2,720 → 2,280 |
| 9 | The tangent sum and difference identities make $x_n$ the tangent of a Fibonacci-angle sequence. In units of $15^\circ$ the angles are $4,-3,1,-2,-1,-3,-4,-7,-11,-18$. The first undefined tangent, at 10, also makes the original coefficient zero with nonzero right-hand side. | 2,610 → 2,410 |
| 10 | Vieta gives $r=2022-p-q$ and $q^2-(2022-p)q+p^2-2022p+2022=0$. For any root $u$, $1/(u-1)=(u^2-2021u+1)/336$. Substitute both identities into the cyclic definitions and reduce the expanded polynomial with the cubic in $p$ and the monic quadratic in $q$. Exact rational reduction gives the constant $-674$. | 3,340 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2022/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2022/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Choose the two different foods and the shared food in order: $3\cdot2\cdot3=18$. | 780 |
| 2 | A divisor with both a factor 2 and a factor 5 ends in zero. The five pure powers of each prime plus 1 all pass, giving 11. | 1,230 → 1,020 |
| 3 | The coin products $4,8,16$ have probabilities $1/4,1/2,1/4$. Two dice exceed them in 30, 10, and 0 of 36 cases, respectively, giving $25/72$. | 1,390 → 1,250 |
| 4 | Subtract sequences with at most two switches. Choosing the initial winner and switch positions gives $2^{10}-2\left(1+9+\binom92\right)=932$. | 1,550 → 1,420 |
| 5 | A $d$-digit solution has $n\le (9d)^2+18d-2$, excluding $d\ge5$. For $d=4$, the first bound $n\le1366$ makes the digit sum at most 22, forcing $n\le526$. The digit sum is $1\bmod3$ because $n\equiv s(n)\bmod3$, so check $s=25,22,19$ at the top. Only 19 works, giving 397. | 1,800 → 1,940 |
| 6 | Sort the three exponents $i\le j\le k$ and use $2^k$ for the linear coefficient. A positive discriminant requires $2k>i+j+2$. For the complement, deficits $(k-j,k-i)$ can only be $(0,0),(0,1),(0,2),(1,1)$. These account for $8+21+18+21=68$ of 512 ordered draws, giving $111/128$. | 1,950 → 2,210 |
| 7 | The first of $m$ specified cards appears on average at $53/(m+1)$, from uniform gaps. The stopping time is the maximum of the first ace and first king indices, so its expectation is $53/5+53/5-53/9=689/45$. | 2,190 → 1,840 |
| 8 | With $z_n=a_n+ib_n$, $z_{32}=10(3-i)^{31}$. The binomial theorem modulo 31 gives $10(3+i)$, hence 3010. | 2,500 → 2,100 |
| 9 | The even-cardinality projection gives $N=(\binom{84}{42}-\binom{42}{21})/2$. Lucas gives $N\equiv 2\bmod41$ and $22\bmod43$. The Chinese remainder is 1355. | 3,050 → 2,730 |
| 10 | Sum $r_2(d)=4\sum_{k\mid d}\chi_4(k)$ over $d\mid10!$. The prime power contributions for $2^8,3^4,5^2,7$ are $9,3,6,1$, so there are 648 pairs. | 3,160 → 2,860 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2022/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2022/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | On $[0,2]^2$ the creases are $x+y=3$, $y-x=1$, and $x=1$. The remaining outline has vertices $(1,0),(2,0),(2,1),(1,2)$, with maximum separation $\sqrt5$. | 1,080 |
| 2 | The side direction of the outer square has unit vector $(2,1)/\sqrt5$ up to reflection. The projected width of the original square along it is $30/\sqrt5$, giving area 180. | 1,430 |
| 3 | The figure shows the difference of two homothetic regions bounded by rays at A and arcs facing A across the circle centers. The smaller area is $2\sqrt3+4\pi/3$ from two triangles and a $120^\circ$ sector. The larger region has four times that area, so the shade is $6\sqrt3+4\pi$. | 1,650 |
| 4 | The original triangle has area $3\sqrt3$. The moving triangle sweeps one triangular patch outside each original side, each of area $\sqrt3/4$, giving $15\sqrt3/4$. The coverage argument is below. | 1,890 → 2,230 |
| 5 | The tilt makes the difference in the rear track radii $\sqrt{40^2+1^2}$. If the rear wheels turn together, their radii are in ratio $10:9$, making the front rotation $114\sqrt{1601}$ degrees. The printed conditions permit separate rear wheel angular speeds and leave the track radii free up to their difference. Exclude from scoring. | 2,130 |
| 6 | Heron gives inradius $\sqrt{15}/3$ and altitude to $MT$ of $3\sqrt{15}/4$. Scaling the triangle about $B$ takes the incenter to the line $MT$ at factor $9/5$, with its projection between $M,T$. Hence $AY=72/5$. | 1,890 → 1,770 |
| 7 | $\sin(A/2)=\sqrt{15}/6$ gives $\cos A=1/6$. From $AH=2R|\cos A|$, $R=12$ and $BC=4\sqrt{35}$. Restore the printed coefficient. The segment-distance reading gives the same value, as shown below. | 1,950 → 1,840 |
| 8 | The radius at stage $n$ is $\prod_{k=2}^n\sec(\pi/2^k)=2^{n-1}\sin(\pi/2^n)$. The limiting area is $\pi^3/4$. | 2,450 → 2,150 |
| 9 | A radical axis can miss the radical plane from two disjoint spheres. Exact elimination gives 725 intersecting quadruples for one valid family, and a projection bound gives a universal lower bound of 693. The exact minimum remains open in this audit. Use self-check. | 3,100 |
| 10 | The orthic chord gives $|\cos A|=\sqrt3/2$ and the tangent length gives $XA=4\sqrt3$. The two possible triangles give $XY=2\sqrt{21}$ and $2\sqrt{21}/7$, respectively. Restore the published coefficient and accept both values. | 3,220 → 2,870 |

**Geometry #4 coverage.** Put the starting triangle at $v_0=(2,0)$, $v_1=(-1,\sqrt3)$, $v_2=(-1,-\sqrt3)$, and move the vertices linearly over $0\le t\le1$ to $(3/2,\sqrt3/2)$, $(-3/2,\sqrt3/2)$, and $(0,-\sqrt3)$, respectively. Relative to the side $x+\sqrt3y=2$, the three signed values of $x+\sqrt3y-2$ are $t,-2t,-6+t$. The moving edges through $v_0(t)$ meet that side at $x=1-t/2$ and $x=2-t+t^2/4$. Both intersections and $v_0(t)$ lie in the fixed triangle spanned by $v_0(0),v_0(1)$ and the base point with $x=1/2$. For a fixed signed value $0<d<1$, taking the first moving edge and varying $t$ from $d$ to 1 sweeps every $x$ between its endpoint values $2-d/2$ and $1/2+d$. These are the full slice of the fixed triangle. Its base length is $\sqrt3$ and perpendicular height $1/2$. The three such patches have disjoint interiors since each lies in the original hexagon outside one side of the original triangle.

**Geometry #7 segment endpoint.** If the closest point on segment $AC$ were $C$ with a perpendicular projection strictly beyond it, set $c=\cos(A/2)$ and $u=AC$. Then $c^2>7/12$ and $u=6c-\sqrt{36c^2-21}$. Consequently $uc\le 7/2$, since $6h-\sqrt{h(36h-21)}\le 7/2$ for $h\ge7/12$. The angle-bisector length formula gives $YC/BC=1-3/(uc)\le1/7$, so $BC\ge7\sqrt{15}$. But $AH$ gives $BC=4\tan A<4\sqrt{35}<7\sqrt{15}$, a contradiction. The projection is positive along the ray $AC$, so the endpoint $A$ cannot be closest. A projection on the segment is feasible: for $c=\sqrt{21}/6$, use the two positive roots of $z^2-Sz+3S/c$ for $AB,AC$, where $S=\sqrt{21}+\sqrt{581}$ and the larger root is $AC$.

**Geometry #9 counterexample and bound.** Use centers $P_i=(t_i,t_i^2,t_i^3)$ with $t=(-5,-4,-3,-1,1,4,5)$ and radii $r_i^2=R^2+\|P_i\|^2-100^i$ for indices $i=0,\ldots,6$. A Vandermonde determinant shows no four centers are coplanar. For large $R$ all seven radii are nearly equal and each pair intersects in a circle. The radical plane for $i,j$ has equation $2(P_j-P_i)\cdot x=100^j-100^i$. Exact rational elimination over the $\binom{21}{4}=5985$ quadruples gives 725 consistent systems. The four-edge graphs that contain a 4-cycle or a triangle with an edge to a fourth center always give a point, because any four centers are affinely independent. An additional triangle with a disjoint edge gives a point unless the edge direction is parallel to the triangle's plane and the constants are inconsistent. For any particular disjoint edge, project the five other centers along its direction. Their images are distinct and no four are collinear. At most two triples can be collinear, because three triples with pairwise intersections of size at most one would use at least six points. Thus at most $2\binom72=42$ of the official 735 cyclic quadruples can fail, giving the 693 lower bound.

**Geometry #10 two configurations.** Set $B=(0,0),C=(8,0),X=(-4,0)$ and take $A=(u,v)$ with $v>0$. Tangent power gives $(u+4)^2+v^2=48$. The circumradius is 8 by $EF=BC|\cos A|$, so the circumcenter is $(4,h)$ with $h=\pm4\sqrt3$. Subtracting the tangent equation from the circumcircle equation yields $16u+2hv=32$. The two positive-height solutions are $A=(-4,4\sqrt3)$ and $A=(20/7,4\sqrt3/7)$. Project $B$ onto line $AC$ and $C$ onto line $AB$, then intersect the line of the projections with $y=v$. This gives $Y=(2,4\sqrt3)$ and $Y=(-22/7,4\sqrt3/7)$, respectively. The printed segment notation would exclude both configurations if it required both feet inside the segments. The official construction already uses an extended side, so the grader accepts both line interpretations.

## BMT problem audit, 2023 individual rounds (2026-11-27)

Independently solved and reviewed the 30 Algebra, Discrete Math and Geometry problems and revised 24 author estimates against the shortest complete solutions found. The radical coefficients in Geometry #1, #8 and #9 are restored. Six notes beside the official solutions cover the imported keys and several corrections to the official write-ups. Codex's PR #466 (merged as 2199116) carries the data. Validation (Codex): all gates and the short-answer grading suite passed, and the regression checks accept the three restored radicals and reject their imported values. Chromium placed the grading notes beside the official PDF links in Practice and Arena review.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2023/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2023/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Substituting $(20,23)$ gives slopes 1 and 0, with sum 1. | 1,030 → 800 |
| 2 | Equal signs give the difference of magnitudes, 20. Opposite signs give their sum, 23. Both occur, giving 43. | 1,270 → 1,010 |
| 3 | Cancelling $r^{2020}$ gives $16r^3=56$, and $b_6-a_6=40(7/2)^2=490$. | 1,490 → 1,300 |
| 4 | On $[n,n+1]$ the slope is $2n+1$, so $g(x,y)=y^2+(x-y)(2y+1)$. A polynomial that vanishes on each horizontal interval is zero on every horizontal line of integer height and hence everywhere. The value is $529-141=388$. | 1,770 |
| 5 | For the original polynomial $P$, the transformed monic polynomial is $Q(x)=-P(2-x)$. Therefore $B-M+T=1-P(3)=2006$. | 1,770 → 1,510 |
| 6 | For the convergent sum at $z=1/10$, the recurrence gives $(1-z-xz^2)\sum a_nz^n=z$. The sum 1 forces $x=80$. Both characteristic roots $(1\pm\sqrt{321})/2$ have modulus below 10, verifying convergence. | 1,890 → 1,730 |
| 7 | The factors $a\pm ib$ each have degree 5 and the same leading coefficient $\pm1$. Pick any five of the ten roots for the first factor, yielding $2\binom{10}5=504$ pairs. Real coefficients require one root from each conjugate pair, giving $2(2^5)=64$. The difference requested is $504-2(64)=376$. | 2,560 → 2,330 |
| 8 | Vieta gives $t=(x+y+c)(xy+c(x+y))/(xyc)$ for legs $x,y$ and hypotenuse $c$. Set $s=(x+y)/c\in(1,\sqrt2]$ and use $xy/c^2=(s^2-1)/2$. The ratio becomes $s+1+2s/(s-1)$, strictly decreasing on the interval, so its minimum is $5+3\sqrt2$. | 2,290 |
| 9 | An input outside $[0,1]$ leads to strictly negative terms and cannot reach zero. Inside it, write $1-2x_1=\cos\theta$ for $0\le\theta\le\pi$. Then $1-2x_{2023}=\cos(2^{2022}\theta)$, which equals 1 at $2^{2021}+1$ evenly spaced angles. | 2,450 → 2,230 |
| 10 | The cubic factors as $(B+3M-T)(-B+M+4T)(2B-M+T)$. Testing the signed ordered factors of $2023=7\cdot17^2$ in these three linear equations leaves $(B,M,T)=(46,-9,18)$, with factors $1,17,119$ and sum 55. The published intermediate grouping has sign slips. | 2,990 → 3,160 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2023/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2023/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The repeated outer digit is 1 or 6. The digit sum forces the middle digit to be 7 or 6, respectively. Only 171 has distinct outer and middle digits. | 1,230 → 1,050 |
| 2 | Each ordering of the multiset with two copies of each name is valid, with the first occurrence marking entry and the second exit. The count is $6!/(2!)^3=90$. | 1,430 → 1,170 |
| 3 | An increment changes its trailing 9s to 0s. It increases the number of 4s exactly when it changes the preceding 3 to 4. The four possible suffix lengths give $1000+100+10+1=1111$. | 1,620 → 1,400 |
| 4 | The allowed residues modulo 11 are $1,3,6,8$. The range $1,\ldots,499$ contains 45 full blocks plus four entries, so the count is $45\cdot4+2=182$. | 1,550 → 1,300 |
| 5 | Let $q=5/6$. The probability of missing on all $N$ new rolls is $\mathbb E q^N=(1/6)q/(1-q^2)=5/11$. Its complement is $6/11$. | 1,800 → 1,590 |
| 6 | The second gcd reduces to $\gcd(x+17,1715)$. Exclude $2\mid x$, $3\mid x$, $5\mid x+17$, and $49\mid x+17$. CRT gives $384=2^7\cdot3$ per block of $1470$, and $210\cdot2023=1470\cdot17^2$. The endpoint is even and excluded automatically. The prime sum is $14+3+34=51$. | 2,290 → 1,950 |
| 7 | For adjacent sides, the area difference is $1-UV$, with mean $3/4$. For opposite sides, it is $|1-U-V|$, with mean $1/3$ by integrating the two triangles of the unit square. The respective weights are $2/3,1/3$ and the overall mean is $11/18$. | 2,240 → 2,010 |
| 8 | Divisor convolution preserves multiplicativity, and $S_k(p)=1+pS_{k-1}(p)=1+p+\cdots+p^k$. Multiply the three geometric sums for $2,3,5$ modulo 1001 to get 232. | 2,400 → 2,210 |
| 9 | Assign each number one of three section labels, then sort each section in its required direction. Every resulting permutation with a descent has a single contiguous descent run, and there are four assignments, according as its first and last elements move into the middle or stay outside it. The increasing permutation has eight assignments with an empty middle and seven with a singleton. Thus the count is $(3^7-15)/4+1=544$. Each counted permutation also admits a split with both dividers between books. | 2,450 |
| 10 | The other root $\beta$ lies in $(-1,0)$, so $\lfloor\alpha^{1000}\rfloor=\alpha^{1000}+\beta^{1000}-1$. The discriminant 17 is a nonsquare modulo 997 by quadratic reciprocity, since $997\equiv11\bmod17$. Frobenius exchanges the roots. The power sum is thus $\alpha\beta(\alpha^2+\beta^2)=-2(9+4)=-26\bmod997$, and the floor has remainder 970. | 3,160 → 2,830 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2023/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2023/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The semicircle fits a rectangle of width 4 and height 2, yielding diagonal $2\sqrt5$. Restore the coefficient. | 980 → 830 |
| 2 | The equilateral triangle's center is $3\sqrt3/2$ from a side. A trisection point is $3/2$ from its midpoint, so the circle radius squared is 9 and the area is $9\pi$. | 1,360 → 1,200 |
| 3 | Add the cylinder volume $972\pi$ and the frustum volume $(4\pi/3)(81+135+225)=588\pi$, giving $1560\pi$. | 1,460 → 1,370 |
| 4 | The circle's contact with $BC$ lies between $B$ and $C$, inside the wedge. The tangent lengths from each vertex give $BC=BP+CQ$. Hence the perimeter is $AP+AQ=2\sqrt{17^2-8^2}=30$. | 1,590 → 1,460 |
| 5 | With $B=(0,0),C=(15,0),A=(0,8)$ and the small radius $t$, the centers are $(t,t)$ and $(15-16t,4t)$. Tangency gives $(15-17t)^2=16t^2$. The incircle radius 3 bounds $4t\le3$, leaving only $t=5/7$. | 1,920 |
| 6 | Write $MX=u$, $BM=4u$. Intersecting chords give $AM=CM=2u$. The $45^\circ$ angle makes the circumradius $2\sqrt2u$. Use chord $BX=5u$ to get the central half-angle sine $5/(4\sqrt2)$ and double it, yielding $5\sqrt7/16$. | 1,980 → 1,810 |
| 7 | The triangular face must have side 2, as an apex at distance 2 from the vertices of a side-4 equilateral triangle is impossible. The center projects to the base incenter since the three contacts are on the edges. On the axis, the altitude is $h=2\sqrt{33}/3$. Equating squared distances to base and lateral edges gives axial heights $2h/11$ and $-4h/11$. The latter puts each lateral contact outside its edge. The radius is $3\sqrt{11}/11$. | 2,560 |
| 8 | Write each pair of chord intersections at positions $s_i\mp t_i$ from the corresponding vertex along its oriented side. The circle center projections give $\sum s_i=3L/2$ for side length $L$. Subtracting the corner triangle areas and expanding the side-length squares shows that the area difference has magnitude $\sqrt3/12$ times the squared-length-sum difference. Hence the area difference is $16\sqrt3$. Restore the coefficient. | 2,720 → 2,440 |
| 9 | The angle conditions force $T$ to be the reflection across $BC$ of the ray $MA$, at distance $MT=(BC/2)^2/AM$. This gives $AM\cdot AT=AB\cdot AC$, and the cosine at $A$ then gives $(BC/2)^2=81-126(2/7)=45$. The correct result is $6\sqrt5$. The official cosine-rule line has a factor typo. Restore the coefficient in grading. | 3,050 |
| 10 | Use coordinates centered at $O$ with $BC$ horizontal at height $5r/13$ after reflection. The circle $BOC$ has equation $x^2+y^2=(13r/5)y$. Intersecting it with $OA$ shows $AF$ is $13/5$ times the altitude of $A$ to $BC$. This altitude is $AC(AB/2r)=1$. The circle with diameter $AF$ gives $EG=AF\sin A$ with $\sin A=12/13$. Hence $AF\cdot EG=156/25$ for either configuration. | 3,220 → 2,480 |

**Geometry #8 area and length identities.** For points at positions $x_1,x_2,x_3$ measured clockwise from the three vertices of the equilateral host triangle, subtract the corner triangle areas to get $A=(\sqrt3/4)(L^2-L\sum x_i+\sum_{i<j}x_ix_j)$. By the cosine rule the three squared lengths sum to $Q=3L^2-3L\sum x_i+2\sum x_i^2+\sum_{i<j}x_ix_j$. Take the differences between $x_i=s_i+t_i$ and $x_i=s_i-t_i$. Since the unit edge vectors sum to zero, the circle center projects to coordinates with $\sum s_i=3L/2$. Consequently $\Delta Q=-3L\sum t_i+6\sum s_it_i$ and $\Delta A=(\sqrt3/2)((L/2)\sum t_i-\sum s_it_i)=-(\sqrt3/12)\Delta Q$.

**Geometry #9 configuration check.** Take $B=(0,0),C=(2s,0),M=(s,0),A=(u,v),T=(x,y)$ with $v>0>y$, and write the triangle's angles as $\alpha,\beta,\gamma$ at $A,B,C$. From $\angle BTM=\beta$, the dot and cross products give $x^2-sx+y^2=-su y/v$. If $\psi_M$ and $\psi_C$ are the downward angles of $MT$ and $CT$ from the positive horizontal, then $0<\psi_M<\psi_C<\pi$ and the second given angle equation is $\psi_M=|\psi_C-\gamma|$. The branch $\psi_M+\psi_C=\gamma$ would imply $x>2s$ and $y^2<(x-s)(x-2s)$ because $\gamma$ is acute. But $\sin\beta>\cos\alpha=2/7$ bounds $x$ by $s/2+s/(2\sin\beta)<9s/4$ on the first circle, giving $(x-s)(x-2s)<5s^2/16$. The equation of that circle and $\tan\beta>\cot\alpha=2/\sqrt{45}$ give $-y>4s/\sqrt{45}$, a contradiction. Thus $\psi_C-\psi_M=\gamma$. The equation of the circle $MTC$ is then $x^2+y^2=3sx-2s^2+s(u-2s)y/v$. Subtract the two circle equations to get $T=(s+k(u-s),-kv)$ with $k=s^2/AM^2$. Squaring now gives $(AM\cdot AT)^2=(AM^2-s^2)^2+4s^2v^2=(AB\cdot AC)^2$. The resulting value is realized by $s=3\sqrt5$, $A=(s,9)$, and $T=(s,-5)$.

## BMT problem audit, 2024 individual rounds (2026-11-27)

Independently solved all 30 Algebra, Discrete Math and Geometry problems and revised 25 author estimates. All 30 existing answer keys are verified. Grading notes beside the official solution PDFs flag slips in the worked solutions to Discrete Math #5 and #8 and Geometry #8. Codex's PR #469 (merged as 806e555) carries the data. Validation (Codex): the repository gates and short-answer grading checks passed, and Chromium placed the notes to the right of the official solution links in Practice and Arena review.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2024/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2024/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | At the end the two counts differ by 15, and the larger is twice the smaller. They are 30 and 15, giving 45. | 1,080 → 870 |
| 2 | Multiplying out the two fraction equations gives $x^2-20x-44=0$ and $x^2-24x-52=0$. Subtract to get $x=-2$, and verify both denominators. | 1,360 → 1,080 |
| 3 | Put $g_1=u$. The first two terms force common difference $-u$, so $a_n=1-nu$. Since $1-24u=64u$, $u=1/88$ and $a_{2024}=-22$. | 1,550 → 1,270 |
| 4 | Put $k=\lceil x/24\rceil$, so $\lfloor x/20\rfloor=k+4$. The integer intervals give $24k-23\le x\le 20k+99$ and force $k\le30$. At $k=30$, the greatest permitted $x$ is 699. | 1,770 → 1,650 |
| 5 | There must be one real root $r=2024\pm Z$ and a conjugate pair with real part $-r/2$. Requiring that real part strictly inside the horizontal span of the circle gives $Z>2024$ for the minus branch and $Z>6072$ for the plus branch. The greatest radius with one pair of coefficients is 6072. | 2,290 → 2,100 |
| 6 | Set $a=B+M,b=M+T,c=B+T$. The equations become $a+c=2ac,a+b=3ab,b+c=4bc$. A zero pair sum would force all three variables zero. The reciprocal values are $1/2,5/2,3/2$, and the target is $(1/2)a+(5/2)b+(3/2)c=3$. | 1,890 → 1,740 |
| 7 | Divide the variables by their geometric mean. The product is 1 and the sum equals the sum of pairwise products, so the cubic with those roots vanishes at 1. Each nonconstant sorted triple is therefore a geometric progression $k(v^2,uv,u^2)$ with coprime $v<u$. There are $5+4+2=11$ such progressions for $u=2,3,4$, giving $6(11)+23=89$ ordered triples. | 2,080 → 2,230 |
| 8 | Pairwise differences imply at least three variables are equal. Write the common value as $t$ and the exceptional variable as $\alpha/t-t$, with weight $c$. The objective is $c\alpha/t+(10-2c)t$. The attained minimum is $4\sqrt{2\alpha}$ at $c=1$, while $c=2,3$ give $2\sqrt{12\alpha}$ by AM–GM and $c=4$ gives values above $6\sqrt\alpha$ on $0<t<\sqrt\alpha$. Equating the minimum to $\alpha/2$ gives 128. | 2,400 → 2,520 |
| 9 | The recurrence for $1/b_n$ agrees with that for $a_n$. The map $u\mapsto u+\sqrt{1+u^2}$ sends $\cot\theta$ to $\cot(\theta/2)$. Thus $a_nb_n=\cot\theta_n/\cot(2\theta_n)=2/(1-\tan^2\theta_n)$ for $\theta_n=\pi/(6\cdot2^n)$. For $n>0$ it decreases from $1+2\sqrt3/3$ to 2 without reaching 2, giving the strict upper bound $2\sqrt3/3-1$. | 2,670 → 2,340 |
| 10 | Reindex by $d=b-a$ and $e=c-a$ modulo 5. After cancelling the powers of $\omega$, the product over $e$ is $1-i\tan^5(2\pi d/5)$. Pair $d$ with $-d$ to obtain $S=[(1+X^5)(1+Y^5)]^5$ with $X,Y=5\pm2\sqrt5$ the squared nonzero tangent values. Their sum 10 and product 5 give $X^5+Y^5=76250$, so the bracket is $79376\equiv91\bmod101$. Its fifth power is 91 modulo 101. | 3,340 → 2,930 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2024/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2024/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The first three valid palindromes in descending order are 999, 969, and 939. | 1,130 → 920 |
| 2 | Each position of the five-step pattern is repeated seven times. The ten-step color cap forbids repetitions within the pattern. Choose three other colors and order all five, giving $\binom{12}3 5!=26400$. | 1,430 → 1,260 |
| 3 | Rewrite the fraction as $44/(24-n)-1$. All six negative divisors and the five positive divisors below 24 are possible denominators, giving 11. | 1,490 → 1,220 |
| 4 | There must be two or four changes of color around the cycle. Nonadjacent boundary pairs contribute $2(\binom82-8)=40$. Four boundaries alternate, giving another four colorings. | 1,830 → 1,630 |
| 5 | The one-die polynomial for Clara is $x\Phi_3(x)\Phi_9(x)$. Each of Justin's polynomials must take two cyclotomic factors to have value 9 at 1. The degree-13 requirement forces $x\Phi_9^2$ and $x\Phi_3^2$. The common labels are 1 and 4 with multiplicities 1 and 2 on both dice, giving $5/81$. The official first solution mislabels the larger die and the sum used to bound 4s. | 2,080 → 1,940 |
| 6 | Since $6^3\equiv1\bmod43$, the number with digits $abcde$ is congruent to $5(a+d)+15-8c$. Its range allows only 0 or 43. The latter would force a digit sum $a+d=12$. The former gives $c=5$ and $a+d=5$. Lexicographic maximization gives $(43512)_6=6020$. | 2,030 → 1,780 |
| 7 | Sum over the eight starting positions for GIGI, with $8\binom72=168$ single events. Starts two apart give $6\cdot5=30$ pair intersections and disjoint starts give another 10. Three starts must be two apart, giving four intersections. No four starts fit with four Gs. The probability is $(168-40+4)/330=2/5$. | 2,030 |
| 8 | Stars and bars gives $f(n)=\prod_{p^e\parallel n}\binom{e+5}5$. Increasing an exponent multiplies $f(n)/n$ by $(e+6)/(p(e+1))$. The maximizing exponents are $4$ or $5$ at $p=2$, 2 at $p=3$, and 1 at $p=5$. All others are zero, so the sum is 2160. The displayed worked multiplier for $p=2$ has a denominator typo. | 2,450 → 2,190 |
| 9 | The order of 4 modulo 83 is 41. The sum uses each residue twice, and $-1$ is a square modulo 41, so the square of the once-through sum equals $\sum_{a,b\bmod41}4^{a^2-b^2}$. The invertible change $(s,t)=(a-b,a+b)$ leaves only $s=0$ after summing over $t$, giving 41. Restoring the factor of four gives 81 modulo 83. | 3,220 → 2,520 |
| 10 | Each fixed sum 9, 10, or 11 is realized four times exactly when its four complementary pairs form a domino matching. There are 18 near-perfect domino matchings, with $4!\,2^4$ labelings each. Each pair of sums joins the complementary pairs into a Hamiltonian path, and the grid has 40 directed Hamiltonian paths. A triple intersection is impossible because the union would require six vertices of degree at least three, and the grid has only five. The answer is $3(18)(4!)(2^4)-3(40)=20616$. | 2,940 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2024/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2024/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The highlighted boundary is three semicircular arcs of radius 3, total $9\pi$. | 1,080 → 850 |
| 2 | A marked point has displacement $(3,1)$ from the square center, up to symmetry. The squared radius is 10, so the area is $10\pi$. | 1,360 → 1,140 |
| 3 | The rays tangent to the circle leave $9\sqrt3$ visible outside their wedge. The triangle from $P$ to the two contacts has area $3\sqrt3$. Subtract its circle segment of area $4\pi/3-\sqrt3$, giving $13\sqrt3-4\pi/3$. | 1,770 |
| 4 | Normalize $A=(0,0)$, $B=(2,0)$ and $O=(1,0)$. On the outer circle $x^2+y^2=8x$, so $AP^2=8x$ and $BP^2=4x+4$. The squared ratio $12/7$ gives $x=6$, hence $OP/AO=\sqrt{37}$. | 1,920 → 1,620 |
| 5 | The symmetry diagonal is a diameter, thus 6, because the other chord has length 5. The short diagonal is offset by $\sqrt{11}/2$ from the center. The distinct side lengths have squares $18\pm3\sqrt{11}$, giving semiperimeter $\sqrt{66}$. Area 15 gives inradius $15/\sqrt{66}$ and area ratio $66/25$. | 1,980 → 1,850 |
| 6 | Put $CF$ on a vertical axis through $C$. The given areas fix the horizontal displacements of the feet and the ratio $CF/CG=4/3$. Use the circle with diameter $CF$ and its chord $DE$ to recover the triangle's altitude and side slopes, giving $448/15$. | 2,450 |
| 7 | Set $A=(0,0),E=(6,0),C=(6,h),G=(0,h),F=(u,v)$. The equations $EF=4$ and $AF\perp CF$ give $hv=6u-20$ and $v-h=u(6-u)/v$. The distance from $A$ to $GF$ is then $hv/4=8$, forcing $u=26/3$ and $v^2=80/9$. The line $EF$ meets $BC$ at horizontal displacement $(u-6)h/v=48/5$ from $C$. | 2,400 |
| 8 | Let $k$ be the positive interior chord product. The three orthogonal components of the sphere center relative to $P$ are $(a_i-k/a_i)/2$ for $a_i=\sqrt6,\sqrt{10},\sqrt{15}$. Using $10=k+OP^2$ yields $k^2-6k-27=0$, so $k=9$ and volume $k^3/180=81/20$. The published intermediate quadratic has a sign typo. | 2,400 → 2,180 |
| 9 | The $A$-excenter lies on the circle $IBC$. Its distance from $A$ times $AI$ is $AB\cdot AC=13\cdot83$ by Heron and the half-angle formula. Power at $M$ gives median length 27 or 69. Apollonius with length 69 would give $|AB-AC|>56$. At 27 it gives $AB+AC=72$, so the perimeter is 128. | 2,670 → 2,480 |
| 10 | The chord $EF$ has length 7 and midpoint at distance $1/2$ from $Q$. Put its midpoint at $(0,0)$ and $Q=(1/2,0)$. The tangent condition gives $P=(49/2,0)$. With $A=(0,a)$, intersect $AP$ with the circle of diameter $AI$, where $I$ is the incenter. The equation $QR^2=64$ yields $a^2=2401/32$, so the area is $343\sqrt2/16$. | 3,280 → 3,070 |

**Discrete Math #10 enumeration.** To count matchings, remove the unmatched cell and recurse by pairing the first available cell with each of its available neighbors. The four corner holes give four matchings each and the center hole gives two. To count directed Hamiltonian paths, recursively append any unused neighbor of the last cell. Starting at a corner or the center gives eight paths at each such cell. Edge-center starts give zero by checkerboard parity.

**Geometry #6 reconstruction.** Write $C=(0,0)$, $G=(0,g)$, $F=(0,4g/3)$, and take the chord $DE$ to be $y=g+kx$. Its crossings have $x$ coordinates $8/g,-6/g$ from the areas. Since the feet lie on the circle with diameter $CF$, Vieta in $x^2+(g+kx)^2=(4g/3)(g+kx)$ gives $g^4=144(1+k^2)$ and $k= -3(1+k^2)/g^2$. So $k=-1/\sqrt{15}$ and $g^2=48/\sqrt{15}$. The respective slopes in the form $x/y$ for $CB,CA$ are $\sqrt{15}/5,-\sqrt{15}/9$. The perpendicular line through $F$ to $CB$ meets $CA$ at height $2g$, so the area is $(2g)^2(\sqrt{15}/5+\sqrt{15}/9)/2=448/15$.

**Geometry #10 coordinate check.** Put $s=7/2$, $q=1/2$, $A=(0,a)$ and the incenter at $I=(0,-s^2/a)$ by the right triangles at the tangencies. For a point $X$ on $EF$ the identity $(A-I)\cdot(X-I)=r^2$ holds. Write the tangency $D$ as $A+t(Q-A)$ and use $(D-I)\cdot(P-I)=r^2$ to get $(Q-I)\cdot(P-I)=r^2$, hence the horizontal coordinate $p=s^2/q=49/2$. On $AP$ write $R=A+u(P-A)$. The diameter-circle equation gives $u=(a^2+s^2)/(a^2+p^2)$. Using $pq=s^2$ in the expression for $QR^2$ simplifies it to $q^2+a^2-(a^2+s^2)^2/(a^2+p^2)$. At $QR=8$ this is a linear equation for $a^2$ and gives $2401/32$.

## BMT problem audit, 2025 individual rounds (2026-11-27)

Independently reviewed all 30 Algebra, Discrete Math and Geometry questions and revised 26 author estimates. Notes beside the official solution PDFs confirm the small-base exclusion for Algebra #8 and the segment maximum for Geometry #8. Algebra #10's published calculation assumes ten distinct roots, but the prompt permits repeated entries. The intended value is verified under distinctness, and the question is switched to self-check while the repetition case remains open. This completes the BMT audit: 370 of 370 indexed questions. Codex's PR #469 (merged as 806e555) carries the data; validation is as for 2024, and the grading checks cover the Algebra #10 self-check.

### Algebra

[Problem paper](https://berkeley.mt/archives/bmt-2025/algebra-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2025/algebra-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | The difference of the two given rows is $x+y+z=1$. Add 60 times this to the first row to get 60. | 1,300 → 940 |
| 2 | With $n$ additions the total is $15+20n$ and the mean is 15. Solve $15+20n=15(5+n)$ to get 12 additions and 17 slips. | 1,230 → 1,120 |
| 3 | If the first term is $a$, the common difference is $3a$. The third and fourth terms sum to $17a=34$, so the second term is $4a=8$. | 1,300 → 1,150 |
| 4 | The distinct roots are $-3,-1/2,5$. Under the translation and rotation a root $r$ moves to $-r-4$. The sum is $-27/2$. | 1,590 → 1,490 |
| 5 | The three pairwise sums are cube roots of $2,16,54$. Divide out $\sqrt[3]2$ to get weights 1, 2, and 3 on cube roots of unity. Real sums come from three real roots or from an imaginary cancellation $1+2=3$. After dividing the pairwise sum by two, the possible totals are $3\sqrt[3]2$ and $-3\sqrt[3]2/2$. They sum to $3\sqrt[3]2/2$. | 1,920 |
| 6 | On $0<|x|\le1/2$, $(x+1)/x^2\ge2$, so the sine zeros use indices $k\ge1$. Each $t=10^{k\pi}>6$ gives two roots within the interval of $tx^2-x-1=0$. Their sum is $1/t$. The absolute sum converges since the root magnitudes are bounded by a constant times $t^{-1/2}$, and the paired geometric series is $1/(10^\pi-1)$. | 2,080 → 2,210 |
| 7 | For $P(x)=x^5-1$, multiplying $P'(u)=5u^4$ over its five roots multiplies each pairwise difference squared with sign $(-1)^{10}=1$. The result is $5^5=3125$. | 2,240 → 1,920 |
| 8 | With $x=\ln2,y=\ln3,z=\ln5$, substitute $a=(x+y+z)/(x+y)$ and $b=(3x+y)/(y+z)$. The numerator and denominator share a factor, leaving $(2x+y+z)/(2x+y)=\log_{12}60$. Exact power comparisons exclude every smaller integer base, as detailed below. The sum is 72. | 2,080 → 2,340 |
| 9 | For differences $u+v+w=0$, the fifth-power sum factors as $5uvw(u^2+uv+v^2)$. Distinctness forces an equilateral triple $m+r,m+r\omega,m+r\omega^2$. Then $3m^2=300$, so $m=\pm10$. A real product means $r^3$ is real, so relabel to take $r$ real. Integer real parts force $r=2k$. The least positive values of $m^3+8k^3$ are $488,728,784$, with sum 2000. | 2,670 → 2,520 |
| 10 | If the entries are distinct, they are the full root set of $x^{10}+x^9/10-(512+S)/10$, where $S=\sum a_i^9$. Newton sums give $S=-10^{-9}$. Vieta gives product $-511999999999/10000000000$, hence digit sum 89. This is an actual solution because the resulting polynomial has ten distinct roots. The prompt allows repeated entries and the published argument does not settle whether the negative rational product excludes them. Use self-check. | 2,400 |

### Discrete Math

[Problem paper](https://berkeley.mt/archives/bmt-2025/discrete-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2025/discrete-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Two of the six unordered pairs match in color, giving $1/3$. | 980 → 810 |
| 2 | The conditions reduce to $n\mid10$ and $n+10\mid90$. The unique candidate is $n=5$. | 1,430 → 1,080 |
| 3 | There are $\binom93=84$ positive compositions. The only four distinct positive counts with sum 10 are $1,2,3,4$, in 24 orders. Subtract to get 60. | 1,590 → 1,250 |
| 4 | Adjacent digit residues must sum to 0 modulo 3. The all-zero pattern has $3\cdot4^3$ choices, and the two other alternating patterns have $2\cdot3^4$. The probability is $354/9000=59/1500$. | 1,650 → 1,520 |
| 5 | The exponent in the gcd of three pairwise lcms is the median exponent. Thus two of the integers need a factor $3^4$ and two need a factor $5^2$. Set the remaining exponents to zero and assign the omissions to different integers, giving $81+25+2025=2131$. Assigning both omissions to the same integer gives the larger sum 4051. | 1,890 → 1,760 |
| 6 | Scan 1 through 12, maintaining counts of sequences ending in a multiple or nonmultiple of 3. Each number adds one singleton and extends all sequences of the other type. The terminal counts are 208 and 152, giving 360. | 1,830 → 1,690 |
| 7 | Except for the two full cycles around the table, every permitted permutation is a matching of adjacent swaps and fixed vertices. The matchings of the 14-cycle number $F_{15}+F_{13}=610+233$. Adding the cycles gives 845. | 2,030 |
| 8 | Factor $N=2^{55}3^4 5^{27}101^5$. Only odd divisors affect the parity of $h(k)$. Count them all, then remove those with every odd-prime exponent even. For $k$ the respective counts are odd for 126 and 168 exponent triples, with overlap 28. This gives $(126+168-56)\cdot56=13328$, including all choices for the 2 exponent. | 2,400 → 2,230 |
| 9 | In the complement each degree class is a clique, so there are at most $j+1$ vertices of degree $j$. The cheapest 12-vertex profile fills degrees 0 to 3 to capacity and puts 2 at degree 4, totaling 14 edges. The saturated classes cannot give those last vertices their required degree, so at least 15 edges are needed. Realize 15 with $K_1,K_2,K_3$ and a $K_2,K_4$ joined by four edges, giving degree 3 on the pair and 4 on the four. The maximum in the original graph is 51. | 2,880 → 2,550 |
| 10 | For $p+q\ge2$, reduce to $3^a7^b+2^r=d^2$ with $a=p+q-2,b=q$. Factor for $r=0,2$, use residue modulo 3 for $r=1$, and for $r\ge3$ use modulo 8 and the difference of odd squares. The explicit solutions and a finite exponent bound are below. The target sum is 1998. | 3,580 → 3,380 |

### Geometry

[Problem paper](https://berkeley.mt/archives/bmt-2025/geometry-problems.pdf) · [Official solutions](https://berkeley.mt/archives/bmt-2025/geometry-solutions.pdf)

| # | Independent result and disposition | Elo |
|---|---|---:|
| 1 | Both integer legs are even by residues modulo 4. Dividing by two gives the 3–4–5 triangle, so the legs are 6 and 8. Add three square sides to get 44. | 1,230 → 1,040 |
| 2 | A semicircle of radius 4 is available on the near side. Wrapping at the corner uses 2 meters of rope and adds a disjoint quarter-circle of radius 2. The area is $8\pi+\pi=9\pi$. | 1,430 → 1,220 |
| 3 | The vertices $D,G,K$ lie on a unit circle centered at $A$, with angular positions $90^\circ,108^\circ,120^\circ$ from $AB$. The arc $DK$ excluding $G$ has measure $330^\circ$, so $\angle DGK=165^\circ$. | 1,590 → 1,350 |
| 4 | Put $A=(0,\sqrt3)$ and $B,C=(\mp1,0)$, and let $t=AD/AB$. The perpendicular cevians have horizontal components of magnitude $1+t$ and vertical components of magnitude $\sqrt3(1-t)$. Solve $1+t=\sqrt3(1-t)$ to get $2-\sqrt3$. | 1,860 → 1,530 |
| 5 | Set $B=(0,0),C=(50,0)$. The acute angle conditions and distances give $A=(7,24)$ and $D=(35,20)$ up to reflection. The same side of $BC$ is required for a simple quadrilateral. The shoelace area is 850. | 1,770 → 1,630 |
| 6 | For a tangent circle of radius $t$, its distances to the two centers are $8-t$ and $1+t$. Their sum 9 describes an ellipse with semimajor axis $9/2$ and focal half-distance 2. Its semiminor axis is $\sqrt{65}/2$ and area $9\pi\sqrt{65}/4$. Every point on the ellipse gives an admissible radius. | 1,980 → 1,710 |
| 7 | Let $I,B$ be the interior and boundary counts of the base and $z$ the number of intermediate height levels. The equations are $2B+3z=34$, $2I+(B-3)z=72$, and $Iz=126$. The first and third give $z=2$ or 6. The second leaves $z=6,B=8,I=21$. Pick gives area 24, so the volume is 168. | 2,080 → 1,910 |
| 8 | With altitude foot $D$ and heights $a=AD,h=HD$, the tangent of the visual angle at horizontal distance $t$ is $(a-h)t/(t^2+ah)$, maximizing at $t=\sqrt{ah}$. Since $ah=BD\cdot CD$, at least the longer part of $BC$ reaches that distance. Then $AX^2=a(a+h)$ and $HX^2=h(a+h)$ yield $a=16,h=9$. The base portions are 6 and 24, so the sum is $2\sqrt{73}+8\sqrt{13}$. | 2,560 → 2,350 |
| 9 | Set $B=(0,0),C=(6,0),A=(9/4,5\sqrt7/4)$. Translate coordinates to $H$ so the two circle equations have zero constant. Their radical axis gives $y=(5\sqrt7/12)x$ and the nonzero crossing is $x=-1335/638$. Substitution gives $AK^2=6400/319$. | 2,560 → 2,260 |
| 10 | The two arc midpoints project to the midpoints of $BD$ and $DC$, so $XY=BC/2$. Equal sagitta heights, the sine rule, and Stewart's theorem give $BD/(AB+AD)=DC/(AC+AD)=2^{-1/4}$. Thus $XY=4/2^{1/4}$. The factorization is below. | 2,880 |

**Algebra #8 minimum of the base.** Exact integer powers give $12^{164768}<60^{100000}<12^{164769}$. For $m=2,\ldots,11$, the lower and upper powers $m^{164768/100000}$ and $m^{164769/100000}$ both lie strictly between consecutive integers with lower endpoints $3,6,9,14,19,24,30,37,44,51$, respectively. Each assertion is an integer-power comparison after raising to 100000. Base 1 is undefined.

**Discrete Math #10 exponent check.** For $p+q=1$ the expression has odd 3-adic valuation. For $p=q=0$, even $r$ gives one above a square, and odd $r$ gives $(d-1)(d+1)=9\cdot2^r$. One factor is a pure power of 2, the other is 9 times such a power, and the smaller 2-adic valuation is 1. Their difference 2 forces the pair 16 and 18, hence $r=5$. Otherwise set $a=p+q-2,b=q$. At $r=0$ and $r=2$, factor $d^2-1$ and $d^2-4$ into coprime positive factors. The resulting equations are $3^a-7^b=2$ and $3^a-7^b=-4$. The nontrivial cases beyond $b=1$ would yield $3^j(3^m-1)=7(7^n-1)$ with $j=2$ or 1 and $m,n>0$. The orders of 3 modulo 7, 7 modulo 13, and 3 modulo 43 are 6, 12, and 42. They imply in succession $6\mid m$, $12\mid n$, $42\mid m$, and thus $49\mid3^m-1$, impossible. This leaves $(a,b)=(1,0),(2,1)$ for $r=0$ and $(1,1)$ for $r=2$. At $r=1$, modulo 3 forces $a=0$, so $b\le2$ and only $b=1$ works. At $r\ge3$, modulo 8 forces even $a,b$. Two odd squares differ by $2^r$ and factoring shows $3^{a/2}7^{b/2}=2^{r-2}-1$. With $w=r-2$, LTE gives $v_3(2^w-1)\le1+v_3(w)$ and $v_7(2^w-1)\le1+v_7(w)$, also when either exponent is zero. Thus $2^w-1\le21w$, excluding $w\ge8$. The surviving $w$ are $1,2,3,6$. In the original variables the solutions are $(0,0,5),(3,0,0),(3,1,0),(1,1,1),(2,1,2),(2,0,3),(4,0,4),(0,2,5),(4,2,8)$.

**Geometry #10 sagitta check.** Write $x=BD,y=DC,c=AB,b=AC,d=AD$. The height of the arc midpoint above its chord, measured toward the side opposite $A$, is the circumradius times $1-\cos$ of the angle at $A$. Since the two circumradii are proportional to $c,b$ by the sine rule, equal heights give $x^2-y^2=(c-d)^2-(b-d)^2$ after applying the cosine rule. Stewart also gives $xy(x+y)=(b^2-d^2)x+(c^2-d^2)y$. Eliminating $x+y$ yields $((b-d)x+(c-d)y)((b+d)x-(c+d)y)=0$. The first factor is positive. Writing $x=z(c+d)$ and $y=z(b+d)$ then gives $z^2=((c-d)^2-(b-d)^2)/((c+d)^2-(b+d)^2)=1/\sqrt2$.

## PUMaC problem audit, 2008 papers (2026-11-27)

- Review all 80 indexed Division A and B appearances, covering 54 distinct problems. Cross-check the eight official papers and four joint solutions. Independently solve the problems, verify the displayed statements and topic/card assignments, and revise 74 appearance-level Elo estimates with shared questions kept equal.
- Correct Number Theory A #6 and B #8 to 2,022,058 for the printed positive coefficients. The published 2,016,031 is for nonnegative coefficients.
- Accept defensible alternative readings for the trapezoid slope and the angle between planes. Clarify the integer-exponent domain and replace the false seven-term bound in the odd-reciprocal proof.
- Show the discrepancies alongside the official links in Practice and Arena review.

Codex PR #472. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2008_AlgebraA.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2008_AlgebraB.pdf) · [Joint official solutions](https://pumac.princeton.edu/s/PUMaC2008_AlgebraSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Block $j$ contains one 1 followed by $j$ twos. After 43 complete blocks there are 989 terms with sum 1,935. Add the next 1 and 36 twos to reach 2,008 at term 1,026. The next total is 2,010, skipping 2,009. | 1,430 → 1,260 |
| 2 | | Pair the samples at each opposite pair of inputs. The even part is $x^4-3x^2+2$, the odd part is $x^3-2x$, and the unique degree-at-most-four interpolant actually has degree four. | 1,650 → 1,480 |
| 3 | 6 | Factor $f(n)=n(n^2-1)(9n^2+4)$. Three consecutive integers give the factor 3. Residues modulo 5 and 8 give factors 5 and 8. The gcd of the four values at 17 through 20 is exactly 120. | 2,050 → 1,860 |
| 4 | 7 | $x=29/20$ satisfies all first four inequalities. The third and fifth would require $x^{15}>3^5=243$ and $x^{15}<6^3=216$. Therefore the maximum is 4. | 1,620 → 1,460 |
| 5 | 8 | Reverse the finite sums to obtain $\sum_{j=1}^n(n+1-j)/j=(n+1)H_n-n$. | 1,780 → 1,370 |
| 6 | | The defining equation gives $1/(x^3-2009)=-x$. The polynomial changes sign between 12.5 and 13 and is positive for all $x\ge13$, so the requested nearest integer is $-13$. | 1,620 → 1,420 |
| 7 | | $(1-\Phi_9(x))/(1+x)=-x^5+x^4-x^3$. Agreement at all six primitive ninth roots makes this the unique degree-at-most-five representative, hence minimal. | 2,250 → 1,980 |
| 8 | 9 | Write the polynomial in the monic falling-factorial basis. The integer-value divisibility criterion is $72\mid j!c_j$ for every basis coefficient. The least possible degree is 6 since $72\nmid5!$. Starting at the top and taking the least nonnegative monomial coefficient allowed by the next congruence gives falling coefficients $c_6,\ldots,c_0=(1,15,66,96,72,72,0)$, hence $x^6+x^4+34x^2+36x$. | 3,270 → 2,890 |
| 9 | 10 | On the common domain $x\ne0,1$, the substitution cycles $0,1,\infty$, implying the pole at infinity is at most simple and $\deg p\le3$. Comparing coefficients, or taking the cyclic orbit sum of $x$, gives $p=A x(1-x)+B(-x^3+3x-1)$. The supplied values give $A=5,B=-1$, hence $p(10)=521$. The published domain omits the exclusion $x=1$. | 2,600 → 2,420 |
| 10 | | Order $x\le y\le z$. Clearing denominators gives $z^2\mid x^3+y^3$, so $n\le3z/(x^2y^2)\le3\sqrt2/(x^2\sqrt y)$. Thus $x=1$ and $y\le18$. Checking $y\le z\le \lfloor\sqrt{1+y^3}\rfloor$ leaves $(1,1,1)$ and $(1,2,3)$, giving $n=3,1$ and sum 4. | 3,360 → 2,910 |
| | 1 | $2+4(2^6)/8=34$. | 950 → 800 |
| | 2 | The base-three log is 2. The remaining expression is $6\log_4 8=9$. | 1,210 → 1,010 |
| | 4 | Take $u=3x+1$. The function is $u/(u^2+1)$ with extrema $\pm1/2$ attained at $u=\pm1$, so their product is $-1/4$. | 1,410 → 1,210 |
| | 5 | The two polynomials factor as $(x^3-3x+1)(x^2+3x-1)$ and $(x^3-3x+1)(x^2-3x+1)$. The quadratic factors share no roots. The cubic changes sign across each consecutive pair of $-2,-1,1,2$, giving three common real roots. | 1,820 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2008_CombinatoricsA.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2008_CombinatoricsB.pdf) · [Joint official solutions](https://pumac.princeton.edu/s/PUMaC2008_CombinatoricsSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | For a leading 7 there are $9^2$ choices. For a nonleading 7 there are two positions and $8\cdot9$ choices per position. The total is 225. | 1,300 → 1,100 |
| 2 | 3 | The uniform continuation has one triangle and two squares at each vertex. Dividing the respective incidences by 3 and 4 gives the limiting triangle-to-square ratio $2/3$. | 1,600 |
| 3 | 5 | The nested subsets give three membership states for each of the 2,009 elements, so the sum is $3^{2009}$. | 1,490 → 1,260 |
| 4 | 6 | Pascal cancellation gives the alternating sum as $\binom{x-1}{2008}$. Its roots are $1,\ldots,2008$, with sum 2,017,036. | 2,150 → 1,880 |
| 5 | | Sort the five nonnegative counts. Subtract $0,1,2,3,4$ to leave a partition of 8 into at most five parts, with 18 choices. Order the original counts in $5!$ ways for 2,160. The weighted gap equation in the official listing should read $5A+4B+3C+2D+E=8$. | 1,780 |
| 6 | 8 | The row and column orders form the Young diagram $(4,2,1,1)$. Its hook product is $7\cdot4\cdot2\cdot4\cdot2=448$, giving $8!/448=90$. | 2,020 → 1,850 |
| 7 | | A fixed face is exposed with probability $p=181/1729$ for paint and $q=145/1729$ for removal. The after-removal paint probability evolves by $s\mapsto (1-q)(s+(1-s)p)$, a contraction. Its fixed point times $6\cdot1729$ is $2974267296/537409$. | 2,900 → 2,480 |
| 8 | 9 | Translate the image of zero back to zero. The three-card SET condition then implies $f(-u)=-f(u)$ and $f(u+v)=f(u)+f(v)$ for distinct $u,v$. Oddness gives the repeated-input case. The affine bijections number $81(81-1)(81-3)(81-9)(81-27)=1965150720$. | 3,500 → 2,870 |
| 9 | 10 | In the triangular prism, there are two cycles of length 3, three of length 4, and six of length 5. No five-edge subgraph contains two cycles. The count is $\binom95-2\binom62-3\binom51-6=75$. | 2,300 → 2,080 |
| 10 | | A legal command word is a Dyck path of semilength 2,009. A desired next output forces a pop if it is at the stack top and otherwise forces the required pushes, so the output determines the command word. The number is $\binom{4018}{2009}/2010$. | 2,250 → 2,090 |
| | 1 | Multiply $(10/25)(15/24)(9/23)=9/92$. | 1,210 → 1,000 |
| | 4 | Chessboard coloring requires one hole of each color. A Hamiltonian cycle is obtained by snaking across successive rows and returning along the reserved first column, using the even number of rows. Opposite-color holes leave two even-length paths, each tileable along the cycle. This gives $(2008\cdot2009/2)^2$. | 2,250 → 1,910 |
| | 7 | The same staircase subtraction leaves a partition of 6 into at most five parts, with 10 choices, giving $10\cdot5!=1200$. The weighted gap equation has right-hand side 6. | 1,720 → 1,590 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2008_GeometryA.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2008_GeometryB.pdf) · [Joint official solutions](https://pumac.princeton.edu/s/PUMaC2008_GeometrySol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Circumference 8 gives radius $4/\pi$ and area $16/\pi$. | 900 → 770 |
| 2 | 3 | At signed height $z$, use the planar parallel body of radius $\sqrt{1-z^2}$, with area $30+20\sqrt{1-z^2}+\pi(1-z^2)$. Integrating from $-1$ to 1 gives $60+34\pi/3$. | 2,100 → 1,930 |
| 3 | | The central polygon's apothem is $R\cos75^\circ$ and the original's is $R\cos15^\circ$. Squaring the ratio $\tan15^\circ$ gives $7-4\sqrt3$. | 1,880 → 1,690 |
| 4 | 7 | For $s=x+y$ the squared distance sum is $500+2\sqrt{62500-100s^2}$ and $|s|\le20$. The integers in the distance-sum range $[\sqrt{800},\sqrt{1000}]$ are 29, 30, and 31. Each gives two interior $s$ values and two intersections per $s$, hence 12. | 2,050 → 1,770 |
| 5 | 8 | Under regular pentagon symmetry the radial component of unit speed is $\sin36^\circ$. Dividing the circumradius $1/(2\sin36^\circ)$ by it gives $1+\sqrt5/5$. The published computation assumes the pentagon is regular. | 2,350 → 2,150 |
| 6 | | At $(5/13,3\sqrt3/13)$ the unit vectors to the three vertices sum to zero by direct normalization. The sum of distances is convex and the anchors are noncollinear, so this critical point is the unique global minimizer. | 2,520 → 2,310 |
| 7 | 9 | The leg bound gives $y^2<3x^2+2|x|-1$. With both signs of $x$, an avoiding positive-slope line must pass above the right branch and below the left, so at $x=\pm1$ its ordinate difference is at least 4. The line $y=2x$ attains this. If the printed vertex order is cyclic, $x>0$ and the single branch's minimum avoiding slope is $\sqrt3$, attained by $y=\sqrt3x+1/\sqrt3$. Accept both readings. | 2,750 → 2,370 |
| 8 | | In each orthant the hull is $0\le |x_i|\le1$ with $\sum|x_i|\le2$. Its vertices have at most two entries of magnitude one and belong to the full hull, including the smaller-support points by averaging. The map $t_i\mapsto1-t_i$ halves the unit orthant cube by the sum threshold. The volume is $16/2=8$. | 3,360 → 2,710 |
| 9 | | Place $AB$ along a coordinate axis. Both perpendicular cross-sections of the circumsphere are radius-$\sqrt3$ circles with the same transverse center. Projecting $C,D$ into one section gives a chord of length $\sqrt{7-4}=\sqrt3$. The possible subtended dihedral angles are $\pi/6,5\pi/6$; the smaller angle between the planes is always $\pi/6$. Accept both conventions. | 2,900 → 2,560 |
| 10 | 10 | The unit vectors to the face vertices have pairwise dot product $1/2$. The resulting equilateral spherical triangle has angle cosine $1/3$. The cosine of its excess is $-\cos(3\arccos(1/3))=23/27$. | 3,500 → 2,790 |
| | 1 | The scale factor $(1.3)(0.7)=0.91$ gives a 9% decrease. | 1,100 → 850 |
| | 4 | The eight centers form a side-two cube. From any candidate center the mean squared distance to the corner centers is at least 3, giving radius at least $\sqrt3-1/2$. The cube center attains it. | 1,430 → 1,220 |
| | 5 | The angle of the external tangent with the center line has sine $1/5$. The parallel tangency chords have lengths $4\cos\theta,6\cos\theta$ and separation $24/5$, giving area $48\sqrt6/5$. | 1,920 → 1,760 |
| | 6 | The internal tangent across the two oppositely placed centers makes angle $\arcsin(1/3)$ with their line. The line tangent to the other equal-radius pair is parallel to its center line at $60^\circ$. The requested sine is $(2\sqrt6-1)/6$. | 1,980 → 1,840 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2008_NumberTheoryA.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2008_NumberTheoryB.pdf) · [Joint official solutions](https://pumac.princeton.edu/s/PUMaC2008_NumberTheorySol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Legendre gives $158+31+6+1=196$ factors of 5, with more factors of 2. | 1,240 → 1,050 |
| 2 | 3 | Checking signs, zero and $\pm1$ eliminates the nonpositive cases except $(x,0)$ for positive $x$. For $a\ge3$, $a^b-b^a$ is positive and grows for $b\ge a+1$, since $(1+1/b)^a<a$. Its starting value exceeds 1. The positive pairs involving 1 or 2 are $(2,1),(3,2)$. The organizers credit both printed versions, with the zero-exponent family optional. | 2,150 → 2,320 |
| 3 | 4 | Put $m=2009$. The binomial expansion for exponent $m^k$ gives $(1\pm m)^{m^k}\equiv1\pm m^{k+1}\pmod {m^{k+2}}$. For $j\ge2$, use $j\binom{m^k}j=m^k\binom{m^k-1}{j-1}$ and $v_p(j)\le(j-2)v_p(m)$ for $p\mid m$. The exponents in the question are odd, and cancellation leaves $m^{2009}\bmod m^{2010}$. | 2,600 → 2,290 |
| 4 | 6 | The printed sum over all integers below $n$ diverges. For the intended sum over positive reduced residues, $f(n^k)=n^{2k-1}\varphi(n)/2$. Possible $\varphi$ values are 1 or 2, giving $2,3,4,6$. Keep the scoring exclusion. | 1,920 |
| 5 | | The residues modulo 100 of the four towers are $77,76,79,0$. For the odd bases reduce the upper two exponents modulo 4 and 20. For 18 use its order 4 modulo 25 and divisibility by 4; the power of 20 vanishes modulo 100. The total ends in 32. | 2,200 → 1,950 |
| 6 | 8 | With nonnegative coefficients summing to $t$, the three consecutive generators represent every integer in $[2008t,2010t]$. Adjacent intervals meet or touch once $t\ge1004$, and the last missing value is $2008\cdot1004-1=2016031$. The printed positive-coefficient requirement shifts the representable set by $2008+2009+2010=6027$. Thus the corrected largest missing value is 2,022,058. | 2,450 → 2,060 |
| 7 | | The residue 2 is $13^2$ modulo 167, so its order divides the prime 83 and equals 83. Solve $5n\equiv1\pmod{83}$ to obtain 50. | 1,850 → 1,620 |
| 8 | 9 | The radicand requires $q>p$, and parity forces $p=2$. Then $(q-1-s)(q-1+s)=55$. The factor pairs give $q=9,29$, and only the latter gives the prime triple $\{2,29,31\}$. | 2,020 → 1,690 |
| 9 | | The product inequality gives $xyz<60$. Enumerate $x=1,\ldots,59$, $y\le\lfloor59/x\rfloor$, and $z\le\lfloor59/(xy)\rfloor$ in the original equation. Precisely the eight choices in $\{1,2\}\times\{1,3\}\times\{1,4\}$ work. | 2,300 → 2,110 |
| 10 | 10 | An odd common denominator forces an odd number of terms. Six positive reciprocals already have maximal sum below 1, so a seven-term solution would require all seven positive. Successive bounds force the first five denominators $3,5,7,9,11$, with remainder $422/3465$. The sixth is 13 or 15, and the respective final denominators $45045/2021,3465/191$ are nonintegral. Nine works using $3,5,7,9,11,15,35,45,231$. The published inequality for the first seven itself has the wrong direction. | 2,400 → 2,570 |
| | 1 | Modulo 6 the base 7 is 1, so add all the digits to get $33\equiv3$. | 1,100 → 860 |
| | 5 | From $720=16\cdot9\cdot5$, combine four roots modulo 16 with two each modulo 9 and 5. Neither endpoint is a root, leaving 16 integers. | 1,720 → 1,510 |
| | 7 | The monic product $\prod_{j=0}^5(x-(2j+1))$ vanishes on all odd inputs modulo $2^{10}$ because $v_2(2^6\cdot6!)=10$. Thus every degree at least six can be reduced. The fifth step-two difference of a monic quintic is $2^5\cdot5!$, of valuation 8, so no lower-degree representative exists. The maximum is 5. | 2,820 → 2,460 |

**Verification.**

- All repository gates and the short-answer grading suite passed. Regression checks accept the corrected positive-coefficient result and the alternative geometry readings.
- Chromium verified that the grading notes sit to the right of the links in Practice and Arena review.

## PUMaC problem audit, 2009 papers (2026-11-27)

- Review all 64 indexed Division A and B appearances, covering 39 distinct problems. Independently solve the problems and check the eight original papers and eight solution PDFs. Revise 60 appearance-level Elo estimates, keeping those for shared problems equal.
- Correct the fourth-largest order statistic to 303 and the sum of integer solutions to 1 in both divisions. Accept counting the identity rotation among the symmetries of the concave polygon.
- Display the explanations beside the corresponding official links in Practice and Arena review.

Codex PR #473. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2009_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2009_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2009_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2009_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | The first two polynomials are $(x+41)(x^2-49)$ and $(x+5)(x^2-49)$, so their only common roots are $\pm7$. Substituting in the third selects 7. | 1,570 → 1,300 |
| 2 | 4 | Let $t=\sqrt2+\sqrt3$, so $t^{-1}=\sqrt3-\sqrt2$. The field of $t$ contains both square roots and has degree four. The identity $t^4-10t^2+1=0$ gives $\sqrt2=(t^3-9t)/2$, the unique representative of degree at most three. Thus $P(10)=455$. | 2,150 → 1,860 |
| 3 | 5 | Write $u_i=x_i/i\ge0$. Then $\sum i u_i^2\le10(\sum u_i)^2\le810$, attained at $u_{10}=9$ with all others zero. | 2,050 → 1,420 |
| 4 | 6 | A negative cosine and a negative doubled-angle cosine place the residue of $\alpha$ in $(90,135)$ or $(225,270)$. These intervals alternate along any surviving orbit. On the lower interval, the two-step map is $x\mapsto4x-360$, so its only bounded orbit there is the fixed point 120. The upper orbit starts at 240. The minimum is $120^\circ$. | 3,180 → 2,360 |
| 5 | 7 | Odd powers fail at $x=\pi$. For $n=2k$, convexity gives the minimum of $(\sin^2x)^k+(\cos^2x)^k$ as $2^{1-k}$. The condition $2k\ge2^{k-1}$ holds through $k=4$ and fails thereafter, so $n=8$. | 2,520 → 1,940 |
| 6 | 8 | Setting both inputs to zero gives $f(0)=1$. Setting one to 1 gives $f(h+1)=r f(h)+1$, with $r=f(1)-1$. If $r\ne0$, then $f(-1)=0$ and $r f(-2)=-1$, so $r=\pm1$. The three resulting functions are 1, $h+1$, and the even-integer indicator. Each satisfies the original equation. | 2,820 → 1,990 |
| 7 | | If $a,b,c$ count the minus ones, ones, and twos, then $a=1001-127c$, $b=1008-129c$, and $0\le c\le7$. The ninth-power sum is $7+510c$. Both endpoints are attained and their quotient is 511. | 3,080 → 1,720 |
| 8 | | Put $u=y+z$ and $s=\sqrt{u-t}$. For fixed $u$, completing squares gives a minimum of $1+u^2/3$ on the left. Thus $u-s^2+s\ge1+u^2/3$, or $(u-3/2)^2/3+(s-1/2)^2\le0$. Equality is attained by $(x,y,z,t)=(0,1/2,1,5/4)$, giving 125. | 3,550 → 2,550 |
| | 1 | The positive root is $(2009+\sqrt{2009^2+4})/2$. The rational part is reduced, so $a+b+c=2009+4036085+2=4038096$. | 1,430 → 1,130 |
| | 2 | The positive nested radical is a fixed point of $t\mapsto\sqrt{3+t}$. Its monic irreducible polynomial is $x^2-x-3$, giving $p(5)=17$. | 1,680 → 1,380 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2009_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2009_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2009_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2009_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Split subsets by whether they contain their last available integer. The recurrence is $T_n=T_{n-1}+T_{n-2}$ with $T_0=1,T_1=2$, giving $T_7=34$. | 1,460 → 1,170 |
| 2 | 3 | There are $3^k$ signed placements, with at most $(3^k-1)/2$ positive totals by negation symmetry. Seven weights are insufficient. The eight weights $1,3,\ldots,3^7$ give every required mass by balanced ternary. | 1,950 → 1,710 |
| 3 | 4 | The zero count is even and at most five, so it is 0, 2, or 4. Choose distinct gaps around the ones for $\binom{11}0+\binom92+\binom74=72$. | 1,850 → 1,490 |
| 4 | 5 | Circle–rectangle, circle–triangle, and rectangle–triangle intersections number at most 8, 6, and 6. All can occur with a unit circle, centered square of half-side $0.98$, and concentric equilateral triangle of inradius $0.9$ at a generic orientation. Each side's nearest point is inside the other relevant shapes and the endpoints are outside. Adding the curves gives $2+8+6+6=22$ regions. | 2,200 → 1,950 |
| 5 | 6 | Write $E-d_i-d_j+a_{ij}=3^k$ after deleting $i,j$. Compare deletions $(i,j)$ and $(i,l)$ and sum over $i\ne j,l$ to get $(n-3)(d_j-d_l)=0$. Since $n\ge4$, the graph is regular, and the same equations make every adjacency equal. The graph must be complete. The consecutive factors of $(n-2)(n-3)=2\cdot3^k$ give $n=4,5$, summing to 9. | 3,270 → 2,510 |
| 6 | 7 | Every diagonal uses an endpoint in one of the three odd-numbered coordinate rows of the $7$ by $7$ vertex grid, so at most 21 can be drawn. The coordinate witness below attains 21. | 2,820 → 2,420 |
| 7 | 8 | The fourth largest of five is the second smallest. The six unselected gaps are exchangeable with sum 85, so the second order statistic has mean $2+2(85/6)=91/3$. The corrected floor is 303. The published 606 uses the fourth smallest. | 2,820 → 1,590 |
| 8 | | The seven positions have three available colors. Burnside on the 14 symmetries gives $(3^7+6\cdot3+7\cdot3^4)/14=198$. | 3,180 → 2,170 |
| | 1 | The number returning to Macky in $n$ passes follows $A_{n+1}=2^n-A_n$, with $A_0=1$. Thus $A_7=(2^7-2)/3=42$. | 1,650 → 1,470 |

**Combinatorics A #6 / B #7 witness.** From a lower endpoint $(x,y)$ take the diagonal to $(x+d,y+1)$. The pairs $(x,d)$ for each row are given below. The endpoints are all distinct and the diagonals are in distinct unit squares.

| $y$ | $(x,d)$ |
|---:|---|
| 0 | $(1,-1),(2,-1),(3,-1),(5,1)$ |
| 1 | $(3,-1),(4,-1),(5,1)$ |
| 2 | $(1,1),(4,-1),(5,1)$ |
| 3 | $(0,1),(1,1),(4,-1),(5,1)$ |
| 4 | $(0,1),(4,-1),(5,1)$ |
| 5 | $(0,1),(2,1),(4,1),(5,1)$ |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2009_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2009_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2009_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2009_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | The reflected corner $A'$ on $EF$ is at distance 1 from $B$ and projects to the midpoint of $AB$. Thus $\angle ABA'=60^\circ$ and the fold bisects it to give $30^\circ$. | 1,490 → 1,220 |
| 2 | 4 | Each face through $AB=41$ needs two sides summing to more than 41. Among disjoint pairs one must be $(18,27)$ and the other contains 36 with 7 or 13. If 7 remained for $CD$, the difference bound in the other two faces could not hold in either pairing. Thus the remaining edge is 13. A coordinate check confirms a nondegenerate tetrahedron with this assignment. | 1,620 |
| 3 | 5 | A nonidentity rotation of a simple polygon cannot fix a vertex, so its group order divides 11. Order 11 would make the polygon regular and convex. Two distinct reflections would produce a rotation, leaving at most one reflection. Indenting one vertex of a regular 11-gon along its symmetry axis realizes one reflection. The conventional count including the identity is 2, and the published convention gives 1. | 1,920 → 1,760 |
| 4 | 6 | Put $O$ at the origin and $B$ at unit coordinate $(1,0)$. Then $P=(\cos20^\circ,0)$ and $Q=(\cos40^\circ,\sin40^\circ)/2$. Since $2\cos20^\circ-\cos40^\circ=\sqrt3\sin40^\circ$, the angle's tangent is $1/\sqrt3$, giving $30^\circ$. | 1,720 → 1,540 |
| 5 | 7 | Let $w(x)$ be the parallel slice width on the projection interval $[0,L]$. It is concave, so $w(x)/x$ is nonincreasing. This puts at least a fraction $(a/L)^2$ of the area below $a$, by comparing the two integrals with weights $x$ on either side. Equal areas force $a/L\le1/\sqrt2$, and a triangle with line parallel to its base attains equality. The floor is 2414. | 2,450 → 2,140 |
| 6 | 8 | The faces give the convex regular truncated tetrahedron. Contract its four triangular faces to vertices to obtain the tetrahedral adjacency. Its volume by removing four unit corners from an edge-three tetrahedron is $23\sqrt2/12$. The square is $529/72$, giving 52972. | 1,980 → 2,150 |
| 7 | | Set $B=(0,0),C=(b,0)$, let $d=CD=DE$, and use directions $150^\circ,15^\circ,165^\circ$ for $BA,CD,DE$. The shoelace sum for twice the area is $b^2/2+(2+\sqrt3)bd\sin15^\circ+d^2/2$. Since $(2+\sqrt3)\sin15^\circ=\cos15^\circ$, the area is $BD^2/4=9$. | 2,400 → 2,060 |
| 8 | | Put $x=\angle MBC$. Trigonometric Ceva gives $\sin x/\sin(80^\circ-x)=2\sin20^\circ\sin40^\circ/\sin10^\circ$. The ratio strictly increases for $0<x<80^\circ$. At $60^\circ$, the required identity follows from $2\sin^2 20^\circ\sin40^\circ=(\sin40^\circ-\sin20^\circ)/2=\sin60^\circ\sin10^\circ$. Thus $x=60^\circ$. | 2,900 → 2,390 |
| | 1 | Twelve triangles of area $\frac12\sin30^\circ$ give area 3, so the requested scaled area is 300. | 1,040 → 840 |
| | 2 | Heron gives area $6\sqrt6$ and semiperimeter 9. The squared inradius is $8/3$, giving 160. | 1,330 → 1,100 |

**Geometry A #2 / B #4 feasibility.** Set $AB=41$, $AC=7$, $BC=36$, $AD=18$, and $BD=27$. Along $AB$ the transverse-circle centers for $C,D$ lie at $217/41$ and $638/41$. The squared transverse radii, with common denominator $41^2$, have numerators 35280 and 137600. The squared lateral separation needed for $CD=13$ has numerator 106848, and lies strictly between the squared difference and the squared sum of the lateral radii.

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2009_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2009_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2009_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2009_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Since $99\mid17!$, write the printed integer as $355687008096000+10^7 d$. Modulo 99, $10^7\equiv10$ and 10 is its own inverse, yielding $d\equiv42\bmod99$. The missing digits are 42. | 1,490 → 1,160 |
| 2 | 4 | Divide by $ab$ to obtain $a/b+b/a=a+b$. Both terms on the left are at most their respective terms on the right, with equality in both only at $a=b=1$. There is one ordered pair. | 1,300 → 1,000 |
| 3 | 5 | A prime output is greater than 16. If none of the inputs is 2, the output is divisible by 16. Likewise it is divisible by 3 if no input is 3, and by 5 if no input is 5. Thus the inputs are $2,3,5$ in some order. Their output is 719, prime by trial division below 27. | 1,850 → 1,610 |
| 4 | 6 | Set $d=x-y$. Then $(3d-1)xy=61-d^3$, so $3d-1\mid27(61-d^3)\equiv1646\pmod{3d-1}$. Taking signed divisors of $1646=2\cdot823$ with residue 2 modulo 3 gives $d=-274,0,1,549$. The squared sum $(x+y)^2=d^2+4xy$ is negative except at $d=1$, where it is 121. This gives $(6,5)$ and $(-5,-6)$, with corrected sum 1. | 2,020 |
| 5 | 7 | If the common prefix is $d$, multiply both leading-digit intervals. The resulting normalized power of ten lies between $d^2$ and $(d+1)^2$. Equality at 100 would require both leading-digit lower bounds to be attained, which is impossible for powers of 2 and 5. The only remaining power is 1000, giving $d=31$. Exponent 98 is a witness. | 2,100 → 1,840 |
| 6 | 8 | Put $s=s(n)$. No zero digits gives at most $s$ digits in $n$, so $2^s=s(n^2)\le18s$ and $s\le6$. The necessary congruence $2^s\equiv s^2\bmod9$ leaves 2 and 4. With digit sum at most 4 the largest possible zero-free number is 1111. Its square 1234321 has digit sum 16, so it works. | 2,250 → 1,800 |
| 7 | | The Euclidean algorithm gives $1257\cdot366-2009\cdot229=1$. A fraction strictly between $229/366$ and $1257/2009$ has denominator at least $366+2009$, by the determinant-one relation. Thus $p_0+q_0=229+366=595$. | 1,950 → 1,780 |
| 8 | | The totient of $2^{k+1}-1$ being a power of two forces a product of distinct Fermat primes. If their exponents are $e_i$, then they are distinct powers of two with $\sum e_i=k$. The binary expansion of $\prod(1+2^{e_i})$ has one bit for each distinct subset sum. For all bits 0 through $k$ to occur, the exponents must be $1,2,4,\ldots,2^{r-1}$, yielding $k=2^r-1$. The first five Fermat numbers are prime and the sixth has factor 641, so the maximum is 31. | 3,180 → 2,730 |
| | 1 | Completing the square gives $(2x+y)^2=112-3y^2$, with $|y|\le6$. Exactly $y=\pm2,\pm4,\pm6$ give positive squares with the required parity, producing 12 pairs. | 1,430 → 1,300 |
| | 2 | From $n=4$ onward the sum is $33\bmod10$, since all later factorials are divisible by 10. Only $n=1,3$ work among the first three, with sum 4. | 1,300 → 1,040 |

**Verification.**

- All repository gates and the short-answer grading suite passed. Regression checks exercise the corrected keys in both divisions and both symmetry conventions.
- Chromium confirmed that the order-statistic and integer-solution notes appear beside the official PDF links in Practice and Arena review.

## PUMaC problem audit, 2010 papers (2026-11-27)

- Review all 64 indexed Division A and B appearances, covering 49 distinct problems. Independently solve the problems, compare the statements and keys with the eight original papers and solution PDFs, and revise 63 Elo estimates. Shared questions keep equal ratings.
- Use self-check for Algebra A #8. The official solution adds an existence assumption, and the printed conditions allow a counterexample.
- Accept the alternate values supported by the printed geometry questions about the rectangular walk and the point source. Explain the existing two-answer grading for the nested radical, and clarify the index in the polynomial-function prime factor sum.
- Display these explanations beside the corresponding official links in Practice and Arena review.

Codex PR #475. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2010_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2010_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2010_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2010_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | | Evaluate the polynomial at 1 to get $(63-61)^4=16$. | 1,070 → 770 |
| 2 | | The nonzero contributions are for $n=1,\ldots,10$ since $2^{10}\le2010<2^{11}$. The floors are $2010,44,12,6,4,3,2,2,2,2$, giving sum 2077 after subtracting ten. | 1,850 → 1,360 |
| 3 | 4 | Rewrite the equation as $2^{x/2}=\lvert x\rvert$. Strict convexity gives exactly the positive intersections 2 and 4. For $x=-t<0$, $t=2^{-t/2}$ has a unique root in $(1/2,1)$ by monotonicity. Thus the root sum lies in $(5,5.5)$ and rounds to 5. | 2,100 → 1,640 |
| 4 | 6 | $x=0$ satisfies the printed inequality. For $x\ge1$, the radical is $u=(1+\sqrt{1+4x})/2$ with $f(x)=u^2$. The ratio $f(x)^2/x=u^3/(u-1)$ increases for $u>3/2$. At $x=2399,2400$, the threshold is equivalent to $u\ge T=x(2499-x)/(2x+1)$. The sign of $T^2-T-x$ changes from positive to negative between those values, so 2400 is the least positive solution. Keep both accepted values. | 2,200 → 2,010 |
| 5 | | The logarithmic derivative of $P$ and its derivative give $\sum(\alpha-2)^{-2}=(P'(2)/P(2))^2-P''(2)/P(2)$. The three evaluations $18,2,26$ give 68. | 2,450 → 1,940 |
| 6 | | $g(t)=f(t)-t^2/2$ is additive. The given difference gives $g(24)=-282$. Consequently $g(100)=-1175$ and $f(100)=3825$. | 2,400 → 1,760 |
| 7 | 8 | The full product $\prod_{j=1}^{89}\sin(j\pi/90)=90/2^{89}$ follows by evaluating $(x^{90}-1)/(x-1)$ at 1. Pairing symmetric factors and using the middle factor 1 gives $3\sqrt5/2^{44}$, hence $p=192$. | 2,820 → 2,260 |
| 8 | | Set $q(x)=p(x)-x-82=-91+(x-15)(x-35)r(x)$, with $r(22)=-13$. A root $n$ would make $(n-25)^2-100$ a signed divisor of 91. The only square among 100 plus those divisors is 9. The candidate 22 fails, leaving 28 if a root exists. The constant $r=-13$ meets all given values and has no root, while $r(x)=2x-57$ gives a root at 28. The official solution's existence hypothesis is absent from the printed problem, so use self-check. | 3,080 → 2,660 |
| | 1 | The identical $3\cdot4$ terms cancel. The result is $4^3-3^4=-17$. | 1,180 → 870 |
| | 2 | Apart from 3, a prime dividing $n^2+n+1$ must admit a nontrivial cube root of unity and hence be 1 modulo 3. Conversely all such primes work. The first four are $3,7,13,19$. | 1,680 → 1,490 |
| | 3 | For $u=\sqrt[5]2$, $(u-1)(1+u+u^2+u^3+u^4)=1$. The representation is unique by Eisenstein at 2. The coefficient squares sum to 5. | 1,820 → 1,220 |
| | 5 | The organizer withdrew this problem because the printed polynomial gives no integer answer. Direct reduction gives $x^9+81x^2=162x-108$ for $x^3-3x+3=0$. The cubic has no rational root, so this expression is irrational. Retain the organizer ruling. | 1,880 |
| | 7 | Solve the recurrence to get $f(n)=2^n/3+(2010-1/3)(-1)^n$. For even $n=2010$, reduce $2^n$ modulo 300 using moduli 25, 4, and 3 to get 124. Thus $f(2010)\equiv2010+41\equiv51\bmod100$. | 2,350 → 1,860 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2010_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2010_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2010_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2010_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Condition on the fourth item. The other three avoid it with probability $(4/5)^3=64/125$, giving 189. | 1,680 → 1,190 |
| 2 | 3 | The pairwise lexicographic conditions are equivalent to $a\ge b>c$. Strictly descending digits give $\binom93$ and $a=b>c$ gives $\binom92$, for 120. | 1,820 → 1,450 |
| 3 | 4 | The first circle adds one region. The next five add at most $2,4,6,8,10$ respectively. Six equal circles with distinct nearby centers at generic positions attain every upper bound. Including the original region gives 32. | 1,880 → 1,490 |
| 4 | | Subtract 3 from the expected payout. Reflection gives zero on both middle lines, and diagonal symmetry identifies the two noncorner edge cells in the upper-left quadrant. Let their expected values be $A$ and Erick's be $B$. Then $3A=B-2$ and $4B=2A$, so the expectation is $3-2/5=13/5$ and the answer is 18. | 2,450 → 1,940 |
| 5 | 7 | Each row or column has at most two rooks, and a rook cannot occupy both a doubled row and a doubled column. With $m$ rooks there are at least $m-6$ doubled rows and columns each, giving $4(m-6)\le m$ and maximum 8. At equality choose two doubled rows and columns, then independently partition four singleton rows or columns into the two labeled pairs. This gives $\binom62^2\binom42^2=8100$. | 2,750 → 2,170 |
| 6 | | There are $\binom{10}4=210$ crossing pairs. The five diameters share the center, subtracting $\binom52-1=9$ duplicate counts. Each diameter contains four further triple intersections, so subtract another $5\cdot4\cdot2$ for 161. The intercept check is below. | 3,080 → 2,720 |
| 7 | 8 | One local minimum with 1 and 10 at the ends means one nonempty decreasing run among the eight interior entries. Assign each entry one of three ordered sections, sorted increasing, decreasing, increasing. Each eligible permutation has four assignments according to inclusion of its peak and valley in the middle. The increasing arrangement has 17 assignments with a middle of length zero or one. Thus $(3^8-17)/4=1636$. | 2,820 → 2,280 |
| 8 | | The sum on the shallow Pascal diagonal $a+b=2j$ is $F_{2j+1}$. The odd indices through 99 sum to $F_{100}$. Since $F_{12}=144$ and $F_{11}=89$, the 12-step shift multiplies by 89 modulo 144. Its square is 1, so $F_{100}\equiv F_4=3$. | 3,500 → 2,690 |
| | 1 | Order the five untiring songs. Choose three of their six gaps and order the three tiring songs in them. The count is $5!\binom63 3!=14400$. | 1,620 → 1,310 |
| | 5 | The number of boys' wins is at least $\binom{2n}2$ and equals $(5/12)\binom{3n}2$, forcing $n\le3$. The total number of games must be divisible by 12, leaving only $n=3$. The girls can win every mixed game while their internal games contribute three more wins, obtaining 21 to 15. The player count is 9. | 2,200 → 1,770 |
| | 6 | The arrangement has the central pentagon and three orbits of five bounded triangles. A triangle adjacent to the center has one central neighbor and two of the next type. The next type has two neighbors of the first and one outer triangle. Each outer triangle has one neighbor of the middle type and two unbounded neighbors. These give expected further returns $u=(1+u+2v)/3$, $v=(2u+w)/3$, $w=v/3$. Solving yields $u=2$, giving 200 after the first exit. Verified the adjacency and result independently by clipping the ten-line arrangement and solving its rational transition system. | 2,990 → 2,730 |

**Decagon intercept check.** Put a chosen diameter on the horizontal axis. A chord from angle $36^\circ i$ on one side to angle $-36^\circ j$ on the other has intercept $\cos(18^\circ(i+j))/\cos(18^\circ(i-j))$ for $1\le i,j\le4$. It is unchanged by swapping $i,j$. The positive unordered types $(1,1),(1,2),(1,3),(2,2)$ have distinct intercepts in descending order $(1+\sqrt5)/4$, $(\sqrt5-1)/2$, $(3-\sqrt5)/2$, $(\sqrt5-1)/4$. The negative types are their reflections, and $i+j=5$ is the center. Only the types with unequal indices have two chords at a noncentral intercept. The stated concurrence property ensures that no further correction is needed.

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2010_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2010_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2010_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2010_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Put $A=(0,s),E=(s+14,0),G=(s,14)$ for $s>14$. The determinant of $E-A,G-A$ is $(s+14)(14-s)+s^2=196$. Thus the area is constantly 98. | 1,820 → 1,490 |
| 2 | 5 | The successive two-leg blocks are halved in scale, starting with lengths 13 and $\sqrt{5^2+6^2}=\sqrt{61}$. The sum is $26+2\sqrt{61}$. The official 793 uses squarefree $c$. The printed question also allows $b=1,c=244$, giving 1586. | 1,980 → 1,710 |
| 3 | | The bisector theorem gives $BM=8/3$ and $CM=10/3$. Then $AM^2=AB\cdot AC-BM\cdot CM=100/9$, so the ratio is 1 and the result is 100. | 1,850 → 1,410 |
| 4 | 6 | Put $A=(-1,0),C=(1,0),E=(0,\sqrt3),B=(0,-1/\sqrt3)$. For $t=1/r$, the coordinates of $M,N$ are $(2t-1,0),(1-t,\sqrt3\,t)$. Collinearity gives $1-t=(2t-1)(1+3t)$, hence $t^2=1/3$ and $100r^2=300$. | 2,300 → 1,790 |
| 5 | 7 | A cuboctahedron of edge $\sqrt2$ is the side-two cube with eight unit-leg corner tetrahedra removed, volume $8-8/6=20/3$. The octahedron with vertices at the signed coordinate unit vectors has the same edge length and volume $4/3$. Thus $100(1/5)^2=4$. | 2,350 → 1,910 |
| 6 | | Take $N=(0,0),M=(10,0),B=(6,0)$. The reflected circle center lies 5 units from $N$ and $B$, so it is $(3,\pm4)$. The crease makes half its direction angle with the diameter. Thus $AN^2=100\cos^2\theta=100(1+3/5)/2=80$. | 2,900 → 2,300 |
| 7 | | In unit-square coordinates $A=(0,0),F=(1,f),H=(h,1)$. The area relation is $(1-f)(1-h)=2fh$, so the tangent of the difference of their direction angles is $(1-fh)/(h+f)=1$. The angle is $45^\circ$. | 2,680 → 2,020 |
| 8 | | A single ball containing the source meets every ray under the printed wording. If the source must lie strictly outside all balls, at most three center directions lie in a closed hemisphere, so their open-hemisphere caps cannot cover the sphere. Four tetrahedral directions cover it with caps of angular radius $\arccos(1/3)<90^\circ$, realized by exterior balls. Accept 1 and 4. | 3,360 → 2,860 |
| | 1 | An exterior angle is one seventh of $180^\circ$. The total exterior turn is $360^\circ$, so there are 14 sides. | 1,180 → 880 |
| | 2 | Reflect $B$ to $(3,-4)$ and intersect the straight segment from $A$ with the axis to get $a=5/3$, so $60a=100$. | 1,620 → 1,150 |
| | 4 | With $F=(1,f)$ and $H=(h,1)$, squaring $f+h=FH$ gives $f+h=1-fh$. Consequently the tangent of $\angle FAH$ is 1 and the angle is $45^\circ$. | 2,300 → 1,820 |
| | 8 | If $d_i$ are the three distances and $a_i$ the corresponding side lengths, $\sum a_i d_i=2\Delta$. Cauchy gives $\sum a_i/d_i\ge24^2/(2\Delta)$ with equality at the incenter. Heron gives $\Delta=12\sqrt5$, so the minimum is $24\sqrt5/5$ and the answer is 600. | 2,820 → 1,990 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2010_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2010_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2010_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2010_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | The first four values $17,97,337,881$ are prime by trial division. At $n=5$ the value is $1921=17\cdot113$. | 1,600 → 1,230 |
| 2 | | Since $n<28$, check the prime powers below 28 directly. With two distinct prime factors, multiplicativity forces their prime-power divisor sums to be 4 and 7. They come from 3 and 4, so $n=12$. Three distinct primes give a larger divisor sum. | 1,880 → 1,480 |
| 3 | 4 | Odd $n$ give a factor of 8 in $n^2-1$. For even $n$, the two odd neighbors are coprime. Checking them through $n=32$ leaves $14,16,20,22,32$, with sum 104. | 1,820 → 1,480 |
| 4 | | The square condition is equivalent to $\prod_{p\mid n}(p-1)/p$ being a rational square. The largest prime divisor of $n>1$ has valuation $-1$ in this ratio, so only $n=1$ works. | 2,400 → 1,640 |
| 5 | 6 | Because consecutive integers are coprime, a prime-power member of $x,x+1$ would divide one of $y,y+1$. The first allowable $x$ is 14. The witness $(14,20)$ gives 596. Any improvement would have $14\le x\le y$ and $x\le17$. The next three $x$ values contain a prime-power member. For $x=14$, the possible multiples of 210 up through $y=20$ are 210 and 420. The first has $y=14$ and fails the indivisibility condition. | 2,520 → 2,110 |
| 6 | 7 | Let $T=10^{2011}$. Express the run of ones as $(T-1)/9$. The two long decimal integers, multiplied by 9, are $9091(10^4T-1)$ and $9901(10^4T-1)$. The remaining coefficients are coprime, giving numerator 9091. | 2,750 → 2,040 |
| 7 | | CRT for $2010=2\cdot3\cdot5\cdot67$ separates the polynomial maps into maps over the four fields. Every map on a field of size $p$ is polynomial by interpolation, and coefficients lift jointly. Hence the factorization is $\prod p^p$ with prime-factor sum $2^2+3^2+5^2+67^2=4527$. The printed sum's last subscript should be $k$. | 3,450 → 2,320 |
| 8 | | With $u=2a+1$, solve $u^2-2b^2=-1$. Multiplication by $3-2\sqrt2$ strictly decreases the positive solutions with $b\ge3$, keeping both coordinates positive. The base is $(1,1)$ and the next pairs are $(7,5),(41,29),(239,169)$. Thus the third positive $a$ is 119. | 2,900 → 2,300 |
| | 1 | A number with six or more divisors uses at least the structure $p^2q$, $p^5$, or $pqr$. Below 18 only $12=2^2\cdot3$ qualifies, with six divisors. | 1,240 → 950 |
| | 2 | Among 00 through 99, each digit occurs ten times in each of the two positions. The total is $2\cdot10(0+\cdots+9)=900$. | 1,410 → 970 |
| | 5 | The three positive ratios have product 1, so their sum is at least 3 by AM–GM. No $x$ occurs, giving the empty sum 0. | 2,020 → 990 |
| | 8 | A divisor ending in 2 has no factor 5 and a positive exponent on 2. The exponents of $2,3,67$ must satisfy $a-b+c\equiv1\bmod4$. Their residue count vectors are $(502,503,503,502)$, $(503,503,503,502)$ and $(503,503,503,502)$. The three-way residue count is 2,032,170,803, with remainder 503. | 3,180 → 2,330 |

**Verification.**

- All repository gates and the short-answer grading suite passed. The key tests cover the self-check and the alternate geometry answers.
- Chromium verified that the printed discrepancies appear next to their official solution links in Practice and Arena review.

## PUMaC problem audit, 2011 papers (2026-11-28)

- Independently review all 64 indexed Division A and B appearances, covering 45 distinct problems. Check the eight official papers and eight solution PDFs. Revise 62 Elo estimates and keep ratings equal for shared questions.
- Exclude Algebra B #4 from scoring because the equation forces incompatible values for $f(0)$. Exclude Geometry B #5 because the fourth radius is unbounded under the printed conditions, as the official booklet already acknowledges.
- Add the grading explanations beside the official PDF links, including the valid minimizer for the rotating-chord problem.

Codex PR #478. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2011_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2011_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2011_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2011_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 5 | Vieta gives root sum $-3$ and squared-root sum 15. The multiplicities of the two integer roots are odd. The $5+1$ case would require $5u^2+(-3-5u)^2=15$, impossible because the left side is 4 modulo 5. For $3+3$, the two roots have sum $-1$ and product $-2$, so $p(2)=(2+2)^3(2-1)^3=64$. The quadratic in both solution PDFs should read $x^2+x-2$. | 2,100 → 1,690 |
| 2 | | Apply $v_2$ to get an additive grid. Boundary columns 2, 4, and 6 have values 1, 2, and 1. Their path counts to $(7,7)$ give $\binom{10}5+2\binom85+\binom65=370$. | 2,100 → 1,740 |
| 3 | 6 | An odd input at least 5 falls below itself after adding 3 and then halving, and an even input drops immediately. The small states lead into the cycles $1,4,2$ and $3,6$. Iterate each start 1 through 100 until its first repeated entry. The maximum distinct length is 15, attained only at 67. The runner-ups 70, 73, 79, and 91 have length 14. Excluding the initial input subtracts one from each length. | 2,200 → 1,930 |
| 4 | | Vieta gives $abc=-c$. If $c\ne0$ then $ab=-1$ and $b=-c^2+c-1$. The relation $a=1-b-c$ gives $a=(c-1)^2+1$. For $c>1$, $a>1$ and $-b>1$ would contradict $ab=-1$. The triple $(1,-1,1)$ attains $c=1$, so the minimum product is $-1$ and its square is 1. | 2,600 → 2,000 |
| 5 | | The two Möbius involutions permute $\{0,1,\infty\}$ faithfully, forming $S_3$. An element has order at most three. A 3-cycle has no real fixed point, so it produces three distinct iterates of $\pi$ and $N=2$. | 2,750 → 2,080 |
| 6 | 7 | For $d_n=a_n-a_{n-1}$, $6d_n-5d_{n-1}=20$ and $d_2=1$, so $d_n=20-19(5/6)^{n-2}$. Summing gives $a_{2011}=40086+114(5/6)^{2010}$, which rounds to 40086. | 2,250 → 1,680 |
| 7 | 8 | A primitive sixth root must map to a root of $x^2-x+1$. All six roots are powers of it, so its image determines the permutation. Identity and complex conjugation both preserve every rational polynomial relation, yielding 2. | 3,450 → 2,350 |
| 8 | | Let $\chi$ be the quadratic character modulo 11. The polynomial $f(x)=-\sum_{j=1}^{10}\chi(j)x^j$ is monic and vanishes at 0 and 1. For a primitive eleventh root $\zeta$, the character sum $G(\zeta)=\sum\chi(j)\zeta^j$ satisfies $\overline G=-G$ and $\lvert G\rvert^2=11$, as shown below. Thus this is the stipulated unique polynomial. Its coefficient $c_1$ is $-1$ and each product $c_jc_{11-j}$ is $-1$, giving 15. | 4,000 → 3,150 |
| | 1 | The inner operations are 2 and $-2$. The outer one is $(2-(-2))/1=4$. | 1,300 → 880 |
| | 2 | The roots are $1\pm2i$. Squaring three times gives $a^8=-527+336i$ and its conjugate, so the absolute sum is 1054. | 1,680 → 1,290 |
| | 3 | $f(x)=(x-1)((x-3)^2+1)$. An integer input with positive prime value must have one factor equal to 1, which occurs at $x=2$ or 3. Both give 2, and the distinct-value sum is 2. | 1,850 → 1,260 |
| | 4 | The tail beginning with $iz$ is the same expression at $iz$, so it has value $(iz)^2=-z^2$. The condition therefore forces $f(z-z^2)=z^2$ for all $z$. Taking $z=0$ and $z=1$ gives incompatible values of $f(0)$. The published 4 is a necessary condition under an impossible hypothesis. Exclude from scoring. | 2,300 |

**Quadratic character check.** Multiplication by $-1$ negates the character since $-1$ is a nonsquare modulo 11. This gives $\overline G=-G$. In the sum for $G\overline G$, substitute $x=ty$ for its two nonzero indices. It becomes $\sum_{t\ne0}\chi(t)\sum_{y\ne0}\zeta^{(t-1)y}$. The inner sum is 10 at $t=1$ and $-1$ otherwise, while $\sum_{t\ne0}\chi(t)=0$. Thus $G\overline G=11$ and $G^2=-11$.

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2011_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2011_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2011_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2011_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Writing $t=a+d$, the sum is $99c+9t+15$. The ranges for distinct $c$ are disjoint. The distinct pair-sum counts for $c=1,2,3,4,5$ are $5,6,5,6,5$, totaling 27. | 1,780 → 1,350 |
| 2 | 3 | A complementary first column can be removed as a vertical domino. If the first column is monochromatic, the first two must be opposite monochromatic columns. Thus the color patterns parse uniquely with recurrence $T_n=2T_{n-1}+2T_{n-2}$ and $T_0=1,T_1=2$, giving $T_6=328$. | 2,300 → 1,840 |
| 3 | 5 | The sides coincide, oppose, or meet with probabilities $1/4,1/4,1/2$. The conditional success probabilities are 0, 1, and $1-\pi/4$, the latter by a quarter-disk area. Thus $p=3/4-\pi/8$ and the floor is 35. | 2,050 → 1,610 |
| 4 | 6 | For a diagonal of length $d$, there are $\binom d3(25-d)+\binom d4$ bad sets. Two different diagonals cannot each contain three of the four bishops. The multiplicities for $d=3,4,5$ are $4,4,2$, so subtract $88+340+410$ from $\binom{25}4$ to get 11,812, with remainder 12. | 2,200 → 1,800 |
| 5 | | The chance of length at least 1 is $6/7$. For $2\le k\le6$, the first $k$ entries must be one of $2(7-k)$ ordered runs with unit steps. Divide by $7\cdot6\cdots(8-k)$ and sum the tail probabilities to get $2879/2520$, hence 5399. | 2,900 → 2,130 |
| 6 | 7 | Split each weight multiplicity into two binary bits. The total is $X+2Y$, where $0\le X,Y\le127$. The requirement $X+2Y=263$ gives $68\le Y\le127$, so there are 60 choices. | 2,520 → 1,740 |
| 7 | 8 | Reflect at the first hit of barriers 10 and 11 above the initial audience to get $\binom{200}{110}-\binom{200}{111}=\binom{200}{110}21/111$. Paths attaining 10 cannot reach below $-90$ in 200 steps, since visiting both that upper barrier and $-91$ would need at least 202 steps. The odd ratio leaves the binomial's valuation $5+4-3=6$ by binary digit sums. | 3,270 → 2,490 |
| 8 | | The unique-trip rule gives a tree. Move leaves between attachment classes in an extremal tree as described below, reducing to a center with $r$ branches and $p_i$ leaves at branch $i$. The ordered paths number $(20-r)^2-\sum p_i^2$. Balanced $p_i$ maximize this for fixed $r$. Both $r=3$ with $6,6,5$ and $r=4$ with $4,4,4,4$ give 192. For $r=2$ the count is 162, and for $r\ge5$ Cauchy gives $(1-1/r)(20-r)^2\le180$. | 3,800 → 3,220 |
| | 1 | There are $5!$ unrestricted arrangements. Binding the vowels in either order gives $2\cdot4!$ adjacent arrangements, leaving 72. | 1,350 → 990 |
| | 4 | The images of 1 through 9 other than 5 and 7 are $1,a,b,a^2,ab,a^3,b^2$ with $a=f(2),b=f(3)$. The bounds are $a=2,3,4$ and $2\le b\le9$. Checking collisions leaves respectively $5,6,5$ options. Then the images of 5 and 7 are any ordered pair of unused values, so $N=16\cdot81\cdot80=2^8 3^4 5$, with prime-factor sum 33. | 2,750 → 2,070 |

**Extremal tree reduction.** Among trees maximizing the four-edge path count, choose one with the most leaves, then the fewest leaf attachment classes. A class is the set of leaves adjacent to the same vertex. If two leaves have distance other than 2 or 4, they have different parents and no four-edge path uses both. Move all leaves in the class with the smaller per-leaf path count to the parent of the other class. Paths between retained vertices are unchanged. No four-edge path uses two moved leaves before or after the transfer, since siblings have distance 2. Also, the old target leaf had no four-edge path to any moved leaf before the transfer. Consequently the change in path count is the number of moved leaves times the difference in the two per-leaf counts, and is nonnegative. If the old parent becomes a leaf, the overall leaf count increases, contradicting the second extremal choice. Otherwise the number of attachment classes decreases, contradicting the third. Hence all leaf-pair distances are 2 or 4. The diameter is 4 since an optimum has a four-edge path. Around the diameter midpoint, every branch must have depth two and no depth-one leaf, which would be at distance 3 from a diameter endpoint. This yields the two-step star used in the count.

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2011_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2011_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2011_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2011_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | In cross-section the large center runs along an arc of radius 4 between heights 2 above the small center, with angle $120^\circ$. The union is the annular sector from radii 1 to 7 and two semicircular caps of radius 3. Its area is $\pi(49-1)/3+9\pi=25\pi$. Extruding length 10 gives $250\pi$. | 1,780 → 1,660 |
| 2 | 6 | Set $M=(0,0,0)$, $D=(-60,80,0)$, $C=(60,80,0)$. The fold preserves $SM=60$ and $SC=SD=80$. Equal corner distances give the first coordinate of $S$ as zero. Subtracting $SM^2$ from $SD^2$ gives $10000-160y=2800$, so $HM=45$. | 2,200 → 1,710 |
| 3 | | With the diameter horizontal on a unit circle, the radii to $Q,R$ have arguments $150^\circ,20^\circ$. Thus lines $BQ$ and $AR$ have slopes $-\tan15^\circ$ and $\tan10^\circ$. Their intersection has horizontal coordinate $(\tan15^\circ-\tan10^\circ)/(\tan15^\circ+\tan10^\circ)=\sin5^\circ/\sin25^\circ$. The tangent-angle bisector gives exactly this horizontal coordinate for $P$, so the intersection is $S$. The requested angle is $15^\circ+10^\circ=25^\circ$. | 2,400 → 2,040 |
| 4 | | The $A$-excenter $I_A$ is on the circle $IBC$ by supplementary angles. The half-angle and area formulas give $AI\cdot AI_A=AB\cdot AC$. Equating powers along $AC$ gives $AP=AB=15$, so $CP=6$. | 2,520 → 1,860 |
| 5 | 7 | Use $A=(0,0),B=(t,0),C=(15\sqrt3,15),D=(t-5\sqrt3,15)$. The two distances are $\sqrt{(t-5\sqrt3)^2+225}$ and $\sqrt{(t-15\sqrt3)^2+225}$. Their sum is strictly convex and symmetric about $t=10\sqrt3$, where it equals $20\sqrt3$. Thus the answer is 23. | 2,200 → 1,610 |
| 6 | 8 | Put the larger circle center at 0 and the smaller at 5. Write $A=6e^{i\phi},B=6e^{-i\phi}$ with $\cos\phi=3/5$. The smaller-circle arguments of $A,B$ are $\pm2\phi$. For $P=5+5e^{i\theta}$ on the major arc, the chord-direction formula gives $M=Ae^{i\theta}$ and $N=Be^{i\theta}$. Hence $S=(18/5)e^{i\theta}$. The minimum $12/5$ is attained at $\theta=\phi$, with distinct second intersections, giving 17. At $\theta=0$ the intersections are tangencies, as noted beside the key. | 2,820 → 2,300 |
| 7 | | Use $B=(0,0),C=(5,0),A=(13/10,\sqrt{231}/10)$. Projecting on the external bisectors gives $M=(7/8,-\sqrt{231}/8)$ and $N=(77/16,-\sqrt{231}/16)$. The shoelace area is $55\sqrt{231}/128$ compared with triangle area $\sqrt{231}/4$, giving ratio $55/32$ and answer 87. | 3,270 → 2,210 |
| 8 | | Place $A=(0,0),B=(1,\sqrt3),C=(3,0)$. The bisector and perpendicular bisector give $P=(3/2,\sqrt3/2)$. The two distances to $B,C$ put the interior point at $M=(8/7,3\sqrt3/7)$. The equidistant center on $BC$ divides it by $BM:MC=1:2$, giving $O=(5/3,2\sqrt3/3)$. Thus $OP=1/3$ and $MO=2/3$, yielding 3. | 3,500 → 2,360 |
| | 1 | Take $BH$ as the positive axis and normalize $BD=BC=1$. The other side of the angle is at $40^\circ$, so $AC$ is the vertical line at $\cos40^\circ$. The ray $BA$ is at $-20^\circ$. The tangent of the angle at $D$ is $\cos40^\circ\tan20^\circ/(1-\cos40^\circ)=\cot40^\circ$, giving $50^\circ$. | 1,410 → 1,290 |
| | 3 | An affine model is $A=(0,0),D=(2,0),B=(0,1),C=(1,1)$. Then $P=(1,1/2)$ and $Q=(4/3,2/3)$, so $CQ/QD=1/2$ and the answer is 3. | 1,680 → 1,430 |
| | 4 | Center the circle at the origin. The difference $PA^2-PB^2=2(B-A)\cdot P$ has a unique maximum on the circle in the chord direction, of value $2\cdot5\cdot6=60$. | 1,880 → 1,300 |
| | 5 | Take the radius-five circles centered at $(0,0)$ and $(10,0)$ and the radius-eight circle at $(-3,0)$. They are pairwise tangent at $(5,0)$. For every $R>8$, the circle centered at $(5-R,0)$ of radius $R$ is tangent to all three there. No largest radius exists. With the additional requirement that the original three are externally tangent, Descartes gives outer bend $-3/40$ and ratio $40/3$, yielding the published conditional 43. Exclude from scoring, consistent with the booklet's stated flaw. | 2,050 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2011_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2011_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2011_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2011_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Factor $1815=3\cdot5\cdot11^2$. Of the numbers $2^{a+1}-1\le1815$, only 1, 3, and 15 divide 1815. The corresponding other divisor sums are 1815, 605, and 121. Only the last is $(3^{b+1}-1)/2$, with $b=4$. Hence $n=2^3 3^4=648$. | 1,880 → 1,400 |
| 2 | 4 | Let $g=\gcd(m,n)$. Multiplying by $g$ gives $mn=3mg^2$, so $n=3g^2$. Conversely $m=g$ works for each such $n$. The largest below 1000 is $3\cdot18^2=972$. | 1,750 → 1,300 |
| 3 | 5 | Since $7^2\equiv6$ and $7^3\equiv-1\bmod43$, put $t=7^p$ to get $(t-2)(t+1)=0$. The order-six powers omit 2. The value $-1$ requires $p\equiv3\bmod6$, so the only prime is 3. | 2,020 → 1,520 |
| 4 | 6 | Order $x\le y\le z$. The equation is $z(xy-2)=2x+2y+4$. If $x\ge3$, then $x(y^2-2)\le4y+4$ by $z\ge y$, impossible for $y\ge3$. For $x=1$, $(y-2)(z-2)=10$ gives $(1,3,12),(1,4,7)$. For $x=2$, $(y-1)(z-1)=5$ gives $(2,2,6)$. Permuting gives $6+6+3=15$. | 2,300 → 1,790 |
| 5 | 8 | Expand the product of two positive zeta sums. Each divisor pair for $n$ contributes $1/n^2$, giving $\sum d(n)/n^2=(\pi^2/6)^2$. The polynomial is $x^4/36$, so $p(6)=36$. | 2,750 → 1,890 |
| 6 | | For each $1\le b\le13$, take all residues $0\le x,y<b$ and record $(x^3+y^4)\bmod b$. The cardinalities are $1,2,3,4,5,6,7,8,9,10,11,12,12$ respectively. At 13 only residue 7 is absent, giving $7\cdot13=91$. | 2,990 → 2,090 |
| 7 | | In the ring where $\phi^2=1-\phi$, squaring $a+b\phi$ gives coefficients $(a^2+b^2,2ab-b^2)$ as in the recurrence. The initial element is $1+\phi$ and its powers have constant coefficient $F_{m+1}$. Thus $g_{2011}=F_{2^{1005}+1}$. The pair $(F_{72},F_{73})$ is $(0,1)\bmod216$. Since $2^{1005}\equiv8\bmod72$, the remainder is $F_9=34$. | 3,360 → 2,510 |
| 8 | | Write $T_j=j(j+1)/2$. The sum-of-cubes identity becomes $(T_n/48)^2-3(k(k+1))^2=1$, with $48\mid T_n$. Positive Pell solutions are powers of $2+\sqrt3$. Modulo 4, the second coordinate cycles $0,1,0,3$, and the $k$ constraint forces it to be 0. Thus the Pell unit is a square of a solution $(u,v)$ and its first coordinate is $1+6v^2$. Consequently $(2n+1-48v)(2n+1+48v)=385$. Among its factor pairs only $(1,385)$ has a positive difference divisible by 96, giving $n=96,v=4$. Then $u=7$ and $k(k+1)=2uv=56$, so the sum is 103. | 3,750 → 2,840 |
| | 1 | $7999488=200^3-8^3=8^3(25-1)(25^2+25+1)=2^{12}3^2\cdot7\cdot31$, so 31 is largest. | 1,300 → 1,050 |
| | 2 | In the first robot's base $b$, the numerals 10 and 16 encode $b$ and $b+6$. Their sum $2b+6$ is $n!$ with $b$ a square. If $n\ge5$, then $b\equiv2\bmod5$, impossible. The only positive feasible case is $n=4,b=9$, and $b+6=15$ is nonsquare. | 1,720 → 1,480 |
| | 7 | The triangular-square identity gives $n(n+1)=2k(k+1)$, or $(2n+1)^2-2(2k+1)^2=-1$. The positive Pell solutions start at $(1,1)$ and are generated by multiplying by $3+2\sqrt2$, or certified by the reverse descent. The positive $k\le1000$ are $2,14,84,492$. The sum is 592. | 2,680 → 2,220 |

**Verification.**

- All repository gates and short-answer checks passed. The latter verify that a voided question cannot be graded by a saved or self-checked answer.
- Chromium verified the two void rulings in Practice and the rotating-chord grading note in Practice and Arena beside their official PDF links.

## PUMaC problem audit, 2012 papers (2026-11-28)

- Independently review 64 indexed appearances across eight papers and eight solution PDFs. Revise 63 Elo estimates and keep each shared question at one rating.
- Correct Geometry B #8 from 16 to 13. Accept 35 as well as 169 on Number Theory B #1, and use self-check on Combinatorics B #1 because the stated equal marginal chances leave the conditional score undetermined.
- Add 12 notes beside the official solution links, including a proof gap on the shared circle-enclosure problem. The published rectangle is attainable and was recovered by an independent numerical search over the four supporting lines. Its global optimality remains unproved in this audit.

Codex PR #478. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2012_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2012_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2012_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2012_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | The positive nested values satisfy $u^2-u=a$ and $v(a+v)=1$. For $a\le42$, $u\le7$. At $a=43$, $u-7=1/(u+6)>1/14>v$, so the first value is 43. | 1,950 → 1,550 |
| 2 | 4 | Clearing $xyz$ from the sum produces $-(x-y)(y-z)(z-x)$. The corresponding product is therefore $-36$ and the requested sum is 1976. | 1,780 → 1,360 |
| 3 | 6 | The summand is $(1/n^2-1/(n+2)^2)/4$. The series telescopes to $5/16$, giving 21. | 1,850 → 1,470 |
| 4 | 7 | For every integer $x$, $f(x)$ is congruent to either $f(0)$ or $f(1)$ modulo 2. Both are odd, so no such polynomial has even one integer root. Answer 0. | 1,950 → 1,300 |
| 5 |  | Set $y=x^2$ modulo the divisor. Then $y^2+y+1=0$ and $y^3=1$, so the dividend reduces to $(-1)^ny^n-y^{2n}-1$. Checking the six residues of $n$ shows this vanishes exactly when $n$ is odd and $3\nmid n$. The first allowed value is 2015. | 2,750 → 1,790 |
| 6 |  | Applying the recurrence at zero gives the sum of ternary digits of $n$. With $2012=(2202112)_3$, partition by the first digit below the limit to count 379 strings of digit sum 7. If $\mathbb N$ starts at 1, $a_1$ and $a_2$ can vary. For example setting both to zero changes the count to 282. The app keeps 379 under the convention used by the PDF and labels that convention. | 2,520 → 2,140 |
| 7 | 8 | Induct on $m$ using $a_{2m-1}=m^2-m+1$ and $a_{2m}=m^2+1$. In both cases $\lfloor\sqrt{a_j}+1/2\rfloor=m$. Thus $a_{2012}=1{,}012{,}037$, with last four digits 2037. | 2,400 → 1,840 |
| 8 |  | The $j$th floor is $\lfloor n/2^j\rfloor-1+b_{j-1}$, where $b_{j-1}$ is the bit in that position. The ordinary floors sum to $n-s_2(n)$ and the low bits sum to $s_2(n)-1$. The answer is $k+1=1001$. | 3,180 → 2,040 |
|  | 1 | For $n\ge2$, Legendre's formula gives $v_2(n!)>v_5(n!)$, so cancelling all trailing zeros leaves an even number. Largest $n$ is 1. | 1,270 → 1,150 |
|  | 2 | The sequence repeats $6,5,-1,-6,-5,1$ with block sum zero. The first four terms sum to 4, which is the answer since $1000\equiv4\pmod6$. | 1,380 → 920 |
|  | 3 | Cubing $2\pm\sqrt3$ yields $26\pm15\sqrt3$. The desired sum is 4. | 1,720 → 1,280 |
|  | 5 | The increments $3k^2+3k+1$ of $k^3$ are below 2012 through $k=25$ and above it from 26. The floors from $k=1$ through 26 hit all of $0,\ldots,8$, and each of the remaining 1986 floors is new. Answer 1995. | 2,150 → 1,640 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2012_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2012_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2012_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2012_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | An even sum has zero or two odd terms. The count is $\binom83+8\binom72$, giving probability $32/65$ and answer 97. | 1,490 → 1,250 |
| 2 | 3 | Sharing a position means the relative permutation is a transposition. The adjacency graph is $K_{3,3}$ on the parity classes. Alternate the classes in $2(3!)^2=72$ orders. | 1,920 → 1,580 |
| 3 | 5 | The four ordered dice choices are equally likely. Their numbers of outcomes summing to 9 are $4,6,6,4$ and the same-die choices contribute the two 4s. The probability is $2/5$, giving 7. | 1,820 → 1,460 |
| 4 | 6 | Sorting by $x$ forces the $y$ coordinates to be strictly increasing, so a set of size $j$ is determined by two coordinate subsets. Summing $\binom7j^2$ gives $\binom{14}7=3432$. | 2,300 → 1,660 |
| 5 | 7 | At position $j$, the target moves one step forward with probability $(6-j)/5$ and otherwise stays. Summing the waiting times gives $5(1+1/2+1/3+1/4)=125/12$, so 137. | 2,350 → 1,800 |
| 6 |  | The pentagonal bipyramid has ten rotations. The identity, four nonidentity rotations about the apex axis, and five half-turns fix $2^{10}$, $2^2$, and $2^5$ colorings each. Burnside gives 120. | 2,450 → 2,020 |
| 7 | 8 | In $P_{40}\mathbin{\square}K_3$, every column cut has 1 or 3 used edges by parity. Add single-edge dummy boundaries at the two terminal vertices. A block between successive single cuts has one or more columns. For one column the unique traversal uses the third row between the two endpoint rows. For a longer block, all three strands are used and each end joins the other two rows. Equal entering and leaving rows would create a disjoint cycle. Distinct rows give one traversal per block. With $T=J-I$ on three rows, sum over the possible block boundaries to get $T(I+T)^{39}=2\cdot3^{38}J$, where $J$ is the all-ones matrix. The answer is 78 for the two different rows in the question. This also explains why the endpoint slip in the PDF does not change its answer. | 3,450 → 2,810 |
| 8 |  | Write $p$ for the initial position-to-student permutation and $t(i)=3i+1\pmod8$. The final permutation is $p^{-1}t^{-1}p$. The cycle type is two 4-cycles, yielding $8!/(4^2\cdot2!)=1260$ distinct orders. | 3,360 → 2,240 |
|  | 1 | Independent equal-probability guesses yield 10 because every pair is equally likely conditional on exactly two correct. Equal marginal probabilities alone do not imply that. For a counterexample, choose the pair worth 7 and 8 or its complement with equal probabilities. Every problem has the same chance of correctness, and the conditional score is 15. Mixing those events with an all-wrong outcome can make the marginal probability as small as desired. Use self-check. | 1,520 |
|  | 4 | For set sizes $1\le k\le8$, choose $k$ of the first $k+2$ entries. Add $\binom{10}9+\binom{10}{10}$ for the last two sizes. The total is 175. | 1,780 → 1,450 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2012_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2012_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2012_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2012_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 4 | Use centers $(-1,0),(1,0),(0,2\sqrt2)$ and supporting lines $x=\pm2$, $y=-1$, $y=2+2\sqrt2$. The rectangle yields $12+8\sqrt2$ and the published 22. The booklet does not prove its assertion that three sides can be fixed there. Independently search over all four support angles using the support value $h(u)=\max_i(c_i\cdot u+r_i)$. The rectangle was recovered and no smaller feasible quadrilateral was found. This search is numerical. Retain the key with an explicit proof-gap note. Division B also omits the exclusion of the perfect square 1. | 2,350 → 2,650 |
| 2 | 5 | The distance from $P$ to the common chord is $(6^2+5^2-5^2)/(2\cdot5)=18/5$ and its half-length is $24/5$. Thus $[MNP]=432/25$ and the answer is 457. Both PDFs mislabel the final triangle. | 2,020 → 1,400 |
| 3 |  | Rotational symmetry preserves a regular hexagon. Each ant has radial velocity $-s/200$ and the radius is $s$. The area is $12e^{-t/100}$, so $T=100\ln3$ and the requested sum is 103. | 2,600 → 1,930 |
| 4 | 6 | In square-aligned coordinates, equal quadratic-form values at all four vertices imply the square is centered and the mixed term vanishes. With semiaxes $A,B$, the foci lie on opposite sides at distance 2 from the center. Then $A^2-B^2=4$ and $4/A^2+4/B^2=1$. Hence $4B^2=8+8\sqrt5$, yielding 21. | 2,250 → 1,820 |
| 5 |  | For the second choice $D\ne A$, the two triangles share chord $BC$ and the opposite inscribed angles have supplementary measures. Their circumradii are both 1, and the chord $BC$ subtends a right angle at both centers. The centers lie on opposite sides of $BC$ at distance $1/\sqrt2$, so the external tangent has squared length 2. | 2,680 → 1,670 |
| 6 |  | Use lattice coordinates with base triangle $(0,0),(1,0),(0,1)$ and start $(1/3,1/3)$. The possible edge midpoints have fractional parts $(1/2,0),(0,1/2),(1/2,1/2)$. Fold a candidate path midpoint by assigning each lattice vertex $(i,j)$ the color $i-j\bmod3$ and preserving its barycentric weight at the corresponding vertex of the base triangle. Translations by 3 in either coordinate preserve the folding, so checking the 36 vertex translations of each midpoint class suffices. The results are permutations of the weight triples $(1,1,10),(1,4,7),(2,5,5)$ divided by 12, a total of 12 points. Unfolded endpoints attained before any other midpoint or vertex, in half-lattice units, are $(0,3),(1,2),(2,1),(3,0),(1,1),(-1,2),(2,-1),(0,1),(1,0),(-1,1),(1,-1),(-1,0)$. They give all twelve points. | 3,450 → 2,720 |
| 7 |  | Brahmagupta gives $[ABCD]=234$. The cyclic circumradius formula gives $R=25/2$. Each pyramid has height $20/3$ from the volume, so the eight lateral edges are $\sqrt{(25/2)^2+(20/3)^2}=85/6$. All edges sum to $538/3$, yielding 541. | 3,080 → 2,200 |
| 8 |  | Pair supplementary half-angles to get $2/\sin A+2/\sin B$. Splitting the area by the two diagonals gives $\sin A/\sin B=26/23$. Substitution gives $4(26+23)^2/(26\cdot23)=4802/299$, yielding 5101. | 3,270 → 1,840 |
|  | 1 | The cone opening has arc length $\pi r$ and thus radius $r/2$, while the slant length is $r$. The half-angle is $30^\circ$ so the requested angle is $60^\circ$. | 1,490 → 1,210 |
|  | 2 | At each radius up to the rectangle's diagonal, the directions originally covered form an interval. Rotation adds $\pi/2$ to its angular measure. Thus the newly swept area is $\pi(36+L^2)/4=45\pi$, giving length 12. | 1,780 → 1,530 |
|  | 3 | The midpoint dodecagon has circumradius equal to the original apothem. The area ratio is $\cos^2(15^\circ)=(2+\sqrt3)/4$, giving 9. | 1,820 → 1,360 |
|  | 7 | Measure time as distance traveled. For a fixed pair of tracks each antipodal crossing gives the same relative front-arrival gap modulo 60. Direct the three comparisons cyclically around the three trains and take each gap in $[L,60-L]$. Their sum is congruent to the sum of three travel offsets $\pm15$, hence is an odd multiple of 15. If $L>25$, the sum lies strictly between 75 and 105, which is impossible. At $L=25$, all three directed gaps can be 25. For example, take meridian pole arrivals at 25 and 0 and their equator arrivals at 40 and 15. The equatorial train visits the second and first crossings at 50 and 5, respectively. The trains occupy disjoint interiors at every crossing. | 3,650 → 2,540 |
|  | 8 | The isosceles trapezoid has base lengths 3 and 8, leg 5, and base angle $60^\circ$. A diagonal has length 7, so the circumradius is $7\sqrt3/3$. The booklet's last addition is incorrect: $7+3+3=13$. Grade 13. | 2,250 → 1,570 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2012_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2012_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2012_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2012_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 4 | The two congruences are $N\equiv5\pmod{21}$ and $N\equiv3\pmod{22}$. The joint residue is $47\pmod{462}$. The first value above 500 is 509. | 1,490 → 1,280 |
| 2 | 5 | When the sum of four squares is divisible by 8, modulo 4 permits either zero or four odd bases, and modulo 8 forbids four. Divide by 4 repeatedly until four positive squares sum to 4. Only $1,1,1,1$ works, giving one representation. | 2,050 → 1,510 |
| 3 |  | An odd power of 5 with exponent greater than 1 ends in 25. The powers of 7 have period 4 modulo 100, and their tower exponents are 1 or 3 modulo 4 according to the next lowest base. Both occur, giving final values 7, 25, and 43 and sum 75. | 2,300 → 1,560 |
| 4 | 7 | Modulo 4 forces $a\ge1,b\ge2$ after checking $b=0,1$ and $a=0$. At $b=2$, the square differs from $(2^a)^2$ by 9, giving $a=2$. At $b\ge3$, modulo 8 forces $a=1$, leaving $(x-3)(x+3)=2^b$ and hence $x=5,b=4$. The sum of the two $a+b$ values is 9. | 2,820 → 1,860 |
| 5 |  | The leading digits correspond to the fractional part of $n\log_{10}x$ lying in $[\log_{10}2.012,\log_{10}2.013)$. Multiples of an irrational are dense modulo 1. Prime factorization shows only powers of 10 have rational $\log_{10}x$ for integer $x$. Excluding 1, 10, 100, and 1000 leaves 2008 leaders. | 3,450 → 2,300 |
| 6 | 8 | Because $2011$ is prime and $2012-1=2011$, lifting the exponent yields $v_{2011}(p_2-p_1)=1+v_{2011}(2011)=2$ and increases the valuation by one per subsequent step. Thus $p_{2012}-p_{2011}$ has valuation 2012. | 3,500 → 2,060 |
| 7 |  | The first equation factors as $(a^2+ab+b^2)(a^2-ab+b^2)=9633$. Both variables are at most 9. Checking the divisor pairs leaves $\{a,b\}=\{7,8\}$, and the second equation gives $c^5=243$. Answer 18. | 2,900 → 1,830 |
| 8 |  | For $n=1$ there is no solution. For $n=2$ the difference is $m+1$, so it must be a prime power. Of the candidates above 83, the values $87,91,95,99$ each have two distinct prime factors, and 83 works, giving $82+2=84$. For $n\ge3$ let $n+1=2^kq$ with $q$ odd and $k<n$. Factoring the geometric sum of $2^n$ terms shows $m^{2^k}+1$ divides both that sum and $m^{n+1}+1$, hence divides $d_n=p^a$. If $k>0$ then the order of $m$ modulo $p$ is $2^{k+1}$, so $p\equiv1\pmod4$, contradicting $d_n\equiv1+m\equiv3\pmod4$. If $k=0$, $m+1=p^b$ and both $a,b$ are odd as both powers are 3 modulo 4. Their residues modulo 8 must match, but $d_n\equiv1+m+m^2\pmod8$ differs from $m+1$ by 4. The booklet assumes primality where only a prime power is guaranteed, and this argument repairs the gap. | 3,800 → 2,810 |
|  | 1 | The base expression gives $a=b+2$ with $5\le b\le17$. If the third side may be nonintegral, take $a,b$ as legs and sum $7$ through $19$ to get 169. If all sides are integral, check $a^2+b^2$ and $a^2-b^2$ for squares. The triples are $(6,8,10),(6,8,10),(8,15,17)$ with $a=8,10,17$ respectively, summing to 35. Both readings earn credit. | 1,650 → 1,220 |
|  | 2 | Since $2012=4\cdot503$ with 503 prime, the divisor-count factors partition as $(2012),(1006,2),(503,4),(503,2,2)$. The one-factor case misses a required prime. In each other case put the largest exponent on 2. The smallest candidate is $2^{502}\cdot3\cdot503$, giving 1012. | 2,250 → 1,590 |
|  | 3 | The square has $(48+1)(24+1)=1225$ divisors, so 612 are below its square root. The square root has $(24+1)(12+1)-1=324$ proper divisors. Difference 288. | 1,880 → 1,420 |
|  | 6 | The argument difference is $2n+3$. Reducing four times the first value modulo $2n+3$ gives $-5$. Each required gcd equals $\gcd(2n+3,5)=5$, giving 125. | 2,020 → 1,520 |

**Verification.**

- Full repository gates passed.
- Short-answer tests and Chromium checks passed for the corrected key, accepted alternatives, and self-check. Practice and Arena review display the notes beside the official PDF links.

---

## PUMaC problem audit, 2013 papers (2026-11-28)

- Independently review all 64 indexed appearances across eight papers and eight solution PDFs. Revise 62 Elo estimates and match shared questions.
- Accept 12032 as well as 6006 for the cycle-count problem. Use self-check for the series-length problem, where the answer depends on the joint distribution. Keep self-check on the sphere projection and replace its explanation with a family of counterexamples.
- Put scoring and source notes beside the official PDF links in Practice and Arena.

Codex PR #479. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2013_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2013_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2013_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2013_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 1 | The equation is $(a-1)(b-1)(c-1)=2012=2^2\cdot503$. Distribute the two exponents of 2 in six ways and the exponent of 503 in three ways. Answer 18. | 1,620 → 1,290 |
| 2 | 5 | Write the square root as $n+k$ with $k\ge1$. Then $C=k^2+(2k-1)n$. Summing $\lfloor(100-k^2)/(2k-1)\rfloor$ for $1\le k\le9$ gives 180. | 1,880 → 1,420 |
| 3 |  | Set $u_n=x_n^2-3y_n^2$. The cross terms cancel and the recurrence gives $u_n=2u_{n-1}$, with $u_1=1$. The requested expression is $u_5^3+2u_5^2=16^3+2\cdot16^2=4608$. The 3 in the booklet's final coefficient should be 2. | 2,100 → 1,590 |
| 4 | 6 | For roots $r,r,s$, Vieta gives $s(r^2-9)=18r$ and $s\ne0$. Its discriminant forces $s^2+9$ to be a square, so $(d-s)(d+s)=9$ gives $s=\pm4$. The only integer repeated roots are $r=\pm6$ with the matching sign. Then $\lvert ab\rvert =16(36+48)=1344$. | 2,300 → 1,680 |
| 5 |  | The transformed variables $(w,x,y+2,z+2)$ sum to 29 and have square sum 247. Hence $w^2+(29-w)^2/3\le247$. The larger root is $25/2$, attained when the other three transformed variables are equal, yielding 27. | 2,400 → 1,640 |
| 6 |  | The triple-angle formula gives $\psi(3^n)=2\cos(3^n\pi/16)$ from $\psi(1)=2\cos(\pi/16)$. Since $3^4\equiv17\bmod32$, successive four-factor blocks differ by negating every factor. Each block product is $4\sin(\pi/8)\cos(\pi/8)=\sqrt2$. Hence the product is $4096\sqrt2$ and its floor is 5792. | 3,270 → 2,260 |
| 7 | 7 | For the tail at index $k$ starting at zero, the candidate $t_k=285+2k$ satisfies $t_k^2=2013+14k+(276+2k)t_{k+1}$. A depth-$N$ truncation instead starts with tail zero and stays below $t_k$. Rationalizing the difference bounds the error multiplier at step $k$ by $(276+2k)/t_k\le(k+138)/(k+140)$. Their product is $138\cdot139/[(N+138)(N+139)]$. The initial error is $t_N=O(N)$, so the outer error tends to zero. This supplies the convergence missing in both PDFs. | 2,680 → 2,100 |
| 8 |  | The permutations exchanging 1 and 2 form the coset $(12)H$, with $H=S_{\{3,4,5,6\}}$. Their pairwise products recover $H$. Since $H$ contains transpositions but no triple transpositions, a coset-preserving automorphism cannot exchange the two size-15 involution classes. The graph on transpositions with adjacency given by a product of order 3 has the five-transposition stars as its only size-five cliques. Permuting the six stars gives a relabeling of the underlying symbols. Exactly $2\cdot4!=48$ relabelings preserve the distinguished pair. The booklet's 144 proposed outer automorphisms do not preserve the coset. | 4,000 → 2,940 |
|  | 2 | Write $R,C$ for the numbers of rows and columns flipped an odd number of times. Both are odd. The number of on switches is $100R+100C-2RC$, maximized at opposing endpoints 1 and 99, giving 9802. It is attainable with 99 turns each, repeating one row flip all 99 times. | 1,880 → 1,540 |
|  | 3 | With $u_n=1/x_n$, each summand is $(u_n+u_{n+1}-2u_{n+2})/2$. Also $u_{n+2}=(u_n^2+u_{n+1}^2)/(2(u_n+u_{n+1}))\le\max(u_n,u_{n+1})/2$, so the tail vanishes. The telescoping sum is $(20+2\cdot13)/2=23$. | 2,450 → 1,790 |
|  | 4 | By evenness take $x\ge0$. For $x\ge n$, $f_n(x)=n-x$ cancels $g_n(x)$. On $[0,n]$, $g_n(x)=n-x$ and $f_n(x)$ is linear on each unit interval between 0 and 1, in alternating directions. Hence twice the integral of the $n$th pair is $n+n^2$. Sum over $n=1,\ldots,10$ to obtain 440. | 2,250 → 1,800 |
|  | 8 | For every exponent $j$ the monic polynomial whose roots are the $j$th powers of the original roots is integral, with bounded coefficients. Thus it is one of finitely many such polynomials, implying each nonzero root is a root of unity. The allowed irreducibles consist of three linear factors including $t$, three quadratic cyclotomic factors, and four quartic ones. The count is $\binom64+3\binom42+\binom42+4=43$. In the no-real-roots case, the booklet's quadratic list is incorrect. For example $(b,c)=(3,-3)$ has a root outside $(-2,2)$, and it omits $(0,-1)$. | 3,650 → 2,540 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2013_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2013_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2013_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2013_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | Label the five extended sides and represent each intersection by its pair of side labels. Any collinear triple beyond the five sides would require three disjoint label pairs, impossible with five labels. Five chosen pairs have total degree ten, and each degree is at most two. They therefore form a five-cycle, of which there are $4!/2=12$. | 2,200 → 1,520 |
| 2 |  | The identity fixes 64 colorings. The rotations by one or five steps fix 2 each, by two or four fix 4 each, and by three fix 8. Burnside gives $84/6=14$. | 1,720 → 1,370 |
| 3 |  | For $a_2=j$, choices on either side total $\sum_{p=j+1}^5(p-1)$. The sum of their squares is $10^2+9^2+7^2+4^2=246$. | 1,980 → 1,400 |
| 4 | 8 | The 125 outcomes whose maximum is at most five have mean sum 9. Subtract the 64 with maximum at most four and mean sum $15/2$. The conditional mean is $(125\cdot9-64\cdot15/2)/61=645/61$, giving 706. | 1,980 → 1,440 |
| 5 | 4 | For a row with $k$ occupied boxes there are $2^k$ colorings. Its maximal runs of lengths $j$ support independent configurations counted by $F_j$. Summing over occupied subsets for successive base lengths gives $F_1=1,F_2=3,F_3=17,F_4=171$ and $F_5=1+8+48+320+2736=3113$. | 2,350 → 1,790 |
| 6 | 5 | A spanning forest in a graph with $c$ components leaves $1000+c$ nonforest edges, each yielding a different fundamental simple cycle. Counting starting point and orientation gives at least $6\cdot1001=6006$. Attach 1001 triangles at one common vertex and ten leaves to attain it with 2013 vertices and 3013 edges. The printed definition also admits the sequences $(u,v)$ and $(v,u)$ for every edge, adding $2\cdot3013=6026$ and yielding 12032. Practice accepts both conventions. | 2,680 → 2,040 |
| 7 |  | Under independent games, $f(x)=3+(1-x^3-(1-x)^3)+6x^2(1-x)^2$ by summing the two survival probabilities. This gives $f(-1)=21$. Equal marginal probabilities allow one shared Bernoulli result for all games, with length three. Mixing that model with independent games also preserves each played game's marginal win probability and makes every stage possible for $0<x<1$, with a different polynomial. Use self-check. | 2,250 |
| 8 |  | In a labeled seating there are $8!$ arrangements. A bad displacement occurs in 771 permutations, using the count with at least four fixed points. For two bad displacements each occurs four times. The four chosen positions are invariant under the displacement difference. Difference 4 allows six subsets for each of four unordered pairs of displacements, and differences 2 or 6 allow two subsets for each of eight pairs. So the pair correction is $24+16=40$. There are no triple overlaps. The valid count up to rotation is $(8!-8\cdot771+40)/8=4274$. | 3,080 → 2,540 |
|  | 1 | The six consonants occupy four gaps around the three vowels, at most two per gap and at least one in each inner gap. Relative to two per gap, choose two one-box deficits in six ways or one outer two-box deficit in two ways. Count $8\cdot 3!\cdot 6!/2=17280$. | 1,650 → 1,530 |
|  | 2 | Each prime contributes $\binom{2016}{2}\equiv3\pmod{2013}$ choices of exponent pair. Cubing gives residue 27. | 1,720 → 1,280 |
|  | 3 | All paths number $\binom{13}3$. Through Frist there are $\binom62\cdot\binom71$. Subtracting gives 181. | 1,540 → 1,240 |
|  | 6 | Choose the positive terms as a nonadjacent subset of $\{2,\ldots,10\}$, in increasing order. The count on nine positions is $F_{11}=89$ by conditioning on the last position. | 1,780 → 1,370 |
|  | 7 | There are $4^5$ meals, $2^5$ without spicy and $2^5$ without meat, with one overlap. Inclusion-exclusion gives 961. | 1,620 → 1,000 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2013_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2013_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2013_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2013_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | With fixed rays from $O$, the triangle area is $\sqrt3(ab+bc+ca)/4$. Independent choices of radial lengths have mean 4, so the average is $12\sqrt3$, yielding 15. | 1,650 → 1,200 |
| 2 | 4 | Let the inradius be $r$. The distances $1,4,3r-5$ are $r$ plus three projections of a radius vector onto directions spaced by $120^\circ$. Therefore their squares sum to $9r^2/2$. Solving gives $r=2$ or $14/3$. The first makes the third distance 1, inconsistent with the two smallest being 1 and 4. The side is $28\sqrt3/3$, giving 34. | 2,300 → 1,780 |
| 3 |  | During arc rolling, the center's displacement is $6\theta$ and its height is 6. The downward radius sweeps the rectangle of width $2\pi$. At angle $\theta$ the sector's horizontal coordinates lie between $6\theta-6\sin\theta\ge0$ and $6\theta+6\sin(\pi/3-\theta)\le2\pi$. During the pivot about $C$ the side $CA$ sweeps the quarter-disk to the right. All remaining points stay within distance 6 of $C$ and above the ground. Total $12\pi+9\pi=21\pi$, giving 21. | 2,350 → 1,650 |
| 4 | 6 | The archived paper points to a diagram that is absent. With inradius 1 the twelve side normals are spaced by $30^\circ$. Along each side, its intersections in order have signed offsets $\tan(j\pi/12)$ for $j=-4,-3,-2,-1,1,2,3,4$. Three consecutive side lines bound a triangular cell. To check these are the only triangular cells, their intersection pairs must be neighbors in these lists. For three indices taken cyclically, all three angular gaps must be at most four intervals or exactly one must be at least eight. The former forces $(4,4,4)$, which has intervening intersections. In the latter case, the two smaller gaps must both equal one for the middle side to have adjacent intersections. Each smallest cell has base $2\tan15^\circ$ and height $\sec30^\circ-1$. Divide the original triangle's area $3\sqrt3$ by the cell's area to get $63+36\sqrt3$, yielding 102. | 2,750 → 2,120 |
| 5 |  | For any $a>0$, choose sphere center $C=(0,1/4,a/2)$, radius $a/2$, and $P=(0,b,a)$ with $b=1/4-a^2$. For the ray $d=(x,y-b,-a)$ the tangency equation is $((C-P)\cdot d)^2=(\lVert C-P\rVert^2-a^2/4)\lVert d\rVert^2$. Substituting and cancelling $a^4$ gives $(y-b+1/2)^2=x^2+(y-b)^2+a^2$, equivalent to $y=x^2$. The dot product is positive on this parabola, so these are forward rays. The printed conditions therefore admit arbitrary positive $a$, even if the rational expression is required to be reduced. The booklet uses the wrong angle in the distance-to-line formula. Keep self-check and correct the public explanation. | 3,450 |
| 6 |  | In circumcenter coordinates $H=A+B+C$, and similarly for the other triangle orthocenters. Subtracting gives $AD=2,AB=3,BC=4,CD=5$. Cyclic area decompositions give $BD/AC=\sin A/\sin B=22/26$, and Ptolemy gives $BD\cdot AC=23$. Thus $13BD^2=253$. | 2,990 → 1,920 |
| 7 |  | Use the sine law first in $APC$ and then in $ABC$ to get $\sin B=\sin102^\circ=\sin78^\circ$. The obtuse option $B=102^\circ$ leaves $C=30^\circ$, which cannot contain $\angle ACP=48^\circ$. Hence $C=54^\circ$ and $x=6$. | 2,750 → 1,610 |
| 8 |  | If $P=R^2-OC^2$ is the interior power magnitude, the three center coordinates along chord axes have squares $25/4-P,36/4-P,49/4-P$. Thus $R^2=110/4-2P$. The largest allowed $P$ is $25/4$, attained by the indicated real coordinates, giving 15. | 3,450 → 1,860 |
|  | 1 | By Thales, $AB^2=AC^2+BC^2$. The diametric circle areas are proportional to these squares, so $12+2x=(24+x)+(108-x)$ and $x=60$. | 1,350 → 960 |
|  | 2 | Angle sums show $BC=CD=CE$. Thus $B,D,E$ lie on a circle about $C$, and $\angle BED$ is half of $\angle BCD=24^\circ$, giving 12. | 1,880 → 1,260 |
|  | 3 | A central section is centrally symmetric and has at most six sides. For a regular square, choose two pairs of active opposite cube faces. Their projected normals must be orthogonal and equal in norm, which forces both components of the section normal along those directions to be zero. There are three sections of area 4. For a regular hexagon all three pairs of faces contribute, and equal projected normal lengths require equal absolute components of the plane normal. Four body-diagonal normal directions each give area $3\sqrt3$. The product from $12\sqrt3+12$ is 432. | 2,100 → 1,910 |
|  | 5 | Let the angular offsets of $X,Y$ from $O$ be $\pm2t$ on their common circle, and the offset of $Z$ be $2s$. Since $Z$ is outside $w$ we take $s>t$ with $s\le90^\circ$. Adding the two chord lengths yields $24=30\cos t$, so $\sin t=3/5$. Subtracting them gives $2=4R\cos s\sin t$, while $2R\sin s=15$. Then $r^2=(2R\sin t)^2=82$. | 2,450 → 1,740 |
|  | 7 | Write $A=-3u,B=3u,C=w-4v,D=w+4v$ with unit $u,v$. The cross edges imply $w\perp(3u+4v)$ and $\lvert w\rvert ^2=-24u\cdot v$. For a fixed $t=-u\cdot v$, volume is maximized by $w$ perpendicular to both vectors, giving $V^2=64\cdot24\,t(1-t^2)$. The maximum on $[0,1]$ is at $t=1/\sqrt3$, yielding $V^4=2^{20}/3$ and $mn=-20$. | 3,500 → 2,390 |
|  | 8 | At step $n$, the side-scale squared is $1-3(n-1)/n^2$ by the cosine law at the shared vertex. The four area factors multiply to $(1/4)(1/3)(7/16)(13/25)=91/4800$, giving 4891. | 2,200 → 1,350 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2013_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2013_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2013_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2013_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 1 | One prime is 7. For the other two, $(p-1)(q-1)=8$, and only $(p,q)=(3,5)$ works up to order. The sum is 15. | 1,620 → 1,250 |
| 2 | 2 | Modulo 8 the order of 13 is 2. Modulo 5 it is 4 and $v_5(13^4-1)=1$, so lifting to 125 gives order 100. The lcm is 100. | 1,950 → 1,610 |
| 3 | 5 | A part of 1 can be absorbed and parts at least 5 can be split for larger product. Split each 4 into two 2s, then replace three 2s by two 3s. The optimum is $2^2\cdot3^{670}$, so the required sum is 677. | 2,050 → 1,270 |
| 4 | 6 | The geometric gcd identity first gives $2(2^{\gcd(30^{10}-1,30^{45}-1)}-1)$ and then $2^{30^5}-2$. Fermat modulo 3, 11, and 61 gives residue $-1$ modulo each, hence remainder 2012. | 2,750 → 1,880 |
| 5 | 7 | Let $k=10-a_0$ be the number of nonzero positions. The other $k-1$ positive digits sum to $k$, so they consist of one 2 and otherwise 1s. If $a_0=1$ or 2, the many 1s force $a_1>2$, impossible. For $a_0\ge3$, the 2 and $a_0$ each occur once. If $k=2$ this already gives three nonzero count entries, impossible. Otherwise the only nonzero count indices are $0,1,2,a_0$, forcing $k=4$ and $a_0=6$. The unique answer is 6210001000. | 2,520 → 1,690 |
| 6 | 8 | The least values of $17a+23b$ in residues 0 through 12 modulo 13 are $0,40,80,68,17,57,97,46,34,74,23,63,51$. It suffices to enumerate combinations up to 97 after finding a representative for each class. Subtracting 13 from the largest minimum gives 84. | 2,750 → 1,770 |
| 7 |  | The numbers of roots mod 3, 11, and 61 multiply to 1000 and individually do not exceed the degree. The first two cannot exceed 2 and 10, forcing at least 50 roots in the third field. Choose monic degree-50 polynomials in the three fields with respectively 2, 10 and 50 roots, and combine coefficients by CRT. The minimum is 50. | 3,500 → 2,010 |
| 8 |  | Eleventh powers are surjective modulo every prime in range except 199. For 199, $x=0,y=95$ gives $95^{16}\equiv23\equiv2013\pmod{199}$. Thus all 21 primes work. | 2,820 → 1,630 |
|  | 3 | The first four conditions give $x\equiv-2\pmod{1155}$. Writing $x=1155k-2$, the last condition yields $k\equiv11\pmod{13}$. The least positive solution is 12703. | 1,780 → 1,140 |
|  | 4 | The four consecutive factors in the numerator must contain a multiple of 625 and a multiple of 64, since the second even factor contributes one additional factor of 2 and the denominator removes three. So $n=625k+j$ for $0\le j\le3$, with $n\bmod64$ in $\{0,1,2,3\}$. The first valid block is $k=13,j=3$, giving 8128. | 2,600 → 1,580 |

**Verification.**

- Full repository gates passed.
- Short-answer tests and Chromium checks passed for both cycle answers and self-check. Practice and Arena review display the notes beside the official PDF links.

## PUMaC problem audit, 2014 papers (2026-11-28)

- Independently review all 64 indexed appearances across eight papers and eight solution PDFs. Revise 63 Elo estimates and match shared questions.
- Replace the invalid Egyptian-fraction example beside both official solution links. Retain the minimum of eight with an exact witness.
- Use self-check where the arrival-time problem specifies only marginal distributions. Accept both readings of whether the first permutation is visible.

Codex PR #480. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2014_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2014_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2014_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2014_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | A reflected pair has coordinates $10\pm d$. Its contribution is $2\max(1,\lvert 10-d\rvert )+2(10+d)$, nondecreasing in positive integer $d$. The twelve least distances give $9\cdot40+42+44+48=494$. | 1,720 → 1,240 |
| 2 | 4 | Let $A,B,C$ denote the first-day counts and $t=p'/(p-p')$. Equal spending gives $A-B=28t$ and $A-C=40t$, so $4t$ is a positive integer. Since $A\le11$ and $C\ge1$, $40t\le10$. Therefore $4t=1$ and $A=11$, with $B=4,C=1$ and prices satisfying the total. | 1,880 → 1,420 |
| 3 |  | Take $\theta=\arctan f(1)$. The addition law gives $f(j)=\tan(j\theta)$ wherever defined. The first multiple to reach $\pi/2$ would give an undefined or negative tangent, so $11\theta<\pi/2$. Now $f(6)=1$ gives $\theta=\pi/24$. The two function values are $2-\sqrt3$ and $2+\sqrt3$, whose squares sum to 14. | 2,050 → 1,600 |
| 4 | 6 | After nine levels of halving, the 512 parts are as equal as possible, with sizes 3 and 4. Since $2014=4\cdot512-34$, there are 34 threes. The remaining fours contribute zero because $a(4)=2a(2)=0$. The answer is 34. | 2,020 → 1,540 |
| 5 | 7 | With $s=x+y+z$, the constraint describes the sphere centered at $(2,2,2)$ with radius $2\sqrt3$, giving $0\le s\le12$. The objective is $(s^2-4s)/2$ and has minimum $-2$ and maximum 48. Thus $M+10m=28$. | 2,100 → 1,510 |
| 6 | 8 | Write $c=10/7$. The recurrence gives $x_{n+3}=c^2/x_n$, so the sampled terms alternate 25 and $4/49$. The geometric sum is $(25+2/49)/(1-1/4)=1636/49$, giving 1685. | 2,400 → 1,490 |
| 7 |  | Hölder with exponents 3 and $3/2$ gives the attainable maximum $k=(\sqrt8+1/\sqrt2+\sqrt{27/6})^{2/3}=2^{5/3}$. Thus $n=3$, $k^n=32$, and the requested result is 35. | 2,520 → 1,600 |
| 8 |  | In block $m$, index $\binom m2+i$ with $1\le i\le m$ gives $f(i)-f(m-i)$. Before a first occurrence of either sign of a new magnitude, the two inputs have smaller magnitude. The first $+1,-1$ are at indices $1,5$. The first $+2,-2$ use block 6 at indices $16,20$. Magnitude 3 first occurs in block 21 and the first $+3,-3$ are $211,215$. A difference of 4 first uses $+2$ and $-2$, hence block 36 and index $\binom{36}2+16=646$. All possible input pairs using a 3 require a later block. | 3,450 → 2,390 |
|  | 1 | The summand is $\sqrt{k+1}-\sqrt k$. The sum is $\sqrt{1369}-1=36$. | 1,100 → 850 |
|  | 2 | Define $\delta(n)=f(n)-n-1$. The equation implies $\delta(f(n))=-2\delta(n)$. The $k$th iterate equals $n+k+\delta(n)(1-(-2)^k)/3$. If $\delta(n)\ne0$, one parity eventually makes the iterate negative. Therefore $f(n)=n+1$, yielding 2015. | 1,820 → 1,680 |
|  | 5 | Factor the recurrence as $(a_n-n)(a_{n-2}+1)=(a_{n-1}-n+1)(a_{n-1}+n-1)$. Starting at $a_0=1,a_1=3$, induction gives $a_n=2^n+n$ because the second numerator factor is twice the nonzero denominator. Thus $a_{20}=1048596$. | 2,050 → 1,590 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2014_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2014_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2014_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2014_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Tilings of sizes 6, 7, and 8 come from a $3\times3$ grid with a $2\times2$ block merged, a quadrant subdivision of a four-tile square, and a $4\times4$ grid with a $3\times3$ block merged. Splitting any square adds three. In a five-tile tiling four proper squares own the four corners and a fifth can fill a gap along at most one outer side. Three sides therefore have adjacent corner side lengths summing to 1, forcing the fourth too and opposite sizes equal. If a size exceeds $1/2$ the opposite large tiles overlap, while four half-size tiles leave no room for a fifth. The largest impossible count is 5. | 1,880 → 1,600 |
| 2 |  | A new line cut at $k$ distinct intersection points has at most $k-1$ bounded intervals and adds at most that many bounded regions. In general position every such interval adds one. Hence the maximum is $1+2+\cdots+12=78$. | 1,750 → 1,250 |
| 3 |  | The face adjacency graph is the cube, or $K_{4,4}$ minus an antipodal matching. Rotations identify the two parity sides and act transitively on subsets of each size on one side. There are three two-color orbits. With three colors each confined to one side, one side is monochromatic. The other uses two colors in multiplicities $(1,3),(2,2),(3,1)$ with names fixed, yielding nine orbits. A color used on both sides must appear exactly on one antipodal pair. There cannot be two such colors because the leftover four vertices contain an adjacency. For one such color the remaining six form a cycle, with the two alternating colorings equivalent by a rotation that swaps antipodes. This gives three additional orbits, totaling 15. | 2,200 → 1,860 |
| 4 | 5 | Tiling each row independently gives the recurrence $a_n=a_{n-1}+a_{n-2}$ from the last tile. Thus $a_{10}=89$ and the two rows give 7921. | 1,620 → 1,120 |
| 5 |  | For integer exponents, divisibility is coordinatewise order on $[0,4]^3$. A product of symmetric chains decomposes into symmetric chains by peeling a bottom edge and right edge in each chain rectangle, then repeating on its remainder. Thus the largest antichain is the middle rank. Its size is $\binom82-3\binom32=19$. The PDF's middle antichain for two fixed coordinates is labeled with sum 5 where it should read 4. | 2,600 → 1,950 |
| 6 |  | At an interior intersection, both diagonals vary in exactly the coordinates strictly between zero and one. Distinct diagonals on that same face must give their varying parameters both equal and complementary, hence equal to $1/2$. Conversely every face of dimension at least two gives its center. There are $3^5-2^5-5\cdot2^4=131$. | 2,820 → 1,640 |
| 7 |  | For hidden information, in the bipartite graph of positions and values remove all edges guessed on the papers. If Hall fails for $r$ positions, every one of the at least $2015-r$ values outside their remaining neighborhood must have been guessed in every one of those positions. Covering that rectangle with permutation matchings takes at least $\max(r,2015-r)\ge1008$ papers. Conversely 1008 cyclic shifts among the first 1008 positions and values cover a rectangle that no permutation can avoid. If Ding's paper is visible, a single copy is sufficient. Accept 1008 and 1. | 3,450 → 2,290 |
| 8 | 8 | The sets of stay-home days for any two friends must be incomparable because each needs a day to visit the other. Seven days allow at most $\binom73=35$ such schedules. Eight allow $\binom84=70$, enough to assign 60 different schedules. Answer 8. | 2,820 → 1,800 |
|  | 1 | Under independent uniform arrivals, take minutes relative to 8 AM. The favorable area of $[0,60]\times[-60,30]$ is $20\cdot20+20\cdot20/2=600$ out of 5400, giving probability $1/9$ and answer 10. For uniform $U$ on $[0,1]$, the pair $(60U,90U-60)$ has the same marginals and always differs by at least 30 minutes. Use self-check for the missing dependence assumption. | 1,410 |
|  | 2 | The grid entry is $100(i-1)+j$. Each row term and each column term appears twice. Their sum is $2\sum_{i=1}^{100}(100(i-1)+i)=1000100$. | 1,570 → 1,090 |
|  | 4 | Let $F(n)$ be the largest matching on $n$ consecutive vertices. A chord from the first vertex to the vertex at distance $8m$ splits the other vertices into intervals of lengths $8m-1$ and $n-8m-1$. Induct in this recurrence together with the option to leave the first vertex unused. For $n\ge1$ the upper bound is $\lfloor(n-1)/8\rfloor$. If the second interval is nonempty, the resulting bound is $\lfloor(n-2)/8\rfloor$. Otherwise it is $m$. Nested chords of successive endpoint distances $8m,8m-8,\ldots,8$ inside the first $8m+1$ vertices attain the bound. Answer 39. | 2,200 → 1,810 |
|  | 6 | Choose the first 19 rows and 13 columns freely. The last entries in each row and column follow from parity, and the shared corner is consistent because the totals agree. So $\log_2n=19\cdot13=247$. | 2,020 → 1,300 |
|  | 7 | In every block of eleven consecutive integers, the two forbidden differences describe the cycle generated by adding 4 modulo 11. Each block allows at most five choices, and the last singleton gives at most one more. Repeat five independent residue classes containing 1 to attain $183\cdot5+1=916$. | 2,750 → 1,640 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2014_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2014_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2014_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2014_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | From the figure split $x$ along $AF$ into $y=[ADF]$ and $z=[AEF]$. Ratios of triangles with common heights give $z/2=(x+3)/8$ and $y/3=(x+2)/9$. With $x=y+z$, this gives $x=17/5$ and answer 22. | 1,780 → 1,460 |
| 2 | 1 | In normalized barycentric coordinates, $M=(1/2,0,1/2)$, $N=(11/18,7/18,0)$ and $P=(11,7,11)/29$ by the angle-bisector theorem and median. Areas of $AMP$ and $APN$ relative to $ABC$ add to $7/58+77/522=70/261$, giving 331. | 1,780 → 1,630 |
| 3 | 4 | The midpoint distance is $OM=\sqrt{15^2-9^2}=12$. Vertex $A$ is $15\sin150^\circ=15/2$ from line $OM$. The centroid's distance is one third of this, so the area is $12(5/2)/2=15$. | 1,920 → 1,350 |
| 4 | 5 | Brahmagupta gives area 18. For consecutive sides $a,b,c,d$, the circumdiameter is $\sqrt{(ab+cd)(ac+bd)(ad+bc)}/(2[ABCD])$. Substitution gives $\sqrt{60\cdot36\cdot39}/36=\sqrt{65}$ and sum 66. | 2,300 → 1,580 |
| 5 | 6 | Put $A=(0,0),K=(8,0),M=(14,0)$ and write $B=(u,v)$. The relation $BK=8$ implies $u^2+v^2=16u$. Since $C=(28-u,-v)$, the point $I=(i,0)$ satisfies $(I-C)\cdot B=0$, giving $i=28-(u^2+v^2)/u=12$. | 2,450 → 1,630 |
| 6 |  | Use $A=(0,0),B=(15,0),C=(49/5,168/5)$ and $O=(15/2,385/24)$. With $D=(49/5,0)$, projection gives $R=(49/625)C$ and $W=B+(169/7225)(C-B)$. The oriented shoelace sum for $C,R,O,W$ has magnitude 252, yielding 126. | 2,900 → 1,950 |
| 7 |  | Since $\angle ACB=90^\circ$, $CM^2=AM^2=26^2-OM^2$. Apollonius gives $CM^2+OM^2=2MN^2+OC^2/2$. Therefore $MN^2=(676-578)/2=49$ and $MN=7$. | 2,600 → 1,580 |
| 8 | 8 | Use vectors from $O$ and write the chords through $F$ as $A=F+a u,D=F+d u,B=F+b v,C=F+c v$ for unit directions $u,v$. The signed products satisfy $ad=bc=P=\lvert F\rvert ^2-49$. Write $E-F=xu+yv$. Then $x/a+y/b=1$ and $ax+by=P$ from the two lines through $E$. The sums $a+d=-2F\cdot u$ and $b+c=-2F\cdot v$ now give $2F\cdot(E-F)=-2P$. Thus $F\cdot E=49$, yielding cosine $7/26$ and answer 33. | 3,270 → 2,130 |
|  | 2 | Let $H$ be the base centroid. Then $CM=3\sqrt3$, $CH=2\sqrt3$, and $OH=\sqrt{69}$. In the triangle $MCO$, equate twice the area to $CM\cdot OH$ and to $OC$ times the requested distance. Its square is 23. | 1,820 → 1,320 |
|  | 3 | The archived PDF has no referenced figure. Let the barycentric coordinates of $P$ be $(a,b,c)$, and set $S=[ABC]=12+3x$, so $aS=12$. The two equal corner areas are $abS/(a+c)$ and $acS/(a+b)$, forcing $b=c$. Therefore $x=12(S-12)/(S+12)$ and the positive solution is $x=4$. The solution PDF calls $P$ by the name $F$. | 1,880 → 1,640 |
|  | 7 | Set $x=\angle BPC$. The four triangles give the angle data, and the sine law equates two expressions for $BP/DP$. Rearranging, $\sin(110-x)\sin(x-20)/(\sin(145-x)\sin(x-40))=\sin20\sin70/(\sin35\sin40)$ in degrees. For $40<x<110$, both factors $\sin(110-x)/\sin(145-x)$ and $\sin(x-20)/\sin(x-40)$ are positive and strictly decreasing, by differentiating each sine ratio. At $x=75$ equality follows from the double-angle formulas for $\sin40$ and $\sin70$. Thus 75 is unique. | 2,680 → 1,880 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2014_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2014_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2014_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2014_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 1 | For roots $-r,-s,-t$, evaluate at 1 to get $(1+r)(1+s)(1+t)=2015=5\cdot13\cdot31$. All factors exceed one and must be these three primes. The constant term is $4\cdot12\cdot30=1440$. | 1,620 → 1,160 |
| 2 | 2 | Powers of 17 repeat their last digit with period four. The exponent is a power of 17, hence 1 modulo four. The last digit is 7. | 1,430 → 950 |
| 3 |  | Legendre's formula gives $v_3(2014!)=671+223+74+24+8+2=1002$. Thus it has 501 base-nine trailing zeros, and $501=(616)_9$. | 1,780 → 1,200 |
| 4 | 5 | The integer $n$ is odd. Dividing $(n-1)(n+1)=3\cdot2^x$ by 4 gives a pair of consecutive positive integers with product $3\cdot2^{x-2}$. The odd member must be 3, since 1 paired with 2 lacks the factor 3. Pairing 3 with 2 or 4 gives $x=3$ or 4. Sum 7. | 2,150 → 1,430 |
| 5 |  | Shift $u=x-2,v=y-2$. Then $(2v-u)^2+3u^2=16$, so $u=-2,-1,0,1,2$. The allowable values $-2,0,2$ each give two values of $v$, totaling 6. | 2,250 → 1,370 |
| 6 | 6 | Even the largest five eligible reciprocals sum to less than one. Clearing denominators modulo 3 gives $2^n\equiv n2^{n-1}$ and $n\equiv2\pmod3$, forcing at least eight. The reciprocals for $2,5,8,14,20,44,56,77$ sum to exactly 1. The official witness $2,5,8,11,20,44,89,792$ sums to $8821/8811$ instead. | 2,680 → 2,260 |
| 7 | 8 | If the ratio is $k^2$ for odd $k$, then $k^2\ne1$ and $2n=(x-n)(k^2-1)$. Since $8\mid k^2-1$, $4\mid n$. Conversely $k=3$ and $x=n+n/4$ works whenever $4\mid n$. There are 503 such $n$. | 2,680 → 1,330 |
| 8 |  | Let $S=a+b+c+d$. Each variable $u$ satisfies $(2k_u+1)u+k_u^2=S$ for an integer increment $k_u\ge1$. From $S\le4d$ we get $k_d=1$ and $S=3d+1$. Since $c\ge(2d+1)/3$, $k_c=1$ and $c=d$. Then $a+b=d+1$. The bound $b\ge(d+1)/2$ forces $k_b\le2$, and $k_b=1$ would force $a=1$. So $k_b=2$, $b=(3d-3)/5$, and $a=(2d+8)/5$. Then $2\le k_a\le3$, giving $(6,6,11,11)$ and $(40,57,96,96)$. Both work and the sum of $d$ values is 107. | 3,650 → 2,460 |
|  | 3 | Count paired divisors for each $100\le n\le999$, adding one for a square-root divisor. Only $840=2^3\cdot3\cdot5\cdot7$ reaches 32 divisors, and all others have at most 30. | 1,980 → 1,530 |
|  | 4 | The gcd of numerator $i$ and denominator $2015-i$ equals $\gcd(i,2015)$. Symmetry pairs all reduced residues across the halfway point. Half of $\varphi(2015)=4\cdot12\cdot30$ gives 720. | 2,020 → 1,290 |
|  | 7 | A permutation preserving divisibility is an order automorphism by finiteness. The prime-power chain lengths fix $2,3,5$. Products with these primes distinguish $7$ and $11$, leave $13$ and $17$ interchangeable, and leave the four primes at least 19 interchangeable. The induced prime map determines each composite via its prime-power divisors. Each of the $2!4!=48$ choices extends. | 3,080 → 2,070 |

**Verification.**

- Full repository gates passed.
- Short-answer tests and Chromium checks passed for the two permitted permutation answers, the arrival-time self-check, and the Egyptian-fraction correction. Practice and Arena review display the notes beside the official PDF links.

## PUMaC problem audit, 2015 papers (2026-11-28)

- Independently review all 64 indexed appearances across eight papers and eight solution PDFs. Revise 60 Elo estimates and match shared questions.
- Correct the tournament answer from 22,125 to 16,092. The five-team strong component has six types, confirmed by Burnside and exhaustive enumeration.
- Use self-check for the two questions missing an independence or integer-domain assumption. Accept both denominator signs on the recursive-gap problem. Preserve the organizers' void ruling on the coordinate transformation.

Codex PR #481. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2015_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2015_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2015_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2015_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | Write $b=a^k$. For $k=1$ through 10, the allowable base counts are $2014,43,11,5,3,2,1,1,1,1$. Their sum is 2082. | 1,460 → 1,120 |
| 2 | 4 | The organizers withdrew the question. Even with nonconstant scaling, coefficient comparison gives $a=12,b=6,d=0$ and either $c=72$ or $c=-72$, yielding 90 and $-54$. Constant maps such as $a=b=c=d=0$ also satisfy the conditions. Keep the organizer's void ruling. | 2,020 |
| 3 | 5 | Factoring gives $(x^2+x+1)^2(x^2-7x+7)$. The two simple roots therefore sum to 7. The solution's use of distinct roots is imprecise because all four distinct root values sum to 6. | 1,880 → 1,570 |
| 4 | 6 | For $r_n=a_{n-1}/a_n$, division gives $r_n=r_{n-1}+1/n$ and $r_2=1/2015$. The first value above one occurs at $n=7$, which is the first decrease. | 2,020 → 1,380 |
| 5 |  | Under $T(z)=2z-1$, the operation becomes $T(a)T(b)$. Thus every order yields the same transformed product $\prod_{k=0}^{14}(2\zeta^k-1)=2^{15}-1$, from the factorization of $x^{15}-1$. Inverting $T$ gives 16384. | 2,350 → 1,610 |
| 6 | 7 | The symmetric cubic has $f(a,b)-f(b,c)=(a-c)(a^2+b^2+c^2+ab+bc+ca-4(a+b+c)+4)$. With $u=a-1,v=b-1,w=c-1$, the equality condition becomes $u^2+v^2+w^2+(u+v+w)^2=4$. The objective is the least of $(u^2-1)^2,(v^2-1)^2,(w^2-1)^2$. If all exceeded one, each square $u^2,v^2,w^2$ would exceed two, impossible. The distinct triple $(\sqrt2,0,-\sqrt2)$ attains one. | 2,990 → 1,830 |
| 7 | 8 | On $[1,L]$ with $L=(3+\sqrt5)/2$, the two maps have Lipschitz constant at most $1/2$ and images $[1,\sqrt L]$ and $[2,L]$. The closure of the finite orbit consists of nested images of this interval because their diameters tend to zero and each contains an orbit point. Hence all gaps are the first gap $(\sqrt L,2)$ or its smaller images. Its length $(3-\sqrt5)/2$ is the threshold because the closed interval of exactly that span includes 2, an orbit point. Smaller subintervals are bounded by orbit points below and above. The positive denominator gives 9, while reversing the signs of the numerator and denominator gives 1 under the printed conditions. | 3,450 → 2,230 |
| 8 |  | The root of unity must be primitive because 73 is prime and $\omega=1$ would make the sum positive. Reduce the polynomial sum modulo $x^{73}-1$. It vanishes at $\omega$, so its 73 coefficients must all equal the same constant by divisibility by $\Phi_{73}$. Their sum $72P(1)$ is therefore divisible by 73. Since all 2016 coefficients of $P$ are positive, $P(1)\ge2044$. Build a polynomial with exponent residues each contributing 28 units by increasing one coefficient in each deficient class. Evaluating it at any primitive root gives zero, and $2015$ is coprime to 73, so 2044 works. | 3,500 → 2,350 |
|  | 1 | The price equation is $(n+20)(n+15)=1050$, or $(n+50)(n-15)=0$. The order is 15 cupcakes and takes 90 minutes. | 1,100 → 860 |
|  | 2 | Check $(f(0),f(1),f(2))\in\{0,1,2\}^3$. The only triples with the required sum of iterates are $(1,2,1)$ and $(2,1,2)$, giving 2. | 1,330 → 1,090 |
|  | 3 | The geometric term exceeds the arithmetic term by $(b-a)^2/a$. For integer inputs, a positive integer square requires $a=t^2$ and $t\mid b$, with $b\ne a$. Summing $\lfloor100/t\rfloor-1$ for $1\le t\le10$ gives 281. The printed bounds do not specify integer inputs, and $b=a+\sqrt a$ gives infinitely many allowed real pairs with difference one. Use self-check. | 1,820 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2015_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2015_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2015_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2015_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 |  | Counts by length are $4,13,33,60,60$. For each length add arrangements of distinct letters and arrangements using both copies of o, dividing by $2!$ in the second case. Total 170. | 1,430 → 1,050 |
| 2 | 4 | A particular color is seen with probability $1-(9/10)^4$. Summing the ten indicators gives $3439/1000$, so 4439. | 1,520 → 1,110 |
| 3 | 5 | There are $\binom{1860}{2}$ eligible ordered position pairs. For each, the images form a uniform ordered pair of distinct values, with $\binom{1749}{2}$ meeting the difference bound. Thus the expectation is $\binom{1860}{2}\binom{1749}{2}/(2015\cdot2014)=651222$. | 2,020 → 1,460 |
| 4 | 6 | A uniform sorted 3-subset of 1 through 9 has mean order statistics $(5/2,5,15/2)$ by symmetry of its four gaps. Encode the sorted last-three multiset $a\le b\le c$ as the subset $a<b+1<c+2$ of 1 through 11. Its means are $(3,6,9)$ before unshifting, so the last three descending means are $(7,5,3)$. Place values give 308253. | 2,350 → 1,730 |
| 5 | 7 | Every layer needs at least three occupied cubes, leaving layer sizes $3,3,4$. The two layers of three are permutation matrices and all nine vertical stacks must be hit. If the two permutations are disjoint, there are $6\cdot2$ pairs and six choices for the extra position in the four-cell layer beyond the three missing stacks. If their overlap has size one, there are $6\cdot3$ pairs and the four missing stacks force the third layer. Each remaining row and column is hit in both cases. Choose the four-cell layer in three ways, giving $3(72+18)=270$. | 3,080 → 1,980 |
| 6 |  | For independent days, the standard run recurrence from a failure gives $T(p)=p^{-1}+p^{-2}+p^{-3}+p^{-4}$. This equals 2800 at $p=1/7$, so the official answer is 8. For a counterexample, choose a latent success probability $1/2$ with probability $188/465$, or $1/8$ otherwise, then run independent days conditional on that choice. The two mean waits are 30 and 4680, whose weighted average is 2800. Each day has the same marginal $343/1240$, which yields a different sum. Use self-check. | 2,450 |
| 7 |  | Two rows may share at most one orange column and one black column. No row is monochromatic, and at most one row each has 1 or 3 orange entries. Four weight-2 rows give $\binom64=15$ unordered choices. Weights $3,2,2,1$ give $4\binom32=12$ because the two pairs use the triple's missing column and force the singleton. Weights $3,2,2,2$ give 4, and complementing gives four more. Multiply the 35 row sets by $4!=24$ to get 840. | 3,270 → 1,910 |
| 8 |  | The strongly connected components form a linear order. Two nontrivial components would supply two directed triangles and a forbidden six-team set. One component of size at least six would also supply a directed six-cycle. To extend a directed cycle of length $k$ in a larger strong tournament, insert any outside vertex with both an incoming and an outgoing edge on it. If none exists, choose a vertex dominated by the cycle that beats a vertex dominating the cycle. Such an edge exists by strong connectivity. Use the latter vertex, then $k-1$ consecutive cycle vertices, then the former. This gives length $k+1$, so a directed triangle extends to length six. Conversely, with at most one nontrivial component of size at most five, every six-team subset has a singleton extreme component and therefore a winner or loser. Burnside gives 2, 4, and 12 unlabeled tournaments on three, four, and five vertices. Only odd permutation cycles can fix a tournament. For five vertices the count is $(2^{10}+20\cdot2^4+24\cdot2^2)/120=12$. Removing the transitive type and placements of smaller strong types leaves 1, 1, and 6 strong types respectively. Independent enumeration of all orientations up to permutations agrees. The corrected total is $1+2013+2012+6\cdot2011=16092$. | 3,850 → 2,800 |
|  | 1 | There are $4\cdot3\cdot2=24$ words with distinct letters and $3\cdot3=9$ with two os. Total 33. | 1,120 → 950 |
|  | 2 | If the counts of 7-, 8-, and 9-coin entries are $a,b,c$ and there are $k$ moves, then $7b-c=4k-11$. There is no nonnegative solution with $a+b+c=k$ for $k=1,2,3$. The input sequence $9,8,9,7$ changes the holdings $15\to10\to13\to8\to4$ and follows the restriction, so four moves suffice. | 1,430 → 1,220 |
|  | 3 | Ten up steps and three down steps give $\binom{13}3=286$ unrestricted paths. Reflect the paths hitting zero through the first hit to get paths from $-2$ to 9, of which there are 13. Subtract to get 273. | 1,650 → 1,340 |
|  | 8 | Let $F_j(a,k)$ count the first $j$ rows whose last row has mask $a$ and total count $k$. A valid next mask $b$ has no consecutive 1s and satisfies $b\mathbin{\&}(a\mathbin{\lor}(a\ll1)\mathbin{\lor}(a\gg1))=0$. Update $F_{j+1}(b,k+\lvert b\rvert )$ from $F_j(a,k)$ starting with $F_0(0,0)=1$. Summing the states with $j=6,k=9$ yields 3600. | 3,360 → 1,930 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2015_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2015_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2015_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2015_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | The maximal regular dodecagon is inscribed. Its area is $12\cdot(4^2/2)\sin30^\circ=48$, so the area trimmed is $16\pi-48$. Answer 64. | 1,350 → 1,020 |
| 2 | 4 | For each adjacent face, unfold it directly against the starting face. A point with depth $d$ and edge coordinate $y$ has shortest length $\sqrt{(1+d)^2+y^2}$. Routing through the side at $y=1$ replaces $y$ by $2-y$ and cannot shorten it, and the opposite neighboring side is symmetric. A path via the face opposite the starting face exceeds length 2, as does a path starting on the laterally opposite side. The exposed area per adjacent face is $\int_{-1}^{1}(\sqrt{4-y^2}-1)\,dy=\sqrt3+2\pi/3-2$. Adding the central square and all four faces gives $8\pi/3+4\sqrt3-4$. The requested sum is 14. | 2,200 → 1,740 |
| 3 | 5 | Place $C,B,D,A$ on the unit circle at angles $0,40,-40,160$ degrees respectively, using the given arcs. The bisector is the horizontal axis and the chord $AD$ meets it at $x=-2\sin10^\circ$. The angle from the axis to $PB$ has tangent $\sin40/(\cos40+2\sin10)=1/\sqrt3$ since $2\sin10=\sqrt3\sin40-\cos40$. By symmetry the full angle is $60^\circ$. | 1,820 → 1,500 |
| 4 | 6 | The centers must lie in the tetrahedron inset by $r$, with side $1-r/\rho$ where $\rho=\sqrt6/12$ is the original inradius. Its diameter equals its side length, so $2r\le1-r/\rho$. The four inset vertices attain equality. Thus $r=(\sqrt6-1)/10$, giving 15. | 2,300 → 1,610 |
| 5 | 7 | The cosine law gives $BC=49$, so the common circumdiameter is $98/\sqrt3$. The cosine of angle C is 1/7, so the arc from P to B excluding C is the minor arc. Along it let $u,v,w$ be the half-angles corresponding to chords $PA=21,BD=39,PB=56$. The half-angle between $A$ and $D$ is $w-u-v$. The cosines of $u,v,w$ are $91/98,71/98,14/98$ respectively, and their sines are the chord lengths divided by the diameter. The sine subtraction gives $(98/\sqrt3)\sin(w-u-v)=16$. | 2,400 → 1,830 |
| 6 | 8 | Use $A=(0,2h),H=(0,h),D=(0,0),B=(-u,0),C=(v,0)$. The altitude from B gives $uv=2h^2$. Comparing circumcenter distances puts its height at $h/2$, yielding $(u+v)^2+h^2=4$. The tangent segments from the three vertices of the outer triangle have lengths $\tan A,\tan B,\tan C$. Their pairwise sums are in arithmetic progression exactly when the segments are. Since $\tan B\tan C=2$ and $\tan A=\tan B+\tan C$, the three lengths are $1,2,3$. Thus $(u+v)/h=3$ and the area $h(u+v)=6/5$. Answer 11. | 3,500 → 2,100 |
| 7 |  | Set $D=0$, $B=bu$, $C=cv$ with unit $u,v$, and $t=AD$. The similarity gives $b=3t/4,c=9t/16$. If $g=u\cdot v$, the angle at D gives $A=t(2gu-v)$, and $AB=AC$ forces $g=-3/8$. Write $A=a_1u+a_2v$, $P=pu$, $Q=qv$, and $X=su+rv$. Then $a_1/p+a_2/q=1$ and the two circle equations are $\lvert X\rvert ^2=bs+qr=ps+cr$. Eliminating $p,q$ gives $\lvert X\rvert ^4-\lvert X\rvert ^2[(b+a_1)s+(c+a_2)r]+a_1b s^2+bc sr+a_2c r^2=0$. Because $a_1b=a_2c=-9t^2/16$ and $bc=2g a_1b$, the last quadratic equals $(-9t^2/16)\lvert X\rvert ^2$. Dividing out the fixed solution $D$ gives a circle through $A,B,C$. The equations can be inverted for $p,q$ off finitely many degenerate points, so it is the whole circle up to those points. Its radius is $80/\sqrt{55}$ by the area formula for $ABC$. Thus the enclosed area is $(1280/11)\pi$, giving 1291. | 3,800 → 2,790 |
| 8 |  | Take affine axis coordinates along $AB,AC$ with $A=(0,0)$. Let the two tangent lengths from A be $t$, so the polar of A is $x+y=t$. In homogeneous coordinates the involution $(x,y,z)\mapsto(x,y,2(x+y)/t-z)$ exchanges the two circle points on each line through A. This follows by writing the conic with constant homogeneous term $z^2$ and polar cross term $-2(x+y)z/t$, whose two roots in $z$ have sum $2(x+y)/t$. Therefore it maps tangent $BC$ to tangent $MN$, changing its intercept equation $x/8+y/10=z$ to $(2/t-1/8)x+(2/t-1/10)y=z$. With $AN=4$, $2/t=1/4+1/10=7/20$, and $AM=40/9$. Answer 49. The solution PDF's intermediate claim that $P$ is on $EF$ is false for the distinct second intersection. | 3,800 → 2,430 |
|  | 1 | Each corner right triangle has hypotenuse $17$, the side of the square. With $A=(0,0),E=(0,17)$, one obtains $F=(-120/17,225/17)$ from its two distances. The square's central half-turn sends $F$ to $C$. Their separation is $23\sqrt2$, yielding 25. | 1,380 → 1,250 |
|  | 2 | The volume scale of $1/8$ corresponds to a length scale of $1/2$. The unit tetrahedron's height squared is $1-1/3=2/3$, so the smaller height squared is $1/6$ and the answer is 7. | 1,300 → 1,000 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2015_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2015_NumberTheoryASol-wes5.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2015_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2015_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | The units digit of powers of 22 is 2, 4, 8, 6 periodically. The 22nd exponent congruent to one modulo four is 85. | 1,210 → 900 |
| 2 | 3 | For even $n$ the lcm is $n^2$, giving 2 and 12. For odd $n$ it is $2n^2$, and the corresponding quadratic has roots 3 and 4, only the first odd. Sum 17. | 1,490 → 1,220 |
| 3 | 6 | For $4096\le n<10000$, the digit lengths in bases 4, 8, 16 are 7, 5, 4. The simultaneous upper bounds from the multiples are $\lfloor(4^7-1)/3\rfloor=5461$, $\lfloor(8^5-1)/7\rfloor=4681$, and $(16^4-1)/15=4369$. The smallest bound is in range and satisfies all three. | 2,050 → 1,530 |
| 4 | 7 | The exponent 15 is invertible modulo 28 with inverse 15. Raising both sides to 15 gives the unique residue $n\equiv20^{15}\equiv20\pmod{29}$. Thus the smallest positive value is 20. | 2,200 → 1,400 |
| 5 |  | At $a=1$, Wilson gives $(p-2)!\equiv1\pmod p$. For $p\ge7$, the distinct factors 2 and $(p-1)/2$ of $p-1$ occur in $(p-2)!$, so for $a\ne1$ the geometric series vanishes. For $p=3$ its length is one and both $a$ work. For $p=5$ its length is six and $a=1,2,3$ work. There are 22 larger primes, giving 27 pairs. | 2,400 → 1,720 |
| 6 |  | For $p^e\Vert n$ the corresponding factor of the multiplicative divisor sum is $\sum_{j=1}^{e+1}j^3=((e+1)(e+2)/2)^2$. To use separate primes, the least exponents for factors of 5 and 7 are 3 and 5, giving $2^5\cdot3^3=864$. If one exponent provides both, it must be at least 13 since the first consecutive integers contributing both divisors are 14 and 15. This is larger, so 864 is minimal. | 2,820 → 1,880 |
| 7 | 8 | For a generator $g$ modulo 73 the primitive roots are powers with exponents $6j+1,6j+5$ for $0\le j<12$. Their $k$th-power sum equals $(g^k+g^{5k})\sum_{j=0}^{11}(g^{6k})^j$. This is zero unless $12\mid k$. When $12\mid k$, the geometric factor is 12 and $g^{4k}$ has order at most three, so it cannot equal $-1$. Thus 1847 of the positive integers below 2015 give zero. | 3,180 → 1,950 |
| 8 |  | Legendre identifies $f_n(x)$ with $\sum_p(p-1)v_p\binom nx$. All these binomial coefficients are odd because $n=2^{2015}-1$. Thus divisibility by 4 is equivalent to $\binom nx\equiv1\pmod4$. In $\prod_{j=1}^x(2^{2015}-j)/j$, cancel each denominator's power of two. Every factor is $-1$ modulo 4 except at $j=2^{2014}$, where it is 1. Hence among $1\le x<n$, the valid values are even before that midpoint and odd at and after it. There are $2^{2014}-2$ such values and their count modulo 1000 is 382. | 3,850 → 2,580 |
|  | 1 | Each of the 101 powers is 1 modulo nine, so the remainder is 2. | 1,010 → 800 |
|  | 4 | Reflection preserves the angle to the normal. The first chord leaves the bottom point at $55^\circ$ to the inward radius, so its central angle is $180^\circ-2\cdot55^\circ=70^\circ$. The first return takes $360/\gcd(360,70)=36$ increments. | 1,620 → 1,240 |
|  | 5 | By Fermat $a^{p-2}=a^{-1}$ modulo $p$, so the condition is $a^2\equiv1\pmod p$. Exactly two residues work per prime, giving 48. | 1,680 → 1,060 |

**Verification.**

- Full repository gates passed.
- Short-answer tests and Chromium checks passed for the corrected tournament key, self-check, alternate answers, and organizer rulings. Practice and Arena review display the notes beside the official PDF links.

## PUMaC problem audit, 2016 papers (2026-11-28)

- Independently review 64 indexed appearances across eight papers and eight solution PDFs. Revise 61 Elo estimates and match shared questions.
- Use self-check for the first-occurrence and train-schedule questions because their marginal distributions do not determine their expected values.
- Add explanations beside the official solution links for those questions and for the root, reciprocal-series, and undefined-domain corrections.

Codex PR #481. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2016_AlgebraA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2016_AlgebraASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2016_AlgebraB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2016_AlgebraBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | The triple of cubes ending at index $k$ sums to $k$. Group indices 2 through 10 into triples ending at 4, 7, and 10. Together with $20^3$ this gives 8021. | 1,380 → 1,040 |
| 2 | 4 | The fixed point of $f$ is 144 and $f(x)-144=15(x-144)$. Thus $(15^5-15)(x-144)=0$, giving 144. | 1,430 → 1,060 |
| 3 | 5 | Put $t=\log_2x$. The equation becomes $t^3-13t+12=(t-1)(t-3)(t+4)=0$. The three $x$ values sum to $2+8+1/16=161/16$. Answer 177. | 1,780 → 1,470 |
| 4 | 6 | One polynomial is $2+(x-1)+1006(x-1)(x-2)$. Every other eligible polynomial differs by an integer polynomial multiple of $(x-1)(x-2)(x-3)$. At $x=2016$, the displayed polynomial is positive and smaller than the positive modulus $2015\cdot2014\cdot2013$, so it gives the first positive value. Modulo 2016 its value is $1+2\cdot1006=2013$. | 2,400 → 1,740 |
| 5 | 7 | After squaring 181 and subtracting one, three halvings reach $4095=2^{12}-1$ at index 5. Starting at $2^k-1$ for $k\ge2$, one squaring-minus-one and $k+1$ halvings yield $2^{k-1}-1$. The number of steps to reach 1 is therefore $\sum_{k=2}^{12}(k+2)=99$. One more step makes 0 at index 105. | 2,300 → 1,590 |
| 6 |  | Subtract one from all board values, so the merge is $xy-2$ on leaves $1,\ldots,100$. Branches excluding 1 stay at least as large as their smallest leaf. If combining 1 makes a nonpositive branch, it remains nonpositive and cannot maximize the final answer. Within a positive tree, lift its smallest leaf $m$ toward the root. Replacing $X(Ym-2)-2$ by $(XY-2)m-2$ increases the value by $2(X-m)\ge0$. Repeat after removing this last leaf to get the descending fold. The final original value is $100!+1-2\sum_{j=0}^{98}j!$. It is nearest to $100!$, and the exact scaled relative difference rounds to 204. | 3,550 → 2,580 |
| 7 | 8 | Any root $\alpha$ forces roots $\alpha^2$ and $(\alpha+1)^2$. Squaring repeatedly forces each root to be zero or on the unit circle, and zero would force one and then four. Thus $\lvert \alpha\rvert =\lvert \alpha+1\rvert =1$, selecting the two conjugate primitive cube roots. Squaring interchanges them and cannot decrease multiplicity in either direction. A nonzero solution is therefore $P(x)=(x^2+x+1)^k$, which directly satisfies the equation. The largest $k$ with $3^k\mid2016$ is 2, giving $111^2=12321$. The solution PDF's sign belongs within the numerator. | 3,270 → 2,100 |
| 8 |  | For $0<\lvert x\rvert <1$, write $m=2^a3^b$. The summand in the difference at reciprocal arguments is $(x^m+x^{5m})/(1-x^{6m})$. Its expansion counts each positive exponent once because stripping powers of 2 and 3 leaves a number congruent to 1 or 5 modulo 6. Hence the difference is $x/(1-x)$. For $\lvert x\rvert >1$, take the negative of the reciprocal value to obtain $1/(1-x)$, which cannot reach 2016. The solution is $2016/2017$, giving 4033. The booklet's latter formula is for the difference. | 3,650 → 2,240 |
|  | 1 | We get $(x^2-1)^2=99^2$. The only positive real solution comes from $x^2-1=99$, giving 10. | 950 → 800 |
|  | 3 | The new $x$-axis is the old line $y=16$. The roots of $x^3-13x^2+40x+9=0$ sum to 13. The translation adds 20 to each root, so the new sum is 73. | 1,520 → 1,080 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2016_CombinatoricsA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2016_CombinatoricsASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2016_CombinatoricsB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2016_CombinatoricsBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | At any vertex one face from each opposite pair meets. Avoiding all black requires an all-white opposite pair, and avoiding all white requires an all-black pair. The remaining pair can be white, mixed, or black. Each gives one rotation class, so 3. | 1,650 → 1,220 |
| 2 | 4 | Uniform re-pairing gives the same distribution as a uniformly labeled fixed bracket. The third seed reaches the last four if both higher seeds lie outside the other seven slots of its group. Probability $\binom{29}7/\binom{31}7=92/155$, so 247. | 1,880 → 1,480 |
| 3 | 5 | Each prediction is 14 plus an adjacent-pair sum. Since no pair can be selected twice, everyone must look the same way. The four given sums are $5,8,7,9$ in order along the circle. Writing the five involved dice as $a,5-a,3+a,4-a,5+a$, the bounds force $a=1$. The remaining die must be 5 so its two sums differ from all four known values. The product is 1440. | 2,050 → 1,720 |
| 4 | 6 | A uniformly chosen knight move has zero conditional mean and squared length 5. Expanding the squared distance therefore increases its expectation by 5 every turn. The answer is 10080. | 2,150 → 1,370 |
| 5 | 7 | For independent draws, after the $k$th first occurrence the chance of another first occurrence on the next draw is $(2016-k)/2016$. Summing over $k$ gives $2015/2$ and answer 4030. If a single uniformly chosen value is repeated forever, every draw has the same required marginal distribution, but there are zero adjacent first occurrences. Use self-check for both appearances. | 2,750 |
| 6 |  | The expected time $E(x)$ satisfies $E(x)=1+[E(x-1)+E(x+1)]/2$ and vanishes at 0 and 2016. The unique quadratic solution is $x(2016-x)$. At $x=1010$ this gives 1016060. | 2,350 → 1,600 |
| 7 |  | Use units of hours. Let $T$ be Emilia's offset and $U,V$ the two train offsets. For independent uniforms the expected wait is $1/6+\int_0^1 t(3/2-t)\,dt=7/12$ hours. Conditional on $U<T<V$, the remaining wait averages $1/4$ hour by symmetry of the weight $t(1-t)$. Thus the official result is $35\cdot15=525$. For a correlated schedule, alternate $U$ and $1-U$ across hours. The initial wait becomes $1/6+\int_0^1\int_0^t(2-u-t)\,du\,dt=2/3$ hour. The long-wait event has area $1/4$ and remaining-wait integral $1/12$, so the remaining expectation is $1/3$ hour. This gives $40\cdot20=800$ with the same per-hour uniform marginals. Use self-check. | 3,270 |
| 8 | 8 | Rewriting weights by successive positive differences gives the cumulative totals $(g,g+s,g+s+b)$. Each Ledecky total must be at least the corresponding Phelps total and one must be larger. There are $\binom{10}3=120$ possible rows. Enumerating the pairs gives 4950 weakly dominated pairs, also the MacMahon product for a $2\times3\times7$ box. Removing 120 ties leaves 4830. | 3,600 → 2,090 |
|  | 1 | Four ordered pairs differ by four and two differ by five. The probability is $6/36=1/6$, giving 7. | 950 → 880 |
|  | 2 | Under independent fair coin flips, the probability is $(\binom75+\binom76+\binom77)/2^7=29/128$. The requested sum is 157. | 1,070 → 930 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2016_GeometryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2016_GeometryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2016_GeometryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2016_GeometryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 2 | Let the smaller equilateral side length be $t$. The two centers lie on the angle bisector, at distances $2/\sqrt3$ and $t/\sqrt3$ from A, with radii $1/\sqrt3$ and $t/\sqrt3$. Internal tangency is impossible for $0<t\le1$, and external tangency gives $2-t=1+t$. Thus $t=1/2$ and the area is $\sqrt3/16$, yielding 19. | 1,720 → 1,350 |
| 2 | 3 | Use vertices $A=(0,0),B=(8,0),C=(8,8),D=(0,8)$. Equidistance gives $O=(3,4)$ and radius 5, so $X=(6,0)$. Intersect $O+t(3,-4)$ with $y=x/2$ to get $t=5/11$. Thus $OY=25/11$ and the answer is 36. | 1,880 → 1,390 |
| 3 | 4 | With slant height $\ell$, unroll the cone to a sector of angle $2\pi r/\ell$. The shorter arc from $P_1$ to $P_3$ passes $P_2$ symmetrically, and the chord midpoint is at radius $\ell\cos(2\pi r/(5\ell))$. Its prescribed radius $\ell/2$ gives $r/\ell=5/6$, hence $h^2/r^2=11/25$ and answer 36. | 2,200 → 1,610 |
| 4 |  | If the altitude to $BC$ is $h$, the centroid height is $h/3$. Equal areas force the inradius to be $h/3$. Since $r=2016h/(2s)$, the semiperimeter is 3024. Every side is strictly smaller than that, and $3023,2016,1009$ form a valid triangle. Answer 3023. | 2,300 → 1,260 |
| 5 | 6 | Put $A=(0,0),B=(63,0),C=(28,c)$. Projection of $BA$ onto $BC$ gives $45=63\cdot35/BC$, so $BC=49$ and $AC^2=1960$. The projection onto $AC$ gives $E=(9/10)C$. Hence $CP^2=CE^2+EP^2=CE^2+AP^2-AE^2=196$, yielding 14. | 2,520 → 1,740 |
| 6 | 7 | Scale to $B=(-1,0),C=(1,0),M=(0,0),A=(0,h)$. Write $P=(x,y)$, so $x^2+y^2=-2x$. The angle constraint gives $-2x-1=-\sqrt{(1-4x)/2}$, whose valid root is $x=(-3+\sqrt7)/4$. The circle with diameter $AC$ gives $hy=-3x$. Substituting into the squared distances yields $CP^2/AP^2=-(x+2)/x=11+4\sqrt7$. Thus the ratio is $2+\sqrt7$ and the answer is 9. | 2,900 → 2,070 |
| 7 | 8 | Put $X=(0,0),B=(-21,0),D=(d,0)$. The lengths to A give $A=(-15,8)$ after reflecting if needed. Write $C=-(c/17)A$ with $c=XC$. Power of X gives $17c=21d$. The horizontal line through A meets the circle again at $Y_x=d-6$ by symmetry about the perpendicular bisector of $BD$. Extending $DC$ to height 8 gives $E_x=d-15+17d/c=d-26/21$. Their difference is $100/21$, and the area equals $400/21$, giving 421. | 3,180 → 2,030 |
| 8 |  | Use $B=(0,0),C=(6,0),A=(9/4,5\sqrt7/4)$. The circle with diameter $AM$ and the circumcircle share A. Subtract their coordinate equations and take the other intersection $P=(45/22,27\sqrt7/22)$. The projections are $D=(21/8,9\sqrt7/8)$ and $E=(243/128,135\sqrt7/128)$. The two lines from P meet $BC$ at abscissas 9 and 1. The squared area is $(8\cdot5\sqrt7/8)^2=175$. | 3,600 → 2,370 |
|  | 1 | As drawn, the four smaller centers make a square. For their common radius $u$, the square side is $2u$ and its circumradius is $1-u$, so $2u=\sqrt2(1-u)$. Thus $u=\sqrt2-1$, and the radius of the central tangent circle is $1-2u=3-\sqrt8$. Answer 11. | 1,380 → 1,140 |
|  | 5 | Use the three segments joining opposite pairs. Equal cross distances between the endpoints of two such segments force those segments perpendicular, and their midpoint difference perpendicular to both. The three midpoint differences are then along three mutually perpendicular axes and sum to zero, so the midpoints coincide. If the half-lengths are $a,b,c$, their squared sums are $169,196,225$. Thus $a^2,b^2,c^2=99,70,126$. The volume is eight coordinate tetrahedra, or $4abc/3=168\sqrt{55}$. Answer 223. | 2,520 → 1,870 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2016_NumberTheoryA.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2016_NumberTheoryASol.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2016_NumberTheoryB.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2016_NumberTheoryBSol.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 1 | Since $2016=2^5\cdot3^2\cdot7$, the least correcting multiplier is $2\cdot3\cdot7^2=294$. | 1,100 → 820 |
| 2 | 3 | The second row grows by two, giving $d_{2,j}=2j-1$. The third grows by $4j-4$, giving $d_{3,j}=1+2j(j-1)$. At $j=2016$ the remainder is 481. | 1,620 → 1,120 |
| 3 | 5 | For odd $n>1$, $f(n)=n+2p$ where $p$ is its least prime divisor. Multiples of 3 and primes cannot qualify. If $p=5$, the three successive numbers form all residues modulo 3 until one hits zero. If $p=7$, qualification requires $f(n)$ to be divisible by 5 and not by 3, since otherwise the next increment is again 14 or a multiple of 3. The first qualifying multiple of seven is 161, with $f(161)=175$ and $f(175)=185$. Indeed $n=7m$ requires $m\equiv3\pmod5$ and excludes $m$ with prime factors below seven or with $m+2$ divisible by three. Below 161 the only composite cases with least prime at least 11 are 121 and 143, which lead to 165 by at most two steps. The printed definition is undefined at $n=1$. | 2,400 → 1,570 |
| 4 | 6 | The condition is $n^2\equiv n\pmod b$. Each prime power dividing b gives exactly the options 0 and 1 by coprimality of $n,n-1$. Hence at least ten solutions require four distinct primes. The first two bases are 210 and 330, giving 540. | 2,520 → 1,440 |
| 5 | 7 | For each $p^e\Vert k$, distribute exponent $i$ to one factor and $e-i$ to the other. The gcd/lcm ratio contributes $p^{-\lvert 2i-e\rvert }$. Summing and multiplying the five factors gives $13/882$, so 895. | 2,820 → 1,570 |
| 6 |  | The factor $2016-1=2015$ contributes $5,13,31$. Other primes have order 239 for base 2016, so are at least $2\cdot239+1=479$. The number 479 is prime and $2016\equiv100$ is a square modulo 479, hence $2016^{239}\equiv1\pmod{479}$. The sum is 528. | 3,180 → 1,810 |
| 7 | 8 | The interval is one full period of length $2017\cdot2016$, with both endpoints excluded or included contributing nothing. For an element of order $d$ in the nonzero residue group, $2016/d$ exponent classes work. Thus the count is $\sum_{d\mid2016}\varphi(d)\,2016/d$. A prime power $p^e$ contributes $p^e+e(p^e-p^{e-1})$, giving $112\cdot21\cdot13=30576$. | 3,360 → 2,200 |
| 8 |  | For $p^e\Vert n$ and $v=v_p(k)$, a saturated square with $2v\ge e$ gives $p^{\lfloor e/2\rfloor}$ roots. Otherwise the odd-prime count is $2p^v$. Hence admissible odd exponents obey $v_3\le4,v_5\le5,v_7\le5$. The three odd prime powers supply a combined factor $2^3$ if $v_5<5$ and $2^2$ if $v_5=5$. For $2^8$, the local root count has two-adic valuation $v_2+2$ when $v_2\le2$ and 4 for $v_2\ge3$, using four odd roots modulo $2^j$ for $j\ge3$ and two modulo 4. Thus the allowable $v_2$ range has eight or seven values in those cases. No other prime may divide k. Total $5\cdot6(5\cdot8+7)=1410$. | 3,800 → 2,590 |
|  | 2 | For $n=10a+b$, the ratio $n/(a+b)$ can only be the multiple of three $3,6,$ or $9$. The equation $(10-k)a=(k-1)b$ yields $27,54,81$ respectively. Their sum is 162. | 1,350 → 970 |
|  | 4 | Pairing divisors gives $P(n)=n^{\tau(n)/2}$. The desired exponent is odd exactly when $\tau(n)\equiv2\pmod4$. For $n=2^a3^b7^c\mid2016$, that means one of $a+1,b+1,c+1$ has valuation one, with the others odd. The three counts are 4, 3, and 6, totaling 13. | 1,850 → 1,240 |

**Verification.**

- Full repository gates passed.
- Short-answer tests and Chromium checks passed for the self-check cases and the errors noted beside the official links. Practice and Arena review display the notes beside the official PDF links.

---

## PUMaC problem audit, 2017 papers (2026-11-28)

- Independently review 64 indexed appearances across eight papers and eight solution PDFs. Revise 62 Elo estimates and match shared questions.
- Correct Number Theory A #7 to 112. The official parity count omits the cubic with a triple root.
- Accept both readings of the black-ball problem. Explain the conflicting geometry wording beside the official link and grade the printed configuration. Use self-check for the two appearances of the adjacency-gcd problem.
- Verify the covering-number minimum of 556 by certifying a prime witness for every smaller coefficient. The published method establishes existence through a specific covering system.

Codex PR #481. Shared Division A and B questions appear once, with both numbers.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/PUMaC2017_Algebra_A.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2017_Algebra_A_Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2017_Algebra_B.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2017_Algebra_B_Solutions.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Rewrite $a\diamond b=4+(a-4)(b-4)$. Since 4 appears in the fold, it absorbs all terms and the result is 4. | 1,350 → 950 |
| 2 | 4 | Write $z=\sqrt2 e^{i(\pi/12+2k\pi/3)}$. The product of the three cosines is $\cos(\pi/4)/4$, so the three real parts multiply to $1/2$. Answer 3. | 1,650 → 1,380 |
| 3 | 5 | Let the common logarithm be $t$. Then $8^t+27^t+125^t=3\cdot30^t$. The bases have geometric mean 30, so equality in AM–GM forces $t=0$. Thus $a=b=c=1/3$, and the only objective value is $13/3$, giving 16. | 1,850 → 1,360 |
| 4 | 6 | After division by $11^{n-1}$, positivity requires $a_1>\sum_{k=2}^n k/11^{k-1}$ for every finite $n$. The positive series converges to $21/100$, which exceeds each finite partial sum and is the minimum. Answer 121. | 1,980 → 1,490 |
| 5 | 7 | The cubic $g(x)=x^2(3-2x)$ obeys $g(1-x)=1-g(x)$. Each iterate preserves this property. Pairing the sums leaves 2018 ones, so the least bound is 2018. | 1,980 → 1,250 |
| 6 | 8 | The logarithmic derivative of $x^{1000}-1$ gives Kenneth's sum $-1000a^{999}/(a^{1000}-1)$ for $a\ne\pm1$. Ellen's sum is $-1000a$. Zero works, and nonzero solutions satisfy $a^{998}(a^2-1)=1$, which has one positive root above 1 and its negative. The exact count is 3. The organizers also accepted 2 for the reading that the stated surprise excludes zero. | 2,520 → 1,720 |
| 7 |  | The $k$th summand equals $2^k/(5^{2^k}-1)-2^{k+1}/(5^{2^{k+1}}-1)$. Telescoping gives $1/4$, so 5. | 2,600 → 1,580 |
| 8 |  | One block acts on its input $t$ as $(7t-6)/(5t-4)$. Its fixed points are 1 and $6/5$. The possible finite end types are $2,5/3,3/2,7/5$ before iterating full blocks. For all values above $6/5$ the map stays above $6/5$ and decreases the input, so all truncation types converge to $6/5$. Thus the fraction is $10085/6$, giving 10091. | 3,650 → 2,320 |
|  | 1 | At $x=1$, both sides and the requested expression are 1. For any other positive $x$, equality of exponents gives $x^{x^x}=x^3$ and hence $x^x=3$. Such $x$ exists above 1. The requested value is $3^3=27$. Both values were accepted. | 1,180 → 990 |
|  | 2 | Factor into $(x+3)^8(y+1)^8$. The product of the requested coefficients is $(8\cdot3)\binom86=672$. | 1,300 → 940 |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/PUMaC2017_Combo_A.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2017_Combo_A_Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2017_Combo_B.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2017_Combo_B_Solutions.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | For a fixed original turtle, surviving each reduction from $k$ to $k-1$ without selection has probability $(k-2)/k$. Telescoping over $k=3,\ldots,2017$ gives $2/(2017\cdot2016)$. At most one original turtle can remain untouched at the two-turtle stage, so multiply by 2017. Probability $1/1008$ gives 1009. | 1,880 → 1,450 |
| 2 | 4 | Each hundreds digit occurs 81 times. Each nonzero tens digit occurs 72 times, and each nonzero units digit occurs 73 times. Zero contributes nothing at either place. The sum is $45(8100+720+73)=400185$. | 1,850 → 1,290 |
| 3 | 5 | Under an observed uniform first draw, the posterior weight of a box with $k$ black balls is proportional to $k$. The second-ball probability is $\sum k(k-1)/(99\sum k)=2/3$, giving 5. If the first ball is deliberately selected from the black balls, the box is instead uniform over $k=1,\ldots,100$. That gives $(50.5-1)/99=1/2$ and answer 3. Accept both readings. | 1,950 → 1,460 |
| 4 | 6 | The extinction probability is the limit of iteration from zero of $F(p)=(1+p+p^2+p^3)/4$, hence the least nonnegative fixed point. The roots follow from $(p-1)(p^2+2p-1)=0$, so $p=\sqrt2-1$ and the requested floor is 24. | 2,300 → 1,730 |
| 5 | 7 | Fix any target order. The shortest adjacent-swap distance is the inversion count relative to that order. As all permutations are submitted, the sum of $2^{\mathrm{inv}}$ is independent of the target. Insert letters successively to get $1\cdot3\cdot7\cdot15\cdot31=9765$. | 2,450 → 1,660 |
| 6 | 8 | With $X\sim\operatorname{Bin}(n,3/20)$, integrate $(17/20+3t/20)^n$ from zero to one to get $E_n=[1-(17/20)^{n+1}]/[(n+1)3/20]$. At $n=13446$ the inverse is already above 2017. At the preceding index its numerator is 2016.9 and the exponentially small denominator correction is below 0.1 in the inverse. Monotonicity proves 13446 is first. | 2,900 → 1,840 |
| 7 |  | Treat each occupied square as a row–column edge. For every edge the endpoint degrees sum to 4. Each component is a three-edge star or a cycle, because the degree pair propagates. A star uses one more vertex than edge while a cycle uses equally many, and there are 16 edges but at most 16 vertices. Thus all components are cycles. For cycle half-length multiplicities $m_k$ with $k\ge2,\sum km_k=8$, the labeled count is $(8!)^2/\prod (2k)^{m_k}m_k!$. Evaluate the seven partitions of 8 with no ones to get remainder 840. | 3,180 → 2,330 |
| 8 |  | For a fixed length-four string, start a fair bettor at each bit who doubles their stake for each consecutive correct character from the target. At the first hit the surviving payouts sum to $\sum_{j\text{ a border}}2^j$, where the full string is a border. The expected wait equals this fixed payout by the fair-game identity, with finite expectation from disjoint four-bit blocks. For a uniform target each shorter border of length $j$ occurs with probability $2^{-j}$ because it specifies period $4-j$. Average to get $16+3=19$. | 3,450 → 2,190 |
|  | 1 | Of the $5!$ orders, one sixth have the required order of the three specified characters. Answer 20. | 950 → 850 |
|  | 2 | The rotations preserving the subdivided face form a group of order three. Each nonidentity rotation has one fixed central triangle and two three-cycles, yielding $2^3$ fixed colorings. Burnside gives $(2^7+2\cdot2^3)/3=48$. | 1,650 → 1,250 |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/PUMaC2017_Geo_A.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC2017_Geo_A_Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2017_Geo_B.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2017_Geo_B_Solutions.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | Thales gives $BD\perp AC$. Since $AB=BC$, $D$ is the midpoint of $AC$, so $AD=8$ and $BD=6$. The area is 24. | 1,410 → 1,030 |
| 2 | 4 | Let $a=AD$ and $b=AB$. The right angle gives $AC^2=b^2-a^2$, and the area is $a\cdot AC$. Thus $a^2(b^2-a^2)=51^2\cdot55$. So $a$ is one of $1,3,17,51$, and only $a=17$ gives a square $b^2=784$. The perimeter is 90. | 1,920 → 1,420 |
| 3 | 5 | Project orthogonally onto the base hexagon with coordinate $x$ directed toward C. The plane is $z=5(x+3)/9$. Its projection is the hexagon minus the triangle beyond $AE$, with area $54\sqrt3-9\sqrt3=45\sqrt3$. The tilt factor is $\sqrt{106}/9$. The area is $5\sqrt{318}$, giving 323. | 2,200 → 1,750 |
| 4 | 6 | Place $B=(0,0),C=(7,0)$. The interior point is $P=(33/14,15\sqrt3/14)$ from its distances to B and C. Both centers have abscissa $7/2$. Their ordinates are $7\sqrt3/6$ and $-7\sqrt3/6$ from equidistance. Their separation is $7\sqrt3/3$, giving 13. | 2,200 → 1,510 |
| 5 | 7 | Use $O=(0,0),H=(11,0),M=(0,5)$. In circumcenter coordinates $H=A+B+C$ and $B+C=2M$, so $A=(11,-10)$ and the circumradius squared is 221. Hence $BC=2\sqrt{221-25}=28$. | 2,450 → 1,590 |
| 6 | 8 | With $A=(0,0),B=(2,0),C=(0,4)$, the two circle equations give $E=(16/5,8/5)$. The parallel radius puts $M=(2/5,6/5)$. Intersecting the two secants with the first circle gives $K=(-12/5,4/5)$ and $Z=(12/5,36/5)$. The shoelace area of $ZEBK$ is 20. | 2,820 → 1,880 |
| 7 |  | Let $L=AB$. Comparing triangle areas along a projection through P gives $AP_1/P_1B=(PA/PB)(AC/BC)$ and $AP_2/P_2B=(PA/PB)(AD/BD)$. Their ratio is $35/(35+6L)$ by Ptolemy. With $AP_1=3,P_2B=4$, solve $12(35+6L)=35(L-3)(L-4)$ to get $L=317/35$. The relation is increasing, so $Q_1$ closer to B implies $Q_2B=2$. Substitution yields $P_1Q_1=106/47$, giving 153. | 3,360 → 2,240 |
| 8 |  | Use $B=(0,0),C=(5,0),A=(1/2,3\sqrt7/2)$, incenter $I=(3/2,\sqrt7/2)$, and circumcenter $O=(5/2,9\sqrt7/14)$. Find the intouch orthocenter as $H=D+E+F-2I$. The hint's midpoint is for the contact opposite the vertex whose sides are tangent. For the printed vertex B use $(E+H)/2$ then invert to get $X=(13/4,7\sqrt7/4)$. The tangent lines have slopes $\sqrt7/3$ and $3\sqrt7$, so their other circumcircle intersections are $(-1/2,\sqrt7/2)$ and $(5/2,-\sqrt7/2)$, giving 16. For the intended vertex A use $(D+H)/2$ then invert to get $X=(19/22,-7\sqrt7/22)$. The other intersections are $(5/2\pm\sqrt{33}/2,\sqrt7)$, giving 33. The organizers accepted 16 for the printed text. The app grades that configuration and explains the different result from the supplied hint. | 3,700 → 2,830 |
|  | 1 | The inner base has one fourth the length of $BC$ and lies one fourth of the original height above it. The trapezoid area relative to the original triangle is $(1+1/4)/4=5/16$. Answer 21. | 1,300 → 900 |
|  | 2 | The symmetry diagonal is a diameter of length 120. The perpendicular chord through $P$ has length $2\sqrt{3600-OP^2}$. The largest possible integral offset is 59, giving area $120\sqrt{119}$ and answer 239. | 1,650 → 1,210 |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/PUMaC2017_NT_A.pdf) · [A solutions](https://pumac.princeton.edu/s/PUMaC_2017_NT_A_SolRevised.pdf) · [Division B paper](https://pumac.princeton.edu/s/PUMaC2017_NT_B.pdf) · [B solutions](https://pumac.princeton.edu/s/PUMaC2017_NT_B_Solutions.pdf)

| A # | B # | Independent result and disposition | Elo |
|---:|---:|---|---:|
| 1 | 3 | The count of values at least $t$ is initially at most $2018-t$ for $1\le t\le2018$. A merge can increase the count only if at least two of the used values are exactly $t-1$. The bound at $t-1$ then implies the count at $t$ was below its bound. Thus no value exceeds 2017. Reserve 2016 and 2017 until the last merge to attain 2017. No merge can produce 1 or 2 because there is at most one 1, so the minimum final value is at least 3. Reserve 1 and 2 to attain 3. Difference 2014. | 1,980 → 1,560 |
| 2 | 4 | The literal condition at $m=n$ forces all $a_n=1$, which contradicts adjacency. With distinct indices, $a_2$ needs two distinct prime factors because $a_1$ and $a_3$ are coprime. The four smallest are $6,10,12,14$. Each is realizable by assigning a different prime to each adjacent pair, with extra factors in $a_2$ confined to its two primes. The intended sum is 42. Use self-check. | 2,050 |
| 3 | 5 | The bigness is $(a+2)(b+2)(c+2)-8$. With ordered factors at least 3, the attainable products up to 64 are $27,36,45,48,54,60,63,64$. The first consecutive pair is 63 and 64, so the requested bigness is 55. | 1,950 → 1,260 |
| 4 | 6 | For each modulus $m$, choose two base-$b$ numbers with $m$ digits equal to one, differing only in whether one of them is at place zero or one. Their difference is $b-1$, so $b\equiv1\pmod m$ is necessary. It is also sufficient by substituting $b\equiv1$ in the digit expansion. Hence $b_n=1+\operatorname{lcm}(1,\ldots,n)$. The lcm ratio is $2\cdot3\cdot29\cdot31=5394$ and the added ones change its value by less than $1/2$. The rounded answer stays 5394. | 2,750 → 1,570 |
| 5 | 7 | Factor $p(x)=(x^2-16)(x^2+10)$. For $3\nmid n$, the least odd prime is 3. For multiples of 3, the least is 5 unless $n\equiv\pm2\pmod5$. Over residues mod 7, either $(n-30)^2$ or $(n+30)^2$ belongs to $\{2,4\}$, so the remaining cases have least prime 7. There are 1345, 403, and 269 terms, respectively, including the stated zero convention. The weighted sum is 7933. | 2,900 → 1,730 |
| 6 | 8 | For $N=556$, odd exponents are covered by 3, exponents 2 modulo 4 by 5, exponents 4 modulo 12 by 7, and exponents 8 modulo 12 by 13. Each indicated divisor is proper. The official construction proves existence but its choice of primes does not exclude other mechanisms for smaller coefficients. The deterministic primality checks below exhibit a nonmultiple-of-12 prime exponent for every $N<556$, proving minimality. | 3,500 → 3,650 |
| 7 |  | Pairs $(x,y)$ with $y\ne0$ cancel in pairs for parity, leaving the number of distinct roots of $x^3+ax+b$. There are $17^2$ root incidences and $\binom{17}2=136$ two-root incidences since any prescribed pair determines $a,b$. There are $(17^2-3\cdot17+2)/6=40$ distinct triples summing to zero. These imply 16 cubics with two roots, 137 with one, and 96 with none. The requested count is $96+16=112$. The omitted cubic in the published one-root count is $x^3$. | 3,550 → 1,990 |
| 8 |  | Use $\gcd(k,400)=\sum_{d\mid400,\ d\mid k}\varphi(d)$. There are at least $\lfloor100/d\rfloor$ multiples of every d in a 100-term window. Their weighted sum is 680. For $M=1749$, the window $1649,\ldots,1748$ attains all these lower bounds, giving 680. | 3,360 → 1,730 |
|  | 1 | The smallest number with a prescribed digit sum has the fewest possible digits and then packs the largest digits at the right. The first twenty terms are 1 through 9, then $19,29,\ldots,99$, then 199 and 299. Sum 1074. | 1,180 → 970 |
|  | 2 | Write the number with $m$ repeated digits as $mR_m$ with $R_m=(10^m-1)/9$. Since $\gcd(R_m,R_n)=R_{\gcd(m,n)}$, if $m\nmid n$ then $R_m/R_{\gcd(m,n)}>9\ge n$, so divisibility is impossible. If $m\mid n$ both factors divide. Count $8+3+2+1=14$ pairs. | 1,540 → 1,310 |

### Covering-number minimality check

For a candidate $v=1+N2^n$ with $2^n>N$, a congruence $a^{(v-1)/2}\equiv-1\pmod v$ proves primality. For each prime factor $p$ of $v$, the order of $a$ modulo $p$ must contain a factor of $2^n$, so $p\ge2^n+1>\sqrt v$. A composite $v$ cannot have that property. The search uses trial division for smaller candidates. The longer witness $N=346,n=23312$ was identified from the exponent table for $173\cdot2^k+1$ and then certified by the same congruence. [OEIS exponent table](https://oeis.org/A032463/b032463.txt)

```python
from math import isqrt

large_exponents = {
    47: 583, 94: 582, 136: 344, 188: 581, 241: 5528, 257: 279,
    346: 23312, 367: 306, 376: 580, 383: 6393, 451: 6740, 514: 278,
}

def certifies_prime(coefficient, exponent):
    candidate = (coefficient << exponent) + 1
    if exponent < 10:
        return all(candidate % d for d in range(2, isqrt(candidate) + 1))
    assert (1 << exponent) > coefficient
    return any(pow(a, (candidate - 1) // 2, candidate) == candidate - 1
               for a in range(2, 100))

for coefficient in range(1, 556):
    if coefficient in large_exponents:
        exponent = large_exponents[coefficient]
        candidate = (coefficient << exponent) + 1
        assert exponent % 12 and (1 << exponent) > coefficient
        assert pow(3, (candidate - 1) // 2, candidate) == candidate - 1
    else:
        assert any(exponent % 12 and certifies_prime(coefficient, exponent)
                   for exponent in range(1, 67)), coefficient
print("Verified a prime witness for each of the 555 smaller coefficients.")
```

**Verification.**

- Full repository gates and short-answer tests passed.
- Chromium verified the corrected key, alternatives, self-check, and grading notes beside the official PDFs.
- Deterministic certificates rule out all 555 smaller coefficients.


## PUMaC problem audit, 2018 papers (2026-11-28)

- Independently solve the 64 indexed appearances and check them against eight original papers and eight official solution PDFs.
- Accept 75 and 225 for Geometry B #5. The official booklet acknowledges the endpoint interpretation. Use self-check for Combinatorics A #3 and B #5 because the printed walk omits the move distribution.
- Adjust two 2018 ratings with specific cross-contest comparisons and raise five older PUMaC ratings that were cut too far.
- Check the formula cards against each of the 64 appearances. Add missing cards for substantive steps and keep matched appearances in sync.

Codex PR #484. Shared Division A and B questions appear once, with both numbers.

### Difficulty calibration

Read a problem's prerequisites, hardest discovery step, and remaining execution against worked problems around its candidate range. Use nearby ratings from more than one contest when possible. Solve counts compare the relative ordering of tasks attempted by a similar cohort.

| Problem | Elo | App comparisons and placement |
|---|---:|---|
| 2015 PUMaC B Combinatorics #8 | 1,930 → 2,710 | 2025 AIME II #3 (2,440) reduces the internal edge colors to a four-cycle, then sums $2+12\cdot4+2\cdot16=82$. The kings problem also uses blocks, then has to derive monotone offsets and correct for diagonal collisions by inclusion–exclusion ($4096-512+16=3600$). 2023 AIME II #10 (2,920) adds global residue totals to local row transitions. There are 180 admissible residue grids and $180(4!)^3$ assignments, with 144 divisors. |
| 2016 PUMaC A Algebra #8 | 2,240 → 2,850 | Swapping the two geometric sums in 2008 HMMT February Algebra #7 (2,600) yields $\sum k/4^k=4/9$. PUMaC adds reciprocal subtraction and a unique $2^a3^b(6k\pm1)$ representation. 2026 AIME II #9 (2,920) likewise extracts divisor frequencies from a geometric expansion, then bounds the contribution of later digits to certify 669. PUMaC A had 6 of 190 correct. |
| 2016 PUMaC A/B Combinatorics #8 | 2,090 → 2,890 | 2012 AIME II #3 (2,070) counts gender-balanced committees by just two department-size cases. This medal problem requires translating universal weight inequalities into cumulative dominance and counting nested triples. It fits near 2009 HMMT February Combinatorics #9 (3,000), which splits the grid into nested order ideals for the $7^2$ and $41$ factors of 2009, giving $(175-39)\cdot18=2448$. It also fits near the two degree-pattern counts in 2017 AIME II #9 (2,990), yielding $4/9$ for the card-removal probability. Neither PUMaC division recorded a correct answer (0 of 154 A, 0 of 111 B). |
| 2017 PUMaC A Number Theory #8 | 1,730 → 2,630 | 2022 SMT Discrete #7 (2,700) uses the totient sum to turn two divisor draws into independent prime-retention factors, giving $256/5929$. PUMaC applies the same identity to floor bounds and must exhibit a window attaining all of them. 2018 CMIMC Number Theory #9 (3,000) uses the totient identity inside two Lambert series to evaluate $65/288$, adding series manipulation. PUMaC recorded 14 of 176 correct. |
| 2018 PUMaC A Algebra #7 | 3,270 → 3,060 | 2019 HMMT February Algebra and Number Theory #8 (2,950) takes a square-root generating series for each prime in a divisor convolution and reads off two central binomial coefficients. PUMaC couples the square-root series with a two-adic denominator calculation, so it belongs just above. It had 10 of 208 correct. |
| 2018 PUMaC A Combinatorics #8 | 3,650 → 3,370 | The high-dimensional structure and discovery step fit 2019 HMMT February Algebra and Number Theory #9 (3,330), where the Boolean characters diagonalize the hypercube and themselves attain every possible eigenvalue. PUMaC requires finding the analogous structural description by maximizing a linear functional, then computing the face dimension and counting ordered partitions. 2020 HMMT February Combinatorics #10 (3,530) adds a boundary recurrence to a stopped random walk and identifies the bounded correction to $|x|$. PUMaC recorded 1 of 168 correct. |

The original 2018 estimates agreed more closely with the within-division ordering of official solve shares than the broad preliminary reductions did. The draft rating for the permutahedron was 2,290; the comparison above puts it among the high-dimensional problems around 3,300. The 62 other appearances retain their prior Elo. In the retrospective check, the 2016 and 2017 divisions also had stronger solve-share rank agreement before the audit changes. The solve counts are a cross-check, because contestants, subject choices and time spent differ. [2016 A](https://pumac.princeton.edu/results/2016/IndividualsA.html) · [2016 B](https://pumac.princeton.edu/results/2016/IndividualsB.html) · [2017 A](https://pumac.princeton.edu/results/2017/IndividualsA.html) · [2018 A](https://pumac.princeton.edu/results/2018/IndividualsA.html) · [2018 B](https://pumac.princeton.edu/results/2018/IndividualsB.html)

One large BMT cut holds up under re-solving. In 2015 BMT Analysis #9 (2,600 → 1,250), the printed normalization is $n^{-3}$, there are fewer than $n$ radicals, and each is at most $n$. The squeeze between $0$ and $1/n$ avoids the Riemann-sum technique used for the official PDF's different normalization. The broader comparison of older BMT and PUMaC rating changes is ongoing.

### Multiple main cards

A problem's `main` field accepts either a card ID or a list of distinct IDs from that problem's tags. The catalog normalizes both forms, and each main card gets full weight in study recommendations; supporting cards on such problems still count at up to half weight, and problems without a recorded main card use the existing topic and citation weighting. 2018 PUMaC Algebra A #7 marks Generating Functions and Legendre's Formula as its main cards (coefficient extraction and a two-adic valuation); Geometry B #2 marks the Pythagorean Theorem (the axial cross-section gives the cone height). The permutahedron problem's characterization of faces by a maximizing linear functional has no card; a card on exposed faces of convex hulls can be considered once a second problem uses the technique.

### Algebra

[Division A paper](https://pumac.princeton.edu/s/Algebra-A-Test.pdf) · [A solutions](https://pumac.princeton.edu/s/Algebra-A-Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/Algebra-B-Test.pdf) · [B solutions](https://pumac.princeton.edu/s/Algebra-B-Solutions.pdf)

| A # | B # | Independent result and disposition | Elo | Added formula tags |
|---:|---:|---|---:|---|
| 1 | 3 | Each term is $10^{-k}+10^{-2k}$. The total $1/9+1/99=4/33$ gives 37. | 1,350 |  |
| 2 | 4 | Multiplying by $n^2$ and differencing yields $a_n=(2n-1)/n^2$. This decreases for positive integers. Checking $4035$ and $4036$ yields 4036. | 1,680 | `finite-differences` |
| 3 | 5 | Starting from $a,b$, the next terms are $(1+b)/a,(1+a+b)/(ab),(1+a)/b,a,b$, so the period is five. The desired third term forces $a,b>1000$ and $(a-1000)(b-1000)=1001000=2^35^3\cdot7\cdot11\cdot13$. There are 128 ordered divisor pairs. | 2,050 |  |
| 4 | 6 | For $u=a+c,v=b+d$, we have $u+v=17,uv=46$. The minimum square sum is $(u^2+v^2)/2=197/2$, attained by equal entries within each pair. Answer 199. | 1,880 |  |
| 5 | 7 | Twice the sum is $(\sum\epsilon_i2^i)^2-\sum4^i$. The signed sum is odd and can be one by taking 512 against the other terms. Then the minimum is $(1-349525)/2=-174762$. | 2,200 | `square-of-sum` |
| 6 | 8 | The condition is $b(a+c)=ac-1$. Set $A=\arctan a,C=\arctan c$, giving $1/(b^2+1)=\sin^2(A+C)$. The two weight-four terms sum to $4+4\sin C\sin(2A+C)$. Thus the objective is at most $11+4s-7s^2$ for $s=\lvert\sin C\rvert$, with maximum $81/7$ at $s=2/7$. Choose $C>0,A=(\pi/2-C)/2$ and $b=-a$ to attain it. Answer 88. | 2,680 | `angle-addition`, `double-angle`, `completing-the-square` |
| 7 |  | For $A(x)=\sum a_nx^n$, the convolution gives $x(1+x)A(x)^2=x(1+x)/(1-x)^3$. Hence $a_n=(2n+1)\binom{2n}n/4^n$. The central binomial valuation is the binary digit sum, seven at 2018. The denominator exponent is $4036-7=4029$. | 3,270 → 3,060 | `coefficient-extraction` |
| 8 |  | For $t=\cos(\pi n/24)$ the ratio in the sum is $F(t)-(-1)^nF(-t)$ with $F(t)=(2+t)/(5+4t)$. Its Fourier expansion is $F(\cos\theta)=\tfrac12\sum_{k\ge0}(-1/2)^k\cos k\theta$. In the resulting absolutely convergent double sum the terms $n,k\ge1$ cancel on swapping $n,k$. The $k=0$ terms give $2^{-7}\sum_{n\ge1}2^{-n}(1-(-1)^n)=1/96$. Answer 97. | 3,500 | `symmetrizing-a-sum` |
|  | 1 | The equation gives $\lvert x-25\rvert=49$. The two solutions sum to 50. | 1,120 |  |
|  | 2 | The sum telescopes to $(1/2-1/(n+3))/3$. Equating it to $25/154$ gives $n+3=77$, so 74. | 1,240 | `partial-fractions` |

### Combinatorics

[Division A paper](https://pumac.princeton.edu/s/Combinatorics-A-Test.pdf) · [A solutions](https://pumac.princeton.edu/s/Combinatorics-A-Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/Combinatorics-B-Test.pdf) · [B solutions](https://pumac.princeton.edu/s/Combinatorics-B-Solutions.pdf)

| A # | B # | Independent result and disposition | Elo | Added formula tags |
|---:|---:|---|---:|---|
| 1 | 2 | Track endings of runs of lengths one and two. From $(5,0)$, update $(u,v)$ to $(4(u+v),u)$ four times, obtaining $(2320,480)$. Total 2800. | 1,520 | `recursive-counting` |
| 2 | 3 | At even times the lead is $-2,0,2$. After one pair the count vector is $(1,2,1)$, which each additional pair multiplies by three. After six pairs the zero count is $2\cdot3^5=486$. | 1,720 |  |
| 3 | 5 | A shortest path on the six-neighbor lattice uses only directions in one adjacent pair. Each of six pairs contributes $2^{2018}$ words and the six constant words are double-counted. Uniform independent moves give $(2^{2018}-1)/6^{2017}$ and answer 4044. The statement gives no probability law, so use self-check. | 2,200 | `wlog-symmetry` |
| 4 | 6 | Modulo 512 the sum is uniform, giving expected count $9/2$ in the lower bits. The carry probability is $511/1024$. Thus the mean is $5119/1024$, giving 6143. | 2,400 | `indicator-variables`, `modular-basics` |
| 5 | 7 | The identity, a transposition, and a 3-cycle have 8, 6, and 4 region cycles. The counts of surjective three-colorings on them are $5796,540,36$. Burnside gives $(5796+3\cdot540+2\cdot36)/6=1248$. | 2,680 |  |
| 6 |  | Use coordinates $(x,z)=(x,6-y)$ off the desired path. The six disjoint paths from $(1,k)$ through $(k,k)$ to $(k,1)$ require one block each. Let $s_k=x-z$ on its blocked point, so $\lvert s_k\rvert\le k-1$. An edge between adjacent shells cannot run from before one block to after the other. Horizontal edges force $s_{k+1}\ge s_k$ if $s_k>0$, and vertical edges force $s_{k+1}\le s_k$ if $s_k<0$. These conditions suffice since each unblocked shell prefix is reachable and each suffix has access to an exit. Nonnegative weakly increasing sequences bounded by $k-1$ are counted by Catalan number $C_6=132$, and reflection gives the nonpositive sequences. Subtract the shared all-zero case to get 263. | 3,360 | `bound-and-construct`, `grid-paths` |
| 7 | 8 | Use complex step direction $i^{n-1}$ and expand the length as $\sum_{k\ge0}[3^k\mid n]$. Each inner sum is $\sum_{j=1}^{\lfloor N/3^k\rfloor}i^{3^kj-1}$. Full four-term blocks cancel. Computing the residues from the eight exponent positions gives displacement $500+496i$, whose squared length is 496016. | 3,080 | `roots-of-unity`, `geometric-series` |
| 8 |  | A maximizing linear functional partitions coordinates into ordered blocks of tied coefficients. Each block receives consecutive values by rearrangement and contributes its size minus one to the dimension. Two-dimensional faces therefore correspond to three ordered blocks, of which there are $3!S(5,3)=150$. | 3,650 → 3,370 | `stirling-bell` |
|  | 1 | A prime product has exactly one prime die and three ones. Probability $4\cdot3/6^4=1/108$ gives 109. | 1,100 |  |
|  | 4 | For each prime, the ten exponents are nondecreasing between zero and 2018, giving $\binom{2028}{10}\equiv11\pmod{2017}$. The two choices are independent, so the remainder is 121. | 2,020 | `exponent-tracking`, `lucas-theorem` |

### Geometry

[Division A paper](https://pumac.princeton.edu/s/Geometry-A-Test.pdf) · [A solutions](https://pumac.princeton.edu/s/Geometry-A-Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/GeoBTest.pdf) · [B solutions](https://pumac.princeton.edu/s/Geometry-B-Solutions.pdf)

| A # | B # | Independent result and disposition | Elo | Added formula tags |
|---:|---:|---|---:|---|
| 1 | 1 | Relative to a quarter disk, moving the vertical boundary one mile west adds a strip. Moving the horizontal boundary one mile north removes a congruent strip and one unit square. Area $25\pi/4-1$ gives 30. | 1,410 | `wlog-symmetry` |
| 2 | 3 | Write $AC=x$. The area condition gives $x^2+900=240x$. Since $ABD$ is right at B, $x\cdot CD=900$. Thus the diameter is $x+900/x=240$ and the radius is 120. | 1,850 | `thales-theorem`, `triangle-similarity` |
| 3 | 4 | Internal and external bisectors are perpendicular at B, so B is on the diameter circle. The projections of I and the A-excenter onto AB have distances $s-19$ and $s$ from A. Thus $BD=2s-19-34=19/3$, giving 22. | 2,020 | `thales-theorem`, `reflect-across-the-line` |
| 4 | 6 | Use $A=(0,0),C=(12,0),B=(0,4\sqrt3)$. The circle gives $D=(6,6\sqrt3)$ and $H=(6,-2\sqrt3)$. The line $EF$ is $y=\sqrt3(6-x)$, meeting the lower arc at $x=(9+3\sqrt5)/2$. Thus the area is $(3/2)(\sqrt{15}-\sqrt3)$. Independence of distinct squarefree radicals forces the same common multiplier inside both radicals, so the minimum is 23. | 2,520 | `cyclic-equal-angles`, `trig-area`, `quadratic-formula` |
| 5 | 7 | For side $a$, $1/AD=(1/R)(1-R\cos A/h_a)$ because O has height $R\cos A$ and distance R from A. Sum cyclically and use $\sum a\cos A=4R\sin A\sin B\sin C=2\Delta/R$, so the reciprocal sum is $2/R$. Heron gives $\Delta=30\sqrt2$ and hence $2/R=8\sqrt2/33$. Answer 43. | 2,350 | `cevian-area-ratio`, `trig-area-circumradius` |
| 6 |  | Put $A=(0,0),M=(u,0),T=(u-t,t)$ by reflecting if needed, with $2t^2=TM^2$. The circumcenter is $(u/2,t-u/2)$. The line from it to T meets $AM$ at $K_x=2R^2/u$. Since K is the inner center and lies between O and T, its radius is $2Rt/u$. It also equals $K_x\sin22.5^\circ$, so $R=t/\sin22.5^\circ=10$. Then $BC=2R\sin45^\circ=10\sqrt2$, giving 12. | 3,080 | `thales-theorem`, `cyclic-equal-angles`, `special-right-triangles` |
| 7 | 8 | Use $B=(0,0),C=(28,0),D=(0,21),A=(-28,21)$. The bisector direction is $(3,-1)$, so reflecting $AC$ gives direction $(41,-12)$. The second line has direction $(3,4)$. Intersect to get $P=(63/8,21/2)$, hence $PD=105/8$ and 113. | 2,820 | `tangent-facts`, `special-right-triangles`, `reflect-across-the-line` |
| 8 |  | Normalize $SR=1$, set $t=SE>1$, and use half-angle cosine $c$ and sine $s$. Then $SB=t^2$. On the bisector axis, $A_x=2tc/(t+1)$ by the angle-bisector theorem and $I_x=2c(t^2-1)/D$, where $D=(t+1)^2-4c^2$, by the tangent at R. Put $L=(t+1)^2-4tc^2$. Squared distances give $EA=t\sqrt L/(t+1)$ and $EI=(t+1)\sqrt L\,AB/(tD)$, while $A_x-I_x=2cL/((t+1)D)$. The sine of $AEI$ from the coordinate determinant is then $A_xs/AB$, equal to the sine of $ABS$. The sine laws for the two circumcircles give $IA=(10/14)SA=90/7$, so 97. | 3,450 | `tangent-chord-angle`, `power-of-a-point` |
|  | 2 | In the central section, the base plane is $3\sqrt3$ from the center. The larger cone height is $6+3\sqrt3$ and the volume is $\pi(18+9\sqrt3)$. Answer 30. | 1,490 | `pythagorean-theorem` |
|  | 5 | Take $A=(0,0),B=(30,0),D=(0,60)$. Subtracting the circle equations gives $E=(30,15)$. Write $F=(f,0)$. The distance from $(0,30)$ to line $EF$ equals 30 precisely for $f=10$ or 30. The first has tangency on the segment and area 75. The second has $F=B$ and tangency beyond E on the line, with area 225. The official PDF acknowledges the endpoint interpretation. | 1,950 | `circle-equation`, `point-line-distance`, `tangent-facts` |

### Number Theory

[Division A paper](https://pumac.princeton.edu/s/Number-Theory-A-Test.pdf) · [A solutions](https://pumac.princeton.edu/s/Number-Theory-A-Solutions.pdf) · [Division B paper](https://pumac.princeton.edu/s/Number-Theory-B-Test.pdf) · [B solutions](https://pumac.princeton.edu/s/Number-Theory-B-Solutions.pdf)

| A # | B # | Independent result and disposition | Elo | Added formula tags |
|---:|---:|---|---:|---|
| 1 | 2 | Modulo 13, $25=-1$ and 9 has order three. Thus the valid exponents are 3 modulo 6. There are 336 below 2018. | 1,120 |  |
| 2 | 3 | On $[2^k,2^{k+1})$ the maximum number of prime factors is $k$. Its only achievers are $2^k$ and $3\cdot2^{k-1}$ until the next power of two. The block sums through 100 are $1,3,6,12,24,48,42$, giving 136. | 1,720 | `bounding-diophantine` |
| 3 | 5 | Each base-four digit gives two binary bits. A digit 2 or 3 would make the binary count exceed the base-four count, so only 0 and 1 are allowed. The largest candidate is $(111111)_4=1365$. It has six ones and passes all higher bases by digit length. In base three it is not the unique seven-one number 1093. Thus 1365. | 2,200 |  |
| 4 | 6 | At each prime the exponent in a must be between those in b and c, inclusive. For $k$ available exponents the fraction is $1/3+1/k-1/(3k^2)>1/3$ by counting the triples. Fewer than seven primes cannot suffice since $3^6<2018$. Seven suffice with large exponents since $3^7>2018$. The smallest sum is $2+3+5+7+11+13+17=58$. | 2,680 |  |
| 5 |  | The product is 3 modulo 8. Modulo 125 there is a period of 100. Pair indices 50 apart to get $25-4^i$ for $1\le i\le50$. The factors $1-25/4^i$ multiply to one modulo 125, since the sum of the $4^{-i}$ vanishes modulo 5. The remaining product is $4^{1275}=-1\pmod{125}$. Nineteen periods and three factors give residue $-7\cdot9\cdot13=56\pmod{125}$. CRT gives 931. | 2,750 | `multiplicative-order`, `modular-inverse`, `binomial-theorem` |
| 6 | 7 | Write $n^4-n^2+1=(1+n^6)/(1+n^2)$ except at the two roots of $n^2=-1$, where it equals 3. The cube map permutes the remaining square residues and the product of the ratios is one, so the first product is 9. Wilson gives $\prod_{n=2}^{99}(n-1)=-1/2=\prod_{n=2}^{99}(n+1)$. The other product is $1/16$, giving $9/16\equiv70\pmod{101}$. | 2,820 | `useful-factorizations`, `primitive-roots` |
| 7 | 8 | Normalize by G. Equal pairwise lcms force each nonzero prime exponent to appear with pattern $(0,e,e)$. If $x,y,z$ are the pairwise gcds of the normalized terms, they are pairwise coprime and those terms are $yz,xz,xy$. They sum by gcds to 16. Each reciprocal condition forces $G$ divisible by $(16-z)/\gcd(16,z)$ and the cyclic analogues. The sorted coprime triples are $(1,2,13),(1,4,11),(1,7,8),(2,3,11),(2,5,9),(3,5,8),(4,5,7)$, with required lcms $105,15,45,455,77,143,99$. The minimum is 15. | 3,270 | `lcm-common-multiples` |
| 8 |  | Let $m=p-1$ and write $x=g^k$. Then $f(x)=\sum_{d\mid\gcd(k,m)}d\varphi(m/d)$ by solving exponent congruences. A squared prime factor of m gives a pair in ratio two by toggling the local exponent from 0 to 1 below saturation. Thus m is squarefree, with local values $q-1,2q-1$. For $m<330$, at most three prime factors give a maximum below $6m<2018$. The only even squarefree m below 330 with at least four factors is 210, whose maximum is 1755. At $p=331$ the maximum is 2835. Local ratios are $3,5/2,9/4,21/10$. In any product of signed ratios equaling 2, comparing factors of 7 and then 5 removes the last and second ratios. The other two have even two-adic valuation, so no such pair exists. Answer 331. | 3,550 | `multiplicative-functions`, `modular-basics` |
|  | 1 | Factor $8001=3^2\cdot7\cdot127$. The largest prime is 127. | 900 | `divisibility-rules` |
|  | 4 | The two-digit block rule holds exactly when $b^2\equiv-1\pmod{17}$, by applying it to $1+b^2$ for necessity. Thus $b\equiv\pm4$, and the five bases $4,13,21,30,38$ sum to 106. | 1,680 | `divisibility-rules`, `modular-basics` |

### Verification

- Repository gates, short-answer and difficulty tests, and the independent G2.2 verifier passed.
- Chromium verified eleven Practice cases, including equivalent correct HMMT answers and rejection of the old value, and confirmed that the HMMT and PUMaC notes sit immediately to the right of the official links in Practice and Arena.

## HMMT February 2026 answer-key corrections (2026-11-28)

Two keys from the original 2026 short-answer import (commit 62801213) were wrong; both now match the official solutions, and the review note beside each source link explains the former app error (Codex PR #484).

- **Geometry #4.** The answer box and the final derivation both give $7\sqrt3/3$; the app stored $7/(3\sqrt3)$, one third of it. Independently, $TA=TX=TY$ puts $A$, $X$, $Y$ on a circle centered at $T$ and $AB$ is tangent, so the power of $B$ gives $AB^2=4\cdot9=36$; with $A=(0,0)$, $B=(6,0)$, $C=(0,6\sqrt3)$, $X=(4,2\sqrt3)$ and $T=(0,t)$, $TX^2=TA^2$ gives $t=7/\sqrt3$ on segment $AC$. The key accepts both equivalent forms. This resolves the question the new G2.2 raised (QUESTIONS.md). [Official solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2026/feb/geo/solutions.pdf)
- **Combinatorics #6.** The answer box and worked solution give $(4-\pi)/2=2-\pi/2$; the app stored $(4-\pi)/\pi$. Independently, discounting the day-$i$ payment by $2^{-i}$, the certain payments sum to $2$ and the coin bits give a uniform bonus on $[0,2]$, so the probability of clearing the debt is the fraction of that interval above $\pi-2$. [Official solutions](https://hmmt-archive.s3.amazonaws.com/tournaments/2026/feb/comb/solutions.pdf)
- All 30 boxed answers of the 2026 February individual papers were rechecked against the app; these were the only two mismatches.

**Importing answer keys.** Check the rendered formula and the final line of the derivation for extracted radicals, stacked fractions and exponents. Check an equivalent form or the numerical magnitude independently, and when a key is corrected, add a grading test for the correct form and for the plausible mistranscription. Parsing only confirms that an expression can be evaluated; the source check confirms which expression belongs in the key.


## Radical keys garbled in transcription (2026-12-22)

While choosing problems for A1.4, Claude found that the key of 2022 SMT Algebra 1 had been read as $\sqrt{1262}$ from a PDF text in which the radical sign of $126\sqrt2$ stands on the line above. The 2016 MBMT, 2019 BmMT and 2020 Lehigh keys corrected earlier had the same cause. So every key with a bare radical was checked, and the 195 radical answers in the official BMT, BmMT, MBMT and SMT solution PDFs the app links were extracted again and compared with the app's keys. Twelve keys were wrong. Each was worked out again and agrees with the official answer. Each has a grading note and a short solution.

| Problem | Old key | Correct key |
|---|---|---|
| 2022 SMT Algebra #1 | √1262 | 126√2 |
| 2016 MBMT Upper Geometry #3 | √1445 | 144√5 |
| 2022 BmMT Individual #7 | √33 | 3√3 |
| 2018 BmMT Individual #18 | √215 | 21√5 |
| 2016 MBMT Lower Geometry #8 | √123 | 12√3 |
| 2024 BmMT Individual #13 | √142 | 14√2 |
| 2011 SMT Geometry #5 | √102 | 10√2 |
| 2019 BmMT Individual #8 | √82 | 8√2 |
| 2019 SMT Geometry #9 | √122 | 12√2 |
| 2022 SMT General #21 | √222 | 22√2 |
| 2012 SMT General #12 | −2112√3 | 21 − 12√3 |
| 2020 SMT General #19 | −74√3 | 7 − 4√3 |

The other radical, $\pi$ and long integer keys of these contests were read against their statements, and none looked wrong. Lost minus signs or fraction bars in keys without a radical were not searched for. Ratings and cards are unchanged. The Mark your mistake follow-up was written only for 2022 SMT Algebra 1, the one a book uses.

## Two statements repaired for A1.9 (2026-12-23)

Found by recomputing the keys while choosing problems for A1.9. Both keys were right, and the statements were wrong.

| Problem | Repair | Evidence |
|---|---|---|
| 2002 Fermat #21 | The whole product stands under a square root. Without it the answer would be $4$, not $40$ | The official solution squares the equation: the product is $81$, so $n=40$, (C) |
| 2004 Columbus #8 | The choices are $1$, $4$, $-1$, $\frac37$, $\frac67$. The posted paper has an empty (A) and prints each value one label too late | The official solution gets $\frac37$ and marks (D). A grading note explains it |

Ratings and cards are unchanged. Neither problem gets a Mark your mistake follow-up.

## One answer-list letter corrected for C1.2 (2026-12-23)

Found by recomputing the keys while writing C1.2.

| Problem | Correction | Evidence |
|---|---|---|
| 2016 Utah Junior #29 | Key C $\to$ D, with a grading note | A convex polygon with 200 sides has $\frac{200\cdot197}2=19700$ diagonals, choice (D). The Senior paper's #28 is the same problem with the same choices, and its key is D |

A direct count of the vertex pairs that aren't neighbors agrees. Rating and cards are unchanged. No Mark your mistake follow-up is added, so the review register has no entry for it.

## One official answer line corrected for N1.7 (2026-12-23)

Found by recomputing the keys while choosing problems for N1.7, and compared with the official PDFs.

| Problem | Correction | Evidence |
|---|---|---|
| 2020 SMT General #4 | Key $5\to8$, with a grading note | The official solutions print "Answer: 5", but the solution under it ends with $a_{2020}\equiv8\pmod{10}$. The statement matches the paper |

The derivation: modulo 10 the rule is $a_n\equiv a_{n-1}+2a_{n-2}$. The last digits are 1, 1 and then 2, 4, 8, 6 again and again, so every term from $a_2$ on is even and 5 is impossible. $2020-2\equiv2\pmod4$ gives the digit of $a_4$, which is 8. A direct iteration agrees. Rating and cards are unchanged. No Mark your mistake follow-up is added, so the review register has no entry for it.

## One printed choice and one second answer corrected for N1.6 (2026-12-23)

Found by recomputing the keys while choosing problems for N1.6.

| Problem | Correction | Evidence |
|---|---|---|
| 2010 Fermat #23 | Choice (C) reads $88\frac23$, not $88\frac32$ | The value $k$ occurs $2k$ times among the $t_n$, so the first $44\cdot45=1980$ terms give 88 and the last 30 terms give $\frac{30}{45}=\frac23$. The key C was right |
| 2015 Columbus State #28 | Practice accepts A or B, with a grading note; the official key is A | $x=23$ gives $4+5=9$ and $x=7$ gives $0+3=3$. The squares of the roots differ by 9, so there is no third case |

Ratings and cards are unchanged. No Mark your mistake follow-up is added, so the review register has no entry for them.

## One official count and three statements corrected for N1.5 (2026-12-23)

Found by recomputing the keys while choosing problems for N1.5, and compared with the official PDFs.

| Problem | Correction | Evidence |
|---|---|---|
| 2026 MBMT Lower Number Theory #8 and Upper Number Theory #6 | Key $99\to100$, with a grading note | $n-S(n)$ takes one value for each block of ten. The blocks from 10–19 to 1000–1009 give 100 different positive values, from 9 to 999. The official solution lists these values and counts 99 |
| 2025 HMMT February Algebra and Number Theory #2 | The changed expression is $a\sqrt{bcd}$, not $a\sqrt{bc}$ | The official paper prints $a\sqrt{bcd}$. With $a\sqrt{bc}$ no four-digit number works; with $a\sqrt{bcd}$ only 3375 does. The key was right |
| 2013 HMMT November Theme #6 and #7 | The first statement read "1201201-4" where the paper has $1201201_{-4}$. The paper's introduction to base $-4$ (digits 0 to 3, powers of $-4$) is now in both statements | The official paper; both keys were right |

The derivation: $n-S(n)=10m-S(m)$ for the tens part $m$. It rises strictly from 9 at $m=1$ through 972 at $m=99$ to 999 at $m=100$, and it is 1008 at $m=101$. A direct search agrees.

Ratings and cards are unchanged. No Mark your mistake follow-up is added, so the review register has no entry for them.

## Mark your mistake for the older corrected problems (2026-12-24)

The owner made a follow-up the default for every edited problem on 2026-12-24. Every problem with a grading note and every statement or key repair recorded above was checked against `review-guidance.js`. The 223 without a follow-up now have one, with an entry in the review register. This replaces the lines above that say no follow-up was added. No key, card or rating changed. Many answers were recomputed, and all of those agree with their keys. A few problems whose answer depends on an unstated assumption keep their self-check.
