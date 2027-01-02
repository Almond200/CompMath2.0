// New curriculum, Combinatorics & Probability II, Chapter C2.7: Restricted Distributions, Lattice Paths and
// Catalan Structure (combinatorics-2/C2.7). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/C2.7.md (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_07.py (listing the objects themselves); figures by figures/c2_07.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.7"] = {
  title: "Restricted Distributions, Lattice Paths and Catalan Structure",
  opening: {
    body: String.raw`{{item:open-cap}}

Stars and bars (C1.3.3) counts distributions with a lower bound on each share: shift the bound away and count the rest. An upper bound is different. "At most $4$ each" is a condition on every share at once, and no shift removes it. The opening problem is small enough to list, but $18$ cookies among five people with at most $6$ each is not.

This chapter is about such global restrictions: a cap on every share, a line a path may not cross, a rule that one candidate is never behind. Each is handled the same way. Count without the restriction, then count the objects that break it by a bijection with something easy, and subtract. For caps the bijection is a shift, and inclusion–exclusion (C2.2) corrects for objects that break several caps. For paths it is a reflection, which turns every path that touches a forbidden line into an unrestricted path from a different start.

The paths that never cross the diagonal are counted by the __Catalan numbers__, which Section C2.6.5 computed by a table. Here they get a formula, a recurrence, and a list of objects they count: bracketings, non-crossing handshakes, triangulations, stack sorts. The chapter ends with set partitions, where the objects are labeled and the boxes are not, and with the Stirling numbers that count them.

### What you need

- Stars and bars and shifting lower bounds (C1.3.3); multinomial choices (C1.4.6).
- Inclusion–exclusion (C2.2.1) and the count of onto functions (C2.2.3).
- Lattice paths and the grid table (C2.5.3); paths with a boundary computed by states (C2.6.5).
- Bijections (C2.3).`
  },
  sections: {
    "C2.7.1": {
      body: String.raw`A lower bound is removed by a shift: if $x\ge2$, write $x=2+x'$ with $x'\ge0$. Each solution with $x\ge2$ gives one with $x'\ge0$ and back, so the count is unchanged.

{{item:c-shift}}

An upper bound $x_i\le c$ is broken by the solutions with $x_i\ge c+1$, and that is a lower bound, which a shift removes. Several caps can be broken at once, so the broken sets overlap, and inclusion–exclusion counts their union.

:::theorem thm-cap | Bounded stars and bars | ; bounded stars and bars; stars and bars with upper bounds; capped distribution
The number of solutions of $x_1+x_2+\dots+x_k=n$ in integers with $0\le x_i\le c$ is
$$\sum_{j\ge0}(-1)^j\binom kj\binom{n-j(c+1)+k-1}{k-1},$$
where the sum stops at the last $j$ with $j(c+1)\le n$.
:::

__Proof.__ Without the caps there are $\binom{n+k-1}{k-1}$ solutions (C1.3.3). Let $A_i$ be the set of solutions with $x_i\ge c+1$. For a chosen set $J$ of $j$ indices, the solutions in every $A_i$ with $i\in J$ correspond, by $x_i=(c+1)+y_i$ for $i\in J$ and $x_i=y_i$ otherwise, to the solutions of $y_1+\dots+y_k=n-j(c+1)$ with every $y_i\ge0$. There are $\binom{n-j(c+1)+k-1}{k-1}$ of them if $n-j(c+1)\ge0$, and none if $n-j(c+1)<0$: a sum of nonnegative numbers cannot be negative. By inclusion–exclusion (C2.2.1) the solutions in no $A_i$ number $\sum_j(-1)^j\binom kj\binom{n-j(c+1)+k-1}{k-1}$, with the empty terms left out. $\square$

The empty terms matter. The binomial coefficient $\binom{m+k-1}{k-1}$ with $m<0$ is not the number of solutions of a negative sum, and evaluating it as a polynomial in $m$ can give a nonzero number. Stop the sum when the shifted total becomes negative. The same proof handles different caps $x_i\le c_i$: the term for $J$ uses the total $n-\sum_{i\in J}(c_i+1)$. Lower bounds are shifted away first.

{{item:c-cap}}

### Turning the variables over

When the total is close to the largest possible total $kc$, the substitution $x_i'=c-x_i$ is quicker. It is a bijection from the solutions with $0\le x_i\le c$ to the solutions of $x_1'+\dots+x_k'=kc-n$ with $0\le x_i'\le c$, so a total near the top becomes a small total, often small enough that no cap can be broken. The opening problem is the case $k=3$, $c=4$, $n=10$: the new total is $2$.

{{item:ex-lehigh11}}

{{item:ex-hmmt14}}

{{item:ex-amc18}}

### Practice

{{item:p-hmmt13}}

{{item:p-mmaths14}}

{{item:p-amc19}}

{{item:p-amc18}}

{{item:p-amc08}}

{{item:p-pumac19}}`
    },
    "C2.7.2": {
      body: String.raw`A lattice path uses unit steps $R=(1,0)$ and $U=(0,1)$; from $(a,b)$ to $(c,d)$ with $c\ge a$ and $d\ge b$ there are $\binom{(c-a)+(d-b)}{c-a}$ of them (C2.5.3). The table of Sections C2.5.3 and C2.6.5 counts paths that avoid any set of points: give the forbidden points $0$. This section counts paths that must stay on one side of a line of slope $1$ by a formula. The count of all paths is easy; the paths that touch the forbidden line are matched with all paths from a different start.

The reflection in the line $L:\ y=x+t$ sends $(a,b)$ to $(b-t,\,a+t)$, and it swaps the two step directions: a step $R$ becomes a step $U$ and a step $U$ becomes a step $R$. So it sends lattice paths to lattice paths, and points of $L$ stay where they are.

:::theorem thm-reflect | The reflection principle | the reflection principle; reflection method; André's reflection
Let $L$ be the line $y=x+t$ with $t$ an integer, and let $A$ and $B$ be lattice points not on $L$. Let $A'$ be the reflection of $A$ in $L$. The lattice paths from $A$ to $B$ that touch $L$ correspond one to one with the lattice paths from $A'$ to $B$ that touch $L$. If $A$ and $B$ are strictly on the same side of $L$, every path from $A'$ to $B$ touches $L$, so the paths from $A$ to $B$ that touch $L$ are as many as all paths from $A'$ to $B$.
:::

__Proof.__ Take a path from $A$ to $B$ that touches $L$, and let $P$ be the first point of $L$ on it. Reflect the part from $A$ to $P$ in $L$ and keep the part from $P$ to $B$. The reflected part is a lattice path from $A'$ to $P$, so the result is a lattice path from $A'$ to $B$, and it touches $L$ at $P$. The first point of $L$ on the new path is still $P$: a point of $L$ before $P$ on the reflected part would be the reflection of a point of $L$ before $P$ on the old path, and $P$ was the first. So doing the same thing to the new path (reflect up to the first point of $L$) gives back the old one. The map is its own inverse, hence a bijection. Finally, if $A$ and $B$ are on the same side of $L$, then $A'$ and $B$ are on different sides. A path from a point strictly on one side of $L$ to a point strictly on the other changes the sign of $y-x-t$, which changes by $\pm1$ at each step, so it passes through $0$: the path touches $L$. $\square$

{{fig:reflect}}

{{ref:fig:reflect}} shows a path from $A=(0,0)$ to $B=(5,5)$ that touches $y=x+1$ first at $P=(1,2)$; its first three steps $RUU$ reflect to $URR$, from $A'=(-1,1)$.

To count the paths from $A$ to $B$ that never go above a line $y=x+s$, take $L$ to be the line just past it, $y=x+s+1$: a lattice path goes above $y=x+s$ exactly when it touches $y=x+s+1$, since $y-x$ changes by $1$ at a time. Then subtract the paths from $A'$ to $B$. Which line is forbidden, and whether touching the boundary is allowed, decides $t$; the rest is the same every time.

{{item:c-strict}}

{{item:c-touch}}

{{item:ex-smt21}}

A path can also be the boundary of a region. The next problem looks like a game, but the objects it counts are shapes, and each shape is a path.

{{item:ex-aime92}}

### Practice

{{item:p-below}}

{{item:p-river}}

{{item:p-aime24}}`
    },
    "C2.7.3": {
      body: String.raw`The paths from $(0,0)$ to $(n,n)$ that never go above the diagonal $y=x$ were counted in Section C2.6.5 by a table: $1,1,2,5,14$. This section names them, decomposes them, and finds them inside other problems.

:::definition def-catalan | Catalan numbers | ; Catalan number; Dyck path; balanced parentheses
A __Dyck path__ of semilength $n$ is a lattice path from $(0,0)$ to $(n,n)$ that never goes above the line $y=x$. The __Catalan number__ $C_n$ is the number of Dyck paths of semilength $n$; $C_0=1$ (the empty path).
:::

Write an opening parenthesis for $R$ and a closing one for $U$. A path stays weakly below the diagonal exactly when every beginning of the word has at least as many opening parentheses as closing ones: a Dyck path is a __balanced__ string of $n$ pairs of parentheses. In the same way, an up step for $R$ and a down step for $U$ turn a Dyck path into a mountain range: $2n$ steps from ground level back to ground level, never below the ground.

{{item:c-paren}}

:::theorem thm-catrec | First-return recurrence | first-return decomposition; Catalan recurrence
For $n\ge0$,
$$C_{n+1}=\sum_{k=0}^{n}C_kC_{n-k}.$$
Consequently, a sequence $a_0,a_1,\dots$ with $a_0=1$ and $a_{n+1}=\sum_{k=0}^n a_ka_{n-k}$ for all $n\ge0$ is the sequence of Catalan numbers.
:::

__Proof.__ A Dyck path of semilength $n+1$ starts with $R$, at $(1,0)$, below the diagonal. Let $(k+1,k+1)$ be the first point after the start where it returns to the diagonal; $0\le k\le n$. The step into $(k+1,k+1)$ is $U$, from $(k+1,k)$. Between $(1,0)$ and $(k+1,k)$ the path never touches the diagonal, so it never goes above $y=x-1$: shifted by $(-1,0)$, it is a Dyck path of semilength $k$. After $(k+1,k+1)$ the path is a Dyck path of semilength $n-k$, shifted. Conversely, for any $k$ and any two Dyck paths of semilengths $k$ and $n-k$, the word $R\,(\text{first})\,U\,(\text{second})$ is a Dyck path of semilength $n+1$ whose first return is at $(k+1,k+1)$. So the paths with first return at $(k+1,k+1)$ number $C_kC_{n-k}$, and summing over $k$ gives the recurrence. The last claim is induction on $n$: the recurrence computes $a_{n+1}$ from $a_0,\dots,a_n$ exactly as it computes $C_{n+1}$ from $C_0,\dots,C_n$. $\square$

{{fig:firstret}}

{{ref:fig:firstret}} shows the decomposition for a path of semilength $5$ that first returns at $(3,3)$. The recurrence gives

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $C_n$ | $1$ | $1$ | $2$ | $5$ | $14$ | $42$ | $132$ | $429$ | $1{,}430$ |

### Recognizing a Catalan family

A new family of objects is counted by the Catalan numbers when you can prove it, not when its first few counts look right. There are two proofs. Give a bijection with Dyck paths (or balanced strings), or show that the family's counts satisfy the recurrence of {{ref:thm-catrec}} with the right start; the recurrence usually comes from a first piece that splits the object into two smaller objects of the same kind, as the first return does. Many sequences begin $1,1,2,5$, and the Motzkin numbers of {{ref:ex-pumac22}} begin $1,1,2,4$, so checking a few small cases is not a proof.

{{item:c-hand}}

{{item:ex-triang}}

{{item:ex-pumac22}}

### Practice

{{item:p-amc8}}

{{item:p-paren}}

{{item:p-prime}}`
    },
    "C2.7.4": {
      body: String.raw`Multinomial choices were met in Section C1.4.6. They return here because many distribution problems are multinomial counts in disguise, and the disguise is the point.

:::theorem thm-multi | Multinomial coefficient | multinomial coefficient; words with repeated letters; multinomial theorem
Let $n=n_1+n_2+\dots+n_k$ with every $n_i\ge0$. The following numbers are all equal to
$$\binom{n}{n_1,n_2,\dots,n_k}=\frac{n!}{n_1!\,n_2!\cdots n_k!}:$$
(a) the words of length $n$ with $n_i$ copies of the letter $i$; (b) the ways to split $n$ labeled objects into $k$ labeled groups of sizes $n_1,\dots,n_k$; (c) the coefficient of $x_1^{n_1}\cdots x_k^{n_k}$ in $(x_1+\dots+x_k)^n$. The expansion of $(x_1+\dots+x_k)^n$ has $\binom{n+k-1}{k-1}$ distinct monomials.
:::

__Proof.__ (a) and (b) correspond: a word says, for each position $1,\dots,n$, which group it joins. To count (b), choose the $n_1$ objects of group $1$, then $n_2$ of the rest for group $2$, and so on:
$$\binom{n}{n_1}\binom{n-n_1}{n_2}\cdots\binom{n_k}{n_k}=\frac{n!}{n_1!\,n_2!\cdots n_k!},$$
since the product telescopes. For (c), expanding the product of $n$ factors chooses one variable from each factor, so a term is a word of length $n$ in the variables, and the words giving $x_1^{n_1}\cdots x_k^{n_k}$ are those of (a). The monomials are the choices of exponents $n_1+\dots+n_k=n$ with $n_i\ge0$, counted by stars and bars. $\square$

When the groups are unlabeled and of equal size, every split into unlabeled groups is counted once for each order of the groups: splitting $n=mk$ objects into $k$ unlabeled groups of $m$ gives $\frac{(mk)!}{(m!)^k\,k!}$. Groups of different sizes are told apart by their sizes, so nothing is divided.

{{item:c-word}}

{{item:c-pairs}}

A multinomial count answers any question whose objects are orders of a fixed multiset. Often the multiset is hidden: the objects are sequences of choices, and only the number of each kind of choice is fixed.

{{item:ex-aime90}}

{{item:ex-amc06}}

### Practice

{{item:p-amc19b}}

{{item:p-aime07}}

{{item:p-amc16}}

{{item:p-aime25}}

{{item:p-amc24}}`
    },
    "C2.7.5": {
      body: String.raw`The reflection principle gives the Catalan numbers a formula.

:::theorem thm-catalan | Catalan formula | Catalan formula; the Catalan number formula
For $n\ge0$,
$$C_n=\binom{2n}{n}-\binom{2n}{n-1}=\frac1{n+1}\binom{2n}{n},$$
with $\binom{2n}{-1}=0$.
:::

__Proof.__ There are $\binom{2n}{n}$ paths from $(0,0)$ to $(n,n)$. A path goes above $y=x$ exactly when it touches $L:\ y=x+1$. The start $A=(0,0)$ and the end $B=(n,n)$ are both strictly below $L$, so {{ref:thm-reflect}} applies with $A'=(-1,1)$: the paths that touch $L$ match, by reflecting up to the first touch, the paths from $(-1,1)$ to $(n,n)$ that touch $L$. Every path from $(-1,1)$, which is above $L$, to $(n,n)$, which is below it, touches $L$, so these are all $\binom{2n}{n-1}$ paths from $(-1,1)$ to $(n,n)$ (they have $n+1$ steps $R$ and $n-1$ steps $U$). Hence $C_n=\binom{2n}{n}-\binom{2n}{n-1}$. Finally
$$\begin{gathered}\binom{2n}{n-1}=\binom{2n}{n}\cdot\frac{n}{n+1},\\ \binom{2n}n-\binom{2n}{n-1}=\frac1{n+1}\binom{2n}n.\end{gathered}$$ $\square$

{{item:c-c6}}

The proof used two facts about the boundary: which line is touched by a bad path ($y=x+1$), and where the start reflects to ($(-1,1)$). When the boundary moves, both change, and the subtraction changes with them.

:::corollary cor-shift | Shifted boundary | ; shifted boundary; paths staying within s of the diagonal
For $s\ge0$, the paths from $(0,0)$ to $(n,n)$ that never go more than $s$ above the diagonal (never above $y=x+s$) number $\binom{2n}{n}-\binom{2n}{n-s-1}$. More generally, the paths from $(0,0)$ to $(m,n)$ with $n\le m+s$ that never go above $y=x+s$ number $\binom{m+n}{n}-\binom{m+n}{n-s-1}$.
:::

__Proof.__ A path goes above $y=x+s$ exactly when it touches $y=x+s+1$. The start $(0,0)$ reflects to $(-s-1,\,s+1)$, which is above that line, while $(m,n)$ is below it. By {{ref:thm-reflect}} the bad paths are as many as all paths from $(-s-1,s+1)$ to $(m,n)$: they have $m+s+1$ steps $R$ and $n-s-1$ steps $U$, so there are $\binom{m+n}{n-s-1}$ (none if $n-s-1<0$). $\square$

With $s=0$ and $m=n$ this is {{ref:thm-catalan}}. With $s=0$ and $m\ge n$ it gives $\frac{m-n+1}{m+1}\binom{m+n}{n}$ paths to $(m,n)$ that never go above the diagonal, the same simplification as in the proof above.

{{item:ex-shift}}

{{item:ex-pumac08}}

### Practice

{{item:p-score}}

{{item:p-shift}}

{{item:p-own-lead}}`
    },
    "C2.7.6": {
      body: String.raw`A vote count is a path: a vote for $A$ is a step $R$, a vote for $B$ a step $U$, and "after every vote" is "at every point of the path". The reflection of {{ref:thm-reflect}} counts the orders in which one candidate leads; this section collects the forms the question takes, because the boundary conventions decide which line is reflected in.

:::theorem thm-ballot | Ballot theorem | the ballot theorem; ballot problem; Bertrand's ballot theorem
Suppose $A$ receives $a$ votes and $B$ receives $b$ votes, with $a\ge b$, and the votes are counted one at a time.
(a) The orders in which $A$ is never behind $B$ number $\binom{a+b}{b}-\binom{a+b}{b-1}=\frac{a-b+1}{a+1}\binom{a+b}{b}$.
(b) If $a>b$, the orders in which $A$ is strictly ahead after every vote number $\binom{a+b-1}{b}-\binom{a+b-1}{b-1}=\frac{a-b}{a+b}\binom{a+b}{a}$.
(c) The sequences of $2m$ votes, with any final result, in which $A$ is never behind number $\binom{2m}{m}$.
:::

__Proof.__ (a) is {{ref:cor-shift}} with $s=0$, the point $(a,b)$ recording $a$ votes for $A$ and $b$ for $B$.

(b) The first vote must be for $A$; after it, the path runs from $(1,0)$ to $(a,b)$ and must never touch $y=x$. The start $(1,0)$ reflects in $y=x$ to $(0,1)$, which is on the other side of the line from $(a,b)$. By {{ref:thm-reflect}} the bad paths number all paths from $(0,1)$ to $(a,b)$, that is $\binom{a+b-1}{b-1}$, out of $\binom{a+b-1}{b}$ paths from $(1,0)$. And
$$\begin{aligned}&\binom{a+b-1}{b}-\binom{a+b-1}{b-1}\\&\quad=\binom{a+b}{a}\Bigl(\frac{a}{a+b}-\frac{b}{a+b}\Bigr).\end{aligned}$$

(c) Group the sequences by the final result, $A$ ahead by $2h$ with $0\le h\le m$, so $a=m+h$ and $b=m-h$. By (a) there are $\binom{2m}{m-h}-\binom{2m}{m-h-1}$ of them. The sum over $h=0,\dots,m$ telescopes to $\binom{2m}{m}-\binom{2m}{-1}=\binom{2m}m$. $\square$

The inverse in (b) is the same reflection: given a path from $(0,1)$ to $(a,b)$, it must cross $y=x$; reflect the part before its first point on the line. The first point of the line is the same before and after, which is why reflecting twice gives back the original path.

| condition | line touched by a bad path | start reflects to | count |
| never behind | $y=x+1$ | $(-1,1)$ | $\binom{a+b}{b}-\binom{a+b}{b-1}$ |
| strictly ahead | $y=x$ (after a first vote for $A$) | $(0,1)$ | $\binom{a+b-1}{b}-\binom{a+b-1}{b-1}$ |
| at most $s$ behind | $y=x+s+1$ | $(-s-1,s+1)$ | $\binom{a+b}{b}-\binom{a+b}{b-s-1}$ |

The difference between "never behind" and "strictly ahead" is one vote. A sequence in which $A$ is strictly ahead after every vote is a vote for $A$ followed by a sequence in which $A$, counted from that point, is never behind: $a+b$ votes strictly ahead correspond to $a+b-1$ votes never behind, with one fewer vote for $A$. For example, the sequences of $2m+1$ votes in which $A$ is strictly ahead after every vote number $\binom{2m}{m}$, by (c).

{{item:c-pos}}

{{item:ex-chmmc10}}

{{item:ex-pumac21}}

### Practice

{{item:p-umd26}}

{{item:p-ballot}}

{{item:p-behind2}}`
    },
    "C2.7.7": {
      body: String.raw`{{item:c-rooms}}

The two answers differ because of what is forgotten. Named rooms remember which group is which; unnamed groups forget it. Every split into two unnamed nonempty groups comes from exactly $2!$ assignments to named rooms, and the count of assignments is the count of onto functions, so dividing by $2!$ is exact.

:::definition def-stirling | Stirling numbers of the second kind | ; Stirling number of the second kind; set partition; Bell number
A __partition__ of a set is a collection of nonempty, pairwise disjoint subsets, its __blocks__, whose union is the set. The __Stirling number of the second kind__ $S(n,k)$ is the number of partitions of an $n$-element set into $k$ blocks. The __Bell number__ $B_n=\sum_k S(n,k)$ counts all partitions of an $n$-element set.
:::

:::theorem thm-stirling | Stirling recurrence and onto functions | Stirling recurrence; onto functions and Stirling numbers
For $n\ge1$ and $k\ge1$, $S(n,k)=k\,S(n-1,k)+S(n-1,k-1)$, with $S(0,0)=1$ and $S(n,0)=S(0,k)=0$ for $n,k\ge1$. The number of functions from an $n$-element set onto a $k$-element set is $k!\,S(n,k)$.
:::

__Proof.__ Look at the last element, $n$. Either it is a block by itself, and removing it leaves a partition of the other $n-1$ elements into $k-1$ blocks, in $S(n-1,k-1)$ ways; or it is in a block with other elements, and removing it leaves a partition of the other $n-1$ elements into $k$ blocks, to one of which it is added, in $k\,S(n-1,k)$ ways. Each partition arises once, so the recurrence holds.

For the onto functions: an onto function to $\{1,\dots,k\}$ determines a partition of the domain into $k$ blocks, the sets of elements with the same value, and labels the blocks by the values, all different. Conversely a partition into $k$ blocks and an assignment of the $k$ values to the $k$ blocks, in $k!$ ways, give an onto function. So there are $k!\,S(n,k)$. $\square$

Comparing with the inclusion–exclusion count of onto functions in Section C2.2.3 gives a formula, $S(n,k)=\frac1{k!}\sum_j(-1)^j\binom kj(k-j)^n$, but for small cases the recurrence is quicker:

| $n$ | $k=1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $B_n$ |
| $1$ | $1$ | | | | | | | $1$ |
| $2$ | $1$ | $1$ | | | | | | $2$ |
| $3$ | $1$ | $3$ | $1$ | | | | | $5$ |
| $4$ | $1$ | $7$ | $6$ | $1$ | | | | $15$ |
| $5$ | $1$ | $15$ | $25$ | $10$ | $1$ | | | $52$ |
| $6$ | $1$ | $31$ | $90$ | $65$ | $15$ | $1$ | | $203$ |
| $7$ | $1$ | $63$ | $301$ | $350$ | $140$ | $21$ | $1$ | $877$ |

{{item:c-s42}}

### Four occupancy models

Putting $n$ objects into $k$ boxes with no box empty has four versions, according to whether the objects and the boxes are labeled. For $n=4$ and $k=2$:

| objects | boxes | what is counted | count | $n=4,\ k=2$ |
| identical | labeled | compositions of $n$ into $k$ parts | $\binom{n-1}{k-1}$ | $3$ |
| labeled | labeled | onto functions | $k!\,S(n,k)$ | $14$ |
| labeled | unlabeled | set partitions | $S(n,k)$ | $7$ |
| identical | unlabeled | integer partitions of $n$ into $k$ parts | no simple formula | $2$ |

Distinct objects in unlabeled groups is not stars and bars, which is for identical objects. Integer partitions, the last row, are counted by generating functions in Section C2.8.4. Allowing empty boxes adds up the rows for $1,2,\dots,k$ nonempty boxes when the boxes are unlabeled; when they are labeled, it is stars and bars ($\binom{n+k-1}{k-1}$) or all functions ($k^n$).

{{item:ex-lehigh12}}

### Practice

{{item:p-amc820}}

{{item:p-amc13}}

{{item:p-amc26}}

{{item:p-aime00}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A cap on every share is handled by shifting each broken cap into a lower bound and correcting the overlaps by inclusion–exclusion, leaving out the terms whose shifted total is negative ({{ref:thm-cap}}); a total near the top is turned over first. Paths that must stay on one side of a line of slope $1$ are counted by subtraction: reflecting the part of a bad path before its first touch of the forbidden line matches it with a path from the reflected start ({{ref:thm-reflect}}). The Catalan numbers count Dyck paths, balanced strings and every family that splits by a first piece into two smaller ones ({{ref:def-catalan}}, {{ref:thm-catrec}}); reflection gives $C_n=\frac1{n+1}\binom{2n}{n}$ ({{ref:thm-catalan}}), and moving the boundary moves the reflected start ({{ref:cor-shift}}). Ballot counts are the same reflection with the conventions written out: never behind, strictly ahead, any final result ({{ref:thm-ballot}}). Words with repeated letters, splits into labeled groups and multinomial coefficients are one number ({{ref:thm-multi}}). Set partitions are onto functions with the labels on the blocks forgotten: $k!\,S(n,k)$ onto functions, and $S(n,k)=kS(n-1,k)+S(n-1,k-1)$ ({{ref:def-stirling}}, {{ref:thm-stirling}}).

### Signals to look for

- "At most" on every variable: shift the broken caps and use inclusion–exclusion; a total near the maximum, turn the variables over.
- "Never behind", "never crosses", "never below ground": a path and a forbidden line; ask which line a bad path touches.
- Strict or weak: one vote, one unit of shift. Write the line down before reflecting.
- A count that splits by a first piece into two independent pieces of the same kind: the Catalan recurrence.
- Orders of a fixed multiset, hidden as sequences of choices: a multinomial coefficient.
- Labeled objects into unlabeled groups: Stirling numbers; equal-size unlabeled groups, divide by the order of the groups.

### Where this goes next

Chapter C2.8 encodes these counts as generating functions: the cap of {{ref:thm-cap}} becomes the factor $1+x+\dots+x^c$, and the Catalan recurrence becomes a quadratic equation. Chapter C2.9 uses ballot counts as probabilities.

### Reference cards

- [[stars-bars-upper-bound]] Distributions with upper bounds, by inclusion-exclusion over the bounds.
- [[grid-paths]] Lattice paths counted by a binomial coefficient.
- [[catalan-numbers]] The Catalan numbers and the objects they count.
- [[ballot-problem]] Paths that stay ahead, by reflection.
- [[multinomial-theorem]] Multinomial coefficients and the expansion of a power of a sum.
- [[surjections]] Distributions that leave no box empty.
- [[stirling-bell]] Partitions of a set into blocks.`
  },
  items: {
    "open-cap": {
      kind: "checkpoint",
      q: String.raw`In how many ways can $10$ identical candies be given to three children so that no child gets more than $4$?`,
      answer: "6",
      solution: String.raw`Let the shares be $x,y,z$, each at most $4$. Since $4+4+4=12$, the amounts by which the children fall short of $4$, namely $4-x$, $4-y$ and $4-z$, are nonnegative and add up to $2$. Two units among three children: $\binom42=6$. They are $(4,4,2)$ in $3$ orders and $(4,3,3)$ in $3$ orders.`
    },
    "c-shift": {
      kind: "checkpoint",
      q: String.raw`How many solutions in nonnegative integers does $x+y+z=12$ have with $x\ge2$ and $y\ge1$?`,
      answer: "55",
      solution: String.raw`Put $x=2+x'$ and $y=1+y'$. Then $x'+y'+z=9$ in nonnegative integers: $\binom{11}2=55$.`
    },
    "c-cap": {
      kind: "checkpoint",
      q: String.raw`How many solutions in integers does $a+b+c+d=10$ have with $0\le a,b,c,d\le3$?`,
      answer: "10",
      solution: String.raw`By {{ref:thm-cap}} with $k=4$, $c=3$: $\binom{13}3-4\binom93+6\binom53=286-336+60=10$; the term $j=3$ has total $10-12<0$ and is left out. Turning the variables over is quicker: $(3-a)+(3-b)+(3-c)+(3-d)=2$, so $\binom53=10$.`
    },
    "ex-lehigh11": {
      kind: "example", slug: "2011-lehigh-math-contest-39",
      title: "Two caps at once",
      solution: String.raw`__Shift the lower bound.__ Give everyone one cookie first: with $y_i=x_i-1$, the problem is $y_1+\dots+y_5=13$ with $0\le y_i\le5$.

__Inclusion–exclusion.__ By {{ref:thm-cap}} with $k=5$, $c=5$, $n=13$: a broken cap means $y_i\ge6$, and $j$ broken caps leave the total $13-6j$:
$$\begin{aligned}&\binom{17}4-\binom51\binom{11}4+\binom52\binom54\\&\quad=2{,}380-1{,}650+50=780.\end{aligned}$$
Three broken caps would need $18>13$ cookies, so the sum stops at $j=2$. There are $780$ ways.`
    },
    "ex-hmmt14": {
      kind: "example", slug: "2014-hmmt-february-combinatorics-5",
      title: "A cap in disguise",
      solution: String.raw`__The cap.__ "No one has more than the other three combined" says $x_i\le16-x_i$, that is $x_i\le8$. So the problem is $x_1+x_2+x_3+x_4=16$ with $1\le x_i\le8$.

__Count.__ Shift: $y_i=x_i-1$ gives $y_1+\dots+y_4=12$ with $0\le y_i\le7$. One broken cap ($y_i\ge8$) leaves the total $4$; two would need $16>12$. So
$$\binom{15}3-4\binom73=455-140=315.$$
The case of two broken caps is empty: two people with $9$ shares each would need $18$ shares. The answer is $315$.`
    },
    "ex-amc18": {
      kind: "example", slug: "2018-amc-12b-22",
      title: "Turning two variables over",
      solution: String.raw`__Set up.__ Write $P(x)=a+bx+cx^2+dx^3$. Then $P(-1)=a-b+c-d=-9$, that is $b+d=a+c+9$, with every coefficient in $\{0,\dots,9\}$.

__Turn two over.__ With $a'=9-a$ and $c'=9-c$, also digits, the equation becomes $a'+b+c'+d=27$, four variables in $\{0,\dots,9\}$. This is a bijection, so the count is unchanged.

__Count__ by {{ref:thm-cap}} with $k=4$, $c=9$, $n=27$; $j$ broken caps leave $27-10j$:
$$\begin{aligned}&\binom{30}3-4\binom{20}3+6\binom{10}3\\&\quad=4{,}060-4{,}560+720=220.\end{aligned}$$
Three broken caps would need $30>27$. The answer is $220$, (D).`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-8-25",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Give each person two apples first; the remaining $18$ are shared freely among three people: $\binom{20}2=190$, (C).`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-10a-11",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The faces $x_i\in\{1,\dots,6\}$ add to $10$. With $y_i=x_i-1$, the $y_i$ add to $3$, so no $y_i$ can exceed its cap of $5$. Stars and bars for $7$ variables adding to $3$: $\binom{3+6}{6}=84$. So $n=84$, (E).`
    },
    "p-hmmt13": {
      kind: "practice", slug: "2013-hmmt-november-general-3",
      answer: "1164", prompt: "Enter the number of times.",
      solution: String.raw`The second $s=h+m$ must be at most $59$, so the condition is $h+m\le59$ with $0\le h\le23$ (then $m\le59$ automatically). Add a slack $t=59-h-m\ge0$: count $h+m+t=59$ in nonnegative integers with $h\le23$. Without the cap, $\binom{61}2=1{,}830$; with $h\ge24$, shift to total $35$: $\binom{37}2=666$. The answer is $1{,}830-666=1{,}164$.`
    },
    "p-mmaths14": {
      kind: "practice", slug: "2014-mmaths-individual-6",
      answer: "2002", prompt: "Enter the number of ways.",
      solution: String.raw`Give child $n$ its $n^2$ pieces first. That uses $1^2+2^2+\dots+10^2=385$ pieces, and the remaining $5$ go to $10$ children freely: $\binom{14}9=2002$.`
    },
    "p-amc08": {
      kind: "practice", slug: "2008-amc-12a-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The coefficient of $x^{28}$ counts the choices of exponents $a+b+c=28$ with $a\le27$, $b\le14$, $c\le14$. Without caps, $\binom{30}2=435$. Breaking $a\le27$ leaves total $0$: $1$ solution. Breaking $b\le14$ leaves total $13$: $\binom{15}2=105$, and the same for $c$. Breaking two caps needs at least $28+15$ or $15+15$, more than $28$. So $435-1-105-105=224$, (C).`
    },
    "p-pumac19": {
      kind: "practice", slug: "2019-pumac-division-a-combinatorics-5",
      hints: [String.raw`If at least $35$ pieces remain at the end, can any person's set ever be empty? What form does person $i$'s take have?`],
      answer: "3003", prompt: "Enter the number of ways.",
      solution: String.raw`Since at least $35$ pieces remain at the end, at least $35\ge i$ remain when person $i$ chooses, so each person's set is nonempty and person $i$ takes $t_i=i+5y_i$ with $y_i\ge0$. Conversely, any such takes with total at most $65$ are possible and leave at least $35$. The condition is
$$t_1+\dots+t_5=15+5(y_1+\dots+y_5)\le65,$$
that is $y_1+\dots+y_5\le10$. With a slack variable this is six nonnegative variables adding to $10$: $\binom{15}5=3{,}003$.`
    },
    "c-strict": {
      kind: "checkpoint",
      q: String.raw`To count the lattice paths from $(0,0)$ to $(3,3)$ that may touch the diagonal $y=x$ but never go above it, which paths should be subtracted from all $\binom63=20$?`,
      choices: [String.raw`The paths that touch $y=x$`, String.raw`The paths that touch $y=x+1$`, String.raw`The paths that end above $y=x$`, String.raw`Half of them, since the diagonal splits the paths evenly`],
      answer: "B",
      solution: String.raw`Going above $y=x$ means reaching a point with $y-x=1$, and since $y-x$ changes by $1$ at a time, that is exactly touching $y=x+1$ ({{ref:fig:c-strict}}). Reflecting $(0,0)$ in that line gives $(-1,1)$, and there are $\binom62=15$ paths from it to $(3,3)$, so $20-15=5$ paths stay on or below the diagonal. The tempting choice is the first: the forbidden region's edge looks like the line to reflect in, but touching $y=x$ is allowed, and every path already touches it at both ends. Reflect in the line the path must __not__ touch. Halving fails because many paths cross the diagonal both ways: $5$ is not $10$.

{{fig:c-strict}}`
    },
    "c-touch": {
      kind: "checkpoint",
      q: String.raw`How many lattice paths from $(0,0)$ to $(4,4)$ touch the line $y=x+1$?`,
      answer: "56",
      solution: String.raw`Both ends are below the line ({{ref:fig:c-touch}}). By {{ref:thm-reflect}} these paths match all paths from the reflection $(-1,1)$ of the start to $(4,4)$: $5$ steps $R$ and $3$ steps $U$, so $\binom83=56$. (The other $70-56=14$ paths stay weakly below the diagonal.)

{{fig:c-touch}}`
    },
    "ex-smt21": {
      kind: "example", slug: "2021-smt-combinatorics-6",
      title: "A river below the diagonal",
      solution: String.raw`__The line.__ The frog may stand on $y=x-6$ but not cross it, so it must keep $y\ge x-6$ ({{ref:fig:ex-smt21}}). A path breaks this exactly when it touches $L:\ y=x-7$, since $y-x$ changes by $1$ at a time. The start $(0,0)$ and the end $(13,7)$ (where $7-13=-6$) are both strictly above $L$.

__Reflect.__ The reflection of $(0,0)$ in $y=x-7$ is $(0-(-7),\,0+(-7))=(7,-7)$. By {{ref:thm-reflect}} the bad paths are all paths from $(7,-7)$ to $(13,7)$: $6$ steps $R$ and $14$ steps $U$, $\binom{20}6=38{,}760$.

__Subtract.__ All paths number $\binom{20}{7}=77{,}520$, so $N=77{,}520-38{,}760=38{,}760$ and $N/120=323$.

{{fig:ex-smt21}}`
    },
    "ex-aime92": {
      kind: "example", slug: "1992-aime-12",
      title: "A shape is its boundary path",
      solution: String.raw`__What remains.__ A bite removes a square together with every square above it and to its right. So if a square remains, every square below it and to its left remains as well: in each column the remaining squares are the bottom ones, and the columns' heights do not increase from left to right. Conversely, any such staircase can occur: bite off the columns from the right, each down to its height.

__A path.__ The boundary of a staircase, from the top-left corner of the board to its bottom-right corner, is a lattice path of $7$ steps right and $5$ steps down, and the heights can be read off it. Different staircases have different boundaries, and every such path is the boundary of a staircase (the empty board and the full board included). So there are $\binom{12}{5}=792$ subsets.`
    },
    "p-aime24": {
      kind: "practice", slug: "2024-aime-i-6",
      answer: "294", prompt: "Enter the number of paths.",
      solution: String.raw`Four changes of direction split the path into $5$ runs, alternating between right and up. If the path starts with a right step, there are $3$ runs of right steps and $2$ of up steps; the right runs are a composition of $8$ into $3$ positive parts, $\binom72=21$ ways, and the up runs a composition of $8$ into $2$ parts, $\binom71=7$ ways. That is $147$ paths, and by symmetry $147$ start upward. The answer is $294$.`
    },
    "p-below": {
      kind: "practice",
      problem: String.raw`How many lattice paths from $(0,0)$ to $(8,5)$ never go above the line $y=x$?`,
      answer: "572", prompt: "Enter the number of paths.",
      solution: String.raw`A bad path touches $y=x+1$ ({{ref:fig:p-below}}). The start reflects to $(-1,1)$, and the paths from there to $(8,5)$ have $9$ steps $R$ and $4$ steps $U$. So the answer is $\binom{13}5-\binom{13}4=1{,}287-715=572$.

{{fig:p-below}}`
    },
    "p-river": {
      kind: "practice",
      problem: String.raw`How many lattice paths from $(0,0)$ to $(9,6)$ never go below the line $y=x-3$?`,
      answer: "2002", prompt: "Enter the number of paths.",
      solution: String.raw`A bad path touches $y=x-4$, and $(9,6)$, with $6-9=-3$, is above that line, as is the start ({{ref:fig:p-river}}). The reflection of $(0,0)$ in $y=x-4$ is $(4,-4)$, and the paths from $(4,-4)$ to $(9,6)$ have $5$ steps $R$ and $10$ steps $U$. So the answer is $\binom{15}6-\binom{15}5=5{,}005-3{,}003=2{,}002$.

{{fig:p-river}}`
    },
    "c-paren": {
      kind: "checkpoint",
      q: String.raw`How many balanced strings of three pairs of parentheses are there?`,
      answer: "5",
      solution: String.raw`$((()))$, $(()())$, $(())()$, $()(())$, $()()()$: five, which is $C_3$.`
    },
    "c-hand": {
      kind: "checkpoint",
      q: String.raw`Eight people sit around a round table and shake hands in four pairs at the same time, with no two arms crossing. In how many ways can this happen?`,
      answer: "14",
      solution: String.raw`Number the people $1$ to $8$ around the table. If person $1$ shakes hands with person $j$, the people strictly between them on one side cannot shake hands across the arm, so they pair among themselves, and so do the people on the other side; both groups must have an even number of people, so $j$ is $2,4,6$ or $8$. With $h_m$ the count for $2m$ people, this gives $h_m=\sum_{k=0}^{m-1}h_kh_{m-1-k}$ and $h_0=1$, the recurrence of {{ref:thm-catrec}}. So $h_4=C_4=14$.`
    },
    "ex-triang": {
      kind: "example",
      title: "Triangulations of a hexagon",
      problem: String.raw`A __triangulation__ of a convex polygon divides it into triangles by diagonals that do not cross. In how many ways can a convex hexagon be triangulated?`,
      solution: String.raw`__A first piece.__ Number the vertices $1,2,\dots,m$ of a convex $m$-gon. In a triangulation, the side from $m$ to $1$ lies in exactly one triangle; let its third vertex be $k$, with $2\le k\le m-1$. That triangle cuts off the polygon $1,2,\dots,k$ on one side and the polygon $k,k+1,\dots,m$ on the other, and the rest of the triangulation is a triangulation of each ({{ref:fig:triang}}). Here a "polygon" with two vertices is just a side, with one (empty) triangulation.

{{fig:triang}}

__The recurrence.__ With $T_m$ the number of triangulations of an $m$-gon and $T_2=1$, the first piece gives $T_m=\sum_{k=2}^{m-1}T_k\,T_{m+1-k}$. Write $t_n=T_{n+2}$. Then $t_0=1$ and, putting $k=i+2$,
$$t_{n+1}=T_{n+3}=\sum_{i=0}^{n}T_{i+2}T_{n+2-i}=\sum_{i=0}^{n}t_i\,t_{n-i}.$$
By {{ref:thm-catrec}}, $t_n=C_n$. A hexagon has $T_6=t_4=C_4=14$ triangulations.

The triangle on a fixed side plays the part of the first return: it splits the object into two smaller objects of the same kind.`
    },
    "ex-pumac22": {
      kind: "example", slug: "2022-pumac-division-a-combinatorics-6",
      title: "Paths with level steps",
      solution: String.raw`__All paths.__ A path of the elevator is a sequence of $8$ moves up, down or level that never goes below the lowest floor and ends there. Delete the level moves: what is left is a mountain range of up and down moves, a Dyck path in the mountain picture ({{ref:fig:motzkin}}). So choose which $2k$ of the $8$ seconds are moves, in $\binom8{2k}$ ways, and a Dyck path of semilength $k$ for them, in $C_k$ ways:
$$\begin{aligned}\sum_{k=0}^{4}\binom{8}{2k}C_k&=1+28\cdot1+70\cdot2+28\cdot5+1\cdot14\\&=323.\end{aligned}$$

{{fig:motzkin}}

(These are the __Motzkin numbers__; they begin $1,1,2,4,9$, and are not the Catalan numbers.)

__No stops.__ A path with no level move is a Dyck path of semilength $4$: $C_4=14$. Every path is equally likely, so the probability is $\frac{14}{323}$, already in lowest terms ($323=17\cdot19$). The answer is $14+323=337$.`
    },
    "p-amc8": {
      kind: "practice", slug: "2024-amc-8-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Buzz cannot go below the ground, so the hops form a mountain range of $3$ ups and $3$ downs: $C_3=5$, (B). They are $UUUDDD$, $UUDUDD$, $UUDDUD$, $UDUUDD$, $UDUDUD$.`
    },
    "p-paren": {
      kind: "practice",
      problem: String.raw`A product $x_1x_2x_3x_4x_5x_6$ of six factors, in this order, is computed by multiplying two quantities at a time. In how many ways can the product be fully parenthesized? (For three factors there are two: $(x_1x_2)x_3$ and $x_1(x_2x_3)$.)`,
      answer: "42", prompt: "Enter the number of ways.",
      solution: String.raw`The last multiplication combines a parenthesization of the first $k$ factors with one of the last $m-k$, for some $1\le k\le m-1$. So the number $P_m$ for $m$ factors satisfies $P_1=1$ and $P_m=\sum_{k=1}^{m-1}P_kP_{m-k}$. With $p_n=P_{n+1}$, this is $p_0=1$, $p_{n+1}=\sum_{i=0}^{n}p_ip_{n-i}$, so $p_n=C_n$ by {{ref:thm-catrec}}. Six factors: $P_6=C_5=42$.`
    },
    "p-prime": {
      kind: "practice",
      problem: String.raw`How many Dyck paths of semilength $5$ touch the diagonal only at their two ends?`,
      answer: "14", prompt: "Enter the number of paths.",
      solution: String.raw`In the proof of {{ref:thm-catrec}}, these are the paths whose first return is at the end, $k=4$: an $R$, then a Dyck path of semilength $4$ shifted below $y=x-1$, then a $U$ ({{ref:fig:p-prime}}). There are $C_4\,C_0=14$.

{{fig:p-prime}}`
    },
    "c-word": {
      kind: "checkpoint",
      q: String.raw`How many different words can be made from all the letters of MISSISSIPPI?`,
      answer: "34650",
      solution: String.raw`Eleven letters: one $M$, four $I$, four $S$, two $P$. By {{ref:thm-multi}}, $\frac{11!}{1!\,4!\,4!\,2!}=34{,}650$.`
    },
    "c-pairs": {
      kind: "checkpoint",
      q: String.raw`In how many ways can six people be split into three pairs?`,
      answer: "15",
      solution: String.raw`Into three labeled pairs: $\frac{6!}{2!\,2!\,2!}=90$. The pairs are unlabeled and all of size $2$, so each split was counted $3!=6$ times: $90/6=15$. Directly: person $1$'s partner in $5$ ways, then the lowest-numbered person left chooses in $3$ ways: $5\cdot3=15$.`
    },
    "ex-aime90": {
      kind: "example", slug: "1990-aime-8",
      title: "A hidden multiset",
      solution: String.raw`__The orders as words.__ Call the columns $A$, $B$ (three targets each) and $C$ (two) ({{ref:fig:targets}}). The rules say that once a column is chosen, which target in it is broken is forced (the lowest remaining one). So an order of breaking is determined by the sequence of columns chosen, a word with three $A$'s, three $B$'s and two $C$'s, and every such word is allowed.

{{fig:targets}}

__Count.__ By {{ref:thm-multi}}, $\frac{8!}{3!\,3!\,2!}=560$.`
    },
    "ex-amc06": {
      kind: "example", slug: "2006-amc-12a-24",
      title: "Counting monomials that survive",
      solution: String.raw`__Which terms survive.__ By {{ref:thm-multi}}, $(x+y+z)^{2006}$ has a positive coefficient on every $x^ay^bz^c$ with $a+b+c=2006$. In $(x-y-z)^{2006}$ the same term has the same coefficient times $(-1)^{b+c}$. So the terms with $b+c$ odd cancel and those with $b+c$ even double. The answer is the number of exponent triples with $a+b+c=2006$ and $b+c$ even, that is, $a$ even.

__Count.__ For $a=2006-2j$, with $0\le j\le1{,}003$, the pairs $(b,c)$ with $b+c=2j$ number $2j+1$. So the count is
$$\sum_{j=0}^{1003}(2j+1)=1{,}004^2=1{,}008{,}016,$$
(D).`
    },
    "p-amc19b": {
      kind: "practice", slug: "2019-amc-10a-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Case on the cube left out. Leaving out a red: $\frac{8!}{1!\,3!\,4!}=280$. A blue: $\frac{8!}{2!\,2!\,4!}=420$. A green: $\frac{8!}{2!\,3!\,3!}=560$. Total $1{,}260$, (D). Faster: adding the left-out cube on top as a ninth cube is a bijection to all towers of all $9$ cubes, $\frac{9!}{2!\,3!\,4!}=1{,}260$.`
    },
    "p-aime07": {
      kind: "practice", slug: "2007-aime-ii-1",
      answer: "372", prompt: "Enter $N/10$.",
      solution: String.raw`The characters are $A,I,M,E,2,0,7$, and only $0$ may appear twice. With at most one $0$: five different characters in order, $7\cdot6\cdot5\cdot4\cdot3=2520$. With two $0$'s: choose their positions, $\binom52=10$, and fill the other three positions with different characters from the other six, $6\cdot5\cdot4=120$, giving $1200$. So $N=3720$ and $N/10=372$.`
    },
    "p-amc16": {
      kind: "practice", slug: "2016-amc-10a-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-multi}} with five variables, every exponent choice $a^{p}b^{q}c^{r}d^{s}1^{t}$ with $p+q+r+s+t=N$ appears. Those with $p,q,r,s\ge1$: shift by $1$ each, giving $p'+q'+r'+s'+t=N-4$ in nonnegative integers, $\binom{N}{4}$ of them. $\binom{14}4=1001$, so $N=14$, (B).`
    },
    "p-aime25": {
      kind: "practice", slug: "2025-aime-i-3",
      answer: "16", prompt: "Enter the remainder.",
      solution: String.raw`The numbers $c>v>s\ge1$ with $c+v+s=9$ are $(6,2,1)$, $(5,3,1)$ and $(4,3,2)$. For each, the assignments are words of length $9$ with those numbers of each flavor:
$$\begin{aligned}&\frac{9!}{6!\,2!\,1!}+\frac{9!}{5!\,3!\,1!}+\frac{9!}{4!\,3!\,2!}\\&\quad=252+504+1260=2016.\end{aligned}$$
The remainder is $16$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10b-22",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Split $16$ people into four unlabeled committees of $4$: $\frac{16!}{(4!)^4\,4!}$. Then each committee chooses a chair and a secretary in $4\cdot3=12$ ways. The powers of $3$: $16!$ has $5+1=6$, $(4!)^4$ has $4$, $4!$ has $1$ and $12^4$ has $4$. So $r=6-4-1+4=5$, (A).`
    },
    "c-c6": {
      kind: "checkpoint",
      q: String.raw`Compute $C_6$ from the formula.`,
      answer: "132",
      solution: String.raw`$C_6=\frac17\binom{12}6=\frac{924}{7}=132$, as in the table of Section C2.7.3.`
    },
    "ex-shift": {
      kind: "example",
      title: "Moving the boundary",
      problem: String.raw`How many lattice paths from $(0,0)$ to $(6,6)$ never go more than $2$ units above the diagonal, that is, never above the line $y=x+2$?`,
      solution: String.raw`__The line.__ A bad path touches $y=x+3$. The reflection of $(0,0)$ in that line is $(-3,3)$; the end $(6,6)$ is below the line and $(-3,3)$ above it ({{ref:fig:shift}}).

{{fig:shift}}

__Count.__ By {{ref:cor-shift}} with $s=2$: the bad paths run from $(-3,3)$ to $(6,6)$, with $9$ steps $R$ and $3$ steps $U$, so there are $\binom{12}3=220$ of them. The answer is $\binom{12}6-\binom{12}3=924-220=704$.

Compare $s=0$: the bad paths start at $(-1,1)$ and number $\binom{12}5=792$, leaving $C_6=132$. Each unit of slack moves the reflected start one step further away and takes one $U$ step from the bad paths.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-a-combinatorics-10",
      title: "Stack permutations",
      solution: String.raw`__Commands as a balanced word.__ The cows on the $y$ axis form a stack: PUSH puts a cow on the bottom position, POP takes the cow from the bottom position. A command sequence that moves all $n=2009$ cows has $n$ PUSH and $n$ POP commands, and it can be carried out exactly when no POP finds the axis empty, that is, when every beginning has at least as many PUSH as POP. Writing PUSH as an opening parenthesis and POP as a closing one, the valid sequences are the balanced strings of $n$ pairs: there are $C_n$ of them.

__Different sequences give different outputs.__ Suppose two valid sequences first differ at some command: one says PUSH, the other POP. Up to that point the cows moved identically, and the stack is not empty, since the second sequence pops from it. In the first sequence the cow at the bottom of the stack, call it $c$, is not output next: a cow pushed later is output before $c$. In the second, $c$ is output next. So the outputs differ. Hence the outputs correspond one to one with the valid sequences.

__Count.__ By {{ref:thm-catalan}}, there are
$$C_{2009}=\frac1{2010}\binom{4018}{2009}$$
possible output permutations.`
    },
    "p-score": {
      kind: "practice",
      problem: String.raw`A soccer game ends $7$ to $7$. In how many orders could the $14$ goals have been scored if the home team was never behind?`,
      answer: "429", prompt: "Enter the number of orders.",
      solution: String.raw`A home goal is $R$ and an away goal is $U$; "never behind" is "never above $y=x$". So the orders are the Dyck paths of semilength $7$: $C_7=\frac18\binom{14}7=\frac{3{,}432}8=429$.`
    },
    "p-own-lead": {
      kind: "practice",
      title: "A largest lead of exactly two",
      answer: "275",
      problem: String.raw`A soccer game ends $6$ to $6$. In how many orders could the $12$ goals have been scored if the largest lead of the home team during the game was exactly $2$ goals?`,
      solution: String.raw`"Exactly $2$" is "at most $2$" without "at most $1$". Both are counted by {{ref:cor-shift}}, with home goals as steps up.

- The lead is never more than $2$: $\binom{12}6-\binom{12}3=924-220=704$.
- The lead is never more than $1$: $\binom{12}6-\binom{12}4=924-495=429$.

The difference is $704-429=275$.`
    },
    "p-shift": {
      kind: "practice",
      problem: String.raw`How many lattice paths from $(0,0)$ to $(7,7)$ never go above the line $y=x+1$?`,
      answer: "1430", prompt: "Enter the number of paths.",
      solution: String.raw`By {{ref:cor-shift}} with $s=1$: a bad path touches $y=x+2$, the start reflects to $(-2,2)$, and the bad paths have $9$ steps $R$ and $5$ steps $U$ ({{ref:fig:p-shift}}). So $\binom{14}7-\binom{14}5=3{,}432-2{,}002=1{,}430$. (This is $C_8$: adding a step $R$ at the start and a step $U$ at the end turns these paths into the Dyck paths of semilength $8$.)

{{fig:p-shift}}`
    },
    "c-pos": {
      kind: "checkpoint",
      q: String.raw`A coin is flipped $7$ times. In how many of the $2^7$ sequences are there strictly more heads than tails after every flip?`,
      answer: "20",
      solution: String.raw`The first flip is a head; after it, the remaining $6$ flips must never put tails ahead of heads counted from that point. By part (c) of {{ref:thm-ballot}} with $m=3$ there are $\binom63=20$.`
    },
    "ex-chmmc10": {
      kind: "example", slug: "2010-chmmc-fall-individual-15",
      title: "A probability by the ballot theorem",
      solution: String.raw`__The event.__ Draw out all the balls in a random order; Weiqing wins exactly when blue is ahead of red at some point of the full order, since stopping early does not change whether that happens. All $\binom{3967}{1957}$ orders of the colors are equally likely.

__The complement.__ Red is never behind blue: by part (a) of {{ref:thm-ballot}} with $a=2010$ and $b=1957$, the orders number $\frac{2010-1957+1}{2011}\binom{3967}{1957}$. So the probability that she never wins is $\frac{54}{2011}$, and the probability that she wins is
$$1-\frac{54}{2011}=\frac{1957}{2011}.$$`
    },
    "ex-pumac21": {
      kind: "example", slug: "2021-pumac-division-a-combinatorics-3",
      title: "A first passage below a level",
      solution: String.raw`__A walk.__ The peaks are $12\cdot3^{h}$ feet with $h$ an integer, starting at $h=0$, and each bounce changes $h$ by $+1$ (probability $\frac15$) or $-1$ (probability $\frac45$). Nelson can catch the ball when the peak is at most $4$ feet, that is $h\le-1$. He catches it after exactly $13$ bounces when $h\ge0$ after each of the first $12$ bounces and $h=-1$ after the $13$th.

__Count the walks.__ Then $h=0$ after $12$ bounces, and the first $12$ steps form a mountain range of semilength $6$ that never goes below $0$: $C_6=132$ of them. Each has $6$ steps up and $7$ down in all.

__The probability__ is
$$132\cdot\Bigl(\frac15\Bigr)^{6}\Bigl(\frac45\Bigr)^{7}=\frac{132\cdot2^{14}}{5^{13}}=2^{16}\cdot3\cdot11\cdot5^{-13},$$
so $|a|+|b|+|c|+|d|+|e|=16+1+13+0+1=31$.`
    },
    "p-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-13",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Tails is never behind heads over $6$ flips, with any final result. By part (c) of {{ref:thm-ballot}} with $m=3$, $\binom63=20$ of the $64$ sequences qualify: $\frac{20}{64}=\frac5{16}$, (A).`
    },
    "p-behind2": {
      kind: "practice",
      answer: "1209",
      problem: String.raw`In an election $A$ receives $8$ votes and $B$ receives $5$, counted one at a time. In how many orders of the votes is $A$ never more than $2$ votes behind?`,
      solution: String.raw`Draw a vote for $A$ as a step $R$ and a vote for $B$ as a step $U$. The path runs from $(0,0)$ to $(8,5)$, and there are $\binom{13}5=1{,}287$ paths in all.

An order is bad when $A$ is at some moment $3$ votes behind, that is, when the path touches the line $y=x+3$. This is the third row of the table, with $s=2$. Reflecting the part of a bad path up to its first point on the line moves the start to $(-3,3)$. The bad paths correspond to the paths from $(-3,3)$ to $(8,5)$, which has $11$ steps $R$ and $2$ steps $U$: there are $\binom{13}2=78$.

So $1{,}287-78=\boxed{1{,}209}$ orders are good.`
    },
    "p-ballot": {
      kind: "practice",
      problem: String.raw`A team wins a best-of-ten series of games $6$ to $4$ (all ten games are played). In how many orders could the results have come if the winning team was strictly ahead after every game?`,
      answer: "42", prompt: "Enter the number of orders.",
      solution: String.raw`By part (b) of {{ref:thm-ballot}} with $a=6$, $b=4$: $\binom94-\binom93=126-84=42$, which is $\frac{6-4}{10}\binom{10}{6}=\frac{210}{5}$.`
    },
    "c-rooms": {
      kind: "checkpoint",
      q: String.raw`Three students are split into two nonempty groups that have no names. In how many ways can this be done? (With two named rooms, each nonempty, there would be $2^3-2=6$ ways.)`,
      answer: "3",
      solution: String.raw`A split is decided by which student is alone: $\{a\},\{b,c\}$; $\{b\},\{a,c\}$; $\{c\},\{a,b\}$. That is $3$. Each split gives two room assignments, according to which group goes into which room: $3\cdot2=6$.`
    },
    "c-s42": {
      kind: "checkpoint",
      q: String.raw`Compute $S(4,2)$ from the recurrence, and check it by counting directly.`,
      answer: "7",
      solution: String.raw`$S(4,2)=2S(3,2)+S(3,1)=2\cdot3+1=7$. Directly: a block of one element ($4$ ways) or two blocks of two (the partner of element $1$, $3$ ways). Also $2!\,S(4,2)=14=2^4-2$, the onto functions to two values.`
    },
    "ex-lehigh12": {
      kind: "example", slug: "2012-lehigh-math-contest-36",
      title: "Orders with ties",
      solution: String.raw`__The objects.__ A finishing order with ties sorts the five people into groups that tie, and orders the groups. If there are $k$ groups, that is a partition of the five people into $k$ blocks, then an order of the blocks: $k!\,S(5,k)$ ways. Equivalently, it is an onto function from the people to the places $1,\dots,k$.

__Count__ from the row $n=5$ of the table, $1,15,25,10,1$:
$$\begin{aligned}&1\cdot1+2\cdot15+6\cdot25+24\cdot10+120\cdot1\\&\quad=1+30+150+240+120=541.\end{aligned}$$
(The check with three people: $1\cdot1+2\cdot3+6\cdot1=13$.)`
    },
    "p-amc820": {
      kind: "practice", slug: "2020-amc-8-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Onto functions from $5$ awards to $3$ students: $3!\,S(5,3)=6\cdot25=150$, (B). By inclusion–exclusion, $3^5-3\cdot2^5+3=243-96+3=150$.`
    },
    "p-aime00": {
      kind: "practice", slug: "2000-aime-ii-5",
      answer: "376", prompt: "Enter the three digits.",
      solution: String.raw`Choose the five rings and their order reading finger by finger, $8\cdot7\cdot6\cdot5\cdot4=6720$ ways, and then how many of them go on each finger, in order: $f_1+f_2+f_3+f_4=5$ with $f_i\ge0$, $\binom83=56$ ways. Each arrangement arises once. So $n=6720\cdot56=376320$, and the leftmost three nonzero digits are $376$.`
    },
    "p-amc13": {
      kind: "practice", slug: "2013-amc-12a-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Case on the parents. Same store: $4$ ways, and each child goes to one of the other $3$ stores: $4\cdot27=108$. Different stores: $4\cdot3=12$ ways, and each child goes to one of the other $2$: $12\cdot8=96$. Total $204$, (D).`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-10a-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$510510=2\cdot3\cdot5\cdot7\cdot11\cdot13\cdot17$, a product of seven different primes. A box is an unordered triple of side lengths at least $2$ with this product, that is, a partition of the seven primes into three nonempty blocks (each side is the product of its block). There are $S(7,3)=301$, (C).`
    },
    "r-bmt18": {
      kind: "practice", slug: "2018-bmt-discrete-math-2",
      answer: "1190", prompt: "Enter the number of distributions.",
      solution: String.raw`A distribution is the list $(n_1,\dots,n_5)$ of how many students take each subject. The $12$ choices give $n_1+\dots+n_5=12$, and no subject can be taken by more than the $6$ students, so $n_i\le6$. Every such list occurs: write the subjects in a row, $n_1$ copies of subject $1$, then $n_2$ of subject $2$, and so on, and give student $j$ the subjects in places $j$ and $j+6$; these differ, because a run of equal subjects has length at most $6$. By {{ref:thm-cap}}, $\binom{16}4-5\binom94=1{,}820-630=1{,}190$; two broken caps would need $14>12$.`
    },
    "r-lehigh20": {
      kind: "practice", slug: "2020-lehigh-math-contest-33",
      answer: "100024", prompt: "Enter the integer.",
      solution: String.raw`__Count by length.__ The positive integers below $10^d$ with digit sum $7$ are the strings of $d$ digits adding to $7$. No digit can exceed $7$, so no cap is broken, and there are $\binom{7+d-1}{d-1}=\binom{d+6}{7}$ of them: $\binom97=36$ for $d=3$, $\binom{10}7=120$ for $d=4$ and $\binom{11}7=330$ for $d=5$.

__Find $n$.__ There are $36$ below $1000$, and $1000,\dots,1005$ have digit sums $1$ to $6$, so $a_{37}=1006$ and $n=37$, $9n=333$.

__Find $a_{333}$.__ There are $330$ with at most five digits, so $a_{333}$ is the third six-digit one. In increasing order these begin $100006$, $100015$, $100024$. The answer is $100024$.`
    },
    "r-lehigh12": {
      kind: "practice", slug: "2012-lehigh-math-contest-38",
      answer: "22", prompt: "Enter the number of digits.",
      solution: String.raw`The positive integers below $10^d$ with digit sum $3$ are the strings of $d$ digits adding to $3$: $\binom{3+d-1}{d-1}=\binom{d+2}{3}$ of them (no cap can be broken). Check: $d=2$ gives $4$, namely $3,12,21,30$. Since $\binom{23}3=1771<2012\le2024=\binom{24}3$, the number $a_{2012}$ is below $10^{22}$ but not below $10^{21}$: it has $22$ digits.`
    },
    "r-smt11": {
      kind: "practice", slug: "2011-smt-advanced-4",
      answer: "1006^2", prompt: "Enter the value.",
      solution: String.raw`By {{ref:thm-multi}}, $T_n=\binom{n+2}{2}$. Pair each even term with the odd term before it: $T_{2j}-T_{2j-1}=\binom{2j+2}2-\binom{2j+1}2=2j+1$. So the sum is
$$T_0+\sum_{j=1}^{1005}(2j+1)=\sum_{j=0}^{1005}(2j+1)=1{,}006^2.$$`
    },
    "r-aime08": {
      kind: "practice", slug: "2008-aime-i-9",
      answer: "190", prompt: "Enter $m$.",
      solution: String.raw`Each of the $10$ crates stands $3$, $4$ or $6$ feet tall, each with probability $\frac13$. With $a,b,c$ crates of heights $3,4,6$: $a+b+c=10$ and $3a+4b+6c=41$, so $b+3c=11$, giving $(a,b,c)=(1,8,1)$, $(3,5,2)$, $(5,2,3)$. The height sequences number
$$\begin{aligned}&\frac{10!}{1!\,8!\,1!}+\frac{10!}{3!\,5!\,2!}+\frac{10!}{5!\,2!\,3!}\\&\quad=90+2{,}520+2{,}520=5{,}130,\end{aligned}$$
and $\frac{5{,}130}{3^{10}}=\frac{190}{2{,}187}$. So $m=190$.`
    },
    "r-amc13": {
      kind: "practice", slug: "2013-amc-10a-24",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Number each school's players $0,1,2$. A round pairs every Central player with a different Northern player: it is one of the $6$ permutations of $\{0,1,2\}$. The three rotations $i\mapsto i+r$ (mod $3$) together use each of the $9$ pairs once, and so do the three reflections $i\mapsto r-i$. Each pair $(i,j)$ is in exactly one rotation ($r=j-i$) and one reflection ($r=i+j$), and every rotation and reflection share exactly one pair. If rotation $\rho$ is used $x_\rho$ times and reflection $\sigma$ is used $y_\sigma$ times, their common pair is played $x_\rho+y_\sigma=2$ times. So all $x_\rho$ are equal, say $x$, and all $y_\sigma=2-x$. The multisets of rounds are: each rotation twice ($x=2$), each reflection twice ($x=0$), or every permutation once ($x=1$). Their orders number $\frac{6!}{2!\,2!\,2!}=90$, $90$ and $6!=720$: $900$ in all, (E).`
    },
    "r-cmimc16": {
      kind: "practice", slug: "2016-cmimc-combinatorics-1",
      answer: "16", prompt: "Enter the number of ways.",
      solution: String.raw`The letters are $C,F,U,N$ once each and $O,L,R,T,A$ twice each. A doubled letter must put one block in each bag, which is one way. Each single letter goes to either bag: $2^4=16$.`
    },
    "r-pumac18": {
      kind: "practice", slug: "2018-pumac-division-a-combinatorics-2",
      answer: "486", prompt: "Enter the number of orders.",
      solution: String.raw`The lead $A-B$ is a walk of $\pm1$ steps that stays in $\{-2,\dots,2\}$ and returns to $0$ after $12$ votes: a walk in a strip ({{ref:fig:strip}}), counted by its position (C2.6.5). Look at every second vote, when the lead is $-2$, $0$ or $2$. In two votes, $0$ goes to $\pm2$ in one way each and back to $0$ in two ways; $\pm2$ goes to itself in one way and to $0$ in one way. By symmetry write $(p,q,p)$ for the counts at $(-2,0,2)$; then $(p,q)\mapsto(p+q,\ 2p+2q)$, from $(0,1)$. So $q$ goes $1,2,6,18,54,162,486$, and after $12$ votes there are $486$ orders.

{{fig:strip}}`
    },
    "r-dice": {
      kind: "practice",
      problem: String.raw`Four standard dice are rolled. In how many of the $6^4$ outcomes is the sum $15$?`,
      answer: "140", prompt: "Enter the number of outcomes.",
      solution: String.raw`With $y_i=x_i-1\in\{0,\dots,5\}$, the $y_i$ add to $11$. By {{ref:thm-cap}}: $\binom{14}3-4\binom83=364-224=140$; two broken caps would need $12>11$.`
    },
    "r-amc823": {
      kind: "practice", slug: "2023-amc-8-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The total is $45$, so each group sums to $15$. The group containing $9$ needs two more numbers adding to $6$: $\{1,5\}$ or $\{2,4\}$. With $\{9,1,5\}$, the group with $8$ needs $7$ from $2,3,4,6,7$: only $\{3,4\}$, leaving $\{2,6,7\}$. With $\{9,2,4\}$, the group with $8$ needs $7$ from $1,3,5,6,7$: only $\{1,6\}$, leaving $\{3,5,7\}$. Two ways, (C).`
    },
    "r-s2": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $S(n,2)=2^{n-1}-1$ for $n\ge1$, in two ways: directly, and from the recurrence of {{ref:thm-stirling}}.`,
      solution: String.raw`__Directly.__ In a partition of $\{1,\dots,n\}$ into two blocks, the block that does not contain $1$ is a nonempty subset of $\{2,\dots,n\}$, and it determines the partition. Conversely, every nonempty subset of $\{2,\dots,n\}$ is such a block. There are $2^{n-1}-1$ of them.

__By the recurrence.__ $S(1,2)=0=2^0-1$. For $n\ge2$, $S(n,2)=2S(n-1,2)+S(n-1,1)=2S(n-1,2)+1$, and if $S(n-1,2)=2^{n-2}-1$ then $S(n,2)=2^{n-1}-2+1=2^{n-1}-1$. $\square$`
    },
    "r-ends": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for $n\ge1$ the lattice paths from $(0,0)$ to $(n,n)$ that meet the diagonal $y=x$ only at their two ends number $2C_{n-1}$. Check the count for $n=2$.`,
      solution: String.raw`Such a path is either below the diagonal between its ends or above it, since crossing from one side to the other would need a point on the diagonal; by the reflection in $y=x$ the two kinds are equally many ({{ref:fig:r-ends}}). A path below the diagonal between its ends starts with $R$ and ends with $U$, and between them runs from $(1,0)$ to $(n,n-1)$ never above $y=x-1$: a Dyck path of semilength $n-1$, shifted. Conversely every such Dyck path, with $R$ before and $U$ after, gives one. So there are $2C_{n-1}$. For $n=2$ these are $RRUU$ and $UURR$, and $2C_1=2$. $\square$

{{fig:r-ends}}`
    },
    "ch-hmmt26": {
      kind: "practice", slug: "2026-hmmt-february-combinatorics-5",
      hints: [String.raw`Where do the divisors $2^a5^b$ sit on a $10\times10$ board, and what shape is $T$ there? What does the first condition say about its boundary?`],
      answer: "252", prompt: "Enter the number of subsets.",
      solution: String.raw`__A staircase.__ Put the divisor $2^a5^b$ ($0\le a,b\le9$) at the cell $(a,b)$ of a $10\times10$ board. The second condition says that with a cell, $T$ contains every cell below it and to its left, so $T$ is a staircase as in {{ref:ex-aime92}}, and its boundary is a lattice path of $10$ steps right and $10$ steps down from the top-left corner of the board to the bottom-right corner.

__The symmetry.__ The divisor $10^9/s$ is at the cell $(9-a,9-b)$, the image of $(a,b)$ under the half-turn of the board about its center. The first condition says that the half-turn sends $T$ onto the complement of $T$. The complement of a staircase is the region above its boundary path, and the half-turn sends the staircase of one path to the region above the rotated path; so the condition says that the boundary path is unchanged by the half-turn. A path of $20$ steps is unchanged by the half-turn exactly when its step $21-i$ equals its step $i$ for every $i$ (the half-turn reverses both the order of the steps and their directions, which leaves each step's letter the same). Such a path is determined by its first $10$ steps, and its $10$ right steps are split equally between the two halves, so the first $10$ steps are any word with $5$ of each.

__Count.__ $\binom{10}5=252$.`
    },
    "ch-aime22": {
      kind: "practice", slug: "2022-aime-i-9",
      hints: [String.raw`What does an even number of blocks between two positions say about the positions themselves?`],
      answer: "247", prompt: "Enter $m+n$.",
      solution: String.raw`An even number of blocks between the two blocks of a color means their positions differ by an odd number: one position is odd and the other even. So an arrangement is even exactly when each color appears once among the six odd positions and once among the six even ones: $6!$ ways to fill the odd positions and $6!$ for the even ones. All arrangements number $\frac{12!}{2^6}$ by {{ref:thm-multi}}. The probability is
$$\frac{6!\cdot6!\cdot2^6}{12!}=\frac{16}{231},$$
so $m+n=247$.`
    },
    "ch-aime09": {
      kind: "practice", slug: "2009-aime-i-9",
      hints: [String.raw`Once the seven digits are in order, what is left to choose?`],
      answer: "420", prompt: "Enter the number of guesses.",
      solution: String.raw`A guess is a string of the seven digits, $\binom73=35$ orders, cut into three consecutive prices $A,B,C$ of $1$ to $4$ digits each (no price begins with $0$, since there are no zeros). The lengths satisfy $\ell_1+\ell_2+\ell_3=7$ with $1\le\ell_i\le4$; with $m_i=\ell_i-1$, $m_1+m_2+m_3=4$ with $m_i\le3$: $\binom62-3=12$ by {{ref:thm-cap}}. So there are $35\cdot12=420$ guesses.`
    },
    "ch-aime13": {
      kind: "practice", slug: "2013-aime-ii-9",
      hints: [String.raw`What does a tiling look like once its colors are forgotten?`],
      answer: "106", prompt: "Enter the remainder.",
      solution: String.raw`A tiling with $k$ tiles is a composition of $7$ into $k$ parts, $\binom6{k-1}$ ways (cuts at $k-1$ of the $6$ gaps, {{ref:fig:cuts}}), and its coloring with all three colors used is an onto function from the $k$ tiles to the colors, $3^k-3\cdot2^k+3$ ways. So
$$\begin{aligned}N&=\sum_{k=3}^{7}\binom6{k-1}(3^k-3\cdot2^k+3)\\&=15\cdot6+20\cdot36+15\cdot150\\&\qquad+6\cdot540+1\cdot1806=8106,\end{aligned}$$
and the remainder is $106$.

{{fig:cuts}}`
    },
    "ch-hmmt08": {
      kind: "practice", slug: "2008-hmmt-february-combinatorics-10",
      hints: [String.raw`With $0\le a_k\le k$, what single number do $a_k$ and $b_k$ describe together?`],
      answer: "1540", prompt: "Enter the number of 8-tuples.",
      solution: String.raw`__Combine each pair.__ Let $c_k=a_k+(k+1)b_k$. Division with remainder by $k+1$ shows that every integer $c_k\ge0$ arises from exactly one pair with $0\le a_k\le k$ and $b_k\ge0$. And the equation becomes
$$\begin{aligned}&c_1+c_2+c_3+c_4\\&\quad=a_1+a_2+a_3+a_4\\&\qquad+2b_1+3b_2+4b_3+5b_4\\&\quad=19.\end{aligned}$$

__Count.__ The $8$-tuples correspond one to one with the solutions of $c_1+c_2+c_3+c_4=19$ in nonnegative integers: $\binom{22}3=1{,}540$.

The caps $a_k\le k$ looked like a job for {{ref:thm-cap}}; the bijection removes them, because each cap is exactly the range of a remainder.`
    },
    "ch-aime14": {
      kind: "practice", slug: "2014-aime-i-12",
      hints: [String.raw`Given the range $R$ of $f$, how many functions have exactly this range, and how many functions $g$ avoid it?`],
      answer: "453", prompt: "Enter $m$.",
      solution: String.raw`For a set $R$ of $r$ values, the functions $f$ with range exactly $R$ are the onto functions to $R$: $r!\,S(4,r)$, that is $1,14,36,24$ for $r=1,2,3,4$. The functions $g$ whose range misses $R$ map into the other $4-r$ values: $(4-r)^4$. Summing over $R$,
$$\begin{aligned}&4\cdot1\cdot3^4+6\cdot14\cdot2^4+4\cdot36\cdot1^4+1\cdot24\cdot0\\&\quad=324+1{,}344+144=1{,}812.\end{aligned}$$
The probability is $\frac{1{,}812}{4^8}=\frac{453}{16{,}384}$, so $m=453$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc823", "r-cmimc16", "r-dice", "r-bmt18", "r-lehigh20", "r-lehigh12", "r-smt11", "r-pumac18", "r-aime08", "r-amc13", "r-s2", "r-ends"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt26", "ch-aime22", "ch-aime09", "ch-aime13", "ch-hmmt08", "ch-aime14"] },
  marks: { hard: ["r-ends", "ch-hmmt26", "ch-hmmt08", "ch-aime14"] }
};
