// New curriculum, Algebra II, Chapter A2.11: Inequality of Arithmetic and Geometric Means (algebra-2/A2.11).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.11.md (batch plan:
// curriculum/batches/B9-sequences-and-inequalities.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_11.py; the figure by figures/a2_11.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.11"] = {
  title: "Inequality of Arithmetic and Geometric Means",
  opening: {
    body: String.raw`A farmer has $20$ meters of fence for a rectangular pen. Which shape encloses the most ground?

{{item:open-pen}}

The square won, and completing the square showed why. This chapter turns that observation into a tool: when a sum is fixed, a product is largest when its factors are equal, and when a product is fixed, a sum is smallest when its terms are equal. The tool is the __inequality of arithmetic and geometric means__ (AM–GM). It needs no calculus, it works for any number of terms, and every bound in the later books cites it. The art is in the rewriting: shifting a variable, splitting a term, or pairing factors so that something is constant, and then checking that the equality case can really happen.

### What you need

- Inequalities, sign analysis and vertex-form bounds (A1.8).
- Square roots and $n$th roots, and the monotonicity of powers (A1.4, A2.2).
- Two-term inequalities from a square or a discriminant (A2.6.4).
- Induction (A2.9.2).`
  },
  sections: {
    "A2.11.1": {
      body: String.raw`{{item:c-two}}

Try a few more pairs.

| $a$ | $b$ | $\frac{a+b}2$ | $\sqrt{ab}$ | Difference |
|---|---|---|---|---|
| $2$ | $18$ | $10$ | $6$ | $4$ |
| $1$ | $16$ | $8.5$ | $4$ | $4.5$ |
| $4$ | $9$ | $6.5$ | $6$ | $0.5$ |
| $5$ | $5$ | $5$ | $5$ | $0$ |

The average is never the smaller of the two, and the gap closes only when the numbers are equal. The checkpoint's solution suggests why: there the gap was half the square of $\sqrt{18}-\sqrt2$, and a square is never negative. The same holds in every row: $\frac12\left(\sqrt{16}-\sqrt1\right)^2=4.5$ and $\frac12\left(\sqrt9-\sqrt4\right)^2=0.5$.

:::definition def-means | Arithmetic and geometric means | ; arithmetic mean
The __arithmetic mean__ of numbers $a_1,\dots,a_n$ is $\dfrac{a_1+\dots+a_n}n$. The __geometric mean__ of nonnegative numbers $a_1,\dots,a_n$ is $\sqrt[n]{a_1a_2\cdots a_n}$.
:::

:::theorem thm-amgm2 | AM–GM for two numbers | the AM–GM inequality
For nonnegative $a$ and $b$,
$$\frac{a+b}2\ge\sqrt{ab},$$
with equality exactly when $a=b$.
:::

__Proof.__ The difference is a square:
$$\frac{a+b}2-\sqrt{ab}=\frac{\left(\sqrt a-\sqrt b\right)^2}2\ge0,$$
and it is $0$ exactly when $\sqrt a=\sqrt b$, that is, when $a=b$. $\square$

With $a=x^2$ and $b=y^2$ this is $x^2+y^2\ge2xy$, which holds for all real $x,y$, since it is $(x-y)^2\ge0$. The theorem reads two ways. If $a+b=s$ is fixed, then $ab\le\frac{s^2}4$, and the product is largest when $a=b$. If $ab=p$ is fixed, then $a+b\ge2\sqrt p$, and the sum is smallest when $a=b$. In {{ref:open-pen}} the sides add up to $10$, so the area is at most $25$.

{{item:ex-col11}}

### Any number of terms

:::theorem thm-amgm | AM–GM for $n$ numbers | the AM–GM inequality
For nonnegative $a_1,\dots,a_n$,
$$\frac{a_1+\dots+a_n}n\ge\sqrt[n]{a_1a_2\cdots a_n},$$
with equality exactly when $a_1=a_2=\dots=a_n$.
:::

__Proof by smoothing.__ Let $A$ be the arithmetic mean. If some $a_i=0$, the geometric mean is $0$, and the inequality holds, with equality only when every term is $0$. So suppose every term is positive and not all are equal. Then some term $m$ is below $A$ and some term $M$ is above it. Replace $m$ by $A$ and $M$ by $M+m-A$, which is positive. The sum, and so the mean, is unchanged, and the product of these two terms grows:
$$A(M+m-A)-Mm=(M-A)(A-m)>0.$$
Each replacement makes one more term equal to $A$, so after at most $n-1$ replacements every term is $A$ and the product is $A^n$. The product only grew along the way, so $a_1\cdots a_n<A^n$, and taking $n$th roots (A2.2), the geometric mean is less than $A$. $\square$

__A second proof__, due to Cauchy, uses induction in an unusual order. The two-term case gives four terms:
$$\begin{aligned}\sqrt[4]{abcd}&=\sqrt{\sqrt{ab}\,\sqrt{cd}}\le\frac{\sqrt{ab}+\sqrt{cd}}2\\&\le\frac{\frac{a+b}2+\frac{c+d}2}2=\frac{a+b+c+d}4,\end{aligned}$$
and doubling again and again gives every power of $2$. To go down from $n$ terms to $n-1$, add the mean $A$ of the $n-1$ numbers as an $n$th term: the $n$-term case gives $A\ge\sqrt[n]{a_1\cdots a_{n-1}A}$, that is, $A^{n-1}\ge a_1\cdots a_{n-1}$. Every $n$ lies below some power of $2$, so every case is covered. $\square$

The equality case is often the whole problem.

{{item:ex-mbmt23}}

### Practice

{{item:p-umd05}}

{{item:p-ahsme51}}

{{item:p-col17}}

{{item:pp-cubes}}`
    },
    "A2.11.2": {
      body: String.raw`Two more averages appear in problems about rates and about squares.

{{item:c-means}}

:::definition def-hm | Harmonic and quadratic means | ; harmonic mean
For positive $a_1,\dots,a_n$, the __harmonic mean__ is the reciprocal of the mean of the reciprocals, $\dfrac n{\frac1{a_1}+\dots+\frac1{a_n}}$; for two numbers it is $\dfrac{2ab}{a+b}$. The __quadratic mean__ (root mean square) is $\sqrt{\dfrac{a_1^2+\dots+a_n^2}n}$.
:::

:::theorem thm-chain | The chain of means | the mean inequality chain
For positive $a_1,\dots,a_n$,
$$HM\le GM\le AM\le QM,$$
and each inequality is an equality exactly when all the numbers are equal.
:::

__Proof.__ $GM\le AM$ is {{ref:thm-amgm}}. For $HM\le GM$, apply it to the reciprocals:
$$\frac{\frac1{a_1}+\dots+\frac1{a_n}}n\ge\sqrt[n]{\frac1{a_1\cdots a_n}}=\frac1{GM},$$
and take reciprocals of both sides. For $AM\le QM$, let $A$ be the arithmetic mean; then
$$\begin{aligned}0\le\sum_{i=1}^n(a_i-A)^2&=\sum a_i^2-2A\sum a_i+nA^2\\&=\sum a_i^2-nA^2,\end{aligned}$$
so $A^2\le\frac1n\sum a_i^2$, with equality exactly when every $a_i=A$. $\square$

__A picture for two numbers.__ In {{ref:fig:means}}, the diameter $AB$ is split at $C$ into $AC=a$ and $CB=b$. The radius $OD$ is $\frac{a+b}2$. The half-chord $CD$ perpendicular to $AB$ satisfies $CD^2=AC\cdot CB$ (the angle at $D$ is right, Thales' theorem), so $CD=\sqrt{ab}$. Dropping the perpendicular $CE$ to $OD$, the right triangle $OCD$ with altitude $CE$ gives $CD^2=DE\cdot DO$, so $DE=\frac{2ab}{a+b}$. Finally $OF$ is the radius perpendicular to $AB$, and $CF=\sqrt{\left(\frac{a-b}2\right)^2+\left(\frac{a+b}2\right)^2}=\sqrt{\frac{a^2+b^2}2}$. Each mean is a leg of a right triangle whose hypotenuse is the next: $DE\le CD\le OD=OF\le CF$.

{{fig:means}}

{{item:ex-ahsme73}}

{{item:ex-ahsme68}}

### Practice

{{item:p-lehigh07}}

{{item:p-ahsme52}}

{{item:p-ahsme64}}

{{item:p-col18b}}`
    },
    "A2.11.3": {
      body: String.raw`{{item:c-x9}}

:::theorem thm-opt | Fixed sum, fixed product | ; maximum product with fixed sum
Let $a_1,\dots,a_n\ge0$.

1. If $a_1+\dots+a_n=s$, then $a_1\cdots a_n\le\left(\frac sn\right)^n$, with equality only when every $a_i=\frac sn$.
2. If $a_1\cdots a_n=p>0$, then $a_1+\dots+a_n\ge n\sqrt[n]p$, with equality only when every $a_i=\sqrt[n]p$.
:::

__Proof.__ Both are {{ref:thm-amgm}}, solved for the product or for the sum. $\square$

The theorem applies only when the sum or the product is a constant, and the bound is the answer only when the equality case is possible. So an optimization by AM–GM has three steps.

1. __Make something constant.__ Shift the variable, split a term into equal parts, or multiply terms by constants, until the terms add up or multiply to a number.
2. __Check the signs.__ AM–GM needs nonnegative terms.
3. __Check equality.__ Find where the terms are equal, and check that this point lies in the domain. If it does not, the bound is not attained, and another argument is needed.

{{item:c-split}}

{{item:ex-ahsme65}}

{{item:ex-utah20}}

{{item:ex-smt22}}

### When equality cannot happen

{{item:ex-domain}}

When the variables must be integers, equality may also be impossible. Then the parts should be as nearly equal as the integers allow: if two parts differ by $2$ or more, moving $1$ from the larger part $M$ to the smaller part $m$ increases their product, since $(m+1)(M-1)-mM=M-m-1>0$.

### Practice

{{item:p-umd08}}

{{item:p-amc16}}

{{item:p-gmy26}}

{{item:p-aime08}}

{{item:p-ahsme58}}

{{item:p-cmimc16}}`
    },
    "A2.11.4": {
      body: String.raw`AM–GM also proves inequalities that hold for every choice of the variables. The usual method is to write down several AM–GMs, each with its own equality case, and add or multiply them.

{{item:c-nes}}

{{item:ex-sq}}

{{item:ex-8abc}}

### Equality cases must agree

Adding two inequalities gives an inequality, but its equality case needs equality in both at the same point. From $x^2+1\ge2x$ (equality at $x=1$) and $x^2+4\ge4x$ (equality at $x=2$), adding gives $2x^2+5\ge6x$. That is true, but no $x$ makes it an equality: in fact $2x^2-6x+5=2\left(x-\frac32\right)^2+\frac12\ge\frac12$. A bound obtained by adding AM–GMs is the minimum only if one point is the equality case of every one of them.

### Choosing the AM–GMs

In {{ref:ex-sq}} the right AM–GMs were easy to see, because each term on the right was the geometric mean of two squares on the left. When the terms have different shapes, the exponents decide. Write each term of the smaller side as a geometric mean of terms of the larger side with the same total degree; its exponents must be the average of theirs.

{{item:ex-weights}}

### Nesbitt's inequality

:::theorem thm-nesbitt | Nesbitt's inequality | Nesbitt's inequality
For positive $a,b,c$,
$$\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\ge\frac32,$$
with equality exactly when $a=b=c$.
:::

__Proof.__ Substitute $x=b+c$, $y=c+a$, $z=a+b$. Then $a=\frac{y+z-x}2$, and similarly for $b$ and $c$, so the sum is
$$\frac12\left[\left(\frac yx+\frac xy\right)+\left(\frac zx+\frac xz\right)+\left(\frac zy+\frac yz\right)-3\right].$$
Each sum in parentheses is at least $2$ by {{ref:thm-amgm2}}, so the sum is at least $\frac12(6-3)=\frac32$. Equality needs $x=y=z$, that is, $a=b=c$. $\square$

The substitution turned denominators that are sums into single letters, and then each pair $\frac yx+\frac xy$ had a constant product.

{{item:ex-col18}}

__When AM–GM is not enough.__ Each AM–GM is an equality only when its terms are equal, so a sum of AM–GMs is sharp only at points where the right quantities coincide. Some true inequalities are sharp elsewhere as well. Schur's inequality, $a(a-b)(a-c)+b(b-c)(b-a)+c(c-a)(c-b)\ge0$ for nonnegative $a,b,c$, is an equality at $a=b=c$ and also at $a=b$, $c=0$. If it were a sum of AM–GM differences, each of them would have to vanish at $(1,1,0)$ too, so AM–GMs that are equalities only when $a=b=c$ cannot prove it. Chapter A2.12 adds Cauchy–Schwarz, weighted means and rearrangement, and Chapter A3.4 returns to choosing a bound whose equality case is the right one.

### Practice

{{item:pp-cyc}}

{{item:pp-nine}}

{{item:p-col20}}

{{item:pp-weights}}

{{item:p-lehigh16b}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

For nonnegative numbers the arithmetic mean is at least the geometric mean, with equality only when all are equal ({{ref:thm-amgm2}}, {{ref:thm-amgm}}); it is proved by a square for two terms and by smoothing or Cauchy's induction for any number. The harmonic, geometric, arithmetic and quadratic means increase in that order ({{ref:thm-chain}}). A fixed sum caps a product and a fixed product bounds a sum below ({{ref:thm-opt}}), once a rewriting makes something constant and the equality case is checked in the domain. Proofs add or multiply AM–GMs whose equality cases agree; Nesbitt's inequality follows from a substitution ({{ref:thm-nesbitt}}).

### Signals to look for

- A product to maximize, or a sum to minimize: find the constant sum or the constant product.
- $x+\frac cx$, or a rational function whose numerator has degree one more than its denominator: divide, after shifting the variable.
- Terms with different exponents or coefficients: split a term into equal parts so that the product is constant.
- A constraint and a target that are both symmetric: try all variables equal, then prove it.
- An equation that looks like an equality case: AM–GM gives an inequality, and equality forces the values.
- Reciprocals or rates: the harmonic mean, and $HM\le AM$.
- Integers: make the parts as nearly equal as possible.
- The equality point lies outside the domain: AM–GM's bound is not the answer.

### Where this goes next

Chapter A2.12 adds the Cauchy–Schwarz inequality, weighted means and rearrangement. Chapter A3.4 returns to inequalities at the olympiad level: choosing equality cases, tangent-line bounds and Schur's inequality.

### Reference cards

- [[am-gm]] The arithmetic mean is at least the geometric mean, with equality only for equal numbers.
- [[mean-chain]] The harmonic, geometric, arithmetic and quadratic means, in increasing order.
- [[max-product-fixed-sum]] Splitting an integer into parts with the largest product.
- [[nesbitt-inequality]] Nesbitt's inequality for three positive numbers.
- [[smoothing-method]] Moving unequal values together to show where an extreme value occurs.`
  },
  items: {
    "open-pen": {
      kind: "checkpoint",
      q: String.raw`A rectangle has perimeter $20$. What is the largest area it can have?`,
      answer: "25",
      solution: String.raw`If one side is $x$, the other is $10-x$, and the area is $x(10-x)=25-(x-5)^2\le25$, with equality for the square of side $5$.`
    },
    "c-two": {
      kind: "checkpoint",
      q: String.raw`Compute $\dfrac{2+18}2-\sqrt{2\cdot18}$, the arithmetic mean of $2$ and $18$ minus their geometric mean.`,
      answer: "4",
      solution: String.raw`$10-6=4$. Notice that $4=\frac12\left(\sqrt{18}-\sqrt2\right)^2=\frac12\left(2\sqrt2\right)^2$: the difference of the two means is half the square of the difference of the square roots.`
    },
    "ex-col11": {
      kind: "example", slug: "2011-columbus-state-tournament-41",
      title: "Pairing the factors",
      solution: String.raw`__Pair the factors whose constants match the conditions.__ Since $ac=10$,
$$(a+2)(c+5)=ac+5a+2c+10=20+5a+2c.$$
By {{ref:thm-amgm2}}, $5a+2c\ge2\sqrt{10ac}=20$, so $(a+2)(c+5)\ge40$, with equality when $5a=2c$, that is, $a=2$ and $c=5$. In the same way $(b+2)(d+5)\ge40$, with equality at $b=2$, $d=5$.

__Combine.__ $E\ge40\cdot40=1600$, and $a=b=2$, $c=d=5$ attain it: choice (D).

__Why this pairing.__ Pairing $(a+2)(b+2)$ instead would leave $ab$, which is not fixed. The constraint decides how to group.`
    },
    "ex-mbmt23": {
      kind: "example", slug: "2023-mbmt-upper-algebra-8",
      title: "An equation that is an equality case",
      solution: String.raw`Look at the three numbers $2x$, $3y$, $4z$. Their sum is $12$, so their arithmetic mean is $4$; their product is $24xyz=8\cdot3xyz=64$, so their geometric mean is $\sqrt[3]{64}=4$. The two means are equal, and by {{ref:thm-amgm}} that happens only when the three numbers are equal: $2x=3y=4z=4$. So $x=2$, $y=\frac43$, $z=1$, and $x+y+z=\frac{13}3$.

Two equations in three unknowns seemed too few. The inequality supplied the missing information: the data sit exactly at its equality case.`
    },
    "p-umd05": {
      kind: "practice", slug: "2005-umd-hsmc-part-i-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With sides $a,b$ and $ab=3$, each diagonal is $\sqrt{a^2+b^2}\ge\sqrt{2ab}=\sqrt6$, with equality for the square of side $\sqrt3$. The two diagonals add up to at least $2\sqrt6$: choice (B).`
    },
    "p-col17": {
      kind: "practice", slug: "2017-columbus-state-tournament-42",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(a+1)(b+1)=ab+a+b+1=2+a+b\ge2+2\sqrt{ab}=4$, and $(c+3)(d+3)=cd+3(c+d)+9=10+3(c+d)\ge10+6=16$. So $S\ge\frac{4\cdot16}{16}=4$, with equality at $a=b=c=d=1$: choice (D).`
    },
    "p-ahsme51": {
      kind: "practice", slug: "1951-ahsme-43",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`(B) and (C) are {{ref:thm-amgm2}}, and (D) is true because $\frac12(a^2+b^2)-\frac14(a+b)^2=\frac14(a-b)^2>0$. (A) is a rule for inequalities (A1.8). (E) is backwards: with the product fixed, the sum is __least__ when the two quantities are equal, and it has no greatest value ($ab=1$ allows $a=100$, $b=\frac1{100}$). Choice (E).`
    },
    "pp-cubes": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $a^3+b^3+c^3\ge3abc$ for nonnegative $a,b,c$, with equality exactly when $a=b=c$, in two ways: by {{ref:thm-amgm}}, and by the identity $a^3+b^3+c^3-3abc=\frac12(a+b+c)\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$.`,
      solution: String.raw`__By AM–GM.__ Apply {{ref:thm-amgm}} to $a^3,b^3,c^3$: $\frac{a^3+b^3+c^3}3\ge\sqrt[3]{a^3b^3c^3}=abc$, with equality exactly when $a^3=b^3=c^3$, that is, $a=b=c$.

__By the identity.__ First check the identity: $(a-b)^2+(b-c)^2+(c-a)^2=2\left(a^2+b^2+c^2-ab-bc-ca\right)$, and $(a+b+c)\left(a^2+b^2+c^2-ab-bc-ca\right)=a^3+b^3+c^3-3abc$ (expand). For nonnegative $a,b,c$ both factors on the right are nonnegative, so the left side is too. It is $0$ when $a+b+c=0$ (all three are $0$) or when the squares all vanish ($a=b=c$).

The identity proves more: the inequality holds whenever $a+b+c\ge0$, even if some of the numbers are negative.`
    },
    "c-means": {
      kind: "checkpoint",
      q: String.raw`The harmonic mean of $a$ and $b$ is $\dfrac{2ab}{a+b}$. Compute the harmonic mean of $2$ and $8$.`,
      answer: "16/5",
      solution: String.raw`$\frac{2\cdot16}{10}=\frac{16}5=3.2$. For comparison, the geometric mean of $2$ and $8$ is $4$, the arithmetic mean is $5$, and $\sqrt{\frac{4+64}2}=\sqrt{34}\approx5.83$.`
    },
    "ex-ahsme73": {
      kind: "example", slug: "1973-ahsme-27",
      title: "Average speeds",
      solution: String.raw`__Car $A$.__ Over a distance $2d$ it spends $\frac du+\frac dv$ hours, so
$$x=\frac{2d}{\frac du+\frac dv}=\frac{2uv}{u+v},$$
the harmonic mean of the two speeds.

__Car $B$.__ In a time $2t$ it covers $ut+vt$, so $y=\frac{u+v}2$, the arithmetic mean.

__Compare.__ By {{ref:thm-chain}}, $x\le y$, with equality only when $u=v$: choice (A). Car $A$ spends more time at the slower speed, which pulls its average down.`
    },
    "ex-ahsme68": {
      kind: "example", slug: "1968-ahsme-28",
      title: "When the means are far apart",
      solution: String.raw`Let $t=\sqrt{\frac ab}>1$. The condition $\frac{a+b}2=2\sqrt{ab}$, divided by $b$, becomes $t^2+1=4t$, so $t=2+\sqrt3$ and
$$\frac ab=t^2=7+4\sqrt3\approx13.93.$$
The nearest integer is $14$: choice (D). By {{ref:thm-amgm2}} the ratio of the means is $1$ only for equal numbers; a ratio of $2$ needs numbers about $14$ times apart.`
    },
    "p-ahsme52": {
      kind: "practice", slug: "1952-ahsme-45",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-chain}}, for unequal positive numbers $\frac{a+b}2>\sqrt{ab}>\frac{2ab}{a+b}$, with strict inequalities because $a\ne b$. Choice (E).`
    },
    "p-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-8",
      answer: "12", prompt: "Enter $x$.",
      solution: String.raw`$\frac{2\cdot4x}{4+x}=6$ gives $8x=24+6x$, so $x=12$. Check: the reciprocals $\frac14$ and $\frac1{12}$ average $\frac16$.`
    },
    "p-ahsme64": {
      kind: "practice", slug: "1964-ahsme-37",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\text{A.M.}-\text{G.M.}=\frac{\left(\sqrt b-\sqrt a\right)^2}2=\frac{(b-a)^2}{2\left(\sqrt a+\sqrt b\right)^2}$, multiplying top and bottom by $\left(\sqrt b+\sqrt a\right)^2$. Since $b>a$, $\left(\sqrt a+\sqrt b\right)^2>4a$, so the difference is less than $\frac{(b-a)^2}{8a}$: choice (D). (Since $\left(\sqrt a+\sqrt b\right)^2<4b$, it is more than $\frac{(b-a)^2}{8b}$, so (E) is false.)`
    },
    "p-col18b": {
      kind: "practice", slug: "2018-columbus-state-tournament-34",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $E=3^x+3^y+3^z$ and $F=3^{-x}+3^{-y}+3^{-z}$, so $E+F=10$. The harmonic mean of $3^x,3^y,3^z$ is $\frac3F$ and their arithmetic mean is $\frac E3$; by {{ref:thm-chain}}, $\frac3F\le\frac E3$, so $EF\ge9$. Then $E(10-E)\ge9$, that is, $(E-1)(E-9)\le0$, and $1\le E\le9$. Both ends occur: $x=y=z=-1$ gives $E=1$, $F=9$, and $x=y=z=1$ gives $E=9$, $F=1$. The difference is $8$: choice (A).`
    },
    "c-x9": {
      kind: "checkpoint",
      q: String.raw`Find the smallest value of $x+\dfrac9x$ for $x>0$.`,
      answer: "6",
      solution: String.raw`The product $x\cdot\frac9x=9$ is constant, so $x+\frac9x\ge2\sqrt9=6$, with equality when $x=\frac9x$, that is, $x=3$.`
    },
    "c-split": {
      kind: "checkpoint",
      q: String.raw`What is the smallest value of $x^2+\dfrac{16}x$ for $x>0$?`,
      choices: [String.raw`$8$`, String.raw`$8\sqrt[3]4$, at the $x$ where $x^2=\dfrac{16}x$`, String.raw`$12$`, String.raw`There is none: the product $x^2\cdot\dfrac{16}x=16x$ is not constant, so AM–GM gives no bound.`],
      answer: "C",
      solution: String.raw`Split $\frac{16}x$ into $\frac8x+\frac8x$. The three terms $x^2$, $\frac8x$, $\frac8x$ have the constant product $64$, so their sum is at least $3\sqrt[3]{64}=12$, with equality when $x^2=\frac8x$, that is, $x=2$: $4+8=12$.

The tempting $8\sqrt[3]4\approx12.70$ makes the two given terms equal. But for these two terms AM–GM gives $x^2+\frac{16}x\ge2\sqrt{16x}$, a bound that changes with $x$, so its equality case is not the minimum: the value at $x=2$ is smaller. The answer $8$ treats the product as $16$, and a product that is not constant calls for a different split, not for giving up.`
    },
    "ex-ahsme65": {
      kind: "example", slug: "1965-ahsme-34",
      title: "Shift, then divide",
      solution: String.raw`__Shift.__ Let $t=1+x\ge1$. Then $4x^2+8x+13=4t^2+9$, and the expression is
$$\frac{4t^2+9}{6t}=\frac{2t}3+\frac3{2t}.$$
__Constant product.__ $\frac{2t}3\cdot\frac3{2t}=1$, so the sum is at least $2$, with equality when $\frac{2t}3=\frac3{2t}$, that is, $t=\frac32$.

__Domain.__ $t=\frac32$ means $x=\frac12\ge0$, which is allowed. The smallest value is $2$: choice (B).`
    },
    "ex-utah20": {
      kind: "example", slug: "2020-utah-state-math-contest-senior-21",
      title: "Choosing factors with a constant sum",
      solution: String.raw`__The volume.__ With height $h$, the edges give $8x+4h=16$, so $h=4-2x$ and $V=x^2(4-2x)$.

__A constant sum.__ The edge condition says $2x+h=4$, so the three factors of $V=x\cdot x\cdot h$ already have a constant sum: $x+x+h=4$. By {{ref:thm-opt}}, $V=x\cdot x\cdot(4-2x)\le\left(\frac43\right)^3$, with equality when $x=4-2x$, that is, $x=\frac43$ (and then $h=\frac43$: the box is a cube).

So $x=\frac43$ inches: choice (d).`
    },
    "ex-smt22": {
      kind: "example", slug: "2022-smt-algebra-5",
      title: "Splitting a term",
      solution: String.raw`__The target.__ Since $xyz=10$, the expression is $1{,}000-\left(3x^4+12y^2+12z^4\right)$, so we must minimize $3x^4+12y^2+12z^4$.

__Split.__ The product of the three terms is $432x^4y^2z^4$, which is not constant. Split $12y^2$ into two equal halves: the four terms $3x^4$, $6y^2$, $6y^2$, $12z^4$ have product $3\cdot6\cdot6\cdot12\,x^4y^4z^4=1{,}296\cdot10^4$. By {{ref:thm-opt}},
$$3x^4+12y^2+12z^4\ge4\sqrt[4]{1{,}296\cdot10^4}=4\cdot60=240.$$
__Equality.__ All four terms equal $60$: $x^4=20$, $y^2=10$, $z^4=5$. Then $\lvert xyz\rvert=\sqrt[4]{20}\cdot\sqrt{10}\cdot\sqrt[4]5=\sqrt{10}\cdot\sqrt{10}=10$, and positive signs give $xyz=10$. The maximum is $1{,}000-240=760$.

__Why split $y^2$.__ We needed exponents that match: $x^4$ and $z^4$ have exponent $4$, and two copies of $y^2$ make $y^4$.`
    },
    "ex-domain": {
      kind: "example",
      title: "An equality case outside the domain",
      problem: String.raw`Find the smallest value of $x+\dfrac4x$ for $x\ge3$.`,
      solution: String.raw`__AM–GM's bound.__ $x+\frac4x\ge4$, with equality at $x=2$. But $2$ is not allowed, so $4$ is not attained, and the minimum is something larger.

__Monotonicity instead.__ For $3\le x<y$,
$$\left(y+\frac4y\right)-\left(x+\frac4x\right)=(y-x)\left(1-\frac4{xy}\right)>0,$$
since $xy>9>4$. So the function increases on $x\ge3$, and its smallest value is at $x=3$: $3+\frac43=\frac{13}3$.

__The lesson.__ An inequality gives a bound; the bound is the minimum only if it is attained.`
    },
    "p-amc16": {
      kind: "practice", slug: "2016-amc-10b-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`With first term $a$ and ratio $r$ ($0<\lvert r\rvert<1$), $ar=1$ and $S=\frac a{1-r}=\frac1{r(1-r)}$. For $S>0$ we need $r(1-r)>0$, so $0<r<1$. The numbers $r$ and $1-r$ have sum $1$, so $r(1-r)\le\frac14$, and $S\ge4$, with equality at $r=\frac12$ (the series $2+1+\frac12+\cdots$). Choice (E).`
    },
    "p-cmimc16": {
      kind: "practice", slug: "2016-cmimc-algebra-4",
      answer: "50", prompt: "Enter the smallest value.",
      solution: String.raw`The line is $\frac xa+\frac yb=1$ with $a,b>0$ (negative slope), and it passes through $(18,8)$: $\frac{18}a+\frac8b=1$. Multiply $a+b$ by this $1$:
$$\begin{aligned}a+b&=(a+b)\left(\frac{18}a+\frac8b\right)=26+\frac{18b}a+\frac{8a}b\\&\ge26+2\sqrt{144}=50.\end{aligned}$$
Equality needs $\frac{18b}a=\frac{8a}b$, that is, $\frac ba=\frac23$, and then $a=30$, $b=20$, which indeed satisfy $\frac{18}{30}+\frac8{20}=1$. The smallest value is $50$.`
    },
    "p-ahsme58": {
      kind: "practice", slug: "1958-ahsme-46",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $t=x-1\in(-5,0)$, the expression is $\frac{t^2+1}{2t}=\frac12\left(t+\frac1t\right)$. Here $t$ is negative, so write $s=-t>0$: the expression is $-\frac12\left(s+\frac1s\right)\le-1$, with equality at $s=1$, that is, $x=0$, which is in the interval. As $x$ approaches $1$ the expression decreases without bound, so there is no minimum. The answer is a maximum value of $-1$: choice (E). AM–GM needs positive terms; for negative ones, factor out the sign first.`
    },
    "p-aime08": {
      kind: "practice", slug: "2008-aime-ii-3",
      hints: [String.raw`What does each slice do to the sum of the three dimensions?`],
      answer: "729", prompt: "Enter the volume.",
      solution: String.raw`Each slice reduces one dimension by $1$. After ten slices the dimensions add up to $10+13+14-10=27$, whatever the order. By {{ref:thm-opt}} the volume is at most $9^3=729$, with equality for a $9\times9\times9$ block, which is reached by cutting $1$, $4$ and $5$ slices from the three dimensions.`
    },
    "p-umd08": {
      kind: "practice", slug: "2008-umd-hsmc-part-i-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`In a largest product: no part is $1$ (adding it to another part does better); no part is $5$ or more (replacing $k\ge5$ by $2$ and $k-2$ gives $2(k-2)>k$); a $4$ can be written $2+2$ with the same product; and there are at most two $2$'s, since $2+2+2$ can be replaced by $3+3$, and $9>8$. So the parts are $3$'s and at most two $2$'s: $20=6\cdot3+2$, and the product is $3^6\cdot2=1458$. Choice (C). The parts are as nearly equal as possible, and of the best size.`
    },
    "p-gmy26": {
      kind: "practice", slug: "2026-girls-in-math-at-yale-individual-3",
      answer: "240", prompt: "Enter the price in dollars.",
      solution: String.raw`With legs of height $h$ and a tabletop $a\times b$, the wire has length $4h+2a+2b$, and $abh\ge500$ ({{ref:fig:p-gmy26}}). The three terms $4h$, $2a$, $2b$ have product $16abh\ge8{,}000$, so by {{ref:thm-opt}}
$$4h+2a+2b\ge3\sqrt[3]{8{,}000}=60.$$
Equality needs $4h=2a=2b=20$: $h=5$ and $a=b=10$, a volume of exactly $500$. So the wire costs at least $4\cdot60=240$ dollars.

{{fig:p-gmy26}}`
    },
    "c-nes": {
      kind: "checkpoint",
      q: String.raw`Compute $\dfrac a{b+c}+\dfrac b{c+a}+\dfrac c{a+b}$ for $a=1$, $b=2$, $c=3$.`,
      answer: "17/10",
      solution: String.raw`$\frac15+\frac24+\frac33=\frac{2+5+10}{10}=\frac{17}{10}$. For $a=b=c$ the sum is $\frac32$, which is smaller; Section A2.11.4 proves that $\frac32$ is the least value.`
    },
    "ex-sq": {
      kind: "example",
      title: "Adding three AM–GMs",
      problem: String.raw`Prove that $a^2+b^2+c^2\ge ab+bc+ca$ for all real $a,b,c$, with equality exactly when $a=b=c$.`,
      solution: String.raw`By {{ref:thm-amgm2}} in the form $x^2+y^2\ge2xy$:
$$\begin{gathered}a^2+b^2\ge2ab,\\b^2+c^2\ge2bc,\\c^2+a^2\ge2ca.\end{gathered}$$
Adding and halving gives the inequality. Equality needs equality in all three: $a=b$, $b=c$ and $c=a$. All three equality cases are the same point, so the bound is sharp.

Adding $2(ab+bc+ca)$ to both sides gives a useful form: $(a+b+c)^2\ge3(ab+bc+ca)$.`
    },
    "ex-8abc": {
      kind: "example",
      title: "Multiplying three AM–GMs",
      problem: String.raw`Prove that $(a+b)(b+c)(c+a)\ge8abc$ for nonnegative $a,b,c$.`,
      solution: String.raw`By {{ref:thm-amgm2}}, $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$ and $c+a\ge2\sqrt{ca}$. All six sides are nonnegative, so the inequalities can be multiplied:
$$(a+b)(b+c)(c+a)\ge8\sqrt{a^2b^2c^2}=8abc.$$
Equality needs $a=b=c$ (or two of the numbers $0$).

__Why "nonnegative" matters.__ Inequalities can be multiplied only when both sides are nonnegative: $-3<1$ and $-3<1$, but $9>1$.`
    },
    "ex-weights": {
      kind: "example",
      title: "Matching the exponents",
      problem: String.raw`Prove that $a^3+b^3+c^3\ge a^2b+b^2c+c^2a$ for nonnegative $a,b,c$.`,
      solution: String.raw`__One term at a time.__ The left side is made of cubes, so look for cubes whose geometric mean is $a^2b$. In the exponents of $a$, $b$, $c$, the term $a^2b$ is $(2,1,0)$, and that is the average of $(3,0,0)$, $(3,0,0)$ and $(0,3,0)$. So the geometric mean of $a^3$, $a^3$ and $b^3$ is $\sqrt[3]{a^6b^3}=a^2b$, and by {{ref:thm-amgm}}
$$\frac{a^3+a^3+b^3}3\ge a^2b.$$
__The other two, and add.__ In the same way $\frac{2b^3+c^3}3\ge b^2c$ and $\frac{2c^3+a^3}3\ge c^2a$. Adding the three, each cube appears three times on the left, divided by $3$, which gives $a^3+b^3+c^3\ge a^2b+b^2c+c^2a$.

__Equality.__ Each of the three is an equality exactly when its terms are equal, and all three hold together exactly when $a=b=c$. The equality cases agree, so the inequality is sharp.

__Why not the obvious AM–GM.__ The two-term $a^2+b^2\ge2ab$ has degree $2$, while both sides here have degree $3$; no sum of such inequalities can produce cubes. The degree fixes how many terms each AM–GM takes, and the exponents fix how many copies of each.`
    },
    "ex-col18": {
      kind: "example", slug: "2018-columbus-state-tournament-27",
      title: "Nesbitt in disguise",
      solution: String.raw`Let $p=\ln x$, $q=\ln y$, $r=\ln z$; all three are positive, since $x,y,z>1$. By the change of base (A2.3),
$$\log_{xy}z=\frac{\ln z}{\ln(xy)}=\frac r{p+q},$$
and similarly for the other two. So the expression is $\frac r{p+q}+\frac p{q+r}+\frac q{r+p}\ge\frac32$ by {{ref:thm-nesbitt}}, with equality when $p=q=r$, for example at $x=y=z=2$. The smallest value is $\frac32$: choice (B).`
    },
    "p-col20": {
      kind: "practice", slug: "2020-columbus-state-tournament-31",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-amgm}} for three terms and then {{ref:ex-8abc}},
$$\begin{aligned}&(a+b)^3+(b+c)^3+(c+a)^3\\&\quad\ge3(a+b)(b+c)(c+a)\\&\quad\ge3\cdot8abc=24.\end{aligned}$$
Both equality cases hold at $a=b=c=1$, so the minimum is $24$: choice (C).`
    },
    "p-lehigh16b": {
      kind: "practice", slug: "2016-lehigh-math-contest-27",
      answer: "2sqrt(2)", prompt: "Enter the exact value.",
      solution: String.raw`Square the target and use the condition:
$$\begin{aligned}\left(\frac1a+\frac1b\right)^2&=\frac{(a-b)^2+4ab}{(ab)^2}=\frac{4(ab)^3+4ab}{(ab)^2}\\&=4ab+\frac4{ab}\ge8.\end{aligned}$$
So $\frac1a+\frac1b\ge2\sqrt2$, with equality when $ab=1$. Then $(a-b)^2=4$, and $a=\sqrt2+1$, $b=\sqrt2-1$ satisfy both $ab=1$ and $a-b=2$. The smallest value is $2\sqrt2$.`
    },
    "pp-cyc": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\dfrac ab+\dfrac bc+\dfrac ca\ge3$ for positive $a,b,c$, and find when equality holds.`,
      solution: String.raw`The three terms are positive and their product is $\frac ab\cdot\frac bc\cdot\frac ca=1$. By {{ref:thm-amgm}}, their sum is at least $3\sqrt[3]1=3$, with equality exactly when $\frac ab=\frac bc=\frac ca$. Each of these is then $1$, since their product is $1$ and they are equal, so equality holds exactly when $a=b=c$.`
    },
    "pp-weights": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $a^4+b^4+c^4\ge abc(a+b+c)$ for nonnegative $a,b,c$.`,
      solution: String.raw`__By matching exponents.__ The right side is $a^2bc+ab^2c+abc^2$. The exponents $(2,1,1)$ of $a^2bc$ are the average of $(4,0,0)$, $(4,0,0)$, $(0,4,0)$ and $(0,0,4)$, so by {{ref:thm-amgm}}
$$\frac{a^4+a^4+b^4+c^4}4\ge\sqrt[4]{a^8b^4c^4}=a^2bc.$$
Likewise $\frac{a^4+2b^4+c^4}4\ge ab^2c$ and $\frac{a^4+b^4+2c^4}4\ge abc^2$. Adding, each fourth power appears four times, divided by $4$, which gives the inequality. Equality needs $a=b=c$ in all three.

__A second route.__ Apply {{ref:ex-sq}} twice: first to $a^2,b^2,c^2$, which gives $a^4+b^4+c^4\ge a^2b^2+b^2c^2+c^2a^2$, then to $ab,bc,ca$, which gives $(ab)^2+(bc)^2+(ca)^2\ge ab\cdot bc+bc\cdot ca+ca\cdot ab=abc(a+b+c)$.`
    },
    "pp-nine": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $(a+b+c)\left(\dfrac1a+\dfrac1b+\dfrac1c\right)\ge9$ for positive $a,b,c$, with equality exactly when $a=b=c$.`,
      solution: String.raw`By {{ref:thm-amgm}}, $a+b+c\ge3\sqrt[3]{abc}$ and $\frac1a+\frac1b+\frac1c\ge\frac3{\sqrt[3]{abc}}$. Both sides of both inequalities are positive, so multiplying gives $(a+b+c)\left(\frac1a+\frac1b+\frac1c\right)\ge9$. Equality needs $a=b=c$ in both. (This is $HM\le AM$ of {{ref:thm-chain}}, rearranged.)`
    },
    "r-utah15": {
      kind: "practice", slug: "2015-utah-state-math-contest-senior-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The three pair sums add up to $4+5+\dots+9=39$, so their product is at most $13^3=2{,}197$, and the pairs $(4,9)$, $(5,8)$, $(6,7)$ attain it. That is more than $2{,}100$: choice (e).`
    },
    "r-amc16b": {
      kind: "practice", slug: "2016-amc-10b-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the opposite faces carry $a,b$; $c,d$; $e,f$. Each vertex lies on one face of each opposite pair ({{ref:fig:cube-faces}}), so the eight products are the terms of $(a+b)(c+d)(e+f)$. The three factors add up to $2+3+\dots+7=27$, so the sum is at most $9^3=729$, attained by the pairs $(2,7)$, $(3,6)$, $(4,5)$. Choice (D).

{{fig:cube-faces}}`
    },
    "r-lehigh08": {
      kind: "practice", slug: "2008-lehigh-math-contest-18",
      answer: "4", prompt: "Enter the smallest value.",
      solution: String.raw`Let $s=x+y$. By {{ref:thm-amgm2}}, $xy\le\frac{s^2}4$, so the condition gives $s\le xy\le\frac{s^2}4$, and $s\ge4$. At $x=y=2$, $x+y=4=xy$, so $4$ is attained.`
    },
    "r-lehigh16a": {
      kind: "practice", slug: "2016-lehigh-math-contest-20",
      answer: "2/3", prompt: "Enter a fraction.",
      solution: String.raw`With $t=x+1$, the expression is $\frac{4t^2+1}{6t}=\frac{2t}3+\frac1{6t}$. For $t<0$ it is negative. For $t>0$ the two terms have product $\frac19$, so the sum is at least $2\cdot\frac13=\frac23$, with equality at $t=\frac12$, that is, $x=-\frac12$. The smallest positive value is $\frac23$.`
    },
    "r-chmmc12": {
      kind: "practice", slug: "2012-chmmc-spring-individual-6",
      answer: "8", prompt: "Enter the minimum.",
      solution: String.raw`Since $a^2+b^2=(a-b)^2+2ab=(a-b)^2+16$, the expression is $(a-b)+\frac{16}{a-b}$ with $a-b>0$, which is at least $8$, with equality at $a-b=4$. Together with $ab=8$, that gives $a=2\sqrt3+2$ and $b=2\sqrt3-2$, both positive. The minimum is $8$.`
    },
    "r-ahsme79": {
      kind: "practice", slug: "1979-ahsme-29",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $\left(x^3+\frac1{x^3}\right)^2=x^6+\frac1{x^6}+2$, the numerator is a difference of squares, $\left(x+\frac1x\right)^6-\left(x^3+\frac1{x^3}\right)^2$, and dividing by the sum leaves
$$\begin{aligned}f(x)&=\left(x+\frac1x\right)^3-\left(x^3+\frac1{x^3}\right)\\&=3\left(x+\frac1x\right)\ge6,\end{aligned}$$
with equality at $x=1$. Choice (E).`
    },
    "r-hmmt04": {
      kind: "practice", slug: "2004-hmmt-february-algebra-7",
      hints: [String.raw`Which single quantity do both brackets depend on, and how small can it be?`],
      answer: "(sqrt(7)-1)/2", prompt: "Enter the exact value.",
      solution: String.raw`Let $t=\frac xy+\frac yx\ge2$. Then $\frac{x^2}{y^2}+\frac{y^2}{x^2}=t^2-2\ge2$, so
$$3=k^2(t^2-2)+kt\ge2k^2+2k.$$
So $2k^2+2k-3\le0$, which for $k>0$ means $k\le\frac{\sqrt7-1}2$. At $x=y$ we have $t=2$, and the equation becomes $2k^2+2k=3$, whose positive root is $\frac{\sqrt7-1}2$. That is the maximum.`
    },
    "r-amc11": {
      kind: "practice", slug: "2011-amc-12b-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the arithmetic mean be $10a+b$ and the geometric mean $10b+a$. Then
$$\begin{aligned}\left(\frac{x-y}2\right)^2&=\left(\frac{x+y}2\right)^2-xy\\&=(10a+b)^2-(10b+a)^2\\&=99(a^2-b^2).\end{aligned}$$
This is a perfect square, so $11$ divides $(a-b)(a+b)$; with digits $1\le b<a\le9$ this forces $a+b=11$, and then $99\cdot11(a-b)$ is a square only for $a-b=1$. So $a=6$, $b=5$, $\left(\frac{x-y}2\right)^2=99\cdot11=33^2$, and $\lvert x-y\rvert=66$: choice (D). (The numbers are $98$ and $32$, with means $65$ and $56$.)`
    },
    "r-smt19": {
      kind: "practice", slug: "2019-smt-algebra-7",
      hints: [String.raw`How does the denominator factor? What does the numerator look like in terms of those two factors?`],
      answer: "2+2sqrt(2)", prompt: "Enter the exact value.",
      solution: String.raw`With $p=x-y>0$ and $q=x+y>0$, we have $x=\frac{p+q}2$ and $y=\frac{q-p}2$, and the numerator becomes $5x^2-2xy+y^2=2p^2+2pq+q^2$ (expand). So the expression is
$$\frac{2p^2+2pq+q^2}{pq}=\frac{2p}q+2+\frac qp\ge2+2\sqrt2,$$
with equality when $q=\sqrt2\,p$, which is allowed ($q>p>0$). The minimum is $2+2\sqrt2$.`
    },
    "r-umd05b": {
      kind: "practice", slug: "2005-umd-hsmc-part-i-24",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $s\le x$ and $s\le\frac1y$, we have $\frac1x\le\frac1s$ and $y\le\frac1s$. So $s\le y+\frac1x\le\frac2s$, and $s^2\le2$. At $x=\sqrt2$, $y=\frac1{\sqrt2}$ the three numbers are $\sqrt2$, $\sqrt2$, $\sqrt2$, so $s=\sqrt2$ is reached: choice (A).`
    },
    "r-amc00": {
      kind: "practice", slug: "2000-amc-12-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(A+1)(M+1)(C+1)=AMC+AM+MC+CA+(A+M+C)+1$, so the target is $(A+1)(M+1)(C+1)-13$. The three factors add up to $15$, so their product is at most $5^3=125$, attained at $A=M=C=4$. The maximum is $112$: choice (E).`
    },
    "r-smt12": {
      kind: "practice", slug: "2012-smt-general-19",
      answer: "-125", prompt: "Enter the value.",
      solution: String.raw`Let the roots be $r,s,t\ge0$; then $f(x)=(x-r)(x-s)(x-t)$ and $rst=64$. So $f(-1)=-(1+r)(1+s)(1+t)$, and we minimize
$$\begin{aligned}&(1+r)(1+s)(1+t)\\&\quad=1+(r+s+t)+(rs+st+tr)+rst.\end{aligned}$$
By {{ref:thm-amgm}}, $r+s+t\ge3\sqrt[3]{rst}=12$ and $rs+st+tr\ge3\sqrt[3]{(rst)^2}=48$. So the product is at least $1+12+48+64=125$, with equality at $r=s=t=4$. The largest value of $f(-1)$ is $-125$.`
    },
    "rp-fourth": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $x^4+y^4+z^4\ge xyz(x+y+z)$ for all real $x,y,z$.`,
      solution: String.raw`Apply {{ref:ex-sq}} twice. With $x^2,y^2,z^2$ in place of $a,b,c$: $x^4+y^4+z^4\ge x^2y^2+y^2z^2+z^2x^2$. With $xy,yz,zx$:
$$\begin{aligned}&(xy)^2+(yz)^2+(zx)^2\\&\quad\ge xy\cdot yz+yz\cdot zx+zx\cdot xy\\&\quad=xyz(x+y+z).\end{aligned}$$
Chaining the two gives the result. Both steps are equalities when $x=y=z$.`
    },
    "rp-onepl": {
      kind: "practice", proof: true,
      problem: String.raw`Let $a,b>0$ with $a+b=1$. Prove that $\left(1+\dfrac1a\right)\left(1+\dfrac1b\right)\ge9$.`,
      solution: String.raw`Expand: $1+\frac1a+\frac1b+\frac1{ab}=1+\frac{a+b}{ab}+\frac1{ab}=1+\frac2{ab}$. By {{ref:thm-amgm2}}, $ab\le\left(\frac{a+b}2\right)^2=\frac14$, so $\frac2{ab}\ge8$ and the product is at least $9$, with equality at $a=b=\frac12$.`
    },
    "ch-ahsme82": {
      kind: "practice", slug: "1982-ahsme-29",
      hints: [String.raw`If $x\le y\le z$ and $x$ is fixed, how does $yz$ change when $y$ and $z$ move apart while keeping their sum?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $x\le y\le z$, so the condition is $z\le2x$. For a minimum the product should be as uneven as allowed: the opposite of smoothing.

__Spread $y$ and $z$.__ With $x$ and $y+z$ fixed, $(y-d)(z+d)=yz-d(z-y)-d^2<yz$ for $d>0$. So decrease $y$ and increase $z$ until $y=x$ or $z=2x$; the product goes down and the conditions still hold.

__Case $y=x$.__ Then $z=1-2x$, and $x\le z\le2x$ means $\frac14\le x\le\frac13$. The product is $g(x)=x^2(1-2x)$, and
$$g(x)-\tfrac1{32}=-\left(x-\tfrac14\right)\left(2x^2-\tfrac x2-\tfrac18\right).$$
On $\left[\frac14,\frac13\right]$ the quadratic factor is negative (it is $-\frac18$ and $-\frac5{72}$ at the ends, and its graph opens upward), so $g\ge\frac1{32}$.

__Case $z=2x$.__ Then $y=1-3x$, and $x\le y\le2x$ means $\frac15\le x\le\frac14$. The product is $h(x)=2x^2(1-3x)$, and
$$h(x)-\tfrac1{32}=-\left(x-\tfrac14\right)\left(6x^2-\tfrac x2-\tfrac18\right),$$
where the quadratic factor is positive on $\left[\frac15,\frac14\right]$ (its vertex is at $x=\frac1{24}$, and it is $\frac3{200}$ at $x=\frac15$). Since $x\le\frac14$, $h\ge\frac1{32}$.

__The minimum.__ Both cases give at least $\frac1{32}$, attained at $\left(\frac14,\frac14,\frac12\right)$: choice (A).`
    },
    "ch-amc23": {
      kind: "practice", slug: "2023-amc-12a-23",
      hints: [String.raw`Each factor on the left is a sum of two positive terms. How small can such a sum be, compared with its two terms?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-amgm2}} on each factor,
$$\begin{gathered}1+2a\ge2\sqrt{2a},\qquad2+2b\ge4\sqrt b,\\2a+b\ge2\sqrt{2ab}.\end{gathered}$$
Multiplying, $(1+2a)(2+2b)(2a+b)\ge16\sqrt{2a\cdot b\cdot2ab}=32ab$. So the equation holds exactly when all three are equalities: $1=2a$, $2=2b$ and $2a=b$. These give $a=\frac12$, $b=1$, which also satisfy $2a=b$. Exactly one pair: choice (B).`
    },
    "ch-amc16": {
      kind: "practice", slug: "2016-amc-12a-24",
      hints: [String.raw`What do the coefficients say about the sum and the product of the roots, and what sign must the roots have?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The roots are positive.__ For $x\le0$, each of $x^3$, $-ax^2$, $bx$ is at most $0$ and $-a<0$, so the polynomial is negative and has no root there.

__AM–GM.__ With roots $r,s,t>0$, the polynomial is $(x-r)(x-s)(x-t)=x^3-(r+s+t)x^2+(rs+st+tr)x-rst$. Comparing coefficients with $x^3-ax^2+bx-a$ (Vieta's formulas, Section A2.13.1) gives $r+s+t=a$ and $rst=a$. So $a\ge3\sqrt[3]a$, that is, $a^3\ge27a$ and $a\ge3\sqrt3$. Equality needs $r=s=t=\sqrt3$, so at the smallest $a=3\sqrt3$ the roots are forced, and $b=rs+st+tr=9$. The polynomial is $\left(x-\sqrt3\right)^3$. Choice (B).`
    },
    "ch-hmmt05": {
      kind: "practice", slug: "2005-hmmt-february-algebra-7",
      hints: [String.raw`What does the numerator become when multiplied by its conjugate? Which parts of the new denominator can then be bounded below?`],
      answer: "2sqrt(2)-2", prompt: "Enter the exact value.",
      solution: String.raw`__Rationalize.__ $(x^2+2)^2-(x^4+4)=4x^2$, so the expression is
$$\frac{4x^2}{x\left(x^2+2+\sqrt{x^4+4}\right)}=\frac4{x+\frac2x+\sqrt{x^2+\frac4{x^2}}}.$$
__Minimize the denominator.__ $x+\frac2x\ge2\sqrt2$ and $x^2+\frac4{x^2}\ge4$, both with equality at $x=\sqrt2$, the same point. So the denominator is at least $2\sqrt2+2$, and the maximum is
$$\frac4{2\sqrt2+2}=\frac2{\sqrt2+1}=2\sqrt2-2.$$`
    },
    "ch-hmmt06": {
      kind: "practice", slug: "2006-hmmt-february-algebra-10",
      hints: [String.raw`Which power of $x$ balances the numerator and the denominator, and which single quantity in $x$ do they then depend on?`, String.raw`Beside $t^2$ there is a term $\frac2t$. How can these be split so that the product of the pieces does not depend on $t$?`],
      answer: "1/6", prompt: "Enter the maximum.",
      solution: String.raw`__Substitute.__ Dividing by $x^3$, the expression is $\dfrac{x-\frac1x}{x^3-\frac1{x^3}+2}$. With $t=x-\frac1x>0$, $x^3-\frac1{x^3}=t^3+3t$, so it becomes
$$\frac t{t^3+3t+2}=\frac1{t^2+3+\frac2t}.$$
__Split.__ $t^2+\frac1t+\frac1t\ge3\sqrt[3]1=3$, with equality at $t=1$. So the expression is at most $\frac16$, reached when $x-\frac1x=1$, that is, $x=\frac{1+\sqrt5}2>1$. The maximum is $\frac16$.`
    },
    "ch-aime11": {
      kind: "practice", slug: "2011-aime-ii-9",
      hints: [String.raw`Which product of three sums contains the six terms of the target and the two of the condition?`, String.raw`The three factors add up to $1$. What does that cap?`],
      answer: "559", prompt: "Enter $p+q$.",
      solution: String.raw`__The key product.__ Expanding, $(x_1+x_4)(x_2+x_5)(x_3+x_6)$ has eight terms: the six of the target $T$ and the two of $A=x_1x_3x_5+x_2x_4x_6$. So $T+A$ is that product.

__The bound.__ The three factors add up to $1$, so their product is at most $\frac1{27}$, and $T\le\frac1{27}-A\le\frac1{27}-\frac1{540}=\frac{19}{540}$.

__Equality.__ We need $x_1+x_4=x_2+x_5=x_3+x_6=\frac13$ and $A=\frac1{540}$. Try $x_1=x_2=x_3=u$ and $x_4=x_5=x_6=\frac13-u$: then $A=u^2\left(\frac13-u\right)+u\left(\frac13-u\right)^2=\dfrac{u\left(\frac13-u\right)}3$, which equals $\frac1{540}$ when $u\left(\frac13-u\right)=\frac1{180}$. This quadratic has a root in $\left(0,\frac13\right)$ (its discriminant is $\frac19-\frac1{45}>0$, and the roots add up to $\frac13$ and multiply to $\frac1{180}>0$). So $\frac{19}{540}$ is attained, and $p+q=559$.`
    }
  },
  review: { title: "Review Problems", items: ["r-lehigh08", "r-utah15", "r-amc16b", "r-lehigh16a", "r-chmmc12", "r-amc00", "r-ahsme79", "r-umd05b", "r-amc11", "r-hmmt04", "r-smt19", "r-smt12", "rp-fourth", "rp-onepl"] },
  challenge: { title: "Challenge Problems", items: ["ch-ahsme82", "ch-amc23", "ch-amc16", "ch-hmmt05", "ch-hmmt06", "ch-aime11"] },
  marks: { hard: ["pp-weights", "ch-ahsme82", "ch-hmmt05", "ch-hmmt06"], veryHard: ["ch-aime11"] }
};
