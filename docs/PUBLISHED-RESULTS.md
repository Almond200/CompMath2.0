# Contests that published results for each problem

Which organizers published how many students solved each single problem: solve counts, a percent correct, or a table of marks they can be counted from. Only such results can change a rating without a judgment ([DIFFICULTY-RATINGS.md](../DIFFICULTY-RATINGS.md), rule 3). Looked up on 2027-01-01 and 02, starting at the organizers' own sites. The app keeps totals only, never a student's name or marks.

## With results

| Contest | Years | Where | In the app |
|---|---|---|---|
| HMMT February and November | from 2010 and 2011 | extended results files | rated from them since 2026-11-13 (`tools/hmmt-results.py`) |
| Lehigh | most years | the contest's results pages | rated from them since 2026-11-13 |
| PUMaC, Divisions A and B | 2015 to 2025 | `pumac.princeton.edu/results/<year>/IndividualsA.html` and `IndividualsB.html` | rated from them (`tools/pumac-results.py`) |
| Pascal, Cayley, Fermat | 2015 to 2026 | `cemc.uwaterloo.ca/sites/default/files/documents/<year>/<year>CayleyResults.pdf`, one file for all three | rated from them (`tools/published-results.py`) |
| AMC 10 and AMC 12 | 2010, 2011 | maa.org, nodes [125515](https://www.maa.org/node/125515) and [125880](https://www.maa.org/node/125880) | rated from them (`tools/published-results.py`) |
| AMC 8 | 2009, 2010 | maa.org, node [124702](https://www.maa.org/node/124702) and the [2010 file](https://www.maa.org/sites/default/files/pdf/AMC/amc8/2010/stats/2010-AMC8-ProbDifficulty.pdf) | rated from them (`tools/published-results.py`) |
| SMT (five tests) | 2012 | [item analysis](https://web.stanford.edu/group/sumo/old/smt/2012/item-analysis.html) | rated from them (`tools/published-results.py`); the Calculus test is not in the app |
| AIME | 2010 | [solve counts](https://www.maa.org/sites/default/files/pdf/AMC/aime/2010/stats/10-AIME-CorrectAnswer.pdf) | no: AIME I and II are added together, so no single problem has a count |

The MAA's pages above are gone from its site; the web page reader still has stored copies.

## Without results, as far as could be seen

- **Only total scores or names:** PUMaC 2014 and earlier, BMT, CMIMC, SMT 2011, 2013 and 2019, UMD Part I, Math Prize for Girls.
- **Results once shown in pictures that are gone:** SMT 2014 and 2018.
- **Nothing found by search:** ARML and ARML Local, BmMT, CHMMC, MMATHS, Girls in Math at Yale, Duke, MBMT, MATHCOUNTS, Calgary Junior, Columbus State, Utah State, and Pascal, Cayley and Fermat before 2015.
- **UKMT:** its yearbooks are said to print the percent for each answer, but they are sold, not posted.

## Could not be opened

- **The AMC's statistics site** (`amc-reg.maa.org/reports/generalreports.aspx`) lists an item difficulty report for recent AMC 8, 10 and 12 papers and the AIME. Its server was down on 2027-01-02, twice. **This is the best lead there is:** if it comes back, most modern AMC papers could be rated from results.
- **The MAA's national tables for the AMC 10 and 12 of 2000 to 2009.** Pages for single states show that they existed in 2005 and 2006. The national pages were not found.
- **The MAA's yearly summary books** of 2007 and 2008 stand on document-sharing sites, one of them behind a check for humans. They were not read.

## Shared problems where the two PUMaC divisions disagree

The rating comes from Division A. With Division B's own count and its own constant it would be 300 or more away for these (at least three solvers in both divisions). About one in fifteen should be that far off by chance.

| Problem | Solved in Division A | Solved in Division B | Rating by A | By B |
|---|---:|---:|---:|---:|
| 2015 A Number Theory 1 (B: Number Theory 2) | 175 of 185 | 110 of 117 | 1220 | 910 |
| 2017 A Geometry 5 (B: Geometry 7) | 77 of 140 | 9 of 98 | 2140 | 2440 |
| 2017 A Number Theory 1 (B: Number Theory 3) | 124 of 164 | 78 of 106 | 1870 | 1480 |
| 2019 A Combinatorics 3 (B: Combinatorics 5) | 102 of 137 | 75 of 105 | 1890 | 1510 |
| 2019 A Geometry 1 (B: Geometry 2) | 91 of 138 | 56 of 98 | 2010 | 1700 |
| 2019 A Number Theory 4 (B: Number Theory 7) | 84 of 153 | 9 of 106 | 2140 | 2470 |
| 2020 A Combinatorics 2 (B: Combinatorics 3) | 82 of 182 | 39 of 82 | 2260 | 1810 |
| 2020 A Number Theory 6 (B: Number Theory 8) | 28 of 231 | 12 of 117 | 2780 | 2410 |
| 2021 A Number Theory 3 (B: Number Theory 5) | 63 of 132 | 35 of 78 | 2230 | 1840 |
| 2022 A Algebra 2 (B: Algebra 4) | 38 of 83 | 3 of 62 | 2250 | 2620 |
| 2023 A Geometry 5 (B: Geometry 7) | 35 of 92 | 3 of 69 | 2340 | 2650 |
| 2023 A Number Theory 1 (B: Number Theory 3) | 97 of 100 | 53 of 76 | 1220 | 1540 |
| 2024 A Combinatorics 1 (B: Combinatorics 3) | 84 of 118 | 52 of 79 | 1940 | 1590 |
| 2024 A Geometry 5 (B: Geometry 7) | 49 of 127 | 3 of 70 | 2340 | 2650 |
| 2025 A Algebra 2 (B: Algebra 4) | 43 of 118 | 6 of 151 | 2360 | 2700 |
| 2025 A Algebra 3 (B: Algebra 5) | 62 of 118 | 13 of 151 | 2170 | 2470 |
| 2025 A Combinatorics 6 (B: Combinatorics 8) | 5 of 137 | 3 of 78 | 3140 | 2690 |
