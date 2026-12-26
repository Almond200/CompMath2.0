// Combinatorics & Probability III · curriculum/packets/C3.1.md and tools/curriculum/verify/c3_01.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.1"] = {
  title: "Advanced Enumeration and Multi-Constraint Casework",
  opening: {
    body: String.raw`Combinatorics & Probability II split counts into cases (C2.1.4), divided by a constant multiplicity (C2.3.4) and built state tables (C2.6.6). This chapter asks what happens when the cases are not alike: when two partial objects that look the same have different numbers of completions, and when a count must be made by choosing the right record of each object.

Start with a small grid.

{{item:e-open}}

{{fig:margins}}

{{item:c-open}}

Every first row in {{ref:fig:margins}} has two ones, yet the first two have two completions and the third has one. What matters is not how many ones the first row has but which columns it uses up: the row $011$ spends the two columns that needed only one each, and leaves the column that needs two with two rows to fill it. A count by cases is correct only when each case is described by a record that really determines its number of completions. Finding that record, and proving that it does, is the work of this chapter.

### What you need

- Casework and tree diagrams (C2.1.2), and several conditions at once (C2.1.4).
- Inclusion–exclusion and onto functions (C2.2.3); derangements (C2.2.6).
- Division by a symmetry when the classes have equal size (C2.3.4).
- States and transfer matrices (C2.6.1, C2.6.6).
- Lattice points on a segment and the greatest common divisor (G1.8.6), for Section C3.1.5.`
  },
  sections: {
    "C3.1.1": {
      body: String.raw`### Ordered counts and their records

How many multisets of three digits have sum $9$? The ordered triples are easy: by stars and bars there are $\binom{11}2=55$ of them. Each multiset is counted once for each of its orderings, so it is tempting to divide by $3!=6$. But $55$ is not divisible by $6$.

{{item:c-multiset}}

The ordered triples have been grouped by a __record__, their sorted form, and the groups are of different sizes: $6$ for three distinct digits, $3$ for a repeated digit, $1$ for $(3,3,3)$. The next theorem says when a count through a record is valid, and when a division is.

:::theorem record | Counting through a record
Let $S$ be a finite set and $r$ a map from $S$ to a set of records. For a record $\rho$ let $S_\rho$ be the set of $s\in S$ with $r(s)=\rho$, the __fiber__ of $\rho$.
1. $|S|=\sum_\rho|S_\rho|$, the sum over the records that occur.
2. Let $\varphi$ be a bijection from $S$ to $S$ and $\psi$ a bijection of the records with $r(\varphi(s))=\psi(r(s))$ for every $s$. Then $|S_\rho|=|S_{\psi(\rho)}|$ for every record $\rho$.
3. If every fiber that occurs has the same size $m$, then $|S|=m$ times the number of records that occur. If the fibers have different sizes, $|S|$ divided by the number of records is only their average.
:::

__Proof.__ 1. Every element has exactly one record, so the fibers partition $S$.

2. If $r(s)=\rho$ then $r(\varphi(s))=\psi(\rho)$, so $\varphi$ maps $S_\rho$ into $S_{\psi(\rho)}$, and it is injective. Its inverse satisfies $r(\varphi^{-1}(t))=\psi^{-1}(r(t))$, so it maps $S_{\psi(\rho)}$ into $S_\rho$. The two fibers have the same size.

3. Part 1 with every term equal to $m$. $\square$

Part 2 is how a relabeling is used. In a problem the bijection $\varphi$ is usually a renaming: of the columns of a grid, the symbols of a code, the people in a group. The step that needs proof is that $\varphi$ maps $S$ to $S$, that is, the renamed object still satisfies every restriction. In {{ref:fig:margins}} exchanging columns $2$ and $3$ maps fillings to fillings, since both columns need one $1$; exchanging columns $1$ and $2$ does not.

{{item:c-relabel}}

### Two routes on the same count

{{item:e-cards}}

{{item:e-medians}}

{{fig:medians}}

In {{ref:e-medians}} the record is the row of the $5$ with its two partners, and every record turned out to have the same number of completions. That had to be proved: it was the statement that the other two medians always fall on opposite sides of $5$.

### Practice

{{item:p-groups}}

{{item:p-hmmt25}}

{{item:p-ms15}}

{{item:p-hmmt24}}`
    },
    "C3.1.2": {
      body: String.raw`### What a partial filling remembers

Fill a grid of zeros and ones row by row, with every row sum and column sum prescribed. After some rows are placed, each column has a __remaining capacity__: the number of ones it still needs. The opening showed that the number of ones in the rows so far is not enough to determine the number of completions. The capacities are, and in fact only how many columns have each capacity matters.

:::theorem profile | Completions depend on the capacity profile
Fill an $m\times n$ grid with zeros and ones so that row $i$ has sum $r_i$ and column $j$ has sum $c_j$. After the first $k$ rows are placed, let $n_t$ be the number of columns with remaining capacity $t$; the list $(n_0,n_1,\dots)$ is the __profile__.
1. The number of completions of the first $k$ rows depends only on the profile and on $r_{k+1},\dots,r_m$.
2. A next row of sum $s$ takes $k_t$ columns of capacity $t$ for each $t\ge1$, with $\sum_tk_t=s$, in $\prod_t\binom{n_t}{k_t}$ ways. Afterwards the number of columns of capacity $t$ is $n_t-k_t+k_{t+1}$.
3. If some cells are forbidden, part 1 can fail: two columns of equal capacity are interchangeable only if they have the same forbidden cells in the rows still to be filled.
:::

__Proof.__ 1. Suppose two partial fillings have the same profile. Then there is a permutation $\sigma$ of the columns taking the capacity of each column $j$ in the first filling to the capacity of column $\sigma(j)$ in the second. Move the entries of every remaining row of a completion of the first by $\sigma$. Each row keeps its sum, and the ones that column $j$ received go to column $\sigma(j)$, which needed the same number. So completions of the first go to completions of the second, and $\sigma^{-1}$ maps back: this is part 2 of {{ref:record}} with $\varphi$ the column permutation.

2. The columns chosen of each capacity can be any $k_t$ of the $n_t$; a column of capacity $t$ that receives a one has capacity $t-1$ afterwards.

3. Moving the entries by $\sigma$ also moves them into or out of forbidden cells, unless $\sigma$ fixes the pattern of forbidden cells. $\square$

The profile is the record of a partial filling in the sense of Section C3.1.1, and part 1 is the statement that it determines the number of completions. In the opening, the rows $110$ and $101$ both leave two columns of capacity $1$ and one of capacity $0$: the same profile, so the same count. The row $011$ leaves one column of capacity $2$ and two of capacity $0$, a different profile with a different count.

{{item:e-aime97}}

{{fig:profiles}}

{{item:c-forbid}}

### When the columns are not alike

{{item:e-diag}}

### Practice

{{item:p-margin}}

{{item:p-pumac15}}

{{item:p-mmaths}}

{{fig:pennies}}`
    },
    "C3.1.3": {
      body: String.raw`### Counting the failures once

To count objects that satisfy every one of several conditions, it is often easier to count those that fail. The danger is that an object can fail several conditions. Sorting the failures by the first condition they break counts each failure once, and when the conditions are read from left to right the first failure often leaves the rest of the object free.

:::theorem firstfail | Partition by the first violation
Let $C_1,\dots,C_m$ be conditions on the elements of a finite set $S$. Let $B_k$ be the set of elements that break $C_k$, and $F_k$ the set of elements that satisfy $C_1,\dots,C_{k-1}$ and break $C_k$.
1. The sets $F_1,\dots,F_m$ are disjoint, their union is the set $B$ of elements that break at least one condition, and the number of elements satisfying every condition is $|S|-\sum_k|F_k|$.
2. $\sum_k|B_k|$ counts each element of $B$ once for each condition it breaks. It equals $|B|$ exactly when no element breaks two conditions.
3. Let the elements of $S$ be sequences of length $n$ and let $C_k$ depend only on the first $k$ terms. If every length-$k$ prefix that satisfies $C_1,\dots,C_{k-1}$ and breaks $C_k$ has the same number $N_k$ of completions to an element of $S$, then $|F_k|=P_k\,N_k$, where $P_k$ is the number of such prefixes.
:::

__Proof.__ 1. An element of $B$ has a least $k$ with $C_k$ broken, and it lies in $F_k$ for that $k$ only.

2. An element is in $B_k$ for each condition $C_k$ it breaks.

3. An element is in $F_k$ exactly when its prefix of length $k$ is one of the $P_k$ prefixes, and each prefix has $N_k$ completions. $\square$

The partition by the first violation is the complement of Chapter C2.2 without the alternating signs: the price is that $F_k$ involves the earlier conditions, and the reward is that each failure is counted once.

{{item:e-aime18}}

{{item:c-overcount}}

Part 2 explains the gap: the permutation $1\,2\,3\,4\,5\,6$ breaks all five conditions and is counted five times in the sum of {{ref:c-overcount}}. Inclusion and exclusion (C2.2.3) repairs the overcount with signs; Chapter C3.2 studies exactly how many conditions an element breaks.

### Practice

{{item:p-indec}}

{{item:p-hmmt10}}

{{item:p-amc13}}`
    },
    "C3.1.4": {
      body: String.raw`### Counting below a bound

Three-digit multiples of $3$ with distinct digits from $\{0,1,2,3,4\}$ are listed in increasing order. Which is the eighteenth, and is there a nineteenth below $423$? Listing works here, but a method is needed when the numbers have twelve digits.

Every number below a bound $N$ with the same number of digits agrees with $N$ up to some position and is smaller there. Grouping the numbers by that position turns one count with a bound into several counts without one.

:::theorem prefix | Counting by the first smaller digit
Let $N=N_1N_2\cdots N_k$ be a $k$-digit number, and count the $k$-digit strings $w=w_1\cdots w_k$ that satisfy a condition checked digit by digit.
1. Every $w<N$ has exactly one position $i$ with $w_j=N_j$ for $j<i$ and $w_i<N_i$. So the count below $N$ is the sum over $i$ and over digits $d<N_i$ of the number of admissible strings with prefix $N_1\cdots N_{i-1}d$ and free later digits.
2. Suppose the condition is checked by a __state__ that is updated digit by digit (for instance the set of digits used and the remainder modulo $3$), and whether a completion is admissible depends only on the state and on the later digits. Then two prefixes of the same length with the same state have the same number of admissible completions.
3. To find the $n$-th admissible string in increasing order, choose its digits in turn: at each position take the least digit $d$ such that the strings with the prefix chosen so far followed by $d$, together with those followed by smaller digits, number at least $n$; then subtract the blocks of the smaller digits from $n$ and continue.
:::

__Proof.__ 1. Two different strings of the same length first differ at one position, and $w<N$ means the digit of $w$ is the smaller one there.

2. The admissible completions of either prefix are the same set of strings.

3. The admissible strings with a given prefix form a block of consecutive ranks, and the blocks for the digits $0,1,\dots,9$ follow one another in this order. $\square$

A leading zero needs care. Counting numbers with fewer than $k$ digits as $k$-digit strings with leading zeros is harmless for a remainder, but wrong for a condition on the digits themselves: a padded zero is not a digit of the number, and a condition such as distinct digits or no zero digits must not see it. The state then also records whether the number has started.

{{item:e-rank}}

{{item:c-rank}}

### A state that is smaller than the prefix

{{item:e-rice}}

### Practice

{{item:p-rank4}}

{{item:p-stacked}}

{{item:p-snake}}

{{item:p-aime06}}`
    },
    "C3.1.5": {
      body: String.raw`### Collinear triples

How many triangles of positive area have their vertices among the points of a grid? The complement is the set of collinear triples, and counting those line by line means classifying lines by direction and length. A shorter route records each collinear triple by its two outer points.

{{item:c-mid}}

:::theorem collinear | Collinear lattice triples by their extreme points
Let $P$ be the set of lattice points in a box $\{a\le x\le b,\ c\le y\le d\}$ (or in a box in space).
1. The number of collinear triples of points of $P$ equals the sum, over unordered pairs $\{A,B\}$ of points of $P$, of the number of points of $P$ strictly between $A$ and $B$.
2. If $B-A=(u,v)$, the lattice points strictly between $A$ and $B$ are $A+\frac jg(u,v)$ for $j=1,\dots,g-1$, where $g=\gcd(|u|,|v|)$, and they all lie in $P$. So the number of collinear triples is $\sum_{\{A,B\}}\left(\gcd(|u|,|v|)-1\right)$. In space the gcd has three entries.
:::

__Proof.__ 1. A collinear triple has a middle point and two outer points; it is counted at its outer pair and nowhere else. Conversely an outer pair and a point between them form a collinear triple.

2. A lattice point on the segment is $A+t(u,v)$ with $0<t<1$ and $tu$, $tv$ integers. With $u=gu'$ and $v=gv'$, $\gcd(u',v')=1$, both $tgu'$ and $tgv'$ are integers exactly when $tg$ is an integer, so $t=\frac jg$. A box is convex, so the points between two of its points are in it. $\square$

The middle point of a triple can also serve as its record: a point $M$ is the middle of the triples $\{M-w,M,M+w'\}$ with $w$ and $w'$ in the same direction. In a grid three points wide every collinear triple has its middle point at the midpoint of the other two, and counting by middles is quickest ({{ref:c-mid}}). In larger grids the middle point no longer determines the pair, and the outer pair is the better record.

{{item:e-ahsme93}}

{{fig:lines4}}

### Practice

{{item:p-aime17}}

{{item:p-aime96}}

{{fig:sides}}

{{item:p-amc17}}

{{fig:grid5}}`
    },
    "C3.1.6": {
      body: String.raw`### Rows of a band

In a grid whose rows and blocks must each contain every symbol once, the count of completions is not a product of the possibilities in each cell: a choice in one row changes what the next can hold. Two tools from the earlier sections make such grids manageable. First, renaming the symbols maps fillings to fillings, so every filled first row has the same number of completions (part 2 of {{ref:record}}), and the count is the number of first rows times the completions of one. Second, the completions are counted in two layers: first which set of symbols each row receives in each block, then the order inside each block, which is free.

{{item:e-band}}

The step that is easy to skip is the classification: before multiplying, check that the number of orders inside each cell group does not depend on which sets were chosen. Here it does not, since every group of three cells holds three distinct symbols in any order.

### Practice

{{item:p-cmimc18}}

{{fig:layers}}

{{item:p-smt13}}

{{fig:smt13}}

{{item:p-mini4}}`
    },
    "C3.1.7": {
      body: String.raw`### Pairings across two groups

A __perfect matching__ of a set of $2n$ objects is a partition into $n$ pairs. Pairing the first unmatched object each time gives $(2n-1)(2n-3)\cdots1=(2n-1)!!$ matchings. When the objects come in groups, a restriction is usually about the pairs that join two groups, and their number is the natural record.

:::theorem pairings | Matchings by the number of cross pairs
Let $2n$ objects be split into a group of $a$ and a group of $b$, with $a+b=2n$. Write $(-1)!!=1$.
1. The number of perfect matchings is $(2n-1)!!$.
2. If $M_k$ is the number of matchings with exactly $k$ pairs joining the two groups, then $M_k=0$ unless $a-k$ is even and $0\le k\le\min(a,b)$, and then

$$M_k=\binom ak\binom bk\,k!\,(a-k-1)!!\,(b-k-1)!!.$$
3. The number of pairs (matching, one marked cross pair of it) is $\sum_kkM_k=ab\,(2n-3)!!$.
:::

__Proof.__ 1. The first object has $2n-1$ partners, and what remains is a set of $2n-2$ objects.

2. A matching with $k$ cross pairs uses $k$ objects of each group in cross pairs, chosen in $\binom ak\binom bk$ ways and paired in $k!$ ways; the other $a-k$ and $b-k$ objects are paired within their groups, which needs $a-k$ even, in $(a-k-1)!!(b-k-1)!!$ ways.

3. Choose the marked pair, $ab$ ways, and then a matching of the other $2n-2$ objects, $(2n-3)!!$ ways. Each matching with $k$ cross pairs is obtained $k$ times. $\square$

Part 3 does not count matchings: a matching with $k$ cross pairs is counted $k$ times, and one with none is not counted at all. To recover the number of matchings from marked counts, split by the actual number $k$ of cross pairs, as in part 2.

{{item:e-pairs}}

{{item:c-marked}}

### Forced numbers of each kind

{{item:e-hmmt08}}

### Practice

{{item:p-siblings}}

{{item:p-aime25i7}}

{{item:p-frogs}}`
    },
    "C3.1.8": {
      body: String.raw`### Forced entries first

When an arrangement is built one cell at a time, some cells may have only one possible value given what is already placed. Placing those first costs nothing, and often the forced values run on until the object is complete. The following theorem says why the order of choices cannot change the count, and what a choice that leads nowhere looks like.

:::theorem forced | Completion by propagation
Count the completions of a partial assignment of values to cells, where each constraint involves some of the cells.
1. If, given the partial assignment, some empty cell has exactly one value that breaks no constraint among the cells already filled and it, then every completion takes that value there. Assigning it does not change the number of completions.
2. If $x$ is any empty cell, the number of completions is the sum, over the values $v$ that $x$ can take, of the number of completions with $x=v$. The total is the same whichever empty cell is chosen.
3. A partial assignment that breaks no constraint may still have no completion. Propagation shows this when an empty cell is left with no possible value.
:::

__Proof.__ 1. A completion must give the cell a value that breaks no constraint, and only one value does.

2. The completions are partitioned by their value at $x$; for every choice of $x$ the parts make up the same set of completions.

3. A completion of the assignment would give the cell a value that breaks no constraint. $\square$

Part 2 is the reason a clever choice of which cell to split on is allowed: the count does not depend on it, so choose the cell whose values leave the most forced entries afterwards, or whose values all lead to the same count.

{{item:e-hmmt02}}

{{fig:zigzag}}

{{item:c-deadend}}

### Choosing where to split

{{item:e-qi}}

### Practice

{{item:p-hmmt03}}

{{item:p-hmmt18c}}

{{item:p-hmmt23}}

{{fig:maxima}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Records.__ A count through a record adds the fibers; a renaming that respects every restriction makes two fibers equal; a division is valid only when all fibers are equal.
- __Profiles.__ For grids with prescribed row and column sums, the number of columns of each remaining capacity determines the number of completions, and a row moves the profile by a product of binomial coefficients. Forbidden cells break the symmetry.
- __First violations.__ Failures sorted by their first broken condition are counted once; summing the conditions' failure sets counts an object once per broken condition.
- __Prefixes.__ A bound becomes a sum of free blocks at the first smaller digit; prefixes with the same state have the same completions; a rank is found block by block. A padded leading zero is not a digit.
- __Geometric records.__ A collinear triple is recorded by its outer pair, with $\gcd-1$ points between.
- __Matchings.__ The number of cross pairs is the record of a matching; a marked count weights each matching by that number.
- __Propagation.__ Forced entries change no count, any free cell can be split on, and a consistent start can still have no completion.

Before multiplying, ask whether each case is described by a record that determines its number of completions, and prove that it does.

### Signals to look for

- A division by a symmetry count that does not come out even: the classes have different sizes, so sort the objects by a record and add the fibers.
- A grid filled row by row with prescribed row and column sums: record how many columns have each remaining capacity.
- Several conditions read from left to right, any of which may fail: sort the failures by the first condition they break.
- Numbers below a bound, or the $k$th number of a list: split at the first position where the digit is smaller than the bound's.
- Triangles or collinear triples among lattice points: record each triple by its outer pair, with $\gcd-1$ points between.
- Pairings of two groups under a restriction: the number of cross pairs is the record.

### Where this goes next

Chapter C3.2 counts the same restrictions through the number of conditions each object breaks, and Chapter C3.5 turns the states of Section C3.1.4 into transfer matrices.

### Reference cards

- [[casework-method]] Splitting a count into cases.
- [[uniform-overcount]] Dividing by a constant multiplicity.
- [[complementary-counting]] Counting the failures instead.
- [[lattice-points-gcd]] Lattice points on a segment.
- [[forced-entries]] Placing the forced values first.
- [[constructive-counting]] Building an object step by step.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two ones in the first row",
      answer: "5",
      problem: String.raw`In how many ways can a $3\times3$ grid be filled with zeros and ones so that the rows have sums $2,1,1$ from top to bottom and the columns have sums $2,1,1$ from left to right?`,
      solution: String.raw`__By the first row.__ The first row has two ones, so it is $110$, $101$ or $011$. Each remaining row has one $1$.

- After $110$ the columns still need $1,0,1$. The second row puts its $1$ in column $1$ or column $3$, and the third row takes the other: $2$ ways.
- After $101$ the columns still need $1,1,0$, and in the same way there are $2$ ways.
- After $011$ the columns still need $2,0,0$. Both remaining rows must put their $1$ in column $1$: $1$ way.

The total is $2+2+1=\boxed{5}$ ({{ref:fig:margins}}).`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Each of the three possible first rows in {{ref:e-open}} has two ones. Why is the total not $3$ times the number of completions of one of them?`,
      choices: [String.raw`Some fillings are counted under two different first rows.`, String.raw`The number of completions depends on which columns the first row uses, not only on how many ones it has.`, String.raw`The column sums are not all equal, so no multiplication is allowed at all.`, String.raw`The rows must be counted in the opposite order to get a product.`],
      solution: String.raw`(B). The first rows give $2$, $2$ and $1$ completions. Each filling has one first row, so nothing is counted twice, and (A) is false. A product is allowed when every case has the same count, whatever the margins look like, so (C) is false. Reading the rows from the bottom gives the same uneven cases, so (D) does not help. The tempting mistake is to treat all first rows with the same number of ones as alike.`
    },
    "c-multiset": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`How many multisets $\{a,b,c\}$ of digits (repetition allowed) have $a+b+c=9$?`,
      solution: String.raw`Sort the $55$ ordered triples by their type. The only triple with three equal digits is $(3,3,3)$. A multiset $\{a,a,c\}$ with $c\ne a$ has $2a+c=9$, so $a=0,1,2,4$ ($a=3$ gives $c=3$): four multisets, each with $3$ orders. The remaining $55-1-12=42$ ordered triples have distinct digits and come $6$ at a time, giving $7$ multisets. The total is $1+4+7=\boxed{12}$.`
    },
    "c-relabel": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In the opening grid (row sums $2,1,1$, column sums $2,1,1$), which renaming maps every admissible filling to an admissible filling?`,
      choices: [String.raw`Exchanging columns $1$ and $2$.`, String.raw`Exchanging rows $1$ and $2$.`, String.raw`Exchanging rows $2$ and $3$.`, String.raw`Replacing every $0$ by $1$ and every $1$ by $0$.`],
      solution: String.raw`(C). Rows $2$ and $3$ both need one $1$, so exchanging them keeps every row sum and every column sum. Exchanging columns $1$ and $2$ would give column $2$ two ones, and exchanging rows $1$ and $2$ would give row $2$ two ones. Complementing turns the row sums into $1,2,2$. A renaming is useful only after checking that it preserves every restriction.`
    },
    "e-cards": {
      kind: "example",
      slug: "1997-aime-10",
      answer: "117",
      solution: String.raw`__A record.__ Record a complementary set by the set $D$ of attributes on which its three cards all differ. $D$ is not empty, since three cards that agree on every attribute are one card. On an attribute outside $D$ the three cards share one of $3$ values. On the attributes in $D$, name the cards by their values of the first attribute of $D$; each other attribute of $D$ then gives its three values to the three cards in $3!$ ways. So a record with $|D|=d$ has a fiber of size $3^{3-d}\cdot6^{d-1}$, and
$$3\cdot9+3\cdot3\cdot6+1\cdot36=27+54+36=\boxed{117}.$$

__A constant multiplicity.__ Any two different cards determine a third: on each attribute where they agree it agrees, and where they differ it takes the third value. The third card differs from both, and the three form a complementary set. So the ordered pairs of different cards, $27\cdot26=702$, map onto the complementary sets, and every set is the image of exactly $3\cdot2=6$ ordered pairs. By part 3 of {{ref:record}} the count is $702/6=117$.

The first route follows the definition; the second notices that the third card is forced, which is what makes every fiber the same size.`
    },
    "e-medians": {
      kind: "example",
      slug: "2017-aime-i-11",
      answer: "360",
      solution: String.raw`__The record.__ Since $m$ is one of the three row medians, $m=5$ requires $5$ to be the median of its row. Record an arrangement with this property by the row that holds $5$ and the two other entries of that row, one less than $5$ and one greater ({{ref:fig:medians}}).

__Every record gives $m=5$.__ After that row, three numbers below $5$ and three above remain for the other two rows. A row of three of them has median below $5$ exactly when it holds at least two of the small numbers. The three small numbers split between the two rows as $3+0$ or $2+1$, in some order, so one row has at least two of them and the other at most one. One median is below $5$ and the other above, and the median of the three medians is $5$. Conversely, if $5$ is not a row median, $m\ne5$.

There are $3$ rows for the $5$, $4\cdot4$ choices of its partners, $3!$ orders of that row and $6!$ ways to place the other six numbers:
$$Q=3\cdot16\cdot6\cdot720=207{,}360.$$
The remainder is $\boxed{360}$. The proof that every record works is what allowed the product; without it, the rows would have needed cases.`
    },
    "p-groups": {
      kind: "practice",
      title: "Groups of three and two",
      answer: "6300",
      problem: String.raw`In how many ways can ten people be divided into two groups of three and two groups of two? The groups are not labeled.`,
      solution: String.raw`Label the groups first: the people can be assigned to a first and second group of three and a first and second group of two in $\frac{10!}{3!\,3!\,2!\,2!}=25{,}200$ ways. Record each labeled division by the unlabeled one. Exchanging the two groups of three, or the two groups of two, is a bijection of labeled divisions, and every fiber has exactly $2!\cdot2!=4$ elements, since the groups are disjoint and so never equal. By part 3 of {{ref:record}} the count is $25{,}200/4=\boxed{6{,}300}$.`
    },
    "p-hmmt25": {
      kind: "practice",
      slug: "2025-hmmt-february-combinatorics-3",
      answer: "105",
      solution: String.raw`Split each box into its runs of consecutive labels. A run of length $1$ is a ball with no neighbor in its box, which is not allowed. A box holds four balls, so it is one run of $4$ or two runs of $2$.

Every run has even length, and the runs cut $1,2,\dots,16$ into consecutive pieces. So each piece starts at an odd label, and the balls $1,2$ stay together, then $3,4$, and so on. A valid arrangement is therefore the same as a way to put the $8$ pairs $\{1,2\},\{3,4\},\dots,\{15,16\}$ into $4$ identical boxes, two pairs in each. Conversely, each such way is valid, because every ball has its partner beside it. Two neighboring pairs in one box simply make a run of $4$.

The first pair has $7$ possible partners, the first remaining pair has $5$, and so on: $7\cdot5\cdot3\cdot1=\boxed{105}$.`
    },
    "p-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-february-combinatorics-3",
      answer: "114",
      solution: String.raw`What matters about a small cube is the set of faces of the large cube on which it shows: three faces that meet at a corner, two adjacent faces for an edge cube, one face for the center of a face, none for the central cube. Different small cubes have different sets. So count the pairs of such sets whose union has exactly four faces. The record of a pair is its two sizes.

- $3$ and $3$: the corners must share exactly two faces, so they are the ends of an edge of the cube: $12$ pairs.
- $3$ and $2$: the edge must have exactly one face in common with the corner. If the corner has the faces $a,b,c$, with opposite faces $a',b',c'$, the edge has one of $a,b,c$ and one of the primed faces. The two must be adjacent, so $a$ goes with $b'$ or $c'$: $6$ edges for each corner, and $8\cdot6=48$ pairs.
- $3$ and $1$: the face must be one of the three not at the corner: $8\cdot3=24$ pairs.
- $2$ and $2$: the two edges have no face in common. An edge $\{a,b\}$ uses two adjacent faces. The other four are $a',b',c,c'$. They contain $6$ pairs of faces, and only $\{c,c'\}$ is not adjacent, so $5$ edges remain. That gives $\frac{12\cdot5}2=30$ pairs.

Smaller sizes cannot reach four faces. The total is $12+48+24+30=\boxed{114}$.`
    },
    "p-ms15": {
      kind: "practice",
      title: "Three numbers with sum 15",
      answer: "13",
      problem: String.raw`How many multisets $\{a,b,c\}$ of integers from $1$ to $9$ (repetition allowed) have $a+b+c=15$?`,
      solution: String.raw`__The ordered count.__ The ordered triples with entries from $1$ to $9$ and sum $15$ number $\binom{14}2-3\binom52=91-30=61$: subtract, for each entry, the triples with that entry at least $10$ (at most one entry can be).

__The fibers.__ The triple $(5,5,5)$ is alone. A multiset $\{a,a,c\}$ with $c\ne a$ has $c=15-2a$ between $1$ and $9$, so $a=3,4,6,7$ ($a=5$ is excluded): four multisets, each with $3$ orders. The other $61-1-12=48$ ordered triples have distinct entries and come $6$ at a time: $8$ multisets. The total is $1+4+8=\boxed{13}$. Dividing $61$ by $6$ would not even give an integer.`
    },
    "e-aime97": {
      kind: "example",
      slug: "1997-aime-8",
      answer: "90",
      solution: String.raw`__The grid of ones.__ Replace each $-1$ by $0$. A row or column with sum $0$ has two $1$s and two $-1$s, so the problem counts $4\times4$ grids of zeros and ones with two ones in every row and every column.

__Profiles.__ The first row is any of $\binom42=6$ rows. By part 1 of {{ref:profile}} we may take it to be $1100$; the columns then need $1,1,2,2$. The second row falls into three kinds ({{ref:fig:profiles}}):
- $1100$ (one way): the columns need $0,0,2,2$, and the last two rows are both $0011$: $1$ completion;
- one $1$ in the first two columns and one in the last two ($2\cdot2=4$ ways): the profile is one column needing $2$, two needing $1$ and one needing $0$. Both remaining rows use the column needing $2$, and each takes one of the two columns needing $1$: $2$ completions;
- $0011$ (one way): every column needs $1$, the third row is any of $\binom42=6$ rows and the fourth is forced: $6$ completions.

Altogether that is $6\,(1\cdot1+4\cdot2+1\cdot6)=6\cdot15=\boxed{90}$. By part 2 of {{ref:profile}} the second row's choices are the products $\binom22$, $\binom21\binom21$ and $\binom22$; only the profile, not the exact columns, was needed afterwards.`
    },
    "c-forbid": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`In {{ref:e-open}}, suppose the top left cell must be $0$. How many fillings remain?`,
      solution: String.raw`The first row must be $011$. Column $1$ then needs two ones from rows $2$ and $3$, so both are $100$. There is $\boxed{1}$ filling. With the cell forbidden, columns $1$ and $2$ are no longer interchangeable in the first row, and part 3 of {{ref:profile}} is the warning.`
    },
    "e-diag": {
      kind: "example",
      title: "Two ones per line, none on the diagonal",
      answer: "9",
      problem: String.raw`How many $4\times4$ grids of zeros and ones have two ones in every row and every column and zeros on the main diagonal?`,
      solution: String.raw`__Why the profile fails.__ Each column has a different forbidden cell, so no two columns are interchangeable, and part 3 of {{ref:profile}} says the profile no longer determines the completions. A different record is needed.

__The zeros off the diagonal.__ Each row has three cells off the diagonal, and two of them hold ones, so exactly one holds a zero. Each column also has three cells off the diagonal with two ones, so exactly one zero. So the off-diagonal zeros occupy one cell in each row and each column and none on the diagonal: they form a permutation of $\{1,2,3,4\}$ with no fixed point. Conversely each such permutation gives a grid. The count is the number of derangements of four objects (C2.2.6), $\boxed{9}$.

Recording a grid by its off-diagonal zeros replaced a capacity count by a single permutation; the complement of the ones in the allowed cells is the simpler object.`
    },
    "p-margin": {
      kind: "practice",
      title: "Two capacities",
      answer: "15",
      problem: String.raw`How many $3\times4$ grids of zeros and ones have row sums $2,2,2$ and column sums $2,2,1,1$?`,
      solution: String.raw`The profile is two columns needing $2$ and two needing $1$. By part 2 of {{ref:profile}} the first row takes $k$ columns needing $2$ and $2-k$ needing $1$.

- $k=2$ (one way): the profile becomes four columns needing $1$, and the last two rows split them in $\binom42=6$ ways.
- $k=1$ ($2\cdot2=4$ ways): one column needs $2$, two need $1$, one needs $0$. Both last rows use the column needing $2$ and split the other two: $2$ ways.
- $k=0$ (one way): two columns need $2$ and the others are full, so the last two rows are forced: $1$ way.

The total is $6+4\cdot2+1=\boxed{15}$.`
    },
    "p-pumac15": {
      kind: "practice", slug: "2015-pumac-division-a-combinatorics-7",
      answer: "840",
      solution: String.raw`Fill the grid column by column. A forbidden rectangle is two columns that have the same color in the same two rows. So each column __uses up__ some pairs of rows: a pair is used in orange if both its points are orange, and in black if both are black. A coloring is good exactly when no pair of rows is used twice in the same color. The record of a partial filling is therefore the set of pairs used in each color.

There are $\binom42=6$ pairs for each color. A column with $2$ orange points uses one pair of each color. A column with $3$ orange points uses $3$ orange pairs, and one with $1$ orange point uses $3$ black pairs. A column in one color uses all $6$ pairs of that color, so each other column has at most one point of that color and uses at least $3$ pairs of the other. Three such columns would need $9$ pairs out of $6$. So no column is in one color.

Two sets of three rows share a pair, so there is at most one column with $3$ orange points and at most one with $3$ black points.

- __All columns have two orange points.__ Their orange pairs must be different, and then so are the black pairs, which are the complements. There are $6\cdot5\cdot4\cdot3=360$ colorings.
- __One column has three orange points, the others two.__ Choose the column in $4$ ways and its black row $m$ in $4$ ways. The orange pair of every other column must contain row $m$. There are $3$ such pairs, one for each remaining column: $3!$ orders. This gives $4\cdot4\cdot6=96$, and $96$ more with the colors exchanged.
- __One column of each kind.__ Let $m$ be the black row of the first and $m'$ the orange row of the second. The other two columns must have $m$ orange and $m'$ black, so $m\ne m'$. The second orange row is one of the other two rows, and the two columns must differ: $2$ orders. The two special columns are placed in $4\cdot3$ ways and $m,m'$ are chosen in $4\cdot3$ ways, which gives $12\cdot12\cdot2=288$.

The total is $360+96+96+288=\boxed{840}$.`
    },
    "p-mmaths": {
      kind: "practice",
      slug: "2019-mmaths-individual-12",
      answer: "2040",
      hints: [String.raw`After two rows, which profiles can occur, and how many completions does each leave for the last three rows?`],
      solution: String.raw`__The first two rows.__ Write $(p,q)$ for a profile with $p$ columns needing two heads and $q$ needing one. The first row is any of $\binom52=10$ rows and leaves $(3,2)$ ({{ref:fig:pennies}} shows one arrangement). By part 2 of {{ref:profile}} the second row gives $(1,4)$ in $\binom32=3$ ways, $(2,2)$ in $3\cdot2=6$ ways, and $(3,0)$ in $\binom22=1$ way.

__The last three rows.__
- From $(1,4)$: two of the three rows use the column needing $2$ ($3$ ways), the third row takes two of the four other columns ($6$ ways), and the two rows already chosen take the last two columns in $2$ orders: $36$.
- From $(2,2)$: this is {{ref:p-margin}}, $15$.
- From $(3,0)$: each row omits one of the three columns and each column is omitted once, $3!=6$.

Altogether that is $10\,(3\cdot36+6\cdot15+1\cdot6)=10\cdot204=\boxed{2{,}040}$.`
    },
    "e-aime18": {
      kind: "example",
      slug: "2018-aime-ii-11",
      answer: "461",
      solution: String.raw`__The conditions.__ Condition $C_k$ says that some term among the first $k$ is greater than $k$. It fails exactly when the first $k$ terms are $1,2,\dots,k$ in some order. Each $C_k$ depends only on the first $k$ terms.

__First failures.__ A permutation fails first at $C_k$ when its first $k$ terms form a permutation of $\{1,\dots,k\}$ that has no shorter initial block of the same kind, and the other $6-k$ terms are arbitrary. Let $f(k)$ count the permutations of $\{1,\dots,k\}$ with no initial block $\{1,\dots,j\}$, $j<k$. By part 3 of {{ref:firstfail}}, $|F_k|=f(k)\,(6-k)!$. The same theorem, applied to permutations of $\{1,\dots,k\}$, gives
$$f(k)=k!-\sum_{j<k}f(j)\,(k-j)!,$$
so $f(1)=1$, $f(2)=2-1=1$, $f(3)=6-2-1=3$, $f(4)=24-6-2-3=13$ and $f(5)=120-24-6-6-13=71$.

__Remove the failures.__ By part 1 of {{ref:firstfail}},
$$\begin{aligned}&720-\left(1\cdot120+1\cdot24+3\cdot6+13\cdot2+71\cdot1\right)\\&\quad=720-259=\boxed{461}.\end{aligned}$$
The permutations counted are those with no initial block at all, so $461=f(6)$, which the recursion gives too.`
    },
    "c-overcount": {
      kind: "checkpoint",
      answer: "372",
      q: String.raw`In {{ref:e-aime18}}, the set $B_k$ of permutations that break $C_k$ has $k!\,(6-k)!$ elements. Compute $\sum_{k=1}^5|B_k|$.`,
      solution: String.raw`$120+48+36+48+120=\boxed{372}$, more than the $259$ permutations that break some condition. By part 2 of {{ref:firstfail}} a permutation that breaks several conditions is counted several times.`
    },
    "p-hmmt10": {
      kind: "practice",
      slug: "2010-hmmt-february-combinatorics-4",
      answer: "3384",
      solution: String.raw`Imagine first that the stack never ends, so that every block rests on $4$ smaller ones. At the start $1$ block is free. Removing a block takes away one free block and frees $4$ others, so after each removal there are $3$ more free blocks. The five removals can be made in
$$1\cdot4\cdot7\cdot10\cdot13=3640$$
ways.

The real stack has only $4$ layers, so subtract the sequences that use a block of a fifth layer. Such a block is free only after the blocks above it in layers $1$, $2$, $3$ and $4$ have been removed. That already takes four removals, so the sequence goes straight down, one layer at a time. There are $4$ choices at each step after the first: $4^4=256$.

Every other sequence stays in the real stack and is allowed there. The number is $3640-256=\boxed{3384}$.`
    },
    "p-indec": {
      kind: "practice",
      title: "No initial block",
      answer: "71",
      problem: String.raw`How many permutations $a_1,\dots,a_5$ of $1,\dots,5$ have the property that for no $k$ with $1\le k\le4$ are $a_1,\dots,a_k$ the numbers $1,\dots,k$ in some order?`,
      solution: String.raw`By part 3 of {{ref:firstfail}}, a permutation of $\{1,\dots,5\}$ that has an initial block has a shortest one, of some length $j$, and is a block-free permutation of $\{1,\dots,j\}$ followed by any order of the rest. With the values $1,1,3,13$ of {{ref:e-aime18}} for $j=1,\dots,4$, the count is
$$\begin{aligned}&120-(1\cdot24+1\cdot6+3\cdot2+13\cdot1)\\&\quad=120-49=\boxed{71}.\end{aligned}$$`
    },
    "p-amc13": {
      kind: "practice",
      slug: "2013-amc-12a-20",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__On a circle.__ Place $1,\dots,19$ around a circle. Then $a\succ b$ means that $a-b$ leaves remainder between $1$ and $9$ on division by $19$: if $a>b$ this is $0<a-b\le9$, and if $a<b$ it is $b-a\ge10$, that is $a-b+19\le9$.

__The gaps.__ Let $d_1,d_2,d_3$ be the remainders of $x-y$, $y-z$, $z-x$ modulo $19$. Each is between $1$ and $9$, and their sum is a multiple of $19$ between $3$ and $27$, so it is $19$. Conversely, given $x$ and such a triple, $y$ and $z$ are determined. The triples of positive integers with sum $19$ number $\binom{18}2=153$; those with some entry at least $10$ number $3\binom92=108$, since two entries cannot both be that large. So there are $45$ admissible triples of gaps.

That makes $19\cdot45=855$, answer $\boxed{\text{(B)}}$.`
    },
    "e-rank": {
      kind: "example",
      title: "The eighteenth number below 423",
      answer: "420",
      problem: String.raw`The three-digit multiples of $3$ less than $423$ whose digits are distinct and all from $\{0,1,2,3,4\}$ are listed in increasing order. Which is the eighteenth? Is there a nineteenth? What changes if the bound $423$ is included?`,
      solution: String.raw`__The state.__ The condition is checked by the set of digits used and the digit sum modulo $3$. A hundreds digit $h$ leaves the two other digits to be chosen from the four unused ones, with sum $\equiv-h\pmod3$.

__The free blocks.__ By part 1 of {{ref:prefix}}, split by the first position where a number is below $423$.
- $h=1$: the pairs from $\{0,2,3,4\}$ with sum $\equiv2$ are $\{0,2\}$ and $\{2,3\}$: $4$ numbers.
- $h=2$: from $\{0,1,3,4\}$ with sum $\equiv1$: $\{0,1\},\{0,4\},\{1,3\},\{3,4\}$, so $8$ numbers.
- $h=3$: from $\{0,1,2,4\}$ with sum $\equiv0$: $\{1,2\},\{2,4\}$, so $4$ numbers.
- $h=4$ and tens digit below $2$: $40u$ needs $u\equiv2$, so $402$; $41u$ needs $u\equiv1$, which repeats a digit. One number.
- $h=4$, tens digit $2$, units below $3$: $42u$ needs $u\equiv0$, so $u=0$: $420$.

__The rank.__ The blocks have $4+8+4=16$ numbers before the hundreds digit $4$, then $402$ and $420$. So the eighteenth is $\boxed{420}$, and there is no nineteenth below $423$. If the bound is included, $423$ (digit sum $9$) is the nineteenth. A check by listing gives the same eighteen numbers, from $102$ to $420$.`
    },
    "c-rank": {
      kind: "checkpoint",
      answer: "234",
      q: String.raw`In the list of {{ref:e-rank}}, which number is tenth?`,
      solution: String.raw`The block with hundreds digit $1$ has $4$ numbers, so the tenth is the sixth with hundreds digit $2$. That block, in increasing order, is $201,204,210,213,231,234,240,243$, and the sixth is $\boxed{234}$.`
    },
    "e-rice": {
      kind: "example",
      slug: "1998-hmmt-february-advanced-topics-9",
      answer: "324",
      solution: String.raw`__The conditions digit by digit.__ Write the number $d_1d_2\cdots d_6$. The first two digits form an even number, so $d_2$ is even. The first three have digit sum divisible by $3$. The first four are divisible by $4$, which depends only on $\underline{d_3}\,\underline{d_4}$: $d_4\in\{4,8\}$ if $d_3$ is even and $d_4\in\{2,6\}$ if $d_3$ is odd. The first five end in $0$ or $5$, so $d_5=5$. The whole number is even and has digit sum divisible by $3$; since $d_1+d_2+d_3$ already is, this means $d_6$ even and $d_4+5+d_6\equiv0$, that is $d_4+d_6\equiv1\pmod3$.

__The state after three digits.__ The only thing the last three digits need to know is the parity of $d_3$, and both parities leave $3$ choices of $(d_4,d_6)$. If $d_3$ is even: $d_4=4$ forces $d_6\equiv0$, so $d_6=6$; $d_4=8$ forces $d_6\equiv2$, so $d_6\in\{2,8\}$. If $d_3$ is odd: $d_4=2$ gives $d_6\in\{2,8\}$ and $d_4=6$ gives $d_6=4$. By part 2 of {{ref:prefix}}, every admissible prefix of length $3$ has $3$ completions.

__The prefixes.__ $d_2$ is one of $4$ even digits and $d_1$ one of $9$; then $d_3$ must lie in one residue class modulo $3$, which has $3$ digits from $1$ to $9$. The count is $9\cdot4\cdot3\cdot3=\boxed{324}$. The state that mattered was two values, not the $108$ prefixes.`
    },
    "p-rank4": {
      kind: "practice",
      title: "The fiftieth number",
      answer: "3025",
      problem: String.raw`The four-digit multiples of $5$ whose digits are distinct and all from $\{0,1,2,3,4,5\}$ are listed in increasing order. Which number is fiftieth?`,
      solution: String.raw`The last digit is $0$ or $5$. For a leading digit $1$, $2$, $3$ or $4$, ending in $0$ leaves the middle two digits from four unused digits, $4\cdot3=12$ ways, and ending in $5$ also leaves four, $12$ ways: $24$ numbers per leading digit. The leading digits $1$ and $2$ take ranks $1$ to $48$. With leading digit $3$ the smallest numbers start $30$, then must end in $5$, and are $3015,3025,3045$. So the forty-ninth is $3015$ and the fiftieth is $\boxed{3025}$.`
    },
    "p-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-7",
      answer: "738",
      solution: String.raw`__Columns with borrows.__ Write $a=\underline x\,\underline y\,\underline z$ with leading zeros allowed for padding. Since $a+b=1000$ and $z\ne0$, the digits of $b$ are $10-z$, $9-y$, $9-x$ from the right. A zero produced in $b$ above its leading digit is a real digit; one in a leading position is padding.

__$a$ has three digits__ ($x\ge1$, and $x,y,z\ne0$). If $x\le8$, $b$ has three digits and needs $9-y\ne0$: $8\cdot8\cdot9=576$. If $x=9$, the hundreds digit of $b$ is padding; $y\le8$ gives $8\cdot9=72$, and $y=9$ makes $b=10-z$ a one-digit number, $9$ more. Together $657$.

__$a$ has two digits__ ($x$ is padding, $y\ge1$): $b$ starts with the real digit $9$, so $y\le8$: $8\cdot9=72$.

__$a$ has one digit:__ $b=1000-z$ has digits $9,9,10-z$: $9$.

The total is $657+72+9=\boxed{738}$. Treating every padded zero as a digit would have lost the cases $x=9$ and $a<100$.`
    },
    "p-snake": {
      kind: "practice",
      slug: "2004-aime-i-6",
      answer: "882",
      solution: String.raw`__Record by the set of digits.__ The digits are four distinct digits with $a_1<a_2>a_3<a_4$. For a set $w<x<y<z$, the smallest digit must be $a_1$ or $a_3$. If $a_1=w$, then $a_3=x$ and $a_2,a_4$ are $y,z$ in either order: $2$ ways. If $a_3=w$, choose $a_4$ from the other three, and the remaining two go to $a_1<a_2$: $3$ ways. So each set has $5$ snakelike orders.

__The leading zero.__ If $0$ is in the set it is $w$, and the $2$ orders with $a_1=w$ are not four-digit numbers. The count is
$$\binom94\cdot5+\binom93\cdot3=630+252=\boxed{882}.$$`
    },
    "p-stacked": {
      kind: "practice",
      slug: "2024-hmmt-november-general-6",
      answer: "135",
      solution: String.raw`__One digit with its carry.__ Doubling a digit $d$ with an incoming carry $c$ (which is $1$ exactly when the next lower digit is at least $5$) gives the digit $2d+c$ or $2d+c-10$ of $2n$. It must be a multiple of $d$ (for $d=0$, it must be $0$). Checking each digit: $1$ works with either carry; $0,2,3,4$ and $5$ need $c=0$; $9$ needs $c=1$; and $6,7,8$ never work. The leading digit must be at most $4$, or $2n$ has an extra digit.

__The state.__ Reading from the units digit, the only thing the next digit needs is whether the current digit is small ($0$ to $4$) or big ($5$ to $9$). The units digit has no incoming carry, so it is one of $0,\dots,5$: five small and one big. A next digit after a small one is small in $5$ ways or big ($5$) in $1$; after a big one it is $1$ (small) or $9$ (big).

__Digit by digit.__ One digit: $1,2,3,4$, so $4$. Two digits: the leading digit (from $1$ to $4$) follows a small units digit in $5\cdot4=20$ ways and a big one only as $1$: $21$. Three digits: after two digits there are $5\cdot5+1=26$ small and $5+1=6$ big states, and the leading digit gives $26\cdot4+6\cdot1=110$. The total is $4+21+110=\boxed{135}$.`
    },
    "c-mid": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`How many triples of collinear points are there among the $9$ points of a $3\times3$ grid?`,
      solution: String.raw`In a grid three points wide, a collinear triple is a whole line of three, and its middle point is the midpoint of the other two ({{ref:fig:c-mid}}). Count by the middle point: the center is the middle of $4$ lines (two axes, two diagonals), each edge midpoint is the middle of $1$ (its side), and a corner of none. The total is $4+4\cdot1=\boxed{8}$.

{{fig:c-mid}}`
    },
    "e-ahsme93": {
      kind: "example",
      slug: "1993-ahsme-28",
      answer: "D",
      solution: String.raw`__Complement.__ There are $\binom{16}3=560$ triples of points, and the triangles of positive area are the triples that are not collinear.

__By lines.__ The lines through three or more points are drawn in {{ref:fig:lines4}}: $4$ rows and $4$ columns of four points, two diagonals of four points and four diagonals of three. They hold $8\binom43+2\binom43+4\binom33=32+8+4=44$ collinear triples.

__By outer pairs.__ {{ref:collinear}} counts the same $44$ without listing lines. A pair with $\gcd(|u|,|v|)=3$ is a pair of opposite ends of a line of four: $4+4+2=10$ pairs, each with $2$ points between. A pair with $\gcd=2$ has displacement $(\pm2,0)$, $(0,\pm2)$ or $(\pm2,\pm2)$: $8+8+8=24$ pairs, each with $1$ point between. So the count is $10\cdot2+24\cdot1=44$.

The answer is $560-44=516$, $\boxed{\text{(D)}}$. The outer-pair count is the one that survives in a larger grid, where listing the lines gets long.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-i-1",
      answer: "390",
      solution: String.raw`The only collinear triples are those inside one side ({{ref:fig:sides}}): side $AB$ carries $5$ points, $BC$ carries $6$ and $CA$ carries $7$. So the count is
$$\begin{aligned}&\binom{15}3-\binom53-\binom63-\binom73\\&\quad=455-10-20-35=\boxed{390}.\end{aligned}$$`
    },
    "p-aime96": {
      kind: "practice",
      slug: "1996-aime-14",
      answer: "768",
      solution: String.raw`Follow the diagonal from one end. It enters a new cube each time it crosses one or more of the planes between the cubes. So the number of cubes is $1$ plus the number of points of the diagonal, strictly between its ends, at which at least one coordinate is an integer.

Write a point as $(150t,324t,375t)$ with $0<t<1$. The first coordinate is an integer at $149$ points, the second at $323$ and the third at $374$. The first two are both integers exactly when $t$ is a multiple of $\frac1{\gcd(150,324)}=\frac16$, which is $5$ points. For the first and third, $\gcd(150,375)=75$ gives $74$ points. For the second and third, $\gcd(324,375)=3$ gives $2$ points. All three are integers at the multiples of $\frac13$, again $2$ points.

By inclusion and exclusion the number of cubes is
$$\begin{aligned}&1+(149+323+374)\\&\quad-(5+74+2)+2=\boxed{768}.\end{aligned}$$`
    },
    "p-amc17": {
      kind: "practice",
      slug: "2017-amc-10a-23",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`There are $\binom{25}3=2300$ triples ({{ref:fig:grid5}}). Count the collinear ones by direction. Rows and columns: $10$ lines of five points, $10\binom53=100$. Slopes $\pm1$: in each direction diagonals of $3,4,5,4,3$ points, $1+4+10+4+1=20$, so $40$. Slopes $\pm2$ and $\pm\frac12$: a triple $A$, $A+w$, $A+2w$ with $w=(1,2)$ fits in $3$ positions, so $3$ lines of three points for each of the four directions, $12$. Every other displacement that fits in the grid has $\gcd$ equal to $1$, so it has no point between. The total is $152$, and the answer is $2300-152=2148$, $\boxed{\text{(B)}}$. By {{ref:collinear}} the same $152$ is the sum of $\gcd-1$ over the pairs.`
    },
    "e-band": {
      kind: "example",
      slug: "2025-aime-i-10",
      answer: "81",
      solution: String.raw`__The first row.__ Renaming the numbers maps fillings to fillings: it keeps every row and every block a set of nine different numbers. So by part 2 of {{ref:record}} every first row has the same number of completions, and the count is $9!$ times the completions of the first row $1,2,\dots,9$. Its blocks hold $\{1,2,3\}$, $\{4,5,6\}$ and $\{7,8,9\}$.

__The sets of the second row.__ Let $S_1,S_2,S_3$ be the sets the second row places in the three blocks. Then $S_1$ avoids $\{1,2,3\}$, $S_2$ avoids $\{4,5,6\}$, $S_3$ avoids $\{7,8,9\}$, and the three sets partition $\{1,\dots,9\}$. Let $k$ be the number of elements of $\{4,5,6\}$ in $S_1$. Then:
- $S_1$ takes $3-k$ of $\{7,8,9\}$, and the other $k$ of them must go to $S_2$;
- the other $3-k$ of $\{4,5,6\}$ must go to $S_3$;
- $S_2$ needs $3-k$ more and $S_3$ needs $k$ more, from $\{1,2,3\}$.

That gives $\binom3k\binom3{3-k}\binom3{3-k}=\binom3k^3$ choices, and $\sum_k\binom3k^3=1+27+27+1=56$.

__The third row and the orders.__ In each block the third row's set is what the block still lacks, so the sets are forced; it is a partition of $\{1,\dots,9\}$ because the second row's was. Each of the six groups of three cells holds its set in any of $3!$ orders, independently. So the count is
$$9!\cdot56\cdot6^6=2^{16}\cdot3^{10}\cdot5\cdot7^2,$$
and the answer is $2\cdot16+3\cdot10+5\cdot1+7\cdot2=\boxed{81}$.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-combinatorics-2",
      answer: "12",
      solution: String.raw`Look at the three horizontal layers ({{ref:fig:layers}}). In each layer every row and every column has one white cube, so the white cubes of a layer occupy one cell in each row and column. Each vertical line also has one white cube, so every cell position is white in exactly one layer. Write in each cell the number of the layer in which it is white: the result is a $3\times3$ grid in which each row and each column contains $1,2,3$ once, a Latin square, and conversely each Latin square gives an arrangement. Renaming the layers maps Latin squares to Latin squares, so each of the $3!$ first rows has the same number of completions. With first row $1,2,3$ the second row is $2,3,1$ or $3,1,2$, and the third is forced. The count is $6\cdot2=\boxed{12}$.`
    },
    "p-mini4": {
      kind: "practice",
      answer: "288",
      problem: String.raw`Each cell of a $4\times4$ grid is filled with one of the numbers $1,2,3,4$. In how many ways can this be done so that each row, each column and each of the four $2\times2$ corner blocks contains all four numbers?`,
      solution: String.raw`__A representative.__ Renaming the numbers maps fillings to fillings, so assume that the upper left block has rows $1\,2$ and $3\,4$, and multiply by $4!$ at the end. The first row then ends in $3,4$ in some order, and the first column ends in $2,4$ in some order. Exchanging the last two columns, or the last two rows, keeps every rule. So assume that the first row is $1\,2\,3\,4$ and the first column is $1,3,2,4$, and multiply by $2\cdot2$ ({{ref:fig:p-mini4}}).

{{fig:p-mini4}}

__What is left.__ The second row ends in $1\,2$ or $2\,1$, and the second column ends in $1,3$ or $3,1$. In the lower right block each cell must avoid its row and its column.

| second row ends | second column ends | third row | fourth row |
|---|---|---|---|
| $1\,2$ | $1,3$ | $2\,1\,4\,3$ | $4\,3\,2\,1$ |
| $1\,2$ | $3,1$ | $2\,3\,4\,1$ | $4\,1\,2\,3$ |
| $2\,1$ | $1,3$ | $2\,1\,4\,3$ | $4\,3\,1\,2$ |
| $2\,1$ | $3,1$ | none | |

In the last case the third row still needs $1$ and $4$, but the last column already contains both. In the other cases the block is forced. So the representative has $3$ completions, and the count is $4!\cdot2\cdot2\cdot3=\boxed{288}$.`
    },
    "p-smt13": {
      kind: "practice",
      slug: "2013-smt-general-25",
      answer: "13",
      hints: [String.raw`Which sets of three numbers can the rows of the right half receive, once the left half is fixed?`],
      solution: String.raw`__The left half__ ({{ref:fig:smt13}}) holds $1,\dots,9$ in any of $9!$ ways, and by renaming every left half has the same number of completions. Take its rows to be $\{1,2,3\}$, $\{4,5,6\}$, $\{7,8,9\}$.

__The right half__ needs its rows to have sets $T_1,T_2,T_3$ that partition $\{1,\dots,9\}$ with $T_i$ disjoint from row $i$ of the left half. This is the second row of {{ref:e-band}}, which had $56$ choices, and each set can be ordered in $3!$ ways. So $N=9!\cdot56\cdot6^3$.

__The power of $2$.__ $9!=2^7\cdot2{,}835$, $56=2^3\cdot7$ and $6^3=2^3\cdot27$, so $k=7+3+3=\boxed{13}$.`
    },
    "e-pairs": {
      kind: "example",
      title: "Mixed pairs",
      answer: "105",
      problem: String.raw`Four boys and four girls are split into four pairs. Find the number of splits with $0$, $2$ and $4$ mixed pairs, and check that they add up to the number of all splits.`,
      solution: String.raw`__By part 2 of {{ref:pairings}}__ with $a=b=4$, the number $k$ of mixed pairs is even.
- $k=0$: the boys pair among themselves in $3$ ways and the girls in $3$: $M_0=9$.
- $k=2$: choose two boys and two girls, $\binom42^2=36$ ways, pair them across in $2$ ways, and pair the other two boys and the other two girls: $M_2=72$.
- $k=4$: match the boys to the girls, $M_4=4!=24$.

The total is $9+72+24=\boxed{105}=7!!$, as part 1 says.

__A first-object count instead.__ Pairing the first boy first, his partner is a boy ($3$ ways) or a girl ($4$ ways), and the two branches leave different situations: two boys and four girls, or three boys and three girls. The count by mixed pairs sorts the splits by one record instead of following a tree of uneven branches.`
    },
    "c-marked": {
      kind: "checkpoint",
      answer: "45",
      q: String.raw`Three boys and five girls are split into four pairs. In how many of the splits is exactly one pair mixed?`,
      solution: String.raw`By part 2 of {{ref:pairings}} with $a=3$, $b=5$, $k=1$: $\binom31\binom51\cdot1!\cdot1!!\cdot3!!=3\cdot5\cdot1\cdot3=\boxed{45}$. Since $a$ is odd there is no split without a mixed pair; the other $60$ splits have three mixed pairs. The marked count $45+3\cdot60=225$ equals $ab\,(2n-3)!!=15\cdot15$, and it is not the number of splits.`
    },
    "e-hmmt08": {
      kind: "example",
      slug: "2008-hmmt-february-combinatorics-3",
      answer: "100800",
      solution: String.raw`__The record is forced.__ Let $x$, $y$, $z$ be the numbers of cow–pig, cow–horse and pig–horse pairs. Every cow is in one pair, so $x+y=5$; similarly $x+z=4$ and $y+z=7$. So $x=1$, $y=4$, $z=3$: every admissible pairing has the same record.

Choose the cow and the pig of the cow–pig pair, $5\cdot4=20$ ways. The other four cows and three pigs must all be paired with horses: choose which four horses go with cows, $\binom74=35$ ways, match them in $4!$ ways, and the other three horses with the pigs in $3!$ ways. The count is $20\cdot35\cdot24\cdot6=\boxed{100{,}800}$.

The system of equations was the record, and solving it showed that there is only one fiber, so no case split was needed.`
    },
    "p-siblings": {
      kind: "practice",
      answer: "495",
      problem: String.raw`Six boys and four girls are split into five pairs. One of the boys and one of the girls are brother and sister. In how many ways can the pairs be made so that exactly two of them consist of a boy and a girl, and the brother and sister are not paired with each other?`,
      solution: String.raw`__Two mixed pairs.__ By part 2 of {{ref:pairings}} with $a=6$, $b=4$ and $k=2$, the number of splits with exactly two mixed pairs is
$$\binom62\binom42\,2!\cdot3!!\cdot1!!=15\cdot6\cdot2\cdot3\cdot1=540.$$

__Taking away the siblings.__ Suppose that the brother and sister are a pair. The other five boys and three girls must then form exactly one mixed pair. By the same formula there are
$$\binom51\binom31\,1!\cdot3!!\cdot1!!=5\cdot3\cdot3=45$$
ways.

So the count is $540-45=\boxed{495}$. As a check, the $540$ splits contain $2\cdot540=1{,}080$ mixed pairs, shared equally among the $6\cdot4=24$ possible couples: $45$ each.`
    },
    "p-frogs": {
      kind: "practice",
      slug: "2017-hmmt-february-combinatorics-7",
      prompt: "Enter the ordered pair in the form $(D,S)$.",
      answer: "(1009, 2^1009-2)",
      hints: [String.raw`Draw the toads as vertices and each frog as an edge joining its two friends. What does a pairing do to each edge?`],
      solution: String.raw`Draw the $2017$ toads as vertices and each frog as an edge between its two friends. Two frogs may have the same friends, which gives a double edge. A pairing chooses one end of every edge so that every vertex is chosen exactly once.

__One component.__ If a component has $v$ vertices and $e$ edges, a pairing needs $e=v$. If some component has $e\ne v$, then $N=0$. If $e=v$, the component is connected with exactly one cycle, where a double edge is a cycle of length $2$. A vertex of degree $1$ must take its only edge. Remove both and repeat: every edge outside the cycle is forced. The cycle itself can be assigned in $2$ ways, one for each direction. So $N=2^c$, where $c$ is the number of components.

__Possible values.__ Every such component has at least $2$ vertices, so $1\le c\le1008$. Each value occurs: take $c-1$ double edges and one cycle on the other $2017-2(c-1)\ge3$ vertices. The value $N=0$ occurs too, for example with three frogs that have the same two friends.

So the values are $0,2,4,\dots,2^{1008}$. There are $D=1009$ of them, and $S=2^{1009}-2$. The answer is $\boxed{(1009,\,2^{1009}-2)}$.`
    },
    "p-aime25i7": {
      kind: "practice",
      slug: "2025-aime-i-7",
      answer: "821",
      hints: [String.raw`The last word is the one whose first letter is largest. Which letters could be the first letter of that word if it contains $G$?`],
      solution: String.raw`__The last word.__ Each word begins with the smaller letter of its pair, and the last word is the pair whose smaller letter is largest. There are $11!!=10{,}395$ pairings.

__$G$ begins the last word.__ $G$ is paired with one of $H,\dots,L$ ($5$ ways), and the other four of $H,\dots,L$ must begin no word, so each is paired with one of $A,\dots,F$: $6\cdot5\cdot4\cdot3=360$ ways; the last two of $A,\dots,F$ pair together. So $1{,}800$ pairings.

__$G$ ends the last word.__ $G$ is paired with a smaller letter $X$, and no other word begins with a letter larger than $X$. So every letter larger than $X$ other than $G$ is paired with a letter smaller than $X$. If $X=F$, the letters $H,\dots,L$ are paired with $A,\dots,E$ in $5!=120$ ways. If $X<F$, the letters larger than $X$ other than $G$ number at least $6$, but fewer than $6$ letters are smaller than $X$: impossible.

__The probability.__ $\frac{1{,}920}{10{,}395}=\frac{128}{693}$, so $m+n=\boxed{821}$.`
    },
    "e-hmmt02": {
      kind: "example",
      slug: "2002-hmmt-february-advanced-topics-6",
      answer: "4004",
      solution: String.raw`__Split on the cell holding $1$.__ By part 2 of {{ref:forced}} we may first choose where $1$ goes: $2002$ vertices. Its two neighbors differ from $1$ by at most $2$, so they are $2$ and $3$, in one of $2$ orders.

__Propagation.__ Suppose the numbers $1,\dots,m$ (with $3\le m<2002$) are placed on a run of consecutive vertices, with $m-1$ and $m$ at its two ends. The empty neighbor of the end holding $m-1$ needs a value within $2$ of $m-1$, and every such value except $m+1$ is already used. So it is $m+1$ (part 1 of {{ref:forced}}), and the ends now hold $m$ and $m+1$. By induction the odd numbers run along one side from $1$ and the even numbers along the other, as in {{ref:fig:zigzag}}. The last two numbers, $2001$ and $2002$, meet and differ by $1$, so the arrangement closes up correctly.

Every choice of position and order gives exactly one arrangement: $2002\cdot2=\boxed{4004}$. Choosing to split on the position of $1$ left every other cell forced.`
    },
    "c-deadend": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`For the octagon version of {{ref:e-hmmt02}} (numbers $1$ to $8$, adjacent numbers differing by at most $2$), four consecutive vertices read $2,1,3,4$. Which statement is true?`,
      choices: [String.raw`The start breaks a constraint already.`, String.raw`It has exactly two completions, one for each direction around the octagon.`, String.raw`It breaks no constraint, but it has no completion.`, String.raw`Whether it has a completion depends on the numbers placed last.`],
      solution: String.raw`(C) ({{ref:fig:c-deadend}}). The differences $1$, $2$, $1$ are allowed, so nothing is broken yet, and (A) is false. The empty neighbor of $2$ needs a value within $2$ of $2$: $1$, $3$ and $4$ are used, so no value remains. By part 3 of {{ref:forced}} the start has no completion, whatever is placed later, which rules out (B) and (D).

{{fig:c-deadend}}`
    },
    "e-qi": {
      kind: "example",
      slug: "2015-aime-ii-10",
      answer: "486",
      solution: String.raw`__Split on the position of the largest number.__ By part 2 of {{ref:forced}} we may split on where $n$ goes instead of filling positions from left to right.

__Removing $n$.__ In a quasi-increasing permutation of $1,\dots,n$, the term after $n$ (if any) is at least $n-2$. Removing $n$ joins its neighbors $x$ and $y$; since $y\ge n-2$ and $x\le n-1$, $x\le y+2$ still holds. So removing $n$ gives a quasi-increasing permutation of $1,\dots,n-1$.

__Inserting $n$.__ Conversely, in a quasi-increasing permutation of $1,\dots,n-1$, the number $n$ can be put at the end, or immediately before $n-1$, or immediately before $n-2$. In each case $n\le y+2$ for the next term $y$, and the term before $n$ is at most $n+2$. In any other position $n$ would precede a term below $n-2$. For $n\ge3$ these are $3$ different permutations.

Each permutation of $1,\dots,n-1$ has exactly $3$ extensions, so the count triples from $n=2$ on, where both permutations work: $2\cdot3^5=\boxed{486}$.`
    },
    "p-hmmt03": {
      kind: "practice",
      slug: "2003-hmmt-february-combinatorics-2",
      answer: "36",
      solution: String.raw`Each of the $10$ columns has two adjacent squares, so it holds at most one mark. Nine marks leave exactly one column empty.

Inside a run of consecutive marked columns the first mark forces all the others, because neighboring columns must use different rows. So a run can be filled in $2$ ways. If the empty column is at an end ($2$ positions), there is one run: $2\cdot2=4$ ways. If it is one of the $8$ inner columns, there are two independent runs: $8\cdot2\cdot2=32$ ways. The total is $\boxed{36}$.`
    },
    "p-hmmt18c": {
      kind: "practice",
      slug: "2018-hmmt-february-combinatorics-3",
      answer: "24",
      solution: String.raw`Number the panes by row and column. A corner has only two neighbors, so both match it: $(1,1)$, $(1,2)$ and $(2,1)$ have one color, and the same holds at every corner. Now $(1,2)$ matches $(1,1)$ and needs exactly one more match, either $(2,2)$ or $(1,3)$.

__Case 1: $(2,2)$ matches.__ The top left $2\times2$ block has one color, and each of its panes has its two matches inside the block. So $(1,3)$ and $(3,1)$ have other colors than this block. Then $(1,3)$ needs a match besides $(1,4)$, and it can only be $(2,3)$. The top right block has one color too, and in the same way so do the other two blocks. Blocks that share a side have different colors. The four blocks form a ring of $4$ with $3$ colors, which has $2^4+2=18$ colorings.

__Case 2: $(1,3)$ matches.__ The first row has one color. Then $(1,3)$ already has two matches, so $(2,3)$ differs from it, and $(2,2)$ differs from $(1,2)$. Now $(2,1)$ needs a second match, which must be $(3,1)$. Continuing around, the whole border has one color and the four center panes do not match it. A center pane then has only its two center neighbors to match, so the center has one color as well: $3\cdot2=6$ colorings.

In all $18+6=\boxed{24}$.`
    },
    "p-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-combinatorics-6",
      answer: "2664",
      hints: [String.raw`Six maxima are recorded and five digits must appear. How many times can $5$ be recorded, and where can a $4$ be without being recorded twice?`],
      solution: String.raw`__Forced structure.__ A $5$ in the grid is recorded by its row and by its column. Two $5$s would be recorded at least three times, leaving at most three records for $1,2,3,4$. So there is exactly one $5$, recorded twice, and the other two rows and two columns record $1,2,3,4$ once each ({{ref:fig:maxima}} shows one labeling). A $4$ in the $2\times2$ block away from the $5$ would be recorded by its row and its column; two $4$s in the four cells sharing a line with the $5$ would also be recorded twice. So exactly one of those four cells is $4$, and every other cell is at most $3$.

__The rest.__ Put the $5$ in any of $9$ cells and the $4$ in any of $4$ cells; by symmetry each choice has the same count. Say the $4$ lies in a column $c'$. The three other lines (two rows $R'$, $R''$ and the column $C''$) must have maxima $1,2,3$ in some order, and their seven cells take values from $1$ to $3$. Column $C''$ shares one block cell with each of $R'$ and $R''$.
- $C''$ has maximum $1$: its three cells are $1$. The other cells of $R'$ and $R''$ give maxima $2$ and $3$: $3\cdot5=15$ ways, and $15$ more with the roles exchanged. $30$.
- $R'$ has maximum $1$: its cells are $1$. If $R''$ has maximum $2$ and $C''$ maximum $3$, the shared cell is at most $2$, so the last cell of $C''$ is $3$, and $R''$'s three cells from $\{1,2\}$ include a $2$: $7$ ways. If $R''$ has maximum $3$ and $C''$ maximum $2$, the two cells of $C''$ outside $R'$ are from $\{1,2\}$ with a $2$ ($3$ ways), and the other two cells of $R''$ include a $3$ ($5$ ways): $15$. Together $22$.
- $R''$ has maximum $1$: $22$ by symmetry.

Altogether that is $9\cdot4\cdot(30+22+22)=36\cdot74=\boxed{2664}$.`
    },
    "r-margin2": {
      kind: "practice",
      title: "Three rows, four columns",
      answer: "12",
      problem: String.raw`How many $3\times4$ grids of zeros and ones have row sums $3,3,2$ and column sums $2,2,2,2$?`,
      solution: String.raw`The first row misses one column ($4$ ways); the profile is then one column needing $2$ and three needing $1$. The second row has three ones, so it misses one column. If it misses the column needing $2$, that column cannot be completed by the last row alone; so it misses one of the other three ($3$ ways). Then two columns need $1$ and two need $0$, and the last row is forced. The count is $4\cdot3=\boxed{12}$.`
    },
    "r-dist": {
      kind: "practice",
      title: "Distinct digits below 2027",
      answer: "1249",
      problem: String.raw`How many positive integers less than $2027$ have all their digits distinct?`,
      solution: String.raw`By length: one digit, $9$; two digits, $9\cdot9=81$; three digits, $9\cdot9\cdot8=648$. Four digits below $2027$: with leading digit $1$, $9\cdot8\cdot7=504$; with prefix $20$, the next digit is below $2$ and not $0$ or $2$, so it is $1$, and the units digit avoids $2,0,1$: $7$. The total is $9+81+648+504+7=\boxed{1249}$.`
    },
    "r-tri53": {
      kind: "practice",
      title: "Triangles in a five by three grid",
      answer: "412",
      problem: String.raw`How many triangles of positive area have their vertices among the $15$ points $(x,y)$ with $0\le x\le4$ and $0\le y\le2$?`,
      solution: String.raw`By {{ref:collinear}}, add $\gcd(|u|,|v|)-1$ over the pairs. In a row of five points, displacement $2$ occurs $3$ times with one point between, displacement $3$ twice with two between, and displacement $4$ once with three between: $3+4+3=10$ per row, $30$ for the three rows. Vertical displacement $2$ occurs once per column, $5$. Displacements $(2,\pm2)$ fit in $3$ positions each, one point between: $6$. Displacements $(4,\pm2)$ fit once each, one point between: $2$. Every other displacement in the grid has $\gcd$ equal to $1$. So there are $30+5+6+2=43$ collinear triples. The answer is $\binom{15}3-43=455-43=\boxed{412}$. {{ref:fig:tri53}} shows the grid with one triangle and one of the collinear triples.

{{fig:tri53}}`
    },
    "r-smt14": {
      kind: "practice",
      slug: "2014-smt-advanced-5",
      answer: "49",
      solution: String.raw`Every coordinate is $-1$, $0$ or $1$ ({{ref:fig:cube27}}), so a collinear triple has its middle point at the midpoint of the other two, and it is recorded by that middle point. The center is the midpoint of $13$ pairs of opposite points. Each of the $6$ face centers is the midpoint of $4$ pairs inside its face. Each of the $12$ edge midpoints is the midpoint of $1$ pair, the ends of its edge. Corners are midpoints of nothing. The count is $13+24+12=\boxed{49}$.

{{fig:cube27}}`
    },
    "r-tower": {
      kind: "practice",
      slug: "2006-aime-i-11",
      answer: "458",
      solution: String.raw`Read a tower from the bottom: $a_1,\dots,a_8$ with $a_{i+1}\le a_i+2$. Remove the largest cube $n$. The cube above it has edge at most $n+2$ anyway, and the cube below it, say $x$, satisfies $n\le x+2$, so $x\ge n-2$; joining $x$ to the cube above $n$, whose edge is less than $n\le x+2$, keeps the rule. Conversely $n$ can be put at the bottom, or directly on top of $n-1$ or $n-2$, and nowhere else: $3$ ways for $n\ge3$. With $2$ towers of two cubes, $T(8)=2\cdot3^6=1458$, and the remainder is $\boxed{458}$. {{ref:fig:tower}} shows one of these towers.

{{fig:tower}}`
    },
    "r-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-combinatorics-5",
      answer: "14034",
      solution: String.raw`__No violation.__ Five strictly decreasing digits: $\binom{10}5=252$, and the first digit is the largest, so it is not $0$.

__One violation at position $i$.__ The number is a strictly decreasing block of length $i$ followed by one of length $5-i$, with $d_i\le d_{i+1}$. Pairs of decreasing blocks number $\binom{10}i\binom{10}{5-i}$; those with $d_i>d_{i+1}$ are the $252$ fully decreasing numbers, which are removed by complement. For $i\ge2$ the first block has a nonzero first digit. For $i=1$ the first block is a single digit, and the $\binom{10}4=210$ numbers starting with $0$ (all with $0\le d_2$) are also removed. So
$$\begin{aligned}&(2100-252-210)+(5400-252)\\&\quad+(5400-252)+(2100-252)=13782.\end{aligned}$$

The total is $252+13782=\boxed{14034}$.`
    },
    "r-mixed": {
      kind: "practice",
      title: "Two mixed pairs",
      answer: "72",
      problem: String.raw`Four boys and four girls are split into four pairs at random. Of the $105$ splits, how many have exactly two pairs that each contain a boy and a girl?`,
      solution: String.raw`Choose the two boys and two girls in mixed pairs, $\binom42^2=36$ ways; pair them across in $2$ ways; the remaining two boys form a pair, and so do the two girls. The count is $\boxed{72}$, the term $k=2$ of part 2 of {{ref:pairings}}.`
    },
    "h-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-combinatorics-9",
      answer: "962",
      hints: [String.raw`If an occupied desk's row is not full, what must be true of its column?`],
      solution: String.raw`__Every occupied desk is in a full line.__ If a desk is occupied and the rest of its row is not full, then the rest of its column is full, and with the desk itself the whole column is full. Likewise for the row. So the occupied set is a union of some full rows $R$ and some full columns $C$ ({{ref:fig:desks}} shows one). Conversely every such union is admissible, since each of its desks has its row or column full.

{{fig:desks}}

__The record.__ Map each pair $(R,C)$ of sets of rows and columns to the union. If $|R|<5$ and $|C|<5$, the full rows of the union are exactly those in $R$ (a row outside $R$ misses a column outside $C$), and the full columns are exactly those in $C$, so the pair is recovered: those fibers have one element. If $R$ or $C$ is everything, the union is the whole room: one fiber with $2^5+2^5-1=63$ elements.

By part 1 of {{ref:record}}, the arrangements number $(2^{10}-63)+1=\boxed{962}$. Dividing $2^{10}$ by any constant would be wrong: one fiber has $63$ elements and the rest have one.`
    },
    "h-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-combinatorics-8",
      answer: "127",
      hints: [String.raw`Modulo $7$, the three digit cycles are linear in $(a,b,c)$. Is the map from $(a,b,c)$ to the three residues one to one?`],
      solution: String.raw`__Residues.__ Since $100\equiv2$ and $10\equiv3\pmod7$,
$$\begin{aligned}\overline{abc}&\equiv2a+3b+c,\\\overline{bca}&\equiv a+2b+3c,\\\overline{cab}&\equiv3a+b+2c\pmod7.\end{aligned}$$

__A bijection.__ The determinant of this system is $2(4-3)-3(2-9)+1(1-6)=2+21-5=18\equiv4\pmod7$, which is not $0$. So the map $(a,b,c)\mapsto$ (three residues) is a bijection of the $343$ triples of residues modulo $7$. The digits $1,\dots,7$ represent each residue once, so the triples $(a,b,c)$ of digits correspond one to one to the triples of residues.

__The complement.__ None of the cycles is divisible by $7$ exactly when all three residues are nonzero: $6^3=216$ triples. So the count is $343-216=\boxed{127}$. The record that made the complement easy was the triple of residues, not the digits.`
    },
    "h-gon24": {
      kind: "practice",
      slug: "2025-aime-ii-11",
      answer: "113",
      hints: [String.raw`Twelve equal segments join vertices $k$ steps apart for one $k$. For a fixed $k$, which vertices can a vertex be joined to, and what do these joins form?`],
      solution: String.raw`__One step size.__ Equal segments join vertices a fixed number $k$ of steps apart, $1\le k\le12$ ({{ref:fig:gon24}} shows $k=3$). For $k<12$, joining each vertex to the two vertices $k$ steps away splits the $24$ vertices into $g=\gcd(k,24)$ cycles of length $24/g$.

{{fig:gon24}}

__Propagation on a cycle.__ On a cycle of even length at least $4$, once one segment is chosen the neighboring vertices are forced in turn (part 1 of {{ref:forced}}), so there are exactly $2$ perfect matchings. A cycle of odd length has none. For $k=12$ each vertex has one opposite vertex, and there is $1$ way.

__The sum.__ For $k=1,\dots,11$ the counts $2^g$ (or $0$ when $24/g$ is odd) are $2,4,8,16,2,64,2,0,8,4,2$, and $k=12$ adds $1$:
$$\begin{aligned}&2+4+8+16+2+64+2+0+8+4+2+1\\&\quad=\boxed{113}.\end{aligned}$$`
    },
    "h-hmmt19": {
      kind: "practice",
      slug: "2019-hmmt-february-combinatorics-9",
      answer: "216",
      hints: [String.raw`In which ways is $7$ a sum of distinct positive integers, and what do they have in common when every part is written in base $2$?`],
      solution: String.raw`__The rows.__ A row has distinct nonzero entries summing to $7$, so its nonzero entries form one of $\{7\}$, $\{1,6\}$, $\{2,5\}$, $\{3,4\}$, $\{1,2,4\}$ ({{ref:fig:sum7}} shows one filling). In base $2$ these are $111$; $001,110$; $010,101$; $011,100$; $001,010,100$. In each, every one of the bits $1$, $2$, $4$ occurs in exactly one entry.

{{fig:sum7}}

__The record.__ So for each $b\in\{1,2,4\}$ the cells whose entry contains the bit $b$ form a set with one cell in each row, and by the same argument for the columns, one in each column: a permutation pattern $P_b$. The grid is $P_1+2P_2+4P_4$. Conversely, for any three permutation patterns, $P_1+2P_2+4P_4$ has row and column sums $7$, and the nonzero entries of a line are sums of disjoint sets of bits, hence distinct. The grid determines its three patterns by the base-$2$ digits.

The record is a bijection onto triples of permutation patterns, $3!^3=\boxed{216}$.`
    },
    "h-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-combinatorics-8",
      answer: "1076",
      hints: [String.raw`Look at the $M$s alone: every $2\times2$ block holds exactly two. If some row has two equal neighbors (both $M$ or both not), what happens in the rows above and below?`, String.raw`Then look at the cells that are not $M$, two in each block. When must two of them be different letters?`],
      solution: String.raw`__The $M$s.__ Mark the $M$s with $1$ and the other cells with $0$ ({{ref:fig:hmmt8}}). Every $2\times2$ block sums to $2$. If two adjacent cells of a row are equal, the cells below them in the next row are both the other value, and so on: those two columns alternate down the grid. Then in each pair of rows the next column has cells summing to $1$, so it alternates too, and so does every column. So either every row alternates (rows of the form $1010\cdots$ or $0101\cdots$, chosen independently) or every column does. The checkerboards are both.

{{fig:hmmt8}}

__The other letters.__ Each block contains exactly two non-$M$ cells, which must be $H$ and $T$.
- Checkerboards ($2$ patterns): the two non-$M$ cells of a block are diagonal neighbors and must differ. Diagonal steps connect all $32$ non-$M$ cells and change the row by one, so the letter of every cell is fixed by the parity of its row once one cell is chosen: $2$ ways each, $4$.
- Alternating rows, not a checkerboard: each block holds one non-$M$ cell from each of its two rows. If two adjacent rows have the same pattern, the non-$M$ cells are stacked and each must differ from the one below. If they have opposite patterns, each non-$M$ cell differs from both diagonal neighbors below, which forces both rows to be constant. If all rows have the same pattern ($2$ patterns), the first row's four letters are free and the rest follow: $2\cdot16=32$. Otherwise ($2^8-4=252$ patterns) some adjacent pair is opposite, so all rows are constant and the first letter decides: $252\cdot2=504$. Together $536$.
- Alternating columns, not a checkerboard: $536$ by symmetry.

The total is $4+536+536=\boxed{1{,}076}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-margin2", "r-mixed", "r-dist", "r-tri53", "r-smt14", "r-tower", "r-hmmt17"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt04", "h-hmmt15", "h-gon24", "h-hmmt19", "h-hmmt21"] },
  marks: { hard: ["p-frogs", "r-tower", "h-hmmt04", "h-hmmt19"], veryHard: ["h-hmmt21"] }
};
