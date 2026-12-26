// Number Theory II: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/batches/B25-number-theory-ii-review.md; AUTHORING-STANDARD §15.1). The back
// matter's other pages (the theorem and formula index, the references) and the index's links are generated
// from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every location
// here, and tools/curriculum/verify/n2_front.py every self-check answer.
//
// Locations ("at"): "N2.7" a chapter, "N2.7.3" a section, "N2.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["number-theory-2"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Number Theory II is the second volume of the number theory course. Number Theory I built the working kit: divisibility and parity, primes and unique factorization, the greatest common divisor and the Euclidean algorithm, divisor counts and sums, digits and bases, congruences, and the first Diophantine equations. This volume turns that kit into the number theory of the American competitions, from the middle of the AMC 10 and AMC 12 to the AIME and the number theory rounds of HMMT and PUMaC.

### What competition number theory asks

A hard number theory problem is rarely hard because the arithmetic is long. The numbers are often enormous, such as $7^{2026}$, $100!$ or a decimal with thousands of digits, and the point is that nobody computes them. The problems in this book train four habits.

- __Working modulo the right number.__ A question about the last two digits is a question modulo $100$, and $100=4\cdot25$ splits it into two smaller ones. A question about whether an equation has solutions is often settled by one well-chosen modulus. Choosing that modulus is most of the work.
- __Reading the structure of the powers.__ The powers of a unit repeat, and the length of the cycle, its order, divides a number we can compute. Fermat's and Euler's theorems, primitive roots, decimal periods and divisibility tests in other bases are all this one fact seen from different sides.
- __Counting prime by prime.__ Divisor functions, the totient, valuations and solution counts are built from their values at prime powers. A problem about a large number becomes a list of small problems, one for each prime.
- __Bounding and then checking.__ A Diophantine equation usually has finitely many solutions because one side grows faster than the other, or because a factorization limits the choices. A bound turns an infinite search into a finite one; the finite search still has to be done carefully.

### The idea of the book

The eleven chapters are one course, not eleven topics.

- __Congruences__ (Chapters N2.1 to N2.3): inverses and the Chinese remainder theorem; powers, orders and the theorems of Fermat and Euler; Wilson's theorem and primitive roots.
- __Arithmetic functions and valuations__ (Chapters N2.4 and N2.5): the totient and other multiplicative functions; the exponent of a prime in factorials, binomial coefficients and differences of powers.
- __Squares__ (Chapters N2.6 and N2.7): which residues are squares, and which integers are sums or differences of squares.
- __Equations__ (Chapters N2.8 and N2.9): Diophantine equations by factoring, bounding and norms, and the continued fractions that approximate irrational numbers and solve Pell's equation.
- __Digits__ (Chapter N2.10): decimal periods, divisibility tests and expansions in any base, read as orders.
- __Synthesis__ (Chapter N2.11): problems where the first task is to recognize which tools apply.

Later chapters return to earlier facts with new tools instead of repeating them. The order of a unit is defined in Chapter N2.2, counted in Chapter N2.4, and becomes the length of a repeating decimal in Chapter N2.10. Pell's equation is solved by multiplying norms in Chapter N2.8 and found from a continued fraction in Chapter N2.9. Squares modulo small numbers, from Chapter N2.6, decide which numbers are sums of two squares in Chapter N2.7. When that happens the text names the fact's first home, so that each idea has one place where it is taught.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Many of them come from past contests: the AMC 10, AMC 12 and AIME, HMMT, PUMaC, CHMMC, SMT, BMT, MBMT, ARML and other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Number Theory II Review}} mixes problems that need two or more chapters at once.

The book assumes Number Theory I and the parts of the other first volumes listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in number theory, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1100 | __Too early.__ Most Practice Problems would be out of reach. Read Number Theory I first. |
| 1100 to 1400 | __A stretch.__ You work with remainders, but have not used Euler's theorem or the Chinese remainder theorem. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1400 to 1900 | __The best fit.__ You solve the middle number theory problems of an AMC 10 or AMC 12, and a first AIME problem now and then. Read everything, and work most of the problems. |
| 1900 to 2200 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2200 | __Probably too easy.__ Orders, the Chinese remainder theorem and Diophantine equations are routine. Go to Number Theory III. |

Half of the contest problems in this book are rated between 1600 and 2100; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in number theory, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra II.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem that the old methods cannot handle well, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Lemmas, Definitions), worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for each method, and a note on where they are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph before it. |
| Example | A problem with a full solution | Try it for a few minutes first, then read the solution and notice what signaled the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone, without first looking back at the Examples. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: recognizing the tool is the exercise. |
| Challenge Problem | Harder problems that combine the chapter's ideas, in rising difficulty | Expect to spend real time on each. A first reading can leave the last few for later. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter N2.7. Theorems, Corollaries, Lemmas and Definitions share one count ("Theorem 7.1", "Definition 7.3"), and figures have their own ("Figure 7.1").

### Checking with small cases

Almost every statement in this book can be tested on small numbers by hand. Do it: compute the powers of $3$ modulo $7$ before reading about orders, list the squares modulo $8$ before using them, and expand $\frac1{7}$ before reading about decimal periods. A formula that disagrees with a small case is wrong, however reasonable its derivation looked. Many solutions check themselves this way, and Section N2.11.5 makes it a method, from a computed table to a conjecture to a proof.

### Proofs

A few problems ask for a proof instead of a number. They have a box for your argument, and their solution can be opened once something is written. Most solutions in the book are short proofs as well: each says why its answer is right, not only how it was found.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

Some of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. A hint is a question that points at what to look at; it never names the method or the answer. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type a fraction as 33/190, and a large number in full, as 4068434225296. Any equivalent form is accepted. When a problem asks for several values, type them separated by commas, in any order. A multiple-choice problem from a contest takes its letter, and a problem that asks for $m+n$ takes that sum.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters N2.1 and N2.2 are used throughout the book.
- Chapter N2.3 uses orders from Chapter N2.2; its primitive roots return in Section N2.4.3, Section N2.6.5 and Section N2.10.4.
- Chapter N2.4 uses the Chinese remainder theorem and Euler's theorem; Chapter N2.5 needs only Fermat's little theorem and orders from the chapters before it.
- Chapter N2.6 comes before Chapter N2.7, and both come before the quadratic equations of Chapter N2.8.
- Chapter N2.9 continues Pell's equation from Section N2.8.3.
- Chapter N2.10 uses orders (N2.2), primitive roots (N2.3) and the carries of Section N2.5.3.
- Chapter N2.11 uses the whole book.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Number Theory I and parts of Algebra I and Combinatorics I. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check after it to help you decide where to start.

### From Number Theory I

- Divisibility, parity and counting multiples in a range (N1.1).
- Primes and the fundamental theorem of arithmetic (N1.2).
- The greatest common divisor and least common multiple, the Euclidean algorithm, Bézout's identity and Euclid's lemma (N1.3).
- The number and sum of divisors from the prime factorization, and the exponent of a prime in a factorial by repeated division (N1.4).
- Place value, digit sums, base conversion and repeating decimals as fractions (N1.5).
- Quotient and remainder, the floor function, irrationality of $\sqrt D$ for nonsquare $D$, and arithmetic in other bases (N1.6).
- Congruences and their arithmetic, linear congruences $ax\equiv b$ with $\gcd(a,m)=1$, squares modulo small numbers, and cycles of powers and units digits (N1.7).
- Linear Diophantine equations, the factoring method for equations such as $xy=n$, bounds and finite search, and Pythagorean triples (N1.8).

### From the other first volumes

- Factoring identities such as $a^n-b^n=(a-b)\left(a^{n-1}+\dots+b^{n-1}\right)$, and geometric series (A1.1.3, A1.9.2).
- Binomial coefficients, the binomial theorem and Pascal's triangle (C1.4). Inclusion and exclusion for two sets is in C1.3.4; for any number of sets it is in C2.2.3, which Chapters N2.4 and N2.11 use, so read C2.2 before them.
- The Pythagorean theorem (Geometry I), for the triples and circle points of Section N2.7.4.

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter N2.1. If one goes wrong, its solution names the section of Number Theory I to review; a reader who misses several should finish those sections first.

{{item:pre-gcd}}

{{item:pre-lincong}}

{{item:pre-tau}}

{{item:pre-zeros}}

{{item:pre-units}}

{{item:pre-base}}

{{item:pre-decimal}}

{{item:pre-sqmod}}

{{item:pre-lindio}}

{{item:pre-factor}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $a\mid b$; $a\nmid b$ | $a$ divides $b$; $a$ does not divide $b$ |
| $\gcd(a,b)$, $\operatorname{lcm}(a,b)$ | Greatest common divisor, least common multiple |
| $a\equiv b\pmod m$; $a\bmod m$ | $a$ and $b$ leave the same remainder modulo $m$; the remainder of $a$ modulo $m$, from $0$ to $m-1$ |
| $a^{-1}\pmod m$ | The inverse of a unit $a$ modulo $m$: $aa^{-1}\equiv1$ |
| $\operatorname{ord}_m(a)$ | The order of $a$ modulo $m$: the least $d\ge1$ with $a^d\equiv1\pmod m$ |
| $\operatorname{ind}_ga$ | The index (discrete logarithm) of $a$ to the primitive root $g$: the exponent $k$ with $g^k\equiv a$ |
| $\varphi(n)$ | Euler's totient: the number of integers from $1$ to $n$ coprime to $n$ |
| $\tau(n)$, $\sigma(n)$ | The number and the sum of the positive divisors of $n$ |
| $\sum_{d\mid n}$, $\prod_{p\mid n}$ | A sum over the positive divisors of $n$; a product over the primes dividing $n$ |
| $v_p(n)$ | The exponent of the prime $p$ in $n$: $p^{v_p(n)}\mid n$ and $p^{v_p(n)+1}\nmid n$ |
| $s_p(n)$, $s_b(n)$ | The sum of the digits of $n$ in base $p$ or base $b$ |
| $\lfloor x\rfloor$, $\lceil x\rceil$ | The floor and the ceiling of $x$ |
| $n!$; $\binom nk$ | Factorial; binomial coefficient |
| $(d_k\dots d_1d_0)_b$ | The number whose base-$b$ digits are $d_k,\dots,d_0$ |
| $0.\overline{B}$, $0.A\overline{B}$ | A repeating decimal with repeating block $B$, and with $A$ before the repeat |
| $[a_0;a_1,a_2,\dots]$ | A continued fraction with partial quotients $a_0,a_1,\dots$ |
| $\frac{p_k}{q_k}$ | The $k$th convergent of a continued fraction |
| $x^2-Dy^2=1$ | Pell's equation, $D$ a positive nonsquare |

### Conventions

- __Residues.__ "Modulo $m$" means modulo a positive integer $m\ge2$. A residue is a class of integers modulo $m$, written by any of its members, usually the one from $0$ to $m-1$; a count of solutions modulo $m$ counts classes, not integers.
- __Units.__ A unit modulo $m$ is a residue coprime to $m$, the residues that have inverses. Orders, primitive roots and indices are defined only for units.
- __Primes__ are positive. Unless a problem says otherwise, $p$ and $q$ denote primes and "an odd prime" excludes $2$.
- __Divisors__ are positive unless a problem says otherwise, and $\tau$, $\sigma$ and $\varphi$ count or add positive divisors and positive integers.
- __Solutions__ of a Diophantine equation are integers, and the problem says whether they must be positive or nonnegative. A pair $(x,y)$ is ordered unless the problem says otherwise.
- __Results are cited by name__ in the text ("the order divisibility theorem"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section N2.7.3" is the third section of Chapter N2.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count ("Theorem 7.2", "Definition 7.3"), and figures have their own ("Figure 7.1").
- __References to other volumes__ use their codes: "N1.7.4" is Number Theory I, Chapter 7, Section 4, and "C1" is Combinatorics I.
- __Answers__ are exact. A remainder is the least nonnegative one, a fraction is in lowest terms, and a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/n2_front.py).
  items: {
    "pre-gcd": { kind: "checkpoint",
      q: String.raw`Find $\gcd(2431,1001)$.`,
      answer: "143",
      solution: String.raw`By the Euclidean algorithm (N1.3.2): $2{,}431=2\cdot1{,}001+429$, $1{,}001=2\cdot429+143$, $429=3\cdot143$. So the gcd is $143$. The factorizations agree: $2{,}431=11\cdot13\cdot17$ and $1{,}001=7\cdot11\cdot13$.` },
    "pre-lincong": { kind: "checkpoint",
      q: String.raw`Find the least positive integer $x$ with $7x\equiv3\pmod{10}$.`,
      answer: "9",
      solution: String.raw`Since $\gcd(7,10)=1$ there is one solution modulo $10$ (N1.7.3). The multiples of $7$ end in $7,4,1,8,5,2,9,6,3,\dots$, and the ninth, $63$, ends in $3$. So $x=9$.` },
    "pre-tau": { kind: "checkpoint",
      q: String.raw`How many positive divisors does $720$ have?`,
      answer: "30",
      solution: String.raw`$720=2^4\cdot3^2\cdot5$. A divisor chooses an exponent of each prime independently (N1.4.1): $(4+1)(2+1)(1+1)=30$.` },
    "pre-zeros": { kind: "checkpoint",
      q: String.raw`How many zeros does $200!$ end with?`,
      answer: "49",
      solution: String.raw`Each trailing zero needs a factor $10=2\cdot5$, and fives are scarcer than twos. Counting multiples of $5$, $25$ and $125$ up to $200$ (N1.4.3): $40+8+1=49$.` },
    "pre-units": { kind: "checkpoint",
      q: String.raw`What is the units digit of $7^{2026}$?`,
      answer: "9",
      solution: String.raw`The units digits of the powers of $7$ cycle $7,9,3,1$ with length $4$ (N1.7.2). Since $2026\equiv2\pmod4$, the units digit is the second in the cycle, $9$.` },
    "pre-base": { kind: "checkpoint",
      q: String.raw`Write $2026$ in base $5$.`,
      answer: "31101", prompt: "Enter the base-5 digits.",
      solution: String.raw`Divide by $5$ repeatedly and read the remainders from the last (N1.5.1): $2026=5\cdot405+1$, $405=5\cdot81+0$, $81=5\cdot16+1$, $16=5\cdot3+1$, $3=5\cdot0+3$. So $2026=31101_5$. Check: $3\cdot625+125+25+1=2026$.` },
    "pre-decimal": { kind: "checkpoint",
      q: String.raw`Write $0.1\overline{36}=0.13636\ldots$ as a fraction in lowest terms.`,
      answer: "3/22",
      solution: String.raw`Let $x=0.1\overline{36}$ (N1.5.5). Then $1000x=136.\overline{36}$ and $10x=1.\overline{36}$, so $990x=135$ and $x=\frac{135}{990}=\frac3{22}$.` },
    "pre-sqmod": { kind: "checkpoint",
      q: String.raw`How many ordered pairs of integers $(x,y)$ satisfy $x^2+y^2=2027$?`,
      answer: "0",
      solution: String.raw`A square is $0$ or $1$ modulo $4$ (N1.7.4), so a sum of two squares is $0$, $1$ or $2$ modulo $4$. But $2027\equiv3\pmod4$, so there are no solutions.` },
    "pre-lindio": { kind: "checkpoint",
      q: String.raw`How many pairs of positive integers $(x,y)$ satisfy $3x+5y=100$?`,
      answer: "6",
      solution: String.raw`Reducing modulo $3$ (N1.8.1), $5y\equiv100$, so $2y\equiv1$ and $y\equiv2\pmod3$. With $x>0$ we need $5y<100$, so $y\in\{2,5,8,11,14,17\}$, each giving a positive $x=\frac{100-5y}3$: six pairs.` },
    "pre-factor": { kind: "checkpoint",
      q: String.raw`How many pairs of positive integers $(x,y)$ satisfy $xy=2x+3y$?`,
      answer: "4",
      solution: String.raw`Move everything to one side and factor (N1.8.2): $xy-2x-3y+6=6$, so $(x-3)(y-2)=6$. If $x-3<0$ then $x\in\{1,2\}$ and $y-2\in\{-6,-3\}$, so $y<0$. So both factors are positive divisors of $6$ with product $6$: four pairs, $(4,8),(5,5),(6,4),(9,3)$.` }
  },

  glossary: [
    { term: "Unit", def: String.raw`A residue modulo $m$ that has an inverse. The units modulo $m$ are exactly the residues coprime to $m$, and there are $\varphi(m)$ of them.`, at: "N2.1:thm-unit", card: "modular-inverse" },
    { term: "Modular inverse", def: String.raw`A residue $b$ with $ab\equiv1\pmod m$, written $a^{-1}$. It exists exactly when $\gcd(a,m)=1$, and the extended Euclidean algorithm finds it.`, at: "N2.1:def-inverse", card: "modular-inverse" },
    { term: "Cancellation", def: String.raw`Dividing both sides of a congruence by a common factor $c$. It is allowed when $c$ is a unit modulo $m$, and in general turns modulo $m$ into modulo $\frac m{\gcd(c,m)}$.`, at: "N2.1:cor-cancel" },
    { term: "Linear congruence", def: String.raw`A congruence $ax\equiv b\pmod m$. It has solutions exactly when $d=\gcd(a,m)$ divides $b$, and then it has $d$ of them modulo $m$.`, at: "N2.1:thm-linear" },
    { term: "Chinese remainder theorem", def: String.raw`For pairwise coprime moduli, any system of congruences $x\equiv a_i\pmod{m_i}$ has exactly one solution modulo the product of the moduli. So a residue modulo $m$ is the same thing as its list of residues modulo the prime powers of $m$.`, at: "N2.1:thm-crt", card: "crt" },
    { term: "Compatibility condition", def: String.raw`The condition $a\equiv b\pmod{\gcd(m,n)}$ under which $x\equiv a\pmod m$ and $x\equiv b\pmod n$ can hold together, when the moduli are not coprime. The solutions then form one class modulo $\operatorname{lcm}(m,n)$.`, at: "N2.1:thm-compat" },
    { term: "Multiplicativity of solution counts", def: String.raw`For a polynomial congruence $f(x)\equiv0$, the number of solutions modulo $m_1m_2$, with $m_1,m_2$ coprime, is the product of the numbers modulo $m_1$ and modulo $m_2$.`, at: "N2.1:thm-mult", card: "crt-solution-counting" },
    { term: "Idempotent", def: String.raw`A residue with $x^2\equiv x\pmod m$. By the CRT each is $0$ or $1$ modulo every prime power of $m$, so there are $2^k$ of them when $m$ has $k$ distinct prime factors.`, at: "N2.1:thm-idem" },
    { term: "Lifting a solution", def: String.raw`Extending a solution of a congruence modulo $p^k$ to one modulo $p^{k+1}$ by writing $x=x_0+tp^k$ and solving a linear congruence for $t$.`, at: "N2.1.6", card: "hensel-lifting" },
    { term: "Repeated squaring", def: String.raw`Computing $a^n\bmod m$ by squaring $a$ again and again to get $a^2,a^4,a^8,\dots$ and multiplying the powers named by the binary digits of $n$.`, at: "N2.2.1" },
    { term: "Fermat's little theorem", def: String.raw`If $p$ is prime and $p\nmid a$, then $a^{p-1}\equiv1\pmod p$; for every $a$, $a^p\equiv a\pmod p$.`, at: "N2.2:thm-flt", card: "fermats-little-theorem" },
    { term: "Order", def: String.raw`The least positive $d$ with $a^d\equiv1\pmod m$, written $\operatorname{ord}_m(a)$, for a unit $a$. It is the length of the cycle of the powers of $a$ modulo $m$.`, at: "N2.2:def-order", card: "multiplicative-order" },
    { term: "Order divisibility theorem", def: String.raw`$a^n\equiv1\pmod m$ exactly when $\operatorname{ord}_m(a)$ divides $n$. So the order divides $p-1$ modulo a prime $p$, and $\varphi(m)$ modulo $m$.`, at: "N2.2:thm-orddiv", card: "multiplicative-order" },
    { term: "Eventually periodic", def: String.raw`A sequence that repeats with some period after a finite tail, as the powers of any integer do modulo $m$. When the base is a unit the tail is empty.`, at: "N2.2:thm-eventual", card: "cycle-hunting" },
    { term: "Euler's theorem", def: String.raw`If $\gcd(a,m)=1$, then $a^{\varphi(m)}\equiv1\pmod m$. It is Fermat's little theorem for any modulus.`, at: "N2.2:thm-euler", card: "eulers-theorem" },
    { term: "Self-inverse residue", def: String.raw`A unit equal to its own inverse, a solution of $x^2\equiv1$. Modulo a prime the only ones are $1$ and $-1$.`, at: "N2.3:lem-selfinv" },
    { term: "Wilson's theorem", def: String.raw`For a prime $p$, $(p-1)!\equiv-1\pmod p$; and an integer $n>1$ with $(n-1)!\equiv-1\pmod n$ is prime.`, at: "N2.3:thm-wilson", card: "wilsons-theorem" },
    { term: "Factorial pairing identity", def: String.raw`For an odd prime $p$, $k!\,(p-1-k)!\equiv(-1)^{k+1}\pmod p$, obtained by pairing each factor $j$ of $(p-1)!$ with $-j$.`, at: "N2.3:cor-factpair" },
    { term: "Order of a power", def: String.raw`If $a$ has order $d$, then $a^k$ has order $\frac d{\gcd(d,k)}$.`, at: "N2.3:thm-ordpow" },
    { term: "Primitive root", def: String.raw`A unit $g$ modulo a prime $p$ of order $p-1$, so that its powers run through every unit once. Every prime has $\varphi(p-1)$ of them.`, at: "N2.3:def-primroot", card: "primitive-roots" },
    { term: "Primitive root test", def: String.raw`A unit $g$ is a primitive root modulo $p$ exactly when $g^{(p-1)/q}\not\equiv1$ for every prime $q$ dividing $p-1$.`, at: "N2.3:thm-prtest", card: "primitive-roots" },
    { term: "Index", def: String.raw`For a primitive root $g$ modulo $p$, the exponent $t$ from $0$ to $p-2$ with $g^t\equiv a$, written $\operatorname{ind}_ga$; it is also called the discrete logarithm. It turns products of units into sums of exponents modulo $p-1$.`, at: "N2.3.4" },
    { term: "k-th power residue", def: String.raw`A unit modulo $p$ that is a $k$th power. There are $\frac{p-1}{\gcd(k,p-1)}$ of them, and each has $\gcd(k,p-1)$ $k$th roots.`, at: "N2.3:thm-kth" },
    { term: "Power sums modulo a prime", def: String.raw`The sum $1^k+2^k+\dots+(p-1)^k$ is $\equiv-1\pmod p$ when $p-1$ divides $k$, and $\equiv0$ otherwise.`, at: "N2.3:thm-powersum" },
    { term: "Product of the units", def: String.raw`The product of all units modulo $m>2$, which is $-1$ when $x^2\equiv1$ has only the solutions $\pm1$ and $1$ otherwise. For a prime modulus it is Wilson's theorem.`, at: "N2.3:thm-unitprod" },
    { term: "Euler's totient function", def: String.raw`The number $\varphi(n)$ of integers from $1$ to $n$ coprime to $n$, which is the number of units modulo $n$.`, at: "N2.4:def-phi", card: "eulers-totient" },
    { term: "Totient formula", def: String.raw`$\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$, a product over the distinct primes dividing $n$; for a prime power, $\varphi(p^e)=p^e-p^{e-1}$.`, at: "N2.4:thm-phiformula", card: "eulers-totient" },
    { term: "Multiplicative function", def: String.raw`A function with $f(1)=1$ and $f(mn)=f(m)f(n)$ whenever $\gcd(m,n)=1$, so that it is determined by its values at prime powers. It is completely multiplicative if the rule holds for all $m,n$.`, at: "N2.4:def-multfn", card: "multiplicative-functions" },
    { term: "Parity of the divisor sum", def: String.raw`$\sigma(n)$ is odd exactly when $n$ is a square or twice a square.`, at: "N2.4:thm-sigmaodd", card: "sigma-parity" },
    { term: "Divisor function", def: String.raw`The number $\tau(n)$ of positive divisors of $n$. For $n=\prod p^{e}$ it is $\prod(e+1)$, and it is multiplicative.`, at: "N2.4:thm-multfn", card: "number-of-divisors" },
    { term: "Sum of divisors", def: String.raw`The sum $\sigma(n)$ of the positive divisors of $n$, a multiplicative function with $\sigma(p^e)=1+p+\dots+p^e$.`, at: "N2.4:thm-multfn", card: "sum-of-divisors" },
    { term: "Divisor sum of a function", def: String.raw`The function $F(n)=\sum_{d\mid n}f(d)$. If $f$ is multiplicative, so is $F$, and $F(p^e)=f(1)+f(p)+\dots+f(p^e)$.`, at: "N2.4:thm-divsumfn", card: "multiplicative-functions" },
    { term: "Universal exponent", def: String.raw`An exponent $L$ with $a^L\equiv1\pmod n$ for every unit $a$. The least common multiple of the totients of the prime power parts of $n$ is one, often much smaller than $\varphi(n)$.`, at: "N2.4:thm-lcmexp", card: "carmichael-function" },
    { term: "Residues of each order", def: String.raw`Modulo a prime $p$, for each divisor $d$ of $p-1$ exactly $\varphi(d)$ units have order $d$.`, at: "N2.4:thm-ordcount" },
    { term: "Gauss's totient sum", def: String.raw`$\sum_{d\mid n}\varphi(d)=n$: sorting the fractions $\frac1n,\frac2n,\dots,\frac nn$ by their reduced denominators.`, at: "N2.4:thm-gauss", card: "totient-divisor-sum" },
    { term: "Sum of the units", def: String.raw`The integers from $1$ to $n$ coprime to $n$ add up to $\frac{n\varphi(n)}2$ for $n\ge2$, because $k$ and $n-k$ pair off.`, at: "N2.4:thm-unitsum", card: "coprime-residue-sum" },
    { term: "Valuation", def: String.raw`The exponent $v_p(n)$ of the prime $p$ in the factorization of $n$. It turns products into sums: $v_p(ab)=v_p(a)+v_p(b)$.`, at: "N2.5:def-val", card: "p-adic-valuation" },
    { term: "Valuation of a sum", def: String.raw`$v_p(a+b)\ge\min(v_p(a),v_p(b))$, with equality whenever the two valuations differ.`, at: "N2.5:thm-valrules", card: "p-adic-valuation" },
    { term: "Legendre's formula", def: String.raw`$v_p(n!)=\sum_{k\ge1}\left\lfloor\frac n{p^k}\right\rfloor$, which also equals $\frac{n-s_p(n)}{p-1}$ with $s_p(n)$ the base-$p$ digit sum of $n$.`, at: "N2.5:thm-legendre", card: "legendres-formula" },
    { term: "Kummer's theorem", def: String.raw`$v_p\binom nk$ is the number of carries when $k$ and $n-k$ are added in base $p$.`, at: "N2.5:thm-kummer", card: "kummers-theorem" },
    { term: "Carry", def: String.raw`In adding two numbers digit by digit in base $b$, the $1$ passed to the next column when a column total reaches $b$. Each carry lowers the digit sum of the result by $b-1$.`, at: ["N2.5:thm-kummer", "N2.10.3"], card: "digit-sum-carries" },
    { term: "Lifting the exponent", def: String.raw`For an odd prime $p$ with $p\mid a-b$ and $p\nmid ab$, $v_p(a^n-b^n)=v_p(a-b)+v_p(n)$. For $p=2$ and $n$ even the formula gains the term $v_2(a+b)-1$.`, at: "N2.5:thm-lte", card: "lte-lemma" },
    { term: "Freshman's dream", def: String.raw`$(x+y)^p\equiv x^p+y^p\pmod p$ for a prime $p$, because $p$ divides every interior binomial coefficient $\binom pk$.`, at: "N2.5:thm-frosh", card: "freshmans-dream" },
    { term: "Lucas's theorem", def: String.raw`$\binom nk\equiv\prod_j\binom{n_j}{k_j}\pmod p$, where $n_j$ and $k_j$ are the base-$p$ digits of $n$ and $k$.`, at: "N2.5:thm-lucas", card: "lucas-theorem" },
    { term: "Trailing zeros", def: String.raw`The zeros at the end of a number in base $b$; their number is the least of $\left\lfloor\frac{v_p(n)}{v_p(b)}\right\rfloor$ over the primes $p$ dividing $b$.`, at: "N2.5.2", card: "trailing-zeros" },
    { term: "Quadratic residue", def: String.raw`A unit modulo $m$ that is congruent to a square; a unit that is not is a non-residue. Modulo an odd prime half the units are residues.`, at: "N2.6:def-qr", card: "squares-mod-small" },
    { term: "Squares modulo small numbers", def: String.raw`The residues a square can leave: $0,1$ modulo $3$ and $4$; $0,1,4$ modulo $5$ and $8$; $0,1,4,7$ modulo $9$; $0,1,4,9$ modulo $16$.`, at: "N2.6:thm-tables", card: "squares-mod-small" },
    { term: "Square roots of one", def: String.raw`The solutions of $x^2\equiv1\pmod m$: only $\pm1$ modulo an odd prime power, but four modulo $2^k$ for $k\ge3$, and their numbers multiply over the prime powers of $m$.`, at: "N2.6:thm-sq1" },
    { term: "Lagrange's theorem on roots", def: String.raw`A polynomial of degree $d$ whose leading coefficient is not divisible by the prime $p$ has at most $d$ roots modulo $p$.`, at: "N2.6:thm-lagrange", card: "lagrange-roots-mod-p" },
    { term: "Euler's criterion", def: String.raw`For an odd prime $p$ and $p\nmid a$, $a^{(p-1)/2}\equiv1$ if $a$ is a quadratic residue and $\equiv-1$ if not.`, at: "N2.6:thm-euler", card: "eulers-criterion" },
    { term: "Minus one as a square", def: String.raw`$-1$ is a quadratic residue modulo an odd prime $p$ exactly when $p\equiv1\pmod4$, so every odd prime factor of $n^2+1$ is $1$ modulo $4$.`, at: "N2.6:cor-minus1" },
    { term: "Modular obstruction", def: String.raw`A modulus in which the two sides of an equation have no residue in common, which proves the equation has no integer solutions.`, at: "N2.6.4", card: "choose-modulus" },
    { term: "Infinite descent", def: String.raw`Showing that a solution in positive integers would give a smaller one, and so on forever, which is impossible; so there is no solution.`, at: "N2.6:ex-descent", card: "infinite-descent" },
    { term: "Difference of two squares", def: String.raw`An integer $n=x^2-y^2=(x-y)(x+y)$. Such $n$ are exactly those not congruent to $2$ modulo $4$, and each factorization $n=ab$ with $a,b$ of the same parity gives one.`, at: "N2.7:thm-diff", card: "difference-of-squares-rep" },
    { term: "Brahmagupta–Fibonacci identity", def: String.raw`$(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2$: a product of sums of two squares is a sum of two squares.`, at: "N2.7:thm-bf" },
    { term: "Fermat's two-squares theorem", def: String.raw`Every prime $p\equiv1\pmod4$ is a sum of two squares, in essentially one way.`, at: "N2.7:thm-fermat", card: "sum-of-two-squares" },
    { term: "Sum of two squares theorem", def: String.raw`A positive integer is a sum of two squares exactly when every prime $p\equiv3\pmod4$ divides it to an even power.`, at: "N2.7:thm-two-sq", card: "sum-of-two-squares" },
    { term: "Representations as a sum of two squares", def: String.raw`The ordered pairs $(x,y)$ of integers with $x^2+y^2=n$, the lattice points on a circle. When $n$ is a sum of two squares there are $4\prod(e_i+1)$ of them, the product over the primes $p_i\equiv1\pmod4$ with exponents $e_i$.`, at: "N2.7:thm-r2", card: "lattice-points-circle" },
    { term: "Primitive Pythagorean triple", def: String.raw`A solution of $a^2+b^2=c^2$ in positive integers with no common factor. With $b$ even, they are $a=m^2-n^2$, $b=2mn$, $c=m^2+n^2$ for coprime $m>n$ of opposite parity.`, at: "N2.7:thm-ppt", card: "pythagorean-triples" },
    { term: "Rational point", def: String.raw`A point with rational coordinates, such as a point of the unit circle; the lines through $(-1,0)$ with rational slope find all of them.`, at: "N2.7.4" },
    { term: "Positive definite form", def: String.raw`A quadratic expression $ax^2+bxy+cy^2$ that is positive for every $(x,y)\ne(0,0)$. An equation setting it to a constant has finitely many integer solutions, found by completing squares.`, at: "N2.7.5" },
    { term: "Reciprocal equation", def: String.raw`The equation $\frac1x+\frac1y=\frac1n$, which becomes $(x-n)(y-n)=n^2$ and so has one solution in positive integers for each divisor of $n^2$.`, at: "N2.8:thm-recip" },
    { term: "Representable number", def: String.raw`A total $n=ax+by$ with $x,y\ge0$, as with coins of values $a$ and $b$.`, at: "N2.8.2", card: "chicken-mcnugget" },
    { term: "Frobenius number", def: String.raw`For coprime $a$ and $b$, the largest integer that is not representable as $ax+by$ with $x,y\ge0$, which is $ab-a-b$. Exactly half of $0,1,\dots,ab-a-b$ are representable.`, at: "N2.8:thm-frob", card: "chicken-mcnugget" },
    { term: "Norm", def: String.raw`The integer $x^2-Dy^2=\left(x+y\sqrt D\right)\left(x-y\sqrt D\right)$ attached to $x+y\sqrt D$. Norms multiply, so powers of a solution of $x^2-Dy^2=1$ are solutions.`, at: "N2.8:thm-norm" },
    { term: "Pell's equation", def: String.raw`The equation $x^2-Dy^2=1$ with $D$ a positive nonsquare. It has infinitely many solutions in positive integers, all powers $\left(x_1+y_1\sqrt D\right)^k$ of the least one.`, at: ["N2.8:thm-pell", "N2.9:thm-pellcf"], card: "pell-equation" },
    { term: "Fundamental solution", def: String.raw`The least solution $(x_1,y_1)$ in positive integers of $x^2-Dy^2=1$, found among the convergents of the continued fraction of $\sqrt D$.`, at: "N2.9:thm-pellcf", card: "pell-equation" },
    { term: "Ordering the unknowns", def: String.raw`Assuming $x\le y\le z$ in a symmetric equation, so that the smallest unknown is bounded and each of its few values leaves an easier equation.`, at: "N2.8.4", card: "bounding-diophantine" },
    { term: "Simon's factoring trick", def: String.raw`Adding a constant to both sides of $xy+ax+by=c$ to get $(x+b)(y+a)=c+ab$, which turns the equation into a divisor search.`, at: "N2.8:thm-sfft", card: "sfft" },
    { term: "Reversible transformation", def: String.raw`A change to an equation in which every step can be undone, so that the new equation has exactly the same solutions and no answer needs checking afterward.`, at: "N2.8.5" },
    { term: "Unit fraction", def: String.raw`A fraction $\frac1n$ with $n$ a positive integer. Equations among unit fractions become product equations once denominators are cleared.`, at: ["N2.8.1", "N2.8.6"] },
    { term: "Exponential Diophantine equation", def: String.raw`An equation with unknowns in exponents, such as $2^a+3^b=c^2$. Congruences, factoring and valuations usually show that it has only a few solutions.`, at: "N2.8.7" },
    { term: "Mediant", def: String.raw`The fraction $\frac{a+c}{b+d}$ formed from $\frac ab$ and $\frac cd$. It always lies strictly between them.`, at: "N2.9:thm-mediant", card: "farey-sequences" },
    { term: "Farey neighbors", def: String.raw`Fractions $\frac ab<\frac cd$ with $bc-ad=1$. No fraction between them has a denominator smaller than $b+d$, and the one with denominator $b+d$ is their mediant.`, at: "N2.9:thm-neighbors", card: "farey-sequences" },
    { term: "Continued fraction", def: String.raw`An expression $a_0+\cfrac1{a_1+\cfrac1{a_2+\cdots}}$, written $[a_0;a_1,a_2,\dots]$. A rational number has a finite one, whose terms are the quotients of the Euclidean algorithm.`, at: "N2.9:thm-finite", card: "continued-fraction-convergents" },
    { term: "Partial quotient", def: String.raw`One of the integers $a_0,a_1,a_2,\dots$ of a continued fraction; all but $a_0$ are positive.`, at: "N2.9:thm-finite" },
    { term: "Convergent", def: String.raw`The fraction $\frac{p_k}{q_k}=[a_0;a_1,\dots,a_k]$ obtained by cutting a continued fraction after $a_k$. Consecutive convergents satisfy $p_kq_{k-1}-p_{k-1}q_k=(-1)^{k-1}$.`, at: "N2.9:thm-conv", card: "continued-fraction-convergents" },
    { term: "Complete quotient", def: String.raw`The number $x_{k+1}>1$ with $x=[a_0;a_1,\dots,a_k,x_{k+1}]$ exactly; its integer part is the next partial quotient.`, at: "N2.9.3" },
    { term: "Error of a convergent", def: String.raw`The difference $x-\frac{p_k}{q_k}$, which alternates in sign and is less than $\frac1{q_k^2}$ in size.`, at: "N2.9:thm-alternate" },
    { term: "Periodic continued fraction", def: String.raw`A continued fraction whose partial quotients repeat from some point on, as for $\sqrt D$ with $D$ a positive nonsquare.`, at: "N2.9:thm-pellcf" },
    { term: "Decimal period", def: String.raw`The number of digits in the repeating block of a decimal. For $\frac aq$ in lowest terms with $q$ coprime to $10$ it is $\operatorname{ord}_q(10)$.`, at: "N2.10:thm-period", card: "repeating-decimals" },
    { term: "Preperiod", def: String.raw`The digits of a decimal before its repeating block. For $\frac aq$ in lowest terms with $q=2^\alpha5^\beta q'$ there are $\max(\alpha,\beta)$ of them.`, at: "N2.10:thm-preperiod" },
    { term: "Terminating decimal", def: String.raw`A decimal with finitely many digits; $\frac aq$ in lowest terms terminates exactly when $q$ has no prime factors other than $2$ and $5$.`, at: "N2.10:thm-preperiod", card: "terminating-decimals" },
    { term: "Repunit", def: String.raw`A number $11\ldots1$ whose digits are all $1$; with $k$ digits it is $\frac{10^k-1}9$.`, at: "N2.10.1" },
    { term: "Digit sum test", def: String.raw`$n\equiv s_b(n)\pmod m$ for every $n$ exactly when $m$ divides $b-1$, as with $3$ and $9$ in base ten.`, at: "N2.10:thm-basetest", card: "divisibility-rules" },
    { term: "Alternating digit sum", def: String.raw`The sum $d_0-d_1+d_2-\cdots$ of the digits of $n$ with alternating signs, which is congruent to $n$ modulo every divisor of $b+1$, as with $11$ in base ten.`, at: "N2.10:thm-basetest", card: "divisibility-rules" },
    { term: "Repeating block formula", def: String.raw`$0.\overline{B}_b=\frac B{b^k-1}$ for a block $B$ of $k$ digits in base $b$.`, at: "N2.10:thm-block", card: "repeating-decimals" },
    { term: "Rotation of a repeating block", def: String.raw`Moving the first digit of the block of $\frac aq$ to the end gives the block of $\frac{ba\bmod q}q$, so the rotations of a block are the blocks of the fractions $\frac{ab^i\bmod q}q$.`, at: "N2.10:thm-rotate" },
    { term: "Base-b expansion", def: String.raw`The digits of a number in base $b$, after the point as well as before it. The primes dividing $b$ decide whether and when the expansion of a fraction ends, and the order of $b$ the length of its repeat.`, at: "N2.10:thm-baseperiod", card: "base-conversion" },
    { term: "Periodic counting", def: String.raw`Counting the integers up to $N$ with a property that depends only on the residue modulo $m$: count one full block of $m$ residues, multiply, and add the partial block.`, at: "N2.11:thm-periodic" },
    { term: "Exponent conditions", def: String.raw`Conditions on an integer that are separate conditions on the exponent of each prime. The least integer meeting them takes the least allowed exponent at every prime.`, at: "N2.11:thm-least" },
    { term: "Second check", def: String.raw`A confirmation of an answer by a route different from the one that found it, such as a small case, another modulus or a direct count.`, at: "N2.11.5", card: "small-cases-pattern" }
  ],
  index: [
    { term: "alternating digit sum", find: String.raw`alternating (digit )?sum|alternating signs`, at: ["N2.10:thm-basetest"] },
    { term: "arithmetic functions", find: String.raw`arithmetic function`, at: ["N2.4.2"] },
    { term: "base conversion", find: String.raw`base[- ]\d+ digits`, at: ["N2.10.3"] },
    { term: "base-b expansion", find: String.raw`base[- ]\$?b\$? (expansion|digits)`, at: ["N2.10:thm-baseperiod"] },
    { term: "base-p digit sum", find: String.raw`s_p`, at: ["N2.5:cor-digits"] },
    { term: "best approximation", find: String.raw`best (rational )?approximation|closest fraction`, at: ["N2.9:thm-alternate"] },
    { term: "binary", see: "binary digits" },
    { term: "binary digits", find: String.raw`binary`, at: ["N2.5:cor-digits"] },
    { term: "binomial coefficient divisibility", at: ["N2.5.3", "N2.5:cor-nocarry"] },
    { term: "binomial coefficients mod p", see: "binomial coefficients modulo a prime" },
    { term: "binomial coefficients modulo a prime", find: String.raw`binom.{0,40}\\pmod ?\{?p`, at: ["N2.5:thm-lucas", "N2.5:thm-kummer"] },
    { term: "bounding", find: String.raw`bound(ing|ed)? `, at: ["N2.8.4"] },
    { term: "Brahmagupta–Fibonacci identity", find: String.raw`Brahmagupta`, at: ["N2.7:thm-bf"] },
    { term: "Bézout's identity", find: String.raw`B[ée]zout` },
    { term: "cancellation", find: String.raw`cancel`, at: ["N2.1:cor-cancel"] },
    { term: "carries", find: String.raw`carr(y|ies)`, at: ["N2.5:thm-kummer", "N2.10.3"] },
    { term: "casting out nines", see: "digit sum" },
    { term: "central binomial coefficients", find: String.raw`central binomial|binom\{2n\}\{n\}` },
    { term: "checking small cases", find: String.raw`small cases?`, at: ["N2.11.5"] },
    { term: "chicken McNugget theorem", see: "Frobenius number" },
    { term: "Chinese remainder theorem", find: String.raw`Chinese remainder`, at: ["N2.1:thm-crt"] },
    { term: "choosing a modulus", find: String.raw`choose (a|the) modulus|which modulus`, at: ["N2.6.4"] },
    { term: "coin problem", find: String.raw`coins?`, at: ["N2.8.2"] },
    { term: "combining moduli", at: ["N2.6.4"] },
    { term: "combining valuations and congruences", at: ["N2.11.3"] },
    { term: "compatibility condition", find: String.raw`compatib`, at: ["N2.1:thm-compat"] },
    { term: "complete quotient", find: String.raw`complete quotient`, at: ["N2.9.3"] },
    { term: "completing the square", find: String.raw`complet(e|ing) the square`, at: ["N2.7.5"] },
    { term: "composite modulus", find: String.raw`composite modul` },
    { term: "congruence classes", find: String.raw`residue class` },
    { term: "consecutive convergents", find: String.raw`consecutive convergents`, at: ["N2.9:thm-conv"] },
    { term: "consecutive integers", find: String.raw`consecutive (positive )?integers` },
    { term: "constructing a CRT solution", at: ["N2.1.5"] },
    { term: "constructing examples", find: String.raw`construct`, at: ["N2.11.2"] },
    { term: "continued fraction of a square root", at: ["N2.9.3", "N2.9:thm-pellcf"] },
    { term: "continued fractions", find: String.raw`continued fraction`, at: ["N2.9:thm-finite"] },
    { term: "convergents", find: String.raw`convergents?`, at: ["N2.9:thm-conv"] },
    { term: "converse of Wilson's theorem", at: ["N2.3:thm-wilson"] },
    { term: "coprime residues", find: String.raw`coprime to`, at: ["N2.4:def-phi"] },
    { term: "counting under restrictions", find: String.raw`count(ing)? .{0,30}(at most|up to|less than)`, at: ["N2.11.1"] },
    { term: "counting with the totient", at: ["N2.4.5"] },
    { term: "cube roots modulo m", find: String.raw`cube roots?` },
    { term: "cubes modulo m", find: String.raw`cubes?\b.{0,30}mod` },
    { term: "cycle of powers", find: String.raw`cycle`, at: ["N2.2:thm-eventual"] },
    { term: "cyclic numbers", find: String.raw`cyclic|142857`, at: ["N2.10.4"] },
    { term: "cyclic shifts", see: "rotation of a repeating block" },
    { term: "decimal expansions", see: "repeating decimals" },
    { term: "decimal period", at: ["N2.10.1", "N2.10:thm-period", "N2.10.5"] },
    { term: "descent", find: String.raw`descent`, at: ["N2.6:ex-descent"] },
    { term: "difference of two squares", find: String.raw`difference of (two )?squares`, at: ["N2.7:thm-diff"] },
    { term: "differences of powers", find: String.raw`a\^n ?- ?b\^n`, at: ["N2.5.4"] },
    { term: "digit constraints", find: String.raw`digits?`, at: ["N2.10.3"] },
    { term: "digit sum", find: String.raw`digit sum`, at: ["N2.5:cor-digits", "N2.10:thm-basetest"] },
    { term: "Diophantine equations", find: String.raw`Diophantine`, at: ["N2.8.1"] },
    { term: "discrete logarithm", find: String.raw`discrete log`, at: ["N2.3.4"] },
    { term: "divisibility tests", find: String.raw`divisibility (test|rule)`, at: ["N2.10:thm-basetest"] },
    { term: "divisibility tests in other bases", see: "divisibility tests" },
    { term: "divisor counting", find: String.raw`number of (positive )?divisors`, at: ["N2.4:thm-multfn"] },
    { term: "divisor function", find: String.raw`\\tau`, at: ["N2.4:thm-multfn"] },
    { term: "divisor pairing", find: String.raw`divisors? pairs?|pairs? of divisors|pair.{0,25}divisor` },
    { term: "divisor sums", find: String.raw`\\sum_\{d ?\\mid`, at: ["N2.4:thm-divsumfn"] },
    { term: "divisors of n^2", find: String.raw`divisors of \$?n\^2`, at: ["N2.8:thm-recip"] },
    { term: "Egyptian fractions", see: "unit fractions" },
    { term: "error of a convergent", find: String.raw`error`, at: ["N2.9:thm-alternate"] },
    { term: "Euclid's lemma", find: String.raw`Euclid's lemma|prime divides (a|the) product` },
    { term: "Euclidean algorithm", find: String.raw`Euclidean algorithm`, at: ["N2.9:thm-finite"] },
    { term: "Euler's criterion", at: ["N2.6:thm-euler"] },
    { term: "Euler's theorem", at: ["N2.2:thm-euler"] },
    { term: "Euler's totient function", find: String.raw`\\varphi`, at: ["N2.4:def-phi", "N2.4:thm-phiformula"] },
    { term: "eventually periodic", find: String.raw`eventually periodic`, at: ["N2.2:thm-eventual"] },
    { term: "existence of inverses", see: "modular inverse" },
    { term: "exponent conditions", find: String.raw`least .{0,20}(integer|number) (with|such that)`, at: ["N2.11:thm-least"] },
    { term: "exponential Diophantine equations", find: String.raw`exponential (Diophantine )?equation`, at: ["N2.8.7"] },
    { term: "extended Euclidean algorithm", find: String.raw`extended Euclid|back.substitut`, at: ["N2.1.1"] },
    { term: "factor pairs", find: String.raw`factor pairs?`, at: ["N2.8:thm-sfft"] },
    { term: "factorial pairing identity", at: ["N2.3:cor-factpair"] },
    { term: "factorial ratios", find: String.raw`factorial ratio`, at: ["N2.5.5"] },
    { term: "factorials", find: String.raw`n!`, at: ["N2.5:thm-legendre"] },
    { term: "factorials modulo a prime", find: String.raw`\(p-1\)!`, at: ["N2.3:thm-wilson"] },
    { term: "factorization identities", see: "differences of powers" },
    { term: "Farey neighbors", find: String.raw`Farey`, at: ["N2.9:thm-neighbors"] },
    { term: "Farey sequence", see: "Farey neighbors" },
    { term: "Fermat's Christmas theorem", see: "Fermat's two-squares theorem" },
    { term: "Fermat's little theorem", find: String.raw`Fermat's little`, at: ["N2.2:thm-flt"] },
    { term: "Fermat's two-squares theorem", at: ["N2.7:thm-fermat"] },
    { term: "finite enumeration", find: String.raw`finitely many`, at: ["N2.8.4"] },
    { term: "floor function", find: String.raw`\\lfloor`, at: ["N2.5:thm-legendre"] },
    { term: "fractions in lowest terms", find: String.raw`lowest terms` },
    { term: "freshman's dream", find: String.raw`freshman`, at: ["N2.5:thm-frosh"] },
    { term: "Frobenius number", find: String.raw`Frobenius`, at: ["N2.8:thm-frob"] },
    { term: "fundamental solution", find: String.raw`fundamental solution`, at: ["N2.9:thm-pellcf"] },
    { term: "Gauss's totient sum", at: ["N2.4:thm-gauss"] },
    { term: "Gaussian integers", find: String.raw`Gaussian integer` },
    { term: "gcd of powers minus one", find: String.raw`\\gcd\(\w\^\w ?- ?1|a\^\{\\gcd` },
    { term: "geometric series", find: String.raw`geometric (series|sum|progression)`, at: ["N2.10:thm-block"] },
    { term: "greatest common divisor", find: String.raw`\\gcd`, at: ["N2.1.2"] },
    { term: "half of the units are residues", at: ["N2.6:thm-half"] },
    { term: "Hensel lifting", see: "lifting a solution" },
    { term: "Hensel's lemma", see: "lifting a solution" },
    { term: "highest power of a prime", see: "valuations" },
    { term: "idempotents", find: String.raw`idempotent`, at: ["N2.1:thm-idem"] },
    { term: "index (discrete logarithm)", find: String.raw`\\operatorname\{ind\}`, at: ["N2.3.4"] },
    { term: "infinite descent", see: "descent" },
    { term: "integer points", see: "lattice points on a circle" },
    { term: "integer right triangles", see: "Pythagorean triples" },
    { term: "inverse modulo m", see: "modular inverse" },
    { term: "inverse pairing", find: String.raw`inverse pair|pair(s|ed)? (each|it) with its inverse`, at: ["N2.3.1"] },
    { term: "inverse totient problems", find: String.raw`\\varphi\(n\) ?=`, at: ["N2.4.4"] },
    { term: "investigations", at: ["N2.11.5"] },
    { term: "irrational numbers", find: String.raw`irrational`, at: ["N2.9.3"] },
    { term: "k-th power residues", find: String.raw`power residue`, at: ["N2.3:thm-kth"] },
    { term: "k-th roots modulo p", find: String.raw`k-?th roots?|\w+th roots?`, at: ["N2.3:thm-kth"] },
    { term: "Kummer's theorem", find: String.raw`Kummer`, at: ["N2.5:thm-kummer"] },
    { term: "Lagrange's theorem on roots", at: ["N2.6:thm-lagrange"] },
    { term: "last digits", find: String.raw`last (two |three )?digits` },
    { term: "last two digits", see: "last digits" },
    { term: "lattice points on a circle", find: String.raw`lattice points?`, at: ["N2.7:thm-r2"] },
    { term: "leading digits", find: String.raw`leading digit|first digit` },
    { term: "least common multiple", find: String.raw`\\operatorname\{lcm\}|least common multiple` },
    { term: "Legendre's formula", find: String.raw`Legendre`, at: ["N2.5:thm-legendre"] },
    { term: "lifting a solution", find: String.raw`lift(ing)?`, at: ["N2.1.6"] },
    { term: "lifting the exponent", find: String.raw`lifting the exponent`, at: ["N2.5:thm-lte", "N2.5:thm-lte2"] },
    { term: "linear congruences", find: String.raw`linear congruence`, at: ["N2.1:thm-linear"] },
    { term: "linear Diophantine equations", find: String.raw`ax ?\+ ?by`, at: ["N2.8.2"] },
    { term: "LTE", see: "lifting the exponent" },
    { term: "Lucas's theorem", find: String.raw`Lucas`, at: ["N2.5:thm-lucas"] },
    { term: "mediant", find: String.raw`mediant`, at: ["N2.9:thm-mediant"] },
    { term: "Mersenne numbers", find: String.raw`Mersenne|2\^\{?\w+\}? ?- ?1` },
    { term: "minimal solution", find: String.raw`minimal solution|smallest solution|least solution`, at: ["N2.6:ex-descent"] },
    { term: "minus one as a square", find: String.raw`-1.{0,30}(quadratic residue|square)`, at: ["N2.6:cor-minus1"] },
    { term: "mixed proof and answer problems", at: ["N2.11.4"] },
    { term: "modular exponentiation", see: "repeated squaring" },
    { term: "modular inverse", find: String.raw`inverse`, at: ["N2.1:def-inverse"] },
    { term: "modular obstruction", see: "choosing a modulus" },
    { term: "modulo 3", find: String.raw`modulo 3|\\pmod ?3` },
    { term: "modulo 4", find: String.raw`modulo 4|\\pmod ?4` },
    { term: "modulo 8", find: String.raw`modulo 8|\\pmod ?8` },
    { term: "modulo 9", find: String.raw`modulo 9|\\pmod ?9` },
    { term: "multiplicative functions", find: String.raw`multiplicative function`, at: ["N2.4:def-multfn"] },
    { term: "multiplicative inverse", see: "modular inverse" },
    { term: "multiplicative order", see: "order" },
    { term: "multiplicativity of solution counts", at: ["N2.1:thm-mult"] },
    { term: "negative Pell equation", find: String.raw`x\^2 ?- ?\w*y\^2 ?= ?-1|negative Pell` },
    { term: "noncoprime moduli", find: String.raw`noncoprime|not coprime`, at: ["N2.1:thm-compat"] },
    { term: "nonnegative solutions", find: String.raw`nonnegative (integer )?solutions?`, at: ["N2.8.2"] },
    { term: "nonresidues", find: String.raw`non-?residue`, at: ["N2.6:def-qr"] },
    { term: "nonunits", find: String.raw`nonunit`, at: ["N2.2.4"] },
    { term: "norm", find: String.raw`norm`, at: ["N2.8:thm-norm"] },
    { term: "number of digits", find: String.raw`-digit|digits long|number of digits` },
    { term: "number of divisors", see: "divisor counting" },
    { term: "number of solutions modulo m", find: String.raw`number of solutions`, at: ["N2.1:thm-mult"] },
    { term: "numerals as polynomials", find: String.raw`numeral|polynomial in \$?b`, at: ["N2.10:thm-basetest"] },
    { term: "odd divisor sums", find: String.raw`doubled squares?` },
    { term: "order", find: String.raw`\\operatorname\{ord\}`, at: ["N2.2:def-order", "N2.2:thm-orddiv"] },
    { term: "order divisibility theorem", at: ["N2.2:thm-orddiv"] },
    { term: "order of 10", at: ["N2.10.1", "N2.10:thm-period"] },
    { term: "order of a power", at: ["N2.3:thm-ordpow"] },
    { term: "ordering the unknowns", find: String.raw`x ?\\le ?y`, at: ["N2.8.4"] },
    { term: "orders modulo prime powers", see: "lifting the exponent" },
    { term: "p-adic valuation", see: "valuations" },
    { term: "parametrization", find: String.raw`parametri[sz]`, at: ["N2.7.4", "N2.8.6"] },
    { term: "parity", find: String.raw`parity` },
    { term: "partial quotients", find: String.raw`partial quotient`, at: ["N2.9:thm-finite"] },
    { term: "Pascal's triangle modulo a prime", find: String.raw`Pascal`, at: ["N2.5.6"] },
    { term: "Pell's equation", find: String.raw`Pell`, at: ["N2.8:thm-pell", "N2.9:thm-pellcf"] },
    { term: "Pell-type equations", find: String.raw`Pell-type|Pell type`, at: ["N2.8.3"] },
    { term: "perfect powers", find: String.raw`perfect (power|cube)` },
    { term: "perfect squares", find: String.raw`perfect square`, at: ["N2.7.1"] },
    { term: "period bounds", at: ["N2.2.5"] },
    { term: "period of a decimal", see: "decimal period" },
    { term: "periodic continued fractions", find: String.raw`periodic continued fraction`, at: ["N2.9:thm-pellcf"] },
    { term: "periodic counting", at: ["N2.11.1", "N2.11:thm-periodic"] },
    { term: "periods in other bases", see: "base-b expansion" },
    { term: "polynomial congruences", find: String.raw`polynomial congruence`, at: ["N2.1.6"] },
    { term: "polynomial roots modulo p", see: "Lagrange's theorem on roots" },
    { term: "positive definite forms", find: String.raw`positive definite`, at: ["N2.7.5"] },
    { term: "postage stamp problem", see: "coin problem" },
    { term: "power residue criterion", at: ["N2.6:lem-powres"] },
    { term: "power sums modulo a prime", at: ["N2.3:thm-powersum"] },
    { term: "powers of two", find: String.raw`2\^k` },
    { term: "preperiod", find: String.raw`preperiod`, at: ["N2.10:thm-preperiod"] },
    { term: "primality tests", find: String.raw`primality|prime test`, at: ["N2.3:thm-wilson"] },
    { term: "prime factorization", find: String.raw`prime factori[sz]ation|factori[sz]ation` },
    { term: "prime factors of n^2+1", find: String.raw`n\^2 ?\+ ?1`, at: ["N2.6:cor-minus1"] },
    { term: "prime powers", find: String.raw`prime powers?` },
    { term: "primes congruent to 1 modulo 4", find: String.raw`\\equiv ?1 ?\\pmod ?\{?4`, at: ["N2.7:thm-fermat"] },
    { term: "primes congruent to 3 modulo 4", find: String.raw`\\equiv ?3 ?\\pmod ?\{?4`, at: ["N2.7:thm-p3"] },
    { term: "primitive Pythagorean triples", find: String.raw`primitive (Pythagorean )?triple`, at: ["N2.7:thm-ppt"] },
    { term: "primitive root test", at: ["N2.3:thm-prtest"] },
    { term: "primitive roots", find: String.raw`primitive root`, at: ["N2.3:def-primroot", "N2.3:thm-primroot"] },
    { term: "product equations", find: String.raw`product equation`, at: ["N2.8.1"] },
    { term: "product of the units", at: ["N2.3:thm-unitprod"] },
    { term: "proof by contradiction", find: String.raw`contradiction` },
    { term: "purely periodic decimals", find: String.raw`purely periodic`, at: ["N2.10:thm-preperiod"] },
    { term: "Pythagorean triples", find: String.raw`Pythagorean`, at: ["N2.7:thm-ppt"] },
    { term: "quadratic congruences", find: String.raw`quadratic congruence`, at: ["N2.6.2"] },
    { term: "quadratic forms", find: String.raw`quadratic form`, at: ["N2.7.5", "N2.8.3"] },
    { term: "quadratic nonresidues", see: "nonresidues" },
    { term: "quadratic residues", find: String.raw`quadratic residue`, at: ["N2.6:def-qr"] },
    { term: "rational approximation", find: String.raw`approximation`, at: ["N2.9.1"] },
    { term: "rational circle points", see: "rational points" },
    { term: "rational points", find: String.raw`rational points?`, at: ["N2.7.4"] },
    { term: "reciprocal equation", at: ["N2.8:thm-recip"] },
    { term: "recurrences", find: String.raw`recurrence|recursion`, at: ["N2.9.4"] },
    { term: "reduced residue system", see: "coprime residues" },
    { term: "remainders", find: String.raw`remainder` },
    { term: "repeated squaring", find: String.raw`repeated squaring`, at: ["N2.2.1"] },
    { term: "repeating block", find: String.raw`repeating block`, at: ["N2.10:thm-block"] },
    { term: "repeating decimals", find: String.raw`repeating decimal`, at: ["N2.10.1", "N2.10:thm-period"] },
    { term: "repeating strings", at: ["N2.10.4"] },
    { term: "repetend", see: "repeating block" },
    { term: "representable numbers", find: String.raw`representable`, at: ["N2.8.2"] },
    { term: "representations as a sum of two squares", at: ["N2.7:thm-r2"] },
    { term: "repunits", find: String.raw`repunit`, at: ["N2.10.1"] },
    { term: "residue products", find: String.raw`residue product`, at: ["N2.3.5"] },
    { term: "residue tables", see: "squares modulo small numbers" },
    { term: "residues of each order", at: ["N2.4:thm-ordcount"] },
    { term: "reversible steps", find: String.raw`reversible`, at: ["N2.8.5"] },
    { term: "rotation of a repeating block", find: String.raw`rotat`, at: ["N2.10:thm-rotate"] },
    { term: "second check", find: String.raw`second check`, at: ["N2.11.5"] },
    { term: "self-inverse residues", find: String.raw`self-inverse`, at: ["N2.3:lem-selfinv"] },
    { term: "Simon's factoring trick", find: String.raw`Simon`, at: ["N2.8:thm-sfft"] },
    { term: "simultaneous congruences", see: "Chinese remainder theorem" },
    { term: "simultaneous restrictions", at: ["N2.6.5"] },
    { term: "square roots modulo p", find: String.raw`square roots?`, at: ["N2.6.2"] },
    { term: "square roots of one", find: String.raw`x\^2 ?\\equiv ?1`, at: ["N2.6:thm-sq1"] },
    { term: "squares between consecutive squares", find: String.raw`consecutive squares`, at: ["N2.7.1"] },
    { term: "squares modulo small numbers", find: String.raw`squares? (modulo|mod)`, at: ["N2.6:thm-tables"] },
    { term: "subgroups of the units", find: String.raw`subgroup`, at: ["N2.3.2"] },
    { term: "sum of digits", see: "digit sum" },
    { term: "sum of divisors", find: String.raw`\\sigma`, at: ["N2.4:thm-multfn"] },
    { term: "sum of the quadratic residues", at: ["N2.6:cor-sums"] },
    { term: "sum of the units", at: ["N2.4:thm-unitsum"] },
    { term: "sum of three squares", find: String.raw`three squares` },
    { term: "sum of two squares", find: String.raw`sums? of two squares`, at: ["N2.7:thm-two-sq"] },
    { term: "symmetric equations", find: String.raw`symmetric`, at: ["N2.8.4"] },
    { term: "system of congruences", see: "Chinese remainder theorem" },
    { term: "telescoping", find: String.raw`telescop` },
    { term: "terminating decimals", find: String.raw`terminat`, at: ["N2.10:thm-preperiod"] },
    { term: "testing for squares", find: String.raw`not a (perfect )?square`, at: ["N2.7.1"] },
    { term: "totient", see: "Euler's totient function" },
    { term: "totient function", see: "Euler's totient function" },
    { term: "totient identities", find: String.raw`totient identit`, at: ["N2.4.4"] },
    { term: "trailing zeros", find: String.raw`trailing zeros`, at: ["N2.5.2"] },
    { term: "triangular numbers", find: String.raw`triangular`, at: ["N2.9.5"] },
    { term: "triangular squares", find: String.raw`triangular squares?`, at: ["N2.9.5"] },
    { term: "two-adic valuation", find: String.raw`v_2`, at: ["N2.5:thm-lte2"] },
    { term: "unit circle", find: String.raw`unit circle`, at: ["N2.7.4"] },
    { term: "unit fractions", find: String.raw`unit fractions?`, at: ["N2.8.1", "N2.8.6"] },
    { term: "units", find: String.raw`\bunits?\b(?! digit)`, at: ["N2.1:thm-unit"] },
    { term: "units digit", find: String.raw`units digit` },
    { term: "universal exponent", find: String.raw`universal exponent`, at: ["N2.4:thm-lcmexp"] },
    { term: "valuations", find: String.raw`v_p`, at: ["N2.5:def-val", "N2.5:thm-valrules"] },
    { term: "Wilson's theorem", find: String.raw`Wilson`, at: ["N2.3:thm-wilson"] },
    { term: "working with digits", see: "digit constraints" }

  ]
};
