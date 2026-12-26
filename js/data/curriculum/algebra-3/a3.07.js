// New curriculum, Algebra III, Chapter A3.7: Advanced Summation, Products and Series
// (algebra-3/A3.7). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.7.md.
// Every number is checked by tools/curriculum/verify/a3_07.py; figures by tools/curriculum/figures/a3_07.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.7"] = {
  title: "Advanced Summation, Products and Series",
  opening: { body: String.raw`A shop keeps only the running totals of its daily sales: $S_1$ after the first day, $S_2$ after the second, and so on, so that the sales on day $k$ are $a_k=S_k-S_{k-1}$ (with $S_0=0$). A bonus scheme pays $k$ times the sales of day $k$. Can the total bonus $\sum k\,a_k$ be found from the running totals alone, without first working out every $a_k$?

Write each $a_k$ as a difference and collect the terms that multiply each $S_k$:
$$\sum_{k=1}^nk\,(S_k-S_{k-1})=nS_n-\left(S_1+S_2+\cdots+S_{n-1}\right).$$
Each $S_k$ with $k<n$ appears once with weight $k$ and once with weight $-(k+1)$, so only the difference of neighboring weights survives.

{{item:c-open}}

The weights enter only through their differences. That suggests a question about stability: if one weight changes, how much of the computation changes?

{{item:c-open2}}

The rearrangement in the display is summation by parts, which Section A3.4.3 used to compare sums. This chapter uses it, with differences of other kinds, to evaluate them. It builds on telescoping and partial fractions (Section A2.14.3), arctangent sums (Section A2.19.2), recurrences (Chapter A3.6) and binomial coefficients. Section A3.7.1 telescopes sums whose differences are hidden. Section A3.7.2 sums polynomials through binomial coefficients. Section A3.7.3 reverses double sums and inverts binomial transforms. Section A3.7.4 sums a polynomial times a geometric factor, and Section A3.7.5 selects every second or third term with roots of unity. Section A3.7.6 turns to harmonic sequences and infinite products.

### What you need

- Telescoping sums and products (A2.10.1), and partial fractions (A2.14.3).
- The sum of a geometric series, finite or infinite (A1.9.5).
- The difference of two arctangents (A2.19.2).
- The three cube roots of unity add to $0$ (A2.20.4).
- Summation by parts (A3.4.3), and the differences of a polynomial (A3.3.3).` },
  sections: {
    "A3.7.1": { body: String.raw`### Summation by parts

:::theorem parts | Summation by parts | = summation by parts
For numbers $a_k$ and $B_k$ and integers $m<n$,
$$\begin{aligned}\sum_{k=m+1}^na_k\left(B_k-B_{k-1}\right)&=a_nB_n-a_{m+1}B_m\\&\quad-\sum_{k=m+1}^{n-1}\left(a_{k+1}-a_k\right)B_k.\end{aligned}$$
:::

This is the identity of Section A3.4.3, now with any starting index and both boundary terms.

__Proof.__ Expand the left side: each $B_k$ with $m<k<n$ appears twice, as $a_kB_k$ and as $-a_{k+1}B_k$, giving $-(a_{k+1}-a_k)B_k$. The two ends are $a_nB_n$ and $-a_{m+1}B_m$, each appearing once. $\square$

With $a_k=k$, $B_k=S_k$ and $m=0$ it is the opening's identity, since $S_0=0$. It is useful when the $B_k$ are simpler than their differences, or when the differences $a_{k+1}-a_k$ are simpler than the $a_k$.

### Writing a term as a difference

A sum $\sum_{k=m}^nt_k$ collapses as soon as $t_k=f(k+1)-f(k)$: it equals $f(n+1)-f(m)$. With a gap, $t_k=f(k+2)-f(k)$, two terms survive at each end. The work is to find $f$. Partial fractions find it for rational terms (Section A2.14.3). Factorials need their own pair of identities:
$$k\cdot k!=(k+1)!-k!,\qquad \frac k{(k+1)!}=\frac1{k!}-\frac1{(k+1)!}.$$

{{item:c-fact}}

{{item:e-lehigh08}}

### Hidden differences: arctangents

By the subtraction formula, $\arctan u-\arctan v=\arctan\dfrac{u-v}{1+uv}$ whenever $uv>-1$, since then both sides lie strictly between $-\frac\pi2$ and $\frac\pi2$. A term $\arctan\dfrac{c}{1+uv}$ with $c=u-v$ is therefore a difference of arctangents, often with a gap.

{{item:e-own-arctan}}

### Practice

{{item:p-hmmt02}}

{{item:p-ahsme74}}

{{item:p-lehigh13}}

{{item:p-smt11}}

{{item:p-amc16}}

{{item:p-aime09}}` },
    "A3.7.2": { body: String.raw`### Binomial coefficients as a basis

For each $k\ge0$, $\dbinom xk=\dfrac{x(x-1)\cdots(x-k+1)}{k!}$ is a polynomial in $x$ of degree $k$. Pascal's rule $\dbinom{x+1}{k+1}-\dbinom x{k+1}=\dbinom xk$ is a polynomial identity, true for every $x$ because it is true for every positive integer $x$. Write $\Delta P(x)=P(x+1)-P(x)$.

:::theorem antidiff | Summing in the binomial basis | ; binomial antidifference
Every polynomial $P$ of degree $d$ can be written as $P(x)=\sum_{k=0}^dc_k\dbinom xk$ with $c_k=\Delta^kP(0)$, the entries of the left edge of the difference table of $P(0),P(1),\ldots,P(d)$. Then
$$\sum_{j=0}^{n-1}P(j)=\sum_{k=0}^dc_k\binom n{k+1}.$$
:::

__Proof.__ The polynomials $\binom xk$ have degrees $0,1,\ldots,d$, so subtracting suitable multiples of them, from the top degree down, writes $P$ in this form. Applying $\Delta$ to $\binom xk$ gives $\binom x{k-1}$, so $\Delta^j\binom xk$ at $x=0$ is $\binom0{k-j}$, which is $1$ when $j=k$ and $0$ otherwise. Hence $\Delta^jP(0)=c_j$. For the sum, $\binom n{k+1}=\sum_{j=0}^{n-1}\left(\binom{j+1}{k+1}-\binom j{k+1}\right)=\sum_{j=0}^{n-1}\binom jk$. $\square$

An antidifference is unique up to a constant among polynomials. If $\Delta Q=0$ for a polynomial $Q$, then $Q(n)=Q(0)$ for every integer $n\ge0$, so $Q-Q(0)$ has infinitely many roots and $Q$ is constant.

{{item:e-own-cube}}

{{item:e-lehigh06}}

### The identity beyond the integers

The power sum $1^k+2^k+\cdots+n^k$ equals a polynomial $P_k(n)$, and $P_k(x)-P_k(x-1)=x^k$ holds for every integer $x\ge1$. Both sides are polynomials, so it holds for every real $x$. That lets us evaluate $P_k$ at negative numbers, where no sum makes sense.

{{item:e-smtpow}}

{{item:c-step}}

### Integer values without integer coefficients

The polynomials $\binom xk$ take integer values at all integers, although their coefficients are fractions. In Section A2.6.3 you saw which quadratics do this. The binomial basis settles every degree at once.

:::theorem intvalued | Integer-valued polynomials | ; integer-valued polynomial
Let $P$ have degree $d$. If $P$ takes integer values at $d+1$ consecutive integers, then it takes integer values at every integer. In that case $d!$ times the leading coefficient of $P$ is an integer.
:::

__Proof.__ Shift $x$ so that the consecutive integers are $0,1,\ldots,d$. By {{ref:antidiff}}, $P(x)=\sum_{k=0}^dc_k\binom xk$, where the $c_k$ come from the values $P(0),\ldots,P(d)$ by subtraction, so they are integers. For an integer $n$ each $\binom nk$ is an integer. For $n\ge0$ it counts subsets, and for negative $n=-m$ it is $\binom{-m}k=(-1)^k\binom{m+k-1}k$. So $P(n)$ is an integer. The leading coefficient is $\frac{c_d}{d!}$, and the shift does not change it. $\square$

"Consecutive" cannot be dropped. The polynomial $\frac{x^2}4$ is an integer at $0$, $2$ and $4$, but not at $1$.

{{item:e-intval}}

### Practice

{{item:p-ahsme84}}

{{item:p-ahsme72}}

{{item:p-own-binom}}

{{item:p-intneg}}

{{item:p-intc}}

{{item:p-smt19}}

{{item:p-aime07}}` },
    "A3.7.3": { body: String.raw`### Reversing a double sum

A sum over pairs $(i,j)$ with $i<j$ can be added row by row or column by column. When one direction gives a sum that is hard to evaluate, the other may be easy. For finite sums the order never matters; for infinite sums of nonnegative terms it does not matter either, since every rearrangement has the same total. {{ref:fig:triangle}} shows the pairs $0\le j\le k\le4$: a row is one value of $k$, a column one value of $j$.

{{fig:triangle}}

{{item:e-aime098}}

### Binomial inversion

Suppose $f(n)=\sum_{k=0}^n\binom nkg(k)$ for every $n\ge0$. Then $f$ is known from $g$; the question is how to recover $g$ from $f$.

:::theorem invert | Binomial inversion | = binomial inversion
If $f(n)=\sum_{k=0}^n\binom nkg(k)$ for every $n\ge0$, then $g(n)=\sum_{k=0}^n(-1)^{n-k}\binom nkf(k)$ for every $n\ge0$.
:::

__Proof.__ Substitute and reverse the order of the triangular double sum:
$$\begin{aligned}&\sum_{j=0}^n(-1)^{n-j}\binom njf(j)\\&\quad=\sum_{k=0}^ng(k)\sum_{j=k}^n(-1)^{n-j}\binom nj\binom jk.\end{aligned}$$
Since $\binom nj\binom jk=\binom nk\binom{n-k}{j-k}$, the inner sum is $\binom nk(1-1)^{n-k}$, which is $0$ unless $k=n$, and then it is $1$. Only the diagonal $k=n$ survives, leaving $g(n)$. $\square$

{{item:e-stress}}

{{item:c-perturb}}

### Regrouping by products

A double sum over pairs $(a,b)$ can be grouped by the value of $ab$. The pairs with $ab=n$ are the divisor pairs of $n$, so $\sum_{a,b\ge1}\dfrac1{(ab)^2}=\sum_{n\ge1}\dfrac{d(n)}{n^2}$, where $d(n)$ is the number of divisors of $n$. This is the link with Chapter N1.4, where divisor counts first appear.

### Practice

{{item:p-pumac11}}

{{item:p-mmaths18}}

{{item:p-hmmt08}}` },
    "A3.7.4": { body: String.raw`### Shift and subtract

For $r\ne1$, let $T_n=\sum_{k=0}^nk\,r^k$. Multiplying by $r$ shifts every term one place, and subtracting leaves a geometric sum plus one leftover term:
$$T_n-rT_n=\left(r+r^2+\cdots+r^n\right)-nr^{n+1}.$$
So $T_n=\dfrac{r-(n+1)r^{n+1}+nr^{n+2}}{(1-r)^2}$. The terms with $r^{n+1}$ and $r^{n+2}$ are the __tail__; they must be kept for a finite sum. A weight $k^2$ needs the step twice, or one step that reduces $k^2$ to the already known weight $k$.

### Polynomial times geometric decays

:::theorem decay | A polynomial loses to a geometric factor | ; polynomial times geometric
If $\lvert r\rvert<1$ and $P$ is a polynomial, then $P(n)\,r^n\to0$ as $n\to\infty$, and $\sum_kP(k)\,r^k$ converges.
:::

__Proof.__ The ratio of consecutive terms is $\dfrac{P(n+1)}{P(n)}\,r$ (for $n$ past the roots of $P$), and $\dfrac{P(n+1)}{P(n)}\to1$. So past some $N$ the ratio has absolute value at most $q=\frac{1+\lvert r\rvert}2<1$, and then $\lvert P(n)r^n\rvert\le\lvert P(N)r^N\rvert q^{n-N}$. The terms are bounded by a convergent geometric series. $\square$

So the infinite sum is the limit of the finite formula: the tail goes to $0$ and $\sum_{k\ge0}kr^k=\dfrac r{(1-r)^2}$. Two values of $r$ need separate treatment. At $r=1$ the formula divides by $0$, and the sum is $\frac{n(n+1)}2$. At $r=-1$ the formula is fine for finite $n$, but the terms do not shrink and the infinite sum diverges; pairing neighbors is the quickest way to the finite sum.

{{item:c-alt}}

{{item:e-lehigh15}}

{{item:e-hmmt98}}

### Practice

{{item:p-bmt17}}

{{item:p-amc26b}}

{{item:p-aime16}}` },
    "A3.7.5": { body: String.raw`### Every second term

For a polynomial $A(x)=\sum a_kx^k$, the two values $A(1)$ and $A(-1)$ separate even and odd indices:
$$\begin{gathered}\sum_{k\text{ even}}a_k=\frac{A(1)+A(-1)}2,\\\sum_{k\text{ odd}}a_k=\frac{A(1)-A(-1)}2.\end{gathered}$$
For $A(x)=(1+x)^n$ with $n\ge1$, both are $2^{n-1}$.

### Every third term

Let $\omega=-\frac12+\frac{\sqrt3}2i$, a cube root of unity (Section A2.20.4): $\omega^3=1$ and $1+\omega+\omega^2=0$. Then $1+\omega^m+\omega^{2m}$ is $3$ when $3$ divides $m$ and $0$ otherwise, because for $3\nmid m$ the number $\omega^m$ is $\omega$ or $\omega^2$.

:::theorem filter | Selecting a residue class modulo 3 | the roots-of-unity filter
For a polynomial $A(x)=\sum a_kx^k$ and $r\in\{0,1,2\}$,
$$\begin{aligned}&\sum_{k\equiv r\ (\mathrm{mod}\ 3)}a_k\\&\quad=\frac13\left(A(1)+\omega^{-r}A(\omega)+\omega^{-2r}A(\omega^2)\right).\end{aligned}$$
:::

__Proof.__ The right side is $\frac13\sum_ka_k\left(1+\omega^{k-r}+\omega^{2(k-r)}\right)$, and the bracket is $3$ when $k\equiv r$ and $0$ otherwise. $\square$

For $A(x)=(1+x)^n$: $1+\omega=\frac12+\frac{\sqrt3}2i$ has absolute value $1$ and angle $60^\circ$, and $1+\omega^2$ is its conjugate. So $A(\omega)+A(\omega^2)=2\cos\frac{n\pi}3$, and
$$\sum_{k\equiv0}\binom nk=\frac{2^n+2\cos\frac{n\pi}3}3.$$
For $r\ne0$ the factors $\omega^{-r}$ and $\omega^{-2r}$ rotate the two complex terms before they are added: $\omega^{-r}A(\omega)$ has angle $60^\circ n-120^\circ r$, so the sum is $\dfrac{2^n+2\cos\frac{(n-2r)\pi}3}3$. Chapter A3.9 uses the same idea with any number of classes.

{{item:e-own-filter}}

{{item:c-res}}

### Pairing

An alternating sum $\sum(-1)^kt_k$ can often be evaluated by adding neighbors in pairs, $t_{2j}-t_{2j-1}$, when those differences are simpler than the terms. When $t_k$ is itself a sum of two parts, the parts may cancel across neighbors, as in a telescoping sum.

### Practice

{{item:p-own-alt}}

{{item:p-aime14}}

{{item:p-bmt15}}` },
    "A3.7.6": { body: String.raw`### Harmonic progressions

A sequence of nonzero numbers is a __harmonic progression__ when the reciprocals form an arithmetic progression. Zero must be excluded first: it has no reciprocal. The harmonic mean of positive numbers is the reciprocal of the mean of the reciprocals, so the middle term of three in harmonic progression is the harmonic mean of the outer two.

{{item:c-hp}}

### Telescoping products

A product collapses when each factor is a ratio $\dfrac{g(k+1)}{g(k)}$, or a product of such ratios:
$$\begin{aligned}\prod_{k=2}^n\left(1-\frac1{k^2}\right)&=\prod_{k=2}^n\frac{k-1}k\cdot\prod_{k=2}^n\frac{k+1}k\\&=\frac1n\cdot\frac{n+1}2=\frac{n+1}{2n}.\end{aligned}$$
As $n$ grows, the partial products decrease to $\frac12$, and the error is exactly $\frac1{2n}$. By contrast $\prod_{k=2}^n\left(1-\frac1k\right)=\frac1n$ tends to $0$, although its factors also tend to $1$. The factors $1-\frac1k$ approach $1$ too slowly: the sum of $\frac1k$ grows without bound, while the sum of $\frac1{k^2}$ stays bounded.

{{item:e-own-prod}}

{{item:e-duke20}}

### Practice

{{item:p-amc25}}

{{item:p-lehigh07}}

{{item:p-duke22}}

{{item:p-ahsme71}}

{{item:p-hmmt01}}

{{item:p-amc26}}` }
  },
  close: { body: String.raw`### What this chapter established

- __Summation by parts.__ A weighted sum can be computed from running totals; only differences of neighboring weights appear, with a boundary term at each end ({{ref:parts}}).
- __Differences.__ A sum telescopes once each term is a difference of neighbors or near neighbors; factorials and arctangents have their own differences.
- __The binomial basis.__ A polynomial written through $\binom xk$ sums at once, with coefficients read from the difference table ({{ref:antidiff}}); antidifferences are unique up to a constant, and identities between polynomials extend beyond the integers. Integer values at $d+1$ consecutive integers make a polynomial of degree $d$ integer-valued ({{ref:intvalued}}).
- __Inversion.__ Reversing the double sum inverts a binomial transform; only the diagonal survives ({{ref:invert}}).
- __Geometric weights.__ Shift and subtract, keeping the tail; a polynomial times $r^n$ with $\lvert r\rvert<1$ tends to $0$ ({{ref:decay}}).
- __Filters.__ Evaluations at $\pm1$ separate even and odd indices; cube roots of unity separate three classes ({{ref:filter}}).
- __Products.__ Telescoping products need the same care as sums: the limit can be positive or $0$ even when the factors tend to $1$.

### Signals to look for

- A weight times a difference: sum by parts.
- A rational term: partial fractions, possibly with a gap of two.
- A polynomial summand: the difference table.
- A polynomial with fractional coefficients and integer values: write it through $\binom xk$.
- A double sum: reverse the order, or group by a product.
- $\binom nk$ with $k$ restricted modulo $2$ or $3$: evaluate at roots of unity.
- A product of $1+x^{2^k}$: multiply by $1-x$.

### Where this goes next

Chapter A3.8 sums trigonometric functions, where products of sines telescope through the same difference identities. Chapter A3.9 extends the filter to any number of classes and studies the sums of roots of unity behind it.

### Reference cards

- [[telescoping]] Writing a term as a difference of neighbors.
- [[geometric-series]] Finite and infinite geometric sums.
- [[arithmetico-geometric]] Shift and subtract for $\sum k\,r^k$.
- [[integer-valued-polynomials]] Integer combinations of $\binom xk$.
- [[roots-of-unity-filter]] Selecting terms by residue class.
- [[power-sums]] Sums of powers as polynomials.` },
  items: {
    "e-intval": {
      kind: "example", 
      title: "Three values and what they allow",
      problem: String.raw`A quadratic polynomial $P$ has $P(0)=2$, $P(1)=5$ and $P(2)=11$. Find $P(-1)$ and the leading coefficient of $P$. Is there a cubic polynomial with integer values at all integers and leading coefficient $\frac14$?`,
      solution: String.raw`The left edge of the difference table is $2,3,3$, so $P(x)=2+3x+3\binom x2$. Since $\binom{-1}2=\frac{(-1)(-2)}2=1$, we get $P(-1)=2-3+3=2$. The leading coefficient is $\frac32$. It is not an integer, but $2!\cdot\frac32=3$ is.

For a cubic the theorem asks that $3!$ times the leading coefficient be an integer. Here $6\cdot\frac14=\frac32$, so there is no such cubic.`
    },
    "p-intneg": {
      kind: "practice", answer: "-2", prompt: "Enter a number.",
      title: "Backward from the table",
      problem: String.raw`A polynomial $P$ of degree $3$ has $P(0)=1$, $P(1)=2$, $P(2)=4$ and $P(3)=8$. Find $P(-2)$.`,
      solution: String.raw`The differences on the left edge are $1,1,1,1$, so $P(x)=1+x+\binom x2+\binom x3$. Now $\binom{-2}2=\frac{(-2)(-3)}2=3$ and $\binom{-2}3=\frac{(-2)(-3)(-4)}6=-4$. So $P(-2)=1-2+3-4=-2$. The values continue as powers of $2$ in neither direction.`
    },
    "p-intc": {
      kind: "practice", answer: "16", prompt: "Enter a number.",
      title: "One condition is enough",
      problem: String.raw`For how many integers $c$ with $1\le c\le100$ is $\dfrac{x^3+cx}6$ an integer for every integer $x$?`,
      solution: String.raw`By {{ref:intvalued}} it is enough to test four consecutive integers, and $-1,0,1,2$ are convenient. At $0$ the value is $0$, and at $\pm1$ it is $\pm\frac{c+1}6$. So $c+1$ must be a multiple of $6$. Then at $2$ the value $\frac{8+2c}6=1+\frac{2(c+1)}6$ is an integer as well.

So $c=5,11,\ldots,95$, which are $16$ values. Indeed $\frac{x^3-x}6=\binom{x+1}3$, and $c$ may differ from $-1$ by a multiple of $6$.`
    },
    "c-open": {
      kind: "checkpoint",
      q: String.raw`The running totals are $S_k=k^2$ for $k=0,1,\ldots,10$. Using only them, find $\sum_{k=1}^{10}k\,a_k$.`,
      answer: "715",
      solution: String.raw`$10S_{10}-(S_1+\cdots+S_9)=1{,}000-285=715$. Directly, $a_k=2k-1$ and $\sum k(2k-1)=2\cdot385-55=715$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`In $\sum_{k=1}^nw_ka_k$, written through the running totals, the weight $w_4$ changes and every other weight stays the same ($n>5$). How many of the running totals $S_k$ get a new coefficient?`,
      choices: [String.raw`One`, String.raw`Two`, String.raw`Four`, String.raw`All of them`],
      answer: "B",
      solution: String.raw`By summation by parts, the coefficient of $S_k$ for $k<n$ is $-(w_{k+1}-w_k)$. Changing $w_4$ changes $w_4-w_3$ and $w_5-w_4$, the coefficients of $S_3$ and $S_4$: two running totals.`
    },
    "c-fact": {
      kind: "checkpoint",
      q: String.raw`Evaluate $1\cdot1!+2\cdot2!+\cdots+9\cdot9!$.`,
      answer: "3628799",
      solution: String.raw`$k\cdot k!=(k+1)!-k!$, so the sum telescopes to $10!-1!=3{,}628{,}799$.`
    },
    "e-lehigh08": {
      kind: "example",
      slug: "2008-lehigh-math-contest-19",
      solution: String.raw`Each term is $\dfrac k{(k+1)!}=\dfrac{(k+1)-1}{(k+1)!}=\dfrac1{k!}-\dfrac1{(k+1)!}$. The sum from $k=1$ to $99$ telescopes to $\dfrac1{1!}-\dfrac1{100!}=\boxed{1-\dfrac1{100!}}$.`
    },
    "e-own-arctan": {
      kind: "example",
      title: "An arctangent sum that passes a right angle",
      problem: String.raw`Evaluate $\displaystyle\sum_{n=1}^\infty\arctan\frac2{n^2}$.`,
      solution: String.raw`__The hidden difference.__ With $u=n+1$ and $v=n-1$, $u-v=2$ and $1+uv=n^2$. Since $uv=n^2-1\ge0>-1$,
$$\arctan\frac2{n^2}=\arctan(n+1)-\arctan(n-1).$$
__Telescope with a gap of two.__ The partial sum is
$$\begin{aligned}\sum_{n=1}^N\arctan\frac2{n^2}&=\arctan(N+1)+\arctan N\\&\quad-\arctan1-\arctan0.\end{aligned}$$
As $N\to\infty$, $\arctan(N+1)$ and $\arctan N$ tend to $\frac\pi2$, so the sum is $\pi-\frac\pi4=\boxed{\dfrac{3\pi}4}$.

__Why the gap form matters.__ Adding the terms with the tangent addition formula instead would give $\tan$ of the partial sum, and from $N=3$ on the partial sum is larger than $\frac\pi2$: at $N=2$ it is exactly $\frac\pi2$. Reading an angle back from its tangent loses that multiple of $\pi$; the difference form keeps every angle in its place.`
    },
    "p-hmmt02": {
      kind: "practice",
      slug: "2002-hmmt-february-algebra-8",
      answer: "224/225",
      solution: String.raw`$\dfrac{2k+1}{k^2(k+1)^2}=\dfrac{(k+1)^2-k^2}{k^2(k+1)^2}=\dfrac1{k^2}-\dfrac1{(k+1)^2}$. The sum from $k=1$ to $14$ is $1-\dfrac1{225}=\boxed{\dfrac{224}{225}}$.`
    },
    "p-ahsme74": {
      kind: "practice",
      slug: "1974-ahsme-20",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Rationalize each term: $\dfrac1{\sqrt{k+1}-\sqrt k}=\sqrt{k+1}+\sqrt k$. With $3=\sqrt9$ and $2=\sqrt4$, the alternating signs make the sum telescope:
$$\begin{aligned}&(\sqrt9+\sqrt8)-(\sqrt8+\sqrt7)+(\sqrt7+\sqrt6)\\&\quad-(\sqrt6+\sqrt5)+(\sqrt5+\sqrt4)=3+2=5.\end{aligned}$$
So $T=5>2$, choice $\boxed{\text{(D)}}$.`
    },
    "p-lehigh13": {
      kind: "practice",
      slug: "2013-lehigh-math-contest-28",
      answer: "1000/1001",
      solution: String.raw`__The chord.__ The intersections satisfy $8x^2=x+n+1-\frac1{32}$, that is $8x^2-x-\left(n+1-\frac1{32}\right)=0$, so
$$(x_1-x_2)^2=\frac{1+32\left(n+1-\frac1{32}\right)}{64}=\frac{n+1}2.$$
The line has slope $1$, so $d_n^2=2(x_1-x_2)^2=n+1$ ({{ref:fig:lehigh13}}).

__Telescope.__ $\dfrac1{n\,d_n^2}=\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$, and the sum to $n=1000$ is $1-\dfrac1{1001}=\boxed{\dfrac{1000}{1001}}$.

{{fig:lehigh13}}`
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-advanced-2",
      answer: "33/2",
      hints: [String.raw`After splitting the fraction, how do the two coefficients compare with the powers of $\frac34$?`],
      solution: String.raw`__Partial fractions.__ $\dfrac{7n+32}{n(n+2)}=\dfrac{16}n-\dfrac9{n+2}$. With $x=\frac34$, note $9x^n=16x^{n+2}$, so each term is
$$16\left(\frac{x^n}n-\frac{x^{n+2}}{n+2}\right),$$
a difference with a gap of two.

__Telescope.__ The partial sum to $N$ is $16\left(x+\frac{x^2}2-\frac{x^{N+1}}{N+1}-\frac{x^{N+2}}{N+2}\right)$, and the last two terms tend to $0$. The sum is $16\left(\frac34+\frac9{32}\right)=\boxed{\dfrac{33}2}$.`
    },
    "p-amc16": {
      kind: "practice",
      slug: "2016-amc-12b-21",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      hints: [String.raw`Which origin and axis make the points $Q_i$ easy to locate? If $Q_i$ is at distance $q$ from $D$, where is $Q_{i+1}$?`],
      solution: String.raw`__Coordinates.__ Take $D=(0,0)$, $C=(1,0)$, $A=(0,1)$, so $\overline{BD}$ is $y=x$. If $Q_i=(q,0)$, the line $AQ_i$ is $y=1-\frac xq$, and it meets $y=x$ at $P_i=\left(\frac q{1+q},\frac q{1+q}\right)$. So $Q_{i+1}=\left(\frac q{1+q},0\right)$. Starting from $q=\frac12$, the reciprocal $\frac1q$ goes up by $1$ each step, so $Q_i=\left(\frac1{i+1},0\right)$ and $P_i=\left(\frac1{i+2},\frac1{i+2}\right)$ ({{ref:fig:amc16}}).

__Telescope.__ The area of $\triangle DQ_iP_i$ is $\frac12\cdot\frac1{i+1}\cdot\frac1{i+2}=\frac12\left(\frac1{i+1}-\frac1{i+2}\right)$, and the sum over $i\ge1$ is $\frac12\cdot\frac12=\frac14$, choice $\boxed{\text{(B)}}$.

{{fig:amc16}}`
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-i-7",
      answer: "41",
      solution: String.raw`The condition is $5^{a_{n+1}-a_n}=1+\dfrac1{n+\frac23}=\dfrac{3n+5}{3n+2}$, so $a_{n+1}-a_n=\log_5(3n+5)-\log_5(3n+2)$. This telescopes: $a_k=1+\log_5\dfrac{3k+2}5=\log_5(3k+2)$. It is an integer exactly when $3k+2$ is a power of $5$; the powers $5$ and $25$ give no integer $k>1$ ($k=1$ and $k=\frac{23}3$), and $125$ gives $k=\boxed{41}$.`
    },
    "e-own-cube": {
      kind: "example",
      title: "Sums of cubes from a difference table",
      problem: String.raw`Find a formula for $1^3+2^3+\cdots+n^3$.`,
      solution: String.raw`__The difference table.__ For $P(j)=j^3$ the values at $j=0,1,2,3$ are $0,1,8,27$. Their differences are $1,7,19$, then $6,12$, then $6$. The left edge is $0,1,6,6$, so by {{ref:antidiff}}
$$j^3=\binom j1+6\binom j2+6\binom j3.$$
__Sum.__ Summing over $j=0,\ldots,n$ (that is, $j<n+1$),
$$\begin{aligned}\sum_{j=1}^nj^3&=\binom{n+1}2+6\binom{n+1}3+6\binom{n+1}4\\&=\left(\frac{n(n+1)}2\right)^2,\end{aligned}$$
where the last step is algebra: factor out $\frac{n(n+1)}{4}$ and simplify the bracket to $n(n+1)$. The formula is unique up to a constant among polynomials, and the value $0$ at $n=0$ fixes the constant.`
    },
    "e-lehigh06": {
      kind: "example",
      slug: "2006-lehigh-math-contest-30",
      solution: String.raw`__The differences.__ $a_n=2n+4$, and $b_n-b_{n-1}=a_n$. A sequence whose differences are linear is quadratic.

__The sum.__ $b_n=3+\sum_{k=2}^n(2k+4)=3+\left(n(n+1)-2\right)+4(n-1)=n^2+5n-3$. Check: $b_1=3$, $b_2=3+8=11=4+10-3$. So $b_n=\boxed{n^2+5n-3}$.`
    },
    "e-smtpow": {
      kind: "example",
      slug: "2011-smt-algebra-9",
      solution: String.raw`__The identity everywhere.__ $P_k(x)-P_k(x-1)=x^k$ holds for every integer $x\ge1$, and both sides are polynomials, so it holds for all $x$. Also $P_k(0)=0$ (the empty sum).

__Step backwards.__ At $x=0$: $P_k(-1)=P_k(0)-0^k=0$ (for $k\ge1$). Then $P_k(x-1)=P_k(x)-x^k$ gives
$$\begin{gathered}P_7(-2)=0-(-1)^7=1,\\P_7(-3)=1-(-2)^7=129,\end{gathered}$$
$$\begin{gathered}P_6(-2)=-1,\quad P_6(-3)=-1-64=-65,\\P_6(-4)=-65-729=-794.\end{gathered}$$
__The answer.__ $P_7(-3)+P_6(-4)=129-794=\boxed{-665}$.`
    },
    "c-step": {
      kind: "checkpoint",
      q: String.raw`A polynomial $Q$ satisfies $Q(x+2)-Q(x)=4x+2$ for all $x$, and $Q(0)=0$. What is $Q(10)$?`,
      answer: "90",
      solution: String.raw`Try $Q(x)=ax^2+bx$: $Q(x+2)-Q(x)=4ax+4a+2b$, so $a=1$ and $b=-1$. Two polynomial solutions differ by a polynomial with $R(x+2)=R(x)$, which is constant, and $Q(0)=0$ fixes it. So $Q(x)=x^2-x$ and $Q(10)=90$.`
    },
    "p-ahsme84": {
      kind: "practice",
      slug: "1984-ahsme-12",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$a_{100}=a_1+2(1+2+\cdots+99)=2+99\cdot100=9902$, choice $\boxed{\text{(B)}}$.`
    },
    "p-ahsme72": {
      kind: "practice",
      slug: "1972-ahsme-19",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The $k$th term is $2^k-1$. The sum of the first $n$ is $(2+4+\cdots+2^n)-n=2^{n+1}-2-n$, choice $\boxed{\text{(D)}}$.`
    },
    "p-own-binom": {
      kind: "practice",
      title: "Rising products",
      answer: "53130",
      problem: String.raw`Evaluate $\displaystyle\sum_{k=1}^{20}k(k+1)(k+2)$.`,
      solution: String.raw`$k(k+1)(k+2)=6\binom{k+2}3$, and $\sum_{k=1}^{20}\binom{k+2}3=\binom{23}4$ by {{ref:antidiff}}. So the sum is $6\binom{23}4=\dfrac{20\cdot21\cdot22\cdot23}4=\boxed{53{,}130}$.`
    },
    "p-smt19": {
      kind: "practice",
      slug: "2019-smt-discrete-8",
      answer: "141",
      solution: String.raw`$S_n=T^2$ with $T=\frac{n(n+1)}2$. The first three digits of $T^2$ are $100$ when $10^m\le T^2<1.01\cdot10^m$ for some $m$, that is $10^{m/2}\le T<\sqrt{1.01}\cdot10^{m/2}\approx1.005\cdot10^{m/2}$. For $n>100$, $T>5050$. With $m$ even, $T$ must start $1000$ to $1004$ (as in $10000$ to $10049$); with $m$ odd, $T$ must lie between $3162.3\cdot10^j$ and $3178\cdot10^j$. The first triangular number past $5050$ in either window is $T=10011=\frac{141\cdot142}2$, with $T^2=100220121$. So $n=\boxed{141}$.`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-i-11",
      answer: "955",
      solution: String.raw`$b(p)=k$ exactly when $\left(k-\frac12\right)^2<p<\left(k+\frac12\right)^2$, that is $k^2-k+1\le p\le k^2+k$: $2k$ values of $p$. Since $44^2+44=1980\le2007<45^2+45$, the sum is
$$\begin{aligned}&\sum_{k=1}^{44}2k\cdot k+45\cdot(2007-1980)\\&\quad=2\cdot29{,}370+1{,}215=59{,}955,\end{aligned}$$
using $\sum_{k=1}^{44}k^2=\frac{44\cdot45\cdot89}6=29{,}370$. The remainder is $\boxed{955}$.`
    },
    "e-aime098": {
      kind: "example",
      slug: "2009-aime-i-8",
      solution: String.raw`__Reverse the order.__ $N=\sum_{0\le i<j\le10}\left(2^j-2^i\right)$. Instead of adding pair by pair, ask how often each power appears. The power $2^k$ is the larger element in $k$ pairs (with $i<k$) and the smaller element in $10-k$ pairs. So
$$N=\sum_{k=0}^{10}\bigl(k-(10-k)\bigr)2^k=2\sum_{k=0}^{10}k\,2^k-10\sum_{k=0}^{10}2^k.$$
__Evaluate.__ By shift and subtract (Section A3.7.4), $\sum_{k=0}^{10}k\,2^k=9\cdot2^{11}+2=18{,}434$, and $\sum_{k=0}^{10}2^k=2{,}047$. So $N=36{,}868-20{,}470=16{,}398$, and the remainder is $\boxed{398}$.`
    },
    "e-stress": {
      kind: "example",
      title: "Inverting a count",
      problem: String.raw`Numbers $g(0),g(1),g(2),\ldots$ satisfy $\displaystyle\sum_{k=0}^n\binom nkg(k)=n\,2^{n-1}$ for every $n\ge0$ (the right side is $0$ at $n=0$). Find $g(n)$.`,
      solution: String.raw`__A guess by counting.__ $n\,2^{n-1}$ counts the ways to choose a subset of an $n$-element set and mark one of its members: mark the member first ($n$ ways), then choose the rest of the subset ($2^{n-1}$ ways). Counting by the size $k$ of the subset instead gives $\sum_k\binom nk\,k$. So $g(k)=k$ works.

__Only one answer.__ {{ref:invert}} gives $g$ from $f$ by a formula, so no other $g$ works. As a check at $n=3$:
$$\begin{aligned}g(3)&=-\binom32\cdot2\cdot2+\binom31\cdot1\cdot1+\binom33\cdot3\cdot4\\&=-12+3+12=3.\end{aligned}$$
So $g(n)=\boxed{n}$.

__What inversion costs.__ The formula for $g(n)$ uses every value $f(0),\ldots,f(n)$ with alternating signs. A single change in one value of $f$ therefore reaches every later $g$, as the next checkpoint shows.`
    },
    "c-perturb": {
      kind: "checkpoint",
      q: String.raw`In the previous example, change $f(2)$ from $4$ to $5$ and keep every other value of $f$. What is $g(5)$ now?`,
      answer: "-5",
      solution: String.raw`By {{ref:invert}}, $g(5)$ changes by $(-1)^{5-2}\binom52\cdot1=-10$, so it becomes $5-10=-5$.`
    },
    "p-mmaths18": {
      kind: "practice", slug: "2018-mmaths-individual-8",
      answer: "1/8",
      solution: String.raw`Call the sum $S$. Every term is at least $0$, and each is at most $\frac1{3^{m+n}}$, because $m\cos^2n+n\sin^2m\le m+n$. So the sum converges, and its terms may be added in any order.

__Exchange the names.__ Interchanging $m$ and $n$ runs over the same pairs, so
$$S=\sum_{m=1}^\infty\sum_{n=1}^\infty\frac{n\cos^2m+m\sin^2n}{3^{m+n}(m+n)}.$$
Add this to the original. In the numerator $m$ is multiplied by $\cos^2n+\sin^2n=1$, and $n$ by $\sin^2m+\cos^2m=1$. The numerator is $m+n$, which cancels:
$$2S=\sum_{m=1}^\infty\sum_{n=1}^\infty\frac1{3^{m+n}}=\left(\sum_{m=1}^\infty\frac1{3^m}\right)^2=\left(\frac12\right)^2.$$
So $S=\frac18$.`
    },
    "p-hmmt08": {
      kind: "practice",
      slug: "2008-hmmt-february-algebra-7",
      answer: "4/9",
      solution: String.raw`The pairs are $1\le k<n$. Sum over $n$ first, for fixed $k$: $\sum_{n=k+1}^\infty\dfrac1{2^n}=\dfrac1{2^k}$. The terms are positive, so the order may be reversed, and the sum is
$$\sum_{k=1}^\infty\frac k{2^k}\cdot\frac1{2^k}=\sum_{k=1}^\infty\frac k{4^k}=\frac{1/4}{(3/4)^2}=\boxed{\dfrac49}.$$`
    },
    "p-pumac11": {
      kind: "practice",
      slug: "2011-pumac-division-a-number-theory-5",
      answer: "36",
      hints: [String.raw`Which pairs of positive integers does $d(n)$ count?`],
      solution: String.raw`Group the double sum by products, as described above:
$$\sum_{n\ge1}\frac{d(n)}{n^2}=\sum_{a,b\ge1}\frac1{a^2b^2}=\left(\sum_{a\ge1}\frac1{a^2}\right)^2=\frac{\pi^4}{36}.$$
The terms are positive, so the regrouping is safe. So $p(x)=\dfrac{x^4}{36}$; it is the only such polynomial with rational coefficients because $\pi$ is not a root of any nonzero one, as the problem's word "unique" also says. Then $p(6)=\dfrac{1{,}296}{36}=\boxed{36}$.`
    },
    "c-alt": {
      kind: "checkpoint",
      q: String.raw`Evaluate $-1+2-3+4-\cdots-99+100$.`,
      answer: "50",
      solution: String.raw`Pair neighbors: $(-1+2)+(-3+4)+\cdots+(-99+100)$ is $50$ pairs, each equal to $1$. The total is $50$.`
    },
    "e-lehigh15": {
      kind: "example",
      slug: "2015-lehigh-math-contest-24",
      solution: String.raw`__Reduce the weight.__ Let $r=\frac13$ and $S=\sum_{n\ge1}n^2r^{n-1}$, which converges by {{ref:decay}}. Shift and subtract:
$$\begin{aligned}S-rS&=\sum_{n\ge1}\bigl(n^2-(n-1)^2\bigr)r^{n-1}\\&=\sum_{n\ge1}(2n-1)\,r^{n-1}.\end{aligned}$$
No tail is left, because $n^2r^n\to0$.

__The known sums.__ $\sum_{n\ge1}nr^{n-1}=\dfrac1{(1-r)^2}=\dfrac94$ and $\sum_{n\ge1}r^{n-1}=\dfrac32$, so the right side is $\dfrac92-\dfrac32=3$. Then $\dfrac23S=3$ and $S=\boxed{\dfrac92}$.`
    },
    "e-hmmt98": {
      kind: "example",
      slug: "1998-hmmt-february-advanced-topics-3",
      solution: String.raw`Let $x=\frac1{1998}$ and $S=\sum_{n\ge0}(n+1)x^n$. The terms tend to $0$ by {{ref:decay}}, so shifting leaves no tail:
$$S-xS=\sum_{n\ge0}x^n=\frac1{1-x}.$$
So $S=\dfrac1{(1-x)^2}=\boxed{\left(\dfrac{1998}{1997}\right)^2}$.`
    },
    "p-amc26b": {
      kind: "practice",
      slug: "2026-amc-12b-21",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The weight $T_k$ is quadratic in $k$, so shift and subtract twice. Let $S=\sum_{k\ge1}T_kr^k$ with $r=\frac13$; it converges by {{ref:decay}}. Since $T_k-T_{k-1}=k$,
$$(1-r)S=\sum_{k\ge1}kr^k=\frac r{(1-r)^2},$$
and so $S=\frac r{(1-r)^3}=\frac13\cdot\frac{27}8=\frac98$. Then $p+q=17$, choice $\boxed{\text{(D)}}$.`
    },
    "p-bmt17": {
      kind: "practice",
      slug: "2017-bmt-analysis-4",
      answer: "6",
      solution: String.raw`Let $S=\sum_{n\ge1}\dfrac{n^2}{2^n}$. Then
$$\begin{aligned}S-\frac S2&=\sum_{n\ge1}\frac{n^2-(n-1)^2}{2^n}=\sum_{n\ge1}\frac{2n-1}{2^n}\\&=2\cdot2-1=3,\end{aligned}$$
using $\sum\frac n{2^n}=2$ and $\sum\frac1{2^n}=1$. So $S=\boxed6$.`
    },
    "p-aime16": {
      kind: "practice",
      slug: "2016-aime-i-1",
      answer: "336",
      solution: String.raw`$S(a)=\dfrac{12}{1-a}$ and $S(-a)=\dfrac{12}{1+a}$. Their product is $\dfrac{144}{1-a^2}=2016$, so $\dfrac1{1-a^2}=14$. Their sum is $\dfrac{24}{1-a^2}=24\cdot14=\boxed{336}$. There is no need to find $a$.`
    },
    "e-own-filter": {
      kind: "example",
      title: "Every third binomial coefficient",
      problem: String.raw`Evaluate $\dbinom{10}0+\dbinom{10}3+\dbinom{10}6+\dbinom{10}9$.`,
      answer: "341",
      solution: String.raw`__The filter.__ By {{ref:filter}} with $A(x)=(1+x)^{10}$ and $r=0$, the sum is $\dfrac{2^{10}+2\cos\frac{10\pi}3}3$.

__The cosine.__ $\frac{10\pi}3=2\pi+\frac{4\pi}3$, and $\cos\frac{4\pi}3=-\frac12$. So the sum is $\dfrac{1{,}024-1}3=\boxed{341}$.

__Check.__ $1+120+210+10=341$.`
    },
    "c-res": {
      kind: "checkpoint",
      q: String.raw`Evaluate $\displaystyle\sum_{k\equiv1\ (\mathrm{mod}\ 3)}\binom6k$.`,
      answer: "21",
      solution: String.raw`The formula with $n=6$, $r=1$ gives $\dfrac{64+2\cos\frac{4\pi}3}3=\dfrac{63}3=21$. Directly, $\binom61+\binom64=6+15=21$.`
    },
    "p-own-alt": {
      kind: "practice",
      title: "Alternating squares",
      answer: "5050",
      problem: String.raw`Evaluate $-1^2+2^2-3^2+4^2-\cdots-99^2+100^2$.`,
      solution: String.raw`Pair neighbors: $(2j)^2-(2j-1)^2=4j-1$. The sum is $\sum_{j=1}^{50}(4j-1)=4\cdot1{,}275-50=\boxed{5{,}050}$. It equals $1+2+\cdots+100$, because each pair is $(2j)+(2j-1)$.`
    },
    "p-aime14": {
      kind: "practice",
      slug: "2014-aime-ii-7",
      answer: "21",
      solution: String.raw`__The terms.__ $\cos\pi k=(-1)^k$ and $x^2+3x+2=(x+1)(x+2)$, so $\log_{10}f(k)=(-1)^k\bigl(\log(k+1)+\log(k+2)\bigr)$, with logarithms to base $10$.

__Pair neighbors.__ For $k=2j$, the pair of terms $k=2j-1$ and $k=2j$ is $\log(2j+2)-\log(2j)$: the shared $\log(2j+1)$ cancels. These pairs telescope.
- For even $n$, the sum is $\log(n+2)-\log2=\log\dfrac{n+2}2$. It is positive, and equals $1$ when $n=18$.
- For odd $n$, subtract the last term: $\log\dfrac{n+1}2-\log(n+1)-\log(n+2)=-\log\bigl(2(n+2)\bigr)$. Its absolute value is $1$ when $2(n+2)=10$, so $n=3$.

The sum is $3+18=\boxed{21}$.`
    },
    "p-bmt15": {
      kind: "practice",
      slug: "2015-bmt-analysis-7",
      answer: "-2^37",
      hints: [String.raw`For which number $x$ do the even powers $x^{2k}$ have the signs $1,-1,1,\ldots$?`],
      solution: String.raw`__The real part.__ In $(1+i)^{75}=\sum_m\binom{75}mi^m$, the even $m=2k$ give the real terms $(-1)^k\binom{75}{2k}$. So the sum is the real part of $(1+i)^{75}$.

__Polar form.__ $1+i=\sqrt2\,e^{i\pi/4}$, so $(1+i)^{75}=2^{75/2}e^{75i\pi/4}$. Since $\frac{75\pi}4=18\pi+\frac{3\pi}4$, the real part is $2^{75/2}\cos\frac{3\pi}4=-2^{75/2}\cdot\frac{\sqrt2}2=\boxed{-2^{37}}$.

This is the filter of Section A3.7.5 with the fourth roots of unity in place of the cube roots; Chapter A3.9 treats any number of classes.`
    },
    "c-hp": {
      kind: "checkpoint",
      q: String.raw`Three numbers are in harmonic progression. The first is $12$ and the third is $4$. What is the second?`,
      answer: "6",
      solution: String.raw`The reciprocals $\frac1{12},x,\frac14$ are in arithmetic progression, so $x=\frac12\left(\frac1{12}+\frac14\right)=\frac16$. The second number is $6$.`
    },
    "e-own-prod": {
      kind: "example",
      title: "How fast a product settles",
      problem: String.raw`Find the least $n\ge2$ for which $\displaystyle\prod_{k=2}^n\left(1-\frac1{k^2}\right)<0.51$.`,
      answer: "51",
      solution: String.raw`__The partial product.__ The product telescopes to $\dfrac{n+1}{2n}=\dfrac12+\dfrac1{2n}$, as shown above.

__The inequality.__ $\dfrac12+\dfrac1{2n}<\dfrac{51}{100}$ means $\dfrac1{2n}<\dfrac1{100}$, that is $n>50$. The least $n$ is $\boxed{51}$.

The exact error $\frac1{2n}$ answers questions that the limit $\frac12$ alone cannot.`
    },
    "e-duke20": {
      kind: "example",
      slug: "2020-duke-math-meet-individual-6",
      solution: String.raw`__Use the equation of $\alpha$.__ $\alpha=3+\sqrt{10}$ is a root of $t^2-6t-1=0$, so $6\alpha+1=\alpha^2$. Each factor is
$$\begin{aligned}1+\frac{5\alpha+1}{\alpha^k+\alpha}&=\frac{\alpha^k+6\alpha+1}{\alpha^k+\alpha}=\frac{\alpha^k+\alpha^2}{\alpha^k+\alpha}\\&=\frac{\alpha\left(\alpha^{k-1}+\alpha\right)}{\alpha^k+\alpha}.\end{aligned}$$
__Telescope.__ With $T_k=\alpha^k+\alpha$, the factor is $\dfrac{\alpha\,T_{k-1}}{T_k}$, and the product of the first $K$ factors is
$$\frac{\alpha^KT_0}{T_K}=\frac{\alpha^K(1+\alpha)}{\alpha^K+\alpha}.$$
Since $\alpha>1$, this tends to $1+\alpha=4+\sqrt{10}$. So $m=4$, $n=10$ and $10m+n=\boxed{50}$.`
    },
    "p-amc25": {
      kind: "practice",
      slug: "2025-amc-10a-18",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Each factor $kx^2-4x-3$ has discriminant $16+12k>0$, so it has two real roots, and none is $0$. By Vieta's formulas the reciprocals of its roots add to $\dfrac{\text{sum}}{\text{product}}=\dfrac{4/k}{-3/k}=-\dfrac43$, whatever $k$ is. The $4050$ reciprocals add to $2025\cdot\left(-\frac43\right)=-2700$, so the harmonic mean is $\dfrac{4050}{-2700}=-\dfrac32$, choice $\boxed{\text{(B)}}$.`
    },
    "p-lehigh07": {
      kind: "practice",
      slug: "2007-lehigh-math-contest-23",
      answer: "52/21",
      hints: [String.raw`Which quantity does a stretch leave unchanged?`],
      solution: String.raw`__Fractions.__ During minute $j$ the strip is $80+40(j-1)=40(j+1)$ cm long, so the ant covers the fraction $\dfrac{42}{40(j+1)}=\dfrac{21}{20}\cdot\dfrac1{j+1}$ of it. Stretching keeps the fraction already covered.

__Add.__ After two minutes the fraction is $\dfrac{21}{20}\left(\dfrac12+\dfrac13\right)=\dfrac78$. A third full minute would add $\dfrac{21}{20}\cdot\dfrac14>\dfrac18$, so the ant finishes during minute $3$. The strip is then $160$ cm long and the ant needs $\frac18\cdot160=20$ cm, which takes $\frac{20}{42}=\frac{10}{21}$ minute. The total is $2+\frac{10}{21}=\boxed{\dfrac{52}{21}}$ minutes.

The fractions are a harmonic series, so the ant would reach the end of any strip stretched this way, however slowly it walked.`
    },
    "p-ahsme71": {
      kind: "practice",
      slug: "1971-ahsme-32",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Let $x=2^{-1/32}$, so the factors are $1+x,1+x^2,1+x^4,1+x^8,1+x^{16}$. Multiplying by $1-x$ collapses the product step by step: $(1-x)(1+x)=1-x^2$, then $(1-x^2)(1+x^2)=1-x^4$, and so on to $1-x^{32}=1-\frac12=\frac12$. So $s=\dfrac12\left(1-2^{-1/32}\right)^{-1}$, choice $\boxed{\text{(A)}}$.`
    },
    "p-duke22": {
      kind: "practice",
      slug: "2022-duke-math-meet-individual-3",
      answer: "1",
      solution: String.raw`Let $x=2022$. Multiply the numerator by $x-1$: each factor squares the power, $(x-1)(x+1)=x^2-1$ and so on, and the product collapses to $x^{2^{2023}}-1$, since the exponents in the numerator run $2^0,2^1,\ldots,2^{2022}$. The denominator is a geometric sum, equal to $\dfrac{x^{2^{2023}}-1}{x-1}$. So the numerator and denominator are equal, and the value is $\boxed1$.`
    },
    "p-hmmt01": {
      kind: "practice",
      slug: "2001-hmmt-february-algebra-2",
      answer: "1/(1-x)",
      variable: "x",
      solution: String.raw`The partial product times $1-x$ is $1-x^{2^{n+1}}$, which tends to $1$ because $\lvert x\rvert<1$. So the product is $\boxed{\dfrac1{1-x}}$. Expanded, this says every positive integer has exactly one binary expansion: each power $x^m$ appears once in the product.`
    },
    "p-amc26": {
      kind: "practice",
      slug: "2026-amc-12a-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The product.__ As in {{ref:p-hmmt01}}, the product equals $\dfrac1{1-x}$, since $0<x<1$.

__Clear the denominator.__ We need $ax^2+bx+c$ with $(1-x)(ax^2+bx+c)=1$. Expanding and replacing $x^3$ by $1-x^2$:
$$\begin{aligned}&(1-x)(ax^2+bx+c)\\&\quad=c+(b-c)x+(a-b)x^2-a(1-x^2)\\&\quad=(c-a)+(b-c)x+(2a-b)x^2.\end{aligned}$$
So $c-a=1$, $b=c$ and $2a=b$, giving $a=1$, $b=c=2$. Check: $(1-x)(x^2+2x+2)=2-x^2-x^3=2-1=1$. The answer is $a+b+c=5$, choice $\boxed{\text{(D)}}$. The integers are unique because $x^3+x^2-1$ has no rational root, so $1$, $x$, $x^2$ are independent over the rationals.`
    },
    "r-own-tele": {
      kind: "practice",
      title: "A first telescoping sum",
      answer: "99/100",
      problem: String.raw`Evaluate $\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\cdots+\dfrac1{99\cdot100}$.`,
      solution: String.raw`$\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$, so the sum is $1-\dfrac1{100}=\boxed{\dfrac{99}{100}}$.`
    },
    "r-own-binom": {
      kind: "practice",
      title: "Summing a column of Pascal's triangle",
      answer: "1330",
      problem: String.raw`Evaluate $\dbinom22+\dbinom32+\dbinom42+\cdots+\dbinom{20}2$.`,
      solution: String.raw`By Pascal's rule $\binom j2=\binom{j+1}3-\binom j3$, and the sum telescopes to $\binom{21}3-\binom23=\binom{21}3=\boxed{1{,}330}$.`
    },
    "r-own-geo": {
      kind: "practice",
      title: "Weights against halves",
      answer: "2",
      problem: String.raw`Evaluate $\displaystyle\sum_{n=1}^\infty\frac n{2^n}$.`,
      solution: String.raw`With $S$ the sum, $S-\frac S2=\sum_{n\ge1}\frac1{2^n}=1$, and no tail is left because $\frac n{2^n}\to0$ ({{ref:decay}}). So $S=\boxed2$.`
    },
    "r-hmmt00": {
      kind: "practice",
      slug: "2000-hmmt-february-advanced-topics-3",
      answer: "3/4",
      solution: String.raw`$\dfrac1{n(n+2)}=\dfrac12\left(\dfrac1n-\dfrac1{n+2}\right)$. With a gap of two, the terms $\frac11$ and $\frac12$ survive at the start, so the sum is $\dfrac12\left(1+\dfrac12\right)=\boxed{\dfrac34}$.`
    },
    "r-ahsme92": {
      kind: "practice",
      slug: "1992-ahsme-21",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The running totals of the new sequence are $1$, then $1+S_1,1+S_2,\ldots,1+S_{99}$. Their sum is $100+(S_1+\cdots+S_{99})=100+99\cdot1{,}000=99{,}100$, and the Cesàro sum is $991$, choice $\boxed{\text{(A)}}$.`
    },
    "h-smt22": {
      kind: "practice",
      slug: "2022-smt-general-23",
      answer: "1",
      hints: [String.raw`How is $\dfrac1{24691-2j}$ related to the next factor of the product?`, String.raw`What is the difference between the product in one term and the product in the next?`],
      solution: String.raw`__A difference of products.__ Let $P_j=\displaystyle\prod_{k=1}^{j-1}\frac{24690-2k}{24691-2k}$, so $P_1=1$ and $P_{j+1}=P_j\cdot\dfrac{24690-2j}{24691-2j}$. Since $\dfrac1{24691-2j}=1-\dfrac{24690-2j}{24691-2j}$, the $j$th term is $P_j-P_{j+1}$.

__Telescope.__ The sum is $P_1-P_{12346}$. The product $P_{12346}$ contains the factor with $k=12345$, whose numerator is $24690-24690=0$. So the sum is $\boxed1$.`
    },
    "h-amc15": {
      kind: "practice",
      slug: "2015-amc-12b-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      hints: [String.raw`Which complex number describes each flight?`, String.raw`Each term is a weight times a power. Which step of Section A3.7.4 removes the weight?`],
      solution: String.raw`__Complex numbers.__ With $w=e^{i\pi/6}$, the bee's flights are $1,2w,3w^2,\ldots$, so $P_{2015}$ is
$$S=\sum_{j=0}^{2014}(j+1)w^j$$
({{ref:fig:amc15}}).

__Shift and subtract.__ As in Section A3.7.4, $(1-w)S=\left(1+w+\cdots+w^{2014}\right)-2015w^{2015}$. Since $w^{12}=1$ and $2015=12\cdot167+11$, $w^{2015}=w^{-1}$. The geometric sum is $\dfrac{1-w^{-1}}{1-w}=-w^{-1}$. So $(1-w)S=-2016\,w^{-1}$ and
$$\lvert S\rvert=\frac{2016}{\lvert1-w\rvert}.$$
__The distance.__ $\lvert1-w\rvert=2\sin15^\circ=\dfrac{\sqrt6-\sqrt2}2$, so $\lvert S\rvert=\dfrac{4032}{\sqrt6-\sqrt2}=1008\sqrt6+1008\sqrt2$. Then $a+b+c+d=1008+6+1008+2=2024$, choice $\boxed{\text{(B)}}$.

{{fig:amc15}}`
    },
    "h-bmt17": {
      kind: "practice",
      slug: "2017-bmt-analysis-10",
      answer: "-1/2017",
      hints: [String.raw`Each $H_n$ is itself a sum. What does the double sum look like in the other order?`, String.raw`What does Pascal's rule do to $\sum_{n=0}^m(-1)^n\binom Nn$?`],
      solution: String.raw`__Reverse the order.__ Let $N=2017$. Then
$$\sum_{n=1}^N\binom Nn(-1)^nH_n=\sum_{k=1}^N\frac1k\sum_{n=k}^N(-1)^n\binom Nn.$$
__The inner sum.__ Writing $\binom Nn=\binom{N-1}n+\binom{N-1}{n-1}$ makes the partial alternating sum telescope: $\sum_{n=0}^m(-1)^n\binom Nn=(-1)^m\binom{N-1}m$. The full sum is $(1-1)^N=0$, so
$$\begin{aligned}\sum_{n=k}^N(-1)^n\binom Nn&=-(-1)^{k-1}\binom{N-1}{k-1}\\&=(-1)^k\binom{N-1}{k-1}.\end{aligned}$$
__The outer sum.__ Since $\dfrac1k\dbinom{N-1}{k-1}=\dfrac1N\dbinom Nk$,
$$\sum_{k=1}^N\frac{(-1)^k}N\binom Nk=\frac1N\bigl((1-1)^N-1\bigr)=-\frac1N.$$
The answer is $\boxed{-\dfrac1{2017}}$.`
    },
    "h-pumac16": {
      kind: "practice",
      slug: "2016-pumac-division-a-algebra-8",
      answer: "4033",
      hints: [String.raw`For $\lvert x\rvert<1$, which powers of $x$ appear when one term is expanded?`, String.raw`In how many ways is a positive integer the product of a number $2^a3^b$ and a number prime to $6$?`],
      solution: String.raw`__Expand.__ Let $m=2^a3^b$; then $2^{a+1}3^{b+1}=6m$. For $\lvert x\rvert<1$,
$$\begin{gathered}\frac{x^m}{1-x^{6m}}=\sum_{t\equiv1\ (\mathrm{mod}\ 6)}x^{mt},\\\frac{x^{-m}}{1-x^{-6m}}=-\frac{x^{5m}}{1-x^{6m}}=-\sum_{t\equiv5\ (\mathrm{mod}\ 6)}x^{mt}.\end{gathered}$$
__Regroup.__ So $f(x)-f\left(\frac1x\right)=\sum x^{mt}$ over all $m=2^a3^b$ and all $t\ge1$ prime to $6$. Every positive integer $N$ arises exactly once, with $m$ the part of $N$ made of $2$s and $3$s. Hence
$$f(x)-f\left(\tfrac1x\right)=\sum_{N\ge1}x^N=\frac x{1-x}\qquad(\lvert x\rvert<1).$$
__Solve.__ If $\lvert y\rvert<1$, then $\dfrac y{1-y}=2016$ gives $y=\dfrac{2016}{2017}$. If $\lvert y\rvert>1$, swap the roles of $y$ and $\frac1y$: the difference is $-\dfrac{1/y}{1-1/y}=\dfrac1{1-y}$, and $\dfrac1{1-y}=2016$ gives $y=\dfrac{2015}{2016}$, which is not larger than $1$ in absolute value. So $y=\dfrac{2016}{2017}$ and $p+q=\boxed{4033}$.`
    },
    "h-hmmt19": {
      kind: "practice",
      slug: "2019-hmmt-february-algebra-and-number-theory-7",
      answer: "1/54",
      hints: [String.raw`Which part of the term does not change when $a$, $b$, $c$ are permuted? What does that allow you to do with the rest?`],
      solution: String.raw`__Symmetrize.__ The terms are positive, and renaming the variables does not change the sum. So the numerator $ab(3a+c)=3a^2b+abc$ may be replaced by its average over the six orders of $(a,b,c)$. The term $3a^2b$ averages to $\frac12\sum_{\text{sym}}a^2b$, where $\sum_{\text{sym}}a^2b$ is the sum of the six products $a^2b,a^2c,b^2a,b^2c,c^2a,c^2b$; and $abc$ stays $abc$.

__Factor.__ $(a+b)(b+c)(c+a)=\sum_{\text{sym}}a^2b+2abc$, so the averaged numerator is exactly $\frac12(a+b)(b+c)(c+a)$. The sum becomes
$$\frac12\sum_{a,b,c\ge1}\frac1{4^{a+b+c}}=\frac12\left(\frac13\right)^3=\boxed{\dfrac1{54}}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-own-tele", "r-own-binom", "r-own-geo", "r-hmmt00", "r-ahsme92"] },
  challenge: { title: "Challenge Problems", items: ["h-smt22", "h-amc15", "h-bmt17", "h-pumac16", "h-hmmt19"] },
  marks: { hard: ["h-pumac16", "h-hmmt19"] }
};
