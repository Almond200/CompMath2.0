// Combinatorics & Probability III · curriculum/packets/C3.3.md and tools/curriculum/verify/c3_03.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.3"] = {
  title: "Bijections, Double Counting and Combinatorial Identities",
  opening: {
    body: String.raw`Bijections (C2.3.1), marked objects (C2.3.5) and the first reflection arguments (C2.7.2, C2.7.6) showed that a count can often be found by matching one set of objects with another. This chapter makes the matching itself the object of study. A matching that reverses a sign cancels terms; a matching that is defined only on some of the objects leaves survivors; and the hard part is to prove that the matching really is reversible.

{{item:e-open}}

{{fig:open}}

{{item:c-open}}

The subtraction in {{ref:e-open}} works because a pair of paths that meet can be switched at the first point they share, and switching twice returns the original pair. Section 1 turns this into a method: build a reversible switch that changes a sign, choose the first place where it applies, and count what is left. Section 2 counts incidences in two ways, Section 3 proves binomial identities by the same switching, Section 4 proves the cycle lemma and the ballot counts, and Section 5 returns to pairs of paths.

### What you need

- Bijections (C2.3.1), double counting and binomial identities (C2.3.3), and marked objects (C2.3.5).
- Lattice paths and the reflection principle (C2.7.2); Catalan numbers and the ballot problem (C2.7.3, C2.7.6).
- Determinants of $2\times2$ matrices (A2.21.2), for Section C3.3.5.
- Binomial coefficients modulo a prime (N2.5.6), in one Challenge problem.`
  },
  sections: {
    "C3.3.1": {
      body: String.raw`### Sign-reversing involutions

A __signed set__ is a finite set $X$ together with a sign $\varepsilon(x)\in\{+1,-1\}$ for each $x\in X$. Many alternating sums are signed sums $\sum_{x\in X}\varepsilon(x)$ in disguise: $\sum_k(-1)^k\binom nk$ is the signed sum over the subsets of $\{1,\dots,n\}$, with sign $(-1)^{|S|}$.

:::theorem involution | Sign-reversing involutions
Let $X$ be a signed set and $\iota:X\to X$ a map with $\iota(\iota(x))=x$ for every $x$, such that $\varepsilon(\iota(x))=-\varepsilon(x)$ whenever $\iota(x)\ne x$. Let $F$ be the set of $x$ with $\iota(x)=x$. Then
$$\sum_{x\in X}\varepsilon(x)=\sum_{x\in F}\varepsilon(x).$$
:::

__Proof.__ Because $\iota$ undoes itself, the elements outside $F$ fall into pairs $\{x,\iota(x)\}$ of two different elements, and every such element lies in exactly one pair. The two signs in a pair are opposite, so each pair contributes $0$. $\square$

The work is always in building $\iota$. The usual recipe is to __toggle the first available defect__:
1. Fix an order on the places where a change can be made (the elements $1,2,\dots,n$, or the positions of a word).
2. For each object, find the first place where a sign-changing move is allowed. Objects with no such place are the fixed points.
3. Make the move, and then prove that the first allowed place of the new object is the same place. This is the step that makes $\iota$ undo itself, and it is the step most often forgotten.

{{item:e-partial}}

{{item:e-noadj}}

{{fig:noadj}}

{{item:c-first}}

{{item:c-noadj}}

### Bijections checked in both directions

A bijection between two sets proves that they have the same size, but only once both directions are checked: the map sends every object of the first set into the second, and every object of the second set comes from exactly one object of the first. The cleanest way is to write down the inverse map and check that each map lands in the right set.

{{item:e-aime83}}

{{item:e-cmimc}}

### Practice

{{item:p-umd}}

{{item:p-aime95}}

{{item:p-aime10}}`
    },
    "C3.3.2": {
      body: String.raw`### Counting incidences two ways

An __incidence structure__ is a finite set of points, a finite list of blocks, and the relation "point $p$ lies in block $b$". Write $d(p)$ for the number of blocks containing $p$ and $\lambda(p,q)$ for the number of blocks containing both $p$ and $q$. Counting the same pairs from the two sides gives two identities.

:::theorem incidence | Two counts of incidences
1. $\sum_pd(p)=\sum_b|b|$.
2. $\sum_b|b|^2=\sum_pd(p)+\sum_{p\ne q}\lambda(p,q)$, the last sum over ordered pairs of different points. Equivalently $\sum_b|b|(|b|-1)=\sum_{p\ne q}\lambda(p,q)$.
3. If a block is chosen uniformly at random and $X$ is its size, then $E[X(X-1)]$ is the number of triples (block, ordered pair of different points in it) divided by the number of blocks.
:::

__Proof.__ 1. Both sides count pairs ($p$, $b$) with $p\in b$.

2. The left side counts triples ($b$, $p$, $q$) with $p,q\in b$, the two marks allowed to coincide. The triples with $p=q$ number $\sum_b|b|=\sum_pd(p)$ by part 1; for fixed $p\ne q$ the triples number $\lambda(p,q)$.

3. $E[X(X-1)]$ is the average over blocks of $|b|(|b|-1)$, the number of ordered pairs of different points of $b$. $\square$

The mean $E[X]$ counts one mark; the second factorial moment $E[X(X-1)]$ counts two different marks. Together they give $E[X^2]$ and the variance, without the distribution of $X$.

{{item:e-squares}}

{{item:c-pairs}}

{{item:e-hmmt07}}

{{fig:dividers}}

### Balancing

When the blocks are known only through their sizes, the second identity still gives a bound. The number of pairs inside blocks is smallest when the sizes are as equal as possible.

:::theorem balance | Balancing
Let $d_1,\dots,d_m$ be nonnegative integers with $d_1+\cdots+d_m=D$, and write $D=qm+r$ with $0\le r<m$. Then
$$\sum_i\binom{d_i}2\ge(m-r)\binom q2+r\binom{q+1}2,$$
with equality exactly when every $d_i$ is $q$ or $q+1$.
:::

__Proof.__ If $d_i\ge d_j+2$, replace $d_i,d_j$ by $d_i-1,d_j+1$. The sum changes by $\binom{d_i-1}2+\binom{d_j+1}2-\binom{d_i}2-\binom{d_j}2=d_j-(d_i-1)\le-1$. Each such move lowers a nonnegative integer quantity, so the moves stop, and they stop exactly when all the $d_i$ differ by at most one, that is, when $r$ of them are $q+1$ and the rest are $q$. $\square$

A balancing bound is finished only when the equality pattern is shown to occur. If it cannot occur, the bound is still true but it is not the answer.

{{item:e-agree}}

{{item:c-balance}}

### Practice

{{item:p-moment}}

{{item:p-hmmt15}}

{{item:p-hmmt20}}`
    },
    "C3.3.3": {
      body: String.raw`### A signed convolution

Vandermonde's identity $\sum_k\binom nk\binom n{m-k}=\binom{2n}m$ counts pairs ($A$, $B$) of subsets of $\{1,\dots,n\}$ with $|A|+|B|=m$ (C2.3.3): choose $A$ from one copy of the set and $B$ from another. Put the sign $(-1)^{|A|}$ on each pair. Then the switch of Section 1 applies.

:::theorem signed | The signed convolution
For $n\ge0$ and $m\ge0$,
$$\begin{aligned}&\sum_k(-1)^k\binom nk\binom n{m-k}\\&\quad=\begin{cases}(-1)^{m/2}\binom n{m/2}&m\text{ even},\\0&m\text{ odd}.\end{cases}\end{aligned}$$
In particular $\sum_k(-1)^k\binom nk^2=(-1)^{n/2}\binom n{n/2}$ for even $n$ and $0$ for odd $n$.
:::

__Proof.__ The left side is $\sum(-1)^{|A|}$ over pairs ($A$, $B$) of subsets of $\{1,\dots,n\}$ with $|A|+|B|=m$. Call an index $i$ __singly selected__ if it lies in exactly one of $A$ and $B$. If there is one, take the least, and move it to the other set. The total $|A|+|B|$ is unchanged and $|A|$ changes by one, so the sign flips. The other indices keep their membership, so $i$ is still the least singly selected index, and moving it again restores ($A$, $B$). By {{ref:involution}} only the pairs with no singly selected index survive, that is, the pairs with $A=B$. Then $|A|=|B|=m/2$, which is impossible for odd $m$; for even $m$ there are $\binom n{m/2}$ survivors, each with sign $(-1)^{m/2}$. The second statement is the case $m=n$, since $\binom n{n-k}=\binom nk$. $\square$

The same identity follows from polynomials: the left side is the coefficient of $x^m$ in $(1-x)^n(1+x)^n=(1-x^2)^n$, which has only even powers. The involution explains the odd zero: there is nothing left to count. The polynomial proof is shorter; the involution says which objects survive, and that is what a counting problem asks for.

{{item:e-signed}}

{{item:c-odd}}

### Multinomial versions and weights

The same switch works on words. A word of length $n$ in the letters $x$, $y$, $z$ with $a$ letters $x$, $b$ letters $y$ and $c$ letters $z$ is one of $\frac{n!}{a!\,b!\,c!}$ such words, and signing words changes the multinomial theorem into a cancellation.

{{item:c-multi}}

A sign makes terms cancel; to count only some of the objects, combine the unsigned count with the signed one. If a sign is $(-1)^{|A|}$, then (unsigned count $+$ signed count)$/2$ counts the objects with $|A|$ even. A weight that is not a sign, such as $|A|$ itself, does not cancel; it is a mark (C2.3.5), and it is counted by choosing the marked element first.

{{item:e-even}}

### Practice

{{item:p-aime00}}

{{item:p-aime22}}

{{item:p-weight}}

{{item:p-aime03}}`
    },
    "C3.3.4": {
      body: String.raw`### The cycle lemma

Section C2.7.6 counted lattice paths that stay above a line by reflecting the part before the first bad step. A second argument counts the cyclic shifts of a sequence that keep every partial sum positive, and it works for steps that are not all $\pm1$.

:::theorem cycle | The cycle lemma | the cycle lemma
Let $x_1,\dots,x_n$ be integers, each at most $1$, with $x_1+\cdots+x_n=k\ge1$. For $0\le i<n$, the cyclic shift starting after position $i$ is $(x_{i+1},\dots,x_n,x_1,\dots,x_i)$. Exactly $k$ of these $n$ shifts have all $n$ partial sums positive.
:::

__Proof.__ Extend the sequence periodically, $x_{t+n}=x_t$, and let $S_0=0$, $S_t=x_1+\cdots+x_t$. Then $S_{t+n}=S_t+k$, so $S_t\to\infty$, and $S_t$ has a least value $m$ over $t\ge0$. The shift starting after $i$ has partial sums $S_j-S_i$ for $j=i+1,\dots,i+n$; it is good when $S_j>S_i$ for these $j$, and then also for all $j>i$, because $S_{j+n}=S_j+k$. So $i$ is good exactly when $S_i$ is a __last visit__: no later partial sum is as low.

Every step rises by at most $1$, so the walk cannot skip a level on the way up: from the level $m$ it visits every level $m,m+1,m+2,\dots$. Each level $L\ge m$ therefore has a last visit $\tau_L$, and the last visits are exactly the good times. The last visits increase with $L$, and $\tau_{L+k}=\tau_L+n$ by periodicity. So exactly $k$ of them lie in any $n$ consecutive times, in particular in $0,1,\dots,n-1$. $\square$

{{item:e-cycle}}

{{fig:levels}}

### Ballot counts

Counting good starting positions over all sequences, with multiplicity, turns the cycle lemma into a formula.

:::corollary ballot | Ballot counts
Consider sequences of $a$ steps $+1$ and $b$ steps $-1$.
1. If $a>b$, the number with every partial sum positive is $\frac{a-b}{a+b}\binom{a+b}a$.
2. If $a\ge b$, the number with every partial sum at least $0$ is $\frac{a-b+1}{a+1}\binom{a+b}a$. For $a=b$ this is the Catalan number $\frac1{a+1}\binom{2a}a$.
3. More generally, if each step is at most $1$ and there are $N$ arrangements of a given multiset of steps of total $k\ge1$ and length $n$, the number of arrangements with every partial sum positive is $\frac knN$.
:::

__Proof.__ 3. Count pairs (arrangement $w$, good starting position $i$ of $w$). By {{ref:cycle}} there are $kN$. Shifting $w$ at $i$ gives a good arrangement $u$, and each good $u$ arises from exactly $n$ pairs: for each $i$, from the one $w$ whose shift at $i$ is $u$. So there are $kN/n$ good arrangements. The shifts are counted with their positions, not as distinct words, which is why no correction is needed when a word equals one of its own shifts.

1. Part 3 with $k=a-b$, $n=a+b$, $N=\binom{a+b}a$.

2. Put an extra $+1$ in front. The partial sums of the old sequence are all at least $0$ exactly when those of the new one are all positive, so by part 1 the count is $\frac{a+1-b}{a+b+1}\binom{a+b+1}{a+1}=\frac{a-b+1}{a+1}\binom{a+b}a$. $\square$

The strict and weak conditions differ by one step in front, and confusing them is the commonest error with these counts.

{{item:e-ballot}}

{{item:c-weak}}

{{item:c-strict}}

{{item:e-tern}}

{{item:c-mult}}

### Reflection and the lowest point

The reflection principle (C2.7.2) counts the walks that reach a level. Combined with a tail sum, it gives the distribution of the lowest point.

{{item:e-hmmt23}}

### Practice

{{item:p-queue}}

{{item:p-cyc}}

{{item:p-pumac}}`
    },
    "C3.3.5": {
      body: String.raw`### Switching tails

Return to {{ref:e-open}}. The paths there run in a directed graph with no cycles: from each lattice point a step goes east or north. In such a graph write $e(a,b)$ for the number of directed paths from $a$ to $b$.

:::theorem switch | Switching tails
In a finite directed graph with no directed cycles, let $a_1,a_2$ be two starting vertices and $b_1,b_2$ two ending vertices. Let $D$ be the number of pairs (path $a_1\to b_1$, path $a_2\to b_2$) that share no vertex, and $D'$ the number of pairs (path $a_1\to b_2$, path $a_2\to b_1$) that share no vertex. Then
$$D-D'=\det\begin{pmatrix}e(a_1,b_1)&e(a_1,b_2)\\e(a_2,b_1)&e(a_2,b_2)\end{pmatrix}.$$
:::

__Proof.__ The determinant counts all straight pairs with sign $+1$ and all crossed pairs with sign $-1$ (A2.21.2 for the $2\times2$ determinant). On the pairs ($P$, $Q$) that share a vertex, let $v$ be the first vertex of $P$ that lies on $Q$, and swap the parts after $v$: $P'$ is $P$ up to $v$ followed by $Q$ after $v$, and $Q'$ is $Q$ up to $v$ followed by $P$ after $v$. A straight pair becomes a crossed pair and back, so the sign flips.

It remains to check that $v$ is still the first vertex of $P'$ on $Q'$. The vertices of $P'$ before $v$ are those of $P$ before $v$; none lies on $Q$ (by the choice of $v$), and none lies on $P$ after $v$ (a path in a graph with no directed cycles never returns to a vertex). So none lies on $Q'$, and $v$ does. Switching again at $v$ restores ($P$, $Q$), so by {{ref:involution}} only the pairs that share no vertex are left, with sign $+1$ for straight and $-1$ for crossed. $\square$

:::corollary planar | Disjoint pairs in the plane
If every path from $a_1$ to $b_2$ meets every path from $a_2$ to $b_1$, then $D'=0$ and $D$ is the determinant.
:::

For east and north steps the hypothesis is usually a matter of order. Suppose every path from $a_2$ to $b_1$ runs from one edge of the region the paths can use to the opposite edge, so that it cuts the region into two parts, with $a_1$ in one part and $b_2$ in the other. Then every path from $a_1$ to $b_2$ must meet it, and two east-north paths can meet only at a common lattice point. In {{ref:fig:open}} the single path from $A_2$ to $B_1$ runs along $y=1$, with $A_1$ below it and $B_2$ above it. When no such order holds, the corollary does not apply, and the determinant alone counts nothing useful.

{{item:c-order}}

{{item:c-stress}}

{{fig:direct}}

{{item:e-hmmt14}}

{{fig:hmmt14}}

### Changing coordinates

A second transformation changes what a step means. A step that changes two coordinates at once can sometimes be read as two independent steps, one in each new coordinate.

{{item:e-rotate}}

### Practice

{{item:p-lgv}}

{{fig:lgv33}}

{{item:p-duke24}}

{{item:p-aime14}}

{{fig:rotate}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Involutions.__ A sign-reversing involution leaves only its fixed points; it is built by toggling the first available defect, and the proof must show the defect is still first after the toggle.
- __Incidences.__ Counting (point, block) and (two marks, block) two ways gives the mean and the second factorial moment; balancing gives the least number of pairs, and the bound is the answer only when its equality pattern occurs.
- __Signed convolutions.__ Matching at the first singly selected index leaves the pairs with $A=B$; half the sum of the unsigned and signed counts is the number of even objects.
- __Cycle lemma.__ Steps at most one with total $k$ give exactly $k$ good cyclic shifts; counting shifts with their positions gives the ballot and Catalan counts, strict and weak.
- __Switching tails.__ Swapping at the first common vertex gives the $2\times2$ determinant for disjoint pairs of paths, which counts the straight pairs when the order forces crossed pairs to meet.

### Signals to look for

- An alternating sum of binomial coefficients or of signed objects: look for an involution that toggles the first defect.
- Points and blocks, or a least number of shared pairs: count the incidences two ways, then balance.
- A product of two binomial coefficients with a sign $(-1)^k$, summed over $k$: the signed convolution, matched at the first singly selected index.
- Partial sums that must stay positive, or votes counted in order: the cycle lemma and the ballot counts.
- Two paths that must not meet: switch the tails at the first common vertex and take the $2\times2$ determinant.

### Where this goes next

Chapter C3.4 counts lattice paths between two boundaries instead of one, where a single reflection is no longer enough. Chapter C3.7 asks whether counting starting positions, as in the cycle lemma, also counts the distinct rotated words, and answers with symmetry.

### Reference cards

- [[bijection-method]] Matching a set with one of known size.
- [[double-counting]] Counting one set in two ways.
- [[binomial-row-sums]] Row sums and alternating sums of binomial coefficients.
- [[ballot-problem]] Counts in which one side stays ahead.
- [[reflection-principle]] Reflecting a path at its first bad step.
- [[lgv-lemma]] Paths that do not meet, counted by a determinant.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two pairs of paths",
      answer: "3",
      problem: String.raw`A path moves one unit east or one unit north at each step. Let $A_1=(0,0)$, $A_2=(0,1)$, $B_1=(2,1)$ and $B_2=(2,2)$. How many pairs ($P$, $Q$), with $P$ a path from $A_1$ to $B_1$ and $Q$ a path from $A_2$ to $B_2$, share no point?`,
      solution: String.raw`__All pairs.__ A path from $A_1$ to $B_1$ makes $2$ east steps and $1$ north step, so there are $3$; so are the paths from $A_2$ to $B_2$. There are $9$ pairs.

__The pairs that meet.__ Suppose $P$ and $Q$ meet, and let $v$ be the first point of $P$ that lies on $Q$. Swap the parts after $v$ ({{ref:fig:open}}): $P$ up to $v$ followed by $Q$ after $v$ runs from $A_1$ to $B_2$, and $Q$ up to $v$ followed by $P$ after $v$ runs from $A_2$ to $B_1$. Swapping again at the same point gives the original pair back. Conversely every pair (path $A_1\to B_2$, path $A_2\to B_1$) meets: the second path is the single path $A_2\to B_1$ along $y=1$, and every path from $(0,0)$ to $(2,2)$ crosses that line. So the meeting pairs correspond to the $6\cdot1=6$ pairs of crossed paths.

__The answer.__ $9-6=\boxed{3}$. Directly: $P$ must avoid $A_2$, so $P$ starts east; if $P$ runs along $y=0$, $Q$ may be either path avoiding $B_1$ ($2$ pairs), and if $P$ passes through $(1,1)$, $Q$ must go north first ($1$ pair).`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Keep $A_1=(0,0)$ and $A_2=(0,1)$ from {{ref:e-open}}, but move the ends to $B_1=(3,1)$ and $B_2=(3,2)$. Compute $e(A_1,B_1)e(A_2,B_2)-e(A_1,B_2)e(A_2,B_1)$, where $e(X,Y)$ is the number of east-north paths from $X$ to $Y$.`,
      solution: String.raw`$e(A_1,B_1)=\binom41=4$, $e(A_2,B_2)=\binom41=4$, $e(A_1,B_2)=\binom52=10$ and $e(A_2,B_1)=1$, so the value is $16-10=\boxed6$ ({{ref:fig:c-open}}). By the switching argument of {{ref:e-open}} it is the number of disjoint pairs ($A_1\to B_1$, $A_2\to B_2$).

{{fig:c-open}}`
    },
    "e-partial": {
      kind: "example",
      title: "A partial alternating sum",
      answer: "(-1)^m*binomial(n-1,m)",
      problem: String.raw`For $n\ge1$ and $0\le m\le n$, evaluate $\displaystyle\sum_{k=0}^m(-1)^k\binom nk$.`,
      solution: String.raw`__The signed set.__ The sum is $\sum(-1)^{|S|}$ over the subsets $S$ of $\{1,\dots,n\}$ with $|S|\le m$.

__The toggle.__ The only place considered is the element $1$: toggle it (add it if absent, remove it if present). The sign flips. The toggle is allowed unless it would make the set too large, that is, unless $1\notin S$ and $|S|=m$. When it is allowed, it is allowed again for the new set, so applying it twice returns $S$.

__The survivors.__ The fixed points are the sets of size $m$ not containing $1$: there are $\binom{n-1}m$ of them, each with sign $(-1)^m$. By {{ref:involution}}
$$\sum_{k=0}^m(-1)^k\binom nk=\boxed{(-1)^m\binom{n-1}m}.$$
For example $1-10+45-120+210=126=\binom94$.`
    },
    "e-noadj": {
      kind: "example",
      title: "No two neighbors",
      answer: "-1",
      problem: String.raw`Compute $\sum(-1)^{|S|}$ over all subsets $S$ of $\{1,2,\dots,20\}$ (including the empty set) that contain no two consecutive integers.`,
      solution: String.raw`__The order.__ Group the elements in threes, $\{1,2,3\},\{4,5,6\},\dots$, and look only at the elements $3t+1$ and $3t+2$ ({{ref:fig:noadj}}). For a valid set $S$, let $t$ be the least $t\ge0$ with $3t+1\le20$ and $3t+2\notin S$, and toggle $3t+1$.

__The toggle is allowed.__ The neighbors of $3t+1$ are $3t+2$, which is not in $S$, and $3t$. If $t\ge1$ then $3(t-1)+2=3t-1\in S$ by the choice of $t$, so its neighbor $3t$ is not in $S$. So adding or removing $3t+1$ keeps $S$ free of neighbors.

__The defect is still first.__ The toggle changes no element of the form $3s+2$, so the least $t$ with $3t+2\notin S$ is the same for the new set, and toggling again restores $S$. The sign flips each time.

__The survivors.__ A set is fixed when $3t+2\in S$ for every $t$ with $3t+1\le20$, that is for $t=0,\dots,6$: $S\supseteq\{2,5,8,11,14,17,20\}$. These elements have the neighbors $1,3,4,6,\dots,19$, so $S$ is exactly this set, with $7$ elements. The sum is $(-1)^7=\boxed{-1}$.

In general the sum for $\{1,\dots,n\}$ is $0$ when $n\equiv1\pmod3$ (then $3t+2$ fails to exist for the last $t$), and otherwise $(-1)^{T+1}$ with $T=\lfloor(n-1)/3\rfloor$; the values repeat with period $6$: $1,0,-1,-1,0,1$ for $n=0,1,\dots,5$.`
    },
    "c-first": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In {{ref:e-noadj}}, a tempting rule is "toggle the smallest element whose toggle leaves the set free of neighbors". Take $n=3$ and apply this rule twice, starting from $S=\{2\}$. Which set do you reach?`,
      choices: [String.raw`$\{2\}$`, String.raw`$\varnothing$`, String.raw`$\{1\}$`, String.raw`$\{1,3\}$`],
      solution: String.raw`(C). From $\{2\}$, toggling $1$ gives $\{1,2\}$, which is not allowed, so the rule removes $2$ and reaches $\varnothing$. From $\varnothing$ the smallest allowed toggle is $1$, giving $\{1\}$. The rule does not undo itself, so it is not an involution: the first allowed place moved after the toggle. (A) is what an involution would give, and (B) stops after one step.`
    },
    "c-noadj": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`Compute $\sum(-1)^{|S|}$ over the subsets $S$ of $\{1,2,\dots,16\}$ that contain no two consecutive integers.`,
      solution: String.raw`With the toggle of {{ref:e-noadj}}, a fixed set must contain $3t+2$ for every $t$ with $3t+1\le16$, including $t=5$: but $3\cdot5+2=17>16$. So no set is fixed, and the sum is $\boxed0$.`
    },
    "e-aime83": {
      kind: "example",
      slug: "1983-aime-13",
      answer: "448",
      solution: String.raw`__The pairing.__ Match each subset $S$ of $\{1,\dots,6\}$ with $S\cup\{7\}$. Every nonempty subset of $\{1,\dots,7\}$ appears exactly once, either as some $S\ne\varnothing$ or as some $S\cup\{7\}$; the empty set is matched with $\{7\}$ and has alternating sum $0$.

__The sums in a pair.__ In $S\cup\{7\}$ the number $7$ comes first, so every element of $S$ moves one place and changes sign: the alternating sum of $S\cup\{7\}$ is $7$ minus that of $S$. Each pair contributes $7$.

__The total.__ There are $2^6=64$ pairs, so the sum is $64\cdot7=\boxed{448}$.`
    },
    "e-cmimc": {
      kind: "example",
      slug: "2021-cmimc-combinatorics-and-computer-science-division-1-3",
      answer: "420",
      solution: String.raw`__The zero is not at an end.__ The six nonzero digits sum to $21$, a multiple of $7$; if $0$ were first or last, the other six would form a substring of length $6$ with sum divisible by $7$.

__Removing the zero.__ Delete the $0$ to get a word $w=w_1\cdots w_6$ in the digits $1,\dots,6$, and let $P_0=0$ and $P_j=w_1+\cdots+w_j$. A substring of the original string of length $\ell$ with $2\le\ell\le6$ either avoids the zero, and is then a substring of $w$ of length $\ell\le5$, or contains it, and is then a substring of $w$ of length $\ell-1$ (between $1$ and $5$) with the same sum. Conversely every substring of $w$ of length $1$ to $5$ arises this way. So the original string is good exactly when no substring of $w$ of length $1$ to $5$ has sum divisible by $7$, that is, when $P_i\not\equiv P_j\pmod7$ for $0\le i<j\le6$ with $j-i\le5$. Since $P_6=21\equiv P_0$, this says that $P_1,\dots,P_5$ are distinct nonzero residues.

__Inserting the zero.__ Conversely, put $0$ into any of the $5$ gaps between letters of a good $w$. The only new equality of prefix sums is between two adjacent prefixes, the substring $0$ of length $1$, which is allowed. So the good strings correspond to pairs (good $w$, interior gap), and the count is $5$ times the number of good $w$.

__Counting $w$.__ Multiplying every digit by a unit $u$ modulo $7$ permutes $1,\dots,6$ and preserves the condition, so count the good $w$ with $w_1=1$ and multiply by $6$. With $w_1=1$, branch on $w_2=2,3,4,5,6$ and reject repeated prefix residues; the numbers of completions are $2,5,2,5,0$, a total of $14$. So there are $84$ good words and $5\cdot84=\boxed{420}$ strings.`
    },
    "p-umd": {
      kind: "practice",
      slug: "2017-umd-hsmc-part-i-13",
      answer: "E",
      choices: [String.raw`$2000$`, String.raw`$65536$`, String.raw`$150000$`, String.raw`$800000$`, String.raw`$1000000$`],
      solution: String.raw`Every odd number $m$ with $1\le m\le1999$ has exactly one multiple $m\cdot2^e$ in $1001,\dots,2000$: the multiples $m,2m,4m,\dots$ at least double each step, and the interval runs from just above $1000$ to $2000$. Conversely each $n$ in the interval is $p(n)\cdot2^e$ for one odd $p(n)\le1999$. So $n\mapsto p(n)$ is a bijection onto the odd numbers below $2000$, and the sum is $1+3+\cdots+1999=1000^2=1000000$, choice $\boxed{\text{E}}$.`
    },
    "p-aime95": {
      kind: "practice",
      slug: "1995-aime-6",
      answer: "589",
      solution: String.raw`__The pairing.__ Match each divisor $d$ of $n^2$ with $n^2/d$. Apart from $d=n$, exactly one of the two is less than $n$. Since $n^2=2^{62}3^{38}$ has $63\cdot39=2{,}457$ divisors, $\frac{2{,}457-1}2=1{,}228$ of them are less than $n$.

__Removing the divisors of $n$.__ Every divisor of $n$ other than $n$ is a divisor of $n^2$ less than $n$, and there are $32\cdot20-1=639$ of them. So $1{,}228-639=\boxed{589}$ divisors of $n^2$ are less than $n$ and do not divide $n$.`
    },
    "p-aime10": {
      kind: "practice",
      slug: "2010-aime-ii-8",
      answer: "772",
      hints: [String.raw`If $|\mathcal A|=k$, which element must lie in $\mathcal B$, and which must lie in $\mathcal A$?`],
      solution: String.raw`__The forced elements.__ Let $|\mathcal A|=k$, so $|\mathcal B|=12-k$ and $1\le k\le11$. Since $k\notin\mathcal A$, $k\in\mathcal B$; since $12-k\notin\mathcal B$, $12-k\in\mathcal A$. These are different elements unless $k=6$, which is impossible.

__The bijection.__ For $k\ne6$, remove the two forced elements. What is left is a free choice of $k-1$ of the other $10$ elements for $\mathcal A$, and every such choice gives a valid pair. So
$$\begin{aligned}N&=\sum_{k\ne6}\binom{10}{k-1}=2^{10}-\binom{10}5\\&=1{,}024-252=\boxed{772}.\end{aligned}$$`
    },
    "e-squares": {
      kind: "example",
      title: "Sum of squares of sizes",
      answer: "28160",
      problem: String.raw`Compute $\sum|S|^2$ over all $2^{10}$ subsets $S$ of $\{1,2,\dots,10\}$.`,
      solution: String.raw`__Two marks.__ $|S|^2$ counts ordered pairs ($p$, $q$) of elements of $S$, the two allowed to coincide. So the sum counts triples ($S$, $p$, $q$) with $p,q\in S$; the blocks of {{ref:incidence}} are the subsets.

__Coincident marks.__ For $p=q$, choose $p$ ($10$ ways) and the rest of $S$ freely ($2^9$): $10\cdot512=5{,}120$.

__Different marks.__ Choose $p\ne q$ in order ($90$ ways) and the rest of $S$ ($2^8$): $90\cdot256=23{,}040$.

The sum is $5{,}120+23{,}040=\boxed{28{,}160}$. In general $\sum_S|S|^2=n2^{n-1}+n(n-1)2^{n-2}=n(n+1)2^{n-2}$.`
    },
    "c-pairs": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In an incidence structure, which expression always equals $\sum_b|b|^2$, the sum over blocks?`,
      choices: [String.raw`$\sum_{p\ne q}\lambda(p,q)$`, String.raw`$\sum_pd(p)+\sum_{p\ne q}\lambda(p,q)$`, String.raw`$\sum_pd(p)^2$`, String.raw`the number of ordered pairs of blocks that share a point`],
      solution: String.raw`(B): $|b|^2$ counts two marks in $b$ that may coincide, and the coincident marks give $\sum_pd(p)$. (A) leaves out the coincident marks; it equals $\sum_b|b|(|b|-1)$. (C) is the same count with the roles of points and blocks exchanged: it counts a point together with two blocks through it. (D) counts pairs of blocks, not pairs of points.`
    },
    "e-hmmt07": {
      kind: "example",
      slug: "2007-hmmt-february-combinatorics-9",
      answer: "11628",
      solution: String.raw`__What $ijk$ counts.__ For a triple $(i,j,k)$ with $i+j+k=17$, line up $17$ objects in three blocks of sizes $i$, $j$ and $k$, and mark one object in each block: there are $ijk$ ways. So the sum counts pairs (triple, marking).

__The bijection.__ Line up $19$ positions and choose $5$ of them, $a_1<a_2<a_3<a_4<a_5$ ({{ref:fig:dividers}}). Use $a_2$ and $a_4$ as dividers: they split the other $17$ positions into blocks of sizes $i=a_2-1$, $j=a_4-a_2-1$ and $k=19-a_4$, each at least $1$ because $a_1$, $a_3$ and $a_5$ lie in them, and $a_1$, $a_3$, $a_5$ are the marks. Conversely a triple with its marking determines the dividers (after the first block and after the second) and the marks. So the sum is
$$\binom{19}5=\boxed{11{,}628}.$$`
    },
    "e-agree": {
      kind: "example",
      title: "Agreeing on two questions",
      answer: "2",
      problem: String.raw`Six students take a quiz with four questions, and each answer is right or wrong. A student __agrees__ on a pair of questions if the student got both right or both wrong. For each pair of questions, count the students who agree on it, and let $M$ be the largest of the six counts. What is the least possible value of $M$?`,
      solution: String.raw`__One student.__ A student with $k$ right answers agrees on $\binom k2+\binom{4-k}2$ pairs. This is $6$, $3$, $2$, $3$, $6$ for $k=0,\dots,4$, so it is at least $2$.

__The bound.__ The six students make at least $12$ agreements in all, spread over $6$ pairs of questions, so some pair has at least $2$: $M\ge2$.

__The equality pattern.__ Equality needs every student to have exactly $2$ right answers and every pair of questions to collect exactly $2$ agreements. Let the six students' right answers be the six pairs of questions. For the pair $\{i,j\}$, one student got both right (the student whose pair is $\{i,j\}$) and one got both wrong (the student whose pair is the other two questions). So $M=\boxed2$ occurs.`
    },
    "c-balance": {
      kind: "checkpoint",
      answer: "50",
      q: String.raw`Seven nonnegative integers $d_1,\dots,d_7$ have sum $30$. What is the least possible value of $\binom{d_1}2+\cdots+\binom{d_7}2$?`,
      solution: String.raw`By {{ref:balance}} with $30=4\cdot7+2$: five of the numbers are $4$ and two are $5$, giving $5\cdot6+2\cdot10=\boxed{50}$.`
    },
    "p-moment": {
      kind: "practice",
      title: "A second factorial moment",
      answer: "33",
      problem: String.raw`A subset $S$ of $\{1,2,\dots,12\}$ is chosen uniformly at random, and $X=|S|$. Compute $E[X(X-1)]$.`,
      solution: String.raw`By {{ref:incidence}}, part 3, $E[X(X-1)]$ is the number of triples ($S$, $p$, $q$) with $p\ne q$ in $S$, divided by $2^{12}$. Choose $p\ne q$ in order ($132$ ways) and the rest of $S$ ($2^{10}$): $E[X(X-1)]=\frac{132\cdot2^{10}}{2^{12}}=\boxed{33}$.`
    },
    "p-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-combinatorics-5",
      answer: "577",
      solution: String.raw`__Count block starts.__ A block of $1$'s is determined by its first digit, a $1$ that is either the leading digit or follows a $0$. So the sum counts pairs (number, position of a block start).

__By position.__ Write $0,1,\dots,255$ as $8$-digit strings with leading zeros, which add no blocks. The first position starts a block in the $128$ strings beginning with $1$. Each of the other $7$ positions starts a block when it holds $1$ and the position before it holds $0$: $2^6=64$ strings each. So $g(1)+\cdots+g(255)=128+7\cdot64=576$.

__The last term.__ $g(256)=1$, so the total is $\boxed{577}$.`
    },
    "p-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-february-combinatorics-5",
      answer: "10.976",
      hints: [String.raw`What is the total length of all the intervals at each depth of the splitting?`],
      solution: String.raw`__Double count.__ The pairs (interval, integer in it) number $\sum_{I\in S}|I|$, so the expected number of intervals containing $i$ is $\frac1{1{,}000}\sum|I|$.

__By depth.__ Each split cuts an interval into two whose sizes differ by at most one, so the intervals at depth $d$ have sizes $\lfloor1{,}000/2^d\rfloor$ or $\lceil1{,}000/2^d\rceil$. At depth $8$ the sizes are $3$ or $4$, so every interval splits again and the intervals at depth $9$ cover all $1{,}000$ integers, with sizes $1$ or $2$. So the depths $0$ to $9$ each contribute $1{,}000$. At depth $9$ there are $512$ intervals of total length $1{,}000$: $488$ of size $2$ and $24$ of size $1$. Only the $488$ of size $2$ split, contributing $976$ at depth $10$.

__The answer.__ $\sum|I|=10\cdot1{,}000+976=10{,}976$, and the expected number is $\boxed{10.976}$.`
    },
    "e-signed": {
      kind: "example",
      title: "A signed convolution",
      answer: "10",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^4(-1)^k\binom5k\binom5{4-k}$.`,
      solution: String.raw`__By the theorem.__ {{ref:signed}} with $n=5$ and $m=4$: the survivors are the pairs ($A$, $A$) with $|A|=2$, so the sum is $(-1)^2\binom52=\boxed{10}$.

__Check.__ The terms are $5-50+100-50+5=10$. The cancellation is between objects, not between terms: a pair with $|A|=k$ is matched with a pair with $|A|=k\pm1$, so the objects of one term are spread over its neighbors.`
    },
    "c-odd": {
      kind: "checkpoint",
      answer: "-252",
      q: String.raw`Compute $\displaystyle\sum_{k=0}^{10}(-1)^k\binom{10}k^2$.`,
      solution: String.raw`By {{ref:signed}} with $n=m=10$: $(-1)^5\binom{10}5=\boxed{-252}$.`
    },
    "c-multi": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`Compute $\sum(-1)^{b}$ over all $3^6$ words of length $6$ in the letters $x$, $y$, $z$, where $b$ is the number of letters $y$ in the word.`,
      solution: String.raw`Find the first letter that is $x$ or $y$ and change it to the other one. The sign flips, the first such letter is in the same place, so this is a sign-reversing involution. The only fixed word is $zzzzzz$, with sign $+1$: the sum is $\boxed1$, in agreement with $(1-1+1)^6=1$.`
    },
    "e-even": {
      kind: "example",
      title: "Two even subsets",
      answer: "452",
      problem: String.raw`How many ordered pairs ($A$, $B$) of subsets of $\{1,\dots,6\}$ have $|A|$ and $|B|$ both even and $|A|+|B|=6$?`,
      solution: String.raw`__Unsigned and signed.__ The pairs with $|A|+|B|=6$ number $\binom{12}6=924$ by Vandermonde's identity. With the sign $(-1)^{|A|}$, {{ref:signed}} gives $(-1)^3\binom63=-20$.

__The even ones.__ Since $|B|=6-|A|$, $|B|$ is even exactly when $|A|$ is. The pairs with $|A|$ even count $+1$ in both sums and the others count $+1$ and $-1$, so the answer is $\frac{924-20}2=\boxed{452}$. Directly: $1+15^2+15^2+1=452$.`
    },
    "p-aime00": {
      kind: "practice",
      slug: "2000-aime-ii-7",
      answer: "137",
      solution: String.raw`Multiply by $19!$: the left side becomes $\sum_{k=2}^9\binom{19}k$ and the right side $19N$. By the symmetry $\binom{19}k=\binom{19}{19-k}$, the sum for $k=0,\dots,9$ is half of $2^{19}$, so
$$\begin{aligned}19N&=2^{18}-\binom{19}0-\binom{19}1\\&=262{,}144-20=262{,}124.\end{aligned}$$
So $N=13{,}796$, and the greatest integer less than $\frac N{100}=137.96$ is $\boxed{137}$.`
    },
    "p-aime03": {
      kind: "practice",
      slug: "2003-aime-i-13",
      answer: "155",
      solution: String.raw`__By length.__ A number with $d$ binary digits begins with $1$; the other $d-1$ digits hold $j$ ones, and the condition is $1+j>d-1-j$. For $d=2r+1$ odd this is $j\ge r$, giving $\sum_{j\ge r}\binom{2r}j=\frac{2^{2r}+\binom{2r}r}2$; for $d=2r$ even it is $j\ge r$, giving $\sum_{j\ge r}\binom{2r-1}j=2^{2r-2}$. Adding over $d=1,\dots,11$ gives $1+1+3+4+11+16+42+64+163+256+638=1199$ numbers below $2048$.

__The numbers above $2003$.__ The numbers $2004,\dots,2047$ all begin $11111$ (since $11111000000_2=1984$) and have at least one more $1$ among the last six digits, so at least $6$ ones and at most $5$ zeros: all $44$ qualify. So $N=1199-44=1155$, and the remainder is $\boxed{155}$.`
    },
    "p-weight": {
      kind: "practice",
      title: "A weighted sum",
      answer: "2772",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^6k\binom6k^2$.`,
      solution: String.raw`Write $\binom6k^2=\binom6k\binom6{6-k}$: the sum counts pairs ($A$, $B$) with $A$ a subset of one set of $6$ people, $B$ a subset of another set of $6$, $|A|+|B|=6$, together with a marked member of $A$. The weight $k$ does not cancel; it is a mark. Choose the marked person first ($6$ ways) and then the other $5$ chosen people from the remaining $11$: $6\binom{11}5=\boxed{2{,}772}$.`
    },
    "p-aime22": {
      kind: "practice",
      slug: "2022-aime-ii-10",
      answer: "4",
      hints: [String.raw`What does $\binom{\binom n2}2$ count in a complete graph on $n$ vertices, and how many vertices can two of those objects share?`],
      solution: String.raw`__Double count.__ $\binom{\binom n2}2$ counts unordered pairs of different edges among $n$ points. Two edges share one vertex or none. Sharing one: choose the $3$ vertices and the middle one, $3\binom n3$. Sharing none: choose $4$ vertices and one of their $3$ splittings into two pairs, $3\binom n4$. So $\binom{\binom n2}2=3\binom n3+3\binom n4=3\binom{n+1}4$.

__The sum.__ By the hockey stick, $\sum_{n=3}^{40}3\binom{n+1}4=3\binom{42}5=3\cdot850{,}668=2{,}552{,}004$, and the remainder is $\boxed4$.`
    },
    "e-cycle": {
      kind: "example",
      title: "Finding the good shifts",
      answer: "2",
      problem: String.raw`For the sequence $(1,-2,1,1,1,-1,1)$, how many of its seven cyclic shifts have every partial sum positive, and which are they?`,
      solution: String.raw`__The count.__ Every term is at most $1$ and the total is $2$, so by {{ref:cycle}} exactly $\boxed2$ shifts are good.

__Which ones.__ The partial sums are $S_0,\dots,S_7=0,1,-1,0,1,2,1,2$, and continuing periodically $S_8,S_9,\dots=3,1,2,3,4,3,4$ ({{ref:fig:levels}}). The least value is $-1$, at $t=2$. The last visit to $-1$ is $t=2$, the last visit to $0$ is $t=3$, and the last visit to $1$ is $t=9=2+7$. So the good starts are after positions $2$ and $3$: the shifts $(1,1,1,-1,1,1,-2)$, with partial sums $1,2,3,2,3,4,2$, and $(1,1,-1,1,1,-2,1)$, with partial sums $1,2,1,2,3,1,2$.`
    },
    "e-ballot": {
      kind: "example",
      title: "Always ahead",
      answer: "42",
      problem: String.raw`In an election, candidate A gets $6$ votes and candidate B gets $4$. The ballots are counted one at a time. In how many of the $\binom{10}4$ orders of the ballots (by candidate) is A strictly ahead after every ballot?`,
      solution: String.raw`A vote for A is a step $+1$ and a vote for B a step $-1$; A is strictly ahead throughout when every partial sum is positive. By {{ref:ballot}}, part 1, with $a=6$ and $b=4$, the count is $\frac{6-4}{10}\binom{10}4=\frac15\cdot210=\boxed{42}$.`
    },
    "c-weak": {
      kind: "checkpoint",
      answer: "90",
      q: String.raw`In {{ref:e-ballot}}, in how many orders is A never behind B (ties allowed)?`,
      solution: String.raw`By {{ref:ballot}}, part 2: $\frac{6-4+1}{6+1}\binom{10}4=\frac37\cdot210=\boxed{90}$.`
    },
    "c-strict": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For sequences of $n$ steps $+1$ and $n$ steps $-1$ ($n\ge1$), which number counts those whose partial sums are all at least $0$?`,
      choices: [String.raw`$\frac1{2n}\binom{2n}n$`, String.raw`$\frac1{n+1}\binom{2n}n$`, String.raw`$0$`, String.raw`$\binom{2n}n-\binom{2n}{n-2}$`],
      solution: String.raw`(B), by {{ref:ballot}}, part 2, with $a=b=n$. (C) is the strict count: the last partial sum is $0$, which is not positive. (A) applies the cycle lemma with total $0$, which it does not allow. (D) reflects at the wrong level; reflecting at $-1$ gives $\binom{2n}n-\binom{2n}{n+1}$, which is (B).`
    },
    "e-tern": {
      kind: "example",
      title: "Steps of one up and two down",
      answer: "12",
      problem: String.raw`How many sequences of seven steps $+1$ and three steps $-2$ have every partial sum positive?`,
      solution: String.raw`Every step is at most $1$, and the total is $7-6=1$. There are $N=\binom{10}3=120$ arrangements of length $n=10$, so by {{ref:ballot}}, part 3, the count is $\frac1{10}\cdot120=\boxed{12}$. The reflection of Section C2.7.2 does not apply here: a step $-2$ can jump over the level where the reflection would be made.`
    },
    "c-mult": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`The sequence $(1,1,-1,1,1,-1)$ has total $2$, so it has exactly two good starting positions. How many different words are its good cyclic shifts?`,
      solution: String.raw`The shifts starting at the first and the fourth term are good, and both are the word $(1,1,-1,1,1,-1)$ itself, because the sequence repeats with period $3$. So there is $\boxed1$ word. The cycle lemma counts starting positions; distinct rotated words are counted differently, as Chapter C3.7 will show.`
    },
    "e-hmmt23": {
      kind: "example",
      slug: "2023-hmmt-february-combinatorics-9",
      answer: "2^100/choose(100,50)-1",
      solution: String.raw`__A walk.__ Read the line from left to right, with a step $+1$ for a person facing right and $-1$ for a person facing left. A pair facing each other with no one between is a step $+1$ followed by $-1$. Removing it deletes a peak of the walk and keeps every other partial sum, so the least partial sum $-L$ ($L\ge0$) never changes. The process stops at a line of the form $p$ people facing left followed by $q$ facing right, whose least partial sum is $-p$ and whose total is $q-p=0$. So $p=q=L$ and $2L$ people remain.

__The lowest point by reflection.__ The walk has $50$ steps of each kind. For $k\ge1$, reflect the part after the first visit to $-k$: the walks that reach $-k$ correspond to the walks ending at $-2k$, of which there are $\binom{100}{50-k}$. So $P(L\ge k)=\binom{100}{50-k}\big/\binom{100}{50}$.

__The tail sum.__ $E[L]=\sum_{k\ge1}P(L\ge k)$, and $\sum_{k=1}^{50}\binom{100}{50-k}=\sum_{j=0}^{49}\binom{100}j=\frac{2^{100}-\binom{100}{50}}2$. So the expected number remaining is
$$2E[L]=\boxed{\frac{2^{100}}{\binom{100}{50}}-1}.$$`
    },
    "p-queue": {
      kind: "practice",
      title: "Making change",
      answer: "275",
      problem: String.raw`A ticket costs 5 dollars. Twelve people stand in line: eight hold only a five-dollar bill and four hold only a ten-dollar bill. The seller starts with no money. In how many of the $\binom{12}4$ orders (by type of bill) can the seller always give change?`,
      solution: String.raw`A customer with a five is a step $+1$ (one more bill to give as change) and a customer with a ten a step $-1$. Change is always possible exactly when every partial sum is at least $0$. By {{ref:ballot}}, part 2, with $a=8$ and $b=4$, the count is $\frac{8-4+1}9\binom{12}4=\frac59\cdot495=\boxed{275}$.`
    },
    "p-cyc": {
      kind: "practice",
      title: "Total two",
      answer: "30",
      problem: String.raw`How many sequences of eight steps $+1$ and three steps $-2$ have every partial sum positive?`,
      solution: String.raw`The steps are at most $1$ and the total is $8-6=2$. There are $\binom{11}3=165$ arrangements of length $11$, so by {{ref:ballot}}, part 3, the count is $\frac2{11}\cdot165=\boxed{30}$.`
    },
    "p-pumac": {
      kind: "practice",
      slug: "2011-pumac-division-a-combinatorics-7",
      answer: "6",
      hints: [String.raw`How many walks of $100$ steps up and $100$ down reach $10$ above the start, and how many reach $11$?`],
      solution: String.raw`__The walk.__ Measure the audience from $90$: a walk of $100$ steps $+1$ and $100$ steps $-1$ from $0$ to $0$ whose highest point is exactly $10$. The audience can never become negative: a walk that reached $10$ and also $-91$ would need at least $202$ steps.

__Reflection.__ Reflecting the part after the first visit to $10$, the walks that reach $10$ correspond to the walks from $0$ to $20$, so there are $\binom{200}{110}=\binom{200}{90}$ of them; similarly $\binom{200}{89}$ walks reach $11$. The count is
$$\begin{aligned}\binom{200}{90}-\binom{200}{89}&=\binom{200}{90}\left(1-\frac{90}{111}\right)\\&=\frac7{37}\binom{200}{90}.\end{aligned}$$

__The power of two.__ The factor $\frac7{37}$ is odd over odd, so $m$ is the exponent of $2$ in $\binom{200}{90}$, the number of carries when $90=1011010_2$ and $110=1101110_2$ are added in base $2$. That number is $s(90)+s(110)-s(200)=4+5-3=\boxed6$, where $s$ is the sum of the binary digits.`
    },
    "c-order": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`In the grid of {{ref:e-open}}, how many pairs (path from $A_1$ to $B_2$, path from $A_2$ to $B_1$) share no point?`,
      solution: String.raw`$\boxed0$: the only path from $A_2=(0,1)$ to $B_1=(2,1)$ runs along $y=1$, and every path from $(0,0)$ to $(2,2)$ crosses that line at a lattice point ({{ref:fig:c-order}}). This is the hypothesis of {{ref:planar}}.

{{fig:c-order}}`
    },
    "c-stress": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A directed graph has only the four vertices $a_1,a_2,b_1,b_2$ and the four edges $a_1\to b_1$, $a_1\to b_2$, $a_2\to b_1$, $a_2\to b_2$ ({{ref:fig:direct}}). Which statement is true?`,
      choices: [String.raw`The determinant is $0$, so no pair of disjoint paths $a_1\to b_1$, $a_2\to b_2$ exists.`, String.raw`The determinant is $0$, and there is one disjoint straight pair and one disjoint crossed pair.`, String.raw`The determinant is $1$, the number of disjoint straight pairs.`, String.raw`Switching tails fails, because the paths share no vertex.`],
      solution: String.raw`(B). Each $e(a_i,b_j)=1$, so the determinant is $1-1=0$; and the single edges $a_1\to b_1$, $a_2\to b_2$ are disjoint, as are $a_1\to b_2$, $a_2\to b_1$. {{ref:switch}} gives $D-D'=0$, not $D$. (A) reads the determinant as $D$ without the order argument of {{ref:planar}}, which fails here because nothing forces a crossed pair to meet. (D) misreads the proof: the switch is applied only to pairs that do share a vertex.`
    },
    "e-hmmt14": {
      kind: "example",
      slug: "2014-hmmt-february-combinatorics-10",
      answer: "1750",
      solution: String.raw`__The order.__ Let $a_1=(0,0)$, $b_1=(4,4)$, $a_2=(2,0)$, $b_2=(6,4)$ ({{ref:fig:hmmt14}}). All the paths stay in the strip $0\le y\le4$. A path from $a_2$ to $b_1$ runs from the bottom edge of the strip to the top edge, so it cuts the strip into a left part and a right part; a path from $a_1$ to $b_2$ starts in the left part and ends in the right part, so the two meet, at a lattice point. Here a path is a sequence of lattice points, so sharing a point means sharing a lattice point.

__The determinant.__ By {{ref:planar}},
$$\begin{aligned}D&=e(a_1,b_1)e(a_2,b_2)-e(a_1,b_2)e(a_2,b_1)\\&=\binom84\binom84-\binom{10}4\binom62\\&=4{,}900-210\cdot15=\boxed{1{,}750}.\end{aligned}$$`
    },
    "e-rotate": {
      kind: "example",
      slug: "2010-hmmt-february-combinatorics-6",
      answer: "choose(4020,1005)^2",
      solution: String.raw`__Independent coordinates.__ Each move changes $x$ by $\pm1$ and $y$ by $\pm1$, and all four combinations are allowed. So a sequence of moves is the same as a pair (sequence of $\pm1$ steps for $x$, sequence of $\pm1$ steps for $y$), each of length $4020$.

__Each coordinate.__ To go from $0$ to $2010$ in $4020$ steps of $\pm1$, a coordinate makes $3015$ steps $+1$ and $1005$ steps $-1$: $\binom{4020}{1005}$ ways. The answer is $\boxed{\binom{4020}{1005}^2}$.`
    },
    "p-lgv": {
      kind: "practice",
      title: "Two paths side by side",
      answer: "50",
      problem: String.raw`How many pairs ($P$, $Q$) are there with $P$ an east-north path from $(0,0)$ to $(3,3)$ and $Q$ an east-north path from $(1,0)$ to $(4,3)$, such that $P$ and $Q$ share no point?`,
      solution: String.raw`A path from $(1,0)$ to $(3,3)$ runs from the bottom edge of the strip $0\le y\le3$ to the top edge, and a path from $(0,0)$ to $(4,3)$ starts to its left and ends to its right, so the two meet ({{ref:fig:lgv33}}), and {{ref:planar}} applies:
$$\binom63\binom63-\binom73\binom52=400-35\cdot10=\boxed{50}.$$`
    },
    "p-duke24": {
      kind: "practice", slug: "2024-duke-math-meet-individual-8",
      answer: "12012",
      solution: String.raw`Read the two factors as numbers of lattice paths with steps east and north. $\binom{m+n}m$ is the number of paths from $(0,0)$ to $(m,n)$, and $\binom{12-m-n}{6-m}$ is the number of paths from $(m,n)$ to $(6,6)$. So the product counts the paths from $(0,0)$ to $(6,6)$ through the point $(m,n)$.

The sum over all $(m,n)$ counts the pairs (path, point on the path). Now count these pairs by the path. There are $\binom{12}6=924$ paths, and each has $12$ steps and so exactly $13$ points. The sum is
$$13\cdot924=\boxed{12{,}012}.$$`
    },
    "p-aime14": {
      kind: "practice",
      slug: "2014-aime-i-11",
      answer: "391",
      solution: String.raw`__New coordinates.__ Let $u=x+y$ and $v=x-y$ ({{ref:fig:rotate}}). The four moves change $(u,v)$ by $(1,1)$, $(-1,-1)$, $(1,-1)$ and $(-1,1)$: every pair of signs once. So $u$ and $v$ perform independent fair walks of six steps $\pm1$.

__The condition.__ $|y|=|x|$ exactly when $uv=x^2-y^2=0$, that is, when $u=0$ or $v=0$. Each has probability $\binom63/2^6=\frac5{16}$, so
$$P=\frac5{16}+\frac5{16}-\frac{25}{256}=\frac{135}{256},$$
and $m+n=\boxed{391}$.`
    },
    "r-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-combinatorics-5",
      answer: "324",
      solution: String.raw`__Runs.__ Write the cards $1,\dots,20$ in order and label each by its owner. The cards placed are exactly the first cards of the runs of equal labels: after a player places the first card of a run, the other player's lowest higher card is the first card of the next run. The game ends after the last run, and the loser is the player who does not own the last run.

__The pattern.__ Five cards placed means five runs, alternating, so the first and last runs have the same owner; Yaiza lost, so that owner is Elbert. Elbert's $10$ cards form $3$ runs and Yaiza's $10$ form $2$, and conversely any such labeling gives this game.

__The count.__ Compositions of $10$ into $3$ and into $2$ positive parts: $\binom92\binom91=36\cdot9=\boxed{324}$.`
    },
    "r-smt12": {
      kind: "practice",
      slug: "2012-smt-general-20",
      answer: "1020",
      solution: String.raw`__Increasing then decreasing.__ Such a permutation has its largest entry $10$ at the turn, and is determined by the set of entries before $10$: $2^9$ sets. The split with $a,b\ge2$ exists unless the permutation is monotone, which removes the $2$ sets $\varnothing$ and $\{1,\dots,9\}$. (If $10$ is in position $9$, take $a=8$ and $b=2$.) So $2^9-2=510$ permutations.

__Decreasing then increasing.__ By the same argument with the smallest entry, another $510$; no permutation of length $10$ is of both kinds. The total is $\boxed{1{,}020}$.`
    },
    "r-lehigh": {
      kind: "practice",
      slug: "2018-lehigh-math-contest-33",
      answer: "1170",
      solution: String.raw`By the count of {{ref:p-aime03}}, $1199$ numbers below $2048$ have more $1$'s than $0$'s. The numbers $2019,\dots,2047$ begin $11111$ and have at least one $1$ among their last six digits ($2019=11111100011_2$), so all $29$ qualify. The count up to $2018$ is $1199-29=\boxed{1170}$.`
    },
    "r-vdm": {
      kind: "practice",
      title: "Equal sizes",
      answer: "3003",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^6\binom8k\binom6k$.`,
      solution: String.raw`Replace $\binom6k$ by $\binom6{6-k}$: the sum counts choices of $k$ people from a group of $8$ and $6-k$ from a group of $6$, that is, $6$ people from all $14$. It equals $\binom{14}6=\boxed{3{,}003}$.`
    },
    "r-pairs": {
      kind: "practice",
      title: "Common elements",
      answer: "1280",
      problem: String.raw`Compute $\sum|A\cap B|$ over all ordered pairs ($A$, $B$) of subsets of $\{1,2,3,4,5\}$.`,
      solution: String.raw`The sum counts triples ($A$, $B$, $x$) with $x\in A\cap B$. Choose $x$ ($5$ ways); each of the other four elements is in $A$ or not and in $B$ or not ($4^4$ ways). The sum is $5\cdot256=\boxed{1{,}280}$.`
    },
    "r-prime": {
      kind: "practice",
      title: "Back to zero only at the end",
      answer: "42",
      problem: String.raw`How many sequences of six steps $+1$ and six steps $-1$ have every partial sum positive except the last, which is $0$?`,
      solution: String.raw`The first step must be $+1$ and the last $-1$. Remove them: the middle ten steps, five of each kind, must keep every partial sum at least $0$ (one less than before). By {{ref:ballot}}, part 2, there are $\frac16\binom{10}5=\boxed{42}$.`
    },
    "r-rlgv": {
      kind: "practice",
      title: "Paths from two corners",
      answer: "175",
      problem: String.raw`How many pairs ($P$, $Q$) are there with $P$ an east-north path from $(0,1)$ to $(3,4)$ and $Q$ an east-north path from $(1,0)$ to $(4,3)$, such that $P$ and $Q$ share no point?`,
      solution: String.raw`A path from $(1,0)$ to $(3,4)$ runs from the bottom edge of the strip $0\le y\le4$ to the top edge, and a path from $(0,1)$ to $(4,3)$ starts to its left and ends to its right, so they meet and {{ref:planar}} applies. The four counts are $e=\binom63=20$ for the straight pairs and $\binom62=15$ for each crossed path (each makes $4$ steps one way and $2$ the other):
$$20\cdot20-15\cdot15=\boxed{175}.$$

{{ref:fig:rlgv}} shows one of these pairs.

{{fig:rlgv}}`
    },
    "h-circ": {
      kind: "practice",
      title: "Around a circle",
      answer: "-1",
      hints: [String.raw`What is left of $S$ when seat $1$ is in it, and when it is not? Compare with the row of {{ref:e-noadj}}.`],
      problem: String.raw`Twenty seats are arranged in a circle, and seats $1$ and $20$ are neighbors. Compute $\sum(-1)^{|S|}$ over all sets $S$ of seats (including the empty set) that contain no two neighboring seats.`,
      solution: String.raw`__Splitting at seat 1.__ Let $f(n)$ be the sum for $n$ seats in a row, computed in {{ref:e-noadj}}. If $1\notin S$, then $S$ is a set without neighbors in the row $2,\dots,20$: these contribute $f(19)$. If $1\in S$, then $2,20\notin S$, and $S\setminus\{1\}$ is a set without neighbors in the row $3,\dots,19$ of length $17$, with one element fewer: these contribute $-f(17)$.

__The values.__ The period-$6$ values $1,0,-1,-1,0,1$ give $f(19)=f(1)=0$ and $f(17)=f(5)=1$. The sum is $0-1=\boxed{-1}$.`
    },
    "h-quiz": {
      kind: "practice",
      title: "A laughable test",
      answer: "253",
      hints: [String.raw`For a student with $k$ right answers, on how many pairs of questions are both answers right, or both wrong? How many such incidences can the $45$ pairs of questions hold?`],
      problem: String.raw`$n$ students take a test with $10$ questions, and each answer is right or wrong. The results are called laughable if for some pair of questions there are $57$ students who all answered both of them correctly, or $57$ students who all answered both of them incorrectly. Find the least $n$ for which the results are always laughable.`,
      solution: String.raw`__The bound.__ Suppose the results are not laughable. Then each of the $45$ pairs of questions has at most $56$ students right on both and at most $56$ wrong on both. A student with $k$ right answers is right on both for $\binom k2$ pairs and wrong on both for $\binom{10-k}2$ pairs, and $\binom k2+\binom{10-k}2\ge20$, with equality at $k=5$ (by {{ref:balance}} with two numbers of sum $10$). Counting these incidences two ways, $20n\le45\cdot112=5{,}040$, so $n\le252$.

__The equality pattern.__ Take $252=\binom{10}5$ students whose sets of right answers are the $5$-element sets of questions. For a pair of questions, $\binom83=56$ students are right on both and $\binom85=56$ are wrong on both, so these results are not laughable.

So $\boxed{253}$ students always give laughable results, and $252$ need not.`
    },
    "h-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-combinatorics-7",
      answer: "255",
      hints: [String.raw`Which points of $S$ make up $T_f$? For a fixed $s$, how many pairs ($f$, $s$) have $s\in T_f$?`],
      solution: String.raw`__What $T_f$ is.__ Following $f$ from any point reaches a cycle within $2020$ steps, so $f^{2021}(s)$ lies on a cycle; and $f$ permutes the points on cycles, so every such point is some $f^{2021}(s)$. So $|T_f|$ is the number of points on cycles of $f$.

__Double count.__ $\sum_f|T_f|$ counts pairs ($f$, $s$) with $s$ on a cycle. Fix $s$ and the length $k$ of its cycle: choose the other cycle points in order, $2020\cdot2019\cdots(2022-k)$ ways, and the images of the other $2021-k$ points freely, $2021^{2021-k}$ ways. So
$$\sum_f|T_f|=2021\sum_{k=1}^{2021}\frac{2020!}{(2021-k)!}\,2021^{2021-k}.$$

__Modulo $2017$.__ For $k\ge5$ the product $2020\cdot2019\cdot2018\cdot2017\cdots$ contains $2017$. With $2021\equiv4$, $2020\equiv3$, $2019\equiv2$, $2018\equiv1$, and $4^{2021-k}\equiv4^{5-k}$ by Fermat's little theorem, the sum is $4\,(4^4+3\cdot4^3+6\cdot4^2+6\cdot4)=4\cdot568=2272\equiv\boxed{255}$.`
    },
    "h-bmt22": {
      kind: "practice",
      slug: "2022-bmt-discrete-math-9",
      answer: "1355",
      hints: [String.raw`What do the unsigned and the signed counts of pairs with total $42$ give together, as in {{ref:e-even}}? Which theorem handles binomial coefficients modulo $41$ and $43$?`],
      solution: String.raw`__The count.__ A way is a pair ($A$, $B$) of subsets of the $42$ types with $|A|+|B|=42$ and $|A|$, $|B|$ even; $|B|$ is even exactly when $|A|$ is. As in {{ref:e-even}}, with {{ref:signed}} for the signed count,
$$\begin{aligned}N&=\frac12\left(\binom{84}{42}+(-1)^{21}\binom{42}{21}\right)\\&=\frac12\left(\binom{84}{42}-\binom{42}{21}\right).\end{aligned}$$

__Modulo $43$.__ By Lucas's theorem (N2.5.6; also Section C3.6.4) ($84=1\cdot43+41$, $42<43$), $\binom{84}{42}\equiv\binom10\binom{41}{42}=0$, and $\binom{42}{21}\equiv(-1)^{21}=-1$ since $\binom{p-1}k\equiv(-1)^k$. So $N\equiv\frac12\equiv22$.

__Modulo $41$.__ $84=2\cdot41+2$ and $42=41+1$, so $\binom{84}{42}\equiv\binom21\binom21=4$; and $\binom{42}{21}\equiv\binom10\binom1{21}=0$. So $N\equiv2$.

__Together.__ $42^2-1=41\cdot43=1{,}763$, and the residue that is $2$ modulo $41$ and $22$ modulo $43$ is $\boxed{1{,}355}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-vdm", "r-pairs", "r-prime", "r-hmmt23", "r-smt12", "r-lehigh", "r-rlgv"] },
  challenge: { title: "Challenge Problems", items: ["h-circ", "h-quiz", "h-bmt22", "h-hmmt21"] },
  marks: { hard: ["p-aime14", "h-quiz"], veryHard: ["h-hmmt21"] }
};
