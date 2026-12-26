// New curriculum, Combinatorics & Probability II, Chapter C2.5: Counting with Recurrence Relations
// (combinatorics-2/C2.5). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.5.md
// (batch plan: curriculum/batches/B2-four-subjects.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_05.py (brute-force enumeration); figures by figures/c2_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.5"] = {
  title: "Counting with Recurrence Relations",
  opening: {
    body: String.raw`{{item:open-list}}

Listing works for a $2\times4$ board. For a $2\times12$ board there are $233$ tilings, and for a $2\times30$ board more than a million; nobody lists those. Yet every large tiling is a small tiling with something added at the end. This chapter turns that observation into a method: count the objects of size $n$ from the counts for smaller sizes.

The method has one real question, and the chapter keeps asking it: __what is the least information about a partial object that tells you how it can be finished?__ For tilings, the length of the board is enough. For colorings of a ring, you must also remember how the first sector was colored. For a walk, you remember where it is. That information is the __state__, and choosing it well is most of the work.

### What you need

- First- and last-step recursion and shortest lattice paths (C1.8).
- Organized casework and enumeration (C2.1); derangements by inclusion–exclusion (C2.2).
- Probability as a ratio of equally likely outcomes (C1.5).
- Closed forms for linear recurrences are __not__ needed: here we compute by tables. Chapter A2.10 solves such recurrences in general.`
  },
  sections: {
    "C2.5.1": {
      body: String.raw`Let $T_n$ be the number of tilings of a $2\times n$ board by $1\times2$ dominoes. Look at how a tiling covers the leftmost column ({{ref:fig:domino-split}}).

{{fig:domino-split}}

- __A vertical domino__ covers the column. What remains is any tiling of a $2\times(n-1)$ board.
- __Otherwise__ the top-left square is covered by a horizontal domino. Then the bottom-left square can only be covered by a horizontal domino too, and what remains is any tiling of a $2\times(n-2)$ board.

:::theorem thm-domino | Domino tilings of a strip | domino recurrence
The number $T_n$ of domino tilings of a $2\times n$ board satisfies $T_n=T_{n-1}+T_{n-2}$ for $n\ge2$, with $T_0=1$ and $T_1=1$.
:::

The two cases are __disjoint__ (the left column is either one vertical domino or not), __exhaustive__ (every tiling is in one of them), and each is __reversible__: every tiling of the smaller board extends in exactly one way. Those three checks are what make a recurrence correct rather than merely plausible; leaving out the last one is the usual way to overcount. The value $T_0=1$ counts the empty tiling of the empty board, and it is the value that makes $T_2=T_1+T_0=2$ right.

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $T_n$ | $1$ | $1$ | $2$ | $3$ | $5$ | $8$ | $13$ | $21$ | $34$ | $55$ | $89$ |

These are the Fibonacci numbers, shifted by one place. The same recurrence counts every problem that splits on "a piece of size $1$ or a piece of size $2$ at the end".

{{item:c-stairs}}

{{item:ex-pumac14}}

### Practice

{{item:p-amc8}}

{{item:p-lehigh09}}

{{item:p-amc09}}`
    },
    "C2.5.2": {
      body: String.raw`Color a row of $n$ squares with $k$ colors so that neighbors differ. The first square has $k$ choices and each later one $k-1$, so there are $k(k-1)^{n-1}$ colorings: one number, the length, is enough to continue.

Now bend the row into a ring of $n$ sectors, so that the last sector also touches the first ({{ref:fig:ring}}).

{{fig:ring}}

{{item:c-overcount}}

The fix is to remember more. Among the row colorings with neighbors different, let $a_n$ count those whose two __end__ squares differ (exactly the ring colorings) and $b_n$ those whose end squares are equal.

Every row coloring is counted once: $a_n+b_n=k(k-1)^{n-1}$. A row coloring of length $n$ with equal ends is the same as a coloring of the first $n-1$ squares whose ends differ (square $n$ is then forced to copy square $1$, which is allowed because square $n-1$ differs from square $1$): $b_n=a_{n-1}$. So
$$a_n=k(k-1)^{n-1}-a_{n-1},$$
starting from $a_2=k(k-1)$: in a row of two squares the ends are the two neighbors, so they always differ. With $k=3$ colors the recurrence is $a_n=3\cdot2^{n-1}-a_{n-1}$ with $a_2=6$:

| $n$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|
| $3\cdot2^{n-1}$ | $6$ | $12$ | $24$ | $48$ | $96$ |
| $a_n$ | $6$ | $6$ | $18$ | $30$ | $66$ |

Each $a_n$ is $2$ away from a power of $2$: $6=4+2$, $6=8-2$, $18=16+2$, $30=32-2$, $66=64+2$. The power is $2^n=(k-1)^n$, and the correction $\pm2=\pm(k-1)$ alternates in sign.

:::theorem thm-ring | Colorings of a ring | the ring-coloring formula
The number of ways to color a ring of $n\ge2$ sectors with $k$ colors so that neighboring sectors differ is
$$a_n=(k-1)^n+(-1)^n(k-1).$$
:::

__Proof.__ For $n=2$ the formula gives $(k-1)^2+(k-1)=k(k-1)=a_2$. If it holds for $a_{n-1}$, substituting it into the recurrence gives the formula for $a_n$:
$$\begin{aligned}&k(k-1)^{n-1}-(k-1)^{n-1}-(-1)^{n-1}(k-1)\\&\quad=(k-1)^n+(-1)^n(k-1).\end{aligned}$$
$\square$

{{item:ex-ring}}

### Practice

{{item:p-pumac09}}

{{item:p-umd19}}

{{item:p-ring}}`
    },
    "C2.5.3": {
      body: String.raw`Chapter C1.8 counted paths on a grid of points that move one unit right ($R$) or one unit up ($U$) at each step. A path from $(0,0)$ to $(m,n)$ is a word of $m$ letters $R$ and $n$ letters $U$, and every such word is a path, so there are $\binom{m+n}m$ of them. The formula depends on that last fact. Change the grid a little and it fails.

{{item:c-block}}

Subtraction repairs one blocked point, but two blocked points need inclusion–exclusion, and ten need much more. A new kind of step breaks the formula in a different way. If a path may also move diagonally, from $(i,j)$ to $(i+1,j+1)$, its words no longer all have the same length, and no single binomial coefficient counts them. Both kinds of change call for a method that does not depend on a formula.

### Counting point by point

Look at the last step of a path. A right/up path that ends at $(2,2)$ arrives either from $(1,2)$, by a step $R$, or from $(2,1)$, by a step $U$.

{{item:c-arrive}}

The count at a point is the sum of the counts at the points one step before it. Nothing in that sentence uses the formula, so it still holds when the grid is changed. A blocked point is reached by no path, so its count is $0$, and the points after it simply receive nothing from it. An extra kind of step adds one more point to look back to.

:::theorem thm-grid | Counting paths point by point | the sum rule for paths
Paths start at a point $S$ and use a fixed set of steps, each of which increases $i+j$; some points are blocked. Let $F(P)$ be the number of paths from $S$ to $P$ that avoid the blocked points. Then $F(S)=1$, $F(P)=0$ at a blocked point, and at every other point
$$F(P)=\sum F(Q),$$
the sum over the points $Q$ from which one allowed step leads to $P$.
:::

__Proof.__ A path to an unblocked point $P\ne S$ has a last step, which comes from one of the points $Q$. Cutting off that step leaves a path to $Q$ avoiding the blocked points, and appending the step to such a path gives a path to $P$. So the paths to $P$ whose last step comes from $Q$ match the paths to $Q$ one to one. Paths with different last steps are different, and every path has a last step, so adding over $Q$ counts each path to $P$ exactly once. $\square$

Every step increases $i+j$, so the points can be filled in order of $i+j$: each point's count needs only counts that are already written. This way of computing, one point at a time from the points before it, is called __dynamic programming__, and the grid is its first picture.

{{item:c-lattice}}

{{item:ex-lattice}}

{{fig:lattice}}

{{item:ex-aime18}}

### Walks on a graph

The same rule works on any network of points and connections. A __graph__ is a set of points, its __vertices__, some pairs of which are joined by __edges__. A __walk__ moves along edges, one step at a time, and may return to a vertex it has visited. Now the steps do not increase anything, so the table is indexed by the number of steps as well as the vertex.

:::theorem thm-walk | Counting walks step by step | walk recurrence
Let $w_n(v)$ be the number of $n$-step walks from a fixed start that end at the vertex $v$. Then
$$w_{n+1}(v)=\sum_{u\text{ adjacent to }v}w_n(u).$$
:::

The proof is the one for {{ref:thm-grid}}: a walk of $n+1$ steps ending at $v$ is a walk of $n$ steps ending at a neighbor $u$ of $v$, followed by the step $u\to v$, and different walks or different neighbors give different longer walks. Here the pair (number of steps, vertex) plays the part of a point of the grid.

When the graph is symmetric, vertices that look alike can share an entry, which shrinks the table.

{{fig:cube-walks}}

{{item:ex-cube}}

{{item:c-triangle}}

{{item:ex-pumac09b}}

Chapter C2.6 takes the method further: it asks in general what must be recorded at each step, as the point or the vertex is recorded here, and proves that the table is right.

### Practice

{{item:p-pumac13}}

{{item:p-lehigh03}}

{{item:p-avoid}}

{{item:p-smt18}}

{{item:p-lehigh15}}

{{item:p-calgary22}}

{{item:p-lehigh26}}`
    },
    "C2.5.4": {
      body: String.raw`Many problems about sequences are path problems in disguise. Once a sequence is drawn as a path, the table of {{ref:thm-grid}} counts it, with a $0$ at every point the conditions forbid. This section is about the drawing; the counting is the method of Section C2.5.3.

A sequence of two kinds of events, such as goals by two teams, votes for two candidates or heads and tails, is a right/up path: the point $(i,j)$ records $i$ events of the first kind and $j$ of the second. A condition on every beginning of the sequence, such as "the home team is never behind", is a set of forbidden points.

{{item:c-behind}}

{{item:ex-score}}

### Paths with a boundary

The same sequence can also be drawn as a walk that goes up for one kind of event and down for the other. Then the conditions become a line the walk must not cross.

{{item:ex-amc26}}

Chapter C2.7 counts paths with a boundary by a formula, using reflection; the table works for every boundary, including those no formula fits.

### Practice

{{item:p-gmy19}}

{{item:p-votes}}

{{item:p-hmmt12}}`
    },
    "C2.5.5": {
      body: String.raw`In an unfamiliar problem no one tells you the state. A reliable way to find it: build the object from left to right, and ask what you must remember about what has been built so far in order to know which next moves are allowed. Remember exactly that and nothing more.

{{item:ex-amc07}}

{{item:c-state}}

### Recursion for probability

The same tables work for probabilities, with one change: each step's count is weighted by its probability. A probability can be computed as a count divided by a total only when the outcomes counted are equally likely, which is why a random walk that stops partway through is handled with probabilities directly, not by counting.

{{item:c-prob}}

{{item:ex-seats}}

### Practice

{{item:p-mbmt23}}

{{item:p-bmt25}}

{{item:p-amc19}}`
    },
    "C2.5.6": {
      body: String.raw`A __derangement__ of $n$ objects is a permutation that moves every object: no letter in its own envelope. Chapter C2.2 counted derangements by inclusion–exclusion. A recurrence gives the same numbers by a different route.

:::theorem thm-derange | Derangements | the derangement recurrence
The number $D_n$ of derangements of $n$ objects satisfies
$$\begin{gathered}D_n=(n-1)\left(D_{n-1}+D_{n-2}\right)\quad(n\ge2),\\D_0=1,\ D_1=0,\end{gathered}$$
and also $D_n=nD_{n-1}+(-1)^n$.
:::

Person $1$ receives some other person's object, say person $j$'s: $n-1$ choices of $j$, each giving the same number of derangements. Now split on what person $j$ receives.

- __Person $j$ receives person $1$'s object.__ The two have swapped, and the other $n-2$ people form any derangement: $D_{n-2}$ ways.
- __Person $j$ does not receive person $1$'s object.__ Then, apart from person $1$, every person must avoid one forbidden object: their own, except that person $j$ must avoid person $1$'s. That is a derangement of $n-1$ people: $D_{n-1}$ ways.

The second form follows by induction: if $D_{n-1}=(n-1)D_{n-2}+(-1)^{n-1}$, then $D_n=(n-1)D_{n-1}+(n-1)D_{n-2}=(n-1)D_{n-1}+D_{n-1}-(-1)^{n-1}=nD_{n-1}+(-1)^n$.

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $D_n$ | $1$ | $0$ | $1$ | $2$ | $9$ | $44$ | $265$ | $1{,}854$ |

Inclusion–exclusion gives a formula, $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$; the formula shows that $D_n$ is the integer nearest $\frac{n!}e$ for $n\ge1$, and the recurrence gives the table faster.

{{item:c-derange}}

{{item:ex-mmaths16}}

### Practice

{{item:p-lehigh14}}

{{item:p-amc25}}

{{item:p-hats}}`
    },
    "C2.5.7": {
      body: String.raw`The strings $001110$ and $010101$ both have three ones, but they look very different. The first has three __runs__ (maximal blocks of equal symbols: $00$, $111$, $0$) and two __switches__ (places where the symbol changes); the second has six runs and five switches. Counting by runs, rather than by positions, turns many string problems into counting compositions.

:::lemma lem-runs | Strings by their runs | ; run-length description
A binary string is determined by its first symbol and its run lengths, which alternate between the two symbols. The number of ways to write $m$ as an ordered sum of $r$ positive parts is $\dbinom{m-1}{r-1}$.
:::

The first statement holds because a run ends exactly where the symbol changes. For the second, write $m$ as a row of $m$ ones and choose $r-1$ of the $m-1$ gaps between them as dividers.

{{item:c-runs}}

{{item:ex-switch}}

{{item:ex-aime86}}

### Beyond runs

Runs describe a string by its blocks. Some conditions are not about blocks: a string that must avoid $ABBA$, or must contain a pattern exactly twice. For those, the table of Section C2.5.3 is used with a fuller record of the past, and Chapter C2.6 shows how to choose that record (Section C2.6.3 for patterns, Section C2.6.6 for counts).

### Practice

{{item:p-adjacent}}

{{item:p-pumac25}}

{{item:p-amc15}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A recurrence is a case split on the first or last piece that is disjoint, exhaustive and reversible ({{ref:thm-domino}}), with initial values checked against small cases, including the empty object. Paths are counted point by point: the count at a point is the sum of the counts at the points one step before it, with $0$ at a blocked point ({{ref:thm-grid}}), and the same rule counts walks on a graph ({{ref:thm-walk}}). When a single count loses information, more is recorded: the first color of a ring ({{ref:thm-ring}}), the current vertex of a walk, the position of a path, what has just been written. Derangements satisfy $D_n=(n-1)(D_{n-1}+D_{n-2})$ ({{ref:thm-derange}}). Strings can be counted by their runs ({{ref:lem-runs}}).

### Signals to look for

- "In how many ways" with a size $n$ and a local rule: try the last piece.
- A ring or a cycle: track the first choice, or subtract the row colorings with equal ends.
- Moves on a graph or a board: a table of counts per vertex, using symmetry to merge vertices.
- A grid with blocked points or unusual steps: fill in the table point by point.
- Restricted sequences: draw them as a lattice path, with forbidden points or a boundary line.
- A rule about neighbors in a string: runs, or a state recording the last few symbols.

### Where this goes next

Chapter C2.6 makes the table a general method: it asks what must be recorded at each step, proves that the table counts correctly, and applies it to patterns, tilings, regions and running totals. Chapter C2.7 counts paths with global restrictions by formulas (Catalan numbers, reflection). Chapter C2.8 turns recurrences into generating functions, and Chapter A2.10 solves linear recurrences in closed form.

### Reference cards

- [[recursive-counting]] Counting by the first or last step, and a recurrence.
- [[tiling-a-board]] Tilings counted by the piece that covers the first square.
- [[walk-counting-dp]] Counting paths square by square, adding the counts that lead in.
- [[states-recursion-prob]] Probabilities from the first step, one equation for each state.
- [[derangements]] The recurrence for permutations with no fixed point.`
  },
  items: {
    "c-behind": {
      kind: "checkpoint",
      q: String.raw`Let $(i,j)$ mean that the home team has $i$ goals and the visitors have $j$. Which points are forbidden if the home team is never behind?`,
      choices: [String.raw`$i<j$`, String.raw`$i\le j$`, String.raw`$i>j$`, String.raw`$i=j$`],
      answer: "A",
      solution: String.raw`The home team is behind when it has fewer goals, so when $i<j$. A tie, $i=j$, is allowed. On the grid, the forbidden points are the ones above the diagonal.`
    },
    "open-list": {
      kind: "checkpoint",
      q: String.raw`In how many ways can a $2\times4$ board be tiled by four $1\times2$ dominoes? List them.`,
      answer: "5",
      solution: String.raw`By the number of vertical dominoes: four vertical ($1$ way); two vertical and one horizontal pair (the pair stacked in columns $1$–$2$, $2$–$3$ or $3$–$4$: $3$ ways); no vertical (two horizontal pairs: $1$ way) ({{ref:fig:open-list}}). Total $5$.

{{fig:open-list}}`
    },
    "c-stairs": {
      kind: "checkpoint",
      q: String.raw`In how many ways can you climb $5$ stairs taking $1$ or $2$ stairs at a time?`,
      answer: "8",
      solution: String.raw`The last stride is $1$ or $2$, so $s_n=s_{n-1}+s_{n-2}$ with $s_0=s_1=1$: $1,1,2,3,5,8$. This is the domino recurrence again: a vertical domino is a $1$-stride, a pair of horizontal dominoes a $2$-stride.`
    },
    "ex-pumac14": {
      kind: "example", slug: "2014-pumac-division-b-combinatorics-5",
      title: "Look for independence first",
      solution: String.raw`__The rows do not interact.__ The $1\times2$ tiles cannot be rotated, so each tile lies in one row. A tiling of the $2\times10$ grid is a tiling of the top row and an independent tiling of the bottom row ({{ref:fig:rows}}).

{{fig:rows}}

__One row.__ A $1\times10$ strip tiled by $1\times1$ and $1\times2$ tiles: the last tile has length $1$ or $2$, so the counts satisfy the domino recurrence, $1,1,2,3,5,\dots$, and the strip of length $10$ has $89$ tilings.

So the count is $89^2=7{,}921$. A recurrence for the whole $2\times n$ grid would also work, but it needs states for a half-filled column; noticing the independence makes them unnecessary.`
    },
    "p-amc8": {
      kind: "practice", slug: "2010-amc-8-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The last stride is $1$, $2$ or $3$, so $s_n=s_{n-1}+s_{n-2}+s_{n-3}$ with $s_0=1$ and $s_n=0$ for $n<0$: $1,1,2,4,7,13,24$. So $s_6=24$, choice (E).`
    },
    "p-lehigh09": {
      kind: "practice", slug: "2009-lehigh-math-contest-22",
      answer: "63", prompt: "Enter the number of ways.",
      solution: String.raw`The climb must jump from step $7$ to step $9$. So it is a climb to step $7$ ($21$ ways, from the domino table), then the stride $7\to9$, then a climb of $3$ more steps ($3$ ways). Total $21\cdot3=63$. (Or tabulate $s_n$ with $s_8$ set to $0$.)`
    },
    "p-amc09": {
      kind: "practice", slug: "2009-amc-12b-21",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Look at the woman in seat $1$. If she stays, the other nine reseat in $r_9$ ways. If she moves to seat $2$, the woman from seat $2$ must move to seat $1$ (no one else can reach it), and the other eight reseat in $r_8$ ways. So $r_n=r_{n-1}+r_{n-2}$ with $r_1=1$, $r_2=2$, and $r_{10}=89$, choice (A): the reseatings correspond to domino tilings, a swap being a horizontal pair.`
    },
    "c-overcount": {
      kind: "checkpoint",
      q: String.raw`Why is $k(k-1)^{n-1}$ wrong for the colorings of a ring of $n$ sectors?`,
      choices: ["It counts colorings in which the first and last sectors have the same color", "It misses colorings that use only two colors", "It counts each coloring twice, once in each direction", "It is right, since every sector still has two neighbors"],
      answer: "A",
      solution: String.raw`The row count never compares sector $n$ with sector $1$, so it includes the row colorings whose ends match, which are not valid ring colorings. It does not double count: the sectors are labeled, so rotations count as different.`
    },
    "ex-ring": {
      kind: "example",
      title: "Five sectors, three colors",
      problem: String.raw`A circle is divided into $5$ sectors, labeled in order, as in {{ref:fig:ring}}. In how many ways can they be colored red, green or blue so that neighboring sectors have different colors?`,
      solution: String.raw`__By the recurrence.__ With $k=3$: $a_n=3\cdot2^{n-1}-a_{n-1}$, $a_2=6$. Then $a_3=12-6=6$, $a_4=24-6=18$, $a_5=48-18=30$.

__By the formula.__ $a_5=2^5+(-1)^5\cdot2=30$ ({{ref:thm-ring}}).

__A check on $a_3$.__ Three sectors in a ring are all mutually adjacent, so they use all three colors: $3!=6$ ways, matching the table.`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-b-combinatorics-2",
      answer: "34", prompt: "Enter the number of subsets.",
      solution: String.raw`Decide for $1,2,\dots,n$ in turn whether to take it. The state is whether the last number was taken. If $f_n$ counts the allowed subsets of $\{1,\dots,n\}$: either $n$ is not taken ($f_{n-1}$ ways) or $n$ is taken and $n-1$ is not ($f_{n-2}$ ways). With $f_0=1$, $f_1=2$: $1,2,3,5,8,13,21,34$, so $f_7=34$.`
    },
    "p-umd19": {
      kind: "practice", slug: "2019-umd-hsmc-part-i-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Color column by column; the state is the column's pair of colors. A column has $3\cdot2=6$ colorings. Given a column $(a,b)$, the next column $(c,d)$ needs $c\ne a$, $d\ne b$, $c\ne d$: $c$ is one of the two colors other than $a$; if $c=b$, $d$ may be either color other than $b$ ($2$ ways), and if $c$ is the third color, $d$ must be $a$ ($1$ way); {{ref:fig:columns}} shows the three for the column $R$ over $G$.

{{fig:columns}}

So each column allows $3$ next columns, and the total is $6\cdot3^{99}=2\cdot3^{100}$, choice (C).`
    },
    "p-ring": {
      kind: "practice",
      problem: String.raw`A wheel has $6$ sectors, labeled in order (a ring like the one in {{ref:fig:ring}}, with one more sector), to be colored with $4$ colors so that neighboring sectors differ. How many colorings are there?`,
      answer: "732",
      solution: String.raw`By {{ref:thm-ring}} with $n=6$, $k=4$: $3^6+3=732$. (By the recurrence: $a_2=12$, $a_3=36-12=24$, $a_4=108-24=84$, $a_5=324-84=240$, $a_6=972-240=732$.)`
    },
    "ex-cube": {
      kind: "example",
      title: "Walks on a cube, with states by distance",
      problem: String.raw`A bug walks along the edges of a cube, one edge per minute, starting at a vertex $A$. In how many ways can it be back at $A$ after $4$ minutes?`,
      solution: String.raw`__Merge alike vertices.__ Group the vertices by distance from $A$: $1$ vertex at distance $0$, $3$ at distance $1$, $3$ at distance $2$, $1$ at distance $3$ ({{ref:fig:cube-walks}}). From a vertex at distance $d$, $d$ edges lead one step closer and $3-d$ one step further. Let $(c_0,c_1,c_2,c_3)$ be the numbers of walks ending in each group.

__The table.__ Each group's new count is the sum, over the groups next to it, of their count times the number of edges into the new group from each of their vertices:

| minutes | $c_0$ | $c_1$ | $c_2$ | $c_3$ |
| $0$ | $1$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $3$ | $0$ | $0$ |
| $2$ | $3$ | $0$ | $6$ | $0$ |
| $3$ | $0$ | $21$ | $0$ | $6$ |
| $4$ | $21$ | $0$ | $60$ | $0$ |

(For example, at minute $3$: each of the $3$ walks at $A$ has $3$ ways out, and each of the $6$ walks at distance $2$ has $2$ ways back to distance $1$: $9+12=21$.)

So $21$ walks return to $A$. The total $21+60=81=3^4$ is a check: every walk has $3$ choices per minute.`
    },
    "c-triangle": {
      kind: "checkpoint",
      q: String.raw`How many walks of $3$ steps along the edges of a triangle start and end at the same vertex?`,
      answer: "2",
      solution: String.raw`Around the triangle in either direction. (By the table: after $1$ step $(0,1,1)$, after $2$ steps $(2,1,1)$, after $3$ steps $(2,3,3)$.)`
    },
    "ex-pumac09b": {
      kind: "example", slug: "2009-pumac-division-b-combinatorics-1",
      title: "Two states are enough",
      solution: String.raw`__The state.__ Only one thing matters: whether Macky has the ball. Let $m_n$ count pass sequences of length $n$ ending with Macky and $o_n$ those ending with one of the other two.

__The transitions.__ From Macky the ball goes to either other player; from another player it goes to Macky or to the third player. So $m_{n+1}=o_n$ and $o_{n+1}=2m_n+o_n$ ({{ref:fig:pass-states}}).

{{fig:pass-states}}

__The table.__ From $(m_0,o_0)=(1,0)$: $(0,2)$, $(2,2)$, $(2,6)$, $(6,10)$, $(10,22)$, $(22,42)$, $(42,86)$. After seven passes, $m_7=42$. (Check: $42+86=128=2^7$.)`
    },
    "p-calgary22": {
      kind: "practice", slug: "2022-calgary-junior-math-contest-9",
      answer: "48", prompt: "Enter the number of integers.",
      solution: String.raw`__The graph.__ The allowed pairs are the two-digit squares and three times squares: $16,25,36,49,64,81$ and $12,27,48,75$. Draw an arrow from the first digit to the second: $1\to6$, $2\to5$, $3\to6$, $4\to9$, $6\to4$, $8\to1$, $1\to2$, $2\to7$, $4\to8$, $7\to5$. The number is a walk in this graph from $4$ to $5$ ({{ref:fig:digit-graph}}).

{{fig:digit-graph}}

__Walks from $4$ to $5$.__ From $4$: to $9$ (a dead end) or to $8$, then $8\to1$, then $1\to6$ (which leads $6\to4$, back to the start) or $1\to2$, then $2\to5$ or $2\to7\to5$. So a number is some number $j\ge0$ of loops $4816$, then $4812$, then $5$ or $75$. Each loop adds $4$ digits; the final part $48125$ or $481275$ has $5$ or $6$ digits.

__Counting.__ The lengths are $4j+5$ and $4j+6$, at most $100$: $j=0,\dots,23$ in both cases. That is $24+24=48$ numbers.`
    },
    "p-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-32",
      answer: "90", prompt: "Enter the number of paths.",
      solution: String.raw`Going from the top-left to the bottom-right corner needs $4$ steps right and $4$ down. A diagonal step does one of each, so a $6$-move path has $2$ diagonal, $2$ right and $2$ down moves ({{ref:fig:king}}), in any order: $\dfrac{6!}{2!\,2!\,2!}=90$. (The table of {{ref:thm-grid}}, kept separately by number of moves, gives the same.)

{{fig:king}}`
    },
    "p-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-29",
      answer: "64", prompt: "Enter the number of paths.",
      solution: String.raw`__The state is the distance from the diagonal.__ The letter in row $r$, column $c$ depends only on $d=|r-c|$: $\mathrm L,\mathrm E,\mathrm H,\mathrm I,\mathrm G,\mathrm H$ for $d=0,1,\dots,5$ ({{ref:fig:p-lehigh03}}). Each move changes $d$ by exactly $1$. Spelling LEHIGH needs $d=0,1,2,3,4$ and then an $\mathrm H$; from $d=4$ the next square has $d=3$ (an $\mathrm I$) or $d=5$. So $d$ rises by $1$ at every move, and the path ends at a corner with $d=5$.

__Count backward from the corner.__ From the top-right corner, a path back to the diagonal makes $5$ moves, each left or down; every such choice stays in the table and ends on the diagonal. That is $2^5=32$ paths, and $32$ more for the other corner: $64$.

{{fig:p-lehigh03}}`
    },
    "c-block": {
      kind: "checkpoint",
      q: String.raw`How many paths with unit steps right and up go from $(0,0)$ to $(2,2)$ without passing through $(1,1)$?`,
      answer: "2",
      solution: String.raw`Of the $\binom42=6$ words, the four that start $RU$ or $UR$ pass through $(1,1)$ ({{ref:fig:c-block}}). Only $RRUU$ and $UURR$ are left: $2$ paths.

{{fig:c-block}}`
    },
    "c-arrive": {
      kind: "checkpoint",
      q: String.raw`With unit steps right and up and no blocked points, $3$ paths go from $(0,0)$ to $(1,2)$ and $3$ go to $(2,1)$. How many go to $(2,2)$?`,
      answer: "6",
      solution: String.raw`Every path to $(2,2)$ arrives from $(1,2)$ or from $(2,1)$, and each path to one of those points extends to $(2,2)$ in one way ({{ref:fig:c-arrive}}). So $3+3=6$, which agrees with $\binom42=6$.

{{fig:c-arrive}}`
    },
    "ex-aime18": {
      kind: "example", slug: "2018-aime-ii-8",
      title: "Unusual steps, the same rule",
      solution: String.raw`__The rule.__ A jump into $(x,y)$ comes from $(x-1,y)$, $(x-2,y)$, $(x,y-1)$ or $(x,y-2)$. By {{ref:thm-grid}}, with $F(0,0)=1$ and $F=0$ at points with a negative coordinate,
$$\begin{aligned}F(x,y)={}&F(x-1,y)+F(x-2,y)\\&+F(x,y-1)+F(x,y-2).\end{aligned}$$

__The table.__ Fill the rows from $y=0$ upward, each row from left to right:

| | $x=0$ | $1$ | $2$ | $3$ | $4$ |
| $y=4$ | $5$ | $20$ | $71$ | $207$ | $556$ |
| $y=3$ | $3$ | $10$ | $32$ | $84$ | $207$ |
| $y=2$ | $2$ | $5$ | $14$ | $32$ | $71$ |
| $y=1$ | $1$ | $2$ | $5$ | $10$ | $20$ |
| $y=0$ | $1$ | $1$ | $2$ | $3$ | $5$ |

For example, $F(2,2)=F(1,2)+F(0,2)+F(2,1)+F(2,0)=5+2+5+2=14$ ({{ref:fig:frog-jumps}}). The answer is $556$.

{{fig:frog-jumps}}

__Why not a formula.__ A route is a choice of jump lengths in each direction and an interleaving of them, so a formula exists, but it is a sum over all ways of writing $4$ as $1$s and $2$s twice over. The table is shorter and harder to get wrong.`
    },
    "p-pumac13": {
      kind: "practice", slug: "2013-pumac-division-b-combinatorics-3",
      answer: "181", prompt: "Enter the integer answer.",
      solution: String.raw`Put Fine Hall at $(0,0)$, McCosh at $(3,10)$ and Frist at $(2,4)$, and fill the table of {{ref:thm-grid}} with a $0$ at $(2,4)$; the entry at $(3,10)$ is $181$. With one blocked point, subtraction checks it: $\binom{13}3=286$ routes in all, and $\binom62\binom71=15\cdot7=105$ through Frist, leaving $181$.`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-general-14",
      answer: "208", prompt: "Enter the integer answer.",
      solution: String.raw`The forbidden points are the corners of the two black holes: $(1,4),(2,4),(1,5),(2,5)$ and $(3,1),(4,1),(3,2),(4,2)$. Fill the table of {{ref:thm-grid}} with $0$ at those eight points, row by row from $y=0$, each entry the sum of the one to its left and the one below ({{ref:fig:black-holes}}).

{{fig:black-holes}}

The answer is $208$. (Subtraction would need inclusion–exclusion over eight points; the table needs eight zeros.)`
    },
    "p-lehigh26": {
      kind: "practice", slug: "2026-lehigh-math-contest-20",
      hints: [String.raw`After the start, which points with $m+n\equiv1$ or $2\pmod3$ can lead to which?`],
      answer: "322", prompt: "Enter the integer answer.",
      solution: String.raw`The table of {{ref:thm-grid}} works, with $F(m,n)=F(m-1,n)+F(m,n-1)+F(m-1,n-1)$ and $0$ at the forbidden points, but the forbidden points also make the path rigid. Follow the sum $m+n$: a single step raises it by $1$ and a diagonal step by $2$. From a sum $\equiv1\pmod3$ a diagonal step would land on a multiple of $3$, so the step is single. From a sum $\equiv2$ a single step would, so the step is diagonal. Only the first step, from the origin, has a choice ({{ref:fig:diag-steps}}).

{{fig:diag-steps}}

__First step single.__ The sums are $0,1,2,4,5,7,\dots,26,28$: one single step, then $9$ pairs (single, diagonal). The $9$ diagonals reach $(9,9)$, so the $10$ single steps make up $(5,5)$: choose which $5$ go right, $\binom{10}5=252$ ways.

__First step diagonal.__ The sums are $0,2,4,5,7,\dots,26,28$: two diagonals, then $8$ pairs. The $10$ diagonals reach $(10,10)$ and the $8$ single steps make up $(4,4)$: $\binom84=70$ ways.

Every such choice keeps away from the forbidden points, since only the sums matter. The answer is $252+70=322$.`
    },
    "c-lattice": {
      kind: "checkpoint",
      q: String.raw`Fill in the table for paths with unit steps right and up from $(0,0)$ to $(3,2)$. How many are there?`,
      answer: "10",
      solution: String.raw`Rows from the bottom: $1,1,1,1$; then $1,2,3,4$; then $1,3,6,10$ ({{ref:fig:c-lattice}}). This agrees with $\binom52=10$.

{{fig:c-lattice}}`
    },
    "ex-lattice": {
      kind: "example",
      title: "A forbidden point, handled by a zero",
      problem: String.raw`How many paths with unit steps right and up go from $(0,0)$ to $(4,3)$ without passing through $(2,1)$?`,
      solution: String.raw`__The table.__ Fill in the counts of {{ref:thm-grid}} row by row, adding the entries to the left and below, and write $0$ at $(2,1)$ ({{ref:fig:lattice}}). The bottom row and left column are all $1$s; the entry at $(4,3)$ is $17$.

__A check by subtraction.__ All paths: $\binom73=35$. Paths through $(2,1)$: $\binom31$ to reach it and $\binom42$ from it to $(4,3)$, $3\cdot6=18$. So $35-18=17$.

__When the table wins.__ With several forbidden points, subtraction needs inclusion–exclusion over the points; the table needs one $0$ per point.`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-10b-12",
      title: "Heads always ahead",
      solution: String.raw`__As a walk.__ Track heads minus tails. The first toss puts the walk at $1$; each later toss moves it $+1$ or $-1$. The condition is that the walk never returns to $0$ during the remaining $5$ tosses.

__The table.__ Count walks by position, with position $0$ forbidden. After each toss, the counts at positions $1,2,\dots,6$ are:

| after toss | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | total |
| $1$ | $1$ | | | | | | $1$ |
| $2$ | | $1$ | | | | | $1$ |
| $3$ | $1$ | | $1$ | | | | $2$ |
| $4$ | | $2$ | | $1$ | | | $3$ |
| $5$ | $2$ | | $3$ | | $1$ | | $6$ |
| $6$ | | $5$ | | $4$ | | $1$ | $10$ |

(Each entry is the sum of the entries just above-left and above-right, except that nothing comes from position $0$.)

__The probability.__ $10$ of the $2^5=32$ equally likely sequences of the last five tosses qualify: $\tfrac{10}{32}=\tfrac5{16}$, choice (D).`
    },
    "ex-score": {
      kind: "example",
      title: "A score that is never behind",
      problem: String.raw`A hockey game ends $4$ to $3$ for the home team. In how many orders can the seven goals have been scored if the home team was never behind?`,
      solution: String.raw`__The drawing.__ Record the score as a point $(h,a)$: $h$ home goals and $a$ away goals. A goal is a step right (home) or up (away), and the game is a right/up path from $(0,0)$ to $(4,3)$. "Never behind" means the path never visits a point with $a>h$, so those points are blocked ({{ref:fig:score}}).

{{fig:score}}

__The table.__ By {{ref:thm-grid}}, with $0$ above the diagonal:

| | $h=0$ | $1$ | $2$ | $3$ | $4$ |
| $a=3$ | $0$ | $0$ | $0$ | $5$ | $14$ |
| $a=2$ | $0$ | $0$ | $2$ | $5$ | $9$ |
| $a=1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $a=0$ | $1$ | $1$ | $1$ | $1$ | $1$ |

There are $14$ orders. Every goal sequence with a forbidden beginning has been left out at the first point where the away team led.`
    },
    "p-votes": {
      kind: "practice",
      problem: String.raw`In an election, candidate $A$ receives $5$ votes and candidate $B$ receives $3$. The votes are counted one at a time. In how many orders of counting is $A$ strictly ahead of $B$ after every vote?`,
      answer: "14", prompt: "Enter the integer answer.",
      solution: String.raw`Draw the count as a right/up path from $(0,0)$ to $(5,3)$, with $A$'s votes as steps right, as for the hockey score of {{ref:fig:score}}. "Strictly ahead after every vote" blocks every point $(a,b)$ with $a\le b$ other than the start. So the first vote goes to $A$, and the table of {{ref:thm-grid}} with those points set to $0$ gives, row by row from $b=0$: $1,1,1,1,1$ for $a=1,\dots,5$; then $0,1,2,3,4$ for $a=1,\dots,5$ at $b=1$ (with $(1,1)$ blocked); then $0,0,2,5,9$ at $b=2$; and $0,0,0,5,14$ at $b=3$. The answer is $14$.`
    },
    "p-hmmt12": {
      kind: "practice", slug: "2012-hmmt-february-combinatorics-4",
      answer: "330", prompt: "Enter the number of ways.",
      solution: String.raw`The table of {{ref:thm-grid}} with $0$ at every point with both coordinates odd gives $330$ at $(8,14)$. A shortcut confirms it: a path can pass between points with even coordinates only through points with one odd coordinate, so it moves from even point to even point by two steps in a straight line ({{ref:fig:odd-odd}}); that is a lattice path from $(0,0)$ to $(4,7)$ in a grid of double steps: $\binom{11}4=330$.

{{fig:odd-odd}}`
    },
    "p-avoid": {
      kind: "practice",
      problem: String.raw`How many paths with unit steps right and up go from $(0,0)$ to $(5,5)$ avoiding both $(2,2)$ and $(3,3)$?`,
      answer: "84",
      solution: String.raw`Fill the table of {{ref:thm-grid}} with $0$ at $(2,2)$ and $(3,3)$, as in {{ref:fig:lattice}}: the corner gets $84$. By inclusion–exclusion: $252$ paths, $\binom42\binom63=120$ through $(2,2)$, $120$ through $(3,3)$, and $\binom42\binom21\binom42=72$ through both: $252-240+72=84$.`
    },
    "p-gmy19": {
      kind: "practice", slug: "2019-girls-in-math-at-yale-individual-2",
      answer: "9", prompt: "Enter the number of ways.",
      solution: String.raw`The grid has $3\times3$ points. The ant never moves down, so it finishes each row before climbing to the next. Within a row it cannot turn back, since that would cross the edge it just crossed. So the state is the column in which it climbs: it slides along the bottom row to some column, climbs, slides to some column, climbs, and slides to the right end of the top row. Any column can be chosen for each of the two climbs, and each choice gives exactly one route: $3\cdot3=9$.`
    },
    "ex-amc07": {
      kind: "example", slug: "2007-amc-12a-25",
      title: "Finding the state",
      solution: String.raw`__What to remember.__ Decide about $1,2,3,\dots$ in order. A number may be taken only if neither of the two before it was taken, so what matters about the past is whether $n-1$ or $n-2$ was taken. Equivalently, split on the last number:

- __$n$ not taken:__ any spacy subset of $\{1,\dots,n-1\}$: $s_{n-1}$.
- __$n$ taken:__ then $n-1$ and $n-2$ are not, and the rest is any spacy subset of $\{1,\dots,n-3\}$: $s_{n-3}$.

So $s_n=s_{n-1}+s_{n-3}$.

__Initial values.__ $s_0=1$ (the empty set), $s_1=2$, $s_2=3$ ($\varnothing$, $\{1\}$, $\{2\}$), and $s_3=s_2+s_0=4$ is right: $\varnothing$ and the three singletons.

__The table.__ $s_4=6$, $s_5=9$, $s_6=13$, $s_7=19$, $s_8=28$, $s_9=41$, $s_{10}=60$, $s_{11}=88$, $s_{12}=129$, choice (E).`
    },
    "c-state": {
      kind: "checkpoint",
      q: String.raw`You want to count strings of $A$s and $B$s with no three equal letters in a row, adding one letter at a time. What is the least the state must record?`,
      choices: ["The last letter and whether the last two letters are equal", "Only the last letter", "The number of $A$s so far", "The whole string so far"],
      answer: "A",
      solution: String.raw`Whether the next letter is allowed depends on the last two letters: a third equal letter is forbidden only after two equal ones. The last letter alone cannot tell $AA$ from $BA$. The number of $A$s, or the whole string, records more than needed.`
    },
    "c-prob": {
      kind: "checkpoint",
      q: String.raw`A fair coin is tossed until the first head. Is "the number of sequences of length $n$ ending in the first head, divided by the number of all sequences" a valid way to find the probability of stopping at toss $3$?`,
      choices: ["No: sequences of different lengths are not equally likely", "Yes: each sequence is equally likely", "Only if the coin is fair"],
      answer: "A",
      solution: String.raw`The possible records are H, TH, TTH, …, with probabilities $\tfrac12,\tfrac14,\tfrac18,\dots$. They are not equally likely, so counting them is not enough; the probability of TTH is $\tfrac18$, computed by multiplying step probabilities.`
    },
    "ex-seats": {
      kind: "example",
      title: "The lost boarding pass",
      problem: String.raw`Five passengers board a plane with five seats, each holding a ticket for a different seat. The first has lost her pass and sits in a seat chosen at random. Each later passenger takes their own seat if it is free, and otherwise a random free seat. What is the probability that the last passenger gets their own seat?`,
      solution: String.raw`__The state.__ Number the first passenger's seat $1$ and the last passenger's seat $n$. Whenever a passenger is displaced, the situation is the same as at the start, with fewer seats: one displaced passenger choosing at random among the free seats, which include seat $1$ and seat $n$. So let $p_n$ be the probability of success with $n$ seats.

__The recurrence.__ The first passenger takes seat $1$ (then everyone, including the last, sits correctly), seat $n$ (failure), or seat $k$ for some $1<k<n$, each with probability $\tfrac1n$. In the last case passengers $2,\dots,k-1$ sit correctly and passenger $k$ is displaced among $n-k+1$ free seats, still including seats $1$ and $n$: probability $p_{n-k+1}$. So
$$p_n=\frac1n\Bigl(1+0+\sum_{k=2}^{n-1}p_{n-k+1}\Bigr),\qquad p_2=\tfrac12.$$

If $p_2=\dots=p_{n-1}=\tfrac12$, then $p_n=\frac1n\bigl(1+\frac{n-2}2\bigr)=\frac12$. So $p_5=\tfrac12$, and the same holds for any number of seats.

__A symmetry check.__ The process ends as soon as seat $1$ or seat $n$ is taken, and at every step those two seats are equally likely to be chosen.`
    },
    "p-bmt25": {
      kind: "practice", slug: "2025-bmt-discrete-math-6",
      answer: "360", prompt: "Enter the number of sequences.",
      solution: String.raw`__The state.__ Build the sequence from the left; what matters is the last term's value and whether it is a multiple of $3$. Let $e(v)$ count three-hating sequences ending at $v$.

__The recurrence.__ A sequence ending at $v$ is either $(v)$ alone or a sequence ending at some $u<v$ of the other type, followed by $v$. So $e(v)=1+\sum e(u)$ over those $u$. For example $e(6)=1+e(1)+e(2)+e(4)+e(5)$ and $e(7)=1+e(3)+e(6)$:

| $v$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
| $e(v)$ | $1$ | $1$ | $3$ | $4$ | $4$ | $11$ | $15$ | $15$ | $41$ | $56$ | $56$ | $153$ |

__The total.__ Every sequence is counted once, by its last term, so the answer is the sum of the table's entries: $360$.`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-12b-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $p_n$ be the probability of reaching pad $n$ safely, with $p_3=p_6=0$. Then $p_n=\tfrac12p_{n-1}+\tfrac12p_{n-2}$, with $p_0=1$ and $p_{-1}=0$: $p_1=\tfrac12$, $p_2=\tfrac34$, $p_3=0$, $p_4=\tfrac38$, $p_5=\tfrac3{16}$, $p_6=0$, $p_7=\tfrac3{32}$, $p_8=\tfrac3{64}$, $p_9=\tfrac9{128}$, $p_{10}=\tfrac{15}{256}$, choice (A). (Here counting would be wrong: different routes have different numbers of jumps, so they are not equally likely.)`
    },
    "p-mbmt23": {
      kind: "practice", slug: "2023-mbmt-upper-counting-6",
      answer: "21/32", prompt: "Enter the probability.",
      solution: String.raw`The state is the result of the previous flip. Let $h_n$ be the probability that flip $n$ is heads. After a tail the next flip is heads; after a head it is heads with probability $\tfrac12$. So $h_{n+1}=\tfrac12h_n+(1-h_n)=1-\tfrac12h_n$, with $h_1=\tfrac12$: $h_2=\tfrac34$, $h_3=\tfrac58$, $h_4=\tfrac{11}{16}$, $h_5=\tfrac{21}{32}$.`
    },
    "c-derange": {
      kind: "checkpoint",
      q: String.raw`Given $D_4=9$ and $D_5=44$, find $D_6$.`,
      answer: "265",
      solution: String.raw`$D_6=5(D_5+D_4)=5\cdot53=265$. Check with the second form: $6\cdot44+1=265$.`
    },
    "ex-mmaths16": {
      kind: "example", slug: "2016-mmaths-individual-6",
      title: "Exactly one in place",
      solution: String.raw`__Reduce to a derangement.__ Choose the one letter that is right ($6$ ways); the other five must all be wrong, a derangement of $5$: $D_5=44$. So $6\cdot44=264$ assignments have exactly one correct envelope.

__The probability.__ All $6!=720$ assignments are equally likely: $\tfrac{264}{720}=\tfrac{11}{30}$.

__The pattern.__ Exactly $j$ fixed points: $\binom njD_{n-j}$ permutations.`
    },
    "p-lehigh14": {
      kind: "practice", slug: "2014-lehigh-math-contest-28",
      answer: "44", prompt: "Enter the number of ways.",
      solution: String.raw`This is $D_5=4(D_4+D_3)=4(9+2)=44$ ({{ref:thm-derange}}).`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10b-11",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Compare Tuesday's assignment with Monday's: it is a uniformly random permutation of the tutors. Exactly $2$ students keep their tutor in $\binom62D_4=15\cdot9=135$ of the $720$ permutations: $\tfrac{135}{720}=\tfrac3{16}$, choice (B).`
    },
    "p-hats": {
      kind: "practice",
      problem: String.raw`Eight guests check their hats, which are returned at random. Given that $D_7=1{,}854$, what is the probability that no guest gets the right hat? Enter it as a fraction in lowest terms.`,
      answer: "2119/5760",
      solution: String.raw`By the second form of {{ref:thm-derange}}, $D_8=8D_7+(-1)^8=8\cdot1{,}854+1=14{,}833$, so the probability is $\dfrac{14{,}833}{8!}=\dfrac{14{,}833}{40{,}320}$. Here $14{,}833=7\cdot13\cdot163$ and $40{,}320=2^7\cdot3^2\cdot5\cdot7$, so the fraction reduces to $\dfrac{2{,}119}{5{,}760}$. It is already within $10^{-5}$ of $\frac1e\approx0.36788$.`
    },
    "c-runs": {
      kind: "checkpoint",
      q: String.raw`How many binary strings of length $8$ have exactly $2$ switches?`,
      answer: "42",
      solution: String.raw`Exactly $2$ switches means $3$ runs: choose the first symbol ($2$ ways) and write $8$ as an ordered sum of $3$ positive run lengths ($\binom72=21$ ways): $42$.`
    },
    "ex-switch": {
      kind: "example",
      title: "Switches, and then a prescribed number of ones",
      problem: String.raw`(a) How many binary strings of length $10$ have exactly $3$ switches? (b) How many of them have exactly four $1$s?`,
      solution: String.raw`__(a) Runs.__ Three switches means four runs. By {{ref:lem-runs}}, choose the first symbol ($2$ ways) and the run lengths, an ordered sum of $4$ positive parts equal to $10$: $\binom93=84$ ways. Total $168$.

__(b) Split by symbol.__ Four runs alternate, so two are runs of $1$s and two runs of $0$s, whichever symbol comes first. The four $1$s are split into $2$ positive parts ($\binom31=3$ ways) and the six $0$s into $2$ positive parts ($\binom51=5$ ways). With $2$ choices of first symbol: $2\cdot3\cdot5=30$.

__Why runs help.__ Counting position by position would need a state for the last symbol and the number of switches so far; the run description removes both.`
    },
    "ex-aime86": {
      kind: "example", slug: "1986-aime-13",
      title: "Pair counts determine the runs",
      solution: String.raw`__Read off the runs.__ An $\mathrm{HT}$ or a $\mathrm{TH}$ is a switch, so there are $3+4=7$ switches and $8$ runs. The switches alternate between $\mathrm{TH}$ and $\mathrm{HT}$; with four of the first kind and three of the second, the order is $\mathrm{TH},\mathrm{HT},\mathrm{TH},\dots,\mathrm{TH}$. So the sequence starts with a run of $\mathrm T$ and ends with a run of $\mathrm H$: $4$ runs of each.

__Lengths from the other pairs.__ A run of length $\ell$ contains $\ell-1$ repeated pairs. The $\mathrm H$ runs have total length $4+2=6$ (four runs, two $\mathrm{HH}$), and the $\mathrm T$ runs total $4+5=9$. Check: $6+9=15$.

__Count.__ Split $6$ into $4$ positive parts and $9$ into $4$ positive parts: $\binom53\binom83=10\cdot56=560$.`
    },
    "p-adjacent": {
      kind: "practice",
      problem: String.raw`How many $4$-element subsets of $\{1,2,\dots,10\}$ contain exactly one pair of consecutive integers?`,
      answer: "105",
      solution: String.raw`The chosen numbers form $3$ blocks: one pair and two singles, separated by gaps of unchosen numbers. Choose which block is the pair ($3$ ways). The $6$ unchosen numbers form $4$ gaps (before, between, after), the two inner gaps at least $1$: give each inner gap $1$, and distribute the remaining $4$ freely into $4$ gaps, $\binom73=35$ ways. Total $3\cdot35=105$.`
    },
    "p-pumac25": {
      kind: "practice", slug: "2025-pumac-division-a-combinatorics-1",
      answer: "151", prompt: "Enter the number of strings.",
      solution: String.raw`The state is the last symbol. The rules forbid $0$ followed by $1$ and $1$ followed by $2$, so after $0$ comes $0$ or $2$; after $1$ comes $0$ or $1$; after $2$ comes anything. Start with $0$ or $1$ (not $2$), and at the end drop strings ending in $0$. With counts $(z,o,t)$ of strings ending in $0,1,2$: length $1$ is $(1,1,0)$; then $z'=z+o+t$, $o'=o+t$, $t'=z+t$. Length $2$: $(2,1,1)$; $3$: $(4,2,3)$; $4$: $(9,5,7)$; $5$: $(21,12,16)$; $6$: $(49,28,37)$; $7$: $(114,65,86)$. Strings not ending in $0$: $65+86=151$. (Check at length $3$: $2+3=5$, as the statement says.)`
    },
    "p-amc15": {
      kind: "practice", slug: "2015-amc-12a-22",
      hints: [String.raw`Besides its first letter, what determines a good string? Do the counts modulo $12$ repeat?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Runs.__ By {{ref:lem-runs}}, a good string is a first letter and a list of run lengths, each $1$, $2$ or $3$, adding up to $n$. So $S(n)=2c_n$, where $c_n$ counts ordered sums of $1$s, $2$s and $3$s equal to $n$. Splitting on the last part, $c_n=c_{n-1}+c_{n-2}+c_{n-3}$, with $c_0=1$, $c_1=1$, $c_2=2$.

__Modulo $2$ and modulo $3$.__ Since $S(n)=2c_n$, it is enough to know $c_n$ modulo $6$, that is, modulo $2$ and modulo $3$. Each value depends only on the three before it, so once three consecutive remainders repeat, everything after repeats. Modulo $2$ the remainders are $1,1,0,0,1,1,0,0,\dots$, with period $4$. Modulo $3$ they are
$$1,1,2,1,1,1,0,2,0,2,1,0,0,\ 1,1,2,\dots,$$
with period $13$. Now $2015=4\cdot503+3$ and $2015=13\cdot155$, so $c_{2015}\equiv c_3\equiv0\pmod2$ and $c_{2015}\equiv c_0\equiv1\pmod3$. Then $c_{2015}\equiv4\pmod6$, and $S(2015)=2c_{2015}\equiv8\pmod{12}$, choice (D).`
    },
    "r-lehigh00": {
      kind: "practice", slug: "2000-lehigh-math-contest-39",
      answer: "233", prompt: "Enter the number of tilings.",
      solution: String.raw`The last tile has length $1$ or $2$: the domino recurrence, $1,1,2,3,5,\dots$, reaching $233$ at length $12$.`
    },
    "r-umd17": {
      kind: "practice", slug: "2017-umd-hsmc-part-i-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$T_{10}=89$ by {{ref:thm-domino}}, choice (E): split on the first column as in {{ref:fig:domino-split}}.`
    },
    "r-umd16": {
      kind: "practice", slug: "2016-umd-hsmc-part-i-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`A derangement of $4$: $D_4=3(D_3+D_2)=3(2+1)=9$, choice (B).`
    },
    "r-lehigh14": {
      kind: "practice", slug: "2014-lehigh-math-contest-26",
      answer: "144", prompt: "Enter the number of strings.",
      solution: String.raw`Split on the last symbol: a string ending in $1$ is any good string of length $n-1$ followed by $1$; one ending in $0$ must end in $10$ (or be the single $0$), so it is any good string of length $n-2$ followed by $10$. So $g_n=g_{n-1}+g_{n-2}$ with $g_1=2$, $g_2=3$: $2,3,5,8,13,21,34,55,89,144$.`
    },
    "r-pumac13": {
      kind: "practice", slug: "2013-pumac-division-a-combinatorics-3",
      answer: "246", prompt: "Enter the number of tuples.",
      solution: String.raw`Build the tuple left to right; the state is the last value (the direction of the next step is fixed by the position). Record, for each value $1,\dots,5$, the number of valid beginnings ending there:

| term | $1$ | $2$ | $3$ | $4$ | $5$ |
| $a_0$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $a_1$ (up) | $0$ | $1$ | $2$ | $3$ | $4$ |
| $a_2$ (down) | $10$ | $9$ | $7$ | $4$ | $0$ |
| $a_3$ (up) | $0$ | $10$ | $19$ | $26$ | $30$ |
| $a_4$ (down) | $85$ | $75$ | $56$ | $30$ | $0$ |

An "up" row adds the entries of the row above at smaller values, a "down" row those at larger values. The total is $85+75+56+30=246$.`
    },
    "r-mmaths16": {
      kind: "practice", slug: "2016-mmaths-individual-8",
      answer: "10", prompt: "Enter $k$.",
      solution: String.raw`__The moves.__ Terms alternate in parity, and $-1$, $2$ may not be neighbors. So from $0$ the next term is $-1$ or $1$; from $1$ it is $0$ or $2$; from $2$ only $1$; from $-1$ only $0$.

__Two states are enough.__ Call $0$ and $1$ __free__ (two possible next terms) and $2$ and $-1$ __tied__ (one). Each free term is followed by one free and one tied term; each tied term by one free term. If $x_n$ and $y_n$ count the sequences of length $n$ ending in a free and a tied term, then $x_{n+1}=x_n+y_n=S(n)$ and $y_{n+1}=x_n=S(n-1)$, so
$$S(n+1)=S(n)+S(n-1).$$

__The table.__ $S(1)=2$ (start at $0$ or $2$) and $S(2)=3$ ($0,-1$; $0,1$; $2,1$). Then $5,8,13,21,34,55,89,144$, so $S(10)=144$ and $k=10$.`
    },
    "r-smt11": {
      kind: "practice", slug: "2011-smt-general-8",
      answer: "872", prompt: "Enter the number of sparse numbers.",
      solution: String.raw`Sparse numbers below $2^{17}$ are binary strings of length $17$ (with leading zeros) in which any two $1$s have at least two $0$s between them. Split on the first symbol: a string starting with $0$ is $0$ followed by a good string of length $n-1$; one starting with $1$ is $100$ followed by a good string of length $n-3$ (or just $1$, $10$ for short strings). So $g_n=g_{n-1}+g_{n-3}$ with $g_0=1$, $g_1=2$, $g_2=3$, the spacy recurrence of {{ref:ex-amc07}}: $\dots,g_{12}=129,g_{13}=189,g_{14}=277,g_{15}=406,g_{16}=595,g_{17}=872$.`
    },
    "r-amc20": {
      kind: "practice", slug: "2020-amc-10a-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $p(x,y)$ be the probability of ending on a vertical side. By symmetry $p(1,1)=p(1,3)=p(3,1)=p(3,3)$, $p(1,2)=p(3,2)$, $p(2,1)=p(2,3)$, and $p(2,2)=\tfrac12$ ({{ref:fig:frog-square}}).

{{fig:frog-square}}

Each interior point averages its four neighbors (a vertical side counts $1$, a horizontal side $0$). With $a=p(1,1)$, $b=p(1,2)$, $c=p(2,1)$: $a=\tfrac14(1+0+b+c)$, $b=\tfrac14(1+2a+\tfrac12)$, $c=\tfrac14(0+2a+\tfrac12)$. Then $b+c=a+\tfrac12$, so $4a=\tfrac32+a$, $a=\tfrac12$, and $b=\tfrac58$, choice (B).`
    },
    "r-tiles": {
      kind: "practice",
      problem: String.raw`A $2\times8$ board is to be tiled by $1\times2$ dominoes and $2\times2$ squares. In how many ways can this be done?`,
      answer: "171",
      solution: String.raw`Split on the left end ({{ref:fig:tiles2}}): a vertical domino leaves $2\times(n-1)$; two horizontal dominoes or one square leave $2\times(n-2)$.

{{fig:tiles2}}

So $t_n=t_{n-1}+2t_{n-2}$ with $t_0=t_1=1$: $1,1,3,5,11,21,43,85,171$.`
    },
    "r-runs": {
      kind: "practice",
      problem: String.raw`How many strings of length $10$ made of the letters $X$ and $Y$ never have three equal letters in a row?`,
      answer: "178",
      solution: String.raw`Every run has length $1$ or $2$. Choose the first letter ($2$ ways); the run lengths form an ordered sum of $1$s and $2$s equal to $10$, and there are as many of those as ways to climb $10$ stairs by $1$ or $2$: $89$. Total $178$.`
    },
    "r-round": {
      kind: "practice",
      problem: String.raw`Ten chairs stand around a round table. In how many ways can $3$ of them be chosen so that no two chosen chairs are next to each other?`,
      answer: "50",
      solution: String.raw`__Fix chair $1$.__ If chair $1$ is chosen, chairs $2$ and $10$ are not, and we choose $2$ non-adjacent chairs from the row $3,\dots,9$ of $7$ chairs: $\binom62=15$ ways. If chair $1$ is not chosen, we choose $3$ non-adjacent chairs from the row $2,\dots,10$ of $9$: $\binom73=35$ ways. (In a row of $m$, $k$ non-adjacent chairs can be chosen in $\binom{m-k+1}k$ ways: remove one empty chair from each of the $k-1$ gaps.) Total $50$. The ring is broken by deciding about one chair, as in {{ref:thm-ring}}.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that the derangement number $D_n$ is even exactly when $n$ is odd ($n\ge1$).`,
      solution: String.raw`Use $D_n=nD_{n-1}+(-1)^n$ from {{ref:thm-derange}}, and $D_0=1$.

If $n$ is even, $nD_{n-1}$ is even and $D_n=nD_{n-1}+1$ is odd.

If $n$ is odd, then $n-1$ is even, so $D_{n-1}$ is odd: by the case just proved when $n-1\ge2$, and because $D_0=1$ when $n=1$. Then $nD_{n-1}$ is a product of two odd numbers, so it is odd, and $D_n=nD_{n-1}-1$ is even. $\square$ (The table agrees: $0,\ 1,\ 2,\ 9,\ 44,\ 265,\ 1{,}854$ for $n=1,\dots,7$.)`
    },
    "ch-amc19": {
      kind: "practice", slug: "2019-amc-10b-25",
      hints: [String.raw`What can stand between two consecutive $0$s?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The shape.__ No two $0$s are adjacent and no three $1$s, so between consecutive $0$s there is a block $1$ or $11$. A sequence is $0$, then blocks $10$ or $110$ repeated, ending in $0$.

__The recurrence.__ Let $f(n)$ count such sequences of length $n$. Remove the last block: $f(n)=f(n-2)+f(n-3)$, with $f(1)=1$ (the sequence $0$), $f(2)=0$, $f(3)=1$.

__The table.__ From $f(1),f(2),f(3)=1,0,1$: $f(4)=1$, then $1,2,2,3,4,5,7,9,12,16,21,28,37,49,65$ for $n=5,\dots,19$. So $f(19)=65$, choice (C).

__A check by runs.__ With $k$ blocks, of total length $18-k$, each $1$ or $2$: $k$ ranges from $6$ to $9$, and the count is $\binom66+\binom74+\binom82+\binom90=1+35+28+1=65$.`
    },
    "ch-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-24",
      hints: [String.raw`Seen from the starting vertex, which vertices of the octahedron behave alike?`],
      answer: "171/1024", prompt: "Enter the probability.",
      solution: String.raw`__Three states.__ Group the octahedron's six vertices as the start $A$, its four neighbors (the middle), and the opposite vertex. From $A$ or the opposite vertex all four moves go to the middle; from a middle vertex one move goes to $A$, one to the opposite vertex and two stay in the middle ({{ref:fig:octahedron}}).

{{fig:octahedron}}

__The recurrence.__ Let $a_n$ and $c_n$ be the probabilities of being at $A$ and at the opposite vertex after $n$ moves; the ant is in the middle with probability $1-a_n-c_n$. Then $a_{n+1}=c_{n+1}=\tfrac14(1-a_n-c_n)$. From the first move on, $a_n=c_n$, so $a_{n+1}=\tfrac14(1-2a_n)$ with $a_1=0$.

__The table.__ $a_2=\tfrac14$, $a_3=\tfrac18$, $a_4=\tfrac3{16}$, $a_5=\tfrac5{32}$, $a_6=\tfrac{11}{64}$, $a_7=\tfrac{21}{128}$, $a_8=\tfrac{43}{256}$, $a_9=\tfrac{85}{512}$, $a_{10}=\tfrac{171}{1{,}024}$. (The values approach $\tfrac16$, as they must: in the long run each of the six vertices is equally likely.)`
    },
    "ch-hmmt22": {
      kind: "practice", slug: "2022-hmmt-february-combinatorics-3",
      hints: [String.raw`What do all the strings that can appear between $H$ and $T$ have in common? Can every string of that kind be reached?`],
      answer: "144", prompt: "Enter the number of strings.",
      solution: String.raw`__What every string looks like.__ Each operation adds one letter, so after $10$ operations the string has $14$ letters: $H$, then a middle block of $12$ letters, then $T$. The middle block starts as $MM$. The operations add an $M$ at its front, add an $M$ at its back, or put an $O$ between two adjacent $M$s. So the block always uses only $M$ and $O$, starts and ends with $M$, and never has two $O$s together.

__Every such block is reachable.__ Given a block of $12$ letters of that kind with $m$ letters $M$, first add $m-2$ letters $M$ at the front, then insert each $O$ into its gap between two $M$s. That is $10$ operations.

__Count the blocks.__ The $10$ inner letters form any $M$/$O$ string with no two $O$s adjacent (an $O$ next to the end letters is fine, since those are $M$). Splitting on the last letter gives the domino recurrence, $2,3,5,8,\dots$ for lengths $1,2,3,4,\dots$, reaching $144$ at length $10$.

The lesson: the operations look like a process to simulate, but only the set of reachable strings matters, and describing that set first turns the problem into a one-line recurrence.`
    },
    "ch-pumac13": {
      kind: "practice", slug: "2013-pumac-division-a-combinatorics-5",
      hints: [String.raw`The boxes of one row form runs with gaps between them. What can stand on top of a single run?`],
      answer: "3113", prompt: "Enter the number of arrangements.",
      solution: String.raw`__Two kinds of state.__ Let $W(n)$ count the colored arrangements on a base row of $n$ boxes (the base itself is not colored). The row above the base has $n-1$ positions. Its boxes form __blocks__ of consecutive positions, and the boxes above a block of $j$ form an arrangement on a base of $j$ (a box straddling two boxes of the row below never reaches across a gap). So a block of $j$ boxes, with everything above it, can be made in $A(j)=2^jW(j)$ ways: $2^j$ colorings of the block itself. In {{ref:fig:boxes}} the row above the base has blocks of $2$ and $1$.

{{fig:boxes}}

__A recurrence for a row of positions.__ Let $G(m)$ count the ways to fill a row of $m$ positions with blocks, and the arrangements above them, with $G(0)=1$. Either the first position is empty, leaving $G(m-1)$; or the first block has length $j$, followed by an empty position (or the end of the row), leaving $G(m-j-1)$, where $G(-1)=1$ stands for "the block reaches the end". So $G(m)=G(m-1)+\sum_{j=1}^mA(j)\,G(m-j-1)$, and $W(n)=G(n-1)$.

__The table.__ $W(1)=G(0)=1$, $A(1)=2$; $G(1)=1+2=3$, so $W(2)=3$ and $A(2)=12$; $G(2)=3+2\cdot1+12=17$, $A(3)=136$; $G(3)=17+2\cdot3+12\cdot1+136=171$, $A(4)=16\cdot171=2736$; and
$$\begin{aligned}W(5)&=G(4)\\&=171+2\cdot17+12\cdot3+136\cdot1+2736\\&=3113.\end{aligned}$$`
    },
    "ch-amc10": {
      kind: "practice", slug: "2010-amc-12a-18",
      hints: [String.raw`Which lattice points must the path avoid, and how can a path get past them?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The forbidden points.__ The path may touch the boundary of the square but not its inside, so the nine lattice points with $-2<x<2$ and $-2<y<2$ are forbidden ({{ref:fig:avoid-square}}).

__Split on a crossing.__ After $8$ steps every path is on the line $x+y=0$, at exactly one point. The points $(-1,1)$, $(0,0)$, $(1,-1)$ are forbidden, so the path is at $(-4,4)$, $(-3,3)$, $(-2,2)$ or one of their mirror images $(2,-2)$, $(3,-3)$, $(4,-4)$.

{{fig:avoid-square}}

__Each case is unrestricted.__ A path to $(-2,2)$ has $x\le-2$ throughout, and from $(-2,2)$ on it has $y\ge2$, so it never meets the inside of the square: $\binom82^2=784$ paths. Likewise $\binom81^2=64$ through $(-3,3)$ and $1$ through $(-4,4)$. Doubling for the mirror images: $2(784+64+1)=1698$, choice (D).

__The table as a check.__ Filling the table of {{ref:thm-grid}} from $(-4,-4)$ with $0$ at the nine forbidden points gives the same $1698$. The table always works; the split on a line is faster when, as here, each case turns out to be unrestricted.`
    },
    "ch-aime07": {
      kind: "practice", slug: "2007-aime-i-6",
      hints: [String.raw`Which points can the frog land on, and from which earlier points can it reach each one?`],
      answer: "169", prompt: "Enter the integer answer.",
      solution: String.raw`The frog only lands on multiples of $3$ or of $13$ from $0$ to $39$, and every move goes right, so {{ref:thm-grid}} applies on a line: the count at a point is the sum of the counts at the points one move before it. A point $q$ leads to the next multiple of $3$ after $q$ and to the next multiple of $13$ after $q$.

- $0,3,6,9,12$: one way each (only steps to the next multiple of $3$, since $13$ is the next multiple of $13$ for all of them).
- $13$: from $0,3,6,9,12$, so $5$.
- $15$: from $12$ and $13$, so $1+5=6$; then $18,21,24$: $6$ each.
- $26$: from every landing point from $13$ to $24$, so $5+6+6+6+6=29$.
- $27$: from $24$ and $26$, so $6+29=35$; then $30,33,36$: $35$ each.
- $39$: from $36$ by a step of $3$, and from $26,27,30,33,36$ by a step to the next multiple of $13$. Counting $36$ once (both of its moves land on $39$, and they are the same move), the total is $29+35+35+35+35=169$.

The answer is $169$.`
    },
  },
  review: { title: "Review Problems", items: ["r-lehigh00", "r-umd16", "r-lehigh14", "r-umd17", "r-round", "r-pumac13", "r-amc20", "r-smt11", "r-mmaths16", "r-tiles", "r-runs", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac13", "ch-hmmt22", "ch-amc10", "ch-lehigh21", "ch-amc19", "ch-aime07"] }
};
