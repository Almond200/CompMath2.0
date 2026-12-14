// Geometry III · curriculum/packets/G3.2.md and tools/curriculum/verify/g3_02.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.2"] = {
  title: "Advanced Triangle Configurations and Metric Relations",
  opening: {
    body: String.raw`Pick any point $P$ inside triangle $ABC$. Join it to the vertices and put a dot at the centroid of each of the three small triangles. Now imagine dragging $P$ almost to $A$. Two of the small triangles are becoming very thin. What happens to the triangle of dots?

{{fig:dots}}

{{item:c-move}}

There is a stronger surprise. The three dots in {{ref:fig:dots}} move together, without even changing the directions of the sides joining them. Each centroid uses three vertices, and one of those vertices is always $P$. When we subtract two averages the moving part disappears.

This chapter is about finding the part of a triangle problem that can disappear. A sum of reciprocals can lose all three denominators at once. A question about four centers can lose the vertices. Even the location of a point may be unnecessary if its distances enter in the right proportions.

### What you need

- Area ratios and similarity (G1.3.3, G1.5.1), the bisector theorem (G1.3.4), Ceva and Menelaus (G2.8.3).
- Stewart's theorem (G2.5.5), the sine and cosine laws (G2.7.3, G2.7.5), area and radius relations (G2.7.7).
- Triangle centers (G2.8.1, G2.8.6), reflections (G2.12.3), vectors and projections (G2.13.1, G2.13.2, G2.13.3), signed area (G2.13.4).
- The directed chord test (G3.1.1) and finding a circle from two perpendiculars (G3.1.3).`
  },
  sections: {
    "G3.2.1": {
      body: String.raw`Write $X,Y,Z$ for the centroids of $PBC,PCA,PAB$. Use the same letters for position vectors. Compare the first two:

$$\begin{aligned}
3X &=P+B+C,\\
3Y &=P+C+A,\\
3(Y-X)&=A-B.
\end{aligned}$$

Thus $XY$ is parallel to $AB$ and a third as long. The same cancellation holds for the other two sides. The area is always one ninth of the original. In fact each dot is the image of a vertex under the same map $U\mapsto(P+A+B+C-U)/3$. Its negative coefficient accounts for the reversed directions.

### Reading a point from three areas

A centroid gives all vertices the same weight. What if we know only where two cevians cross? In {{ref:fig:weights}} let $P$ be inside and $D=AP\cap BC$. Write $[ABC]$ for ordinary area. The triangles $PAB$ and $PAC$ have a common base $AP$, and the altitudes from $B,C$ are proportional to $BD,DC$. Hence their area ratio is $BD:DC$.

{{fig:weights}}

{{item:c-weight}}

To keep the arithmetic simple, leave the three areas in a ratio until a length is needed.

:::definition weights | Signed area coordinates | area coordinates
For a nondegenerate triangle $ABC$ set $\alpha=[PBC]_s/[ABC]_s$, $\beta=[PCA]_s/[ABC]_s$, $\gamma=[PAB]_s/[ABC]_s$, where the subscript denotes oriented area in the order written. The triple $(\alpha,\beta,\gamma)$ gives the __barycentric coordinates__ of $P$ with sum one.
:::

For an interior point these are ordinary shares of the area. Across $BC$, the weight of $A$ becomes negative. To see why the rule remains valid outside, write $P=A+u(B-A)+v(C-A)$. Taking determinants with $C-A$ and $B-A$ gives $u=\beta$, $v=\gamma$. Expanding $[PBC]_s$ in the same basis gives $\alpha=1-u-v$. Thus

$$P=\alpha A+\beta B+\gamma C.$$

On an oriented line let $[UV]$ denote the signed coordinate of $V$ minus that of $U$, used only with two letters. Ordinary $UV$ stays positive for distinct points. If $\beta+\gamma\ne0$, then $D=(\beta B+\gamma C)/(\beta+\gamma)$ and $P=\alpha A+(1-\alpha)D$. For $D\ne C$,

$$[BD]/[DC]=\gamma/\beta.$$

A zero sum $\beta+\gamma$ for $P\ne A$ means $AP$ is parallel to $BC$. It is a direction, so searching for a finite point of division would waste time.

{{item:e-network}}

{{item:e-external}}

### Practice

{{item:p-net}}

{{item:p-smt}}

{{item:p-cycle}}`
    },
    "G3.2.2": {
      body: String.raw`How far apart can the centers of the incircle and the circumcircle be? The temptation is to find both centers in coordinates, even when all we have are side lengths. Instead look at the incircle as a source of three areas.

Use $a=BC$, $b=CA$, $c=AB$, semiperimeter $s$, area $K$, circumradius $R$ and inradius $r$. In {{ref:fig:in}} the perpendicular distances from $I$ to the three sides are all $r$.

{{fig:in}}

{{item:c-in}}

Thus $I$ has weights $a:b:c$. The crucial opportunity is to put the origin at the other center $O$, so that all three position vectors have length $R$.

### A weighted average of squares

For any $P$ with normalized weights $\alpha,\beta,\gamma$, expanding the squares and using $\alpha A+\beta B+\gamma C=P$ gives

$$\begin{aligned}
&\alpha PA^2+\beta PB^2+\gamma PC^2\\
&=R^2-2P\cdot P+P\cdot P\\
&=R^2-OP^2.
\end{aligned}$$

There is another way to expand the same difference. In $R^2-|P|^2$ write $R^2$ as $R^2(\alpha+\beta+\gamma)^2$. The square terms cancel, and the coefficient of $\beta\gamma$ is $2R^2-2B\cdot C=a^2$. The other two pairs give

$$R^2-OP^2=\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2.$$

At $I$ the right side is $abc(a+b+c)/(2s)^2=abc/(2s)$. Since $abc=4RK$ and $K=rs$, we have discovered a relation involving just the two radii.

:::theorem euler | Euler’s incenter relation | incenter relation
For every nondegenerate triangle, $OI^2=R(R-2r)$. In particular $R\ge2r$, with equality exactly for an equilateral triangle.
:::

The inequality follows from a squared distance. If $I=O$, the three chords at equal distance $r$ from $O$ have equal lengths. Conversely symmetry gives coincident centers for an equilateral triangle.

{{item:e-center}}

### What a negative weight means here

The excenter $I_a$ opposite $A$ is across $BC$ but remains on the internal bisector at $A$. Its three distances to the side lines equal $r_a$, so its weights are $-a:b:c$. In the pairwise square identity the numerator becomes $abc(a-b-c)$ and the denominator $(b+c-a)^2$. Thus $OI_a^2=R^2+2Rr_a$, using $K=(s-a)r_a$. The plus sign puts the excenter outside the circumcircle.

{{item:e-contact}}

### Practice

{{item:p-test}}

{{item:p-nest}}

{{item:p-reflection}}`
    },
    "G3.2.3": {
      body: String.raw`The feet of two altitudes gave us a circle in Chapter G3.1. This time we want one circle through all three feet. A midpoint is often easier to put on a circle than a foot, because a midpoint suggests a dilation of factor $1/2$. Can we make each foot a midpoint?

{{fig:nine}}

Reflect the orthocenter $H$ across $BC$ to $T$, as in {{ref:fig:nine}}. The foot $D$ is now the midpoint of $HT$. Reflection reverses the turn from $HB$ to $HC$. These lines are perpendicular to $AC$ and $AB$, respectively, so the turn after reflection is $\measuredangle BAC$ modulo $180^\circ$. Hence $T$ is on the circumcircle. If a reflected point coincides with a vertex it is already on that circle. In a right triangle $H$ itself is the right vertex, and the assertion follows directly by reflecting it across the hypotenuse or either leg (the hypotenuse is a diameter).

{{item:c-half}}

:::theorem nine | Nine points by a half-scale map | half-scale construction
In a nondegenerate triangle the image of the circumcircle under a dilation of factor $1/2$ about $H$ has center $N$, the midpoint of $OH$, and radius $R/2$. The image circle passes through the altitude feet, the three side midpoints and the midpoints of $AH,BH,CH$. Some points can coincide.
:::

Indeed, every image is at distance $R/2$ from $N$. The reflected points give the feet and the vertices give the last three midpoints. For the side $BC$, use the antipode $U$ of $A$ in {{ref:fig:nine}}. Taking $O$ as origin, $H=A+B+C$ (G2.8.6) and $U=-A$, so $(H+U)/2=(B+C)/2$. The other two sides follow by relabeling. This also handles an obtuse triangle, where some feet are on extensions.

{{item:e-orthic}}

### When the three feet fall on one line

The __pedal triangle__ of $P$ has vertices $D,E,F$, the perpendicular projections of $P$ on $BC,CA,AB$. The picture changes abruptly as $P$ reaches the circumcircle.

{{fig:simson}}

In {{ref:fig:simson}}, $P,D,C,E$ and $P,E,A,F$ each lie on a circle with a diameter from $P$. By the directed chord test,

$$\begin{aligned}
\measuredangle DEF
&=\measuredangle DEP+\measuredangle PEF\\
&=\measuredangle DCP+\measuredangle PAF.
\end{aligned}$$

For a point $P$ on the circumcircle distinct from the vertices, $\measuredangle BCP=\measuredangle BAP$. Thus the two terms cancel, making $D,E,F$ collinear. This is the __Simson line__. If a foot coincides with a vertex, the same conclusion follows directly: for instance $D=C$ forces $PB$ to be a diameter, so $F=A$ and $E$ lies on $CA$. The other coincidences follow by exchanging the letters. At a vertex two feet coincide.

{{item:e-pedal}}

### Practice

{{item:p-orth}}

{{item:p-feet}}

{{item:p-four}}`
    },
    "G3.2.4": {
      body: String.raw`A point $P$ is twice as far from $A$ as from $B$. On the segment $AB$ of length $6$ there is just one possibility. On the whole line there is another. Find them before looking at the plane.

{{item:c-line}}

Put $A=(0,0)$, $B=(6,0)$ as in {{ref:fig:ratio}}. The condition in the plane becomes $x^2+y^2=4((x-6)^2+y^2)$. Completing the square gives

$$(x-8)^2+y^2=16.$$

{{fig:ratio}}

The two points we found on the line are the ends of a diameter. That fact gives a way to draw the circle without algebra.

:::theorem locus | Apollonius circle | ratio locus
For distinct points $A,B$ and $k>0$ with $k\ne1$, the locus $PA/PB=k$ is the circle whose diameter endpoints divide $AB$ internally and externally in ratio $k:1$. For $k=1$ it is the perpendicular bisector of $AB$.
:::

Take $A=(0,0)$, $B=(d,0)$, $d>0$. Expand the squared condition:

$$(1-k^2)(x^2+y^2)+2k^2dx=k^2d^2.$$

For $k=1$ this says $x=d/2$. Otherwise the center has horizontal coordinate $k^2d/(k^2-1)$ and vertical coordinate zero. The two distinct intercepts $kd/(k+1)$ and $kd/(k-1)$ follow by setting $y=0$. They give a positive radius and a diameter. All steps are reversible because distances and $k$ are nonnegative and $B$ never satisfies the equation.

{{item:e-locus}}

{{item:e-ratio}}

### Practice

{{item:p-line}}

{{item:p-both}}

{{item:p-touch}}

{{item:p-radius}}`
    },
    "G3.2.5": {
      body: String.raw`A long algebraic calculation with two squared distances often has a short geometric explanation. Start with the simplest cancellation. If $M$ is the midpoint of $BC$, the vectors from $M$ to the two endpoints are opposites. With $u$ the vector from $M$ to $B$ and $v$ from $M$ to $P$,

$$\begin{aligned}
PB^2+PC^2&=|v-u|^2+|v+u|^2\\
&=2PM^2+BC^2/2.
\end{aligned}$$

This recovers the median identity (G2.5.5). Subtracting instead leaves just $-4u\cdot v$. A fixed sum of squares therefore gives a circle, and a fixed difference gives a line perpendicular to $BC$. The circle shrinks to $M$ at the minimum and disappears below it.

{{item:e-projection}}

### The minimum must be attainable

Replacing squares by ordinary lengths changes the construction. Reflect one endpoint when the variable point lies on a line. If it lies on a segment, check the crossing before accepting a straight path. For three distances, sometimes two of them combine into a third before there is anything to minimize.

{{item:e-three}}

### Practice

{{item:p-median}}

{{item:p-unequal}}

{{item:p-edge}}`
    },
    "G3.2.6": {
      body: String.raw`A point has three distances to the sides of a triangle. We can usually recover its coordinates from two, but there is a more direct way to get the third. The weighted area relation of Section G2.8.7 is also a relation between projections.

:::definition height | Signed height | signed height convention
Let $d_a(P)$ be the perpendicular distance to line $BC$, positive on the side containing $A$, zero on the line and negative on the other side. Define $d_b,d_c$ cyclically.
:::

The three signed triangle areas sum to $K$ even outside the triangle (G3.2.1). Doubling gives

$$a d_a(P)+b d_b(P)+c d_c(P)=2K.$$

Subtract the same equation at a second point $Q$. Each difference of heights is the projection of the displacement from $Q$ to $P$ onto the corresponding inward normal. Thus we can compare two triangles sharing a moving vertex without knowing either area separately.

{{item:e-project}}

### Which side of a ratio matters?

A median cuts the opposite side in ratio $1:1$. An angle bisector gives $c:b$. Reflecting the median direction across the bisector produces the __symmedian__, whose ratio is $c^2:b^2$ (G2.8.8). These three choices can look nearly identical in a drawing. Use the data to decide between them.

{{item:e-sym}}

### Practice

{{item:p-change}}

{{item:p-sum}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A point can be located by the three shares of area opposite the vertices. Equal shares give the centroid, shares proportional to side lengths give the incenter, and changing a sign can shift the point outside. The choice of origin matters: at the circumcenter, three squared lengths become the same number.

### Signals to look for

- A moving vertex shared by several centroids can disappear on subtraction.
- The inradius and circumradius together determine the separation of the centers.
- A foot on a side can be halfway to a reflected point. Three feet in line suggest a point on the circumcircle.
- A fixed ratio of two distances usually gives a circle. A fixed difference of their squares gives a line.
- Reciprocals of cevian lengths and changes in perpendicular distances often belong to one area equation.

### Where this goes next

A triangle already produces many circles. Chapter G3.3 asks where two circles give the same power, even when they do not meet.

### Reference cards

- [[mass-points]] recalls the balance interpretation of a ratio.
- [[exradii]] gives the three external radius formulas.
- [[nine-point-circle]] summarizes the midpoint configuration.
- [[cevian-ratio-sum]] collects the area shares of three concurrent cevians.`
  },
  items: {
    "c-move": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which prediction fits the three moving centroids?`,
      choices: [String.raw`It shrinks to a segment.`, String.raw`It keeps the same size and shape.`, String.raw`One side stays fixed and the other two change.`],
      solution: String.raw`All three centroids move by one third of the same displacement. Even when two of the original triangles collapse, their averages still exist and need not coincide.`
    },
    "c-weight": {
      kind: "checkpoint",
      answer: "3/5",
      q: String.raw`If $[PAB]:[PAC]=3:2$, what fraction of $BC$ is $BD$?`,
      solution: String.raw`The two areas give the ratio of the pieces. The fraction of the whole is $3/(3+2)$.`
    },
    "e-network": {
      kind: "example",
      title: String.raw`Read two cevians without solving two equations`,
      problem: String.raw`Let $BD:DC=2:3$ and $CE:EA=4:1$. The lines $AD$ and $BE$ meet at $P$. If $AD=20$, find $AP$.`,
      solution: String.raw`In {{ref:fig:weights}} the first ratio sets $\beta:\gamma=3:2$ and the second sets $\alpha:\gamma=4:1$. Using the same $\gamma$ gives $8:3:2$. Thus $AP/AD=1-\alpha=5/13$ and $AP=100/13$. The large weight on $A$ puts $P$ nearer $A$ than $D$, as expected. Finding the intersection as a pair of coordinates would require choosing the shape of a triangle we were never given.`
    },
    "e-external": {
      kind: "example",
      title: String.raw`A negative share`,
      problem: String.raw`Take $BC=10$ and $D$ beyond $C$ with $CD=5$. The midpoint $P$ of $AD$ lies on line $BE$ with $E$ on line $CA$. Find $CE/EA$ using ordinary lengths.`,
      solution: String.raw`Measure along $BC$. We get $D=-B/2+3C/2$, so $P=A/2-B/4+3C/4$. The negative coefficient records that $P$ lies across $AC$ from $B$ ({{ref:fig:negative}}). Dropping the $B$ term and normalizing gives $E=(2A+3C)/5$. Thus $CE/EA=2/3$. The negative weight belongs to $B$, so $E$ is still between $C$ and $A$.

{{fig:negative}}`
    },
    "p-net": {
      kind: "practice",
      answer: "7/12",
      problem: String.raw`In {{ref:fig:weights}} change the divisions to $BD:DC=2:5$ and $CE:EA=5:2$. Find $AP/AD$.`,
      solution: String.raw`The three weights are $5:5:2$. The last two together account for $7/12$ of the displacement from $A$ to $D$.`
    },
    "p-smt": {
      kind: "practice",
      answer: "9/4",
      slug: "2019-smt-geometry-7",
      solution: String.raw`In {{ref:fig:smt}}, $M$ is two thirds of the way from $A$ to $B$, so $E$ on $CM$ has weights at $A,B$ in ratio $1:2$. Since $E$ also lies on $BG$, its weights at $A,C$ agree. Thus $E=(A+2B+C)/4$ and likewise $F=(A+B+2C)/4$. Therefore $EF=BC/4$, and the height above $D$ is one quarter of the full altitude. Heron gives $\sqrt{18\cdot9\cdot8\cdot1}=36$, so $[DEF]=36/16=9/4$.

{{fig:smt}}`
    },
    "p-cycle": {
      kind: "practice",
      answer: "84/13",
      hints: [String.raw`Which coordinate origin would make the three averaging equations shortest?`],
      slug: "2022-cmimc-geometry-division-2-6",
      solution: String.raw`The definitions in {{ref:fig:cycle}} give $3Y=A+B+X$, $3Z=B+C+Y$ and $3X=C+A+Z$. Substituting twice yields $13X=5A+2B+6C$. Cycling gives $13Y=6A+5B+2C$ and $13Z=2A+6B+5C$. All weights are positive. In the basis from $A$ toward $B,C$, the two edge vectors from $X$ have columns $(3,-4)/13$ and $(4,-1)/13$. Their determinant is $13/169$, so the area is $84/13$ by Heron's formula.

{{fig:cycle}}`
    },
    "c-in": {
      kind: "checkpoint",
      answer: "3/8",
      q: String.raw`For sides $a=15$, $b=13$, $c=12$, what fraction of the area is $[IBC]$?`,
      solution: String.raw`The heights all equal $r$, so the areas divide in the ratio of the bases. The first fraction is $15/40=3/8$.`
    },
    "e-center": {
      kind: "example",
      title: String.raw`Recover a missing radius`,
      problem: String.raw`A triangle has $OI=5$ and $r=3$. What must its circumradius be?`,
      solution: String.raw`Instead of searching for three side lengths, use $R^2-6R-25=0$. The roots are $3\pm\sqrt{34}$. Only $3+\sqrt{34}$ is positive, and it exceeds $2r$. One can realize these data with an isosceles triangle: take equal sides of length one and half-apex sine $u$. The base is $2u$ and the height is $h=\sqrt{1-u^2}$. Then $r=uh/(1+u)$ and $R=1/(2h)$, giving $r/R=2u(1-u)$. Here $0<3/R<1/2$, so the quadratic in $u$ has roots inside $(0,1)$. Choose either shape and scale to the desired radius.`
    },
    "e-contact": {
      kind: "example",
      title: String.raw`Build a triangle from pieces of its perimeter`,
      problem: String.raw`In {{ref:fig:in}}, the two tangents from each of $A,B,C$ have lengths $7,6,8$, respectively. Find the exradius opposite $A$ and the squared distance $OI_a^2$.`,
      solution: String.raw`Add adjacent lengths to get $a=14,b=15,c=13$. Thus $s=21$, $K=\sqrt{21\cdot7\cdot6\cdot8}=84$, $R=65/8$ and $r_a=84/7=12$. The external relation gives $OI_a^2=(65/8)(257/8)=16705/64$. Using $r=4$ in place of $r_a$ would put the wrong center into the calculation.`
    },
    "p-test": {
      kind: "practice",
      answer: "65/64",
      problem: String.raw`Find $OI^2$ for the same triangle as {{ref:e-contact}}.`,
      solution: String.raw`The three contact lengths give $K=84$ and $s=21$, so $r=4$. Then $OI^2=(65/8)(1/8)=65/64$.`
    },
    "p-nest": {
      kind: "practice",
      answer: "845/33",
      slug: "2021-smt-geometry-4",
      solution: String.raw`The old inradius becomes the new circumradius. So every scale factor is $r/R=32/65$, as suggested by {{ref:fig:nest}}. The series converges since this is less than one. Its sum is $13/(1-32/65)=845/33$.

{{fig:nest}}`
    },
    "p-reflection": {
      kind: "practice",
      answer: "84",
      slug: "2020-hmmt-november-general-7",
      solution: String.raw`Reflection preserves the distance from $A$. The points $X,Y$ are symmetric across $AI$ in {{ref:fig:inc-ref}}. Since $XY$ bisects $AI$, the projection of $AX$ onto $AI$ is half of $AX$. Thus $\angle XAI=60^\circ$. This is twice $\angle BAI$, hence all of $\angle BAC$. The cosine law gives $BC^2=64+100-80=84$.

{{fig:inc-ref}}`
    },
    "c-half": {
      kind: "checkpoint",
      answer: "1/2",
      q: String.raw`The midpoint map about $H$ sends a circle of radius $R$ to one of radius $qR$. Find $q$.`,
      solution: String.raw`Every pair of image points is half as far apart. In particular a diameter of $2R$ becomes a diameter of $R$.`
    },
    "e-orthic": {
      kind: "example",
      title: String.raw`Recover the size of the feet circle`,
      problem: String.raw`An acute triangle has sides $13,14,15$. Find the radius of the circle through its three altitude feet.`,
      solution: String.raw`Computing the feet would require three projections. Instead use {{ref:fig:nine}}. The triangle has $K=84$ and $R=13\cdot14\cdot15/(4\cdot84)=65/8$. The feet lie on the half-size circle, whose radius is $65/16$. Acuteness ensures the feet are distinct.`
    },
    "e-pedal": {
      kind: "example",
      title: String.raw`A triangle cut from three projections`,
      problem: String.raw`Take $A=(0,0)$, $B=(8,0)$, $C=(0,6)$ and $P=(2,2)$. Find the area of the pedal triangle.`,
      solution: String.raw`The feet on the axes are $E=(0,2)$ and $F=(2,0)$ in {{ref:fig:pedal}}. To reach line $3x+4y=24$ from $P$, move along $(3,4)$. Substitution gives $14+25t=24$, hence $D=(16/5,18/5)$. Its height above $x+y=2$ is $24/(5\sqrt2)$. With $EF=2\sqrt2$, the area is $24/5$. Unlike the orthocenter case, there was no reason for these three points to be on the nine-point circle.

{{fig:pedal}}`
    },
    "p-orth": {
      kind: "practice",
      answer: "33/4",
      problem: String.raw`In the $13,14,15$ triangle of {{ref:e-orthic}}, let $A$ be opposite the side of length $14$. Find $AH$.`,
      solution: String.raw`The circumcenter is $\sqrt{(65/8)^2-7^2}=33/8$ from the side, so $AH=2(33/8)=33/4$ by G2.8.6.`
    },
    "p-feet": {
      kind: "practice",
      answer: "39pi/4",
      slug: "2014-smt-geometry-7",
      solution: String.raw`The right angles at $D,E$ in {{ref:fig:feet}} put both on the circle with diameter $CH$. Since $\cos C=(14^2+15^2-13^2)/(2\cdot14\cdot15)=3/5$, the distance $CH=2R\cos C$ equals $39/4$. Indeed $CH$ doubles the distance of $O$ to $AB$, which is $R\cos C$ in this acute triangle. The circumference is $39\pi/4$.

{{fig:feet}}`
    },
    "p-four": {
      kind: "practice",
      answer: "253",
      hints: [String.raw`How much of each position vector survives in the difference $H-I$?`],
      slug: "2013-pumac-division-a-geometry-6",
      solution: String.raw`With the common center as origin, $H=A+B+C$ and $I=B+C+D$. Thus $HI=AD$. Cycling the missing letter gives $AB=3$, $BC=4$, $CD=5$ and $DA=2$ in {{ref:fig:four}}. The opposite angles are supplementary. Equating the two formulas for $BD^2$ gives $13-12\cos A=41+40\cos A$, so $\cos A=-7/13$. Hence $13BD^2=253$.

{{fig:four}}`
    },
    "c-line": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`With $A=0$, $B=6$ on a number line, the internal point is at $4$. What is the coordinate of the external point with $PA=2PB$?`,
      solution: String.raw`Beyond $B$ the equation is $x=2(x-6)$, giving $12$. Left of $A$ the nearer point would be $A$.`
    },
    "e-locus": {
      kind: "example",
      title: String.raw`The largest possible distance`,
      problem: String.raw`For the same endpoints and ratio, how far can $P$ be from $U=(8,3)$?`,
      solution: String.raw`The circle in {{ref:fig:ratio}} has center $S=(8,0)$ and radius $4$. The triangle inequality gives $PU\le PS+SU=7$. Equality holds at $(8,-4)$ because $S$ is between $P$ and $U$. The extreme point still satisfies the original ratio since $80=4\cdot20$.`
    },
    "e-ratio": {
      kind: "example",
      title: String.raw`A circle meeting a prescribed line`,
      problem: String.raw`Keep $PA=2PB$ and $AB=6$. The perpendicular projection of $P$ onto line $AB$ is $5$ units from $A$. Find all possible values of $PB$.`,
      solution: String.raw`There are two candidate lines, $x=5$ and $x=-5$. The second misses the entire circle in {{ref:fig:ratio}}. On the first, $9+y^2=16$, so $y=\pm\sqrt7$. Both points give $PB=\sqrt{1+7}=2\sqrt2$. Two positions give only one answer.`
    },
    "p-line": {
      kind: "practice",
      answer: "5",
      problem: String.raw`Take $A=(0,0)$, $B=(8,0)$ and $P=(x,3)$ with $PA=PB$. Find $PA$.`,
      solution: String.raw`Equal distances put $x=4$. This is the case excluded by division by $k^2-1$. The length is $\sqrt{16+9}=5$.`
    },
    "p-both": {
      kind: "practice",
      answer: "60",
      problem: String.raw`For the locus in {{ref:fig:ratio}}, impose $PA=8$. Two possible points $P,Q$ result. Find $PQ^2$.`,
      solution: String.raw`Since $PB=4$, triangle $APB$ has sides $8,4,6$. Subtracting squared distances gives $12x=84$ so $x=7$. The heights are $\pm\sqrt{15}$, so $PQ^2=60$.`
    },
    "p-touch": {
      kind: "practice",
      answer: "12",
      problem: String.raw`Keep the circle in {{ref:fig:ratio}}. Another circle, centered at $A$, meets this one at exactly one point. Find the larger possible radius.`,
      solution: String.raw`The center distance is $8$ and the fixed radius is $4$. The two limiting distances are $4$ and $12$. The larger circle surrounds the fixed one and touches it from inside at $(12,0)$.`
    },
    "p-radius": {
      kind: "practice",
      answer: "1000/41",
      hints: [String.raw`Which single unknown could express both the altitude and the projection along the base?`],
      problem: String.raw`Find the sum of the distinct possible values of $PB^2$ if $AB=6$, $PA=2PB$ and the circumradius of $APB$ is $5$.`,
      solution: String.raw`Reflect across $AB$ if necessary to put $P$ above it. In the coordinates of {{ref:fig:ratio}}, $P$ lies on a circle through $A,B$ with center $(3,4)$ or $(3,-4)$. The ratio circle has $4\le x\le12$. This alone does not tell us which center works.

Use $z=PB^2$. The squared distances give $12x-36=3z$, so $x=3+z/4$. Equating $3y$ with the area from the circumradius gives $3y=6(2z)/20$, or $y=z/5$. Substituting in $PB^2=z$ yields
$$41z^2-1000z+3600=0.$$
The roots $20,180/41$ give two positive heights. Both satisfy the distance and area equations, and hence both give the required radius. Their sum is $1000/41$. In {{ref:fig:paired}} the two positions use different centers. Indeed $x^2+y^2-6x=5z/2-18$ has opposite signs at the roots, and equals $8y$ or $-8y$ according to the center.

{{fig:paired}}`
    },
    "e-projection": {
      kind: "example",
      title: String.raw`A sum and a difference`,
      problem: String.raw`Let $BC=10$ and suppose $PB^2+PC^2=100$ and $PB^2-PC^2=60$. Find the distance from $P$ to $BC$.`,
      solution: String.raw`Place $B=(-5,0)$, $C=(5,0)$ in {{ref:fig:squares}}. The sum forces $PM^2=25$. The difference is $20x$, so $x=3$. Thus the height is $4$. There are two choices of sign. Both yield squared lengths $80$ and $20$.

{{fig:squares}}`
    },
    "e-three": {
      kind: "example",
      title: String.raw`Replace a sum by just one chord`,
      problem: String.raw`In an equilateral triangle $ABC$ of side $6$, $P$ ranges over the closed circumcircle arc $BC$ avoiding $A$. Find the greatest value of $PA+PB+PC$.`,
      solution: String.raw`Ptolemy or the rotation of Section G3.1.4 gives $PB+PC=PA$, including the endpoints by direct substitution. In {{ref:fig:arc}} the farthest possible $P$ is the antipode of $A$. It lies on the allowed arc by symmetry. Twice the diameter is $4(6/\sqrt3)=8\sqrt3$. Allowing $P$ to move inside the triangle would destroy the chord equality.

{{fig:arc}}`
    },
    "p-median": {
      kind: "practice",
      answer: "16",
      problem: String.raw`Let $BC=10$ and $PB^2+PC^2=82$. Find the largest possible value of the squared distance from $P$ to line $BC$.`,
      solution: String.raw`The squared radius about the midpoint is $(82-50)/2=16$. The top and bottom points of that circle realize the bound.`
    },
    "p-unequal": {
      kind: "practice",
      answer: "C",
      slug: "1962-ahsme-39",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $G$ be the centroid. The vectors $u,v$ from $G$ to $A,B$ have lengths $2,4$. In {{ref:fig:medians}} triangle $AGB$ has one third of the area. Its doubled area is $2\sqrt{15}$, so $(u\cdot v)^2=64-60=4$. Now $GC^2=|u+v|^2=20\pm4$. The third median is $3GC/2$, hence either $6$ or $3\sqrt6$. Equal medians force equal opposite sides by the median identity. That eliminates $6$ and leaves choice C.

{{fig:medians}}`
    },
    "p-edge": {
      kind: "practice",
      answer: "13",
      problem: String.raw`Points $B=(0,3)$ and $C=(12,2)$ lie above the horizontal axis. For $P=(x,0)$ with $0\le x\le8$, find the minimum $PB+PC$.`,
      solution: String.raw`Reflect $C$ to $(12,-2)$ in {{ref:fig:bounce}}. The straight segment crosses at $x=36/5$ inside the permitted interval. Its length is $\sqrt{144+25}=13$, so the lower bound is achieved.

What if the segment ended at $x=5$? The crossing would be out of reach. For any earlier $P$, the new endpoint $V=(5,0)$ lies inside triangle $BPT$, where $T$ is the reflection of $C$. Extend $BV$ through $V$ to $W$ on $PT$. Then $BV+VT<BW+WT<BP+PT$, by two triangle inequalities. Thus the minimum moves to $V$ and becomes $\sqrt{34}+\sqrt{53}$.

{{fig:bounce}}`
    },
    "e-project": {
      kind: "example",
      title: String.raw`A hidden displacement`,
      problem: String.raw`In a $13,14,15$ triangle with $a=14$, $b=15$, $c=13$, a point moves so its signed height over $CA$ increases by $2$ and that over $AB$ decreases by $1$. How does its height over $BC$ change?`,
      solution: String.raw`The increased doubled area on $CA$ is $30$ and the loss on $AB$ is $13$. The other triangle must lose $17$, so the signed height changes by $-17/14$. The sign is important even if one endpoint crosses a side, as in {{ref:fig:heights}}. Solving for the two positions would have introduced four coordinates we do not need.

{{fig:heights}}`
    },
    "e-sym": {
      kind: "example",
      title: String.raw`A ratio hidden in projections`,
      problem: String.raw`Suppose $AB=6$, $AC=9$. A point $D$ on $BC$ has distances to $AB$ and $AC$ in ratio $2:3$, in that order. Which cevian is $AD$?`,
      solution: String.raw`The heights are not equal, ruling out the bisector. Compare $[ABD]$ with $[ACD]$ twice. With bases $AB,AC$ their ratio is $(6\cdot2)/(9\cdot3)=4/9$. With bases on $BC$ it is $BD/DC$. The ratio is the square of $AB/AC$, so $AD$ is the symmedian. This determines the line uniquely ({{ref:fig:sym}}).

{{fig:sym}}`
    },
    "p-change": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Point $P$ is inside the triangle of {{ref:e-project}}. Its distances to $CA$ and $AB$ are $4$ and $4$. Find its distance to $BC$.`,
      solution: String.raw`The remaining contribution is $168-60-52=56$, so the distance is $4$. This point is the incenter, giving an independent check.`
    },
    "p-sum": {
      kind: "practice",
      answer: "43",
      hints: [String.raw`Which three equal lengths lie along the cevians?`],
      slug: "2018-pumac-division-a-geometry-5",
      solution: String.raw`All angles are acute since $11^2<9^2+10^2$. In {{ref:fig:sum}}, the area share opposite $A$ is $OD/AD=1-R/AD$. Add the three such equations. The shares sum to one, so the required sum is $2/R$. By Heron, $K=\sqrt{15\cdot6\cdot5\cdot4}=30\sqrt2$. Hence $2/R=8K/(9\cdot10\cdot11)=8\sqrt2/33$. The requested total is $43$.

{{fig:sum}}`
    },
    "r-sign": {
      kind: "practice",
      answer: "-1/2",
      problem: String.raw`A point has area coordinates proportional to $3:4:-2$. Let $D$ be where $AP$ meets $BC$. Find $[BD]/[DC]$.`,
      solution: String.raw`The first weight disappears along the cevian, so $[BD]/[DC]=-2/4=-1/2$. The point $D$ lies beyond $B$. Converting the ratio to positive lengths would erase that information.`
    },
    "r-right": {
      kind: "practice",
      answer: "A",
      slug: "2026-umd-hsmc-part-i-20",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The two remaining tangent lengths at the right angle both equal the inradius $r$. Thus the legs in {{ref:fig:right}} are $a+r,b+r$. Pythagoras gives $r(a+b+r)=ab$. The left side is exactly $rs$, the area, so A is correct.

{{fig:right}}`
    },
    "r-angle": {
      kind: "practice",
      answer: "E",
      slug: "2021-umd-hsmc-part-i-17",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The side is a chord of length $2R\sin A$. The distance from $A$ to $H$ is $2R|\cos A|$, twice the distance from $O$ to $BC$. Consequently $A$ can be $45^\circ$ or $135^\circ$. Only $135^\circ$ appears among the choices. The absolute value matters because $H$ is then outside ({{ref:fig:wide}}).

{{fig:wide}}`
    },
    "r-moving": {
      kind: "practice",
      answer: "1/9",
      slug: "2005-hmmt-february-geometry-3",
      solution: String.raw`Each centroid in {{ref:fig:rectangle}} contains $E/3$. From the centroid of $ABE$, the displacements to the other two centroids are $(C-A)/3$ and $(D-B)/3$. The two diagonals of the rectangle have determinant of magnitude twice its area. The required triangle therefore has area $1/9$.

{{fig:rectangle}}`
    },
    "r-origin": {
      kind: "practice",
      answer: "A",
      slug: "1970-ahsme-28",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Take the centroid in {{ref:fig:perp}} as origin and write $A=u$, $B=v$, $C=-u-v$. Perpendicularity gives $u\cdot v=0$. Thus $AC^2+BC^2=5(|u|^2+|v|^2)=5AB^2$. This yields $AB^2=(36+49)/5=17$, choice A.

{{fig:perp}}`
    },
    "r-alt": {
      kind: "practice",
      answer: "B",
      slug: "1986-ahsme-29",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Each side equals twice the area divided by its altitude. Thus $1/4,1/12,1/h$ must satisfy the strict triangle inequalities. Equivalently $1/6<1/h<1/3$, so $3<h<6$. Of the two integers, $4$ repeats a height and $5$ works. To see sufficiency, construct the triangle of reciprocal sides and scale it by the reciprocal of twice its area. Its altitudes then have exactly the requested lengths. The answer is B.`
    },
    "r-short": {
      kind: "practice",
      answer: "4sqrt(35)",
      slug: "2022-bmt-geometry-7",
      solution: String.raw`With the perpendicular landing on $AC$ as in {{ref:fig:short}}, $\sin(A/2)=\sqrt{15}/6$. Thus $\cos A=1/6$ and $\sin A=\sqrt{35}/6$. The circumradius cancels in $BC/AH=\sin A/|\cos A|$. Therefore $BC=4\sqrt{35}$. The positive cosine places $A$ below $90^\circ$, even though another angle may be obtuse.

Why can we use the perpendicular? The only other possible closest point on the segment is $C$. Suppose the foot is beyond it, so $YC=\sqrt{15}$ and $b=AC<6\cos(A/2)$. The cosine law in $AYC$ gives $12b\cos(A/2)=b^2+21$, hence $b^2<21$. The two triangles with common bisector $AY$ have total area $3(b+c)\sin(A/2)$, also $bc\sin(A/2)\cos(A/2)$. Substitution gives $c/b=36/(b^2-15)>6$. By the bisector theorem, $BC=YC(1+c/b)>7\sqrt{15}$. But the distance to the full line is at most $\sqrt{15}$, so $\sin(A/2)\le\sqrt{15}/6$ and $BC=4\tan A\le4\sqrt{35}$. This contradiction rules out the extension.

{{fig:short}}`
    },
    "r-touch": {
      kind: "practice",
      answer: "E",
      slug: "2018-amc-12b-21",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Choose $C=(0,0)$, $A=(12,0)$ and $B=(0,5)$ in {{ref:fig:two-in}}. Then $O=(6,5/2)$, $I=(2,2)$ and $M=(t,t)$ because the tangencies are on the legs. Both contact points lie in the closed circumdisk. At least one is strictly inside because the legs have different lengths. The smaller disk must therefore touch the circumcircle internally, since $t\le5$. Thus

$$(6-t)^2+(5/2-t)^2=(13/2-t)^2.$$

The roots are zero and four. Only $4$ gives a positive radius, and both contacts lie on the legs. The base $IM=2\sqrt2$ and the distance from $O$ to $y=x$ is $7/(2\sqrt2)$. The area is $7/2$, choice E.

{{fig:two-in}}`
    },
    "r-trap": {
      kind: "practice",
      answer: "62",
      slug: "2019-cmimc-geometry-5",
      solution: String.raw`The equal legs leave a horizontal offset of $3$ at each end, so the height is $4$. Use $M=(0,0)$, $A=(3,4)$, $T=(8,4)$ and $H=(11,0)$. In {{ref:fig:trap}} the altitude through $H$ is vertical. The one through $A$ has slope $3/4$ perpendicular to $TH$, so $S=(11,10)$. Splitting at $AH$ gives $[MAH]=22$ and $[ASH]=40$, hence $62$.

{{fig:trap}}`
    },
    "r-cancel": {
      kind: "practice",
      answer: "288",
      hints: [String.raw`What happens to the mixed product in the two squared distances?`],
      slug: "2021-hmmt-february-geometry-6",
      solution: String.raw`In {{ref:fig:cancel}}, choose $O$ as origin. We have $H=A+2M$ and $N=2H-M$. Instead of finding the angle between $H$ and $M$, subtract the equal squares:

$$\begin{aligned}
0&=|2H-M|^2-|H-2M|^2\\
 &=3(|H|^2-|M|^2).
\end{aligned}$$

Hence $OM=7$. The perpendicular bisector gives $BC^2=4(121-49)=288$.

{{fig:cancel}}`
    },
    "r-median": {
      kind: "practice",
      answer: "-1/8",
      slug: "2013-hmmt-february-geometry-5",
      solution: String.raw`Let $MD=x$ in {{ref:fig:chord}}. Intersecting chords give $BM^2=2x^2$, so $BC=2\sqrt2 x$. By the extended sine law $R=2x$. The chord $AD=3x$ now gives $\cos\angle AOD=1-9x^2/(2R^2)=-1/8$. This calculation avoids finding $AB$ or $AC$.

{{fig:chord}}`
    },
    "r-centers": {
      kind: "practice",
      answer: "3",
      slug: "2004-hmmt-february-geometry-8",
      solution: String.raw`The sides are a scaled $3,4,5$ triple. Place the right vertex at the origin and the other two at $(24,0),(0,18)$. In {{ref:fig:centers}}, $I=(6,6)$ from $r=(24+18-30)/2$, $O=(12,9)$ by the hypotenuse midpoint and $G=(8,6)$ by averaging. The horizontal base $IG$ has length $2$ and the height is $3$. The area is $3$.

{{fig:centers}}`
    },
    "h-equal": {
      kind: "practice",
      answer: "C",
      hints: [String.raw`Which three vertices are omitted from the three averages?`],
      slug: "2019-amc-12b-25",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Subtracting the three centroid vectors leaves one third of the differences among $D,A,B$, so $ABD$ is equilateral ({{ref:fig:equal}}). Let $t=\angle BCD$. Then $BD^2=40-24\cos t$. The area is

$$\begin{aligned}
6\sin t+\frac{\sqrt3}4(40-24\cos t)\\
=10\sqrt3+12\sin(t-60^\circ).
\end{aligned}$$

The maximum occurs at $150^\circ$. It is attainable: in triangle $BCD$ the other two angles then sum to $30^\circ$. Adding $60^\circ$ to each keeps both below $180^\circ$, so the external equilateral triangle gives a convex quadrilateral. The answer is C.

{{fig:equal}}`
    },
    "h-union": {
      kind: "practice",
      answer: "112",
      hints: [String.raw`What must be true of all three area shares before and after the half-turn?`],
      slug: "2003-aime-ii-6",
      solution: String.raw`Use area coordinates. The centroid is $(1/3,1/3,1/3)$. A half-turn replaces each coordinate $t$ by $2/3-t$. Thus the common region is exactly the part of the original triangle where no coordinate exceeds $2/3$. This removes three disjoint corner triangles of scale $1/3$ in {{ref:fig:union}}. The original area is $84$, hence the intersection has area $84(1-3/9)=56$. The union has area $168-56=112$.

{{fig:union}}`
    },
    "h-strip": {
      kind: "practice",
      answer: "6sqrt(11)/11",
      hints: [String.raw`What fraction of the full altitude lies between the two parallel tangents?`],
      slug: "2012-smt-geometry-7",
      solution: String.raw`The parallel in {{ref:fig:strip}} cuts away a strip of width $2r$. The altitude from $A$ is $2K/a$, so the scale of the remaining triangle is $1-ar/K=1-a/s$. This is positive by the triangle inequality. Inradii scale the same way. Thus the three smaller radii add to $r(3-(a+b+c)/s)=r$. Heron gives $K=\sqrt{11\cdot6\cdot3\cdot2}=6\sqrt{11}$ and the sum is $6\sqrt{11}/11$.

{{fig:strip}}`
    },
    "h-cut": {
      kind: "practice",
      answer: "sqrt(47/7)",
      hints: [String.raw`Which circle of triangle $AXY$ already has a known contact point on ray $AB$?`],
      slug: "2019-cmimc-geometry-7",
      solution: String.raw`The incircle lies across $XY$ from $A$ in {{ref:fig:cut}}. Its contact with the cutting line lies between the rays $AB$ and $AC$, hence on $XY$. If the circle were inside $AXY$, both $AX$ and $AY$ would exceed $7$, the tangent length from $A$. Their separation would exceed $14\sin(A/2)>5$ by the cosine law.

Put $x=AX$ and $y=AY$. With the circle across the cut, tangents from $X,Y$ along $XY$ have lengths $7-x,7-y$, giving $x+y=9$. The cosine of $A$ is $33/65$. Thus

$$25=(x+y)^2-2xy(1+33/65),$$

so $xy=130/7$. The positive difference is $\sqrt{81-520/7}=\sqrt{47/7}$. Both roots $(9\pm\sqrt{47/7})/2$ lie strictly between $0$ and $7$, as required.

{{fig:cut}}`
    },
    "h-trisect": {
      kind: "practice",
      answer: "2",
      hints: [String.raw`Which of the three smaller angles is also half an angle in a different triangle?`],
      slug: "2023-smt-geometry-7",
      solution: String.raw`Focus on the smaller triangle $ADC$. The bisector $AE$ gives $AD/AC=DE/EC=3/5$. This makes $AD,DC,AC$ a $3,4,5$ triple, so $AD$ is perpendicular to $BC$. Since it also bisects $\angle BAE$, $B$ and $E$ reflect across $AD$ ({{ref:fig:trisect}}). Thus $BD=3/2$ and $BC=11/2$.

The projections from $C$ have the same scale $\cos C=4/5$. Hence $CF=22/5$, $CG=2$, leaving $AF=3/5$ and $AG=3$. Both feet are on the segment, and the difference of ratios is $11/5-1/5=2$.

{{fig:trisect}}`
    },
    "h-two": {
      kind: "practice",
      answer: "59",
      hints: [String.raw`What other circle contains both $X$ and $Y$?`, String.raw`How far from the midpoint of $BC$ does the incircle touch that side?`],
      slug: "2016-cmimc-geometry-7",
      solution: String.raw`Let $M$ be the midpoint of $BC$. The two right angles in {{ref:fig:diameters}} put $X,Y$ on the circle with center $M$ and radius $a/2$. The chord $XY$ passes through $I$, so it is an incircle diameter. The perpendicular bisector then gives $MI^2+r^2=a^2/4$.

The incircle contact on $BC$ is $|97-80|/2=17/2$ from $M$ by equal tangents. Therefore $MI^2=r^2+17^2/4$, giving $a^2-17^2=8r^2$. Heron's formula now splits into just the right factors:

$$r^2=\frac{177-a}{177+a}\cdot\frac{a^2-17^2}{4}.$$

Since $a>17$, cancellation is valid. Thus $177+a=2(177-a)$, or $a=59$. The strict triangle inequalities hold. Conversely this value gives $MI^2+r^2=a^2/4$, so the two ends of the incircle diameter perpendicular to $MI$ are on both circles. Neither can be $B$ or $C$, since those vertices are outside the incircle.

{{fig:diameters}}`
    }
  },
  review: { title: "Review Problems", items: ["r-sign", "r-right", "r-angle", "r-moving", "r-origin", "r-alt", "r-short", "r-touch", "r-trap", "r-cancel", "r-median", "r-centers"] },
  challenge: { title: "Challenge Problems", items: ["h-equal", "h-union", "h-strip", "h-cut", "h-trisect", "h-two"] }
};
