// Calculus, Chapter K1.2: Double Roots and Tangency (calculus/K1.2). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.2.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_02.py; figures by figures/k1_02.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.2"] = {
  title: "Double Roots and Tangency",
  opening: { body: String.raw`For which values of $k$ does $x^3-3x+k=0$ have exactly two different real solutions?

Changing $k$ moves the graph of $y=x^3-3x$ up or down and does nothing else. {{ref:fig:shift}} shows three positions. In one of them the curve crosses the $x$-axis three times, and in another only once. Between these two cases there is a position where the curve just touches the axis. There, two of the three crossing points have come together in a double root.

{{fig:shift}}

Where does that happen? At the touching point the curve is on the axis, and it is level. That gives two conditions for the one point $x$:
$$x^3-3x+k=0,\qquad 3x^2-3=0.$$
The second equation does not contain $k$ at all. It gives $x=1$ or $x=-1$, and then the first gives $k=2$ or $k=-2$.

{{item:c-open}}

This chapter is about the two conditions $P=0$ and $P'=0$, taken together. Section K1.2.1 uses them to find a parameter that makes an equation have a double root. Sections K1.2.2 and K1.2.3 read the same conditions as "a line touches a curve" and "two curves touch". Section K1.2.4 finds the edge of the region that a moving line covers. Section K1.2.5 finds a repeated factor of a polynomial without knowing its roots.

### What you need

- The derivative rules and the tangent line (K1.1.2 and K1.1.4).
- Vieta's formulas for any degree (A2.13.1).
- The discriminant of a quadratic (A1.5.3).
- The Euclidean algorithm (N1.3.2). Section K1.2.5 uses it for polynomials and shows one case in full.` },
  sections: {
    "K1.2.1": { body: String.raw`Suppose that $r$ is a double root of $P$, so that $P(x)=(x-r)^2Q(x)$. By the product rule
$$P'(x)=2(x-r)Q(x)+(x-r)^2Q'(x).$$
Both terms still contain $x-r$, so $P'(r)=0$ as well. And the other way round? If $P(r)=0$ and $P'(r)=0$, then the remainder on division by $(x-r)^2$ is $P(r)+P'(r)(x-r)=0$, by the remainder rule in Section K1.1.5. So $(x-r)^2$ divides $P$.

:::theorem thm-rep | Repeated roots | repeated root; double root; $P(r)=P'(r)=0$
Let $P$ be a polynomial. The number $r$ is a repeated root of $P$ exactly when $P(r)=0$ and $P'(r)=0$. This is also true for complex $r$.

More exactly, if $r$ is a root of $P$ that appears $m$ times, with $m\ge1$, then it appears $m-1$ times as a root of $P'$.
:::

__Proof.__ The first part is shown above. For the second, let $P(x)=(x-r)^mQ(x)$ with $Q(r)\ne0$. Then
$$P'(x)=(x-r)^{m-1}\bigl[mQ(x)+(x-r)Q'(x)\bigr].$$
At $r$ the bracket is $mQ(r)\ne0$, so exactly $m-1$ factors $x-r$ remain. $\square$

So a triple root also makes $P''$ zero, and so on. Each further copy of the root adds one more equation.

{{item:ex-ahsme80}}

{{item:c-only}}

### An unknown coefficient

Now let a coefficient be unknown. There are two unknowns, the coefficient and the root, and two equations. It is usually best to remove the coefficient first and find the root.

{{item:ex-smt14}}

{{item:ex-hmmt10}}

### Practice

{{item:p-k12}}

{{item:p-col09}}

{{item:p-cmimc20}}

{{item:p-quintic}}

{{item:p-triple}}

{{item:p-pumac21}}` },
    "K1.2.2": { body: String.raw`A line $y=mx+c$ touches the curve $y=P(x)$ at $x=t$ when $t$ is a double root of $P(x)-mx-c$. In terms of the derivative:
$$P(t)=mt+c,\qquad P'(t)=m.$$
These are two equations. So if the line has one unknown in it, the line and the point of tangency can both be found. Which unknown should go first? Nearly always the one in the line.

{{item:ex-slope9}}

{{item:ex-hmmt98}}

Why does a double root in $x$ mean tangency here? Let $Y$ be the height of the curve near the common point, on the same side of the $x$-axis as the line. Then
$$(mx)^2-Y^2=(mx-Y)(mx+Y).$$
The second factor is not $0$ near the point, as long as the point is not on the $x$-axis. So $mx-Y$, the gap between the line and the curve, has the double root. Section K1.5.2 finds the slope of such a curve directly.

{{item:c-order}}

### Touching twice

A line can touch a quartic curve at two points. Then quartic minus line has two double roots, so it is the square of a quadratic. That is often faster than derivatives.

{{item:ex-bitan}}

Notice what else the square tells us. Since $(x^2-2x-3)^2\ge0$, the whole curve lies on or above the line.

### Practice

{{item:p-smt13}}

{{item:p-quart}}

{{item:p-col08}}

{{item:p-bitan2}}

{{item:p-chmmc15}}` },
    "K1.2.3": { body: String.raw`Two curves __touch__ at a point if they both pass through it and have the same tangent line there. For $y=f(x)$ and $y=g(x)$ this means
$$f(t)=g(t),\qquad f'(t)=g'(t).$$
For polynomials this says that $t$ is a repeated root of $f-g$, by {{ref:thm-rep}}. A tangent line is the case where $g$ is a line.

{{item:ex-shiftpar}}

{{item:c-touch}}

### One line, two curves

A line may be tangent to two curves at different points. This is a different question, and it needs two names, $s$ and $t$, for the two points.

{{item:ex-utah17}}

### Circles

For a circle you do not need a formula for its slope. Its tangent is perpendicular to the radius. So a curve touches a circle with center $C$ at $Q$ exactly when $CQ$ is perpendicular to the curve's tangent at $Q$.

{{item:ex-aime26}}

{{item:ex-hmmt07}}

### Practice

{{item:p-hyp}}

{{item:p-bmmt26}}

{{item:p-norm}}

{{item:p-pumac22}}

{{item:p-samepar}}` },
    "K1.2.4": { body: String.raw`Draw the line $y=2tx-t^2$ for many values of $t$. {{ref:fig:family}} shows some of them. The lines cover a region with a curved edge, although not one of them is curved. What is the edge?

{{fig:family}}

Take a point $(x,y)$ and ask which lines pass through it. The unknown is now $t$:
$$t^2-2xt+y=0.$$
This has two solutions, or none, or one double solution. Points with two lines are inside the region, and points with none are outside. The edge is made of the points where the equation in $t$ has a __double root__. Here the discriminant gives $x^2=y$, which is the parabola that all these lines touch.

If the equation in $t$ has a higher degree, use the derivative.

:::theorem thm-env | The edge of a family | envelope; edge of a family of curves
Let $F(t)=0$ be the equation that says the curve number $t$ passes through the point $(x,y)$, where $F$ is a polynomial in $t$ whose coefficients depend on $x$ and $y$. If the number of different real curves through the point changes at $(x,y)$, and the degree of $F$ does not change there, then $F$ has a repeated root:
$$F(t)=0,\qquad F'(t)=0.$$
Here the derivative is taken with respect to $t$, while $x$ and $y$ are held fixed.
:::

The reason is the one we saw in the opening of this chapter. As the point moves, the roots of $F$ move too, and real roots appear or disappear only when two of them meet. The curve that these points form is called the __envelope__ of the family. Section G2.10.6 finds some envelopes by geometry.

{{item:ex-cubicfam}}

{{item:ex-sum9}}

The check at the end is part of the method. The parameter often has a range, such as $0\lt a\lt9$. If the double root falls outside it, the edge is made by the first or last curve of the family instead.

{{item:c-range}}

{{item:ex-aime00}}

### Practice

{{item:p-fam1}}

{{item:p-fam2}}

{{item:p-fam3}}` },
    "K1.2.5": { body: String.raw`In the sections before this one we could solve $P'(x)=0$. What if we cannot? We can still ask which factors $P$ and $P'$ have in common. By {{ref:thm-rep}} a root that appears $m$ times in $P$ appears $m-1$ times in $P'$. A root of $P'$ that is not a root of $P$ does not count as common.

:::theorem thm-gcd | Common factors of P and P′ | common factor of $P$ and $P'$; repeated factor
The greatest common divisor of $P$ and $P'$ is the product of the factors $(x-r)^{m-1}$, one for each root $r$ of $P$ that appears $m$ times. In particular $P$ has no repeated root exactly when $P$ and $P'$ have no common factor.
:::

The greatest common divisor comes from the Euclidean algorithm, exactly as for whole numbers. Divide, keep the remainder, and repeat. Constant factors do not matter.

{{item:ex-gcd}}

Often there is no need for the whole algorithm. If you can guess a factor, $P'$ tells you whether it repeats.

{{item:ex-taylorexp}}

{{item:c-gcd}}

{{item:ex-divides}}

### Practice

{{item:p-gcd1}}

{{item:p-gcd2}}

{{item:p-nofactor}}

{{item:p-pumac15}}` },
  },
  close: { body: String.raw`### What this chapter established

A number is a repeated root of $P$ exactly when $P$ and $P'$ are both $0$ there, and the derivative has each root of $P$ once less ({{ref:thm-rep}}). Read on a graph, this says that a line or a second curve touches the curve. Read in the parameter of a family, it gives the edge of the region that the family covers ({{ref:thm-env}}). Read through divisors, it finds the repeated factors of $P$ without solving anything ({{ref:thm-gcd}}).

### Signals to look for

- "Exactly two real roots" for a cubic, "has a double root", "divisible by $(x-r)^2$": use $P=0$ and $P'=0$, and remove the coefficient first.
- "Tangent to", "touches", "exactly one common point": equal heights and equal slopes at an unknown $t$.
- A line that touches a quartic twice: quartic minus line is a perfect square.
- A circle that touches a curve: the radius is perpendicular to the tangent. Look also at the axis of symmetry and at vertical tangents.
- "The region covered by", "the highest point reached by": treat the parameter as the unknown and ask for a double root. Then check its range.
- $P$ and $P'$ together, or "the repeated roots of": common factors.

### Where this goes next

Chapter K1.3 uses $P'$ for a polynomial whose roots are not repeated, and divides it by $P$. Chapter K1.4 uses the values of $P$ at the roots of $P'$ to count how many real roots there are, which finishes the question from the opening. In number theory the condition $P'(r)\ne0$, read modulo a prime $p$, lets you lift a solution to higher powers of $p$ (Section N3.3.6).

### Reference cards

- [[repeated-root-derivative]] Repeated roots, and how $P'$ finds them.
- [[tangency-condition]] Tangency as exactly one common solution.
- [[tangency-equation]] Writing the difference of two curves as a perfect square.
- [[derivative-rules]] The tangent line at a point.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`For $k=2$ the polynomial $x^3-3x+k$ has the double root $1$. What is its third root?`,
      answer: "-2",
      solution: String.raw`The three roots have the sum $0$, so the third root is $-2$. Indeed $x^3-3x+2=(x-1)^2(x+2)$.`,
    },
    "ex-ahsme80": {
      kind: "example",
      slug: "1980-ahsme-24",
      title: String.raw`Two candidates, one root`,
      solution: String.raw`The number $r$ is a repeated root, so it is a root of
$$P'(x)=24x^2-8x-42=2(2x-3)(6x+7).$$
The candidates are $\tfrac32$ and $-\tfrac76$. The derivative has done its part, but it only says where the graph is level. We must put the candidates into $P$:
$$P\left(\tfrac32\right)=27-9-63+45=0.$$
So $r=\tfrac32$ works. Can $-\tfrac76$ work too? A cubic has no room for two double roots, so no. The number closest to $1.5$ is $1.52$, choice (D).

Compare this with multiplying out $(x-r)^2(8x-s)$. That leads to three equations for two unknowns. Here we solved one quadratic and tested two numbers.`,
    },
    "c-only": {
      kind: "checkpoint",
      q: String.raw`For a polynomial $P$ we know that $P'(4)=0$. What follows?`,
      choices: [String.raw`$4$ is a double root of $P$`, String.raw`$4$ is a double root of $P(x)-P(4)$`, String.raw`$4$ is a root of $P$`, String.raw`Nothing at all`],
      answer: "B",
      solution: String.raw`The polynomial $P(x)-P(4)$ is $0$ at $4$, and it has the same derivative as $P$. So {{ref:thm-rep}} applies to it.

Choice (A) needs $P(4)=0$ too. For example, $P(x)=(x-4)^2+1$ has $P'(4)=0$ and no real root. The graph is level at $4$, but at the height $1$.`,
    },
    "ex-smt14": {
      kind: "example",
      slug: "2014-smt-algebra-7",
      title: String.raw`The last moment with three roots`,
      solution: String.raw`For a large $q$ the cubic has one real root. As $q$ gets smaller, the number of real roots can change only when two roots meet. So we look for a double root $x$:
$$x^3+x^2+qx+9=0,\qquad 3x^2+2x+q=0.$$
Take $q=-3x^2-2x$ from the second equation and put it into the first:
$$-2x^3-x^2+9=0,\qquad(2x-3)(x^2+2x+3)=0.$$
The quadratic has no real root, so $x=\tfrac32$ and $q=-\tfrac{27}4-3=-\tfrac{39}4$.

For every larger $q$ there is one real root. At $q=-\tfrac{39}4$ itself there are two, the double root $\tfrac32$ and the root $-4$. So $p=-\tfrac{39}4$.`,
    },
    "ex-hmmt10": {
      kind: "example",
      slug: "2010-hmmt-february-calculus-3",
      title: String.raw`Every root of the derivative`,
      solution: String.raw`The derivative $p'$ has degree $2$, so it has two roots, perhaps equal and perhaps complex. Each of them is a root of $p$ too. By {{ref:thm-rep}} each of them is then a repeated root of $p$.

If the two were different, $p$ would have two double roots, and a cubic cannot have four roots. So $p'$ has one double root $r$. This means that $r$ appears three times in $p$:
$$p(x)=(x-r)^3.$$
From $p(0)=-r^3=1$ we would get $r=-1$, if $r$ is real. Is it? If $r$ were not real, its conjugate would also be a root of the real polynomial $p$, and there is no room for it. So $p(x)=(x+1)^3$.`,
    },
    "p-k12": {
      kind: "practice",
      problem: String.raw`For which positive $a$ does $x^3-12x+a$ have a double root?`,
      answer: "16",
      solution: String.raw`$3x^2-12=0$ gives $x=\pm2$. Then $a=12x-x^3$ is $16$ at $2$ and $-16$ at $-2$. So $a=16$, and the polynomial is $(x-2)^2(x+4)$.`,
    },
    "p-col09": {
      kind: "practice",
      slug: "2009-columbus-state-tournament-15",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`$P(1)=2A+B+C=0$ and $P(-1)=-B+C=0$ give $B=C=-A$. Now test the slopes. $P'(x)=A(3x^2+2x-1)$, so $P'(1)=4A\ne0$ and $P'(-1)=0$. The double root is $-1$, choice (B).`,
    },
    "p-cmimc20": {
      kind: "practice",
      slug: "2020-cmimc-algebra-and-number-theory-2",
      answer: "-27/4",
      solution: String.raw`Complex roots of a real cubic come in pairs, so a cubic with exactly two real roots has a double root $x$. Then $3x^2+c=0$, so $c=-3x^2$. Put this into the equation:
$$x^3-3x^3-3x^2=-x^2(2x+3)=0.$$
For $x=0$ we get $c=0$, and $x^3$ has only one root. So $x=-\tfrac32$ and $c=-\tfrac{27}4$.`,
    },
    "p-quintic": {
      kind: "practice",
      problem: String.raw`For which positive $k$ does $x^5-5x+k$ have a repeated real root?`,
      answer: "4",
      solution: String.raw`$5x^4-5=0$ gives $x=\pm1$ among the real numbers. Then $k=5x-x^5$ is $4$ or $-4$. So $k=4$.`,
    },
    "p-triple": {
      kind: "practice",
      problem: String.raw`The polynomial $x^4-6x^2+ax+b$ has a triple root, and $a>0$. Find $a+b$.`,
      answer: "5",
      solution: String.raw`At a triple root the second derivative $12x^2-12$ is $0$, so $x=\pm1$. The first derivative gives $a=12x-4x^3$, which is $8$ at $1$ and $-8$ at $-1$. So $x=1$ and $a=8$. Then $1-6+8+b=0$ gives $b=-3$, and $a+b=5$. Indeed the polynomial is $(x-1)^3(x+3)$.`,
    },
    "p-pumac21": {
      kind: "practice",
      slug: "2021-pumac-division-a-algebra-6",
      answer: "49",
      solution: String.raw`The condition says that $p$ is a double root of $f(x)-f(p)$, so by {{ref:thm-rep}} it says $f'(p)=0$ and nothing more. Here
$$f'(x)=60(x^4-x^3-2x^2+18x-36).$$
Small whole numbers give the roots $2$ and $-3$, and dividing leaves $x^2-2x+6$, with the roots $1\pm i\sqrt5$. Their absolute value is $\sqrt6$. So the sum is
$$2+3+2\sqrt6=\sqrt{25}+\sqrt{24},$$
and $a+b=49$.`,
    },
    "ex-slope9": {
      kind: "example",
      title: String.raw`The slope is given`,
      problem: String.raw`The line $y=9x+c$ is tangent to the curve $y=x^3-3x^2$. Find all possible values of $c$.`,
      solution: String.raw`The slope gives the points: $3x^2-6x=9$, so $x=3$ or $x=-1$. The heights there are $0$ and $-4$. So $c=0-27=-27$ or $c=-4+9=5$.`,
    },
    "ex-hmmt98": {
      kind: "example",
      slug: "1998-hmmt-february-calculus-8",
      title: String.raw`A curve that is not a graph`,
      solution: String.raw`The curve $y^2=x^3+39x-35$ is not the graph of a function, since most $x$ have two heights. But the meeting points with $y=mx$ still satisfy an equation in $x$ alone:
$$x^3-m^2x^2+39x-35=0.$$
The line is tangent when this cubic has a double root $x$. So also
$$3x^2-2m^2x+39=0.$$
Remove $m^2$. Multiply the second equation by $x$ and subtract twice the first:
$$x^3-39x+70=(x-2)(x-5)(x+7)=0.$$
The second equation gives $m^2=\dfrac{3x^2+39}{2x}$. For $x=2$ this is $\tfrac{51}4$, and for $x=5$ it is $\tfrac{57}5$. For $x=-7$ it is negative, so there is no real line. The slopes are
$$\pm\frac{\sqrt{51}}2\quad\text{and}\quad\pm\frac{\sqrt{285}}5.$$`,
    },
    "c-order": {
      kind: "checkpoint",
      q: String.raw`You look for the lines through $(0,-5)$ that are tangent to $y=x^4$. What is the best first step?`,
      choices: [String.raw`Put $x=0$ into the derivative to get the slope`, String.raw`Call the point of tangency $t$ and use $t^4=mt-5$ and $4t^3=m$`, String.raw`Solve $x^4=mx-5$ for $x$`, String.raw`Find where the curve has the slope $-5$`],
      answer: "B",
      solution: String.raw`There are two unknowns, $t$ and $m$, and two conditions. Replacing $m$ by $4t^3$ gives $3t^4=5$.

Choice (A) uses the slope at $x=0$, but the line does not touch the curve there. The point $(0,-5)$ is only a point of the line.`,
    },
    "ex-bitan": {
      kind: "example",
      title: String.raw`One line, two points of tangency`,
      problem: String.raw`Find the line that touches the curve $y=x^4-4x^3-2x^2$ at two different points.`,
      solution: String.raw`Let the line be $y=mx+c$. We want
$$x^4-4x^3-2x^2-mx-c=(x^2+px+q)^2.$$
The coefficient of $x^3$ gives $2p=-4$, so $p=-2$. The coefficient of $x^2$ gives $p^2+2q=-2$, so $q=-3$. Now everything is fixed:
$$(x^2-2x-3)^2=x^4-4x^3-2x^2+12x+9.$$
So $m=-12$ and $c=-9$. The line is $y=-12x-9$. It touches the curve where $x^2-2x-3=0$, at $x=3$ and at $x=-1$.

{{fig:bitan}}

The first two coefficients do not depend on the line, and they already fix the square. With derivatives there would be four equations for $m$, $c$ and the two points ({{ref:fig:bitan}}).`,
    },
    "p-smt13": {
      kind: "practice",
      slug: "2013-smt-algebra-5",
      answer: "168",
      solution: String.raw`With the derivative: $2t+2=b$ and $t^2+2t+3=bt-17$. Putting $b=2t+2$ into the second equation gives $t^2=20$. So $b=2\pm2\sqrt{20}$, and $b_1^2+b_2^2=2(4+80)=168$.

The discriminant of $x^2+(2-b)x+20$ gives the same numbers. For a parabola the two ways are equally short.`,
    },
    "p-quart": {
      kind: "practice",
      problem: String.raw`Two lines through the origin are tangent to the curve $y=x^4+48$. Find the positive slope.`,
      answer: "32",
      solution: String.raw`At the point of tangency $t^4+48=t\cdot4t^3$, so $3t^4=48$ and $t=\pm2$. The slopes are $4t^3=\pm32$.`,
    },
    "p-col08": {
      kind: "practice",
      slug: "2008-columbus-state-tournament-48",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Here $x$ is a function of $y$, so use derivatives in $y$. The line is $x=y-1$, which has the slope $1$ in this direction. The curve has the slope $2ay$. So $2ay=1$ and $1+ay^2=y-1$. Since $ay^2=\tfrac y2$, the second equation gives $y=4$, and $a=\tfrac18$, choice (B).`,
    },
    "p-bitan2": {
      kind: "practice",
      problem: String.raw`One line touches the curve $y=x^4-2x^3-11x^2$ at two different points. What is its slope?`,
      answer: "-12",
      solution: String.raw`We need $x^4-2x^3-11x^2-mx-c=(x^2-x+q)^2$. The coefficient of $x^2$ gives $1+2q=-11$, so $q=-6$. The coefficient of $x$ gives $-m=-2q=12$, so $m=-12$. The points of tangency are the roots of $x^2-x-6$, namely $3$ and $-2$.`,
    },
    "p-chmmc15": {
      kind: "practice",
      slug: "2015-chmmc-individual-12",
      answer: "-11/2",
      hints: [String.raw`How are the points of tangency on two lines related to the point where the two lines meet?`],
      solution: String.raw`A parabola meets a line at most twice, so $p$ touches each of the three lines once. Call them $L_1=-11x-37$, $L_2=x-1$ and $L_3=9x+3$. Then $p(x)-L_i(x)=a(x-t_i)^2$ for each $i$.

Where two of the lines meet, $L_i=L_j$, so $(x-t_i)^2=(x-t_j)^2$. Since $t_i\ne t_j$, this $x$ is the midpoint of $t_i$ and $t_j$. The lines meet at
$$x=-3,\quad x=-\tfrac12,\quad x=-2$$
for the pairs $L_1,L_2$, then $L_2,L_3$, then $L_1,L_3$. The sum of the three midpoints is the sum of the three $t_i$. So $t_1+t_2+t_3=-\tfrac{11}2$ for every such $p$, and this is the maximum.

(There is in fact only one such $p$. The sums in pairs give $t_1=-\tfrac92$, $t_2=-\tfrac32$ and $t_3=\tfrac12$, and then $a=2$. Each point lies on the part of the graph of $f$ that belongs to its line.)`,
    },
    "ex-shiftpar": {
      kind: "example",
      title: String.raw`How far to lift a parabola`,
      problem: String.raw`For which nonzero $c$ do the curves $y=x^3$ and $y=x^2+c$ touch?`,
      solution: String.raw`The slopes give $3t^2=2t$, so $t=0$ or $t=\tfrac23$. The heights give $c=t^3-t^2$. For $t=0$ this is $0$. For $t=\tfrac23$ it is $\tfrac8{27}-\tfrac49=-\tfrac4{27}$. So $c=-\tfrac4{27}$.`,
    },
    "c-touch": {
      kind: "checkpoint",
      q: String.raw`The curves $y=f(x)$ and $y=g(x)$ satisfy $f(1)=5$, $g(1)=5$, $f'(1)=2$ and $g'(1)=3$. What happens at $x=1$?`,
      choices: [String.raw`The curves touch`, String.raw`The curves cross`, String.raw`The curves have a common tangent line`, String.raw`The curves do not meet`],
      answer: "B",
      solution: String.raw`They share the point $(1,5)$, so they meet. But their slopes differ, so the difference $g-f$ goes from negative to positive at $1$, and the curves cross. Touching needs equal slopes as well as equal heights.`,
    },
    "ex-utah17": {
      kind: "example",
      slug: "2017-utah-state-math-contest-senior-30",
      title: String.raw`A common tangent`,
      solution: String.raw`Let the line touch $y=x^2$ at $x=t$. It is $y=2tx-t^2$. On the second curve the slope $4-2x$ must equal $2t$, so the line touches there at $x=s=2-t$.

One condition is left: the line must have the right height at $s$. On the line the height is $2ts-t^2$, and on the curve it is $-s^2+4s-\tfrac52$. With $s=2-t$:
$$\begin{aligned}2t(2-t)-t^2&=-(2-t)^2+4(2-t)-\tfrac52\\4t-3t^2&=\tfrac32-t^2.\end{aligned}$$
So $4t^2-8t+3=(2t-1)(2t-3)=0$. The smaller slope belongs to $t=\tfrac12$. The line $y=x-\tfrac14$ meets the $x$-axis at $\tfrac14$, choice (c).

{{fig:common}}

In {{ref:fig:common}} each line touches one curve at $t$ and the other at $2-t$, on the other side of $x=1$.`,
    },
    "ex-aime26": {
      kind: "example",
      slug: "2026-aime-ii-6",
      title: String.raw`Radii that meet the curve at a right angle`,
      solution: String.raw`The parabola is $y=\tfrac12(x-4)^2-2$, and the center is on its axis. Write $x=4+u$. The point of the parabola is $Q=\left(4+u,\tfrac{u^2}2-2\right)$, and the slope there is $u$.

The radius goes from $(4,39)$ to $Q$. It is $u$ to the right and $\tfrac{u^2}2-41$ up. The tangent goes $1$ to the right and $u$ up. They are perpendicular when
$$u\cdot1+\left(\tfrac{u^2}2-41\right)u=u\left(\tfrac{u^2}2-40\right)=0.$$
So $u=0$ or $u^2=80$. For $u=0$ the point is the vertex $(4,-2)$, and $r=41$. For $u^2=80$ the height of $Q$ is $38$, and $r^2=80+1=81$, so $r=9$. The sum is $41+9=50$.

The case $u=0$ is the one to remember. It is easy to divide by $u$ and lose it.`,
    },
    "ex-hmmt07": {
      kind: "example",
      slug: "2007-hmmt-february-calculus-6",
      title: String.raw`One false point and one hidden point`,
      solution: String.raw`Let the circle have the radius $r$. On the curve $y^2=x^3+1$, so the points on both satisfy
$$(x-4)^2+x^3+1-r^2=0.$$
At a point of tangency we expect a double root, so the derivative is $0$:
$$2(x-4)+3x^2=(3x-4)(x+2)=0.$$
Now check both. For $x=\tfrac43$ the curve has $y^2=\tfrac{64}{27}+1$, which is fine. For $x=-2$ it has $y^2=-7$, so there is no such point.

Is that all? The equation in $x$ sees two points with the same $x$ as one. Where the curve crosses the $x$-axis, these two points come together. That happens at $(-1,0)$, and there the curve has a vertical tangent. A circle centered at $(4,0)$ also has a vertical tangent at $(-1,0)$. So they touch there too, with the radius $5$.

The possible values are $\tfrac43$ and $-1$, and their sum is $\tfrac13$.

{{fig:elliptic}}

Both points are in {{ref:fig:elliptic}}. The lesson is to check candidates against the curve, and to look separately at places where the curve has a vertical tangent.`,
    },
    "p-hyp": {
      kind: "practice",
      problem: String.raw`The curve $y=x^2+a$ touches the curve $xy=2$. Find $a$.`,
      answer: "-3",
      solution: String.raw`The slopes of $x^2+a$ and $\tfrac2x$ are $2x$ and $-\tfrac2{x^2}$. They are equal when $x^3=-1$, so $x=-1$. The height is $\tfrac2{-1}=-2$, so $1+a=-2$ and $a=-3$.`,
    },
    "p-bmmt26": {
      kind: "practice",
      slug: "2026-bmmt-individual-19",
      answer: "-4",
      solution: String.raw`The first parabola has the slope $c$ where $2x+c=c$, at $x=0$. So its tangent with the slope $c$ is $y=cx+d$. The second has the slope $c$ where $-2x+d=c$, at $x=\tfrac{d-c}2$. Let $w=c-d$, so $x=-\tfrac w2$. The heights agree when
$$cx+d=-x^2+dx+c,$$
that is, $x^2+wx-w=0$. With $x=-\tfrac w2$ this is $-\tfrac{w^2}4-w=0$. Since $w\ne0$, we get $w=-4$. So $c-d=-4$.`,
    },
    "p-norm": {
      kind: "practice",
      problem: String.raw`A circle with center $(0,c)$ and radius $2$ touches the parabola $y=x^2$ at two points. Find $c$.`,
      answer: "17/4",
      solution: String.raw`At $Q=(t,t^2)$ the radius goes $t$ to the right and $t^2-c$ up, and the tangent has the slope $2t$. They are perpendicular when $t+2t(t^2-c)=0$. Since there are two points, $t\ne0$ and $t^2=c-\tfrac12$.

Then $r^2=t^2+(t^2-c)^2=c-\tfrac12+\tfrac14=c-\tfrac14$. So $4=c-\tfrac14$ and $c=\tfrac{17}4$.`,
    },
    "p-pumac22": {
      kind: "practice",
      slug: "2022-pumac-division-a-algebra-1",
      answer: "184",
      solution: String.raw`Turn a separating line until it cannot turn any further. Then it touches both parabolas. So $a$ and $b$ are the slopes of the two common tangents.

A line of slope $m$ touches $f$ at $x=\tfrac{m+2}2$, and there its value at $x=0$ is $5-\left(\tfrac{m+2}2\right)^2$. It touches $g$ at $x=-\tfrac m2$, and then its value at $x=0$ is $1+\tfrac{m^2}4$. These agree when
$$m^2+2m-6=0.$$
So $a+b=-2$ and $ab=-6$. Then $a^2+b^2=16$ and $a^4+b^4=256-72=184$.`,
    },
    "p-samepar": {
      kind: "practice",
      problem: String.raw`One line is tangent to both $y=x^2$ and $y=x^2-6x+15$. Find its slope.`,
      answer: "2",
      solution: String.raw`A line of slope $m$ touches the first curve at $x=\tfrac m2$ and meets the $y$-axis at $-\tfrac{m^2}4$. It touches the second at $x=\tfrac{m+6}2$ and meets the $y$-axis at $15-\tfrac{(m+6)^2}4$. Setting these equal gives $\tfrac{12m+36}4=15$, so $m=2$.

There is only one such line, because the two parabolas have the same shape: the squares of $m$ cancel.`,
    },
    "ex-cubicfam": {
      kind: "example",
      title: String.raw`Counting lines through a point`,
      problem: String.raw`For each real $t$, draw the line $y=tx-t^3$. For which $c$ do exactly two of these lines pass through $(3,c)$?`,
      solution: String.raw`The lines through $(3,c)$ belong to the real roots of $F(t)=t^3-3t+c$. Exactly two different real roots means a double root and another root. So $F'(t)=3t^2-3=0$, $t=\pm1$, and $c=3t-t^3=\pm2$.

Between $-2$ and $2$ there are three lines through the point, and beyond them only one.`,
    },
    "ex-sum9": {
      kind: "example",
      title: String.raw`Segments with a fixed sum`,
      problem: String.raw`For each $a$ with $0\lt a\lt9$, draw the segment from $(a,0)$ to $(0,9-a)$. Find the largest $k$ such that $(k,k)$ lies on one of these segments.`,
      solution: String.raw`The point $(k,k)$ is on the segment when $\dfrac ka+\dfrac k{9-a}=1$. Clearing fractions gives $9k=a(9-a)$, or
$$a^2-9a+9k=0.$$
The edge is where this has a double root: $81=36k$, so $k=\tfrac94$. Then $a=\tfrac92$, which is between $0$ and $9$.

For any $k$ greater than this there is no real $a$. So the largest $k$ is $\tfrac94$.`,
    },
    "c-range": {
      kind: "checkpoint",
      q: String.raw`For each $t$ with $0\le t\le1$, draw the line $y=2tx-t^2$. What is the highest of these lines at $x=3$?`,
      choices: [String.raw`The one with $t=3$, where the parabola $y=x^2$ is`, String.raw`The one with $t=1$`, String.raw`The one with $t=\tfrac12$`, String.raw`The one with $t=0$`],
      answer: "B",
      solution: String.raw`At $x=3$ the height is $6t-t^2$, which still grows at $t=1$. So the highest line has $t=1$, with the height $5$.

Without the limits on $t$ the best value would be $t=3$, on the envelope. That line is not in this family.`,
    },
    "ex-aime00": {
      kind: "example",
      slug: "2000-aime-i-13",
      title: String.raw`How far can the truck get?`,
      solution: String.raw`Six minutes is a tenth of an hour. In that time the truck drives $5$ miles on a highway or $\tfrac75$ miles on the prairie. By symmetry we can look at trips that leave the right-hand highway at $(t,0)$, with $0\le t\le5$. The truck has then used $\tfrac t5$ of its time, so on the prairie it reaches every point within
$$r=\tfrac75\left(1-\tfrac t5\right)=\tfrac7{25}(5-t).$$
The region is covered by a family of disks. Their edge is the envelope of the circles
$$F(t)=(x-t)^2+y^2-\tfrac{49}{625}(5-t)^2=0.$$
Now $F'(t)=0$, with $x$ and $y$ fixed, gives
$$x-t=\tfrac{49}{625}(5-t).$$
Then $y^2=\left(\tfrac{49}{625}-\tfrac{49^2}{625^2}\right)(5-t)^2$, and so $y=\tfrac{168}{625}(5-t)$. And $5-x=(5-t)-(x-t)=\tfrac{576}{625}(5-t)$. The parameter drops out when we divide:
$$\frac y{5-x}=\frac{168}{576}=\frac7{24}.$$
So the edge is a straight line, $7x+24y=35$, through the point $(5,0)$. It is made by circles with $0\le t\le5$, whose points of tangency have $x$ from $\tfrac{49}{125}$ to $5$.

In the same way the other highway gives the line $24x+7y=35$. The two lines meet at $x=y=\tfrac{35}{31}$, which is in the range just found. In the first quadrant the region has the corners $(0,0)$, $(5,0)$, $\left(\tfrac{35}{31},\tfrac{35}{31}\right)$ and $(0,5)$. Its area is $2\cdot\tfrac12\cdot5\cdot\tfrac{35}{31}=\tfrac{175}{31}$. All four quadrants give $\tfrac{700}{31}$, and $m+n=731$.

{{fig:truck}}

Could you have guessed the line? All the circles shrink in proportion towards $(5,0)$, so a line through that point that touches one of them touches them all ({{ref:fig:truck}}). That is the short way here. The derivative finds the edge even when you do not see such a reason.`,
    },
    "p-fam1": {
      kind: "practice",
      problem: String.raw`For each real $t$, draw the line $y=2tx-t^2+1$. Find the largest $c$ such that $(3,c)$ lies on one of these lines.`,
      answer: "10",
      solution: String.raw`The point is on the line when $t^2-6t+(c-1)=0$. This has a real solution when $9\ge c-1$, so $c\le10$.`,
    },
    "p-fam2": {
      kind: "practice",
      problem: String.raw`For each positive $t$, draw the line $y=tx+\dfrac2t$. Find the smallest positive $c$ such that $(2,c)$ lies on one of these lines.`,
      answer: "4",
      solution: String.raw`The equation for $t$ is $2t^2-ct+2=0$. A double root needs $c^2=16$. For $c=4$ the root is $t=1$, which is positive. For $0\lt c\lt4$ there is no real root. So $c=4$.`,
    },
    "p-fam3": {
      kind: "practice",
      problem: String.raw`For each positive $t$, draw the circle with center $(t,0)$ and radius $\sqrt{2t}$. Find the largest $y$ such that $(3,y)$ lies on one of these circles.`,
      answer: "sqrt(7)",
      solution: String.raw`The point is on the circle when $(3-t)^2+y^2=2t$, so $t^2-8t+9+y^2=0$. A double root has $t=4$ and $9+y^2=16$. So $y=\sqrt7$, and $t=4>0$ is allowed. For a greater $y$ there is no real $t$.`,
    },
    "ex-gcd": {
      kind: "example",
      title: String.raw`Factoring a quartic without guessing`,
      problem: String.raw`Factor $P(x)=x^4-6x^3+13x^2-12x+4$.`,
      solution: String.raw`$P'(x)=4x^3-18x^2+26x-12$. Divide out $2$ and work with $D=2x^3-9x^2+13x-6$. To avoid fractions, use $4P$:
$$4P=(2x-3)D-(x^2-3x+2).$$
You can check the coefficient of $x$: $-12-39+3=-48$. The remainder is $-(x^2-3x+2)$. Now divide $D$ by $x^2-3x+2$:
$$2x^3-9x^2+13x-6=(2x-3)(x^2-3x+2),$$
with the remainder $0$. So the greatest common divisor is $x^2-3x+2=(x-1)(x-2)$. Both roots are double roots of $P$, and
$$P(x)=(x-1)^2(x-2)^2.$$`,
    },
    "ex-taylorexp": {
      kind: "example",
      title: String.raw`A polynomial without repeated roots`,
      problem: String.raw`Let $P(x)=1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\cdots+\dfrac{x^{10}}{10!}$. Prove that $P$ has no repeated root, real or complex.`,
      solution: String.raw`The derivative of $\dfrac{x^k}{k!}$ is $\dfrac{x^{k-1}}{(k-1)!}$. So $P'$ is the same sum with the last term missing:
$$P(x)-P'(x)=\frac{x^{10}}{10!}.$$
A repeated root $r$ would make both $P$ and $P'$ zero. Then $r^{10}=0$ and $r=0$. But $P(0)=1$. So there is none.

We proved this without knowing a single root of $P$.`,
    },
    "c-gcd": {
      kind: "checkpoint",
      q: String.raw`The greatest common divisor of $P$ and $P'$ is $(x-3)^2(x+1)$. How often do $3$ and $-1$ appear as roots of $P$?`,
      choices: [String.raw`$3$ twice and $-1$ once`, String.raw`$3$ three times and $-1$ twice`, String.raw`$3$ twice and $-1$ twice`, String.raw`It cannot be known`],
      answer: "B",
      solution: String.raw`In the common divisor each root appears once less than in $P$. So $3$ appears three times and $-1$ twice. The polynomial may have other roots, but they are not repeated.`,
    },
    "ex-divides": {
      kind: "example",
      title: String.raw`When P′ divides P`,
      problem: String.raw`$P$ is a monic polynomial of degree $10$, and $P(x)$ is divisible by $P'(x)$. Also $P(0)=1024$ and $P(1)=1$. Find $P(5)$.`,
      solution: String.raw`If $P'$ divides $P$, then $P'$ is, up to a constant, the greatest common divisor of the two. So it has degree $9$. By {{ref:thm-gcd}} that degree is $10$ minus the number of different roots. So there is only one root, $P(x)=(x-r)^{10}$.

From $r^{10}=1024$ we get $|r|=2$, and from $(1-r)^{10}=1$ we get $|r-1|=1$. The circles $|r|=2$ and $|r-1|=1$ touch at one point, so $r=2$. So $P(5)=3^{10}=59{,}049$.

This is {{ref:ex-hmmt10}} again, for any degree: if every root of $P'$, with its multiplicity, is a root of $P$, then $P$ is a power of one linear factor.`,
    },
    "p-gcd1": {
      kind: "practice",
      problem: String.raw`Find the sum of the different roots of $x^4-2x^3-3x^2+4x+4$, each counted once.`,
      answer: "1",
      solution: String.raw`$P'(x)=4x^3-6x^2-6x+4$ has the root $2$, and $P(2)=16-16-12+8+4=0$. So $2$ is a double root. Also $P'(-1)=-4-6+6+4=0$ and $P(-1)=1+2-3-4+4=0$. So $P(x)=(x-2)^2(x+1)^2$, and the sum is $2-1=1$.`,
    },
    "p-gcd2": {
      kind: "practice",
      problem: String.raw`The polynomial $x^3+4x^2+5x+2$ has a repeated root. Find the greatest common divisor of the polynomial and its derivative, written with leading coefficient $1$.`,
      answer: "x+1",
      variable: "x",
      solution: String.raw`The derivative is $3x^2+8x+5=(3x+5)(x+1)$. At $-1$ the polynomial is $-1+4-5+2=0$, and at $-\tfrac53$ it is not $0$. So the common divisor is $x+1$, and the polynomial is $(x+1)^2(x+2)$.`,
    },
    "p-nofactor": {
      kind: "practice",
      problem: String.raw`Prove that $x^n+x+1$ has no repeated real root, for any whole number $n\ge2$.`,
      proof: true,
      solution: String.raw`At a repeated root $x^n+x+1=0$ and $nx^{n-1}+1=0$. Multiply the second equation by $x$: $nx^n=-x$. The first equation times $n$ gives $nx^n=-nx-n$. So $-x=-nx-n$, and $x=-\dfrac n{n-1}$.

This number is less than $-1$, so $|x|^{n-1}>1$ and $|nx^{n-1}|>n>1$. That contradicts $nx^{n-1}=-1$.`,
    },
    "p-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-algebra-3",
      answer: "7",
      hints: [String.raw`No whole number is a root. Which other numbers have easy powers?`],
      solution: String.raw`Try a complex cube root of $1$, $\omega$ with $\omega^2+\omega+1=0$. Reduce the exponents modulo $3$:
$$\begin{aligned}P(\omega)&=1-5\omega^2-4\omega-5+8\omega^2+7\omega+7\\&=3(\omega^2+\omega+1)=0.\end{aligned}$$
So $x^2+x+1$ is a factor. Does it repeat? Ask the derivative:
$$P'(x)=6x^5-25x^4-16x^3-15x^2+16x+7,$$
$$\begin{aligned}P'(\omega)&=6\omega^2-25\omega-16-15\omega^2+16\omega+7\\&=-9(\omega^2+\omega+1)=0.\end{aligned}$$
So $\omega$ and its conjugate are double roots. All six roots add up to $5$, and the four we know add up to $-2$. So the other two have the sum $7$. Their product is $7$, because all six have the product $7$. They are the roots of $x^2-7x+7$, which are different, so they are not repeated. The sum is $7$.`,
    },
    "r-sumk": {
      kind: "practice",
      problem: String.raw`The polynomial $x^3-3x^2-9x+k$ has a repeated root for two values of $k$. Find their sum.`,
      answer: "22",
      solution: String.raw`$3x^2-6x-9=0$ gives $x=3$ and $x=-1$. Then $k=-x^3+3x^2+9x$ is $27$ and $-5$. The sum is $22$.`,
    },
    "r-ab": {
      kind: "practice",
      problem: String.raw`The polynomial $ax^4+bx^3+1$ is divisible by $(x-1)^2$. Find $ab$.`,
      answer: "-12",
      solution: String.raw`$a+b+1=0$ and $4a+3b=0$. So $a=3$ and $b=-4$, and $ab=-12$.`,
    },
    "r-unit": {
      kind: "practice",
      problem: String.raw`The line $y=x+c$ is tangent to $y=x^3-2x$ for two values of $c$. Find their product.`,
      answer: "-4",
      solution: String.raw`$3x^2-2=1$ gives $x=\pm1$. At $1$ the height is $-1$, so $c=-2$. At $-1$ the height is $1$, so $c=2$. The product is $-4$.`,
    },
    "r-quart0": {
      kind: "practice",
      problem: String.raw`Find the sum of all $k$ for which $x^4-8x^2+k$ has a repeated root.`,
      answer: "16",
      solution: String.raw`$4x^3-16x=0$ gives $x=0,\pm2$. Then $k=8x^2-x^4$ is $0$ or $16$. The sum is $16$.`,
    },
    "r-tri": {
      kind: "practice",
      problem: String.raw`The polynomial $x^3+px^2+12x+q$ has a triple root, and $p>0$. Find $p+q$.`,
      answer: "14",
      solution: String.raw`The polynomial is $(x-r)^3$, so $3r^2=12$ and $p=-3r>0$. So $r=-2$, $p=6$ and $q=8$. The sum is $14$.`,
    },
    "r-circ": {
      kind: "practice",
      problem: String.raw`The smallest circle with center $(0,5)$ that touches the parabola $y=x^2$ has the radius $r$. Find $r^2$.`,
      answer: "19/4",
      solution: String.raw`At the vertex the radius is $5$. At $(t,t^2)$ with $t\ne0$ the radius is perpendicular to the tangent when $t^2=5-\tfrac12=\tfrac92$. Then $r^2=\tfrac92+\left(\tfrac12\right)^2=\tfrac{19}4$, which is smaller than $25$.`,
    },
    "r-dist": {
      kind: "practice",
      problem: String.raw`One line touches the curve $y=x^4-8x^3+18x^2$ at two points. Find the difference between their $x$-coordinates.`,
      answer: "2sqrt(3)",
      solution: String.raw`Curve minus line is $(x^2-4x+q)^2$, and the coefficient of $x^2$ gives $16+2q=18$, so $q=1$. The points are the roots of $x^2-4x+1$, which are $2\pm\sqrt3$. The difference is $2\sqrt3$.`,
    },
    "r-env": {
      kind: "practice",
      problem: String.raw`For each real $t$, draw the parabola $y=x^2+2tx-t^2$. Find the largest $c$ such that $(1,c)$ lies on one of them.`,
      answer: "2",
      solution: String.raw`At $x=1$ the equation for $t$ is $t^2-2t+(c-1)=0$. It has a real root when $c-1\le1$, so the largest $c$ is $2$, with $t=1$.`,
    },
    "r-two": {
      kind: "practice",
      problem: String.raw`The curves $y=x^3+ax$ and $y=x^2+b$ touch at $x=2$. Find $a+b$.`,
      answer: "-20",
      solution: String.raw`The slopes give $12+a=4$, so $a=-8$. The heights give $8-16=4+b$, so $b=-12$. The sum is $-20$.`,
    },
    "r-gcd": {
      kind: "practice",
      problem: String.raw`The polynomial $x^5-x^4-2x^3+2x^2+x-1$ has the roots $1$ and $-1$ and no others. How many times does $1$ appear?`,
      answer: "3",
      solution: String.raw`$P'(x)=5x^4-4x^3-6x^2+4x+1$ and $P'(1)=0$. Next, $P''(x)=20x^3-12x^2-12x+4$ and $P''(1)=0$. And $P'''(1)=60-24-12=24\ne0$. So $1$ appears three times, and $P(x)=(x-1)^3(x+1)^2$.`,
    },
    "r-disc": {
      kind: "practice",
      problem: String.raw`Let $p$ and $q$ be real numbers. Prove that $x^3+px+q$ has a repeated root exactly when $4p^3+27q^2=0$.`,
      proof: true,
      solution: String.raw`Suppose that $r$ is a repeated root. Then $p=-3r^2$, and $q=-r^3-pr=2r^3$. So $4p^3+27q^2=-108r^6+108r^6=0$.

Now suppose that $4p^3+27q^2=0$. If $p=0$, then $q=0$, and $x^3$ has the repeated root $0$. If $p\ne0$, let $r=-\dfrac{3q}{2p}$. Then $r^2=\dfrac{9q^2}{4p^2}=-\dfrac p3$, since $27q^2=-4p^3$. So $3r^2+p=0$. Also $r^3+pr+q=r\left(-\tfrac p3+p\right)+q=\tfrac{2p}3r+q=-q+q=0$. So $r$ is a repeated root.`,
    },
    "r-lines": {
      kind: "practice",
      problem: String.raw`Exactly two lines through $(0,c)$ are tangent to $y=x^4-6x^2$, where $c>0$. Find $c$.`,
      answer: "3",
      hints: [String.raw`For a tangent at $t$, where does it meet the $y$-axis?`],
      solution: String.raw`The tangent at $t$ meets the $y$-axis at $t^4-6t^2-t(4t^3-12t)=6t^2-3t^4$. So we need $3t^4-6t^2+c=0$. With $s=t^2$ this is $3s^2-6s+c=0$.

Each positive $s$ gives two values of $t$. So exactly two tangents with $c>0$ need one positive $s$. Since the product of the two values of $s$ is $\tfrac c3>0$ and their sum is $2$, both are positive when they are real. So they must be equal: $36=12c$ and $c=3$. Then $t=\pm1$, with the slopes $\mp8$, so these are two different lines.`,
    },
    "ch-fit": {
      kind: "practice",
      problem: String.raw`A circle lies inside the parabola $y=x^2$, in the region $y\ge x^2$, and touches it at the vertex. Find the largest possible radius.`,
      answer: "1/2",
      solution: String.raw`The center is $(0,r)$. Every point $(x,x^2)$ of the parabola must have at least the distance $r$ from it:
$$x^2+(x^2-r)^2\ge r^2,\qquad x^2(x^2+1-2r)\ge0.$$
For all $x$ this needs $1-2r\ge0$, so $r\le\tfrac12$.

What happens at $r=\tfrac12$? The left side is $x^4$. The root $0$ appears four times, so the circle and the parabola fit together more closely than in ordinary tangency.`,
    },
    "ch-two": {
      kind: "practice",
      problem: String.raw`Exactly two different lines through the point $(2,k)$ are tangent to the curve $y=x^3-3x$. Find the sum of all such $k$.`,
      answer: "-4",
      solution: String.raw`The tangent at $t$ is $y=(3t^2-3)x-2t^3$. It passes through $(2,k)$ when
$$F(t)=2t^3-6t^2+6+k=0.$$
Different values of $t$ give different lines, since the tangent to a cubic does not touch it twice. So $F$ must have a double root and another root. From $F'(t)=6t^2-12t=0$ we get $t=0$ or $t=2$. Then $k=6t^2-2t^3-6$ is $-6$ or $2$.

For $k=-6$ the roots are $0,0,3$, and for $k=2$ they are $2,2,-1$. Both work, and the sum is $-4$.`,
    },
    "ch-int": {
      kind: "practice",
      problem: String.raw`For how many whole numbers $p$ from $1$ to $1000$ is there a whole number $q$ such that $x^3-px+q$ has a repeated root?`,
      answer: "18",
      solution: String.raw`By {{ref:r-disc}}, with $-p$ in place of $p$, the condition is $4p^3=27q^2$. So $p$ is divisible by $3$, say $p=3s$, and then $4s^3=q^2$. So $s^3$ is a square, and $s$ is a square, $s=a^2$.

So $p=3a^2$, and $q=2a^3$ works for each. From $3a^2\le1000$ we get $a\le18$, so there are $18$ values.`,
    },
    "ch-gold": {
      kind: "practice",
      problem: String.raw`For which positive $k$ does $x^5-5x^3+5x+k$ have two different double roots?`,
      answer: "2",
      solution: String.raw`The double roots satisfy $5(x^4-3x^2+1)=0$. This factors as
$$x^4-3x^2+1=(x^2-x-1)(x^2+x-1).$$
Divide $x^5-5x^3+5x$ by $x^4-3x^2+1$: the remainder is $-2x^3+4x$. So at a root of the derivative the polynomial has the value $k+4x-2x^3$.

If $x^2=x+1$, then $x^3=2x+1$ and $4x-2x^3=-2$. If $x^2=1-x$, then $x^3=2x-1$ and $4x-2x^3=2$. So for $k=2$ both roots of $x^2-x-1$ are double roots. (For $k=-2$ it is the other pair, and for other $k$ there is no repeated root.)`,
    },
    "ch-aime25": {
      kind: "practice",
      slug: "2025-aime-ii-15",
      answer: "240",
      hints: [String.raw`What does it say about the line $y=nx$ that $f$ has the minimum $n$ at exactly two places?`],
      solution: String.raw`Let $N(x)=(x-18)(x-72)(x-98)(x-k)$ and let $n$ be the minimum of $f$. For $x>0$, $f(x)\ge n$ means $N(x)-nx\ge0$, and equality holds at exactly two points. So the line $y=nx$ touches the quartic $y=N(x)$ twice, and
$$N(x)-nx=(x^2-sx+p)^2,$$
where $s$ and $p$ are the sum and the product of the two points.

As in {{ref:ex-bitan}}, compare coefficients, but skip the coefficient of $x$, which only tells $n$. For $18$, $72$ and $98$ the sum is $188$, the sum of the products in pairs is $10{,}116$, and the product is $127{,}008=2\cdot252^2$. So
$$\begin{aligned}2s&=188+k,\\s^2+2p&=10{,}116+188k,\\p^2&=127{,}008k.\end{aligned}$$
To make $p$ simple write $k=2v^2$ with $v>0$. Then $p=504v$ and $s=94+v^2$, and the middle equation becomes
$$v^4-188v^2+1008v-1280=0.$$
The roots are $2$, $4$, $10$ and $-16$. So $k=8$, $32$ and $200$.

In each case $s^2>4p$, so the two points are different, and they are positive because $s$ and $p$ are. The sum is $240$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-sumk", "r-ab", "r-unit", "r-quart0", "r-tri", "r-circ", "r-dist", "r-env", "r-two", "r-gcd", "r-disc", "r-lines"] },
  challenge: { title: "Challenge Problems", items: ["ch-fit", "ch-two", "ch-int", "ch-gold", "ch-aime25"] },
  marks: { hard: ["p-pumac21", "p-chmmc15", "ch-two", "ch-int", "ch-gold"], veryHard: ["p-pumac15", "ch-aime25"] },
};
