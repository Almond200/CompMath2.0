# Competition Math Reference

A searchable reference for AMC 10/12, AIME and olympiad training: 802 cards covering formulas,
methods, and patterns (562 formulas, 183 methods, 50 patterns); twelve textbooks (138 chapters); and a database of past contest
problems from 1950 to 2026, every one rated, most filed in a topic tree and linked to the cards their solutions
use, and most with their statements shown in the app. Every problem that isn't voided has a brief solution on its own page. **Special:Statistics in the app has the current counts;** where the app stands and what is open is in `PLAN.md`. How
the textbooks are planned and written is in `curriculum/README.md`.

Static, with no server or required deployment build. KaTeX 0.16.11 and its fonts are
vendored under `vendor/katex/`; statement scripts and semantic vectors load on demand from
the same site. The checked-in archive catalog is generated from the editorial sources.
A complete local copy can be served offline. A hosted page is not guaranteed
to work offline merely because it was visited once; external AoPS links require a connection.

For a numbered problem, enter its contest, paper or round and number in the main search. For example, `2019 bmt algebra p3`, `2019 BMT Algebra #3`, and `2019 bmt algebra 3` all find the third problem.

## Updating the archive

Edit the existing problem, rating, contest-paper and textbook sources. Run
`node tools/build-problem-catalog.cjs` after changing them, or use
`python3 tools/bump-versions.py --changed`. Commit the generated catalog, solution files
and updated URLs together. The repository checks catch stale generated files.

`js/data/problems/problem-aliases.json` maps known shared problems to a canonical slug.
Keep each appearance's slug for its URL, rating and answer key. Add a new alias only
when one organizer has used the same mathematical problem in two papers (CONVENTIONS §11).

## Practice a concept

The panel builds a set from a topic of the topic tree, or from a card. Search for the topic, choose a question count and difficulty, then generate an
untimed practice set. Difficulty offers **Any**, **Very easy**, **Easy**, **Medium**, **Hard** and
**Very hard**. Each level covers an Elo interval within your selected pool. **Any** includes all difficulties. Topic and Card sets draw matching problems you haven’t attempted first. If you ask for five and only two matches are new, those two come first, followed by three matching repeats. Each group is ordered from lower to higher Elo. An unanswered slot stays eligible as new. Working a recognized copy in another contest counts for both appearances. [Rating sources and selection](DIFFICULTY-RATINGS.md#selection)

Choose **Mixed subjects** for the whole pool, or choose a topic from the tree to include its descendants. Open the **Contests** selector to limit the sources. Multiple-choice questions show the options on the paper. AIME accepts integers from 000 to 999. Other typed answers use the format requested by the question, with a math keypad and preview. Answers save automatically on this device.
Save and exit and Back to Practice both preserve progress. **Resume a set** and **Finished sets**, below Contests,
contain unfinished and finished practice and mock sets respectively. Each group shows at most two rows,
with its own full-width **Show all / Show less** control.

**Finish and review** opens a results overview. Each result links to the submitted answer and any grading or source note. A problem's own page shows the same grading note under **Solution and topics**. A question with distinct accepted answers earns full credit for any nonempty subset of those answers. A question that asks for all values requires the full set. Self-check questions explain the issue and let you mark your answer. Voided questions are omitted from new topic and card sets and from the untimed score denominator. For an audited problem, expand **Mark your mistake** on an incorrect result in Practice or Arena. Selecting a different follow-up replaces the suggested activity or card.

In the review, **Next steps** opens with the problem's **Key idea** wherever one is written.

Almost every question is graded automatically. On 2027-01-01, 41 of the 19,677 were voided and 36 were left to self-check.

Sources, corrections and exceptions are recorded in the [short-answer audit](tools/answer-keys/short-answers.md) and [multiple-choice audit](tools/answer-keys/README.md).

Topic practice sets have no timer or timer setting. Export progress and Import progress include
saved practice and mock sets. When a set is both here and in the file, a finished set stays finished and an
answer that only one copy has is kept. If the two copies have different answers, both are kept, one named
"(other copy)". Clearing browser data removes the local copy.

## Mock a contest

A separate panel below Practice a concept lets you search for a **past paper** by name, round or year. Papers retain their original problem order. The **Generate a mock** mode offers AMC 8, AMC 10, AMC 12 and AIME formats, as hard as that contest's recent papers. It draws from the contest's own older papers, or from other contests with **Contests you choose**.

Generated mocks and past papers with a supported timed format use a countdown. The other past papers are untimed. The clock pauses when you leave or hide the page, and the set submits automatically at zero. [Mock generation, scoring and source details](MOCK-CONTESTS.md)

## Arena

Open **Arena** to estimate your starting Elo with 15 untimed placement problems. Use Save and exit to keep your current question, draft answer, and completed answers for next time. Placement presents one problem at a time and shows the current estimate as it adapts the next question’s difficulty. Arena compares each result with the problem's own Elo. The starting rating is an early estimate and applies to all four subjects.

After placement, choose one subject, a relative difficulty, and a set of 2, 3 or 5 problems. Easier targets about 200 Elo below the subject rating, with a minimum target of 0. At your level targets the next higher 50, and Harder is 150 above that. Arena picks problems within 100 Elo of the target when available and aims to balance the set average. Recent misses and second tries in Arena and Practice help it choose one fresh problem on a weaker topic when one fits the subject and difficulty. Use the numbered links to switch problems. Placement and rated sets allow two tries per problem and keep the submitted answer visible. Submitting a rated set grades saved answers and counts blanks as misses. A set also submits three seconds after its final problem is resolved. Arena shows the set name and the selected subject’s Elo change. The results and problem reviews use the same charts and explanations as Practice.

Each rated result changes the subjects the problem covers. First-try solves earn full Elo credit, and second-try solves earn half. Multiple-choice questions are discounted for guessing: a first-try solve earns half the usual gain, and a second-try solve costs 40% of what a miss costs. Arena serves multiple-choice questions only when no typed-answer question fits the difficulty band. A subject's rating settles after six correctly answered rated problems in that subject after placement. Overall Elo averages your three lowest subject ratings and stays an early estimate until all four subjects have settled. Placement and subject ratings have a 0 Elo floor.

Arena excludes previously opened or rated problems and known duplicate appearances recorded by the app. Expand a subject row to see recent results, its latest set’s Elo change and its rating chart. Both the overall and subject charts show dated ratings and the Elo change for the selected month, three months, year or all-time view. What to study gives recent misses and retries more weight, considers unanswered rated problems, and links directly to the saved Arena review. Arena and Practice show the answer breakdown for graded responses and separate unanswered problems. Open See all to filter recommendations by subject. Arena draws automatically graded problems with in-app statements by default. Settings → Arena can include automatically graded problems with external statements. Arena results, active sets and shared study activity live in IndexedDB. **Settings → Your progress** exports them and merges unique results on import.

## The parts of the app

> Formulas tell you what is true; Methods tell you what you can do; Patterns tell you what you
> are looking at; Problems teach you to connect the three.

Cards are formulas, methods or patterns; problems are separate database entries. Learn organizes
the material into textbooks and lists. The top bar has Arena, Reference (the three card spaces together), Learn and Practice.

| Space | Kind | Subtitle | Colour |
|---|---|---|---|
| **Formulas** | one fact: a theorem, identity or standard result | Theorems and identities | blue |
| **Methods** | one reusable move, made once you are inside a problem | Moves that make progress | teal |
| **Patterns** | one recurring problem shape, recognizable from the statement | Problem shapes to recognize | amber |
| **Learn** | textbooks (books, chapters, sections), the study lists, quizzes and flashcards | Textbooks, section by section | green |
| **Practice** | real contest problems | Real contest problems | purple |
| **Arena** | adaptive rated problems and personal progress | Track your rating over time | burnt orange |

A pattern *suggests* methods, a method *uses* formulas, and problems practise all three
(derived from their tags). The test that separates the middle two: a pattern describes a whole
problem you can recognize from its statement, a method describes a move you make inside one.
CONVENTIONS §0 has the full model.

**Pages.**

- **Front page** (no hash): the title, a strip with Arena, Reference, Learn and Practice, then a main
  column (Continue studying, Recommended for you, the Problem of the day, Recently opened, Newest
  cards, Practice at a glance) and a rail (Your progress, Textbooks, the Card of the day, Did you
  know?, Your library). On a phone it is one column, with Your progress and Textbooks right after
  Continue studying.
- **No main page for Formulas, Methods or Patterns.** `#/formulas`, `#/methods` and `#/patterns`
  (and the switcher buttons) open the subject last visited in that space, Geometry the first
  time. The small "i" beside the space's name in the sidebar opens a centered dialog, like
  Filters, with what the space is for and what was recently opened in it.
- **Subject pages** (`#/formulas/geometry`, `#/methods/algebra`): one scrolling page, every group
  (a formula topic, a method group, a pattern family) under its own heading and one-line
  `blurb`. A group's address (`#/formulas/geometry/circles`) opens the subject at that heading;
  so do the sidebar's group links. The sidebar shows only the current space; clicking the open
  subject's header folds it.
- **Problem pages** (`#/problem/<slug>`): the statement with its figures (a contest whose statements
  the app may not show links to its paper) and the link to its source, then "Solution and topics",
  opened and closed with Show and Hide beside its heading: the topic, the difficulty, any figure we
  drew, the solutions with the cards they use (Pattern, Method, Formulas), and the textbook sections
  for studying more. Beside it stand the problems before and after it in the paper.
- **Learn** (`#/learn`) opens with the twelve textbooks: Algebra, Geometry, Number Theory, and
  Combinatorics & Probability, each in three volumes. Below them,
  Lists holds your own lists and the built-in study lists. Use the green + to create a list.
  On its page (`#/list/<id>`), you can add a description under the title and search for cards.
  With eight or more cards, **Auto sections** organizes the list automatically; later additions wait under
  **New cards** until **Update sections**. **Make sections** opens the section editor, with drag/move, search,
  selection and Undo/Redo. **Edit sections** reopens it; **Hide sections** sets its sections aside for reuse.
  **Export** saves a list, including its sections; the green + also imports exported lists.
  A list with named sections has an **On this list**
  sidebar. Its page tools follow the same setting as card pages. A book's contents (`#/learn/<book>`)
  list its front pages, chapters, Review and back pages (glossary, theorem index, subject index, sources), with
  **Show sections and examples** for the detailed view. A section explains an idea with theorems, worked Examples and
  Checkpoints, then gives Practice Problems with an answer box and a solution. Each chapter closes with a summary,
  Review Problems and Challenge Problems. **Search this book...** finds chapters, sections, theorems,
  examples, problems by contest name, glossary terms and index entries, with small typos forgiven. The line above every page
  has an **All textbooks** link (CONVENTIONS §14).
- **Practice** (`#/practice`): build an untimed topic or card set, search past papers, generate a timed mock or browse contest years. The search command `Special:Random/Problem` opens a random problem. Resume a set and Finished sets show saved progress. Finish and review asks for confirmation only when an answerable question remains unanswered. Active answers have a small Clear answer button. A contest year (`#/problems/aime/2024`) opens as a plain page with a link
  back; on a phone its years are a menu between arrows, with a toggle between the year's papers.
- **Search** results are one list in order of relevance (formulas, methods, patterns, problems
  and study lists, each labelled), shown full width with no space highlighted. So are tag pages
  and special pages. A query naming a paper without a problem number ("2025 AIME I") leads with
  a CONTEST result that opens that paper (`#/problems/aime/2025/aime-i`). A textbook named in
  the query ("Algebra 2", "geometry textbook") is a BOOK result listing its first chapters. Textbook sections are found by
  title, by what they teach and by their text, typos and plain descriptions included: the best one
  follows the card or two the query names, and at most two more come a few cards later. They come
  first when the query says "lesson", "section" or "chapter" (or is a section number such as C2.5.3). Their results show their place as a breadcrumb, as cards do.
The browser loads the reference shell first. Textbook contents use a small generated summary, and opening a section fetches its chapter. Searching within a book fetches that whole book. The contest catalog loads when a page needs it or the problem of the day comes into view.
Run the startup browser check with `COMPMATH_URL=http://localhost:8688 CHROME=/usr/bin/chromium node tools/check-startup.cjs`.

## Structure

Start with `CLAUDE.md` and `PLAN.md` (`TOPIC-TREE.md` holds the topic tree and its rules). `PLAN.md` is the one place that says where the app stands and what is open; it is updated after every major change, so a new chat can pick up from it.

```
index.html                     HTML fallback, startup scripts, and versioned on-demand assets
reference/index.html           quick formula sheet in plain HTML
manifest.webmanifest, icons/    the name and icons of the app on a phone's Home Screen
vercel.json                    Vercel publishes main only, no other branch
css/styles.css                 theme, layout, card and diagram styling
css/textbooks.css              what the textbooks' pages need beyond it
js/app.js                      start-up, routing, sidebar, home and card pages, and the search engine
js/card-face.js                a card's face: figure labels, badges, formulas fitted to the width
js/asymptote.js                copying a figure as Asymptote code
js/settings-page.js            the Settings page, its preview, and the progress file
js/practice-page.js            Practice: sets, mocks, answers, results and study suggestions
js/learn-search.js             the textbook shelf, the card drawer, and what search finds besides cards
js/list-editor.js              saved lists: automatic sections, their pages and the section editor
js/contest-facts.js            one row per contest: color, group, short name, time, statements, archive
js/contest-pages.js            contest and year pages, problem statements, written solutions
js/special-pages.js            special pages and the special: commands
js/asset-loader.js             loads a textbook, a contest or a tool's files when a page needs them
js/suggest-list.js             the suggestion list under a search box: keys, pointer, screen readers
js/ui-icons.js                 shared font-independent SVG UI symbols
js/accessibility.js            shared radio/tab keyboard behavior, skip navigation and motion helpers
js/data/geometry.js            formula cards, one file per subject
js/data/algebra.js
js/data/number-theory.js
js/data/counting.js
js/data/patterns.js            the Methods and Patterns books, one section each
js/data/details/*.js           long write-ups, keyed by card id
js/data/examples-supplement.js worked examples, keyed by card id
js/data/diagrams/*.js          computed SVG figures, keyed by card id
js/data/problems/problem-db.js contest problem database: tags, strategies and topic-tree nodes
js/data/problems/difficulty-ratings.js  every problem's Elo value (from LIVE, official results or author estimates)
js/data/problems/answer-keys*.js  the answer to every graded problem, with voided questions and grading notes
js/data/problems/review-guidance.js  the key ideas and Mark your mistake follow-ups (source, read only by tools)
js/data/problems/reviews/      the same follow-ups, one file per contest year, generated with the catalog; the app loads these
js/data/problems/contest-papers.js  the official paper and solution addresses
js/data/problems/contests-planned.js  contests shown as Coming soon (none now)
js/data/problems/problem-catalog.js  one record per contest appearance, generated by tools/build-problem-catalog.cjs
js/data/problems/solutions/    our brief solutions and textbook places, generated with the catalog
js/problem-catalog.js          reads that catalog, for every page that shows a problem
js/contest-sources.js          reads contest references and archive addresses (used by the catalog build)
js/practice-topics.js          which problems belong to a topic of the tree
js/problem-search.js           finds a problem by its contest, year and number
js/problem-difficulty.js       five Elo intervals within the chosen pool, and uniform random selection
js/mock-contests.js            full-paper catalog, recent Elo curves, generation and scoring
js/practice-sessions.js        saved topic/mock sets, answer grading and active-time clocks
js/data/problems/mock-extras.js  ten separately attributed HMMT prompts/answer values
js/data/topic-tree.js          the topic tree, generated from TOPIC-TREE.md by tools/build-topic-tree.py
js/textbooks.js                the textbooks (Learn): pages, answers and book search
js/textbook-progress.js        the textbooks' saved progress
js/study-sets.js               Quizzes and Flashcards (Learn): their panels, See all, the page before a set, and the set
js/data/study-sets.js          their questions, answers and formulas
js/data/study-figures.js       the drawings on their cards and questions
js/arena.js, js/arena-view.js  Arena: its ratings and choice of problems, and its pages
js/learning-activity.js        one record of what was practised, across Arena, Learn and Practice
js/study-storage.js            saved study activity (IndexedDB), shared by Arena and Practice
js/keep-progress.js            asks the browser to keep saved progress, and reminds the reader to export it
js/tab-sync.js                 keeps two open tabs in step
js/data/textbook-summary.js    each section's opening, cards and topics, generated from the chapter files
js/plain-math.js               shows formulas typed in plain text (key ideas, follow-ups, grading notes)
js/learn-answer.js             answer comparison
js/lesson-search.js            ranks the textbook sections in the main search
js/problem-text.js             finds a problem by the words of its statement in the main search
js/data/lesson-index.js        what it knows about each section, generated by tools/curriculum/build-lesson-index.cjs
js/data/curriculum/            the textbooks: shelf.js (generated), and per book its chapter files, figures, matter.js and review.js
curriculum/                    the textbooks' specification, tracker, batch plans and packets (start at curriculum/README.md)
tools/curriculum/              its checks (spec, shelf, summary, chapters, matter, pages), figure scripts and verification scripts
js/data/topic-homes.js         every card's home node in the topic tree (hand-written)
js/data/problems/geometry-problems.js, extra-problems.js  our own practice questions, keyed by card id
js/data/problems/statements/   problem statements by year, loaded on demand
js/data/problems/figures/      the statements' SVG figures
js/data/new-cards.js           the batches Special:NewCards lists
js/data/did-you-know.js        facts written for the Did you know? panel, each tied to its card
js/math-tools.js               the interactive "play with it" widgets on non-geometry cards
js/recurrence-solver.js        the solver for first-order linear recurrences
js/mass-balance.js             the balancing plate for mass points
js/geo-interactive.js          draggable geometry widgets
js/search-semantic.js          semantic channel (loads js/data/search-vectors.*)
js/data/built-in-lists.js      curated study lists: routes, configurations, curiosities
js/data/connected.js           the Connected formulas rows on broad cards
docs/history/                  records of finished work: old plans, changelogs, who did what, audits and settled questions
docs/ODD-RATINGS.md            ratings that look way off, listed and not changed
docs/PUBLISHED-RESULTS.md      which contests published how many students solved each problem
archive/old-textbooks/         the thirteen earlier textbooks, kept but not loaded by the app
lab/                           the experimental Formula Web + its data loader
tools/build-search-index.py    offline: rebuilds the embeddings and glossary
tools/patch-search-index.py    the same for new and edited cards only, when the model cannot be downloaded
tools/search-eval.html         search relevance harness (?set=probe and ?set=probe2: two harder sets to explore with)
tools/curriculum/check-stars.cjs  textbook problems whose rating and stars disagree, to look at by hand
tools/validate-problem-db.js   checks every problem's card and topic ids resolve
tools/scan-conventions.py      the census behind CONVENTIONS.md; fails on a broken rule
tools/check-diagrams.py        every figure fits its canvas and no two labels collide
tools/check-labels.py          as rendered in Chrome: no label sits on a dot, a line or another label
tools/check-accessibility.cjs  browser checks for keyboard access, contrast, motion and target sizes
tools/check-ui-icons.cjs       browser checks for SVG centering and icon interactions
tools/check-links.cjs          browser check that every kind of link underlines or changes its box on hover
tools/check-practice-actions.cjs browser checks for finish confirmation and answer clearing
tools/label-audit.html         the page check-labels drives; #show draws every offending figure
tools/check-study-sets.cjs     computes every quiz answer and flashcard formula on Learn again
tools/check-study-look.cjs     measures every flashcard in a browser: one size, and its content fits
tools/check-lists.py           list ids resolve, every route is complete, Connected formulas resolve
tools/check-topics.py          every card carries a topic chip, and no subsection title awards a wrong one
tools/check-lab.sh             parse-checks the inline script of each lab page
tools/build-topic-tree.py      builds js/data/topic-tree.js from TOPIC-TREE.md (--check: in step)
tools/check-topic-tree.js      the tree is well formed, every card has a home, problems' tree tags are valid
tools/check-statements.py      every statement key and figure resolves, the credit header is present
tools/find-duplicate-forms.py  lists formulas stated on two cards (a report, not a gate)
tools/jsc-node                 stands in for macOS jsc under Node, for the JS checks
tools/check-md-links.cjs       every link between the Markdown files leads to a file and a heading that exist
tools/old/                     scripts from finished work, not part of any check
tools/gates.sh                 runs every gate above but check-labels, in order, stopping at the first failure
tools/bump-versions.py         bumps ?v= in index.html for changed files (--changed) and syncs the lab pages
tools/check-devices.cjs        phones, tablets and large screens in every installed browser engine: a light look at eleven kinds of pages
tools/compare-pages.cjs        the app before and after a change, page by page: blocks that moved, appeared or disappeared
tools/check-pages.js           browser check of pages: KaTeX errors, broken links, overflow, at 1280 and 375, light and dark
tools/add-cards.py             inserts a batch of new cards with write-ups, examples and registrations
tools/add-to-list.py           adds cards to a section of a built-in list and keeps its blurb's count true
tools/add-problems.py          adds a contest round, or finishes problems that are already in the app (--finish)
tools/untagged.js              problems without a brief solution, newest paper first (only voided ones are left)
tools/curriculum/answer-rule.cjs  what a typed answer in a book must obey (check-chapters, check-matter)
tools/check-twins.cjs          one question in two papers: unlinked copies, and copies filed differently
tools/near-twins.js            AMC 12 problems whose statement nearly matches a written AMC 10 one
tools/show.js                  prints problem statements by slug
tools/practice-set.js          writes problem entries from a JSON file of edits
tools/add-tag.js               adds a card to problems and to their AMC 10/12 twins
tools/few-tags.js              problems by number of cards cited, with strategies and LIVE hints
tools/practice-gaps.js         cards under two practice problems (--check is a gate)
tools/check-problems.sh        the quick checks for problem data, and that textbook math fits a phone; run it before merging problem data
tools/import-live-ratings.py   takes LIVE's ratings for AMC, AIME and AHSME problems, moved by tools/contest_levels.py
tools/hmmt-results.py          rates HMMT problems from the official solve counts
tools/pumac-results.py         the same for PUMaC, 2015 to 2025 (--undo puts the old ratings back)
tools/published-results.py    rates the papers that published percents or counts (AMC 2009 to 2011, Pascal/Cayley/Fermat from 2015, SMT 2012)
tools/contest_levels.py        moves a whole contest on the rating scale, with its old ratings kept (--undo NAME)
tools/rescale-ratings.py       the one-time move of ten contests' estimates to the AMC scale (--undo puts them back)
tools/fetch-live-statements.py fetches AMC and AIME statements and figures (with choice_layout.py and manual_statements.py)
tools/fetch-answer-keys.py     imports the AMC and AIME answer keys, after matching the statements
tools/statements/              turns contest papers into statements; see its README
tools/build-problem-catalog.cjs builds the problem catalog and review guidance the app loads
tools/build-problem-text-index.cjs builds the word index for finding a problem by its text
tools/tree-audit.js            filings in the topic tree to look at by hand (also tree-risk-audit.cjs, tree-structure-report.cjs)
tools/audit-problem-tags.py    tags whose card the problem's strategy never uses
tools/live-gaps.js             problems whose LIVE concept names a card they don't cite
tools/practice-card.js         the problems that cite a card (also practice-file.js, practice-scan.js)
tools/build-cross-links.py     proposes links between cards inside the write-ups
tools/sync-lab-versions.py     gives the lab pages the version numbers of index.html (bump-versions.py runs it)
tools/live-cache/              LIVE's concept tags for every paper (hints only, never a source of tags)
```

The other `tools/check-*.cjs` files each check one part of the app, most of them in a browser: the first lines of each file say what it covers, and `node tools/browser-checks.cjs` runs the browser ones.

When to run a check is in CLAUDE.md, "Publish a change"; which check covers what is in CHECKS.md and CONVENTIONS §7. Each gate exits non-zero on a finding.

A card's write-up, examples and diagram are all keyed by its id in flat maps, so **moving a
card between files only moves the card object**; nothing else needs to follow it.

## Adding a card

```js
{
  id: "unique-kebab-case-id",
  name: "Display Name",
  type: "method",                            // omit for a formula; "method" or "pattern"
  subject: "geometry",                       // required on method/pattern cards
  latex: String.raw`a^2 + b^2 = c^2`,        // String.raw: no backslash-escaping needed
  description: String.raw`Prose; inline math with $...$ works.`,
  keywords: ["search", "terms", "here"],
  importance: "high",                        // high | medium | low | lower | lowest  (lowest = never used on a contest; lower = marginal use)
  tier: "AMC",                               // AMC | AIME Early | AIME Late | Olympiad
  level: ["MATHCOUNTS", "AMC10", "AMC12", "AIME", "Olympiad"]   // any subset
}
```

Use `tools/add-cards.py`, which inserts the card and registers it. The rules for every field, the write-up, the example and the figure, and the checklist for a finished card, are in [CONVENTIONS.md](CONVENTIONS.md) §1 to §6.

## Uploading to GitHub

The steps are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Changelog

[Read the project changelog](CHANGELOG.md).
