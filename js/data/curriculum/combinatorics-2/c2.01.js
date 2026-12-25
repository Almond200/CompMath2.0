// New curriculum, Combinatorics & Probability II, Chapter C2.1: Enumeration Basics (combinatorics-2/C2.1).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.1.md (batch plan:
// curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/c2_01.py; the figures by figures/c2_01.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.1"] = {
  title: "Enumeration Basics",
  opening: {
    body: String.raw`Many counting problems have no formula waiting for them. The objects must be listed, or at least organized as if they were being listed, and the danger is always the same: an object counted twice, or an object missed. Try a small one.

{{item:open-coins}}

A list made in no particular order is hard to check. The list in the solution is ordered: first by the number of quarters, then by the number of dimes, then by nickels, and the pennies are then forced. Each way of making change appears in exactly one place, so nothing is repeated, and every place in the order is visited, so nothing is missed. This chapter is about choosing such an order.

Section C2.1.1 orders lists like a dictionary and finds the position of an object without writing the list. Section C2.1.2 draws the choices as a tree when each choice depends on the earlier ones. Section C2.1.3 counts the pieces of a figure by sorting them by size, shape and position, or forgets the shape and keeps only the connections. Section C2.1.4 splits a problem into cases that do not overlap and decides which choice to make first. Section C2.1.5 counts how often a digit is written, one position at a time.

In Chapter C1.1 you could check a short list by crossing out repeats. What makes a long list safe to count? For instance, a choice of two different numbers from $1$ through $10$ has a unique smaller member. Give each pair to that member and the rows have lengths $9,8,\ldots,1$. Every pair has a row, and none can occur in two rows. Look for the feature that plays the same role in the coin list.

### What you need

- Lists, the addition and multiplication principles, and systematic enumeration (C1.1).
- Permutations and combinations, $\binom nk$ and its meaning as a number of subsets (C1.2).
- Complementary counting (C1.3.4), and the count $2^n$ of subsets of an $n$-element set (C1.1.4).`
  },
  sections: {
    "C2.1.1": {
      body: String.raw`A dictionary puts words in order by their first letter, then, among words with the same first letter, by the second, and so on. The same rule orders any strings of symbols once the symbols themselves are ordered.

:::definition def-lex | Lexicographic order | ; lexicographic order; dictionary order
Strings of the same length are in __lexicographic order__ when they are sorted by their first symbol, then by the second among strings that agree in the first, and so on.
:::

The permutations of $1,2,3$ in lexicographic order are
$$123,\ 132,\ 213,\ 231,\ 312,\ 321.$$
The list falls into blocks by the first symbol, each block of size $2!=2$; within a block, the rest is again a list of permutations in lexicographic order. For numbers with the same number of digits, lexicographic order is just increasing order. That is why it is the natural order for a list of numbers.

### Finding a position without the list

The blocks make it possible to find the position of a given entry in a long list, or the entry at a given position, without writing the list. Each step asks how many entries come before the current block.

{{item:ex-rankof}}

Running the same count the other way finds the entry at a given position: divide the position by the block sizes, largest first.

{{item:c-rank}}

### Increasing digits

A number whose digits strictly increase from left to right is decided by its set of digits: there is only one increasing order. Conversely, each nonempty set of digits from $1$ to $9$ gives such a number. The number $0$ cannot be a digit, since it would have to come first.

:::theorem thm-increasing | Increasing strings are subsets | ; increasing digits; subsets and increasing strings
A string of distinct symbols in increasing order corresponds to exactly one set of symbols, and every set gives exactly one such string. So the number of increasing strings of length $k$ from $n$ ordered symbols is $\binom nk$.
:::

The same holds for decreasing strings, and there $0$ may be used: it comes last.

{{item:ex-aime92}}

{{item:c-dec}}

The correspondence needs the digits to be different. If repeats are allowed, it fails.

{{item:c-nondec}}

The order of the list helps again when we need a particular member. Increasing numbers listed from smallest to largest are their digit sets in lexicographic order, so the blocks are counted with binomial coefficients.

{{item:ex-ahsme97}}

### Practice

{{item:p-smt14}}

{{item:p-amc17}}

{{item:p-arml11}}

{{item:p-ahsme90}}

{{item:p-amc23}}`
    },
    "C2.1.2": {
      body: String.raw`When each choice depends on the choices already made, draw them as a __tree__: the root is the start, each branch is a possible next choice, and each path from the root to a leaf is one complete outcome. Three rules make a tree useful rather than merely large.

- __Multiply only when the branching is uniform.__ If every node at one level has the same number of branches, the counts multiply. If not, add over the branches.
- __Prune.__ A branch that cannot be completed is cut at once, before it is expanded.
- __Merge nodes that are alike.__ Two nodes from which the future looks the same (the same last letter, the same remaining digits) have the same number of completions. Count one and reuse it.

{{item:c-tree}}

The order in which the choices are made is up to us, and it decides how uniform the branching is. Start where the restriction is tightest.

{{item:ex-amc12}}

{{item:ex-amc19}}

Merging alike nodes is the seed of the recursive counting in Chapter C2.5: there, the number of completions from a node is given a name and an equation.

### Practice

{{item:p-amc25}}

{{item:p-hmmt07}}

{{item:p-hmmt12}}

{{item:p-amc22}}`
    },
    "C2.1.3": {
      body: String.raw`Counting the triangles in a picture, or the squares in a grid, is enumeration of geometric objects. Looking at the picture and counting is unreliable; sort the objects instead.

- __By size.__ Count the smallest pieces, then the pieces made of two of them, and so on.
- __By shape and orientation.__ Upright squares, then tilted ones; triangles pointing up, then down.
- __By position.__ Fix a type and count where it can sit, for example by its lower left corner.
- __By the lines that bound it.__ An upright rectangle in a grid is chosen by two of the vertical lines and two of the horizontal lines.

The last rule says that a grid with $m+1$ vertical and $n+1$ horizontal lines has $\binom{m+1}2\binom{n+1}2$ upright rectangles. Squares are counted by size: a $k\times k$ square fits in $(m+1-k)(n+1-k)$ positions.

{{item:c-squares}}

{{item:ex-ahsme95}}

Squares whose sides are not upright are easy to miss. Sort them by the smallest upright box that contains them ({{ref:fig:tilted}}).

{{fig:tilted}}

{{item:ex-tilted}}

### Reducing a figure to its connections

Sometimes the shape of a figure does not matter at all, only which parts are joined. A route through a figure, for example, depends only on which points are connected and in which direction it may go. Redraw the figure as points and segments, sort the points into levels if the moves allow it, and count on that.

{{item:ex-aime16}}

The same reduction works for a figure drawn flat. In {{ref:fig:routes}} there is no level to sort by, since a route may move in any direction, so the count follows the first step and uses the symmetry of the figure.

{{fig:routes}}

### Practice

{{item:p-paths}}

{{item:p-amc04}}

{{item:p-amc19l}}

{{item:p-amc01}}

{{item:p-amc16}}

{{item:p-hmmt06}}

{{item:p-umd08}}`
    },
    "C2.1.4": {
      body: String.raw`A single condition is usually counted by a formula. Several conditions together need cases. A good split has three properties:

- the cases do not overlap, so their counts may be added;
- together they cover everything, so nothing is missed;
- inside each case, the remaining choices are uniform, so a formula counts them.

Two habits make the split good. Make the most restricted choice first: then the later choices have the same number of options in every case. And when a condition is geometric or verbal, translate it into arithmetic before splitting.

{{item:c-odd}}

{{item:ex-tri}}

The cases in {{ref:ex-tri}} were the patterns of equal digits: all three equal, two equal, or all different. Patterns of repetition are the most common split for digit problems, because each pattern has its own number of arrangements.

{{item:ex-aime83}}

### Practice

{{item:p-amc05}}

{{item:p-amc07}}

{{item:p-ahsme82}}

{{item:p-lehigh18}}

{{item:p-aime93}}

{{item:p-amc26}}`
    },
    "C2.1.5": {
      body: String.raw`Two different questions sound alike: how many numbers contain a digit $7$, and how many times is the digit $7$ written? The first counts numbers; the second counts occurrences, and a number such as $777$ contributes three. Both are counted one position at a time.

For numbers that contain a digit, the complement is usually simpler: count the numbers that avoid it, position by position, and subtract. The first position is special, since it cannot be $0$.

For occurrences, it pays to make every position look alike. Try the smallest case first.

{{item:c-tens}}

So pad the numbers with leading zeros. The strings $000$ to $999$ are all $1000$ strings of three digits, and in each position each digit appears in exactly $100$ of them.

:::theorem thm-positions | Digits in each position | ; digit occurrences; position counting
Among all $10^k$ strings of $k$ digits, each digit appears exactly $10^{k-1}$ times in each position, so $k\cdot10^{k-1}$ times in all.
:::

__Proof.__ Fix a position and a digit. The other $k-1$ positions can be filled in $10^{k-1}$ ways. $\square$

The padding zeros are the only difference between the strings and the numbers. They affect the count of the digit $0$ and nothing else.

{{item:c-ones}}

{{item:c-zeros}}

{{item:ex-amc17}}

The same position-by-position count gives sums. A digit in the hundreds place is worth $100$ times the digit, so the sum of a list of numbers is the sum, over positions, of the place value times the total of the digits in that position.

{{item:ex-arml09}}

### Practice

{{item:p-ahsme99}}

{{item:p-umd10}}

{{item:p-amc05b}}

{{item:p-smt25}}

{{item:p-aime92}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

An organized list counts each object once. Lexicographic order makes the list systematic, and its blocks let us find the $n$th entry without writing the list; strings with increasing digits are subsets. A tree records choices that depend on each other: multiply when the branching is uniform, prune dead branches, and merge nodes with the same future. Figures are counted by size, shape, orientation and position, or by reducing them to their connections. Casework works when the cases are disjoint and exhaustive and the most restricted choice is made first. Digits are counted one position at a time, with the complement for "contains" and the padded strings for "how many times".

### Signals to look for

- "The $n$th number in the list", or "the position of" an entry: count the blocks of the lexicographic order.
- Digits in increasing or decreasing order: choose the set of digits; the order is forced.
- Each choice limited by the previous one: a tree; begin where the restriction is tightest, often a fixed value at the end.
- Triangles, squares or rectangles in a figure: sort by size and orientation; rectangles by their bounding lines.
- Several conditions on the digits of a number: split by the pattern of repeated digits.
- "Contains the digit": count the numbers that avoid it. "How many times is it written": count each position.
- A sum of many numbers: the place value times the digit total in each position.

### Where this goes next

Chapter C2.2 counts what is left when sets overlap, the problem behind every complement in this chapter. Chapter C2.3 turns the correspondence between increasing strings and subsets into a general method, bijection. Chapter C2.5 gives the merged nodes of a tree names and equations, and Chapter C3.1 counts digits below a bound with a state for each prefix.

### Reference cards

- [[organized-listing]] Listing in lexicographic order so that nothing is missed or repeated.
- [[casework-method]] Splitting a count into disjoint cases.
- [[constructive-counting]] Building each object step by step and multiplying the choices.
- [[counting-shapes]] Counting the figures in a picture by a feature that fixes each one.
- [[rectangles-in-grid]] A rectangle in a grid as a choice of two horizontal and two vertical lines.
- [[digit-occurrences]] Counting a digit position by position.
- [[complementary-counting]] Counting the cases that fail and subtracting.`
  },
  items: {
    "open-coins": {
      kind: "checkpoint",
      q: String.raw`In how many ways can $25$ cents be made from pennies, nickels, dimes and quarters?`,
      answer: "13",
      solution: String.raw`Order the list by quarters, then dimes, then nickels; the pennies make up the rest. One quarter: $1$ way. No quarters and $2$ dimes: $0$ or $1$ nickel, $2$ ways. One dime: $0$ to $3$ nickels, $4$ ways. No dimes: $0$ to $5$ nickels, $6$ ways. In all $1+2+4+6=13$.`
    },
    "ex-rankof": {
      kind: "example",
      title: "The position of a given permutation",
      problem: String.raw`The $120$ permutations of $1,2,3,4,5$ are listed in lexicographic order, from $12345$ to $54321$. In which position is $35142$?`,
      solution: String.raw`Writing out the list as far as $35142$ is exactly what the blocks let us avoid. Count the permutations that come before it, one position at a time.

They begin with a smaller first digit: $1$ or $2$, each heading a block of $4!=24$, so $48$ of them. Or they begin with $3$ and have a smaller second digit: after $3$, the digits left are $1,2,4,5$, and $1,2,4$ are smaller than $5$, each heading a block of $3!=6$, so $18$. Or they begin $35$ and have a smaller third digit: of $1,2,4$ none is smaller than $1$, so $0$. Or they begin $351$ and have a smaller fourth digit: of $2,4$, the digit $2$ is smaller than $4$, so $1$ (namely $35124$). Nothing can begin $3514$ and be smaller.

So $48+18+0+1=67$ permutations come first, and $35142$ is in position $68$. The check is to run the count backward: $68-1=67=2\cdot24+19$ and $19=3\cdot6+1$, which gives the first digit as the third of $1,\dots,5$ and the second as the fourth of $1,2,4,5$, as it should.`
    },
    "c-rank": {
      kind: "checkpoint",
      q: String.raw`The $120$ permutations of $1,2,3,4,5$ are listed in lexicographic order. Which is the $100$th? Enter it as a five-digit number.`,
      answer: "51342",
      solution: String.raw`Each first digit heads a block of $4!=24$ permutations, so first digit $5$ covers positions $97$ to $120$, and we need the $4$th permutation beginning with $5$. After $5$, each second digit heads a block of $3!=6$, so the second digit is $1$ and we need the $4$th permutation of $2,3,4$: $234$, $243$, $324$, $342$. The answer is $51342$.`
    },
    "ex-aime92": {
      kind: "example", slug: "1992-aime-2",
      title: "Ascending numbers are subsets",
      solution: String.raw`An ascending number cannot contain $0$: it would have to be the first digit. By {{ref:thm-increasing}}, ascending numbers correspond to sets of at least two of the digits $1$ to $9$. There are $2^9$ sets in all, of which $1$ is empty and $9$ have one element, so the answer is $2^9-1-9=502$.`
    },
    "c-dec": {
      kind: "checkpoint",
      q: String.raw`How many four-digit numbers have digits that strictly decrease from left to right?`,
      answer: "210",
      solution: String.raw`Any $4$ of the $10$ digits, written in decreasing order, give one such number, and $0$ is allowed because it comes last. So there are $\binom{10}4=210$.`
    },
    "c-nondec": {
      kind: "checkpoint",
      q: String.raw`The three-digit numbers $113$ and $133$ both have digits that never decrease from left to right, and they have the same set of digits $\{1,3\}$. What does this show?`,
      choices: [String.raw`A set of digits no longer decides the number, so {{ref:thm-increasing}} cannot count numbers whose digits only never decrease.`, String.raw`There are fewer numbers with nondecreasing digits than with increasing digits.`, String.raw`Numbers with nondecreasing digits cannot be put in lexicographic order.`, String.raw`Numbers with nondecreasing digits may begin with $0$.`],
      answer: "A",
      solution: String.raw`The correspondence of {{ref:thm-increasing}} needs each set to give one number. With repeats allowed, the set $\{1,3\}$ gives $113$ and $133$, so it is the multiset of digits (which digits, and how many of each) that decides the number. Multisets are counted by stars and bars (C1.3.3): the three-digit numbers with nondecreasing digits number $\binom{11}3=165$. There are more of them, not fewer, they are ordered like any numbers, and $0$ still cannot appear.`
    },
    "ex-ahsme97": {
      kind: "example", slug: "1997-ahsme-24",
      title: "The 97th rising number",
      solution: String.raw`Listing rising numbers from smallest to largest lists their digit sets in lexicographic order. Count the blocks. The numbers beginning with $1$ choose their other four digits from $2,\dots,9$: $\binom84=70$, positions $1$ to $70$. Those beginning with $2$ number $\binom74=35$, positions $71$ to $105$, so the $97$th begins with $2$ and is the $27$th of that block.

Inside the block, those beginning $23$ number $\binom63=20$ (positions $71$ to $90$) and those beginning $24$ number $\binom53=10$ (positions $91$ to $100$). Among the latter, those beginning $245$ number $\binom42=6$ (positions $91$ to $96$), so the $97$th is the first beginning $246$, namely $24678$. It lacks the digit $5$: (B).`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-17",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Three increasing digits are a set of three from $1$ to $9$ ($0$ cannot lead): $\binom93=84$. Three decreasing digits are any set of three from $0$ to $9$: $\binom{10}3=120$. No number is both, so the total is $204$: (C).`
    },
    "p-smt14": {
      kind: "practice", slug: "2014-smt-general-14",
      answer: "100", prompt: "Enter the integer answer.",
      solution: String.raw`Here $a=3>b>c$, so $(b,c)$ is $(1,0)$, $(2,0)$ or $(2,1)$. Then $d<e$ are two digits greater than $c$, chosen as a set. If $c=0$ there are $\binom92=36$ choices, and this happens for two values of $b$; if $c=1$ there are $\binom82=28$. The total is $2\cdot36+28=100$.`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-10b-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`An upno is a set of at least two digits from $1$ to $9$, so $U=2^9-1-9=502$. A downno is a set of at least two digits from $0$ to $9$, since $0$ may come last: $D=2^{10}-1-10=1013$. So $|U-D|=511$: (E). In fact $D-U$ counts the downnos ending in $0$: a $0$ added to any nonempty set of nonzero digits, $2^9-1=511$ of them.`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-10b-17",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The one-digit numbers give $9$. Increasing numbers with at least two digits are sets of at least two digits from $1$ to $9$: $2^9-1-9=502$. Decreasing ones are sets of at least two digits from $0$ to $9$: $2^{10}-1-10=1013$. No number is in two of these groups, so the total is $9+502+1013=1524$: (B).`
    },
    "p-arml11": {
      kind: "practice", slug: "2011-arml-individual-1",
      answer: "6455", prompt: "Enter the integer answer.",
      solution: String.raw`A $k$-digit number gains a digit when doubled exactly when it is at least $5\cdot10^{k-1}$, that is, when its first digit is at least $5$. There are $5$ such one-digit numbers, $50$ two-digit and $500$ three-digit, $555$ in all. The $2011$th is the $1456$th four-digit one, $5000+1455=6455$.`
    },
    "c-tree": {
      kind: "checkpoint",
      q: String.raw`How many strings of four letters from $a,b,c$ have no two adjacent letters equal and a first letter different from the last?`,
      answer: "18",
      solution: String.raw`With no two adjacent letters equal there are $3\cdot2\cdot2\cdot2=24$ strings. Count those whose first and last letters agree. The first letter has $3$ choices and the second $2$. The fourth letter equals the first, so the third must differ from the second and from the first: $1$ choice. So $6$ strings have equal ends and $24-6=18$ do not.`
    },
    "ex-amc12": {
      kind: "example", slug: "2012-amc-10b-11",
      title: "Start at the fixed day",
      solution: String.raw`The restriction sits on Friday, so build the tree outward from it. Saturday may be anything but cake: $3$ choices. Going backward, Thursday may be anything but Friday's cake: $3$ choices; Wednesday anything but Thursday's dessert: $3$; and so on back to Sunday. Every node has exactly $3$ branches, so the count is $3^6=729$: (A).

Built forward from Sunday instead, the tree branches unevenly. Sunday has $4$ choices and Monday to Wednesday $3$ each, but Thursday may be neither Wednesday's dessert nor cake, so it has $2$ choices after a Wednesday without cake and $3$ after a Wednesday with cake. The forward count must split into cases at Wednesday. Starting at the tightest restriction made every level uniform.`
    },
    "ex-amc19": {
      kind: "example", slug: "2019-amc-12a-13",
      title: "Choose the most connected numbers first",
      solution: String.raw`The conditions link $2,4,8$ (each divides the next), link $2,3$ to $6$, link $3$ to $9$, and leave $5$ and $7$ free ({{ref:fig:divisor-graph}}). Choose in the order $2,4,8$ first: $3$, $2$ and $1$ ways, so $2,4,8$ get three different colors.

{{fig:divisor-graph}}

Next $3$. Its choice affects $6$, which must differ from both $2$ and $3$. If $3$ gets the color of $2$ ($1$ way), then $6$ has $2$ choices; if not ($2$ ways), then $6$ has $1$. That is $1\cdot2+2\cdot1=4$ ways for $3$ and $6$. Then $9$ differs from $3$: $2$ ways. Finally $5$ and $7$: $3$ each.

In all $6\cdot4\cdot2\cdot9=432$: (E). The branching at $3$ was not uniform, so the two branches were added, not multiplied.`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-combinatorics-2",
      answer: "330", prompt: "Enter the integer answer.",
      solution: String.raw`Choose $c$ first, since both conditions involve it. Then $a$ runs over $1,\dots,9-c$ and $e$ over $0,\dots,9-c$, and $b$ and $d$ are forced. So the count is
$$\sum_{c=0}^{8}(9-c)(10-c)=\sum_{m=1}^{9}m(m+1),$$
which is $\sum m^2+\sum m=285+45=330$.`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10a-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The digits are $1$ to $9$; the even ones are $2,4,6,8$ and the primes $2,3,5,7$. Split on whether the single even digit is also the single prime. If it is $2$: place it ($4$ ways) and fill the other three places with $1$ or $9$, $2^3=8$ ways, for $32$. If not: the even digit is $4$, $6$ or $8$ and the prime is $3$, $5$ or $7$, placed in two different positions ($4\cdot3$ ways), and the other two places hold $1$ or $9$: $3\cdot3\cdot12\cdot4=432$. The total is $464$: (D).`
    },
    "p-hmmt12": {
      kind: "practice", slug: "2012-hmmt-february-combinatorics-3",
      answer: "61", prompt: "Enter the integer answer.",
      solution: String.raw`Number the bricks of each row $1$ to $5$ from the left. In the figure a brick touches the brick directly below it and one neighbor of that brick, and the end bricks touch only one or two. A tree of all choices is large, but two partial selections ending at the same brick have the same completions, so merge them: write on each brick the number of ways to reach it from the top row.

Top row: $1,1,1,1,1$. Second row (shifted right): each brick touches bricks $i$ and $i+1$ above it, except the last, which touches only brick $5$: $2,2,2,2,1$. Third row: brick $1$ touches only brick $1$ of the second row, and brick $i$ touches bricks $i-1$ and $i$: $2,4,4,4,3$. Fourth row: $6,8,8,7,3$. Fifth row: $6,14,16,15,10$.

The answer is $6+14+16+15+10=61$.`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-10a-14",
      hints: [String.raw`Which numbers could possibly be the smaller member of a pair?`],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`No number from $8$ to $14$ can be the smaller of a pair, since its double exceeds $14$. So each pair is one of $1,\dots,7$ with one of $8,\dots,14$. Partner the small numbers from the most restricted: $7$ needs $14$ ($1$ way); $6$ needs $12$ or $13$ ($2$); $5$ needs one of $10$ to $14$ not yet used ($3$); $4$ needs one of $8$ to $14$ not used ($4$); then $3$, $2$, $1$ accept anything left ($3$, $2$, $1$). The total is $1\cdot2\cdot3\cdot4\cdot3\cdot2\cdot1=144$: (E).`
    },
    "c-squares": {
      kind: "checkpoint",
      q: String.raw`How many squares, of all sizes, are formed by the lines of a $4\times4$ grid of unit squares?`,
      answer: "30",
      solution: String.raw`A $k\times k$ square fits in $(5-k)^2$ positions: $16+9+4+1=30$ ({{ref:fig:c-squares}}).

{{fig:c-squares}}`
    },
    "ex-ahsme95": {
      kind: "example", slug: "1995-ahsme-9",
      title: "Triangles sorted by size",
      solution: String.raw`The diagonals and the midlines cut the square into $8$ small congruent right triangles, each with a vertex at the center. Count by size. One small piece: $8$ triangles. Two pieces: two small triangles sharing a half-midline form a triangle with a side of the square as base and the center as apex, $4$ of them (two pieces sharing a half-diagonal form a quadrilateral, not a triangle). Four pieces: half the square, cut off by a diagonal, $4$ of them. No other union of pieces is a triangle. The total is $8+4+4=16$: (D).`
    },
    "ex-tilted": {
      kind: "example",
      title: "Squares with any orientation",
      problem: String.raw`How many squares have all four vertices among the $25$ points $(x,y)$ with $x,y\in\{0,1,2,3,4\}$?`,
      solution: String.raw`Each such square lies in a smallest upright square box with lattice corners, and touches each side of the box at one vertex. In a $k\times k$ box, start $t$ units along the bottom side, for $t=0,1,\dots,k-1$; going around, the vertices are $(t,0)$, $(k,t)$, $(k-t,k)$ and $(0,k-t)$, which is a square ({{ref:fig:tilted}} shows $k=3$). So a $k\times k$ box holds exactly $k$ squares. A $k\times k$ box can be placed in $(5-k)^2$ ways, so the total is
$$\sum_{k=1}^{4}k(5-k)^2=16+18+12+4=50.$$
Counting only the upright squares would give $16+9+4+1=30$: the sort by bounding box found $20$ more.`
    },
    "ex-aime16": {
      kind: "example", slug: "2016-aime-i-3",
      title: "A solid reduced to levels",
      solution: String.raw`The solid itself does not matter; only which vertices are joined, and the rule that a path never goes up. So the vertices fall into four levels: the top, the upper pentagon, the lower pentagon and the bottom. A path goes down from the top into the upper pentagon, may walk around that pentagon, goes down into the lower pentagon, may walk around it, and goes down to the bottom. It can never come back to a level it has left.

That splits the count into stages with uniform branching. Entering the upper pentagon: $5$ vertices. Walking horizontally without repeating a vertex: stay put, or go $1,2,3$ or $4$ steps clockwise or counterclockwise, $9$ ways, ending at different places but always with the same number of ways to continue. Going down: each upper vertex has $2$ lower neighbors. Walking in the lower pentagon: again $9$ ways. Going down to the bottom: $1$ way. The total is $5\cdot9\cdot2\cdot9=810$.

The signal was the one-way rule. Without it, a path could return to the upper pentagon, and the levels would no longer separate the count into independent stages.`
    },
    "p-paths": {
      kind: "practice",
      problem: String.raw`In {{ref:fig:routes}}, how many routes along the segments lead from $S$ to $T$ without visiting any point twice?`,
      answer: "10",
      solution: String.raw`The figure is symmetric in $A$ and $B$, so count the routes whose first step is to $A$ and double. From $A$ (with $S$ and $A$ used): straight to $T$, $1$ route; to $C$, then to $T$ or through $B$ to $T$, $2$ routes; to $B$, then to $T$ or through $C$ to $T$, $2$ routes. That is $5$, and the total is $10$.`
    },
    "p-amc04": {
      kind: "practice", slug: "2004-amc-10a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Number the rows and columns $0$ to $4$; the center square is in row $2$ and column $2$. A $k\times k$ square starting at column $x$ covers column $2$ when $x\le2<x+k$, with $0\le x\le5-k$. That gives $1,2,3,2,1$ starting columns for $k=1,\dots,5$, and the same number of starting rows. So the count is $1+4+9+4+1=19$: (D).`
    },
    "p-amc19l": {
      kind: "practice", slug: "2019-amc-10a-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Sort by the directions of the lines ({{ref:fig:four-lines}} shows one configuration for each count). All four parallel: $0$ points. Three parallel and one more: $3$. Two pairs of parallels: $4$. One parallel pair and two lines of other directions: those two meet each of the pair ($4$ points) and each other, $5$ points, or $4$ if they meet on one of the pair. All four directions different: $6$ pairs of lines, and points can coincide only when three or more lines pass through one point; one triple point gives $1+3=4$, all four through one point gives $1$, and two triple points would share two lines, which is impossible. So $N\in\{0,1,3,4,5,6\}$ and never $2$, and the sum is $19$: (D).

{{fig:four-lines}}`
    },
    "p-hmmt06": {
      kind: "practice", slug: "2006-hmmt-february-combinatorics-4",
      answer: "357", prompt: "Enter the integer answer.",
      solution: String.raw`There are $3+2+3+7=15$ dots and $\binom{15}3=455$ triples. A triple fails exactly when all three dots lie on one side: $AB$ holds $4$ dots, $BC$ holds $5$ and $CA$ holds $9$ ({{ref:fig:dots-triangle}}), so $\binom43+\binom53+\binom93=4+10+84=98$ triples fail. The answer is $455-98=357$.

{{fig:dots-triangle}}`
    },
    "p-amc16": {
      kind: "practice", slug: "2016-amc-10b-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A square with lower left corner $(x,y)$ and side $k$ lies in the region when $x\ge1$ (at $x=0$ the line allows no height), $x+k\le5$, $y\ge0$, and its upper left corner is under the line: $y+k\le\pi x$. Count by size. Side $1$: for $x=1,2,3,4$ the values of $y$ number $3,6,9,12$ ({{ref:fig:pi-squares}}), so $30$. Side $2$: for $x=1,2,3$, $2+5+8=15$. Side $3$: for $x=1,2$, $1+4=5$. Side $4$: $x=1$ allows none. The total is $50$: (D).

{{fig:pi-squares}}`
    },
    "p-amc01": {
      kind: "practice", slug: "2001-amc-12-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each of the $\binom92=36$ pairs of vertices is a side of exactly $2$ equilateral triangles, one on each side of it ({{ref:fig:nonagon}} shows the two on $A_1A_4$): $72$ in all. A triangle is counted once for each of its sides that joins two vertices of the nonagon. Only $A_1A_4A_7$, $A_2A_5A_8$ and $A_3A_6A_9$ have all three vertices on the nonagon, and each was counted three times instead of once. So the answer is $72-2\cdot3=66$: (D).

{{fig:nonagon}}`
    },
    "p-umd08": {
      kind: "practice", slug: "2008-umd-hsmc-part-i-24",
      hints: [String.raw`How many ways are there to take the first two steps, and do they all look alike? After them, how much freedom is left?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Only the corners and edges matter. Call the home corner $H$. The first step goes to one of $3$ neighbors $X$, and the second to one of the $2$ other neighbors $Y$ of $X$; by the symmetry of the cube these $6$ starts all look alike, so count the tours for one of them and multiply by $6$. Take coordinates with $H=000$, $X=100$ and $Y=110$. The tour must visit the other five corners and end at a neighbor of $H$, which can only be $010$ or $001$.

From $110$ the bug goes to $010$ or $111$; prune each branch as soon as it is stuck.
- To $010$: next is $011$, the only new neighbor. From $011$, going to $001$ leaves $101$ and $111$, visited as $101,111$, and $111$ is not next to $H$: dead. Going to $111$ gives $101$, then $001$, then home: $1$ tour.
- To $111$: from there $011$ or $101$. From $011$, the corners $010$, $001$ and $101$ remain; going to $010$ is stuck at once, and going to $001$ leads to $101$, which is stuck with $010$ unvisited: dead. From $101$ the bug is forced through $001$, $011$, $010$ and home: $1$ tour.

{{fig:cube-tours}}

So each start gives $2$ tours ({{ref:fig:cube-tours}}), and the answer is $6\cdot2=12$: (C).`
    },
    "c-odd": {
      kind: "checkpoint",
      q: String.raw`How many odd four-digit numbers have four different digits?`,
      answer: "2240",
      solution: String.raw`Choose the most restricted digits first. The units digit is odd: $5$ ways. The thousands digit is not $0$ and not the units digit: $8$ ways. Then the hundreds and tens digits: $8$ and $7$ ways. So $5\cdot8\cdot8\cdot7=2240$. Starting with the thousands digit would split into cases, because whether it is odd changes the number of units digits.`
    },
    "ex-tri": {
      kind: "example",
      title: "A geometric condition made arithmetic",
      problem: String.raw`How many three-digit numbers have digits that are the side lengths of a triangle (with positive area)?`,
      solution: String.raw`Translate first. No digit can be $0$. If the digits sorted are $a\le b\le c$, the triangle inequalities reduce to $a+b>c$, since the other two hold automatically. Now split by the pattern of equal digits.

All three equal: $9$ numbers.

Two equal, $\{a,a,b\}$ with $b\ne a$: if $b<a$ the condition holds; if $b>a$ it says $b<2a$. So $b$ is any digit from $1$ to $\min(9,2a-1)$ other than $a$: $0,2,4,6$ choices for $a=1,2,3,4$ and $8$ for each $a$ from $5$ to $9$, $52$ sets. Each gives $3$ numbers: $156$.

All different, $a<b<c$ with $a+b>c$: count by the largest digit $c$. For $c=4,5,6,7,8,9$ there are $1,2,4,6,9,12$ pairs, $34$ sets, each giving $6$ numbers: $204$.

The total is $9+156+204=369$. Each case has its own number of arrangements ($1$, $3$, $6$), which is why the pattern of repetition is the right split.`
    },
    "ex-aime83": {
      kind: "example", slug: "1983-aime-10",
      title: "Split by the repeated digit",
      solution: String.raw`"Exactly two identical digits" means one digit appears twice and the other two are different from it and from each other. The first digit is $1$; split on whether the repeated digit is $1$.

If it is $1$: the second $1$ takes one of $3$ positions, and the other two positions get different digits other than $1$: $3\cdot9\cdot8=216$.

If it is some $d\ne1$ ($9$ choices): $d$ takes $2$ of the $3$ positions ($3$ ways), and the last position gets a digit other than $1$ and $d$ ($8$ ways): $9\cdot3\cdot8=216$.

The total is $432$.`
    },
    "p-aime93": {
      kind: "practice", slug: "1993-aime-1",
      answer: "728", prompt: "Enter the integer answer.",
      solution: String.raw`The thousands digit is $4$, $5$ or $6$, and the units digit is even and different from it. If the thousands digit is $4$ or $6$, the units digit has $4$ choices; if it is $5$, $5$ choices. The middle digits then have $8\cdot7=56$ choices. So $(2\cdot4+5)\cdot56=728$.`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-10a-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The middle digit is $\frac{a+c}2$, so the first digit $a$ and last digit $c$ have the same parity, and then the middle digit is forced. Odd $a$ and $c$: $5\cdot5=25$. Even: $a\in\{2,4,6,8\}$ and $c\in\{0,2,4,6,8\}$, $20$. The total is $45$: (E).`
    },
    "p-ahsme82": {
      kind: "practice", slug: "1982-ahsme-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Choose the first and last digits first. With first digit $a\ge1$ and last digit $a\pm2$: $a=1$ allows $3$; $a=2$ allows $0,4$; $a=3,\dots,7$ allow two each; $a=8$ allows $6$; $a=9$ allows $7$. That is $1+2+10+1+1=15$ pairs. The middle two digits are then any two different digits not used: $8\cdot7=56$. The total is $15\cdot56=840$: (C).`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-12a-16",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The three digits form a set $\{a,a+d,a+2d\}$ with $d\ge1$ and $a+2d\le9$: for $d=1,2,3,4$ there are $8,6,4,2$ sets, $20$ in all. Exactly $4$ of them contain $0$ (those with $a=0$). A set without $0$ gives $3!=6$ numbers, and a set with $0$ gives $4$ (the $0$ cannot lead). So $16\cdot6+4\cdot4=112$: (C).`
    },
    "p-lehigh18": {
      kind: "practice", slug: "2018-lehigh-math-contest-19",
      answer: "22680", prompt: "Enter the integer answer.",
      solution: String.raw`The digits form two pairs and two single digits. Split on the role of the leading $1$.

If $1$ is one of the pairs: the other $1$ takes one of $5$ places. The remaining $4$ places hold a pair of some $d\ne1$ ($9$ choices, in $\binom42=6$ position choices) and two different single digits other than $1$ and $d$ ($8\cdot7$). That is $5\cdot9\cdot6\cdot56=15120$.

If $1$ is a single digit: the other $5$ places hold two pairs and one single, none equal to $1$. Choose the pair digits ($\binom92=36$), the single ($7$), and arrange $\{d,d,e,e,f\}$ in $\frac{5!}{2!\,2!}=30$ ways: $7560$.

The total is $22680$.`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-10b-20",
      hints: [String.raw`Once Annie and Bobby have their numbers, how many numbers can Casey receive?`],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Choose Annie's and Bobby's numbers freely ($100$ ways); then Casey's must be congruent to $-(a+b)$ mod $7$. Among $1,\dots,10$ the residues $1,2,3$ occur twice ($1,8$; $2,9$; $3,10$) and the others once. So each pair gives $1$ choice, plus $1$ more when $a+b$ is $4$, $5$ or $6$ mod $7$. Those sums are $4,5,6,11,12,13,18,19,20$, reached by $3,4,5,10,9,8,3,2,1$ pairs, $45$ in all. The answer is $100+45=145$: (E).`
    },
    "c-tens": {
      kind: "checkpoint",
      q: String.raw`Write the numbers $0$ to $99$ as the two-digit strings $00,01,\dots,99$. How many times is the digit $3$ written in all?`,
      answer: "20",
      solution: String.raw`In the tens position, $3$ appears in $30,\dots,39$: $10$ times. In the units position, it appears once in each group of ten: $10$ times. In all $20$. Each position holds each digit equally often, because the other position runs through all ten digits; that is what the padding buys.`
    },
    "c-ones": {
      kind: "checkpoint",
      q: String.raw`How many times is the digit $1$ written when the numbers from $1$ to $1000$ are written down?`,
      answer: "301",
      solution: String.raw`Write $1$ to $999$ as the strings $001$ to $999$; adding the string $000$ changes nothing for the digit $1$. By {{ref:thm-positions}}, the $1000$ strings contain the digit $1$ exactly $3\cdot100=300$ times. The number $1000$ adds one more: $301$.`
    },
    "c-zeros": {
      kind: "checkpoint",
      q: String.raw`How many times is the digit $0$ written when the numbers from $1$ to $999$ are written down (without leading zeros)?`,
      answer: "189",
      solution: String.raw`Count by position. Units: the numbers $10,20,\dots,990$, which are $99$. Tens: three-digit numbers with tens digit $0$, $9\cdot10=90$. Hundreds: never. Total $189$. The padded strings would give $300$; the difference is the padding.`
    },
    "ex-amc17": {
      kind: "example", slug: "2017-amc-10b-16",
      title: "Contains a zero: count the complement",
      solution: String.raw`Count the numbers from $1$ to $2017$ with no digit $0$, position by position. One digit: $9$. Two digits: $9^2=81$. Three digits: $9^3=729$. From $1000$ to $1999$: the last three digits avoid $0$, $729$. From $2000$ to $2017$: every number has hundreds digit $0$, so none. That is $9+81+729+729=1548$ numbers without a $0$, and $2017-1548=469$ with one: (A).`
    },
    "ex-arml09": {
      kind: "example", slug: "2009-arml-local-individual-6",
      title: "A sum, one position at a time",
      solution: String.raw`The hundreds digit is $1$, $6$, $8$ or $9$ and the other two digits are any of the five: $4\cdot5\cdot5=100$ numbers. Hundreds place: each of $1,6,8,9$ heads $25$ numbers, contributing $100\cdot25\cdot(1+6+8+9)=60000$. Tens place: each of the five digits appears in $4\cdot5=20$ numbers, contributing $10\cdot20\cdot24=4800$. Units place: likewise $20\cdot24=480$. The sum is $60000+4800+480=65280$.`
    },
    "p-ahsme99": {
      kind: "practice", slug: "1999-ahsme-11",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The cost is $13794$ cents, so $6897$ digits were used. Lockers $1$ to $9$ use $9$ digits, $10$ to $99$ use $180$, and $100$ to $999$ use $2700$: $2889$ in all. The remaining $4008$ digits make $1002$ four-digit numbers, $1000$ to $2001$. So there are $2001$ lockers: (A).`
    },
    "p-umd10": {
      kind: "practice", slug: "2010-umd-hsmc-part-i-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The one-digit numbers fill $9$ places and the two-digit numbers $180$, so $189$ in all. The remaining $2010-189=1821=3\cdot607$ places are filled by exactly $607$ three-digit numbers, the last of which is $100+606=706$. The $2010$th digit is its last, $6$: (C).`
    },
    "p-amc05b": {
      kind: "practice", slug: "2005-amc-10b-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`In the $120$ numbers each digit stands in each position $24$ times, so the average digit in every position is $\frac{1+3+5+7+8}5=4.8$. The average number is $4.8\cdot11111=53332.8$: (C).`
    },
    "p-smt25": {
      kind: "practice", slug: "2025-smt-general-3",
      answer: "74478", prompt: "Enter the integer answer.",
      solution: String.raw`The $1$ has the $3$ and the $5$ on its two sides, so the number contains the block $315$ or $513$, and the $2$ and $4$ fill the other two places with $2$ first. The number cannot begin with $1$. The smallest begins with $2$ and continues with the smaller block: $23154$. The largest begins with $5$: $51324$. The sum is $74478$.`
    },
    "p-aime92": {
      kind: "practice", slug: "1992-aime-6",
      answer: "156", prompt: "Enter the integer answer.",
      solution: String.raw`Write the smaller number as $1abc$ and split on how many $9$s it ends with, since adding $1$ changes the digits from the last non-$9$ on. If $c\ne9$, the sum adds $a+a$, $b+b$ and $c+(c+1)$, so $a,b,c\le4$: $125$ pairs. If $c=9$ and $b\ne9$: $a,b\le4$, $25$ pairs. If $b=c=9$ and $a\ne9$: $a\le4$, $5$ pairs. And $1999+2000$ needs no carry: $1$ pair. The total is $156$.`
    },
    "r-aime06": {
      kind: "practice", slug: "2006-aime-ii-4",
      answer: "462", prompt: "Enter the integer answer.",
      solution: String.raw`The term $a_6$ is smaller than all the others, so $a_6=1$. The permutation is then decided by which $5$ of the numbers $2,\dots,12$ come before $a_6$: they must be in decreasing order and the other $6$ in increasing order. So there are $\binom{11}5=462$ such permutations, a correspondence with subsets like that of {{ref:thm-increasing}}.`
    },
    "r-amc23": {
      kind: "practice", slug: "2023-amc-10a-20",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Color the upper left $2\times2$ block first: $4!=24$ ways, say $a,b$ in the top row and $c,d$ below. The upper right block forces the two right-hand cells of the top two rows to be $a$ and $c$ in some order, and the lower left block forces the two left-hand cells of the bottom row to be $a$ and $b$ in some order. The lower right block holds $d$, the right-hand cell of the middle row and the middle cell of the bottom row; these must differ, which fails only when both are $a$. Of the $4$ combinations, $3$ remain, and the corner is then forced. So $24\cdot3=72$: (D).`
    },
    "r-amc01b": {
      kind: "practice", slug: "2001-amc-8-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Of the $\binom63=20$ triples, $3$ lie on a side, leaving $17$ triangles. Sort them by shape, taking the small side length as $1$: the large equilateral triangle (side $2$, $1$ of them); small equilateral triangles (side $1$, $4$); right triangles with sides $1,\sqrt3,2$ ($6$); and isosceles triangles with sides $1,1,\sqrt3$ ($6$). That accounts for all $17$, in $4$ shapes: (D).`
    },
    "r-hmmt17": {
      kind: "practice", slug: "2017-hmmt-november-theme-5",
      answer: "148", prompt: "Enter the integer answer.",
      hints: [String.raw`Where in the string can an occurrence of $012$ lie, relative to the numbers written? When it straddles two numbers $n$ and $n+1$, what do they have in common?`],
      solution: String.raw`The numbers $1$ to $728$ have at most $6$ base-$3$ digits, and $729=1000000_3$ contains no $012$.

Inside one number of length $L$: the $0$ cannot be the first digit, so the block starts at one of the positions $2,\dots,L-2$. With the block fixed, the first digit has $2$ choices and the other $L-4$ digits $3$ each. So $L=4,5,6$ give $1\cdot2$, $2\cdot2\cdot3$ and $3\cdot2\cdot9$ occurrences: $2+12+54=68$.

Across a boundary, $n$ ends in $0$ or in $01$, so $n+1$ differs from $n$ only in its last digit and begins the same way. If $n$ ends in $0$, we need $n+1$, hence $n$, to begin with $12$: for $L=3,\dots,6$ there are $3^{L-3}$ such $n$, $40$ in all. If $n$ ends in $01$, we need $n$ to begin with $2$: again $40$. The total is $68+40+40=148$.`
    },
    "r-arml18": {
      kind: "practice", slug: "2018-arml-individual-3",
      answer: "180", prompt: "Enter the integer answer.",
      solution: String.raw`The digits $1$ to $9$ fall into three residue classes mod $3$, three digits each. Three digits have a sum divisible by $3$ when they are all in one class ($3$ sets) or one in each class ($3^3=27$ sets). Each of the $30$ sets gives $3!=6$ numbers: $180$.`
    },
    "r-chmmc21": {
      kind: "practice", slug: "2021-chmmc-individual-2",
      answer: "135225", prompt: "Enter the integer answer.",
      solution: String.raw`No borrow means that each digit of $x$ is at least the digit of $y$ in the same position. Count position by position. Hundreds: $9\ge x_1\ge y_1\ge1$, which is $\binom92+9=45$ pairs. Tens and units: $9\ge x_i\ge y_i\ge0$, $\binom{10}2+10=55$ pairs each. That gives $45\cdot55^2=136125$ pairs with $x\ge y$, of which $900$ have $x=y$. The answer is $135225$.`
    },
    "r-aime97": {
      kind: "practice", slug: "1997-aime-2",
      answer: "125", prompt: "Enter the integer answer.",
      solution: String.raw`A rectangle is chosen by two of the $9$ vertical lines and two of the $9$ horizontal ones ({{ref:fig:checker-rect}}): $r=\binom92^2=1{,}296$. A $k\times k$ square fits in $(9-k)^2$ positions: $s=1^2+2^2+\cdots+8^2=204$. So $\frac sr=\frac{204}{1{,}296}=\frac{17}{108}$, and $m+n=125$.

{{fig:checker-rect}}`
    },
    "r-dig7": {
      kind: "practice",
      problem: String.raw`How many times is the digit $7$ written when the numbers from $1$ to $2026$ are written down?`,
      answer: "602",
      solution: String.raw`Pad $1$ to $1999$ to the strings $0001$ to $1999$. The last three positions run through all $1000$ strings twice (thousands digit $0$ and $1$), so each holds a $7$ in $2\cdot100=200$ strings: $600$, and the thousands digit is never $7$. From $2000$ to $2026$ a $7$ appears only in $2007$ and $2017$. The total is $602$.`
    },
    "r-perm": {
      kind: "practice",
      problem: String.raw`The permutations of $1,2,3,4,5,6,7$ are listed in lexicographic order. Which is the $2026$th? Enter it as a seven-digit number.`,
      answer: "3672451",
      solution: String.raw`Work through the blocks, each time reducing the position. Blocks of $6!=720$: $2026=2\cdot720+586$, so the first digit is the third of $1,\dots,7$, namely $3$, and we need the $586$th of the rest. Blocks of $120$: $586=4\cdot120+106$, so the next digit is the fifth of $1,2,4,5,6,7$, namely $6$. Blocks of $24$: $106=4\cdot24+10$, the fifth of $1,2,4,5,7$, namely $7$. Blocks of $6$: $10=1\cdot6+4$, the second of $1,2,4,5$, namely $2$. Blocks of $2$: $4=1\cdot2+2$, the second of $1,4,5$, namely $4$. The remainder $2$ asks for the second of the two orders of $1,5$, namely $5,1$. The answer is $3672451$.`
    },
    "r-umd15": {
      kind: "practice", slug: "2015-umd-hsmc-part-i-17",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Read forward, the number has no known start. Read backward, every digit is forced. The two-digit multiples of $17$ or $23$ are $17,23,34,46,51,68,69,85,92$, and no two of them end in the same digit, so each digit has at most one possible predecessor ({{ref:fig:digit-chain}}). From the last digit $1$, reading backward: $1,5,8,6,4,3,2,9,6,4,3,2,9,\dots$ After the first three digits from the end, the digits $6,4,3,2,9$ repeat with period $5$. The first digit of $n$ is the $2015$th from the end, that is the $2012$th of the repeating part, and $2012=5\cdot402+2$, so it is the second of $6,4,3,2,9$: the digit $4$, (C).

{{fig:digit-chain}}`
    },
    "rp-lex": {
      kind: "practice", proof: true,
      problem: String.raw`The $n!$ permutations of $1,2,\dots,n$ are listed in lexicographic order. Prove that for each $k$, the $k$th permutation from the start becomes the $k$th from the end when every entry $a$ is replaced by $n+1-a$. (For $n=3$: $123$ is first and $321$ is last.)`,
      solution: String.raw`Let $\varphi$ replace each entry $a$ of a permutation by $n+1-a$. It sends permutations to permutations, and applying it twice changes nothing, so it is a one-to-one correspondence of the list with itself.

It reverses the order. Let $p$ come before $q$, and let position $i$ be the first where they differ, so $p_i<q_i$. Then $\varphi(p)$ and $\varphi(q)$ agree before position $i$, and at position $i$ they have $n+1-p_i>n+1-q_i$, so $\varphi(q)$ comes before $\varphi(p)$.

Now let $p$ be the $k$th permutation: exactly $k-1$ permutations come before it. By the order reversal, $\varphi$ sends them to permutations after $\varphi(p)$, and every permutation after $\varphi(p)$ arises this way (apply $\varphi$ to it). So exactly $k-1$ permutations come after $\varphi(p)$, and it is the $k$th from the end. $\square$`
    },
    "r-smt12": {
      kind: "practice", slug: "2012-smt-general-10",
      answer: "1242", prompt: "Enter the integer answer.",
      solution: String.raw`Split by the number of digits, choosing the leading digit first. One digit: $9$. Two: $9\cdot9=81$. Three: $9\cdot9\cdot8=648$. Four digits from $1000$ to $1999$: the other three digits avoid $1$ and each other, $9\cdot8\cdot7=504$. From $2000$ to $2012$, every number has two $0$s or repeats the $2$ or the $1$, so none. The total is $9+81+648+504=1242$.`
    },
    "r-umd09": {
      kind: "practice", slug: "2009-umd-hsmc-part-i-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A $0$ makes the product $0$ but not the sum, so every digit is at least $1$. Split by the number $m$ of digits greater than $1$; the other $5-m$ digits are $1$s, which add to the sum but not to the product. If $m\le1$, the sum exceeds the product. If $m=2$, with digits $a\le b$: $3+a+b=ab$, that is $(a-1)(b-1)=4$, so $\{a,b\}=\{2,5\}$ or $\{3,3\}$. If $m=3$, with largest digit $c$: the product is at least $4c$ and the sum $2+a+b+c$ is at most $3c+2$, so $c\le2$ and the digits are $2,2,2$, which work ($8=8$). If $m\ge4$, the product is at least $8$ times the largest digit, while the sum is at most $5$ times it, so there is no solution.

The multisets are $\{1,1,1,2,5\}$, $\{1,1,1,3,3\}$ and $\{1,1,2,2,2\}$, with $\frac{5!}{3!}=20$, $\frac{5!}{3!\,2!}=10$ and $\frac{5!}{2!\,3!}=10$ arrangements. The total is $40$: (D).`
    },
    "r-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the complement, the numbers with three different digits. The ends $123$ and $789$ have different digits, so whether "between" includes them does not matter; count from $123$ to $789$, which is $667$ numbers. For each hundreds digit there are $9\cdot8=72$ three-digit numbers with different digits. Hundreds digit $2$ to $6$: all $5\cdot72=360$ are in range. Hundreds digit $1$: those below $123$ are $102$ to $109$ and $120$, so $72-9=63$. Hundreds digit $7$: those above $789$ are $790$ to $798$ without a second $7$ or $9$, which is $8$ numbers, so $64$. That is $487$ numbers with different digits, and $667-487=180$ with a repeated digit: (A).`
    },
    "ch-hmmt13": {
      kind: "practice", slug: "2013-hmmt-february-algebra-3",
      hints: [String.raw`What do the elements of $S$ look like in base $2$? How many of them are less than $2^n$?`],
      answer: "577", prompt: "Enter the integer answer.",
      solution: String.raw`The elements of $S$ are the numbers whose binary representation has exactly three $1$s, a set of three positions. Those with all positions below $9$ number $\binom93=84$, and those below $10$ number $\binom{10}3=120$. So the $100$th has its highest $1$ in position $9$ (value $512$) and is the $16$th such. Its other two positions are a pair from $0,\dots,8$, listed by value: pairs with top position $1,2,3,4,5$ number $1+2+3+4+5=15$, so the $16$th pair is the smallest with top position $6$, namely $\{0,6\}$. The answer is $512+64+1=577$.`
    },
    "ch-aime07": {
      kind: "practice", slug: "2007-aime-ii-6",
      hints: [String.raw`How many digits may come just before a given digit $b$?`],
      answer: "640", prompt: "Enter the integer answer.",
      solution: String.raw`Forward, the number of choices for the next digit varies: $9-a$ after an odd $a$, $a$ after an even $a$. Backward it does not. A digit $a$ may precede $b$ when $a$ is odd and $a<b$, or $a$ is even and $a>b$. For every digit $b$ the odd digits below $b$ and the even digits above $b$ number exactly $4$: for $b=0,1,2,3,4,5,6,7,8,9$ the pairs are $(0,4),(0,4),(1,3),(1,3),(2,2),(2,2),(3,1),(3,1),(4,0),(4,0)$. So choose the last digit ($10$ ways) and then each earlier digit ($4$ ways each). No such string begins with $0$, since nothing may follow a $0$. The answer is $10\cdot4^3=640$. Building the tree from the other end made it uniform.`
    },
    "ch-aime04": {
      kind: "practice", slug: "2004-aime-ii-4",
      hints: [String.raw`How many different digits does the number use, and where may a $0$ stand?`],
      answer: "927", prompt: "Enter the integer answer.",
      solution: String.raw`One distinct digit: $9$ numbers of each length $1$ to $4$, $36$. Two distinct digits, length $L$: if neither is $0$, choose them ($\binom92=36$) and a string using both, $2^L-2$; if one is $0$, choose the other ($9$), put it first and fill the rest with not all of it, $2^{L-1}-1$. For $L=2,3,4$ this gives $36\cdot2+9\cdot1=81$, $36\cdot6+9\cdot3=243$ and $36\cdot14+9\cdot7=567$. The total is $36+81+243+567=927$.`
    },
    "ch-amc17": {
      kind: "practice", slug: "2017-amc-10a-25",
      hints: [String.raw`Whether a number has the property depends only on its digits, not their order. Which collections of digits come from a three-digit multiple of $11$?`, String.raw`In a three-digit multiple $\overline{abc}$ of $11$, how is the middle digit related to $a$ and $c$? How many multiples share the same digits?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the multisets of digits of the $81$ multiples $110,121,\dots,990$ and the three-digit arrangements of each. A multiple $\overline{abc}$ has $b=a+c$ or $b=a+c-11$.

With a $0$: $b=0$ gives $a+c=11$, the multiples $209,308,\dots,902$, which are $4$ multisets $\{0,2,9\},\{0,3,8\},\{0,4,7\},\{0,5,6\}$ with $4$ arrangements each ($16$). $c=0$ gives $b=a$: $110,220,\dots,990$, $9$ multisets with $2$ arrangements each ($18$).

A repeated nonzero digit: $a=c$ gives $121,242,363,484$ and $616,737,858,979$, $8$ multisets with $3$ arrangements each ($24$).

The other $81-8-9-8=56$ multiples have three different nonzero digits. The middle digit of such a multiset is forced (two choices of middle digit would make two digits equal), so a multiset is shared by exactly a multiple and its reversal: $28$ multisets with $6$ arrangements each ($168$).

The total is $16+18+24+168=226$: (A).`
    },
    "ch-amc25": {
      kind: "practice", slug: "2025-amc-10a-24",
      hints: [String.raw`Where can the smallest digit of a fair number stand?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The smallest digit of a fair number must stand at an end: anywhere else its two neighbors are greater. Removing it leaves a fair number, and conversely, putting a new smallest digit at either end of a fair number keeps it fair. So a fair number with $k$ given digits is built from the largest by placing each smaller digit at the left or right end, $2^{k-1}$ ways (the largest digit needs no choice). The total is
$$\sum_{k=1}^{9}\binom9k2^{k-1}=\frac{3^9-1}2=9841:$$
(C). The fair numbers are those whose digits rise and then fall.`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-ii-4",
      hints: [String.raw`What does $2017$ look like in base $3$?`],
      answer: "222", prompt: "Enter the integer answer.",
      solution: String.raw`In base $3$, $2017=2202101_3$. Numbers with at most $6$ base-$3$ digits, none $0$, number $2+4+\cdots+64=126$. Seven-digit ones must not exceed $2202101_3$: those beginning $1$ number $2^6=64$; those beginning $21$ number $2^5=32$; those beginning $22$ would need a third digit at most $0$, so none. The total is $126+64+32=222$.`
    }
  },
  review: { title: "Review Problems", items: ["r-arml18", "r-dig7", "r-umd15", "r-amc01b", "r-aime97", "r-umd09", "r-perm", "r-smt12", "r-chmmc21", "rp-lex", "r-amc23", "r-umd23", "r-aime06", "r-hmmt17"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt13", "ch-aime17", "ch-aime04", "ch-amc25", "ch-amc17", "ch-aime07"] },
  marks: { hard: ["rp-lex"] }
};
