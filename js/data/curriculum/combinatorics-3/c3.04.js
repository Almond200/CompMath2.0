// Combinatorics & Probability III · curriculum/packets/C3.4.md and tools/curriculum/verify/c3_04.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.4"] = {
  title: "Restricted Distributions, Partitions and Lattice Paths",
  opening: {
    body: String.raw`Stars and bars with upper bounds (C2.7.1), the reflection principle (C2.7.2) and partitions (C2.8.4) each handle one restriction at a time. This chapter puts restrictions together: several caps of different sizes, a path between two walls, boxes that are identical only within a class. Each time, the first subtraction is easy, and the question is what it missed.

{{item:e-open}}

{{fig:open}}

{{item:c-open}}

The two subtractions in {{ref:e-open}} were enough only because no ten-step walk can reach both walls. Section 3 finds the terms that a longer walk needs. Before that, Section 1 groups caps of the same size, and Section 2 draws partitions as paths in a rectangle. Sections 4 and 5 count selections on a circle and selections with a prescribed sum, and Section 6 counts balls in boxes that are only partly identical.

### What you need

- Stars and bars with caps (C2.7.1) and inclusion–exclusion (C2.2.3).
- Lattice paths and the reflection principle (C2.7.2).
- Partitions and Ferrers diagrams (C2.8.4); set partitions and the four occupancy models (C2.7.7).
- Marked counts (C3.2.1), signed convolutions (C3.3.3) and switching tails (C3.3.5).`
  },
  sections: {
    "C3.4.1": {
      body: String.raw`### Caps of several sizes

Count the solutions of $x_1+\cdots+x_n=N$ in integers with $0\le x_i\le c_i$. Inclusion and exclusion over the events "$x_i\ge c_i+1$" (C2.7.1) gives one term for each set of variables that break their caps. When many caps are equal, the terms with the same number of violations from each group are equal, and they can be collected.

:::theorem caps | Caps of several sizes
1. The number of solutions of $x_1+\cdots+x_n=N$ with $0\le x_i\le c_i$ is

$$\sum_{J\subseteq\{1,\dots,n\}}(-1)^{|J|}\binom{N-\sum_{i\in J}(c_i+1)+n-1}{n-1},$$
where $\binom{M}{n-1}=0$ for $M<n-1$.

2. If the caps take the values $d_1,\dots,d_r$, with $m_t$ variables of cap $d_t$, the sum is

$$\begin{aligned}&\sum_{j_1,\dots,j_r}(-1)^{j_1+\cdots+j_r}\binom{m_1}{j_1}\cdots\binom{m_r}{j_r}\\&\qquad\cdot\binom{N-\sum_tj_t(d_t+1)+n-1}{n-1}.\end{aligned}$$
:::

__Proof.__ 1. For a set $J$, the solutions with $x_i\ge c_i+1$ for all $i\in J$ correspond, by subtracting $c_i+1$ from each such $x_i$, to the nonnegative solutions of a sum $N-\sum_J(c_i+1)$, of which there are $\binom{N-\sum_J(c_i+1)+n-1}{n-1}$ (C2.7.1). Inclusion and exclusion over these events (C2.2.3) gives the formula.

2. The term for $J$ depends only on how many members of $J$ come from each group, and there are $\binom{m_1}{j_1}\cdots\binom{m_r}{j_r}$ sets $J$ with $j_t$ members from group $t$. $\square$

A cap of $0$ needs no special case: the event $x_i\ge1$ removes every solution with $x_i>0$, and the formula returns the count with $x_i=0$.

{{item:e-hetero}}

{{item:c-group}}

{{item:c-zero}}

### Variables at their caps

Sometimes the question is how many variables sit exactly at their caps. Mark equalities instead of violations. Fix a set $J$ and set $x_i=c_i$ for $i\in J$; the other variables keep their caps and may also be at them. These marked counts are the $S_j$ of Section C3.2.1, and inverting them gives the exact counts.

{{item:e-sat}}

### Practice

{{item:p-dice}}

{{item:p-aime98}}

{{item:p-aime26}}

{{item:p-aime07}}`
    },
    "C3.4.2": {
      body: String.raw`### Partitions in a rectangle

A partition $\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_a\ge0$ with $\lambda_1\le b$ fits in an $a\times b$ rectangle: row $i$ holds $\lambda_i$ cells, left-justified, with row $1$ at the top. The edge between the cells of $\lambda$ and the rest of the rectangle is a lattice path from the bottom left corner to the top right corner, with $b$ steps east and $a$ steps north, and every such path arises from exactly one partition. So there are $\binom{a+b}a$ partitions in the rectangle. Let $p(a,b,N)$ be the number of them with $|\lambda|=N$, and let $G_{a,b}(q)=\sum_Np(a,b,N)q^N$, the __area polynomial__.

:::theorem box | Partitions in a rectangle
1. $G_{a,b}(q)=G_{a,b-1}(q)+q^bG_{a-1,b}(q)$ for $a,b\ge1$, with $G_{0,b}=G_{a,0}=1$.
2. $p(a,b,N)=p(a,b,ab-N)$.
3. The partitions of $N$ into exactly $k$ distinct positive parts correspond to the partitions of $N-\frac{k(k+1)}2$ into at most $k$ parts; with every part at most $b$, the second ones fit in a $k\times(b-k)$ rectangle.
:::

__Proof.__ 1. Either $\lambda_1<b$, and $\lambda$ fits in an $a\times(b-1)$ rectangle, or $\lambda_1=b$: removing the full first row leaves a partition in an $(a-1)\times b$ rectangle with $b$ fewer cells.

2. The cells of the rectangle outside $\lambda$, turned through a half turn, form a partition in the same rectangle, with $ab-N$ cells; doing it twice returns $\lambda$.

3. Subtract the staircase $(k,k-1,\dots,1)$: $\mu_i=\lambda_i-(k+1-i)$. Since $\lambda_i\ge\lambda_{i+1}+1$, the $\mu_i$ are nonincreasing and nonnegative, and adding the staircase back reverses the map. If $\lambda_1\le b$ then $\mu_1\le b-k$. $\square$

{{item:e-box}}

{{fig:box}}

{{item:c-comp}}

{{item:c-distinct}}

{{item:e-hmmt13}}

### Practice

{{item:p-umd}}

{{item:p-lehigh26}}

{{item:p-six47}}`
    },
    "C3.4.3": {
      body: String.raw`### Two walls

A walk of $n$ steps $\pm1$ starts at $a$ and must stay strictly between $0$ and $m$; reaching $0$ or $m$ ends it. Write $N_n(d)=\binom n{(n+d)/2}$ for the number of unrestricted walks of $n$ steps with displacement $d$ (zero when $n+d$ is odd or $|d|>n$). One reflection in each wall is not enough once a walk can reach both, as {{ref:c-open}} showed. The reflected starting points must be reflected again, without end.

:::theorem images | Walks between two walls
For $0<a,b<m$, the number of walks of $n$ steps $\pm1$ from $a$ to $b$ that stay in $1,\dots,m-1$ is
$$\begin{aligned}W_n(a,b)=\sum_{k\in\mathbb Z}\Bigl(&N_n(b-a-2km)\\&-N_n(b+a-2km)\Bigr).\end{aligned}$$
Only finitely many terms are nonzero: those with $|2km\pm a-b|\le n$.
:::

__Proof.__ Let $F_n(x)$ be the right side with $b$ replaced by $x$, for every integer $x$. Three facts determine $W_n$, and $F_n$ has all three.

- __The step rule.__ For $0<x<m$, $W_{n+1}(a,x)=W_n(a,x-1)+W_n(a,x+1)$, where a value at $0$ or $m$ counts $0$. Each term $N_n(x-c)$ satisfies $N_{n+1}(x-c)=N_n(x-1-c)+N_n(x+1-c)$, so $F$ satisfies the same rule at every $x$.
- __The walls.__ $W_n$ is $0$ at $x=0$ and $x=m$. The terms of $F_n(0)$ cancel in pairs, $N_n(-a-2km)$ against $N_n(a-2km)$ after replacing $k$ by $-k$ (and $N_n(-d)=N_n(d)$); similarly at $x=m$, pairing $k$ with $1-k$.
- __The start.__ $W_0(a,x)$ is $1$ at $x=a$ and $0$ at the other $x$ between the walls; in $F_0(x)$ a term is nonzero only when $x$ equals an image $a+2km$ or $-a+2km$, and of all the images only $a$ itself lies strictly between $0$ and $m$.

So $F_n(x)=W_n(a,x)$ for $0<x<m$ by induction on $n$. $\square$

The terms come in a clear pattern: the start $a$ has images $a+2km$ counted with $+$ and $-a+2km$ counted with $-$. A short walk sees only the nearest images, and a longer one needs the next ones. Two remarks complete the picture. A walk from $a$ to $b$ needs $n\equiv b-a\pmod2$; otherwise every term is $0$. And a walk starting on a wall ($a=0$) is over before it begins: the formula gives $0$ because the $+$ and $-$ terms coincide.

{{item:e-twelve}}

{{fig:images}}

{{item:c-images}}

### Practice

{{item:p-gamble}}

{{item:p-own-lines}}

{{item:p-long}}`
    },
    "C3.4.4": {
      body: String.raw`### Selections on a circle

Choose $k$ of the $n$ seats of a round table so that between any two chosen seats that are next to each other in the circle there are at least $g$ unchosen seats. In a row, the staircase of Section 2 removes the gaps; on a circle there is no first seat. Mark one of the chosen seats to make one.

:::theorem cyclic | Gapped selections on a circle
For $1\le k$ and $n\ge k(g+1)$, the number of $k$-element sets of seats of an $n$-cycle with at least $g$ unchosen seats in each gap is
$$\frac nk\binom{n-kg-1}{k-1}=\frac n{n-kg}\binom{n-kg}k.$$
For $k=0$ there is one set, the empty one.
:::

__Proof.__ Count pairs (set, marked chosen seat). Put the mark on any of the $n$ seats; going round from it, the $k$ gaps $h_1,\dots,h_k\ge g$ have sum $n-k$, which is a composition of $n-k-kg$ into $k$ nonnegative parts after subtracting $g$ from each: $\binom{n-k-kg+k-1}{k-1}=\binom{n-kg-1}{k-1}$ ways. Each set has exactly $k$ chosen seats to mark, so it is counted $k$ times, whatever symmetry it has. Divide by $k$. $\square$

The division is by the number of marks, not by the number of rotations, so it is valid even for a set that looks the same after a rotation. Prescribing a gap changes the count: if one gap must have a given size, mark the chosen seat at the start of that gap; when exactly one gap has that size, each set has exactly one such seat, and there is nothing to divide.

{{item:e-hmmt06}}

{{fig:handouts}}

{{item:c-period}}

### Practice

{{item:p-circ}}

{{item:p-onegap}}

{{item:p-aime09}}

{{item:p-aime23}}

{{item:p-amc06}}`
    },
    "C3.4.5": {
      body: String.raw`### Sums of selected positions

The sum of the elements of a set is a statistic, like the area of a partition, and the staircase of Section 2 turns one into the other.

:::theorem sums | Sums of positions as areas
1. The $k$-element subsets $\{s_1<\cdots<s_k\}$ of $\{1,\dots,n\}$ with sum $s$ correspond to the partitions of $s-\frac{k(k+1)}2$ in a $k\times(n-k)$ rectangle, by $\lambda_{k+1-i}=s_i-i$.
2. Their number equals the number with sum $k(n+1)-s$.
3. If no two of the $s_i$ may be consecutive, subtract $1,3,5,\dots,2k-1$ instead: the shift is $k^2$ and the rectangle is $k\times(n-2k+1)$.
4. With $c(n,k,s)$ the number in part 1, $c(n,k,s)=c(n-1,k,s)+c(n-1,k-1,s-n)$, by whether $n$ is chosen.
:::

__Proof.__ 1. The numbers $s_i-i$ are nondecreasing in $i$ and lie between $0$ and $n-k$, and their sum is $s-\frac{k(k+1)}2$; adding $i$ back reverses the map.

2. Replace each $s_i$ by $n+1-s_i$. In the picture of Section 2, this is the half turn of {{ref:box}}, part 2.

3. With $s_{i+1}\ge s_i+2$, the numbers $s_i-(2i-1)$ are nondecreasing, between $0$ and $n-2k+1$, with sum $s-k^2$.

4. The sets without $n$ are counted by $c(n-1,k,s)$, and removing $n$ from the others leaves a $(k-1)$-element subset of $\{1,\dots,n-1\}$ with sum $s-n$. $\square$

So $\sum_S q^{\text{sum}(S)}$ over the $k$-element subsets is $q^{k(k+1)/2}G_{k,n-k}(q)$. Setting $q=-1$ counts the sets by the parity of their sum, as in Section C3.3.3; whether the parity of the sum is that of the area depends on the parity of the shift.

{{item:e-sum}}

{{fig:area}}

{{item:e-cmimc21}}

{{item:c-shift}}

### Practice

{{item:p-complement}}

{{item:p-sep}}

{{item:p-duke}}`
    },
    "C3.4.6": {
      body: String.raw`### Boxes that are only partly alike

"Identical boxes" in a problem are rarely all alike: two red boxes may be identical to each other but not to a blue one, or two boxes may share a color but not a capacity. The rule is to treat boxes as identical exactly when they share every restriction, to group them into classes accordingly, and to count each class on its own terms.

- __Identical balls.__ Within a class of identical boxes, an occupancy is a partition (with at most as many parts as boxes, and each part at most the common cap). Across classes, distribute the balls among the classes by a composition and multiply.
- __Distinct balls.__ Count the labeled assignments, then correct for the symmetries that permute identical boxes. An assignment fixed by a swap of two identical boxes is one where they receive the same set, which for distinct balls means that both are empty. So the counts of labeled assignments are not divided evenly: count the assignments by their pattern of equal occupancies, empty boxes included, and divide each pattern by the permutations of its equal boxes.

{{item:e-classes}}

{{item:e-aime16}}

{{item:c-empty}}

### Practice

{{item:p-red}}

{{item:p-groups9}}

{{item:p-hmmt06}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Caps.__ Inclusion and exclusion over violations, with equal caps collected by binomial coefficients; marking equalities and inverting counts the variables at their caps; a cap of $0$ needs no special case.
- __Rectangles.__ Partitions in an $a\times b$ rectangle are lattice paths; the area polynomial satisfies $G_{a,b}=G_{a,b-1}+q^bG_{a-1,b}$, is symmetric, and distinct parts reduce to it by a staircase.
- __Two walls.__ Walks between walls at $0$ and $m$ are counted by the images $a+2km$ with $+$ and $-a+2km$ with $-$; a longer walk needs more of them.
- __Circles.__ Mark a chosen seat, compose the slack, and divide by the number of marks; a prescribed gap gives a unique mark.
- __Sums.__ A sum of positions is an area after a staircase; complements reflect it, and a separation condition changes the staircase.
- __Partly identical boxes.__ Boxes are identical only when they share every restriction; equal occupancies, empty boxes included, decide the division.

### Signals to look for

- Variables with upper bounds, many of them equal: inclusion and exclusion over the violations, with equal caps grouped.
- Partitions with at most $a$ parts, each at most $b$, or a sum of chosen positions: a lattice path in a rectangle and the area under it.
- A walk that must stay strictly between two levels: alternating images at $a+2km$ and $-a+2km$.
- Seats chosen around a round table with gaps: mark a chosen seat, then divide by the number of marks.
- Identical boxes that differ in color or capacity: boxes are identical only when they share every restriction.

### Where this goes next

Chapter C3.5 brings the walk back without walls and counts it with states and recurrences. Chapter C3.6 brings back the area polynomial as a generating function.

### Reference cards

- [[stars-bars-upper-bound]] Solutions with caps, by inclusion and exclusion.
- [[partitions]] Partitions and their restrictions.
- [[grid-paths]] Shortest paths in a grid.
- [[reflection-principle]] Reflecting a walk at a wall.
- [[non-adjacent-selection]] Selections with gaps, in a row and on a circle.
- [[uniform-overcount]] Dividing by a constant number of marks.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Between two walls",
      answer: "162",
      problem: String.raw`A walk takes $10$ steps, each $+1$ or $-1$, from $0$ back to $0$, and must stay between $-2$ and $2$ inclusive. How many such walks are there?`,
      solution: String.raw`__All walks.__ There are $\binom{10}5=252$ walks from $0$ to $0$.

__One wall at a time.__ A walk that leaves the band reaches $3$ or $-3$. Reflecting the part after the first visit to $3$ (C2.7.2), the walks that reach $3$ correspond to the walks from $0$ to $6$, of which there are $\binom{10}2=45$; by symmetry $45$ walks reach $-3$ ({{ref:fig:open}}).

__Both walls.__ A walk that reaches both $3$ and $-3$ and returns to $0$ needs at least $3+6+3=12$ steps, so no ten-step walk does. The two bad sets do not overlap, and the count is $252-2\cdot45=\boxed{162}$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`Repeat {{ref:e-open}} with $12$ steps. How many twelve-step walks from $0$ to $0$ reach both $3$ and $-3$?`,
      solution: String.raw`Such a walk needs at least $3+6+3=12$ steps, so it uses them all: three steps up, six down and three up, or the reverse. There are $\boxed2$, and $924-2\cdot220=484$ is wrong by exactly these two walks, each subtracted twice and never added back.`
    },
    "e-hetero": {
      kind: "example",
      title: "Two kinds of cap",
      answer: "33",
      problem: String.raw`How many solutions in nonnegative integers does $x_1+x_2+x_3+x_4=12$ have with $x_1,x_2\le3$ and $x_3,x_4\le5$?`,
      solution: String.raw`__The groups.__ Two variables have cap $3$ (a violation subtracts $4$) and two have cap $5$ (a violation subtracts $6$). By {{ref:caps}}, part 2, with $j$ violations among the first pair and $l$ among the second,
$$\sum_{j,l}(-1)^{j+l}\binom2j\binom2l\binom{15-4j-6l}3.$$

__The terms.__ $(j,l)=(0,0)$: $\binom{15}3=455$. $(1,0)$: $-2\binom{11}3=-330$. $(2,0)$: $\binom73=35$. $(0,1)$: $-2\binom93=-168$. $(1,1)$: $4\binom53=40$. $(0,2)$: $\binom33=1$. The other terms vanish. The count is $455-330+35-168+40+1=\boxed{33}$.`
    },
    "c-group": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In {{ref:e-hetero}}, what is the term for the sets $J$ that contain exactly one of $x_1,x_2$ and exactly one of $x_3,x_4$?`,
      choices: [String.raw`$+\binom53$`, String.raw`$+4\binom53$`, String.raw`$-4\binom53$`, String.raw`$+2\binom53$`],
      solution: String.raw`(B). There are $2\cdot2=4$ such sets, each with two violations (sign $+$) and the same count $\binom{12-4-6+3}3=\binom53$. (A) counts one set, (C) uses the sign of one violation, and (D) counts the choice in one group only.`
    },
    "c-zero": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Use {{ref:caps}} to count the solutions of $x_1+x_2+x_3=5$ with $x_1\le0$ and $x_2,x_3\le5$, and check the answer directly.`,
      solution: String.raw`The terms are $\binom72=21$, minus $\binom62=15$ for $x_1\ge1$; the caps $5$ cannot be broken. So $\boxed6$, which is the number of solutions of $x_2+x_3=5$.`
    },
    "e-sat": {
      kind: "example",
      title: "Variables at their caps",
      answer: "12",
      problem: String.raw`Among the solutions of $x_1+x_2+x_3+x_4=12$ with $0\le x_i\le4$, how many have exactly one $x_i$ equal to $4$?`,
      solution: String.raw`__Marked counts.__ Let $f(m,t)$ be the number of solutions of a sum $t$ in $m$ variables between $0$ and $4$. Then $f(3,8)=\binom{10}2-3\binom52=15$, $f(2,4)=5$ and $f(1,0)=1$. Setting a chosen set of $j$ variables equal to $4$ and letting the others be anything allowed gives
$$\begin{aligned}S_1&=4f(3,8)=60,&S_2&=6f(2,4)=30,\\S_3&=4f(1,0)=4,&S_4&=0.\end{aligned}$$

__Inversion.__ Marked counts determine the exact ones (C3.2.1): the number with exactly one variable at $4$ is
$$S_1-2S_2+3S_3-4S_4=60-60+12-0=\boxed{12}.$$
Directly: one variable is $4$ and the other three, each at most $3$, sum to $8$; the only patterns are $(3,3,2)$ in some order, so $4\cdot3=12$.`
    },
    "p-dice": {
      kind: "practice",
      title: "Five dice",
      answer: "651",
      problem: String.raw`Five ordinary dice are rolled. In how many of the $6^5$ outcomes is the total $20$?`,
      solution: String.raw`Write each die as $1+x_i$ with $0\le x_i\le5$: then $\sum x_i=15$. By {{ref:caps}} with five caps of $5$,
$$\begin{aligned}&\binom{19}4-5\binom{13}4+10\binom74\\&\quad=3{,}876-3{,}575+350=\boxed{651}.\end{aligned}$$`
    },
    "p-aime98": {
      kind: "practice",
      slug: "1998-aime-7",
      answer: "196",
      solution: String.raw`Write $x_i=2y_i+1$ with $y_i\ge0$: then $y_1+y_2+y_3+y_4=47$, with $\binom{50}3=19{,}600$ solutions. So $\frac n{100}=\boxed{196}$.`
    },
    "p-aime26": {
      kind: "practice",
      slug: "2026-aime-i-2",
      answer: "62",
      solution: String.raw`__The half.__ A palindrome is determined by its first half. If it has $2h$ digits, the digit sum is twice the sum of the first $h$ digits, which is even, so it cannot be $13$. If it has $2h+1$ digits $d_1,\dots,d_h,e,d_h,\dots,d_1$, the sum is $2(d_1+\cdots+d_h)+e=13$, with every digit between $1$ and $9$; $e$ is odd.

__By the middle digit.__ For $e=13-2t$ the first half has sum $t$ in $h\ge0$ digits from $1$ to $9$, and $t=2,3,4,5,6$ for $e=9,7,5,3,1$ ($t=0$ would need $e=13$). With the cap $9$ irrelevant for $t\le6$, the number of ordered digit lists of sum $t$ is the number of compositions of $t$, $2^{t-1}$. So the count is $2+4+8+16+32=\boxed{62}$.`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-ii-2",
      answer: "200",
      solution: String.raw`Write $b=ab'$ and $c=ac'$: then $a(1+b'+c')=100$, so $a$ divides $100$ and $b'+c'=\frac{100}a-1$ with $b',c'\ge1$, which has $\frac{100}a-2$ solutions. Over the divisors $a=1,2,4,5,10,20,25,50,100$ this gives $98+48+23+18+8+3+2+0=\boxed{200}$; for $a=100$ the equation $b'+c'=0$ has no solutions.`
    },
    "e-box": {
      kind: "example",
      title: "Partitions in a three by three square",
      answer: "3",
      problem: String.raw`How many partitions of $6$ have at most $3$ parts, each at most $3$? Find the whole area polynomial $G_{3,3}(q)$.`,
      solution: String.raw`__The recursion.__ By {{ref:box}}, part 1, starting from $G_{a,1}=1+q+\cdots+q^a$:
$$G_{2,2}=G_{2,1}+q^2G_{1,2}=1+q+2q^2+q^3+q^4,$$
$$\begin{aligned}G_{2,3}&=G_{2,2}+q^3G_{1,3}\\&=1+q+2q^2+2q^3+2q^4+q^5+q^6,\end{aligned}$$
and with $G_{3,2}=G_{2,3}$ (transpose the partitions),
$$\begin{aligned}G_{3,3}&=G_{3,2}+q^3G_{2,3}\\&=1+q+2q^2+3q^3+3q^4+3q^5\\&\quad+3q^6+2q^7+q^8+q^9.\end{aligned}$$

__The answer.__ The coefficient of $q^6$ is $\boxed3$: the partitions $3+3$, $3+2+1$ and $2+2+2$ ({{ref:fig:box}}). The coefficients add up to $20=\binom63$ and read the same backwards, as part 2 says.`
    },
    "c-comp": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`How many partitions of $7$ have at most $3$ parts, each at most $3$? Use the symmetry of {{ref:box}}, part 2, rather than a list.`,
      solution: String.raw`$p(3,3,7)=p(3,3,2)=\boxed2$: the partitions $2$ and $1+1$. Their complements in the square are $3+3+1$ and $3+2+2$.`
    },
    "c-distinct": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`How many partitions of $15$ into exactly $4$ distinct positive parts are there?`,
      solution: String.raw`Subtracting the staircase $(4,3,2,1)$ leaves the partitions of $15-10=5$ into at most $4$ parts ({{ref:box}}, part 3): all $7$ partitions of $5$ except $1+1+1+1+1$, so $\boxed6$.`
    },
    "e-hmmt13": {
      kind: "example",
      slug: "2013-hmmt-november-general-10",
      answer: "choose(4025,2013)",
      solution: String.raw`__The condition.__ Taking $j=i+1$ gives $f(i+1)<f(i)+1$, that is, $f(i+1)\le f(i)$. Conversely, if $f$ is nonincreasing then $f(j)\le f(i)<f(i)+j-i$ for all $i<j$. So the functions are the nonincreasing ones.

__A path.__ The values $f(1)\ge\cdots\ge f(2013)$, each between $1$ and $2013$, are the parts $f(i)-1\le2012$ of a partition in a $2013\times2012$ rectangle, with zero parts allowed. By the path picture there are $\binom{2013+2012}{2013}=\boxed{\binom{4025}{2013}}$.`
    },
    "p-six47": {
      kind: "practice",
      answer: "28",
      problem: String.raw`In how many ways can six different numbers be chosen from $1,2,\dots,12$ so that their sum is $47$?`,
      solution: String.raw`__Remove the staircase.__ By part 3 of {{ref:box}} with $k=6$ and $b=12$, subtracting $6,5,4,3,2,1$ from the chosen numbers in decreasing order leaves a partition of $47-21=26$ that fits in a $6\times6$ rectangle.

__Take the complement.__ By part 2, $p(6,6,26)=p(6,6,36-26)=p(6,6,10)$. So we count the partitions of $10$ with at most $6$ parts, each at most $6$.

__Count.__ There are $42$ partitions of $10$. If the largest part is $7$, $8$, $9$ or $10$, the rest is any partition of $3$, $2$, $1$ or $0$, which gives $3+2+1+1=7$ partitions to take away. Reflecting the diagram, as many have more than $6$ parts. No partition is taken away twice, because a part of at least $7$ and six more parts add up to at least $13$. The count is $42-7-7=\boxed{28}$.`
    },
    "p-lehigh26": {
      kind: "practice",
      slug: "2026-lehigh-math-contest-13",
      answer: "60",
      hints: [String.raw`A choice of $0$, $1$, $2$ or $3$ equal weights is the same as a choice of two binary digits.`],
      solution: String.raw`We count the partitions of $263$ into powers of $2$ up to $64$, with each part used at most $3$ times. Let $a_n$ be the number of weights $2^n$ that are used, so $0\le a_n\le3$.

Every number from $0$ to $3$ is $x_n+2y_n$ for exactly one pair of binary digits $x_n,y_n$. So
$$\begin{gathered}263=\sum_{n=0}^6a_n2^n=X+2Y,\\X=\sum x_n2^n,\quad Y=\sum y_n2^n.\end{gathered}$$
As the digits vary, $X$ and $Y$ each take every value from $0$ to $127$ exactly once. We need $0\le263-2Y\le127$, so $68\le Y\le131$, and also $Y\le127$. This leaves $127-68+1=\boxed{60}$ ways.`
    },
    "p-umd": {
      kind: "practice",
      slug: "2011-umd-hsmc-part-i-22",
      answer: "B",
      choices: [String.raw`$82750$`, String.raw`$83000$`, String.raw`$83250$`, String.raw`$498000$`, String.raw`$499500$`],
      solution: String.raw`__Labeled first.__ The ordered triples of positive integers with sum $1001$ number $\binom{1000}2=499500$. Those with two equal entries have the form $(a,a,1001-2a)$ in some order, with $1\le a\le500$; all three are never equal, since $3\nmid1001$, so there are $3\cdot500=1500$ of them.

__Divide.__ The other $498000$ ordered triples have distinct entries, and each set $\{a<b<c\}$ appears in $6$ orders: $83000$, choice $\boxed{\text{B}}$. Equivalently, by {{ref:box}}, part 3, these are the partitions of $1001-6=995$ into at most $3$ parts.`
    },
    "e-twelve": {
      kind: "example",
      title: "Twelve steps between two walls",
      answer: "486",
      problem: String.raw`How many walks of $12$ steps $\pm1$ from $0$ to $0$ stay between $-2$ and $2$ inclusive?`,
      solution: String.raw`__Move the walls.__ Add $3$: walks from $3$ to $3$ that stay strictly between the walls $0$ and $6$. By {{ref:images}} with $a=b=3$ and $m=6$, the terms are $N_{12}(-12k)-N_{12}(6-12k)$ ({{ref:fig:images}}).

__The terms.__ $k=0$: $\binom{12}6-\binom{12}9=924-220$. $k=1$: $N_{12}(-12)-N_{12}(-6)=1-220$. $k=-1$: $N_{12}(12)-N_{12}(18)=1-0$. Every other term is $0$. The count is
$$924-220-220+1+1=\boxed{486}.$$
The two images at distance $12$ add back the two walks of {{ref:c-open}}.`
    },
    "c-images": {
      kind: "checkpoint",
      answer: "121",
      q: String.raw`How many walks of $11$ steps $\pm1$ from $1$ to $4$ stay in $1,2,3,4,5$?`,
      solution: String.raw`The walls are $0$ and $6$, with $a=1$, $b=4$. The nonzero terms of {{ref:images}} are $N_{11}(3)-N_{11}(5)=330-165$ for $k=0$ and $N_{11}(-9)-N_{11}(-7)=11-55$ for $k=1$. The count is $330-165+11-55=\boxed{121}$. The second pair of terms corrects for the walks that would reach both walls.`
    },
    "p-own-lines": {
      kind: "practice",
      title: "Paths between two lines",
      answer: "1093",
      problem: String.raw`How many lattice paths from $(0,0)$ to $(8,6)$, with steps one unit right or up, stay strictly between the lines $y=x+2$ and $y=x-4$?`,
      solution: String.raw`Follow $d=x-y+2$. A step to the right adds $1$ and a step up subtracts $1$. The path starts at $d=2$, ends at $d=4$, has $14$ steps, and must keep $0<d<6$.

In {{ref:images}} take $a=2$, $b=4$, $m=6$ and $n=14$:
- the terms $N_{14}(2-12k)$ with a plus sign: $N_{14}(2)+N_{14}(-10)+N_{14}(14)=\binom{14}8+\binom{14}2+1=3003+91+1=3095$;
- the terms $N_{14}(6-12k)$ with a minus sign: $N_{14}(6)+N_{14}(-6)=2\binom{14}4=2002$.

The number of paths is $3095-2002=\boxed{1093}$.`
    },
    "p-gamble": {
      kind: "practice",
      title: "A gambler between two limits",
      answer: "34",
      problem: String.raw`A gambler starts with $2$ dollars and bets $1$ dollar at a time, winning or losing each bet. Play stops if the gambler reaches $0$ or $5$ dollars. In how many of the $2^8$ sequences of wins and losses of length $8$ is play still going after the eighth bet, with $2$ dollars in hand?`,
      solution: String.raw`By {{ref:images}} with $a=b=2$, $m=5$ and $n=8$, the nonzero terms are $N_8(0)-N_8(4)=70-28$ and, for $k=1$, $-N_8(-6)=-8$. The count is $70-28-8=\boxed{34}$.`
    },
    "p-long": {
      kind: "practice",
      title: "Fourteen steps",
      answer: "1458",
      problem: String.raw`How many walks of $14$ steps $\pm1$ from $0$ to $0$ stay between $-2$ and $2$ inclusive?`,
      solution: String.raw`As in {{ref:e-twelve}}, with $n=14$: $N_{14}(0)-2N_{14}(6)+2N_{14}(12)-2N_{14}(18)=3{,}432-2\cdot1{,}001+2\cdot14-0=\boxed{1{,}458}$.`
    },
    "e-hmmt06": {
      kind: "example",
      slug: "2006-hmmt-february-combinatorics-5",
      answer: "125",
      solution: String.raw`__The gaps.__ Mark the six freshmen with handouts. A freshman without one can read a neighbor's exactly when the run of freshmen without handouts containing them has length at most $2$. So the condition is that each of the six gaps between consecutive handouts, around the circle, has size $0$, $1$ or $2$ ({{ref:fig:handouts}}).

__Mark and compose.__ Count pairs (distribution, marked freshman with a handout). Put the mark on any of the $15$ seats; reading the gaps clockwise from it gives $h_1+\cdots+h_6=9$ with $0\le h_i\le2$, which by {{ref:caps}} has
$$\begin{aligned}&\binom{14}5-6\binom{11}5+15\binom85-20\binom55\\&\quad=2{,}002-2{,}772+840-20=50\end{aligned}$$
solutions.

__Divide by the marks.__ Each distribution has six marks, so the count is $\frac{15\cdot50}6=\boxed{125}$.`
    },
    "c-period": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`Use {{ref:cyclic}} to count the $2$-element sets of seats of a $6$-cycle with at least $2$ unchosen seats in each gap, and check by listing.`,
      solution: String.raw`$\frac62\binom{6-4-1}1=\boxed3$: the opposite pairs $\{1,4\}$, $\{2,5\}$, $\{3,6\}$. Each looks the same after a half turn, but the division is by the $2$ marks, which every set has.`
    },
    "p-circ": {
      kind: "practice",
      title: "No two neighbors at a round table",
      answer: "105",
      problem: String.raw`In how many ways can $4$ of the $12$ seats at a round table be chosen so that no two chosen seats are next to each other?`,
      solution: String.raw`{{ref:cyclic}} with $n=12$, $k=4$, $g=1$: $\frac{12}4\binom{7}3=3\cdot35=\boxed{105}$. {{ref:fig:circ12}} shows one of the choices.

{{fig:circ12}}`
    },
    "p-onegap": {
      kind: "practice",
      title: "One short gap",
      answer: "36",
      problem: String.raw`How many $4$-element sets of seats at a round table of $12$ have exactly one gap of exactly one unchosen seat, and at least two unchosen seats in each other gap?`,
      solution: String.raw`Mark the chosen seat at the start (clockwise) of the short gap: each set has exactly one such seat, so no division is needed. Place the mark ($12$ ways); the other three gaps are at least $2$ and sum to $12-4-1=7$, so after subtracting $2$ from each they are a composition of $1$ into three nonnegative parts, $3$ ways. The count is $12\cdot3=\boxed{36}$. {{ref:fig:onegap}} shows one of the sets, with the mark.

{{fig:onegap}}`
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-ii-6",
      answer: "750",
      solution: String.raw`The $5$-element subsets of $\{1,\dots,14\}$ with no two consecutive correspond, by subtracting the staircase $0,1,2,3,4$, to the $5$-element subsets of $\{1,\dots,10\}$: $\binom{10}5=252$. So $m=\binom{14}5-252=2002-252=1750$, and the remainder is $\boxed{750}$.`
    },
    "p-aime23": {
      kind: "practice",
      slug: "2023-aime-i-11",
      answer: "235",
      solution: String.raw`__Compress the pair.__ In a subset with exactly one consecutive pair $\{p,p+1\}$, merge the pair into one element $p$ and shift every larger element down by one. The result is a subset of $\{1,\dots,9\}$ with no two consecutive elements and one marked element; expanding the marked element back reverses the map.

__Count.__ A $j$-element subset of $\{1,\dots,9\}$ without neighbors, with a marked element, can be chosen in $j\binom{10-j}j$ ways. Over $j=1,\dots,5$: $9+56+105+60+5=\boxed{235}$.`
    },
    "p-amc06": {
      kind: "practice",
      slug: "2006-amc-12a-25",
      answer: "E",
      choices: [String.raw`$277$`, String.raw`$311$`, String.raw`$376$`, String.raw`$377$`, String.raw`$405$`],
      solution: String.raw`A set with $k$ elements is a $k$-element subset of $\{k,\dots,15\}$, a row of $16-k$ numbers, with no two consecutive: $\binom{17-2k}k$ by the staircase. Over $k=1,\dots,5$ this is $15+78+165+126+21=405$, choice $\boxed{\text{E}}$.`
    },
    "e-sum": {
      kind: "example",
      title: "Three numbers with sum fifteen",
      answer: "10",
      problem: String.raw`How many $3$-element subsets of $\{1,\dots,10\}$ have sum $15$?`,
      solution: String.raw`By {{ref:sums}}, part 1, they correspond to the partitions of $15-6=9$ in a $3\times7$ rectangle ({{ref:fig:area}}). The partitions of $9$ into at most $3$ parts, each at most $7$, are $7+2$, $7+1+1$, $6+3$, $6+2+1$, $5+4$, $5+3+1$, $5+2+2$, $4+4+1$, $4+3+2$ and $3+3+3$: $\boxed{10}$. For example $5+3+1$ comes from $\{1+1,3+2,5+3\}=\{2,5,8\}$.`
    },
    "e-cmimc21": {
      kind: "example",
      slug: "2021-cmimc-combinatorics-and-computer-science-division-1-7",
      answer: "(choose(32,16)+choose(16,8))/2",
      solution: String.raw`__A subset.__ Add $i$ to $a_i$: the numbers $a_i+i$ are strictly increasing between $1$ and $32$, a $16$-element subset of $\{1,\dots,32\}$, and every such subset arises once. The sum changes by $1+2+\cdots+16=136$, which is even, so the tuple has even sum exactly when the subset does.

__Signed and unsigned.__ There are $\binom{32}{16}$ subsets. Counted with the sign $(-1)^{\text{sum}}$, the subsets of size $16$ are the coefficient of $x^{16}$ in $\prod_{i=1}^{32}(1+(-1)^ix)=(1-x)^{16}(1+x)^{16}=(1-x^2)^{16}$, which is $(-1)^8\binom{16}8$.

__The answer.__ As in Section C3.3.3, half the sum of the two counts is the number with even sum:
$$\boxed{\frac{\binom{32}{16}+\binom{16}8}2}.$$
A second route pairs $2j-1$ with $2j$: swapping them in a subset that contains exactly one of the pair changes the sum by one, so only the subsets that are unions of whole pairs survive the signed count, and there are $\binom{16}8$ of them, each with even sum.`
    },
    "c-shift": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`How many pairs $(a_1,a_2)$ of integers with $0\le a_1\le a_2\le5$ have $a_1+a_2$ even? (Add $i$ to $a_i$ as in {{ref:e-cmimc21}}; the shift is now odd.)`,
      solution: String.raw`The pairs correspond to the $2$-element subsets of $\{1,\dots,7\}$, with sum $a_1+a_2+3$: the parity flips. With the sign, the subsets give the coefficient of $x^2$ in $(1-x)^4(1+x)^3=(1-x^2)^3(1-x)$, which is $-3$. So $9$ subsets have even sum and $12$ odd, and the pairs with $a_1+a_2$ even are the $\boxed{12}$ subsets with odd sum.`
    },
    "p-complement": {
      kind: "practice",
      title: "Above the middle",
      answer: "231",
      problem: String.raw`How many $4$-element subsets of $\{1,\dots,12\}$ have sum greater than $26$? (Exactly $33$ of them have sum $26$.)`,
      solution: String.raw`By {{ref:sums}}, part 2, replacing each element $s$ by $13-s$ matches the sets with sum $t$ and $52-t$, so as many sets have sum above $26$ as below. Of the $\binom{12}4=495$ sets, $33$ have sum $26$, and $\frac{495-33}2=\boxed{231}$ have a larger sum.`
    },
    "p-sep": {
      kind: "practice",
      title: "Separated and summed",
      answer: "10",
      problem: String.raw`How many $3$-element subsets of $\{1,\dots,12\}$ with no two consecutive elements have sum $20$?`,
      solution: String.raw`By {{ref:sums}}, part 3, subtract $1,3,5$: the shift is $9$, so these correspond to the partitions of $11$ in a $3\times7$ rectangle. They are $7+4$, $7+3+1$, $7+2+2$, $6+5$, $6+4+1$, $6+3+2$, $5+5+1$, $5+4+2$, $5+3+3$ and $4+4+3$: $\boxed{10}$.`
    },
    "p-duke": {
      kind: "practice",
      slug: "2021-duke-math-meet-individual-4",
      answer: "32768",
      solution: String.raw`Split $\{1,\dots,20\}$ into $P=\{1,2,4,8,16\}$ and the other $15$ numbers. The subsets of $P$ have the sums $0,1,\dots,31$, each once (binary). So for each choice of the part outside $P$, exactly one subset of $P$ brings the total to $10$ modulo $32$. The count is $2^{15}=\boxed{32{,}768}$.`
    },
    "e-classes": {
      kind: "example",
      title: "Two classes of boxes",
      answer: "55",
      problem: String.raw`Eight identical balls go into five boxes: two identical red boxes, each holding at most $3$ balls, and three identical blue boxes with no limit. Boxes may be empty. In how many ways can this be done?`,
      solution: String.raw`__The classes.__ The red boxes are identical to each other but not to the blue ones, so a placement is a partition of the red balls into at most $2$ parts, each at most $3$, together with a partition of the blue balls into at most $3$ parts.

__By the red total.__ With $r$ red balls, the red count is $p(2,3,r)$: $1,1,2,2,2,1,1$ for $r=0,\dots,6$ ({{ref:box}}). The blue count is the number of partitions of $8-r$ into at most $3$ parts: $10,8,7,5,4,3,2$ for $8-r=8,\dots,2$. So the total is
$$10+8+2\cdot7+2\cdot5+2\cdot4+3+2=\boxed{55}.$$`
    },
    "e-aime16": {
      kind: "example",
      slug: "2016-aime-ii-8",
      answer: "728",
      solution: String.raw`__Labeled first.__ The product is $11\cdot21\cdot31\cdot41\cdot51\cdot61=3^2\cdot7\cdot11\cdot17\cdot31\cdot41\cdot61$. Ordered triples $(a,b,c)$ with this product: $\binom42=6$ ways to split $3^2$, and $3$ ways for each of the six other primes, $6\cdot3^6=4{,}374$.

__Equal entries.__ The boxes $a,b,c$ are identical, and an ordered triple is fixed by a swap only when two entries are equal. If $a=b$, then $a^2$ divides the product, so $a=1$ or $a=3$: two triples with $a=b$, and $6$ ordered triples with exactly two equal entries in all. All three cannot be equal.

__Divide.__ The $4{,}374-6=4{,}368$ ordered triples with distinct entries come in groups of $6$, so there are $\boxed{728}$ sets.`
    },
    "c-empty": {
      kind: "checkpoint",
      answer: "41",
      q: String.raw`In how many ways can $5$ distinct balls be put into $3$ identical boxes, if boxes may be empty?`,
      solution: String.raw`Sort by the number of nonempty boxes: the set partitions of $5$ balls into $1$, $2$ or $3$ blocks number $1+15+25=\boxed{41}$. The empty boxes are identical to each other, so they add nothing to count.`
    },
    "p-red": {
      kind: "practice",
      title: "Distinct balls, partly identical boxes",
      answer: "365",
      problem: String.raw`Six distinct balls go into two identical red boxes and one blue box. Boxes may be empty. In how many ways can this be done?`,
      solution: String.raw`Label the red boxes for a moment: $3^6=729$ assignments. Swapping the labels fixes an assignment only when the two red boxes receive the same set, which for distinct balls means both are empty: $1$ assignment. The other $728$ come in swapped pairs. So there are $\frac{728}2+1=\boxed{365}$ ways.`
    },
    "p-groups9": {
      kind: "practice",
      answer: "1120",
      problem: String.raw`Nine people, among them Ana and Ben, are split into three groups, each of $2$, $3$ or $4$ people. The groups have no names. In how many ways can this be done if Ana and Ben are in different groups?`,
      solution: String.raw`The sizes are $4+3+2$ or $3+3+3$. In the first case the sizes tell the groups apart, and in the second they do not. So the two cases are divided by different numbers.

__All splits.__ For $4+3+2$ there are $\binom94\binom53=1{,}260$ splits. For $3+3+3$ there are $\frac1{3!}\binom93\binom63=280$.

__Ana and Ben together.__ A split puts the same number of pairs of people into one group each time, and by symmetry each of the $\binom92=36$ pairs is equally often together. For $4+3+2$ the groups contain $6+3+1=10$ pairs, so Ana and Ben are together in $1{,}260\cdot\frac{10}{36}=350$ splits. For $3+3+3$ they contain $9$ pairs, which gives $280\cdot\frac9{36}=70$.

The count is $1{,}260+280-350-70=\boxed{1{,}120}$.`
    },
    "p-hmmt06": {
      kind: "practice",
      slug: "2006-hmmt-february-combinatorics-9",
      answer: "3507",
      solution: String.raw`__Cycles.__ Each celebrity shakes two hands, so the handshakes split the eight celebrities into cycles, each of length at least $3$. The cycle lengths are $8$, $5+3$ or $4+4$.

__Count each pattern.__ A cycle on $\ell$ labeled people can be drawn in $\frac{(\ell-1)!}2$ ways. One $8$-cycle: $\frac{7!}2=2{,}520$. A $5$-cycle and a $3$-cycle: $\binom85\cdot12\cdot1=672$. Two $4$-cycles: the two blocks have equal size, so choose the split in $\frac12\binom84=35$ ways and each cycle in $3$ ways: $35\cdot9=315$.

The total is $2{,}520+672+315=\boxed{3{,}507}$.`
    },
    "r-caps": {
      kind: "practice",
      title: "Candies with a limit",
      answer: "68",
      problem: String.raw`In how many ways can $10$ identical candies be given to $4$ children if each child gets at most $4$?`,
      solution: String.raw`By {{ref:caps}}: $\binom{13}3-4\binom83+6\binom33=286-224+6=\boxed{68}$.`
    },
    "r-part": {
      kind: "practice",
      title: "Three distinct parts",
      answer: "6",
      problem: String.raw`How many sets of three distinct positive integers, each at most $8$, have sum $12$?`,
      solution: String.raw`Subtract the staircase $(3,2,1)$: partitions of $6$ into at most $3$ parts, each at most $5$. They are $5+1$, $4+2$, $4+1+1$, $3+3$, $3+2+1$ and $2+2+2$ (but not $6$): $\boxed6$. For example $3+2+1$ gives $\{6,4,2\}$.`
    },
    "r-wall": {
      kind: "practice",
      title: "A walk that may not go negative",
      answer: "41",
      problem: String.raw`How many walks of $10$ steps $\pm1$ from $0$ to $0$ stay in $0,1,2,3,4$?`,
      solution: String.raw`Add $1$: walks from $1$ to $1$ between the walls $0$ and $6$. By {{ref:images}} with $a=b=1$ and $m=6$, the terms are $N_{10}(-12k)-N_{10}(2-12k)$. The nonzero ones are $N_{10}(0)=252$, $-N_{10}(2)=-210$ and, for $k=1$, $-N_{10}(-10)=-1$. The count is $252-210-1=\boxed{41}$.`
    },
    "r-aime90": {
      kind: "practice",
      slug: "1990-aime-9",
      answer: "73",
      solution: String.raw`A sequence with $k$ heads and no two consecutive is a choice of $k$ of the $10$ positions with no two neighbors, $\binom{11-k}k$ ways by the staircase. Over $k=0,\dots,5$: $1+10+36+56+35+6=144$. The probability is $\frac{144}{1{,}024}=\frac9{64}$, and $i+j=\boxed{73}$.`
    },
    "r-amc08": {
      kind: "practice",
      slug: "2008-amc-12b-22",
      answer: "E",
      choices: [String.raw`$\dfrac{11}{20}$`, String.raw`$\dfrac47$`, String.raw`$\dfrac{81}{140}$`, String.raw`$\dfrac35$`, String.raw`$\dfrac{17}{28}$`],
      solution: String.raw`The four empty spaces are a uniformly random $4$-element subset of the $16$. Auntie Em cannot park exactly when no two of them are adjacent: $\binom{13}4=715$ of the $\binom{16}4=1{,}820$ subsets. The probability that she can park is $1-\frac{715}{1{,}820}=\frac{17}{28}$, choice $\boxed{\text{E}}$.`
    },
    "r-aime19": {
      kind: "practice",
      slug: "2019-aime-ii-5",
      answer: "520",
      solution: String.raw`__The ambassadors' chairs.__ Choose which $4$ of the $6$ even chairs hold ambassadors; the $2$ empty even chairs split the chosen ones into runs of consecutive even chairs around the table ({{ref:fig:table12}}).

__The advisors.__ A run of $r$ ambassadors has $r+1$ odd chairs beside it, and the advisors must take distinct ones: one odd chair is left out, $r+1$ ways. Runs separated by an empty even chair use different odd chairs. If the two empty even chairs are adjacent ($6$ ways), there is one run of $4$: $5$ ways. If they are opposite ($3$ ways), two runs of $2$: $9$ ways. Otherwise ($6$ ways), runs of $1$ and $3$: $8$ ways. That is $30+27+48=105$.

__The people.__ The $4!$ orders of the ambassadors determine the advisors, so $N=24\cdot105=2520$, and the remainder is $\boxed{520}$.

{{fig:table12}}`
    },
    "r-aime08": {
      kind: "practice",
      slug: "2008-aime-ii-12",
      answer: "310",
      solution: String.raw`__One row.__ Line up the $10$ blue flags and one extra blue flag that will mark the split between the poles, and place the $9$ green flags in the $12$ gaps between and around these $11$ flags, no two in the same gap: $\binom{12}9=220$ ways. Choose which of the $11$ blue flags is the marker: $11\cdot220=2420$ arrangements, with no two greens adjacent on either pole.

__Empty poles.__ A pole is empty when the marker is at an end of the row with no green beside it there: $\binom{11}9=55$ for each end. So $N=2420-110=2310$, and the remainder is $\boxed{310}$.`
    },
    "h-wall": {
      kind: "practice",
      title: "Twenty steps between two walls",
      answer: "107616",
      hints: [String.raw`Where are the walls after a shift, and which images of the start lie within $20$ of the end?`],
      problem: String.raw`How many walks of $20$ steps $\pm1$ from $0$ to $0$ stay between $-3$ and $3$ inclusive?`,
      solution: String.raw`Add $4$: walks from $4$ to $4$ between the walls $0$ and $8$. By {{ref:images}} with $m=8$ the terms are $N_{20}(-16k)-N_{20}(8-16k)$. The nonzero ones are $N_{20}(0)=184{,}756$, $N_{20}(\pm16)=190$ each, and $N_{20}(8)=N_{20}(-8)=38{,}760$ with sign $-$. The count is
$$184{,}756-2\cdot38{,}760+2\cdot190=\boxed{107{,}616}.$$`
    },
    "h-hmmt09": {
      kind: "practice",
      slug: "2009-hmmt-february-combinatorics-9",
      answer: "2448",
      hints: [String.raw`$2009=7^2\cdot41$. What does the condition say about the exponent of each prime, square by square? A monotone array of $0$'s and $1$'s is one lattice path; what is an array with values $0$, $1$, $2$?`],
      solution: String.raw`__One prime at a time.__ Divisibility to the right and below ({{ref:fig:grid33}}) means that the exponent of $7$, and separately that of $41$, does not decrease along rows and down columns. The exponent arrays are independent, so the answer is a product.

__The prime $41$.__ A monotone array of $0$'s and $1$'s in the $3\times3$ grid is determined by the boundary between the $0$'s and the $1$'s, a lattice path: $\binom63=20$ arrays. The corners must be $0$ and $1$, which rules out the all-$0$ and all-$1$ arrays: $18$.

__The prime $7$.__ A monotone array with values $0,1,2$ is a pair of nested boundary paths, one for "at least $1$" and one for "at least $2$". Shifting one path diagonally makes the nested pairs into disjoint pairs, and by switching tails (C3.3.5) there are $\binom63^2-\binom62\binom64=400-225=175$. The corners must be $0$ and $2$: subtract the $20$ arrays with all values at least $1$ and the $20$ with all values at most $1$, and add back the $1$ with all values $1$: $175-40+1=136$.

__The answer.__ $18\cdot136=\boxed{2448}$.

{{fig:grid33}}`
    },
    "h-aime09": {
      kind: "practice",
      slug: "2009-aime-i-10",
      answer: "346",
      hints: [String.raw`Reading the chairs in order around the table, which planet can follow which? What shape does that force on the whole circle?`],
      solution: String.raw`__The pattern.__ Read the chairs $1,2,\dots,15$ and back to $1$. The rules say that a Martian is never followed by an Earthling, a Venusian never by a Martian, and an Earthling never by a Venusian. So after a Martian comes a Martian or a Venusian, after a Venusian a Venusian or an Earthling, after an Earthling an Earthling or a Martian. Starting at chair $1$ (a Martian) and ending at chair $15$ (an Earthling), the chairs form blocks M, V, E, M, V, E, $\dots$, ending with E: $k$ rounds of a Martian block, a Venusian block and an Earthling block, each block nonempty.

__Count the blocks.__ For $k$ rounds, the five Martians are split into $k$ nonempty blocks in $\binom4{k-1}$ ways, and the same for the others. Arranging the people within their seats gives the factor $(5!)^3$, so
$$\begin{aligned}N=\sum_{k=1}^5\binom4{k-1}^3&=1+64+216+64+1\\&=\boxed{346}.\end{aligned}$$

{{ref:fig:aime09}} shows one pattern with $k=2$.

{{fig:aime09}}`
    },
    "h-gimy": {
      kind: "practice",
      slug: "2022-girls-in-math-at-yale-individual-11",
      answer: "465",
      hints: [String.raw`In a halfthink set, how many unchosen numbers lie before the first element, between consecutive elements and after the last? Where can the two numbers of slack go, and how do they change the sum?`],
      solution: String.raw`__The gaps.__ A $992$-element subset of $\{1,\dots,1984\}$ leaves $992$ numbers out. Let $g_0$ be the number of them before the first element, $g_i$ the number between the $i$-th and $(i+1)$-th elements ($1\le i\le991$), and $g_{992}$ the number after the last. Exactly one pair differs by $1$, so exactly one internal gap $g_z$ is $0$ and the other $990$ are at least $1$. That uses $990$ of the $992$ numbers left out; the other two add $1$ to the gaps $e_1\le e_2$, chosen from $0,\dots,992$ other than $z$.

__The sum.__ The $j$-th element is $j+g_0+\cdots+g_{j-1}$, so a gap $g_i$ adds $992-i$ to the sum. With all internal gaps $1$ except $g_z=0$ and the two extra numbers at $e_1,e_2$, the sum is
$$\begin{aligned}&\frac{992\cdot993}2+\frac{991\cdot992}2\\&\quad-(992-z)+(992-e_1)+(992-e_2).\end{aligned}$$
Setting this equal to $\frac12\cdot\frac{1984\cdot1985}2=984560$ gives $e_1+e_2=z+496$.

__Which $n$.__ The adjacent pair is $n,n+1$ with $n=2z-1+c$, where $c$ is the number of $e_1,e_2$ below $z$. Both can be below $z$ only if $z+496\le2z-2$, that is $z\ge498$; neither only if $z+496\ge2z+2$, that is $z\le494$; and exactly one is always possible (for example $e_1=0$, $e_2=z+496$ when $z\le496$, and $e_1=495$, $e_2=z+1$ when $z\ge497$). So $n$ takes every value from $1$ to $988$ (from $z\le494$), the values $990,992,994$ (from $z=495,496,497$), and every value from $996$ to $1983$. The missing values are $989$, $991$, $993$ and $995$, and
$$989\cdot991\cdot993\cdot995\equiv\boxed{465}\pmod{1000}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-caps", "r-part", "r-wall", "r-aime90", "r-amc08", "r-aime19", "r-aime08"] },
  challenge: { title: "Challenge Problems", items: ["h-wall", "h-gimy", "h-aime09", "h-hmmt09"] },
  marks: { hard: ["r-aime08", "h-aime09", "h-hmmt09"] }
};
