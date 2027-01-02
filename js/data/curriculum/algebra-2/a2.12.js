// New curriculum, Algebra II, Chapter A2.12: Cauchy–Schwarz, Weighted Means and Optimization (algebra-2/A2.12).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.12.md (batch plan:
// curriculum/batches/B9-sequences-and-inequalities.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_12.py; the figure by figures/a2_12.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.12"] = {
  title: "Cauchy–Schwarz, Weighted Means and Optimization",
  opening: {
    body: String.raw`On the unit circle $x^2+y^2=1$, how large can $3x+4y$ be? The point $(1,0)$ gives $3$ and $(0,1)$ gives $4$.

{{item:open-line}}

AM–GM cannot answer this: nothing here is a product, and nothing is a fixed sum. What is fixed is a __sum of squares__, and what we want to bound is a __sum of products__. The inequality that connects them is the Cauchy–Schwarz inequality, the second general tool of the volume after AM–GM. Like AM–GM it comes from a square, and like AM–GM its equality case tells us where the extreme value is. This chapter proves it, turns it into a form for fractions, extends AM–GM to unequal weights, adds the rearrangement inequality for ordered lists, and ends with the practical question: given a problem, which inequality fits?

### What you need

- AM–GM, the chain of means, and the habit of checking equality cases (A2.11).
- Quadratics that are never negative have no two real roots, so their discriminant is at most $0$ (A2.6.4).
- Inequalities and completing the square (A1.8).`
  },
  sections: {
    "A2.12.1": {
      body: String.raw`{{item:c-lag}}

:::theorem thm-cs | The Cauchy–Schwarz inequality | the Cauchy–Schwarz inequality
For real numbers $a_1,\dots,a_n$ and $b_1,\dots,b_n$,
$$\left(\sum_{i=1}^na_ib_i\right)^2\le\left(\sum_{i=1}^na_i^2\right)\left(\sum_{i=1}^nb_i^2\right),$$
with equality exactly when one list is a multiple of the other: every $a_i=0$, or there is a number $t$ with $b_i=ta_i$ for every $i$.
:::

__First proof: a quadratic that is never negative.__ Write $A=\sum a_i^2$, $B=\sum b_i^2$ and $C=\sum a_ib_i$. If $A=0$, every $a_i$ is $0$ and both sides are $0$. Otherwise, for every real $t$,
$$0\le\sum_{i=1}^n(a_it-b_i)^2=At^2-2Ct+B.$$
A quadratic with positive leading coefficient that is never negative has at most one real root, so its discriminant is at most $0$ (A2.6.4): $4C^2-4AB\le0$, which is the inequality. The discriminant is $0$ exactly when the quadratic has a root $t$, that is, when every $a_it-b_i=0$. $\square$

__Second proof: Lagrange's identity.__ Expanding both products and canceling the terms with $i=j$,
$$\begin{aligned}&\left(\sum a_i^2\right)\left(\sum b_i^2\right)-\left(\sum a_ib_i\right)^2\\&\quad=\sum_{i<j}\left(a_ib_j-a_jb_i\right)^2,\end{aligned}$$
since for each pair $i<j$ the leftover terms are $a_i^2b_j^2+a_j^2b_i^2-2a_ib_ia_jb_j$. The right side is a sum of squares, and it is $0$ exactly when every $a_ib_j=a_jb_i$, that is, when the lists are proportional. For two terms this is the identity of {{ref:c-lag}}. $\square$

__Back to the opening.__ With the lists $(3,4)$ and $(x,y)$,
$$(3x+4y)^2\le(3^2+4^2)(x^2+y^2)=25,$$
so $3x+4y\le5$, with equality when $(x,y)$ is a positive multiple of $(3,4)$: the point $\left(\frac35,\frac45\right)$. In {{ref:fig:tangent}}, the lines $3x+4y=c$ are parallel, and the largest $c$ whose line still meets the circle gives the line that touches it, at the point in the direction of $(3,4)$. For vectors in the plane or in space, Cauchy–Schwarz says that the dot product is at most the product of the lengths, which is the statement $\lvert\cos\theta\rvert\le1$.

{{fig:tangent}}

{{item:c-eqcase}}

{{item:ex-duke07}}

{{item:ex-pumac23}}

### The quadratic mean, for all real numbers

Taking every $b_i=1$ gives
$$(a_1+\dots+a_n)^2\le n\left(a_1^2+\dots+a_n^2\right),$$
with equality exactly when all $a_i$ are equal. This is $AM\le QM$ from the chain of means (A2.11.2), now for numbers of any sign. It is the most used special case: a fixed sum gives a lower bound for a sum of squares, and a fixed sum of squares bounds a sum.

{{item:ex-amc13}}

### Practice

{{item:p-ahsme61}}

{{item:p-bmt13}}

{{item:p-pumac14}}

{{item:p-pumac18}}

{{item:p-duke13}}

{{item:p-ahsme77}}

{{item:p-pumac13}}

{{item:p-hmmt00}}`
    },
    "A2.12.2": {
      body: String.raw`Fractions with squares on top and sums below appear often. One choice of the lists in Cauchy–Schwarz handles them all.

{{item:c-engel}}

:::theorem thm-engel | Cauchy–Schwarz in Engel form | the Engel form
For real $x_1,\dots,x_n$ and positive $y_1,\dots,y_n$,
$$\frac{x_1^2}{y_1}+\dots+\frac{x_n^2}{y_n}\ge\frac{(x_1+\dots+x_n)^2}{y_1+\dots+y_n},$$
with equality exactly when $\dfrac{x_1}{y_1}=\dots=\dfrac{x_n}{y_n}$.
:::

__Proof.__ Apply {{ref:thm-cs}} to the lists $a_i=\frac{x_i}{\sqrt{y_i}}$ and $b_i=\sqrt{y_i}$: then $a_ib_i=x_i$, so
$$(x_1+\dots+x_n)^2\le\left(\sum\frac{x_i^2}{y_i}\right)\left(\sum y_i\right).$$
Divide by $\sum y_i>0$. Equality needs $\frac{x_i}{\sqrt{y_i}}=t\sqrt{y_i}$, that is, $\frac{x_i}{y_i}=t$ for every $i$. $\square$

This form is also called Titu's lemma, or Sedrakyan's inequality.

To use it, write each term as a square over a positive denominator, so that the numerators add up to something known and the denominators add up to something known. Sometimes a term has to be multiplied above and below first.

{{item:ex-nes}}

{{item:ex-cyc}}

{{item:ex-lehigh19}}

### Practice

{{item:p-recip}}

{{item:p-duke16}}

{{item:p-pumac10}}

{{item:pp-titu}}`
    },
    "A2.12.3": {
      body: String.raw`{{item:c-w}}

AM–GM applied to $x$, $x$, $y$ gives $x^2y\le\left(\frac{2x+y}3\right)^3$, which is useless here, since $2x+y$ is not fixed. Applied to $\frac x2$, $\frac x2$, $y$, whose sum is $x+y$, it gives exactly what we need. Splitting $x$ into two equal parts gave $x$ twice the weight of $y$.

:::theorem thm-wamgm | Weighted AM–GM | = weighted AM–GM
Let $a_1,\dots,a_n\ge0$, and let $w_1,\dots,w_n$ be positive rational numbers with $w_1+\dots+w_n=1$. Then
$$w_1a_1+\dots+w_na_n\ge a_1^{w_1}a_2^{w_2}\cdots a_n^{w_n},$$
with equality exactly when $a_1=a_2=\dots=a_n$.
:::

__Proof.__ Write the weights over a common denominator, $w_i=\frac{p_i}N$ with positive integers $p_i$ adding up to $N$. Apply AM–GM for $N$ numbers (A2.11.1) to the $N$ numbers in which $a_i$ is repeated $p_i$ times: their mean is $\frac{p_1a_1+\dots+p_na_n}N=\sum w_ia_i$, and their geometric mean is $\sqrt[N]{a_1^{p_1}\cdots a_n^{p_n}}=\prod a_i^{w_i}$. Equality holds exactly when the $N$ numbers are equal. $\square$

The inequality also holds for irrational weights, by approximating them with rational ones; that needs limits, and we do not use it. In practice the theorem is used as in {{ref:c-w}}: __split each term into equal parts, choosing the numbers of parts so that the product of all the parts is constant__. The numbers of parts are the weights. Section A2.11.3 already did this in 2022 SMT Algebra 5, by splitting $12y^2$ in two.

{{item:ex-x2y}}

__A bound that is true but not sharp.__ Since $xy\le\frac{s^2}4$ and $x\le s$, also $x^2y\le\frac{s^3}4$. That is a true bound, and larger than $\frac{4s^3}{27}$. It is never attained, because its two steps are equalities at different points, $x=y$ and $x=s$: the same failure as in Section A2.11.4. The weighted form puts all the work into one inequality with one equality case.

{{item:ex-lehigh26}}

### Power means

For positive $a_1,\dots,a_n$ and a positive integer $p$, the __power mean__ of order $p$ is
$$M_p=\left(\frac{a_1^p+\dots+a_n^p}n\right)^{1/p}.$$
So $M_1$ is the arithmetic mean and $M_2$ the quadratic mean.

:::theorem thm-pm | Doubling the order of a power mean | the power mean inequality
For positive $a_1,\dots,a_n$ and a positive integer $p$, $M_p\le M_{2p}$, with equality exactly when all the numbers are equal.
:::

__Proof.__ By the quadratic-mean case of {{ref:thm-cs}} applied to $a_1^p,\dots,a_n^p$: $\left(\sum a_i^p\right)^2\le n\sum a_i^{2p}$. Divide by $n^2$ and take the $2p$th root. $\square$

So $M_1\le M_2\le M_4\le M_8\le\cdots$. In fact $M_p\le M_q$ whenever $0<p<q$, and $M_p$ tends to the geometric mean as $p$ tends to $0$; these facts need more than this chapter proves, and Chapter A3.4 returns to them.

### Practice

{{item:p-w}}

{{item:p-mmaths19}}

{{item:p-smt18}}`
    },
    "A2.12.4": {
      body: String.raw`{{item:c-rearr}}

:::theorem thm-rearr | The rearrangement inequality | the rearrangement inequality
Let $a_1\le a_2\le\dots\le a_n$ and $b_1\le b_2\le\dots\le b_n$, and let $c_1,\dots,c_n$ be the numbers $b_1,\dots,b_n$ in any order. Then
$$\begin{aligned}a_1b_n+a_2b_{n-1}+\dots+a_nb_1&\le a_1c_1+\dots+a_nc_n\\&\le a_1b_1+\dots+a_nb_n.\end{aligned}$$
The sum of products is largest when the two lists are ordered the same way, and smallest when they are ordered oppositely.
:::

__Proof by swaps.__ Two pairs are __out of order__ if $i<j$ but $c_i>c_j$. Swapping $c_i$ and $c_j$ changes the sum by
$$\begin{aligned}&(a_ic_j+a_jc_i)-(a_ic_i+a_jc_j)\\&\quad=(a_j-a_i)(c_i-c_j)\ge0.\end{aligned}$$
Swapping two adjacent entries that are out of order reduces the number of out-of-order pairs by one. So, starting from any order, a finite number of such swaps sorts $c$ into the order of $b$, and the sum never decreases along the way. The lower bound is the upper bound applied to $-b$. $\square$

The swap is the whole idea: for two pairs, $ax+by\ge ay+bx$ whenever $a\ge b$ and $x\ge y$, since the difference is $(a-b)(x-y)$.

:::theorem thm-cheb | Chebyshev's sum inequality | Chebyshev's sum inequality
If $a_1\le\dots\le a_n$ and $b_1\le\dots\le b_n$, then
$$\begin{aligned}&n\left(a_1b_1+\dots+a_nb_n\right)\\&\quad\ge(a_1+\dots+a_n)(b_1+\dots+b_n).\end{aligned}$$
:::

__Proof.__ By {{ref:thm-rearr}}, the sorted sum $\sum a_ib_i$ is at least each of the $n$ sums $\sum_ia_ib_{i+k}$, in which the $b$'s are shifted cyclically by $k=0,1,\dots,n-1$ (indices taken around the cycle). Adding these $n$ sums gives every product $a_ib_j$ exactly once, that is, $(\sum a_i)(\sum b_j)$. So $n\sum a_ib_i\ge(\sum a_i)(\sum b_i)$. $\square$

In words: when two lists are ordered alike, the average of the products is at least the product of the averages.

{{item:ex-amc03}}

{{item:ex-amc12}}

### Practice

{{item:p-cheb}}

{{item:pp-cubes}}

{{item:pp-nes3}}`
    },
    "A2.12.5": {
      body: String.raw`The volume now has five tools for bounds, and each one exposes a different invariant.

| What is fixed | What is bounded | Tool |
|---|---|---|
| A sum | A product, from above | AM–GM (A2.11.3) |
| A product | A sum, from below | AM–GM (A2.11.3) |
| A sum of squares | A linear expression | Cauchy–Schwarz ({{ref:thm-cs}}) |
| A linear expression | A sum of squares, from below | Cauchy–Schwarz, or $QM\ge AM$ |
| A sum of denominators | A sum of fractions, from below | Engel form ({{ref:thm-engel}}) |
| Two sorted lists | A sum of products | Rearrangement ({{ref:thm-rearr}}) |
| Nothing obvious | Anything | A square: complete it, or drop it |

{{item:c-choose}}

A problem may need two tools in turn, or a choice of how to split a term so that every equality case occurs at the same point. And the last check is always the same: __the equality point must satisfy every condition of the problem__.

{{item:ex-pumac25}}

{{item:ex-hmmt13}}

{{item:ex-smt14}}

### Practice

{{item:p-gmy25}}

{{item:p-pumac09}}

{{item:p-umd26}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The Cauchy–Schwarz inequality $\left(\sum a_ib_i\right)^2\le\left(\sum a_i^2\right)\left(\sum b_i^2\right)$, with equality for proportional lists, follows from a quadratic that is never negative and from Lagrange's identity ({{ref:thm-cs}}). Its Engel form bounds sums of fractions $\sum\frac{x_i^2}{y_i}$ from below ({{ref:thm-engel}}). Weighted AM–GM, proved by repeating terms, handles uneven exponents ({{ref:thm-wamgm}}), and power means increase when their order doubles ({{ref:thm-pm}}). For ordered lists, the rearrangement inequality and Chebyshev's inequality compare sums of products ({{ref:thm-rearr}}, {{ref:thm-cheb}}). Choosing among these tools starts from what the problem holds fixed and ends with checking that the equality point satisfies every condition.

### Signals to look for

- A linear expression and a sum of squares: Cauchy–Schwarz, with equality at proportional lists.
- A sum of squares bounded below by a sum: $QM\ge AM$, that is, $(\sum a_i)^2\le n\sum a_i^2$.
- Fractions whose denominators add up to something known: the Engel form; multiply a fraction above and below to make its numerator a square.
- Uneven exponents in a product or a sum: weighted AM–GM, with the numbers of parts chosen so that the product is constant.
- Two lists that can be paired in any order: sort them; alike for a maximum, opposite for a minimum.
- An expression with several terms whose equality cases might differ: choose the split by first finding the equality point.
- A sum of squares that equals something smaller: the squares are all $0$, and the equation pins the variables down.

### Where this goes next

What does the gap in an inequality tell you about roots? For real $u,v$, Cauchy–Schwarz gives $(u+v)^2\le 2(u^2+v^2)$. The gap is $(u-v)^2=(u+v)^2-4uv$. If $u,v$ are the roots of a monic quadratic, that last expression is its discriminant. Chapter A2.13 asks how much more you can learn about roots from the coefficients alone.

Section A2.14.5 uses AM–GM and the discriminant method to find the ranges of rational functions. Chapter A2.16 returns to the form $a\cos x+b\sin x\le\sqrt{a^2+b^2}$, which is Cauchy–Schwarz for the lists $(a,b)$ and $(\cos x,\sin x)$. Chapter A3.4 treats weighted bounds and tangent lines, Chebyshev and rearrangement in proofs, and the general power mean inequality.

### Reference cards

- [[cauchy-schwarz]] The Cauchy–Schwarz inequality, with equality for proportional lists.
- [[lagranges-identity]] The exact gap in Cauchy–Schwarz, written as a sum of squares.
- [[weighted-am-gm]] AM–GM with weights, for uneven exponents.
- [[power-mean-inequality]] Power means increase with their order.
- [[rearrangement]] Lists sorted the same way give the largest sum of products.
- [[chebyshev-sum-inequality]] Chebyshev's inequality for two lists sorted the same way.`
  },
  items: {
    "open-line": {
      kind: "checkpoint",
      q: String.raw`The point $\left(\frac35,\frac45\right)$ lies on the unit circle. What is $3x+4y$ there?`,
      answer: "5",
      solution: String.raw`$\frac95+\frac{16}5=5$ ({{ref:fig:open-line}}). Section A2.12.1 proves that no point of the circle does better.

{{fig:open-line}}`
    },
    "c-lag": {
      kind: "checkpoint",
      q: String.raw`Compute $\left(1^2+2^2\right)\left(3^2+4^2\right)-(1\cdot3+2\cdot4)^2$.`,
      answer: "4",
      solution: String.raw`$5\cdot25-11^2=125-121=4$. That is $(1\cdot4-2\cdot3)^2$: in general $(a^2+b^2)(c^2+d^2)-(ac+bd)^2=(ad-bc)^2$, which is never negative.`
    },
    "c-eqcase": {
      kind: "checkpoint",
      q: String.raw`For which second list $(b_1,b_2)$ is Cauchy–Schwarz an equality with the first list $(1,2)$, that is, $(b_1+2b_2)^2=(1^2+2^2)\left(b_1^2+b_2^2\right)$?`,
      choices: [String.raw`$(2,1)$`, String.raw`$(-3,-6)$`, String.raw`$(2,3)$`, String.raw`None of these: equality needs $(b_1,b_2)=t(1,2)$ with $t>0$.`],
      answer: "B",
      solution: String.raw`$(-3,-6)=-3\cdot(1,2)$ is a multiple of the first list, and the theorem allows any number $t$: the left side is $(-3-12)^2=225$ and the right side is $5\cdot45=225$.

The tempting "none" carries over the opening's condition. There the bound $3x+4y\le5$ on the sum itself needed a positive multiple; a negative multiple makes the sum as small as possible, $-15=-\sqrt{5\cdot45}$, and the square does not see the sign. The list $(2,1)$ has the same entries in another order but is not proportional ($16<25$), and $(2,3)$ is a shift of $(1,2)$, not a multiple ($64<65$).`
    },
    "ex-duke07": {
      kind: "example", slug: "2007-duke-math-meet-individual-3",
      title: "A sum on a circle",
      solution: String.raw`By {{ref:thm-cs}} with the lists $(1,1)$ and $(x,y)$, $(x+y)^2\le2\left(x^2+y^2\right)=2$, so $-\sqrt2\le x+y\le\sqrt2$. Equality needs $(x,y)$ proportional to $(1,1)$: $x=y=\frac1{\sqrt2}$ gives $\sqrt2$, and $x=y=-\frac1{\sqrt2}$ gives $-\sqrt2$. So $q=\sqrt2$, $p=-\sqrt2$ and $pq=-2$.`
    },
    "ex-pumac23": {
      kind: "example", slug: "2023-pumac-division-a-algebra-1",
      title: "Lagrange's identity for three terms",
      solution: String.raw`The expression is the right side of Lagrange's identity for the lists $(a,b,c)$ and $(d,e,f)$: the three pairs give $ae-bd$, $af-cd$ and $bf-ce$. So
$$\begin{aligned}&(bf-ce)^2+(cd-af)^2+(ae-bd)^2\\&\quad=14\cdot77-32^2=1{,}078-1{,}024=54.\end{aligned}$$
Cauchy–Schwarz says only that this is at least $0$; the identity gives its exact value.`
    },
    "ex-amc13": {
      kind: "example", slug: "2013-amc-12b-17",
      title: "The range of one variable",
      solution: String.raw`__Isolate $c$.__ Then $a+b=2-c$ and $a^2+b^2=12-c^2$.

By the quadratic-mean form, $(a+b)^2\le2\left(a^2+b^2\right)$:
$$(2-c)^2\le2\left(12-c^2\right),$$
that is, $3c^2-4c-20\le0$, or $(3c-10)(c+2)\le0$. So $-2\le c\le\frac{10}3$.

__Both ends occur.__ Equality needs $a=b$. At $c=-2$, $a=b=2$: $4+4+4=12$. At $c=\frac{10}3$, $a=b=-\frac23$: $\frac49+\frac49+\frac{100}9=12$. The difference is $\frac{16}3$: choice (D).`
    },
    "p-ahsme61": {
      kind: "practice", slug: "1961-ahsme-38",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The angle at $C$ is right, so $AC^2+BC^2=AB^2=4r^2$ ({{ref:fig:semicircle}}). By the quadratic-mean form, $s^2=(AC+BC)^2\le2\left(AC^2+BC^2\right)=8r^2$, with equality only when $AC=BC$. So $s^2\le8r^2$ always: choice (A). (B) fails away from the top of the semicircle, and (C), (D), (E) fail somewhere too.

{{fig:semicircle}}`
    },
    "p-bmt13": {
      kind: "practice", slug: "2013-bmt-analysis-2",
      answer: "2^(1/4)", prompt: "Enter the exact value.",
      solution: String.raw`The squared distance is $x^2+y^2$, and $\left(x^2+y^2\right)^2\le2\left(x^4+y^4\right)=2$ by the quadratic-mean form for $x^2$ and $y^2$. So $x^2+y^2\le\sqrt2$, and the distance is at most $\sqrt[4]2$, with equality when $x^2=y^2=\frac1{\sqrt2}$, which satisfies $x^4+y^4=\frac12+\frac12=1$.`
    },
    "p-ahsme77": {
      kind: "practice", slug: "1977-ahsme-29",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the quadratic-mean form for the three numbers $x^2,y^2,z^2$, $\left(x^2+y^2+z^2\right)^2\le3\left(x^4+y^4+z^4\right)$, so $n=3$ works. At $x=y=z=1$ the two sides are $9$ and $3n$, so $n=2$ fails. Choice (B).`
    },
    "p-duke13": {
      kind: "practice", slug: "2013-duke-math-meet-individual-5",
      answer: "4sqrt(3)/7", prompt: "Enter the exact value.",
      solution: String.raw`By Lagrange's identity for two terms, $(ac+bd)^2+(ad-bc)^2=\left(a^2+b^2\right)\left(c^2+d^2\right)=1$. So $(ac+bd)^2=1-\frac1{49}=\frac{48}{49}$, and since $a,b,c,d>0$, $ac+bd=\frac{4\sqrt3}7$.`
    },
    "p-pumac18": {
      kind: "practice", slug: "2018-pumac-division-a-algebra-4",
      answer: "199", prompt: "Enter $p+q$.",
      solution: String.raw`__Group.__ $ab+bc+cd+da=(a+c)(b+d)$. With $s=a+c$ and $t=b+d$: $s+t=17$ and $st=46$.

__Bound each pair.__ By the quadratic-mean form, $a^2+c^2\ge\frac{s^2}2$ and $b^2+d^2\ge\frac{t^2}2$, so
$$\begin{aligned}a^2+b^2+c^2+d^2&\ge\frac{s^2+t^2}2\\&=\frac{17^2-2\cdot46}2=\frac{197}2.\end{aligned}$$
Equality needs $a=c=\frac s2$ and $b=d=\frac t2$, where $s,t$ are the roots of $u^2-17u+46=0$; its discriminant is $289-184=105>0$, so they are real. So $p+q=199$.`
    },
    "p-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-algebra-5",
      answer: "28", prompt: "Enter $M+10m$.",
      solution: String.raw`Let $s=x+y+z$. Then $x^2+y^2+z^2=4s$ and $xy+yz+zx=\frac{s^2-4s}2$.

__Which $s$ occur.__ By the quadratic-mean form, $4s=x^2+y^2+z^2\ge\frac{s^2}3$, so $0\le s\le12$. Every $s$ in this interval occurs: the sphere $x^2+y^2+z^2=4s$ meets the plane $x+y+z=s$, since the plane's nearest point $\left(\frac s3,\frac s3,\frac s3\right)$ is at squared distance $\frac{s^2}3\le4s$ from the origin.

__The range.__ $\frac{s^2-4s}2=\frac{(s-2)^2-4}2$ on $[0,12]$ runs from $-2$ (at $s=2$) to $48$ (at $s=12$, where $x=y=z=4$). So $M+10m=48-20=28$.`
    },
    "p-hmmt00": {
      kind: "practice", slug: "2000-hmmt-february-geometry-2",
      answer: "6sqrt(6)", prompt: "Enter the exact value.",
      solution: String.raw`By the median-length formula (G2.5.5), the median to side $a$ has $m_a^2=\frac{2b^2+2c^2-a^2}4$. Adding the three, $m_a^2+m_b^2+m_c^2=\frac34\left(a^2+b^2+c^2\right)=72$. By the quadratic-mean form, $(m_a+m_b+m_c)^2\le3\cdot72=216$, so the sum of the medians is at most $6\sqrt6$, with equality when the medians are equal: for the equilateral triangle of side $\sqrt{32}$.`
    },
    "p-pumac13": {
      kind: "practice", slug: "2013-pumac-division-a-algebra-5",
      hints: [String.raw`How is $xy+yz+zx$ related to $x^2+y^2+z^2$ and $(x+y+z)^2$, with $x+y+z=25-w$? Which squares do the terms $2y+2z$ suggest?`],
      answer: "27", prompt: "Enter $w_1+w_2$.",
      solution: String.raw`__Rewrite.__ Let $S=x+y+z=25-w$. Since $xy+yz+zx=\frac{S^2-(x^2+y^2+z^2)}2$, the condition becomes
$$x^2+y^2+z^2+4y+4z=S^2+2wS-386,$$
that is, $x^2+(y+2)^2+(z+2)^2=S^2+2wS-378$.

The three numbers $x$, $y+2$, $z+2$ add up to $S+4$, so by the quadratic-mean form their squares add up to at least $\frac{(S+4)^2}3$. Hence $3\left(S^2+2wS-378\right)\ge(S+4)^2$. With $S=25-w$ this simplifies to $2w^2-29w+50\le0$, that is, $(2w-25)(w-2)\le0$, so $w\le\frac{25}2$.

At $w=\frac{25}2$, $S=\frac{25}2$ and equality needs $x=y+2=z+2=\frac{S+4}3=\frac{11}2$: $x=\frac{11}2$, $y=z=\frac72$. They add up to $\frac{25}2$, and the condition holds (both sides are $207$). So $w_1+w_2=25+2=27$.`
    },
    "c-engel": {
      kind: "checkpoint",
      q: String.raw`Positive numbers $a$ and $b$ satisfy $a+b=3$. Find the smallest value of $\dfrac1a+\dfrac4b$.`,
      answer: "3",
      solution: String.raw`Multiply by $a+b=3$: $\left(\frac1a+\frac4b\right)(a+b)=5+\frac ba+\frac{4a}b$, and the last two terms have the constant product $4$, so by AM–GM (A2.11) the product is at least $5+2\sqrt4=9$. Hence $\frac1a+\frac4b\ge\frac93=3$, with equality when $\frac ba=\frac{4a}b$, that is, $b=2a$: $a=1$ and $b=2$, and then $1+2=3$. {{ref:thm-engel}} does this in one step: $\frac{1^2}a+\frac{2^2}b\ge\frac{(1+2)^2}{a+b}=3$.`
    },
    "ex-nes": {
      kind: "example",
      title: "Nesbitt's inequality in one line",
      problem: String.raw`Prove Nesbitt's inequality (A2.11.4) with the Engel form.`,
      solution: String.raw`Multiply each fraction above and below by its numerator: $\frac a{b+c}=\frac{a^2}{ab+ac}$. The denominators add up to $2(ab+bc+ca)$, so by {{ref:thm-engel}}
$$\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\ge\frac{(a+b+c)^2}{2(ab+bc+ca)}\ge\frac32,$$
the last step being $(a+b+c)^2\ge3(ab+bc+ca)$ (A2.11.4). Both steps are equalities when $a=b=c$.

Chapter A2.11 needed a substitution and three AM–GMs. Here the work is in the choice of numerators.`
    },
    "ex-cyc": {
      kind: "example",
      title: "Denominators that add up to a multiple of the sum",
      problem: String.raw`Prove that for positive $a,b,c$,
$$\frac{a^2}{a+b}+\frac{b^2}{b+c}+\frac{c^2}{c+a}\ge\frac{a+b+c}2,$$
and find when equality holds.`,
      solution: String.raw`The numerators are squares, and the denominators add up to $2(a+b+c)$. By {{ref:thm-engel}}, the sum is at least $\frac{(a+b+c)^2}{2(a+b+c)}=\frac{a+b+c}2$. Equality needs $\frac a{a+b}=\frac b{b+c}=\frac c{c+a}$. If $a$ is the largest of the three, then $\frac a{a+b}=\frac c{c+a}$ gives $a^2=bc$, which with $b,c\le a$ forces $b=c=a$. So equality holds exactly when $a=b=c$.`
    },
    "ex-lehigh19": {
      kind: "example", slug: "2019-lehigh-math-contest-38",
      title: "Bounding one number by the others",
      solution: String.raw`__Separate one number.__ Let $x$ be one of the numbers. The other $99$ have sum $101-x$ and reciprocal sum $101-\frac1x$.

__Bound the others.__ By {{ref:thm-engel}} with all numerators $1$, the reciprocals of $99$ positive numbers add up to at least $\frac{99^2}{\text{their sum}}$. So
$$\left(101-x\right)\left(101-\frac1x\right)\ge99^2.$$
Expanding, $10{,}201-101\left(x+\frac1x\right)+1\ge9{,}801$, so $x+\frac1x\le\frac{401}{101}$.

Equality needs the other $99$ numbers equal. Take $x$ with $x+\frac1x=\frac{401}{101}$, and the others equal to $\frac{101-x}{99}$; then the condition on reciprocals holds exactly because the inequality above is an equality. So the largest value is $\frac{401}{101}$.`
    },
    "p-recip": {
      kind: "practice",
      problem: String.raw`Positive numbers $x$, $y$, $z$ satisfy $x+y+z=1$. Find the smallest value of $\dfrac1x+\dfrac4y+\dfrac9z$.`,
      answer: "36", prompt: "Enter the smallest value.",
      solution: String.raw`By {{ref:thm-engel}}, $\frac{1^2}x+\frac{2^2}y+\frac{3^2}z\ge\frac{(1+2+3)^2}{x+y+z}=36$, with equality when $\frac1x=\frac2y=\frac3z$: $x=\frac16$, $y=\frac13$, $z=\frac12$.`
    },
    "p-duke16": {
      kind: "practice", slug: "2016-duke-math-meet-individual-8",
      answer: "72/25", prompt: "Enter a fraction.",
      solution: String.raw`Let $d=OD$, $e=OE$, $f=OF$. The three triangles $OBC$, $OCA$, $OAB$ fill $ABC$ ({{ref:fig:perps}}), whose area is $6$ (it is right-angled at $C$): $3d+4e+5f=12$.

{{fig:perps}}

By {{ref:thm-engel}},
$$\begin{aligned}d^2+e^2+f^2&=\frac{(3d)^2}9+\frac{(4e)^2}{16}+\frac{(5f)^2}{25}\\&\ge\frac{12^2}{50}=\frac{72}{25}.\end{aligned}$$
Equality needs $d:e:f=3:4:5$, that is, $d=\frac{18}{25}$, $e=\frac{24}{25}$, $f=\frac{30}{25}$. Positive distances that satisfy $3d+4e+5f=12$ come from exactly one point inside the triangle, so the minimum $\frac{72}{25}$ is attained.`
    },
    "p-pumac10": {
      kind: "practice", slug: "2010-pumac-division-b-geometry-8",
      hints: [String.raw`What fixed quantity do $PD$, $PE$, $PF$ satisfy together? Look at the three triangles with vertex $P$.`],
      answer: "600", prompt: "Enter abc.",
      solution: String.raw`__The constraint.__ Let $K$ be the area. Heron's formula with $s=12$ gives $K=\sqrt{12\cdot5\cdot4\cdot3}=12\sqrt5$, and the three small triangles give $8\cdot PD+9\cdot PE+7\cdot PF=2K=24\sqrt5$.

__Engel.__ $\frac{BC}{PD}=\frac{8^2}{8\cdot PD}$, and similarly, so by {{ref:thm-engel}}
$$\begin{aligned}\frac{BC}{PD}+\frac{CA}{PE}+\frac{AB}{PF}&\ge\frac{(8+9+7)^2}{24\sqrt5}\\&=\frac{24}{\sqrt5}=\frac{24}5\sqrt5.\end{aligned}$$
Equality needs $\frac8{8PD}=\frac9{9PE}=\frac7{7PF}$, that is, $PD=PE=PF$: $P$ is the incenter. So $a=24$, $b=5$, $c=5$ and $abc=600$.`
    },
    "pp-titu": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for positive $x,y,z$,
$$\frac x{y+2z}+\frac y{z+2x}+\frac z{x+2y}\ge1.$$`,
      solution: String.raw`Multiply each fraction above and below by its numerator: $\frac x{y+2z}=\frac{x^2}{xy+2xz}$. The denominators add up to $3(xy+yz+zx)$, so by {{ref:thm-engel}} the sum is at least
$$\frac{(x+y+z)^2}{3(xy+yz+zx)}\ge1,$$
by $(x+y+z)^2\ge3(xy+yz+zx)$ (A2.11.4). Equality holds at $x=y=z$.`
    },
    "c-w": {
      kind: "checkpoint",
      q: String.raw`For $x,y\ge0$ with $x+y=3$, find the largest value of $x^2y$.`,
      answer: "4",
      solution: String.raw`The parts $\frac x2$, $\frac x2$, $y$ add up to $3$, so their product $\frac{x^2y}4$ is at most $1$ by AM–GM. So $x^2y\le4$, with equality when $\frac x2=y$: $x=2$, $y=1$.`
    },
    "ex-x2y": {
      kind: "example",
      title: "Uneven exponents with a fixed sum",
      problem: String.raw`For $x,y\ge0$ with $x+y=s$, find the largest value of $x^2y$, and more generally of $x^my^k$ for positive integers $m$ and $k$.`,
      solution: String.raw`__Split $x$ into two parts.__ The numbers $\frac x2,\frac x2,y$ add up to $s$, so $\frac x2\cdot\frac x2\cdot y\le\left(\frac s3\right)^3$, and
$$x^2y\le\frac{4s^3}{27},$$
with equality when $\frac x2=y$, that is, $x=\frac{2s}3$.

__In general.__ Split $x$ into $m$ parts $\frac xm$ and $y$ into $k$ parts $\frac yk$. The $m+k$ parts add up to $s$, so
$$\left(\frac xm\right)^m\left(\frac yk\right)^k\le\left(\frac s{m+k}\right)^{m+k},$$
with equality when $\frac xm=\frac yk$: the maximum of $x^my^k$ is at $x:y=m:k$. The variable with the larger exponent gets the larger share.`
    },
    "ex-lehigh26": {
      kind: "example", slug: "2026-lehigh-math-contest-19",
      title: "Choosing the numbers of parts",
      solution: String.raw`__The aim.__ Split $x^3$ into $p$ equal parts, $4y^2$ into $q$, and $9z$ into $r$, so that the product of all the parts is a power of $xyz=1$. The product contains $x^{3p}y^{2q}z^r$, so we need $3p=2q=r$; the smallest choice is $p=2$, $q=3$, $r=6$.

__AM–GM on $11$ parts.__ The parts are $\frac{x^3}2$ twice, $\frac{4y^2}3$ three times and $\frac{9z}6$ six times. Their product is
$$\frac{x^6}4\cdot\frac{64y^6}{27}\cdot\frac{729z^6}{64}=\frac{27}4(xyz)^6=\frac{27}4.$$
So by AM–GM, $x^3+4y^2+9z\ge11\sqrt[11]{\frac{27}4}$.

Equality needs $\frac{x^3}2=\frac{4y^2}3=\frac{3z}2=m$ for some $m>0$. Then $x^3=2m$, $y^2=\frac{3m}4$ and $z=\frac{2m}3$, so
$$\begin{aligned}(xyz)^6&=\left(x^3\right)^2\left(y^2\right)^3z^6\\&=4m^2\cdot\frac{27m^3}{64}\cdot\frac{64m^6}{729}=\frac4{27}m^{11},\end{aligned}$$
which is $1$ when $m^{11}=\frac{27}4$. At that $m$ all eleven parts are equal, and the sum is $11m=11\sqrt[11]{\frac{27}4}$, the minimum.`
    },
    "p-w": {
      kind: "practice",
      problem: String.raw`For $x,y\ge0$ with $x+y=5$, find the largest value of $x^3y^2$.`,
      answer: "108", prompt: "Enter the largest value.",
      solution: String.raw`By {{ref:ex-x2y}}, split $x$ into three parts and $y$ into two: $\left(\frac x3\right)^3\left(\frac y2\right)^2\le1^5$, so $x^3y^2\le27\cdot4=108$, with equality at $x=3$, $y=2$.`
    },
    "p-mmaths19": {
      kind: "practice", slug: "2019-mmaths-individual-8",
      answer: "27", prompt: "Enter abcd.",
      solution: String.raw`By {{ref:thm-pm}} twice (or the quadratic-mean form twice),
$$\begin{aligned}(x+y+z)^2&\le3\left(x^2+y^2+z^2\right)\\&\le3\sqrt{3\left(x^4+y^4+z^4\right)}=3\sqrt3,\end{aligned}$$
so $\lvert x+y+z\rvert\le3^{3/4}$, with equality when $\lvert x\rvert=\lvert y\rvert=\lvert z\rvert=3^{-1/4}$ and the signs agree. The same bound holds for $x-y-z=x+(-y)+(-z)$. So $a=c=3^{3/4}$, $b=d=-3^{3/4}$, and $abcd=3^3=27$.`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-algebra-7",
      hints: [String.raw`Into which equal parts can the five terms be split, so that the product of all the parts is a power of $xyz$?`],
      answer: "18", prompt: "Enter the minimum.",
      solution: String.raw`__Choose the parts.__ The product of the parts must be a power of $xyz$. Splitting $x^2$, $6xy$, $12yz$, $4z^2$ into halves and keeping $18y^2$ gives nine parts with product
$$\begin{aligned}&\frac{x^4}4\cdot9x^2y^2\cdot18y^2\cdot36y^2z^2\cdot4z^4\\&\quad=5{,}832(xyz)^6=5{,}832\cdot\frac{64}{729}=512.\end{aligned}$$
__AM–GM.__ So the sum is at least $9\sqrt[9]{512}=18$.

Equality holds when all nine parts equal $2$: $x^2=4$, $3xy=2$, $18y^2=2$, $6yz=2$, $2z^2=2$, satisfied by $x=2$, $y=\frac13$, $z=1$, and $xyz=\frac23$. The minimum is $18$.`
    },
    "c-rearr": {
      kind: "checkpoint",
      q: String.raw`The numbers $4$, $5$, $6$ are matched with $1$, $2$, $3$ in some order, and the three products are added. What is the largest possible sum?`,
      answer: "32",
      solution: String.raw`Of the six matchings, $1\cdot4+2\cdot5+3\cdot6=32$ is the largest and $1\cdot6+2\cdot5+3\cdot4=28$ the smallest. Large goes with large for the maximum, large with small for the minimum.`
    },
    "ex-amc03": {
      kind: "example", slug: "2003-amc-10b-4",
      title: "Cheapest flowers in the largest regions",
      solution: String.raw`__The regions.__ The bed is $11$ by $6$; its five regions have areas $21$, $20$, $15$, $6$ and $4$ square feet.

__Rearrangement.__ The cost is a sum of (area) $\times$ (price), and any matching of the five prices to the five areas is allowed. By {{ref:thm-rearr}} the sum is smallest when the lists are ordered oppositely: the cheapest flower in the largest region.
$$21\cdot1+20\cdot1.5+15\cdot2+6\cdot2.5+4\cdot3=108.$$
Choice (A).`
    },
    "ex-amc12": {
      kind: "example", slug: "2012-amc-10a-13",
      title: "Weights that double",
      solution: String.raw`__The weights.__ With the numbers taken in the order $p,q,r,s,t$, the result is
$$\frac p{16}+\frac q{16}+\frac r8+\frac s4+\frac t2.$$
__Rearrangement.__ The weights $\frac1{16},\frac1{16},\frac18,\frac14,\frac12$ are fixed, and the numbers $1,\dots,5$ are matched to them in any order. The largest result matches them alike, the smallest oppositely:
$$\begin{aligned}\text{largest}&=\tfrac{1+2}{16}+\tfrac38+\tfrac44+\tfrac52=\tfrac{65}{16},\\\text{smallest}&=\tfrac{5+4}{16}+\tfrac38+\tfrac24+\tfrac12=\tfrac{31}{16}.\end{aligned}$$
The difference is $\frac{34}{16}=\frac{17}8$: choice (C).`
    },
    "p-cheb": {
      kind: "practice",
      problem: String.raw`Real numbers satisfy $a\ge b\ge c$, $x\ge y\ge z$, $a+b+c=9$ and $x+y+z=6$. Find the smallest possible value of $ax+by+cz$.`,
      answer: "18", prompt: "Enter the smallest value.",
      solution: String.raw`By {{ref:thm-cheb}}, $3(ax+by+cz)\ge(a+b+c)(x+y+z)=54$, so $ax+by+cz\ge18$, with equality at $a=b=c=3$, $x=y=z=2$.`
    },
    "pp-cubes": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $a^3+b^3+c^3\ge a^2b+b^2c+c^2a$ for positive $a,b,c$.`,
      solution: String.raw`The lists $(a^2,b^2,c^2)$ and $(a,b,c)$ are ordered alike, because squaring preserves order for positive numbers. So by {{ref:thm-rearr}}, $a^2\cdot a+b^2\cdot b+c^2\cdot c$, which pairs them alike, is at least $a^2\cdot b+b^2\cdot c+c^2\cdot a$, which pairs them in another order.`
    },
    "pp-nes3": {
      kind: "practice", proof: true,
      problem: String.raw`Prove Nesbitt's inequality (A2.11.4) a third time, by {{ref:thm-rearr}}.`,
      solution: String.raw`The lists $(a,b,c)$ and $\left(\frac1{b+c},\frac1{c+a},\frac1{a+b}\right)$ are ordered alike: a larger $a$ makes $b+c=s-a$ smaller, where $s=a+b+c$. Let $S$ be the Nesbitt sum, which pairs the lists alike. By {{ref:thm-rearr}}, $S$ is at least each of the two sums obtained by shifting the second list cyclically:
$$\begin{gathered}S\ge\frac b{b+c}+\frac c{c+a}+\frac a{a+b},\\S\ge\frac c{b+c}+\frac a{c+a}+\frac b{a+b}.\end{gathered}$$
Adding, $2S\ge\frac{b+c}{b+c}+\frac{c+a}{c+a}+\frac{a+b}{a+b}=3$, so $S\ge\frac32$.`
    },
    "c-choose": {
      kind: "checkpoint",
      q: String.raw`Find the smallest value of $x^2+y^2+z^2$ for real numbers with $x+2y+3z=14$.`,
      answer: "14",
      solution: String.raw`A linear expression is fixed and a sum of squares is to be bounded: Cauchy–Schwarz. $14^2\le\left(1+4+9\right)\left(x^2+y^2+z^2\right)$, so $x^2+y^2+z^2\ge14$, with equality at $(x,y,z)=(1,2,3)$.`
    },
    "ex-pumac25": {
      kind: "example", slug: "2025-pumac-division-a-algebra-3",
      title: "Two tools in turn",
      solution: String.raw`__Cauchy–Schwarz for the numerator.__ Let $r=\sqrt{2x^2+3y^2}$. Writing $-2x+6y=\left(-\sqrt2\right)\left(\sqrt2x\right)+\left(2\sqrt3\right)\left(\sqrt3y\right)$,
$$-2x+6y\le\sqrt{2+12}\cdot r=\sqrt{14}\,r.$$
__AM–GM for the denominator.__ $1+2x^2+3y^2=1+r^2\ge2r$. So when the numerator is positive,
$$\frac{-2x+6y}{1+2x^2+3y^2}\le\frac{\sqrt{14}\,r}{1+r^2}\le\frac{\sqrt{14}}2,$$
and when it is not, the fraction is at most $0$.

__One equality point.__ The first step needs $\left(\sqrt2x,\sqrt3y\right)$ to be a positive multiple of $\left(-\sqrt2,2\sqrt3\right)$, so $x=-t$, $y=2t$ with $t>0$; the second needs $r=1$, so $14t^2=1$. At $t=\frac1{\sqrt{14}}$ both hold, and the value is $\frac{\sqrt{14}}2$.`
    },
    "ex-hmmt13": {
      kind: "example", slug: "2013-hmmt-november-general-7",
      title: "Finding the split from the equality case",
      solution: String.raw`__Guess the equality point.__ The inequality is symmetric under $a\leftrightarrow d$, $b\leftrightarrow c$, so try $a=d$ and $b=c$. Then it reads $2a^2-2ab+2b^2\ge\lambda b^2$. For fixed $b$ the left side is smallest at $a=\frac b2$, where it is $\frac32b^2$, so $\lambda\le\frac32$. At $a=1$, $b=2$, for example, the inequality reads $10\ge4+4\lambda$: the point $(1,2,2,1)$ is where $\lambda=\frac32$ would be an equality.

__Split to match it.__ To have equality at $(1,2,2,1)$, pair $a^2$ with a quarter of $b^2$, and $d^2$ with a quarter of $c^2$:
$$\begin{gathered}a^2+\tfrac14b^2\ge ab,\qquad d^2+\tfrac14c^2\ge cd,\\\tfrac34\left(b^2+c^2\right)\ge\tfrac32bc.\end{gathered}$$
Each is a square ($\left(a-\frac b2\right)^2\ge0$ and so on), and all three are equalities at $(1,2,2,1)$. Adding them gives the inequality with $\lambda=\frac32$. So the largest $\lambda$ is $\frac32$.

__Why the split matters.__ Splitting $b^2$ and $c^2$ evenly, $a^2+\frac12b^2\ge\sqrt2ab$ has the wrong coefficient on $ab$; the coefficients are forced by asking for one common equality point.`
    },
    "ex-smt14": {
      kind: "example", slug: "2014-smt-algebra-6",
      title: "An equality point that is not allowed",
      solution: String.raw`__Reduce.__ Let $a=x-y>0$ and $b=y-z>0$; then $x-z=a+b=s$ and $ab\,s=17$. The expression is
$$\frac1a+\frac1b+\frac1s=\frac{a+b}{ab}+\frac1s=\frac{s^2}{17}+\frac1s.$$
__The tempting bound.__ AM–GM on $\frac{s^2}{17},\frac1{2s},\frac1{2s}$ gives a minimum at $\frac{s^2}{17}=\frac1{2s}$, that is, $s^3=\frac{17}2$. But $s$ is not free: $ab\le\frac{s^2}4$ gives $\frac{17}s\le\frac{s^2}4$, so $s^3\ge68$. The point $s^3=\frac{17}2$ is not allowed, and that bound is not attained.

__The actual minimum.__ For $68^{1/3}\le t<s$,
$$\begin{aligned}&\left(\frac{s^2}{17}+\frac1s\right)-\left(\frac{t^2}{17}+\frac1t\right)\\&\quad=(s-t)\left(\frac{s+t}{17}-\frac1{st}\right)>0,\end{aligned}$$
since $(s+t)st>2\cdot68>17$. So the expression increases, and its minimum is at $s^3=68$, where $a=b$:
$$\frac{s^2}{17}+\frac1s=\frac{\frac{s^3}{17}+1}s=\frac5{\sqrt[3]{68}}.$$`
    },
    "p-gmy25": {
      kind: "practice", slug: "2025-girls-in-math-at-yale-individual-10",
      answer: "488", prompt: "Enter the minimum.",
      solution: String.raw`The first three terms of $f$ form a square: $x^4-2x^3+x^2=x^2(x-1)^2$. Dropping it, $f(x)\ge128-8x$, with equality exactly when $x=0$ or $x=1$. So the sum is at least $4\cdot128-8\cdot3=488$, and $(1,1,1,0)$ attains it: its sum is $3$, and each entry is $0$ or $1$.`
    },
    "p-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-22",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $u=\sqrt{x-1}$, $v=\sqrt{y-2}$, $w=\sqrt{z-3}$, so $x+y+z=u^2+v^2+w^2+6$. The equation becomes $u^2-2u+v^2-4v+w^2-6w+14=0$, that is,
$$(u-1)^2+(v-2)^2+(w-3)^2=0.$$
So $u=1$, $v=2$, $w=3$: $x=2$, $y=6$, $z=12$, the only solution, and $x+2y+3z=50$: choice (E).`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-algebra-3",
      answer: "810", prompt: "Enter the maximum.",
      solution: String.raw`Let $u_i=\frac{x_i}i\ge0$, so $\sum u_i\le9$ and the target is $\sum iu_i^2\le10\sum u_i^2\le10\left(\sum u_i\right)^2\le810$, using $\sum u_i^2\le\left(\sum u_i\right)^2$ for nonnegative numbers. Equality: $u_{10}=9$ and the others $0$, that is, $x_{10}=90$. A sum of squares with a fixed sum is smallest when the terms are equal (Cauchy–Schwarz) but largest when one term takes everything.`
    },
    "r-ahsme51": {
      kind: "practice", slug: "1951-ahsme-32",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The angle at $C$ is right, so $AC^2+BC^2=AB^2$ ({{ref:fig:semicircle51}}), and $(AC+BC)^2\le2\left(AC^2+BC^2\right)=2AB^2$. So $AC+BC\le AB\sqrt2$: choice (D).

{{fig:semicircle51}}`
    },
    "r-lin": {
      kind: "practice",
      problem: String.raw`Find the largest value of $2x+3y+6z$ for real numbers with $x^2+y^2+z^2=1$.`,
      answer: "7", prompt: "Enter the largest value.",
      solution: String.raw`$(2x+3y+6z)^2\le(4+9+36)\left(x^2+y^2+z^2\right)=49$, with equality at $(x,y,z)=\frac17(2,3,6)$. The largest value is $7$.`
    },
    "r-pow": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $2x+\dfrac1{x^2}$ for $x>0$.`,
      answer: "3", prompt: "Enter the smallest value.",
      solution: String.raw`Split $2x$ into $x+x$: the three terms $x$, $x$, $\frac1{x^2}$ have product $1$, so the sum is at least $3$, with equality at $x=1$.`
    },
    "r-pumac19": {
      kind: "practice", slug: "2019-pumac-division-b-algebra-3",
      answer: "16", prompt: "Enter the maximum.",
      solution: String.raw`With $u=\log x$, $v=\log y$, the condition is $u^2+v^2=2u+2v$, that is, $(u-1)^2+(v-1)^2=2$. By the quadratic-mean form, $\lvert(u-1)+(v-1)\rvert\le\sqrt{2\cdot2}=2$, so $0\le u+v\le4$, and $(\log xy)^2=(u+v)^2\le16$, with equality at $u=v=2$ ($x=y=100$).`
    },
    "r-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-algebra-3",
      answer: "16", prompt: "Enter $p+q$.",
      solution: String.raw`Let the common value of the logarithms be $t$: $3a=8^t$, $3b=27^t$, $3c=125^t$ and $a+b+c=30^t$. So $2^{3t}+3^{3t}+5^{3t}=3\cdot30^t$: the arithmetic mean of $2^{3t},3^{3t},5^{3t}$ equals their geometric mean $30^t$. By AM–GM's equality case $2^t=3^t=5^t$, so $t=0$ and $a=b=c=\frac13$. The only triple gives $a+3b+9c=\frac{13}3$, and $p+q=16$.`
    },
    "r-utah17": {
      kind: "practice", slug: "2017-utah-state-math-contest-junior-19",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Expanding, $4\left(x^2+y^2+z^2\right)-(x+y+z)^2=(x-y)^2+(y-z)^2+(z-x)^2+\left(x^2+y^2+z^2\right)$. For distinct integers the three differences are nonzero, and the largest is at least $2$, so the first sum is at least $1+1+4=6$; at most one of $x,y,z$ is $0$, so the second is at least $0+1+1=2$. The total is at least $8$, reached at $(-1,0,1)$: choice (a).`
    },
    "r-umd17": {
      kind: "practice", slug: "2017-umd-hsmc-part-i-18",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each $x^2\le1$, so $x^4\le x^2$, and similarly for the others. The two sums are equal, so every $x^4=x^2$: each square is $0$ or $1$, and since they add up to $1$, exactly one of the numbers is $\pm1$ and the others are $0$. The largest sum is $1$: choice (A). (Cauchy–Schwarz alone gives only $x+y+z+w\le2$, which is not attained here.)`
    },
    "r-smt11": {
      kind: "practice", slug: "2011-smt-algebra-6",
      answer: "8045/2012", prompt: "Enter a fraction.",
      solution: String.raw`As in {{ref:ex-lehigh19}}: the other $2010$ numbers have sum $2012-x$ and reciprocal sum $2012-\frac1x$, so $\left(2012-x\right)\left(2012-\frac1x\right)\ge2010^2$. Expanding, $2012\left(x+\frac1x\right)\le2012^2+1-2010^2=8045$, so $x+\frac1x\le\frac{8045}{2012}$, with equality when the other numbers are equal.`
    },
    "r-sq": {
      kind: "practice",
      hints: [String.raw`What is the sum of the two quantities being squared, and how small can it be?`],
      problem: String.raw`Positive numbers $x$ and $y$ satisfy $x+y=1$. Find the smallest value of $\left(x+\dfrac1y\right)^2+\left(y+\dfrac1x\right)^2$.`,
      answer: "25/2", prompt: "Enter a fraction.",
      solution: String.raw`By the quadratic-mean form, the sum is at least $\frac12\left(x+y+\frac1x+\frac1y\right)^2=\frac12\left(1+\frac1x+\frac1y\right)^2$. By the Engel form, $\frac1x+\frac1y\ge\frac4{x+y}=4$. So the sum is at least $\frac{25}2$, and both steps are equalities at $x=y=\frac12$.`
    },
    "r-umd22": {
      kind: "practice", slug: "2022-umd-hsmc-part-i-24",
      hints: [String.raw`Which combination of the first two equations has a sign you can control?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(a-d)^2+(b+c)^2=a^2+b^2+c^2+d^2-2(ad-bc)=2-2=0$, so $d=a$ and $c=-b$. The third equation becomes $5a-b=5$, and $a^2+b^2=1$ gives $a^2+(5a-5)^2=1$, that is, $13a^2-25a+12=0$, so $a=1$ or $a=\frac{12}{13}$. The smaller is $\frac{12}{13}$, and $m+n=25$: choice (C).`
    },
    "rp-cs": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\left(a^2+b^2+c^2\right)^2\le(a+b+c)\left(a^3+b^3+c^3\right)$ for positive $a,b,c$.`,
      solution: String.raw`Apply {{ref:thm-cs}} to the lists $\left(\sqrt a,\sqrt b,\sqrt c\right)$ and $\left(\sqrt{a^3},\sqrt{b^3},\sqrt{c^3}\right)$: the sum of products is $a^2+b^2+c^2$. Equality needs the lists proportional, that is, $a=b=c$.`
    },
    "rp-cheb": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $(a+b+c)\left(a^2+b^2+c^2\right)\le3\left(a^3+b^3+c^3\right)$ for positive $a,b,c$.`,
      solution: String.raw`The lists $(a,b,c)$ and $(a^2,b^2,c^2)$ are ordered alike, so by {{ref:thm-cheb}}, $3\left(a\cdot a^2+b\cdot b^2+c\cdot c^2\right)\ge(a+b+c)\left(a^2+b^2+c^2\right)$.`
    },
    "ch-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-algebra-7",
      hints: [String.raw`How small can $x^3$ be, compared with a linear function of $x$? Can the two be made to touch at a point of your choice?`, String.raw`Where must the three touching points be, for the linear parts to combine into a multiple of $2x+y+3z$, with equality at a point of the surface?`],
      answer: "35", prompt: "Enter $k^n+n$.",
      solution: String.raw`__Tangent bounds.__ For $t>0$, AM–GM on $u^3,t^3,t^3$ gives $u^3+2t^3\ge3t^2u$, with equality at $u=t$. With values $a,b,c$ for $x,y,z$:
$$\begin{aligned}&x^3+2y^3+6z^3\\&\quad\ge3a^2x+6b^2y+18c^2z-2\left(a^3+2b^3+6c^3\right).\end{aligned}$$
__Choose the values.__ Take $3a^2=2\mu$, $6b^2=\mu$, $18c^2=3\mu$, so that the linear part is $\mu(2x+y+3z)$, and choose $\mu$ so that $a^3+2b^3+6c^3=1$, so that equality happens on the surface. Then
$$1\ge\mu(2x+y+3z)-2,\qquad 2x+y+3z\le\frac3\mu,$$
with equality at $(x,y,z)=(a,b,c)$.

__Compute $\mu$.__ $a=\sqrt{\frac{2\mu}3}$ and $b=c=\sqrt{\frac\mu6}$, so $a^3+2b^3+6c^3=\mu^{3/2}\left[\left(\frac23\right)^{3/2}+8\left(\frac16\right)^{3/2}\right]=\mu^{3/2}\cdot\frac{4\sqrt2}{3\sqrt3}$. Setting this to $1$ gives $\mu^3=\frac{27}{32}$, so $k=\frac3\mu=\sqrt[3]{32}=2^{5/3}$. Then $k$ and $k^2=2^{10/3}$ are not integers and $k^3=32$, so $n=3$ and $k^n+n=35$.`
    },
    "ch-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-algebra-4",
      hints: [String.raw`If the roots are $\frac rq$, $r$, $rq$, how much of $\lvert p(-1)\rvert$ is determined by $r$ and the sum $10$?`],
      answer: "2224", prompt: "Enter $m+n$.",
      solution: String.raw`__One variable.__ Let the roots be $\frac rq$, $r$, $rq$ with $r,q>0$; their sum is $r\left(q+1+\frac1q\right)=10$. Since $p(x)=(x-\frac rq)(x-r)(x-rq)$,
$$\begin{aligned}\lvert p(-1)\rvert&=\left(1+\tfrac rq\right)(1+r)(1+rq)\\&=1+10+10r+r^3,\end{aligned}$$
because the pairwise products add up to $\frac{r^2}q+r^2q+r^2=r\cdot10$ and the product of the roots is $r^3$.

Now $q+\frac1q\ge2$, so $10\ge3r$ and $r\le\frac{10}3$; the expression increases with $r$. At $q=1$ (a triple root $\frac{10}3$), $\lvert p(-1)\rvert=11+\frac{100}3+\frac{1{,}000}{27}=\frac{2{,}197}{27}$, and $m+n=2{,}224$.`
    },
    "ch-cmimc16": {
      kind: "practice", slug: "2016-cmimc-algebra-7",
      hints: [String.raw`What do the three equations say together about the pairwise products, and so about $a^2+b^2+c^2+d^2$ in terms of $s=a+b+c+d$?`],
      answer: "214", prompt: "Enter the smallest value.",
      solution: String.raw`__The sum of squares.__ Each product such as $(a+b)(c+d)$ contains four of the six pairwise products, and the three products together contain each pair twice. So the pairwise products add up to $\frac{143+150+169}2=231$, and with $s=a+b+c+d$, $a^2+b^2+c^2+d^2=s^2-462$.

__The least $s$.__ $(a+d)(b+c)=169$ and $(a+d)+(b+c)=s$, so by AM–GM $169\le\frac{s^2}4$ and $s\ge26$.

__It is attained.__ At $s=26$: $a+d=b+c=13$; $a+b=13+\sqrt{26}$ and $c+d=13-\sqrt{26}$ (product $169-26=143$); $a+c=13+\sqrt{19}$ and $b+d=13-\sqrt{19}$ (product $150$). Solving, $a=\frac{13+\sqrt{26}+\sqrt{19}}2$, $b=\frac{13+\sqrt{26}-\sqrt{19}}2$, $c=\frac{13-\sqrt{26}+\sqrt{19}}2$, $d=\frac{13-\sqrt{26}-\sqrt{19}}2$, all positive since $\sqrt{26}+\sqrt{19}<6+5=11<13$. So the minimum is $676-462=214$.`
    },
    "ch-smt11a": {
      kind: "practice", slug: "2011-smt-advanced-8",
      hints: [String.raw`What is the product of the four terms $a_ib_ic_i$, whatever the permutations?`],
      answer: "44", prompt: "Enter the minimum.",
      solution: String.raw`__A bound.__ The product of the four terms is $(1\cdot2\cdot3\cdot4)^3=13{,}824$, whatever the permutations. By AM–GM the sum is at least $4\sqrt[4]{13{,}824}$, and $13{,}824>10.75^4\approx13{,}355$, so the sum exceeds $43$. It is an integer, so it is at least $44$.

__A construction.__ The triples $(1,2,4)$, $(2,3,2)$, $(3,4,1)$, $(4,1,3)$ use each of $1,2,3,4$ once in each position, and their products are $8,12,12,12$, adding up to $44$. So the minimum is $44$.

The products cannot all be equal, since $13{,}824$ is not a fourth power; the construction makes them as nearly equal as the integers allow.`
    },
    "ch-smt11g": {
      kind: "practice", slug: "2011-smt-general-25",
      hints: [String.raw`Is there a constant $k$ with $ab+bc+cd\le k\left(a^2+b^2+c^2+d^2\right)$ for all reals, and equality possible?`, String.raw`Each of $ab$, $bc$, $cd$ is at most a weighted sum of two squares. Which weights make the four squares' coefficients equal?`],
      answer: "(sqrt(5)+1)/4", prompt: "Enter the exact value.",
      solution: String.raw`__The bounds.__ For $k>0$, $ka^2+\frac{b^2}{4k}-ab=\left(\sqrt ka-\frac b{2\sqrt k}\right)^2\ge0$. So
$$\begin{gathered}ab\le ka^2+\tfrac{b^2}{4k},\qquad bc\le\tfrac{b^2+c^2}2,\\cd\le\tfrac{c^2}{4k}+kd^2.\end{gathered}$$
Adding, the coefficients of $a^2$ and $d^2$ are $k$, and those of $b^2$ and $c^2$ are $\frac1{4k}+\frac12$.

__Choose $k$.__ They are equal when $4k^2-2k-1=0$, that is, $k=\frac{1+\sqrt5}4$. Then $ab+bc+cd\le k\left(a^2+b^2+c^2+d^2\right)$.

The three bounds are equalities when $b=2ka$, $c=b$ and $c=2kd$: for example $(a,b,c,d)=(1,2k,2k,1)$. So the maximum is $\frac{\sqrt5+1}4$.`
    },
    "ch-smt24": {
      kind: "practice", slug: "2024-smt-algebra-8",
      hints: [String.raw`How can $\sum a_i^2$ be written as a sum of products, one factor of each involving $c_ia_i^3$?`, String.raw`What is left to bound after that, and what does $\sum a_i^2=1$ say about it?`],
      answer: "4sqrt(30)/5", prompt: "Enter the exact value.",
      solution: String.raw`Let $(c_1,c_2,c_3,c_4)=(6,8,12,24)$ and $T=\sum c_ia_i^3$.

__Two Cauchy–Schwarz steps.__ With the lists $\left(\sqrt{c_ia_i^3}\right)$ and $\left(\sqrt{a_i/c_i}\right)$,
$$1=\left(\sum a_i^2\right)^2\le T\sum\frac{a_i}{c_i},$$
and with the lists $(a_i)$ and $\left(\frac1{c_i}\right)$,
$$\begin{aligned}\sum\frac{a_i}{c_i}&\le\sqrt{\sum a_i^2}\sqrt{\sum\frac1{c_i^2}}\\&=\sqrt{\frac{16+9+4+1}{576}}=\frac{\sqrt{30}}{24}.\end{aligned}$$
So $T\ge\frac{24}{\sqrt{30}}=\frac{4\sqrt{30}}5$.

For equality, the second step needs $a_i$ proportional to $\frac1{c_i}$, that is, to $(4,3,2,1)$; with $\sum a_i^2=1$, $a_i=\frac{(4,3,2,1)_i}{\sqrt{30}}$. Then $c_ia_i^2$ is the same for every $i$, which is the first step's equality case too. The value is $\frac{6\cdot64+8\cdot27+12\cdot8+24}{30\sqrt{30}}=\frac{24}{\sqrt{30}}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-lin", "r-pow", "r-ahsme51", "r-pumac19", "r-pumac17", "r-utah17", "r-umd17", "r-smt11", "r-sq", "r-umd22", "rp-cs", "rp-cheb"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac21", "ch-cmimc16", "ch-pumac14", "ch-smt11a", "ch-smt11g", "ch-smt24"] },
  marks: { hard: ["ch-cmimc16", "ch-smt11a", "ch-smt24"], veryHard: ["ch-smt11g"] }
};
