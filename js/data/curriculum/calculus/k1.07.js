// Calculus, Chapter K1.7: Estimates and Convexity (calculus/K1.7). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.7.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_07.py; figures by figures/k1_07.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.7"] = {
  title: "Estimates and Convexity",
  opening: { body: String.raw`What is $\sqrt{50}$? It is a little more than $7$. The function $\sqrt x$ has the slope $\tfrac1{2\cdot7}=\tfrac1{14}$ at $49$. So one step to the right adds about $\tfrac1{14}$:
$$\sqrt{50}\approx7+\tfrac1{14}=7.0714\ldots$$
The true value is $7.07106\ldots$ The estimate is off by less than $0.0004$.

Now look at {{ref:fig:bend}}. The curve $y=\sqrt x$ bends downward, so it lies __below__ its tangent everywhere, and the estimate had to be a little too large. This is more than a remark about decimals. It is an inequality that holds for all $x\ge0$:
$$\sqrt x\le7+\tfrac1{14}(x-49).$$

{{fig:bend}}

{{item:c-open}}

A tangent line gives both an estimate and an inequality. The first two sections are about estimates: how good they are (K1.7.1), and what the slope says about the change over a longer distance (K1.7.2). The last two are about inequalities: curves that bend only one way (K1.7.3), and what to do with the others (K1.7.4).

### What you need

- Tangent lines (K1.1.4) and the derivatives of Chapter K1.5.
- The mean value theorem (K1.4.1) and rising and falling (K1.4.2).
- AM-GM (A2.11.1), for comparison.` },
  sections: {
    "K1.7.1": { body: String.raw`For small $h$,
$$f(a+h)\approx f(a)+f'(a)h.$$
For a polynomial this was our first definition of the derivative: what is left out contains the factor $h^2$. For other functions it is true in the same sense, and the second derivative tells how much is left out.

:::theorem thm-error | The error of a tangent estimate | tangent estimate; error bound
Suppose that $|f''(x)|\le M$ for all $x$ between $a$ and $a+h$. Then
$$\bigl|f(a+h)-f(a)-f'(a)h\bigr|\le\frac{Mh^2}2.$$
:::

__Proof.__ Let $h>0$. For $0\le t\le h$ let
$$d(t)=f(a+t)-f(a)-f'(a)t-\tfrac M2t^2.$$
Then $d(0)=0$, and $d'(t)=f'(a+t)-f'(a)-Mt$, so $d'(0)=0$ too. And $d''(t)=f''(a+t)-M\le0$. So $d'$ never rises, which makes $d'(t)\le0$, and then $d$ never rises, so $d(h)\le0$. This is one half of the claim. The other half is the same with $+\tfrac M2t^2$ and the signs reversed. For $h\lt0$ go to the left instead. $\square$

For $\sqrt x$ near $49$ we have $f''(x)=-\tfrac14x^{-3/2}$, which is at most $\tfrac1{4\cdot343}$ in size. So the error at $50$ is at most $\tfrac1{2744}\approx0.00036$, as we saw.

{{item:ex-aime87}}

The derivative found the two candidates at once. The exact check was then easy.

{{item:ex-hmmt14}}

{{item:c-side}}

### Relative changes

If a side of a square grows by $1$ percent, its area grows by about $2$ percent. In general, if $x$ grows by a small part $p$, then $x^r$ grows by about the part $rp$, because $(1+p)^r\approx1+rp$. This is the tangent of $x^r$ at $1$. It works for negative and for fractional $r$ too. For example, $\tfrac1{1.003}\approx0.997$ and $\sqrt{1.02}\approx1.01$.

### Practice

{{item:p-leh11}}

{{item:p-ahsme78}}

{{item:p-ahsme71}}

{{item:p-leh06}}

{{item:p-tenth}}

{{item:p-pi}}` },
    "K1.7.2": { body: String.raw`A tangent estimate is good only near one point. Over a long distance use the mean value theorem: the change $f(y)-f(x)$ equals $(y-x)f'(c)$ for some $c$ between $x$ and $y$.

:::theorem thm-slope | The slope bounds the change | slope bound; Lipschitz
If $m\le f'\le M$ between $x$ and $y$, and $x\lt y$, then
$$m(y-x)\le f(y)-f(x)\le M(y-x).$$
In particular, if $|f'|\le M$, then $|f(y)-f(x)|\le M|y-x|$.
:::

For example, $|\sin x-\sin y|\le|x-y|$ for all $x$ and $y$, because the slope of sine is at most $1$ in size.

Sometimes a problem gives only the last inequality and no derivative. You should still read it as "the slope is never more than $M$". It allows corners.

{{item:ex-amc22}}

{{item:ex-harm}}

The same argument shows that $1+\tfrac12+\cdots+\tfrac1n$ lies between $\ln(n+1)$ and $1+\ln n$. So this sum grows without end, but very slowly. For $n=1{,}000{,}000$ it is less than $15$.

### Practice

{{item:p-lip}}

{{item:p-twoends}}

{{item:p-loglarge}}

{{item:p-sinprove}}

{{item:p-umd17}}` },
    "K1.7.3": { body: String.raw`The second derivative is the slope of the slope. If $f''>0$, then the slope rises, and the curve bends upward like a bowl.

:::definition def-convex | Convex and concave | convex; concave; second derivative
A function is __convex__ on an interval if $f''(x)\ge0$ there, and __concave__ if $f''(x)\le0$ there.
:::

For example, $x^2$, $e^x$ and $\tfrac1x$ (for $x>0$) are convex. $\sqrt x$ and $\ln x$ are concave. $\sin x$ is concave from $0$ to $\pi$, since $-\sin x\le0$ there. $x^3$ is convex for $x\ge0$ and concave for $x\le0$.

:::theorem thm-above | Tangents and chords | tangent line inequality; convex
Let $f$ be convex on an interval. Then there
- the curve lies above every tangent: $f(x)\ge f(m)+f'(m)(x-m)$,
- the curve lies below every chord, between the ends of the chord.

For concave functions both are reversed. If $f''>0$ except at single points, then equality holds only at the point of tangency and at the ends of the chord.
:::

__Proof.__ Let $d(x)=f(x)-f(m)-f'(m)(x-m)$. Then $d(m)=0$, $d'(m)=0$ and $d''=f''\ge0$. So $d'$ never falls. It is at most $0$ before $m$ and at least $0$ after it. So $d$ is smallest at $m$, where it is $0$.

For the chord, let $x$ be a point between the ends $u$ and $v$. The tangent at $x$ passes below the curve at both ends, so it passes below the chord's ends. So at $x$ itself the height $f(x)$ of the tangent is at most the height of the chord. $\square$

{{fig:convex}}

### Adding tangents

Take several numbers $x_1,\dots,x_n$ with the mean $m$. Draw the tangent at $m$, as in {{ref:fig:convex}}, and use it for each of the numbers:
$$f(x_i)\ge f(m)+f'(m)(x_i-m).$$
Add all $n$ inequalities. The numbers $x_i-m$ have the sum $0$, so the slope disappears. What is left is a famous inequality.

:::theorem thm-jensen | Jensen's inequality | Jensen's inequality; convex function
If $f$ is convex on an interval and $x_1,\dots,x_n$ lie in it, then
$$\frac{f(x_1)+\cdots+f(x_n)}n\ge f\left(\frac{x_1+\cdots+x_n}n\right).$$
If $f$ is concave, the inequality is reversed. If $f''\ne0$ except at single points, then equality holds only when all $x_i$ are equal.
:::

So if the __sum__ of the numbers is fixed and $f$ is convex, then the sum of the $f(x_i)$ is smallest when all numbers are equal. There is nothing to solve. You only have to check one sign.

AM-GM is a special case. For the concave function $\ln x$, Jensen's inequality says that the mean of the logarithms is at most the logarithm of the mean:
$$\ln\sqrt[n]{x_1\cdots x_n}\le\ln\frac{x_1+\cdots+x_n}n.$$

{{item:ex-ahsme87}}

{{item:ex-triangle}}

{{item:c-jensen}}

### Weights

If some of the numbers are repeated, Jensen's inequality gives a version with weights. Let $w_1,\dots,w_n$ be positive with the sum $1$. Then for a convex $f$
$$w_1f(x_1)+\cdots+w_nf(x_n)\ge f(w_1x_1+\cdots+w_nx_n).$$
The proof is the same: use the tangent at $m=w_1x_1+\cdots+w_nx_n$, and multiply each inequality by its weight before you add.

### Practice

{{item:p-fourth}}

{{item:p-pumac09}}

{{item:p-rootsum}}

{{item:p-sines}}

{{item:p-xlnx}}` },
    "K1.7.4": { body: String.raw`Jensen's inequality needs a curve that bends one way. But look at its proof again. We used only __one__ tangent, the one at the mean. So it is enough that the curve lies above this single line, wherever the variables can be.

{{item:ex-trick}}

The factor $(x-1)^2$ was no accident. The line touches the curve at $1$, so by Chapter K1.2 the difference has a double root there. This makes the check easy: divide by $(x-1)^2$ and look at the sign of the rest.

:::theorem thm-trick | The tangent line trick | tangent line trick
Let $x_1,\dots,x_n$ have a fixed sum with the mean $m$. If
$$f(x)\ge f(m)+f'(m)(x-m)$$
for all $x$ that the variables can take, then $f(x_1)+\cdots+f(x_n)\ge n\,f(m)$.
:::

If the sum has its smallest value at $x_1=\cdots=x_n=m$ and a straight line works at all, then it must be the tangent at $m$. So there is no choice of slope to make.

{{item:c-fails}}

### A line that touches twice

{{item:ex-girls}}

{{fig:double}}

### Other conditions

The slope disappeared because the sum was fixed. If instead $x^2+y^2+z^2$ is fixed, compare $f(x)$ with $A+Bx^2$. If the product is fixed, compare $f(x)$ with $A+B\ln x$. Choose $A$ and $B$ so that the curves touch at the expected point, that is, so that the values and the derivatives agree.

{{item:ex-log}}

### Practice

{{item:p-tl1}}

{{item:p-tl2}}

{{item:p-tl3}}

{{item:p-tl4}}` },
  },
  close: { body: String.raw`### What this chapter established

- Near $a$, $f(a+h)\approx f(a)+f'(a)h$, and the error is at most $\tfrac M2h^2$ if $|f''|\le M$ (K1.7.1).
- If the slope stays between $m$ and $M$, the change over the distance $d$ stays between $md$ and $Md$ (K1.7.2).
- A convex curve lies above its tangents and below its chords. So for a fixed sum, the sum of $f(x_i)$ is smallest when all $x_i$ are equal (K1.7.3).
- If $f$ is not convex, compare it with the one tangent at the expected point. The difference has a double factor (K1.7.4).

### Signals to look for

- "Closest integer" or "correct to five decimals" with a root near a perfect power: tangent estimate, and then a bound.
- $|f(x)-f(y)|\le M|x-y|$: read it as a speed limit.
- A sum of one function of each variable, with a fixed sum of the variables: check the sign of $f''$, and then Jensen.
- The same, but $f''$ changes sign: the tangent line trick.
- A fixed product: put $\ln x$ in the place of the line. A fixed sum of squares: $x^2$.
- The best numbers cannot be equal, or the function hides a square: a line that touches twice.

### Where this goes next

In Chapter K1.8 we ask the opposite question: a slope is known at every point, and we want the function. The answer is an area, and it gives averages, probabilities and volumes.

### Reference cards

- [[jensens-inequality]] Convex functions and the mean
- [[tangent-line-trick]] One tangent instead of convexity
- [[sqrt-approximation]] Square roots near a perfect square
- [[am-gm]] The special case of the logarithm` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Use the tangent of $y=\sqrt x$ at $x=100$ to estimate $\sqrt{102}$.`,
      answer: "10.1",
      solution: String.raw`The slope at $100$ is $\tfrac1{20}$, so the estimate is $10+\tfrac2{20}=10.1$. The true value is $10.0995\ldots$`,
    },
    "ex-aime87": {
      kind: "example",
      slug: "1987-aime-12",
      title: String.raw`How wide is a gap between cubes?`,
      solution: String.raw`We need a whole number $m$ strictly between $n^3$ and $(n+0.001)^3$. Since $n^3$ is a whole number, this means
$$(n+0.001)^3-n^3>1.$$
The derivative of $x^3$ is $3x^2$, so the left side is about $0.003n^2$. This is $1$ for $n^2\approx333$, so $n$ is $18$ or $19$.

Now be exact. The left side is $0.003n^2+0.000003n+0.000000001$. For $n=18$ it is $0.972+0.000054+\cdots\lt1$. For $n=19$ it is already more than $1.083$. The smallest $n$ is $19$, and then $m=19^3+1$.`,
    },
    "ex-hmmt14": {
      kind: "example",
      slug: "2014-hmmt-february-algebra-2",
      title: String.raw`The nearest integer, with a proof`,
      solution: String.raw`The function $f(x)=x^{1/4}$ has at $5^4=625$ the value $5$ and the slope $\tfrac14\cdot625^{-3/4}=\tfrac1{4\cdot125}=\tfrac1{500}$. The two roots are $f(626)$ and $f(624)$. So the denominator is about $\tfrac2{500}$, and the fraction is about $250$.

How sure can we be? We have $f''(x)=-\tfrac3{16}x^{-7/4}$. Near $625$ its size is about $\tfrac3{16\cdot78{,}125}=0.0000024$. So each of the two estimates is off by at most about $0.0000012$, and the denominator $0.004$ by at most $0.0000025$. That is less than a part in $1{,}000$. So the fraction differs from $250$ by less than $0.3$, and the nearest integer is $250$.`,
    },
    "c-side": {
      kind: "checkpoint",
      q: String.raw`You estimate $\sqrt[3]{28}$ with the tangent of $\sqrt[3]x$ at $27$, and $(3.01)^3$ with the tangent of $x^3$ at $3$. Are the estimates too large or too small?`,
      choices: [String.raw`Both are too small.`, String.raw`Both are too large.`, String.raw`The first is too large and the second too small.`, String.raw`The first is too small and the second too large.`],
      answer: "C",
      solution: String.raw`The cube root has a negative second derivative for $x>0$. Its curve bends downward and lies below the tangent, so the estimate $3+\tfrac1{27}$ is too large. The curve $x^3$ bends upward for $x>0$ and lies above its tangent, so the estimate $27.27$ is too small: $(3.01)^3=27.270901$.`,
    },
    "p-leh11": {
      kind: "practice",
      slug: "2011-lehigh-math-contest-13",
      answer: "0.000167",
      solution: String.raw`The slope of $\sqrt x$ at $9{,}000{,}000$ is $\tfrac1{2\cdot3000}=\tfrac1{6000}=0.0001666\ldots$ The second derivative is tiny, so this is the difference for one step to many places. Rounded, it is $0.000167$.`,
    },
    "p-ahsme78": {
      kind: "practice",
      slug: "1978-ahsme-18",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The slope of $\sqrt x$ is $\tfrac1{2\sqrt x}$, and it is $0.01$ at $x=2500$. So $n$ is close to $2500$.

Now be exact. By the mean value theorem the difference is $\tfrac1{2\sqrt c}$ with $n-1\lt c\lt n$. For $n=2500$ we have $c\lt2500$, so the difference is more than $0.01$. For $n=2501$ we have $c>2500$, so it is less. The answer is $2501$, choice (C).`,
    },
    "p-ahsme71": {
      kind: "practice",
      slug: "1971-ahsme-13",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The tangent estimate is $1+10\cdot0.0025=1.025$. That is not enough for the fifth decimal. The next term of the binomial expansion is $45\cdot0.0025^2=0.00028125$, and the one after it is $0.0000019$. The sum is $1.0252831\ldots$, which rounds to $1.02528$. The digit is $8$, choice (E).

The middle term is half the second derivative times $h^2$: the second derivative of $x^{10}$ at $1$ is $90$.`,
    },
    "p-leh06": {
      kind: "practice",
      slug: "2006-lehigh-math-contest-17",
      answer: "6",
      solution: String.raw`$9^3=729$ and the slope of $\sqrt[3]x$ there is $\tfrac1{3\cdot81}=\tfrac1{243}$. So $\sqrt[3]{829}$ is a little less than $9+\tfrac{100}{243}\approx9.41$. The logarithm is a little less than $3$. Half of the sum is about $6.2$, and the nearest integer is $6$.`,
    },
    "p-tenth": {
      kind: "practice",
      problem: String.raw`Find the integer closest to $\dfrac1{\sqrt[3]{1001}-10}$.`,
      answer: "300",
      solution: String.raw`The slope of $\sqrt[3]x$ at $1000$ is $\tfrac1{3\cdot100}$, so the denominator is about $\tfrac1{300}$. For a proof let $u=\sqrt[3]{1001}$. Then $u^3-10^3=1$, and $\tfrac1{u-10}=u^2+10u+100$, which is $300.1$ to one decimal.`,
    },
    "p-pi": {
      kind: "practice",
      problem: String.raw`The radius of a ball is measured as $20$ cm, with an error of at most $0.1$ cm. By about how many percent can the calculated volume be wrong? Use the tangent estimate.`,
      answer: "1.5",
      solution: String.raw`The radius is wrong by at most the part $\tfrac{0.1}{20}=0.5$ percent. The volume depends on $r^3$, so its relative error is about $3$ times as large, $1.5$ percent.`,
    },
    "ex-amc22": {
      kind: "example",
      slug: "2022-amc-10b-24",
      title: String.raw`A speed limit of one half`,
      solution: String.raw`The condition says that $f$ never changes faster than $\tfrac12$ per unit. So the outer step gives
$$f(f(800))-f(f(400))\le\tfrac12|f(800)-f(400)|.$$
How far apart can $f(400)$ and $f(800)$ be? The distance $400$ would allow $200$. But we also know $f(300)=f(900)$. Call this height $H$. From $300$ to $400$ the function changes by at most $50$, and from $800$ to $900$ also by at most $50$. So $f(400)$ and $f(800)$ both lie within $50$ of $H$, and they are at most $100$ apart. The expression is at most $50$.

Can it be $50$? We need $f(400)=H-50$ and $f(800)=H+50$, and then $f$ must rise with the slope $\tfrac12$ all the way from $H-50$ to $H+50$. With $H=600$ these are the places $550$ and $650$. Draw straight lines through the points
$$\begin{aligned}&(300,600),\ (400,550),\ (550,575),\\&(650,625),\ (800,650),\ (900,600).\end{aligned}$$
No slope is more than $\tfrac12$ in size, and $f(650)-f(550)=50$. So the answer is $50$, choice (B).`,
    },
    "ex-harm": {
      kind: "example",
      title: String.raw`Sums of reciprocals`,
      problem: String.raw`Show that $\dfrac1{n+1}\lt\ln(n+1)-\ln n\lt\dfrac1n$ for every positive whole number $n$. Then find the first digit after the decimal point of
$$S=\frac1{1001}+\frac1{1002}+\cdots+\frac1{2000}.$$`,
      solution: String.raw`The slope of $\ln x$ is $\tfrac1x$. Between $n$ and $n+1$ it lies strictly between $\tfrac1{n+1}$ and $\tfrac1n$, and the distance is $1$. That is the first part.

Read it as a bound for a reciprocal:
$$\ln(k+1)-\ln k\lt\frac1k\lt\ln k-\ln(k-1).$$
Add this for $k=1001$ to $2000$. Nearly everything cancels:
$$\ln\tfrac{2001}{1001}\lt S\lt\ln\tfrac{2000}{1000}=\ln2.$$
Both bounds are near $0.693$. (The left one is $0.6926\ldots$) So the first digit is $6$.`,
    },
    "p-lip": {
      kind: "practice",
      problem: String.raw`A function $f$ satisfies $|f(x)-f(y)|\le3|x-y|$ for all real $x$ and $y$, and $f(0)=f(10)=0$. What is the largest possible value of $f(4)$?`,
      answer: "12",
      solution: String.raw`From $0$ the function can climb to at most $3\cdot4=12$ at $x=4$. From the other end it can be at most $3\cdot6=18$ there. So $f(4)\le12$. A function that rises with slope $3$ until $x=4$ and then falls with slope $-2$ reaches it.`,
    },
    "p-twoends": {
      kind: "practice",
      problem: String.raw`A function $f$ has $f(0)=2$ and $f(6)=14$, and $1\le f'(x)\le4$ for all $x$. What is the smallest possible value of $f(2)$? (The derivative may jump at single points.)`,
      answer: "4",
      solution: String.raw`From $0$: $f(2)\ge2+2\cdot1=4$. From $6$: $f(6)-f(2)\le4\cdot4=16$, so $f(2)\ge-2$. Both must hold, so $f(2)\ge4$. This is reached with the slope $1$ up to $x=2$ and then the slope $\tfrac{10}4$.`,
    },
    "p-loglarge": {
      kind: "practice",
      problem: String.raw`Find the whole number closest to $1000\ln\dfrac{1003}{1000}$.`,
      answer: "3",
      solution: String.raw`The slope of $\ln x$ between $1000$ and $1003$ lies between $\tfrac1{1003}$ and $\tfrac1{1000}$. So the difference of the logarithms lies between $\tfrac3{1003}$ and $\tfrac3{1000}$, and $1000$ times it between $2.99$ and $3$.`,
    },
    "p-sinprove": {
      kind: "practice",
      problem: String.raw`Prove that $|\cos3x-\cos3y|\le3|x-y|$ for all real $x$ and $y$.`,
      proof: true,
      solution: String.raw`The function $\cos3x$ has the derivative $-3\sin3x$, which is at most $3$ in size. So {{ref:thm-slope}} with $M=3$ gives the claim.`,
    },
    "p-umd17": {
      kind: "practice",
      slug: "2017-umd-hsmc-part-i-23",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      hints: [String.raw`The number $2a+b$ is a slope of $f$. Where?`],
      solution: String.raw`Since $f'(x)=2ax+b$, we look for the largest possible slope at $x=1$.

A quadratic is fixed by three values. Use the values at $0$, $\tfrac12$ and $1$. From $f(0)=c$, $f\left(\tfrac12\right)=\tfrac a4+\tfrac b2+c$ and $f(1)=a+b+c$ we get
$$3f(1)-4f\left(\tfrac12\right)+f(0)=2a+b.$$
Each value is between $-1$ and $1$. So $2a+b\le3+4+1=8$. Equality needs $f(1)=1$, $f\left(\tfrac12\right)=-1$ and $f(0)=1$, so $f(x)=8x^2-8x+1$. This is $2(2x-1)^2-1$, and it does stay between $-1$ and $1$. The answer is (C).

So even on a short interval a small quadratic can be steep, but not steeper than this.`,
    },
    "ex-ahsme87": {
      kind: "example",
      slug: "1987-ahsme-19",
      title: String.raw`On which side of 0.125?`,
      solution: String.raw`$\sqrt{65}-\sqrt{63}=\dfrac2{\sqrt{65}+\sqrt{63}}$, and the denominator is about $16$. This gives $0.125$, exactly halfway between $0.12$ and $0.13$. So we must know on which side the number lies.

The square root is concave. So the mean of $\sqrt{63}$ and $\sqrt{65}$ is less than $\sqrt{64}=8$. So the denominator is less than $16$, and the difference is a little more than $0.125$. The nearest choice is $0.13$, which is (B).`,
    },
    "ex-triangle": {
      kind: "example",
      slug: "2017-bmt-geometry-7",
      title: String.raw`The best triangle in a circle`,
      solution: String.raw`Shrink the plane in the $y$-direction by the factor $\tfrac34$. The ellipse becomes a circle of radius $3$, and every area is multiplied by $\tfrac34$. So we look for the largest triangle in a circle of radius $3$.

With the angles $A$, $B$, $C$ let $2A$, $2B$, $2C$ be the central angles. The area is
$$\tfrac92\bigl(\sin2A+\sin2B+\sin2C\bigr).$$
We may take the center inside the triangle or on a side. Otherwise one angle is obtuse, and we can move its vertex to the far side of the longest side, where it is higher above that side, so the area grows. Then all three central angles lie between $0$ and $\pi$, where the sine is concave. Their sum is $2\pi$. By Jensen the sum of the sines is at most $3\sin\tfrac{2\pi}3=\tfrac{3\sqrt3}2$, and the area is at most $\tfrac{27\sqrt3}4$. Equality holds for the equilateral triangle.

Back in the ellipse, divide by $\tfrac34$: the largest area is $9\sqrt3$.`,
    },
    "c-jensen": {
      kind: "checkpoint",
      q: String.raw`Nonnegative numbers $a$, $b$, $c$ have the sum $3$. For which function does Jensen's inequality show that $f(a)+f(b)+f(c)$ is smallest at $a=b=c=1$?`,
      choices: [String.raw`$f(x)=\sqrt x$`, String.raw`$f(x)=x^3$`, String.raw`$f(x)=\dfrac1{1+x^2}$`, String.raw`For all three, since everything is symmetric`],
      answer: "B",
      solution: String.raw`$x^3$ is convex for $x\ge0$. The square root is concave, so for it the sum is __largest__ at $a=b=c$. The third function has $f''(x)=\tfrac{6x^2-2}{(1+x^2)^3}$, which is negative for small $x$ and positive for larger $x$, so Jensen's inequality does not apply. Symmetry alone proves nothing.`,
    },
    "p-fourth": {
      kind: "practice",
      problem: String.raw`Real numbers $x$, $y$, $z$ have the sum $6$. Find the smallest value of $x^4+y^4+z^4$.`,
      answer: "48",
      solution: String.raw`The second derivative of $x^4$ is $12x^2\ge0$, so the function is convex. The smallest value is at $x=y=z=2$: $3\cdot16=48$.`,
    },
    "p-pumac09": {
      kind: "practice",
      slug: "2009-pumac-division-a-algebra-5",
      answer: "8",
      solution: String.raw`Odd $n$ fail, because for $x=225^\circ$ both terms are negative. So let $n=2k$, $a=\sin^2x$ and $b=\cos^2x$. Then $a+b=1$, and we need the smallest value of $a^k+b^k$. The function $t^k$ is convex for $t\ge0$, so the smallest value is at $a=b=\tfrac12$. It is $\tfrac2{2^k}$.

The condition is $\tfrac2{2^k}\ge\tfrac1{2k}$, or $2^k\le4k$. It holds for $k=1,2,3,4$, with equality for $k=4$. For $k=5$ we have $32>20$, and from then on doubling grows faster. So $n=8$.`,
    },
    "p-rootsum": {
      kind: "practice",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ have the sum $3$. Find the largest value of $\sqrt{5a+4}+\sqrt{5b+4}+\sqrt{5c+4}$.`,
      answer: "9",
      solution: String.raw`$\sqrt{5x+4}$ is a square root of a linear expression, so it is concave. The largest value is at $a=b=c=1$: $3\cdot3=9$.`,
    },
    "p-sines": {
      kind: "practice",
      problem: String.raw`Find the largest value of $\sin A\sin B\sin C$ for the angles of a triangle.`,
      answer: "3sqrt(3)/8",
      solution: String.raw`Take logarithms. The function $\ln\sin x$ has the derivative $\tfrac{\cos x}{\sin x}$ and the second derivative $-\tfrac1{\sin^2x}\lt0$. So it is concave, and the sum of the logarithms is largest at $A=B=C=60^\circ$. The product is $\left(\tfrac{\sqrt3}2\right)^3=\tfrac{3\sqrt3}8$.`,
    },
    "p-xlnx": {
      kind: "practice",
      problem: String.raw`Prove that $x\ln x+y\ln y\ge(x+y)\ln\dfrac{x+y}2$ for all positive $x$ and $y$.`,
      proof: true,
      solution: String.raw`The function $f(x)=x\ln x$ has the derivative $\ln x+1$ and the second derivative $\tfrac1x>0$. So it is convex, and Jensen's inequality for two numbers says
$$\frac{x\ln x+y\ln y}2\ge\frac{x+y}2\ln\frac{x+y}2.$$
Multiply by $2$.`,
    },
    "ex-trick": {
      kind: "example",
      title: String.raw`A curve that bends both ways`,
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ have the sum $3$. Find the smallest value of
$$\frac1{1+a^2}+\frac1{1+b^2}+\frac1{1+c^2}.$$`,
      solution: String.raw`We saw that $f(x)=\tfrac1{1+x^2}$ is not convex for small $x$. We guess that the smallest value is at $a=b=c=1$. There $f(1)=\tfrac12$ and
$$f'(x)=-\frac{2x}{(1+x^2)^2},\qquad f'(1)=-\frac12.$$
The tangent at $1$ is $y=\tfrac12-\tfrac12(x-1)=1-\tfrac x2$. Is the curve above it for all $x\ge0$?
$$\frac1{1+x^2}-1+\frac x2=\frac{x^3-2x^2+x}{2(1+x^2)}=\frac{x(x-1)^2}{2(1+x^2)}\ge0.$$
Yes. Add the inequality for $a$, $b$ and $c$:
$$\frac1{1+a^2}+\frac1{1+b^2}+\frac1{1+c^2}\ge3-\frac{a+b+c}2=\frac32.$$
Equality holds at $a=b=c=1$. So the smallest value is $\tfrac32$.

There is equality at $x=0$, too. But three numbers from $\{0,1\}$ with the sum $3$ must all be $1$.`,
    },
    "c-fails": {
      kind: "checkpoint",
      q: String.raw`Nonnegative $a$, $b$, $c$ have the sum $3$. For $f(x)=\dfrac1{x^2+2}$ the tangent at $1$ gives
$$f(x)-\frac{5-2x}9=\frac{(x-1)^2(2x-1)}{9(x^2+2)}.$$
What follows for $S=f(a)+f(b)+f(c)$?`,
      choices: [String.raw`$S\ge1$, by adding the three inequalities`, String.raw`$S\le1$, by adding the three inequalities`, String.raw`The trick does not prove $S\ge1$, and in fact $S$ can be less than $1$`, String.raw`$S\ge1$, but a different method is needed`],
      answer: "C",
      solution: String.raw`The difference is negative for $x\lt\tfrac12$, so the curve is not above the line everywhere. And $S\ge1$ is false: for $(0,\tfrac32,\tfrac32)$ the sum is $\tfrac12+2\cdot\tfrac4{17}=\tfrac{33}{34}\lt1$. Equal numbers are not always best. The check of the sign is the proof, not a formality.`,
    },
    "ex-girls": {
      kind: "example",
      slug: "2025-girls-in-math-at-yale-individual-10",
      title: String.raw`Four numbers that cannot be equal`,
      solution: String.raw`The mean is $\tfrac34$, but the function is complicated there. Look for a line that lies below the curve. The first three terms are a square:
$$f(x)=x^2(x-1)^2-8x+128.$$
So $f(x)\ge128-8x$, with equality at $x=0$ and at $x=1$. This line touches the curve twice. {{ref:fig:double}} shows what is left when the line is subtracted. Add for the four numbers:
$$f(y)+f(a)+f(l)+f(e)\ge4\cdot128-8\cdot3=488.$$
Equality needs four numbers from $\{0,1\}$ with the sum $3$: three ones and one zero. So the smallest value is $488$.

For equal numbers the sum is larger: each $x^2(x-1)^2$ is then $\tfrac9{256}$.`,
    },
    "ex-log": {
      kind: "example",
      title: String.raw`A fixed product`,
      problem: String.raw`Positive numbers $a$, $b$, $c$ have the product $1$. Prove that $a^2+b^2+c^2\ge a+b+c$.`,
      solution: String.raw`Equality holds at $a=b=c=1$. We want $x^2-x\ge B\ln x$ with equality at $x=1$. The derivatives at $1$ must agree, so $2-1=B$. Let
$$\begin{aligned}d(x)&=x^2-x-\ln x,\\d'(x)&=2x-1-\frac1x=\frac{(2x+1)(x-1)}x.\end{aligned}$$
So $d$ falls until $x=1$ and then rises, and $d(x)\ge d(1)=0$. Add for $a$, $b$, $c$. Since $\ln a+\ln b+\ln c=\ln1=0$, the claim follows.`,
    },
    "p-tl1": {
      kind: "practice",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ have the sum $3$. Find the smallest value of
$$\frac1{a^2+a+1}+\frac1{b^2+b+1}+\frac1{c^2+c+1}.$$`,
      answer: "1",
      solution: String.raw`At $x=1$ the value is $\tfrac13$ and the slope is $-\tfrac39=-\tfrac13$. The tangent is $\tfrac{2-x}3$. Check:
$$\begin{aligned}\frac1{x^2+x+1}-\frac{2-x}3&=\frac{x^3-x^2-x+1}{3(x^2+x+1)}\\&=\frac{(x-1)^2(x+1)}{3(x^2+x+1)}\ge0.\end{aligned}$$
So the sum is at least $\tfrac{6-3}3=1$.`,
    },
    "p-tl2": {
      kind: "practice",
      problem: String.raw`Ten real numbers have the sum $12$. Find the smallest value of the sum of $x^4-4x^3+4x^2+3x$ over the ten numbers.`,
      answer: "36",
      solution: String.raw`The expression is $x^2(x-2)^2+3x\ge3x$, with equality at $0$ and $2$. So the sum is at least $36$. Six twos and four zeros reach it.`,
    },
    "p-tl3": {
      kind: "practice",
      problem: String.raw`Positive numbers $x$, $y$, $z$ satisfy $x^2+y^2+z^2=3$. Find the smallest value of
$$2(x+y+z)+\frac1x+\frac1y+\frac1z.$$`,
      answer: "9",
      hints: [String.raw`The sum of the squares is fixed. Which function of $x$ takes the place of the line?`],
      solution: String.raw`Let $f(x)=2x+\tfrac1x$. At $x=1$ it has the value $3$ and the slope $1$. We need $A+Bx^2$ with $2B=1$ and $A+B=3$, so $B=\tfrac12$ and $A=\tfrac52$. Check:
$$\begin{aligned}2x+\frac1x-\frac52-\frac{x^2}2&=\frac{-x^3+4x^2-5x+2}{2x}\\&=\frac{(x-1)^2(2-x)}{2x}.\end{aligned}$$
Since $x^2\lt3$, we have $x\lt2$, and this is at least $0$. Adding gives at least $\tfrac{15}2+\tfrac32=9$, with equality at $x=y=z=1$.`,
    },
    "p-tl4": {
      kind: "practice",
      problem: String.raw`Positive numbers $a$, $b$, $c$ have the sum $1$. Prove that
$$\frac a{1+a^2}+\frac b{1+b^2}+\frac c{1+c^2}\le\frac9{10}.$$`,
      proof: true,
      solution: String.raw`Let $f(x)=\tfrac x{1+x^2}$. At $x=\tfrac13$ it is $\tfrac3{10}$. The derivative is $\tfrac{1-x^2}{(1+x^2)^2}$, which at $\tfrac13$ is $\tfrac{8/9}{100/81}=\tfrac{18}{25}$. The tangent is $\tfrac3{10}+\tfrac{18}{25}\left(x-\tfrac13\right)=\tfrac{36x+3}{50}$. The difference is
$$\begin{aligned}\frac{36x+3}{50}-\frac x{1+x^2}&=\frac{36x^3+3x^2-14x+3}{50(1+x^2)}\\&=\frac{(3x-1)^2(4x+3)}{50(1+x^2)}\ge0.\end{aligned}$$
Adding gives at most $\tfrac{36+9}{50}=\tfrac9{10}$.`,
    },
    "r-root": {
      kind: "practice",
      problem: String.raw`Use the tangent of $y=\sqrt x$ at $x=64$ to estimate $\sqrt{66}$.`,
      answer: "8.125",
      solution: String.raw`The slope is $\tfrac1{16}$, so the estimate is $8+\tfrac2{16}=8.125$.`,
    },
    "r-slope": {
      kind: "practice",
      problem: String.raw`A function has $f(1)=3$ and $2\le f'(x)\le5$ for all $x$. What is the difference between the largest and the smallest possible value of $f(4)$?`,
      answer: "9",
      solution: String.raw`$f(4)$ lies between $3+3\cdot2=9$ and $3+3\cdot5=18$. Both are reached by straight lines.`,
    },
    "r-next": {
      kind: "practice",
      problem: String.raw`Find the smallest positive whole number $n$ with $\sqrt{n+1}-\sqrt n\lt\dfrac1{50}$.`,
      answer: "625",
      solution: String.raw`The difference is $\tfrac1{2\sqrt c}$ with $n\lt c\lt n+1$. It is less than $\tfrac1{50}$ exactly when $c>625$. For $n=624$ we have $c\lt625$, and for $n=625$ we have $c>625$.`,
    },
    "r-bend": {
      kind: "practice",
      problem: String.raw`For which $x$ does the curve $y=x^3-6x^2+4$ change from bending downward to bending upward?`,
      answer: "2",
      solution: String.raw`The second derivative is $6x-12$. It changes from negative to positive at $x=2$.`,
    },
    "r-pow": {
      kind: "practice",
      problem: String.raw`Find the value of $(1.001)^{20}$, rounded to four decimal places.`,
      answer: "1.0202",
      solution: String.raw`The tangent estimate is $1+20\cdot0.001=1.02$. The next term is $190\cdot0.000001=0.00019$, and the others are much smaller. The value is $1.02019\ldots$`,
    },
    "r-near": {
      kind: "practice",
      problem: String.raw`Find the integer closest to $\dfrac1{\sqrt[5]{100{,}001}-10}$.`,
      answer: "50000",
      solution: String.raw`The slope of $x^{1/5}$ at $10^5$ is $\tfrac1{5\cdot10^4}$. So the denominator is about $\tfrac1{50{,}000}$. Exactly, with $u=\sqrt[5]{100{,}001}$ the fraction is $u^4+10u^3+100u^2+1000u+10^4$. Since $u-10\approx0.00002$, this is only about $0.2$ more than $50{,}000$.`,
    },
    "r-jen": {
      kind: "practice",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ have the sum $3$. Find the largest value of $\sqrt{8a+1}+\sqrt{8b+1}+\sqrt{8c+1}$.`,
      answer: "9",
      solution: String.raw`The function $\sqrt{8x+1}$ is concave. So the largest value is at $a=b=c=1$: $3\cdot3=9$.`,
    },
    "r-six": {
      kind: "practice",
      problem: String.raw`Real numbers satisfy $x^2+y^2=2$. Find the smallest value of $x^6+y^6$.`,
      answer: "2",
      solution: String.raw`Let $u=x^2$ and $v=y^2$ with $u+v=2$. The function $u^3$ is convex for $u\ge0$. So $u^3+v^3\ge2\cdot1=2$.`,
    },
    "r-lip": {
      kind: "practice",
      problem: String.raw`A function satisfies $|f(x)-f(y)|\le2|x-y|$ for all real $x$ and $y$, and $f(0)=f(10)=0$. What is the largest value that $f(x)$ can have for a number $x$ between $0$ and $10$?`,
      answer: "10",
      solution: String.raw`At $x$ between $0$ and $10$ we have $f(x)\le2x$ and $f(x)\le2(10-x)$. The smaller of the two is largest at $x=5$, where it is $10$. The function that rises with slope $2$ until $5$ and then falls with slope $-2$ reaches it.`,
    },
    "r-trick": {
      kind: "practice",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$, $d$ have the sum $4$. Find the smallest value of
$$\frac1{1+a^2}+\frac1{1+b^2}+\frac1{1+c^2}+\frac1{1+d^2}.$$`,
      answer: "2",
      solution: String.raw`From {{ref:ex-trick}}, $\tfrac1{1+x^2}\ge1-\tfrac x2$ for $x\ge0$. Adding gives at least $4-\tfrac42=2$, with equality when all four are $1$.`,
    },
    "r-harm": {
      kind: "practice",
      problem: String.raw`Let $S=\dfrac1{101}+\dfrac1{102}+\cdots+\dfrac1{300}$. Find the whole number closest to $10S$.`,
      answer: "11",
      solution: String.raw`$S$ lies between $\ln\tfrac{301}{101}\approx1.092$ and $\ln\tfrac{300}{100}=\ln3\approx1.099$. So $10S\approx11$.`,
    },
    "r-tanproof": {
      kind: "practice",
      problem: String.raw`Prove that $\tan A+\tan B+\tan C\ge3\sqrt3$ for the angles of an acute triangle.`,
      proof: true,
      solution: String.raw`The derivative of $\tan x$ is $1+\tan^2x$, and the second derivative is $2\tan x(1+\tan^2x)$, which is positive for $0\lt x\lt\tfrac\pi2$. So the tangent is convex there. By Jensen's inequality the sum is at least $3\tan60^\circ=3\sqrt3$.`,
    },
    "ch-halfangle": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $\dfrac1{\sin\frac A2}+\dfrac1{\sin\frac B2}+\dfrac1{\sin\frac C2}$ for the angles of a triangle.`,
      answer: "6",
      solution: String.raw`Let $f(x)=\tfrac1{\sin x}$ for $0\lt x\lt\tfrac\pi2$. Then $f'(x)=-\tfrac{\cos x}{\sin^2x}$, and
$$f''(x)=\frac{\sin^2x+2\cos^2x}{\sin^3x}>0.$$
So $f$ is convex. The half angles have the sum $90^\circ$ and the mean $30^\circ$. By Jensen's inequality the sum is at least $3\cdot\tfrac1{\sin30^\circ}=6$, with equality for the equilateral triangle.`,
    },
    "ch-euler": {
      kind: "practice",
      problem: String.raw`Prove that for every positive whole number $n$
$$\left(1+\frac1n\right)^n\lt e\lt\left(1+\frac1n\right)^{n+1}.$$`,
      proof: true,
      solution: String.raw`Take logarithms. We need $n\ln\left(1+\tfrac1n\right)\lt1\lt(n+1)\ln\left(1+\tfrac1n\right)$, that is,
$$\frac1{n+1}\lt\ln\frac{n+1}n\lt\frac1n.$$
This is the first part of {{ref:ex-harm}}: the slope of $\ln x$ between $n$ and $n+1$ lies strictly between $\tfrac1{n+1}$ and $\tfrac1n$.`,
    },
    "ch-inside": {
      kind: "practice",
      problem: String.raw`Six numbers $x_1,\dots,x_6$ satisfy $0\le x_i\le1$ and have the sum $4$. What is the __largest__ value of $x_1^3+x_2^3+\cdots+x_6^3$?`,
      answer: "4",
      solution: String.raw`The function $x^3$ is convex for $x\ge0$, so for the largest value the tangents are of no use. Use the chord from $(0,0)$ to $(1,1)$ instead. The curve lies below it: $x^3\le x$ for $0\le x\le1$. So the sum is at most $4$. Four ones and two zeros reach it.`,
    },
    "ch-homog": {
      kind: "practice",
      problem: String.raw`For positive numbers $a$, $b$, $c$ let $s=a+b+c$. Find the largest value of
$$\frac{as}{3a^2+s^2}+\frac{bs}{3b^2+s^2}+\frac{cs}{3c^2+s^2}.$$`,
      answer: "3/4",
      hints: [String.raw`What changes if you multiply all three numbers by the same factor?`],
      solution: String.raw`Nothing changes when all numbers are multiplied by the same factor. So we may require $s=3$. Each term becomes $\tfrac{3a}{3a^2+9}=\tfrac a{a^2+3}$.

Let $f(x)=\tfrac x{x^2+3}$. Then $f(1)=\tfrac14$ and $f'(1)=\tfrac{3-1}{16}=\tfrac18$. The tangent is $\tfrac{x+1}8$, and
$$\begin{aligned}\frac{x+1}8-\frac x{x^2+3}&=\frac{x^3+x^2-5x+3}{8(x^2+3)}\\&=\frac{(x-1)^2(x+3)}{8(x^2+3)}\ge0.\end{aligned}$$
So the sum is at most $\tfrac{3+3}8=\tfrac34$, with equality at $a=b=c$.`,
    },
    "ch-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-february-algebra-7",
      answer: "5151/50",
      hints: [String.raw`For a given median $M>0$, what is the least possible sum of the $51$ largest numbers?`],
      solution: String.raw`Changing all signs changes only the sign of $M$, so let $M>0$ (for $M=0$ there is nothing to show). Sort the numbers. The $51$ largest are all at least $M$.

__The large ones.__ For them the squares are at least $M^2$ each, so their squares have a sum of at least $51M^2$.

__The small ones.__ Let $T$ be the sum of the $51$ largest, so $T\ge51M$. The other $50$ numbers have the sum $-T$. Since $x^2$ is convex, their squares have the smallest sum when they are all equal to $-\tfrac T{50}$. So this sum is at least $50\cdot\tfrac{T^2}{2500}\ge\tfrac{51^2M^2}{50}$.

Together
$$\sum x_i^2\ge51M^2+\frac{2601}{50}M^2=\frac{5151}{50}M^2.$$
Equality holds for $51$ numbers equal to $M$ and $50$ numbers equal to $-\tfrac{51}{50}M$. They have the sum $0$ and the median $M$. So $c=\tfrac{5151}{50}$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-root", "r-slope", "r-next", "r-bend", "r-pow", "r-near", "r-jen", "r-six", "r-lip", "r-trick", "r-harm", "r-tanproof"] },
  challenge: { title: "Challenge Problems", items: ["ch-halfangle", "ch-euler", "ch-inside", "ch-homog", "ch-hmmt14"] },
  marks: { hard: ["p-umd17", "p-tl3", "ch-homog"], veryHard: ["ch-hmmt14"] },
};
