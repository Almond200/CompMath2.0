// Geometry III · curriculum/packets/G3.3.md and tools/curriculum/verify/g3_03.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.3"] = {
  title: "Advanced Circle Configurations and Radical Axes",
  opening: {
    body: String.raw`Two circles of radii $3$ and $4$ touch each other at $C$, and both touch a circle of radius $9$ from the inside, at $A$ and $B$. The tangents to the large circle at $A$ and $B$ meet at $X$, and the line $XC$ cuts the large circle in a chord $PQ$. How long is $PQ$?

{{fig:open}}

Nothing in {{ref:fig:open}} looks like a right triangle or a pair of similar triangles. The trouble is the line $XC$. We know two of its points, but we cannot compute $X$ without a great deal of algebra, so we do not know which way the line points. Before reading on, make a guess.

{{item:c-open}}

Once we notice that $X$ has the same power with respect to all three circles, the direction of $XC$ is settled, and the rest is the Pythagorean theorem. We return to this problem in Section G3.3.9.

This chapter is about equalities of power, and about choosing which of them to write down. Two circles always share a line of equal power, even when they never meet. Three circles usually share one point of equal power. A common tangent, a hidden circle through four points, a chain of circles on a line and a family of circles through two points all turn into short systems of such equalities. The skill is picking the two that matter.

### From Geometry II to Geometry III

Geometry II found the equal-power line of two intersecting circles as their common chord, and used it one problem at a time. Here the line exists for every pair of circles with different centers, and it comes with a sign that tells which circle a point is nearer. Expect to ask two questions often. Which point has equal power with respect to which circles? Does that point really exist, or did the picture assume an intersection that is not there?

### What you need

- Power of a point and its converse (G2.2.5, G2.4.4), and the equal-power line of two intersecting circles (G2.6.7).
- Lines and circles in coordinates (G2.6.1, G2.6.3–4), common tangents and their lengths (G2.6.10).
- Ptolemy's theorem (G2.5.1) and the cosine law (G2.7.5).
- Homothety (G2.12.1), distance from a point to a line (G2.13.3) and counting intersections of lines (G2.1.8).
- Completing the square and reading a quadratic (A2.6.1–2).
- Directed angles (G3.1.1) and circles described by two equations at once (G3.2.4).`
  },
  sections: {
    "G3.3.1": {
      body: String.raw`The power of a point $P$ with respect to a circle with center $O$ and radius $r$ is $p(P)=PO^2-r^2$. It is positive outside the circle, zero on it and negative inside (G2.2.5). For two circles that meet, the points of equal power form the line through the two common points (G2.6.7). Can two circles that never meet still have such a line?

### The difference of two powers

Put the first center at $(0,0)$ and the second at $(d,0)$ with $d>0$, with radii $r_1$ and $r_2$. Subtracting the two powers cancels every square:

$$\begin{aligned}
p_1-p_2&=(x^2+y^2-r_1^2)\\
&\quad-\big((x-d)^2+y^2-r_2^2\big)\\
&=2dx-d^2-r_1^2+r_2^2.
\end{aligned}$$

:::theorem axis | The difference of two powers | ; difference of powers
For two circles with distinct centers $d$ apart, set
$$h=\frac{d^2+r_1^2-r_2^2}{2d}.$$
In coordinates with the first center at the origin and the second at $(d,0)$,
$$p_1-p_2=2d\,(x-h).$$
So the points of equal power form the line $x=h$, perpendicular to the line of centers. This line is the __radical axis__ of the two circles, whether or not they meet.
:::

The formula carries more than the line. Its sign says which side of the axis a point is on: $p_1<p_2$ exactly when $x<h$, which is the side of the first center when the axis passes between the centers. Its size gives the distance to the axis, because $|p_1-p_2|=2d\cdot|x-h|$. One subtraction therefore locates a point relative to the axis without finding any intersection.

{{item:c-sign}}

{{item:e-disjoint}}

### Nested, tangent and concentric pairs

The calculation never asked whether the circles meet, so the axis exists for every pair with $d>0$. When the circles cross, it is their common chord extended. When they touch, it is the common tangent at the point of contact, because the contact point has power zero for both and the axis is perpendicular to the line of centers. When they are separate or nested, it misses both circles: a point of the axis on one circle would have power zero for both, so it would lie on both.

The calculation does fail for $d=0$. Then $p_1-p_2=r_2^2-r_1^2$ is the same number everywhere. Concentric circles with different radii have no point of equal power at all, and two identical circles have equal power at every point of the plane. Neither answer is a line.

{{item:c-concentric}}

### Reading a distance from two powers

Two known powers are worth a distance. In the next example the unknown circle is hidden behind its two tangencies, and the axis converts them into one equation.

{{item:e-aime}}

### Practice

{{item:p-outside}}

{{item:p-pumac4}}

{{item:p-trap}}

{{item:p-mmaths}}`
    },
    "G3.3.2": {
      body: String.raw`Three circles give three radical axes, one for each pair. If a point has $p_1=p_2$ and $p_2=p_3$, then $p_1=p_3$ as well, so any point on two of the axes is on the third. The question is whether two of the axes meet at all.

:::theorem center | Radical center | ; radical center
Let three circles have noncollinear centers. Then their three radical axes pass through one point, the __radical center__, and it is the only point with equal power with respect to all three circles.
:::

__Proof.__ The axis of the first two circles is perpendicular to $O_1O_2$, and the axis of the first and third is perpendicular to $O_1O_3$. These two directions differ because the centers are not collinear, so the two lines meet in exactly one point $P$. At $P$ we have $p_1=p_2$ and $p_1=p_3$, hence $p_2=p_3$, and $P$ lies on the third axis. Any point with three equal powers lies on the first two axes, so it is $P$. $\square$

{{fig:center}}

{{item:e-center}}

### When the centers are collinear

If three distinct centers lie on one line, every axis is perpendicular to that line, so the three axes are parallel. They cannot meet in a single point. Either they are three distinct parallel lines, or two of them share a point and then, by the argument above, all three coincide.

{{item:c-collinear}}

Repeated centers are worse. If two of the circles are concentric with different radii, their pair has no axis, so no point has three equal powers. If two of the circles are identical, their pair imposes no condition, and the answer is simply the axis of the remaining pair. Over all cases, the set of points with equal power with respect to three circles is empty, a single point, a line or the whole plane.

{{item:c-empty}}

### Recovering a missing axis

Write each circle in __normalized__ form, $x^2+y^2+Dx+Ey+F=0$, so that its left side is exactly the power. Then the axis of two circles is the linear equation obtained by subtracting their left sides, and

$$p_1-p_3=(p_1-p_2)+(p_2-p_3).$$

So the equation of the third axis is the sum of the other two equations, provided both are written as differences of normalized powers. A line equation multiplied by some constant no longer adds correctly. Geometrically, the third axis also passes through the radical center perpendicular to $O_2O_3$, but this construction fails when the centers are collinear, because then there is no radical center. The sum of equations still works.

{{item:c-third}}

{{item:e-hmmt24}}

### Practice

{{item:p-chords}}

{{item:p-pumac5}}

{{item:p-hmmt16}}`
    },
    "G3.3.3": {
      body: String.raw`A tangent segment from a point $P$ to a circle has squared length equal to the power of $P$. So a tangency is already an equal-power statement, and a common tangent of two circles gives two of them at once. We use the tangent lengths from Section G2.6.10 without deriving them again: for centers $d$ apart, an external common tangent has length $\sqrt{d^2-(r_1-r_2)^2}$, and an internal one has length $\sqrt{d^2-(r_1+r_2)^2}$.

:::theorem midtan | Midpoints of common tangents | ; midpoint of a common tangent
Let a common tangent touch two circles at distinct points $M$ and $N$. Then the midpoint $K$ of $MN$ lies on the radical axis of the two circles.
:::

__Proof.__ The power of $K$ with respect to the first circle is $KM^2$, and with respect to the second it is $KN^2$. These are equal because $K$ is the midpoint. $\square$

When the circles meet at $P$ and $Q$, this says that the common chord bisects every common tangent, as in {{ref:fig:midtan}}, and that $KM^2=KP\cdot KQ$.

{{fig:midtan}}

### Coincident contacts

If two circles touch each other at $D$, their common tangent at $D$ touches both at the same point, and there is no segment to bisect. This case must be treated on its own. The radical axis is the tangent line at $D$ itself, so for any other common tangent touching at $U$ and $V$, the line at $D$ meets $UV$ at its midpoint $M$. Since $M$ also lies on a tangent through $D$, we get $MU=MD=MV$, as in {{ref:fig:contact}}.

{{fig:contact}}

{{item:c-mid}}

### Choose the line before the radii

In problems with several tangent lines, it pays to find the line of centers or the radical axis before computing any radius. Symmetry in the line of centers often supplies the missing equation.

{{item:e-hmmtgen}}

### Practice

{{item:p-hmmt08}}

{{item:p-cmimc22}}

{{item:p-cmimc18}}`
    },
    "G3.3.4": {
      body: String.raw`The converse of power of a point (G2.4.4) builds a circle from equal products. To use it outside the simplest pictures, we need signs. Fix an orientation on each line through $P$ and write $[PA]$ for the signed distance from $P$ to $A$. Then the product $[PA][PB]$ is negative exactly when $P$ lies between $A$ and $B$.

:::theorem signed | Concyclic points from signed products | ; signed products
Let lines $AB$ and $CD$ be distinct and meet at $P$, where $P$ is none of $A,B,C,D$. If $[PA][PB]=[PC][PD]$, then $A,B,C,D$ lie on one circle.
:::

__Proof.__ The points $A,B,C$ are not collinear, so they lie on one circle. Line $CD$ meets this circle at $C$ and at a second point $D'$, which is $C$ itself if the line is tangent. The power of $P$ gives $[PC][PD']=[PA][PB]=[PC][PD]$, and $[PC]\ne0$, so $[PD']=[PD]$ and $D'=D$. $\square$

{{fig:signed}}

The signs matter. In {{ref:fig:signed}} the point $P$ is either outside both chords or inside both. Equal unsigned products with $P$ inside one segment and outside the other never come from a circle.

{{item:c-order}}

### Order before diagonals

Ptolemy's theorem (G2.5.1) gives $AC\cdot BD=AB\cdot CD+BC\cdot DA$ for four points in this order around a circle. In another order it is a different equation, so the order must be established first. Often the cleanest route recovers one product from the circle rather than solving for each segment.

{{item:e-smt}}

The next example has a tempting order that turns out to be impossible.

{{item:e-arml}}

### Practice

{{item:p-ptolemy}}

{{item:p-smt14}}

{{item:p-cmimc20}}`
    },
    "G3.3.5": {
      body: String.raw`Circles that touch a line and each other form chains, and a chain is controlled by one distance.

:::theorem chain | Two touching circles on a line | ; contact distance
Two circles of radii $a$ and $b$ lie on the same side of a line, touch it, and touch each other externally. Then their points of contact with the line are $2\sqrt{ab}$ apart.
:::

__Proof.__ In {{ref:fig:chain}} the centers $K$ and $L$ are $a+b$ apart, since the circles touch externally. Their heights above the line differ by $|a-b|$. The horizontal distance is the third side of a right triangle, so it is $\sqrt{(a+b)^2-(a-b)^2}=2\sqrt{ab}$. $\square$

{{fig:chain}}

{{item:c-touch}}

### Three circles in a row

Put a third circle of radius $c$ in the gap between the two, touching both and the line, as in {{ref:fig:three}}. Its contact point lies between the other two, so the two short distances add to the long one:

$$2\sqrt{ac}+2\sqrt{bc}=2\sqrt{ab}.$$

Dividing by $2\sqrt{abc}$ gives the chain relation

$$\frac{1}{\sqrt c}=\frac{1}{\sqrt a}+\frac{1}{\sqrt b}.$$

{{fig:three}}

Two checks belong to every use of this relation. The contact order must be the one assumed, because a circle beyond one end gives a difference of square roots instead of a sum. And the circles must not overlap, which here is automatic since each pair was required to touch externally.

{{item:e-amc01}}

Without a line, three mutually touching circles still determine a fourth by symmetry and distance equations.

{{item:e-aime97}}

### Optional: Descartes' relation

__Optional.__ Nothing later in this book depends on this subsection.

Write $k=1/r$ for the __curvature__ of a circle, and give a line curvature $0$. Squaring the chain relation gives

$$\frac1c=\frac1a+\frac1b+\frac{2}{\sqrt{ab}},$$

that is, $k_3=k_1+k_2+2\sqrt{k_1k_2}$ for two circles, a line and the circle in the gap. The other sign, $k=(\sqrt{k_1}-\sqrt{k_2})^2$, is not a mistake. It gives the circle on the far side of the smaller one, touching both circles and the line, which is the difference of square roots mentioned above.

For four mutually touching circles, __Descartes' theorem__ states
$$(k_1+k_2+k_3+k_4)^2=2(k_1^2+k_2^2+k_3^2+k_4^2),$$
where a circle that encloses the other three gets negative curvature. A proof by inversion appears in Chapter G3.9. Solving for $k_4$ gives two roots,
$$k_4=k_1+k_2+k_3\pm2\sqrt{k_1k_2+k_2k_3+k_3k_1}.$$
With a line as one of the four, say $k_3=0$, this becomes $k_4=k_1+k_2\pm2\sqrt{k_1k_2}$, which is the chain relation together with its far-side partner.

For radii $5,5,8$ the roots are $k_4=9/8$ and $k_4=-3/40$. The first is the small circle found by distances. The second is a circle of radius $40/3$ that encloses all three, as in {{ref:fig:enclose}}, and we must check that it is really there. Its center $E=(0,20/3)$ is $25/3=40/3-5$ from the two equal centers and $16/3=40/3-8$ from the third, so it encloses all three and touches each of them. A negative root does not always survive such a check, which is why each root must be tested against an actual circle.

{{fig:enclose}}

### Practice

{{item:p-far}}

{{item:p-umd}}

{{item:p-bmt23}}`
    },
    "G3.3.6": {
      body: String.raw`Place $D,E,F$ on the lines $BC,CA,AB$ of a triangle. Three circles appear naturally: the circle $AEF$ through a vertex and the two chosen points beside it, and likewise $BFD$ and $CDE$. In every drawing they seem to pass through one point.

:::theorem miquel | Three linked circles | Miquel's theorem
Let $D,E,F$ lie on lines $BC,CA,AB$, distinct from the vertices. Suppose the circles $AEF$ and $BFD$ meet at $F$ and at a second point $M$, and that $M$ is none of $D,E,F$. Then $M$ lies on the circle $CDE$.
:::

{{fig:miquel}}

__Proof.__ We use directed angles from Section G3.1.1, so the proof does not depend on where the points lie. In {{ref:fig:miquel}}, the lines $EA$ and $EC$ are the same line, and so are $FA,FB$ and $DB,DC$. Equal directed angles on the same chord of a circle give

$$\begin{aligned}
\measuredangle MEC&=\measuredangle MEA\\
&=\measuredangle MFA\\
&=\measuredangle MFB\\
&=\measuredangle MDB\\
&=\measuredangle MDC.
\end{aligned}$$

The second equality uses the circle $AEFM$ and the fourth uses the circle $BFDM$. The chord $MC$ is therefore seen at the same directed angle from $E$ and from $D$, so $M,C,E,D$ are concyclic (G3.1.1). $\square$

The excluded coincidences behave differently. If $M=D$, for example, the circle $AEF$ already passes through $D$, and the claim says only that $D$ is on circle $CDE$. Each such case is checked directly rather than by the angle chain, which would use a line through two equal points.

{{item:c-miquel}}

### Why the radical center is not enough

The three circles have a radical center, and the common chords $FM$, the line through $D$ and the line through $E$ do pass through it. That fact alone says the three powers are equal at that point. Miquel's theorem says more: at $M$ the common power is zero. Concurrent axes cannot tell the difference between a point outside all three circles and a point on all three, so the angle argument is needed.

{{item:e-bmt13}}

### Other orders and missing points

Because the proof used directed angles, it holds when $D,E,F$ lie on the extensions of the sides, as long as the circles are distinct and meet in two points. It also runs backward: if two of the circles and the point $M$ are known, the third side point is where the third circle through $C$ and $M$ meets its side line. A point described by two arcs can be recovered this way without naming the theorem.

### Practice

{{item:p-recover}}

{{item:p-miquel-ext}}

{{item:p-yale25}}`
    },
    "G3.3.7": {
      body: String.raw`Write a circle in normalized form $F(x,y)=x^2+y^2+Dx+Ey+G=0$ and a line as $L(x,y)=ax+by+c=0$ with $a,b$ not both zero. For each real number $t$, the equation $F+tL=0$ is again normalized, so it describes a circle, a single point or nothing.

:::theorem coaxial | Circles sharing an axis | ; coaxial family
Every member of $F+tL=0$ with $t\ne0$ has radical axis $L=0$ with $F=0$. Conversely, if a second normalized equation $F'=0$, different from $F=0$, has radical axis $L=0$ with $F=0$, then $F'=F+tL$ for some $t\ne0$.
:::

__Proof.__ The first part is subtraction: $(F+tL)-F=tL$, which vanishes exactly on the line $L=0$. For the converse, $F'-F$ has no squares, so it is a linear function. It vanishes exactly on the line $L=0$, so it is a nonzero constant multiple $tL$ of $L$. $\square$

The family $F+tL=0$ is called a __coaxial family__.

### Which members are circles

Completing the square in $F+tL=0$ gives the center $\big(-\tfrac{D+ta}{2},-\tfrac{E+tb}{2}\big)$ and

$$r^2=\frac{(D+ta)^2+(E+tb)^2}{4}-(G+tc),$$

a quadratic in $t$. The member is a real circle where this is positive, a single point where it is zero and empty where it is negative. Common real points of the members satisfy both $F=0$ and $L=0$. Restricting $F$ to the line $L=0$ gives a quadratic in one variable, so all the members pass through two points, touch at one point, or share no real point at all.

{{fig:family}}

{{item:e-family}}

{{item:c-radius}}

{{item:c-axis-touch}}

### Prescribing a contact

To find a member with an extra property, write that property as an equation in $t$, solve it, and test each root. The roots must give positive $r^2$, and the contact must be the kind that was asked for.

{{item:e-through}}

### Practice

{{item:p-member}}

{{item:p-two-tangent}}

{{item:p-own-given}}`
    },
    "G3.3.8": {
      body: String.raw`Sometimes the circle itself is unknown and only its contacts are given: tangent to these lines, touching those circles. Let the unknown circle have center $X=(u,v)$ and radius $r>0$.

- Tangency to a line becomes a signed distance. Orient the line, and the distance from $X$ to it is $+r$ or $-r$, depending on the side.
- Tangency to a circle with center $O$ and radius $R$ becomes $XO=r+R$ when the circles touch externally, and $XO=|r-R|$ when one contains the other. The two containments, $r>R$ and $r<R$, are separate cases, and $r=R$ with $XO=0$ is the same circle, which does not count.

Squaring a center-distance equation gives $u^2+v^2$ plus lower terms, and every such equation has the same quadratic part. Subtracting two of them leaves a linear equation, just as subtracting two powers gave the radical axis. After solving, each solution must be checked. The radius must be positive, the center must lie on the assumed side of each line, a contact with a segment must land on the segment, and two cases can produce the same circle.

{{item:c-contacts}}

{{item:e-amc22}}

### Centers of similarity

:::theorem hom | Where common tangents meet | ; centers of similarity
Let two circles have centers $O_1,O_2$ and different radii $r_1,r_2$. The external common tangents meet at the point $E$ of line $O_1O_2$ outside the segment with $EO_1:EO_2=r_1:r_2$. The internal common tangents meet at the point $I$ of the segment with $IO_1:IO_2=r_1:r_2$.
:::

{{fig:hom}}

__Proof.__ On a common tangent through $E$, drop perpendiculars from both centers. They have lengths $r_1$ and $r_2$ and are parallel, so the two right triangles with vertex $E$ are similar and $EO_1:EO_2=r_1:r_2$. The same argument at $I$ gives the internal ratio. $\square$

These are the centers of the two homotheties (G2.12.1) taking one circle to the other. For equal radii the external tangents are parallel and $E$ does not exist, while $I$ is the midpoint of $O_1O_2$.

Locating a center of similarity is often faster than computing distances directly, because one ratio replaces a pair of right triangles. The next chapter, Chapter G3.4, builds a whole theory of such maps.

### Practice

{{item:p-amc06}}

{{item:p-amc17}}

{{item:p-aime95}}`
    },
    "G3.3.9": {
      body: String.raw`Every problem so far told us, more or less, which circles to compare. The opening problem did not. In each problem of this section, decide first which pairs of circles to use and which point has equal power, then compute.

{{item:e-open}}

### Counting radical axes

When many circles are drawn, their radical axes form a family of lines with forced coincidences. Three axes that come from the same three circles always meet at one point or are parallel. Counting intersections means counting these coincidences, and showing that a maximum is reached means building circles with no others.

{{item:e-nine}}

### Practice

{{item:p-inc}}

{{item:p-bmt21}}

{{item:p-hmmt03}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The difference of two powers is linear, $p_1-p_2=2d(x-h)$, so two circles with distinct centers always have a radical axis, and the difference measures signed distance to it. Three circles with noncollinear centers have one radical center, and with collinear centers the axes are parallel or equal. A common tangent is bisected by the radical axis. Equal signed products build a circle, but only after the order of the points is settled. Touching circles on a line satisfy $1/\sqrt c=1/\sqrt a+1/\sqrt b$. Three circles through a vertex and two side points share a point. All circles sharing an axis form the family $F+tL=0$, and unknown circles given by contacts are found by subtracting distance equations.

### Signals to look for

- Two tangent lengths from one point: that point is on a radical axis.
- Three circles and one tangent point: look for the radical center.
- A line through two intersection points: replace it by the condition of equal power.
- Two circles that do not meet: they still have an axis, which may be the line the problem needs.
- Several circles resting on one line: use the distance $2\sqrt{ab}$ between points of contact.
- Points chosen on all three sides of a triangle, with circles through them: look for the common point of three circles.
- A circle through two fixed points, or sharing an axis with a given circle: write it as a member of $F+tL=0$.
- Tangency to lines and circles together: use signed distances and a subtraction.

### Where this goes next

Centers of similarity were the first transformations to appear here. Chapter G3.4 asks for a single map that explains several correspondences at once, including spiral similarities that move one circle's points to another's. Inversion in Chapter G3.9 explains Descartes' relation and turns many tangent circles into lines.

### Reference cards

- [[radical-axis]] The line of equal power of two circles, and the radical center.
- [[power-of-a-point]] Power for secants and tangents, with signs.
- [[power-of-a-point-linearity]] A difference of powers is a linear function.
- [[tangent-circles]] The distance conditions for touching circles.
- [[miquels-theorem]] The common point of three linked circles.
- [[descartes-circle-theorem]] The curvatures of four mutually tangent circles.
- [[homothety-monge]] The centers of similarity of two circles.`
  },
  items: {
    "c-contacts": {
      kind: "checkpoint",
      q: String.raw`A circle of radius $3$ is tangent to a circle with center $O$ and radius $10$. How far can its center be from $O$?`,
      answer: "7, 13", prompt: "Enter all values, separated by commas.",
      solution: String.raw`If the circles touch from outside, the distance is $10+3=13$. If the small circle is inside, it is $10-3=7$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which line do you expect $XC$ to be?`,
      choices: [String.raw`The line through the centers of the two small circles.`, String.raw`The common tangent of the two small circles at $C$.`, String.raw`The line through $X$ and the center of the large circle.`, String.raw`The line through $C$ parallel to $AB$.`],
      solution: String.raw`The tangent to the large circle at $A$ is also tangent to the small circle there, so $XA^2$ is the power of $X$ with respect to both of them ({{ref:fig:c-open}}). In the same way $XB^2$ is its power with respect to the large circle and the other small circle. Since $XA=XB$, the point $X$ has equal power with respect to the two small circles. Those points form the common tangent at $C$, so $XC$ is that tangent, perpendicular to the line of the two small centers.

{{fig:c-open}}`
    },
    "c-sign": {
      kind: "checkpoint",
      answer: "13/4",
      q: String.raw`The circles $x^2+y^2=4$ and $(x-6)^2+y^2=1$ do not meet. At what value of $x$ does their radical axis cross the $x$-axis?`,
      solution: String.raw`Here $d=6$, $r_1=2$ and $r_2=1$, so $h=(36+4-1)/12=39/12=13/4$ ({{ref:fig:c-sign}}). The axis is not at the middle of the gap, which is $x=\tfrac72$. There the power is $\tfrac{49}4-4=\tfrac{33}4$ with respect to the larger circle and $\tfrac{25}4-1=\tfrac{21}4$ with respect to the smaller one, so the axis is closer to the larger circle.

{{fig:c-sign}}`
    },
    "e-disjoint": {
      kind: "example",
      title: String.raw`Locating a point without any intersection`,
      problem: String.raw`For the circles $x^2+y^2=4$ and $(x-6)^2+y^2=1$, take $P=(1,5)$. On which side of the radical axis is $P$, and how far from it? Then find the radical axis of $x^2+y^2=25$ and $(x-1)^2+y^2=4$, where one circle is inside the other.`,
      solution: String.raw`The powers of $P$ are $p_1=1+25-4=22$ and $p_2=25+25-1=49$. By {{ref:axis}}, $p_1-p_2=-27=12\,(x-h)$, so $P$ is $27/12=9/4$ from the axis. The difference is negative, so $P$ is on the side of the first center, the same answer as $1<13/4$ ({{ref:fig:axis}}).

{{fig:axis}}

For the nested pair, $d=1$ and $h=(1+25-4)/2=11$. The axis $x=11$ lies outside both circles, as {{ref:fig:nested}} shows. Its point $(11,0)$ has power $121-25=96$ with respect to the first circle and $100-4=96$ with respect to the second. A tangent from there to either circle has length $\sqrt{96}$, even though the circles share no point.

{{fig:nested}}`
    },
    "c-concentric": {
      kind: "checkpoint",
      answer: "5",
      q: String.raw`For the circles $x^2+y^2=4$ and $x^2+y^2=9$, the difference $p_1-p_2$ has the same value at every point. What is it?`,
      solution: String.raw`$p_1-p_2=(x^2+y^2-4)-(x^2+y^2-9)=5$ ({{ref:fig:c-concentric}}). It is never zero, so no point has equal power.

{{fig:c-concentric}}`
    },
    "e-aime": {
      kind: "example",
      slug: "2021-aime-i-13",
      title: String.raw`A distance read from two powers`,
      solution: String.raw`Let $\omega$ have center $W$ and radius $r$, and let $D$ be the distance between the centers of $\omega_1$ and $\omega_2$. External tangency gives the two powers of $W$:
$$\begin{aligned}
p_1(W)&=(961+r)^2-961^2,\\
p_2(W)&=(625+r)^2-625^2.
\end{aligned}$$
Their difference is $2r(961-625)=672r$, because the $r^2$ terms cancel.

Line $AB$ is the radical axis. It cuts a $120^\circ$ arc from $\omega$, so the chord $PQ$ is at distance $r\cos60^\circ=r/2$ from $W$ ({{ref:fig:aime}}). By {{ref:axis}}, $|p_1-p_2|=2D\cdot\tfrac r2=Dr$. Therefore $Dr=672r$ and $D=672$.

{{fig:aime}}

The radius of $\omega$ never had to be found, and it is not determined: any $r$ works once $D=672$.`
    },
    "e-center": {
      kind: "example",
      title: String.raw`Equal tangents to three circles`,
      problem: String.raw`Circles with centers $(0,0)$, $(6,0)$ and $(0,8)$ have radii $1$, $2$ and $3$. Find the point from which the tangents to all three circles have the same length, and find that length.`,
      solution: String.raw`The point is the radical center. The first two circles give $x=(36+1-4)/12=11/4$, and the first and third give $y=(64+1-9)/16=7/2$, each from the formula for $h$ along the line of centers. The power of $(11/4,7/2)$ with respect to the first circle is
$$\frac{121}{16}+\frac{196}{16}-1=\frac{301}{16}.$$
It is positive, so the point is outside all three circles and the tangents exist. Each has length $\sqrt{301}/4$. These are the circles of {{ref:fig:center}}.`
    },
    "c-collinear": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`Unit circles are centered at $(0,0)$, $(4,0)$ and $(10,0)$. How many points have equal power with respect to all three?`,
      solution: String.raw`Equal radii put each axis halfway between its centers: $x=2$, $x=5$ and $x=7$. These are three different parallel lines ({{ref:fig:collinear}}), so no point is on all of them.

{{fig:collinear}}`
    },
    "c-empty": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`What is the set of points with equal power with respect to $x^2+y^2=1$, $x^2+y^2=4$ and $(x-3)^2+y^2=1$?`,
      choices: [String.raw`No point.`, String.raw`Exactly one point.`, String.raw`A whole line.`],
      solution: String.raw`The first two circles are concentric with different radii, and their powers always differ by $3$ ({{ref:fig:c-empty}}). No point has equal power with respect to those two, so none works for all three.

{{fig:c-empty}}`
    },
    "c-third": {
      kind: "checkpoint",
      answer: "-8",
      q: String.raw`Circles centered at $(-1,1)$, $(5,1)$ and $(-1,4)$ have squared radii $16$, $4$ and $43$. The radical axis of the second and third circles is $y=2x+c$. Find $c$.`,
      solution: String.raw`The normalized powers are $p_1=x^2+y^2+2x-2y-14$, $p_2=x^2+y^2-10x-2y+22$ and $p_3=x^2+y^2+2x-8y-26$ ({{ref:fig:c-third}}). Then $p_1-p_2=12x-36$ and $p_1-p_3=6y+12$, so
$$\begin{aligned}p_2-p_3&=(6y+12)-(12x-36)\\&=6y-12x+48.\end{aligned}$$
Setting it to zero gives $y=2x-8$. It passes through $(3,-2)$, where the other two axes $x=3$ and $y=-2$ meet.

{{fig:c-third}}`
    },
    "e-hmmt24": {
      kind: "example",
      slug: "2024-hmmt-february-geometry-6",
      title: String.raw`A point with equal power for three circles`,
      solution: String.raw`The point $A$ lies on lines $BB'$ and $CC'$, outside both segments. Its power with respect to the circle on diameter $BB'$ is $AB\cdot AB'$, and with respect to the circle on diameter $CC'$ it is $AC\cdot AC'$. Both products are also the power of $A$ with respect to $\omega$, so they are equal ({{ref:fig:hmmt24}}). Hence $A$ is on the radical axis of the two small circles, which is their common tangent at $T$. Its power is $AT^2=144$.

{{fig:hmmt24}}

So $AB'=144/18=8$ and $AC'=144/36=4$. The circle on $BB'$ has radius $5$ and center $13$ from $A$. The circle on $CC'$ has radius $16$ and center $20$ from $A$. They touch externally, so their centers are $21$ apart. The cosine law in the triangle with sides $13,20,21$ gives
$$\cos A=\frac{169+400-441}{2\cdot13\cdot20}=\frac{16}{65},$$
so $\sin A=63/65$.

The perpendicular from $O$ to chord $BB'$ lands at its midpoint, which is the first small center, and likewise for $CC'$. So those two centers see $AO$ at right angles and lie on the circle with diameter $AO$. In that circle the chord of length $21$ subtends the angle $A$, so $21=AO\sin A$ and $AO=21\cdot65/63=65/3$.`
    },
    "c-mid": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Circles of radii $4$ and $9$ touch externally at $D$. An external common tangent touches them at $U$ and $V$, and the common tangent at $D$ meets $UV$ at $M$. Find $MD$.`,
      solution: String.raw`The centers are $13$ apart, so $UV=\sqrt{13^2-5^2}=12$ ({{ref:fig:c-mid}}). The point $M$ is the midpoint of $UV$ and $MD=MU=6$.

{{fig:c-mid}}`
    },
    "e-hmmtgen": {
      kind: "example",
      slug: "2025-hmmt-november-general-8",
      title: String.raw`Symmetry supplies the second equation`,
      solution: String.raw`Line $PQ$ is the radical axis. It meets $\ell_1$ at the midpoint $M$ of $U_1V_1$ and $\ell_2$ at the midpoint $N$ of $U_2V_2$, by {{ref:midtan}}. In {{ref:fig:hmmtgen}} the contacts are labeled $U,V$ on $\ell_1$ and $W,Z$ on $\ell_2$.

{{fig:hmmtgen}}

Reflection in the line of centers swaps the two tangents and swaps $P$ with $Q$, while fixing line $PQ$. So the distance from $Q$ to $\ell_1$ is $12$, and $MP=NQ$. Both tangents make the same angle $\varphi$ with line $PQ$, and the order on that line is $M,P,Q,N$. Distances to $\ell_1$ along $PQ$ give
$$MP\sin\varphi=3,\qquad(MP+10)\sin\varphi=12.$$
Subtracting, $\sin\varphi=9/10$ and $MP=10/3$. Then $MU_1^2=MP\cdot MQ=\tfrac{10}{3}\cdot\tfrac{40}{3}$, so $MU_1=20/3$ and $U_1V_1=40/3$. The same holds for $U_2V_2$.

The chords $U_1U_2$ and $V_1V_2$ are both perpendicular to the line of centers, so the quadrilateral is a trapezoid with $M,N$ the midpoints of its legs. Its midline is $MN=10/3+10+10/3=50/3$. Its height is the projection of a leg onto the line of centers, $\tfrac{40}{3}\sin\varphi=12$. The area is $\tfrac{50}{3}\cdot12=200$.`
    },
    "c-order": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Lines $AB$ and $CD$ meet at $P$. The point $P$ lies between $A$ and $B$ but outside segment $CD$, and $PA\cdot PB=PC\cdot PD$. Are $A,B,C,D$ concyclic?`,
      choices: [String.raw`Always.`, String.raw`Never.`, String.raw`It depends on the lengths.`],
      solution: String.raw`The signed products have opposite signs ({{ref:fig:c-order}}). If the four points were on one circle, $P$ would be inside it, since it lies inside chord $AB$. Then every chord through $P$, including $CD$, would have $P$ between its ends. So they are never concyclic.

{{fig:c-order}}`
    },
    "e-smt": {
      kind: "example",
      slug: "2022-smt-geometry-5",
      title: String.raw`Two right angles reveal the circle`,
      solution: String.raw`Since $20^2+15^2=25^2$ and $7^2+24^2=25^2$, the angles at $B$ and $D$ are right. Both vertices lie on the circle with diameter $AC$, and $M$ is its center ({{ref:fig:smt22}}).

{{fig:smt22}}

The diagonal $BD$ divides $AC$ in the ratio of the two triangles on it:
$$\frac{AN}{NC}=\frac{[ABD]}{[CBD]}=\frac{AB\cdot AD\sin\angle BAD}{CB\cdot CD\sin\angle BCD}.$$
The angles $BAD$ and $BCD$ are opposite angles of a cyclic quadrilateral, so their sines are equal, and the ratio is $480/105=32/7$. Thus $AN=25\cdot\tfrac{32}{39}=\tfrac{800}{39}$ and
$$MN=\frac{800}{39}-\frac{25}{2}=\frac{625}{78}.$$
We never found $BD$ or the position of $N$ by coordinates. The circle turned a length question into a ratio of areas.`
    },
    "e-arml": {
      kind: "example",
      slug: "2011-arml-individual-10",
      title: String.raw`Test the order before using Ptolemy`,
      solution: String.raw`Let $r$ be the radius of $\omega_1$. Then $OA=OC=r$, so $O$ is the midpoint of one of the two arcs $AC$ of $\omega_2$, and the order of the four points on $\omega_2$ decides everything.

Suppose first that $O$ is on the arc not containing $B$, so the order is $A,B,C,O$. Ptolemy gives $AC\cdot17=37r+7r$, so $AC=44r/17$. That exceeds $2r$, but $AC$ is a chord of $\omega_1$. This order is impossible. The order $A,B,O,C$ would need $7r=37r+17\,AC$, also impossible.

So the order is $A,O,B,C$, as in {{ref:fig:arml}}. Ptolemy gives $37r=7r+17\,AC$, so $AC=30r/17$. The angles $AOC$ and $ABC$ stand on the same arc of $\omega_2$ from the same side, so they are equal. The cosine law in triangle $AOC$ gives
$$\Big(\frac{30r}{17}\Big)^2=2r^2(1-\cos B),$$
so $\cos B=-161/289$. In triangle $ABC$,
$$AC^2=37^2+7^2+2\cdot37\cdot7\cdot\frac{161}{289}=\frac{493{,}200}{289}.$$
Comparing with $AC^2=900r^2/289$ gives $r^2=548$, and the area is $548\pi$.

{{fig:arml}}`
    },
    "c-touch": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Circles of radii $1$ and $9$ rest on a line and touch each other. How far apart are their points of contact with the line?`,
      solution: String.raw`By {{ref:chain}} the distance is $2\sqrt{1\cdot9}=6$ ({{ref:fig:c-touch}}).

{{fig:c-touch}}`
    },
    "e-amc01": {
      kind: "example",
      slug: "2001-amc-12-18",
      title: String.raw`The chain relation in one line`,
      solution: String.raw`The third circle sits in the gap between the two touching circles and the line, so the chain relation applies:
$$\frac1{\sqrt c}=\frac1{\sqrt1}+\frac1{\sqrt4}=\frac32.$$
Thus $c=4/9$, choice (D).`
    },
    "e-aime97": {
      kind: "example",
      slug: "1997-aime-4",
      title: String.raw`Three touching circles and a fourth in the middle`,
      solution: String.raw`Put the centers of the two circles of radius $5$ at $(\pm5,0)$. The circle of radius $8$ is $13$ from both, so its center is $(0,12)$. The small circle has radius $r$ and, by symmetry, center $(0,y)$ ({{ref:fig:aime97}}). Tangency gives
$$\sqrt{25+y^2}=5+r,\qquad12-y=8+r.$$
The second equation gives $y=4-r$. Squaring the first, $25+(4-r)^2=(5+r)^2$, so $16-8r=10r$ and $r=8/9$. The center $(0,28/9)$ is between the three circles, as assumed. The answer is $8+9=17$.

{{fig:aime97}}`
    },
    "c-miquel": {
      kind: "checkpoint",
      answer: "130",
      q: String.raw`In triangle $ABC$ with $\angle A=50^\circ$, points $D,E,F$ lie inside sides $BC,CA,AB$, and the common point $M$ of the three circles lies inside the triangle. Find $\angle EMF$ in degrees.`,
      solution: String.raw`$M$ is on circle $AEF$ on the opposite side of $EF$ from $A$, so $AEMF$ is a cyclic quadrilateral and $\angle EMF=180^\circ-50^\circ=130^\circ$ ({{ref:fig:c-miquel}}).

{{fig:c-miquel}}`
    },
    "e-bmt13": {
      kind: "example",
      slug: "2013-bmt-geometry-9",
      title: String.raw`The third circle is free`,
      solution: String.raw`The sides are $AB=20$, $AC=21$ and $BC=29$, and $20^2+21^2=29^2$, so the angle at $A$ is right. By {{ref:miquel}}, $X$ lies on circle $AEF$, so the circle through $E,X,F$ is circle $AEF$ ({{ref:fig:bmt13}}).

{{fig:bmt13}}

That circle passes through $A$, where $EF$ subtends a right angle, so $EF$ is a diameter. Since $AE=AF=10$, $EF=10\sqrt2$ and the circumradius is $5\sqrt2$. We never located $X$.`
    },
    "e-family": {
      kind: "example",
      title: String.raw`A family with no common point`,
      problem: String.raw`Describe the members of $x^2+y^2-2tx+1=0$ as $t$ varies, find their common radical axis, and decide whether some point has the same power with respect to every member.`,
      solution: String.raw`Completing the square gives center $(t,0)$ and $r^2=t^2-1$. For $|t|>1$ the member is a real circle, for $t=\pm1$ it is the single point $(\pm1,0)$, and for $|t|<1$ it is empty.

Subtracting two members with parameters $t\ne t'$ gives $2(t'-t)x=0$, so every pair has radical axis $x=0$. On that line the equation becomes $y^2+1=0$, which has no real solution, so no two members meet. This is the family of {{ref:fig:family}}.

At the origin every member has power $1$. So the tangent from the origin to every circle of the family has length $1$, and the origin is the only point of the axis on the line of centers.`
    },
    "c-radius": {
      kind: "checkpoint",
      answer: "4/3",
      q: String.raw`Which member of $x^2+y^2-2tx+1=0$ passes through $(3,0)$? Give its radius.`,
      solution: String.raw`Substituting gives $10-6t=0$, so $t=5/3$ ({{ref:fig:c-radius}}). Then $r^2=25/9-1=16/9$ and $r=4/3$.

{{fig:c-radius}}`
    },
    "c-axis-touch": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`How many members of $x^2+y^2-2tx+1=0$ are tangent to the $y$-axis?`,
      solution: String.raw`A member with center $(t,0)$ would need radius $|t|$, but its radius is $\sqrt{t^2-1}<|t|$. No member touches its own radical axis, as {{ref:fig:family}} suggests.`
    },
    "e-through": {
      kind: "example",
      title: String.raw`A circle through two points touching a line`,
      problem: String.raw`Find every circle through $(1,\sqrt3)$ and $(1,-\sqrt3)$ that is tangent to the line $y=3$.`,
      solution: String.raw`The two points are where $x^2+y^2=4$ meets $x=1$. By {{ref:coaxial}}, every circle through them is a member of
$$x^2+y^2-4+t(x-1)=0,$$
except the line itself. The center is $(-t/2,0)$ and $r^2=t^2/4+t+4$. The center is on the $x$-axis, $3$ from the line, so we need $r^2=9$, that is $t^2+4t-20=0$. Both roots $t=-2\pm2\sqrt6$ give real circles of radius $3$, with centers $(1\mp\sqrt6,0)$, as in {{ref:fig:through}}.

{{fig:through}}`
    },
    "e-amc22": {
      kind: "example",
      slug: "2022-amc-10b-22",
      title: String.raw`Count every case and check each one`,
      solution: String.raw`Let a circle in $S$ have center $X$ and radius $\rho$, and let $O$ be the origin. The third circle has center $T=(5,0)$ and radius $\sqrt3$, and it lies in the ring between the other two. A circle touching it and both centered circles must therefore stay inside the big circle, so its tangency to $x^2+y^2=64$ is internal: $XO=8-\rho$.

For the small circle there are two cases. If it is outside, $XO=\rho+2$, and with $XO=8-\rho$ we get $\rho=3$, $XO=5$. If it is inside, $XO=\rho-2$, and we get $\rho=5$, $XO=3$.

Each center must also satisfy $XT=\rho+\sqrt3$ or $XT=|\rho-\sqrt3|$. For each of the four combinations, the circle of centers about $O$ meets the circle of radius $XT$ about $T$ in two points, because $|XO-5|<XT<XO+5$ in every case. So there are four circles of radius $3$ and four of radius $5$ ({{ref:fig:amc22}}), with total area $4\cdot9\pi+4\cdot25\pi=136\pi$, choice (E).

{{fig:amc22}}`
    },
    "e-open": {
      kind: "example",
      slug: "2021-cmimc-geometry-division-1-5",
      title: String.raw`The opening problem`,
      solution: String.raw`As in the opening checkpoint, $X$ has power $XA^2$ with respect to the circle of radius $3$ and power $XB^2$ with respect to the circle of radius $4$, and $XA=XB$. So $X$ lies on the radical axis of the two small circles, which is their common tangent at $C$. Line $XC$ is that tangent, perpendicular to the line of centers.

Put $C$ at the origin with the small centers $K=(-3,0)$ and $L=(4,0)$. The large center $O$ is $9-3=6$ from $K$ and $9-4=5$ from $L$ ({{ref:fig:open2}}). Subtracting $(x+3)^2+y^2=36$ and $(x-4)^2+y^2=25$ gives $14x=18$, so $O$ is $9/7$ from the line $XC$. The chord $PQ$ lies on that line, so
$$PQ=2\sqrt{81-\frac{81}{49}}=\frac{72\sqrt3}{7}.$$

{{fig:open2}}

Two choices did all the work: which circles $X$ has equal power with, and that this forces the direction of $XC$. The point $X$ itself was never computed.`
    },
    "e-nine": {
      kind: "example",
      title: String.raw`How many crossings can radical axes have?`,
      problem: String.raw`Nine circles are drawn in the plane, no two concentric. Each pair has a radical axis, so there are $36$ axes. At most how many points lie on two or more of these axes?`,
      solution: String.raw`__An upper bound.__ Sort the $\binom{36}{2}=630$ pairs of axes. Two axes that share a circle, such as the axes of circles $1,2$ and of $1,3$, come from one triple of circles. By {{ref:center}} the three axes of that triple meet at one point or are parallel, so the three pairs of axes from a triple produce at most one point instead of three. There are $\binom93=84$ triples, using up $3\cdot84=252$ pairs of axes. The other $630-252=378$ pairs use four different circles, and each gives at most one point. So there are at most $84+378=462$ points.

__The bound is reached.__ Take centers $(u,u^2)$ with $u=1,2,4,\dots,256$ and squared radii $10^{10}+u$. No three centers on a parabola are collinear, so every triple has a radical center. The chord joining the centers with parameters $u$ and $v$ has slope $u+v$, and these sums of two distinct powers of $2$ are all different, so no two axes are parallel. Finally, the radii were chosen so that no further coincidences happen. Checking this means finding $462$ points with exact fractions and confirming that they are different, a finite computation that comes out as claimed. So the maximum is $462$.`
    },
    "p-outside": {
      kind: "practice", proof: true,
      problem: String.raw`Two circles are separate, each outside the other. Prove that every point of their radical axis is outside both circles, and that the axis separates the two centers, as in {{ref:fig:outside}}.

{{fig:outside}}`,
      solution: String.raw`Let $P$ be on the axis, so $p_1(P)=p_2(P)$. If this common power were zero or negative, $P$ would be on or inside both circles, and the circles would share a point. So the common power is positive and $P$ is outside both.

For the second claim use coordinates with the centers at $0$ and $d$. Separate circles have $d>r_1+r_2$. With $h$ as in {{ref:axis}},
$$\begin{aligned}
h-r_1&=\frac{(d-r_1)^2-r_2^2}{2d}>0,\\
(d-r_2)-h&=\frac{(d-r_2)^2-r_1^2}{2d}>0.
\end{aligned}$$
So the axis crosses the line of centers strictly between the two circles, and the centers are on opposite sides of it. $\square$`
    },
    "p-pumac4": {
      kind: "practice",
      answer: "1288",
      slug: "2019-pumac-division-a-geometry-4",
      solution: String.raw`The points $Z$ with a fixed value of $ZB^2-ZC^2$ form a line perpendicular to $BC$, by {{ref:axis}} with $B$ and $C$ as circles of radius zero. Line $AX$ is such a line ({{ref:fig:pumac4}}), so
$$AB^2-AC^2=XB^2-XC^2=9-25=-16.$$
The median formula gives $AB^2+AC^2=2AF^2+\tfrac12BC^2=494+18=512$. So $AB^2=248$ and $AC^2=264$, and $2c+3b=496+792=1{,}288$.

{{fig:pumac4}}`
    },
    "p-trap": {
      kind: "practice",
      answer: "17/2",
      slug: "2025-hmmt-november-theme-8",
      solution: String.raw`Put $S=(0,0)$ and $R=(22,0)$. From $SM=16$ and $AR=17$ with $MA=11$, the top side is at height $4\sqrt{15}$ with $M$ above $x=4$ and $A$ above $x=15$. Let $MX=u$, so $X$ is above $x=4+u$.

The circle through $M,X,S$ meets line $RS$ again at some point. Its chords on the two parallel lines have the same perpendicular bisector, so the midpoint of $MX$ and the midpoint of the second chord have the same $x$-coordinate. The second point is therefore at $x=8+u$. In the same way, the circle through $A,X,R$ meets $RS$ again at $x=(19+u)-22=u-3$ ({{ref:fig:trap}}).

The common chord bisects $RS$ exactly when the midpoint $N=(11,0)$ has equal power with respect to both circles. Signed products along line $RS$ give
$$(0-11)(8+u-11)=(22-11)(u-3-11),$$
so $3-u=u-14$ and $u=17/2$.

{{fig:trap}}`
    },
    "p-mmaths": {
      kind: "practice",
      answer: "85",
      slug: "2022-mmaths-individual-12",
      hints: [String.raw`Which two circles pass through both $I$ and $P$, and which point of $BC$ has equal power with respect to them?`],
      solution: String.raw`Put $B=(0,0)$ and $C=(21,0)$. Then $A=(6,8)$, the incenter is $I=(21A+17B+10C)/48=(7,\tfrac72)$, and $D=(4,0)$, $E=(10,0)$.

Line $IP$ is the radical axis of circles $BIE$ and $CID$. It meets $BC$ at a point $Z=(z,0)$ with equal power, so signed products give $z(z-10)=(z-21)(z-4)$. This simplifies to $15z=84$, so $z=28/5$ ({{ref:fig:mmaths}}).

The line through $Z$ and $I$ has slope $\tfrac72\big/\tfrac75=\tfrac52$. The altitude from $A$ is $x=6$, which it meets at $X=(6,1)$. Then $DX^2=5$ and $EX^2=17$, so $(DX\cdot EX)^2=85$.

{{fig:mmaths}}`
    },
    "p-chords": {
      kind: "practice",
      answer: "130/9",
      problem: String.raw`Circles with centers $(0,0)$, $(8,0)$ and $(2,6)$ have radii $5$, $\sqrt{41}$ and $5$, and each pair meets in two points. The three common chords pass through one point $P$, as in {{ref:fig:chords}}. Find $OP^2$, where $O$ is the origin.

{{fig:chords}}`,
      solution: String.raw`$P$ is the radical center. The powers are $x^2+y^2-25$, $x^2+y^2-16x+23$ and $x^2+y^2-4x-12y+15$. Equating the first two gives $x=3$, and equating the first and third gives $4x+12y=40$, so $y=7/3$. Then $OP^2=9+49/9=130/9$. The power $130/9-25$ is negative, so $P$ is inside all three circles, where the chords cross.`
    },
    "p-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-geometry-5",
      answer: "462",
      solution: String.raw`The line through the two common points of two circles is their radical axis. If no two of the $36$ lines were parallel and no three met in one point, there would be $\binom{36}2=630$ points.

Take three of the circles. If their centers are not on one line, their three axes pass through one point, the radical center ({{ref:center}}). The three pairs of these axes then give $1$ point instead of $3$. If the centers are on one line, the axes are parallel and the pairs give no point. So each of the $\binom93=84$ triples of circles loses at least $2$ points. No pair of axes belongs to two different triples, because the two axes together name the three circles. So there are at most $630-2\cdot84=462$ points.

Nothing else is forced. Two axes that belong to four different circles, such as the axes of circles $1,2$ and of circles $3,4$, meet at a point that moves when the radius of circle $4$ alone is changed, while the axis of $1,2$ stays. So all accidental coincidences can be avoided by small changes of the circles, and the maximum is $\boxed{462}$.`
    },
    "p-pumac5": {
      kind: "practice",
      answer: "497",
      slug: "2020-pumac-division-a-geometry-5",
      solution: String.raw`Mass points find the side divisions. From $BD=6$ and $DC=16$, the masses at $B$ and $C$ are in the ratio $8:3$, so $D$ has mass $11$. From $AK/KD=11/7$, $A$ has mass $7$. Then $AF/FB=8/7$ and $AE/EC=3/7$, so $AF=8$ and $AE=6$.

The power of $A$ with respect to circle $BFK$ is $AF\cdot AB=120$, and with respect to circle $CEK$ it is $AE\cdot AC=120$. So $A$ lies on their radical axis $KL$, and $AK\cdot AL=120$ ({{ref:fig:pumac5}}).

{{fig:pumac5}}

Stewart's theorem on cevian $AD$ gives $225\cdot16+400\cdot6=22(AD^2+96)$, so $AD^2=1{,}944/11$. Then $AK=\tfrac{11}{18}AD$ gives $AK^2=66$. So $AL=120/\sqrt{66}$ and $KL=(120-66)/\sqrt{66}=54/\sqrt{66}$, giving $KL^2=486/11$ and the answer $497$.`
    },
    "p-hmmt08": {
      kind: "practice",
      answer: "8",
      slug: "2008-hmmt-february-geometry-7",
      hints: [String.raw`Which point has equal power with respect to $C_1$ and $C_2$?`],
      solution: String.raw`The tangent to $C_3$ at $A$ also touches $C_1$, so the power of $T$ with respect to $C_1$ is $TA^2=16$. In the same way its power with respect to $C_2$ is $TB^2=16$. So $T$ lies on the common tangent of $C_1$ and $C_2$ at their contact point $D$, with $TD=4$ ({{ref:fig:hmmt08}}).

{{fig:hmmt08}}

Put $D$ at the origin, the centers of $C_1,C_2$ at $(-2,0)$ and $(3,0)$, and $T=(0,4)$. Let $C_3$ have center $(x,y)$ and radius $R$. Internal tangency and the tangent $TA$ give
$$\begin{aligned}
(x+2)^2+y^2&=(R-2)^2,\\
(x-3)^2+y^2&=(R-3)^2,\\
x^2+(y-4)^2&=R^2+16.
\end{aligned}$$
Subtracting the first two gives $x=R/5$. Subtracting the third from the first gives $4x+8y=-4R$, so $y=-3R/5$. Then the first equation becomes $\tfrac25R^2=R^2-\tfrac{24}{5}R$, so $R=8$.`
    },
    "p-cmimc22": {
      kind: "practice",
      answer: "3sqrt(14)/2",
      slug: "2022-cmimc-geometry-division-1-6",
      hints: [String.raw`$C$ lies on line $AB$. What does that say about $CP$ and $CQ$?`, String.raw`Why does $AB$ bisect angle $PAQ$? The center of $\Gamma_1$ lies on $\Gamma_2$: what does that say about the angles of triangle $APQ$?`],
      solution: String.raw`Line $AB$ is the radical axis, so $CP^2=CA\cdot CB=CQ^2$ and $CP=CQ$ ({{ref:fig:cmimc22}}). The tangent-chord angles give $\angle CPB=\angle PAB$ and $\angle CQB=\angle QAB$. Triangle $CPQ$ is isosceles, so these are equal and $AB$ bisects angle $PAQ$. The angle bisector theorem gives $AP:AQ=PB:BQ=3:2$.

{{fig:cmimc22}}

Now let $O_1$ be the center of $\Gamma_1$, which lies on $\Gamma_2$. Since $B$ is between $P$ and $Q$, those two points are on opposite sides of $AB$. If $O_1$ were on the side of $Q$, angle $APB$ would be obtuse and $\angle AQB=360^\circ-2\angle APB$, so the angles of triangle $APQ$ at $P$ and $Q$ would already add to more than $180^\circ$. So $O_1$ is on the side of $P$. The central angle gives $\angle AO_1B=2\angle APB$, and the cyclic quadrilateral $AO_1BQ$ gives $\angle AQB=180^\circ-2\angle APB$. The angles of triangle $APQ$ then force $\angle PAQ=\angle APQ$, so $AQ=PQ=5$ and $AP=15/2$.

The length of the bisector is given by $AB^2=AP\cdot AQ-PB\cdot BQ=\tfrac{75}{2}-6=\tfrac{63}{2}$, so $AB=3\sqrt{14}/2$.`
    },
    "p-cmimc18": {
      kind: "practice",
      answer: "18+2sqrt(21)",
      slug: "2018-cmimc-geometry-6",
      hints: [String.raw`In how many ways can you find the distance between the centers of $\omega_1$ and $\omega_2$?`],
      solution: String.raw`Let $\Gamma$ have center $O$ and radius $R$. In {{ref:fig:cmimc18}} the centers $K$ and $L$ of $\omega_1,\omega_2$ lie on the radii to $X$ and $Y$, with $OK=R-12$ and $OL=R-15$.

{{fig:cmimc18}}

The external tangent has length $9$, so $KL^2=81+(15-12)^2=90$. The chord $X_1X_2=18$ gives $\cos\angle X_1OX_2=1-162/R^2$. The cosine law in triangle $OKL$ gives
$$\begin{aligned}
KL^2&=(R-12)^2+(R-15)^2\\
&\quad-2(R-12)(R-15)\Big(1-\frac{162}{R^2}\Big)\\
&=9+\frac{324(R-12)(R-15)}{R^2}.
\end{aligned}$$
Setting this equal to $90$ gives $R^2=4(R-12)(R-15)$, that is, $R^2-36R+240=0$. The root $18-2\sqrt{21}$ is less than $15$, so $R=18+2\sqrt{21}$.`
    },
    "p-ptolemy": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Points $A,B,C,D$ lie in this order on a circle with diameter $AC=5$, as in {{ref:fig:ptolemy}}. If $AB=3$ and $AD=7/5$, find $BD$.

{{fig:ptolemy}}`,
      solution: String.raw`The angles at $B$ and $D$ are right, so $BC=4$ and $CD=\sqrt{25-49/25}=24/5$. Ptolemy gives $5\cdot BD=3\cdot\tfrac{24}{5}+4\cdot\tfrac75=20$, so $BD=4$.`
    },
    "p-smt14": {
      kind: "practice",
      answer: "5sqrt(11)",
      slug: "2014-smt-geometry-9",
      solution: String.raw`Let $AB=AD=3k$ and $BD=5k$. Ptolemy gives $6\cdot5k=3k(BC+CD)$, so $BC+CD=10$. Since $AB=AD$, the point $A$ is the midpoint of arc $BD$, and the diagonal $AC$ bisects angle $BCD$ ({{ref:fig:smt14}}). So
$$[ABCD]=\tfrac12\cdot6\,(BC+CD)\sin\tfrac C2=30\sin\tfrac C2.$$
The angle $C$ is supplementary to angle $BAD$, and the cosine law in triangle $ABD$ gives $\cos\angle BAD=-7/18$. So $\cos C=7/18$, $\sin^2\tfrac C2=\tfrac{11}{36}$, and the area is $5\sqrt{11}$. It does not depend on how $10$ is split between $BC$ and $CD$, so this is the maximum.

{{fig:smt14}}`
    },
    "p-cmimc20": {
      kind: "practice",
      answer: "3sqrt(51)",
      slug: "2020-cmimc-geometry-6",
      hints: [String.raw`Why is $AB$ a diameter of $\omega$?`],
      solution: String.raw`Line $AB$ is the perpendicular bisector of $PQ$, and the center of $\omega$ is also on that bisector. So $AB$ is a diameter of $\omega$, the angle $APB$ is right, and $r_A^2+r_B^2=289$ ({{ref:fig:cmimc20}}).

{{fig:cmimc20}}

Let $M$ be the center of $\omega$, so the tangent at $P$ is perpendicular to $MP$. The foot of the perpendicular from $A$ to the tangent is the midpoint of $PX$, so $PX$ is twice the component of $\overrightarrow{PA}$ along the tangent, which is the component of $\overrightarrow{MA}$. The same holds for $PY$ with $\overrightarrow{MB}=-\overrightarrow{MA}$. So $PX=PY$, $X$ and $Y$ are on opposite sides of $P$, and $PX=10$.

Thus the distance from $A$ to line $MP$ is $5$. Since $MA=MP=17/2$, the distance from $P$ to line $AB$ is also $5$. The right triangle $APB$ then has area $\tfrac12\cdot17\cdot5$, so $r_Ar_B=85$. Finally $(r_A+r_B)^2=289+170=459$ and $r_A+r_B=3\sqrt{51}$.`
    },
    "p-far": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Circles of radii $1$ and $4$ rest on a line and touch each other. A third circle rests on the line and touches both, on the far side of the small circle from the large one. Find its radius.`,
      solution: String.raw`Now the circle of radius $1$ is in the gap ({{ref:fig:far}}), so the chain relation reads $1=1/\sqrt r+1/\sqrt4$. Thus $1/\sqrt r=1/2$ and $r=4$.

{{fig:far}}`
    },
    "p-umd": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      slug: "2019-umd-hsmc-part-i-20",
      solution: String.raw`Let $\omega$ have radius $r$. By {{ref:chain}} its contact is $2\sqrt r$ from $A$ and $8\sqrt r$ from $B$. If $\omega$ is between the two circles, $2\sqrt r+8\sqrt r=20$ and $r=4$. If it is beyond $C_1$, then $8\sqrt r-2\sqrt r=20$ and $r=100/9$. Beyond $C_2$ would need $2\sqrt r=8\sqrt r+20$, which is impossible. The sum is $4+100/9=136/9$, choice (B).`
    },
    "p-bmt23": {
      kind: "practice",
      answer: "5/7",
      slug: "2023-bmt-geometry-5",
      solution: String.raw`The angle at $B$ is right, since $8^2+15^2=17^2$. Put $B$ at the origin with $C=(15,0)$. The circle $\omega_1$ of radius $r$ in the corner at $B$ touches $BC$ at $x=r$. For $\omega_2$, with radius $4r$, $\tan\tfrac C2=\tfrac{8}{15+17}=\tfrac14$, so it touches $BC$ at $x=15-16r$ ({{ref:fig:bmt23}}).

{{fig:bmt23}}

Both circles rest on $BC$ and touch each other, so their contacts are $2\sqrt{r\cdot4r}=4r$ apart. With $\omega_1$'s contact nearer $B$, $15-16r-r=4r$ and $r=5/7$. The other order, $r-(15-16r)=4r$, gives $r=15/13$, but then $\omega_2$ would touch line $BC$ at $x=15-16r<0$, outside the triangle. So $r=5/7$.`
    },
    "p-recover": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Let $A=(0,4)$, $B=(0,0)$, $C=(6,0)$, $F=(0,1)$ and $E=(3,2)$. The circle through $B$ and $F$ with center $(2,\tfrac12)$ meets circle $AEF$ again at $M$. The circle through $C$, $E$ and $M$ meets line $BC$ again at $D$. Find $BD$ without computing $M$.`,
      solution: String.raw`The circle through $B$ and $F$ with center $(2,\tfrac12)$ meets $BC$ again where $(x-2)^2+\tfrac14=\tfrac{17}{4}$, at $D'=(4,0)$. By {{ref:miquel}} with the points $D',E,F$, the circles $AEF$, $BFD'$ and $CD'E$ share a point. The first two meet at $F$ and $M$, so that point is $M$, and $M$ lies on circle $CD'E$. That circle passes through $C,E,M$, so it is the circle in the problem and $D=D'$. Thus $BD=4$ ({{ref:fig:recover}}).

{{fig:recover}}`
    },
    "p-yale25": {
      kind: "practice", slug: "2025-girls-in-math-at-yale-individual-11",
      answer: "205",
      solution: String.raw`__Which triangle.__ The two given circles go through $B,F,E$ and through $C,F,D$. In triangle $ABC$ the points $D,E,F$ would call for the circles $BFD$ and $CFE$ instead, so look for another triangle. Let $G$ be the intersection of $BE$ and $CD$, the centroid. In triangle $GBC$ the point $F$ is on line $BC$, $E$ is on line $GB$ and $D$ is on line $GC$ ({{ref:fig:p-yale25}}). The circles $BFE$ and $CFD$ are two of its three linked circles.

{{fig:p-yale25}}

__Miquel's theorem.__ By {{ref:miquel}}, $P$ also lies on the circle $GDE$. Since $\angle DPE=90^\circ$, the segment $DE$ is a diameter of that circle, and so $\angle DGE=90^\circ$. The medians from $B$ and $C$ are perpendicular.

__The side.__ Let $GE=u$ and $GD=v$, so $GB=2u$ and $GC=2v$. The four right triangles at $G$ give
$$\begin{gathered}BC^2=4u^2+4v^2,\\BD^2=4u^2+v^2=100,\\CE^2=u^2+4v^2=\tfrac{625}4.\end{gathered}$$
Adding the last two, $5\left(u^2+v^2\right)=\frac{1025}4$, so $d^2=4\left(u^2+v^2\right)=\frac{1025}5=205$.`
    },
    "p-miquel-ext": {
      kind: "practice", proof: true,
      problem: String.raw`Prove {{ref:miquel}} when $D$ lies on line $BC$ beyond $C$, and $E,F$ lie inside sides $CA,AB$. Assume, as in the theorem, that the second common point $M$ of circles $AEF$ and $BFD$ is none of $D,E,F$.`,
      solution: String.raw`The proof in the section used only two facts: three points on one line give the same line, and equal directed angles stand on the same chord. Both still hold ({{ref:fig:miquel2}}). Since $D$ is on line $BC$ and differs from $B$ and $C$, the lines $DB$ and $DC$ are the same line. So
$$\begin{aligned}
\measuredangle MEC&=\measuredangle MEA=\measuredangle MFA\\
&=\measuredangle MFB=\measuredangle MDB=\measuredangle MDC,
\end{aligned}$$
using circle $AEFM$ in the second step and circle $BFDM$ in the fourth. Hence $M,C,E,D$ are concyclic. With ordinary angles, the step at $D$ would turn an equality into a pair of supplementary angles, and the case would need its own argument. $\square$

{{fig:miquel2}}`
    },
    "p-own-given": {
      kind: "practice",
      title: "Tangent to a given circle",
      answer: "12sqrt(29)/5",
      problem: String.raw`Find the sum of the radii of all members of the family $x^2+y^2-2tx+1=0$ that are tangent to the circle $(x-3)^2+(y-4)^2=4$.`,
      solution: String.raw`The member has center $(t,0)$ and radius $r$ with $r^2=t^2-1$. The square of the distance to the center $(3,4)$ is $d^2=(t-3)^2+16=t^2-6t+25$. The circles are tangent when $d=r+2$ or $d=|r-2|$, that is, when $d^2=(r\pm2)^2$:
$$\begin{gathered}t^2-6t+25=t^2-1\pm4r+4,\\11-3t=\pm2r.\end{gathered}$$
Squaring with $r^2=t^2-1$ covers both signs:
$$\begin{gathered}(11-3t)^2=4t^2-4,\\5t^2-66t+125=0,\\t=\frac{33\pm4\sqrt{29}}5.\end{gathered}$$

Test the roots. They are about $10.9$ and $2.3$. Both are greater than $1$, so both members are real circles, and each satisfies one of the two conditions. For the larger root $11-3t<0$ and $d=r-2$: the given circle is inside the member. For the smaller root $11-3t>0$ and $d=r+2$: the circles touch from outside.

So the radii are $\frac{3t_1-11}2$ and $\frac{11-3t_2}2$, and their sum is
$$\frac32(t_1-t_2)=\frac32\cdot\frac{8\sqrt{29}}5=\boxed{\frac{12\sqrt{29}}5}.$$`
    },
    "p-two-tangent": {
      kind: "practice",
      answer: "65/8",
      problem: String.raw`Two circles pass through $(0,3)$ and $(0,-3)$ and are tangent to the line $3x+4y=13$. Find the sum of their radii.`,
      solution: String.raw`The circles through the two points are the members of $x^2+y^2-9-2tx=0$, with center $(t,0)$ and $r^2=t^2+9$. This is positive for every $t$, so every member is a real circle.

Tangency means that the distance from $(t,0)$ to the line is $r$:
$$\frac{(3t-13)^2}{25}=t^2+9.$$
This becomes $16t^2+78t+56=0$, or $(t+4)(8t+7)=0$. For $t=-4$ the radius is $5$, and for $t=-\frac78$ it is $\sqrt{\frac{49}{64}+9}=\frac{25}8$. The sum is $\frac{65}8$.`
    },
    "p-member": {
      kind: "practice",
      answer: "56",
      problem: String.raw`Find the sum of the squared radii of all members of $x^2+y^2-2tx+1=0$ that are tangent to the line $y=x+3$.`,
      solution: String.raw`A member has center $(t,0)$ and $r^2=t^2-1$. Its distance to $x-y+3=0$ is $|t+3|/\sqrt2$, so tangency means $(t+3)^2=2(t^2-1)$, that is, $t^2-6t-11=0$. The roots $3\pm2\sqrt5$ both have $|t|>1$, so both are real circles. The sum of $t^2-1$ is $(t_1+t_2)^2-2t_1t_2-2=36+22-2=56$. {{ref:fig:member}} shows both circles.

{{fig:member}}`
    },
    "p-amc17": {
      kind: "practice",
      slug: "2017-amc-12a-16",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The large semicircle has radius $\frac{4+2}2=3$. Put its center at the origin $O$, so that $A=(-1,0)$ and $B=(2,0)$. Let $P=(x,y)$ and let $r$ be its radius. The contacts give
$$\begin{aligned}(x+1)^2+y^2&=(2+r)^2,\\(x-2)^2+y^2&=(1+r)^2,\\x^2+y^2&=(3-r)^2.\end{aligned}$$
Subtract the third equation from each of the others: $2x+1=10r-5$ and $-4x+4=8r-8$. So $x=5r-3$ and $x=3-2r$, which gives $7r=6$ and $r=\frac67$.

Check that the circle exists: $x=\frac97$ and $y^2=\left(\frac{15}7\right)^2-\left(\frac97\right)^2=\frac{144}{49}>0$. The answer is (B).`
    },
    "p-aime95": {
      kind: "practice",
      slug: "1995-aime-4",
      answer: "224",
      solution: String.raw`Let $O$ be the center of the large circle, and $P$ and $Q$ the centers of the circles of radii $3$ and $6$. The contacts give $OP=9-3=6$, $OQ=9-6=3$ and $PQ=3+6=9$. So $O$ lies on segment $PQ$ with $OP:OQ=2:1$.

The chord is an external tangent, so $P$ and $Q$ are on the same side of it, at distances $3$ and $6$. The distance to a line changes linearly along a segment on one side of it. So the distance from $O$ is $3+\frac23(6-3)=5$. Half the chord has square $81-25=56$, and the square of the chord is $4\cdot56=224$.`
    },
    "p-amc06": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      slug: "2006-amc-10a-23",
      solution: String.raw`$E$ is the internal center of similarity, so $AE:EB=3:8$ by {{ref:hom}}. The radius $AC$ is perpendicular to the tangent, so $CE=\sqrt{25-9}=4$. Triangles $ACE$ and $BDE$ are similar with ratio $3:8$, so $DE=32/3$ and $CD=4+32/3=44/3$, choice (B).`
    },
    "p-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-geometry-9",
      answer: "70", prompt: "Enter the angle in degrees.",
      hints: [String.raw`How far from $D$ does each circle touch $AD$?`],
      solution: String.raw`Name the circles $\omega_B$ (tangent to $BC$ at $B$) and $\omega_C$ (tangent to $BC$ at $C$).

__Which circles, and which point.__ Both circles touch line $BC$ and line $AD$, and $D$ is on both lines. The two tangents from $D$ to $\omega_B$ are equal, so $\omega_B$ touches $AD$ at distance $DB$ from $D$. In the same way $\omega_C$ touches $AD$ at distance $DC$ from $D$. As $DB=DC$, both touch segment $AD$ at the same point $X$ ({{ref:fig:p-hmmt03}}). So line $AD$ is the radical axis of the two circles, and $A$ is on it.

{{fig:p-hmmt03}}

__Equal powers at $A$.__ Line $AB$ meets $\omega_B$ at $P$ and $B$, and line $AC$ meets $\omega_C$ at $Q$ and $C$, so
$$AP\cdot AB=AX^2=AQ\cdot AC.$$
Hence $P$, $B$, $C$, $Q$ lie on one circle. In the quadrilateral $PBCQ$ the exterior angle at $P$ equals the opposite interior angle:
$$\angle APQ=\angle ACB=70^\circ.$$`
    },
    "p-bmt21": {
      kind: "practice",
      slug: "2021-bmt-geometry-5",
      answer: "56/9",
      hints: [String.raw`Three circles matter: the two given ones, and one that you have to add because of the right angle.`],
      solution: String.raw`Let line $PQ$ meet $AB$ at $M$. This line is the radical axis of the two circles, so $MA^2=MB^2$ and $M$ is the midpoint of $AB$.

The right angle at $T$ adds a third circle, the one with diameter $AB=\sqrt{6^2+8^2}=10$. Its center is $M$, so $MT=MA=MB=5$.

The tangent $AB$ is the one closer to $Q$, so the points on the line are in the order $M,Q,P$, and $T$ is between $Q$ and $P$. So $MP=MT+TP=5+4=9$. The power of $M$ is $MQ\cdot MP=MA^2=25$, so $MQ=\frac{25}9$ and $PQ=9-\frac{25}9=\frac{56}9$. Since $\frac{25}9<5<9$, the point $T$ does lie on segment $PQ$.`
    },
    "p-inc": {
      kind: "practice",
      answer: "65",
      problem: String.raw`Six circles are drawn in the plane, no two concentric. At most how many points lie on two or more of their $15$ radical axes?`,
      hints: [String.raw`Which pairs of axes are forced to share their crossing point?`],
      solution: String.raw`There are $\binom{15}{2}=105$ pairs of axes. Each of the $\binom63=20$ triples of circles gives three pairs of axes with at most one crossing point between them, a loss of at least two. So there are at most $105-40=65$ points. The circles with centers $(u,u^2)$ for $u=1,2,4,8,16,32$ and squared radii $10^{10}+u$, built as in the nine-circle example, give exactly $65$, so the maximum is $65$.`
    },
    "r-chord": {
      kind: "practice",
      answer: "4sqrt(14)/3",
      problem: String.raw`Circles of radii $3$ and $5$ have centers $6$ apart, as in {{ref:fig:rchord}}. Find the length of their common chord.

{{fig:rchord}}`,
      solution: String.raw`The axis is at $h=(36+9-25)/12=5/3$ from the first center. Half the chord is $\sqrt{9-25/9}=2\sqrt{14}/3$, so the chord is $4\sqrt{14}/3$.`
    },
    "r-kp": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Two circles meet at $P$ and $Q$. A common tangent touches them at $M$ and $N$ with $MN=12$, and line $QP$ meets $MN$ at $K$, with $P$ between $K$ and $Q$. If $PQ=5$, find $KP$.`,
      solution: String.raw`By {{ref:midtan}}, $K$ is the midpoint of $MN$, so $KM=6$. Its power gives $36=KP\,(KP+5)$, so $KP=4$ ({{ref:fig:kp}}).

{{fig:kp}}`
    },
    "r-heptagon": {
      kind: "practice", proof: true,
      problem: String.raw`In a regular heptagon $ABCDEFG$, let $a=AB$, $b=AC$ and $c=AD$. Prove that $\dfrac1a=\dfrac1b+\dfrac1c$.`,
      solution: String.raw`Apply Ptolemy to the cyclic quadrilateral $ABCE$ ({{ref:fig:hept}}). Its sides are $AB=BC=a$, $CE=b$ (two steps around the heptagon) and $EA=c$ (three steps the other way). Its diagonals are $AC=b$ and $BE=c$. So $bc=a\cdot b+a\cdot c$, and dividing by $abc$ gives the claim. $\square$

{{fig:hept}}`
    },
    "r-chain": {
      kind: "practice",
      answer: "144/49",
      problem: String.raw`Circles of radii $16$ and $9$ rest on a line and touch each other. A third circle rests on the line in the gap between them and touches both. Find its radius.`,
      solution: String.raw`The chain relation gives $1/\sqrt c=\tfrac14+\tfrac13=\tfrac7{12}$, so $c=144/49$ ({{ref:fig:rchain}}).

{{fig:rchain}}`
    },
    "r-family": {
      kind: "practice",
      answer: "17/5",
      problem: String.raw`Find the radius of the circle through $(0,3)$ and $(0,-3)$ that is tangent to the line $x=5$.`,
      solution: String.raw`Every such circle is a member of $x^2+y^2-9+tx=0$, with center $(-t/2,0)$ and $r^2=t^2/4+9$. Tangency to $x=5$ means $(5+t/2)^2=t^2/4+9$, so $5t=-16$ and $t=-16/5$. The center is $(8/5,0)$ and the radius is $5-8/5=17/5$ ({{ref:fig:rfam}}).

{{fig:rfam}}`
    },
    "r-feet": {
      kind: "practice",
      answer: "33/4",
      problem: String.raw`Triangle $ABC$ has $BC=14$, $CA=15$ and $AB=13$, and $D,E,F$ are the feet of its altitudes from $A,B,C$. The circles $AEF$, $BFD$ and $CDE$ pass through one point. How far is that point from $A$?`,
      solution: String.raw`The angles $AEH$ and $AFH$ are right, where $H$ is the orthocenter, so $H$ is on circle $AEF$. In the same way it is on the other two circles, so the common point is $H$ ({{ref:fig:feet}}). Put $B=(0,0)$, $C=(14,0)$ and $A=(5,12)$. The altitude from $A$ is $x=5$, and the altitude from $B$ is perpendicular to $AC$, with direction $(4,3)$. They meet at $H=(5,\tfrac{15}{4})$, so $AH=12-\tfrac{15}{4}=\tfrac{33}{4}$.

{{fig:feet}}`
    },
    "r-coaxial": {
      kind: "practice",
      answer: "sqrt(94)/2",
      problem: String.raw`The circles $x^2+y^2=1$ and $(x-2)^2+y^2=4$ meet in two points. A circle with center $(5,0)$ passes through both. Find its radius.`,
      solution: String.raw`Subtracting gives the common chord $x=1/4$, as in {{ref:fig:coax}}. On it $y^2=1-\tfrac1{16}=\tfrac{15}{16}$. So $r^2=(5-\tfrac14)^2+\tfrac{15}{16}=\tfrac{376}{16}=\tfrac{47}{2}$ and $r=\sqrt{94}/2$.

{{fig:coax}}`
    },
    "r-four": {
      kind: "practice",
      answer: "7",
      problem: String.raw`Four circles are drawn in the plane, no two concentric. At most how many points lie on two or more of their six radical axes?`,
      solution: String.raw`There are $\binom62=15$ pairs of axes, and each of the four triples of circles merges three of them into at most one point. So there are at most $15-8=7$ points. Seven are reached by the circles with centers $(u,u^2)$ for $u=1,2,4,8$ and squared radii $10^{10}+u$: four radical centers, and three crossings of axes from disjoint pairs.`
    },
    "r-hidden": {
      kind: "practice",
      answer: "sqrt(85)",
      problem: String.raw`In triangle $ABC$, $AB=7$ and $AC=8$. The circle with diameter $BC$ meets side $AB$ again at $F$ and side $AC$ again at $E$, and $AF=2$. Find $BC$.`,
      solution: String.raw`The angle $BFC$ is inscribed in a semicircle, so it is right ({{ref:fig:rhidden}}). In the right triangle $AFC$, $\cos A=AF/AC=1/4$. The cosine law gives $BC^2=49+64-2\cdot56\cdot\tfrac14=85$. As a check, the power of $A$ gives $AE=AF\cdot AB/AC=7/4=AB\cos A$.

{{fig:rhidden}}`
    },
    "r-tangents": {
      kind: "practice",
      answer: "3",
      problem: String.raw`A point $P$ has tangents of equal length to the circles $x^2+y^2=9$, $(x-5)^2+y^2=4$ and $x^2+(y-4)^2=1$. Find that length.`,
      solution: String.raw`$P$ is the radical center. Equating the first two powers gives $x=3$, and the first and third give $y=3$. The power of $(3,3)$ is $9$, so each tangent has length $3$ ({{ref:fig:rtan}}).

{{fig:rtan}}`
    },
    "r-gimy": {
      kind: "practice",
      answer: "24",
      slug: "2021-girls-in-math-at-yale-individual-12",
      solution: String.raw`Let the circle on diameter $AB$ have center $O$ on $\ell$ and radius $R$, and put $O$ at the origin. The small circles have centers $(c_1,2)$ and $(c_2,6)$ with $c_1-c_2=2\sqrt{12}=4\sqrt3$ ({{ref:fig:gimy}}). Internal tangency gives
$$c_1^2+4=(R-2)^2,\qquad c_2^2+36=(R-6)^2.$$
Subtracting, $c_1^2-c_2^2=8R$. Since $c_1^2-c_2^2=4\sqrt3\,(2c_1-4\sqrt3)$, this gives $c_1=(R+6)/\sqrt3$. Substituting, $R^2-12R-18=0$ and $R=6+3\sqrt6$. So $AB=12+6\sqrt6$ and the answer is $24$.

{{fig:gimy}}`
    },
    "r-amc09": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      slug: "2009-amc-12a-16",
      solution: String.raw`The center is $(r,r)$, at distance $r+1$ from $(3,0)$: $(r-3)^2+r^2=(r+1)^2$, so $r^2-8r+8=0$. Both roots $4\pm2\sqrt2$ are positive and give real circles ({{ref:fig:amc09}}), and their sum is $8$, choice (D).

{{fig:amc09}}`
    },
    "r-tan-dist": {
      kind: "practice",
      answer: "10/13",
      problem: String.raw`Circles with centers $K$ and $L$ and radii $4$ and $9$ touch externally at $D$. A point $P$ has $PK=6$ and $PL=9$. Find the distance from $P$ to the common tangent at $D$.`,
      solution: String.raw`The tangent at $D$ is the radical axis. The powers of $P$ are $36-16=20$ and $81-81=0$, and the centers are $13$ apart, so the distance is $20/26=10/13$ by {{ref:axis}} ({{ref:fig:tandist}}).

{{fig:tandist}}`
    },
    "r-mid": {
      kind: "practice",
      answer: "6sqrt(6)/5",
      problem: String.raw`Circles of radii $2$ and $4$ have centers $10$ apart. An external common tangent touches them at $M$ and $N$, and $K$ is the midpoint of $MN$. Find the distance from $K$ to the line of centers.`,
      solution: String.raw`$MN=\sqrt{100-4}=4\sqrt6$, so $KM^2=24$. $K$ is on the radical axis, at $h=(100+4-16)/20=22/5$ from the first center, and its distance to that center satisfies $KO_1^2=24+4=28$. So the distance to the line of centers is $\sqrt{28-484/25}=6\sqrt6/5$ ({{ref:fig:rmid}}).

{{fig:rmid}}`
    },
    "r-medial": {
      kind: "practice",
      answer: "65/8",
      problem: String.raw`Triangle $ABC$ has sides $13,14,15$, and $D,E,F$ are the midpoints of $BC,CA,AB$. The circles $AEF$, $BFD$ and $CDE$ pass through one point. How far is that point from $A$?`,
      solution: String.raw`The circumcenter $O$ has $OE\perp CA$ and $OF\perp AB$, so it sees $AO$ at right angles from $E$ and $F$ and lies on circle $AEF$. The same holds for the other circles, so the common point is $O$ ({{ref:fig:medial}}). Its distance from $A$ is the circumradius $\dfrac{13\cdot14\cdot15}{4\cdot84}=\dfrac{65}{8}$.

{{fig:medial}}`
    },
    "r-hom": {
      kind: "practice",
      answer: "9",
      problem: String.raw`Circles of radii $2$ and $6$ have centers $12$ apart. Their external common tangents meet at $E$ and their internal common tangents meet at $I$, as in {{ref:fig:hom}}. Find $EI$.`,
      solution: String.raw`By {{ref:hom}}, $EO_1:EO_2=1:3$ with $E$ outside the segment, so $EO_1=6$. Also $IO_1:IO_2=1:3$ with $I$ inside, so $IO_1=3$. The points are on opposite sides of $O_1$, so $EI=9$.`
    },
    "r-perp": {
      kind: "practice",
      answer: "5sqrt(5)/2",
      problem: String.raw`Chords $AC$ and $BD$ of a circle are perpendicular and cross at $P$, with $PA=4$, $PC=6$ and $PB=3$. Find the radius.`,
      solution: String.raw`Power of $P$ gives $PD=24/3=8$ ({{ref:fig:perp}}). Put $P$ at the origin with $A=(-4,0)$, $C=(6,0)$, $B=(0,3)$, $D=(0,-8)$. The center is at $x=1$ and $y=-5/2$, the midpoints of the two chords. The radius is $\sqrt{25+25/4}=5\sqrt5/2$.

{{fig:perp}}`
    },
    "h-aime19": {
      kind: "practice",
      answer: "32",
      slug: "2019-aime-i-13",
      hints: [String.raw`Let line $CF$ meet line $AB$ at $G$. In how many ways can the power of $G$ be written?`],
      solution: String.raw`Let line $CF$ meet line $AB$ at $G$. Then $G$ is on the common chord, so $GA\cdot GD=GC\cdot GF=GB\cdot GE$ ({{ref:fig:aime19}}). These equal products give two pairs of similar triangles with vertex $G$: $GFD\sim GAC$ and $GFE\sim GBC$. So
$$\frac{GF}{GA}=\frac{FD}{AC}=\frac13,\qquad\frac{GF}{GB}=\frac{FE}{BC}=\frac75,$$
and $GA:GB=21:5$. The points are in the order $A,B,G$, so $GA-GB=4$, giving $GB=5/4$ and $GA=21/4$.

{{fig:aime19}}

Stewart's theorem in triangle $AGC$ with $B$ on $AG$ gives $36\cdot\tfrac54+4\,GC^2=\tfrac{21}4(25+5)$, so $GC^2=225/8$ and $GC=15\sqrt2/4$. From the second similarity, $GE=\tfrac75GC=21\sqrt2/4$. Then $E$ is beyond $G$, and $BE=GB+GE=(5+21\sqrt2)/4$. The answer is $5+21+2+4=32$.`
    },
    "h-aime05": {
      kind: "practice",
      answer: "169",
      slug: "2005-aime-ii-15",
      hints: [String.raw`What is the sum of the distances from such a center to the centers of $\omega_1$ and $\omega_2$? What curve do the centers lie on?`],
      solution: String.raw`The circles are $(x+5)^2+(y-12)^2=256$ and $(x-5)^2+(y-12)^2=16$, with radii $16$ and $4$. A circle of radius $\rho$ inside the first and outside the second has its center at distances $16-\rho$ and $4+\rho$ from the two centers. These add to $20$, so the center is on the ellipse with foci $(\pm5,12)$ and $a=10$, $b^2=75$ ({{ref:fig:aime05}}):
$$\frac{x^2}{100}+\frac{(y-12)^2}{75}=1.$$

{{fig:aime05}}

The origin is outside the ellipse, so the smallest positive slope of a line $y=ax$ meeting it is the slope of a tangent. Substituting gives $(3+4a^2)x^2-96ax+276=0$, and a zero discriminant gives $9{,}216a^2=1{,}104(3+4a^2)$, so $a^2=69/100$. The answer is $169$.`
    },
    "h-amc15": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      slug: "2015-amc-12a-25",
      hints: [String.raw`With $s=1/\sqrt r$, how is the $s$ of a new circle related to its two neighbors?`],
      solution: String.raw`Write $s(C)=1/\sqrt{r(C)}$. By the chain relation, a circle built between two consecutive circles has $s$ equal to the sum of their $s$ values. Let $T_k$ be the sum of $s$ over all circles in layers $L_0$ through $L_k$, and let $e=\tfrac1{70}+\tfrac1{73}$ be the sum for $L_0$.

Every circle except the two ends of the row is counted in two of the new gaps, and the ends are counted once. So layer $L_k$ has sum $2T_{k-1}-e$, and $T_k=3T_{k-1}-e$. Starting from $T_0=e$, this gives $2e,5e,14e,41e,122e,365e$. So the answer is
$$365\cdot\frac{143}{5110}=\frac{143}{14},$$
choice (D).`
    },
    "h-cmimc17": {
      kind: "practice",
      answer: "4sqrt(14)",
      slug: "2017-cmimc-geometry-7",
      hints: [String.raw`Which circles of triangle $PXY$ are $\omega$ and $\Omega$, and where does line $XY$ cross their line of centers?`],
      solution: String.raw`Put $P$ at the origin with the centers on the positive $x$-axis, at $(p,0)$ for $\omega$ and $(q,0)$ for $\Omega$, with $\Omega$ of radius $R$. Then $\omega$ is the incircle of $PXY$ and $\Omega$ is the excircle opposite $P$ ({{ref:fig:cmimc17}}). The homothety at $P$ gives $q=pR/4$.

{{fig:cmimc17}}

The internal tangent $XY$ passes through the internal center of similarity, which by {{ref:hom}} is at $p+(q-p)\cdot\tfrac{4}{R+4}=\tfrac{2pR}{R+4}$. It bisects $PC_\Omega$, so this equals $q/2=pR/8$. Thus $R+4=16$, $R=12$ and $q=3p$.

The arc midpoint $M$ of $XY$ on the circumcircle is the midpoint of the incenter and the excenter, so $M=(2p,0)$ and $MX=p$, by the [[incenter-excenter-lemma]]. The chord $MX$ subtends the angle $P/2$, so $MX=18\sin\tfrac P2$. Also $\sin\tfrac P2=4/p$ from the incircle. Hence $p=72/p$, $p=6\sqrt2$, $\sin\tfrac P2=\sqrt2/3$ and $\cos\tfrac P2=\sqrt7/3$. Finally
$$XY=18\sin P=36\sin\tfrac P2\cos\tfrac P2=4\sqrt{14}.$$`
    },
    "h-aime08": {
      kind: "practice",
      answer: "254",
      slug: "2008-aime-ii-11",
      hints: [String.raw`Both circles rest on $BC$. Into which pieces do they divide it?`],
      solution: String.raw`Let $Q$ have radius $q$. The base angles satisfy $\cos C=28/100=7/25$, so $\tan\tfrac C2=\sqrt{\tfrac{18}{32}}=\tfrac34$. Circle $P$ in the corner at $C$ touches $BC$ at $16\cdot\tfrac43=\tfrac{64}3$ from $C$, and circle $Q$ touches it at $\tfrac{4q}3$ from $B$ ({{ref:fig:aime08}}). Both rest on $BC$ and touch, so their contacts are $2\sqrt{16q}=8\sqrt q$ apart:
$$56-\frac{64}3-\frac{4q}3=8\sqrt q.$$
This gives $q+6\sqrt q-26=0$, so $\sqrt q=\sqrt{35}-3$ and $q=44-6\sqrt{35}$. The answer is $44+6\cdot35=254$.

{{fig:aime08}}`
    }
  },
  review: { title: "Review Problems", items: ["r-chord", "r-kp", "r-heptagon", "r-chain", "r-family", "r-feet", "r-coaxial", "r-four", "r-hidden", "r-tangents", "r-gimy", "r-amc09", "r-tan-dist", "r-mid", "r-medial", "r-hom", "r-perp"] },
  challenge: { title: "Challenge Problems", items: ["h-amc15", "h-cmimc17", "h-aime08", "h-aime05", "h-aime19"] },
  marks: { hard: ["p-hmmt03", "p-cmimc22", "h-aime05"], veryHard: ["h-aime19"] }
};
