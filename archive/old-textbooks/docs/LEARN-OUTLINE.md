# Learn: the outline of every book, chapter and lesson

This file says what each Learn book holds: its chapters, its lessons, and the cards each lesson teaches. `PLAN.md` says what to do next, and CONVENTIONS §14 says how a lesson and a chapter are written. `tools/build-learn-shelf.py` builds the app's shelf (`js/data/learn/shelf.js`) from the "Book:" sections below, so they always match the app.

This is the live shelf. The new twelve-book curriculum that will replace it volume by volume, now in preview, is specified and tracked in `curriculum/` (`curriculum/README.md`, `curriculum/TRACKER.md`).

The map follows the owner's curriculum proposal, "An Expanded AMC-to-AIME Curriculum" (2026-10-31), which grew the first draft into chapters with lesson-level syllabi; this file added real card ids for every lesson.

**Status (checked 2026-11-08):**
- All 13 books are initially written: four AMC, four AIME and five Olympiad books, with 103 teaching chapters and 595 teaching pages (Introductions and Summaries included; Review Problems and Challenge Problems are separate problem sets and are not counted). Initial writing is a separate status from the content revision under way in `TEXTBOOK-REVISION.md` (revised so far: AMC Algebra L1 to L14, AMC Number Theory M1 to M7, AMC Counting & Probability R1 to R10, and AMC Geometry S1 to S6, merged through PR #293).
- Each book also ends with one reference chapter, End-of-book Notes: Overview, Index, Glossary, and References and Credits (13 chapters, 52 sections). Reference chapters carry no difficulty tag and are not teaching chapters; `tools/build-learn-shelf.py --check` reports 116 chapter files and 645 lesson records because it counts them too.
- Book search offers one Index result per matching term, leading to that book's complete list of lesson references. Index and Glossary results jump to and briefly highlight the exact entry; these navigation changes do not alter teaching content or counts.
- Every teaching chapter uses X.1 Introduction, lessons, Summary, Review Problems and Challenge Problems (CONVENTIONS §14). No old chapter-review array remains.
- "The AMC books, second plan" is built (2026-11-01): it replaced the first AMC books and the Bridge, which is removed.

## How to read this file

**Levels.** Each chapter is labelled with one of three levels (the second plan labels every lesson too):
- **Core:** the foundation. In the AIME books, what the early AIME problems need; in the AMC books, the early to middle problems.
- **Core II:** in the AIME books, the later AIME problems; in the AMC books, the hard problems. A high score needs both.
- **Extension:** optional reference or challenge material. Nothing in Core depends on it.

Olympiad-tier cards that fit no chapter stay in the reference only. All five Olympiad books are now written; LQ4 records an earlier scope decision.

**Cards.** An id in backticks is a real card (`#/f/<id>` opens it).
- A lesson's cards are the ones it teaches. A card may appear again later as a link, but primary teaching placements are scoped to a track; cross-track reuse is allowed.
- *(pattern)* marks a pattern card. "Prereq" names cards taught in an earlier chapter or book.
- A lesson with no card teaches a habit no card holds (R10.2, the comparison lessons). That is allowed, since lessons connect cards and never copy them.

**Problems.** Each problem's status follows the proposal's sequence: **candidate** (found by its tags), then **read** (its strategy read, and it fits), then **verified** (numbers rechecked and its place agreed), then **published**.
- Each problem has one **primary placement per track** (one lesson's problems or one chapter-end problem set). Other lessons may link to it, but only one lists it as an exercise. AMC 10/12 twins count as one problem.
- A problem whose route needs a later chapter is moved later, or marked as a challenge with the needed card linked.
- The original proposal suggested editorial planning fields (these are not required fields on runtime problem records): `primaryPlacement`, `relatedCards` (its tags), `requiredPrereqs`, `difficulty` (direct, intermediate or challenging; an editorial call, not an official ranking), `teachingPurpose`, `verificationStatus`.

**Numbers.** Authoring requirement: check numerical claims in worked examples and problems by computation. A structural gate passing is not proof that every mathematical claim has been independently reverified.

## The lesson standard

The full rules are in CONVENTIONS §14; in short:
1. **The cards first.** A lesson opens with the cards it teaches and the cards it assumes, each a link.
2. **One flowing explanation,** with no subheadings: define the idea before using it, state its conditions, derive or prove what it needs, work examples through the reasoning that motivates the method, and say where it stops working. Explanatory diagrams may sit inside it. It may state formulas and results that a card also holds; it links the canonical card, which stays the compact reference, and never copies the card's text.
3. **Related cards,** each with one line on how it connects.
4. **The lesson's own problems,** with full worked solutions further down the page.
5. **Exercises:** contest problems, about 3 to 5, rising in difficulty, in the AoPS-style list where Show Solution works only once something is written (LQ6).

A chapter follows the approved chapter structure: X.1 Introduction (a short overview of the chapter's ideas, with comprehension problems), the lessons, a Summary with Problem Solving Strategies, then Review Problems (mostly comprehension, our own first) and Challenge Problems (harder, our own problems first, then contest problems). Every list of problems runs from easiest to hardest. All current chapters have been converted to this structure.

## The shelf and its prerequisite spine

| Book | Role | Chapters |
|---|---|---|
| **AMC Algebra** | algebra for the AMC: equations, functions, polynomials, sequences, inequalities, logarithms, trigonometry, complex numbers | L1 to L14 |
| **AMC Number Theory** | number theory for the AMC: primes, divisors, digits, remainders, integer equations | M1 to M7 |
| **AMC Counting & Probability** | counting, probability and expected value for the AMC | R1 to R10 |
| **AMC Geometry** | geometry for the AMC: triangles, circles, polygons, coordinates, trigonometry, conics and solids | S1 to S12 |
| **AIME Algebra** | equations, polynomials, sequences, functions, inequalities, complex numbers and trig algebra | A1 to A9 |
| **AIME Number Theory** | prime exponents, congruences, exponent cycles, integer solutions, digits | N1 to N8 |
| **AIME Geometry** | triangles, circles, trig, coordinates, centers, transformations, polygons, solids | G1 to G9 |
| **AIME Counting & Probability** | counting structures, restrictions, recursion, probability, expectation | C1 to C9 |
| **Olympiad Proofs** | how to write a proof: contradiction, induction, extremal arguments and existence proofs | P1 to P4 |
| **Olympiad Algebra** | olympiad inequalities, polynomials, functional equations and matrices | E1 to E5 |
| **Olympiad Number Theory** | quadratic residues, valuations and special primes, additive results, arithmetic functions | D1 to D4 |
| **Olympiad Combinatorics** | enumeration, extremal sets, graphs, algebraic and probabilistic methods, combinatorial geometry | K1 to K5 |
| **Olympiad Geometry** | directed angles, inversion, olympiad lemmas, triangle centers, circles and projective geometry | O1 to O7 |

A student need not finish the books in order. Any chapter can be entered once its prerequisites are known. Chapter order follows dependencies:
- **Book entry points:** the AMC subject books prepare for the corresponding AIME books. L14, M7, R10 and S12 provide transition practice; the old B1–B6 Bridge is no longer a book.
- **Number theory:** N2 (CRT) leads to N3 (cycles and order), which leads to N6.5 (repeating decimals). N1 and N2 lead to N4 (valuations).
- **Counting:** C1 and C2 lead to C3 and C4, then to C5 and C6, then to C7. A3's recurrences link to C5.
- **Across books:** A6 (the complex plane) links to G6 (transformations), and G3 (trig geometry) links to A7 (trig algebra).

**Threads that run across chapters.** These are taught where they naturally live, not as a separate book:

| Thread | Taught in |
|---|---|
| symmetry and invariants | A8, C5, C8, G7 |
| extremal arguments and bounds | A5, N5, C8 |
| choosing a representation (variables, coordinates, residues, complements) | A1, A2, G4, G6, N2 |
| restrictions and exact answers | L14, M7, R10, S12 and chapter-end problems |
| complete and non-overlapping cases | C1, C3, N5, A1 |
| transfer without labels | every chapter review, and a review at the end of each book |

## The AMC books, second plan (implemented; historical rationale)

**Status (2026-11-01):** built; the Bridge is removed. The rest of this section records the plan as it was made. Every chapter is to be written in the approved chapter structure (CONVENTIONS §14): X.1 Introduction, the lessons, a Summary with Problem Solving Strategies, then Review Problems and Challenge Problems; so each chapter below gains an Introduction before its first lesson and a Summary after its last, and its lesson numbers shift by one when it is built. The current "Book:" sections below already reflect the implementation, including shifted lesson numbers. The prospective language in this rationale records the original plan, not unfinished work. The owner asked for the Bridge to be merged into the four AMC books, and for each book to run from the foundations to higher-level applications, so that a student who understands little can start on page one. The books are planned fresh, not to keep the lessons already written: nearly every AMC and Bridge lesson will be rewritten.

### How the books are built

**Four parts in every book.** Each book runs from zero to AIME-ready in four parts, shown as headings on its contents page. There are no AMC 10 or AMC 12 labels: most ideas serve both contests, and even the topics usually thought of as AMC 12 topics often solve AMC 10 problems (owner, 2026-10-31).
- **Foundations:** for a student who has seen little of the subject. Every word is defined at first use, a small numerical example comes before every general rule, and the easiest problems come first (AMC 8 and the early AMC 10 problems).
- **Core topics:** the subject as the AMC tests it.
- **Advanced topics:** the further tools the harder AMC problems use.
- **Toward the AIME:** no new cards. It holds the Bridge's checking habits, then harder mixed problems (late AMC 12 and early AIME) whose technique is not named.

**Importance on every chapter and every lesson.** Chapters and lessons both carry one of the three tags, the only labels the AMC books use, so a niche lesson can sit inside the chapter it belongs to. In the AMC books, as the book page explains them:
- **Core:** the early to middle problems.
- **Core II:** the hard problems.
- **Extension:** optional; nothing later depends on it.

(Internally, Core is about problems 1 to 20 of an AMC and Core II about the last five; the app never says so.) Every chapter in Foundations, Core topics and Toward the AIME is Core. An Advanced topics chapter is Core when at least half of its lessons are, and Core II otherwise. A lesson's first tag comes from the number of AMC 10 and 12 problems whose tags use its cards (at least 8 is Core, 3 to 7 is Core II, fewer is Extension; twins count once). The tag is then adjusted by judgment where the count misleads: the basic ideas (a square is never negative, substitution, recursion, grid paths) are Core, and the niche ones (Farey fractions, the contrapositive, triangle centers) are Extension. The AIME books' lessons get the same tags, at first equal to their chapter's tag.

**Where the Bridge goes.** Every Bridge lesson has a new home, so the Bridge book is removed:

| Bridge | New home |
|---|---|
| B1 Algebra fluency and substitutions | L1, L2, L4.3, L5.1; `useful-factorizations` in L10.6 |
| B2 Polynomial and sequence fundamentals | L3, L6, L7, L10.1 |
| B3 Integer arithmetic and congruence fundamentals | M1, M4.1, M4.2, M5.3 |
| B4 Counting and probability fundamentals | R1, R2, R3 |
| B5 Geometry fundamentals and coordinates | S1, S2.4, S3, S5, S7.1, S4.5 (its trigonometry for AMC 10 students) |
| B6 Constraints, computation and checking | L2.1, L8.5, L14, M7, R10, S12 |

**Problems.** Each lesson gets 3 to 5 contest problems in rising difficulty, and each chapter a review of about 8 to 12, chosen by the twin-safe picker:
- Foundations: AMC 8 and AJHSME (742 of their 1000 problems are tagged), then AMC 10 problems 1 to 10.
- Core topics: AMC 10 and AMC 12 problems 5 to 20.
- Advanced topics: AMC 10 and AMC 12 problems 15 to 25.
- Toward the AIME: the late AMC 12 problems and AIME problems 1 to 8.

The "AMC problems" column below counts the AMC 10 and 12 problems tagged with a lesson's cards: the pool to choose from, not a quota. A lesson with fewer than 3 gets exercises written for it.

**Tracks.** The four AMC books stay one track and the AIME books another (CONVENTIONS §14). The AIME books' cards assumed from the Bridge are now taught in the AMC books, so a student enters the AIME books after the AMC books. A later pass could make the AIME books stop re-teaching AMC cards and merge the two tracks into one path; it is not part of this plan.

**Implementation, in order (completed history, 2026-11-01).** These steps record how the second plan was built; they are done. Do not delete or rebuild the existing books from them.
1. **Tooling, one commit:**
   - `tools/build-learn-shelf.py` reads the part headings, a lesson's importance column, and chapter numbers of two digits (L10 to L14, R10, S10 to S12).
   - `shelf.js` gains the part on each chapter and the importance on each lesson.
   - `tools/check-learn.js` accepts the parts.
   - On the contents page, a book shows its part headings and a tag on every lesson. The book page's legend explains the tags.
2. **Write the books in turn: Algebra, Number Theory, Counting & Probability, Geometry.** For each book:
   - Move its plan from this section into the book's own section of the outline.
   - Delete its old chapter files.
   - Write it chapter by chapter. Unwritten lessons show as not yet written, as they did when the books were first built.
   - Run the gates and ship it after every chapter.
3. **Remove the Bridge** when the last book has replaced it: its section, its files, its id in `IDS` and its cover.
4. **Update CONVENTIONS §14** (the parts, the tags, the Foundations standard), the PLAN and the README.

**Left out on purpose.** Cards that one or two AMC problems use, but whose home is the AIME books or the reference only:
- `parking-functions`, `determinant-basics`, `brahmagupta-fibonacci`, `corner-circle-chain`, `ptolemys-inequality`, `ptolemy-equilateral`
- `conic-classification`, `rotated-line-angle`, `lcm-pair-counting`, `lucas-theorem`, `lattice-points-circle`, `pisano-periods`
- `vector-bash`, `derivative-extremum`, `hensel-lifting`, `lte`
- `eigenvalues-characteristic`, `cyclotomic-polynomials`, `continued-fraction-convergents`, `hook-length-formula`, `induction` (Olympiad tier)

Every AMC-tier card has a home in this plan, and no card is taught twice within it.

### The plan

#### Book: AMC Algebra

Moved to its own section, "Book: AMC Algebra", below, where it is being written (eighteenth chat).

#### Book: AMC Number Theory

Moved to its own section, "Book: AMC Number Theory", below, where it is being written (eighteenth chat).

#### Book: AMC Counting & Probability

Moved to its own section, "Book: AMC Counting & Probability", below, where it is being written (nineteenth chat).

#### Book: AMC Geometry

Moved to its own section, "Book: AMC Geometry", below, where it is being written (twentieth chat).

---

## Book: AMC Algebra

From the first rules of algebra to the logarithms, polynomials, trigonometry and complex numbers of the advanced topics, ending with the habits the AIME asks for. The book runs in four parts, Foundations, Core topics, Advanced topics and Toward the AIME, and every chapter is in the approved chapter structure (CONVENTIONS §14). It replaces the first AMC book and its share of the Bridge ("The AMC books, second plan", above).

#### Part: Foundations

### L1. Expressions and exponents (Core)

What a variable stands for, how expressions are built and rewritten, and the exponent and factoring rules everything later uses.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L1.2 Variables, expressions and translating words into symbols | Core | no card (a habit lesson: order of operations, like terms, writing a sentence as an equation) | mixed |
| L1.3 Exponents and radicals | Core | `exponent-laws`, `rationalizing` | 34 |
| L1.4 Expanding and factoring | Core | `two-variable-identities`, `difference-of-squares`, `completing-the-square` | 58 |
| L1.5 Ratios, proportions and percents | Core | `setting-up-proportions`, `proportion-properties`, `percent-change` | 44 |
| L1.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L1.7 Review Problems and L1.8 Challenge Problems | |

### L2. Equations and word problems (Core)

Solving one equation and checking the answer, solving systems, and turning a story into equations.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L2.2 Solving an equation and checking the answer | Core | `transforming-equations` (keeps the Bridge's habit: extraneous roots and the domain) | 3 |
| L2.3 Systems of linear equations | Core | `linear-elimination`, `add-all-equations`, `assume-all-one-kind` | 50 |
| L2.4 Rates and work | Core | `work-rates`, `time-per-leg`, `average-speed`, `relative-motion`, *(pattern)* `several-rates` | 39 |
| L2.5 Averages | Core | `averages-to-totals`, `weighted-average`, `mean-median-mode`, *(pattern)* `averages-before-after` | 69 |
| L2.6 Setting up a story | Core | *(pattern)* `age-problems`, *(pattern)* `scoring-rules`, *(pattern)* `break-even-plans`, `round-up-whole-items` | 13 |
| L2.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L2.8 Review Problems and L2.9 Challenge Problems | |

#### Part: Core topics

### L3. Quadratics (Core)

The quadratic formula, Vieta's relations and the vertex, the first tools that work on whole families of equations.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L3.2 Solving quadratics | Core | `quadratic-formula`, *(pattern)* `quadratic-perfect-square` | 20 |
| L3.3 Vieta: the sum and product of the roots | Core | `vietas-quadratic`, `symmetric-polynomial-strategies` | 34 |
| L3.4 The vertex and where the roots lie | Core | `vertex-form`, `quadratic-forms`, `quadratic-root-location` | 10 |
| L3.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L3.6 Review Problems and L3.7 Challenge Problems | |

### L4. Functions, graphs, absolute values and floors (Core)

Functions as rules, reading and counting with graphs, and the two piecewise functions the AMC loves.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L4.2 Functions and defined operations | Core | *(pattern)* `defined-operation`, `inverse-function-properties`, `odd-even-functions` | 29 |
| L4.3 Reading graphs and slopes | Core II | *(pattern)* `reading-graphs`, `slope-to-a-point` | 1 |
| L4.4 Absolute value | Core | `absolute-value-rules`, `abs-value-relations`, `absolute-value-identities`, `sign-chart`, `abs-value-graphing` | 36 |
| L4.5 Counting solutions with a graph | Core II | `piecewise-graph-counting` | 6 |
| L4.6 Floors and ceilings | Core | `floor-basics`, `name-the-floor`, `group-equal-floors`, *(pattern)* `floor-equation`, *(pattern)* `floor-sum-range` | 18 |
| L4.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L4.8 Review Problems and L4.9 Challenge Problems | |

### L5. Substitutions and symmetric expressions (Core)

Seeing a repeated block as one unknown, and working with sums and products instead of the variables themselves.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L5.2 Naming the whole expression | Core | `name-the-whole-expression`, `substitute-repeated-block`, *(pattern)* `repeated-block-equation`, *(pattern)* `infinite-nest` | 3 |
| L5.3 Symmetric sums and factoring tricks | Extension | `square-of-sum`, `sum-zero-identities`, `pairwise-sum-product`, `an-minus-bn`, `subtract-and-factor` | 2 |
| L5.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L5.5 Review Problems and L5.6 Challenge Problems | |

### L6. Sequences and series (Core)

Arithmetic and geometric sequences, sequences defined step by step, and sums that collapse.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L6.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L6.2 Arithmetic sequences and triangular numbers | Core | `arithmetic-series`, `triangular-numbers` | 75 |
| L6.3 Geometric sequences and power sums | Core | `geometric-series`, `power-sums` | 39 |
| L6.4 Recursive and periodic sequences | Core | `first-order-recurrence`, *(pattern)* `periodic-sequences` | 20 |
| L6.5 Telescoping and clever sums | Core | `telescoping`, `partial-fractions`, `factorial-telescoping`, `alternating-sum-grouping` | 16 |
| L6.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L6.7 Review Problems and L6.8 Challenge Problems | |

### L7. Polynomials (Core)

Dividing polynomials, the remainder theorem, rational roots and reading coefficients.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L7.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L7.2 Division and the remainder theorem | Core | `polynomial-division`, `factor-remainder-theorem` | 11 |
| L7.3 Rational roots and coefficients | Core | `rational-root-theorem`, `comparing-coefficients`, `coefficient-extraction` | 16 |
| L7.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L7.5 Review Problems and L7.6 Challenge Problems | |

### L8. Inequalities, extremes and estimates (Core)

Largest and smallest values, from squares being nonnegative to AM-GM, and estimating to rule answers out.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L8.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L8.2 A square is never negative | Core | `trivial-inequality`, `sos-identity` | 2 |
| L8.3 AM-GM and fixed sums | Core | `am-gm`, `max-product-fixed-sum` | 9 |
| L8.4 Distances on the number line | Core II | `abs-triangle-inequality`, `median-minimizes-abs` | 3 |
| L8.5 Extremes by arrangement | Core II | `placing-digits-extremes`, `rearrangement` | 6 |
| L8.6 Estimating and checking | Core | `estimating-answers`, `sqrt-approximation`, `disproof-by-counterexample` | 10 |
| L8.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L8.8 Review Problems and L8.9 Challenge Problems | |

#### Part: Advanced topics

### L9. Logarithms and exponential equations (Core)

The logarithm laws and the equations they solve.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L9.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L9.2 Logarithm laws and change of base | Core | `log-rules`, `change-of-base` | 54 |
| L9.3 Logarithmic and exponential equations | Core | `take-logs-linearize`, `log-substitution`, *(pattern)* `log-system` | 3 |
| L9.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L9.5 Review Problems and L9.6 Challenge Problems | |

### L10. Advanced polynomials (Core II)

Vieta for any degree, roots and their transformations, interpolation, radicals and the factorizations worth knowing.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L10.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L10.2 Vieta for any degree and power sums of roots | Core | `vietas-general`, `newtons-sums` | 23 |
| L10.3 Conjugate roots and transformed roots | Core | `conjugate-root-theorems`, `root-transformations` | 9 |
| L10.4 Remainders and interpolation | Extension | `polynomial-crt`, `lagrange-interpolation` | 2 |
| L10.5 Radicals and reciprocal substitutions | Core II | `denesting-radicals`, `palindromic-polynomials`, `reciprocal-power-sums`, `forced-difference-of-squares` | 5 |
| L10.6 Factorizations worth knowing | Core II | `cubes-minus-3abc`, `sophie-germain`, `useful-factorizations` | 3 |
| L10.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L10.8 Review Problems and L10.9 Challenge Problems | |

### L11. Functional equations, recurrences and inequalities (Core II)

Substituting into functional equations, linear recurrences, double sums, and the AMC 12 inequalities.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L11.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L11.2 Functional equations by substitution | Core | `functional-substitution`, `fx-pairing`, `function-symmetry-equation` | 10 |
| L11.3 Linear recurrences | Core II | `linear-recurrence`, `binets-formula` | 3 |
| L11.4 Finite differences and double sums | Core II | `finite-differences`, `double-summation`, `arithmetico-geometric`, `largest-term-ratio` | 4 |
| L11.5 The mean inequalities and Cauchy-Schwarz | Core II | `mean-chain`, `cauchy-schwarz` | 3 |
| L11.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L11.7 Review Problems and L11.8 Challenge Problems | |

### L12. Trigonometry (Core II)

Right-triangle ratios and the unit circle lead to angle identities and applications. Each lesson develops one way to interpret or rewrite a trigonometric expression.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L12.1 Introduction | | right-triangle ratios, radians and the unit circle | |
| L12.2 Basic identities and angle addition | Core | `special-trig-values`, `angle-addition` (assumes `pythagorean-identities` and `reduction-identities`) | 14 |
| L12.3 Product-to-sum and sum-to-product | Core II | `product-sum`, `trigonometric-sums-products` | 4 |
| L12.4 Harmonic addition | Core II | `harmonic-addition` | 3 |
| L12.5 Multiple angles and power reduction | Core II | `double-angle`, `half-angle`, `triple-angle`, `trig-telescoping-product` | 13 |
| L12.6 Inverse trigonometric functions | Core II | `inverse-trig-identities` | 1 |
| L12.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies), followed by L12.8 Review Problems and L12.9 Challenge Problems | |

### L13. Complex numbers (Core)

Complex arithmetic, polar form and De Moivre, and roots of unity.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L13.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L13.2 Complex arithmetic and the modulus | Core | `complex-basics`, `conjugate-both-sides`, *(pattern)* `complex-modulus-argument` | 25 |
| L13.3 Polar form and De Moivre | Core | `eulers-formula`, `polar-form`, `de-moivre` | 10 |
| L13.4 Roots of unity | Core | `roots-of-unity`, `fundamental-theorem-algebra`, `roots-of-unity-filter` | 22 |
| L13.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L13.6 Review Problems and L13.7 Challenge Problems | |

#### Part: Toward the AIME

### L14. From the AMC to the AIME: algebra (Core)

No new cards: the Bridge's habits, applied to harder mixed problems whose technique is not named.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| L14.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| L14.2 Domain, positivity and integrality through a substitution | Core | no card (prereq transforming-equations, quadratic-root-location) | mixed |
| L14.3 The AIME answer: exact arithmetic, 000 to 999, the final check | Core | no card (a habit lesson) | mixed |
| L14.4 Mixed problems across the book | Core | no card (a review lesson with late-AMC 12 and early-AIME problems) | mixed |
| L14.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then L14.6 Review Problems and L14.7 Challenge Problems | |

### L15. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| L15.1 Overview | | no card | |
| L15.2 Index | | no card | |
| L15.3 Glossary | | no card | |
| L15.4 References and Credits | | no card | |

## Book: AMC Number Theory

From primes and divisibility to remainders, integer equations and the advanced topics of exponents and orders, ending with mixed AIME-style problems. The book runs in four parts, Foundations, Core topics, Advanced topics and Toward the AIME, and every chapter is in the approved chapter structure (CONVENTIONS §14). It replaces the first AMC book and its share of the Bridge ("The AMC books, second plan", above).

#### Part: Foundations

### M1. Primes, divisibility, gcd and lcm (Core)

Breaking a number into primes, testing divisibility, and the gcd and lcm.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M1.2 Primes and prime factorization | Core | `fundamental-theorem-arithmetic`, `only-even-prime`, `recognition-numbers` | 38 |
| M1.3 Divisibility rules | Core | `divisibility-rules`, `digit-sum-carries` | 20 |
| M1.4 The gcd and the lcm | Core | `euclidean-algorithm`, `gcd-lcm-product`, `lcm-common-multiples` | 11 |
| M1.5 Counting multiples and calendars | Core | `floor-multiples`, *(pattern)* `calendar-problems` | 21 |
| M1.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M1.7 Review Problems and M1.8 Challenge Problems | |

### M2. Digits, bases and decimals (Core)

A number as a sum of place values, in base ten and other bases, and fractions as decimals.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M2.2 Place value and digits | Core | `numeral-as-polynomial`, *(pattern)* `digit-manipulation`, `digit-count` | 24 |
| M2.3 Digit puzzles | Core | *(pattern)* `palindromes`, *(pattern)* `cryptarithms`, `base10-curiosities` | 11 |
| M2.4 Other bases | Core | `base-conversion`, *(pattern)* `unknown-base` | 18 |
| M2.5 Repeating and terminating decimals | Core | `repeating-decimals`, `terminating-decimals` | 9 |
| M2.6 Fractions between two fractions | Extension | `farey-sequences` | 3 |
| M2.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M2.8 Review Problems and M2.9 Challenge Problems | |

#### Part: Core topics

### M3. Divisors and factorials (Core)

Counting, summing and multiplying divisors, and the primes inside a factorial.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M3.2 Counting divisors | Core | `number-of-divisors`, `perfect-square-divisors` | 25 |
| M3.3 Summing and multiplying divisors | Core II | `sum-of-divisors`, `product-of-divisors` | 6 |
| M3.4 Primes in a factorial and trailing zeros | Core | `legendres-formula`, `trailing-zeros` | 14 |
| M3.5 Consecutive numbers and gcd tricks | Core | `factor-out-factorial`, `consecutive-product-factorial`, `consecutive-coprime`, `gcd-substitution` | 13 |
| M3.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M3.7 Review Problems and M3.8 Challenge Problems | |

### M4. Remainders (Core)

Modular arithmetic from its rules to Fermat and Euler.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M4.2 Working with remainders | Core | `modular-basics`, `euclids-lemma`, `subtract-equal-remainders` (keeps the Bridge's negative residues and inverses by inspection) | 34 |
| M4.3 Cycles and last digits | Core | `cycle-hunting`, `last-digit-patterns` | 15 |
| M4.4 Squares and choosing a modulus | Core II | `squares-mod-small`, `choose-modulus`, `primes-6k` | 2 |
| M4.5 Fermat's little theorem and Euler's totient | Core II | `fermats-little-theorem`, `eulers-totient` | 3 |
| M4.6 When one expression divides another | Extension | `reduce-divisibility-constant`, *(pattern)* `poly-divisible-linear` | 1 |
| M4.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M4.8 Review Problems and M4.9 Challenge Problems | |

### M5. Integer equations (Core)

Equations whose answers must be whole numbers: linear ones, coins, factoring and bounds.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M5.2 Linear equations in integers and the Chinese remainder theorem | Core | `bezouts-identity`, `crt` | 9 |
| M5.3 Coins and stamps | Core II | `chicken-mcnugget`, *(pattern)* `coins-and-prices` | 6 |
| M5.4 Factoring into integers | Core | `sfft`, `factor-pair-counting`, `difference-of-squares-rep` | 33 |
| M5.5 Pythagorean triples and integer triangles | Core II | `pythagorean-triples`, `integer-triangles-perimeter` | 6 |
| M5.6 Bounding | Core II | `bounding-diophantine`, `squeeze-between-squares` | 6 |
| M5.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M5.8 Review Problems and M5.9 Challenge Problems | |

#### Part: Advanced topics

### M6. Advanced number theory (Core II)

Prime exponents, inverses, Euler's and Wilson's theorems, orders and Pell equations.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M6.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M6.2 Prime exponents and multiplicative functions | Core | `exponent-tracking`, `p-adic-valuation`, `power-minus-self`, `multiplicative-functions` | 8 |
| M6.3 Inverses and the theorems of Euler and Wilson | Core II | `modular-inverse`, `eulers-theorem`, `wilsons-theorem` | 6 |
| M6.4 The order of a number | Extension | `multiplicative-order` | 3 |
| M6.5 Pell equations | Extension | `pell-equation` | 2 |
| M6.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M6.7 Review Problems and M6.8 Challenge Problems | |

#### Part: Toward the AIME

### M7. From the AMC to the AIME: number theory (Core)

No new cards: residues, cycles and integer equations together, in harder mixed problems.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| M7.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| M7.2 Residues and cycles together | Core | no card (prereq modular-basics, cycle-hunting, crt) | mixed |
| M7.3 Integer equations by factoring and bounds | Core | no card (prereq sfft, bounding-diophantine) | mixed |
| M7.4 Mixed problems across the book | Core | no card (a review lesson) | mixed |
| M7.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then M7.6 Review Problems and M7.7 Challenge Problems | |

### M8. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| M8.1 Overview | | no card | |
| M8.2 Index | | no card | |
| M8.3 Glossary | | no card | |
| M8.4 References and Credits | | no card | |

## Book: AMC Counting & Probability

From listing and multiplying to arrangements, distributions, recursion and probability, then the advanced topics, ending with mixed AIME-style problems. The book runs in four parts, Foundations, Core topics, Advanced topics and Toward the AIME, and every chapter is in the approved chapter structure (CONVENTIONS §14). It replaces the first AMC book and its share of the Bridge ("The AMC books, second plan", above).

#### Part: Foundations

### R1. Counting from scratch (Core)

Listing carefully, the multiplication and addition principles, permutations and combinations, cases and complements.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R1.2 Making a list and the fencepost | Core | `organized-listing`, `fencepost-counting` | 18 |
| R1.3 The multiplication and addition principles | Core | `constructive-counting`, `counting-functions` | 38 |
| R1.4 Permutations and combinations | Core | `permutations-combinations`, `committee-chair` | 13 |
| R1.5 Casework and complements | Core | `casework-method`, `complementary-counting`, `elimination-counting` | 162 |
| R1.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R1.7 Review Problems and R1.8 Challenge Problems | |

### R2. Probability from scratch (Core)

Probability as a ratio of counts, independent events, and the average outcome.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R2.2 Probability by counting | Core | `basic-probability`, `symmetry-probability` | 40 |
| R2.3 Several draws and independent events | Core | *(pattern)* `drawing-without-replacement`, `independent-events` | 15 |
| R2.4 Expected value | Core | `expected-value` | 7 |
| R2.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R2.6 Review Problems and R2.7 Challenge Problems | |

#### Part: Core topics

### R3. Arrangements (Core)

Arrangements with repeats, restrictions, circles and derangements, and fixing overcounts.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R3.2 Arranging letters with repeats | Core | `multiset-permutations` | 12 |
| R3.3 Gaps, blocks and non-adjacent choices | Core | `gap-method`, `counting-blocks`, `non-adjacent-selection` | 8 |
| R3.4 Circles and derangements | Core II | `circular-permutations`, `derangements` | 3 |
| R3.5 Inclusion-exclusion and overcounting | Core | `inclusion-exclusion`, `pie`, `uniform-overcount`, `double-counting` | 32 |
| R3.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R3.7 Review Problems and R3.8 Challenge Problems | |

### R4. Distributions and binomial coefficients (Core)

Putting objects into boxes, Pascal's triangle and the binomial theorem, and counting one set by matching it with another.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R4.2 Stars and bars | Core | `stars-and-bars`, `balls-boxes-table`, `partitions` | 13 |
| R4.3 Pascal's triangle | Core II | `pascals-identity`, `binomial-row-sums`, `hockey-stick` | 6 |
| R4.4 The binomial theorem | Core | `binomial-theorem` | 9 |
| R4.5 Bijections | Core II | `bijection-method` | 6 |
| R4.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R4.7 Review Problems and R4.8 Challenge Problems | |

### R5. Recursion, paths and processes (Core)

Counting by building from smaller cases, lattice paths, and processes run backward or simulated.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R5.2 Recursive counting and tilings | Core | `recursive-counting`, *(pattern)* `tiling-a-board` | 6 |
| R5.3 Grid paths and dynamic programming | Core | `grid-paths`, `grid-path-fill` | 5 |
| R5.4 Working backward and simulating | Core | `working-backwards`, `backward-induction`, `simulate-the-process` | 22 |
| R5.5 The reflection principle | Extension | `reflection-principle` | 1 |
| R5.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R5.7 Review Problems and R5.8 Challenge Problems | |

### R6. Probability tools (Core)

Conditional probability, repeated trials, probability as area, and linearity of expectation.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R6.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R6.2 Conditional probability | Core | `conditional-probability`, `hypergeometric` | 12 |
| R6.3 Repeated trials | Core | `binomial-probability` | 9 |
| R6.4 Probability as length and area | Core | `geometric-probability` | 31 |
| R6.5 Linearity of expectation | Core II | `indicator-variables` | 1 |
| R6.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R6.7 Review Problems and R6.8 Challenge Problems | |

### R7. Sets, graphs and logic (Core)

Subsets, graphs, pigeonhole, colorings and logic puzzles.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R7.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R7.2 Subsets | Extension | *(pattern)* `subset-avoiding-relation`, `subset-sum-facts`, `odd-part-chains` | 2 |
| R7.3 Graphs | Core | `handshake-lemma`, `eulerian-paths`, *(pattern)* `round-robin-tournaments`, `disconnected-graph-edges` | 9 |
| R7.4 Pigeonhole and extremes | Core | `pigeonhole`, `pairing-to-bound`, `extremal-principle` | 15 |
| R7.5 Colorings and invariants | Core | `coloring-arguments`, `invariants-coloring` | 12 |
| R7.6 Logic puzzles and cases | Core | *(pattern)* `truth-tellers-logic`, *(pattern)* `magic-squares`, `proof-by-cases`, `wlog-symmetry` | 24 |
| R7.7 Proof by contrapositive | Extension | `contrapositive` | 3 |
| R7.8 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R7.9 Review Problems and R7.10 Challenge Problems | |

#### Part: Advanced topics

### R8. Advanced counting (Core II)

Upper bounds, symmetry, more binomial identities, and games.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R8.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R8.2 Upper bounds and counting up to symmetry | Core II | `stars-bars-upper-bound`, `burnsides-lemma` | 7 |
| R8.3 More binomial identities | Core II | `vandermonde`, `multinomial-theorem`, `generating-function-method` | 7 |
| R8.4 Graph coloring and games | Core II | `graph-coloring`, `strategy-stealing`, `turn-based-games`, `sprague-grundy` | 5 |
| R8.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R8.6 Review Problems and R8.7 Challenge Problems | |

### R9. Advanced probability (Core II)

Bayes' theorem, states and waiting times, and continuous probability.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R9.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R9.2 Bayes' theorem | Extension | `bayes-theorem` | 1 |
| R9.3 States and waiting times | Core | `states-recursion-prob`, `geometric-distribution` | 14 |
| R9.4 Continuous probability | Extension | `product-of-uniforms` | 1 |
| R9.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R9.6 Review Problems and R9.7 Challenge Problems | |

#### Part: Toward the AIME

### R10. From the AMC to the AIME: counting and probability (Core)

No new cards: checking cases and overcounts, small cases as a test, and harder mixed problems.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| R10.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| R10.2 Checking cases and double counting | Core | no card (prereq casework-method, organized-listing) | mixed |
| R10.3 Small cases as a test | Core | no card (prereq recursive-counting) | mixed |
| R10.4 Mixed problems across the book | Core | no card (a review lesson) | mixed |
| R10.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then R10.6 Review Problems and R10.7 Challenge Problems | |

### R11. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| R11.1 Overview | | no card | |
| R11.2 Index | | no card | |
| R11.3 Glossary | | no card | |
| R11.4 References and Credits | | no card | |

## Book: AMC Geometry

From angles, triangles and areas to circles, coordinates and solids, then trigonometry, conics and vectors, ending with mixed AIME-style problems. The book runs in four parts, Foundations, Core topics, Advanced topics and Toward the AIME, and every chapter is in the approved chapter structure (CONVENTIONS §14). It replaces the first AMC book and its share of the Bridge ("The AMC books, second plan", above).

#### Part: Foundations

### S1. Angles, triangles and area (Core)

Angles at parallel lines, what makes a triangle, its area, and Pythagoras.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S1.2 Angles and parallel lines | Core | `parallel-exterior-angles`, `parallel-by-angle-sum`, `angle-chasing`, `clock-angle`, `trapezoid-consecutive-angles` | 12 |
| S1.3 Triangles and congruence | Core | `triangle-inequality`, `triangle-type-by-sides`, `triangle-congruence` | 18 |
| S1.4 Area and perimeter | Core | `triangle-area-standard`, `area-by-pieces`, `joined-shapes-perimeter` | 25 |
| S1.5 The Pythagorean theorem | Core | `pythagorean-theorem`, `shared-leg-pythagoras`, `special-right-triangles` | 115 |
| S1.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S1.7 Review Problems and S1.8 Challenge Problems | |

### S2. Quadrilaterals, circles and coordinates: the basics (Core)

Angle sums, quadrilateral areas, the circle's measurements, and points on a grid.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S2.2 Angles in polygons | Core | `polygon-angle-sums`, *(pattern)* `equiangular-polygon` | 7 |
| S2.3 Quadrilateral areas | Core | `parallelogram-area`, `trapezoid-parallelogram-areas`, `quadrilateral-diagonal-area`, `parallelogram-vertices` | 20 |
| S2.4 Circles: circumference, area and sectors | Core | `circle-basics`, `circular-segment`, *(pattern)* `tethered-animal` | 70 |
| S2.5 Points, distances and lines | Core | `distance-midpoint`, `line-forms` | 23 |
| S2.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S2.7 Review Problems and S2.8 Challenge Problems | |

#### Part: Core topics

### S3. Similar triangles and area ratios (Core)

Similarity, parallel lines, ratios of areas, and mass points.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S3.2 Similar triangles | Core | `triangle-similarity`, `similar-figures-ratios` | 69 |
| S3.3 Parallel lines and midsegments | Core | `parallel-line-similarity`, `midsegment-theorem`, `intercept-theorem`, *(pattern)* `nested-similar` | 10 |
| S3.4 Ratios of areas | Core | `same-base-area-ratio`, `shared-angle-area-ratio`, `cevian-area-ratio` | 11 |
| S3.5 Angle bisectors, medians and mass points | Core | `angle-bisector-theorem`, `centroid-division`, `mass-points` | 20 |
| S3.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S3.7 Review Problems and S3.8 Challenge Problems | |

### S4. Right, equilateral and general triangles (Core)

Constructions in right triangles, equilateral triangles, Heron's formula and the law of cosines.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S4.2 More right-triangle facts | Core | `15-75-90-triangle`, `median-to-hypotenuse`, `right-triangle-inradius` | 8 |
| S4.3 Constructions in right triangles | Core | `altitude-hypotenuse`, *(pattern)* `right-triangle-altitude`, `extend-sides-to-meet`, `median-doubling` | 14 |
| S4.4 Equilateral triangles and inscribed squares | Core | `equilateral-triangle-facts`, *(pattern)* `point-in-equilateral`, `inscribed-square` | 34 |
| S4.5 Heron's formula and the inradius | Core | `herons-formula`, `triangle-13-14-15`, `inradius-area`, `max-rectangle-in-triangle` | 12 |
| S4.6 The law of cosines and the sine area formula | Core | `law-of-cosines`, `law-cosines-60-120`, `law-of-cosines-special-triangles`, `trig-area` | 46 |
| S4.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S4.8 Review Problems and S4.9 Challenge Problems | |

### S5. Circles (Core)

Chords, inscribed angles, tangents, power of a point and circles that touch.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S5.2 Chords and arcs | Core | `chord-length`, `equal-chords-arcs` | 25 |
| S5.3 Inscribed angles and cyclic quadrilaterals | Core | `inscribed-angle-theorem`, `thales-theorem`, `cyclic-opposite-angles`, `cyclic-equal-angles`, *(pattern)* `cyclic-quadrilateral` | 30 |
| S5.4 Tangents and angles outside the circle | Core | `tangent-facts`, `two-tangents-angle`, `angle-chord-secant`, `tangent-chord-angle` | 26 |
| S5.5 Power of a point | Core | `power-of-a-point`, `common-chord-length`, `radical-axis` | 9 |
| S5.6 Incircles and touching circles | Core | `incircle-tangent-lengths`, `tangent-circles`, `triangle-of-centers`, *(pattern)* `tangent-circle-packing`, *(pattern)* `circle-in-angle`, *(pattern)* `rolling-without-slipping`, `triangle-center-angles` | 41 |
| S5.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S5.8 Review Problems and S5.9 Challenge Problems | |

### S6. Polygons and counting in figures (Core)

Regular polygons, trapezoids, and counting the shapes in a figure.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S6.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S6.2 Regular polygons | Core | `regular-polygon-area`, `regular-hexagon-area`, `regular-octagon`, `regular-dodecagon`, `golden-ratio-pentagon` | 28 |
| S6.3 Trapezoids | Core II | `trapezoid-special-segments`, *(pattern)* `isosceles-trapezoid` | 5 |
| S6.4 Counting in figures | Core | `plane-regions`, `handshakes-diagonals`, *(pattern)* `counting-shapes`, *(pattern)* `zonogon-minkowski`, `rectangles-in-grid` | 13 |
| S6.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S6.6 Review Problems and S6.7 Challenge Problems | |

### S7. Coordinates and transformations (Core)

Lines, circles and areas in coordinates, and reflections and rotations.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S7.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S7.2 Lines and distances | Core | `section-formula`, `angle-between-lines`, `parallel-lines-distance`, `point-line-distance` | 16 |
| S7.3 Circles and loci | Core | `circle-equation`, `tangent-lines-from-point`, `angle-bisectors-of-lines`, `perpendicular-bisector-locus`, `bisector-closer-region` | 17 |
| S7.4 Areas and lattice points | Core | `shoelace-formula`, `picks-theorem`, `coordinate-bash` | 43 |
| S7.5 Reflections and rotations | Core | `reflection-coordinates`, `rotation-90`, `composing-transformations`, `reflect-across-the-line`, *(pattern)* `folded-paper` | 27 |
| S7.6 Symmetry and fitting copies | Core | `figure-symmetries`, `fit-copies` | 8 |
| S7.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S7.8 Review Problems and S7.9 Challenge Problems | |

### S8. Solids (Core)

Volumes and surfaces, cubes, polyhedra, and unfolding or slicing a solid.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S8.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S8.2 Volume and surface area | Core | `prism-pyramid-volumes`, `cone-formulas`, `sphere-formulas`, `cavalieris-principle` | 32 |
| S8.3 Cubes | Core | `cube`, `space-diagonal`, *(pattern)* `painted-cubes`, `cube-stack-views`, `cube-nets`, `scale-one-level` | 19 |
| S8.4 Polyhedra | Core II | `regular-octahedron`, `dodecahedron-icosahedron`, `eulers-polyhedron-formula` | 5 |
| S8.5 Unfolding and cross sections | Core | `unfold-the-surface`, `cross-section-method` | 8 |
| S8.6 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S8.7 Review Problems and S8.8 Challenge Problems | |

#### Part: Advanced topics

### S9. Advanced triangles and circles (Core)

The law of sines, cevians, cyclic and tangential quadrilaterals, and circles that touch.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S9.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S9.2 The law of sines and trigonometry in triangles | Core | `law-of-sines`, `circumradius-area`, `projection-formula`, `pythagorean-identities`, `common-angle-values`, `reduction-identities` | 20 |
| S9.3 Cevians | Core II | `stewarts-theorem`, `angle-bisector-length`, `apollonius-theorem`, `cevas-theorem`, `medial-triangle`, `vivianis-theorem`, `area-method` | 4 |
| S9.4 Cyclic and tangential quadrilaterals | Core | `ptolemys-theorem`, `brahmaguptas-formula`, `pitots-theorem`, `perp-to-angle-bisector` | 10 |
| S9.5 Circles that touch | Core | `common-tangent-lengths`, *(pattern)* `tangency-condition`, `descartes-circle-theorem`, `homothety-monge` | 8 |
| S9.6 The orthocenter, the excircles and the Euler line | Extension | `orthocenter-properties`, `exradii`, `orthic-triangle`, `euler-distance-theorem` | 4 |
| S9.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S9.8 Review Problems and S9.9 Challenge Problems | |

### S10. Analytic geometry (Core II)

Using distance, direction, and area to choose coordinates, transformations, and constructions.

| Lesson | Importance | Cards | Contest problems |
|---|---|---|---|
| S10.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | 3 |
| S10.2 Conic sections | Core | `conic-sections`, `parabola-focus-directrix`, `ellipse-properties`, `hyperbola-properties`, `conic-tangent-lines`, `eccentricity`, `parabolic-segment-area` | 8 |
| S10.3 Polar coordinates, tangency and determinants | Core II | `polar-coordinates`, `tangency-equation`, `determinant-geometric`, `lattice-points-gcd` | 6 |
| S10.4 Vectors and transformations | Core | `vector-dot-product`, `vector-projection`, `reflection-composition`, `rotation-reflection-matrices`, `rotation-trick`, `rotation-center`, `linear-change-of-variables` | 12 |
| S10.5 Theorems about quadrilaterals and hexagons | Core II | `british-flag-theorem`, `varignons-theorem`, `equiangular-hexagon-area` | 7 |
| S10.6 Regions and neighborhoods | Extension | `steiner-neighborhood`, `isoperimetric-facts` | 7 |
| S10.7 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S10.8 Review Problems and S10.9 Challenge Problems | |

### S11. Space (Core)

Tetrahedra, frusta, and coordinates in three dimensions.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S11.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S11.2 Tetrahedra and frusta | Core II | `frustum-volume`, `regular-tetrahedron`, `isosceles-tetrahedron` | 5 |
| S11.3 Coordinates and planes in space | Core | `plane-cross-section`, `distance-3d`, `point-plane-distance` | 13 |
| S11.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S11.5 Review Problems and S11.6 Challenge Problems | |

#### Part: Toward the AIME

### S12. From the AMC to the AIME: geometry (Core)

Signed lengths, degenerate figures, choosing between coordinates and a synthetic route, and harder mixed problems.

| Lesson | Importance | Cards | AMC problems |
|---|---|---|---|
| S12.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| S12.2 Signed lengths and degenerate figures | Core | `directed-lengths` | 0 |
| S12.3 Coordinates or a synthetic route | Core | no card (prereq coordinate-bash, triangle-similarity) | mixed |
| S12.4 Mixed problems across the book | Core | no card (a review lesson) | mixed |
| S12.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then S12.6 Review Problems and S12.7 Challenge Problems | |

### S13. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| S13.1 Overview | | no card | |
| S13.2 Index | | no card | |
| S13.3 Glossary | | no card | |
| S13.4 References and Credits | | no card | |

## Book: AIME Algebra

Nine chapters. The first draft named symmetric expressions, recurrences, root transformations, complex numbers and inequalities. The proposal adds equation solving, functions, logs, trig algebra, and a capstone for combining tools.

#### Part: Foundations

### A1. Equations, substitutions and systems (Core)

| Lesson | Cards |
|---|---|
| A1.1 Introduction | no card (the chapter's opening page: symmetric systems, radicals and the domain, substitutions, cyclic systems, integer solutions, with comprehension problems) |
| A1.2 Symmetric systems: $x + y$ and $xy$ (Core) | `symmetric-polynomial-strategies` |
| A1.3 Nested radicals, rational equations, keeping the domain (Core) | `denesting-radicals`, prereq `transforming-equations` |
| A1.4 Substitution patterns: $t = x + \frac1x$, quadratic forms, completing the square (Core) | `palindromic-polynomials`, `reciprocal-power-sums`, `completing-the-square` |
| A1.5 Cyclic systems and equations with several cases (Core II) | `subtract-and-factor`, prereq `add-all-equations` |
| A1.6 Building and checking integer or positive solutions (Core) | `forced-difference-of-squares`, *(pattern)* `quadratic-perfect-square`, prereq `sfft` |
| A1.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A1.8 Review Problems and A1.9 Challenge Problems |

### A2. Polynomials and root expressions (Core)

| Lesson | Cards |
|---|---|
| A2.1 Introduction | no card (the chapter's opening page: the factor and remainder theorems, Vieta and Newton's sums, conjugate roots, root transformations, interpolation, with comprehension problems) |
| A2.2 The factor and remainder theorems, and division, in contest settings (Core) | `polynomial-crt`, prereq `factor-remainder-theorem` |
| A2.3 Vieta; sums of powers of roots (Newton's sums) (Core) | `newtons-sums`, `products-over-roots` |
| A2.4 Symmetric polynomials and root constraints (Core) | `fundamental-theorem-symmetric`, `conjugate-root-theorems`, `descartes-rule-signs` |
| A2.5 Root transformations: reciprocal and shifted polynomials (Core) | `root-transformations` |
| A2.6 Interpolation and reading off coefficients (Core II) | `lagrange-interpolation-formula`, `lagrange-interpolation`, `coefficient-extraction`, `comparing-coefficients` |
| A2.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A2.8 Review Problems and A2.9 Challenge Problems |

#### Part: Core topics

### A3. Sequences, recurrences and sums (Core)

| Lesson | Cards |
|---|---|
| A3.1 Introduction | no card (the chapter's opening page: linear recurrences, telescoping, finite differences, periodic sequences, closed forms, with comprehension problems) |
| A3.2 Linear recurrences and their starting values (Core) | `linear-recurrence`, `binets-formula` |
| A3.3 Telescoping sums and products; partial fractions (Core) | `telescoping`, `partial-fractions`, `factorial-telescoping`, `alternating-sum-grouping` |
| A3.4 Finite differences, double sums, from a pattern to a formula (Core II) | `finite-differences`, `double-summation` |
| A3.5 Iteration and periodic sequences (Core) | *(pattern)* `infinite-nest`, prereq *(pattern)* `periodic-sequences` |
| A3.6 A closed form only when it helps (Core II) | `arithmetico-geometric`, `largest-term-ratio` |
| A3.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A3.8 Review Problems and A3.9 Challenge Problems |

### A4. Functions, logs and exponentials (Core)

| Lesson | Cards |
|---|---|
| A4.1 Introduction | no card (the chapter's opening page: composition, inverses and symmetry, floors and absolute values, logarithms, functional equations, graphs, with comprehension problems) |
| A4.2 Composition, inverses, symmetry of a function (Core) | `inverse-function-properties`, `odd-even-functions`, `function-symmetry-equation`, `fx-pairing` |
| A4.3 Piecewise and absolute-value functions, floors and ceilings (Core) | `floor-basics`, `name-the-floor`, `group-equal-floors`, *(pattern)* `floor-equation`, *(pattern)* `floor-sum-range`, `abs-value-graphing` |
| A4.4 Exponential equations; logarithm laws and domains (Core) | `log-rules`, `change-of-base`, `exponent-laws`, `take-logs-linearize`, `log-substitution`, *(pattern)* `log-system` |
| A4.5 Functional identities of contest length (Core II) | `functional-substitution`, *(pattern)* `defined-operation` |
| A4.6 Graphs, monotonicity, and the number of solutions (Core) | `piecewise-graph-counting`, *(pattern)* `reading-graphs` |
| A4.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A4.8 Review Problems and A4.9 Challenge Problems |

### A5. Inequalities and bounds (Core)

| Lesson | Cards |
|---|---|
| A5.1 Introduction | no card (the chapter's opening page: the inequality of the means, Cauchy-Schwarz, squares, rearrangement, the domain and the equality case, with comprehension problems) |
| A5.2 AM-GM and its equality case (Core) | `am-gm`, `max-product-fixed-sum`, `mean-chain` |
| A5.3 Cauchy-Schwarz and elementary quadratic forms (Core II) | `cauchy-schwarz`, `quadratic-forms` |
| A5.4 Squares, rearrangement, elementary estimates (Core) | `rearrangement`, `sos-identity`, `abs-triangle-inequality` |
| A5.5 Maximum and minimum with domain and discrete constraints (Core) | `median-minimizes-abs`, `slope-to-a-point`, `placing-digits-extremes`, `derivative-extremum`, prereq `vertex-form` |
| A5.6 When a bound is sharp enough (Core II) | `power-mean-inequality`, `jensens-inequality`, `bernoulli-inequality`, `weighted-am-gm` |
| A5.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A5.8 Review Problems and A5.9 Challenge Problems |

#### Part: Advanced topics

### A6. Complex numbers and roots of unity (Core II)

| Lesson | Cards |
|---|---|
| A6.1 Introduction | no card (the chapter's opening page: complex arithmetic, the polar form and De Moivre, rotations, roots of unity, polynomial roots, with comprehension problems) |
| A6.2 Complex arithmetic, conjugates, modulus, argument (Core) | `complex-basics`, `conjugate-both-sides`, *(pattern)* `complex-modulus-argument` |
| A6.3 The plane: rotations and loci (Core II) | `eulers-formula`, `polar-form`, `de-moivre` |
| A6.4 Roots of unity and finite geometric sums (Core II) | `roots-of-unity`, `roots-of-unity-filter`, `trig-series-complex` |
| A6.5 Polynomial roots with complex numbers (Core II) | `fundamental-theorem-algebra`, `roots-unity-distance-product` |
| A6.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A6.7 Review Problems and A6.8 Challenge Problems |

### A7. Trigonometric algebra (Core II; links to G3)

| Lesson | Cards |
|---|---|
| A7.1 Introduction | no card (the chapter's opening page: the unit circle, addition and double angle formulas, trigonometric equations, inverse functions, substitutions and telescoping, with comprehension problems) |
| A7.2 The unit circle and angle relations (Core) | `pythagorean-identities`, `common-angle-values`, `special-trig-values`, `reduction-identities` |
| A7.3 Addition, double angle and other standard transformations (Core) | `angle-addition`, `double-angle`, `half-angle`, `triple-angle`, `product-sum`, `harmonic-addition` |
| A7.4 Trig equations with a bounded solution set (Core II) | `inverse-trig-identities` (a possible gap: no card gives the full solution set of $\sin\theta = \sin\alpha$; see "Coverage") |
| A7.5 Between algebra and trig: substitutions, telescoping trig sums (Core II) | `trig-substitution`, `arctan-telescoping`, `sin-cos-ap-sum`, `cot-tan-telescoping`, `trig-telescoping-product` |
| A7.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A7.7 Review Problems and A7.8 Challenge Problems |

### A8. Algebraic structure and synthesis (Core II; a capstone)

| Lesson | Cards |
|---|---|
| A8.1 Introduction | no card (the chapter's opening page: symmetry and its identities, factoring identities for integers, parameters and the location of roots, mixed problems, with comprehension problems) |
| A8.2 Symmetry, cyclic expressions, clever rearrangements (Core II) | `wlog-symmetry`, `sum-zero-identities`, `cubes-minus-3abc`, `antisymmetric-factorization`, `pairwise-sum-product` |
| A8.3 Integer and parity restrictions inside algebraic equations (Core II) | `an-minus-bn`, `sophie-germain`, `brahmagupta-fibonacci` |
| A8.4 Parameters, and telling possible roots apart (Core II) | prereq `quadratic-root-location`, prereq `comparing-coefficients` |
| A8.5 Mixed problems that need two or more earlier topics (Core II) | no new card (a review lesson) |
| A8.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A8.7 Review Problems and A8.8 Challenge Problems |

#### Part: Beyond the AIME

### A9. Algebra extensions (Extension)

| Lesson | Cards |
|---|---|
| A9.1 Introduction | no card (the chapter's opening page: higher power sums, functional equations, matrices and determinants, inequalities and trigonometric sums, with comprehension problems) |
| A9.2 More interpolation and finite differences (Extension) | `higher-power-sums`, `integer-valued-polynomials`, `generalized-binomial-series` |
| A9.3 Nonstandard functional equations (Extension) | `cauchy-functional-equations`, `injectivity-surjectivity` |
| A9.4 Higher-order recurrences, matrices and determinants (Extension) | `matrix-multiplication`, `matrix-power-diagonalizing`, `determinant-basics`, `cramers-rule`, `matrix-inverse`, `chebyshev-polynomials` |
| A9.5 Inequalities and substitutions beyond routine AIME (Extension) | `nesbitt-inequality`, `tangent-line-trick`, `normalization`, `weierstrass-substitution`, `even-power-sin-cos-sums`, `evenly-spaced-angle-products` |
| A9.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then A9.7 Review Problems and A9.8 Challenge Problems |

---

### A10. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| A10.1 Overview | | no card | |
| A10.2 Index | | no card | |
| A10.3 Glossary | | no card | |
| A10.4 References and Credits | | no card | |

## Book: AIME Number Theory

Eight chapters. The changes from the first draft are three:
- Full CRT is taught in N2, before the exponent cycles of N3.
- Valuations come before the rarer lifting techniques.
- Hensel lifting, Lucas and higher residue theory are Extension material until a coverage audit shows they are needed more widely.

#### Part: Foundations

### N1. Prime factorization and divisors (Core)

| Lesson | Cards |
|---|---|
| N1.1 Introduction | no card (the chapter's opening page: prime factorizations, divisors as exponent choices, gcd and lcm, counting multiples, with comprehension problems) |
| N1.2 Prime exponent bookkeeping; gcd and lcm (Core) | `exponent-tracking`, `gcd-lcm-product`, `lcm-common-multiples`, `gcd-substitution` |
| N1.3 The number, sum and product of divisors (Core) | `sum-of-divisors`, `product-of-divisors`, `multiplicative-functions`, prereq `number-of-divisors` |
| N1.4 Divisors with square, parity or residue conditions (Core) | `perfect-square-divisors`, `largest-odd-divisor-sum`, `sigma-parity` |
| N1.5 Factor pairs, and counting pairs by lcm and gcd (Core) | `lcm-pair-counting`, prereq `factor-pair-counting` |
| N1.6 Prime exponents with counting (Core) | `floor-multiples`, `coprime-residue-sum`, `consecutive-coprime` |
| N1.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N1.8 Review Problems and N1.9 Challenge Problems |

### N2. Linear congruences and CRT (Core)

**Goal:** solve any linear congruence, or show it has no solution, and join congruences with the Chinese Remainder Theorem. N3 builds on it.

| Lesson | Cards |
|---|---|
| N2.1 Introduction | no card (the chapter's opening page: congruences, inverses, linear congruences, Bézout, the Chinese Remainder Theorem, with comprehension problems) |
| N2.2 Congruence rules, inverses, and when you may cancel (Core) | `modular-inverse`, `euclids-lemma`, prereq `modular-basics` |
| N2.3 Linear congruences, and when they have solutions (Core) | `subtract-equal-remainders`, `reduce-divisibility-constant`, *(pattern)* `poly-divisible-linear` |
| N2.4 The extended Euclidean algorithm and Bézout (Core) | `extended-euclidean-algorithm`, `bezouts-identity` |
| N2.5 The Chinese Remainder Theorem, for coprime moduli (Core) | `crt` |
| N2.6 Compatible congruences with moduli that share factors; counting solutions (Core II) | `crt-solution-counting` |
| N2.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N2.8 Review Problems and N2.9 Challenge Problems |

**Opening questions and checks (computed):**
- **N2.2:** solve $7x \equiv 3 \pmod{10}$. The inverse of $7$ is $3$, so $x \equiv 9$. Check: the inverse of $13$ modulo $22$ is $17$.
- **N2.3:** $6x \equiv 4 \pmod{10}$ has the solutions $x \equiv 4, 9$ (divide by $\gcd(6, 10) = 2$ to get $3x \equiv 2 \pmod 5$). Check: $6x \equiv 3 \pmod{10}$ has none, since $2 \nmid 3$.
- **N2.4:** $21x + 15y = 3$ has the solution $(x, y) = (-2, 3)$, and no combination of $21$ and $15$ makes $1$.
- **N2.5:** find $x \equiv 1 \pmod 4$, $x \equiv 4 \pmod{25}$. Answer: $x = 29$. This example comes back in N3.6. Check: $x \equiv 4 \pmod 9$ and $x \equiv 5 \pmod{11}$ give $x = 49$.
- **N2.6:** $x^2 \equiv 1 \pmod{1000}$ has $8$ solutions modulo $1000$: $4$ modulo $8$ times $2$ modulo $125$.

**Problems (all read 2026-10-31; each route uses its lesson's idea):**

| Lesson | Problems |
|---|---|
| N2.2 | 2025 AMC 12B #5 ($13^{-1} \equiv 17 \pmod{22}$); 2025 AMC 10B #23, twin 2025 AMC 12B #19 ($9$ invertible modulo $14$); 2012 AIME I #15 (a multiplier permutes the seats exactly when it is invertible; challenging) |
| N2.3 | 2017 AIME I #2 (equal remainders: the modulus divides the differences); 2014 AMC 12B #7 (reduce the divisibility to $k + 1 \mid 30$) |
| N2.4 | 2006 AMC 10A #22, twin 2006 AMC 12A #14 ($\gcd(300, 210) = 30$ and a Bézout pair); 2000 AMC 12 #16 (the solutions of $4r - 3c = 1$ inside the grid) |
| N2.5 | 1993 AIME #6 (three conditions joined into $n \equiv 495 \pmod{990}$); 2014 AIME I #8 ($N(N - 1)$ splits $16$ and $625$ between consecutive integers) |
| N2.6 | 2012 AIME I #10 (two square roots modulo $125$, combined with modulo $8$); 2012 AIME II #12 (CRT makes every residue triple one residue modulo $1001$); 2011 AIME II #14 (bijections modulo $2$, $3$, $5$, joined by CRT) |

**N2 review (10 problems, filled 2026-10-31; written in `js/data/learn/aime-number-theory/n2.js`):** 2004 AMC 10B #21 (common terms of two progressions: one residue modulo $21$); 2017 AMC 10B #23, twin 2017 AMC 12B #19 ($45 = 5 \cdot 9$, the digit sum modulo $9$, joined); 2020 AMC 10A #24 (conditions modulo $21$ and $60$ joined); 2023 AIME I #7 (remainders that must agree modulo common factors); 1993 AIME #9 (triangular positions agreeing modulo $2000$, split by CRT); and the five below.
- 2013 AIME I #11 (read: linear congruences in $k$ modulo $9$, $11$, $13$, then CRT);
- 2017 AIME I #9 (read: $100 \equiv 1 \pmod{99}$, then CRT modulo $9$ and $11$);
- 2026 AIME I #8 (read: CRT turns $\equiv 5 \pmod{12}$ into conditions mod $3$ and $4$ on divisor exponents; assumes `number-of-divisors`);
- 2001 AIME I #11 (read: two numberings of a grid, solved through integrality modulo $31$);
- 2026 AIME II #5 (read: it ends in the linear Diophantine equation $3r - 5b = 2$; a challenge, assuming `hypergeometric` from C6.4).

#### Part: Core topics

### N3. Cycles, exponentiation and order (Core): the pilot

**Goal:** choose well among a direct cycle, Fermat's Little Theorem, the multiplicative order, Euler's theorem, and splitting the modulus with CRT.

**What it assumes:** N2 (`crt`, `modular-inverse`), and `gcd-lcm-product` for the lcm of two periods.

**Changes from the first draft (the proposal's repairs):**
- CRT is now taught in N2, and Euler's theorem gets a lesson of its own.
- N3.2 separates eventual periodicity from a cycle that starts at the first power.
- Problems that need later topics (lifting, digits, recurrences) moved to later chapters.
- The comparison lesson became a worked comparison with mixed problems.

**2018 AIME I #11:** the proposal flagged its annotation for a recheck. The reading is right: the order of $3$ is $5$ modulo $121$ and $39$ modulo $169$ (computed). The wording is now explicit about which number is the base.

#### N3.1 Introduction

No card: the chapter's opening page (cycles of powers, Fermat, the order, Euler, splitting the modulus), with comprehension problems.

#### N3.2 Powers modulo $n$: direct cycles and eventual periodicity (Core)

- **Opening question:** what is the units digit of $7^{202}$? The powers of $7$ mod $10$ run $7, 9, 3, 1$ and then repeat, and $202 = 4\cdot50 + 2$, so the digit is $9$.
- **Teach:** there are only finitely many residues, so the powers must repeat. When the base is coprime to the modulus, the cycle starts at the first power. When it is not, the powers settle into a cycle only after a few steps: $2^n \bmod 12$ runs $2, 4, 8, 4, 8, \ldots$ (eventual period $2$).
- **Cards:** `cycle-hunting` (Finding the Period, first met in M4.3), and `last-digit-patterns` as a link.
- **Clue:** a huge exponent and a small modulus.
- **Checks:**
  - the units digit of $7^{203}$ is $3$;
  - $2^n \bmod 7$ runs $2, 4, 1$, so $2^{100} \equiv 2 \pmod 7$;
  - $2^{10} \bmod 12$ is $4$ (non-coprime: the cycle $4, 8$ starts at $n = 2$).
- **Problems:**
  - 2003 AMC 10A #16 (read: the units digits of $3^n$ run $3, 9, 7, 1$; choice C);
  - 2023 AMC 10B #8 (read: two last-digit cycles of period $4$);
  - 2017 AIME I #3 (read: the units digits of triangular numbers repeat with period $20$);
  - 2025 AMC 12B #9 (read: $6^n \bmod 100$ repeats every $5$ only from $6^2$ on, eventual periodicity with a base not coprime to $100$; challenging).

#### N3.3 Fermat's Little Theorem: prime modulus and coprimality (Core)

- **Opening question:** what is $2^{1000} \bmod 13$? Fermat gives $2^{12} \equiv 1$, $1000 = 12 \cdot 83 + 4$, and $2^4 = 16 \equiv 3$.
- **Teach:** a prime modulus guarantees a period of $p - 1$, but only for a base coprime to $p$. Show a misuse: $13^{1000} \bmod 13$ is $0$, not $1$.
- **Cards:** `fermats-little-theorem`.
- **Checks:**
  - $5^{1000} \equiv 1 \pmod{13}$, since $5^4 \equiv 1$ and $4 \mid 1000$;
  - say why Fermat does not apply to $26^{100} \bmod 13$.
- **Problems:**
  - 2017 AMC 10B #14 (read: $N^{16} \equiv 1 \pmod 5$ unless $5 \mid N$; choice D);
  - 1989 AIME #9 (read: $n^5 \equiv n \pmod 5$, with CRT from N2 and a size bound);
  - 2002 AIME I #7 (read: $10^6 \equiv 1 \pmod 7$; it also needs the generalized binomial expansion that its statement gives, so it is marked a challenge).

#### N3.4 Multiplicative order and the divisibility of periods (Core II)

- **Opening question:** what is $3^{202} \bmod 13$? Fermat promises period $12$, but $3^3 = 27 \equiv 1$, so the period is $3$, and $202 = 3 \cdot 67 + 1$ gives $3$.
- **Teach:** the smallest period is the order, and it divides every exponent that gives $1$, including $p - 1$. So only the divisors of $p - 1$ need checking.
- **Cards:** `multiplicative-order`.
- **Checks:**
  - the order of $3$ mod $13$ is $3$, and the order of $2$ mod $13$ is $12$;
  - the order of $10$ mod $101$ is $4$, since $10^2 \equiv -1$.
- **Problems:**
  - 2018 AMC 10B #13 (read: the order of $10$ mod $101$; choice C, $505$);
  - 2019 AIME I #14 (read: an order of exactly $16$ forces $p \equiv 1 \pmod{16}$; answer $97$).
- **Moved:** 2016 AMC 12B #22 goes to N6.5, where repeating decimals are taught.

#### N3.5 Euler's theorem and the totient function (Core)

- **Opening question:** what is $3^{2026} \bmod 100$? $\varphi(100) = 40$ gives $3^{40} \equiv 1$. The order is in fact $20$, and $2026 \equiv 6 \pmod{20}$, so $3^6 = 729$ gives $29$.
- **Teach:** Euler's theorem extends Fermat to any modulus coprime to the base. Compute $\varphi$ from the factorization. Euler's period is guaranteed, like Fermat's, but it need not be the smallest (link to N3.4).
- **Cards:** `eulers-theorem`, `eulers-totient`, `carmichael-function` (a link, for the smallest universal period).
- **Checks:**
  - $\varphi(100) = 40$;
  - $\varphi(1000) = 400$;
  - $7^{2026} \bmod 100$ is $49$ (the order of $7$ is $4$).
- **Problems:**
  - 2024 AMC 10B #18, with its twin 2024 AMC 12B #14 (read: $\varphi(125) = 100$ gives remainder $1$, and multiples of $5$ give $0$; choice B).

#### N3.6 Orders with CRT; bases not coprime to the modulus (Core II)

- **Opening question:** what is $2^{2026} \bmod 100$? Euler does not apply, because $2$ shares a factor with $100$. Split the modulus:
  - $2^{2026} \equiv 0 \pmod 4$;
  - the order of $2$ mod $25$ is $20$, so $2^{2026} \equiv 2^6 \equiv 14 \pmod{25}$;
  - CRT gives $64$.
- **Teach:** a worked comparison of the cues:

  | Cue | Route |
  |---|---|
  | a small modulus | list the powers |
  | a prime modulus | Fermat |
  | a power that returns to $1$ early | the order |
  | a composite modulus coprime to the base | Euler |
  | a factorable modulus, or a base sharing a factor with it | split with CRT, then join |

  Then mixed problems.
- **Cards:** no new card; links to all of the above and to `crt`.
- **Checks:**
  - solve $3^{2026}$ modulo $4$ and modulo $25$ separately ($1$ and $4$), and join them to get $29$;
  - for three short prompts, name the route before computing.
- **Problems:**
  - 2011 AIME I #11 (read: the order of $2$ mod $125$ is $100$, joined by CRT with mod $8$; answer $7$);
  - 2018 AIME I #11 (read: the order of $3$ is $5$ mod $121$ and $39$ mod $169$, joined by lcm; answer $195$).

#### N3.7 Summary

No card: the chapter's ideas, then Problem Solving Strategies; then N3.8 Review Problems and N3.9 Challenge Problems.

#### N3 chapter review (8 problems; every one read)

| Problem | What it needs |
|---|---|
| 2008 AMC 10A #24, twin 2008 AMC 12A #15 | the last digits of $2^n$ and of squares; the exponent is itself a large number |
| 2001 AIME II #10 | the order of $10$ modulo $1001$ is $6$ |
| 2004 AIME II #10 | powers of $2$ cycle modulo $9$ with period $6$, then a count |
| 2021 AIME II #13 | $1000 = 8 \cdot 125$, and the order of $2$ mod $125$ |
| 2021 AIME I #14 | Fermat, and a primitive root; $n = \operatorname{lcm}(42, 43, 46, 47)$ (a challenge: `primitive-roots` is N8, linked) |
| 2016 AMC 12B #25 | the order of $2$ mod $19$ is $18$ (a challenge, assuming `linear-recurrence` from A3.2) |
| 2015 AMC 12A #22 | a recursion whose terms repeat modulo $2$ and modulo $3$, joined by CRT (a challenge, assuming `recursive-counting` from C5.2) |
| 2025 AIME II #13 | $2^{2^k}$ modulo $1000$ through Euler and CRT, after a rational recursion (challenging) |

**Moved out of N3:**
- 2020 AIME I #12 needs LTE, so it goes to N4.5.
- 2024 AIME I #13 needs Hensel lifting, so it goes to N8.3.
- 2023 AIME II #15 needs inverses and binary expansions, so it goes to the N6 review.

**Pilot status (2026-10-31):** N2 and N3 are written in full (`js/data/learn/aime-number-theory/n2.js`, `n3.js`).

### N4. Valuations and factorial divisibility (Core II)

| Lesson | Cards |
|---|---|
| N4.1 Introduction | no card (the chapter's opening page: valuations, Legendre's formula, primes in binomial coefficients, Lifting the Exponent, with comprehension problems) |
| N4.2 $v_p(n)$, the exponent of a prime in an integer (Core) | `p-adic-valuation` |
| N4.3 Legendre's formula, trailing zeros, factoring out factorials (Core) | `legendres-formula`, `trailing-zeros`, `factor-out-factorial`, `consecutive-product-factorial` |
| N4.4 When a prime divides a binomial coefficient (Core II) | `prime-divides-binomial` |
| N4.5 Lifting the Exponent: the common cases and their hypotheses (Core II) | `lte-lemma`, `lte` (problem: 2020 AIME I #12, moved here from N3; read) |
| N4.6 Valuations with bounds on integer solutions (Core II) | `gcd-power-minus-one`, `power-minus-self` |
| N4.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N4.8 Review Problems and N4.9 Challenge Problems |

### N5. Diophantine equations and constraints (Core)

| Lesson | Cards |
|---|---|
| N5.1 Introduction | no card (the chapter's opening page: linear equations and the Frobenius number, factoring, modular obstructions, Pythagorean triples, bounding, with comprehension problems) |
| N5.2 Linear integer equations: gcd conditions, parametrizing, Frobenius (Core) | `chicken-mcnugget`, *(pattern)* `coins-and-prices` |
| N5.3 Factoring, and differences of squares (Core) | `difference-of-squares-rep`, prereq `sfft`, prereq `forced-difference-of-squares` |
| N5.4 Parity, modular obstructions, inequalities (Core) | `choose-modulus`, `primes-6k`, prereq `only-even-prime` |
| N5.5 Pythagorean triples and integer triangles (Core) | `pythagorean-triples`, `integer-triangles-perimeter`, `sum-of-two-squares`, `lattice-points-circle` |
| N5.6 Bounds, monotonicity, finite searches (Core) | `bounding-diophantine`, `squeeze-between-squares` |
| N5.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N5.8 Review Problems and N5.9 Challenge Problems |

### N6. Bases, digits and decimals (Core; N6.5 comes after N3)

| Lesson | Cards |
|---|---|
| N6.1 Introduction | no card (the chapter's opening page: numerals as polynomials, digit counts, digit sums and carries, repeating decimals, palindromes and calendars, with comprehension problems) |
| N6.2 Base representation; a numeral as a polynomial (Core) | `base-conversion`, `numeral-as-polynomial` |
| N6.3 Equations in an unknown base; bounds on digits (Core) | *(pattern)* `unknown-base`, `digit-count` |
| N6.4 Last digits, digit sums, carrying (Core) | `digit-sum-carries`, *(pattern)* `digit-manipulation`, `base10-curiosities` |
| N6.5 Repeating decimals and the order of 10 (Core) | `repeating-decimals`, `terminating-decimals` (problem: 2016 AMC 12B #22, moved from N3; read) |
| N6.6 Concatenation, palindromes, digit restrictions (Core) | *(pattern)* `palindromes`, *(pattern)* `cryptarithms`, *(pattern)* `calendar-problems` |
| N6.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N6.8 Review Problems and N6.9 Challenge Problems |

#### Part: Advanced topics

### N7. Residue patterns and special constraints (Core II)

| Lesson | Cards |
|---|---|
| N7.1 Introduction | no card (the chapter's opening page: squares modulo small numbers, the freshman's dream, Wilson's theorem, restrictions on primes, periodic sequences, with comprehension problems) |
| N7.2 Quadratic residues by small-modulus tests (Core II) | `squares-mod-small`, `eulers-criterion` |
| N7.3 Squares, fourth powers and parity patterns mod $n$ (Core II) | `freshmans-dream`, prereq `last-digit-patterns` |
| N7.4 Orders, divisor conditions, restrictions on primes (Core II) | `wilsons-theorem`, prereq `multiplicative-order` |
| N7.5 Integer sequences and periodicity mod $n$ (Core) | `pisano-periods` |
| N7.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N7.7 Review Problems and N7.8 Challenge Problems |

#### Part: Beyond the AIME

### N8. Number theory extensions (Extension; never a prerequisite in the core sequence)

| Lesson | Cards |
|---|---|
| N8.1 Introduction | no card (the chapter's opening page: Lucas's theorem, Hensel lifting, primitive roots and reciprocity, Pell equations, sums of squares, Farey fractions, with comprehension problems) |
| N8.2 Lucas's theorem and binomial residues (Extension) | `lucas-theorem`, `kummers-theorem`, `pascal-parity` |
| N8.3 Hensel lifting for prime powers (Extension) | `hensel-lifting`, `lagrange-roots-mod-p` (problem: 2024 AIME I #13, moved from N3; read) |
| N8.4 Primitive roots and higher order structure (Extension) | `primitive-roots`, `quadratic-reciprocity` |
| N8.5 Diophantine methods beyond elementary AIME (Extension) | `pell-equation`, `binary-quadratic-forms`, `sum-of-three-squares`, `gaussian-integers`, `zeckendorf-theorem`, `mobius-inversion`, `bertrands-postulate`, `farey-sequences` |
| N8.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then N8.7 Review Problems and N8.8 Challenge Problems |

---

### N9. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| N9.1 Overview | | no card | |
| N9.2 Index | | no card | |
| N9.3 Glossary | | no card | |
| N9.4 References and Credits | | no card | |

## Book: AIME Geometry

Nine chapters. The proposal separates the main AIME toolkits, so a student learns them in a reliable order rather than as a grab bag of theorems.

#### Part: Foundations

### G1. Triangle ratios, similarity and area (Core)

| Lesson | Cards |
|---|---|
| G1.1 Introduction | no card (the chapter's opening page: similar triangles, area ratios, cevian lengths, mass points, right-triangle constructions, with comprehension problems) |
| G1.2 Similar triangles and ratio chasing (Core) | `parallel-line-similarity`, `midsegment-theorem`, `intercept-theorem`, *(pattern)* `nested-similar` |
| G1.3 Area ratios: same altitude, cevians (Core) | `same-base-area-ratio`, `shared-angle-area-ratio`, `cevian-area-ratio`, `area-method` |
| G1.4 Stewart's theorem, angle bisectors, medians (Core) | `stewarts-theorem`, `angle-bisector-theorem`, `angle-bisector-length`, `apollonius-theorem`, `centroid-division` |
| G1.5 Mass points as a ratio tool (Core II) | `mass-points`, `cevian-ratio-sum`, `rouths-theorem` |
| G1.6 Similarity and area in nested figures (Core) | `altitude-hypotenuse`, *(pattern)* `right-triangle-altitude`, `extend-sides-to-meet`, `median-doubling` |
| G1.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G1.8 Review Problems and G1.9 Challenge Problems |

### G2. Circles and cyclic figures (Core)

| Lesson | Cards |
|---|---|
| G2.1 Introduction | no card (the chapter's opening page: inscribed angles and cyclic quadrilaterals, the power of a point, Ptolemy, tangent lengths, touching circles, with comprehension problems) |
| G2.2 Cyclic quadrilaterals, inscribed angles, angle chasing (Core) | `angle-chasing`, `cyclic-opposite-angles`, `cyclic-equal-angles`, `concyclicity-tests`, `angle-chord-secant`, `tangent-chord-angle`, *(pattern)* `cyclic-quadrilateral` |
| G2.3 Power of a point, tangent and secant, intersecting chords (Core) | `radical-axis`, `thales-theorem`, prereq `power-of-a-point` |
| G2.4 Ptolemy and chord lengths (Core II) | `ptolemys-theorem`, `equal-chords-arcs`, `brahmaguptas-formula` |
| G2.5 Incircles, excircles, tangent lengths (Core) | `incircle-tangent-lengths`, `incircle-excircle-touch`, `inradius-area`, `exradii`, `pitots-theorem` |
| G2.6 Circles that meet or touch (Core) | `tangent-circles`, `two-tangents-angle`, *(pattern)* `rolling-without-slipping`, `common-tangent-lengths`, `triangle-of-centers`, `common-chord-length`, `descartes-circle-theorem`, *(pattern)* `tangency-condition`, *(pattern)* `tangent-circle-packing` |
| G2.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G2.8 Review Problems and G2.9 Challenge Problems |

#### Part: Core topics

### G3. Trigonometric geometry (Core)

| Lesson | Cards |
|---|---|
| G3.1 Introduction | no card (the chapter's opening page: the laws of sines and cosines, area formulas, the circumradius, triangle identities, choosing a method, with comprehension problems) |
| G3.2 Laws of sines and cosines, area formulas (Core) | `law-cosines-60-120`, `law-of-cosines-special-triangles`, `herons-formula`, `triangle-13-14-15`, prereq `law-of-cosines` |
| G3.3 The extended law of sines and the circumradius (Core) | `circumradius-area`, `trig-area-circumradius` |
| G3.4 Trig identities inside triangles (Core II) | `projection-formula`, `triangle-half-angle-identities`, `ratio-lemma`, `triangle-angle-identities` |
| G3.5 Angles and lengths from trig constraints (Core II) | `trig-bash`, `altitude-bisector-angle` |
| G3.6 When trig beats coordinates or similarity (Core II) | no new card (a comparison lesson) |
| G3.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G3.8 Review Problems and G3.9 Challenge Problems |

### G4. Coordinate and analytic geometry (Core)

| Lesson | Cards |
|---|---|
| G4.1 Introduction | no card (the chapter's opening page: choosing axes, lines and circles, areas from coordinates, conics, loci, with comprehension problems) |
| G4.2 Choosing good coordinates (Core) | `coordinate-bash` |
| G4.3 Lines, circles, intersections, distances, slopes (Core) | `angle-between-lines`, `section-formula`, `parallel-lines-distance`, `incenter-coordinates`, `tangency-equation`, `tangent-lines-from-point`, `angle-bisectors-of-lines` |
| G4.4 Areas from coordinates; determinants (Core) | `shoelace-formula`, `determinant-geometric` |
| G4.5 Parabolas and conics at the level of their equations (Core II) | `conic-sections`, `parabola-focus-directrix`, `ellipse-properties`, `hyperbola-properties`, `conic-tangent-lines`, `eccentricity` |
| G4.6 Loci and optimization in coordinates (Core II) | `perpendicular-bisector-locus`, `apollonius-circle`, `bisector-closer-region` |
| G4.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G4.8 Review Problems and G4.9 Challenge Problems |

#### Part: Advanced topics

### G5. Triangle centers and special figures (Core II)

| Lesson | Cards |
|---|---|
| G5.1 Introduction | no card (the chapter's opening page: the incenter and excenters, the Euler line and nine-point circle, the medial and orthic triangles, Ceva and Menelaus, recurring figures, with comprehension problems) |
| G5.2 The incenter, excenters, angle-bisector geometry (Core II) | `incenter-excenter-lemma`, `perp-to-angle-bisector`, `triangle-center-angles`, *(pattern)* `angle-bisector-circumcircle` |
| G5.3 Circumcenter, orthocenter, centroid (Core II) | `orthocenter-properties`, `euler-line-ratio`, `nine-point-circle`, `euler-distance-theorem` |
| G5.4 Altitudes, medians, the medial and orthic triangles (Core II) | `medial-triangle`, `orthic-triangle`, `median-triangle-area`, `vivianis-theorem` |
| G5.5 Ceva and Menelaus as working tools (Core II) | `cevas-theorem`, `menelaus-theorem`, `trig-ceva` |
| G5.6 Recognizing common triangle figures (Core) | *(pattern)* `point-in-equilateral`, *(pattern)* `circle-in-angle`, `fermat-point`, `symmedian-lemoine`, `simson-line` |
| G5.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G5.8 Review Problems and G5.9 Challenge Problems |

### G6. Transformations and vectors (Core II; links to A6)

| Lesson | Cards |
|---|---|
| G6.1 Introduction | no card (the chapter's opening page: reflections, rotations and translations, complex numbers and coordinates, vectors, shortest paths, homothety and folding, with comprehension problems) |
| G6.2 Reflections, rotations, translations (Core) | `reflection-coordinates`, `reflection-composition`, `rotation-90`, `rotation-reflection-matrices`, `composing-transformations`, `rotated-line-angle` |
| G6.3 Transformations with complex numbers or coordinates (Core II) | `complex-bash`, `rotation-trick`, `rotation-center`, `spiral-similarity` |
| G6.4 Vectors: addition, dot products, projections (Core II) | `vector-dot-product`, `vector-projection`, `vector-bash`, `closing-polygon-vectors` |
| G6.5 A transformation for shortest paths and repeated shapes (Core II) | `reflect-across-the-line`, `homothety-monge`, `axis-stretch-area`, `linear-change-of-variables`, *(pattern)* `folded-paper` |
| G6.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G6.7 Review Problems and G6.8 Challenge Problems |

### G7. Polygons, regular figures and grids (Core)

| Lesson | Cards |
|---|---|
| G7.1 Introduction | no card (the chapter's opening page: regular polygons, areas by pieces, symmetry, lattice points and Pick's theorem, counting regions, with comprehension problems) |
| G7.2 Regular polygons: chords, diagonals, angles (Core) | `polygon-angle-sums`, `regular-polygon-area`, `regular-hexagon-area`, `regular-octagon`, `regular-dodecagon`, `equilateral-triangle-facts`, `golden-ratio-pentagon`, *(pattern)* `equiangular-polygon` |
| G7.3 Cutting polygons into pieces (Core) | `area-by-pieces`, `trapezoid-parallelogram-areas`, `parallelogram-area`, `quadrilateral-diagonal-area`, `trapezoid-special-segments`, `varignons-theorem`, `circular-segment`, `inscribed-square`, `diagonal-angle-from-sides`, *(pattern)* `isosceles-trapezoid`, *(pattern)* `tethered-animal` |
| G7.4 Symmetry and rotational structure (Core II) | `figure-symmetries`, `fit-copies`, *(pattern)* `square-crossing-segments` |
| G7.5 Lattices, grids, unit geometry (Core) | `picks-theorem`, `lattice-points-gcd`, `british-flag-theorem` |
| G7.6 Counting intersections, regions and pieces (Core) | `plane-regions`, `handshakes-diagonals`, `steiner-neighborhood`, *(pattern)* `counting-shapes`, *(pattern)* `zonogon-minkowski` |
| G7.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G7.8 Review Problems and G7.9 Challenge Problems |

### G8. Three-dimensional geometry (Core II)

| Lesson | Cards |
|---|---|
| G8.1 Introduction | no card (the chapter's opening page: volumes and surfaces, cross-sections and similar solids, distances and angles in space, coordinates in space, nested solids, with comprehension problems) |
| G8.2 Prisms, pyramids, cones, spheres (Core) | `prism-pyramid-volumes`, `cone-formulas`, `sphere-formulas`, `frustum-volume`, `cube`, `space-diagonal`, `regular-tetrahedron`, `regular-octahedron`, *(pattern)* `painted-cubes` |
| G8.3 Cross-sections and similar solids (Core) | `cross-section-method`, `plane-cross-section`, `scale-one-level`, `cavalieris-principle` |
| G8.4 Distances and angles between lines and planes (Core II) | `dihedral-angle`, `point-plane-distance`, `skew-lines-distance`, `projected-area-cosine` |
| G8.5 Coordinates in space (Core II) | `distance-3d`, `plane-intercept-form`, `cross-product-area` |
| G8.6 Solids inside and around solids (Core II) | `insphere-radius`, `spheres-two-planes`, `box-tetrahedron`, `isosceles-tetrahedron`, *(pattern)* `equal-edge-tetrahedron`, `unfold-the-surface`, `cube-nets`, `eulers-polyhedron-formula` |
| G8.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G8.8 Review Problems and G8.9 Challenge Problems |

#### Part: Beyond the AIME

### G9. Geometry extensions (Extension)

| Lesson | Cards |
|---|---|
| G9.1 Introduction | no card (the chapter's opening page: barycentric coordinates, inversion, triangle-center relations, cross-ratio and harmonic sets, with comprehension problems) |
| G9.2 Barycentric coordinates and more complex-plane geometry (Extension) | `barycentric-coordinates`, `affine-transformations` |
| G9.3 Inversion and spiral similarity (Extension) | `inversion-facts`, `inversion-properties` |
| G9.4 More relations between triangle centers (Extension) | `euler-line-parallel-side`, `exradii` link, `anticomplementary-triangle`, `contact-triangle`, `incircle-excircle-homothety` |
| G9.5 Projective tools (Extension) | `harmonic-quadrilateral`, `cross-ratio` |
| G9.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then G9.7 Review Problems and G9.8 Challenge Problems |

---

### G10. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| G10.1 Overview | | no card | |
| G10.2 Index | | no card | |
| G10.3 Glossary | | no card | |
| G10.4 References and Credits | | no card | |

## Book: AIME Counting & Probability

Nine chapters. The proposal names inclusion-exclusion, symmetry, binomial identities, conditioning, expected value, graphs, and geometric counting explicitly.

#### Part: Foundations

### C1. Systematic counting and cases (Core)

| Lesson | Cards |
|---|---|
| C1.1 Introduction | no card (the chapter's opening page: the product and sum rules, cases, complements, an organizing parameter, overcounts and small cases, with comprehension problems) |
| C1.2 Sum and product rules; building disjoint cases (Core) | `constructive-counting`, prereq `casework-method` |
| C1.3 Counting the complement (Core) | prereq `complementary-counting` (deepened) |
| C1.4 Counting by an organizing parameter (Core) | `double-summation` link, `counting-functions` |
| C1.5 Overlapping cases and double counts (Core) | `uniform-overcount` |
| C1.6 Small cases to check completeness (Core) | `simulate-the-process`, `working-backwards` |
| C1.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C1.8 Review Problems and C1.9 Challenge Problems |

### C2. Arrangements and selections (Core)

| Lesson | Cards |
|---|---|
| C2.1 Introduction | no card (the chapter's opening page: arrangements and selections, identical objects, circles, gaps, stars and bars, positions versus values, with comprehension problems) |
| C2.2 Permutations, combinations, repeated objects (Core) | prereq `multiset-permutations` |
| C2.3 Circular arrangements and symmetry (Core) | `circular-permutations`, `necklace-formula` |
| C2.4 Adjacency and spacing restrictions (Core) | `non-adjacent-selection`, *(pattern)* `restricted-sequences`, prereq `gap-method` |
| C2.5 Stars and bars, with upper and lower bounds (Core) | `stars-and-bars`, `stars-bars-upper-bound`, `balls-boxes-table` |
| C2.6 Choosing positions versus assigning values (Core II) | `surjections`, `stirling-bell`, `fencepost-counting` |
| C2.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C2.8 Review Problems and C2.9 Challenge Problems |

#### Part: Core topics

### C3. Inclusion-exclusion and complements (Core)

| Lesson | Cards |
|---|---|
| C3.1 Introduction | no card (the chapter's opening page: overlapping conditions, the complement of a union, strengths of a condition, forbidden pairs, with comprehension problems) |
| C3.2 Inclusion-exclusion with two and three sets (Core) | `inclusion-exclusion`, `pie` |
| C3.3 Derangements and forbidden positions (Core II) | `derangements` |
| C3.4 At least, at most, exactly (Core) | *(pattern)* `subset-avoiding-relation`, `subset-sum-facts` |
| C3.5 When a complement beats casework (Core) | no new card (a comparison lesson) |
| C3.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C3.7 Review Problems and C3.8 Challenge Problems |

### C4. Bijections, symmetry and double counting (Core)

| Lesson | Cards |
|---|---|
| C4.1 Introduction | no card (the chapter's opening page: bijections, double counting, symmetry, binomial identities, with comprehension problems) |
| C4.2 Designing bijections (Core II) | `bijection-method`, `catalan-numbers`, `ballot-problem`, `reflection-principle` |
| C4.3 Double counting and incidences (Core) | `double-counting`, `committee-chair`, `nested-subset-pairs` |
| C4.4 Using symmetry safely (Core) | `symmetry-probability`, `burnsides-lemma` (the proposal lists Burnside as Extension; the card is AMC tier and high importance, so it stays Core, to be confirmed by the audit) |
| C4.5 Binomial coefficients and their identities (Core) | `pascals-identity`, `binomial-row-sums`, `hockey-stick`, `vandermonde`, `squared-binomial-sum`, `multinomial-theorem`, `binomial-theorem` |
| C4.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C4.7 Review Problems and C4.8 Challenge Problems |

### C5. Recursion, states and processes (Core; links to A3)

| Lesson | Cards |
|---|---|
| C5.1 Introduction | no card (the chapter's opening page: what recursions, states, processes and invariants are, with comprehension problems) |
| C5.2 Choosing states for a counting recursion (Core) | `recursive-counting` |
| C5.3 Linear recurrences from arrangements and paths (Core) | *(pattern)* `tiling-a-board` |
| C5.4 Transitions, boundary cases, small tables (Core) | `grid-path-fill`, `backward-induction` |
| C5.5 Invariants and parity in finite processes (Core II) | `invariants-coloring`, `monovariant` |
| C5.6 Grid paths and restricted walks (Core) | `grid-paths` |
| C5.7 Winning probabilities from states (Markov chains) (Core II) | `states-recursion-prob` |
| C5.8 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C5.9 Review Problems and C5.10 Challenge Problems |

### C6. Probability through counting (Core)

| Lesson | Cards |
|---|---|
| C6.1 Introduction | no card (the chapter's opening page: equally likely outcomes, conditioning, independence, complements, lengths and areas, with comprehension problems) |
| C6.2 Building the sample space; equally likely outcomes (Core) | *(pattern)* `drawing-without-replacement`, prereq `basic-probability` |
| C6.3 Conditional probability; updating the sample space (Core) | `bayes-theorem`, prereq `conditional-probability` |
| C6.4 Independence, dependence, sampling without replacement (Core) | `hypergeometric`, `binomial-probability` |
| C6.5 Complements and inclusion-exclusion for probability (Core) | no new card (links C3) |
| C6.6 Probability in arrangements and regions (Core) | `geometric-probability` |
| C6.7 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C6.8 Review Problems and C6.9 Challenge Problems |

#### Part: Advanced topics

### C7. Expected value and random processes (Core II)

| Lesson | Cards |
|---|---|
| C7.1 Introduction | no card (the chapter's opening page: expected value, linearity and indicators, conditioning, waiting times, with comprehension problems) |
| C7.2 Linearity of expectation with indicators (Core) | `expected-value`, `indicator-variables` |
| C7.3 Expected counts and contributions (Core II) | `expected-fixed-points`, `tail-sum-expectation` |
| C7.4 Conditional expectation in a small process (Core II) | `total-expectation` (assumes `states-recursion-prob`, taught in C5.7) |
| C7.5 Waiting times and recursive expectations (Core II) | `geometric-distribution`, `gamblers-ruin`, `turn-based-games` |
| C7.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C7.7 Review Problems and C7.8 Challenge Problems |

### C8. Graphs, grids and combinatorial structures (Core II)

| Lesson | Cards |
|---|---|
| C8.1 Introduction | no card (the chapter's opening page: graphs and degrees, shapes on grids, coloring arguments, pigeonhole and extremal arguments, with comprehension problems) |
| C8.2 The handshake lemma and degree counting (Core II) | `handshake-lemma`, `tree-basics`, `eulerian-paths`, *(pattern)* `round-robin-tournaments` |
| C8.3 Counting cells and shapes on grids (Core) | `rectangles-in-grid` |
| C8.4 Coloring and parity (Core II) | `coloring-arguments`, `graph-coloring` |
| C8.5 Extremal arguments and pigeonhole (Core II) | `pigeonhole`, `pigeonhole-argument`, `extremal-principle`, `pairing-to-bound` |
| C8.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C8.7 Review Problems and C8.8 Challenge Problems |

#### Part: Beyond the AIME

### C9. Counting and probability extensions (Extension)

| Lesson | Cards |
|---|---|
| C9.1 Introduction | no card (the chapter's opening page: generating functions, cycles of a permutation, continuous random numbers, transfer matrices, games and logic, with comprehension problems) |
| C9.2 Generating functions for simple coefficient counts (Extension) | `generating-function-method`, `partitions` |
| C9.3 More symmetry: Burnside in depth, cycle structure (Extension) | `permutation-cycle-structure` |
| C9.4 Geometric probability beyond simple regions (Extension) | `product-of-uniforms`, `order-statistics`, `variance-independence` |
| C9.5 More recursions and random processes; games (Extension) | `transfer-matrix-method`, `strategy-stealing`, *(pattern)* `truth-tellers-logic`, *(pattern)* `magic-squares` |
| C9.6 Summary | no card (the chapter's ideas, then Problem Solving Strategies); then C9.7 Review Problems and C9.8 Challenge Problems |

---

### C10. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| C10.1 Overview | | no card | |
| C10.2 Index | | no card | |
| C10.3 Glossary | | no card | |
| C10.4 References and Credits | | no card | |

## Book: Olympiad Proofs

How to write a proof, for a student moving from answer contests (AMC, AIME) to proof contests (USAJMO, USAMO and beyond). The olympiad books are a third track: they teach their own cards and set their own problems, since the problem database holds answer contests (owner's goal, 2026-10-31).

### P1. What a proof is (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| P1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| P1.2 Direct proof, contradiction and contrapositive | Core | `direct-proof`, `proof-by-contradiction`, `contrapositive` | ours |
| P1.3 If and only if, uniqueness, and symmetry | Core | `proving-both-directions`, `proving-uniqueness`, `wlog-symmetry` | ours |
| P1.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then P1.5 Review Problems and P1.6 Challenge Problems | |

### P2. Induction (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| P2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| P2.2 Induction and strong induction | Core | `induction`, `strong-induction` | ours |
| P2.3 Stronger statements and unusual inductions | Core | `forward-backward-induction`, `strengthening-the-hypothesis` | ours |
| P2.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then P2.5 Review Problems and P2.6 Challenge Problems | |

### P3. Extremal arguments and descent (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| P3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| P3.2 The smallest counterexample and infinite descent | Core | `minimal-counterexample`, `infinite-descent` | ours |
| P3.3 Vieta jumping and discrete continuity | Core | `vieta-jumping`, `discrete-intermediate-value` | ours |
| P3.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then P3.5 Review Problems and P3.6 Challenge Problems | |

### P4. Existence proofs (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| P4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| P4.2 Constructions and pigeonhole | Core | `proof-by-construction`, `pigeonhole-argument` | ours |
| P4.3 Dimension and probability arguments | Core | `dimension-arguments`, `probabilistic-method` | ours |
| P4.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then P4.5 Review Problems and P4.6 Challenge Problems | |

---

### P5. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| P5.1 Overview | | no card | |
| P5.2 Index | | no card | |
| P5.3 Glossary | | no card | |
| P5.4 References and Credits | | no card | |

## Book: Olympiad Algebra

Inequalities, polynomials and functional equations at olympiad level. It assumes the AIME Algebra book or AMC Algebra.

### E1. Symmetric inequalities (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| E1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| E1.2 Schur's inequality | Core | `schurs-inequality`, `vornicu-schur` | ours |
| E1.3 Muirhead and Maclaurin | Core | `muirheads-inequality`, `maclaurin-inequality` | ours |
| E1.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then E1.5 Review Problems and E1.6 Challenge Problems | |

### E2. The classical inequalities (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| E2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| E2.2 Hölder, Chebyshev and Minkowski | Core | `holders-inequality`, `chebyshev-sum-inequality`, `minkowski-inequality` | ours |
| E2.3 Majorization: Karamata and Popoviciu | Core | `karamata-inequality`, `popoviciu-inequality` | ours |
| E2.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then E2.5 Review Problems and E2.6 Challenge Problems | |

### E3. Methods for inequalities (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| E3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| E3.2 Homogenizing and smoothing | Core | `homogenization`, `smoothing-method` | ours |
| E3.3 Sums of squares and the uvw method | Core | `sos-method`, `uvw-method` | ours |
| E3.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then E3.5 Review Problems and E3.6 Challenge Problems | |

### E4. Polynomials (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| E4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| E4.2 Irreducibility | Core | `eisenstein-criterion`, `cohn-irreducibility` | ours |
| E4.3 Roots: cubics, derivatives and discriminants | Core | `cardano-cubic`, `gauss-lucas`, `resultant-discriminant`, `mason-stothers` | ours |
| E4.4 Polynomials with integer values | Core | `integer-valued-polynomials` | ours |
| E4.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then E4.6 Review Problems and E4.7 Challenge Problems | |

### E5. Functional equations, sums and matrices (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| E5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| E5.2 Functional equations at olympiad level | Core | `injectivity-surjectivity` | ours |
| E5.3 Summation by parts and Lagrange's identity | Core | `abel-summation`, `lagranges-identity` | ours |
| E5.4 Matrices in olympiad algebra | Core | `eigenvalues-characteristic`, `cayley-hamilton`, `vandermonde-determinant` | ours |
| E5.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then E5.6 Review Problems and E5.7 Challenge Problems | |

---

### E6. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| E6.1 Overview | | no card | |
| E6.2 Index | | no card | |
| E6.3 Glossary | | no card | |
| E6.4 References and Credits | | no card | |

## Book: Olympiad Number Theory

Quadratic residues, valuations and special primes, additive results and arithmetic functions. It assumes the AIME Number Theory book.

### D1. Quadratic residues (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| D1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| D1.2 Polynomial congruences modulo a prime | Core | `lagrange-roots-mod-p` | ours |
| D1.3 Quadratic reciprocity | Core | `quadratic-reciprocity`, `gauss-lemma-qr`, `jacobi-symbol` | ours |
| D1.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then D1.5 Review Problems and D1.6 Challenge Problems | |

### D2. Primes, valuations and special numbers (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| D2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| D2.2 Primes in binomials and Zsigmondy | Core | `kummers-theorem`, `zsygmondy`, `wolstenholme` | ours |
| D2.3 Cyclotomic polynomials and Fermat numbers | Core | `cyclotomic-polynomials`, `fermat-numbers`, `carmichael-numbers`, `dirichlet-primes-progression` | ours |
| D2.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then D2.5 Review Problems and D2.6 Challenge Problems | |

### D3. Additive number theory (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| D3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| D3.2 Thue's lemma and Chevalley-Warning | Core | `thues-lemma`, `chevalley-warning` | ours |
| D3.3 Sumsets: Cauchy-Davenport and Erdős-Ginzburg-Ziv | Core | `cauchy-davenport`, `erdos-ginzburg-ziv` | ours |
| D3.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then D3.5 Review Problems and D3.6 Challenge Problems | |

### D4. Arithmetic functions and approximation (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| D4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| D4.2 Dirichlet convolution | Core | `totient-divisor-sum`, `dirichlet-convolution` | ours |
| D4.3 Farey sequences and continued fractions | Core | `farey-sequences`, `continued-fraction-convergents` | ours |
| D4.4 Beatty sequences and floor sums | Core | `beatty-theorem`, `floor-sum-reciprocity` | ours |
| D4.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then D4.6 Review Problems and D4.7 Challenge Problems | |

---

### D5. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| D5.1 Overview | | no card | |
| D5.2 Index | | no card | |
| D5.3 Glossary | | no card | |
| D5.4 References and Credits | | no card | |

## Book: Olympiad Combinatorics

Enumeration, extremal set theory, graphs, algebraic and probabilistic methods, and combinatorial geometry. It assumes the AIME Counting & Probability book.

### K1. Advanced enumeration (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| K1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| K1.2 Generating functions for labeled objects and partitions | Core | `exponential-generating-functions`, `pentagonal-number-theorem`, `stirling-first-kind` | ours |
| K1.3 Symmetry and tableaux | Core | `polya-enumeration`, `hook-length-formula` | ours |
| K1.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then K1.5 Review Problems and K1.6 Challenge Problems | |

### K2. Extremal set theory and Ramsey-type results (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| K2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| K2.2 Chains and antichains | Core | `dilworths-theorem`, `sperners-theorem`, `kruskal-katona`, `erdos-ko-rado` | ours |
| K2.3 Monotone subsequences and Schur's theorem | Core | `erdos-szekeres`, `schurs-theorem` | ours |
| K2.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then K2.5 Review Problems and K2.6 Challenge Problems | |

### K3. Graph theory (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| K3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| K3.2 Matchings | Core | `halls-marriage`, `konigs-theorem` | ours |
| K3.3 Extremal graphs and counting with determinants | Core | `turans-theorem`, `matrix-tree-theorem`, `lgv-lemma` | ours |
| K3.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then K3.5 Review Problems and K3.6 Challenge Problems | |

### K4. Algebraic, probabilistic and game methods (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| K4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| K4.2 The combinatorial Nullstellensatz | Core | `combinatorial-nullstellensatz` | ours |
| K4.3 Probability tools | Core | `markovs-inequality`, `probability-generating-functions`, `coprime-probability` | ours |
| K4.4 Impartial games | Core | `sprague-grundy` | ours |
| K4.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then K4.6 Review Problems and K4.7 Challenge Problems | |

### K5. Combinatorial geometry (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| K5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| K5.2 Points, lines and convex sets | Core | `convex-position`, `sylvester-gallai`, `hellys-theorem` | ours |
| K5.3 Lattices | Core | `minkowski-lattice`, `picks-hexagonal-grid` | ours |
| K5.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then K5.5 Review Problems and K5.6 Challenge Problems | |

---

### K6. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| K6.1 Overview | | no card | |
| K6.2 Index | | no card | |
| K6.3 Glossary | | no card | |
| K6.4 References and Credits | | no card | |

## Book: Olympiad Geometry

The configurations, lemmas and transformations of olympiad geometry. It assumes the AIME Geometry book.

### O1. Methods (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O1.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O1.2 Directed angles and phantom points | Core | `directed-angles`, `phantom-point` | ours |
| O1.3 Inversion | Core | `inversion-properties`, `sqrt-bc-inversion` | ours |
| O1.4 Projective transformations and moving points | Core | `projective-transformations`, `gliding-principle`, `zacks-lemma` | ours |
| O1.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O1.6 Review Problems and O1.7 Challenge Problems | |

### O2. Triangle theorems (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O2.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O2.2 Classical triangle formulas | Core | `law-of-tangents`, `mollweides-formula`, `weitzenbock-inequality`, `erdos-mordell` | ours |
| O2.3 Perpendicularity and equal bisectors | Core | `perpendicularity-lemma`, `carnots-perpendicularity-theorem`, `steiner-lehmus`, `morleys-theorem` | ours |
| O2.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O2.5 Review Problems and O2.6 Challenge Problems | |

### O3. Olympiad lemmas (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O3.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O3.2 Isogonal lines and the Steiner ratio | Core | `isogonal-line-lemma`, `steiner-ratio-theorem`, `iran-lemma` | ours |
| O3.3 Humpty, dumpty and the shooting lemma | Core | `humpty-queue-points`, `dumpty-point`, `shooting-lemma` | ours |
| O3.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O3.5 Review Problems and O3.6 Challenge Problems | |

### O4. Derived triangles and conjugates (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O4.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O4.2 Pedal and excentral triangles | Core | `pedal-triangle`, `excentral-triangle`, `orthocentric-system` | ours |
| O4.3 Isogonal and isotomic conjugates | Core | `isogonal-conjugate`, `isotomic-conjugate`, `cevian-nest` | ours |
| O4.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O4.5 Review Problems and O4.6 Challenge Problems | |

### O5. Centers and lines of the triangle (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O5.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O5.2 Carnot, Feuerbach and Leibniz | Core | `carnots-theorem`, `feuerbach-theorem`, `leibniz-formula`, `spieker-point` | ours |
| O5.3 Steiner lines, Brocard and Droz-Farny | Core | `steiner-line`, `anti-steiner-point`, `brocard-angle`, `droz-farny`, `lester-circle`, `van-aubel` | ours |
| O5.4 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O5.5 Review Problems and O5.6 Challenge Problems | |

### O6. Circles (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O6.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O6.2 Power, orthogonal circles and Reim | Core | `power-of-a-point-linearity`, `orthogonal-circles`, `reims-theorem`, `butterfly-theorem` | ours |
| O6.3 Tangent circles: Casey, mixtilinear and Sawayama-Thébault | Core | `caseys-theorem`, `mixtilinear-incircle`, `sawayama-thebault` | ours |
| O6.4 Quadrilaterals: Japanese theorem, Poncelet and Newton | Core | `japanese-theorem`, `poncelet-closure`, `newtons-line` | ours |
| O6.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O6.6 Review Problems and O6.7 Challenge Problems | |

### O7. Projective geometry (Core)

| Lesson | Importance | Cards | Problems |
|---|---|---|---|
| O7.1 Introduction | | no card (the chapter's opening page, with comprehension problems) | |
| O7.2 Cross-ratio and harmonic bundles | Core | `cross-ratio`, `harmonic-bundle`, `pole-polar`, `brocards-theorem` | ours |
| O7.3 Pascal, Brianchon, Pappus and Desargues | Core | `pascals-theorem`, `brianchon-theorem`, `pappus-hexagon`, `desargues-theorem`, `desargues-involution` | ours |
| O7.4 Miquel, Möbius maps and spheres | Core | `complete-quadrilateral-miquel`, `mobius-transformations`, `descartes-sphere-theorem`, `cayley-menger` | ours |
| O7.5 Summary | | no card (the chapter's ideas, then Problem Solving Strategies); then O7.6 Review Problems and O7.7 Challenge Problems | |

---

### O8. End-of-book Notes (Reference)

Reference material, not a teaching chapter: it has no Core, Core II or Extension level, no exercises, and does not count toward the book's lessons. An overview, a lesson-linked index, definitions of key terms, and References and Credits. Teaching chapter and lesson codes are unchanged.

| Section | Importance | Cards | Problems |
|---|---|---|---|
| O8.1 Overview | | no card | |
| O8.2 Index | | no card | |
| O8.3 Glossary | | no card | |
| O8.4 References and Credits | | no card | |

## Coverage

**The proposal's audit (step L2, after the map is approved):**
1. Take a spread of past AIME I and II papers and AMC 12 sets.
2. For each problem, record its subject, main technique, other techniques, prerequisites and difficulty.
3. Give it a lesson or a chapter review, or mark it as a coverage gap.
4. Sort the uncovered techniques:
   - common and foundational: a new Core lesson;
   - occasional but transferable: Core II;
   - very specialized: Extension, or the reference only.
5. Check that every lesson has a direct example, a variation, and enough real problems.

The database's tags make the first half computable, since every problem already lists its cards. `node tools/learn-coverage.js` does three things:
- checks that every id in this file is a real card;
- reports cards mentioned as taught in more than one lesson (this older report is not track-aware, so allowed cross-track reuse produces warnings);
- counts the problems whose cited cards are all placed somewhere on the shelf.

**First run (2026-10-31), after placing the cards it found missing:**

| Contest | Problems with every cited card placed | Of problems citing a card |
|---|---|---|
| AIME | 1,047 | 1,064 |
| AMC 12 | 1,195 | 1,209 |
| AMC 10 | 1,187 | 1,202 |

That first-run snapshot placed 552 of 765 cards. The 2026-11-06 report places 721 of 765, with 715 taught in a lesson; all cited cards are placed for 1,055/1,064 AIME, 1,209/1,209 AMC 12 and 1,202/1,202 AMC 10 problems. The 2026-11-08 diagnostic reports 722 of 774 cards placed, with 716 taught; all cited cards are placed for 1,048/1,064 AIME, 1,227/1,233 AMC 12 and 1,221/1,227 AMC 10 problems. This legacy diagnostic combines tracks and prints cross-track repeats; it is a coverage report, not the placement gate or a claim that every card is taught. Use `build-learn-shelf.py --check` for the current track-aware placement gate.

That first run found AMC word-problem cards (proportions, averages, percents, ages) and some basic geometry facts that the proposal's titles had missed, and they were placed in the original Bridge (B1.5, B5.1 and others), since merged into AMC books. At that time the cards still unplaced are cited by one or two problems each, or are olympiad tools (`contrapositive`, `minkowski-inequality`). Each will be placed when its problem is given a lesson or a review, or left in the reference. The tags only show that a lesson exists for each card. Whether the lesson teaches the problem's step is checked by reading, in the audit.

**Historical gap candidates from the first map.** These are not current approvals. Consult `QUESTIONS.md` for current decisions and verify a contest need before proposing a new card; Bridge lesson numbers below are historical.
- A7.4: the full solution set of a trig equation such as $\sin\theta = \sin\alpha$ (already recorded as an open candidate in CONTRIBUTING's gap register).
- B6.4: the AIME answer habits (exact arithmetic, 000 to 999). This is lesson prose, not a card.
