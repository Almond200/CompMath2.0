// Calculus, Chapter K1.8: Area and Averages (calculus/K1.8). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.8.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_08.py; figures by figures/k1_08.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.8"] = {
  title: "Area and Averages",
  opening: { body: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. What is the probability that $y\lt x^2$?

The pair $(x,y)$ is a random point of the unit square. So the probability is the area under the parabola $y=x^2$ from $x=0$ to $x=1$. Polygons and circles do not help here. But derivatives do.

Let $A(x)$ be the area under the parabola from $0$ to $x$. Move the right border a little, from $x$ to $x+h$. The area grows by a thin strip of width $h$, as in {{ref:fig:strip}}. Its height is almost $x^2$. So
$$\frac{A(x+h)-A(x)}h\approx x^2,$$
and this gets exact as $h$ goes to $0$. So $A'(x)=x^2$. Do we know a function with this derivative? Yes: $\tfrac{x^3}3$. Both are $0$ at $x=0$, so $A(x)=\tfrac{x^3}3$, and the probability is $A(1)=\tfrac13$.

{{fig:strip}}

{{item:c-open}}

So the slope of the area is the height of the curve. That one sentence is the whole chapter. Section K1.8.1 makes it precise and uses it for areas. In Section K1.8.2 areas are probabilities, in Section K1.8.3 they are averages and expected values, and in Section K1.8.4 they estimate long sums. Section K1.8.5 replaces thin strips by thin slices and finds volumes.

### What you need

- The derivatives of Chapters K1.1 and K1.5, and the theorem that functions with the same derivative differ by a constant (K1.5.6).
- Probability as a ratio of areas (C1.6.4).
- Volumes of prisms, pyramids and cylinders (G1.9.2).` },
  sections: {
    "K1.8.1": { body: String.raw`Let $f$ be a function whose graph has no gaps, and let $f(x)\ge0$. Let $A(x)$ be the area under the graph from a fixed $a$ up to $x$.

:::theorem thm-ftc | The area function | fundamental theorem of calculus; area function
The derivative of $A(x)$ is $f(x)$.
:::

__Proof.__ The strip between $x$ and $x+h$ has the area $A(x+h)-A(x)$. Let $m$ be the smallest and $M$ the largest height of $f$ in the strip. The strip contains a rectangle of height $m$ and lies in one of height $M$. So
$$mh\le A(x+h)-A(x)\le Mh.$$
Divide by $h$. As $h$ goes to $0$, $m$ and $M$ both go to $f(x)$, and the squeeze gives the claim. (For negative $h$ the same works to the left.) $\square$

So to find an area, look for a function $F$ whose derivative is $f$. Then $A$ and $F$ have the same derivative and differ by a constant. Since $A(a)=0$, we get $A(x)=F(x)-F(a)$.

:::definition def-int | The integral | integral; $\int_a^bf(x)\,\mathrm{d}x$; antiderivative
If $F'=f$ on the interval from $a$ to $b$, then the __integral__ of $f$ from $a$ to $b$ is
$$\int_a^bf(x)\,\mathrm{d}x=F(b)-F(a).$$
If $f\ge0$, it is the area between the graph and the $x$-axis from $a$ to $b$. The function $F$ is called an __antiderivative__ of $f$. We write $\bigl[F(x)\bigr]_a^b$ for $F(b)-F(a)$.
:::

The sign $\int$ is a long S, for "sum": a sum of strips with the height $f(x)$ and the tiny width $\mathrm{d}x$. Where $f$ is negative, the strips count as negative. So the integral is the area above the axis minus the area below it.

You already know all the antiderivatives you need. Read the table of derivatives from right to left.

| $f(x)$ | $F(x)$ |
|---|---|
| $x^r$ with $r\ne-1$ | $\tfrac{x^{r+1}}{r+1}$ |
| $\tfrac1x$ for $x>0$ | $\ln x$ |
| $e^{cx}$ with $c\ne0$ | $\tfrac1ce^{cx}$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |
| $\tfrac1{1+x^2}$ | $\arctan x$ |

If you are not sure about an antiderivative, take its derivative. That is always a complete check.

{{item:ex-arch}}

{{item:c-sign}}

### Between two curves

If $f\ge g$ from $a$ to $b$, then the region between the graphs has the area $\int_a^b(f(x)-g(x))\,\mathrm{d}x$. The strips have the height $f(x)-g(x)$. It does not matter where the axis is.

Here is a case that comes up again and again: the region between a parabola and a line, or between two parabolas.

:::theorem thm-segment | The area cut off a parabola | parabolic segment; $\tfrac16|a|(v-u)^3$
Let $f$ and $g$ be polynomials of degree at most $2$ whose difference is $a(x-u)(x-v)$ with $u\lt v$. Then the region between the graphs from $u$ to $v$ has the area
$$\tfrac16|a|(v-u)^3.$$
:::

__Proof.__ Shift the picture so that $u=0$, and let $w=v-u$. The height of the strips is $|a|\,x(w-x)$. So the area is
$$|a|\int_0^w(wx-x^2)\,\mathrm{d}x=|a|\left(\frac{w^3}2-\frac{w^3}3\right)=\frac{|a|w^3}6.\ \square$$

So you need only the two roots. For $y=x^2$ and $y=x+2$ the difference is $(x-2)(x+1)$, and the area is $\tfrac{27}6=\tfrac92$.

{{item:ex-utah17}}

{{fig:cap}}

### Practice

{{item:p-poly}}

{{item:p-sqrt}}

{{item:p-two}}

{{item:p-cubicarea}}

{{item:p-smt22}}` },
    "K1.8.2": { body: String.raw`When a condition contains a __product__ of two random numbers, its border is a hyperbola $xy=k$, and the area under a hyperbola is a logarithm.

:::theorem thm-product | The product of two random numbers | product of two uniform variables; $k-k\ln k$
Let $x$ and $y$ be chosen independently and at random between $0$ and $1$, and let $0\lt k\lt1$. Then
$$P(xy\le k)=k-k\ln k.$$
:::

__Proof.__ Look at {{ref:fig:hyp}}. For $x\le k$ every $y$ is allowed. This is a rectangle of area $k$. For $x>k$ we need $y\le\tfrac kx$. This is the area under the hyperbola from $k$ to $1$:
$$\int_k^1\frac kx\,\mathrm{d}x=\bigl[k\ln x\bigr]_k^1=-k\ln k.\ \square$$

{{fig:hyp}}

Since $k\lt1$, the logarithm is negative, and the second part is positive.

{{item:ex-amc24}}

{{item:c-product}}

### Fix one number

An integral can also replace a case distinction with infinitely many cases. Fix the value $x$ of one random number, find the probability $p(x)$ for this $x$, and take $\int_0^1p(x)\,\mathrm{d}x$. This is the area under the graph of $p$, and for two random numbers it is the same area as before, cut into strips.

{{item:ex-amc25}}

### Practice

{{item:p-powers}}

{{item:p-col14}}

{{item:p-col18}}

{{item:p-ratio}}

{{item:p-real}}` },
    "K1.8.3": { body: String.raw`The average of finitely many numbers is their sum divided by how many there are. For a function on an interval, the area takes the place of the sum, and the length takes the place of the number.

:::definition def-average | Average of a function | average value; expected value
The __average__ of $f$ from $a$ to $b$ is
$$\frac1{b-a}\int_a^bf(x)\,\mathrm{d}x.$$
If $x$ is chosen at random between $a$ and $b$, this is the expected value of $f(x)$.
:::

So the average is the height of the rectangle that has the same base and the same area as the region under the curve. This is why it is the expected value: cut the interval into many equal parts, and each part is equally likely.

{{item:c-avg}}

{{item:ex-hmmt18}}

### The largest of several random numbers

Choose three numbers at random between $0$ and $1$. What is the expected value of the largest, $M$? The number $M$ is not spread evenly. Values near $1$ are more likely. We have
$$P(M\le t)=t^3,$$
since all three must be at most $t$. So $M$ lies between $t$ and $t+h$ with the probability $(t+h)^3-t^3\approx3t^2h$. Each value $t$ counts with the weight $3t^2$. So the expected value is
$$\int_0^1t\cdot3t^2\,\mathrm{d}t=\frac34.$$

The derivative of $P(M\le t)$ is called the __density__ of $M$. In general, if $M$ has the density $p(t)$, then its expected value is $\int t\,p(t)\,\mathrm{d}t$.

:::theorem thm-max | Largest and smallest of n random numbers | order statistics; expected maximum
Let $n$ numbers be chosen independently and at random between $0$ and $1$. The expected value of the largest is $\tfrac n{n+1}$, and that of the smallest is $\tfrac1{n+1}$.
:::

__Proof.__ The density of the largest is $nt^{n-1}$, and $\int_0^1nt^n\,\mathrm{d}t=\tfrac n{n+1}$. Replace every number $x$ by $1-x$. This turns the smallest into $1$ minus the largest, so its expected value is $1-\tfrac n{n+1}$. $\square$

{{item:ex-layers}}

### Practice

{{item:p-avgsin}}

{{item:p-col19}}

{{item:p-chmmc16}}

{{item:p-five}}

{{item:p-square}}

{{item:p-dart}}` },
    "K1.8.4": { body: String.raw`Draw the sum $1+\tfrac1{\sqrt2}+\tfrac1{\sqrt3}+\cdots+\tfrac1{\sqrt n}$ as rectangles of width $1$, each with its left upper corner on the curve $y=\tfrac1{\sqrt x}$. The curve falls, so the rectangles reach a little over it, as in {{ref:fig:bars}}. The sum can be compared with the area under the curve, and that area we can compute.

{{fig:bars}}

:::theorem thm-sumbound | A sum between two areas | integral bound; comparison of a sum with an integral
If $f$ falls for $x\ge1$, then
$$\begin{aligned}\int_1^{n+1}f(x)\,\mathrm{d}x&\le f(1)+f(2)+\cdots+f(n)\\&\le f(1)+\int_1^nf(x)\,\mathrm{d}x.\end{aligned}$$
If $f$ rises, both inequalities are reversed.
:::

__Proof.__ Between $k$ and $k+1$ a falling function satisfies $f(k)\ge f(x)\ge f(k+1)$. So the strip has an area between $f(k+1)$ and $f(k)$. Add the strips for $k=1,\dots,n$ to get the left inequality and for $k=1,\dots,n-1$ to get the right one. $\square$

{{item:ex-floor}}

### Limits of sums

Now take a sum with $n$ terms in which the terms themselves depend on $n$, for example
$$\begin{aligned}&\frac{1^2+2^2+\cdots+n^2}{n^3}\\&\quad=\frac1n\left(\left(\frac1n\right)^2+\left(\frac2n\right)^2+\cdots+\left(\frac nn\right)^2\right).\end{aligned}$$
Read the right side as an area. There are $n$ rectangles of width $\tfrac1n$ that fill the interval from $0$ to $1$, and their heights are the values of $x^2$ at $\tfrac1n,\tfrac2n,\dots$ As $n$ grows, the rectangles fit the curve better and better. So the limit is $\int_0^1x^2\,\mathrm{d}x=\tfrac13$.

:::theorem thm-riemann | The limit of a sum | Riemann sum; limit of a sum
If the graph of $f$ has no gaps from $0$ to $1$, then
$$\lim_{n\to\infty}\frac1n\left(f\left(\tfrac1n\right)+f\left(\tfrac2n\right)+\cdots+f\left(\tfrac nn\right)\right)=\int_0^1f(x)\,\mathrm{d}x.$$
:::

For a function that only rises or only falls the proof is easy. The rectangles with the right heights and those with the left heights enclose the area between them, and the two sums differ only by $\tfrac1n|f(1)-f(0)|$, which goes to $0$. We take the general case as known.

The work is to bring the sum into this form. Take out $\tfrac1n$, and write everything else with the fraction $\tfrac kn$.

{{item:ex-col20}}

{{item:c-riemann}}

### Practice

{{item:p-utah15}}

{{item:p-power7}}

{{item:p-col21}}

{{item:p-odd}}

{{item:p-cuberoots}}` },
    "K1.8.5": { body: String.raw`In a solid, let $S(x)$ be the area of the cross section at the height $x$. The part of the solid between the heights $x$ and $x+h$ is almost a thin prism with the volume $S(x)\cdot h$. So the volume up to $x$ has the derivative $S(x)$, for the same reason as before.

:::theorem thm-slices | Volume by cross sections | volume by slices; Cavalieri's principle
If the cross section at the height $x$ has the area $S(x)$, then the volume between the heights $a$ and $b$ is
$$\int_a^bS(x)\,\mathrm{d}x.$$
In particular, two solids with equal cross sections at every height have the same volume. This is __Cavalieri's principle__.
:::

The factor $\tfrac13$ in the volume of a pyramid comes from here. Measure $x$ from the tip. The section at $x$ is a small copy of the base with the ratio $\tfrac xH$, where $H$ is the height of the pyramid and $B$ the area of the base. So the volume is
$$\int_0^HB\,\frac{x^2}{H^2}\,\mathrm{d}x=\frac B{H^2}\cdot\frac{H^3}3=\frac{BH}3.$$

{{fig:ball}}

For a ball of radius $r$, {{ref:fig:ball}} shows that the slice at the distance $x$ from the center has the squared radius $r^2-x^2$. So the volume is
$$\int_{-r}^r\pi(r^2-x^2)\,\mathrm{d}x=\pi\left(2r^3-\tfrac23r^3\right)=\tfrac43\pi r^3.$$

{{item:ex-aime23}}

{{item:c-cav}}

### Solids of revolution

If the region under $y=f(x)$ from $a$ to $b$ turns around the $x$-axis, the slices are disks of radius $f(x)$. So the volume is $\int_a^b\pi f(x)^2\,\mathrm{d}x$.

There is a shortcut when you know the center of mass of the region.

:::theorem thm-pappus | Pappus's theorem for volumes | Pappus; centroid
If a plane region of area $K$ turns once around a line in its plane that does not cross it, the volume of the solid is $K\cdot2\pi d$, where $d$ is the distance of the centroid of the region from the line.
:::

The reason is an average. A thin strip of the region parallel to the line, at the distance $x$ from it, sweeps out a thin tube of volume about $2\pi x$ times the area of the strip. Added up, this is $2\pi K$ times the average distance, and the average distance is the distance of the centroid.

{{item:ex-torus}}

### Practice

{{item:p-amc25}}

{{item:p-revolve}}

{{item:p-cap}}

{{item:p-col22}}

{{item:p-wedge}}` },
  },
  close: { body: String.raw`### What this chapter established

- The area up to $x$ has the derivative $f(x)$, so $\int_a^bf(x)\,\mathrm{d}x=F(b)-F(a)$ for any $F$ with $F'=f$ (K1.8.1).
- Two parabolas, or a parabola and a line, enclose the area $\tfrac16|a|(v-u)^3$ (K1.8.1).
- For two random numbers between $0$ and $1$, $P(xy\le k)=k-k\ln k$ (K1.8.2).
- An average is an integral divided by the length. The largest of $n$ random numbers has the expected value $\tfrac n{n+1}$ (K1.8.3).
- Sums lie between areas, and limits of sums are integrals (K1.8.4).
- The volume is the integral of the cross sections (K1.8.5).

### Signals to look for

- A probability with a product or a quotient of random numbers, and choices that contain $\ln$: a hyperbola in the unit square.
- "Expected value" of a length or a distance for a random point: an integral divided by a length.
- "The largest of" several random numbers: find $P(M\le t)$ first.
- A sum with very many terms and choices that are far apart: replace it by an area.
- A limit of a sum whose terms contain $k$ and $n$: take out $\tfrac1n$ and look for $\tfrac kn$.
- A solid with a simple shape in one direction: slice in that direction.

### Where this goes next

In this chapter a long sum was replaced by an area. Chapter K1.9 finds the exact value of many sums, also of infinite ones. It takes the derivative of a whole formula with a variable $x$ in it, and then puts a number for $x$.

### Reference cards

- [[area-under-curve]] Areas from reversed derivatives
- [[parabolic-segment-area]] The region between a parabola and a chord
- [[product-of-uniforms]] The product of two random numbers
- [[order-statistics]] The largest and the smallest of several random numbers
- [[cavalieris-principle]] Equal slices, equal volumes
- [[pappus-centroid]] Solids of revolution from the centroid` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. What is the probability that $y\lt x^4$?`,
      answer: "1/5",
      solution: String.raw`The area function has the derivative $x^4$, so it is $\tfrac{x^5}5$. At $x=1$ it is $\tfrac15$.`,
    },
    "ex-arch": {
      kind: "example",
      title: String.raw`One arch of the sine`,
      problem: String.raw`Find the area under one arch of the curve $y=\sin x$, from $0$ to $\pi$.`,
      solution: String.raw`An antiderivative is $-\cos x$. So the area is
$$\int_0^\pi\sin x\,\mathrm{d}x=\bigl[-\cos x\bigr]_0^\pi=1-(-1)=2.$$
It is a whole number, although the arch is curved and has the width $\pi$.`,
    },
    "c-sign": {
      kind: "checkpoint",
      q: String.raw`What is $\displaystyle\int_0^{2\pi}\sin x\,\mathrm{d}x$?`,
      choices: [String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$2\pi$`],
      answer: "A",
      solution: String.raw`$\bigl[-\cos x\bigr]_0^{2\pi}=-1+1=0$. The arch from $\pi$ to $2\pi$ lies below the axis and counts as $-2$. The total __area__ between the curve and the axis is $4$, choice (C), but that is not the integral.`,
    },
    "ex-utah17": {
      kind: "example",
      slug: "2017-utah-state-math-contest-senior-34",
      title: String.raw`A disk and a parabola`,
      solution: String.raw`The curves meet where $y+y^2=2$, so $y=1$ and $x=\pm1$. The region is drawn in {{ref:fig:cap}}. Cut it along the segment from $(-1,1)$ to $(1,1)$.

Below the segment there is a piece of the parabola. The difference of $y=1$ and $y=x^2$ has the roots $\pm1$, so its area is $\tfrac{2^3}6=\tfrac43$.

Above the segment there is a piece of the disk. The radii to $(\pm1,1)$ make a right angle. So it is a quarter of the disk minus a triangle: $\tfrac{2\pi}4-1=\tfrac\pi2-1$.

Together $\tfrac\pi2+\tfrac13$, choice (e).`,
    },
    "p-poly": {
      kind: "practice",
      problem: String.raw`Find the area of the region between the curve $y=6x-x^2$ and the $x$-axis.`,
      answer: "36",
      solution: String.raw`The curve is at least $0$ from $0$ to $6$. By {{ref:thm-segment}} the area is $\tfrac{6^3}6=36$.`,
    },
    "p-sqrt": {
      kind: "practice",
      problem: String.raw`Find the area under $y=\sqrt x$ from $x=0$ to $x=9$.`,
      answer: "18",
      solution: String.raw`An antiderivative of $x^{1/2}$ is $\tfrac23x^{3/2}$. So the area is $\tfrac23\cdot27=18$. This is two thirds of the $9$ by $3$ rectangle around it.`,
    },
    "p-two": {
      kind: "practice",
      problem: String.raw`Find the area of the region between the curves $y=x^2$ and $y=8-x^2$.`,
      answer: "64/3",
      solution: String.raw`The difference is $8-2x^2=-2(x-2)(x+2)$. The area is $\tfrac16\cdot2\cdot4^3=\tfrac{64}3$.`,
    },
    "p-cubicarea": {
      kind: "practice",
      problem: String.raw`The line $y=4x$ and the curve $y=x^3$ enclose two regions. Find the sum of their areas.`,
      answer: "8",
      solution: String.raw`They meet at $x=-2,0,2$. The two regions are equal, since both curves are symmetric about the origin. One has the area
$$\int_0^2(4x-x^3)\,\mathrm{d}x=8-4=4.$$
So the sum is $8$. (The integral from $-2$ to $2$ would be $0$.)`,
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-general-16",
      answer: "3sqrt(3)/4-pi/3",
      hints: [String.raw`The circle touches the parabola at two points with the same height. What does this say about the equation for $y$?`],
      solution: String.raw`The circle is $x^2+(y-a)^2=r^2$. With $x^2=y$ this is a quadratic in $y$: $y^2+(1-2a)y+a^2-r^2=0$. It touches at $(\pm b,c)$, so $y=c$ is a double root, and $2c=2a-1$.

The condition says $a+c=4b^2-1=4c-1$. With $a=c+\tfrac12$ we get $c=\tfrac34$, $a=\tfrac54$ and $b=\pm\tfrac{\sqrt3}2$. Then $r^2=b^2+(a-c)^2=\tfrac34+\tfrac14=1$.

Draw the chord at the height $\tfrac34$. Its length is $\sqrt3$. Between the chord and the parabola the area is $\tfrac{(\sqrt3)^3}6=\tfrac{\sqrt3}2$. Between the chord and the lower arc there is a circular segment. The center is $\tfrac12$ above the chord, so the central angle is $120^\circ$, and the area is $\tfrac\pi3-\tfrac{\sqrt3}4$. The region we want is the difference:
$$\frac{\sqrt3}2-\frac\pi3+\frac{\sqrt3}4=\frac{3\sqrt3}4-\frac\pi3.$$`,
    },
    "ex-amc24": {
      kind: "example",
      slug: "2024-amc-12a-20",
      title: String.raw`An area as a product`,
      solution: String.raw`Let $P$ be at the fraction $p$ of the way from $A$ to $B$, and $Q$ at the fraction $q$ of the way from $A$ to $C$. The triangles $APQ$ and $ABC$ share the angle at $A$, so the ratio of their areas is $pq$. We want $P\left(pq\lt\tfrac12\right)$, and by {{ref:thm-product}} this is
$$\tfrac12-\tfrac12\ln\tfrac12=\tfrac12(1+\ln2)\approx0.847.$$
This lies between $\tfrac34$ and $\tfrac78$, so the answer is (D).`,
    },
    "c-product": {
      kind: "checkpoint",
      q: String.raw`Two numbers are chosen at random between $0$ and $1$. What can you say about the probability that their product is less than $\tfrac14$?`,
      choices: [String.raw`It is $\tfrac14$.`, String.raw`It is $\tfrac12$.`, String.raw`It is more than $\tfrac12$.`, String.raw`It is less than $\tfrac14$.`],
      answer: "C",
      solution: String.raw`The product is smaller than both numbers, so small products are likely. By the formula the probability is $\tfrac14(1+\ln4)\approx0.597$. Choice (A) would be right for one random number. Choice (B) comes from $\tfrac12\cdot\tfrac12=\tfrac14$. But the product can be less than $\tfrac14$ without both numbers being less than $\tfrac12$, so the probability is larger.`,
    },
    "ex-amc25": {
      kind: "example",
      slug: "2025-amc-12a-22",
      title: String.raw`Fix the largest`,
      solution: String.raw`Each of the three numbers is equally likely to be the largest. So compute the probability that the first number $x$ is more than twice each of the others, and multiply by $3$. For a fixed $x$ the other two must each be less than $\tfrac x2$. This has the probability $\left(\tfrac x2\right)^2$. So the answer is
$$3\int_0^1\frac{x^2}4\,\mathrm{d}x=3\cdot\frac1{12}=\frac14,$$
choice (E).`,
    },
    "p-powers": {
      kind: "practice",
      problem: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. What is the probability that $x^2\lt y\lt\sqrt x$?`,
      answer: "1/3",
      solution: String.raw`The area under $\sqrt x$ is $\tfrac23$, and the area under $x^2$ is $\tfrac13$. The difference is $\tfrac13$.`,
    },
    "p-col14": {
      kind: "practice",
      slug: "2014-columbus-state-tournament-48",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Let the side of the square be $1$, $BE=x$ and $CF=y$. Seen from $M$, the point $E$ is $x$ away from the line $BC$ and $\tfrac12$ along it in one direction, and $F$ is $y$ away and $\tfrac12$ along it in the other. So the dot product of the two arrows is $xy-\tfrac14$. The angle is acute when it is positive, so when $xy>\tfrac14$. The probability is
$$1-\left(\tfrac14-\tfrac14\ln\tfrac14\right)=\tfrac34-\tfrac14\ln4=\frac{3-\ln4}4,$$
choice (C).`,
    },
    "p-col18": {
      kind: "practice",
      slug: "2018-columbus-state-tournament-44",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Divide by $b$: $u=\tfrac xb$ and $v=\tfrac yb$ are random numbers between $0$ and $1$. The condition $\sqrt{xy}>a$ becomes $uv>\tfrac{a^2}{b^2}=\tfrac1{e^2}$. With $k=e^{-2}$ we have $k-k\ln k=k+2k=\tfrac3{e^2}$. So the probability is $1-\tfrac3{e^2}$ and $m=3$, choice (A).`,
    },
    "p-ratio": {
      kind: "practice",
      problem: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. The probability that $y\lt e^{-x}$ is $1-\dfrac1c$. Find $c$.`,
      answer: "e",
      solution: String.raw`The area under $e^{-x}$ from $0$ to $1$ is $\bigl[-e^{-x}\bigr]_0^1=1-\tfrac1e$.`,
    },
    "p-real": {
      kind: "practice",
      problem: String.raw`The numbers $b$ and $c$ are chosen at random between $0$ and $1$. What is the probability that $x^2+2bx+c=0$ has two different real solutions?`,
      answer: "1/3",
      solution: String.raw`The discriminant must be positive: $4b^2-4c>0$, so $c\lt b^2$. The probability is $\int_0^1b^2\,\mathrm{d}b=\tfrac13$.`,
    },
    "c-avg": {
      kind: "checkpoint",
      q: String.raw`What is the average of $x^2$ for $0\le x\le3$?`,
      choices: [String.raw`$3$`, String.raw`$4.5$, the average of $0$ and $9$`, String.raw`$2.25$, the value at the middle`, String.raw`$9$`],
      answer: "A",
      solution: String.raw`$\tfrac13\int_0^3x^2\,\mathrm{d}x=\tfrac13\cdot9=3$. The curve is convex, so it lies below its chord, and the average is less than $4.5$. And by Jensen's inequality it is more than the value $2.25$ at the middle.`,
    },
    "ex-hmmt18": {
      kind: "example",
      slug: "2018-hmmt-february-geometry-7",
      title: String.raw`When is an average largest?`,
      solution: String.raw`Put $A$ at $0$ and $B$ at $14$ on the $x$-axis. The triangle with the sides $13$, $14$, $15$ has the height $12$ over $AB$, with the foot at $5$. Let $f(x)$ be the height of the sides $AC$ and $BC$ over the point $x$. If $AD=d$, then the expected length of $EF$ is
$$\frac1d\int_0^df(x)\,\mathrm{d}x=\frac{A(d)}d.$$
This is a fraction, and Section K1.6.3 tells its value at a turning point: the derivative of the numerator divided by that of the denominator, which is $\tfrac{f(d)}1$. So __the average is largest where it equals the height at the end__. That makes sense. As long as the next height is more than the average, it pulls the average up.

Until $d=5$ the heights only rise, so the average is still less than the height. So $d>5$. There the height is $f(d)=\tfrac43(14-d)$, and the area is the whole triangle, $84$, minus a right triangle: $A(d)=84-\tfrac23(14-d)^2$. With $u=14-d$:
$$84-\tfrac23u^2=\tfrac43u(14-u),\qquad u^2-28u+126=0.$$
So $u=14-\sqrt{70}$, and $AD=\sqrt{70}$.`,
    },
    "ex-layers": {
      kind: "example",
      title: String.raw`Two ways to one average`,
      problem: String.raw`Two numbers are chosen at random between $0$ and $1$. What is the expected value of the distance between them?`,
      solution: String.raw`The distance is the largest minus the smallest. The expected values are $\tfrac23$ and $\tfrac13$, so the answer is $\tfrac13$.

Here is a check with an integral. Fix $x$. The average distance to a random $y$ is the area of two triangles, $\tfrac{x^2}2+\tfrac{(1-x)^2}2$. Its average over $x$ is $\tfrac16+\tfrac16=\tfrac13$.`,
    },
    "p-avgsin": {
      kind: "practice",
      problem: String.raw`The average of $\sin x$ for $0\le x\le\pi$ is $\dfrac k\pi$. Find $k$.`,
      answer: "2",
      solution: String.raw`The area under the arch is $2$, and the length is $\pi$.`,
    },
    "p-col19": {
      kind: "practice",
      slug: "2019-columbus-state-tournament-40",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Fix the first point. The central angle $\theta$ between the points is spread evenly from $0$ to $\pi$, and the distance is $2\sin\tfrac\theta2$. An antiderivative is $-4\cos\tfrac\theta2$. So the average is
$$\frac1\pi\Bigl[-4\cos\tfrac\theta2\Bigr]_0^\pi=\frac4\pi,$$
choice (D).`,
    },
    "p-chmmc16": {
      kind: "practice",
      slug: "2016-chmmc-individual-11",
      answer: "5/12",
      solution: String.raw`Since $a,b\ge0$, $p$ rises from $0$ to $1$. So it has a root there exactly when $p(0)\le0\le p(1)$, that is, $-(a+b)\le c\le0$. Since $c$ lies in an interval of length $2$, the probability for given $a$ and $b$ is half of the smaller of $a+b$ and $1$.

We need the average of this smaller number. It is $1$ minus the average of the missing part $1-(a+b)$ where $a+b\lt1$. For a fixed $a$ the missing parts have the integral $\int_0^{1-a}(1-a-b)\,\mathrm{d}b=\tfrac{(1-a)^2}2$, and $\int_0^1\tfrac{(1-a)^2}2\,\mathrm{d}a=\tfrac16$. So the average is $\tfrac56$ and the probability is $\tfrac5{12}$.`,
    },
    "p-five": {
      kind: "practice",
      problem: String.raw`Five numbers are chosen at random between $0$ and $12$. What is the expected value of the largest?`,
      answer: "10",
      solution: String.raw`For numbers between $0$ and $1$ it is $\tfrac56$. Multiply by $12$.`,
    },
    "p-square": {
      kind: "practice",
      problem: String.raw`A point is chosen at random on a stick of length $1$, and the stick is broken there. What is the expected value of the product of the two lengths?`,
      answer: "1/6",
      solution: String.raw`With the break at $x$ the product is $x(1-x)$. Its average is $\int_0^1(x-x^2)\,\mathrm{d}x=\tfrac12-\tfrac13=\tfrac16$.`,
    },
    "p-dart": {
      kind: "practice",
      problem: String.raw`A point is chosen at random inside a circle of radius $3$. What is the expected value of its distance from the center?`,
      answer: "2",
      hints: [String.raw`What is the probability that the distance is at most $t$?`],
      solution: String.raw`The distance is at most $t$ with the probability $\tfrac{\pi t^2}{9\pi}=\tfrac{t^2}9$. So its density is $\tfrac{2t}9$, and the expected value is $\int_0^3t\cdot\tfrac{2t}9\,\mathrm{d}t=\tfrac2{27}\cdot27=2$. It is not $\tfrac32$, because there is more room far from the center.`,
    },
    "ex-floor": {
      kind: "example",
      title: String.raw`The whole part of a long sum`,
      problem: String.raw`Find the greatest integer that is at most $1+\dfrac1{\sqrt2}+\dfrac1{\sqrt3}+\cdots+\dfrac1{\sqrt{100}}$.`,
      solution: String.raw`An antiderivative of $x^{-1/2}$ is $2\sqrt x$. So the sum $S$ satisfies
$$2\sqrt{101}-2\le S\le1+2\sqrt{100}-2=19.$$
The left side is more than $2\cdot10-2=18$. Also $S\lt19$, since the function really falls. So the answer is $18$.`,
    },
    "ex-col20": {
      kind: "example",
      slug: "2020-columbus-state-tournament-49",
      title: String.raw`Take out one over n`,
      solution: String.raw`The term number $k$ is
$$\frac1{\sqrt{4n^2-k^2}}=\frac1n\cdot\frac1{\sqrt{4-\left(\frac kn\right)^2}}.$$
So the limit is $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{4-x^2}}$. Which function has this derivative? Let $y=\arcsin\tfrac x2$, so $\sin y=\tfrac x2$. Implicit differentiation gives $y'\cos y=\tfrac12$, and $\cos y=\sqrt{1-\tfrac{x^2}4}$. So
$$y'=\frac1{2\sqrt{1-\frac{x^2}4}}=\frac1{\sqrt{4-x^2}}.$$
The integral is $\arcsin\tfrac12-\arcsin0=\tfrac\pi6$, choice (A).`,
    },
    "c-riemann": {
      kind: "checkpoint",
      q: String.raw`What is $\displaystyle\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\right)$?`,
      choices: [String.raw`$0$, because every term goes to $0$`, String.raw`$\tfrac12$`, String.raw`$\ln2$`, String.raw`There is no limit, because the sum of reciprocals grows without end`],
      answer: "C",
      solution: String.raw`The term number $k$ is $\tfrac1{n+k}=\tfrac1n\cdot\tfrac1{1+k/n}$. So the limit is $\int_0^1\tfrac{\mathrm{d}x}{1+x}=\ln2$. Choice (A) forgets that the number of terms grows while the terms shrink. All $n$ terms lie between $\tfrac1{2n}$ and $\tfrac1n$, so the sum lies between $\tfrac12$ and $1$.`,
    },
    "p-utah15": {
      kind: "practice",
      slug: "2015-utah-state-math-contest-senior-36",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The sum is close to $\int_0^{10{,}000}\sqrt x\,\mathrm{d}x=\tfrac23\cdot10{,}000^{3/2}=\tfrac23\cdot1{,}000{,}000\approx666{,}667$, choice (d). By {{ref:thm-sumbound}} the error is at most about the largest term, $100$.`,
    },
    "p-power7": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{n\to\infty}\frac{1^7+2^7+\cdots+n^7}{n^8}$.`,
      answer: "1/8",
      solution: String.raw`Take out $\tfrac1n$. The other factors are $\left(\tfrac kn\right)^7$. So the limit is $\int_0^1x^7\,\mathrm{d}x=\tfrac18$.`,
    },
    "p-col21": {
      kind: "practice",
      slug: "2021-columbus-state-tournament-30",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Each root is $n\sqrt{4-\left(\tfrac kn\right)^2}$, so one factor $\tfrac1n$ remains in front, and $L=\int_0^1\sqrt{4-x^2}\,\mathrm{d}x$. Do not look for an antiderivative. This is the area under a circle of radius $2$ from $x=0$ to $x=1$. It consists of a right triangle with the legs $1$ and $\sqrt3$ and a sector of $30^\circ$: $\tfrac{\sqrt3}2+\tfrac{4\pi}{12}=\tfrac{\sqrt3}2+\tfrac\pi3$. So $mn=6$, and $2021=6\cdot336+5$. The remainder is $5$, choice (C).`,
    },
    "p-odd": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{5n}\right)$. The answer is $\ln m$ for a whole number $m$. Find $m$.`,
      answer: "5",
      solution: String.raw`There are $4n$ terms, and the term number $k$ is $\tfrac1n\cdot\tfrac1{1+k/n}$. Now $\tfrac kn$ runs from $0$ to $4$. So the limit is $\int_0^4\tfrac{\mathrm{d}x}{1+x}=\ln5$.`,
    },
    "p-cuberoots": {
      kind: "practice",
      problem: String.raw`Let $S=\sqrt[3]1+\sqrt[3]2+\cdots+\sqrt[3]{1000}$. Find the whole number closest to $\dfrac S{100}$.`,
      answer: "75",
      solution: String.raw`An antiderivative of $x^{1/3}$ is $\tfrac34x^{4/3}$. So $\int_0^{1000}\sqrt[3]x\,\mathrm{d}x=\tfrac34\cdot10{,}000=7500$. The function rises, so $S$ is between $7500$ and $7500+10$. So $\tfrac S{100}$ is between $75$ and $75.1$.`,
    },
    "ex-aime23": {
      kind: "example",
      slug: "2023-aime-ii-14",
      title: String.raw`Water in a tilted cube`,
      solution: String.raw`__The cube.__ Let the edge be $s$. In the vertical plane of the rectangle $ABDC$, the edge $AB$ rises by $2$, and the diagonal $AC=s\sqrt2$, which is perpendicular to it, rises by $8$. If $AB$ makes the angle $\varphi$ with the horizontal, then $s\sin\varphi=2$ and $s\sqrt2\cos\varphi=8$. So $\tfrac4{s^2}+\tfrac{32}{s^2}=1$ and $s=6$.

The two other edges at $A$ rise together by $8$, and by symmetry by $4$ each. So the point that lies at the fractions $a$, $b$, $c$ along the three edges has the height $2a+4b+4c$.

__The slices.__ Slice perpendicular to $AB$. Each slice is a $6$ by $6$ square. At the fraction $a$, the dry part is where $4b+4c>7-2a$, that is, $b+c>\tfrac{7-2a}4$. Since this bound is between $1$ and $2$, the dry part is a corner triangle. Its legs are the fraction $2-\tfrac{7-2a}4=\tfrac{1+2a}4$ of the side. So it is the fraction $\tfrac{(1+2a)^2}{32}$ of the square.

__The integral.__ The dry fraction of the cube is
$$\int_0^1\frac{(1+2a)^2}{32}\,\mathrm{d}a=\left[\frac{(1+2a)^3}{192}\right]_0^1=\frac{26}{192}=\frac{13}{96}.$$
The water fills $\tfrac{83}{96}\cdot216=\tfrac{747}4$ cubic meters, and $m+n=751$.`,
    },
    "c-cav": {
      kind: "checkpoint",
      q: String.raw`A stack of coins is pushed so that it leans and bends. What happens to its volume?`,
      choices: [String.raw`It grows, because the side surface gets larger.`, String.raw`It stays the same, because every slice keeps its area.`, String.raw`It shrinks, because the stack gets lower.`, String.raw`It depends on how far it is pushed.`],
      answer: "B",
      solution: String.raw`Each slice at each height is the same coin, only moved sideways. So the cross sections have the same areas as before. This is Cavalieri's principle. Choice (A) is right about the surface, but the surface does not decide the volume.`,
    },
    "ex-torus": {
      kind: "example",
      title: String.raw`A ring without an integral`,
      problem: String.raw`A circle of radius $2$ turns around a line in its plane at the distance $5$ from its center. Find the volume of the ring.`,
      solution: String.raw`The area is $4\pi$ and the centroid is the center. So the volume is $4\pi\cdot2\pi\cdot5=40\pi^2$.`,
    },
    "p-amc25": {
      kind: "practice",
      slug: "2025-amc-12b-12",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Slice with vertical lines. The blade always stays vertical, and its middle $B$ moves along the arc. So on each vertical line that it reaches, the blade covers exactly one segment of length $3.5$. The arc has the horizontal width $2\cdot3\sin30^\circ=3$. By Cavalieri's principle, for areas, the region is as large as a rectangle of $3$ by $3.5$: $10.50$, choice (C).`,
    },
    "p-revolve": {
      kind: "practice",
      problem: String.raw`The region under $y=\sqrt x$ from $x=0$ to $x=6$ turns around the $x$-axis. The volume of the solid is $k\pi$. Find $k$.`,
      answer: "18",
      solution: String.raw`The slices are disks with the area $\pi x$. So the volume is $\pi\int_0^6x\,\mathrm{d}x=18\pi$. It is half of the cylinder around the solid.`,
    },
    "p-cap": {
      kind: "practice",
      problem: String.raw`A ball of radius $5$ is cut by a plane at the distance $3$ from its center. The volume of the smaller part is $\dfrac{k\pi}3$. Find $k$.`,
      answer: "52",
      solution: String.raw`The slices have the area $\pi(25-x^2)$ for $3\le x\le5$. So the volume is
$$\pi\left[25x-\tfrac{x^3}3\right]_3^5=\pi\left(50-\tfrac{98}3\right)=\tfrac{52}3\pi.$$`,
    },
    "p-col22": {
      kind: "practice",
      slug: "2022-columbus-state-tournament-1",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      hints: [String.raw`Slice perpendicular to the line $y=x$. Which number describes the place of a slice, and what is its radius?`],
      solution: String.raw`The curves meet at $x=0$ and $x=1$. Take the point $(x,2x^2-x)$ of the parabola. Its distance from the line $y=x$ is the radius of a slice:
$$R=\frac{x-(2x^2-x)}{\sqrt2}=\sqrt2\,x(1-x).$$
The foot of the perpendicular has the distance $s=\tfrac{x+(2x^2-x)}{\sqrt2}=\sqrt2\,x^2$ from the origin. This is the place of the slice. When $x$ changes a little, $s$ changes $\tfrac{\mathrm{d}s}{\mathrm{d}x}=2\sqrt2\,x$ times as much. So by the chain rule the volume up to $x$ has the derivative $\pi R^2\cdot2\sqrt2\,x$, and
$$\begin{aligned}V&=\pi\int_0^12x^2(1-x)^2\cdot2\sqrt2\,x\,\mathrm{d}x\\&=4\sqrt2\,\pi\int_0^1(x^3-2x^4+x^5)\,\mathrm{d}x.\end{aligned}$$
The last integral is $\tfrac14-\tfrac25+\tfrac16=\tfrac1{60}$, so $V=\pi\sqrt2\cdot\tfrac1{15}$ and $n-m=14$, choice (E).`,
    },
    "p-wedge": {
      kind: "practice",
      problem: String.raw`The base of a solid is the disk $x^2+y^2\le9$. Every cross section perpendicular to the $x$-axis is a square with one side in the base. Find the volume.`,
      answer: "144",
      solution: String.raw`At $x$ the side of the square is the chord $2\sqrt{9-x^2}$, so its area is $4(9-x^2)$. The volume is
$$\int_{-3}^34(9-x^2)\,\mathrm{d}x=4\cdot\frac{6^3}6=144,$$
by {{ref:thm-segment}}.`,
    },
    "r-int": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\int_0^2(3x^2+2x)\,\mathrm{d}x$.`,
      answer: "12",
      solution: String.raw`An antiderivative is $x^3+x^2$. So the value is $8+4=12$.`,
    },
    "r-seg": {
      kind: "practice",
      problem: String.raw`Find the area of the region between $y=x^2$ and $y=2x$.`,
      answer: "4/3",
      solution: String.raw`The difference has the roots $0$ and $2$. The area is $\tfrac{2^3}6=\tfrac43$.`,
    },
    "r-avg": {
      kind: "practice",
      problem: String.raw`Find the average of $x^3$ for $0\le x\le2$.`,
      answer: "2",
      solution: String.raw`$\tfrac12\cdot\tfrac{2^4}4=2$.`,
    },
    "r-cos": {
      kind: "practice",
      problem: String.raw`Find the area under $y=\sin x$ from $x=0$ to $x=\dfrac\pi3$.`,
      answer: "1/2",
      solution: String.raw`$\bigl[-\cos x\bigr]_0^{\pi/3}=-\tfrac12+1=\tfrac12$.`,
    },
    "r-speed": {
      kind: "practice",
      problem: String.raw`A car has the speed $6t-t^2$ meters per second at the time $t$ seconds, for $0\le t\le6$. How many meters does it travel in these $6$ seconds?`,
      answer: "36",
      solution: String.raw`The speed is the derivative of the distance. So the distance is the area under the speed curve: $\tfrac{6^3}6=36$.`,
    },
    "r-lim": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{n\to\infty}\frac{1^5+2^5+\cdots+n^5}{n^6}$.`,
      answer: "1/6",
      solution: String.raw`The limit is $\int_0^1x^5\,\mathrm{d}x=\tfrac16$.`,
    },
    "r-prob": {
      kind: "practice",
      problem: String.raw`Two numbers $x$ and $y$ are chosen at random between $0$ and $1$. What is the probability that $x>y^2$?`,
      answer: "2/3",
      solution: String.raw`$x\le y^2$ has the probability $\int_0^1y^2\,\mathrm{d}y=\tfrac13$. So the answer is $\tfrac23$.`,
    },
    "r-prodhalf": {
      kind: "practice",
      problem: String.raw`Two numbers are chosen at random between $0$ and $1$. The probability that their product is less than $\dfrac1e$ is $\dfrac ke$. Find $k$.`,
      answer: "2",
      solution: String.raw`With $k=\tfrac1e$ in the formula, $\tfrac1e-\tfrac1e\ln\tfrac1e=\tfrac1e+\tfrac1e=\tfrac2e$.`,
    },
    "r-max": {
      kind: "practice",
      problem: String.raw`Four numbers are chosen at random between $0$ and $1$. What is the expected value of the largest minus the smallest?`,
      answer: "3/5",
      solution: String.raw`The expected values are $\tfrac45$ and $\tfrac15$.`,
    },
    "r-rev": {
      kind: "practice",
      problem: String.raw`The region under $y=x^2$ from $x=0$ to $x=5$ turns around the $x$-axis. The volume of the solid is $k\pi$. Find $k$.`,
      answer: "625",
      solution: String.raw`The slices have the area $\pi x^4$. So the volume is $\pi\cdot\tfrac{5^5}5=625\pi$.`,
    },
    "r-floor": {
      kind: "practice",
      problem: String.raw`Find the greatest integer that is at most $1+\dfrac1{\sqrt2}+\dfrac1{\sqrt3}+\cdots+\dfrac1{\sqrt{2500}}$.`,
      answer: "98",
      solution: String.raw`The sum is more than $2\sqrt{2501}-2>98$ and less than $1+2\sqrt{2500}-2=99$.`,
    },
    "r-ln2": {
      kind: "practice",
      problem: String.raw`Prove that $\dfrac1{n+1}+\dfrac1{n+2}+\cdots+\dfrac1{2n}\lt\ln2$ for every positive whole number $n$.`,
      proof: true,
      solution: String.raw`The function $\tfrac1x$ falls. So $\tfrac1{k+1}$ is less than the area under it from $k$ to $k+1$. Add this for $k=n$ to $2n-1$. The sum is less than $\int_n^{2n}\tfrac1x\,\mathrm{d}x=\ln2n-\ln n=\ln2$.`,
    },
    "ch-triangle": {
      kind: "practice",
      problem: String.raw`Three numbers are chosen at random between $0$ and $1$. What is the probability that they are the side lengths of a triangle?`,
      answer: "1/2",
      solution: String.raw`They are not if one number is at least the sum of the two others. Fix this number as $x$. The pairs $(y,z)$ with $y+z\le x$ form a triangle of area $\tfrac{x^2}2$. So for one chosen number the probability is $\int_0^1\tfrac{x^2}2\,\mathrm{d}x=\tfrac16$. The three cases exclude each other, except with probability $0$. So the probability of no triangle is $\tfrac12$, and the answer is $1-\tfrac12=\tfrac12$.`,
    },
    "ch-million": {
      kind: "practice",
      problem: String.raw`Find the greatest integer that is at most $\displaystyle\sum_{k=4}^{1{,}000{,}000}\frac1{\sqrt[3]k}$.`,
      answer: "14996",
      solution: String.raw`An antiderivative of $x^{-1/3}$ is $\tfrac32x^{2/3}$. The function falls. So the sum is between
$$\int_4^{1{,}000{,}001}x^{-1/3}\,\mathrm{d}x\quad\text{and}\quad\int_3^{1{,}000{,}000}x^{-1/3}\,\mathrm{d}x.$$
The right one is $15{,}000-\tfrac32\sqrt[3]9\approx14{,}996.88$. The left one is a little more than $15{,}000-\tfrac32\sqrt[3]{16}\approx14{,}996.22$. So the whole part is $14{,}996$.`,
    },
    "ch-three": {
      kind: "practice",
      problem: String.raw`Three numbers are chosen at random between $0$ and $1$. The probability that their product is less than $\dfrac1e$ is $\dfrac c{e}$. Find $c$.`,
      answer: "5/2",
      solution: String.raw`Let $k=\tfrac1e$. Fix the third number $z$. If $z\le k$, the product is always small enough. This contributes $k$. If $z>k$, the product of the other two must be at most $\tfrac kz$. By {{ref:thm-product}} this has the probability
$$\frac kz-\frac kz\ln\frac kz=\frac kz\bigl(1-\ln k+\ln z\bigr)=\frac kz(2+\ln z).$$
An antiderivative of $\tfrac{2+\ln z}z$ is $2\ln z+\tfrac12(\ln z)^2$, as the chain rule confirms. From $k$ to $1$ this gives $0-\left(-2+\tfrac12\right)=\tfrac32$. So the probability is $k+\tfrac32k=\tfrac5{2e}$.`,
    },
    "ch-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-geometry-9",
      answer: "(23-16sqrt(2))/3",
      hints: [String.raw`The circumcenter is the midpoint of $P_1P_3$. Fix the position of $P_3$ and let $P_2$ move.`],
      solution: String.raw`The angle at $P_2$ is right, so the circumcenter is the midpoint of $P_1P_3$. Put the square at $0\le x,y\le1$ with $P_2=(p,0)$.

If $P_1$ and $P_3$ are on the left and the right side, the midpoint lies on the line $x=\tfrac12$, which has no area. Now let $P_1=(0,a)$ be on the left and $P_3=(c,1)$ on the top side. The right angle gives $a=p(c-p)$. For a fixed $c$ this takes every value from $0$ to $\tfrac{c^2}4$. The midpoint is $(x,y)=\left(\tfrac c2,\tfrac{1+a}2\right)$. So it fills the region
$$0\le x\le\tfrac12,\qquad\tfrac12\le y\le\tfrac12+\tfrac{x^2}2.$$
All other cases are rotations and reflections of this one, $8$ in all.

Measure from the center of the square: $u=\tfrac12-x$ and $v=y-\tfrac12$. In the quarter with $u,v\ge0$ the region consists of the part under the curve $v=\tfrac12\left(\tfrac12-u\right)^2$ and its mirror image in $u=v$. Each has the area
$$\int_0^{1/2}\tfrac12\left(\tfrac12-u\right)^2\mathrm{d}u=\tfrac16\cdot\tfrac18=\tfrac1{48}.$$
They overlap. The curves meet at $u=v=k$ with $k=\tfrac12\left(\tfrac12-k\right)^2$, so $k=\tfrac32-\sqrt2$. The overlap is twice the area under the curve from $0$ to $k$, minus the square that is counted twice. With $\left(\tfrac12-k\right)^3=(\sqrt2-1)^3=5\sqrt2-7$ it is
$$2\cdot\tfrac16\left(\tfrac18-5\sqrt2+7\right)-k^2=\tfrac{57}{24}-\tfrac{5\sqrt2}3-\tfrac{17}4+3\sqrt2=\tfrac{4\sqrt2}3-\tfrac{15}8.$$
So a quarter of the region has the area $\tfrac1{24}-\tfrac{4\sqrt2}3+\tfrac{15}8=\tfrac{23}{12}-\tfrac{4\sqrt2}3$, and the whole region has $\tfrac{23-16\sqrt2}3$.`,
    },
    "ch-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-geometry-8",
      answer: "2+4ln(2)",
      hints: [String.raw`When is $P_1$ not a vertex? It depends only on $P_0$ and $P_2$.`],
      solution: String.raw`The expected number of vertices is the sum of six equal probabilities. So we look for the probability $q$ that $P_1$ is __not__ a vertex. This happens when $P_1$ lies in the triangle $OP_0P_2$.

Let $OP_0=a$ and $OP_2=b$. The ray of $P_1$ bisects the angle of $120^\circ$ at $O$. It leaves the triangle at the distance $t$ with $\tfrac12at\sin60^\circ+\tfrac12bt\sin60^\circ=\tfrac12ab\sin120^\circ$, so $t=\tfrac{ab}{a+b}$. This is less than $1$, so it is the probability for given $a$ and $b$.

Average first over $b$. Since $\tfrac{ab}{a+b}=a-\tfrac{a^2}{a+b}$,
$$\int_0^1\frac{ab}{a+b}\,\mathrm{d}b=a-a^2\ln\frac{1+a}a.$$
Now average over $a$. The product rule helps to find an antiderivative of the second part. The derivative of $\tfrac{a^3}3\ln\tfrac{1+a}a$ is
$$\begin{aligned}&a^2\ln\frac{1+a}a+\frac{a^3}3\left(\frac1{1+a}-\frac1a\right)\\&\quad=a^2\ln\frac{1+a}a-\frac13\cdot\frac{a^2}{1+a}.\end{aligned}$$
And $\tfrac{a^2}{1+a}=a-1+\tfrac1{1+a}$ has the integral $\tfrac12-1+\ln2$. So
$$\int_0^1a^2\ln\frac{1+a}a\,\mathrm{d}a=\frac{\ln2}3+\frac13\left(\ln2-\frac12\right)=\frac{2\ln2}3-\frac16.$$
(The term $a^3\ln\tfrac{1+a}a$ goes to $0$ as $a$ goes to $0$.) Therefore $q=\tfrac12-\tfrac{2\ln2}3+\tfrac16=\tfrac23(1-\ln2)$, and the expected number is $6(1-q)=2+4\ln2$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-int", "r-seg", "r-avg", "r-cos", "r-speed", "r-lim", "r-prob", "r-prodhalf", "r-max", "r-rev", "r-floor", "r-ln2"] },
  challenge: { title: "Challenge Problems", items: ["ch-triangle", "ch-million", "ch-three", "ch-cmimc19", "ch-hmmt16"] },
  marks: { hard: ["p-smt22", "p-dart", "p-col22", "ch-cmimc19"], veryHard: ["ch-hmmt16"] },
};
