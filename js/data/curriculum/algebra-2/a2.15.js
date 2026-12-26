// New curriculum, Algebra II, Chapter A2.15: Introduction to Trigonometry (algebra-2/A2.15).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.15.md (batch plan:
// curriculum/batches/B11-trigonometry-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_15.py; the figures by figures/a2_15.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.15"] = {
  title: "Introduction to Trigonometry",
  opening: {
    body: String.raw`Stand $50$ meters from the foot of a tower and look up at its top. The line of sight rises at some angle, say $40^\circ$, and the tower, the ground and the line of sight form a right triangle. Every right triangle with a $40^\circ$ angle has the same shape, so in all of them the side opposite the $40^\circ$ angle divided by the side next to it is one and the same number. Find that number once, on a small triangle drawn on paper, and the height of the tower is $50$ times it. No one has to climb the tower.

{{item:open-ratio}}

This chapter turns that observation into a tool. It names the six ratios of an acute angle (A2.15.1) and finds them exactly for $30^\circ$, $45^\circ$, $60^\circ$ and, by two constructions, for $15^\circ$, $18^\circ$, $36^\circ$ and their relatives (A2.15.2). It proves how the ratios grow and shrink as the angle grows (A2.15.3) and how any one of them determines all the others (A2.15.4). Then it uses them to solve right triangles, including figures that become right triangles once an altitude is drawn (A2.15.5), and to measure heights and distances (A2.15.6). Throughout, angles are measured in degrees and are acute, apart from the two endpoint values at $0^\circ$ and $90^\circ$; Chapter A2.16 defines the functions for every angle.

### What you need

- Angles, parallel lines and the exterior angle of a triangle (G1.1); isosceles triangles (G1.2.3).
- Similar triangles (G1.3) and the angle bisector theorem (G1.3.4).
- The Pythagorean theorem, the $45^\circ$–$45^\circ$–$90^\circ$ and $30^\circ$–$60^\circ$–$90^\circ$ triangles, and altitudes in right triangles (G1.4).
- Quadratic equations and root selection (A1.5); rationalizing denominators (A1.4); AM–GM (A2.11).`
  },
  sections: {
    "A2.15.1": {
      body: String.raw`In a right triangle, fix one of the two acute angles and call it $\theta$. The side across from the right angle is the __hypotenuse__; of the two legs, the one across from $\theta$ is the __opposite__ side and the one that forms $\theta$ with the hypotenuse is the __adjacent__ side.

:::theorem thm-well | The ratios depend only on the angle | trigonometric ratio
If two right triangles have an acute angle of the same size $\theta$, then the ratio of any two of their sides, taken in corresponding positions relative to $\theta$, is the same in both.
:::

__Proof.__ The two triangles have the angle $\theta$ and the right angle in common, so they are similar (AA, G1.3). Corresponding sides of similar triangles are proportional: if the second is $k$ times the first, then (opposite$_2$)/(hypotenuse$_2$) $=\dfrac{k\cdot\text{opposite}_1}{k\cdot\text{hypotenuse}_1}=$ (opposite$_1$)/(hypotenuse$_1$), and the same for every pair of sides. $\square$

So each ratio is a function of the angle alone. The six of them have names:
$$\begin{gathered}\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},\quad\csc\theta=\frac{\text{hypotenuse}}{\text{opposite}},\\\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}},\quad\sec\theta=\frac{\text{hypotenuse}}{\text{adjacent}},\\\tan\theta=\frac{\text{opposite}}{\text{adjacent}},\quad\cot\theta=\frac{\text{adjacent}}{\text{opposite}}.\end{gathered}$$
These are the __sine__, __cosecant__, __cosine__, __secant__, __tangent__ and __cotangent__ of $\theta$. In each row the second is the reciprocal of the first, and dividing the first two gives $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ and $\cot\theta=\dfrac{\cos\theta}{\sin\theta}$.

__The other acute angle.__ The two acute angles of a right triangle add to $90^\circ$, and the side opposite one is adjacent to the other. So for an acute angle $\theta$,
$$\sin\left(90^\circ-\theta\right)=\cos\theta,\qquad\tan\left(90^\circ-\theta\right)=\cot\theta,$$
and likewise with the roles reversed. The "co" in cosine, cotangent and cosecant means "of the complement".

__The unit quarter circle.__ The cleanest triangle to read the ratios from has hypotenuse $1$. Put the vertex of $\theta$ at the origin $O$, one side along the positive $x$-axis, and let the other side meet the circle of radius $1$ about $O$ at $P$ ({{ref:fig:unit}}). The perpendicular from $P$ to the $x$-axis has foot $H$, and in the right triangle $OHP$ the hypotenuse is $1$, so
$$OH=\cos\theta,\qquad HP=\sin\theta,\qquad P=(\cos\theta,\sin\theta).$$
The same ray meets the vertical line $x=1$ at $T$; the right triangle $OAT$, with $A=(1,0)$, has adjacent side $1$, so $AT=\tan\theta$. Sine, cosine and tangent are three lengths in one picture.

{{fig:unit}}

To find all six ratios from one, draw any right triangle with that ratio, complete it with the Pythagorean theorem, and read the others off.

{{item:c-ratio}}

{{item:ex-ahsme83}}

{{item:ex-ahsme72}}

### Practice

{{item:p-lehigh06}}

{{item:pp-alt}}

{{item:p-fermat22}}`
    },
    "A2.15.2": {
      body: String.raw`Two triangles give the values at $30^\circ$, $45^\circ$ and $60^\circ$. Half a square, cut along a diagonal, has legs $1$, $1$ and hypotenuse $\sqrt2$, with two $45^\circ$ angles. Half an equilateral triangle of side $2$, cut along an altitude, has hypotenuse $2$, short leg $1$ opposite the $30^\circ$ angle and long leg $\sqrt3$ opposite the $60^\circ$ angle (G1.4). Reading the ratios:

| $\theta$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
|---|---|---|---|
| $0^\circ$ | $0$ | $1$ | $0$ |
| $30^\circ$ | $\frac12$ | $\frac{\sqrt3}2$ | $\frac{\sqrt3}3$ |
| $45^\circ$ | $\frac{\sqrt2}2$ | $\frac{\sqrt2}2$ | $1$ |
| $60^\circ$ | $\frac{\sqrt3}2$ | $\frac12$ | $\sqrt3$ |
| $90^\circ$ | $1$ | $0$ | undefined |

The rows for $0^\circ$ and $90^\circ$ are not ratios of a triangle, which has no zero or right acute angle. They are the natural values from {{ref:fig:unit}}: as $\theta$ shrinks to $0^\circ$ the point $P$ moves to $(1,0)$, and as $\theta$ grows to $90^\circ$ it moves to $(0,1)$, where the ray never meets the line $x=1$. We use them as definitions: $\sin0^\circ=\cos90^\circ=0$, $\cos0^\circ=\sin90^\circ=1$, $\tan0^\circ=0$. Chapter A2.16 confirms them as the values of the functions of any angle.

There is no need to memorize the table: the two triangles produce it in a moment. Other angles take a construction.

:::theorem thm-half | Halving an angle | ; half-angle construction
In a right triangle $ABC$ with the right angle at $C$, let $\theta=\angle A$, and extend $CA$ beyond $A$ to the point $D$ with $AD=AB$. Then $\angle ADB=\dfrac\theta2$, and
$$\tan\frac\theta2=\frac{BC}{AC+AB}=\frac{\sin\theta}{1+\cos\theta}.$$
:::

__Proof.__ Triangle $ABD$ is isosceles with $AD=AB$, so its base angles $\angle ADB$ and $\angle ABD$ are equal (G1.2.3). The angle $\theta$ at $A$ is an exterior angle of triangle $ABD$, so it equals the sum of these two base angles (G1.1), and each is $\frac\theta2$. In the right triangle $BCD$ the angle at $D$ is $\frac\theta2$, its opposite side is $BC$ and its adjacent side is $CD=CA+AD=AC+AB$. Dividing the numerator and denominator by $AB$ gives the second form. $\square$

__The values at $15^\circ$ and $75^\circ$.__ Start from the $30^\circ$ angle of the triangle with sides $1$, $\sqrt3$, $2$ ({{ref:fig:half}}). Then $CD=2+\sqrt3$, and
$$\begin{gathered}\tan15^\circ=\frac1{2+\sqrt3}=2-\sqrt3,\\\tan75^\circ=\cot15^\circ=2+\sqrt3.\end{gathered}$$
The hypotenuse $BD$ satisfies $BD^2=1+\left(2+\sqrt3\right)^2=8+4\sqrt3=\left(\sqrt6+\sqrt2\right)^2$, so $BD=\sqrt6+\sqrt2$ and
$$\begin{gathered}\sin15^\circ=\cos75^\circ=\frac{\sqrt6-\sqrt2}4,\\\cos15^\circ=\sin75^\circ=\frac{\sqrt6+\sqrt2}4,\end{gathered}$$
after rationalizing $\frac1{\sqrt6+\sqrt2}$ and $\frac{2+\sqrt3}{\sqrt6+\sqrt2}$.

{{fig:half}}

:::theorem thm-gold | Sines and cosines of $18^\circ$, $36^\circ$, $72^\circ$ | golden triangle
$$\begin{gathered}\sin18^\circ=\cos72^\circ=\frac{\sqrt5-1}4,\\\cos36^\circ=\sin54^\circ=\frac{\sqrt5+1}4.\end{gathered}$$
:::

__Proof.__ Take an isosceles triangle $ABC$ with $AB=AC=1$ and apex angle $\angle A=36^\circ$, so that the base angles are $72^\circ$, and let $x=BC$. The bisector of $\angle B$ meets $AC$ at $D$ ({{ref:fig:golden}}). Then $\angle ABD=36^\circ=\angle A$, so $AD=BD$; and in triangle $BCD$ the angles are $36^\circ$ at $B$ and $72^\circ$ at $C$, so $\angle BDC=72^\circ$ and $BD=BC=x$. So $AD=x$ and $DC=1-x$. Triangle $BCD$ has the same angles as $ABC$, so $\dfrac{DC}{BC}=\dfrac{BC}{AB}$, that is, $\dfrac{1-x}x=x$, or $x^2+x-1=0$. The positive root is $x=\frac{\sqrt5-1}2$.

The altitude from $A$ bisects the base and the apex angle, so $\sin18^\circ=\dfrac{x/2}1=\dfrac{\sqrt5-1}4$. In the isosceles triangle $ABD$ ($AD=BD=x$, $AB=1$, base angles $36^\circ$), the altitude from $D$ bisects $AB$, so $\cos36^\circ=\dfrac{1/2}x=\dfrac1{\sqrt5-1}=\dfrac{\sqrt5+1}4$. The complementary angles give the other two values. $\square$

{{fig:golden}}

The ratio $\frac{1}{x}=\frac{1+\sqrt5}2$ is the golden ratio, which is why $ABC$ is called the __golden triangle__.

{{item:c-75}}

{{item:ex-lehigh15}}

### Practice

{{item:p-umd19}}

{{item:pp-sc15}}

{{item:pp-gold}}`
    },
    "A2.15.3": {
      body: String.raw`How do the ratios change as the angle grows? In {{ref:fig:unit}}, as $\theta$ increases the point $P$ climbs the quarter circle, so $\sin\theta$ should increase and $\cos\theta$ decrease. The cleanest proof goes through the tangent.

:::theorem thm-mono | Monotonicity and ranges | the monotonicity of trigonometric ratios
On $0^\circ<\theta<90^\circ$, the sine and the tangent are increasing, and the cosine and the cotangent are decreasing. The values of $\sin\theta$ and $\cos\theta$ are exactly the numbers strictly between $0$ and $1$; the values of $\tan\theta$ and $\cot\theta$ are exactly the positive numbers.
:::

__Proof.__ __The tangent.__ Let $0^\circ<\alpha<\beta<90^\circ$. The ray from $O$ at angle $\beta$ lies inside the angle between the ray at $\alpha$ and the positive $y$-axis, so it crosses the vertical line $x=1$ above the point where the ray at $\alpha$ crosses it. So $\tan\beta>\tan\alpha$, and $\cot\beta=\frac1{\tan\beta}<\cot\alpha$.

__Sine and cosine.__ Write $t=\tan\theta$. The right triangle $OAT$ has legs $1$ and $t$, so its hypotenuse is $\sqrt{1+t^2}$ by the Pythagorean theorem, and
$$\begin{gathered}\sin\theta=\frac t{\sqrt{1+t^2}}=\frac1{\sqrt{1+\cot^2\theta}},\\\cos\theta=\frac1{\sqrt{1+t^2}}.\end{gathered}$$
As $\theta$ grows, $t$ grows and $\cot\theta$ shrinks, so $\sin\theta$ grows and $\cos\theta$ shrinks.

__Ranges.__ A leg is shorter than the hypotenuse, so $0<\sin\theta<1$ and $0<\cos\theta<1$. Conversely, for any $s$ with $0<s<1$, the right triangle with hypotenuse $1$ and a leg $s$ has an acute angle opposite that leg, and its sine is $s$; for any $t>0$, the right triangle with legs $1$ and $t$ has an acute angle with tangent $t$. Cosine and cotangent follow from the complementary angle. $\square$

Three consequences are used constantly.

- __An acute angle is determined by any one of its ratios.__ A strictly increasing or decreasing function never takes the same value twice. So if $\sin\alpha=\sin\beta$ for acute $\alpha$, $\beta$, then $\alpha=\beta$; to find an angle it is enough to find one acute angle with the right ratio.
- __Comparison.__ Larger angles have larger sines and tangents. Rewrite cosines as sines of the complement first: $\cos20^\circ=\sin70^\circ>\sin50^\circ$.
- __Root selection.__ If an equation gives two candidates for $\sin\theta$ and one lies outside $(0,1)$, it is not a sine of an acute angle.

Two inequalities follow from the triangle itself. Since $\cos\theta<1$, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}>\sin\theta$. And in the triangle $OHP$, the triangle inequality gives $OH+HP>OP$, that is, $\sin\theta+\cos\theta>1$.

{{item:c-order}}

{{item:ex-lehigh08}}

### Practice

{{item:p-lehigh04}}

{{item:pp-range}}

{{item:pp-eq}}

{{item:pp-cof}}`
    },
    "A2.15.4": {
      body: String.raw`In the unit quarter circle, $P=(\cos\theta,\sin\theta)$ is at distance $1$ from $O$. That single fact, with the definitions, ties all six ratios together.

:::theorem thm-pyth | The Pythagorean identities | the Pythagorean identity
For every acute angle $\theta$,
$$\begin{gathered}\sin^2\theta+\cos^2\theta=1,\\1+\tan^2\theta=\sec^2\theta,\qquad1+\cot^2\theta=\csc^2\theta.\end{gathered}$$
They also hold at $0^\circ$ and $90^\circ$, wherever both sides are defined.
:::

__Proof.__ In a right triangle with legs $a$ (opposite $\theta$), $b$ (adjacent) and hypotenuse $c$, $a^2+b^2=c^2$. Divide by $c^2$, by $b^2$ and by $a^2$ in turn. At the endpoints, check the table of Section A2.15.2. $\square$

Here $\sin^2\theta$ means $(\sin\theta)^2$. Together with $\tan\theta=\frac{\sin\theta}{\cos\theta}$, the reciprocal relations and the complementary-angle relations (A2.15.1), these identities let us rewrite any expression in the ratios of one angle in terms of a single ratio. The complementary-angle relations, collected:

:::theorem thm-co | Complementary angles | the cofunction identities
For $0^\circ\le\theta\le90^\circ$, wherever both sides are defined,
$$\begin{gathered}\sin\left(90^\circ-\theta\right)=\cos\theta,\qquad\cos\left(90^\circ-\theta\right)=\sin\theta,\\\tan\left(90^\circ-\theta\right)=\cot\theta,\qquad\sec\left(90^\circ-\theta\right)=\csc\theta.\end{gathered}$$
In particular $\tan\theta\tan\left(90^\circ-\theta\right)=1$.
:::

__Proof.__ For acute $\theta$, swap the roles of the two legs as in Section A2.15.1; at $0^\circ$ and $90^\circ$, read the table. $\square$

Four ways to use them:

- __One ratio gives all.__ From $\tan\theta=t$: $\cos^2\theta=\dfrac1{1+t^2}$ and $\sin^2\theta=\dfrac{t^2}{1+t^2}$, with positive square roots for an acute angle.
- __Homogeneous expressions.__ An expression whose terms all have the same total degree in $\sin\theta$ and $\cos\theta$ becomes an expression in $\tan\theta$ after dividing by the right power of $\cos\theta$. Write $1$ as $\sin^2\theta+\cos^2\theta$ to make the degrees match: $\sin\theta\cos\theta=\dfrac{\sin\theta\cos\theta}{\sin^2\theta+\cos^2\theta}=\dfrac{\tan\theta}{\tan^2\theta+1}$.
- __Factoring the identity.__ $1+\tan^2\theta=\sec^2\theta$ says $(\sec\theta-\tan\theta)(\sec\theta+\tan\theta)=1$, so either of these two numbers gives the other; the same holds for $\csc\theta\pm\cot\theta$.
- __Sum and product.__ If $\sin\theta+\cos\theta=s$, squaring gives $1+2\sin\theta\cos\theta=s^2$. So the sum gives the product, and then $\sin\theta$ and $\cos\theta$ are the roots of a quadratic (A1.5.4).

{{item:c-tan}}

{{item:ex-umd10}}

{{item:ex-sec}}

{{item:ex-amc24}}

### Practice

{{item:p-umd16}}

{{item:p-hmmt03}}

{{item:pp-hom}}

{{item:p-umd14}}

{{item:p-bmt16}}

{{item:pp-sum}}`
    },
    "A2.15.5": {
      body: String.raw`A right triangle is known once we know one side and one more piece, a second side or an acute angle: the other acute angle is the complement, and every remaining side is a known side times a ratio. With the hypotenuse $c$ and the acute angle $\theta$, the legs are $c\sin\theta$ and $c\cos\theta$; with a leg $b$ adjacent to $\theta$, the other leg is $b\tan\theta$ and the hypotenuse is $b\sec\theta$.

The method is to find the right triangle that connects what is known to what is wanted, name its acute angle, and choose the ratio that contains the two lengths in question. When the figure has no right triangle, draw one: an altitude, a perpendicular from a center to a tangent, or the line from a center to the midpoint of a chord.

__The altitude.__ If a triangle $ABC$ has $\angle B=\beta$ and $AB=c$, the altitude from $A$ has length $c\sin\beta$ when $\beta$ is acute: it is the leg opposite $\beta$ in the right triangle with hypotenuse $AB$. For the same reason the height of a parallelogram with sides $a$, $b$ and an acute angle $\theta$ is $b\sin\theta$, and its area is $ab\sin\theta$. An altitude also splits a triangle with two known angles into two right triangles that share a leg ({{ref:fig:alt}}): with $AD=h$, $BD=h\cot B$ and $DC=h\cot C$, so $BC=h(\cot B+\cot C)$ when $B$ and $C$ are acute.

{{fig:alt}}

__Bisectors and isosceles triangles.__ The bisector of an angle of a right triangle cuts off a right triangle with half the angle, and {{ref:thm-half}} relates that half to the whole. The altitude from the apex of an isosceles triangle bisects the apex angle and the base, so an isosceles triangle with legs $\ell$ and apex angle $\varphi$ has base $2\ell\sin\frac\varphi2$ and height $\ell\cos\frac\varphi2$.

{{item:c-iso}}

{{item:ex-alt}}

{{item:ex-lehigh05}}

{{item:ex-col13}}

### Practice

{{item:p-amc07}}

{{item:p-ahsme73}}

{{item:pp-trap}}

{{item:pp-bis}}`
    },
    "A2.15.6": {
      body: String.raw`An __angle of elevation__ is the angle above the horizontal at which an observer looks up at an object; an __angle of depression__ is the angle below the horizontal at which an observer looks down. The horizontal line through the observer and the horizontal line through the object are parallel, so the angle of depression from $A$ to $B$ equals the angle of elevation from $B$ to $A$ (alternate angles, G1.1). Ground is level and towers are vertical unless a problem says otherwise, so every height meets the ground at a right angle.

To model a situation: draw the vertical and horizontal lines, mark the right angles, put each given angle at its vertex, and name the right triangles. A height is shared by every triangle that stands on it, and that shared side is usually the unknown to solve for.

:::theorem thm-two | Two sightings | ; angle of elevation
From two points $P$ and $Q$ on level ground, in line with the foot $F$ of a tower and on the same side of it, with $PQ=d$ and $Q$ nearer the tower, the angles of elevation of the top are $\alpha$ and $\beta$. Then $\alpha<\beta$ and the height of the tower is
$$h=\frac d{\cot\alpha-\cot\beta}.$$
:::

__Proof.__ In the right triangles $PFT$ and $QFT$ ({{ref:fig:two}}), $PF=h\cot\alpha$ and $QF=h\cot\beta$. Since $Q$ is between $P$ and $F$, $d=PF-QF=h(\cot\alpha-\cot\beta)$. This is positive, so $\cot\alpha>\cot\beta$, and since the cotangent decreases ({{ref:thm-mono}}), $\alpha<\beta$. $\square$

{{fig:two}}

If the two points are on opposite sides of the tower, the distances add instead: $d=h(\cot\alpha+\cot\beta)$.

{{item:c-dep}}

{{item:ex-umd06}}

{{item:ex-two}}

### Practice

{{item:p-lehigh18}}

{{item:pp-cliff}}

{{item:pp-cloud}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A ratio of two sides of a right triangle depends only on the acute angle ({{ref:thm-well}}), which gives the six functions $\sin$, $\cos$, $\tan$ and their reciprocals; on the unit quarter circle, $P=(\cos\theta,\sin\theta)$ and the tangent is a length on the line $x=1$. The $45^\circ$ and $30^\circ$–$60^\circ$ triangles give the familiar values; extending a leg by the hypotenuse halves an angle ({{ref:thm-half}}), giving $15^\circ$, $75^\circ$ and $22.5^\circ$, and the golden triangle gives $18^\circ$, $36^\circ$, $54^\circ$ and $72^\circ$ ({{ref:thm-gold}}). Sine and tangent increase, cosine and cotangent decrease, and an acute angle is determined by any one ratio ({{ref:thm-mono}}). The Pythagorean identities ({{ref:thm-pyth}}) and the complementary-angle relations ({{ref:thm-co}}) turn any expression in the ratios of one angle into an expression in one ratio. A side and one more piece solve a right triangle, and altitudes make right triangles where there are none; two sightings give a height ({{ref:thm-two}}).

### Signals to look for

- One ratio given and another asked: draw the triangle with that ratio, or use $1+\tan^2\theta=\sec^2\theta$.
- An expression in $\sin\theta$ and $\cos\theta$ with a known $\tan\theta$: make it homogeneous and divide by a power of $\cos\theta$.
- $\sec\theta\pm\tan\theta$ or $\csc\theta\pm\cot\theta$: their product is $1$.
- $\sin\theta+\cos\theta$ given: square it.
- Angles that pair to $90^\circ$ in a long sum or product: pair $\theta$ with $90^\circ-\theta$.
- An angle of $15^\circ$, $22.5^\circ$, $75^\circ$, or a bisector in a right triangle: halve an angle by extending a leg.
- $18^\circ$, $36^\circ$, $72^\circ$, or $\frac{\sqrt5\pm1}{4}$: the golden triangle.
- A candidate value outside $(0,1)$ for a sine or cosine of an acute angle: reject it.
- A triangle with two known angles, or a figure with no right angle: drop an altitude.

### Where this goes next

Chapter A2.16 defines sine and cosine for every angle through the whole unit circle, in degrees and radians, and proves the addition formulas, which make the constructions of Section A2.15.2 into calculations. Chapter A2.17 derives the double-, half- and triple-angle formulas from them; the half-angle formula $\tan\frac\theta2=\frac{\sin\theta}{1+\cos\theta}$ is {{ref:thm-half}} again. Chapter G2.7 uses the ratios for the law of sines, the law of cosines and the area $\frac12ab\sin C$ in any triangle.

### Reference cards

- [[special-right-triangles]] The $45^\circ$ and $30^\circ$–$60^\circ$ right triangles.
- [[special-trig-values]] Exact values at $15^\circ$, $18^\circ$ and the angles built from them.
- [[common-angle-values]] The ratios of $30^\circ$, $45^\circ$ and $60^\circ$.
- [[pythagorean-identities]] Identities that turn any ratio of one angle into any other.
- [[reduction-identities]] The complementary-angle relations, such as $\sin(90^\circ-\theta)=\cos\theta$.`
  },
  items: {
    "open-ratio": {
      kind: "checkpoint",
      q: String.raw`A right triangle has an acute angle $\theta$ whose opposite side is $3$ and adjacent side is $4$. A second right triangle has an acute angle of the same size and hypotenuse $15$. How long is the side opposite that angle in the second triangle?`,
      answer: "9",
      solution: String.raw`The first triangle has hypotenuse $5$ ({{ref:fig:open-ratio}}). The triangles are similar, with ratio $\frac{15}5=3$, so the opposite side is $3\cdot3=9$. Put another way, the opposite side divided by the hypotenuse is $\frac35$ in both, so it is $\frac35\cdot15=9$.

{{fig:open-ratio}}`
    },
    "c-ratio": {
      kind: "checkpoint",
      q: String.raw`A right triangle has legs $8$ and $15$. Let $\theta$ be its smaller acute angle. Find $\sec\theta$.`,
      answer: "17/15",
      solution: String.raw`The hypotenuse is $\sqrt{64+225}=17$ ({{ref:fig:c-ratio}}). The smaller angle is opposite the shorter leg $8$, so its adjacent leg is $15$ and $\sec\theta=\frac{\text{hypotenuse}}{\text{adjacent}}=\frac{17}{15}$.

{{fig:c-ratio}}`
    },
    "ex-ahsme83": {
      kind: "example", slug: "1983-ahsme-5",
      title: "One ratio gives the triangle",
      solution: String.raw`The ratios do not depend on the size of the triangle ({{ref:thm-well}}), so scale it to make the hypotenuse $AB=3$ ({{ref:fig:ex-ahsme83}}). Then $BC=AB\sin A=2$, the side opposite $A$, and $AC=\sqrt{9-4}=\sqrt5$. The side opposite $B$ is $AC$ and the side adjacent to $B$ is $BC$, so $\tan B=\frac{\sqrt5}{2}$: choice (D).

Notice that $\tan B=\cot A$: the complementary angle swaps opposite and adjacent.

{{fig:ex-ahsme83}}`
    },
    "ex-ahsme72": {
      kind: "example", slug: "1972-ahsme-20",
      title: "Complete the triangle with the Pythagorean theorem",
      solution: String.raw`Take a right triangle with the acute angle $x$ and scale it so that the leg adjacent to $x$ is $a^2-b^2$, which is positive since $a>b>0$. The leg opposite $x$ is then $(a^2-b^2)\tan x=2ab$, and the hypotenuse is
$$\sqrt{4a^2b^2+\left(a^2-b^2\right)^2}=\sqrt{\left(a^2+b^2\right)^2}=a^2+b^2.$$
Hence $\sin x=\dfrac{2ab}{a^2+b^2}$: choice (E).

The legs $a^2-b^2$, $2ab$ and hypotenuse $a^2+b^2$ form the familiar parametrization of Pythagorean triples.`
    },
    "p-lehigh06": {
      kind: "practice", slug: "2006-lehigh-math-contest-11",
      answer: "sqrt(5)/3", prompt: "Enter the exact value.",
      solution: String.raw`The two shortest sides are the legs, and the hypotenuse is $\sqrt{4+5}=3$. The smallest angle is opposite the shortest side $2$, so its adjacent side is $\sqrt5$, and $\cos\alpha=\frac{\sqrt5}3$.`
    },
    "p-fermat22": {
      kind: "practice", slug: "2022-fermat-contest-22",
      answer: "67",
      solution: String.raw`Let the lowest corner be $P$, let $Q$ be the corner that is $20$ cm above the line, with $PQ=100$, and let $\theta$ be the angle that $PQ$ makes with the horizontal. Then $\sin\theta=\frac{20}{100}=\frac15$.

{{fig:p-fermat22}}

The side $QZ=150$ is perpendicular to $PQ$, so it makes the angle $\theta$ with the vertical ({{ref:fig:p-fermat22}}). From $Q$ to $Z$ the height therefore rises by $150\cos\theta$, the leg adjacent to $\theta$. A right triangle with opposite side $1$ and hypotenuse $5$ has the other leg $\sqrt{24}$, so $\cos\theta=\frac{2\sqrt6}5$ and the height of $Z$ is
$$20+150\cdot\frac{2\sqrt6}5=20+60\sqrt6\approx166.97.$$
To the nearest centimeter this is $167=100+67$, so $x=67$.`
    },
    "pp-alt": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$ the angle at $C$ is right, $\cot A=2$, and the altitude from $C$ to $AB$ has length $2$. Find $AB$.`,
      answer: "5", prompt: "Enter the length.",
      solution: String.raw`Let $H$ be the foot of the altitude ({{ref:fig:pp-alt}}). The right triangle $AHC$ has the angle $A$, so $CH=AC\sin A$. From $\cot A=2$, a right triangle with legs $2$ and $1$ has hypotenuse $\sqrt5$, so $\sin A=\frac1{\sqrt5}$ and $\cos A=\frac2{\sqrt5}$. Then $AC=\dfrac{CH}{\sin A}=2\sqrt5$, and in triangle $ABC$, $AB=\dfrac{AC}{\cos A}=\dfrac{2\sqrt5\cdot\sqrt5}2=5$.

Check: the legs are $AC=2\sqrt5$ and $BC=\frac12AC=\sqrt5$, and $\frac{AC\cdot BC}{AB}=\frac{10}5=2$ (G1.4).

{{fig:pp-alt}}`
    },
    "c-75": {
      kind: "checkpoint",
      q: String.raw`Find $\tan75^\circ$.`,
      answer: "2+sqrt(3)",
      solution: String.raw`$\tan75^\circ=\cot15^\circ=\dfrac1{2-\sqrt3}=2+\sqrt3$. In {{ref:fig:half}}, $75^\circ$ is the angle at $B$ in the right triangle $BCD$, with opposite side $CD=2+\sqrt3$ and adjacent side $BC=1$.`
    },
    "ex-lehigh15": {
      kind: "example", slug: "2015-lehigh-math-contest-20",
      title: "Simplify before substituting",
      solution: String.raw`Write $t=\tan\theta$ and $u=\cot\theta$, so $tu=1$. The denominator is $u^2+2tu+t^2=(u+t)^2$, and the numerator is $(u-t)(u+t)$. So the expression is
$$\frac{u-t}{u+t}=\frac{\cot\theta-\tan\theta}{\cot\theta+\tan\theta}.$$
At $15^\circ$, $\tan15^\circ=2-\sqrt3$ and $\cot15^\circ=2+\sqrt3$ (A2.15.2), so the value is $\dfrac{2\sqrt3}{4}=\dfrac{\sqrt3}2$.

Substituting first also works, but the squares of $2\pm\sqrt3$ make the arithmetic longer. The $2$ in the denominator was $2\tan\theta\cot\theta$ in disguise.`
    },
    "p-umd19": {
      kind: "practice", slug: "2019-umd-hsmc-part-i-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The right triangles $ABE$ and $ADF$ have $AB=AD$ and hypotenuses $AE=AF$, so they are congruent (G1.2.2) and $\angle BAE=\angle DAF$. These two angles and the $60^\circ$ angle $EAF$ fill the right angle at $A$, so each is $15^\circ$ ({{ref:fig:square-equi}}).

{{fig:square-equi}}

Then $BE=AB\tan15^\circ=2-\sqrt3$ and
$$AE^2=1+\left(2-\sqrt3\right)^2=8-4\sqrt3.$$
The area of the equilateral triangle is $\frac{\sqrt3}4AE^2=2\sqrt3-3$: choice (A).`
    },
    "pp-sc15": {
      kind: "practice",
      problem: String.raw`Find $\sin15^\circ\cos15^\circ$.`,
      answer: "1/4", prompt: "Enter the exact value.",
      solution: String.raw`$\sin15^\circ\cos15^\circ=\dfrac{\left(\sqrt6-\sqrt2\right)\left(\sqrt6+\sqrt2\right)}{16}=\dfrac{6-2}{16}=\dfrac14$.

In {{ref:fig:half}}, $\sin15^\circ\cos15^\circ=\frac{BC\cdot CD}{BD^2}$, and twice the area of triangle $BCD$ over $BD^2$ is the same product. Chapter A2.17 will read the answer as $\frac12\sin30^\circ$.`
    },
    "pp-gold": {
      kind: "practice",
      problem: String.raw`Find $\cos36^\circ-\cos72^\circ$.`,
      answer: "1/2", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-gold}}, $\cos36^\circ=\frac{\sqrt5+1}4$ and $\cos72^\circ=\sin18^\circ=\frac{\sqrt5-1}4$. The difference is $\frac24=\frac12$.

In {{ref:fig:golden}} this says $\frac1{2x}-\frac x2=\frac12$, that is, $1-x^2=x$: the equation $x^2+x-1=0$ that defined $x$.`
    },
    "c-order": {
      kind: "checkpoint",
      q: String.raw`Which ordering is correct?`,
      choices: [String.raw`$\cos50^\circ<\sin50^\circ<\tan50^\circ$`, String.raw`$\sin50^\circ<\cos50^\circ<\tan50^\circ$`, String.raw`$\cos50^\circ<\tan50^\circ<\sin50^\circ$`, String.raw`$\tan50^\circ<\cos50^\circ<\sin50^\circ$`],
      answer: "A",
      solution: String.raw`$\cos50^\circ=\sin40^\circ<\sin50^\circ$ because the sine increases ({{ref:thm-mono}}). And $\sin50^\circ<1=\tan45^\circ<\tan50^\circ$. So choice (A).`
    },
    "ex-lehigh08": {
      kind: "example", slug: "2008-lehigh-math-contest-7",
      title: "Compare against special values",
      solution: String.raw`Compare each number with a known value, using {{ref:thm-mono}}.

- $\sin20^\circ<\sin30^\circ=\frac12$, so $\frac1{\sin20^\circ}>2$.
- $\sin20^\circ$, $\cos20^\circ$ and $\tan20^\circ<\tan45^\circ=1$ are all less than $1$.
- $\cos20^\circ>\cos30^\circ=\frac{\sqrt3}2$, so $\frac1{\cos20^\circ}<\frac2{\sqrt3}<2$.
- $\frac1{\tan20^\circ}=\frac{\cos20^\circ}{\sin20^\circ}<\frac1{\sin20^\circ}$, because $\cos20^\circ<1$.

So the largest is $\dfrac1{\sin(20^\circ)}$. The last comparison is the one that needs a reason: both $\csc20^\circ$ and $\cot20^\circ$ are large, and they differ by the factor $\cos20^\circ$.`
    },
    "p-lehigh04": {
      kind: "practice", slug: "2004-lehigh-math-contest-34",
      answer: "22.5", prompt: "Enter the number of degrees.",
      solution: String.raw`Halve $45^\circ$ with {{ref:thm-half}}: in the right triangle with legs $1$, $1$ and hypotenuse $\sqrt2$, extend a leg by $\sqrt2$. The right triangle $BCD$ then has the angle $22.5^\circ$, opposite side $1$ and adjacent side $1+\sqrt2$, so its hypotenuse satisfies $BD^2=1+\left(1+\sqrt2\right)^2=4+2\sqrt2$, and
$$\begin{aligned}\cos^222.5^\circ&=\frac{\left(1+\sqrt2\right)^2}{4+2\sqrt2}=\frac{3+2\sqrt2}{2\left(2+\sqrt2\right)}\\&=\frac{2+\sqrt2}4,\end{aligned}$$
since $(3+2\sqrt2)\cdot2=(2+\sqrt2)^2$. So $\cos22.5^\circ=\frac12\sqrt{2+\sqrt2}$. The cosine is decreasing on acute angles ({{ref:thm-mono}}), so no other acute angle has this cosine: $\theta=22.5$.`
    },
    "pp-range": {
      kind: "practice",
      problem: String.raw`For how many integers $m$ with $-20\le m\le20$ is there an acute angle $x$ with $\cos x=\dfrac{m-3}{m+1}$?`,
      answer: "17", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-mono}}, the cosines of acute angles are exactly the numbers in $(0,1)$. So we need $0<\frac{m-3}{m+1}<1$ (and $m\ne-1$). Now $\frac{m-3}{m+1}-1=\frac{-4}{m+1}$, which is negative exactly when $m>-1$. And for $m>-1$, the fraction is positive exactly when $m>3$. So the condition is $m>3$: $m=4,5,\dots,20$, which is $17$ integers.

For $m<-1$ the fraction is greater than $1$ (for example $m=-2$ gives $5$), so those $m$ fail even though the fraction is positive.`
    },
    "pp-eq": {
      kind: "practice",
      problem: String.raw`Find the acute angle $\theta$, in degrees, with $\tan\theta=2\sin\theta$.`,
      answer: "60", prompt: "Enter the number of degrees.",
      solution: String.raw`Write $\tan\theta=\frac{\sin\theta}{\cos\theta}$. For an acute angle $\sin\theta>0$, so we may divide by it: $\frac1{\cos\theta}=2$, that is, $\cos\theta=\frac12$. The angle $60^\circ$ has this cosine, and by {{ref:thm-mono}} it is the only acute one. So $\theta=60$.`
    },
    "pp-cof": {
      kind: "practice", proof: true,
      problem: String.raw`Let $\alpha$ and $\beta$ be acute angles with $\sin\alpha<\cos\beta$. Prove that $\alpha+\beta<90^\circ$.`,
      solution: String.raw`Since $\beta$ is acute, $90^\circ-\beta$ is acute and $\cos\beta=\sin\left(90^\circ-\beta\right)$ (A2.15.1). So $\sin\alpha<\sin\left(90^\circ-\beta\right)$. If $\alpha\ge90^\circ-\beta$, then $\sin\alpha\ge\sin\left(90^\circ-\beta\right)$, because the sine is increasing on acute angles ({{ref:thm-mono}}), a contradiction. Hence $\alpha<90^\circ-\beta$, that is, $\alpha+\beta<90^\circ$.`
    },
    "c-tan": {
      kind: "checkpoint",
      q: String.raw`An acute angle has $\tan\theta=2$. Find $\cos^2\theta$.`,
      answer: "1/5",
      solution: String.raw`$\sec^2\theta=1+\tan^2\theta=5$ ({{ref:thm-pyth}}), so $\cos^2\theta=\frac15$. Or draw the right triangle with legs $1$ and $2$: its hypotenuse is $\sqrt5$, and $\cos\theta=\frac1{\sqrt5}$.`
    },
    "ex-umd10": {
      kind: "example", slug: "2010-umd-hsmc-part-i-12",
      title: "Reduce to one ratio, then select the root",
      solution: String.raw`Multiply $\cos\theta=\dfrac{\sin\theta}{\cos\theta}$ by $\cos\theta$: $\cos^2\theta=\sin\theta$. Replace $\cos^2\theta$ by $1-\sin^2\theta$ ({{ref:thm-pyth}}) and write $s=\sin\theta$:
$$s^2+s-1=0,\qquad s=\frac{-1\pm\sqrt5}2.$$
The root $\frac{-1-\sqrt5}2$ is negative, and the sine of an acute angle lies in $(0,1)$ ({{ref:thm-mono}}), so it is rejected. The other root, $\frac{\sqrt5-1}2\approx0.618$, does lie in $(0,1)$, so an acute angle with this sine exists, and the steps reverse for it. Choice (E).

Every step used only the definitions and one identity: the equation in two ratios became a quadratic in one, and the range chose the root.`
    },
    "ex-sec": {
      kind: "example",
      problem: String.raw`An acute angle $\theta$ has $\sec\theta+\tan\theta=3$. Find $\sin\theta$.`,
      title: "Factor the identity",
      solution: String.raw`By {{ref:thm-pyth}}, $(\sec\theta+\tan\theta)(\sec\theta-\tan\theta)=\sec^2\theta-\tan^2\theta=1$, so $\sec\theta-\tan\theta=\frac13$. Adding and subtracting the two equations,
$$\begin{gathered}\sec\theta=\frac12\left(3+\frac13\right)=\frac53,\\\tan\theta=\frac12\left(3-\frac13\right)=\frac43.\end{gathered}$$
So $\sin\theta=\tan\theta\cdot\cos\theta=\frac43\cdot\frac35=\frac45$: the $3$–$4$–$5$ triangle.

Without the factoring, the same answer comes from $\frac{1+\sin\theta}{\cos\theta}=3$, squaring and using $\cos^2\theta=1-\sin^2\theta$; the factoring avoids the squaring and the extra root it brings.`
    },
    "ex-amc24": {
      kind: "example", slug: "2024-amc-12b-11",
      title: "Pair each angle with its complement",
      solution: String.raw`For $1\le n\le44$, the angles $n^\circ$ and $(90-n)^\circ$ are complementary, so by {{ref:thm-co}} and {{ref:thm-pyth}}
$$x_n+x_{90-n}=\sin^2n^\circ+\cos^2n^\circ=1.$$
The $44$ pairs $(1,89),\dots,(44,46)$ contribute $44$. The two unpaired terms are $x_{45}=\left(\frac{\sqrt2}2\right)^2=\frac12$ and $x_{90}=1$. So the sum is $45.5$, and the mean is $\frac{45.5}{90}=\frac{91}{180}$: choice (E).

The term $x_{90}$ is easy to forget, and it is why the answer is not $\frac12$.`
    },
    "p-umd16": {
      kind: "practice", slug: "2016-umd-hsmc-part-i-3",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac{\tan x}{\cot x}=\tan^2x=7$. Then $\sec^2x=8$, $\cos^2x=\frac18$ and $\sin^2x=\frac78$ ({{ref:thm-pyth}}). For acute $x$ the sine is positive, so $\sin x=\sqrt{7/8}$: choice (D).`
    },
    "p-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-algebra-2",
      answer: "1", prompt: "Enter the value.",
      solution: String.raw`Split the fraction:
$$\begin{aligned}\frac{\tan^2\theta-\sin^2\theta}{\tan^2\theta\sin^2\theta}&=\frac1{\sin^2\theta}-\frac1{\tan^2\theta}\\&=\csc^2\theta-\cot^2\theta=1,\end{aligned}$$
by {{ref:thm-pyth}}. The value is $1$ for every acute $\theta$; $20^\circ$ plays no part.`
    },
    "pp-hom": {
      kind: "practice",
      problem: String.raw`An acute angle $\theta$ has $\tan\theta=3$. Find $\sin^2\theta+\sin\theta\cos\theta$.`,
      answer: "6/5", prompt: "Enter the exact value.",
      solution: String.raw`The expression is homogeneous of degree $2$. Divide by $1=\sin^2\theta+\cos^2\theta$, then divide the numerator and the denominator by $\cos^2\theta$:
$$\begin{aligned}\frac{\sin^2\theta+\sin\theta\cos\theta}{\sin^2\theta+\cos^2\theta}&=\frac{\tan^2\theta+\tan\theta}{\tan^2\theta+1}\\&=\frac{9+3}{10}=\frac65.\end{aligned}$$
Check with the triangle: $\sin\theta=\frac3{\sqrt{10}}$, $\cos\theta=\frac1{\sqrt{10}}$, and $\frac9{10}+\frac3{10}=\frac65$.`
    },
    "p-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-10",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Pair $10^\circ$ with $80^\circ$, $20^\circ$ with $70^\circ$, $30^\circ$ with $60^\circ$ and $40^\circ$ with $50^\circ$. In each pair $\tan\theta\tan\left(90^\circ-\theta\right)=\tan\theta\cot\theta=1$ ({{ref:thm-co}}), so the product is $1$: choice (A).`
    },
    "p-bmt16": {
      kind: "practice", slug: "2016-bmt-analysis-5",
      answer: "89/2", prompt: "Enter the exact value.",
      solution: String.raw`Let $f(\theta)=\frac{\tan\theta}{1+\tan\theta}$ and $t=\tan\theta$. Since $\tan\left(90^\circ-\theta\right)=\frac1t$ ({{ref:thm-co}}),
$$\begin{aligned}f(\theta)+f\left(90^\circ-\theta\right)&=\frac t{1+t}+\frac{1/t}{1+1/t}\\&=\frac t{1+t}+\frac1{t+1}=1.\end{aligned}$$
The terms for $1^\circ,\dots,89^\circ$ form $44$ such pairs and the middle term $f(45^\circ)=\frac12$. The sum is $44+\frac12=\frac{89}2$.`
    },
    "pp-sum": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $1<\sin\theta+\cos\theta\le\sqrt2$ for every acute angle $\theta$, with equality on the right only at $\theta=45^\circ$.`,
      solution: String.raw`__Left.__ In the right triangle with hypotenuse $1$ and acute angle $\theta$, the legs are $\sin\theta$ and $\cos\theta$, and by the triangle inequality the two legs together are longer than the hypotenuse.

__Right.__ By {{ref:thm-pyth}},
$$\begin{aligned}(\sin\theta+\cos\theta)^2&=1+2\sin\theta\cos\theta\\&\le1+\left(\sin^2\theta+\cos^2\theta\right)=2,\end{aligned}$$
using $2ab\le a^2+b^2$, which is $(a-b)^2\ge0$. Both sides are positive, so $\sin\theta+\cos\theta\le\sqrt2$, with equality exactly when $\sin\theta=\cos\theta$, that is, $\tan\theta=1$, which for an acute angle means $\theta=45^\circ$ ({{ref:thm-mono}}).`
    },
    "c-iso": {
      kind: "checkpoint",
      q: String.raw`An isosceles triangle has legs of length $10$ and apex angle $120^\circ$. Find its base.`,
      answer: "10sqrt(3)",
      solution: String.raw`The altitude from the apex bisects the apex angle and the base, making two right triangles with hypotenuse $10$ and an angle of $60^\circ$ at the apex ({{ref:fig:c-iso}}). Half the base is $10\sin60^\circ=5\sqrt3$, so the base is $10\sqrt3$.

{{fig:c-iso}}`
    },
    "ex-alt": {
      kind: "example",
      problem: String.raw`In triangle $ABC$, $\angle B=45^\circ$, $\angle C=30^\circ$ and $BC=2+2\sqrt3$. Find the area of the triangle.`,
      title: "An altitude makes two right triangles",
      solution: String.raw`Drop the altitude $AD=h$ to $BC$ ({{ref:fig:alt}}). Both base angles are acute, so $D$ lies between $B$ and $C$. In the right triangle $ABD$, $BD=h\cot45^\circ=h$; in the right triangle $ACD$, $DC=h\cot30^\circ=h\sqrt3$. So
$$h\left(1+\sqrt3\right)=2+2\sqrt3,\qquad h=2,$$
and the area is $\frac12\cdot BC\cdot h=2+2\sqrt3$. The other sides follow as well: $AB=h\csc45^\circ=2\sqrt2$ and $AC=h\csc30^\circ=4$.

The altitude was chosen because it is the side the two right triangles share, and both of their angles at the base were known.`
    },
    "ex-lehigh05": {
      kind: "example", slug: "2005-lehigh-math-contest-24",
      title: "Two conditions on the legs give the angle",
      solution: String.raw`Let the legs be $a<b$ ({{ref:fig:ex-lehigh05}}). The conditions say $a^2+b^2=64$ and $\frac12ab=8$, that is, $ab=16$. The smallest angle is opposite the shorter leg, so its tangent is $t=\frac ab$, and
$$\begin{gathered}t+\frac1t=\frac{a^2+b^2}{ab}=\frac{64}{16}=4,\\t^2-4t+1=0,\qquad t=2\pm\sqrt3.\end{gathered}$$
The smallest angle is less than $45^\circ$, so $t<1$ ({{ref:thm-mono}}), and $t=2-\sqrt3$: the smallest angle is $15^\circ$. In the required form, $a+b\sqrt c$ is $2-\sqrt3$.

The two roots are $\tan15^\circ$ and $\tan75^\circ$, the tangents of the two acute angles, which is why their product is $1$.

{{fig:ex-lehigh05}}`
    },
    "ex-col13": {
      kind: "example", slug: "2013-columbus-state-tournament-42",
      title: "Radii to tangent points make right triangles",
      solution: String.raw`Let the centers of the small and large circles be $P$ and $Q$, on the ray $OA$ at distances $p<q$ from $O$. The radius to the point of tangency with $OB$ is perpendicular to $OB$, so each circle gives a right triangle with hypotenuse along $OA$ and the angle $\theta$ at $O$:
$$a=p\sin\theta,\qquad b=q\sin\theta.$$
The circles are tangent to each other, so $PQ=a+b$, that is, $q-p=a+b$. Subtracting, $b-a=(q-p)\sin\theta=(a+b)\sin\theta$, so $\sin\theta=\frac{b-a}{a+b}$. Then by {{ref:thm-pyth}}
$$\begin{gathered}\cos^2\theta=1-\frac{(b-a)^2}{(a+b)^2}=\frac{4ab}{(a+b)^2},\\\cos\theta=\frac{2\sqrt{ab}}{a+b},\end{gathered}$$
choice (B). The same problem appears as 2015 Columbus State 44.`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-12b-19",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Taping $\overline{AB}$ to $\overline{DC}$ puts $A$ on $D$ and $B$ on $C$, so the sides $\overline{AD}$ and $\overline{BC}$ close up into the two circles at the ends of the cylinder ({{ref:fig:p-amc07}}). Each has circumference $6$, so the radius is $\frac3\pi$. The height of the cylinder is the distance between the lines $AD$ and $BC$, the height of the rhombus on the base $BC$, which is $AB\sin\angle ABC=6\sin\theta$ with $\theta=\angle ABC$ (A2.15.5). So
$$\pi\left(\frac3\pi\right)^2\cdot6\sin\theta=\frac{54\sin\theta}{\pi}=6,\qquad\sin\theta=\frac\pi9,$$
choice (A).

This assumes $\angle ABC$ is acute, as it is in the rhombus drawn with $\overline{AB}$ and $\overline{DC}$ to be taped. If it were obtuse, the height would use the acute angle $\angle BAD=180^\circ-\angle ABC$, and Chapter A2.16 shows that the two angles have the same sine, so the answer is the same.

{{fig:p-amc07}}`
    },
    "p-ahsme73": {
      kind: "practice", slug: "1973-ahsme-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the sector have center $O$ and arc from $A$ to $B$ ({{ref:fig:p-ahsme73}}). The circumscribed circle passes through $O$, $A$ and $B$; by symmetry its center $K$ lies on the bisector of $\angle AOB$. $K$ is equidistant from $O$ and $A$, so it lies on the perpendicular bisector of $OA$, whose foot $M$ has $OM=3$. In the right triangle $OMK$ the angle at $O$ is $\frac\theta2$, so $OK=\dfrac{OM}{\cos\frac\theta2}=3\sec\frac\theta2$: choice (D).

The circle does contain the whole sector. Put $O$ at the origin with the bisector along the $x$-axis, so $K=(R,0)$ with $R=OK$. A point of the arc at the angle $\varphi$ from the bisector is $(6\cos\varphi,6\sin\varphi)$, and its squared distance from $K$ is $36-12R\cos\varphi+R^2$ ({{ref:thm-pyth}}). This grows with $\varphi$, so the points of the arc farthest from $K$ are its ends $A$ and $B$, which lie on the circle.

{{fig:p-ahsme73}}`
    },
    "pp-trap": {
      kind: "practice",
      problem: String.raw`An isosceles trapezoid $ABCD$ has $AB\parallel CD$, $AB>CD$, legs $AD=BC=6$ and base angles $\angle A=\angle B=60^\circ$, and its diagonal $BD$ is perpendicular to the leg $AD$. Find the area of the trapezoid.`,
      answer: "27sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`The triangle $ABD$ has a right angle at $D$ and the angle $60^\circ$ at $A$, so $AB=\dfrac{AD}{\cos60^\circ}=12$ ({{ref:fig:pp-trap}}). The height of the trapezoid is $AD\sin60^\circ=3\sqrt3$, and each leg reaches $AD\cos60^\circ=3$ along $AB$ beyond the short base, so $CD=12-2\cdot3=6$. The area is $\frac{12+6}2\cdot3\sqrt3=27\sqrt3$.

{{fig:pp-trap}}`
    },
    "pp-bis": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$ the angle at $C$ is right and $AC=3$. The bisector of $\angle A$ meets $BC$ at $D$, and $CD=1$. Find $\tan A$.`,
      hints: [String.raw`Which right triangle contains the angle $\frac A2$? What else do you know about $\tan\frac A2$ in triangle $ABC$?`],
      answer: "3/4", prompt: "Enter the exact value.",
      solution: String.raw`In the right triangle $ACD$, $\tan\frac A2=\frac{CD}{AC}=\frac13$ ({{ref:fig:pp-bis}}). By {{ref:thm-half}} in triangle $ABC$, $\tan\frac A2=\dfrac{BC}{AC+AB}$. Write $BC=a$, so $AB=\sqrt{9+a^2}$:
$$\frac a{3+\sqrt{9+a^2}}=\frac13,\qquad3a-3=\sqrt{9+a^2}.$$
Squaring, $9a^2-18a+9=9+a^2$, so $8a^2=18a$ and $a=\frac94$ (and $3a-3=\frac{15}4>0$, so the squaring added nothing). Then $\tan A=\frac{BC}{AC}=\frac34$.

The angle bisector theorem (G1.3.4) gives the same: $\frac{BD}{DC}=\frac{AB}{AC}$, so $AB=3\left(a-1\right)$, and $9\left(a-1\right)^2=9+a^2$ again.

{{fig:pp-bis}}`
    },
    "c-dep": {
      kind: "checkpoint",
      q: String.raw`From the top of a tower $30$ m tall, the angle of depression of a car on the level ground is $30^\circ$. How far is the car from the foot of the tower?`,
      answer: "30sqrt(3)",
      solution: String.raw`The angle of elevation from the car to the top is also $30^\circ$ ({{ref:fig:c-dep}}). In the right triangle with the tower as the side opposite that angle, the distance is $30\cot30^\circ=30\sqrt3$ m.

{{fig:c-dep}}`
    },
    "ex-umd06": {
      kind: "example", slug: "2006-umd-hsmc-part-i-10",
      title: "Choose the ratio that contains the two lengths",
      solution: String.raw`The friends, the foot of the tree and Pooh form a right triangle with the right angle at the foot ({{ref:fig:ex-umd06}}). The angle $15^\circ$ is at the friends; $H$ is the side opposite it and the $200$ feet is the side adjacent to it. The ratio of opposite to adjacent is the tangent, so $H=200\tan15^\circ$: Eeyore, choice (C).

Rabbit's and Kanga's formulas treat $200$ as the hypotenuse. The others are wrong too, though Piglet's comes close: $100\tan30^\circ=\frac{100}{\sqrt3}\approx57.7$, while $200\tan15^\circ=200\left(2-\sqrt3\right)\approx53.6$.

{{fig:ex-umd06}}`
    },
    "ex-two": {
      kind: "example",
      problem: String.raw`From a point on level ground, the angle of elevation of the top of a tower is $30^\circ$. After walking $100$ m straight toward the tower, the angle of elevation is $60^\circ$. Find the height of the tower.`,
      title: "Two sightings",
      solution: String.raw`By {{ref:thm-two}} with $d=100$, $\alpha=30^\circ$ and $\beta=60^\circ$,
$$\begin{aligned}h&=\frac{100}{\cot30^\circ-\cot60^\circ}=\frac{100}{\sqrt3-\frac{\sqrt3}3}\\&=\frac{100\cdot3}{2\sqrt3}=50\sqrt3\text{ m}.\end{aligned}$$
There is also a shortcut here ({{ref:fig:ex-two}}). The angle at the top in the triangle formed by the two observation points and the top is $60^\circ-30^\circ=30^\circ$ (exterior angle), so that triangle is isosceles and the second line of sight has length $100$. Then $h=100\sin60^\circ=50\sqrt3$.

{{fig:ex-two}}`
    },
    "p-lehigh18": {
      kind: "practice", slug: "2018-lehigh-math-contest-10",
      answer: "10(sqrt(3)+1)", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-two}}, $h=\dfrac{20}{\cot30^\circ-\cot45^\circ}=\dfrac{20}{\sqrt3-1}=10\left(\sqrt3+1\right)$ feet ({{ref:fig:p-lehigh18}}).

{{fig:p-lehigh18}}`
    },
    "pp-cliff": {
      kind: "practice",
      problem: String.raw`From the top of a vertical cliff $60$ m above the sea, the angles of depression of two buoys due east of the cliff are $45^\circ$ and $30^\circ$. How far apart are the buoys?`,
      answer: "60sqrt(3)-60", prompt: "Enter the exact value.",
      solution: String.raw`The angles of elevation from the buoys to the top are $45^\circ$ and $30^\circ$, so the buoys are $60\cot45^\circ=60$ m and $60\cot30^\circ=60\sqrt3$ m from the foot of the cliff ({{ref:fig:pp-cliff}}). They are on the same side, so they are $60\sqrt3-60=60\left(\sqrt3-1\right)\approx43.9$ m apart.

{{fig:pp-cliff}}`
    },
    "pp-cloud": {
      kind: "practice",
      problem: String.raw`From a point $20$ m above a still lake, the angle of elevation of a cloud is $30^\circ$ and the angle of depression of the cloud's reflection in the lake is $60^\circ$. How high is the cloud above the lake?`,
      answer: "40", prompt: "Enter the height in meters.",
      solution: String.raw`Let the cloud be $H$ m above the lake and $d$ m away horizontally ({{ref:fig:pp-cloud}}). The reflection is $H$ m below the surface, the same horizontal distance away. From the observer, the cloud is $H-20$ above eye level and the reflection $H+20$ below it, so
$$\tan30^\circ=\frac{H-20}d,\qquad\tan60^\circ=\frac{H+20}d.$$
Dividing, $\frac{H+20}{H-20}=\frac{\sqrt3}{1/\sqrt3}=3$, so $H+20=3H-60$ and $H=40$.

{{fig:pp-cloud}}`
    },
    "r-ahsme87": {
      kind: "practice", slug: "1987-ahsme-20",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The sum is $\log_{10}$ of the product $\tan1^\circ\tan2^\circ\cdots\tan89^\circ$. Pair $\theta$ with $90^\circ-\theta$: each pair multiplies to $1$ ({{ref:thm-co}}), and the middle factor is $\tan45^\circ=1$. So the product is $1$ and the sum is $\log_{10}1=0$: choice (A).`
    },
    "r-amc25": {
      kind: "practice", slug: "2025-amc-12b-16",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2025$ minutes is $33$ hours $45$ minutes, so the clock shows $9{:}45$ ({{ref:fig:r-amc25}}). The minute hand points at the $9$, $270^\circ$ clockwise from $12$. The hour hand has moved three quarters of the way from $9$ to $10$, to $270^\circ+22.5^\circ$. The angle between them is $22.5^\circ$.

Halve $45^\circ$ ({{ref:thm-half}}): $\tan22.5^\circ=\dfrac{1}{1+\sqrt2}=\sqrt2-1$, choice (B).

{{fig:r-amc25}}`
    },
    "r-iso": {
      kind: "practice",
      problem: String.raw`An isosceles triangle has base $2$ and apex angle $30^\circ$. Find its area.`,
      answer: "2+sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`The altitude from the apex bisects the base and the apex angle, giving right triangles with the leg $1$ opposite an angle of $15^\circ$ ({{ref:fig:r-iso}}). The altitude is the adjacent leg: $1\cdot\cot15^\circ=2+\sqrt3$ (A2.15.2). The area is $\frac12\cdot2\cdot\left(2+\sqrt3\right)=2+\sqrt3$.

{{fig:r-iso}}`
    },
    "r-dodec": {
      kind: "practice",
      problem: String.raw`A regular $12$-gon is inscribed in a circle of radius $1$. Find its side length.`,
      hints: [String.raw`What triangle do the center and two adjacent vertices form, and what is its angle at the center?`],
      answer: "(sqrt(6)-sqrt(2))/2", prompt: "Enter the exact value.",
      solution: String.raw`Two adjacent vertices and the center form an isosceles triangle with legs $1$ and apex angle $\frac{360^\circ}{12}=30^\circ$ ({{ref:fig:r-dodec}}). Its base is $2\sin15^\circ=2\cdot\frac{\sqrt6-\sqrt2}4=\frac{\sqrt6-\sqrt2}2\approx0.518$ (A2.15.5).

{{fig:r-dodec}}`
    },
    "r-diff": {
      kind: "practice",
      problem: String.raw`An acute angle $\theta$ has $\sin\theta-\cos\theta=\frac15$. Find $\tan\theta$.`,
      answer: "4/3", prompt: "Enter the exact value.",
      solution: String.raw`Squaring, $1-2\sin\theta\cos\theta=\frac1{25}$, so $2\sin\theta\cos\theta=\frac{24}{25}$ and
$$\begin{gathered}(\sin\theta+\cos\theta)^2=1+\frac{24}{25}=\frac{49}{25},\\\sin\theta+\cos\theta=\frac75,\end{gathered}$$
taking the positive root since both are positive. Adding and subtracting, $\sin\theta=\frac45$ and $\cos\theta=\frac35$, so $\tan\theta=\frac43$.`
    },
    "r-flag": {
      kind: "practice",
      problem: String.raw`A flagpole $10$ m tall stands on top of a building. From a point on the level ground, the angle of elevation of the bottom of the pole is $45^\circ$ and of the top of the pole is $60^\circ$. Find the height of the building.`,
      answer: "5(sqrt(3)+1)", prompt: "Enter the exact value.",
      solution: String.raw`Let the building have height $h$ and the point be $d$ from its foot ({{ref:fig:r-flag}}). The two lines of sight make right triangles with the common adjacent leg $d$: $h=d\tan45^\circ=d$ and $h+10=d\tan60^\circ=h\sqrt3$. So $h\left(\sqrt3-1\right)=10$ and $h=\frac{10}{\sqrt3-1}=5\left(\sqrt3+1\right)\approx13.7$ m.

{{fig:r-flag}}`
    },
    "r-build": {
      kind: "practice",
      problem: String.raw`Two buildings stand on level ground. From the top of the first, which is $20$ m tall, the angle of elevation of the top of the second is $30^\circ$ and the angle of depression of its foot is $45^\circ$. Find the height of the second building.`,
      answer: "20+20sqrt(3)/3", prompt: "Enter the exact value.",
      solution: String.raw`Draw the horizontal line through the observer ({{ref:fig:r-build}}). It meets the second building at a point $20$ m above the ground. The depression of $45^\circ$ to the foot gives the horizontal distance $20\cot45^\circ=20$. The elevation of $30^\circ$ to the top gives the part above the horizontal line: $20\tan30^\circ=\frac{20\sqrt3}3$. The height is $20+\frac{20\sqrt3}3\approx31.5$ m.

{{fig:r-build}}`
    },
    "r-alt": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$, $AB=6$, $\angle B=60^\circ$ and $\angle C=45^\circ$. Find $AC$.`,
      answer: "3sqrt(6)", prompt: "Enter the exact value.",
      solution: String.raw`Drop the altitude $AD$ to $BC$; both base angles are acute, so $D$ is between $B$ and $C$ ({{ref:fig:r-alt}}). In the right triangle $ABD$, $AD=6\sin60^\circ=3\sqrt3$. In the right triangle $ACD$, $AC=\dfrac{AD}{\sin45^\circ}=3\sqrt3\cdot\sqrt2=3\sqrt6$.

{{fig:r-alt}}`
    },
    "r-min": {
      kind: "practice",
      problem: String.raw`Find the minimum of $4\tan\theta+9\cot\theta$ over acute angles $\theta$.`,
      hints: [String.raw`What is the product of the two terms?`],
      answer: "12", prompt: "Enter the minimum.",
      solution: String.raw`Both terms are positive and their product is $36\tan\theta\cot\theta=36$. By AM–GM (A2.11), $4\tan\theta+9\cot\theta\ge2\sqrt{36}=12$, with equality when $4\tan\theta=9\cot\theta$, that is, $\tan\theta=\frac32$. An acute angle with tangent $\frac32$ exists ({{ref:thm-mono}}), so the minimum $12$ is attained.`
    },
    "r-area15": {
      kind: "practice",
      problem: String.raw`A right triangle has hypotenuse $10$ and an acute angle of $15^\circ$. Find its area.`,
      answer: "25/2", prompt: "Enter the exact value.",
      solution: String.raw`The legs are $10\sin15^\circ$ and $10\cos15^\circ$, so the area is $50\sin15^\circ\cos15^\circ=50\cdot\frac14=\frac{25}2$, using the product found in Section A2.15.2 ({{ref:fig:r-area15}}).

Another way: the altitude to the hypotenuse is $10\sin15^\circ\cos15^\circ=\frac52$, and $\frac12\cdot10\cdot\frac52=\frac{25}2$.

{{fig:r-area15}}`
    },
    "r-col26": {
      kind: "practice", slug: "2013-columbus-state-tournament-26",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $46\le k\le89$, $\sec k^\circ=\csc\left(90-k\right)^\circ=\frac1{\sin\left(90-k\right)^\circ}$ ({{ref:thm-co}}), and $90-k$ runs through $1,\dots,44$. So the secants cancel $\sin1^\circ,\dots,\sin44^\circ$, leaving $\sin45^\circ=\frac{\sqrt2}2$: choice (B).`
    },
    "rp-half": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for every acute angle $\theta$,
$$\tan\frac\theta2=\frac{1-\cos\theta}{\sin\theta}=\csc\theta-\cot\theta.$$`,
      solution: String.raw`By {{ref:thm-half}}, $\tan\frac\theta2=\dfrac{\sin\theta}{1+\cos\theta}$. Multiply the numerator and the denominator by $1-\cos\theta$, which is positive:
$$\frac{\sin\theta\left(1-\cos\theta\right)}{1-\cos^2\theta}=\frac{\sin\theta\left(1-\cos\theta\right)}{\sin^2\theta}=\frac{1-\cos\theta}{\sin\theta},$$
using {{ref:thm-pyth}}. Finally $\frac{1-\cos\theta}{\sin\theta}=\frac1{\sin\theta}-\frac{\cos\theta}{\sin\theta}=\csc\theta-\cot\theta$.`
    },
    "ch-aime06": {
      kind: "practice", slug: "2006-aime-ii-6",
      hints: [String.raw`What do the equilateral triangle and the symmetry of the square say about $\angle BAE$?`, String.raw`If the vertex of the small square on $\overline{AE}$ is $(s,s)$ with $B$ at the origin, what is the tangent of $\angle BAE$ in terms of $s$?`],
      answer: "12", prompt: "Enter the integer.",
      solution: String.raw`__The angle.__ The right triangles $ABE$ and $ADF$ have $AB=AD$ and $AE=AF$, so they are congruent and $\angle BAE=\angle DAF=\frac{90^\circ-60^\circ}2=15^\circ$.

__The small square.__ Its vertex on $\overline{AE}$ is the one opposite $B$. Put $B$ at the origin with $A=(0,1)$ and $C=(1,0)$; that vertex is $P=(s,s)$ ({{ref:fig:square-small}}).

{{fig:square-small}}

The horizontal distance from $A$ to $P$ is $s$ and the vertical drop is $1-s$, so in the right triangle with hypotenuse $AP$,
$$\frac s{1-s}=\tan15^\circ=2-\sqrt3.$$
So $s\left(3-\sqrt3\right)=2-\sqrt3$ and
$$s=\frac{2-\sqrt3}{3-\sqrt3}=\frac{\left(2-\sqrt3\right)\left(3+\sqrt3\right)}6=\frac{3-\sqrt3}6.$$
Then $a+b+c=3+3+6=12$.`
    },
    "ch-ahsme72": {
      kind: "practice", slug: "1972-ahsme-30",
      hints: [String.raw`The fold is a reflection in the crease. Which segments does it make equal?`, String.raw`If the corner lands at height $y$ on the opposite edge, which right triangles relate $y$ to the distances from the two ends of the crease?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the crease run from $Q$ on the bottom edge to $R$ on the right edge, and let the bottom right corner $C$ land at $P$ on the left edge, at height $y$. The fold is a reflection in $QR$, so $QP=QC$, $RP=RC$ and $\angle QRP=\angle QRC=\theta$. In the right triangle $QCR$, $QC=L\sin\theta$ and $RC=L\cos\theta$.

__From $Q$.__ $Q$ is $6-QC$ from the left edge, so $(6-QC)^2+y^2=QC^2$, that is, $y^2=12\,QC-36$.

__From $R$.__ $R$ is at height $RC$ on the right edge and $P$ at height $y$ on the left edge, $6$ apart, so $36+(RC-y)^2=RC^2$, that is, $36+y^2=2y\,RC$.

__Combine.__ Substituting the first into the second, $12\,QC=2y\,RC$, so $y=6\dfrac{QC}{RC}=6\tan\theta$. Then
$$QC=\frac{y^2+36}{12}=3\left(\tan^2\theta+1\right)=3\sec^2\theta,$$
by {{ref:thm-pyth}}, and $L=\dfrac{QC}{\sin\theta}=3\sec^2\theta\csc\theta$: choice (A).`
    },
    "ch-aime94": {
      kind: "practice", slug: "1994-aime-10",
      hints: [String.raw`The angle $B$ lies in two right triangles, $BDC$ and $BCA$. What does that say about $BC^2$?`, String.raw`What must $AB$ look like for $BC^2$ to be a square? What does the third side then require?`],
      answer: "450", prompt: "Enter the integer.",
      solution: String.raw`__Two right triangles.__ The angle $B$ is in the right triangles $BDC$ and $BCA$, so $\cos B=\dfrac{BD}{BC}=\dfrac{BC}{AB}$ ({{ref:fig:ch-aime94}}). Hence $BC^2=BD\cdot AB=29^3\cdot AB$.

__Integrality.__ $29^3\cdot AB$ is a square, so $29\cdot AB$ is a square, and $AB=29k^2$ for a positive integer $k$. Then $BC=29^2k$ and $\cos B=\dfrac{BC}{AB}=\dfrac{29}k$.

__The third side.__ $AC^2=AB^2-BC^2=29^2k^2\left(k^2-29^2\right)$, so $k^2-29^2$ is the square of the rational number $\frac{AC}{29k}$, hence the square of an integer $j$. Then $(k-j)(k+j)=29^2$ with $0<k-j<k+j$ (since $j>0$), so $k-j=1$ and $k+j=841$: $k=421$. So $\cos B=\frac{29}{421}$, in lowest terms since $421$ is not a multiple of $29$, and $m+n=450$.

{{fig:ch-aime94}}`
    },
    "ch-aime12": {
      kind: "practice", slug: "2012-aime-i-12",
      hints: [String.raw`In which triangle is $\overline{CE}$ a special line, and what ratio does that give?`, String.raw`The angle $DCB$ is $60^\circ$. Which right triangle with a vertex at $D$ contains the angle $B$?`],
      answer: "18", prompt: "Enter the integer.",
      solution: String.raw`__A ratio.__ The trisectors make $\angle DCE=\angle ECB=30^\circ$, so $\overline{CE}$ bisects $\angle DCB$ in triangle $DCB$ ({{ref:fig:ch-aime12}}). By the angle bisector theorem (G1.3.4), $\frac{CD}{CB}=\frac{DE}{EB}=\frac8{15}$. Scale so that $CB=15$ and $CD=8$.

__A right triangle.__ Drop the perpendicular $DF$ to $CB$. Since $\angle DCB=60^\circ$, $CF=8\cos60^\circ=4$ and $DF=8\sin60^\circ=4\sqrt3$. The point $D$ is on $AB$, so in the right triangle $DFB$, with the angle $B$,
$$\tan B=\frac{DF}{FB}=\frac{4\sqrt3}{15-4}=\frac{4\sqrt3}{11}.$$
So $m+n+p=4+11+3=18$.

{{fig:ch-aime12}}`
    },
    "ch-75": {
      kind: "practice",
      problem: String.raw`Find positive integers $a>b>c$ and $d$ with $\tan7.5^\circ=\sqrt a-\sqrt b+\sqrt c-d$, and give $a+b+c+d$.`,
      hints: [String.raw`Which angle is $7.5^\circ$ half of, and what do you know about that angle's sine and cosine?`],
      answer: "13", prompt: "Enter the integer.",
      solution: String.raw`With $\theta=15^\circ$ in $\tan\frac\theta2=\frac{1-\cos\theta}{\sin\theta}$ (proved in {{ref:rp-half}}) and the values of Section A2.15.2,
$$\tan7.5^\circ=\frac{1-\frac{\sqrt6+\sqrt2}4}{\frac{\sqrt6-\sqrt2}4}=\frac{4-\sqrt6-\sqrt2}{\sqrt6-\sqrt2}.$$
Multiply the numerator and the denominator by $\sqrt6+\sqrt2$; the denominator becomes $6-2=4$, and
$$\begin{aligned}&\left(4-\sqrt6-\sqrt2\right)\left(\sqrt6+\sqrt2\right)\\&\quad=4\sqrt6+4\sqrt2-\left(\sqrt6+\sqrt2\right)^2\\&\quad=4\sqrt6+4\sqrt2-8-4\sqrt3.\end{aligned}$$
So $\tan7.5^\circ=\sqrt6-\sqrt3+\sqrt2-2\approx0.1317$, and $a+b+c+d=6+3+2+2=13$. (The form is unique: square roots of different square-free integers are independent over the rationals.)`
    },
    "chp-ineq": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for every acute angle $\theta$,
$$\left(1+\frac1{\sin\theta}\right)\left(1+\frac1{\cos\theta}\right)\ge3+2\sqrt2,$$
with equality only at $\theta=45^\circ$.`,
      hints: [String.raw`After expanding, which term involves $\sin\theta\cos\theta$, and how large can that product be?`],
      solution: String.raw`Write $s=\sin\theta$ and $c=\cos\theta$, both positive. Expanding,
$$\left(1+\frac1s\right)\left(1+\frac1c\right)=1+\frac1s+\frac1c+\frac1{sc}.$$
__The product.__ $2sc\le s^2+c^2=1$ ({{ref:thm-pyth}}), so $sc\le\frac12$ and $\frac1{sc}\ge2$.

__The sum.__ By AM–GM (A2.11), $\frac1s+\frac1c\ge\frac2{\sqrt{sc}}\ge\frac2{\sqrt{1/2}}=2\sqrt2$.

Adding, the expression is at least $1+2\sqrt2+2=3+2\sqrt2$. Equality needs $s=c$ in both steps, which for an acute angle means $\theta=45^\circ$ ({{ref:thm-mono}}); and at $45^\circ$ the value is $\left(1+\sqrt2\right)^2=3+2\sqrt2$.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme87", "r-col26", "r-amc25", "r-iso", "r-dodec", "r-diff", "r-alt", "r-area15", "r-flag", "r-build", "r-min", "rp-half"] },
  challenge: { title: "Challenge Problems", items: ["ch-ahsme72", "ch-aime94", "ch-aime06", "ch-aime12", "ch-75", "chp-ineq"] },
  marks: { hard: ["ch-aime12", "chp-ineq"] }
};
