// New curriculum, Number Theory II, Chapter N2.9: Rational Approximation, Continued Fractions and Pell Equations
// (number-theory-2/N2.9). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.9.md
// (batch plan: curriculum/batches/B22-number-theory-ii-squares-and-diophantine-equations.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_09.py (exact arithmetic and exhaustive search); the figures by figures/n2_09.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.9"] = {
  title: "Rational Approximation, Continued Fractions and Pell Equations",
  opening: {
    body: String.raw`{{item:open-sqrt2}}

The fractions $\frac75$ and $\frac{10}7$ come within about $0.0143$ of $\sqrt2$, and deciding which is closer took an exact comparison. This chapter explains why such good fractions exist and how to find them without trying every denominator. Two fractions are __neighbors__ when no fraction with a smaller denominator fits between them. A __continued fraction__ is the Euclidean algorithm written as one fraction, and its __convergents__ are especially good approximations to a number. For $\sqrt D$ the convergents do more: the equation $x^2-Dy^2=1$ says that $\frac xy$ is extremely close to $\sqrt D$, so the convergents find the smallest solution of Pell's equation, and its powers produce the rest (N2.8.3).

### What you need

- The Euclidean algorithm and Bézout's identity (N1.3); integer parts (N1.6.1).
- Irrationality of $\sqrt D$ for nonsquare $D$ (N1.6.2).
- Norms of $x+y\sqrt D$ and generating solutions of $x^2-Dy^2=1$ (N2.8.3).`
  },
  sections: {
    "N2.9.1": {
      body: String.raw`For positive denominators, fractions are compared by cross products:
$$\frac ab<\frac cd\iff ad<bc,\qquad \frac cd-\frac ab=\frac{bc-ad}{bd}.$$
The number $bc-ad$ measures how far apart the two fractions are, in units of $\frac1{bd}$. When it equals $1$, they are as close as two fractions with those denominators can be.

:::theorem thm-mediant | The mediant | ; mediant of two fractions
If $b,d>0$ and $\frac ab<\frac cd$, then
$$\frac ab<\frac{a+c}{b+d}<\frac cd.$$
:::

__Proof.__ $\frac{a+c}{b+d}-\frac ab=\frac{bc-ad}{b(b+d)}$ and $\frac cd-\frac{a+c}{b+d}=\frac{bc-ad}{d(b+d)}$, and both are positive since $bc-ad>0$. $\square$

The __mediant__ $\frac{a+c}{b+d}$ is not the average. It is pulled toward the fraction with the larger denominator: the mediant of $\frac01$ and $\frac{1}{100}$ is $\frac1{101}$, not $\frac1{200}$.

Call $\frac ab<\frac cd$ (with $b,d>0$) __neighbors__ if $bc-ad=1$. Neighbors are automatically reduced, since a common factor of $a$ and $b$ divides $bc-ad=1$.

:::theorem thm-neighbors | Neighbors | ; Farey neighbors
Let $\frac ab<\frac cd$ with $b,d>0$ and $bc-ad=1$.

1. If $\frac pq$ with $q>0$ lies strictly between them, then $q\ge b+d$, with equality only for the mediant $\frac{a+c}{b+d}$.
2. The mediant is a neighbor of each: $b(a+c)-a(b+d)=1$ and $(a+c)d-(b+d)c=-1$.
:::

__Proof.__ Since $\frac pq>\frac ab$, the integer $bp-aq$ is positive, so $bp-aq\ge1$. Likewise $cq-dp\ge1$. Split the gap between the neighbors at $\frac pq$:
$$\begin{aligned}\frac1{bd}&=\left(\frac cd-\frac pq\right)+\left(\frac pq-\frac ab\right)\\&=\frac{cq-dp}{dq}+\frac{bp-aq}{bq}\ge\frac1{dq}+\frac1{bq}=\frac{b+d}{bdq}.\end{aligned}$$
So $q\ge b+d$. If $q=b+d$, both inequalities are equalities, so $bp=1+a(b+d)=b(a+c)$, using $1+ad=bc$; hence $p=a+c$. Part 2 is the computation shown, using $bc-ad=1$. $\square$

__Farey fractions.__ Start from the neighbors $\frac01$ and $\frac11$ and keep inserting mediants between adjacent fractions, but only those with denominator at most $n$. The result is the list of reduced fractions in $[0,1]$ with denominator at most $n$, the __Farey fractions of order $n$__, and adjacent ones are neighbors. {{ref:fig:farey}} shows order $5$.

{{fig:farey}}

Every reduced fraction $\frac pq$ appears this way. At each stage it lies between two adjacent neighbors, or is one of them. If it lies strictly between $\frac ab$ and $\frac cd$, then $q\ge b+d$ by {{ref:thm-neighbors}}. Either $\frac pq$ is the mediant, or it lies in one of the two new gaps, whose denominator sums $2b+d$ and $b+2d$ are larger. The sums keep growing but stay at most $q$, so $\frac pq$ is reached.

__Using it.__ {{ref:thm-neighbors}} answers two kinds of question. The fraction with the smallest denominator strictly between two neighbors is their mediant. And a fraction $\frac pq\ne\frac rs$ is $\frac{|rq-sp|}{sq}$ away from $\frac rs$, so the closest fractions with denominator at most $N$ are found among the neighbors of $\frac rs$, those with $|rq-sp|=1$, taking $q$ as large as possible; a fraction with $|rq-sp|\ge2$ is at least $\frac2{sN}$ away.

{{item:c-mediant}}

{{item:c-medavg}}

{{item:ex-aime87}}

{{item:ex-lehigh22}}

### Practice

{{item:p-lehigh10}}

{{item:p-farey-count}}

{{item:p-neighbors}}

{{item:p-mediant2}}`
    },
    "N2.9.2": {
      body: String.raw`Divide $26$ by $21$ and turn the remainder upside down:
$$\frac{26}{21}=1+\frac5{21}=1+\cfrac1{\frac{21}5},\qquad \frac{21}5=4+\frac15.$$
So
$$\frac{26}{21}=1+\cfrac1{4+\cfrac15}.$$
The integers $1,4,5$ are the quotients of the Euclidean algorithm on $26$ and $21$: $26=1\cdot21+5$, $21=4\cdot5+1$, $5=5\cdot1$. {{ref:fig:euclid}} shows the same steps as squares cut from a rectangle.

{{fig:euclid}}

Write $[a_0;a_1,\dots,a_n]$ for $a_0+\cfrac1{a_1+\cfrac1{\ddots+\cfrac1{a_n}}}$, so $\frac{26}{21}=[1;4,5]$. The terms $a_1,\dots,a_n$ are positive integers; $a_0$ is any integer, the integer part.

:::theorem thm-finite | Finite continued fractions | ; continued fraction of a rational number
Every rational number has an expansion $[a_0;a_1,\dots,a_n]$ with $a_1,\dots,a_n$ positive integers; the $a_i$ are the quotients of the Euclidean algorithm. If $n\ge1$ and the last term is required to be at least $2$, the expansion is unique. The only other expansion replaces the last term $a_n$ by the two terms $a_n-1,\,1$.
:::

__Proof.__ Let $x=\frac uv$ with $v>0$. Divide: $u=a_0v+r$ with $0\le r<v$. If $r=0$, then $x=[a_0]$. Otherwise $x=a_0+\frac1{v/r}$, and expand $\frac vr$ the same way. The denominators $v>r>\cdots$ decrease, so this stops. The last division is $r'=a_nr''$ with $r''<r'$, so $a_n\ge2$ unless $n=0$.

For uniqueness, take $[a_0;a_1,\dots,a_n]$ with $n\ge1$ and $a_n\ge2$, and let $t=[a_1;\dots,a_n]$. Then $t>1$: if $n=1$, $t=a_1\ge2$, and if $n\ge2$, $t>a_1\ge1$. So $x=a_0+\frac1t$ with $0<\frac1t<1$, which forces $a_0=\lfloor x\rfloor$ and $t=\frac1{x-a_0}$, and induction on $n$ finishes. Finally, $a_n=(a_n-1)+\frac11$ gives the second expansion, and an expansion ending in $1$ is always of this form. $\square$

__Convergents.__ Cutting the expansion off after $a_k$ gives the __convergent__ $\frac{p_k}{q_k}=[a_0;a_1,\dots,a_k]$. The numerators and denominators follow one rule.

:::theorem thm-conv | Convergents | ; convergents of a continued fraction
Let $p_{-2}=0$, $p_{-1}=1$, $q_{-2}=1$, $q_{-1}=0$, and for $k\ge0$
$$p_k=a_kp_{k-1}+p_{k-2},\qquad q_k=a_kq_{k-1}+q_{k-2}.$$
1. For every real $t>0$, $[a_0;a_1,\dots,a_k,t]=\dfrac{tp_k+p_{k-1}}{tq_k+q_{k-1}}$.
2. $[a_0;a_1,\dots,a_k]=\dfrac{p_k}{q_k}$.
3. $p_kq_{k-1}-p_{k-1}q_k=(-1)^{k-1}$. In particular $\frac{p_k}{q_k}$ is reduced.
:::

__Proof.__ Part 1 by induction on $k$. For $k=0$: $[a_0;t]=a_0+\frac1t=\frac{ta_0+1}{t}=\frac{tp_0+p_{-1}}{tq_0+q_{-1}}$, since $p_0=a_0$ and $q_0=1$. For the step, $[a_0;\dots,a_k,t]=[a_0;\dots,a_{k-1},s]$ with $s=a_k+\frac1t$, so by the case $k-1$ it equals
$$\frac{sp_{k-1}+p_{k-2}}{sq_{k-1}+q_{k-2}}=\frac{p_k+\frac1tp_{k-1}}{q_k+\frac1tq_{k-1}}=\frac{tp_k+p_{k-1}}{tq_k+q_{k-1}}.$$
Part 2 is part 1 for $k-1$ with $t=a_k$ (and $[a_0]=\frac{p_0}{q_0}$). For part 3, substitute the recurrence:
$$\begin{aligned}&p_kq_{k-1}-p_{k-1}q_k\\&\quad=\left(a_kp_{k-1}+p_{k-2}\right)q_{k-1}-p_{k-1}\left(a_kq_{k-1}+q_{k-2}\right)\\&\quad=-\left(p_{k-1}q_{k-2}-p_{k-2}q_{k-1}\right).\end{aligned}$$
Each step changes the sign, and $p_{-1}q_{-2}-p_{-2}q_{-1}=1$. A common factor of $p_k$ and $q_k$ divides $\pm1$. $\square$

In a table, each new entry is the term above it times the entry to its left, plus the entry two to the left. For $\frac{26}{21}=[1;4,5]$:

| $k$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| $a_k$ | | | $1$ | $4$ | $5$ |
| $p_k$ | $0$ | $1$ | $1$ | $5$ | $26$ |
| $q_k$ | $1$ | $0$ | $1$ | $4$ | $21$ |

Part 3 for $k=2$ says $26\cdot4-5\cdot21=-1$. So the last two columns solve $26x-21y=\pm1$: this table is the extended Euclidean algorithm (N1.3.3), written so that no back-substitution is needed.

{{item:c-cf}}

{{item:ex-col18}}

{{item:ex-utah17}}

{{item:ex-bezout}}

### Practice

{{item:p-utah14}}

{{item:p-conv157}}

{{item:p-endings}}`
    },
    "N2.9.3": {
      body: String.raw`The same steps work for an irrational $x$: take $a_0=\lfloor x\rfloor$, then $x_1=\frac1{x-a_0}>1$, $a_1=\lfloor x_1\rfloor$, and so on. The process never stops, since a finite expansion would make $x$ rational. At each stage
$$x=[a_0;a_1,\dots,a_k,x_{k+1}]$$
exactly, where the __complete quotient__ $x_{k+1}>1$ has integer part $a_{k+1}$.

For $\sqrt2$: $a_0=1$ and $x_1=\frac1{\sqrt2-1}=\sqrt2+1$, so $a_1=2$. Then $x_2=\frac1{(\sqrt2+1)-2}=\frac1{\sqrt2-1}=\sqrt2+1$ again. From here everything repeats:
$$\sqrt2=[1;2,2,2,\dots]=\left[1;\overline{2}\right].$$
The convergents are $\frac11,\frac32,\frac75,\frac{17}{12},\frac{41}{29},\dots$, by {{ref:thm-conv}} with every $a_k=2$ after the first. {{ref:fig:sqrt2}} plots them.

{{fig:sqrt2}}

:::theorem thm-alternate | Errors of the convergents | ; error of a convergent
Let $x$ be irrational with convergents $\frac{p_k}{q_k}$ and complete quotients $x_{k+1}$. Then
$$x-\frac{p_k}{q_k}=\frac{(-1)^k}{q_k\left(x_{k+1}q_k+q_{k-1}\right)}.$$
So the convergents are alternately below ($k$ even) and above ($k$ odd) $x$, and
$$\frac1{q_k\left(q_k+q_{k+1}\right)}<\left|x-\frac{p_k}{q_k}\right|<\frac1{q_kq_{k+1}}\le\frac1{q_k^2}.$$
:::

__Proof.__ By {{ref:thm-conv}} part 1, $x=\frac{x_{k+1}p_k+p_{k-1}}{x_{k+1}q_k+q_{k-1}}$. Subtract $\frac{p_k}{q_k}$: the numerator of the difference is $q_kp_{k-1}-p_kq_{k-1}=-(-1)^{k-1}=(-1)^k$, by part 3. For the bounds, $a_{k+1}<x_{k+1}<a_{k+1}+1$, so $q_{k+1}<x_{k+1}q_k+q_{k-1}<q_{k+1}+q_k$. Finally $q_{k+1}\ge q_k$, since $q_0=1\le q_1$ and $q_{k+1}=a_{k+1}q_k+q_{k-1}>q_k$ for $k\ge1$. $\square$

The bounds compare errors exactly, with no decimals. For $\sqrt2$: $\frac{17}{12}$ is within $\frac1{12\cdot29}=\frac1{348}$, and not within $\frac1{12\cdot41}=\frac1{492}$.

__Periodic expansions.__ If an expansion repeats, its value $y$ satisfies $y=[b_0;\dots,b_m,y]$, which by {{ref:thm-conv}} part 1 is a quadratic equation in $y$. So a periodic continued fraction is a root of a quadratic with integer coefficients. The converse also holds (Lagrange): every irrational root of such a quadratic has an eventually periodic expansion. For $\sqrt D$ with $D$ not a square, the expansion has the form
$$\sqrt D=\left[a_0;\overline{a_1,a_2,\dots,a_{r-1},2a_0}\right].$$
These two facts are quoted; their proofs are beyond these books.

__Best approximation.__ The next statements are quoted with their exact conditions, not proved. Let $x$ be irrational.

- If $k\ge1$ and $0<q<q_{k+1}$, then $|qx-p|\ge|q_kx-p_k|$ for every integer $p$, with equality only for $(p,q)=(p_k,q_k)$. Dividing by $q\le q_k$ shows that $\frac{p_k}{q_k}$ is closer to $x$ than every other fraction with denominator at most $q_k$.
- (Legendre) If $q\ge1$ and $\left|x-\frac pq\right|<\frac1{2q^2}$, then $\frac pq$ is a convergent of $x$.

Neither statement says that a convergent beats fractions with larger denominators. In the opening, $\frac{10}7$ is not a convergent of $\sqrt2$, yet it is closer than the convergent $\frac32$ and only slightly farther than $\frac75$.

{{item:c-next}}

{{item:ex-utah14s}}

{{item:ex-lehigh12}}

{{item:ex-sqrt3}}

### Practice

{{item:p-sqrt5}}

{{item:p-value}}

{{item:p-err}}`
    },
    "N2.9.4": {
      body: String.raw`Section N2.8.3 showed that one solution of
$$x^2-Dy^2=1\qquad(D>0\text{ not a square})$$
generates infinitely many. The norm $x^2-Dy^2$ of $x+y\sqrt D$ is multiplicative, so every power of a solution is a solution: from $3+2\sqrt2$ for $D=2$,
$$\left(3+2\sqrt2\right)^2=17+12\sqrt2,\qquad 17^2-2\cdot12^2=1.$$
What Section N2.8.3 left open is how to find the first solution. Continued fractions find it.

__Solutions are convergents.__ Let $x,y>0$ with $x^2-Dy^2=1$. Then $x>y\sqrt D$, and
$$\begin{aligned}0<\frac xy-\sqrt D&=\frac{x^2-Dy^2}{y\left(x+y\sqrt D\right)}=\frac1{y\left(x+y\sqrt D\right)}\\&<\frac1{2y^2\sqrt D}<\frac1{2y^2}.\end{aligned}$$
So every solution gives a fraction $\frac xy$ just above $\sqrt D$, and by Legendre's theorem (N2.9.3) $\frac xy$ is a convergent of $\sqrt D$. The search for solutions is a search among convergents, and the following theorem says exactly where to look.

:::theorem thm-pellcf | Pell's equation and continued fractions | ; Pell's equation, fundamental solution
Let $D>0$ not be a square, and let $\sqrt D=\left[a_0;\overline{a_1,\dots,a_r}\right]$ with period $r$ as short as possible. Then
$$p_{r-1}^2-Dq_{r-1}^2=(-1)^r.$$
- If $r$ is even, $\left(p_{r-1},q_{r-1}\right)$ is the smallest positive solution of $x^2-Dy^2=1$, and $x^2-Dy^2=-1$ has no solutions.
- If $r$ is odd, $\left(p_{r-1},q_{r-1}\right)$ is the smallest positive solution of $x^2-Dy^2=-1$, and its square, $\left(p_{2r-1},q_{2r-1}\right)$, is the smallest positive solution of $x^2-Dy^2=1$.

In both cases every positive solution of $x^2-Dy^2=1$ is a power of the smallest one. (Quoted. Number Theory III proves the last sentence, in N3.7.2; the proof of the rest is beyond these books.)
:::

The smallest positive solution is the __fundamental solution__. For small $D$:

| $D$ | $\sqrt D$ | $r$ | fundamental solution |
| $2$ | $\left[1;\overline2\right]$ | $1$ | $(3,2)$; and $1^2-2\cdot1^2=-1$ |
| $3$ | $\left[1;\overline{1,2}\right]$ | $2$ | $(2,1)$ |
| $5$ | $\left[2;\overline4\right]$ | $1$ | $(9,4)$; and $2^2-5\cdot1^2=-1$ |
| $6$ | $\left[2;\overline{2,4}\right]$ | $2$ | $(5,2)$ |
| $7$ | $\left[2;\overline{1,1,1,4}\right]$ | $4$ | $(8,3)$ |

What is proved and what is quoted should stay apart. The calculation above proves that solutions lie close to $\sqrt D$; Legendre's theorem, quoted, makes them convergents; and {{ref:thm-pellcf}}, quoted, says which convergent comes first and that its powers give everything. For $D=2$ completeness was proved by descent in Section N2.8.3, and when a problem needs only a few small solutions, a direct check of the small cases replaces the quoted part.

{{item:c-pell12}}

{{item:ex-pell7}}

{{item:ex-pell13}}

### Practice

{{item:p-pell10}}

{{item:p-pell11}}

{{item:p-pell14}}`
    },
    "N2.9.5": {
      body: String.raw`Many conditions on integers become a norm equation $x^2-Dy^2=\pm1$ after a change of variables. The work is in the change of variables, and in the check that it can be reversed.

__Triangular squares.__ When is $\frac{n(n+1)}2=m^2$? Multiply by $8$ and complete the square:
$$4n^2+4n=8m^2\iff(2n+1)^2-2(2m)^2=1.$$
So $x=2n+1$, $y=2m$ solve $x^2-2y^2=1$. Reverse the step: every solution with $y>0$ has $x$ odd, since $x^2=1+2y^2$, and $y$ even, since $x^2\equiv1\pmod8$ forces $2y^2\equiv0\pmod8$. So every solution gives $n=\frac{x-1}2$, $m=\frac y2$, and by the completeness proved in Section N2.8.3 these are all:

| $(x,y)$ | $(3,2)$ | $(17,12)$ | $(99,70)$ | $(577,408)$ | $(3{,}363,\ 2{,}378)$ |
| $n$ | $1$ | $8$ | $49$ | $288$ | $1{,}681$ |
| $m$ | $1$ | $6$ | $35$ | $204$ | $1{,}189$ |

Each solution is the previous one times $3+2\sqrt2$: $x'=3x+4y$, $y'=2x+3y$. A search through $n$ up to $1{,}681$ finds the same five values; the recurrence reaches the hundredth in a hundred steps.

{{item:c-tri}}

__Consecutive legs.__ When are $a$ and $a+1$ the legs of a right triangle with integer hypotenuse $b$? From $a^2+(a+1)^2=b^2$, multiply by $2$: $(2a+1)^2+1=2b^2$, so $x=2a+1$ solves the __negative Pell equation__
$$x^2-2b^2=-1.$$
Every solution has $x$ odd, so it gives $a=\frac{x-1}2$. All solutions are found as follows: if $x^2-2b^2=-1$ with $x,b>0$, then $(x+b\sqrt2)(1+\sqrt2)=(x+2b)+(x+b)\sqrt2$ has norm $(-1)(-1)=1$, so it is a power $\left(3+2\sqrt2\right)^j=\left(1+\sqrt2\right)^{2j}$ as we saw for Pell's equation (N2.8.3). Hence $x+b\sqrt2=\left(1+\sqrt2\right)^{2j-1}$, an odd power: $(1,1)$, $(7,5)$, $(41,29)$, $(239,169)$, $(1{,}393,\ 985)$, giving $a=0,3,20,119,696$.

A negative Pell equation need not have solutions. $x^2-3y^2=-1$ has none, because $-1$ is not a square modulo $3$; for $D=34$ there is no such obstruction, and still none, because the period of $\sqrt{34}=\left[5;\overline{1,4,1,10}\right]$ is even ({{ref:thm-pellcf}}).

__Near-integer powers.__ If $x^2-Dy^2=1$, then $x-y\sqrt D=\frac1{x+y\sqrt D}$ is a small positive number. By the binomial theorem the irrational parts cancel in
$$\left(x+y\sqrt D\right)^n+\left(x-y\sqrt D\right)^n,$$
so this is an integer, and $\left(x+y\sqrt D\right)^n$ falls just short of it. For example $\left(3+2\sqrt2\right)^3=99+70\sqrt2=198-\frac1{99+70\sqrt2}$. The integers $s_n=\left(x+y\sqrt D\right)^n+\left(x-y\sqrt D\right)^n$ satisfy $s_{n+1}=2x\,s_n-s_{n-1}$, since both numbers are roots of $t^2-2xt+1=0$.

{{item:ex-amc22}}

{{fig:legs}}

{{item:ex-pumac10}}

{{item:ex-ahsme75}}

### Practice

{{item:p-lehigh07}}

{{item:p-near}}

{{item:p-tricount}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The mediant lies between two fractions ({{ref:thm-mediant}}). Between neighbors ($bc-ad=1$) every fraction has denominator at least $b+d$, with equality only for the mediant ({{ref:thm-neighbors}}).
- A rational number's continued fraction is its Euclidean algorithm; it has exactly two finite expansions ({{ref:thm-finite}}).
- Convergents follow $p_k=a_kp_{k-1}+p_{k-2}$, $q_k=a_kq_{k-1}+q_{k-2}$, and $p_kq_{k-1}-p_{k-1}q_k=\pm1$ ({{ref:thm-conv}}), which solves $ax-by=\pm1$.
- For irrational $x$ the convergents alternate about $x$ with errors between $\frac1{q_k(q_k+q_{k+1})}$ and $\frac1{q_kq_{k+1}}$ ({{ref:thm-alternate}}). A periodic expansion is a quadratic irrational.
- Solutions of $x^2-Dy^2=1$ are convergents of $\sqrt D$; the end of the first period gives the fundamental solution, or a solution of $x^2-Dy^2=-1$ when the period is odd ({{ref:thm-pellcf}}, quoted).
- Triangular squares, consecutive legs and near-integer powers reduce to $x^2-2y^2=\pm1$ and its relatives, once the change of variables is checked in reverse.

### Signals to look for

- "The fraction with the smallest denominator between": check $bc-ad$; for neighbors, take the mediant.
- "Closest fraction with denominator at most $N$" to a given fraction: its neighbors, $|aq-cp|=1$, with the largest $q$.
- A nested fraction $x+\cfrac1{y+\cfrac1z}$: the Euclidean algorithm.
- $ax-by=1$ with large coefficients: the convergent table.
- An infinite nested fraction or radical that repeats: call it $y$ and solve the quadratic.
- $\frac{n(n+1)}2=m^2$, $a^2+(a+1)^2=b^2$ and the like: complete the square to reach $x^2-Dy^2=\pm1$.
- A power of $u+v\sqrt D$ with $|u-v\sqrt D|<1$: add the conjugate power.

### Where this goes next

Compare two expansions of $1/7$. The Euclidean algorithm stops at once with the finite continued fraction $[0;7]$. Long division keeps going. Its successive nonzero remainders are $1,3,2,6,4,5,1$, starting with the numerator. Each step multiplies by $10$ and reduces modulo $7$, so the return time is the order of $10$ modulo $7$. Chapter N2.10 asks what happens when the denominator shares a factor with the base.

Number Theory III proves that powers of the fundamental solution give every solution of Pell's equation, solves $x^2-Dy^2=k$ for other values of $k$, and uses rational approximation as a tool for integer bounds (N3.7).

### Reference cards

- [[farey-sequences]] Farey neighbors and the mediant between them.
- [[continued-fraction-convergents]] Convergents, their recurrence and how close they come.
- [[pell-equation]] Solutions of $x^2-Dy^2=1$ among the convergents of $\sqrt D$.
- [[sqrt-approximation]] Rational approximations to a square root.
- [[extended-euclidean-algorithm]] Solving $ax-by=\pm1$ by running the Euclidean algorithm back.`
  },
  items: {
    "open-sqrt2": {
      kind: "checkpoint",
      q: String.raw`Which fraction with denominator at most $10$ is closest to $\sqrt2$?`,
      answer: "7/5", prompt: "Enter a fraction.",
      solution: String.raw`For each denominator $q$, the best numerator is the integer nearest $q\sqrt2$. Comparing $p^2$ with $2q^2$ decides which side each fraction is on, and the two closest are $\frac75$ (since $49<50$, just below) and $\frac{10}7$ (since $100>98$, just above); the others, such as $\frac{13}9$ and $\frac{11}8$, are at least $0.03$ away. Then $\frac75$ is closer exactly when $\sqrt2-\frac75<\frac{10}7-\sqrt2$, that is, $2\sqrt2<\frac{99}{35}$. Squaring, $8<\frac{9{,}801}{1{,}225}=8+\frac1{1{,}225}$, which is true. So $\frac75$ wins, by a very small margin.`
    },
    "c-mediant": {
      kind: "checkpoint",
      q: String.raw`Which fraction has the smallest denominator among all fractions strictly between $\frac35$ and $\frac23$?`,
      answer: "5/8", prompt: "Enter a fraction.",
      solution: String.raw`$5\cdot2-3\cdot3=1$, so the two are neighbors, and by {{ref:thm-neighbors}} the answer is their mediant $\frac{3+2}{5+3}=\frac58$.`
    },
    "c-medavg": {
      kind: "checkpoint",
      q: String.raw`For positive fractions $\frac ab<\frac cd$, which statement about the mediant $\frac{a+c}{b+d}$ is always true?`,
      choices: [String.raw`It is the average $\frac12\left(\frac ab+\frac cd\right)$.`, String.raw`It lies strictly between $\frac ab$ and $\frac cd$.`, String.raw`It is in lowest terms.`, String.raw`It equals $\frac ab+\frac cd$.`],
      answer: "B",
      solution: String.raw`Subtracting,
$$\begin{gathered}\frac{a+c}{b+d}-\frac ab=\frac{bc-ad}{b(b+d)}>0,\\ \frac cd-\frac{a+c}{b+d}=\frac{bc-ad}{d(b+d)}>0,\end{gathered}$$
since $bc-ad>0$ when $\frac ab<\frac cd$. So (b) always holds. The tempting (a) treats the mediant as the average: for $\frac13<\frac12$ the mediant is $\frac25$, but the average is $\frac5{12}$. The mediant is an average weighted by the denominators, $\frac{a+c}{b+d}=\frac b{b+d}\cdot\frac ab+\frac d{b+d}\cdot\frac cd$. (c) fails for $\frac13$ and $\frac35$, whose mediant is $\frac48$, and (d) is the sum, which for $\frac13$ and $\frac12$ is $\frac56$, larger than both.`
    },
    "ex-aime87": {
      kind: "example", slug: "1987-aime-8",
      title: "Exactly one integer in an interval",
      solution: String.raw`__The interval.__ All the fractions are positive, so take reciprocals: $\frac{13}7<\frac{n+k}n<\frac{15}8$, that is,
$$\frac67<\frac kn<\frac78,\qquad\text{or}\qquad\frac{6n}7<k<\frac{7n}8.$$
So $k$ must lie in an open interval of length $\frac{7n}8-\frac{6n}7=\frac n{56}$.

__The bound.__ An open interval of length more than $2$ contains at least two integers, so $n\le112$. For $n=112$ the interval is $(96,98)$, which contains exactly one integer, $97$. So the answer is $112$.

__What neighbors add.__ $\frac67$ and $\frac78$ are neighbors, $7\cdot7-6\cdot8=1$. By {{ref:thm-neighbors}} no $\frac kn$ fits between them until $n=15$, where $k=13$ is the mediant. So for $n<15$ the interval contains no integer at all, which the length $\frac n{56}$ alone does not show. Here that did not matter, because the question asks for the largest $n$.`
    },
    "ex-lehigh22": {
      kind: "example", slug: "2022-lehigh-math-contest-21",
      title: "The closest fraction with a bounded denominator",
      solution: String.raw`__What signals the method.__ "Closest to a fraction" with a cap on the denominator: the distance $\left|\frac pq-\frac57\right|=\frac{|7p-5q|}{7q}$ has an integer numerator, so it is at least $\frac1{7q}$ unless $\frac pq=\frac57$.

__The candidates.__ A fraction with $|7p-5q|=1$ is a neighbor of $\frac57$ and is $\frac1{7q}$ away, which is smallest for the largest $q$. Now $5q\equiv\pm1\pmod7$ means $q\equiv3$ or $4\pmod7$, and the largest such $q\le99$ is $95$: $5\cdot95=475=7\cdot68-1$. So $\frac{68}{95}$ is $\frac1{665}$ away.

__Every other fraction is farther.__ If $|7p-5q|=1$ with $q\le94$, the distance is at least $\frac1{658}$. If $|7p-5q|\ge2$, it is at least $\frac2{7\cdot99}=\frac2{693}>\frac1{665}$. And $\frac57$ itself is excluded, since its reduced denominator is $7$. The answer is $\frac{68}{95}$.

A decimal search, trying the best numerator for each $q$ from $8$ to $99$, also works but needs about ninety divisions and care with ties; the neighbor argument proves the answer with one congruence.`
    },
    "p-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-38",
      answer: "41/96", prompt: "Enter a fraction.",
      solution: String.raw`$\left|\frac pq-\frac37\right|=\frac{|7p-3q|}{7q}$. The neighbors of $\frac37$ have $3q\equiv\pm1\pmod7$, that is, $q\equiv5$ or $2\pmod7$; the largest such $q\le99$ is $96$, with $3\cdot96=288=7\cdot41+1$. So $\frac{41}{96}$ is $\frac1{672}$ away. Any neighbor with $q\le93$ is at least $\frac1{651}$ away, and any fraction with $|7p-3q|\ge2$ at least $\frac2{693}$. The answer is $\frac{41}{96}$.`
    },
    "p-farey-count": {
      kind: "practice",
      problem: String.raw`How many reduced fractions $\frac pq$ with $q\le10$ satisfy $\frac13<\frac pq<\frac12$?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`$\frac13$ and $\frac12$ are neighbors, so by {{ref:thm-neighbors}} every fraction between them has $q\ge5$, and the mediant $\frac25$ is the first. Inserting mediants with denominator at most $10$: between $\frac13$ and $\frac25$ comes $\frac38$; between $\frac25$ and $\frac12$ comes $\frac37$, then $\frac49$ between $\frac37$ and $\frac12$. The next mediants, $\frac4{11}$, $\frac5{13}$, $\frac5{12}$, $\frac7{16}$ and $\frac5{11}$, have denominators above $10$. So there are $4$: $\frac38,\frac25,\frac37,\frac49$. A direct check of $q=5,\dots,10$ gives the same list.`
    },
    "p-neighbors": {
      kind: "practice",
      problem: String.raw`Find the fraction with the smallest positive denominator that lies strictly between $\frac{13}{30}$ and $\frac{10}{23}$.`,
      answer: "23/53", prompt: "Enter a fraction.",
      solution: String.raw`$30\cdot10-13\cdot23=300-299=1$, so the fractions are neighbors with $\frac{13}{30}<\frac{10}{23}$. By {{ref:thm-neighbors}} the answer is the mediant $\frac{23}{53}$.`
    },
    "p-mediant2": {
      kind: "practice",
      problem: String.raw`What is the smallest positive integer $q$ for which some fraction $\frac pq$ lies strictly between $\frac{19}{24}$ and $\frac45$?`,
      answer: "29", prompt: "Enter the number.",
      solution: String.raw`$24\cdot4-19\cdot5=96-95=1$, so the two fractions are neighbors. By {{ref:thm-neighbors}} the smallest denominator strictly between them is $24+5=29$, for $\frac{23}{29}$.`
    },
    "c-cf": {
      kind: "checkpoint",
      q: String.raw`$\frac{43}{30}=[1;a_1,a_2,a_3]$ with $a_3\ge2$. Find $a_1+a_2+a_3$.`,
      answer: "9", prompt: "Enter the number.",
      solution: String.raw`Euclidean algorithm: $43=1\cdot30+13$, $30=2\cdot13+4$, $13=3\cdot4+1$, $4=4\cdot1$. So $\frac{43}{30}=[1;2,3,4]$ ({{ref:thm-finite}}) and $2+3+4=9$.`
    },
    "ex-col18": {
      kind: "example", slug: "2018-columbus-state-tournament-15",
      title: "Reading off a continued fraction",
      solution: String.raw`The nested fraction is $[x;y,z]$, so this asks for the continued fraction of $\frac{26}{21}$. The Euclidean algorithm gives $[1;4,5]$, as in {{ref:fig:euclid}}. By {{ref:thm-finite}} the only other expansion is $[1;4,4,1]$, which has four terms, so $x=1$, $y=4$, $z=5$ and $xyz=20$, choice (A). Check: $1+\cfrac1{4+\frac15}=1+\frac5{21}=\frac{26}{21}$.`
    },
    "ex-utah17": {
      kind: "example", slug: "2017-utah-state-math-contest-senior-31",
      title: "A longer expansion",
      solution: String.raw`With $b,c,d,e$ positive, as the choices assume, the terms are the quotients of the Euclidean algorithm:
$$\begin{aligned}113&=2\cdot50+13,&50&=3\cdot13+11,\\13&=1\cdot11+2,&11&=5\cdot2+1,\\2&=2\cdot1.\end{aligned}$$
So $\frac{113}{50}=[2;3,1,5,2]$, and $c=1$, $e=2$: choice (A). The expansion ending $5,1,1$ has six terms, so it does not fit. Without positivity the terms are not determined: $\frac{113}{50}=3+\frac1{-50/37}$ starts another expansion, with $a=3$ and $b$ negative. The uniqueness in {{ref:thm-finite}} depends on the terms after the first being positive.`
    },
    "ex-bezout": {
      kind: "example",
      problem: String.raw`Find the smallest positive integer $x$ for which $61x-27y=1$ for some integer $y$.`,
      title: "Bézout from the convergents",
      solution: String.raw`__Why convergents.__ By {{ref:thm-conv}} part 3, consecutive convergents of $\frac{61}{27}$ satisfy $p_nq_{n-1}-p_{n-1}q_n=\pm1$ with $\frac{p_n}{q_n}=\frac{61}{27}$, which is the equation up to sign.

__The table.__ $61=2\cdot27+7$, $27=3\cdot7+6$, $7=1\cdot6+1$, $6=6\cdot1$, so $\frac{61}{27}=[2;3,1,6]$:

| $a_k$ | | | $2$ | $3$ | $1$ | $6$ |
| $p_k$ | $0$ | $1$ | $2$ | $7$ | $9$ | $61$ |
| $q_k$ | $1$ | $0$ | $1$ | $3$ | $4$ | $27$ |

So $61\cdot4-9\cdot27=(-1)^2=1$, and $(x,y)=(4,9)$ is a solution.

__All solutions.__ They are $x=4+27t$, $y=9+61t$ (N1.8), so the smallest positive $x$ is $4$. If the sign had come out $-1$, the solution $(-x,-y)$, shifted by $27$, would be used instead.`
    },
    "p-utah14": {
      kind: "practice", slug: "2014-utah-state-math-contest-junior-6",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac57=0+\frac1{7/5}$, $\frac75=1+\frac25$, $\frac52=2+\frac12$, and $2=2$. So $\frac57=[0;1,2,2]$, choice (E). Check: $2+\frac12=\frac52$, $1+\frac25=\frac75$, and $\frac57$.`
    },
    "p-conv157": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $x$ for which $157x-68y=1$ for some integer $y$.`,
      answer: "13", prompt: "Enter the number.",
      solution: String.raw`$\frac{157}{68}=[2;3,4,5]$: $157=2\cdot68+21$, $68=3\cdot21+5$, $21=4\cdot5+1$. The convergents are $\frac21,\frac73,\frac{30}{13},\frac{157}{68}$, and by {{ref:thm-conv}} $157\cdot13-30\cdot68=(-1)^2=1$. So $x=13$, $y=30$ works, all solutions are $x=13+68t$, and the smallest positive one is $13$.`
    },
    "p-endings": {
      kind: "practice",
      problem: String.raw`In how many ways can $\frac73$ be written as $[a_0;a_1,\dots,a_n]$ with $n\ge0$, $a_0$ an integer and $a_1,\dots,a_n$ positive integers?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-finite}} there are exactly two: $\frac73=2+\frac13=[2;3]$ and $[2;2,1]$, since $2+\cfrac1{2+\frac11}=2+\frac13$.`
    },
    "c-next": {
      kind: "checkpoint",
      q: String.raw`The convergents of $\sqrt2=\left[1;\overline2\right]$ continue $\frac{17}{12},\frac{41}{29},\frac{99}{70}$. What is the next one?`,
      answer: "239/169", prompt: "Enter a fraction.",
      solution: String.raw`By {{ref:thm-conv}} with $a_6=2$: $p_6=2\cdot99+41=239$ and $q_6=2\cdot70+29=169$. Check: $239^2-2\cdot169^2=57{,}121-57{,}122=-1$.`
    },
    "ex-utah14s": {
      kind: "example", slug: "2014-utah-state-math-contest-senior-9",
      title: "The expansion of a square root",
      solution: String.raw`Follow the steps of Section N2.9.3. Since $3<\sqrt{10}<4$, $a_0=3$. Then
$$x_1=\frac1{\sqrt{10}-3}=\frac{\sqrt{10}+3}{10-9}=\sqrt{10}+3,$$
so $a_1=6$, and $x_2=\frac1{\sqrt{10}+3-6}=\frac1{\sqrt{10}-3}=x_1$. From here it repeats: $\sqrt{10}=\left[3;\overline6\right]$, choice (B). Only (B) and (E) start with $a_1=6$, and (E) then continues with $4$, where the expansion repeats $6$.`
    },
    "ex-lehigh12": {
      kind: "example", slug: "2012-lehigh-math-contest-21",
      title: "Evaluating a periodic continued fraction",
      solution: String.raw`The pattern repeats after two terms, so call the value $y$. Then $y=3+\cfrac1{4+\cfrac1y}$, because the part after the first $3$ and $4$ is $y$ again. Simplify: $y=3+\frac y{4y+1}$, so $y(4y+1)=3(4y+1)+y$, that is,
$$4y^2-12y-3=0,\qquad y=\frac{12\pm\sqrt{192}}8=\frac32\pm\sqrt3.$$
The value is more than $3$, so $y=\frac32+\sqrt3$.

A common slip is to write $y=3+\frac1y$, which describes $[3;3,3,\dots]$, not the alternating fraction. The period has two terms, so the substitution must skip two.`
    },
    "ex-sqrt3": {
      kind: "example",
      problem: String.raw`$\sqrt3=\left[1;\overline{1,2}\right]$. Which convergent of $\sqrt3$ is the first that lies within $\frac1{1000}$ of $\sqrt3$?`,
      title: "Comparing errors without decimals",
      solution: String.raw`__The expansion.__ $a_0=1$; $x_1=\frac1{\sqrt3-1}=\frac{\sqrt3+1}2$, so $a_1=1$; $x_2=\frac1{x_1-1}=\frac2{\sqrt3-1}=\sqrt3+1$, so $a_2=2$; and $x_3=\frac1{\sqrt3-1}=x_1$. So $\sqrt3=\left[1;\overline{1,2}\right]$.

__The convergents.__ With terms $1,1,2,1,2,1,2,\dots$, {{ref:thm-conv}} gives
$$\frac11,\ \frac21,\ \frac53,\ \frac74,\ \frac{19}{11},\ \frac{26}{15},\ \frac{71}{41},\ \frac{97}{56},\dots$$

__The errors.__ By {{ref:thm-alternate}}, the error of $\frac{p_k}{q_k}$ is between $\frac1{q_k(q_k+q_{k+1})}$ and $\frac1{q_kq_{k+1}}$. For $\frac{26}{15}$ it is more than $\frac1{15\cdot56}=\frac1{840}$, too large. For $\frac{71}{41}$ it is less than $\frac1{41\cdot56}=\frac1{2296}$. The earlier convergents have smaller $q_k$ and $q_{k+1}$, so their lower bounds are larger than $\frac1{840}$. The answer is $\frac{71}{41}$.

Decimals would also settle it, but only with enough digits of $\sqrt3$ to be sure; the bounds use nothing but the denominators.`
    },
    "p-sqrt5": {
      kind: "practice",
      problem: String.raw`Find the continued fraction of $\sqrt5$, and give its convergent $\frac{p_2}{q_2}$ (the convergents are $\frac{p_0}{q_0}=\frac21$, $\frac{p_1}{q_1}$, $\frac{p_2}{q_2}$, ...).`,
      answer: "38/17", prompt: "Enter a fraction.",
      solution: String.raw`$a_0=2$ and $x_1=\frac1{\sqrt5-2}=\sqrt5+2$, so $a_1=4$ and the expansion repeats: $\sqrt5=\left[2;\overline4\right]$. By {{ref:thm-conv}}, $\frac{p_1}{q_1}=\frac{4\cdot2+1}{4}=\frac94$ and $\frac{p_2}{q_2}=\frac{4\cdot9+2}{4\cdot4+1}=\frac{38}{17}$. Check: $38^2-5\cdot17^2=1{,}444-1{,}445=-1$.`
    },
    "p-value": {
      kind: "practice",
      problem: String.raw`Find the exact value of $[1;1,2,1,2,1,2,\dots]$, where the terms $1,2$ repeat after the first.`,
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`Let $y$ be the value and $z=y+1=[2;1,2,1,\dots]$. Then $z=2+\cfrac1{1+\cfrac1z}=2+\frac z{z+1}$, so $z^2+z=3z+2$, $z^2-2z-2=0$ and $z=1+\sqrt3$ (the positive root). So $y=\sqrt3$, in agreement with the expansion in the Example.`
    },
    "p-err": {
      kind: "practice",
      problem: String.raw`Which convergent of $\sqrt2$ is the first that lies within $\frac1{10{,}000}$ of $\sqrt2$?`,
      answer: "99/70", prompt: "Enter a fraction.",
      solution: String.raw`The convergents are $\frac11,\frac32,\frac75,\frac{17}{12},\frac{41}{29},\frac{99}{70},\frac{239}{169},\dots$. By {{ref:thm-alternate}}, $\frac{41}{29}$ is more than $\frac1{29(29+70)}=\frac1{2{,}871}$ away, too far, and the earlier ones are farther. $\frac{99}{70}$ is less than $\frac1{70\cdot169}=\frac1{11{,}830}$ away. The answer is $\frac{99}{70}$.`
    },
    "c-pell12": {
      kind: "checkpoint",
      q: String.raw`$\sqrt{12}=\left[3;\overline{2,6}\right]$. What is the smallest positive $x$ for which $x^2-12y^2=1$ has a solution in positive integers $y$?`,
      answer: "7", prompt: "Enter the number.",
      solution: String.raw`The period is $r=2$, so by {{ref:thm-pellcf}} the fundamental solution is $\left(p_1,q_1\right)$. The convergents are $\frac31$ and $\frac{2\cdot3+1}2=\frac72$, and $7^2-12\cdot2^2=1$. A direct check agrees: $y=1$ gives $13$, not a square. So $x=7$.`
    },
    "ex-pell7": {
      kind: "example",
      problem: String.raw`Find the second-smallest positive integer $x$ for which $x^2-7y^2=1$ has a solution in positive integers $y$.`,
      title: "The fundamental solution and the next",
      solution: String.raw`__The expansion.__ $a_0=2$, and the complete quotients are
$$\begin{gathered}x_1=\frac{\sqrt7+2}3,\quad x_2=\frac{\sqrt7+1}2,\\x_3=\frac{\sqrt7+1}3,\quad x_4=\sqrt7+2,\end{gathered}$$
with integer parts $1,1,1,4$; then $x_5=x_1$. So $\sqrt7=\left[2;\overline{1,1,1,4}\right]$ with period $r=4$, ending in $2a_0=4$.

__The fundamental solution.__ The convergents are $\frac21,\frac31,\frac52,\frac83$. The period is even, so by {{ref:thm-pellcf}} the fundamental solution is $\left(p_3,q_3\right)=(8,3)$: $64-63=1$. A check of $y=1,2$ ($8$ and $29$, not squares) confirms that nothing smaller works.

__The next one.__ All solutions are powers of the least one ({{ref:thm-pellcf}}), so the next solution is the square:
$$\left(8+3\sqrt7\right)^2=64+63+48\sqrt7=127+48\sqrt7.$$
Check: $127^2-7\cdot48^2=16{,}129-16{,}128=1$. The answer is $127$.

Searching $y$ directly finds $(8,3)$ at once, but $(127,48)$ only after $48$ tries, and the third solution, $(2024,765)$, after $765$. The convergents and powers get there in a few lines.`
    },
    "ex-pell13": {
      kind: "example",
      problem: String.raw`Find the smallest positive integer $y$ for which $13y^2+1$ is a perfect square.`,
      title: "An odd period",
      solution: String.raw`__The equation.__ $13y^2+1=x^2$ is $x^2-13y^2=1$.

__The expansion.__ $\sqrt{13}=\left[3;\overline{1,1,1,1,6}\right]$ (the complete quotients are $\frac{\sqrt{13}+3}4$, $\frac{\sqrt{13}+1}3$, $\frac{\sqrt{13}+2}3$, $\frac{\sqrt{13}+1}4$, $\sqrt{13}+3$). The convergents are $\frac31,\frac41,\frac72,\frac{11}3,\frac{18}5$.

__The odd period.__ Here $r=5$, so by {{ref:thm-pellcf}} $\left(p_4,q_4\right)=(18,5)$ solves the negative equation: $324-325=-1$. Its square solves the positive one:
$$\begin{aligned}\left(18+5\sqrt{13}\right)^2&=324+325+180\sqrt{13}\\&=649+180\sqrt{13}.\end{aligned}$$
So $y=180$. The trap is to stop at $\frac{18}5$: it is the end of the first period, but with the wrong sign. The same number appeared in Section N2.8.3, where the solution $649+180\sqrt{13}$ was given and only its powers were computed.`
    },
    "p-pell10": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $x$ for which $x^2-10y^2=1$ has a solution in positive integers $y$.`,
      answer: "19", prompt: "Enter the number.",
      solution: String.raw`$\sqrt{10}=\left[3;\overline6\right]$ has odd period $r=1$, so $\left(p_0,q_0\right)=(3,1)$ solves $x^2-10y^2=-1$ ({{ref:thm-pellcf}}), and its square $\left(3+\sqrt{10}\right)^2=19+6\sqrt{10}$ is the fundamental solution: $361-360=1$. Direct check: $y=1,\dots,5$ give $11,41,91,161,251$, not squares, and $y=6$ gives $361$. So $x=19$.`
    },
    "p-pell11": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $x$ for which $x^2-11y^2=1$ has a solution in positive integers $y$.`,
      answer: "10", prompt: "Enter the number.",
      solution: String.raw`$a_0=3$, $x_1=\frac1{\sqrt{11}-3}=\frac{\sqrt{11}+3}2$ with $a_1=3$, and $x_2=\frac2{\sqrt{11}-3}=\sqrt{11}+3$ with $a_2=6$. So $\sqrt{11}=\left[3;\overline{3,6}\right]$, $r=2$, and the fundamental solution is $\left(p_1,q_1\right)=(10,3)$: $100-99=1$ ({{ref:thm-pellcf}}). Checking $y=1,2$ ($12$, $45$) confirms it.`
    },
    "p-pell14": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $x$ for which $x^2-14y^2=1$ has a solution in positive integers $y$.`,
      answer: "15", prompt: "Enter the number.",
      hints: [String.raw`What is the period of the continued fraction of $\sqrt{14}$, and is it even or odd?`],
      solution: String.raw`The complete quotients of $\sqrt{14}$ are $\frac{\sqrt{14}+3}5$, $\frac{\sqrt{14}+2}2$, $\frac{\sqrt{14}+2}5$, $\sqrt{14}+3$, with integer parts $1,2,1,6$, so $\sqrt{14}=\left[3;\overline{1,2,1,6}\right]$ and $r=4$. The convergents are $\frac31,\frac41,\frac{11}3,\frac{15}4$, and by {{ref:thm-pellcf}} the fundamental solution is $(15,4)$: $225-224=1$. Checking $y=1,2,3$ ($15$, $57$, $127$) confirms it.`
    },
    "c-tri": {
      kind: "checkpoint",
      q: String.raw`The next solution of $x^2-2y^2=1$ after the table is $(19{,}601,\ 13{,}860)$. Which $n$ does it give, with $\frac{n(n+1)}2$ a perfect square?`,
      answer: "9800", prompt: "Enter $n$.",
      solution: String.raw`$x=2n+1$, so $n=\frac{19{,}601-1}2=9{,}800$; and $m=\frac{13{,}860}2=6{,}930$. Check: $\frac{9{,}800\cdot9{,}801}2=48{,}024{,}900=6{,}930^2$.`
    },
    "ex-amc22": {
      kind: "example", slug: "2022-amc-12a-16",
      title: "The fourth triangular square",
      solution: String.raw`__What signals the method.__ "Triangular and square" is $\frac{n(n+1)}2=m^2$, which Section N2.9.5 turned into $x^2-2y^2=1$ with $x=2n+1$, $y=2m$.

__The solutions.__ $t_1,t_8,t_{49}$ come from $(3,2)$, $(17,12)$, $(99,70)$. The next is $(99+70\sqrt2)(3+2\sqrt2)=577+408\sqrt2$, so $n=288$, $m=204$, and
$$t_{288}=\frac{288\cdot289}2=41616=204^2.$$
Since every solution is a power of $3+2\sqrt2$ (N2.8.3), there is no triangular square between $t_{49}$ and $t_{288}$. The digit sum is $4+1+6+1+6=18$, choice (D).

Guessing a pattern from $1,8,49$ (for instance "multiply by about $6$") gives $n\approx290$ but not the exact value; the recurrence $n'=3n+4m+1$, $m'=2n+3m+1$ gives $3\cdot49+4\cdot35+1=288$ directly.`
    },
    "ex-pumac10": {
      kind: "example", slug: "2010-pumac-division-a-number-theory-8",
      title: "Consecutive legs",
      solution: String.raw`As in Section N2.9.5 and {{ref:fig:legs}}, $a^2+(a+1)^2=b^2$ becomes $(2a+1)^2-2b^2=-1$, and the solutions are the odd powers of $1+\sqrt2$:
$$\begin{gathered}1+\sqrt2,\quad 7+5\sqrt2,\\41+29\sqrt2,\quad 239+169\sqrt2,\dots\end{gathered}$$
The first gives $a=0$, not positive. The next three give $a=3$, $20$, $119$: the triples $(3,4,5)$, $(20,21,29)$, $(119,120,169)$. The third is $a=119$. Check: $119^2+120^2=14{,}161+14{,}400=28{,}561=169^2$.`
    },
    "ex-ahsme75": {
      kind: "example", slug: "1975-ahsme-29",
      title: "A power just below an integer",
      solution: String.raw`__What signals the method.__ A large power of a sum of square roots, compared with integers: add the conjugate power.

__The conjugate.__ $\left(\sqrt3+\sqrt2\right)^2=5+2\sqrt6$, and $5^2-6\cdot2^2=1$, so $5-2\sqrt6=\frac1{5+2\sqrt6}$ lies between $0$ and $1$. The numbers $s_n=\left(5+2\sqrt6\right)^n+\left(5-2\sqrt6\right)^n$ are integers with $s_0=2$, $s_1=10$, $s_{n+1}=10s_n-s_{n-1}$ (N2.9.5): $s_2=98$, $s_3=970$.

__The answer.__ $\left(\sqrt3+\sqrt2\right)^6=\left(5+2\sqrt6\right)^3=970-\left(5-2\sqrt6\right)^3$, which is just below $970$. The smallest integer larger is $970$, choice (C).

Expanding $\left(\sqrt3+\sqrt2\right)^6$ by the binomial theorem gives $485+198\sqrt6$, and then $198\sqrt6$ must be estimated to within $0.01$; the conjugate avoids that.`
    },
    "p-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-38",
      answer: "49,288", prompt: "Enter all values, separated by commas.",
      solution: String.raw`$1+\cdots+n=\frac{n(n+1)}2=m^2$ means $(2n+1)^2-2(2m)^2=1$ (N2.9.5). The solutions $(3,2)$, $(17,12)$, $(99,70)$, $(577,408)$ give $n=1,8,49,288$, and since every solution is in this list (N2.8.3), there are no others in between. The next two are $49$ and $288$.`
    },
    "p-near": {
      kind: "practice",
      problem: String.raw`What is the integer closest to $\left(2+\sqrt3\right)^5$?`,
      answer: "724", prompt: "Enter the integer.",
      solution: String.raw`$2^2-3\cdot1^2=1$, so $0<2-\sqrt3=\frac1{2+\sqrt3}<1$, and $s_n=\left(2+\sqrt3\right)^n+\left(2-\sqrt3\right)^n$ is an integer with $s_0=2$, $s_1=4$, $s_{n+1}=4s_n-s_{n-1}$ (N2.9.5): $14$, $52$, $194$, $724$. So $\left(2+\sqrt3\right)^5=724-\left(2-\sqrt3\right)^5$, and $\left(2-\sqrt3\right)^5<0.3^5<0.01$. The closest integer is $724$.`
    },
    "p-tricount": {
      kind: "practice",
      problem: String.raw`For how many $n$ with $1\le n\le10^6$ is $1+2+\cdots+n$ a perfect square?`,
      answer: "8", prompt: "Enter the number.",
      hints: [String.raw`How does $n$ grow from one triangular square to the next?`],
      solution: String.raw`The values of $n$ come from the solutions of $x^2-2y^2=1$ (N2.9.5), all of which are powers of $3+2\sqrt2$, with $n=\frac{x-1}2$. With $n'=3n+4m+1$ and $m'=2n+3m+1$:
$$\begin{gathered}n=1,\ 8,\ 49,\ 288,\ 1{,}681,\ 9{,}800,\\57{,}121,\ 332{,}928,\ 1{,}940{,}449,\ \dots\end{gathered}$$
Each $n$ is about $5.83$ times the last. Eight values are at most $10^6$.`
    },
    "r-col08": {
      kind: "practice", slug: "2008-columbus-state-tournament-50",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Call the value $x$. The denominator under the first $1$ is $x$ again, so $x=1+\frac1x$, $x^2-x-1=0$, and $x=\frac{1+\sqrt5}2$, the positive root, since the value is more than $1$. Choice (D).`
    },
    "r-utah14": {
      kind: "practice", slug: "2014-utah-state-math-contest-senior-7",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x=2$ the relation is $\sqrt2=1+\frac1{1+\sqrt2}$. Substituting it into itself, $1+\sqrt2=2+\frac1{1+\sqrt2}$, so every term after the first is $2$: $\sqrt2=[1;2,2,2,\dots]$, choice (A), as in Section N2.9.3.`
    },
    "r-amc21": {
      kind: "practice", slug: "2021-spring-amc-12b-3",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Peel off integer parts as in the Euclidean algorithm. $\frac{144}{53}=2+\frac{38}{53}$, so $1+\cfrac1{2+\frac2{3+x}}=\frac{53}{38}=1+\frac{15}{38}$, so $2+\frac2{3+x}=\frac{38}{15}=2+\frac8{15}$. Hence $\frac2{3+x}=\frac8{15}$, $3+x=\frac{15}4$ and $x=\frac34$, choice (A).`
    },
    "r-ahsme56": {
      kind: "practice", slug: "1956-ahsme-36",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac{K(K+1)}2=N^2$ gives the solutions of $x^2-2y^2=1$ with $x=2K+1$, $y=2N$ (N2.9.5): $K=1,8,49,288,\dots$ with $N=1,6,35,204,\dots$. With $N<100$, $K$ is $1$, $8$ or $49$, choice (E).`
    },
    "r-mbmt16": {
      kind: "practice", slug: "2016-mbmt-lower-number-theory-7",
      answer: "0", prompt: "Enter the number.",
      solution: String.raw`If $b$ is odd, $b^2\equiv1\pmod8$, so $a^2=1+2b^2\equiv3\pmod8$, but squares are $0$, $1$ or $4$ modulo $8$. There are $0$ pairs. This is the parity step of Section N2.9.5: in $x^2-2y^2=1$, $y$ is always even.`
    },
    "r-umd10": {
      kind: "practice", slug: "2010-umd-hsmc-part-i-17",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac83=2+\frac23=2+\cfrac1{1+\frac12}$, so $\frac83=[2;1,2]$. By {{ref:thm-finite}} the only other expansion, $[2;1,1,1]$, has four terms, so $x=2$, $y=1$, $z=2$: choice (B).`
    },
    "r-farey": {
      kind: "practice",
      problem: String.raw`Find the fraction with the smallest positive denominator strictly between $\frac58$ and $\frac23$.`,
      answer: "7/11", prompt: "Enter a fraction.",
      solution: String.raw`$8\cdot2-5\cdot3=1$, so the two are neighbors and the answer is the mediant $\frac7{11}$ ({{ref:thm-neighbors}}).`
    },
    "r-pell8": {
      kind: "practice",
      problem: String.raw`Find the second-smallest positive integer $x$ for which $x^2-8y^2=1$ has a solution in positive integers $y$.`,
      answer: "17", prompt: "Enter the number.",
      solution: String.raw`$\sqrt8=\left[2;\overline{1,4}\right]$ has period $2$, and the convergent $\frac31$ gives the fundamental solution $(3,1)$: $9-8=1$ ({{ref:thm-pellcf}}). The next is its square: $\left(3+\sqrt8\right)^2=17+6\sqrt8$, and $289-8\cdot36=1$. The answer is $17$.`
    },
    "r-legs": {
      kind: "practice",
      problem: String.raw`How many right triangles have integer sides, legs that are consecutive integers, and hypotenuse less than $1{,}000$?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`Legs $a$, $a+1$ and hypotenuse $b$ mean $(2a+1)^2-2b^2=-1$, and the positive solutions are the odd powers of $1+\sqrt2$ (N2.9.5): $b=1,\ 5,\ 29,\ 169,\ 985,\ 5{,}741,\ \dots$. The first gives $a=0$. The next four give the triangles $(3,4,5)$, $(20,21,29)$, $(119,120,169)$, $(696,697,985)$. There are $4$.`
    },
    "r-bezout": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $x$ for which $100x-37y=1$ for some integer $y$.`,
      answer: "10", prompt: "Enter the number.",
      solution: String.raw`$\frac{100}{37}=[2;1,2,2,1,3]$, with convergents $\frac21,\frac31,\frac83,\frac{19}7,\frac{27}{10},\frac{100}{37}$. By {{ref:thm-conv}}, $100\cdot10-27\cdot37=(-1)^4=1$. All solutions are $x=10+37t$, so the smallest positive one is $10$.`
    },
    "ch-hmmt15": {
      kind: "practice", slug: "2015-hmmt-november-general-9",
      answer: "1/2015", prompt: "Enter the exact value.",
      hints: [String.raw`One game moves Guildenstern's rate from $\frac wg$ to $\frac{w+1}{g+1}$ or $\frac w{g+1}$. When can $k$ lie strictly between $\frac wg$ and $\frac{w+1}{g+1}$?`],
      solution: String.raw`__The condition.__ Guildenstern's rate changes one game at a time. A loss lowers it, so it can only pass $k$ from below on a win, from $\frac wg$ to $\frac{w+1}{g+1}$. The condition says that this jump can never pass over $k$: there are no $w,g$ with $\frac wg<k<\frac{w+1}{g+1}$. Here $0<k$, since Guildenstern's rate is below $k$; and $k=\frac pq$ in lowest terms with $q\le n\le2015$.

__If $k=\frac{m-1}m$, it holds.__ From $\frac wg<\frac{m-1}m$: $mw<mg-g$, so $g<m(g-w)$. From $\frac{m-1}m<\frac{w+1}{g+1}$: $(m-1)(g+1)<m(w+1)$, so $m(g-w)<g+1$. Then $g<m(g-w)<g+1$, impossible for integers.

__Otherwise it fails.__ If $1\le p\le q-2$, choose $g$ with $pg\equiv1\pmod q$ and $1\le g\le q$, and $w=\frac{pg-1}q$; then $0\le w<g$, and $\frac wg$ is a neighbor of $\frac pq$ from below: $pg-qw=1$. So $\frac wg<\frac pq$, and
$$\begin{aligned}\frac{w+1}{g+1}-\frac pq&=\frac{q(w+1)-p(g+1)}{q(g+1)}\\&=\frac{q-p-1}{q(g+1)}>0,\end{aligned}$$
so a single win carries the rate past $k$.

__The product.__ The possible values are $\frac12,\frac23,\dots,\frac{2014}{2015}$ (and $k=1$, if counted, adds a factor $1$). The product telescopes to $\frac1{2015}$.`
    },
    "ch-ahsme82": {
      kind: "practice", slug: "1982-ahsme-30",
      answer: "D", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What is $\left(15+\sqrt{220}\right)\left(15-\sqrt{220}\right)$, and how big is $15-\sqrt{220}$?`],
      solution: String.raw`__The conjugate.__ Let $u=15+\sqrt{220}$ and $v=15-\sqrt{220}$. Then $u+v=30$ and $uv=5$, and $0<v=\frac5u<1$. The numbers $s_n=u^n+v^n$ are integers with $s_0=2$, $s_1=30$ and $s_{n+1}=30s_n-5s_{n-1}$, since $u$ and $v$ are roots of $t^2-30t+5=0$.

__Modulo $10$.__ $s_{n+1}\equiv5s_{n-1}\pmod{10}$, and $s_1=30\equiv0$, $s_2=890\equiv0$, so $s_n\equiv0\pmod{10}$ for every $n\ge1$.

__The answer.__ $u^{19}+u^{82}=s_{19}+s_{82}-\left(v^{19}+v^{82}\right)$, and $0<v^{19}+v^{82}<1$. So the number is just below the multiple of $10$ $s_{19}+s_{82}$, and its integer part ends in $9$: choice (D). This is the near-integer idea of Section N2.9.5 with $uv=5$ instead of $1$; it still works because $v<1$.`
    },
    "ch-pumac11": {
      kind: "practice", slug: "2011-pumac-division-b-number-theory-7",
      answer: "592", prompt: "Enter the sum.",
      hints: [String.raw`What is $1^3+2^3+\dots+n^3$ in closed form?`],
      solution: String.raw`__The equation.__ With $T_j=\frac{j(j+1)}2$ and $1^3+\cdots+j^3=T_j^2$, the condition is $T_n^2-T_k^2=3T_k^2$, so $T_n=2T_k$, that is, $n(n+1)=2k(k+1)$. Multiply by $4$ and add $1$ and $2$:
$$(2n+1)^2-2(2k+1)^2=-1.$$

__The solutions.__ The positive solutions $(X,Y)$ of $X^2-2Y^2=-1$ are the odd powers of $1+\sqrt2$, and both coordinates are always odd, so each gives integers $n=\frac{X-1}2$, $k=\frac{Y-1}2$:
$$\begin{gathered}(X,Y)=(7,5),\ (41,29),\ (239,169),\\(1393,985),\ (8119,5741),\ \dots\end{gathered}$$
give $k=2,14,84,492,2870,\dots$ with $n=3,20,119,696,\dots>k$. (The solution $(1,1)$ gives $k=0$.)

__The sum.__ With $k\le1000$: $2+14+84+492=592$.`
    },
    "ch-bmt18": {
      kind: "practice", slug: "2018-bmt-geometry-9",
      answer: "52", prompt: "Enter the number.",
      hints: [String.raw`Where does the altitude to the side of length $a$ meet it?`],
      solution: String.raw`{{fig:heron}}

__The area.__ The altitude $h$ to the side $a$ divides it into pieces $u$ and $a-u$ with $(a+1)^2-(a-u)^2=(a-1)^2-u^2$, so $u=\frac a2-2$, as in {{ref:fig:heron}}. Then
$$\begin{gathered}h^2=(a-1)^2-\left(\tfrac a2-2\right)^2=\frac{3a^2}4-3,\\\text{Area}^2=\frac{a^2h^2}4=\frac{3a^2\left(a^2-4\right)}{16}.\end{gathered}$$

__Parity.__ If $a$ is odd, $3a^2(a^2-4)$ is odd, so $\text{Area}^2$ is not an integer. So $a=2m$, and $\text{Area}=m\sqrt{3\left(m^2-1\right)}$. A square root of an integer is an integer or irrational, so $3(m^2-1)=9u^2$ for an integer $u$, that is,
$$m^2-3u^2=1.$$

__Pell.__ The solutions are the powers of $2+\sqrt3$ ({{ref:thm-pellcf}}): $m=2,7,26,97,\dots$, so $a=4,14,52,\dots$. The least $a>14$ is $52$: the triangle $51,52,53$ has $h=45$ and area $\frac{52\cdot45}2=1{,}170$.`
    },
    "ch-mean": {
      kind: "practice",
      problem: String.raw`Find the smallest integer $n>1$ for which the mean of $1^2,2^2,\dots,n^2$ is a perfect square.`,
      answer: "337", prompt: "Enter $n$.",
      hints: [String.raw`The mean is $\frac{(n+1)(2n+1)}6$. What is $\gcd(n+1,2n+1)$?`],
      solution: String.raw`__Coprime factors.__ The mean is $\frac{(n+1)(2n+1)}6=m^2$, so $(n+1)(2n+1)=6m^2$. Since $(2n+1)-2(n+1)=-1$, the factors are coprime, and $2n+1$ is odd. So $n+1=2a^2$ and $2n+1=3b^2$, or $n+1=6a^2$ and $2n+1=b^2$.

__The second case is impossible.__ Then $b^2=2n+1=12a^2-1\equiv3\pmod4$.

__The first case is Pell.__ $3b^2=2n+1=4a^2-1$, so $(2a)^2-3b^2=1$: the first coordinate is even. The solutions of $X^2-3Y^2=1$ are the powers of $2+\sqrt3$: $(2,1)$, $(7,4)$, $(26,15)$, $(97,56)$, $\dots$, alternately even and odd. $X=2$ gives $a=1$ and $n=1$, excluded. $X=26$ gives $a=13$ and $n=2\cdot169-1=337$.

__Check.__ $\frac{338\cdot675}6=38{,}025=195^2$. So $n=337$.`
    },
    "ch-forty": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $n$ for which $2n+1$ and $3n+1$ are both perfect squares.`,
      answer: "40", prompt: "Enter $n$.",
      hints: [String.raw`If $2n+1$ and $3n+1$ are both squares, which combination of them has no $n$?`],
      solution: String.raw`__Eliminate $n$.__ With $2n+1=a^2$ and $3n+1=b^2$, $3a^2-2b^2=3(2n+1)-2(3n+1)=1$, and $a$ is odd.

__Search.__ For $n>0$, $a\ge3$. The odd $a$ below $9$ give $\frac{a^2-1}2=4,12,24$, and $3n+1=13,37,73$, none a square. $a=9$ gives $n=40$ and $3n+1=121=11^2$. So $n=40$.

__More solutions.__ $3a^2-2b^2$ is the norm of $a\sqrt3+b\sqrt2$, and multiplying by $5+2\sqrt6$ (norm $1$) gives $(5a+4b)\sqrt3+(6a+5b)\sqrt2$. From $(1,1)$ this produces $(9,11)$, then $(89,109)$, which gives $n=3{,}960$, and so on: infinitely many, as with Pell's equation.`
    }
  },
  review: { title: "Review Problems", items: ["r-col08", "r-utah14", "r-amc21", "r-umd10", "r-farey", "r-mbmt16", "r-ahsme56", "r-pell8", "r-legs", "r-bezout"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt15", "ch-pumac11", "ch-ahsme82", "ch-bmt18", "ch-mean", "ch-forty"] },
  marks: { hard: ["ch-bmt18", "ch-mean"] }
};
