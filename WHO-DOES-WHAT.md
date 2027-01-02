# Who does what: Claude and Codex

This is the one place that records which agent is doing which work (owner, 2026-12-14). Every other file points here. Don't describe the split anywhere else; if another file disagrees with this one, this file is right and the other file needs fixing.

## The rule for every agent

Every agent, Claude or Codex, keeps this file current (CLAUDE.md, rule 5):

1. **Before you start** a piece of work, read this file. Don't take work that another agent has In progress unless the owner hands it to you. Then add a row under "Current work" with the agent, the work, the branch, the start date and the status In progress.
2. **While you work**, change the row when the status changes: a pull request opened, waiting on the owner, or stopped.
3. **When you finish or stop**, set the row to Done or Stopped with the date and the pull request, and move it under "Finished" once the pull request is merged.
4. **Before you push**, fetch `main` and check for the other agent's newest changes so there are no conflicts (CONTRIBUTING, "Shared files and merges").

Edit this file on your own branch, in the same commit as the work it describes, so the row reaches `main` with the work. Keep each row to one line.

## Current work

| Agent | Work | Branch | Started | Status |
|---|---|---|---|---|
| Claude | The rules for working on a problem put straight, and the repairs of the rules audit | `claude/project-thread-0izu94` | 2026-12-27 | Finished |

All twelve books are written, audited and live in the app; PLAN.md, "What is left", lists the open work.

## Finished

| Agent | Work | Pull requests | Finished |
|---|---|---|---|
| Claude | One test of judging ratings blind; it failed, so no rating changed. The rule and the notes to go on from (PLAN.md, "The ratings") are updated | [#1073](https://github.com/Almond200/CompMath2.0/pull/1073) | 2027-01-01 |
| Claude | Solutions, first part: HMMT, BMT, AHSME, Duke, CMIMC, CHMMC, MMATHS, Girls in Math at Yale, ARML, BmMT, MBMT, Calgary Junior, Lehigh, UMD, Math Prize for Girls and UKMT Senior | CHANGELOG | 2027-01-01 |
| Claude | Solutions, second part: PUMaC, SMT, Pascal, Cayley, Fermat, Utah, Columbus State, the AMC and AIME review, MATHCOUNTS, UKMT Junior and Intermediate | 918 to 1068 | 2027-01-01 |
| Claude | The key idea always shows at the top of Next steps | CHANGELOG | 2027-01-01 |
| Claude | The text inside the boxes of saved sets (Resume a set, Finished sets) | CHANGELOG | 2026-12-30 |
| Claude | One rule for the hover boxes, boxes on links to textbook sections, rows of links as bullet lists | CHANGELOG | 2026-12-30 |
| Claude | The accessibility check on GitHub, which failed now and then because it read a new tab too early | CHANGELOG | 2026-12-29 |
| Claude | Links into the textbooks land on their target the first time; 13 textbook solutions show the figure they cite | CHANGELOG | 2026-12-28 |
| Claude | 1,058 PUMaC, BMT and SMT ratings put back to their values from before the November audits | CHANGELOG | 2026-12-27 |
| Claude | A loose guide to what each Elo range is like (no rating changed) | CHANGELOG | 2026-12-27 |
| Claude | Lessons list only the cards they teach (all 816 lessons) | CHANGELOG | 2026-12-27 |
| Claude | A card for Trigonometric Menelaus (P89) | CHANGELOG | 2026-12-27 |
| Claude | A clear edge instead of a fade in the quiz and flashcard popups | 889 | 2026-12-26 |
| Claude | Vercel publishes only main; Quizzes and Flashcards marked final | CHANGELOG | 2026-12-26 |
| Claude | The app's name for Google's search results, in place of "Vercel" | CHANGELOG | 2026-12-26 |
| Claude | The friend's audits, updated again: Arena drafts in two tabs, quizzes on small screens, a list's search | CHANGELOG | 2026-12-26 |
| Claude | The friend's updated audits: degrees in Learn, review advice per problem, a second look at the older findings | 876, 878 | 2026-12-26 |
| Claude | Seven red browser checks: three repairs on phones, and checks that expected the old words | CHANGELOG | 2026-12-26 |
| Claude | Clear instructions across the app; generated mocks from their own contest | CHANGELOG | 2026-12-26 |
| Claude | Wording that claimed more than the app knows | CHANGELOG | 2026-12-26 |
| Claude | Radians practice, Rarer trig values, and a heading in See all | CHANGELOG | 2026-12-26 |
| Claude | Quick quizzes and flashcards: instant recall, clearer cards, drawings, one card size | CHANGELOG | 2026-12-26 |
| Claude | Flashcards: a sideways flip, the top card goes to the back, honest words | CHANGELOG | 2026-12-26 |
| Claude | Longer quizzes and flashcard packs, no fixed length | CHANGELOG | 2026-12-26 |
| Claude | Topic tree, Quiz and Flashcards removed from Experimental | CHANGELOG | 2026-12-26 |
| Claude | All 14 quizzes rewritten, with editorial rules; flashcards checked | CHANGELOG | 2026-12-26 |
| Claude | Better icons for quizzes and flashcards, and what each pack teaches | CHANGELOG | 2026-12-26 |
| Claude | Quizzes and Flashcards: solid icons, stacks in the popup, consistency audit, clearer captions | CHANGELOG | 2026-12-26 |
| Claude | Quizzes and Flashcards compared with every interface rule: back links, titles, list names, boxes, popup | CHANGELOG | 2026-12-26 |
| Claude | No outline left behind on dropdowns and graphs after a click; search below the line in See all | CHANGELOG | 2026-12-26 |
| Claude | Quizzes and Flashcards, polished: own drawings, keys, flipping both ways, a slider and buttons for the options, See all for each kind | CHANGELOG | 2026-12-26 |
| Claude | Quizzes and Flashcards, second version: a page before each set, options, calmer tiles, eight more of each, See all | CHANGELOG | 2026-12-26 |
| Claude | One gray background on hover for small icon buttons without a border | CHANGELOG | 2026-12-26 |
| Claude | Quizzes and Flashcards on Learn | CHANGELOG | 2026-12-26 |
| Claude | A round icon for search results and browser tabs | CHANGELOG | 2026-12-26 |
| Claude | A quick check of the new features of #833 to #848, and two repairs: the finished rated set on Home, one name for answers waiting for a self-check | CHANGELOG | 2026-12-26 |
| Claude | The final set of audits by the owner's friend: exact answers, imported sets, failed saves, starting levels, results and the quadratic tool | [#846](https://github.com/Almond200/CompMath2.0/pull/846) | 2026-12-26 |
| Claude | Study a concept more also lists the lesson that solves the problem | CHANGELOG | 2026-12-26 |
| Claude | Tests of the untested parts (AIME placement, timers, textbook sections, Safari's engine) and three repairs: letters in the textbooks, a note when a rated set runs out elsewhere, stray code in three texts | [#843](https://github.com/Almond200/CompMath2.0/pull/843) | 2026-12-26 |
| Claude | An answer in the wrong form is never saved, with one wording in Practice, AIME sets and Arena | [#842](https://github.com/Almond200/CompMath2.0/pull/842) | 2026-12-26 |
| Claude | A third Practice Problem for 69 of the 70 textbook sections that had two (Volumes II and III) | [#838](https://github.com/Almond200/CompMath2.0/pull/838), [#839](https://github.com/Almond200/CompMath2.0/pull/839), [#840](https://github.com/Almond200/CompMath2.0/pull/840) | 2026-12-26 |
| Claude | One red line for an answer in the wrong form, in Practice and Arena, in place of the gray tip; Arena doesn't let it be submitted | [#837](https://github.com/Almond200/CompMath2.0/pull/837) | 2026-12-26 |
| Claude | The third set of audits by the owner's friend, checked and worked through | [#836](https://github.com/Almond200/CompMath2.0/pull/836) | 2026-12-26 |
| Claude | Five inconsistencies in the interface, and the rule that marks where the textbooks look different | [#835](https://github.com/Almond200/CompMath2.0/pull/835) | 2026-12-26 |
| Claude | The student walk-through and its four repairs: recommended practice at the student's level, a running rated set on Home, the first suggested topic, a tip for number answers with units or words | [#833](https://github.com/Almond200/CompMath2.0/pull/833), [#834](https://github.com/Almond200/CompMath2.0/pull/834) | 2026-12-26 |
| Claude | Every guide read in full: contradictions, repeats and outdated statements corrected; what was left of the audit checked against the app | [#832](https://github.com/Almond200/CompMath2.0/pull/832) | 2026-12-26 |
| Claude | A card for Landau's Theorem; the owner's decisions on the scan recorded; the full width of search, tag pages and Settings restored; the search box keeps your place; a device check | [#828](https://github.com/Almond200/CompMath2.0/pull/828) to [#831](https://github.com/Almond200/CompMath2.0/pull/831) | 2026-12-26 |
| Claude | The last small points of the audit: practice for thin textbook sections, proof problems, one corrected key; and a read-only scan for sections that only house a card | [#825](https://github.com/Almond200/CompMath2.0/pull/825) to [#827](https://github.com/Almond200/CompMath2.0/pull/827) | 2026-12-26 |
| Claude | The technical, learning and cleanup audit, and its fixes | [#810](https://github.com/Almond200/CompMath2.0/pull/810) to [#824](https://github.com/Almond200/CompMath2.0/pull/824) | 2026-12-26 |
| Claude | The follow-up audit by the owner's friend: each finding checked, and what holds fixed | [#807](https://github.com/Almond200/CompMath2.0/pull/807) and [#808](https://github.com/Almond200/CompMath2.0/pull/808) | 2026-12-26 |
| Claude | Brief solutions, with the full treatment, for the 232 problems that had none anywhere | [#803](https://github.com/Almond200/CompMath2.0/pull/803), [#804](https://github.com/Almond200/CompMath2.0/pull/804), [#805](https://github.com/Almond200/CompMath2.0/pull/805) and [#806](https://github.com/Almond200/CompMath2.0/pull/806) | 2026-12-26 |
| Claude | The audit by the owner's friend: each finding checked, and what holds fixed | [#798](https://github.com/Almond200/CompMath2.0/pull/798) and [#799](https://github.com/Almond200/CompMath2.0/pull/799) | 2026-12-26 |
| Claude | Duke Math Meet 2023 to 2025 added; AMC and AIME problems link to the AoPS solutions | [#797](https://github.com/Almond200/CompMath2.0/pull/797) | 2026-12-25 |
| Claude | The 2026 papers: Duke Math Meet added, Math Prize for Girls checked against its official solutions, HMMT November rated from its results | [#794](https://github.com/Almond200/CompMath2.0/pull/794) | 2026-12-25 |
| Claude | A walk through the app as a student, mending what got in the way | [#792](https://github.com/Almond200/CompMath2.0/pull/792) and [#793](https://github.com/Almond200/CompMath2.0/pull/793) | 2026-12-25 |
| Claude | The figure pass, second round: Geometry I to III, and the visual problems of algebra, combinatorics and number theory | [#789](https://github.com/Almond200/CompMath2.0/pull/789), [#790](https://github.com/Almond200/CompMath2.0/pull/790) and [#791](https://github.com/Almond200/CompMath2.0/pull/791) | 2026-12-25 |
| Claude | The documentation brought up to date: the Markdown files checked against the app, and the false "216 of 793 cards" removed at its source | [#787](https://github.com/Almond200/CompMath2.0/pull/787) and [#788](https://github.com/Almond200/CompMath2.0/pull/788) | 2026-12-25 |
| Claude | The contest finder reads a year that is still being typed | [#786](https://github.com/Almond200/CompMath2.0/pull/786) | 2026-12-25 |
| Claude | The card search index rebuilt, 60 new benchmark searches, and GitHub's checks on `main` | [#780](https://github.com/Almond200/CompMath2.0/pull/780), [#781](https://github.com/Almond200/CompMath2.0/pull/781) and [#783](https://github.com/Almond200/CompMath2.0/pull/783) | 2026-12-25 |
| Claude | The interface audit's remaining fixes, then browser checks for Flashcards, Quiz, the math tools, printing and Firefox | [#765](https://github.com/Almond200/CompMath2.0/pull/765) and [#766](https://github.com/Almond200/CompMath2.0/pull/766) | 2026-12-25 |
| Claude | Code clean-up: styles set twice, styles and code nothing uses, notes that point to the wrong place; one list of contest facts; one suggestion list for the search boxes | [#760](https://github.com/Almond200/CompMath2.0/pull/760), [#762](https://github.com/Almond200/CompMath2.0/pull/762), [#763](https://github.com/Almond200/CompMath2.0/pull/763), [#764](https://github.com/Almond200/CompMath2.0/pull/764), [#772](https://github.com/Almond200/CompMath2.0/pull/772) | 2026-12-25 |
| Claude | The 22 contest typos, checked against the official papers: 20 are the contests' own, 2 fixed | [#758](https://github.com/Almond200/CompMath2.0/pull/758) | 2026-12-25 |
| Claude | One style for the choice buttons in Practice and Arena; the new rule on checks | CHANGELOG | 2026-12-25 |
| Claude | A preview for every setting that can show one | CHANGELOG | 2026-12-25 |
| Claude | Quick content fixes: wrong lines, wording, study lists, card openings, Ceva outside the triangle | [#755](https://github.com/Almond200/CompMath2.0/pull/755), [#756](https://github.com/Almond200/CompMath2.0/pull/756) and [#757](https://github.com/Almond200/CompMath2.0/pull/757) | 2026-12-25 |
| Claude | Style pass: titles, dashes, contractions, American spelling, AM–GM, commas in large numbers | CHANGELOG | 2026-12-25 |
| Claude | Four fixes from the interface and storage audit: keeping saved progress, backups without Arena's storage, dropped connections, popups on Back | CHANGELOG | 2026-12-25 |
| Claude | The content review's fixes: ratings of ten contests, Volume I practice order, a way in for beginners, study lists, a marked first pass | CHANGELOG | 2026-12-24 |
| Claude | Small interface changes from the owner: black flags, one set of rules for links, Arena's starting choice, the Settings preview arrows | CHANGELOG | 2026-12-25 |
| Claude | The app's remaining issues: two tabs, loading failures, search addresses, browser checks on GitHub, small fixes, splitting `js/app.js` | CHANGELOG | 2026-12-24 |
| Claude | Topics a reader recommended: four new sections and five additions in the textbooks (CR-20) | CHANGELOG | 2026-12-24 |
| Claude | The figure pass, first round: Geometry I, II and III and about 240 visual problems of the other books ([guide](tools/curriculum/figures/pass/README.md)) | CHANGELOG | 2026-12-23 |
| Claude | Recent contests the archive lacks (2026 MMATHS and others), with keys, tags, ratings and follow-ups; then finding problems by their statement text | CHANGELOG | 2026-12-24 |
| Claude | Lessons in the main search | CHANGELOG | 2026-12-23 |
| Claude | App interface requests from the owner: buttons, the textbook chapter sidebar, Reset textbook (taken up as the owner asked) | [#586](https://github.com/Almond200/CompMath2.0/pull/586) | 2026-12-19 |
| Claude | The owner's second list of 2026-12-24: glossaries and indexes in six books; four subjects from the old books; 54 cards linked to lessons; topics in the main search | [#712](https://github.com/Almond200/CompMath2.0/pull/712), [#713](https://github.com/Almond200/CompMath2.0/pull/713), [#714](https://github.com/Almond200/CompMath2.0/pull/714), [#715](https://github.com/Almond200/CompMath2.0/pull/715) | 2026-12-24 |
| Claude | Optional lessons marked one way with one note, 13 problems moved, every section and chapter reference a link | [#694](https://github.com/Almond200/CompMath2.0/pull/694) | 2026-12-23 |
| Claude | References to earlier theorems and lessons as ordinary sentences, all twelve books | [#693](https://github.com/Almond200/CompMath2.0/pull/693) | 2026-12-23 |
| Claude | "About this lesson" and one Practice heading in every lesson, prerequisites tagged for all 812, who each book is for, wrong chapter references | [#691](https://github.com/Almond200/CompMath2.0/pull/691) | 2026-12-23 |
| Claude | The twelve textbooks replace the thirteen old ones in the app; the old ones move to `archive/old-textbooks/`; `#/preview` removed | #687 | 2026-12-23 |
| Claude | Final consistency audit of all twelve books: spelling, register, prompts, closes, reference cards, proofs, Optional markers, hints, order of difficulty ([findings](curriculum/reviews/consistency-audit.md)) | [#683](https://github.com/Almond200/CompMath2.0/pull/683), [#685](https://github.com/Almond200/CompMath2.0/pull/685) | 2026-12-23 |
| Claude | Textbook search: core elements, contest names, lessons by description, looser matching, at most 12 results | [#684](https://github.com/Almond200/CompMath2.0/pull/684) | 2026-12-23 |
| Claude | Combinatorics & Probability I, the whole book: C1.1 to C1.10, front and back matter, the Combinatorics & Probability I Review and the read-through ([findings](curriculum/reviews/C1-review.md)) | [#659](https://github.com/Almond200/CompMath2.0/pull/659), [#661](https://github.com/Almond200/CompMath2.0/pull/661), [#663](https://github.com/Almond200/CompMath2.0/pull/663), [#671](https://github.com/Almond200/CompMath2.0/pull/671) to [#682](https://github.com/Almond200/CompMath2.0/pull/682) | 2026-12-23 |
| Claude | Number Theory I, the whole book: N1.1 to N1.9, front and back matter, the Number Theory I Review and the read-through ([findings](curriculum/reviews/N1-review.md)) | [#656](https://github.com/Almond200/CompMath2.0/pull/656) to [#658](https://github.com/Almond200/CompMath2.0/pull/658), [#660](https://github.com/Almond200/CompMath2.0/pull/660), [#662](https://github.com/Almond200/CompMath2.0/pull/662), [#664](https://github.com/Almond200/CompMath2.0/pull/664) to [#670](https://github.com/Almond200/CompMath2.0/pull/670) | 2026-12-23 |
| Claude | Algebra I, the whole book: A1.1 to A1.10, front and back matter, the Algebra I Review and the read-through ([findings](curriculum/reviews/A1-review.md)) | [#643](https://github.com/Almond200/CompMath2.0/pull/643) to [#645](https://github.com/Almond200/CompMath2.0/pull/645), [#647](https://github.com/Almond200/CompMath2.0/pull/647) to [#655](https://github.com/Almond200/CompMath2.0/pull/655) | 2026-12-23 |
| Claude | Geometry I, the whole book: G1.1 to G1.9, front and back matter, the Geometry I Review and the read-through ([findings](curriculum/reviews/G1-review.md)) | [#630](https://github.com/Almond200/CompMath2.0/pull/630) to [#637](https://github.com/Almond200/CompMath2.0/pull/637), [#640](https://github.com/Almond200/CompMath2.0/pull/640) to [#642](https://github.com/Almond200/CompMath2.0/pull/642) | 2026-12-22 |
| Claude | Read of Geometry III (G3.1 to G3.12), N2.10 and N2.11 for teaching quality ([findings](curriculum/reviews/G3-review.md)); grading notes on a problem's own page | [#628](https://github.com/Almond200/CompMath2.0/pull/628), [#629](https://github.com/Almond200/CompMath2.0/pull/629), [#639](https://github.com/Almond200/CompMath2.0/pull/639) | 2026-12-22 |
| Claude | Final audit of the Volume I plans ([findings](curriculum/history/FLOW-REVIEW.md#cr-17--final-audit-of-volume-i-before-it-is-written-2026-12-22)); the five-minute limit on checks; full review of N2.1 to N2.9 ([findings](curriculum/reviews/N2.1-9-review.md)) | [#625](https://github.com/Almond200/CompMath2.0/pull/625), [#626](https://github.com/Almond200/CompMath2.0/pull/626), [#627](https://github.com/Almond200/CompMath2.0/pull/627) | 2026-12-22 |
| Claude | Records and rules brought up to date with the rules of 2026-12-22 (owner, 2026-12-22: "check if there are any loose ends in documentation and rules that haven't been updated") | [#624](https://github.com/Almond200/CompMath2.0/pull/624) | 2026-12-22 |
| Claude | Loose ends before Volume I: review of the N3 and A3 front and back matter, two CMIMC keys, the C3 records; then the new merge and check rules | [#622](https://github.com/Almond200/CompMath2.0/pull/622), [#623](https://github.com/Almond200/CompMath2.0/pull/623) ([findings](curriculum/reviews/N3-A3-matter-review.md)) | 2026-12-22 |
| Claude | Algebra III: A3.9, A3.10, front and back matter, the Algebra III Review and the read-through of the book, then the review of the four third volumes as a set ([log](curriculum/reviews/Volume-III-review.md)) | [#621](https://github.com/Almond200/CompMath2.0/pull/621) | 2026-12-22 |
| Claude | Number Theory III, the whole book: N3.1 to N3.9, front and back matter, the Number Theory III Review; N3.7 to N3.9 reviewed ([findings](curriculum/reviews/N3.7-9-review.md)) | [#614](https://github.com/Almond200/CompMath2.0/pull/614), [#621](https://github.com/Almond200/CompMath2.0/pull/621) | 2026-12-22 |
| Claude | Combinatorics & Probability III, the whole book: C3.1 to C3.11, front and back matter, the Review and the read-through ([findings](curriculum/reviews/C3-review.md)) | [#615](https://github.com/Almond200/CompMath2.0/pull/615), [#616](https://github.com/Almond200/CompMath2.0/pull/616), [#619](https://github.com/Almond200/CompMath2.0/pull/619), [#620](https://github.com/Almond200/CompMath2.0/pull/620) | 2026-12-22 |
| Claude | Algebra III rewrite, A3.1 to A3.8 (stopped at the owner's word; the rest finished in #621) | [#617](https://github.com/Almond200/CompMath2.0/pull/617) | 2026-12-22 |
| Claude | Number Theory III, full review of N3.1 to N3.6 ([findings](curriculum/reviews/N3.1-6-review.md)) | [#618](https://github.com/Almond200/CompMath2.0/pull/618) | 2026-12-22 |
| Claude | Geometry III, the whole book: G3.1 reviewed, G3.2 to G3.12, front and back matter, the Geometry III Review and the accuracy review of every chapter (handoff: PLAN-HISTORY.md, "Geometry III handoff") | PRs 592 to [#614](https://github.com/Almond200/CompMath2.0/pull/614) | 2026-12-19 |
| Codex | Verify the December 18 audit and fix confirmed progress, grading and interface issues | [#609](https://github.com/Almond200/CompMath2.0/pull/609) | 2026-12-19 |
| Codex | Algebra III drafts, A3.1 onward (stopped 2026-12-17 when the owner asked Claude to rewrite the whole book; replaced by the rewrite above) | `codex/algebra-iii-03` | 2026-12-17 |
| Codex | Geometry III from G3.2 onward (stopped 2026-12-17 when the owner handed the book to Claude) | none merged | 2026-12-17 |
| Codex | Tier III prerequisite and assessment audit ([notes](curriculum/history/PROGRESSION.md#second-review-of-the-required-lessons)) | [#581](https://github.com/Almond200/CompMath2.0/pull/581) | 2026-12-15 |
| Codex | Tier I prerequisite and assessment audit ([notes](curriculum/TIER-I-ASSESSMENTS.md#what-counts-as-independent-transfer)) | [#580](https://github.com/Almond200/CompMath2.0/pull/580) | 2026-12-15 |
| Codex | Completed the 2018 SMT review and mistake follow-ups | [#608](https://github.com/Almond200/CompMath2.0/pull/608) | 2026-12-19 |
| Claude | Final structure review of all twelve books, including the G3.2.3 citation | [#591](https://github.com/Almond200/CompMath2.0/pull/591) | 2026-12-17 |
| Claude | Flow review of Volume I to II to III in all four series: three passes ([report](curriculum/history/FLOW-REVIEW.md), CR-14) | [#587](https://github.com/Almond200/CompMath2.0/pull/587), [#590](https://github.com/Almond200/CompMath2.0/pull/590) | 2026-12-17 |
| Claude | Number Theory II: light finish, front and back matter, the Number Theory II Review, in-depth review of N2.10 and N2.11 | [#582](https://github.com/Almond200/CompMath2.0/pull/582) | 2026-12-15 |
| Claude | Faster checks: textbook answers re-checked only for the chapters a change touches | [#573](https://github.com/Almond200/CompMath2.0/pull/573) | 2026-12-14 |
| Claude | Catch `main` up with `codex/geometry-iii` (N2.2.3 phone fix; newest G3 plan kept) | [#571](https://github.com/Almond200/CompMath2.0/pull/571) | 2026-12-14 |
| Codex | Geometry III [G3.1 preview](curriculum/packets/G3.1.md), G2 boundary audit, 12-chapter plan with 81 sections, [pilot plans](curriculum/history/G3-PILOTS.md) and [24 competition checks](curriculum/history/G3-STRESS-TESTS.md) | [#565](https://github.com/Almond200/CompMath2.0/pull/565), [#566](https://github.com/Almond200/CompMath2.0/pull/566) | 2026-12-14 |
| Codex | Tier I redesign and exit forms | [#576](https://github.com/Almond200/CompMath2.0/pull/576) | 2026-12-15 |
| Codex | Tier I progression across four subjects | [#578](https://github.com/Almond200/CompMath2.0/pull/578) | 2026-12-15 |
| Claude | This file, and pointers to it from the rule files | #568 | 2026-12-14 |
| Codex | Algebra, Number Theory and Combinatorics & Probability III redesign | [#577](https://github.com/Almond200/CompMath2.0/pull/577) | 2026-12-15 |
| Codex | Tier III progression across four subjects | [#579](https://github.com/Almond200/CompMath2.0/pull/579) | 2026-12-15 |
| Claude | Content review of Algebra II and Combinatorics II, repeated issues fixed in every book, hints checked, a diagram for every visual problem (125) | #560, #562, #563, #567 | 2026-12-14 |
| Claude | Number Theory II, N2.10 and N2.11 | #567, #572 | 2026-12-14 |
| Claude | Number Theory II, N2.1 to N2.9 | #543, #544, #559 | 2026-12-13 |
| Claude | Geometry II, Algebra II, Combinatorics & Probability II | earlier PRs (CHANGELOG) | 2026-12-12 |

## Standing arrangements

They are in [CLAUDE.md](CLAUDE.md): branches, shared files and who writes the textbooks in "Branches and shared files"; pull requests, merging and the checks in "Publish a change"; problems found in the database in "Problems and answers"; a new book in "Textbooks". When a branch meets `main`, CONTRIBUTING, "Shared files and merges", says how to settle a conflict.

## Earlier arrangements (history only)

- **Until 2026-11-27:** both agents worked on the repository. Codex did problem-database audits (BMT, PUMaC and others) and the revision of the old textbooks; Claude did cards, the topic tree and the app.
- **2026-11-27 (D2):** Claude became the sole author of the new twelve-book curriculum (curriculum/REVIEW-NOTES.md §3).
- **2026-12-06:** Codex stopped, and Claude took over its open database questions.
- **2026-12-13:** Claude was the only worker.
- **2026-12-14:** Codex is working again, assigned Geometry III. This file was made the one record of the split.
- **2026-12-17:** Codex is no longer working on Geometry III; the owner gave the book to Claude after approving its plan.
