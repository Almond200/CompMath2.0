# Competition Math Reference: status and plan

**A new chat starts here.** Read "Current state", then "The road ahead". This file says what to do and in what order, and nothing else:
- how things are done: `CONVENTIONS.md` (§13 holds the rules that used to live here);
- what changed and when: [the project changelog](CHANGELOG.md);
- approvals waiting on the owner: `QUESTIONS.md`;
- what each textbook, chapter and section contains: `curriculum/README.md`;
- the topic tree draft and its plan: `TOPIC-TREE.md`.

**The handoff rule.** After every major change, every finished step, and the start of every new step: update "Current state", add an entry to `CHANGELOG.md`, commit and push.

## Current state (updated 2026-12-23)

**Start here (for a new chat, 2026-12-24).** *Where things stand:* **the twelve textbooks are live in the app** (owner, 2026-12-23): they are the Learn section, and the thirteen old ones are in [archive/old-textbooks/](archive/old-textbooks/README.md), not loaded or linked. The preview is gone. All three volumes are approved (Volumes I and III "for now", owner, 2026-12-23). *Running:* the owner's list of 2026-12-24, in this order: (a) the topics a reader recommended, **done** ([CR-20](curriculum/FLOW-REVIEW.md), 821 sections); (b) the figure pass (3 below), **mostly done**; (c) add recent contests that the archive lacks (2026 MMATHS and others) with everything that goes with them, and a Mark your mistake follow-up for every edited problem that had none, **done**: 2026 MMATHS, 2026 BMT, 2024 PUMaC and the 2026 Pascal, Cayley and Fermat are in, and 223 older corrected problems got a follow-up (`tools/add-problems.py` does the entries, its header explains the format; the 2026 PUMaC and SMT are not posted yet); (d) find a problem by its statement text in the main search, **done** (CONVENTIONS, "Problems by their text"). *The owner's second list of 2026-12-24 is done:* fuller glossaries and indexes, four subjects the old books had (G1.5.6, G1.9.3, A3.9.2, G2.8.6), 54 cards linked to lessons, and topics in the main search (CONVENTIONS, "Topics in the main search"). *Nothing is running.* *Newest features:* a note under every solution, the list editor's own address, hover captions off by default, and lessons in the main search (CHANGELOG). *What is left:*
1. Done: the owner's review of Volumes I and III, and the last look at the flow between the volumes ([CR-19](curriculum/FLOW-REVIEW.md)).
2. **Done 2026-12-24:** what the old books had that is truly important, and the cards. What was left out on purpose, and why, is in [curriculum/WRITE-LATER.md](curriculum/WRITE-LATER.md). A proof-writing book is **not wanted** (owner, 2026-12-24).
3. The figure pass, **last in priority and not started again** (owner, 2026-12-24). Most of it is done: all of Geometry I, II and III had a pass, and about 240 visual problems of the other books. A second look on 2026-12-24 found that it is not complete: by a rough estimate 150 to 200 items could still use a figure. The biggest gap is G2.2 to G2.6, then G1, G3, A1.5, A1.6, A2.6, A2.21, C1.7, C1.8, C2.11 and C3.7, then N2 and N3. `node tools/curriculum/figures/pass/nofig.cjs <chapter>` lists the items without one; [the guide](tools/curriculum/figures/pass/README.md) says how to draw them. In the same pass, check the captions that name a color ("blue", "red"): a figure's colors follow its subject, so some name the wrong one.
4. **Done 2026-12-24:** the glossaries and subject indexes of A1, A3, C1, C3, N1 and N3 now meet AUTHORING-STANDARD §15.1 (80 to 88 terms and 234 to 251 index entries each).
5. Done: the smaller findings (long card lists in nine Volume II closes, proofs in G2.9 and G3.4, a G3.9 hint), and a note under every solution (AUTHORING-STANDARD §7).
6. **Done 2026-12-24: the app's remaining issues**, found by a review of the whole app and fixed at the owner's word; `CHANGELOG.md` has the parts. `js/app.js` is split into nine files (CLAUDE.md, "The app's code"). *Not wanted (owner, 2026-12-25):* separate screen reader descriptions for the 2,229 figures in contest statements; they keep "Figure for the problem".
7. **Done 2026-12-24: the content review's fixes** (owner, 2026-12-24): the small text fixes (done), the ratings of ten contests on the AMC scale (done), Volume I's practice order and every book's rating bands (done), a clear way in for AMC 8 beginners (done), the Core lists and AMC routes in learning order (done), and marks beside the textbooks' problems: essential, hard, very hard (done in all twelve books). *Settled by the owner:* a hard first example is fine, since a textbook has to push the reader; explanations for the archive's other problems are long-term work.
8. **Done 2026-12-25: quick content fixes, part 1** (owner, 2026-12-25): three wrong lines, wording, study lists, 69 card openings, and Ceva's Theorem with P outside the triangle. *Under way:* the typos in 22 contest statements, checked against the official papers (a typo in the paper stays, any other is fixed): 7 checked, 2 fixed; the 15 left are BmMT 2019 Individual 14 and 2022 Individual 19, PUMaC 2009 Combinatorics A1 and B2, 2010 Algebra B2, 2014 Combinatorics A8, B4 and B8, 2008 Cayley 19 and Pascal 23, 2013 Lehigh 15, SMT General 2018 #24, 2020 #12 and 2022 #22, and 2016 Utah State Senior 40. *Next in the owner's queue for content:* the style pass (apostrophes, dashes, contractions, number commas, American spelling). *Owed:* rebuild the card search index, since 69 descriptions changed.

*How to work:* start no work the owner has not asked for, and never resume after a usage limit unless the owner says so (CLAUDE.md, Standing preferences). Write and edit to AUTHORING-STANDARD (§16 for house style), check only what a change touches, push, open a pull request with a description, merge it yourself, and look at GitHub's checks once afterwards.

Finished work is in [PLAN-HISTORY.md](PLAN-HISTORY.md); there is no need to read it first. When a step here is done, move its entry there and keep this section to about a page.

## The road ahead: the Learn track

The model (the owner's blueprint, "Learn + Practice for Competition Math Reference"): **Reference** (the cards) stores the mathematics, **Learn** organizes how a student acquires it, and **Practice** is for solving problems on your own.

**Limits every step keeps (standing preferences):**
- no global problem search, no general in-app find, no hints, no level filter; the explicitly requested book-scoped chapter search is implemented; the one exception for hints is the new textbooks' hard problems (owner, 2026-11-29; `curriculum/AUTHORING-STANDARD.md` §14);
- one fact, one home for the reference: the cards stay the compact statement of each fact; a lesson may define, derive and prove what a coherent explanation needs, links the canonical card, and never copies its text;
- every number checked by computation;
- a lesson problem is chosen because its written route uses the lesson's cards, never because of tags alone or LIVE's concepts.

**The current work (updated 2026-12-23): the new twelve-book curriculum** (`curriculum/README.md`; "Current state" above). The old textbooks' track below is history: those books were retired on 2026-12-23. The problem diagnostics are paused since 2026-12-06. Where the order stands:
1. Volume II (Geometry II, Algebra II, Combinatorics & Probability II, Number Theory II): done, approved by the owner (2026-12-05 and 2026-12-17).
2. Volume III (Geometry III, Algebra III, Number Theory III, Combinatorics & Probability III): done (2026-12-22) and live, waiting for the owner's review.
3. Volume I, in the order G1, A1, N1, C1, then stop (owner, 2026-12-20): all four are complete (2026-12-23) and live, and wait for the owner's review.
4. The release: all twelve books replaced the old ones in the app (owner, 2026-12-23).
5. The final consistency audit of all twelve books (2026-12-23): done ([findings](curriculum/reviews/consistency-audit.md)). What is left is the list under "Start here" at the top of "Current state"; the figure pass started on 2026-12-23.

**Estimated rating for each book (owner, 2026-12-17 and 2026-12-23): done.** It is "Who this book is for" on each book's How to Use This Book page.

### Open steps

The topic tree and the added contests (steps 0 to 2 of the old order of work) are done; their procedures are in [PLAN-HISTORY.md](PLAN-HISTORY.md), "The order of work". What the owner may still take up:

3. **Polish the experience.** Review search, navigation, readability and mobile usability across Learn, Formulas, Methods, Patterns and Practice. Follow real study paths between spaces, including a reader returning to an open solution or following a card to its lesson.
4. **Consider small study features.** Practice a topic now has locally saved sessions and a problem-by-problem review interface, with automatic grading and no timer; the owner-requested Practice a contest adds timed past papers and generated mocks (MOCK-CONTESTS.md). Remaining possibilities include reviewing study history and sharing lists. Practice sets should help readers choose and work through problems at their own pace. Competitive contests, rankings and account systems are outside this roadmap.

### The tagging pass (T3): the procedure (owner, 2026-11-06)

**Be critical, not passive (owner, 2026-11-07).** Look for errors in every problem's strategy, tags and filing. When nothing really fits, say so (a `QUESTIONS.md` row) rather than settle for the best-fitting tag or node; a near miss is recorded, never hidden.

One problem at a time, a paper at a time, newest papers first (they are the most practised), the AMC 10 and 12 twins of a year together, then the AIME, then the AMC 8. For each problem:

1. **Read** the statement and the written strategy. If the strategy is wrong or a number in it is off, fix it (every number checked by computation).
2. **File it in the tree.** `tools/tag-review.js` shows the problem's cards and their home nodes as proposals; never accept a proposal without reading the problem. Choose one to three nodes, the most specific that describe it; twins on the AMC 10 and 12 get the same nodes. The nodes go in a `tree` field on the problem's entry in `problem-db.js`.
   - If a broad node fits but a more specific branch would describe a recurring kind of problem better, propose that branch too (a `QUESTIONS.md` row, as below), and file under the broad node meanwhile (owner, 2026-11-07).
   - If no node fits and the kind of problem clearly recurs (the archetype rule, about five or more problems), add a row to `QUESTIONS.md`, "Topic-tree candidates from the tagging pass" (next TQ-number), and file the problem under the nearest broader node meanwhile. A kind seen once is not a candidate.
3. **Check the card tags** (`formulas`, `trickFormulas`): a card goes on only where the written route really uses it (standing rule), and a wrong tag comes off.
   - A formula, method or pattern the route uses that **is** in the app but not tagged: add the tag (on both twins).
   - One that is **not** in the app: add a row to `QUESTIONS.md`, "Candidate new cards from the practice pass" (next P-number, at the top), even when it is a somewhat fringe configuration (pattern) or step (method), so the owner can judge its importance (owner, 2026-11-06; for this pass this replaces the earlier pre-filtering by importance). The row names every problem seen so far that needs it, which is the evidence for its importance, and states the fact or move without referring to the problem (CONTRIBUTING, "Recording missing coverage": one problem's move is a worked example, not a card). Results never used in contests (Dirac, the Prime Number Theorem estimate) still stay out. The problem cites the nearest card meanwhile.
4. **Draw a missing figure.** When the statement shows no figure and one would really help, mostly geometry and geometric probability (the region whose area is the probability), draw it in `js/data/diagrams/problem-diagrams.js` with the geometry kit: every point constructed from the problem's own numbers and an `ok` self-check. Be reasonable: a short computation that needs no picture gets none, and a statement that already prints a figure never gets a second (the statements gate enforces it).
5. **Audit the paper** with `node tools/tree-audit.js "<paper>"`: it lists filings on a broad parent node and card homes the filing does not cover. Read each prompt against the problem; most are tools used in passing, some are a missing topic. It cannot see a central idea that no cited card points to, so the reading in steps 1 to 3 stays the main check (an outside review found such a miss, symmetry in 2025 AMC 10B #21).
6. **Hand off** about every 25 problems (standing preference): update "Current state" and `CHANGELOG.md`, commit and push. `QUESTIONS.md` rows are batched for the owner, never asked one at a time.

Revisions to the request, and why: the topic nodes live on the problem entries (one fact, one home) rather than in the tree file; proposals from card homes make filing fast but are always read, because a card's home is only a guess about a problem; and a fringe candidate is written down rather than filtered, but with its list of problems, so the owner sees at once whether it recurs.

The lab migration remains on hold. Lessons, chapters and books are in the main search (owner, 2026-11-06 and 2026-11-07), as a second tier after the cards named for the query; book-scoped chapter search stays separate.

## Where things are

- Project: the current repository checkout, on the branch the session names. Paths vary by environment; `~/Downloads/competition-math-reference` is the previously recorded Mac location.
- Code and data: a static JS site with `js/app.js` and the area files beside it (README.md lists them), `css/styles.css`, data in `js/data/`, write-ups in `js/data/details/`, and the gates in `tools/` (`./tools/gates.sh` runs them; the list is in `CLAUDE.md`).
- Recorded deployment addresses (availability is not checked by repository gates): https://almond200.github.io/CompMath2.0/ (repo `Almond200/CompMath2.0`) and https://competition-math-reference.vercel.app/.
- Helpers: `tools/add-cards.py`, `tools/add-to-list.py`, `tools/add-tag.js`, `tools/bump-versions.py --changed`, `tools/check-pages.js`, `tools/practice-scan.js`, `tools/show.js` (README, Structure).
- The new curriculum: the specification, tracker, batch plans and packets in `curriculum/` (start at `curriculum/README.md`); the books' data in `js/data/curriculum/` (chapter files, `matter.js`, `review.js`, figures); the app's code for them, `js/textbooks.js`; the curriculum tools in `tools/curriculum/` (checks, figure scripts, verification scripts).
- LIVE's concept tags are in `tools/live-cache/`. Use them as hints only.
- Plain writing goes ahead without asking. The owner is asked only about new cards, judgment calls in `QUESTIONS.md`, and real choices.
