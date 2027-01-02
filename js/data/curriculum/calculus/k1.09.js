// Calculus, Chapter K1.9: Sums of Series (calculus/K1.9). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.9.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_09.py; figures by figures/k1_09.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.9"] = {
  title: "Sums of Series",
  opening: { body: String.raw`What is $\dfrac12+\dfrac24+\dfrac38+\dfrac4{16}+\cdots$?

You may know how to do this: multiply by $2$, shift, and subtract. Here is another way. The sum has the form $x+2x^2+3x^3+\cdots$ with $x=\tfrac12$. The factor in front of each power is its exponent. Where have we seen that? In a derivative. The geometric series
$$1+x+x^2+x^3+\cdots=\frac1{1-x}$$
holds for every $x$ between $-1$ and $1$, not only for one number. So take the derivative on both sides:
$$1+2x+3x^2+4x^3+\cdots=\frac1{(1-x)^2}.$$
At $x=\tfrac12$ this is $4$. Our sum has one more factor $x$, so it is $2$.

{{item:c-open}}

The idea is simple and strong. __If you know a sum for every $x$, then you know many more sums.__ You may take the derivative, multiply by $x$, take the derivative again, or integrate. Only at the end do you put in the number.

Section K1.9.1 does this with geometric series and proves that it is allowed. Section K1.9.2 uses the binomial theorem and the point $x=1$, which gives averages. In Section K1.9.3 the function $e^x$ turns into a series, and sums with factorials follow. Section K1.9.4 finds the series of $\ln$ and $\arctan$ and a few others.

### What you need

- The derivative of a fraction (K1.1.3), and $P'(1)$ for a polynomial (K1.1.2).
- $e^x$, $\ln x$ and $\arctan x$ (K1.5.3 and K1.5.6), and integrals (K1.8.1).
- Infinite geometric series (A3.7.4), and expected value (C1.7.2).` },
  sections: {
    "K1.9.1": { body: String.raw`Start with a finite sum. For $x\ne1$,
$$1+x+x^2+\cdots+x^n=\frac{1-x^{n+1}}{1-x}.$$
Both sides are functions of $x$, and they are equal for all $x\ne1$. So their derivatives are equal too. The quotient rule gives the next formula.

:::theorem thm-finite | Finite sums with a factor k | arithmetic-geometric sum; $\sum kx^{k-1}$
For $x\ne1$,
$$\begin{aligned}&1+2x+3x^2+\cdots+nx^{n-1}\\&\qquad=\frac{1-(n+1)x^n+nx^{n+1}}{(1-x)^2}.\end{aligned}$$
For $-1\lt x\lt1$ the infinite sum is
$$1+2x+3x^2+\cdots=\frac1{(1-x)^2}.$$
:::

__Proof.__ The numerator of the derivative is
$$\begin{aligned}&-(n+1)x^n(1-x)+(1-x^{n+1})\\&\qquad=1-(n+1)x^n+nx^{n+1}.\end{aligned}$$
If $|x|\lt1$, then $nx^n$ goes to $0$ as $n$ grows: from one term to the next it is multiplied by $\tfrac{n+1}nx$, which is close to $x$ for large $n$. So only $\tfrac1{(1-x)^2}$ is left. $\square$

So for the geometric series you may take the derivative term by term. The same is true for every series $a_0+a_1x+a_2x^2+\cdots$, at all $x$ inside an interval around $0$ on which it has a sum. You may also integrate it term by term there. We use this fact without proof.

### More factors

To get a factor $k$ without changing the power, take the derivative and then multiply by $x$. This step turns $x^k$ into $kx^k$. Do it once and twice:
$$\begin{aligned}x+2x^2+3x^3+\cdots&=\frac x{(1-x)^2},\\x+4x^2+9x^3+\cdots&=\frac{x(1+x)}{(1-x)^3}.\end{aligned}$$
The second line is $x$ times the derivative of the first.

{{item:ex-bmt17}}

If you take the derivative of $\tfrac1{1-x}$ again and again __without__ multiplying by $x$, you get $\tfrac{2}{(1-x)^3}$, $\tfrac{6}{(1-x)^4}$ and so on. On the other side the factors are $k(k-1)$, $k(k-1)(k-2)$, and so on. Divided by $2$, $6$, and so on, these are binomial coefficients.

:::theorem thm-negbin | Powers of 1/(1 − x) | negative binomial series; $\frac1{(1-x)^m}$
For $|x|\lt1$ and a positive whole number $m$,
$$\frac1{(1-x)^m}=\sum_{k=0}^\infty\binom{k+m-1}{m-1}x^k.$$
:::

For $m=3$ this is $1+3x+6x^2+10x^3+\cdots$, with the triangular numbers.

{{item:c-where}}

### Finite sums at other numbers

The finite formula holds for every $x\ne1$, also for complex numbers. (It is an identity of polynomials, once you multiply by $(1-x)^2$.)

{{item:ex-amc09}}

{{item:ex-pumac21}}

### Practice

{{item:p-ahsme62}}

{{item:p-hmmt98}}

{{item:p-leh15}}

{{item:p-finite2}}

{{item:p-col07}}

{{item:p-hmmt08}}

{{item:p-col19}}` },
    "K1.9.2": { body: String.raw`The binomial theorem is another sum that we know for every $x$:
$$(1+x)^n=\sum_{k=0}^n\binom nkx^k.$$
Take the derivative: $n(1+x)^{n-1}=\sum k\binom nkx^{k-1}$. Put $x=1$.

:::theorem thm-binsums | Weighted binomial sums | weighted binomial sums; $\sum k\binom nk$
$$\sum_{k=0}^nk\binom nk=n\,2^{n-1},\qquad\sum_{k=0}^n\frac1{k+1}\binom nk=\frac{2^{n+1}-1}{n+1}.$$
:::

__Proof.__ The first is the calculation we just did. For the second, integrate from $0$ to $1$. On the right side $x^k$ gives $\tfrac1{k+1}$. On the left side the antiderivative is $\tfrac{(1+x)^{n+1}}{n+1}$, which gives $\tfrac{2^{n+1}-1}{n+1}$. $\square$

So the derivative multiplies by $k$, and the integral divides by $k+1$. Other values of $x$ give other sums. For example, $x=2$ gives a factor $2^k$, and $x=-1$ gives alternating signs.

{{item:ex-alt}}

### Averages

Let $N$ be a random whole number, and let $p_k$ be the probability that $N=k$. Put these probabilities into a polynomial or a series:
$$G(x)=p_0+p_1x+p_2x^2+\cdots$$
This is called the __generating function__ of $N$. Since the probabilities add up to $1$, we have $G(1)=1$. And the derivative at $1$ is $p_1+2p_2+3p_3+\cdots$

:::theorem thm-pgf | The expected value from the generating function | probability generating function; $G'(1)$
If $G$ is the generating function of a random whole number $N\ge0$, then the expected value of $N$ is $G'(1)$.

If $M$ and $N$ are independent with the generating functions $F$ and $G$, then $M+N$ has the generating function $F(x)G(x)$.
:::

The second part is the rule for multiplying polynomials: the coefficient of $x^s$ in $FG$ adds the products $P(M=i)P(N=j)$ with $i+j=s$.

{{item:ex-wait}}

{{item:c-die}}

{{item:ex-hmmt16}}

### Practice

{{item:p-duke}}

{{item:p-ksq}}

{{item:p-chmmc22}}

{{item:p-gf}}

{{item:p-pairs}}` },
    "K1.9.3": { body: String.raw`Which series is its own derivative? The derivative of $\tfrac{x^k}{k!}$ is $\tfrac{x^{k-1}}{(k-1)!}$. So in
$$E(x)=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$$
every term turns into the one before it, and the first one disappears. So $E'=E$. The factorials grow faster than any power, so the series has a sum for every $x$.

:::theorem thm-eseries | The series of e^x | exponential series; $e=\sum\frac1{k!}$
For every real $x$,
$$e^x=\sum_{k=0}^\infty\frac{x^k}{k!}=1+x+\frac{x^2}2+\frac{x^3}6+\cdots$$
In particular, $e=1+1+\tfrac12+\tfrac16+\tfrac1{24}+\cdots$
:::

__Proof.__ The derivative of $E(x)e^{-x}$ is $E'(x)e^{-x}-E(x)e^{-x}=0$. So this function is constant, and at $x=0$ it is $1$. Therefore $E(x)=e^x$. $\square$

{{fig:partial}}

{{ref:fig:partial}} shows how the first few terms follow the curve. The first two are the tangent at $0$.

### Sums with factorials

When a numerator contains $k$, cancel it against the factorial: $\tfrac k{k!}=\tfrac1{(k-1)!}$ for $k\ge1$. For higher powers write the numerator with the products $k$, $k(k-1)$, $k(k-1)(k-2)$, because these cancel completely.

{{item:ex-k2}}

{{item:ex-cmimc17}}

{{item:c-shift}}

### Where e comes from nowhere

{{item:ex-until}}

### Practice

{{item:p-e3}}

{{item:p-odde}}

{{item:p-tele}}

{{item:p-even}}

{{item:p-integral}}` },
    "K1.9.4": { body: String.raw`Now integrate. The geometric series with $-x$ and with $-x^2$ in place of $x$ says, for $|x|\lt1$,
$$\begin{aligned}\frac1{1+x}&=1-x+x^2-x^3+\cdots,\\\frac1{1+x^2}&=1-x^2+x^4-x^6+\cdots\end{aligned}$$
On the left are the derivatives of $\ln(1+x)$ and of $\arctan x$. Integrate from $0$ to $x$.

:::theorem thm-lnseries | The series of ln and arctan | logarithmic series; Leibniz series; $\ln2$; $\frac\pi4$
For $-1\lt x\le1$,
$$\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\cdots$$
For $-1\le x\le1$,
$$\arctan x=x-\frac{x^3}3+\frac{x^5}5-\frac{x^7}7+\cdots$$
In particular,
$$\begin{aligned}1-\tfrac12+\tfrac13-\tfrac14+\cdots&=\ln2,\\1-\tfrac13+\tfrac15-\tfrac17+\cdots&=\tfrac\pi4.\end{aligned}$$
:::

For $|x|\lt1$ this is integration term by term. The ends need a little more, because there the geometric series has no sum. Use the finite sum with its remainder. For example,
$$\frac1{1+x}=1-x+x^2-\cdots\pm x^{n-1}\mp\frac{x^n}{1+x}.$$
The integral of the last term from $0$ to $1$ is at most $\int_0^1x^n\,\mathrm{d}x=\tfrac1{n+1}$ in size, and this goes to $0$. The same works for $\arctan$.

With $-x$ in place of $x$ the first series has only one kind of sign:
$$x+\frac{x^2}2+\frac{x^3}3+\cdots=-\ln(1-x).$$

{{item:ex-ln2}}

{{item:c-which}}

### Central binomial coefficients

:::theorem thm-central | The series with central binomial coefficients | generalized binomial series; $\sum\binom{2k}kx^k$
For $|x|\lt\tfrac14$,
$$\sum_{k=0}^\infty\binom{2k}kx^k=\frac1{\sqrt{1-4x}}.$$
:::

__Proof.__ Let $B(x)$ be the sum and $b_k=\binom{2k}k$. Then
$$b_{k+1}=\frac{(2k+2)(2k+1)}{(k+1)^2}\,b_k=\frac{2(2k+1)}{k+1}\,b_k,$$
and so
$$(k+1)b_{k+1}=(4k+2)b_k.$$
The left side is the coefficient of $x^k$ in $B'(x)$. The right side is the coefficient of $x^k$ in $4xB'(x)+2B(x)$. So $(1-4x)B'=2B$. Now
$$\begin{aligned}\left(B\sqrt{1-4x}\right)'&=B'\sqrt{1-4x}-\frac{2B}{\sqrt{1-4x}}\\&=\frac{(1-4x)B'-2B}{\sqrt{1-4x}}=0.\end{aligned}$$
So $B\sqrt{1-4x}$ is constant, and at $x=0$ it is $1$. (Since $\tfrac{b_{k+1}}{b_k}\lt4$, the series has a sum for $|x|\lt\tfrac14$.) $\square$

{{item:ex-hmmt08}}

### Practice

{{item:p-bmt16}}

{{item:p-bmt17a}}

{{item:p-ln43}}

{{item:p-pair}}

{{item:p-col22}}` },
  },
  close: { body: String.raw`### What this chapter established

- If a sum is known for every $x$, then its derivative and its integral are new sums (K1.9.1).
- $\sum kx^k=\tfrac x{(1-x)^2}$ and $\sum k^2x^k=\tfrac{x(1+x)}{(1-x)^3}$ for $|x|\lt1$, and the finite sum has a formula for every $x\ne1$ (K1.9.1).
- In binomial sums the derivative gives a factor $k$ and the integral a factor $\tfrac1{k+1}$. For a generating function the expected value is $G'(1)$ (K1.9.2).
- $e^x=\sum\tfrac{x^k}{k!}$, and sums with factorials come down to $e$ by canceling (K1.9.3).
- $\ln(1+x)$, $\arctan x$ and $\tfrac1{\sqrt{1-4x}}$ have simple series too (K1.9.4).

### Signals to look for

- A factor $k$ or $k^2$ next to a power: take the derivative of a geometric or a binomial sum.
- A factor $\tfrac1{k+1}$ or $\tfrac1k$ next to a power: integrate.
- Coefficients $1,2,3,4,5$ in a polynomial: it is the derivative of $1+x+x^2+\cdots$
- $k!$ in the denominator: shift the index, and compare with $e$.
- Odd denominators with changing signs, or an answer that contains $\pi$: $\arctan$.
- $\binom{2k}k$ with a power: $\tfrac1{\sqrt{1-4x}}$.

### Where this goes next

This is the last chapter. The Mixed Review after it contains problems from all nine chapters without saying which method fits. When you solve ordinary contest problems, try the other methods first if they are short. Use a derivative when you ask where something is largest, when a graph touches, when a root is repeated, or when a sum runs over all roots. These are the places where a little calculus saves the most work.

### Reference cards

- [[arithmetico-geometric]] Sums with a factor $k$ and a power
- [[weighted-binomial-sums]] Binomial sums with a factor $k$ or $\tfrac1{k+1}$
- [[probability-generating-functions]] Expected values from $G'(1)$
- [[generalized-binomial-series]] The binomial theorem for other exponents
- [[derivative-rules]] The derivatives behind every series here` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Use the same formula to find $1+\dfrac23+\dfrac3{3^2}+\dfrac4{3^3}+\cdots$.`,
      answer: "9/4",
      solution: String.raw`Put $x=\tfrac13$: $\dfrac1{\left(\frac23\right)^2}=\tfrac94$.`,
    },
    "ex-bmt17": {
      kind: "example",
      slug: "2017-bmt-analysis-4",
      title: String.raw`Squares over powers of two`,
      solution: String.raw`The sum is $\sum k^2x^k$ at $x=\tfrac12$. So it is
$$\frac{\frac12\cdot\frac32}{\frac18}=6.$$`,
    },
    "c-where": {
      kind: "checkpoint",
      q: String.raw`What do you get for $1+2\cdot2+3\cdot2^2+4\cdot2^3+\cdots$ from the formula $\tfrac1{(1-x)^2}$ with $x=2$?`,
      choices: [String.raw`The sum is $1$.`, String.raw`The sum is $-1$.`, String.raw`Nothing: the terms grow, and the formula holds only for $|x|\lt1$.`, String.raw`The sum is $4$.`],
      answer: "C",
      solution: String.raw`The terms $1,4,12,32,\dots$ get larger, so the sum has no finite value. The formula came from a limit in which $nx^n$ goes to $0$, and this needs $|x|\lt1$. For the finite sum you can use $x=2$ in {{ref:thm-finite}}.`,
    },
    "ex-amc09": {
      kind: "example",
      slug: "2009-amc-12a-15",
      title: String.raw`A finite sum at x = i`,
      solution: String.raw`The left side is $x$ times the sum in {{ref:thm-finite}}, at $x=i$. Since $(1-i)^2=-2i$, we have $\tfrac i{(1-i)^2}=-\tfrac12$. So the equation is
$$-\tfrac12\bigl(1-(n+1)i^n+n\,i^{n+1}\bigr)=48+49i,$$
$$1-(n+1)i^n+n\,i^{n+1}=-96-98i.$$
The real part is $-96$ and the imaginary part $-98$, so look for a case in which both are negative. If $n$ leaves the remainder $1$ on division by $4$, then $i^n=i$ and $i^{n+1}=-1$, and the left side is $(1-n)-(n+1)i$. This gives $n=97$, which does leave the remainder $1$.

In the other three cases the left side is $-n+ni$, $(n+2)-ni$ and $(n+1)i+(n+1)$. None of them has two negative parts. So $n=97$, choice (D).`,
    },
    "ex-pumac21": {
      kind: "example",
      slug: "2021-pumac-division-a-algebra-3",
      title: String.raw`A derivative at a root of unity`,
      solution: String.raw`The polynomial $f$ is the derivative of $1+x+x^2+\cdots+x^5=\tfrac{x^6-1}{x-1}$. So
$$f(x)=\frac{6x^5(x-1)-(x^6-1)}{(x-1)^2}.$$
At $x=\zeta^k$ we have $x^5=1$ and $x^6=x$. The numerator becomes $6(x-1)-(x-1)=5(x-1)$, and $f(x)=\tfrac5{x-1}$.

The product of the four values is $\tfrac{5^4}{\prod(\zeta^k-1)}$. The numbers $\zeta,\dots,\zeta^4$ are the roots of $1+x+x^2+x^3+x^4$, so $\prod(1-\zeta^k)$ is its value at $1$, which is $5$. With four factors the signs cancel. The product is $\tfrac{625}5=125$.`,
    },
    "p-ahsme62": {
      kind: "practice",
      slug: "1962-ahsme-40",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`This is $x+2x^2+3x^3+\cdots$ at $x=\tfrac1{10}$: $\dfrac{\frac1{10}}{\left(\frac9{10}\right)^2}=\tfrac{10}{81}$, choice (B).`,
    },
    "p-hmmt98": {
      kind: "practice",
      slug: "1998-hmmt-february-advanced-topics-3",
      answer: "(1998/1997)^2",
      solution: String.raw`This is $\tfrac1{(1-x)^2}$ at $x=\tfrac1{1998}$. Since $1-x=\tfrac{1997}{1998}$, the sum is $\left(\tfrac{1998}{1997}\right)^2$.`,
    },
    "p-leh15": {
      kind: "practice",
      slug: "2015-lehigh-math-contest-24",
      answer: "9/2",
      solution: String.raw`The sum is $\tfrac1x\sum n^2x^n$ at $x=\tfrac13$, so it is $\tfrac{1+x}{(1-x)^3}=\dfrac{\frac43}{\frac8{27}}=\tfrac92$.`,
    },
    "p-finite2": {
      kind: "practice",
      problem: String.raw`Find the value of $1+2\cdot2+3\cdot2^2+\cdots+8\cdot2^7$.`,
      answer: "1793",
      solution: String.raw`Use {{ref:thm-finite}} with $x=2$ and $n=8$: $1-9\cdot2^8+8\cdot2^9=1+2^8(16-9)=1793$.`,
    },
    "p-col07": {
      kind: "practice",
      slug: "2007-columbus-state-tournament-36",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`With $n=401$ and $x=i$ the formula gives $\dfrac{1-402\,i^{401}+401\,i^{402}}{(1-i)^2}$. Here $i^{401}=i$ and $i^{402}=-1$, so the numerator is $-400-402i$. Divide by $-2i$: $\tfrac{200+201i}i=201-200i$, choice (C).`,
    },
    "p-hmmt08": {
      kind: "practice",
      slug: "2008-hmmt-february-algebra-7",
      answer: "4/9",
      solution: String.raw`The pairs are those with $1\le k\lt n$. Add over $n$ first, for a fixed $k$: $\sum_{n=k+1}^\infty\tfrac1{2^n}=\tfrac1{2^k}$. All terms are positive, so the order does not matter. What is left is
$$\sum_{k=1}^\infty\frac k{4^k}=\frac{\frac14}{\left(\frac34\right)^2}=\frac49.$$`,
    },
    "p-col19": {
      kind: "practice",
      slug: "2019-columbus-state-tournament-47",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      hints: [String.raw`Which coefficients does $\tfrac1{(1-x)^3}$ have?`],
      solution: String.raw`The Taylor expansion is the series of $f$ in powers of $x$. By {{ref:thm-negbin}} the coefficient of $x^k$ in $\tfrac1{(1-x)^3}$ is $\tfrac{(k+1)(k+2)}2$. The numerator is $3+x-2x^2$. So the coefficient of $x^k$ in $f$ is
$$\begin{aligned}&\tfrac12\bigl(3(k+1)(k+2)+k(k+1)-2(k-1)k\bigr)\\&\qquad=k^2+6k+3.\end{aligned}$$
This is $2019$ when $(k+3)^2=2025$, so $k=42$ and $a-b=2$, choice (B).`,
    },
    "ex-alt": {
      kind: "example",
      title: String.raw`One formula, several sums`,
      problem: String.raw`Find $\displaystyle\sum_{k=0}^{10}k\binom{10}k2^k$ and $\displaystyle\sum_{k=0}^{10}(-1)^kk\binom{10}k$.`,
      solution: String.raw`Multiply the derivative by $x$: $\sum k\binom{10}kx^k=10x(1+x)^9$.

At $x=2$ this is $20\cdot3^9=393{,}660$. At $x=-1$ it is $0$.`,
    },
    "ex-wait": {
      kind: "example",
      title: String.raw`Waiting for the first success`,
      problem: String.raw`An experiment succeeds with the probability $p$ each time. What is the expected number of tries until the first success?`,
      solution: String.raw`Let $q=1-p$. The first success comes at try $k$ with the probability $q^{k-1}p$. So
$$G(x)=px+pqx^2+pq^2x^3+\cdots=\frac{px}{1-qx}.$$
The quotient rule gives $G'(x)=\tfrac p{(1-qx)^2}$. At $x=1$ this is $\tfrac p{p^2}=\tfrac1p$.

So you expect to roll a die $6$ times until the first six.`,
    },
    "c-die": {
      kind: "checkpoint",
      q: String.raw`A strange die has $8$ faces. Let $A(x)$ be the polynomial in which the coefficient of $x^v$ is the __number of faces__ that show $v$. What is $A'(1)$?`,
      choices: [String.raw`The expected value of a roll`, String.raw`The sum of the numbers on all faces`, String.raw`The number of faces`, String.raw`The number of different values`],
      answer: "B",
      solution: String.raw`$A'(1)$ adds $v$ once for each face with the value $v$. So it is the total of the numbers on the die. The expected value of a roll is this total divided by $8$, because here $A(1)=8$ and not $1$.`,
    },
    "ex-hmmt16": {
      kind: "example",
      slug: "2016-hmmt-february-combinatorics-7",
      title: String.raw`Dice as polynomials`,
      solution: String.raw`For a die let the coefficient of $x^v$ be the number of faces that show $v$. For Alex's dice $A$ and $B$, the same sums as with Kelvin's dice mean
$$\begin{aligned}A(x)B(x)&=(x+x^2+\cdots+x^8)^2\\&=x^2(1+x)^2(1+x^2)^2(1+x^4)^2,\end{aligned}$$
because $1+x+\cdots+x^7=(1+x)(1+x^2)(1+x^4)$. None of these factors can be split further over the whole numbers. Every face has at least one dot, so each die has one factor $x$. So
$$A(x)=x(1+x)^p(1+x^2)^q(1+x^4)^r$$
with $p,q,r$ from $0$ to $2$. The number of faces is $A(1)=2^{p+q+r}=8$, so $p+q+r=3$.

The total number of dots is $A'(1)$. Use the logarithmic derivative: at $x=1$ the factor $1+x^m$ contributes $\tfrac m2$. So
$$a=A'(1)=8\left(1+\tfrac p2+\tfrac{2q}2+\tfrac{4r}2\right)=8+4(p+2q+4r).$$
The seven choices of $(p,q,r)$ give $t=p+2q+4r=4,5,6,7,8,9,10$. The other die has the exponents $2-p$, $2-q$, $2-r$, and so the number $14-t$. For $t=7$ the two totals are equal. Otherwise the smaller one has $t=4$, $5$ or $6$, and it is $24$, $28$ or $32$.`,
    },
    "p-duke": {
      kind: "practice",
      slug: "2008-duke-math-meet-individual-8",
      answer: "24",
      solution: String.raw`The sum is $2008\cdot2^{2007}$. It is divisible by $4$. Modulo $25$ we have $2^{10}=1024\equiv-1$, so $2^{20}\equiv1$ and $2^{2007}\equiv2^7=128\equiv3$. With $2008\equiv8$ the sum is $24$ modulo $25$. Since $24$ is divisible by $4$, the last two digits are $24$.`,
    },
    "p-ksq": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^8k^2\binom8k$.`,
      answer: "4608",
      solution: String.raw`$\sum k\binom8kx^k=8x(1+x)^7$. Take the derivative: $8(1+x)^7+56x(1+x)^6$. At $x=1$ this is $8\cdot128+56\cdot64=1024+3584=4608$.`,
    },
    "p-chmmc22": {
      kind: "practice",
      slug: "2022-chmmc-individual-8",
      answer: "5120/1023",
      solution: String.raw`Let $K$ be the number of slips of the other nine students. It is $k$ with the probability $\tfrac1{512}\binom9k$, and then Bob's slip is drawn with the probability $\tfrac1{k+1}$. So Bob is drawn with the probability
$$\frac1{512}\sum_{k=0}^9\frac1{k+1}\binom9k=\frac1{512}\cdot\frac{2^{10}-1}{10}=\frac{1023}{5120}.$$
Now add (number of slips) times (probability that there are $k$ others and Bob is drawn). The factors $k+1$ and $\tfrac1{k+1}$ cancel, and the sum is $1$. So the expected number, given that Bob is drawn, is $\tfrac{5120}{1023}$.`,
    },
    "p-gf": {
      kind: "practice",
      problem: String.raw`A random number $N$ has the generating function $G(x)=\left(\dfrac{2+x}3\right)^{12}$. Find its expected value.`,
      answer: "4",
      solution: String.raw`$G'(x)=12\left(\tfrac{2+x}3\right)^{11}\cdot\tfrac13$, and $G'(1)=4$. This is the number of successes in $12$ tries with the probability $\tfrac13$.`,
    },
    "p-pairs": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^{10}k(10-k)\binom{10}k$.`,
      answer: "23040",
      solution: String.raw`The second derivative of $(1+x)^{10}$ at $1$ gives $\sum k(k-1)\binom{10}k=90\cdot2^8=23{,}040$. And $k(10-k)=9k-k(k-1)$, where $\sum k\binom{10}k=5120$. So the sum is $46{,}080-23{,}040=23{,}040$.

You can also see it by counting. The product $k(10-k)\binom{10}k$ counts the ways to choose a group, a leader inside it and a speaker outside it: $10\cdot9\cdot2^8$.`,
    },
    "ex-k2": {
      kind: "example",
      title: String.raw`Squares over factorials`,
      problem: String.raw`Find $\displaystyle\sum_{k=0}^\infty\frac{k^2}{k!}$.`,
      solution: String.raw`Write $k^2=k(k-1)+k$. Then
$$\begin{aligned}&\sum_{k=2}^\infty\frac{k(k-1)}{k!}+\sum_{k=1}^\infty\frac k{k!}\\&\qquad=\sum_{k=2}^\infty\frac1{(k-2)!}+\sum_{k=1}^\infty\frac1{(k-1)!}=e+e.\end{aligned}$$
So the sum is $2e$.`,
    },
    "ex-cmimc17": {
      kind: "example",
      slug: "2017-cmimc-algebra-4",
      title: String.raw`Two terms at a time`,
      solution: String.raw`The terms with $j=2k$ and $j=2k+1$ have the same denominator $k!$. Together they give $\tfrac{4k+1}{k!}$. The sum starts at $j=3$. So first include $j=2$, whose term is $\tfrac2{1!}=2$, and subtract it at the end:
$$\sum_{k=1}^\infty\frac{4k+1}{k!}-2=4\sum_{k=1}^\infty\frac1{(k-1)!}+\sum_{k=1}^\infty\frac1{k!}-2.$$
The first sum is $e$, and the second is $e-1$, since $k=0$ is missing. The result is $4e+(e-1)-2=5e-3$.`,
    },
    "c-shift": {
      kind: "checkpoint",
      q: String.raw`What is $\displaystyle\sum_{k=1}^\infty\frac1{(k+1)!}$?`,
      choices: [String.raw`$e$`, String.raw`$e-1$`, String.raw`$e-2$`, String.raw`$\tfrac e2$`],
      answer: "C",
      solution: String.raw`The sum is $\tfrac1{2!}+\tfrac1{3!}+\cdots$. The full series also has $\tfrac1{0!}+\tfrac1{1!}=2$. So it is $e-2\approx0.718$. Write out the first two terms before you name the sum.`,
    },
    "ex-until": {
      kind: "example",
      title: String.raw`Adding random numbers until the sum is more than 1`,
      problem: String.raw`Choose random numbers between $0$ and $1$, one after the other, and add them until the sum is more than $1$. What is the expected number of numbers that you need?`,
      solution: String.raw`Let $N$ be this number. First, the probability that the sum of $n$ random numbers is at most $t$, for $0\le t\le1$, is $\tfrac{t^n}{n!}$. For $n=1$ this is clear. Go from $n-1$ to $n$: fix the last number $u\le t$. The others must have a sum of at most $t-u$, so the probability is
$$\int_0^t\frac{(t-u)^{n-1}}{(n-1)!}\,\mathrm{d}u=\frac{t^n}{n!}.$$

So more than $n$ numbers are needed with the probability $P(N>n)=\tfrac1{n!}$. The expected value of $N$ is $P(N>0)+P(N>1)+P(N>2)+\cdots$, because a value $N=m$ is counted in exactly $m$ of these probabilities. So it is
$$1+1+\frac1{2!}+\frac1{3!}+\cdots=e.$$`,
    },
    "p-e3": {
      kind: "practice",
      problem: String.raw`The sum $\displaystyle\sum_{k=0}^\infty\frac{3^k}{k!}$ is equal to $e^m$. Find $m$.`,
      answer: "3",
      solution: String.raw`This is the series at $x=3$.`,
    },
    "p-odde": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^\infty\frac{2k+1}{k!}$.`,
      answer: "3e",
      solution: String.raw`$2\sum\tfrac k{k!}+\sum\tfrac1{k!}=2e+e=3e$.`,
    },
    "p-tele": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=1}^\infty\frac k{(k+1)!}$.`,
      answer: "1",
      solution: String.raw`Write $k=(k+1)-1$. Then the term is $\tfrac1{k!}-\tfrac1{(k+1)!}$. The sum is $(e-1)-(e-2)=1$.`,
    },
    "p-even": {
      kind: "practice",
      problem: String.raw`The sum $1+\dfrac1{2!}+\dfrac1{4!}+\dfrac1{6!}+\cdots$ is equal to $\dfrac{e^2+a}{be}$ with whole numbers $a$ and $b$. Find $a+b$.`,
      answer: "3",
      solution: String.raw`The series at $x=1$ and at $x=-1$ differ only in the signs of the odd terms. So half of their sum has only the even terms: $\tfrac12\left(e+\tfrac1e\right)=\tfrac{e^2+1}{2e}$. So $a=1$ and $b=2$.`,
    },
    "p-integral": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^\infty\frac1{k!\,(k+2)}$.`,
      answer: "1",
      hints: [String.raw`What does the integral from $0$ to $1$ do to $x^{k+1}$?`],
      solution: String.raw`Since $\tfrac1{k+2}=\int_0^1x^{k+1}\,\mathrm{d}x$, the sum is $\int_0^1x\,e^x\,\mathrm{d}x$. An antiderivative is $(x-1)e^x$, because its derivative is $e^x+(x-1)e^x=xe^x$. So the value is $0-(-1)=1$.

Without an integral: $\tfrac1{k!(k+2)}=\tfrac{k+1}{(k+2)!}=\tfrac1{(k+1)!}-\tfrac1{(k+2)!}$, and the sum telescopes to $1$.`,
    },
    "ex-ln2": {
      kind: "example",
      title: String.raw`A faster sum for ln 2`,
      problem: String.raw`Find $\displaystyle\sum_{k=1}^\infty\frac1{k\cdot2^k}$.`,
      solution: String.raw`This is $-\ln(1-x)$ at $x=\tfrac12$. So it is $-\ln\tfrac12=\ln2$.

The sum $1-\tfrac12+\tfrac13-\cdots$ has the same value. But after ten terms it is still off by about $0.05$, and the new sum by less than $0.0001$.`,
    },
    "c-which": {
      kind: "checkpoint",
      q: String.raw`Which series do you need for $\displaystyle1-\frac1{3\cdot3}+\frac1{5\cdot3^2}-\frac1{7\cdot3^3}+\cdots$?`,
      choices: [String.raw`$\ln(1+x)$ at $x=\tfrac13$`, String.raw`$\arctan x$ at $x=\tfrac13$`, String.raw`$\arctan x$ at $x=\tfrac1{\sqrt3}$, multiplied by $\sqrt3$`, String.raw`$e^x$ at $x=-\tfrac13$`],
      answer: "C",
      solution: String.raw`The odd denominators $1,3,5,7$ with changing signs belong to $\arctan$. In $\arctan x$ the powers are $x,x^3,x^5$, so each step brings a factor $x^2$. Here it is $\tfrac13$, so $x=\tfrac1{\sqrt3}$. Then $\arctan x=x\left(1-\tfrac{x^2}3+\cdots\right)$, and the sum is $\sqrt3\cdot\tfrac\pi6$.`,
    },
    "ex-hmmt08": {
      kind: "example",
      slug: "2008-hmmt-february-algebra-10",
      title: String.raw`Recognize the series`,
      solution: String.raw`This is the series at $x=\tfrac15$, and $\tfrac15\lt\tfrac14$. So the sum is
$$\frac1{\sqrt{1-\frac45}}=\sqrt5.$$`,
    },
    "p-bmt16": {
      kind: "practice",
      slug: "2016-bmt-analysis-10",
      answer: "sqrt(2/3)",
      solution: String.raw`Here $x=-\tfrac18$, and $1-4x=\tfrac32$. The sum is $\sqrt{\tfrac23}$.`,
    },
    "p-bmt17a": {
      kind: "practice",
      slug: "2017-bmt-analysis-7",
      answer: "(2-pi)/4",
      solution: String.raw`Split the fraction: $\tfrac1{(2k-1)(2k+1)}=\tfrac12\left(\tfrac1{2k-1}-\tfrac1{2k+1}\right)$. By the series for $\tfrac\pi4$,
$$\sum_{k=1}^\infty\frac{(-1)^k}{2k-1}=-\frac\pi4,\qquad\sum_{k=1}^\infty\frac{(-1)^k}{2k+1}=\frac\pi4-1.$$
So the sum is $\tfrac12\left(-\tfrac\pi4-\tfrac\pi4+1\right)=\tfrac{2-\pi}4$.`,
    },
    "p-ln43": {
      kind: "practice",
      problem: String.raw`The sum $\displaystyle\sum_{k=1}^\infty\frac1{k\cdot4^k}$ is equal to $\ln m$. Find $m$.`,
      answer: "4/3",
      solution: String.raw`It is $-\ln\left(1-\tfrac14\right)=\ln\tfrac43$.`,
    },
    "p-pair": {
      kind: "practice",
      problem: String.raw`The sum $\displaystyle\frac1{1\cdot2}+\frac1{3\cdot4}+\frac1{5\cdot6}+\cdots$ is equal to $\ln m$. Find $m$.`,
      answer: "2",
      solution: String.raw`$\tfrac1{(2k-1)2k}=\tfrac1{2k-1}-\tfrac1{2k}$. So the sum is $1-\tfrac12+\tfrac13-\tfrac14+\cdots=\ln2$.`,
    },
    "p-col22": {
      kind: "practice",
      slug: "2022-columbus-state-tournament-25",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      hints: [String.raw`For a fixed bound $t$, what is the probability that $\tfrac xy\lt t$?`],
      solution: String.raw`The pairs with $\tfrac xy\lt t$ lie on one side of a line through the corner of the unit square. So this probability is $\tfrac t2$ for $t\le1$ and $1-\tfrac1{2t}$ for $t\ge1$.

The closest integer is $1$ for $\tfrac12\lt\tfrac xy\lt\tfrac32$. This has the probability $\left(1-\tfrac13\right)-\tfrac14=\tfrac5{12}$. It is $3$ for $\tfrac52\lt\tfrac xy\lt\tfrac72$, with the probability $\tfrac15-\tfrac17$, then $5$ with $\tfrac19-\tfrac1{11}$, and so on. The sum is
$$\begin{aligned}&\frac5{12}+\left(\frac15-\frac17+\frac19-\cdots\right)\\&\qquad=\frac5{12}+\left(\frac\pi4-1+\frac13\right)=\frac{\pi-1}4.\end{aligned}$$
So $m=-1$, $n=4$ and $n-m=5$, choice (A).`,
    },
    "r-geo5": {
      kind: "practice",
      problem: String.raw`Find $\dfrac15+\dfrac2{25}+\dfrac3{125}+\cdots$.`,
      answer: "5/16",
      solution: String.raw`$\tfrac x{(1-x)^2}$ at $x=\tfrac15$ is $\tfrac15\cdot\tfrac{25}{16}=\tfrac5{16}$.`,
    },
    "r-bin10": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^{10}k\binom{10}k$.`,
      answer: "5120",
      solution: String.raw`$10\cdot2^9=5120$.`,
    },
    "r-e2": {
      kind: "practice",
      problem: String.raw`The sum $1+2+\dfrac{2^2}{2!}+\dfrac{2^3}{3!}+\cdots$ is equal to $e^m$. Find $m$.`,
      answer: "2",
      solution: String.raw`This is the series of $e^x$ at $x=2$.`,
    },
    "r-ln32": {
      kind: "practice",
      problem: String.raw`The sum $\displaystyle\sum_{k=1}^\infty\frac1{k\cdot3^k}$ is equal to $\ln m$. Find $m$.`,
      answer: "3/2",
      solution: String.raw`$-\ln\left(1-\tfrac13\right)=\ln\tfrac32$.`,
    },
    "r-two": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^\infty\frac{(k+1)(k+2)}{2^k}$.`,
      answer: "16",
      solution: String.raw`The second derivative of $\tfrac1{1-x}$ is $\tfrac2{(1-x)^3}=\sum(k+1)(k+2)x^k$. At $x=\tfrac12$ it is $16$.`,
    },
    "r-fin": {
      kind: "practice",
      problem: String.raw`Find the value of $1+2\cdot2+3\cdot2^2+\cdots+10\cdot2^9$.`,
      answer: "9217",
      solution: String.raw`With $x=2$ and $n=10$: $1-11\cdot2^{10}+10\cdot2^{11}=1+9\cdot1024=9217$.`,
    },
    "r-div": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^6\frac1{k+1}\binom6k$.`,
      answer: "127/7",
      solution: String.raw`$\tfrac{2^7-1}7=\tfrac{127}7$.`,
    },
    "r-alt": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^8(-2)^kk\binom8k$.`,
      answer: "16",
      solution: String.raw`$\sum k\binom8kx^k=8x(1+x)^7$. At $x=-2$ this is $-16\cdot(-1)=16$.`,
    },
    "r-fact": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=1}^\infty\frac{k+2}{k!}$.`,
      answer: "3e-2",
      solution: String.raw`$\sum\tfrac k{k!}=e$ and $2\sum_{k\ge1}\tfrac1{k!}=2(e-1)$. Together $3e-2$.`,
    },
    "r-arctan": {
      kind: "practice",
      problem: String.raw`The sum $1-\dfrac1{3\cdot3}+\dfrac1{5\cdot3^2}-\dfrac1{7\cdot3^3}+\cdots$ is equal to $k\pi$. Find $k$.`,
      answer: "sqrt(3)/6",
      solution: String.raw`It is $\sqrt3\arctan\tfrac1{\sqrt3}=\sqrt3\cdot\tfrac\pi6$.`,
    },
    "r-dice": {
      kind: "practice",
      problem: String.raw`Two dice have the polynomials $A(x)$ and $B(x)$, where the coefficient of $x^v$ is the number of faces that show $v$. They satisfy $A(x)=x(1+x)(1+x^2+x^4)$ and $A(x)B(x)=(x+x^2+x^3+x^4+x^5+x^6)^2$. Find the sum of the numbers on the faces of $A$.`,
      answer: "21",
      solution: String.raw`$A'(1)=A(1)\left(1+\tfrac12+\tfrac{2+4}3\right)=6\cdot\tfrac72=21$. This is an ordinary die: $(1+x)(1+x^2+x^4)=1+x+\cdots+x^5$.`,
    },
    "r-proof": {
      kind: "practice",
      problem: String.raw`Prove that $\displaystyle\sum_{k=0}^nk(k-1)\binom nk=n(n-1)2^{n-2}$ for every whole number $n\ge2$.`,
      proof: true,
      solution: String.raw`Take the derivative of $(1+x)^n=\sum\binom nkx^k$ twice:
$$n(n-1)(1+x)^{n-2}=\sum_{k=0}^nk(k-1)\binom nkx^{k-2}.$$
Put $x=1$.`,
    },
    "ch-k3": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{k=0}^\infty\frac{k^3}{k!}$.`,
      answer: "5e",
      solution: String.raw`Write $k^3=k(k-1)(k-2)+3k(k-1)+k$. You can check this by multiplying out: $k^3-3k^2+2k+3k^2-3k+k$. Each of the three sums $\sum\tfrac{k(k-1)(k-2)}{k!}$, $\sum\tfrac{k(k-1)}{k!}$ and $\sum\tfrac k{k!}$ is $e$. So the total is $e+3e+e=5e$.`,
    },
    "ch-partial": {
      kind: "practice",
      problem: String.raw`The sum $\displaystyle\sum_{k=1}^\infty\frac1{k(k+1)2^k}$ is equal to $1-\ln m$. Find $m$.`,
      answer: "2",
      solution: String.raw`Split: $\tfrac1{k(k+1)}=\tfrac1k-\tfrac1{k+1}$. The first part is $\sum\tfrac1{k2^k}=\ln2$. For the second, shift the index:
$$\sum_{k=1}^\infty\frac1{(k+1)2^k}=2\sum_{j=2}^\infty\frac1{j2^j}=2\left(\ln2-\tfrac12\right).$$
The difference is $\ln2-2\ln2+1=1-\ln2$.`,
    },
    "ch-bmt18": {
      kind: "practice",
      slug: "2018-bmt-algebra-7",
      answer: "e^3-e",
      hints: [String.raw`Find a short formula for $h_n$ first. Which operation produces the factor $\tfrac1{k+1}$?`],
      solution: String.raw`Integrate the binomial theorem from $0$ to $2$. The term $\binom nkx^k$ gives $\binom nk\tfrac{2^{k+1}}{k+1}$. So
$$h_n=\int_0^2(1+x)^n\,\mathrm{d}x=\frac{3^{n+1}-1}{n+1}.$$
Therefore $\tfrac{h_n}{n!}=\tfrac{3^{n+1}-1}{(n+1)!}$. Add over all $n\ge0$. In the series for $e^3$ and for $e$ only the first term is missing:
$$(e^3-1)-(e-1)=e^3-e.$$

There is an even shorter way. Add first under the integral: $\sum\tfrac{(1+x)^n}{n!}=e^{1+x}$, and $\int_0^2e^{1+x}\,\mathrm{d}x=e^3-e$.`,
    },
    "ch-irr": {
      kind: "practice",
      problem: String.raw`Prove that $e$ is not a rational number.`,
      proof: true,
      hints: [String.raw`Suppose $e=\tfrac pq$, and multiply the series by $q!$. Which part is a whole number?`],
      solution: String.raw`Suppose $e=\tfrac pq$ with positive whole numbers $p$ and $q$. Then $q!\,e$ is a whole number. Multiply the series by $q!$:
$$q!\,e=\sum_{k=0}^q\frac{q!}{k!}+\sum_{k=q+1}^\infty\frac{q!}{k!}.$$
The first sum is a whole number, because $k!$ divides $q!$ for $k\le q$. So the second sum $R$ must be a whole number, too. But
$$\begin{aligned}R&=\frac1{q+1}+\frac1{(q+1)(q+2)}+\cdots\\&\lt\frac1{q+1}+\frac1{(q+1)^2}+\cdots=\frac1q\le1,\end{aligned}$$
and $R>0$. There is no whole number strictly between $0$ and $1$. So $e$ is not rational.`,
    },
    "ch-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-combinatorics-8",
      answer: "50",
      hints: [String.raw`Put the paths into $(t+t^{-1})^{2025}$. Which operation multiplies a term by the square of its exponent?`],
      solution: String.raw`__A generating function.__ Count a counterclockwise step as $+1$ and a clockwise step as $-1$. Let $n=2025$. In $G(t)=(t+t^{-1})^n$ the coefficient of $t^s$ is the number of paths with the total $s$. A path ends at $A$ exactly when $3$ divides $s$, and its windiness is $\tfrac s3$. So we need
$$\frac19\sum_{3\mid s}s^2\cdot(\text{coefficient of }t^s).$$

__The factor $s^2$.__ Taking the derivative and multiplying by $t$ turns $t^s$ into $s\,t^s$. Do it twice, and call the result $H(t)$. Let $u=t+t^{-1}$ and $v=t-t^{-1}$. The step turns $u$ into $v$ and $v$ into $u$. So $u^n$ becomes $nu^{n-1}v$, and then
$$H=n(n-1)u^{n-2}v^2+nu^n.$$

__Only multiples of 3.__ Let $\omega$ be a cube root of unity, $\omega\ne1$. The average of $H(1)$, $H(\omega)$ and $H(\omega^2)$ keeps exactly the coefficients with $3\mid s$. At $t=1$ we have $u=2$ and $v=0$, so $H=n2^n$. At $\omega$ and $\omega^2$ we have $u=-1$ and $v^2=-3$. Since $n$ is odd, $H=3n(n-1)-n$. So the sum is
$$\begin{aligned}&\frac19\cdot\frac{n2^n+6n(n-1)-2n}3\\&\qquad=\frac n{27}\bigl(2^n+6n-8\bigr)=75\bigl(2^{2025}+12{,}142\bigr).\end{aligned}$$

__Modulo 1000.__ $2^{2025}$ is divisible by $8$. Modulo $125$ we have $2^{100}\equiv1$, so $2^{2025}\equiv2^{25}=33{,}554{,}432\equiv57$. So $2^{2025}\equiv432$ modulo $1000$. Then $75\cdot(432+12{,}142)=75\cdot12{,}574=943{,}050$, and the remainder is $50$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-geo5", "r-bin10", "r-e2", "r-ln32", "r-two", "r-fin", "r-div", "r-alt", "r-fact", "r-arctan", "r-dice", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-k3", "ch-partial", "ch-bmt18", "ch-irr", "ch-pumac23"] },
  marks: { hard: ["p-col19", "p-integral", "p-col22", "ch-bmt18", "ch-irr"], veryHard: ["ch-pumac23"] },
};
