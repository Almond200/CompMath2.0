# CONVENTIONS

The rules for the cards, the problems and the interface, and the checklist you follow while adding or changing one. How to work, publish and hand over is in [CLAUDE.md](CLAUDE.md); the reasons behind these rules, and longer procedures, are in [CONTRIBUTING.md](CONTRIBUTING.md); how a textbook is written is in [AUTHORING-STANDARD.md](curriculum/AUTHORING-STANDARD.md).

| You are working on | Read |
|---|---|
| a card | §0 to §6 (the new-card checklist is in §6), then §8, §9, §12 |
| a figure | §4 |
| a problem, its tags or its answer | §11, §15 |
| the interface | §16, and §14 for Learn |
| saved progress and settings | §10 |
| the checks, and working safely | §7, §13 |

The rules about cards were measured against the cards of their day. A count with a date is the evidence for its rule on that date, not the
size of the app now: `python3 tools/scan-conventions.py` prints the current counts of the cards, and Special:Statistics in the app those of the problems.

**The cards are finished (2026-10-25).** All of them are on the template of their kind, and the pass over their explanations and proofs is done; their openings were reviewed again on 2026-12-25. No card rewriting is planned. A new or edited card follows the rules below.

---

## 0. The model: four kinds

> Formulas tell you what is true; Methods tell you what you can do; Patterns tell you what you
> are looking at; Problems teach you to connect the three.

| Kind | Question | Scope | Test | Space |
|---|---|---|---|---|
| Formula | What is true? | one fact (theorem, identity, definition, standard result) | something you **remember** | Formulas |
| Method | What can I do? | one reusable move | something you **do**; still makes sense with every equation removed | Methods |
| Pattern | What am I looking at? | one recognizable configuration or situation, a hub | you can name it from the statement **before** solving, and it unlocks several facts or moves | Patterns |
| Problem | Can I use it? | one contest instance | it is a real problem | Practice |

**What earns each kind its card (agreed 2026-10-04).**

- **Method:** one move you can say as an instruction ("Reflect one endpoint across the line", "Add all the equations"), with a few steps. Anything that describes a single solving step is a method, even when it reads like a situation ("when you see X, do Y" with one obvious Y): X belongs in the method's When to use, with its lookalikes.
- **Pattern:** a recognizable configuration or situation named by what is in the statement, never by its solution ("Ellipse Tangent to a Line", "Quadrilateral Inscribed in a Circle", "Angle Bisector Extended to the Circumcircle", "A Term Far Down a Sequence"). Its card is a hub: the facts (formulas) that hold in the configuration, the moves (methods) it opens, and the clues and disguises that reveal it. A pattern earns a card only by disguise (it hides in several forms), choice (several methods could apply and the clues decide), or a toolkit (several facts hold in the configuration); otherwise it folds into its method.
- **Honesty over completeness:** a list is never padded. A method may use no formula, and a pattern's Formulas to try may say "No particular formula is needed" (the scanner accepts that sentence). A link names only a card that is actually used, never one that is merely related or proved by the method.
- **No red links:** when a card should exist, write it then. `placeholders` may name a planned card only while its batch is being written, and is empty when the batch is finished.
- **TRY in a pattern's box:** the pattern's top ideas, at most three, of either kind, in the optional `tryFirst` array; each must also appear under its Methods or Formulas to try (the scanner checks both). Without `tryFirst` the box shows the first three methods.
- **The thumbnail (the `latex` box of a method or pattern) states the key idea in general form, never an instance.** Symmetric Substitution shows $s = x + y,\ p = xy$, not the worked line $x^2 + y^2 = s^2 - 2p$; Digit Manipulation shows the place-value expansion, not one reversal identity. A second or third line is allowed only for a second distinct key idea the card covers (Normalization: $a + b + c = 1$ or $abc = 1$; Invariants and Monovariants; SFFT with and without a coefficient on $xy$). An extra line is never an example and never another formula for the same idea (the Ptolemy and power-of-a-point lines once added to Quadrilateral Inscribed in a Circle were removed for that reason). At most three lines, symbols over `\text`, written as one `\begin{gathered}...\end{gathered}` block; the card-face splitter leaves an environment whole, so separators inside it do not break it apart.
- **Depth: a card covers the full range of its idea, not only the famous case.** Symmetry Arguments gives $\frac{1 - P(A = B)}{2}$ as well as $\frac12$; SFFT covers $kxy + ax + by = c$; Forward-Backward Induction covers any forward jump whose sizes grow without bound, with doubling as the best-known case; Boxing a Tetrahedron covers the corner tetrahedron as well as the alternate-corner one.
- **Methods stand on their own.** A hyper-specific pattern may have a matching hyper-specific method when the move really is used only there. A general method is never written as if it belonged to one pattern: its name, box, thumbnail, and When to use describe the general move and name several settings, and the pattern it pairs with is one of those settings ("Turning Averages into Totals" also covers average speed, mixtures, and expected value). Names are scoped to the move's real reach: "Adding Groups of Equations", since sometimes only some equations are added.
- **Proof Methods** is a fifth Methods subsection (subject `proof`, write-ups in `js/data/details/proof-details.js`, which `index.html`, `scan-conventions.py`, and `validate-problem-db.js` load). It holds ways to structure a proof, induction and descent in their variants, and existence arguments; the extremal principle, invariants, double counting, bijections, and the probabilistic method stay under Counting & Probability and are named in the group blurb.

A pattern **suggests** methods and a method **uses** formulas (both written on the card); every
card **appears in** problems (derived from problem tags). A formula never says "when you see X, do
Y"; a method is never a formula with a process attached; a pattern never solves the problem; a
problem never teaches a theorem.

**The template of each kind.** Every card's kind is recorded in `tools/data/rewrite-register.json`, under `conversion` (`formula`, `method` or `pattern`); `tools/add-cards.py` adds a new card there. `scan-conventions.py` enforces the kind:

- a method needs `when`, `move` and `uses` (formula ids), plus a short `latex`, the gist at a glance: it is the browsing-card thumbnail and, on the method's own page, the formula box above the Overview box (When to use and Core move), as on a pattern page; a pattern needs `recognize` (2 to 5 signals) and `suggests` (method ids, or a planned id listed under `placeholders`); a formula carries none of these;
- each kind allows only its own `##` headings (formula: Key forms, Conditions, Why it works, Useful observations, Applications, Full proof, Contest profile; method: When to use, How, Why it works, Formulas it uses, Common traps, Full proof, Contest profile; pattern: Distinguishing clues, Methods and Formulas to Try, Common traps, Contest profile);
- a method's write-up opens with "## When to use", above How: the situations that call for the move, in more detail than the box's one line, including rules of thumb from experience. The app lists under it, as "Suggested by patterns", the patterns whose `suggests` name the method ("None yet" until one does);
- a method's "## Formulas it uses" is a list, one `- [[id]]: how it enters` bullet for each card in its `uses`, in the same order (the scanner checks both). Each line says what the formula does inside the move, so the reader is never left with a bare link. A fact that is not one of those formulas (how many rows a table has, why a construction reaches the bound) belongs in How or Why it works instead;
- a pattern's "## Methods and Formulas to Try" may open with prose (and a figure), then holds two lists, `### Methods to try` and `### Formulas to try`, one `- [[id]]: explanation` bullet per card. The methods are exactly the pattern's `suggests`, in the same order, so the box and the section never disagree; each explanation says how the move applies to this shape. The formulas must be formula cards. A planned method (a placeholder id, only until its batch is finished) is written the same way and shows as a red link;
- it warns, without failing, on a method with more than six How steps or no `uses`, a pattern with more than four suggested methods, and a pattern tagged on fewer than two problems.

**Re-sorting a card between kinds.** Moving a card to another kind (a formula-like pattern to Formulas, a pattern that is really one move to Methods) moves its object between data files and keeps its id, so links, lists, problems and stars follow it. A card that is both a fact and a move is split into a formula card and a method card that `uses` it, the method keeping the old id (Inclusion-Exclusion: the formula `inclusion-exclusion` and the method `pie`). Merging two cards keeps the stronger id, carries over the other's keywords and examples, retags its problems, and rewrites every list and link to the kept id. The dropped id goes into `MERGED_IDS` in `js/app.js`, so its old address still opens the kept card (Symmetric Substitution into Rewriting in Elementary Symmetric Polynomials, 2026-10-04). A card that names a category rather than one move (Auxiliary Lines, The 3D Playbook) is not a card: its content becomes the group's blurb and its moves become their own cards. After any re-sort, run `check-lists.py` (route completeness), and rebuild the search index at the end of the step.

**The description** of a method or pattern must not repeat its box: the box says when and what, the description says what the move or shape is and why it exists.

**Groups.** Each subject is divided into groups: topics for Formulas (the subsections), method
groups and pattern families for Methods and Patterns (`groups` in `patterns.js`). Every group has
a one-sentence `blurb` saying what the group is, written to the prose rules (commas rather than em dashes, no bold,
Oxford comma). The subject page shows each group under its heading with its blurb, and a group's
title is slugged into its address, so renaming one changes a bookmarkable URL.

**The app's purpose.** It is explanatory, useful and helpful: each card explains why its fact or move works, has a figure wherever a picture helps, covers the idea with its real depth and breadth (missing cases, variants, converses, where it fails), and nothing in the app is redundant.

---

## 1. The card

Exactly two field orders exist, and nothing else. Copy one of these.

**Subject file** (`geometry.js`, `algebra.js`, `number-theory.js`, `counting.js`):

```js
        {
          id: "kebab-case-id",
          name: "Title Case Name",
          latex: String.raw`...`,
          description: String.raw`...`,
          keywords: ["...", "...", "...", "..."],
          importance: "high",
          tier: "AMC",
          level: ["AMC10", "AMC12", "AIME"]
        },
```

**`patterns.js`** (methods and patterns). Same, plus `type` and `subject` immediately after `name`:

```js
          type: "method",       // or "pattern"
          subject: "counting",  // geometry | algebra | number-theory | counting
```

- `type` and `subject` appear on every `patterns.js` card and on no subject-file card.
  Putting either in a subject file, or omitting either from `patterns.js`, is always wrong.
- `latex` uses `String.raw` on every card. Use it even when there is no backslash.
- **never write a raw `<` followed by a letter inside `$...$`** — write `\lt`. Every one of these
  strings reaches the page through `innerHTML`, so the HTML parser sees `<j` as the start of a tag
  and eats everything up to the next `>` before KaTeX is ever called. This shipped once as
  `$\sum_{i<j} \lvert \vec v_i \times \vec v_j \rvert$` on `zonogon-minkowski`: the bullet lost its
  formula and the bullet after it was mangled too. `scan-conventions.py` checks every `String.raw`
  literal in the data files — descriptions, `latex`, write-ups and examples alike — and it looks
  only *inside* math spans, because matching across the gap between two formulas just flags the
  intentional `<br>` in examples.
- A `latexPlain`, where a card needs one, comes right after `latex` (see "Expanded notation" below).
  `tools/scan-conventions.py` reports any other order; the five method cards it lists have all their fields and a `latexPlain`.
- Every card has a `latex` and a `description`. **0** cards omit either.

### Tiers

A card's `tier` says where it is **first needed**; later stages still use the earlier tricks.

| Tier | Meaning | Evidence |
|---|---|---|
| `AMC` | needed on AMC 10 or 12, problems 1 to 25 | tagged on an AMC problem, or an AMC 10/12 or MATHCOUNTS level tag |
| `AIME Early` | first needed at AIME problems 1 to 10 | tagged on AIME 1 to 10 and no AMC problem |
| `AIME Late` | first needed at AIME problems 11 to 15 | tagged only on AIME 11 to 15, or an AIME-level tool with no early use |
| `Olympiad` | beyond the AMC and AIME | no AMC or AIME problem needs it; olympiad level tags only |

- Judge a new card by the problems it would be tagged on and by the rubric, not by how hard it feels: a short fact can be AMC and a long method AIME Late.
- **Importance is judged inside the card's own subsection** (a formula topic; for methods and patterns, the subject), never globally, and never by tier: an important Olympiad formula is High, an unimportant AMC formula is Low. Five values: `high`, `medium`, `low` (roughly the top quarter, the middle half, the bottom quarter of the subsection), `lower`, and `lowest`. **Lower** is marginal use: something that might be needed once in ten years (Chebyshev's Sum Inequality). **Lowest** is for a card that is confidently never used on a contest and is in the app only for completeness or beauty (Cardano's Cubic Formula, Morley's Trisector Theorem). A card with even one tagged problem is Lower at the most, never Lowest, unless the owner decides otherwise by name. The first reviewed assignment is `docs/history/notes/importance-proposal.md`; the Lowest level was added on 2026-10-10 and 21 cards moved down to it from Lower (the list is in `docs/history/changelog/2026-10.md`). This replaces the old pre-2026 `lowest` tier, which was retired and meant something else.
- Tier and importance are shown together as **one split oval**: the contest tier on the left, the importance (HIGH, MED, LOW, LOWER, LOWEST) on the right in a lighter tint of the same color. There is no setting to switch labels (removed 2026-10-10: two label systems were confusing).
- A card shows exactly one tag beside its kind, the split oval. The `level` array is not shown as text (no MATHCOUNTS / Olympiad wording beside the badge) and is no longer a filter; it remains in the data for Special:Browse and the lab. Nothing on a card may say the same thing twice.
- **The filter is one global filter** (contest tier and importance), stored under `mq-settings.filter`, applied identically to subject, group, and topic pages, the sidebar (counts and greyed links follow it), and a card listed in two subjects (`ALSO_LISTED_IN`). It is never per section.
- A subject page uses the chosen card order, Curated (file order, the default) or Most used (the cards the most practice problems use first). The By contest tier order was removed on 2026-10-23 at the owner's request; a stored "tier" reads back as Curated. Lists a reader curated, search results, and tag matches keep their own order.
- The reviewed assignment of every card, with its problem evidence, is `docs/history/notes/tier-proposal.md`. A new card's tier goes in the card and, when the table is regenerated, in that file.
- `scan-conventions.py` fails on a card with a missing or unknown tier.

### Field values

| field | measured |
|---|---|
| `importance` | five values: `high`, `medium`, `low`, `lower`, `lowest`, judged within the card's subsection (see "Tiers"); shown in the split oval beside the tier |
| `tier` | the contest level, one of `AMC`, `AIME Early`, `AIME Late`, `Olympiad` (see "Tiers"); every card carries one, after `importance` and before `level` |
| `level` | drawn from `MATHCOUNTS`, `AMC10`, `AMC12`, `AIME`, `Olympiad`. No other string appears |
| `keywords` | median 7, max 18. Four is the floor — never ship fewer |
| `name` | median 25 characters, max 60 |
| `description` | median about 410 characters, 90th percentile about 590. Three to five sentences, to the intro standard below |

### The intro (`description`) standard

The description is the card's introduction. It is the first prose on the card's page, and its
**first two sentences are all the section grid and search results show** (`firstSentences` in
`js/app.js`), so those two must stand on their own. Adopted 2026-09-25 and met by every card, after a reader put it
exactly: the old intros read "like someone who knows what they are talking about but isn't doing
a good job of explaining it".

- **Sentence one defines the topic of the card** — what the object, result or method is — before
  any formula variant, use case or caveat. A term is defined ("Two integers are congruent modulo
  $m$ when they leave the same remainder"), a theorem is stated in words ("In a right triangle,
  the square of the hypotenuse equals the sum of the squares of the two legs"), a method says what
  it does ("Stars and bars counts the ways to split $n$ identical objects into $k$ labeled
  groups"). Never open with a list of variables ("For a cevian of length $d$ dividing side $a$
  into..."), a mnemonic, a fragment ("For nonnegative reals; equality iff all equal"), or the
  conditions under which something happens before saying what it is.
- **Sentence two says when you reach for it and what it buys you.**
- Then conditions, variants and symbol meanings, woven into sentences. Three to five in all.
- **Links are allowed, and the first mention gets one.** The card page linkifies its
  description; the grid, search results, previews and the search index read it as plain text.
  See Cross-links below for the first-mention and capitalization rules.
- **Search reads it.** Descriptions feed both search channels, so rebuild the index and run the
  eval once, at the end of the step (§7). A specialisation's intro must not paraphrase the general card's
  defining phrase: "The line through the circumcenter and the orthocenter..." on
  `euler-line-parallel-side` took "line through the circumcenter centroid and orthocenter" off
  `euler-line-ratio`, and "the circle that touches $AD$, touches $BC$..." on `sawayama-thebault`
  took "radius of the circle touching all three sides" off `inradius-area`.

### Expanded notation

The notation setting has a sigma form and an expanded form, and the expanded form must never show
a sigma. Adopted 2026-09-27, after Cauchy-Schwarz still showed $\sum$ in its formula box with
Expanded selected: only 13 cards had a written-out twin, and the gate that should have caught the
rest matched `\sum\b`, which misses `\sum_`, so it saw 17 of the 93.

- **A `latex` containing `\sum` or `\prod` needs a `latexPlain`**, directly after it, with the
  terms written out: `a_1 b_1 + a_2 b_2 + \cdots + a_n b_n`, not a sigma with its index spelled
  differently. Every such card has one.
- **A Key forms bullet with a sigma writes both forms**, `\alt{sigma form}{expanded form}`.
  `notate()` in `js/app.js` picks the side the reader chose, and `sigma_form()` in
  `tools/build-search-index.py` indexes the sigma side so search is unaffected.
- Body prose may keep sigma notation: rewriting every derivation would introduce more errors than
  it removes. The rule covers the formula box and Key forms, which is what the setting promises.
- **The sigma form appears once.** A `latex` holds the sigma form only; its written-out twin
  goes in `latexPlain`, never beside it in `latex` as well, or the Sigma setting shows the same
  sum twice. Hockey Stick, Vandermonde and the Binomial Theorem carried both from before the
  setting existed (fixed 2026-10-03). A written-out part that says something else (a definition
  such as $A_k = a_1 + \cdots + a_k$, an index range, a worked special case) stays in `latex`.
- `scan-conventions.py` fails on a sigma formula box with no sigma-free `latexPlain`, a formula
  box that shows a sum both as a sigma and written out (same left or right side), a Key forms
  bullet that still shows a sigma in the expanded form, and a malformed `\alt`.

### Headings, subheadings and labels

One format, so every page reads alike (owner, 2026-10-03):

- **Section headings** are the write-up's `##` headings, in sentence case ("Common traps",
  "Why it works"), each with its one-line note underneath. A heading the owner named keeps their
  capitals ("Methods and Formulas to Try", "Practice Problems").
- **Subheadings** inside a section are `###` in the write-up, rendered as a short line of
  semibold, dimmed text in sentence case: "Methods to try", "Formulas to try".
- **Box labels** (a method's "When to use" and "Core move", a pattern's "Look for" and "Try")
  are small capitals in the box.
- **None of these ends in a colon.** The one exception is a row of label and value, where the
  colon separates the two: the Contest profile rows ("Difficulty:", "Role:"), which the owner asked
  to have colons, and "Pattern family:".

### Naming

The id does **not** have to resemble the name — `pie` is "Principle of Inclusion-Exclusion (PIE)".
This is exactly why the duplicate check in §5 must search names, not ids.

**One idea per card.** A card that would hold two is split (§0, "Re-sorting a card between kinds").

### Formula lines (2026-10-11)

A browsing card shows at most as many rows of its formulas as the Formula lines setting allows (1, 2, 3, or All; default 1), so write a thumbnail with the most important formula first. A row is one form (forms are separated by `\qquad`) or one row of a `gathered` block. The card's own page always shows every form.

### A card's thumbnail and description stand on their own (2026-10-11)

From the owner's review of the cards. The thumbnail (the formula box) and the description must be readable without the write-up: every symbol in the thumbnail is defined there or in the description (not only in the write-up: a $P$ or an $E$ that only Key forms defines is a bug); a formula that needs a hypothesis states it beside the formula (with or without replacement, $ab > -1$, $N$ independent of the terms or a stopping time, $n \ge 2$, an absolute value on an area, which unit a count is in); two counts that could be confused (unit triangles versus cells) get their unit named; `\gg` and `\ll` mean "much greater" and are never used for "at least 2 apart" (write $k_i \ge k_{i+1} + 2$); and a title and its description spell a name the same way. **One fact, one home:** a formula appears on the card that owns it and nowhere else, as a thumbnail form, a Key form, or a description sentence; other cards point to it with one link. A keyword is listed once per card. Mechanical checks in `tools/scan-conventions.py`: a tab or other control character in any `js/data` file, and a repeated keyword inside a card, both fail. `tools/find-duplicate-forms.py` lists formulas on two or more thumbnails and thumbnail formulas repeated in the card's own description, as candidates for a person to judge.

- **A formula box that holds prose instead of a formula** is rewritten only after the owner approves the list of boxes to rewrite. A box that cannot be shortened stays as it is.
- **Do not over-pack a formula box.** The old box of the British Flag Theorem was the example of too much.

### Figures are reference cards (2026-10-11)

A shape (a regular polygon of a given side, a cube, a tetrahedron, an equilateral triangle) is filed as a **formula card**, a reference of the facts that belong to the shape, in Polygons & Quadrilaterals or Solid Geometry (3D). It is not a pattern card: a shape is too broad for "what am I looking at" to tell you what to do. The basic facts of one shape live on one card, the general formulas (Quadrilateral Area from Diagonals, Regular Polygon Area, Polygon Angle Sums) stay separate, and no fact is stated on two cards: the other card links to the one that has it. A figure that does carry a real set of clues and moves, such as An Isosceles Trapezoid, stays a pattern.

---

## 2. The write-up — mandatory, in `js/data/details/<subject>-details.js`

**One write-up for every card, no orphans, no card without one.**

The headings depend on the card's kind (the scan fails on a heading the kind does not allow):

```
formula         ## Key forms, ## Conditions, ## Why it works, ## Useful observations,
                ## Applications, ## Contest profile, and optionally ## Full proof
method          ## When to use, ## How, ## Why it works, ## Formulas it uses,
                ## Common traps, ## Contest profile, and optionally ## Full proof
pattern         ## Distinguishing clues, ## Methods and Formulas to Try,
                ## Common traps, ## Contest profile
```

The denesting-radicals method also has a Key forms section for the general two-root identity. Every formula card has a Key forms section (since 2027-01-02). `## Full proof` renders collapsed behind a "Show
full proof" button. "Pattern and method anatomy" below says what each section holds.

- **Why it works explains; Full proof proves.** Open Why it works with the idea in one plain
  sentence, then the argument step by step at a strong AMC 12 reader's level, each step saying why
  it is allowed, in short paragraphs. No compressed gaps like "factors as a difference of squares,
  twice". A concrete instance (the divisors of $360$) is often the clearest way in.
- **Add a Full proof when Why it works is an outline or an instance** and a complete argument is
  within contest reach: the general expansion behind Vieta, unique factorization behind the
  divisor count, the determinant behind barycentric area ratios. Do not add one to a method or
  pattern with nothing to prove, and do not duplicate a Why it works that is already complete.
  Where the real proof is beyond contest level, say so in Why it works instead.

- Key forms lists the shapes a technique takes, not worked examples.
- **Each bullet leads with the maths, then ` — `, then the gloss:** `- $\frac{n!}{n} = (n-1)!$ — n rotations
  of a row give the same circular arrangement`. It does not lead with a bolded phrase; bold never
  renders, so `- **the division** — ...` reaches the reader as literal asterisks. The ` — ` here is a
  structural separator and does not count against the em-dash budget.
- **On a card page the gloss reads like the rest of the bullet** (owner, 2026-12-11): the ` — ` becomes a colon and the gloss keeps the bullet's colour and size, never a dimmer or smaller note (`.detail .key-forms .kf-note` in `css/styles.css`). Key form fractions are `\frac`, never `\dfrac`, so a bullet stays the height of the text around it (owner, 2026-12-11: 602 were converted on 201 cards); the formula box and displayed proofs keep their display fractions.

### Prose rules

- **No `**bold**` and no `*italics*` anywhere.** Markdown emphasis is never processed; it reaches the reader as literal
  asterisks. No write-up contains `**`. (A widget's caption in `js/geo-interactive.js` or `js/math-tools.js` is raw HTML, so `<b>` works there.)
- **Em dashes: a preference, not a rule** (owner, 2026-12-25: "just a suggestion for more natural writing, not something that
  is like a rigid rule"). Write naturally and prefer a comma, a colon, or a new sentence, but an em dash is fine where it
  reads best. Nobody needs to sweep for them. (The ` — ` in Key forms is a structural separator and does not count.)
- **The Oxford comma, always**: "$7$, $11$, and $13$", "acute, right, or obtuse". Adopted
  2026-09-27; 303 series were corrected by hand review (a pattern cannot tell a series from a
  pair inside a longer phrase, so there is no gate: "a sum or difference" and "right and up"
  take no comma).
- **American spellings** everywhere: `center`, `color`, `recognize`, `canceled`, `labeled`, `toward`. The cards and the textbooks were all brought to
  them on 2026-12-25 (owner), so fix a British form where you meet one. Contest statements, published titles, and
  British search words in `keywords` stay as they are.
- **Large numbers get a comma**, from four digits up, written `{,}` in math: `$1{,}274$` (owner, 2026-12-25).
  Not on years, exponents and subscripts, digit strings and numbers in other bases, or ratings. A contest
  statement stays as printed. **One passage, one way** (owner, 2026-12-25): a solution writes four-digit numbers
  the way its statement or choices do, but once it needs a longer number, all its numbers get commas, so that no
  line reads `10{,}160+5040`. A problem about digits keeps all its numbers bare. In a list the end of a range
  takes its comma (`1,2,\dots,1{,}000`), and other lists and pairs put `,\ ` between the items
  (`3,\ 2{,}523,\ 5{,}043`). Never a thin space (`10\,080`).
- **`### ` subheadings** may split a long section into named parts (First-Step Analysis splits How by the kind of question); they render like a pattern's "Methods to try" label. Only the `##` headings are fixed by the kind's template.
- **Tables** are a block of `| a | b |` lines, header row first and an optional `|---|---|` row under it; cells take math and [[links]]. Use one when a computation runs in rounds or cases (the step-by-step probability table on First-Step Analysis), and introduce it in prose so the page reads as an explanation, not a list of numbers.
- **Do not point at the page you are on.** A sentence never refers to its own section or card ("at the end of this section", "as below", "as the figure on this card shows", "(the last kind is handled below)"): the reader is already reading it, and the sections are in order. `scan-conventions.py` flags these phrases ("a sentence pointing at its own section or card").
- **Similarity and congruence tests are named without marks.** AA, SAS, and SSS are the names of both families; the card says in words which one it is about, rather than adding a `~` to some and not others.
- **A formula's Key forms hold facts about that formula only.** A fact that belongs to another card moves there (the equal base angles and cyclic test of the isosceles trapezoid left Consecutive Angles of a Trapezoid for the figure's own card).
- **Names say what the card is at a glance, including its setting.** A parenthesis in a name is for the technique's common label, as in "First-Step Analysis (States)" and "Counting Restricted Sequences (State Machines)".
- **A paragraph begins with explanation, never with an example.** Say what the idea is and why it holds, then bring in a case as part of the explanation (2026-10-10, owner).
- **Examples are not copied between cards.** Each worked example asks its own question and shows its own nuance. Two cards may use the same lengths (the 13-14-15 triangle, 3-4-5) when the questions differ, so that each example teaches what its own card is about; what is banned is the same question with the same numbers on two cards (amended 2026-10-12, the owner: "it's ok if triangles in examples have the same lengths, just make sure that their nuances are different, not copied"). `scan-conventions.py` fails when two converted cards' triangle examples share three numbers and their questions are near-copies (word overlap of at least 0.45), and lists the pairs that share only the numbers.
- **Several forms in the thumbnail when the card has several case forms.** "Acute, Right, or Obtuse from the Sides" shows $c^2 < a^2 + b^2$, $c^2 = a^2 + b^2$, and $c^2 > a^2 + b^2$, each with its angle condition; an inequality shows its equality case; a result with a converse shows both directions. Forms are separated by `\qquad` and stack in one block. Check this on every card you convert.
- **Calculus is typeset properly:** the differential is upright and thin-spaced, `\int A(h)\,\mathrm{d}h`; `\lim`, `\sin`, `\log` always carry their backslash. `scan-conventions.py` flags an integral with a slanted or unspaced differential.
- **Math in a card name typesets everywhere the name appears**, back links included (`.back-link` is on the `renderMath` list).
- **No nested lists in a write-up.** The renderer does not support them, and an indented sub-list breaks the whole numbered list into one paragraph. Use a flat list, or a paragraph followed by a separate bullet list.
- **Never a raw `<` inside maths.** The write-up, the description and a problem `strategy` are all
  inserted as HTML before KaTeX runs, so `<` plus a letter opens a tag and the browser silently eats
  the rest of the line. Use `\lt` and `\gt`.

### Cross-links

Always `[[card-id|display text]]`, never bare `[[card-id]]` in prose; the list bullets of "Formulas it uses" and "Methods to try" use `- [[id]]: ...` by design. A bare link renders the
card's full Title Case name, which rarely fits a sentence.

- **Link the first mention, once.** Read the page in order: the description, then the write-up's
  sections in their order. The first time another card is mentioned
  carries the link, and later mentions stay plain. Adopted 2026-09-27, when a reader found
  "Fermat's Little Theorem" unlinked in an intro and linked two paragraphs later, and
  capitalized differently each time. 212 links were moved to their first mention (154 of them into
  descriptions) and 52 repeat links removed. `scan-conventions.py` fails on a link placed after an
  earlier plain mention of the same card and on a card linked twice on one page. Exempt: a link
  whose text points at a card ("see that card"), which would point at nothing if unlinked, and a
  short list of pairs in the scan where the earlier words are a different sense ("the altitude"
  is not the altitude-to-the-hypotenuse result).
- **Linking never changes capitalization.** Write the phrase exactly as the sentence would have it
  unlinked. A named result is a proper name and keeps its capitals everywhere, linked or not: a
  theorem, lemma or "Law of ...", or a formula, identity, inequality, sums, principle or criterion
  named after a person, is written as its card titles it: "[[fermats-little-theorem|Fermat's
  Little Theorem]]", "the [[law-of-cosines|Law of Cosines]]", "[[vietas-general|Vieta's
  Formulas]]". A particle keeps its sentence case ("de Moivre"). Everything else is a common noun
  and is lowercase mid-sentence: "[[gcd-substitution|gcd substitution]]", "[[mass-points|mass
  points]]", "the [[euler-line-ratio|Euler line]]" (a person's name inside stays capitalized).
  417 lowercased named results were fixed; the scan derives the list of named results from the
  card names and fails on any written without its capitals.
- **Never put `$...$` inside a link's display text.** `linkifyCards` (`js/app.js`) splits the prose on
  `$...$` *before* it matches `[[...]]`, so a link whose label contains math is torn across two parts,
  the pattern never matches, and the raw `[[id|...]]` is printed to the reader. It fails silently: the
  validator passes, and no red link (`.red-link`) shows because no link was ever produced. Write
  `[[trig-area|the sine area formula]] $\tfrac12ab\sin C$`, never `[[trig-area|$\tfrac12ab\sin C$]]`.
  Three occurrences existed when this was found; a corpus check is one grep for `\[\[[^\]]*\$`.
- **A description's links render on the card page only.** `js/app.js` keeps the linked text as
  `descriptionLinked` for `renderDetail` and replaces `description` with the plain text for every
  other use (grid, search, previews), `lab/lab-common.js` strips links for the Formula Web, and
  `tools/build-search-index.py` indexes the plain text. Anything new that reads a description
  must read the plain one. (Until 2026-09-27 descriptions were never linkified and a link in one
  printed raw; the scan's old check for that is gone.)
- **Do not write a paragraph in order to hang a link on it.** Link where the sentence was going to
  mention the idea anyway. A sentence that exists only to list three neighbouring cards is padding;
  a sentence that says how this card differs from them is not.

The validator fails on an unresolvable target, which is the safety net for a renamed card. After adding a card run `python3 tools/build-cross-links.py --seed`
(the alias table is generated from card *names*, so a new or renamed card leaves it stale), then
`--report` and judge each candidate in context. Three classes of candidate are permanent false
positives and should be rejected every time they reappear:

- "extended Euclid" or "run symbolic Euclid" offered a link to `euclids-lemma`. Both mean the
  *algorithm*, not the lemma.
- the phrase "digit sums" offered a link to `digit-sum-carries`. In `divisibility-rules` and
  `repeating-decimals` it means $10 \equiv 1 \pmod 9$ or the digits of a repeating block, neither of
  which involves a carry; `divisibility-rules` is the card those mean (it absorbed `digit-sum-mod-9`).
- **a mathematician's name is not a card match.** "Brahmagupta's" in `cyclic-perpendicular-diagonals`
  means Brahmagupta's *theorem* (the perpendicular from the diagonal intersection bisects the opposite
  side), not `brahmaguptas-formula`, which is his area formula. Likewise "Pappus' chain" in `arbelos`
  is the chain of circles, not `pappus-centroid`, which is the solid-of-revolution theorem. Both
  reappear on every `--seed`, and both are rejections.
  The library now holds **three** distinct Pappus results — `pappus-centroid` (solids of
  revolution), Pappus' chain (a clause inside `arbelos`), and `pappus-hexagon` (the projective
  theorem) — so the bare alias "Pappus" is genuinely ambiguous and `build-cross-links.py` holds
  it back rather than guessing. That is the wanted behaviour: do not resolve it by hand.

### The Contest profile is a role, not an example (2026-10-10)

This is the rule for the `Contest profile` heading, which every formula, method and pattern card may have.

The "Contest profile" line says in words how and where the card shows up in contests and what it
is usually paired with. It never carries a worked example: no quoted sample problem, no computed
value, no numbers-and-equals. A reader who wants an example has the Examples section. The gate in
`tools/scan-conventions.py` ("worked examples or formulas in a Contest profile") flags a quoted
phrase that contains a digit, a dollar sign, or starts with a task verb, and any formula that
contains an equals sign with a digit; 62 profiles were rewritten into plain description when it
was added.

The computed rows that name cards or topics (Common methods, Related Methods, Topics) are bullet lists, one link to a line (owner, 2026-12-30).

**What is computed around it (2026-11-11).** The authored sentence is the Role row. Everything else
in the profile is computed from the card's tagged problems: five headline figures (problems, one
in how many of all problems, rank among the cards of its kind, median rating, years seen), then
the rows Contests (problems, share of that contest's problems, typical question number),
Difficulty (median, middle half, range, and the ratings stacked by contest), Topics (the five tree
nodes its problems are filed under most) and Over time (its share of each five-year period). Small
numbers get less: under 5 problems a row is one line, under 8 the ratings are listed and not
charted, under 30 there is no Over time row, and a contest with under 100 problems in the
collection shows a count, not a share. Contest colours are the level tokens, as in the difficulty
charts. Because the counts are computed, the Role sentence should not state one.

**A topic has a profile too (T6, 2026-11-11).** On its Problems by topic page, under the subtopics:
four figures (problems, one in how many, median rating, years seen), then a Topic profile with the
same Contests, Difficulty and Over time rows computed from the problems filed under the topic and
its subtopics, and a Cards row in place of Topics: the six cards those problems cite most. The same
small-number rules apply. The profile folds away with its Hide button and stays folded while
browsing; the figures stay. `profileParts` in `js/app.js` builds the shared parts for both.

### Every claim is proved, or points to the card that proves it (2026-10-10)

The owner's note on Lucas' Theorem and Odd Entries in a Row of Pascal's Triangle: the cards were
"cool" but did not prove every idea they mentioned. The standard from now on: each Key form and
each named corollary has an argument in Why it works (a lemma, the steps, the conclusion), or it
is a cited theorem whose own card proves it. A result whose proof is beyond contest level (Poncelet's
closure theorem, the Descartes Circle Theorem, Zsigmondy's Theorem) may be quoted: Why it
works then says that it is quoted, not proved, and names a source. A long argument goes in a Full proof section. Short
paragraphs stay under 500 characters, so a proof is written as a sequence of short steps. The
proof-depth pass over every card was done in step E (finished 2026-10-25).

### Break up big paragraphs of explanation (2026-10-10)

A long explanation is never one block of prose with inline math. Put the key equation of each step on its own centered line (`$$...$$` as its own paragraph), add a figure where a picture helps (`{{figure:name}}`), and open a step with a plain lead-in ("Step 1, the lemma."; no markdown bold or italics, the scanner rejects them). Keep each paragraph under 500 characters. Applied first to Lucas' Theorem and Odd Entries in a Row of Pascal's Triangle; every new or rewritten card follows it, and the proof-depth pass (plan step E, finished 2026-10-25) applied it.

### Pattern and method anatomy (2026-10-11)

What a method card and a pattern card hold, section by section. The scanner reports the counts as warnings.

**A pattern card (a configuration you recognize).**
- The description opens with one plain sentence naming the situation ("This is the configuration of ...", "This is the problem where ..."), then says what is true of it and what the clues decide.
- *Distinguishing clues* is a list of at most five clues, one per bullet, with the disguises (a hidden circle, a hidden rotation) and one near-miss that looks like the pattern and is not ("Not this pattern: ..."). A pattern never contains the solution.
- *Methods and Formulas to Try* may open with the facts the figure carries (a few lines, one display), then lists at most four methods, each with one sentence saying how the move applies to this shape, and the formulas, each with the fact it contributes. `tryFirst` is the top three, in order of use.
- *Common traps*: at most four. *Contest profile*: a role, never an example ("The Contest profile is a role" above).
- The example does the plainest thing the pattern allows. A pattern that needs two examples is two cards.

**A method card (a move you make).**
- *When to use* names the situations, then the lookalikes where the move is the wrong one.
- *How* is at most six steps, one imperative sentence each, then one short illustration that is not the card's Example.
- *Why it works* says why the move is valid and where it stops being valid.
- *Formulas it uses* has one bullet per card in `uses`, in order. *Common traps*: at most four.
- The test: the move can be said without "and". A method that is two moves is split.

**Shared.** One idea per bullet, no paragraph over 500 characters, plain lead-ins, no bold or italics, links once at first mention.

---

## 3. The example — mandatory, in `js/data/examples-supplement.js`

**One example key for every card. Zero cards lack one.**

Shape is `{ q, s }`: a clean question, and its solution behind a Show Solution button. A printed card shows every solution, and hides the buttons, the AoPS links and the back links (owner, 2026-10-17).

```js
window.MATH_EXAMPLES["your-card-id"] = { q: String.raw`...`, s: String.raw`...` };
```

- **The file is not one object.** It is a long series of separate `Object.assign(...)` blocks
  followed by individual `window.MATH_EXAMPLES["id"] = {...};` statements. Appending before "the last
  `};`" drops your entry *inside the last example's object*, where it parses fine and silently never
  loads. Use the standalone-statement form above, appended at the end of the file.
- Never use a card's dead inline `example:` field. Those 143 fields were deleted for drifting.
- **The example uses the card's own method.** An example is there to show the card at work, so
  its solution must run through the card's idea, not a different route that happens to reach
  the answer. `tangency-condition` (Unique Solution ⟹ Tangency) shipped an example asking when a
  line "touches" a circle, so the step the card teaches, reading "exactly one solution" as a
  tangency, never happened. Its second version did make that step, on a shifted circle whose
  algebra buried it. It now asks when $x^2 + y^2 = 1$, $y = x + c$ has exactly one solution,
  reads that as tangency, and sets the distance from the origin to the line equal to $1$. Check
  this for every example you write or review, and prefer the simplest instance that still needs
  the method.
- **A legacy practice question never repeats the worked example.** The card page lists `MATH_EXAMPLES[id]` and then the older `MATH_PROBLEMS[id]` questions from `js/data/problems/geometry-problems.js` and `extra-problems.js`, numbered as further examples. A practice question that is the same exercise, with the same numbers or only new ones, read as two copies of one problem; 40 such repeats were removed on 2026-10-04. `tools/check-example-repeats.js` (run by `scan-conventions.py`) flags any pair with word overlap of at least 0.45, or the same numbers with overlap of at least 0.25; a pair read and kept because it exercises a different aspect goes on the scanner's `_REPEAT_OK` list.
- **Do not repeat a neighbour's worked numbers.** `gcd-lcm-product` already counts the pairs with
  $\gcd = 6$ and $\operatorname{lcm} = 210$, so `gcd-substitution`'s example uses a sum
  condition instead, which is the part of the substitution the other card does not show.

---

## 3b. Practice problems — mandatory, at least two per card (owner, 2026-10-25)

**Every card has at least two practice problems, and a new card has them before it is committed.** `node tools/practice-gaps.js --check` is a gate in `tools/gates.sh` and fails on any card under two (`--list` names them). A practice problem is either:

- **a linked contest problem**: a problem in `problem-db.js` that cites the card in `cards` or `alternateCards`. The tag goes on only where the problem's written route really uses the card (§11), never to give a new card its problems; a tag on a shared AMC 10/12 problem goes on both twins (`node tools/add-tag.js <card> "<ref>"`). The strategy names the card at the step that uses it; or
- **a supplementary exercise** in `js/data/problems/extra-problems.js` (`MATH_PROBLEMS[id]`), used only when no real contest route uses the card. It asks its own question, never repeats the worked example (§3) or a neighbour's numbers, and every number in it is checked by computation.

Search the whole archive for real routes first (`node tools/few-tags.js`, LIVE's concept hints, the card's keywords); exercises are the fallback, not the default.

---

## 4. The diagram — mandatory for geometry

**Every geometry card has a diagram (all of `geometry.js`, and every geometry method in `patterns.js` too).** It is not a strong tendency, it is the rule: a
geometry card without a figure is incomplete. The count first reached 200/200 only after a card shipped
without one and had to be fixed, which is why `tools/scan-conventions.py` exits non-zero on any
geometry card missing a diagram.

Elsewhere it is the exception, reserved for configuration-heavy figures: about one card in ten in algebra and
counting, almost none in number theory. In-text figures are counted
separately: a little over 200, on 182 cards, in every subject.

- **Figures inside the text.** A paragraph that is nothing but `{{figure:name}}` draws
  `BODY["card-id"]["name"]` at that point in the write-up. Use one wherever a paragraph describes
  something the reader would otherwise have to imagine: a construction, a labelled configuration,
  a before-and-after, a worked diagram (`barycentric-coordinates` marks two points on the sides,
  turns each cevian into an equation and solves for the crossing). Put it right after the paragraph
  it illustrates, never repeat the figure at the top of the card, and make the caption say what to
  look at. Label points with the values the text uses, vertex coordinates included. The scan fails
  on a marker that names no figure, a figure no text places, and a marker sharing its paragraph
  with prose. `EXAMPLE["card-id"] = { q, s }` is the same idea for an example's own figure: `q`
  shows only the given setup, `s` an optional construction inside the solution.
- **Keep paragraphs digestible.** One idea per paragraph, aiming for 450 characters and never over 500, and a
  multi-step derivation or the key equation goes on its own line as display math (`$$...$$`)
  instead of being threaded through a long sentence. A paragraph that walks through several steps
  is split at the step boundaries. `scan-conventions.py` fails over 500 characters, but only on the 216 cards that were
  rewritten first (`paragraphLimit` in `tools/data/rewrite-register.json`). On the other cards 205 paragraphs were longer on
  2026-12-25. They are complete and correct, only long; shorten one when its card is edited for another reason.
- **Never name a specific problem on a card.** The description, the write-up (its Contest profile included) and the example
  describe problem types in general ("a cubic with no $x^2$ term", "two circles in a
  corner") and may quote the tag counts, but never cite "2024 AIME II Problem 4" or similar; the
  practice problems are listed under the card from `problem-db.js`, and that is where references
  live. `scan-conventions.py` fails on any card text that names one.
- **Keep each card in its lane.** A neighbouring card's result gets one sentence and a `[[link]]`,
  never a re-derivation, a displayed copy of its formula, or its picture. A construction or
  configuration is drawn and worked on the one card whose topic it is (the doubled median on
  Doubling a Median, the 13-14-15 altitude split on the 13-14-15 card), and every other card
  points there. Check the neighbours' figures before drawing a new one.
- **Break up runs of long paragraphs.** Two or three paragraphs of three or more lines in a row are
  hard to take in, so something visual should sit between them: on a geometry card, an in-text
  figure (`{{figure:name}}`) of the configuration the text describes; on any card, a centered
  display line with the key equation. Outside geometry a card gets a figure where a picture
  explains more than a centered line would, never as decoration (the next rule has examples). One or two
  in-text figures per card is the norm, one for each distinct idea: a card covering two concepts
  (the acute and the obtuse case, the theorem and its converse) gets a figure for each.
- **Write to teach, not to list.** Each explanation should build understanding: say what the idea
  is, why each step follows, and how the pieces connect, instead of stating facts one after another.
  This is not a formal lesson, and most cards need far less than `barycentric-coordinates`, which
  is the fullest case. Figures are not only for geometry: a picture makes the concept clearer in
  an area model for an algebraic identity, the grid of outcomes for a probability, a
  graph for an extremum, a tiling for an algorithm.
- Figures go through the diagram DSL in `js/data/diagrams/`, registered as
  `DIAGRAMS["card-id"] = [...]`. Geometry figures live in `geometry-diagrams.js`, everything else in
  `general-diagrams.js`.
- One canvas size for every panel on a card, and a `cap()` caption on every panel.
- **Nothing overlaps, and nothing falls off the canvas.** Run `python3 tools/check-diagrams.py`; it
  exits non-zero on any label outside its viewBox, any marker dot outside it, and any two labels
  whose boxes intersect. Then confirm on the rendered page that every panel has its caption.
- **No label touches a dot, a stroke or another label as rendered, and none relies on the tidy pass
  to rescue it.** Run `python3 tools/check-labels.py`. It renders every figure in headless Chrome
  through the app's own `tidyDiagram()` and measures real glyphs, which `check-diagrams.py` cannot:
  that gate reads the source with estimated widths and never saw the "1"s printed on the circle
  centres of the Soddy figure, or a vertex letter sitting on one of its own sides. It also fails a
  label the tidy pass had to carry more than 14px, since a label moved that far can end up naming
  the wrong point (a "Brianchon point" label once landed beside a tangency point); place it in the
  figure instead. `tools/label-audit.html#show` draws every offending figure with the label boxed.
  Two tools for crowded spots: `gapLabel(p, neighbours, ...)` puts a point's label in the widest
  gap between the lines leaving it, and in an in-text figure drawn on a grid, `plate(...)` prints
  an opaque patch in the page colour under a coordinate label so grid lines stop at its edge.
  (Plates only in `BODY` figures: card panels also sit on the white card, where the patch would show.)
- **Derive positions; do not hardcode one where the construction gives it.** This is the rule that
  the other checks could not enforce, and every instance of the bug below is the same mistake:
  a coordinate chosen by eye, or a derived point never checked against the frame.
    - The arbelos comparison circle sat at a hardcoded `[330, 118]` and landed *on top of* the
      figure. Both shapes are now placed from a computed gap.
    - `angle-bisector-length`'s external foot is at `t = b/(b-a)` along `AB`, so it runs to infinity
      as `a` approaches `b`. A near-isosceles triangle put it at `x = -406`. Sides must be clearly
      unequal -- 197 : 104 places it at 337.
    - `ellipse-tangent-line` reflects a focus to `2*yAx - F1.y`; with the line low in the frame that
      was `y = 368` on a 330-tall canvas, so the point and its label drew nothing.
    - `difference-of-squares` left 14px to the right of the figure for a 28px label.
  In each case the figure rendered, the page looked plausible, and every existing gate passed.
- A line drawn deliberately past the frame is *not* a violation -- that is how an unbounded line is
  rendered, and the clipping is the intent.
- **A diagram file that throws must fail the run, and used not to.** `check-diagrams.py` captured
  only `stdout` from `jsc`, so a file that raised at load looked exactly like a file with no
  diagrams in it: the count came back smaller and the run said OK. One undefined colour constant
  (`PNK`, which exists in `geometry-diagrams.js` but not in `general-diagrams.js`) silently removed
  **all 27 figures in that file** from the app while every gate passed. The checker now inspects
  the return code and stderr. Colour constants are per-file: check the one you are editing defines
  what you are about to use.
- **The marker-dot test checks the CENTRE, and used not to.** It read
  `cy > H + r`, giving a dot a full radius of slack past the edge -- so a marker centred at
  y = 342 on a 340-tall canvas, entirely invisible, passed the gate. Found when a derived point
  in `perpendicular-bisector-locus` landed off the bottom and `check-diagrams.py` said OK. The
  bound is now the viewBox itself; tightening it produced zero false positives across the other
  269 panels.
- **A drawn circle that nearly fits is a bug.** `check-diagrams.py`'s circle test was long gated on
  `r <= 8`, so it only ever saw marker dots: a radius-166 circumcircle sliced flat at BOTH ends of
  `median-to-hypotenuse` passed every gate for months. It now flags any circle overflowing by up to
  25% of its own radius. Beyond that the circle is plainly bigger than the frame on purpose -- four
  circumcircles of four triangles genuinely are -- and stays exempt. Today's data splits cleanly
  either side: the three real bugs sat at 4%, 17% and 23%, the deliberate arc at 90%.
- **When a figure claims points are collinear, the drawn line must span all of them.** Take the
  extremes along the line direction, never an arbitrary pair. `steiner-line` spanned `rs[0]` to
  `rs[2]` while the middle reflection lay *outside* that pair, so the third point rendered as a dot
  floating in empty space — a figure that visually contradicts its own caption while sitting
  0.02px from the line. **No gate covers this**, and two attempts to build one both reached a 100%
  false-positive rate: on 279 panels the "collinear but past the end" test flagged 41 legitimate
  cases, and restricting it to same-coloured dots still flagged 8, all of them lattice grids where
  collinear dots are the whole point. Check it by eye and by projecting the points onto the line.
- **Corner/apex pairing is easy to get backwards.** In `equiangular-hexagon-area` the apex where
  two extended sides meet is cut off by the side *between* them; pairing each apex with an adjacent
  side instead produced three non-equilateral slivers that looked fine on screen. Measure the
  triangles you draw.
- **An angle marker ends on its arms.** `angleArc` draws at the radius it is given and does not look at the arms, so a fixed radius on a short arm ran past the arm's end and the arc stopped in empty space (2023 AIME I #12: radius 18 on a 6 px arm), and a marker to a direction whose radius was never drawn floated the same way (`roots-of-unity`). `check-diagrams.py` now fails any angle arc (stroke width 1.8) whose ends are not within 1.5 px of a drawn segment or polygon edge. Fix it by drawing the arm, or a short ray past a short arm, or by taking a radius smaller than the arm. Circle arcs drawn with the helper (`arbelos`, `incircle-excircle-homothety`) are on the checker's `ARC_ALLOW` list.
- **Never assign `DIAGRAMS["id"]` twice.** Six keys had drifted into a second definition that
  silently replaced the first, and for `median-to-hypotenuse` the *discarded* copy was the correct
  one. The checker now fails on a repeated key.
- A vertex dot drawn with a filled circle of `r <= 7` is re-appended to the end of the SVG by
  `tidyDiagram` (`js/card-face.js`), so it will be hoisted in front of any face. Use a larger radius or an
  unfilled marker on projected solids.
- A card's figure also shows while browsing when the reader turns on Settings' Figures on cards. There is
  no list of cards to keep for it.

### 3D figures

Project real $(x,y,z)$ rather than hand-tuning a parallelogram; the helpers live at the top of
`geometry-diagrams.js`. `proj3(O, scale, axes)` gives a projector, `depth3` sorts front to back,
and `box3` returns a wireframe box with the hidden corner's edges already dashed. Two rules came
out of building the first two figures, and both were mistakes first:

- **Use `AX3_ISO` for anything round.** The default `AX3` foreshortens the two horizontal axes
  unequally (0.72 against 1.01), which visibly squashes a ring of spheres. Boxes are fine under it.
- **Solids need opaque fills, painted back to front.** Tangent spheres seen from an angle project
  to *overlapping* circles, which is correct; drawn translucent they read as interpenetrating
  rather than as one in front of another. Opaque fills plus a `depth3` sort fix it.

`angleArc(P, Q, R, radius, ...)` takes the **vertex first**. Passing the vertex second draws the arc
centered on the wrong point, far from where its label sits.

### Lines in figures run to where they meet (2026-10-12)

From the owner's review of the Iran Lemma figure, whose bisector and contact chord stopped short of the point $K$ they meet at. A line that passes through a labeled point of the figure is drawn all the way to that point: never cut short of it, and never run far past it. Where a line leaves the triangle (or the main shape) to reach the point, the part inside the shape is solid and the part outside is dashed (`"5 4"`), ending at the point; the helper `segIn(P, Q, shape, colour)` in `geometry-diagrams.js` draws exactly that. A midline or a midpoint carries equal-segment tick marks (`ticksOn(P, Q, n, colour)`: one tick for one pair of equal halves, two for the next), so a reader can see that the line joins midpoints without reading the caption. Ticks are for when nothing else shows it (owner, 2026-10-12): where the equal parts are already plain from color, labels, or the caption's numbers, use judgment and leave them off. `check-diagrams.py` enforces the first half mechanically: it fails when a drawn line stops short of a dot lying on its extension (reviewed exceptions sit in `LINE_GAP_ALLOW` with a reason). It also fails on raw TeX in figure text: a label or caption is plain text, so a subscript goes in a `<tspan>` (`subT(base, sub)`) inside the figure and in `<sub>`/`<sup>` in a caption, never `d_b` or `e^(iθ)`. A figure placed in a write-up is introduced by the text before it: the paragraph says what the picture is and why it belongs there (the zigzag on the exterior-angle card had no lead-in).

### What every figure owes the reader

- A figure shows the fact, never a bare shape, and appears only where a picture helps, never as decoration.
- Each figure carries a computed `ok` self-check.
- Thin strips (a row of cards or numbers) may run up to 600 px wide.

---

## 5. Before you write anything: does it already exist?

Two cards were duplicated this way before the check below was written down. Both times the search
that "proved" the gap was the thing at fault.

```bash
# search NAMES across every data file, including patterns.js. never pipe through head.
grep -rhoE 'name: "[^"]*"' js/data/*.js | grep -iE 'your|topic|words'
```

- **Never pipe a does-this-exist search through `head`.** `grep -riE 'inclusion' js/data/*.js | head -8`
  returned eight keyword hits from other files and cut off before `patterns.js`, which held
  `pie` — a card already tagged on about twenty problems.
- **Search names, not ids.** `pie` would not match a search for "inclusion".
- **Search every file, not the subsection you expect.** `weighted-average` states alligation outright
  but lives in algebra, not in the subsection named "Rates, Work & Mixtures", and was recorded as
  missing because only that subsection was checked.
- **A near-miss is not a duplicate.** `euclids-lemma` alongside `euclidean-algorithm`, or a formula
  card beside a method card that uses it, is the sanctioned "technique and facts" split. But then the
  two must not repeat each other's content: cross-link instead.

---

## 6. Inserting the card safely

Inserting after a card's closing `},` puts your card in the **next** subsection whenever the anchor
was last in its own, because the brace you matched closed the subsection. Insert **before** a card
that sits in the middle of the target subsection, then verify:

```python
subs = [(m.start(), m.group(1)) for m in re.finditer(r'title: "([^"]+)"', src)]
owner = [t for pos, t in subs if pos < src.index('id: "your-card"')][-1]
```

A related trap in the details and examples files: the last entry of an object has **no trailing
comma**, so appending after it produces `...\`` immediately followed by your `"id":` and the parse
fails with `Unexpected string literal`. Add the comma.

### Removing or merging a card safely

The same missing comma makes deletion dangerous, and this one fails silently. The details files
are a series of `Object.assign(window.MATH_DETAILS, {...})` blocks. Deleting an entry with a
pattern like `"old-id": String\.raw\`.*?\`,\n` works for an entry in the middle of a block, but
the last entry of a block ends in `` `\n}); `` with no comma, so the lazy match runs on through the
block's end and the next block's opening and stops at the end of the *following* entry. The file
still parses, so nothing complains. On 2026-09-27 the `digit-sum-mod-9` and `vp-factorial` merges
each took the next card's write-up this way (`recognition-numbers`, `gcd-substitution`); they were
caught only because the census read 554/556.

- Delete by exact span: find the entry's start, then its closing backtick with
  `s.index("`", start + len(head))`, and remove through the comma **if** one follows, otherwise
  through the backtick alone. Never let a pattern decide where the entry ends.
- Afterwards, check that every other card still has its write-up and example.
  `scan-conventions.py` now fails on a card with no write-up (`cards with no write-up: must stay
  0`); it used to report the count and pass.
- **Merging a card is more than deleting it.** Fold its best content into the survivor's write-up; point its problem tags at the survivor (a problem tagged with both keeps one); move it out of every list and route; retarget any Connected formulas entry; and point its search-benchmark queries at the survivor. The old name stays as an alias in `tools/data/link-aliases.json`, and the old id goes into `MERGED_IDS` (§0), so old links still open the kept card.

### New cards are registered (2026-10-12)

Every batch of new cards adds one entry to `js/data/new-cards.js` (a label, the date, and the ids in the order written) when it is written. `Special:NewCards` shows the latest batch with each card's kind, subject, and group, and `Special:NewCards/All` lists every batch, newest first, so the additions can be read through in the app. `tools/check-lists.py` fails on an id in a batch that is not a card.

**The new-card checklist (2026-10-25).** A card is finished only when all of these hold; the gates check the ones marked (gate).

1. Approved by the owner, in `QUESTIONS.md` or by asking for it directly (a candidate from practice goes in as the next P-number, at the top of the table; a card asked for directly is recorded there too). Its tier and importance are judged on evidence (problem tags, how often the idea is used) and shown to the owner in a short table before the card is written, never assigned by feel.
2. The card object in its subject file or `patterns.js`, with every field of §1; written with `tools/add-cards.py`.
3. The write-up (§2) with the headings of its kind, and a Why it works that gives a complete proof (a formula: Key forms, Conditions, Why it works, Useful observations, Applications, Contest profile; a method: When to use, How, Why it works, Formulas it uses, Common traps, Contest profile; a pattern: Distinguishing clues, Methods and Formulas to Try, Common traps, Contest profile).
4. The worked example (§3), using the card's own method, every number checked by computation.
5. A diagram if it is a geometry card (§4), with a computed `ok` self-check (gate: `check-diagrams.py`).
6. A topic chip earned from its name, keywords or group (gate: `check-topics.py`).
7. At least two practice problems (§3b) (gate: `practice-gaps.js --check`).
8. Registered in `js/data/new-cards.js` and placed in every study route it belongs to (`tools/add-to-list.py`) (gate: `check-lists.py`).
9. `?v=` bumped (`python3 tools/bump-versions.py --changed`), then `CHANGELOG.md`, "Current state" and a push. The search index is rebuilt once at the end of a step, not after each card (owner, 2026-10-25).

---

## 7. The checks, and what each covers

**When to run these.** CLAUDE.md, "Publish a change", decides: you don't run this list before a push, and GitHub runs the gates on `main`. Only a change to problem data has quick checks of its own before a merge, `tools/check-problems.sh`. This list says which check covers what in the card and problem data, for finding the cause of a red check, or for when the owner asks. [CHECKS.md](CHECKS.md) has the browser checks and how to run them in a cloud session.

```bash
jsc js/data/<file>.js                    # a `window` ReferenceError means the parse SUCCEEDED
                                         # (no jsc? tools/jsc-node stands in for it under Node)
jsc tools/validate-problem-db.js         # 0 violations, and check the card count moved as intended
python3 tools/check-diagrams.py          # every panel fits its canvas, no labels collide
python3 tools/check-labels.py            # as rendered: no label on a dot, stroke or label, none moved far
python3 tools/scan-conventions.py        # the census above; fails on any rule marked "must stay 0"
python3 tools/check-lists.py             # list ids resolve, and every route is complete
python3 tools/check-topics.py            # every card carries a topic chip, and no title awards a wrong one
./tools/check-lab.sh                     # the inline script of each lab/ page still parses
python3 tools/build-topic-tree.py --check # js/data/topic-tree.js matches TOPIC-TREE.md (§15)
node tools/check-topic-tree.js           # the tree, every card's home, every problem's tree tags (§15)
python3 tools/check-statements.py        # every statement and figure resolves, no stray markup
python3 tools/find-duplicate-forms.py    # lists formulas stated on two cards; a report, not a gate
python3 tools/build-cross-links.py --seed && python3 tools/build-cross-links.py --report
python3 tools/build-search-index.py      # in the environment described in §13
```

The search index is rebuilt once at the end of a step that changed cards, not after each card (owner, 2026-10-25). **Last full rebuild 2026-12-26; last warm benchmark 2027-01-02, 802 cards:**
- *The original 187 searches:* 167/187 top-1, 180/187 top-3, MRR 0.931.
- *The 16 added with the calculus cards on 2027-01-02* (batch `2027-01b`): 11/16 top-1, 14/16 top-3, MRR 0.809. They were written before any was tried. On that first run 14 were also in the top three and one was not found at all. What still misses mixes words with a typed formula, such as "sum of 1/(1-r) over the roots".
- *The 17 added on 2027-01-02* (numbers, formulas and everyday words the audit found missing): 17/17 top-1. Before the keywords and cards were added they scored 5/17 top-1, 8/17 top-3, MRR 0.373.
- *The 60 added in December 2026:* 60/60 top-1. On their first run, before 12 cards gained everyday keywords for the 11 that missed, they scored 49/60 top-1, 53/60 top-3, MRR 0.862. That first run is the fair measure of how a new search does: the cards have been adjusted to these 60 since. They cover mostly cards added since the benchmark was last extended, and were written before any of them was tried.
- The 187 were at 167 and 181 until 2027-01-02. On that day `js/app.js` began to read each formula in a card's box separately and to match a keyword as it was typed ("3-4-5"), which moved one search from third to fourth place. These figures are in `tools/eval-baseline.json`.
- *Earlier runs of the 187:* 165 (2026-12-24, in jsdom, after nine cards gained everyday keywords; 158 before), 160 (2026-11-12, 779 cards; the same on 2026-11-08), 157 (2026-10-30, 765 cards).

**Cards changed since without a rebuild,** because the model's host was blocked: `trig-menelaus` (2026-12-27), the two new and 33 edited cards of 2027-01-02, and the seven calculus cards with 11 edited ones of the same day. Their vectors were computed from the index's own word vectors; `python3 tools/patch-search-index.py <git ref of the last index>` does it. On 40 unchanged cards this gives the model's vectors almost exactly (cosine 0.99 or more). The next rebuild replaces them.

A later batch of searches goes at the end of `tools/eval-queries.json` with the month as its fourth item, and the page scores it on its own. Never change or drop a search because it fails. A miss is not a bug by itself: mend what is off by a lot or helps many searches, not one phrase (owner, 2026-12-25).

- Bump `?v=` in `index.html` for **every** file you touched, including ones a build step regenerated
  (`search-glossary.js`). The exception is `search-vectors.{json,bin}`, which revalidate themselves.
- Confirm `window.MathSemantic.info().cards` equals the validator's card count before reading any
  search number. If they disagree, the browser is serving a cached data file.
- **Changing only the hash does not reload the document.** To see new data you must navigate to
  `index.html` itself, and a `?nocache=` parameter is the reliable way.
- Measure search with `tools/search-eval.html`, never by eye, and **always compare warm to warm**.
  A cold first run and a warm re-run differ by a point or two because the semantic index loads
  lazily; warm runs are reproducible to the query. The figures to compare with are the ones above.
  Adding a card jostles neighbouring queries by a rank or two; a clear drop of the top-1 count is what to look into.
- On the rendered page: correct breadcrumb, the write-up headings required for its kind, the example block, 0
  `.katex-error`, 0 `.red-link`, and no literal `**`.

---

## 8. Topic chips

Every card carries at least one topic chip, and each chip opens the tag page for its label (`#/tag/<label>`, drawn by `renderTagPage()` in `js/app.js`), the same page the Browse by Tag picker opens; old `#/topic/<id>` addresses land there too (2026-10-30). The chips
are derived, not authored: `topicsForCard` (`js/app.js`) runs `TOPIC_RULES` against the card's name,
its keywords, and **its subsection title**. That last ingredient is the one to understand before
adding a subsection or a rule.

- **A title is a weaker signal than a card's own words, and a compound title is weaker still.**
  "Divisor Functions & Totient" matched the modular-arithmetic rule on the word `totient` and put a
  modular chip on nine divisor cards; the Methods subsections are named by SUBJECT, so seventeen
  pure counting methods came out tagged `probability`. Thirty-eight cards carried a wrong chip.
  Two mechanisms fix that and both live next to the rules: tools titles are never fed in at all,
  and `TITLE_STOP` vetoes one topic on one subsection, but only when the card's own words do not
  independently earn it, so nothing correct is lost.
- **Prefer a topic to a subsection for anything that spans files.** `conics` has to reach
  `vertex-form` in algebra and `ellipse-tangent-line` in patterns; `linear-algebra` has to reach the
  six older cards that were already assuming determinants. A cross-file move would change those
  cards' `type` and force a search rebuild, so the cross-section topic is the right tool. Six exist
  for exactly this reason: `conics`, `linear-algebra`, `floors-abs`, `games`, `convexity`,
  `transformations`, alongside the older `trigonometry`, `recursion` and `generating-functions`.
- **Watch for a loose term matching inside a longer word.** `/factor/` matched `cofactor`,
  `factorial` and "scale factor"; `/similar/` put a `triangles` chip on "similar conics";
  a bare `/degree/` matched "second degree equation". Each is now spelled out.
- **A word used in another sense is vetoed per card** in `CARD_TOPIC_STOP` (`js/app.js`). On 2026-10-30 eight cards came off `transformations`, which they had matched on "inversion" (Möbius inversion, Dirichlet convolution), "rotation" or "reflection" used about counting (circular permutations, necklaces, Burnside's lemma, the ballot problem), "algebraic reflection" (Minkowski's inequality) and "translated" (conic sections).
- `tools/check-topics.py` fails on a card with no chip and on any known-bad (subsection, topic)
  pair. It **lifts `TOPIC_RULES`, `TITLE_STOP` and `topicsForCard` straight out of `js/app.js`**
  rather than restating them, so the gate cannot drift from the app. Run it after touching a rule,
  adding a subsection, or renaming one.

---

## 9. Built-in lists

`js/data/built-in-lists.js` opens by promising that a route is "every card carrying that level and
subject, so a route is complete by construction rather than a hand-picked sample". Nothing enforced
it, and the file is edited by hand, so **every card added to the library silently failed to join the
routes it qualified for**: 14 such gaps had accumulated across six cards before the check existed.
The failure is invisible in the UI -- the route just quietly omits a card the reader was promised.

- `tools/check-lists.py` now enforces it in both directions: a qualifying card missing from a route
  fails, and a non-qualifying card present in one fails too.
- **`tier: "AMC"` maps to two level tags, `AMC10` and `AMC12`.** Comparing the tier string against
  card levels directly reports all four AMC routes as 100% wrong. This is the single easiest thing
  to get wrong when touching that checker.
- A list that is *not* complete by construction must not be `kind: "route"`. "Olympiad Heavy
  Hitters" was tagged one while its own blurb read "Not a syllabus", and held 16 of 192 olympiad
  cards; it is now `kind: "thinking"`, and the four real olympiad routes carry the other 192.
- An AMC route opens with **Start Here**, 8 to 12 of the cards that AMC 10 and 12 problems since 2000 use most, in learning order (owner, 2026-12-24). They stand only there, since a card may not be listed twice. In the other sections the cards without an AMC 10/12 problem since 2000 come last, and the algebra route goes from rates and averages to trigonometry.
- Sections of one card are reported as advisory, not fatal: that is a presentation call. 36 exist (2026-10-30).
- **A card listed twice in one list is now fatal too.** The route check collects ids into a set, so
  it could never see a duplicate. Moving `conic-sections` into a new Conics subsection and adding a
  Conics section to the two geometry routes left it in "Coordinates & Transformations" as well: it
  rendered twice, under two headings, and every gate passed. `check-lists.py` now reports the card
  and both sections holding it, and it covers curated lists as well as routes.

### List kinds (2026-10-11)

Built-in lists have a `kind`: `route` (a complete syllabus for one tier and subject), `core` (Starting Points: every High-importance card of a subject, so its membership follows the importances and is not hand-picked; its sections and their order are written by hand in learning order, with the rarest cards last, so place a new High card by hand (owner, 2026-12-24)), `configuration`, `thinking`, and `curiosity`. (A `contest` kind, By Contest, existed from 2026-10-25 to 2026-10-31; the owner removed it because the study routes already cover it, and its old addresses open Learn.) A card that belongs to no list is a gap: add it where it fits (the audit found 17, all proof methods).

### Study routes are additive (2026-10-11)

A route is a complete syllabus for one contest tier and one subject, but each is built on the one below it. A card belongs to the route of the lowest tier among its levels (AMC 10 or 12, then AIME, then Olympiad), so the AIME route lists only what is new beyond AMC and the Olympiad route only what is new beyond AIME. A card may repeat in a higher route only when `tools/data/route-repeats.json` names it, for a card whose use at that level is broader (the pigeonhole principle at AIME versus at an olympiad). `tools/check-lists.py` fails on a missing card and on an unnamed repeat. There is no MATHCOUNTS route.

---

## 10. Touching persisted state

Arena and the shared study activity log use the `competition-math-study` IndexedDB database.
Each graded or recognized Arena problem has one record keyed by canonical problem ID. Recording the outcome and advancing the session share one transaction. Draft edits update only the current session. Learn appends individual activity records. Previously stored `mq-arena` and `mq-learning-activity` values migrate on first use and are removed after the migration commits. Browsers without IndexedDB use the previous storage format.

Settings, lists, recent items, Learn chapter progress, and saved Practice sets use `localStorage`. Settings → Your progress exports both storage systems in the version 1 JSON format. Imports merge lists, saved Practice sets, Arena records and shared activity; for textbook answers and notes, settings, recent items and the Practice and mock choices, the file's version takes the place of the current one. The reader picks which parts to import (`chooseProgress` in `js/settings-page.js`), and a backup is downloaded first. The portable keys live in `PROGRESS_KEYS` in `js/settings-page.js`. Local conveniences such as `mq-recent-labels` stay on the device.

- **A draft shown is the draft that is graded** (2026-12-26). When another tab saves an answer of the open Arena set, this tab shows it, at the latest when the reader comes back to it or presses Submit set (`draftsChanged` in `js/arena-view.js`). It never saves such an answer again, which could undo what is being typed in the other tab, and it never replaces an answer that could not be saved.
- **The study database may fail** (2026-12-25). Every use of it goes through `run()` in `js/study-storage.js`, which opens a new connection when the browser has dropped the old one and does the work again, once, so the work of a transaction must be safe to run twice. Export and Import go on without it when it won't open, and say so.
- **`js/keep-progress.js`** asks the browser to keep what is stored and reminds the reader to export. Its record, `mq-keep`, belongs to one browser and is never exported.
- **Settings live under `prefs`.** `saveSettings()` writes `mq-settings` as `{ sections, prefs }`,
  so a lab page reading a setting must read `prefs.notation`, not `notation`.

- **Merge into stored state; never rebuild it from anything derived from the data files.** `BY_ID`
  and `SECTIONS` are both empty when a data script fails to load, so code that rebuilds storage
  from them turns a transient outage into permanent loss on the reader's next click. The full
  account, including the reproduction, is in CONTRIBUTING under "Persisted state must never be
  rebuilt from loaded data".
- **Filter for display, not for storage.** `liveCount()` / `liveIds()` exist so a count can ignore
  ids the library cannot currently resolve while the stored list keeps them.
- **A failed write must say so.** Both savers return a boolean and route failure through
  `storageFailed()`, which toasts once per session. `catch (e) {}` on a write path is how a reader
  loses a list without ever being told.

None of this is covered by a gate -- there is no way to assert it from a script. Test it by hand:
point one data file's `?v=` at a nonexistent path, click something, and confirm the stored lists
are untouched.

---

## 11. Working on a problem

### Finishing a problem

This table is the one list of what a problem needs when it is added or edited (owner, 2026-12-27). Other files link here and list no steps of their own. A problem is done when every line that says yes has an answer, even if the answer is "not needed, because…".

| Step | New problem, or one getting its first solution | Key, statement or solution corrected | Only cards or topic changed | Only the rating changed |
|---|---|---|---|---|
| Solve it again and check the key and the statement | yes | yes | read the solution | yes |
| Brief solution | yes | check that it still fits | check that it still fits | no |
| Cards and topic compared with the solution | yes | yes | yes | no |
| Rating looked at, by the rule at the top of [DIFFICULTY-RATINGS.md](DIFFICULTY-RATINGS.md) | yes | yes | no | yes |
| Mark your mistake follow-up | yes | yes, if it has none | yes, if it has none | no |
| Figure, for a geometry problem printed without one ("A geometry problem printed without a figure" below) | yes | yes | no | no |
| The same change on every copy (`node tools/check-twins.cjs`) | yes | yes | yes | yes |
| Grading note | no | yes, if the key changed | no | no |
| Register entry that says what was really done | yes | yes | yes | yes |
| The quick checks (`tools/check-problems.sh`) | yes | yes | yes | yes |

- **What needs none of this:** a bulk move or renaming of many problems, topics or cards (check that the move is right), a spelling fix, a voided problem, and placing a problem in a textbook.
- **The register** is `tools/data/diagnostic-reviews.json`. In an entry, `steps` names each step with one of three answers: `done`, `not done`, or `not needed: why`. Never write `done` for a step nobody took; an honest `not done` passes the checks. `verification` says what was really checked and how, by computer or by hand.
- **Entries without `steps`** are from before 2026-12-27. The tool set their three flags (`mathVerified`, `cardsReviewed`, `followUpsReviewed`) by itself in most of them, so such an entry shows that the problem was solved and has a follow-up, not that its cards, topic, rating or figure were looked at. `ratingReview.judged: false` marks a rating that nobody has judged yet.
- **The tool:** `tools/add-problems.py` adds a problem or finishes one, and refuses a block with an unanswered step.

### Tagging a problem

`{ ref, cards, strategy }`, optionally `alternateStrategy` and `alternateCards`, and `tree`, its one to three topic-tree nodes (§15). The entry holds no statement. An AMC or AIME statement is fetched from LIVE by Po-Shen Loh into `js/data/problems/statements/<year>.js` by `tools/fetch-live-statements.py` (statements and answer choices only, never solutions or hints), keyed by the problem's slug, with its figures as SVG files under `js/data/problems/figures/`; Settings → Credits and attribution carries the shared MAA copyright, CC BY-NC-SA 4.0 license, LIVE/AoPS/PDF attribution and source links. Do not repeat credit paragraphs under statements or in previews. Preserve source metadata and credit headers in data files. Never import a solution. An AMC or AIME statement is never added by hand, with two exceptions: the texts in `MANUAL_STATEMENTS` ("Problem text and the Contests box" below), and (owner, 2026-11-06) a paper so new that LIVE has not published it may be entered from another credited copy (the 2026 AMC 10A and 12A, from the Random Math wiki), with its answer key checked against a second published key and by computation, its source allowed for that paper alone in `check-statements.py` and `tests/answer-keys.cjs`, and LIVE's copy swapped in once it exists. The statements of the other contests are typed from their papers with `tools/statements/` ([its page](tools/statements/README.md)). For the owner-requested mixed-source mocks (2026-11-08), `mock-extras.js` separately supplies author-restated HMMT 2019 Geometry prompts and answer values verified against the official paper/solutions; no solution prose is imported. These are separately attributed in Settings, outside the MAA importer and license. Imported displays are unwrapped: LIVE cuts long equations by hand for a phone, and the importer joins a cut that only continues the line above (`unwrap_display` in `tools/fetch-live-statements.py`), keeping real systems, cases, and matrices. `tools/check-statements.py` is the gate: every key a known problem, every figure an SVG that exists, the credit header present.

- `cards` lists the substantive tools used in `strategy`. Mark the ideas that drive the solution in `mainCards`; there may be several, and each must also be in `cards`.
- Record a second useful route with `alternateStrategy` and `alternateCards` together. Its prose opens with “Alternatively, ...”. Use `alternateMainCards` for its central ideas, each also in `alternateCards`. A card may occur on both routes.
- The Mark your mistake follow-up (the table above says when a problem needs one) asks about the steps where students really get stuck, and each answer leads to something different to practice. Answering it is optional for the student. Allow different approaches, difficulty connecting steps, and an unmatched response. See "Cards, solution routes and follow-up questions" in CONTRIBUTING.md.

- **Tag the specific card, not the fact under it.** A step that is exactly a chord at a known
  distance from the center cites Length of a Chord, not the Pythagorean Theorem; a cone's volume
  cites Prism, Pyramid, Cylinder, Cone Volumes, not Cone Surface Area; two triangles shown similar
  by their angles cite Triangle Similarity Criteria. The Pythagorean Theorem is cited where a right
  triangle is set up and solved as a step of its own.
- **A geometry problem printed without a figure gets one**, in `js/data/diagrams/problem-diagrams.js`
  as `PROB["<slug>"]`, built with `window.GEO_KIT`. It shows the setup only (the given lengths and
  points, never a computed answer), carries an `ok` self-check, and the page labels it as drawn
  for the app. `check-statements.py` fails on a figure for a problem whose statement already has
  one. A problem given only in coordinates, or with nothing to picture but its answer, gets none.
  A solid is drawn from its real coordinates with `solidEdges`, which dashes the hidden edges.
  A sphere in such a figure is drawn with `sphereOutline` (its true outline under the oblique
  projection, an ellipse), never as a circle. A figure built from a length the conditions force
  (the answer shape) labels only the given numbers. (2026-10-17)
- A card that a problem uses only for a small step still lists the problem among its practice
  problems, and its row looks like any other.
- **When you work through a card's problems,** do the AMC 10, AMC 12 and AIME ones first, then AMC 8,
  then HMMT (owner, 2026-10-17).
- **AA similarity versus scaling.** Two triangles shown similar by their angles (parallel lines,
  a shared angle and a right angle) cite Triangle Similarity Criteria; Similar Figures is cited
  only where lengths, areas or volumes are scaled by a known ratio. A strategy states its
  intermediate values, never "Carried through, the answer is". (2026-10-17)
- **A problem no card honestly fits keeps `cards: []`.** The validator reports it ("no card at all") instead of failing, the app still gives it a page that shows a dash in each of its three boxes, and `Special:Unclassified` lists it. Never tag a card a problem does not use to fill the gap (2011 AIME II #1 and 2013 AIME II #1 once carried Normalization, which neither uses).
- `strategy` is a double-quoted JS string: LaTeX backslashes doubled, no raw `"`, no raw `<`.
- **AMC 10 and AMC 12 share problems, often a whole run of them.** In 2024, AMC 10B #1-5 are the
  same five problems as AMC 12B #1-5, word for word. A shared problem gets **the same cards and the
  same route in both entries** — it is one problem with one best solution, so writing a different
  strategy for the 10 than for the 12 would mean one of them is not the best route. Copy the entry
  and change only the `ref`.
- An AMC 10 paper shares problems only with the AMC 12 paper of the same year and letter. Detect sharing by comparing the stored statements before writing, not after (`node tools/near-twins.js` lists AMC 12 problems whose statement nearly matches an AMC 10 one), and tag both with `node tools/add-tag.js`. `tools/scan-conventions.py`
  gates on the consequence: two entries with identical strategy text must carry identical `cards`.
- **The same holds for every contest that asks one question in two papers** (2026-12-26): divisions of one day (MBMT, PUMaC, CMIMC, Utah, the CEMC contests, SMT's General round) and a question an organizer uses again in a later year. `problem-aliases.json` links the copies, so a set never holds both, an attempt on one counts for the other, and both contests keep their own copy. Copies share topics, cards, a brief solution where the wording allows it, an estimated rating, one review and one follow-up, kept under the problem the others link to. Only copies from one organizer are linked. A question that also appears in an unrelated contest is a separate problem there, with its own ID, attempts and follow-up, even word for word (owner, 2026-12-26). `node tools/check-twins.cjs` lists the copies that are not linked; `--check` is in `gates.sh`, and also fails on a link between unrelated contests. Two questions that differ in a number are two problems.

### Writing a problem up

- A problem page gets a strategy paragraph, plus "Alternatively, ..." when a second good route exists. The page shows it under Brief solution(s). Full written solutions are deferred (2026-10-16).
- Problem figures fit one 420 by 280 box (thin strips up to 600 px wide).
- The steps are in "Finishing a problem" above, all in one edit. The strategy gives its intermediate values and a written-out last step (AMC: name the choice letter). Check every number, intermediate ones too, with a Python/sympy script where one can be written (a fresh container needs `pip install sympy scipy`), and say in the register what was checked by hand.
- Tools: `node tools/practice-scan.js <card>` lists a card's problems (VAGUE = unchecked, or a bare final answer); `node tools/practice-card.js <card>` prints them in full; `node tools/practice-file.js <file>` gives a card file's counts; `node tools/practice-set.js <edits.json>` writes entries (built from Python raw strings) and keeps every field it is not given. It changes only the database, so the other steps of the table above are still yours.
- A statement only about a triangle's angles or a trigonometric identity, with no construction, gets no figure (2013 AIME II #15, 2014 AIME II #12).
- Before drawing a figure, check `PROB["<slug>"]` does not exist (`check-statements.py` fails on a duplicate). A new helper used in `problem-diagrams.js` goes into its `GEO_KIT` import list (a missing `rotv` once made the whole file fail to load). `check-diagrams.py` fails when an `ok` self-check prints MISMATCH.
- **On a card's page,** practice problems (owner, 2026-11-07) are grouped by contest, and within a contest run newest year first, then by problem number.

### Answer keys

- Use structured keys and retain per-paper source URLs. Import MAA keys with `tools/fetch-answer-keys.py`. Follow the [multiple-choice](tools/answer-keys/README.md) and [short-answer](tools/answer-keys/short-answers.md) audits for other sources, independent verification, review notes, self-check and voids. When a key comes from a rendered PDF, check the rendered formula and the last line of the derivation for split radicals, stacked fractions and exponents, confirm an equivalent form or the magnitude independently, and give a corrected key a grading test for the right form and the plausible mistranscription ([the audit](docs/history/audits/problems.md), "HMMT February 2026 answer-key corrections"). New sets may draw documented self-check questions. AIME grading compares integer values and accepts leading zeros. A question with distinct accepted alternatives earns full credit for any nonempty subset of them. A question that asks for all values requires a complete answer. Tests are in `tests/practice-sessions.cjs`, `tests/answer-keys.cjs` and `tests/short-answer-keys.cjs`.

### Problem text and the Contests box (2026-10-11)

- **Every AMC and AIME problem has its text**, imported from LIVE by `tools/fetch-live-statements.py` (run with `--all` to find new sittings), even when it has no strategy or tags yet. A problem that no card fits has `cards: []` and shows a dash in its boxes (above).
- **The number beside a contest** counts all of its problems in the app. A contest that is planned but not in yet can be listed in `js/data/problems/contests-planned.js`: it shows as Coming soon, without a number, once the reader presses Show unwritten contests. The list is empty now, so the button doesn't appear. Proof-based competitions are never listed (§16).
- **Answer choices are blocks.** Each `(A)` to `(E)` line renders as its own block with vertical padding so a fraction can never touch its neighbor; a choice that is a picture is marked `@@ci:file|height@@` and shown small beside its letter.
- **A statement unavailable during an import** can be added by hand in `MANUAL_STATEMENTS` in the importer and credited to the source it came from, never to LIVE: Fall 2021 AMC 10B #11 (the AoPS Wiki), and the Fall 2021 AMC 10A and 10B papers typed from the owner's PDFs (`tools/manual_statements.py`, credited to the MAA). The Fall 2021 AMC 12A and 12B come from LIVE, filed there as its 2021 C and D papers.

### Single decisions, for looking up

- Citation decisions from the practice pass: a distance in space cites `distance-3d`; a 13-14-15 triangle cites `triangle-13-14-15`; a hexagonal row offset cites `equilateral-triangle-facts`; a fold cites `folded-paper`; a 45-45-90 diagonal cites `special-right-triangles`; grid distances cite `distance-midpoint`; lattice points on a circle cite `lattice-points-circle`; a product of chord pieces cites `power-of-a-point`; a dihedral angle cites `dihedral-angle`; an isosceles trapezoid cut by its altitudes cites the `isosceles-trapezoid` pattern; touching spheres cite `triangle-of-centers` (join the centers), with `cross-section-method` only where one plane holds the whole picture.

---

## 12. Connected formulas

`js/data/connected.js` gives a few broad cards a curated row of the cards that are part of the
same idea. On the page the row is headed Related formulas, Related methods or Related patterns,
after the kind of the card. It stands after Practice Problems, as blue card links that open the hover preview (owner, 2026-10-23),
and a card with nothing listed has no such section (owner, 2027-01-02; until then it said "None yet."). It is
hand-written and means "these belong to this card". 18 hubs carry 96 links (2026-10-23).

- **Only broad cards get one**: a card whose topic is an umbrella over other cards
  (`p-adic-valuation` over LTE, Legendre and
  Kummer, `telescoping` over its special forms). A specific result never gets one, and a hub lists
  the cards that are instances or direct parts of it, not every neighbour.
- Each entry is `{ id, note }`. The note says in one line how the card connects. It is not
  displayed; it is the editor's justification, and a link you cannot justify in one line does not
  belong.
- `tools/check-lists.py` fails on a hub or id that does not resolve, a hub listing itself, a
  repeated id, an empty note, and an em dash in a note.

---

## 13. Working safely, and the search index

- Never edit a source file with a slice-and-replace that is not checked afterwards (a mis-sliced edit to `js/app.js` once deleted a block). Check syntax (`node --check`, `new Function(text)` or `jsc`) after any large edit.
- Serve pages with `python3 -m http.server 8765`, started and killed by PID inside one command, after `curl -s -o /dev/null -w '%{http_code}' localhost:8765/` prints `000` (the port is free). Never `pkill -f http.server`, which kills the calling shell.
- `node tools/check-pages.js '#/f/<id>' ...` prints only light 1280 rows and FAIL rows, so no FAIL means all four modes passed.
- **The search index in a cloud chat:** test `curl -sI https://huggingface.co` and `curl -sI https://us.aws.cdn.hf.co` (the weights also come from `cas-server.xethub.hf.co`), then `python3 -m venv <scratchpad>/buildenv && <scratchpad>/buildenv/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu && <scratchpad>/buildenv/bin/pip install "model2vec[distill]==0.9.0"` (the CPU-only torch first: the default GPU build is several GB and stalled on 2026-10-30) and `SSL_CERT_FILE=/root/.ccr/ca-bundle.crt <scratchpad>/buildenv/bin/python tools/build-search-index.py --backend model2vec`. Otherwise it is rebuilt on the Mac. Then the warm eval (`tools/search-eval.html`, compared with the last run in §7) and `MathSemantic.info().cards` equal to the card count. `tests/search-index.cjs` also requires exact current card-id coverage and agreement between the JSON, binary and script-fallback artifacts, so a newly added card cannot silently miss the semantic index.

---

## 14. Learn: the twelve textbooks (rewritten 2026-12-23)

The Learn section is the twelve textbooks of the curriculum: Algebra, Geometry, Number Theory, and Combinatorics & Probability, each in three volumes. How they are written is in [curriculum/AUTHORING-STANDARD.md](curriculum/AUTHORING-STANDARD.md); this section says how the app uses them. The thirteen books they replaced are kept, unloaded and unlinked, in [archive/old-textbooks/](archive/old-textbooks/README.md).

**The files.**
- `js/data/curriculum/shelf.js` (books, chapters, sections) is generated from the specification by `tools/curriculum/build-shelf.py`; each book's folder holds its chapter files, `matter.js` and `review.js`.
- `js/data/textbook-summary.js` is what the app loads at the start: each section's opening sentences, the cards it teaches or mentions, its topics, the sections and cards to know before it, and each book's counts. `tools/curriculum/build-summary.cjs` generates it from the chapters and from `curriculum/data/section-links.json`, the hand-made list of each section's cards (`cards` and `related`), topics, prerequisite sections (`needs`) and prerequisite cards (`needCards`). A section's `cards` are only the ones it teaches: it states the formula or method and explains it. A card it only uses goes in `needCards`, and one it only touches on goes in `related` (owner, 2026-12-27). The tool fails if a prerequisite does not exist, comes later than the section, or is a card the section itself teaches, and if a card in the list that closes a chapter is neither taught nor needed in that chapter. Run it after a chapter changes (`tools/bump-versions.py --changed` does); the gates check it.
- `js/data/problems/lesson-links.js` (topics and cards to sections) is generated from the summary by `tools/build-problem-catalog.cjs`. Topic pages, card pages, Arena and practice review take their links to sections from it, so no list of sections is kept by hand anywhere in the app.
- `js/textbooks.js` draws the pages, answers and book search; `js/textbook-progress.js` stores progress; `css/textbooks.css` holds what the shared book view in `css/styles.css` lacks. A chapter's files load when a page of it opens; the book search and "Show sections and examples" load the whole book.

**Adding or changing a section** means: edit the chapter file, give the section its `cards`, topics, `needs` and `needCards` in `curriculum/data/section-links.json`, and run the two generators. The search, topic pages, card pages, Statistics and recommendations then follow.

**About this section (owner, 2026-12-23).** Every section shows it between its teaching and its one `### Practice` heading, under a heading of the same size: What it teaches, Before you start, In numbers, What expands on it. `aboutHtml` in `js/textbooks.js` draws it. Topics and prerequisites come from the summary, "What expands on it" is `needs` read backwards, and the numbers are counted from the chapter and the problem ratings, so nothing else is kept by hand. Learning goals stay in the specification and are not shown (owner).

**Addresses.**

| Page | Address |
|---|---|
| the Learn page | `#/learn` |
| a book's contents | `#/learn/<book>` (for example `#/learn/algebra-2`) |
| a front or back page | `#/learn/<book>/front/<page>`, `#/learn/<book>/back/<page>` |
| a chapter's introduction | `#/learn/<book>/<chapter>` (`#/learn/algebra-2/a2.10`) |
| a section | `#/learn/<book>/<chapter>/<n>` |
| the chapter's close, Review and Challenge Problems | `.../close`, `.../review`, `.../challenge` |

On the Learn page the shelf shows two rows of books; the rest fold behind "Show 6 more textbooks" (owner, 2026-10-31 and 2026-12-23). The rows are counted from the tiles, so a wide page shows all twelve and no button.

An address of an old textbook opens the new book of the same subject: AMC books open Volume I, AIME books Volume II, Olympiad books Volume III. `#/preview`, the books' address before their release, no longer exists (owner, 2026-12-23).

**The line above every page of a book** (owner, 2026-12-23) says that this is one of twelve textbooks and that progress is saved in this browser, and ends with the link **All textbooks**. It stays in the same place on every page, because it is the way out of a book.

**Marks beside a problem** (owner's design, 2026-12-24). After a problem's number stand at most two small marks: a flag for an essential problem, and one star for a hard or a pair of stars for a very hard one. There are only these three. The pair is one icon, the second star to the top right of the first with a thin gap, drawn a little larger than the single star so that both stay clear (owner, 2026-12-24). Each is a small button without a frame: the flag and the stars all take the text color (black, or near white in the dark theme), the same in every book, never the book's color or the gold of Starred (owner, 2026-12-24). A click, a tap, Enter or Space opens the popup that explains it, and pointing at it only tints it (owner, 2026-12-24; this replaced a caption on hover). The popup is the one add-to-list uses, `openSmallPopup` in `js/app.js`: a title line and one sentence, under the button; a second click, a click elsewhere or Escape closes it. A button that needs one line of explanation uses that popup too. They are explained by the popup and by "The symbols beside a problem" in *How to Use This Book*, which shows each icon beside its meaning (`{{mark:essential}}`, `{{mark:hard}}`, `{{mark:veryHard}}`) and only the ones that the book uses. A practice set that has flags also opens with one line: "This is a long set. Do the problems marked [flag] on your first pass, and come back later for the rest." No line explains the stars, since it would be repeated in nearly every set, and a set without flags has no line (owner, 2026-12-24). All marks are picked by hand and kept in the chapter's file: a section's `essential` list, and the chapter's `marks: { hard, veryHard }`. How to pick them is in the Authoring Standard, §13. `check-chapters.cjs` checks the lists, and `check-stars.cjs` lists stars that sit far from the current ratings, for a person to look at. All twelve books are marked. No practice set in Volumes II and III has twelve problems, so flags occur only in Volume I.

**The shelf** shows one cover per volume, a subject's three volumes side by side. The covers do not say how many chapters and sections a book has; only the large cover on the book's own page does (owner, 2026-12-23). On a phone they are small, still three to a row; no title may run past its cover. The line above the shelf says which contests each volume fits and where a newcomer starts, and a book's contents page repeats the level for that book (owner, 2026-12-24).

**Progress** is `localStorage` key `mq-learn2`: `read` (page to time), `checks` (answers), `problems` (contest problems met in a book, slug to time), `notes` (the reader's proofs and notes) and `tocDetail`. `mq-learn` is the record of the thirteen old books. The app never writes it, but reads which contest problems it holds, so that Arena does not give a problem the student has already met, and Export and Import carry both.

**What stays out of the books:** Mark your mistake, and any link from a page to a textbook that is not one of the twelve.

**Reset textbook** and the other interface rules for the book view are in §16.

---

## 15. The topic tree (Step T, owner, 2026-11-06)

One classification of contest mathematics, used by Practice sets, problem labels and contest profiles. The tree, its rules and how a problem is filed are in `TOPIC-TREE.md`; how the tree was built and tested is in [topic-tree-building.md](docs/history/audits/topic-tree-building.md); open candidates are in `QUESTIONS.md`.

**The files.**
- `TOPIC-TREE.md` is the source of the tree: four subjects, Subject › Area › Topic › Subtopic, with a fifth level only where a subtopic still splits. Each node is a list item ending in its dotted id in brackets.
- `js/data/topic-tree.js` is generated from it by `tools/build-topic-tree.py` and never edited by hand: `[id, name, parent]` rows in reading order.
- `js/data/topic-homes.js` is hand-written: every card's home node. A formula or pattern always has one; a method has one when it belongs to one area, and `null` when it is general-purpose (casework, induction, coordinate bashing).
- A problem's nodes are the `tree` field of its entry in `problem-db.js`: one to three node ids.
- **Calculus problems inside a mixed round (owner, 2026-11-21).** The app keeps no calculus tests and no Calculus area (2026-11-17), and it has cards only for the calculus techniques that solve ordinary contest problems, not for calculus as a subject: no limits, methods of integration or convergence tests (owner, 2027-01-02). A round that is only partly calculus (BMT Analysis 2013 to 2017) keeps its calculus problems so the paper has no gaps. Such an entry is `{ ref, cards: [], strategy: "", offtree: "calculus" }` (`offtree` is `calculus`, `physics` or `trivia`, for the Columbus State physics and history questions): no `tree` (the Topic section reads "n/a", the paper page's Subjects note counts them), no cards, a rating, and a statement like any other problem. Tag a card only where the route really uses it, one of the calculus cards included. One exception to "no calculus tests": the 12 questions of the HMMT February Calculus rounds from 1998 to 2010 that the textbook Calculus uses (owner, 2027-01-02). Each has `offtree: "calculus"` and everything else that a problem needs; their rounds stay incomplete, and no other question of a calculus test comes in without the owner's word.
- `js/practice-topics.js` indexes those filings by explicit ancestors for tree-only topic practice (owner, 2026-11-10). `index.html` loads it and the generated tree before `app.js`; `tests/practice-topics.cjs`, in the gates, checks every real pool. Topic options are tree nodes, not card names or keywords (a set from a card is made under the panel's Cards tab); available counts and set-size caps reflect answer eligibility and contextual difficulty. Stable `topicId` is saved on new sets; old sets still use their saved slugs.

**The rules** for nodes, their ids and the filing of problems are in [TOPIC-TREE.md](TOPIC-TREE.md), "Rules for the tree" and "How problems get their nodes".

**The gate.** `python3 tools/build-topic-tree.py --check` and `node tools/check-topic-tree.js`, both in `tools/gates.sh`: the tree is well formed, every card is in `topic-homes.js` with a real home (or `null` for a method), and every `tree` field lists one to three real nodes, none an ancestor of another, equal on twins.

---

## 16. How the interface looks and behaves

The one home of the interface rules (put together 2026-12-26 from §13, §16 and CLAUDE.md). What a page of a textbook shows is in §14.

### What stays out

- **Never add or bring back:** a separate problem search (page or box), an in-app find, hints in Practice or the archive, a label setting, a level filter, or proof-based competitions.
- **What was asked for and stays:** a few problems found by their text inside the main search (2026-12-24; "The main search" below), the search inside a textbook, kept separate from the main search (2026-11-06), and one or two short hints on a hard textbook problem (2026-11-29; `curriculum/AUTHORING-STANDARD.md` §14).

### The look

- **Our own design language** (owner, 2026-10-31): rounded bordered cards, soft tints, pill buttons, hairlines. Take another site's structure when it is easier to use, never its look.
- **No boxes inside boxes** (owner, 2026-10-31): a subsection inside a panel is a heading over its content, not a second bordered box.
- **No gradients** on buttons or other controls, only solid colors (owner, 2026-10-31). The book covers are the one exception.
- **No sticky headers** (owner, 2026-10-31): a page's own header scrolls away with the page, under the app's top bar, which stays. A side rail may stay beside it. On a phone the top bar stays at the top, except in a textbook ("Phones, wide screens and print" below).
- **Dark mode** uses as little pure white as possible.
- **Shared light shadows** (owner, 2026-11-09): floating menus, dialogs, drawers and tooltips use `--ui-shadow`, matching the Opened solutions reset toast in each theme. Small raised controls use the same `--ui-shadow-color`. Keep focus borders compact and keyboard indicators visible; do not add broad decorative focus halos. Existing contrast colours stay.

### Text sizes, weights, corners, numbers and status colors

- **Font sizes** (2026-12-15 and 2026-12-26) are the steps at the top of `css/styles.css`: `--fs-2xs` 10.5px, `--fs-xs` 11.5px, `--fs-sm` 12.5px, `--fs-ui` 13.5px (buttons and controls), `--fs-md` 14px, `--fs-body` 15px, `--fs-read` 15.5px (the textbooks' running text), `--fs-lg` 16px, `--fs-xl` 17px, `--fs-2xl` 18px, and for headings and large figures `--fs-3xl` 20px, `--fs-4xl` 22px, `--fs-5xl` 24px, `--fs-6xl` 26px and `--fs-7xl` 28px. Text that follows the Text size setting is `calc(var(--fs-md) * var(--tx))`. Only figure labels, book covers, the Large text overrides, the formula asked in a quiz or shown on a flashcard, and a few single large figures have sizes of their own.
- **Weights** (2026-12-26) are 400, 500, 600, 700 and 800, because many devices' fonts have only these and draw a weight between two of them as one of them. 600 is for names, 700 for buttons, labels and headings, and 800 for the strongest.
- **Headings** (2026-12-26): the title of Learn, Practice and Arena is `--fs-7xl` at 800, in the page's color; the title of any other page is `--fs-6xl` at 700 (22px for a book page on a phone, and 22px at 800 for the home page, whose sections have small capital labels). A heading inside a page, over a panel or a group, is `--fs-xl` at 700. A heading inside a textbook section is `--fs-2xl`.
- **Text colors** (2026-12-26) are shared names, never a color written out: `--text` for main text, `--text-dim` for descriptions, `--text-faint` for small notes, `--accent` for links, `--space` for the page's own color, and `--danger` and `--success` for errors and good news. Dark mode softens the brightest text with `--text-head` (headings and names), `--text-read` (reading text) and `--text-table` (table cells). White or near-black text on a colored button, badge or book cover is the exception.
- **Corners** (2026-12-26) are `--r-1` 4px (marks and cells), `--r-2` 6px (small controls), `--r-3` 8px (rows and fields), `--r-4` 10px (menus and boxes) and `--r-5` 12px (panels and dialogs). Buttons use `--btn-radius`, pills 999px. Thin bars and book covers have their own.
- **Screen widths** (2026-12-26) where a layout changes are 360, 500, 560, 600, 640, 700, 760, 900, 1000, 1100, 1280 and 1400px. Use the nearest one. `tools/check-doubled-styles.cjs`, in the gates, fails on another weight or width.
- **Words in a status color** use the status tokens, never a contest tier's color: `--danger` (with `--danger-on` for text on a red fill), `--success`, and `--gold-ink` for gold words. The plain `--gold` is for stars and icons.
- **Contrast.** Text on a filled area color uses `--btn-on`, and every such pair reaches 4.5:1 in both themes (`tools/check-ui-buttons.cjs`, section 13, measures them). Faint text reaches 4.5:1 on the shared text backgrounds too. Never make text faint with `opacity`: a lower importance shows in its word and its weight.
- **Every contest has a color of its own** (2026-12-25): a new contest gets a `--level-` value for each theme, readable on its cards and unlike the others, named as `color` in its row in `js/contest-facts.js`.
- **Numbers** (2026-12-25): a count is written with `.toLocaleString("en-US")` ("1,274 problems"), always with that locale; a rating is plain ("1635"), in Arena too.

### Color on hover, focus and choice

Which color a control lights up in depends on where it lives (owner, 2026-11-08 and 2026-12-13). A new control takes the color of the controls beside it.

- **Inside a space** (Learn, Practice, a reference space), a tile or a choice lights up in the space's color: `--space` for the border, `--space-soft` for a tint. These are the topic tiles, the lists in the Lists panel, the book page's steps, and the New list dialog's choices and drop box (Learn's green). Lists that show where you are (a space's section list, a page's contents list, the row of problem numbers) keep the space's color.
- **Controls of the whole app,** the same in every space, use the app's blue, `--accent`, on hover and when chosen, never the space's color: the top bar's buttons, the Settings and By tag buttons, the add-to-list + and Copy buttons on cards, tags, filter chips and links.
- **Text links and text buttons that do something** (Clear answer, Reset, a jump to a spot on the page) are blue in every space.
- **Secondary soft buttons** (Cancel in a red confirmation, the Practice navigation) hover in the app's blue in every space.
- **The list toolbar's outline buttons** (Rename, Auto sections or Hide sections, Make or Edit sections, Add or Change description, Export, Clear, Delete list) keep neutral text and borders on hover while they are not active. A chosen way of making sections stays blue to show its state.
- **Filled primary buttons** in Learn, Practice and Arena use the space's color (Check in a textbook: "Where the textbooks look different" below). A chosen option in Practice, in Arena and on the page before a quiz or pack has the soft space tint with a colored border and text.
- **Buttons that delete or clear for good** are filled with the app's red (`--danger`) in their confirmation, with `--danger-on` for the text, never a red outline on the space's color.
- **An answer choice** changes only its border on hover, never its text (a textbook's: "Where the textbooks look different" below; a quiz's four filled answers brighten like a filled button).
- **A small icon button without a border** gets a soft gray square behind it on hover, `--icon-hover`, the same gray everywhere (owner, 2026-12-26): the X that closes a popup or a card preview, the "i" beside a space's name, the star on a card, a problem's flag and stars, the list editor's delete and drag icons, and the topic tree's arrows. The icon may change color too (the star turns gold, delete turns red). A new one joins the list beside `--icon-hover`'s rule in `css/styles.css`; a new popup's X is `.modal-close`. A phone shows no gray, since it would stay behind after a tap. *Not* for an icon button with a border (the top bar, the add-to-list +, the previous and next arrows): its border and icon change color, as above.
- **Small action buttons** (the new-list +, Show and Hide) are solid tints that only brighten slightly on hover.
- **Disabled and read-only controls** keep their normal colors on hover. Enabled Move-to actions brighten like the other editor actions.
- **A graded answer has its own colors** (2026-12-25; red instead of orange: owner, 2026-12-26): green for right and red for wrong everywhere, in Arena and in every book, never the book's color, which marks hovering and focus. Editing a checked answer puts its verdict away.

- **Links** (owner, 2026-12-25; the shared rules are at the top of `css/styles.css`, and `tools/check-links.cjs` hovers one link of every kind on the main pages). At rest no link is underlined; its color marks it. *On hover and on keyboard focus:*
  - A **text link** underlines, 3px under the text. It needs no rule: every link does it by default, and a button that looks like a link joins the list beside that rule. A link that also holds a number, a count or a note underlines only its name.
  - A link that is a **box** (tile, row, button, chip, number, chart bar, navigation entry) never underlines. Its own rule says `text-decoration: none`, and its background or border changes.
  - *Exception:* a **card's name in running text** (`.card-link`) gets no line, so a paragraph with several still reads as prose. Its color moves toward the text's (`--link-hover`).
  - *Exception:* a **picture** that is a link (the Σ in the top bar, a book's cover over its pages) does nothing on hover.
  - *Color at rest:* **blue** in sentences, for actions and for anything not listed here; the **text color** for names in lists, tables and headings (All cards, topics, contest and problem names); **gray** for small side links (a problem's source, the foot of a problem page's contest box, the links under home's Your library); the **subject's or book's color** for section and chapter titles in a contents list and home's See all, Formulas, Methods and Patterns. Links that are not blue take the color of their place, or blue, on hover.
  - *After a visit* a link keeps its color, never the browser's purple (owner, 2026-11-01).
- **Back links** at the top of a page stand one below the other, never side by side, each with its own arrow and all in one style. The page the reader most likely came from is on top (owner, 2026-12-26).

### Where the textbooks look different

A textbook's pages may differ from the rest of the app where it makes the book look better (owner, 2026-12-26). Every difference is an exception that is marked twice: a line in the list below, and a comment that begins "Textbook exception" beside its rule in the stylesheet. A difference that isn't marked is a mistake: mark it if it is wanted, or else make it follow the shared rule. An exception changes only the look. Contrast, the keyboard focus ring and the green and red of a graded answer stay as they are everywhere.

- **The Check button** has the book's color. Start and Continue on the book's own page keep Learn's green.
- **An answer box in use** has a border in the book's color, not blue; so has the box for a written proof.
- **An answer choice** takes the book's color on its border on hover, and its background changes too.

Exceptions that stand with their own subject: the covers' gradients ("The look"), the book's color on chapter titles in a contents list ("Links") and the top bar on a phone ("Phones, wide screens and print").

### Buttons and controls

- **One style per kind of button** (owner, 2026-12-13): a filled action button is `.hp-btn` (add a class only for its place or its color, as Check in a textbook does for the book's color), never a copy of its rules; outlined buttons have the 9px corners (`--btn-radius`); every show-more button is `.show-more-btn`; a disabled button fades to `--btn-disabled` with the not-allowed cursor.
- **Checkboxes, radios and sliders** (owner, 2026-12-14). Checkboxes and radios use `accent-color: var(--btn-hi)` (add-to-list's use the blue accent). A slider draws its own track (`.rand-diff input`, filled by `fillSlider` in `js/practice-page.js`), since the browser's gray one looks olive on the dark theme.
- **Text fields.** A one-line field uses `--field-radius` and the card background. While it is in use it has a single blue border or its editor's underline, with no second ring (owner, 2026-11-09; a textbook's answer box: "Where the textbooks look different" below). The Practice answer box has exactly one 1px blue border, and a touch on the empty space beside the box or its label must not focus it. Search fields follow the same rule (owner, 2026-11-08).
- **Small menus** use `--menu-radius`, a 1px border and 6px padding.
- **The card's add-to-list +** is a square button with a centered SVG. Create in its popup is a soft button (`hp-btn hp-btn-soft`): gray, with blue hover and never a solid blue fill (owner, 2026-11-09).
- **The hover box** (`showCardPreview` in `js/app.js`) opens over a link to a card, a topic, a contest problem or a textbook section, and has one form for each (owner, 2026-12-30):
  - *A contest problem:* its short name, then one thing below it: the problem's text or its subject, never the contest again. The text shows for the AMC and AIME, and for every contest that we may show in Practice's and Arena's own lists (`data-problem-preview`). It doesn't show where the problem stands right under the link, as in a textbook or an open set (`.cp-src a`, `.practice-prob-link`). In every other case the box says the subject, which is the root of the problem's topics (Calculus or Physics for a problem outside the tree). Don't add the text to more places.
  - *A textbook section:* its title, its first sentences and its place in the book. *A chapter:* its title and its number of sections. `lessonTo` in `js/textbooks.js` writes such a link with `data-lesson-preview`; a new link to a section carries that attribute too.
  - *No box* for a link to a figure, a theorem, an Example or a problem inside a textbook, nor in a book's contents list and page navigation, where the title is already there.
- **Hover labels** are written as a `title`, never as `data-tip`, which is for the charts' CSS labels: the app moves the title to `data-hint` and shows it in `.app-tip`. They show only when Settings, Hover captions is On, and it is Off by default (owner, 2026-12-23), so a `title` never holds something a reader needs. What the labels on a card mean (AIME-E, HIGH and the others) stands in words in the About box and in Filters (2026-12-26).
- **A fold-out's arrow is the thin one** (2026-12-25): a new `<details>` in Practice, Arena or a tool joins the list beside `.ct-group > summary` in `css/styles.css`, never the browser's own triangle. Settings and the sidebar keep the small filled one.
- **Icons** for actions and navigation are SVG, in `currentColor`, from `js/ui-icons.js` where they are shared, with the shapes and weight of the others. The drawing is centered in its box and the box in its button, and padding never squeezes an icon-only button. A decorative icon has `aria-hidden="true"` and `focusable="false"`; the button keeps its accessible name and its size. Math, list bullets and the text of a native select stay text or KaTeX.
- **Math in a link's text** is typeset by `renderMath`, which also sweeps every link on the page for math left over.
- **Avoid arrows that open and close credit lines:** the shared credits in Settings are enough (owner, 2026-11-04). Practice's action buttons fit on one line and have no arrows.

### Dialogs, menus and notes

- **The app's own dialogs and suggestion lists,** never the browser's alerts, confirmations, prompts, datalists or long native dropdowns.
- **Dialogs sit just above the middle of the screen** (owner, 2026-11-08): every modal dialog (Filters, Browse by tag, a space's About box, the new-list and Export dialogs, the app's confirmations from `appConfirm`) is centred across and sits slightly above the middle, by 6% of the screen's height (the space below it is 12vh more than the space above), never pinned near the top; one taller than the screen scrolls from its top. Popups tied to something stay by it: a dropdown under its box, a card preview beside its card, the list menu under its button, the lesson's card drawer at its side, and a brief note (the toast) at the foot of the screen.
- **How a popup closes** (owner, 2026-12-14 and 2026-12-15). Every popup has an X (`.modal-close`; `appConfirm` and `appDialog` add one) and no Cancel button beside it. A step inside a popup goes back with Back. The one exception is a red confirmation (`danger`: Delete, Reset): it has a Cancel button before the action, and opens with the focus on Cancel.
- **Backdrop and color.** Every popup's backdrop is `--backdrop`. A popup or menu that opens from the top bar or belongs to no area (Browse by Tag, Filters, add-to-list, the search suggestions) carries `.app-wide`, which makes `--btn-hi` and `--space` the blue accent inside it.
- **Dialogs are modal for the keyboard too.** A dialog opens with `trapModal(overlay, firstSelector)` and closes with `releaseModal(overlay, restore)`: the focus goes in, Tab stays inside, the "/" shortcut is off, and the focus returns to the opener, except after a link to a new page. Every popup closes when the address changes, and a question it asked counts as cancelled: use `.app-confirm` through `appConfirm` or `appDialog`, or add the popup to the `hashchange` handler beside `closeSpaceInfo`. A toggle chip carries `aria-pressed`.
- **A brief note at the foot of the screen** is the app's toast (`toast()` in `js/app.js`, the look of "Opened solutions reset" in Settings), with a light shadow. There is no other popup at the bottom, and no note for actions as frequent as Undo and Redo (owner, 2026-11-08). Starring a card shows "Added to Starred"; taking the star off shows nothing, and neither does adding a card to another list, since several may be added in a row (owner, 2026-12-26). One note shows at a time: a new one replaces the last and starts its time again, but the star's note never replaces another kind of note that is still showing, such as a storage warning or "Time is up".
- **Suggestions under a search box** come from `js/suggest-list.js` (2026-12-25); what differs on purpose (what Escape does once the list is closed, whether the arrow keys scroll the list) is an option there.
- Page-local suggestion lists (Settings, Practice topics, both book-search fields) sit under the app's top bar and stay open while their field scrolls out of view, so scrolling back finds the results (owner, 2026-11-06). They close on blur, Escape or a choice, or when the field stops rendering, never on scroll.

### Keyboard, screen readers and motion

- Navigation links have real addresses; modified clicks retain native browser behavior. Collapsed navigation and the closed mobile drawer are inert. Buttons that expand navigation expose `aria-expanded` and `aria-controls`.
- **The focus ring.** Every interactive control shows a visible blue `:focus-visible` ring, with a 1px gap around ordinary buttons and links. Text fields have their border instead ("Buttons and controls"). In dense rows that are links, the ring sits inside the row, so that neighbors don't overlap and a panel's edge doesn't cut it; the row keeps its alignment and height. A mouse or touch press hides the rings, on dropdowns and Arena's graph too, until a key moves the focus: Tab, or an arrow, Home or End that lands on another control. Enter, Shift or any other key after a click brings none back (`html[data-pointer]`; owner, 2026-12-26).
- **Where the focus goes.** The first keyboard link skips to the main content without changing the address. After a change of page the focus moves to the new heading, without disturbing the saved scroll position. Nothing takes the focus on the first load or while the reader types. Browse by Tag opens with the focus on its heading; Tab reaches its controls, and `/` goes to the main search.
- Custom radio groups and paper tabs have accessible group names and one active Tab stop. Use the shared `js/accessibility.js` arrow/Home/End handling; disabled/read-only choices do not become interactive stops. Tab panels have matching labels/controls.
- **Sizes.** Dense icon buttons are at least 24px, with more room for a finger where it is needed and the same glyph; 44px is not required everywhere.
- Honor reduced motion throughout CSS and explicit JavaScript scrolling. Use `AppAccessibility.scrollBehavior()` for new smooth-scroll actions. The measured findings are in [the audit](docs/history/audits/app.md) (Accessibility review).
- **Page titles** say what the page shows.

### Pages and addresses

- **A page has an address** (owner, 2026-12-23). Anything that replaces the whole page is a route in `getRoute()`, so Back, Forward, reload and bookmarks work: a list's editor is `#/list/<id>/edit`. A part of a long page that others link to has one too (`#/learn/lists`, `#/practice/mock`, `#/practice/contests`). Dialogs, side panels and display choices have none, and neither do search results (owner's word).
- **The lab pages** (`lab/`): a page-wide key shortcut never takes Enter or Space from a focused link or button. A failed save shows a one-time notice instead of failing silently.
- **Import is all or nothing.** `importProgress` stages every value (lists merged on a copy) and keeps the old ones. If any write fails, everything is put back, and the message says whether the rollback worked. A new stored key joins `PROGRESS_KEYS` and follows the same path.

### Phones, wide screens and print

- **Wide screens and phones are separate.** A phone change sits inside a phone media query and never alters the wide layout. Sticky elements need `overflow-x: clip`, never `hidden`, on `html` and `body`.
- **In a textbook on a phone, the app's top bar scrolls away; the page menu (with its arrows) and the book's search stay at the top** (owner, 2026-12-23). A jump inside the page stops 120px down, below them (`scroll-margin-top` on the page's content); the window's own `scroll-padding-top` stays 0 there, or a tap in the pinned search would move the page.
- **A jump to a place lands there the first time, however slow the connection** (owner, 2026-12-28). Every jump into a textbook goes through `landOn` in `js/textbooks.js`: it puts the target back in place while the page above it is still loading, and stops for good as soon as the reader scrolls, taps or presses a key. It never opens a closed solution; a target inside one brings the reader to its problem. A link names its target in the address (`?at=p-brick`), so a new tab and a copied link land there too. `tools/check-jumps.cjs` tests this on a slow connection.
- **A card's main formula on a phone** (owner, 2027-01-02) never looks complete when it is cut. Statements that stand side by side move one below the other, then the formula shrinks as far as it stays readable, and one that is still too long scrolls inside its box with a soft edge on the right until its end is in view (`stackMain` and `fitBatch` in `js/card-face.js`).
- **On a phone's Home Screen** (owner, 2027-01-02) the app has its own icon and window: `manifest.webmanifest` and `icons/`, linked with relative addresses, since the app is published under two. Safari deletes a site's saved data after seven days of use without a visit, which a Home Screen app is spared; Settings says so beside Export progress.
- **Printing** typesets every card first (`prepareMathForPrint`). Anything that floats or only works on screen is hidden in `@media print`: toasts, menus, drawers, card buttons. A new floating control joins that list.

### The main search

- **Problems by their text** (owner, 2026-12-24): the main search finds a problem from a few words of its statement, by the words and by their meaning, in a subtle form. At most three problems, each with the opening of its statement, and only for a query of three telling words or more. They lead when the query quotes or closely describes a problem; otherwise they stand after the first six results, so a search for a formula still opens with cards. No page, box, setting or filter of its own. Ranking is in `js/problem-text.js`; its data, `js/data/problems/problem-text-index.js` (about 0.4 MB compressed, loaded with the first such query), is rebuilt by the version tool when statements change. `tools/check-problem-text.cjs` covers both.
- **Textbook sections in the main search** (owner, 2026-12-23; the code calls a section a lesson): easy to find, never crowding out the cards. Ranking is in `js/lesson-search.js`; its data, `js/data/lesson-index.js`, is rebuilt by the version tool when a chapter changes, and by hand (`node tools/curriculum/build-lesson-index.cjs`) after the card search's vectors are rebuilt. After a change to either, `tools/check-lesson-search.cjs` is the check that covers it; a query that fails to find its section is added there.
- **Topics in the main search** (owner, 2026-12-24): a topic of the topic tree shows only on strong evidence, when the query is its name or a clear part of it ("power of a point", "clock problems"). At most one, as the fifth result, after the first cards and the best section; it opens the topic's problems. Its box gives the topic's own figures: how many problems and from which years, the contests with most of them, the median rating with its middle half, and the cards they use most. A topic with subtopics lists those first and leaves out the cards. The word "topic" in the query asks for topics, and then up to three lead. A name of a formula ("vieta"), a word of a longer name or a vague word shows none. The rule is `find` in `js/practice-topics.js`. `tools/check-topic-search.cjs` covers it and the topic names.
- **What the main search finds by meaning** (owner, 2026-12-24): cards, textbook sections, problems described by their statement, topics and study lists. A described topic ("when do the clock hands overlap") needs two signs, being the closest topic in meaning and holding the first card in its branch (`topicByMeaning` in `js/learn-search.js`); a described list ("how to check my answer") has to be close and clearly ahead of the next list (`listByMeaning`), and stands after the topic, never first. Contests, years, problem references and books are matched by name only, because the nearest name in meaning is the wrong contest or book. `tools/check-topic-search.cjs` covers both rules.

### Settings and lists

- **The Settings preview is drawn by the pages' own code** (`problemDetailHtml`, `problemResultHtml`, `spaceHeadHtml`, `Textbooks.previewHtml`, `ArenaView.settingsPreview`), so it can never drift from the pages. No screen repeats another's content. Each screen carries its area (`.pv-inner[data-space]`), and its colors come from that area, never from the Settings page (owner, 2026-12-14). Every setting names in `settingRow`'s last argument the screens it changes, all of them and no others (owner, 2026-12-25); `tools/check-settings-preview.cjs` presses every option and compares the pictures. Only Scroll speed has none, since no still picture can show it. The Arena screen draws its recommendations from a made-up history of three missed problems, one each from Arena, a mock contest and a Practice set, so the two recommendation settings add their row. The arrows turn to a whole new set of three of the nine screens, never by one, and pointing at a setting turns to the set that holds its screen (owner, 2026-12-24).
- **Theme** is Light (the default), Dark or Match device, which follows the device's own theme, also when it changes while the app is open (owner, 2027-01-02). The choice is `themeChoice` in `js/app.js`; `data-theme` on the page is always light or dark. The script at the top of `index.html` and `lab/lab-common.js` read the choice too.
- **Every setting lists its default option first.** `SETTING_DEFAULTS` holds the defaults, and they are the loader's fallbacks.
- **The settings search** finds a setting from its name, its everyday words (the `ALSO` map), its options and its description. A new setting gets its everyday words there.
- Creating a list without a name (empty or whitespace-only) uses the next available `Untitled list`, `Untitled list 2`, etc., through the shared `createList` fallback. The add-to-list popup adds its current card and closes as usual. Explicit names remain trimmed and unchanged; Learn’s blank-list action uses the same numbering (owner, 2026-11-09).

### Practice, mocks and review

- **One name for each thing** (2026-12-26). The app calls contest problems *problems*, never questions (a quiz has questions, and so has a flashcard's front); a paper that was really given a *past paper*, a generated one a *mock*, and the button for either says mock; a timed set in Arena a *rated set*; Algebra, Geometry, Number Theory and Counting & Probability *subjects*, and what is inside them *topics*; the built-in lists *study lists*; the parts of a list *sections*; the PDF on a contest's own site the *original paper*; an Arena rating that has not settled an *early estimate*; and Arena's three levels *Easier*, *At your level* and *Harder*. Names in the code, saved data and addresses keep their old words. An old contest name (AHSME, AJHSME) gets a line saying which contest it became wherever a page shows it (`ContestFacts.oldNames`).
- **Say only what the app can know** (owner, 2026-12-26). It knows what was opened, answered, tried and finished, and never says that something is known, learned, mastered or read. A set that was handed in is *finished*, since it can have blanks; a textbook page is *visited*; a comparison names what it compares with ("harder than 80% of the problems in this app"); and an estimate says *about*.
- **Clocks say what they do** (2026-12-26): a mock's page says that its clock stops when you leave, and a rated set's, before and during it, that the clock keeps running. A Practice set also says that its answers are checked at the end.
- **A button that is off says why** (2026-12-26). Show Solution in a textbook stays gray until an answer is checked, but can be pressed: it then says what to do first (`lockShow` in `js/textbooks.js`, with `aria-disabled`, never `disabled`).
- **The three entry panels** (Practice a concept, Mock a contest, Contests) share heading font, weight and size, panel padding and subtitle style: `.practice-panel-intro` for each subtitle, 6px above and 12px below. Learn's Textbooks and Lists panels both use `learn-note` subtitles.
- **Recommended practice starts at the student's level** (owner, 2026-12-26): a practice link in Home's Recommended for you or Arena's What to study carries the student's rating in that subject (`?elo=`). Practice then opens at the difficulty level whose problems are closest to that rating, says so, and leaves the slider free. A level that can fill a set of five goes first only if its problems are at most 300 Elo farther away; otherwise the set is shorter, and the note under the slider says how many problems the level has. The note never calls a level near the rating when none of its problems is within 300 Elo. Links from cards and topics open at Any.
- **A timed Arena set that is still running** stands first under Home's Continue studying, with its clock (owner, 2026-12-26). When its time runs out while the student is on another page of the app, also after a reload there, the set is graded and the toast says "Time is up. Your rated set has been graded. See the results in Arena." for 9 seconds. The set's own pages show the results instead, and a hidden tab waits until the student is back.
- **An answer in the wrong form** (owner, 2026-12-26): Practice and Arena show the same red line under the answer box (`#practice-answer-error`, from `watchAnswerForm` in `js/practice-page.js`). It always reads "This answer isn’t in the right form and can’t be marked correct. This value has not been saved.", and between the two sentences "Leave out units, words and variables." where a number problem, AIME included, got one of those ("12 ways", "y=2x").
  - *Nothing is saved:* the problem counts as unanswered, and an earlier answer that is no longer in the box is cleared too. Arena doesn't let such an answer be submitted, so it uses no try.
  - *In a textbook* the neutral box (`.lc-result.lc-unread`) says "This answer cannot be read yet." and what to do, and the answer isn't recorded as a try. Where the letter of a choice is asked for, anything that isn't a letter, such as the choice's value, gets "Enter the letter of your choice, not its value."; "E", "(e)", "E." and "Choice E" all count as the letter.
  - *When:* as soon as the answer can't be right, or after a short pause when the typing may still become a good answer ("3/", "sqrt(").
  - *Exceptions:* where the key itself has a variable (2n-3) or is a word (Thursday), any expression or word is saved and graded. An answer that the grader would accept must never get the line. The textbooks keep their neutral box, since they check only when asked.
- **Choosing a topic.** The topic field starts empty, with Search a topic… as its placeholder. Its suggestions look like those of Settings, with the first result highlighted and at most seven shown, without a scrollbar of their own; typing, the arrow keys, Enter, Escape and leaving the field all work. LaTeX is typeset in this field's suggestions (not in the main search's), and the original string stays the chosen value. The choice of a whole subject reads "Mixed subjects."
- **During a set:**
  - The header says Practice set · Topic, with the numbered problems, the count of answers, and Save and exit and Finish and review. The Back to Practice link at the top left does the same as Save and exit on purpose; keep both.
  - One white panel holds the header and one the problem. The statement and its figures stand directly in the problem panel.
  - Exiting saves, without a question. Finish and review submits at once when every question that is not voided is answered, and otherwise asks first (owner, 2026-11-09); closing the question leaves the set as it was.
  - Each open answer has a small Clear answer button below it, disabled while the answer is empty. Double-click, Delete and Backspace clear a choice too.
  - An answered problem has a small checkmark in the row of numbers, a flagged one a corner dot, and the current one a single blue border. Marking or answering changes the controls in place, without scrolling or drawing the statement again.
  - A topic set has no timer and no timer setting (owner, 2026-11-05).
- **Mocks** (owner, 2026-11-08) are the timed exception, in their own panel: past papers in their order, or generated ones that match recent Elo curves.
  - The clock stops on exit and while the tab is hidden. At zero the mock is always submitted, and an open question about finishing is closed.
  - The paper field starts empty and shows suggestions only once something is typed; no paper is chosen beforehand.
  - A generated mock is headed Mock set · Generated AIME (or its family), saved ones included. During the mock a question says only Problem N; the review adds its source beside the number.
  - MOCK-CONTESTS.md has the source window, the formats, the HMMT exception, the durations and the scoring.
- **Answer this problem** (owner, 2027-01-02) is the soft button on a problem's own page, after the main button, which opens the problem at its source: most students come to read the problem there. It also stands under the problem of the day. It opens a set of that one problem (`#/practice/retry/<slug>`), and an unfinished set of it is opened again instead of a second one. A problem that can't be graded or checked by the student has no such button.
- **Results and review:**
  - A finished set opens a results overview: score, counts of outcomes, and a link to the review of each problem. Results tint Correct green and Incorrect red. Score and time stand only there.
  - A problem's review has "← Back to Results overview" above it. No second button does the same.
  - The review separates the statement from the result and the explanation. The choice labels of the paper stay visible with the submitted choice, and a typed answer is typeset. The grade word is **Incorrect**.
  - A problem marked for self-check shows its marking controls after submission. A voided one shows the reason.
  - The grading note, or the ruling on a voided problem, also stands on the problem's own page, inside Solution and topics, beside the official solution (owner, 2026-12-22). It travels in the generated solution files, so rebuild the catalog after editing a note. The textbooks show no grading note.
  - Solution and topics (How this problem works until 2026-12-26) is the problem page's own strategy and Pattern, Method and Formulas chain, with the blue Open the problem page and source buttons. A button to another site says what it opens: Open on AoPS (Art of Problem Solving), or Open the original paper. On the problem page, Study a concept more follows: for each card the problem uses, the section that teaches it, as a bullet list (owner, 2026-12-30). Without links the section goes.
- **Brief solution(s)** opens with the official solution's button and its note, wherever one is linked, on the problem page and in the review alike. A problem worked in the textbooks then has a line, *Another solution in the textbook (an exercise shows it after you try)*, that links the section and opens it at the problem. It says only *Solution in the textbook* while the page has no other solution (owner, 2026-12-30). The address names the problem (`?at=p-brick`), so a copied link and a new tab open there too; the build finds the place (`textbookPlace`, from `tools/build-problem-catalog.cjs`). Study a concept more lists that section again when it teaches one of the problem's cards (owner, 2026-12-26): the line above is for reading the solution and opens at the problem, while the link below is for learning the idea and opens the lesson at its start. Study links choose the volume nearest the level, the student's Arena rating where there is one, else the problem's rating (`Textbooks.volumeFor`: below 1600, 2100, above). Our own solutions follow, each directly above its Pattern, Method and Formulas boxes (owner, 2026-12-25). A box with no card shows a dash. An official answer key without solutions is linked only when we have no solution, or beside a grading note. An AMC or AIME problem has the button **Open the solutions on AoPS** in the same place, with its own note; it opens the same wiki page as **Open on AoPS** under the statement (owner, 2026-12-25).
- **Next steps** in the review of a problem, in Practice and Arena, opens with its **Key idea** wherever one is written (the `insight` of its follow-up in `js/data/problems/review-guidance.js`). A key idea says the idea in one short sentence of plain text and doesn't ask for it (owner, 2027-01-02). It names the step that opens the problem and why it helps, so it still makes sense without the solution; a number or a fragment alone ("Each crawls 9.") is not an idea. It shows once, whether the answer was right or wrong, before and after a mistake is marked (owner, 2026-12-31). "Key idea" is a heading like the others in Next steps, with the same style, and the idea stands on the line below it (owner, 2027-01-01). The recommendations that follow from Mark your mistake stand below it. A problem without a key idea shows neither the line nor a placeholder. In the key idea, the follow-ups and the grading notes, powers, subscripts and roots are typed plainly (`x^2`, `a_{n-1}`, `2^(n-1)`, `sqrt(3)`), without `$`, and the app shows them as formulas (`js/plain-math.js`). A card that a choice points to is named in its `card` field, never in its text.
- **"Topic to revisit" and the notes like it,** on the results of a set in Practice and Arena, name the topic or card on one line and list the missed, retried and unanswered problems under it as bullets (owner, 2026-12-30).
- **Our own problem figures** show only inside Solution and topics, never with the statement, and with no "drawn for this app" note.
- Each practice history group shows at most two rows at the current viewport width, with its own existing-style Show all / Show less bar when needed. Leave 12px between each history heading and the first row of cards (owner, 2026-11-08). *A saved set's box* (owner, 2026-12-30): the name stands alone on top with the box's full width; at the foot are two lines, first what the set is and its date, then its progress and the time left, each pair at the two ends of its line. Nothing stands beside the name, and no "·" may end or begin a line.
- **A contest problem's tile** counts all the cards it cites as "N cards", or "1 card".
- **How a set is drawn.** The contest, topic or card is applied first, then its Elo range is divided into five intervals; Any includes all of them. Topic and card sets draw from matching problems the student has not tried, then fill up with repeats if needed. Problems are drawn without repeating one, in order of rising Elo. Recognized copies of a problem share a history. Saved sets keep their order and difficulty label. [Selection and eligibility](DIFFICULTY-RATINGS.md#selection)
- Store stable problem slugs, submitted answers, selected position and review flags in `mq-practice-sets`, managed by `js/practice-sessions.js`. Batch rapid input saves briefly, then flush on navigation, finish, pagehide or tab hiding. Saving failures must be visible. Resume a set and Finished sets below Contests hold unfinished and completed practice/mock sets separately. Mock records additionally store format, model window and remaining active time; restored/imported clocks discard the old deadline. When a save fails, the set, its review and its results all say that it is not saved, with a Save again button, until a save succeeds. Progress import merges sets by ID (`mergeImported`): a finished set stays finished whatever the update times say, an answer that only one copy has is kept, and where the copies hold different answers both are stored, the second named "(other copy)". While an answer waits for a verdict, results and Completed sets show how many are waiting and no percentage.

### Learn and the textbooks

- **Quizzes and Flashcards** (owner, 2026-12-26): Learn has a white panel for each, below Textbooks and Lists, because Practice has enough in it.
  - *A quiz* has questions with four large answers. It has as many as its topic gives good ones (owner, 2026-12-26): there is no fixed number, nothing in the app names one, and longer is often better, but never with a weak question. A question is for instant recall (owner, 2026-12-26): something worth knowing by heart, or one step that a prepared student does in the head in a few seconds. A question that needs paper or a chain of steps has no place in a quiz, and there is no other group for it.
  - *How a quiz question is written* (owner, 2026-12-26; `tools/check-study-sets.cjs` checks what a program can):
    - A basic fact that a contest student has to know at once belongs in a quiz, however easy: sin 30°, 17², 1/8 as a decimal, the 5-12-13 triangle (owner, 2026-12-26; until then such facts counted as too easy). A plain calculation that nobody learns by heart, such as 7 · 13 or 38 + 45, does not.
    - No shortcut gives the answer away: not the last digit, the size, the sign, being the only odd number, or being the only one with a root, without a root or with a log. The wrong answers share these with the right one.
    - Every wrong answer is one that a real mistake or a half-remembered fact leads to.
    - The line after an answer explains the right answer or adds something worth knowing about it. It never mentions a wrong one.
    - The words are plain, and a term that not everyone knows is explained in the question.
  - *A pack of flashcards* is for formulas a student recalls alone and then checks. They are on one topic and chosen by us, as many as are worth knowing by heart, never every card of a subject. A card asks for one formula, and its answer is short enough to say from memory; a fact to know at sight belongs in a quiz, and a procedure in neither. The question says everything the answer needs, such as what the letters stand for. Formulas that only a note mentioned get a card of their own when they are worth knowing. A card marked Again this round returns after four others and once more at the end of the pack.
  - *On Learn* each panel shows two rows of plain white tiles (on a phone, four quizzes in one column), with the subject's color only on the small icon, which is solid with a light drawing (owner, 2026-12-26); whole tiles in color were too much. A pack looks like a stack of cards everywhere, in the popup too. "See all quizzes" and "See all flashcards", without a count, each open a popup with that kind alone. Below the line under its title are a search box and a filter by subject, never by level, and then a line in the look of Browse by tag that says what is listed: All flashcards, or Matching flashcards during a search. All three stay while the tiles scroll below them. The tiles are cut off with a clear edge, never faded (owner, 2026-12-26). A new set goes near the end of its list unless most students want it first.
  - *Every set has a drawing of its own* (`art` in the data file). No two sets share one, and its lines must not run into each other at 34 pixels. Where math says more than a drawing, it is typeset math instead, such as $x^2$ or $\log$. It shows something from the topic itself (squares on the sides of a right triangle, not a plain triangle), and most have one area with a light fill.
  - *Before a set starts,* its page (`#/learn/quiz/trig-values`, `#/learn/cards/area-formulas`) shows what is in it, so that nobody is dropped into the first question. A quiz lists its questions, with the answers behind Show answers. A pack has its cards to turn over and leaf through, standing on the page itself and not in a second box, under the heading Look through the cards, and a list of their names and questions, with the formulas behind Show formulas. A line under the list's title says that its numbers match the cards and what the pack covers (`teaches` in the data file). The options stand above Start: the number of questions or cards on a slider (3 to all) below its label, with the number to its right as in Practice, and buttons like Practice's for the order, and a time limit for each question (off at first). They last for the visit. A set left halfway offers Continue, with the question it is at or the number of cards viewed so far. The app says only what it saw: cards are viewed, done or marked Got it, never "known", and a pack covers a topic instead of teaching it (owner, 2026-12-26).
  - *While it runs* (the same address with `/play`), two back links at the top lead to the page about the set and to Learn. A quiz never goes on by itself, after a right answer either. A one-line reason appears under the question, and a click anywhere on the page, or Enter or Space, goes on. There is no Next button beside the text, the cursor stays the normal arrow, and nothing gets an outline. On a low screen the page moves just enough to bring the reason out from behind the top bar. The list of missed questions at the end shows the choices of a "Which of these" question, as the page before the quiz does.
  - *Drawings* (owner, 2026-12-26): a card or question that is hard to picture from its words has a drawing (`fig` in the data file, drawn in `js/data/study-figures.js`). It shows wherever the card or question does: on the page before a set, while it runs, on both sides of a card, and at the end. Every point is computed from the construction. All drawings share one canvas, 260 by 160, and one style: what is given in the text color, what the question is about in blue. A drawing never gives the answer away, so it shows no formula and doesn't mark the size asked for.
  - *Every card has the same size* (owner, 2026-12-26): front and back, with a drawing or without, in every pack, on the page before a pack and while it runs. The size changes only with the window (`--qf-high`), nothing scrolls inside a card, and `tools/check-study-look.cjs` measures every card. When a new card doesn't fit, shorten it or make all cards taller.
  - *A card* turns over left to right, around its vertical middle, with the same movement in both directions (owner, 2026-12-26). From one card to another, on the page before a pack and while it runs, the top card slides out to the right and goes in under the stack, with the next one already lying below it; Previous brings the last card back the same way. Quick presses don't pile up, and with reduced motion set on the device there is no movement. Hovering a pack or a card outlines the whole stack.
  - *Keys:* A to D or 1 to 4 answer. In a running pack, Space turns the card either way; Enter turns it and then means Got it; left or 1 is Again this round, right or 2 is Got it. On the page before a set, Enter starts, and for a pack left and right look through the cards and Space turns one. No label explains the keys.
  - Both are only for learning. There are no points, streaks or rewards, nothing is saved, and Practice and Arena don't count them.
  - The questions are in `js/data/study-sets.js`; a new one also gets its value in `tools/check-study-sets.cjs`. Their drawings are in `js/data/study-figures.js`.
  - Only the four answers are filled with color (`--qf-algebra` and the like); the back of a card has a light tint of its subject's. After an answer, only green for right and red for wrong stay filled.
- **Visited, not Read** (2026-12-25): a textbook page counts as visited, and Continue leads back to it, once it has been open for 20 seconds or one of its problems is answered, so a quick look at another section leaves Continue where the work was. An Example's contest problem counts as met, which keeps it out of Arena and new practice sets, once it has been on the screen for a second.
- **The first pass through a long set** (2026-12-25): under Practice, the line about the flagged problems says how many the student has tried and links to the next one. Once all are tried, it says how many are not correct yet and links to the first of them. It changes as soon as an answer is checked or cleared, and the whole note goes away while every flagged problem is correct (2026-12-26).
- **Reset textbook** (owner, 2026-12-13): every textbook's contents page has a blue text button, Reset textbook, between its "N chapters" line and its Start or Continue button. It never resets at once: it opens the app's confirmation (`appConfirm`, the same popup as finishing a contest with unanswered questions) with Cancel and a red Reset, and says what goes. It forgets that book's answers, opened hints and pages read, and keeps the student's notes under the solutions (AUTHORING-STANDARD §7) and the record of which contest problems were met, which Arena uses. Display choices, like Show sections and examples, stay.
- Book covers: a title word of twelve or more letters gets the `bk-name-long` size on every cover and at every width, so it never overflows; do not add per-book font overrides (2026-11-06).
