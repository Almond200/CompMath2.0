// Number Theory III · curriculum/packets/N3.9.md and tools/curriculum/verify/n3_09.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.9"] = {
  title: "Advanced Integer Extremes, Floors and Mixed Number Theory",
  opening: {
    body: String.raw`Algebra II defined the floor function and proved its identities (A2.7.4), and Number Theory II closed with a chapter that mixed its tools (N2.11). This last chapter of the book turns a floor sum into a lattice count that can be shortened by exchanging the axes, bounds the denominators of fractions in a window, optimizes over blocks of equal quotients, and decides which integers can be built from given pieces. It ends with a laboratory in which the first task is to choose among these tools.

Start with a count below a sloping line, done in two directions.

{{item:e-open}}

{{fig:layers}}

{{item:c-open}}

Counting by columns uses floors, $\left\lfloor\frac{3x}4\right\rfloor$, and counting by rows uses ceilings, $\left\lceil\frac{4y}3\right\rceil$. The two totals agree because they count the same points. The points on the line, $(4,3)$ and $(8,6)$ in {{ref:fig:layers}}, are the ones a change from $\le$ to $<$ removes, and a careless exchange of axes counts them in the wrong set. Section 1 turns the exchange into an algorithm: the sum over columns becomes a sum over rows with the roles of slope and denominator swapped, and the new denominator is smaller, as in the Euclidean algorithm.

Section 2 counts fractions with bounded denominators in the same way and finds the least denominator between two fractions. Section 3 maximizes a remainder, or counts distinct floors, by grouping the values of $k$ that give the same quotient. Section 4 returns to the least representatives (N3.6.5) for pieces given by a formula. Section 5 is a laboratory whose problems do not say which tool they need. An optional last section shows two floor sequences that share all positive integers between them.

### What you need

The chapter uses the floor identities (A2.7.4), the least representatives (N3.6.5) and the two-coin bound (N2.8.2).

- $\lfloor x+n\rfloor=\lfloor x\rfloor+n$ for every integer $n$, and $\lfloor x\rfloor+\lfloor-x\rfloor$ is $0$ when $x$ is an integer and $-1$ otherwise (A2.7.4).
- The number of multiples of $d$ among $1,\dots,N$ is $\left\lfloor\frac Nd\right\rfloor$ (N1.1.4).
- $0+1+\dots+(n-1)=\binom n2$.
- For pieces with least element $a$, the least sum in each class modulo $a$ decides which integers are sums (N3.6.5).`
  },
  sections: {
    "N3.9.1": {
      body: String.raw`### A floor sum is a lattice count

For integers $a$ and $b$, $m\ge1$ and $n\ge0$, write
$$f(a,b,m,n)=\sum_{x=0}^{n-1}\left\lfloor\frac{ax+b}m\right\rfloor.$$
When $0\le b<m$ and $a\ge0$, each term counts the integers $y$ with $1\le y\le\frac{ax+b}m$, so the sum counts lattice points under the line $y=\frac{ax+b}m$ above the column $x$. Counting the same points by rows gives the second half of the next theorem.

:::theorem floorsum | Floor sums by the Euclidean algorithm
Let $m\ge1$ and $n\ge0$.
1. __Normalize.__ If $a=qm+a'$ and $b=rm+b'$ with $0\le a',b'<m$, then $f(a,b,m,n)=q\binom n2+rn+f(a',b',m,n)$.
2. __Exchange.__ If $1\le a<m$ and $0\le b<m$, let $Y=\left\lfloor\frac{a(n-1)+b}m\right\rfloor$. Then

$$\begin{aligned}&f(a,b,m,n)\\&\quad=nY-f(m,\ m-b+a-1,\ a,\ Y).\end{aligned}$$
3. __Termination.__ Alternating parts 1 and 2 replaces the denominator $m$ by $a<m$. The process ends when the slope becomes $0$ (then $f(0,b',m,n)=0$) or when $Y=0$, in at most as many rounds as the Euclidean algorithm on $(a,m)$.
4. __Reciprocity.__ If $d=\gcd(a,m)$ with $a\ge1$, then $\displaystyle\sum_{x=0}^{m-1}\left\lfloor\frac{ax}m\right\rfloor=\frac{(a-1)(m-1)+d-1}2$.
5. __Curves.__ Let $g$ be strictly increasing on $[0,A]$ with $g(0)=0$ and $g(A)=B$, where $A$ and $B$ are positive integers. Then

$$\sum_{i=1}^A\lfloor g(i)\rfloor+\sum_{j=1}^B\left\lfloor g^{-1}(j)\right\rfloor=AB+L,$$
where $L$ is the number of $i$ from $1$ to $A$ with $g(i)$ an integer.
:::

__Proof.__ 1. $\left\lfloor\frac{ax+b}m\right\rfloor=qx+r+\left\lfloor\frac{a'x+b'}m\right\rfloor$, and $\sum_{x=0}^{n-1}x=\binom n2$.

2. For $0\le x\le n-1$ the value $\frac{ax+b}m$ lies between $0$ and $\frac{a(n-1)+b}m$, so its floor counts the $y$ with $1\le y\le Y$ and $my\le ax+b$. For a fixed $y\ge1$, the condition is $x\ge\frac{my-b}a$, and $my-b>0$ because $b<m$. So the $x$ that qualify are those from $\left\lceil\frac{my-b}a\right\rceil$ to $n-1$, and there are $n-\left\lceil\frac{my-b}a\right\rceil$ of them (the ceiling is at most $n-1$ because $my\le a(n-1)+b$). Writing $y=t+1$ and $\lceil u/a\rceil=\left\lfloor\frac{u+a-1}a\right\rfloor$,

$$\begin{aligned}f(a,b,m,n)&=\sum_{t=0}^{Y-1}\left(n-\left\lfloor\frac{mt+m-b+a-1}a\right\rfloor\right)\\&=nY-f(m,m-b+a-1,a,Y).\end{aligned}$$

3. After part 2 the denominator is $a<m$, and part 1 reduces the new slope $m$ modulo $a$. The pair (denominator, slope) follows the Euclidean algorithm, so the slope reaches $0$ unless $Y$ reaches $0$ first.

4. For $0<x<m$ pair $x$ with $m-x$. Since $\frac{ax}m+\frac{a(m-x)}m=a$, the two floors add to $a-1$ when $\frac{ax}m$ is not an integer and to $a$ when it is. The $x$ in $1,\dots,m-1$ with $m\mid ax$ are the multiples of $\frac md$, and there are $d-1$ of them. Summing over all $x$ counts each pair twice: $2\sum=(m-1)(a-1)+(d-1)$. The term $x=0$ is $0$.

5. Count the lattice points $(i,j)$ with $1\le i\le A$ and $1\le j\le B$. Those with $j\le g(i)$ number $\sum_i\lfloor g(i)\rfloor$, because $g(i)\le B$. Those with $i\le g^{-1}(j)$, that is $g(i)\le j$, number $\sum_j\left\lfloor g^{-1}(j)\right\rfloor$. Every point is in one of the two sets, and the points with $j=g(i)$ are in both. $\square$

The exchange turns a sum of $n$ terms into a sum of $Y\approx\frac{an}m$ terms, and the next normalization removes the large part of the new slope. Part 4 is the case where the line runs corner to corner of an $m\times a$ rectangle and the symmetry of the rectangle does the count. Part 5 is the same exchange for a curve.

{{item:c-norm}}

{{item:e-euclid}}

### Reciprocity and curves

{{item:e-lehigh11}}

{{item:c-recip}}

{{item:e-lehigh25}}

### Practice

{{item:p-gcd}}

{{item:p-aime07}}

{{fig:squares}}

{{item:p-pumac19}}

{{item:p-lehigh21}}`
    },
    "N3.9.2": {
      body: String.raw`### Counting reduced fractions

A fraction $\frac ab$ with $b\le n$ and $\frac ab\le\alpha$ is a lattice point $(b,a)$ on or below the line $a=\alpha b$. Counting all of them is a floor sum. Counting only the reduced ones needs one more step: every fraction reduces to exactly one reduced fraction, with a smaller denominator.

:::theorem farey | Fractions with bounded denominators
Let $\alpha>0$ and $n\ge1$.
1. The number of pairs $(a,b)$ with $1\le b\le n$, $a\ge1$ and $\frac ab\le\alpha$ is $F(n)=\sum_{b=1}^n\lfloor\alpha b\rfloor$. If $R(n)$ counts those with $\gcd(a,b)=1$, then

$$\begin{gathered}F(n)=\sum_{d=1}^nR\left(\left\lfloor\frac nd\right\rfloor\right),\\R(n)=F(n)-\sum_{d=2}^nR\left(\left\lfloor\frac nd\right\rfloor\right).\end{gathered}$$
2. __The boundary.__ If $\alpha=\frac pq$ in lowest terms, the condition $\frac ab<\alpha$ instead of $\le$ removes exactly one reduced fraction when $q\le n$, namely $\frac pq$. From the count $F(n)$ of all pairs it removes $\left\lfloor\frac nq\right\rfloor$, the pairs $(kp,kq)$.
3. __The determinant bound.__ If $\frac ab<\frac cd$ with $bc-ad=1$, then every fraction $\frac xy$ strictly between them has $y\ge b+d$, and the only one with $y=b+d$ is the mediant $\frac{a+c}{b+d}$.
:::

__Proof.__ 1. For each $b$ the admissible $a$ are $1,\dots,\lfloor\alpha b\rfloor$. A pair with $\gcd(a,b)=g$ is $g$ times a reduced pair $(a',b')$ with $b'\le\frac ng$ and the same ratio; conversely each reduced pair with $b'\le\left\lfloor\frac ng\right\rfloor$ gives one pair with gcd $g$. Summing over $g$ gives the first formula, and the second isolates the term $d=1$.

2. The fractions equal to $\frac pq$ are $\frac{kp}{kq}$ with $kq\le n$; exactly one of them is reduced.

3. Since $bx-ay\ge1$ and $cy-dx\ge1$ are integers,

$$\begin{aligned}\frac1{bd}=\frac cd-\frac ab&=\left(\frac cd-\frac xy\right)+\left(\frac xy-\frac ab\right)\\&\ge\frac1{dy}+\frac1{by}=\frac{b+d}{bdy},\end{aligned}$$
so $y\ge b+d$. Equality forces $bx-ay=1$ and $cy-dx=1$; solving this linear system, whose determinant is $bc-ad=1$, gives $x=a+c$ and $y=b+d$. $\square$

Part 1 is the recursion of Chapter N3.4 for coprime pairs, with a sloping boundary in place of a square. Part 3 says that two fractions with determinant $1$ are neighbors: nothing with a smaller denominator lies between them. The neighbors of $\frac pq$ among fractions with denominator at most $n$ are found from $bp-aq=\pm1$ with the largest allowed denominator.

{{item:e-farey}}

{{item:c-strict}}

### Least denominators in a window

{{item:c-mediant}}

{{item:e-amc18}}

### Practice

{{item:p-amc11}}

{{item:p-amc21}}

{{fig:grid}}

{{item:p-count}}`
    },
    "N3.9.3": {
      body: String.raw`### Blocks of equal quotients

As $k$ runs from $1$ to $N$, the quotient $\left\lfloor\frac Nk\right\rfloor$ stays constant on long runs. A statistic that depends on $k$ and on the quotient can be optimized one run at a time, and inside a run it is usually monotone.

:::theorem blocks | Optimizing over blocks of equal quotients
Let $N\ge1$.
1. $\left\lfloor\frac Nk\right\rfloor=q$ exactly for $\frac N{q+1}<k\le\frac Nq$. There are at most $2\sqrt N$ distinct values of $\left\lfloor\frac Nk\right\rfloor$ for $1\le k\le N$.
2. On the block where $\left\lfloor\frac Nk\right\rfloor=q$, the remainder $N-qk$ decreases as $k$ increases. Its largest value on the block is at the left end $k=\left\lfloor\frac N{q+1}\right\rfloor+1$.
3. If only $k\equiv r\pmod s$ are allowed, the largest remainder on a block is at the least allowed $k$ in the block, and a block with no allowed $k$ is discarded.
4. If $g$ is increasing with $g(n+1)-g(n)\le1$ for $n_0\le n<n_1$, then $\lfloor g(n)\rfloor$ takes every integer value from $\lfloor g(n_0)\rfloor$ to $\lfloor g(n_1)\rfloor$. If $g(n+1)-g(n)\ge1$ there, the values $\lfloor g(n)\rfloor$ are distinct.
:::

__Proof.__ 1. $q\le\frac Nk<q+1$ is the stated range. For $k\le\sqrt N$ there are at most $\sqrt N$ values of $k$, and for $k>\sqrt N$ the quotient is less than $\sqrt N$.

2. The remainder is $N-qk$ with $q$ fixed.

3. The same, restricted to the allowed $k$.

4. A step of at most $1$ cannot skip an integer: if $\lfloor g(n)\rfloor=v$, then $g(n+1)<v+2$, so $\lfloor g(n+1)\rfloor\le v+1$. A step of at least $1$ always passes an integer, so consecutive floors differ. $\square$

The method is: write the objective on each block, take the endpoint that part 2 or 3 names, and compare the blocks. Usually only the first one or two blocks can win.

{{item:c-blocks}}

{{item:e-maxrem}}

{{item:c-odd}}

{{item:e-lehigh10}}

### Practice

{{item:p-hmmt21c}}

{{item:p-hmmt21}}

{{item:p-aime07b}}`
    },
    "N3.9.4": {
      body: String.raw`### Which integers can be built

Number Theory II found the largest amount that two coprime coins cannot pay (N2.8.2), and Section N3.6.5 proved that a table of least representatives settles the question for any set of pieces. This section uses that table where the pieces come from a formula or a rule, and where some classes are empty.

__The table, recalled.__ Let $A$ be a set of positive integers with least element $a$, and let $M$ be the set of sums of elements of $A$, with repetition and with $0$. For each residue $r$ modulo $a$ let $t_r$ be the least element of $M$ in the class of $r$, when the class meets $M$. By the least representatives (N3.6.5):
- an integer $n\ge0$ is in $M$ exactly when its class has an entry $t_r$ and $n\ge t_r$;
- if every class has an entry, the largest integer not in $M$ is $\max_rt_r-a$, and the number of positive integers not in $M$ is $\sum_r\frac{t_r-r}a$, which agrees with the formula of Section N3.6.5, $\sum_r\left\lfloor\frac{t_r}a\right\rfloor$.

__Building it.__ The table is found by a short search: start from $t_0=0$, add each piece to each entry found so far, and keep the least value in each class. The certificate of Section N3.6.5 proves the result least: each entry plus each piece is at least the entry of the class it lands in. When there are infinitely many pieces, as with the numbers $n^2-1$ or the factorials, only the pieces below the largest entry matter, since a sum that uses a larger piece exceeds the entry of its class.

__Empty classes.__ If every piece is a multiple of $d$, so is every sum, and a class modulo $a$ that holds no multiple of $d$ has no entry. Such a class is an obstruction: no integer in it is a sum, however large. An unreached class is not yet an empty one, though. The pieces $3$ and $8$ lie in the classes $0$ and $2$ modulo $3$, but $8+8=16$ reaches the class of $1$. A size bound obstructs in another way, since a sum of $k$ pieces is at least $k$ times the least piece.

{{item:c-table}}

{{item:c-empty}}

{{item:e-hmmt98}}

### Obstructions and witnesses

An existence question has two halves. A congruence, a parity or a size bound rules out small cases. A construction settles the first case that survives. Neither half alone is an answer, and an obstruction that fails to apply is not evidence that a construction exists.

### Practice

{{item:p-table}}

{{item:p-lehigh20}}

{{item:p-lehigh13}}

{{item:p-pumac14}}

{{item:p-own-squares}}`
    },
    "N3.9.5": {
      body: String.raw`### A laboratory

The problems in this section do not say which section they belong to. Before computing, decide three things:
- __What is being counted or optimized?__ A sum of floors is a lattice count (Section 1); fractions in a window are bounded by a determinant (Section 2); a maximum over $k$ splits into blocks (Section 3); "every large integer" is a residue table (Section 4).
- __What is periodic, and from where?__ A power modulo $m$ may enter its cycle only after a transient, when the base shares a factor with $m$. The period is found for the part of the modulus coprime to the base, and the representative exponent must lie in the cycle.
- __Is there a cheap shortcut, and is it valid?__ Pairing terms, a symmetry or a monotonicity argument may replace a long count, but only after checking that it applies to every case, the boundary cases included.

Algebra II met such a shortcut in Chapter A2.7, where opposite terms of a floor sum were paired: every pair contributed $-1$ except the few whose terms were integers, and finding those few was the whole proof.

The first Example pairs the divisors of a common multiple.

{{item:e-hmmt23}}

{{item:e-transient}}

### Practice

{{item:p-amc26}}

{{item:p-aime02}}

{{item:p-hmmt22}}`
    },
    "N3.9.6": {
      body: String.raw`### Two sequences that share the integers

Compare $\left\lfloor n\sqrt2\right\rfloor$ and $\left\lfloor n\left(2+\sqrt2\right)\right\rfloor$ for $n=1,2,3,\dots$.
$$\begin{array}{c|cccccccc}n&1&2&3&4&5&6&7&8\\\hline\left\lfloor n\sqrt2\right\rfloor&1&2&4&5&7&8&9&11\\\left\lfloor n(2+\sqrt2)\right\rfloor&3&6&10&13&17&20&23&27\end{array}$$
Up to $11$ every integer appears exactly once, in the first sequence or the second. The two are linked by $\frac1{\sqrt2}+\frac1{2+\sqrt2}=1$. The first sequence takes a share of $\frac1{\sqrt2}$ of the integers in the long run, the second a share of $\frac1{2+\sqrt2}$. That the shares add to $1$ makes the pattern possible, but does not yet prove it.

:::theorem beatty | Beatty's theorem | = Beatty's theorem; Rayleigh's theorem
Let $\alpha,\beta>1$ be irrational with $\frac1\alpha+\frac1\beta=1$. Then every positive integer is a term of exactly one of the sequences $\lfloor n\alpha\rfloor$ and $\lfloor n\beta\rfloor$, $n=1,2,3,\dots$, and occurs in it only once.
:::

__Proof.__ Fix a positive integer $N$ and count the terms less than $N$. We have $\lfloor n\alpha\rfloor<N$ exactly when $n\alpha<N$, that is, $n<\frac N\alpha$. Since $\frac N\alpha$ is irrational, there are $\left\lfloor\frac N\alpha\right\rfloor$ such $n$. In the same way the other sequence has $\left\lfloor\frac N\beta\right\rfloor$ terms less than $N$.

The numbers $\frac N\alpha$ and $\frac N\beta$ have the sum $N$ and neither is an integer. So their fractional parts add up to $1$, and
$$\left\lfloor\frac N\alpha\right\rfloor+\left\lfloor\frac N\beta\right\rfloor=N-1.$$
The two sequences together have $N-1$ terms less than $N$ and, by the same count, $N$ terms less than $N+1$. So exactly one term equals $N$. $\square$

The proof used irrationality twice.

{{item:c-ratbeatty}}

{{item:e-missing}}

### Practice

{{item:p-root3}}

{{item:p-golden}}

{{item:p-partner}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Floor sums.__ Normalizing and exchanging the axes shortens a floor sum like a step of the Euclidean algorithm; reciprocity counts a full period, and the exchange for a curve counts the points on it once.
- __Fractions.__ Reduced fractions below a line are counted by subtracting the scaled copies; a strict inequality at $\frac pq$ loses one reduced fraction, and $\left\lfloor\frac nq\right\rfloor$ of all the pairs; two fractions with determinant $1$ have nothing with a smaller denominator between them.
- __Blocks.__ The quotient $\left\lfloor\frac Nk\right\rfloor$ has at most $2\sqrt N$ values; on each block the remainder is monotone, so an endpoint wins, and a residue restriction moves to the nearest allowed endpoint.
- __Representability.__ The least representatives (N3.6.5), built by a search, decide which integers are sums of the pieces; when the pieces are infinitely many, only those below the largest entry matter, and an empty class or a size bound is an obstruction.
- __Choosing a tool.__ Identify the count, the period and its transient, and test any shortcut on the boundary before using it.

### Signals to look for

- A sum of $\left\lfloor\frac{ka+b}m\right\rfloor$, or lattice points under a line: normalize, then exchange the axes.
- Reduced fractions or coprime pairs below a line: count all the pairs, then subtract the scaled copies.
- The fraction with the least denominator between two bounds: the neighbors with determinant $1$.
- $\left\lfloor\frac Nk\right\rfloor$ or $N\bmod k$ over many $k$: the blocks of equal quotients, and their endpoints.
- Which integers are sums of given pieces: the least representative of each residue class, or an empty class as the obstruction.

### Where this goes next

This chapter ends Number Theory III. The same habits run through the book: an infinite question is reduced to finitely many states (residues, chains, seeds, carries, blocks), and the reduction is trusted only after its boundary cases are counted. The Number Theory III Review follows. It draws on every chapter of the book without saying which one a problem comes from.

### Reference cards

- [[floor-sum-reciprocity]] The sum of $\left\lfloor\frac{ka}m\right\rfloor$ over a full period.
- [[floor-multiples]] Counting multiples with floors.
- [[group-equal-floors]] Runs of equal floors.
- [[farey-sequences]] Neighboring fractions and the mediant.
- [[chicken-mcnugget]] The largest amount two coins cannot pay.`
  },
  items: {
    "c-ratbeatty": {
      kind: "checkpoint",
      q: String.raw`Take $\alpha=\frac32$ and $\beta=3$. Then $\frac1\alpha+\frac1\beta=1$, but both are rational. What happens?`,
      choices: [String.raw`Every positive integer still appears exactly once.`, String.raw`Some integers appear twice and others never.`, String.raw`Some integers appear twice, but none is missing.`, String.raw`Some integers are missing, but none appears twice.`],
      answer: "B",
      solution: String.raw`The sequences are $1,3,4,6,7,9,\dots$ and $3,6,9,\dots$. The multiples of $3$ appear in both, and $2,5,8,\dots$ appear in neither. For $N=3$ both $\frac N\alpha=2$ and $\frac N\beta=1$ are integers. The floors then add up to $N$ and not $N-1$, and the count in the proof breaks down.`
    },
    "e-missing": {
      kind: "example", 
      title: "The missing integers",
      problem: String.raw`The integers $3,6,10,13,\dots$ are the positive integers that are not of the form $\left\lfloor n\sqrt2\right\rfloor$. Which number is the $100$th in this list?`,
      solution: String.raw`Look for the partner of $\alpha=\sqrt2$. From $\frac1\beta=1-\frac1{\sqrt2}=\frac{\sqrt2-1}{\sqrt2}$ comes
$$\beta=\frac{\sqrt2}{\sqrt2-1}=\sqrt2\left(\sqrt2+1\right)=2+\sqrt2.$$
By {{ref:beatty}} the missing integers are exactly the numbers $\left\lfloor n\left(2+\sqrt2\right)\right\rfloor$, in increasing order. The $100$th is $200+\left\lfloor100\sqrt2\right\rfloor=200+141=341$, since $141^2=19{,}881<20{,}000<142^2$.`
    },
    "p-root3": {
      kind: "practice", answer: "423", prompt: "Enter a number.",
      title: "Counting the gaps",
      problem: String.raw`How many of the integers $1,2,\dots,1{,}000$ are not of the form $\left\lfloor n\sqrt3\right\rfloor$ for a positive integer $n$?`,
      solution: String.raw`It is enough to count the terms that do occur. We have $\left\lfloor n\sqrt3\right\rfloor\le1{,}000$ exactly when $n\sqrt3<1{,}001$, that is, $3n^2<1{,}002{,}001$, or $n^2\le334{,}000$. Since $577^2=332{,}929$ and $578^2=334{,}084$, there are $577$ such $n$. The terms are different because $\sqrt3>1$. So $1{,}000-577=423$ integers are missing.

As a check, the partner is $\beta=\frac{\sqrt3}{\sqrt3-1}=\frac{3+\sqrt3}2\approx2.366$, and $\frac{1{,}001}\beta\approx423.1$.`
    },
    "p-golden": {
      kind: "practice", answer: "774", prompt: "Enter a number.",
      title: "A pair linked by a sum",
      problem: String.raw`Let $a_n=\left\lfloor n\alpha\right\rfloor$ with $\alpha=\frac{1+\sqrt5}2$, and let $b_n=a_n+n$. The pairs $(a_n,b_n)$ begin with $(1,2),(3,5),(4,7),(6,10)$. For which $n$ is $2026$ equal to $a_n$ or $b_n$?`,
      solution: String.raw`Since $\alpha^2=\alpha+1$, we have $b_n=\lfloor n(\alpha+1)\rfloor=\left\lfloor n\alpha^2\right\rfloor$, and $\frac1\alpha+\frac1{\alpha^2}=\frac{\alpha+1}{\alpha^2}=1$. So by {{ref:beatty}} exactly one of the two cases occurs, for exactly one $n$.

If $a_n=2026$, then $\frac{2026}\alpha<n<\frac{2027}\alpha$. With $\frac1\alpha=0.6180340\dots$ the bounds are $1{,}252.14$ and $1{,}252.75$, and no integer lies between them. So $b_n=2026$, and $\frac{2026}{\alpha^2}<n<\frac{2027}{\alpha^2}$. With $\frac1{\alpha^2}=0.3819660\dots$ the bounds are $773.86$ and $774.25$. So $n=774$.

Check: $774\alpha=1{,}252.35\dots$, so $a_{774}=1{,}252$ and $b_{774}=1{,}252+774=2026$.`
    },
    "p-partner": {
      kind: "practice", answer: "\\frac{\\sqrt{13}-1}{2}", prompt: "Enter an exact value.",
      title: "The partner rule",
      problem: String.raw`Let $\alpha>1$ be irrational, and suppose that the positive integers not of the form $\lfloor n\alpha\rfloor$ are exactly the numbers $\left\lfloor n\left(\alpha+3\right)\right\rfloor$, for $n=1,2,3,\dots$. Find $\alpha$.`,
      solution: String.raw`The two sequences share the integers. Then for each $N$ they have together $N-1$ terms less than $N$, so $\left\lfloor\frac N\alpha\right\rfloor+\left\lfloor\frac N{\alpha+3}\right\rfloor=N-1$. Divide by $N$ and let $N$ grow. This gives $\frac1\alpha+\frac1{\alpha+3}=1$.

So $2\alpha+3=\alpha^2+3\alpha$, or $\alpha^2+\alpha-3=0$, with the positive solution $\alpha=\frac{\sqrt{13}-1}2\approx1.303$. It is irrational and greater than $1$, and so is $\alpha+3$. By {{ref:beatty}} it does have the required property.`
    },
    "e-open": {
      kind: "example",
      title: "Columns and rows below a line",
      answer: "24",
      problem: String.raw`How many lattice points $(x,y)$ satisfy $1\le x\le8$ and $1\le y\le\frac{3x}4$? Count them by columns and then by rows.`,
      solution: String.raw`__By columns.__ Column $x$ holds $\left\lfloor\frac{3x}4\right\rfloor$ points:
$$0+1+2+3+3+4+5+6=24.$$

__By rows.__ The largest $y$ is $6$. Row $y$ holds the $x$ with $\frac{4y}3\le x\le8$, which number $9-\left\lceil\frac{4y}3\right\rceil$. For $y=1,\dots,6$ the ceilings are $2,3,4,6,7,8$, so the rows hold
$$7+6+5+3+2+1=24.$$
Both counts give $\boxed{24}$. The rows use ceilings because the condition on $x$ is a lower bound. {{ref:fig:open24}} shows the points.

{{fig:open24}}`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "22",
      q: String.raw`How many of the $24$ points satisfy the strict inequality $y<\frac{3x}4$?`,
      solution: String.raw`The points with $y=\frac{3x}4$ need $4\mid x$: $(4,3)$ and $(8,6)$. Removing them leaves $\boxed{22}$.`
    },
    "c-norm": {
      kind: "checkpoint",
      answer: "82",
      q: String.raw`Use part 1 of {{ref:floorsum}} to compute $\displaystyle\sum_{x=0}^{9}\left\lfloor\frac{7x+3}4\right\rfloor$.`,
      solution: String.raw`$7=1\cdot4+3$, so the sum is $\binom{10}2+\sum_{x=0}^9\left\lfloor\frac{3x+3}4\right\rfloor=45+(0+1+2+3+3+4+5+6+6+7)=45+37=\boxed{82}$.`
    },
    "e-euclid": {
      kind: "example",
      title: "Three exchanges",
      answer: "204",
      problem: String.raw`Compute $\displaystyle\sum_{x=0}^{24}\left\lfloor\frac{7x+2}{10}\right\rfloor$ with {{ref:floorsum}}.`,
      solution: String.raw`__Round 1.__ The sum is $f(7,2,10,25)$, already normalized. $Y=\left\lfloor\frac{7\cdot24+2}{10}\right\rfloor=17$, and part 2 gives
$$f(7,2,10,25)=25\cdot17-f(10,14,7,17).$$

__Round 2.__ Normalize: $10=1\cdot7+3$ and $14=2\cdot7+0$, so $f(10,14,7,17)=\binom{17}2+2\cdot17+f(3,0,7,17)=136+34+f(3,0,7,17)$. Exchange with $Y=\left\lfloor\frac{3\cdot16}7\right\rfloor=6$:
$$f(3,0,7,17)=17\cdot6-f(7,9,3,6).$$

__Round 3.__ $7=2\cdot3+1$ and $9=3\cdot3$, so $f(7,9,3,6)=2\binom62+3\cdot6+f(1,0,3,6)=48+f(1,0,3,6)$. With $Y=\left\lfloor\frac53\right\rfloor=1$, $f(1,0,3,6)=6\cdot1-f(3,3,1,1)=6-3=3$.

__Back up.__ $f(7,9,3,6)=51$, $f(3,0,7,17)=102-51=51$, $f(10,14,7,17)=136+34+51=221$, and the sum is $425-221=\boxed{204}$.

The denominators went $10,7,3,1$, the remainders of the Euclidean algorithm on $(10,7)$.`
    },
    "e-lehigh11": {
      kind: "example",
      slug: "2011-lehigh-math-contest-37",
      answer: "363636",
      solution: String.raw`$[.729n]=\left\lfloor\frac{729n}{1{,}000}\right\rfloor$, and $\gcd(729,\ 1{,}000)=1$ because $729=3^6$. Part 4 of {{ref:floorsum}} with $a=729$, $m=1{,}000$, $d=1$ gives
$$\sum_{n=1}^{999}\left\lfloor\frac{729n}{1{,}000}\right\rfloor=\frac{728\cdot999}2=\boxed{363{,}636}.$$
The sum runs over exactly one period, $n=0,\dots,999$, with the term $n=0$ equal to $0$.`
    },
    "c-recip": {
      kind: "checkpoint",
      answer: "22",
      q: String.raw`Compute $\displaystyle\sum_{x=1}^{11}\left\lfloor\frac{5x}{12}\right\rfloor$.`,
      solution: String.raw`By part 4 of {{ref:floorsum}} with $\gcd(5,12)=1$, the sum is $\frac{4\cdot11}2=\boxed{22}$ ({{ref:fig:c-recip}}).

{{fig:c-recip}}`
    },
    "e-lehigh25": {
      kind: "example",
      slug: "2025-lehigh-math-contest-14",
      answer: "100010",
      solution: String.raw`__Inverse functions.__ Let $g(x)=x^{3/2}$ on $[0,100]$ ({{ref:fig:e-lehigh25}}). It is increasing with $g(0)=0$ and $g(100)=1{,}000$, and $g^{-1}(y)=y^{2/3}$. The terms with $i=0$ are $0$, so the expression is
$$\sum_{i=1}^{100}\lfloor g(i)\rfloor+\sum_{j=1}^{1000}\left\lfloor g^{-1}(j)\right\rfloor.$$

__Part 5.__ By part 5 of {{ref:floorsum}} it equals $100\cdot1{,}000+L$, where $L$ counts the $i$ from $1$ to $100$ with $i^{3/2}$ an integer. That happens exactly when $i$ is a perfect square, $i=1,4,\dots,100$, so $L=10$. The value is $\boxed{100{,}010}$.

{{fig:e-lehigh25}}`
    },
    "p-gcd": {
      kind: "practice",
      title: "A period with a common factor",
      answer: "96",
      problem: String.raw`Compute $\displaystyle\sum_{x=0}^{17}\left\lfloor\frac{12x}{18}\right\rfloor$.`,
      solution: String.raw`Part 4 of {{ref:floorsum}} with $a=12$, $m=18$ and $d=\gcd(12,18)=6$ gives $\frac{11\cdot17+6-1}2=\frac{192}2=\boxed{96}$ ({{ref:fig:p-gcd}}). Directly: $\frac{12x}{18}=\frac{2x}3$, and for $x=3k,3k+1,3k+2$ the floors are $2k,2k,2k+1$, adding to $6k+1$. Over $k=0,\dots,5$ that is $6\cdot15+6=96$.

{{fig:p-gcd}}`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-ii-5",
      answer: "888",
      solution: String.raw`__The squares.__ A square $[x,x+1]\times[y,y+1]$ with $x,y\ge0$ has its interior below the line exactly when its upper right corner is on or below it: $9(x+1)+223(y+1)\le2007$. {{ref:fig:squares}} shows the layers.

__Row by row.__ Since $2007=9\cdot223$, write $Y=y+1$ for $Y=1,\dots,9$. The number of $x$ in row $Y$ is $\left\lfloor\frac{2007-223Y}9\right\rfloor=\left\lfloor\frac{223(9-Y)}9\right\rfloor$. With $k=9-Y$ the count is
$$\sum_{k=0}^8\left\lfloor\frac{223k}9\right\rfloor=\frac{222\cdot8}2=\boxed{888}$$
by part 4 of {{ref:floorsum}}, since $\gcd(223,9)=1$. The line meets no lattice point strictly inside the rectangle, which is why the period formula applies without correction.`
    },
    "p-pumac19": {
      kind: "practice",
      slug: "2019-pumac-division-a-number-theory-4",
      answer: "1013",
      solution: String.raw`__Exchange.__ $\lfloor\log_2i\rfloor$ counts the $k\ge1$ with $2^k\le i$. Counting by $k$ instead of $i$, for $2^K\le n<2^{K+1}$,
$$\begin{aligned}f(n)&=\sum_{k=1}^K\left(n-2^k+1\right)\\&=K(n+1)-\left(2^{K+1}-2\right).\end{aligned}$$

__$K=10$.__ For $1024\le n\le2017$, $f(n)=10n-2036$, so $n\mid f(n)$ means $n\mid2036=4\cdot509$. The divisors of $2036$ are $1,2,4,509,1018,2036$, and none lies in $[1024,2017]$.

__$K=9$.__ For $512\le n\le1023$, $f(n)=9n-1013$, so $n\mid1013$. As $1013$ is prime, $n=1013$, which lies in the range. The answer is $\boxed{1013}$.`
    },
    "p-lehigh21": {
      kind: "practice",
      slug: "2021-lehigh-math-contest-28",
      answer: "1706",
      hints: [String.raw`What do the two inequalities say about the line $x=\sqrt2\,y$ and the unit square with lower left corner $(m,n)$?`],
      solution: String.raw`__Squares crossed by a line.__ The condition is $\sqrt2\,n<m+1$ and $m<\sqrt2(n+1)$, that is, the intervals $\left(\sqrt2\,n,\sqrt2(n+1)\right)$ and $(m,m+1)$ overlap. So $(m,n)$ is counted exactly when the line $x=\sqrt2\,y$ passes through the open unit square $(m,m+1)\times(n,n+1)$.

__The box.__ The squares with $1\le m,n\le1000$ fill the box $[1,1001]\times[1,1001]$. The line enters it through the bottom edge at $(\sqrt2,1)$ and leaves through the right edge at $\left(1001,\frac{1001}{\sqrt2}\right)$, with $\frac{1001}{\sqrt2}\approx707.8$.

__Counting crossings.__ The line meets no lattice point except the origin, so each time it crosses a grid line inside the box it enters a new square. It crosses the vertical lines $x=2,\dots,1000$ ($999$ of them) and the horizontal lines $y=2,\dots,707$ ($706$). With the first square, the count is $1+999+706=\boxed{1706}$.`
    },
    "e-farey": {
      kind: "example",
      title: "Reduced fractions up to two thirds",
      answer: "21",
      problem: String.raw`How many reduced fractions $\frac ab$ satisfy $0<\frac ab\le\frac23$ and $b\le10$?`,
      solution: String.raw`__All fractions.__ By part 1 of {{ref:farey}}, $F(n)=\sum_{b=1}^n\left\lfloor\frac{2b}3\right\rfloor$. For $b=1,\dots,10$ the floors are $0,1,2,2,3,4,4,5,6,6$, so
$$\begin{gathered}F(1)=0,\quad F(2)=1,\quad F(3)=3,\\F(5)=8,\quad F(10)=33.\end{gathered}$$

__Reduced fractions, from small $n$ up.__ The values $\left\lfloor\frac{10}d\right\rfloor$ for $d=2,\dots,10$ are $5,3,2,2,1,1,1,1,1$, so we need $R(1),R(2),R(3),R(5)$:
$$\begin{aligned}R(1)&=F(1)=0,\\R(2)&=F(2)-R(1)=1,\\R(3)&=F(3)-2R(1)=3,\\R(5)&=F(5)-R(2)-3R(1)=7.\end{aligned}$$
Then
$$\begin{aligned}R(10)&=33-\left(R(5)+R(3)+2R(2)+5R(1)\right)\\&=33-12=\boxed{21}.\end{aligned}$$

__A check.__ $R(5)=7$ lists $\frac12,\frac13,\frac23,\frac14,\frac15,\frac25,\frac35$.`
    },
    "c-strict": {
      kind: "checkpoint",
      answer: "20",
      q: String.raw`How many of the $21$ fractions satisfy the strict inequality $\frac ab<\frac23$?`,
      solution: String.raw`By part 2 of {{ref:farey}}, the strict inequality removes the one reduced fraction $\frac23$, leaving $\boxed{20}$. Among all $33$ pairs counted by $F(10)$, reduced or not, the strict inequality removes $\frac23,\frac46,\frac69$: $\left\lfloor\frac{10}3\right\rfloor=3$ of them.`
    },
    "c-mediant": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`What is the least denominator of a fraction strictly between $\frac35$ and $\frac23$?`,
      solution: String.raw`$5\cdot2-3\cdot3=1$, so by part 3 of {{ref:farey}} the least denominator is $5+3=\boxed{8}$, attained only by $\frac58$.`
    },
    "e-amc18": {
      kind: "example",
      slug: "2018-amc-12b-17",
      answer: "A",
      solution: String.raw`$9\cdot4-5\cdot7=1$, so $\frac59$ and $\frac47$ have determinant $1$. By part 3 of {{ref:farey}}, every fraction strictly between them has denominator at least $9+7=16$, and the only one with denominator $16$ is the mediant $\frac{5+4}{9+7}=\frac9{16}$. So $q=16$, $p=9$ and $q-p=7$: $\boxed{\textbf{(A)}}$.`
    },
    "p-amc11": {
      kind: "practice",
      slug: "2011-amc-10b-24",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__Lattice points as fractions.__ For $0<x\le100$, the line $y=mx+2$ passes through a lattice point above $x$ exactly when $mx$ is an integer, that is, when $m=\frac kx$ for an integer $k$. So the slopes to avoid are the fractions with denominator at most $100$, and $a$ is the least such fraction greater than $\frac12$.

__The neighbor of $\frac12$.__ A fraction $\frac cd>\frac12$ with $2c-d=1$ has nothing with denominator below $d+2$ between it and $\frac12$ (part 3 of {{ref:farey}}). With $d\le100$, the largest choice is $d=99$, $c=50$, and $d+2=101$ exceeds $100$. So no fraction with denominator at most $100$ lies strictly between $\frac12$ and $\frac{50}{99}$, while $\frac{50}{99}$ itself is one. The answer is $a=\frac{50}{99}$: $\boxed{\textbf{(B)}}$.`
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-spring-amc-10b-25",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`__The count at $m=\frac23$.__ The number of points of $S$ on or below $y=mx$ is $\sum_{x=1}^{30}\min\left(30,\lfloor mx\rfloor\right)$. For $m=\frac23$ every $\frac{2x}3\le20$, and for $x=3k+1,3k+2,3k+3$ the floors are $2k,2k+1,2k+2$, adding to $6k+3$. So the count is $\sum_{k=0}^9(6k+3)=300$, as {{ref:fig:grid}} shows.

__The interval.__ The count changes only when $m$ passes a slope $\frac yx$ of a point of $S$. Just below $\frac23$ the ten points on $y=\frac{2x}3$ drop out, so the interval starts at $\frac23$. It ends at the next slope $\frac yx$ above $\frac23$ with $x,y\le30$. By part 3 of {{ref:farey}}, the neighbor $\frac cd$ with $3c-2d=1$ and the largest $d\le30$ is $\frac{19}{28}$, and nothing with $x\le30$ lies between. So the interval is $\left[\frac23,\frac{19}{28}\right)$, of length $\frac{57-56}{84}=\frac1{84}$, and $a+b=85$: $\boxed{\textbf{(E)}}$.`
    },
    "p-count": {
      kind: "practice",
      title: "Between one third and one half",
      answer: "7",
      problem: String.raw`How many reduced fractions with denominator at most $12$ lie strictly between $\frac13$ and $\frac12$?`,
      solution: String.raw`__The neighbors.__ $1\cdot3-1\cdot2=1$, so by part 3 of {{ref:farey}} the least denominator in the window is $5$, with $\frac25$. Then, for each denominator $b$, the numerators lie strictly between $\frac b3$ and $\frac b2$.

__By denominator.__
- $b=5$: $\frac25$. $b=6$: none.
- $b=7$: $\frac37$. $b=8$: $\frac38$. $b=9$: $\frac49$.
- $b=10$: only $\frac4{10}$, not reduced.
- $b=11$: $\frac4{11},\frac5{11}$. $b=12$: $\frac5{12}$.

The count is $\boxed{7}$.`
    },
    "c-blocks": {
      kind: "checkpoint",
      answer: "19",
      q: String.raw`How many distinct values does $\left\lfloor\frac{100}k\right\rfloor$ take for $k=1,\dots,100$?`,
      solution: String.raw`For $k=1,\dots,10$ the values $100,50,33,25,20,16,14,12,11,10$ are distinct. For $k>10$ the value is at most $9$, and each $q=1,\dots,9$ occurs because its block $\left(\frac{100}{q+1},\frac{100}q\right]$ has length $\frac{100}{q(q+1)}>1$ (part 1 of {{ref:blocks}}). The total is $10+9=\boxed{19}$.`
    },
    "e-maxrem": {
      kind: "example",
      title: "The largest remainder",
      answer: "32",
      problem: String.raw`Find the largest remainder when $100$ is divided by an integer $k$ with $1\le k\le50$.`,
      solution: String.raw`__The blocks.__ For $k\le50$ the quotient $q=\left\lfloor\frac{100}k\right\rfloor$ is at least $2$.
- $q=2$: $33<k\le50$. By part 2 of {{ref:blocks}} the best is the left end $k=34$, with remainder $100-68=32$.
- $q=3$: $25<k\le33$. The best is $k=26$, with remainder $22$.
- $q\ge4$: $k\le25$, so the remainder is at most $24$.

__The answer.__ The maximum is $\boxed{32}$, at $k=34$. The first block won here, but the later ones had to be checked.`
    },
    "c-odd": {
      kind: "checkpoint",
      answer: "330",
      q: String.raw`Find the largest remainder when $1{,}000$ is divided by an odd integer $k$ with $1\le k\le500$.`,
      solution: String.raw`The first block is $333<k\le500$. By part 3 of {{ref:blocks}}, the best allowed $k$ is the least odd one, $335$, with remainder $1{,}000-670=\boxed{330}$. On the second block, $250<k\le333$, the left end gives only $1{,}000-3\cdot251=247$, and every later block has $k\le250$, so a remainder below $250$.`
    },
    "e-lehigh10": {
      kind: "example",
      slug: "2010-lehigh-math-contest-33",
      answer: "1508",
      solution: String.raw`__Small steps.__ Let $g(n)=\frac{n^2}{2010}$. Its step is $g(n+1)-g(n)=\frac{2n+1}{2010}$, which is at most $1$ for $n\le1004$. By part 4 of {{ref:blocks}}, the floors for $n=1,\dots,1005$ take every value from $0$ to $\left\lfloor\frac{1005^2}{2010}\right\rfloor=\left\lfloor502.5\right\rfloor=502$: that is $503$ values.

__Large steps.__ For $n\ge1005$ the step is more than $1$, so the floors for $n=1005,\dots,2010$ are distinct. Those for $n=1006,\dots,2010$ are all larger than $502$, which gives $1005$ more values.

__The total.__ $503+1005=\boxed{1508}$.`
    },
    "p-aime07b": {
      kind: "practice",
      slug: "2007-aime-ii-7",
      answer: "553",
      solution: String.raw`The $n$ with $\left\lfloor\sqrt[3]n\right\rfloor=k$ are $k^3\le n\le(k+1)^3-1=k^3+3k^2+3k$. The multiples of $k$ among them are $kj$ for $k^2\le j\le k^2+3k+3$, which number $3k+4$. So $3k+4=70$ gives $k=22$, and the largest $\frac{n_i}k$ is $k^2+3k+3=484+66+3=\boxed{553}$.`
    },
    "p-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-algebra-and-number-theory-6",
      answer: "191999",
      solution: String.raw`__Counts in an interval.__ An interval $[m,m+L)$ of length $L$ contains $\left\lfloor\frac Ld\right\rfloor$ or $\left\lceil\frac Ld\right\rceil$ multiples of $d$, depending on $m$ modulo $d$. Since $\gcd(2000,2021)=1$, the Chinese remainder theorem chooses $m$ modulo both at once, so the most multiples of $2021$ and the fewest of $2000$ occur together. The condition is therefore
$$\left\lceil\frac L{2021}\right\rceil>\left\lfloor\frac L{2000}\right\rfloor.$$

__Blocks of $L$.__ Group $L$ by $k=\left\lfloor\frac L{2000}\right\rfloor$, so $2000k\le L\le2000k+1999$. The condition needs $\left\lceil\frac L{2021}\right\rceil\ge k+1$, that is, $L>2021k$. On the block, the right end $L=2000k+1999$ is best, and it works when $2000k+1999>2021k$, that is, $21k<1999$, or $k\le95$.

__The answer.__ $k=95$ gives $L=2000\cdot95+1999=\boxed{191{,}999}$, which exceeds $2021\cdot95=191{,}995$.`
    },
    "p-hmmt21c": {
      kind: "practice",
      slug: "2021-hmmt-february-combinatorics-3",
      answer: "2800",
      solution: String.raw`__The probability.__ The product ends in $0$ exactly when it is divisible by $2$ and by $5$. Let $o$, $f$ and $g$ be the numbers of integers from $1$ to $N$ that are odd, not divisible by $5$, and coprime to $10$. By inclusion and exclusion on the pairs that fail,
$$p_N=1-\frac{o^2+f^2-g^2}{N^2}.$$

__Deviations by residue.__ Write $o=\frac N2+\alpha$, $f=\frac{4N}5+\beta$ and $g=\frac{2N}5+\gamma$. Then
$$\begin{aligned}&o^2+f^2-g^2-\tfrac{73}{100}N^2\\&\quad=N\left(\alpha+\tfrac85\beta-\tfrac45\gamma\right)+\left(\alpha^2+\beta^2-\gamma^2\right).\end{aligned}$$
The deviations depend only on $r=N\bmod10$. For $r=0$ all three are $0$, and $p_N=\frac{27}{100}$. For $r=1$ they are $\frac12,\frac15,\frac35$: the bracket is $\frac{17}{50}$ and the constant $-\frac7{100}$, so the difference is positive for every $N\ge1$. For $r=2,\dots,9$ the bracket is $\frac{12}{25},\frac{41}{50},\frac{24}{25},\frac12,\frac{16}{25},\frac{49}{50},\frac{28}{25},\frac{73}{50}$ and the constant is at least $-\frac3{25}$ (at $r=6$). Since $N\ge r$, the linear term is at least $\frac{12}{25}\cdot2>\frac3{25}$, so again the difference is positive.

__The answer.__ $p_N\le\frac{27}{100}$, with equality exactly when $10\mid N$. So $100a+b=2700+100=\boxed{2800}$.`
    },
    "c-table": {
      kind: "checkpoint",
      answer: "23",
      q: String.raw`Build the residue table of $\{5,7\}$ modulo $5$, and find the largest integer that is not a sum of $5$s and $7$s.`,
      solution: String.raw`The least sums in the classes $0,1,2,3,4$ are $0,21,7,28,14$ (multiples of $7$). By the least representatives (N3.6.5), the largest missing integer is $28-5=\boxed{23}$, and the number missing is $\frac{0+20+5+25+10}5=12$, which agrees with $\frac{(5-1)(7-1)}2$ from Chapter N2.8.`
    },
    "c-empty": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For the pieces $6$, $10$ and $14$, a student builds the table modulo $6$ and finds $t_0=0$, $t_2=14$ and $t_4=10$, but no entry for the classes $1$, $3$ and $5$. What follows?`,
      choices: [String.raw`The search stopped too early: large enough sums will fill the other classes.`, String.raw`No odd integer is ever a sum, and $8$ is the largest even integer that is not a sum.`, String.raw`The largest integer that is not a sum is $14-6=8$.`, String.raw`All pieces are even, so every even integer is a sum.`],
      solution: String.raw`(B). Every piece is a multiple of $2$, so every sum is even and the odd classes stay empty. In the even classes the largest missing integer is $\max t_r-6=14-6=8$. The tempting (C) uses the formula $\max_rt_r-a$, which needs an entry in every class: here $9$, $11$ and every larger odd number are missing too. (A) mistakes an obstruction for an unfinished search, and (D) forgets the size of the pieces: $2$, $4$ and $8$ are not sums.`
    },
    "e-hmmt98": {
      kind: "example",
      slug: "1998-hmmt-february-advanced-topics-7",
      answer: "1209",
      solution: String.raw`__The table modulo $8$.__ The scores are sums of $8$, $9$ and $19$. Using $9\equiv1$ and $19\equiv3$, the least score in each class is
$$\begin{array}{c|cccccccc}r&0&1&2&3&4&5&6&7\\\hline t_r&0&9&18&19&28&37&38&47\end{array}$$
For example $37=19+18$ beats $9\cdot5=45$, and $47=19+19+9$.

__The missing scores.__ By the least representatives (N3.6.5), in class $r$ the missing scores are $t_r-8,t_r-16,\dots$ down to $r$. The largest are $47-8=39$, then $47-16=31$ in the same class, then $38-8=30$ and $37-8=29$. So the two greatest are $39$ and $31$, and their product is $\boxed{1{,}209}$.

The second largest comes from the same class as the largest. Taking the top entry of each class would give $30$, which is wrong.`
    },
    "p-table": {
      kind: "practice",
      title: "Three coins",
      answer: "29",
      problem: String.raw`What is the largest integer that cannot be written as $6x+10y+15z$ with $x,y,z\ge0$?`,
      solution: String.raw`Work modulo $6$, with $10\equiv4$ and $15\equiv3$. The least sums in the classes $0,\dots,5$ are $0$, $25=10+15$, $20$, $15$, $10$ and $35=10+10+15$. By the least representatives (N3.6.5) the answer is $35-6=\boxed{29}$. No two of the coins are coprime, but the three together are, which is why every class is reached.`
    },
    "p-lehigh20": {
      kind: "practice",
      slug: "2020-lehigh-math-contest-27",
      answer: "49",
      solution: String.raw`__The pieces.__ A step replaces one square by $n^2$ squares, adding $n^2-1$. So the obtainable counts are $1$ plus the sums of the numbers $3,8,15,24,\dots$.

__The table modulo $3$.__ $n^2-1\equiv0\pmod3$ unless $3\mid n$, and then $n^2-1\equiv2$; the least such is $8$. So the least sums in the classes $0,1,2$ are $0$, $16=8+8$ and $8$. The missing sums are $1,4,7,10,13$ in class $1$ and $2,5$ in class $2$ (the least representatives of N3.6.5).

__The answer.__ The unobtainable counts are these plus $1$: $2,5,8,11,14$ and $3,6$. Their sum is $40+9=\boxed{49}$.`
    },
    "p-lehigh13": {
      kind: "practice",
      slug: "2013-lehigh-math-contest-36",
      answer: "359",
      solution: String.raw`__The fewest factorials.__ In any sum of factorials, $i+1$ copies of $i!$ can be replaced by one $(i+1)!$, which lowers the number of terms. Repeating this ends with at most $i$ copies of each $i!$, $n=\sum_if_i\,i!$ with $0\le f_i\le i$. This is the factorial base expansion of $n$, and it is unique: since $\sum_{i<j}i\cdot i!=j!-1$, the places below $j$ can never replace one $j!$, as in an ordinary base. So the fewest factorials adding to $n$ is the digit sum $f_1+f_2+\cdots$ of $n$ in the factorial base.

__The smallest digit sum of $12$.__ We need the least $n$ whose factorial digits add to at least $12$. Below $3\cdot120$ the digit $f_5$ is at most $2$. If $f_5\le1$, the sum is at most $1+2+3+4+1=11$. So $f_5=2$, and the lower digits must reach their maximum, $1+2+3+4=10$:
$$n=2\cdot120+4\cdot24+3\cdot6+2\cdot2+1=\boxed{359}.$$`
    },
    "p-own-squares": {
      kind: "practice",
      title: "A long run without squarefree numbers",
      proof: true,
      problem: String.raw`The numbers $48$, $49$, $50$ are three consecutive integers that are each divisible by a perfect square greater than $1$. Prove that for every $k$ there are $k$ consecutive positive integers with this property.`,
      solution: String.raw`Choose $k$ different primes $p_1,\dots,p_k$, and ask that $p_i^2$ divide the $i$-th number:
$$\begin{aligned}x&\equiv-1\pmod{p_1^2},\\x&\equiv-2\pmod{p_2^2},\\&\ \ \vdots\\x&\equiv-k\pmod{p_k^2}.\end{aligned}$$
The moduli are squares of different primes, so any two of them are coprime, and by the Chinese remainder theorem the system has a solution. Adding a multiple of the product of the moduli makes $x$ positive. Then $x+1,x+2,\dots,x+k$ are consecutive, and $x+i$ is divisible by $p_i^2$. $\square$

We never needed to know where the run is. The Chinese remainder theorem lets each number have its own reason.`
    },
    "p-pumac14": {
      kind: "practice",
      slug: "2014-pumac-division-a-number-theory-6",
      answer: "8",
      solution: String.raw`__An obstruction modulo $3$.__ Every $A_i\equiv-1\pmod3$. Multiply $\sum\frac1{A_i}=1$ by $P=A_1\cdots A_n$. Each term $\frac P{A_i}$ is a product of $n-1$ factors $\equiv-1$, so
$$n(-1)^{n-1}\equiv(-1)^n\pmod3,$$
which forces $n\equiv-1\pmod3$: $n\in\{2,5,8,\dots\}$.

__A size bound.__ $n=2$ needs $\frac1a+\frac1b=1$ with $a\ne b$, impossible. For $n=5$, the largest possible sum uses the five smallest elements:
$$\frac12+\frac15+\frac18+\frac1{11}+\frac1{14}<0.99<1.$$

__A witness for $n=8$.__
$$\begin{aligned}&\frac12+\frac15+\frac18+\frac1{11}\\&\qquad+\frac1{20}+\frac1{41}+\frac1{110}+\frac1{1{,}640}=1,\end{aligned}$$
and every denominator is $\equiv2\pmod3$. The minimum is $\boxed{8}$. The congruence alone would allow $5$; the size bound removes it.`
    },
    "e-hmmt23": {
      kind: "example",
      slug: "2023-hmmt-february-algebra-and-number-theory-7",
      answer: "581",
      solution: String.raw`__A common multiple.__ Let $m=\operatorname{lcm}(a,b,c,d)<1000$. Then $a,b,c,d$ are four distinct divisors of $m$, split into two pairs with the same sum. Distinct pairs with equal sums cannot share an element, so any two different pairs of divisors with the same sum will do.

__A witness.__ For $m=996=4\cdot3\cdot83$, the divisors $83$, $498$, $249$ and $332$ satisfy $83+498=249+332=581$, and their least common multiple is $996$.

__The bound.__ Suppose $a+b=c+d>581$. None of them is $m$ itself: a pair containing $m$ has sum more than $m$, and the other pair has sum at most $\frac m2+\frac m3<m$. So all four are proper divisors, at most $\frac m2$. One element of each pair exceeds $\frac{581}2>\frac m4$, so each pair contains $\frac m2$ or $\frac m3$, one pair each. The pair with $\frac m3$ has sum at most $\frac m3+\frac m4=\frac{7m}{12}$, and with $m\le999$ this is at most $582.75$. A sum of $582$ needs both $\frac m3$ and $\frac m4$ to be divisors, so $12\mid m$, and $\frac{7m}{12}\ge582$ needs $m\ge998$; no multiple of $12$ lies in $[998,999]$. Smaller fourth elements, $\frac m5$ and below, give at most $\frac{8m}{15}<533$. So the largest sum is $\boxed{581}$.`
    },
    "e-transient": {
      kind: "example",
      title: "A power tower with a transient",
      answer: "16",
      problem: String.raw`Find the last two digits of $2^{2^{2026}}$.`,
      solution: String.raw`__A failed shortcut.__ Euler's theorem with $\varphi(100)=40$ needs the base to be coprime to $100$, and $2$ is not. Reducing the exponent modulo $40$ is not justified.

__The cycle and its transient.__ Modulo $25$ the order of $2$ is $20$. Modulo $4$, every $2^e$ with $e\ge2$ is $0$. So for $e\ge2$, $2^e$ modulo $100$ depends only on $e$ modulo $20$; the exponents $0$ and $1$ are the transient.

__The exponent.__ $e=2^{2026}$ is $\equiv0\pmod4$, and modulo $5$ it is $2^{2026}\equiv2^{2}=4$ (the order of $2$ modulo $5$ is $4$, and $2026\equiv2$). So $e\equiv4\pmod{20}$, and $4\ge2$ is in the cycle. Hence $2^e\equiv2^4=\boxed{16}\pmod{100}$. A representative of the wrong kind, such as exponent $0$ for a class $\equiv0\pmod{20}$, would have to be replaced by $20$.`
    },
    "p-aime02": {
      kind: "practice",
      slug: "2002-aime-i-7",
      answer: "428",
      hints: [String.raw`Which term of the expansion has the first digits to the right of the decimal point?`],
      solution: String.raw`__The expansion.__ With $x=10^{2002}$, $y=1$ and $r=\frac{10}7$,
$$\begin{aligned}\left(10^{2002}+1\right)^{10/7}&=10^{2860}+\frac{10}7\cdot10^{858}\\&\quad+\frac{15}{49}\cdot10^{-1144}+\cdots.\end{aligned}$$
The first term is an integer, and the terms after the second add to less than $10^{-1000}$.

__The period of $\frac{10^{859}}7$.__ The second term is $\frac{10^{859}}7$. Its fractional part is $\frac{10^{859}\bmod7}7$, and the order of $10$ modulo $7$ is $6$. As $859\equiv1\pmod6$, the remainder is $3$, and $\frac37=0.428571\ldots$. The tiny tail cannot change the first three digits, so they are $\boxed{428}$.`
    },
    "p-hmmt22": {
      kind: "practice",
      slug: "2022-hmmt-february-algebra-and-number-theory-5",
      answer: "89800",
      hints: [String.raw`What is the average of $\|1\|,\dots,\|n\|$ when $n$ is $3$, $8$ or $15$?`],
      solution: String.raw`__Blocks.__ For $i^2\le k\le(i+1)^2-1$ the values of $\|k\|$ are $0,1,\dots,i,i,\dots,1$, which add to $i(i+1)$. So with $S(n)=\|1\|+\dots+\|n\|$,
$$S\left(J^2-1\right)=\sum_{i=1}^{J-1}i(i+1)=\frac{(J-1)J(J+1)}3,$$
and the average at $n=J^2-1$ is exactly $\frac J3$. Let $D(n)=S(n)-100n$, so that $D\left(J^2-1\right)=\frac{(J^2-1)(J-300)}3$.

__Inside block $i$.__ On the falling half, $u$ steps before the end of the block ($n=(i+1)^2-1-u$ with $0\le u\le i-1$), the last $u$ values were $1,\dots,u$, so with $J=i+1$
$$D(n)=\frac{(J^2-1)(J-300)}3-\frac{u(u-199)}2.$$
On the rising half ($n=i^2+s$ with $0\le s\le i$), $D(n)=D\left(i^2-1\right)+(s+1)\left(\frac s2-100\right)$.

__The first zero.__ In block $i=299$ ($J=300$) the falling half gives $D=-\frac{u(u-199)}2$, which is negative for $199<u\le298$ and zero at $u=199$, that is, $n=89{,}999-199=89{,}800$. The rising half of this block has $D\le-29{,}800+300\cdot49.5<0$.

__Nothing earlier.__ For $i\le296$, $S(n)\le\frac{i(i+1)(i+2)}3$ and $n\ge i^2$, so $\frac{S(n)}n\le\frac i3+1+\frac2{3i}<100$. For $i=297$ and $298$, the falling half has $D\le\frac{(J^2-1)(J-300)}3+4{,}950.125<0$, and the rising half has $D\le\frac{(i^2-1)(i-300)}3+(i+1)\left(\frac i2-100\right)<0$. The answer is $\boxed{89{,}800}$.`
    },
    "p-amc26": {
      kind: "practice",
      slug: "2026-amc-10a-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The possible counts.__ A list of $L$ consecutive integers contains $\left\lfloor\frac L2\right\rfloor$ or $\left\lceil\frac L2\right\rceil$ multiples of $2$ and $\left\lfloor\frac L3\right\rfloor$ or $\left\lceil\frac L3\right\rceil$ multiples of $3$, depending on where it starts. The start modulo $2$ and modulo $3$ can be chosen independently, so every combination occurs.

__A cheap test.__ So $(p,q)$ occurs exactly when some $L\ge1$ has $|L-2p|\le1$ and $|L-3q|\le2$, that is, when $|2p-3q|\le3$ (for $p=q=0$, take $L=1$).

__The count.__ For $q=2t$ the allowed $p$ are $3t-1,3t,3t+1$; for $q=2t+1$ they are $3t,\dots,3t+3$. With $0\le p\le100$:
- Even $q$: $q=0$ gives $2$ values; $q=2,4,\dots,66$ give $3$ each, $99$ in all; $q\ge68$ gives none.
- Odd $q$: $q=1,3,\dots,65$ give $4$ each, $132$ in all; $q=67$ gives $p=99,100$; $q\ge69$ gives none.

The total is $2+99+132+2=235$: $\boxed{\textbf{(D)}}$.`
    },
    "r-arml12": {
      kind: "practice",
      slug: "2012-arml-local-individual-7",
      answer: "56",
      solution: String.raw`__Layers.__ $\lfloor w\rfloor$ counts the integers $k\ge1$ with $k\le w$, so the volume is $\sum_{k\ge1}$ (area of the part of the square where $x+y\ge k$), the exchange of {{ref:floorsum}} with area in place of counting.

__The areas.__ In the square $[0,4]^2$, the area with $x+y\ge k$ is $16-\frac{k^2}2$ for $k\le4$ and $\frac{(8-k)^2}2$ for $4\le k\le8$. For $k=1,\dots,7$ these are $15.5,14,11.5,8,4.5,2,0.5$. Their sum is $\boxed{56}$. {{ref:fig:arml12}} shows the parts of the square.

{{fig:arml12}}`
    },
    "r-sum": {
      kind: "practice",
      title: "Four rounds",
      answer: "520",
      problem: String.raw`Compute $\displaystyle\sum_{x=0}^{40}\left\lfloor\frac{9x+4}{14}\right\rfloor$.`,
      solution: String.raw`By {{ref:floorsum}}:
- $f(9,4,14,41)$: $Y=\left\lfloor\frac{364}{14}\right\rfloor=26$, so it is $41\cdot26-f(14,18,9,26)$.
- $f(14,18,9,26)=\binom{26}2+2\cdot26+f(5,0,9,26)=377+f(5,0,9,26)$.
- $f(5,0,9,26)$: $Y=\left\lfloor\frac{125}9\right\rfloor=13$, so it is $26\cdot13-f(9,13,5,13)$.
- $f(9,13,5,13)=\binom{13}2+2\cdot13+f(4,3,5,13)=104+f(4,3,5,13)$.
- $f(4,3,5,13)$: $Y=\left\lfloor\frac{51}5\right\rfloor=10$, so it is $130-f(5,5,4,10)$.
- $f(5,5,4,10)=\binom{10}2+10+f(1,1,4,10)=55+10=65$, since the floors of $\frac{x+1}4$ for $x=0,\dots,9$ add to $10$.

Back up: $f(4,3,5,13)=65$, $f(9,13,5,13)=169$, $f(5,0,9,26)=169$, $f(14,18,9,26)=546$, and the sum is $1{,}066-546=\boxed{520}$.`
    },
    "r-near": {
      kind: "practice",
      title: "A narrow window",
      answer: "17",
      problem: String.raw`What is the least denominator of a fraction strictly between $\frac7{10}$ and $\frac57$?`,
      solution: String.raw`$10\cdot5-7\cdot7=1$, so by part 3 of {{ref:farey}} the least denominator is $10+7=\boxed{17}$, attained by $\frac{12}{17}$.`
    },
    "r-farey30": {
      kind: "practice",
      title: "A larger window",
      answer: "186",
      problem: String.raw`How many reduced fractions $\frac ab$ satisfy $0<\frac ab\le\frac23$ and $b\le30$?`,
      solution: String.raw`__Counting all pairs.__ With $F(n)=\sum_{b=1}^n\left\lfloor\frac{2b}3\right\rfloor$, the floors for $b=3j+1,3j+2,3j+3$ add to $6j+3$, so $F(3t)=3t^2$. The values needed are $F(1)=0$, $F(2)=1$, $F(3)=3$, $F(4)=5$, $F(5)=8$, $F(6)=12$, $F(7)=16$, $F(10)=33$, $F(15)=75$ and $F(30)=300$.

__The recursion.__ By part 1 of {{ref:farey}}, $R(n)=F(n)-\sum_{d=2}^nR\left(\left\lfloor\frac nd\right\rfloor\right)$, and only the values $\left\lfloor\frac{30}d\right\rfloor$ and their own quotients are needed:
- $R(1)=0$, $R(2)=1$, $R(3)=3$, $R(4)=5-1=4$, $R(5)=8-1=7$;
- $R(6)=12-3-1=8$, $R(7)=16-3-1=12$, $R(10)=33-7-3-1-1=21$;
- $R(15)=75-(12+7+3+3+1+1)=48$.

Then the quotients $\left\lfloor\frac{30}d\right\rfloor$ for $d=2,\dots,15$ are $15,10,7,6,5,4,3,3,3,2,2,2,2,2$, and $1$ for $d\ge16$, where $R(1)=0$. So the subtracted total is $48+21+12+8+7+4+3\cdot3+5\cdot1=114$, and $R(30)=300-114=\boxed{186}$. The strict inequality would remove only $\frac23$, leaving $185$.`
    },
    "r-distinct": {
      kind: "practice",
      title: "Floors of squares",
      answer: "76",
      problem: String.raw`How many distinct values does $\left\lfloor\frac{n^2}{100}\right\rfloor$ take for $n=1,\dots,100$?`,
      solution: String.raw`The step $\frac{2n+1}{100}$ is at most $1$ for $n\le49$, so by part 4 of {{ref:blocks}} the values for $n=1,\dots,50$ are all of $0,\dots,25$: $26$ values. For $n\ge50$ the step exceeds $1$, so the values for $n=51,\dots,100$ are distinct and larger than $25$: $50$ more. The total is $\boxed{76}$.`
    },
    "r-frob": {
      kind: "practice",
      title: "Sevens, tens and twelves",
      answer: "25",
      problem: String.raw`What is the largest integer that is not a sum of $7$s, $10$s and $12$s?`,
      solution: String.raw`Modulo $7$, $10\equiv3$ and $12\equiv5$. The sums of $10$s and $12$s up to $36$ give the least entries $t_0=0$, $t_1=22$, $t_2=30$, $t_3=10$, $t_4=32$, $t_5=12$, $t_6=20$. By the least representatives (N3.6.5) the answer is $32-7=\boxed{25}$.`
    },
    "r-last": {
      kind: "practice",
      title: "Powers of six",
      answer: "56",
      problem: String.raw`Find the last two digits of $6^{2026}$.`,
      solution: String.raw`Modulo $4$, $6^e\equiv0$ for $e\ge2$; modulo $25$, $6$ has order $5$ ($6^5=7776\equiv1$). So for $e\ge2$, $6^e$ modulo $100$ depends on $e$ modulo $5$, and $6^2=36$, $6^3=16$, $6^4=96$, $6^5=76$, $6^6=56$, then $6^7\equiv36$ again. Since $2026\equiv1\pmod5$, the exponent reduces to $6$, not to $1$, and the answer is $\boxed{56}$. Reducing to $1$ would give $06$, but $6^1$ is the transient, outside the cycle.`
    },
    "h-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-february-algebra-and-number-theory-5",
      answer: "32/55",
      hints: [String.raw`How does $n_1+\dots+n_{10}$ depend on $\log_{10}m$, and what happens to it when $m$ is multiplied by $10$?`],
      solution: String.raw`__A step function.__ The number of digits of $m^i$ is $\lfloor ix\rfloor+1$ with $x=\log_{10}m$. So $N=10+s(x)$ with $s(x)=\sum_{i=1}^{10}\lfloor ix\rfloor$, a nondecreasing step function with $s(x+1)=s(x)+55$.

__The values in one period.__ On $[k,k+1)$, $s$ jumps exactly at the points $k+\frac ji$ with $0\le j<i\le10$, and it is constant between jumps. The distinct jump points are the reduced fractions in $[0,1)$ with denominator at most $10$: $1+\sum_{i=2}^{10}\varphi(i)=1+31=32$ of them. So $s$ takes exactly $32$ of the $55$ integers in $[s(k),s(k)+55)$.

__Reaching them.__ Each value is taken on an interval of positive length, and for large $m$ the gaps $\log_{10}(m+1)-\log_{10}m$ are smaller than any such interval, so every value with $x$ large enough is reached by some $m$. The density is $\boxed{\frac{32}{55}}$.`
    },
    "h-aime23": {
      kind: "practice",
      slug: "2023-aime-i-10",
      answer: "944",
      hints: [String.raw`How large would the sum be without the floors, and for which $a$ can that be small?`],
      solution: String.raw`__Main term and remainders.__ Let $r_n$ be the remainder of $n^2-na$ modulo $5$. Then
$$\begin{aligned}5U&=\sum_{n=1}^{2023}\left(n^2-na\right)-\sum r_n\\&=2023\cdot1012\cdot(1349-a)-\sum r_n,\end{aligned}$$
using $\sum n^2=\frac{2023\cdot2024\cdot4047}6$, $\sum n=\frac{2023\cdot2024}2$ and $4047=3\cdot1349$.

__The value of $a$.__ $0\le\sum r_n\le4\cdot2023$. If $a\ne1349$ the main term has size at least $2023\cdot1012$, and $|U|$ is far above $1000$. So $a=1349$, and $U=-\frac{\sum r_n}5$.

__The remainders.__ $a\equiv4$, so $n^2-na\equiv n^2+n=n(n+1)\pmod5$, which for $n\equiv0,1,2,3,4$ is $0,2,1,2,0$: $5$ per period. $2023=5\cdot404+3$, and the last three terms ($n\equiv1,2,3$) add $5$. So $\sum r_n=2025$, $U=-405$, and $a+U=\boxed{944}$.`
    },
    "h-aime13": {
      kind: "practice",
      slug: "2013-aime-ii-14",
      answer: "512",
      hints: [String.raw`For $n=100$, which $k$ gives the largest remainder, and what is the quotient there?`],
      solution: String.raw`__The first block.__ For $\frac n3<k\le\frac n2$ the quotient is $2$, and by part 2 of {{ref:blocks}} the best $k$ is $\left\lfloor\frac n3\right\rfloor+1$. With $n=3t+s$ ($0\le s\le2$) the remainder there is $n-2(t+1)=t+s-2$.

__The other blocks.__ For quotient $3$ the best remainder is $n-3\left(\left\lfloor\frac n4\right\rfloor+1\right)\le\frac n4-\frac34$, and for quotient $4$ or more the remainder is less than $k\le\frac n4$, so at most $\frac n4-1$. Since $t+s-2=\frac{n-s}3+s-2>\frac n4-\frac34$ whenever $n+8s>15$, the first block wins for every $n\ge20$. So $F(n)=\left\lfloor\frac n3\right\rfloor+(n\bmod3)-2$.

__The sum.__ Over $n=20,\dots,100$: $\sum\left\lfloor\frac n3\right\rfloor=1593$, $\sum(n\bmod3)=81$, and the $81$ terms subtract $162$. So $\sum F(n)=1512$, and the remainder modulo $1000$ is $\boxed{512}$.`
    },
    "h-hmmt07": {
      kind: "practice",
      slug: "2007-hmmt-february-combinatorics-10",
      answer: "1430",
      hints: [String.raw`Which integers must every supported set contain? How many are left to decide?`, String.raw`Each remaining integer is $9y-8u$. How do $u$ and $y$ change when $8$ or $9$ is added?`],
      solution: String.raw`__The gaps.__ $S$ contains $0$ and is closed under $+8$ and $+9$, so it contains every sum $8x+9y$ with $x,y\ge0$. The table of $\{8,9\}$ modulo $8$ (the least representatives of N3.6.5) has the entry $9y$ in the class of $y$, for $0\le y\le7$. So each integer is $8x+9y$ with a unique $0\le y\le7$, and it is a sum of $8$s and $9$s exactly when $x\ge0$. So the positive non-sums, the gaps, are $9y-8u>0$ with $u\ge1$, which means $1\le u\le y\le7$: $28$ gaps in a triangle.

__The closure.__ Adding $8$ to the gap $(u,y)$ gives $(u-1,y)$, a gap or (when $u=1$) a sum; adding $9$ gives $(u,y+1)$, a gap when $y<7$ and a sum when $y=7$. So $S$ is decided by a set $G$ of gaps that is closed under lowering $u$ and raising $y$ within the triangle, and every such $G$ gives a supported set.

__Catalan.__ Such a $G$ is cut off from the rest of the triangle by a staircase: in each row $y$ it contains the cells $u\le h_y$, and closure forces $h_y\le h_{y+1}$ with $0\le h_y\le y$. These staircases are the lattice paths that stay on one side of the diagonal of an $8\times8$ grid, counted by the Catalan number (C2.7.3) $C_8=\frac1{9}\binom{16}8=\boxed{1{,}430}$.`
    },
    "h-aime15": {
      kind: "practice",
      slug: "2015-aime-i-14",
      answer: "483",
      hints: [String.raw`What is the area over one block $k^2\le x<(k+1)^2$, and when is a half-integer area an integer?`, String.raw`What is the parity of $(j+1)^4-j^4$?`],
      solution: String.raw`__The area.__ For $k^2\le n<(k+1)^2$,
$$2A(n)=\sum_{j=1}^{k-1}j\left((j+1)^4-j^4\right)+k\left(n^2-k^4\right).$$

__Modulo $2$.__ $(j+1)^4-j^4$ is odd, so the sum is $\equiv\sum_{j=1}^{k-1}j=\frac{k(k-1)}2$. Since $x^2\equiv x$, the last term is $\equiv k(n-k)$. So $A(n)$ is an integer exactly when $\frac{k(k-1)}2+k(n-k)$ is even:
- $k\equiv0\pmod4$: always, $2k+1$ values of $n$;
- $k\equiv2\pmod4$: never;
- $k\equiv1\pmod4$: when $n$ is odd, $k+1$ values;
- $k\equiv3\pmod4$: when $n$ is even, $k$ values.

__The count.__ For $2\le n\le1000$, $k$ runs from $1$ to $31$, with $n\ge2$ in block $1$ and $n\le1000$ in block $31$. The blocks $k=4,8,\dots,28$ give $231$; $k=5,9,\dots,29$ give $126$ and $k=1$ gives $1$ ($n=3$); $k=3,7,\dots,27$ give $105$ and $k=31$ gives $20$ ($n=962,\dots,1000$ even). The total is $231+127+125=\boxed{483}$. {{ref:fig:aime15}} shows the region for $n=12$.

{{fig:aime15}}`
    }
  },
  review: { title: "Review Problems", items: ["r-near", "r-distinct", "r-frob", "r-last", "r-sum", "r-arml12", "r-farey30"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt20", "h-aime23", "h-aime13", "h-hmmt07", "h-aime15"] },
  marks: { hard: ["p-partner", "r-farey30", "h-aime13", "h-hmmt07"], veryHard: ["h-aime15"] }
};
