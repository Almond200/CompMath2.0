// New curriculum, Algebra III, Chapter A3.8: Advanced Trigonometric Algebra
// (algebra-3/A3.8). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.8.md.
// Every number is checked by tools/curriculum/verify/a3_08.py; figures by tools/curriculum/figures/a3_08.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.8"] = {
  title: "Advanced Trigonometric Algebra",
  opening: { body: String.raw`Draw the graph of $y=\cos5x$ for $0\le x<2\pi$ and a horizontal line $y=c$. How many times do they meet? Expanding $\cos5x$ by the multiple-angle formulas writes it as a polynomial of degree $5$ in $\cos x$, so the equation $\cos5x=c$ is a quintic in disguise. A quintic has at most five roots, yet the graph has five full waves, and a line through the middle of them crosses each wave twice.

{{item:c-open}}

The count depends on the level $c$. Move the line up until it touches the tops of the waves.

{{item:c-open2}}

Both answers come from the same polynomial, read in two ways: as a polynomial in $u=\cos x$, with its roots and their multiplicities, and as a map on angles, where each root $u$ in $(-1,1)$ is the cosine of two angles in $[0,2\pi)$. This chapter makes that translation exact. It builds on the multiple-angle and sum-to-product formulas (Chapter A2.17), the graphs and the inequality $\sin x<x<\tan x$ (Chapter A2.18), complete solutions of trigonometric equations (Section A2.19.3) and substitution (Section A3.1.1). Section A3.8.1 builds the Chebyshev polynomials and counts their roots at every level. Section A3.8.2 counts solutions of equations with several frequencies. Section A3.8.3 turns trigonometric equations into rational ones with the half-angle tangent. Section A3.8.4 multiplies and adds cosines and sines of equally spaced angles. Section A3.8.5 proves inequalities on a given arc.

{{fig:open}}

{{ref:fig:open}} shows the graph of the polynomial behind $\cos5x$ with the two levels of the checkpoints.

### What you need

- Multiple-angle, product-to-sum and sum-to-product formulas (A2.17.1 to A2.17.5).
- $\sin x<x<\tan x$ for $0<x<\frac\pi2$ (A2.18.1).
- Complete solutions of $\sin u=\sin v$ and $\cos u=\cos v$ (A2.19.3).
- Inclusion and exclusion for two sets (C2.2).
- A substitution is followed by a count of preimages (A3.1.1).` },
  sections: {
    "A3.8.1": { body: String.raw`### The Chebyshev polynomials

Adding the formulas for $\cos(nx\pm x)$ gives $\cos(n+1)x+\cos(n-1)x=2\cos x\cos nx$. Read as a statement about $u=\cos x$, it builds every $\cos nx$ from the two before it.

:::theorem cheb | Chebyshev polynomials | Chebyshev polynomial
Let $T_0(u)=1$, $T_1(u)=u$ and $T_{n+1}(u)=2u\,T_n(u)-T_{n-1}(u)$ for $n\ge1$. Then $T_n(\cos x)=\cos nx$ for every $x$ and every $n\ge0$. For $n\ge1$, $T_n$ has degree $n$ and leading coefficient $2^{n-1}$, and $T_n(-u)=(-1)^nT_n(u)$. It is the only polynomial with $T_n(\cos x)=\cos nx$ for all $x$.
:::

__Proof.__ The identity holds for $n=0,1$, and the displayed sum formula carries it from $n-1$ and $n$ to $n+1$. The recurrence multiplies the leading term by $2u$ at each step, starting from $T_1=u$, so $T_n$ has leading term $2^{n-1}u^n$. The parity holds for $n=0,1$ and the recurrence keeps it. If two polynomials agree at every $u=\cos x$, they agree on all of $[-1,1]$, infinitely many points, so their difference is the zero polynomial. $\square$

The first few are
$$\begin{gathered}T_2=2u^2-1,\qquad T_3=4u^3-3u,\\T_4=8u^4-8u^2+1,\qquad T_5=16u^5-20u^3+5u.\end{gathered}$$
An identity between polynomials holds for every number, not only for numbers in $[-1,1]$. So $T_n$ can be evaluated, factored and composed like any polynomial, even where no angle has that cosine.

{{item:c-lead}}

:::theorem compose | Composition | ; composition of Chebyshev polynomials
For all $m,n\ge0$, $T_m\bigl(T_n(u)\bigr)=T_{mn}(u)$.
:::

__Proof.__ At $u=\cos x$ the left side is $T_m(\cos nx)=\cos mnx$, which is the right side. Both sides are polynomials that agree on $[-1,1]$, so they are equal. $\square$

### Roots at every level

The opening asked how many angles solve $\cos nx=c$. In terms of $u$, the question is how many roots $T_n(u)=c$ has, how many of them lie in $[-1,1]$, and with what multiplicity.

:::theorem levels | Roots of T_n(u) = c | roots of a Chebyshev polynomial
Let $n\ge1$.
- If $-1<c<1$ and $c=\cos\varphi$ with $0<\varphi<\pi$, then $T_n(u)=c$ has $n$ distinct roots $u=\cos\dfrac{\varphi+2\pi k}n$, $k=0,1,\ldots,n-1$, all in $(-1,1)$.
- The roots of $T_n(u)-1$ are $\cos\dfrac{2\pi k}n$ for $0\le k\le\frac n2$. The root $u=1$ is simple, so is $u=-1$ when $n$ is even, and every other root is double.
- The roots of $T_n(u)+1$ are $\cos\dfrac{(2k+1)\pi}n$ for $0\le k<\frac n2$, with $u=-1$ simple when $n$ is odd and every other root double.
:::

__Proof.__ For $-1<c<1$, each angle $\theta_k=\frac{\varphi+2\pi k}n$ has $\cos n\theta_k=\cos\varphi=c$, and the angles lie in $(0,2\pi)$. Two of them have the same cosine only if $\theta_j=\theta_k$ or $\theta_j+\theta_k=2\pi$; the second means $2\varphi=2\pi(n-j-k)$, impossible since $0<\varphi<\pi$. So there are $n$ distinct roots, and a polynomial of degree $n$ has no others.

For $c=1$, the numbers $\cos\frac{2\pi k}n$ with $0\le k\le\frac n2$ are distinct roots in $[-1,1]$. On $[-1,1]$, $T_n(u)-1=\cos nx-1\le0$, so at a root strictly inside $(-1,1)$ the polynomial does not change sign, and its multiplicity is even, at least $2$. Count degrees. For odd $n$ there are $\frac{n-1}2$ interior roots and the root $1$: at least $2\cdot\frac{n-1}2+1=n$. For even $n$ there are $\frac n2-1$ interior roots and the roots $\pm1$: at least $2\left(\frac n2-1\right)+2=n$. Since the degree is $n$, every inequality is an equality. The case $c=-1$ is the same argument with $\cos nx+1\ge0$. $\square$

So a level strictly between $-1$ and $1$ gives $n$ values of $u$, each the cosine of two angles in $[0,2\pi)$: $2n$ solutions of $\cos nx=c$. At the extreme levels the roots pair up into double roots, and the angles drop to $n$.

{{item:e-stress}}

{{item:c-ext}}

{{item:e-lehigh00}}

### Practice

{{item:p-ahsme75}}

{{item:p-mbmt24}}

{{item:p-lehigh12}}

{{item:p-aime19}}

{{item:p-amc23}}

{{item:p-bmt13}}` },
    "A3.8.2": { body: String.raw`### Two frequencies

An equation such as $\cos5x=\cos3x$ has two frequencies. Sum-to-product turns the difference into a product:
$$\cos5x-\cos3x=-2\sin4x\sin x.$$
Each factor vanishes on an arithmetic progression of angles: $\sin4x=0$ at multiples of $\frac\pi4$, and $\sin x=0$ at multiples of $\pi$. The solutions are the union of the two families, so their sizes cannot simply be added. The second family lies inside the first, because $4$ is a multiple of $1$: wherever $\sin x=0$, also $\sin4x=0$.

In general, two progressions $\frac{\pi}a\mathbb Z$ and $\frac\pi b\mathbb Z$ (with $a$, $b$ positive integers) share exactly the multiples of $\frac\pi{\gcd(a,b)}$. On a period, count each family, count the common family, and subtract (inclusion–exclusion, Chapter C2.2).

{{item:e-own-freq}}

{{item:c-coinc}}

### Values the equation never had

A substitution or a cancellation can add solutions where the original equation is undefined, or remove them. Before counting, list the angles where each side is defined. An equation with $\tan$ and $\cot$ loses the angles where either is undefined, even when a rewritten form is perfectly defined there.

### Symmetry from a single frequency

In polar coordinates $x=r\cos\theta$, $y=r\sin\theta$, a product of linear forms becomes $r^n$ times a trigonometric polynomial in $\theta$. When that polynomial has a single frequency, its symmetries can be read off.

{{item:e-smt24}}

### Doubling angles

The map $\theta\mapsto2\theta$ is $T_2$ in disguise: $\cos2\theta=T_2(\cos\theta)$. Iterating it gives $T_{2^n}$ (by {{ref:compose}}). On angles, doubling moves a point around the circle twice as fast, and the error from a fixed angle doubles with it. That makes questions about all the iterates at once tractable.

{{item:e-pumac09}}

### Practice

{{item:p-columbus20}}

{{item:p-amc25b}}

{{item:p-aime19ii}}` },
    "A3.8.3": { body: String.raw`### The half-angle tangent

Number Theory II found every rational point of the unit circle by drawing lines through $(-1,0)$ (Section N2.7.4). The slope of that line is a half-angle tangent.

:::theorem half | The half-angle tangent | ; half-angle tangent substitution
Let $\theta$ not be an odd multiple of $\pi$, and let $t=\tan\frac\theta2$. Then
$$\begin{gathered}\cos\theta=\frac{1-t^2}{1+t^2},\qquad\sin\theta=\frac{2t}{1+t^2},\\\tan\theta=\frac{2t}{1-t^2}\ (t\ne\pm1).\end{gathered}$$
The line through $(-1,0)$ and $(\cos\theta,\sin\theta)$ has slope $t$. Every real $t$ arises from exactly one point of the circle other than $(-1,0)$, and $(-1,0)$ itself, $\theta=\pi$, has no $t$.
:::

__Proof.__ By the double-angle formulas, $\cos\theta=\cos^2\frac\theta2-\sin^2\frac\theta2$ and $\sin\theta=2\sin\frac\theta2\cos\frac\theta2$. Divide both by $1=\cos^2\frac\theta2+\sin^2\frac\theta2$, then numerator and denominator by $\cos^2\frac\theta2\ne0$. The slope of the line is $\dfrac{\sin\theta}{1+\cos\theta}=\dfrac{2t/(1+t^2)}{2/(1+t^2)}=t$. Conversely, the line $y=t(x+1)$ meets the circle where $x^2+t^2(x+1)^2=1$, that is $(x+1)\bigl((1+t^2)x-(1-t^2)\bigr)=0$; besides $x=-1$ the only point is the one in the theorem. $\square$

{{fig:half}}

{{ref:fig:half}} shows the line and its slope. The substitution turns any rational expression in $\sin\theta$ and $\cos\theta$ into a rational function of $t$, so a trigonometric equation becomes a polynomial one.

{{item:c-half}}

### The missing point

The parameter $t$ covers every angle except $\theta=\pi$ (and the angles that differ from it by $2\pi$). After solving in $t$, test $\theta=\pi$ in the original equation by hand. It is the one solution the method can lose.

{{item:e-own-miss}}

{{item:c-miss}}

### Arcs become intervals

As $\theta$ runs over $(-\pi,\pi)$, the half-angle $\frac\theta2$ runs over $\left(-\frac\pi2,\frac\pi2\right)$, where the tangent increases through every real number exactly once. So an arc of angles becomes an interval of $t$:
- $\theta\in(0,\pi)$ gives $t\in(0,\infty)$, and $\theta\in(-\pi,0)$ gives $t\in(-\infty,0)$;
- $\theta\in\left(0,\frac\pi2\right)$ gives $t\in(0,1)$, and $\theta\in\left(\frac\pi2,\pi\right)$ gives $t\in(1,\infty)$.

A condition on an arc translates into a condition on an interval before any denominators are cleared. Multiplying an inequality by $1+t^2$ is always safe, since it is positive; multiplying by $1-t^2$ is safe only once its sign on the interval is known.

The same care applies to any substitution. Writing $p=\sin\theta+\cos\theta$ turns $\sin\theta\cos\theta$ into $\frac{p^2-1}2$, but $p=\sqrt2\sin\left(\theta+\frac\pi4\right)$ only takes values in $\left[-\sqrt2,\sqrt2\right]$. A root $p$ outside that interval belongs to no angle.

{{item:e-lehigh18}}

{{item:e-hmmt98}}

### Practice

{{item:p-ahsme88}}

{{item:p-utah17}}

{{item:p-utah20}}

{{item:p-amc10}}

{{item:p-lehigh20}}` },
    "A3.8.4": { body: String.raw`### The polynomial of the samples

Equally spaced angles $\theta,\theta+\frac{2\pi}n,\ldots,\theta+\frac{2\pi(n-1)}n$ all have $n$ times the angle equal to $n\theta$ up to multiples of $2\pi$. So their cosines are roots of the single equation $T_n(u)=\cos n\theta$, and a product over them is the value of a polynomial.

:::theorem samples | Cosines of equally spaced angles | ; product over equally spaced cosines
For every $n\ge1$, every $\theta$ and every $u$,
$$\prod_{k=0}^{n-1}\left(u-\cos\Bigl(\theta+\frac{2\pi k}n\Bigr)\right)=\frac{T_n(u)-\cos n\theta}{2^{n-1}}.$$
:::

__Proof.__ Both sides are polynomials in $u$ of degree $n$ with leading coefficient $1$. If $n\theta$ is not a multiple of $\pi$, the level $c=\cos n\theta$ lies strictly between $-1$ and $1$, and the $n$ samples are the $n$ distinct roots of {{ref:levels}}, so the two sides have the same roots and are equal. If $n\theta$ is a multiple of $\pi$, say $\cos n\theta=1$ with $\theta=0$, the samples $\cos\frac{2\pi k}n$ and $\cos\frac{2\pi(n-k)}n$ coincide in pairs, and only $k=0$ (and $k=\frac n2$ when $n$ is even) stands alone. These are exactly the double and simple roots of {{ref:levels}}, so the multiplicities match too. Other such $\theta$ give the same samples in a different order, and the level $-1$ is the same argument. $\square$

At $\theta=0$ the factor $k=0$ is $u-1$. Dividing it out leaves the polynomial $Q(u)=\dfrac{T_n(u)-1}{u-1}$, and $Q(1)$ is the product of $1-\cos\frac{2\pi k}n$ over $k=1,\ldots,n-1$, times $2^{n-1}$. To find $Q(1)$, put $u=\cos s$ with $s$ not a multiple of $2\pi$:
$$\begin{aligned}Q(\cos s)&=\frac{\cos ns-1}{\cos s-1}=\frac{\sin^2\frac{ns}2}{\sin^2\frac s2}\\&=\Bigl(\sum_{j=0}^{n-1}\cos\frac{(n-1-2j)s}2\Bigr)^2,\end{aligned}$$
using the sum of equally spaced cosines (Section A2.17.7) in the last step. Both ends are continuous in $s$, so the identity also holds at $s=0$, and $Q(1)=n^2$. Since $1-\cos\frac{2\pi k}n=2\sin^2\frac{\pi k}n$,
$$\prod_{k=1}^{n-1}\sin\frac{\pi k}n=\frac n{2^{n-1}}.$$
The square root is positive because every factor is.

{{item:c-prod}}

{{item:e-chmmc21}}

### Sums of equally spaced values

Sums of $\sin$ and $\cos$ over equally spaced angles were found in Section A2.17.7. Two new features appear in contest sums: absolute values, which fold the angles back into $[0,\pi]$, and reorderings, which show that a sum over one set of angles equals a sum over another.

### Products when the angle doubles or triples

When the angles do not form a progression but double or triple, a product can still collapse, by the multiple-angle formulas. Section A2.17.7 multiplied cosines at doubling angles; with the angles halving instead, since $\sin2a=2\sin a\cos a$,
$$\cos a\cos\frac a2\cos\frac a4\cdots\cos\frac a{2^{N-1}}=\frac{\sin2a}{2^N\sin\frac a{2^{N-1}}},$$
and since $2^N\sin\frac a{2^{N-1}}\to2a$ as $N\to\infty$ (from $\sin x<x<\tan x$, Section A2.18.1), the infinite product is $\dfrac{\sin2a}{2a}$. This is the telescoping of Section A3.7.6, with a ratio of sines as the telescoping quantity.

{{item:e-chmmc25}}

### Practice

{{item:p-columbus17}}

{{item:p-pumac21}}

{{item:p-lehigh20b}}

{{item:p-aime98}}

{{item:p-pumac21b}}

{{item:p-aime15}}` },
    "A3.8.5": { body: String.raw`### A sign problem on the actual arc

An inequality between trigonometric expressions becomes a polynomial inequality after a substitution: $u=\cos\theta$, $s=\sin x$, or $t=\tan\frac\theta2$. The polynomial inequality must then be solved on the set of values the substitution actually takes, not on all real numbers. The boundary of the solution set is usually where an equation holds, so the equation of Sections A3.8.1 to A3.8.3 is solved first, and the sign between consecutive roots is read off.

{{item:e-amc06}}

### Support bounds and the angle of equality

To bound an expression, write it through one angle where a bound such as $\cos\alpha\le1$ or $\lvert\sin\alpha\rvert\le1$ applies. The bound is useful only if equality can actually occur: find the angle where it does, and check that it lies in the allowed range.

{{item:e-pumac22}}

{{item:e-smt22g}}

### Bounds that are approached but not reached

On a closed arc a continuous function reaches its largest and smallest values. On an arc with an endpoint removed, the bound at the removed end may only be approached. The half-angle tangent shows this directly: the removed endpoint becomes an end of the interval of $t$, or $t\to\infty$.

{{item:e-own-range}}

{{item:c-punct}}

### Practice

{{item:p-own-arc}}

{{item:p-amc02b}}

{{item:p-aime08}}` }
  },
  close: { body: String.raw`### What this chapter established

- __Chebyshev polynomials.__ $T_n(\cos x)=\cos nx$, with degree $n$, leading coefficient $2^{n-1}$ and $T_m\circ T_n=T_{mn}$ ({{ref:cheb}}, {{ref:compose}}).
- __Levels.__ A level strictly between $-1$ and $1$ gives $n$ distinct roots and $2n$ angles on a period; the extreme levels give double roots and fewer angles ({{ref:levels}}).
- __Several frequencies.__ Factor by sum-to-product, then count the union of progressions with their overlaps, and remove the angles where the equation is undefined.
- __The half-angle tangent.__ A rational parameter for the circle that misses one point; arcs become intervals ({{ref:half}}).
- __Equally spaced samples.__ Their cosines are the roots of $T_n(u)-\cos n\theta$, which gives products such as $\prod\sin\frac{\pi k}n=\frac n{2^{n-1}}$ ({{ref:samples}}).
- __Inequalities.__ Solve the polynomial inequality on the values the substitution takes, find the angle of equality, and check whether a removed endpoint is approached or reached.

### Signals to look for

- $\cos nx$ against a constant: the level decides the count.
- Two frequencies: sum-to-product, then overlapping progressions.
- $\tan$, $\cot$, $\sec$ in an equation: list the undefined angles first.
- A rational expression in $\sin\theta$ and $\cos\theta$: $t=\tan\frac\theta2$, then test $\theta=\pi$.
- A product of $\sin\frac{\pi k}n$, or of $\cos$ at doubling angles: a polynomial of samples, or telescoping with $\sin2a=2\sin a\cos a$.
- A bound on an arc: where is equality, and is that angle allowed?

### Where this goes next

Chapter A3.9 encodes the same equally spaced samples as roots of unity, where products and sums over them become values of $z^n-1$ and its factors. Chapter A3.10 uses the half-angle tangent, and the angle it misses, in longer problems.

### Reference cards

- [[double-angle]] Double-angle formulas.
- [[half-angle]] Half-angle formulas.
- [[product-sum]] Product-to-sum and sum-to-product.
- [[chebyshev-polynomials]] Chebyshev polynomials.
- [[evenly-spaced-angle-products]] Products over evenly spaced angles.
- [[trig-telescoping-product]] Telescoping products of cosines.
- [[weierstrass-substitution]] Sine and cosine as fractions in $\tan\frac\theta2$.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`How many $x$ with $0\le x<2\pi$ satisfy $\cos5x=\frac12$?`,
      answer: "10",
      solution: String.raw`$5x$ runs over $[0,10\pi)$, five full turns, and in each turn the cosine equals $\frac12$ twice (at $\frac\pi3$ and $\frac{5\pi}3$ past a multiple of $2\pi$). That makes $10$ solutions, twice as many as the degree $5$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`Predict: how many $x$ with $0\le x<2\pi$ satisfy $\cos5x=1$?`,
      choices: [String.raw`Ten`, String.raw`Nine`, String.raw`Five`, String.raw`One`],
      answer: "C",
      solution: String.raw`Five. $\cos5x=1$ means $5x$ is a multiple of $2\pi$, so $x=\frac{2\pi k}5$ with $k=0,1,2,3,4$. The line touches the top of each wave instead of crossing it. Section A3.8.1 explains the drop through the multiplicities of the roots.`
    },
    "c-lead": {
      kind: "checkpoint",
      q: String.raw`What is the leading coefficient of $T_7$?`,
      answer: "64",
      solution: String.raw`$2^{7-1}=64$. Each step of the recurrence doubles the leading coefficient, starting from $1$ for $T_1$.`
    },
    "e-stress": {
      kind: "example",
      title: "The polynomial behind the opening",
      problem: String.raw`Factor $T_5(u)-1$ and $T_5(u)+1$, and use the factors to count the $x$ in $[0,2\pi)$ with $\cos5x=1$ and with $\cos5x=-1$.`,
      solution: String.raw`__The factors.__ By {{ref:levels}}, $T_5(u)-1$ has the simple root $u=1$ and double roots at $\cos\frac{2\pi}5=\cos72^\circ$ and $\cos\frac{4\pi}5=\cos144^\circ$. Dividing by $u-1$ and matching the leading coefficient $16$,
$$T_5(u)-1=(u-1)\left(4u^2+2u-1\right)^2,$$
and $4u^2+2u-1$ has roots $\frac{-1\pm\sqrt5}4$, which are these two cosines. Since $T_5$ is odd, $T_5(u)+1=-\bigl(T_5(-u)-1\bigr)=(u+1)\left(4u^2-2u-1\right)^2$.

__The angles.__ For $\cos5x=1$: $u=1$ gives only $x=0$, while $u=\cos72^\circ$ gives $x=72^\circ$ and $288^\circ$, and $u=\cos144^\circ$ gives $144^\circ$ and $216^\circ$. That is $5$ angles from $3$ distinct roots. The same count, $5$, holds for $\cos5x=-1$.

__Why the count falls.__ Moving the level $c$ down from $1$, each double root splits into two simple roots, and each simple root $u\ne\pm1$ is the cosine of two angles. At $c=1$ two roots have merged and the root $u=1$ belongs to one angle only.`
    },
    "c-ext": {
      kind: "checkpoint",
      q: String.raw`How many distinct roots does $T_6(u)-1$ have?`,
      answer: "4",
      solution: String.raw`By {{ref:levels}} the roots are $\cos\frac{2\pi k}6$ for $k=0,1,2,3$: $1,\frac12,-\frac12,-1$. Four distinct roots; $\pm\frac12$ are double, so the degrees add to $1+2+2+1=6$.`
    },
    "e-lehigh00": {
      kind: "example",
      slug: "2000-lehigh-math-contest-26",
      solution: String.raw`__The polynomial.__ $P(x)=T_4(x)=8x^4-8x^2+1$. Setting it equal to $7$ gives $8x^4-8x^2-6=0$, that is $(2x^2-3)(2x^2+1)=0$.

__The roots.__ $x^2=\frac32$ or $x^2=-\frac12$, so the roots are $\boxed{\pm\sqrt{\tfrac32},\ \pm\tfrac{\sqrt2}2\,i}$.

__No angle.__ None of these is the cosine of a real angle, as expected: $\cos4\theta=7$ is impossible. The polynomial identity $P(\cos\theta)=\cos4\theta$ was proved for real $\theta$, but $P$ is an ordinary polynomial, and its roots exist whether or not an angle stands behind them.`
    },
    "p-ahsme75": {
      kind: "practice",
      slug: "1975-ahsme-30",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$\cos36^\circ=-\cos144^\circ$, so $x=-\left(\cos144^\circ+\cos72^\circ\right)$. These two cosines are the roots of $4u^2+2u-1$, whose roots add to $-\frac12$. So $x=\frac12$, choice $\boxed{\text{(B)}}$.`
    },
    "p-mbmt24": {
      kind: "practice",
      slug: "2024-mbmt-upper-algebra-8",
      answer: "sqrt(7)/4",
      solution: String.raw`Write everything with angle $x$: $12\sin^2\frac x2=6-6\cos x$ and $4\sin2x=8\sin x\cos x$. The equation becomes $8\sin x\cos x+4\sin x-6\cos x-3=0$, which factors as
$$(2\cos x+1)(4\sin x-3)=0.$$
On $\left(0,\frac\pi2\right)$ the cosine is positive, so $\sin x=\frac34$ and $\cos x=\sqrt{1-\frac9{16}}=\boxed{\dfrac{\sqrt7}4}$.`
    },
    "p-lehigh12": {
      kind: "practice",
      slug: "2012-lehigh-math-contest-25",
      answer: "1/2+A^2-A^4/2",
      variable: "A",
      solution: String.raw`$A^2=1+2\sin x\cos x$, so $\sin x\cos x=\frac{A^2-1}2$. Then
$$\begin{aligned}&\sin^4x+\cos^4x\\&\qquad=\left(\sin^2x+\cos^2x\right)^2-2\sin^2x\cos^2x\\&\qquad=1-\frac{(A^2-1)^2}2=\boxed{\frac12+A^2-\frac{A^4}2}.\end{aligned}$$`
    },
    "p-aime19": {
      kind: "practice",
      slug: "2019-aime-i-8",
      answer: "67",
      solution: String.raw`__Power sums.__ Let $a=\sin^2x$, $b=\cos^2x$, so $a+b=1$, and let $s=ab$. The power sums $p_k=a^k+b^k$ satisfy $p_{k+1}=(a+b)p_k-ab\,p_{k-1}=p_k-s\,p_{k-1}$, with $p_0=2$, $p_1=1$. So $p_2=1-2s$, $p_3=1-3s$, $p_4=1-4s+2s^2$, $p_5=1-5s+5s^2$ and $p_6=1-6s+9s^2-2s^3$.

__Choose the root.__ $p_5=\frac{11}{36}$ gives $s^2-s+\frac5{36}=0$, so $s=\frac16$ or $s=\frac56$. But $s=\sin^2x\cos^2x=\frac14\sin^22x\le\frac14$, so $s=\frac16$.

__Finish.__ $p_6=1-1+\frac9{36}-\frac2{216}=\frac{13}{54}$, and $m+n=\boxed{67}$.`
    },
    "p-bmt13": {
      kind: "practice",
      slug: "2013-bmt-analysis-6",
      answer: "-7/8",
      hints: [String.raw`What is $\cos\left(7\cdot\frac\pi7\right)$, and what does that say about $T_7$?`],
      solution: String.raw`__A cubic.__ $u=\cos\frac\pi7$ satisfies $T_7(u)=-1$. By {{ref:levels}} the roots of $T_7(u)+1$ are $u=-1$ (simple) and $\cos\frac\pi7,\cos\frac{3\pi}7,\cos\frac{5\pi}7$ (double), so
$$T_7(u)+1=(u+1)\left(8u^3-4u^2-4u+1\right)^2,$$
where the cubic has these three roots and the leading coefficients match ($64=8^2$).

__Minimal.__ The cubic has no rational root: by the rational root theorem the candidates are $\pm1,\pm\frac12,\pm\frac14,\pm\frac18$, and none works. A cubic with rational coefficients and no rational root has no factor of degree $1$ or $2$ over the rationals, so $f(u)=u^3-\frac12u^2-\frac12u+\frac18$.

__Evaluate.__ $f(-1)=-1-\frac12+\frac12+\frac18=\boxed{-\dfrac78}$.`
    },
    "p-amc23": {
      kind: "practice",
      slug: "2023-amc-12a-25",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`Which formula gives $\cos nx$ and $\sin nx$ together?`],
      solution: String.raw`With $t=\tan x$ and $n=2023$, de Moivre's formula (Section A2.20.3) gives $\cos nx+i\sin nx=\cos^nx\,(1+it)^n$. So $\tan nx$ is the imaginary part of $(1+it)^n$ divided by its real part. The real part has constant term $1$, matching the denominator in the problem, and the uniqueness the problem states lets us read off the coefficients. The top coefficient comes from $(it)^{2023}=i^{2023}t^{2023}=-i\,t^{2023}$, since $2023\equiv3\pmod4$. So $a_{2023}=-1$, choice $\boxed{\text{(C)}}$.`
    },
    "e-own-freq": {
      kind: "example",
      title: "Two frequencies",
      problem: String.raw`How many $x$ with $0\le x<2\pi$ satisfy $\cos5x=\cos3x$? How many with $0\le x\le2\pi$?`,
      solution: String.raw`__Factor.__ $\cos5x-\cos3x=-2\sin4x\sin x$, so the solutions are where $\sin4x=0$ or $\sin x=0$.

__Count the families.__ $\sin4x=0$ at the multiples of $\frac\pi4$: eight in $[0,2\pi)$. $\sin x=0$ at $0$ and $\pi$, both already among them, since $\gcd(4,1)=1$ makes the common family the multiples of $\pi$. So there are $\boxed8$ solutions, and $9$ on the closed interval, where $2\pi$ is added.

__Check by the polynomial.__ In $u=\cos x$ the equation is $T_5(u)=T_3(u)$, of degree $5$. Its roots are the cosines of the solutions: $1,\frac{\sqrt2}2,0,-\frac{\sqrt2}2,-1$. The three roots inside $(-1,1)$ give two angles each and $\pm1$ give one each: $3\cdot2+2=8$.`
    },
    "c-coinc": {
      kind: "checkpoint",
      q: String.raw`How many $x$ with $0\le x<2\pi$ satisfy $\cos6x=\cos2x$?`,
      answer: "8",
      solution: String.raw`$\cos6x-\cos2x=-2\sin4x\sin2x$. The multiples of $\frac\pi4$ (eight of them) include the multiples of $\frac\pi2$, so the answer is $8$.`
    },
    "p-columbus20": {
      kind: "practice",
      slug: "2020-columbus-state-tournament-39",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Solve.__ $\cot3x=\tan\left(\frac\pi2-3x\right)$, and tangents are equal exactly when the angles differ by a multiple of $\pi$: $\frac x2=\frac\pi2-3x+k\pi$, so $x=\frac{(2k+1)\pi}7$. In $[0,2\pi]$ that gives $k=0,\ldots,6$, seven values.

__Remove the undefined one.__ At $k=3$, $x=\pi$, and both $\tan\frac\pi2$ and $\cot3\pi$ are undefined. So the equation has $6$ solutions, choice $\boxed{\text{(D)}}$.`
    },
    "e-smt24": {
      kind: "example",
      slug: "2024-smt-algebra-7",
      solution: String.raw`__One frequency.__ In polar coordinates, $xy=\frac{r^2}2\sin2\theta$ and $(x+y)(x-y)=r^2\cos2\theta$, so
$$\lvert xy(x+y)(x-y)\rvert=\frac{r^4}4\lvert\sin4\theta\rvert.$$
The curve is $r^4\lvert\sin4\theta\rvert=4$: for each $\theta$ that is not a multiple of $\frac\pi4$ there is exactly one point, and the eight rays at multiples of $\frac\pi4$ carry none ({{ref:fig:smt24}}).

__The symmetries.__ Reflection in the line through the origin at angle $\alpha$ sends the angle $\theta$ to $2\alpha-\theta$ and keeps $r$. It maps the curve to itself exactly when $\lvert\sin4(2\alpha-\theta)\rvert=\lvert\sin4\theta\rvert$ for every $\theta$, that is, when $\lvert\sin(8\alpha-4\theta)\rvert=\lvert\sin4\theta\rvert$ for all $\theta$. This holds when $8\alpha$ is a multiple of $\pi$. Otherwise, at $\theta=0$ the right side is $0$ and the left side is $\lvert\sin8\alpha\rvert\ne0$: the reflection would put a point of the curve on a ray that carries none.

__Count.__ $\alpha=\frac{k\pi}8$, and lines repeat when $\alpha$ changes by $\pi$, so $k=0,\ldots,7$ give $\boxed8$ lines: the four lines along the empty rays, and the four halfway between them.

{{fig:smt24}}`
    },
    "e-pumac09": {
      kind: "example",
      slug: "2009-pumac-division-a-algebra-4",
      solution: String.raw`__It works at $120^\circ$.__ Doubling $120^\circ$ gives $240^\circ$, and doubling $240^\circ$ gives $480^\circ\equiv120^\circ$. So every $2^n\alpha$ is $120^\circ$ or $240^\circ$ modulo $360^\circ$, with cosine $-\frac12$.

__Nothing smaller works.__ Suppose $90^\circ<\alpha<120^\circ$ (smaller $\alpha$ already has $\cos\alpha\ge0$), and write $\alpha=120^\circ-\varepsilon$ with $0<\varepsilon<30^\circ$. Then $2^n\alpha\equiv(120^\circ\text{ or }240^\circ)-2^n\varepsilon$, with $120^\circ$ for even $n$ and $240^\circ$ for odd $n$. The error $2^n\varepsilon$ doubles each step; let $n$ be the first index with $2^n\varepsilon>30^\circ$, so $30^\circ<2^n\varepsilon\le60^\circ$.
- If $n$ is even, $2^n\alpha\equiv120^\circ-2^n\varepsilon\in[60^\circ,90^\circ)$, where the cosine is positive.
- If $n$ is odd, then $2^{n+1}\varepsilon\in(60^\circ,120^\circ]$ and $2^{n+1}\alpha\equiv120^\circ-2^{n+1}\varepsilon\in[0^\circ,60^\circ)$, where the cosine is positive.

Either way some term is not negative, so the answer is $\boxed{120}$.`
    },
    "p-aime19ii": {
      kind: "practice",
      slug: "2019-aime-ii-10",
      answer: "547",
      hints: [String.raw`The tangent has period $180^\circ$. If $\frac\theta{180^\circ}$ is written in base $2$, what does doubling do to its digits?`],
      solution: String.raw`__Binary digits.__ Let $x=\frac\theta{180^\circ}$, so $0<x<\frac12$. Modulo $180^\circ$, the angle $2^n\theta$ corresponds to the fractional part of $2^nx$, which is $x$ with its first $n$ binary digits removed. Then $\tan(2^n\theta)>0$ when that fractional part is below $\frac12$, that is, when the digit in place $n+1$ is $0$, and $\tan(2^n\theta)<0$ when it is $1$. (A fractional part exactly $0$ or $\frac12$ makes the tangent $0$ or undefined, which the condition rules out.)

__The digits are forced.__ The condition makes the digits $0,1,1,0,1,1,\ldots$, so $x=0.\overline{011}_2=\frac3{7}$. This is the only possibility, which also explains why $\theta$ is unique.

__Answer.__ $\theta=\frac37\cdot180^\circ=\frac{540}7$ degrees, and $p+q=\boxed{547}$.`
    },
    "p-amc25b": {
      kind: "practice",
      slug: "2025-amc-12b-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      hints: [String.raw`On which interval of $x$ can the two sides be equal? How often can the logarithm cross one half-wave of the sine there, and what happens near $x=1$?`],
      solution: String.raw`__Where to look.__ The sine lies in $[-1,1]$, so a solution has $\frac1{20}\le x\le20$. The sine has period $\frac1{10}$, with positive half-waves on $\left(\frac k{10},\frac k{10}+\frac1{20}\right)$ and negative ones on $\left(\frac k{10}+\frac1{20},\frac{k+1}{10}\right)$.

__Below $1$.__ There $-1<\log_{20}x<0$ (for $x>\frac1{20}$), so only the ten negative half-waves can meet the curve. Each of the first nine starts and ends above the curve and dips to $-1$ below it: two crossings each. The tenth ends at $x=1$, where both graphs are $0$; just to the left of $1$ the sine, which falls steeply, is below the slowly changing logarithm, so this half-wave has one crossing before $x=1$.

__At and above $1$.__ $x=1$ is a solution. For $1<x<20$, $0<\log_{20}x<1$, so only positive half-waves count. The one starting at $x=1$ begins above the curve and ends below it: one crossing. Each of the remaining $189$ starts and ends below the curve and rises to $1$ above it: two crossings each. At $x=20$ the logarithm is $1$ but the sine is $0$.

__Total.__ $9\cdot2+1+1+1+189\cdot2=399$, choice $\boxed{\text{(D)}}$. {{ref:fig:amc25b}} shows the crossings around $x=1$.

{{fig:amc25b}}`
    },
    "c-half": {
      kind: "checkpoint",
      q: String.raw`If $\tan\frac\theta2=\frac12$, what is $\sin\theta$?`,
      answer: "4/5",
      solution: String.raw`$\sin\theta=\dfrac{2t}{1+t^2}=\dfrac{1}{5/4}=\dfrac45$.`
    },
    "e-own-miss": {
      kind: "example",
      title: "The angle the parameter misses",
      problem: String.raw`Find every $\theta$ in $[0,2\pi)$ with $2\sin\theta+\cos\theta=1$, and every $\theta$ in $[0,2\pi)$ with $2\sin\theta-\cos\theta=1$.`,
      solution: String.raw`__The first equation.__ With $t=\tan\frac\theta2$ and both sides multiplied by $1+t^2$: $4t+1-t^2=1+t^2$, so $2t^2-4t=0$ and $t=0$ or $t=2$. These give $\theta=0$ and $\theta=2\arctan2$. At $\theta=\pi$ the left side is $0-1=-1\ne1$. Two solutions.

__The second equation.__ The same steps give $4t-1+t^2=1+t^2$, so $4t=2$ and $t=\frac12$: $\theta=2\arctan\frac12$. But at $\theta=\pi$ the left side is $0+1=1$. So $\theta=\pi$ is a second solution, invisible to $t$.

__How to notice.__ In the second equation the $t^2$ terms canceled, and the degree fell from $2$ to $1$. A root lost this way has gone off to $t=\infty$, which is $\theta=\pi$. Whenever the degree drops, or simply always, test $\theta=\pi$ by hand.`
    },
    "c-miss": {
      kind: "checkpoint",
      q: String.raw`How many $\theta$ in $[0,2\pi)$ satisfy $\sin\theta+\cos\theta=-1$?`,
      answer: "2",
      solution: String.raw`With $t$: $2t+1-t^2=-1-t^2$, so $t=-1$ and $\theta=\frac{3\pi}2$. The degree dropped, and indeed $\theta=\pi$ also works: $0+(-1)=-1$. Two solutions.`
    },
    "e-lehigh18": {
      kind: "example",
      slug: "2018-lehigh-math-contest-40",
      solution: String.raw`__One variable.__ Let $p=\sin x+\cos x$. Then $\sin2x=2\sin x\cos x=p^2-1$, and the equation is $p^2+p-1=0$, so $p=\frac{-1\pm\sqrt5}2$.

__Keep the roots that belong to an angle.__ $p=\sqrt2\sin\left(x+\frac\pi4\right)$ lies in $\left[-\sqrt2,\sqrt2\right]$, so $p^2\le2$. For $p=\frac{-1-\sqrt5}2$, $p^2=\frac{3+\sqrt5}2>2$: no angle. So $p=\frac{\sqrt5-1}2$, with $p^2=\frac{3-\sqrt5}2$.

__The sine.__ $\sin x$ and $\cos x$ have sum $p$ and product $\frac{p^2-1}2$, so they are the roots of $z^2-pz+\frac{p^2-1}2=0$, namely $\frac{p\pm\sqrt{2-p^2}}2$. The larger is
$$\sin x=\frac{p+\sqrt{2-p^2}}2.$$
Squaring, $\sin^2x=\frac{2+2p\sqrt{2-p^2}}4$, and $p^2(2-p^2)=\frac{3-\sqrt5}2\cdot\frac{1+\sqrt5}2=\frac{\sqrt5-1}2$, so
$$\sin x=\boxed{\frac{\sqrt{2+\sqrt{2\left(\sqrt5-1\right)}}}2}\approx0.945.$$`
    },
    "e-hmmt98": {
      kind: "example",
      slug: "1998-hmmt-february-advanced-topics-4",
      solution: String.raw`__Simplify.__ In the numerator, $3\cos^2A+3\sin^2A=3$ and $\cos^4A+\sin^2A\cos^2A=\cos^2A$, so it is $\sin A\left(3+\cos^2A\right)$. In the denominator, $\sec A-\sin A\tan A=\dfrac{1-\sin^2A}{\cos A}=\cos A$, so it is $\tan A\cos A=\sin A$. Hence $f(A)=3+\cos^2A$.

__The values actually taken.__ The excluded angles $A=\frac{n\pi}2$ are exactly where $\cos^2A$ is $0$ or $1$. Every other angle gives $0<\cos^2A<1$, and every value in between occurs. So the range is the open interval $\boxed{(3,4)}$. The simplified formula $3+\cos^2A$ would reach $3$ and $4$, but only at angles where the original expression is undefined.`
    },
    "p-ahsme88": {
      kind: "practice",
      slug: "1988-ahsme-13",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`$\cos x\ne0$, since otherwise $\sin x=0$ too. So $\tan x=3$, and with $\theta=2x$ in {{ref:half}}, $\sin x\cos x=\frac12\sin2x=\dfrac{\tan x}{1+\tan^2x}=\dfrac3{10}$, choice $\boxed{\text{(E)}}$.`
    },
    "p-utah17": {
      kind: "practice",
      slug: "2017-utah-state-math-contest-senior-7",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Squaring, $1+2\sin\theta\cos\theta=\frac25$, so $\sin\theta\cos\theta=-\frac3{10}$. Then $\dfrac ab+\dfrac ba=\tan\theta+\cot\theta=\dfrac{\sin^2\theta+\cos^2\theta}{\sin\theta\cos\theta}=-\dfrac{10}3$, choice $\boxed{\text{(b)}}$.`
    },
    "p-utah20": {
      kind: "practice",
      slug: "2020-utah-state-math-contest-senior-35",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`The condition gives $\sin\theta=-\frac12$, so $\cos\theta\ne0$. Then
$$\begin{aligned}(\sec\theta-\tan\theta)^2&=\frac{(1-\sin\theta)^2}{\cos^2\theta}\\&=\frac{(1-\sin\theta)^2}{(1-\sin\theta)(1+\sin\theta)}\\&=\frac{1-\sin\theta}{1+\sin\theta}=3,\end{aligned}$$
and twice this is $6$, which is not listed: choice $\boxed{\text{(e)}}$.`
    },
    "p-lehigh20": {
      kind: "practice",
      slug: "2020-lehigh-math-contest-36",
      answer: "sqrt(6)",
      hints: [String.raw`The first condition says that two ratios are equal. What is the square of their common value?`],
      solution: String.raw`__One ratio.__ Let $\sin\theta=kx$ and $\cos\theta=ky$; then $k^2(x^2+y^2)=1$. The right side of the second equation is $\dfrac{14\sin\theta\cos\theta}{xy(x^2+y^2)}=14k^2\cdot k^2=14k^4$, and the left side is $k^4\left(\dfrac{y^4}{x^4}+\dfrac{x^4}{y^4}\right)$. So $\dfrac{x^4}{y^4}+\dfrac{y^4}{x^4}=14$.

__Climb down.__ With $w=\frac xy+\frac yx$: $\frac{x^2}{y^2}+\frac{y^2}{x^2}=w^2-2$, and $(w^2-2)^2-2=14$. So $w^2-2=4$ (it cannot be $-4$), and $w=\boxed{\sqrt6}$ since $w>0$.`
    },
    "p-amc10": {
      kind: "practice",
      slug: "2010-amc-12b-20",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`__The condition.__ A geometric sequence has $a_2^2=a_1a_3$: $\cos^2x=\sin x\tan x$, so $\cos^3x=\sin^2x=1-\cos^2x$. Hence $\cos^2x(1+\cos x)=1$, that is, $1+\cos x=\dfrac1{\cos^2x}$, and $\cos x>0$.

__The terms.__ The ratio is $\dfrac{\cos x}{\sin x}$, so $a_n=\sin x\left(\dfrac{\cos x}{\sin x}\right)^{n-1}=\dfrac{\cos^{n-1}x}{\sin^{n-2}x}$. For $n=8$, using $\sin^2x=\cos^3x$,
$$a_8=\frac{\cos^7x}{\left(\sin^2x\right)^3}=\frac{\cos^7x}{\cos^9x}=\frac1{\cos^2x}=1+\cos x.$$
No other term equals it: the ratio has absolute value $1$ only if $\lvert\cos x\rvert=\lvert\sin x\rvert$, and then $\cos^3x=\sin^2x=\cos^2x$ forces $\cos x$ to be $0$ or $1$, neither of which has $\lvert\cos x\rvert=\lvert\sin x\rvert$. So the answer is $n=8$, choice $\boxed{\text{(E)}}$.`
    },
    "c-prod": {
      kind: "checkpoint",
      q: String.raw`Evaluate $\sin\frac\pi6\sin\frac{2\pi}6\sin\frac{3\pi}6\sin\frac{4\pi}6\sin\frac{5\pi}6$.`,
      answer: "3/16",
      solution: String.raw`By the product formula with $n=6$, it is $\dfrac6{2^5}=\dfrac3{16}$. Directly: $\frac12\cdot\frac{\sqrt3}2\cdot1\cdot\frac{\sqrt3}2\cdot\frac12=\frac3{16}$.`
    },
    "e-chmmc21": {
      kind: "example",
      slug: "2021-chmmc-individual-9",
      solution: String.raw`__The polynomial.__ By {{ref:samples}} with $n=2023$ and $\theta=0$,
$$\prod_{k=0}^{2022}\left(x-\cos\frac{2\pi k}{2023}\right)=\frac{T_{2023}(x)-1}{2^{2022}}.$$
The factor $k=0$ is $x-1$, so $P(x)=\dfrac{Q(x)}{2^{2022}}$ with $Q(x)=\dfrac{T_{2023}(x)-1}{x-1}$. The roots repeat in pairs, as the problem warns: $\cos\frac{2\pi k}{2023}=\cos\frac{2\pi(2023-k)}{2023}$.

__The value at $1$.__ Section A3.8.4 showed $Q(1)=n^2$. So $P(1)=\dfrac{2023^2}{2^{2022}}$, already in lowest terms since $2023$ is odd.

__The remainder.__ $2023^2\equiv23^2=529\equiv29\pmod{100}$. For $2^{2022}$: it is $0$ modulo $4$, and modulo $25$, $2^{20}\equiv1$ (since $2^{10}=1024\equiv-1$), so $2^{2022}\equiv2^2=4$; the number that is $0$ modulo $4$ and $4$ modulo $25$ is $4$. The answer is $29+4=\boxed{33}$.`
    },
    "e-chmmc25": {
      kind: "example",
      slug: "2025-chmmc-individual-6",
      solution: String.raw`__A tripling identity.__ $\sin3a=3\sin a-4\sin^3a=\sin a\left(3-4\sin^2a\right)=\sin a\,(1+2\cos2a)$. With $a=\frac\pi{2\cdot3^n}$, so that $2a=\frac\pi{3^n}$ and $3a=\frac\pi{2\cdot3^{n-1}}$,
$$\frac{1+2\cos\frac\pi{3^n}}3=\frac{\sin\frac\pi{2\cdot3^{n-1}}}{3\sin\frac\pi{2\cdot3^n}}.$$
__Telescope.__ The product of the first $N$ factors is $\dfrac{\sin\frac\pi2}{3^N\sin\frac\pi{2\cdot3^N}}=\dfrac1{3^N\sin\frac\pi{2\cdot3^N}}$.

__The limit.__ $3^N\sin\frac\pi{2\cdot3^N}\to\frac\pi2$, since $\frac{\sin y}y\to1$ as $y\to0$ (from $\sin y<y<\tan y$). The product is $\boxed{\dfrac2\pi}$.`
    },
    "p-columbus17": {
      kind: "practice",
      slug: "2017-columbus-state-tournament-36",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`$2\cos(2k-1)^\circ\sin1^\circ=\sin2k^\circ-\sin(2k-2)^\circ$, so the sum from $k=1$ to $15$ telescopes: $2S\sin1^\circ=\sin30^\circ=\frac12$. So $S\sin1^\circ=\frac14$, choice $\boxed{\text{(D)}}$.`
    },
    "p-aime15": {
      kind: "practice",
      slug: "2015-aime-i-13",
      answer: "91",
      hints: [String.raw`The angles here are the odd ones. For which sets of whole-degree angles do you already know the product of the sines?`],
      solution: String.raw`__All, then even.__ With $n=180$, $\prod_{k=1}^{179}\sin k^\circ=\dfrac{180}{2^{179}}$. The even angles $2j^\circ=\frac{\pi j}{90}$ for $j=1,\ldots,89$ give, with $n=90$, $\dfrac{90}{2^{89}}$. Dividing, the odd angles give
$$\prod_{k=1}^{90}\sin(2k-1)^\circ=\frac{180/2^{179}}{90/2^{89}}=\frac1{2^{89}}.$$
__Fold.__ $\sin(180^\circ-a)=\sin a$ pairs $(2k-1)^\circ$ with $(181-2k)^\circ$, so the product over $k=1,\ldots,90$ is the square of the product over $k=1,\ldots,45$. Hence $\prod_{k=1}^{45}\csc^2(2k-1)^\circ=2^{89}$, and $m+n=2+89=\boxed{91}$.`
    },
    "p-pumac21": {
      kind: "practice",
      slug: "2021-pumac-division-a-algebra-5",
      answer: "3031",
      hints: [String.raw`What does the absolute value do to two angles that differ by $\pi$? Which residues modulo $2021$ does $2j$ reach?`],
      solution: String.raw`__Fold the angles.__ $\left\lvert\sin\frac{2\pi j}{2021}\right\rvert=\left\lvert\sin\frac{\pi m}{2021}\right\rvert$ where $m\equiv2j\pmod{2021}$, because changing the angle by a multiple of $\pi$ only changes the sign. As $j$ runs from $1$ to $2021$, $m$ runs over $0,1,\ldots,2020$ once each, and for these $m$ the sine is not negative. So
$$S=\sum_{m=0}^{2020}\sin\frac{\pi m}{2021}.$$
__Sum the progression.__ By the sum of equally spaced sines (Section A2.17.7) with $n=2021$ terms and step $d=\frac\pi{2021}$, the sum is $\dfrac{\sin\frac{nd}2}{\sin\frac d2}\sin\dfrac{(n-1)d}2=\dfrac{\cos\frac\pi{4042}}{\sin\frac\pi{4042}}=\cot\dfrac\pi{4042}$.

__The form asked.__ $\cot\frac\pi{4042}=\tan\left(\frac\pi2-\frac\pi{4042}\right)=\tan\frac{1010\pi}{2021}$, with $2\cdot1010<2021$ and $\gcd(1010,2021)=1$. So $c+d=\boxed{3031}$.`
    },
    "p-pumac21b": {
      kind: "practice",
      slug: "2021-pumac-division-a-algebra-7",
      answer: "31",
      hints: [String.raw`What do the two logarithms become in base $2$, and how much of $j$ is left?`],
      solution: String.raw`__Base $2$.__ Each term is $k\log_2j\cdot\dfrac{\log_2\sin\frac{\pi k}{2020}}{2\log_2j}=\dfrac k2\log_2\sin\dfrac{\pi k}{2020}$, the same for each of the $2019$ values of $j$. So the double sum is $\dfrac{2019}2\displaystyle\sum_{k=1}^{2019}k\log_2\sin\frac{\pi k}{2020}$.

__Pair.__ $\sin\frac{\pi k}{2020}=\sin\frac{\pi(2020-k)}{2020}$, so pairing $k$ with $2020-k$ replaces the weight $k$ by the average $1010$:
$$\begin{aligned}\sum_{k=1}^{2019}k\log_2\sin\frac{\pi k}{2020}&=1010\log_2\prod_{k=1}^{2019}\sin\frac{\pi k}{2020}\\&=1010\log_2\frac{2020}{2^{2019}}.\end{aligned}$$
__Estimate.__ So the absolute value inside is $\dfrac{2019\cdot1010}2\left(2019-\log_22020\right)$. Since $2^{10}<2020<2^{11}$, the bracket is between $2008$ and $2009$, and the whole is about $2019\cdot505\cdot2008\approx2.05\cdot10^9$. As $2^{30}\approx1.07\cdot10^9$ and $2^{31}\approx2.15\cdot10^9$, $S$ is between $30$ and $31$, and $\lceil S\rceil=\boxed{31}$.`
    },
    "p-lehigh20b": {
      kind: "practice",
      slug: "2020-lehigh-math-contest-39",
      answer: "pi/2",
      hints: [String.raw`What is the ratio of the radii of the circles inside and outside a regular $m$-gon?`],
      solution: String.raw`__One step.__ The apothem of a regular $m$-gon is its circumradius times $\cos\frac\pi m$ ({{ref:fig:lehigh20b}}). $P_n$ is a $2^{n+1}$-gon around $C_n$, so $r_{n+1}=\dfrac{r_n}{\cos(\pi/2^{n+1})}$, and $r_n=\prod_{k=2}^{n}\sec\frac\pi{2^k}$.

__The limit.__ The product of $\cos\frac\pi{2^k}$ for $k\ge2$ is the halving product of Section A3.8.4 with $a=\frac\pi4$: it equals $\dfrac{\sin\frac\pi2}{\frac\pi2}=\dfrac2\pi$. So $r_n\to\boxed{\dfrac\pi2}$.

{{fig:lehigh20b}}`
    },
    "p-aime98": {
      kind: "practice",
      slug: "1998-aime-5",
      answer: "40",
      solution: String.raw`__The signs.__ With $T_k=\frac{k(k-1)}2$, $\cos(T_k\pi)=(-1)^{T_k}$, and $T_k$ is even when $k\equiv0,1\pmod4$ and odd when $k\equiv2,3\pmod4$. So $A_k=\pm T_k$ with the signs $-,+,+,-,-,+,+,\ldots$ starting at $k=19$.

__Pair neighbors.__ Since $T_{k+1}-T_k=k$, the pairs $(19,20),(21,22),\ldots,(97,98)$ give $+19,-21,+23,-25,\ldots,-97$. These $40$ terms form $20$ pairs, each $-2$, so the sum is $-40$ and its absolute value is $\boxed{40}$.`
    },
    "e-amc06": {
      kind: "example",
      slug: "2006-amc-12b-24",
      solution: String.raw`__A quadratic in $\sin x$.__ Fix $y$ and let $a=\sin x$, $b=\sin y$. The condition $a^2-ab+b^2-\frac34\le0$ holds between the roots of the quadratic in $a$:
$$\begin{aligned}a&=\frac{b\pm\sqrt{3-3b^2}}2=\frac{\sin y\pm\sqrt3\cos y}2\\&=\sin\left(y\pm\frac\pi3\right).\end{aligned}$$
So the condition is $\sin\left(y-\frac\pi3\right)\le\sin x\le\sin\left(y+\frac\pi3\right)$.

__On the actual square.__ For $x,y\in\left[0,\frac\pi2\right]$ the sine is increasing on $\left[-\frac\pi2,\frac\pi2\right]$, so the left inequality is $x\ge y-\frac\pi3$. For the right one, if $y+\frac\pi3\le\frac\pi2$ it is $x\le y+\frac\pi3$; if $y+\frac\pi3>\frac\pi2$, then $\sin\left(y+\frac\pi3\right)=\sin\left(\frac{2\pi}3-y\right)$ with $\frac{2\pi}3-y$ in $\left[\frac\pi6,\frac\pi2\right]$, and it is $x\le\frac{2\pi}3-y$. Together: $\lvert x-y\rvert\le\frac\pi3$ and $x+y\le\frac{2\pi}3$.

__Area.__ Remove from the square of area $\frac{\pi^2}4$ two corner triangles with legs $\frac\pi6$ and one with legs $\frac\pi3$ ({{ref:fig:amc06}}):
$$\frac{\pi^2}4-2\cdot\frac12\left(\frac\pi6\right)^2-\frac12\left(\frac\pi3\right)^2=\frac{\pi^2}6,$$
choice $\boxed{\text{(C)}}$.

{{fig:amc06}}`
    },
    "e-pumac22": {
      kind: "example",
      slug: "2022-pumac-division-a-algebra-5",
      solution: String.raw`__Angles.__ Put $x=\sin^2a$, $y=\sin^2b$, $z=\sin^2c$ with $a,b,c\in\left[0,\frac\pi2\right]$. All the square roots are products of sines and cosines, and the left side is
$$\begin{aligned}&\sin a\sin b\sin c-\cos a\cos b\sin c\\&\quad-\cos a\sin b\cos c-\sin a\cos b\cos c\\&\quad=-\sin(a+b+c).\end{aligned}$$
So the condition is $\sin(a+b+c)=\frac12$ with $0\le a+b+c\le\frac{3\pi}2$: $a+b+c=\frac\pi6$ or $\frac{5\pi}6$.

__The support bound.__ $\sqrt{xy}=\sin a\sin b=\frac12\bigl(\cos(a-b)-\cos(a+b)\bigr)$. Since $c\ge0$, $a+b\le\frac{5\pi}6$, and on $\left[0,\frac{5\pi}6\right]$ the cosine is decreasing, so $-\cos(a+b)\le-\cos\frac{5\pi}6=\frac{\sqrt3}2$. With $\cos(a-b)\le1$,
$$\sin a\sin b\le\frac12\left(1+\frac{\sqrt3}2\right)=\frac{2+\sqrt3}4.$$
__Equality is allowed.__ It needs $a=b$, $a+b=\frac{5\pi}6$ and $c=0$: $a=b=\frac{5\pi}{12}$, which is at most $\frac\pi2$. So the largest value is $\frac{2+\sqrt3}4$, and $a^2+b^2+c^2=4+9+16=\boxed{29}$.`
    },
    "e-smt22g": {
      kind: "example",
      slug: "2022-smt-general-9",
      solution: String.raw`__One angle.__ Put $x=\cos t$, $y=\sin t$. Then
$$\begin{aligned}4xy-8xy^3&=4\sin t\cos t\left(1-2\sin^2t\right)\\&=2\sin2t\cos2t=\sin4t\le1.\end{aligned}$$
__Where equality holds.__ $\sin4t=1$ when $4t=\frac\pi2+2\pi k$, so $t=\frac\pi8+\frac{\pi k}2$ for $k=0,1,2,3$. The values of $x=\cos t$ are $\cos\frac\pi8$, $-\sin\frac\pi8$, $-\cos\frac\pi8$ and $\sin\frac\pi8$. By the half-angle formulas, $\cos\frac\pi8=\frac{\sqrt{2+\sqrt2}}2$ and $\sin\frac\pi8=\frac{\sqrt{2-\sqrt2}}2$, so the maximum $m=1$ is attained at $\boxed{x=\pm\tfrac{\sqrt{2+\sqrt2}}2,\ \pm\tfrac{\sqrt{2-\sqrt2}}2}$.`
    },
    "e-own-range": {
      kind: "example",
      title: "A range through the half-angle tangent",
      problem: String.raw`Find every value of $f(\theta)=\dfrac{1+\sin\theta}{2+\cos\theta}$ as $\theta$ runs over all real numbers.`,
      solution: String.raw`__Rational in $t$.__ For $\theta\ne\pi$ (modulo $2\pi$), with $t=\tan\frac\theta2$,
$$f=\frac{1+t^2+2t}{2+2t^2+1-t^2}=\frac{(1+t)^2}{t^2+3}.$$
__A value $m$ is taken__ exactly when $(1+t)^2=m(t^2+3)$ has a real root $t$, or when $m=f(\pi)=1$. The equation is $(1-m)t^2+2t+1-3m=0$. For $m\ne1$ it has a real root when the discriminant is not negative: $4-4(1-m)(1-3m)\ge0$, that is $m(4-3m)\ge0$, so $0\le m\le\frac43$. And $m=1$ is taken at $t=1$ as well as at $\theta=\pi$.

__The range__ is $\left[0,\frac43\right]$. The ends are reached: $m=0$ at $t=-1$ ($\theta=-\frac\pi2$), and $m=\frac43$ at $t=3$, where the quadratic has a double root.`
    },
    "c-punct": {
      kind: "checkpoint",
      q: String.raw`For the same $f$, what is the greatest lower bound of $f(\theta)$ for $0<\theta<\pi$?`,
      answer: "1/3",
      solution: String.raw`On $(0,\pi)$, $t$ runs over $(0,\infty)$. The value $m$ is taken there when the quadratic has a positive root. Near $t=0$, $f$ is close to $\frac13$, and $f(t)>\frac13$ for $t>0$ since $3(1+t)^2-(t^2+3)=2t^2+6t>0$. So the greatest lower bound is $\frac13$, approached as $\theta\to0$ but not reached.`
    },
    "p-aime08": {
      kind: "practice", slug: "2008-aime-i-14",
      answer: "432",
      solution: String.raw`Let $O$ be the center, so the radius is $9$, and let $\theta=\angle AOT$. Every position of $C$ gives one acute angle $\theta$, since $\cos\theta=\frac9{OC}$ ({{ref:fig:p-aime08}}).

{{fig:p-aime08}}

__Two legs for $BP$.__ The line $CT$ is perpendicular to $OT$. Measure along $OT$ and along $CT$. The foot of $A$ on line $OT$ is at distance $9\cos\theta$ from $O$ on the side of $T$, and the foot $D$ of $B$ is at the same distance on the other side. The distances of $A$ and $B$ from line $OT$ are both $9\sin\theta$, on opposite sides of it. As $P$ lies on the tangent at the same distance from line $OT$ as $A$, the segment $BP$ is the hypotenuse of a right triangle with legs
$$9+9\cos\theta\quad\text{and}\quad18\sin\theta.$$

__One variable.__ With $u=\cos\theta$,
$$\begin{aligned}BP^2&=81(1+u)^2+324\left(1-u^2\right)\\&=405+162u-243u^2\\&=432-243\left(u-\tfrac13\right)^2.\end{aligned}$$
The largest value would be $432$, at $u=\frac13$. The angle is acute, so $u$ takes every value between $0$ and $1$, and $\frac13$ is allowed: it is $OC=27$. So $m^2=432$.`
    },
    "p-amc02b": {
      kind: "practice",
      slug: "2002-amc-12b-24",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`Let the angles at $P$ between consecutive segments be $\alpha,\beta,\gamma,\delta$. The area of $ABCD$ is
$$\begin{aligned}\tfrac12\big(&24\cdot32\sin\alpha+32\cdot28\sin\beta\\&+28\cdot45\sin\gamma+45\cdot24\sin\delta\big).\end{aligned}$$
Each sine is at most $1$, so the area is at most
$$\begin{aligned}&\tfrac12(24\cdot32+32\cdot28+28\cdot45+45\cdot24)\\&\quad=\tfrac12(24+28)(32+45)=2002.\end{aligned}$$
The area is exactly $2002$, so equality holds in every term and all four angles are right angles. They add up to $360^\circ$, so this is possible.

Now the sides are hypotenuses: $\sqrt{24^2+32^2}=40$, $\sqrt{32^2+28^2}=4\sqrt{113}$, $\sqrt{28^2+45^2}=53$ and $\sqrt{45^2+24^2}=51$. The perimeter is $144+4\sqrt{113}=4\left(36+\sqrt{113}\right)$, choice (E).`
    },
    "p-own-arc": {
      kind: "practice",
      title: "A maximum outside the arc",
      answer: "3/2+2sqrt(3)",
      problem: String.raw`Find the largest value of $3\sin\theta+4\cos\theta$ for $0<\theta\le\frac\pi6$.`,
      solution: String.raw`Write $3\sin\theta+4\cos\theta=5\sin(\theta+\varphi)$ with $\cos\varphi=\frac35$, $\sin\varphi=\frac45$ (Section A2.17.6). Since $\tan\varphi=\frac43<\sqrt3$, $\varphi<\frac\pi3$, so $\theta+\varphi$ stays in $\left(0,\frac\pi2\right)$ on the arc, where the sine increases. The largest value is at $\theta=\frac\pi6$: $\frac32+2\sqrt3\approx4.96$. The overall maximum $5$, at $\theta=\frac\pi2-\varphi$, lies outside the arc.`
    },
    "r-aime84": {
      kind: "practice",
      slug: "1984-aime-13",
      answer: "15",
      solution: String.raw`$\cot^{-1}(n^2+n+1)=\arctan\dfrac1{n^2+n+1}=\arctan\dfrac1n-\arctan\dfrac1{n+1}$, by the tangent subtraction formula. With $n=1,2,3,4$ the angles telescope to $\arctan1-\arctan\frac15$, whose tangent is $\dfrac{1-\frac15}{1+\frac15}=\dfrac23$. So the cotangent is $\frac32$ and the answer is $\boxed{15}$.`
    },
    "r-ahsme79": {
      kind: "practice",
      slug: "1979-ahsme-20",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`$b+1=\frac43$, so $b=\frac13$. Then $\tan(\operatorname{Arctan}a+\operatorname{Arctan}b)=\dfrac{\frac12+\frac13}{1-\frac16}=1$, and both angles lie in $\left(0,\frac\pi4\right)$, so the sum is $\frac\pi4$, choice $\boxed{\text{(C)}}$.`
    },
    "r-duke12": {
      kind: "practice",
      slug: "2012-duke-math-meet-individual-5",
      answer: "sqrt(35)/25",
      solution: String.raw`The logarithms need $\sin x>0$ and $\cos x>0$, and they give $\sin x\cos x=\frac15$. Then $(\sin x+\cos x)^2=1+\frac25=\frac75$, so the expression is $\sin x\cos x(\sin x+\cos x)=\frac15\sqrt{\frac75}=\boxed{\dfrac{\sqrt{35}}{25}}$.`
    },
    "r-ahsme80": {
      kind: "practice",
      slug: "1980-ahsme-18",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`$\sin x=b^a$, so $\cos x=\sqrt{1-b^{2a}}$ (positive), and $\log_b\cos x=\frac12\log_b\left(1-b^{2a}\right)$, choice $\boxed{\text{(D)}}$.`
    },
    "r-umd17": {
      kind: "practice",
      slug: "2017-umd-hsmc-part-i-10",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`$\cos(180^\circ-k^\circ)=-\cos k^\circ$, so the denominator, read from its last term back, is the numerator with every sign changed. The numerator is not $0$ (every term is positive), so the ratio is $-1$, choice $\boxed{\text{(A)}}$.`
    },
    "r-bmt22": {
      kind: "practice",
      slug: "2022-bmt-geometry-8",
      answer: "pi^3/4",
      solution: String.raw`Circumscribing a regular $2^n$-gon about a circle of radius $r$ and then a circle about the polygon multiplies the radius by $\sec\frac\pi{2^n}$. So the radius of $\omega_n$ is $\prod_{k=2}^n\sec\frac\pi{2^k}$, which tends to $\frac\pi2$ (as in the Lehigh problem of Section A3.8.4). The area tends to $\pi\left(\frac\pi2\right)^2=\boxed{\dfrac{\pi^3}4}$. {{ref:fig:bmt22}} shows the first three circles.

{{fig:bmt22}}`
    },
    "h-aime22": {
      kind: "practice",
      slug: "2022-aime-i-15",
      answer: "33",
      hints: [String.raw`How large can each variable be? Which substitution makes $x$ and $2-x$ perfect squares together?`, String.raw`Each equation now fixes the sine of a sum of two angles. Which values of the three sums are compatible?`],
      solution: String.raw`__Angles.__ Since $2x-xy=x(2-y)\ge0$ and $x>0$, $y\le2$; likewise each variable is in $(0,2]$. Put $x=2\sin^2A$, $y=2\sin^2B$, $z=2\sin^2C$ with $A,B,C\in\left(0,\frac\pi2\right]$. Then $2x-xy=4\sin^2A\cos^2B$ and $2y-xy=4\sin^2B\cos^2A$, so the first equation is $2\sin(A+B)=1$. The system becomes
$$\begin{gathered}\sin(A+B)=\tfrac12,\qquad\sin(B+C)=\tfrac{\sqrt2}2,\\\sin(C+A)=\tfrac{\sqrt3}2.\end{gathered}$$
__Branches.__ The sums lie in $(0,\pi]$, so $A+B\in\left\{\frac\pi6,\frac{5\pi}6\right\}$, $B+C\in\left\{\frac\pi4,\frac{3\pi}4\right\}$, $C+A\in\left\{\frac\pi3,\frac{2\pi}3\right\}$. Each of the eight choices determines $A$, $B$, $C$; six of them make an angle negative or larger than $\frac\pi2$. The two that remain are
$$(A,B,C)=\left(\tfrac\pi8,\tfrac\pi{24},\tfrac{5\pi}{24}\right)\quad\text{and}\quad\left(\tfrac{3\pi}8,\tfrac{11\pi}{24},\tfrac{7\pi}{24}\right).$$
__The value.__ $1-x=\cos2A$, so the quantity is $(\cos2A\cos2B\cos2C)^2$. The two branches give the doubled angles $\frac\pi4,\frac\pi{12},\frac{5\pi}{12}$ and $\frac{3\pi}4,\frac{11\pi}{12},\frac{7\pi}{12}$, whose cosines are negatives of each other, so both give the same square:
$$\left(\frac{\sqrt2}2\cos15^\circ\sin15^\circ\right)^2=\left(\frac{\sqrt2}2\cdot\frac14\right)^2=\frac1{32}.$$
So $m+n=\boxed{33}$.`
    },
    "h-smt12": {
      kind: "practice",
      slug: "2012-smt-algebra-7",
      answer: "2047",
      hints: [String.raw`Which integers can be zeros of $\sin(ax)$? Of $\cos(ax)$?`, String.raw`Suppose $b$ has an odd divisor greater than $1$. Which smaller integer is divisible by the same power of $2$, and what vanishes there?`],
      solution: String.raw`__Zero sets.__ No factor is $\sin0x$, since then $f$ would vanish at $b$ too. The zeros of $\sin(ax)$ are the multiples of $c=\frac\pi{\lvert a\rvert}$, and the zeros of $\cos(ax)$ are the odd multiples of $c=\frac\pi{2\lvert a\rvert}$. If $c=\frac pq$ in lowest terms, the integers among the multiples of $c$ are the multiples of $p$, and the integers among the odd multiples are the odd multiples of $p$ when $q$ is odd and none when $q$ is even. If $c$ is irrational, no positive integer is a multiple of $c$. So the integer zeros of each factor form one of the families "multiples of $g$" or "odd multiples of $g$".

__$b$ is a power of $2$.__ Write $b=2^eo$ with $o$ odd, and suppose $o>1$. The integer $2^e$ is a zero, so some family contains it. If it is the multiples of $g$, then $g$ divides $2^e$, hence $b$. If it is the odd multiples of $g$, then $2^e=g\cdot(\text{odd})$ forces $g=2^e$, and $b=g\cdot o$ is an odd multiple of $g$. Either way $b$ is a zero, a contradiction.

__Every power of $2$ works.__ For $b=2^e\le2012$, take $f(x)=\prod_{n\ne b}\cos\dfrac{\pi x}{2n}$ over $1\le n\le2012$. The factor for $n$ vanishes exactly at the odd multiples of $n$, which include $n$; the power of $2$ dividing an odd multiple of $n$ is the same as for $n$, so $b=2^e$ would have to be $n$ itself.

__Sum.__ $b\in\{1,2,4,\ldots,1024\}$, and the sum is $2^{11}-1=\boxed{2047}$.`
    },
    "h-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-algebra-6",
      answer: "88",
      hints: [String.raw`What does the condition say $b$ is, and which trigonometric formula does that resemble?`, String.raw`What is $\frac1{a^2+1}$ when $a$ is the tangent of an angle?`],
      solution: String.raw`__Angles.__ Multiplying by $abc$, the condition is $1+ab+bc=ac$, so $b(a+c)=ac-1$ (and $a+c\ne0$, since $a=-c$ would give $ac=-a^2<0<1$). With $a=\tan\alpha$, $c=\tan\gamma$,
$$\begin{aligned}b&=\frac{\tan\alpha\tan\gamma-1}{\tan\alpha+\tan\gamma}=-\cot(\alpha+\gamma)\\&=\tan\beta,\qquad\beta=\alpha+\gamma-\tfrac\pi2.\end{aligned}$$
__The expression.__ It is $4\cos^2\alpha+4\cos^2\beta+7\cos^2\gamma=\frac{15}2+2\cos2\alpha+2\cos2\beta+\frac72\cos2\gamma$, and $\cos2\beta=-\cos(2\alpha+2\gamma)$. By sum-to-product,
$$\begin{aligned}&2\cos2\alpha-2\cos(2\alpha+2\gamma)\\&\quad=4\sin(2\alpha+\gamma)\sin\gamma\le4\lvert\sin\gamma\rvert.\end{aligned}$$
__One variable.__ With $s=\lvert\sin\gamma\rvert$ and $\cos2\gamma=1-2s^2$, the expression is at most $\frac{15}2+4s+\frac72-7s^2$, which is largest at $s=\frac27$: $\frac{15}2+\frac87+\frac72-\frac47=\frac{81}7$.

__Equality.__ Take $\sin\gamma=\frac27$ and $2\alpha+\gamma=\frac\pi2$; then $a$, $b$, $c$ are finite and nonzero. So $M=\frac{81}7$ and the answer is $\boxed{88}$.`
    },
    "h-hmmt25": {
      kind: "practice",
      slug: "2025-hmmt-february-algebra-and-number-theory-7",
      answer: "9/sqrt(23)",
      hints: [String.raw`Which identity about the three angles of a triangle has the same form as $ab+bc+ca=1$?`],
      solution: String.raw`__A triangle.__ Let $A,B,C\in\left(0,\frac\pi2\right)$ with $a=\cot A$, $b=\cot B$, $c=\cot C$. Then $\cot(A+B)=\dfrac{ab-1}{a+b}=-c$, using $ab+c(a+b)=1$, so $A+B=\pi-C$: the angles of a triangle.

__Its shape.__ $a^2+1=\csc^2A$, so the first condition says $2\csc^2A=3\csc^2B=4\csc^2C$, that is, $\sin A:\sin B:\sin C=\sqrt2:\sqrt3:2$. By the law of sines the triangle has sides proportional to $\sqrt2$, $\sqrt3$, $2$.

__Cotangents from sides.__ The law of cosines and the area $K=\frac12qr\sin A$ give $\cot A=\dfrac{q^2+r^2-p^2}{4K}$ for sides $p$ (opposite $A$), $q$, $r$. Adding the three, $a+b+c=\dfrac{p^2+q^2+r^2}{4K}$, which does not depend on the scale. With sides $\sqrt2,\sqrt3,2$: $p^2+q^2+r^2=9$, and $16K^2=2(6+12+8)-(4+9+16)=23$, so $4K=\sqrt{23}$ and
$$a+b+c=\boxed{\frac9{\sqrt{23}}}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-aime84", "r-ahsme79", "r-duke12", "r-ahsme80", "r-umd17", "r-bmt22"] },
  challenge: { title: "Challenge Problems", items: ["h-pumac18", "h-smt12", "h-hmmt25", "h-aime22"] },
  marks: { hard: ["p-aime08", "p-bmt13", "p-aime19ii", "p-aime15", "h-smt12"], veryHard: ["h-aime22"] }
};
