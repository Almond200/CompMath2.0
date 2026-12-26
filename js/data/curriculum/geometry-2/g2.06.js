// New curriculum, Geometry II, Chapter G2.6: Equations of Straight Lines and Circles (geometry-2/G2.6).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/G2.6.md (batch plan:
// curriculum/batches/B1-circles.md). Markup as in g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/g2_06.py; figures by figures/g2_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-2/G2.6"] = {
  title: "Equations of Straight Lines and Circles",
  opening: {
    body: String.raw`Chapters G2.2 to G2.5 found circles by looking at angles and lengths. This chapter writes them down. A line becomes a linear equation and a circle a quadratic one; "tangent" becomes "a quadratic with one root", and the power of a point (Chapter G2.2) becomes a number you get by substituting the point into the circle's equation.

The method is not a replacement for synthetic geometry but a second tool. It is strongest when a figure has a natural set of axes, when the question is about a whole family of positions, or when the answer is an extreme value. The last sections compare the two approaches directly.

{{item:open-which}}

### What you need

- Coordinates, slopes, the midpoint and distance formulas, and reflections in the axes (G1.8).
- Completing the square and the discriminant of a quadratic (A1.5).
- Power of a point and the signed product (Chapter G2.2); equal tangent lengths (G1.7.6).
- The altitude to the hypotenuse of a right triangle, $h=\dfrac{ab}{c}$ (G1.4.3).`
  },
  sections: {
    "G2.6.1": {
      body: String.raw`A line can be written in several forms, each suited to a different kind of information:

| Form | Equation | Use it when you know |
| Slope–intercept | $y=mx+b$ | the slope and the $y$-intercept |
| Point–slope | $y-y_1=m(x-x_1)$ | the slope and one point |
| Intercept | $\dfrac xa+\dfrac yb=1$ | the two intercepts (both nonzero) |
| General | $Ax+By+C=0$ | nothing special; it includes vertical lines |

Two nonvertical lines $y=m_1x+b_1$ and $y=m_2x+b_2$ meet in exactly one point when $m_1\ne m_2$; they are parallel when $m_1=m_2$ and $b_1\ne b_2$, and they are the same line when both agree. They are perpendicular exactly when $m_1m_2=-1$: rotating a line by $90^\circ$ turns a direction $(1,m)$ into $(-m,1)$, of slope $-\tfrac1m$.

:::theorem thm-lines | Parallel and perpendicular lines in general form | general-form tests
The lines $A_1x+B_1y+C_1=0$ and $A_2x+B_2y+C_2=0$ are parallel or equal exactly when $A_1B_2-A_2B_1=0$, and perpendicular exactly when $A_1A_2+B_1B_2=0$.
:::

__Proof.__ The vector $(A,B)$ is perpendicular to the line $Ax+By+C=0$: if $(x_1,y_1)$ and $(x_2,y_2)$ are on the line, subtracting the two equations gives $A(x_2-x_1)+B(y_2-y_1)=0$. Two lines are parallel when these perpendicular vectors are multiples of each other, which is $A_1B_2-A_2B_1=0$, and perpendicular when the vectors are perpendicular, which is $A_1A_2+B_1B_2=0$. $\square$

The test works for vertical lines too, where slopes do not exist.

{{item:c-perp}}

{{item:ex-amc17}}

### Practice

{{item:p-ahsme61}}

{{item:p-amc03}}

{{item:p-family}}`
    },
    "G2.6.2": {
      body: String.raw`The distance between two points is the Pythagorean theorem, $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. The distance from a point to a line is the length of the perpendicular. One case needs no new idea.

{{item:c-origin}}

That right triangle is there for every point and every slanted line: go from the point horizontally to the line, and vertically to the line. It turns the distance into a formula.

{{fig:point-line}}

:::theorem thm-point-line | Distance from a point to a line | point-line distance formula
The distance from $P=(x_0,y_0)$ to the line $Ax+By+C=0$ is
$$d=\frac{\left|Ax_0+By_0+C\right|}{\sqrt{A^2+B^2}}.$$
:::

__Proof.__ If $B=0$ the line is vertical, $x=-\tfrac CA$, and the distance is $\left|x_0+\tfrac CA\right|$, which is the formula. Likewise if $A=0$. Otherwise ({{ref:fig:point-line}}), move from $P$ horizontally to the line: the $x$-coordinate must change by $h=\dfrac{\left|Ax_0+By_0+C\right|}{|A|}$. Moving vertically, the $y$-coordinate changes by $v=\dfrac{\left|Ax_0+By_0+C\right|}{|B|}$. These two segments are the legs of a right triangle whose hypotenuse lies on the line, and the distance $d$ is the altitude to that hypotenuse: $d=\dfrac{hv}{\sqrt{h^2+v^2}}$ (G1.4.3). Substituting and simplifying gives the formula. $\square$

For the origin and $3x+4y-12=0$ it gives $\tfrac{|-12|}{5}=\tfrac{12}5$, as in {{ref:c-origin}}.

:::corollary cor-parallel | Distance between parallel lines | ; parallel-line distance
The parallel lines $Ax+By+C_1=0$ and $Ax+By+C_2=0$ are $\dfrac{\left|C_1-C_2\right|}{\sqrt{A^2+B^2}}$ apart.
:::

__Proof.__ Take any point $(x_0,y_0)$ of the first line, so $Ax_0+By_0=-C_1$, and apply the {{ref:thm-point-line}} to the second line. $\square$

Note that the two equations must have the __same__ $A$ and $B$ before the constants are compared.

{{item:c-dist}}

{{item:ex-ahsme63}}

### Practice

{{item:p-area}}

{{item:p-ahsme61b}}

{{item:p-amc26a}}`
    },
    "G2.6.3": {
      body: String.raw`The reflection of $P=(x_1,y_1)$ in a point $M=(x_0,y_0)$ is $(2x_0-x_1,\,2y_0-y_1)$, since $M$ is the midpoint. The reflection of $P$ in a line $\ell$ is the point $Q$ with $PQ\perp\ell$ and the midpoint of $PQ$ on $\ell$. Both conditions are linear, so $Q$ is found by solving two linear equations; with the normal vector of Section G2.6.1 they can be solved once and for all.

:::theorem thm-reflect | Reflection in a line | reflection formula
The reflection of $P=(x_0,y_0)$ in the line $Ax+By+C=0$ is
$$Q=P-\frac{2\left(Ax_0+By_0+C\right)}{A^2+B^2}\,(A,B).$$
:::

__Proof.__ $Q$ is $P$ moved along the normal direction $(A,B)$, so $PQ\perp\ell$. Moving from $P$ by $t(A,B)$ changes $Ax+By+C$ by $t(A^2+B^2)$; the midpoint corresponds to half the move, and it changes $Ax_0+By_0+C$ into $0$, so it lies on $\ell$. $\square$

A reflection keeps all distances and angles, which is why it is useful beyond computation: a path that bounces off a line has the same length as the straight path to the mirror image ({{ref:fig:reflect-path}}).

{{fig:reflect-path}}

{{item:c-reflect}}

{{item:ex-utah20}}

### Practice

{{item:p-pumac10}}

{{item:p-ahsme92}}

{{item:p-ahsme98}}`
    },
    "G2.6.4": {
      body: String.raw`A circle with center $(a,b)$ and radius $r$ is the set of points at distance $r$ from the center, so by the distance formula it is
$$(x-a)^2+(y-b)^2=r^2\qquad\text{(standard form)}.$$
Expanding gives the __general form__ $x^2+y^2+Dx+Ey+F=0$ with $D=-2a$, $E=-2b$, $F=a^2+b^2-r^2$. Conversely, completing the square in $x^2+y^2+Dx+Ey+F=0$ gives
$$\left(x+\tfrac D2\right)^2+\left(y+\tfrac E2\right)^2=\frac{D^2+E^2-4F}{4},$$
so the equation is a circle with center $\left(-\tfrac D2,-\tfrac E2\right)$ and radius $\tfrac12\sqrt{D^2+E^2-4F}$ exactly when $D^2+E^2-4F>0$. When it is $0$ the equation describes one point, and when it is negative, no points at all.

{{item:c-radius}}

{{item:c-empty}}

There are two ways to find the circle through three noncollinear points. Substituting them into the general form gives three linear equations for $D$, $E$, $F$. Or the center is where the perpendicular bisectors meet (Section G2.3.1), which is often quicker when two of the points share a coordinate.

{{item:ex-amc26}}

### Practice

{{item:p-pumac16}}

{{item:p-lehigh01}}

{{item:p-aime83}}`
    },
    "G2.6.5": {
      body: String.raw`Chapter G2.2 measured a point's power with lengths along a line. In coordinates it costs one substitution.

{{item:c-secants}}

The answer $25$ is $7^2+1^2-25$: the left side of $x^2+y^2-25=0$, evaluated at $P$. That is no coincidence.

:::theorem thm-point-circle | The power as a number | power formula
For the circle $(x-a)^2+(y-b)^2=r^2$ and a point $P=(x_0,y_0)$, let
$$S(P)=(x_0-a)^2+(y_0-b)^2-r^2.$$
Then $P$ is inside, on or outside the circle according as $S(P)<0$, $S(P)=0$ or $S(P)>0$, and $S(P)$ is the power of $P$ (Section G2.2.5): if a line through $P$ meets the circle at $A$ and $B$, then $\overrightarrow{PA}\cdot\overrightarrow{PB}=S(P)$.
:::

__Proof.__ $S(P)=PO^2-r^2$, where $O$ is the center, and that is the power of $P$ (Section G2.2.5); its sign compares $PO$ with $r$. For the circle in general form, $S(P)=x_0^2+y_0^2+Dx_0+Ey_0+F$: just substitute the point. $\square$

So the left side of a circle's equation, evaluated at a point, is that point's power. A tangent from an outside point has length $\sqrt{S(P)}$, and the inequality $S<0$ describes the inside of the circle, a region rather than a curve.

{{item:c-classify}}

{{item:ex-power}}

### Practice

{{item:p-power}}

{{item:p-own-shortest}}

{{item:p-own-least}}

{{item:p-lattice}}`
    },
    "G2.6.6": {
      body: String.raw`A line and a circle meet in two, one or no points. There are two ways to tell which.

- __By distance.__ If $d$ is the distance from the center to the line and $r$ the radius, the line meets the circle twice when $d<r$, is tangent when $d=r$, and misses it when $d>r$.
- __By algebra.__ Substituting the line into the circle gives a quadratic, and the three cases are a positive, zero or negative discriminant.

The first is usually faster; the second also gives the points. When the line meets the circle at $A$ and $B$, the perpendicular from the center bisects the chord (G1.7.2), so

:::corollary cor-chord | Length of a chord | chord-length formula
A line at distance $d<r$ from the center of a circle of radius $r$ cuts a chord of length $2\sqrt{r^2-d^2}$.
:::

The tangent at a point $T$ of the circle is the line through $T$ perpendicular to the radius $OT$.

{{item:ex-umd13}}

{{item:c-tangent}}

{{item:ex-chord}}

A restriction on the curve changes the count. A semicircle $y=\sqrt{r^2-x^2}$ is only the upper half of a circle: a line can meet the full circle twice but the semicircle once. {{ref:p-semicircle}} is such a case.

### Practice

{{item:p-utah18}}

{{item:p-ahsme65}}

{{item:p-semicircle}}`
    },
    "G2.6.7": {
      body: String.raw`Two circles with centers $d$ apart and radii $r_1\ge r_2$ are placed in one of five ways, decided by comparing $d$ with $r_1+r_2$ and $r_1-r_2$:

| Comparison | Position | Common points |
| $d>r_1+r_2$ | outside each other | $0$ |
| $d=r_1+r_2$ | externally tangent | $1$ |
| $r_1-r_2<d<r_1+r_2$ | intersecting | $2$ |
| $d=r_1-r_2>0$ | internally tangent | $1$ |
| $d<r_1-r_2$ | one inside the other | $0$ |

The middle row is the triangle inequality for the triangle formed by the two centers and a common point.

{{item:c-position}}

### The common chord

When two circles $x^2+y^2+D_1x+E_1y+F_1=0$ and $x^2+y^2+D_2x+E_2y+F_2=0$ intersect, subtracting the equations removes the squares and leaves the linear equation
$$(D_1-D_2)x+(E_1-E_2)y+(F_1-F_2)=0.$$
Both common points satisfy it, so it is the line through them: the common chord. More is true. By {{ref:thm-point-circle}}, the two left sides are the powers of $(x,y)$ with respect to the two circles, so this line is the set of points with equal power, whether or not the circles meet. It is called the radical axis; Chapter G3.3 develops it.

{{item:ex-amc17b}}

### Practice

{{item:p-amc23}}

{{item:p-tangent-param}}

{{item:p-concentric}}`
    },
    "G2.6.8": {
      body: String.raw`A __locus__ is the set of all points satisfying a condition. To find one with coordinates, write the condition as an equation in $x$ and $y$, simplify, and recognize the curve. When the moving point is described through another moving object, express its coordinates through a parameter and eliminate the parameter.

{{item:ex-apollonius}}

{{item:c-locus}}

### The midpoints of chords

Start with one chord.

{{item:c-mid}}

The midpoint $(1,-1)$ is at distance $1$ from $(1,0)$, the midpoint of the segment from the center $C=(0,0)$ to $P=(2,0)$, and so are $C$ and $P$ themselves: all three lie on the circle with diameter $CP$. Synthetic geometry explains why, faster than algebra would.

{{fig:chord-midpoints}}

:::theorem thm-midpoints | The midpoints of chords through a point | ; chord-midpoint locus
Let $P$ be a point inside a circle with center $C$, $P\ne C$. The midpoints of the chords through $P$ form the circle with diameter $CP$.
:::

__Proof.__ If $M$ is the midpoint of a chord through $P$ and $M\ne C$, then $CM$ is perpendicular to the chord (G1.7.2), so $\angle CMP=90^\circ$ and $M$ lies on the circle with diameter $CP$ (or $M=P$). The diameter through $P$ has midpoint $C$. Conversely, every point $M$ of that circle other than $P$ and $C$ gives the chord through $P$ perpendicular to $CM$, whose midpoint is $M$; $P$ is the midpoint of the chord perpendicular to $CP$. So the whole circle is the locus ({{ref:fig:chord-midpoints}}). $\square$

### Practice

{{item:p-pumac11}}

{{item:p-ahsme75}}

{{item:p-midlocus}}`
    },
    "G2.6.9": {
      body: String.raw`Many algebraic extremum problems are geometric in disguise. Three translations cover most of them:

- $\sqrt{(x-p)^2+(y-q)^2}$ is the distance from $(x,y)$ to $(p,q)$.
- $\dfrac{y-q}{x-p}$ is the slope of the line from $(p,q)$ to $(x,y)$.
- $ax+by$ is constant along lines $ax+by=c$; its extremes on a curve occur where such a line just touches the curve.

When $(x,y)$ is restricted to a circle, the extremes come from tangent lines, and the {{ref:thm-point-line}} gives them without calculus.

{{item:ex-ahsme96}}

The same idea with a ratio: $\dfrac yx$ is the slope from the origin, and its extremes come from the two tangents from the origin to the circle.

### Practice

{{item:p-lehigh20}}

{{item:p-bmt19}}

{{item:p-line-dist}}`
    },
    "G2.6.10": {
      body: String.raw`A line tangent to two circles is a __common tangent__. It is __external__ if the circles are on the same side of it and __internal__ if they are on opposite sides. Its length between the two points of contact has a formula, found by one move: slide the shorter radius along the tangent.

{{fig:common-tangents}}

:::theorem thm-common-tangent | Common tangent lengths | common-tangent formulas
Two circles with radii $r_1$, $r_2$ and centers $d$ apart have
$$\begin{aligned}\text{external tangent length }&\sqrt{d^2-(r_1-r_2)^2},\\\text{internal tangent length }&\sqrt{d^2-(r_1+r_2)^2},\end{aligned}$$
when such tangents exist (external when neither circle is inside the other; internal when the circles are disjoint).
:::

__Proof.__ Let the tangent touch the circles at $T_1$ and $T_2$, with centers $O_1$, $O_2$. Both radii are perpendicular to the tangent, so $O_1T_1T_2O_2$ is a right trapezoid ({{ref:fig:common-tangents}}). Draw the line through $O_2$ parallel to $T_1T_2$; it meets line $O_1T_1$ at a point $K$, and $O_2K=T_1T_2$. For an external tangent the radii point the same way, so $O_1K=r_1-r_2$; for an internal tangent they point opposite ways, so $O_1K=r_1+r_2$. The right triangle $O_1KO_2$ has hypotenuse $d$, and Pythagoras gives both formulas. $\square$

The count of common tangents follows the table of Section G2.6.7: four for circles outside each other, three when externally tangent, two when intersecting, one when internally tangent, none when one is inside the other.

{{item:c-ext}}

{{item:ex-amc02}}

### Three tangent circles

Two circles tangent to each other and to a line touch the line at points $2\sqrt{r_1r_2}$ apart: the external tangent formula with $d=r_1+r_2$ gives $\sqrt{(r_1+r_2)^2-(r_1-r_2)^2}=2\sqrt{r_1r_2}$. That one fact solves many configurations.

{{item:ex-three}}

### Practice

{{item:p-ahsme71}}

{{item:p-pumac20}}

{{item:p-ahsme76}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Lines are linear equations; they are parallel or perpendicular according to their normal vectors ({{ref:thm-lines}}). The distance from a point to a line is $\tfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$ ({{ref:thm-point-line}}), and reflection in a line has an explicit formula ({{ref:thm-reflect}}). A circle is $(x-a)^2+(y-b)^2=r^2$, and substituting a point gives its power ({{ref:thm-point-circle}}). The positions of a line and a circle, and of two circles, are decided by comparing a distance with radii; subtracting two circle equations gives their common chord. The midpoints of chords through a point lie on a circle ({{ref:thm-midpoints}}). Extremes on a circle come from tangent lines. Common tangents have lengths $\sqrt{d^2-(r_1\mp r_2)^2}$ ({{ref:thm-common-tangent}}).

### Signals to look for

- A figure with natural axes (a right angle, a symmetric shape, given coordinates): coordinates.
- A question about a whole family of positions, or an extreme value: coordinates, with the geometry of distances and slopes.
- Angles, concyclic points and similar triangles: usually synthetic, as in Chapters G2.3 to G2.5.
- Often both: find the circle synthetically, then compute in coordinates.

### Where this goes next

Put $A=(0,0)$ and $B=(c,0)$. If $AC=b$ and $\angle BAC=\theta$ is acute, choose $C=(b\cos\theta,b\sin\theta)$ above the axis. The distance formula gives $BC^2=(c-b\cos\theta)^2+b^2\sin^2\theta$. Expanding gives $BC^2=b^2+c^2-2bc\cos\theta$. What changes when the foot of the altitude moves past $A$? Chapter G2.7 explains how the sign of the projection takes care of that case.

Chapter G2.7 extends trigonometric ratios to all triangles: the laws of sines and cosines. Chapter G3.3 uses common tangents and the radical axis strategically.

### Reference cards

- [[point-line-distance]] The distance from a point to a line in coordinates.
- [[circle-equation]] A circle's equation, its center and radius found by completing the square.
- [[reflection-coordinates]] Reflecting a point over a line in coordinates.
- [[radical-axis]] The line of equal power to two circles, and the point of equal power to three.
- [[common-tangent-lengths]] The lengths of the common tangents of two circles.`
  },
  items: {
    "open-which": {
      kind: "checkpoint",
      q: String.raw`A circle passes through $(0,0)$, $(6,0)$ and $(0,8)$. Without coordinates you would notice that the angle at $(0,0)$ is right. What is the radius?`,
      answer: "5",
      solution: String.raw`The right angle at the origin stands on the segment from $(6,0)$ to $(0,8)$, so that segment is a diameter (Section G2.3.1) ({{ref:fig:open-which}}). Its length is $10$, and the radius is $5$. In coordinates the center is the midpoint $(3,4)$. Either way, the synthetic observation is the shortcut.

{{fig:open-which}}`
    },
    "c-perp": {
      kind: "checkpoint",
      q: String.raw`For which $k$ are the lines $2x+3y=5$ and $kx-4y=1$ perpendicular?`,
      answer: "6",
      solution: String.raw`By the {{ref:thm-lines}}, $2k+3(-4)=0$, so $k=6$.`
    },
    "ex-amc17": {
      kind: "example", slug: "2017-amc-10b-10",
      title: "Two conditions, two unknowns",
      solution: String.raw`__Perpendicular.__ The normal vectors are $(a,-2)$ and $(2,b)$, so the {{ref:thm-lines}} gives $2a-2b=0$, that is, $a=b$ ({{ref:fig:ex-amc17}}).

__Through the point.__ $(1,-5)$ is on both lines: $a+10=c$ and $2-5b=-c$.

__Solving.__ With $b=a$: $a+10=5a-2$, so $a=3$ and $c=13$, choice (E). (Check: $3x-2y=13$ and $2x+3y=-13$ meet at $(1,-5)$, with slopes $\tfrac32$ and $-\tfrac23$.)

{{fig:ex-amc17}}`
    },
    "p-ahsme61": {
      kind: "practice", slug: "1961-ahsme-3",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The {{ref:thm-lines}} for $x+2y+3=0$ and $ax+3y+2=0$: $a+6=0$, so $a=-6$, choice (E).`
    },
    "p-amc03": {
      kind: "practice", slug: "2003-amc-10b-11",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`From $(10,15)$, a line of slope $m$ reaches $y=0$ after a horizontal change of $\tfrac{15}m$ ({{ref:fig:p-amc03}}). The $x$-intercepts are $10-\tfrac{15}3=5$ and $10-\tfrac{15}5=7$, which are $2$ apart: choice (A).

{{fig:p-amc03}}`
    },
    "p-family": {
      kind: "practice",
      problem: String.raw`For which value of $k$ are the lines $kx+2y=3$ and $2x+ky=3$ parallel and distinct?`,
      answer: "-2",
      solution: String.raw`The {{ref:thm-lines}}: parallel or equal when $k\cdot k-2\cdot2=0$, so $k=\pm2$. For $k=2$ both equations are $2x+2y=3$: the same line, not two parallel ones. For $k=-2$ they are $-2x+2y=3$ and $2x-2y=3$, which are parallel and distinct. So $k=-2$.`
    },
    "c-dist": {
      kind: "checkpoint",
      q: String.raw`Find the distance from $(1,2)$ to the line $3x+4y-1=0$.`,
      answer: "2",
      solution: String.raw`$\dfrac{|3+8-1|}{\sqrt{9+16}}=\dfrac{10}5=2$ ({{ref:fig:c-dist}}).

{{fig:c-dist}}`
    },
    "c-origin": {
      kind: "checkpoint",
      q: String.raw`The line $3x+4y=12$ meets the axes at $(4,0)$ and $(0,3)$. How far is the origin from the line?`,
      answer: "12/5",
      solution: String.raw`The axes and the line enclose a right triangle with legs $4$ and $3$ and hypotenuse $5$ ({{ref:fig:c-origin}}). The distance from the origin to the line is the altitude to the hypotenuse, $\dfrac{4\cdot3}{5}=\dfrac{12}5$ (G1.4.3).

{{fig:c-origin}}`
    },
    "ex-ahsme63": {
      kind: "example", slug: "1963-ahsme-33",
      title: "A parallel line at a given distance",
      solution: String.raw`__The form.__ A line parallel to $y=\tfrac34x+6$ is $y=\tfrac34x+c$. Write both in general form with the same coefficients: $3x-4y+24=0$ and $3x-4y+4c=0$.

__The distance.__ By {{ref:cor-parallel}}, $\dfrac{|24-4c|}{5}=4$, so $|6-c|=5$ and $c=1$ or $c=11$. Only $c=1$ is offered: choice (A).

{{fig:ahsme63}}

__A common slip.__ Comparing $6$ and $c$ directly, as if the distance were $|6-c|$, measures the vertical gap between the lines, not the perpendicular one; it is too large by the factor $\tfrac54$ ({{ref:fig:ahsme63}}).`
    },
    "p-area": {
      kind: "practice",
      problem: String.raw`Find the area of the triangle with vertices $(0,0)$, $(4,1)$ and $(1,3)$, using a base and the distance to it.`,
      answer: "11/2",
      solution: String.raw`The base from $(0,0)$ to $(4,1)$ has length $\sqrt{17}$ and lies on $x-4y=0$ ({{ref:fig:p-area}}). The height is the distance from $(1,3)$ to that line, $\dfrac{|1-12|}{\sqrt{17}}=\dfrac{11}{\sqrt{17}}$ ({{ref:thm-point-line}}). The area is $\tfrac12\cdot\sqrt{17}\cdot\tfrac{11}{\sqrt{17}}=\tfrac{11}2$.

{{fig:p-area}}`
    },
    "p-amc26a": {
      kind: "practice",
      slug: "2026-amc-12a-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Put $A=(0,0)$, $B=(4,0)$ and $D=(0,h)$. The parallel sides are $AD$ and $BC$, and $CD=5$ with a horizontal run of $4$, so $C$ is $3$ higher or $3$ lower than $D$. The two cases are mirror images of each other. Take $C=(4,h+3)$. Line $DC$ is $3x-4y+4h=0$.

__The radii.__ The circle in the corner at $A$ has center $(r_1,r_1)$. Its distance to line $DC$ is $r_1$. The center is on the same side of the line as $A$, where $3x-4y+4h$ is positive, so
$$\frac{3r_1-4r_1+4h}5=r_1,\qquad r_1=\frac{2h}3.$$
The circle in the corner at $B$ has center $(4-r_2,r_2)$, and
$$\frac{3(4-r_2)-4r_2+4h}5=r_2,\qquad r_2=1+\frac h3.$$

__Tangency.__ The distance between the centers is $r_1+r_2=1+h$. The horizontal difference is $4-r_1-r_2=3-h$ and the vertical difference is $r_2-r_1=1-\frac h3$. So
$$(3-h)^2+\left(1-\tfrac h3\right)^2=(1+h)^2,$$
which simplifies to $h^2-78h+81=0$. The first center is to the left of the second, so $h<3$, and $h=39-12\sqrt{10}$.

The distance is $1+h=40-12\sqrt{10}$, and $40+12+10=62$, choice (D).`
    },
    "p-ahsme61b": {
      kind: "practice", slug: "1961-ahsme-40",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\sqrt{x^2+y^2}$ is the distance from the origin to a point of the line, and its minimum is the distance to the line: $\dfrac{|0+0-60|}{\sqrt{25+144}}=\dfrac{60}{13}$, choice (A) ({{ref:fig:p-ahsme61b}}).

{{fig:p-ahsme61b}}`
    },
    "c-reflect": {
      kind: "checkpoint",
      q: String.raw`Reflect the point $(3,1)$ in the point $(1,-2)$. What is the sum of the coordinates of the image?`,
      answer: "-6",
      solution: String.raw`The image is $(2\cdot1-3,\ 2(-2)-1)=(-1,-5)$, with sum $-6$ ({{ref:fig:c-reflect}}).

{{fig:c-reflect}}`
    },
    "ex-utah20": {
      kind: "example", slug: "2020-utah-state-math-contest-junior-21",
      title: "Reflecting in a line through the origin",
      solution: String.raw`__The formula.__ The line is $3x-y=0$, so $(A,B)=(3,-1)$ and $C=0$ ({{ref:fig:ex-utah20}}). For $P=(-5,5)$, $3(-5)-5=-20$, and the {{ref:thm-reflect}} gives
$$\begin{aligned}Q&=(-5,5)-\frac{2(-20)}{10}(3,-1)\\&=(-5,5)+4(3,-1)=(7,1).\end{aligned}$$
The $x$-coordinate is $7$, choice (d).

__A check by the definition.__ The midpoint of $PQ$ is $(1,3)$, which is on $y=3x$, and $PQ$ has direction $(12,-4)$, perpendicular to the line's direction $(1,3)$.

{{fig:ex-utah20}}`
    },
    "p-ahsme92": {
      kind: "practice", slug: "1992-ahsme-12",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Reflecting in the $x$-axis replaces $y$ by $-y$: the image is $x+3y+11=0$, that is, $y=-\tfrac13x-\tfrac{11}3$ ({{ref:fig:p-ahsme92}}). So $m+b=-4$, choice (C).

{{fig:p-ahsme92}}`
    },
    "p-ahsme98": {
      kind: "practice", slug: "1998-ahsme-25",
      hints: [
        String.raw`Folding the paper reflects every point in the fold. Which line is the fold, given that it sends $(0,2)$ to $(4,0)$?`
      ],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The fold is the perpendicular bisector of the segment from $(0,2)$ to $(4,0)$: it passes through the midpoint $(2,1)$ with slope $2$, so it is $2x-y-3=0$ ({{ref:fig:p-ahsme98}}). Folding reflects in this line. For $(7,3)$, $2\cdot7-3-3=8$, and the {{ref:thm-reflect}} gives $(7,3)-\tfrac{16}5(2,-1)=\left(\tfrac35,\tfrac{31}5\right)$. So $m+n=\tfrac{34}5=6.8$, choice (B).

{{fig:p-ahsme98}}`
    },
    "p-pumac10": {
      kind: "practice", slug: "2010-pumac-division-b-geometry-2",
      answer: "100", prompt: "Enter the value.",
      solution: String.raw`Reflect $A$ in the $x$-axis to $A'=(1,-2)$. For every $P$ on the axis, $AP=A'P$, so $AP+PB=A'P+PB\ge A'B$, with equality when $P$ is on segment $A'B$ ({{ref:fig:reflect-path}}). The line from $(1,-2)$ to $(3,4)$ has slope $3$ and meets $y=0$ at $x=1+\tfrac23=\tfrac53$. So $60a=100$.`
    },
    "c-radius": {
      kind: "checkpoint",
      q: String.raw`Find the radius of the circle $x^2+y^2-6x+4y-12=0$.`,
      answer: "5",
      solution: String.raw`Completing the square: $(x-3)^2+(y+2)^2=12+9+4=25$ ({{ref:fig:c-radius}}). Center $(3,-2)$, radius $5$.

{{fig:c-radius}}`
    },
    "c-empty": {
      kind: "checkpoint",
      q: String.raw`What does $x^2+y^2+2x-4y+6=0$ describe?`,
      choices: ["A circle", "A single point", "No points at all"],
      answer: "C",
      solution: String.raw`$(x+1)^2+(y-2)^2=1+4-6=-1$. A sum of squares cannot be negative, so no point satisfies it ($D^2+E^2-4F=-4<0$).`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-10b-7",
      title: "A circle through three points",
      solution: String.raw`__Substituting.__ $(0,0)$ gives $c=0$. Then $(3,0)$ gives $9+3a=0$, so $a=-3$, and $(0,4)$ gives $16+4b=0$, so $b=-4$. So $a+b+c=-7$, choice (A).

__The synthetic view.__ The angle at the origin is right, so the circle has diameter from $(3,0)$ to $(0,4)$ ({{ref:fig:amc26}}): center $\left(\tfrac32,2\right)$, radius $\tfrac52$. Expanding $\left(x-\tfrac32\right)^2+(y-2)^2=\tfrac{25}4$ gives $x^2+y^2-3x-4y=0$, the same equation.

{{fig:amc26}}`
    },
    "p-aime83": {
      kind: "practice",
      slug: "1983-aime-4",
      prompt: "Enter the square of the distance.",
      answer: "26",
      solution: String.raw`Use the right angle. Put $B=(0,0)$, $A=(0,6)$ and $C=(2,0)$, and let the center be $(x,y)$. Both $A$ and $C$ are on the circle, so
$$x^2+(y-6)^2=50,\qquad (x-2)^2+y^2=50.$$
Subtracting removes the squares: $4x-12y+32=0$, so $x=3y-8$. Then
$$(3y-10)^2+y^2=50,\qquad y^2-6y+5=0,$$
so $y=1$ or $y=5$, and the center is $(-5,1)$ or $(7,5)$.

There are two circles because two points and a radius do not decide a circle. The figure decides: the notch cuts into the disk, so $B$ is inside the circle, and its distance to the center is less than $\sqrt{50}$. For $(7,5)$ the square of the distance is $74$, which is too large. So the center is $(-5,1)$, and the square of the distance is $25+1=26$.`
    },
    "p-lehigh01": {
      kind: "practice", slug: "2001-lehigh-math-contest-18",
      answer: "6", prompt: "Enter the y-coordinate.",
      solution: String.raw`$(-1,2)$ and $(3,2)$ have the same $y$-coordinate, so the perpendicular bisector of the segment between them is $x=1$: the center is $(1,k)$ ({{ref:fig:p-lehigh01}}). Equal distances to $(-1,2)$ and $(5,4)$: $4+(k-2)^2=16+(k-4)^2$, which gives $4k=24$ and $k=6$.

{{fig:p-lehigh01}}`
    },
    "p-pumac16": {
      kind: "practice", slug: "2016-pumac-division-a-geometry-2",
      answer: "36", prompt: "Enter $m+n$.",
      solution: String.raw`Put $A=(0,0)$, $B=(8,0)$, $C=(8,8)$, $D=(0,8)$, so $M=(8,4)$ ({{ref:fig:p-pumac16}}). The center is on the perpendicular bisector $y=4$ of $AD$: $O=(h,4)$ with $h^2+16=(8-h)^2$, so $h=3$ and the radius is $5$. On $AB$ ($y=0$): $(x-3)^2+16=25$ gives $X=(6,0)$. Line $AM$ is $y=\tfrac x2$, and $OX$ is $(3+3t,\,4-4t)$; they meet when $4-4t=\tfrac{3+3t}2$, at $t=\tfrac5{11}$. Since $OX=5$, $OY=\tfrac{25}{11}$, and $m+n=36$.

{{fig:p-pumac16}}`
    },
    "c-classify": {
      kind: "checkpoint",
      q: String.raw`Where is the point $(4,5)$ relative to the circle $(x-1)^2+(y-1)^2=25$?`,
      choices: ["Inside", "On the circle", "Outside"],
      answer: "B",
      solution: String.raw`$S=9+16-25=0$ ({{ref:thm-point-circle}}) ({{ref:fig:c-classify}}).

{{fig:c-classify}}`
    },
    "c-secants": {
      kind: "checkpoint",
      q: String.raw`The horizontal line through $P=(7,1)$ meets the circle $x^2+y^2=25$ at $A$ and $B$. Find $PA\cdot PB$.`,
      answer: "25",
      solution: String.raw`On $y=1$ the circle gives $x^2=24$, so $A=(-\sqrt{24},1)$ and $B=(\sqrt{24},1)$ ({{ref:fig:c-secants}}). Then $PA\cdot PB=(7+\sqrt{24})(7-\sqrt{24})=49-24=25$.

{{fig:c-secants}}`
    },
    "ex-power": {
      kind: "example",
      title: "A tangent length by substitution",
      problem: String.raw`Find the length of a tangent from $P=(10,9)$ to the circle $x^2+y^2-4x-6y-12=0$.`,
      solution: String.raw`__The power.__ By the {{ref:thm-point-circle}}, $S(P)=100+81-40-54-12=75>0$, so $P$ is outside.

__The tangent.__ If $T$ is the point of contact, the power of $P$ is $PT^2$ (Section G2.2.3), so $PT=\sqrt{75}=5\sqrt3$.

{{fig:power}}

__A check.__ The circle is $(x-2)^2+(y-3)^2=25$: center $O=(2,3)$, radius $5$. Then $PO^2=64+36=100$ and $PT^2=PO^2-r^2=75$, by Pythagoras in the right triangle $PTO$ ({{ref:fig:power}}).`
    },
    "p-own-shortest": {
      kind: "practice",
      title: "The shortest chord through a point",
      answer: "4sqrt(5)",
      problem: String.raw`Find the length of the shortest chord of the circle $x^2+y^2-2x-4y-20=0$ that passes through $(3,1)$.`,
      solution: String.raw`The power of $P=(3,1)$ is $9+1-6-4-20=-20$. So $P$ is inside, and every chord $AB$ through it has $PA\cdot PB=20$.

By AM–GM $AB=PA+PB\ge2\sqrt{PA\cdot PB}=2\sqrt{20}=4\sqrt5$. Equality needs $PA=PB$, so that $P$ is the midpoint of the chord. The chord perpendicular to the radius through $P$ has that property, so the shortest length is $4\sqrt5$.`
    },
    "p-power": {
      kind: "practice",
      problem: String.raw`A line through $P=(7,1)$ meets the circle $x^2+y^2-2x-4y-20=0$ at $A$ and $B$. Find $PA\cdot PB$.`,
      answer: "12",
      solution: String.raw`$S(P)=49+1-14-4-20=12>0$, so $P$ is outside and $PA\cdot PB=12$ for every such line ({{ref:thm-point-circle}}) ({{ref:fig:p-power}}).

{{fig:p-power}}`
    },
    "p-own-least": {
      kind: "practice",
      title: "The shortest tangent from a line",
      answer: "sqrt(91)",
      problem: String.raw`A point $P$ moves along the line $3x+4y=52$. Find the least possible length of a tangent from $P$ to the circle $x^2+y^2-4x+2y-4=0$.`,
      solution: String.raw`Completing the squares gives $(x-2)^2+(y+1)^2=9$, so the center is $O=(2,-1)$ and the radius is $3$. A tangent from $P$ has length $\sqrt{S(P)}=\sqrt{PO^2-9}$, which is least when $PO$ is least.

The distance from $O$ to the line is $\frac{|3\cdot2+4\cdot(-1)-52|}5=10$. It is more than $3$, so the line misses the circle and every point of it has tangents. The least length is $\sqrt{100-9}=\sqrt{91}$.`
    },
    "p-lattice": {
      kind: "practice",
      problem: String.raw`How many points $(x,y)$ with integer coordinates satisfy $x^2+y^2<10$?`,
      answer: "29",
      solution: String.raw`The region is the inside of the circle of radius $\sqrt{10}$ ({{ref:fig:p-lattice}}). Count by columns: $x=0$ allows $y^2<10$, so $y=-3,\dots,3$ ($7$ points); $x=\pm1$ allows $y^2<9$, $y=-2,\dots,2$ ($5$ each); $x=\pm2$ allows $y^2<6$, again $5$ each; $x=\pm3$ allows only $y=0$. Total $7+10+10+2=29$.

{{fig:p-lattice}}`
    },
    "ex-umd13": {
      kind: "example", slug: "2013-umd-hsmc-part-i-10",
      title: "The tangent at a point of the circle",
      solution: String.raw`__The radius.__ The center is $(7,4)$ and the point of contact $(3,7)$, so the radius has direction $(-4,3)$, of slope $-\tfrac34$.

__The tangent.__ It is perpendicular to the radius ({{ref:fig:umd13}}), so its slope is $\tfrac43$, and it is $y-7=\tfrac43(x-3)$. At $x=0$, $y=7-4=3$: so $b=3$, choice (C).

{{fig:umd13}}`
    },
    "c-tangent": {
      kind: "checkpoint",
      q: String.raw`For which $c>0$ is the line $y=x+c$ tangent to the circle $x^2+y^2=8$?`,
      answer: "4",
      solution: String.raw`The distance from the origin to $x-y+c=0$ is $\tfrac{c}{\sqrt2}$, which must equal $\sqrt8$: $c=4$ ({{ref:fig:c-tangent}}).

{{fig:c-tangent}}`
    },
    "ex-chord": {
      kind: "example",
      title: "A chord without its endpoints",
      problem: String.raw`Find the length of the chord that the line $3x-4y+5=0$ cuts from the circle $x^2+y^2=9$.`,
      solution: String.raw`__The distance.__ From the center $(0,0)$: $d=\tfrac{5}{5}=1<3$, so the line cuts a chord.

__The chord.__ By the {{ref:cor-chord}}, its length is $2\sqrt{9-1}=4\sqrt2$ ({{ref:fig:chord}}).

{{fig:chord}}

__The other way.__ Substituting $x=\tfrac{4y-5}3$ gives $25y^2-40y-56=0$, whose roots differ by $\tfrac{\sqrt{1{,}600+5{,}600}}{25}=\tfrac{12\sqrt2}{5}$; the chord, of slope $\tfrac34$, is $\tfrac53$ times as long, $4\sqrt2$. The distance method avoids all of this.`
    },
    "p-utah18": {
      kind: "practice", slug: "2018-utah-state-math-contest-senior-36",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Tangency means the distance from the origin to $x+y-a=0$ equals $1$: $\tfrac{a}{\sqrt2}=1$, so $a=\sqrt2$, choice (b) ({{ref:fig:p-utah18}}).

{{fig:p-utah18}}`
    },
    "p-ahsme65": {
      kind: "practice", slug: "1965-ahsme-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The line $3x-5y+15=0$ is $\tfrac{15}{\sqrt{34}}\approx2.57$ from the origin, less than $4$, so it cuts a chord of the disk $x^2+y^2\le16$, and every point of that chord is a solution: infinitely many, choice (E) ({{ref:fig:p-ahsme65}}).

{{fig:p-ahsme65}}`
    },
    "p-semicircle": {
      kind: "practice",
      problem: String.raw`The line $y=k(x+2)$ meets the semicircle $y=\sqrt{1-x^2}$ in exactly two points exactly when $a\le k<b$. Find $a+b$.`,
      answer: "sqrt(3)/3",
      solution: String.raw`The semicircle is the upper half of $x^2+y^2=1$, including $(\pm1,0)$; the lines all pass through $(-2,0)$ ({{ref:fig:p-semicircle}}). For $k<0$ the line is below the axis to the right of $-2$ and misses the semicircle. For $k=0$ it is the axis, meeting the semicircle at $(-1,0)$ and $(1,0)$: two points. As $k$ grows, the line still cuts the upper half twice until it becomes tangent, when its distance from the origin, $\tfrac{2k}{\sqrt{1+k^2}}$, equals $1$: $k=\tfrac1{\sqrt3}$. So $a=0$, $b=\tfrac{\sqrt3}3$, and $a+b=\tfrac{\sqrt3}3$. (A positive discriminant alone would also accept small negative $k$, whose two points are on the lower half.)

{{fig:p-semicircle}}`
    },
    "c-position": {
      kind: "checkpoint",
      q: String.raw`How are the circles $x^2+y^2=4$ and $(x-3)^2+y^2=1$ placed?`,
      choices: ["Outside each other", "Externally tangent", "Intersecting", "Internally tangent"],
      answer: "B",
      solution: String.raw`$d=3=2+1=r_1+r_2$ ({{ref:fig:c-position}}).

{{fig:c-position}}`
    },
    "ex-amc17b": {
      kind: "example", slug: "2017-amc-12b-9",
      title: "The common chord by subtraction",
      solution: String.raw`__Two equations.__ The circles are $(x+10)^2+(y+4)^2-169=0$ and $(x-3)^2+(y-9)^2-65=0$.

__Subtract.__ The squares cancel: $20x+8y+116-169-(-6x-18y+90-65)=0$, that is, $26x+26y-78=0$, or $x+y=3$. So $c=3$, choice (A).

__Why it works.__ Both common points satisfy both equations, hence their difference; and the difference is a line. (The circles do meet: the centers are $13\sqrt2\approx18.4$ apart, between $13-\sqrt{65}$ and $13+\sqrt{65}$.) The chord is perpendicular to the line of centers, whose slope is $1$ ({{ref:fig:amc17b}}).

{{fig:amc17b}}`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-12b-10",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The circles are $(x-4)^2+y^2=16$ and $x^2+(y-10)^2=100$, that is, $x^2+y^2-8x=0$ and $x^2+y^2-20y=0$ ({{ref:fig:p-amc23}}). Subtracting, $-8x+20y=0$: the common chord is $y=\tfrac25x$, of slope $\tfrac25$, choice (E).

{{fig:p-amc23}}`
    },
    "p-concentric": {
      kind: "practice",
      answer: "159",
      problem: String.raw`For how many integers $k$ do the circles $x^2+y^2=16$ and $x^2+y^2-12x-16y+k=0$ meet in exactly two points?`,
      solution: String.raw`Completing the squares, the second equation is $(x-6)^2+(y-8)^2=100-k$. So for every $k<100$ it is a circle with center $(6,8)$ and radius $r=\sqrt{100-k}$: only the size changes with $k$. The first circle has center $(0,0)$ and radius $4$, and the centers are $d=10$ apart.

The circles meet in two points exactly when $|r-4|<10<r+4$, that is, when $6<r<14$ ({{ref:fig:p-concentric}}). At $r=6$ they touch from outside, and at $r=14$ the first lies inside the second and touches it.

{{fig:p-concentric}}

Squaring, $36<100-k<196$, so $-96<k<64$. The integers from $-95$ to $63$ number $159$.`
    },
    "p-tangent-param": {
      kind: "practice",
      problem: String.raw`For which $a>0$ are the circles $x^2+y^2=9$ and $(x-a)^2+(y-4)^2=4$ tangent?`,
      answer: "3",
      solution: String.raw`The centers are $\sqrt{a^2+16}$ apart ({{ref:fig:p-tangent-param}}). External tangency needs $\sqrt{a^2+16}=5$, so $a=3$. Internal tangency would need $\sqrt{a^2+16}=1$, which is impossible. So $a=3$.

{{fig:p-tangent-param}}`
    },
    "ex-apollonius": {
      kind: "example",
      title: "A ratio of distances gives a circle",
      problem: String.raw`Find the locus of points $P$ with $PA=2PB$, where $A=(0,0)$ and $B=(3,0)$.`,
      solution: String.raw`__The equation.__ $PA^2=4PB^2$: $x^2+y^2=4\left((x-3)^2+y^2\right)$, which simplifies to $3x^2+3y^2-24x+36=0$, or $x^2+y^2-8x+12=0$ ({{ref:fig:ex-apollonius}}).

__The curve.__ Completing the square, $(x-4)^2+y^2=4$: the circle with center $(4,0)$ and radius $2$.

__A check.__ The circle meets the axis at $(2,0)$ and $(6,0)$; for both, the distance to $A$ is twice the distance to $B$ ($2=2\cdot1$ and $6=2\cdot3$). Such a circle is called an Apollonius circle.

{{fig:ex-apollonius}}`
    },
    "c-locus": {
      kind: "checkpoint",
      q: String.raw`With $A=(-2,0)$ and $B=(2,0)$, the points $P$ with $PA^2+PB^2=26$ form a circle. Find its radius.`,
      answer: "3",
      solution: String.raw`$(x+2)^2+y^2+(x-2)^2+y^2=2x^2+2y^2+8=26$, so $x^2+y^2=9$ ({{ref:fig:c-locus}}).

{{fig:c-locus}}`
    },
    "c-mid": {
      kind: "checkpoint",
      q: String.raw`The line $y=x-2$ passes through $P=(2,0)$ and cuts a chord from the circle $x^2+y^2=16$. Find the $x$-coordinate of the chord's midpoint.`,
      answer: "1",
      solution: String.raw`Substituting, $x^2+(x-2)^2=16$, that is, $x^2-2x-6=0$, so $x=1\pm\sqrt7$ ({{ref:fig:c-mid}}). The midpoint has $x=1$, and on the line $y=-1$.

{{fig:c-mid}}`
    },
    "p-ahsme75": {
      kind: "practice", slug: "1975-ahsme-11",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-midpoints}}, the midpoints form the whole circle with diameter $CP$, where $C$ is the center of $K$: choice (E) ({{ref:fig:p-ahsme75}}). (The chord perpendicular to $CP$ has midpoint $P$, and the diameter through $P$ has midpoint $C$, so no point is missing.)

{{fig:p-ahsme75}}`
    },
    "p-pumac11": {
      kind: "practice", slug: "2011-pumac-division-b-geometry-4",
      answer: "60",
      solution: String.raw`__The locus.__ Put $A=\left(-\frac52,0\right)$ and $B=\left(\frac52,0\right)$. Then for $P=(x,y)$,
$$PA^2-PB^2=\left(x+\tfrac52\right)^2-\left(x-\tfrac52\right)^2=10x.$$
The squares of $y$ cancel, so $\mathcal L(c)$ is the line $x=\frac c{10}$, perpendicular to $AB$ ({{ref:fig:p-pumac11}}).

{{fig:p-pumac11}}

__The circle.__ The center $O$ is on the perpendicular bisector of $AB$, which is $x=0$. So the line $x=\frac c{10}$ is at distance $\frac{|c|}{10}$ from $O$. It meets the circle in just one point when it is tangent, that is, when $\frac{|c|}{10}=6$. The largest such $c$ is $60$.`
    },
    "p-midlocus": {
      kind: "practice",
      problem: String.raw`$Q$ moves on the circle $x^2+y^2=16$, and $A=(6,0)$. Find the area enclosed by the path of the midpoint of $AQ$.`,
      answer: "4pi",
      solution: String.raw`Write $Q=(u,v)$ with $u^2+v^2=16$ and the midpoint $M=(x,y)=\left(\tfrac{u+6}2,\tfrac v2\right)$ ({{ref:fig:p-midlocus}}). Then $u=2x-6$ and $v=2y$, and eliminating them: $(2x-6)^2+(2y)^2=16$, that is, $(x-3)^2+y^2=4$. The path is a circle of radius $2$, enclosing area $4\pi$.

{{fig:p-midlocus}}`
    },
    "ex-ahsme96": {
      kind: "example", slug: "1996-ahsme-25",
      title: "A linear expression on a circle",
      solution: String.raw`__The circle.__ $x^2-14x+y^2-6y=6$ becomes $(x-7)^2+(y-3)^2=64$: center $(7,3)$, radius $8$.

__The level lines.__ $3x+4y=c$ is a family of parallel lines. A value $c$ occurs exactly when its line meets the circle, that is, when the distance from the center is at most $8$: $\dfrac{|21+12-c|}{5}\le8$, so $|c-33|\le40$.

The largest value is $33+40=73$, choice (B), reached where the line $3x+4y=73$ touches the circle ({{ref:fig:ahsme96}}).

{{fig:ahsme96}}`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-algebra-6",
      answer: "11/2", prompt: "Enter the maximum.",
      solution: String.raw`The circle is $(x-4)^2+(y-3)^2=5$ ({{ref:fig:p-bmt19}}). On it $x\ge4-\sqrt5>0$ and $y\ge3-\sqrt5>0$, so $\tfrac xy$ is the reciprocal of the positive slope $m=\tfrac yx$ of the line from the origin. A line $y=mx$ meets the circle when $\dfrac{|4m-3|}{\sqrt{m^2+1}}\le\sqrt5$, that is, $11m^2-24m+4\le0$, so $\tfrac2{11}\le m\le2$. The maximum of $\tfrac xy=\tfrac1m$ is $\tfrac{11}2$, on the less steep tangent.

{{fig:p-bmt19}}`
    },
    "p-lehigh20": {
      kind: "practice", slug: "2020-lehigh-math-contest-10",
      answer: "1", prompt: "Enter the minimum.",
      solution: String.raw`$x^2+y^2$ is the squared distance from the origin to a point of the circle with center $(5,12)$ and radius $14$ ({{ref:fig:p-lehigh20}}). The origin is $13$ from the center, inside the circle, so the nearest point of the circle is $14-13=1$ away, along the ray from the center through the origin. The minimum is $1$.

{{fig:p-lehigh20}}`
    },
    "p-line-dist": {
      kind: "practice",
      problem: String.raw`$P$ is on the circle $x^2+y^2=4$ and $Q$ on the line $3x+4y=25$. Find the smallest possible $PQ$.`,
      answer: "3",
      solution: String.raw`The line is $\tfrac{25}5=5$ from the center, so it misses the circle of radius $2$ ({{ref:fig:p-line-dist}}). The closest points lie on the perpendicular from the center to the line, and $PQ\ge5-2=3$, with equality there.

{{fig:p-line-dist}}`
    },
    "c-ext": {
      kind: "checkpoint",
      q: String.raw`Two circles with radii $8$ and $3$ have centers $13$ apart. Find the length of an external common tangent.`,
      answer: "12",
      solution: String.raw`$\sqrt{13^2-(8-3)^2}=\sqrt{144}=12$ ({{ref:thm-common-tangent}}) ({{ref:fig:c-ext}}).

{{fig:c-ext}}`
    },
    "ex-amc02": {
      kind: "example", slug: "2002-amc-12a-18",
      title: "The shortest common tangent",
      solution: String.raw`__The circles.__ Centers $(10,0)$ and $(-15,0)$, $25$ apart, with radii $6$ and $9$; since $25>15$ they are outside each other and have both kinds of common tangent.

__Which tangent.__ The external tangents have length $\sqrt{625-9}=\sqrt{616}\approx24.8$ and the internal ones $\sqrt{625-225}=20$ ({{ref:thm-common-tangent}}). The shortest is $20$, choice (C) ({{ref:fig:amc02}}).

{{fig:amc02}}

__Why internal is shorter.__ The two formulas differ only in $r_1\mp r_2$; the sum is larger, so the internal length is always the smaller.`
    },
    "ex-three": {
      kind: "example",
      title: "A circle in the gap",
      problem: String.raw`Circles of radii $4$ and $1$ are externally tangent and both tangent to a line. A third circle is tangent to both circles and to the line, in the gap between them. Find its radius.`,
      solution: String.raw`__The fact.__ Two tangent circles on a line touch it at points $2\sqrt{r_1r_2}$ apart.

{{fig:three-circles}}

__The equation.__ Let the third radius be $r$ ({{ref:fig:three-circles}}). Along the line, the touching points of the big and small circles are $2\sqrt{4\cdot1}=4$ apart, and the third circle's point is between them, $2\sqrt{4r}$ from one and $2\sqrt r$ from the other. So $4\sqrt r+2\sqrt r=4$, $\sqrt r=\tfrac23$, and $r=\tfrac49$.

__The pattern.__ Dividing $2\sqrt{r_1r}+2\sqrt{r_2r}=2\sqrt{r_1r_2}$ by $2\sqrt{r_1r_2r}$ gives $\tfrac1{\sqrt r}=\tfrac1{\sqrt{r_1}}+\tfrac1{\sqrt{r_2}}$: here $\tfrac32=\tfrac12+1$.`
    },
    "p-ahsme71": {
      kind: "practice", slug: "1971-ahsme-9",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The straight part of an uncrossed belt is an external common tangent ({{ref:fig:p-ahsme71}}). By the {{ref:thm-common-tangent}}, $24^2=d^2-(14-4)^2$, so $d^2=676$ and $d=26$, choice (D).

{{fig:p-ahsme71}}`
    },
    "p-pumac20": {
      kind: "practice", slug: "2020-pumac-division-a-geometry-1",
      answer: "64", prompt: "Enter the length.",
      solution: String.raw`Let $PQ=r$ ({{ref:fig:p-pumac20}}). $ODEP$ is a right trapezoid with parallel sides $OD=1$ and $PE=r$, both perpendicular to $DE$, and $DE=2\sqrt{1\cdot r}$ (tangent circles, external tangent). Its area is $\tfrac{1+r}2\cdot2\sqrt r=(1+r)\sqrt r=520$. Trying $\sqrt r=8$: $65\cdot8=520$, and the left side increases with $r$, so $r=64$.

{{fig:p-pumac20}}`
    },
    "p-ahsme76": {
      kind: "practice", slug: "1976-ahsme-26",
      hints: [
        String.raw`Which tangent lengths from $P$ and from $Q$ are equal? How do the pieces of the two external tangents compare with $PQ$?`
      ],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the external tangents touch circle $O$ at $A$, $A'$ and circle $O'$ at $B$, $B'$, with $P$ on $AB$ and $Q$ on $A'B'$, and let the internal tangent touch the circles at $X$ and $Y$. Equal tangents from $P$ give $PA=PX$ and $PB=PY$; from $Q$, $QA'=QX$ and $QB'=QY$. Then
$$\begin{aligned}AB+A'B'&=(PA+PB)+(QA'+QB')\\&=PX+PY+QX+QY=2PQ,\end{aligned}$$
because $X$ and $Y$ lie on segment $PQ$ with $PX+QX=PQ=PY+QY$. The two external tangents are equal (by symmetry in the line of centers), so $PQ=AB$: always the length of an external tangent, choice (C).`
    },
    "r-umd15": {
      kind: "practice", slug: "2015-umd-hsmc-part-i-15",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The perpendicular bisector of $(1,0)$, $(0,1)$ is $y=x$, so the center is $(h,h)$ ({{ref:fig:r-umd15}}). Equal distances to $(1,0)$ and $(-1,-1)$: $(h-1)^2+h^2=2(h+1)^2$, so $h=-\tfrac16$, and $r^2=\tfrac{49}{36}+\tfrac1{36}=\tfrac{25}{18}$. The area is $\tfrac{25\pi}{18}$, choice (A).

{{fig:r-umd15}}`
    },
    "r-amc09": {
      kind: "practice", slug: "2009-amc-12b-9",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$AB=3\sqrt2$ lies on $x+y=3$, and $C$ is on the parallel line $x+y=7$, so the height is the distance between the lines, $\tfrac{4}{\sqrt2}=2\sqrt2$ ({{ref:cor-parallel}}), wherever $C$ is ({{ref:fig:r-amc09}}). The area is $\tfrac12\cdot3\sqrt2\cdot2\sqrt2=6$, choice (A).

{{fig:r-amc09}}`
    },
    "r-ahsme94": {
      kind: "practice", slug: "1994-ahsme-4",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The center is $(10,0)$ and the radius $15$ ({{ref:fig:r-ahsme94}}). The point $(x,15)$ is $15$ above the axis, so it is the top of the circle: $x=10$, choice (A). (From the equation: $(x-10)^2+225=225$.)

{{fig:r-ahsme94}}`
    },
    "r-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-19",
      answer: "sqrt(2)", prompt: "Enter $A$.",
      solution: String.raw`$x^2=y^2$ is the pair of lines $y=\pm x$ ({{ref:fig:r-lehigh07}}). The circle with center $(A,0)$ and radius $1$ meets them when its center is within $1$ of them: $\tfrac{|A|}{\sqrt2}\le1$. The largest $A$ is $\sqrt2$.

{{fig:r-lehigh07}}`
    },
    "r-ahsme57": {
      kind: "practice", slug: "1957-ahsme-34",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The line $x+y=1$ is $\tfrac1{\sqrt2}<5$ from the origin, so it crosses the circle $x^2+y^2=25$ in a chord ({{ref:fig:r-ahsme57}}). The strict inequality keeps the inside of the chord and drops its endpoints: choice (C).

{{fig:r-ahsme57}}`
    },
    "r-ahsme90": {
      kind: "practice", slug: "1990-ahsme-6",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A line $2$ from $A$ and $3$ from $B$ is a line tangent to the circles of radii $2$ about $A$ and $3$ about $B$: a common tangent ({{ref:fig:r-ahsme90}}). Since $AB=5=2+3$, the circles are externally tangent, and they have three common tangents, choice (D).

{{fig:r-ahsme90}}`
    },
    "r-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-12",
      answer: "4", prompt: "Enter the number of lines.",
      solution: String.raw`As in {{ref:r-ahsme90}}, the lines are the common tangents of the circles of radii $2$ about $(0,0)$ and $3$ about $(6,0)$ ({{ref:fig:r-lehigh10}}). Since $6>2+3$, the circles are outside each other, and there are four.

{{fig:r-lehigh10}}`
    },
    "r-lehigh17": {
      kind: "practice", slug: "2017-lehigh-math-contest-22",
      answer: "12", prompt: "Enter the length.",
      solution: String.raw`By the {{ref:thm-common-tangent}}, $\sqrt{15^2-(4+5)^2}=\sqrt{144}=12$ ({{ref:fig:r-lehigh17}}).

{{fig:r-lehigh17}}`
    },
    "r-lehigh01b": {
      kind: "practice", slug: "2001-lehigh-math-contest-31",
      answer: "5/4", prompt: "Enter the slope.",
      solution: String.raw`Subtracting the equations: $-10x+8y=-14$, the line through $A$ and $B$, with slope $\tfrac{10}8=\tfrac54$ ({{ref:fig:r-lehigh01b}}).

{{fig:r-lehigh01b}}`
    },
    "r-common-chord": {
      kind: "practice",
      problem: String.raw`The circle $x^2+y^2=25$ and a circle with center $(6,0)$ have a common chord of length $8$ lying between their centers. Find the radius of the second circle.`,
      answer: "5",
      solution: String.raw`The common chord is perpendicular to the line of centers, and half of it is $4$, so it lies on $x=\pm3$ (from $x^2+16=25$) ({{ref:fig:r-common-chord}}). Between the centers means $x=3$, with endpoints $(3,\pm4)$, and the radius is the distance from $(6,0)$ to $(3,4)$: $5$.

{{fig:r-common-chord}}`
    },
    "r-amc05": {
      kind: "practice", slug: "2005-amc-12b-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The radius is the distance from $(0,k)$ to $y=6$, which is $k-6$, and also its distance to $x-y=0$, which is $\tfrac{k}{\sqrt2}$ ({{ref:fig:r-amc05}}). So $\tfrac k{\sqrt2}=k-6$, $k=\tfrac{6\sqrt2}{\sqrt2-1}=12+6\sqrt2$, and $r=6+6\sqrt2$, choice (E).

{{fig:r-amc05}}`
    },
    "r-radical": {
      kind: "practice", proof: true,
      problem: String.raw`Two circles have different centers. Prove that the points with equal power with respect to both circles form a line perpendicular to the line of centers.`,
      solution: String.raw`Write the circles as $x^2+y^2+D_ix+E_iy+F_i=0$ ({{ref:fig:r-radical}}). By the {{ref:thm-point-circle}}, the power of $(x,y)$ with respect to circle $i$ is the left side. Equal powers means $(D_1-D_2)x+(E_1-E_2)y+(F_1-F_2)=0$. The centers are $\left(-\tfrac{D_i}2,-\tfrac{E_i}2\right)$ and are different, so $(D_1-D_2,E_1-E_2)\ne(0,0)$, and the equation is a line. Its normal vector $(D_1-D_2,E_1-E_2)$ is $-2$ times the vector from the first center to the second, so the line is perpendicular to the line of centers.

{{fig:r-radical}}`
    },
    "ch-hmmt21": {
      kind: "practice", slug: "2021-hmmt-february-geometry-1",
      hints: [
        String.raw`Where is the center? When does a circle contain the whole open unit disk, in terms of the distance between the centers?`
      ],
      answer: "61", prompt: "Enter the radius.",
      solution: String.raw`The center is on the perpendicular bisector of the two points, the $x$-axis: $(h,0)$, with $R=\sqrt{h^2+121}$ ({{ref:fig:ch-hmmt21}}). The open unit disk is inside exactly when the circle of radius $1$ about the origin fits inside, $|h|+1\le R$ (Section G2.6.7). Squaring, $h^2+2|h|+1\le h^2+121$, so $|h|\le60$. The largest radius is $\sqrt{3{,}600+121}=61$.

{{fig:ch-hmmt21}}`
    },
    "ch-ahsme84": {
      kind: "practice", slug: "1984-ahsme-29",
      hints: [
        String.raw`$\tfrac yx$ is the slope of the line from the origin to $(x,y)$. Which lines through the origin meet the circle?`
      ],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\tfrac yx$ is the slope $m$ of the line from the origin to $(x,y)$ (no point of the circle has $x=0$, since the center is $3$ from the axis and the radius $\sqrt6<3$) ({{ref:fig:ch-ahsme84}}). The line $y=mx$ meets the circle when $\tfrac{|3m-3|}{\sqrt{m^2+1}}\le\sqrt6$, that is, $m^2-6m+1\le0$. The largest slope is $3+2\sqrt2$, choice (A).

{{fig:ch-ahsme84}}`
    },
    "ch-smt23": {
      kind: "practice", slug: "2023-smt-general-22",
      hints: [
        String.raw`Can the expression be written through the slope $\tfrac ba$ alone? How does it change as that slope grows?`
      ],
      answer: "121/34", prompt: "Enter the maximum.",
      solution: String.raw`On the circle $a\ge1>0$ ({{ref:fig:ch-smt23}}). With $t=\left(\tfrac ba\right)^2$, the expression is $\dfrac{1+7t}{2+t}=7-\dfrac{13}{2+t}$, which increases with $t$. So we need the largest slope $\tfrac ba$ from the origin: the tangent from the origin to the circle with center $(5,0)$ and radius $4$, where $\tfrac{|5m|}{\sqrt{1+m^2}}=4$ gives $m^2=\tfrac{16}9$. The maximum is $\dfrac{1+\frac{112}9}{2+\frac{16}9}=\dfrac{121}{34}$.

{{fig:ch-smt23}}`
    },
    "ch-amc25": {
      kind: "practice", slug: "2025-amc-10a-20",
      hints: [
        String.raw`Where is the line of sight relative to the silo's circle, and how far is it from the center?`
      ],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Coordinates.__ Center $(0,0)$, radius $10$; MacDonald at $(-20,-15)$, McGregor at $(20,-g)$ ({{ref:fig:ch-amc25}}).

__Tangency.__ A line of slope $s$ through $(-20,-15)$ is $sx-y+20s-15=0$, and tangency is $\dfrac{|20s-15|}{\sqrt{s^2+1}}=10$: $(20s-15)^2=100(s^2+1)$, which simplifies to $12s^2-24s+5=0$, so $s=1\pm\tfrac{\sqrt{21}}6$.

__The value.__ At $x=20$ the line has $y=-15+40s$, so $g=15-40s$. Positive $g$ needs $s<\tfrac38$, so $s=1-\tfrac{\sqrt{21}}6$ and $g=\dfrac{20\sqrt{21}-75}{3}$. Then $a+b+c+d=20+21+75+3=119$, choice (A). (The point of contact, the foot of the perpendicular from the center, is near $(2.3,-9.7)$, between the two people, so the line of sight itself touches the silo.)

{{fig:ch-amc25}}`
    },
    "ch-lehigh24": {
      kind: "practice", slug: "2024-lehigh-math-contest-21",
      hints: [
        String.raw`The expression is the squared distance between two points. As $\alpha$ and $\beta$ vary, on what curve does each point move?`
      ],
      answer: "81", prompt: "Enter the minimum.",
      solution: String.raw`The expression is $PQ^2$ for $P=(3\cos\alpha,3\sin\alpha)$ and $Q=(8-5\sin\beta,\,15-5\cos\beta)$ ({{ref:fig:ch-lehigh24}}). As $\alpha$ and $\beta$ vary, $P$ runs over the circle of radius $3$ about the origin and $Q$ over the circle of radius $5$ about $(8,15)$. The centers are $17$ apart, more than $3+5$, so the circles are outside each other, and the closest points lie on the line of centers: $PQ\ge17-3-5=9$. The minimum is $81$.

{{fig:ch-lehigh24}}`
    },
    "ch-lehigh05": {
      kind: "practice", slug: "2005-lehigh-math-contest-14",
      hints: [
        String.raw`Look along the line of centers. Which point of each circle is farthest from the other circle, and how far apart are those two points?`
      ],
      answer: "(3+sqrt(5))/2", prompt: "Enter the radius.",
      solution: String.raw`The centers $(0,0)$ and $(1,2)$ are $\sqrt5$ apart, and $\sqrt5>2-1$, so neither circle contains the other ({{ref:fig:ch-lehigh05}}). A circle containing both must contain the far points of each on the line of centers, which are $1+\sqrt5+2$ apart; so its diameter is at least $3+\sqrt5$. The circle with that segment as diameter contains both (each small circle is internally tangent to it), so the smallest radius is $\tfrac{3+\sqrt5}2$.

{{fig:ch-lehigh05}}`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme94", "r-amc09", "r-umd15", "r-ahsme57", "r-lehigh07", "r-amc05", "r-lehigh01b", "r-common-chord", "r-radical", "r-ahsme90", "r-lehigh10", "r-lehigh17"] },
  challenge: { title: "Challenge Problems", items: ["ch-lehigh05", "ch-hmmt21", "ch-amc25", "ch-smt23", "ch-lehigh24", "ch-ahsme84"] }
};
