# Contributing: reasons and procedures

This file holds the reasons and working procedures behind the cards, the tags and the interface: how to upload and merge, how a write-up is written, how a problem is tagged, and what has gone wrong before. **Adding a card? Start with [CONVENTIONS.md](CONVENTIONS.md),** the short checklist. What is open is in [PLAN.md](PLAN.md). Finished work of September 2026 that used to stand here (the register of missing coverage, moves between subsections, search measurements) is in [CONTRIBUTING-HISTORY.md](docs/history/CONTRIBUTING-HISTORY.md).

A count with a date is evidence of its day, not the size of the app now.

## Uploading to GitHub (without losing files)

Work in the existing checkout of `Almond200/CompMath2.0`; its path varies by machine. Review `git status`, the current branch and `git remote -v` before uploading.

GitHub Desktop can commit the selected files and push the current branch. From a terminal, use the repository's configured authentication and stage the specific files belonging to the change:

```sh
git status --short
git diff -- path/to/changed-file
git add path/to/changed-file
git commit -m "Describe the change"
git push
```

Do not include another task's staged changes accidentally. Deployment depends on the host's configured branch and build workflow; pushing a feature branch does not guarantee an immediate production update. The recorded hosts are GitHub Pages and Vercel (see PLAN.md).

## Shared files and merges

Claude and Codex both work on the repository. Who is doing what is recorded only in [WHO-DOES-WHAT.md](WHO-DOES-WHAT.md); each agent adds its row there when it starts a piece of work and updates it when it finishes or stops. Before pushing, fetch `main` and check for the other agent's newest changes. When a branch is brought up to date with `main`:

- **Keep both sides' source changes.** Never resolve a conflict by taking one side of a whole file.
- **`index.html` asset versions:** keep both sides' bumps, then run `python3 tools/bump-versions.py --changed` on the result and `python3 tools/sync-lab-versions.py`, so every changed asset has a new `?v=` and the lab pages agree.
- **Generated textbook files** (`js/data/textbook-summary.js`, `js/data/lesson-index.js`, `js/data/problems/lesson-links.js`): never pick a side. Regenerate with `node tools/curriculum/build-summary.cjs`, then `node tools/curriculum/build-lesson-index.cjs` and `node tools/build-problem-catalog.cjs`.
- **Don't rerun the checks**; read over any place where you settled a conflict, and let GitHub test the result (CLAUDE.md, "Running the checks in a cloud session").
- **Additive commits only** on a branch that is already shared: a merge commit or a new commit, never an amend, rebase or force-push over pushed commits.

### How each file reaches the browser

`python3 tools/bump-versions.py --changed` does the steps marked *tool*. It stops with a message when Git, a build step or the lab pages fail.

| You change | What has to follow | Done by |
|---|---|---|
| a script or stylesheet | its `?v=` in `index.html`, the same number in the lab pages and, for `css/styles.css`, in `reference/index.html` | tool |
| a chapter, its figures or `section-links.json` | `textbook-summary.js`, `lesson-index.js`, `lesson-links.js`; a new file also needs its line in the `on-demand-scripts` template of `index.html` | tool; the template line by hand |
| `problem-db.js`, ratings, twins or papers | the problem catalog and its solution files, versioned by their content | tool |
| answer keys, grading notes or follow-ups | their `?v=`; for a grading note also `node tools/build-problem-catalog.cjs`, since the note comes with the solution | tool; the catalog by hand |
| a statement file | `STATEMENTS_V` in `js/contest-pages.js` and `problem-text-index.js` | the version by hand (`fetch-live-statements.py` raises it itself, and says so if it can't); the index by the tool |
| a card's text or keywords | the search index, once at the end of a step (CONVENTIONS) | by hand |

A file marked `data-optional` in the template may fail to load without stopping its page.

## Write-up style

**The headings depend on the card's kind** (CONVENTIONS §2 is the rule, and `scan-conventions.py`
fails on any other heading): a formula uses Key forms, Conditions, Why it works, Useful
observations, Applications, Contest profile, and optionally Full proof; a method uses When to use,
How, Why it works, Formulas it uses, Common traps, Contest profile, and optionally Full proof; a
pattern uses Distinguishing clues, Methods and Formulas to Try, Common traps, Contest profile.
Every card has been in this format since 2026-10-16.

- **Key forms belongs to formula cards.** It is the first section of nearly every formula write-up,
  listing the forms the fact takes; methods put that material under How, patterns under Methods and
  Formulas to Try (one method, `denesting-radicals`, has a Key forms section by exception).
- Key forms lists the shapes a technique takes, not examples of it. This is now gated:
  `scan-conventions.py` fails on a bullet that is mostly concrete digits. Exactly one existed
  (`squared-binomial-sum` carried "row $n = 4$: $1+16+36+16+1=70$"), so the rule was being kept
  by habit rather than by anything enforcing it.
- **No bold in body prose.** Markdown emphasis is never processed — the body is inserted as HTML
  and then typeset by KaTeX, so `**like this**` reaches the reader as literal asterisks. (A
  widget caption in `js/geo-interactive.js` or `js/math-tools.js` is a different context: those
  are raw HTML strings and `<b>` there does render, which is the existing precedent.)
- **Em dashes: prefer commas, a colon, or a new sentence.** This is a suggestion for natural writing, not a rigid rule
  (owner, 2026-12-25), so an em dash is fine where it reads best, and nobody needs to sweep for them. The ` — ` inside a
  Key forms bullet is a structural separator and does not count.
- **American spellings.** `center`, not `centre`. Likewise `-ize`, not `-ise`:
  `recognize`, `normalize`, `minimize`; one `l` in `canceled`, `labeled`, `traveling`; `toward`,
  not `towards`. Every card and textbook was brought to American spelling on 2026-12-25 (owner),
  so fix a British form wherever you meet one in them. Leave contest statements, published
  titles, and British search words in `keywords` as they are.

## Checklist for a new or edited card

Each item here is something that has actually gone wrong, not a hypothetical.

1. **Check the subsection it landed in.** Inserting after a card's closing `},` puts the new
   card in the *next* subsection whenever the anchor card is last in its own, because the brace
   you matched closes the subsection rather than the card. The card now called `abs-value-relations` went into
   "Rates, Work & Mixtures" this way. Verify with the subsection titles, do not assume:

   ```python
   subs = [(m.start(), m.group(1)) for m in re.finditer(r'title: "([^"]+)"', src)]
   owner = [t for pos, t in subs if pos < src.index('id: "your-card"')][-1]
   ```

2. **Never put a raw `<` inside maths.** The write-up, the description and a problem's
   `strategy` are all inserted as HTML before KaTeX runs, so `<` followed by a letter starts an
   HTML tag and the browser silently eats everything up to the next `>`. The source looks
   perfect and the sentence renders cut off halfway. Use `\lt` and `\gt`.
   `tools/validate-problem-db.js` fails on this for strategies, and `scan-conventions.py` checks the math spans of every `String.raw` literal in the card, write-up and example files.

3. **Bump `?v=` in `index.html` for every file you touched**, including files a build step
   regenerated (`search-glossary.js`) and not only the ones you hand-edited. Without the bump a
   returning reader gets the old data file out of cache and none of the change is visible. The
   one exception is `search-vectors.{json,bin}`, which carry no `?v=` because
   `js/search-semantic.js` revalidates them instead — see the cache section below.

4. **No raw `"` inside a problem `strategy`.** It is a double-quoted JS string, so an unescaped
   quote ends it and breaks the *whole file* — `validate-problem-db.js` then fails to load rather
   than reporting a violation, which is the signal to look for this. Reword instead of escaping;
   quoted phrases read badly in a strategy anyway.

5. **Add the example to `examples-supplement.js`**, never to a card's dead `example:` field.
   Those 143 fields were deleted precisely because they were shadowed and drifting.

6. **A figure goes through the diagram DSL**, one canvas size for every panel on a card, and a
   `cap()` on every panel. Then confirm on the rendered page that no text is drawn outside its
   viewBox and that every panel has its caption.

7. **Run, in order:** `jsc` each edited file (a `window` ReferenceError means the parse
   succeeded); `jsc tools/validate-problem-db.js`; `python3 tools/build-cross-links.py --seed`
   if you added or **renamed** a card, since the alias table is generated from card names and a
   rename leaves it stale; `--report` and review every candidate in context; then rebuild the
   index in the environment described in CONVENTIONS §13, once at the end of the step rather than after each card (owner, 2026-10-25). The full gate list, including `check-labels.py`, is CONVENTIONS §7.

8. **Delete by exact span, never by pattern.** A merge removes the absorbed card's write-up and
   example. A lazy regex ending in `` `,\n `` finds the end of an entry only when a comma follows
   it, and the last entry of each `Object.assign` block has none, so the match runs into the next
   block and takes the following entry with it. Two merges on 2026-09-27 each deleted a
   neighbour's write-up this way, and the file still parsed. Locate the closing backtick by
   index, and let `scan-conventions.py` (which now fails on a card with no write-up) confirm.

9. **The example must use the card's method.** A correct answer by another route teaches the
   other route. Write the example so the card's own step is the one that cracks it, choose the
   simplest numbers that still need it, and do not reuse a neighbouring card's worked instance.

10. **Merging a card is more than deleting it.** Fold its best content into the survivor's
   write-up, point its problem tags at the survivor (a problem tagged with both keeps one), move
   it out of every list and route, retarget any Connected formulas entry, and drop its search
   eval queries onto the survivor. Then run every gate: `check-lists.py` catches a dangling list
   id, `validate-problem-db.js` a dangling tag.


## Tagging a problem in the database

An entry is `{ ref, cards, strategy }`, optionally carrying `alternateStrategy` and `alternateCards` too, and `tree` (its one to three topic-tree nodes, CONVENTIONS §15) —
no problem statement. Statements are in `js/data/problems/statements/`: those of the AMC and AIME come from `tools/fetch-live-statements.py`, those of the other contests from `tools/statements/`. The `cards` list is a claim about **how the
problem is best solved**, so it has to be earned.

### Cards, solution routes and follow-up questions

Use `cards` for the substantive tools in the primary solution and `mainCards` for the ideas that drive it. Several ideas may be central at different stages. Pair a second solution in `alternateStrategy` with its own `alternateCards` and optional `alternateMainCards`. Both main-card fields are lists of distinct IDs from the corresponding route. Cards on either route link to the practice problem.

After solving, identify a decision where a student's account changes the next learning activity. Author the optional question and concrete exercises in `js/data/problems/review-guidance.js`. For example, recognizing when to draw a right triangle calls for a different exercise from solving the quadratic after the diagram is complete. Provide a way to report a different route and a way to decline the suggested explanations. An unselected answer supplies no evidence of mastery. Feedback informs study recommendations independently of Elo. Practice contributes to Arena according to the student's settings.

Check the answer, tags and guidance for duplicate appearances. Record the derivation and each completed review in `tools/data/diagnostic-reviews.json`. Rebuild with `node tools/build-problem-catalog.cjs` after changing problem data, then run `node tests/problem-catalog.cjs` and the other checks that apply to the change (CLAUDE.md, "Running the checks in a cloud session").

### Adding a contest, or a follow-up for an edited problem

- **A new contest round** goes in with `tools/add-problems.py` (its opening comment has the format): one block per problem with its cards, topic, rating, answer, brief solution and follow-up. It checks the blocks and writes the database, ratings, keys, paper links, twins, follow-ups and the review register. Then rebuild the catalog and bump the versions. `--followups-only` adds follow-ups to problems already in the archive. `--finish` completes problems in the archive that have no solution: the brief solution, corrected tags and rating where needed, the follow-up and the register.
- **Statements** come from `tools/statements/` (`build.py` for most contests; `cemc-import.py` for a year of the Pascal, Cayley and Fermat). Open a few of the new problems in Practice afterwards: a contest or year the app does not know shows only a link to its paper.
- **An edited problem gets a follow-up by default (owner, 2026-12-24).** Whoever corrects or changes a problem's key, statement, solution or tags also re-solves it, checks its tags, rating and solution, writes its Mark your mistake follow-up if it has none (or updates it), and records it in the review register. A bulk change, such as moving or renaming many problems, topics or cards at once, does not call for one on each problem: check that the move is right, and write follow-ups only where an answer, statement or solution really changed. Voided problems and spelling fixes need none either (owner, 2026-12-25).

### The rule, in order

1. **Re-solve the problem, and read every solution you can find, not just Solution 1.** On AoPS
   (in a browser: scripts cannot fetch it) Solution 1 is frequently not the best one, and the good
   idea often sits in Solution 3.
2. **Decide which single solution is the best route** for a solver working under time — short,
   findable, and not dependent on a trick you would only spot in hindsight. Do this *before*
   touching the tags.
3. **Tag only the methods that route uses.** A theorem appearing in one of the other solutions
   does not earn a tag. Sending a reader to a card the best solution never touches is the same
   defect as tagging a theorem that merely *could* apply.
4. **Write the strategy so it names the methods it tags.** If the prose cannot mention the
   card without sounding forced, the tag is probably wrong. This also makes the tag checkable:
   `tools/audit-problem-tags.py` flags any tag its own strategy does not support.

### Failure modes seen in practice

- **Every claim is proved.** Each Key form and each named corollary has an argument in Why it works, or points to the card that proves it (CONVENTIONS, last section).
- **Contest profile is a role, not an example.** Say in words how and where the card shows up in contests and what it pairs with. No worked example, no quoted sample problem, no computed value (the scanner rejects them; CONVENTIONS, last section).
- **Importance has five values** (high, medium, low, lower, lowest): Lower is marginal use (perhaps once in ten years), Lowest is never used on a contest and is here only for completeness or beauty (CONVENTIONS, "Tiers"). Judge it on evidence (tagged problems) and propose it before assigning.
- **Break up big paragraphs.** Put each step's key equation on its own centered `$$...$$` line, add a figure where it helps, and open steps with a plain lead-in; no bold or italics (CONVENTIONS, last section).
- **Tagging the object, not the method.** `rotation-trick` is the specific "rotate about a
  vertex of an equilateral triangle to fuse three distances" technique. It was attached three
  separate times to problems that merely *contain* a rotation.
- **Tagging a near-miss card.** `divisibility-rules` is the digit-sum and alternating-sum card,
  not general divisibility. `square-of-sum` is $(a+b+c)^2$, three variables, not a general
  expansion. `lcm-pair-counting` counts *pairs*, not subsets. `non-adjacent-selection` is no
  **two** adjacent, not no three consecutive.
- **Tagging what merely suffices.** 1983 #5 was tagged `newtons-sums`, which would work, when
  AoPS sets $s=x+y$, $p=xy$ outright — that is `symmetric-polynomial-strategies` (then `sp-substitution`, since merged into it).
- **Tagging from the wrong solution.** See rule 3.

### AMC 10 and AMC 12 share problems

The later problems of an AMC 10 and the earlier problems of the AMC 12 of the same letter overlap,
so one problem can sit in the database twice under two refs. Both entries must carry the **same tag
set** — a solver landing on either page is looking at one problem, and drift between them is a
defect no per-entry review can see.

The stored statements show it: `node tools/near-twins.js` lists AMC 12 problems whose statement
nearly matches an AMC 10 one, `node tools/add-tag.js` tags both entries at once, and
`scan-conventions.py` fails when two entries with the same strategy carry different cards (596 such
pairs on 2026-10-30, none mismatched). When this was first written only four pairs were known
(2023 10A #16 = 12A #13 among them), and one of the four had drifted.

Collisions are only possible between the same year *and* letter, so a 10B entry can only ever
collide with a 12B entry.

### Where new cards go

A card for a **technique** belongs in `js/data/patterns.js` with `type: "method"` (or
`"pattern"`) and a `subject`, so it lands in the Methods or Patterns book. Only genuine formulas go
in the four subject files. Dumping techniques into the formula sections is exactly what the
split into Formulas, Methods and Patterns exists to prevent. `tools/add-cards.py` inserts a batch of
new cards and registers them (CONVENTIONS, "New cards are registered").

### Recording missing coverage

A missing formula, method or pattern found while tagging goes in `QUESTIONS.md`, "Open questions", as the next P-row, with every problem that needs it, so the owner can judge it; a missing kind of problem goes there as a topic-tree candidate (the next TQ-row). How a problem is filed is in `docs/history/PLAN-HISTORY.md`, "The tagging pass (T3)". The first bar below still applies: a candidate must be statable without the problem that produced it.

When a problem's best solution uses something the library has no card for, **record it there**
before moving on, with the sighting that produced it. Two bars it has to clear first.

**It must be a general pattern, not one problem's move.** State it without referring to the problem
that produced it. If you cannot, it is a worked example and belongs in an existing card's write-up,
not in the list. Of the first seven candidates ever recorded, four failed this test
or were already covered.

**Search for an owner before adding a row.** Of those seven, two were already stated generally by a
card that existed, and three more were one clause away from being covered.

Then classify it, because that decides where a card would go:

- **method** — the default, and what nearly every problem-derived finding actually is: a technique
  you apply. Goes in `patterns.js` with `type: "method"`.
- **pattern** — a recognisable problem shape rather than a technique. Also `patterns.js`, with
  `type: "pattern"`.
- **formula** — needs a justification, not just an expression. The four subject files already hold
  essentially every true formula, so the test is whether the library would carry this statement
  even if no contest had ever asked for it. "Two tangent circles have $d = R \pm r$" passes.
  "The area of this particular region is $2c^2$" does not — that is a method with an expression
  attached, which is a different thing, and putting an expression in the latex field does not make
  it a formula.

The register of 2026-09, with every gap found then and the card that closed it, is in [CONTRIBUTING-HISTORY.md](docs/history/CONTRIBUTING-HISTORY.md).

## Propose, do not build, for coverage gaps

The list in `QUESTIONS.md` is the queue. A gap found while reading solutions gets written there, classified, with its sighting, and waits. Fixing a defect,
retagging a problem, and improving a card that already exists are not additions and do not wait.

The reason is concrete: a batch of unreviewed card additions in one sitting introduced a
misplaced subsection, a Key forms block on a formula card, bold that rendered as literal
asterisks, and British spellings into an American corpus, all of which then had to be unpicked.
A line in the list costs a sentence; an unwanted card costs a cleanup across five files.

## One topic, two cards: technique and facts

A topic that has both *a thing you do* and *a body of results* belongs on **two cards that link
to each other**, not on one card that grows until neither half is findable. The absolute-value
material is the worked example:

| card | kind | owns |
|---|---|---|
| `abs-value-graphing` — Graphing Absolute Value Transformations | **method**, Additional Tools | what a bar does to a *graph*: $f(\|x\|)$ mirrors, $\|f(x)\|$ folds, $\|y\|=f(x)$ doubles; shifts and stretches; peel from the innermost bar; count solutions by sliding a horizontal line |
| `abs-value-relations` — Graphing Absolute Value Relations | **method**, Additional Tools | what a bar does to a *region*: the symmetry that deletes the bars ($x \to -x$ changes nothing, so solve one quadrant and mirror), how a nested bar places copies, and the two shapes worth knowing by sight |
| `absolute-value-rules` | formula, Algebra | the one-variable algebra: $\|x\| \lt a$ as a band, $\sqrt{x^2} = \|x\|$, $\|A\|=\|B\| \iff A = \pm B$ |

The name carries its half of the split: that card is called *Transformations*, not *Equations*,
because transformations are all it covers. A name broad enough to cover the whole topic would
invite the material back in.

Two rules make the split work, and both were violated before this was written down:

1. **No overlap in ownership.** `abs-value-graphing` used to explain the $\|x\|+\|y\|=k$ diamond
   itself. Duplicated material drifts, and it means a reader searching for the area lands on the
   card that treats it as an aside. It now hands that off in one sentence.
2. **Link both ways, and write the sentence first.** A bare "see also" is not enough: say *why*
   the other card is the next thing you want. But write the sentence you would write anyway —
   see the linking rules below, because an earlier version of this rule is what bent a dozen
   sentences out of shape.

Overlapping *practice problems* are fine and expected — one AMC problem routinely wants the
transformation from one card and the area formula from the other. It is overlapping
**explanation** that is the defect.

When you are about to add a fourth bullet to a card that is already carrying two different jobs,
that is the signal to split instead.

## Persisted state must never be rebuilt from loaded data

Two bugs of the same shape destroyed user data, and both were invisible to every gate. The rule
that prevents a third: **anything read from `localStorage` may only be written back by merging into
it. Never rebuild it from something derived from the data files**, because those files can fail to
load and the derived thing is then empty.

- **`loadLists()` pruned saved list ids against `BY_ID`.** `BY_ID` comes from
  `window.MATH_SECTIONS`, which is `[]` when a data script does not run, so one mistyped `?v=` or a
  half-populated cache emptied every list in memory -- and the next `saveLists()`, one star-click
  away, made it permanent. **Reproduced before fixing**: with `number-theory.js` missing, a
  five-card list fell to two after a single click, and restoring the file did not bring the three
  cards back. The prune was also redundant: every render path already does
  `.map(id => BY_ID[id]).filter(Boolean)`, so an unresolvable id is invisible rather than broken
  and returns intact when the data does. Displayed counts now use `liveCount()`, which filters for
  display only and leaves storage alone.
- **`saveSettings()` rebuilt `out.sections` from `SECTION_IDS`.** Same derivation, same failure:
  on a page where the data did not load it wrote `sections: {}` and erased all six per-section
  filters, on the reader's first click. It now reads the stored object and merges into it, so keys
  the current page cannot see survive.

Two smaller failure paths were closed at the same time, both of which failed **silently**, which is
what made them worth finding:

- `saveLists()` and `saveSettings()` swallowed every exception. Safari private browsing and a full
  quota both throw, so a reader could build a thirty-card list, close the tab and lose it having
  been told nothing. Both now return a boolean and route failure through `storageFailed()`, which
  toasts **once per session** -- repeating it on every click would be worse than silence.
- Both copy buttons called `navigator.clipboard.writeText(...).then(...)` with no `.catch()`.
  That API is secure-context-only, so on a plain-http origin -- a classroom or LAN server --
  `navigator.clipboard` is `undefined` and the click threw a TypeError the reader never saw.
  `copyText()` now tries the modern API, falls back to a hidden-textarea `execCommand`, and toasts
  if both fail. Deliberately no global `unhandledrejection` handler: a catch-all would hide the
  next bug of this kind instead of surfacing it.

Finally, `?debug=1` now warns when `MathSemantic.info().cards` disagrees with the library's card
count. A stale index loads, answers, and is quietly wrong; CONVENTIONS made checking it a manual
step, which is exactly the kind of step that gets skipped. Watch the state machine when touching
it -- the loader starts at `idle`, not `loading`, and a first version of this check compared an
undefined count and warned about a healthy index.

## Filing: what goes where

The Formulas / Additional Tools split (since 2026-09-27 shown as three books, Formulas, Methods and
Patterns, with the tools section split by subject in the sidebar only) is decided by the **section's** `group` field
(`js/app.js`), not by a card's `type`. A card's `type` only paints its badge, so a
`type: "method"` card left in a subject file would render inside Formulas wearing a METHOD
badge and nothing in code would stop it. The invariant is therefore worth checking by hand after
any move: no `type:` field may appear in the four subject files at all.

**The test is the card's content, not its name.** A card whose body is a procedure is a method;
a card whose body is a stated result is a formula, however verb-shaped its title.

A move is safe for everything keyed by card id (problem tags, `TAG_GROUPS`, diagrams, examples,
cross-links), so the checks that matter afterwards are: every card still has exactly one
write-up, no duplicate ids, and the breadcrumb on the rendered page reads as intended.

## Writing a cross-link

`linkifyCards` (`js/app.js`) renders `[[id|label]]` with **`label` verbatim**. The visible
text therefore has nothing to do with the target's name, and never did. Two hard constraints:

- **A label may not contain maths.** The function splits on `$…$` *before* matching `[[…]]`, so
  `[[id|the $n$th root]]` never matches its own pattern and the reader sees raw markup. An
  unpaired `$` anywhere in a label is worse: it shifts the split parity and corrupts every link
  after it in that block.
- **A label may not contain another link.** The label pattern `([^\]]*)` stops at the first `]]`,
  so a nested link prints its own markup. There was exactly one of these and it is now fixed.
- `[[id]]` with no label prints the card's **full formal name**, which is usually too long to sit
  in a sentence. Nothing in the corpus uses that form; prefer `[[id|natural phrase]]`.

### The rule

**Write the sentence you would write anyway, then attach the link to whatever phrase it already
contains.** If `python3 tools/build-cross-links.py --report` happens to find the phrase, let it
make the link. If it does not, hand-write `[[id|the natural phrase]]`. **Do not reword a sentence
so the matcher can find a literal card name.**

This replaces an earlier rule that said never to hand-write a link. That rule caused real damage,
and it is worth knowing what it looked like so it is not reintroduced:

- **Formal card names dropped mid-sentence.** "see [[…|absolute-value regions in the plane]] for
  the shapes those cut out" — a five-word card title used where "the two-variable case" says it
  better. (That card has since been reworked into `abs-value-relations`; the link now reads
  "see [[abs-value-relations|the two-variable case]]".)
- **Card titles used as parts of speech they do not fit** — as the subject of a verb ("*graphing
  absolute value transformations* uses in one variable…"), or as a predicate ("the modular case
  is *periodicity mod m*").
- **Prose about cards instead of about mathematics** — "this card hands off to", "which lives on
  the … card", "that is this card".
- **Clauses restated so the matcher had a phrase to hit.** Eight sites said the same thing twice
  in a row, e.g. "…keep pairing up — which is why incentre and circumcentre, or centroid and
  symmedian point, keep appearing in pairs." Those restatements have been deleted.

### Density and correctness

- **One link per page per target, on the first mention.** The page is the description and the
  write-up together; see CONVENTIONS §2 for the rule and its exemptions. The generator seeds its
  `taken` set from the body and, since descriptions can carry links, from the description too, so
  `--report` never proposes a second link. It can still propose a link on a body mention when the
  description mentioned the card first; `scan-conventions.py` catches that (move the link up into
  the description). The duplicates this rule was first written against, 30 of them, were removed
  by hand; 52 more across description and body went in the 2026-09-27 pass that also moved 212
  links to their first mention.
- **Capitalization follows the words, not the link.** A named result (Fermat's Little Theorem,
  the Law of Cosines) keeps its capitals linked or not; a technique or object (casework, the Euler
  line) is lowercase mid-sentence. The scan enforces the named-result half.
- **A link must point at the card that owns the idea**, which is the same standard as tagging a
  problem. Four links pointed at a near neighbour: "polar form" of a complex number at the
  projective `pole-polar` card, $v-e+f=2$ at the complex-numbers `eulers-formula` instead of
  `eulers-polyhedron-formula`, "symmedian point" at `symmedian-lemoine` instead of
  `lemoine-point`, and multi-pile Nim at the single-pile `losing-positions` instead of
  `sprague-grundy`. A generated link is a *candidate*; review decides the target.
- **Never widen an alias until it matches a common noun.** Adding `cross-section` produced nine
  candidates of which seven were the everyday geometric term. It is on the denylist with
  `quadratic` and `pick`, and the two real links were hand-written.
- A terse label is acceptable when it is established contest shorthand — `casework`, `CRT`,
  `Vieta`, `Ceva`, `AM-GM`, `LTE`. 163 of the links use one-word labels and most read correctly.

### Links in descriptions (2026-09-27)

The first mention of a card is often in the intro, so descriptions carry links. They render only
on the card page: the grid shows the first two sentences of every card on a page that is itself a
grid of links, and a link inside a link is both invalid HTML and a trap for the pointer. The split
happens once, at load, in `js/app.js` (`descriptionLinked` for the card page, plain `description`
for everything else), so no other code path had to change.

## Curated lists drift, and nothing used to notice

`built-in-lists.js` promises that a route is "every card carrying that level and subject, so a
route is complete by construction rather than a hand-picked sample". It is edited by hand, so the
promise decays every time a card is added: on 2026-09-20 an audit found **14 missing memberships
across six cards** — `triangle-13-14-15`, `concyclicity-tests`, `absolute-value-identities`,
`grid-path-fill`, `nested-subset-pairs`, `squared-binomial-sum` — every one of them added in a
recent session by someone who updated the library and not the routes. Zero strays in the other
direction, which is the signature of pure omission.

This is worth internalising because the failure is *invisible*. A route with a card missing renders
perfectly; it is just quietly less than it claims. `tools/check-lists.py` now enforces completeness
both ways, but the habit matters more than the gate: **adding a card is not finished until it has
joined every route it qualifies for.**

Two related findings from the same audit:

- **"Geometry Configurations" had become a catalogue.** 63 cards, of which 3 were high importance
  and 35 were low or below, with only 18 reachable below AIME. A list whose blurb says "recurring
  figures you should recognize on sight" cannot be half Newton-Gauss Line and Isotomic Conjugate.
  It is now 28 cards; the rest moved to "Deeper Configurations" rather than being deleted.
- **A list must not claim a `kind` it does not honour.** "Olympiad Heavy Hitters" was `kind:
  "route"` while its own blurb read "Not a syllabus", and held 16 of the library's 192 olympiad
  cards. Retagged `thinking`, with four real olympiad routes added alongside it.

## Auto-sectioning a saved list: what the scoring has to defend against

A saved list is a flat array, so `autoSections()` in `js/list-editor.js` matches it against headings already
written by hand — the built-in lists' 228 sections, the 25 `TAG_GROUPS` families, then the library's
own subsections. Two things about it were learned the hard way and should not be undone:

- **Do not merge same-titled sections across tiers.** The first version did, to improve coverage.
  "Triangles: Sides, Areas & Radii" merged to ~40 ids and then out-scored the 5-card "Cevians &
  Ratios" for a list whose cevian cards it barely described. Small, specific candidates are the
  point of the whole exercise.
- **Score `|hit|^2 / |candidate|`, never `|hit|` alone.** A 37-card route section overlapping six of
  a reader's cards wins on raw count while saying almost nothing about them. The denominator is what
  demands the heading actually be *about* the cards it collects.
- **Subject names are not an acceptable fallback.** Grouping leftovers under "Geometry" or "Number
  Theory" was tried and removed: it tells the reader nothing the cards do not already show.

## Measuring search: the cache trap

`js/search-semantic.js` fetches `search-vectors.json` and `.bin` **from JavaScript**, so for a
long time they never picked up the `?v=` bump every asset in `index.html` carries. A stale
vector table does not look broken — it still ranks, just against the wrong corpus — so every
relevance measurement taken against it is quietly invalid. This was caught in the act: the
browser was serving a **490-card** table while the corpus had reached **499**, and the eval
harness reported a regression that the fresh index did not have.

Both fetches now pass `{cache: "no-cache"}`, which forces an `If-None-Match` round trip and
returns `304` with the cached body when nothing changed — so the 5 MB is not re-downloaded and
there is nothing to remember to bump. Before trusting any eval number, confirm the index the
page actually loaded:

```js
window.MathSemantic.load();            // then, once status() === "ready":
window.MathSemantic.info()             // { cards, words, ... } must match the build output
```

If `cards` does not equal the card count `validate-problem-db.js` reports, stop — the number
you are about to read is meaningless. The same trap already bit `eval-queries.json` once, which
is why `tools/search-eval.html` carries its own cache-buster.

Three rules from the search work of September 2026 still hold:

- **Compare warm to warm, and say which you ran.** The semantic index loads lazily, so a cold first run and a warm re-run disagree on a handful of near-tied queries. The current figures are in CONVENTIONS §7.
- **A special case must never out-rank the general card it specializes.** Check for it by name whenever you add one, and keep its keywords to what is distinctive about it.
- **Never press "Download as baseline" to make a regression disappear.** The baseline records what was true when the ranking was last deliberately tuned.

## Renaming or moving a subsection

Cards in `patterns.js` carry `type` and `subject`; cards in the four subject files carry neither. So moving a card between subsections of one file is cheap, while moving it to another file changes its kind and needs a rebuild of the search index. `tools/check-topics.py` fails if a subsection's title gives a card a topic chip it does not deserve (CONVENTIONS §8), and `tools/check-lists.py` if a card appears twice in one list. The reorganization of September 2026, with what breaks when a subsection is renamed, is in [CONTRIBUTING-HISTORY.md](docs/history/CONTRIBUTING-HISTORY.md).

## Learning features, and why Connected formulas looks like Related

The reference began as a lookup: find the formula, read it, leave. From 2026-09-25 it is also
meant to teach, and that changed what gets built. The card rewrite (finished 2026-10-25; CONVENTIONS §1 and §2) was the
largest part: an intro that defines, a Why it works that argues step by step, figures inside the
text wherever a picture explains, and an example that uses the card's own method. Around it:

- **Flashcards** (`lab/flashcards.html`) turn any section or list into a spaced-repetition deck.
  Name to statement and statement to name are scheduled separately, because recognising a
  formula and recalling it are different skills. It stays in `lab/`, like the quiz and the
  formula web, so an experiment cannot break the app.
- **Special pages** give Wikipedia-style ways to wander: a random card or problem, what links to
  a card, every card from A to Z, the cards nothing links to.
- **Connected formulas** make the structure of a topic visible on its broadest card. Related
  answers "what else is near this"; Connected answers "what is this made of". The first version
  put a line of explanation under each name. It was replaced within the day by Related's chips,
  because two stacked sections in two visual styles read as two different kinds of thing and the
  notes repeated what the cards themselves say one click away. The notes stayed in the data as
  the editor's justification for each link.


## The interface, and what the redesign taught (2026-10-02)

README, "Four main areas", describes the pages and addresses; CONVENTIONS §13 and §14 hold the current rules for
the interface and the textbooks. The reasons behind some of the behavior, worth knowing before changing it:

- **No link lands partway down a page without context.** A group link opens the subject's single
  scrolling page with that group's heading placed just under the top bar (`scrollForRoute`), and
  it is placed again once fonts settle, unless the reader has scrolled. An earlier version
  scrolled to a cluster and left the page title off screen, which read as "a random spot".
- **Formulas, Methods and Patterns have no main page.** Rankings, "essentials" and usage bars
  were tried and judged "interesting at a glance but useless in the long run"; the index page
  that replaced them was then judged unnecessary too. A space's address opens its last-visited
  subject (`spaceEntry`), and its purpose and recently opened cards sit behind the "i" beside
  its name in the sidebar (`openSpaceInfo`). Learn and Practice keep their pages.
- **The front page is mostly navigation:** the search box, what the reader was doing (Continue
  studying, Recently opened, Your progress), one thing to try, and the way to the textbooks and
  the library. The four-step chain left it in the home-page rework (2026-10-16).
- **A problem page leads with the problem.** The statement with its figures and credit comes
  first, then a link to its source, then "How this problem works": the topic, the difficulty,
  the link to the official or AoPS solutions, the brief solution, and the Pattern, Method and Formulas it uses.
- **Custom list grouping.** A new or older custom list without a grouping choice opens flat.
  At eight visible cards, Auto group saves the current card IDs in that list's `groupedIds`.
  Later additions appear under New cards, and the button becomes Regroup until the reader
  applies it, then Ungroup. Refresh the sidebar as well as the card grid when list membership changes.
- **No holes from alignment.** Card grids are even rows: each face shows at most as many rows of
  its formulas as the Formula lines setting allows, 1 by default (`cardFormulaHtml` and `formulaRows`, with "+ N more lines"), a long formula is scaled to fit and,
  when that would be unreadable, cut back to its first equality or stacked at its arrows
  (`fitBatch`), and the summary is clamped to four lines. Figures on card faces are optional.
- **Measure in batches, and only what is on screen.** Fitting formulas one card at a time forced a
  layout of the whole page per card, and Geometry took five seconds to open. `fitBatch`
  clears, reads, writes and checks in fixed passes, and `fitCardFormulas` hands it only the cards
  an IntersectionObserver reports near the viewport. Geometry now opens in about half a second.
- **Search, tag pages and special pages belong to no space.** They span every kind, so they run
  full width with no sidebar and nothing highlighted in the switcher. Search results are one
  list in order of relevance, not grouped by kind.
- **Scroll speed is ours only when the reader asks.** At Normal the wheel handler does nothing.
  Otherwise it scales each wheel step and applies it to the innermost box that can still scroll
  that way (sidebar, dialog), else the page; small steps (a trackpad's) apply at once, a mouse
  notch glides. Its scrolls pass `behavior: "instant"`, because the page has CSS smooth
  scrolling, which would otherwise make every step asynchronous.
- **The settings preview is a fixed panel**, not part of the page: right of the settings, below
  the top bar, behind a border, its three screens sized in `fillSettingsPreview` to fit its
  height. The border sits midway between the settings and the screens, and the screens midway
  between the border and the window's edge. The page does not bounce past its ends there
  (`overscroll-behavior-y: none`): on a Mac the bounce moves the document but not a fixed panel,
  which then poked out above the top bar or below the page.
- **List sidebars.** `buildListToc` draws named sections under On this list. Lists without
  named sections have no sidebar. Use the shared `state.tools` preference for the actions below
  the section links. Hide page tools saves that preference for list and card pages. Settings
  lets the reader turn it back on.
- **List descriptions and previews.** Store an optional custom description in `blurb`, escape
  it for display and render it beneath the title with the same `topic-blurb` class as built-in
  lists. Keep descriptions when importing lists. Add-card search results are inserted after the
  page renders, so call `renderMath(results)` after each results update and include `.lar-name`
  among the inline math selectors.
- **A query can name a problem by reference** in any order and spelling ("amc10 a2025 problem 1",
  "2025 AMC 10A #1", "aime ii 2019 p 15"): `parseProblemQuery` splits glued letters and digits,
  reads contest, version, year and number, and needs at least two of contest, year and number,
  so ordinary queries are never read as references. The named problems lead the results and the
  loose word matches on problems are dropped; card results are unchanged.
- **Search works from a copy opened straight from disk.** Browsers refuse `fetch()` on
  `file://`, which silently left such copies lexical-only. The index build also writes
  `js/data/search-vectors.js` (the header and vectors in one script, base64), and
  `js/search-semantic.js` loads it through a `<script>` tag on `file://`, or when the fetch fails.
  It is requested on the first search only. Search words fold accents ("Erdős" matches "erdos"),
  in `normWord` and in the builder's `norm_word` alike.
- **Dropdowns and dialogs contain their scrolling** (`overscroll-behavior: contain`), and the
  scroll-speed handler respects it, so reaching the end of a list never scrolls the page behind.
- **A clicked "On this page" link stays marked** (`tocPinned`) until the reader scrolls by hand
  (wheel, touch, or a scrolling key): the last sections of a page can never reach the marking
  line, so scroll position alone could not mark them.
- **Card math is typeset as cards near the screen** on subject pages and study lists
  (`renderMath(container, true)` marks cards `data-math="0"`; the formula-fitting observer
  typesets each one before fitting it). Typeset math was 48,000 of Geometry's 54,000 elements;
  the page then opened with about 4,000. The two main KaTeX fonts are preloaded in index.html so
  late-typeset math does not flash invisible.
- **Punctuation stays with its math.** `bindMathPunctuation` wraps short inline math and the
  comma, period or bracket touching it in one unbreakable span, so ", so" never wraps alone.
- **Split cards share practice problems** (`splitCards` in `tools/build-problem-catalog.cjs`: LTE, PIE, homothety, symmetric
  polynomials, inversion, Lagrange): a problem tagged on either half lists on both, and neither
  counts its twin as a statistical neighbour.
- **Hand-picked and statistical lists are labelled apart.** "Related formulas / methods /
  patterns" (hand-picked, `connected.js`) shows on every card, "None yet" when empty; the
  contest profile's "Related Methods" and "Related Patterns" rows are co-occurrence, and its note
  says "(Statistically generated)". "Used by methods" reads "Methods that name it as a formula".
- **Problem hints stay in the data** (`hints` on 28 problem-db entries) but are not shown or
  searched. Whether the strategy shows at once or behind a button is a setting (Settings, Practice).
- **Long subject pages skip offscreen cards** (`content-visibility: auto` on grid cards) and the
  top bar is opaque rather than a translucent blur; together they cut Geometry's scrolling cost
  by about nine times. A card's contents are clipped to its box (paint containment), so menus
  and previews attach to the page body.
- **A card page is one article, not tabs.** Sections run in reading order: summary, figures,
  Key forms, the write-up, the formulas a method uses ("Formulas it uses" lists each card in
  `uses` with the authored line saying how it enters), Common traps, the widget, Contest profile,
  Examples, and Practice Problems, then the links outward (Used by methods / Suggested by
  patterns, Related formulas from `connected.js`, Tags; the computed Related row was removed). Every section heading carries a one-line note (`SECTION_NOTES` in
  `js/app.js`), and the sidebar lists the sections under "On this page" (`buildPageToc`). The
  co-occurrence statistic in Contest profile is called "Often used with", so it is not mistaken
  for the formulas a method depends on. Every paragraph and list item on card and problem pages
  shares one size and colour (the summary's), lists are plain bullets, and the name, kind, level
  range and importance sit on one line.
- **Contest profile is labelled rows:** Problems, Difficulty (the median, middle half and range of its
  problems' ratings), Contests (each contest's count, share and typical question number), how its share changed over time, Role (the authored sentence plus how often the card is the recorded main idea), and the common
  partners: a formula lists Common methods; a method lists Common patterns and "Often used with"
  (formulas that appear beside it in problems, kept distinct from "Formulas it uses"); a pattern
  lists "Often used with" formulas only, since its methods are already in "Methods and Formulas
  to Try". Converted methods, like patterns, show a formula on the browsing card as a thumbnail;
  a method's own page leaves it out.
  Pattern cards show their formula on the browsing card for the gist; the
  Look for / Try box leads their own page.
