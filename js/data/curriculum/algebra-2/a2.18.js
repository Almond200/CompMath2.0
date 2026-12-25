// New curriculum, Algebra II, Chapter A2.18: Trigonometric Functions, Graphs and Equations (algebra-2/A2.18).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.18.md (batch plan:
// curriculum/batches/B12-trigonometry-ii-complex-matrices.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_18.py; the figures by figures/a2_18.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.18"] = {
  title: "Trigonometric Functions, Graphs and Equations",
  opening: {
    body: String.raw`A Ferris wheel of radius $20$ m turns at a steady rate, once every $8$ minutes, and its center is $22$ m above the ground. A car starts at the bottom. After $t$ minutes the wheel has turned through the angle $\frac{2\pi t}8=\frac{\pi t}4$, so the car is $20\cos\frac{\pi t}4$ below the center (A2.16.2), and its height is
$$h(t)=22-20\cos\frac{\pi t}4.$$
For how long during each turn is the car more than $32$ m above the ground?

{{item:open-first}}

The car passes $32$ m going up at $t=\frac83$ and, by the symmetry of the turn, going down at $t=8-\frac83=\frac{16}3$. Between those times it is higher, so it spends $\frac{16}3-\frac83=\frac83$ minutes, a third of each turn, above $32$ m. The question was really about the graph of $h$: where it lies above the line $h=32$.

Chapters A2.16 and A2.17 asked for values, identities and extremes over all angles. This chapter looks at the trigonometric functions as functions. Section A2.18.1 reads the graphs of sine, cosine and tangent off the unit circle and proves $\sin x<x<\tan x$. Section A2.18.2 stretches and shifts them into $A\sin(\omega x+\varphi)+C$. Section A2.18.3 counts the solutions of an equation by comparing two graphs. Section A2.18.4 finds extremes when the angle, or the value of $\sin x$ or $\cos x$, is restricted. Section A2.18.5 (optional) models periodic motion, and Section A2.18.6 draws cotangent, secant and cosecant. Naming every solution of an equation exactly, with the inverse functions, comes in Chapter A2.19.

### What you need

- The functions of any angle in radians, the reduction formulas and the sum and difference formulas (A2.16).
- The auxiliary angle and the double- and triple-angle formulas (A2.17).
- Periodic, odd and even functions (A2.5); graphs and their shifts and stretches (A1.6, A2.6).
- Logarithms (A2.3–A2.4) and AM–GM (A2.11).`
  },
  sections: {
    "A2.18.1": {
      body: String.raw`Let the point $P$ move around the unit circle, starting at $(1,0)$, and let $x$ be the angle it has turned through, in radians. Then $\sin x$ is the height of $P$ and $\cos x$ its first coordinate (A2.16.2). As $x$ runs from $0$ to $\frac\pi2$ the height rises from $0$ to $1$; it falls back to $0$ at $\pi$, to $-1$ at $\frac{3\pi}2$, and returns to $0$ at $2\pi$, when $P$ is back where it started. Plotting the height against $x$ gives the sine graph, and the first coordinate gives the cosine graph ({{ref:fig:sincos}}).

{{fig:sincos}}

:::theorem thm-graph | The graphs of sine, cosine and tangent | ; graphs of the trigonometric functions
Let $k$ be any integer.
- __Sine__ is defined for all $x$, with values in $[-1,1]$, period $2\pi$, and $\sin(-x)=-\sin x$. Its zeros are the numbers $k\pi$; it equals $1$ exactly at $\frac\pi2+2k\pi$ and $-1$ exactly at $-\frac\pi2+2k\pi$. It increases on $\left[-\frac\pi2+2k\pi,\frac\pi2+2k\pi\right]$ and decreases on $\left[\frac\pi2+2k\pi,\frac{3\pi}2+2k\pi\right]$.
- __Cosine__ satisfies $\cos x=\sin\left(x+\frac\pi2\right)$, so its graph is the sine graph moved left by $\frac\pi2$. It is even, its zeros are $\frac\pi2+k\pi$, it equals $1$ exactly at $2k\pi$ and $-1$ exactly at $\pi+2k\pi$, and it decreases on $[2k\pi,\pi+2k\pi]$.
- __Tangent__ is defined except at $\frac\pi2+k\pi$, takes every real value, has period $\pi$, is odd, has zeros $k\pi$, and increases on each interval $\left(-\frac\pi2+k\pi,\frac\pi2+k\pi\right)$.
:::

__Proof.__ The period, the parity and the shift come from the reduction formulas (A2.16.3). The height of $P$ is $0$ exactly at $(\pm1,0)$, $1$ exactly at $(0,1)$ and $-1$ exactly at $(0,-1)$. For $-\frac\pi2\le a<b\le\frac\pi2$, Section A2.17.5 gives
$$\sin b-\sin a=2\cos\frac{a+b}2\sin\frac{b-a}2>0,$$
since $\frac{a+b}2$ lies strictly between $-\frac\pi2$ and $\frac\pi2$ and $0<\frac{b-a}2\le\frac\pi2$. So sine increases on $\left[-\frac\pi2,\frac\pi2\right]$; it decreases on $\left[\frac\pi2,\frac{3\pi}2\right]$ because $\sin(\pi-x)=\sin x$ reflects that interval onto the first. The cosine statements follow from the shift. For $-\frac\pi2<a<b<\frac\pi2$, both cosines are positive and
$$\tan b-\tan a=\frac{\sin(b-a)}{\cos a\cos b}>0.$$
Finally, for any real $m$ the line $y=mx$ through the origin meets the right half of the unit circle at a point $P$ whose angle $x$ lies in $\left(-\frac\pi2,\frac\pi2\right)$, and $\tan x=m$. $\square$

{{fig:tan}}

Near an excluded point $\frac\pi2+k\pi$ the cosine is close to $0$ and the sine close to $\pm1$, so $|\tan x|$ is as large as we like: the vertical lines $x=\frac\pi2+k\pi$ are __asymptotes__ of the graph ({{ref:fig:tan}}).

One comparison is used throughout the chapter: near $0$, $\sin x$ is close to $x$, and never larger.

:::theorem thm-sinx | Sine, angle and tangent | ; sin x < x < tan x
For $0<x<\frac\pi2$,
$$\sin x<x<\tan x.$$
Hence $|\sin x|\le|x|$ for every real $x$, with equality only at $x=0$.
:::

__Proof.__ Let $O$ be the center of the unit circle, $A=(1,0)$, $P$ the point at angle $x$, and $T$ the point where the ray $OP$ meets the tangent line at $A$ ({{ref:fig:ineq}}). The triangle $OAP$ lies inside the sector $OAP$, which lies inside the triangle $OAT$. Their areas are $\frac12\cdot1\cdot\sin x$, $\frac x2$ (A2.16.1) and $\frac12\cdot1\cdot\tan x$, so $\sin x<x<\tan x$. If $|x|\ge\frac\pi2$, then $|\sin x|\le1<|x|$; and $\sin(-x)=-\sin x$ handles negative $x$. $\square$

{{fig:ineq}}

{{item:c-zero}}

{{item:ex-ahsme99}}

{{item:ex-lehigh11}}

### Practice

{{item:p-zeros}}

{{item:p-cross}}

{{item:pp-cos}}`
    },
    "A2.18.2": {
      body: String.raw`The height of the Ferris wheel car was a cosine stretched and shifted. Every such function can be read off the sine graph.

:::theorem thm-sinus | Amplitude, period and phase | ; sinusoid, amplitude, period
Let $A\ne0$ and $\omega>0$, and let $f(x)=A\sin(\omega x+\varphi)+C$. Then
- the values of $f$ fill the interval $[C-|A|,C+|A|]$;
- the least positive period of $f$ is $\dfrac{2\pi}\omega$;
- one period starts at $x=-\dfrac\varphi\omega$, where $\omega x+\varphi=0$.
:::

The line $y=C$ is the __midline__, $|A|$ the __amplitude__ and $\frac{2\pi}\omega$ the __period__; $-\frac\varphi\omega$ is the __phase shift__. A cosine needs no separate theorem, since $\cos u=\sin\left(u+\frac\pi2\right)$, and a negative $\omega$ can be made positive with $\sin(-u)=-\sin u$.

__Proof.__ Put $u=\omega x+\varphi$. As $x$ runs over all reals so does $u$, and $\sin u$ fills $[-1,1]$; multiplying by $A$ and adding $C$ gives the range. A number $p>0$ is a period of $f$ exactly when $\sin(u+\omega p)=\sin u$ for every $u$. That holds when $\omega p$ is a multiple of $2\pi$; conversely, at $u=\frac\pi2$ it says $\sin\left(\frac\pi2+\omega p\right)=1$, so $\omega p$ is a multiple of $2\pi$ (A2.18.1). The least such $p$ is $\frac{2\pi}\omega$. $\square$

{{fig:sinus}}

{{ref:fig:sinus}} shows $y=3\sin\left(2x-\frac\pi3\right)+1$: the midline is $y=1$, the range $[-2,4]$, the period $\pi$, and a period starts at $x=\frac\pi6$. Read backwards, a graph gives its parameters: the amplitude is half the distance from the highest to the lowest value, the midline is halfway between them, and a maximum and the next minimum are half a period apart.

Sums and products of periodic functions are periodic when the periods fit together.

:::theorem thm-commonp | A common period | ; common period
If $f$ has period $p$, $g$ has period $q$, and $L$ is a common multiple of $p$ and $q$ (that is, $L=mp=nq$ for positive integers $m$ and $n$), then $f+g$, $f-g$ and $fg$ have period $L$.
:::

__Proof.__ $f(x+L)=f(x+mp)=f(x)$ and $g(x+L)=g(x)$ for all $x$ (A2.5). $\square$

The theorem gives a period, not always the least one: $\sin x$ and $\sin x\cos x=\frac12\sin2x$ have periods $2\pi$ and $\pi$, while $|\sin x|+|\cos x|$ has the smaller period $\frac\pi2$ (Review).

{{item:c-amp}}

{{item:c-shift}}

{{item:ex-recover}}

{{item:ex-utah10}}

### Practice

{{item:p-utah19}}

{{item:p-max3}}

{{item:p-data}}

{{item:p-per}}`
    },
    "A2.18.3": {
      body: String.raw`How many real numbers satisfy $\sin x=\frac x{10}$? No algebra isolates $x$. But the solutions are the first coordinates of the points where the graph of $y=\sin x$ meets the line $y=\frac x{10}$ ({{ref:fig:count}}), and those can be counted.

{{fig:count}}

The count rests on two facts about graphs, which we use without proof (both are proved in calculus).

- __No breaks.__ Each function in this chapter, built from polynomials, roots, exponentials, logarithms, sine, cosine and tangent by arithmetic and composition, has a graph without breaks on every interval inside its domain. So if $h$ is such a function on $[a,b]$ and $h(a)$, $h(b)$ have opposite signs, then $h(x)=0$ somewhere between $a$ and $b$.
- __Arches bend one way.__ Between consecutive zeros the sine graph is an arch. Above the axis it bends downward, below the axis upward. A line, or a graph that bends the opposite way to the arch (such as an upward parabola against an arch above the axis), meets one arch in at most two points.

:::lemma lem-mono | One rises, one falls | ; monotone pieces
If $f$ increases and $g$ decreases on an interval (or one of them is constant), then $f(x)=g(x)$ has at most one solution there.
:::

__Proof.__ $f-g$ increases strictly, so it takes the value $0$ at most once. $\square$

To count the solutions of $f(x)=g(x)$:

1. __Bound.__ Use the ranges ($|\sin x|\le1$, for instance) to find an interval outside which there are no solutions.
2. __Cut.__ Split that interval into pieces on which {{ref:lem-mono}} applies, or arches on which the second fact applies.
3. __Count.__ On each piece, the signs of $f-g$ at the ends (and, on an arch, at its top) give the number of crossings: at least one at each change of sign, by the first fact, and at most one, or two, by {{ref:lem-mono}} or the second fact.
4. __Check the joins.__ A solution at the end of a piece must be counted once.

On the line $y=\frac x{10}$: solutions have $|x|\le10$; for $0<x\le10$ the sine is positive on the arches $(0,\pi)$ and $(2\pi,3\pi)$, and the line, which stays below $1$, crosses the first once after the origin and the second twice. With the mirror images and $x=0$ there are $1+2\cdot3=7$ solutions.

{{item:c-count}}

{{item:ex-ahsme81}}

{{item:ex-amc20}}

{{item:ex-utah36}}

### Practice

{{item:p-hmmt98}}

{{item:p-col04}}

{{item:p-cosabs}}

{{item:p-negline}}`
    },
    "A2.18.4": {
      body: String.raw`Section A2.17.6 found the extremes of $a\sin x+b\cos x$ over all $x$. Two things change that answer: a restriction on the angle, and an expression with more than one frequency. In both, the method is to write the expression in one quantity $t$ (such as $\sin x$, $\cos x$, $\tan x$ or $\sin x+\cos x$) and find exactly which values $t$ can take.

- If $x$ runs over all reals, $\sin x$ and $\cos x$ fill $[-1,1]$, $\tan x$ fills all reals and $\sin x+\cos x=\sqrt2\sin\left(x+\frac\pi4\right)$ fills $\left[-\sqrt2,\sqrt2\right]$.
- If $x$ is restricted, the graph gives the values: for $0\le x\le\frac\pi3$, $\tan x$ fills $\left[0,\sqrt3\right]$ because tangent increases there; for $0<x<\pi$, $\sin x$ fills $(0,1]$.

Then the problem is about a function of $t$ on an interval: a quadratic (A2.6), an AM–GM bound (A2.11), or a function whose monotone pieces are known. An expression in $\sin2x$ and $\cos x$, or in $\sin x$ and $\sin2x$, is brought to one quantity with the double-angle formulas.

{{item:c-opt}}

{{item:ex-col20}}

{{item:ex-mult}}

### Practice

{{item:p-max}}

{{item:p-2pow}}

{{item:p-col19}}

{{item:p-amc22}}`
    },
    "A2.18.5": {
      body: String.raw`Anything that repeats at a steady rate, a wheel, a tide, a spring, is modeled by a sinusoid $A\sin(\omega t+\varphi)+C$ or $A\cos(\omega t+\varphi)+C$. To build the model from a description:

1. The midline $C$ and amplitude $|A|$ come from the highest and lowest values: $C$ is their average and $|A|$ half their difference.
2. The period $T$ gives $\omega=\frac{2\pi}T$.
3. One known moment fixes the phase. If the motion starts at its lowest point, $-|A|\cos\omega t+C$ needs no phase at all; at its highest, $|A|\cos\omega t+C$; at the midline going up, $|A|\sin\omega t+C$.

Questions about a threshold ("how long is the water deeper than $10$ m?") become questions about where a sine or cosine is above a value $s$, and the unit circle answers them for one period: for instance $\cos u<-\frac12$ exactly for $u$ in $\left(\frac{2\pi}3,\frac{4\pi}3\right)$, a third of each period. A whole number of periods repeats that answer, and the rest is counted piece by piece.

To read a formula such as $y=3\sin\left(2x-\frac\pi3\right)+1$, factor the frequency out of the argument: $2x-\frac\pi3=2\left(x-\frac\pi6\right)$, so the graph is $y=3\sin2x+1$ moved right by $\frac\pi6$, not by $\frac\pi3$.

{{item:c-peak}}

{{item:ex-wheel}}

### Practice

{{item:p-thresh}}

{{item:p-spring}}

{{item:p-tide}}`
    },
    "A2.18.6": {
      body: String.raw`The other three functions are reciprocals and quotients:
$$\cot x=\frac{\cos x}{\sin x},\qquad\sec x=\frac1{\cos x},\qquad\csc x=\frac1{\sin x}.$$
Each graph is drawn from the graph it comes from. Mark first where the denominator is $0$: those are the asymptotes. Then the sign is the sign of the original function, and where the original is small the reciprocal is large.

:::theorem thm-recip | Cotangent, secant and cosecant | ; reciprocal trigonometric functions
Let $k$ be any integer.
- __Cotangent__ is defined except at $k\pi$, takes every real value, has period $\pi$, is odd, and decreases on each interval $(k\pi,(k+1)\pi)$; in fact $\cot x=-\tan\left(x-\frac\pi2\right)$.
- __Secant__ is defined except at $\frac\pi2+k\pi$, is even, has period $2\pi$, and $|\sec x|\ge1$, with $\sec x=1$ exactly at $2k\pi$ and $-1$ exactly at $\pi+2k\pi$.
- __Cosecant__ is defined except at $k\pi$, is odd, has period $2\pi$, and $|\csc x|\ge1$, with $\csc x=1$ exactly at $\frac\pi2+2k\pi$ and $-1$ exactly at $-\frac\pi2+2k\pi$.
:::

__Proof.__ $-\tan\left(x-\frac\pi2\right)=-\dfrac{\sin\left(x-\frac\pi2\right)}{\cos\left(x-\frac\pi2\right)}=\dfrac{\cos x}{\sin x}$ by the reduction formulas, so the cotangent graph is the tangent graph moved right by $\frac\pi2$ and reflected in the axis; the statements follow from {{ref:thm-graph}}. Since $|\cos x|\le1$ and $|\sin x|\le1$, their reciprocals have absolute value at least $1$, with equality exactly where the original is $\pm1$. Periods and parity carry over from cosine and sine. $\square$

{{fig:recip}}

{{ref:fig:recip}} shows the cosecant with the sine. So the secant and cosecant never take values strictly between $-1$ and $1$: their range is in two pieces, $(-\infty,-1]$ and $[1,\infty)$. A formula that mixes these functions is defined only where every piece is defined. Its domain can be smaller than it looks after simplifying, and the period must respect that domain too.

One more comparison counts the solutions of $\tan x=x+c$. On a branch of the tangent, the tangent rises faster than any line of slope $1$.

:::theorem thm-tanline | Tangent against a line | ; tan x - x increasing
If $a<b$ lie in the same interval $\left(-\frac\pi2+k\pi,\frac\pi2+k\pi\right)$, then $\tan b-\tan a>b-a$. So $\tan x-x$ increases on each branch, and for every real $c$ the equation $\tan x=x+c$ has exactly one solution on each branch.
:::

__Proof.__ Let $d=b-a$, so $0<d<\pi$. The cosines of $a$ and $b$ have the same sign, so
$$\begin{aligned}0<\cos a\cos b&=\frac{\cos d+\cos(a+b)}2\\ &\le\frac{1+\cos d}2=\cos^2\frac d2,\end{aligned}$$
and
$$\begin{aligned}\tan b-\tan a&=\frac{\sin d}{\cos a\cos b}\\ &\ge\frac{2\sin\frac d2\cos\frac d2}{\cos^2\frac d2}=2\tan\frac d2>d\end{aligned}$$
by {{ref:thm-sinx}}. On a branch, $\tan x-x-c$ is therefore increasing; it is negative near the left end, where $\tan x$ is very negative, and positive near the right end, so it is zero exactly once. $\square$

{{item:c-asym}}

{{item:ex-hmmt12}}

{{item:ex-utah18}}

### Practice

{{item:p-csc}}

{{item:p-undef}}

{{item:p-smt23}}

{{item:p-cot}}

{{item:p-amc17}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The unit circle drew all six graphs: sine and cosine from the coordinates of a turning point, tangent from the slope of its radius, the other three as reciprocals. Shifts and stretches turned them into the sinusoids of periodic motion; comparing two graphs piece by piece counted solutions; and a restriction on the angle became a restriction on the value of $\sin x$, $\cos x$ or $\tan x$.

### Signals to look for

- How many solutions on an interval: draw both sides and count the crossings, one period at a time.
- $A\sin(\omega x+\varphi)+C$: amplitude $\lvert A\rvert$, period $\frac{2\pi}{\lvert\omega\rvert}$, midline $y=C$, and the graph of $\sin\omega x$ shifted by $-\frac\varphi\omega$.
- An expression on a restricted interval: find the interval the inner angle runs over, then read the range there.
- An expression that is a function of one quantity, such as $\sin x$, $\tan x$ or $\sin x+\cos x$: substitute $t$ and keep the interval $t$ fills.
- A periodic model (a wheel, a tide): the midline is the average of the extremes, and the amplitude half their difference.
- A sum or product of periodic functions: a common multiple of the periods is a period, though not always the least one.
- Comparing $\sin x$, $x$ and $\tan x$ for small $x$: $\sin x<x<\tan x$.
- Secant, cosecant and cotangent: asymptotes where the reciprocal function is $0$.

### Where this goes next

Counting the solutions of $\sin x=\frac13$ on an interval did not name them. Chapter A2.19 does: it restricts each function to an interval where it is one-to-one, defines $\arcsin$, $\arccos$ and $\arctan$, and writes the complete solution of every elementary trigonometric equation. Chapter A2.20 represents the turning point as the complex number $\cos x+i\sin x$. Geometry II traces curves by their parameter (G2.10) and in polar coordinates (G2.11).

### Reference cards

- [[piecewise-graph-counting]] Counting solutions by comparing two graphs piece by piece.
- [[harmonic-addition]] The amplitude and phase of the sinusoid $a\sin x+b\cos x$.
- [[common-angle-values]] The values at multiples of $\frac\pi6$ and $\frac\pi4$ that place a graph's key points.`
  },
  items: {
    "open-first": {
      kind: "checkpoint",
      q: String.raw`When does the car first reach a height of $32$ m? Give $t$ in minutes.`,
      answer: "8/3",
      solution: String.raw`$22-20\cos\frac{\pi t}4=32$ gives $\cos\frac{\pi t}4=-\frac12$. The cosine first equals $-\frac12$ at the angle $\frac{2\pi}3$, so $\frac{\pi t}4=\frac{2\pi}3$ and $t=\frac83$.`
    },
    "c-zero": {
      kind: "checkpoint",
      q: String.raw`How many zeros does $\sin x$ have in the interval $[-10,10]$?`,
      answer: "7",
      solution: String.raw`The zeros are $k\pi$, and $|k\pi|\le10$ exactly for $k=-3,\dots,3$, since $3\pi\approx9.42$ and $4\pi\approx12.6$. That is $7$ zeros.`
    },
    "ex-ahsme99": {
      kind: "example", slug: "1999-ahsme-18",
      title: "Infinitely many zeros in a bounded interval",
      solution: String.raw`Put $u=\log x$. As $x$ runs over $(0,1)$, $u$ runs over all negative numbers, each exactly once, since the logarithm increases (A2.3). So the zeros of $f$ in $(0,1)$ correspond to the negative zeros of $\cos u$, which are $u=-\frac\pi2-k\pi$ for $k=0,1,2,\dots$ (A2.18.1). There are infinitely many: (E). They crowd toward $x=0$, where $u$ runs off to $-\infty$.`
    },
    "ex-lehigh11": {
      kind: "example", slug: "2011-lehigh-math-contest-23",
      title: "Comparing with sin x < x",
      solution: String.raw`Let $s=\sin0.01$. By {{ref:thm-sinx}}, $0<s<0.01$, so $B=s^3<s^2=A$. Also $C=\sin s<s$ and $D=\sin C<C$.

It remains to place $D$ against $A$. From $x<\tan x$ we get $\sin x>x\cos x$ for $0<x<\frac\pi2$, and $\cos x=1-2\sin^2\frac x2\ge1-\frac{x^2}2$ because $\sin\frac x2\le\frac x2$. So $\sin x>x\left(1-\frac{x^2}2\right)$ for small positive $x$. Then
$$\begin{gathered}C>s\left(1-\frac{s^2}2\right)>\frac s2,\\ D>C\left(1-\frac{C^2}2\right)>\frac C2>\frac s4.\end{gathered}$$
Since $s<0.01$, $\frac s4>s^2=A$. The order from smallest to largest is $B,A,D,C$.`
    },
    "p-zeros": {
      kind: "practice",
      problem: String.raw`How many zeros does $f(x)=\sin\left(\pi x^2\right)$ have in the interval $[0,4]$?`,
      answer: "17", prompt: "Enter the number.",
      solution: String.raw`$\sin\left(\pi x^2\right)=0$ exactly when $\pi x^2=k\pi$ for an integer $k$, that is, $x^2=k$. For $0\le x\le4$ this means $k=0,1,\dots,16$, each giving one $x=\sqrt k$: $17$ zeros.`
    },
    "p-cross": {
      kind: "practice",
      problem: String.raw`How many solutions does $\sin x=\cos x$ have in the interval $[0,10]$?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`Where $\cos x=0$, $\sin x=\pm1\ne0$, so no solution has $\cos x=0$ and we may divide: $\tan x=1$. Tangent increases on each branch and has period $\pi$, so it equals $1$ exactly at $\frac\pi4+k\pi$. In $[0,10]$ these are $\frac\pi4$, $\frac{5\pi}4$ and $\frac{9\pi}4\approx7.07$; the next, $\frac{13\pi}4\approx10.2$, is too large. So there are $3$.`
    },
    "pp-cos": {
      kind: "practice", proof: true,
      hints: [String.raw`Can $\sin(\cos x)$ be written as a cosine too? On which interval does cosine decrease?`],
      problem: String.raw`Prove that $\cos(\sin x)>\sin(\cos x)$ for every real $x$.`,
      solution: String.raw`Since cosine is even, $\cos(\sin x)=\cos|\sin x|$, and $\sin(\cos x)=\cos\left(\frac\pi2-\cos x\right)$. Both $|\sin x|$ and $\frac\pi2-\cos x$ lie in $[0,\pi]$: the first in $[0,1]$, the second in $\left[\frac\pi2-1,\frac\pi2+1\right]$. Cosine decreases on $[0,\pi]$ ({{ref:thm-graph}}), so it suffices to show $|\sin x|<\frac\pi2-\cos x$, that is, $|\sin x|+\cos x<\frac\pi2$. Written as a single sine (A2.17.6), $|\sin x|+\cos x\le\sqrt2$, and $\sqrt2<1.42<\frac\pi2$. $\square$`
    },
    "c-amp": {
      kind: "checkpoint",
      q: String.raw`What is the least positive period of $y=-2\cos\frac{\pi x}4+1$?`,
      answer: "8",
      solution: String.raw`Here $\omega=\frac\pi4$, so the period is $\frac{2\pi}{\pi/4}=8$. The sign of the amplitude and the shift $+1$ do not change it.`
    },
    "c-shift": {
      kind: "checkpoint",
      q: String.raw`How is the graph of $y=\sin\left(2x-\frac\pi3\right)$ obtained from the graph of $y=\sin2x$?`,
      choices: [String.raw`Shift it right by $\frac\pi3$`, String.raw`Shift it right by $\frac\pi6$`, String.raw`Shift it left by $\frac\pi3$`, String.raw`Shift it left by $\frac\pi6$`],
      answer: "B",
      solution: String.raw`Factor out $\omega$: $\sin\left(2x-\frac\pi3\right)=\sin\left(2\left(x-\frac\pi6\right)\right)$, so the new function takes at $x$ the value that $\sin2x$ took at $x-\frac\pi6$, and every point of the graph moves $\frac\pi6$ to the right ({{ref:fig:c-shift}}). That is the phase shift $-\frac\varphi\omega=\frac{\pi/3}2$ of {{ref:thm-sinus}}: the zero of $\sin2x$ at $x=0$ moves to $x=\frac\pi6$. Choice (A) is the tempting one: it reads the shift off the angle $2x-\frac\pi3$ without dividing by $\omega=2$, but the graph of $\sin2x$ moved right by $\frac\pi3$ is $\sin\left(2x-\frac{2\pi}3\right)$. Choices (C) and (D) take the minus sign to mean a move to the left.

{{fig:c-shift}}`
    },
    "ex-recover": {
      kind: "example",
      problem: String.raw`A function $y=A\sin(\omega x+\varphi)+C$, with $A>0$, $\omega>0$ and $0\le\varphi<2\pi$, has a maximum value $5$ at $x=\frac\pi6$, and its next minimum is $-1$, at $x=\frac{2\pi}3$. Find $A$, $\omega$, $\varphi$ and $C$.`,
      title: "Parameters from a graph",
      solution: String.raw`The midline is halfway between $5$ and $-1$, so $C=2$, and $A=\frac{5-(-1)}2=3$. A maximum and the next minimum are half a period apart, so the period is $2\left(\frac{2\pi}3-\frac\pi6\right)=\pi$ and $\omega=\frac{2\pi}\pi=2$. At the maximum, $2x+\varphi=\frac\pi2+2k\pi$; with $x=\frac\pi6$ this gives $\varphi=\frac\pi6+2k\pi$, so $\varphi=\frac\pi6$. The function is
$$y=3\sin\left(2x+\frac\pi6\right)+2.$$
Check: at $x=\frac{2\pi}3$, $2x+\frac\pi6=\frac{3\pi}2$ and $y=-3+2=-1$.`
    },
    "ex-utah10": {
      kind: "example", slug: "2010-utah-state-math-contest-senior-37",
      title: "Counting minima with the frequency",
      solution: String.raw`The factor $\frac14$ changes the height of the graph, not where its minima are. $\cos4x$ has period $\frac{2\pi}4=\frac\pi2$ and reaches its least value $-1$ exactly where $4x=\pi+2k\pi$, that is, $x=\frac\pi4+\frac{k\pi}2$. In $[0,4]$ these are $\frac\pi4\approx0.79$, $\frac{3\pi}4\approx2.36$ and $\frac{5\pi}4\approx3.93$; the next is $\frac{7\pi}4\approx5.5$. Between them the graph rises to a maximum and falls again, and the ends $x=0$ and $x=4$ are not minima (the graph falls away from $x=0$ and rises up to $x=4$). So there are $3$ local minima: (C).`
    },
    "p-utah19": {
      kind: "practice", slug: "2019-utah-state-math-contest-senior-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The midline is $16$ and the amplitude $|-20|=20$, so the range is $[-4,36]$ ({{ref:thm-sinus}}). The greatest height is $36$ feet: (d).`
    },
    "p-max3": {
      kind: "practice",
      problem: String.raw`How many times in $[0,2\pi]$ does $y=2\sin\left(3x-\frac\pi4\right)$ reach its greatest value?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`The greatest value $2$ occurs where $3x-\frac\pi4=\frac\pi2+2k\pi$, that is, $x=\frac\pi4+\frac{2k\pi}3$. In $[0,2\pi]$: $\frac\pi4$, $\frac{11\pi}{12}$ and $\frac{19\pi}{12}$; the next, $\frac{27\pi}{12}$, exceeds $2\pi$. So $3$ times.`
    },
    "p-data": {
      kind: "practice",
      problem: String.raw`A sinusoid has its greatest value $7$ at $x=1$, and its next least value is $-1$, at $x=4$. Find its value at $x=0$.`,
      answer: "5", prompt: "Enter the value.",
      solution: String.raw`The midline is $3$ and the amplitude $4$. A maximum and the next minimum are half a period apart, so the period is $6$ and $\omega=\frac{2\pi}6=\frac\pi3$. A cosine has its maximum where its argument is $0$, so the function is
$$y=4\cos\frac{\pi(x-1)}3+3.$$
At $x=0$: $4\cos\left(-\frac\pi3\right)+3=2+3=5$.`
    },
    "p-per": {
      kind: "practice",
      hints: [String.raw`If $p$ is a period of $f$, what about $f(-x)$? Which simpler functions built from $f$ then have the period $p$?`],
      problem: String.raw`Find the least positive period of $f(x)=\sin\frac{2x}3+\cos\frac x2$.`,
      answer: "12pi", prompt: "Enter the exact value.",
      solution: String.raw`The two terms have periods $\frac{2\pi}{2/3}=3\pi$ and $\frac{2\pi}{1/2}=4\pi$, so $12\pi$ is a period ({{ref:thm-commonp}}).

No smaller one works. If $p$ is a period of $f$, then $f(-x-p)=f(-x)$ for all $x$ as well, so $p$ is a period of both
$$\begin{gathered}f(x)+f(-x)=2\cos\frac x2,\\ f(x)-f(-x)=2\sin\frac{2x}3.\end{gathered}$$
By {{ref:thm-sinus}}, $p$ is then a multiple of $4\pi$ and of $3\pi$, hence of $12\pi$. The least period is $12\pi$.`
    },
    "c-count": {
      kind: "checkpoint",
      q: String.raw`How many solutions does $\sin x=\frac13$ have in the interval $[0,10\pi]$?`,
      answer: "10",
      solution: String.raw`In each period $[2k\pi,2k\pi+2\pi]$ the sine rises from $0$ to $1$ and falls to $-1$ and back, so it passes $\frac13$ exactly twice, both times on the arch above the axis. The interval $[0,10\pi]$ holds $5$ periods, and the ends are not solutions: $10$.`
    },
    "ex-ahsme81": {
      kind: "example", slug: "1981-ahsme-18",
      title: "A line against the sine wave",
      solution: String.raw`Since $|\sin x|\le1$, every solution has $|x|\le100$. Both sides are odd, so $x$ is a solution exactly when $-x$ is; $x=0$ is one, and we count the positive ones.

For $x>0$ the line is positive, so a solution needs $\sin x>0$: $x$ lies on an arch $(2k\pi,2k\pi+\pi)$. The arch with $k=15$ ends at $31\pi\approx97.4<100$, and the next starts at $32\pi\approx100.5$, beyond $100$. So the arches $k=0,1,\dots,15$ are the candidates.

- On $(2k\pi,2k\pi+\pi)$ with $k\ge1$, $\sin x-\frac x{100}$ is negative at both ends and positive at the top $2k\pi+\frac\pi2$ (there $\sin x=1>\frac x{100}$). It changes sign twice, and the line meets the arch at most twice: exactly $2$ solutions.
- On $(0,\pi)$ the line and the arch meet at the origin, and at $\pi$ the line is above. Near $0$, $\sin x>\frac x{100}$ (for instance at $\frac\pi2$), so there is one more crossing, and no other: that would make three points of the line on one arch.

That gives $1+2\cdot15=31$ positive solutions, as many negative ones, and $x=0$: $63$ in all, (C).`
    },
    "ex-amc20": {
      kind: "example", slug: "2020-amc-12a-9",
      title: "Branches of the tangent",
      solution: String.raw`On $[0,2\pi]$, $\frac x2$ runs over $[0,\pi]$, where cosine decreases: $\cos\frac x2$ falls from $1$ to $-1$. The left side $\tan2x$ has period $\frac\pi2$ and the asymptotes $x=\frac\pi4,\frac{3\pi}4,\frac{5\pi}4,\frac{7\pi}4$; on each piece between them it increases. By {{ref:lem-mono}}, each piece holds at most one solution.

- The three whole branches $\left(\frac\pi4,\frac{3\pi}4\right)$, $\left(\frac{3\pi}4,\frac{5\pi}4\right)$, $\left(\frac{5\pi}4,\frac{7\pi}4\right)$: $\tan2x$ runs from below $-1$ to above $1$, so it crosses the bounded right side once each.
- $\left[0,\frac\pi4\right)$: at $0$, $\tan0=0<1$, and $\tan2x$ grows without bound: one solution.
- $\left(\frac{7\pi}4,2\pi\right]$: $\tan2x$ rises from very negative values to $\tan4\pi=0$, and at $2\pi$ the right side is $\cos\pi=-1<0$: one solution.

In all, $5$: (E).`
    },
    "ex-utah36": {
      kind: "example", slug: "2019-utah-state-math-contest-senior-36",
      title: "A parabola against the arches",
      solution: String.raw`The right side $0.01x^2$ is never negative and exceeds $1$ when $|x|>10$, so solutions have $\sin x\ge0$ and $|x|\le10$. The parabola bends upward, against the downward bend of the arches above the axis, so it meets each such arch at most twice.

- $[0,\pi]$: $x=0$ is a solution. At $\frac\pi2$ the sine ($1$) is above the parabola ($\approx0.025$), and at $\pi$ below ($0$ against $0.099$): one more. Two points on this arch, no more.
- $[2\pi,3\pi]\approx[6.28,9.42]$: below at both ends, above at $\frac{5\pi}2\approx7.85$ ($1$ against $0.62$): two.
- $[-2\pi,-\pi]$: below at both ends, above at $-\frac{3\pi}2$ ($1$ against $0.22$): two.
- The arch $[-4\pi,-3\pi]$ reaches into $[-10,-3\pi]$, but there $\sin x\le\sin(-10)<0.55$ while $0.01x^2\ge0.88$: none.

Total $2+2+2=6$: (d).`
    },
    "p-hmmt98": {
      kind: "practice", slug: "1998-hmmt-february-advanced-topics-2",
      answer: "38", prompt: "Enter the number.",
      solution: String.raw`Since $\cos^2x=1-\sin^2x$, the equation says $\sin^2x=0$, so $x=k\pi$. Now $-19<k\pi<98$ means $-6.05<k<31.2$, so $k=-6,\dots,31$: $38$ values.`
    },
    "p-col04": {
      kind: "practice", slug: "2004-columbus-state-tournament-37",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Positive solutions need $\sin x>0$ and $x\le2004$, so $x$ lies on an arch $(2k\pi,2k\pi+\pi)$ with $2k\pi<2004$, that is, $k\le318$ (since $2\pi\cdot319\approx2004.3$). The last arch ends at $637\pi\approx2001.2$ and its top value $1$ is above $\frac x{2004}$. As in {{ref:ex-ahsme81}}, each arch with $k\ge1$ holds $2$ solutions and the first holds $1$ besides the origin: $2\cdot318+1=637$. (A).`
    },
    "p-cosabs": {
      kind: "practice",
      problem: String.raw`How many real solutions does $\cos x=\dfrac{|x|}{10}$ have?`,
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`Both sides are even and $x=0$ is not a solution, so count $x>0$ and double. Solutions need $x\le10$ and $\cos x\ge0$, so $x$ lies in $\left[0,\frac\pi2\right]$ or in the arch $\left[\frac{3\pi}2,\frac{5\pi}2\right]\approx[4.71,7.85]$ (the next arch starts at $\frac{7\pi}2\approx11$).

- On $\left[0,\frac\pi2\right]$ cosine decreases from $1$ to $0$ and the line increases from $0$: one solution ({{ref:lem-mono}}).
- On $\left[\frac{3\pi}2,\frac{5\pi}2\right]$ the line is above at both ends and below at the top $2\pi$ ($1$ against $0.63$): two solutions.

So $3$ positive solutions and $6$ in all.`
    },
    "p-negline": {
      kind: "practice",
      hints: [String.raw`Where do the two sides meet in the middle of the range of $x$, and what symmetry does the picture have about that point?`],
      problem: String.raw`How many real solutions does $\sin x=1-\dfrac x{4\pi}$ have?`,
      answer: "9", prompt: "Enter the number.",
      solution: String.raw`The right side lies in $[-1,1]$ exactly for $0\le x\le8\pi$. Put $x=4\pi+y$: the equation becomes $\sin y=-\frac y{4\pi}$, with both sides odd in $y$. So $y=0$ ($x=4\pi$) is a solution and the others come in pairs $\pm y$; count $0<y\le4\pi$.

The line $-\frac y{4\pi}$ is negative there, so solutions lie on the arches below the axis, $(\pi,2\pi)$ and $(3\pi,4\pi)$. On each, the sine is above the line at both ends ($0$ against a negative number) and below it at the bottom: at $\frac{3\pi}2$, $-1<-\frac38$, and at $\frac{7\pi}2$, $-1<-\frac78$. A line meets an arch at most twice, so each arch gives exactly $2$. At $y=4\pi$ the line is $-1\ne0$.

That is $4$ positive values of $y$, $4$ negative ones and $y=0$: $9$ solutions.`
    },
    "c-opt": {
      kind: "checkpoint",
      q: String.raw`Find the greatest value of $\cos2x+2\sin x$.`,
      answer: "3/2",
      solution: String.raw`With $s=\sin x$, $\cos2x+2\sin x=1-2s^2+2s$, where $s$ fills $[-1,1]$. The parabola has its vertex at $s=\frac12$, inside the interval, so the greatest value is $1-\frac12+1=\frac32$.`
    },
    "ex-col20": {
      kind: "example", slug: "2020-columbus-state-tournament-32",
      title: "A quadratic in the cosine",
      solution: String.raw`By the reduction formulas, $\sin\left(2x+\frac{3\pi}2\right)=-\cos2x$, so with $c=\cos x$,
$$f(x)=-\left(2c^2-1\right)-3c=-2c^2-3c+1.$$
As $x$ runs over all reals, $c$ fills $[-1,1]$. A downward parabola takes its least value on an interval at an end: $c=1$ gives $-4$ and $c=-1$ gives $2$. The minimum is $-4$, at $x=0$: (E).`
    },
    "ex-mult": {
      kind: "example",
      problem: String.raw`Find the greatest value of $\sin x\sin2x$.`,
      title: "Two frequencies, one variable",
      solution: String.raw`$\sin x\sin2x=2\sin^2x\cos x=2c\left(1-c^2\right)$ with $c=\cos x\in[-1,1]$. The value is largest when $c>0$. For $0<c<1$, AM–GM on the three positive numbers $2c^2$, $1-c^2$, $1-c^2$, whose sum is $2$, gives
$$2c^2\left(1-c^2\right)^2\le\left(\frac23\right)^3=\frac8{27},$$
so $c\left(1-c^2\right)\le\sqrt{\frac4{27}}=\frac2{3\sqrt3}$ and $2c\left(1-c^2\right)\le\frac4{3\sqrt3}=\frac{4\sqrt3}9$. Equality needs $2c^2=1-c^2$, that is, $\cos x=\frac1{\sqrt3}$, which some $x$ satisfies. The greatest value is $\frac{4\sqrt3}9$.`
    },
    "p-max": {
      kind: "practice",
      hints: [String.raw`How are $\sin x+\cos x$ and $\sin x\cos x$ related? Which values can $\sin x+\cos x$ take?`],
      problem: String.raw`Find the greatest value of $\sin x+\cos x+\sin x\cos x$.`,
      answer: "1/2+sqrt(2)", prompt: "Enter the exact value.",
      solution: String.raw`Let $t=\sin x+\cos x=\sqrt2\sin\left(x+\frac\pi4\right)$, which fills $\left[-\sqrt2,\sqrt2\right]$. Since $t^2=1+2\sin x\cos x$, the expression is
$$t+\frac{t^2-1}2=\frac{(t+1)^2-2}2.$$
On $\left[-\sqrt2,\sqrt2\right]$ this is largest at $t=\sqrt2$: $\frac{\left(\sqrt2+1\right)^2-2}2=\frac{1+2\sqrt2}2=\frac12+\sqrt2$.`
    },
    "p-2pow": {
      kind: "practice",
      problem: String.raw`Find the least value of $2^{\sin x}+2^{\cos x}$.`,
      answer: "2^(1-sqrt(2)/2)", prompt: "Enter the exact value.",
      solution: String.raw`By AM–GM, $2^{\sin x}+2^{\cos x}\ge2\sqrt{2^{\sin x+\cos x}}=2^{1+\frac{\sin x+\cos x}2}$. Since $\sin x+\cos x\ge-\sqrt2$, this is at least $2^{1-\frac{\sqrt2}2}$. Both inequalities are equalities at $x=\frac{5\pi}4$, where $\sin x=\cos x=-\frac{\sqrt2}2$. The least value is $2^{1-\frac{\sqrt2}2}$.`
    },
    "p-col19": {
      kind: "practice", slug: "2019-columbus-state-tournament-30",
      hints: [String.raw`Which single quantity can all three terms be written in, and which values does it take on $\left(0,\frac\pi2\right)$?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $u=\tan^2x>0$, $\sec^2x=1+u$ and $\csc^2x=1+\frac1u$. The expression is
$$\begin{aligned}&1+u+2+\frac2u+3(1+u)\left(1+\frac1u\right)\\ &\quad=9+4u+\frac5u.\end{aligned}$$
By AM–GM, $4u+\frac5u\ge2\sqrt{20}=4\sqrt5$, with equality at $u=\frac{\sqrt5}2$, which $\tan^2x$ takes on $\left(0,\frac\pi2\right)$. The minimum is $9+4\sqrt5$, so $m=9$, $n=5$ and $m-n=4$: (D).`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-12a-17",
      hints: [String.raw`Which factor do the three sines share on $(0,\pi)$? What is left, in terms of $\cos x$?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`On $(0,\pi)$, $\sin x>0$. With $c=\cos x$, $\sin2x=2\sin x\,c$ and $\sin3x=\sin x\left(4c^2-1\right)$ (A2.17.3), so dividing by $\sin x$,
$$\begin{gathered}a(1+2c)=(2c-1)(2c+1),\\ (2c+1)(2c-1-a)=0.\end{gathered}$$
As $x$ runs over $(0,\pi)$, $c$ runs over $(-1,1)$, each value exactly once. The root $c=-\frac12$ always gives one solution, $x=\frac{2\pi}3$. A second needs $c=\frac{a+1}2$ in $(-1,1)$ and different from $-\frac12$: $-3<a<1$ and $a\ne-2$. So the set is $(-3,-2)\cup(-2,1)$ and $p+q+r=-4$: (A).`
    },
    "c-peak": {
      kind: "checkpoint",
      q: String.raw`Find the least positive $x$ at which $y=3\sin\left(2x-\frac\pi3\right)+1$ takes its greatest value.`,
      answer: "5pi/12",
      solution: String.raw`The greatest value needs $2x-\frac\pi3=\frac\pi2+2k\pi$, that is, $x=\frac{5\pi}{12}+k\pi$. The least positive is $\frac{5\pi}{12}$: the start of a period, $\frac\pi6$, plus a quarter period, $\frac\pi4$.`
    },
    "ex-wheel": {
      kind: "example",
      problem: String.raw`The Ferris wheel of the opening has height $h(t)=22-20\cos\frac{\pi t}4$ after $t$ minutes. During the first $20$ minutes, for how long in total is the car more than $32$ m above the ground?`,
      title: "A threshold over several turns",
      solution: String.raw`$h(t)>32$ exactly when $\cos\frac{\pi t}4<-\frac12$, that is, when $\frac{\pi t}4$ lies in $\left(\frac{2\pi}3,\frac{4\pi}3\right)$ plus a multiple of $2\pi$. So $t$ lies in
$$\left(\tfrac83+8k,\ \tfrac{16}3+8k\right),\quad k=0,1,2,\dots$$
For $k=0$ and $k=1$ the whole interval, of length $\frac83$, lies in $[0,20]$. For $k=2$ it is $\left(\frac{56}3,\frac{64}3\right)\approx(18.7,21.3)$, of which $\left(\frac{56}3,20\right]$, of length $\frac43$, counts. The total is $\frac83+\frac83+\frac43=\frac{20}3$ minutes, $6$ minutes $40$ seconds.`
    },
    "p-thresh": {
      kind: "practice",
      problem: String.raw`How many $x$ in $[0,2\pi]$ satisfy $2\sin3x+1=2$?`,
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`The equation is $\sin3x=\frac12$. As $x$ runs over $[0,2\pi]$, $u=3x$ runs over $[0,6\pi]$, three periods. In each period $\sin u=\frac12$ twice, and the ends ($\sin u=0$) are not solutions: $6$.`
    },
    "p-spring": {
      kind: "practice",
      problem: String.raw`The end of a spring is $d(t)=5\cos\frac{\pi t}3$ cm from its rest position after $t$ seconds. During the first $12$ seconds, for how many seconds in total is $|d(t)|\ge\frac52$?`,
      answer: "8", prompt: "Enter the number.",
      solution: String.raw`The period is $\frac{2\pi}{\pi/3}=6$, so $[0,12]$ is two periods. With $u=\frac{\pi t}3$, the condition is $|\cos u|\ge\frac12$, which on $[0,2\pi]$ holds on $\left[0,\frac\pi3\right]$, $\left[\frac{2\pi}3,\frac{4\pi}3\right]$ and $\left[\frac{5\pi}3,2\pi\right]$, two thirds of the period. So $\frac23\cdot12=8$ seconds.`
    },
    "p-tide": {
      kind: "practice",
      problem: String.raw`The depth of water in a harbor is $d(t)=8+3\sin\frac{\pi t}6$ meters, $t$ hours after midnight. A ship needs a depth of at least $8+\frac{3\sqrt3}2\approx10.6$ m. For how many hours of the day ($0\le t\le24$) can it enter?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`The condition is $\sin\frac{\pi t}6\ge\frac{\sqrt3}2$, that is, $\frac{\pi t}6$ in $\left[\frac\pi3,\frac{2\pi}3\right]$ plus a multiple of $2\pi$, so $t$ in $[2,4]$ or $[14,16]$ (the period is $12$ hours). That is $4$ hours.`
    },
    "c-asym": {
      kind: "checkpoint",
      q: String.raw`How many vertical asymptotes does the graph of $y=\sec2x$ have in $[0,2\pi]$?`,
      answer: "4",
      solution: String.raw`The asymptotes are where $\cos2x=0$: $2x=\frac\pi2+k\pi$, $x=\frac\pi4+\frac{k\pi}2$. In $[0,2\pi]$: $\frac\pi4$, $\frac{3\pi}4$, $\frac{5\pi}4$, $\frac{7\pi}4$. Four.`
    },
    "ex-hmmt12": {
      kind: "example", slug: "2012-hmmt-november-general-8",
      title: "One solution per branch",
      solution: String.raw`The equation is $\tan x=x-\frac\pi2$. By {{ref:thm-tanline}} it has exactly one solution on each branch $\left(k\pi-\frac\pi2,k\pi+\frac\pi2\right)$.

On the branch $k=0$ the solution is negative: on $\left[0,\frac\pi2\right)$, $\tan x\ge0>x-\frac\pi2$. Every branch with $k\ge1$ lies in the positive numbers. So the positive solutions are the solutions on the branches $k=1,2,3,\dots$, in order, and the $200$th lies on the branch $k=200$. There $\tan n=n-\frac\pi2>0$, so $n$ lies in the right half of the branch: $200\pi<n<200\pi+\frac\pi2$. Hence
$$100\pi<\frac n2<100\pi+\frac\pi4,$$
that is, $314.15\ldots<\frac n2<314.94\ldots$, and the answer is $314$.`
    },
    "ex-utah18": {
      kind: "example", slug: "2018-utah-state-math-contest-senior-40",
      title: "The domain decides the period",
      solution: String.raw`First the domain. $\cot\frac x2$ must be defined and nonzero (it is a denominator), and $\tan\frac x2$ defined: together these exclude exactly $x=k\pi$.

On the domain, with the half-angle forms of Section A2.17.2, $\dfrac{1+\cos x}{\cot\frac x2}=(1+\cos x)\tan\frac x2=\sin x$ and $\sin^2x\tan\frac x2=\sin x(1-\cos x)$. So
$$\begin{aligned}f(x)&=\sin x-\sin x+\sin x\cos x\\ &=\tfrac12\sin2x\qquad(x\ne k\pi).\end{aligned}$$
The number $\pi$ is a period: the domain is unchanged by adding $\pi$, and $\frac12\sin2x$ has period $\pi$. A period $p$ must also carry the domain to itself, so it carries the excluded point $0$ to an excluded point: $p$ is a multiple of $\pi$. The least period is $\pi$: (b).`
    },
    "p-csc": {
      kind: "practice",
      problem: String.raw`Find the total length of the set of $x$ in $(0,2\pi)$ with $\csc x\ge2$.`,
      answer: "pi/3", prompt: "Enter the exact value.",
      solution: String.raw`$\csc x\ge2$ needs $\csc x>0$, so $\sin x>0$, and then it means $0<\sin x\le\frac12$. In $(0,2\pi)$ this is $\left(0,\frac\pi6\right]\cup\left[\frac{5\pi}6,\pi\right)$, of total length $\frac\pi6+\frac\pi6=\frac\pi3$.`
    },
    "p-undef": {
      kind: "practice",
      problem: String.raw`At how many points of $[0,\pi]$ is $y=\tan x+\sec2x$ undefined?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`$\tan x$ is undefined where $\cos x=0$: $x=\frac\pi2$. $\sec2x$ is undefined where $\cos2x=0$: $x=\frac\pi4$ and $\frac{3\pi}4$. These are different points: $3$.`
    },
    "p-smt23": {
      kind: "practice", slug: "2023-smt-algebra-2",
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`The fraction is $0$ when $5\cos x+4=0$ and the denominator is not $0$. Then $\cos x=-\frac45$ and $\sin x=\pm\frac35$; the denominator vanishes when $\sin x=-\frac35$, so we need $\sin x=\frac35$. That fixes the point on the unit circle (in Quadrant II), so the solutions are $x_0+2k\pi$ for one $x_0\approx2.50$ in $(0,\pi)$. In $[-11\pi,-2\pi]\approx[-34.6,-6.28]$ these are $k=-5,-4,-3,-2$: $4$ values.`
    },
    "p-cot": {
      kind: "practice",
      problem: String.raw`How many solutions does $\cot x=x$ have in the interval $(0,10)$?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`On each interval $(k\pi,(k+1)\pi)$ the cotangent decreases from very large values to very negative ones, and $x$ increases, so there is exactly one solution there ({{ref:lem-mono}} and the first fact of A2.18.3). The intervals $(0,\pi)$, $(\pi,2\pi)$ and $(2\pi,3\pi)$ lie in $(0,10)$. The fourth is cut off at $10$: on $(3\pi,10)$, $\cot x$ starts very large and $\cot10=\cot(10-3\pi)\approx\cot0.58>0$ is less than $10$ (indeed $\cot0.58<\frac1{0.58}<2$ by {{ref:thm-sinx}}), so one solution lies there too. Total $4$.`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-12a-15",
      hints: [String.raw`What sign does $f$ have on $\left(0,\frac\pi2\right)$ and on $\left(\frac\pi2,\pi\right]$? Where beyond $\pi$ does it first become positive?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`On $\left(0,\frac\pi2\right)$ all three terms are positive. On $\left(\frac\pi2,\pi\right]$, $-1\le\cos x<0$, so $\frac3{\cos x}\le-3$ and $\sin x+3\tan x=\sin x\left(1+\frac3{\cos x}\right)\le0$, while $2\cos x<0$: $f<0$. So the first zero is beyond $\pi$. At $\pi$, $f=-2$; at $\frac{5\pi}4$, $f=-\frac{\sqrt2}2-\sqrt2+3=3-\frac{3\sqrt2}2>0$. There is no asymptote between (the next is $\frac{3\pi}2$), so a zero lies in $\left(\pi,\frac{5\pi}4\right)\subset(3,4)$: (D).`
    },
    "r-amc03": {
      kind: "practice", slug: "2003-amc-12b-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\sin\frac1x=0$ exactly when $\frac1x=k\pi$. For $x$ in $(0.0001,0.001)$, $\frac1x$ runs over $(1{,}000,\ 10{,}000)$, so we count integers $k$ with $\frac{1{,}000}\pi<k<\frac{10{,}000}\pi$, that is, $318.3<k<3{,}183.1$: $k=319,\dots,3{,}183$, which is $2{,}865$ values. Closest: $2{,}900$, (A).`
    },
    "r-ahsme85": {
      kind: "practice", slug: "1985-ahsme-10",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Take a very large circle through the origin with its center on the negative $y$-axis, at $(0,-R)$. Near the origin its top is almost flat: for $|x|\le\sqrt R$, the circle's height $-R+\sqrt{R^2-x^2}$ lies between $-1$ and $0$ (since $R^2-x^2\ge(R-1)^2$ when $x^2\le2R-1$). On each arch of the sine below the axis in that range, the sine starts above the arc ($0$ against a negative height), dips below it (to $-1$) and comes back: two crossings. With $R$ large there are as many such arches as we like; for $R=10^4$ the range $|x|\le100$ holds more than $30$ of them, so more than $60$ crossings. So more than $16$ points are possible: (E).`
    },
    "r-amc24": {
      kind: "practice", slug: "2024-amc-12a-8",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The logarithms need $\sin3\theta>0$ and $\cos2\theta>0$, and the equation says $\sin3\theta\cos2\theta=1$. Both factors are at most $1$, so both equal $1$. But $\cos2\theta=1$ on $[0,2\pi]$ only at $\theta=0,\pi,2\pi$, where $\sin3\theta=0$. No angle works: (A).`
    },
    "r-umd25": {
      kind: "practice", slug: "2025-umd-hsmc-part-i-20",
      hints: [String.raw`If $a\ge\frac\pi2$, then $M_a=1$. Where can $\sin x$ have greatest value $\frac12$ on an interval as long as $[a,2a]$?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $a<\frac\pi2$, $M_a=\sin a$; we look for large $a$, so suppose $a\ge\frac\pi2$. Then $M_a=1$ and we need the greatest value of $\sin x$ on $[a,2a]$ to be $\frac12$. So $[a,2a]$ contains no peak $\frac\pi2+2k\pi$, and $\sin x\le\frac12$ at both ends with equality at one.

If $a>\frac{5\pi}2$, then $[a,2a]$ has length more than $2\pi$ and contains a peak. If $\frac\pi2\le a\le\frac{5\pi}2$, then avoiding the peak $\frac{5\pi}2$ needs $2a<\frac{5\pi}2$, and then $2a$ lies in $\left[\pi,\frac{5\pi}2\right)$, where $\sin2a\le\frac12$ forces $2a\le\frac{13\pi}6$. With $2a=\frac{13\pi}6$, $a=\frac{13\pi}{12}$: on $\left[\frac{13\pi}{12},\frac{13\pi}6\right]$ the sine falls from $\sin\frac{13\pi}{12}<0$ to $-1$ and rises to $\frac12$, so its greatest value is $\frac12$. The largest $a$ is $\frac{13\pi}{12}$ and $m+n=25$: (D).`
    },
    "r-hmmt11": {
      kind: "practice", slug: "2011-hmmt-november-general-7",
      hints: [String.raw`Which of the three is the middle term of the sequence? What equation does each choice give?`],
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`With $\theta$ not a multiple of $\frac\pi2$, all three numbers are defined and nonzero. Three numbers form a geometric sequence in some order exactly when the square of one is the product of the other two.

- $\cos^2\theta=\sin\theta\tan\theta$ means $\cos^3\theta=\sin^2\theta=1-\cos^2\theta$, so $c=\cos\theta$ is a root of $c^3+c^2-1=0$. For $c\le0$ the left side is at most $-1+\frac4{27}<0$ on $[-1,0]$, and it increases on $[0,1]$ from $-1$ to $1$: exactly one root, in $(0,1)$. Each value in $(-1,1)$ is taken by $\cos\theta$ twice in $[0,2\pi)$: $2$ angles.
- $\sin^2\theta=\cos\theta\tan\theta=\sin\theta$ gives $\sin\theta=1$: excluded.
- $\tan^2\theta=\sin\theta\cos\theta$ means $\tan\theta=\cos^2\theta=\frac1{1+\tan^2\theta}$, so $t=\tan\theta$ satisfies $t^3+t-1=0$, which has exactly one real root (the left side increases). Tangent takes it twice in $[0,2\pi)$: $2$ angles.

No angle is in two cases (that would force $\sin\theta=1$). Total $4$.`
    },
    "r-amc21b": {
      kind: "practice", slug: "2021-spring-amc-12b-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Compare $y=5\cos3\theta$ with $y=3\sin\theta-1$, whose values lie in $[-4,2]$. On $(0,2\pi]$ the left side has period $\frac{2\pi}3$, and the six intervals between its consecutive extremes, $\left[\frac{k\pi}3,\frac{(k+1)\pi}3\right]$, each carry it all the way between $5$ and $-5$. Since $[-4,2]$ lies strictly inside $(-5,5)$, the difference changes sign on each interval: at least one solution each. A sketch of the two graphs shows exactly one crossing on each (the left side sweeps $10$ units in a third of $\pi$, while the right side moves far less), and none at the joins, where $|5\cos3\theta|=5$. So $6$: (D).`
    },
    "r-umd09": {
      kind: "practice", slug: "2009-umd-hsmc-part-i-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $\sin x\ge-1$, solutions have $\log_{10}x\ge-1$. For $0.1\le x<1$ the logarithm is negative and $\sin x>0$: no solution. For $1\le x\le10$, $\log_{10}x$ lies in $[0,1]$, so we need $\sin x\ge0$: $x$ in $[1,\pi]$ or $[2\pi,3\pi]\approx[6.28,9.42]$.

- On $\left[1,\frac\pi2\right]$, $\sin x\ge\sin1>0.8>\log_{10}\frac\pi2$: none. On $\left[\frac\pi2,\pi\right]$ the sine falls from $1$ to $0$ and the logarithm rises from about $0.2$ to $0.5$: one ({{ref:lem-mono}}).
- On $\left[\frac{5\pi}2,3\pi\right]$ the sine falls from $1$ to $0$, the logarithm rises from about $0.90$ to $0.97$: one. On $\left[2\pi,\frac{5\pi}2\right]$ the sine rises from $0$ to $1$ while the logarithm barely moves (from $0.80$ to $0.90$): the sketch shows one crossing.

Total $3$: (D).`
    },
    "r-lehigh17": {
      kind: "practice", slug: "2017-lehigh-math-contest-15",
      answer: "5", prompt: "Enter the number.",
      solution: String.raw`Since $|2\sin x|\le2$, solutions have $|\log_4x|\le2$, so $\frac1{16}\le x\le16$. For $x<1$ the logarithm is negative while $\sin x>0$: none. For $x\ge1$ we need $\sin x>0$ (at $x=1$, $\log_41=0<2\sin1$), so $x$ lies in $[1,\pi]$, $(2\pi,3\pi)$ or $(4\pi,5\pi)\approx(12.6,15.7)$.

- $[1,\pi]$: on the rising part $2\sin x\ge2\sin1>1.6>\log_4\frac\pi2$; on the falling part, one crossing.
- $(2\pi,3\pi)$: the logarithm stays between $1.32$ and $1.62$, below the top $2$ of the arch and above $0$ at its ends: two crossings.
- $(4\pi,5\pi)$: the logarithm stays between $1.82$ and $1.99$; at the top $\frac{9\pi}2\approx14.1$ it is $\log_414.1\approx1.91<2$: two crossings.

Total $5$.`
    },
    "r-sinpi": {
      kind: "practice",
      problem: String.raw`How many real solutions does $\sin(\pi x)=\dfrac x7$ have?`,
      answer: "15", prompt: "Enter the number.",
      solution: String.raw`Solutions have $|x|\le7$, both sides are odd, and $x=0$ is one. For $x>0$ the sine must be positive: $x$ lies on an arch $(2k,2k+1)$, $k=0,1,2,3$. On $(0,1)$ the line starts with the sine at the origin, lies below it at $\frac12$ and above it at $1$: one more crossing. On each of $(2,3)$, $(4,5)$, $(6,7)$ the line is above at the ends and below at the top, where $\dfrac{2k+\frac12}7<1$: two each. So $1+6=7$ positive solutions, $7$ negative, and $0$: $15$.`
    },
    "r-period": {
      kind: "practice",
      problem: String.raw`Find the least positive period of $f(x)=|\sin x|+|\cos x|$.`,
      answer: "pi/2", prompt: "Enter the exact value.",
      solution: String.raw`$f\left(x+\frac\pi2\right)=|\cos x|+|\sin x|=f(x)$, so $\frac\pi2$ is a period. Also $f(x)^2=1+2|\sin x\cos x|=1+|\sin2x|$, so $f(x)\ge1$ with equality exactly when $\sin2x=0$, that is, $x=\frac{k\pi}2$. A period $p$ carries the point $0$, where $f$ is least, to a point where $f$ is least, so $p$ is a multiple of $\frac\pi2$. The least period is $\frac\pi2$.`
    },
    "r-tan": {
      kind: "practice",
      problem: String.raw`Find the least value of $\tan^2x-4\tan x$ for $0\le x\le\frac\pi3$.`,
      answer: "3-4sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`Tangent increases on $\left[0,\frac\pi3\right]$, so $t=\tan x$ fills $\left[0,\sqrt3\right]$. The parabola $t^2-4t$ has its vertex at $t=2$, outside the interval, and decreases on it. The least value is at $t=\sqrt3$: $3-4\sqrt3$. (Over all $x$ the answer would be $-4$, at $\tan x=2$.)`
    },
    "rp-sqrt2": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that the equation $\sin x+\sin\left(\sqrt2\,x\right)=2$ has no real solution.`,
      solution: String.raw`Each term is at most $1$, so a solution has $\sin x=1$ and $\sin\left(\sqrt2x\right)=1$. By {{ref:thm-graph}}, $x=\frac\pi2+2a\pi$ and $\sqrt2x=\frac\pi2+2b\pi$ for integers $a$ and $b$. Then $x\ne0$ and
$$\sqrt2=\frac{\frac\pi2+2b\pi}{\frac\pi2+2a\pi}=\frac{1+4b}{1+4a},$$
a rational number. But $\sqrt2$ is irrational. $\square$`
    },
    "rp-sin1": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $|\sin x|+|\sin(x+1)|\ge\sin1$ for every real $x$.`,
      solution: String.raw`Write $1=(x+1)-x$. By the difference formula,
$$\begin{aligned}\sin1&=\sin(x+1)\cos x-\cos(x+1)\sin x\\&\le|\sin(x+1)||\cos x|+|\cos(x+1)||\sin x|\\&\le|\sin(x+1)|+|\sin x|,\end{aligned}$$
since $|\cos x|\le1$ and $|\cos(x+1)|\le1$. $\square$`
    },
    "ch-aime91": {
      kind: "practice", slug: "1991-aime-4",
      hints: [String.raw`Where can solutions be, given $\lvert\sin\rvert\le1$? What is special about $x=1$?`, String.raw`The sine has period $\frac25$. For $x>1$, how many arches above the axis are there, and how many crossings on each?`],
      answer: "159", prompt: "Enter the number.",
      solution: String.raw`Solutions need $\left|\frac15\log_2x\right|\le1$, so $\frac1{32}\le x\le32$. The sine $\sin5\pi x$ has period $\frac25$; its arches above the axis are $\left(\frac{2k}5,\frac{2k+1}5\right)$ and below $\left(\frac{2k+1}5,\frac{2k+2}5\right)$. The left side $\frac15\log_2x$ changes very slowly compared with the sine.

- $x=1$: both sides are $0$. A solution.
- $1<x\le32$: the left side is in $(0,1]$, equal to $1$ only at $x=32$. Solutions lie on arches above the axis. The arch $\left(\frac45,1\right)$ ends at $1$. The arches $\left(\frac{2k}5,\frac{2k+1}5\right)$ for $k=3,4,\dots,79$ lie in $(1,32)$ (the last ends at $31.8$), and on each the left side is below the top value $1$ and above $0$ at the ends: two crossings each, $2\cdot77=154$.
- $\frac1{32}\le x<1$: the left side is in $[-1,0)$, so solutions lie on arches below the axis: $\left(\frac15,\frac25\right)$ and $\left(\frac35,\frac45\right)$. On them the left side stays between $-0.47$ and $-0.06$, above the bottom $-1$: two crossings each, $4$. (On $\left(\frac1{32},\frac15\right)$ the sine is positive.)

Total $1+154+4=159$.`
    },
    "ch-aime25": {
      kind: "practice", slug: "2025-aime-ii-9",
      hints: [String.raw`$\sin(7\pi u)=0$ exactly when $7u$ is an integer. Which values can $u=\sin5x$ take?`, String.raw`The graph is tangent to the axis where $f$ is $0$ but does not change sign. Where does $\sin5x$ turn back?`],
      answer: "149", prompt: "Enter the number.",
      solution: String.raw`$f(x)=0$ exactly when $7\pi\sin5x=k\pi$, that is, $\sin5x=\frac k7$ with $k=-7,\dots,7$. On $(0,2\pi)$, $u=5x$ runs over $(0,10\pi)$, five periods.

- For $k=\pm1,\dots,\pm6$, $\sin u=\frac k7$ has $2$ solutions per period: $10$ each, $120$ in all.
- For $k=0$: $u=\pi,2\pi,\dots,9\pi$: $9$.
- For $k=\pm7$: $\sin u=\pm1$ once per period each: $10$.

So $n=139$. At the $10$ points where $\sin5x=\pm1$, $\sin5x$ reaches $\pm1$ and turns back, so $7\pi\sin5x$ touches $\pm7\pi$ and turns back, and $f$ does not change sign there: the graph is tangent to the axis. At every other zero, $\sin5x$ passes through $\frac k7$ and $f$ changes sign. So $t=10$ and $n+t=149$.`
    },
    "ch-aime21": {
      kind: "practice", slug: "2021-aime-i-7",
      hints: [String.raw`Both sines must equal $1$. What does that say about $mx$ and $nx$, and what relation between $m$ and $n$ follows?`, String.raw`With the common factor of $m$ and $n$ removed, when can one odd number times each of them be $1$ more than a multiple of $4$?`],
      answer: "63", prompt: "Enter the number.",
      solution: String.raw`The sum is $2$ only if both sines are $1$: $mx=\frac\pi2+2a\pi$ and $nx=\frac\pi2+2b\pi$ for integers $a$, $b$ ({{ref:thm-graph}}). Eliminating $x$: $n(4a+1)=m(4b+1)$. Conversely, such $a$ and $b$ give $x=\frac{(4a+1)\pi}{2m}$.

Let $g=\gcd(m,n)$, $m=gm_1$, $n=gn_1$. Then $n_1(4a+1)=m_1(4b+1)$ with $\gcd(m_1,n_1)=1$, so $4a+1=jm_1$ and $4b+1=jn_1$ for an integer $j$. This needs $m_1$, $n_1$ and $j$ odd and $jm_1\equiv jn_1\equiv1\pmod4$, that is, $m_1\equiv n_1\pmod4$ (then $j\equiv m_1\pmod 4$ works). Both $m_1$, $n_1$ odd means $m$ and $n$ have the same power of $2$, say $2^v$; and $m_1\equiv n_1\pmod 4$ means $\frac m{2^v}\equiv\frac n{2^v}\pmod4$, since the odd part of $g$ is a unit modulo $4$.

Count pairs $m<n\le30$ with the same $2^v$ and odd parts in the same class modulo $4$:
- $v=0$: odd numbers up to $30$, eight $\equiv1$ and seven $\equiv3$: $\binom82+\binom72=49$.
- $v=1$: $2\times$ odd up to $15$, four in each class: $6+6=12$.
- $v=2$: $4\times\{1,3,5,7\}$: $1+1=2$.
- $v=3$: $8$ and $24$ are in different classes; $v=4$: only $16$. None.

Total $63$.`
    },
    "ch-amc20": {
      kind: "practice", slug: "2020-amc-12b-25",
      hints: [String.raw`For $x,y$ in $[0,1]$, how does the condition compare $\sin\pi y$ with $\cos\pi x$? Can $\lvert\cos\pi x\rvert$ be written as a sine?`, String.raw`For fixed $x$, the good $y$ form an interval. Its length, as a function of $x$, has a simple graph.`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The condition is $\sin^2\pi y>1-\sin^2\pi x=\cos^2\pi x$, and for $x,y$ in $[0,1]$ it reads $\sin\pi y>|\cos\pi x|$. Since $\cos\pi x=-\sin\left(\pi x-\frac\pi2\right)$, we have $|\cos\pi x|=\sin c$ with $c=\pi\left|x-\frac12\right|$ in $\left[0,\frac\pi2\right]$. With $\pi y$ in $[0,\pi]$, $\sin\pi y>\sin c$ holds exactly for $c<\pi y<\pi-c$, because sine rises on $\left[0,\frac\pi2\right]$ and falls on $\left[\frac\pi2,\pi\right]$. So for fixed $x$ the good $y$ form an interval of length
$$\ell(x)=1-2\left|x-\tfrac12\right|.$$
Its graph is a tent of height $1$ over $[0,1]$, and the probability is the area under the tent from $0$ to $a$, divided by $a$.

For $a\le\frac12$ that area is $a^2$, so $P(a)=a\le\frac12$. For $a\ge\frac12$ it is the whole tent, $\frac12$, minus the triangle beyond $a$, whose base is $1-a$ and height $2-2a$:
$$P(a)=\frac{\frac12-(1-a)^2}a=2-a-\frac1{2a}.$$
By AM–GM, $a+\frac1{2a}\ge2\sqrt{\frac12}=\sqrt2$, with equality at $a=\frac1{\sqrt2}$, which lies in $\left[\frac12,1\right]$. The maximum is $2-\sqrt2$: (B).`
    },
    "ch-amc10": {
      kind: "practice", slug: "2010-amc-12a-24",
      hints: [String.raw`The product can change sign only at the fractions $\frac jk$ with $k\le8$. At such a fraction in lowest terms $\frac pq$, which of the eight factors vanish?`, String.raw`What symmetry does the product have on $[0,1]$?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The domain is where the product $P(x)$ of the eight sines is positive. The factor $\sin k\pi x$ vanishes on $[0,1]$ at the fractions $\frac jk$, so the product vanishes exactly at the fractions in $[0,1]$ with denominator at most $8$; in $(0,1)$ there are $21$ of them in lowest terms, cutting $(0,1)$ into $22$ open intervals, on each of which $P$ has one sign.

At $\frac pq$ in lowest terms, the factors that vanish are those with $q\mid k$, and each changes sign there; there are $\left\lfloor\frac8q\right\rfloor$ of them. So $P$ changes sign at $\frac pq$ exactly when $\left\lfloor\frac8q\right\rfloor$ is odd: $q=5,6,7,8$. At $q=2,3,4$ it touches $0$ without changing sign.

Also $\sin(k\pi(1-x))=(-1)^{k+1}\sin k\pi x$, so $P(1-x)=(-1)^{2+3+\cdots+9}P(x)=P(x)$: the picture is symmetric about $\frac12$. On $\left(0,\frac12\right)$ the cut points are
$$\tfrac18,\tfrac17,\tfrac16,\tfrac15,\tfrac14,\tfrac27,\tfrac13,\tfrac38,\tfrac25,\tfrac37,$$
and near $0$ every factor is positive. Changing sign at each point with $q\ge5$ and not at $\frac14$, $\frac13$, the signs on the eleven intervals are
$$+,-,+,-,+,+,-,-,+,-,+:$$
six positive intervals. By symmetry there are six in $\left(\frac12,1\right)$, and $\frac12$ itself is a zero. So $n=12$: (B).`
    },
    "chp-sq": {
      kind: "practice", proof: true,
      hints: [String.raw`Where are the zeros of $\sin\left(x^2\right)$, and how far apart are consecutive ones? What does a period do to the set of zeros?`],
      problem: String.raw`Prove that $f(x)=\sin\left(x^2\right)$ is not periodic.`,
      solution: String.raw`The zeros of $f$ are the numbers $\pm\sqrt{k\pi}$, $k=0,1,2,\dots$. The zero after $0$ is $\sqrt\pi$, and for $j\ge1$ the zero after $\sqrt{j\pi}$ is $\sqrt{(j+1)\pi}$, at distance
$$\sqrt{(j+1)\pi}-\sqrt{j\pi}=\frac{\sqrt\pi}{\sqrt{j+1}+\sqrt j}<\sqrt\pi.$$
Suppose $p>0$ were a period. Then $f(p)=f(0)=0$, so $p=\sqrt{j\pi}$ with $j\ge1$. Moreover $f(x+p)=0$ exactly when $f(x)=0$, so translation by $p$ carries the zeros to the zeros, in order: the zero after $p$ is $p+\sqrt\pi$, the image of the zero after $0$. But the zero after $p=\sqrt{j\pi}$ is $\sqrt{(j+1)\pi}<p+\sqrt\pi$. This contradiction shows that $f$ has no period. $\square$`
    }
  },
  review: { title: "Review Problems", items: ["r-amc03", "r-period", "r-tan", "r-amc24", "r-sinpi", "r-umd09", "r-lehigh17", "r-hmmt11", "r-amc21b", "r-ahsme85", "r-umd25", "rp-sqrt2", "rp-sin1"] },
  challenge: { title: "Challenge Problems", items: ["ch-amc10", "ch-aime91", "ch-amc20", "ch-aime25", "ch-aime21", "chp-sq"] },
  marks: { hard: ["p-negline", "ch-amc10", "ch-amc20", "ch-aime25"], veryHard: ["ch-aime21"] }
};
