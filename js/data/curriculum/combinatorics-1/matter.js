// Combinatorics & Probability I: the front matter's written pages, the Prerequisites self-check, and the glossary
// and subject-index terms (curriculum/AUTHORING-STANDARD.md §15.1). The back matter's other pages (the theorem
// and formula index, the references) and the index's links are generated from the chapters by
// js/textbooks.js; tools/curriculum/check-matter.cjs checks every location here, and
// tools/curriculum/verify/c1_front.py every self-check answer.
//
// Locations ("at"): "C1.5" a chapter, "C1.5.3" a section, "C1.5:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["combinatorics-1"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Combinatorics is about counting without counting one by one. How many three-digit numbers have three different digits? You could write them all down, but nobody wants to. A short argument gives $9\cdot9\cdot8=648$, and it also tells you why.

Probability begins with the same question. If all results are equally likely, a probability is a quotient of two such numbers.

The first problems are at the level of the AMC 8. The last ones are full AMC 10 and AMC 12 problems, with some from other tournaments that are as hard as early AIME problems.

### Another kind of difficulty

The arithmetic in this book is easy. What is hard is to say exactly what we count. Do two results differ if the same people sit in other chairs? Does the order matter? Can a result be reached in two ways? A wrong answer in combinatorics usually looks just as good as the right one. So the book asks the same three questions again and again.

- __What is one outcome?__ Write one down before you calculate.
- __Is each outcome counted, and only once?__ Try the method on a case so small that you can list everything.
- __Are the outcomes equally likely?__ Only then is a probability a quotient of numbers.

There is hardly ever only one way. Many solutions show a second one, and if both give the same number, you can trust it.

### The idea of the book

- __Counting__ (Chapters C1.1 to C1.3): sums and products, permutations and combinations, blocks, gaps, circles, and equal objects.
- __Binomial coefficients__ (Chapter C1.4): Pascal's triangle, and proofs that count the same thing twice.
- __Probability__ (Chapters C1.5 to C1.7): equally likely outcomes, conditions and independence, averages of data, lengths and areas, and expected values.
- __Step by step__ (Chapter C1.8): paths, recurrences, graphs and states.
- __Choosing the method__ (Chapter C1.9): mixed problems without a label.
- __Logic__ (Chapter C1.10): what follows from the conditions, and how do we know that there is no second solution? The last section asks who can always win a game.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of them come from past contests: the AMC 8, AMC 10 and AMC 12 with their predecessor the AHSME, the Canadian Pascal, Cayley and Fermat contests, HMMT and many other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including nearly every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Combinatorics & Probability I Review}} mixes problems that need two or more chapters at once.

You need arithmetic and a little algebra, listed under {{go:front/prerequisites|Prerequisites}} with a short self-check. The next volume, Combinatorics & Probability II, starts where this one ends.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in combinatorics and probability, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 950 | __Too early.__ Most Practice Problems would be out of reach. Read Chapter A1.1 of Algebra I first, and start here as soon as fractions are no trouble. |
| 950 to 1250 | __A stretch.__ You can list outcomes, but multiplying and dividing counts is new. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1250 to 1700 | __The best fit.__ You solve the easier counting problems of an AMC 8 or AMC 10 and miscount the others. Read everything, and work most of the problems. |
| 1700 to 2000 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2000 | __Probably too easy.__ You move between cases, complements and combinations without help. Go to Combinatorics & Probability II. |

Half of the contest problems in this book are rated between 1400 and 1900; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in counting and probability, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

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

Items are numbered through the chapter by kind: "Example 5.4" is the fourth Example of Chapter C1.5. Theorems have their own count ("Theorem 5.2"), and so have figures ("Figure 6.3").

### Small cases first

If a problem has $10$ chairs, try $3$. Write all results in a list, in a fixed order, and count them. Then try your formula on the same small case. If the two numbers are different, the formula counts something twice or forgets something, and the list shows what. This test takes a minute, and it finds most mistakes.

### Say it in words

Before a product, write what each factor stands for: "$9$ choices for the first digit, then $9$ for the second". Before a quotient, say why each result was counted equally often. The solutions in this book do that, and yours should as well. A product without words is hard to check, even for the person who wrote it.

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

- Chapters C1.1 and C1.2 are the base. Everything later uses them, except that Chapter C1.10 needs only Chapter C1.1.
- Chapter C1.3 (restrictions) follows directly.
- Chapter C1.4 (binomial coefficients) needs Chapter C1.2 and stars and bars from Section C1.3.3.
- Chapter C1.5 (probability) uses Chapters C1.1 to C1.3. If you like probability best, you can read it before Chapter C1.4.
- Chapter C1.6 has two parts. The first two sections, on averages, need only arithmetic and algebra. The last two, on lengths and areas, use Chapter C1.5 and some geometry.
- Chapter C1.7 (expected value) uses Chapter C1.5 and the weighted mean from Section C1.6.1.
- Chapter C1.8 (paths and states) uses Chapter C1.2, Pascal's triangle from Section C1.4.1, and the trees from Section C1.5.3.
- Chapter C1.9 uses Chapters C1.1 to C1.8.
- Chapter C1.10 (logic) can be read at any time. It is a good change after a long chapter.

Every section of this book is part of the course. In the later volumes, a section marked (Optional) can be skipped: nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book needs arithmetic and the beginning of algebra. Each chapter's Introduction lists what that chapter needs, and this page collects the list.

### Arithmetic

- Products and quotients of whole numbers. Cancel before you multiply: $\frac{10\cdot9\cdot8}{3\cdot2\cdot1}=10\cdot3\cdot4$.
- Fractions: common denominators, products and lowest terms.
- Percentages.
- Even and odd numbers, multiples and prime numbers. A few problems use remainders. This is Chapter N1.1 of Number Theory I.

### Algebra

- Calculating with letters and multiplying out sums (A1.1). This matters most in Chapter C1.4.
- Linear equations (A1.2), and simple inequalities.
- The sum $1+2+\dots+n$ (A1.9).
- Rules for powers (A1.4).
- The sum of an infinite geometric series (A1.9), in the last section of Chapter C1.7 and in two problems of Chapter C1.5.

### Geometry

Sections C1.6.3 and C1.6.4 find probabilities as quotients of lengths and areas. They use the areas of triangles, trapezoids and circles (G1.5 and G1.7) and the coordinate plane (G1.8). If you do not know these yet, leave the two sections for later. Only a few problems of Chapter C1.9 depend on them.

### Self-check

Ten short problems. Work without a calculator. If two or more go wrong, practice those skills before you go far into Chapter C1.1. The solutions show each step.

{{item:pre-cancel}}

{{item:pre-fraction}}

{{item:pre-product}}

{{item:pre-percent}}

{{item:pre-sum}}

{{item:pre-factor}}

{{item:pre-square}}

{{item:pre-equation}}

{{item:pre-inequality}}

{{item:pre-area}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\{a,b,c\}$ | A set. The order does not matter, and nothing occurs twice. |
| $(a,b,c)$ | An ordered list. The order matters, and an entry may occur twice. |
| $x\in A$ | $x$ is an element of $A$ |
| $A\subseteq B$ | $A$ is a subset of $B$, perhaps equal to it |
| $A\cup B$, $A\cap B$ | The union and the intersection |
| $\lvert A\rvert$ | The number of elements of $A$ |
| $n!$ | The product $1\cdot2\cdot3\cdots n$, with $0!=1$ |
| $\binom nk$ | The number of ways to choose $k$ of $n$ objects, read "$n$ choose $k$" |
| $P(A)$ | The probability of the event $A$ |
| $P(A\mid B)$ | The probability of $A$ if we know that $B$ happened |
| $E(X)$ | The expected value of the random variable $X$ |

### Conventions

- __Dice__ have six faces with the numbers $1$ to $6$, and dice and coins are fair, unless the text says otherwise.
- __"At random"__ means that all possible choices are equally likely.
- __People__ are always different from each other. Balls of the same color are equal if we count arrangements. For probabilities we may still give them numbers, so that all outcomes are equally likely.
- __Digits.__ The first digit of a number is not $0$. For codes and license plates $0$ is allowed in the first place.
- __Circles.__ Two seatings around a table are the same if one is a rotation of the other. If the chairs have numbers, they are different.
- __"Or"__ includes the case that both are true.
- __Choices.__ A solution of a multiple-choice problem ends with the letter of the choice.` }
  ],

  items: {
    "pre-cancel": { kind: "checkpoint",
      q: String.raw`Calculate $\frac{12\cdot11\cdot10}{3\cdot2\cdot1}$.`,
      answer: "220",
      solution: String.raw`Cancel first: $12\div(3\cdot2)=2$. Then $2\cdot11\cdot10=220$.` },
    "pre-fraction": { kind: "checkpoint",
      q: String.raw`Calculate $\frac16+\frac38$.`,
      answer: "13/24",
      solution: String.raw`The smallest common denominator is $24$: $\frac4{24}+\frac9{24}=\frac{13}{24}$.` },
    "pre-product": { kind: "checkpoint",
      q: String.raw`Calculate $\frac59\cdot\frac48$ and write it in lowest terms.`,
      answer: "5/18",
      solution: String.raw`$\frac48=\frac12$. So the product is $\frac5{18}$.` },
    "pre-percent": { kind: "checkpoint",
      q: String.raw`$35\%$ of the $80$ members of a club are under $12$. How many members is that?`,
      answer: "28",
      solution: String.raw`$10\%$ are $8$ members. So $30\%$ are $24$ and $5\%$ are $4$. Together $28$.` },
    "pre-sum": { kind: "checkpoint",
      q: String.raw`Calculate $1+2+3+\dots+19$.`,
      answer: "190",
      solution: String.raw`The average of the $19$ numbers is $10$. So the sum is $19\cdot10=190$.` },
    "pre-factor": { kind: "checkpoint",
      q: String.raw`How many positive integers from $1$ to $100$ are multiples of $7$?`,
      answer: "14",
      solution: String.raw`$7\cdot14=98$ is the last one. So there are $14$.` },
    "pre-square": { kind: "checkpoint",
      q: String.raw`What is the coefficient of $xy$ in $(2x+3y)^2$?`,
      answer: "12",
      solution: String.raw`$(2x+3y)^2=4x^2+2\cdot2x\cdot3y+9y^2=4x^2+12xy+9y^2$. The middle term is often forgotten.` },
    "pre-equation": { kind: "checkpoint",
      q: String.raw`Solve $\frac x3+\frac x4=14$.`,
      answer: "24",
      solution: String.raw`Multiply by $12$: $4x+3x=168$, so $7x=168$ and $x=24$. Test: $8+6=14$.` },
    "pre-inequality": { kind: "checkpoint",
      q: String.raw`How many integers $n$ satisfy $-3\le n<5$?`,
      answer: "8",
      solution: String.raw`The integers are $-3,-2,-1,0,1,2,3,4$. That is $8$. The number $0$ counts, and $5$ does not.` },
    "pre-area": { kind: "checkpoint",
      q: String.raw`A square has the side length $1$. A right triangle with two legs of length $\frac13$ is cut off at one corner. What area is left?`,
      answer: "17/18",
      solution: String.raw`The triangle has the area $\frac12\cdot\frac13\cdot\frac13=\frac1{18}$. So $\frac{17}{18}$ is left.` }
  },

  glossary: [
    { term: "Addition principle", def: String.raw`If a set is split into cases that do not overlap, the numbers of the cases are added.`, at: "C1.1:thm-add", card: "casework-method" },
    { term: "Arrangement", def: String.raw`Objects in an order, or in places that are different from each other.`, at: ["C1.2.1", "C1.2.3"], card: "permutations-combinations" },
    { term: "Assignment", def: String.raw`Giving each person or object one place, job or box. Different objects and different places make each assignment count separately.`, at: ["C1.3.5", "C1.9.1"], card: "balls-boxes-table" },
    { term: "Bernoulli trial", def: String.raw`An experiment with two results, success and failure.`, at: "C1.7.6", card: "binomial-probability" },
    { term: "Bijection", def: String.raw`A matching of the elements of two sets in which each element has exactly one partner. Then the sets have equally many elements.`, at: "C1.4.4", card: "bijection-method" },
    { term: "Binomial coefficient", def: String.raw`The number $\binom nk$. It is also the coefficient of $a^{n-k}b^k$ in $(a+b)^n$.`, at: ["C1.2:def-choose", "C1.4:thm-bin"], card: "binomial-theorem" },
    { term: "Block", def: String.raw`Objects that must stay together. We treat them as one object and count the orders inside.`, at: "C1.3.1", card: "counting-blocks" },
    { term: "Branch", def: String.raw`One of the cases into which we split a puzzle when nothing is forced.`, at: "C1.10.4", card: "casework-method" },
    { term: "Casework", def: String.raw`A count by cases that do not overlap and leave nothing out.`, at: "C1.1.3", card: "casework-method" },
    { term: "Combination", def: String.raw`A choice of $k$ objects in which the order does not matter.`, at: "C1.2:def-choose", card: "permutations-combinations" },
    { term: "Complement", def: String.raw`All elements of the universe that are not in the set.`, at: ["C1.1:def-ops", "C1.3.4"], card: "complementary-counting" },
    { term: "Composition", def: String.raw`A way to write a number as an ordered sum of positive integers. $1+3$ and $3+1$ are two compositions of $4$.`, at: "C1.3.3", card: "stars-and-bars" },
    { term: "Conditional probability", def: String.raw`The probability of an event if we know that another one happened.`, at: "C1.5:def-cond", card: "conditional-probability" },
    { term: "Contrapositive", def: String.raw`For "if $P$, then $Q$" the statement "if not $Q$, then not $P$". It says the same.`, at: "C1.10:def-contra", card: "if-then-statements" },
    { term: "Converse", def: String.raw`For "if $P$, then $Q$" the statement "if $Q$, then $P$". It can be false when the first one is true.`, at: ["C1.1.1", "C1.10:def-contra"], card: "if-then-statements" },
    { term: "Counterexample", def: String.raw`A single case in which a general statement is false. One is enough.`, at: "C1.1.1", card: "disproof-by-counterexample" },
    { term: "Disjoint", def: String.raw`Two sets without a common element, or two events that cannot happen together.`, at: ["C1.1.3", "C1.5.4"] },
    { term: "Distribution", def: String.raw`A table with all values of a random variable and their probabilities.`, at: "C1.7:def-rv" },
    { term: "Double counting", def: String.raw`Counting the same set in two ways, which proves that two expressions are equal.`, at: "C1.4.4", card: "double-counting" },
    { term: "Equally likely", def: String.raw`Outcomes with the same probability. Only then is a probability a quotient of numbers.`, at: "C1.5:def-uniform", card: "basic-probability" },
    { term: "Event", def: String.raw`A set of outcomes.`, at: "C1.5.1", card: "basic-probability" },
    { term: "Exhaustive", def: String.raw`Cases are exhaustive if every object belongs to at least one of them.`, at: "C1.1.3", card: "casework-method" },
    { term: "Expected value", def: String.raw`The average of the values of a random variable, weighted with their probabilities.`, at: "C1.7:def-ev", card: "expected-value" },
    { term: "Expected waiting time", def: String.raw`The average number of trials until the first success. If each trial succeeds with probability $p$, it is $\frac1p$.`, at: "C1.7:thm-wait", card: "geometric-distribution" },
    { term: "Experiment", def: String.raw`An action with several possible results, such as a throw of a die.`, at: "C1.5.1", card: "basic-probability" },
    { term: "Factorial", def: String.raw`The product $n!=1\cdot2\cdot3\cdots n$. It is the number of orders of $n$ different objects.`, at: "C1.2:def-fact", card: "permutations-combinations" },
    { term: "Fair game", def: String.raw`A game in which the expected gain is $0$.`, at: "C1.7.2", card: "expected-value" },
    { term: "Frequency", def: String.raw`How often a value occurs in a list of data.`, at: "C1.6.1", card: "mean-median-mode" },
    { term: "Gap", def: String.raw`A place between objects or at the ends of a row. Objects that must stay apart go into different gaps.`, at: "C1.3.1", card: "gap-method" },
    { term: "Geometric probability", def: String.raw`A probability as a quotient of two lengths or two areas.`, at: "C1.6:def-geo", card: "geometric-probability" },
    { term: "Graph", def: String.raw`Points, some of which are joined by edges.`, at: "C1.8:def-graph", card: "walk-counting-dp" },
    { term: "Hockey-stick identity", def: String.raw`The sum of the numbers along a diagonal of Pascal's triangle, from the edge on, is the number one step further down and to the side.`, at: "C1.4:thm-stick", card: "hockey-stick" },
    { term: "Identity", def: String.raw`An equation between two expressions that is true for all allowed values. In counting it often says that one set was counted in two ways.`, at: ["C1.4.4", "C1.4.5"], card: "double-counting" },
    { term: "Implication", def: String.raw`A statement of the form "if $P$, then $Q$". It is false only if $P$ is true and $Q$ is false.`, at: ["C1.1.1", "C1.10.1"], card: "if-then-statements" },
    { term: "Independent events", def: String.raw`Two events with $P(A\cap B)=P(A)\cdot P(B)$. Knowing one does not change the probability of the other.`, at: "C1.5:def-ind", card: "independent-events" },
    { term: "Indicator", def: String.raw`A random variable that is $1$ if an event happens and $0$ if not. Its expected value is the probability of the event.`, at: "C1.7:def-ind", card: "expected-value" },
    { term: "Intersection", def: String.raw`The elements that are in both sets.`, at: "C1.1:def-ops" },
    { term: "Inverse", def: String.raw`For "if $P$, then $Q$" the statement "if not $P$, then not $Q$". It says the same as the converse.`, at: "C1.10:def-contra", card: "if-then-statements" },
    { term: "Lexicographic order", def: String.raw`The order of a dictionary. The first place where two lists differ decides which comes first.`, at: "C1.1.2", card: "organized-listing" },
    { term: "Linearity", def: String.raw`The expected value of a sum is the sum of the expected values, even if the parts are not independent.`, at: "C1.7:thm-lin", card: "expected-value" },
    { term: "Magic square", def: String.raw`A square of numbers in which all rows, all columns and both diagonals have the same sum.`, at: "C1.10.4", card: "magic-squares" },
    { term: "Mean", def: String.raw`The sum of all values divided by their number.`, at: "C1.6:def-mean", card: "mean-median-mode" },
    { term: "Median", def: String.raw`The value in the middle of an ordered list, or the mean of the two middle ones.`, at: "C1.6:def-mean", card: "mean-median-mode" },
    { term: "Mode", def: String.raw`The value that occurs most often.`, at: "C1.6:def-mean", card: "mean-median-mode" },
    { term: "Multinomial coefficient", def: String.raw`The number $\frac{n!}{a!\,b!\,c!\cdots}$ with $a+b+c+\cdots=n$. It counts the arrangements of $n$ objects of which $a$, $b$, $c$, … are equal.`, at: ["C1.2:thm-multi", "C1.4:thm-multi"], card: "multinomial-theorem" },
    { term: "Multiplication principle", def: String.raw`If there are $m$ choices in the first stage and always $n$ in the second one, there are $mn$ results.`, at: "C1.1:thm-mult", card: "constructive-counting" },
    { term: "Mutually exclusive", def: String.raw`Another word for disjoint events.`, at: "C1.5.2" },
    { term: "Necessary condition", def: String.raw`A condition that every solution satisfies. An object that satisfies it need not be a solution.`, at: "C1.1.1" },
    { term: "Negation", def: String.raw`The statement that is true exactly when the given one is false.`, at: "C1.10.1", card: "if-then-statements" },
    { term: "Ordered list", def: String.raw`Objects in a fixed order. Two lists are equal only if they agree in each place. Also called a tuple.`, at: "C1.1:def-set" },
    { term: "Outcome", def: String.raw`One possible result of an experiment.`, at: "C1.5.1", card: "basic-probability" },
    { term: "Overcounting", def: String.raw`Counting each object more than once. If it is equally often for all, we divide.`, at: ["C1.2.2", "C1.2.5"], card: "uniform-overcount" },
    { term: "Pairing", def: String.raw`A division of a group into pairs. Each member belongs to exactly one pair.`, at: "C1.2:thm-match" },
    { term: "Pascal's triangle", def: String.raw`The binomial coefficients in rows. Each number is the sum of the two above it.`, at: "C1.4:thm-pascal", card: "pascals-identity" },
    { term: "Permutation", def: String.raw`An arrangement of different objects in a row.`, at: "C1.2:def-perm", card: "permutations-combinations" },
    { term: "Pigeonhole principle", def: String.raw`If there are more objects than boxes, some box holds at least two objects.`, at: "C1.1:thm-pigeon", card: "pigeonhole" },
    { term: "Probability", def: String.raw`The number of outcomes in the event, divided by the number of all outcomes, if all outcomes are equally likely. It lies between $0$ and $1$.`, at: "C1.5:def-uniform", card: "basic-probability" },
    { term: "Random variable", def: String.raw`A number that depends on the outcome of an experiment.`, at: "C1.7:def-rv", card: "expected-value" },
    { term: "Range", def: String.raw`The largest value minus the smallest one.`, at: "C1.6:def-mean", card: "mean-median-mode" },
    { term: "Recurrence", def: String.raw`A rule that gives each number of a sequence from the ones before it.`, at: "C1.8:def-rec", card: "recursive-counting" },
    { term: "Reflection", def: String.raw`Turning an object over, so that we see its mirror image. For a bracelet, arrangements that become equal by turning over are counted once.`, at: "C1.3.2", card: "circular-permutations" },
    { term: "Rotation", def: String.raw`Turning a circle. Seatings that become equal by turning are counted once.`, at: "C1.3:thm-ring", card: "circular-permutations" },
    { term: "Sample space", def: String.raw`The set of all outcomes of an experiment.`, at: "C1.5.1", card: "basic-probability" },
    { term: "Set", def: String.raw`A collection of different objects. The order does not matter.`, at: "C1.1:def-set" },
    { term: "Shortest path", def: String.raw`A path in a grid with steps in only two directions, for example right and up.`, at: "C1.8:thm-grid", card: "grid-paths" },
    { term: "Simple path", def: String.raw`A walk in a graph that visits no point twice.`, at: "C1.8:def-graph", card: "walk-counting-dp" },
    { term: "Stars and bars", def: String.raw`A row of equal stars that is cut by bars. It counts the ways to divide equal objects among different boxes.`, at: "C1.3:thm-bars", card: "stars-and-bars" },
    { term: "Starting values", def: String.raw`The first numbers of a sequence, which a recurrence needs before it can go on.`, at: "C1.8:def-rec", card: "recursive-counting" },
    { term: "State", def: String.raw`What we must remember about the past to know how it can go on.`, at: "C1.8:def-state", card: "states-recursion-prob" },
    { term: "Subset", def: String.raw`A set whose elements all belong to a given set. The empty set and the set itself are subsets.`, at: ["C1.1.1", "C1.1.4"] },
    { term: "Success", def: String.raw`The result of a trial that we count. The other result is called a failure.`, at: ["C1.5:thm-binom", "C1.7.6"], card: "binomial-probability" },
    { term: "Tree", def: String.raw`A picture of an experiment in stages. Probabilities are multiplied along a path.`, at: "C1.5:thm-tree", card: "conditional-probability" },
    { term: "Trial", def: String.raw`One run of an experiment that is repeated.`, at: ["C1.7.4", "C1.7.6"], card: "binomial-probability" },
    { term: "Truth-teller, liar", def: String.raw`A person in a puzzle who makes only true statements, or only false ones.`, at: "C1.10:thm-liar", card: "truth-tellers-logic" },
    { term: "Union", def: String.raw`The elements that are in at least one of the sets.`, at: ["C1.1:def-ops", "C1.3:thm-two"], card: "inclusion-exclusion" },
    { term: "Universe", def: String.raw`The set of all objects that we look at in a problem.`, at: "C1.1.1" },
    { term: "Venn diagram", def: String.raw`A picture in which sets are regions. Two sets divide the universe into four pieces.`, at: "C1.1.3", card: "inclusion-exclusion" },
    { term: "Walk", def: String.raw`A sequence of points of a graph in which neighbors are joined by an edge. Points may be repeated.`, at: "C1.8:def-graph", card: "walk-counting-dp" },
    { term: "Weighted mean", def: String.raw`A mean in which some values count more than others.`, at: "C1.6:thm-weighted", card: "weighted-average" },
    { term: "Winning strategy", def: String.raw`A plan for a game that has an answer to every move of the opponent and leads to a win.`, at: "C1.10:thm-leave", card: "strategy-stealing" }
  ],

  index: [
    { term: "absolute difference of two random numbers", see: "two random numbers" },
    { term: "adding or multiplying", at: ["C1.1.5"] },
    { term: "addition principle", at: ["C1.1.3"] },
    { term: "advantage of going first", at: ["C1.10.5"] },
    { term: "all, every, some", at: ["C1.1.1", "C1.10.1"] },
    { term: "anagrams", see: "letters, arrangements of" },
    { term: "answers, typing", at: ["front/how-to-use"] },
    { term: "area as probability", at: ["C1.6.3", "C1.6.4"] },
    { term: "area model for two times", at: ["C1.6:thm-meet"] },
    { term: "arrangements in a circle", at: ["C1.3.2"] },
    { term: "arrangements in a row", at: ["C1.2.1"] },
    { term: "arrows, graph with", at: ["C1.8.3"] },
    { term: "assignment grid", at: ["C1.10.3"] },
    { term: "at least one", find: String.raw`at least one` },
    { term: "at least two in each box", at: ["C1.3.3"] },
    { term: "at most a given sum", at: ["C1.3.3"] },
    { term: "average", see: "mean" },
    { term: "averages in an arrangement", at: ["C1.9.3"] },
    { term: "balance of a list", at: ["C1.6:thm-balance"] },
    { term: "balls, drawing", find: String.raw`\bdraws?\b|\bdrawn\b` },
    { term: "Bayes' rule", see: "tree, reading backwards" },
    { term: "Bernoulli trials", at: ["C1.7.4", "C1.7.6"] },
    { term: "best and worst case", at: ["C1.1.5"] },
    { term: "bijections", at: ["C1.4.4"] },
    { term: "binomial coefficients", at: ["C1.2.2", "C1.4.1"] },
    { term: "binomial distribution", at: ["C1.5.4", "C1.7.4"] },
    { term: "binomial theorem", at: ["C1.4.2", "C1.4.6"] },
    { term: "blocks", at: ["C1.3.1"] },
    { term: "board, dominoes on a", at: ["C1.8.2"] },
    { term: "books on a shelf", at: ["C1.3.1", "C1.3.5"] },
    { term: "border of a region", at: ["C1.6.3"] },
    { term: "boxes that look alike", at: ["C1.3.5"] },
    { term: "bracelets", at: ["C1.3.2"] },
    { term: "branching on two cases", at: ["C1.10.4"] },
    { term: "captain and committee", at: ["C1.4:ex-comm"] },
    { term: "cards", find: String.raw`\bcards?\b` },
    { term: "casework", at: ["C1.1.3", "C1.10.4"] },
    { term: "center of a magic square", find: String.raw`thm-center` },
    { term: "chessboard", find: String.raw`chess|\brooks?\b` },
    { term: "choosing the outcomes", at: ["C1.5.1"] },
    { term: "circle, seating around a", see: "arrangements in a circle" },
    { term: "closed crossing", at: ["C1.8.5"] },
    { term: "codes and passwords", find: String.raw`\bcodes?\b|passwords?` },
    { term: "coefficients, finding", at: ["C1.4.2", "C1.4.6"] },
    { term: "coefficients of longer sums", at: ["C1.4:thm-multi"] },
    { term: "coins", find: String.raw`\bcoins?\b` },
    { term: "combinations", at: ["C1.2.2", "C1.2.4"] },
    { term: "committees", find: String.raw`committees?` },
    { term: "complement, probability of the", at: ["C1.5:thm-rules"] },
    { term: "complementary counting", at: ["C1.3.4", "C1.9.2"] },
    { term: "conditional probability", at: ["C1.5.3"] },
    { term: "constraints, forced steps", at: ["C1.10.4"] },
    { term: "contrapositive", at: ["C1.10.1"] },
    { term: "converse", at: ["C1.1.1", "C1.10.1"] },
    { term: "counterexample", at: ["C1.1.1", "C1.10.1"] },
    { term: "couples at a table", at: ["C1.9.3"] },
    { term: "cubes, painted or numbered", at: ["C1.5.4"] },
    { term: "customers and survey data", at: ["C1.3.4"] },
    { term: "data", at: ["C1.6.1", "C1.6.2"] },
    { term: "diagonals of a polygon", at: ["C1.2.2"] },
    { term: "dice", find: String.raw`\bdice\b|\bdie\b` },
    { term: "dictionary order", at: ["C1.1.2", "C1.2.1"] },
    { term: "digits in increasing order", at: ["C1.2.2"] },
    { term: "digits, numbers with given", at: ["C1.2.1", "C1.2.3"] },
    { term: "digits, sum of the", find: String.raw`digit sum|sum of (the |its )?digits` },
    { term: "disease and test", at: ["C1.5.3"] },
    { term: "disjoint events", at: ["C1.5.2", "C1.5.4"] },
    { term: "distinguishable and identical objects", at: ["C1.2.3", "C1.3.3", "C1.3.5"] },
    { term: "distribution of a random variable", at: ["C1.7.1"] },
    { term: "distribution of different objects", at: ["C1.3.5"] },
    { term: "distribution of equal objects", at: ["C1.3.3"] },
    { term: "division when counting", at: ["C1.2.2", "C1.2.5"] },
    { term: "dominoes", find: String.raw`domino` },
    { term: "doors and prizes", at: ["C1.7.5"] },
    { term: "double counting", at: ["C1.4.4"] },
    { term: "drawing without replacement", at: ["C1.5.3"] },
    { term: "each object in or out", at: ["C1.1.4"] },
    { term: "edges of a graph", at: ["C1.8.3"] },
    { term: "elections", see: "committees" },
    { term: "empty configuration", at: ["C1.8.5"] },
    { term: "equal products of numbers in a grid", see: "magic squares" },
    { term: "errors in counting", at: ["C1.9.4"] },
    { term: "even number of elements, subsets with an", at: ["C1.4.4"] },
    { term: "events", at: ["C1.5.1", "C1.5.2"] },
    { term: "every element counted by its number of appearances", at: ["C1.4.3"] },
    { term: String.raw`exactly $k$ successes`, at: ["C1.5:thm-binom"] },
    { term: "expected gain", at: ["C1.7.2"] },
    { term: "expected number of pairs", at: ["C1.7.3"] },
    { term: "expected value", at: ["C1.7.2", "C1.7.5"] },
    { term: "expected waiting time", find: String.raw`thm-wait` },
    { term: "experiment that goes on", at: ["C1.5.5", "C1.9.3"] },
    { term: "factorial", at: ["C1.2.1"] },
    { term: "failure, count the", at: ["C1.2.5"] },
    { term: "fair game", at: ["C1.7.2"] },
    { term: "first or last step", at: ["C1.8.2"] },
    { term: "fixed order of some objects", at: ["C1.2.3"] },
    { term: "flags and colorings", find: String.raw`\bflags?\b|\bcolorings?\b` },
    { term: "games and strategies", find: String.raw`winning strateg|whoever takes the last stone` },
    { term: "games between teams", at: ["C1.2.2"] },
    { term: "gaps", at: ["C1.3.1"] },
    { term: "geometric distribution", at: ["C1.7.4", "C1.7.6"] },
    { term: "graph paper, walks on", see: "paths, shortest" },
    { term: "graphs", at: ["C1.8.3"] },
    { term: "grid of lines, rectangles in a", find: String.raw`rectangles?` },
    { term: "grids, paths in", at: ["C1.8.1"] },
    { term: "groups with different sizes", at: ["C1.6.1"] },
    { term: "groups without names", at: ["C1.9.1", "C1.2.5"] },
    { term: "guests around a table", at: ["C1.3.2"] },
    { term: "handshakes", find: String.raw`handshakes?|shakes? hands` },
    { term: "histogram", find: String.raw`histogram` },
    { term: "hockey stick identity", at: ["C1.4.7"] },
    { term: "identical objects", see: "distinguishable and identical objects" },
    { term: "identities, how to prove", at: ["C1.4.4", "C1.4.5"] },
    { term: "implication", at: ["C1.1.1", "C1.10.1"] },
    { term: "independence", at: ["C1.5.4", "C1.5.5"] },
    { term: "indicators", at: ["C1.7.3"] },
    { term: "inverse of a statement", at: ["C1.10.1"] },
    { term: "inverse statement and converse", at: ["C1.10:def-contra"] },
    { term: "ladder, ways to climb a", at: ["C1.8.2"] },
    { term: "larger of two dice", at: ["C1.7.1"] },
    { term: "largest binomial coefficient", at: ["C1.4.1"] },
    { term: "last digit of a power", at: ["C1.4.2"] },
    { term: "length as probability", at: ["C1.6.3"] },
    { term: "letters, arrangements of", at: ["C1.2.3"] },
    { term: "liars and truth-tellers", at: ["C1.10.2"] },
    { term: "likelihood and value", at: ["C1.7.5"] },
    { term: "limits on every box", at: ["C1.3.5"] },
    { term: "linearity of expected values", at: ["C1.7.3"] },
    { term: "list, number of terms in a", at: ["C1.1.2"] },
    { term: "listing in order", at: ["C1.1.2"] },
    { term: "logic", at: ["C1.1.1", "C1.10.1"] },
    { term: "magic squares", at: ["C1.10.4"] },
    { term: "map or picture, coloring a", see: "flags and colorings" },
    { term: "marbles in a bag", find: String.raw`marbles?` },
    { term: "marked elements", at: ["C1.4.3"] },
    { term: "matching, perfect", see: "pairings" },
    { term: "mean", at: ["C1.6.1", "C1.6.2"] },
    { term: "median", at: ["C1.6.1"] },
    { term: "meeting of two people", find: String.raw`thm-meet` },
    { term: "midpoint and nearest vertex", at: ["C1.6.3"] },
    { term: "mirror image", at: ["C1.3.2", "C1.4.4"] },
    { term: "mode", at: ["C1.6.1"] },
    { term: "most likely result", at: ["C1.7.5"] },
    { term: "moves in a game", at: ["C1.10:thm-leave"] },
    { term: "multinomial coefficients", at: ["C1.4.6"] },
    { term: "multiplication principle", at: ["C1.1.4"] },
    { term: "necklace", see: "bracelets" },
    { term: "negation", at: ["C1.10.1"] },
    { term: "no two neighbors", at: ["C1.3.1"] },
    { term: "number of divisors of a choice", see: "multiplication principle" },
    { term: "numbered seats", at: ["C1.3.2"] },
    { term: "odds and evens of subsets", find: String.raw`even number of elements|odd number of elements` },
    { term: "one more or one less", at: ["C1.1.2"] },
    { term: "open boxes", at: ["C1.7.5"] },
    { term: "opposite of a statement", at: ["C1.10.1"] },
    { term: "order, does it matter", at: ["C1.1.1", "C1.9.1"] },
    { term: "order that is partly fixed", at: ["C1.2.3"] },
    { term: "ordered sums", at: ["C1.3.3"] },
    { term: "orderings from hints", at: ["C1.10.3"] },
    { term: "outcomes that are not equally likely", at: ["C1.5.1", "C1.5.3"] },
    { term: "overcounting", at: ["C1.2.2", "C1.2.5"] },
    { term: "overlap, smallest and largest", at: ["C1.5.2"] },
    { term: "overlapping sets", at: ["C1.1.3", "C1.3.4"] },
    { term: "pairings", at: ["C1.2.6"] },
    { term: "pairs, choosing", at: ["C1.2.2"] },
    { term: "palindromes", find: String.raw`palindrom` },
    { term: "Pascal's triangle", at: ["C1.4.1"] },
    { term: "passengers and seats", at: ["C1.2.1"] },
    { term: "paths, shortest", at: ["C1.8.1"] },
    { term: "patterns in a row of coins", at: ["C1.7.3"] },
    { term: "permutations", at: ["C1.2.1"] },
    { term: "pigeonhole principle", at: ["C1.1.5"] },
    { term: "points in a square", at: ["C1.6.3"] },
    { term: "positions of a word in a list", at: ["C1.2.1"] },
    { term: "powers near a round number", at: ["C1.4.2"] },
    { term: "probability", at: ["C1.5.1"] },
    { term: "product of two events", at: ["C1.5:def-ind"] },
    { term: "puzzle with a table", at: ["C1.10.3"] },
    { term: "quantity that never changes", at: ["C1.1.2"] },
    { term: "random number of throws", at: ["C1.7.1"] },
    { term: "random points", at: ["C1.6.3", "C1.6.4"] },
    { term: "range", at: ["C1.6.1"] },
    { term: "recovering an object from its record", at: ["C1.1.2"] },
    { term: "rectangle around a point", at: ["C1.3.4"] },
    { term: "recurrence", at: ["C1.8.2"] },
    { term: "relay, order in a", find: String.raw`\brelay\b|runners?` },
    { term: "repeated trials", at: ["C1.5.4", "C1.7.6"] },
    { term: "repetition allowed", at: ["C1.1.4"] },
    { term: "restricted places", at: ["C1.2.1", "C1.2.4"] },
    { term: "rotations, equal by", see: "arrangements in a circle" },
    { term: "row of Pascal's triangle, sum of a", at: ["C1.4:thm-row"] },
    { term: "sample space", at: ["C1.5.1", "C1.5.5"] },
    { term: "segments between points", at: ["C1.2.2"] },
    { term: "selection with refusals", at: ["C1.2.4"] },
    { term: "self-check", at: ["front/prerequisites"] },
    { term: "sequences of heads and tails", find: String.raw`heads|tails` },
    { term: "sets and lists", at: ["C1.1.1"] },
    { term: "shifting and scaling data", at: ["C1.6.2"] },
    { term: "sides of a triangle, choosing", at: ["C1.2.4"] },
    { term: "socks", find: String.raw`\bsocks?\b` },
    { term: "stacks of coins", at: ["C1.8.5"] },
    { term: "stairs", at: ["C1.8.2"] },
    { term: "stars and bars", at: ["C1.3.3"] },
    { term: "starting values", at: ["C1.8:def-rec"] },
    { term: "statements about themselves", at: ["C1.10.2"] },
    { term: "states", at: ["C1.8.4"] },
    { term: "steps up or right", at: ["C1.8.1"] },
    { term: "stopping rule", at: ["C1.9.3"] },
    { term: "subsets, number of", at: ["C1.1.4", "C1.4.3"] },
    { term: "sum in a grid", at: ["C1.4.4"] },
    { term: "sure result", at: ["C1.1.5"] },
    { term: "symbols", at: ["front/notation"] },
    { term: "symmetry", at: ["C1.5.1", "C1.9.3"] },
    { term: "table of values, filling a", at: ["C1.8.1", "C1.8.4"] },
    { term: "taking turns", at: ["C1.7.6"] },
    { term: "teams, dividing into", at: ["C1.2.5", "C1.2.6"] },
    { term: "three kinds of steps", at: ["C1.8.1"] },
    { term: "tournaments", find: String.raw`tournaments?` },
    { term: "tree", at: ["C1.5.3"] },
    { term: "tree, reading backwards", at: ["C1.5.3"] },
    { term: "trials until the first success", at: ["C1.7.6"] },
    { term: "triangle, random points in a", at: ["C1.6.3"] },
    { term: "truth-tellers", see: "liars and truth-tellers" },
    { term: "tuples", at: ["C1.1:def-set"] },
    { term: "two groups, choosing from", at: ["C1.4:thm-van"] },
    { term: "two people who refuse each other", at: ["C1.2.4", "C1.2.6"] },
    { term: "two random numbers", at: ["C1.6.4"] },
    { term: "uniform model", at: ["C1.5.1"] },
    { term: "uniqueness, proving", at: ["C1.10.4"] },
    { term: "unordered pairs", at: ["C1.2.6", "C1.2.2"] },
    { term: "upper bounds on each box", at: ["C1.3.3", "C1.3.5"] },
    { term: "values of a random variable", at: ["C1.7:def-rv"] },
    { term: "Vandermonde's identity", find: String.raw`thm-van|Vandermonde` },
    { term: "Venn diagram", at: ["C1.1.3", "C1.3.4"] },
    { term: "vowels and consonants", find: String.raw`vowels?` },
    { term: "walks in a graph", at: ["C1.8.3"] },
    { term: "walks that return to the start", at: ["C1.8.4"] },
    { term: "weighted mean", at: ["C1.6.1"] },
    { term: "weighted sums of binomial coefficients", at: ["C1.4:thm-chair"] },
    { term: "wheel, probability on a", at: ["C1.5.4"] },
    { term: "words", see: "letters, arrangements of" },
    { term: "words with equal letters", at: ["C1.2:thm-multi"] },
    { term: "wrong solution, finding the mistake in a", at: ["C1.9.4"] },
    { term: "zero, numbers cannot start with", at: ["C1.2.3"] }
  ]
};
