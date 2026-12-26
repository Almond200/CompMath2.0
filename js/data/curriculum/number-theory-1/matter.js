// Number Theory I: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/AUTHORING-STANDARD.md §15.1). The back matter's other pages (the theorem
// and formula index, the references) and the index's links are generated from the chapters by
// js/textbooks.js; tools/curriculum/check-matter.cjs checks every location here, and
// tools/curriculum/verify/n1_front.py every self-check answer.
//
// Locations ("at"): "N1.5" a chapter, "N1.5.3" a section, "N1.5:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["number-theory-1"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Number Theory I is about whole numbers. Everybody knows them, and still they pose problems that no formula solves at once. In how many zeros does $2009!$ end? Which years are both a square and a cube? Can you pay exactly $43$ dollars with bills of $6$, $9$ and $20$?

The first problems are at the level of the AMC 8. The last ones are full AMC 10 and AMC 12 problems, with some from the AIME.

### Another kind of question

In algebra you usually look for the number that solves an equation. In number theory the first question is often whether there can be such a number at all. Three ideas come back in every chapter.

- __Factors.__ Every integer is built from primes in exactly one way. If you know the primes and their exponents, you know all divisors, the gcd, the lcm and much more.
- __Remainders.__ A huge number like $7^{2024}$ cannot be written on a page. But its last digit can be found in one line, because remainders repeat.
- __Bounds.__ Between $3$ and $4$ there is no integer. So a rough estimate can leave a short list, and a short list can be tested.

The solutions also teach a habit: an example is not a proof. If a pattern holds ten times, ask why. And if a rule excludes all numbers but one, test this one.

### The idea of the book

- __Divisibility and primes__ (Chapters N1.1 and N1.2): what "divides" means, and the unique factorization.
- __Common divisors and exponents__ (Chapters N1.3 and N1.4): gcd, lcm, the Euclidean algorithm, and counting divisors.
- __How numbers are written__ (Chapters N1.5 and N1.6): digits, other bases, decimals, the whole part, and rational and irrational numbers.
- __Remainders and equations__ (Chapters N1.7 and N1.8): congruences, the calendar, and equations that only integers may solve.
- __Choosing the method__ (Chapter N1.9): mixed problems without a label.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of them come from past contests: the AMC 8, AMC 10 and AMC 12 with their predecessor the AHSME, the Canadian Pascal, Cayley and Fermat contests, HMMT and many other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Number Theory I Review}} mixes problems that need two or more chapters at once.

You need arithmetic and some algebra, listed under {{go:front/prerequisites|Prerequisites}} with a short self-check. The next volume, Number Theory II, starts where this one ends.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in number theory, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 700 | __Too early.__ Most Practice Problems would be out of reach. Practice whole-number arithmetic first; the self-check on the Prerequisites page shows what is needed. |
| 700 to 1000 | __A stretch.__ You know divisors and remainders from school. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1000 to 1500 | __The best fit.__ You solve AMC 8 problems on divisors and remainders, and not yet the AMC 10 ones. Read everything, and work most of the problems. |
| 1500 to 1800 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 1800 | __Probably too easy.__ Counting divisors, working with remainders and solving linear equations in integers are routine. Go to Number Theory II. |

Half of the contest problems in this book are rated between 1100 and 1700; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in number theory, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra I.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A first question, the chapter's idea, and a list headed "What you need" that names what the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered Theorems with their proofs, worked Examples, a Checkpoint, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for them, the usual mistakes, and where the ideas are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it for a few minutes first, then read the solution and notice what suggested the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone, without first looking back at the Examples. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: recognizing the tool is the exercise. |
| Challenge Problem | Harder problems that combine the chapter's ideas, in rising difficulty | Expect to spend real time on each. A first reading can leave the last few for later. |

Items are numbered through the chapter by kind: "Example 5.4" is the fourth Example of Chapter N1.5. Theorems have their own count ("Theorem 5.2"), and so have figures ("Figure 6.3").

### Small numbers first

The best tool in number theory is a small case. If a problem asks about $100$ lockers, try $10$. If it asks about $3^{999}$, write down $3^1,3^2,3^3,\dots$ until something repeats. A list of six or eight numbers often shows the whole idea. Then the real work begins: find the reason, so that you know that the pattern goes on.

### Is the answer complete?

Many answers here are lists: all primes, all pairs, all remainders. So there are two things to test at the end. Does every number on your list work? And why can there not be another one? The second question is the harder one, and the solutions always answer it.

### Long practice sets

The practice sets are long, because the methods come in many variants. You need not finish a set before going on. In a set of twelve problems or more, five to eight are marked with a flag. They are the essential ones: they rise in difficulty and show the main kinds of problem in the section. Do these on your first pass, go to the next section, and come back later for the rest. Problems that you meet again after a week teach more than ten of a kind in a row.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:essential}} __Essential:__ a problem to do on your first pass through a long practice set.
- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $\frac{3}{4}$ as 3/4 and $2\sqrt3$ as 2sqrt(3). Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. Several answers are separated by commas in any order. A multiple-choice problem from a contest takes its letter. A proof problem has a box for your argument instead, and its solution can be opened once something is written.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

Read the chapters in order the first time. If you know some of the material already, these are the main dependencies.

- Chapters N1.1 to N1.3 are the base. Everything later uses them.
- Chapter N1.4 (counting divisors) needs only these three.
- Chapter N1.5 (digits and bases) uses mostly division with remainder. Its sections on decimals need lowest terms from Chapter N1.3.
- Chapter N1.6 (whole parts and rational numbers) uses bases and decimals from Chapter N1.5.
- Chapter N1.7 (congruences) needs Chapters N1.1 and N1.3. If remainders interest you most, you can read it before Chapters N1.4 to N1.6.
- Chapter N1.8 (integer equations) uses Chapters N1.3, N1.4 and N1.7.
- Chapter N1.9 uses all the others.

Every section of this book is part of the course. In the later volumes, a section marked (Optional) can be skipped: nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book needs arithmetic and the beginning of algebra. Each chapter's Introduction lists what that chapter needs, and this page collects the list.

### Arithmetic

- Long division with a remainder. For example, $100=7\cdot14+2$.
- The multiplication table backwards: $91=7\cdot13$ is easy to miss.
- Fractions: common denominators and lowest terms.
- Powers of small numbers. $2^{10}=1{,}024$ is worth knowing, and so are the squares up to $30^2$ and the cubes up to $10^3$.

### Algebra

- Calculating with letters, taking out a common factor, and $a^2-b^2=(a-b)(a+b)$. This is Chapter A1.1 of Algebra I.
- Equations and systems with two unknowns (A1.2).
- Sums of consecutive integers (A1.9).
- Rules for powers and roots (A1.4), from Chapter N1.2 on.
- Quadratic equations (A1.5) and rules for inequalities (A1.8). Single problems use them from Chapter N1.3 on, and Chapters N1.6 and N1.8 more often.

Algebra I and this book can be read side by side. After the first five chapters of Algebra I nothing important is missing.

### Geometry

Section N1.8.4 is about right triangles with integer sides and uses the Pythagorean theorem (G1.4). A few other problems need the area of a rectangle or a triangle, or the angles of a polygon (G1.7).

### Self-check

Ten short problems. Work without a calculator. If two or more go wrong, practice those skills before you go far into Chapter N1.1. The solutions show each step.

{{item:pre-divide}}

{{item:pre-remainder}}

{{item:pre-lowest}}

{{item:pre-fraction}}

{{item:pre-power}}

{{item:pre-squares}}

{{item:pre-equation}}

{{item:pre-system}}

{{item:pre-sum}}

{{item:pre-count}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $a\mid b$, $a\nmid b$ | $a$ divides $b$; $a$ does not divide $b$ |
| $\gcd(a,b)$ | The greatest common divisor |
| $\text{lcm}(a,b)$ | The least common multiple |
| $a\equiv b\pmod m$ | $a$ and $b$ leave the same remainder on division by $m$ |
| $\lfloor x\rfloor$ | The floor: the largest integer that is at most $x$ |
| $\lceil x\rceil$ | The ceiling: the smallest integer that is at least $x$ |
| $n!$ | The product $1\cdot2\cdot3\cdots n$, with $0!=1$ |
| $\tau(n)$, $\sigma(n)$ | The number and the sum of the positive divisors of $n$ |
| $v_p(n)$ | The exponent of the prime $p$ in $n$ |
| $\overline{abc}$ | The number with the digits $a$, $b$ and $c$, so $100a+10b+c$ |
| $1101_2$ | A number written in base $2$. Without an index the base is $10$. |
| $0.\overline{27}$ | A repeating decimal: $0.272727\dots$ |

### Conventions

- __Integers__ are $\dots,-2,-1,0,1,2,\dots$ The positive integers begin with $1$. If $0$ is allowed, the text says "nonnegative".
- __Divisors__ are positive, unless the text says otherwise. $1$ and $n$ are divisors of $n$. The proper divisors are all except $n$.
- __Primes__ begin with $2$. The number $1$ is neither prime nor composite.
- __Remainders__ are between $0$ and $m-1$ on division by $m$, for negative numbers, too. So $-7$ leaves $3$ on division by $5$.
- __Digits.__ The first digit of a number is not $0$. A row of letters like $aabb$ stands for a number with these digits where the text says so. Otherwise $ab$ is a product.
- __Choices.__ A solution of a multiple-choice problem ends with the letter of the choice.
- __The box__ $\square$ marks the end of a proof.` }
  ],

  items: {
    "pre-divide": { kind: "checkpoint",
      q: String.raw`Calculate $2009\div41$.`,
      answer: "49",
      solution: String.raw`$41\cdot50=2050$ is one $41$ too much. So $41\cdot49=2009$.` },
    "pre-remainder": { kind: "checkpoint",
      q: String.raw`Divide $1{,}000$ by $37$. What is the remainder?`,
      answer: "1",
      solution: String.raw`$37\cdot27=999$. So $1{,}000=37\cdot27+1$, and the remainder is $1$.` },
    "pre-lowest": { kind: "checkpoint",
      q: String.raw`Write $\frac{84}{126}$ in lowest terms.`,
      answer: "2/3",
      solution: String.raw`Both numbers are multiples of $42$: $\frac{84}{126}=\frac{2\cdot42}{3\cdot42}=\frac23$. In small steps, divide by $2$, by $3$ and by $7$.` },
    "pre-fraction": { kind: "checkpoint",
      q: String.raw`Calculate $\frac5{12}+\frac7{18}$.`,
      answer: "29/36",
      solution: String.raw`The smallest common denominator is $36$: $\frac{15}{36}+\frac{14}{36}=\frac{29}{36}$.` },
    "pre-power": { kind: "checkpoint",
      q: String.raw`Calculate $2^7-5^3$.`,
      answer: "3",
      solution: String.raw`$2^7=128$ and $5^3=125$. The difference is $3$.` },
    "pre-squares": { kind: "checkpoint",
      q: String.raw`Calculate $51^2-49^2$ without calculating the two squares.`,
      answer: "200",
      solution: String.raw`$a^2-b^2=(a-b)(a+b)$ gives $2\cdot100=200$.` },
    "pre-equation": { kind: "checkpoint",
      q: String.raw`Solve $7x-12=3x+20$.`,
      answer: "8",
      solution: String.raw`Subtract $3x$ and add $12$ on both sides: $4x=32$, so $x=8$. Test: $44=44$.` },
    "pre-system": { kind: "checkpoint",
      q: String.raw`The sum of two numbers is $20$, and their difference is $6$. Find their product.`,
      answer: "91",
      solution: String.raw`Adding both equations gives twice the larger number: $26$. So the numbers are $13$ and $7$, and the product is $91$.` },
    "pre-sum": { kind: "checkpoint",
      q: String.raw`Calculate $1+2+3+\cdots+40$.`,
      answer: "820",
      solution: String.raw`The average of the $40$ numbers is $\frac{1+40}2=20.5$. The sum is $40\cdot20.5=820$.` },
    "pre-count": { kind: "checkpoint",
      q: String.raw`How many positive integers $n$ satisfy $3n+5<50$?`,
      answer: "14",
      solution: String.raw`$3n<45$, so $n<15$. These are the numbers $1,\dots,14$. ($15$ itself does not count, because $3\cdot15+5=50$.)` }
  },

  glossary: [
    { term: "Alternating digit sum", def: String.raw`The digits added and subtracted in turn, beginning at the units. It leaves the same remainder as the number on division by $11$.`, at: ["N1.1.3", "N1.5.6"] },
    { term: "Base", def: String.raw`The number $b$ whose powers give the places of a numeral. In base $b$ the digits go from $0$ to $b-1$.`, at: "N1.5:def-base", card: "base-conversion" },
    { term: "Bézout's identity", def: String.raw`The gcd of $a$ and $b$ can be written as $ax+by$ with integers $x$ and $y$.`, at: "N1.3:thm-bezout", card: "bezouts-identity" },
    { term: "Bound", def: String.raw`A number that a quantity cannot exceed or fall below. For integers a bound leaves only finitely many cases.`, at: ["N1.6.4", "N1.8.3"] },
    { term: "Candidate", def: String.raw`A number that has passed the necessary conditions. It must still be tested in the original problem.`, at: "N1.9.2" },
    { term: "Carry", def: String.raw`What goes to the next place when a sum or a product in one place reaches the base.`, at: ["N1.5.1", "N1.6.3"], card: "digit-sum-carries" },
    { term: "Ceiling", def: String.raw`The smallest integer that is at least $x$, written $\lceil x\rceil$.`, at: "N1.6:def-ceil" },
    { term: "Common divisor", def: String.raw`A number that divides each of the given numbers.`, at: "N1.3.1" },
    { term: "Common multiple", def: String.raw`A number that is a multiple of each of the given numbers.`, at: ["N1.1.4", "N1.3.1"], card: "lcm-common-multiples" },
    { term: "Composite", def: String.raw`An integer greater than $1$ that is not prime, so a product of two smaller positive integers.`, at: "N1.2:def-prime" },
    { term: "Congruent", def: String.raw`Two integers are congruent modulo $m$ if $m$ divides their difference. Then they leave the same remainder.`, at: "N1.7:def-cong", card: "modular-basics" },
    { term: "Converse", def: String.raw`The statement with the two directions exchanged. It needs its own proof, because it can be false when the statement is true.`, at: "N1.9.2" },
    { term: "Coprime", def: String.raw`Another word for relatively prime.`, at: "N1.3:def-coprime", card: "consecutive-coprime" },
    { term: "Counterexample", def: String.raw`A single case in which a general statement is false. One is enough.`, at: "N1.9.2" },
    { term: "Cycle", def: String.raw`A block of remainders or digits that comes again and again.`, at: ["N1.7.2", "N1.5.3"], card: "last-digit-patterns" },
    { term: "Digit sum", def: String.raw`The sum of the digits of a number. It leaves the same remainder as the number on division by $9$.`, at: ["N1.1.3", "N1.5.2"], card: "divisibility-rules" },
    { term: "Diophantine equation", def: String.raw`An equation for which only integer solutions are wanted.`, at: "N1.8.1", card: "chicken-mcnugget" },
    { term: "Divides", def: String.raw`$a$ divides $b$ if $b=ak$ for an integer $k$. We write $a\mid b$.`, at: "N1.1:def-div" },
    { term: "Divisor", def: String.raw`A positive integer that divides $n$. "Factor" means the same.`, at: "N1.1:def-div" },
    { term: "Divisor pair", def: String.raw`Two divisors with the product $n$. One of them is at most $\sqrt n$.`, at: ["N1.2.1", "N1.4.1"] },
    { term: "Euclidean algorithm", def: String.raw`Repeated division with remainder. The last remainder that is not $0$ is the gcd.`, at: "N1.3:thm-euclid", card: "euclidean-algorithm" },
    { term: "Euclid's lemma", def: String.raw`If a prime divides a product, it divides one of the factors.`, at: "N1.3:thm-lemma", card: "euclids-lemma" },
    { term: "Even", def: String.raw`A multiple of $2$. The number $0$ is even.`, at: "N1.1:def-par" },
    { term: "Exponent of a prime", def: String.raw`How often a prime $p$ occurs in the prime factorization of $n$, written $v_p(n)$. It is $0$ if $p$ does not divide $n$.`, at: "N1.4:def-val", card: "p-adic-valuation" },
    { term: "Factorial", def: String.raw`The product $n!=1\cdot2\cdot3\cdots n$.`, at: "N1.4.3", card: "legendres-formula" },
    { term: "Family of solutions", def: String.raw`All solutions of an equation, described with a parameter that runs through the integers.`, at: "N1.8:thm-family" },
    { term: "Floor", def: String.raw`The largest integer that is at most $x$, written $\lfloor x\rfloor$.`, at: ["N1.1:def-floor", "N1.6.1"], card: "floor-multiples" },
    { term: "Greatest common divisor", def: String.raw`The largest number that divides all the given numbers, for short the gcd.`, at: "N1.3:def-gcd", card: "gcd-lcm-product" },
    { term: "Integer", def: String.raw`A whole number: positive, negative or $0$.`, at: "N1.1.1" },
    { term: "Inverse", def: String.raw`A number whose product with $a$ is congruent to $1$ modulo $m$. It exists exactly when $a$ and $m$ are relatively prime.`, at: "N1.7.3", card: "modular-inverse" },
    { term: "Irrational", def: String.raw`A real number that is not a fraction of two integers, for example $\sqrt2$.`, at: "N1.6:def-rat" },
    { term: "Leap year", def: String.raw`A year with $366$ days: the number of the year is a multiple of $4$, but a multiple of $100$ only counts if it is a multiple of $400$.`, at: "N1.7:thm-year", card: "calendar-problems" },
    { term: "Least common multiple", def: String.raw`The smallest positive number that is a multiple of all the given numbers, for short the lcm.`, at: "N1.3:def-gcd", card: "gcd-lcm-product" },
    { term: "Legendre's formula", def: String.raw`The exponent of a prime $p$ in $n!$ is $\lfloor\frac np\rfloor+\lfloor\frac n{p^2}\rfloor+\cdots$`, at: "N1.4:thm-legendre", card: "legendres-formula" },
    { term: "Linear combination", def: String.raw`A number of the form $ax+by$ with integers $x$ and $y$.`, at: "N1.3:thm-comb" },
    { term: "Linear congruence", def: String.raw`A congruence $ax\equiv b\pmod m$ with the unknown $x$.`, at: "N1.7:thm-lin" },
    { term: "Lowest terms", def: String.raw`A fraction whose numerator and denominator are relatively prime.`, at: "N1.3.4" },
    { term: "Modulus", def: String.raw`The number $m$ in a congruence modulo $m$.`, at: "N1.7:def-cong" },
    { term: "Multiple", def: String.raw`$b$ is a multiple of $a$ if $a$ divides $b$. The number $0$ is a multiple of every integer.`, at: "N1.1:def-div" },
    { term: "Necessary condition", def: String.raw`A condition that every solution satisfies. It can exclude numbers, but it does not prove that one works.`, at: "N1.9:def-necessary" },
    { term: "Odd", def: String.raw`Not a multiple of $2$, so of the form $2k+1$.`, at: "N1.1:def-par" },
    { term: "Pairwise relatively prime", def: String.raw`Several numbers of which any two are relatively prime.`, at: "N1.3.4" },
    { term: "Palindrome", def: String.raw`A number that reads the same from both sides, like $1{,}331$.`, at: ["N1.5.2", "N1.9.2"] },
    { term: "Parameter", def: String.raw`A letter that runs through the integers and names the members of a family.`, at: ["N1.8.1", "N1.8.5"] },
    { term: "Parity", def: String.raw`The property of being even or odd.`, at: "N1.1.2" },
    { term: "Perfect cube", def: String.raw`A number $n^3$ with an integer $n$. All exponents in its prime factorization are multiples of $3$.`, at: "N1.2:thm-power" },
    { term: "Perfect power", def: String.raw`A number $a^k$ with $k\ge2$. The exponents of its primes have a common divisor greater than $1$.`, at: "N1.2:thm-power" },
    { term: "Perfect square", def: String.raw`A number $n^2$ with an integer $n$. All exponents in its prime factorization are even.`, at: "N1.2:thm-power", card: "perfect-square-divisors" },
    { term: "Period", def: String.raw`The length of the shortest block that repeats, in a decimal or in a list of remainders.`, at: ["N1.5.3", "N1.7.5"], card: "repeating-decimals" },
    { term: "Place value", def: String.raw`What a digit counts at its place. In $352$ the digit $5$ counts $50$.`, at: "N1.5.1" },
    { term: "Prime", def: String.raw`An integer greater than $1$ whose only positive divisors are $1$ and itself.`, at: "N1.2:def-prime", card: "primes-6k" },
    { term: "Prime factorization", def: String.raw`A number written as a product of primes. Apart from the order there is only one.`, at: "N1.2:thm-fta", card: "fundamental-theorem-arithmetic" },
    { term: "Primitive triple", def: String.raw`A Pythagorean triple whose three numbers have no common factor.`, at: "N1.8:def-triple" },
    { term: "Proper divisor", def: String.raw`A divisor of $n$ other than $n$ itself.`, at: ["N1.4.2"] },
    { term: "Pythagorean triple", def: String.raw`Three positive integers with $a^2+b^2=c^2$, like $3,4,5$.`, at: "N1.8:def-triple", card: "pythagorean-triples" },
    { term: "Quotient", def: String.raw`The integer $q$ in $a=qm+r$, the division of $a$ by $m$ with remainder.`, at: ["N1.1.1", "N1.6:thm-qr"] },
    { term: "Rational", def: String.raw`A number that is a fraction of two integers.`, at: "N1.6:def-rat" },
    { term: "Relatively prime", def: String.raw`Two integers with the gcd $1$.`, at: "N1.3:def-coprime", card: "consecutive-coprime" },
    { term: "Remainder", def: String.raw`The number $r$ in $a=qm+r$ with $0\le r<m$.`, at: ["N1.1.1", "N1.6:thm-qr"] },
    { term: "Repeating decimal", def: String.raw`A decimal in which a block of digits repeats without end.`, at: "N1.5:thm-rep", card: "repeating-decimals" },
    { term: "Residue class", def: String.raw`All integers that leave the same remainder on division by $m$.`, at: ["N1.1.2", "N1.7.1"] },
    { term: "Discrete interval", def: String.raw`The integers between two bounds. If both ends count, there are (last) $-$ (first) $+\,1$ of them.`, at: ["N1.1.4", "N1.8:thm-count"], card: "fencepost-counting" },
    { term: "Equal remainders", def: String.raw`Two integers leave the same remainder on division by $m$ exactly when $m$ divides their difference.`, at: "N1.1:thm-rem", card: "subtract-equal-remainders" },
    { term: "Integer part", def: String.raw`The largest integer that is at most $x$; another name for the floor.`, at: "N1.1:def-floor", card: "floor-basics" },
    { term: "Sieve of Eratosthenes", def: String.raw`A way to list the primes: cross out the multiples of each prime, one prime after the other.`, at: "N1.2.1" },
    { term: "Fundamental Theorem of Arithmetic", def: String.raw`Every integer greater than $1$ is a product of primes in exactly one way, apart from the order.`, at: ["N1.2:thm-fta", "N1.3:thm-unique"], card: "fundamental-theorem-arithmetic" },
    { term: "Sufficient condition", def: String.raw`A condition that guarantees a solution. There may be solutions that do not satisfy it.`, at: "N1.9:def-necessary" },
    { term: "Terminating decimal", def: String.raw`A decimal with finitely many digits. In lowest terms the denominator has only the primes $2$ and $5$.`, at: "N1.5:thm-term", card: "terminating-decimals" },
    { term: "Trailing zeros", def: String.raw`The zeros at the end of a number. Their number is the exponent of $10$.`, at: ["N1.4.3", "N1.4.5"], card: "trailing-zeros" },
    { term: "Factor tuple", def: String.raw`A list of positive integers with a given product. We count such lists by giving out the equal prime factors, one prime after the other.`, at: "N1.4.6", card: "stars-and-bars" },
    { term: "Binary", def: String.raw`Base $2$. The only digits are $0$ and $1$, and the places are the powers of $2$.`, at: ["N1.5.1", "N1.6.3"], card: "base-conversion" },
    { term: "Cryptarithm", def: String.raw`A calculation in which letters stand for digits. Equal letters are equal digits, and the columns and their carries decide them.`, at: "N1.5.4", card: "cryptarithms" },
    { term: "Prefix of a decimal", def: String.raw`The digits after the point that stand before the repeating block.`, at: "N1.5:thm-pre", card: "repeating-decimals" },
    { term: "Rounding", def: String.raw`Replacing a number by a near one that is easier to use. A rounded number tells us an interval in which the true one lies.`, at: "N1.6.4", card: "rounding-ranges" },
    { term: "Units digit", def: String.raw`The last digit of a number, which is its remainder on division by $10$.`, at: "N1.7.5", card: "last-digit-patterns" },
    { term: "Last digits", def: String.raw`The remainder of a number on division by $10$, $100$ and so on. The last digits of powers repeat.`, at: "N1.7:thm-units", card: "last-digit-patterns" },
    { term: "Obstruction", def: String.raw`A modulus that shows that an equation has no solution, because the two sides cannot leave the same remainder.`, at: "N1.7.4", card: "choose-modulus" },
    { term: "Difference of two squares", def: String.raw`$x^2-y^2=(x-y)(x+y)$. For integers the two factors are both even or both odd.`, at: ["N1.8:thm-diff", "N1.2.6"], card: "difference-of-squares-rep" },
    { term: "Factorization method", def: String.raw`Writing an equation as a product that equals a known integer. Then only the divisors of that integer are left to try.`, at: "N1.8:thm-product", card: "sfft" },
    { term: "Gap between squares", def: String.raw`The distance from $n^2$ to $(n+1)^2$, which is $2n+1$. No square lies strictly between two neighbors.`, at: "N1.8:thm-gap", card: "squeeze-between-squares" }
  ],

  index: [
    { term: "alternating digit sum", find: String.raw`alternating (digit )?sum` },
    { term: "amounts that can be paid", at: ["N1.3.5"] },
    { term: "answers, typing", at: ["front/how-to-use"] },
    { term: "arrangement of factors", see: "factor tuples" },
    { term: "base", at: ["N1.5.1", "N1.5.6", "N1.6.3"] },
    { term: "base 2 (binary)", find: String.raw`base \$2\$|binary` },
    { term: "base with an unknown value", find: String.raw`unknown base|which base|such a base` },
    { term: "bases other than ten, arithmetic in", at: ["N1.5.1", "N1.6.3"] },
    { term: "block of digits that repeats", at: ["N1.2.2", "N1.5.3"] },
    { term: "blocks with the same floor", at: ["N1.6.1"] },
    { term: "bound for the largest fraction", at: ["N1.8:thm-largest"] },
    { term: "bound on a carry", at: ["N1.5:thm-carry", "N1.6:thm-mult"] },
    { term: "brackets in a divisor sum", at: ["N1.4:thm-sigma"] },
    { term: "Bézout's identity", at: ["N1.3.3", "N1.3.5"] },
    { term: "bells and lights", see: "meeting of two cycles" },
    { term: "binary", see: "base 2 (binary)" },
    { term: "bounds", at: ["N1.6.4", "N1.8.3", "N1.8.5"] },
    { term: "calendar and days of the week", find: String.raw`days? of the week|weekday|Monday|Friday` },
    { term: "calendar and weekdays", find: String.raw`weekday|leap year` },
    { term: "candidates, testing", at: ["N1.9.2"] },
    { term: "canceling in a congruence", at: ["N1.7.3"] },
    { term: "carries", at: ["N1.5.1", "N1.5.2", "N1.6.3"] },
    { term: "casework", at: ["N1.9.3"] },
    { term: "ceiling", find: String.raw`ceiling` },
    { term: "century, days in a", at: ["N1.7.6"] },
    { term: "check at the end", at: ["N1.9.2"] },
    { term: "clock arithmetic", find: String.raw`\bclock` },
    { term: "coins and stamps", find: String.raw`\bcoins?\b|\bstamps?\b` },
    { term: "columns in an addition", at: ["N1.5.4"] },
    { term: "combination of two numbers", at: ["N1.1:thm-div", "N1.3:thm-comb"] },
    { term: "common factor in a sum", at: ["N1.3:thm-gxgy"] },
    { term: "common multiples", at: ["N1.1.4", "N1.3.1"] },
    { term: "comparing exponents", at: ["N1.2:thm-divexp"] },
    { term: "comparing large powers", at: ["N1.6.4"] },
    { term: "completing a product", at: ["N1.8.2"] },
    { term: "composite numbers", at: ["N1.2.1", "N1.2.6"] },
    { term: "congruence", at: ["N1.7.1"] },
    { term: "congruences, two", see: "two congruences" },
    { term: "consecutive integers, one of them a multiple", at: ["N1.1.1"] },
    { term: "consecutive integers, product of", find: String.raw`product of (two|three|four|five|\$\w+\$)? ?consecutive` },
    { term: "consecutive integers, sum of", at: ["N1.9.4"] },
    { term: "converse", find: String.raw`\bconverse\b` },
    { term: "coprime", see: "relatively prime" },
    { term: "counterexample", find: String.raw`counterexample` },
    { term: "counting divisors", at: ["N1.4.1", "N1.4.5"] },
    { term: "counting multiples", at: ["N1.1.4"] },
    { term: "counting numerals in order", at: ["N1.6.3"] },
    { term: "cryptarithms", see: "letters for digits" },
    { term: "cube and square at the same time", at: ["N1.2.5"] },
    { term: "cubes", find: String.raw`perfect cubes?` },
    { term: "cycle of remainders", at: ["N1.7.2", "N1.7.5"] },
    { term: "cycle that begins late", at: ["N1.7.2"] },
    { term: "decimals, repeating", at: ["N1.5.3", "N1.5.5"] },
    { term: "decimals, terminating", at: ["N1.5.3"] },
    { term: "denominators and the period of a decimal", at: ["N1.5:thm-rep"] },
    { term: "denominators with only 2 and 5", at: ["N1.5:thm-term"] },
    { term: "difference of powers", at: ["N1.2.6"] },
    { term: "difference of two solutions", at: ["N1.8.5"] },
    { term: "difference of two squares", at: ["N1.8.2"] },
    { term: "differences and common divisors", at: ["N1.1.1", "N1.3.2"] },
    { term: "digit problems", at: ["N1.5.4"] },
    { term: "digit sum", at: ["N1.1.3", "N1.5.2", "N1.5.6"] },
    { term: "digit sum and carries", at: ["N1.5:thm-carrysum"] },
    { term: "digits, arranging given", at: ["N1.5:thm-place"] },
    { term: "digits, missing", at: ["N1.1.3", "N1.5.6"] },
    { term: "digits, number of", at: ["N1.6.4"] },
    { term: "Diophantine equations, linear", at: ["N1.8.1", "N1.8.5"] },
    { term: "distributing equal factors", at: ["N1.4.6"] },
    { term: "divides, meaning of", at: ["N1.1.1"] },
    { term: "divisibility by 2, 4 and 8", at: ["N1.1.3"] },
    { term: "divisibility by 3 and 9", at: ["N1.1.3", "N1.5.6"] },
    { term: "divisibility by 7", find: String.raw`divisib(le|ility) by \$7\$|multiple of \$7\$` },
    { term: "divisibility by 11", at: ["N1.1.3", "N1.5.6"] },
    { term: "divisible by two numbers", at: ["N1.1:thm-both"] },
    { term: "division with remainder", at: ["N1.1.1", "N1.6.1"] },
    { term: "divisor pairs", at: ["N1.2.1", "N1.4.1"] },
    { term: "divisors in pairs", at: ["N1.4.1", "N1.4.2"] },
    { term: "divisors, number of", see: "counting divisors" },
    { term: "divisors, odd number of", find: String.raw`thm-oddtau` },
    { term: "divisors of a factorial", at: ["N1.4.5"] },
    { term: "divisors, product of", find: String.raw`thm-proddiv` },
    { term: "divisors, sum of", find: String.raw`thm-sigma` },
    { term: "Egyptian fractions", see: "unit fractions" },
    { term: "endpoints, counting between", at: ["N1.6.4", "N1.8.5"] },
    { term: "equations with fractions", at: ["N1.8.2", "N1.8.3"] },
    { term: "Eratosthenes, sieve of", find: String.raw`Eratosthenes` },
    { term: "Euclidean algorithm", at: ["N1.3.2", "N1.3.5"] },
    { term: "Euclid's lemma", at: ["N1.3.3"] },
    { term: "Euclid's theorem on primes", find: String.raw`thm-inf` },
    { term: "even and odd", at: ["N1.1.2"] },
    { term: "exponents, equal", at: ["N1.2:thm-power"] },
    { term: "exponents of primes", at: ["N1.2.3", "N1.4.4"] },
    { term: "factor", at: ["N1.1.1"] },
    { term: "factor pair of a prime", at: ["N1.2.4"] },
    { term: "factor tuples", at: ["N1.4.6"] },
    { term: "factorial", at: ["N1.4.3", "N1.4.5"] },
    { term: "factorial in a divisibility question", at: ["N1.4:thm-legendre"] },
    { term: "factoring large numbers", at: ["N1.2.6"] },
    { term: "factorization method", at: ["N1.8.2"] },
    { term: "family of solutions", at: ["N1.8.1", "N1.8.5"] },
    { term: "first digit of a number", at: ["N1.6.4"] },
    { term: "floor", at: ["N1.1.4", "N1.6.1"] },
    { term: "floor of a negative number", at: ["N1.6.1"] },
    { term: "fraction that is an integer", at: ["N1.1:thm-fix"] },
    { term: "fractions between two bounds", at: ["N1.6.4"] },
    { term: "fractions in lowest terms", at: ["N1.3.4"] },
    { term: "Fundamental Theorem of Arithmetic", at: ["N1.2.2", "N1.3.3"] },
    { term: "gaps between squares", at: ["N1.8.3"] },
    { term: "gcd", at: ["N1.3.1", "N1.3.2"] },
    { term: "gcd and lcm, product of", find: String.raw`thm-prod\b` },
    { term: "geometric sum of divisors", at: ["N1.4:thm-sigma"] },
    { term: "greatest common divisor", see: "gcd" },
    { term: "groups, dividing into", at: ["N1.1.4"] },
    { term: "guess and proof", at: ["N1.9.4"] },
    { term: "hypotenuse and legs", at: ["N1.8.4"] },
    { term: "inequalities for integers", at: ["N1.6:thm-ends"] },
    { term: "infinite decimal", at: ["N1.5.3"] },
    { term: "infinitely many primes", see: "Euclid's theorem on primes" },
    { term: "integer between two square roots", at: ["N1.6.4", "N1.8:thm-gap"] },
    { term: "integer solutions", at: ["N1.8.1", "N1.8.2", "N1.8.3"] },
    { term: "inverse modulo m", at: ["N1.7.3"] },
    { term: "irrational numbers", at: ["N1.6.2"] },
    { term: "large exponents to small primes", at: ["N1.4:thm-swap"] },
    { term: "last digit", see: "units digit" },
    { term: "last two digits", find: String.raw`last two digits` },
    { term: "lcm", at: ["N1.3.1"] },
    { term: "lcm, pairs with a given", find: String.raw`thm-lcmpairs` },
    { term: "leap years", at: ["N1.7.6"] },
    { term: "least common multiple", see: "lcm" },
    { term: "Legendre's formula", find: String.raw`thm-legendre` },
    { term: "letters for digits", at: ["N1.5.4"] },
    { term: "letters instead of numbers", at: ["N1.3.2"] },
    { term: "linear combinations", at: ["N1.3.3", "N1.3.5"] },
    { term: "linear congruences", at: ["N1.7.3"] },
    { term: "list of remainders", at: ["N1.7.5"] },
    { term: "lists that meet", at: ["N1.7:thm-meet"] },
    { term: "lockers", find: String.raw`\blockers?\b` },
    { term: "lowest terms", see: "fractions in lowest terms" },
    { term: "meeting of two cycles", find: String.raw`thm-meet|\bbells?\b|at the same time` },
    { term: "method, choosing a", at: ["N1.9.1"] },
    { term: "modulo", see: "congruence" },
    { term: "money problems", at: ["N1.3.5", "N1.8.1"] },
    { term: "multiples in an interval", at: ["N1.1.4", "N1.6.1"] },
    { term: "multiples of 6, primes near", at: ["N1.2:thm-six"] },
    { term: "multiplier, smallest", at: ["N1.2.3"] },
    { term: "necessary and sufficient", at: ["N1.9.2"] },
    { term: "negative divisors", at: ["N1.1.5", "N1.8.2"] },
    { term: "negative numbers, remainders of", at: ["N1.6.1", "N1.7.1"] },
    { term: "neighbors, relatively prime", at: ["N1.3.4"] },
    { term: "number of digits of a power", find: String.raw`number of digits|how many digits` },
    { term: "numerals and place value", at: ["N1.5.1"] },
    { term: "obstructions", at: ["N1.7.4"] },
    { term: "odd divisors", find: String.raw`odd divisors?` },
    { term: "odd number of odd terms", at: ["N1.1:thm-par"] },
    { term: "one condition inside another", at: ["N1.9.3"] },
    { term: "order, assuming an", at: ["N1.8.3"] },
    { term: "packages of different sizes", at: ["N1.8.1"] },
    { term: "palindromes", find: String.raw`palindrom` },
    { term: "parameters", at: ["N1.8.1", "N1.8.5", "N1.9.4"] },
    { term: "parity", at: ["N1.1.2"] },
    { term: "perfect cubes", see: "cubes" },
    { term: "perfect powers", at: ["N1.2.3"] },
    { term: "perfect squares", at: ["N1.2.3", "N1.7.4"] },
    { term: "perimeter of a right triangle", at: ["N1.8.4"] },
    { term: "period of a decimal", at: ["N1.5.3"] },
    { term: "place value", see: "numerals and place value" },
    { term: "powers, difference of", see: "difference of powers" },
    { term: "powers in a product of factorials", at: ["N1.4.3"] },
    { term: "powers of a small base", at: ["N1.7:thm-cycle"] },
    { term: "powers, remainders of", at: ["N1.7.2", "N1.7.5"] },
    { term: "prices", find: String.raw`\bprices?\b|\bcents\b|dollars` },
    { term: "primality test", at: ["N1.2.1", "N1.2.6"] },
    { term: "prime factorization", at: ["N1.2.2", "N1.2.5"] },
    { term: "prime powers", at: ["N1.3.4"] },
    { term: "primes", at: ["N1.2.1", "N1.2.4"] },
    { term: "primes, neighbors of multiples of 6", find: String.raw`thm-six` },
    { term: "primes that differ by an odd number", at: ["N1.2.1"] },
    { term: "primitive triples", at: ["N1.8:thm-triples"] },
    { term: "probability with divisors", at: ["N1.4.5"] },
    { term: "product of divisors", see: "divisors, product of" },
    { term: "product of two numbers with a given gcd", at: ["N1.3.1"] },
    { term: "Pythagorean triples", at: ["N1.8.4"] },
    { term: "quotient and remainder", at: ["N1.1.1", "N1.6.1"] },
    { term: "rational numbers", at: ["N1.6.2"] },
    { term: "rational plus irrational", at: ["N1.6:thm-mix"] },
    { term: "rational roots of an integer", at: ["N1.6:thm-roots"] },
    { term: "relatively prime", at: ["N1.3.4"] },
    { term: "remainder of a sum or product", at: ["N1.7:thm-arith"] },
    { term: "remainders, calculating with", at: ["N1.7.1"] },
    { term: "remainders, equal", at: ["N1.1.1"] },
    { term: "removing a common factor from a congruence", at: ["N1.7:thm-cancel"] },
    { term: "repairing a false statement", at: ["N1.1.5"] },
    { term: "repeating decimals", see: "decimals, repeating" },
    { term: "residue classes", at: ["N1.1.2", "N1.7.1"] },
    { term: "reversing the digits", at: ["N1.5.2"] },
    { term: "roots, irrational", at: ["N1.6.2"] },
    { term: "rounding", find: String.raw`\bround(ed|ing|s)?\b` },
    { term: "rows of a rectangle", at: ["N1.8.2"] },
    { term: "rule for 11 in another base", at: ["N1.5:thm-alt"] },
    { term: "rule for 9 in another base", at: ["N1.5:thm-ds"] },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "sieve", see: "Eratosthenes, sieve of" },
    { term: "signs in a long sum", at: ["N1.1.2"] },
    { term: "sixth powers", find: String.raw`sixth powers?` },
    { term: "smallest number with a given number of divisors", at: ["N1.4.4"] },
    { term: "smallest prime factor", at: ["N1.2:thm-root"] },
    { term: "square root bound", at: ["N1.2.1"] },
    { term: "squares modulo 3, 4 and 8", at: ["N1.7.4"] },
    { term: "squares, sum of two", at: ["N1.7.4"] },
    { term: "state with two numbers", at: ["N1.7.2"] },
    { term: "strategy for several conditions", at: ["N1.9.3"] },
    { term: "subtracting equal remainders", at: ["N1.1:thm-rem"] },
    { term: "sum of digits", see: "digit sum" },
    { term: "sums of consecutive integers", see: "consecutive integers, sum of" },
    { term: "symbols", at: ["front/notation"] },
    { term: "terminating decimals", see: "decimals, terminating" },
    { term: "tests, several at once", at: ["N1.1.3"] },
    { term: "trailing zeros", find: String.raw`(trailing|final|ends? (in|with)[^.]{0,30}) ?zeros?|zeros at the end` },
    { term: "triples of factors", at: ["N1.4.6"] },
    { term: "two congruences", find: String.raw`thm-meet` },
    { term: "two sides of a proof", see: "necessary and sufficient" },
    { term: "two-digit numbers", find: String.raw`two-digit` },
    { term: "unique factorization", see: "Fundamental Theorem of Arithmetic" },
    { term: "unit fractions", find: String.raw`unit fractions?|thm-largest` },
    { term: "units digit", at: ["N1.7.5"] },
    { term: "units digit of a sum of powers", at: ["N1.7.2", "N1.7.5"] },
    { term: "unknown in a denominator", at: ["N1.1.5"] },
    { term: "unreachable amounts", find: String.raw`cannot be (paid|made|reached)|cannot be (paid|made|reached)|largest (amount|number|score)` },
    { term: "variable in one place", at: ["N1.1.5"] },
    { term: "whole part", see: "floor" },
    { term: "whole part of a fraction", at: ["N1.1:thm-fix"] },
    { term: "year, day of the week in another", at: ["N1.7:thm-year"] },
    { term: "zero as a digit", at: ["N1.5.1"] },
    { term: "zero as a multiple", at: ["N1.1:def-par"] }
  ]
};
