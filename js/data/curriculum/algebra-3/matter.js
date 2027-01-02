// Algebra III: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (AUTHORING-STANDARD §15.1, on the model of number-theory-3/matter.js). The back
// matter's other pages (the theorem and formula index, the references) and the index's links are generated
// from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every location
// here, and tools/curriculum/verify/a3_front.py every self-check answer.
//
// Locations ("at"): "A3.7" a chapter, "A3.7.3" a section, "A3.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["algebra-3"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Algebra III is the third volume of the algebra course. Algebra II built the tools of competition algebra: functions and their graphs, logarithms, recurrences, the classical inequalities, symmetric functions of roots, partial fractions, trigonometric identities, complex numbers and matrices. This volume is for the harder half of the AIME and for the algebra rounds of HMMT, PUMaC, SMT, CMIMC and BMT, where a problem usually needs two of those tools together, and where the hard part is to decide which quantity to study.

### What changes at this level

An Algebra II problem usually says what its objects are: a polynomial and its roots, a sequence and its rule. An Algebra III problem is hard for three further reasons, and the book is built around them.

- __The useful variable is hidden.__ A quartic is a quadratic in $x+\frac1x$; a recurrence is a doubling of angles; a sum of cosines is a product over roots of unity. The new variable makes the problem shorter, but it has its own range, and one value of it can stand for several inputs or for none.
- __Less is given than seems to be needed.__ The unknowns cannot be found, or need not be: the question asks for a symmetric function, one coefficient class or one value of a polynomial, and the data determine that and nothing more. Knowing what the data determine is part of the solution.
- __A correct computation can still give a wrong answer.__ Squaring adds roots, clearing a denominator adds roots, a half-angle substitution loses one, a bound is never reached, a formula fails for the first terms. Every chapter says where its own method can go wrong and how to check.

### The idea of the book

The ten chapters form one course.

- __New variables__ (Chapters A3.1 to A3.3): substitutions and the counting of their preimages; systems written in symmetric values, cyclic sums or a single eliminant; and polynomials studied through their roots, their values and their remainders.
- __Bounds__ (Chapter A3.4): choosing the equality case first, supporting lines and tangent parabolas, ordering, and the exact range of a quantity under constraints.
- __Rules applied again and again__ (Chapters A3.5 and A3.6): functional equations solved around a circuit, square roots of permutations, iterated fractional-linear maps; then recurrences as operators, conserved quantities, states and generating functions.
- __Sums and angles__ (Chapters A3.7 to A3.9): telescoping, finite differences, double sums and filters; Chebyshev polynomials and evenly spaced angles; and roots of unity, which bring the two together.
- __Synthesis__ (Chapter A3.10): working back from the requested quantity, joining two methods, repairing broken solutions and choosing problems under time.

Later chapters return to earlier results with new tools and name the first home of each fact. The filter modulo $3$ of Chapter A3.7 becomes the weighted filter of Chapter A3.9, and Chapter A3.10 asks which questions its values can answer. The Chebyshev polynomials of Chapter A3.8 describe the same equally spaced points that Chapter A3.9 handles as roots of $z^n=1$. The finite differences of Chapter A3.3 become the summation method of Chapter A3.7.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of the harder ones come from past contests, chiefly the AIME, HMMT, PUMaC, SMT, CMIMC and BMT, with others from the AMC and AHSME, ARML, and the Lehigh, UMD and Duke contests. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them by contest and year. Every answer key was recomputed independently; where a printed key was wrong, the book gives the correct answer, and the grading note on the problem's page in the app explains the difference. After the last chapter, the {{go:back/review|Algebra III Review}} mixes problems that need two or more chapters at once.

The book assumes Algebra II and a few facts from the other second volumes, listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in algebra, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1650 | __Too early.__ Most Practice Problems would be out of reach. Read Algebra II first; this book uses all of it. |
| 1650 to 1950 | __A stretch.__ You finish most of an AMC 12, but the AIME still starts to resist after its first few problems. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1950 to 2350 | __The best fit.__ You qualify for the AIME or come close, and solve a few of its problems. Read everything, and work most of the problems. |
| 2350 to 2600 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2600 | __Probably too easy.__ You solve most AIME algebra, including the last third. Work on full AIMEs and proof contests; the Challenge Problems here are still worth a look. |

Half of the contest problems in this book are rated between 2100 and 2600; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in algebra, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Number Theory III or Combinatorics & Probability III.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A question that the methods of Algebra II answer only partly, the chapter's plan, and a list headed "What you need" that names the earlier results the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements with their proofs, worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for each method, and reference cards for the facts it uses most.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it first, then read the solution and notice what signaled the method and how the answer was checked. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone. The later ones often need an earlier chapter as well. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section or method a problem needs: choosing it is the exercise. |
| Challenge Problem | Harder problems, mostly from the AIME and the tournaments, in rising difficulty | Expect to spend real time on each, and to try more than one route. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter A3.7. Theorems and other numbered statements share one count ("Theorem 7.2"), and figures have their own ("Figure 7.1").

### Checking an answer

Most wrong answers in this subject come from a step that is not reversible. Three checks catch nearly all of them.

- __Substitute back.__ After squaring, clearing denominators or solving for a new variable, put every candidate into the original equation. Then ask the opposite question: could the new variable have missed a solution?
- __Look for the equality case.__ A bound is an answer only when some admissible input reaches it. Write that input down.
- __Run a small case.__ Replace $2026$ by $3$, compute the terms by hand, and compare with the formula.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. A hint is a question or a pointer, never a step of the solution. Open one only after a real attempt, and the second only if the first was not enough. Examples and Checkpoints never have hints.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type a fraction as 9/16, a root as 4+2sqrt(2), a power as 2^1006, and a multiple of $\pi$ as 7pi. Any equivalent form is accepted. When a problem asks for several values, type them separated by commas, in any order. A multiple-choice problem from a contest takes its letter, an AIME problem takes its integer, and a problem that asks for $m+n$ takes that sum.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapter A3.1 (substitutions and preimages) is used throughout, and most directly in Chapters A3.2 and A3.8.
- Chapter A3.2 (symmetric values) comes before Chapters A3.3 and A3.4: the range of a product under constraints is a question about the roots of a cubic.
- Chapter A3.3 (polynomials) is used by most later chapters: root multiplicity in Chapters A3.4 and A3.8, the identity principle in Chapter A3.5, finite differences in Chapters A3.7 and A3.10, and remainders in Chapters A3.9 and A3.10.
- Chapter A3.5 (iteration) comes before Chapter A3.6, and Section A3.5.3 also helps with the circles and lines of Section A3.9.4.
- Chapter A3.7 introduces the filter modulo $3$, and Chapter A3.9 extends it to every modulus.
- Chapter A3.10 assumes the whole volume.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Algebra II and a few facts from Combinatorics II and the number theory course. Each chapter's Introduction lists the main results that chapter uses; this page collects them, with the self-check after it to help you decide where to start.

### From Algebra II

- Exponentials and logarithms, with their domains and the change of base (A2.2 to A2.4).
- Quadratic functions: the range, the discriminant and the sum and product of the roots (A2.6).
- Composite and inverse functions, and functional equations solved by substituting special values (A2.8 and A2.9).
- Induction, and first- and second-order linear recurrences (A2.9 and A2.10).
- The inequality of arithmetic and geometric means, the Cauchy–Schwarz inequality, weighted means and rearrangement, each with its equality case (A2.11 and A2.12).
- Vieta's formulas in any degree, Newton's identities, transformed roots, interpolation and factorization (A2.13).
- Rational functions: excluded values, partial fractions and rational equations (A2.14).
- The addition, double-angle, half-angle and product-to-sum formulas, the auxiliary angle, and complete solutions of trigonometric equations (A2.16 to A2.19).
- Complex numbers in polar form, de Moivre's formula and the roots of unity (A2.20).
- Two-by-two matrices: products, determinants, and powers as repeated steps (A2.21).

### From the other volumes

- The cycles of a permutation (C2.3.6), used in Chapter A3.5, and inclusion and exclusion (C2.2), used in Chapter A3.8.
- Counting divisors (N1.4), used in Chapter A3.7, and the Chinese remainder theorem (N2.1), which Chapter A3.3 carries over to polynomials.

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter A3.1. If one goes wrong, its solution names the chapter of Algebra II to review; a reader who misses several should finish those chapters first.

{{item:pre-quad}}

{{item:pre-exp}}

{{item:pre-fe}}

{{item:pre-rec}}

{{item:pre-amgm}}

{{item:pre-vieta}}

{{item:pre-interp}}

{{item:pre-partial}}

{{item:pre-trig}}

{{item:pre-unity}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

Algebra II's notation is used without change: $\mathbb R$ and intervals, $f\circ g$ and $f^{-1}$, $\log_bx$, $\lfloor x\rfloor$ and $\{x\}$, $\sum$ and $\prod$, $\binom nk$, $\bar z$, $\lvert z\rvert$, $\operatorname{cis}\theta$ and matrices. This volume adds the following.

| Notation | Meaning |
|---|---|
| $e_1,e_2,e_3$ | The elementary symmetric values of three numbers: $x+y+z$, $xy+yz+zx$, $xyz$ |
| $p_k$ | The power sum $r_1^k+\dots+r_n^k$ of the roots of a polynomial |
| $\Delta f$; $\Delta^kf$ | The difference $f(x+1)-f(x)$; the difference taken $k$ times |
| $\Delta$ of a cubic | Its discriminant, the product of the squares of the differences of its roots |
| $M_p$ | The power mean of positive numbers: the $p$th root of the mean of their $p$th powers |
| $f^n$ | In Chapters A3.5 and A3.6, $f$ applied $n$ times; $\sin^2x$ and $\cos^2x$ remain powers |
| $E$ | The shift that moves a sequence one place: $(Ex)_n=x_{n+1}$ |
| $\deg P$ | The degree of the polynomial $P$ |
| $T_n(u)$ | The Chebyshev polynomial with $T_n(\cos x)=\cos nx$ |
| $\zeta$; $\omega$ | A root of unity $e^{2\pi i/n}$, with $n$ given in the text; the cube root of unity $e^{2\pi i/3}$ |
| $\sum_{z^n=1}$ | A sum over all $n$ of the $n$th roots of unity |
| $\operatorname{Re}z$, $\operatorname{Im}z$ | The real part and the imaginary part of $z$ |

### Conventions

- __Roots.__ The roots of a polynomial are its complex roots, counted with multiplicity, unless the text says "real roots" or "distinct roots". A solution of an equation or a system is counted once.
- __Domains.__ An equation is solved over the real numbers unless the problem says that the unknowns are complex. The domain is that of the original equation, not of the equation obtained after clearing denominators or squaring.
- __Ordered solutions.__ A pair or triple of numbers is ordered unless the problem says otherwise, so a symmetric system with three different values has six solutions.
- __Angles.__ A number with a degree sign is an angle in degrees, and an angle written without one is in radians.
- __Results are cited by name__ in the text ("the identity principle"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section A3.7.3" is the third section of Chapter A3.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count, and figures have their own.
- __References to other volumes__ use their codes: "A2.13.2" is Algebra II, Chapter 13, Section 2, and "C2.2" is Combinatorics II, Chapter 2.
- __Answers__ are exact. {{go:front/how-to-use|How to Use This Book}} says how to type them.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/a3_front.py).
  items: {
    "pre-quad": { kind: "checkpoint",
      q: String.raw`For how many integers $k$ does $x^2+kx+k+8=0$ have no real solution?`,
      answer: "11",
      solution: String.raw`There is no real solution when $k^2-4(k+8)<0$ (A2.6). This is $(k-2)^2<36$, that is, $-4<k<8$. The integers from $-3$ to $7$ number $11$.` },
    "pre-exp": { kind: "checkpoint",
      q: String.raw`Find all real $x$ with $9^x-4\cdot3^x-45=0$.`,
      answer: "2", prompt: "Enter every solution, separated by commas.",
      solution: String.raw`With $u=3^x$ the equation is $u^2-4u-45=(u-9)(u+5)=0$. Since $3^x>0$, only $u=9$ is possible (A2.2), and $x=2$.` },
    "pre-fe": { kind: "checkpoint",
      q: String.raw`A function $f$ satisfies $f(x)+2f\left(\frac1x\right)=3x$ for every nonzero real $x$. Find $f(2)$.`,
      answer: "-1",
      solution: String.raw`Put $x=2$ and $x=\frac12$ (A2.9): $f(2)+2f\left(\frac12\right)=6$ and $f\left(\frac12\right)+2f(2)=\frac32$. Twice the second minus the first is $3f(2)=-3$, so $f(2)=-1$.` },
    "pre-rec": { kind: "checkpoint",
      q: String.raw`Let $a_1=1$ and $a_{n+1}=2a_n+3$. Find $a_{10}$.`,
      answer: "2045",
      solution: String.raw`The fixed value of the rule is $-3$, and $a_{n+1}+3=2(a_n+3)$ (A2.10). So $a_{10}+3=4\cdot2^9=2{,}048$ and $a_{10}=2{,}045$.` },
    "pre-amgm": { kind: "checkpoint",
      q: String.raw`Find the least value of $x+\dfrac{32}{x^2}$ for $x>0$.`,
      answer: "6",
      solution: String.raw`Split $x$ so that the powers of $x$ cancel in the product (A2.11, A2.12):
$$\frac x2+\frac x2+\frac{32}{x^2}\ge3\sqrt[3]8=6.$$
Equality needs $\frac x2=\frac{32}{x^2}$, that is, $x=4$, where the value is $4+2=6$.` },
    "pre-vieta": { kind: "checkpoint",
      q: String.raw`The roots of $x^3-4x^2+5x-3$ are $r$, $s$, $t$. Find $r^3+s^3+t^3$.`,
      answer: "13",
      solution: String.raw`The power sums satisfy $p_1=4$, $p_2=4^2-2\cdot5=6$ and, by Newton's identities (A2.13), $p_3=4p_2-5p_1+3\cdot3=24-20+9=13$.` },
    "pre-interp": { kind: "checkpoint",
      q: String.raw`A polynomial $P$ of degree at most $3$ has $P(1)=2$, $P(2)=4$, $P(3)=6$ and $P(4)=14$. Find $P(5)$.`,
      answer: "34",
      solution: String.raw`$P(x)-2x$ has degree at most $3$ and vanishes at $1,2,3$, so $P(x)=2x+c(x-1)(x-2)(x-3)$ (A2.13). At $x=4$, $8+6c=14$ gives $c=1$, and $P(5)=10+4\cdot3\cdot2=34$.` },
    "pre-partial": { kind: "checkpoint",
      q: String.raw`Find $\displaystyle\sum_{k=1}^{8}\frac1{k(k+2)}$.`,
      answer: "29/45",
      solution: String.raw`$\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$ (A2.14), and the sum telescopes with two terms left at each end:
$$\frac12\left(1+\frac12-\frac19-\frac1{10}\right)=\frac12\cdot\frac{58}{45}=\frac{29}{45}.$$` },
    "pre-trig": { kind: "checkpoint",
      q: String.raw`How many solutions does $\sin3x=\sin x$ have with $0\le x<2\pi$?`,
      answer: "6",
      solution: String.raw`$\sin3x-\sin x=2\cos2x\sin x$ (A2.17). $\sin x=0$ gives $x=0,\pi$, and $\cos2x=0$ gives $x=\frac\pi4,\frac{3\pi}4,\frac{5\pi}4,\frac{7\pi}4$ (A2.19). None repeat, so there are $6$.` },
    "pre-unity": { kind: "checkpoint",
      q: String.raw`Let $\omega\ne1$ satisfy $\omega^3=1$. Find $\left(1-\omega+\omega^2\right)^6$.`,
      answer: "64",
      solution: String.raw`Since $1+\omega+\omega^2=0$ (A2.20), $1-\omega+\omega^2=-2\omega$. Its sixth power is $64\omega^6=64$.` }
  },

  glossary: [
    { term: "Preimage", def: String.raw`An input that a map sends to a given value. The number of solutions of $g(f(x))=t$ is found by adding the numbers of preimages of the intermediate values.`, at: ["A3.1:lifts", "A3.1:compose"] },
    { term: "Reciprocal map", def: String.raw`$x\mapsto x+\frac ax$ on the nonzero numbers. A value $u$ has two real preimages, one or none according to the sign of $u^2-4a$, and two preimages have product $a$.`, at: "A3.1:lifts", card: "palindromic-polynomials" },
    { term: "Conjugate radicals", def: String.raw`The pair $\sqrt{x+h}+\sqrt x$ and $\sqrt{x+h}-\sqrt x$, whose product is $h$. One of them therefore gives the other.`, at: "A3.1:conj", card: "rationalizing" },
    { term: "Homogeneous polynomial", def: String.raw`A polynomial whose terms all have the same total degree $m$. Multiplying every variable by $\lambda$ multiplies it by $\lambda^m$.`, at: "A3.1:hom", card: "homogenization" },
    { term: "Direction and scale", def: String.raw`Writing a solution of a homogeneous system as $(x,tx)$ and finding the ratio $t$ before the size $x$. Solutions with $x=0$ are checked separately.`, at: "A3.1:hom" },
    { term: "Pairing shifted factors", def: String.raw`Grouping $(x+a)(x+b)(x+c)(x+d)$ as $\left[(x+a)(x+d)\right]\left[(x+b)(x+c)\right]$ when $a+d=b+c$. The two quadratics then differ by a constant.`, at: "A3.1:pair", card: "name-the-whole-expression" },
    { term: "Elementary symmetric values", def: String.raw`For three numbers, $e_1=x+y+z$, $e_2=xy+yz+zx$ and $e_3=xyz$. The numbers are the roots of $t^3-e_1t^2+e_2t-e_3$, so the values determine them up to order.`, at: "A3.2:triples", card: "symmetric-polynomial-strategies" },
    { term: "Cyclic sum", def: String.raw`A sum such as $x^2y+y^2z+z^2x$, unchanged by $x\to y\to z\to x$ but not by every permutation. This sum and its mirror image are the two roots of a quadratic in the elementary symmetric values.`, at: "A3.2:cyclic" },
    { term: "Eliminant", def: String.raw`A polynomial in $x$ alone that is zero exactly when two equations in $x$ and $y$ have a common root $y$; for general equations it is called the resultant. The common root may be complex, so real solutions need a check.`, at: "A3.2:resultant", card: "resultant-discriminant" },
    { term: "Symmetric system", def: String.raw`A system of equations that does not change when the unknowns are permuted. It is solved for the elementary symmetric values first, and each set of roots then gives the ordered solutions.`, at: "A3.2.1", card: "symmetric-polynomial-strategies" },
    { term: "Cyclic system", def: String.raw`A system in which each equation becomes the next one when $x\to y\to z\to x$. Subtracting two of its equations usually leaves a difference of two unknowns as a factor.`, at: "A3.2.2", card: "subtract-swapped-equations" },
    { term: "Transformed roots", def: String.raw`The numbers $h(r_i)$ for the roots $r_i$ of a polynomial. When $h$ can be inverted, substituting $h^{-1}(y)$ and clearing denominators gives the polynomial with these roots.`, at: "A3.3:thm-transform", card: "root-transformations" },
    { term: "Newton's identities", def: String.raw`$p_k+c_1p_{k-1}+\dots+c_np_{k-n}=0$ for $k\ge n$, with a last term $kc_k$ in its place for $k\le n$. They compute the power sums of the roots from the coefficients, one after another.`, at: "A3.3:thm-newton", card: "newtons-sums" },
    { term: "Multiplicity", def: String.raw`The largest $m$ for which $(x-r)^m$ divides $P$. A graph crosses the axis at a real root of odd multiplicity and touches it at one of even multiplicity.`, at: "A3.3:thm-parity", card: "factor-remainder-theorem" },
    { term: "Lagrange interpolation", def: String.raw`The formula for the one polynomial of degree at most $n$ with given values at $n+1$ points.`, at: "A3.3:thm-interp", card: "lagrange-interpolation-formula" },
    { term: "Finite difference", def: String.raw`$\Delta f(x)=f(x+1)-f(x)$. For a polynomial of degree $d$ with leading coefficient $a$, the $d$th difference is the constant $d!\,a$, and every later one is $0$.`, at: "A3.3:thm-diff", card: "finite-differences" },
    { term: "Remainder from roots", def: String.raw`The remainder of $A$ on division by a polynomial with $k$ distinct roots: the polynomial of degree less than $k$ that takes the values of $A$ at those roots.`, at: "A3.3:thm-rem", card: "factor-remainder-theorem" },
    { term: "Identity principle", def: String.raw`Two polynomials that agree at more points than their degrees are identical. In particular, a polynomial equation that holds for infinitely many $x$ holds coefficient by coefficient.`, at: "A3.3:thm-zero", card: "comparing-coefficients" },
    { term: "Power sum", def: String.raw`$p_k=r_1^k+r_2^k+\dots+r_n^k$ for the roots $r_i$ of a polynomial. Newton's identities compute it from the coefficients.`, at: "A3.3:thm-newton", card: "newtons-sums" },
    { term: "Double root", def: String.raw`A root of multiplicity $2$, at which a graph touches the axis. Comparing coefficients with $(x-r)^2$ times another factor finds it without calculus.`, at: "A3.3:thm-double" },
    { term: "Node", def: String.raw`One of the points at which the values of a polynomial are given. A polynomial that is zero at every node can be added without changing those values.`, at: "A3.3.3", card: "lagrange-interpolation" },
    { term: "Minimal polynomial", def: String.raw`The monic polynomial of least degree with rational coefficients that has a given number as a root. Any polynomial with rational coefficients and the same root is a multiple of it.`, at: "A3.3.6" },
    { term: "Palindromic polynomial", def: String.raw`A polynomial whose coefficients read the same forward and backward. Its roots come in pairs $r,\frac1r$, and in even degree the substitution $t=x+\frac1x$ halves the degree.`, at: "A3.3.6", card: "palindromic-polynomials" },
    { term: "Contact principle", def: String.raw`If a nonconstant polynomial $g$ reaches its largest value $M$ on an interval at an interior point $a$, then $a$ is a root of even multiplicity of $M-g$.`, at: "A3.4:contact", card: "tangency-equation" },
    { term: "Supporting line", def: String.raw`A linear bound that touches a curve at the expected equality point and stays on one side of it. Adding such bounds over the variables turns a sum of powers into a constraint on the sum.`, at: ["A3.4:support", "A3.4:bernoulli"], card: "tangent-line-trick" },
    { term: "Bernoulli's inequality", def: String.raw`$t^r\ge1+r(t-1)$ for $t\ge0$ and rational $r>1$, with equality only at $t=1$.`, at: "A3.4:bernoulli", card: "bernoulli-inequality" },
    { term: "Power mean", def: String.raw`$M_p$, the $p$th root of the mean of the $p$th powers of positive numbers. It increases with $p$ unless all the numbers are equal.`, at: "A3.4:means", card: "power-mean-inequality" },
    { term: "Summation by parts", def: String.raw`Rewriting $\sum a_k(B_k-B_{k-1})$ through the differences of $a_k$ and the running totals $B_k$. It proves ordering inequalities and sums products of a polynomial and a power.`, at: ["A3.4:parts", "A3.7:parts"], card: "abel-summation" },
    { term: "Discriminant of a cubic", def: String.raw`$-4p^3-27q^2$ for $z^3+pz+q$, the product of the squared differences of the roots. For real coefficients, all three roots are real exactly when it is at least $0$.`, at: "A3.4:disc", card: "resultant-discriminant" },
    { term: "Product interval", def: String.raw`The set of values that $xyz$ can take when $x,y,z\ge0$ have a given sum and a given sum of products. Its ends occur where two of the numbers are equal or one is $0$.`, at: "A3.4:prodrange", card: "uvw-method" },
    { term: "Increasing differences", def: String.raw`The property $f(1)-f(0)<f(2)-f(1)<f(3)-f(2)<\cdots$. For such an $f$ and a fixed total, a sum $\sum f(n_i)$ over nonnegative integers is least when the $n_i$ differ by at most $1$.`, at: "A3.4:balance", card: "smoothing-method" },
    { term: "Schur's inequality", def: String.raw`$\sum a^t(a-b)(a-c)\ge0$ for $a,b,c\ge0$ and $t>0$. Equality holds when the three are equal, or when two are equal and the third is $0$.`, at: "A3.4:schur", card: "schurs-inequality" },
    { term: "Equality case", def: String.raw`The values of the variables at which a bound is reached. A bound with no allowed equality case is true but not the best one.`, at: "A3.4.1", card: "bound-and-construct" },
    { term: "Chebyshev's inequality", def: String.raw`For two lists in the same order, $\sum a_ib_i\ge\frac1n\sum a_i\sum b_i$. For lists in opposite orders the inequality is reversed.`, at: "A3.4.3", card: "chebyshev-sum-inequality" },
    { term: "Balancing", def: String.raw`Moving one unit from a larger entry to a smaller one, so that a list of integers with a fixed total becomes as equal as possible.`, at: "A3.4:balance", card: "smoothing-method" },
    { term: "Orbit", def: String.raw`The inputs reached from one starting value by applying a rule repeatedly. When an orbit closes, the equations along it form a finite linear system.`, at: "A3.5:circuit", card: "functional-substitution" },
    { term: "Circuit condition", def: String.raw`The equation $v=Av+B$ obtained by following a functional equation once around a closed orbit. It forces the value when $A\ne1$, and when $A=1$ it has no solution or leaves the value free.`, at: "A3.5:circuit", card: "functional-substitution" },
    { term: "Permutation", def: String.raw`A bijection from a finite set to itself. It splits into disjoint cycles, and it is a square of another permutation exactly when each even cycle length occurs an even number of times.`, at: ["A3.5:square-cycles", "A3.5:roots"], card: "permutation-cycle-structure" },
    { term: "Fractional-linear map", def: String.raw`$f(x)=\frac{ax+b}{cx+d}$ with $ad-bc\ne0$. Composing two of them multiplies their matrices.`, at: "A3.5:compose", card: "mobius-transformations" },
    { term: "Fixed point", def: String.raw`A solution of $f(x)=x$. A fractional-linear map with two fixed points $p$ and $q$ multiplies $\frac{x-p}{x-q}$ by a constant at each step.`, at: "A3.5:conjugacy" },
    { term: "Order of a map", def: String.raw`The least $n\ge1$ for which applying the map $n$ times returns every input. For example, $x\mapsto\frac1{1-x}$ has order $3$.`, at: "A3.5.3" },
    { term: "Bijection", def: String.raw`A map that sends different inputs to different outputs and reaches every output. If the square of a map is a bijection, so is the map itself.`, at: "A3.5:sqrt-bij", card: "injectivity-surjectivity" },
    { term: "Cycle of a permutation", def: String.raw`The elements reached from one element by applying a permutation again and again, until it returns. Squaring keeps a cycle of odd length whole and splits one of even length into two halves.`, at: "A3.5:square-cycles", card: "permutation-cycle-structure" },
    { term: "Difference equation", def: String.raw`An equation for a function or sequence that gives $f(x+1)-f(x)$, or another combination of shifted values. Its solutions differ by solutions of the homogeneous equation.`, at: "A3.5.4", card: "finite-differences" },
    { term: "Multiplier", def: String.raw`The number by which one step of a rule multiplies a mode, or the ratio $\frac{x-p}{x-q}$ at two fixed points. The multipliers decide whether an iteration settles, grows or repeats.`, at: ["A3.5:conjugacy", "A3.9:modes"] },
    { term: "Integrating factor", def: String.raw`The product $P_n=c_0c_1\cdots c_{n-1}$ by which the terms of $x_{n+1}=c_nx_n+d_n$ are divided. The quotients change by a known amount at each step, so the recurrence becomes a sum.`, at: "A3.6:normalize", card: "first-order-recurrence" },
    { term: "Shift operator", def: String.raw`$E$, which moves a sequence one place: $(Ex)_n=x_{n+1}$. A linear recurrence with constant coefficients says that a polynomial in $E$ sends the sequence to $0$.`, at: "A3.6:shift", card: "linear-recurrence" },
    { term: "Characteristic polynomial", def: String.raw`$X^k-c_1X^{k-1}-\dots-c_k$ for the recurrence $x_{n+k}=c_1x_{n+k-1}+\dots+c_kx_n$. A root $r$ of multiplicity $m$ contributes the terms $r^n,nr^n,\dots,n^{m-1}r^n$.`, at: "A3.6:shift", card: "linear-recurrence" },
    { term: "Resonance", def: String.raw`The extra factor $n$ in a solution when the driving term of a recurrence uses a root of its characteristic polynomial.`, at: "A3.6.2", card: "linear-recurrence" },
    { term: "Conserved quadratic", def: String.raw`An expression such as $a_{n+1}^2-c\,a_na_{n+1}+a_n^2$ with the same value at every $n$. Two consecutive equations then have the outer terms as their two roots, and this gives a linear recurrence.`, at: "A3.6:neighbors" },
    { term: "State", def: String.raw`The information that determines the rest of a sequence, such as $k$ consecutive terms for a recurrence of order $k$. If only finitely many states exist, the sequence is eventually periodic.`, at: "A3.6:repeat", card: "periodic-sequences" },
    { term: "Generating function", def: String.raw`The formal power series $\sum a_nx^n$ of a sequence. A sequence satisfies a linear recurrence with constant coefficients, from some index on, exactly when its series is a quotient of polynomials.`, at: "A3.6:least-order", card: "generating-function-method" },
    { term: "Transient", def: String.raw`The first terms of a sequence, before its recurrence or its period begins to hold.`, at: ["A3.6:repeat", "A3.6:least-order"] },
    { term: "Order of a recurrence", def: String.raw`The number of earlier terms that a linear recurrence uses. The least order that fits a sequence from some index on is the degree of the reduced denominator of its generating function.`, at: "A3.6:least-order", card: "linear-recurrence" },
    { term: "Eventually periodic sequence", def: String.raw`A sequence that repeats from some index on. Every sequence produced by a rule on finitely many states has this property.`, at: "A3.6:repeat", card: "periodic-sequences" },
    { term: "Contraction", def: String.raw`A map that shortens distances on an interval by a factor of at most $q<1$. Iterates that stay in the interval approach its fixed point there.`, at: "A3.6.6" },
    { term: "Telescoping", def: String.raw`Writing each term of a sum as a difference, or of a product as a quotient, so that neighbors cancel. What is left is read from both ends.`, at: "A3.7.1", card: "telescoping" },
    { term: "Binomial basis", def: String.raw`The polynomials $\binom x0,\binom x1,\binom x2,\dots$. A polynomial written with them has its differences at $0$ as coefficients and is summed one binomial at a time.`, at: "A3.7:antidiff", card: "integer-valued-polynomials" },
    { term: "Integer-valued polynomial", def: String.raw`A polynomial that takes integer values at all integers. Its coefficients may be fractions, but written through the binomials $\binom xk$ it has integer coefficients.`, at: "A3.7:intvalued", card: "integer-valued-polynomials" },
    { term: "Binomial inversion", def: String.raw`Recovering $g$ from $f(n)=\sum_k\binom nkg(k)$ by $g(n)=\sum_k(-1)^{n-k}\binom nkf(k)$.`, at: "A3.7:invert", card: "pie" },
    { term: "Tail of a series", def: String.raw`The terms after the $n$th. A polynomial times $r^n$ with $\lvert r\rvert<1$ tends to $0$, so the tail of such a series tends to $0$ as well.`, at: "A3.7:decay", card: "arithmetico-geometric" },
    { term: "Roots-of-unity filter", def: String.raw`Averaging a polynomial over the $n$th roots of unity, with suitable weights, to keep only the coefficients whose index lies in one class modulo $n$.`, at: ["A3.7:filter", "A3.9:wfilter"], card: "roots-of-unity-filter" },
    { term: "Harmonic progression", def: String.raw`A sequence of nonzero numbers whose reciprocals form an arithmetic progression.`, at: "A3.7.6" },
    { term: "Reversing a double sum", def: String.raw`Adding the terms of a double sum in the other order, after writing its index region as a set of pairs. The inner sum is then often easier.`, at: "A3.7.3", card: "double-summation" },
    { term: "Arithmetic–geometric series", def: String.raw`A series whose $n$th term is a polynomial in $n$ times $r^n$. Subtracting $r$ times the sum lowers the degree of the polynomial.`, at: "A3.7.4", card: "arithmetico-geometric" },
    { term: "Infinite product", def: String.raw`The limit of the products of the first $N$ factors. When the factors telescope, only the first and last pieces remain before the limit is taken.`, at: ["A3.7.6", "A3.8.4"], card: "telescoping" },
    { term: "Arctangent sum", def: String.raw`A sum of arctangents written as differences by $\arctan u-\arctan v=\arctan\frac{u-v}{1+uv}$, valid when $uv>-1$.`, at: "A3.7.1", card: "arctan-telescoping" },
    { term: "Chebyshev polynomial", def: String.raw`$T_n$, the polynomial of degree $n$ with $T_n(\cos x)=\cos nx$ for every $x$. It satisfies $T_{n+1}(u)=2uT_n(u)-T_{n-1}(u)$, and $T_m\left(T_n(u)\right)=T_{mn}(u)$.`, at: ["A3.8:cheb", "A3.8:compose"], card: "chebyshev-polynomials" },
    { term: "Half-angle substitution", def: String.raw`$t=\tan\frac\theta2$, which makes $\cos\theta$, $\sin\theta$ and $\tan\theta$ rational functions of $t$. It misses $\theta=\pi$, which must be tested by itself.`, at: "A3.8:half", card: "weierstrass-substitution" },
    { term: "Evenly spaced cosines", def: String.raw`The numbers $\cos\left(\theta+\frac{2\pi k}n\right)$ for $k=0,\dots,n-1$. They are the roots of $T_n(u)-\cos n\theta$, which gives their products and symmetric functions.`, at: "A3.8:samples", card: "evenly-spaced-angle-products" },
    { term: "Frequency", def: String.raw`The number $n$ in $\cos nx$ or $\sin nx$. An equation with two frequencies is turned into a product by a sum-to-product formula, or into a polynomial in $\cos x$.`, at: "A3.8.2", card: "product-sum" },
    { term: "Reversal rule", def: String.raw`The product of $G$ over the roots of $F$ equals, up to sign and powers of the leading coefficients, the product of $F$ over the roots of $G$. It turns a product over many roots into one over few.`, at: "A3.9:reverse", card: "products-over-roots" },
    { term: "Deleted root", def: String.raw`The root $1$ left out of a sum or product over the $n$th roots of unity. For example, $\sum\frac1{1-z}=\frac{n-1}2$ over the other $n-1$ roots.`, at: "A3.9:deleted", card: "roots-of-unity" },
    { term: "Class total", def: String.raw`$B_r$, the sum of $a_kc^k$ over the indices $k\equiv r\pmod n$. The $n$ class totals and the $n$ values of the polynomial on the circle of radius $\lvert c\rvert$ determine each other.`, at: "A3.9:wfilter", card: "roots-of-unity-filter" },
    { term: "Pole", def: String.raw`A value of the variable where a rational function is undefined because its reduced denominator is $0$.`, at: "A3.9:locus" },
    { term: "Mode of a cycle", def: String.raw`The list $1,\zeta^r,\zeta^{2r},\dots$ placed around a cycle of length $n$. A cyclic averaging rule multiplies each mode by one number, so its long-run behavior is read from $n$ multipliers.`, at: "A3.9:modes", card: "eigenvalues-characteristic" },
    { term: "Root of unity", def: String.raw`A complex number with $z^n=1$. The $n$ of them are the corners of a regular $n$-gon on the unit circle, and for $n\ge2$ their sum is $0$.`, at: "A3.9.2", card: "roots-of-unity" },
    { term: "Primitive root of unity", def: String.raw`An $n$th root of unity that is not a $d$th root for any smaller $d$. There are $\varphi(n)$ of them.`, at: "A3.9.2", card: "roots-of-unity" },
    { term: "Order of a root of unity", def: String.raw`The least $d\ge1$ with $z^d=1$. Then $z^n=1$ exactly when $d\mid n$.`, at: "A3.9.2", card: "roots-of-unity" },
    { term: "Cyclotomic polynomial", def: String.raw`$\Phi_n(x)$, the product of $x-z$ over the primitive $n$th roots of unity. It has integer coefficients, and $x^n-1=\prod_{d\mid n}\Phi_d(x)$.`, at: "A3.9:cyclotomic", card: "cyclotomic-polynomials" },
    { term: "Locus", def: String.raw`The set of all points that satisfy a condition. In the complex plane, an equation with $|z|^2$ and $\operatorname{Re}(Bz)$ describes a circle or a line.`, at: "A3.9:locus" },
    { term: "Linear statistic", def: String.raw`A fixed combination $\lambda_0a_0+\dots+\lambda_Na_N$ of the coefficients of a polynomial, such as a value, a coefficient or a class total.`, at: "A3.10:kernel" },
    { term: "Invisibility test", def: String.raw`The values of $P$ at given points determine a linear statistic exactly when the statistic is $0$ on every polynomial, of the allowed degree, that vanishes at those points.`, at: "A3.10:kernel" },
    { term: "Boundary case", def: String.raw`A value of a variable or parameter at an end of its allowed range, or one at which a step such as a division fails. It is tested by itself.`, at: "A3.10.3" }
  ],

  index: [
    { term: "Abel summation", see: "summation by parts" },
    { term: "addition formulas for sine and cosine", find: String.raw`subtraction formula|addition formula` },
    { term: "alternating sum", find: String.raw`alternating (sum|series)|\(-1\)\^k` },
    { term: "AM–GM inequality", find: String.raw`AM–GM|arithmetic and geometric means` },
    { term: "antidifference", find: String.raw`antidifference`, at: ["A3.7:antidiff"] },
    { term: "arctangents, sums of", find: String.raw`\\arctan` },
    { term: "arithmetic progression", find: String.raw`arithmetic (progression|sequence)` },
    { term: "arithmetic–geometric series", at: ["A3.7.4"] },
    { term: "averaging rule on a cycle", at: ["A3.9:modes"] },
    { term: "balancing integers", find: String.raw`differ (pairwise )?by at most|discrete smoothing|as equal as possible` },
    { term: "base of a logarithm, change of", find: String.raw`change of base|\\log_\{` },
    { term: "Bernoulli's inequality", find: String.raw`Bernoulli` },
    { term: "bijection", find: String.raw`bijecti` },
    { term: "binomial basis", find: String.raw`binomial basis|binom x` },
    { term: "binomial coefficient", find: String.raw`\\d?binom` },
    { term: "binomial inversion", find: String.raw`binomial inversion` },
    { term: "bound that is not reached", find: String.raw`never reached|not attained|approached but` },
    { term: "boundary cases", find: String.raw`boundary`, at: ["A3.10.3"] },
    { term: "branch of a radical", find: String.raw`branch` },
    { term: "Cardano's substitution", find: String.raw`Cardano|cube roots? .{0,40}conjugate|\\sqrt\[3\]` },
    { term: "characteristic polynomial", find: String.raw`characteristic (polynomial|equation)` },
    { term: "Chebyshev polynomial", find: String.raw`Chebyshev polynomial|T_n\(|T_5` },
    { term: "Chebyshev's inequality", find: String.raw`Chebyshev's (sum )?inequality` },
    { term: "Chinese remainder theorem for polynomials", at: ["A3.3.4"] },
    { term: "choosing an approach", find: String.raw`which start|two starts|first step`, at: ["A3.10.4"] },
    { term: "circle under a reciprocal", at: ["A3.9:locus"] },
    { term: "circuit condition", find: String.raw`circuit` },
    { term: "class total", find: String.raw`class totals?` },
    { term: "clearing denominators", find: String.raw`clear(ing|ed)? (the |a )?denominators?` },
    { term: "comparing coefficients", find: String.raw`compar(e|ing) (the )?coefficients|coefficients? of \$x` },
    { term: "completing the square", find: String.raw`complet(e|ing) the square` },
    { term: "complex plane, circles and lines in the", at: ["A3.9:locus"] },
    { term: "composition, counting solutions of a", at: ["A3.1:compose"] },
    { term: "composition of functions", find: String.raw`compos(ition|ite|ing)|\\circ` },
    { term: "conjugate radicals", find: String.raw`conjugate[- ]radical|conjugate substitution|\\sqrt\{x\+h\}` },
    { term: "conjugate roots", find: String.raw`conjugate (roots?|pairs?)|complex conjugate|conjugate structure` },
    { term: "conserved quantity", find: String.raw`conserved|invariant` },
    { term: "contact principle", find: String.raw`contact principle|contact at` },
    { term: "continuity", find: String.raw`continuous|continuity` },
    { term: "contraction", find: String.raw`contraction`, at: ["A3.6.6"] },
    { term: "convergence", find: String.raw`converge` },
    { term: "cosines of equally spaced angles", at: ["A3.8:samples"] },
    { term: "counting integer solutions", find: String.raw`how many (ordered )?(pairs|triples|integers)|integer solutions` },
    { term: "counting real solutions", find: String.raw`number of real|how many real|real solutions` },
    { term: "cube of a sum", find: String.raw`\(x\+y\+z\)\^3|x\^3\+y\^3\+z\^3` },
    { term: "cube roots of unity", find: String.raw`cube roots? of unity|\\omega` },
    { term: "cubic equation", find: String.raw`\bcubic` },
    { term: "cycle of a permutation", find: String.raw`cycles? of length|disjoint cycles` },
    { term: "cyclic sum", find: String.raw`cyclic sums?` },
    { term: "cyclic system", find: String.raw`cyclic (system|equation)` },
    { term: "cyclotomic factor", find: String.raw`x\^\{?n\}?-1|z\^\{?n\}?-1|cyclotomic` },
    { term: "cyclotomic polynomials", at: ["A3.9:cyclotomic"] },
    { term: "de Moivre's formula", find: String.raw`de Moivre` },
    { term: "degree argument", find: String.raw`degree` },
    { term: "deleted root", find: String.raw`deleted-root|other than \$1\$` },
    { term: "denominator of a generating function", at: ["A3.6:least-order"] },
    { term: "difference equation", find: String.raw`difference equation`, at: ["A3.5.4"] },
    { term: "difference table", find: String.raw`difference table|table of differences` },
    { term: "direction and scale", find: String.raw`direction` },
    { term: "discriminant", find: String.raw`discriminant` },
    { term: "discriminant of a cubic", at: ["A3.4:disc"] },
    { term: "distance formula, radicals as a", at: ["A3.10.5"] },
    { term: "division of polynomials", find: String.raw`long division|division by|remainder of` },
    { term: "domain", find: String.raw`\bdomain\b` },
    { term: "double root", find: String.raw`double root|repeated root` },
    { term: "double sum", find: String.raw`double sums?` },
    { term: "doubling an angle", find: String.raw`doubl(e|ing) (the )?angle|\\cos2` },
    { term: "elementary symmetric values", find: String.raw`elementary symmetric` },
    { term: "eliminant", find: String.raw`eliminant|resultant` },
    { term: "elimination", find: String.raw`eliminat(e|es|ing|ion)\b` },
    { term: "equal variables, reduction to", find: String.raw`two (of the variables|variables|of them) (are )?equal|when two .{0,20}equal` },
    { term: "equality case", find: String.raw`equality (case|holds|only)` },
    { term: "equations with radicals", find: String.raw`\\sqrt\{x` },
    { term: "Euler's formula for complex numbers", find: String.raw`e\^\{i|e\^\{2\\pi i` },
    { term: "even and odd functions", find: String.raw`\beven function|\bodd function|even in|odd in` },
    { term: "even multiplicity", find: String.raw`even multiplicity|touch` },
    { term: "evenly spaced angles", find: String.raw`(evenly|equally) spaced` },
    { term: "eventually periodic sequence", find: String.raw`eventually periodic` },
    { term: "excluded value", find: String.raw`exclud` },
    { term: "exponential equations", find: String.raw`2\^x|2\^\{x|3\^x|exponential` },
    { term: "extraneous solution", find: String.raw`extraneous|add(s|ed)? (a )?(roots?|solutions?)|false solution` },
    { term: "factor theorem", find: String.raw`factor theorem|vanish(es)? at|divisible by \$x` },
    { term: "factorial telescoping", find: String.raw`k\\cdot k!|\(k\+1\)!` },
    { term: "feasibility", find: String.raw`feasib|allowed (range|interval|values)` },
    { term: "Fibonacci numbers", find: String.raw`Fibonacci` },
    { term: "filter, roots-of-unity", find: String.raw`\bfilter` },
    { term: "finite difference", at: ["A3.3.3", "A3.7.2"] },
    { term: "finite states", at: ["A3.6:repeat"] },
    { term: "fixed point", find: String.raw`fixed points?` },
    { term: "forced zero", find: String.raw`forced (zero|value|root)|must be (a )?(zero|root)` },
    { term: "formal power series", find: String.raw`formal power series|\bformal` },
    { term: "fourth powers", find: String.raw`x\^4\+|fourth power` },
    { term: "fractional-linear map", find: String.raw`fractional-linear` },
    { term: "functional equation", find: String.raw`functional equation` },
    { term: "functional equations on polynomials", at: ["A3.3.5", "A3.5.4"] },
    { term: "functions built on orbits", at: ["A3.5.5"] },
    { term: "generating function", find: String.raw`generating function` },
    { term: "geometric series", find: String.raw`geometric (series|sum)` },
    { term: "golden ratio", find: String.raw`golden|1\+\\sqrt5` },
    { term: "graph of a cubic", find: String.raw`crosses|graph` },
    { term: "greatest and least values", find: String.raw`largest value|greatest value|least value|maximum|minimum` },
    { term: "growing and dying modes", at: ["A3.6.6"] },
    { term: "half-angle substitution", find: String.raw`half-angle (tangent|substitution)|\\tan\\frac\\theta2` },
    { term: "harmonic progression", find: String.raw`harmonic progression|harmonic sequence` },
    { term: "homogeneous expression", find: String.raw`homogene` },
    { term: "identity, polynomial", find: String.raw`polynomial identity|identically|identity principle` },
    { term: "identity principle", find: String.raw`identity principle|more points than` },
    { term: "increasing differences", find: String.raw`increasing differences` },
    { term: "independence of square roots", at: ["A3.3:lem-indep"] },
    { term: "induction", find: String.raw`\binduction\b` },
    { term: "inequality with two equality cases", at: ["A3.4:schur"] },
    { term: "infinite product", find: String.raw`infinite product`, at: ["A3.7.6"] },
    { term: "infinite series", find: String.raw`infinite (sum|series)|\\sum_\{[nk]=[01]\}\^\\infty` },
    { term: "integer-valued polynomials", find: String.raw`integer-valued|integer values at` },
    { term: "integrating factor", find: String.raw`integrating factor` },
    { term: "interior maximum", at: ["A3.4:contact"] },
    { term: "intermediate values", find: String.raw`intermediate value|changes sign` },
    { term: "interpolation", find: String.raw`interpolat` },
    { term: "intersection of curves", find: String.raw`intersect|meet` },
    { term: "invariant combination", find: String.raw`invariant combination|unchanged (by|under|when)` },
    { term: "inverse of a map", find: String.raw`inverse` },
    { term: "invisibility test", find: String.raw`invisib` },
    { term: "involution", find: String.raw`involution|order \$2\$|returns .{0,20}twice` },
    { term: "iteration", find: String.raw`iterat` },
    { term: "Lagrange interpolation", at: ["A3.3:thm-interp"] },
    { term: "last nonzero coefficient, reading from the", at: ["A3.9:reverse"] },
    { term: "leading coefficient", find: String.raw`leading coefficient` },
    { term: "linear recurrence, finding a", at: ["A3.6.2", "A3.6:least-order"] },
    { term: "linear statistic", find: String.raw`linear statistic` },
    { term: "locus", find: String.raw`\bloc(us|i)\b` },
    { term: "logarithm", find: String.raw`logarithm|\\log` },
    { term: "long-run behavior", find: String.raw`long run|as \$n\\to\\infty|limit` },
    { term: "magnitude of a complex number", find: String.raw`modulus|\|z\|` },
    { term: "matrix", find: String.raw`matri(x|ces)` },
    { term: "Möbius transformation", see: "fractional-linear map" },
    { term: "midpoint criterion", at: ["A3.1:pair"] },
    { term: "minimal polynomial of a radical", find: String.raw`minimal polynomial`, at: ["A3.3.6"] },
    { term: "mode of a cycle", at: ["A3.9.5"] },
    { term: "modular recurrences", at: ["A3.6.4"] },
    { term: "monotonicity", find: String.raw`monoton|increasing|decreasing` },
    { term: "multiplicity", find: String.raw`multiplicit` },
    { term: "negative index, extending a sequence to", at: ["A3.6.3"] },
    { term: "nested radical", find: String.raw`nested radical` },
    { term: "Newton's identities", find: String.raw`Newton's identities|power-sum recurrence` },
    { term: "nodes", find: String.raw`\bnodes?\b` },
    { term: "one-parameter families", find: String.raw`parameter` },
    { term: "one-to-one function", find: String.raw`one-to-one|injectiv` },
    { term: "opposite order, lists in", find: String.raw`opposite order|rearrangement` },
    { term: "orbit", find: String.raw`\borbits?\b` },
    { term: "order of a map", at: ["A3.5.3", "A3.6.4"] },
    { term: "ordered solutions, counting", at: ["A3.2:triples"] },
    { term: "ordering", find: String.raw`rearrangement|same order|opposite order` },
    { term: "outer terms as two roots", at: ["A3.6:neighbors"] },
    { term: "pairing of factors", find: String.raw`midpoint criterion|pair(ing|ed)? (the )?(shifted )?factors` },
    { term: "pairing terms", find: String.raw`pair(s|ed|ing)? (up )?(the )?(terms|\$k\$|each)|pairing` },
    { term: "palindromic polynomial", find: String.raw`palindrom|reciprocal polynomial` },
    { term: "parity", find: String.raw`\bparity\b` },
    { term: "partial fractions", find: String.raw`partial fractions?` },
    { term: "partial products", find: String.raw`partial product|first \$?N\$? factors` },
    { term: "Pascal's triangle", find: String.raw`Pascal|binom` },
    { term: "periodic function", find: String.raw`periodic|period` },
    { term: "periodic sequence", find: String.raw`periodic` },
    { term: "permutation", find: String.raw`permutation` },
    { term: "phase of a filter", find: String.raw`phase|radius`, at: ["A3.9.3"] },
    { term: "piecewise function", find: String.raw`piecewise|pieces` },
    { term: "pole", find: String.raw`\bpoles?\b` },
    { term: "polygon, regular", find: String.raw`polygon|-gon` },
    { term: "polygon test", find: String.raw`polygon test` },
    { term: "positivity", find: String.raw`positive (reals?|numbers?|pairs?)` },
    { term: "power mean", find: String.raw`power[- ]mean` },
    { term: "power sum", find: String.raw`power sums?` },
    { term: "preimage", find: String.raw`preimage` },
    { term: "product of cosines", find: String.raw`product .{0,30}cosines?|\\cos.{0,12}\\cos.{0,12}\\cos` },
    { term: "product over roots", find: String.raw`product over|\\prod` },
    { term: "product to sum", find: String.raw`product-to-sum|sum-to-product|product to sum` },
    { term: "quadratic in a new variable", find: String.raw`quadratic in \$` },
    { term: "quadratic in disguise", find: String.raw`quadratic in|hidden quadratic` },
    { term: "range", find: String.raw`\brange of` },
    { term: "rational functions", find: String.raw`rational function` },
    { term: "rationality of an answer", find: String.raw`\bis (ir)?rational|irrational` },
    { term: "rationalizing", find: String.raw`rationaliz` },
    { term: "real and imaginary parts", find: String.raw`real part|imaginary|\\operatorname\{Re\}` },
    { term: "real roots, all", find: String.raw`all (three )?roots (are |be )?real|real roots` },
    { term: "reciprocal equation", find: String.raw`x\+\\frac ?1x|x\+\\frac1x|\\frac ax` },
    { term: "reciprocal expression", find: String.raw`x\+\\frac1x|\\frac ax` },
    { term: "reciprocal sums over roots", find: String.raw`[Rr]eciprocal sums?` },
    { term: "recurrence, linear", find: String.raw`linear recurrence|recurrence` },
    { term: "regions from inequalities", find: String.raw`\bregion` },
    { term: "remainder", find: String.raw`remainder` },
    { term: "repeated root", see: "double root" },
    { term: "residue classes of exponents", at: ["A3.7:filter", "A3.9:wfilter"] },
    { term: "resonance", find: String.raw`resonance` },
    { term: "resultant", see: "eliminant" },
    { term: "reversal rule", find: String.raw`reversal rule|revers(e|ing) (the|a) product` },
    { term: "reversible steps", find: String.raw`reversib|equivalent` },
    { term: "root location", find: String.raw`exactly (one|two|three) .{0,20}roots?|location of` },
    { term: "roots of unity", find: String.raw`roots? of unity` },
    { term: "roots on the unit circle", at: ["A3.9.1"] },
    { term: "scaling", find: String.raw`\bscal(e|ing)\b` },
    { term: "Schur's inequality", find: String.raw`Schur` },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "sequence with a changed term", at: ["A3.6.5"] },
    { term: "shift operator", find: String.raw`\\bE\\b|\(E-|shift identity|p\(E\)` },
    { term: "sign change", find: String.raw`changes? (of )?sign|sign change` },
    { term: "sine and cosine as coordinates", find: String.raw`cos\^2.{0,20}sin\^2|x=\\cos` },
    { term: "smoothing", see: "balancing integers" },
    { term: "square completed in two variables", find: String.raw`\(x[-+]y\)\^2` },
    { term: "square root of a permutation", at: ["A3.5:roots"] },
    { term: "squaring an equation", find: String.raw`squar(e|ing) both sides|squaring (an equation|the equation|adds|can add)` },
    { term: "state", find: String.raw`\bstates?\b` },
    { term: "substitution, trigonometric", find: String.raw`x=2\\cos|\\sin\^2\\theta|trigonometric substitution|=\\tan` },
    { term: "sum of a geometric progression with a phase", find: String.raw`\\zeta|\\omega` },
    { term: "sum of cubes", find: String.raw`sum of (the )?cubes|x\^3\+y\^3` },
    { term: "sum of squares", find: String.raw`sum of (the )?squares|x\^2\+y\^2\+z\^2` },
    { term: "summation by parts", at: ["A3.4.3", "A3.7.1"] },
    { term: "sums of powers", find: String.raw`sums? of (powers|cubes|squares|fourth)|1\^2\+2\^2|k\^3` },
    { term: "supporting line", find: String.raw`supporting (line|bound)|tangent-line bound` },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetric functions of the roots", find: String.raw`symmetric (function|polynomial|expression|values)` },
    { term: "symmetric system", find: String.raw`symmetric (system|equation)|symmetric in` },
    { term: "synthesis", at: ["A3.10"] },
    { term: "tail of a series", at: ["A3.7.4"] },
    { term: "tangent function", find: String.raw`\\tan` },
    { term: "tangent line without calculus", at: ["A3.4:support"] },
    { term: "target quantity", find: String.raw`target|requested|asked for` },
    { term: "telescoping", find: String.raw`telescop` },
    { term: "transformed roots", find: String.raw`transform(ed|ation|ations|ing) (of )?(the )?roots?|root transformation` },
    { term: "transient", find: String.raw`transient` },
    { term: "triangle inequality", find: String.raw`triangle inequality` },
    { term: "triangle sides in algebra", find: String.raw`triangle` },
    { term: "trigonometric inequalities", at: ["A3.8.5"] },
    { term: "tripling an angle", find: String.raw`\\cos3|triple|4\\cos\^3` },
    { term: "two expressions with a constant product", at: ["A3.1:conj"] },
    { term: "unknown function values", find: String.raw`f\(0\)|f\(1\)` },
    { term: "values on a regular polygon", at: ["A3.10:polygon"] },
    { term: "vanishing polynomial", find: String.raw`vanish|zero polynomial` },
    { term: "Vieta's formulas", find: String.raw`Vieta` },
    { term: "weighted filter", find: String.raw`weighted filter` },
    { term: "weighted sums", find: String.raw`weighted|weights` },
    { term: "zero factor, dividing by a", find: String.raw`divid(e|ing) by (zero|an expression)|exceptional` }
  ]
};
