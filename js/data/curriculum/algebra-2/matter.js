// Algebra II: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/batches/B13-algebra-ii-review.md §4; AUTHORING-STANDARD §15.1). The back
// matter's other pages (the theorem and formula index, the references) and the index's links are generated
// from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every location
// here, and tools/curriculum/verify/a2_front.py every self-check answer.
//
// Locations ("at"): "A2.7" a chapter, "A2.7.3" a section, "A2.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["algebra-2"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Algebra II is the second volume of the algebra course. Algebra I built the working kit: factoring and identities, linear and quadratic equations, exponents and radicals, inequalities and absolute value, sequences and series, and the first facts about polynomials. This volume turns that kit into the algebra of the American competitions, from the middle of the AMC 10 and AMC 12 to the AIME.

### What competition algebra asks

A contest algebra problem is rarely hard because the computation is long. It is hard because the right form is hidden. The problems in this book train four habits.

- __Seeing the form.__ An expression that is a perfect square in disguise; a sum that telescopes once each term is split; a relation that says a function is periodic; a polynomial whose roots are the numbers asked about, although no polynomial is written down. Much of the book is about finding such forms and knowing what each one gives.
- __Transforming before computing.__ A substitution, a change of base, a symmetric function of the roots or a rotation of the axes can turn a long calculation into a short one. A computation that grows long is usually a sign that a better form exists.
- __Bounding.__ Many answers are a least or greatest value. A bound is only half of the answer: the other half is a case where it is reached.
- __Checking what a transformation loses.__ Squaring, taking logarithms, dividing by an expression or canceling a factor can add or lose solutions. Every chapter shows where its own transformations can go wrong.

### The idea of the book

The twenty-one chapters are one course, not twenty-one topics.

- __Functions__ (Chapters A2.1 to A2.8): sets and mappings; powers, exponentials and logarithms; symmetry and periodicity; quadratic functions; piecewise functions and the floor function; composition and inverses.
- __Proof and sequences__ (Chapters A2.9 and A2.10): functional equations and induction, and sequences defined by recurrences.
- __Inequalities__ (Chapters A2.11 and A2.12): the inequality of arithmetic and geometric means, the Cauchy–Schwarz inequality, weighted means and rearrangement.
- __Polynomials and rational functions__ (Chapters A2.13 and A2.14): symmetric functions of the roots, interpolation, factorization, partial fractions and asymptotes.
- __Trigonometry__ (Chapters A2.15 to A2.19): the ratios of an acute angle, the functions of any angle and their identities, their graphs, and their inverses.
- __Complex numbers and matrices__ (Chapters A2.20 and A2.21): the algebra of rotations, written first with numbers and then with arrays.

Later chapters return to earlier facts with new tools rather than repeating them. The rotation formula of Chapter A2.16 becomes multiplication by $\cos\theta+i\sin\theta$ in Chapter A2.20 and multiplication by a matrix in Chapter A2.21; a second-order recurrence, solved in Chapter A2.10, is finished with complex roots in Chapter A2.20 and written as a power of a matrix in Chapter A2.21; the bound $a\sin x+b\cos x\le\sqrt{a^2+b^2}$ is the Cauchy–Schwarz inequality of Chapter A2.12 and the auxiliary angle of Chapter A2.17. When that happens the text names the fact's first home, so that each idea has one place where it is taught.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Many of them come from past contests: the AMC 10, AMC 12 and AIME, HMMT, PUMaC, ARML and other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Algebra II Review}} mixes problems that need two or more chapters at once.

The book assumes Algebra I and the parts of Geometry I listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in algebra, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1000 | __Too early.__ Most Practice Problems would be out of reach. Read Algebra I first, above all its chapters on quadratic equations and inequalities. |
| 1000 to 1300 | __A stretch.__ You solve quadratic equations, but Vieta's formulas and inequalities are recent. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1300 to 1800 | __The best fit.__ You solve about half of an AMC 10 or the first third of an AMC 12. Read everything, and work most of the problems. |
| 1800 to 2200 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2200 | __Probably too easy.__ Logarithms, polynomials, trigonometric identities and complex numbers are all routine. Go to Algebra III. |

Half of the contest problems in this book are rated between 1500 and 2100; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in algebra, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Geometry II, whose trigonometry and coordinates meet this book halfway.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem that the old methods cannot handle well, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Definitions), worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this lesson" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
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

Items are numbered through the chapter by kind: "Example 13.4" is the fourth Example of Chapter A2.13. Theorems, Corollaries and Definitions share one count ("Theorem 13.1", "Definition 13.4"), and figures have their own ("Figure 13.1").

### Proofs

Some Practice, Review and Challenge Problems ask for a proof instead of a number. They have a box for your argument, and their solution can be opened once something is written. Chapter A2.9 explains what a proof must do: what a statement claims, what one counterexample shows, and how induction works. The proofs asked for later use those tools.

### The marks beside a problem

Some problems have one or two stars after their number. Point at the stars, or tap them, to see what they mean.

- __One star:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- __Two stars:__ a very hard problem. Take your time, and come back another day if you need to.

Stars stand on Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a star can still take some work. The first volumes also flag the essential problems of their long practice sets. The sets in this book are short enough to do whole.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $2\sqrt3$ as 2sqrt(3), $\frac{3}{4}$ as 3/4, and $7\pi$ as 7pi. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. A multiple-choice problem from a contest takes its letter. A problem whose answer is an expression in a variable says so, and any equivalent expression is accepted.

Show Solution opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters A2.2 to A2.4 build on one another: exponents, then logarithms as numbers, then logarithms as functions.
- Chapter A2.8 (composition and inverses) is used by Chapters A2.9, A2.10, A2.19 and A2.21; induction (Section A2.9.2) by many chapters after it.
- Chapter A2.11 comes before Chapter A2.12, and Chapter A2.13 before Chapters A2.14 and A2.20.
- Chapters A2.15 to A2.19 build on one another, and Chapters A2.20 and A2.21 use the addition formulas of Chapter A2.16.
- Chapter A2.15 measures angles in degrees; Chapter A2.16 introduces radians, and Chapters A2.18 and A2.19 work almost entirely in them.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Algebra I and parts of Geometry I. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check below to help you decide where to start.

### From Algebra I

- Factoring and the standard identities, including the cube identities (A1.1); algebraic fractions and rational equations (A1.7).
- Linear equations and systems in two and three unknowns (A1.2.3, A1.2.6).
- Exponent laws, radicals and rationalizing denominators (A1.4).
- Quadratic equations: completing the square, the discriminant, Vieta's formulas, and the number $i$ as a first look at complex roots (A1.5).
- Functions, graphs and their translations and stretches (A1.6).
- Inequalities: sign charts for products and quotients, absolute value as distance, and bounds from a square (A1.8).
- Arithmetic and geometric sequences and series, finite and infinite, and telescoping (A1.9).
- Polynomial division and the factor and remainder theorems (A1.10).

### From Geometry I and the other first volumes

- Similar triangles and the angle-bisector theorem (G1.3); right triangles, the Pythagorean theorem and the $30^\circ$–$60^\circ$–$90^\circ$ and $45^\circ$–$45^\circ$–$90^\circ$ triangles (G1.4); arcs and sectors (G1.7); coordinates and rotations about the origin (G1.8). Trigonometry starts in Chapter A2.15.
- The greatest common divisor and Euclid's algorithm (N1.3), bases (N1.5) and the floor of a quotient (N1.6); binomial coefficients (C1.4).
- Angles, parallel lines and isosceles triangles (G1.1, G1.2), used from Chapter A2.15 on; divisibility and prime factorization (N1.2) and the multiplication principle (C1.1).
- Geometry II is needed in only a few places: the law of sines and its ambiguous case (G2.7) and the dot product (G2.13) in Section A2.19.5; vectors and the determinant as a signed area (G2.13.1, G2.13.4) in Chapter A2.21 and one solution of Chapter A2.20; the cross product (G2.14) in Section A2.21.7. One practice solution in Chapter A2.17 uses the Chinese remainder theorem (N2.1.3).

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter A2.1. If one goes wrong, its solution names the section of Algebra I or Geometry I to review; a reader who misses several should finish those sections first.

{{item:pre-recip}}

{{item:pre-system}}

{{item:pre-rational}}

{{item:pre-vieta}}

{{item:pre-double}}

{{item:pre-sign}}

{{item:pre-abs}}

{{item:pre-series}}

{{item:pre-remainder}}

{{item:pre-special}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\mathbb R$, $\mathbb Z$ | The real numbers, the integers |
| $(a,b)$, $[a,b]$, $[a,\infty)$ | Open, closed and unbounded intervals |
| $x\in A$; $A\subseteq B$; $\varnothing$ | Membership; a subset; the empty set |
| $A\cup B$, $A\cap B$, $A^c$, $A\setminus B$; $\lvert A\rvert$ | Union, intersection, complement, difference; the number of elements |
| $f:A\to B$; $x\mapsto f(x)$ | A function from $A$ to $B$; the rule that sends $x$ to $f(x)$ |
| $f\circ g$; $f^{[n]}$ | The composite $x\mapsto f(g(x))$; $f$ applied $n$ times |
| $f^{-1}$ | The inverse function (never $\frac1f$) |
| $\log_bx$; $\log x$; $\ln x$ | The logarithm to base $b$; to base $10$; to base $e$ |
| $\lfloor x\rfloor$, $\lceil x\rceil$, $\{x\}$ | The floor, the ceiling, and the fractional part $x-\lfloor x\rfloor$ |
| $\sum$, $\prod$; $n!$, $\binom nk$ | Sums and products; factorials and binomial coefficients |
| $\arcsin$, $\arccos$, $\arctan$ | The inverse trigonometric functions, also written $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$ |
| $i$; $\bar z$; $\lvert z\rvert$; $\arg z$ | $i^2=-1$; the conjugate, modulus and argument of $z$ |
| $\operatorname{cis}\theta$, $e^{i\theta}$ | Both mean $\cos\theta+i\sin\theta$ |
| $\omega$ | In Chapter A2.20, the cube root of unity $\frac{-1+i\sqrt3}2$; in $A\sin(\omega x+\varphi)+C$ (Chapters A2.17 and A2.18), the angular frequency |
| $\mathbf v$; $A\mathbf v$; $\det A$; $I$ | A vector, in bold; a matrix times a vector; the determinant; the identity matrix |
| $R_\theta$, $F_\varphi$ | The rotation through $\theta$ and the reflection in the line at angle $\varphi$ (Chapter A2.21) |

### Conventions

- __Angles.__ A number with a degree sign is an angle in degrees, and an angle written without one, such as $\frac\pi6$, is in radians. Chapter A2.15 works in degrees, Chapters A2.16 and A2.17 mostly in degrees, Chapters A2.18 and A2.19 almost always in radians, and Chapters A2.20 and A2.21 in both.
- __Functions__ are real functions of a real variable unless the chapter says otherwise. A function's domain is part of its definition; when it is not stated, it is the set of real numbers where the formula makes sense.
- __Results are cited by name__ in the text ("the cover-up rule"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section A2.13.3" is the third section of Chapter A2.13. Inside a chapter, items are numbered by kind ("Example 13.4", "Practice Problem 13.12"), numbered statements share one count ("Theorem 13.2", "Definition 13.3"), and figures have their own ("Figure 13.1").
- __References to other volumes__ use their codes: "A1.5.4" is Algebra I, Chapter 5, Section 4, and "G2.7" is Geometry II, Chapter 7.
- __Answers__ are exact. A number such as $4+2\sqrt2$ is typed 4+2sqrt(2), a fraction as 3/4, a multiple of $\pi$ as 7pi; a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/a2_front.py).
  items: {
    "pre-recip": { kind: "checkpoint",
      q: String.raw`A nonzero number $x$ satisfies $x+\dfrac1x=5$. Find $x^2+\dfrac1{x^2}$.`,
      answer: "23",
      solution: String.raw`Square: $\left(x+\frac1x\right)^2=x^2+2+\frac1{x^2}$ (A1.1), so $x^2+\frac1{x^2}=25-2=23$. There is no need to find $x$.` },
    "pre-system": { kind: "checkpoint",
      q: String.raw`The numbers $x$ and $y$ satisfy $3x+2y=12$ and $x-y=-1$. Find $xy$.`,
      answer: "6",
      solution: String.raw`From the second equation $x=y-1$, and then $3(y-1)+2y=12$ gives $y=3$ and $x=2$ (A1.2.3). So $xy=6$.` },
    "pre-rational": { kind: "checkpoint",
      q: String.raw`Write $\dfrac1{\sqrt3-\sqrt2}$ as $\sqrt a+\sqrt b$ with positive integers $a$ and $b$, and find $a+b$.`,
      answer: "5",
      solution: String.raw`Multiply above and below by the conjugate $\sqrt3+\sqrt2$ (A1.4.3): the denominator becomes $3-2=1$, so the number is $\sqrt3+\sqrt2$ and $a+b=5$.` },
    "pre-vieta": { kind: "checkpoint",
      q: String.raw`The roots of $x^2-7x+3=0$ are $r$ and $s$. Find $r^2+s^2$.`,
      answer: "43",
      solution: String.raw`By Vieta's formulas (A1.5.4), $r+s=7$ and $rs=3$, so $r^2+s^2=(r+s)^2-2rs=49-6=43$.` },
    "pre-double": { kind: "checkpoint",
      q: String.raw`For which positive number $k$ does $x^2+kx+9=0$ have exactly one real root?`,
      answer: "6",
      solution: String.raw`Exactly one root means the discriminant is zero (A1.5.3): $k^2-36=0$, and $k>0$ gives $k=6$. The root is $x=-3$.` },
    "pre-sign": { kind: "checkpoint",
      q: String.raw`How many integers $x$ satisfy $(x-2)(x-7)<0$?`,
      answer: "4",
      solution: String.raw`The product is negative exactly between its zeros (A1.8.2), for $2<x<7$. The integers there are $3$, $4$, $5$ and $6$: four of them.` },
    "pre-abs": { kind: "checkpoint",
      q: String.raw`Solve $\lvert x-3\rvert=2x$.`,
      answer: "1",
      solution: String.raw`The right side must be nonnegative, so $x\ge0$. If $x\ge3$, then $x-3=2x$ gives $x=-3$, which is not in the case. If $x<3$, then $3-x=2x$ gives $x=1$, and $\lvert1-3\rvert=2=2\cdot1$. So $x=1$ (A1.8.3, A1.8.5).` },
    "pre-series": { kind: "checkpoint",
      q: String.raw`Find the sum $1+\dfrac13+\dfrac19+\dfrac1{27}+\cdots$ of the infinite geometric series.`,
      answer: "3/2",
      solution: String.raw`The ratio $\frac13$ lies between $-1$ and $1$, so the series has the sum $\dfrac{1}{1-\frac13}=\dfrac32$ (A1.9.5).` },
    "pre-remainder": { kind: "checkpoint",
      q: String.raw`Find the remainder when $x^3-2x+5$ is divided by $x-2$.`,
      answer: "9",
      solution: String.raw`By the remainder theorem (A1.10.2) the remainder is the value at $x=2$: $8-4+5=9$.` },
    "pre-special": { kind: "checkpoint",
      q: String.raw`A right triangle has hypotenuse $10$ and an acute angle of $30^\circ$. Find the length of its longer leg.`,
      answer: "5sqrt(3)",
      solution: String.raw`In a $30^\circ$–$60^\circ$–$90^\circ$ triangle the shorter leg is half the hypotenuse and the longer leg is $\sqrt3$ times the shorter (G1.4.2). So the legs are $5$ and $5\sqrt3$.` }
  },

  glossary: [
    { term: "Set", def: String.raw`A collection of objects, its elements, determined by which objects belong to it; order and repetition do not matter.`, at: "A2.1.1" },
    { term: "Empty set", def: String.raw`The set $\varnothing$ with no elements. It is a subset of every set.`, at: "A2.1.1" },
    { term: "Subset", def: String.raw`A set $A$ is a subset of $B$, written $A\subseteq B$, when every element of $A$ is an element of $B$. A set with $n$ elements has $2^n$ subsets.`, at: "A2.1.3", card: "nested-subset-pairs" },
    { term: "Union and intersection", def: String.raw`The union $A\cup B$ is the set of elements in $A$ or $B$ (or both); the intersection $A\cap B$ is the set of elements in both.`, at: "A2.1.4" },
    { term: "Complement", def: String.raw`The complement $A^c$ of a set $A$ is the set of elements of the universal set that are not in $A$. Counting the complement is often easier than counting the set.`, at: "A2.1.4", card: "complementary-counting" },
    { term: "De Morgan's laws", def: String.raw`$(A\cup B)^c=A^c\cap B^c$ and $(A\cap B)^c=A^c\cup B^c$: the complement of a union is the intersection of the complements, and the other way round.`, at: "A2.1:thm-demorgan" },
    { term: "Mapping", def: String.raw`A rule $f:A\to B$ that assigns to each element of the set $A$ exactly one element $f(a)$ of $B$, its image. A real function is a mapping between sets of real numbers.`, at: "A2.1:def-mapping", card: "counting-functions" },
    { term: "Preimage", def: String.raw`For a mapping $f:A\to B$ and an element $b$ of $B$, the set of all $a$ in $A$ with $f(a)=b$.`, at: "A2.1:def-mapping" },
    { term: "One-to-one", def: String.raw`A mapping is one-to-one (injective) when different elements always have different images: $f(a)=f(a')$ only when $a=a'$.`, at: "A2.1:def-mapping" },
    { term: "Onto", def: String.raw`A mapping $f:A\to B$ is onto (surjective) when every element of $B$ is the image of some element of $A$.`, at: "A2.1:def-mapping" },
    { term: "Bijection", def: String.raw`A mapping that is both one-to-one and onto, also called a one-to-one correspondence. Two finite sets have a bijection between them exactly when they have the same number of elements.`, at: "A2.1:def-mapping" },
    { term: "Domain", def: String.raw`The set of inputs of a function. When a formula is given without one, the domain is the set of real numbers where the formula makes sense.`, at: "A2.1:def-function" },
    { term: "Range", def: String.raw`The set of values $f(x)$ that a function takes as $x$ runs over its domain.`, at: "A2.1.6" },
    { term: "Power function", def: String.raw`A function $x^\alpha$ with a fixed real exponent $\alpha$. On the positive numbers it is increasing when $\alpha>0$ and decreasing when $\alpha<0$.`, at: "A2.2:def-power" },
    { term: "Exponential function", def: String.raw`A function $b^x$ with a fixed base $b>0$, $b\ne1$, defined for every real $x$. It is increasing when $b>1$ and decreasing when $0<b<1$.`, at: "A2.2:def-exp", card: "exponent-laws" },
    { term: "Logarithm", def: String.raw`For $b>0$, $b\ne1$ and $a>0$, $\log_ba$ is the exponent $x$ with $b^x=a$.`, at: "A2.3:def-log", card: "log-rules" },
    { term: "Common and natural logarithms", def: String.raw`The common logarithm $\log a$ has base $10$; the natural logarithm $\ln a$ has base $e$.`, at: "A2.3.1" },
    { term: "Change of base", def: String.raw`The formula $\log_ba=\dfrac{\log_ca}{\log_cb}$, which writes every logarithm in one base; in particular $\log_ba\cdot\log_ab=1$.`, at: "A2.3:thm-cob", card: "change-of-base" },
    { term: "Logarithmic function", def: String.raw`The function $\log_bx$, with domain $(0,\infty)$ and range all real numbers; it is the inverse of $b^x$.`, at: "A2.4:def-logfn" },
    { term: "Number of digits", def: String.raw`A positive integer $N$ has $\lfloor\log_{10}N\rfloor+1$ digits.`, at: "A2.4:thm-digits", card: "digit-count" },
    { term: "Increasing function", def: String.raw`A function with $f(x_1)<f(x_2)$ whenever $x_1<x_2$ in its interval; decreasing is defined with the inequality reversed. A function that is one or the other is monotonic.`, at: "A2.5:def-mono" },
    { term: "Even function", def: String.raw`A function with $f(-x)=f(x)$ on a domain symmetric about $0$; its graph is symmetric in the $y$-axis.`, at: "A2.5:def-parity", card: "odd-even-functions" },
    { term: "Odd function", def: String.raw`A function with $f(-x)=-f(x)$ on a domain symmetric about $0$; its graph is symmetric about the origin, and $f(0)=0$ when $0$ is in the domain.`, at: "A2.5:def-parity", card: "odd-even-functions" },
    { term: "Even and odd parts", def: String.raw`Every function on a domain symmetric about $0$ is the sum of the even function $\frac{f(x)+f(-x)}2$ and the odd function $\frac{f(x)-f(-x)}2$.`, at: "A2.5:thm-decomp" },
    { term: "Symmetry of a graph", def: String.raw`The graph of $f$ is symmetric in the line $x=a$ when $f(a+x)=f(a-x)$, and about the point $(a,b)$ when $f(a+x)+f(a-x)=2b$.`, at: "A2.5:thm-sym", card: "function-symmetry-equation" },
    { term: "Period", def: String.raw`A number $T>0$ with $f(x+T)=f(x)$ for every $x$ in the domain; the smallest positive period, if there is one, is the fundamental period.`, at: "A2.5:def-period", card: "periodic-sequences" },
    { term: "Vertex form", def: String.raw`A quadratic written $a(x-h)^2+k$, which shows its vertex $(h,k)$, its axis $x=h$ and its least or greatest value $k$.`, at: "A2.6:thm-forms", card: "vertex-form" },
    { term: "Piecewise function", def: String.raw`A function given by different formulas on different parts of its domain; the points where the formula changes are its breakpoints.`, at: "A2.7:def-piecewise", card: "piecewise-graph-counting" },
    { term: "Floor function", def: String.raw`$\lfloor x\rfloor$, the greatest integer not exceeding $x$; it is the integer $n$ with $n\le x<n+1$.`, at: "A2.7:def-floor", card: "floor-basics" },
    { term: "Ceiling function", def: String.raw`$\lceil x\rceil$, the least integer not less than $x$.`, at: "A2.7:def-floor", card: "floor-basics" },
    { term: "Fractional part", def: String.raw`$\{x\}=x-\lfloor x\rfloor$, a number in $[0,1)$; for example $\{-2.7\}=0.3$.`, at: "A2.7:def-floor" },
    { term: "Composite function", def: String.raw`The function $g\circ f$ given by $(g\circ f)(x)=g(f(x))$: first $f$, then $g$. Its domain is the set of $x$ in the domain of $f$ with $f(x)$ in the domain of $g$.`, at: "A2.8:def-compose" },
    { term: "Inverse function", def: String.raw`For a one-to-one function $f$, the function $f^{-1}$ with $f^{-1}(y)=x$ exactly when $f(x)=y$; its graph is the reflection of the graph of $f$ in the line $y=x$.`, at: "A2.8:def-inverse", card: "inverse-function-properties" },
    { term: "Self-inverse function", def: String.raw`A function equal to its own inverse, so that $f(f(x))=x$; its graph is symmetric in the line $y=x$.`, at: "A2.8:thm-selfinv" },
    { term: "Fixed point", def: String.raw`A number $c$ with $f(c)=c$. For a recurrence $a_{n+1}=f(a_n)$, a sequence that starts at a fixed point stays there.`, at: "A2.10.2" },
    { term: "Converse", def: String.raw`The converse of "if $P$, then $Q$" is "if $Q$, then $P$"; a statement and its converse can differ in truth.`, at: "A2.9:def-implication" },
    { term: "Contrapositive", def: String.raw`The contrapositive of "if $P$, then $Q$" is "if not $Q$, then not $P$", and it is true exactly when the statement is.`, at: "A2.9:def-implication" },
    { term: "Counterexample", def: String.raw`One case in which the hypothesis of a general statement holds and the conclusion fails; a single one disproves the statement.`, at: "A2.9.1" },
    { term: "Mathematical induction", def: String.raw`A proof that a statement holds for every integer $n\ge n_0$: prove it for $n_0$, then prove that its truth for $n$ implies its truth for $n+1$.`, at: "A2.9:thm-induction", card: "induction" },
    { term: "Strong induction", def: String.raw`Induction in which the step may use the statement for every value from $n_0$ to $n$, not only for $n$.`, at: "A2.9:thm-strong", card: "strong-induction" },
    { term: "Functional equation", def: String.raw`An equation whose unknown is a function, such as $f(x+y)=f(x)+f(y)$. It is solved by substituting chosen values and then checking every candidate.`, at: "A2.9.3", card: "functional-substitution" },
    { term: "Cauchy's functional equation", def: String.raw`The equation $f(x+y)=f(x)+f(y)$. On the rational numbers its only solutions are $f(x)=cx$.`, at: "A2.9:thm-cauchy", card: "cauchy-functional-equations" },
    { term: "Binary operation", def: String.raw`A rule $\ast$ that combines two elements $a$ and $b$ of a set into one, $a\ast b$; it may be commutative, associative, or have an identity element.`, at: "A2.9:def-operation", card: "defined-operation" },
    { term: "Identity element", def: String.raw`An element $e$ with $e\ast a=a\ast e=a$ for every $a$; an inverse of $a$ is then an element $b$ with $a\ast b=b\ast a=e$.`, at: "A2.9:def-operation", card: "defined-operation" },
    { term: "Recurrence", def: String.raw`A rule that gives each term of a sequence from earlier terms; its order is the number of earlier terms it uses.`, at: "A2.10:def-recurrence" },
    { term: "Closed form", def: String.raw`A formula for the $n$th term of a sequence in terms of $n$ alone, with no earlier terms.`, at: "A2.10:def-recurrence" },
    { term: "Telescoping", def: String.raw`Writing each term of a sum as a difference $b_{k+1}-b_k$, or each factor of a product as a ratio $\frac{b_{k+1}}{b_k}$, so that almost everything cancels.`, at: "A2.10:thm-telescope", card: "telescoping" },
    { term: "First-order linear recurrence", def: String.raw`A recurrence $a_{n+1}=pa_n+q$. Subtracting the fixed point $c=\frac q{1-p}$ (when $p\ne1$) turns it into a geometric sequence.`, at: "A2.10:thm-affine", card: "first-order-recurrence" },
    { term: "Characteristic equation", def: String.raw`For $a_{n+2}=pa_{n+1}+qa_n$, the equation $r^2-pr-q=0$. With distinct roots $r_1$ and $r_2$ every solution is $a_n=Ar_1^{\,n}+Br_2^{\,n}$.`, at: "A2.10:thm-char", card: "linear-recurrence" },
    { term: "Binet's formula", def: String.raw`The closed form $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$ of the Fibonacci numbers, where $\varphi=\frac{1+\sqrt5}2$ and $\psi=\frac{1-\sqrt5}2$.`, at: "A2.10:ex-fib", card: "binets-formula" },
    { term: "Arithmetic mean", def: String.raw`The mean $\frac{a_1+\dots+a_n}n$ of $n$ numbers.`, at: "A2.11:def-means" },
    { term: "Geometric mean", def: String.raw`The mean $\sqrt[n]{a_1a_2\cdots a_n}$ of $n$ nonnegative numbers.`, at: "A2.11:def-means" },
    { term: "AM–GM inequality", def: String.raw`For nonnegative numbers, the arithmetic mean is at least the geometric mean, with equality exactly when all the numbers are equal.`, at: "A2.11:thm-amgm", card: "am-gm" },
    { term: "Harmonic mean", def: String.raw`The reciprocal of the mean of the reciprocals of positive numbers; for two numbers it is $\frac{2ab}{a+b}$.`, at: "A2.11:def-hm", card: "mean-chain" },
    { term: "Quadratic mean", def: String.raw`The root mean square $\sqrt{\frac{a_1^2+\dots+a_n^2}n}$.`, at: "A2.11:def-hm", card: "mean-chain" },
    { term: "Chain of means", def: String.raw`For positive numbers, harmonic mean $\le$ geometric mean $\le$ arithmetic mean $\le$ quadratic mean, with equality only when all the numbers are equal.`, at: "A2.11:thm-chain", card: "mean-chain" },
    { term: "Equality case", def: String.raw`A choice of the variables at which an inequality becomes an equation. A bound is the answer to a "greatest" or "least" problem only when its equality case can happen.`, at: "A2.11.1" },
    { term: "Nesbitt's inequality", def: String.raw`For positive $a$, $b$, $c$, $\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\ge\frac32$.`, at: "A2.11:thm-nesbitt", card: "nesbitt-inequality" },
    { term: "Cauchy–Schwarz inequality", def: String.raw`$(a_1b_1+\dots+a_nb_n)^2\le(a_1^2+\dots+a_n^2)(b_1^2+\dots+b_n^2)$, with equality when the two lists are proportional.`, at: "A2.12:thm-cs", card: "cauchy-schwarz" },
    { term: "Engel form", def: String.raw`The form $\frac{x_1^2}{y_1}+\dots+\frac{x_n^2}{y_n}\ge\frac{(x_1+\dots+x_n)^2}{y_1+\dots+y_n}$ of the Cauchy–Schwarz inequality, for positive $y_i$.`, at: "A2.12:thm-engel", card: "cauchy-schwarz" },
    { term: "Weighted AM–GM", def: String.raw`For nonnegative $a_i$ and positive rational weights $w_i$ with sum $1$, $w_1a_1+\dots+w_na_n\ge a_1^{w_1}\cdots a_n^{w_n}$.`, at: "A2.12:thm-wamgm", card: "weighted-am-gm" },
    { term: "Power mean", def: String.raw`The mean $M_p=\left(\frac{a_1^p+\dots+a_n^p}n\right)^{1/p}$ of positive numbers; $M_p\le M_{2p}$, with equality only when the numbers are equal.`, at: "A2.12:thm-pm", card: "power-mean-inequality" },
    { term: "Rearrangement inequality", def: String.raw`For two lists of numbers, the sum of products $\sum a_ib_{\sigma(i)}$ is greatest when both lists are in the same order and least when they are in opposite orders.`, at: "A2.12:thm-rearr", card: "rearrangement" },
    { term: "Chebyshev's sum inequality", def: String.raw`For two lists in the same order, $n\sum a_ib_i\ge\left(\sum a_i\right)\left(\sum b_i\right)$.`, at: "A2.12:thm-cheb", card: "chebyshev-sum-inequality" },
    { term: "Elementary symmetric sums", def: String.raw`For numbers $r_1,\dots,r_n$, the sums $e_k$ of all products of $k$ of them; $e_1$ is their sum and $e_n$ their product.`, at: "A2.13:thm-vieta", card: "vietas-general" },
    { term: "Vieta's formulas", def: String.raw`For a monic polynomial of degree $n$, the coefficient of $x^{n-k}$ is $(-1)^ke_k$, where $e_k$ is the $k$th elementary symmetric sum of the roots.`, at: "A2.13:thm-vieta", card: "vietas-general" },
    { term: "Newton's identities", def: String.raw`The relations between the power sums $p_k=\sum r_i^k$ of the roots and the coefficients, which give each $p_k$ from the earlier ones.`, at: "A2.13:thm-newton", card: "newtons-sums" },
    { term: "Lagrange interpolation", def: String.raw`The polynomial of degree less than $n$ through $n$ given points, written as a sum of one term for each point.`, at: "A2.13.3", card: "lagrange-interpolation" },
    { term: "Identity principle", def: String.raw`Two polynomials of degree at most $n$ that agree at $n+1$ points are equal.`, at: "A2.13:thm-identity" },
    { term: "Rational root theorem", def: String.raw`A rational root $\frac pq$ in lowest terms of a polynomial with integer coefficients has $p$ dividing the constant term and $q$ dividing the leading coefficient.`, at: "A2.13:thm-rrt", card: "rational-root-theorem" },
    { term: "Multiplicity", def: String.raw`A root $r$ of $P$ has multiplicity $m$ when $P(x)=(x-r)^mQ(x)$ with $Q(r)\ne0$. The graph crosses the axis at a root of odd multiplicity and touches it at one of even multiplicity.`, at: "A2.13:thm-mult" },
    { term: "Sophie Germain identity", def: String.raw`$a^4+4b^4=(a^2+2b^2+2ab)(a^2+2b^2-2ab)$.`, at: "A2.13:thm-factor", card: "sophie-germain" },
    { term: "Rational function", def: String.raw`A quotient $\frac{P(x)}{Q(x)}$ of two polynomials, defined where $Q(x)\ne0$.`, at: "A2.14:thm-points" },
    { term: "Hole", def: String.raw`A point missing from the graph of a rational function, where a common factor of numerator and denominator vanishes and the reduced fraction is defined.`, at: "A2.14:thm-points" },
    { term: "Vertical asymptote", def: String.raw`A line $x=a$ near which a rational function grows without bound; it occurs where the reduced denominator vanishes, at a pole.`, at: "A2.14:thm-points" },
    { term: "Horizontal and slant asymptotes", def: String.raw`The line that the graph of $\frac PQ$ approaches far to the left and right: horizontal when $\deg P\le\deg Q$, slant when $\deg P=\deg Q+1$.`, at: "A2.14.2", card: "polynomial-division" },
    { term: "Partial fractions", def: String.raw`Writing a proper rational function as a sum of simpler fractions, one for each factor of the denominator.`, at: "A2.14:thm-pf", card: "partial-fractions" },
    { term: "Cover-up rule", def: String.raw`To find the numerator over a simple factor $x-a$ in a partial-fraction decomposition, cover that factor in the denominator and put $x=a$ into what is left.`, at: "A2.14:thm-pf", card: "partial-fractions" },
    { term: "Sine, cosine and tangent of an acute angle", def: String.raw`In a right triangle with acute angle $\theta$, $\sin\theta$, $\cos\theta$ and $\tan\theta$ are the opposite side, the adjacent side and the opposite side over the hypotenuse, the hypotenuse and the adjacent side respectively.`, at: "A2.15.1", card: "special-trig-values" },
    { term: "Angle of elevation", def: String.raw`The angle between the horizontal and the line of sight up to an object; the angle of depression is measured down from the horizontal.`, at: "A2.15:thm-two" },
    { term: "Pythagorean identity", def: String.raw`$\sin^2\theta+\cos^2\theta=1$, with its forms $1+\tan^2\theta=\sec^2\theta$ and $1+\cot^2\theta=\csc^2\theta$.`, at: "A2.15:thm-pyth", card: "pythagorean-identities" },
    { term: "Cofunction identities", def: String.raw`$\sin(90^\circ-\theta)=\cos\theta$ and $\cos(90^\circ-\theta)=\sin\theta$: the sine of an angle is the cosine of its complement.`, at: "A2.15:thm-co" },
    { term: "Radian", def: String.raw`The measure of a central angle whose arc equals the radius; a full turn is $2\pi$ radians, so $180^\circ=\pi$.`, at: "A2.16:thm-arc" },
    { term: "Standard position", def: String.raw`An angle with its vertex at the origin and its initial side along the positive $x$-axis; its terminal side fixes its quadrant.`, at: "A2.16.1" },
    { term: "Sine and cosine of any angle", def: String.raw`If the terminal side of $\theta$ meets the unit circle at $(x,y)$, then $\cos\theta=x$ and $\sin\theta=y$.`, at: "A2.16:def-trig" },
    { term: "Reference angle", def: String.raw`The acute angle between the terminal side of an angle and the $x$-axis; a trigonometric value of the angle is that of its reference angle, with the sign of the quadrant.`, at: "A2.16.2", card: "reduction-identities" },
    { term: "Reduction formulas", def: String.raw`The formulas that give the trigonometric values of $-\theta$, $180^\circ\pm\theta$, $90^\circ\pm\theta$ and $\theta+360^\circ k$ from those of $\theta$.`, at: "A2.16:thm-red", card: "reduction-identities" },
    { term: "Addition formulas", def: String.raw`$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$ and $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$.`, at: "A2.16:thm-sin", card: "angle-addition" },
    { term: "Rotation formula", def: String.raw`Turning $(x,y)$ through $\theta$ about the origin gives $(x\cos\theta-y\sin\theta,\ x\sin\theta+y\cos\theta)$.`, at: "A2.16:thm-rot" },
    { term: "Double-angle formulas", def: String.raw`$\sin2\theta=2\sin\theta\cos\theta$ and $\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta$.`, at: "A2.17:thm-dbl", card: "double-angle" },
    { term: "Half-angle formulas", def: String.raw`$\cos^2\frac\theta2=\frac{1+\cos\theta}2$, $\sin^2\frac\theta2=\frac{1-\cos\theta}2$ and $\tan\frac\theta2=\frac{\sin\theta}{1+\cos\theta}$.`, at: "A2.17:thm-half", card: "half-angle" },
    { term: "Triple-angle formulas", def: String.raw`$\sin3\theta=3\sin\theta-4\sin^3\theta$ and $\cos3\theta=4\cos^3\theta-3\cos\theta$.`, at: "A2.17:thm-tri", card: "triple-angle" },
    { term: "Power-reduction formulas", def: String.raw`Formulas that write a power of $\sin\theta$ or $\cos\theta$ as a sum of cosines of multiples of $\theta$, such as $\cos^2\theta=\frac{1+\cos2\theta}2$.`, at: "A2.17:thm-pow", card: "trig-power-reduction" },
    { term: "Product-to-sum and sum-to-product", def: String.raw`Formulas that turn a product of two sines or cosines into a sum, such as $2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)$, and a sum into a product.`, at: "A2.17:thm-ps", card: "product-sum" },
    { term: "Auxiliary angle", def: String.raw`Writing $a\sin x+b\cos x$ as $R\sin(x+\varphi)$ with $R=\sqrt{a^2+b^2}$, which shows that its values fill $[-R,R]$.`, at: "A2.17:thm-aux", card: "harmonic-addition" },
    { term: "Tangent half-angle substitution", def: String.raw`The substitution $t=\tan\frac\theta2$, which makes $\sin\theta=\frac{2t}{1+t^2}$, $\cos\theta=\frac{1-t^2}{1+t^2}$ and $\tan\theta=\frac{2t}{1-t^2}$ rational in $t$.`, at: "A2.17.2", card: "half-angle-tangent-identity" },
    { term: "Sinusoid", def: String.raw`A function $A\sin(\omega x+\varphi)+C$, with amplitude $\lvert A\rvert$, period $\frac{2\pi}{\lvert\omega\rvert}$ and midline $y=C$.`, at: "A2.18:thm-sinus" },
    { term: "Secant, cosecant and cotangent", def: String.raw`The reciprocals $\sec x=\frac1{\cos x}$, $\csc x=\frac1{\sin x}$ and $\cot x=\frac{\cos x}{\sin x}$, with vertical asymptotes where the denominator is $0$.`, at: "A2.18:thm-recip" },
    { term: "Inverse trigonometric functions", def: String.raw`$\arcsin s$ and $\arctan t$ are the angles in $\left[-\frac\pi2,\frac\pi2\right]$ and $\left(-\frac\pi2,\frac\pi2\right)$ with sine $s$ and tangent $t$; $\arccos c$ is the angle in $[0,\pi]$ with cosine $c$.`, at: "A2.19:def-inv", card: "inverse-trig-identities" },
    { term: "Principal value", def: String.raw`The value of an inverse trigonometric function, the one angle in its principal range.`, at: "A2.19:def-inv" },
    { term: "Complete solution", def: String.raw`The set of all solutions of a trigonometric equation, one angle from an inverse function together with every angle that has the same value, such as $x=\pm\arccos c+2k\pi$.`, at: "A2.19:thm-solve" },
    { term: "Complex number", def: String.raw`A number $a+bi$ with $a$ and $b$ real and $i^2=-1$; $a$ is its real part and $b$ its imaginary part.`, at: "A2.20:def-cx", card: "complex-basics" },
    { term: "Conjugate", def: String.raw`The conjugate of $z=a+bi$ is $\bar z=a-bi$; $z\bar z=\lvert z\rvert^2$.`, at: "A2.20:def-cx", card: "complex-basics" },
    { term: "Modulus", def: String.raw`The distance $\lvert z\rvert=\sqrt{a^2+b^2}$ from $0$ to $z=a+bi$ in the complex plane.`, at: "A2.20:def-cx", card: "complex-modulus-argument" },
    { term: "Argument", def: String.raw`An angle $\theta$ with $z=\lvert z\rvert(\cos\theta+i\sin\theta)$, written $\arg z$; it is fixed up to a multiple of $2\pi$.`, at: "A2.20.2", card: "complex-modulus-argument" },
    { term: "Polar form", def: String.raw`Writing a nonzero complex number as $r(\cos\theta+i\sin\theta)$, or $re^{i\theta}$, with $r$ its modulus and $\theta$ an argument.`, at: "A2.20.2", card: "complex-modulus-argument" },
    { term: "De Moivre's formula", def: String.raw`$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ for every integer $n$.`, at: "A2.20:thm-dm", card: "de-moivre" },
    { term: "Roots of unity", def: String.raw`The $n$ solutions of $z^n=1$, the corners of a regular $n$-gon inscribed in the unit circle with one corner at $1$.`, at: "A2.20:def-unity", card: "roots-of-unity" },
    { term: "Primitive root of unity", def: String.raw`An $n$th root of unity $\varepsilon$ with $\varepsilon^m\ne1$ for $1\le m<n$; its powers give all $n$ of the roots.`, at: "A2.20:def-unity", card: "roots-of-unity" },
    { term: "Fundamental theorem of algebra", def: String.raw`Every polynomial of degree $n\ge1$ with complex coefficients has exactly $n$ complex roots, counted with multiplicity.`, at: "A2.20:thm-fta" },
    { term: "Matrix", def: String.raw`A rectangular array of numbers, its entries; a $2\times2$ matrix acts on vectors of the plane as a linear map.`, at: "A2.21:def-matrix", card: "matrix-multiplication" },
    { term: "Linear map", def: String.raw`A map $T$ of the plane with $T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v)$ and $T(k\mathbf v)=kT(\mathbf v)$; its matrix has the images of $\mathbf e_1$ and $\mathbf e_2$ as columns.`, at: "A2.21:thm-columns" },
    { term: "Identity matrix", def: String.raw`The matrix $I$, with $1$ on the diagonal and $0$ elsewhere, of the map that moves nothing.`, at: "A2.21:def-product" },
    { term: "Determinant", def: String.raw`For $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ the number $ad-bc$, the factor by which the matrix multiplies signed areas.`, at: "A2.21:def-det", card: "determinant-basics" },
    { term: "Inverse matrix", def: String.raw`The matrix $A^{-1}$ with $AA^{-1}=A^{-1}A=I$; a square matrix has one exactly when its determinant is not $0$.`, at: "A2.21:thm-inv", card: "matrix-inverse" },
    { term: "Rotation matrix", def: String.raw`The matrix $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ of the turn through $\theta$ about the origin.`, at: "A2.21:thm-rot", card: "rotation-reflection-matrices" },
    { term: "Reflection matrix", def: String.raw`The matrix $F_\varphi=\begin{pmatrix}\cos2\varphi&\sin2\varphi\\\sin2\varphi&-\cos2\varphi\end{pmatrix}$ of the reflection in the line through the origin at angle $\varphi$.`, at: "A2.21:thm-refl", card: "rotation-reflection-matrices" },
    { term: "Trace", def: String.raw`The sum $a+d$ of the diagonal entries of $\begin{pmatrix}a&b\\c&d\end{pmatrix}$.`, at: "A2.21:thm-ch" },
    { term: "Cayley–Hamilton theorem", def: String.raw`A $2\times2$ matrix with trace $t$ and determinant $\Delta$ satisfies $A^2=tA-\Delta I$.`, at: "A2.21:thm-ch", card: "matrix-power-diagonalizing" },
    { term: "Adjacency matrix", def: String.raw`For a graph with vertices $1,\dots,m$, the matrix whose entry in row $i$ and column $j$ is $1$ when $i$ and $j$ are joined and $0$ when not; the entries of its $n$th power count walks of length $n$.`, at: "A2.21:thm-walk" },
    { term: "Cramer's rule", def: String.raw`The solution of $ax+by=e$, $cx+dy=f$ with $ad-bc\ne0$ as quotients of determinants, $x=\frac{ed-bf}{ad-bc}$ and $y=\frac{af-ce}{ad-bc}$.`, at: "A2.21:thm-sys", card: "cramers-rule" },
    { term: "Rank", def: String.raw`The number of pivots left when a linear system is brought to echelon form by elimination; it decides whether the system has no solution, exactly one, or infinitely many.`, at: "A2.21:thm-class", card: "linear-elimination" },
    { term: "Transpose", def: String.raw`The matrix $M^{\mathsf T}$ whose rows are the columns of $M$; it has the same determinant.`, at: "A2.21:thm-rowops" }
  ],
  index: [
    { term: "absolute value", find: String.raw`\babsolute value|\|x-` },
    { term: "absolute-value graph", find: String.raw`absolute[- ]value (graph|function)s?|sum of distances` },
    { term: "addition formulas", find: String.raw`addition formula|\\sin\(\\alpha\s*[+\-]\s*\\beta\)|\\cos\(\\alpha\s*[+\-]\s*\\beta\)` },
    { term: "adjacency matrix", find: String.raw`adjacency matrix` },
    { term: "amplitude", find: String.raw`\bamplitude` },
    { term: "AM–GM inequality", find: String.raw`AM[–-]GM` },
    { term: "angle between two lines", find: String.raw`angle between (the |two )?lines` },
    { term: "angle of depression", find: String.raw`angle of depression` },
    { term: "angle of elevation", find: String.raw`angle of elevation` },
    { term: "arccosine", find: String.raw`\\arccos|arccosine` },
    { term: "arcsine", find: String.raw`\\arcsin|arcsine` },
    { term: "arctangent", find: String.raw`\\arctan|arctangent` },
    { term: "arctangent addition", find: String.raw`arctangent addition|\\arctan\s*\w+\s*\+\s*\\arctan|sum of arctangents` },
    { term: "area scale factor", find: String.raw`scales? (signed )?areas?|area scale` },
    { term: "argument of a complex number", find: String.raw`\\arg\b|\bargument of` },
    { term: "arithmetic mean", find: String.raw`arithmetic mean` },
    { term: "associativity", find: String.raw`\bassociativ` },
    { term: "asymptote", find: String.raw`asymptote` },
    { term: "auxiliary angle", find: String.raw`auxiliary angle` },
    { term: "bijection", find: String.raw`bijection|one-to-one correspondence` },
    { term: "binary operation", find: String.raw`binary operation|defined operation|operation \$\\ast\$|a\\ast b` },
    { term: "Binet's formula", find: String.raw`Binet` },
    { term: "bounds and their equality cases", find: String.raw`equality case|equality holds|equality when` },
    { term: "breakpoint", find: String.raw`breakpoint` },
    { term: "Cassini's identity", find: String.raw`Cassini` },
    { term: "Cauchy's functional equation", find: String.raw`Cauchy's (functional )?equation|f\(x\+y\)=f\(x\)\+f\(y\)` },
    { term: "Cauchy–Schwarz inequality", find: String.raw`Cauchy[–-]Schwarz` },
    { term: "Cayley–Hamilton theorem", find: String.raw`Cayley[–-]Hamilton|A\^2=tA-\\Delta I` },
    { term: "ceiling function", find: String.raw`\\lceil|ceiling` },
    { term: "center of symmetry", find: String.raw`center of symmetry|symmetric about the point|cor-cubic` },
    { term: "change of base", find: String.raw`change[- ]of[- ]base` },
    { term: "characteristic equation", find: String.raw`characteristic (equation|roots?)` },
    { term: "Chebyshev's sum inequality", find: String.raw`Chebyshev` },
    { term: "closed form", find: String.raw`closed form` },
    { term: "coefficient sums", find: String.raw`sum of the coefficients|coefficient sums?|P\(1\)` },
    { term: "cofunction identities", find: String.raw`cofunction|complementary angles?|90\^\\circ-\\theta` },
    { term: "common logarithm", find: String.raw`common logarithm|\\log_\{?10\}?` },
    { term: "common period", find: String.raw`common period|least common multiple of the periods` },
    { term: "complement of a set", find: String.raw`complement of (a|the) set|A\^c|A\^\{c\}`, at: ["A2.1.4"] },
    { term: "complete solution of a trigonometric equation", find: String.raw`complete solution|all solutions|\+2k\\pi|\+k\\pi` },
    { term: "completing the square", find: String.raw`completing the square|complete the square` },
    { term: "complex conjugate", find: String.raw`\\bar z|\\overline\{?z|conjugate of \$z` },
    { term: "complex number", find: String.raw`complex number` },
    { term: "complex plane", find: String.raw`complex plane` },
    { term: "composite function", at: ["A2.8.1", "A2.8.2"] },
    { term: "composition of transformations", find: String.raw`first .{0,20}then|composition of (two )?(reflections|rotations|maps)|compos(e|es|ing) (to|two)` },
    { term: "compound interest", find: String.raw`compound(ed)? interest|interest` },
    { term: "conjugate radicals", find: String.raw`conjugate radical|conjugate \$\\sqrt` },
    { term: "conjugate root theorem", find: String.raw`conjugate root|thm-pairs|\\bar\\omega` },
    { term: "continued fraction", find: String.raw`continued fraction` },
    { term: "contrapositive", find: String.raw`contrapositive` },
    { term: "convergence of a recurrence", find: String.raw`converge|\blimit\b` },
    { term: "converse", find: String.raw`\bconverse` },
    { term: "cosecant", find: String.raw`\\csc|cosecant` },
    { term: "cosine of any angle", find: String.raw`unit circle|terminal side` },
    { term: "cotangent", find: String.raw`\\cot\b|cotangent` },
    { term: "counterexample", find: String.raw`counterexample` },
    { term: "counting functions", find: String.raw`number of (mappings|functions)|mapping count|\d\^\{?\d+\}? (mappings|functions)` },
    { term: "cover-up rule", find: String.raw`cover-up` },
    { term: "Cramer's rule", find: String.raw`Cramer` },
    { term: "cube roots of unity", find: String.raw`cube roots? of unity|\\omega\^3=1|1\+\\omega\+\\omega\^2` },
    { term: "De Moivre's formula", find: String.raw`de Moivre` },
    { term: "De Morgan's laws", find: String.raw`De Morgan` },
    { term: "decreasing function", find: String.raw`decreasing` },
    { term: "defined operation", see: "binary operation" },
    { term: "degree measure", find: String.raw`degrees? (to|and) radians|\^\\circ=\\frac\\pi|radian measure` },
    { term: "determinant", find: String.raw`determinant|\\det` },
    { term: "difference of powers", find: String.raw`a\^n-b\^n|difference of (two )?(squares|cubes|powers)` },
    { term: "digit count", find: String.raw`digits|number of digits` },
    { term: "discriminant", at: ["A2.6.3", "A2.6.4", "A2.12.1", "A2.14.5"] },
    { term: "domain", find: String.raw`\bdomain` },
    { term: "double-angle formulas", find: String.raw`double[- ]angle` },
    { term: "elementary symmetric sums", find: String.raw`elementary symmetric` },
    { term: "empty set", find: String.raw`empty set|\\varnothing` },
    { term: "Engel form", find: String.raw`Engel` },
    { term: "equality of functions", find: String.raw`equal functions|functions are equal|same domain and the same` },
    { term: "equations with floor", find: String.raw`\\lfloor x\\rfloor\s*=|name the floor|n\\le x<n\+1` },
    { term: "even function", find: String.raw`even function|\beven\b` },
    { term: "exponent laws", find: String.raw`exponent laws|laws of exponents` },
    { term: "exponential equation", find: String.raw`exponential equation|\d\^x\s*=|\^\{x\}` },
    { term: "exponential function", find: String.raw`exponential function|exponential` },
    { term: "exponential notation e^(iθ)", find: String.raw`e\^\{i\\theta\}|e\^\{i` },
    { term: "extreme values on an interval", find: String.raw`on an interval|endpoint|greatest value|least value` },
    { term: "factor and remainder theorems", find: String.raw`factor theorem|remainder theorem` },
    { term: "factor theorem", see: "factor and remainder theorems" },
    { term: "Fibonacci numbers", find: String.raw`Fibonacci|F_n` },
    { term: "fixed point", find: String.raw`fixed point` },
    { term: "floor function", find: String.raw`\\lfloor|floor` },
    { term: "fractional part", find: String.raw`fractional part|\\\{x\\\}` },
    { term: "functional equation", find: String.raw`functional equation` },
    { term: "fundamental period", find: String.raw`fundamental period|smallest positive period` },
    { term: "fundamental theorem of algebra", find: String.raw`fundamental theorem of algebra` },
    { term: "Gaussian elimination", find: String.raw`elimination|echelon` },
    { term: "general solution", see: "complete solution of a trigonometric equation" },
    { term: "geometric mean", find: String.raw`geometric mean` },
    { term: "golden ratio", find: String.raw`golden ratio|\\varphi=\\frac\{1\+\\sqrt5\}2|golden triangle` },
    { term: "graph transformations", at: ["A2.5.4", "A2.18.2", "A2.18.5"] },
    { term: "half-angle formulas", find: String.raw`half[- ]angle` },
    { term: "harmonic mean", find: String.raw`harmonic mean` },
    { term: "holes of a rational function", find: String.raw`\bholes?\b` },
    { term: "horizontal asymptote", find: String.raw`horizontal asymptote` },
    { term: "identity element", find: String.raw`\bidentity element|an identity|left identity|right identity` },
    { term: "identity matrix", find: String.raw`identity matrix`, at: ["A2.21:def-product"] },
    { term: "identity principle", find: String.raw`identity principle|agree at \$n\+1\$|determined by its values` },
    { term: "image of a mapping", find: String.raw`\bimage\b|preimage` },
    { term: "imaginary unit", find: String.raw`imaginary unit|i\^2=-1` },
    { term: "inclusion–exclusion", find: String.raw`size of a union|\|A\\cup B\||union count` },
    { term: "increasing function", find: String.raw`increasing` },
    { term: "induction", find: String.raw`induction` },
    { term: "inequality of means", find: String.raw`chain of means|mean inequality|HM\\le GM|QM` },
    { term: "infinite nested radical", find: String.raw`nested radical|\\sqrt\{\w*\+\\sqrt\{` },
    { term: "integer roots of a quadratic", find: String.raw`integer roots?|rational roots?|perfect square` },
    { term: "integer-valued polynomial", find: String.raw`integer-valued|integer values` },
    { term: "interpolation", see: "Lagrange interpolation" },
    { term: "intersection of sets", find: String.raw`intersection|\\cap` },
    { term: "inverse function", find: String.raw`inverse function|f\^\{-1\}` },
    { term: "inverse matrix", find: String.raw`inverse of a matrix|A\^\{-1\}|invertible` },
    { term: "inverse trigonometric functions", find: String.raw`inverse trigonometric|inverse functions? of (the )?(sine|cosine|tangent)` },
    { term: "involution", see: "self-inverse function" },
    { term: "Lagrange interpolation", find: String.raw`Lagrange interpolation|Lagrange.s (interpolation )?formula`, at: ["A2.13.3"] },
    { term: "Lagrange's identity", find: String.raw`Lagrange's identity` },
    { term: "law of sines, ambiguous case", find: String.raw`ambiguous case|law of sines` },
    { term: "linear map", find: String.raw`linear map|linear transformation` },
    { term: "linear system", at: ["A2.21.3", "A2.21.6"] },
    { term: "linear-fractional recurrence", find: String.raw`linear-fractional|\\frac\{a_n\+|fractional linear` },
    { term: "logarithm", find: String.raw`logarithm|\\log` },
    { term: "logarithmic equation", find: String.raw`logarithmic equation|\\log_\w+\s*\(?x` },
    { term: "logarithmic function", find: String.raw`logarithmic function` },
    { term: "logarithmic inequality", find: String.raw`logarithmic inequalit` },
    { term: "mapping", find: String.raw`mapping` },
    { term: "mathematical induction", see: "induction" },
    { term: "matrix", find: String.raw`matrix|matrices` },
    { term: "matrix powers", find: String.raw`A\^n|matrix powers?|power of a matrix|M\^n` },
    { term: "maximum and minimum functions", find: String.raw`\\max|\\min\b|upper envelope` },
    { term: "median minimizes a sum of distances", find: String.raw`median|sum of distances` },
    { term: "midline", find: String.raw`midline` },
    { term: "modulus of a complex number", find: String.raw`modulus|\|z\|` },
    { term: "monotonic function", find: String.raw`monoton` },
    { term: "multiplicity of a root", find: String.raw`multiplicit|double root|touches the axis` },
    { term: "natural logarithm", find: String.raw`natural logarithm|\\ln` },
    { term: "Nesbitt's inequality", find: String.raw`Nesbitt` },
    { term: "Newton's identities", find: String.raw`Newton|power sums?|p_k` },
    { term: "nonnegative quadratic", find: String.raw`nonnegative quadratic|nonnegative for all|discriminant is (at most|not positive)|\\Delta\\le0` },
    { term: "nth roots of a complex number", find: String.raw`nth roots?|\$n\$th roots?|z\^n=w` },
    { term: "odd function", find: String.raw`odd function|\bodd\b` },
    { term: "one-to-one function", find: String.raw`one-to-one|injective` },
    { term: "one-to-one property of logarithms", find: String.raw`one-to-one property` },
    { term: "onto function", find: String.raw`\bonto\b|surjective` },
    { term: "partial fractions", find: String.raw`partial fraction` },
    { term: "period", find: String.raw`\bperiod` },
    { term: "periodic function", find: String.raw`periodic` },
    { term: "periodic relations", find: String.raw`f\(x\+a\)=-f\(x\)|f\(x\+2\)|relations? that force|period \$\d` },
    { term: "phase shift", find: String.raw`phase` },
    { term: "piecewise function", find: String.raw`piecewise` },
    { term: "polar form", find: String.raw`polar form|\\operatorname\{cis\}|\\text\{cis\}` },
    { term: "pole", find: String.raw`\bpoles?\b|vertical asymptote` },
    { term: "polynomial division", find: String.raw`polynomial division|long division`, at: ["A2.14.2"] },
    { term: "power function", find: String.raw`power function` },
    { term: "power mean", find: String.raw`power mean|M_p|M_\{2p\}` },
    { term: "power sums", see: "Newton's identities" },
    { term: "power-reduction formulas", find: String.raw`power[- ]reduc` },
    { term: "preimage", find: String.raw`preimage` },
    { term: "primitive root of unity", find: String.raw`primitive` },
    { term: "principal value", find: String.raw`principal (value|range|branch)` },
    { term: "product of chords", at: ["A2.20.4"] },
    { term: "product-to-sum formulas", find: String.raw`product-to-sum` },
    { term: "products of cosines", find: String.raw`\\cos x\\cos2x|products? of cosines|doubling` },
    { term: "proof by contradiction", at: ["A2.9.2", "A2.9.6"] },
    { term: "proof of an inequality", find: String.raw`prove that .{0,40}\\ge|prove .{0,40}\\le|Prove that, for` },
    { term: "quadrant", find: String.raw`quadrant` },
    { term: "quadratic function", find: String.raw`quadratic function|vertex` },
    { term: "quadratic mean", find: String.raw`quadratic mean|root mean square|QM` },
    { term: "radian", find: String.raw`radian` },
    { term: "range of a function", find: String.raw`\brange\b` },
    { term: "range of a rational function", find: String.raw`range of (a |the )?rational|values of a rational function` },
    { term: "rank of a linear system", find: String.raw`\brank\b|pivot|free variable` },
    { term: "rational function", find: String.raw`rational function` },
    { term: "rational root theorem", find: String.raw`rational root theorem|rational roots?` },
    { term: "real part and imaginary part", find: String.raw`real part|imaginary part|\\operatorname\{Re\}|\\operatorname\{Im\}` },
    { term: "rearrangement inequality", find: String.raw`rearrangement` },
    { term: "reciprocal trigonometric functions", find: String.raw`reciprocal trig|\\sec|\\csc|\\cot` },
    { term: "recurrence", find: String.raw`recurrence` },
    { term: "reduction formulas", find: String.raw`reduction formula` },
    { term: "reference angle", find: String.raw`reference angle` },
    { term: "reflection", find: String.raw`reflection|reflect` },
    { term: "reflection matrix", find: String.raw`reflection matrix|F_\\varphi|F_\\alpha` },
    { term: "remainder theorem", see: "factor and remainder theorems" },
    { term: "roots of unity", find: String.raw`roots? of unity|\\zeta` },
    { term: "rotation", find: String.raw`rotation|rotat` },
    { term: "rotation matrix", find: String.raw`rotation matrix|R_\\theta` },
    { term: "Russell's paradox", find: String.raw`Russell` },
    { term: "secant", find: String.raw`\\sec\b|secant` },
    { term: "second-order linear recurrence", find: String.raw`second-order|a_\{n\+2\}` },
    { term: "self-inverse function", at: ["A2.8.4"] },
    { term: "sequence defined by a recurrence", see: "recurrence" },
    { term: "set", find: String.raw`\bsets?\b` },
    { term: "set-builder notation", at: ["A2.1.2"] },
    { term: "sign chart", find: String.raw`sign chart|changes sign` },
    { term: "sine and cosine graphs", find: String.raw`graph of \$?\\?(sin|cos|y=\\sin|y=\\cos)|sine curve|graphs? of (the )?(sine|cosine)` },
    { term: "sine, cosine and tangent of an acute angle", find: String.raw`right triangle|opposite|adjacent|hypotenuse` },
    { term: "sinusoid", find: String.raw`sinusoid` },
    { term: "smoothing", find: String.raw`smoothing` },
    { term: "solving right triangles", at: ["A2.15.5"] },
    { term: "Sophie Germain identity", find: String.raw`Sophie Germain|a\^4\+4b\^4` },
    { term: "special angles", find: String.raw`special angles?|15\^\\circ|18\^\\circ|36\^\\circ|72\^\\circ` },
    { term: "square and add", find: String.raw`square and add|squar(e|ing) (both|each) equations? and add` },
    { term: "strong induction", find: String.raw`strong induction` },
    { term: "subset", find: String.raw`subsets?\b|\\subseteq` },
    { term: "sum of distances", see: "median minimizes a sum of distances" },
    { term: "sum-to-product formulas", find: String.raw`sum-to-product` },
    { term: "sums of equally spaced sines and cosines", find: String.raw`equally spaced|\\sum.{0,30}\\cos k|\\sin\\frac d2` },
    { term: "sums of roots of unity", find: String.raw`sums? of (the )?roots of unity|1\+\\omega\+\\omega\^2|1\+\\zeta`, at: ["A2.20:thm-cancel"] },
    { term: "symmetric expressions", find: String.raw`symmetric (expression|function|polynomial|sum)s?|elementary symmetric`, at: ["A2.13.1"] },
    { term: "symmetry of a graph", find: String.raw`symmetric in the line|symmetry` },
    { term: "system of trigonometric equations", find: String.raw`square and add|systems? of trigonometric equations` },
    { term: "tangent addition formula", find: String.raw`tangent of a (sum|difference)|\\tan\(\\alpha\s*[+\-]` },
    { term: "tangent function", find: String.raw`\\tan|tangent` },
    { term: "tangent half-angle substitution", find: String.raw`t=\\tan\\frac|tangent of the half angle` },
    { term: "telescoping", find: String.raw`telescop` },
    { term: "trace", at: ["A2.21:thm-ch"] },
    { term: "transpose", find: String.raw`transpose|\^\{\\mathsf T\}` },
    { term: "triangle inequality", find: String.raw`triangle inequality` },
    { term: "trigonometric equation", find: String.raw`trigonometric equation`, at: ["A2.18.3", "A2.19.3", "A2.19.4"] },
    { term: "trigonometric identity", find: String.raw`trigonometric identit`, at: ["A2.16.3"] },
    { term: "trigonometric inequality", at: ["A2.16.9", "A2.18.3"] },
    { term: "triple-angle formulas", find: String.raw`triple[- ]angle|\\cos3|\\sin3` },
    { term: "union of sets", find: String.raw`\bunion|\\cup` },
    { term: "unit circle", find: String.raw`unit circle` },
    { term: "upper envelope", find: String.raw`upper envelope|lowest point` },
    { term: "vertex form", find: String.raw`vertex form|a\(x-h\)\^2\+k` },
    { term: "vertex of a parabola", find: String.raw`vertex|axis of symmetry` },
    { term: "vertical asymptote", find: String.raw`vertical asymptote` },
    { term: "Vieta's formulas", find: String.raw`Vieta` },
    { term: "walks counted by matrix powers", find: String.raw`\bwalks?\b` },
    { term: "weighted AM–GM", find: String.raw`weighted (AM[–-]GM|mean)` }
  ]
};
