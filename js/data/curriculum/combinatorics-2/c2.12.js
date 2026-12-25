// New curriculum, Combinatorics & Probability II, Chapter C2.12: Combinatorial Reasoning and Synthesis
// (combinatorics-2/C2.12). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.12.md
// (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_12.py (objects listed by brute force); figures by figures/c2_12.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.12"] = {
  title: "Combinatorial Reasoning and Synthesis",
  opening: {
    body: String.raw`{{item:open-mid}}

The argument had two halves. Four points can avoid it, and five cannot, because there are only four parity classes. Neither half counted anything. The question was not "how many?" but "must it happen?", and the answer came from a construction on one side and a pigeonhole bound on the other.

Every finite configuration can be asked about in three ways. __How many__ are there? __Must__ one exist? __Can__ one be built, or improved? Most of this volume answered the first question, and Chapter C2.4 began on the other two. This chapter puts all three together in problems that carry no label. Nothing in a contest problem says "use inclusion–exclusion" or "find an invariant"; the work of choosing the method is part of the problem.

Sections C2.12.1 and C2.12.2 return to the pigeonhole principle and to invariants. They add no new theory: the theorems are those of Chapter C2.4, and the sections are about recognizing when a problem needs them. Section C2.12.3 mixes the counting and probability methods of Chapters C2.1–C2.10 and asks which one fits. Section C2.12.4 is about conjectures: computing small cases, guessing, and then proving or refuting the guess; its one theorem, the number of regions cut out by the chords of $n$ points on a circle, is a warning against guessing too soon. Section C2.12.5 is a laboratory of four problems, each solved twice and checked on small cases.

### What you need

- The whole of this volume, and in particular:
- complements and organized casework (C2.1), inclusion–exclusion (C2.2), bijections and double counting (C2.3);
- the pigeonhole principle, extremal arguments, invariants and bound-and-construction (C2.4);
- recurrences and states (C2.5, C2.6), conditional probability (C2.9), indicators and the law of total expectation (C2.10);
- graphs, trees and Euler's formula (C2.11).`
  },
  sections: {
    "C2.12.1": {
      body: String.raw`This section has no new theory. Everything in it is the pigeonhole principle and the averaging principle (C2.4.1), used on problems that do not say so.

### Objects, boxes and a reason

Every pigeonhole proof has three parts: the __objects__, the __boxes__, and the __reason__ two objects in one box give what is wanted. The boxes are almost never named in the problem. They are read off from the conclusion: "two with the same initials" makes the boxes the pairs of initials; "two at distance at most $1$" makes them regions of diameter at most $1$; "two scores that agree" makes them the possible scores. The hard part is the reason, and it is worth writing down before counting.

{{item:c-tags}}

{{item:ex-umd02}}

In that Example the boxes were not the scores on one problem but the pairs of scores on two problems, and the reason was the condition itself read backwards: two participants with the same pair would agree on two problems. When a condition says "not too many agreements", boxes made of partial information are the first thing to try.

### Regions and blocks

For points in a region, the boxes are pieces of the region, small enough that two points in one piece satisfy the conclusion. For numbers, the boxes are often blocks of consecutive integers, small enough that two numbers in one block are forbidden together.

{{fig:tri4}}

{{item:ex-lehigh17}}

{{item:ex-hmmt15}}

Both answers have two halves, as in Section C2.4.6: a configuration that does as well as claimed, and a pigeonhole bound that nothing does better. In {{ref:ex-lehigh17}} the cut of {{ref:fig:tri4}} gave the bound; in {{ref:ex-hmmt15}} the blocks of three did, and the residue class gave the construction. Neither half alone answers a "largest" or "smallest" question.

### Existence is not counting

The pigeonhole principle promises one box with two objects. It says nothing about how many such pairs there are, and a question that asks for "at least how many" needs more: the objects must be spread as evenly as possible.

{{item:c-pairs}}

The averaging principle turns a condition on every group of a given size into a bound on a single member, by looking at the group that is worst for that member.

{{item:ex-umd03}}

### When the answer is zero

A probability can be $0$ because the event is impossible, and proving impossibility is an existence question in disguise. Here the boxes are the squares that are hard to reach.

{{item:ex-knights}}

### Practice

{{item:p-bugs}}

{{item:p-langs}}

{{item:p-amc25}}

{{item:p-coprime}}`
    },
    "C2.12.2": {
      body: String.raw`This section also has no new theory. It uses the invariants and monovariants of Section C2.4.4 on processes that do not name them. Three habits make them easier to find.

### An invariant proves impossibility; a sequence of moves proves possibility

An invariant shows that a target cannot be reached. It never shows that one can. When a problem asks which of several targets are possible, the impossible ones need an invariant and the possible ones need an explicit construction.

{{item:c-board}}

### Finding the invariant

Write down what one move does to every simple quantity: the numbers of each kind of object, their sum, a weighted sum, a product, a remainder. A quantity that a move does not change, or changes in a fixed way, is the candidate. When a move takes $x$ and $y$ to a single new number, try to write the new number as a function of a quantity of $x$ and the same quantity of $y$.

{{item:ex-tokens}}

{{item:ex-umd11}}

{{item:c-absdiff}}

### Counting what can be reached

When every move can be undone, the configurations reachable from a start form a class, and two configurations are in the same class exactly when they agree on every invariant that the moves respect, provided enough invariants have been found. Counting the reachable configurations then becomes counting the configurations with the right invariants, a problem of the earlier chapters. Both halves are needed: the invariant shows that nothing outside the count is reachable, and a construction shows that everything in it is.

{{item:ex-hmmt23}}

{{item:ex-mbmt}}

### A quantity that can only move one way

A monovariant bounds a process from one side, and an extreme strategy usually shows the bound is reached. Finding the largest and the smallest possible outcome are then two separate problems, each with a bound and a construction.

{{item:ex-pumac17}}

### Practice

{{item:p-leo}}

{{item:p-lame}}

{{item:p-penny}}

{{item:p-nuts}}

{{item:p-beetles}}`
    },
    "C2.12.3": {
      body: String.raw`The methods of Chapters C2.1 to C2.10 are tools, and most problems can be done with more than one of them. The skill is to see quickly which one fits, and to be able to say why. The shape of the condition is the best guide.

| The condition says | Try first |
|---|---|
| "at least one", "some" | the complement (C2.1) |
| several properties joined by "or", or "none of" | inclusion–exclusion (C2.2) |
| a block that must not appear in a word | blocks and inclusion–exclusion (C2.2), or states (C2.6) |
| objects built step by step, the next choice depending on a little | a recurrence on states (C2.5, C2.6) |
| two families that look equally large | a bijection (C2.3) |
| "given that" | shrink the sample space (C2.9.1) |
| "expected number of" | indicators (C2.10.1) |
| random real numbers | a region and its area or volume (C2.9.4) |

The table suggests a first attempt; it does not decide. When two methods both apply, choose the one with fewer cases, and when time allows, do the problem both ways, which is the surest check there is.

### Direct or complementary

"At least one $3$ and at least one $7$" is two "at least one" conditions joined by "and". Their complements are joined by "or", and inclusion–exclusion counts an "or".

{{item:c-pie}}

{{item:ex-chmmc16}}

The lemma in that Example, that two rectangles are disjoint exactly when one of their shadows is, turned a two-dimensional question into two one-dimensional ones joined by "or". The same split works for boxes in space.

{{item:ex-amc16}}

### Conditions and Venn regions

A "given that" in a problem about overlapping properties is two problems in sequence: fill in the Venn diagram of Chapter C2.2 from the data, then condition on the right region.

{{item:ex-aime14}}

### Blocks

A forbidden block in a word is a property, "the block starts at position $i$". If two copies of the block cannot overlap, inclusion–exclusion over the copies is short.

{{item:ex-hmmt09}}

### Conditioning on a sum

A condition on the digit sum turns a random number into a random way to share a deficit among the digits. Count the outcomes in the condition first, then the favorable ones among them.

{{item:ex-amc25b}}

### Practice

{{item:p-hmmt20}}

{{item:p-amc12}}

{{item:p-smt21}}

{{item:p-cmimc17}}

{{item:p-hmmt14}}

{{item:p-aime05}}

{{item:p-aime04}}

{{item:p-penta}}`
    },
    "C2.12.4": {
      body: String.raw`A formula guessed from small cases is a conjecture until it is proved. Computing small cases is still the best way to find what to prove: it suggests the answer, shows where the difficulty lies, and catches a wrong guess early. This section is about the three steps together: __compute__ small cases carefully, __conjecture__, then __prove or refute__.

### A pattern that breaks

Put $n$ points on a circle, in general position: no three of the chords between them pass through one point inside the circle. Draw all the chords and count the regions of the disk. For $n=1,2,3,4,5$ the counts are $1,2,4,8,16$, and the guess $2^{n-1}$ is hard to resist. It is wrong.

:::theorem thm-regions | Regions of a disk cut by chords | ; chords of a circle; regions of a circle; Moser's circle problem
If $n\ge2$ points on a circle are in general position, the chords between them cut the disk into
$$\binom n4+\binom n2+1$$
regions.
:::

__Proof.__ Turn the drawing into a plane graph (C2.11.5). Its vertices are the $n$ points and the crossing points of chords. Four of the $n$ points determine exactly one crossing, of the two diagonals of the quadrilateral they span, and every crossing arises this way, so there are $n+\binom n4$ vertices.

The edges are the $n$ arcs of the circle between neighboring points, and the pieces of the chords. A chord crossed at $k$ points is cut into $k+1$ pieces. Each crossing lies on two chords, so the pieces number $\binom n2+2\binom n4$. In all,
$$E=n+\binom n2+2\binom n4.$$
The graph is connected, since the circle passes through every point and every crossing lies on a chord. When $n=2$, or when a chord joins neighboring points, two edges (an arc and a chord) join the same pair of vertices. The proof of Euler's formula in Section C2.11.5 applies unchanged, because two such edges form a closed curve, which is all the proof used of a cycle. So $V-E+F=2$, and
$$F=2-V+E=\binom n4+\binom n2+2.$$
One face is the outside of the circle; the rest are the regions of the disk. $\square$

{{fig:moser}}

{{item:c-regions}}

Five correct cases made the wrong guess convincing. The formula explains why: by Pascal's rule it equals $\binom{n-1}0+\binom{n-1}1+\dots+\binom{n-1}4$, the first five terms of the sum $2^{n-1}$, so the two agree exactly while $n-1\le4$ ({{ref:p-regbound}}). Small cases test a conjecture, and they also show how far the evidence reaches.

### No omissions, no repetitions

To prove that a count is exactly $N$, it is not enough to produce $N$ objects. The proof must show that every object is in the list and that none is listed twice: a bijection, or a classification into cases that are disjoint and exhaustive. For an extreme value, the two halves are a bound that every object obeys and one object that attains it ({{ref:fig:tri4}} showed both halves for a pigeonhole bound).

{{item:ex-hmmt05}}

{{item:ex-lehigh00}}

{{item:ex-duke12}}

### Testing on small cases

When a problem has a size in it, solve the same problem for small sizes by hand or by a careful list, and compare. A proposed answer that is wrong for $n=3$ is wrong, and a proposed method that gives the right answer for $n=2,3,4$ is worth trusting enough to look for its proof.

### Practice

{{item:p-rooks}}

{{item:p-gimy26}}

{{item:p-hmmt10}}

{{item:p-amc24}}

{{item:p-regbound}}`
    },
    "C2.12.5": {
      body: String.raw`This section is a laboratory. Each of its four problems is done twice, by methods from different chapters, and each answer is checked on a small case. The point is not the answers but the comparison: which method was shorter, which one generalized, and which one would have caught a mistake in the other.

### Inclusion–exclusion or a recurrence

Section C2.5.2 counted the colorings of a ring by a recurrence. The same count falls to inclusion–exclusion over the places where neighbors agree.

{{item:ex-ring}}

{{item:c-ring4}}

### A bijection

When the objects are strings and the question is about the places where a pattern starts or stops, mark those places. The marks often determine the string, and then counting strings is counting sets of marks.

{{item:ex-mulan}}

### Conditioning before expectation

When one random choice is made from the outcome of another, condition on the first. The law of total expectation (C2.10.2) splits the problem into a family of easy ones.

{{item:ex-bmt13}}

### A finite impossibility

Some existence questions have a small configuration at their heart, and the whole problem is to find it. Here the configuration is a $4\times4$ corner of a grid, and the argument is the pigeonhole idea of reading a condition backwards.

{{item:ex-sudoku}}

### Practice

{{item:p-follow}}

{{item:p-bananas}}

{{item:p-stick}}

{{item:p-magnets}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Any configuration can be asked three questions: how many, must one exist, and can one be built or improved; an extreme value needs a bound and a construction. A pigeonhole proof has objects, boxes and a reason, with the boxes read off the conclusion (partial information, regions, blocks, residues); the principle gives one pair, and "at least how many pairs" needs an even spread. An invariant proves impossibility and nothing else, and a construction proves possibility; when moves can be undone, the reachable configurations are counted by their invariants once each is shown to be reached. A monovariant bounds a process from one side, and an extreme strategy shows that the bound is reached. A guess from small cases is a conjecture: the regions of a disk cut by chords number $\binom n4+\binom n2+1$ ({{ref:thm-regions}}), which equals $2^{n-1}$ only for $n\le5$. An exact count has no omissions and no repetitions, and a method is checked on small cases before it is trusted.

### Signals to look for

- "Largest", "smallest", "at most how many": a bound and a construction, never one alone.
- "Must there be", "show that some": pigeonhole, with the boxes read off the conclusion. "At least how many pairs": an even spread, not the principle alone.
- "Can it reach", "is it possible": an invariant rules out, a construction rules in; counting the reachable configurations needs both.
- A process that must stop, or a best strategy: a monovariant, and an extreme strategy to show the bound is reached.
- "At least one": the complement. "Or": inclusion–exclusion. Objects built step by step: states. Two families that look equal: a bijection. "Given that": a smaller sample space. "Expected number": indicators. Check that the condition has the shape the method needs, not only the keyword.
- A pattern in a few cases: prove it before using it.

### Where this goes next

Suppose you split six people into two groups of three. Choosing the first group gives $20$ choices, and swapping the groups counts each split twice. Can you get the same answer without dividing? Name one person and choose that person's two partners in $\binom52=10$ ways. Each split now has exactly one description. Chapter C3.1 starts by asking how to find such a description when the number of repeats varies.

This chapter ends Volume II. Volume III takes each thread further: Ramsey's theorem for triangles and Mantel's edge bound grow out of the pigeonhole principle, threshold invariants out of the parity and coloring arguments, and the counting methods of this volume meet orbit counting with Burnside's lemma, harder generating functions and absorbing Markov chains. The problems will again carry no labels.

### Reference cards

- [[pigeonhole]] More objects than boxes, in existence problems.
- [[invariants-coloring]] Parity and other quantities that no move changes.
- [[monovariant]] A quantity that moves one way and must stop.
- [[bound-and-construct]] A bound and a construction that meets it.
- [[bijection-method]] Matching a set with one that is easier to count.
- [[total-expectation]] Expectation by conditioning on the first step or the cases.
- [[small-cases-pattern]] Small cases suggest a conjecture, which still needs a proof.`
  },
  items: {
    "open-mid": {
      kind: "checkpoint",
      q: String.raw`A __lattice point__ is a point with integer coordinates. What is the least $n$ such that among any $n$ lattice points there are two whose midpoint is also a lattice point?`,
      answer: "5", prompt: "Enter the least $n$.",
      solution: String.raw`The midpoint of $(a,b)$ and $(c,d)$ is a lattice point exactly when $a+c$ and $b+d$ are both even, that is, when $a\equiv c$ and $b\equiv d\pmod 2$ ({{ref:fig:open-mid}}). So sort lattice points by the parities of their coordinates: there are four classes, (even, even), (even, odd), (odd, even), (odd, odd).

The four points $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$ lie in different classes, so no two have a lattice midpoint, and $n\ge5$. Among any five lattice points, two lie in the same class by the pigeonhole principle, and their midpoint is a lattice point. So $n=5$.

{{fig:open-mid}}`
    },
    "c-tags": {
      kind: "checkpoint",
      q: String.raw`There are $2021$ people in a room, each with a name tag showing only their two initials, each chosen from the $26$ letters. What is the largest $x$ such that at least $x$ people are guaranteed to have identical name tags?`,
      choices: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$6$`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The boxes are the $26^2=676$ possible tags. Since $2\cdot676=1{,}352<2021$, some tag is worn by at least $\left\lceil\dfrac{2021}{676}\right\rceil=3$ people. Four is not guaranteed: $3\cdot676=2028\ge2021$, so the people can be spread with at most three per tag. The answer is $3$, (B).`
    },
    "ex-umd02": {
      kind: "example", slug: "2002-umd-hsmc-part-i-25",
      title: "Boxes made of partial information",
      solution: String.raw`Each participant has a triple of scores $(s_1,s_2,s_3)$ with each $s_i\in\{0,1,2,3\}$, and no two triples agree in two or more places.

__The bound.__ Put each participant in the box labeled by $(s_1,s_2)$. There are $16$ boxes. Two participants in one box agree on the first two problems, which is forbidden. So each box holds at most one participant, and there are at most $16$.

__The construction.__ Give the participant labeled $(a,b)$, for $a,b\in\{0,1,2,3\}$, the third score $c\equiv a+b\pmod4$. Two different labels $(a,b)\ne(a',b')$ agree in at most one of the first two places. If $a=a'$, then $b\ne b'$ and $a+b\not\equiv a'+b'$, so the third scores differ. If $b=b'$, the same. So any two of these $16$ participants agree in at most one place.

The largest number is $16$, (D).`
    },
    "ex-lehigh17": {
      kind: "example", slug: "2017-lehigh-math-contest-14",
      title: "Regions as boxes, and a configuration that meets the bound",
      solution: String.raw`__The bound.__ The segments joining the midpoints of the sides cut the triangle into four equilateral triangles of side $1$ ({{ref:fig:tri4}}). Five points in four pieces put two in one piece. Two points of an equilateral triangle of side $1$ (boundary included) are at most $1$ apart, since the farthest two points of a triangle are two of its vertices. So $k\ge1$.

__The construction.__ The center $G$ of the big triangle is at distance $\frac2{\sqrt3}\approx1.155$ from each vertex. Put three points very close to the three vertices, and two points very close to $G$ and to each other. Points near different vertices are nearly $2$ apart; a point near a vertex and a point near $G$ are more than $1$ apart if both are close enough; and the two points near $G$ are less than $1$ apart. So exactly one pair is within $1$.

The smallest possible $k$ is $1$.`
    },
    "ex-hmmt15": {
      kind: "example", slug: "2015-hmmt-november-general-5",
      title: "Blocks of consecutive numbers as boxes",
      solution: String.raw`__Which differences are forbidden.__ If $a-b=1$, then $1$ divides $a+b$. If $a-b=2$, then $a$ and $b$ have the same parity, $a+b$ is even, and $2$ divides it. So no two elements of $S$ differ by $1$ or $2$.

__The bound.__ Cut $\{1,\dots,2015\}$ into the $672$ blocks $\{1,2,3\},\{4,5,6\},\dots,\{2011,2012,2013\},\{2014,2015\}$. Two numbers in one block differ by $1$ or $2$, so each block holds at most one element of $S$, and $|S|\le672$.

__The construction.__ Take the $672$ numbers $\equiv1\pmod3$: $1,4,\dots,2014$. For two of them, $a-b$ is a multiple of $3$, while $a+b\equiv2\pmod3$ is not, so $a-b$ does not divide $a+b$.

The maximum is $672$.`
    },
    "c-pairs": {
      kind: "checkpoint",
      q: String.raw`Ten integers are given. Two of them are a __close pair__ if their difference is divisible by $3$. What is the least possible number of close pairs?`,
      answer: "12", prompt: "Enter the least number of close pairs.",
      solution: String.raw`Sort the numbers by their remainders modulo $3$; two numbers form a close pair exactly when they are in the same class. If the classes hold $a$, $b$, $c$ numbers, with $a+b+c=10$, there are $\binom a2+\binom b2+\binom c2$ close pairs.

Moving a number from a class of size $x$ to a class of size $y\le x-2$ changes the count by $\binom{y+1}2-\binom y2-\left(\binom x2-\binom{x-1}2\right)=y-(x-1)<0$. So the count is least when the sizes differ by at most $1$: $4,3,3$, which gives $6+3+3=12$. The pigeonhole principle alone only says that some class has at least $4$ numbers, so at least $6$ close pairs lie in one class.`
    },
    "ex-umd03": {
      kind: "example", slug: "2003-umd-hsmc-part-i-22",
      title: "Averaging over the worst group",
      solution: String.raw`Let the largest holder have a fraction $x$ of the shares, and look at the other $2002$ holders.

__The bound.__ Take the $1100$ of them with the fewest shares. They form a group of $1100$, so together they hold at least $\frac12$. Their average is at least $\frac1{2200}$, so the largest of them holds at least $\frac1{2200}$. Each of the remaining $902$ holders has at least as many shares as that one. So the other $2002$ hold at least $\frac12+\frac{902}{2200}=\frac{2002}{2200}$ in all, and
$$x\le1-\frac{2002}{2200}=\frac{198}{2200}=\frac9{100}.$$

__The construction.__ Give each of $2002$ holders $\frac1{2200}$ and the last one $\frac9{100}$. Any $1100$ holders hold at least $\frac{1100}{2200}=\frac12$, the least being $1100$ of the small holders.

The answer is $\frac9{100}$, (A).`
    },
    "ex-knights": {
      kind: "example", slug: "2002-hmmt-february-advanced-topics-1",
      title: "A probability that is zero because the event is impossible",
      solution: String.raw`We show that eight knights can never attack all $64$ squares, so the probability is $0$.

A knight attacks at most $8$ squares. A corner square, say $a1$, is attacked only from $b3$ and $c2$, and a knight on either of those squares attacks only $6$ squares. The four corners have eight such squares between them, all different. {{ref:fig:knights}} shows them. So if every corner is attacked, four of the eight knights (one for each corner, all on different squares) attack at most $6$ squares each, and the eight knights attack at most $4\cdot6+4\cdot8=56<64$ squares. Some square is not attacked, whatever the placement.

{{fig:knights}}

The probability is $0$.`
    },
    "p-bugs": {
      kind: "practice", slug: "2019-utah-state-math-contest-junior-20",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Cut the square into nine squares of side $\frac13$. Ten bugs in nine squares put two in one small square, and two points of a square of side $\frac13$ are at most its diagonal $\frac{\sqrt2}3\approx0.471$ apart. So two bugs are always less than $\frac12$ foot apart. {{ref:fig:bugs}} shows both halves of the argument.

None of the smaller distances is guaranteed: ten of the twelve points $\left(\frac i3,\frac j2\right)$ with $0\le i\le3$, $0\le j\le2$ are pairwise at least $\frac13$ apart, so "less than $\frac13$" can fail, and so can every smaller bound. The answer is __(A)__.

{{fig:bugs}}`
    },
    "p-langs": {
      kind: "practice", slug: "2024-amc-10b-12",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each student speaks a set of languages, all of the same size $k$, and the condition says that no student's set contains another's. Two different sets of the same size never contain one another, so the condition says only that the $100$ sets are different.

With $n$ languages there are $\binom nk$ sets of size $k$, so we need $\binom nk\ge100$ for some $k$. The largest binomial coefficients are $\binom84=70$ and $\binom94=126$. So $8$ languages are too few, and $9$ suffice: give the students $100$ different sets of $4$ of the $9$ languages. The least total is $9$, (A).`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-12a-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Finding $N$.__ The blocks $\{1,\dots,5\}$ and $\{6,\dots,10\}$ are disjoint runs of five, so a subset avoiding five consecutive integers misses at least one number from each, and $N\le11$. Leaving out $5$ and $10$ gives a subset of size $11$ with no five consecutive. So $N=11$.

__The probability.__ Choosing $11$ numbers is choosing the $2$ left out, $\binom{13}2=78$ ways. The left-out numbers $a<b$ must break every run of five: $a\le5$, $b-a\le5$ and $b\ge9$. Then $a\ge b-5\ge4$, so $a\in\{4,5\}$. For $a=4$, $b=9$; for $a=5$, $b\in\{9,10\}$. That is $3$ pairs, and the probability is $\frac3{78}=\frac1{26}$, (D).`
    },
    "p-coprime": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that among any $n+1$ numbers chosen from $\{1,2,\dots,2n\}$ there are two that are relatively prime. Show that $n$ numbers need not contain such a pair.`,
      solution: String.raw`Cut $\{1,\dots,2n\}$ into the $n$ pairs $\{1,2\},\{3,4\},\dots,\{2n-1,2n\}$. Among $n+1$ chosen numbers, two lie in one pair by the pigeonhole principle, and they are consecutive integers. Any common divisor of $m$ and $m+1$ divides their difference $1$, so they are relatively prime.

The $n$ even numbers $2,4,\dots,2n$ share the factor $2$, so no two of them are relatively prime. $\square$`
    },
    "c-board": {
      kind: "checkpoint",
      q: String.raw`The rows of an $8\times8$ board are $a$ to $h$ from top to bottom, and the columns $1$ to $8$ from left to right. Two squares are removed. Can the rest be covered by $31$ dominoes when the removed squares are (1) $1a$ and $8a$; (2) $1a$ and $8b$; (3) $1a$ and $8h$?`,
      choices: [String.raw`yes, yes, yes`, String.raw`yes, no, no`, String.raw`no, yes, no`, String.raw`no, no, yes`, String.raw`no, no, no`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Color the board like a chessboard ({{ref:fig:c-board}}). A domino covers one square of each color, so the two removed squares must have different colors. In (2) and (3) they have the same color: from $1a$ to $8b$ is $7$ columns and $1$ row, and from $1a$ to $8h$ is $7$ columns and $7$ rows, an even number of steps in each case. So (2) and (3) are impossible.

In (1) the colors differ, but that alone proves nothing: an invariant proves only impossibility, and a covering must be shown. The squares $2a$ to $7a$ take three horizontal dominoes, and each of the seven full rows $b$ to $h$ takes four. The answer is yes, no, no, (B).

{{fig:c-board}}`
    },
    "ex-tokens": {
      kind: "example", slug: "2013-amc-10b-17",
      title: "A remainder that never changes, and the last move",
      solution: String.raw`Let Alex hold $r$ red and $b$ blue tokens. The first booth changes $(r,b)$ by $(-2,+1)$ and the second by $(+1,-3)$.

__The invariant.__ Look for a combination $pr+qb$ that both booths change by a multiple of the same number. $3r+b$ changes by $-5$ at the first booth and by $0$ at the second, so $3r+b\pmod5$ never changes. It starts at $3\cdot75+75=300\equiv0$.

__The end.__ Exchanges stop when $r\le1$ and $b\le2$. Among these six pairs, $3r+b\equiv0\pmod5$ only for $(0,0)$ and $(1,2)$. The pair $(0,0)$ cannot occur: each exchange hands back a token, so after the last exchange Alex holds at least one. So the process ends at $(1,2)$.

__The count.__ The first booth lowers $3r+b$ by $5$ and the second does not change it, so the first booth is used $\frac{300-5}5=59$ times. In the same way $r+2b$ changes by $0$ at the first booth and by $-5$ at the second, from $225$ to $5$, so the second booth is used $44$ times. Each exchange gives one silver token: $59+44=103$, (E).`
    },
    "ex-umd11": {
      kind: "example", slug: "2011-umd-hsmc-part-i-25",
      title: "A product hidden in an operation",
      solution: String.raw`The operation factors: $x+y+xy+1=(x+1)(y+1)$. So if we add $1$ to every number on the board, each new number is the product of two numbers already there. The board starts, after adding $1$, with $2$ and $3$, so every number on it is of the form $2^a3^b$ less $1$.

Add $1$ to the five candidates: $1728=2^63^3$, $2304=2^83^2$, $2468=4\cdot617$, $3456=2^73^3$ and $7776=2^53^5$. Only $2468$ is not of the form $2^a3^b$, so $2467$ cannot be produced.

(The others can be: from $2$ and $3$, multiplying by $2$ or $3$ one factor at a time reaches every $2^a3^b$ with $a+b\ge1$, so every such number less $1$ appears.) The answer is __(C)__.`
    },
    "c-absdiff": {
      kind: "checkpoint",
      q: String.raw`The numbers $1,2,\dots,10$ are written on a board. A move erases two numbers $a$ and $b$ and writes $|a-b|$. After nine moves one number is left. Which of these could it be?`,
      choices: [String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$7$`, String.raw`$10$`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $|a-b|\equiv a+b\pmod2$, a move does not change the parity of the sum of the numbers. The sum starts at $55$, which is odd, so the last number is odd. That rules out (A), (B), (C) and (E).

The parity shows only what is impossible, so $7$ needs a sequence of moves. Pair $10,9$; $8,6$; $5,4$; $3,2$ to get $1,2,1,1$, leaving $1,7,1,2,1,1$. Then $2,1\to1$ leaves $7,1,1,1,1$; two moves $1,1\to0$ leave $7,0,0$; then $0,0\to0$ and $7,0\to7$. That is nine moves, and the answer is __(D)__.`
    },
    "ex-hmmt23": {
      kind: "example", slug: "2023-hmmt-february-combinatorics-3",
      title: "Counting the configurations that an invariant allows",
      solution: String.raw`__What never changes.__ The moves $HM\to MH$ and $MT\to TM$ move an $M$ past an $H$ or a $T$, and never change the order of the $H$'s and $T$'s among themselves. The move $TH\to HT$ would put an $H$ before a $T$ that was ahead of it, but it needs a $T$ immediately before an $H$. In $HHMMMMTT$, read with the $M$'s removed, the word is $HHTT$; as long as it stays $HHTT$, no $T$ precedes an $H$, so the third move is never possible and the word stays $HHTT$. So every reachable string is $HHTT$ with four $M$'s inserted.

__Everything allowed is reached.__ Such a string is fixed by the numbers $g_1,\dots,g_5\ge0$ of $M$'s in the five gaps of $HHTT$ (before the first $H$, between the $H$'s, between $H$ and $T$, between the $T$'s, after the last $T$), with $g_1+\dots+g_5=4$. Starting from $g_3=4$, an $M$ can move left past an $H$ ($HM\to MH$) and right past a $T$ ($MT\to TM$), so the four $M$'s can be sent one at a time to any gaps.

__The count.__ The number of solutions of $g_1+\dots+g_5=4$ is $\binom{8}{4}=70$ by stars and bars. So Richard can reach $70$ strings.`
    },
    "ex-mbmt": {
      kind: "example", slug: "2026-mbmt-upper-counting-8",
      title: "The grids that can be cleared",
      solution: String.raw`Write $g_{ij}$ for the entry in row $i$ and column $j$, rows and columns numbered $1$ to $5$.

__The invariant.__ For each $i,j\ge2$ consider the product $g_{ij}\,g_{i1}\,g_{1j}\,g_{11}$ of the four corners of a rectangle ({{ref:fig:sign-grid}}). Changing the signs of a row or a column changes two of these four entries or none, so the product never changes. In the all-$1$ grid every product is $1$, so a grid that can be cleared has all $16$ products equal to $1$.

{{fig:sign-grid}}

__The converse.__ Suppose all $16$ products are $1$. Change the sign of each row $i$ with $g_{i1}=-1$; now the first column is all $1$. Then change the sign of each column $j$ with $g_{1j}=-1$; now the first row is all $1$ too, and the first column is unchanged except $g_{11}$, which was already $1$. The products are still $1$, so every $g_{ij}=g_{ij}g_{i1}g_{1j}g_{11}=1$.

__The count.__ The entries of the first row and first column ($9$ of them) can be anything, and then each of the other $16$ entries is fixed by its product. So $2^9=512$ grids can be cleared.`
    },
    "ex-pumac17": {
      kind: "example", slug: "2017-pumac-division-a-number-theory-1",
      title: "A largest and a smallest outcome, each with a bound and a strategy",
      solution: String.raw`Each move replaces three numbers by one, so after $1008$ moves one number is left.

__The largest is $2017$.__ Bound: we show that at every moment, for every $t$, at most $2018-t$ numbers on the board are at least $t$. This holds at the start. Let a move erase $a\le b\le c$ and write $b+1$. If $b+1<t$, the count of numbers $\ge t$ does not go up. If $b\ge t$, then $b,c\ge t$ are erased and one number written, so the count goes down. If $b=t-1$, the count changes by $1-[c\ge t]$; it goes up only if $c=t-1$ too, and then $b$ and $c$ were two numbers $\ge t-1$ that are not $\ge t$, so before the move there were at most $(2018-(t-1))-2=2017-t$ numbers $\ge t$, and after it at most $2018-t$. So the final number $v$, with one number $\ge v$, satisfies $1\le2018-v$, and $v\le2017$.

Strategy: erase the three smallest numbers each time. The board goes $\{1,\dots,2017\}\to\{3,4,\dots,2017\}\to\{5,6,\dots,2017\}\to\cdots$, since erasing $k,k+1,k+2$ writes $k+2$, and ends at $\{2017\}$.

__The smallest is $3$.__ Bound: every number written is $1$ plus a median, and a median of three numbers that are all at least $1$, of which at most one is $1$ (only one $1$ was ever on the board, and a written number is at least $2$), is at least $2$. So the last number written is at least $3$.

Strategy: erase the three largest numbers each time. If the board is $\{1,\dots,j\}\cup\{y\}$ with $y>j$, erasing $j-1,j,y$ writes $j+1$, and the board becomes $\{1,\dots,j-2\}\cup\{j+1\}$, of the same form. It ends at $\{1,2,y\}$, and the last move writes $3$.

So $M-m=2017-3=2014$.`
    },
    "p-leo": {
      kind: "practice", slug: "2021-hmmt-february-combinatorics-1",
      answer: "169", prompt: "Enter the sum.",
      solution: String.raw`Consecutive numbers are in adjacent squares, which have different colors ({{ref:fig:checker5}}), so the colors alternate along $1,2,\dots,25$: the odd numbers are on one color and the even numbers on the other. There are $13$ odd numbers and $12$ even ones, and the center's color has $13$ squares, the other $12$. So the odd numbers are exactly on the center's color, and the sum is $1+3+\dots+25=13^2=169$, whatever the path. (A path exists: snake along the rows.)

{{fig:checker5}}`
    },
    "p-penny": {
      kind: "practice", slug: "2021-smt-general-5",
      answer: "4950", prompt: "Enter the least number of moves.",
      solution: String.raw`Adding a penny to $99$ stacks changes the differences between stacks exactly as taking a penny from the one stack left out would. Only the differences matter for "all equal", so think of each move as lowering the left-out stack by $1$ relative to the others.

Stack $k$ starts $k-1$ above stack $1$. For all to be equal, stack $k$ must be left out $k-1$ more times than stack $1$, so at least $k-1$ times, and the number of moves is at least $\sum_{k=1}^{100}(k-1)=\frac{99\cdot100}2=4{,}950$.

That many suffice: leave out stack $k$ exactly $k-1$ times, in any order. Stack $k$ then receives $4{,}950-(k-1)$ pennies and ends with $k+4{,}950-(k-1)=4{,}951$. So the least number of moves is $4{,}950$.`
    },
    "p-nuts": {
      kind: "practice", slug: "2026-amc-10a-25",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Suppose it takes $D$ days and every room ends with $T$ nuts. Room $i$ receives $T-i$ nuts, at most one a day, so $T-1\le D$ (room $1$ needs the most). The nuts collected total $18D=\sum_{i=1}^{20}(T-i)=20T-210$.

From $18D=20T-210$ and $D\ge T-1$: $20T-210\ge18T-18$, so $T\ge96$. Also $D=\frac{20T-210}{18}$ must be an integer, which needs $2T\equiv12\pmod{18}$, that is $T\equiv6\pmod9$. The least such $T$ is $96$, giving $D=\frac{1{,}710}{18}=95$.

$95$ days suffice. Each day Chris leaves out $2$ of the $20$ rooms, and room $i$ must be left out $D-(T-i)=i-1$ times, $190=2\cdot95$ omissions in all. Write the list of omissions in order: room $2$ once, room $3$ twice, and so on up to room $20$ nineteen times. On day $d$ leave out the rooms in places $d$ and $95+d$ of the list. These are two different rooms, since one room fills at most $19$ consecutive places. So the least number of days is $95$, (B).`
    },
    "p-lame": {
      kind: "practice", slug: "2024-hmmt-february-combinatorics-2",
      answer: "43", prompt: "Enter the maximum number of cells.",
      solution: String.raw`A lame king never stays in its column and moves at most one column sideways, so every move goes to a neighboring column. Number the columns $1$ to $7$ and the rows $1$ to $7$ from the top. The king starts in column $1$, and the columns it visits alternate between odd and even. The even columns $2,4,6$ have $21$ cells, so the path visits at most $21$ cells in even columns and at most $22$ in odd columns (one more, since it starts in an odd column). So at most $43$ cells are visited.

$43$ cells can be visited. Sweep columns $1$ and $2$ downward, row by row: $(1,1),(1,2),(2,1),(2,2),\dots,(7,1),(7,2)$, where each step is sideways or diagonally down. Step to $(7,3)$ and sweep columns $3$ and $4$ upward in the same way, ending at $(1,4)$; step to $(1,5)$ and sweep columns $5$ and $6$ downward, ending at $(7,6)$; then step to $(7,7)$. That is $14+14+14+1=43$ cells ({{ref:fig:lame}}), so the answer is $43$.

{{fig:lame}}`
    },
    "p-beetles": {
      kind: "practice", proof: true,
      problem: String.raw`A beetle sits on each square of a $5\times5$ board. At a signal every beetle crawls to a square that shares a side with its own. Prove that afterwards some square is empty.`,
      solution: String.raw`Color the board like a chessboard, with $13$ black squares (the corners' color) and $12$ white ({{ref:fig:checker5}}). A beetle moving to a neighboring square changes color. So the $12$ beetles on white squares move to black squares, and they occupy at most $12$ of the $13$ black squares. The other black squares receive no beetle from a white square, and none from a black square either, since beetles on black squares move to white. So at least one black square is empty. $\square$`
    },
    "c-pie": {
      kind: "checkpoint",
      q: String.raw`How many strings of $5$ digits (each $0$ to $9$, leading zeros allowed) contain at least one $3$ and at least one $7$?`,
      answer: "14670", prompt: "Enter the number of strings.",
      solution: String.raw`Count the complement. A string fails if it has no $3$ or has no $7$. By inclusion–exclusion the failures number $9^5+9^5-8^5$, so the strings wanted number
$$\begin{aligned}10^5-2\cdot9^5+8^5&=100000-118098+32768\\&=14670.\end{aligned}$$`
    },
    "ex-chmmc16": {
      kind: "example", slug: "2016-chmmc-individual-15",
      title: "A two-dimensional condition split by its shadows",
      solution: String.raw`A rectangle in the grid is a pair of intervals, its __shadows__: $[x_1,x_2]$ on the horizontal axis and $[y_1,y_2]$ on the vertical, with $x_1<x_2$ and $y_1<y_2$ chosen from the six grid lines $0,1,\dots,5$. There are $\binom62=15$ shadows on each axis.

__Lemma.__ Two closed rectangles are disjoint exactly when their horizontal shadows are disjoint or their vertical shadows are disjoint. If both pairs of shadows overlap, pick $x$ in both horizontal shadows and $y$ in both vertical ones; the point $(x,y)$ lies in both rectangles. If one pair of shadows is disjoint, no point lies in both.

__Disjoint intervals.__ Two disjoint closed intervals use four different grid lines $a<b<c<d$, as $[a,b]$ and $[c,d]$; so there are $\binom64=15$ unordered pairs of disjoint shadows on each axis.

__Inclusion–exclusion.__ Pairs of rectangles with disjoint horizontal shadows: choose the two horizontal shadows ($15$ ways, and they tell the rectangles apart), then a vertical shadow for each ($15^2$ ways): $15\cdot225=3375$. The same for vertical shadows. Pairs with both disjoint: $15$ ways for each axis, and $2$ ways to match the two horizontal shadows with the two vertical ones: $450$. So the disjoint pairs number
$$3375+3375-450=6300.$$`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-12a-23",
      title: "A complement, symmetry and a volume",
      solution: String.raw`Three lengths form a triangle of positive area exactly when the largest is less than the sum of the other two. So the complement is the union of the three events $z\ge x+y$, $y\ge x+z$, $x\ge y+z$.

These events overlap only where two of the numbers sum to the third and the remaining one is $0$, which has probability $0$. By symmetry they have the same probability, the volume of $\{z\ge x+y\}$ in the unit cube. That region of the cube is the tetrahedron with vertices $(0,0,0)$, $(0,0,1)$, $(1,0,1)$ and $(0,1,1)$ ({{ref:fig:tetra}}): a pyramid whose base is a right triangle of area $\frac12$ in the top face $z=1$ and whose apex is the origin, at height $1$ below it. Its volume is $\frac13\cdot\frac12\cdot1=\frac16$.

{{fig:tetra}}

The probability is $1-3\cdot\frac16=\frac12$, (C). The direct route, the volume of the region where all three triangle inequalities hold, has the same three pieces cut away; the complement makes them disjoint and equal.`
    },
    "ex-aime14": {
      kind: "example", slug: "2014-aime-ii-2",
      title: "Fill the Venn diagram, then condition",
      solution: String.raw`The seven regions of the diagram have probabilities $0.1$ for each "only one factor", $0.14$ for each "exactly two", $x$ for all three, and $n$ for none.

__All three.__ Given $A$ and $B$, the man is in "exactly $A$ and $B$" or "all three": $\frac{x}{x+0.14}=\frac13$, so $x=0.07$.

__None.__ The regions add to $1$: $n=1-3(0.1)-3(0.14)-0.07=0.21$.

__The condition.__ "Not $A$" is the four regions outside $A$: only $B$, only $C$, exactly $B$ and $C$, and none, with probability $0.1+0.1+0.14+0.21=0.55$. So the probability of none given not $A$ is $\frac{0.21}{0.55}=\frac{21}{55}$, and $p+q=76$.`
    },
    "ex-hmmt09": {
      kind: "example", slug: "2009-hmmt-february-combinatorics-3",
      title: "A forbidden block, by inclusion–exclusion",
      solution: String.raw`__All arrangements.__ The letters are $H,H,M,M,M,M,T,T$: $\frac{8!}{2!\,4!\,2!}=420$ arrangements.

__Copies of the block.__ Two copies of $HMMT$ cannot overlap, since no proper ending of $HMMT$ is a beginning of it. Arrangements with a marked copy: glue the block into one letter and arrange it with $H,M,M,T$: $\frac{5!}{2!}=60$. Arrangements with two copies: only $HMMTHMMT$, which was counted twice among the $60$. So by inclusion–exclusion $60-1=59$ arrangements contain the block.

The answer is $420-59=361$. The complement was the right choice: the direct count of arrangements avoiding the block would need cases on where each $H$ is followed by $MMT$.`
    },
    "ex-amc25b": {
      kind: "example", slug: "2025-amc-10b-22",
      title: "Condition on the digit sum, then count",
      solution: String.raw`__The condition.__ Seven digits sum to at most $63$, so a digit sum of $61$ means the digits fall short of $9$ by a total of $2$: one digit is $7$ and the rest $9$ ($7$ numbers), or two digits are $8$ and the rest $9$ ($\binom72=21$ numbers). That is $28$ equally likely numbers.

__Divisibility by $11$.__ The digits in places $1,3,5,7$ (from the left) and in places $2,4,6$ must have sums that differ by a multiple of $11$. With all digits $9$ the difference is $36-27=9$. If the shortfall is $d_o$ in the odd places and $d_e$ in the even places, with $d_o+d_e=2$, the difference is $9-d_o+d_e$, which is a multiple of $11$ only for $d_o=0$, $d_e=2$.

So the shortfall is all in the three even places: a $7$ there ($3$ ways) or two $8$'s there ($3$ ways). The probability is $\frac6{28}=\frac3{14}$, (A).`
    },
    "p-amc12": {
      kind: "practice", slug: "2012-amc-12b-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $Z$ be the set of sequences whose zeros are consecutive and $O$ those whose ones are consecutive. A sequence in $Z$ with $k\ge1$ zeros is fixed by where its block of zeros starts: $21-k$ ways; with no zeros, $1$ way. So $|Z|=1+\sum_{k=1}^{20}(21-k)=1+210=211$, and $|O|=211$ by symmetry.

A sequence in both is a block of zeros next to a block of ones: all zeros, all ones, or $0\cdots01\cdots1$ or $1\cdots10\cdots0$ with both blocks nonempty, $19$ ways each. So $|Z\cap O|=2+38=40$, and $|Z\cup O|=211+211-40=382$, (E).`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-general-18",
      answer: "23040", prompt: "Enter the number of seatings.",
      solution: String.raw`Read the condition as the official answer does: in each of the two fighting couples, the two partners may not sit side by side. Call the fighting couples $A$ and $B$, and use inclusion–exclusion on the events "the members of $A$ are adjacent" and "the members of $B$ are adjacent".

If the members of $A$ are adjacent, glue them into one block, in $2$ orders, and arrange $7$ blocks: $2\cdot7!=10{,}080$ seatings. The same for $B$. If both couples are adjacent: $2\cdot2\cdot6!=2{,}880$. So the allowed seatings number
$$\begin{aligned}&8!-2\cdot10{,}080+2{,}880\\&\qquad=40{,}320-20{,}160+2{,}880\\&\qquad=23{,}040.\end{aligned}$$`
    },
    "p-cmimc17": {
      kind: "practice", slug: "2017-cmimc-combinatorics-4",
      answer: "271", prompt: "Enter the number of pairs.",
      solution: String.raw`Describe a pair of pizzas $\{P,Q\}$ by where each topping goes: on $P$ only, on $Q$ only, on both, or on neither. The conditions say at most one topping is "both" and at least one is "neither".

__Ordered pairs.__ With no "both": $3^5$ assignments, less the $2^5$ with no "neither": $243-32=211$. With exactly one "both": $5$ choices for it, then $3^4-2^4=65$ for the rest: $325$. In all $536$ ordered pairs $(P,Q)$.

__Unordered.__ $P=Q$ means every topping is "both" or "neither", and at most one is "both": $1+5=6$ such pairs, each counted once among the ordered pairs; every other unordered pair is counted twice. So there are $\frac{536-6}2+6=271$ unordered pairs.`
    },
    "p-aime05": {
      kind: "practice", slug: "2005-aime-ii-2",
      answer: "79", prompt: "Enter $m+n$.",
      solution: String.raw`Fill the bags in turn. The first bag gets one of each type with probability $\frac{3\cdot3\cdot3}{\binom93}=\frac{27}{84}=\frac9{28}$. Given that, the second gets one of each from the remaining six (two of each type) with probability $\frac{2\cdot2\cdot2}{\binom63}=\frac8{20}=\frac25$. The third bag then has one of each. The probability is $\frac9{28}\cdot\frac25=\frac9{70}$, and $m+n=79$.`
    },
    "p-aime04": {
      kind: "practice", slug: "2004-aime-ii-2",
      answer: "441", prompt: "Enter $m+n$.",
      solution: String.raw`Terry's pair is two reds with probability $\frac{\binom{10}2}{\binom{20}2}=\frac{45}{190}$, two blues with the same probability, and one of each with probability $\frac{100}{190}$.

Given two reds, Mary takes two reds from $8$ reds and $10$ blues with probability $\frac{\binom82}{\binom{18}2}=\frac{28}{153}$; given one of each, she takes one of each from $9$ and $9$ with probability $\frac{81}{153}$. So the probability is
$$\begin{aligned}2\cdot\frac{45}{190}\cdot\frac{28}{153}+\frac{100}{190}\cdot\frac{81}{153}&=\frac{2{,}520+8{,}100}{29{,}070}\\&=\frac{118}{323},\end{aligned}$$
and $m+n=441$.`
    },
    "p-hmmt14": {
      kind: "practice", slug: "2014-hmmt-february-combinatorics-3",
      answer: "53/188", prompt: "Enter the probability.",
      solution: String.raw`Count strings by the number $k$ of $A$'s: $\binom5k3^{5-k}$ of them. For $k=2,3,4,5$ these are $270$, $90$, $15$, $1$. Given at least two $A$'s, the sample space has $376$ strings, of which $106$ have at least three. The probability is $\frac{106}{376}=\dfrac{53}{188}$.`
    },
    "p-hmmt20": {
      kind: "practice", slug: "2020-hmmt-november-general-4",
      answer: "8956", prompt: "Enter $100a+b$.",
      solution: String.raw`Count the $2^9=512$ grids in which no row is all heads and no column is all tails. Use inclusion–exclusion over the rows that are all heads, then count the columns.

If a set of $i$ rows is all heads, each column has $3-i$ free coins and already contains $i$ heads. For $i\ge1$ no column can be all tails, so the $2^{3(3-i)}$ fillings all avoid all-tails columns. For $i=0$, each column is free but must not be all tails: $7^3$ ways. So the grids with no all-head row and no all-tail column number
$$\begin{aligned}&7^3-\binom31 2^6+\binom32 2^3-\binom33 2^0\\&\quad=343-192+24-1=174.\end{aligned}$$
The probability is $\frac{174}{512}=\frac{87}{256}$, and $100a+b=8{,}956$.`
    },
    "p-penta": {
      kind: "practice", slug: "2021-fall-amc-10b-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the colorings of the $10$ segments with __no__ triangle of one color. At each vertex, the four segments must split $2$ and $2$: if three had the same color, say red, to $u,v,w$, then $uv$, $vw$, $uw$ would all be blue, or one of them red would complete a red triangle. So each color class is a graph on $5$ vertices in which every vertex has degree $2$ with no triangle, which means a single $5$-cycle (C2.11).

The red segments form a $5$-cycle, and then the blue ones form the complementary $5$-cycle, which also has no triangle ({{ref:fig:penta-cycles}}). There are $\frac{4!}2=12$ cycles through five labeled points, so $12$ colorings have no one-color triangle. The probability is $1-\frac{12}{1024}=\frac{253}{256}$, (D).

{{fig:penta-cycles}}`
    },
    "c-regions": {
      kind: "checkpoint",
      q: String.raw`Six points on a circle are in general position and all chords between them are drawn ({{ref:fig:moser}}). How many regions of the disk are there?`,
      answer: "31", prompt: "Enter the number of regions.",
      solution: String.raw`By {{ref:thm-regions}}, $\binom64+\binom62+1=15+15+1=31$, one fewer than $2^5=32$.`
    },
    "ex-hmmt05": {
      kind: "example", slug: "2005-hmmt-february-combinatorics-1",
      title: "Characterize, then count without omissions",
      solution: String.raw`__The worst answer sheet.__ Fix a key with $k$ answers "true". An answer sheet with five "true" and five "false" scores a point for each agreement. To score as little as possible, it puts its "true" answers on the key's "false" questions, $\min(5,10-k)$ of them, and its "false" answers on the key's "true" questions, $\min(5,k)$ of them. The rest agree. The lowest score is
$$\bigl(5-\min(5,10-k)\bigr)+\bigl(5-\min(5,k)\bigr)=|k-5|.$$

__The keys.__ The guarantee holds exactly when $|k-5|\ge4$: $k\in\{0,1,9,10\}$. Every key has exactly one value of $k$, so the keys are counted once each:
$$\begin{aligned}\binom{10}0+\binom{10}1+\binom{10}9+\binom{10}{10}&=1+10+10+1\\&=22.\end{aligned}$$`
    },
    "ex-lehigh00": {
      kind: "example", slug: "2000-lehigh-math-contest-40",
      title: "A bound from a chain, and equality",
      solution: String.raw`Small cases first: two numbers have one average, three numbers $0,1,2$ have three. The guess $2n-3$ fits.

__The bound.__ Order the numbers $a_1<a_2<\dots<a_n$. The averages
$$\tfrac{a_1+a_2}2<\tfrac{a_1+a_3}2<\dots<\tfrac{a_1+a_n}2<\tfrac{a_2+a_n}2<\dots<\tfrac{a_{n-1}+a_n}2$$
increase strictly, since each replaces one term by a larger one. There are $(n-1)+(n-2)=2n-3$ of them, all different, so $|A_S|\ge2n-3$.

__Equality.__ For $S=\{1,2,\dots,n\}$ every average of two distinct elements is one of $\frac32,2,\frac52,\dots,\frac{2n-1}2$, which are $2n-3$ numbers. So the least possible number is $2n-3$.`
    },
    "ex-duke12": {
      kind: "example", slug: "2012-duke-math-meet-individual-9",
      title: "A counting bound and a construction that fits exactly",
      solution: String.raw`__The bound.__ $A+B$ has at most $|A|\cdot|B|=n^2$ elements, and it must have $2013$. Since $44^2=1936<2013$, $n\ge45$.

__The construction.__ Write numbers in base $45$: $A=\{0,1,\dots,44\}$ gives the last digit, and $B=\{0,45,90,\dots,45\cdot43\}$ the rest. Then $A+B=\{0,1,\dots,45\cdot44-1\}=\{0,\dots,1979\}$, with $|B|=44$. Add one more element, $1968$, to $B$: it adds $1968,\dots,2012$. Now $|A|=|B|=45$ and $A+B=\{0,1,\dots,2012\}$ exactly, since the largest sum is $44+1968=2012$.

So the least $n$ is $45$.`
    },
    "p-gimy26": {
      kind: "practice", slug: "2026-girls-in-math-at-yale-individual-5",
      answer: "9900", prompt: "Enter $N+M$.",
      solution: String.raw`__The minimum.__ Order $A$ as $a_1<\dots<a_{99}$. The differences $a_1-a_{99}<a_1-a_{98}<\dots<a_1-a_1=0<a_2-a_1<\dots<a_{99}-a_1$ are $197$ different numbers, so $|A-A|\ge197$; and $A=\{1,\dots,99\}$ gives exactly the $197$ numbers $-98,\dots,98$. So $N=197$.

__The maximum.__ $A-A$ contains $0$ and at most $99\cdot98$ other differences $a_i-a_j$ with $i\ne j$, so $|A-A|\le9{,}703$. For $A=\{1,2,4,\dots,2^{98}\}$ all these differences are different: $2^i-2^j$ determines $i$ and $j$ (its binary form). So $M=9{,}703$, and $N+M=9{,}900$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10a-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Which block length suits both conditions, and how many elements of $S$ can such a block hold?`],
      solution: String.raw`Write the elements of $S$ in increasing order. Consecutive elements differ by at least $3$, and two odd elements by at least $7$.

__Ten consecutive numbers hold at most $3$.__ Four elements among $x,x+1,\dots,x+9$ would have to be exactly $x,x+3,x+6,x+9$, with all gaps $3$. Their parities alternate, so either $x$ and $x+6$ are both odd or $x+3$ and $x+9$ are; either way two odd elements differ by $6$, which is not allowed.

__The bound.__ $2024=10\cdot202+4$. The blocks $1$–$10$, $11$–$20$, …, $2011$–$2020$ hold at most $3$ each, and the last four numbers $2021$–$2024$ at most $2$, since their elements differ by at least $3$. So $|S|\le3\cdot202+2=608$.

__The construction.__ Take the numbers $\equiv1,4,8\pmod{10}$: $1,4,8,11,14,18,\dots$ up to $2018$, and then $2021$ and $2024$. Consecutive elements differ by $3$, $4$ or $3$, and the odd elements, $1,11,21,\dots,2021$, are $10$ apart. That is $3\cdot202+2=608$ elements, (C).`
    },
    "p-hmmt10": {
      kind: "practice", slug: "2010-hmmt-february-combinatorics-2",
      answer: "39", prompt: "Enter the number of integers.",
      solution: String.raw`The factorials that are at most $240$ are $0!=1$, $1!=1$, $2!=2$, $3!=6$, $4!=24$, $5!=120$. A sum of distinct ones is $a+b$ with $a\in\{0,1,2,3,4\}$ (from $0!,1!,2!$), $b\in\{0,6,24,30\}$ (from $3!,4!$) and $c\in\{0,120\}$ (from $5!$).

The values of $a+b$ are all different, since the values of $a$ are less than $6$: that is $5\cdot4=20$ values from $0$ to $34$. Adding $0$ or $120$ gives $40$ different numbers from $0$ to $154$, all at most $240$. Leaving out $0$, which is not positive, there are $39$.`
    },
    "p-rooks": {
      kind: "practice", slug: "2023-hmmt-november-general-5",
      answer: "14", prompt: "Enter the maximum $k$.",
      solution: String.raw`__The bound.__ Along a row, rooks that see each other must have different colors, so the colors alternate. A row with $b$ black rooks therefore holds at most $b+1$ white ones. Summing over the $8$ rows, $k\le6+8=14$.

__The construction.__ Put the black rooks on the diagonal at $(i,i)$ for $i=2,\dots,7$ (row, column). In each of rows $2$ to $7$ put a white rook on each side of the black one, at $(i,i-1)$ and $(i,i+1)$, and add white rooks at $(1,2)$ and $(8,7)$. Rows $2$ to $7$ read white, black, white, and rows $1$ and $8$ hold one rook. Column $j$ for $2\le j\le7$ holds a white rook in row $j-1$, the black one in row $j$ and a white rook in row $j+1$; columns $1$ and $8$ hold one white rook each. So every rook sees only rooks of the other color, and there are $12+2=14$ white rooks, so the maximum is $14$. {{ref:fig:rooks8}} shows the arrangement.

{{fig:rooks8}}`
    },
    "p-regbound": {
      kind: "practice", proof: true,
      problem: String.raw`Let $R(n)=\binom n4+\binom n2+1$ be the number of regions of {{ref:thm-regions}}. Prove that $R(n)=\binom{n-1}0+\binom{n-1}1+\binom{n-1}2+\binom{n-1}3+\binom{n-1}4$. Deduce that $R(n)=2^{n-1}$ for $1\le n\le5$ and $R(n)<2^{n-1}$ for $n\ge6$.`,
      solution: String.raw`By Pascal's rule $\binom n4=\binom{n-1}4+\binom{n-1}3$ and $\binom n2=\binom{n-1}2+\binom{n-1}1$, and $1=\binom{n-1}0$. Adding gives the identity.

The sum $2^{n-1}=\sum_{k=0}^{n-1}\binom{n-1}k$ has the same first five terms. For $n\le5$ every term has $k\le4$, so $R(n)=2^{n-1}$. For $n\ge6$ the term $\binom{n-1}5\ge1$ is in $2^{n-1}$ and not in $R(n)$, and the other extra terms are nonnegative, so $R(n)<2^{n-1}$. $\square$`
    },
    "ex-ring": {
      kind: "example",
      problem: String.raw`In how many ways can the $6$ sectors of a ring be colored with $4$ colors so that neighboring sectors have different colors? Answer by the recurrence of Section C2.5.2 and by inclusion–exclusion, and check both on a ring of $3$ sectors.`,
      title: "Ring colorings two ways",
      solution: String.raw`__By the recurrence.__ Section C2.5.2 gives $(k-1)^n+(-1)^n(k-1)$ colorings of a ring of $n$ sectors with $k$ colors: $3^6+3=732$.

__By inclusion–exclusion.__ Let $E_i$ be "sectors $i$ and $i+1$ agree", for the $6$ pairs of neighbors around the ring. Choose $j$ of the pairs to agree. If $j<6$, the chosen pairs glue the sectors into $6-j$ blocks (each agreement joins two neighboring blocks, and with $j<6$ no cycle is closed), and the blocks can be colored freely: $4^{6-j}$ colorings. If $j=6$, all sectors agree: $4$ colorings, not $4^0$. So
$$\sum_{j=0}^{5}(-1)^j\binom6j4^{6-j}+4=(4-1)^6-1+4=732,$$
using the binomial theorem for $(4-1)^6=\sum_{j=0}^6(-1)^j\binom6j4^{6-j}$, whose last term is $1$.

__Check.__ For $3$ sectors every coloring uses three different colors: $4\cdot3\cdot2=24$. The recurrence gives $3^3-3=24$; inclusion–exclusion gives $4^3-3\cdot4^2+3\cdot4-4=24$.

__Comparison.__ The recurrence needed a second count (rows with equal ends); inclusion–exclusion needed only the observation that the agreements close a cycle exactly when all of them are chosen. Both give the general formula: the same computation with $n$ and $k$ gives $(k-1)^n-(-1)^n+(-1)^nk$.`
    },
    "c-ring4": {
      kind: "checkpoint",
      q: String.raw`Check the formula on a small case by listing. In how many ways can a ring of $4$ sectors be colored with $3$ colors so that neighbors differ?`,
      answer: "18", prompt: "Enter the number of colorings.",
      solution: String.raw`Sectors $1$ and $3$ are not neighbors. If they have the same color ($3$ ways), sectors $2$ and $4$ each have $2$ choices: $12$. If they differ ($3\cdot2=6$ ways), sectors $2$ and $4$ must each take the third color: $6$. In all $18$, and the formula gives $2^4+2=18$.`
    },
    "ex-mulan": {
      kind: "example", slug: "2026-hmmt-november-theme-7",
      title: "Mark where the pattern changes",
      solution: String.raw`__The bijection.__ Record each soldier's choice as $R$ (points right) or $L$ (points left). The first soldier must point right and the last left, so the record is a word of length $10$ that begins with $R$ and ends with $L$; the $8$ middle letters are free and equally likely, $2^8=256$ words. Two neighbors point at each other exactly where the word has $R$ followed by $L$, which is where a run of $R$'s ends.

A word that begins with $R$ and ends with $L$ alternates runs $R,L,R,L,\dots,L$, and has as many $RL$'s as runs of $R$'s. With exactly $3$ runs of $R$'s it has $6$ runs, so $5$ places among the $9$ gaps between letters where the letter changes. Conversely, any $5$ of the $9$ gaps, with the first letter $R$, give such a word. So the words with exactly $3$ mutual pairs number $\binom95=126$.

The probability is $\frac{126}{256}=\dfrac{63}{128}$.

__Check.__ With $4$ soldiers, the words are $R??L$: $RRRL,RRLL,RLRL,RLLL$. One mutual pair for $3$ of them and two for $RLRL$. The bijection gives $\binom31=3$ words with one pair and $\binom33=1$ with two.

__Comparison.__ A direct count would place the three mutual pairs and then the soldiers between them, with cases on what neighbors a pair; the bijection turns the whole problem into choosing $5$ gaps.`
    },
    "ex-bmt13": {
      kind: "example", slug: "2013-bmt-discrete-math-8",
      title: "Condition on the first choice",
      solution: String.raw`__Conditioning.__ Let $K=f(22)$, uniform on $\{0,1,\dots,21\}$. Given $K=k\ge1$, $f(k)$ is uniform on $\{0,\dots,k-1\}$ with mean $\frac{k-1}2$; given $K=0$, $f(0)=0$. By the law of total expectation (C2.10.2),
$$\begin{aligned}E\bigl[f(f(22))\bigr]&=\frac1{22}\sum_{k=1}^{21}\frac{k-1}2\\&=\frac1{22}\cdot\frac{0+1+\dots+20}2\\&=\frac{105}{22}.\end{aligned}$$

__Check.__ For $f(f(3))$: $f(3)$ is $0,1,2$ with probability $\frac13$ each, and then $f$ gives $0$, $0$, or $0$ or $1$ equally. So $E=\frac13\cdot\frac12=\frac16$. The same computation for general $n$ gives $\frac{(n-1)(n-2)}{4n}$, which is $\frac16$ at $n=3$ and $\frac{105}{22}$ at $n=22$.

__Comparison.__ The unconditioned route lists all pairs $(f(22),f(f(22)))$ with their probabilities $\frac1{22}\cdot\frac1k$, a double sum that is the same computation in a worse order. The answer is $\dfrac{105}{22}$.`
    },
    "ex-sudoku": {
      kind: "example", slug: "2015-hmmt-november-theme-9",
      title: "A small configuration that cannot exist",
      solution: String.raw`"Each $3\times3$ subsquare" means every $3\times3$ block of adjacent cells, of which there are $49$. We show that no grid works.

__Sliding a block.__ In rows $1$–$3$, the blocks in columns $j$ to $j+2$ and $j+1$ to $j+3$ both contain $1,\dots,9$ and share two columns. So column $j$ and column $j+3$ hold the same three numbers in rows $1$–$3$. In particular columns $1$, $4$ and $7$ hold the same set $T$ of three numbers in rows $1$–$3$.

__Where a number goes.__ Let $v$ be the number in row $1$, column $1$. It lies in $T$, so it appears in rows $1$–$3$ of column $4$ and of column $7$, once each, and only once in each row. So $v$ is in row $1$ at column $1$, and in rows $2$ and $3$ at columns $4$ and $7$ in some order. In the same way, sliding blocks down columns $1$–$3$, $v$ is in column $1$ at row $1$, and in columns $2$ and $3$ at rows $4$ and $7$ in some order.

__The contradiction.__ The block of rows $2$–$4$ and columns $2$–$4$ then contains $v$ twice: once in column $4$ (in row $2$ or $3$) and once in row $4$ (in column $2$ or $3$) ({{ref:fig:sudoku}}). So no grid exists, and the answer is $0$.

{{fig:sudoku}}

__Comparison.__ A count of grids would have been hopeless; the answer came from one number and the cells it is forced into, all inside the $4\times4$ corner and the rows and columns through it.`
    },
    "p-follow": {
      kind: "practice",
      problem: String.raw`How many permutations of $1,2,\dots,6$ have no number immediately followed by the next larger number? Count them by inclusion–exclusion, and again by proving that their number $Q_n$ for $1,\dots,n$ equals $D_n+D_{n-1}$, where $D_n$ counts derangements.`,
      answer: "309", prompt: "Enter the number of permutations.",
      hints: [String.raw`For the second method, how do the inclusion–exclusion sums for $Q_n$ and $D_n$ differ? How is $\binom nj$ related to binomial coefficients with top $n-1$?`],
      solution: String.raw`__Inclusion–exclusion.__ The bad properties are "$i$ is immediately followed by $i+1$", for $i=1,\dots,n-1$. If $j$ of them hold, the numbers are glued into $n-j$ blocks, which can be arranged in $(n-j)!$ ways (C2.2). So
$$Q_n=\sum_{j=0}^{n-1}(-1)^j\binom{n-1}j(n-j)!,$$
and $Q_6=720-5\cdot120+10\cdot24-10\cdot6+5\cdot2-1=309$.

__Derangements.__ By inclusion–exclusion (C2.2), $D_n=\sum_j(-1)^j\binom nj(n-j)!$. Splitting $\binom nj=\binom{n-1}j+\binom{n-1}{j-1}$,
$$\begin{aligned}D_n&=Q_n+\sum_{j\ge1}(-1)^j\binom{n-1}{j-1}(n-j)!\\&=Q_n-\sum_{i\ge0}(-1)^i\binom{n-1}i(n-1-i)!\\&=Q_n-D_{n-1}.\end{aligned}$$
So $Q_n=D_n+D_{n-1}$, and $Q_6=D_6+D_5=265+44=309$.

__Check.__ For $n=3$: the permutations of $1,2,3$ avoiding $12$ and $23$ are $132$, $213$, $321$, three of them, and $D_3+D_2=2+1=3$.`
    },
    "p-bananas": {
      kind: "practice", slug: "2026-hmmt-november-general-3",
      answer: "35", prompt: "Enter the number of ways.",
      solution: String.raw`Eric eats $15$ bananas and buys at most $3$ bunches of $5$, so he buys exactly $3$, on mornings $1=d_1<d_2<d_3$ (without a bunch on the first morning he has nothing to eat that night). He survives night $t$ exactly when he has bought at least $t$ bananas by then, so $d_2\le6$ and $d_3\le11$.

So we count the pairs $2\le d_2\le6$, $d_2<d_3\le11$: $\sum_{d_2=2}^{6}(11-d_2)=9+8+7+6+5=35$.

__Check by a second count.__ Split by $d_3$. If $d_3\le6$, both $d_2$ and $d_3$ are among $2,\dots,6$: $\binom52=10$ pairs. If $7\le d_3\le11$, then $d_2$ is any of $2,\dots,6$: $5\cdot5=25$ pairs. Again $35$.`
    },
    "p-stick": {
      kind: "practice", slug: "2026-hmmt-february-combinatorics-4",
      answer: "63/256", prompt: "Enter the expected length.",
      solution: String.raw`During minute $m$ there are $m$ sticks, and the red stick is the one broken with probability $\frac1m$, in which case its length halves (the red endpoint stays on one half). Conditioning on the lengths so far, the expected red length after minute $m$ is the length before it times $\left(1-\frac1m\right)+\frac1m\cdot\frac12=\frac{2m-1}{2m}$. By the law of total expectation, after $5$ minutes
$$E=\frac12\cdot\frac34\cdot\frac56\cdot\frac78\cdot\frac9{10}=\frac{945}{3{,}840}=\frac{63}{256}.$$`
    },
    "p-magnets": {
      kind: "practice", slug: "2024-smt-discrete-6",
      answer: "8/5", prompt: "Enter the expected value.",
      solution: String.raw`The expression is a sum of terms: maximal runs of numbers joined by $\times$, each with the sign of the operation before it (the first run has sign $+$).

__Symmetry.__ Swapping every $+$ with $-$ is a bijection between arrangements. It keeps the runs and changes the sign of every run except the first. So by linearity the expected value is the expected value of the first run.

__The first run.__ The operations are a random arrangement of $+,+,-,-,\times,\times$. The first run is $1$ if the first operation is $+$ or $-$ (probability $\frac46$); it is $1\cdot2=2$ if the first is $\times$ and the second is not (probability $\frac26\cdot\frac45$); it is $1\cdot2\cdot3=6$ if the first two are $\times$ (probability $\frac26\cdot\frac15$). So
$$\begin{aligned}E&=\frac23\cdot1+\frac8{30}\cdot2+\frac2{30}\cdot6\\&=\frac{20+16+12}{30}\\&=\frac85.\end{aligned}$$`
    },
    "r-dominoes": {
      kind: "practice", slug: "2011-pumac-division-a-combinatorics-2",
      answer: "328", prompt: "Enter the number of patterns.",
      solution: String.raw`Look at the board column by column ({{ref:fig:r-dominoes}}). A vertical domino makes a column whose two squares differ ($2$ ways). Two horizontal dominoes stacked in columns $i,i+1$ make either two differing columns, a pattern a pair of vertical dominoes also gives, or columns $(c,c)$ and $(\bar c,\bar c)$ with both squares of a column alike ($2$ ways).

So a pattern is a sequence of units: a differing column ($2$ ways) or a pair of alike columns of opposite colors ($2$ ways). The decomposition is unique: reading from the left, an alike column must pair with the next column. If $a_n$ counts patterns of length $n$, then $a_n=2a_{n-1}+2a_{n-2}$ with $a_0=1$, $a_1=2$: $a_2=6$, $a_3=16$, $a_4=44$, $a_5=120$, $a_6=328$.

{{fig:r-dominoes}}`
    },
    "r-aime84": {
      kind: "practice", slug: "1984-aime-11",
      answer: "106", prompt: "Enter $m+n$.",
      solution: String.raw`Only the positions of the birches matter: all $\binom{12}5$ sets of positions are equally likely. The sets with no two adjacent number $\binom{12-5+1}5=\binom85=56$ (C2.3.1, gaps). So the probability is $\frac{56}{792}=\frac7{99}$, and $m+n=106$.`
    },
    "r-hmmt19": {
      kind: "practice", slug: "2019-hmmt-november-general-10",
      answer: "175", prompt: "Enter the expected number of paths.",
      solution: String.raw`There are $\binom{10}5=252$ paths, each through $11$ of the $36$ points ({{ref:fig:r-hmmt19}}). The expected number of paths through the random point is, by double counting the pairs (path, point on it), $\frac{252\cdot11}{36}=77$. So the expected number avoiding it is $252-77=175$.

{{fig:r-hmmt19}}`
    },
    "r-coins": {
      kind: "practice", slug: "2015-pumac-division-b-combinatorics-2",
      answer: "4", prompt: "Enter the least number of entries.",
      solution: String.raw`Entering $7$, $8$, $9$ changes the number of coins by $-4$, $+3$, $-5$. To go from $15$ to $4$ the changes must total $-11$. One entry cannot do it. Two entries give $-8$ (not allowed, same amount twice), $-1$, $-9$, $-2$, $+6$, $-10$; three give sums from $\{-4,3,-5\}$ none of which is $-11$ (check: $a$ copies of $-4$, $b$ of $3$, $c$ of $-5$ with $a+b+c=3$ give $-12,-5,-13,2,-6,-14,9,1,-7,-15$). Four entries: $-4+3-5-5=-11$. The order matters, since the machine needs enough coins and forbids repeats: $15\xrightarrow{9}10\xrightarrow{8}13\xrightarrow{9}8\xrightarrow{7}4$ works. The least number is $4$.`
    },
    "r-pumac14": {
      kind: "practice", slug: "2014-pumac-division-b-combinatorics-7",
      answer: "916", prompt: "Enter the largest size.",
      solution: String.raw`__A block of $11$.__ Among $11$ consecutive integers $x,\dots,x+10$, join two numbers if they differ by $4$ or $7$. Going $x\to x+4\to x+8\to x+1\to x+5\to x+9\to x+2\to x+6\to x+10\to x+3\to x+7\to x$, each step $+4$ or $-7$, visits all $11$ numbers in one cycle. A set with no two joined takes no two neighbors on an $11$-cycle, so at most $5$.

__The bound.__ $2014=11\cdot183+1$. Cut $1,\dots,2013$ into $183$ blocks of $11$: at most $5\cdot183+1=916$ elements, counting $2014$.

__The construction.__ Take the numbers $\equiv1,4,6,7,9\pmod{11}$. Differences within a residue pattern: $3,5,6,8,2,3,5,1,3,2$ and, across blocks, $11$ plus a difference of the pattern, none of which is $4$ or $7$ (a difference $4$ or $7$ would need two residues differing by $4$ or $7$ modulo $11$, and the pattern has none). The numbers up to $2014$ (note $2014\equiv1$) number $5\cdot183+1=916$.`
    },
    "r-aime10": {
      kind: "practice", slug: "2010-aime-ii-4",
      answer: "52", prompt: "Enter $m+n$.",
      solution: String.raw`There are $12\cdot11=132$ equally likely ordered pairs of different gates. Pairs at distance $d$ number $2(12-d)$, so the pairs within $4$ gates number $2(11+10+9+8)=76$. The probability is $\frac{76}{132}=\frac{19}{33}$, and $m+n=52$.`
    },
    "r-flora": {
      kind: "practice", slug: "2023-amc-12a-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $p_n$ be the probability of landing on $n$. Conditioning on the last jump before $n$, $p_n=\sum_{m=1}^n2^{-m}p_{n-m}$ with $p_0=1$. Then $p_1=\frac12$, and if $p_1=\dots=p_{n-1}=\frac12$,
$$\begin{aligned}p_n&=\frac12\left(\frac12+\frac14+\dots+\frac1{2^{n-1}}\right)+\frac1{2^n}\\&=\frac12\left(1-\frac1{2^{n-1}}\right)+\frac1{2^n}\\&=\frac12.\end{aligned}$$
So $p_{10}=\frac12$, (E).`
    },
    "r-hmmt22": {
      kind: "practice", slug: "2022-hmmt-november-general-8",
      answer: "678", prompt: "Enter the number of sets.",
      solution: String.raw`Draw an arrow $x\to2x\bmod16$. The arrows form a tree hanging from $0$ (C2.11.3): $8\to0$; $4,12\to8$; $2,10\to4$ and $6,14\to12$; and the odd numbers lead to $2,6,10,14$ in pairs. A set $S$ is allowed when it contains, with each element, everything on the path from it to $0$: a nonempty allowed set contains $0$ and is a subtree hanging from the root.

Let $g(v)$ count the allowed sets inside the part of the tree below $v$ that contain $v$: each child $c$ is either left out or contributes one of its $g(c)$ sets, so $g(v)=\prod_c(1+g(c))$. Odd numbers: $g=1$. $2,6,10,14$: $g=2\cdot2=4$. $4,12$: $g=5\cdot5=25$. $8$: $g=26\cdot26=676$. $0$: $g=1+676=677$. With the empty set, $678$.`
    },
    "r-jokers": {
      kind: "practice", slug: "2021-hmmt-november-general-6",
      answer: "1003", prompt: "Enter $100m+n$.",
      solution: String.raw`Mario ends holding one complete joker pair. By linearity, the expected number of complete pairs is $1+7p$, where $p$ is the probability that a given number pair, say $a,a$, is complete when he stops.

Only the relative order of $a,a$ and the four jokers $x,x,y,y$ matters. Among the $6$ equally likely orders of the jokers, $xxyy$ and $yyxx$ stop at the second joker and the other $4$ at the third. Independently, the positions of the two $a$'s among the six cards are equally likely, and both precede the $k$th joker with probability $\binom{k+1}2\big/\binom62$: $\frac3{15}$ for $k=2$ and $\frac6{15}$ for $k=3$. So
$$p=\frac13\cdot\frac15+\frac23\cdot\frac25=\frac13,$$
the expected number is $1+\frac73=\frac{10}3$, and $100m+n=1{,}003$.`
    },
    "r-elevator": {
      kind: "practice", slug: "2020-hmmt-november-theme-6",
      answer: "44", prompt: "Enter the number of arrangements.",
      solution: String.raw`Two lit patterns look the same exactly when one is a translate of the other ({{ref:fig:r-elevator}}). Classify a pattern by its bounding box, $h$ rows by $w$ columns with $h\le3$, $w\le2$; the pattern is a subset of that box meeting all four sides, and different subsets of one box look different.

$1\times1$: $1$. $1\times2$ and $2\times1$: $1$ each. $3\times1$: the ends lit, the middle free: $2$. $2\times2$: subsets meeting both rows and both columns: the two diagonals, four sets of three, and all four: $7$. $3\times2$: by inclusion–exclusion over the four sides, $64-48+21-6+1=32$.

In all $1+1+1+2+7+32=44$.

{{fig:r-elevator}}`
    },
    "r-subsets": {
      kind: "practice", proof: true,
      problem: String.raw`Ten different two-digit numbers are given. Prove that two disjoint nonempty sets of them have the same sum.`,
      solution: String.raw`There are $2^{10}-1=1023$ nonempty sets of the ten numbers. Each sum is at most $90+91+\dots+99=945$, so the sums take at most $945$ values. By the pigeonhole principle two different sets $X\ne Y$ have the same sum. Remove their common elements: $X\setminus Y$ and $Y\setminus X$ are disjoint and still have equal sums. Neither is empty: if $X\setminus Y$ were empty, then $X\subseteq Y$, and equal sums of positive numbers would force $X=Y$. $\square$`
    },
    "r-tiles": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that a $10\times10$ board cannot be covered by $25$ tiles of size $1\times4$.`,
      solution: String.raw`Number the rows and columns $0$ to $9$ and give the square $(i,j)$ the color $(i+j)\bmod 4$ ({{ref:fig:tiles4}}). Four squares in a row or a column have four consecutive values of $i+j$, so every tile covers one square of each color, and a covering would use $25$ squares of each color.

{{fig:tiles4}}

Count color $1$. Among $0,\dots,9$ there are $3$ numbers $\equiv0$, $3$ numbers $\equiv1$, $2$ numbers $\equiv2$ and $2$ numbers $\equiv3$. The squares with $i+j\equiv1$ number $3\cdot3+3\cdot3+2\cdot2+2\cdot2=26\ne25$. So no covering exists. $\square$`
    },
    "ch-gcd": {
      kind: "practice", slug: "2026-hmmt-february-algebra-and-number-theory-6",
      answer: "3840", prompt: "Enter the number of divisors.",
      hints: [String.raw`For each prime $p$, what happens to the list of exponents of $p$ in the numbers on the board?`],
      solution: String.raw`__An invariant.__ For a prime $p$, $\gcd(a,b)$ and $\operatorname{lcm}(a,b)$ carry the smaller and the larger of the exponents of $p$ in $a$ and $b$. So the multiset of exponents of $p$ over the board never changes.

__The process ends.__ Since $\gcd\cdot\operatorname{lcm}=ab$ and $\gcd\le\min$, $\operatorname{lcm}\ge\max$, a move that changes the board raises the sum of the numbers, and the numbers all divide a fixed number, so this happens finitely often.

__The end.__ Mark stops when every pair $a,b$ has $\{\gcd,\operatorname{lcm}\}=\{a,b\}$, that is, one divides the other. Then the board is a chain, and the $i$th smallest number has, for every $p$, the $i$th smallest exponent of $p$.

__The $2026$th smallest.__ Among $1,\dots,2100$ there are $\left\lfloor\frac{2100}{p^j}\right\rfloor$ numbers with exponent of $p$ at least $j$. The $2026$th smallest exponent is at least $j$ exactly when fewer than $2026$ exponents are below $j$, that is, $\left\lfloor\frac{2100}{p^j}\right\rfloor\ge75$, or $p^j\le28$. So the exponent of $p$ is the number of powers $p^j\le28$: $4$ for $2$ ($2,4,8,16$), $3$ for $3$ ($3,9,27$), $2$ for $5$, and $1$ for each of $7,11,13,17,19,23$. The number is $2^4\,3^3\,5^2\cdot7\cdot11\cdot13\cdot17\cdot19\cdot23$, with $5\cdot4\cdot3\cdot2^6=3840$ divisors.`
    },
    "ch-cosmic": {
      kind: "practice", slug: "2025-pumac-division-a-combinatorics-5",
      answer: "2115", prompt: "Enter the sum.",
      hints: [String.raw`A flip changes two neighboring places. What quantity, comparing places of different parity, does it leave unchanged?`],
      solution: String.raw`__The invariant.__ A flip changes two neighboring places, one odd and one even, in the same way. So $\delta=$ (number of $1$'s in odd places) $-$ (number in even places) never changes. For $1111000$, $\delta=2-2=0$.

__Every balanced string is reached.__ Moves can be undone, so it is enough to bring every string with $\delta=0$ to $0000000$. A $1$ followed by two $0$'s can jump: $100\to111\to001$. While any $1$ remains, $\delta=0$ puts $1$'s in places of both parities, so reading the $1$'s from left to right, two consecutive ones sit in places of different parity. The number of $0$'s between them is then even, so the left one jumps right, two places at a time, until the two are neighbors, and $11\to00$ removes both. Repeat.

__The sum.__ The balanced strings have $k$ ones in the $4$ odd places and $k$ in the $3$ even ones: $\sum_k\binom4k\binom3k=35$ strings. A given odd place holds a $1$ in $\sum_k\binom3{k-1}\binom3k=15$ of them, and a given even place in $\sum_k\binom4k\binom2{k-1}=20$. The odd places carry the values $64,16,4,1$ and the even ones $32,8,2$, so the sum is $15\cdot85+20\cdot42=2115$.`
    },
    "ch-mmaths": {
      kind: "practice", slug: "2015-mmaths-individual-11",
      answer: "11", prompt: "Enter $n$.",
      hints: [String.raw`Is there a coloring of the coins with three colors in which every move turns one coin of each color? What does a move then do to the numbers of heads of each color?`, String.raw`For the converse, which small triangles can be turned over completely? How is a triangle with $n+3$ coins on a side related to one with $n$?`],
      solution: String.raw`__Necessity.__ Color the coin in row $r$ and place $c$ with color $(c-2r)\bmod3$; three mutually adjacent coins get three different colors ({{ref:fig:coins-tri}}). A move turns one coin of each color, so it changes each color's number of heads by $\pm1$, and the parities of the differences between these numbers never change. At the start the heads are the color classes; at the end there are none. So the three classes must have sizes of the same parity. For $n\equiv1\pmod3$ the sizes are $t+1,t,t$, and the goal is impossible. For $n\equiv0,2\pmod3$ the three sizes are equal.

{{fig:coins-tri}}

__Sufficiency for $n\equiv0,2$.__ Turning the coins of a triangle with $2$ on a side takes one move; a triangle with $3$ on a side takes four moves (its four small triangles), which turn the corners once and the middles three times. Now a triangle with $n+3$ on a side is one with $n$ on a side above three more rows, of $n+1$, $n+2$ and $n+3$ coins. Cut a triangle with $3$ on a side from the left end of the three rows. What remains is a band three rows deep and $n$ coins long, each row starting one place further right than the row above; call the three coins that lie directly under one another, each one place to the right of the one above it, a column. Two neighboring columns split into two triangles of $3$ coins (the top two coins of the left column with the top coin of the right one, and the rest), and three neighboring columns split into a triangle with $3$ on a side and a triangle of $3$ coins. Since $n\ge2$ is a sum of $2$'s and $3$'s, the band, and so the three new rows, can be turned. By induction from $n=2$ and $n=3$, every $n\equiv0,2\pmod3$ works.

The good values are $2,3,5,6,8,9,11,\dots$, and the seventh is $11$.`
    },
    "ch-umd05": {
      kind: "practice", slug: "2005-umd-hsmc-part-i-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      hints: [String.raw`How many skaters can share the first places, and what places can such a skater receive?`],
      solution: String.raw`A skater who receives a first place receives only places $1$ to $4$, so at most $4$ skaters share the $9$ first places. Let $k$ skaters share them.

- $k=1$: that skater has sum $9$.
- $k=2$: one of them has at least $5$ first places, and the rest of their places are at most $4$: sum at most $5+4\cdot4=21$.
- $k=3$: each judge gives the three of them three different places from $1$ to $4$, including $1$, so at most $1+3+4=8$ in all. Their sums total at most $72$, and the smallest is at most $24$.
- $k=4$: each judge gives them exactly $1,2,3,4$, so their sums total $90$, and the smallest is at most $22$.

So $c_1\le24$. It is reached: let $A,B,C$ take places $(1,4,3)$ from judges $1$–$3$, $(3,1,4)$ from judges $4$–$6$ and $(4,3,1)$ from judges $7$–$9$, each summing to $24$; let $D$ take place $2$ from judges $1$–$4$ and $5$ from the rest, and $E$ the other way round, with sums $33$ and $30$; and let the other skaters take places $6$ to $20$ the same way from every judge. Every skater's places are within $3$ of each other, and the smallest sum is $24$, (E).`
    },
    "ch-aime87": {
      kind: "practice", slug: "1987-aime-13",
      hints: [String.raw`During one pass, when does a term keep moving to the right, and when does it stop?`],
      answer: "931", prompt: "Enter $p+q$.",
      solution: String.raw`In one bubble pass, a term moves right exactly while it is larger than the term it is compared with, and it is the largest term seen so far while it moves.

So the term starting at place $20$ ends at place $30$ exactly when: it is larger than $r_1,\dots,r_{19}$ (so that when its turn comes it is carried along; if a larger earlier term existed, that term would be the one carried past place $20$); it is larger than $r_{21},\dots,r_{30}$ (so it is carried to place $30$); and it is smaller than $r_{31}$ (so it stops there). In other words, among $r_1,\dots,r_{31}$ the largest is $r_{31}$ and the second largest is $r_{20}$.

All orders of $r_1,\dots,r_{31}$ are equally likely, so this has probability $\frac1{31}\cdot\frac1{30}=\frac1{930}$, and $p+q=931$.`
    },
    "ch-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-23",
      answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Can you find many numbers from $1$ to $16$ that are relatively prime to each other? If $A$ contains one of them, $x$, what can you say about the elements of $A$ that are relatively prime to $x$?`],
      solution: String.raw`__A large set.__ The $8$ even numbers together with $3,9,15$: $11$ numbers. Among any three of them, two are even or two are multiples of $3$.

__A lemma.__ A set of numbers from $1$ to $16$ in which every two have a common factor has at most $8$ elements: consecutive numbers are relatively prime, so it takes at most one number from each of the pairs $\{1,2\},\{3,4\},\dots,\{15,16\}$.

__The bound.__ The numbers $1,5,7,11,13$ are pairwise relatively prime. If $A$ contains none of them, $A$ lies among the other $11$ numbers. If $A$ contains one of them, $x$, then any two elements of $A$ that are both relatively prime to $x$ must share a factor, or with $x$ they would make three pairwise relatively prime numbers. By the lemma at most $8$ elements of $A$ are relatively prime to $x$. The numbers other than $x$ that share a factor with $x$ are none for $x=1,11,13$, only $14$ for $x=7$, and $10,15$ for $x=5$. So $|A|\le1+8+2=11$.

The largest size is $11$, (C).`
    }
  },
  review: { title: "Review Problems", items: ["r-dominoes", "r-aime84", "r-hmmt19", "r-coins", "r-pumac14", "r-aime10", "r-flora", "r-hmmt22", "r-jokers", "r-elevator", "r-subsets", "r-tiles"] },
  challenge: { title: "Challenge Problems", items: ["ch-cosmic", "ch-umd05", "ch-umd14", "ch-mmaths", "ch-aime87", "ch-gcd"] },
  marks: { hard: ["r-tiles", "ch-umd05", "ch-aime87", "ch-gcd"], veryHard: ["ch-mmaths"] }
};
