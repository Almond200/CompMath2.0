// Algebra I: the volume review set, "Algebra I Review" (curriculum/packets/A1-review.md).
// Its Review Problems are not an eleventh chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places; the others are our own, fresh variants of curriculum/TIER-I-ASSESSMENTS.md.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/a1_review.py every answer.
// Figures: review-figures.js, from tools/curriculum/figures/a1_review.py.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["algebra-1"] = {
  title: "Algebra I Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. Before you calculate, read again what is asked. Only the hardest problems have a hint.`,
  order: [
    "rv-diamond", "rv-two", "rv-frac", "rv-tank", "rv-cubic", "rv-poles", "rv-trip", "rv-insert",
    "rv-machine", "rv-cards", "rv-inverse", "rv-roots", "rv-trees", "rv-interval", "rv-nearest", "rv-forbidden",
    "rv-fifth", "rv-double", "rv-pairs", "rv-tenth", "rv-gap", "rv-nine", "rv-count", "rv-mail",
    "rv-ratio", "rv-product", "rv-mixed", "rv-thirteen", "rv-ff", "rv-shift"
  ],
  items: {
    "rv-diamond": {
      kind: "review", slug: "2017-pumac-division-b-algebra-3", uses: ["A1.1", "A1.6"],
      answer: "4", prompt: "Enter a number.",
      solution: String.raw`A new operation and $99$ nested steps: nobody wants to calculate them. So look for a better form of the rule.

__The form.__ We have $ab-4a-4b$, and the missing part of a product is $16$ (A1.1.4):
$$a\diamond b=(a-4)(b-4)+4.$$
If $a=4$, the result is $4$, whatever $b$ is.

__The chain.__ The innermost brackets give some number. Then comes $4\diamond(\cdots)=4$. The next steps are $3\diamond4$, $2\diamond4$ and $1\diamond4$. For $b=4$ the product is $0$ again, so each result is $4$.`
    },
    "rv-two": {
      kind: "review", slug: "2002-amc-10b-19", uses: ["A1.2", "A1.9"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Two sums are given, and only one number is asked. Compare the sums term by term instead of using the sum formula twice.

Let $d$ be the common difference. The term $a_{101}$ is $100$ steps after $a_1$, $a_{102}$ is $100$ steps after $a_2$, and so on. So each of the $100$ terms in the second sum is greater by $100d$. The second sum is greater by $100\cdot100d$, and we know that it is greater by $100$. So $d=\frac{100}{10{,}000}=0.01$, choice (C).

__With the formula.__ The {{go:A1.9:thm-ap|sum formula}} gives $100a_1+4{,}950d=100$ and $100a_1+14{,}950d=200$. Subtract: $10{,}000d=100$. This is the same result.`
    },
    "rv-frac": {
      kind: "review", slug: "2004-amc-10a-15", uses: ["A1.1", "A1.8"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The letter $x$ occurs twice. Take the fraction apart, so that we can see how it depends on $x$ and $y$:
$$\frac{x+y}x=1+\frac yx.$$
Here $y$ is positive and $x$ is negative, so $\frac yx$ is negative. The sum is largest when $\frac yx$ is as close to $0$ as possible. So $y$ should be small, $y=2$, and $x$ should be far from $0$, $x=-4$. The value is $1-\frac12=\frac12$, choice (D).

Choice (A) is the smallest possible value, for $y=4$ and $x=-2$.`
    },
    "rv-tank": {
      kind: "review", uses: ["A1.3", "A1.4", "A1.5"],
      problem: String.raw`A tank holds $60$ liters of salt water with $36\%$ salt. We take out $x$ liters, fill the tank up with pure water, and stir well. Then we do the same again with the same $x$. Now the water has $16\%$ salt. Find $x$.`,
      answer: "20", prompt: "Enter a number.",
      solution: String.raw`Water is added, and salt leaves with the liquid that we take out. So follow what stays (A1.3.3): each time the fraction $1-\frac x{60}$ of the salt stays in the tank. The volume is always $60$ liters, so the percent changes by the same factor:
$$36\left(1-\frac x{60}\right)^2=16.$$

So $\left(1-\frac x{60}\right)^2=\frac49$. The bracket cannot be negative, because $x\le60$. So $1-\frac x{60}=\frac23$ and $x=20$.

Test: after the first step the tank has $24\%$, after the second $16\%$.

A common mistake is to subtract the same amount of salt twice. Then the middle value would be $26\%$. But the second time we take out weaker salt water.`
    },
    "rv-cubic": {
      kind: "review", uses: ["A1.6", "A1.10"],
      problem: String.raw`The graph of a polynomial $P$ of degree $3$ crosses the $x$-axis at $x=-1$, touches it at $x=2$, and goes through $(0,8)$. Find $P(3)$.`,
      answer: "8", prompt: "Enter a number.",
      solution: String.raw`Points on the axis are roots, and roots are factors. The graph crosses at $-1$ and only touches at $2$, so $2$ is a {{go:A1.10:thm-fac|double root}}. With the degree $3$ there is no room for more:
$$P(x)=k(x+1)(x-2)^2.$$
The last fact gives $k$: $P(0)=4k=8$, so $k=2$. Then $P(3)=2\cdot4\cdot1=8$.

{{fig:review-cubic}}

By the way, $P(x)-8=2x^3-6x^2=2x^2(x-3)$. So the line $y=8$ touches the graph at $x=0$ and meets it again at $x=3$, as the figure shows.`
    },
    "rv-poles": {
      kind: "review", slug: "2026-amc-10b-4", uses: ["A1.5", "A1.7"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Four fractions with four different denominators would give an equation of high degree. But the numbers $\pm4$ and $\pm3$ come in pairs, and so do the numerators. Bring equal numerators together:
$$\frac3{x+4}+\frac3{x-4}=\frac4{x-3}+\frac4{x+3}.$$
Each pair becomes simple:
$$\frac{6x}{x^2-16}=\frac{8x}{x^2-9}.$$
Since $x$ is positive, divide by $2x$. Then cross multiply: $3(x^2-9)=4(x^2-16)$, so $x^2=64-27=37$ and $x=\sqrt{37}$, choice (D). It is none of the forbidden numbers $\pm3,\pm4$.`
    },
    "rv-trip": {
      kind: "review", uses: ["A1.3", "A1.5", "A1.7"],
      problem: String.raw`Mia rides her bike to a town that is $60$ kilometers away, and back on the same road. On the way back she is $5$ kilometers per hour slower, and this ride takes one hour longer. Find her average speed for the whole trip, in kilometers per hour.`,
      answer: "120/7", prompt: "Enter a number.",
      solution: String.raw`The average speed is the whole distance divided by the whole time. It is not half the sum of the two speeds. So we need the times.

Let $v$ be the speed on the way there. The times differ by one hour:
$$\frac{60}{v-5}-\frac{60}v=1.$$
Multiply by $v(v-5)$: $60v-60(v-5)=v(v-5)$, so $v^2-5v-300=0$, which is $(v-20)(v+15)=0$. A speed is positive, so $v=20$.

The times are $3$ and $4$ hours. The average speed is $\frac{120}7$ kilometers per hour. This is a little less than $17.5$, because she rides longer at the lower speed.`
    },
    "rv-insert": {
      kind: "review", slug: "1972-ahsme-16", uses: ["A1.5", "A1.9"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the numbers be $x$ and $y$. In a geometric progression the square of the middle term is the product of its neighbors, so $x^2=3y$. In an arithmetic progression the middle term is the average, so $2y=x+9$.

Put the second into the first: $2x^2=3(x+9)$, so $2x^2-3x-27=0$. This is $(2x-9)(x+3)=0$. The number is positive, so $x=\frac92$ and $y=\frac{27}4$. The sum is $\frac{45}4=11\frac14$, choice (B).

Test: $3,\frac92,\frac{27}4$ has the ratio $\frac32$, and $\frac{18}4,\frac{27}4,\frac{36}4$ has the difference $\frac94$.`
    },
    "rv-machine": {
      kind: "review", uses: ["A1.5", "A1.6"],
      problem: String.raw`A machine takes a number $x$ with $-1\le x\le5$ and shows $(x-1)^2$. For how many integers $k$ are there exactly two inputs with the result $k$?`,
      answer: "4", prompt: "Enter a number.",
      solution: String.raw`"How many inputs" is a question about the common points of a graph and a horizontal line. Draw the parabola, but only over the allowed inputs.

{{fig:review-machine}}

The vertex is at $(1,0)$. On the left the graph ends at $x=-1$ with the height $4$, and on the right it ends at $x=5$ with the height $16$. A line at the height $k$ meets both sides for $0<k\le4$. At $k=0$ there is only the vertex, and for $4<k\le16$ only the right side is left. So $k$ is $1$, $2$, $3$ or $4$: $4$ integers.

Without the picture, the inputs are $1\pm\sqrt k$. The left one is allowed only if $1-\sqrt k\ge-1$, so $k\le4$.`
    },
    "rv-cards": {
      kind: "review", slug: "2011-hmmt-november-theme-2", uses: ["A1.3", "A1.8"],
      answer: "20", prompt: "Enter a number.",
      solution: String.raw`We want a small sum, so we look for a lower bound first. Let the numbers of cards be $a$ and $b$ with $a+b=24$. Each estimate is at least $80\%$ of the number. So the sum of the estimates is at least $0.8\cdot24=19.2$. It is an integer, so it is at least $20$.

A bound is not an answer until it is reached. Try to lose as little as possible by rounding: $80\%$ of $5$ is exactly $4$. Then the other player has $19$ cards, and $80\%$ of $19$ is $15.2$, so the estimate $16$ is allowed. The sum is $4+16=20$.`
    },
    "rv-inverse": {
      kind: "review", slug: "2020-fermat-contest-23", uses: ["A1.2", "A1.6", "A1.10"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The second property says $f(bx+a)=x$ for all $x$. Calculate the left side with the first property:
$$a(bx+a)+b=abx+(a^2+b).$$
Two polynomials are equal for all $x$ only if their {{go:A1.10:thm-root|coefficients are equal}}. So $ab=1$ and $a^2+b=0$.

Now $b=-a^2$, and so $-a^3=1$. The only real solution is $a=-1$, and then $b=-1$. The sum is $-2$, choice (E).

Test: $f(x)=-x-1$, and $f(-x-1)=x+1-1=x$.`
    },
    "rv-roots": {
      kind: "review", slug: "2024-smt-general-8", uses: ["A1.4", "A1.5"],
      answer: "cbrt(1012)", prompt: "Enter a number.",
      solution: String.raw`"One distinct root" is a statement about the {{go:A1.5:thm-disc|discriminant}} of $x^2+rx+s$: it is $0$, so $r^2=4s$, and the root is $t=-\frac r2$.

The first quadratic gives one more equation. The product of its roots is $rs=-2024$. The number $c$ is unknown, and we do not need the sum.

Put $s=\frac{r^2}4$ into the product: $r^3=-8096$. So
$$t^3=-\frac{r^3}8=1012,\qquad t=\sqrt[3]{1012}.$$
This is a little more than $10$, because $10^3=1000$.`
    },
    "rv-trees": {
      kind: "review", slug: "2013-smt-general-18", uses: ["A1.8", "A1.9"],
      answer: "40", prompt: "Enter a number.",
      solution: String.raw`The three rules grow in different ways. Do not compare totals, compare what one more tree costs. These are the differences of the three sequences (A1.9.3).

| Tree number | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| apple | $1$ | $3$ | $5$ | $7$ | $9$ |
| apricot | $5$ | $5$ | $5$ | $5$ | $5$ |
| plum | $1$ | $7$ | $19$ | $37$ | $61$ |

In each row the numbers never get smaller. So we can take the ten smallest numbers of the whole table: $1,1,3$, and then only fives. The sum is $1+1+3+7\cdot5=40$.

__Why nothing is better.__ Any choice of ten trees adds up ten numbers of the table. The sum cannot be less than the sum of the ten smallest. It is reached, for example, with $2$ apple trees, $1$ plum tree and $7$ apricot trees: $4+1+35=40$.`
    },
    "rv-interval": {
      kind: "review", uses: ["A1.5", "A1.8"],
      problem: String.raw`The inequality $x^2-tx+6<0$ is true exactly for the numbers between two numbers $p$ and $q$ with $q-p=5$. Find the positive number $t$.`,
      answer: "7", prompt: "Enter a number.",
      solution: String.raw`The parabola opens upwards, so the expression is negative exactly {{go:A1.8:thm-quad|between the two roots}}. So $p$ and $q$ are the roots of $x^2-tx+6$.

We need their difference, not the roots. By the {{go:A1.5:thm-diff|theorem on the difference of the roots}} it is $\sqrt D$. So $t^2-24=25$, and $t^2=49$. The positive value is $t=7$.

Test: $x^2-7x+6=(x-1)(x-6)$ is negative between $1$ and $6$.`
    },
    "rv-nearest": {
      kind: "review", slug: "1994-ahsme-25", uses: ["A1.1", "A1.8"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The absolute value makes two cases. In the second equation we first look at the signs: $|x|y=-x^3$.

__Case $x>0$.__ Then $xy=-x^3$, so $y=-x^2$. The first equation becomes $x-x^2=3$, or $x^2-x+3=0$. Its discriminant is $1-12<0$, so there is no solution.

__Case $x<0$.__ Then $-xy=-x^3$, so $y=x^2$. The first equation becomes $-x+x^2=3$. So $x^2-x-3=0$ has a negative solution, and $y$ exists.

Now look at the question. We need $x-y=x-x^2$, and the equation says that this is $-3$. So the value is exactly $-3$, choice (A). We do not have to calculate $x$.`
    },
    "rv-forbidden": {
      kind: "review", uses: ["A1.2", "A1.7"],
      problem: String.raw`For two real numbers $k$ the equation $\dfrac{x^2-4}{x-2}=kx$ has no solution. Find the sum of these two numbers.`,
      answer: "3", prompt: "Enter a number.",
      solution: String.raw`Two things can go wrong with such an equation: the simpler equation has no solution, or its solution is forbidden.

For $x\ne2$ the fraction is $x+2$. So $x+2=kx$, or $(k-1)x=2$.

- For $k=1$ this is $0=2$, and there is no solution.
- For $k\ne1$ we get $x=\frac2{k-1}$. This is the forbidden number $2$ if $k-1=1$, so for $k=2$.

The numbers are $1$ and $2$, and their sum is $3$. Whoever cancels and forgets $x\ne2$ finds only $k=1$.`
    },
    "rv-fifth": {
      kind: "review", slug: "2003-amc-10b-24", uses: ["A1.2", "A1.7", "A1.9"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Four terms with only two unknowns: the common difference gives the equations. From the first two terms it is $(x-y)-(x+y)=-2y$. So the third term is $x-3y$ and the fourth is $x-5y$:
$$xy=x-3y,\qquad\frac xy=x-5y.$$
Since $y\ne0$, the second equation says $x=xy-5y^2$. Put in $xy=x-3y$: then $x=x-3y-5y^2$, so $y(3+5y)=0$ and $y=-\frac35$.

The first equation gives $x(1-y)=3y$, so $\frac85x=-\frac95$ and $x=-\frac98$.

The fifth term is $x-7y=-\frac98+\frac{21}5=\frac{123}{40}$, choice (E).

Test: the terms are $-\frac{69}{40},-\frac{21}{40},\frac{27}{40},\frac{75}{40}$, and the next one is $\frac{123}{40}$. The difference is $\frac{48}{40}$ each time.`
    },
    "rv-double": {
      kind: "review", uses: ["A1.4", "A1.9"],
      problem: String.raw`A sequence starts with $1$. Each next term is $3$ more than twice the term before. How many terms of the sequence are less than one million?`,
      answer: "18", prompt: "Enter a number.",
      solution: String.raw`The first terms are $1,5,13,29,61$. They nearly double each time. The {{go:A1.9:thm-lin|fixed number}} of the rule $x\to2x+3$ satisfies $x=2x+3$, so it is $-3$. Measure from there: $4,8,16,32,64$. These are powers of $2$.

So the $n$th term is $2^{n+1}-3$. We need $2^{n+1}<1{,}000{,}003$. Since $2^{10}=1{,}024$, we have $2^{20}=1{,}024^2>1{,}000{,}003$. And $2^{19}=\frac{1{,}048{,}576}2=524{,}288$ is small enough. So $n+1\le19$, and there are $18$ terms.`
    },
    "rv-pairs": {
      kind: "review", slug: "2021-fall-amc-10a-20", uses: ["A1.5", "A1.8"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`"No two distinct real solutions" means that the discriminant is not positive. It may be $0$. So we need
$$b^2\le4c\qquad\text{and}\qquad c^2\le4b.$$
We need a bound, so that only a few pairs are left. The conditions are symmetric. Let $b\ge c$. Then $b^2\le4c\le4b$, so $b\le4$.

- $c=b$: $b^2\le4b$ is true for $b=1,2,3,4$.
- $c<b$: we need $b^2\le4c$. For $b=2$, $c=1$: $4\le4$ is true, and $1\le8$ is true. For $b=3$ we need $c\ge\frac94$, but $c\le2$. For $b=4$ we need $c\ge4$. So there is only $(2,1)$.

By symmetry $(1,2)$ works, too. These are $4+2=6$ pairs, choice (B). Whoever takes $b^2<4c$ loses the double roots.`
    },
    "rv-tenth": {
      kind: "review", slug: "2026-aime-ii-1", uses: ["A1.2", "A1.9"],
      answer: "178", prompt: "Enter a number.",
      solution: String.raw`Let $d$ be the common difference. The sequence reaches $24$ and $34$, which are greater than $4$, so $d>0$. After some whole number of steps we are at $24$, so $d$ divides $20$. In the same way $d$ divides $30$. The common divisors are $1,2,5,10$, and each of them works.

The tenth term is $4+9d$. The sum for the four sequences is $4\cdot4+9(1+2+5+10)=16+162=178$.`
    },
    "rv-gap": {
      kind: "review", uses: ["A1.4", "A1.8"],
      problem: String.raw`Find the smallest positive integer $n$ with $\sqrt{n+3}-\sqrt n<\dfrac1{10}$.`,
      answer: "224", prompt: "Enter a number.",
      solution: String.raw`A difference of two nearly equal roots is hard to estimate. Its {{go:A1.4:thm-conj|conjugate}} turns it into a sum:
$$\sqrt{n+3}-\sqrt n=\frac3{\sqrt{n+3}+\sqrt n}.$$
Both sides are positive. So the condition says $\sqrt{n+3}+\sqrt n>30$.

The sum grows with $n$, and it is about $30$ when both roots are about $15$. So look near $225$. Square the sum:
$$2n+3+2\sqrt{n^2+3n}>900.$$
Since $(n+1)^2<n^2+3n<\left(n+\frac32\right)^2$ for $n>1$, the left side is between $4n+5$ and $4n+6$. For $n=224$ it is more than $901$, which is enough. For $n=223$ it is less than $898$, which is not. So the smallest $n$ is $224$.`
    },
    "rv-nine": {
      kind: "review", uses: ["A1.7", "A1.8"],
      problem: String.raw`Two positive numbers $a$ and $b$ have the sum $1$. Show that
$$\left(1+\frac1a\right)\left(1+\frac1b\right)\ge9.$$
When is it equal to $9$?`,
      proof: true,
      solution: String.raw`The condition is a fixed sum, so try to write everything with the product $p=ab$. Multiply out:
$$1+\frac1a+\frac1b+\frac1{ab}=1+\frac{a+b}{ab}+\frac1{ab}=1+\frac2p.$$
Two positive numbers with the sum $1$ have a product of at most $\frac14$, by the {{go:A1.8:thm-prod|theorem on sum and product}}. So $0<p\le\frac14$. For a positive denominator, a smaller $p$ makes the fraction larger. So $\frac2p\ge8$, and the expression is at least $9$.

It is equal to $9$ only for $p=\frac14$, which means $a=b=\frac12$.

__A wrong way.__ It is true that $1+\frac1a\ge2$ for $a\le1$. But multiplying two such bounds gives only $4$. Both bounds would need $a=1$ and $b=1$ at the same time.`
    },
    "rv-count": {
      kind: "review", slug: "2019-amc-10a-23", uses: ["A1.5", "A1.9"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The children speak in turns, and turn number $k$ has $k$ numbers. Tadd has the turns $1,4,7,\dots$ So there are two sums here: one for the numbers that Tadd says, and one for all numbers.

__Tadd's numbers.__ After $m$ turns Tadd has said $1+4+7+\dots+(3m-2)=\frac{m(3m-1)}2$ numbers. This must come close to $2019$. So $3m^2\approx4038$ and $m\approx36.7$. For $m=36$ the sum is $18\cdot107=1926$. The next turn is long enough, so the number is in Tadd's $37$th turn, at the place $2019-1926=93$.

__All numbers.__ Tadd's $37$th turn is turn number $3\cdot37-2=109$ of the game. Before it, $1+2+\dots+108=\frac{108\cdot109}2=5886$ numbers were said. So the number is $5886+93=5979$, choice (C).`
    },
    "rv-mail": {
      kind: "review", slug: "2019-girls-in-math-at-yale-individual-9", uses: ["A1.2", "A1.8"],
      answer: "4", prompt: "Enter a number.",
      solution: String.raw`Seven unknowns with many conditions: we look for a bound that uses few of them. Let $d_1,\dots,d_7$ be the numbers. Their sum is $25$, and three days in a row have at most $10$. We want a large $d_2$, so the other days must be small.

Take away two groups of three days, and only one day is left:

- Without days $2,3,4$ and $5,6,7$ only $d_1$ is left. So $d_1\ge25-20=5$.
- Without days $1,2,3$ and $5,6,7$ only $d_4$ is left. So $d_4\ge5$.

Now $d_1+d_2+d_3\le10$, with $d_1\ge5$ and $d_3\ge1$. So $d_2\le4$.

The value $4$ is reached by $5,4,1,5,1,4,5$. The sum is $25$, and the groups have the sums $10,10,7,10,10$. (The conditions for $d_4$ are not needed for the bound, but they help to find the example.)`
    },
    "rv-ratio": {
      kind: "review", slug: "2020-girls-in-math-at-yale-individual-9", uses: ["A1.7", "A1.9", "A1.10"],
      answer: "3/2", prompt: "Enter a number.",
      solution: String.raw`The large indices are only a disguise. In a geometric sequence with the ratio $r$ we have $a_{2019}=\frac{a_{2020}}r$ and $a_{2021}=a_{2020}\,r$. So the left side is $19\left(r+\frac1r\right)$, and the fraction on the right is $6\left(r^2+\frac1{r^2}\right)$.

With $s=r+\frac1r$ the equation is
$$19s=25+6(s^2-2),\qquad6s^2-19s+13=0.$$
So $(s-1)(6s-13)=0$. For real $r$ the value $s=1$ is {{go:A1.7:thm-u|impossible}}. So $r+\frac1r=\frac{13}6$, and $r$ is $\frac32$ or $\frac23$. Since $a_1<a_2$, the ratio is $\frac32$.`
    },
    "rv-product": {
      kind: "review", slug: "2010-amc-12a-20", uses: ["A1.2", "A1.9"],
      answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What do $a_n-1$ and $b_n-1$ have in common?`],
      solution: String.raw`--
Let $c$ and $d$ be the common differences. They are positive integers. Then
$$a_n-1=(n-1)c,\qquad b_n-1=(n-1)d.$$
So $n-1$ divides both $a_n-1$ and $b_n-1$. We want $n$ as large as possible.

Now $a_nb_n=2010=2\cdot3\cdot5\cdot67$, with $a_n\ge2$ and $a_n\le b_n$. This leaves seven pairs. We look at each pair minus $1$:

| $(a_n,b_n)$ | minus $1$ | greatest common divisor |
|---|---|---|
| $(2,1005)$ | $1,\ 1004$ | $1$ |
| $(3,670)$ | $2,\ 669$ | $1$ |
| $(5,402)$ | $4,\ 401$ | $1$ |
| $(6,335)$ | $5,\ 334$ | $1$ |
| $(10,201)$ | $9,\ 200$ | $1$ |
| $(15,134)$ | $14,\ 133$ | $7$ |
| $(30,67)$ | $29,\ 66$ | $1$ |

So $n-1$ is at most $7$, and $n=8$ is possible with $c=2$ and $d=19$. The answer is $8$, choice (C).`
    },
    "rv-mixed": {
      kind: "review", slug: "2013-hmmt-february-algebra-2", uses: ["A1.2", "A1.9"],
      answer: "-54", prompt: "Enter a number.",
      hints: [String.raw`The arithmetic sequence has two unknown numbers. Which calculation makes them disappear?`],
      solution: String.raw`--
We have four equations with four unknown numbers. The arithmetic part disappears if we take differences twice, because its first differences are constant (A1.9.3).

__Differences.__ The sums $0,0,1,0$ have the first differences $0,1,-1$ and the second differences $1,-2$. These come only from the geometric part. If $g_1=g$ and the ratio is $r$, then the first differences of $g,gr,gr^2,\dots$ are $g(r-1),\,g(r-1)r,\dots$, and the second differences are $g(r-1)^2$ and $g(r-1)^2r$. So
$$g(r-1)^2=1,\qquad g(r-1)^2r=-2.$$
Divide: $r=-2$, and then $g=\frac19$.

__The arithmetic part.__ It starts with $a_1=-\frac19$ and $a_2=-gr=\frac29$, so the common difference is $\frac13$.

__The tenth term.__
$$\begin{aligned}a_{10}&=-\frac19+9\cdot\frac13=\frac{26}9,\\g_{10}&=\frac19\cdot(-2)^9=-\frac{512}9.\end{aligned}$$
The sum is $-\frac{486}9=-54$.`
    },
    "rv-thirteen": {
      kind: "review", slug: "2014-fermat-contest-25", uses: ["A1.5", "A1.6"],
      answer: "D", prompt: "Enter the letter of your choice.",
      hints: [String.raw`How far apart are $P$ and $Q$ horizontally?`, String.raw`The slope between two points of a parabola depends only on the sum of their $x$-coordinates.`],
      solution: String.raw`--
There are many letters, so collect what the conditions say about sums and differences.

__The segment.__ The slope is $\frac{12}5$ and the length is $13$. So the horizontal distance is $5$ and the vertical one is $12$. Let $w=r+t$. The slope of the line through two points of $y=x^2+px+q$ is $w+p$ (A1.6.6). Here $p=-\frac m5$, so
$$w=\frac{12}5+\frac m5=\frac{m+12}5.$$

__The sum.__ We have $s+u=(r^2+t^2)-\frac m5w+\frac{2n}5$. From the sum $w$ and the difference $5$ we get $r^2+t^2=\frac{w^2+25}2$ (A1.1.6). So the condition $r+s+t+u=27$ is
$$w+\frac{w^2+25}2-\frac m5w+\frac{2n}5=27.$$
Multiply by $50$ and put in $5w=m+12$:
$$\begin{aligned}&10(m+12)+(m+12)^2+625\\&\quad-2m(m+12)+20n=1350.\end{aligned}$$
This becomes $20n=m^2-10m+461=(m-5)^2+436$.

__Counting.__ Let $k=m-5$. Then $k\ge-4$, and $k^2+436$ must be a multiple of $20$. So $k$ is even, and $k^2$ ends in $4$ (because $k^2+6$ must end in $0$). So $k$ ends in $2$ or $8$. Then $k=2j$ with $4j^2+436=4(j^2+109)$, where $j^2$ ends in $1$ or $6$, so this is really a multiple of $20$. From $n\le1000$ we get $k^2\le19{,}564$, so $k\le139$.

The positive values are $2,8,12,18,\dots,132,138$, two for each of the $14$ tens. These are $28$. The only negative value is $k=-2$. So there are $29$ pairs, choice (D).`
    },
    "rv-ff": {
      kind: "review", slug: "2020-mmaths-individual-10", uses: ["A1.5", "A1.6"],
      answer: "3", prompt: "Enter a number.",
      hints: [String.raw`What does $f(f(1))=0$ say about the number $f(1)$?`, String.raw`You know both roots of $f$ in terms of its coefficients. Use their sum first.`],
      solution: String.raw`--
The outer $f$ has the value $0$. So the inputs $f(1)$ and $-f(-1)$ are roots of $f$. They are different, so they are the two roots.

Let $f(x)=ax^2+bx+c$. Then the roots are $a+b+c$ and $-(a-b+c)$.

__The sum.__ It is $2b$, and by {{go:A1.5:thm-vieta|Vieta's formulas}} it is $-\frac ba$. Since $b\ne0$, $a=-\frac12$.

__The product.__ It is $-(a+c+b)(a+c-b)=b^2-(a+c)^2$, and also $\frac ca=-2c$. So
$$b^2-\left(c-\frac12\right)^2=-2c.$$
The numbers $B=2b$ and $C=2c$ are integers, not $0$. Multiply by $4$: $B^2-(C-1)^2=-4C$. So $B^2=C^2-6C+1$, or
$$(C-3)^2-B^2=8.$$
The factors $C-3-B$ and $C-3+B$ differ by $2B$, so both are even or both are odd. The product is $8$, so they are $2$ and $4$ or $-2$ and $-4$, in some order. Half their sum is $C-3=\pm3$. So $C=6$ or $C=0$, and $0$ is not allowed.

So $f(0)=c=3$. Test with $B=1$: $f(x)=-\frac12x^2+\frac12x+3$ has $f(1)=3$ and $-f(-1)=-2$, and both are roots.`
    },
    "rv-shift": {
      kind: "review", slug: "1993-aime-5", uses: ["A1.6", "A1.9", "A1.10"],
      answer: "763", prompt: "Enter a number.",
      hints: [String.raw`Which single shift takes $P_0$ to $P_{20}$?`],
      solution: String.raw`--
Each step moves the variable. All steps together move it once: $P_{20}(x)=P_0(x-1-2-\dots-20)=P_0(x-210)$.

Now we need only the coefficient of $x$, so we do not multiply out everything. Look at each term of $P_0(x-210)$:

- $(x-210)^3$ gives $3\cdot210^2$.
- $313(x-210)^2$ gives $-313\cdot2\cdot210$.
- $-77(x-210)$ gives $-77$.
- $-8$ gives nothing.

Take out $210$ from the first two: $210\,(630-626)=840$. So the coefficient is $840-77=763$.`
    }
  }
};
