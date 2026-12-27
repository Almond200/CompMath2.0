// Combinatorics & Probability III · curriculum/packets/C3.6.md and tools/curriculum/verify/c3_06.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.6"] = {
  title: "Advanced Generating Functions and Coefficient Methods",
  opening: {
    body: String.raw`Chapter C2.8 stored counts as the coefficients of a power series, multiplied series for independent choices, evaluated at $1$ and $-1$, used partial fractions and a second marker, and proved Euler's theorem by canceling factors. This chapter asks what a coefficient method is allowed to do: which substitutions keep the objects counted, when a series can be inverted, which cancellations are legal when only a remainder is wanted, and what a division costs.

{{item:e-open}}

{{item:c-open}}

Grouping exponents by their class needs only multiplication and addition, so it survives in any arithmetic; averaging over roots of unity divides by the number of classes. Section 1 changes the variables of a two-marker series, Section 2 inverts series and extracts coefficients from rational functions, Section 3 (optional) transforms partition products, and Section 4 filters coefficients by exponent class, over the integers and modulo a prime. Section 5 (optional) solves the Catalan equation.

### What you need

- Generating functions, their products and stars and bars (C2.8.1, C2.8.2); closed forms by partial fractions (C2.8.3, A2.14.4).
- Partitions as Ferrers diagrams (C2.8.4); stars and bars with caps (C2.7.1).
- Geometric series (A1.9).
- Complex numbers and roots of unity (A2.20) and binomial coefficients modulo a prime (N2.5.6), for Section C3.6.4.
- Marked counts (C3.2.1) and partitions in a rectangle (C3.4.2).`
  },
  sections: {
    "C3.6.1": {
      body: String.raw`### Markers and substitutions

Write $[x^n]F$ for the coefficient of $x^n$ in $F$. When objects have a size $n$ and a statistic $k$ (fixed points, hits, changes, parts), the number $a_{n,k}$ of objects of size $n$ with statistic $k$ is stored in
$$F(x,y)=\sum_{n,k}a_{n,k}x^ny^k,$$
where $y$ is the __marker__ of the statistic. Substituting for $y$ changes what is counted.

:::theorem subs | Substituting for a marker
1. $F(x,1)$ counts objects by size alone, and $F(x,0)$ counts the objects with statistic $0$.
2. $F(x,1+y)=\sum_{n,j}N_{n,j}x^ny^j$, where $N_{n,j}=\sum_k\binom kja_{n,k}$ counts objects of size $n$ with $j$ of their hits marked. Conversely,

$$a_{n,k}=\sum_j(-1)^{j-k}\binom jkN_{n,j}.$$

3. For $r\ge0$, $\frac1{r!}\frac{\partial^rF}{\partial y^r}(x,1)=\sum_n\Bigl(\sum_k\binom kra_{n,k}\Bigr)x^n$. For $r=1$ this is the total of the statistic over the objects of each size.
:::

__Proof.__ 1. Setting $y=1$ replaces each $y^k$ by $1$; setting $y=0$ keeps only the terms with $k=0$. 2. By the binomial theorem $(1+y)^k=\sum_j\binom kjy^j$, and $\binom kj$ is the number of ways to mark $j$ of the $k$ hits. For the converse, $F(x,y)=F\bigl(x,1+(y-1)\bigr)=\sum N_{n,j}x^n(y-1)^j$, and $[y^k](y-1)^j=(-1)^{j-k}\binom jk$. 3. Differentiating $y^k$ $r$ times gives $k(k-1)\cdots(k-r+1)y^{k-r}$; divided by $r!$ and evaluated at $y=1$ it is $\binom kr$. $\square$

Part 2 is the inversion of marked counts from Section C3.2.1 written as a change of variable: the marked counts $N_{n,j}$ are easy because a marked hit is placed first and the rest is free, and the exact counts come back by substituting $y-1$.

{{item:e-fixed}}

{{item:c-subs}}

Part 3 turns sums of a statistic, or of its square, into derivatives. A square is not a binomial coefficient, but $k^2=2\binom k2+\binom k1$, so it needs two derivatives.

{{item:e-blocks}}

{{item:c-deriv}}

A product of series designs the objects: one factor for each independent choice, with the marker placed in the factor where the statistic is decided.

### Practice

{{item:p-runs}}

{{item:p-comp}}

{{item:p-aime94}}

{{item:p-cmimc21}}`
    },
    "C3.6.2": {
      body: String.raw`### Inverses and rational generating functions

A power series is used here only as a sequence of coefficients: sums and products are computed coefficient by coefficient, and a coefficient of a product uses finitely many coefficients of the factors. Nothing about convergence is needed until a series is evaluated at a number.

:::theorem inverse | Inverting a series
Let $A(x)=\sum a_nx^n$ with $a_0=1$. There is exactly one series $B(x)=\sum b_nx^n$ with $A(x)B(x)=1$, given by
$$b_0=1,\qquad b_n=-\sum_{k=1}^na_kb_{n-k}\quad(n\ge1).$$
In particular, if $Q(x)=1-c_1x-\cdots-c_dx^d$ and $P(x)$ is a polynomial, the coefficients $f_n$ of $P(x)/Q(x)$ satisfy $f_n=c_1f_{n-1}+\cdots+c_df_{n-d}$ for every $n>\deg P$.
:::

__Proof.__ The coefficient of $x^n$ in $AB$ is $\sum_{k=0}^na_kb_{n-k}$. It must be $1$ for $n=0$ and $0$ for $n\ge1$: the first condition says $b_0=1$, and for $n\ge1$ the condition is $b_n+\sum_{k\ge1}a_kb_{n-k}=0$, which determines $b_n$ from the earlier coefficients. So $B$ exists and is unique. For the second part, $Q(x)\cdot\frac{P(x)}{Q(x)}=P(x)$ has no terms above $\deg P$, and the coefficient of $x^n$ on the left is $f_n-c_1f_{n-1}-\cdots-c_df_{n-d}$. $\square$

So "the generating function is $P/Q$" and "the sequence satisfies the recurrence read from $Q$, with initial values read from $P$" are the same statement. Closed forms come from factoring $Q$.

:::theorem pole | Repeated poles
1. $[x^n]\dfrac1{(1-\alpha x)^k}=\dbinom{n+k-1}{k-1}\alpha^n$.
2. If $Q(x)=\prod_i(1-\alpha_ix)^{k_i}$ with distinct $\alpha_i$ and $\deg P<\deg Q$, then $[x^n]\frac{P}{Q}=\sum_ip_i(n)\alpha_i^n$, where $p_i$ is a polynomial of degree less than $k_i$.
:::

__Proof.__ 1. The product of $k$ geometric series $\frac1{1-\alpha x}$ has, as coefficient of $x^n$, $\alpha^n$ times the number of ways to write $n$ as an ordered sum of $k$ nonnegative integers, which is $\binom{n+k-1}{k-1}$ by stars and bars (C2.7.1). 2. Partial fractions (A2.14.4) write $P/Q$ as a sum of terms $\frac{c}{(1-\alpha_ix)^j}$ with $j\le k_i$, and by part 1 the term contributes $c\binom{n+j-1}{j-1}\alpha_i^n$, a polynomial in $n$ of degree $j-1$ times $\alpha_i^n$. $\square$

{{item:e-three}}

{{item:c-inv}}

{{item:e-aime22}}

Partial fractions divide by differences of roots, and the coefficients $\frac c{(1-\alpha x)^j}$ are found by division. When only remainders modulo a prime are wanted, two roots can become equal, or a needed division can be impossible; the recurrence from {{ref:inverse}} never divides, so it always works.

{{item:c-modrec}}

### Practice

{{item:p-hmmt06}}

{{item:p-lehigh21}}

{{item:p-lehigh22}}

{{item:p-pumac19}}

{{item:p-bmt18}}`
    },
    "C3.6.3": {
      body: String.raw`### Partition products

An infinite product like $\prod_{k\ge1}\frac1{1-x^k}$ is a series only because each coefficient is decided by finitely many factors.

:::theorem stable | Working to a fixed degree
Let $f_1,f_2,\dots$ be series with $f_k=1+(\text{terms of degree at least }k)$. Then for each $n$, the coefficient of $x^n$ in $f_1f_2\cdots f_N$ is the same for every $N\ge n$. This common value defines $[x^n]\prod_{k\ge1}f_k$, and products, quotients and cancellations of such products may be checked degree by degree using only the factors with $k\le n$.
:::

__Proof.__ For $N\ge n$, $f_1\cdots f_{N+1}=f_1\cdots f_N+f_1\cdots f_N\,(f_{N+1}-1)$, and every term of the second product has degree at least $N+1>n$. $\square$

Chapter C2.8 used this to cancel $\prod(1+x^k)=\prod\frac{1-x^{2k}}{1-x^k}$. The same cancellation with $d$ in place of $2$ gives a family of identities.

:::theorem glaisher | Parts not divisible by d
For each $d\ge2$ and $n$, the partitions of $n$ with no part divisible by $d$ are as many as the partitions of $n$ in which no part appears $d$ or more times. A bijection sends a part $m$ (with $d\nmid m$) appearing $e$ times, where $e=\sum_ie_id^i$ in base $d$, to the parts $md^i$ appearing $e_i$ times each.
:::

__Proof.__ By {{ref:stable}}, compare the products degree by degree:
$$\begin{aligned}\prod_{k\ge1}\bigl(1+x^k+\cdots+x^{(d-1)k}\bigr)&=\prod_{k\ge1}\frac{1-x^{dk}}{1-x^k}\\&=\prod_{d\nmid k}\frac1{1-x^k},\end{aligned}$$
because each numerator factor $1-x^{dk}$ cancels the denominator factor with exponent $dk$, and every exponent divisible by $d$ is canceled once. The left side counts partitions with each multiplicity below $d$, the right side partitions with no part divisible by $d$. For the bijection, every positive integer is $md^i$ with $d\nmid m$ in exactly one way, and every multiplicity has exactly one base-$d$ expansion, so the map can be undone: collect the parts $md^i$ with the same $m$ and read their multiplicities as base-$d$ digits. $\square$

The bijection does not keep the number of parts. A part $m$ appearing $e$ times becomes $s_d(e)$ parts, where $s_d(e)$ is the sum of the base-$d$ digits of $e$; the statistic that the identity preserves is the size, and the number of parts changes from $\sum e$ to $\sum s_d(e)$.

{{item:e-glaisher}}

{{item:c-glaisher}}

A product formula can also be checked against a recursion. Section C3.4.2 drew a partition with at most $a$ parts, each at most $b$, in an $a\times b$ rectangle, and proved that the area polynomials satisfy $G_{a,b}=G_{a,b-1}+q^bG_{a-1,b}$ with $G_{0,b}=G_{a,0}=1$.

:::theorem gauss | The rectangle product
$$G_{a,b}(q)=\prod_{i=1}^a\frac{1-q^{b+i}}{1-q^i}.$$
:::

__Proof.__ Call the product $H_{a,b}$; then $H_{0,b}=1$ (an empty product) and $H_{a,0}=1$ (each factor is $1$). The factors $1-q^{b+i-1}$ with $2\le i\le a$ appear in both $H_{a,b}$ and $H_{a,b-1}$, so
$$\begin{aligned}&H_{a,b}-H_{a,b-1}\\&\quad=\frac{\prod_{i=2}^a(1-q^{b+i-1})\cdot\bigl((1-q^{a+b})-(1-q^b)\bigr)}{\prod_{i=1}^a(1-q^i)}.\end{aligned}$$
The last bracket is $q^b(1-q^a)$, and canceling $1-q^a$ leaves $q^b\prod_{i=1}^{a-1}\frac{1-q^{b+i}}{1-q^i}=q^bH_{a-1,b}$. So $H$ satisfies the recursion and the boundary values of $G$, and the two agree by induction on $a+b$. $\square$

For $a=b=3$, the product $\frac{(1-q^4)(1-q^5)(1-q^6)}{(1-q)(1-q^2)(1-q^3)}$ expands to the polynomial $1+q+2q^2+3q^3+3q^4+3q^5+3q^6+2q^7+q^8+q^9$ found in Chapter C3.4 by the recursion. At $q=1$ each factor tends to $\frac{b+i}i$, and the product becomes $\binom{a+b}a$, the number of lattice paths.

{{item:e-dice}}

### Practice

{{item:p-gauss}}

{{item:p-distinct}}

{{item:p-umd25}}`
    },
    "C3.6.4": {
      body: String.raw`### Filters and coefficients modulo a prime

Many questions ask for $S_r=\sum_{k\equiv r\pmod m}a_k$, the coefficients of $F(x)=\sum a_kx^k$ grouped by exponent class. There are two ways to get them.

:::theorem cyclic | Reducing modulo x^m - 1
The remainder of $F(x)$ on division by $x^m-1$ is $\sum_{r=0}^{m-1}S_rx^r$. The remainder of a product is the remainder of the product of the remainders, so the class sums of $FG$ can be computed from those of $F$ and $G$ by multiplying and reducing exponents modulo $m$, with no division.
:::

__Proof.__ $x^k-x^r$ is divisible by $x^m-1$ when $k\equiv r\pmod m$, because $x^m\equiv1$ gives $x^k\equiv x^r$. So $F\equiv\sum_rS_rx^r$, and a polynomial of degree less than $m$ is its own remainder. For products, if $F\equiv R$ and $G\equiv T$ then $FG-RT=F(G-T)+(F-R)T$ is divisible by $x^m-1$. $\square$

:::theorem filter | The roots-of-unity filter | the roots-of-unity filter
Let $\omega=e^{2\pi i/m}$. Then
$$S_r=\frac1m\sum_{j=0}^{m-1}\omega^{-jr}F(\omega^j).$$
:::

__Proof.__ The right side is $\sum_ka_k\cdot\frac1m\sum_{j=0}^{m-1}\omega^{j(k-r)}$. If $m\mid k-r$, every term of the inner sum is $1$ and the average is $1$. Otherwise $z=\omega^{k-r}\ne1$ satisfies $z^m=1$, and the geometric sum $\sum_{j=0}^{m-1}z^j=\frac{z^m-1}{z-1}=0$. $\square$

{{ref:fig:unity}} shows the fifth roots of unity. The filter needs $F$ only at $m$ points, which is fast when $F$ is a product; but it ends with a division by $m$.

{{fig:unity}}

{{item:e-sub5}}

{{item:c-div}}

When only a remainder modulo a prime $p$ is wanted, the coefficients themselves can be reduced first.

:::theorem frob | Raising to the p-th power modulo p
Let $p$ be prime. For polynomials with integer coefficients, $(F+G)^p\equiv F^p+G^p$ and $F(x)^p\equiv F(x^p)$ coefficientwise modulo $p$. In particular $(1+x)^p\equiv1+x^p$, and if $n=\sum n_ip^i$ and $k=\sum k_ip^i$ in base $p$, then
$$\binom nk\equiv\prod_i\binom{n_i}{k_i}\pmod p.$$
:::

__Proof.__ The binomial coefficients $\binom pj$ with $0<j<p$ are divisible by $p$, since $p$ divides $p!$ but not $j!(p-j)!$; this gives the first statement, and by induction on the number of terms $(\sum c_ix^i)^p\equiv\sum c_i^px^{ip}\equiv\sum c_ix^{ip}$, using $c^p\equiv c$ (Fermat). Then $(1+x)^n=\prod_i\bigl((1+x)^{p^i}\bigr)^{n_i}\equiv\prod_i(1+x^{p^i})^{n_i}$. Choosing $x^{k_ip^i}$ from the $i$-th factor, with $0\le k_i\le n_i<p$, gives each exponent $k$ at most once, because base-$p$ expansions are unique; so the coefficient of $x^k$ is $\prod\binom{n_i}{k_i}$, or $0$ if some digit $k_i$ exceeds $n_i$. This is the argument of Section N2.5.6. $\square$

Now the two methods can be compared. Modulo a prime $p$ that divides $m$, the filter's last step, dividing by $m$, is impossible; reducing modulo $x^m-1$ and modulo $p$ together is always possible, because it only multiplies and adds. One more rule: do not cancel a factor. Modulo $x^m-1$, the polynomial $1+x$ can be a factor of zero (for even $m$, $(1+x)(1-x+x^2-\cdots-x^{m-1})=1-x^m\equiv0$), so $(1+x)A\equiv(1+x)B$ does not give $A\equiv B$.

{{item:e-aime26}}

{{item:c-cancel}}

{{item:c-frob}}

The two markers of Section 1 and the filter work together: a derivative weights each object by its statistic, and the filter keeps the objects in one class.

{{item:e-wind}}

{{fig:spider}}

### Practice

{{item:p-pumac23}}

{{item:p-pumac18}}

{{item:p-mmaths}}

{{item:p-umd21}}

{{item:p-bmt19}}

{{item:p-ahsme89}}

{{item:p-aime07}}`
    },
    "C3.6.5": {
      body: String.raw`### The Catalan series

A Dyck path of semilength $n$ has $n$ up steps and $n$ down steps and never goes below its starting level. A nonempty Dyck path splits uniquely at its first return to the starting level: an up step, a Dyck path, a down step, then a Dyck path. With $C(x)=\sum c_nx^n$ counting Dyck paths by semilength, this unique split says
$$C(x)=1+xC(x)^2.$$

:::theorem catalan | The Catalan equation
The equation $C=1+xC^2$ has exactly one power series solution, and its coefficients are $c_n=\frac1{n+1}\binom{2n}n$. As a function, $C(x)=\frac{1-\sqrt{1-4x}}{2x}$.
:::

__Proof.__ Comparing coefficients of $x^n$ for $n\ge1$ gives $c_n=\sum_{i=0}^{n-1}c_ic_{n-1-i}$, and $c_0=1$ from the constant term: every coefficient is forced, so there is one solution. Solving the quadratic $xC^2-C+1=0$ gives $\frac{1\pm\sqrt{1-4x}}{2x}$. With the plus sign the numerator tends to $2$ as $x\to0$, so this branch behaves like $\frac1x$ and is not a power series. With the minus sign, $\sqrt{1-4x}=\sum_k\binom{1/2}k(-4x)^k$ starts $1-2x-\cdots$, the constant terms cancel, and the coefficient of $x^n$ in $\frac{1-\sqrt{1-4x}}{2x}$ is $-\frac12\binom{1/2}{n+1}(-4)^{n+1}=\frac1{n+1}\binom{2n}n$. A check of the first values, $1,1,2,5,14$, against the recursion confirms the branch. $\square$

The split also marks statistics. A path with $k$ returns to the starting level is a sequence of $k$ primitive pieces (up, Dyck path, down), each with series $xC$; so $\frac1{1-y\,xC(x)}$ counts Dyck paths with $y$ marking returns. Because $C(1-xC)=1$ by the equation, $\frac1{1-xC}=C$, and identities such as $C^2=\frac{C-1}x$ turn powers of $C$ into single Catalan numbers.

{{item:e-returns}}

{{fig:dyck}}

{{item:c-branch}}

### Practice

{{item:p-total}}

{{item:p-first}}

{{item:p-cmimc18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Markers.__ Setting a marker to $1$ forgets, to $0$ forbids, to $1+y$ marks hits (the inversion of marked counts is the substitution $y-1$), and derivatives at $1$ sum binomial coefficients of the statistic.
- __Inverses.__ A series with constant term $1$ has a unique inverse by recursion; a rational function's coefficients satisfy the recurrence read from its denominator, and a pole of order $k$ gives a polynomial of degree below $k$ times a power.
- __Products.__ Infinite products are computed degree by degree; canceling $1-x^{dk}$ exchanges parts not divisible by $d$ with multiplicities below $d$, changing the number of parts; the rectangle's area polynomial is a product, proved by its recursion.
- __Filters.__ Reducing modulo $x^m-1$ lists the class sums with no division; averaging over roots of unity gives them but divides by $m$; modulo a prime, $(1+x)^p\equiv1+x^p$ reduces exponents, and no factor may be canceled.

### Signals to look for

- Objects counted by size and by a second statistic: a marker $y$, then set it to $1$, $0$ or $1+y$.
- A rational generating function, or a recurrence with known initial terms: read the recurrence from the denominator; a repeated pole gives a polynomial factor.
- Partitions with restricted parts or multiplicities: an infinite product, worked degree by degree, and a canceled factor that exchanges one condition for another.
- Coefficients summed by exponent class: the remainder modulo $x^m-1$, or the average over roots of unity when division is allowed.
- A coefficient or a binomial coefficient modulo a prime: $(1+x)^p\equiv1+x^p$.
- A structure that splits at its first return: the Catalan equation.

### Where this goes next

Chapter C3.7 counts colorings up to symmetry: Burnside's lemma is an average over a group, and its division by the size of the group is exact over the integers but meets the same obstacle as the filter when only a remainder is wanted. Chapter C3.11 returns to a modulus that divides the size of the group.

### Reference cards

- [[generating-function-method]] Counting by multiplying series.
- [[linear-recurrence]] The recurrence read from a denominator.
- [[partitions]] Partition products and the identities they prove.
- [[roots-of-unity-filter]] Sums of coefficients by exponent class.
- [[lucas-theorem]] Binomial coefficients modulo a prime.
- [[catalan-numbers]] The Catalan series and its coefficients.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two ways to group coefficients",
      answer: "72",
      problem: String.raw`Let $S_r$ be the sum of the binomial coefficients $\binom8k$ with $k\equiv r\pmod4$. Compute $S_0$ by grouping exponents and by averaging over the fourth roots of unity, and compare the two computations modulo $2$.`,
      solution: String.raw`__Grouping.__ $S_0=\binom80+\binom84+\binom88=1+70+1=\boxed{72}$. In the same way $S_1=8+56=64$, $S_2=28+28=56$ and $S_3=56+8=64$.

__Averaging.__ With $F(x)=(1+x)^8$, the values at $1,i,-1,-i$ are $256$, $(1+i)^8=(2i)^4=16$, $0$ and $(1-i)^8=16$. Their average is $\frac{256+16+0+16}4=72$.

__Modulo 2.__ All four class sums are even. Grouping needs only additions, so it can be done with remainders: $(1+x)^8\equiv1+x^8$ modulo $2$, and reducing exponents modulo $4$ gives $1+1=2\equiv0$, so every $S_r$ is even. The average cannot be computed with remainders modulo $2$: it ends by dividing by $4$, and $4\equiv0$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In {{ref:e-open}}, which step of the averaging computation cannot be carried out with remainders modulo $2$?`,
      choices: [String.raw`Evaluating $(1+i)^8=16$`, String.raw`Adding the four values`, String.raw`Dividing the sum by $4$`, String.raw`Grouping the exponents by class`],
      solution: String.raw`(C). Evaluating and adding are multiplications and additions, which remainders respect. Dividing by $4$ asks for a remainder $r$ with $4r\equiv288$, and modulo $2$ every $r$ works because $4\equiv0$; the division gives no information. (D) is not a step of the averaging at all.`
    },
    "e-fixed": {
      kind: "example",
      title: "Fixed points by substitution",
      answer: "135",
      problem: String.raw`How many permutations of $\{1,\dots,6\}$ have exactly two fixed points? Find the answer from the marked counts and the substitution $y\mapsto y-1$.`,
      solution: String.raw`__Marked counts.__ To mark $j$ fixed points, choose them, $\binom6j$ ways, and permute the other $6-j$ elements freely: $N_j=\binom6j(6-j)!=\frac{720}{j!}$. So $\sum_jN_jy^j$ is the series with marked fixed points, and by {{ref:subs}}, part 2, the exact counts are its coefficients after substituting $y-1$.

__The inversion.__
$$\begin{aligned}a_2&=\sum_{j=2}^6(-1)^{j-2}\binom j2\frac{720}{j!}=360\sum_{i=0}^4\frac{(-1)^i}{i!}\\&=360\cdot\frac9{24}=\boxed{135}.\end{aligned}$$
This is $\binom62$ times the $9$ derangements of the other four elements, as a direct count also shows.`
    },
    "c-subs": {
      kind: "checkpoint",
      answer: "265",
      q: String.raw`In {{ref:e-fixed}}, the series $F(y)=\sum_ka_ky^k$ counts the permutations of $6$ elements by fixed points. What is $F(0)$?`,
      solution: String.raw`$F(0)=a_0$, the number of permutations with no fixed point: $\sum_j(-1)^j\frac{720}{j!}=720-720+360-120+30-6+1=\boxed{265}$.`
    },
    "e-blocks": {
      kind: "example",
      title: "The square of the number of runs",
      answer: "33280",
      problem: String.raw`For each binary word of length $10$, let $R$ be its number of runs (maximal blocks of equal letters). Find the sum of $R^2$ over all $2^{10}$ words.`,
      solution: String.raw`__The marker.__ Mark the changes between neighbors by $y$. The first letter is free and each of the $9$ later letters either repeats ($1$) or changes ($y$), so $F(y)=2(1+y)^9$. The number of runs is $R=1+c$, where $c$ is the number of changes.

__Derivatives.__ $R^2=1+3c+c(c-1)=1+3\binom c1+2\binom c2$. By {{ref:subs}}, part 3, the sums are $F(1)=1024$, $F'(1)=2\cdot9\cdot2^8=4608$ and $F''(1)=2\cdot9\cdot8\cdot2^7=18432$, where $F''(1)=2\sum\binom c2$. So
$$\sum R^2=1024+3\cdot4608+18432=\boxed{33280}.$$`
    },
    "c-deriv": {
      kind: "checkpoint",
      answer: "80",
      q: String.raw`What is the sum of $\binom{|S|}2$ over all subsets $S$ of $\{1,2,3,4,5\}$?`,
      solution: String.raw`Mark the elements of $S$: $F(y)=(1+y)^5$, and the sum is $\frac12F''(1)=\binom52\cdot2^3=\boxed{80}$. Directly: choose the pair, $10$ ways, and any subset of the other three elements, $8$ ways.`
    },
    "p-runs": {
      kind: "practice",
      title: "Runs in three letters",
      answer: "3159",
      problem: String.raw`Find the total number of runs in all $3^6$ words of length $6$ in the letters $a$, $b$, $c$.`,
      solution: String.raw`Mark the changes: the first letter has $3$ choices and each later letter repeats ($1$) or changes ($2y$), so $F(y)=3(1+2y)^5$. The total of the changes is $F'(1)=3\cdot5\cdot2\cdot3^4=2{,}430$, and each word has one more run than changes: $729+2{,}430=\boxed{3{,}159}$.`
    },
    "p-comp": {
      kind: "practice",
      title: "Exactly three ones",
      answer: "104",
      problem: String.raw`How many compositions of $10$ (ordered sums of positive integers) have exactly three parts equal to $1$?`,
      solution: String.raw`__The design.__ The three $1$'s cut the composition into four blocks (before, between and after them), each a composition, possibly empty, into parts at least $2$. Such compositions have the series $D(x)=\frac1{1-x^2/(1-x)}=\frac{1-x}{1-x-x^2}$, whose coefficients are $1,0,1,1,2,3,5,8,\dots$ So the count is $[x^{10}]\,x^3D(x)^4=[x^7]D^4$.

__The coefficient.__ $D^2$ has coefficients $1,0,2,2,5,8,15,26$, and squaring again, $[x^7]D^4=2(1\cdot26+0\cdot15+2\cdot8+2\cdot5)=2\cdot52=\boxed{104}$. In the two-marker series $\frac1{1-yx-x^2/(1-x)}$ this is the coefficient of $x^{10}y^3$.`
    },
    "p-aime94": {
      kind: "practice",
      slug: "1994-aime-5",
      answer: "103",
      solution: String.raw`Write every number below $1000$ with three digits, leading zeros allowed. The product of the nonzero digits is a product over the three positions of a factor that is the digit if it is nonzero and $1$ if it is $0$. Summing over all digit triples, the sum factors: each position contributes $1+1+2+\cdots+9=46$. So the sum over $000$ to $999$ is $46^3=97336$, and removing $000$ (whose product is the empty product $1$) gives $S=97335=3^3\cdot5\cdot7\cdot103$. The largest prime factor is $\boxed{103}$.`
    },
    "p-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-combinatorics-and-computer-science-division-1-4",
      answer: "190",
      solution: String.raw`Mark red, blue and green by $r$, $b$, $g$: the twenty rolls give $F=\bigl(\frac{3r+2b+g}6\bigr)^{20}$, a probability series. The expected value of the product of the three counts is $\frac{\partial^3F}{\partial r\,\partial b\,\partial g}$ at $r=b=g=1$, by {{ref:subs}}, part 3, applied to each marker: $20\cdot19\cdot18\cdot\frac36\cdot\frac26\cdot\frac16=\boxed{190}$.`
    },
    "e-three": {
      kind: "example",
      title: "A pole of order three",
      answer: "91",
      problem: String.raw`In how many ways can $30$ be written as a sum of $1$'s, $2$'s and $3$'s, if the order does not matter? Find a formula for $p(n)$, the number of such ways to write $n$.`,
      solution: String.raw`__The function.__ $\sum_np(n)x^n=\frac1{(1-x)(1-x^2)(1-x^3)}$. The denominator has the root $1$ three times, $-1$ once and the two primitive cube roots of unity once each.

__Partial fractions.__
$$\begin{aligned}&\frac1{(1-x)(1-x^2)(1-x^3)}\\&\quad=\frac1{6(1-x)^3}+\frac1{4(1-x)^2}+\frac{17}{72(1-x)}\\&\qquad+\frac1{8(1+x)}+\frac{2-x-x^2}{9(1-x^3)}.\end{aligned}$$
By {{ref:pole}}, the first three terms give $\frac16\binom{n+2}2+\frac14(n+1)+\frac{17}{72}=\frac{(n+3)^2}{12}-\frac7{72}$, the fourth gives $\frac{(-1)^n}8$, and the last gives $\frac29$, $-\frac19$ or $-\frac19$ as $n\equiv0,1,2\pmod3$.

__The rounding.__ The terms other than $\frac{(n+3)^2}{12}$, namely $-\frac7{72}$, $\frac{(-1)^n}8$ and the periodic term, add up to a number between $\frac{-7-9-8}{72}=-\frac13$ and $\frac{-7+9+16}{72}=\frac14$, so $p(n)$ is the integer nearest to $\frac{(n+3)^2}{12}$. For $n=30$: $\frac{1{,}089}{12}=90.75$, so $p(30)=\boxed{91}$. The same function gives the recurrence $p(n)=p(n-1)+p(n-2)-p(n-4)-p(n-5)+p(n-6)$ by {{ref:inverse}}, a check that needs no fractions.`
    },
    "c-inv": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`What is the coefficient of $x^6$ in $\dfrac1{1+x+x^2}$?`,
      solution: String.raw`$\frac1{1+x+x^2}=\frac{1-x}{1-x^3}=(1-x)(1+x^3+x^6+\cdots)$, so the coefficients repeat $1,-1,0$ and the coefficient of $x^6$ is $\boxed1$. The recursion of {{ref:inverse}}, $b_n=-b_{n-1}-b_{n-2}$, gives the same.`
    },
    "e-aime22": {
      kind: "example",
      slug: "2022-aime-ii-13",
      answer: "220",
      solution: String.raw`__The series.__ For $0<x<1$, $(x^{2310}-1)^6=(1-x^{2310})^6$ and $\frac1{(x^{105}-1)(x^{70}-1)(x^{42}-1)(x^{30}-1)}=\frac1{(1-x^{105})(1-x^{70})(1-x^{42})(1-x^{30})}$, since the four sign changes cancel. Below degree $2310$ the numerator contributes only its constant $1$. So the coefficient of $x^{2022}$ is the number of solutions of
$$105a+70b+42c+30d=2022$$
in nonnegative integers, one geometric series for each factor of the denominator.

__Congruences.__ Modulo $2$, $3$, $5$ and $7$ in turn, each of $105,70,42,30$ except one is divisible by the prime: $a$ is even, $b\equiv0\pmod3$, $2c\equiv2\pmod5$ so $c\equiv1\pmod5$, and $2d\equiv6\pmod7$ so $d\equiv3\pmod7$. Writing $a=2a'$, $b=3b'$, $c=5c'+1$, $d=7d'+3$ gives $210(a'+b'+c'+d')+132=2022$, that is $a'+b'+c'+d'=9$, with $\binom{12}3=\boxed{220}$ solutions.`
    },
    "c-modrec": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`Let $a_n=[x^n]\dfrac1{(1-x)(1-3x)}$. What is the remainder when $a_{100}$ is divided by $2$?`,
      solution: String.raw`Partial fractions give $a_n=\frac{3^{n+1}-1}2$, which divides by $2$. The recurrence avoids the division: $(1-x)(1-3x)=1-4x+3x^2$, so $a_n=4a_{n-1}-3a_{n-2}\equiv a_{n-2}\pmod2$, with $a_0=1$ and $a_1=4\equiv0$. So $a_n$ is odd exactly for even $n$, and $a_{100}\equiv\boxed1$. (Indeed $a_n=1+3+\cdots+3^n$ has $n+1$ odd terms.)`
    },
    "p-hmmt06": {
      kind: "practice",
      slug: "2006-hmmt-february-algebra-4",
      answer: "1/11",
      solution: String.raw`By {{ref:inverse}}, $\sum_{n\ge1}a_nx^n=\frac x{1-x-x^2}$, and the series converges at $x=\frac14$ because $a_n<2^n$. So the sum is $\frac14\cdot\frac{1/4}{1-1/4-1/16}=\frac1{16}\cdot\frac{16}{11}=\boxed{\frac1{11}}$.`
    },
    "p-lehigh21": {
      kind: "practice",
      slug: "2021-lehigh-math-contest-20",
      answer: "10",
      solution: String.raw`By {{ref:inverse}}, $a_0=1$ and $a_n=a_{n-1}+a_{n-2}+a_{n-3}$ (with $a_{-1}=a_{-2}=0$): $1,1,2,4,7,13,24,44,81,149,274,504,\dots$ Compare $a_{n-1}$ with $n^2$ for $n=1,\dots,10$: $1,1,2,4,7,13,24,44,81,149$ against $1,4,9,\dots,81,100$. They agree for $n=1$ and $n=9$ only. From $n=10$ on, $a_{n-1}>n^2$ stays true: $a_n\ge a_{n-1}+a_{n-2}>\frac32a_{n-1}$ once the terms increase, while $\frac{(n+1)^2}{n^2}\le\frac{121}{100}<\frac32$. The sum is $1+9=\boxed{10}$.`
    },
    "p-lehigh22": {
      kind: "practice",
      slug: "2022-lehigh-math-contest-29",
      answer: "44",
      solution: String.raw`__The series.__ Let $Q(t)=1-t-t^2-bt^3$ and $S_N=\sum_{n=1}^Na_nt^n$. Multiplying out and using the recurrence for $n\ge4$, as in {{ref:inverse}},
$$Q(t)S_N=t-t^3-E_N(t),$$
where $E_N(t)$ collects the terms of degree above $N$; they come from $a_{N-2},a_{N-1},a_N$, and for $t>0$ they are positive and at most a constant times $a_Nt^N+a_{N-1}t^{N-1}+a_{N-2}t^{N-2}$.

__Convergence.__ Take $t=\frac14$, where $t-t^3>0$. If $Q(\frac14)>0$, then $S_N\le\frac{t-t^3}{Q(t)}$ for every $N$, and a series of positive terms with bounded partial sums converges. If $Q(\frac14)\le0$ and the series converged, then $a_Nt^N\to0$, so $E_N\to0$ and $Q(t)\sum a_nt^n=t-t^3>0$, which is impossible. So the series diverges exactly when $Q(\frac14)=1-\frac14-\frac1{16}-\frac b{64}\le0$, that is $b\ge64\cdot\frac{11}{16}=44$. The smallest such $b$ is $\boxed{44}$.`
    },
    "p-bmt18": {
      kind: "practice",
      slug: "2018-bmt-discrete-math-10",
      answer: "9/23",
      hints: [String.raw`Let $T_n$ count the colorings of a $2\times n$ grid that can be tiled. If the first column is one color, can a valid tiling always start with a vertical tile there? If not, what must the second column be?`],
      solution: String.raw`__The colorings.__ Let $T_n$ count the colorings of the $2\times n$ grid that have a valid tiling, $T_0=1$. If the first column is one color ($2$ ways), a tiling exists exactly when the rest has one: a tiling that starts with two horizontal tiles makes the first two columns both one color, and they can be retiled with two vertical tiles. If the first column has two colors ($2$ ways), it must be covered by two horizontal tiles, which forces the second column to equal it. So $T_n=2T_{n-1}+2T_{n-2}$, with $T_1=2$.

__The series.__ By {{ref:inverse}}, $\sum_{n\ge0}T_nx^n=\frac1{1-2x-2x^2}$. The probability is $\sum_{n\ge1}2^{-n}\cdot\frac{T_n}{4^n}=\sum_{n\ge1}T_n8^{-n}$, which is the series at $x=\frac18$ minus its constant term: $\frac1{1-1/4-1/32}-1=\frac{32}{23}-1=\boxed{\frac9{23}}$.`
    },
    "p-pumac19": {
      kind: "practice",
      slug: "2019-pumac-division-a-algebra-7",
      answer: "27",
      hints: [String.raw`With $A(y,z)=\sum a_{m,n}y^mz^n$, which polynomial times $A$ does the recurrence make simple, and which terms survive?`],
      solution: String.raw`__The series.__ Let $A(y,z)=\sum a_{m,n}y^mz^n$. Rule (d), and rule (c) for $m=0$, say that $A\cdot(1-z-z^2-yz+yz^2)$ has no terms with $n\ge2$. The terms with $n\le1$ come from $a_{0,0}=1$, $a_{1,1}=1$ and the products with the low terms: the constant $1$, then $-z$ from $1\cdot(-z)$, and $yz-yz=0$ from $a_{1,1}$ and $a_{0,0}\cdot(-yz)$. So
$$A(y,z)=\frac{1-z}{1-z-z^2-yz+yz^2}.$$

__The value.__ The sum in the problem is $\sum a_{m,n}(3x)^m3^{-n}=A\bigl(3x,\tfrac13\bigr)$, and $A\bigl(3x,\tfrac13\bigr)=\dfrac{2/3}{1-\frac13-\frac19-x+\frac x3}=\dfrac{2/3}{\frac59-\frac{2x}3}$. Setting it equal to $1$ gives $\frac59-\frac{2x}3=\frac23$, so $x=-\frac16$ and $\lfloor1000x^2\rfloor=\lfloor27.7\rfloor=\boxed{27}$.`
    },
    "e-glaisher": {
      kind: "example",
      title: "No part three times",
      answer: "13",
      problem: String.raw`How many partitions of $8$ have no part appearing three or more times?`,
      solution: String.raw`__The other family.__ By {{ref:glaisher}} with $d=3$, they are as many as the partitions of $8$ with no part divisible by $3$, which are easier to list: the parts come from $\{1,2,4,5,7,8\}$.

__List them.__ By the parts above $2$: $8$; $7+1$; $5$ with a partition of $3$ into $1$'s and $2$'s ($2$ ways); $4+4$; $4$ with a partition of $4$ into $1$'s and $2$'s ($3$ ways); and partitions of $8$ into $1$'s and $2$'s ($5$ ways). The total is $1+1+2+1+3+5=\boxed{13}$.

__The bijection.__ For example $2+2+2+1+1$ (the part $2$ three times, $3=10_3$; the part $1$ twice, $2=2_3$) becomes $6+1+1$: the three $2$'s merge into one $6$.`
    },
    "c-glaisher": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`Glaisher's bijection with $d=2$ sends a partition into odd parts to one into distinct parts. How many parts does the image of $3+3+3+1+1$ have?`,
      solution: String.raw`The part $3$ appears $3=11_2$ times, giving $3$ and $6$; the part $1$ appears $2=10_2$ times, giving $2$. The image $6+3+2$ has $\boxed3$ parts, against $5$ before: $s_2(3)+s_2(2)=2+1$.`
    },
    "e-dice": {
      kind: "example",
      slug: "2016-hmmt-february-combinatorics-7",
      answer: "24, 28, 32",
      solution: String.raw`__Factor.__ A die is a polynomial: the coefficient of $x^v$ is the number of faces showing $v$. A face shows at least one dot, so each of Alex's dice has the factor $x$, and each has value $8$ at $x=1$. Equal sum distributions mean $A(x)B(x)=(x+x^2+\cdots+x^8)^2=x^2(1+x)^2(1+x^2)^2(1+x^4)^2$, since $1+x+\cdots+x^7=(1+x)(1+x^2)(1+x^4)$.

__Split the factors.__ So $A=x(1+x)^{p}(1+x^2)^{q}(1+x^4)^{r}$ with $p,q,r\in\{0,1,2\}$, and $A(1)=2^{p+q+r}=8$ forces $p+q+r=3$; $B$ takes the rest. The total number of dots is $A'(1)$. For $A=x\cdot g$, $A'(1)=g(1)+g'(1)=8+8\bigl(\frac p2+\frac{2q}2+\frac{4r}2\bigr)=8+4(p+2q+4r)$.

__The values.__ Write $t=p+2q+4r$. The seven triples with $p+q+r=3$ and entries at most $2$ give $t=4,5,6,7,8,9,10$ (from $(2,1,0)$, $(1,2,0)$, $(2,0,1)$, $(1,1,1)$, $(0,2,1)$, $(1,0,2)$, $(0,1,2)$). $B$ uses the exponents $2-p$, $2-q$, $2-r$, so its $t$ is $14-t$, and $a+b=16+4\cdot14=72$, the total of two standard dice. The case $a\ne b$ excludes $t=7$, and the smaller total is $8+4\min(t,14-t)$ with $\min(t,14-t)\in\{4,5,6\}$. So $\min\{a,b\}\in\{\boxed{24,28,32}\}$.`
    },
    "p-gauss": {
      kind: "practice",
      title: "Partitions in a box",
      answer: "18",
      problem: String.raw`How many partitions of $12$ have at most $4$ parts, each at most $6$? What is the total number of partitions, of any size, with at most $4$ parts each at most $6$?`,
      solution: String.raw`__By the largest part.__ With largest part $6$, the rest is a partition of $6$ into at most $3$ parts, $7$ ways; with $5$, a partition of $7$ into at most $3$ parts each at most $5$, $6$ ways ($5{+}2$, $5{+}1{+}1$, $4{+}3$, $4{+}2{+}1$, $3{+}3{+}1$, $3{+}2{+}2$); with $4$, a partition of $8$ into at most $3$ parts each at most $4$, $4$ ways; with $3$, only $3+3+3$. The total is $7+6+4+1=\boxed{18}$.

__All sizes.__ By {{ref:gauss}} at $q=1$ (each factor $\frac{1-q^{6+i}}{1-q^i}$ tends to $\frac{6+i}i$), the total is $\binom{10}4=210$, the number of lattice paths across the box. The coefficient $18$ is the middle one, since the box has area $24$ and the coefficients are symmetric.`
    },
    "p-distinct": {
      kind: "practice",
      title: "Odd parts of ten",
      answer: "10",
      problem: String.raw`How many partitions of $10$ have all parts odd?`,
      solution: String.raw`By {{ref:glaisher}} with $d=2$ (Euler's theorem), count the partitions into distinct parts instead: $10$, $9+1$, $8+2$, $7+3$, $6+4$, $7+2+1$, $6+3+1$, $5+4+1$, $5+3+2$, $4+3+2+1$. There are $\boxed{10}$.`
    },
    "p-umd25": {
      kind: "practice",
      slug: "2025-umd-hsmc-part-i-23",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`(A). An unordered factorization into numbers from $S$ is a choice of how many times each $k\in S$ is used, so the sum factors like a partition product, with $k^{-2}$ in place of $x^k$:
$$\begin{aligned}1+\sum_{n\ge2}\frac{t(n)}{n^2}&=\prod_{k=2}^9\frac1{1-k^{-2}}=\prod_{k=2}^9\frac{k}{k-1}\cdot\frac k{k+1}\\&=\frac91\cdot\frac2{10}=\frac95.\end{aligned}$$
All terms are positive, so the rearrangement is justified. The sum is $\boxed{\frac45}$.`
    },
    "e-sub5": {
      kind: "example",
      title: "Subset sums modulo five",
      answer: "208",
      problem: String.raw`How many subsets of $\{1,2,\dots,10\}$ (including the empty set) have a sum divisible by $5$?`,
      solution: String.raw`__The product.__ $F(x)=\prod_{k=1}^{10}(1+x^k)$ counts subsets by their sum, and the answer is $S_0$ for $m=5$. By {{ref:filter}}, $S_0=\frac15\sum_{j=0}^4F(\omega^j)$ with $\omega=e^{2\pi i/5}$.

__The values.__ $F(1)=2^{10}$. For $j=1,\dots,4$, $\omega^j$ is again a primitive fifth root of unity, so as $k$ runs over $1,\dots,10$ the powers $\omega^{jk}$ run twice over all fifth roots of unity. Since $x^5-1=\prod_r(x-\omega^r)$, putting $x=-1$ gives $\prod_r(1+\omega^r)=2$. So $F(\omega^j)=2^2=4$.

So $S_0=\frac{1{,}024+4\cdot4}5=\boxed{208}$.`
    },
    "c-div": {
      kind: "checkpoint",
      answer: "24",
      q: String.raw`How many subsets of $\{1,2,3,4,5,6\}$ have a sum divisible by $3$?`,
      solution: String.raw`As in {{ref:e-sub5}} with $m=3$: $\prod_{r=0}^2(1+\omega^r)=2$, and $k=1,\dots,6$ runs twice over the residues, so $F(\omega)=F(\omega^2)=4$ and $S_0=\frac{64+8}3=\boxed{24}$.`
    },
    "e-aime26": {
      kind: "example",
      slug: "2026-aime-i-13",
      answer: "39",
      solution: String.raw`__The reduction.__ $S_r$ is the class sum of $(1+x)^{10000}$ for $m=502$, so by {{ref:cyclic}} it is the coefficient of $x^r$ in the remainder of $(1+x)^{10000}$ modulo $x^{502}-1$, and only its remainder modulo $503$ matters. By {{ref:frob}}, $(1+x)^{503}\equiv1+x^{503}$ modulo $503$, and $x^{503}=x\cdot x^{502}\equiv x$, so
$$(1+x)^{503}\equiv1+x.$$
Each block of $503$ factors can be replaced by one factor: the exponent drops by $502$. Since $10{,}000=19\cdot502+462$, we get $(1+x)^{10000}\equiv(1+x)^{462}$.

__Read the coefficients.__ This has degree $462<502$, so it is its own remainder: $S_r\equiv\binom{462}r$ for $r\le462$ and $S_r\equiv0$ for $463\le r\le501$. Each $\binom{462}r$ is a product of numbers below $503$ divided by others, so it is not divisible by $503$. The multiples of $503$ are the $\boxed{39}$ values $S_{463},\dots,S_{501}$. Every step multiplied; nothing was canceled.`
    },
    "c-cancel": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`With the notation of {{ref:e-aime26}} but the exponent $502$ in place of $10{,}000$, what is $S_0$? (A tempting shortcut writes $(1+x)^{502}=\frac{(1+x)^{503}}{1+x}\equiv\frac{1+x}{1+x}=1$, which would give $S_0\equiv1$.)`,
      solution: String.raw`$S_0=\binom{502}0+\binom{502}{502}=\boxed2$: the exponents $0$ and $502$ are the only ones in the class of $0$. The shortcut cancels $1+x$, which is not allowed modulo $x^{502}-1$: since $502$ is even, $1+x$ times $1-x+x^2-\cdots-x^{501}$ is $1-x^{502}\equiv0$, so $1+x$ is a factor of zero.`
    },
    "c-frob": {
      kind: "checkpoint",
      answer: "4",
      q: String.raw`For how many $k$ with $0\le k\le10$ is $\binom{10}k$ not divisible by $3$?`,
      solution: String.raw`By {{ref:frob}}, $(1+x)^{10}=(1+x)^9(1+x)\equiv(1+x^9)(1+x)=1+x+x^9+x^{10}$ modulo $3$. So $k=0,1,9,10$: $\boxed4$ values. In base $3$, $10=101_3$, and $k$ must have digits at most $1,0,1$.`
    },
    "e-wind": {
      kind: "example",
      slug: "2023-pumac-division-a-combinatorics-8",
      answer: "50",
      solution: String.raw`__Two markers.__ Record each counterclockwise step as $+1$ and each clockwise step as $-1$ ({{ref:fig:spider}}). A path of $n=2025$ steps with net displacement $s$ ends at $A$ exactly when $3\mid s$, and then its windiness is $\frac s3$. With $G(t)=(t+t^{-1})^n$, the coefficient of $t^s$ is the number of paths with displacement $s$, and applying $t\frac d{dt}$ twice multiplies it by $s^2$. So the answer is $\frac19$ of the class sum $S_0$ of $H=\bigl(t\frac d{dt}\bigr)^2G$ for $m=3$.

__The derivatives.__ Put $u=t+t^{-1}$ and $v=t-t^{-1}$; then $t\frac{du}{dt}=v$ and $t\frac{dv}{dt}=u$, so
$$H=n(n-1)u^{n-2}v^2+nu^n.$$

__The filter.__ At $t=1$: $u=2$, $v=0$, $H=n2^n$. At $t=\omega$ or $\omega^2$: $u=-1$ and $v^2=-3$, and since $n$ is odd, $H=3n(n-1)-n$. By {{ref:filter}},
$$S_0=\frac{n2^n+2\bigl(3n(n-1)-n\bigr)}3=\frac{n\bigl(2^n+6n-8\bigr)}3.$$

__The answer.__ The sum of the squared windiness values is $\frac{S_0}9=\frac{2025}{27}\bigl(2^{2025}+12{,}142\bigr)=75\bigl(2^{2025}+12{,}142\bigr)$. Modulo $125$, $2^{100}\equiv1$, so $2^{2025}\equiv2^{25}\equiv57$; modulo $8$ it is $0$; so $2^{2025}\equiv432\pmod{1{,}000}$. Then $75\cdot(432+12{,}142)=75\cdot12{,}574=943{,}050$, and the remainder is $\boxed{50}$.`
    },
    "p-ahsme89": {
      kind: "practice",
      slug: "1989-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`(B). The sum is $\sum_k\binom{99}{2k}i^{2k}$, the even-exponent half of $(1+i)^{99}$, which is its real part, since the odd terms are imaginary. $(1+i)^{99}=(\sqrt2)^{99}e^{99\pi i/4}$, and $\frac{99\pi}4=24\pi+\frac{3\pi}4$, so the real part is $2^{99/2}\cos\frac{3\pi}4=-2^{49}$.`
    },
    "p-bmt19": {
      kind: "practice",
      slug: "2019-bmt-algebra-8",
      answer: "67",
      solution: String.raw`__The filter.__ With $p=\frac{6+2\sqrt3}{12}$ and $q=1-p$, the probability that the number of heads is a multiple of $4$ is $\frac14\sum_{j=0}^3(q+pi^j)^{100}$ by {{ref:filter}}. The term $j=0$ is $1$; $j=2$ gives $(q-p)^{100}=\bigl(\frac{\sqrt3}3\bigr)^{100}=3^{-50}$.

__The complex terms.__ $|q+pi|^2=p^2+q^2=\frac23$, and $\tan\theta=\frac pq=\frac{3+\sqrt3}{3-\sqrt3}=2+\sqrt3$, so $\theta=75^\circ$. Then $(q+pi)^{100}$ has modulus $(2/3)^{50}$ and angle $7{,}500^\circ\equiv300^\circ$, and with its conjugate it contributes $2\cdot(2/3)^{50}\cos300^\circ=(2/3)^{50}$.

__The form.__ The probability is $\frac14+\frac{2^{50}+1}{4\cdot3^{50}}$. To minimize $a+b+c+d+e$, write $2^{50}=4^{25}$ ($a+b=29$ is the smallest choice) and $4\cdot3^{50}=4\cdot9^{25}$ ($c+d+e=38$). The total is $\boxed{67}$.`
    },
    "p-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-algebra-5",
      answer: "91",
      solution: String.raw`With $\omega=e^{2\pi i/11}$, $3+2\cos\frac{2\pi k}{11}=3+\omega^k+\omega^{-k}$, so the sum is $\sum_{k=0}^{10}G(\omega^k)$ with $G(t)=(3+t+t^{-1})^{10}$. By {{ref:filter}} this is $11$ times the sum of the coefficients of $G$ at exponents divisible by $11$, and the exponents of $G$ lie between $-10$ and $10$, so only $t^0$ counts. Choosing $j$ factors $t$, $j$ factors $t^{-1}$ and $3$ from the rest,
$$\begin{aligned}[t^0]G&=\sum_{j=0}^5\frac{10!}{j!\,j!\,(10-2j)!}3^{10-2j}\\&=59{,}049+590{,}490+918{,}540\\&\quad+340{,}200+28{,}350+252\\&=1{,}936{,}881.\end{aligned}$$
The sum is the integer $11\cdot1{,}936{,}881=21{,}305{,}691$, so the floor is itself and the remainder modulo $100$ is $\boxed{91}$.`
    },
    "p-umd21": {
      kind: "practice",
      slug: "2021-umd-hsmc-part-i-23",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`(A). Modulo $2$, $F(x)^2\equiv F(x^2)$ by {{ref:frob}}, and $100=64+32+4$, so
$$\begin{aligned}(1+x+x^2)^{100}\equiv{}&(1+x^4+x^8)(1+x^{32}+x^{64})\\&\cdot(1+x^{64}+x^{128}).\end{aligned}$$
The first two factors give $9$ distinct exponents $\{0,4,8,32,36,40,64,68,72\}$. Multiplying by the third gives $27$ terms, but $64,68,72$ appear twice (from the first and second shifts) and $128,132,136$ appear twice (from the second and third), and no exponent three times. A doubled term is even, so $27-12=15$ coefficients are odd.`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-ii-13",
      answer: "640",
      hints: [String.raw`Each entry is the sum of the two below it, as in Pascal's triangle. With bottom entries $x_0,\dots,x_{10}$, the top is $\sum_k\binom{10}kx_k$. Which $\binom{10}k$ are not multiples of $3$?`],
      solution: String.raw`With bottom entries $x_0,\dots,x_{10}$, the top square is $\sum_k\binom{10}kx_k$, by induction on the rows exactly as Pascal's rule builds binomial coefficients. By {{ref:c-frob}}, modulo $3$ only $k=0,1,9,10$ survive, with coefficients $1,10,10,1\equiv1,1,1,1$. So the condition is $3\mid x_0+x_1+x_9+x_{10}$, which holds for $1+4=5$ of the $16$ choices of these four entries (all $0$, or three $1$'s). The other $7$ entries are free: $5\cdot2^7=\boxed{640}$.`
    },
    "p-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-b-combinatorics-4",
      answer: "121",
      solution: String.raw`For each of the primes $2$ and $3$, the exponents along the chain form a weakly increasing sequence $0\le e_1\le\cdots\le e_{10}\le2018$, and there are $\binom{2018+10}{10}$ such sequences (stars and bars), independently for the two primes. So $N=\binom{2028}{10}^2$. Since $2017$ is prime and $2028=1\cdot2017+11$, Lucas's theorem ({{ref:frob}}) gives $\binom{2028}{10}\equiv\binom10\binom{11}{10}=11$, and $N\equiv\boxed{121}$.`
    },
    "p-mmaths": {
      kind: "practice",
      slug: "2024-mmaths-individual-10",
      answer: "41",
      solution: String.raw`Let $M=20242024$. In base $p$, $Mp$ is the base-$p$ expansion of $M$ followed by a last digit $0$, and $p=10_p$. By Lucas's theorem ({{ref:frob}}), $\binom{Mp}p\equiv\binom M1\binom00=M\pmod p$. So the condition is $p\mid M-2024=20240000=2^7\cdot5^4\cdot11\cdot23$, and the sum of the primes is $2+5+11+23=\boxed{41}$.`
    },
    "e-returns": {
      kind: "example",
      title: "Paths with two returns",
      answer: "42",
      problem: String.raw`How many Dyck paths of semilength $6$ return to the starting level exactly twice (counting the end)?`,
      solution: String.raw`A path with two returns is two primitive pieces, so the count is $[x^6](xC)^2=[x^4]C^2$. By the equation, $C^2=\frac{C-1}x$, so $[x^4]C^2=c_5=\frac16\binom{10}5=\boxed{42}$. {{ref:fig:dyck}} shows one of them.`
    },
    "c-branch": {
      kind: "checkpoint",
      answer: "429",
      q: String.raw`What is $c_7$, the number of Dyck paths of semilength $7$?`,
      solution: String.raw`$c_7=\frac18\binom{14}7=\frac{3{,}432}8=\boxed{429}$. The recursion agrees: $c_7=\sum_{i=0}^6c_ic_{6-i}=2(c_0c_6+c_1c_5+c_2c_4)+c_3^2=2(132+42+28)+25=429$.`
    },
    "p-total": {
      kind: "practice",
      title: "All the returns",
      answer: "90",
      problem: String.raw`Find the total number of returns to the starting level, over all Dyck paths of semilength $5$.`,
      solution: String.raw`Differentiate $\frac1{1-y\,xC}$ in $y$ at $y=1$: $\frac{xC}{(1-xC)^2}=xC\cdot C^2=xC^3$, using $\frac1{1-xC}=C$. So the total is $[x^4]C^3$. From $C^2=\frac{C-1}x$, $C^3=\frac{C^2-C}x$, and $[x^4]C^3=[x^5]C^2-[x^5]C=c_6-c_5=132-42=\boxed{90}$.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-computer-science-8",
      answer: "412",
      solution: String.raw`The balanced phrases of length $14$ are Dyck words of semilength $7$, and there are $c_7=429$. Count the ones that $\mathcal R$ can reduce to $\texttt A$.

A reducible phrase is a sequence of one or more blocks, where a block is $\texttt{(())}$ or a pair of parentheses around a reducible phrase. Cutting a phrase into its primitive pieces shows that this description is unique. Let $R(x)=\sum r_nx^n$ count the reducible phrases by semilength, and $P(x)=\sum p_nx^n$ the blocks. Then
$$P=x^2+xR,\qquad R=P+PR.$$

The first equation says $p_2=1$ and $p_n=r_{n-1}$ for $n\ge3$. The second says $r_n=p_n+\sum_kp_kr_{n-k}$. Starting from $r_2=p_2=1$:
- $r_3=p_3=1$, so $p_4=1$;
- $r_4=1+p_2r_2=2$, so $p_5=2$;
- $r_5=2+p_2r_3+p_3r_2=4$, so $p_6=4$;
- $r_6=4+p_2r_4+p_3r_3+p_4r_2=4+2+1+1=8$, so $p_7=8$;
- $r_7=8+p_2r_5+p_3r_4+p_4r_3+p_5r_2=8+4+2+1+2=17$.

So $\mathcal R$ fails on $429-17=\boxed{412}$ phrases.

It is easy to be off by one here, because a length of $14$ is a semilength of $7$: the next coefficient, $r_8=37$, belongs to length $16$.`
    },
    "p-first": {
      kind: "practice",
      title: "The first return",
      answer: "28",
      problem: String.raw`How many Dyck paths of semilength $7$ return to the starting level for the first time after $6$ steps?`,
      solution: String.raw`By the unique split, the first $6$ steps are an up step, a Dyck path of semilength $2$ and a down step, and the remaining $8$ steps are any Dyck path of semilength $4$: $c_2c_4=2\cdot14=\boxed{28}$.`
    },
    "r-sub7": {
      kind: "practice",
      title: "Subset sums modulo seven",
      answer: "2344",
      problem: String.raw`How many subsets of $\{1,2,\dots,14\}$ (including the empty set) have a sum divisible by $7$?`,
      solution: String.raw`As in {{ref:e-sub5}}: $\prod_{r=0}^6(1+\omega^r)=2$ for a primitive seventh root of unity $\omega$, and $k=1,\dots,14$ runs twice over the residues, so each of the six nontrivial values of $\prod(1+x^k)$ is $4$. The count is $\frac{2^{14}+6\cdot4}7=\frac{16{,}408}7=\boxed{2{,}344}$.`
    },
    "r-filter3": {
      kind: "practice",
      title: "Every third coefficient",
      answer: "1365",
      problem: String.raw`Compute $\displaystyle\sum_{k\equiv1\pmod3}\binom{12}k$.`,
      solution: String.raw`By {{ref:filter}} with $\omega=e^{2\pi i/3}$, the sum is $\frac13\bigl(2^{12}+\omega^{-1}(1+\omega)^{12}+\omega^{-2}(1+\omega^2)^{12}\bigr)$. Since $1+\omega=-\omega^2$ and $1+\omega^2=-\omega$, both twelfth powers are $1$, and $\omega^{-1}+\omega^{-2}=-1$. So the sum is $\frac{4{,}096-1}3=\boxed{1{,}365}$.`
    },
    "r-lucas3": {
      kind: "practice",
      title: "Not divisible by three",
      answer: "12",
      problem: String.raw`For how many $k$ with $0\le k\le100$ is $\binom{100}k$ not divisible by $3$?`,
      solution: String.raw`In base $3$, $100=10201_3$. By Lucas's theorem ({{ref:frob}}), $\binom{100}k\not\equiv0$ exactly when each base-$3$ digit of $k$ is at most the corresponding digit of $100$, so the count is $(1+1)(0+1)(2+1)(0+1)(1+1)=\boxed{12}$.`
    },
    "r-parts3": {
      kind: "practice",
      title: "Ones, twos and threes",
      answer: "44",
      problem: String.raw`In how many ways can $20$ be written as a sum of $1$'s, $2$'s and $3$'s, if the order does not matter?`,
      solution: String.raw`By {{ref:e-three}}, the count is the integer nearest to $\frac{23^2}{12}=\frac{529}{12}=44.08$, that is $\boxed{44}$. Directly: for $j$ threes ($0\le j\le6$) the rest is $20-3j$ written with $1$'s and $2$'s, in $\lfloor\frac{20-3j}2\rfloor+1$ ways: $11+9+8+6+5+3+2=44$.`
    },
    "r-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-combinatorics-6",
      answer: "121",
      hints: [String.raw`The sum of the squares of the block lengths is the number of ordered pairs of positions in the same block. For positions $i\le j$, when are they in the same block?`],
      solution: String.raw`__Pairs.__ $\sum L^2$ is the number of ordered pairs of positions $(i,j)$ in the same block, and $i\le j$ are in the same block exactly when positions $i,\dots,j$ are all equal. A segment of length $\ell$ is all $1$'s in $\binom{2n-\ell}{n}$ of the sequences and all $0$'s in as many. With $T$ the expected number of constant segments (all lengths, each segment counted once), $f(n)=2T-2n$, because segments of length at least $2$ give two ordered pairs and the $2n$ single positions give one.

__The sum.__ There are $2n-\ell+1$ segments of length $\ell$, and $(2n-\ell+1)\binom{2n-\ell}n=(n+1)\binom{2n-\ell+1}{n+1}$. By the hockey stick, $\sum_{\ell=1}^n(n+1)\binom{2n-\ell+1}{n+1}=(n+1)\binom{2n+1}{n+2}$. So $T=\frac{2(n+1)}{\binom{2n}n}\binom{2n+1}{n+2}=\frac{2n(2n+1)}{n+2}$, and $f(n)=\frac{4n(2n+1)}{n+2}-2n=\frac{6n^2}{n+2}$.

__The integer values.__ Since $6n^2\equiv24\pmod{n+2}$, $f(n)$ is an integer exactly when $n+2\mid24$. The largest value comes from $n=22$: $f(22)=\frac{6\cdot484}{24}=\boxed{121}$.`
    },
    "r-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-algebra-9",
      answer: "9",
      solution: String.raw`__A coefficient.__ $P(x)=(x^2-3x+1)^{1009}$ reads the same backwards, so $x^{2018}P(1/x)=P(x)$, and $\sum a_k^2$ is the coefficient of $x^{2018}$ in $P(x)\cdot x^{2018}P(1/x)=(x^2-3x+1)^{2018}$.

__Modulo 2017.__ By {{ref:frob}}, $(x^2-3x+1)^{2017}\equiv x^{4034}-3x^{2017}+1$, using $3^{2017}\equiv3$. Multiplying by $x^2-3x+1$, the only way to reach $x^{2018}$ is $(-3x^{2017})(-3x)$, so the coefficient is $\equiv\boxed9$.`
    },
    "h-subsets7": {
      kind: "practice",
      title: "Seven of fourteen",
      answer: "492",
      hints: [String.raw`Which product in two variables records both the size and the sum of a subset? After a filter on the sum modulo $7$, what is $\prod_{r=0}^{6}(1+y\omega^r)$?`],
      problem: String.raw`How many $7$-element subsets of $\{1,2,\dots,14\}$ have a sum divisible by $7$?`,
      solution: String.raw`__Two markers.__ $F(x,y)=\prod_{k=1}^{14}(1+yx^k)$; the answer is $[y^7]$ of the class sum $S_0$ in $x$ for $m=7$, which by {{ref:filter}} is $\frac17\sum_{j=0}^6[y^7]F(\omega^j,y)$.

__The values.__ At $x=1$, $[y^7](1+y)^{14}=\binom{14}7=3{,}432$. For $j\ne0$, the residues $jk$ run twice over all classes, and $\prod_{r=0}^6(1+y\omega^r)=1+y^7$ (put $x=-1/y$ in $x^7-1=\prod(x-\omega^r)$ and multiply by $-y^7$). So $F(\omega^j,y)=(1+y^7)^2$, with $[y^7]=2$.

So the number is $\frac{3{,}432+6\cdot2}7=\frac{3{,}444}7=\boxed{492}$. The same computation for any odd prime $p$ gives $\frac1p\bigl(\binom{2p}p+2(p-1)\bigr)$.`
    },
    "h-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-february-algebra-10",
      answer: "28",
      hints: [String.raw`What does a filter make of $[d\mid n]$? Which geometric sequences $\zeta^n$ then appear in $f_9$, and with what coefficients?`, String.raw`A recurrence of order $m$ makes the generating function a rational function with a denominator of degree at most $m$. How many poles does $\sum f_9(n)x^n$ have?`],
      solution: String.raw`__The filter.__ $f_9(n)=\sum_{d=1}^9[d\mid n]=\sum_{d=1}^9\frac1d\sum_{j=0}^{d-1}e^{2\pi ijn/d}$ by {{ref:filter}}. Collect the terms by $\zeta=e^{2\pi ij/d}$ in lowest terms: $\zeta$ has some order $e\le9$, and its coefficient is $\sum_{e\mid d\le9}\frac1d>0$. So $f_9(n)=\sum_\zeta c_\zeta\zeta^n$ over the roots of unity of order at most $9$, all with $c_\zeta\ne0$. There are $1+\sum_{e=2}^9\varphi(e)=1+1+2+2+4+2+6+4+6=28$ of them.

__The order.__ Then $\sum_nf_9(n)x^n=\sum_\zeta\frac{c_\zeta}{1-\zeta x}$ has exactly $28$ distinct poles, so in lowest terms its denominator is $\prod_\zeta(1-\zeta x)$, of degree $28$. A recurrence $f_9(n)=\sum_{j=1}^mb_jf_9(n-j)$ for all $n>m$ means, by {{ref:inverse}}, that $(1-\sum b_jx^j)\sum f_9(n)x^n$ is a polynomial, so $1-\sum b_jx^j$ is a multiple of that denominator and $m\ge28$. With $m=28$ the denominator itself works, and its coefficients are real because the roots come in conjugate pairs. The answer is $\boxed{28}$.`
    },
    "h-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-algebra-8",
      answer: "2044",
      hints: [String.raw`$2015\equiv44\pmod{73}$. Is $44$ a primitive root modulo $73$? If so, which powers of $\omega$ appear in the sum?`],
      solution: String.raw`__All the roots.__ If $\omega=1$ the sum is $72P(1)>0$, so $\omega$ is a primitive $73$rd root of unity ($73$ is prime). Since $2015\equiv44\pmod{73}$ and $44$ has order $72$ modulo $73$ (a check of $44^{24}$ and $44^{36}$, neither $\equiv1$), the exponents $2015^k$, $k=1,\dots,72$, run over all nonzero residues. So the condition is $\sum_{j=1}^{72}P(\omega^j)=0$, and by {{ref:filter}} $\sum_{j=0}^{72}P(\omega^j)=73S_0$, where $S_0$ is the sum of the coefficients at exponents divisible by $73$. Hence $P(1)=73S_0$.

__The minimum.__ The exponents $0,73,\dots,1971$ (there are $28$) carry $S_0\ge28$, and the other $1988$ coefficients add at least $1988$. So $73S_0=P(1)\ge S_0+1988$, $S_0\ge\frac{1988}{72}>27$, $S_0\ge28$, and $P(1)\ge2044$. Equality holds with all $28$ coefficients in the class equal to $1$ and the other coefficients adding to $2016$: the answer is $\boxed{2044}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-sub7", "r-filter3", "r-lucas3", "r-parts3", "r-pumac23", "r-cmimc18"] },
  challenge: { title: "Challenge Problems", items: ["h-subsets7", "h-pumac15", "h-hmmt14"] },
  marks: { hard: ["r-cmimc18"], veryHard: ["h-hmmt14"] }
};
