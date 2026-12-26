// Number Theory III: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (AUTHORING-STANDARD §15.1, on the model of number-theory-2/matter.js). The back
// matter's other pages (the theorem and formula index, the references) and the index's links are generated
// from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every location
// here, and tools/curriculum/verify/n3_front.py every self-check answer.
//
// Locations ("at"): "N3.7" a chapter, "N3.7.3" a section, "N3.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["number-theory-3"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Number Theory III is the third volume of the number theory course. Number Theory II built the tools of competition number theory: inverses and the Chinese remainder theorem, orders and primitive roots, the totient and other multiplicative functions, valuations of factorials and binomial coefficients, squares modulo $n$ and sums of squares, Diophantine equations and Pell's equation, and the digits of fractions in any base. This volume is for the harder half of the AIME and for the number theory rounds of HMMT, PUMaC, SMT, CMIMC, BMT and ARML, where a problem uses several of those tools at once and asks for an exact answer that no tool gives by itself.

### What changes at this level

A Number Theory II problem usually needs one theorem applied well. A Number Theory III problem is hard for three further reasons, and the book is built around them.

- __The conditions do not fit one modulus.__ Moduli share factors, a divisor is unknown, a coefficient is not a unit, or the answer is a fraction known only by its residue. Chapter N3.1 merges such conditions exactly, and the later chapters keep doing so.
- __Existence is not enough: the exact structure is asked for.__ Not "the order divides $\varphi(m)$" but the exact order; not "$p$ divides $\binom nk$" but the exact valuation; not "the equation has solutions" but all of them, in chains, with a proof that no other chain exists. The answer is a count or an extreme, and a count is wrong if one case is missed.
- __An infinite search must be made finite, and then done.__ A bound, a descent, a seed in a box, a table of least representatives or a period reduces the question to finitely many cases. The reduction is a proof only when its boundary cases are counted, and the finite search still has to be carried out carefully.

### The idea of the book

The nine chapters form one course.

- __Congruence structure__ (Chapters N3.1 to N3.3): merging conditions with shared factors and reconstructing fractions; the exact onset and period of powers, towers and sampled sequences; and exact valuations, with orders and solutions lifted from $p$ to $p^k$.
- __Counting prime by prime__ (Chapters N3.4 and N3.5): divisor sums run forwards and backwards, sums over $n\le N$ reversed and split, and Möbius inversion; then quadratic residues, point counts modulo $p$, roots modulo $p^k$ and quadratic reciprocity.
- __Equations__ (Chapters N3.6 and N3.7): families of solutions with exact endpoints, reciprocal equations, rational parametrizations, Vieta descent and least representatives; then norms, the fundamental unit, seeds and the sequences that Pell chains produce.
- __Digits and floors__ (Chapters N3.8 and N3.9): carries as unknowns, rotations of digit blocks, counting by a running remainder and unknown bases; then floor sums by the Euclidean algorithm, fractions in a window, blocks of equal quotients, and a closing laboratory.

Later chapters return to earlier results with new tools and name the first home of each fact. The orders of Chapter N3.2 are lifted to prime powers in Chapter N3.3 and become the periods of digit blocks in Chapter N3.8. The lattice-point proof of quadratic reciprocity in Chapter N3.5 is a floor sum, and Chapter N3.9 evaluates such sums in general. The least representatives of Chapter N3.6 are used again in Chapter N3.9 for pieces given by a formula.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of the harder ones come from past contests, chiefly the AIME, HMMT, PUMaC, SMT, CMIMC, BMT and ARML, with others from the AMC and AHSME, the Lehigh, UMD and Duke contests and Girls in Math at Yale. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them by contest and year. Every answer key was recomputed independently; where a printed key was wrong, the book gives the correct answer, and the grading note on the problem's page in the app explains the difference. After the last chapter, the {{go:back/review|Number Theory III Review}} mixes problems that need two or more chapters at once.

The book assumes Number Theory II and the parts of the other second volumes listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in number theory, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1800 | __Too early.__ Most Practice Problems would be out of reach. Read Number Theory II first; this book uses all of it. |
| 1800 to 2100 | __A stretch.__ You solve AMC 12 number theory, but proofs about primes are new. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 2100 to 2600 | __The best fit.__ You solve the first half of AIME number theory and can follow a written proof. Read everything, and work most of the problems. |
| 2600 to 2900 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2900 | __Probably too easy.__ Lifting the exponent, quadratic residues and Vieta jumping are already routine. Work on olympiad number theory; use this book as a reference. |

Half of the contest problems in this book are rated between 2100 and 2800; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in number theory, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra III.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A question that the methods of Number Theory II answer only partly, the chapter's plan, and a list headed "What you need" that names the earlier results the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements with their proofs, worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, with reference cards for the facts it uses most.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it first, then read the solution and notice what signaled the method and how the answer was checked. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone. The later ones often need an earlier chapter as well. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section or method a problem needs: choosing it is the exercise. |
| Challenge Problem | Harder problems, mostly from the AIME and the tournaments, in rising difficulty | Expect to spend real time on each, and to try more than one route. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter N3.7. Theorems and other numbered statements share one count ("Theorem 7.2"), and figures have their own ("Figure 7.1").

### Exact answers need exact cases

Most solutions in this book end with a count or an extreme, and most wrong answers in this subject are off by a boundary case: a solution with $x=y$ counted twice or not at all, a residue class that is empty, an exponent below the onset of a cycle, a point on the line when the inequality is strict. The solutions name such cases when they arise. When you check your own work, test the smallest cases by hand: compute the powers, list the residues, run the search for small parameters. A formula that disagrees with a small case is wrong, however reasonable its derivation looked.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. A hint is a question or a pointer, never a step of the solution. Open one only after a real attempt, and the second only if the first was not enough. Examples and Checkpoints never have hints.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type a fraction as 32/55, and a large number in full, as 191999. Any equivalent form is accepted. When a problem asks for several values, type them separated by commas, in any order. A multiple-choice problem from a contest takes its letter, an AIME problem takes its integer, and a problem that asks for $m+n$ takes that sum.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapter N3.1 comes first: Chapters N3.2 and N3.6 merge residue conditions, and most later chapters split a modulus into coprime parts.
- Chapter N3.2 (orders and periods) is used by Chapters N3.3, N3.6 and N3.7.
- Chapter N3.3 (valuations and lifting) is used by Chapter N3.5 for roots modulo $p^k$ and by Chapter N3.6 for exponential equations.
- Chapter N3.4 (divisor sums) is used by the primitive words of Chapter N3.8 and the fraction counts of Chapter N3.9.
- Chapter N3.6 comes before Chapter N3.7, and its least representatives return in Chapter N3.9.
- Chapter N3.9 ends with a laboratory that assumes the whole volume.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Number Theory II, two facts from Number Theory I, and parts of Algebra II and Combinatorics II. Each chapter's Introduction lists the main results that chapter uses; this page collects them, with the self-check after it to help you decide where to start.

### From Number Theory II

- Inverses, the Chinese remainder theorem and the number of solutions of a congruence modulo a product (N2.1).
- Orders, the theorems of Fermat and Euler, and the eventual periodicity of powers (N2.2).
- Wilson's theorem, the product of the units, and primitive roots (N2.3).
- Euler's totient and multiplicative functions, $\tau$ and $\sigma$, and $\sum_{d\mid n}\varphi(d)=n$ (N2.4).
- Valuations: Legendre's formula for $v_p(n!)$, Kummer's carries for $v_p\binom nk$, and the lifting of the exponent (N2.5).
- Squares modulo $n$: at most two roots modulo a prime, and squares as an obstruction (N2.6).
- Sums of two squares, Pythagorean triples and the rational points of a conic (N2.7).
- Diophantine equations by factoring and bounding, the two-coin problem, and Pell's equation by norms (N2.8).
- Continued fractions and the least solution of Pell's equation (N2.9).
- Decimal periods as orders, divisibility tests, and expansions in any base (N2.10).

### From the other volumes

- The number of multiples of $d$ up to $N$ (N1.1.4), and the integer solutions of $ax+by=n$ (N1.8).
- The sum and product of the roots of a quadratic (A1.5), the floor function and its identities (A2.7), and the inequality of arithmetic and geometric means (A2.11).
- Inclusion and exclusion (C2.2), Vandermonde's identity (C2.3), linear recurrences, states and the Fibonacci numbers (C2.5), and the Catalan numbers (C2.7).

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter N3.1. If one goes wrong, its solution names the chapter of Number Theory II to review; a reader who misses several should finish those chapters first.

{{item:pre-crt}}

{{item:pre-order}}

{{item:pre-euler}}

{{item:pre-wilson}}

{{item:pre-phi}}

{{item:pre-kummer}}

{{item:pre-sqrt}}

{{item:pre-twosq}}

{{item:pre-pell}}

{{item:pre-period}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

Number Theory II's notation is used without change: $a\mid b$, $\gcd$ and $\operatorname{lcm}$, $a\equiv b\pmod m$ and $a\bmod m$, $\operatorname{ord}_m(a)$, $\varphi$, $\tau$, $\sigma$, $v_p$, $s_b(n)$, $\lfloor x\rfloor$ and $\lceil x\rceil$, $(d_k\dots d_0)_b$ and continued fractions. This volume adds the following.

| Notation | Meaning |
|---|---|
| $p^e\parallel m$ | $p^e$ divides $m$ exactly: $p^e\mid m$ and $p^{e+1}\nmid m$ |
| onset $s$, period $t$ | For an eventually periodic sequence: the first index from which it repeats, and the least length of the repeat |
| $\lambda(m)$ | The Carmichael exponent: the least $e\ge1$ with $a^e\equiv1\pmod m$ for every unit $a$ |
| $\mathrm{u}_p(n)$ | The unit part of $n!$ at $p$: $\frac{n!}{p^{v_p(n!)}}$ modulo $p$ |
| $H_n$ | The harmonic number $1+\frac12+\dots+\frac1n$ |
| $\mu(n)$ | The Möbius function: $(-1)^r$ if $n$ is a product of $r$ distinct primes, and $0$ if $n$ has a square factor |
| $\left(\frac ap\right)$ | The Legendre symbol modulo an odd prime $p$: $0$, $1$ or $-1$ as $a$ is $\equiv0$, a nonzero square, or not a square |
| $\bar\alpha$; $N(\alpha)$ | For $\alpha=x+y\sqrt D$: the conjugate $x-y\sqrt D$, and the norm $\alpha\bar\alpha=x^2-Dy^2$ |
| $\varepsilon$; $\varepsilon_1$ | A unit $x+y\sqrt D$ of norm $\pm1$; the least norm-one unit greater than $1$ |
| $F_n$; $z(M)$ | The Fibonacci numbers, $F_1=F_2=1$; the least $k\ge1$ with $M\mid F_k$ |
| $S(n)$, $A(n)$ | The digit sum and the alternating digit sum $d_0-d_1+d_2-\cdots$ of $n$ in base $10$ |
| $\underline a\,\underline b\,\underline c$ | The numeral with digits $a$, $b$, $c$, as opposed to the product $abc$ |
| $f(a,b,m,n)$ | The floor sum $\sum_{x=0}^{n-1}\left\lfloor\frac{ax+b}m\right\rfloor$ |

### Conventions

- __Residues.__ "Modulo $m$" means modulo a positive integer $m\ge2$. A residue is a class of integers, written by its member from $0$ to $m-1$ unless a signed residue (from $-\frac m2$ to $\frac m2$) is said; a count of solutions modulo $m$ counts classes, not integers.
- __Units.__ A unit modulo $m$ is a residue coprime to $m$. Orders, generators and the Carmichael exponent are defined only for units. In Chapter N3.7, a unit is a number $x+y\sqrt D$ of norm $\pm1$; the chapter says which meaning it uses.
- __Primes__ are positive. Unless a problem says otherwise, $p$ and $q$ denote primes and "an odd prime" excludes $2$.
- __Solutions__ of a Diophantine equation are integers, and the problem says whether they must be positive or nonnegative. A pair $(x,y)$ is ordered unless the problem says otherwise.
- __Results are cited by name__ in the text ("the onset and period theorem"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section N3.7.3" is the third section of Chapter N3.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count, and figures have their own.
- __References to other volumes__ use their codes: "N2.5.3" is Number Theory II, Chapter 5, Section 3, and "C2.7" is Combinatorics II, Chapter 7.
- __Answers__ are exact. A remainder is the least nonnegative one, a fraction is in lowest terms, and a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/n3_front.py).
  items: {
    "pre-crt": { kind: "checkpoint",
      q: String.raw`Find the least positive integer $x$ with $x\equiv2\pmod5$, $x\equiv3\pmod7$ and $x\equiv3\pmod4$.`,
      answer: "87",
      solution: String.raw`The first two conditions give $x\equiv17\pmod{35}$, since $17=3\cdot5+2=2\cdot7+3$ (N2.1). The candidates $17,52,87$ leave remainders $1,0,3$ modulo $4$, so $x=87$. By the Chinese remainder theorem the answer is unique modulo $140$.` },
    "pre-order": { kind: "checkpoint",
      q: String.raw`Find the order of $2$ modulo $41$.`,
      answer: "20",
      solution: String.raw`The order divides $40$ (N2.2). $2^{10}=1{,}024=25\cdot41-1\equiv-1$, so $2^{20}\equiv1$ and $2^{10}\not\equiv1$. The divisors of $20$ other than $20$ divide $10$ or $4$, and $2^4=16\not\equiv1$, so the order is $20$.` },
    "pre-euler": { kind: "checkpoint",
      q: String.raw`Find the last two digits of $3^{2026}$.`,
      answer: "29", prompt: "Enter the last two digits as a number from 0 to 99.",
      solution: String.raw`$\varphi(100)=40$ and $\gcd(3,100)=1$, so $3^{40}\equiv1\pmod{100}$ by Euler's theorem (N2.2). Since $2026\equiv26\pmod{40}$, $3^{2026}\equiv3^{26}=3^{20}\cdot3^6$. In fact $3^{20}\equiv1$: $3^5=243\equiv43$, $43^2=1849\equiv49$, $49^2=2401\equiv1$. So $3^{2026}\equiv3^6=729\equiv29$.` },
    "pre-wilson": { kind: "checkpoint",
      q: String.raw`Find the remainder when $15!$ is divided by $17$.`,
      answer: "1",
      solution: String.raw`By Wilson's theorem (N2.3), $16!\equiv-1\pmod{17}$. Since $16\equiv-1$, $15!\cdot(-1)\equiv-1$, so $15!\equiv1$.` },
    "pre-phi": { kind: "checkpoint",
      q: String.raw`How many integers from $1$ to $360$ are coprime to $360$?`,
      answer: "96",
      solution: String.raw`$360=2^3\cdot3^2\cdot5$, so $\varphi(360)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$ (N2.4).` },
    "pre-kummer": { kind: "checkpoint",
      q: String.raw`Find the exponent of $2$ in $\binom{2026}{1013}$.`,
      answer: "8",
      solution: String.raw`By Kummer's theorem (N2.5), the exponent is the number of carries when $1013$ is added to itself in base $2$. Doubling shifts the binary digits, and each $1$ digit of $1013=1111110101_2$ produces one carry, so the exponent is the number of ones, $8$. Equivalently, $v_2\binom{2n}n=s_2(n)$.` },
    "pre-sqrt": { kind: "checkpoint",
      q: String.raw`Find all $x$ with $0\le x\le12$ and $x^2\equiv10\pmod{13}$.`,
      answer: "6, 7", prompt: "Enter the values separated by commas.",
      solution: String.raw`$6^2=36=2\cdot13+10$, so $x=6$ works, and so does $-6\equiv7$. A quadratic congruence modulo a prime has at most two roots (N2.6), so these are all.` },
    "pre-twosq": { kind: "checkpoint",
      q: String.raw`How many ordered pairs $(a,b)$ of positive integers satisfy $a^2+b^2=65$?`,
      answer: "4",
      solution: String.raw`$65=5\cdot13$, a product of two primes $\equiv1\pmod4$ (N2.7). Checking $a=1,\dots,8$ gives $65=1+64=16+49$, so the pairs are $(1,8)$, $(8,1)$, $(4,7)$ and $(7,4)$.` },
    "pre-pell": { kind: "checkpoint",
      q: String.raw`Find the least positive integer $x$ for which $x^2-7y^2=1$ has a solution in positive integers $y$.`,
      answer: "8",
      solution: String.raw`For $y=1,2,3$ the values $7y^2+1$ are $8$, $29$ and $64=8^2$. So the least solution is $(8,3)$ (N2.8, N2.9). The continued fraction $\sqrt7=[2;\overline{1,1,1,4}]$ gives the same: the convergent $\frac83$ before the end of the first period.` },
    "pre-period": { kind: "checkpoint",
      q: String.raw`How many digits are in the repeating block of the decimal expansion of $\frac1{41}$?`,
      answer: "5",
      solution: String.raw`The length is the order of $10$ modulo $41$ (N2.10). It divides $40$; $10^2=100\equiv18$, $10^4\equiv18^2=324\equiv37\equiv-4$, and $10^5\equiv-40\equiv1$. Since $5$ is prime and $10\not\equiv1$, the order is $5$: $\frac1{41}=0.\overline{02439}$.` }
  },

  glossary: [
    { term: "Merged residue conditions", def: String.raw`Conditions $x\bmod m_1\in R_1$ and $x\bmod m_2\in R_2$ combined into one condition modulo $\operatorname{lcm}(m_1,m_2)$. A pair of classes combines exactly when the two agree modulo $\gcd(m_1,m_2)$.`, at: "N3.1:merge", card: "crt" },
    { term: "Count of merged classes", def: String.raw`The number of classes modulo $\operatorname{lcm}(m_1,m_2)$ satisfying both conditions: the sum over residues $c$ modulo $\gcd(m_1,m_2)$ of the products $n_1(c)\,n_2(c)$ of the numbers of allowed classes lying over $c$.`, at: "N3.1:count", card: "crt-solution-counting" },
    { term: "Elimination of the variable", def: String.raw`Combining two polynomial expressions in $n$ with polynomial multipliers until a nonzero constant $R$ remains. Every common divisor of the two values then divides $R$.`, at: "N3.1:elim", card: "reduce-divisibility-constant" },
    { term: "Canceling a factor", def: String.raw`The rule $ka\equiv kb\pmod m\iff a\equiv b\pmod{m/\gcd(k,m)}$. A factor that is not a unit can be canceled only by shrinking the modulus.`, at: "N3.1:cancel" },
    { term: "Rational reconstruction", def: String.raw`Recovering a fraction $\frac ab$ from its residue modulo $m$. With $|a|\le A$ and $b\le B$ the fraction is unique when $2AB<m$.`, at: "N3.1:recon" },
    { term: "Root set", def: String.raw`The set of residues modulo $m$ that solve a polynomial congruence. An integer solves the congruence exactly when its residue lies in this set.`, at: "N3.1.1", card: "hensel-lifting" },
    { term: "Nonunit", def: String.raw`A residue that shares a factor with the modulus and therefore has no inverse. Counts modulo a prime power treat units and nonunits separately.`, at: ["N3.1.4", "N3.4.1"], card: "modular-inverse" },
    { term: "Onset and period", def: String.raw`For an eventually periodic sequence, the first index from which it repeats and the least length of the repeat. For $a^n$ modulo $m$ the onset comes from the primes of $m$ that divide $a$, and the period is the order of $a$ modulo the rest of $m$.`, at: "N3.2:eventual", card: "cycle-hunting" },
    { term: "Exact order test", def: String.raw`$\operatorname{ord}_m(a)=d$ exactly when $a^d\equiv1$ and $a^{d/q}\not\equiv1$ for every prime $q\mid d$: one power to check for each prime factor of $d$.`, at: "N3.2:exact", card: "multiplicative-order" },
    { term: "Power tower", def: String.raw`An expression such as $2^{3^{4^5}}$. It is reduced modulo $m$ by keeping the exponent's residue modulo the period and enough of its size to know that it is past the onset.`, at: "N3.2:tower" },
    { term: "Sampled sequence", def: String.raw`The terms $x_c,x_{c+d},x_{c+2d},\dots$ of a periodic sequence. If the sequence has period $t$, the sample has a period dividing $\frac t{\gcd(t,d)}$.`, at: "N3.2:decimate", card: "periodic-sequences" },
    { term: "Generator", def: String.raw`A unit $g$ modulo $m$ whose powers give every unit, that is, a primitive root. With a generator, the map $x\mapsto x^k$ on the units takes $\frac{\varphi(m)}{\gcd(\varphi(m),k)}$ values.`, at: "N3.2:image", card: "primitive-roots" },
    { term: "Product of the units", def: String.raw`The product of all units modulo $m$. It is $-1$ when $m$ is $4$, $p^k$ or $2p^k$ for an odd prime $p$, and $1$ otherwise; it is computed one coprime factor at a time.`, at: "N3.2:crtprod", card: "wilsons-theorem" },
    { term: "Carmichael exponent", def: String.raw`$\lambda(m)$, the least $e\ge1$ with $a^e\equiv1\pmod m$ for every unit $a$: the lcm of $\lambda(p^k)$ over the prime powers of $m$. It divides $\varphi(m)$ and is often much smaller.`, at: "N3.2:lambda", card: "carmichael-function" },
    { term: "Korselt's criterion", def: String.raw`$a^n\equiv a\pmod n$ for every $a$ exactly when $n$ is squarefree and $p-1\mid n-1$ for every prime $p\mid n$.`, at: "N3.2:korselt" },
    { term: "Tie at the minimum valuation", def: String.raw`Several terms of a sum sharing the least $p$-adic valuation $m$. The sum has valuation exactly $m$ unless $p$ divides the sum of their unit parts; then it is larger, and the other terms matter too.`, at: "N3.3:tie", card: "p-adic-valuation" },
    { term: "Unit part of a factorial", def: String.raw`$\mathrm{u}_p(n)$, the residue modulo $p$ of $n!$ with every factor $p$ removed. It satisfies $\mathrm{u}_p(pq+r)\equiv(-1)^qr!\,\mathrm{u}_p(q)$, which for $p=5$ leads to the last nonzero digit of $n!$.`, at: "N3.3:strip", card: "trailing-zeros" },
    { term: "Borrow", def: String.raw`In the base-$p$ subtraction $n-k$, a column where the digit of $k$, plus the borrow coming in from the column before, exceeds the digit of $n$. The number of borrows is $v_p\binom nk$.`, at: "N3.3:borrow", card: "kummers-theorem" },
    { term: "Order lifting", def: String.raw`The growth of $\operatorname{ord}_{p^k}(a)$ with $k$: it stays equal to the order modulo $p$ up to the level $s=v_p\left(a^d-1\right)$ and gains a factor $p$ at each level after it, with a separate rule at $p=2$.`, at: ["N3.3:olift", "N3.3:olift2"], card: "lte" },
    { term: "Least factorial divisible by a prime power", def: String.raw`The least $n$ with $p^e\mid n!$. It is a multiple of $p$, found from the least $m$ with $m+v_p(m!)\ge e$.`, at: "N3.3:leastfact", card: "legendres-formula" },
    { term: "Hensel lifting", def: String.raw`Extending a solution of a congruence from modulus $p^k$ to $p^{k+1}$. If the derivative at the solution is a unit there is exactly one lift; if it is divisible by $p$ there are $p$ lifts or none.`, at: "N3.3:lift", card: "hensel-lifting" },
    { term: "Multiplicative function", def: String.raw`A function $f$ with $f(1)=1$ and $f(mn)=f(m)f(n)$ for coprime $m,n$. It is known from its values at prime powers, and so is its divisor sum.`, at: "N3.4:prodform", card: "multiplicative-functions" },
    { term: "Inverting a divisor sum", def: String.raw`Recovering $f$ from $F(n)=\sum_{d\mid n}f(d)$. When both are multiplicative, $f\left(p^e\right)=F\left(p^e\right)-F\left(p^{e-1}\right)$ at each prime power.`, at: "N3.4:prodform" },
    { term: "Summatory divisor sum", def: String.raw`$\sum_{n\le N}\sum_{d\mid n}g(d)$, which equals $\sum_dg(d)\left\lfloor\frac Nd\right\rfloor$: each $d$ is counted once for every multiple of $d$ up to $N$.`, at: "N3.4:swap", card: "group-equal-floors" },
    { term: "Hyperbola split", def: String.raw`Counting the lattice points under $xy=N$ by two strips of width $\sqrt N$ and subtracting the square they share: $\sum_{n\le N}\tau(n)=2\sum_{a\le\sqrt N}\left\lfloor\frac Na\right\rfloor-\left\lfloor\sqrt N\right\rfloor^2$.`, at: "N3.4:hyper", card: "number-of-divisors" },
    { term: "Exact gcd class", def: String.raw`The pairs whose gcd is exactly $g$: the pairs $(ga',gb')$ with $a',b'$ coprime. Sorting all pairs by their gcd gives a recursion for the coprime ones.`, at: "N3.4:gcdclass", card: "coprime-probability" },
    { term: "Möbius function", def: String.raw`$\mu(n)=(-1)^r$ if $n$ is a product of $r$ distinct primes, and $0$ if $n$ has a square factor. Its divisor sum is $1$ at $n=1$ and $0$ otherwise.`, at: "N3.4:mobius", card: "mobius-inversion" },
    { term: "Möbius inversion", def: String.raw`If $F(n)=\sum_{d\mid n}f(d)$ for all $n$, then $f(n)=\sum_{d\mid n}\mu\left(\frac nd\right)F(d)$, and conversely.`, at: "N3.4:mobius", card: "mobius-inversion" },
    { term: "Least integer with given divisor count", def: String.raw`The least $n$ with $\tau(n)=k$. Its primes are the first few primes, with exponents in decreasing order, so only the factorizations of $k$ need to be compared.`, at: "N3.4:least" },
    { term: "Legendre symbol", def: String.raw`$\left(\frac ap\right)$, which is $0$ if $p\mid a$, $1$ if $a$ is a nonzero square modulo $p$, and $-1$ otherwise. It is multiplicative in $a$.`, at: "N3.5:char", card: "eulers-criterion" },
    { term: "Euler's criterion", def: String.raw`$\left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p$ for an odd prime $p$.`, at: "N3.5:char", card: "eulers-criterion" },
    { term: "Quadratic character", def: String.raw`The Legendre symbol viewed as a function of $a$. The number of roots of $x^2\equiv a\pmod p$ is $1+\left(\frac ap\right)$, and the character adds to $0$ over a full period.`, at: "N3.5:char" },
    { term: "Point count modulo p", def: String.raw`The number of solutions of $ax^2+by^2\equiv c\pmod p$. For $p\nmid abc$ it is $p-\left(\frac{-ab}p\right)$.`, at: "N3.5:conic" },
    { term: "Completing the square modulo m", def: String.raw`Replacing $ax^2+bx+c\equiv0\pmod m$ by $y^2\equiv b^2-4ac\pmod{4|a|m}$ with $y=2ax+b$, which avoids dividing by $2a$.`, at: "N3.5:complete", card: "completing-the-square" },
    { term: "Square roots modulo a prime power", def: String.raw`The solutions of $x^2\equiv b\pmod{p^k}$. For odd $p$ and $b=p^{2t}u$ with $p\nmid u$ there are $\left(1+\left(\frac up\right)\right)p^t$ of them; an odd power of $p$ in $b$ leaves none. An odd $b$ modulo $2^k$, $k\ge3$, has four roots or none.`, at: ["N3.5:oddlift", "N3.5:twolift"], card: "hensel-lifting" },
    { term: "Gauss's lemma", def: String.raw`$\left(\frac ap\right)=(-1)^\mu$, where $\mu$ is the number of negative signed residues among $a,2a,\dots,\frac{p-1}2a$.`, at: "N3.5:gauss" },
    { term: "Quadratic reciprocity", def: String.raw`For distinct odd primes, $\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$: the two symbols agree unless $p\equiv q\equiv3\pmod4$. With the supplements for $-1$ and $2$ it decides any Legendre symbol.`, at: ["N3.5:recip", "N3.5:supp"], card: "quadratic-reciprocity" },
    { term: "Linear family of solutions", def: String.raw`The solutions $x=x_0+\frac bgt$, $y=y_0-\frac agt$ of $ax+by=n$, where $g=\gcd(a,b)$. A bound on $x$ or $y$ becomes an interval of $t$, and a residue condition a class of $t$.`, at: "N3.6:lin", card: "bezouts-identity" },
    { term: "Reciprocal pair", def: String.raw`A solution of $\frac1x+\frac1y=\frac mn$ in positive integers. With $\frac mn$ in lowest terms, the ordered solutions match the divisors $d$ of $n^2$ with $d\equiv-n\pmod m$.`, at: "N3.6:recip", card: "sfft" },
    { term: "Rational parametrization", def: String.raw`Finding every rational point of a conic by drawing lines of rational slope through one known point. Clearing denominators then gives every integer solution, once the point the lines miss is checked.`, at: "N3.6:eis", card: "pythagorean-triples" },
    { term: "Vieta descent", def: String.raw`Replacing the larger variable of a solution of a quadratic equation by the other root, which gives a smaller solution. Repeating it reaches a seed, so every solution comes from a seed. Also called Vieta jumping.`, at: "N3.6:jump", card: "vieta-jumping" },
    { term: "Least representatives", def: String.raw`For pieces with least element $a$, the least sum of pieces in each class modulo $a$. They decide which integers are sums, give the largest that is not, and count those that are not; a certificate proves them least.`, at: ["N3.6:apery", "N3.9.4"], card: "chicken-mcnugget" },
    { term: "Norm", def: String.raw`$N\left(x+y\sqrt D\right)=x^2-Dy^2$, the product of a number and its conjugate. Norms multiply, so a solution of $x^2-Dy^2=n$ times a unit of norm $1$ is another solution.`, at: "N3.7:norm", card: "brahmagupta-fibonacci" },
    { term: "Unit (in Chapter N3.7)", def: String.raw`A number $x+y\sqrt D$ with integer $x,y$ and norm $\pm1$. A unit greater than $1$ has positive coordinates.`, at: ["N3.7:norm", "N3.7:unitpos"] },
    { term: "Fundamental unit", def: String.raw`The least unit greater than $1$. Every unit is $\pm$ a power of it, and the least norm-one unit is the fundamental unit or its square.`, at: "N3.7:fund", card: "pell-equation" },
    { term: "Seed of a chain", def: String.raw`The member $\sigma$ of a chain of solutions of $x^2-Dy^2=n$ with $1\le\sigma<\varepsilon$. Seeds lie in a finite box, so a finite search finds every chain.`, at: "N3.7:seeds" },
    { term: "Chain of solutions", def: String.raw`The solutions $\sigma\varepsilon^k$ obtained from one solution $\sigma$ by multiplying by the powers of a norm-one unit $\varepsilon$.`, at: "N3.7:seeds" },
    { term: "Trace recurrence", def: String.raw`$u_{k+1}=2au_k-u_{k-1}$, satisfied by both coordinates of a chain $\sigma\varepsilon^k$ with $\varepsilon=a+b\sqrt D$. Such a sequence is purely periodic modulo every $m$.`, at: "N3.7:trace", card: "linear-recurrence" },
    { term: "Strong divisibility", def: String.raw`$\gcd\left(F_m,F_n\right)=F_{\gcd(m,n)}$ for the Fibonacci numbers. So $M\mid F_n$ exactly when $z(M)\mid n$.`, at: "N3.7:fibdiv", card: "pisano-periods" },
    { term: "Rank of apparition", def: String.raw`$z(M)$, the least $k\ge1$ with $M\mid F_k$. The Fibonacci numbers divisible by $M$ are those with index a multiple of $z(M)$.`, at: "N3.7:fibdiv" },
    { term: "Fast doubling", def: String.raw`Computing $F_{2n}=F_n\left(2F_{n+1}-F_n\right)$ and $F_{2n+1}=F_n^2+F_{n+1}^2$ from $F_n$ and $F_{n+1}$, so that $F_N$ modulo $m$ takes about $\log_2N$ steps.`, at: "N3.7:fibdiv", card: "fibonacci-doubling" },
    { term: "Column equation", def: String.raw`$\sigma_j+c_j=z_j+bc_{j+1}$: the digits $\sigma_j$ added in column $j$, plus the carry in, give the digit of the total and $b$ times the carry out.`, at: "N3.8:column", card: "digit-sum-carries" },
    { term: "Carry", def: String.raw`The amount passed from one column of an addition to the next. With $k$ summands every carry is at most $k-1$.`, at: "N3.8:column", card: "digit-sum-carries" },
    { term: "Seam", def: String.raw`In a numeral added to its reversal, the place where the columns solved from the two ends meet. With an even number of digits the two middle columns hold the same pair of digits and must agree.`, at: "N3.8:reverse" },
    { term: "Digit-sum defect", def: String.raw`$S(x)+S(y)-S(x+y)$, which is $9$ times the number of carries in the addition. The alternating sum sees the carries with signs, so it detects where they happen.`, at: "N3.8:carrysum", card: "digit-sum-carries" },
    { term: "Rotation of a word", def: String.raw`Moving the first digit of a block of $k$ digits to the end. On values it is multiplication by $b$ modulo $b^k-1$.`, at: "N3.8:rotate", card: "repeating-decimals" },
    { term: "Primitive word", def: String.raw`A word that is not a repeat of a shorter word. It has $k$ distinct rotations, and the primitive words are counted by Möbius inversion.`, at: "N3.8:rotate" },
    { term: "Counting by states", def: String.raw`Counting numerals digit by digit and merging the prefixes that agree on everything the remaining conditions can see, such as a remainder or a digit sum.`, at: "N3.8:states" },
    { term: "Unknown base", def: String.raw`A numeral whose base is to be found. It is valid only above its largest digit, its value increases with the base, and it is congruent to its digit sum modulo $b-1$.`, at: "N3.8:base", card: "base-conversion" },
    { term: "Floor sum", def: String.raw`$f(a,b,m,n)=\sum_{x=0}^{n-1}\left\lfloor\frac{ax+b}m\right\rfloor$, the number of lattice points under a line. Normalizing and exchanging the axes shortens it like a step of the Euclidean algorithm.`, at: "N3.9:floorsum", card: "floor-sum-reciprocity" },
    { term: "Exchange of axes", def: String.raw`Counting the lattice points under a line or curve by rows instead of columns. For an increasing $g$ from $(0,0)$ to $(A,B)$, $\sum_{i\le A}\lfloor g(i)\rfloor+\sum_{j\le B}\left\lfloor g^{-1}(j)\right\rfloor=AB+L$, with $L$ the lattice points on the curve.`, at: "N3.9:floorsum", card: "floor-multiples" },
    { term: "Beatty sequences", def: String.raw`The sequences $\lfloor n\alpha\rfloor$ and $\lfloor n\beta\rfloor$ for irrational $\alpha,\beta>1$ with $\frac1\alpha+\frac1\beta=1$. Together they contain every positive integer exactly once.`, at: "N3.9:beatty", card: "beatty-theorem" },
    { term: "Reciprocity for floor sums", def: String.raw`$\sum_{x=0}^{m-1}\left\lfloor\frac{ax}m\right\rfloor=\frac{(a-1)(m-1)+d-1}2$ with $d=\gcd(a,m)$: the floor sum over a full period.`, at: "N3.9:floorsum", card: "floor-sum-reciprocity" },
    { term: "Farey bound", def: String.raw`If $\frac ab<\frac cd$ and $bc-ad=1$, every fraction strictly between them has denominator at least $b+d$, and the mediant $\frac{a+c}{b+d}$ is the only one with denominator $b+d$.`, at: "N3.9:farey", card: "farey-sequences" },
    { term: "Mediant", def: String.raw`The fraction $\frac{a+c}{b+d}$ formed from $\frac ab$ and $\frac cd$. It lies between them.`, at: "N3.9:farey", card: "farey-sequences" },
    { term: "Block of equal quotients", def: String.raw`The range $\frac N{q+1}<k\le\frac Nq$ on which $\left\lfloor\frac Nk\right\rfloor=q$. There are at most $2\sqrt N$ blocks, and on each the remainder $N-qk$ is largest at the left end.`, at: "N3.9:blocks", card: "group-equal-floors" },
    { term: "Transient", def: String.raw`The terms of an eventually periodic sequence before its onset. A power $a^e$ modulo $m$ has a transient when $a$ shares a factor with $m$, and an exponent must be reduced to a representative past it.`, at: ["N3.2:eventual", "N3.9:e-transient"] },
    { term: "Carmichael number", def: String.raw`A composite $n$ with $a^n\equiv a\pmod n$ for every integer $a$. By Korselt's criterion these are the squarefree composites with $p-1\mid n-1$ for each prime $p\mid n$.`, at: "N3.2.6", card: "carmichael-numbers" },
    { term: "Harmonic number", def: String.raw`$H_n=1+\frac12+\dots+\frac1n$. The highest power of a prime in its denominator is read from the terms that are tied at the least valuation.`, at: "N3.3:harm", card: "p-adic-valuation" },
    { term: "Fiber of a power map", def: String.raw`The set of residues whose $j$th power is a given residue. Every fiber over an attained unit has the same size.`, at: "N3.3.6", card: "primitive-roots" },
    { term: "Squarefree", def: String.raw`Divisible by no prime square. The Möbius function is $0$ exactly at the positive integers that are not squarefree.`, at: "N3.4.4", card: "mobius-inversion" },
    { term: "Largest odd divisor", def: String.raw`What is left of $n$ after all factors $2$ are removed. Sums of it are found by separating odd and even $n$ and halving.`, at: "N3.4:oddpart", card: "largest-odd-divisor-sum" },
    { term: "Multiplicative partition", def: String.raw`A way to write $k$ as a product of integers greater than $1$ when the order does not matter. Each one gives a candidate for the least integer with $k$ divisors.`, at: "N3.4.5", card: "number-of-divisors" },
    { term: "Quadratic residue", def: String.raw`A unit modulo $m$ that is a square modulo $m$. Modulo an odd prime, exactly half of the units are squares.`, at: "N3.5.1", card: "eulers-criterion" },
    { term: "Signed residue", def: String.raw`The representative of a residue class modulo an odd $p$ that lies between $-\frac p2$ and $\frac p2$. Gauss's lemma counts the negative ones among $a,2a,\dots,\frac{p-1}2a$.`, at: "N3.5:gauss", card: "gauss-lemma-qr" },
    { term: "Supplementary laws", def: String.raw`The values of the Legendre symbol at $-1$ and $2$, which depend only on $p$ modulo $4$ and modulo $8$.`, at: "N3.5:supp", card: "quadratic-reciprocity" },
    { term: "Obstruction", def: String.raw`A condition, usually a congruence, that a class of candidates cannot satisfy. It rules out candidates but never proves that one exists.`, at: ["N3.5.5", "N3.9.4"], card: "choose-modulus" },
    { term: "Witness", def: String.raw`An explicit integer that shows that an answer is reached. Together with an obstruction and a bound it completes an extremal argument.`, at: ["N3.5.5", "N3.9.4"], card: "bound-and-construct" },
    { term: "Markov triple", def: String.raw`A solution of $x^2+y^2+z^2=3xyz$ in positive integers. Replacing one entry by the other root of its quadratic gives a neighboring triple.`, at: "N3.6.4", card: "vieta-jumping" },
    { term: "Filter for an exponential equation", def: String.raw`One of three tests, by an exact order, by a valuation or by size, that restricts the exponents. They are applied in the order that removes the most cases.`, at: "N3.6.6", card: "bounding-diophantine" },
    { term: "Conjugate", def: String.raw`For $\alpha=x+y\sqrt D$ the number $\bar\alpha=x-y\sqrt D$. The product of the two is the norm $x^2-Dy^2$.`, at: "N3.7.1", card: "pell-equation" },
    { term: "Convergent", def: String.raw`A fraction obtained by stopping a continued fraction. The fundamental unit of $\sqrt D$ is found among the convergents, but a solution of $x^2-Dy^2=n$ need not be one.`, at: "N3.7.2", card: "continued-fraction-convergents" },
    { term: "Negative Pell equation", def: String.raw`$x^2-Dy^2=-1$. It has no solution for some $D$, and when it has one, the square of its least solution gives the fundamental unit of norm $1$.`, at: ["N3.7.2", "N3.7.3"], card: "pell-equation" },
    { term: "Numeral", def: String.raw`A string of digits read in a base. In an unknown base $x$ it is the value of a polynomial whose coefficients are the digits.`, at: "N3.8:base", card: "numeral-as-polynomial" },
    { term: "Palindrome", def: String.raw`A numeral that reads the same in both directions. Its value is a combination of fixed weights, one for each pair of equal digits.`, at: ["N3.8.5", "N3.8.6"], card: "palindromes" },
    { term: "Reversal", def: String.raw`The numeral with the digits in the opposite order. Adding a numeral to its reversal gives the same digit sum in symmetric columns, so only the carries can differ.`, at: "N3.8:reverse", card: "digit-manipulation" },
    { term: "Lattice point", def: String.raw`A point with integer coordinates. A floor sum counts the lattice points under a line.`, at: "N3.9.1", card: "floor-sum-reciprocity" },
    { term: "Reduced fraction", def: String.raw`A fraction whose numerator and denominator are relatively prime. Every fraction reduces to exactly one of them, with a denominator that divides the old one.`, at: "N3.9.2", card: "farey-sequences" }
  ],

  index: [
    { term: "advancing a solution by a unit", at: ["N3.7.1", "N3.7.3"] },
    { term: "alternating digit sum", find: String.raw`alternating (digit )?sum|A\(n\)|A\(x` },
    { term: "approximation from one side", at: ["N3.7:approx"] },
    { term: "Apéry set", see: "least representatives" },
    { term: "approximation of a square root", find: String.raw`approximat` },
    { term: "arithmetic function", at: ["N3.4"] },
    { term: "base, unknown", find: String.raw`unknown base|base as an unknown|valid in base|valid bases` },
    { term: "base-b numeral", find: String.raw`in base \$b\$|base-\$b\$` },
    { term: "Beatty's theorem", find: String.raw`Beatty` },
    { term: "binomial coefficient, valuation of", find: String.raw`v_p\\binom|v_2\\binom|v_3\\binom|v_p\\!\\binom` },
    { term: "block of equal quotients", find: String.raw`blocks? of equal|equal quotients?|on (each|the) block` },
    { term: "borrow", find: String.raw`borrows?\b` },
    { term: "boundary case", find: String.raw`boundary` },
    { term: "bounding", find: String.raw`\bbound(s|ed|ing)?\b` },
    { term: "canceling in a congruence", at: ["N3.1:cancel"] },
    { term: "candidates, testing", find: String.raw`candidates?` },
    { term: "Carmichael exponent", find: String.raw`Carmichael|\\lambda\(` },
    { term: "Carmichael number", find: String.raw`Carmichael number|Korselt` },
    { term: "carry", find: String.raw`\bcarr(y|ies)\b` },
    { term: "carry patterns", at: ["N3.8.1"] },
    { term: "Catalan numbers", at: ["N3.9:h-hmmt07"] },
    { term: "ceiling", find: String.raw`\\lceil|ceiling` },
    { term: "certificate", find: String.raw`certificate|certif` },
    { term: "chain of solutions", find: String.raw`\bchains?\b` },
    { term: "character sum", find: String.raw`character sums?|\\sum_\{[a-z]=0\}\^\{p-1\}\\left\(\\frac` },
    { term: "Chinese remainder theorem", find: String.raw`Chinese remainder|\bCRT\b` },
    { term: "circle modulo a prime", at: ["N3.5:conic"] },
    { term: "coefficients of an unknown base", at: ["N3.8:base"] },
    { term: "coin problem", find: String.raw`\bcoins?\b|cannot (be )?pa(y|id)` },
    { term: "column equation", find: String.raw`column equations?|\\sigma_j\+c_j` },
    { term: "common divisor of two expressions", at: ["N3.1:elim"] },
    { term: "common root modulo d", find: String.raw`common root` },
    { term: "compatibility of two conditions", at: ["N3.1:count"] },
    { term: "complementary sequences", at: ["N3.9:beatty"] },
    { term: "completing the square", find: String.raw`completing the square|complete the square` },
    { term: "composite modulus, squares for a", at: ["N3.5.3"] },
    { term: "congruences with an unknown modulus", at: ["N3.1.3"] },
    { term: "conic modulo p", find: String.raw`ax\^2\+by\^2\\equiv` },
    { term: "conjugate", find: String.raw`conjugate|\\bar\\alpha|\\bar\\varepsilon` },
    { term: "consecutive integers", find: String.raw`consecutive integers` },
    { term: "construction", find: String.raw`\bconstruct(ion|ed)?\b|witness` },
    { term: "continued fraction", find: String.raw`continued fraction` },
    { term: "convergent", find: String.raw`convergents?\b` },
    { term: "coprime pairs", find: String.raw`coprime pairs?|C\(M\)` },
    { term: "counting by states", find: String.raw`\bstates?\b` },
    { term: "counting solutions modulo a prime power", at: ["N3.3:lift", "N3.5:oddlift"] },
    { term: "counting under a line", at: ["N3.9:floorsum"] },
    { term: "cubes modulo a prime power", at: ["N3.3.6"] },
    { term: "cubic residue", find: String.raw`x\^3\\equiv|cubes? modulo|cubic` },
    { term: "curve identity", find: String.raw`g\^\{-1\}|inverse function` },
    { term: "cycle length of a sequence", see: "period" },
    { term: "cycle of powers", find: String.raw`\bcycles?\b` },
    { term: "decimal expansion", at: ["N3.2.3", "N3.8.4"] },
    { term: "denominators, least", at: ["N3.9:farey"] },
    { term: "descent", find: String.raw`descent|descend` },
    { term: "determinant of two fractions", find: String.raw`determinant` },
    { term: "difference of a numeral and its reversal", at: ["N3.8.2"] },
    { term: "difference of squares", find: String.raw`difference of (two )?squares|x\^2-y\^2` },
    { term: "digit sum", find: String.raw`digit sums?|S\(n\)|s_\{?[bp0-9]\}?\(` },
    { term: "digits counted with a remainder", at: ["N3.8:states"] },
    { term: "Diophantine equation", at: ["N3.6", "N3.7"] },
    { term: "discriminant modulo a prime", at: ["N3.5.2", "N3.5.5"] },
    { term: "divisibility of Fibonacci numbers", at: ["N3.7:fibdiv"] },
    { term: "divisor count", find: String.raw`\\tau\(` },
    { term: "divisor product", at: ["N3.4.2"] },
    { term: "divisor sum", find: String.raw`divisor sums?|\\sum_\{d\\mid n\}` },
    { term: "divisors in a residue class", at: ["N3.4.1"] },
    { term: "divisors, reversing a sum over", at: ["N3.4:swap"] },
    { term: "eliminant", find: String.raw`eliminant` },
    { term: "elimination", find: String.raw`eliminat` },
    { term: "Euclidean algorithm", find: String.raw`Euclidean algorithm` },
    { term: "Euler's criterion", find: String.raw`Euler's criterion` },
    { term: "Euler's theorem", find: String.raw`Euler's theorem` },
    { term: "Euler's totient", find: String.raw`\\varphi\(|totient` },
    { term: "exact order", find: String.raw`exact order|order exactly|exactly \$d\$` },
    { term: "exchange of axes", at: ["N3.9.1", "N3.9:e-euclid"] },
    { term: "exchange of summation", find: String.raw`order of summation|exchange the order|swap the (order|sums)|reversing` },
    { term: "exponential equation", find: String.raw`exponential equations?|2\^x|3\^y|\^m-|\^n=` },
    { term: "exponents, sharing among primes", at: ["N3.4:least"] },
    { term: "extremal problem", find: String.raw`\b(largest|least|smallest|maximum|minimum)\b` },
    { term: "factorial", find: String.raw`factorials?|[0-9n]!` },
    { term: "factorial base", find: String.raw`factorial[- ]base` },
    { term: "factoring a polynomial modulo a prime", at: ["N3.1.1"] },
    { term: "factoring method", find: String.raw`factor pairs?|factoring` },
    { term: "Farey bound", find: String.raw`determinant bound|Farey|least denominator` },
    { term: "Fermat number", find: String.raw`2\^\{2\^k\}` },
    { term: "Fermat's little theorem", find: String.raw`Fermat` },
    { term: "fiber of a power map", at: ["N3.3.6"] },
    { term: "Fibonacci numbers", find: String.raw`Fibonacci|F_\{?n` },
    { term: "floor function", find: String.raw`\\lfloor` },
    { term: "floor sum", find: String.raw`floor sums?|f\(a,b,m,n\)` },
    { term: "fraction from its residue", at: ["N3.1:recon"] },
    { term: "fraction in a window", find: String.raw`strictly between|between \$\\frac` },
    { term: "Frobenius number", see: "coin problem" },
    { term: "fundamental unit", find: String.raw`fundamental unit|least unit|\\varepsilon_1` },
    { term: "gap", find: String.raw`\bgaps?\b` },
    { term: "Gauss's lemma", find: String.raw`Gauss's lemma|signed residues?` },
    { term: "gcd class", find: String.raw`gcd (exactly|class)|exact gcd` },
    { term: "gcd of powers", find: String.raw`\\gcd\\left\(a\^|\\gcd\(a\^|\\gcd\\left\(2\^|\\gcd\(2\^` },
    { term: "generator", find: String.raw`generators?\b|primitive roots?` },
    { term: "greatest common divisor", find: String.raw`\\gcd` },
    { term: "greedy exchange of exponents", at: ["N3.4.5"] },
    { term: "harmonic number", find: String.raw`harmonic|H_n|H_\{` },
    { term: "Hensel lifting", find: String.raw`Hensel|\blifts?\b|lifting` },
    { term: "hint", find: String.raw`hint` , at: ["front/how-to-use"] },
    { term: "hyperbola split", at: ["N3.4.2"] },
    { term: "images of power maps", at: ["N3.2:image", "N3.3.6"] },
    { term: "impossibility proofs", at: ["N3.5.5", "N3.7.2", "N3.9.4"] },
    { term: "index of a power map", find: String.raw`x\\mapsto x\^k|power maps?` },
    { term: "induction", find: String.raw`induction` },
    { term: "infinite descent", see: "descent" },
    { term: "integer part", see: "floor function" },
    { term: String.raw`integer triangles with a $120^\circ$ angle`, at: ["N3.6:eis"] },
    { term: "integers in an interval", find: String.raw`interval` },
    { term: "invariant", find: String.raw`invariant` },
    { term: "inverse modulo m", at: ["N3.2.5", "N3.6.1"] },
    { term: "irrational multiples, floors of", at: ["N3.9.6"] },
    { term: "Korselt's criterion", find: String.raw`Korselt` },
    { term: "Kummer's theorem", at: ["N3.3.2"] },
    { term: "laboratory", find: String.raw`laboratory`, at: ["N3.9.5"] },
    { term: "largest odd divisor", find: String.raw`largest odd divisors?` },
    { term: "last digits", find: String.raw`last (two|three|nonzero|digit)|units digit` },
    { term: "last nonzero digit", find: String.raw`last nonzero digit|nonzero digit` },
    { term: "lattice point", find: String.raw`lattice points?` },
    { term: "least common multiple", find: String.raw`\\operatorname\{lcm\}` },
    { term: "least representatives", find: String.raw`least representatives?|least sums?|m_r\b|t_r\b` },
    { term: "least solution of a Pell equation", see: "fundamental unit" },
    { term: "Legendre symbol", find: String.raw`Legendre symbol|\\left\(\\frac\{?-?[a-z0-9]+\}?\{?p\}?\\right\)` },
    { term: "Legendre's formula", find: String.raw`Legendre's formula|v_p\(n!\)|v_[0-9p]\\left\([0-9n]+!` },
    { term: "lifting the exponent", find: String.raw`lifting the exponent|\bLTE\b|v_p\\left\(a\^` },
    { term: "linear Diophantine equation", find: String.raw`ax\+by=n|linear famil|linear equation` },
    { term: "linear recurrence", find: String.raw`recurrence` },
    { term: "Lucas's theorem", find: String.raw`Lucas` },
    { term: "magnitude and filters", at: ["N3.6.6"] },
    { term: "Markov triples", find: String.raw`Markov|x\^2\+y\^2\+1=3xy` },
    { term: "maximum over divisors of a ratio", at: ["N3.4.5"] },
    { term: "mediant", find: String.raw`mediant` },
    { term: "merged residue classes", find: String.raw`merg` },
    { term: "Möbius function", find: String.raw`M[öo]bius|\\mu\(` },
    { term: "Möbius inversion", find: String.raw`M[öo]bius inversion` },
    { term: "missing integers", at: ["N3.9.6"] },
    { term: "modulus sharing a factor with the base", find: String.raw`shares? a factor|share factors|not coprime|noncoprime` },
    { term: "moving the last digit to the front", at: ["N3.8.4"] },
    { term: "multiplicative function", find: String.raw`multiplicative` },
    { term: "multiplicative order", see: "order" },
    { term: "negative Pell equation", find: String.raw`x\^2-\w*y\^2=-1|negative Pell` },
    { term: "nonunit", find: String.raw`not a unit|nonunits?` },
    { term: "norm", find: String.raw`\bnorms?\b|N\(\\alpha` },
    { term: "number of divisors", see: "divisor count" },
    { term: "numeral as a polynomial", find: String.raw`polynomial in (the )?base|P\(b\)|as a polynomial` },
    { term: "numerators and denominators, valuations of", at: ["N3.3.1"] },
    { term: "obstruction", find: String.raw`obstruct` },
    { term: "onset", find: String.raw`\bonset` },
    { term: "orbit", find: String.raw`\borbits?\b` },
    { term: "order", find: String.raw`\\operatorname\{ord\}` },
    { term: "order modulo a prime power", find: String.raw`\\operatorname\{ord\}_\{(p\^k|2\^k|p\^\{k\}|3\^k|5\^k)` },
    { term: "orders of 2 and 5 modulo powers", at: ["N3.2:e-five", "N3.3.3"] },
    { term: "pairs with a given gcd", at: ["N3.4:gcdclass"] },
    { term: "pairwise coprime numbers", at: ["N3.3.4"] },
    { term: "palindrome", find: String.raw`palindrom` },
    { term: "parametrization", at: ["N3.6.1", "N3.6.3"] },
    { term: "parity", find: String.raw`parity|\bodd\b` },
    { term: "Pell equation", find: String.raw`Pell|x\^2-Dy\^2` },
    { term: "period", find: String.raw`\bperiods?\b` },
    { term: "periodic sequence", find: String.raw`periodic` },
    { term: "Pisano period", find: String.raw`Pisano|period of the Fibonacci|\(F_n,F_\{n\+1\}\)` },
    { term: "point count", find: String.raw`solutions \$\(x,y\)\$|number of solutions` },
    { term: "power residue", at: ["N3.3.6", "N3.2.4"] },
    { term: "power tower", find: String.raw`towers?\b` },
    { term: String.raw`prime divisors of $a^n\pm1$`, at: ["N3.3.4"] },
    { term: "prime power", find: String.raw`prime powers?|p\^k\b|p\^e\b` },
    { term: "primitive root", at: ["N3.2.4", "N3.3.3"] },
    { term: "primitive word", find: String.raw`primitive words?` },
    { term: "product formula", find: String.raw`product formula` },
    { term: "product of the units", find: String.raw`product of (all )?the units|P\(m\)` },
    { term: "products of consecutive integers", find: String.raw`product of .{0,20}consecutive|consecutive integers` },
    { term: "Pythagorean triple", find: String.raw`Pythagorean` },
    { term: "quadratic character", find: String.raw`quadratic character|\\chi` },
    { term: "quadratic reciprocity", find: String.raw`quadratic reciprocity` },
    { term: "quadratic residue", find: String.raw`quadratic residues?|nonresidues?|\bresidues? modulo \$p\$|is a residue` },
    { term: "quotients, equal", at: ["N3.4.2", "N3.9:blocks"] },
    { term: "rank of apparition", find: String.raw`z\(M\)|z\(m\)|first zero index` },
    { term: "rational point", find: String.raw`rational points?` },
    { term: "rational points on a conic", at: ["N3.6.3"] },
    { term: "rational reconstruction", at: ["N3.1.5"] },
    { term: "reciprocal equation", find: String.raw`\\frac1x\+\\frac1y|reciprocal` },
    { term: "reciprocity for floor sums", at: ["N3.9.1"] },
    { term: "reduced fraction", find: String.raw`reduced fractions?|lowest terms` },
    { term: "remainder, largest", find: String.raw`largest remainder|remainder is largest|\bmax\b.{0,20}\\bmod` },
    { term: "remainders of a floor sum", at: ["N3.9.1"] },
    { term: "repeating decimal", at: ["N3.2.3", "N3.8.4"] },
    { term: "repunit", find: String.raw`repunit` },
    { term: "residue table", see: "least representatives" },
    { term: "residues, restrictive", at: ["N3.1.1"] },
    { term: "reversal of a numeral", at: ["N3.8.2"] },
    { term: "root of unity modulo m", find: String.raw`x\^2\\equiv1|square roots? of \$1\$` },
    { term: "root set", at: ["N3.1.1"] },
    { term: "rotation of digits", find: String.raw`rotat` },
    { term: "row of Pascal's triangle", at: ["N3.3:borrow", "N3.3:maxcarry"] },
    { term: "runs of nines", at: ["N3.8.3"] },
    { term: "seam", find: String.raw`\bseam` },
    { term: "search, finite", at: ["N3.6.4"] },
    { term: "seed", find: String.raw`\bseeds?\b` },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "signed residue", find: String.raw`signed residues?|least absolute` },
    { term: String.raw`signs of $x+y\sqrt D$ and its conjugate`, at: ["N3.7:unitpos"] },
    { term: "Simon's factoring trick", find: String.raw`Simon|\(x-[a-z0-9]+\)\(y-[a-z0-9]+\)=` },
    { term: "size argument", find: String.raw`\bsize\b` },
    { term: "small cases", find: String.raw`small cases?|small values` },
    { term: "square root modulo m", find: String.raw`square roots?|x\^2\\equiv` },
    { term: "square roots modulo powers of two", at: ["N3.5:twolift"] },
    { term: "squarefree", find: String.raw`squarefree|square-free` },
    { term: "squares in an interval", find: String.raw`perfect squares?` },
    { term: "strict inequality", find: String.raw`strict` },
    { term: "strong divisibility", find: String.raw`strong divisibility|\\gcd\\left\(F_|\\gcd\(F_` },
    { term: "sum of a digit and its mirror image", at: ["N3.8:reverse"] },
    { term: "sum of divisors", find: String.raw`\\sigma\(` },
    { term: "sum of two squares", find: String.raw`sums? of two squares|x\^2\+y\^2` },
    { term: "summation by blocks", at: ["N3.9.3"] },
    { term: "sums of floors", see: "floor sum" },
    { term: "supplementary laws", at: ["N3.5:supp"] },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetry", find: String.raw`symmetr` },
    { term: "terminating decimal", find: String.raw`terminat` },
    { term: "tied terms", at: ["N3.3:tie"] },
    { term: "top power in a denominator", at: ["N3.3:harm"] },
    { term: "towers of exponents", see: "power tower" },
    { term: "trace", find: String.raw`\btrace\b` },
    { term: "trailing nines", find: String.raw`trailing nines?|ends? in (exactly )?\$t\$ nines` },
    { term: "transient", at: ["N3.2.1", "N3.9.5", "N3.9:e-transient"] },
    { term: "triangular numbers", find: String.raw`triangular number|T_n` },
    { term: "two moduli", at: ["N3.1.2", "N3.1:merge"] },
    { term: "unit (modulo m)", at: ["N3.2.4", "N3.2.5", "N3.2.6", "N3.2:e-prod"] },
    { term: "unit part of a factorial", find: String.raw`\\mathrm\{u\}_p|unit (left )?in \$n!\$|stripped` },
    { term: "unit of a quadratic ring", find: String.raw`norm-one unit|units? greater than|\\varepsilon` },
    { term: "valuation", find: String.raw`v_p|v_2|v_3|v_5|valuation` },
    { term: "Vieta descent", at: ["N3.6:jump"] },
    { term: "Vieta jumping", find: String.raw`Vieta` },
    { term: "weights on the divisors", at: ["N3.4.2"] },
    { term: "Wilson's theorem", find: String.raw`Wilson` },
    { term: "witness", at: ["N3.5.5", "N3.9.4"] },
    { term: "zero in a chain", at: ["N3.7.4"] }
  ]
};
