# Audits and reviews

What has been checked, and what was found. This page keeps the one checkpoint that later work starts from; the rest is in these files:

| File | What it holds |
|---|---|
| [The topic tree](docs/history/audits/topic-tree.md) | Every tree decision, repair and accuracy review, and the counts behind them. How it was first built, with the retired nodes, is in [a file of its own](docs/history/audits/topic-tree-building.md). |
| [The app](docs/history/audits/app.md) | Interface, accessibility and Arena reviews, and the audits of the whole app. |
| [The textbooks](docs/history/audits/textbooks.md) | Reviews of chapters, and the limits of the check on typed expressions. |
| [Cards, tiers and ratings](docs/history/audits/cards-and-ratings.md) | The reviews of tiers, importance, methods and difficulty. |
| [Contest problems](docs/history/audits/problems.md) | The audits of each contest's papers, answer keys, statements and figures. |

A new audit goes in the file of its subject, under a heading with its date.

## Problem diagnostics through PR #515

**Paused.** Going back over problems that nobody has touched starts again only when the owner asks (CLAUDE.md, "Problems and answers"). A problem that is added or edited is reviewed and registered as usual. The ratings below are of their dates: ten contests were moved onto the AMC scale on 2026-12-24.

**Continued by Claude (owner, 2026-12-06).** Codex had stopped, and Claude continued the register by the same procedure (CONTRIBUTING, "Cards, solution routes and follow-up questions"). The first six identities are the database items found while writing the new books; they are listed under [Claude's continuation](#claudes-continuation-2026-12-06), with the two adapted prompts that were waiting for an owner decision. Before that, PRs after this checkpoint (Codex's [#518](https://github.com/Almond200/CompMath2.0/pull/518), [#520](https://github.com/Almond200/CompMath2.0/pull/520) and [#522](https://github.com/Almond200/CompMath2.0/pull/522) on BMT, PUMaC and SMT, and Claude's [#517](https://github.com/Almond200/CompMath2.0/pull/517) and [#521](https://github.com/Almond200/CompMath2.0/pull/521) on the 2013 and 2014 SMT papers) had brought the register to 307 identities across 385 appearances by 2026-12-05 (66 BMT, 65 PUMaC, 172 SMT and the 4 pilots); their derivations are in the register, not in the tables below. With these eight, the register has 315 identities across 395 appearances; 2020 Columbus #39, found while writing A2.19, brings it to 316 across 396, and 2012 CHMMC Fall #6, found while writing A2.20, to 317 across 397. 2024 Girls in Math at Yale #11, found while selecting problems for N3.8 (2026-12-20), adds one more identity: its answer line, 10841, keeps the excluded divisor $k=1$, which the official solution itself removes to reach 10829.

As of December 4, 2026, **182 distinct problems** have a completed mathematical and instructional review. They account for **242 catalog appearances**. The four pilots are included. Of the 178 contest identities, 56 are BMT, 57 PUMaC and 65 SMT. Confirmed repeats include 48 PUMaC division pairs, 11 Stanford subject/General pairs and one AMC 10/12 pilot. The 12-problem handoff in PR #502 is included in these totals. Subsequent batches added 170 identities, 114 of them in PR #515. [Live register and derivations](tools/data/diagnostic-reviews.json) · [Catalog aliases](js/data/problems/problem-aliases.json)

| Checkpoint | Distinct problems at checkpoint |
| --- | ---: |
| [PR #499](https://github.com/Almond200/CompMath2.0/pull/499) | 4 |
| [PR #500](https://github.com/Almond200/CompMath2.0/pull/500) | 9 |
| [PR #502](https://github.com/Almond200/CompMath2.0/pull/502) | 12 |
| [PR #504](https://github.com/Almond200/CompMath2.0/pull/504) | 15 |
| [PR #506](https://github.com/Almond200/CompMath2.0/pull/506) | 18 |
| [PR #508](https://github.com/Almond200/CompMath2.0/pull/508) | 27 |
| [PR #510](https://github.com/Almond200/CompMath2.0/pull/510) | 39 |
| [PR #511](https://github.com/Almond200/CompMath2.0/pull/511) | 42 |
| [PR #513](https://github.com/Almond200/CompMath2.0/pull/513) | 57 |
| [PR #514](https://github.com/Almond200/CompMath2.0/pull/514) | 68 |
| [PR #515](https://github.com/Almond200/CompMath2.0/pull/515) | 182 |

### Grading and proof decisions

- **2019 PUMaC Number Theory A #4 / B #7.** The standalone A paper prints a constant summand, which gives 2017. The B paper and the official solution use the index in the summand. Both app appearances use that indexed version and grade 1013. [PR #504](https://github.com/Almond200/CompMath2.0/pull/504)
- **2020 PUMaC Number Theory A #4 / B #6.** The official count of 706 ordered pairs uses the least positive distinguishing divisor. Allowing signed divisors gives 1546. The displayed problem now specifies “smallest positive integer” in both divisions. [PR #510](https://github.com/Almond200/CompMath2.0/pull/510)
- **2020 PUMaC Geometry A #4 / B #6.** Princeton corrected its original 625 to 2500. The ellipse’s semiminor axis equals the radius of the circle on diameter $PQ$. Both appearances use 2500. [Princeton solutions](https://pumac.princeton.edu/s/2020GeometryASols.pdf)
- **2021 PUMaC Combinatorics A #4 / B #6.** The frog walk alternates parities. Equilibrium alone cannot rule out a finite-time crossing. An exact integer recurrence gives the first crossing for 12 pads at step 49. For each smaller board a bound using the stationary weights certifies all future steps after checking the initial steps. Both divisions give 12. [PR #513](https://github.com/Almond200/CompMath2.0/pull/513)
- **2023 SMT Geometry #5 / General #24.** The three squared side lengths are 16, 24 and 32. Both appearances share the answer $64\sqrt3$, the 2000 estimate and the same worked route and follow-ups. [Geometry solutions](https://www.stanfordmathtournament.org/pdfs/smt2023/geometry-solutions.pdf) · [General solutions](https://www.stanfordmathtournament.org/pdfs/smt2023/general-solutions.pdf)
- **Imported keys corrected in PR #515.** 2018 SMT Geometry #4 is $4-2\sqrt3$ (the import read −42√3, negative for an area ratio). 2020 SMT Algebra #5 is $10\sqrt{101}$ (the import read √10101). 2023 SMT Algebra #7 / General #25 is $\frac{\sqrt{17}}2$ on both appearances (the import dropped the radical). [PR #515](https://github.com/Almond200/CompMath2.0/pull/515)
- **2020 SMT Geometry #4.** The paper says only “quadrilateral”, with no diagram or convexity condition. Stanford's 25 is the convex kite; the simple concave kite gives 5. Practice accepts either. [PR #515](https://github.com/Almond200/CompMath2.0/pull/515)
- **2023 PUMaC Algebra A #7.** Princeton's 1643751 averages all 120 interpolants, including the constant polynomial 1. The printed statement requires degree exactly four; an exact enumeration in the 60th cyclotomic field leaves 119 quartics with fifth-power total 197250119, so the app grades $\frac{197250119}{119}$ and its grading note explains the difference. [PR #515](https://github.com/Almond200/CompMath2.0/pull/515)
- **2022 PUMaC Algebra A #5 / B #7.** On the printed domain (nonnegative reals) the objective is unbounded, and the published 29 assumes $x,y,z\in[0,1]$. Until 2026-12-06 both appearances were void; since then (decided by Claude for the owner) the displayed problem states that restriction, both grade 29, and the note gives the printed wording and the counterexample. With $x=\cos^2A$ and so on, the left side is $\cos(A+B+C)$ and $\sqrt{xy}\le\frac{2+\sqrt3}4$. [Question and counterexample](docs/history/QUESTIONS-SETTLED.md#pumac-radical-domain)
- **2022 BMT Geometry #5.** The official $114\sqrt{1601}$ degrees assumes the two rear wheels turn together, which the printed problem does not say. Since 2026-12-06 (decided by Claude for the owner) the displayed problem says it, and Practice grades the official answer: the traced radii are in the ratio $10:9$ and differ by $\sqrt{40^2+1^2}$. [Question](docs/history/QUESTIONS-SETTLED.md#bmt-tricycle-wording)
- **2015 Utah Junior #16 / Senior #14.** The official solution keeps only $3x-2\ge0$ and $x\ne1$ and gives (d). The radicand is $(x^2-1)(3x-2)$, so the domain is $[-1,\frac23]\cup(1,\infty)$, which contains $0$ and $-1$. No choice describes it exactly; only (b) holds for every $x$ in it, and Practice grades (b) with a note. [Junior solutions](https://www.weber.edu/wsuimages/statemathcontest/Exams/SMC2015_Junior_Exam_Solutions.pdf) · [Senior solutions](https://www.weber.edu/wsuimages/statemathcontest/Exams/SMC2015_Senior_Exam_Solutions.pdf)
- **2020 Utah Senior #4.** With $b=0$ and $a=1$, $B$ still requires $\sqrt y$ to be defined, so $A\cap B=\{(1,y)\mid y\ge0\}$, choice (e). The official (c) reads $0\cdot\sqrt y$ as $0$ for every $y$. Practice credits both. [Official solutions](https://www.weber.edu/wsuimages/statemathcontest/Exams/SMC2020_Senior_Exam_Solutions.pdf)
- **2015 CHMMC Individual #12.** CHMMC prints $-\frac{27}2$ after writing $t_3+t_1=-20$; the difference $20x+40$ gives $t_1+t_3=-4$, so the sum is $-\frac{11}2$ for every such $p$. Practice grades $-\frac{11}2$ with a note. [Official solutions](https://www.caltechmathmeet.org/_files/ugd/006423_c129634d052f4c138b7f094e8ae6bbfd.pdf)
- **2016 MBMT Upper Algebra #8.** Found while selecting problems for A2.9. Every solution is $f(x)=kx$ with $k^2-k=1$ ($x=0$ forces $f(0)=0$, since $f\equiv1$ fails at $x=y=1$; $y=1$ gives $f(x)=\frac x{k-1}=kx$), so $M-m=2016\sqrt5$. The stored $\sqrt{20165}$ ran the answer together. The official solutions could not be reached on 2026-12-06 (the MBMT site returned errors, and the Wayback Machine refused the connection); the fix rests on the derivation, and the problem now cites Functional Equation Substitution with a written route and a follow-up.
- **1955 AHSME #29.** The key (E) $a+b$ is right for the intended configuration, but LIVE's figure was not to scale (its tangents were not perpendicular to the radii, and its drawn angle matched no choice; where $P$ lies decides between $a+b$ and $180^\circ-(a+b)$). The app shows a figure drawn to scale, registered in `tools/fetch-live-statements.py` so a new fetch keeps it.

### Completed problems

Each row is one identity. The key is the app’s graded answer or multiple-choice letter. The Elo column shows the change where a post-pilot estimate moved. A single value is the current rating. The register contains the mathematical verification and the reasons for each post-pilot placement.

#### Original pilots

| Contest appearance | Also appears as | Key | Elo |
| --- | --- | ---: | ---: |
| 1999 AIME #7 | — | 650 | 2650 |
| 2018 AMC 10B #17 | — | B | 1890 |
| 2018 AMC 10B #20 | 2018 AMC 12B #18 | B | 2030 |
| 2021 Fall AMC 12A #25 | — | E | 2650 |

#### BMT

| Contest appearance | Also appears as | Key | Elo |
| --- | --- | ---: | ---: |
| 2018 BMT Algebra #5 | — | 1 | 2340 → 2250 |
| 2018 BMT Algebra #6 | — | 7 | 2050 → 1850 |
| 2019 BMT Geometry #2 | — | 4 | 2030 → 2000 |
| 2019 BMT Geometry #7 | — | (5−2√3)/2 | 2290 → 2050 |
| 2020 BMT Algebra #7 | — | 77 | 2240 |
| 2020 BMT Algebra #8 | — | 4 | 2490 |
| 2020 BMT Algebra #9 | — | 113 | 3280 → 2750 |
| 2020 BMT Algebra #10 | — | 157 | 2600 → 2250 |
| 2020 BMT Discrete Math #6 | — | 2 | 2190 → 2000 |
| 2020 BMT Discrete Math #7 | — | 15 | 2500 |
| 2020 BMT Discrete Math #8 | — | 27 | 2640 → 2450 |
| 2020 BMT Discrete Math #9 | — | 76 | 2630 → 2450 |
| 2020 BMT Discrete Math #10 | — | 54 | 2770 → 2700 |
| 2020 BMT Geometry #4 | — | 156 | 2110 → 2150 |
| 2020 BMT Geometry #5 | — | 3031 | 2130 → 2050 |
| 2020 BMT Geometry #6 | — | 252 | 2440 → 2200 |
| 2020 BMT Geometry #7 | — | 89 | 2070 |
| 2020 BMT Geometry #8 | — | 629 | 2340 → 2100 |
| 2021 BMT Algebra #8 | — | ∛2 / 9 | 2290 → 2250 |
| 2021 BMT Algebra #9 | — | 1648 | 3340 → 3100 |
| 2021 BMT Algebra #10 | — | 60 | 2940 → 2650 |
| 2021 BMT Discrete Math #6 | — | 93 | 2080 → 2100 |
| 2021 BMT Discrete Math #7 | — | 377 | 2450 → 2300 |
| 2021 BMT Discrete Math #8 | — | 10/19 | 2130 → 2000 |
| 2021 BMT Geometry #2 | — | 12+7√3 | 3150 |
| 2021 BMT Geometry #4 | — | 2+2√2−2√3 | 1950 |
| 2021 BMT Geometry #5 | — | 56/9 | 2030 → 2150 |
| 2022 BMT Algebra #8 | — | 2022! + 2²⁰²² − 1 | 2280 → 2300 |
| 2022 BMT Algebra #9 | — | 10 | 2410 → 2400 |
| 2022 BMT Algebra #10 | — | −674 | 3340 → 2750 |
| 2022 BMT Discrete Math #6 | — | 111/128 | 2210 → 2100 |
| 2022 BMT Discrete Math #8 | — | 3010 | 2100 |
| 2022 BMT Discrete Math #9 | — | 1355 | 2730 → 2500 |
| 2022 BMT Geometry #8 | — | π³/4 | 2150 → 2250 |
| 2023 BMT Algebra #7 | — | 376 | 2330 → 2350 |
| 2023 BMT Algebra #8 | — | 5 + 3√2 | 2290 → 2250 |
| 2023 BMT Algebra #9 | — | 2²⁰²¹+1 | 2230 → 2000 |
| 2023 BMT Algebra #10 | — | 55 | 3160 → 2700 |
| 2023 BMT Discrete Math #6 | — | 51 | 1950 → 2000 |
| 2023 BMT Discrete Math #7 | — | 11/18 | 2010 → 2150 |
| 2023 BMT Discrete Math #8 | — | 232 | 2210 → 2150 |
| 2023 BMT Geometry #7 | — | 3√11 / 11 | 2560 → 2350 |
| 2024 BMT Algebra #5 | — | 6072 | 2100 → 2150 |
| 2024 BMT Algebra #7 | — | 89 | 2230 → 2300 |
| 2024 BMT Algebra #8 | — | 128 | 2520 → 2300 |
| 2024 BMT Algebra #9 | — | 2√3/3 − 1 | 2340 → 2350 |
| 2024 BMT Algebra #10 | — | 91 | 2930 → 2750 |
| 2024 BMT Discrete Math #7 | — | 2/5 | 2030 → 2100 |
| 2024 BMT Discrete Math #8 | — | 2160 | 2190 → 2100 |
| 2024 BMT Discrete Math #9 | — | 81 | 2520 → 2550 |
| 2024 BMT Geometry #6 | — | 448/15 | 2450 → 2300 |
| 2024 BMT Geometry #7 | — | 48/5 | 2400 → 2250 |
| 2024 BMT Geometry #8 | — | 81/20 | 2180 → 2200 |
| 2024 BMT Geometry #9 | — | 128 | 2480 → 2550 |
| 2025 BMT Algebra #6 | — | 1/(10^π−1) | 2210 → 2100 |
| 2025 BMT Algebra #8 | — | 72 | 2340 → 2350 |

#### PUMaC

| Contest appearance | Also appears as | Key | Elo |
| --- | --- | ---: | ---: |
| 2015 PUMaC Division A Number Theory #7 | 2015 PUMaC Division B Number Theory #8 | 1847 | 1950 → 2050 |
| 2015 PUMaC Division A Number Theory #8 | — | 382 | 2580 → 2450 |
| 2016 PUMaC Division A Algebra #6 | — | 204 | 2580 → 2600 |
| 2016 PUMaC Division A Algebra #7 | 2016 PUMaC Division B Algebra #8 | 12321 | 2100 → 2450 |
| 2017 PUMaC Division A Combinatorics #7 | — | 840 | 2330 → 2550 |
| 2017 PUMaC Division A Combinatorics #8 | — | 19 | 2190 → 2600 |
| 2018 PUMaC Division A Algebra #3 | 2018 PUMaC Division B Algebra #5 | 128 | 2050 |
| 2018 PUMaC Division A Algebra #5 | 2018 PUMaC Division B Algebra #7 | 174762 | 2200 → 1850 |
| 2018 PUMaC Division A Geometry #3 | 2018 PUMaC Division B Geometry #4 | 22 | 2020 → 1850 |
| 2018 PUMaC Division A Geometry #4 | 2018 PUMaC Division B Geometry #6 | 23 | 2520 → 2300 |
| 2019 PUMaC Division A Algebra #4 | 2019 PUMaC Division B Algebra #6 | 10201 | 1980 → 1850 |
| 2019 PUMaC Division A Algebra #5 | 2019 PUMaC Division B Algebra #7 | 4072323 | 2200 → 2350 |
| 2019 PUMaC Division A Algebra #6 | 2019 PUMaC Division B Algebra #8 | 3290 | 2450 |
| 2019 PUMaC Division A Algebra #7 | — | 27 | 2820 → 2450 |
| 2019 PUMaC Division A Combinatorics #4 | 2019 PUMaC Division B Combinatorics #6 | 191 | 2250 |
| 2019 PUMaC Division A Combinatorics #5 | 2019 PUMaC Division B Combinatorics #7 | 3003 | 1880 |
| 2019 PUMaC Division A Geometry #2 | 2019 PUMaC Division B Geometry #3 | 29 | 2050 → 2250 |
| 2019 PUMaC Division A Geometry #3 | 2019 PUMaC Division B Geometry #4 | 10 | 1780 → 1850 |
| 2019 PUMaC Division A Geometry #4 | 2019 PUMaC Division B Geometry #5 | 1288 | 1950 |
| 2019 PUMaC Division A Geometry #7 | 2019 PUMaC Division B Geometry #8 | 17 | 2680 → 2500 |
| 2019 PUMaC Division A Number Theory #3 | 2019 PUMaC Division B Number Theory #5 | 999981 | 2350 → 2300 |
| 2019 PUMaC Division A Number Theory #4 | 2019 PUMaC Division B Number Theory #7 | 1013 | 2400 → 2250 |
| 2019 PUMaC Division A Number Theory #5 | 2019 PUMaC Division B Number Theory #8 | 14112 | 3450 → 2750 |
| 2019 PUMaC Division A Number Theory #6 | — | 24 | 2820 |
| 2020 PUMaC Division A Algebra #3 | 2020 PUMaC Division B Algebra #5 | 1019595 | 2200 → 1750 |
| 2020 PUMaC Division A Algebra #4 | 2020 PUMaC Division B Algebra #6 | 19 | 2250 → 2150 |
| 2020 PUMaC Division A Algebra #5 | 2020 PUMaC Division B Algebra #7 | 1018 | 2820 → 2450 |
| 2020 PUMaC Division A Combinatorics #2 | 2020 PUMaC Division B Combinatorics #3 | 79200 | 2020 → 2050 |
| 2020 PUMaC Division A Combinatorics #3 | 2020 PUMaC Division B Combinatorics #4 | 6384 | 2020 → 1900 |
| 2020 PUMaC Division A Geometry #4 | 2020 PUMaC Division B Geometry #6 | 2500 | 2020 → 2150 |
| 2020 PUMaC Division A Number Theory #4 | 2020 PUMaC Division B Number Theory #6 | 706 | 2200 |
| 2021 PUMaC Division A Algebra #6 | 2021 PUMaC Division B Algebra #8 | 49 | 2350 → 2100 |
| 2021 PUMaC Division A Combinatorics #4 | 2021 PUMaC Division B Combinatorics #6 | 12 | 2900 |
| 2021 PUMaC Division A Number Theory #3 | 2021 PUMaC Division B Number Theory #5 | 16 | 2020 → 2050 |
| 2021 PUMaC Division A Number Theory #4 | 2021 PUMaC Division B Number Theory #6 | 818 | 2400 → 2350 |
| 2021 PUMaC Division A Number Theory #5 | 2021 PUMaC Division B Number Theory #7 | 8983 | 2820 → 2400 |
| 2022 PUMaC Division A Combinatorics #5 | 2022 PUMaC Division B Combinatorics #7 | 14043 | 2680 → 2500 |
| 2022 PUMaC Division A Geometry #2 | 2022 PUMaC Division B Geometry #4 | 30 | 2020 → 2150 |
| 2022 PUMaC Division A Geometry #5 | 2022 PUMaC Division B Geometry #7 | 2189 | 2450 → 2250 |
| 2022 PUMaC Division A Number Theory #3 | 2022 PUMaC Division B Number Theory #5 | 112 | 1980 → 2000 |
| 2022 PUMaC Division A Number Theory #4 | 2022 PUMaC Division B Number Theory #6 | 3927 | 2200 |
| 2022 PUMaC Division A Number Theory #6 | 2022 PUMaC Division B Number Theory #8 | 4451 | 2600 → 2250 |
| 2023 PUMaC Division A Algebra #5 | 2023 PUMaC Division B Algebra #7 | 91 | 2100 → 2200 |
| 2023 PUMaC Division A Algebra #6 | 2023 PUMaC Division B Algebra #8 | 101 | 2520 → 2450 |
| 2023 PUMaC Division A Algebra #7 | — | 197250119/119 | 2900 |
| 2023 PUMaC Division A Combinatorics #4 | 2023 PUMaC Division B Combinatorics #6 | 238 | 2250 → 2400 |
| 2023 PUMaC Division A Combinatorics #5 | 2023 PUMaC Division B Combinatorics #7 | 1023 | 2600 → 2500 |
| 2023 PUMaC Division A Combinatorics #6 | 2023 PUMaC Division B Combinatorics #8 | 121 | 2600 → 2450 |
| 2023 PUMaC Division A Combinatorics #7 | — | 810 | 3270 → 2900 |
| 2023 PUMaC Division A Geometry #3 | 2023 PUMaC Division B Geometry #5 | 80 | 2020 → 2200 |
| 2023 PUMaC Division A Geometry #4 | 2023 PUMaC Division B Geometry #6 | 36 | 2050 → 2250 |
| 2023 PUMaC Division A Geometry #5 | 2023 PUMaC Division B Geometry #7 | 361 | 2350 → 2050 |
| 2023 PUMaC Division A Geometry #6 | 2023 PUMaC Division B Geometry #8 | 55 | 2600 |
| 2023 PUMaC Division A Geometry #7 | — | 15 | 2990 → 2800 |
| 2023 PUMaC Division A Number Theory #4 | 2023 PUMaC Division B Number Theory #6 | 74 | 2600 → 2300 |
| 2025 PUMaC Division A Algebra #4 | 2025 PUMaC Division B Algebra #6 | 7 | 2200 |
| 2025 PUMaC Division A Algebra #5 | 2025 PUMaC Division B Algebra #7 | 1013 | 2520 → 2500 |

#### SMT

| Contest appearance | Also appears as | Key | Elo |
| --- | --- | ---: | ---: |
| 2018 SMT Algebra #7 | — | 18 | 2200 → 2000 |
| 2018 SMT Algebra #8 | — | 113 | 2400 → 1950 |
| 2018 SMT Geometry #4 | — | 4−2√3 | 2300 → 1900 |
| 2018 SMT Geometry #5 | — | 85° | 2400 → 1950 |
| 2019 SMT Algebra #5 | — | 1/6 | 2000 |
| 2019 SMT Algebra #6 | — | 5/3 | 2500 → 2100 |
| 2019 SMT Discrete #3 | — | 7350 | 2100 → 1600 |
| 2019 SMT Discrete #4 | — | 9/2 | 2300 → 1650 |
| 2019 SMT Discrete #5 | — | 90 | 2200 → 1900 |
| 2019 SMT Discrete #6 | — | 1/182 | 2600 → 2200 |
| 2019 SMT Discrete #7 | — | 2950 | 2500 → 1950 |
| 2019 SMT General #17 | — | 45 | 2000 → 1900 |
| 2019 SMT General #21 | — | 4 | 2300 → 1400 |
| 2019 SMT Geometry #4 | — | 6 | 2200 → 2050 |
| 2019 SMT Geometry #5 | — | 6√3/5 | 2300 → 1850 |
| 2019 SMT Geometry #6 | — | 441/4 | 2300 → 2150 |
| 2019 SMT Geometry #7 | — | 9/4 | 2600 → 2250 |
| 2020 SMT Algebra #4 | — | −480 | 2000 → 1750 |
| 2020 SMT Algebra #5 | — | 10√101 | 2300 → 1950 |
| 2020 SMT Geometry #4 | — | 25 or 5 | 2200 → 1900 |
| 2020 SMT Geometry #5 | — | 19 | 2600 → 2650 |
| 2021 SMT Algebra #2 | — | 2 | 2000 |
| 2021 SMT Algebra #3 | — | 21, 291 | 2000 → 1750 |
| 2021 SMT Algebra #5 | — | √((√101 − 1)/2) | 2400 → 1850 |
| 2021 SMT Geometry #2 | — | 7225(4π−3√3)/6 | 2000 → 1950 |
| 2021 SMT Geometry #4 | — | 845/33 | 2100 → 1850 |
| 2021 SMT Geometry #5 | — | 1 | 2200 → 1850 |
| 2021 SMT Number Theory #3 | — | 120 | 2000 → 1900 |
| 2021 SMT Number Theory #4 | — | 91 | 2000 → 1850 |
| 2021 SMT Number Theory #5 | — | 300 | 2300 → 2000 |
| 2021 SMT Number Theory #6 | — | 436 | 2400 → 2050 |
| 2022 SMT Algebra #5 | — | 760 | 2200 → 1850 |
| 2022 SMT Discrete #3 | — | 131/243 | 2000 → 1950 |
| 2022 SMT Discrete #4 | — | 3030 | 2400 → 1950 |
| 2022 SMT Discrete #5 | — | 163/10 | 2300 → 1800 |
| 2022 SMT General #19 | — | (8 + 2π − 3π√2)/8 | 2200 → 2100 |
| 2022 SMT Geometry #3 | — | 21 | 2500 → 1900 |
| 2023 SMT Algebra #3 | 2023 SMT General #11 | 5339 | 2100 → 2050 |
| 2023 SMT Algebra #4 | 2023 SMT General #20 | 1012/2023 | 2200 → 1800 |
| 2023 SMT Algebra #5 | — | 13/2 | 2400 → 1900 |
| 2023 SMT Algebra #7 | 2023 SMT General #25 | √17/2 | 2500 → 2300 |
| 2023 SMT Discrete #3 | 2023 SMT General #14 | 161 | 2000 → 1750 |
| 2023 SMT Discrete #5 | 2023 SMT General #18 | 11760 | 2400 → 2000 |
| 2023 SMT Discrete #6 | — | 52 | 2700 → 2200 |
| 2023 SMT Geometry #1 | — | 4+2√3 | 2000 → 1850 |
| 2023 SMT Geometry #4 | 2023 SMT General #21 | 3/16 | 2400 → 2050 |
| 2023 SMT Geometry #5 | 2023 SMT General #24 | 64√3 | 2500 → 2000 |
| 2024 SMT Algebra #4 | — | 832/2499 | 2000 → 1850 |
| 2024 SMT Algebra #5 | — | 301833 | 2300 → 1900 |
| 2024 SMT Discrete #5 | — | 288 | 2400 → 2100 |
| 2024 SMT Discrete #6 | — | 8/5 | 2300 → 1950 |
| 2024 SMT Discrete #7 | — | 384 | 2600 → 1950 |
| 2024 SMT Discrete #8 | — | 257²⁴⁸ | 2900 → 2650 |
| 2024 SMT General #12 | — | 968 | 2200 → 1550 |
| 2024 SMT General #13 | — | 352 | 2100 → 1850 |
| 2024 SMT General #17 | — | 15 | 2100 → 1700 |
| 2024 SMT Geometry #3 | — | √7/14 | 2000 → 1850 |
| 2024 SMT Geometry #4 | — | 4√3 | 2400 → 1900 |
| 2024 SMT Geometry #5 | — | 2√34 | 2500 → 2000 |
| 2024 SMT Geometry #6 | 2024 SMT General #23 | 11/14 | 2400 → 2050 |
| 2024 SMT Geometry #7 | 2024 SMT General #18 | π/2−3√3/4 | 2600 → 1950 |
| 2025 SMT Algebra #5 | 2025 SMT General #20 | −14 | 2300 → 1850 |
| 2025 SMT Algebra #6 | 2025 SMT General #23 | 1002 | 2300 → 2000 |
| 2025 SMT General #9 | — | 20064 | 2300 → 1450 |
| 2025 SMT General #10 | — | 22 | 2000 → 1600 |

**Verification.** PR #514 covers eleven completed identities across fifteen appearances. Chromium exercised eight choices per appearance in each of Practice and Arena, for 240 selection changes, and checked that Practice accepts each official answer. These checks cover suggestion replacement, card links, untimed retry and clearing the suggestion. The catalog test checks shared identity, rating, card assignments and solutions. [PR #514](https://github.com/Almond200/CompMath2.0/pull/514)

PR #515 covers 114 identities across 151 appearances: 105 estimates moved (84 down, 21 up) and 9 were retained. Chromium accepted all 151 answers in Practice and exercised the eight follow-up choices on each appearance in Practice and Arena (2,416 selections), and rendered all 2,115 worked-solution expressions. The automatic Arena pool (17,783) and the expanded pool (19,308) both exclude the three voided appearances. [PR #515](https://github.com/Almond200/CompMath2.0/pull/515)

#### Claude's continuation (2026-12-06)

| Contest appearance | Also appears as | Key | Elo |
| --- | --- | ---: | ---: |
| 1955 AHSME #29 | — | E | 2310 |
| 2012 CHMMC Fall Individual #6 | — | 1027 | 1900 |
| 2015 CHMMC Individual #12 | — | −11/2 | 1900 |
| 2016 MBMT Upper Algebra #8 | — | 2016√5 | 1500 |
| 2015 Utah Junior #16 | 2015 Utah Senior #14 | B | 900 → 1100 |
| 2020 CHMMC Individual #14 | — | 144 | 2400 |
| 2020 Columbus #39 | — | D | 1400 |
| 2020 Lehigh #23 | — | √3 | 1740 |
| 2020 Utah Senior #4 | — | C or E | 1200 |
| 2022 BMT Geometry #5 | — | 114√1601° | 2130 |
| 2022 PUMaC Algebra A #5 | 2022 PUMaC Algebra B #7 | 29 | 2300 |
| 2024 Girls in Math at Yale Individual #11 | — | 10829 | 2300 |
| 2016 CMIMC Number Theory #4 | — | 57 | 2300 |
| 2016 CMIMC Algebra #8 | — | 240 | 2700 |
| 2022 SMT Algebra #10 | — | 4060 | 3200 |
| 2023 Girls in Math at Yale Individual #12 | — | 147 | 2400 |
| 2016 CMIMC Algebra #10 | — | 30 | 3300 |
| 2016 CMIMC Combinatorics #9 | — | 17141 | 2800 |
| 2019 BmMT Individual #19 | — | $3\sqrt3$ | 750 → 1350 |
| 2022 SMT Algebra #1 | — | $126\sqrt2$ | 1700 |

**Corrections.** Two keys were wrong at the source (2015 Utah, 2015 CHMMC #12) and two were imports that lost a radical (2020 Lehigh #23 dropped it; 2016 MBMT Upper Algebra #8 ran $2016\sqrt5$ together as $\sqrt{20165}$). Three routes changed their cards: 2020 Utah Senior #4 uses a difference of squares, not linear elimination; 2020 Lehigh #23 uses a discriminant to find an extreme value (Writing the Tangency Equation), not the quadratic formula; and 2020 CHMMC #14 contains no ellipse. 2020 Columbus #39, added while writing A2.19, was wrong at the source: its key, (e) $7$, counted $x=\pi$, where $\tan\frac x2$ and $\cot3x$ are both undefined, so the answer is (d) $6$; its route is a cofunction reduction (Reduction Formulas), not a double angle. 2012 CHMMC Fall Individual #6, added while writing A2.20, was wrong at the source: the product of all pairwise distances among $n$ equally spaced points on the unit circle is $n^{n/2}$, an integer for every even $n$, and CHMMC's answer, 21, counted only the odd squares, so the answer is $1006+21=1027$; its route is the distance product from one vertex (Distance Products over Roots of Unity), not the general Roots of Unity card. Every entry now has a written route naming its cards.

**Verification.** `node tests/problem-catalog.cjs` checks each new identity's rating, cards, follow-up cards and recommendations, and that the Utah alias shares them; `node tests/answer-keys.cjs` and `node tests/problem-difficulty.cjs` pass, and `python3 tools/import-live-ratings.py --check` confirms the generated ratings. In Chromium, a wrong answer to each of the ten appearances grades Incorrect, and all eight follow-up choices of each (80) select and show their task under Next steps; the corrected answers grade Correct ($-\frac{11}2$ and $-5.5$, $\sqrt3$, (b), (c) and (e), 29, $114\sqrt{1601}$) and the old keys and a decimal approximation Incorrect. Arena's recommendations for every choice are checked by the catalog test. The 1955 figure was checked on its problem page (no KaTeX or page errors).
