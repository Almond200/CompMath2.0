// Combinatorics & Probability III: the front matter's written pages, the Prerequisites self-check, and the
// glossary and subject-index terms (curriculum/batches/B27-combinatorics-iii.md; AUTHORING-STANDARD §15.1).
// The back matter's other pages (the theorem and formula index, the references) and the index's links are
// generated from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every
// location here, and tools/curriculum/verify/c3_front.py every self-check answer.
//
// Locations ("at"): "C3.7" a chapter, "C3.7.3" a section, "C3.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["combinatorics-3"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Combinatorics & Probability III is the third volume of the counting course. Combinatorics II gave the standard tools: inclusion and exclusion, bijections and double counting, pigeonhole and extremal arguments, recurrences and states, Catalan structure, generating functions, conditional probability, expectation and graphs. This volume is about the problems where those tools are necessary but not enough: the last third of the AIME, the harder rounds of HMMT, PUMaC, CMIMC and BMT, and the problems that sit between them and olympiad combinatorics.

### What changes at this level

At the Combinatorics II level a problem usually announces its tool. Here it rarely does, and the first correct move is a decision about the model.

- __What the count remembers.__ Casework, digit counts, state machines and transfer matrices all keep a record of a partial object. The record must determine everything that happens next, and two partial objects with the same record must have the same number of completions. Most errors at this level come from a record that forgets something.
- __Counting with multiplicity.__ Many hard counts are easy once each object is allowed to be counted several times, in a controlled way: with a marked set of fixed points, with a marked cell, at every threshold an edge crosses, once for each symmetry that fixes it. The work is to know the multiplicity exactly and to undo it.
- __Cancellation.__ A sum with signs is often a count of what a reversible switch leaves unmatched. A sign-reversing involution, a reflection or a swap of tails proves an identity by showing which objects survive.
- __Existence before counting.__ A matching, a tree, a score list or a strategy has to be shown to exist, or shown impossible, before it is counted or optimized. A bound needs a construction that meets it.
- __The protocol behind a probability.__ The same report can carry different information depending on how it was produced; a random process needs a proof that it stops before its expected time is computed; and a game needs the best action at every state, found backwards from the end.

### The idea of the book

The eleven chapters are one course.

- __Counting with structure__ (Chapters C3.1 to C3.4): records and multi-constraint casework, inclusion and exclusion for exact multiplicities, bijections, involutions and identities, and restricted distributions, partitions and lattice paths.
- __Recursion and coefficients__ (Chapters C3.5 and C3.6): weighted state models, rings and the trace, patterns that overlap themselves, and generating functions handled as formal series, filtered by residue class and reduced modulo a prime.
- __Symmetry__ (Chapter C3.7): orbits and stabilizers, Burnside's lemma, and colorings that must also obey a rule.
- __Graphs__ (Chapter C3.8): returns of walks, Hall's theorem, Prüfer codes, chromatic polynomials, Ramsey and Mantel, and score lists of tournaments.
- __Probability__ (Chapters C3.9 and C3.10): reports and their likelihoods, order statistics and folded squares, variance, absorbing processes, gambler's ruin, optimal stopping and decisions under partial information.
- __Synthesis__ (Chapter C3.11): late AIME problems where the model has to be chosen before any formula, and checked independently afterwards.

Earlier results come back with new tools. Derangements, met in Combinatorics II by inclusion and exclusion, become the first case of the marked counts of Chapter C3.2, and their generating function is a substitution in Chapter C3.6. The ballot numbers of Combinatorics II are proved again by the cycle lemma in Chapter C3.3. The division by a symmetry group in Combinatorics II becomes Burnside's lemma in Chapter C3.7 and a weighted average in Chapter C3.11. When this happens the text names where the fact was first taught.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of the harder ones come from past contests: the AIME, HMMT, PUMaC, CMIMC, SMT, BMT, ARML, CHMMC, the Lehigh contest and Girls in Math at Yale among them. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Combinatorics & Probability III Review}} mixes problems that need two or more chapters at once.

The book assumes Combinatorics II and the parts of the other second volumes listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in combinatorics and probability, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1900 | __Too early.__ Most Practice Problems would be out of reach. Read Combinatorics & Probability II first; this book uses all of it. |
| 1900 to 2200 | __A stretch.__ You solve AMC 12 counting problems, but AIME ones often defeat you. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 2200 to 2550 | __The best fit.__ You solve the first half of AIME combinatorics and want methods for the rest. Read everything, and work most of the problems. |
| 2550 to 2850 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2850 | __Probably too easy.__ Generating functions, Burnside's lemma and extremal arguments are already routine. Work on olympiad combinatorics; use this book as a reference. |

Half of the contest problems in this book are rated between 2200 and 2700; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in counting and probability, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra III, for its polynomials.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem that the old methods handle badly or not at all, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Lemmas), worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for each method, and a note on where they are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it for a few minutes first, then read the solution and notice what signaled the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone, without first looking back at the Examples. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: recognizing the tool is the exercise. |
| Challenge Problem | Harder problems that combine the chapter's ideas, in rising difficulty | Expect to spend real time on each. A first reading can leave the last few for later. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter C3.7. Theorems, Corollaries and Lemmas share one count ("Theorem 7.2", "Corollary 7.3"), and figures have their own ("Figure 7.1").

### Checking a count

Every count in this book can be checked on a small case, and many of the solutions do so. At this level the check matters more, not less: a record that forgets one piece of information, or a symmetry argument that divides where the classes are not all the same size, gives an answer that looks right. Before trusting a formula, list the objects for the smallest case where the problem's difficulty already appears, and compare. Section C3.11.3 makes this a method: an independent second computation for every answer.

### Proofs

Several Practice, Review and Challenge Problems ask for a proof instead of a number. They have a box for your argument, and their solution can be opened once something is written. The theorems of this book are proved in full in the text, and the proofs are part of what is taught: most of the methods are proofs that a certain record, switch or symmetry does what it claims.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $\frac{15}{64}$ as 15/64, and a large count in full. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. A probability is a number from $0$ to $1$, never a percentage. A multiple-choice problem from a contest takes its letter, and a problem that asks for $m+n$ takes that sum.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters C3.1 to C3.3 are used throughout the book. Chapter C3.2's marked counts return in Chapters C3.4 and C3.6, and Chapter C3.3's switching arguments in Chapter C3.4.
- Chapter C3.5 comes before Chapter C3.6; both use Chapter C3.4's partitions and paths.
- Chapter C3.7 uses the cycles of permutations and the rotations of rings; its weighted form returns in Chapter C3.11.
- Chapter C3.8 can be read after Chapter C3.5.
- Chapter C3.9 comes before Chapter C3.10.
- Chapter C3.11 uses the whole book.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Combinatorics II and parts of Algebra II and Number Theory II. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check below to help you decide where to start.

### From Combinatorics II

- Lexicographic order, tree diagrams, casework and position weights (C2.1).
- Inclusion and exclusion in general form, onto functions, derangements and restricted permutations (C2.2).
- Bijections, double counting, binomial identities and convolutions, division by a symmetry with equal classes, and the cycles of a permutation (C2.3).
- Pigeonhole, extremal choices, invariants, and bounds with constructions that meet them (C2.4).
- Recurrences for tilings, colorings and grids, and recursion for probability (C2.5); states, merged states, forbidden words, profiles and transfer matrices (C2.6).
- Bounded stars and bars, lattice paths with a forbidden region, Catalan numbers, the ballot problem by reflection, and set partitions (C2.7).
- Generating functions: products, rational functions and partial fractions, and partitions as Ferrers diagrams (C2.8).
- Total probability, Bayes' theorem, the binomial and hypergeometric distributions, and probability as area (C2.9).
- Linearity of expectation and indicators, waiting times and first-step analysis, variance in its first form, and the law of total expectation (C2.10).
- Graphs: degrees, trees, coloring, matchings, planar graphs and Euler's formula, walks and adjacency matrices, tournaments (C2.11).

### From the other second volumes

- Partial fractions with repeated factors (A2.14.4), for the coefficients of rational generating functions in Chapter C3.6.
- Complex numbers and roots of unity (A2.20), for the roots-of-unity filter in Section C3.6.4.
- Determinants of $2\times2$ matrices and matrix powers (A2.21.2, A2.21.5), for the switching lemma of Section C3.3.5 and the transfer matrices of Chapter C3.5.
- Binomial coefficients modulo a prime (N2.5.6), met again in Section C3.6.4; and divisibility, the greatest common divisor and congruences throughout.
- Geometric series, finite and infinite, and solving linear recurrences (A2.10).

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter C3.1. If one goes wrong, its solution names the section of Combinatorics II to review; a reader who misses several should finish those sections first.

{{item:pre-derange}}

{{item:pre-onto}}

{{item:pre-ident}}

{{item:pre-bracelet}}

{{item:pre-tile}}

{{item:pre-paths}}

{{item:pre-coins}}

{{item:pre-bayes}}

{{item:pre-wait}}

{{item:pre-handshake}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\lvert A\rvert$; $A\cup B$, $A\cap B$, $A\setminus B$ | The number of elements of $A$; union, intersection, difference |
| $n!$; $\binom nk$; $\binom{n}{n_1,\dots,n_k}$ | Factorial; binomial coefficient; multinomial coefficient |
| $(2n-1)!!$ | The product $1\cdot3\cdot5\cdots(2n-1)$, the number of perfect matchings of $2n$ objects |
| $D_n$ | The number of derangements of $n$ objects |
| $e_k$; $S_j$ | In Chapter C3.2, the number of elements in exactly $k$ of the events; the marked count of elements with $j$ marked events |
| $r_k(B)$, $R_B(x)$ | The number of ways to place $k$ non-attacking rooks on the board $B$, and their polynomial (Section C3.2.4) |
| $p(n)$ | The number of partitions of $n$ |
| $G_{a,b}(q)$ | The area polynomial of the $a\times b$ rectangle: partitions with at most $a$ parts, each at most $b$, by their sum (Section C3.4.2) |
| $[x^n]F(x)$ | The coefficient of $x^n$ in $F(x)$ |
| $\omega=e^{2\pi i/m}$ | A primitive $m$th root of unity (Section C3.6.4) |
| $A^n$; $\operatorname{tr}A$ | The powers of a transfer matrix; its trace, the sum of the diagonal entries |
| $G$; $G\cdot x$; $\operatorname{Stab}(x)$; $\operatorname{Fix}(g)$ | In Chapter C3.7, a group of symmetries; the orbit of $x$; the symmetries fixing $x$; the colorings fixed by $g$ |
| $N(S)$ | The set of neighbors of a set $S$ of vertices (Section C3.8.2) |
| $P(G,k)$; $G-e$, $G/e$ | The chromatic polynomial; the graph with the edge $e$ deleted or contracted (Section C3.8.4) |
| $K_n$; $C_n$ | The complete graph and the cycle on $n$ vertices |
| $P(A)$; $P(A\mid B)$ | Probability; conditional probability |
| $E[X]$; $E[X\mid Y]$ | Expected value; conditional expectation |
| $\operatorname{Var}X$, $\operatorname{Cov}(X,Y)$ | Variance and covariance (Section C3.10.2) |
| $1_A$ | The indicator of the event $A$: $1$ if $A$ happens, $0$ if not |

### Conventions

- __What is counted.__ Objects are distinguishable unless the problem says they are alike, and arrangements related by a symmetry are the same only when the problem says so. Every solution states its model before counting.
- __Random__ means uniformly random unless a distribution is given: every outcome of a finite model equally likely, and every region of equal area equally likely in a geometric one.
- __Results are cited by name__ in the text ("the cycle lemma"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section C3.7.3" is the third section of Chapter C3.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count ("Theorem 7.2"), and figures have their own ("Figure 7.1").
- __References to other volumes__ use their codes: "C2.7.6" is Combinatorics II, Chapter 7, Section 6, and "A2.21" is Algebra II, Chapter 21.
- __Answers__ are exact. A probability is a fraction such as 15/64, a count is an integer, and a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/c3_front.py).
  items: {
    "pre-derange": { kind: "checkpoint",
      q: String.raw`Five people check their coats, and the coats are handed back at random. In how many of the $120$ ways does nobody get their own coat?`,
      answer: "44",
      solution: String.raw`These are the derangements of $5$ (C2.2.6): $D_5=5!\left(1-1+\frac12-\frac16+\frac1{24}-\frac1{120}\right)=60-20+5-1=44$.` },
    "pre-onto": { kind: "checkpoint",
      q: String.raw`In how many ways can $5$ different books be given to $3$ students so that every student gets at least one book?`,
      answer: "150",
      solution: String.raw`Count the onto functions by inclusion and exclusion (C2.2.3): $3^5-3\cdot2^5+3\cdot1^5=243-96+3=150$.` },
    "pre-ident": { kind: "checkpoint",
      q: String.raw`Find $\displaystyle\sum_{k=0}^{10}k\binom{10}k$.`,
      answer: "5120",
      solution: String.raw`Both sides count a committee from $10$ people with a chair (C2.3.3): choosing the chair first gives $10\cdot2^9=5{,}120$.` },
    "pre-bracelet": { kind: "checkpoint",
      q: String.raw`Six different beads are threaded on a circular bracelet. Two bracelets are the same if one can be rotated or flipped over to give the other. How many different bracelets are there?`,
      answer: "60",
      solution: String.raw`The $6!=720$ arrangements of the beads around a fixed circle fall into classes under the $12$ rotations and flips. Since the beads are all different, only the identity fixes an arrangement, so every class has $12$ members (C2.3.4), and there are $\frac{720}{12}=60$ bracelets.` },
    "pre-tile": { kind: "checkpoint",
      q: String.raw`In how many ways can a $2\times8$ rectangle be tiled by $1\times2$ dominoes?`,
      answer: "34",
      solution: String.raw`The left end is either one vertical domino or two horizontal ones (C2.5.1), so $t_n=t_{n-1}+t_{n-2}$ with $t_1=1$, $t_2=2$: the values are $1,2,3,5,8,13,21,34$.` },
    "pre-paths": { kind: "checkpoint",
      q: String.raw`How many lattice paths from $(0,0)$ to $(4,4)$ with unit steps right and up never go above the line $y=x$?`,
      answer: "14",
      solution: String.raw`These are counted by the Catalan number $C_4=\frac15\binom84=14$ (C2.7.3); by reflection (C2.7.6), $\binom84-\binom85=70-56=14$.` },
    "pre-coins": { kind: "checkpoint",
      q: String.raw`In how many ways can $10$ cents be made from pennies, two-cent coins and nickels? (Only the numbers of coins of each kind matter.)`,
      answer: "10",
      solution: String.raw`The count is the coefficient of $x^{10}$ in $\frac1{(1-x)(1-x^2)(1-x^5)}$ (C2.8.4). With $0$, $1$ or $2$ nickels, the rest is $10$, $5$ or $0$ cents, made in $6$, $3$ and $1$ ways by choosing the number of two-cent coins: $10$ in all.` },
    "pre-bayes": { kind: "checkpoint",
      q: String.raw`A bag holds a fair coin and a coin with heads on both sides. One coin is drawn at random and tossed, and it shows heads. What is the probability that it is the two-headed coin?`,
      answer: "2/3",
      solution: String.raw`By Bayes' theorem (C2.9.1), $\dfrac{\frac12\cdot1}{\frac12\cdot1+\frac12\cdot\frac12}=\dfrac23$.` },
    "pre-wait": { kind: "checkpoint",
      q: String.raw`A fair coin is tossed until two heads in a row appear. What is the expected number of tosses?`,
      answer: "6",
      solution: String.raw`Let $a$ be the expected number from the start and $b$ after one head (C2.10.2). Then $a=1+\frac12b+\frac12a$ and $b=1+\frac12\cdot0+\frac12a$. So $a=2+b$ and $b=1+\frac a2$, giving $a=6$.` },
    "pre-handshake": { kind: "checkpoint",
      q: String.raw`A graph has $10$ vertices, and every vertex has degree $3$. How many edges does it have?`,
      answer: "15",
      solution: String.raw`The degrees add up to twice the number of edges (C2.11.1): $\frac{10\cdot3}2=15$.` }
  },

  glossary: [
    { term: "Record", def: String.raw`The information kept about a partial object in a count by cases. A record is valid when partial objects with the same record have the same number of completions.`, at: "C3.1:record" },
    { term: "Fiber", def: String.raw`The set of objects that have a given record. The total count is the sum of the fiber sizes, and a division is valid only when all the fibers have the same size.`, at: "C3.1:record" },
    { term: "Capacity profile", def: String.raw`For a grid filled row by row with fixed column sums, the number of columns with each remaining capacity. The completions of a partial filling depend only on its profile and on the rows still to come.`, at: "C3.1:profile" },
    { term: "First violation", def: String.raw`For an object that breaks some of several conditions, the first condition in a fixed order that it breaks. Sorting the failures by it counts each failure once.`, at: "C3.1:firstfail" },
    { term: "Perfect matching", def: String.raw`A partition of a set of $2n$ objects into $n$ pairs. There are $(2n-1)!!$ of them.`, at: "C3.1.7" },
    { term: "Digit-by-digit count", def: String.raw`A count of the numerals below a bound, sorted by the first place where the digit is smaller than the digit of the bound. After that place the remaining digits are free of the bound.`, at: "C3.1:prefix", card: "digit-occurrences" },
    { term: "Forced entry", def: String.raw`A cell of a partly filled grid whose value the constraints leave no choice about. Filling forced entries first does not change the number of completions.`, at: "C3.1:forced", card: "forced-entries" },
    { term: "Marked count", def: String.raw`The number $S_j$ of pairs (element, set of $j$ events it lies in). It counts an element in exactly $k$ events $\binom kj$ times, and the exact counts are recovered by alternating signs.`, at: "C3.2:marked", card: "inclusion-exclusion" },
    { term: "Exact multiplicity", def: String.raw`The number $e_k$ of elements that lie in exactly $k$ of the events, found from the marked counts by $e_k=\sum_{j\ge k}(-1)^{j-k}\binom jkS_j$.`, at: "C3.2:marked", card: "expected-fixed-points" },
    { term: "Singleton box", def: String.raw`A box that receives exactly one ball. Boxes with exactly one ball are counted by marking singleton boxes and inverting.`, at: "C3.2:singletons" },
    { term: "Rook polynomial", def: String.raw`The polynomial $R_B(x)=\sum_kr_kx^k$, where $r_k$ counts the ways to place $k$ rooks on the cells of a board $B$ with no two in a row or column.`, at: "C3.2:rook" },
    { term: "Surjection", def: String.raw`A map that reaches every element of its target; in a distribution, no box is empty. Inclusion and exclusion over the empty boxes counts them.`, at: "C3.2.2", card: "surjections" },
    { term: "Derangement", def: String.raw`A permutation with no fixed point. More generally, marking sets of fixed points gives the number of permutations with exactly $k$ of them.`, at: "C3.2.3", card: "derangements" },
    { term: "Pattern of an intersection", def: String.raw`The type of a set of conditions when intersections of the same size do not all have the same count. The conditions are sorted by pattern, and each pattern gets its own count and sign.`, at: "C3.2:pattern", card: "inclusion-exclusion" },
    { term: "Signed set", def: String.raw`A finite set whose elements each carry a sign $+1$ or $-1$. A sum with alternating signs is the total sign of a signed set.`, at: "C3.3.1" },
    { term: "Sign-reversing involution", def: String.raw`A map on a signed set that is its own inverse and changes the sign of every element it moves. The total sign equals the total sign of its fixed points.`, at: "C3.3:involution" },
    { term: "Incidence structure", def: String.raw`A finite set of points and a list of blocks, each a set of points. Counting the pairs (point, block) in two ways relates the degrees of the points to the sizes of the blocks.`, at: "C3.3:incidence", card: "double-counting" },
    { term: "Balancing", def: String.raw`Making a set of integers with a fixed sum as equal as possible. It minimizes $\sum\binom{d_i}2$, which gives lower bounds on the number of pairs inside blocks.`, at: "C3.3:balance" },
    { term: "Cycle lemma", def: String.raw`For integer steps each at most $1$ with total $k\ge1$, exactly $k$ of the cyclic shifts have all partial sums positive. It proves the ballot counts.`, at: "C3.3:cycle", card: "ballot-problem" },
    { term: "Ballot count", def: String.raw`The number $\frac{a-b}{a+b}\binom{a+b}a$ of orders of $a$ votes for one candidate and $b$ for another in which the first stays strictly ahead throughout.`, at: "C3.3:ballot", card: "ballot-problem" },
    { term: "Switching tails", def: String.raw`Exchanging the ends of two lattice paths after their first common point. It shows that the meeting pairs cancel, so a determinant counts pairs of paths that never meet.`, at: "C3.3:switch", card: "lgv-lemma" },
    { term: "Last visit", def: String.raw`The last time at which a path is at a given level. Cutting a path there leaves a part that stays strictly on one side, which the ballot count handles.`, at: "C3.3.4", card: "ballot-problem" },
    { term: "Area polynomial", def: String.raw`The polynomial $G_{a,b}(q)$ in which the coefficient of $q^N$ counts the partitions of $N$ that fit in an $a\times b$ rectangle.`, at: "C3.4:box", card: "partitions" },
    { term: "Method of images", def: String.raw`Counting walks that must stay between two walls by adding and subtracting the unrestricted counts to the reflections of the target in both walls, again and again.`, at: "C3.4:images", card: "reflection-principle" },
    { term: "Gapped selection", def: String.raw`A choice of $k$ positions on a line or circle with at least $g$ unchosen positions between any two chosen ones.`, at: "C3.4:cyclic" },
    { term: "Cap", def: String.raw`An upper limit on one of the variables of a distribution. Caps of different sizes are handled by inclusion and exclusion over sets of violated caps.`, at: "C3.4:caps", card: "stars-bars-upper-bound" },
    { term: "Partition of an integer", def: String.raw`A way to write a positive integer as a sum of positive integers when the order does not matter. Its parts, written in decreasing order, are the rows of a diagram of squares.`, at: "C3.4.2", card: "partitions" },
    { term: "State model", def: String.raw`A finite set of states with a weight for each transition and starting and final weights. The total weight of its histories of length $n$ is a product with the $n$th power of its transfer matrix.`, at: "C3.5.1", card: "transfer-matrix-method" },
    { term: "Merging states", def: String.raw`Replacing a class of states by one state. It is allowed when every state of the class sends the same total weight into each class and has the same final weight.`, at: "C3.5:lump" },
    { term: "Canonical cut", def: String.raw`A rule that splits every object at one well-defined place, such as the first time an event happens. It turns a count into a convolution, and so into a recurrence.`, at: "C3.5:cut" },
    { term: "Trace", def: String.raw`The sum of the diagonal entries of a matrix. The trace of the $n$th power of a transfer matrix counts closed histories, and so counts rooted rings.`, at: "C3.5:trace" },
    { term: "Border of a word", def: String.raw`A proper beginning of a word that is also an end of it. After a pattern is matched, a search that allows overlaps continues from its longest border.`, at: "C3.5:pattern" },
    { term: "Transfer matrix", def: String.raw`The matrix whose entry in row $s$ and column $t$ is the weight of the step from state $s$ to state $t$. Its $n$th power counts the histories with $n$ steps.`, at: ["C3.5.1", "C3.5.4"], card: "transfer-matrix-method" },
    { term: "Rooted cyclic word", def: String.raw`A word of length $n$ written around a ring whose first position is still marked. It corresponds to a history that ends in the state where it began.`, at: "C3.5.3" },
    { term: "Formal power series", def: String.raw`A series $\sum a_nx^n$ treated as the list of its coefficients, with no question of convergence. Each coefficient of a sum or product is a finite computation.`, at: "C3.6.2", card: "generating-function-method" },
    { term: "Inverse of a series", def: String.raw`The series $B$ with $AB=1$. It exists and is unique when the constant term of $A$ is not $0$, and its coefficients follow from a recursion.`, at: "C3.6:inverse" },
    { term: "Roots-of-unity filter", def: String.raw`The formula that extracts the sum of the coefficients of $F$ with exponents in a given class modulo $m$ by averaging $F$ over the $m$th roots of unity.`, at: "C3.6:filter", card: "roots-of-unity-filter" },
    { term: "Lucas's theorem", def: String.raw`For a prime $p$, $\binom nk$ is congruent modulo $p$ to the product of the binomial coefficients of the base-$p$ digits of $n$ and $k$.`, at: "C3.6:frob", card: "lucas-theorem" },
    { term: "Glaisher's theorem", def: String.raw`The partitions of $n$ with no part divisible by $d$ are as many as those in which no part appears $d$ or more times.`, at: "C3.6:glaisher", card: "partitions" },
    { term: "Marker", def: String.raw`A variable whose exponent records a statistic, such as the number of fixed points or of runs. Setting it to $1$ forgets the statistic, and a derivative at $1$ adds it up.`, at: ["C3.6:subs", "C3.5:resource"], card: "generating-function-method" },
    { term: "Rational generating function", def: String.raw`A quotient $\frac PQ$ of polynomials with $Q(0)\ne0$. Its coefficients satisfy the linear recurrence that $Q$ describes.`, at: "C3.6.2", card: "linear-recurrence" },
    { term: "Orbit", def: String.raw`The set of colorings that a group of symmetries can carry a given coloring to. The colorings counted up to symmetry are the orbits.`, at: "C3.7.1", card: "burnsides-lemma" },
    { term: "Stabilizer", def: String.raw`The set of symmetries that leave a given coloring unchanged. The size of an orbit times the size of the stabilizer of any of its members is the size of the group.`, at: "C3.7:orbstab" },
    { term: "Primitive word", def: String.raw`A word that is not a repetition of a shorter word. Every word is a power of exactly one primitive word.`, at: "C3.7:primitive", card: "necklace-formula" },
    { term: "Burnside's lemma", def: String.raw`The number of orbits equals the average, over the symmetries, of the number of colorings each symmetry fixes.`, at: "C3.7:burnside", card: "burnsides-lemma" },
    { term: "Quotient graph", def: String.raw`For a symmetry of a board, the graph with one vertex for each cycle of the symmetry, joined when the cycles hold adjacent positions. Fixed colorings that obey an adjacency rule are colorings of it.`, at: "C3.7:quotient" },
    { term: "Symmetry group", def: String.raw`A set of permutations of the positions that contains the identity, the inverse of each member and every composition of two members.`, at: "C3.7.1", card: "burnsides-lemma" },
    { term: "Least period", def: String.raw`The smallest $d$ for which a ring word of length $n$ returns to itself after $d$ steps of rotation. It divides $n$, and the word has exactly $d$ different rotations.`, at: ["C3.7:primitive", "C3.11:scale"], card: "necklace-formula" },
    { term: "Necklace", def: String.raw`A coloring of the beads of a ring, counted up to rotation.`, at: "C3.7:rings", card: "necklace-formula" },
    { term: "Bracelet", def: String.raw`A coloring of the beads of a ring that may also be turned over, so that reflections count as symmetries too.`, at: "C3.7:reflect", card: "necklace-formula" },
    { term: "Chiral pair", def: String.raw`Two necklaces that are mirror images of each other and are not equal under rotation. The number of chiral pairs is the number of necklaces minus the number of bracelets.`, at: "C3.7.3" },
    { term: "First return", def: String.raw`A closed walk from a vertex that does not visit the vertex between its ends. Every closed walk is a sequence of first returns.`, at: "C3.8:firstret" },
    { term: "Hall's condition", def: String.raw`Every set $S$ of applicants is acceptable to at least $|S|$ slots between them. By Hall's theorem it holds exactly when every applicant can be placed.`, at: "C3.8:hall", card: "halls-marriage" },
    { term: "Deficiency", def: String.raw`The largest value of $|S|-|N(S)|$ over the sets $S$ of applicants. The largest matching leaves out exactly that many applicants.`, at: "C3.8:deficiency" },
    { term: "Prüfer code", def: String.raw`The sequence of $n-2$ labels obtained from a tree on $n$ labeled vertices by deleting the least leaf and recording its neighbor, over and over. It is a bijection, and it proves that there are $n^{n-2}$ trees.`, at: "C3.8:pruefer", card: "cayleys-formula" },
    { term: "Chromatic polynomial", def: String.raw`The number $P(G,k)$ of proper colorings of a graph $G$ with $k$ colors, a polynomial in $k$.`, at: "C3.8:delcon" },
    { term: "Deletion and contraction", def: String.raw`The rule $P(G,k)=P(G-e,k)-P(G/e,k)$, which splits the colorings of $G-e$ by whether the ends of $e$ get the same color.`, at: "C3.8:delcon" },
    { term: "Mantel's theorem", def: String.raw`A graph on $n$ vertices with no triangle has at most $\left\lfloor\frac{n^2}4\right\rfloor$ edges, with equality for the balanced complete bipartite graph.`, at: "C3.8:mantel", card: "turans-theorem" },
    { term: "Score list", def: String.raw`The numbers of wins of the players of a round robin. Landau's theorem says which lists occur.`, at: "C3.8:landau", card: "landaus-theorem" },
    { term: "Matching", def: String.raw`A set of edges of a graph with no common vertex. In an assignment, it gives different slots to the applicants it covers.`, at: "C3.8.2", card: "halls-marriage" },
    { term: "Alternating path", def: String.raw`A path whose edges are by turns outside and inside a matching. One that ends at two uncovered vertices makes the matching larger when its edges are switched.`, at: "C3.8.2", card: "halls-marriage" },
    { term: "Cut", def: String.raw`The edges between a set of vertices and the rest of the graph. A sum of differences of labels along the edges is a sum of cuts, one for each threshold.`, at: "C3.8:threshold" },
    { term: "Likelihood", def: String.raw`The probability that a mechanism produces the report actually received, under one hypothesis. The posterior weight of a hypothesis is its prior weight times its likelihood.`, at: "C3.9:report", card: "bayes-theorem" },
    { term: "Size-biased choice", def: String.raw`Choosing a class by choosing a uniform object and taking its class. A class is then chosen with probability proportional to its size.`, at: "C3.9:sizebias" },
    { term: "Order statistic", def: String.raw`The $k$th smallest of several random values. For a uniform random subset, the gaps between its elements are exchangeable.`, at: "C3.9:kth", card: "order-statistics" },
    { term: "Hypergeometric distribution", def: String.raw`The number of marked objects in a sample drawn without replacement: $P(k)=\binom Kk\binom{N-K}{n-k}\big/\binom Nn$.`, at: "C3.9.2", card: "hypergeometric" },
    { term: "Folding", def: String.raw`Replacing a region of the unit square by its mirror image in the diagonal, so that a condition on two random numbers is measured on ordered pairs only.`, at: "C3.9:fold", card: "geometric-probability" },
    { term: "Weighted history", def: String.raw`A sequence of steps together with the product of its probabilities. A conditional probability is a quotient of two totals of such weights, and the division comes last.`, at: "C3.9:hist", card: "conditional-probability" },
    { term: "Covariance", def: String.raw`$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$. The variance of a sum is the sum of the variances plus twice the covariances of the pairs.`, at: "C3.10:variance", card: "variance-independence" },
    { term: "Law of total variance", def: String.raw`$\operatorname{Var}X=E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(E[X\mid Y])$: the spread within the cases plus the spread of the case means.`, at: "C3.10:variance" },
    { term: "Absorbing state", def: String.raw`A state that a process never leaves. If an absorbing state can be reached from every state, it is reached with probability $1$ and the expected time is finite.`, at: "C3.10:absorb", card: "states-recursion-prob" },
    { term: "Gambler's ruin", def: String.raw`A walk that moves up with probability $p$ and down with probability $q$ until it hits $0$ or $N$. Its chance of reaching $N$ from $i$ is $\frac{1-r^i}{1-r^N}$ with $r=\frac qp$, or $\frac iN$ in the fair case.`, at: "C3.10:ruin", card: "gamblers-ruin" },
    { term: "Backward induction", def: String.raw`Finding the best play of a game or stopping problem from the last step to the first: the value of a state is the best, over the actions, of the expected value of what follows.`, at: "C3.10:backward" },
    { term: "Deletion method", def: String.raw`Choosing a random set and then removing one point from each bad configuration in it. The expected size left over shows that a large good set exists.`, at: "C3.10:deletion" },
    { term: "Fundamental matrix", def: String.raw`The matrix $(I-Q)^{-1}$ of an absorbing chain, where $Q$ holds the transitions between non-absorbing states. Its entries are expected numbers of visits.`, at: "C3.10:visits" },
    { term: "Posterior state", def: String.raw`What a player knows, summed up as the conditional distribution of the hidden facts. A best decision may depend only on it.`, at: "C3.10:posterior" },
    { term: "Indicator", def: String.raw`The random variable that is $1$ when an event happens and $0$ when it does not. Its expected value is the probability of the event.`, at: "C3.10:indicators", card: "indicator-variables" },
    { term: "Variance", def: String.raw`$\operatorname{Var}X=E[X^2]-E[X]^2$, the expected squared distance of $X$ from its mean.`, at: "C3.10.2", card: "variance-independence" },
    { term: "Markov chain", def: String.raw`A process on finitely many states in which the probability of the next state depends only on the present one.`, at: "C3.10.3", card: "states-recursion-prob" },
    { term: "Closed class", def: String.raw`A set of states that a chain never leaves. If one that misses the target can be reached, the expected time to the target is infinite.`, at: "C3.10.3" },
    { term: "Greedy policy", def: String.raw`A rule for stopping that compares stopping now with taking exactly one more step. It can be worse than the best policy, because a second step may be worth waiting for.`, at: "C3.10.5" },
    { term: "Independent set", def: String.raw`A set of vertices of a graph with no edge between any two of them. The deletion method shows that a graph with few edges has a large one.`, at: "C3.10.1", card: "probabilistic-method" },
    { term: "Orbit weighting", def: String.raw`Weighting each coloring by one over the size of its orbit, or each object by one over the number of times it is counted, so that a uniform choice of orbits becomes an average over colorings.`, at: "C3.11:orbitweight" }
  ],

  index: [
    { term: "absorbing state", find: String.raw`absorb` },
    { term: "absorption, probability of", at: ["C3.10:absorb", "C3.10.4"] },
    { term: "adjacency matrix", find: String.raw`adjacency matrix` },
    { term: "adjacent seats and beads", find: String.raw`adjacent` },
    { term: "AM–GM and balancing", see: "balancing" },
    { term: "applicants and slots", find: String.raw`applicants?|slots?` },
    { term: "area polynomial", find: String.raw`area polynomial` },
    { term: "arrangements with forbidden positions", see: "rook polynomial" },
    { term: "average over symmetries", at: ["C3.7:burnside"] },
    { term: "backward induction", find: String.raw`backward induction|backwards from` },
    { term: "balancing", find: String.raw`balanc` },
    { term: "ballot count", find: String.raw`ballot` },
    { term: "Bayes' theorem", at: ["C3.9:report"] },
    { term: "beads on a ring", find: String.raw`\bbeads?\b` },
    { term: "best-of series and brackets", find: String.raw`bracket|round robin` },
    { term: "bijection", find: String.raw`bijection` },
    { term: "binary words", find: String.raw`binary (word|string)` },
    { term: "binomial coefficients modulo a prime", at: ["C3.6:frob"] },
    { term: "bipartite graph", find: String.raw`bipartite` },
    { term: "blocks and incidences", at: ["C3.3:incidence"] },
    { term: "board, coverings of a", find: String.raw`\btil(e|ing)|domino` },
    { term: "border of a word", find: String.raw`border` },
    { term: "boxes, identical", at: ["C3.4.6"] },
    { term: "boxes, occupied", at: ["C3.2.2"] },
    { term: "bracelet", find: String.raw`bracelet` },
    { term: "Burnside's lemma", find: String.raw`Burnside` },
    { term: "canonical cut", find: String.raw`canonical cut|first block` },
    { term: "capacity profile", find: String.raw`profile` },
    { term: "capped variables", at: ["C3.4:caps"] },
    { term: "capture and recapture", find: String.raw`\bfish\b` },
    { term: "cards, drawing", find: String.raw`\bcards?\b|\bdeck` },
    { term: "carry", find: String.raw`carry` },
    { term: "casework, layered", at: ["C3.1.2"] },
    { term: "Catalan numbers", find: String.raw`Catalan` },
    { term: "Cayley's formula", find: String.raw`n\^\{n-2\}|Cayley` },
    { term: "chessboard placements", find: String.raw`\brooks?\b|chessboard` },
    { term: "chiral pair", find: String.raw`chiral` },
    { term: "choosing a model", at: ["C3.11.1", "C3.9.1"] },
    { term: "choosing where to split a case", at: ["C3.1.8"] },
    { term: "chords of a circle", find: String.raw`chord` },
    { term: "chromatic polynomial", find: String.raw`chromatic polynomial` },
    { term: "circle, random points on a", at: ["C3.10.7"] },
    { term: "circular selections", find: String.raw`round table|on a circle|n-cycle` },
    { term: "closed class", find: String.raw`closed class` },
    { term: "closed walk", find: String.raw`closed walk` },
    { term: "coin flips", find: String.raw`\bcoins?\b|\bflips?\b` },
    { term: "collinear points", find: String.raw`collinear` },
    { term: "coloring edges", at: ["C3.8:ramsey"] },
    { term: "coloring faces of a solid", at: ["C3.7.4"] },
    { term: "coloring vertices", find: String.raw`proper coloring|chromatic` },
    { term: "complement of a set", find: String.raw`complement(ary|ing)?\b` },
    { term: "composition of an integer", find: String.raw`\bcompositions?\b` },
    { term: "conditional expectation", find: String.raw`E\[[^\]]*\\mid` },
    { term: "conditional probability", find: String.raw`\bgiven that\b|conditional` },
    { term: "connected graphs and trees", at: ["C3.8.3"] },
    { term: "constraint propagation", at: ["C3.1:forced"] },
    { term: "contraction of an edge", find: String.raw`contract` },
    { term: "convolution of counts", find: String.raw`convolution` },
    { term: "coupled recurrences", at: ["C3.5.2"] },
    { term: "covariance", find: String.raw`covariance|\\operatorname\{Cov\}` },
    { term: "cube, rotations of", find: String.raw`rotations of the cube|cube` },
    { term: "cycle, colorings of a", find: String.raw`P\(C_|cycle of length` },
    { term: "cycle lemma", find: String.raw`cycle lemma` },
    { term: "cycles of a permutation", find: String.raw`two-cycle|cycles of` },
    { term: "decision problems", at: ["C3.10.5", "C3.10.9"] },
    { term: "deficiency", find: String.raw`deficiency` },
    { term: "deletion method", find: String.raw`deletion method` },
    { term: "derangements", find: String.raw`derangement` },
    { term: "derivative of a series, formal", find: String.raw`derivative` },
    { term: "determinant of paths", find: String.raw`determinant` },
    { term: "dice", find: String.raw`\bdice\b|\bdie\b` },
    { term: "digit counting", find: String.raw`digit` },
    { term: "digit sums and carries", at: ["C3.5.6"] },
    { term: "disjoint paths", at: ["C3.3:planar"] },
    { term: "distributions of balls", find: String.raw`\bballs?\b` },
    { term: "division by symmetry, when it fails", at: ["C3.1:record", "C3.7:orbstab"] },
    { term: "domino tilings", find: String.raw`domino` },
    { term: "double counting", find: String.raw`two ways|double count` },
    { term: "drawing without replacement", at: ["C3.9.2"] },
    { term: "Dyck paths", find: String.raw`Dyck|never (go|dips?) below` },
    { term: "edges, largest number of", at: ["C3.8:mantel"] },
    { term: "equivalent colorings", at: ["C3.7.1"] },
    { term: "error checking", at: ["C3.11.3"] },
    { term: "Euler's theorem on partitions", at: ["C3.6:glaisher"] },
    { term: "evidence, updating on", at: ["C3.9:report"] },
    { term: "exact multiplicity", find: String.raw`exactly \$k\$ of the|exact count` },
    { term: "expected time to stop", at: ["C3.10.3", "C3.10.8"] },
    { term: "expected value", find: String.raw`expected value|E\[` },
    { term: "expected visits", at: ["C3.10:visits"] },
    { term: "extremal graphs", at: ["C3.8.4", "C3.8.5"] },
    { term: "faces, edges and vertices of a cube", at: ["C3.7:cube"] },
    { term: "failures, sorting", at: ["C3.1:firstfail"] },
    { term: "fiber of a record", find: String.raw`\bfibers?\b` },
    { term: "first return", find: String.raw`first return` },
    { term: "first violation", find: String.raw`first violation|first broken` },
    { term: "first-step equations", find: String.raw`first-step|first step` },
    { term: "fixed colorings", at: ["C3.7:burnside", "C3.7:quotient"] },
    { term: "fixed points", find: String.raw`fixed point` },
    { term: "folding a square", at: ["C3.9:fold"] },
    { term: "forbidden positions", find: String.raw`forbidden` },
    { term: "forced entries", find: String.raw`forced` },
    { term: "gambler's ruin", find: String.raw`ruin` },
    { term: "gaps between chosen numbers", find: String.raw`\bgaps?\b` },
    { term: "generating function", find: String.raw`generating function` },
    { term: "geometric distribution", find: String.raw`geometric (distribution|tail|wait)` },
    { term: "geometric probability", at: ["C3.9.4"] },
    { term: "Glaisher's theorem", find: String.raw`Glaisher` },
    { term: "graph coloring", see: "coloring vertices" },
    { term: "greedy policy", find: String.raw`greedy` },
    { term: "grid with row and column sums", find: String.raw`(row|column) sums?|rows? and columns?` },
    { term: "Hall's theorem", find: String.raw`Hall` },
    { term: "hidden state", find: String.raw`hidden (state|fact|case)` },
    { term: "hitting probability", at: ["C3.10.4"] },
    { term: "hypergeometric distribution", find: String.raw`hypergeometric` },
    { term: "identities, combinatorial", at: ["C3.3.3"] },
    { term: "image under a rotation", find: String.raw`rotation` },
    { term: "images, method of", find: String.raw`image` },
    { term: "inclusion and exclusion", find: String.raw`inclusion` },
    { term: "independence", find: String.raw`independent` },
    { term: "independent set", find: String.raw`independent set` },
    { term: "indicator", find: String.raw`indicator` },
    { term: "information, best use of", at: ["C3.10:posterior"] },
    { term: "initial conditions", at: ["C3.5.2"] },
    { term: "inverse of a power series", at: ["C3.6:inverse"] },
    { term: "involution", find: String.raw`involution` },
    { term: "Landau's theorem", find: String.raw`Landau` },
    { term: "large powers, coefficients of", at: ["C3.6:frob"] },
    { term: "last visit", find: String.raw`last visit` },
    { term: "lattice paths", find: String.raw`lattice path` },
    { term: "lattice points in a box", find: String.raw`lattice points?` },
    { term: "least period", find: String.raw`least period|primitive` },
    { term: "likelihood", find: String.raw`likelihood` },
    { term: "likely value, most", at: ["C3.9:ratio"] },
    { term: "linear recurrence from a series", at: ["C3.6.2"] },
    { term: "linearity of expectation", find: String.raw`linearity` },
    { term: "loop in a quotient graph", at: ["C3.7.5"] },
    { term: "Lucas's theorem", find: String.raw`Lucas` },
    { term: "Mantel's theorem", find: String.raw`Mantel` },
    { term: "marked count", find: String.raw`marked` },
    { term: "marker variable", find: String.raw`\bmarkers?\b` },
    { term: "matching", find: String.raw`matching` },
    { term: "maximum of several random numbers", find: String.raw`largest (of|number)|maximum of` },
    { term: "merging states", find: String.raw`merg` },
    { term: "middle value", at: ["C3.9:kth"] },
    { term: "minimax", at: ["C3.10.5"] },
    { term: "mirror images", find: String.raw`mirror|reflection` },
    { term: "mode of a distribution", find: String.raw`\bmode\b|most likely` },
    { term: "monochromatic triangle", find: String.raw`monochromatic` },
    { term: "multinomial coefficients", find: String.raw`multinomial` },
    { term: "necklace", find: String.raw`necklace` },
    { term: "number below a bound", at: ["C3.1:prefix"] },
    { term: "odd parts and distinct parts", at: ["C3.6.3"] },
    { term: "one ball in a box", at: ["C3.2:singletons"] },
    { term: "onto functions", find: String.raw`onto|no empty box` },
    { term: "optimal play", at: ["C3.10:backward"] },
    { term: "optimal stopping", find: String.raw`stopping|stop when` },
    { term: "orbit", find: String.raw`orbit` },
    { term: "orbit–stabilizer", find: String.raw`stabilizer` },
    { term: "order statistics", find: String.raw`smallest` },
    { term: "ordered and unordered counts", at: ["C3.1.1"] },
    { term: "overlapping patterns", at: ["C3.5:pattern"] },
    { term: "pairs, two groups in", at: ["C3.1:pairings"] },
    { term: "partial fillings", at: ["C3.1:profile"] },
    { term: "partial fractions", find: String.raw`partial fraction` },
    { term: "partitions", find: String.raw`partition` },
    { term: "parts of a partition", find: String.raw`\bparts?\b` },
    { term: "Pascal's identity", find: String.raw`Pascal` },
    { term: "path crossing a diagonal", at: ["C3.3.4"] },
    { term: "pattern counting", find: String.raw`occurrence` },
    { term: "perfect matching", find: String.raw`perfect matching` },
    { term: "periodic boundary", see: "rings" },
    { term: "pigeonhole", find: String.raw`pigeonhole` },
    { term: "planar graph", find: String.raw`planar graph` },
    { term: "points and lines", at: ["C3.1:collinear"] },
    { term: "policy", find: String.raw`\bpolic(y|ies)\b` },
    { term: "polyhedra, symmetries of", at: ["C3.7.4"] },
    { term: "posterior", find: String.raw`posterior` },
    { term: "prefix of a number", find: String.raw`prefix` },
    { term: "primitive word", find: String.raw`primitive` },
    { term: "Prüfer code", find: String.raw`Prüfer` },
    { term: "prior and posterior", find: String.raw`\bprior\b|posterior` },
    { term: "product of series", at: ["C3.6.1", "C3.6.3"] },
    { term: "quotient graph", find: String.raw`quotient` },
    { term: "Ramsey number", find: String.raw`Ramsey|R\(3,3\)` },
    { term: "random intervals", at: ["C3.9:e-nested"] },
    { term: "random permutation", at: ["C3.2.3", "C3.10.1"] },
    { term: "random sets", at: ["C3.10:deletion"] },
    { term: "random walk", find: String.raw`random walk|walk` },
    { term: "random word or random class", at: ["C3.9:sizebias", "C3.11:orbitweight"] },
    { term: "ranks of random values", at: ["C3.9.3"] },
    { term: "record", find: String.raw`record` },
    { term: "rectangle, partitions in a", at: ["C3.4:box", "C3.6:gauss"] },
    { term: "reflection", find: String.raw`reflect` },
    { term: "regions of a disk", find: String.raw`regions` },
    { term: "repeated blocks", at: ["C3.11:scale"] },
    { term: "residues, counting by", at: ["C3.6.4"] },
    { term: "resource limits", at: ["C3.5:resource"] },
    { term: "return to the start", find: String.raw`returns? to|first return` },
    { term: "rings", find: String.raw`\bring` },
    { term: "rolling until a pattern", at: ["C3.10.3"] },
    { term: "rook polynomial", find: String.raw`rook` },
    { term: "roots of unity", find: String.raw`roots? of unity` },
    { term: "rotations of a ring", at: ["C3.7:rings"] },
    { term: "round robin", find: String.raw`round robin|tournament` },
    { term: "rows and blocks each containing every symbol", at: ["C3.1.6"] },
    { term: "runs of equal letters", find: String.raw`\bruns?\b` },
    { term: "sample space, choice of", at: ["C3.11.1"] },
    { term: "score sequence", at: ["C3.8:landau"] },
    { term: "second moment", find: String.raw`second moment|E\[X\^2\]|E\[X\(X-1\)\]` },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "series, formal", find: String.raw`power series` },
    { term: "signed counts", at: ["C3.3:signed", "C3.3:involution"] },
    { term: "sign-reversing involution", find: String.raw`sign-reversing` },
    { term: "size-biased choice", find: String.raw`size-bias|in proportion to` },
    { term: "stabilizer", at: ["C3.7:orbstab"] },
    { term: "stars and bars", find: String.raw`stars and bars` },
    { term: "state model", find: String.raw`state model` },
    { term: "states, sufficient", at: ["C3.5.1"] },
    { term: "stick, broken", find: String.raw`\bstick\b` },
    { term: "strips of varying width", at: ["C3.9.4"] },
    { term: "subset sums", find: String.raw`subset sums?|sum of .{0,20}subset` },
    { term: "subsets with no two neighbors", find: String.raw`no two (neighbors|adjacent|consecutive)` },
    { term: "sum of labels on edges", at: ["C3.8:threshold"] },
    { term: "sums of selected numbers", at: ["C3.4:sums"] },
    { term: "surjections", see: "onto functions" },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetric states", at: ["C3.5:modes"] },
    { term: "symmetry", find: String.raw`symmetr` },
    { term: "three colors", find: String.raw`three colors|3 colors|colors` },
    { term: "toggling an element", find: String.raw`toggl` },
    { term: "total variance", at: ["C3.10:variance"] },
    { term: "tournaments", find: String.raw`round robin|tournament` },
    { term: "trace", find: String.raw`\\operatorname\{tr\}|trace` },
    { term: "transfer matrix", find: String.raw`transfer matrix|transfer matrices` },
    { term: "trees", find: String.raw`\btree` },
    { term: "triangle-free graph", find: String.raw`triangle-free|no triangle` },
    { term: "trominoes", find: String.raw`tromino` },
    { term: "two constraints at once", at: ["C3.5.5", "C3.11.2"] },
    { term: "two-cycles of a permutation", at: ["C3.2:cycles2"] },
    { term: "unlabeled objects", at: ["C3.4.6"] },
    { term: "variance", find: String.raw`variance` },
    { term: "Vandermonde's identity", find: String.raw`Vandermonde` },
    { term: "lattice paths, crossing", see: "determinant of paths" },
    { term: "Lindström–Gessel–Viennot", see: "determinant of paths" },
    { term: "permutation cycles", see: "cycles of a permutation" },
    { term: "Markov chain", see: "absorbing state" },
    { term: "waiting for a pattern", at: ["C3.9.5", "C3.10.3"] },
    { term: "walk on a graph", find: String.raw`\bwalks?\b` },
    { term: "walls, walks between", at: ["C3.4:images"] },
    { term: "weights on histories", at: ["C3.9:hist"] },
    { term: "words avoiding a block", at: ["C3.5.7"] }
  ]
};
