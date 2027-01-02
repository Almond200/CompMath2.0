// Calculus, Chapter K1.3: Sums over the Roots (calculus/K1.3). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.3.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_03.py; figures by figures/k1_03.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.3"] = {
  title: "Sums over the Roots",
  opening: { body: String.raw`The equation $x^3-x+1=0$ has three roots $a$, $b$ and $c$, and none of them is a nice number. Find
$$\frac1{2-a}+\frac1{2-b}+\frac1{2-c}.$$

You know at least two ways. You can add the fractions and use Vieta's formulas on top and bottom. Or you can find the polynomial whose roots are the three fractions. Both work, and both take a while. Here is a third way.

Write $P(x)=(x-a)(x-b)(x-c)$ and take the derivative by the product rule, one factor at a time:
$$\begin{aligned}P'(x)&=(x-b)(x-c)+(x-a)(x-c)\\&\quad+(x-a)(x-b).\end{aligned}$$
Now divide by $P(x)$. In each term two factors cancel:
$$\frac{P'(x)}{P(x)}=\frac1{x-a}+\frac1{x-b}+\frac1{x-c}.$$
Put $x=2$. Since $P(2)=7$ and $P'(2)=3\cdot4-1=11$, the sum is $\tfrac{11}7$.

{{item:c-open}}

Two values of a polynomial replaced a page of algebra. Section K1.3.1 makes this a rule and also uses it backwards, to say where the roots of $P'$ are. Section K1.3.2 handles denominators such as $1-r^2$ and $r^2+1$. Section K1.3.3 finds sums of squares such as $\tfrac1{(r-2)^2}$. Section K1.3.4 looks at $P'$ at the roots themselves, where it is a product of differences. This gives partial fractions and the discriminant.

### What you need

- The derivative rules, above all the product rule for several factors (K1.1.2).
- Vieta's formulas for any degree (A2.13.1).
- Partial fractions with two linear factors (A2.14.3).
- Complex numbers, conjugates and roots of unity (A2.20.4).` },
  sections: {
    "K1.3.1": { body: String.raw`The calculation in the opening works for every polynomial. If $P(x)=c(x-r_1)(x-r_2)\cdots(x-r_n)$, the product rule gives $n$ terms, and each lacks one factor.

:::theorem thm-log | The sum over the roots | logarithmic derivative; $P'/P$
Let $P$ have the roots $r_1,\dots,r_n$, real or complex, each listed as often as it appears. For every $x$ that is not a root,
$$\frac{P'(x)}{P(x)}=\frac1{x-r_1}+\frac1{x-r_2}+\cdots+\frac1{x-r_n}.$$
:::

The constant $c$ cancels, so the polynomial need not be monic. And nothing has to be known about the roots. This formula is called the __logarithmic derivative__ of $P$; Section K1.5.6 explains the name.

{{item:ex-hmmt09a}}

{{item:c-sign}}

### When P′ is zero

Where $P'(x)=0$, the sum of all $\tfrac1{x-r}$ is $0$. This can find a missing root.

{{item:ex-hmmt09c}}

Read it as a balance. At $7$ the roots to the left pull with positive terms, and the root to the right must balance them. So it has to lie to the right of $7$, and fairly close. This picture leads to a general fact.

:::theorem thm-gl | Gauss–Lucas theorem | Gauss–Lucas; roots of the derivative
Every root of $P'$ lies in the smallest convex polygon that contains all the roots of $P$ in the complex plane. In particular, if all roots of $P$ are real, then all roots of $P'$ are real and lie between the smallest and the largest root of $P$.
:::

__Proof.__ Let $P'(z)=0$. If $z$ is a root of $P$, there is nothing to show. Otherwise the sum of all $\tfrac1{z-r}$ is $0$. Multiply top and bottom of each fraction by the conjugate $\overline{z-r}$:
$$\sum\frac{\overline z-\overline r}{|z-r|^2}=0.$$
Write $w_r=\tfrac1{|z-r|^2}$, which is a positive real number. Taking conjugates, we get $\sum w_r(z-r)=0$, so
$$z=\frac{\sum w_rr}{\sum w_r}.$$
So $z$ is a weighted average of the roots with positive weights, and such an average lies inside their polygon. $\square$

{{fig:hull}}

{{ref:fig:hull}} shows a cubic with the roots $0$, $6$ and $2+4i$. The two roots of $P'$ are inside the triangle. Their midpoint is the centroid of the triangle. Can you see why from Vieta's formulas? For $x^3-sx^2+\cdots$ the derivative is $3x^2-2sx+\cdots$, so its roots have the average $\tfrac s3$, the same as the three roots of $P$.

{{item:ex-balance}}

### Practice

{{item:p-first}}

{{item:p-sum1}}

{{item:p-smt18}}

{{item:p-num}}

{{item:p-hmmt07}}

{{item:p-mmaths}}` },
    "K1.3.2": { body: String.raw`The formula needs a denominator of the form $x-r$. What do you do with others? There are three steps, and the first is easy to forget.

- __Use the equation.__ A high power of $r$ can be replaced by a lower one.
- __Split the denominator__ into linear factors, with partial fractions.
- __Use {{ref:thm-log}}__ once for each factor.

{{item:ex-bmt22}}

The denominator $r^2+1$ has no real factors. But it does factor as $(r-i)(r+i)$, and $x=i$ is as good a number as any other. If $P$ has real coefficients, you need only one of the two sums, because the other is its conjugate.

:::theorem thm-rsq | The denominator r² + k² | sum of $\tfrac1{r^2+1}$ over the roots
Let $P$ have real coefficients and the roots $r_1,\dots,r_n$, and let $k$ be a positive real number with $P(ki)\ne0$. Let
$$S=\sum\frac1{r_j-ki}=-\frac{P'(ki)}{P(ki)}.$$
Then
$$\sum\frac1{r_j^2+k^2}=\frac{\operatorname{Im}S}k,\qquad\sum\frac{r_j}{r_j^2+k^2}=\operatorname{Re}S.$$
:::

__Proof.__ We have
$$\begin{aligned}\frac1{r-ki}-\frac1{r+ki}&=\frac{2ki}{r^2+k^2},\\\frac1{r-ki}+\frac1{r+ki}&=\frac{2r}{r^2+k^2}.\end{aligned}$$
Add over all roots. The roots that are not real come in conjugate pairs, so the sum of $\tfrac1{r+ki}$ is the conjugate $\overline S$. So the two sums are $S-\overline S=2i\operatorname{Im}S$ and $S+\overline S=2\operatorname{Re}S$. $\square$

{{item:ex-cmimc16}}

{{item:c-plan}}

### Sums around a circle

The roots of $x^n=1$ stand evenly on a circle, and sums over them often hide behind cosines. A fraction whose denominator looks like $|t-z|^2$ is the sign to look for.

{{item:ex-cmimc18}}

### Practice

{{item:p-r24}}

{{item:p-chmmc18}}

{{item:p-bmt21}}

{{item:p-bmt19}}

{{item:p-cmimc19}}` },
    "K1.3.3": { body: String.raw`For $\dfrac1{(x-r)^2}$ we need one more idea. The derivative of $\dfrac1{x-r}$ is $-\dfrac1{(x-r)^2}$. So take the derivative of both sides of {{ref:thm-log}}. On the left the quotient rule gives
$$\left(\frac{P'}P\right)'=\frac{P''P-(P')^2}{P^2}.$$

:::theorem thm-sq | Squares and pairs | sum of $\tfrac1{(x-r)^2}$; $P''/P$
For every $x$ that is not a root of $P$,
$$\begin{aligned}\sum_k\frac1{(x-r_k)^2}&=\left(\frac{P'(x)}{P(x)}\right)^2-\frac{P''(x)}{P(x)},\\\sum_{j<k}\frac1{(x-r_j)(x-r_k)}&=\frac{P''(x)}{2P(x)}.\end{aligned}$$
:::

__Proof.__ The first line is the calculation above with the sign changed. For the second, square the sum of the fractions. The square is the sum of the squares plus twice the sum over pairs. So twice the sum over pairs is $\left(\tfrac{P'}P\right)^2$ minus the first line, which is $\tfrac{P''}P$. $\square$

The second line also comes straight from the product rule. Taking the derivative of a product twice removes two factors, in either order.

{{item:ex-pumac10}}

{{item:ex-noreal}}

The same argument works at every $x$. If $P$ has only real roots, then $P'(x)^2>P(x)P''(x)$ whenever $P(x)\ne0$.

{{item:c-neg}}

### Practice

{{item:p-smt11}}

{{item:p-negsq}}

{{item:p-pairs}}

{{item:p-real4}}` },
    "K1.3.4": { body: String.raw`At a root $r$ the formula $\tfrac{P'}P$ breaks down, because $P(r)=0$. But $P'(r)$ has a simple meaning of its own there. In the product rule every term that still contains $x-r$ vanishes, and one term is left, as in Section K1.1.2.

:::theorem thm-proddiff | The derivative at a root | $P'(r)$ as a product of differences
Let $P$ be monic with the different roots $r_1,\dots,r_n$. Then
$$P'(r_1)=(r_1-r_2)(r_1-r_3)\cdots(r_1-r_n),$$
and the same holds for each of the other roots.
:::

So whenever you see products such as $(a-b)(a-c)$, think of a polynomial with the roots $a,b,c$ and of its derivative at $a$.

### Partial fractions

To write $\dfrac1{P(x)}$ as a sum of $\dfrac{A_k}{x-r_k}$, multiply by $x-r_1$ and let $x$ approach $r_1$. On the right only $A_1$ remains. On the left $\dfrac{x-r_1}{P(x)}$ approaches $\dfrac1{P'(r_1)}$, because $\dfrac{P(x)}{x-r_1}$ is the slope of a chord. So $A_1=\dfrac1{P'(r_1)}$.

:::theorem thm-pf | Partial fractions and the derivative | partial fractions with $P'(r)$; sums of $r^m/P'(r)$
Let $P$ be monic with the different roots $r_1,\dots,r_n$. Then
$$\frac1{P(x)}=\sum_k\frac1{P'(r_k)}\cdot\frac1{x-r_k}.$$
Moreover
$$\sum_k\frac{r_k^m}{P'(r_k)}=\begin{cases}0&\text{for }0\le m\le n-2,\\1&\text{for }m=n-1,\end{cases}$$
and for $m=n$ the sum is $r_1+\cdots+r_n$.
:::

__Proof.__ The first formula is the calculation above, and it is a true partial fraction because the degree of the top is less than that of the bottom. For the second, let $x$ be larger than the absolute value of every root and expand each fraction as a geometric series:
$$\frac1{x-r}=\frac1x+\frac r{x^2}+\frac{r^2}{x^3}+\cdots$$
So the coefficient of $\tfrac1{x^{m+1}}$ on the right is $\sum_k\tfrac{r_k^m}{P'(r_k)}$. On the left, with $s=r_1+\cdots+r_n$,
$$\frac1{P(x)}=\frac1{x^n\left(1-\frac sx+\cdots\right)}=\frac1{x^n}+\frac s{x^{n+1}}+\cdots$$
Compare the coefficients. $\square$

{{item:ex-amc19}}

{{item:ex-smt13}}

### The discriminant

Multiply $P'(r)$ over all roots. Each difference $r_j-r_k$ then appears twice, once with each sign. So the product is, up to sign, the product of all squared differences.

:::definition def-disc | Discriminant | discriminant of a polynomial
For a monic polynomial $P$ with the roots $r_1,\dots,r_n$, the __discriminant__ is
$$\Delta=\prod_{j<k}(r_j-r_k)^2=(-1)^{\frac{n(n-1)}2}P'(r_1)P'(r_2)\cdots P'(r_n).$$
It is $0$ exactly when $P$ has a repeated root.
:::

There are $\tfrac{n(n-1)}2$ pairs, and each gives one minus sign. That is where the sign comes from.

{{item:ex-disc3}}

This is a formula worth knowing. Chapter K1.2 had the case $\Delta=0$ among its Review Problems.

{{item:c-sgn}}

### Practice

{{item:p-h1}}

{{item:p-disc1}}

{{item:p-bmt25}}

{{item:p-prod}}

{{item:p-quintic}}` },
  },
  close: { body: String.raw`### What this chapter established

Away from the roots, $\tfrac{P'}P$ is the sum of $\tfrac1{x-r}$ ({{ref:thm-log}}), and one more derivative gives the sum of the squares and the sum over pairs ({{ref:thm-sq}}). With partial fractions, complex ones included, this covers every rational expression in one root ({{ref:thm-rsq}}). The same formula places the roots of $P'$ among the roots of $P$ ({{ref:thm-gl}}). At a root, $P'(r)$ is the product of the differences from the other roots ({{ref:thm-proddiff}}). That gives partial fractions ({{ref:thm-pf}}) and the discriminant ({{ref:def-disc}}).

### Signals to look for

- A sum over the roots with the root in a denominator: $\tfrac{P'}P$ at a suitable point. Check whether the root comes first or second.
- A high power of the root: use the equation before anything else.
- $r^2-k^2$ or $r^2+k^2$ below: two points, $\pm k$ or $\pm ki$.
- A sum with $\cos\tfrac{2\pi k}n$ below: look for $|t-z|^2$ with $z^n=1$.
- $P'(k)=0$ with all roots but one known: the sum of $\tfrac1{k-r}$ is $0$.
- Products such as $(a-b)(a-c)$: $P'(a)$.
- All roots real: sums of squares are positive.

If the sum has only powers of the roots and no denominators, Newton's sums are the better tool (Section A3.3.1). If only the sum of the reciprocals is wanted, Vieta's formulas give it at once.

### Where this goes next

Chapter K1.4 asks how many real roots there are, and uses the heights $P(c)$ at the roots $c$ of $P'$. Section K1.5.6 takes the derivative of a logarithm and explains why $\tfrac{P'}P$ turns products into sums.

### Reference cards

- [[logarithmic-derivative]] $\tfrac{P'}P$ as a sum over the roots, also for squares.
- [[gauss-lucas]] Where the roots of $P'$ lie.
- [[partial-fractions]] Splitting a fraction, with $P'(r)$ for the coefficients.
- [[resultant-discriminant]] Products over the roots and the discriminant.
- [[vietas-general]] Sums and products of the roots themselves.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`For the same polynomial, find $\dfrac1{1-a}+\dfrac1{1-b}+\dfrac1{1-c}$.`,
      answer: "2",
      solution: String.raw`$P(1)=1$ and $P'(1)=3-1=2$, so the sum is $2$.`,
    },
    "ex-hmmt09a": {
      kind: "example",
      slug: "2009-hmmt-february-algebra-5",
      title: String.raw`Watch the sign`,
      solution: String.raw`The theorem has $x$ first and the root second. So write
$$\frac1{a+1}=-\frac1{-1-a}.$$
Take $x=-1$. With $P(x)=x^3-x+1$ we get $P(-1)=1$ and $P'(-1)=2$. So the sum of $\tfrac1{-1-r}$ is $2$, and the answer is $-2$.`,
    },
    "c-sign": {
      kind: "checkpoint",
      q: String.raw`$P$ has the roots $r_1,\dots,r_5$, and $P(4)=3$, $P'(4)=12$. What is the sum of the five fractions $\dfrac1{r_k-4}$?`,
      choices: [String.raw`$4$`, String.raw`$-4$`, String.raw`$\tfrac14$`, String.raw`$4-5=-1$`],
      answer: "B",
      solution: String.raw`$\dfrac{P'(4)}{P(4)}=4$ is the sum of $\dfrac1{4-r_k}$. Each of the fractions asked for has the opposite sign, so their sum is $-4$.

Forgetting this sign is the most common slip with the formula.`,
    },
    "ex-hmmt09c": {
      kind: "example",
      slug: "2009-hmmt-february-calculus-4",
      title: String.raw`The fourth root`,
      solution: String.raw`The roots are $1$, $3$, $5$ and an unknown $x$. Since $P'(7)=0$ and $P(7)\ne0$,
$$\frac16+\frac14+\frac12+\frac1{7-x}=0.$$
The first three add up to $\tfrac{11}{12}$. So $7-x=-\tfrac{12}{11}$ and $x=\tfrac{89}{11}$.

If $P(7)$ were $0$, then $7$ would be the fourth root and a repeated one. But a quartic with the roots $1,3,5,7$ has no repeated root, so this cannot happen.`,
    },
    "ex-balance": {
      kind: "example",
      title: String.raw`A weighted balance point`,
      problem: String.raw`Let $P(x)=(x-1)^{30}(x-6)^{20}$. Besides $1$ and $6$, the derivative $P'$ has one more root. Find it.`,
      solution: String.raw`List the roots with their multiplicity: thirty times $1$ and twenty times $6$. At the other root of $P'$,
$$\frac{30}{x-1}+\frac{20}{x-6}=0.$$
So $30(x-6)+20(x-1)=0$, and $x=4$.

The point $4$ divides the distance from $1$ to $6$ in the ratio $3:2$. It is closer to the end with fewer factors.`,
    },
    "p-first": {
      kind: "practice",
      problem: String.raw`$P$ is a polynomial with $P(3)=5$. Its roots are $r_1,\dots,r_4$, and the sum of the four fractions $\dfrac1{3-r_k}$ is $2$. Find $P'(3)$.`,
      answer: "10",
      solution: String.raw`$\dfrac{P'(3)}{P(3)}=2$, so $P'(3)=10$.`,
    },
    "p-sum1": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-4x^2+x+7=0$. Find $\dfrac1{a-1}+\dfrac1{b-1}+\dfrac1{c-1}$.`,
      answer: "4/5",
      solution: String.raw`$P(1)=5$ and $P'(1)=3-8+1=-4$. So the sum of $\tfrac1{1-r}$ is $-\tfrac45$, and the sum asked for is $\tfrac45$.`,
    },
    "p-smt18": {
      kind: "practice",
      slug: "2018-smt-algebra-10",
      answer: "3027",
      solution: String.raw`$P(1)=2018-1345=673$ and $P'(1)=1+2+\cdots+2018=1009\cdot2019$. The sum is $\dfrac{1009\cdot2019}{673}=1009\cdot3=3027$.`,
    },
    "p-num": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-3x+5=0$. Find $\dfrac a{a-2}+\dfrac b{b-2}+\dfrac c{c-2}$.`,
      answer: "3/7",
      solution: String.raw`Divide first: $\dfrac r{r-2}=1+\dfrac2{r-2}$. Here $P(2)=7$ and $P'(2)=9$, so the sum of $\tfrac1{r-2}$ is $-\tfrac97$. The total is $3-\tfrac{18}7=\tfrac37$.`,
    },
    "p-hmmt07": {
      kind: "practice",
      slug: "2007-hmmt-february-calculus-8",
      answer: "2005*2^2006+1",
      solution: String.raw`Let $P(x)=x^{2007}-1$. Its roots are all the powers $\omega^0,\omega^1,\dots,\omega^{2006}$. So
$$\sum_{j=0}^{2006}\frac1{2-\omega^j}=\frac{P'(2)}{P(2)}=\frac{2007\cdot2^{2006}}{2^{2007}-1}.$$
The sum we want leaves out $j=0$, which is $\tfrac1{2-1}=1$. Multiplying by $2^{2007}-1$ gives
$$2007\cdot2^{2006}-2^{2007}+1=2005\cdot2^{2006}+1.$$`,
    },
    "p-mmaths": {
      kind: "practice",
      slug: "2025-mmaths-individual-6",
      answer: "2",
      solution: String.raw`If $|r|<1$ for each root, each geometric series has the sum $\dfrac r{1-r}=\dfrac1{1-r}-1$. With $P(1)=1$ and $P'(1)=6-2+1=5$ the total is $5-3=2$.

Do all roots satisfy $|r|<1$? Since $P(0)=-1$ and $P(1)=1$, there is a real root $a$ between $0$ and $1$, and since $P\left(\tfrac12\right)=-\tfrac12$, even $a>\tfrac12$. The other two have the product $\tfrac1{2a}<1$. If they are a conjugate pair, both have an absolute value less than $1$. They are: two more real roots would give $P'$ two real roots by {{ref:thm-gl}}, but $6x^2-2x+1$ has a negative discriminant.`,
    },
    "ex-bmt22": {
      kind: "example",
      slug: "2022-bmt-algebra-7",
      title: String.raw`Two points instead of one`,
      solution: String.raw`Since $1-r^2=(1-r)(1+r)$,
$$\frac1{1-r^2}=\frac12\left(\frac1{1-r}+\frac1{1+r}\right).$$
The first part needs $x=1$, the second $x=-1$. With $P(x)=x^3-2022x^2+2022x+2022$ we have
$$\begin{aligned}P(1)&=2023,\\P'(1)&=3-4044+2022=-2019,\\P(-1)&=-2023,\\P'(-1)&=3+4044+2022=6069.\end{aligned}$$
The sum of $\tfrac1{1-r}$ is $-\tfrac{2019}{2023}$. The sum of $\tfrac1{1+r}$ is $-\tfrac{P'(-1)}{P(-1)}=3$. So the answer is
$$\frac12\left(3-\frac{2019}{2023}\right)=\frac12\cdot\frac{4050}{2023}=\frac{2025}{2023}.$$`,
    },
    "ex-cmimc16": {
      kind: "example",
      slug: "2016-cmimc-algebra-8",
      title: String.raw`One complex division`,
      solution: String.raw`Let $P(x)=x^{20}-7x^3+1$. Since $i^{20}=1$, $i^{19}=-i$, $i^3=-i$ and $i^2=-1$,
$$\begin{aligned}P(i)&=1+7i+1=2+7i,\\P'(i)&=20i^{19}-21i^2=21-20i.\end{aligned}$$
So
$$S=-\frac{21-20i}{2+7i}=-\frac{(21-20i)(2-7i)}{53}=\frac{98+187i}{53}.$$
The sum of $\tfrac1{r^2+1}$ is the imaginary part, $\tfrac{187}{53}$. So $m+n=240$.`,
    },
    "c-plan": {
      kind: "checkpoint",
      q: String.raw`You want the sum of $\dfrac1{r^2-5r+6}$ over the roots of $P$. Which values do you need?`,
      choices: [String.raw`$P$ and $P'$ at $5$ and $6$`, String.raw`$P$ and $P'$ at $2$ and $3$`, String.raw`$P$ and $P'$ at $0$ only`, String.raw`All roots of $P$`],
      answer: "B",
      solution: String.raw`$r^2-5r+6=(r-2)(r-3)$, and $\dfrac1{(r-2)(r-3)}=\dfrac1{r-3}-\dfrac1{r-2}$. So you need $x=3$ and $x=2$.`,
    },
    "ex-cmimc18": {
      kind: "example",
      slug: "2018-cmimc-algebra-7",
      title: String.raw`A denominator that is a distance squared`,
      solution: String.raw`Let $z_k=\cos\tfrac{\pi k}{1009}+i\sin\tfrac{\pi k}{1009}$. These are the $2018$ roots of $x^{2018}=1$. Where does the denominator come from? Write $c$ for the cosine:
$$|5+z|^2=(5+c)^2+(1-c^2)=26+10c.$$
And the top is the real part of $5+z$. So each term is
$$\frac{\operatorname{Re}(5+\overline z)}{|5+z|^2}=\operatorname{Re}\frac1{5+z}.$$
Let $P(x)=x^{2018}-1$. The sum of $\tfrac1{5+z}$ is $-\tfrac{P'(-5)}{P(-5)}$, where
$$P'(-5)=-2018\cdot5^{2017},\qquad P(-5)=5^{2018}-1.$$
So the sum is $\dfrac{2018\cdot5^{2017}}{5^{2018}-1}$. It is already real.`,
    },
    "p-r24": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3+x-1=0$. Find $\dfrac1{a^2-4}+\dfrac1{b^2-4}+\dfrac1{c^2-4}$.`,
      answer: "-65/99",
      solution: String.raw`$\dfrac1{r^2-4}=\dfrac14\left(\dfrac1{r-2}-\dfrac1{r+2}\right)$. Here $P(2)=9$, $P(-2)=-11$ and $P'(2)=P'(-2)=13$. So the sum of $\tfrac1{r-2}$ is $-\tfrac{13}9$ and the sum of $\tfrac1{r+2}$ is $\tfrac{13}{11}$. The answer is
$$\frac14\left(-\frac{13}9-\frac{13}{11}\right)=-\frac14\cdot\frac{260}{99}=-\frac{65}{99}.$$`,
    },
    "p-chmmc18": {
      kind: "practice",
      slug: "2018-chmmc-individual-12",
      answer: "-67/109",
      solution: String.raw`First use the equation: $r^3=2r-3$, so $r^3-2=2r-5$. Now
$$\frac1{2r-5}=-\frac12\cdot\frac1{\frac52-r}.$$
With $P\left(\tfrac52\right)=\tfrac{125}8-5+3=\tfrac{109}8$ and $P'\left(\tfrac52\right)=\tfrac{75}4-2=\tfrac{67}4$, the sum of $\tfrac1{\frac52-r}$ is $\tfrac{134}{109}$. The answer is $-\tfrac{67}{109}$.`,
    },
    "p-bmt21": {
      kind: "practice",
      slug: "2021-bmt-algebra-7",
      answer: "1010",
      solution: String.raw`The roots are the solutions of $z^{2021}=1$ other than $1$, so $z^{2020}=\tfrac1z$. And $\dfrac1{1-\frac1z}=\dfrac z{z-1}=1-\dfrac1{1-z}$.

Now let $P(x)=x^{2020}+\cdots+x+1$. Then $P(1)=2021$ and $P'(1)=\tfrac{2020\cdot2021}2$, so the sum of $\tfrac1{1-z}$ is $1010$. The answer is $2020-1010=1010$.`,
    },
    "p-bmt19": {
      kind: "practice",
      slug: "2019-bmt-discrete-math-9",
      answer: "14",
      solution: String.raw`The fourteen numbers $ze^{ki\pi/7}$ are the roots of $x^{14}=z^{14}$. Since $z=\cos45^\circ+i\sin45^\circ$, the angle of $z^{14}$ is $630^\circ$, which is $270^\circ$ after one full turn. So $z^{14}=-i$ and $P(x)=x^{14}+i$.

The sum is $\dfrac{P'(1)}{P(1)}=\dfrac{14}{1+i}=7-7i$. So $a=b=7$ and $a+b=14$.`,
    },
    "p-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-algebra-and-number-theory-6",
      answer: "1/8",
      hints: [String.raw`The sum of the three squares is known.`],
      solution: String.raw`$a+b+c=2$ and $ab+bc+ca=3$, so $a^2+b^2+c^2=4-6=-2$. Then $b^2+c^2-a^2=-2-2a^2$, and the sum is
$$-\frac12\sum\frac1{r(r^2+1)}=-\frac12\sum\left(\frac1r-\frac r{r^2+1}\right).$$
The sum of $\tfrac1r$ is $\tfrac34$. For the other part use {{ref:thm-rsq}} with $k=1$. Here $P(i)=-i+2+3i-4=-2+2i$ and $P'(i)=-3-4i+3=-4i$, so
$$S=\frac{4i}{-2+2i}=\frac{4i(-2-2i)}8=1-i.$$
So the sum of $\tfrac r{r^2+1}$ is $1$. The answer is $-\tfrac12\left(\tfrac34-1\right)=\tfrac18$.`,
    },
    "ex-pumac10": {
      kind: "example",
      slug: "2010-pumac-division-a-algebra-5",
      title: String.raw`Three values`,
      solution: String.raw`The square removes the question of sign, since $(r-2)^2=(2-r)^2$. So we need three values at $2$:
$$\begin{aligned}f(2)&=24-20+4-6=2,\\f'(2)&=36-20+2=18,\\f''(2)&=36-10=26.\end{aligned}$$
The sum is $\left(\tfrac{18}2\right)^2-\tfrac{26}2=81-13=68$.`,
    },
    "ex-noreal": {
      kind: "example",
      title: String.raw`Too many real roots`,
      problem: String.raw`Can all the roots of $x^6+2x^5-4x^4+x^3+3x^2+2x+1$ be real?`,
      solution: String.raw`Take $x=0$ in {{ref:thm-sq}}. For $P(x)=\cdots+a_2x^2+a_1x+a_0$ we have $P(0)=a_0$, $P'(0)=a_1$ and $P''(0)=2a_2$. So
$$\sum\frac1{r^2}=\frac{a_1^2-2a_0a_2}{a_0^2}=\frac{4-6}1=-2.$$
If all roots were real, this sum of squares would be positive. So at least two of the roots are not real.`,
    },
    "c-neg": {
      kind: "checkpoint",
      q: String.raw`For a cubic $P$ with real coefficients the sum of $\dfrac1{(1-r)^2}$ over its roots is $-\tfrac23$. What does this tell you?`,
      choices: [String.raw`There is a mistake, because squares are positive`, String.raw`$P$ has two roots that are not real`, String.raw`$P$ has a repeated root`, String.raw`$P(1)$ is negative`],
      answer: "B",
      solution: String.raw`A square of a real number cannot be negative, so some root is not real. Roots that are not real come in pairs, so there are two of them.

There is no mistake. For a complex number $w$, the square $w^2$ need not be positive. For example $i^2=-1$.`,
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-algebra-3",
      answer: "9/4",
      solution: String.raw`At $x=0$: $f(0)=2$, $f'(0)=3$ and $f''(0)=0$. The sum is $\left(\tfrac32\right)^2-0=\tfrac94$.`,
    },
    "p-negsq": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-2x^2+x+3=0$. Find $\dfrac1{(a-1)^2}+\dfrac1{(b-1)^2}+\dfrac1{(c-1)^2}$.`,
      answer: "-2/3",
      solution: String.raw`$P(1)=3$, $P'(1)=3-4+1=0$ and $P''(1)=6-4=2$. The sum is $0-\tfrac23=-\tfrac23$.`,
    },
    "p-pairs": {
      kind: "practice",
      problem: String.raw`The polynomial $x^4-5x^2+3x+7$ has the roots $r_1,r_2,r_3,r_4$. Find the sum of $\dfrac1{(1-r_j)(1-r_k)}$ over the six pairs $j<k$.`,
      answer: "1/6",
      solution: String.raw`$P(1)=6$ and $P''(1)=12-10=2$. The sum is $\dfrac2{2\cdot6}=\dfrac16$.`,
    },
    "p-real4": {
      kind: "practice",
      problem: String.raw`The polynomial $x^4+ax^3+kx^2+4x+1$ has four real roots, for some real $a$. What is the greatest possible value of $k$?`,
      answer: "6",
      solution: String.raw`Let $s_j=\tfrac1{r_j}$, which are four real numbers. Their sum is $-\tfrac{a_1}{a_0}=-4$, and the sum of their squares is $16-2k$ by {{ref:thm-sq}} at $0$. By the Cauchy-Schwarz inequality the sum of four squares is at least $\tfrac{(-4)^2}4=4$. So $16-2k\ge4$ and $k\le6$.

For $k=6$ and $a=4$ the polynomial is $(x+1)^4$, which has four real roots, all equal to $-1$.`,
    },
    "ex-amc19": {
      kind: "example",
      slug: "2019-amc-10a-24",
      title: String.raw`Reciprocals that undo themselves`,
      solution: String.raw`Let $f(x)=x^3-22x^2+80x-67$. Then $A=\tfrac1{f'(p)}$, so $\tfrac1A=f'(p)$. The sum $f'(p)+f'(q)+f'(r)$ is
$$3(p^2+q^2+r^2)-44(p+q+r)+240.$$
Vieta gives $p+q+r=22$ and $p^2+q^2+r^2=484-160=324$. So the sum is $972-968+240=244$, choice (B).

Without derivatives you would write $\tfrac1A=(p-q)(p-r)$ and add three such products. That works as well, but here each term is a polynomial in one root, and that is easier to add.`,
    },
    "ex-smt13": {
      kind: "example",
      slug: "2013-smt-algebra-9",
      title: String.raw`The next coefficient`,
      solution: String.raw`The denominators are $P'(a)$, $P'(b)$ and $P'(c)$ for $P(x)=(x-a)(x-b)(x-c)$. So we want $\sum\tfrac{r^4}{P'(r)}$, which is the coefficient of $\tfrac1{x^5}$ in $\tfrac1P$. With $s=a+b+c$ and $e=ab+bc+ca$,
$$\frac1{P(x)}=\frac1{x^3}\cdot\frac1{1-\left(\frac sx-\frac e{x^2}+\cdots\right)}.$$
In the geometric series the terms with $\tfrac1{x^2}$ are $-e$ from the first power and $s^2$ from the second. So the sum is $s^2-e$.

Since $s^2=a^2+b^2+c^2+2e$, this is $\tfrac12\left(a^2+b^2+c^2+s^2\right)$. Now $a$, $b$, $c$ and $s=\sqrt3+\sqrt5+\sqrt7$ are the same three square roots with different signs. When you square and add all four, the mixed terms cancel, and what remains is $4(3+5+7)=60$. So the answer is $30$.`,
    },
    "ex-disc3": {
      kind: "example",
      title: String.raw`The discriminant of a cubic`,
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3+px+q$. Find $(a-b)^2(b-c)^2(c-a)^2$ in terms of $p$ and $q$.`,
      solution: String.raw`There are three pairs, so $\Delta=-P'(a)P'(b)P'(c)$ with $P'(r)=3r^2+p$. Multiplying three quadratic expressions is unpleasant. Use the equation to lower the degree:
$$rP'(r)=3r^3+pr=3(-pr-q)+pr=-2pr-3q.$$
This is linear in $r$. Over all roots, the product of $r$ is $-q$. And
$$\begin{aligned}\prod(-2pr-3q)&=(-2p)^3\prod\left(r+\tfrac{3q}{2p}\right)\\&=8p^3P\left(-\tfrac{3q}{2p}\right),\end{aligned}$$
because $\prod(r+t)=-P(-t)$ for a cubic. Now
$$P\left(-\tfrac{3q}{2p}\right)=-\tfrac{27q^3}{8p^3}-\tfrac{3q}2+q=-\tfrac{27q^3}{8p^3}-\tfrac q2.$$
So the product is $-27q^3-4p^3q$. Dividing by $-q$ gives $P'(a)P'(b)P'(c)=4p^3+27q^2$, and
$$\Delta=-4p^3-27q^2.$$
(We divided by $p$ and $q$. But both sides of the result are polynomials in $p$ and $q$, so it also holds when one of them is $0$.)`,
    },
    "c-sgn": {
      kind: "checkpoint",
      q: String.raw`$P$ is monic of degree $4$ with four different real roots $r_1<r_2<r_3<r_4$. What are the signs of $P'(r_1)$, $P'(r_2)$, $P'(r_3)$, $P'(r_4)$, in this order?`,
      choices: [String.raw`$+,+,+,+$`, String.raw`$-,+,-,+$`, String.raw`$+,-,+,-$`, String.raw`$-,-,+,+$`],
      answer: "B",
      solution: String.raw`$P'(r_4)$ is a product of three positive differences. At $r_3$ one factor, $r_3-r_4$, is negative. At $r_2$ two are negative, and at $r_1$ three. So the signs alternate, with $+$ at the largest root. On the graph this says that the curve goes through its roots up and down in turn.`,
    },
    "p-h1": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-4x^2+2x+5=0$. Find $$\dfrac{a^3}{(a-b)(a-c)}+\dfrac{b^3}{(b-a)(b-c)}+\dfrac{c^3}{(c-a)(c-b)}.$$`,
      answer: "4",
      solution: String.raw`This is $\sum\tfrac{r^m}{P'(r)}$ with $m=n=3$, which is the sum of the roots, $4$.`,
    },
    "p-disc1": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-3x+1=0$. Find $(a-b)^2(b-c)^2(c-a)^2$.`,
      answer: "81",
      solution: String.raw`$\Delta=-4(-3)^3-27=108-27=81$.`,
    },
    "p-bmt25": {
      kind: "practice",
      slug: "2025-bmt-algebra-7",
      answer: "3125",
      solution: String.raw`The numbers $\omega^1,\dots,\omega^5$ are the roots of $P(x)=x^5-1$, so this is the discriminant of $P$. There are ten pairs, so the sign is $+$. Since $P'(r)=5r^4$, the product of the five values is
$$5^5\cdot(\text{product of the roots})^4=3125\cdot1=3125.$$`,
    },
    "p-prod": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-2x+3=0$. Find $(a^2+1)(b^2+1)(c^2+1)$.`,
      answer: "18",
      solution: String.raw`$r^2+1=(r-i)(r+i)$. The product of all $r-i$ is $-P(i)$, and the product of all $r+i$ is $-P(-i)$. So the answer is $P(i)P(-i)=|P(i)|^2$. Here $P(i)=-i-2i+3=3-3i$, and its squared absolute value is $18$.

No derivative is needed here. But it is the same trick as in the discriminant: a product over the roots is a value of $P$.`,
    },
    "p-quintic": {
      kind: "practice",
      problem: String.raw`Let $r_1,\dots,r_5$ be the roots of $x^5-x-1$. Find the product of $(r_j-r_k)^2$ over the ten pairs $j<k$.`,
      answer: "2869",
      solution: String.raw`There are ten pairs, so $\Delta$ is the product of the values $P'(r)=5r^4-1$. Multiply by $r$ and use $r^5=r+1$:
$$rP'(r)=5(r+1)-r=4r+5.$$
The product of the roots is $1$. So
$$\Delta=\prod(4r+5)=4^5\prod\left(r+\tfrac54\right)=-4^5P\left(-\tfrac54\right).$$
Since $4^5P\left(-\tfrac54\right)=-3125+1280-1024=-2869$, we get $\Delta=2869$.`,
    },
    "r-one": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-6x+2=0$. Find $\dfrac1{3-a}+\dfrac1{3-b}+\dfrac1{3-c}$.`,
      answer: "21/11",
      solution: String.raw`$P(3)=27-18+2=11$ and $P'(3)=27-6=21$. The sum is $\tfrac{21}{11}$.`,
    },
    "r-bal": {
      kind: "practice",
      problem: String.raw`Let $P(x)=(x-2)^3(x+4)^6$. Besides $2$ and $-4$, $P'$ has one more root. Find it.`,
      answer: "0",
      solution: String.raw`$\dfrac3{x-2}+\dfrac6{x+4}=0$ gives $3x+12+6x-12=0$, so $x=0$.`,
    },
    "r-miss": {
      kind: "practice",
      problem: String.raw`A cubic $P$ has the roots $1$, $2$ and $c$, and $P'(4)=0$. Find $c$.`,
      answer: "26/5",
      solution: String.raw`$\dfrac13+\dfrac12+\dfrac1{4-c}=0$, so $4-c=-\tfrac65$ and $c=\tfrac{26}5$.`,
    },
    "r-unity": {
      kind: "practice",
      problem: String.raw`Find the sum of $\dfrac1{2-z}$ over the six complex numbers $z$ with $z^6=1$.`,
      answer: "64/21",
      solution: String.raw`With $P(x)=x^6-1$ the sum is $\dfrac{P'(2)}{P(2)}=\dfrac{6\cdot32}{63}=\dfrac{64}{21}$.`,
    },
    "r-sq0": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3+3x-1=0$. Find $\dfrac1{a^2}+\dfrac1{b^2}+\dfrac1{c^2}$.`,
      answer: "9",
      solution: String.raw`$P(0)=-1$, $P'(0)=3$ and $P''(0)=0$. The sum is $(-3)^2-0=9$.`,
    },
    "r-dif": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3+2x^2-x+4=0$. Find $\dfrac1{a^2-1}+\dfrac1{b^2-1}+\dfrac1{c^2-1}$.`,
      answer: "-2/3",
      solution: String.raw`$\dfrac1{r^2-1}=\dfrac12\left(\dfrac1{r-1}-\dfrac1{r+1}\right)$. With $P(1)=6$ and $P'(1)=6$ the sum of $\tfrac1{r-1}$ is $-1$. With $P(-1)=6$ and $P'(-1)=-2$ the sum of $\tfrac1{r+1}$ is $\tfrac13$. The answer is $\tfrac12\left(-1-\tfrac13\right)=-\tfrac23$.`,
    },
    "r-disc": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-4x-1=0$. Find $(a-b)^2(b-c)^2(c-a)^2$.`,
      answer: "229",
      solution: String.raw`$-4(-4)^3-27(-1)^2=256-27=229$.`,
    },
    "r-four": {
      kind: "practice",
      problem: String.raw`Let $r_1,\dots,r_4$ be the roots of $P(x)=x^4-2$. Find $P'(r_1)P'(r_2)P'(r_3)P'(r_4)$.`,
      answer: "-2048",
      solution: String.raw`$P'(r)=4r^3$. The product of the roots is $-2$, so the answer is $4^4\cdot(-2)^3=-2048$.`,
    },
    "r-h2": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-5x^2+2x+1=0$. Find $$\dfrac{a^4}{(a-b)(a-c)}+\dfrac{b^4}{(b-a)(b-c)}+\dfrac{c^4}{(c-a)(c-b)}.$$`,
      answer: "23",
      solution: String.raw`As in {{ref:ex-smt13}} the sum is $s^2-e$ with $s=5$ and $e=2$, so it is $23$.`,
    },
    "r-four4": {
      kind: "practice",
      problem: String.raw`Find the sum of $\dfrac1{r^2+4}$ over the four roots $r$ of $x^4+x+1=0$.`,
      answer: "273/293",
      solution: String.raw`Use {{ref:thm-rsq}} with $k=2$. $P(2i)=16+2i+1=17+2i$ and $P'(2i)=4\cdot(-8i)+1=1-32i$. So
$$S=-\frac{1-32i}{17+2i}=-\frac{(1-32i)(17-2i)}{293}=\frac{47+546i}{293}.$$
The sum is $\tfrac12\cdot\tfrac{546}{293}=\tfrac{273}{293}$.`,
    },
    "r-zero": {
      kind: "practice",
      problem: String.raw`Let $P$ be a monic polynomial of degree $n\ge2$ with $n$ different roots $r_1,\dots,r_n$. Without partial fractions, prove that $$\dfrac1{P'(r_1)}+\cdots+\dfrac1{P'(r_n)}=0.$$`,
      proof: true,
      solution: String.raw`Consider the polynomial
$$F(x)=\sum_k\frac1{P'(r_k)}\prod_{j\ne k}(x-r_j).$$
At $x=r_k$ all products but one vanish, and the remaining one is $P'(r_k)$. So $F(r_k)=1$ for all $n$ roots. The degree of $F$ is at most $n-1$, and $F(x)-1$ has $n$ roots. So $F(x)=1$ for every $x$.

The coefficient of $x^{n-1}$ in $F$ is the sum we want. In the constant polynomial $1$ it is $0$, because $n\ge2$.`,
    },
    "r-cos": {
      kind: "practice",
      problem: String.raw`Find the sum of $\dfrac1{5-4\cos\frac{2\pi k}5}$ for $k=0,1,2,3,4$.`,
      answer: "55/31",
      solution: String.raw`Let $z$ run over the roots of $z^5=1$ and let $c$ be the real part of $z$. Then $|2-z|^2=4-4c+1=5-4c$. Also $\dfrac{2+z}{2-z}=\dfrac4{2-z}-1$ has the real part $\dfrac{4-|z|^2}{|2-z|^2}=\dfrac3{5-4c}$.

The sum of $\tfrac1{2-z}$ is $\tfrac{5\cdot16}{31}=\tfrac{80}{31}$. So three times the answer is $\tfrac{320}{31}-5=\tfrac{165}{31}$, and the answer is $\tfrac{55}{31}$.`,
    },
    "ch-fourth": {
      kind: "practice",
      problem: String.raw`$P$ is a monic polynomial of degree $4$ with four different roots. At three of them $P'$ has the values $2$, $-3$ and $6$. What is its value at the fourth root?`,
      answer: "-3",
      solution: String.raw`The reciprocals of the four values add up to $0$ ({{ref:thm-pf}} with $m=0$). Since $\tfrac12-\tfrac13+\tfrac16=\tfrac13$, the fourth reciprocal is $-\tfrac13$, and the value is $-3$.`,
    },
    "ch-recsq": {
      kind: "practice",
      problem: String.raw`Let $a$, $b$ and $c$ be the roots of $x^3-3x+1=0$. Find $$\dfrac1{(a-b)^2}+\dfrac1{(b-c)^2}+\dfrac1{(c-a)^2}.$$`,
      answer: "1",
      solution: String.raw`Let $u=a-b$, $v=b-c$ and $w=c-a$, so that $u+v+w=0$. Then the sum of the products of $\tfrac1u,\tfrac1v,\tfrac1w$ in pairs is $\tfrac{u+v+w}{uvw}=0$. So
$$\frac1{u^2}+\frac1{v^2}+\frac1{w^2}=\left(\frac1u+\frac1v+\frac1w\right)^2=\frac{(uv+vw+wu)^2}{u^2v^2w^2}.$$
The bottom is the discriminant, $-4(-3)^3-27=81$. For the top, $uv+vw+wu=-\tfrac12(u^2+v^2+w^2)$, and
$$\begin{aligned}u^2+v^2+w^2&=2(a+b+c)^2-6(ab+bc+ca)\\&=18.\end{aligned}$$
So the top is $(-9)^2=81$, and the sum is $1$.`,
    },
    "ch-len": {
      kind: "practice",
      problem: String.raw`The solutions of the inequality $$\dfrac1{x-1}+\dfrac2{x-2}+\dfrac3{x-3}+\cdots+\dfrac{20}{x-20}\ge2$$ form several intervals. Find the sum of their lengths.`,
      answer: "105",
      solution: String.raw`Let $f(x)$ be the left side. Just to the right of each $k$ it is very large, and just to the left of $k$ it is very negative. Between two neighbors it falls all the time, because each term falls. So between $k$ and $k+1$ there is exactly one solution $x_k$ of $f(x)=2$, and there is one more, $x_{20}$, to the right of $20$. To the left of $1$ all terms are negative. The intervals are $k<x\le x_k$, and the sum of their lengths is $\sum(x_k-k)$.

The $x_k$ are all the roots of
$$2(x-1)\cdots(x-20)-\sum_kk\prod_{j\ne k}(x-j)=0,$$
a polynomial of degree $20$. Its first two coefficients are $2$ and $-2\cdot210-210$. So $\sum x_k=210+105$, and the sum of the lengths is $105$.`,
    },
    "ch-inv": {
      kind: "practice",
      problem: String.raw`Let $r_1,\dots,r_{10}$ be the roots of $x^{10}+5x+1$. Find the sum of $\dfrac1{P'(r_k)\,(r_k-1)}$ over all ten roots, where $P(x)=x^{10}+5x+1$.`,
      answer: "-1/7",
      solution: String.raw`Put $x=1$ into the partial fractions of $\tfrac1P$ ({{ref:thm-pf}}):
$$\frac1{P(1)}=\sum\frac1{P'(r_k)}\cdot\frac1{1-r_k}.$$
Here $P(1)=7$. The sum asked for has the opposite sign, so it is $-\tfrac17$.

(The ten roots are different. At a repeated root $x^9=-\tfrac12$ and $x^{10}=-\tfrac x2$, so $\tfrac92x+1=0$ and $x=-\tfrac29$. But $\left(-\tfrac29\right)^9\ne-\tfrac12$.)`,
    },
    "ch-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-algebra-9",
      answer: "46/3",
      hints: [String.raw`For which two complex numbers is $1+x+x^2$ equal to $0$?`],
      solution: String.raw`Since $23$ is prime, the powers $z^k$ for $0\le k\le22$ are all the roots of $P(x)=x^{23}-1$. Let $\omega$ be a complex cube root of $1$. Then $1+x+x^2=(x-\omega)(x-\overline\omega)$, and
$$\frac1{1+x+x^2}=\frac1{\omega-\overline\omega}\left(\frac1{x-\omega}-\frac1{x-\overline\omega}\right).$$
Since $\omega^3=1$, we have $\omega^{22}=\omega$ and $\omega^{23}=\omega^2$. So the sum of $\tfrac1{x-\omega}$ over the roots of $P$ is
$$-\frac{P'(\omega)}{P(\omega)}=-\frac{23\omega}{\omega^2-1}=\frac{23}{\overline\omega-\omega^2\,\overline\omega}=\frac{23}{\overline\omega-\omega}.$$
In the same way the other sum is $\tfrac{23}{\omega-\overline\omega}$. So the answer is
$$\frac1{\omega-\overline\omega}\cdot\frac{-46}{\omega-\overline\omega}=\frac{-46}{(\omega-\overline\omega)^2}=\frac{-46}{-3}=\frac{46}3,$$
because $\omega-\overline\omega=\pm i\sqrt3$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-one", "r-bal", "r-miss", "r-unity", "r-sq0", "r-dif", "r-disc", "r-four", "r-h2", "r-four4", "r-zero", "r-cos"] },
  challenge: { title: "Challenge Problems", items: ["ch-fourth", "ch-recsq", "ch-len", "ch-inv", "ch-hmmt13"] },
  marks: { hard: ["p-cmimc19", "p-real4", "p-quintic", "ch-recsq", "ch-len"], veryHard: ["ch-inv", "ch-hmmt13"] },
};
