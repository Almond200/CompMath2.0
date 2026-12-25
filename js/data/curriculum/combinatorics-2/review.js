// Combinatorics & Probability II: the volume review set, "Combinatorics & Probability II Review"
// (curriculum/batches/B19-combinatorics-ii-review.md; AUTHORING-STANDARD §15.1). Its Review Problems are not a
// thirteenth chapter: each needs ideas from at least two chapters ("uses", never shown on the page), they come
// in mixed order, and only the hardest carry hints. All are archive problems no chapter places
// (curriculum/packets/C2-review.md lists them). tools/curriculum/check-matter.cjs checks the set, and
// tools/curriculum/verify/c2_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["combinatorics-2"] = {
  title: "Combinatorics & Probability II Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have hints.`,
  order: [
    "rv-mmaths23", "rv-utah20", "rv-amc12", "rv-hmmt25", "rv-pumac14", "rv-lehigh04", "rv-pumac13",
    "rv-hmmt26", "rv-smt24", "rv-lehigh15", "rv-hmmt23", "rv-hmmt10", "rv-cmimc19", "rv-mmaths20",
    "rv-lehigh25", "rv-hmmt11", "rv-hmmt16", "rv-aime10", "rv-hmmt05", "rv-aime93", "rv-smt19",
    "rv-umd05", "rv-bmt25", "rv-amc10", "rv-amc24", "rv-pumac17", "rv-pumac25", "rv-pumac08", "rv-hmmtn26"
  ],
  items: {
    "rv-mmaths23": {
      kind: "review", slug: "2023-mmaths-individual-7", uses: ["C2.3", "C2.12"],
      answer: "1022121", prompt: "Enter the number of lights.",
      solution: String.raw`The procedure toggles lights billions of times, so following it is hopeless. A light ends on exactly when it is toggled an odd number of times, so count, for one fixed light, the pairs that toggle it: the same incidences counted from the light's side instead of the pair's ({{go:C2.3:thm-double|double counting}}). Then only the parity of that count matters.

Number the coordinates $1$ to $2023$. The pair $(x_1,y_1),(x_2,y_2)$ toggles the light $(x,y)$ when the first light is above and to the left of it ($x_1<x$, $y_1>y$) and the second below and to the right ($x_2>x$, $y_2<y$). The first can be chosen in $(x-1)(2023-y)$ ways and the second in $(2023-x)(y-1)$ ways, independently, so the light is toggled
$$(x-1)(2023-x)\cdot(y-1)(2023-y)$$
times. A product is odd exactly when every factor is odd. Now $x-1$ and $2023-x$ are both odd exactly when $x$ is even, and the same holds for $y$. So the lights left on are those with both coordinates even, and there are $1011^2=1{,}022{,}121$ of them.`
    },
    "rv-utah20": {
      kind: "review", slug: "2020-utah-state-math-contest-senior-9", uses: ["C2.2", "C2.9"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`"At least one of each color" is a condition on every color at once, so count the outcomes that miss none of them by {{go:C2.2:cor-onto|inclusion and exclusion}}: they are the onto functions from the five boxes to the four colors. The $4^5$ outcomes are equally likely, so the probability is a ratio of counts.

The number of onto functions from $5$ boxes to $4$ colors is
$$\begin{aligned}&4^5-\binom41 3^5+\binom42 2^5-\binom43 1^5\\&\qquad=1024-972+192-4=240.\end{aligned}$$
So the probability is $\frac{240}{1024}=\frac{15}{64}$, choice (d).

A direct count agrees: five boxes and four colors with every color present means exactly one color appears twice. Choose the two boxes that match, $\binom52=10$ ways, and then give the four groups four different colors, $4!=24$ ways: $240$ again.`
    },
    "rv-amc12": {
      kind: "review", slug: "2012-amc-12a-11", uses: ["C2.7", "C2.9"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Independent rounds with three possible winners and a fixed number of wins for each: the probability of one order of winners is a product, and the number of orders is a {{go:C2.7:thm-multi|multinomial coefficient}}. This is the binomial distribution of {{go:C2.9:thm-binom|Chapter C2.9}} with three outcomes instead of two.

Mel and Chelsea share the probability $\frac12$ in the ratio $2:1$, so Mel wins a round with probability $\frac13$ and Chelsea with probability $\frac16$. Any one order of the winners, such as AAAMMC, has probability $\left(\frac12\right)^3\left(\frac13\right)^2\frac16=\frac1{432}$, and there are $\frac{6!}{3!\,2!\,1!}=60$ orders. So the probability is $\frac{60}{432}=\frac5{36}$, choice (B).`
    },
    "rv-hmmt25": {
      kind: "review", slug: "2025-hmmt-february-combinatorics-2", uses: ["C2.11", "C2.2"],
      answer: "29", prompt: "Enter the number of ways.",
      solution: String.raw`"Cannot get home" is the harder side to describe, since the pads can block Kelvin in many ways. The {{go:C2.2.3|complement}}, that a route survives, is easy once we see how few pads are left: a route from corner to corner needs at least as many pads as a shortest {{go:C2.11:def-walk|path}}.

The four removed pads come from the seven pads other than the two corners, so there are $\binom74=35$ choices, and each leaves the two corners and three other pads. A route home takes at least four jumps, two up and two to the right, and so visits at least three pads besides the corners. With only three left, Kelvin gets home exactly when the remaining three, with the corners, form a shortest path. A shortest path is an order of the four jumps, two up and two right, so there are $\binom42=6$ of them, each using three different middle pads. So $6$ choices let Kelvin home, and $35-6=29$ do not.`
    },
    "rv-pumac14": {
      kind: "review", slug: "2014-pumac-division-b-combinatorics-6", uses: ["C2.3", "C2.4"],
      answer: "247", prompt: "Enter $\\log_2 n$.",
      solution: String.raw`The conditions are parities of rows and columns, and a parity condition on a line can always be met by its last cell. That suggests filling most of the grid freely and letting the rest be forced: a {{go:C2.3:def-bij|bijection}} between the valid colorings and the free choices, once we check that the forced cells never conflict.

Take the grid to have $20$ rows and $14$ columns. Color the top-left $19\times13$ block in any way. Then the last cell of each of the first $19$ rows is forced (it makes the row's count even), and the last cell of each of the first $13$ columns is forced in the same way. Only the corner cell remains, and it must make both the last row and the last column even.

Those two demands agree. The last row is even when the corner matches the parity of the $13$ cells to its left, which are the column completions, so it matches the parity of the whole $19\times13$ block. The last column is even when the corner matches the parity of the $19$ row completions above it, which is again the parity of the block. Each coloring of the block therefore extends in exactly one way, and every valid coloring arises from its own block, so $n=2^{19\cdot13}=2^{247}$ and $\log_2n=247$.`
    },
    "rv-lehigh04": {
      kind: "review", slug: "2004-lehigh-math-contest-25", uses: ["C2.11", "C2.3"],
      answer: "14", prompt: "Enter the number of points.",
      solution: String.raw`A subdivision of a square into triangles meeting edge to edge is a plane drawing, so {{go:C2.11:thm-eulerf|Euler's formula}} ties its vertices, edges and faces together. The edges come from counting triangle sides two ways ({{go:C2.11:lem-facesum|face lengths}}).

Let $i$ be the number of interior vertices. Since each side of the square is a whole side of one triangle, the only vertices on the boundary are the four corners, so $V=i+4$. The faces are the $30$ triangles and the outside, $F=31$. Each of the $30$ triangles has $3$ sides, and each edge inside the square is a side of two triangles while each of the $4$ sides of the square is a side of one; so $2E=3\cdot30+4$ and $E=47$. Then $V-E+F=2$ gives $i+4-47+31=2$, so $i=14$.

The same count follows from angles, a second {{go:C2.3:thm-double|double count}}. The angles of the triangles add up to $30\cdot180^\circ$. Grouped by vertex instead, they fill $360^\circ$ around each interior vertex and $90^\circ$ at each corner: $5{,}400^\circ=360^\circ i+360^\circ$, so again $i=14$.`
    },
    "rv-pumac13": {
      kind: "review", slug: "2013-pumac-division-b-combinatorics-1", uses: ["C2.7", "C2.1"],
      answer: "17280", prompt: "Enter the number of ways.",
      solution: String.raw`Both conditions are about how the consonants sit between the vowels. So fix the pattern first: the three vowels cut the word into four gaps, and the conditions say how many consonants each gap may hold, a {{go:C2.7:thm-cap|distribution with upper bounds}}. The letters are placed afterwards.

Let the gaps before, between and after the vowels hold $g_0,g_1,g_2,g_3$ consonants, with $g_0+g_1+g_2+g_3=6$. No two vowels together means $g_1,g_2\ge1$; no three consonants together means every $g_k\le2$. By cases on $g_1+g_2$:
- $g_1=g_2=1$: then $g_0+g_3=4$, so $g_0=g_3=2$; $1$ pattern.
- $\{g_1,g_2\}=\{1,2\}$: then $g_0+g_3=3$, so $\{g_0,g_3\}=\{1,2\}$; $2\cdot2=4$ patterns.
- $g_1=g_2=2$: then $g_0+g_3=2$, with $(g_0,g_3)=(0,2),(1,1),(2,0)$; $3$ patterns.

That is $8$ patterns. In each, the vowels can be ordered in $3!=6$ ways and the consonants P, R, N, C, T, N in $\frac{6!}{2!}=360$ ways (the two N's are alike). So there are $8\cdot6\cdot360=17{,}280$ arrangements.`
    },
    "rv-hmmt26": {
      kind: "review", slug: "2026-hmmt-february-combinatorics-1", uses: ["C2.2", "C2.9"],
      answer: "2/5", prompt: "Enter the probability.",
      solution: String.raw`The $4^4$ tests are equally likely, and conditioning on an event of a uniform model leaves the outcomes in that event equally likely ({{go:C2.9:thm-condcount|conditioning a uniform model}}). So the answer is a ratio of two counts, and the condition "at least one of each of three topics" is counted by {{go:C2.2:thm-pie|inclusion and exclusion}}.

Tests containing algebra, combinatorics and geometry: start from all $4^4=256$, remove those missing one of the three named topics, add back those missing two, and remove those missing all three:
$$\begin{aligned}&256-3\cdot3^4+3\cdot2^4-1^4\\&\qquad=256-243+48-1=60.\end{aligned}$$
Tests that also contain number theory use all four topics once each, and there are $4!=24$ of them. So the probability is $\frac{24}{60}=\frac25$.`
    },
    "rv-smt24": {
      kind: "review", slug: "2024-smt-general-20", uses: ["C2.10", "C2.9"],
      answer: "2/7", prompt: "Enter the expected number.",
      solution: String.raw`An expected number of things that can overlap in complicated ways is a sum of {{go:C2.10:thm-ind|indicators}}: by {{go:C2.10:thm-linear|linearity}}, add, over the eight lines, the probability that the line is one color. No line's events need to be compared with another's.

A line holds three of the nine balls, a uniform choice without replacement ({{go:C2.9:thm-hyper|Chapter C2.9}}). They are all red with probability $\frac39\cdot\frac28\cdot\frac17=\frac1{84}$, and the same for blue and for yellow, so a line is one color with probability $\frac3{84}=\frac1{28}$. The grid has $3$ rows, $3$ columns and $2$ diagonals, so the expected number of 3-in-a-rows is $\frac8{28}=\frac27$.`
    },
    "rv-lehigh15": {
      kind: "review", slug: "2015-lehigh-math-contest-39", uses: ["C2.6", "C2.9"],
      answer: "10", prompt: "Enter $n$.",
      solution: String.raw`"At least once" is easier from the complement: count the strings of tosses with no run of three heads. A forbidden word is followed by remembering how much of it the string has just built, the {{go:C2.6:thm-pattern|states for a forbidden word}}.

Let $a_n$ be the number of strings of length $n$ with no three heads in a row. For $n\ge3$, such a string ends in T, TH or THH, after an allowed string of length $n-1$, $n-2$ or $n-3$. So $a_n=a_{n-1}+a_{n-2}+a_{n-3}$ for $n\ge3$, with $a_0=1$, $a_1=2$, $a_2=4$. For $n=0,\dots,10$ the values are $1$, $2$, $4$, $7$, $13$, $24$, $44$, $81$, $149$, $274$ and $504$.
Since all $2^n$ strings are equally likely, $P(n)=1-\frac{a_n}{2^n}$, and $P(n)\ge\frac12$ means $a_n\le2^{n-1}$. For $n=9$, $a_9=274>256$; for $n=10$, $a_{10}=504\le512$. As $P(n)$ can only grow with $n$, the smallest $n$ is $10$.`
    },
    "rv-hmmt23": {
      kind: "review", slug: "2023-hmmt-february-combinatorics-4", uses: ["C2.7", "C2.12"],
      answer: "1680", prompt: "Enter the number of colorings.",
      solution: String.raw`"No matter which route" is a statement about every path at once. The way in is to compare two routes that differ as little as possible: that forces a structure on the coloring, and the count follows with a {{go:C2.7:thm-multi|multinomial coefficient}}. Proving the structure is exactly the step from examples to a statement that Section C2.12.4 is about.

__Two neighbors across a corner have one color.__ Take cells $A=(r+1,c)$ and $B=(r,c+1)$ (row, column, counted from the bottom-left), both in the grid. Then $(r,c)$ and $(r+1,c+1)$ are in the grid too. Some route reaches $(r,c)$, goes through $A$ to $(r+1,c+1)$ and on to the end; changing its two steps there to go through $B$ gives a second route that differs only in that one cell. The two routes see the same colors, so $A$ and $B$ have the same color.

So each anti-diagonal, the set of cells with the same $r+c$, is one color. Conversely, every route meets each of the $9$ anti-diagonals exactly once, so a coloring constant on anti-diagonals works exactly when $3$ anti-diagonals are red, $3$ white and $3$ blue. There are $\frac{9!}{3!\,3!\,3!}=1{,}680$ such colorings.`
    },
    "rv-hmmt10": {
      kind: "review", slug: "2010-hmmt-february-combinatorics-5", uses: ["C2.7", "C2.8"],
      answer: "20503", prompt: "Enter the number of ways.",
      solution: String.raw`A way to pay is a solution of $2a+5b+10c=2010$ in nonnegative integers. Parity removes one variable at once, and what remains is a distribution count with a slack variable ({{go:C2.7.1|stars and bars}}).

The left side is even only if $b$ is even; put $b=2t$. Then $a+5t+5c=1005$. For any $t,c\ge0$ with $5(t+c)\le1005$, that is $t+c\le201$, there is exactly one $a\ge0$. So we count pairs with $t+c+s=201$, where $s\ge0$ is the slack: $\binom{203}2=20{,}503$.

In {{go:C2.8:thm-encode|generating functions}}, the answer is the coefficient of $x^{2010}$ in $\frac1{(1-x^2)(1-x^5)(1-x^{10})}$. The substitution $b=2t$ is the step that makes this coefficient easy to read: grouping the notes as $2$s and pairs of $5$s leaves the coefficient of $x^{1005}$ in $\frac1{(1-x)(1-x^5)^2}$, which is the slack count above.`
    },
    "rv-cmimc19": {
      kind: "review", slug: "2019-cmimc-combinatorics-and-computer-science-2", uses: ["C2.11", "C2.1"],
      answer: "114", prompt: "Enter the number of colorings.",
      solution: String.raw`The cube's vertices split into two sets of four with every edge between the sets: the cube is {{go:C2.11:def-bip|bipartite}}. Color one set first; then each vertex of the other set is constrained by its three neighbors, all in the first set, and the count is a short {{go:C2.1.4|casework}} on how the first set is colored.

Call the two sets $X$ and $Y$. Each vertex of $Y$ is joined to the three vertices of $X$ other than the one diagonally opposite it. A vertex of $Y$ may take any color missing from its three neighbors.
- __$X$ uses one color__ ($3$ ways). Every vertex of $Y$ has $2$ choices: $3\cdot2^4=48$.
- __$X$ uses two colors, three and one__ ($3\cdot2\cdot4=24$ ways). The vertex of $Y$ opposite the single one sees only the majority color and has $2$ choices; the other three see both colors and have $1$. That gives $24\cdot2=48$.
- __$X$ uses two colors, two and two__ ($3\cdot\binom42=18$ ways). Every vertex of $Y$ sees both colors and has $1$ choice: $18$.
- __$X$ uses all three colors__, one of them twice. The vertex of $Y$ opposite one of the two repeated vertices sees all three colors and has no choice, so there are $0$ colorings.

The total is $48+48+18=114$.`
    },
    "rv-mmaths20": {
      kind: "review", slug: "2020-mmaths-individual-9", uses: ["C2.5", "C2.3"],
      answer: "232", prompt: "Enter the number of ways.",
      solution: String.raw`The condition is local, on windows of three, and the largest number is the one the condition restricts most. Where can it go? Its place splits the problem into smaller problems of the same kind, a {{go:C2.5.5|recurrence}}.

Let $a_n$ count the good orders of $1,\dots,n$. If $n$ stood in position $k\ge3$, it would be the largest and rightmost of positions $k-2,k-1,k$. So $n$ is first or second.
- __$n$ first.__ Every window containing it has it on the left, and the other windows lie in positions $2$ to $n$, which must hold a good order of the rest: $a_{n-1}$ ways.
- __$n$ second.__ The windows through position $2$ have $n$ on the left or in the middle, so they are fine. The first position may hold any of the other $n-1$ numbers, and positions $3$ to $n$ a good order of the remaining $n-2$: $(n-1)a_{n-2}$ ways.

So $a_n=a_{n-1}+(n-1)a_{n-2}$, with $a_1=1$ and $a_2=2$, and $a_3,\dots,a_7$ are $4,10,26,76,232$.

This is the recurrence of the involutions, the permutations that are their own inverse, whose {{go:C2.3:thm-cycles|cycles}} have length $1$ or $2$: the element $n$ is fixed ($a_{n-1}$) or swapped with one of the other $n-1$ elements ($(n-1)a_{n-2}$). Matching the two cases gives a bijection between the good orders and the involutions of $\{1,\dots,7\}$.`
    },
    "rv-lehigh25": {
      kind: "review", slug: "2025-lehigh-math-contest-19", uses: ["C2.1", "C2.6"],
      answer: "5690", prompt: "Enter the number.",
      solution: String.raw`Each digit after the first is limited only by the digit before it, so a number is built by a two-way choice at every step ({{go:C2.6:def-state|the previous digit is the state}}). Counting by length then says how long the $500$th number is, and its place among the numbers of that length is found in {{go:C2.1:def-lex|lexicographic order}}.

__Counting by length.__ A $k$-digit base-$3$ number of this kind has first digit $1$ or $2$, and each later digit is one of the two digits different from the one before: $2^k$ numbers. The totals through lengths $1$ to $8$ are $2,6,14,30,62,126,254,510$. So the $500$th number has $8$ digits, and it is the $500-254=246$th of them.

__Finding the 246th.__ Write each choice as a bit: at the first digit, $0$ for $1$ and $1$ for $2$; afterwards, $0$ for the smaller and $1$ for the larger of the two allowed digits. Numbers with the same number of digits compare by their first different digit, and there a larger choice gives a larger number. So the $8$-digit numbers in increasing order correspond to the bit strings $00000000$ to $11111111$ in increasing order, and the $246$th is $245$ in binary, $11110101$. Reading the bits in turn gives the digits $2$, $1$, $2$, $1$, $0$, $2$, $0$, $2$ (for example, the third bit is $1$ and the digits other than the previous $1$ are $0$ and $2$, so the digit is $2$). The number is $21210202_3=2\cdot3^7+3^6+2\cdot3^5+3^4+2\cdot3^2+2=5690$.`
    },
    "rv-hmmt11": {
      kind: "review", slug: "2011-hmmt-november-theme-5", uses: ["C2.3", "C2.10"],
      answer: "8287", prompt: "Enter the sum.",
      solution: String.raw`A sum over all orders of a count inside each order is a count of pairs (order, increasing subsequence), and it is easier taken the other way: fix the positions first and count the orders that are increasing there ({{go:C2.3:thm-double|double counting}}).

Fix a set of $k\ge2$ positions among the six. An order is increasing on them when the $k$ values there appear in increasing order; by symmetry that happens in $\frac1{k!}$ of the $6!=720$ orders. So
$$\begin{aligned}\sum_\pi S(\pi)&=\sum_{k=2}^{6}\binom6k\frac{720}{k!}\\&=5{,}400+2{,}400+450+36+1\\&=8{,}287.\end{aligned}$$

In the language of {{go:C2.10:thm-ind|indicators}}, this is $720$ times the expected number of increasing subsequences of a random order, and each set of positions contributes the probability $\frac1{k!}$.`
    },
    "rv-hmmt16": {
      kind: "review", slug: "2016-hmmt-november-theme-8", uses: ["C2.10", "C2.1"],
      answer: "54/7", prompt: "Enter the expected number.",
      solution: String.raw`The expectation is an average over the seven equally likely values of $i$ ({{go:C2.10:def-exp|expected value}}), so the work is to count crossings for each $i$. Two chords of a convex polygon cross inside it exactly when their endpoints alternate around the polygon, which is the counting-figures idea of {{go:C2.1.3|Chapter C2.1}}. As the official answer does, read each painted line as the segment joining its two vertices.

For a fixed $i$, the painted segments are $P_jP_{j+i}$ (indices mod $8$). The values $i$ and $8-i$ paint the same segments.
- $i=1,7$: the sides. No two cross inside: $0$.
- $i=2,6$: eight segments. $P_jP_{j+2}$ crosses exactly the two segments with one endpoint at $P_{j+1}$, so there are $\frac{8\cdot2}2=8$ crossings.
- $i=3,5$: eight segments. $P_jP_{j+3}$ crosses those with exactly one endpoint at $P_{j+1}$ or $P_{j+2}$, which are four segments: $\frac{8\cdot4}2=16$.
- $i=4$: the four long diagonals, each painted from both ends. Every two cross: $\binom42=6$.

The expected number is $\frac{0+8+16+6+16+8+0}7=\frac{54}7$.`
    },
    "rv-aime10": {
      kind: "review", slug: "2010-aime-i-4", uses: ["C2.8", "C2.9"],
      answer: "515", prompt: "Enter $m+n$.",
      solution: String.raw`The number of heads is a sum over three independent coins, and a sum of independent counts is a product of {{go:C2.8:thm-encode|generating functions}}. "The same number" then asks for the sum of the squares of the probabilities, since Jackie and Phil flip independently ({{go:C2.9.2|Chapter C2.9}}).

The two fair coins contribute $\left(\frac{1+x}2\right)^2$ and the biased coin $\frac{3+4x}7$, so the probabilities of $0,1,2,3$ heads are the coefficients of
$$\frac{(1+x)^2(3+4x)}{28}=\frac{3+10x+11x^2+4x^3}{28}.$$
Both get $k$ heads with probability $\left(\frac{c_k}{28}\right)^2$, so the answer is
$$\frac{3^2+10^2+11^2+4^2}{28^2}=\frac{246}{784}=\frac{123}{392},$$
and $m+n=515$.`
    },
    "rv-hmmt05": {
      kind: "review", slug: "2005-hmmt-february-combinatorics-3", uses: ["C2.9", "C2.3"],
      answer: "1/2", prompt: "Enter the probability.",
      solution: String.raw`The probabilities $\frac{n-1}6$ rise from $0$ to $1$ symmetrically about Game 4, which suggests a symmetry between the two teams. To use it, first make every series the same length, the device of {{go:C2.9.3|Chapter C2.9}}: imagine all seven games played. The team that wins at least four of the seven is the team that wins the real series, since the games after the decision cannot change who reached four wins first.

Now map each outcome of the seven games to the outcome in which Game $n$'s result is the opposite of Game $(8-n)$'s in the original. This {{go:C2.3:def-bij|bijection}} swaps which team wins four games. It keeps probabilities: the Red Sox win Game $n$ with probability $\frac{n-1}6$, and the Yankees win Game $8-n$ with probability $1-\frac{7-n}6=\frac{n-1}6$, the same. So the outcomes where the Red Sox win the series have the same total probability as those where the Yankees do, and each is $\frac12$.`
    },
    "rv-aime93": {
      kind: "review", slug: "1993-aime-7", uses: ["C2.7", "C2.9"],
      answer: "5", prompt: "Enter the sum.",
      solution: String.raw`Whether the brick fits depends only on how the six numbers compare, not on their values, and every way of choosing which three of the six are the brick's is equally likely. So the probability is a count of patterns, and the condition, "each dimension of the brick below the matching one of the box", is a ballot condition counted by the {{go:C2.7:def-catalan|Catalan numbers}}.

Sort the six numbers drawn. Exactly $\binom63=20$ ways of marking three of them as the brick's are equally likely ({{go:C2.9:thm-condcount|a uniform model}}). Sort the brick's dimensions $a_1<a_2<a_3$ and the box's $b_1<b_2<b_3$: the brick fits after a rotation exactly when $a_k<b_k$ for each $k$. Reading the six numbers in increasing order and writing A for a brick dimension and B for a box dimension, that says that every initial stretch has at least as many A's as B's. Such words of three A's and three B's are counted by $C_3=5$. So $p=\frac5{20}=\frac14$, and the sum is $5$.`
    },
    "rv-smt19": {
      kind: "review", slug: "2019-smt-discrete-6", uses: ["C2.6", "C2.9"],
      answer: "1/182", prompt: "Enter the probability.",
      solution: String.raw`Only the running sum modulo $3$ matters, so it is the {{go:C2.6:def-state|state}}. A multiple of $3$ does not change the state, and from a nonzero state only one of the residues $1$ and $2$ is allowed next, which makes the order of the residues almost forced.

Among $1,\dots,13$ there are four multiples of $3$, five numbers $\equiv1$ and four $\equiv2$. From state $1$, adding a $2$ gives $0$, so the next nonzero residue must be $1$ (to state $2$); from state $2$ it must be $2$ (to state $1$). Starting with a $1$, the nonzero residues must come in the order $1,1,2,1,2,1,2,1,2$, which uses five $1$s and four $2$s, as available. Starting with a $2$ would need $2,2,1,2,1,2,1,2,1$, five $2$s, which is impossible. And a multiple of $3$ may not come first, as the sum would then be $0$; anywhere else it is harmless.

In a random order the nine numbers not divisible by $3$ appear with their residues in each of the $\binom94=126$ patterns equally often, and independently of where the multiples of $3$ sit ({{go:C2.9:thm-exch|exchangeable positions}}). The first number is not a multiple of $3$ with probability $\frac9{13}$. So the probability is $\frac1{126}\cdot\frac9{13}=\frac1{182}$.`
    },
    "rv-umd05": {
      kind: "review", slug: "2005-umd-hsmc-part-i-22", uses: ["C2.11", "C2.4"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The condition talks about handshakes that happened, but it is about the few that did not. So draw the {{go:C2.11:def-graph|graph}} $H$ of the missing handshakes: the people who shook every hand are the isolated vertices of $H$, and the question asks how many vertices of $H$ can have an edge. The extremal answer then needs a matching example ({{go:C2.4.6|bound and construction}}).

In $H$, the condition says that among any four people one is joined to none of the other three. Two edges of $H$ with no common end break it: their four ends are all joined inside the group. So do three edges at one person: that person and the other three ends are all joined. So every two edges of $H$ share an end, and no person is on three edges. Two edges share an end; a third edge must meet both without making a vertex of degree three, so it joins their free ends and the three edges form a triangle; and a fourth edge cannot meet all three. So $H$ has no edges, one edge, a path of two edges, or a triangle: at most $3$ people miss a handshake.

Three is possible: let three people not shake hands with each other and every other handshake happen. In any group of four, at least one person is outside the triangle and has shaken hands with everyone. So at least $2005-3=2002$ people shook every hand, choice (D).`
    },
    "rv-bmt25": {
      kind: "review", slug: "2025-bmt-discrete-math-7", uses: ["C2.5", "C2.3"],
      answer: "845", prompt: "Enter the number of ways.",
      solution: String.raw`Each person moves at most one seat, so a seating is a choice of a move ($-1$, $0$ or $1$) for each person, with no two in one seat. A person who moves one way forces a neighbor to move, and following that chain splits the seatings into two kinds: the moves that pair people up, which match {{go:C2.3:def-bij|bijectively}} with the ways to split a ring of fourteen seats into single seats and adjacent pairs, and the rotations.

Suppose the person in seat $i$ moves to seat $i+1$. Then the person there must move too: back to seat $i$ (a swap) or on to seat $i+2$. If on, the person in seat $i+2$ can neither stay nor move back to seat $i+1$, both taken, so moves on as well, and so on around the table: everyone moves one seat clockwise. The same holds counterclockwise. So either everyone rotates ($2$ seatings), or everyone stays or swaps with a neighbor.

The seatings of the second kind are the splittings of the ring of $14$ seats into single seats and adjacent pairs. If seats $14$ and $1$ are not paired, what remains is a splitting of a row of $14$ seats; if they are, a splitting of a row of the other $12$. A row of $n$ seats has $T_n$ splittings, where $T_n=T_{n-1}+T_{n-2}$ with $T_0=T_1=1$ (the last seat is single or paired with the one before it), the recurrence of {{go:C2.5:thm-domino|domino tilings of a strip}}. The table of $T_n$ gives $T_{12}=233$ and $T_{14}=610$, so there are $610+233=843$ such seatings, and $843+2=845$ in all.`
    },
    "rv-amc10": {
      kind: "review", slug: "2010-amc-12a-25", uses: ["C2.7", "C2.3"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Two facts from geometry turn this into counting: a convex cyclic quadrilateral is determined, up to rotation and translation, by its four sides in order around it; and positive sides $a,b,c,d$ in that order give one exactly when each side is less than the sum of the others, that is, less than $16$ here. So count the sequences of sides with an {{go:C2.7:thm-cap|upper bound}}, then count the classes under rotation ({{go:C2.3:thm-classes|classes when nothing is fixed}}, with a correction for the sequences a rotation fixes). A reflection reverses the order, which is a different quadrilateral unless a rotation also produces it.

__Sequences.__ Positive solutions of $a+b+c+d=32$ number $\binom{31}3=4495$. A side of $16$ or more can occur at most once, and the solutions with $a\ge16$ number $\binom{16}3=560$ (put $a=a'+15$, $a'\ge1$, $a'+b+c+d=17$). So $4495-4\cdot560=2255$ sequences are allowed.

__Classes.__ Rotating the sequence one place at a time gives up to four sequences for one quadrilateral. A sequence equals its rotation by two places when it is $(a,b,a,b)$ with $a+b=16$: $15$ sequences. Among them only $(8,8,8,8)$ is fixed by a rotation by one place. So $(8,8,8,8)$ is a class of one, the other $14$ form $7$ classes of two, and the remaining $2240$ sequences form $560$ classes of four. That is $1+7+560=568$ quadrilaterals, choice (C).`
    },
    "rv-amc24": {
      kind: "review", slug: "2024-amc-12b-25", uses: ["C2.9", "C2.2", "C2.7"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Independence of two events about Frida's ball is an equation between counts of Pablo's balls, so first translate the definition of {{go:C2.9.1|independence}} into the four counts. The equation has a few shapes of solution, and each shape is counted by a {{go:C2.7:thm-multi|multinomial coefficient}} or, for the overlapping ones, by {{go:C2.2:thm-pie|inclusion and exclusion}}.

__The condition.__ Let $a,b,c,d$ be the numbers of red striped, red dotted, blue striped and blue dotted balls, so $a+b+c+d=6$. Frida's ball is red and striped with probability $\frac a6$, red with probability $\frac{a+b}6$ and striped with probability $\frac{a+c}6$. Independence says $6a=(a+b)(a+c)$, that is, $a(6-a-b-c)=bc$, or $ad=bc$.

Each ball is one of the four kinds with probability $\frac14$, so Pablo's $4^6=4{,}096$ outcomes, sequences of kinds for the six balls, are equally likely.
- __$ad=bc=0$.__ Then $a$ or $d$ is $0$ and $b$ or $c$ is $0$, so the balls are all red, all blue, all striped or all dotted. Each of these four events has $2^6=64$ sequences, and two of them overlap only when they are a color and a pattern, in one sequence. By inclusion and exclusion there are $4\cdot64-4=252$ sequences.
- __$ad=bc>0$.__ With $a+b+c+d=6$, the only possibility is $ad=bc=2$, with $\{a,d\}=\{b,c\}=\{1,2\}$: four choices of $(a,b,c,d)$, each with $\frac{6!}{1!\,1!\,2!\,2!}=180$ sequences, so $720$.

The probability is $\frac{252+720}{4{,}096}=\frac{972}{4{,}096}=\frac{243}{1{,}024}$, so $m=243$, choice (A).`
    },
    "rv-pumac17": {
      kind: "review", slug: "2017-pumac-division-a-combinatorics-6", uses: ["C2.9", "C2.10", "C2.3"],
      answer: "13446", prompt: "Enter $n$.",
      hints: [String.raw`How is the number of steps forward distributed? In the sum for $E_n$, can the factor $\frac1{k+1}$ be absorbed into the binomial coefficient?`],
      solution: String.raw`After $n$ steps Jackson has moved forward a {{go:C2.9:thm-binom|binomial}} number $X$ of times, and $d_n=1+X$. The expectation of $\frac1{1+X}$ is a sum with $\frac1{k+1}$ in each term, and the {{go:C2.3:thm-chair|committee–chair identity}} in the form $\frac1{k+1}\binom nk=\frac1{n+1}\binom{n+1}{k+1}$ turns it into a binomial sum that adds up.

With $p=0.15$ and $q=0.85$, by the {{go:C2.10:def-exp|definition of expected value}},
$$\begin{aligned}E_n&=\sum_{k=0}^{n}\binom nk p^kq^{n-k}\frac1{k+1}\\&=\frac1{(n+1)p}\sum_{k=0}^{n}\binom{n+1}{k+1}p^{k+1}q^{n-k}\\&=\frac{1-q^{n+1}}{(n+1)p},\end{aligned}$$
since the last sum is $(p+q)^{n+1}$ without its term $q^{n+1}$. So
$$\frac1{E_n}=\frac{0.15(n+1)}{1-0.85^{n+1}}.$$
For $n$ in the thousands, $0.85^{n+1}$ is far below $10^{-900}$, so $\frac1{E_n}$ exceeds $0.15(n+1)$ by a negligible amount. We need $0.15(n+1)>2017$ up to that amount: $n+1>13{,}446.\overline6$. For $n=13{,}445$, $0.15\cdot13{,}446=2016.9$, which stays below $2017$; for $n=13{,}446$, $0.15\cdot13{,}447=2017.05>2017$. The least $n$ is $13{,}446$.`
    },
    "rv-pumac25": {
      kind: "review", slug: "2025-pumac-division-a-combinatorics-3", uses: ["C2.4", "C2.11"],
      answer: "12", prompt: "Enter the number of squares.",
      hints: [String.raw`In a checkerboard coloring with black corners, how many squares has each color? If the squares other than the start can be covered by dominoes, which player can always answer a move?`, String.raw`If the start is white, can Alice answer every move with a domino partner? Which square should the dominoes leave out, and why can Bob never reach it?`],
      solution: String.raw`A game on a board where each move goes to an adjacent square is played on the grid {{go:C2.11:def-graph|graph}}, and a strategy that always has an answer comes from pairing squares by dominoes, a {{go:C2.11:def-match|matching}}. Which player can use the pairing is decided by a coloring count ({{go:C2.4.4|Chapter C2.4}}).

Color the board like a checkerboard with black corners: $13$ black squares and $12$ white. A domino covers one of each.

__Bob wins from a black square.__ The other $24$ squares can then be covered by $12$ dominoes. Number the rows and columns $0$ to $4$, so a square $(r,c)$ is black when $r+c$ is even. For a black start in an even row $r$ (so $c$ is even too), cover the rows above and below in vertical pairs and the start's row in horizontal pairs on each side of it (an even number of squares on each side). The odd-row starts are the four squares diagonal to a corner, all alike; for $(1,1)$, pair $(0,0)$–$(0,1)$, $(0,2)$–$(0,3)$, $(0,4)$–$(1,4)$, $(1,0)$–$(2,0)$, $(1,2)$–$(1,3)$, $(2,1)$–$(2,2)$, $(2,3)$–$(2,4)$, and rows $3$ and $4$ vertically. Bob answers every move into a domino with a move to its partner. The visited squares are always the start and whole dominoes, so the partner is free, and Alice is the one who runs out of moves.

__Alice wins from a white square.__ Take $12$ dominoes covering every square except one black square $u$. Alice moves to the partner of the stone's square, now and after each of Bob's moves; the visited squares are then whole dominoes, so the partner is free, as long as Bob never steps on $u$. Suppose he did. The stone's path $s=x_0,x_1,\dots,x_{2k}=u$ alternates between domino pairs $x_0x_1,x_2x_3,\dots$ and Bob's steps $x_1x_2,\dots,x_{2k-1}x_{2k}$. Trading the pairs on the path for Bob's steps gives $12$ dominoes covering every square but $s$. But those would cover $12$ white squares, while only $11$ white squares other than $s$ exist. So Bob never reaches $u$, and Alice always has a move.

Alice wins exactly from the $12$ white squares.`
    },
    "rv-pumac08": {
      kind: "review", slug: "2008-pumac-division-b-combinatorics-4", uses: ["C2.4", "C2.11"],
      answer: "4068434225296", prompt: "Enter the number of pairs.",
      hints: [String.raw`In a checkerboard coloring, what does each domino cover? Which pairs can never work?`, String.raw`For the other pairs, is there one closed route through all the squares, moving between neighbors, that would settle every pair at once?`],
      solution: String.raw`A domino covers one square of each checkerboard color, the {{go:C2.4.4|coloring argument}}, so the colors of the removed squares are the first thing to check. That rules out half the pairs; for the rest a construction is needed, and a {{go:C2.11:def-ham|Hamilton cycle}} through all the squares gives one for every pair at once.

__Necessary.__ The board has $2008\cdot2009$ squares, half of each color. If both removed squares had one color, the rest would have two more squares of the other color, and dominoes could not cover it. So the two squares have different colors.

__Sufficient.__ There is a closed route through every square, moving between neighbors. Take the board with $2008$ rows. Go right along the top row; then snake back and forth through the other $2007$ rows, using every column but the first. Since the snake covers an odd number of rows and starts at the right, it ends at the left, in the second column of the bottom row; step into the first column and return up it to the start. Colors alternate along the route, so a black square and a white square are an odd number of steps apart on it, and the squares strictly between them, on either side, are even in number. Removing the two squares therefore cuts the route into two pieces of even length; cut each into consecutive pairs of neighbors, which are dominoes.

So the pairs that work are exactly a black square with a white square: $\left(\frac{2008\cdot2009}2\right)^2=2{,}017{,}036^2=4{,}068{,}434{,}225{,}296$.`
    },
    "rv-hmmtn26": {
      kind: "review", slug: "2026-hmmt-november-general-10", uses: ["C2.11", "C2.10"],
      answer: "4950/197", prompt: "Enter the expected number.",
      hints: [String.raw`Can the built tunnels contain a cycle? What does the answer say about the number of components?`, String.raw`Each city funds one tunnel. When are fewer than $100$ tunnels built?`],
      solution: String.raw`The number of components of a graph is hard to reach directly, but for a {{go:C2.11:def-tree|forest}} it is the number of vertices minus the number of edges ({{go:C2.11:thm-forest|edges and components}}). So first show the built tunnels form a forest; then the expectation is about the number of tunnels, which {{go:C2.10:thm-ind|indicators}} handle.

__No cycle.__ Suppose the built tunnels contained a cycle of $k$ cities and $k$ tunnels. Each tunnel on it is funded by one of its ends, and a city funds only one tunnel, so the $k$ cities fund the $k$ tunnels, one each. Going around the cycle, each city then funds the tunnel to the next city and not the one from the previous city, so each tunnel is cheaper than the one before it. Around the whole cycle this is impossible.

__Counting.__ The $100$ cities fund $100$ tunnels, counted with repetition, and a tunnel is counted twice exactly when both its ends fund it. So the number of tunnels built is $100-M$, where $M$ is the number of tunnels funded by both ends, and the number of components is $100-(100-M)=M$.

A tunnel between $u$ and $v$ is funded by both ends when it is the cheapest of the $99+99-1=197$ tunnels at $u$ or $v$. All orders of those costs are equally likely, so this has probability $\frac1{197}$. By {{go:C2.10:thm-linear|linearity}}, the expected number of components is $\binom{100}2\cdot\frac1{197}=\frac{4{,}950}{197}$.`
    }
  }
};
