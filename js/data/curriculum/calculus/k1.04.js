// Calculus, Chapter K1.4: Turning Points and Counting Solutions (calculus/K1.4). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.4.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_04.py; figures by figures/k1_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.4"] = {
  title: "Turning Points and Counting Solutions",
  opening: { body: String.raw`How many real solutions does $x^3-12x+5=0$ have?

It has no rational root, so factoring does not help. But the question does not ask for the solutions, only for their number. Look at the graph of $y=x^3-12x+5$ in {{ref:fig:count}}. The derivative $3x^2-12$ is $0$ at $x=-2$ and at $x=2$. At these places the graph is level, and there it turns from rising to falling or back.

{{fig:count}}

The heights at the two turning points are $21$ and $-11$. So the curve comes from far below and climbs to $21$, falls to $-11$, and then climbs forever. Each time it passes the height $0$ once. So there are three solutions, one in each part.

{{item:c-open}}

Two values of the function did all the work. This chapter makes the argument exact. Section K1.4.1 shows that between two roots of $P$ there is always a root of $P'$. Section K1.4.2 shows that a positive derivative means that the function rises. Section K1.4.3 finds turning points and their heights. Section K1.4.4 puts these together and counts solutions, also when the equation contains a parameter.

### What you need

- Derivatives of polynomials and of fractions (K1.1.2 and K1.1.3).
- Repeated roots (K1.2.1).
- Graphs of functions, and the idea that solutions of $f(x)=k$ are crossings with the line $y=k$ (A1.6.4).` },
  sections: {
    "K1.4.1": { body: String.raw`We start with a fact that you have surely used. A polynomial graph has no gaps, so it cannot get from below the axis to above it without crossing. A function whose graph has no gaps and no jumps is called __continuous__. All polynomials are continuous.

:::theorem thm-ivt | Intermediate value theorem | intermediate value theorem; sign change
If $P$ is a polynomial and $P(a)$ and $P(b)$ have opposite signs, then $P$ has a root between $a$ and $b$. More generally, $P$ takes every height between $P(a)$ and $P(b)$ somewhere between $a$ and $b$.
:::

This rests on the completeness of the real numbers, and we do not prove it here. It holds for every function that is continuous between $a$ and $b$. It shows that roots __exist__. Now we want the opposite, a limit on how many there can be.

:::theorem thm-rolle | A root of P′ between two roots of P | Rolle's theorem
Let $a\lt b$ be two neighboring real roots of a polynomial $P$. Then $P'$ has a root strictly between $a$ and $b$.
:::

__Proof.__ Take out both roots with their multiplicities:
$$P(x)=(x-a)^m(x-b)^kQ(x),$$
where $Q$ has no root from $a$ to $b$. By {{ref:thm-ivt}} $Q$ keeps one sign there. The product rule gives
$$\begin{aligned}P'(x)&=(x-a)^{m-1}(x-b)^{k-1}R(x),\\R(x)&=m(x-b)Q(x)+k(x-a)Q(x)\\&\quad+(x-a)(x-b)Q'(x).\end{aligned}$$
At $a$ only the first term of $R$ remains, and $R(a)=m(a-b)Q(a)$. At $b$ only the second remains, and $R(b)=k(b-a)Q(b)$. These have opposite signs. So $R$ has a root between $a$ and $b$, and so has $P'$. $\square$

Now read it backwards. If $P$ has $n$ different real roots, then $P'$ has at least $n-1$, one in each gap.

:::corollary cor-few | Few roots of P′ mean few roots of P | bound for the number of real roots
If $P'$ has $d$ different real roots, then $P$ has at most $d+1$ different real roots.
:::

{{item:ex-sextic}}

{{item:ex-terms}}

{{item:c-gap}}

### The mean value theorem

Two roots mean two points of equal height $0$. What if the heights are equal but not $0$? Subtract a constant. And if they are different? Subtract a line. Let $L$ be the chord from $(a,P(a))$ to $(b,P(b))$. Then $P-L$ has the roots $a$ and $b$, so its derivative is $0$ somewhere between them. There, $P'$ equals the slope of the chord.

:::theorem thm-mvt | Mean value theorem | mean value theorem
For $a\lt b$ there is a number $c$ strictly between $a$ and $b$ with
$$P'(c)=\frac{P(b)-P(a)}{b-a}.$$
This holds for every function that has a derivative at each point from $a$ to $b$.
:::

If a car covers $120$ miles in two hours, then at some moment its speed was exactly $60$ miles per hour. We proved the theorem for polynomials. The general proof looks at the highest and the lowest point of $f-L$ instead of at factors, and we take it as known.

### Practice

{{item:p-mvt}}

{{item:p-nine}}

{{item:p-trin}}

{{item:p-theme}}` },
    "K1.4.2": { body: String.raw`We say that a function __rises__ on an interval if a larger $x$ always gives a larger value, and that it __falls__ if a larger $x$ always gives a smaller value. Many books say __increasing__ and __decreasing__ instead. The mean value theorem connects this with the derivative.

:::theorem thm-rise | The sign of the derivative | increasing function; rising and falling
Let $f$ have a derivative on an interval.
- If $f'(x)>0$ on the interval, then $f$ rises there.
- If $f'(x)<0$ on the interval, then $f$ falls there.

Single points where $f'(x)=0$ do not change this.
:::

__Proof.__ Take $a\lt b$ in the interval. By {{ref:thm-mvt}} $f(b)-f(a)=(b-a)f'(c)$ for some $c$ between them. So $f(b)-f(a)$ has the sign of $f'(c)$. If $f'$ is $0$ at one point $p$, the function rises up to $p$ and rises from $p$ on, so it rises throughout. $\square$

For example, $x^3$ has the derivative $3x^2$, which is $0$ at $0$ and positive elsewhere. It rises on the whole line.

Why is this useful for counting? A rising function takes each value __at most once__. If you have found one solution, you have found them all.

{{item:ex-col16}}

{{item:ex-always}}

### Rising without a derivative

Often you need no derivative at all. Sums of rising functions rise. So do products of positive rising functions. If one of the two functions in $f(g(x))$ rises and the other falls, the result falls. For powers, $c^x$ rises if $c>1$ and falls if $0\lt c\lt1$.

{{item:ex-hmmt05}}

{{item:c-recip}}

### Practice

{{item:p-leh17}}

{{item:p-leh08}}

{{item:p-col14}}

{{item:p-range}}

{{item:p-col20}}` },
    "K1.4.3": { body: String.raw`A __turning point__ of a graph is a point where it changes from rising to falling or from falling to rising. In the first case the function has a __local maximum__ there: the value is the largest among all values nearby. In the second it has a __local minimum__. The word local matters. Farther away the function may well go higher or lower.

At a turning point of a function with a derivative, the derivative changes its sign, so it is $0$. To find turning points, factor $f'$ and look at its signs.

{{item:ex-two}}

The second derivative gives the same answer without a table. It tells how the slope changes. If $f'(c)=0$ and $f''(c)>0$, the slope is growing at $c$. So it goes from negative to positive, and $f$ has a local minimum. If $f''(c)<0$, there is a local maximum.

:::theorem thm-second | The second derivative at a level point | second derivative test
Let $f'(c)=0$. If $f''(c)>0$, then $f$ has a local minimum at $c$. If $f''(c)<0$, then $f$ has a local maximum at $c$. If $f''(c)=0$, this test says nothing.
:::

{{item:ex-hmmt07}}

{{item:c-level}}

### The two turning points of a cubic

If a cubic has two turning points, they lie symmetrically. The derivative is a quadratic, so its two roots have the same distance from their midpoint $m$. And the whole graph is symmetric about its point at $m$. To see this, write the cubic in powers of $x-m$. There is no $(x-m)^2$ term, because its coefficient is $\tfrac12P''(m)=0$. So
$$P(m+t)=P(m)+bt+ct^3,$$
and replacing $t$ by $-t$ changes the sign of the last two terms.

:::theorem thm-cubic | The shape of a cubic | center of symmetry of a cubic
Let $P(x)=cx^3+\cdots$ have turning points at $u$ and $v$, and let $m=\tfrac{u+v}2$. Then the graph is symmetric about the point $(m,P(m))$. So $P(u)+P(v)=2P(m)$. The heights differ by
$$|P(u)-P(v)|=\tfrac12|c|\,|u-v|^3.$$
:::

__Proof.__ The symmetry is shown above. For the last formula let $u=m-d$ and $v=m+d$. The derivative with respect to $t$ is $b+3ct^2$, and it is $0$ at $t=\pm d$, so $b=-3cd^2$. Then $P(m+d)-P(m-d)=2(bd+cd^3)=-4cd^3$, and $4d^3=\tfrac12(2d)^3$. $\square$

{{item:ex-build}}

{{item:ex-hmmtalg07}}

### Practice

{{item:p-sumh}}

{{item:p-locmin}}

{{item:p-heightdiff}}

{{item:p-coef}}` },
    "K1.4.4": { body: String.raw`Now we can count. To find the number of solutions of $f(x)=k$:

- Find the turning points and the places where $f$ is not defined. They cut the line into pieces. On each piece $f$ only rises or only falls.
- Find the heights at the ends of the pieces, also what happens far to the left and far to the right.
- A piece contains one solution if $k$ is between its two end heights, and none otherwise.

If the equation has a parameter, try to move it to one side alone. Then the curve stays fixed, and only a horizontal line moves.

{{item:ex-quart}}

{{item:ex-amc25}}

{{item:ex-pole}}

{{item:c-count}}

### Three real numbers as roots

Suppose that three real numbers $a$, $b$, $c$ have a given sum and a given sum of products in pairs. They are the roots of a cubic whose constant term is free. All three must be real, and that limits the constant term.

{{item:ex-abc}}

### A harder problem

The next problem first needs an idea from geometry. After that it is a question about the heights of a cubic.

{{item:ex-hmmt09}}

### Practice

{{item:p-five}}

{{item:p-ints}}

{{item:p-pumac17}}

{{item:p-smallabc}}

{{item:p-aime26}}` },
  },
  close: { body: String.raw`### What this chapter established

Between two roots of $P$ there is a root of $P'$ ({{ref:thm-rolle}}), so $P$ has at most one more real root than $P'$ ({{ref:cor-few}}). The mean value theorem ({{ref:thm-mvt}}) turns the sign of the derivative into rising and falling ({{ref:thm-rise}}). A function that only rises takes each value at most once. Where the derivative changes its sign, the graph turns, and the heights at the turning points decide how many solutions $f(x)=k$ has.

### Signals to look for

- "How many real solutions", and no way to solve: count with the heights at the turning points.
- One solution found by guessing: show that the function rises or falls, and you are done.
- Powers with different bases: divide by the largest one, so that one side falls.
- A parameter that appears once: move it to one side and slide a horizontal line.
- A polynomial with few terms: few derivatives are enough to bound the number of its roots.
- Real numbers with a given sum and a given sum of products: roots of a cubic that must all be real.
- A function with a denominator: treat each side of the gap separately.

Sometimes counting needs no derivative. A sign change shows that a root exists, and a parity argument or Descartes' rule of signs may bound the number of roots faster.

### Where this goes next

Chapter K1.5 adds exponential, logarithmic and trigonometric functions, so that the same counting works for equations such as $2^x=x^2$. Chapter K1.6 uses turning points for their heights: the largest or smallest value of a quantity.

### Reference cards

- [[rise-and-fall-counting]] Counting solutions with turning points.
- [[intermediate-value-theorem]] A sign change gives a root.
- [[descartes-rule-signs]] A bound from the signs of the coefficients.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`How many real solutions does $x^3-12x+20=0$ have?`,
      answer: "1",
      solution: String.raw`The heights at $-2$ and $2$ are now $36$ and $4$. Both are above $0$. So the curve crosses the axis only once, to the left of $-2$.`,
    },
    "ex-sextic": {
      kind: "example",
      title: String.raw`An upper bound in one line`,
      problem: String.raw`What is the largest possible number of different real roots of $x^6+ax+b$, where $a$ and $b$ are real?`,
      solution: String.raw`The derivative is $6x^5+a$. Since $x^5$ takes each value exactly once, $P'$ has exactly one real root. So $P$ has at most $2$. And $x^6-1$ has two. The answer is $2$.

Six is the bound from the degree. The derivative sees that most of the terms are missing.`,
    },
    "ex-terms": {
      kind: "example",
      title: String.raw`Counting terms instead of degrees`,
      problem: String.raw`What is the largest possible number of different __positive__ roots of a polynomial with four terms, such as $ax^{20}+bx^{9}+cx^4+d$ with $a,b,c,d\ne0$?`,
      solution: String.raw`Divide by a power of $x$ if necessary, so that the last term is a constant. This changes no positive root. Now take the derivative. The constant disappears, so three terms are left. Divide by a power of $x$ again, and repeat. The numbers of terms go
$$4\to3\to2\to1.$$
One term has no positive root. So by {{ref:cor-few}} two terms have at most $1$, three terms at most $2$, and four terms at most $3$. (The corollary holds for the positive roots alone, since the root of $P'$ lies between two positive roots.)

Three is possible: $(x-1)(x-2)(x-3)$ has four terms. In the same way a polynomial with $t$ terms has at most $t-1$ positive roots. Descartes' rule of signs is a sharper version of this.`,
    },
    "c-gap": {
      kind: "checkpoint",
      q: String.raw`A polynomial $P$ of degree $7$ has a derivative with exactly two different real roots. What can you say about the number $n$ of different real roots of $P$?`,
      choices: [String.raw`$n=3$`, String.raw`$1\le n\le3$`, String.raw`$n\le3$, and $n=0$ is possible`, String.raw`$n\le8$`],
      answer: "B",
      solution: String.raw`{{ref:cor-few}} gives $n\le3$. The degree is odd, so $P$ is negative on one far side and positive on the other, and $n\ge1$.

Choice (A) reads the theorem backwards. A root of $P'$ does not force roots of $P$ around it. For example, both turning points may be above the axis.`,
    },
    "p-mvt": {
      kind: "practice",
      problem: String.raw`A function $f$ has $f(0)=3$, and its derivative satisfies $-2\le f'(x)\le5$ for all $x$. What is the largest possible value of $f(4)$?`,
      answer: "23",
      solution: String.raw`By {{ref:thm-mvt}}, $f(4)-f(0)=4f'(c)\le20$. So $f(4)\le23$, and $f(x)=3+5x$ reaches it.`,
    },
    "p-nine": {
      kind: "practice",
      problem: String.raw`What is the largest possible number of different real roots of $ax^9+bx^4+c$, where $a$, $b$ and $c$ are not $0$?`,
      answer: "3",
      solution: String.raw`The derivative is $x^3(9ax^5+4b)$. Its roots are $0$ and the one real solution of $x^5=-\tfrac{4b}{9a}$. So $P'$ has two different real roots, and $P$ has at most $3$.

Three is possible. For $x^9-3x^4+1$ the values at $-1,0,1,2$ are $-3$, $1$, $-1$ and $465$, with three sign changes.`,
    },
    "p-trin": {
      kind: "practice",
      problem: String.raw`Let $n\ge2$ be a whole number and let $p$ and $q$ be real. Prove that $x^n+px+q$ has at most three different real roots, and at most two if $n$ is even.`,
      proof: true,
      solution: String.raw`The derivative is $nx^{n-1}+p$. If $n$ is even, then $n-1$ is odd, and $x^{n-1}=-\tfrac pn$ has exactly one real solution. So there are at most two real roots. If $n$ is odd, then $x^{n-1}=-\tfrac pn$ has at most two real solutions, so there are at most three real roots.`,
    },
    "p-theme": {
      kind: "practice",
      slug: "2021-hmmt-november-theme-5",
      answer: "10",
      solution: String.raw`Try the sizes of $n$ in turn.

For $n\le2$ the equation has degree at most $2$. So $k$ can be $0$, $1$ or $2$, and the sum $3$ is not $n$.

Let $n\ge3$. The second derivative is $n(n-1)x^{n-2}+2a$. If $n$ is odd, this has one real root. So $P'$ has at most two, and $P$ at most three. There is at least one, because the degree is odd. So $k$ can only be $1$, $2$ or $3$, and the sum is at most $6$. For $n=5$ the sum would have to be $5$ and for $n=3$ it would have to be $3$. But all three values occur, for example for $x^n$, for $x^n-x^2$, and for $x^n-x$, so the sum is $6$, which is not odd.

If $n$ is even, the second derivative has at most two real roots. So $P'$ has at most three and $P$ at most four. All of $0,1,2,3,4$ occur, for suitable $a$, $b$ and $c$. The sum is $10$, and $n=10$ is even. So $n=10$.`,
    },
    "ex-col16": {
      kind: "example",
      slug: "2016-columbus-state-tournament-34",
      title: String.raw`Two equations, one function`,
      solution: String.raw`Let $h(t)=t^3+2016t$. Its derivative $3t^2+2016$ is always positive, so $h$ rises and takes each value at most once. The equations say
$$h(x-1)=-1,\qquad h(y-1)=1.$$
Since $h(-t)=-h(t)$, the first equation says $h(1-x)=1$. So $1-x$ and $y-1$ are both solutions of $h(t)=1$, and they must be equal. Therefore $x+y=2$, choice (B).

We never solved the cubic. It was enough to know that it has only one solution.`,
    },
    "ex-always": {
      kind: "example",
      title: String.raw`A parameter that keeps a cubic rising`,
      problem: String.raw`Find the smallest $a$ for which $x^3-6x^2+ax$ rises on the whole line.`,
      solution: String.raw`The derivative is $3x^2-12x+a=3(x-2)^2+(a-12)$. For $a\ge12$ it is never negative. For $a=12$ it is $0$ only at $x=2$, and the function still rises. For $a<12$ the derivative is negative near $2$, so the function falls there. The smallest $a$ is $12$.`,
    },
    "ex-hmmt05": {
      kind: "example",
      slug: "2005-hmmt-february-algebra-2",
      title: String.raw`Divide first`,
      solution: String.raw`As it stands, both sides rise, and nothing follows from that. Divide by $2005^x$:
$$\left(\frac{2003}{2005}\right)^x+\left(\frac{2004}{2005}\right)^x=1.$$
Now the left side falls, because both bases are less than $1$. So there is at most one solution.

Is there one? At $x=0$ the left side is $2$. For large $x$ both powers come as close to $0$ as we like, so the left side is less than $1$. The graph has no gap, so by {{ref:thm-ivt}} the value $1$ is taken. There is exactly $1$ solution.

Dividing by the largest power is the usual first step for such equations.`,
    },
    "c-recip": {
      kind: "checkpoint",
      q: String.raw`The derivative of $f(x)=\tfrac1x$ is $-\tfrac1{x^2}$, which is negative for all $x\ne0$. What follows?`,
      choices: [String.raw`$f$ falls on the whole line`, String.raw`$f$ falls for $x>0$ and falls for $x<0$, but $f(-1)<f(1)$`, String.raw`$f$ takes every value at most once because it falls`, String.raw`$f$ has no largest value on $1\le x\le2$`],
      answer: "B",
      solution: String.raw`{{ref:thm-rise}} is about an interval on which $f$ has a derivative. At $0$ the function is not even defined, so the two sides must be treated separately. And $f(-1)=-1$ is less than $f(1)=1$, although $-1<1$.

Choice (C) ends in a true statement, but the reason given for it is wrong.`,
    },
    "p-leh17": {
      kind: "practice",
      slug: "2017-lehigh-math-contest-10",
      answer: "1",
      solution: String.raw`For $x>0$ the derivative $3x^2+18x+15$ is positive, so the left side rises. It is $-21$ at $0$ and $4$ at $1$. So there is exactly $1$ positive solution.`,
    },
    "p-leh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-8",
      answer: "2",
      solution: String.raw`For $x\ge0$ the left side is $x^4+x$, which rises. It is $2$ at $1$ and $18$ at $2$, so it is $5$ exactly once. Replacing $x$ by $-x$ changes nothing, so there is one more solution on the negative side. There are $2$.`,
    },
    "p-col14": {
      kind: "practice",
      slug: "2014-columbus-state-tournament-24",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The left side is $2^x(8+4+2)=14\cdot2^x$, and the right side is $7^x\cdot\tfrac87$. Divide: $\left(\tfrac72\right)^x=\tfrac{49}4$. The power rises, so there is at most one solution, and $x=2$ is one. There is $1$, choice (B).`,
    },
    "p-range": {
      kind: "practice",
      problem: String.raw`For how many whole numbers $a$ does $x^3+ax^2+27x+1$ rise on the whole line?`,
      answer: "19",
      solution: String.raw`The derivative $3x^2+2ax+27$ must never be negative, so $4a^2\le324$ and $|a|\le9$. These are $19$ values. For $a=\pm9$ the derivative is $0$ at one point only, which is allowed.`,
    },
    "p-col20": {
      kind: "practice",
      slug: "2020-columbus-state-tournament-15",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Here $\log$ has the base $10$. Let $t=\log_3x$, so $x=3^t$. Then $x^2+1=10^t$, that is, $9^t+1=10^t$. Divide by $10^t$:
$$\left(\tfrac9{10}\right)^t+\left(\tfrac1{10}\right)^t=1.$$
The left side falls, and $t=1$ is a solution. So it is the only one: $x=3$. There is $1$ solution, choice (B).`,
    },
    "ex-two": {
      kind: "example",
      title: String.raw`A table of signs`,
      problem: String.raw`Find the turning points of $f(x)=x^4-4x^3-8x^2$ and their heights.`,
      solution: String.raw`$f'(x)=4x^3-12x^2-16x=4x(x+1)(x-4)$. The signs are

| $x$ | $x<-1$ | $-1$ to $0$ | $0$ to $4$ | $x>4$ |
|---|---|---|---|---|
| $f'(x)$ | $-$ | $+$ | $-$ | $+$ |
| $f$ | falls | rises | falls | rises |

So there is a local minimum at $-1$, a local maximum at $0$ and a local minimum at $4$. The heights are $f(-1)=-3$, $f(0)=0$ and $f(4)=-128$.`,
    },
    "ex-hmmt07": {
      kind: "example",
      slug: "2007-hmmt-february-calculus-2",
      title: String.raw`Three conditions on one number`,
      solution: String.raw`The problem says three things: $f(a)=a$, $f'(a)=0$, and the point is a minimum. Use the first two, and check the third.

Since $f'(x)=4x^3-3x^2-2x+a$,
$$f'(a)=4a^3-3a^2-a=a(4a+1)(a-1)=0.$$
And $f(a)=a$ becomes
$$a^4-a^3-a+1=(a-1)(a^3-1)=0.$$
The only common solution is $a=1$. Is it a minimum? $f''(x)=12x^2-6x-2$, so $f''(1)=4>0$. Yes. The answer is $1$.`,
    },
    "c-level": {
      kind: "checkpoint",
      q: String.raw`The derivative of a polynomial $f$ is $f'(x)=x^2(x-3)$. Which statement is true?`,
      choices: [String.raw`$f$ has turning points at $0$ and at $3$`, String.raw`$f$ has a turning point at $3$ only`, String.raw`$f$ has a turning point at $0$ only`, String.raw`$f$ has no turning point`],
      answer: "B",
      solution: String.raw`The factor $x^2$ is not negative on either side of $0$. So $f'$ is negative both just before and just after $0$, and $f$ keeps falling through the level point. At $3$ the sign changes from $-$ to $+$, which gives a local minimum.

A root of $f'$ is a turning point only if $f'$ changes its sign there. That happens when the root appears an odd number of times in $f'$.`,
    },
    "ex-build": {
      kind: "example",
      title: String.raw`A cubic from its turning points`,
      problem: String.raw`A cubic polynomial $P$ has a local maximum of height $10$ at $x=1$ and a local minimum of height $-22$ at $x=5$. Find $P(0)$.`,
      solution: String.raw`The derivative has the roots $1$ and $5$, so $P'(x)=3c(x-1)(x-5)=c(3x^2-18x+15)$. Which polynomial has this derivative? Reading the power rule backwards,
$$P(x)=c(x^3-9x^2+15x)+k.$$
The heights differ by $32$, and the formula gives $\tfrac12|c|\cdot4^3=32|c|$. So $|c|=1$. The maximum comes first, so $c>0$ and $c=1$. From $P(1)=7+k=10$ we get $k=3$. So $P(0)=3$.`,
    },
    "ex-hmmtalg07": {
      kind: "example",
      slug: "2007-hmmt-february-algebra-6",
      title: String.raw`When two roots stop being real`,
      solution: String.raw`We need $P(x)=r$ to have a solution that is not real. A cubic has three roots, so this happens exactly when the real roots, counted with multiplicity, are fewer than three. So first find when all three are real.

$P'(x)=3x^2+2x-1=(3x-1)(x+1)$. The heights are $P(-1)=3$ and $P\left(\tfrac13\right)=\tfrac1{27}+\tfrac19-\tfrac13+2=\tfrac{49}{27}$. The line $y=r$ meets the curve three times if $r$ is between them. At $r=3$ and $r=\tfrac{49}{27}$ there are a double root and another real root, so again all are real. Outside, there is one real root, and the other two are not real.

So $r<\tfrac{49}{27}$ or $r>3$.`,
    },
    "p-sumh": {
      kind: "practice",
      problem: String.raw`Find the sum of the two heights at the turning points of $y=x^3-6x^2+9x+1$.`,
      answer: "6",
      solution: String.raw`$3x^2-12x+9=3(x-1)(x-3)$. The heights are $5$ at $1$ and $1$ at $3$. Their sum is $6$.`,
    },
    "p-locmin": {
      kind: "practice",
      problem: String.raw`Prove that $f(x)=x^4-8x^2+ax$ has no local minimum at $x=1$, whatever the real number $a$ is.`,
      proof: true,
      solution: String.raw`At a level point $x=1$ we would need $4-16+a=0$, so $a=12$. But $f''(1)=12-16=-4<0$, whatever $a$ is. So at $x=1$ there is a local maximum and not a minimum.`,
    },
    "p-heightdiff": {
      kind: "practice",
      problem: String.raw`The cubic $y=x^3-3kx$ has two turning points whose heights differ by $32$. Find $k$.`,
      answer: "4",
      solution: String.raw`The turning points are at $\pm\sqrt k$. By {{ref:thm-cubic}} the heights differ by $\tfrac12(2\sqrt k)^3=4k\sqrt k=32$. So $k\sqrt k=8$ and $k=4$.`,
    },
    "p-coef": {
      kind: "practice",
      problem: String.raw`The cubic $y=x^3+px^2+qx+r$ has its turning points at $x=-1$ and at $x=3$. Find $p+q$.`,
      answer: "-12",
      solution: String.raw`The derivative $3x^2+2px+q$ must be $3(x+1)(x-3)=3x^2-6x-9$. So $p=-3$ and $q=-9$, and $p+q=-12$.`,
    },
    "ex-quart": {
      kind: "example",
      title: String.raw`A moving line`,
      problem: String.raw`For how many whole numbers $k$ does $x^4-4x^3-8x^2=k$ have four different real solutions?`,
      solution: String.raw`{{ref:ex-two}} found the turning points. The function comes from far above, falls to $-3$, rises to $0$, falls to $-128$ and rises again.

{{fig:quart}}

In {{ref:fig:quart}} the line $y=k$ meets all four pieces only when it is between $-3$ and $0$. The whole numbers are $-2$ and $-1$, so there are $2$.

For $k=0$ and $k=-3$ the line goes through a turning point. Then two of the solutions have come together, and only three different ones are left.`,
    },
    "ex-amc25": {
      kind: "example",
      slug: "2025-amc-10a-9",
      title: String.raw`Counting shifts`,
      solution: String.raw`The graph passes through $(1,25)$ when $f(1-a)=25$. Each solution $u$ of $f(u)=25$ gives one $a=1-u$. So we count the solutions of $f(u)=25$.

Here $f(u)=100u(u-1)(u-2)$, and by {{ref:thm-cubic}} the turning points lie symmetrically about $1$. With $u=1+t$ we have $f=100(t^3-t)$. We do not need the exact maximum. At $t=-\tfrac12$ the height is $37.5$, which is more than $25$. So the line $y=25$ passes below the maximum and above the minimum, which is negative. There are three solutions, so $3$ values of $a$, choice (C).

One point that is high enough replaced the turning point.`,
    },
    "ex-pole": {
      kind: "example",
      title: String.raw`A function with a gap`,
      problem: String.raw`How many real solutions does $x^2+\dfrac{16}x=k$ have, depending on $k$?`,
      solution: String.raw`The function $f(x)=x^2+\tfrac{16}x$ is not defined at $0$, so treat the two sides separately. The derivative is
$$f'(x)=2x-\frac{16}{x^2}=\frac{2(x^3-8)}{x^2}.$$
For $x<0$ it is negative. So $f$ falls from very high on the far left to very low just before $0$. That piece gives exactly one solution for every $k$.

For $x>0$ the function falls until $x=2$ and then rises. The height at $2$ is $12$, and both ends go up without limit. So this side gives two solutions for $k>12$, one for $k=12$ and none for $k<12$.

Altogether there are three solutions for $k>12$, two for $k=12$, and one for $k<12$.`,
    },
    "c-count": {
      kind: "checkpoint",
      q: String.raw`A polynomial of degree $4$ with a positive leading coefficient has local minima of heights $-5$ and $2$ and a local maximum of height $6$. How many real solutions does $P(x)=3$ have?`,
      choices: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`It depends on the order of the two minima`],
      answer: "C",
      solution: String.raw`The curve comes from above, goes down to one minimum, up to $6$, down to the other minimum, and up again. Both minima are below $3$ and the maximum is above it. So each of the four pieces has one solution.`,
    },
    "ex-abc": {
      kind: "example",
      title: String.raw`The largest of three numbers`,
      problem: String.raw`Real numbers $a$, $b$ and $c$ satisfy $a+b+c=6$ and $ab+bc+ca=9$. Find the largest possible value of $abc$ and the largest possible value of $a$.`,
      solution: String.raw`The numbers are the roots of $x^3-6x^2+9x-k=0$ with $k=abc$. So the line $y=k$ meets the curve $y=x^3-6x^2+9x$ three times, counted with multiplicity.

The derivative is $3(x-1)(x-3)$, and the heights are $4$ at $1$ and $0$ at $3$. So $0\le k\le4$, and the largest product is $4$.

The largest root is on the last rising piece, so it grows with $k$. At $k=4$ the equation is $(x-1)^2(x-4)=0$. So the largest possible value of $a$ is $4$, with $b=c=1$.`,
    },
    "ex-hmmt09": {
      kind: "example",
      slug: "2009-hmmt-february-algebra-10",
      title: String.raw`Which rectangles fit on a cubic?`,
      solution: String.raw`Turn the rectangle by $180^\circ$ about its center. Its corners go to corners, and the graph of $f$ goes to the graph of another polynomial of degree $3$ through the same four points. Only one polynomial of degree at most $3$ passes through four points with different $x$-coordinates, so the graph goes to itself. By {{ref:thm-cubic}} a cubic has only one center of symmetry, here the origin.

So the corners are $(\pm a,\pm f(a))$ and $(\pm b,\pm f(b))$ with opposite signs taken together. This is a parallelogram, and it is a rectangle exactly when its diagonals are equally long. So the question is: for which $a$ is there a $b\ne\pm a$ with $a^2+f(a)^2=b^2+f(b)^2$?

With $s=x^2$ we have $x^2+f(x)^2=s+4s(s-1)^2=4s^3-8s^2+5s$. Call this $G(s)$. Then
$$G'(s)=12s^2-16s+5=(2s-1)(6s-5).$$
The heights are $G\left(\tfrac12\right)=1$ and $G\left(\tfrac56\right)=\tfrac{25}{27}$. A value is taken more than once exactly when it is from $\tfrac{25}{27}$ to $1$. Where does $G$ have these heights? $G(s)=1$ gives $(2s-1)^2(s-1)=0$, so the last such place is $s=1$. And $G(s)=\tfrac{25}{27}$ has the double root $\tfrac56$. The three roots add up to $2$, so the first such place is $s=\tfrac13$.

So $\tfrac13\le a^2\le1$. At both ends there is a second value $b^2$, namely $\tfrac56$ and $\tfrac12$. The answer is $\tfrac{\sqrt3}3\le a\le1$.`,
    },
    "p-five": {
      kind: "practice",
      problem: String.raw`How many real solutions does $x^5-5x+3=0$ have?`,
      answer: "3",
      solution: String.raw`The derivative $5x^4-5$ changes sign at $-1$ and at $1$. The heights there are $7$ and $-1$. So there are three solutions.`,
    },
    "p-ints": {
      kind: "practice",
      problem: String.raw`For how many whole numbers $k$ does $x^3-12x+k=0$ have three different real solutions?`,
      answer: "31",
      solution: String.raw`The heights of $x^3-12x$ at its turning points are $16$ and $-16$. So $-16<-k<16$, which gives $31$ values.`,
    },
    "p-pumac17": {
      kind: "practice",
      slug: "2017-pumac-division-a-algebra-6",
      answer: "3",
      solution: String.raw`Let $P(x)=x^{1000}-1$. Kenneth's sum is $\sum\tfrac1{\omega-a}=-\tfrac{P'(a)}{P(a)}=-\tfrac{1000a^{999}}{a^{1000}-1}$. The inverses of the roots are the same roots again, and they add up to $0$, so Ellen's sum is $-1000a$. The two are equal when
$$a^{999}=a(a^{1000}-1).$$
One solution is $a=0$. The others satisfy $a^{998}(a^2-1)=1$. For $0<a\le1$ the left side is not positive. For $a>1$ both factors rise from $1$ and from $0$ without limit, so the value $1$ is taken exactly once. By symmetry there is one negative solution. None of these is a root of unity. So there are $3$ values.`,
    },
    "p-smallabc": {
      kind: "practice",
      problem: String.raw`Real numbers $a$, $b$ and $c$ satisfy $a+b+c=3$ and $a^2+b^2+c^2=9$. Find the smallest possible value of $abc$.`,
      answer: "-4",
      solution: String.raw`$ab+bc+ca=\tfrac{9-9}2=0$. So $a,b,c$ are the roots of $x^3-3x^2=k$ with $k=abc$. The turning points of $x^3-3x^2$ are at $0$ and $2$, with the heights $0$ and $-4$. Three real roots need $-4\le k\le0$. So the smallest product is $-4$, for the numbers $2,2,-1$.`,
    },
    "p-aime26": {
      kind: "practice",
      slug: "2026-aime-ii-8",
      answer: "245",
      solution: String.raw`Let $AC=b$ and $AB=BC=s$, and let $t=\cos\tfrac A2$. Since $AI$ bisects the angle at $A$ and $I$ is above the midpoint of $AC$, we have $AI=\tfrac b{2t}$. In triangle $ABC$, $\cos A=\tfrac b{2s}$, so $s=\tfrac b{2\cos A}$ with $\cos A=2t^2-1$. The ratio of the perimeters is
$$\frac{2s+b}{2AI+b}=\frac{\frac1{2t^2-1}+1}{\frac1t+1}=\frac{2t^3}{(2t^2-1)(1+t)}=\frac{125}6.$$
This becomes $238t^3+250t^2-125t-125=0$. Here $t$ must be between $\tfrac1{\sqrt2}$ and $1$. For such $t$ the derivative $714t^2+500t-125$ is positive, so there is at most one solution. Trying fractions with the denominator $7$ gives $t=\tfrac57$.

So $\cos A=\tfrac1{49}$, $s=\tfrac{49b}2$ and $AI=\tfrac{7b}{10}$. All sides are whole numbers, so $b$ is a multiple of $10$. The smallest case is $b=10$, with $AB=245$ and $AI=7$.`,
    },
    "r-three": {
      kind: "practice",
      problem: String.raw`How many real solutions does $x^3-3x+1=0$ have?`,
      answer: "3",
      solution: String.raw`The heights at $-1$ and $1$ are $3$ and $-1$. They have opposite signs, so there are $3$ solutions.`,
    },
    "r-onlyone": {
      kind: "practice",
      problem: String.raw`How many real solutions does $x^5+2x^3+3x=100$ have?`,
      answer: "1",
      solution: String.raw`The derivative $5x^4+6x^2+3$ is positive, so the left side rises, and it takes every value. There is $1$ solution.`,
    },
    "r-max": {
      kind: "practice",
      problem: String.raw`Find the height of the local maximum of $y=x^3-3x^2-9x+5$.`,
      answer: "10",
      solution: String.raw`$3x^2-6x-9=3(x-3)(x+1)$. The sign changes from $+$ to $-$ at $-1$, and the height there is $-1-3+9+5=10$.`,
    },
    "r-min": {
      kind: "practice",
      problem: String.raw`For a function $f$ we know $f(1)=4$ and $f'(x)\ge2$ for all $x$. Find the smallest possible value of $f(6)$.`,
      answer: "14",
      solution: String.raw`$f(6)-f(1)=5f'(c)\ge10$, so $f(6)\ge14$. The line $y=2x+2$ reaches it.`,
    },
    "r-k3": {
      kind: "practice",
      problem: String.raw`For how many whole numbers $k$ does $x^3-6x^2+9x=k$ have three different real solutions?`,
      answer: "3",
      solution: String.raw`The heights at $1$ and $3$ are $4$ and $0$. So $0<k<4$, which gives $3$ values.`,
    },
    "r-rise": {
      kind: "practice",
      problem: String.raw`Find the smallest $a$ for which $x^3+ax^2+12x$ rises on the whole line.`,
      answer: "-6",
      solution: String.raw`$3x^2+2ax+12$ must never be negative, so $4a^2\le144$ and $|a|\le6$. The smallest $a$ is $-6$.`,
    },
    "r-sys": {
      kind: "practice",
      problem: String.raw`Real numbers $x$ and $y$ satisfy $(x-2)^3+3x=11$ and $(y-3)^3+3y=4$. Find $x+y$.`,
      answer: "5",
      solution: String.raw`Let $h(t)=t^3+3t$, which rises and satisfies $h(-t)=-h(t)$. The equations say $h(x-2)=5$ and $h(y-3)=-5$. So $x-2=-(y-3)$ and $x+y=5$.`,
    },
    "r-gap": {
      kind: "practice",
      problem: String.raw`How many real solutions does $x^2+\dfrac2x=5$ have?`,
      answer: "3",
      solution: String.raw`The derivative $2x-\tfrac2{x^2}$ is negative for $x<0$, and that side takes every value once. For $x>0$ the smallest value is $3$, at $x=1$, and $5$ is taken twice. Together there are $3$ solutions.`,
    },
    "r-comp": {
      kind: "practice",
      problem: String.raw`Let $f(x)=x^3-3x$. How many real solutions does $f(f(x))=2$ have?`,
      answer: "5",
      solution: String.raw`The turning points of $f$ are $(-1,2)$ and $(1,-2)$. Let $u=f(x)$. Then $f(u)=2$ gives $u=-1$ or $u=2$, since $u^3-3u-2=(u+1)^2(u-2)$.

The line $y=-1$ is between the two heights, so $f(x)=-1$ has $3$ solutions. The line $y=2$ goes through the maximum, so $f(x)=2$ has $2$. Together there are $5$.`,
    },
    "r-sum": {
      kind: "practice",
      problem: String.raw`Real numbers $a$, $b$ and $c$ satisfy $a+b+c=0$ and $ab+bc+ca=-3$. Find the largest possible value of $a$.`,
      answer: "2",
      solution: String.raw`They are the roots of $x^3-3x=k$, and three real roots need $-2\le k\le2$. The largest root grows with $k$. At $k=2$ the roots are $2,-1,-1$. So the largest value is $2$.`,
    },
    "r-allreal": {
      kind: "practice",
      problem: String.raw`Let $P$ be a polynomial of degree $n\ge2$ with real coefficients whose $n$ roots, counted with multiplicity, are all real. Prove that all roots of $P'$ are real.`,
      proof: true,
      solution: String.raw`Let the different roots be $a_1<a_2<\cdots<a_d$ with the multiplicities $m_1,\dots,m_d$, which add up to $n$. By {{ref:thm-rolle}} $P'$ has a root in each of the $d-1$ gaps. Each $a_i$ is a root of $P'$ with the multiplicity $m_i-1$. Together these are
$$(d-1)+(m_1+\cdots+m_d-d)=n-1$$
real roots, counted with multiplicity. Since $P'$ has degree $n-1$, there are no others.`,
    },
    "r-four": {
      kind: "practice",
      problem: String.raw`The equation $x^4-4x^3+4x^2=k$ has four different real solutions, and $k=\tfrac n{10}$ for a whole number $n$. How many values can $n$ have?`,
      answer: "9",
      solution: String.raw`The left side is $x^2(x-2)^2$. Its derivative $4x(x-1)(x-2)$ gives minima of height $0$ at $0$ and $2$ and a maximum of height $1$ at $1$. So four solutions need $0<k<1$, and $n$ can be $1,2,\dots,9$.`,
    },
    "ch-nn": {
      kind: "practice",
      problem: String.raw`Find the smallest positive whole number $n$ for which $x^3-nx+n=0$ has three different real solutions.`,
      answer: "7",
      solution: String.raw`The turning points are at $x=\pm c$ with $c=\sqrt{\tfrac n3}$, and the heights are $n\mp\tfrac{2n}3c$. We need the lower one to be negative: $\tfrac23c>1$, so $c^2>\tfrac94$ and $n>\tfrac{27}4$. The smallest whole number is $7$.`,
    },
    "ch-kk": {
      kind: "practice",
      problem: String.raw`The equation $x^4+4x^3-8x^2+k=0$ has exactly three different real solutions for two values of $k$. Find the sum of these values.`,
      answer: "3",
      solution: String.raw`Let $f(x)=x^4+4x^3-8x^2$. Then $f'(x)=4x(x+4)(x-1)$, and the heights are $f(-4)=-128$, $f(0)=0$ and $f(1)=-3$. The line $y=-k$ gives three different solutions when it goes through the local maximum, at height $0$, or through the higher of the two minima, at height $-3$. So $k=0$ or $k=3$, and the sum is $3$.`,
    },
    "ch-exp": {
      kind: "practice",
      problem: String.raw`How many real roots does $1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\cdots+\dfrac{x^7}{7!}$ have?`,
      answer: "1",
      hints: [String.raw`What is the derivative, and how does it differ from the polynomial?`],
      solution: String.raw`Let $P_n$ be the sum up to $\tfrac{x^n}{n!}$. Then $P_n'=P_{n-1}$ and $P_n=P_n'+\tfrac{x^n}{n!}$.

Look at $P_6$ first. Its degree is even, so it has a lowest point, and there $P_6'=0$. So its smallest value is $\tfrac{x^6}{720}$ for some $x$. This is positive, since $x=0$ is not that point ($P_6'(0)=1$). So $P_6$ is always positive.

Now $P_7'=P_6>0$. So $P_7$ rises on the whole line. Its degree is odd, so it has exactly $1$ real root.`,
    },
    "ch-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-algebra-and-number-theory-9",
      answer: "970",
      hints: [String.raw`How do the heights at the turning points of $f$ compare with the places where $f$ takes these heights?`],
      solution: String.raw`$f$ is odd and monic, so $f(x)=x^3-3px$ for some real $p$. If $p\le0$, then $f$ rises and $g$ is always $1$. So let $p=h^2$ with $h>0$. The turning points are $(-h,2h^3)$ and $(h,-2h^3)$. Let $M=2h^3$. The line $y=M$ meets the curve at $-h$ and again at $2h$, since $x^3-3h^2x-2h^3=(x+h)^2(x-2h)$.

So $f(x)=u$ has three solutions for $|u|<M$, two for $|u|=M$, and one for $|u|>M$. Now look at $y=M$. The equation $f(u)=M$ gives $u=-h$ and $u=2h$. So $g(M)$ is the number of solutions of $f(x)=-h$ plus the number for $f(x)=2h$. Each number is $1$, $2$ or $3$, and the second is not larger than the first, because $2h>h$. The sum must be $1$, $5$ or $9$, so it is $3+2=5$. Therefore $2h=M=2h^3$, and $h=1$.

Check that this works. For $h=1$ we have $M=2$. If $|y|>2$, then $f(u)=y$ has one solution with $|u|>2$, and then $f(x)=u$ has one solution. If $|y|<2$, there are three values $u$ with $|u|<2$, and each gives three solutions, $9$ in all. So $g$ takes exactly the values $1$, $5$ and $9$.

So $f(x)=x^3-3x$ and $f(10)=970$.`,
    },
    "ch-real5": {
      kind: "practice",
      problem: String.raw`All five roots of $x^5-5x^4+ax^3+bx^2+cx+d$ are real. Find the largest possible value of $a$.`,
      answer: "10",
      hints: [String.raw`What can you say about the roots of the derivatives?`],
      solution: String.raw`If all roots of a polynomial are real, then so are all roots of its derivative ({{ref:r-allreal}}). Use this three times. The third derivative is
$$60x^2-120x+6a,$$
and it must have real roots. So $120^2\ge4\cdot60\cdot6a$, which gives $a\le10$.

For $(x-1)^5$ the coefficient of $x^3$ is $10$, and all roots are real. So the largest value is $10$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-three", "r-onlyone", "r-max", "r-min", "r-k3", "r-rise", "r-sys", "r-gap", "r-comp", "r-sum", "r-allreal", "r-four"] },
  challenge: { title: "Challenge Problems", items: ["ch-nn", "ch-kk", "ch-exp", "ch-hmmt21", "ch-real5"] },
  marks: { hard: ["p-aime26", "ch-kk", "ch-exp", "ch-real5"], veryHard: ["ch-hmmt21"] },
};
