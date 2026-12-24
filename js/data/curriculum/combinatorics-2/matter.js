// Combinatorics & Probability II: the front matter's written pages, the Prerequisites self-check, and the
// glossary and subject-index terms (curriculum/batches/B19-combinatorics-ii-review.md; AUTHORING-STANDARD
// §15.1). The back matter's other pages (the theorem and formula index, the references) and the index's links
// are generated from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every
// location here, and tools/curriculum/verify/c2_front.py every self-check answer.
//
// Locations ("at"): "C2.7" a chapter, "C2.7.3" a section, "C2.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["combinatorics-2"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Combinatorics & Probability II is the second volume of the counting course. Combinatorics I built the basic kit: the addition and multiplication principles, permutations and combinations, stars and bars, binomial coefficients, finite and geometric probability, expected value, and the first recursions on paths and graphs. This volume turns that kit into the counting and probability of the American competitions, from the middle of the AMC 10 and AMC 12 to the AIME and the harder rounds of HMMT and PUMaC.

### What competition counting asks

A hard counting problem is rarely hard because the arithmetic is long. It is hard because the right thing to count is hidden. The problems in this book train four habits.

- __Choosing what to count.__ Before any formula, decide what one outcome is, when two outcomes are the same, and whether a simpler set of objects is in one-to-one correspondence with it. Most wrong answers count something slightly different from what was asked.
- __Counting the same thing twice.__ A sum that resists direct evaluation often counts pairs that are easier to count the other way: by a bijection, by double counting, or by adding the contributions of each element instead of each object.
- __Building from smaller cases.__ When the objects have a last step, a first return or a last letter, a recurrence counts them; when only a little about the past matters, states make the recurrence systematic; and a generating function packages a whole sequence of counts at once.
- __Proving that something must happen.__ Pigeonhole, extremal choice, invariants and colorings show that an object exists or that a bound holds. A bound is only half an answer: the other half is a construction that reaches it.

Probability adds two more: conditioning on the right event, and replacing a hard distribution by a sum of simple indicators whose expectations add.

### The idea of the book

The twelve chapters are one course, not twelve topics.

- __Counting tools__ (Chapters C2.1 to C2.3): enumeration in order and by cases, inclusion and exclusion, bijections and double counting.
- __Existence and proof__ (Chapter C2.4): pigeonhole, extremal reasoning, invariants, constructions that show a bound is sharp, and games in which one player can force a win.
- __Recursion__ (Chapters C2.5 to C2.8): recurrences, states and transitions, restricted distributions and Catalan structure, and generating functions.
- __Probability__ (Chapters C2.9 and C2.10): conditional probability and distributions, then expectation, indicators and random processes.
- __Graphs__ (Chapter C2.11): degrees, paths, trees, colorings, planar graphs and tournaments.
- __Synthesis__ (Chapter C2.12): mixed problems where the first task is to recognize which tool applies.

Later chapters return to earlier facts with new tools rather than repeating them. Derangements are counted by inclusion and exclusion in Chapter C2.2, by a recurrence in Chapter C2.5 and, as fixed points of a random permutation, by indicators in Chapter C2.10. A walk on a grid is counted cell by cell in Chapter C2.5, by states and a transfer matrix in Chapter C2.6, by reflection in Chapter C2.7, and by powers of an adjacency matrix in Chapter C2.11. Stars and bars from Combinatorics I gains upper bounds in Chapter C2.7 and becomes a product of series in Chapter C2.8. When that happens the text names the fact's first home, so that each idea has one place where it is taught.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Many of them come from past contests: the AMC 8, AMC 10, AMC 12 and AIME, HMMT, PUMaC, BMT, SMT, CMIMC, ARML and other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Combinatorics & Probability II Review}} mixes problems that need two or more chapters at once.

The book assumes Combinatorics I and the parts of the other first volumes listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in combinatorics and probability, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1200 | __Too early.__ Most Practice Problems would be out of reach. Read Combinatorics & Probability I first. |
| 1200 to 1500 | __A stretch.__ You are safe with combinations, but recursion and expected value are recent. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1500 to 2000 | __The best fit.__ You solve the middle counting problems of an AMC 10 or AMC 12, not the last ones. Read everything, and work most of the problems. |
| 2000 to 2300 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2300 | __Probably too easy.__ Inclusion and exclusion, states, recursions and expected value are routine. Go to Combinatorics & Probability III. |

Half of the contest problems in this book are rated between 1600 and 2200; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in counting and probability, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra II or Number Theory II.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem that the old methods cannot handle well, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Lemmas, Definitions), worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this lesson" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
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

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter C2.7. Theorems, Corollaries, Lemmas and Definitions share one count ("Theorem 7.1", "Definition 7.3"), and figures have their own ("Figure 7.1").

### Counting with small cases

Most counts in this book can be checked by listing the smallest cases by hand. Do it: a formula that gives $3$ where a list of the objects shows $4$ is wrong, however reasonable its derivation looked. Many solutions do this themselves, and Chapter C2.12 makes it a method, from a computed table to a conjecture to a proof.

### Proofs

Some Practice, Review and Challenge Problems ask for a proof instead of a number. They have a box for your argument, and their solution can be opened once something is written. Chapter C2.4 shows how existence proofs and bounds are argued, and Section C2.12.4 how a pattern found in small cases becomes a proof or meets a counterexample.

### The marks beside a problem

Some problems have one or two stars after their number. Point at the stars, or tap them, to see what they mean.

- __One star:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- __Two stars:__ a very hard problem. Take your time, and come back another day if you need to.

Stars stand on Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a star can still take some work. The first volumes also flag the essential problems of their long practice sets. The sets in this book are short enough to do whole.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $\frac{15}{64}$ as 15/64, and a large count in full, as 4068434225296. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. A probability is a number from $0$ to $1$, never a percentage. A multiple-choice problem from a contest takes its letter, and a problem that asks for $m+n$ takes that sum.

Show Solution opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters C2.1 to C2.3 are used throughout the book; Chapter C2.4 is used mainly by Chapters C2.11 and C2.12.
- Chapters C2.5 and C2.6 come before Chapters C2.7 and C2.8, and Chapter C2.6's states return in Chapter C2.10's random processes and Chapter C2.11's walks.
- Chapter C2.9 comes before Chapter C2.10.
- Chapter C2.11 uses double counting (C2.3), pigeonhole and extremal arguments (C2.4), and the walk counts of Chapters C2.5 and C2.6.
- Chapter C2.12 uses the whole book.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Combinatorics I and parts of Algebra I and II, Number Theory I and Geometry I. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check below to help you decide where to start.

### From Combinatorics I

- The addition and multiplication principles and systematic enumeration (C1.1).
- Permutations and combinations, repeated objects and overcounting by a uniform factor (C1.2).
- Blocks and gaps, circular arrangements, stars and bars, and complementary counting (C1.3).
- Pascal's identity, the binomial theorem, multinomial choices and the hockey-stick identity (C1.4).
- Outcomes and events, conditional probability and independence (C1.5); length and area probability (C1.6.3, C1.6.4).
- Random variables, expected value, indicators and linearity, and the binomial and geometric models in preview (C1.7).
- Shortest lattice paths, first- and last-step recursion, and walks on small graphs (C1.8).
- Statements, implications, counterexamples and casework that is complete (C1.10).

### From the other first volumes

- Sets, unions, intersections and complements; mappings, one-to-one and onto (A2.1); composition and inverse functions (A2.8).
- Divisibility, primes, the greatest common divisor and least common multiple, remainders and congruences, and the floor function (N1).
- Geometric series, finite and infinite, and polynomial multiplication (A1); recurrences are solved by tables here, and in general in Chapter A2.10.
- Matrix multiplication (A2.21), needed only for the transfer matrix in Section C2.6.6 and the adjacency matrix in Section C2.11.6.
- Areas of polygons and the faces, edges and vertices of a polyhedron (Geometry I), for geometric probability in Section C2.9.4 and Euler's formula in Section C2.11.5.
- The law of cosines and the extended law of sines (G2.7), in an example of Section C2.9.4 and a challenge problem of Chapter C2.9, and the Cauchy–Schwarz inequality (A2.12), in one review problem of Chapter C2.11.

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter C2.1. If one goes wrong, its solution names the section of Combinatorics I to review; a reader who misses several should finish those sections first.

{{item:pre-committee}}

{{item:pre-banana}}

{{item:pre-stars}}

{{item:pre-round}}

{{item:pre-coef}}

{{item:pre-hockey}}

{{item:pre-dice}}

{{item:pre-region}}

{{item:pre-distinct}}

{{item:pre-paths}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\lvert A\rvert$; $A\cup B$, $A\cap B$, $A\setminus B$; $\overline A$ | The number of elements of $A$; union, intersection, difference; the complement of $A$ (or of an event, or of a graph) |
| $n!$; $\binom nk$; $\binom{n}{n_1,n_2,\dots,n_k}$ | Factorial; binomial coefficient; multinomial coefficient $\frac{n!}{n_1!\,n_2!\cdots n_k!}$ |
| $\lfloor x\rfloor$, $\lceil x\rceil$ | The floor and the ceiling of $x$ |
| $a\mid b$; $a\equiv b\pmod m$; $\gcd$, $\operatorname{lcm}$ | $a$ divides $b$; congruence; greatest common divisor, least common multiple |
| $\varphi(n)$ | Euler's function: the numbers from $1$ to $n$ relatively prime to $n$ |
| $D_n$ | The number of derangements of $n$ objects |
| $\sigma$; $(1\,2\,3)(4\,5)$ | A permutation; its cycles |
| $F_n$ | The Fibonacci numbers, $F_1=F_2=1$ and $F_n=F_{n-1}+F_{n-2}$ |
| $C_n$ | The $n$th Catalan number, $\frac1{n+1}\binom{2n}n$ |
| $S(n,k)$; $B_n$ | Stirling numbers of the second kind; Bell numbers |
| $p(n)$ | The number of partitions of $n$ |
| $[x^n]F(x)$ | The coefficient of $x^n$ in $F(x)$ |
| $P(A)$; $P(A\mid B)$; $P(X=k)$ | Probability; conditional probability; the distribution of $X$ |
| $E[X]$; $E[X\mid B]$ | Expected value; conditional expectation given $B$ |
| $\operatorname{Var}(X)$, $\operatorname{Cov}(X,Y)$ | Variance and covariance (Section C2.10.4) |
| $\mathbf 1_A$ | The indicator of the event $A$: $1$ if $A$ happens, $0$ if not |
| $\deg v$; $\Delta$ | The degree of a vertex; the largest degree in a graph |
| $K_n$; $K_{3,3}$ | The complete graph on $n$ vertices; the complete bipartite graph with three vertices on each side |
| $\chi(G)$ | The chromatic number of $G$ |
| $T$, $T^n$; $\operatorname{tr}T$ | A transfer or adjacency matrix and its powers; the trace, the sum of the diagonal entries |

### Conventions

- __What is counted.__ Objects are distinguishable unless the problem says they are alike; arrangements around a table count rotations as the same only when the problem says so. Every solution states its model before counting, and the counts in a problem's wording are followed even where another reading is possible.
- __Random__ means uniformly random unless a distribution is given: every outcome of a finite model equally likely, and every region of equal area equally likely in a geometric one (Section C2.9.4).
- __Results are cited by name__ in the text ("the reflection principle"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section C2.7.3" is the third section of Chapter C2.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count ("Theorem 7.2", "Definition 7.3"), and figures have their own ("Figure 7.1").
- __References to other volumes__ use their codes: "C1.3.3" is Combinatorics I, Chapter 3, Section 3, and "A2.21" is Algebra II, Chapter 21.
- __Answers__ are exact. A probability is a fraction such as 15/64, a count is an integer, and a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/c2_front.py).
  items: {
    "pre-committee": { kind: "checkpoint",
      q: String.raw`A committee of $4$ is chosen from $6$ women and $5$ men. How many committees include at least one man?`,
      answer: "315",
      solution: String.raw`Count the complement (C1.3.4): of the $\binom{11}4=330$ committees, $\binom64=15$ are all women, so $330-15=315$ include a man.` },
    "pre-banana": { kind: "checkpoint",
      q: String.raw`How many different arrangements of the letters of BANANA are there?`,
      answer: "60",
      solution: String.raw`Six letters with three A's and two N's alike (C1.2.3): $\dfrac{6!}{3!\,2!}=60$.` },
    "pre-stars": { kind: "checkpoint",
      q: String.raw`How many solutions does $a+b+c+d=10$ have in nonnegative integers?`,
      answer: "286",
      solution: String.raw`By stars and bars (C1.3.3), ten stars and three bars in a row: $\binom{13}3=286$.` },
    "pre-round": { kind: "checkpoint",
      q: String.raw`Six people sit at a round table, and seatings that differ by a rotation are the same. In how many seatings are Ann and Ben not next to each other?`,
      answer: "72",
      solution: String.raw`There are $5!=120$ seatings (C1.3.2). In those with Ann and Ben together, treat them as one block in either order: $2\cdot4!=48$. So $120-48=72$ (C1.3.4).` },
    "pre-coef": { kind: "checkpoint",
      q: String.raw`Find the coefficient of $x^3$ in $(2x-1)^6$.`,
      answer: "-160",
      solution: String.raw`By the binomial theorem (C1.4.2), the term with $x^3$ is $\binom63(2x)^3(-1)^3=-20\cdot8x^3$, so the coefficient is $-160$.` },
    "pre-hockey": { kind: "checkpoint",
      q: String.raw`Find $\dbinom33+\dbinom43+\dbinom53+\cdots+\dbinom93$.`,
      answer: "210",
      solution: String.raw`By the hockey-stick identity (C1.4.7), the sum is $\binom{10}4=210$.` },
    "pre-dice": { kind: "checkpoint",
      q: String.raw`Two fair dice are rolled, and their sum is $8$. What is the probability that at least one die shows a $6$?`,
      answer: "2/5",
      solution: String.raw`Given the sum, the outcomes $(2,6),(3,5),(4,4),(5,3),(6,2)$ are equally likely (C1.5.3), and two of them contain a $6$: the probability is $\frac25$.` },
    "pre-region": { kind: "checkpoint",
      q: String.raw`Two numbers are chosen independently and uniformly from the interval $[0,1]$. What is the probability that their sum is less than $\frac12$?`,
      answer: "1/8",
      solution: String.raw`The pair is a uniform point of the unit square (C1.6.4). The points with $x+y<\frac12$ form a right triangle with legs $\frac12$, of area $\frac18$, which is the probability.` },
    "pre-distinct": { kind: "checkpoint",
      q: String.raw`Three fair dice are rolled. What is the expected number of different values that appear?`,
      answer: "91/36",
      solution: String.raw`Use an indicator for each value $1,\dots,6$ (C1.7.3). A given value appears with probability $1-\left(\frac56\right)^3=\frac{91}{216}$, so by linearity the expected number is $6\cdot\frac{91}{216}=\frac{91}{36}$.` },
    "pre-paths": { kind: "checkpoint",
      q: String.raw`How many shortest lattice paths from $(0,0)$ to $(4,3)$ avoid the point $(2,1)$?`,
      answer: "17",
      solution: String.raw`All shortest paths: $\binom73=35$ (C1.8.1). Through $(2,1)$: $\binom31\cdot\binom42=3\cdot6=18$. So $35-18=17$ avoid it (C1.3.4).` }
  },

  glossary: [
    { term: "Lexicographic order", def: String.raw`The dictionary order on strings: two strings are compared at the first position where they differ. It lists objects so that the $k$th one can be found without listing the others.`, at: "C2.1:def-lex", card: "organized-listing" },
    { term: "Tree diagram", def: String.raw`A diagram that records a sequence of choices as branches, one level per choice. Counting its leaves counts the outcomes, even when later choices depend on earlier ones.`, at: "C2.1.2", card: "casework-method" },
    { term: "Casework", def: String.raw`Splitting a count into cases that are disjoint and together cover every object, then adding. The cases should be chosen so that each is easy to count.`, at: "C2.1.4", card: "casework-method" },
    { term: "Position weight", def: String.raw`The value a digit contributes because of its place, such as $100$ for the hundreds digit. A sum of many numbers is found by counting how often each digit occurs in each place.`, at: "C2.1:thm-positions", card: "digit-occurrences" },
    { term: "Inclusion and exclusion", def: String.raw`The rule that counts a union by adding the sizes of the sets, subtracting the sizes of the pairwise intersections, adding those of the triple intersections, and so on with alternating signs.`, at: "C2.2:thm-pie", card: "inclusion-exclusion" },
    { term: "Complement form", def: String.raw`Inclusion and exclusion applied to the objects with none of several properties: all objects, minus those with each property, plus those with each two, and so on.`, at: "C2.2:cor-none", card: "complementary-counting" },
    { term: "Onto function", def: String.raw`A function whose values include every element of its target set, also called a surjection. Inclusion and exclusion counts the onto functions from an $n$-element set to a $k$-element set.`, at: "C2.2:cor-onto", card: "surjections" },
    { term: "Euler's function", def: String.raw`The number $\varphi(n)$ of integers from $1$ to $n$ relatively prime to $n$. It equals $n\prod_{p\mid n}\left(1-\frac1p\right)$, a product over the primes dividing $n$.`, at: "C2.2:def-phi", card: "eulers-totient" },
    { term: "Derangement", def: String.raw`A permutation that leaves no element in its place. There are $D_n=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$ derangements of $n$ objects.`, at: "C2.2:thm-der", card: "derangements" },
    { term: "Counting by contributions", def: String.raw`Proving a counting formula by checking that each object is counted exactly once in total, adding the amount it contributes to each term.`, at: "C2.2.1" },
    { term: "Bijection", def: String.raw`A one-to-one correspondence between two sets: a map that pairs each element of the first with exactly one of the second. Two sets in bijection have the same size.`, at: "C2.3:def-bij", card: "bijection-method" },
    { term: "Double counting", def: String.raw`Counting one set of pairs, or incidences, in two ways, once grouped by the first element and once by the second, and equating the results.`, at: "C2.3:thm-double", card: "double-counting" },
    { term: "Vandermonde's identity", def: String.raw`$\sum_k\binom mk\binom n{r-k}=\binom{m+n}r$: choosing $r$ from $m+n$ objects, sorted by how many come from the first $m$.`, at: "C2.3:thm-vand", card: "vandermonde" },
    { term: "Convolution", def: String.raw`A sum $\sum_k a_kb_{n-k}$ of products whose indices add up to a fixed total. It counts the ways to split a selection of size $n$ between two independent sources.`, at: "C2.3.3" },
    { term: "Committee–chair identity", def: String.raw`$k\binom nk=n\binom{n-1}{k-1}$: choose a committee of $k$ and then its chair, or the chair first and then the rest.`, at: "C2.3:thm-chair", card: "committee-chair" },
    { term: "Classes under symmetry", def: String.raw`Objects considered the same when a rotation or reflection carries one to the other. When no symmetry other than the identity fixes an object, every class has the same size and the count is a division.`, at: "C2.3:thm-classes", card: "figure-symmetries" },
    { term: "Cycle of a permutation", def: String.raw`The orbit $a\to\sigma(a)\to\sigma(\sigma(a))\to\cdots$ of an element under a permutation, which returns to $a$. Every permutation splits into disjoint cycles.`, at: "C2.3:thm-cycles", card: "permutation-cycle-structure" },
    { term: "Cycle type", def: String.raw`The list of cycle lengths of a permutation. The number of permutations of $n$ objects with a given cycle type is $n!$ divided by the product of the lengths and of the factorials of their multiplicities.`, at: "C2.3:thm-type", card: "permutation-cycle-structure" },
    { term: "Order of a permutation", def: String.raw`The least positive $k$ for which applying the permutation $k$ times gives the identity: the least common multiple of its cycle lengths.`, at: "C2.3:thm-order" },
    { term: "Involution", def: String.raw`A permutation that is its own inverse, so that every cycle has length $1$ or $2$.`, at: "C2.3.6" },
    { term: "Pigeonhole principle", def: String.raw`If more than $kn$ objects are put into $n$ boxes, some box holds at least $k+1$ of them.`, at: "C2.4:thm-php", card: "pigeonhole" },
    { term: "Averaging", def: String.raw`Some number in a list is at least the average, and some is at most the average. It is the pigeonhole principle for quantities rather than counts.`, at: "C2.4:cor-avg", card: "pigeonhole-argument" },
    { term: "Partial sums", def: String.raw`The sums $s_k=a_1+\dots+a_k$ of the first terms of a sequence. Two equal remainders among them give a block $a_{i+1}+\dots+a_j$ divisible by the modulus.`, at: "C2.4:thm-block" },
    { term: "Winning and losing positions", def: String.raw`A position of a game is losing if every move from it leads to a winning position, and winning if some move leads to a losing one. The marks are found from the end of the game.`, at: "C2.4:thm-mark", card: "backward-induction" },
    { term: "Strategy stealing", def: String.raw`A proof that the first player can force a win: a winning answer of the second player could have been played at once. It does not say which first move wins.`, at: "C2.4.7", card: "strategy-stealing" },
    { term: "Extremal principle", def: String.raw`Choosing a largest, smallest, first or last object, which exists in any finite nonempty set, and showing that it has a property or yields a smaller counterexample.`, at: "C2.4:thm-ext", card: "extremal-principle" },
    { term: "Invariant", def: String.raw`A quantity that a process never changes. Two positions with different values of an invariant cannot be reached from one another.`, at: "C2.4:def-inv", card: "invariants-coloring" },
    { term: "Monovariant", def: String.raw`A quantity that changes in only one direction under a process. A strictly decreasing nonnegative integer quantity shows that the process stops.`, at: "C2.4:def-inv", card: "monovariant" },
    { term: "Coloring argument", def: String.raw`Coloring a board or a set so that each piece or move meets the colors in a fixed way, then counting colors to show that a tiling or a position is impossible.`, at: "C2.4.4", card: "coloring-arguments" },
    { term: "Bound and construction", def: String.raw`The two halves of an extremal answer: a proof that no object does better than some value, and an object that reaches it.`, at: "C2.4.6", card: "bound-and-construct" },
    { term: "Recurrence relation", def: String.raw`An equation that gives each term of a sequence from earlier terms. With enough starting values it determines the whole sequence.`, at: "C2.5.1", card: "recursive-counting" },
    { term: "Dynamic programming", def: String.raw`Computing a count for every point of a grid or graph in an order where each value depends only on values already computed, so that nothing is counted twice.`, at: "C2.5.3", card: "walk-counting-dp" },
    { term: "Run", def: String.raw`A maximal block of equal consecutive symbols in a string. A string is determined by its first symbol and its run lengths.`, at: "C2.5:lem-runs" },
    { term: "State", def: String.raw`The part of the past that a counting or probability process needs to remember to continue: two partial objects in the same state have the same possible futures.`, at: "C2.6:def-state", card: "restricted-sequences" },
    { term: "State graph", def: String.raw`A directed graph with a vertex for each state and an arrow for each allowed transition. Counting objects becomes counting walks in it.`, at: "C2.6:def-state", card: "restricted-sequences" },
    { term: "Merging states", def: String.raw`Treating several states as one when they have the same transitions out, counted with multiplicity, which shortens a recurrence.`, at: "C2.6:thm-merge" },
    { term: "Forbidden word", def: String.raw`A string that must not appear as a block. The states for avoiding it record the longest end of the string so far that is a beginning of the forbidden word.`, at: "C2.6:thm-pattern", card: "restricted-sequences" },
    { term: "Profile", def: String.raw`The shape of the boundary of a partly tiled board, used as the state when tilings are built one column at a time.`, at: "C2.6.4", card: "tiling-a-board" },
    { term: "Transfer matrix", def: String.raw`The matrix whose $(i,j)$ entry counts the transitions from state $i$ to state $j$. Its $n$th power counts the walks of length $n$ between states.`, at: "C2.6:thm-matrix", card: "transfer-matrix-method" },
    { term: "Bounded stars and bars", def: String.raw`Counting the solutions of $x_1+\dots+x_k=n$ with upper bounds on the $x_i$: stars and bars for all solutions, minus those that break a bound, by inclusion and exclusion.`, at: "C2.7:thm-cap", card: "stars-bars-upper-bound" },
    { term: "Reflection principle", def: String.raw`The lattice paths from $A$ to $B$ that touch a line $y=x+t$ correspond one to one with the paths from the reflection of $A$ in the line to $B$: reflect each path up to its first touch.`, at: "C2.7:thm-reflect", card: "grid-paths" },
    { term: "Dyck path", def: String.raw`A lattice path of right and up steps from $(0,0)$ to $(n,n)$ that never goes above the line $y=x$.`, at: "C2.7:def-catalan", card: "catalan-numbers" },
    { term: "Catalan number", def: String.raw`$C_n=\frac1{n+1}\binom{2n}n$, the number of Dyck paths of semilength $n$ and of the structures in bijection with them, such as balanced strings of $n$ pairs of parentheses.`, at: "C2.7:thm-catalan", card: "catalan-numbers" },
    { term: "First-return decomposition", def: String.raw`Splitting a Dyck path at the first point after the start where it returns to the line $y=x$. It gives $C_{n+1}=\sum_{k=0}^{n}C_kC_{n-k}$.`, at: "C2.7:thm-catrec", card: "catalan-numbers" },
    { term: "Ballot theorem", def: String.raw`If $A$ gets $a$ votes and $B$ gets $b<a$, the probability that $A$ is strictly ahead throughout the count is $\frac{a-b}{a+b}$.`, at: "C2.7:thm-ballot", card: "ballot-problem" },
    { term: "Multinomial coefficient", def: String.raw`$\binom{n}{n_1,\dots,n_k}=\frac{n!}{n_1!\cdots n_k!}$, the number of ways to split $n$ labeled objects into groups of sizes $n_1,\dots,n_k$, or to arrange $n$ letters with these repetitions.`, at: "C2.7:thm-multi", card: "multinomial-theorem" },
    { term: "Set partition", def: String.raw`A division of a set into nonempty blocks, with no order among the blocks.`, at: "C2.7.7", card: "stirling-bell" },
    { term: "Stirling number of the second kind", def: String.raw`The number $S(n,k)$ of partitions of an $n$-element set into $k$ blocks. Then $k!\,S(n,k)$ is the number of onto functions onto $k$ values.`, at: "C2.7:def-stirling", card: "stirling-bell" },
    { term: "Bell number", def: String.raw`The number $B_n=\sum_kS(n,k)$ of partitions of an $n$-element set into any number of blocks.`, at: "C2.7:def-stirling", card: "stirling-bell" },
    { term: "Generating function", def: String.raw`The power series $\sum a_nx^n$ that records a sequence $a_0,a_1,\dots$ as its coefficients, so that operations on the series act on the whole sequence at once.`, at: "C2.8:def-gf", card: "generating-function-method" },
    { term: "Coefficient extraction", def: String.raw`Reading a count as a coefficient, $[x^n]F(x)$, and finding it by expanding, by a known series, or by evaluating at special values.`, at: "C2.8:def-gf", card: "coefficient-extraction" },
    { term: "Product rule for generating functions", def: String.raw`When an object is a combination of independent choices whose sizes add, its generating function is the product of theirs.`, at: "C2.8:thm-encode", card: "generating-function-method" },
    { term: "Rational generating function", def: String.raw`A generating function that is a ratio of two polynomials. A sequence with $a_n=c_1a_{n-1}+\dots+c_ka_{n-k}$ has one, with denominator $1-c_1x-\dots-c_kx^k$.`, at: "C2.8:thm-rational" },
    { term: "Partition of an integer", def: String.raw`A way to write a positive integer as a sum of positive integers, its parts, with order ignored. There are $p(n)$ partitions of $n$.`, at: "C2.8.4", card: "partitions" },
    { term: "Ferrers diagram", def: String.raw`A partition drawn as rows of dots, one row for each part, longest first.`, at: "C2.8.4", card: "partitions" },
    { term: "Conjugate partition", def: String.raw`The partition read from the columns of a Ferrers diagram instead of its rows. Conjugation swaps "at most $k$ parts" and "parts at most $k$".`, at: "C2.8:thm-conj", card: "partitions" },
    { term: "Law of total probability", def: String.raw`If the events $B_1,\dots,B_n$ split the outcomes, then $P(A)=\sum_iP(B_i)\,P(A\mid B_i)$.`, at: "C2.9:thm-total", card: "conditional-probability" },
    { term: "Bayes' theorem", def: String.raw`$P(B_i\mid A)=\dfrac{P(B_i)P(A\mid B_i)}{\sum_jP(B_j)P(A\mid B_j)}$: how an observation $A$ changes the probabilities of the explanations $B_i$.`, at: "C2.9:thm-bayes", card: "bayes-theorem" },
    { term: "Prior and posterior", def: String.raw`The probability of a hypothesis before an observation, and after it. Bayes' theorem turns the prior into the posterior.`, at: "C2.9.1", card: "bayes-theorem" },
    { term: "Bernoulli trials", def: String.raw`Independent repetitions of an experiment with two outcomes, success and failure, with the same probability of success each time.`, at: "C2.9.2", card: "binomial-probability" },
    { term: "Binomial distribution", def: String.raw`The distribution of the number of successes in $n$ Bernoulli trials with success probability $p$: $P(X=k)=\binom nkp^k(1-p)^{n-k}$.`, at: "C2.9:thm-binom", card: "binomial-probability" },
    { term: "Hypergeometric distribution", def: String.raw`The distribution of the number of special objects in a uniform sample drawn without replacement: $P(X=k)=\binom Kk\binom{N-K}{n-k}\big/\binom Nn$.`, at: "C2.9:thm-hyper", card: "hypergeometric" },
    { term: "Exchangeable positions", def: String.raw`In a uniformly random arrangement, every position has the same distribution, so a question about the $k$th draw can be asked about the first.`, at: "C2.9:thm-exch" },
    { term: "Uniform choice in a region", def: String.raw`Choosing a point so that the probability of landing in a part of the region is that part's share of the area (or length or volume).`, at: "C2.9:def-uniform", card: "geometric-probability" },
    { term: "Geometric distribution", def: String.raw`The distribution of the number of the trial on which the first success occurs: $P(X=k)=(1-p)^{k-1}p$, with mean $\frac1p$.`, at: "C2.9:thm-geom", card: "geometric-distribution" },
    { term: "Memoryless", def: String.raw`The property of the geometric distribution that, given no success so far, the remaining wait has the same distribution as the whole wait.`, at: "C2.9.6", card: "geometric-distribution" },
    { term: "Negative binomial distribution", def: String.raw`The distribution of the trial on which the $r$th success occurs: $P(X=k)=\binom{k-1}{r-1}p^r(1-p)^{k-r}$.`, at: "C2.9:thm-negbin" },
    { term: "Random variable", def: String.raw`A number determined by the outcome of an experiment, such as the number of heads or the time until a first six.`, at: "C2.10.1" },
    { term: "Expected value", def: String.raw`The weighted average $E[X]=\sum_xx\,P(X=x)$ of the values of a random variable, each weighted by its probability.`, at: "C2.10:def-exp", card: "expected-value" },
    { term: "Linearity of expectation", def: String.raw`$E[X+Y]=E[X]+E[Y]$ and $E[cX]=c\,E[X]$, whether or not the variables are independent.`, at: "C2.10:thm-linear", card: "expected-value" },
    { term: "Indicator variable", def: String.raw`A random variable that is $1$ when an event happens and $0$ when it does not. Its expected value is the probability of the event, so a count's expectation is a sum of probabilities.`, at: "C2.10:def-ind", card: "indicator-variables" },
    { term: "Tail-sum formula", def: String.raw`For a variable with values $0,1,2,\dots$, $E[X]=\sum_{k\ge1}P(X\ge k)$.`, at: "C2.10:thm-tail", card: "tail-sum-expectation" },
    { term: "Conditional expectation", def: String.raw`The expected value $E[X\mid B]$ computed with the probabilities given an event $B$.`, at: "C2.10:def-condexp", card: "total-expectation" },
    { term: "Law of total expectation", def: String.raw`If the events $B_i$ split the outcomes, then $E[X]=\sum_iP(B_i)\,E[X\mid B_i]$. Applied to the first step of a process, it gives first-step equations.`, at: "C2.10:thm-totalexp", card: "total-expectation" },
    { term: "First-step analysis", def: String.raw`Writing an expected value or probability for a process in terms of the same quantities after one step, which gives a system of equations, one per state.`, at: "C2.10.2", card: "states-recursion-prob" },
    { term: "Absorbing state", def: String.raw`A state of a random process that is never left once reached, such as the end of a game.`, at: "C2.10:thm-absorb", card: "states-recursion-prob" },
    { term: "Gambler's ruin", def: String.raw`A fair walk between $0$ and $n$, started at $k$, reaches $n$ before $0$ with probability $\frac kn$.`, at: "C2.10:thm-ruin", card: "gamblers-ruin" },
    { term: "Coupon collector", def: String.raw`The expected number of uniform draws needed to see all $n$ types is $n\left(1+\frac12+\dots+\frac1n\right)$.`, at: "C2.10:thm-coupon" },
    { term: "Variance", def: String.raw`The expected squared distance $\operatorname{Var}(X)=E[(X-\mu)^2]$ of a random variable from its mean $\mu$; its square root is the standard deviation.`, at: "C2.10:def-var", card: "variance-independence" },
    { term: "Covariance", def: String.raw`$\operatorname{Cov}(X,Y)=E[XY]-E[X]\,E[Y]$, which is $0$ for independent variables and is the correction term in the variance of a sum.`, at: "C2.10:def-cov", card: "variance-independence" },
    { term: "Graph", def: String.raw`A set of vertices with a set of edges, each joining two distinct vertices, with at most one edge between two vertices.`, at: "C2.11:def-graph" },
    { term: "Degree", def: String.raw`The number $\deg v$ of edges at a vertex $v$. A graph whose vertices all have the same degree is regular.`, at: "C2.11:def-graph", card: "handshake-lemma" },
    { term: "Handshake lemma", def: String.raw`The degrees of a graph add up to twice the number of edges; so the number of vertices of odd degree is even.`, at: "C2.11:thm-handshake", card: "handshake-lemma" },
    { term: "Complement of a graph", def: String.raw`The graph on the same vertices whose edges are exactly the pairs that are not edges of the original.`, at: "C2.11.1" },
    { term: "Walk, trail and path", def: String.raw`A walk follows edges from vertex to vertex; a trail is a walk that repeats no edge, and a path one that repeats no vertex.`, at: "C2.11:def-walk" },
    { term: "Cycle", def: String.raw`A closed walk of at least three edges that repeats no vertex except that it ends where it started.`, at: "C2.11:def-walk" },
    { term: "Connected graph", def: String.raw`A graph in which any two vertices are joined by a walk. The maximal connected pieces of any graph are its components.`, at: "C2.11:def-conn" },
    { term: "Euler trail", def: String.raw`A trail that uses every edge exactly once; an Euler circuit is a closed one. A connected graph has an Euler circuit exactly when every degree is even.`, at: "C2.11:thm-euler", card: "eulerian-paths" },
    { term: "Hamilton path", def: String.raw`A path through every vertex of a graph exactly once; a Hamilton cycle is a cycle through every vertex.`, at: "C2.11:def-ham" },
    { term: "Tree", def: String.raw`A connected graph with no cycle. A tree on $n$ vertices has $n-1$ edges, and a graph with no cycle (a forest) has as many components as vertices minus edges.`, at: "C2.11:def-tree", card: "tree-basics" },
    { term: "Leaf", def: String.raw`A vertex of degree $1$ in a tree. Every tree with at least two vertices has at least two leaves.`, at: "C2.11:lem-leaves", card: "tree-basics" },
    { term: "Spanning tree", def: String.raw`A tree that contains every vertex of a graph and only edges of the graph. Every connected graph has one.`, at: "C2.11:thm-spanning", card: "tree-basics" },
    { term: "Bipartite graph", def: String.raw`A graph whose vertices split into two sides with every edge joining the two sides; equivalently, a graph with no cycle of odd length.`, at: "C2.11:thm-bip", card: "graph-coloring" },
    { term: "Complete graph", def: String.raw`The graph $K_n$ on $n$ vertices with every pair joined, which has $\binom n2$ edges.`, at: "C2.11.5" },
    { term: "Proper coloring", def: String.raw`An assignment of colors to the vertices of a graph in which adjacent vertices get different colors. The least number of colors needed is the chromatic number $\chi(G)$.`, at: "C2.11:def-color", card: "graph-coloring" },
    { term: "Clique", def: String.raw`A set of vertices that are pairwise adjacent. A clique of $k$ vertices needs $k$ colors.`, at: "C2.11:def-color", card: "graph-coloring" },
    { term: "Matching", def: String.raw`A set of edges with no two sharing a vertex. A perfect matching covers every vertex.`, at: "C2.11:def-match" },
    { term: "Planar graph", def: String.raw`A graph that can be drawn in the plane with no two edges crossing. A drawing divides the plane into regions called faces.`, at: "C2.11:def-plane", card: "eulers-polyhedron-formula" },
    { term: "Euler's formula", def: String.raw`For a connected plane drawing with $V$ vertices, $E$ edges and $F$ faces, the outer face included, $V-E+F=2$.`, at: "C2.11:thm-eulerf", card: "eulers-polyhedron-formula" },
    { term: "Adjacency matrix", def: String.raw`The matrix with a $1$ in row $i$ and column $j$ when vertices $i$ and $j$ are adjacent and $0$ otherwise. Its $k$th power counts the walks of length $k$.`, at: "C2.11:def-adj" },
    { term: "Tournament", def: String.raw`A complete graph with each edge given a direction, from the winner to the loser of a game between the two players.`, at: "C2.11:def-tour", card: "round-robin-tournaments" },
    { term: "Score sequence", def: String.raw`The list of the numbers of wins of the players in a tournament. The scores of all $n$ players add up to $\binom n2$, and those of any $k$ players to at least $\binom k2$.`, at: "C2.11:thm-scores", card: "round-robin-tournaments" },
    { term: "Cyclic triangle", def: String.raw`Three players in a tournament each of whom beats one of the others: $a$ beats $b$, $b$ beats $c$, and $c$ beats $a$.`, at: "C2.11:thm-cyclic", card: "round-robin-tournaments" },
    { term: "Transitive tournament", def: String.raw`A tournament in which the players can be ranked so that each beats everyone below them; it is the tournament with no cyclic triangle.`, at: "C2.11:thm-transitive", card: "round-robin-tournaments" },
    { term: "Conjecture", def: String.raw`A statement suggested by computed cases but not yet proved. It is settled by a proof or by a counterexample.`, at: "C2.12.4", card: "small-cases-pattern" },
    { term: "Counterexample", def: String.raw`A single case in which a general statement fails, which is enough to show the statement false.`, at: "C2.12.4" }
  ],
  index: [
    { term: "absorbing state", find: String.raw`absorb` },
    { term: "absorption equations", at: ["C2.10:thm-absorb"] },
    { term: "addition principle", find: String.raw`addition principle|sum rule` },
    { term: "adjacency matrix", find: String.raw`adjacency matrix` },
    { term: "averaging", find: String.raw`averaging`, at: ["C2.4:cor-avg"] },
    { term: "balanced parentheses", find: String.raw`balanced|parenthes` },
    { term: "ballot problem", find: String.raw`ballot` },
    { term: "Bayes' theorem", find: String.raw`Bayes` },
    { term: "Bell number", find: String.raw`Bell` },
    { term: "Bernoulli trials", find: String.raw`Bernoulli` },
    { term: "best-of series", find: String.raw`best-of|best of (five|seven)|series of games|wins the series` },
    { term: "bijection", find: String.raw`bijection|one-to-one correspondence` },
    { term: "binary strings", find: String.raw`binary|bit string|strings? of (0s|zeros)|\b0\s*s and 1\s*s` },
    { term: "binomial coefficients", at: ["C2.1:thm-increasing", "C2.3.3", "C2.8.5"] },
    { term: "binomial distribution", find: String.raw`binomial distribution|binomial model|\\binom nkp\^k` },
    { term: "binomial theorem", find: String.raw`binomial theorem`, at: ["C2.8.5"] },
    { term: "bipartite graph", find: String.raw`bipartite` },
    { term: "blocks of a partition", at: ["C2.7.7"] },
    { term: "board tilings", see: "tilings" },
    { term: "bound and construction", find: String.raw`construction|construct|sharp` },
    { term: "bounded stars and bars", find: String.raw`upper bound|at most \$\d+\$ (balls|stars|in each)|bounded stars` },
    { term: "boxes and balls", see: "distributions" },
    { term: "brackets", find: String.raw`bracket` },
    { term: "Catalan numbers", find: String.raw`Catalan` },
    { term: "Catalan recurrence", find: String.raw`first return|first-return` },
    { term: "casework", find: String.raw`casework`, at: ["C2.1.4"] },
    { term: "cells of a grid", find: String.raw`\bcells?\b` },
    { term: "chessboard coloring", find: String.raw`chessboard|checkerboard|like a chess` },
    { term: "chords of a circle", find: String.raw`chords?\b` },
    { term: "chromatic number", find: String.raw`chromatic` },
    { term: "circular arrangements", find: String.raw`round table|around a (circle|table)|circular`, at: ["C2.3.4", "C2.5.2"] },
    { term: "classes under symmetry", find: String.raw`rotation|reflection|symmetr` },
    { term: "clique", find: String.raw`clique` },
    { term: "closed walks", find: String.raw`closed walk` },
    { term: "coefficient extraction", find: String.raw`\[x\^|coefficient of` },
    { term: "coins", find: String.raw`\bcoins?\b` },
    { term: "coloring arguments", find: String.raw`color(ing)? (argument|count)|colou?r the (board|squares|cells)|checkerboard|chessboard`, at: ["C2.4.4"] },
    { term: "colorings of a ring", find: String.raw`ring` },
    { term: "colorings of a graph", find: String.raw`proper coloring|properly colored` },
    { term: "committee–chair identity", find: String.raw`committee.chair`, at: ["C2.3:thm-chair"] },
    { term: "complement form", find: String.raw`complement form`, at: ["C2.2:cor-none"] },
    { term: "complement of a graph", at: ["C2.11.1"] },
    { term: "complementary counting", find: String.raw`complementary|count the complement`, at: ["C2.2.3"] },
    { term: "complete bipartite graph", find: String.raw`complete bipartite|K_\{\d,\d\}` },
    { term: "complete graph", find: String.raw`complete graph|K_\d|K_n` },
    { term: "components", find: String.raw`component` },
    { term: "compositions", find: String.raw`composition` },
    { term: "conditional expectation", find: String.raw`conditional expectation|E\[[^\]]*\\mid` },
    { term: "conditional probability", find: String.raw`conditional probabilit|P\([^)]*\\mid` },
    { term: "conjecture", find: String.raw`conjectur` },
    { term: "conjugate partition", find: String.raw`conjugat` },
    { term: "connected graph", find: String.raw`connected`, at: ["C2.11:def-conn"] },
    { term: "convolution", find: String.raw`convolution` },
    { term: "counterexample", find: String.raw`counterexample`, at: ["C2.12.4"] },
    { term: "counting by contributions", find: String.raw`contribut` },
    { term: "counting figures", find: String.raw`triangles|rectangles|squares in` },
    { term: "coupon collector", find: String.raw`coupon` },
    { term: "covariance", find: String.raw`covarian|\\operatorname\{Cov\}` },
    { term: "cycle (graph)", at: ["C2.11.2", "C2.11.4"] },
    { term: "cycles of a permutation", at: ["C2.3.6"] },
    { term: "cyclic triangle", find: String.raw`cyclic triangle` },
    { term: "degree", find: String.raw`\bdegrees?\b|\\deg` },
    { term: "degree sequence", find: String.raw`degree sequence|degrees are` },
    { term: "derangements", find: String.raw`derange|D_\{?n|D_\d` },
    { term: "dice", find: String.raw`\bdice\b|\bdie\b` },
    { term: "digit sums", find: String.raw`digit sum|sum of (the|its) digits` },
    { term: "digits", find: String.raw`\bdigits?\b` },
    { term: "distributions", find: String.raw`distribut` },
    { term: "divisibility counts", find: String.raw`divisible by|multiples? of` },
    { term: "dominoes", find: String.raw`domino` },
    { term: "double counting", find: String.raw`double count|counted twice|two ways` },
    { term: "Dyck paths", find: String.raw`Dyck` },
    { term: "dynamic programming", find: String.raw`dynamic programming|point by point|cell by cell` },
    { term: "edges and vertices", find: String.raw`\bedges?\b` },
    { term: "Euler circuit", find: String.raw`Euler (circuit|trail)` },
    { term: "Euler's formula", find: String.raw`Euler's formula|V-E\+F` },
    { term: "Euler's function", find: String.raw`\\varphi|Euler's function|totient` },
    { term: "exactly k of the sets", at: ["C2.2:thm-exactly"] },
    { term: "exchangeable positions", at: ["C2.9:thm-exch"] },
    { term: "expected value", find: String.raw`expected value|expectation|E\[` },
    { term: "extremal principle", find: String.raw`extremal|largest|smallest` },
    { term: "faces of a plane drawing", find: String.raw`\bfaces?\b` },
    { term: "Ferrers diagram", find: String.raw`Ferrers` },
    { term: "Fibonacci numbers", find: String.raw`Fibonacci|F_\{?n|F_\d` },
    { term: "first-step analysis", at: ["C2.10.2", "C2.10.3", "C2.10.5"] },
    { term: "fixed points", find: String.raw`fixed point|fixes` },
    { term: "floor function", find: String.raw`\\lfloor|floor` },
    { term: "forbidden word", find: String.raw`forbidden (word|pattern|block)`, at: ["C2.6:thm-pattern"] },
    { term: "forest", find: String.raw`forest` },
    { term: "functions, counting", find: String.raw`functions? from|onto|surjecti` },
    { term: "gambler's ruin", find: String.raw`ruin|gambler` },
    { term: "games, winning and losing positions", find: String.raw`losing (size|position)s?|winning strateg` },
    { term: "gap method", find: String.raw`gap method|no two consecutive`, at: ["C2.3:thm-shift"] },
    { term: "generating functions", find: String.raw`generating function` },
    { term: "geometric distribution", find: String.raw`geometric distribution|first success|waiting` },
    { term: "geometric probability", find: String.raw`area|uniform(ly)? (point|at random in)|region` },
    { term: "geometric series", find: String.raw`geometric series|\\frac1\{1-x\}` },
    { term: "graph", find: String.raw`\bgraphs?\b` },
    { term: "greedy coloring", find: String.raw`greedy` },
    { term: "grid paths", find: String.raw`lattice path|grid path|up and right|right and up|right or up|up or right`, at: ["C2.6.5"] },
    { term: "Hall's condition", find: String.raw`Hall|neighbor count` },
    { term: "Hamilton cycle", find: String.raw`Hamilton` },
    { term: "handshake lemma", find: String.raw`handshake` },
    { term: "hockey-stick identity", find: String.raw`hockey` },
    { term: "hypergeometric distribution", find: String.raw`hypergeometric|without replacement` },
    { term: "inclusion and exclusion", find: String.raw`inclusion[–-]exclusion|inclusion and exclusion`, at: ["C2.2.1", "C2.2.2", "C2.2.3"] },
    { term: "independent events", at: ["C2.9.2", "C2.10.4"] },
    { term: "indicator variables", find: String.raw`indicator|\\mathbf 1` },
    { term: "induction", find: String.raw`induction` },
    { term: "invariant", find: String.raw`invariant` },
    { term: "involutions", find: String.raw`involution` },
    { term: "knights, kings and rooks", find: String.raw`\b(rooks?|kings?|knights?|queens?)\b` },
    { term: "lattice paths", see: "grid paths" },
    { term: "law of total expectation", find: String.raw`total expectation` },
    { term: "law of total probability", find: String.raw`total probability` },
    { term: "leaf", find: String.raw`\blea(f|ves)\b` },
    { term: "lexicographic order", find: String.raw`lexicographic|dictionary order|alphabetical` },
    { term: "linearity of expectation", find: String.raw`linearity` },
    { term: "matchings", find: String.raw`matching` },
    { term: "memoryless property", find: String.raw`memoryless` },
    { term: "merging states", find: String.raw`merg` },
    { term: "monovariant", find: String.raw`monovariant` },
    { term: "multinomial coefficient", find: String.raw`multinomial` },
    { term: "multiplication principle", find: String.raw`multiplication principle|product rule` },
    { term: "negative binomial distribution", find: String.raw`negative binomial|\$r\$th success` },
    { term: "nonnegative integer solutions", find: String.raw`nonnegative integer|stars and bars` },
    { term: "odd cycles", find: String.raw`odd cycle|odd length` },
    { term: "onto functions", find: String.raw`onto|surjecti` },
    { term: "order of a permutation", find: String.raw`order of (a|the) permutation|least common multiple of (its|the) cycle` },
    { term: "orbit counting", see: "classes under symmetry" },
    { term: "parity", find: String.raw`parity|\beven\b|\bodd\b` },
    { term: "partial sums", find: String.raw`partial sum|prefix sum|running (sum|total)` },
    { term: "partitions of an integer", find: String.raw`partitions? of \$?\d|partitions? of \$n|p\(n\)|\bparts?\b` },
    { term: "partitions of a set", find: String.raw`set partition|partitions? of (a|an|the) (set|\$n\$-element)|Stirling` },
    { term: "Pascal's rule", find: String.raw`Pascal` },
    { term: "path (graph)", at: ["C2.11:def-walk", "C2.11.2"] },
    { term: "permutations", find: String.raw`permutation` },
    { term: "pigeonhole principle", find: String.raw`pigeonhole` },
    { term: "planar graph", find: String.raw`planar|plane drawing` },
    { term: "position weights", find: String.raw`position|place value|units digit|tens digit` },
    { term: "posterior probability", find: String.raw`posterior` },
    { term: "prior probability", find: String.raw`\bprior\b` },
    { term: "probability tree", find: String.raw`probability tree|tree diagram` },
    { term: "profile", find: String.raw`profile` },
    { term: "proof by contradiction", find: String.raw`contradiction`, at: ["C2.12.4"] },
    { term: "random variable", find: String.raw`random variable` },
    { term: "random walk", find: String.raw`random walk`, at: ["C2.10.3"] },
    { term: "rational generating function", find: String.raw`rational function|rational generating` },
    { term: "recurrence relation", find: String.raw`recurrence|recursion|recursive` },
    { term: "reflection principle", find: String.raw`reflection principle|reflect` },
    { term: "regions of a disk", find: String.raw`regions`, at: ["C2.12:thm-regions"] },
    { term: "regular graph", find: String.raw`regular` },
    { term: "remainders", find: String.raw`remainder|modulo|\\pmod|\\equiv` },
    { term: "restricted positions", at: ["C2.2.6"] },
    { term: "roots of unity filter", find: String.raw`roots? of unity|x=-1` },
    { term: "runs", find: String.raw`\bruns?\b` },
    { term: "sampling with and without replacement", find: String.raw`replacement` },
    { term: "score sequence", at: ["C2.11:thm-scores"] },
    { term: "sets, counting subsets", find: String.raw`subsets?` },
    { term: "small cases", find: String.raw`small cases|small values|table of|first few` },
    { term: "spanning tree", find: String.raw`spanning` },
    { term: "standard deviation", find: String.raw`standard deviation` },
    { term: "stars and bars", find: String.raw`stars and bars` },
    { term: "state", find: String.raw`\bstates?\b` },
    { term: "state graph", find: String.raw`state graph` },
    { term: "Stirling numbers of the second kind", find: String.raw`Stirling|S\(n,k\)` },
    { term: "strategy stealing", find: String.raw`strategy stealing` },
    { term: "strings", find: String.raw`\bstrings?\b|\bwords?\b` },
    { term: "symmetry in probability", find: String.raw`by symmetry`, at: ["C2.9.3"] },
    { term: "tail-sum formula", at: ["C2.10:thm-tail"] },
    { term: "telescoping", find: String.raw`telescop` },
    { term: "tilings", find: String.raw`tiling|tiled|tiles` },
    { term: "tournament", find: String.raw`tournament` },
    { term: "trace", find: String.raw`\\operatorname\{tr\}|trace` },
    { term: "trail", find: String.raw`\btrails?\b` },
    { term: "transfer matrix", find: String.raw`transfer matrix` },
    { term: "transitions", find: String.raw`transition` },
    { term: "transitive tournament", find: String.raw`transitive` },
    { term: "tree (graph)", find: String.raw`\btrees?\b` },
    { term: "tree diagram", at: ["C2.1.2"] },
    { term: "uniform distribution", find: String.raw`uniform` },
    { term: "Vandermonde's identity", find: String.raw`Vandermonde` },
    { term: "variance", find: String.raw`variance|\\operatorname\{Var\}` },
    { term: "Venn diagram", find: String.raw`Venn|region of the diagram` },
    { term: "waiting time", find: String.raw`waiting|wait\b|until` },
    { term: "walks", find: String.raw`\bwalks?\b` },
    { term: "weighted average", find: String.raw`weighted` },
    { term: "anagrams", see: "arrangements of letters" },
    { term: "arrangements of letters", find: String.raw`rearrange|anagram|letters of`, at: ["C2.7.4"] },
    { term: "binomial identities", at: ["C2.3.3", "C2.8.5"] },
    { term: "cubes", find: String.raw`\bcubes?\b` },
    { term: "partitions into distinct parts", find: String.raw`distinct parts`, at: ["C2.8:thm-euler"] },
    { term: "partitions into odd parts", find: String.raw`odd parts`, at: ["C2.8:thm-euler"] },
    { term: "equally likely outcomes", find: String.raw`equally likely` },
    { term: "greatest common divisor", find: String.raw`\\gcd|greatest common` },
    { term: "harmonic numbers", find: String.raw`harmonic` },
    { term: "least common multiple", find: String.raw`operatorname\{lcm\}|least common multiple` },
    { term: "lattice points", find: String.raw`lattice point` },
    { term: "multisets", find: String.raw`multiset` },
    { term: "occupied boxes", find: String.raw`occupied|occupancy|empty box`, at: ["C2.10:thm-occ"] },
    { term: "vertices of odd degree", find: String.raw`odd degree`, at: ["C2.11:cor-odd"] },
    { term: "pairing strategy", find: String.raw`pairing|partner` },
    { term: "primes", find: String.raw`\bprimes?\b` },
    { term: "random permutation", find: String.raw`random permutation|random order`, at: ["C2.10:thm-fixed"] },
    { term: "relatively prime", find: String.raw`relatively prime|coprime` },
    { term: "seating problems", find: String.raw`\bseat` },
    { term: "games and strategies", find: String.raw`strategy|winning|the game` },
    { term: "uniform overcounting", find: String.raw`overcount`, at: ["C2.3.4"] },
    { term: "urn models", find: String.raw`\burns?\b|\bbag\b` },
    { term: "decks of cards", find: String.raw`\bdeck\b|\bcards?\b` },
    { term: "increasing sequences", find: String.raw`increasing`, at: ["C2.1:thm-increasing"] },
    { term: "likelihood", find: String.raw`likelihood` },
    { term: "nonattacking placements", find: String.raw`attack` },
    { term: "divisors, counting", find: String.raw`divisors?` },
    { term: "polyhedra", find: String.raw`polyhedr` },
    { term: "polygons", find: String.raw`polygon|hexagon|octagon|pentagon` },
    { term: "staircases", find: String.raw`staircase|stairs` },
    { term: "triangulations of a polygon", find: String.raw`triangulat` },
    { term: "uncorrelated variables", find: String.raw`uncorrelated` },
    { term: "Bertrand's paradox", at: ["C2.9:ex-bertrand"] },
    { term: "vote counting", find: String.raw`\bvotes?\b|election` },
    { term: "matrix powers", find: String.raw`T\^|A\^k|matrix power|powers? of (the )?matrix` },
    { term: "random sums", at: ["C2.10:thm-randsum"] },
    { term: "mountain ranges", find: String.raw`mountain` },
    { term: "evaluating a generating function", find: String.raw`x=1|x=-1`, at: ["C2.8:thm-eval"] },
    { term: "labeled and unlabeled objects", find: String.raw`labeled|unlabeled|indistinguishable|identical` },
    { term: "triangles in a graph", at: ["C2.11:cor-trace", "C2.11.8"] },
    { term: "transpositions", find: String.raw`transposition|swap` },
    { term: "rooted tree", find: String.raw`rooted|root\b` },
    { term: "distance in a graph", find: String.raw`distance`, at: ["C2.11:def-conn"] },
    { term: "shortest path", find: String.raw`shortest path` },
    { term: "zero-sum blocks", find: String.raw`Ginzburg|zero-sum|divisible by \$n\$`, at: ["C2.4:thm-block"] },
    { term: "sum-free sets", find: String.raw`sum-free` },
    { term: "tilings of a 3 by n board", find: String.raw`3\\times n|\$3\\times|tromino`, at: ["C2.6.4"] },
    { term: "birthday problem", find: String.raw`birthday` },
    { term: "at least one", find: String.raw`at least one` },
    { term: "false positives", find: String.raw`false positive|test is positive|positive test` },
    { term: "round-robin tournament", find: String.raw`round-robin|round robin` },
    { term: "knockout tournament", find: String.raw`knockout|bracket` },
    { term: "king of a tournament", find: String.raw`\bking` },
    { term: "Euler trail", see: "Euler circuit" },
    { term: "Hamilton path", see: "Hamilton cycle" },
    { term: "surjections", see: "onto functions" },
    { term: "fixed-point-free permutations", see: "derangements" },
    { term: "expectation", see: "expected value" },
    { term: "mean", see: "expected value" },
    { term: "Landau's condition", see: "score sequence" },
    { term: "two-coloring", see: "bipartite graph" },
    { term: "Dirichlet's box principle", see: "pigeonhole principle" },
    { term: "first-return decomposition", see: "Catalan recurrence" },
    { term: "independence", see: "independent events" },
    { term: "graph coloring", see: "colorings of a graph" },
    { term: "probability of a union", see: "inclusion and exclusion" },
    { term: "recursion", see: "recurrence relation" },
    { term: "sharp bound", see: "bound and construction" },
    { term: "necklaces", see: "circular arrangements" },
    { term: "orbits", see: "classes under symmetry" },
    { term: "first success", see: "geometric distribution" },
    { term: "Euler characteristic", see: "Euler's formula" },
    { term: "totient", see: "Euler's function" },
    { term: "ranking players", see: "transitive tournament" },
    { term: "permutation cycles", see: "cycles of a permutation" },
    { term: "parentheses", see: "balanced parentheses" }
  ]
};
