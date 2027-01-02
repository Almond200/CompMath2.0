// Algebra I: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/AUTHORING-STANDARD.md §15.1). The back matter's other pages (the theorem
// and formula index, the references) and the index's links are generated from the chapters by
// js/textbooks.js; tools/curriculum/check-matter.cjs checks every location here, and
// tools/curriculum/verify/a1_front.py every self-check answer.
//
// Locations ("at"): "A1.5" a chapter, "A1.5.3" a section, "A1.5:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["algebra-1"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Algebra I is the first volume of the algebra course. It begins with calculations such as $99\cdot101$ and ends with polynomials. On the way it builds the tools that every contest expects: exact calculation, equations, rates, roots, functions, inequalities and sequences. No earlier algebra is assumed.

The first problems are at the level of the AMC 8. The last ones are full AMC 10 and AMC 12 problems, with a few from the AIME.

### Algebra is a language

With a letter we can speak about a number that we do not know, or about all numbers at once. This is useful only if three things go well, and every chapter practices them.

- __Translate.__ A sentence becomes an equation. Say first what each letter means, with its unit.
- __Change the form, and know what you may do.__ Each step must keep the solutions, or you must say what it adds and test the results. Dividing by $x$, squaring and multiplying by a denominator are the usual places where something goes wrong.
- __Look before you calculate.__ Contest problems rarely ask for everything. If only $x+y$ is asked, you often do not need $x$ and $y$.

The third habit saves the most time. Many Examples show two ways: one that always works, and a shorter one that somebody found by looking at the question first.

### The idea of the book

- __Expressions and equations__ (Chapters A1.1 and A1.2): calculate with letters, and turn stories into equations.
- __Quantities__ (Chapter A1.3): ratios, rates, mixtures and percents.
- __Roots and quadratic equations__ (Chapters A1.4 and A1.5): exact numbers, and the first equations with two solutions.
- __Functions__ (Chapters A1.6 and A1.7): graphs, and fractions with the unknown in the denominator.
- __Comparing__ (Chapter A1.8): inequalities, distances and largest values.
- __Patterns__ (Chapter A1.9): sequences and their sums.
- __Polynomials__ (Chapter A1.10): the general form behind much of the book. Its fourth section compares the methods of all chapters.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of them come from past contests: the AMC 8, AMC 10 and AMC 12 with their predecessor the AHSME, the Canadian Pascal, Cayley and Fermat contests, HMMT and many other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Algebra I Review}} mixes problems that need two or more chapters at once.

You need only arithmetic, listed under {{go:front/prerequisites|Prerequisites}} with a short self-check. The next volume, Algebra II, starts where this one ends.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in algebra, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 850 | __Too early.__ Most Practice Problems would be out of reach. Practice arithmetic with the self-check on the Prerequisites page first; Chapter A1.1 is the place to start as soon as it goes well. |
| 850 to 1200 | __A stretch.__ You are quick with fractions and percents, but letters in an equation are still new. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1200 to 1650 | __The best fit.__ You solve the first half of an AMC 8, and the algebra on an AMC 10 is hit or miss. Read everything, and work most of the problems. |
| 1650 to 1900 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 1900 | __Probably too easy.__ You factor, complete the square and handle word problems without stopping to think. Go to Algebra II. |

Half of the contest problems in this book are rated between 1300 and 1800; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in algebra, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Geometry I, Number Theory I or Combinatorics & Probability I.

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

Items are numbered through the chapter by kind: "Example 5.4" is the fourth Example of Chapter A1.5. Theorems have their own count ("Theorem 5.2"), and so have figures ("Figure 6.3").

### Test your result

An equation has a great advantage over most other problems: you can test the answer. Put it into the original statement, not into a later line of your calculation. For an expression, try a small number. If you believe that two forms are equal, $x=2$ usually shows a mistake at once. The test takes ten seconds, and it is the best habit that you can bring to a contest.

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

Type an answer in the box and press Check, or Enter. Answers are exact: type $2\sqrt3$ as 2sqrt(3), $\frac{3}{4}$ as 3/4, and $\frac{1+\sqrt5}2$ as (1+sqrt(5))/2. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. Several answers are separated by commas in any order. A multiple-choice problem from a contest takes its letter. A proof problem has a box for your argument instead, and its solution can be opened once something is written.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

Read the chapters in order the first time. If you know some of the material already, these are the main dependencies.

- Chapters A1.1 and A1.2 are the base. Everything later uses them.
- Chapter A1.3 (rates and percents) needs only these two. If you like, read its last sections later.
- Chapter A1.5 (quadratic equations) uses the roots of Chapter A1.4.
- Chapters A1.6 to A1.8 use quadratic equations all the time.
- Chapter A1.9 (sequences) uses mostly Chapters A1.1 to A1.5. From Chapters A1.7 and A1.8 it needs only forbidden numbers and the rules for inequalities.
- Chapter A1.10 uses all the others.

Every section of this book is part of the course. In the later volumes, a section marked (Optional) can be skipped: nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes no algebra. It does assume that arithmetic is no trouble. Each chapter's Introduction lists what that chapter needs, and this page collects the list.

### Arithmetic

- Adding, multiplying and dividing whole numbers, decimals and fractions. For example, $\frac23+\frac14=\frac{11}{12}$.
- Negative numbers: $-3-5=-8$ and $(-3)\cdot(-5)=15$.
- Percents and simple ratios. $15\%$ of $60$ is $9$.
- The average of some numbers is their sum divided by how many there are.
- Divisors, multiples, prime numbers and remainders. $29$ leaves the remainder $5$ on division by $8$.

Chapter A1.1 begins with a section on fast and exact calculation, so rusty arithmetic will come back.

### Geometry

- The area and the perimeter of a rectangle, used from Chapter A1.1 on.
- Points with two coordinates, and lines with their slope, used from Chapter A1.6 on. Section A1.6.2 repeats what is needed, and G1.8 has more practice.
- The area of a triangle and the Pythagorean theorem. Few problems need them. Geometry I teaches both (G1.5 and G1.4), and the two books can be read side by side.

### Self-check

Ten short problems without any algebra. Work without a calculator. If two or more go wrong, practice those skills before you go far into Chapter A1.1. The solutions show each step.

{{item:pre-order}}

{{item:pre-fraction}}

{{item:pre-divide}}

{{item:pre-negative}}

{{item:pre-percent}}

{{item:pre-ratio}}

{{item:pre-average}}

{{item:pre-divisors}}

{{item:pre-rectangle}}

{{item:pre-speed}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $ab$, $a\cdot b$ | The product of $a$ and $b$. In $5x$ the number $5$ is the coefficient. |
| $\frac ab$, $a\div b$ | The quotient, only for $b\ne0$ |
| $a\ne b$, $a<b$, $a\le b$ | Not equal; less than; less than or equal to |
| $a\approx b$ | About equal |
| $\pm$ | Two cases, one with plus and one with minus |
| $a^n$, $a^{-n}$ | A power, and its reciprocal $\frac1{a^n}$ |
| $\sqrt a$, $\sqrt[n]a$ | The square root, which is never negative; the $n$th root |
| $\lvert a\rvert$ | The absolute value: the distance from $a$ to $0$ |
| $f(x)$ | The output of the function $f$ for the input $x$ |
| $D$ | In a quadratic equation, the discriminant $b^2-4ac$ |
| $i$ | The number with $i^2=-1$ |
| $a_n$, $S_n$ | The $n$th term of a sequence; the sum of the first $n$ terms |
| $\sum$ | A sum of terms that are built by one rule |
| $n!$ | The product $1\cdot2\cdot3\cdots n$ |

### Conventions

- __Numbers__ are real unless the text says otherwise. Complex numbers appear in Section A1.5.7 and in Chapter A1.10.
- __Exact answers.__ $\sqrt2$ and $\frac13$ stay as they are. A decimal is given only when a problem asks for it.
- __Forbidden numbers.__ An expression is used only for values that give a result. No denominator may be $0$, and no square root is taken of a negative number.
- __Whole numbers.__ The positive integers are $1,2,3,\dots$ If $0$ is allowed, the text says "nonnegative".
- __Digits.__ A number with the digits $a$ and $b$ is written $10a+b$, because $ab$ means a product.
- __Choices.__ A solution of a multiple-choice problem ends with the letter of the choice.
- __Roots.__ A double root is one solution. Where it is counted twice, for example in the theorems about the sum and the product of the roots, the text says so.
- __The box__ $\square$ marks the end of a proof.` }
  ],

  items: {
    "pre-order": { kind: "checkpoint",
      q: String.raw`Calculate $30-4\cdot5+12\div3$.`,
      answer: "14",
      solution: String.raw`Products and quotients come first: $30-20+4$. Then go from left to right: $10+4=14$. (Whoever calculates $20+4$ first gets $6$, which is wrong.)` },
    "pre-fraction": { kind: "checkpoint",
      q: String.raw`Calculate $\frac56-\frac38$.`,
      answer: "11/24",
      solution: String.raw`The common denominator is $24$: $\frac{20}{24}-\frac9{24}=\frac{11}{24}$.` },
    "pre-divide": { kind: "checkpoint",
      q: String.raw`How many pieces of length $\frac34$ meter can be cut from a ribbon of $12$ meters?`,
      answer: "16",
      solution: String.raw`$12\div\frac34=12\cdot\frac43=16$. Test: $16\cdot\frac34=12$.` },
    "pre-negative": { kind: "checkpoint",
      q: String.raw`Calculate $(-4)\cdot3-(-7)\cdot2$.`,
      answer: "2",
      solution: String.raw`$-12-(-14)=-12+14=2$.` },
    "pre-percent": { kind: "checkpoint",
      q: String.raw`A jacket costs $80$ dollars. The price goes down by $15\%$. Find the new price in dollars.`,
      answer: "68",
      solution: String.raw`$15\%$ of $80$ is $12$, because $10\%$ is $8$ and $5\%$ is $4$. The new price is $80-12=68$ dollars.` },
    "pre-ratio": { kind: "checkpoint",
      q: String.raw`Red and blue paint are mixed in the ratio $3:5$. There are $40$ liters of the mixture. How many liters of red paint are in it?`,
      answer: "15",
      solution: String.raw`The mixture has $3+5=8$ equal parts of $5$ liters each. Three of them are red: $15$ liters.` },
    "pre-average": { kind: "checkpoint",
      q: String.raw`The average of four numbers is $9$. Three of them are $5$, $8$ and $10$. Find the fourth number.`,
      answer: "13",
      solution: String.raw`The sum of all four is $4\cdot9=36$. The three known numbers have the sum $23$. So the fourth is $13$.` },
    "pre-divisors": { kind: "checkpoint",
      q: String.raw`How many positive divisors does $36$ have?`,
      answer: "9",
      solution: String.raw`List them in pairs: $1\cdot36$, $2\cdot18$, $3\cdot12$, $4\cdot9$, $6\cdot6$. These are the divisors $1,2,3,4,6,9,12,18,36$, nine numbers.` },
    "pre-rectangle": { kind: "checkpoint",
      q: String.raw`A rectangle has the area $54$, and one side is $6$. Find its perimeter.`,
      answer: "30",
      solution: String.raw`The other side is $54\div6=9$. The perimeter is $2\cdot(6+9)=30$.` },
    "pre-speed": { kind: "checkpoint",
      q: String.raw`A car travels $45$ kilometers in $30$ minutes. How many kilometers does it travel in $50$ minutes at the same speed?`,
      answer: "75",
      solution: String.raw`In $10$ minutes it travels $15$ kilometers. So in $50$ minutes it travels $5\cdot15=75$ kilometers.` }
  },

  glossary: [
    { term: "Absolute error, relative error", def: String.raw`The absolute error is the distance between an estimate and the true value. The relative error is this distance divided by the true value.`, at: "A1.3.4" },
    { term: "Absolute value", def: String.raw`The distance of a number from $0$ on the number line, written $|a|$. It equals $a$ for $a\ge0$ and $-a$ for $a<0$.`, at: ["A1.4.2", "A1.8.3"] },
    { term: "Arithmetic sequence", def: String.raw`A sequence in which the difference between neighboring terms is always the same. This number is the common difference.`, at: "A1.9.1" },
    { term: "Asymptote", def: String.raw`A line that a graph approaches as closely as we like, far away or near a forbidden number.`, at: "A1.7.4" },
    { term: "Average rate of change", def: String.raw`The change of the output divided by the change of the input. It is the slope of the line through two points of the graph.`, at: "A1.6.6" },
    { term: "Average speed", def: String.raw`The whole distance divided by the whole time. In general it is not the average of the speeds.`, at: ["A1.3.2", "A1.3.6"] },
    { term: "Axis of a parabola", def: String.raw`The vertical line through the vertex. The parabola is symmetric to it.`, at: "A1.6.2" },
    { term: "Base and exponent", def: String.raw`In the power $a^n$ the number $a$ is the base and $n$ is the exponent.`, at: "A1.4.1" },
    { term: "Bound", def: String.raw`A number that an expression cannot pass. It is the largest or smallest value only if the expression really reaches it.`, at: "A1.8.4" },
    { term: "Breakpoint", def: String.raw`A number at which the expression between the bars of an absolute value changes its sign. The graph has a corner there.`, at: "A1.8.5" },
    { term: "Coefficient", def: String.raw`The number in front of a power or a product of letters, such as $5$ in $5x^2$.`, at: ["A1.1.2", "A1.10.1"] },
    { term: "Completing the square", def: String.raw`Writing $ax^2+bx+c$ in the form $a(x-h)^2+k$. It shows the solutions, and the least or greatest value.`, at: "A1.5.2" },
    { term: "Complex number", def: String.raw`A number $p+qi$ with real $p$ and $q$, where $i^2=-1$.`, at: "A1.5.7" },
    { term: "Conjugates", def: String.raw`Two expressions that differ only in the sign before the root, such as $3+\sqrt5$ and $3-\sqrt5$. For complex numbers, $p+qi$ and $p-qi$.`, at: ["A1.4.3", "A1.5.7"], card: "rationalizing" },
    { term: "Constant of proportionality", def: String.raw`The fixed number $k$ in a rule such as $y=kx$ or $y=\frac kx$.`, at: "A1.3.1" },
    { term: "Constant term", def: String.raw`The term of a polynomial without $x$. It is the value at $x=0$.`, at: "A1.10.1" },
    { term: "Continuous", def: String.raw`Without a jump or a hole. The graph of such a function is one unbroken curve.`, at: "A1.7.4" },
    { term: "Cube root", def: String.raw`The number whose cube is the given number. A negative number has a cube root, too: $\sqrt[3]{-8}=-2$.`, at: "A1.4.2" },
    { term: "Degree", def: String.raw`The largest exponent of $x$ in a polynomial, among the terms whose coefficient is not $0$.`, at: "A1.10.1" },
    { term: "Denesting", def: String.raw`Writing a root of a root expression without the root inside, as in $\sqrt{3+2\sqrt2}=1+\sqrt2$.`, at: "A1.4.3" },
    { term: "Differences of a sequence", def: String.raw`The numbers $a_{n+1}-a_n$. For the values of a polynomial of degree $n$, the $n$th differences are constant.`, at: ["A1.9.3", "A1.10.1"], card: "finite-differences" },
    { term: "Directly proportional", def: String.raw`Two quantities with a constant quotient: $y=kx$. If one is doubled, so is the other.`, at: "A1.3.1" },
    { term: "Discriminant", def: String.raw`The number $D=b^2-4ac$ of a quadratic equation $ax^2+bx+c=0$. Its sign decides whether there are two, one or no real solutions.`, at: "A1.5.3" },
    { term: "Distributive law", def: String.raw`The rule $a(b+c)=ab+ac$. Read from left to right it expands, and from right to left it takes out a common factor.`, at: "A1.1.3" },
    { term: "Domain", def: String.raw`The set of allowed inputs of an expression or a function.`, at: ["A1.1.5", "A1.6.4"] },
    { term: "Double root", def: String.raw`A root $a$ for which even $(x-a)^2$ is a factor. The graph touches the axis there.`, at: ["A1.5.3", "A1.10.2"] },
    { term: "Elimination", def: String.raw`Adding or subtracting multiples of two equations so that one unknown disappears.`, at: "A1.2.3", card: "linear-elimination" },
    { term: "Equation", def: String.raw`A statement that two expressions are equal. To solve it means to find all its solutions.`, at: "A1.2.1" },
    { term: "Equivalent equations", def: String.raw`Equations with the same solutions.`, at: "A1.2.1" },
    { term: "Even and odd functions", def: String.raw`For an even function, $f(-x)=f(x)$, and the graph is symmetric to the $y$-axis. For an odd function, $f(-x)=-f(x)$, and it is symmetric to the origin.`, at: "A1.6.3" },
    { term: "Expand", def: String.raw`To write a product as a sum.`, at: "A1.1.3" },
    { term: "Expression", def: String.raw`Numbers and letters connected by operations, without an equals sign.`, at: "A1.1.2" },
    { term: "Extraneous solution", def: String.raw`A number that solves a later form of an equation, but not the original one. Squaring or multiplying by a denominator can create it.`, at: "A1.7.3" },
    { term: "Factor", def: String.raw`One part of a product. To factor a sum means to write it as a product.`, at: ["A1.1.2", "A1.1.4"] },
    { term: "Feasible", def: String.raw`Possible under all conditions of the problem, for example positive, whole or not too large.`, at: "A1.2.5" },
    { term: "Fixed number, fixed point", def: String.raw`An input that a rule does not change: $f(x)=x$.`, at: ["A1.6.6", "A1.9.4"] },
    { term: "Frame of reference", def: String.raw`The point from which we describe a motion. If we travel with the water or with one of the two bodies, the other speeds change by a constant.`, at: "A1.3.6", card: "relative-motion" },
    { term: "Function", def: String.raw`A rule that gives exactly one output for each allowed input.`, at: "A1.6.1" },
    { term: "Fundamental theorem of algebra", def: String.raw`Every polynomial of degree $n\ge1$ is a product of a number and $n$ factors $x-r$ with complex $r$.`, at: "A1.10.2" },
    { term: "Geometric sequence", def: String.raw`A sequence in which each term is the one before times a fixed number, the common ratio.`, at: "A1.9.2" },
    { term: "Graph", def: String.raw`The set of all points $(x,f(x))$ of a function $f$.`, at: "A1.6.2" },
    { term: "Half-plane", def: String.raw`All points on one side of a line. It is the picture of a linear inequality in $x$ and $y$.`, at: "A1.8.6" },
    { term: "Hole", def: String.raw`A single missing point of a graph. It appears where a factor of the denominator cancels.`, at: "A1.7.4" },
    { term: "Hyperbola", def: String.raw`The graph of $\frac ax$ or a moved copy of it. It has two branches and two asymptotes.`, at: "A1.7.4" },
    { term: "Identity", def: String.raw`An equation that is true for all allowed values of its letters.`, at: ["A1.1.3", "A1.10.1"], card: "comparing-coefficients" },
    { term: "Inversely proportional", def: String.raw`Two quantities with a constant product: $xy=k$. If one is doubled, the other is halved.`, at: "A1.3.1" },
    { term: "Leading coefficient", def: String.raw`The coefficient of the highest power in a polynomial.`, at: "A1.10.1" },
    { term: "Least common denominator", def: String.raw`The simplest expression that all denominators divide.`, at: "A1.7.1" },
    { term: "Like terms", def: String.raw`Terms with the same letters and the same exponents. Only they can be collected into one term.`, at: "A1.1.2" },
    { term: "Limit", def: String.raw`The value that a function or a sum approaches as closely as we like, whether it is reached or not.`, at: ["A1.7.4", "A1.9.5"] },
    { term: "Linear combination", def: String.raw`A sum of multiples of given equations or expressions. If the target is one, we find its value without solving.`, at: "A1.2:thm-comb", card: "linear-elimination" },
    { term: "Linear equation", def: String.raw`An equation that can be written as $ax=b$. The unknown has no exponent and is not in a denominator.`, at: "A1.2.1" },
    { term: "Linear function", def: String.raw`A function $f(x)=mx+b$. Its graph is a line.`, at: "A1.6.2" },
    { term: "Monic", def: String.raw`Having the leading coefficient $1$.`, at: "A1.10.1" },
    { term: "Parabola", def: String.raw`The graph of a quadratic function $ax^2+bx+c$ with $a\ne0$.`, at: "A1.6.2", card: "vertex-form" },
    { term: "Parameter", def: String.raw`A letter that stands for a fixed but unknown number in an equation. We ask for which values the equation has a given property.`, at: ["A1.5.3", "A1.7.3"] },
    { term: "Partial fractions", def: String.raw`Writing a fraction as a sum of fractions with simpler denominators.`, at: ["A1.7.1", "A1.9.3"], card: "partial-fractions" },
    { term: "Percentage points", def: String.raw`The difference of two percents. A rise from $20\%$ to $25\%$ is $5$ percentage points, but it is an increase by $25\%$.`, at: "A1.3.5" },
    { term: "Polynomial", def: String.raw`A sum of terms $a_kx^k$, where the exponents are nonnegative integers.`, at: "A1.10.1" },
    { term: "Power", def: String.raw`A product of equal factors, $a^n$, and its extension to zero, negative and fractional exponents.`, at: ["A1.4.1", "A1.4.2"], card: "exponent-laws" },
    { term: "Quadratic equation", def: String.raw`An equation $ax^2+bx+c=0$ with $a\ne0$.`, at: "A1.5.1" },
    { term: "Quotient and remainder", def: String.raw`The polynomials $Q$ and $R$ in $P=DQ+R$, where $R$ is $0$ or has a smaller degree than $D$.`, at: ["A1.10.2", "A1.10.5"], card: "polynomial-division" },
    { term: "Range", def: String.raw`The set of all outputs of a function.`, at: "A1.6.4" },
    { term: "Rate", def: String.raw`An amount per unit, such as kilometers per hour or pages per day.`, at: "A1.3.2" },
    { term: "Ratio", def: String.raw`A comparison of two quantities by division. The ratio $2:3$ says that the quantities are $2k$ and $3k$.`, at: "A1.3.1" },
    { term: "Rationalizing", def: String.raw`Changing a fraction so that its denominator has no root.`, at: "A1.4.3", card: "rationalizing" },
    { term: "Reciprocal", def: String.raw`The number $\frac1x$ for $x\ne0$. The product of a number and its reciprocal is $1$.`, at: "A1.7.2", card: "reciprocal-power-sums" },
    { term: "Recursion", def: String.raw`A rule that calculates each term of a sequence from the ones before.`, at: "A1.9.4", card: "first-order-recurrence" },
    { term: "Relative speed", def: String.raw`The speed at which the distance between two moving things changes.`, at: "A1.3.2" },
    { term: "Root of an equation", def: String.raw`Another word for a solution. For a function or a polynomial, a number with the value $0$, also called a zero.`, at: ["A1.5.1", "A1.10.2"], card: "factor-remainder-theorem" },
    { term: "Sequence", def: String.raw`Numbers in a fixed order, one for each position. The position is the index.`, at: "A1.9.1" },
    { term: "Slope", def: String.raw`The number $m$ in $y=mx+b$. When $x$ grows by $1$, then $y$ changes by $m$.`, at: "A1.6.2" },
    { term: "Square root", def: String.raw`For $a\ge0$, the number $\sqrt a\ge0$ whose square is $a$.`, at: "A1.4.2" },
    { term: "State", def: String.raw`Everything that decides how a sequence goes on. When a state comes back, the sequence repeats from there.`, at: "A1.9.4", card: "periodic-sequences" },
    { term: "Substitution", def: String.raw`Replacing an expression by another one of the same value, or by a new letter. At the end, go back to the old letter.`, at: ["A1.2.3", "A1.7.2", "A1.10.3"] },
    { term: "Symmetric expression", def: String.raw`An expression that does not change when its letters are exchanged, such as $x^2+xy+y^2$.`, at: "A1.10.3" },
    { term: "Synthetic division", def: String.raw`A short form of the division by $x-a$ that writes only the coefficients.`, at: "A1.10.5", card: "polynomial-division" },
    { term: "System of equations", def: String.raw`Two or more equations that must be true at the same time.`, at: "A1.2.3" },
    { term: "Telescoping", def: String.raw`A sum in which neighboring terms cancel, so that only the first and the last parts are left. Products can telescope, too.`, at: ["A1.4.3", "A1.7.1", "A1.9.3"], card: "telescoping" },
    { term: "Term", def: String.raw`One part of a sum, or one member of a sequence.`, at: ["A1.1.2", "A1.9.1"] },
    { term: "Triangular numbers", def: String.raw`The sums $1,\,1+2,\,1+2+3,\dots$, which are $\frac{n(n+1)}2$.`, at: "A1.9.1" },
    { term: "Varies jointly", def: String.raw`Proportional to the product of two or more quantities: $z=kxy$.`, at: "A1.3.1" },
    { term: "Vertex of a parabola", def: String.raw`Its lowest or highest point. For $a(x-h)^2+k$ it is $(h,k)$.`, at: "A1.6.2", card: "vertex-form" },
    { term: "Vieta's formulas", def: String.raw`The roots of $ax^2+bx+c=0$ have the sum $-\frac ba$ and the product $\frac ca$. There are similar formulas for higher degrees.`, at: ["A1.5.4", "A1.10.2"] },
    { term: "Weighted average", def: String.raw`An average in which some values count more than others, as in a mixture of unequal amounts.`, at: "A1.3.3" },
    { term: "Zero of a function", def: String.raw`An input with the output $0$. The graph meets the $x$-axis there.`, at: ["A1.6.2", "A1.10.2"] }
  ],

  index: [
    { term: "absolute error", find: String.raw`absolute error` },
    { term: "absolute value", find: String.raw`absolute values?` },
    { term: "absolute value, equations with", at: ["A1.6.5", "A1.8.3", "A1.10.4"] },
    { term: "absolute value, sums of", at: ["A1.8.5"] },
    { term: "acid", see: "mixtures" },
    { term: "adding equations", at: ["A1.2:thm-pair"] },
    { term: "age problems", at: ["A1.2.2", "A1.2.4"] },
    { term: "area and perimeter equations", find: String.raw`\barea\b|perimeter` },
    { term: "arithmetic sequence", at: ["A1.9.1"] },
    { term: "asymptote", find: String.raw`asymptotes?` },
    { term: "average", at: ["A1.3.3", "A1.3.6", "A1.9.1"] },
    { term: "average of two speeds", at: ["A1.3:thm-avg"] },
    { term: "average rate of change", find: String.raw`average rate of change` },
    { term: "average speed", at: ["A1.3.2", "A1.3.6", "A1.6.6"] },
    { term: "axis of symmetry", at: ["A1.6.2", "A1.6.3"] },
    { term: "backward, working", at: ["A1.2.2", "A1.3.5"] },
    { term: "base of a power", at: ["A1.4.1"] },
    { term: "block, hidden", at: ["A1.10.3"] },
    { term: "blocks of terms", at: ["A1.9.2"] },
    { term: "bound", at: ["A1.2.5", "A1.8.4", "A1.8.6"] },
    { term: "breakpoint", find: String.raw`breakpoints?` },
    { term: "canceling in fractions", at: ["A1.1.5", "A1.7.1", "A1.7.4"] },
    { term: "clearing denominators", find: String.raw`thm-clear|clear the denominators` },
    { term: "clock hands", find: String.raw`hour hand|minute hand|hands of a clock` },
    { term: "coefficient", at: ["A1.1.2", "A1.10.1"] },
    { term: "coins", find: String.raw`\bcoins?\b|dimes?|quarters|nickels?` },
    { term: "common denominator", find: String.raw`common denominator` },
    { term: "common difference", see: "arithmetic sequence" },
    { term: "common factor", find: String.raw`common factors?` },
    { term: "common points of graphs", at: ["A1.5.3", "A1.6.4", "A1.7.4", "A1.10.4"] },
    { term: "common ratio", see: "geometric sequence" },
    { term: "common root of two equations", at: ["A1.5.1"] },
    { term: "comparing coefficients", at: ["A1.4.3", "A1.10.1"] },
    { term: "comparing powers", find: String.raw`thm-cmp` },
    { term: "completing the square", at: ["A1.5.2", "A1.6.2", "A1.8.4"] },
    { term: "complex numbers", at: ["A1.5.7", "A1.10.2"] },
    { term: "composition of functions", at: ["A1.6.1"] },
    { term: "compound growth", at: ["A1.3.5"] },
    { term: "conjugates", find: String.raw`conjugates?` },
    { term: "constant of proportionality", at: ["A1.3:thm-var"] },
    { term: "constant term", find: String.raw`constant term` },
    { term: "consecutive integers", find: String.raw`consecutive` },
    { term: "continuous function", find: String.raw`continuous` },
    { term: "corners of a region", at: ["A1.8:thm-vert"] },
    { term: "counting pairs of coefficients", at: ["A1.5.3"] },
    { term: "cube of a sum", find: String.raw`thm-cube` },
    { term: "cube root", find: String.raw`cube roots?|\\sqrt\[3\]` },
    { term: "cubic equation", at: ["A1.10.2", "A1.10.4"] },
    { term: "cubic from its data", at: ["A1.10.5"] },
    { term: "current in a river", find: String.raw`\bcurrent\b.{0,60}(speed|river|boat)|thm-cur|upstream|downstream` },
    { term: "degree of a polynomial", find: String.raw`\bdegree\b` },
    { term: "denesting roots", find: String.raw`thm-den` },
    { term: "denominators, two-term", at: ["A1.4.3"] },
    { term: "difference of squares", at: ["A1.1.3", "A1.1.4", "A1.4.3"] },
    { term: "difference of the roots", find: String.raw`thm-diff` },
    { term: "difference of two large squares", at: ["A1.1.3"] },
    { term: "differences of a sequence", at: ["A1.9.3", "A1.10.1"] },
    { term: "digits", at: ["A1.1.2", "A1.2.4", "A1.2.5"] },
    { term: "dilution", find: String.raw`dilut` },
    { term: "direct variation", see: "proportional quantities" },
    { term: "discount", find: String.raw`discounts?` },
    { term: "discriminant", find: String.raw`discriminants?` },
    { term: "distance on the number line", at: ["A1.8.3", "A1.8.5"] },
    { term: "distance, sum of two", at: ["A1.8:thm-two"] },
    { term: "distributive law", find: String.raw`distributive` },
    { term: "dividing by a root or an unknown", at: ["A1.4.5", "A1.5.1"] },
    { term: "division of polynomials", at: ["A1.10.2", "A1.10.5"] },
    { term: "domain", at: ["A1.1.5", "A1.6.4"] },
    { term: "double root", find: String.raw`double roots?` },
    { term: "elimination", at: ["A1.2.3", "A1.2.6"] },
    { term: "endpoint, included or not", at: ["A1.8.2", "A1.8.5"] },
    { term: "equal heights on a parabola", at: ["A1.6.2"] },
    { term: "equal ratios", at: ["A1.3:thm-eqr"] },
    { term: "equations in whole numbers", at: ["A1.2.5", "A1.5.5"] },
    { term: "equivalent equations", find: String.raw`equivalent` },
    { term: "error, direction of an", at: ["A1.3.4"] },
    { term: "estimating", at: ["A1.3.4", "A1.4.4"] },
    { term: "evaporation", find: String.raw`evaporat` },
    { term: "even function", see: "symmetric graph" },
    { term: "expanding", at: ["A1.1.3"] },
    { term: "exponent laws", find: String.raw`thm-int|exponent laws|laws? of exponents` },
    { term: "exponent, unknown in the", at: ["A1.4.5"] },
    { term: "extraneous solution", at: ["A1.4.5", "A1.7.3"] },
    { term: "factor, missing", at: ["A1.10.5"] },
    { term: "factor theorem", at: ["A1.10.2"] },
    { term: "factoring", at: ["A1.1.4", "A1.5.1", "A1.9.2", "A1.10.2"] },
    { term: "false solution", see: "extraneous solution" },
    { term: "feasible solution", find: String.raw`feasible` },
    { term: "fees and discounts", at: ["A1.3.5"] },
    { term: "fixed point", find: String.raw`fixed (point|number)s?` },
    { term: "forbidden numbers", find: String.raw`forbidden` },
    { term: "fourth roots", at: ["A1.4.4"] },
    { term: "fraction inside a fraction", at: ["A1.7.2"] },
    { term: "fractional exponents", find: String.raw`thm-rat|fractions? as exponents?|rational exponents?` },
    { term: "function", at: ["A1.6.1"] },
    { term: "function machine, backward through a", at: ["A1.6.1"] },
    { term: "function, piecewise", at: ["A1.6.5"] },
    { term: "fundamental theorem of algebra", find: String.raw`fundamental theorem of algebra` },
    { term: "gap between two square roots", at: ["A1.4:thm-gap"] },
    { term: "geometric sequence", at: ["A1.9.2", "A1.9.5"] },
    { term: "geometric sum as a factorization", at: ["A1.9:thm-fac"] },
    { term: "graph", at: ["A1.6.2", "A1.6.3", "A1.6.4"] },
    { term: "graph, moving a", find: String.raw`thm-tr\b|Moving a graph` },
    { term: "greatest value", see: "least and greatest values" },
    { term: "grouping", at: ["A1.1.4"] },
    { term: "half-plane", find: String.raw`half-planes?` },
    { term: "hands of a clock", see: "clock hands" },
    { term: "highest and lowest point", at: ["A1.6.2", "A1.8.5"] },
    { term: "hole in a graph", find: String.raw`\bholes?\b` },
    { term: "hyperbola", find: String.raw`hyperbolas?` },
    { term: "identity", at: ["A1.1.3", "A1.10.1"] },
    { term: "index of a term", at: ["A1.9.1"] },
    { term: "inequality, linear", at: ["A1.8.1"] },
    { term: "inequality, multiplying by a negative number", at: ["A1.8:thm-ord"] },
    { term: "inequality, quadratic", at: ["A1.8.2"] },
    { term: "inequality, system of", at: ["A1.8.6"] },
    { term: "inequality, with fractions", at: ["A1.8.2"] },
    { term: "infinite fraction or root", at: ["A1.5.2"] },
    { term: "infinite geometric series", find: String.raw`thm-inf|infinite (geometric )?(sum|series)|infinitely many terms` },
    { term: "integer coefficients and irrational roots", at: ["A1.10.5"] },
    { term: "integer points in a region", at: ["A1.8.6"] },
    { term: "integer roots", at: ["A1.5.4", "A1.10.2"] },
    { term: "integer solutions of a linear equation", see: "equations in whole numbers" },
    { term: "integer values of a fraction", at: ["A1.7.1"] },
    { term: "intercept", at: ["A1.6.2"] },
    { term: "inverse proportion", find: String.raw`inversely` },
    { term: "irrational number", find: String.raw`irrational` },
    { term: "joint variation", find: String.raw`jointly` },
    { term: "least and greatest values", find: String.raw`(least|greatest|largest|smallest) (possible )?values?|minimum|maximum` },
    { term: "least common denominator", find: String.raw`least common denominator` },
    { term: "like terms", find: String.raw`like terms` },
    { term: "limit", at: ["A1.7.4", "A1.9.5"] },
    { term: "line, equation of a", at: ["A1.6.2"] },
    { term: "line, moving horizontal", at: ["A1.6.6"] },
    { term: "linear combination of equations", find: String.raw`thm-comb` },
    { term: "linear equation", at: ["A1.2.1"] },
    { term: "linear function", find: String.raw`linear functions?` },
    { term: "long division", at: ["A1.10.5"] },
    { term: "lowest of several lines", at: ["A1.6.5"] },
    { term: "mean", see: "average" },
    { term: "mistake in an exercise, using a", at: ["A1.5.4"] },
    { term: "mixtures", find: String.raw`mixtures?|solution of acid|\bacid\b|alcohol` },
    { term: "modeling with equations", at: ["A1.2.2", "A1.5.5"] },
    { term: "monic polynomial", find: String.raw`\bmonic\b` },
    { term: "moving ground or water", at: ["A1.3.6"] },
    { term: "multiplying by an unknown", at: ["A1.2.1", "A1.8.1"] },
    { term: "multiplying equations", at: ["A1.10.3"] },
    { term: "nested roots", at: ["A1.4.3", "A1.4.5"] },
    { term: "new letter for a block", see: "substitution" },
    { term: "new operation symbols", at: ["A1.6.1"] },
    { term: "nth root", find: String.raw`n\$?th root|\\sqrt\[n\]` },
    { term: "number line", find: String.raw`number line` },
    { term: "number of real solutions", at: ["A1.5.3", "A1.6.4", "A1.10.4"] },
    { term: "odd function", see: "symmetric graph" },
    { term: "order of operations", at: ["A1.1.1"] },
    { term: "palindromic equation", at: ["A1.10.3"] },
    { term: "parabola", find: String.raw`parabolas?` },
    { term: "parameter in a quadratic", at: ["A1.5.3"] },
    { term: "partial fractions", at: ["A1.7.1"] },
    { term: "percent", find: String.raw`percents?|\\%` },
    { term: "percentage points", find: String.raw`percentage points` },
    { term: "perfect square trinomial", find: String.raw`perfect square|complete square` },
    { term: "period of a sequence", find: String.raw`\bperiods?\b|thm-cyc` },
    { term: "piecewise rule from a table", at: ["A1.6.5"] },
    { term: "point on every graph", at: ["A1.6.3"] },
    { term: "polynomial", at: ["A1.10.1", "A1.10.2", "A1.10.5"] },
    { term: "power sums", at: ["A1.10.3"] },
    { term: "powers of two", at: ["A1.4.1", "A1.9.2"] },
    { term: "product of the roots", see: "Vieta's formulas" },
    { term: "product with many factors, sign of a", at: ["A1.8.2"] },
    { term: "profit", at: ["A1.3.5"] },
    { term: "proportional quantities", at: ["A1.3.1"] },
    { term: "quadratic equation", at: ["A1.5.1", "A1.5.2", "A1.5.3"] },
    { term: "quadratic expression, sign of a", at: ["A1.8:thm-quad"] },
    { term: "quadratic formula", find: String.raw`quadratic formula|thm-form` },
    { term: "quadratic in disguise", at: ["A1.5.1", "A1.10.3"] },
    { term: "range of a function", at: ["A1.6.4"] },
    { term: "rate", find: String.raw`\brates?\b` },
    { term: "ratio", at: ["A1.3.1", "A1.3.3"] },
    { term: "rational function, graph of a", at: ["A1.7.4"] },
    { term: "rationalizing", find: String.raw`rationaliz` },
    { term: "reciprocal", at: ["A1.1.5", "A1.4.1", "A1.7.2"] },
    { term: "reciprocal, sum of a number and its", at: ["A1.7.2", "A1.10.3"] },
    { term: "recursion", find: String.raw`recursions?` },
    { term: "relative error", find: String.raw`relative error` },
    { term: "relative speed", find: String.raw`relative speed|thm-gap` },
    { term: "remainder theorem", find: String.raw`remainder theorem|thm-rem` },
    { term: "remainders at two values", at: ["A1.10.2", "A1.10.5"] },
    { term: "repeating decimal", at: ["A1.9.5"] },
    { term: "replacement of a liquid", find: String.raw`replace(s|d|ment)?.{0,40}(water|liquid|solution)` },
    { term: "rhombus from absolute values", at: ["A1.8.6"] },
    { term: "root of an equation", at: ["A1.5.1"] },
    { term: "roots and coefficients of a cubic", find: String.raw`thm-cub\b` },
    { term: "roots, distance between two", at: ["A1.5:thm-diff"] },
    { term: "roots, equations with", at: ["A1.4.5"] },
    { term: "roots, signs of the", at: ["A1.5.6"] },
    { term: "rounding", at: ["A1.3.4"] },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "sequence", find: String.raw`\bsequences?\b` },
    { term: "sequence that ends in a cycle", at: ["A1.9:thm-cyc"] },
    { term: "shift of the variable", at: ["A1.6.3", "A1.10.3"] },
    { term: "sigma notation", at: ["A1.9.1"] },
    { term: "sign chart", at: ["A1.8.2"] },
    { term: "slope", find: String.raw`\bslopes?\b` },
    { term: "smallest sum of distances", at: ["A1.8.5"] },
    { term: "square of a sum", find: String.raw`thm-(sq|three)\b` },
    { term: "square root", find: String.raw`square roots?` },
    { term: "square roots, comparing", at: ["A1.4.4"] },
    { term: "squares, sum of", at: ["A1.1:thm-link", "A1.8.4"] },
    { term: "squaring an inequality", at: ["A1.8.1"] },
    { term: "squaring both sides", find: String.raw`squar(e|ing) both sides|thm-eq` },
    { term: "starting at different times", at: ["A1.3.2"] },
    { term: "state of a sequence", at: ["A1.9.4"] },
    { term: "steps on an escalator", find: String.raw`escalator` },
    { term: "substitution", at: ["A1.2.3", "A1.7.2", "A1.10.3"] },
    { term: "sum of a number and its reciprocal", see: "reciprocal, sum of a number and its" },
    { term: "sum of cubes, factoring", at: ["A1.1.4", "A1.9.2"] },
    { term: "sum of squares equal to zero", at: ["A1.8.4", "A1.10.4"] },
    { term: "sum of the coefficients", at: ["A1.10.1"] },
    { term: "sum of the first n cubes", at: ["A1.9.3"] },
    { term: "sum of the first n integers", at: ["A1.9.1"] },
    { term: "sum of the first n squares", at: ["A1.9.3"] },
    { term: "sum of the roots", see: "Vieta's formulas" },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetric expression", at: ["A1.1.6", "A1.5.4", "A1.10.3"] },
    { term: "symmetric graph", at: ["A1.6.3"] },
    { term: "synthetic division", find: String.raw`synthetic` },
    { term: "system of equations", at: ["A1.2.3", "A1.2.4", "A1.2.6"] },
    { term: "taking a fraction apart", at: ["A1.7.1"] },
    { term: "tangent line to a parabola", find: String.raw`touch(es|ing)? ` },
    { term: "target expression", at: ["A1.2.3", "A1.2.6"] },
    { term: "telescoping", at: ["A1.4.3", "A1.7.1", "A1.9.3"] },
    { term: "temperature scales", find: String.raw`temperature` },
    { term: "testing a solution", at: ["A1.2.1", "A1.4.5", "A1.7.3"] },
    { term: "three unknowns", at: ["A1.2.6"] },
    { term: "triangle inequality for numbers", find: String.raw`thm-tri` },
    { term: "triangular numbers", find: String.raw`triangular numbers?` },
    { term: "two-digit numbers", find: String.raw`two-digit` },
    { term: "units", at: ["A1.2.2", "A1.3.1", "A1.3.4", "A1.3.6"] },
    { term: "variation", see: "proportional quantities" },
    { term: "vertex of a parabola", find: String.raw`\bvertex\b` },
    { term: "vertices of a region", at: ["A1.8.6"] },
    { term: "Vieta's formulas", at: ["A1.5.4", "A1.10.2"] },
    { term: "weighted average", find: String.raw`weighted` },
    { term: "whole numbers, using the condition of", at: ["A1.2.4"] },
    { term: "work problems", find: String.raw`thm-work|work together|working together` },
    { term: "zero exponent", at: ["A1.4.1"] },
    { term: "zero product", find: String.raw`thm-zero|zero product` },
    { term: "zeros of a function", find: String.raw`\bzeros?\b.{0,20}(function|of \$f)|\bzeros\b` }
  ]
};
