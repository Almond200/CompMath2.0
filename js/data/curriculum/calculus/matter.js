// Calculus: the front matter's written pages, the Prerequisites self-check, and the glossary and subject-index
// terms (AUTHORING-STANDARD §15.1, on the model of algebra-3/matter.js). The back matter's other pages (the theorem
// and formula index, the references) and the index's links are generated from the chapters by js/textbooks.js;
// tools/curriculum/check-matter.cjs checks every location here, and tools/curriculum/verify/k1_front.py every
// self-check answer.
//
// Locations ("at"): "K1.7" a chapter, "K1.7.3" a section, "K1.7:id" a statement, item or figure of that chapter,
// "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["calculus"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`The AMC, the AIME and most other contests never ask for calculus. Every problem can be solved without it. So why a book?

Because calculus is a good tool, and you are allowed to use it. Where is an expression largest? For which $k$ does a line touch a curve? What is the sum of $\frac1{2-r}$ over the roots of a polynomial? For such questions there is often a clever way, and a different one each time. With a derivative there is one way that works every time. It finds the answer, and often it also shows you where the clever way comes from.

### Who the book is written for

You have done a lot of contest mathematics, and you have never seen calculus. The book explains every idea of calculus from the beginning, slowly, with small examples first. It does not explain again what you already know from contests, such as Vieta's formulas or similar triangles. The {{go:front/prerequisites|Prerequisites}} page says what you need.

This is not a school course in calculus. Much of such a course is missing here: most rules for integrals, tests for series, applications in physics. What you find instead are the parts that help in contests, and a lot of practice in seeing when they help.

### The idea of the book

The first chapters need only polynomials, and no limits at all. If you expand $P(a+h)$ in powers of $h$, the number in front of $h$ is the derivative at $a$. That is all you need to start.

- __Derivatives of polynomials__ (Chapters K1.1 to K1.4). The rules, and then three things that a derivative shows at once: a repeated root and a tangent line, sums over all roots, and the number of real solutions.
- __More functions__ (Chapter K1.5). Roots, exponentials, logarithms and trigonometric functions. Here limits come in, because now they are needed.
- __Largest, smallest, and close to__ (Chapters K1.6 and K1.7). Extreme values with and without a condition, good estimates, and inequalities for convex functions.
- __Areas and sums__ (Chapters K1.8 and K1.9). The derivative read backwards gives areas, probabilities and volumes. Derivatives of whole series give new series.

Every chapter also says when calculus is the __wrong__ choice. Often an inequality or a picture is faster, and the solutions say so.

### What is proved

Almost every rule in the book is proved. A few facts about continuous functions and about infinite series are used without proof, because their proofs belong to a university course. The text says so each time.

In a contest with short answers you need the right number, not a proof. In a contest with written solutions you may use the theorems of calculus, but you must check their conditions. For example, you have to say why a largest value exists, and you have to look at the ends of the interval.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Many come from contests: the AMC, AHSME and AIME, HMMT, PUMaC, SMT, CMIMC and BMT, and the Columbus, Utah and Lehigh contests. A few are from the old calculus rounds of HMMT. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all. The others were written for this book. Every answer was computed a second time in another way.

Some of the contest problems also appear in other books of this series, where they are solved without calculus. It is worth looking at both solutions. After the last chapter, the {{go:back/review|Calculus Review}} mixes problems from the whole book.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in algebra, not your overall one.

| Your rating | What to expect |
|---|---|
| Below 1700 | __Too early.__ The calculus itself would be fine, but the problems use too many other tools. Work through Algebra II first. |
| 1700 to 1950 | __A stretch.__ You can learn all the calculus here. Read the sections, do the first Practice Problems of each, and leave the harder ones for a second reading. |
| 1950 to 2450 | __The best fit.__ You qualify for the AIME or come close. Read everything, and work most of the problems. |
| 2450 to 2750 | __Useful.__ The early sections go quickly if you have seen some calculus. Chapters K1.3, K1.5, K1.7 and K1.9 probably still have a lot for you. |
| Above 2750 | __A collection of methods.__ Start with the Challenge Problems, and go back to a section when one of them does not work. |

Half of the contest problems in this book are rated between 1950 and 2600; a quarter are easier and a quarter are harder. Ratings measure how hard a problem is in a contest, usually without calculus. With the method of the section many of them become easier.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects. As you answer rated problems in algebra, that subject gets a rating of its own. Until then, use the descriptions in the table and the self-check on the Prerequisites page.

__If you already know calculus.__ You can skip most of the first sections of Chapters K1.1 and K1.5. Read Section K1.1.5 in any case. It is short, it is missing in most school courses, and the next chapters use it.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A question to start with, the chapter's plan, and a list headed "What you need" that names the earlier results the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements with their proofs, worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for each method, and reference cards.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it first, then read the solution and notice what signaled the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: choosing the method is the exercise. |
| Challenge Problem | Harder problems | Expect to spend real time on each, and to try more than one route. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter K1.7. Theorems and other numbered statements share one count ("Theorem 7.2"), and figures have their own ("Figure 7.1").

### Checking an answer

Four short checks find most mistakes with calculus.

- __Look at the ends.__ A point with derivative $0$ is only a candidate. The largest value can also be at an end of the interval, or may not exist at all.
- __Look at the sign.__ Is the derivative positive before the point and negative after it? Then it is a maximum, and not a minimum.
- __Put in a number.__ If you found a derivative, compare it with the slope between two close points.
- __Look at the size.__ An area, a probability or an average has to lie between simple bounds. Find them before you calculate.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. A hint is a question or a pointer, never a step of the solution. Open one only after a real attempt. Examples and Checkpoints never have hints.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type a fraction as 9/16, a root as 4+2sqrt(2), a cube root as cbrt(5), a multiple of $\pi$ as 7pi, the number e as e, a power as e^2, and a natural logarithm as ln(2). Any equivalent form is accepted. If the answer is a function, type it with the variable $x$, for example 3x^2+1. When a problem asks for several values, type them separated by commas, in any order. A multiple-choice problem from a contest takes its letter.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, but you do not need all of them for every later one.

- Chapter K1.1 is used everywhere.
- Chapters K1.2, K1.3 and K1.4 need only Chapter K1.1. You can read them in any order, except that Section K1.3.4 uses repeated roots.
- Chapter K1.5 needs Chapter K1.1, and a few results from Chapter K1.4.
- Chapter K1.6 needs Chapters K1.4 and K1.5, and Chapter K1.7 needs all three.
- Chapter K1.8 needs Chapter K1.5, and Chapter K1.9 needs Section K1.5.3 and the first section of Chapter K1.8.

If you have little time, read Chapters K1.1 to K1.4 and K1.6. They contain what helps most often on the AMC and the AIME.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`You need no calculus. You need the algebra of contests, and a little geometry and probability. The codes below name the chapters of the other books that teach these things: "A2.13" is Algebra II, Chapter 13.

### Algebra

- Polynomials: the factor theorem, division with remainder, and Vieta's formulas (A1.10 and A2.13). This is the most important item on the list.
- Expanding $(a+b)^n$ with the binomial theorem (C1.4).
- Quadratic equations, the discriminant, and completing the square (A1.5 and A2.6).
- Functions and their graphs, and inverse functions (A2.8).
- Powers with any exponent, and logarithms (A2.2 to A2.4).
- The inequality of arithmetic and geometric means, and the Cauchy–Schwarz inequality (A2.11 and A2.12).
- Partial fractions (A2.14), used in Chapters K1.3 and K1.9.
- Sine, cosine and tangent, their addition formulas, and angles in radians (A2.16 and A2.17).
- Complex numbers and roots of unity (A2.20), used in Chapter K1.3 and in a few problems of Chapter K1.9.
- Geometric series, also infinite ones (A1.9 and A3.7).

### Geometry, counting and probability

- Areas of triangles and circles, similar triangles, and the distance formula (G1).
- Volumes of boxes, cylinders, cones and spheres (G1.9), used in Chapters K1.6 and K1.8.
- Binomial coefficients (C1.4) and expected value (C1.7), used in Chapters K1.8 and K1.9.
- Probability as a ratio of areas (C1.6 and C2.9), used in Chapter K1.8.

### Self-check

Ten short problems on these facts, without any calculus. If you solve eight or more, start with Chapter K1.1. If one goes wrong, its solution names the chapter to review.

{{item:pre-binom}}

{{item:pre-factor}}

{{item:pre-vieta}}

{{item:pre-touch}}

{{item:pre-amgm}}

{{item:pre-log}}

{{item:pre-trig}}

{{item:pre-series}}

{{item:pre-expect}}

{{item:pre-geoprob}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

Most signs are the same as in the other books. These are new.

| Notation | Meaning |
|---|---|
| $P'$, $f'$ | The derivative of a polynomial $P$ or a function $f$. Read it as "P prime". |
| $f''$; $f^{(k)}$ | The second derivative; the derivative taken $k$ times |
| $h$ | A small change of $x$, as in $P(a+h)$ |
| $f(x)\to L$ as $x\to a$ | $f(x)$ gets as close to $L$ as we like when $x$ is close enough to $a$ |
| $\displaystyle\lim_{x\to a}f(x)$ | The number $L$ in the line above, the limit |
| $x\to\infty$ | $x$ grows without bound |
| $\approx$ | Approximately equal |
| $e$ | The number $2.71828\ldots$, the base for which $e^x$ is its own derivative |
| $\ln x$ | The natural logarithm, $\log_ex$ |
| $\arctan x$ | The angle between $-\frac\pi2$ and $\frac\pi2$ whose tangent is $x$ |
| $\lambda$ | A Lagrange multiplier |
| $f_x$, $f_y$ | The derivative of an expression with respect to one of its variables, with the others held fixed |
| $\displaystyle\int_a^bf(x)\,\mathrm{d}x$ | The area under the graph of $f$ from $a$ to $b$, with parts below the axis counted as negative |
| $\bigl[F(x)\bigr]_a^b$ | $F(b)-F(a)$ |
| $n!$ | $1\cdot2\cdots n$, with $0!=1$ |

Books on calculus also write $\frac{\mathrm{d}y}{\mathrm{d}x}$ for the derivative of $y$ with respect to $x$. This book uses the prime.

### Conventions

- __Angles__ are in radians in every formula with a derivative. A number with a degree sign is an angle in degrees.
- __Roots.__ The roots of a polynomial are its complex roots, counted with multiplicity, unless the text says "real roots" or "different roots". A sum over the roots counts a double root twice.
- __Rises__ and __falls__ are meant strictly: where a function rises, a larger $x$ gives a larger value. Other books say "increasing" and "decreasing".
- __Largest and smallest value__ mean a value that is really reached. If a function only gets close to a number, the text says so.
- __Random numbers__ between $0$ and $1$ are chosen uniformly: the chance to fall into an interval is its length. Several random numbers are independent.
- __Results are cited by name__ in the text. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __References to other volumes__ use their codes: "A2.13.2" is Algebra II, Chapter 13, Section 2, and "C2.9" is Combinatorics & Probability II, Chapter 9.
- __Answers__ are exact. {{go:front/how-to-use|How to Use This Book}} says how to type them.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/k1_front.py).
  items: {
    "pre-binom": { kind: "checkpoint",
      q: String.raw`Expand $(2+h)^5$ in powers of $h$. What number stands in front of $h$?`,
      answer: "80",
      solution: String.raw`By the binomial theorem (C1.4) the term is $\binom51\cdot2^4\cdot h=80h$.` },
    "pre-factor": { kind: "checkpoint",
      q: String.raw`The polynomial $x^3-6x^2+ax-6$ is divisible by $x-1$. What is its largest root?`,
      answer: "3",
      solution: String.raw`The value at $1$ is $0$ (A1.10), so $1-6+a-6=0$ and $a=11$. Then $x^3-6x^2+11x-6=(x-1)(x-2)(x-3)$, and the largest root is $3$.` },
    "pre-vieta": { kind: "checkpoint",
      q: String.raw`The roots of $x^3-4x^2+5x-3$ are $r$, $s$, $t$. Find $\dfrac1r+\dfrac1s+\dfrac1t$.`,
      answer: "5/3",
      solution: String.raw`The sum is $\frac{st+rt+rs}{rst}$. By Vieta's formulas (A2.13) the numerator is $5$ and the denominator is $3$.` },
    "pre-touch": { kind: "checkpoint",
      q: String.raw`For which positive $m$ does the line $y=mx-4$ have exactly one point in common with the parabola $y=x^2$?`,
      answer: "4",
      solution: String.raw`The equation $x^2-mx+4=0$ must have exactly one solution. So its discriminant $m^2-16$ is $0$ (A2.6), and $m=4$.` },
    "pre-amgm": { kind: "checkpoint",
      q: String.raw`Find the smallest value of $4x+\dfrac9x$ for $x>0$.`,
      answer: "12",
      solution: String.raw`By the inequality of arithmetic and geometric means (A2.11) the sum is at least $2\sqrt{4x\cdot\frac9x}=12$. It is $12$ when $4x=\frac9x$, for $x=\frac32$.` },
    "pre-log": { kind: "checkpoint",
      q: String.raw`If $2^x=3$ and $3^y=16$, find $xy$.`,
      answer: "4",
      solution: String.raw`$2^{xy}=(2^x)^y=3^y=16$, so $xy=4$. With logarithms (A2.3): $\log_23\cdot\log_316=\log_216$.` },
    "pre-trig": { kind: "checkpoint",
      q: String.raw`If $\sin\theta+\cos\theta=\dfrac65$, find $\sin2\theta$.`,
      answer: "11/25",
      solution: String.raw`Square: $1+2\sin\theta\cos\theta=\frac{36}{25}$. Since $\sin2\theta=2\sin\theta\cos\theta$ (A2.17), the value is $\frac{11}{25}$.` },
    "pre-series": { kind: "checkpoint",
      q: String.raw`Find the sum $6-2+\dfrac23-\dfrac29+\cdots$`,
      answer: "9/2",
      solution: String.raw`This is a geometric series (A3.7) with the first term $6$ and the ratio $-\frac13$. So the sum is $\frac6{1+\frac13}=\frac92$.` },
    "pre-expect": { kind: "checkpoint",
      q: String.raw`You roll a fair die. If the number is even, you win as many dollars as the number shows. Otherwise you win nothing. What is the expected number of dollars that you win?`,
      answer: "2",
      solution: String.raw`Each number has the probability $\frac16$ (C1.7). So the expected value is $\frac{2+4+6}6=2$.` },
    "pre-geoprob": { kind: "checkpoint",
      q: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. What is the probability that $x+y<\dfrac12$?`,
      answer: "1/8",
      solution: String.raw`The point $(x,y)$ is a random point of the unit square (C1.6). The condition describes a right triangle with legs $\frac12$, and its area is $\frac18$.` }
  },

  glossary: [
    { term: "Antiderivative", def: String.raw`A function $F$ with $F'=f$. Two antiderivatives of the same function differ by a constant.`, at: "K1.8:def-int", card: "area-under-curve" },
    { term: "Area function", def: String.raw`The area under a graph from a fixed start up to $x$, as a function of $x$. Its derivative is the height of the graph at $x$.`, at: "K1.8:thm-ftc", card: "area-under-curve" },
    { term: "Average of a function", def: String.raw`The area under the graph over an interval, divided by the length of the interval.`, at: "K1.8:def-average" },
    { term: "Candidate", def: String.raw`A point at which a largest or smallest value can occur: an end of the interval, a point with derivative $0$, or a point without a derivative.`, at: "K1.6:thm-candidates" },
    { term: "Center of a cubic", def: String.raw`The point of the graph of a cubic where the second derivative is $0$. The graph is symmetric about it.`, at: "K1.4:thm-cubic" },
    { term: "Chain rule", def: String.raw`The derivative of $f(g(x))$ is $f'(g(x))\cdot g'(x)$.`, at: "K1.5:thm-chain", card: "derivative-rules" },
    { term: "Chord", def: String.raw`The segment between two points of a graph. Its slope is close to the derivative when the points are close.`, at: "K1.1:def-chord" },
    { term: "Concave", def: String.raw`Bending downward: the second derivative is at most $0$, and every chord lies below the graph.`, at: "K1.7:def-convex", card: "jensens-inequality" },
    { term: "Condition", def: String.raw`An equation that the variables must satisfy while another expression is made as large or as small as possible.`, at: ["K1.6.4", "K1.6.5"] },
    { term: "Continuous", def: String.raw`A function whose graph has no gaps and no jumps. Small changes of $x$ then give small changes of the value.`, at: "K1.4:thm-ivt" },
    { term: "Convex", def: String.raw`Bending upward: the second derivative is at least $0$, and every chord lies above the graph.`, at: "K1.7:def-convex", card: "jensens-inequality" },
    { term: "Cross section", def: String.raw`The figure in which a plane cuts a solid. The areas of all parallel cross sections determine the volume.`, at: "K1.8:thm-slices" },
    { term: "Derivative", def: String.raw`For a polynomial, the number in front of $h$ when $P(a+h)$ is written in powers of $h$. For any function, the limit of the slopes of its chords.`, at: ["K1.1:def-der", "K1.5:def-derlim"], card: "derivative-rules" },
    { term: "Differentiate", def: String.raw`To take the derivative. Both sides of an equation between functions may be differentiated.`, at: "K1.1.2" },
    { term: "Discriminant", def: String.raw`For a polynomial, a number made from its coefficients that is $0$ exactly when there is a repeated root. Up to sign and leading coefficient it is the product of $P'(r)$ over the roots.`, at: "K1.3:def-disc" },
    { term: "Double root", def: String.raw`A root $r$ for which $(x-r)^2$ divides the polynomial but $(x-r)^3$ does not. The graph touches the axis there.`, at: "K1.2:thm-rep", card: "repeated-root-derivative" },
    { term: "e", def: String.raw`The number $2.71828\ldots$. It is the base for which the curve $y=e^x$ has the slope $1$ at $x=0$.`, at: "K1.5:def-e" },
    { term: "Envelope", def: String.raw`The edge of a family of curves, a curve that each of them touches.`, at: "K1.2:thm-env" },
    { term: "Error bound", def: String.raw`A number that the error of an estimate cannot exceed. For a tangent estimate it comes from the second derivative.`, at: "K1.7:thm-error" },
    { term: "Exponential function", def: String.raw`A function $a^x$ with a fixed base $a>0$. Its derivative is $a^x\ln a$.`, at: "K1.5:thm-exp" },
    { term: "Family of curves", def: String.raw`All curves given by one equation with a parameter, such as $y=tx-t^2$ for all real $t$.`, at: "K1.2.4" },
    { term: "Gauss–Lucas theorem", def: String.raw`The roots of $P'$ lie in the smallest convex polygon that contains all roots of $P$.`, at: "K1.3:thm-gl" },
    { term: "Generating function", def: String.raw`The polynomial or series in which the coefficient of $x^k$ is the probability of the value $k$. Its derivative at $1$ is the expected value.`, at: "K1.9:thm-pgf", card: "probability-generating-functions" },
    { term: "Increasing function", def: String.raw`A function for which a larger $x$ gives a larger value. This holds on an interval where the derivative is positive.`, at: "K1.4:thm-rise", card: "rise-and-fall-counting" },
    { term: "Integral", def: String.raw`The area under a graph between two vertical lines, with parts below the axis counted as negative. It is $F(b)-F(a)$ for an antiderivative $F$.`, at: "K1.8:def-int", card: "area-under-curve" },
    { term: "Integral bound", def: String.raw`A bound for a sum $f(1)+\dots+f(n)$ by two areas under the curve $y=f(x)$.`, at: "K1.8:thm-sumbound" },
    { term: "Intermediate value theorem", def: String.raw`A continuous function that has two values also has every value between them. In particular, a change of sign gives a root.`, at: "K1.4:thm-ivt", card: "intermediate-value-theorem" },
    { term: "Jensen's inequality", def: String.raw`For a convex function, the average of the values is at least the value at the average.`, at: "K1.7:thm-jensen", card: "jensens-inequality" },
    { term: "Lagrange multiplier", def: String.raw`The number $\lambda$ for which every derivative of $f$ equals $\lambda$ times the matching derivative of the condition $g$, at a largest or smallest value of $f$.`, at: "K1.6:thm-lagrange", card: "lagrange-multipliers" },
    { term: "Leibniz's series", def: String.raw`$1-\frac13+\frac15-\frac17+\cdots=\frac\pi4$, the series of $\arctan x$ at $x=1$.`, at: "K1.9:thm-lnseries" },
    { term: "Level point", def: String.raw`A point at which the derivative is $0$, so that the tangent is horizontal. It can be a turning point, but it need not be one.`, at: "K1.4.3" },
    { term: "Limit", def: String.raw`The number that the values of a function get as close to as we like when $x$ comes close enough to a given point, or grows without bound.`, at: "K1.5:def-limit" },
    { term: "Logarithmic derivative", def: String.raw`The quotient $\frac{P'}P$. For a polynomial it is the sum of $\frac1{x-r}$ over the roots.`, at: ["K1.3:thm-log", "K1.5.6"], card: "logarithmic-derivative" },
    { term: "Maximum", def: String.raw`The largest value of a function, if it is reached. A local maximum is larger than or equal to all values nearby.`, at: ["K1.4.3", "K1.6:thm-candidates"] },
    { term: "Mean value theorem", def: String.raw`Between $a$ and $b$ there is a point at which the derivative equals the slope of the chord from $a$ to $b$.`, at: "K1.4:thm-mvt" },
    { term: "Natural logarithm", def: String.raw`$\ln x$, the logarithm with the base $e$. Its derivative is $\frac1x$.`, at: ["K1.5:def-e", "K1.5:thm-exp"] },
    { term: "Pappus's theorem", def: String.raw`The volume of a solid made by turning a flat region about a line is the area of the region times the length of the way of its center of mass.`, at: "K1.8:thm-pappus" },
    { term: "Parabolic segment", def: String.raw`The region between a parabola and a chord. For $y=ax^2+bx+c$ its area is $\frac{|a|}6$ times the cube of the horizontal length of the chord.`, at: "K1.8:thm-segment", card: "area-under-curve" },
    { term: "Parameter", def: String.raw`A letter that is held fixed while $x$ varies, and is then varied itself.`, at: ["K1.2.4", "K1.4.4"] },
    { term: "Partial derivative", def: String.raw`The derivative of an expression with respect to one variable, while the other variables are held fixed.`, at: "K1.6.5" },
    { term: "Partial fractions", def: String.raw`A fraction written as a sum of terms $\frac{c}{x-r}$. For simple roots of the denominator $P$ the number $c$ is the numerator at $r$ divided by $P'(r)$.`, at: "K1.3:thm-pf", card: "partial-fractions" },
    { term: "Power rule", def: String.raw`The derivative of $x^n$ is $nx^{n-1}$. This holds for every real exponent when $x>0$.`, at: ["K1.1:thm-power", "K1.5:thm-fracpower"], card: "derivative-rules" },
    { term: "Product rule", def: String.raw`$(PQ)'=P'Q+PQ'$.`, at: "K1.1:thm-product", card: "derivative-rules" },
    { term: "Quotient rule", def: String.raw`$\left(\frac PQ\right)'=\frac{P'Q-PQ'}{Q^2}$.`, at: "K1.1:thm-quotient", card: "derivative-rules" },
    { term: "Repeated root", def: String.raw`A root $r$ for which $(x-r)^2$ divides the polynomial. Both $P(r)$ and $P'(r)$ are then $0$.`, at: "K1.2:thm-rep", card: "repeated-root-derivative" },
    { term: "Riemann sum", def: String.raw`A sum of areas of thin rectangles under a graph. When the rectangles get thinner, the sums approach the integral.`, at: "K1.8:thm-riemann" },
    { term: "Rolle's theorem", def: String.raw`Between two real roots of a function there is a point with derivative $0$.`, at: "K1.4:thm-rolle", card: "rise-and-fall-counting" },
    { term: "Second derivative", def: String.raw`The derivative of the derivative. It says how the slope changes, and so which way a graph bends.`, at: ["K1.1.6", "K1.4:thm-second"] },
    { term: "Simple root", def: String.raw`A root that is not repeated. There $P'(r)\ne0$.`, at: "K1.2.1" },
    { term: "Slope bound", def: String.raw`If $|f'|\le M$ on an interval, then two values of $f$ differ by at most $M$ times the distance of the points.`, at: "K1.7:thm-slope" },
    { term: "Tangent estimate", def: String.raw`The value $f(a)+f'(a)h$ on the tangent line, used in place of $f(a+h)$ for a small $h$.`, at: "K1.7:thm-error" },
    { term: "Tangent line", def: String.raw`The line through a point of a graph whose slope is the derivative there. For a polynomial, subtracting it leaves a double root.`, at: ["K1.1:def-tangent", "K1.1:thm-tangent"], card: "tangency-equation" },
    { term: "Tangent line trick", def: String.raw`Replacing each term of a sum by a linear bound that is exact at the expected equality point. The condition on the sum of the variables then finishes the proof.`, at: "K1.7:thm-trick", card: "tangent-line-trick" },
    { term: "Taylor coefficients", def: String.raw`The coefficients of a polynomial written in powers of $x-a$. The one of $(x-a)^k$ is the $k$th derivative at $a$ divided by $k!$.`, at: "K1.1:thm-taylor" },
    { term: "Turning point", def: String.raw`A point at which a function changes from rising to falling or from falling to rising. The derivative changes its sign there.`, at: "K1.4.3", card: "derivative-extremum" }
  ],

  index: [
    { term: "absolute value", find: String.raw`absolute value|\|x\|` },
    { term: "AM–GM inequality", find: String.raw`AM-GM` },
    { term: "antiderivative", at: ["K1.8.1"] },
    { term: "approximation", see: "tangent estimate" },
    { term: "arctangent", find: String.raw`\\arctan` },
    { term: "area between curves", at: ["K1.8.1"] },
    { term: "area under a curve", at: ["K1.8:thm-ftc", "K1.8:def-int"] },
    { term: "average of a function", at: ["K1.8:def-average"] },
    { term: "bending", see: "convex function" },
    { term: "binomial sums", at: ["K1.9:thm-binsums"] },
    { term: "binomial theorem", find: String.raw`binomial theorem` },
    { term: "candidates for an extreme value", at: ["K1.6:thm-candidates"] },
    { term: "Cauchy–Schwarz inequality", find: String.raw`Cauchy` },
    { term: "Cavalieri's principle", find: String.raw`Cavalieri` },
    { term: "center of a cubic", at: ["K1.4:thm-cubic"] },
    { term: "central binomial coefficients", at: ["K1.9:thm-central"] },
    { term: "chain rule", find: String.raw`chain rule` },
    { term: "change of sign", find: String.raw`changes? (its |from|of )?sign` },
    { term: "chord", find: String.raw`\bchords?\b` },
    { term: "comparing powers", at: ["K1.5:thm-abba"] },
    { term: "complex roots", find: String.raw`complex (roots?|numbers?)` },
    { term: "concave function", find: String.raw`\bconcave` },
    { term: "condition, extreme values with a", at: ["K1.6.4", "K1.6.5"] },
    { term: "continuous function", at: ["K1.4:thm-ivt", "K1.5:def-derlim", "K1.6:thm-candidates"] },
    { term: "convex function", find: String.raw`\bconvex` },
    { term: "cosine, derivative of", at: ["K1.5:thm-trig"] },
    { term: "counting real solutions", at: ["K1.4.4"] },
    { term: "cross sections", at: ["K1.8:thm-slices"] },
    { term: "cubic, shape of a", at: ["K1.4:thm-cubic"] },
    { term: "curves that touch", at: ["K1.2.3"] },
    { term: "decreasing function", see: "rising and falling" },
    { term: "derivative as a limit", at: ["K1.5:def-derlim"] },
    { term: "derivative at a root", at: ["K1.3:thm-proddiff"] },
    { term: "derivative of a polynomial", at: ["K1.1:def-der"] },
    { term: "derivative of a power", at: ["K1.1:cor-chainpower", "K1.5:thm-fracpower"] },
    { term: "dice", find: String.raw`\bdi(c)?e\b` },
    { term: "discriminant", find: String.raw`discriminant` },
    { term: "distance, smallest", find: String.raw`(shortest|smallest|least) distance|shortest (path|way)` },
    { term: "division by a square", at: ["K1.1:thm-rem2"] },
    { term: "double root", find: String.raw`double root` },
    { term: "e, the number", at: ["K1.5:def-e", "K1.9:thm-eseries"] },
    { term: "edge of a family", at: ["K1.2:thm-env"] },
    { term: "ellipse", find: String.raw`ellipse` },
    { term: "ends of an interval", at: ["K1.6.1"] },
    { term: "envelope", see: "edge of a family" },
    { term: "error of an estimate", at: ["K1.7:thm-error"] },
    { term: "estimates", at: ["K1.7.1", "K1.8.4"] },
    { term: "expected value", find: String.raw`expected (value|number)` },
    { term: "exponential function", at: ["K1.5:thm-exp"] },
    { term: "exponents, comparing", see: "comparing powers" },
    { term: "extreme values", at: ["K1.6"] },
    { term: "factorials, sums with", at: ["K1.9.3"] },
    { term: "first success, waiting for the", at: ["K1.9:ex-wait"] },
    { term: "floor of a long sum", at: ["K1.8:ex-floor"] },
    { term: "fractional exponents", at: ["K1.5:thm-fracpower"] },
    { term: "fractions, derivative of", at: ["K1.1:thm-quotient"] },
    { term: "fractions, extreme values of", at: ["K1.6:thm-uv"] },
    { term: "function of a function", see: "chain rule" },
    { term: "Gauss–Lucas theorem", at: ["K1.3:thm-gl"] },
    { term: "generating function", find: String.raw`generating function` },
    { term: "geometric probability", find: String.raw`random (number|point)s?` },
    { term: "geometric series, derivative of", at: ["K1.9:thm-finite"] },
    { term: "greatest common divisor of polynomials", at: ["K1.2:thm-gcd"] },
    { term: "harmonic sums", find: String.raw`\\frac1n|1\+\\t?frac12\+\\t?frac13` },
    { term: "hyperbola", find: String.raw`hyperbola|xy=k` },
    { term: "implicit condition", see: "condition, extreme values with a" },
    { term: "increasing function", see: "rising and falling" },
    { term: "inequalities, calculus or", at: ["K1.6.7"] },
    { term: "integral", at: ["K1.8:def-int"] },
    { term: "integral bound", at: ["K1.8:thm-sumbound"] },
    { term: "intermediate value theorem", find: String.raw`intermediate value` },
    { term: "inverse function", at: ["K1.5:thm-inverse"] },
    { term: "Jensen's inequality", find: String.raw`Jensen` },
    { term: "Lagrange multipliers", find: String.raw`Lagrange` },
    { term: "largest of several random numbers", at: ["K1.8:thm-max"] },
    { term: "Leibniz's series", at: ["K1.9:thm-lnseries"] },
    { term: "length, smallest", at: ["K1.6.6"] },
    { term: "limit", at: ["K1.5:def-limit", "K1.5:thm-limrules"] },
    { term: "limit of a sum", at: ["K1.8:thm-riemann"] },
    { term: "linear estimate", see: "tangent estimate" },
    { term: "logarithm, natural", at: ["K1.5:def-e", "K1.5:thm-exp"] },
    { term: "logarithmic derivative", at: ["K1.3:thm-log", "K1.5.6"] },
    { term: "maximum and minimum", at: ["K1.4.3", "K1.6.1"] },
    { term: "mean value theorem", find: String.raw`mean value theorem` },
    { term: "multiplicity", find: String.raw`multiplicit` },
    { term: "Newton's sums", at: ["K1.3"] },
    { term: "normal line", find: String.raw`\bnormal\b|perpendicular` },
    { term: "number of real roots", at: ["K1.4:cor-few", "K1.4.4"] },
    { term: "order of two powers", see: "comparing powers" },
    { term: "pairs of roots, sums over", at: ["K1.3:thm-sq"] },
    { term: "Pappus's theorem", at: ["K1.8:thm-pappus"] },
    { term: "parabola", find: String.raw`parabola` },
    { term: "parabolic segment", at: ["K1.8:thm-segment"] },
    { term: "partial derivative", at: ["K1.6.5"] },
    { term: "partial fractions", at: ["K1.3:thm-pf"] },
    { term: "pi, series for", see: "Leibniz's series" },
    { term: "power rule", find: String.raw`power rule` },
    { term: "powers of x − a", at: ["K1.1:thm-taylor"] },
    { term: "product of random numbers", at: ["K1.8:thm-product"] },
    { term: "product rule", find: String.raw`product rule` },
    { term: "quotient rule", find: String.raw`quotient rule` },
    { term: "reflection", find: String.raw`reflect` },
    { term: "remainder on division by a square", at: ["K1.1:thm-rem2"] },
    { term: "repeated factor", at: ["K1.2.5"] },
    { term: "repeated root", find: String.raw`repeated root` },
    { term: "Riemann sum", at: ["K1.8:thm-riemann"] },
    { term: "rising and falling", at: ["K1.4:thm-rise"] },
    { term: "Rolle's theorem", at: ["K1.4:thm-rolle"] },
    { term: "roots of the derivative", at: ["K1.3:thm-gl", "K1.4:thm-rolle"] },
    { term: "roots of unity", find: String.raw`roots? of unity` },
    { term: "second derivative", find: String.raw`second derivative` },
    { term: "series for e to the x", at: ["K1.9:thm-eseries"] },
    { term: "series for the logarithm", at: ["K1.9:thm-lnseries"] },
    { term: "sign of the derivative", at: ["K1.4:thm-rise"] },
    { term: "sine, derivative of", at: ["K1.5:thm-trig"] },
    { term: "slices, volume by", at: ["K1.8:thm-slices"] },
    { term: "slope bound", at: ["K1.7:thm-slope"] },
    { term: "small angles", find: String.raw`small (angles?|\$x\$)|\\sin x\\approx` },
    { term: "sphere", find: String.raw`\bspheres?\b|\bball\b` },
    { term: "square roots, derivative of", at: ["K1.5.2"] },
    { term: "sums as areas", at: ["K1.8.4"] },
    { term: "sums over the roots", at: ["K1.3:thm-log", "K1.3:thm-rsq", "K1.3:thm-sq"] },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetry", find: String.raw`symmetr` },
    { term: "tangent estimate", at: ["K1.7:thm-error"] },
    { term: "tangent function, derivative of", at: ["K1.5:thm-trig"] },
    { term: "tangent line", at: ["K1.1:def-tangent", "K1.1:thm-tangent", "K1.2.2"] },
    { term: "tangent line trick", at: ["K1.7:thm-trick"] },
    { term: "telescoping", find: String.raw`telescop` },
    { term: "triangle with largest area", find: String.raw`area of (a|the) triangle|largest area` },
    { term: "turning points", at: ["K1.4.3"] },
    { term: "Vieta's formulas", find: String.raw`Vieta` },
    { term: "volume", find: String.raw`\bvolumes?\b` },
    { term: "waiting time", see: "first success, waiting for the" },
    { term: "weighted binomial sums", see: "binomial sums" }
  ]
};
