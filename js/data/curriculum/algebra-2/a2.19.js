// New curriculum, Algebra II, Chapter A2.19: Inverse Trigonometric Functions and Trigonometric Equations (algebra-2/A2.19).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.19.md (batch plan:
// curriculum/batches/B12-trigonometry-ii-complex-matrices.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_19.py; the figures by figures/a2_19.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.19"] = {
  title: "Inverse Trigonometric Functions and Trigonometric Equations",
  opening: {
    body: String.raw`Ask a calculator for the angle whose sine is $\frac12$ and it answers $30^\circ$. But $150^\circ$ has sine $\frac12$ as well, and so do $390^\circ$, $-210^\circ$ and infinitely many other angles (A2.18.1). A function must give one answer, so the calculator's key makes a choice: it always answers with an angle from $-90^\circ$ to $90^\circ$, and on that interval exactly one angle has a given sine.

{{item:open-first}}

So two questions that sound alike are different. "What is the angle whose sine is $s$?" asks for the one angle the key chooses. "Which angles have sine $s$?" asks for all of them. Section A2.19.1 defines the chosen angles, $\arcsin$, $\arccos$ and $\arctan$, and draws their graphs. Section A2.19.2 evaluates compositions such as $\cos(\arcsin x)$ and adds arctangents. Section A2.19.3 writes every solution of $\sin x=s$, $\cos x=c$ and $\tan x=t$, and Section A2.19.4 reduces harder equations to these. Section A2.19.5 recovers angles from slopes, vectors, triangles and periodic models.

### What you need

- The graphs of sine, cosine and tangent, where each rises and falls, and counting solutions on an interval (A2.18).
- The reduction, addition, double-angle, half-angle and product formulas (A2.16–A2.17).
- Inverse functions and their graphs (A2.8).
- The law of sines and its ambiguous case (G2.7) and the dot product (G2.13), in Section A2.19.5.`
  },
  sections: {
    "A2.19.1": {
      body: String.raw`On $\left[-\frac\pi2,\frac\pi2\right]$ the sine increases from $-1$ to $1$ (A2.18.1), so it takes each value at most once. It takes every value in $[-1,1]$: the point $\left(\sqrt{1-s^2},s\right)$ lies on the right half of the unit circle, at an angle in $\left[-\frac\pi2,\frac\pi2\right]$ whose sine is $s$. In the same way the cosine decreases on $[0,\pi]$ and the point $\left(c,\sqrt{1-c^2}\right)$ of the upper half circle has an angle in $[0,\pi]$; the tangent increases on $\left(-\frac\pi2,\frac\pi2\right)$ and takes every real value there (A2.18.1). Restricted to these intervals the three functions are one-to-one, so they have inverses (A2.8).

:::definition def-inv | The inverse trigonometric functions | ; arcsin, arccos, arctan
- For $-1\le s\le1$, $\arcsin s$ is the angle in $\left[-\frac\pi2,\frac\pi2\right]$ whose sine is $s$.
- For $-1\le c\le1$, $\arccos c$ is the angle in $[0,\pi]$ whose cosine is $c$.
- For every real $t$, $\arctan t$ is the angle in $\left(-\frac\pi2,\frac\pi2\right)$ whose tangent is $t$.

These intervals are the __principal ranges__, and the values are __principal values__. Many problems write $\sin^{-1}$, $\cos^{-1}$ and $\tan^{-1}$ for them; $\sin^{-1}x$ is not $\frac1{\sin x}$.
:::

For example, $\arcsin\frac12=\frac\pi6$, $\arccos\left(-\frac12\right)=\frac{2\pi}3$ and $\arctan(-1)=-\frac\pi4$: each is the one angle in its range with the given value. Two more appear in problems. For $|y|\ge1$, $\sec^{-1}y=\arccos\frac1y$, the angle in $[0,\pi]$ whose secant is $y$; for $y>0$, $\cot^{-1}y=\arctan\frac1y$, the angle in $\left(0,\frac\pi2\right)$ whose cotangent is $y$.

:::theorem thm-inv | Principal values | ; principal value
- $\sin(\arcsin s)=s$, $\cos(\arccos c)=c$ and $\tan(\arctan t)=t$ wherever they are defined.
- $\arcsin(\sin x)=x$ exactly when $-\frac\pi2\le x\le\frac\pi2$; $\arccos(\cos x)=x$ exactly when $0\le x\le\pi$; $\arctan(\tan x)=x$ exactly when $-\frac\pi2<x<\frac\pi2$.
- $\arcsin$ and $\arctan$ are increasing and odd, and $\arccos$ is decreasing. The graph of each is the graph of the restricted function reflected in the line $y=x$. The graph of $\arctan$ has the horizontal asymptotes $y=\pm\frac\pi2$.
:::

__Proof.__ The first two statements say that the restricted function and its inverse undo each other (A2.8); and $\arcsin(\sin x)$ lies in $\left[-\frac\pi2,\frac\pi2\right]$, so it cannot equal an $x$ outside that interval, and likewise for the others. An increasing function has an increasing inverse and a decreasing function a decreasing one, and the reflection is the one in $y=x$ (A2.8). Since $-\theta$ lies in the principal range of sine with $\theta$ and $\sin(-\theta)=-\sin\theta$, $\arcsin(-s)=-\arcsin s$; the same holds for $\arctan$. Finally $\arctan t<\frac\pi2$ always, and $\arctan t>\frac\pi2-\varepsilon$ as soon as $t>\tan\left(\frac\pi2-\varepsilon\right)$, however small $\varepsilon>0$ is: the asymptote. $\square$

{{ref:fig:arcs}} shows $\arcsin$ and $\arccos$, and {{ref:fig:atan}} shows $\arctan$.

{{fig:arcs}}

{{fig:atan}}

{{item:c-arc}}

Outside the principal range, $\arcsin(\sin x)$ is the angle in $\left[-\frac\pi2,\frac\pi2\right]$ with the same sine as $x$. The angles with the same sine as $x$ are $x-2k\pi$ and $\pi-x+2k\pi$ (A2.16.3), and for each $x$ one of them lies in the range. Write $x=2k\pi+t$ with $-\frac\pi2\le t<\frac{3\pi}2$; then
$$\arcsin(\sin x)=\begin{cases}t&\text{if }t\le\frac\pi2,\\ \pi-t&\text{if }t\ge\frac\pi2.\end{cases}$$
In the same way, $\arccos(\cos x)=|x-2k\pi|$ for $(2k-1)\pi\le x\le(2k+1)\pi$. Both graphs are zigzags of slope $\pm1$ ({{ref:fig:saw}}).

{{fig:saw}}

{{item:ex-col15}}

{{item:ex-col15b}}

### Practice

{{item:p-col06}}

{{item:p-col09}}

{{item:p-sin10}}

{{item:p-aime13}}`
    },
    "A2.19.2": {
      body: String.raw`To evaluate $\cos(\arcsin x)$, name the angle: $\theta=\arcsin x$ has $\sin\theta=x$ and lies in $\left[-\frac\pi2,\frac\pi2\right]$, where the cosine is not negative. So $\cos\theta$ is the root of $\cos^2\theta=1-x^2$ that is not negative, $\sqrt{1-x^2}$. For $0<x<1$ a right triangle with hypotenuse $1$ and a leg $x$ opposite $\theta$ shows the same, with the other leg $\sqrt{1-x^2}$. The triangle suggests the formula, and the principal range settles the sign, for negative $x$ as well.

:::theorem thm-comp | Compositions | ; compositions of inverse trigonometric functions
- $\cos(\arcsin x)=\sin(\arccos x)=\sqrt{1-x^2}$ for $-1\le x\le1$, and $\tan(\arcsin x)=\dfrac x{\sqrt{1-x^2}}$ for $-1<x<1$.
- $\cos(\arctan x)=\dfrac1{\sqrt{1+x^2}}$ and $\sin(\arctan x)=\dfrac x{\sqrt{1+x^2}}$ for every real $x$.
:::

__Proof.__ The first is above; for $\sin(\arccos x)$ the angle lies in $[0,\pi]$, where the sine is not negative. Dividing gives $\tan(\arcsin x)$. For $\theta=\arctan x$, $\cos\theta>0$ on $\left(-\frac\pi2,\frac\pi2\right)$ and $\frac1{\cos^2\theta}=1+\tan^2\theta=1+x^2$ (A2.15), so $\cos\theta=\frac1{\sqrt{1+x^2}}$ and $\sin\theta=\tan\theta\cos\theta=\frac x{\sqrt{1+x^2}}$. $\square$

{{item:c-comp}}

The principal ranges also tie the three functions to each other.

:::theorem thm-sym | Symmetries | ; arcsin x + arccos x
For $-1\le x\le1$,
$$\begin{gathered}\arcsin(-x)=-\arcsin x,\\ \arccos(-x)=\pi-\arccos x,\\ \arcsin x+\arccos x=\frac\pi2.\end{gathered}$$
For every real $x$, $\arctan(-x)=-\arctan x$; and for $x>0$, $\arctan x+\arctan\frac1x=\frac\pi2$.
:::

__Proof.__ Each statement checks that an angle lies in the right range and has the right value. The angle $-\arcsin x$ lies in $\left[-\frac\pi2,\frac\pi2\right]$ and has sine $-x$. The angle $\pi-\arccos x$ lies in $[0,\pi]$ and has cosine $-\cos(\arccos x)=-x$. The angle $\frac\pi2-\arccos x$ lies in $\left[-\frac\pi2,\frac\pi2\right]$ and has sine $\cos(\arccos x)=x$ (A2.16.3), so it is $\arcsin x$. For $x>0$, $\frac\pi2-\arctan x$ lies in $\left(0,\frac\pi2\right)$ and has tangent $\cot(\arctan x)=\frac1x$. $\square$

For $x<0$ the last sum is $-\frac\pi2$, by oddness. Adding two arctangents needs the same care: the addition formula (A2.16) gives the tangent of the sum, and the principal ranges decide which angle has that tangent.

:::theorem thm-atan | Adding arctangents | ; arctangent addition
Let $a$ and $b$ be real with $ab\ne1$. Then
$$\arctan a+\arctan b=\arctan\frac{a+b}{1-ab}+k\pi,$$
where $k=0$ if $ab<1$, $k=1$ if $ab>1$ and $a>0$, and $k=-1$ if $ab>1$ and $a<0$.
:::

__Proof.__ Let $\alpha=\arctan a$ and $\beta=\arctan b$, both in $\left(-\frac\pi2,\frac\pi2\right)$. Then $\tan(\alpha+\beta)=\frac{a+b}{1-ab}$ (A2.16.6), so $\alpha+\beta$ differs from $\arctan\frac{a+b}{1-ab}$ by a multiple of $\pi$. Since $\alpha+\beta$ lies in $(-\pi,\pi)$, the multiple is $0$ if $\alpha+\beta$ lies in $\left(-\frac\pi2,\frac\pi2\right)$, $\pi$ if it lies in $\left(\frac\pi2,\pi\right)$ and $-\pi$ if it lies in $\left(-\pi,-\frac\pi2\right)$. Now
$$\begin{aligned}\cos(\alpha+\beta)&=\cos\alpha\cos\beta\,(1-\tan\alpha\tan\beta)\\ &=\cos\alpha\cos\beta\,(1-ab),\end{aligned}$$
and $\cos\alpha\cos\beta>0$. If $ab<1$ this cosine is positive, and $k=0$. If $ab>1$ it is negative, and $a$ and $b$ have the same sign: both angles are positive when $a>0$, so $\alpha+\beta$ lies in $\left(\frac\pi2,\pi\right)$, and both are negative when $a<0$. $\square$

Replacing $b$ by $-b$ gives differences: $\arctan a-\arctan b=\arctan\frac{a-b}{1+ab}$ whenever $ab>-1$. With $a=n+1$ and $b=n$, where $n\ge0$,
$$\arctan\frac1{1+n(n+1)}=\arctan(n+1)-\arctan n,$$
and sums of such arctangents collapse.

{{item:ex-col07}}

{{item:ex-utah15}}

{{item:ex-aime08}}

### Practice

{{item:p-col05}}

{{item:p-col11}}

{{item:p-utah19}}

{{item:p-hmmt04}}

{{item:p-chmmc20}}

{{item:pp-machin}}`
    },
    "A2.19.3": {
      body: String.raw`Chapter A2.18 counted the solutions of $\sin x=\frac13$; now we name them. For $-1<s<1$ the horizontal line $y=s$ meets the unit circle in two points, at the angles $a=\arcsin s$ and $\pi-a$ ({{ref:fig:circle}}). Every angle with sine $s$ ends at one of them.

{{fig:circle}}

:::theorem thm-solve | Complete solutions | ; general solution of a trigonometric equation
Let $k$ run over the integers.
- For $-1\le s\le1$: $\sin x=s$ exactly when $x=\arcsin s+2k\pi$ or $x=\pi-\arcsin s+2k\pi$.
- For $-1\le c\le1$: $\cos x=c$ exactly when $x=\pm\arccos c+2k\pi$.
- For every real $t$: $\tan x=t$ exactly when $x=\arctan t+k\pi$.
:::

__Proof.__ The listed angles have the right values, by the reduction formulas (A2.16.3). Conversely, suppose $\sin x=s$ and let $a=\arcsin s$. The point at angle $x$ lies on the unit circle at height $s$, so it is the point at angle $a$ or the point at angle $\pi-a$, the only points of the circle at that height; and angles that end at the same point differ by a multiple of $2\pi$ (A2.16.1). For the cosine, the vertical line through $(c,0)$ meets the circle at the angles $\pm\arccos c$. For the tangent, the angles with tangent $t$ end where the line $y=tx$ meets the circle, at the angles $\arctan t$ and $\arctan t+\pi$. $\square$

When $s=\pm1$ the two families for the sine are one family, since $\arcsin1=\frac\pi2=\pi-\frac\pi2$; when $c=\pm1$ the same happens for the cosine. To count solutions on an interval, list the members of each family that lie in it, and count only once a number that belongs to two families.

{{item:c-sum}}

Equations of the form $\sin u=\sin v$ come up constantly, often after a reduction formula has turned $\cos v$ into $\sin\left(\frac\pi2-v\right)$.

:::theorem thm-same | Equal values | ; sin u = sin v
Let $u$ and $v$ be real, and let $k$ run over the integers.
- $\sin u=\sin v$ exactly when $u=v+2k\pi$ or $u=\pi-v+2k\pi$.
- $\cos u=\cos v$ exactly when $u=v+2k\pi$ or $u=-v+2k\pi$.
- If $\tan u$ and $\tan v$ are defined, $\tan u=\tan v$ exactly when $u=v+k\pi$.
:::

__Proof.__ By the sum-to-product formulas (A2.17.5),
$$\begin{gathered}\sin u-\sin v=2\cos\frac{u+v}2\sin\frac{u-v}2,\\ \cos u-\cos v=-2\sin\frac{u+v}2\sin\frac{u-v}2.\end{gathered}$$
The first is zero exactly when $\frac{u-v}2=k\pi$ or $\frac{u+v}2=\frac\pi2+k\pi$, and the second exactly when $\frac{u-v}2=k\pi$ or $\frac{u+v}2=k\pi$. For the tangent, $\tan u-\tan v=\frac{\sin(u-v)}{\cos u\cos v}$ (A2.16.4), which is zero exactly when $u-v=k\pi$. $\square$

{{item:ex-coincide}}

{{item:ex-umd19}}

{{item:ex-amc21f}}

{{item:ex-ahsme89}}

### Practice

{{item:p-utah18}}

{{item:p-lehigh14}}

{{item:p-umd08}}

{{item:p-umd24}}`
    },
    "A2.19.4": {
      body: String.raw`Most equations reduce to the forms of Section A2.19.3 in a few moves, and each move has its own way to go wrong.

- __Substitute.__ If the equation involves one function of one angle, put $u=\sin x$ (or $\cos x$, or $\tan x$) and solve for $u$. Keep only values the function takes: $|u|\le1$ for the sine and the cosine. The sum $u=\sin x+\cos x$ satisfies $|u|\le\sqrt2$ (A2.17.6) and $\sin x\cos x=\frac{u^2-1}2$.
- __Factor; do not divide.__ Dividing both sides by $\sin x$ loses every solution with $\sin x=0$. Move everything to one side, factor, and set each factor equal to zero.
- __Whole arguments first.__ For $\sin3x=\frac12$, solve for $3x$, getting $3x=\frac\pi6+2k\pi$ or $3x=\frac{5\pi}6+2k\pi$, and divide by $3$ last. On $[0,2\pi]$ there are three times as many solutions as for $\sin x=\frac12$.
- __Products and sums.__ Section A2.17.5 turns a sum of sines or cosines into a product, which can be factored.
- __Check the domain.__ A tangent, a cotangent, a secant or a denominator excludes some angles, and squaring both sides can add solutions. Check every candidate in the original equation.

{{item:c-div}}

{{item:ex-umd97}}

{{item:ex-umd11}}

{{item:ex-col21}}

{{item:ex-smt11}}

### Practice

{{item:p-lehigh19}}

{{item:p-col18}}

{{item:p-amc26}}

{{item:p-umd08b}}

{{item:p-cmimc20}}`
    },
    "A2.19.5": {
      body: String.raw`An angle is often known through a ratio: a slope, the components of a vector, a cosine from the dot product or the law of cosines, a sine from the law of sines. The inverse functions name it, but each names an angle in its own principal range, and the angle wanted may lie elsewhere.

__Slopes.__ A line with slope $m$ makes the angle $\arctan m$, in $\left(-\frac\pi2,\frac\pi2\right)$, with the positive $x$-axis. For $m\ge0$ this is the inclination of A2.16.6; for $m<0$ the inclination is $\arctan m+\pi$, the same line named by its other direction.

:::theorem thm-lines | The angle between two lines | ; angle between two lines
Two lines with slopes $m_1\ne m_2$ and $m_1m_2\ne-1$ meet at an acute angle $\theta$ with
$$\tan\theta=\left|\frac{m_2-m_1}{1+m_1m_2}\right|.$$
If $m_1m_2=-1$, they are perpendicular.
:::

__Proof.__ Let $\alpha=\arctan m_1$ and $\beta=\arctan m_2$ be the angles that the lines make with the positive $x$-axis ({{ref:fig:lines}}). The angles between the lines are $|\beta-\alpha|$ and $\pi-|\beta-\alpha|$, whose tangents are $\pm\tan(\beta-\alpha)=\pm\frac{m_2-m_1}{1+m_1m_2}$ (A2.16.6); the acute one has the positive tangent. If $m_1m_2=-1$, then $\cos(\beta-\alpha)=\cos\alpha\cos\beta\,(1+m_1m_2)=0$, as in the proof of {{ref:thm-atan}}. $\square$

{{fig:lines}}

{{item:c-lines}}

__Vectors.__ The direction of a nonzero vector $(x,y)$ is the angle $\theta$ with $\cos\theta=\frac x{\sqrt{x^2+y^2}}$ and $\sin\theta=\frac y{\sqrt{x^2+y^2}}$. The ratio $\frac yx$ fixes $\tan\theta$ only up to a multiple of $\pi$, because $(x,y)$ and $(-x,-y)$ have the same ratio and opposite directions: the direction is $\arctan\frac yx$ when $x>0$ and $\arctan\frac yx+\pi$ when $x<0$. The angle between nonzero vectors $\mathbf u$ and $\mathbf v$ is $\arccos\frac{\mathbf u\cdot\mathbf v}{|\mathbf u||\mathbf v|}$ (G2.13), which lies in $[0,\pi]$, as an angle between two vectors should.

__Triangles.__ The law of cosines gives an angle of a triangle as an arccosine, always correctly, since the angles of a triangle lie in $(0,\pi)$. The law of sines gives only $\sin C$, and both $\arcsin(\sin C)$ and $\pi-\arcsin(\sin C)$ are candidates: the ambiguous case (G2.7.6). Each candidate is checked against the other angles.

{{item:c-sinC}}

__Models.__ In a periodic model, {{ref:thm-solve}} lists every time at which a level is reached, special angle or not.

{{item:ex-vector}}

{{item:ex-wheel30}}

{{item:ex-amc23}}

### Practice

{{item:p-hmmt01}}

{{item:p-slopes}}

{{item:p-ssa}}

{{item:p-tide2}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The inverse functions name the one angle that a calculator, a slope or a dot product produces; the complete solutions name all the others, two families for the sine and the cosine, one for the tangent. Every harder equation was reduced to these by a substitution, a factorization or a product formula, with an eye on the values a function can take and the angles a denominator excludes.

### Signals to look for

- A value given and an angle asked: name one angle with an inverse function, then write the family ($\pi-a+2k\pi$ as well for the sine, $\pm a+2k\pi$ for the cosine, $a+k\pi$ for the tangent).
- $\arcsin(\sin x)$ or $\arccos(\cos x)$ with $x$ outside the principal range: bring $x$ back into the range along the zigzag.
- $\sin(\arccos x)$ or $\tan(\arcsin x)$: a right triangle, with the sign taken from the principal range.
- A sum of arctangents: the tangent of the sum, then decide which angle in the range it is.
- A sum of terms $\arctan\frac{b-a}{1+ab}$: each is $\arctan b-\arctan a$, and the sum telescopes.
- $\sin u=\sin v$ or $\cos u=\cos v$: the conditions for equal values, never a division.
- A common factor on both sides: factor, and do not divide it away.
- $\sin x+\cos x$ and $\sin x\cos x$ in one equation: put $u=\sin x+\cos x$, with $\lvert u\rvert\le\sqrt2$.
- An angle of a triangle from the law of sines: two candidates, each checked against the other angles.

### Where this goes next

Chapter A2.20 writes the point at angle $\theta$ on the unit circle as the complex number $\cos\theta+i\sin\theta$. Adding angles becomes multiplying numbers, and the families of solutions reappear as the $n$th roots of a complex number. Volume III uses the inverse functions in harder telescoping sums (A3.7.1) and substitutions (A3.8).

### Reference cards

- [[inverse-trig-identities]] The principal ranges, and the identities between the inverse functions.
- [[arctan-telescoping]] Sums of arctangents that telescope.
- [[common-angle-values]] The special angles that an inverse function gives back.`
  },
  items: {
    "open-first": {
      kind: "checkpoint",
      q: String.raw`Which angle between $-\frac\pi2$ and $\frac\pi2$ has the same sine as $2$?`,
      answer: "pi-2",
      solution: String.raw`$\sin(\pi-2)=\sin2$ (A2.16.3), and $\pi-2\approx1.14$ lies between $-\frac\pi2$ and $\frac\pi2$. It is the only such angle, since the sine increases on $\left[-\frac\pi2,\frac\pi2\right]$ (A2.18.1). The angle $2$ itself is not between $-\frac\pi2$ and $\frac\pi2$.`
    },
    "c-arc": {
      kind: "checkpoint",
      q: String.raw`Find $\arcsin\left(\sin\frac{5\pi}6\right)$.`,
      answer: "pi/6",
      solution: String.raw`$\sin\frac{5\pi}6=\frac12$, and the angle in $\left[-\frac\pi2,\frac\pi2\right]$ with sine $\frac12$ is $\frac\pi6$. The answer is not $\frac{5\pi}6$, which lies outside the principal range.`
    },
    "ex-col15": {
      kind: "example", slug: "2015-columbus-state-tournament-41",
      title: "Back into the principal range",
      solution: String.raw`An angle in the third quadrant with $0<\theta<2\pi$ has $\pi<\theta<\frac{3\pi}2$. We need the angle in $[0,\pi]$ with the same cosine. Cosines agree at $\theta$ and $-\theta$, and so at $2\pi-\theta$, which lies in $\left(\frac\pi2,\pi\right)$. So $\cos^{-1}(\cos\theta)=2\pi-\theta$: (B). The tempting answer $\theta$ is wrong because $\theta$ is not in $[0,\pi]$.`
    },
    "ex-col15b": {
      kind: "example", slug: "2015-columbus-state-tournament-42",
      title: "Another branch of the sine",
      solution: String.raw`For $x$ in $[-1,1]$ we need the angle in $\left[\frac\pi2,\frac{3\pi}2\right]$ whose sine is $x$. Since $\sin(\pi-a)=\sin a$, the angle $\pi-\sin^{-1}x$ has sine $x$, and it lies in $\left[\pi-\frac\pi2,\pi+\frac\pi2\right]=\left[\frac\pi2,\frac{3\pi}2\right]$. The sine decreases on that interval (A2.18.1), so there is no other. The inverse is $f^{-1}(x)=\pi-\sin^{-1}x$: (B).`
    },
    "p-col06": {
      kind: "practice", slug: "2006-columbus-state-tournament-46",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Angles with the same tangent as $\theta$ are $\theta-k\pi$ (A2.16.3), and we need the one in $\left(-\frac\pi2,\frac\pi2\right)$. Since $\frac{3\pi}2<\theta<\frac{5\pi}2$, it is $\theta-2\pi$: (C).`
    },
    "p-col09": {
      kind: "practice", slug: "2009-columbus-state-tournament-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`As $x$ runs over $\left[0,\frac23\right]$, $3x-1$ runs over $[-1,1]$, so $\cos^{-1}(3x-1)$ takes every value in $[0,\pi]$. Then $\frac{\cos^{-1}(3x-1)}\pi+1$ takes every value in $[1,2]$, and its square every value in $[1,4]$: (B).`
    },
    "p-sin10": {
      kind: "practice",
      problem: String.raw`Find $\arcsin(\sin10)$.`,
      answer: "3pi-10", prompt: "Enter the exact value.",
      solution: String.raw`Since $\frac{5\pi}2\approx7.85$ and $\frac{7\pi}2\approx11.0$, the number $10$ lies in $\left[\frac\pi2+2\pi,\frac{3\pi}2+2\pi\right]$, where the zigzag formula gives $\arcsin(\sin10)=\pi-10+2\pi=3\pi-10\approx-0.58$. Check: $3\pi-10$ lies in $\left[-\frac\pi2,\frac\pi2\right]$, and $\sin(3\pi-10)=\sin(\pi-10)=\sin10$.`
    },
    "p-aime13": {
      kind: "practice", slug: "2013-aime-i-8",
      hints: [String.raw`For which $x$ is $\arcsin(\log_m(nx))$ defined, and how long is that interval?`],
      answer: "371", prompt: "Enter the integer answer.",
      solution: String.raw`The arcsine is defined on $[-1,1]$, so we need $-1\le\log_m(nx)\le1$, that is $\frac1m\le nx\le m$ (as $m>1$), that is $\frac1{mn}\le x\le\frac mn$. The length is
$$\begin{gathered}\frac mn-\frac1{mn}=\frac{m^2-1}{mn}=\frac1{2013},\\ \text{so}\quad n=\frac{2013\left(m^2-1\right)}m.\end{gathered}$$
As $m$ and $m^2-1$ have no common factor, $m$ divides $2013=3\cdot11\cdot61$. Since $n=2013\left(m-\frac1m\right)$ grows with $m$, the least sum comes from the least divisor $m>1$: $m=3$, $n=5368$, $m+n=5371$. The remainder is $371$.`
    },
    "c-comp": {
      kind: "checkpoint",
      q: String.raw`Find $\sin\left(\arccos\left(-\frac35\right)\right)$.`,
      answer: "4/5",
      solution: String.raw`The angle $\arccos\left(-\frac35\right)$ lies in $[0,\pi]$, where the sine is not negative, so by {{ref:thm-comp}} its sine is $\sqrt{1-\frac9{25}}=\frac45$. The negative cosine changes nothing: the angle is obtuse, but its sine is still positive.`
    },
    "ex-col07": {
      kind: "example", slug: "2007-columbus-state-tournament-40",
      title: "A double angle of an inverse",
      solution: String.raw`Let $\theta=\cos^{-1}\frac bc$. Since $0<\frac bc<1$, $\theta$ lies in $\left(0,\frac\pi2\right)$, and by {{ref:thm-comp}} $\sin\theta=\sqrt{1-\frac{b^2}{c^2}}=\frac{\sqrt{c^2-b^2}}c$. By the double angle (A2.17.1),
$$\begin{aligned}\sin2\theta&=2\sin\theta\cos\theta=2\cdot\frac{\sqrt{c^2-b^2}}c\cdot\frac bc\\ &=\frac{2b\sqrt{c^2-b^2}}{c^2}:\end{aligned}$$
(C).`
    },
    "ex-utah15": {
      kind: "example", slug: "2015-utah-state-math-contest-senior-7",
      title: "When the product exceeds 1",
      solution: String.raw`Here $ab=6>1$ and $a>0$, so {{ref:thm-atan}} gives
$$\begin{aligned}\arctan2+\arctan3&=\arctan\frac{2+3}{1-6}+\pi\\ &=\arctan(-1)+\pi=\frac{3\pi}4,\end{aligned}$$
which is $135^\circ$: (b). The tempting $\arctan(-1)=-45^\circ$ cannot be right: both angles are positive, and each is more than $45^\circ$ because $2>1$ and $3>1$.`
    },
    "ex-aime08": {
      kind: "example", slug: "2008-aime-i-8",
      title: "Adding arctangents one at a time",
      solution: String.raw`Add the known arctangents first; each product below is less than $1$, so $k=0$ each time:
$$\begin{gathered}\arctan\frac13+\arctan\frac14=\arctan\frac{\frac7{12}}{\frac{11}{12}}=\arctan\frac7{11},\\ \arctan\frac7{11}+\arctan\frac15=\arctan\frac{\frac{46}{55}}{\frac{48}{55}}=\arctan\frac{23}{24}.\end{gathered}$$
So $\arctan\frac1n=\frac\pi4-\arctan\frac{23}{24}$, and taking tangents (A2.16.6),
$$\frac1n=\frac{1-\frac{23}{24}}{1+\frac{23}{24}}=\frac1{47}.$$
So $n=47$.`
    },
    "p-col05": {
      kind: "practice", slug: "2005-columbus-state-tournament-37",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The angle $\sin^{-1}x$ lies in $\left(-\frac\pi2,\frac\pi2\right)$ for $-1<x<1$, and {{ref:thm-comp}} gives $\tan\left(\sin^{-1}x\right)=\frac x{\sqrt{1-x^2}}$: (E).`
    },
    "p-hmmt04": {
      kind: "practice", slug: "2004-hmmt-february-algebra-5",
      answer: "(sqrt(5)-1)/2", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-comp}}, $\cos\left(\tan^{-1}x\right)=\frac1{\sqrt{1+x^2}}$, so the equation is $x\sqrt{1+x^2}=1$, that is $x^2\left(1+x^2\right)=1$. With $y=x^2>0$, $y^2+y-1=0$, whose positive root is $y=\frac{\sqrt5-1}2$.`
    },
    "p-utah19": {
      kind: "practice", slug: "2019-utah-state-math-contest-senior-15",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $\alpha=\sec^{-1}\frac32=\arccos\frac23$, so $\cos\alpha=\frac23$ and $\sin\alpha=\frac{\sqrt5}3$. Let $\beta=\tan^{-1}\left(-\frac14\right)$; by {{ref:thm-comp}}, $\cos\beta=\frac4{\sqrt{17}}$ and $\sin\beta=-\frac1{\sqrt{17}}$. Then
$$\begin{aligned}\cos(\alpha+\beta)&=\cos\alpha\cos\beta-\sin\alpha\sin\beta\\ &=\frac8{3\sqrt{17}}+\frac{\sqrt5}{3\sqrt{17}}\\ &=\frac{8\sqrt{17}+\sqrt5\sqrt{17}}{51}:\end{aligned}$$
(b).`
    },
    "p-col11": {
      kind: "practice", slug: "2011-columbus-state-tournament-42",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The product $x\cdot\frac1{2x}=\frac12$ is less than $1$, so by {{ref:thm-atan}} with $k=0$,
$$\begin{aligned}\arctan x+\arctan\frac1{2x}&=\arctan\frac{x+\frac1{2x}}{1-\frac12}\\ &=\arctan\left(2x+\frac1x\right):\end{aligned}$$
(E).`
    },
    "p-chmmc20": {
      kind: "practice", slug: "2020-chmmc-individual-8",
      hints: [String.raw`How is $\tan^{-1}\left(j^2-j+1\right)$ related to $\tan^{-1}\dfrac1{j^2-j+1}$? Can $j^2-j+1$ be written as $1$ plus a product?`],
      answer: "4045", prompt: "Enter $m+n$.",
      solution: String.raw`Since $j^2-j+1=\left(j-\frac12\right)^2+\frac34>0$, {{ref:thm-sym}} and the difference formula (with $a=j$, $b=j-1$, $ab=j(j-1)\ge0$) give
$$\begin{aligned}&\tan^{-1}\left(j^2-j+1\right)\\ &\quad=\frac\pi2-\tan^{-1}\frac1{1+j(j-1)}\\ &\quad=\frac\pi2-\left(\tan^{-1}j-\tan^{-1}(j-1)\right).\end{aligned}$$
Summing over $j=0,1,\dots,2020$, the differences collapse to $\tan^{-1}2020-\tan^{-1}(-1)=\tan^{-1}2020+\frac\pi4$. So
$$\begin{aligned}S&=\tan^{-1}2020+\frac{2021\pi}2-\tan^{-1}2020-\frac\pi4\\ &=\frac{4041\pi}4.\end{aligned}$$
As $4041=9\cdot449$ is odd, the fraction is in lowest terms, and $m+n=4045$.`
    },
    "pp-machin": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $4\arctan\frac15-\arctan\frac1{239}=\frac\pi4$.`,
      hints: [String.raw`What single arctangent is $2\arctan\frac15$? And $4\arctan\frac15$?`],
      solution: String.raw`By {{ref:thm-atan}} with $a=b=\frac15$ ($ab<1$), and then with $a=b=\frac5{12}$ ($ab=\frac{25}{144}<1$),
$$\begin{gathered}2\arctan\frac15=\arctan\frac{\frac25}{1-\frac1{25}}=\arctan\frac5{12},\\ 4\arctan\frac15=\arctan\frac{\frac56}{1-\frac{25}{144}}=\arctan\frac{120}{119}.\end{gathered}$$
By the difference formula with $a=\frac{120}{119}$ and $b=\frac1{239}$ ($ab>0>-1$), multiplying numerator and denominator by $119\cdot239$,
$$\begin{aligned}&\arctan\frac{120}{119}-\arctan\frac1{239}\\ &\quad=\arctan\frac{120\cdot239-119}{119\cdot239+120}\\ &\quad=\arctan\frac{28{,}561}{28{,}561}=\frac\pi4.\ \square\end{aligned}$$`
    },
    "c-sum": {
      kind: "checkpoint",
      q: String.raw`Find the sum of the solutions of $2\sin x=1$ in $[0,4\pi]$.`,
      answer: "6pi",
      solution: String.raw`$\sin x=\frac12$ and $\arcsin\frac12=\frac\pi6$, so $x=\frac\pi6+2k\pi$ or $x=\frac{5\pi}6+2k\pi$. In $[0,4\pi]$ these are $\frac\pi6$, $\frac{5\pi}6$, $\frac{13\pi}6$ and $\frac{17\pi}6$, with sum $\frac{36\pi}6=6\pi$.`
    },
    "ex-coincide": {
      kind: "example",
      problem: String.raw`How many solutions does $\cos3x=\cos x$ have in $[0,2\pi]$?`,
      title: "Two families that overlap",
      solution: String.raw`By {{ref:thm-same}}, $3x=x+2k\pi$ or $3x=-x+2k\pi$, that is $x=k\pi$ or $x=\frac{k\pi}2$. Every $k\pi$ is also of the form $\frac{k\pi}2$, so the solutions are the multiples of $\frac\pi2$: in $[0,2\pi]$, the numbers $0$, $\frac\pi2$, $\pi$, $\frac{3\pi}2$ and $2\pi$. There are $5$ solutions. Adding the counts of the two families, $3+5=8$, would count $0$, $\pi$ and $2\pi$ twice.`
    },
    "ex-umd19": {
      kind: "example", slug: "2019-umd-hsmc-part-i-14",
      title: "A cosine turned into a sine",
      solution: String.raw`Write $\cos3x=\sin\left(\frac\pi2-3x\right)$. By {{ref:thm-same}}, either $x=\frac\pi2-3x+2k\pi$, so $x=\frac\pi8+\frac{k\pi}2$, or $x=\pi-\left(\frac\pi2-3x\right)+2k\pi$, so $x=-\frac\pi4-k\pi$, that is $x=\frac{3\pi}4+m\pi$. In $[0,2\pi]$ the first family gives $\frac\pi8$, $\frac{5\pi}8$, $\frac{9\pi}8$, $\frac{13\pi}8$ and the second $\frac{3\pi}4$, $\frac{7\pi}4$. Written over $8$, the first family has odd numerators and the second even ones, so no number is in both. There are $6$ solutions: (B).`
    },
    "ex-amc21f": {
      kind: "example", slug: "2021-fall-amc-12a-19",
      title: "Two families in degrees",
      solution: String.raw`In degrees, {{ref:thm-same}} says that $\sin x=\sin x^2$ exactly when $x^2=x+360k$ or $x^2=180-x+360k$. For $x>1$, $x^2-x>0$, so the first needs $k\ge1$, and its least root is then $x=\frac{1+\sqrt{1{,}441}}2\approx19.5$. The second needs $x^2+x=180+360k>2$, so $k\ge0$; $k=0$ gives
$$x=\frac{-1+\sqrt{721}}2\approx12.93,$$
which is smaller. So $x\approx12.93$, which rounds up to $13$: (B).`
    },
    "ex-ahsme89": {
      kind: "example", slug: "1989-ahsme-28",
      title: "A sum of roots without the roots",
      solution: String.raw`By Vieta, the roots $t_1$, $t_2$ of $t^2-9t+1=0$ (real, as $81>4$) have $t_1+t_2=9$ and $t_1t_2=1$, so both are positive and $t_2=\frac1{t_1}$. Let $a=\arctan t_1$, in $\left(0,\frac\pi2\right)$; then $\arctan t_2=\arctan\frac1{t_1}=\frac\pi2-a$ by {{ref:thm-sym}}. By {{ref:thm-solve}}, the solutions of $\tan x=t_1$ in $[0,2\pi]$ are $a$ and $a+\pi$, and those of $\tan x=t_2$ are $\frac\pi2-a$ and $\frac{3\pi}2-a$. Their sum is
$$a+(a+\pi)+\left(\frac\pi2-a\right)+\left(\frac{3\pi}2-a\right)=3\pi,$$
found without knowing $a$: (D).`
    },
    "p-utah18": {
      kind: "practice", slug: "2018-utah-state-math-contest-senior-13",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The equation says $\sin2x=-\sin x=\sin(-x)$. By {{ref:thm-same}}, $2x=-x+2k\pi$ or $2x=\pi+x+2k\pi$: $x=\frac{2k\pi}3$ or $x=\pi+2k\pi$. In $[0,2\pi]$: $0$, $\frac{2\pi}3$, $\frac{4\pi}3$, $2\pi$ and $\pi$. Five solutions: (a). Factoring, $\sin x(1+2\cos x)=0$, gives the same five.`
    },
    "p-lehigh14": {
      kind: "practice", slug: "2014-lehigh-math-contest-18",
      answer: "sqrt(6pi)/6,sqrt(30pi)/6,sqrt(42pi)/6", prompt: "Enter all values, separated by commas.",
      solution: String.raw`For $x$ in $[0,2]$, $u=x^2$ runs over $[0,4]$, and $\sin^2u=\frac14$ means $\sin u=\pm\frac12$. By {{ref:thm-solve}}, $u$ is $\frac\pi6$, $\frac{5\pi}6$, $\frac{7\pi}6$ or $\frac{11\pi}6$ plus a multiple of $2\pi$. The values in $[0,4]$ are $\frac\pi6$, $\frac{5\pi}6$ and $\frac{7\pi}6\approx3.67$; $\frac{11\pi}6\approx5.76$ is too large. So $x=\sqrt{\frac\pi6},\sqrt{\frac{5\pi}6},\sqrt{\frac{7\pi}6}$, that is $\frac{\sqrt{6\pi}}6$, $\frac{\sqrt{30\pi}}6$ and $\frac{\sqrt{42\pi}}6$.`
    },
    "p-umd08": {
      kind: "practice", slug: "2008-umd-hsmc-part-i-23",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Cal computes $\cos\frac{\pi x}{180}$ and Tex $\cos x$, so $\cos\frac{\pi x}{180}=-\cos x=\cos(\pi-x)$ (A2.16.3). By {{ref:thm-same}}, $\frac{\pi x}{180}=\pi-x+2k\pi$ or $\frac{\pi x}{180}=-(\pi-x)+2k\pi$, that is
$$x=\frac{180(2k+1)\pi}{180+\pi}\qquad\text{or}\qquad x=\frac{180(2k-1)\pi}{180-\pi}.$$
The least positive members are $\frac{180\pi}{180+\pi}$ and $\frac{180\pi}{180-\pi}$, and the first is smaller: (E).`
    },
    "p-umd24": {
      kind: "practice", slug: "2024-umd-hsmc-part-i-22",
      hints: [String.raw`Can $\cos68x$ be written as a sine? When are two sines equal, and can a number belong to both resulting families?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\cos68x=\sin\left(\frac\pi2-68x\right)$. By {{ref:thm-same}}, $14x=\frac\pi2-68x+2k\pi$, so $x=\frac{(4k+1)\pi}{164}$; or $14x=\frac\pi2+68x+2k\pi$, so $x=-\frac{(4k+1)\pi}{108}$, which we write as $\frac{(4m-1)\pi}{108}$ with $m=-k$. For $0\le x<2\pi$, the first family needs $0\le4k+1<328$: $k=0,1,\dots,81$, giving $82$ solutions. The second needs $0<4m-1<216$: $m=1,\dots,54$, giving $54$.

A common member has $\frac{4k+1}{164}=\frac{4m-1}{108}$, that is $27(4k+1)=41(4m-1)$. Then $41$ divides $4k+1$: $4k+1=41j$ and $4m-1=27j$. With $4k+1<328$, $j\le7$, and $41j$ leaves remainder $1$ on division by $4$ only for $j=1$ and $j=5$. These give $x=\frac\pi4$ and $x=\frac{5\pi}4$, which lie in both families. So there are $82+54-2=134$ solutions: (D).`
    },
    "c-div": {
      kind: "checkpoint",
      q: String.raw`How many solutions does $\tan x=2\sin x$ have in $[0,2\pi)$?`,
      answer: "4",
      solution: String.raw`$\tan x-2\sin x=\frac{\sin x\,(1-2\cos x)}{\cos x}$, so the solutions are the $x$ with $\cos x\ne0$ and either $\sin x=0$ or $\cos x=\frac12$: $0$, $\pi$, $\frac\pi3$ and $\frac{5\pi}3$. Dividing by $\sin x$ at the start would have lost $0$ and $\pi$.`
    },
    "ex-umd97": {
      kind: "example", slug: "1997-umd-hsmc-part-i-18",
      title: "Two routes to the same three angles",
      solution: String.raw`__Substituting.__ With $c=\cos x$, $\cos3x=4c^3-3c$ (A2.17.3), so the equation is $4c^3+2c^2-3c-1=0$. The root $c=-1$ splits off:
$$4c^3+2c^2-3c-1=(c+1)\left(4c^2-2c-1\right),$$
and the quadratic gives $c=\frac{1\pm\sqrt5}4$, which are $\cos\frac\pi5$ and $\cos\frac{3\pi}5$ (A2.17.3). The cosine takes each value once on $[0,\pi]$, so the solutions are $\pi$, $\frac\pi5$ and $\frac{3\pi}5$: three, (C).

__Whole arguments.__ Since $2\cos^2x=1+\cos2x$, the equation says $\cos2x=-\cos3x=\cos(\pi-3x)$. By {{ref:thm-same}}, $2x=\pi-3x+2k\pi$ or $2x=-\pi+3x+2k\pi$: $x=\frac{(2k+1)\pi}5$ or $x=\pi-2k\pi$. On $[0,\pi]$ the first family gives $\frac\pi5$, $\frac{3\pi}5$, $\pi$, and the second gives $\pi$ again.`
    },
    "ex-umd11": {
      kind: "example", slug: "2011-umd-hsmc-part-i-23",
      title: "Factor, do not divide",
      solution: String.raw`Expanding, $\sin^23x-\sin3x\cos x=\sin^2x-\sin x\cos3x$, so
$$\sin^23x-\sin^2x=\sin3x\cos x-\cos3x\sin x=\sin2x$$
(A2.16.4). By the sum-to-product formulas (A2.17.5), $\sin3x-\sin x=2\cos2x\sin x$ and $\sin3x+\sin x=2\sin2x\cos x$, so
$$\begin{aligned}\sin^23x-\sin^2x&=(2\sin x\cos x)(2\sin2x\cos2x)\\ &=\sin2x\sin4x.\end{aligned}$$
The equation is $\sin2x\sin4x=\sin2x$, that is $\sin2x\,(\sin4x-1)=0$; dividing by $\sin2x$ would lose four solutions. From $\sin2x=0$: $x=0,\frac\pi2,\pi,\frac{3\pi}2$, with sum $3\pi$. From $\sin4x=1$: $4x=\frac\pi2+2k\pi$, $x=\frac\pi8,\frac{5\pi}8,\frac{9\pi}8,\frac{13\pi}8$, with sum $\frac{7\pi}2$. No number is in both (where $\sin2x=0$, $\sin4x=0$). The total is $\frac{13\pi}2$: (D).`
    },
    "ex-col21": {
      kind: "example", slug: "2021-columbus-state-tournament-22",
      title: "A value the sum cannot take",
      solution: String.raw`With $s=\sin x$ and $c=\cos x$, $\tan x+\cot x=\frac{s^2+c^2}{sc}=\frac1{sc}$ and $\sec x+\csc x=\frac{s+c}{sc}$. All four are defined, so $sc\ne0$, and multiplying by $sc$ gives $59+s+c=120sc$. Put $u=s+c$; then $sc=\frac{u^2-1}2$, and
$$\begin{gathered}59+u=60\left(u^2-1\right),\\ 60u^2-u-119=(12u-17)(5u+7)=0.\end{gathered}$$
But $|u|\le\sqrt2$ (A2.17.6), and $\frac{17}{12}>\sqrt2$ because $17^2=289>288=2\cdot12^2$. So $u=-\frac75$, and $sc=\frac{12}{25}$: $s$ and $c$ are the roots of $z^2+\frac75z+\frac{12}{25}=0$, namely $-\frac35$ and $-\frac45$ in some order. By the half-angle form $\tan\frac x2=\frac s{1+c}$ (A2.17.2), $(s,c)=\left(-\frac35,-\frac45\right)$ gives $-3$ and $(s,c)=\left(-\frac45,-\frac35\right)$ gives $-2$. So $ab=6$: (A).`
    },
    "p-lehigh19": {
      kind: "practice", slug: "2019-lehigh-math-contest-14",
      answer: "pi/3", prompt: "Enter the exact value.",
      solution: String.raw`Since $2\sin^2x=2-2\cos^2x$, the equation is $2\cos^2x-5\cos x+2=0$, that is $(2\cos x-1)(\cos x-2)=0$. The cosine never equals $2$, so $\cos x=\frac12$, and the least positive solution is $\frac\pi3$.`
    },
    "p-umd08b": {
      kind: "practice", slug: "2008-umd-hsmc-part-i-25",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Pair the outer and the inner terms (A2.17.5): $\cos x+\cos4x=2\cos\frac{5x}2\cos\frac{3x}2$ and $\cos2x+\cos3x=2\cos\frac{5x}2\cos\frac x2$. So
$$\begin{aligned}&\cos x+\cos2x+\cos3x+\cos4x\\ &\quad=2\cos\frac{5x}2\left(\cos\frac{3x}2+\cos\frac x2\right)\\ &\quad=4\cos\frac{5x}2\cos x\cos\frac x2.\end{aligned}$$
On $[0,2\pi)$: $\cos\frac{5x}2=0$ gives $x=\frac{(2k+1)\pi}5$, that is $\frac\pi5,\frac{3\pi}5,\pi,\frac{7\pi}5,\frac{9\pi}5$; $\cos x=0$ gives $\frac\pi2$ and $\frac{3\pi}2$; $\cos\frac x2=0$ gives $\pi$, already listed. Seven: (D).`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-12a-19",
      hints: [String.raw`What do $\sin x+\sin3x$ and $1+\cos2x$ become as products?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the sum-to-product formulas (A2.17.5), $\sin x+\sin3x=2\sin2x\cos x$, so the left side is $\sin2x\,(2\cos x+1)$. On the right, $1+\cos2x=2\cos^2x$, so the right side is $\cos x\,(1+2\cos x)$. The equation becomes
$$\begin{aligned}(2\cos x+1)(\sin2x-\cos x)&=0,\\ (2\cos x+1)\cos x\,(2\sin x-1)&=0.\end{aligned}$$
On $[0,2\pi]$: $\cos x=-\frac12$ at $\frac{2\pi}3,\frac{4\pi}3$; $\cos x=0$ at $\frac\pi2,\frac{3\pi}2$; $\sin x=\frac12$ at $\frac\pi6,\frac{5\pi}6$. Six values: (D).`
    },
    "p-col18": {
      kind: "practice", slug: "2018-columbus-state-tournament-50",
      hints: [String.raw`How does the difference of the two exponents compare with $\cos2x$? What does that say about the signs of the two sides?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $A=\sin^4x-\cos^2x$ and $B=\cos^4x-\sin^2x$. Since $\sin^4x-\cos^4x=\sin^2x-\cos^2x$,
$$A-B=2\left(\sin^2x-\cos^2x\right)=-2\cos2x,$$
so the equation reads $2^A-2^B=\frac{B-A}2$. If $A>B$ the left side is positive and the right side negative; if $A<B$ the reverse. So $A=B$, that is $\cos2x=0$, and every such $x$ is a solution. Then $x=\frac\pi4+\frac{k\pi}2$, and $0\le x\le2018$ for $k=0,1,\dots,1284$, since $\frac2\pi\left(2018-\frac\pi4\right)\approx1284.2$. That is $1285$ numbers: (B).`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-algebra-4",
      title: "A substitution inside the logarithm",
      solution: String.raw`Put $u=\ln x$; then $x>1$ means $u>0$. By the product-to-sum formulas (A2.17.5), $2\cos3u\sin2u=\sin5u-\sin u$, so the equation is $\sin5u=0$: $u=\frac{k\pi}5$. The positive values are $\frac{k\pi}5$ for $k=1,2,\dots$, in increasing order, so the $2011$th smallest $x$ is $e^{2011\pi/5}$.`
    },
    "p-cmimc20": {
      kind: "practice", slug: "2020-cmimc-algebra-and-number-theory-4",
      hints: [String.raw`Which factor must $P(\sin\theta)-P(\cos\theta)$ have, and what is left?`],
      answer: "231/25", prompt: "Enter the sum.",
      solution: String.raw`With $s=\sin\theta$ and $c=\cos\theta$, and $s^2+c^2=1$,
$$\begin{aligned}P(s)-P(c)&=16\left(s^3-c^3\right)-21(s-c)\\ &=(s-c)\left(16\left(s^2+sc+c^2\right)-21\right)\\ &=(s-c)(16sc-5).\end{aligned}$$
If $s=c$, then $\tan\theta=1$ ($\theta=\frac\pi4$ works) and $\tan^2\theta=1$. If $sc=\frac5{16}$, which is possible because $\sin2\theta=\frac58$ is, then $\tan\theta+\cot\theta=\frac1{sc}=\frac{16}5$, so $t=\tan\theta$ satisfies $5t^2-16t+5=0$. Its roots are real and positive, with sum $\frac{16}5$ and product $1$, and neither is $1$. Their squares are two more values of $\tan^2\theta$, with sum $\left(\frac{16}5\right)^2-2=\frac{206}{25}$. The sum of all possible values is $1+\frac{206}{25}=\frac{231}{25}$.`
    },
    "c-lines": {
      kind: "checkpoint",
      q: String.raw`Find the acute angle, in degrees, between the lines $y=3x$ and $y=-2x$.`,
      answer: "45",
      solution: String.raw`By {{ref:thm-lines}}, $\tan\theta=\left|\frac{-2-3}{1+3(-2)}\right|=1$, so $\theta=45^\circ$ ({{ref:fig:c-lines}}).

{{fig:c-lines}}`
    },
    "c-sinC": {
      kind: "checkpoint",
      q: String.raw`In a triangle, $\sin C=\frac12$, and nothing else is known. What can $C$ be?`,
      choices: [String.raw`Only $30^\circ$, since $\arcsin\frac12=30^\circ$`, String.raw`$30^\circ$ or $150^\circ$`, String.raw`$30^\circ$ or $-30^\circ$`, String.raw`Every angle $30^\circ+360^\circ k$ or $150^\circ+360^\circ k$`],
      answer: "B",
      solution: String.raw`By {{ref:thm-solve}} the angles with sine $\frac12$ are $30^\circ+360^\circ k$ and $150^\circ+360^\circ k$, and an angle of a triangle lies strictly between $0^\circ$ and $180^\circ$, which leaves $30^\circ$ and $150^\circ$. Both occur: the triangles with angles $30^\circ,60^\circ,90^\circ$ and $150^\circ,15^\circ,15^\circ$. Choice (A) is the tempting one: it takes the principal value for the only answer, but $\arcsin\frac12$ is the one angle in $\left[-90^\circ,90^\circ\right]$ with that sine, and the obtuse angle $150^\circ$ has the same sine. Choice (C) uses the $\pm$ that belongs to the cosine, and choice (D) forgets that $C$ is an angle of a triangle.`
    },
    "ex-vector": {
      kind: "example",
      problem: String.raw`Find the direction, in $[0,2\pi)$, of the vector $\left(-2,-2\sqrt3\right)$, and the angle between it and the vector $(1,1)$.`,
      title: "The quadrant decides",
      solution: String.raw`The ratio is $\frac{-2\sqrt3}{-2}=\sqrt3$, and $\arctan\sqrt3=\frac\pi3$ ({{ref:fig:ex-vector}}). But the vector points into the third quadrant, so its direction is $\frac\pi3+\pi=\frac{4\pi}3$; indeed $\left(-2,-2\sqrt3\right)=4\left(\cos\frac{4\pi}3,\sin\frac{4\pi}3\right)$.

For the angle with $(1,1)$, the dot product is $-2-2\sqrt3$ and the lengths are $4$ and $\sqrt2$, so the cosine of the angle is
$$\frac{-2-2\sqrt3}{4\sqrt2}=-\frac{\sqrt2+\sqrt6}4=-\cos\frac\pi{12}=\cos\frac{11\pi}{12}$$
(A2.15.2, A2.16.3), and the angle is $\frac{11\pi}{12}$, or $165^\circ$. The directions $\frac{4\pi}3$ and $\frac\pi4$ differ by $\frac{13\pi}{12}$; the angle between the vectors is the other way round, $2\pi-\frac{13\pi}{12}=\frac{11\pi}{12}$.

{{fig:ex-vector}}`
    },
    "ex-wheel30": {
      kind: "example",
      problem: String.raw`The Ferris wheel of Chapter A2.18 has height $h(t)=22-20\cos\frac{\pi t}4$ meters after $t$ minutes. Find every time in the first $16$ minutes at which the car is $30$ m above the ground.`,
      title: "Every time a level is reached",
      solution: String.raw`$h(t)=30$ when $\cos\frac{\pi t}4=-\frac25$. Let $b=\arccos\left(-\frac25\right)$, an angle in $\left(\frac\pi2,\pi\right)$ ($b\approx1.98$). By {{ref:thm-solve}}, $\frac{\pi t}4=\pm b+2k\pi$, that is $t=\pm\frac{4b}\pi+8k$. In $[0,16]$ these are
$$\begin{gathered}\frac{4b}\pi\approx2.52,\qquad8-\frac{4b}\pi\approx5.48,\\ 8+\frac{4b}\pi\approx10.52,\qquad16-\frac{4b}\pi\approx13.48:\end{gathered}$$
on each turn the car passes $30$ m once going up and once coming down. The two times in the first turn add to $8$, as the symmetry of the turn says they must.`
    },
    "ex-amc23": {
      kind: "example", slug: "2023-amc-12a-15",
      title: "An angle from a ratio of lengths",
      solution: String.raw`Every segment of the path makes the angle $\theta$ with the long sides, so a segment of length $\ell$ advances $\ell\cos\theta$ along the $100$ m direction. The path goes from $A$ to the far side $\overline{BC}$, so its segments advance $100$ m in all, whatever their number, and the path has length $\frac{100}{\cos\theta}$. From $\frac{100}{\cos\theta}=120$, $\cos\theta=\frac56$, and as $\theta$ is acute, $\theta=\arccos\frac56$: (A).`
    },
    "p-hmmt01": {
      kind: "practice", slug: "2001-hmmt-february-advanced-topics-10",
      answer: "1/3", prompt: "Enter a fraction.",
      solution: String.raw`Here $x=\cos\theta$ and $y=\sin\theta$ with $0<\theta<\frac\pi2$. Let $\varphi=\arccos\frac45$, in $\left(0,\frac\pi2\right)$, so $\cos\varphi=\frac45$, $\sin\varphi=\frac35$ and $\frac{4x+3y}5=\cos\theta\cos\varphi+\sin\theta\sin\varphi=\cos(\theta-\varphi)$. Since $\theta-\varphi$ lies in $\left(-\frac\pi2,\frac\pi2\right)$, $\cos^{-1}(\cos(\theta-\varphi))=|\theta-\varphi|$ (the zigzag of A2.19.1). So $|\theta-\varphi|=\theta$, which forces $\varphi-\theta=\theta$, $\theta=\frac\varphi2$. By the half-angle form (A2.17.2),
$$\tan\theta=\frac{\sin\varphi}{1+\cos\varphi}=\frac{\frac35}{\frac95}=\frac13.$$`
    },
    "p-slopes": {
      kind: "practice",
      problem: String.raw`Find both slopes $m$ for which the line $y=mx$ makes an angle of $45^\circ$ with the line $y=2x$.`,
      answer: "-3,1/3", prompt: "Enter all values, separated by commas.",
      solution: String.raw`By {{ref:thm-lines}}, $\left|\frac{m-2}{1+2m}\right|=1$ ({{ref:fig:p-slopes}}). Either $m-2=1+2m$, giving $m=-3$, or $m-2=-1-2m$, giving $m=\frac13$. Check with the angles: $\arctan2\approx63.4^\circ$ and $\arctan\frac13\approx18.4^\circ$ differ by $45^\circ$, while $\arctan(-3)\approx-71.6^\circ$ differs from $63.4^\circ$ by $135^\circ$, so those lines also meet at $45^\circ$.

{{fig:p-slopes}}`
    },
    "p-ssa": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$, $AB=10$, $BC=6$ and $\angle A=30^\circ$. Find the sum, in degrees, of all possible values of $\angle C$.`,
      answer: "180", prompt: "Enter the sum.",
      solution: String.raw`By the law of sines (G2.7), $\sin C=\frac{AB\sin A}{BC}=\dfrac{10\cdot\frac12}6=\frac56$ ({{ref:fig:p-ssa}}). So $C=\arcsin\frac56\approx56.4^\circ$ or $C=180^\circ-\arcsin\frac56\approx123.6^\circ$. Both are possible: with $A=30^\circ$, $A+C$ is below $180^\circ$ in each case, leaving $B\approx93.6^\circ$ or $B\approx26.4^\circ$. This is the ambiguous case (G2.7.6). The two values add to $180^\circ$.

{{fig:p-ssa}}`
    },
    "p-tide2": {
      kind: "practice",
      problem: String.raw`The depth of water in a harbor is $d(t)=8+3\sin\frac{\pi t}6$ meters, $t$ hours after midnight. Find the sum of all times $t$ in $[0,24]$ at which the depth is exactly $9$ m.`,
      answer: "36", prompt: "Enter the sum.",
      solution: String.raw`The depth is $9$ m when $\sin\frac{\pi t}6=\frac13$. Let $a=\arcsin\frac13$, in $\left(0,\frac\pi2\right)$, and $c=\frac{6a}\pi\approx0.65$. By {{ref:thm-solve}}, $\frac{\pi t}6=a+2k\pi$ or $\pi-a+2k\pi$, so $t=c+12k$ or $t=6-c+12k$. In $[0,24]$ these are $c$, $6-c$, $12+c$ and $18-c$, with sum $36$, although $a$ is not a special angle.`
    },
    "r-arccos": {
      kind: "practice",
      problem: String.raw`Find $\arccos(\cos(-7))$.`,
      answer: "7-2pi", prompt: "Enter the exact value.",
      solution: String.raw`$\cos(-7)=\cos7=\cos(7-2\pi)$, and $7-2\pi\approx0.72$ lies in $[0,\pi]$. So $\arccos(\cos(-7))=7-2\pi$.`
    },
    "r-tan3": {
      kind: "practice",
      problem: String.raw`How many solutions does $\tan3x=\tan x$ have in $[0,2\pi]$?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`Where both tangents are defined, {{ref:thm-same}} gives $3x=x+k\pi$, that is $x=\frac{k\pi}2$. But $\tan x$ is not defined at $\frac\pi2$ and $\frac{3\pi}2$, so only $0$, $\pi$ and $2\pi$ remain, where both tangents are $0$. Three solutions.`
    },
    "r-col08": {
      kind: "practice", slug: "2008-columbus-state-tournament-29",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\theta=\sin^{-1}x$ lies in $\left[-\frac\pi2,\frac\pi2\right]$ with $\sin\theta=x\ne0$, and $\cos\theta=\sqrt{1-x^2}$ by {{ref:thm-comp}}. So $\cot\theta=\frac{\sqrt{1-x^2}}x$, with the sign of $x$, as it should be: (A).`
    },
    "r-smt22": {
      kind: "practice", slug: "2022-smt-algebra-6",
      answer: "25/23", prompt: "Enter a fraction.",
      solution: String.raw`$1+\sum_{k=1}^n2k=1+n(n+1)$. For $y>0$, $\cot^{-1}y=\arctan\frac1y$, so the $n$th term is $\arctan\frac1{1+n(n+1)}=\arctan(n+1)-\arctan n$ (A2.19.2). The sum collapses to $\arctan24-\arctan1=\arctan24-\frac\pi4$, and by the tangent formula (A2.16.6)
$$\tan\left(\arctan24-\frac\pi4\right)=\frac{24-1}{1+24}=\frac{23}{25}.$$
The cotangent is $\frac{25}{23}$.`
    },
    "r-hmmt08": {
      kind: "practice", slug: "2008-hmmt-february-algebra-8",
      answer: "25", prompt: "Enter the integer answer.",
      solution: String.raw`$\tan65^\circ=\cot25^\circ$ and $\tan40^\circ=\cot50^\circ$. Since $\cot x-\tan x=\frac{\cos^2x-\sin^2x}{\sin x\cos x}=2\cot2x$, we have $\cot25^\circ-2\cot50^\circ=\tan25^\circ$. So the number is $\arctan\left(\tan25^\circ\right)=25^\circ$, as $25^\circ$ lies between $-90^\circ$ and $90^\circ$.`
    },
    "r-amc21s": {
      kind: "practice", slug: "2021-spring-amc-12a-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write the right side as $\sin\left(\frac\pi2-\frac\pi2\sin x\right)$. By {{ref:thm-same}}, either $\frac\pi2\cos x=\frac\pi2-\frac\pi2\sin x+2k\pi$, that is $\sin x+\cos x=1+4k$, or $\frac\pi2\cos x=\frac\pi2+\frac\pi2\sin x+2k\pi$, that is $\cos x-\sin x=1+4k$. Both left sides lie in $\left[-\sqrt2,\sqrt2\right]$ (A2.17.6), so $k=0$. Then $\sin x+\cos x=1$ means $\sqrt2\sin\left(x+\frac\pi4\right)=1$, which on $[0,\pi]$ gives $x=0$ and $x=\frac\pi2$; and $\cos x-\sin x=1$ means $\sqrt2\cos\left(x+\frac\pi4\right)=1$, which on $[0,\pi]$ gives only $x=0$. Two solutions: (C).`
    },
    "r-amc07": {
      kind: "practice", slug: "2007-amc-12a-24",
      hints: [String.raw`When are two sines equal? How many solutions does each family have on $[0,\pi]$, and can a number lie in both?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-same}}, $nx=x+2k\pi$ or $nx=\pi-x+2k\pi$: $x=\frac{2k\pi}{n-1}$ or $x=\frac{(2k+1)\pi}{n+1}$. On $[0,\pi]$ the first family has $\left\lfloor\frac{n-1}2\right\rfloor+1$ members and the second $\left\lfloor\frac n2\right\rfloor+1$; since $\left\lfloor\frac{n-1}2\right\rfloor+\left\lfloor\frac n2\right\rfloor=n-1$, that is $n+1$ in all.

A common member satisfies $2k(n+1)=(2j+1)(n-1)$. If $n$ is even, the right side is odd and the left even: there is none. If $n$ is odd, write $n-1=2a$; then $2k(a+1)=(2j+1)a$, and as $a$ and $a+1$ have no common factor, $a$ divides $2k$, where $0<2k\le2a$. If $2k=2a$, then $2a+2=2j+1$, impossible; so $2k=a$ and $x=\frac\pi2$. The first family contains $\frac\pi2$ exactly when $n-1=4k$, that is when $n$ leaves remainder $1$ on division by $4$; then $\frac{n+1}2$ is odd and $\frac\pi2=\frac{(n+1)/2}{n+1}\pi$ is in the second family too. So $F(n)=n+1$, less $1$ when $n\equiv1\pmod4$. Then
$$\sum_{n=2}^{2007}(n+1)=\frac{2008\cdot2009}2-3=2{,}017{,}033,$$
and the $501$ values $n=5,9,\dots,2005$ each lose $1$: $2{,}016{,}532$, (D).`
    },
    "r-bmt25": {
      kind: "practice", slug: "2025-bmt-algebra-6",
      hints: [String.raw`In terms of $y=\frac1x$, what is inside the logarithm, and which values can it take when $|y|\ge2$?`],
      answer: "1/(10^pi-1)", prompt: "Enter the exact value.",
      solution: String.raw`Put $y=\frac1x$; then $|x|\le\frac12$ with $x\ne0$ means $|y|\ge2$, and the equation is $\sin\left(\log_{10}\left(y^2+y\right)\right)=0$, that is $y^2+y=10^{k\pi}$ for an integer $k$ (A2.19.3). For $|y|\ge2$, $y^2+y\ge2$, with equality at $y=-2$, so $10^{k\pi}\ge2$ and $k\ge1$. For each $k\ge1$, $c=10^{k\pi}>6$, and $y^2+y=c$ has a root above $2$ and a root below $-2$, both allowed. They give $x_1+x_2=\frac1{y_1}+\frac1{y_2}=\frac{y_1+y_2}{y_1y_2}=\frac{-1}{-c}=\frac1c$. The sum over all $k$ is the geometric series
$$\sum_{k\ge1}10^{-k\pi}=\frac{10^{-\pi}}{1-10^{-\pi}}=\frac1{10^\pi-1}.$$`
    },
    "r-pumac22": {
      kind: "practice", slug: "2022-pumac-division-a-algebra-3",
      hints: [String.raw`On each edge of the square $|x|+|y|=2\pi$, which multiples of $\pi$ does $x^2-y$ take, and how often each?`],
      answer: "52", prompt: "Enter the number.",
      solution: String.raw`The first equation says $x^2-y=k\pi$ for an integer $k$. Both equations are unchanged when $x$ is replaced by $-x$, so we count the solutions with $x>0$, double, and add those with $x=0$. For $x=0$ the points are $(0,\pm2\pi)$, where $x^2-y=\mp2\pi$: two solutions.

On the upper edge, $y=2\pi-x$ with $0<x\le2\pi$, $x^2-y=x^2+x-2\pi$ increases from just above $-2\pi$ to $4\pi^2\approx12.57\pi$, taking each value $k\pi$ with $-1\le k\le12$ once: $14$ solutions. On the lower edge, $y=x-2\pi$, $x^2-y=x^2-x+2\pi$ falls from just below $2\pi$ to $2\pi-\frac14$ at $x=\frac12$ and then rises to $4\pi^2$, taking each value $k\pi$ with $2\le k\le12$ once: $11$ solutions. The corner $(2\pi,0)$ gives $4\pi^2$, which is not a multiple of $\pi$ ($\pi$ is not rational). So there are $2\cdot25+2=52$ solutions.`
    },
    "r-amc23b": {
      kind: "practice", slug: "2023-amc-12b-20",
      hints: [String.raw`How does the distance from the start depend on the angle between the two jumps, and how is that angle distributed?`],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Measured from the first direction, the second is equally likely to be any angle, so the angle $\varphi$ between the two directions is equally likely to be anywhere in $[0,\pi]$. The final distance $d$ satisfies $d^2=2^2+2^2+2\cdot2\cdot2\cos\varphi=8+8\cos\varphi$ (law of cosines; the triangle's angle at the turning point is $\pi-\varphi$). So $d<1$ exactly when $\cos\varphi<-\frac78$, that is $\varphi>\pi-\arccos\frac78$, with probability $\frac1\pi\arccos\frac78$. To match the choices, let $\beta=\arcsin\frac14$: $\cos2\beta=1-2\sin^2\beta=\frac78$ and $2\beta$ lies in $[0,\pi]$, so $\arccos\frac78=2\arcsin\frac14$. The probability is $\dfrac{2\arcsin\frac14}\pi$: (E).`
    },
    "rp-atan": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\arctan x+\arctan\dfrac{1-x}{1+x}=\dfrac\pi4$ for every $x>-1$.`,
      solution: String.raw`Let $b=\frac{1-x}{1+x}$. Multiplying by $1+x>0$, the inequality $xb<1$ says $x-x^2<1+x$, that is $x^2+1>0$, which is true. So {{ref:thm-atan}} applies with $k=0$:
$$\frac{x+b}{1-xb}=\frac{x(1+x)+1-x}{(1+x)-x(1-x)}=\frac{x^2+1}{x^2+1}=1,$$
and the sum is $\arctan1=\frac\pi4$. $\square$`
    },
    "rp-arcsin2": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $2\arcsin x=\arccos\left(1-2x^2\right)$ for $0\le x\le1$, and show by an example that it fails for some negative $x$.`,
      solution: String.raw`Let $\theta=\arcsin x$, which lies in $\left[0,\frac\pi2\right]$ because $x\ge0$. Then $2\theta$ lies in $[0,\pi]$ and $\cos2\theta=1-2\sin^2\theta=1-2x^2$ (A2.17.1). The only angle in $[0,\pi]$ with cosine $1-2x^2$ is $\arccos\left(1-2x^2\right)$, so $2\theta=\arccos\left(1-2x^2\right)$.

For $x=-\frac12$ the left side is $2\left(-\frac\pi6\right)=-\frac\pi3$, which is negative, while $\arccos\frac12=\frac\pi3$. The proof breaks where $2\theta$ leaves $[0,\pi]$; for $-1\le x\le0$ the same argument gives $-2\arcsin x=\arccos\left(1-2x^2\right)$. $\square$`
    },
    "ch-amc09": {
      kind: "practice", slug: "2009-amc-12b-24",
      hints: [String.raw`What is $\cos^{-1}(\cos x)$ for $x$ in $[0,\pi]$? Which values can the left side take?`, String.raw`On $\left[0,\frac\pi2\right]$, what is $\sin^{-1}(\sin6x)$ on each piece of the zigzag in {{ref:fig:saw}}?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x$ in $[0,\pi]$, $\cos^{-1}(\cos x)=x$. The left side lies in $\left[-\frac\pi2,\frac\pi2\right]$, so $x\le\frac\pi2$. Put $u=6x$, in $[0,3\pi]$. By the zigzag formula (A2.19.1), $\sin^{-1}(\sin u)$ is $u$ on $\left[0,\frac\pi2\right]$, $\pi-u$ on $\left[\frac\pi2,\frac{3\pi}2\right]$, $u-2\pi$ on $\left[\frac{3\pi}2,\frac{5\pi}2\right]$ and $3\pi-u$ on $\left[\frac{5\pi}2,3\pi\right]$. Setting each equal to $x=\frac u6$: $u=\frac u6$ gives $u=0$; $\pi-u=\frac u6$ gives $u=\frac{6\pi}7$; $u-2\pi=\frac u6$ gives $u=\frac{12\pi}5$; $3\pi-u=\frac u6$ gives $u=\frac{18\pi}7$. Each lies in its own piece, so there are four solutions, $x=0,\frac\pi7,\frac{2\pi}5,\frac{3\pi}7$: (B).`
    },
    "ch-amc14": {
      kind: "practice", slug: "2014-amc-12b-25",
      hints: [String.raw`What is $\cos4x-1$ in terms of $\cos2x$, and what is left of the equation?`, String.raw`When is a product of two cosines equal to $1$?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $\cos4x-1=2\cos^22x-2$, the equation becomes $\cos2x\cos\frac{2014\pi^2}x=1$. Each factor has absolute value at most $1$, so both equal $1$ or both equal $-1$. Then $\cos2x=\pm1$ means $2x=m\pi$, $x=\frac{m\pi}2$ with $m$ a positive integer, and $\cos\frac{4028\pi}m$ must equal $\cos m\pi=(-1)^m$. So $\frac{4028}m=n$ is an integer with $(-1)^n=(-1)^m$. As $mn=4028$ is even, $m$ and $n$ are both even: $m=2m'$, $n=2n'$, $m'n'=1007=19\cdot53$. So $x=m'\pi$ with $m'$ in $\{1,19,53,1007\}$, and the sum is $1080\pi$: (D).`
    },
    "ch-aime06": {
      kind: "practice", slug: "2006-aime-i-12",
      hints: [String.raw`Is $2\cos4x\cos x$ related to the other two cosines in the equation?`, String.raw`If $a^3+b^3=(a+b)^3$, what can you say about $a$, $b$ and $a+b$?`],
      answer: "906", prompt: "Enter the sum.",
      solution: String.raw`By the product-to-sum formulas (A2.17.5), $2\cos4x\cos x=\cos5x+\cos3x$, so with $a=\cos3x$ and $b=\cos5x$ the equation is $a^3+b^3=(a+b)^3$, that is $3ab(a+b)=0$. So $\cos3x=0$, $\cos5x=0$ or $\cos4x\cos x=0$. In degrees, for $100<x<200$: $\cos3x=0$ gives $x=30+60k$, that is $150$; $\cos5x=0$ gives $x=18+36k$, that is $126$, $162$, $198$; $\cos4x=0$ gives $x=22.5+45k$, that is $112.5$, $157.5$; $\cos x=0$ gives none. The six values are different, and their sum is $906$.`
    },
    "ch-aime03": {
      kind: "practice", slug: "2003-aime-i-11",
      hints: [String.raw`Which of the three numbers can be too long to be a side? What does that inequality say in terms of $2x$?`, String.raw`For $x<45^\circ$, when is $\cos2x$ at least $\frac12\sin2x$?`],
      answer: "92", prompt: "Enter $m+n$.",
      solution: String.raw`Since $\sin^2x+\cos^2x=1>\frac12\ge\sin x\cos x$, the triangle fails only if $\cos^2x\ge\sin^2x+\sin x\cos x$ or $\sin^2x\ge\cos^2x+\sin x\cos x$. The first says $\cos2x\ge\frac12\sin2x$. For $45^\circ\le x<90^\circ$ it is false, since $\cos2x\le0<\sin2x$; for $0^\circ<x<45^\circ$, $\cos2x>0$ and it says $\tan2x\le2$, that is $x\le\frac12\arctan2$. The second is the first with $x$ replaced by $90^\circ-x$, which swaps the sine and the cosine, so it holds exactly for $x\ge90^\circ-\frac12\arctan2$. The two ranges do not overlap and have total length $\arctan2$ degrees, so $p=\frac d{90}$ with $d$ the number of degrees in $\arctan2$. Then $m=2$, $n=90$ and $m+n=92$.`
    },
    "ch-arml09": {
      kind: "practice", slug: "2009-arml-individual-10",
      hints: [String.raw`With $\alpha=\tan^{-1}x$ and $\beta=\tan^{-1}3x$, what does the equation say about $3\alpha$ and $2\beta$?`, String.raw`How many values of $x^2$ does that relation allow? Which of them fits the sizes of the angles?`],
      answer: "(15-8sqrt(3))/33", prompt: "Enter the exact value.",
      solution: String.raw`The left side increases with $x$ and is $0$ at $x=0$, so there is exactly one solution, and it is positive. With $\alpha=\tan^{-1}x$ and $\beta=\tan^{-1}3x$ in $\left(0,\frac\pi2\right)$, the equation says $3\alpha=\frac\pi2-2\beta$, so $\tan3\alpha=\cot2\beta$. By the double- and triple-angle formulas (A2.17.1, A2.17.3),
$$\begin{gathered}\frac{3x-x^3}{1-3x^2}=\frac{1-9x^2}{6x},\\ \text{so}\quad33x^4-30x^2+1=0,\qquad x^2=\frac{15\pm8\sqrt3}{33}.\end{gathered}$$
Taking tangents can add a root. If $x^2=\frac{15+8\sqrt3}{33}\approx0.87$, then $x>\frac1{\sqrt3}$, so $\alpha>\frac\pi6$ and $\beta>\frac\pi3$, and the left side is more than $6\cdot\frac\pi6+4\cdot\frac\pi3>\pi$. So $x^2=\frac{15-8\sqrt3}{33}$.`
    },
    "ch-bmt20": {
      kind: "practice", slug: "2020-bmt-algebra-10",
      hints: [String.raw`Can $a^2-4a+5$ and $4a^2-8a+5$ be written as sums of two squares? What does the fraction then measure?`, String.raw`How are the vectors of consecutive terms related, and what does the sum become?`],
      answer: "157", prompt: "Enter the integer answer.",
      solution: String.raw`With $a=a_k$, $a^2-4a+5=(a-2)^2+1$, $4a^2-8a+5=(2a-2)^2+1$ and $(a-2)(2a-2)+1=2a^2-6a+5$. So the $k$th term is the angle between the vectors $(a_k-2,1)$ and $(2a_k-2,1)=(a_{k+1}-2,1)$ (A2.19.5). The vector $(p,1)$ has a direction $\delta(p)$ in $(0,\pi)$ with $\cot\delta(p)=p$, and $\delta$ decreases as $p$ increases; so the angle between the two vectors is $\delta(a_k-2)-\delta(a_{k+1}-2)$. The sum of the first $N$ terms collapses to $\delta(0)-\delta\left(2^{N+1}-2\right)=\frac\pi2-\arctan\frac1{2^{N+1}-2}$, which approaches $\frac\pi2$. So $S=\frac\pi2$, $100S=50\pi\approx157.08$, and $\lfloor100S\rfloor=157$.`
    }
  },
  review: { title: "Review Problems", items: ["r-arccos", "r-tan3", "r-col08", "r-smt22", "r-hmmt08", "r-amc21s", "r-amc07", "r-bmt25", "r-pumac22", "r-amc23b", "rp-atan", "rp-arcsin2"] },
  challenge: { title: "Challenge Problems", items: ["ch-bmt20", "ch-amc09", "ch-aime03", "ch-amc14", "ch-arml09", "ch-aime06"] },
  marks: { hard: ["p-hmmt01", "ch-arml09", "ch-aime06"], veryHard: ["ch-amc14"] }
};
