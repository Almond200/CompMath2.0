# CONVENTIONS §14 as it stood for the thirteen old textbooks (replaced 2026-12-23)

## 14. Learn: books, chapters, lessons and problem sets (PLAN step L3, 2026-10-31; revised through the seventeenth chat)

The rules for the Learn space. What each book, chapter and lesson holds is in `LEARN-OUTLINE.md`; the plan is `PLAN.md`; the owner's decisions are LQ1 to LQ10 in `QUESTIONS.md`.

**The shelf** (`js/data/learn/shelf.js`) is generated from `LEARN-OUTLINE.md` by `tools/build-learn-shelf.py`, and is never edited by hand.
- A book's parts are `#### Part: Foundations` headings (and so on) inside its `## Book:` section; each chapter after one carries that `part`, and the contents page shows the part as a heading.
- A lesson's tag is either `(Core)` after its title, or the second column of a four-column lesson table (`| L1.2 Exponents and radicals | Core | cards | count |`).
- Chapter codes may have two digits (L10, R10, S12).
- It holds the book ids, the chapter codes, titles and levels, and the lesson codes and titles.
- `gates.sh` fails when it drifts from the outline.
- A lesson's title is changed in the outline, then the shelf is rebuilt.
- No chapter or lesson title names the AMC 10 or AMC 12; advanced material is called advanced (owner, 2026-11-01).

**Chapter files.** A written chapter is one file, `js/data/learn/<book-id>/<code>.js` (for example `aime-number-theory/n3.js`), loaded from `index.html`. It holds:

```js
window.MATH_LEARN = window.MATH_LEARN || {};
window.MATH_LEARN["N3"] = {
  lessons: {
    "N3.1": {
      prereq: ["modular-basics"],   // cards assumed (links only)
      cards: ["cycle-hunting"],     // cards taught: the drawer offers them
      body: String.raw`...`,        // the lesson prose (format below)
      exercises: [{ q: String.raw`...`, answer: "3", solution: String.raw`...` }],   // the lesson's own problems
      problems: ["2003 AMC 10A, Problem 16", "..."]   // problem refs, in rising order
    }
  },
  review: ["2008 AMC 10A, Problem 24", "..."]
};
```

All current chapters use the approved structure and have no `review`. The snippet above is a legacy schema illustration, not a template for new chapters; copy a current chapter file such as `js/data/learn/aime-counting/c1.js` when authoring. Its first lesson is the Introduction and its last the Summary, which adds `strategies: [String.raw`...`, ...]` (the Problem Solving Strategies). The closing pages are `reviewProblems: { exercises: [...], problems: [...] }` and `challenge: { exercises: [...], problems: [...] }`. The gate (`tools/check-learn.js`) checks this shape.

The code and title of each lesson come from the shelf, never from this file. A chapter with no file shows its lessons as "Not written yet".

**The lesson prose** follows the write-up prose rules (§2). It is plain paragraphs, with:
- `$...$` and `$$...$$` for math;
- `[[card-id]]` for a card link (it opens in the drawer);
- embedded explanatory diagrams, where they explain a construction or a relationship, with enough prose around them to make them useful;

and no subheadings or `{{check N}}` markers (retired 2026-10-31): the explanation runs in one piece, and the lesson's problems follow it.

**A lesson's explanation is one flowing section of paragraphs, with no subheadings** (owner, 2026-10-31: headings cut the reasoning into disjointed pieces). It develops the mathematics in order, each paragraph following from the one before: it defines an idea before using it, says why each step follows, works examples through the reasoning that motivates the method, and states where an identity or model stops working. There is no required opening (a question, or a list of instances) and no required closing recipe (owner, 2026-11-07; this replaces the 2026-10-31 pattern of an opening summary with two or three instances and a closing paragraph on when to reach for the idea). Lesson text is set larger than a card's write-up (15.5px, in the main text colour), since a lesson is read straight through.

**Related cards** (owner, 2026-10-31). The explanation names a card only where the card is the very thing being explained (N3.1 says its listing routine is what [[cycle-hunting|finding the period]] means), and then as part of the sentence. Every other connection goes into the lesson's `related` list, `[{ card, note }]`, shown after the explanation under "Related cards" as one bullet each: the card, then how the lesson's content connects to it. The lesson's "Teaches you about" and "Assumes you know" rows are plain card links. A setting, Learn → Card links in lessons, chooses whether a card link opens the card in the drawer beside the lesson (the default) or goes to the card's page.

**Read more** (owner, 2026-11-27). Put external reading in `js/data/learn/further-reading.js` as `[title, url, note]` entries. Give every teaching chapter a list and add a lesson-level list when the lesson has more specific sources. The app displays a linked title followed by a colon and a short, original note above Related cards. Point to official publisher pages or public tables of contents when referencing a paid textbook.

**Choosing a technique** (owner, 2026-11-27). Work through examples that show why the idea is useful in a competition problem. Identify what in the givens or the goal suggests the technique and show which part of the problem becomes easier. Use the full contest archive to find practice that rewards those choices and expands the range of applications.

A lesson may include the definitions, formulas, derivations, proofs and worked examples that a coherent explanation needs, even where a card states the same fact (owner, 2026-11-07). The canonical card remains the compact reference: the lesson links it and never copies its text. Write direct mathematical prose, with no editorial asides about memorizing formulas or about how textbook-like the writing is. Olympiad Geometry O3 to O7 are the model, and their stronger material is preserved. A chapter may be restructured when that serves the explanation, with `LEARN-OUTLINE.md`, the shelf and the chapter data changed together. Every number is checked by computation before it is written.

**The lesson's problems and solutions** (owner, 2026-10-31, replacing the checks of LQ5). After the explanation come the lesson's own problems, numbered by lesson ("Problem N3.1.1"), each in its own card with "Jump to solution" (the solution has "Back to problem"), with no answer box and no marking, so they read as practice, not as a test to pass. Then comes "Solutions", a worked solution to each of our own problems, in order, each under the problem stated again in its card ("Solution for Problem N3.1.1:"), and last the contest problems, headed Exercises. That order (our problems, solutions, Exercises) holds on lessons and Introductions. Review Problems and Challenge Problems put the problems together instead: our problems, then the contest problems (headed Contest problems), then the solutions (owner, 2026-11-01).

**Every problem has a label** that names it uniquely (owner, 2026-10-31). A page's contest problems are numbered on from its own problems: if C1.2 has three problems of its own, its contest problems are Problem C1.2.4, C1.2.5, ..., shown as "Problem C1.2.4 · 2009 AIME I #1". Review and Challenge Problems are numbered from their page code (Problem C1.8.1). An old chapter review, with no page code, uses Problem N3.R.1, N3.R.2, .... The contest problems are numbered in the order they are shown, easiest first. Each exercise has `q`, `solution` (a worked solution, not one line), and `answer` (the final answer, kept in the keyboard grammar so it can be checked by script). Every number in a solution is computed.

The math keyboard and its grammar (`js/learn-answer.js`, described below as first built) are kept in the code but unused, at the owner's word, in case typed answers return:
- **Keys:** the digits, the decimal point, `+`, `−`, `×`, `÷`, `^`, `√`, `π`, brackets, a comma, ← and →, backspace, and Clear.
- **Typed forms accepted:** `sqrt(2)`, `sqrt 2`, `√2`, `pi`, `2**3`, `2²`, LaTeX, `x = 3`, `1,000`, "and"/"or" lists, and `±` as two answers; `1 1/2` is refused.
- **Comparison:** by value within $10^{-9}$ relative; a comma list as a set.

**Problem lists** (LQ6). A lesson's problems and a chapter's review are shown as an AoPS-style list. Each problem is a block with:
- its number and the problem's statement, with figures, as on its problem page (credits are centralized in Settings);
- a box: "Type your solution, notes and/or work here.";
- a Show Solution button.

The button is disabled until the box holds some non-blank text. Pressing it shows the strategy, any "Alternatively, ...", and the card chain. These are always hidden before that, whatever the Strategy setting says (the setting governs problem pages in Practice only). There is no Hint link. A link opens the problem's own page.

**Placement.** Each contest problem is listed in exactly one primary place per track: one lesson's problems or one chapter-end problem set. Cross-track reuse is allowed. AMC 10/12 twins count as one problem. Other lessons may link to it in their prose. The gate checks this rule, and that every ref is a problem in the database.

**Addresses.**

| Page | Address |
|---|---|
| the Learn page | `#/learn` |
| a book | `#/learn/<book-id>` |
| How to Use This Book | `#/learn/<book-id>/how-to-use` |
| a chapter | `#/learn/<book-id>/<code>` (code in lower case, for example `#/learn/aime-number-theory/n3`); in the approved structure it shows the X.1 Introduction |
| a lesson | `#/learn/<book-id>/<code>/<n>` (`.../n3/1` is N3.1) |
| a chapter review, or Review Problems | `#/learn/<book-id>/<code>/review` |
| Challenge Problems | `#/learn/<book-id>/<code>/challenge` |

**Book search** (owner, 2026-11-06 to 2026-11-08). Search this book... appears below the contents-page subtitle and in the right half of desktop chapter navigation; mobile has the same field above the lesson. It searches the current book only and shows one ranked list of chapters, single lessons, glossary terms and Index entries, each labelled Chapter, Lesson, Glossary or Index with a second line (a lesson's chapter, a glossary definition's first sentence, or the number of indexed lesson references). A chapter result opens the chapter, a lesson result opens that lesson directly, and a lesson code (R3.4) finds its lesson; explicit chapter codes must belong to the current book. An Index result represents one canonical term, not each occurrence or lesson reference, and opens its generated entry with all local lesson links. It follows the first two other relevant results when available, while preserving the remaining relevance order. A Glossary or Index result opens its reference page (or stays on it), scrolls to and focuses the exact entry, and highlights it briefly before fading; reduced motion uses instant scrolling and a temporary static band. Targets are generated positions, so math in a term does not break the jump. Both reference kinds require every query word to match the term, or a complete index alias (then named in the suggestion). An exact normalized chapter title ranks first, and titles and lesson headings rank above related-card metadata and lesson text, with partial words, synonyms and small typos allowed (`tests/book-search.cjs` checks these and the canonical Index targets; the optional served-browser `tools/check-book-search.cjs` checks jumps, focus and highlights). The suggestions follow the Settings style: one selected suggestion at a time, moved by the pointer or the arrow keys, Enter opening it, Escape dismissing the list, math rendered. Keep the level explanation in How to Use This Book, with actual Core/Core II/Extension badges in the prose rather than repeating it on the contents page.

**Additional resources** on a card groups lesson links under Learn more and offers a focused set under Practice more. Also check out appears when the card has further reading. Card cross-reference lists and the lesson and practice links on cards use bullets. Lesson headers and profile links stay inline and offer previews where available. Each teaching lesson has one or two editorially selected topics in `js/data/lesson-topics.js`. Topic pages link back to the teaching lessons that name them.

**The book view** (owner, 2026-10-31). The Learn page shows every book as a cover (folded past two rows behind "Show all textbooks") (a coloured rectangle with the series, the title, a drawn motif and the size; `BOOK_MOTIFS` in `js/app.js`). Pressing one opens the book's own page, which has no rail and no header: the cover with the book's line, its size and a Start or Continue button, then the table of contents, each chapter a heading (code, title, level, lessons written) over its lessons and review as links, chapters divided by hairlines (no boxes). The book's other pages follow an online textbook's structure, drawn in the app's own design language (rounded bordered cards, soft tints of the book's colour, pill buttons, hairlines; never solid colour bars and never a box inside a box):
- a rounded rail of tabs on the left: C for the contents, then each chapter's number, all one height with no markers; the current one tinted. The tabs are short and close together so a book of seventeen or more chapters fits (owner, 2026-12-13). The rail has its own setting under Learn, Textbook chapter sidebar, hidden by default; Study sidebars does not touch it (owner, 2026-12-13). The page's text is centered on the page by itself, and the rail sits to its left outside that centering (owner, 2026-12-13). Each tab is a scrubber: a chapter tab's height is split evenly into the chapter's pages (the C tab gives Contents its top three quarters and How to Use This Book its bottom quarter), its card is centered on the tab and drawn in front of everything, the top bar included, pointing or pressing at a height names that page in a small card, and a click or a release opens it;
- a header card attached to the top of the page (it scrolls away with the page; no sticky headers): the cover and two navigation rows on the left (chapter and lesson, each with a small label and two arrows), and Search this book... on the right;
- each problem in its first look: a rounded card with its number and contest reference, the statement as plain text (no box inside the card), then the work box with Show Solution to its right (under it on a phone), which becomes Hide Solution once shown; the box starts two lines tall, grows with its text, and cannot be dragged to resize;
- at the bottom, three small plain links (no cards, no background until hovered): ‹ the previous page, Back to top, the next page ›.

On a phone (760 px and narrower) there is no rail and no title bars: a line names the book and the place in it, and a row pinned under the top bar holds the previous page, a menu of every chapter and page, and the next page. Search this book... sits below that navigation and above the lesson. The card drawer is a sheet at the bottom that closes when swiped down.

The pages run in one order through the book (each chapter's overview, its lessons, its review; in the approved structure, its Introduction, lessons, Summary, Review Problems and Challenge Problems), which the arrows and the bottom cards follow. A lesson's problems and a review are shown easiest first, by `difficultyScore` (the contest's level plus the place in its paper), whatever order the file lists them in.

The old list addresses are kept (§9).

**Progress** (LQ7) is one new `localStorage` key, `mq-learn`, in `PROGRESS_KEYS` (§10), so Export and Import carry it:

```js
{
  v: 1,
  checks:   { ... },   // from the retired checks; no longer written
  problems: { "<problem slug>": { notes: "<text>", shown: true, hidden: true } },   // hidden: shown, then hidden again
  last:     "<lesson code>"   // the lesson opened last: "Continue learning" on the home page and the book
}
```

- Importing it replaces the current value, like the other non-list keys.
- Attempting a problem keeps its notes. Lessons are not marked read (the owner removed the tick, 2026-10-31); a `read` field in an older file is ignored.
- A shown solution never counts as solved.

**The gate** is `python3 tools/build-learn-shelf.py --check`, which runs `node tools/check-learn.js` on the chapter files. It checks that:
- every card id in a chapter file is a card, and no card is taught (`cards`) in two lessons;
- every `[[link]]` in a lesson's prose is one of its `cards` or `prereq`, so the drawer and the lesson agree;
- each chapter file sits at its book's path and `index.html` loads it;
- every problem ref is in the database;
- no problem is placed twice, and no AMC 10/12 twin pair (the same statement on both papers) is placed as two;
- every lesson problem has a question and a worked solution, and its `answer` (when given) parses in the keyboard grammar;
- no `{{check}}` marker or `checks` field remains;
- each written lesson is on the shelf.

**Placement across tracks.** The current shelf has AMC, AIME and Olympiad tracks. The four AMC books (AMC Algebra, Number Theory, Counting & Probability, Geometry; each covers the AMC 10 and AMC 12, its chapters marked Core, Core II or Extension, never AMC 10 or AMC 12) and the AIME books are separate tracks (the Bridge, once part of the AIME track, was removed 2026-11-01, its lessons merged into the AMC books) (owner's goal, 2026-10-31): a student uses one or the other, so the rules "a card is taught in one lesson" and "a problem is placed once" hold within each track. An AMC lesson may teach a card, or use a problem, that an AIME lesson also teaches or uses. Within a track, an AMC 10/12 twin pair still counts as one problem.

**Chapter structure (approved by the owner after the C5 pilot, 2026-10-31; every new or reworked chapter follows it).** A chapter opens with X.1 Introduction and closes with a Summary lesson, then two pages:
- **Level (owner, 2026-10-31).** The books are high level and not too easy. Basic is not easy: a basic problem uses only simple techniques but can be hard to solve.
- **Importance on every lesson (owner, 2026-10-31).** The chapter's tag (Core, Core II, Extension) is the importance of its idea as a whole; every lesson except the Introduction and the Summary carries its own tag, written in the outline after the lesson's title, "C3.3 Derangements and forbidden positions (Core II)", and shown beside the lesson in the contents and on its page. In the AIME books Core means the early AIME problems and Core II the later ones; a lesson's tag is chosen by judgment from how often, and how late, AIME problems use its cards.
- **No counts beside Review Problems and Challenge Problems** in the contents (owner, 2026-10-31).
- **X.1 Introduction** is the chapter's opening page (the chapter's address shows it). Its Exercises are contest problems that need only the chapter's first ideas, so they are basic but not easy (C5.1: 2023 AMC 10A #20, 2023 AIME II #10, 2026 AIME II #7). It shows the chapter's number and title, then the lesson heading. It gives a short, plain overview of the ideas the chapter teaches (what a recursion is, what a state is), with no motivating question and no deep use cases, then a few comprehension problems with worked solutions. It teaches no card.
- **The lessons** follow, numbered from X.2.
- **The Summary** is the last lesson. It recaps the concepts in a few paragraphs, then gives a bulleted list under the heading Problem Solving Strategies (the `strategies` field).
- **Numbering:** the two closing pages are numbered on from the Summary (C5.9 Review Problems, C5.10 Challenge Problems), and their own problems like a lesson's (Problem C5.9.1).
- **Review Problems** (`reviewProblems`) mostly test comprehension: our own problems first, then a few contest problems, then the worked solutions of our own problems.
- **Challenge Problems** (`challenge`) are harder: contest problems where enough fit, our own when too few do; the page shows our own first, then the contest problems, then the solutions, like Review Problems.
- **Order:** every list of problems runs from easiest to hardest. The contest lists are sorted by difficulty when drawn; our own problems are written in that order.

A chapter not yet moved to this structure keeps its overview page and its chapter review until it is reworked.


**How to Use This Book (owner, 2026-10-31).** Every book's contents open with "Contents and Introduction": Contents (the page itself) and How to Use This Book (`#/learn/<book>/how-to-use`). Its text is one per track, AMC or AIME; only the meaning of Core and Core II differs (AMC: early to middle problems, hard problems; AIME: early AIME problems, later AIME problems). A change to how the books work is written there too.

**Counts on the shelf.** Books and chapters show how many lessons they have, never "X of Y written". End-of-book Notes are not counted as lessons.

**End-of-book Notes (2026-11-07).** Every book's last chapter is End-of-book Notes, reference material and not a teaching chapter: its heading in `LEARN-OUTLINE.md` carries `(Reference)` instead of a level, it has no exercises, and it is left out of every count of teaching chapters and lessons. Its four sections are numbered on from the chapter code: Overview (.1), Index (.2), Glossary (.3), and References and Credits (.4). The sections are generated by `tools/build-book-notes.cjs` from the chapter data and never edited by hand. Index entries link to the lessons where a term is taught, assumed, or explicitly connected; ordinary words in a lesson never link to the index. Book search uses indexed terms and aliases as teaching-location metadata and also offers one explicit Index result per matching canonical term, below the first two other relevant results when available. Generated `book-index-N` targets correspond to the metadata order; regenerate all notes after changing the builder. See Book search above.

