// Combinatorics & Probability III · curriculum/packets/C3.2.md and tools/curriculum/verify/c3_02.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.2"] = {
  title: "Advanced Inclusion–Exclusion and Restricted Permutations",
  opening: {
    body: String.raw`Inclusion and exclusion (C2.2.3) counts the objects that satisfy none of several conditions, and derangements (C2.2.6) and onto functions (C2.2.3) are its best-known uses. This chapter asks for more: how many objects satisfy exactly one condition, or exactly two, when all we can count easily are the objects with a chosen set of conditions marked.

{{item:e-open}}

{{item:c-open}}

The numbers $24$, $12$, $4$ and $1$ do not count permutations; they count permutations together with a marked set of fixed points. A permutation with $v$ fixed points is counted $\binom vj$ times in the $j$-th number. Section 1 shows that this table can always be inverted, so the marked counts, which are easy, determine the exact counts, which are wanted. Sections 2 and 3 apply the inversion to occupied boxes and to permutations with several kinds of marked structure; Section 4 (optional) counts the marked placements on an irregular board; Section 5 deals with conditions whose intersections are not all alike.

### What you need

- Inclusion–exclusion in general form and onto functions (C2.2.3); derangements and forbidden positions (C2.2.6).
- The binomial theorem and binomial coefficients (C1.4.1, C1.4.2).
- The cycles of a permutation (C2.3.6).
- Counting the failures once (C3.1.3) and pairings across two groups (C3.1.7).`
  },
  sections: {
    "C3.2.1": {
      body: String.raw`### Marked counts and exact counts

Let $A_1,\dots,A_n$ be events (subsets) of a finite set $X$. For $x\in X$ let $v(x)$ be the number of the events that contain $x$. Two families of numbers describe how the events overlap:
- the __exact counts__ $e_k$, the number of $x$ with $v(x)=k$;
- the __marked counts__ $S_j=\sum_{|J|=j}\left|\bigcap_{i\in J}A_i\right|$, with $S_0=|X|$.

The marked count $S_j$ counts pairs $(x,J)$ in which $J$ is a set of $j$ events containing $x$: a choice of $j$ of the events that $x$ satisfies. So $x$ contributes $\binom{v(x)}j$ to $S_j$.

:::theorem marked | Marked counts determine exact counts
With the notation above:
1. $S_j=\sum_k\binom kje_k$ for every $j\ge0$.
2. $e_k=\sum_{j\ge k}(-1)^{j-k}\binom jkS_j$ for every $k\ge0$.
3. In one line: $\sum_ke_kz^k=\sum_jS_j(z-1)^j$ as polynomials in $z$.
4. The number of $x$ in at least $k$ of the events is $\sum_{j\ge k}(-1)^{j-k}\binom{j-1}{k-1}S_j$ for $k\ge1$.
:::

__Proof.__ 1. By the count of pairs above, $S_j=\sum_x\binom{v(x)}j$; group the $x$ by $v(x)$.

3. By the binomial theorem, $\sum_j\binom{v}j(z-1)^j=z^v$. So $\sum_jS_j(z-1)^j=\sum_x\sum_j\binom{v(x)}j(z-1)^j=\sum_xz^{v(x)}=\sum_ke_kz^k$.

2. Part 3 is an identity between polynomials. Expanding each $(z-1)^j$ by the binomial theorem, the coefficient of $z^k$ on the right is $\sum_jS_j(-1)^{j-k}\binom jk$, and on the left it is $e_k$.

4. Add part 2 over $k,k+1,\dots$ and use $\sum_{i=k}^{j}(-1)^{j-i}\binom ji=(-1)^{j-k}\binom{j-1}{k-1}$, which follows by induction on $j$ from Pascal's rule. $\square$

Setting $z=0$ in part 3 gives the familiar $e_0=S_0-S_1+S_2-\cdots$, and $z=1$ gives $\sum_ke_k=S_0$. Differentiating would also give $\sum_kke_k=S_1$, but that is just part 1 with $j=1$: each $x$ is counted once for each event it satisfies. These two checks, the total and the first moment, should be made every time a distribution is recovered.

{{item:e-235}}

{{fig:venn235}}

{{item:c-atleast}}

{{item:c-moment}}

### Practice

{{item:p-exact}}

{{item:p-aime02}}

{{item:p-aime07}}`
    },
    "C3.2.2": {
      body: String.raw`### Boxes hit exactly once

Put $n$ distinguishable balls into $k$ distinguishable boxes. Inclusion and exclusion over the empty boxes counts the distributions with no empty box. A finer question asks how many boxes receive exactly one ball. Mark a set of such boxes: the marked count is easy, because a marked box takes one ball that no other box may take.

:::theorem singletons | Boxes with exactly one ball
Distribute $n$ distinguishable balls into $k$ distinguishable boxes in all $k^n$ ways. Call a box a __singleton__ if it receives exactly one ball.
1. The number of distributions with no empty box is $\sum_j(-1)^j\binom kj(k-j)^n$.
2. The number of pairs (distribution, set of $j$ boxes that are all singletons) is

$$T_j=\binom kj\,n(n-1)\cdots(n-j+1)\,(k-j)^{n-j}.$$
3. The number of distributions with exactly $m$ singleton boxes is $\sum_{j\ge m}(-1)^{j-m}\binom jmT_j$.
4. No distribution has exactly $n-1$ singleton boxes.
:::

__Proof.__ 1. {{ref:marked}} with $A_b$ the distributions in which box $b$ is empty: $j$ chosen boxes are all empty in $(k-j)^n$ distributions.

2. Choose the $j$ boxes, give them distinct balls in order, and send the other $n-j$ balls to the other $k-j$ boxes. Every distribution in which the chosen boxes are singletons arises once: the other balls cannot enter the chosen boxes.

3. {{ref:marked}}, part 2, with the events "box $b$ is a singleton".

4. If $n-1$ balls lie alone in their boxes, the last ball lies in a box that holds no other ball, so that box is a singleton too. $\square$

Part 4 is a check on part 3: the alternating sum for $m=n-1$ must come out to $0$, even though no term is $0$ on its own.

{{item:e-boxes}}

{{item:c-onto}}

{{item:c-imposs}}

### Practice

{{item:p-lastface}}

{{item:p-hmmt03}}

{{item:p-dice}}`
    },
    "C3.2.3": {
      body: String.raw`### Two kinds of marks at once

A permutation can be forbidden more than one kind of structure. To count permutations of $\{1,\dots,5\}$ with no two-cycle and a given number of fixed points, mark both: a set of fixed points and a set of disjoint two-cycles.

:::theorem cycles2 | Marking fixed points and two-cycles
Let $n\ge1$, and for $i,j\ge0$ with $i+2j\le n$ let $M(i,j)$ be the number of triples $(\sigma,I,J)$ where $\sigma$ is a permutation of $\{1,\dots,n\}$, $I$ is a set of $i$ fixed points of $\sigma$ and $J$ is a set of $j$ two-cycles of $\sigma$.
1. $M(i,j)=\dfrac{n!}{i!\,j!\,2^j}$.
2. The number of permutations with exactly $a$ fixed points and exactly $b$ two-cycles is

$$\sum_{i\ge a}\sum_{j\ge b}(-1)^{i-a+j-b}\binom ia\binom jbM(i,j).$$
:::

__Proof.__ 1. Choose $I$ in $\binom ni$ ways. Choose $j$ disjoint pairs from the other $n-i$ elements: an ordered list of $2j$ of them in $\frac{(n-i)!}{(n-i-2j)!}$ ways, divided by $2^j$ for the order inside each pair and by $j!$ for the order of the pairs. The remaining $n-i-2j$ elements are permuted freely. The product is $\frac{n!}{i!\,j!\,2^j}$.

2. For a permutation with $v$ fixed points and $w$ two-cycles, the triples with $|I|=i$ and $|J|=j$ number $\binom vi\binom wj$. Apply part 2 of {{ref:marked}} first in $j$ (for each fixed $i$) and then in $i$. $\square$

The factor $j!\,2^j$ is the internal exchange inside each pair and the order of the pairs, the same factor as in a perfect matching (C3.1.7). When only fixed points are restricted, mark fixed points alone ($j=0$ throughout): then one inversion is enough.

{{item:e-stress}}

{{item:c-fix}}

### Moments without the distribution

{{item:e-hmmt13}}

### Practice

{{item:p-2cyc}}

{{item:p-cmimc17}}

{{item:p-pumac13}}`
    },
    "C3.2.4": {
      body: String.raw`### Forbidden cells on a board

A permutation $\sigma$ of $\{1,\dots,n\}$ is a set of $n$ cells $(i,\sigma(i))$ of an $n\times n$ board with one in each row and column: $n$ rooks, no two attacking. A set $B$ of forbidden cells turns the question "how many permutations avoid $B$" into a question about placing rooks on $B$. The __rook number__ $r_k(B)$ is the number of ways to place $k$ rooks on cells of $B$ with no two in a row or a column, and $R_B(x)=\sum_kr_k(B)x^k$ is the __rook polynomial__.

:::theorem rook | Rook numbers and forbidden boards
Let $B$ be a set of cells of an $n\times n$ board.
1. For a cell $c$ of $B$, let $B-c$ be $B$ without $c$, and $B_c$ the cells of $B$ outside the row and the column of $c$. Then $R_B(x)=R_{B-c}(x)+xR_{B_c}(x)$.
2. If $B=B_1\cup B_2$ and no row or column meets both $B_1$ and $B_2$, then $R_B(x)=R_{B_1}(x)R_{B_2}(x)$.
3. The number of permutations with exactly $h$ cells in $B$ is $\sum_{k\ge h}(-1)^{k-h}\binom kh\,r_k(B)\,(n-k)!$. For $h=0$ this is $\sum_k(-1)^kr_k(B)(n-k)!$.
:::

__Proof.__ 1. A placement of $k$ rooks either avoids $c$ (a placement on $B-c$) or uses $c$, and then the other $k-1$ rooks avoid its row and column (a placement on $B_c$).

2. A placement on $B$ is a placement on $B_1$ together with one on $B_2$, and any two such combine, since they share no row or column.

3. Mark $k$ of the cells of $B$ that a permutation uses: a placement of $k$ non-attacking rooks on $B$ ($r_k(B)$ ways) completed to a permutation in $(n-k)!$ ways. So the marked count is $S_k=r_k(B)(n-k)!$, and part 2 of {{ref:marked}} gives the exact counts. $\square$

Derangements are the board of the $n$ diagonal cells, with $r_k=\binom nk$; part 3 then gives the formula of Section C2.2.6.

{{item:e-hmmt04}}

{{fig:corners}}

{{item:c-rook}}

{{item:e-stair}}

{{fig:stair}}

### Practice

{{item:p-amc07}}

{{fig:blocks5}}

{{item:p-blocks}}

{{item:p-hmmt20}}

{{fig:checker}}`
    },
    "C3.2.5": {
      body: String.raw`### When intersections are not alike

In the examples so far, the marked count $\left|\bigcap_{i\in J}A_i\right|$ depended only on the size of $J$. Often it does not: two sets of events of the same size can overlap in different ways. Then each $S_j$ must be computed by sorting the sets $J$ by their __pattern__ (how the chosen events sit together), counting the sets of each pattern, and multiplying by the common intersection size.

:::lemma pattern | Marked counts by pattern
Suppose each set $J$ of events has a pattern $\pi(J)$ such that $\left|\bigcap_{i\in J}A_i\right|=a(\pi)$ depends only on the pattern. Then
$$S_j=\sum_{\pi}N_j(\pi)\,a(\pi),$$
where $N_j(\pi)$ is the number of $j$-element sets $J$ with pattern $\pi$.
:::

__Proof.__ Group the terms of $S_j$ by pattern. $\square$

The pattern is chosen so that the intersection is easy: the number of runs of adjacent events, whether two squares share an edge or a corner, how many rows and columns are chosen. Compared with counting by the first violation (C3.1.3), marking is better when the first broken condition does not leave the rest of the object free, as in {{ref:e-aime20}}.

{{item:c-pattern}}

{{item:e-aime01}}

{{fig:squares3}}

{{item:e-aime20}}

{{fig:chairs}}

### Practice

{{item:p-cmimc17c5}}

{{fig:k6}}

{{item:p-lines34}}

{{item:p-amc05ants}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Inversion.__ The marked counts $S_j=\sum_k\binom kje_k$ determine the exact counts $e_k=\sum_j(-1)^{j-k}\binom jkS_j$; in one line, $\sum_ke_kz^k=\sum_jS_j(z-1)^j$. The total and the first moment check the result.
- __Singletons.__ Boxes hit exactly once are marked by giving them distinct balls; no distribution has exactly $n-1$ singletons.
- __Two kinds of marks.__ Fixed points and two-cycles are marked together, $M(i,j)=\frac{n!}{i!\,j!\,2^j}$, and inverted in each kind; moments of the number of fixed points need no inversion at all.
- __Boards.__ Rook numbers satisfy a deletion recursion and multiply over independent boards; the marked count of hits is $r_k(B)(n-k)!$.
- __Patterns.__ When intersections of the same size differ, the marked counts are summed by pattern.

Ask first what is easy to count with marks, and then invert.

### Signals to look for

- Exactly $k$ of several conditions hold: compute the marked counts $S_j$, then invert with alternating signs.
- Boxes that receive exactly one ball: mark the singleton boxes and give them distinct balls.
- Permutations restricted in their fixed points and two-cycles together: mark both kinds and invert in each.
- Permutations that avoid the forbidden cells of a board: rook numbers, deleting a cell or splitting the board into independent pieces.
- Intersections of the same size that are not all alike: sort the sets of events by their overlap pattern before adding.
- Only a mean or a variance of the number of fixed points: the marked counts give the moments without the distribution.

### Where this goes next

Chapter C3.3 counts by bijections and double counting, and Chapter C3.6 extracts distributions like these as coefficients of a polynomial. Chapter C3.10 uses the moments without reconstructing the distribution.

### Reference cards

- [[inclusion-exclusion]] The alternating sum over intersections.
- [[derangements]] Permutations with no fixed point.
- [[counting-functions]] Counting maps between finite sets.
- [[complementary-counting]] Counting the failures instead.
- [[surjections]] Maps that hit every box.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Four hats",
      answer: "8",
      problem: String.raw`Four people check their hats, and the hats are returned at random. Let $S_j$ be the number of pairs (permutation, set of $j$ people who get their own hat). Then $S_0=24$, $S_1=24$, $S_2=12$, $S_3=4$, $S_4=1$. How many of the $24$ permutations give exactly one person their own hat?`,
      solution: String.raw`__The marked counts.__ $S_j=\binom4j(4-j)!$: choose the $j$ people and permute the other hats freely. A permutation with $v$ fixed points is counted $\binom vj$ times in $S_j$.

__Solving for the exact counts.__ Let $e_k$ be the number of permutations with exactly $k$ fixed points. Then $S_4=e_4$, $S_3=e_3+4e_4$, $S_2=e_2+3e_3+6e_4$, $S_1=e_1+2e_2+3e_3+4e_4$. Working from the top, $e_4=1$, $e_3=4-4=0$, $e_2=12-0-6=6$ and
$$e_1=24-2\cdot6-0-4\cdot1=\boxed8.$$
Then $e_0=24-8-6-0-1=9$, the derangements of four objects. The triangular system is solved from the top down, and Section 1 writes the solution as one formula.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Using only $S_2=12$, $S_3=4$ and $S_4=1$ from {{ref:e-open}}, compute $S_2-3S_3+6S_4$. What does it count?`,
      solution: String.raw`$12-12+6=\boxed6$, the number of permutations with exactly two fixed points, as in {{ref:e-open}}.`
    },
    "e-235": {
      kind: "example",
      title: "Exactly two of three divisors",
      answer: "233",
      problem: String.raw`How many integers from $1$ to $1{,}000$ are divisible by exactly two of $2$, $3$ and $5$? How many by exactly one, and how many by none?`,
      solution: String.raw`__Marked counts.__ With $A_p$ the multiples of $p$:
$$\begin{aligned}S_1&=500+333+200=1{,}033,\\S_2&=166+100+66=332,\\S_3&=33,\end{aligned}$$
using $\left\lfloor\frac{1{,}000}6\right\rfloor$, $\left\lfloor\frac{1{,}000}{10}\right\rfloor$, $\left\lfloor\frac{1{,}000}{15}\right\rfloor$ and $\left\lfloor\frac{1{,}000}{30}\right\rfloor$.

__Inversion.__ By part 2 of {{ref:marked}}, $e_2=S_2-3S_3=332-99=\boxed{233}$, $e_1=S_1-2S_2+3S_3=1{,}033-664+99=468$, and $e_0=1{,}000-1{,}033+332-33=266$.

__Checks.__ The total is $266+468+233+33=1{,}000$, and the first moment is $468+2\cdot233+3\cdot33=1{,}033=S_1$. {{ref:fig:venn235}} shows the eight regions.

A count region by region would need seven separate counts; the inversion needs only the intersections.`
    },
    "c-atleast": {
      kind: "checkpoint",
      answer: "266",
      q: String.raw`In {{ref:e-235}}, how many of the integers are divisible by at least two of $2$, $3$ and $5$? Use part 4 of {{ref:marked}}.`,
      solution: String.raw`$S_2-\binom21S_3=332-66=\boxed{266}$, which agrees with $e_2+e_3=233+33$.`
    },
    "c-moment": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For events $A_1,\dots,A_n$ with marked counts $S_j$ and exact counts $e_k$, which statement is always true?`,
      choices: [String.raw`$S_1$ is the number of elements in at least one event.`, String.raw`$S_1=e_1+2e_2+3e_3+\cdots$.`, String.raw`$S_2$ is the number of elements in exactly two events.`, String.raw`$e_0=S_0-S_1$.`],
      solution: String.raw`(B): each element is counted in $S_1$ once for each event it lies in. (A) and (C) confuse a marked count with an exact count: an element in three events is counted three times in $S_1$ and three times in $S_2$. (D) stops the alternating sum too early; it holds only when no element lies in two events.`
    },
    "p-exact": {
      kind: "practice",
      title: "Exactly two of 4, 6, 9",
      answer: "168",
      problem: String.raw`How many integers from $1$ to $2026$ are divisible by exactly two of $4$, $6$ and $9$?`,
      solution: String.raw`The pairwise least common multiples are $12$, $36$ and $18$, and all three divide $n$ exactly when $36\mid n$. So
$$\begin{aligned}S_2&=168+56+112=336,\\S_3&=56,\end{aligned}$$
and by part 2 of {{ref:marked}} the count is $S_2-3S_3=336-168=\boxed{168}$. Since $\operatorname{lcm}(4,9)=36$, every integer divisible by $4$ and $9$ is divisible by $6$ too, so it is never in exactly two sets this way. The inversion takes care of that without a special case.`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-ii-10",
      answer: "710",
      solution: String.raw`Count the ordered pairs $(A,B)$. Pairs with $B\subseteq A$: each element is in $B$ (and so in $A$), in $A$ only, or in neither, $3^6=729$. Pairs with $B\subseteq S-A$: also $729$. Both happen only when $B=\varnothing$: $2^6=64$ pairs. So $729+729-64=1{,}394$ of the $4^6=4{,}096$ pairs qualify, and the probability is $\frac{1{,}394}{4{,}096}=\frac{697}{2^{11}}$. With $697=17\cdot41$, $m+n+r=697+2+11=\boxed{710}$.`
    },
    "p-aime02": {
      kind: "practice",
      slug: "2002-aime-ii-9",
      answer: "501",
      solution: String.raw`__Ordered pairs.__ A pair $(A,B)$ of disjoint subsets puts each element in $A$, in $B$ or in neither: $3^{10}$ pairs. Remove those with $A$ empty ($2^{10}$) or $B$ empty ($2^{10}$), and add back the one with both empty: $3^{10}-2^{11}+1=57{,}002$.

__Unordered.__ Two disjoint nonempty sets are never equal, so every set $\{A,B\}$ comes from exactly two ordered pairs: $n=28{,}501$, and the remainder is $\boxed{501}$.`
    },
    "e-boxes": {
      kind: "example",
      title: "Five balls, four boxes",
      answer: "240",
      problem: String.raw`Five distinguishable balls are put into four distinguishable boxes in all $4^5$ ways. In how many distributions are exactly two of the boxes singletons (boxes with exactly one ball)?`,
      solution: String.raw`__Marked counts.__ By part 2 of {{ref:singletons}} with $n=5$, $k=4$:
$$\begin{aligned}T_0&=1{,}024,&T_1&=4\cdot5\cdot3^4=1{,}620,\\T_2&=6\cdot20\cdot2^3=960,&T_3&=4\cdot60\cdot1=240,\end{aligned}$$
and $T_4=1\cdot120\cdot0^1=0$, since four singletons leave the fifth ball no box.

__Exactly two.__ By part 3, $e_2=T_2-3T_3+6T_4=960-720=\boxed{240}$. The same formula gives $e_3=240$, $e_1=1{,}620-1{,}920+720=420$ and $e_0=1{,}024-1{,}620+960-240=124$.

__Checks.__ $124+420+240+240=1{,}024$, and $420+2\cdot240+3\cdot240=1{,}620=T_1$. Exactly four singletons is impossible, as part 4 says, and the formula gives $e_4=T_4=0$.`
    },
    "c-onto": {
      kind: "checkpoint",
      answer: "150",
      q: String.raw`How many functions from a $5$-element set onto a $3$-element set are there?`,
      solution: String.raw`By part 1 of {{ref:singletons}}, $3^5-3\cdot2^5+3\cdot1^5=243-96+3=\boxed{150}$.`
    },
    "c-imposs": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Six balls go into ten boxes. A student computes the number of distributions with exactly five singleton boxes by the formula of part 3 of {{ref:singletons}}. What should the answer be?`,
      choices: [String.raw`$\binom{10}5\cdot6\cdot5\cdot4\cdot3\cdot2\cdot5$, from the marked count $T_5$ alone.`, String.raw`A positive number, since there are more boxes than balls.`, String.raw`It cannot be found without listing the distributions.`, String.raw`$0$, whatever the terms of the sum look like.`],
      solution: String.raw`(D). If five balls are alone in their boxes, the sixth is alone in its box too, so there are six singletons, not five (part 4). The marked count $T_5$ also counts the distributions with six singletons, $\binom65$ times each, which is why (A) is wrong; the alternating sum $T_5-6T_6$ is $0$.`
    },
    "p-hmmt03": {
      kind: "practice",
      slug: "2003-hmmt-february-combinatorics-5",
      answer: "186",
      solution: String.raw`__Two disjoint palettes.__ If $a-b$ is odd, $a$ and $b$ have opposite parity, so the condition says that no color is used on both an odd and an even number. The odd numbers use a set $X$ of colors and the even numbers a set $Y$, with $X$ and $Y$ disjoint and nonempty, and each set is used in full by its five numbers.

__Counting.__ By part 1 of {{ref:singletons}}, five numbers onto one color: $1$ way; onto two colors: $2^5-2=30$ ways. The possible $(|X|,|Y|)$ are $(1,1)$, with $6$ choices of colors, and $(1,2)$ or $(2,1)$, with $3$ choices each. The total is $6\cdot1\cdot1+3\cdot1\cdot30+3\cdot30\cdot1=\boxed{186}$.`
    },
    "p-lastface": {
      kind: "practice",
      answer: "2160",
      problem: String.raw`A die with four faces, numbered $1$ to $4$, is rolled seven times. In how many of the $4^7$ outcomes does the seventh roll show a number that has not appeared before and complete the set of all four numbers?`,
      solution: String.raw`The last roll is one of $4$ numbers. The first six rolls must avoid that number and show each of the other three at least once.

So the first six rolls are a distribution of $6$ distinguishable balls into $3$ boxes with no empty box. By part 1 of {{ref:singletons}} there are
$$3^6-3\cdot2^6+3\cdot1^6=729-192+3=540$$
of them, and the count is $4\cdot540=\boxed{2{,}160}$.`
    },
    "p-dice": {
      kind: "practice",
      title: "A number that appears once",
      answer: "7380",
      problem: String.raw`Six distinguishable dice are rolled. In how many of the $6^6$ outcomes does exactly one of the numbers $1,\dots,6$ appear exactly once?`,
      hints: [String.raw`The dice are the balls and the numbers are the boxes. What does it cost to mark $j$ numbers that each appear once?`],
      solution: String.raw`__Marked counts.__ By part 2 of {{ref:singletons}} with $n=k=6$, $T_j=\binom6j\cdot\frac{6!}{(6-j)!}\cdot(6-j)^{6-j}$:
$$T_1=112{,}500,\ T_2=115{,}200,\ T_3=64{,}800,$$
$$T_4=21{,}600,\ T_5=4{,}320,\ T_6=720.$$

__Exactly one.__ By part 3,
$$\begin{aligned}e_1&=T_1-2T_2+3T_3-4T_4+5T_5-6T_6\\&=\boxed{7{,}380}.\end{aligned}$$

__A check.__ Part 4 says no outcome has exactly five numbers appearing once, and indeed $T_5-6T_6=4{,}320-4{,}320=0$.`
    },
    "e-stress": {
      kind: "example",
      title: "No two-cycles",
      answer: "20",
      problem: String.raw`Among the permutations of $\{1,2,3,4,5\}$ with no two-cycle, how many have exactly $k$ fixed points, for $k=0,1,\dots,5$? In particular, how many have exactly two?`,
      solution: String.raw`__Marked counts.__ By part 1 of {{ref:cycles2}}, $M(i,j)=\frac{120}{i!\,j!\,2^j}$:

| | $i=0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---:|---:|---:|---:|---:|---:|
| $j=0$ | $120$ | $120$ | $60$ | $20$ | $5$ | $1$ |
| $j=1$ | $60$ | $60$ | $30$ | $10$ | | |
| $j=2$ | $15$ | $15$ | | | | |

__First inversion, in $j$.__ For each $i$, the triples with exactly no two-cycles number $N(i)=M(i,0)-M(i,1)+M(i,2)$: that is $75,75,30,10,5,1$. Now $N(i)$ counts permutations without two-cycles together with $i$ marked fixed points.

__Second inversion, in $i$.__ By part 2 of {{ref:marked}}, $e_a=\sum_{i\ge a}(-1)^{i-a}\binom iaN(i)$:
$$\begin{aligned}e_0&=75-75+30-10+5-1=24,\\e_1&=75-60+30-20+5=30,\\e_2&=30-30+30-10=\boxed{20},\end{aligned}$$
and $e_3=10-20+10=0$, $e_4=5-5=0$, $e_5=1$.

__Checks.__ The total is $24+30+20+1=75=N(0)$, the first moment $30+40+5=75=N(1)$. Three or four fixed points would leave two or one other elements, which must form a two-cycle or be fixed, so $e_3=e_4=0$ as found.`
    },
    "c-fix": {
      kind: "checkpoint",
      answer: "30",
      q: String.raw`Check $e_1$ in {{ref:e-stress}} directly: how many permutations of $\{1,\dots,5\}$ have exactly one fixed point and no two-cycle?`,
      solution: String.raw`The other four elements have no fixed point and no two-cycle, so they form a four-cycle: $3!=6$ ways. With $5$ choices of the fixed point, $\boxed{30}$. The direct count works here because only one cycle type remains; with more elements several types survive, and the double inversion organizes them.`
    },
    "e-hmmt13": {
      kind: "example",
      slug: "2013-hmmt-february-combinatorics-9",
      answer: "15*2013!",
      solution: String.raw`__Marked counts.__ For $j\le n$, the pairs ($\sigma$, set of $j$ fixed points of $\sigma$) number $\binom nj(n-j)!=\frac{n!}{j!}$. So $\sum_\sigma\binom{f(\sigma)}j=\frac{n!}{j!}$, that is
$$\sum_\sigma f(f-1)\cdots(f-j+1)=n!.$$

__The fourth power in falling powers.__ Expanding the right side shows
$$\begin{aligned}x^4&=x(x-1)(x-2)(x-3)+6x(x-1)(x-2)\\&\quad+7x(x-1)+x.\end{aligned}$$

__The sum.__ Each falling power sums to $n!=2013!$ over all permutations, so
$$\sum_\sigma f(\sigma)^4=(1+6+7+1)\cdot2013!=\boxed{15\cdot2013!}.$$
The distribution of $f$ was never needed: the marked counts are the moments in falling powers, and $1+6+7+1$ does not depend on $n$ once $n\ge4$.`
    },
    "p-2cyc": {
      kind: "practice",
      title: "One two-cycle, no fixed points",
      answer: "90",
      problem: String.raw`How many permutations of $\{1,\dots,6\}$ have no fixed point and exactly one two-cycle?`,
      solution: String.raw`By {{ref:cycles2}} with $n=6$, $a=0$, $b=1$:
$$\sum_{i\ge0}\sum_{j\ge1}(-1)^{i+j-1}\,j\,\frac{720}{i!\,j!\,2^j}.$$
Only $i+2j\le6$ contributes. For $j=1$ the terms over $i$ give $360\left(1-1+\frac12-\frac16+\frac1{24}\right)=135$; for $j=2$, $-180\left(1-1+\frac12\right)=-90$; for $j=3$, $45$. The sum is $135-90+45=90$. Directly: choose the two-cycle, $\binom62=15$ ways; the other four elements have no fixed point and no two-cycle, so they form a four-cycle, $6$ ways. Both give $\boxed{90}$; the formula is the check, and the direct count is shorter.`
    },
    "p-pumac13": {
      kind: "practice",
      slug: "2013-pumac-division-a-combinatorics-8",
      answer: "4274",
      hints: [String.raw`How many matches are there in all eight positions of the table together?`],
      solution: String.raw`Number the people and give each sushi the number of the person who likes it. An arrangement on the table, in one position, is a permutation of $\{0,1,\dots,7\}$, and its fixed points are the matches. The eight positions of the table form one class, so there are $\frac{8!}8=5040$ classes. In the eight positions together each person meets the favorite sushi exactly once, so the numbers of matches add up to $8$.

A class is bad if some position has at least four matches. Count the permutations with at least four fixed points:
- exactly $4$: $\binom84\cdot9=630$, since four elements have $9$ derangements;
- exactly $5$: $\binom85\cdot2=112$;
- exactly $6$: $\binom86\cdot1=28$;
- exactly $7$: none; all $8$: $1$.

The sum is $771$. A bad class contains one of these permutations, or two when two of its positions have four matches each. There cannot be more, because the matches add up to $8$.

__The classes with two.__ Let $F$ be the four fixed points of one of the two permutations. In the other position the remaining four people all have their sushi, so in the first position those four sushis are all shifted by the same amount $s\ne0$ around the table. The permutation maps the complement of $F$ to itself, so this set of four seats is closed under the shift by $s$. For $s=4$ it is two of the four pairs of opposite seats, $6$ choices. For $s=2$ and for $s=6$ it is the even seats or the odd seats, $2$ choices each. For odd $s$ the shift passes through all eight seats, so there is no such set. That makes $10$ permutations, two in each class, so $5$ classes.

So $771-5=766$ classes are bad, and $5040-766=\boxed{4274}$ are allowed.`
    },
    "p-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-combinatorics-9",
      answer: "16/45",
      solution: String.raw`__The process.__ Let person $i$ hold the badge of $\sigma(i)$. After one turn person $i$ holds the badge of $\sigma(\sigma(i))$, so after $t$ turns the permutation is $\sigma^{2^t}$. Everyone eventually has their own badge exactly when $\sigma^{2^t}$ is the identity for some $t$, that is, when every cycle length divides a power of $2$: lengths $1$, $2$ or $4$.

__Counting by cycle type.__ For six people:
- all fixed: $1$;
- one two-cycle: $15$; two: $45$; three: $15$;
- one four-cycle and two fixed points: $\binom64\cdot3!=90$;
- one four-cycle and one two-cycle: $90$.

The total is $256$, and the probability is $\frac{256}{720}=\boxed{\frac{16}{45}}$.`
    },
    "e-hmmt04": {
      kind: "example",
      slug: "2004-hmmt-february-combinatorics-2",
      answer: "21600",
      solution: String.raw`__The board.__ A marking is a permutation of the $8$ rows to the $8$ columns that avoids the four corner cells ({{ref:fig:corners}}). The corners lie in rows $1,8$ and columns $1,8$: they form a full $2\times2$ board, with $r_0=1$, $r_1=4$ and $r_2=2$ (the two diagonals).

__Inversion.__ By part 3 of {{ref:rook}},
$$\begin{aligned}8!-4\cdot7!+2\cdot6!&=40{,}320-20{,}160+1{,}440\\&=\boxed{21{,}600}.\end{aligned}$$`
    },
    "c-rook": {
      kind: "checkpoint",
      answer: "18",
      q: String.raw`What is $r_2$ for the full $3\times3$ board?`,
      solution: String.raw`Choose two rows and two columns, $\binom32^2=9$ ways, and match them, $2$ ways: $\boxed{18}$.`
    },
    "e-stair": {
      kind: "example",
      title: "A staircase of forbidden jobs",
      answer: "3",
      problem: String.raw`Four people are assigned four jobs, one each. Person $i$ may not take job $i$ or job $i+1$. How many assignments are allowed, and how many use exactly $h$ forbidden cells for each $h$?`,
      solution: String.raw`__The board.__ The forbidden cells are $(1,1),(1,2),(2,2),(2,3),(3,3),(3,4),(4,4)$ ({{ref:fig:stair}}). In this order each cell attacks the next, and no other pair attacks: a path of $7$ cells. Write $P_m$ for a path of $m$ such cells.

__Deletion.__ Delete the end cell $(4,4)$ by part 1 of {{ref:rook}}: without it the board is $P_6$; removing its row and column also removes $(3,4)$ and leaves $P_5$. In general $R_{P_m}=R_{P_{m-1}}+xR_{P_{m-2}}$, starting from $R_{P_1}=1+x$ and $R_{P_2}=1+2x$:
$$\begin{aligned}R_{P_3}&=1+3x+x^2,\\R_{P_4}&=1+4x+3x^2,\\R_{P_5}&=1+5x+6x^2+x^3,\\R_{P_6}&=1+6x+10x^2+4x^3,\\R_{P_7}&=1+7x+15x^2+10x^3+x^4.\end{aligned}$$

__Inversion.__ By part 3, the allowed assignments number $24-7\cdot6+15\cdot2-10\cdot1+1=\boxed3$. The exact counts are $e_1=42-60+30-4=8$, $e_2=30-30+6=6$, $e_3=10-4=6$ and $e_4=1$, and $3+8+6+6+1=24$.`
    },
    "p-amc07": {
      kind: "practice",
      slug: "2007-amc-10b-20",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`The count is $r_3$ of the full $5\times5$ board ({{ref:fig:blocks5}}): choose three rows and three columns, $\binom53^2=100$ ways, and match them in $3!$ ways. That is $600$, answer $\boxed{\text{(C)}}$.`
    },
    "p-blocks": {
      kind: "practice",
      title: "Two separate corners",
      answer: "4",
      problem: String.raw`How many permutations $\sigma$ of $\{1,2,3,4\}$ avoid the cells $(1,1),(1,2),(2,1)$ and $(3,3),(3,4),(4,3),(4,4)$, where the cell $(i,j)$ means $\sigma(i)=j$?`,
      solution: String.raw`The two groups of cells use rows $\{1,2\}$, columns $\{1,2\}$ and rows $\{3,4\}$, columns $\{3,4\}$, so by part 2 of {{ref:rook}} the rook polynomial is
$$\begin{aligned}&(1+3x+x^2)(1+4x+2x^2)\\&\quad=1+7x+15x^2+10x^3+2x^4.\end{aligned}$$
By part 3 the count is $24-42+30-10+2=\boxed4$ ({{ref:fig:p-blocks}}). The rook numbers agree with those of {{ref:e-stair}} except $r_4$, and the counts differ by exactly that.

{{fig:p-blocks}}`
    },
    "p-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-february-combinatorics-4",
      answer: "20736",
      hints: [String.raw`Which rows and columns are odd, and how many of the eight squares can lie in an odd row and an odd column?`],
      solution: String.raw`__Parities.__ Color so that a square is black when its row and column have different parities ({{ref:fig:checker}}; swapping the colors changes nothing below). The eight chosen squares form a permutation. Let $x$ be the number in odd rows and odd columns. The four odd rows then have $4-x$ squares in even columns, and the four odd columns have $4-x$ squares in even rows, so there are $2(4-x)$ black squares. Four black squares means $x=2$.

__Counting.__ Choose the two odd rows and two odd columns of the white squares there and match them: $\binom42^2\cdot2=72$. The other two odd rows go to two of the four even columns: $\binom42\cdot2=12$. The two unused odd columns take two of the even rows: $\binom42\cdot2=12$. The last two even rows and even columns match in $2$ ways. The count is $72\cdot12\cdot12\cdot2=\boxed{20{,}736}$.`
    },
    "c-pattern": {
      kind: "checkpoint",
      answer: "7",
      q: String.raw`In a $3\times3$ grid, how many cells must be red for two diagonal $2\times2$ squares (top left and bottom right) to be red at the same time?`,
      solution: String.raw`They share only the center cell, so $4+4-1=\boxed7$ cells ({{ref:fig:c-pattern}}). Two side-by-side squares share two cells and need only $6$: two pairs of squares of the same size have different intersections.

{{fig:c-pattern}}`
    },
    "e-aime01": {
      kind: "example",
      slug: "2001-aime-ii-9",
      answer: "929",
      solution: String.raw`__Events.__ Let $A_1,\dots,A_4$ be the colorings in which the four $2\times2$ squares are red ({{ref:fig:squares3}}). A set of squares forces the cells of its union to be red and leaves the others free.

__Marked counts by pattern.__ One square: $4$ cells, so $S_1=4\cdot2^5=128$. Two squares: four pairs are side by side (union $6$ cells) and two are diagonal (union $7$ cells), so by {{ref:pattern}} $S_2=4\cdot2^3+2\cdot2^2=40$. Any three squares cover $8$ cells: $S_3=4\cdot2=8$. All four cover the grid: $S_4=1$.

The colorings with no red $2\times2$ square number $512-128+40-8+1=417$, so the probability is $\frac{417}{512}$ and $m+n=\boxed{929}$. Treating all pairs alike would have used one size for both patterns and given a wrong $S_2$.`
    },
    "e-aime20": {
      kind: "example",
      slug: "2020-aime-ii-9",
      answer: "90",
      solution: String.raw`__Events.__ Number the five neighboring pairs of the old order ({{ref:fig:chairs}}): $AB,BC,CD,DE,EF$. Let $A_i$ be the new orders in which pair $i$ sits together.

__Pattern.__ For a set $J$ of pairs, the chosen pairs form runs of consecutive pairs, and a run of $r$ pairs glues $r+1$ people into a block that reads forwards or backwards. If $J$ has $j$ pairs in $b$ runs, there are $6-j$ units, so $\left|\bigcap_JA_i\right|=(6-j)!\,2^b$. The number of such $J$ is $\binom{j-1}{b-1}\binom{6-j}b$: split $j$ into $b$ run lengths, and place the runs among the $5-j$ unchosen pairs.

__Marked counts.__ By {{ref:pattern}}:
- $j=1$: $5\cdot120\cdot2=1{,}200$;
- $j=2$: $4\cdot24\cdot2+6\cdot24\cdot4=768$;
- $j=3$: $3\cdot6\cdot2+6\cdot6\cdot4+1\cdot6\cdot8=228$;
- $j=4$: $2\cdot2\cdot2+3\cdot2\cdot4=32$;
- $j=5$: $1\cdot1\cdot2=2$.

So the number of seatings is $720-1{,}200+768-228+32-2=\boxed{90}$.

__Why not the first violation.__ Counting by the first pair that sits together (C3.1.3) leaves a seating in which the later pairs are still restricted, so the remainder is not free; the marked counts have no such problem.`
    },
    "p-amc05ants": {
      kind: "practice", slug: "2005-amc-12b-25",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $4^6=4{,}096$ equally likely outcomes. In the ones we want, the ants arrive at six different vertices, so they form a permutation of the vertices. An ant cannot stay and cannot reach the opposite vertex. So we count the permutations in which no ant is sent to its own vertex or to the opposite one.

__The events.__ For each ant and each of its two forbidden vertices, take the event that the ant is sent there: $12$ events. Two events exclude each other if they have the same ant or the same vertex. If $j$ events are compatible, the other ants can be placed in $(6-j)!$ ways.

__The patterns.__ The vertices form three opposite pairs, and the forbidden choices of the two ants of a pair involve only the vertices of that pair. So the pattern of a set of events is the number of events that it has in each of the three pairs. One event in a pair can be chosen in $4$ ways, and two compatible events in $2$ ways (both ants stay, or they change places). The numbers $N_j$ of compatible sets are

- $N_1=3\cdot4=12$ and $N_2=3\cdot2+3\cdot4^2=54$;
- $N_3=6\cdot2\cdot4+4^3=112$ and $N_4=3\cdot2^2+3\cdot2\cdot4^2=108$;
- $N_5=3\cdot2^2\cdot4=48$ and $N_6=2^3=8$.

__The sum.__ The number of good permutations is
$$\begin{aligned}&720-12\cdot120+54\cdot24-112\cdot6\\&\quad+108\cdot2-48\cdot1+8\cdot1=80.\end{aligned}$$
The probability is $\frac{80}{4096}=\frac5{256}$: choice (A).`
    },
    "p-lines34": {
      kind: "practice",
      title: "No full row and no full column",
      answer: "2161",
      problem: String.raw`Each cell of a grid with $3$ rows and $4$ columns is colored black or white. How many colorings have no row and no column that is completely black?`,
      solution: String.raw`Take one event for each row and each column that is completely black, $7$ events in all. The pattern of a set of events is the pair $(i,j)$: how many rows and how many columns it contains. The chosen rows and columns are black, and the other $(3-i)(4-j)$ cells are free. By {{ref:pattern}} the count is
$$\sum_{i,j}(-1)^{i+j}\binom3i\binom4j2^{(3-i)(4-j)}.$$

For a fixed $i$, the sum over $j$ is $\left(2^{3-i}-1\right)^4$, by the binomial theorem. So the count is
$$\begin{aligned}7^4-3\cdot3^4+3\cdot1^4-0&=2401-243+3\\&=\boxed{2161}.\end{aligned}$$

The sum over $j$ has a direct meaning. When $i$ given rows are black, each of the $4$ columns can be completed in $2^{3-i}-1$ ways that leave it not completely black.`
    },
    "p-cmimc17c5": {
      kind: "practice",
      slug: "2017-cmimc-combinatorics-5",
      answer: "1773",
      hints: [String.raw`Two red triangles among only five red segments: how must they sit?`],
      solution: String.raw`__Events.__ There are $\binom{15}5=3{,}003$ colorings ({{ref:fig:k6}}). For each of the $\binom63=20$ triangles, let $A_t$ be the colorings in which its three sides are red: $\binom{12}2=66$ each, so $S_1=1{,}320$.

__Two triangles.__ Two red triangles need $5$ red segments only if they share a side (two disjoint ones need $6$). Pairs of triangles sharing a side: $15$ sides and $\binom42=6$ pairs of third vertices, so $90$ pairs, each forcing all five red segments: $S_2=90$. Three triangles need at least $6$ segments: $S_3=0$.

So the number is $3{,}003-1{,}320+90=\boxed{1{,}773}$. The pairs of triangles of the same size split by pattern, sharing a side or not, and only one pattern contributes.`
    },
    "r-onto": {
      kind: "practice",
      title: "Six books, three students",
      answer: "540",
      problem: String.raw`In how many ways can six different books be given to three students so that each student gets at least one book?`,
      solution: String.raw`By inclusion and exclusion over the students who get nothing, $3^6-3\cdot2^6+3\cdot1^6=729-192+3=\boxed{540}$.`
    },
    "r-237": {
      kind: "practice",
      title: "Exactly one of 2, 3, 7",
      answer: "49",
      problem: String.raw`How many integers from $1$ to $100$ are divisible by exactly one of $2$, $3$ and $7$?`,
      solution: String.raw`$S_1=50+33+14=97$, $S_2=16+7+4=27$ (multiples of $6$, $14$, $21$) and $S_3=2$ (multiples of $42$). So $e_1=S_1-2S_2+3S_3=97-54+6=\boxed{49}$.`
    },
    "r-env": {
      kind: "practice",
      title: "Three letters in the right envelopes",
      answer: "2464",
      problem: String.raw`Eight letters are put at random into their eight addressed envelopes, one in each. In how many of the $8!$ ways are exactly three letters in their own envelopes?`,
      solution: String.raw`Choose the three, $\binom83=56$ ways; the other five form a derangement, $D_5=44$ (C2.2.6). The count is $56\cdot44=\boxed{2{,}464}$.`
    },
    "r-hmmt05": {
      kind: "practice",
      slug: "2005-hmmt-february-combinatorics-4",
      answer: "216",
      solution: String.raw`The purple balls occupy one cell in each row and each column: a permutation, $4!=24$ ways. The green balls form another permutation that never uses the purple ball's column in any row, that is, a derangement relative to the purple one: $D_4=9$ ({{ref:fig:grid44}}). The count is $24\cdot9=\boxed{216}$.

{{fig:grid44}}`
    },
    "r-smt21": {
      kind: "practice",
      slug: "2021-smt-combinatorics-2",
      answer: "19",
      solution: String.raw`__Events.__ Let $A_1,A_2,A_3$ be the orders in which positions $1$ to $3$, $2$ to $4$ or $3$ to $5$ increase. Each has $\frac{120}6=20$ orders. $A_1\cap A_2$ and $A_2\cap A_3$ force four increasing positions: $5$ each. $A_1\cap A_3$ forces all five to increase: $1$, and so does the triple intersection.

Orders with some increasing run of three: $60-(5+5+1)+1=50$. The probability of none is $\frac{70}{120}=\frac7{12}$, and $m+n=\boxed{19}$. The pairs $A_1\cap A_2$ and $A_1\cap A_3$ have the same size as sets of events but different intersections.`
    },
    "r-aime21": {
      kind: "practice",
      slug: "2021-aime-ii-6",
      answer: "454",
      solution: String.raw`__The condition.__ With $x=|A\cap B|$, $a=|A|-x$ and $b=|B|-x$, the equation is $(x+a)(x+b)=x(x+a+b)$, that is $ab=0$: one set contains the other.

Pairs with $A\subseteq B$: each element is in both, in $B$ only, or in neither, $3^5=243$. The same for $B\subseteq A$. Both hold when $A=B$, $2^5=32$ pairs. So $243+243-32=\boxed{454}$.`
    },
    "r-bmt16": {
      kind: "practice",
      slug: "2016-bmt-discrete-math-4",
      answer: "56",
      solution: String.raw`__The pattern.__ Call the people $1,2,3$. Person $1$ gives $k$ socks to $2$ and $3-k$ to $3$; person $2$ gives $l$ to $3$ and $3-l$ to $1$; person $3$ gives $m$ to $1$ and $3-m$ to $2$. Person $1$ receives $(3-l)+m=3$, so $m=l$; person $2$ receives $k+(3-m)=3$, so $k=m$. So $k=l=m$.

For each $k$, each person chooses which $k$ of their socks go to the next person: $\binom3k^3$ ways. The total is $1+27+27+1=\boxed{56}$.`
    },
    "h-n7": {
      kind: "practice",
      title: "Every cycle at least three long",
      answer: "1140",
      problem: String.raw`How many permutations of $\{1,\dots,7\}$ have no fixed point and no two-cycle?`,
      hints: [String.raw`How many permutations have a given set of fixed points and a given set of disjoint two-cycles?`],
      solution: String.raw`__By marking.__ By {{ref:cycles2}} with $n=7$ and $a=b=0$, the count is $\sum_{i,j}(-1)^{i+j}\frac{5{,}040}{i!\,j!\,2^j}$ over $i+2j\le7$. For a fixed $j$ the sum over $i$ is $\frac{5{,}040}{j!\,2^j\,(7-2j)!}D_{7-2j}$, a derangement number times a constant: $1{,}854$, $924$, $210$ and $0$ for $j=0,1,2,3$. So the count is $1{,}854-924+210-0=\boxed{1{,}140}$.

__By cycle type, as a check.__ The cycles all have length at least $3$, so the type is a single seven-cycle ($6!=720$) or a four-cycle and a three-cycle ($\binom74\cdot3!\cdot2!=420$). The total is $720+420=1{,}140$. Here the cycle types are few and the direct count is shorter; the marking route does not depend on how many types there are.`
    },
    "h-smt19": {
      kind: "practice",
      slug: "2019-smt-discrete-9",
      answer: "1785",
      hints: [String.raw`How does "some row is one color and some column is one color" look as a product of two inclusion–exclusion sums, and which intersections appear in it?`],
      solution: String.raw`__Two unions at once.__ Let $R_i$ be the colorings with row $i$ one color and $C_j$ those with column $j$ one color ({{ref:fig:board3}} shows one that counts). A coloring is in some $R_i$ and some $C_j$ exactly when the product of the two inclusion–exclusion expansions is $1$, so the count is
$$\sum_{a\ge1}\sum_{b\ge1}(-1)^{a+b}\binom3a\binom3bN(a,b),$$
where $N(a,b)$ counts the colorings with $a$ given rows and $b$ given columns one color each.

__The pattern.__ When $a,b\ge1$, every chosen row meets every chosen column, so all the chosen lines have one common color. They cover $3a+3b-ab$ cells, so $N(a,b)=3\cdot3^{9-3a-3b+ab}$: for $(a,b)=(1,1),(1,2),(2,2),(1,3),(2,3),(3,3)$ this is $243,27,9,3,3,3$.

__The sum.__
$$\begin{aligned}&9\cdot243-2\cdot9\cdot27+9\cdot9\\&\quad+2\cdot3\cdot3-2\cdot3\cdot3+3=\boxed{1{,}785}.\end{aligned}$$

{{fig:board3}}`
    },
    "h-aime18": {
      kind: "practice",
      slug: "2018-aime-i-9",
      answer: "210",
      hints: [String.raw`If the pairs with sum $16$ and the pairs with sum $24$ are edges of two kinds, what shape does the graph on $1,\dots,20$ have?`],
      solution: String.raw`__The graph.__ Join $a$ and $16-a$ ($a=1,\dots,7$) by a $16$-edge and $b$ and $24-b$ ($b=4,\dots,11$) by a $24$-edge. Each number has at most one edge of each kind, so the graph is a union of paths in which the kinds alternate ({{ref:fig:paths}}): three paths of five numbers, one of three ($20,4,12$) and one edge ($8,16$). A set must contain an edge of each kind.

__Sets with two touching edges.__ A $16$-edge and a $24$-edge that share a number form a path of three numbers: $3+3+3+1=10$ such paths. Adding any of the $17$ other numbers gives a set, $170$ in all. A set is counted twice when it contains two such paths, that is, a path of four numbers: $2$ in each long path, $6$ in all. So $170-6=164$ sets.

__Sets with two separate edges.__ Otherwise the set is a $16$-edge and a $24$-edge with no common number. No edge can join them, since an edge touching both would have to be of neither kind. So the set has exactly these two edges and determines them: there are $7\cdot8-10=46$ such pairs.

The total is $164+46=\boxed{210}$.

{{fig:paths}}`
    },
    "h-aime11": {
      kind: "practice",
      slug: "2011-aime-ii-12",
      answer: "97",
      hints: [String.raw`When does a delegate fail the condition, and what does that say about the three delegates of that country?`],
      solution: String.raw`__The complement.__ A delegate has no neighbor from another country exactly when both neighbors are compatriots, that is, when the three delegates of that country sit together. So the condition fails exactly when some country's three delegates are consecutive ({{ref:fig:table9}}).

__Events by country.__ Count the $\frac{9!}{3!\,3!\,3!}=1{,}680$ assignments of countries to the nine labeled chairs. Country $X$ consecutive: $9$ positions for its block and $\binom63=20$ for the rest, so $180$, and $S_1=540$. Two countries consecutive: $9$ positions for the first block, and the second block is one of the $4$ runs of three among the other six chairs (a path of six): $36$, so $S_2=3\cdot36=108$. All three: the second block must be at an end of that path, $2$ ways: $S_3=18$.

The assignments in which every delegate qualifies number $1{,}680-540+108-18=1{,}230$, so the probability is $\frac{1{,}230}{1{,}680}=\frac{41}{56}$ and $m+n=\boxed{97}$.

{{fig:table9}}`
    }
  },
  review: { title: "Review Problems", items: ["r-onto", "r-237", "r-env", "r-hmmt05", "r-aime21", "r-smt21", "r-bmt16"] },
  challenge: { title: "Challenge Problems", items: ["h-n7", "h-smt19", "h-aime18", "h-aime11"] },
  marks: { hard: ["p-cmimc17", "p-pumac13", "h-aime18", "h-aime11"] }
};
