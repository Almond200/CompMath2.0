// Geometry III · curriculum/packets/G3.2.md and tools/curriculum/verify/g3_02.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.2"] = {
  title: "Advanced Triangle Configurations and Metric Relations",
  opening: {
    body: String.raw`Pick any point $P$ inside triangle $ABC$. Join it to the vertices and put a dot at the centroid of each of the three small triangles. Now imagine dragging $P$ almost to $A$. Two of the small triangles are becoming very thin. What happens to the triangle of dots?

{{fig:dots}}

{{item:c-move}}

There is a stronger surprise. The three dots in {{ref:fig:dots}} move together, without even changing the directions of the sides joining them. Write $X,Y,Z$ for the centroids of $PBC,PCA,PAB$, and use the same letters for position vectors. Compare the first two:

$$\begin{aligned}
3X &=P+B+C,\\
3Y &=P+C+A,\\
3(Y-X)&=A-B.
\end{aligned}$$

Thus $XY$ is parallel to $AB$ and a third as long, wherever $P$ is. The same cancellation holds for the other two sides, so the area is always one ninth of the original.

This chapter is about finding the part of a triangle problem that can disappear. One point can carry several ratios at once if we record it by three weights. A distance between two centers can be found without a single vertex coordinate. The area of a triangle of feet can be read from one distance. A chord through a cevian can recover a side we were never given.

### From Geometry II to Geometry III

Geometry II gave you mass points, Ceva, Stewart, the nine-point circle and the symmedian, one theorem at a time. Here the same facts are packed into a few formulas that work everywhere, including outside the triangle, where the old pictures quietly fail. Expect to ask two questions often. Which signs did my picture assume? Which quantity can I compute without locating every point?

### What you need

- Mass points, Ceva and Menelaus, Stewart and the cevian ratio sum (G2.8.2–5).
- Inscribed angles and power of a point (G2.2.1–5), the extended sine law and the cosine law (G2.7.3–5), area and radius relations (G2.7.7).
- Triangle centers (G2.8.1), distances to the sides and the symmedian (G2.8.7–8). Section G2.8.6 met the Euler line, the nine-point circle and the excircles; this chapter rebuilds what it uses.
- Vectors, dot products, projections and area by determinants (G2.13.1–5).
- Directed angles and chords (G3.1.1), a ratio carried by a parallel (G3.1.2) and a circle found from two right angles (G3.1.3).
- The double-angle formulas (A2.17.1, A2.17.5).`
  },
  sections: {
    "G3.2.1": {
      body: String.raw`Let $BC=6$ and put $D$ on the line $BC$ with $CD=2$. There are two places for $D$. Before reading on, find each one as a weighted average of $B$ and $C$.

{{fig:line}}

The mass-point rule from Section G2.8.2 puts masses at $B$ and $C$ inversely proportional to $BD$ and $DC$. Between the endpoints, $BD=4$ and $DC=2$ give masses $1$ and $2$, so $D=\tfrac13B+\tfrac23C$. Now try the same rule for the point $E$ beyond $C$ in {{ref:fig:line}}, where $BE=8$ and $EC=2$. Masses $2$ and $8$ give the average $\tfrac15B+\tfrac45C$, which is $4.8$ units from $B$. That point is between $B$ and $C$, but $E$ is not. Positive masses can only produce points between their endpoints, so the rule has quietly put the point in the wrong order.

### Signed division

The repair is to measure along an oriented line. Choose a direction on line $BC$ and give every point a coordinate. For two points on the line, write $[UV]$ for the coordinate of $V$ minus the coordinate of $U$. This signed length is used only between two letters on one line; ordinary $UV$ stays positive. If $D=B+t(C-B)$ then

$$\begin{aligned}
[BD]&=t\,[BC],\\
[DC]&=(1-t)\,[BC],\\
D&=(1-t)B+tC.
\end{aligned}$$

The weights $1-t$ and $t$ always add to one, and for $D\ne C$ the signed ratio is $[BD]/[DC]=t/(1-t)$. For $E$ we get $t=4/3$, hence $E=-\tfrac13B+\tfrac43C$ and $[BE]/[EC]=8/(-2)=-4$. The negative weight at $B$ is exactly what pushes the average past $C$. In mass-point language the masses are $-2$ at $B$ and $8$ at $C$.

The same numbers come from areas. Join both points to a vertex $A$ off the line. The oriented areas $[ABD]_s$ and $[ADC]_s$ are determinants that depend linearly on $D$, and the two triangles have the same height. So their ratio is again $[BD]/[DC]$, with the sign recording whether $D$ is between $B$ and $C$.

{{item:c-weight}}

### Area coordinates

A point $P$ in the plane is described the same way, with one more weight.

:::definition weights | Signed area coordinates | ; area coordinates
For a nondegenerate triangle $ABC$ and any point $P$, set
$$\alpha=\frac{[PBC]_s}{[ABC]_s},\quad \beta=\frac{[PCA]_s}{[ABC]_s},\quad \gamma=\frac{[PAB]_s}{[ABC]_s},$$
using oriented areas in the order written. The triple $(\alpha,\beta,\gamma)$ is the triple of __area coordinates__ (normalized barycentric coordinates) of $P$.
:::

{{fig:weights}}

The three small triangles in {{ref:fig:weights}} fill $ABC$ when $P$ is inside, so the weights are positive and add to one. Outside, one or two of the areas change orientation and the matching weights become negative, but the sum is still one, because the three oriented areas always add to $[ABC]_s$ (G2.13.4).

:::theorem recon | Reconstruction from area coordinates | ; reconstruction
Every point satisfies $P=\alpha A+\beta B+\gamma C$ with $\alpha+\beta+\gamma=1$. Conversely, if $P=\alpha' A+\beta' B+\gamma' C$ with $\alpha'+\beta'+\gamma'=1$, then $(\alpha',\beta',\gamma')$ are the area coordinates of $P$.
:::

__Proof.__ Write $P=A+u(B-A)+v(C-A)$, which is possible because $B-A$ and $C-A$ are independent. Take the determinant with $C-A$. The left side gives twice $[PCA]_s$ and the right side gives $u$ times twice $[ABC]_s$, so $u=\beta$. The determinant with $B-A$ gives $v=\gamma$ in the same way. Expanding gives $P=(1-\beta-\gamma)A+\beta B+\gamma C$, and the first coefficient is $\alpha$ because the three weights add to one. For uniqueness, subtract two such expressions. The difference is $(\beta-\beta')(B-A)+(\gamma-\gamma')(C-A)=0$, and independence forces equal weights. $\square$

Now read a ratio off the weights. If $\beta+\gamma\ne0$, set $D=(\beta B+\gamma C)/(\beta+\gamma)$. Then $D$ is on line $BC$, and $P=\alpha A+(1-\alpha)D$ puts $D$ on line $AP$. Signed division gives

$$\frac{[BD]}{[DC]}=\frac{\gamma}{\beta}\qquad(\beta\ne0),\qquad \frac{[AP]}{[AD]}=1-\alpha.$$

Four special cases deserve separate words.

- A zero coordinate, such as $\alpha=0$, means $P$ is on line $BC$ itself.
- A negative coordinate means $P$ is outside, across the corresponding side line from that vertex.
- If $\beta=0$ but $\gamma\ne0$, then $D=C$ and the quotient $[BD]/[DC]$ is undefined. Nothing is wrong with the point. Only the ratio has no value.
- If $\beta+\gamma=0$ and $P\ne A$, there is no point $D$ at all. Then $\alpha=1$ and $P-A=\beta(B-C)$, so line $AP$ is parallel to $BC$.

{{fig:parallel}}

Look at the point with weights $(1,1,-1)$ in {{ref:fig:parallel}}. It is $P=A+B-C$, so the displacement from $A$ to $P$ equals the displacement from $C$ to $B$. A search for where $AP$ crosses $BC$ would fail, and the zero pair sum warns us in advance. Notice that the weights of $P$ still add to one: $P$ is an honest point and only the cevian direction is special. In Section G3.7.2 we will meet triples whose total is zero, and there the triple itself is a direction rather than a point. Until then every triple in this book adds to one.

{{item:c-pair}}

{{item:e-network}}

{{item:e-external}}

### Practice

{{item:p-net}}

{{item:p-smt}}

{{item:p-cycle}}`
    },
    "G3.2.2": {
      body: String.raw`How far apart are the centers of the incircle and the circumcircle? Finding both centers in coordinates is possible, but we would have to invent a shape for a triangle that was only described by its lengths. Area coordinates avoid the shape.

Use $a=BC$, $b=CA$, $c=AB$, semiperimeter $s$, area $K$, circumradius $R$ and inradius $r$. In {{ref:fig:in}} the distances from $I$ to the three sides are all $r$.

{{fig:in}}

{{item:c-in}}

So $I$ has area coordinates $(a,b,c)/(2s)$. The useful idea is to put the origin at the other center $O$, so that $|A|=|B|=|C|=R$.

### A weighted average of squares

Take any point $P$ with area coordinates $(\alpha,\beta,\gamma)$. In $R^2-|P|^2$ write $R^2$ as $R^2(\alpha+\beta+\gamma)^2$ and $|P|^2$ as $|\alpha A+\beta B+\gamma C|^2$. The squared terms cancel because $|A|^2=R^2$. The coefficient of $2\beta\gamma$ is $R^2-B\cdot C$, and $2R^2-2B\cdot C=|B-C|^2=a^2$. The other two pairs work the same way.

:::theorem leibniz | Distance from the circumcenter | ; circumcenter distance
If $P$ has area coordinates $(\alpha,\beta,\gamma)$, then
$$R^2-OP^2=\beta\gamma\,a^2+\gamma\alpha\,b^2+\alpha\beta\,c^2.$$
:::

The right side uses only side lengths and weights, so no vertex coordinates are needed. At $I$ it is $abc(a+b+c)/(2s)^2=abc/(2s)$. With $abc=4RK$ and $K=rs$ (G2.7.7) this is $2Rr$.

:::theorem euler | Euler's incenter relation | ; incenter relation
For every nondegenerate triangle, $OI^2=R(R-2r)$. In particular $R\ge2r$, with equality exactly for an equilateral triangle.
:::

__Proof.__ The identity is {{ref:leibniz}} at $I$, computed above. The inequality holds because a squared distance is not negative. If $R=2r$ then $I=O$, so the three sides are chords at the same distance $r$ from $O$. They have equal lengths, and the triangle is equilateral. The converse is symmetry. $\square$

{{item:e-center}}

{{item:c-equal}}

### What a negative weight means here

An excircle needs a point at equal distance from all three side lines. A point on the internal bisector at $A$ is equally far from lines $AB$ and $AC$. Both bisectors of the angles between two crossing lines consist of points equally far from the two lines, so a point on the external bisector at $B$ is equally far from lines $BA$ and $BC$. So the point $J$ where the internal bisector at $A$ meets the external bisector at $B$ is equally far, say $r_a$, from all three lines. It also lies on the external bisector at $C$. This is the excenter opposite $A$ in {{ref:fig:ex}}.

{{fig:ex}}

Now use signs. The excenter $J$ lies inside angle $A$, so it is on the same side of $AB$ as $C$ and on the same side of $AC$ as $B$, but across $BC$ from $A$. The three oriented subareas are therefore $-ar_a/2$, $br_a/2$ and $cr_a/2$. They add to $K$:

$$K=\tfrac12 r_a(b+c-a)=(s-a)\,r_a.$$

This is the exradius formula (G2.8.6), and it shows that $J$ has weights proportional to $(-a,b,c)$. Normalizing divides by $b+c-a=2(s-a)$. Put these weights into {{ref:leibniz}}. The numerator becomes $abc(a-b-c)$, so

$$R^2-OJ^2=\frac{-abc}{2(s-a)}=-2Rr_a.$$

:::theorem euler-ex | The excenter relation | ; excenter relation
The excenter $I_a$ opposite $A$ (the point $J$ above) satisfies $OI_a^2=R^2+2Rr_a$.
:::

The plus sign says every excenter lies outside the circumcircle.

{{item:e-contact}}

### Practice

{{item:p-radii}}

{{item:p-reflection}}

{{item:p-twocenters}}`
    },
    "G3.2.3": {
      body: String.raw`Drop perpendiculars from a point $P$ to the three side lines. The feet $D,E,F$ on $BC,CA,AB$ form the __pedal triangle__ of $P$. Section G2.5.4 showed that the three feet are collinear when $P$ is on the circumcircle; this is the Simson line. Collinear feet make a triangle of area zero. Does the area grow in a controlled way as $P$ moves off the circle?

We first look at one special pedal triangle, the one belonging to the orthocenter $H$, whose feet are the feet of the altitudes.

### Feet as midpoints

There is a circle through the three altitude feet, the nine-point circle of Section G2.8.6. We build it here from the reflections. A midpoint is easier to put on a circle than a foot, because a midpoint suggests a dilation of factor $1/2$. Can we make each foot a midpoint?

{{fig:nine}}

Reflect $H$ across $BC$ to $T$, as in {{ref:fig:nine}}. The foot $D$ is the midpoint of $HT$. Reflection reverses directed angles, so $\measuredangle BTC=-\measuredangle BHC$. The lines $HB$ and $HC$ are perpendicular to $CA$ and $AB$, so $\measuredangle BHC=\measuredangle(CA,AB)=-\measuredangle BAC$. Hence $\measuredangle BTC=\measuredangle BAC$, and by the directed chord test (G3.1.1) $T$ lies on the circumcircle. If $T$ coincides with $B$ or $C$ it is on the circle already. In a right triangle $H$ is the right-angle vertex, two of the feet coincide with it, and the reflections are direct to check.

{{item:c-half}}

:::theorem nine | Nine points by a half-scale map | ; half-scale construction
In a nondegenerate triangle the dilation about $H$ with factor $1/2$ sends the circumcircle to a circle with center $N$, the midpoint of $OH$, and radius $R/2$. The image circle passes through the altitude feet, the three side midpoints and the midpoints of $AH,BH,CH$. Some of these points can coincide.
:::

__Proof.__ The reflected points give the feet, and the vertices give the midpoints of $AH,BH,CH$. Put the origin at $O$. The point $A+B+C$ lies on the altitude from $A$, because $(B+C)\cdot(B-C)=|B|^2-|C|^2=0$, and by symmetry it lies on all three altitudes, so $H=A+B+C$. For the side $BC$ use the antipode $U=-A$ of $A$. Then $(H+U)/2=(B+C)/2$, the midpoint of $BC$. The other two sides follow by relabeling. Nothing here assumed an acute triangle, so the circle also contains feet that fall on extensions of the sides. $\square$

### The area of a pedal triangle

Now let $P$ be any point with area coordinates $(\alpha,\beta,\gamma)$. Keep the order $D,E,F$ even when a foot falls on an extension, and measure each distance to a side with a sign.

:::definition height | Signed height | ; signed height
Let $d_a$ be the distance from $P$ to line $BC$, taken positive on the side containing $A$ and negative on the other side. Define $d_b$ and $d_c$ the same way.
:::

Since $[PBC]_s=\tfrac12 a\,d_a$, the weights give $d_a=2K\alpha/a$, and similarly for the others. Take $ABC$ counterclockwise and let $n_a,n_b,n_c$ be unit normals pointing into the triangle. Then $D=P-d_a n_a$, and likewise for $E$ and $F$.

{{fig:pedal-proof}}

Split $DEF$ at $P$ as in {{ref:fig:pedal-proof}}. Oriented areas add even when $P$ is outside $DEF$, so

$$\begin{aligned}
2[DEF]_s={}&\det(E-P,F-P)\\
&+\det(F-P,D-P)\\
&+\det(D-P,E-P).
\end{aligned}$$

The first term is $d_bd_c\det(n_b,n_c)$. The inward normals to $CA$ and $AB$ make an angle of $180^\circ-A$, and with the counterclockwise order the determinant is $\sin A$. Substituting $d_b$, $d_c$, the extended sine law $\sin A=a/(2R)$ and $abc=4RK$,

$$d_bd_c\sin A=\frac{4K^2\beta\gamma}{bc}\cdot\frac{a}{2R}=\frac{K\beta\gamma a^2}{2R^2}.$$

Add the three terms and use {{ref:leibniz}}.

:::theorem pedal | Signed pedal area | the pedal area formula
For any point $P$, the pedal triangle $DEF$ satisfies
$$\frac{[DEF]_s}{[ABC]_s}=\frac{R^2-OP^2}{4R^2}.$$
:::

{{item:c-quarter}}

Several facts now come out at once.

- At a vertex, say $P=A$, two feet coincide with $A$ and the area is zero. The formula agrees, because $OA=R$.
- The area is zero exactly when $OP=R$. So the feet are collinear if and only if $P$ is on the circumcircle. This proves the Simson line and its converse together, and {{ref:fig:simson}} shows one such line.
- Inside the circumcircle the pedal triangle has the orientation of $ABC$. Outside, the orientation reverses. Ordinary area is the absolute value, so take absolute values only at the end.

{{fig:simson}}

### The orthocenter case

Expanding $|A+B+C|^2$ with $2A\cdot B=2R^2-c^2$ and its two partners gives $OH^2=9R^2-(a^2+b^2+c^2)$. Write $a=2R\sin A$ and so on. The double-angle formulas give

$$\begin{aligned}
\sin^2A+\sin^2B&=1-\cos(A+B)\cos(A-B)\\
&=1+\cos C\cos(A-B),
\end{aligned}$$

and adding $\sin^2C=1+\cos C\cos(A+B)$ gives $\sin^2A+\sin^2B+\sin^2C=2+2\cos A\cos B\cos C$. Then {{ref:pedal}} becomes

$$[DEF]_s=2K\cos A\cos B\cos C.$$

For an acute triangle the orthic triangle has the orientation of $ABC$. For an obtuse triangle the signed area is negative, which matches $H$ lying outside the circumcircle. For a right triangle the formula gives zero. Indeed two feet coincide with the right-angle vertex, so the orthic triangle collapses to a segment.

{{fig:orthic}}

{{item:e-orthic-area}}

{{item:e-pedal}}

### Practice

{{item:p-feet}}

{{item:p-pedal}}

{{item:p-hexagon}}`
    },
    "G3.2.4": {
      body: String.raw`A point $P$ is twice as far from $A$ as from $B$, and $AB=6$. On the segment $AB$ there is just one such point. On the whole line there is another. Find them before looking at the plane.

{{item:c-line}}

Put $A=(0,0)$ and $B=(6,0)$ as in {{ref:fig:ratio}}. In the plane the condition is $x^2+y^2=4((x-6)^2+y^2)$, and completing the square gives

$$(x-8)^2+y^2=16.$$

{{fig:ratio}}

The two points on the line, $4$ and $12$, are the ends of a diameter. That is not a coincidence, and the reason gives a way to draw the circle without algebra.

{{fig:apol}}

Take any $P$ off the line with $PA/PB=2$, as in {{ref:fig:apol}}. The internal bisector of $\angle APB$ meets $AB$ at a point dividing it in the ratio $PA:PB=2:1$ (the bisector theorem). That is the fixed point $L=4$. The external bisector at $P$ meets line $AB$ at a point $T$ with $TA:TB=2:1$, which is the fixed point $12$. The two bisectors are perpendicular, so $\angle LPT=90^\circ$ and $P$ lies on the circle with diameter $LT$.

:::theorem locus | Apollonius circle | ; ratio locus
For distinct points $A,B$ and $k>0$ with $k\ne1$, the points $P$ with $PA/PB=k$ form the circle whose diameter has endpoints dividing $AB$ internally and externally in the ratio $k:1$. For $k=1$ the locus is the perpendicular bisector of $AB$.
:::

__Proof.__ The bisector argument shows every point of the locus is on the circle. For the converse, take $A=(0,0)$ and $B=(d,0)$ with $d>0$ and expand the squared condition:

$$(1-k^2)(x^2+y^2)+2k^2dx=k^2d^2.$$

For $k=1$ this is $x=d/2$. Otherwise divide by $1-k^2$. The equation describes a circle centered on the axis at $k^2d/(k^2-1)$, and setting $y=0$ gives the two intercepts $kd/(k+1)$ and $kd/(k-1)$. These are the division points, so this circle is the one in the theorem. Every step can be reversed, because both distances and $k$ are positive, so every point of the circle satisfies $PA/PB=k$. $\square$

Two habits make these problems safe. First, a second condition usually meets the circle in two points, and those two points can give one answer or two. Second, a ratio circle can touch another circle, and then the two positions merge into one.

{{item:e-locus}}

{{item:e-ratio}}

### Practice

{{item:p-both}}

{{item:p-touch}}

{{item:p-radius}}`
    },
    "G3.2.5": {
      body: String.raw`So far we started with a point and computed a number. Now turn the question around. Which points have a pedal triangle of area $3$ in the right triangle with legs $8$ and $6$? An answer must describe every such point, and a claim that a value is the largest must come with a point where it is reached.

### Reading a locus from a formula

Ordinary area is the absolute value of the signed area. If the pedal triangle of $P$ has ordinary area $S$, then {{ref:pedal}} gives $|R^2-OP^2|=4R^2S/K$, so

$$OP^2=R^2\Bigl(1-\frac{4S}{K}\Bigr)\quad\text{or}\quad OP^2=R^2\Bigl(1+\frac{4S}{K}\Bigr).$$

Each equation describes a circle about $O$, a single point or nothing.

- If $S=0$, both equations give the circumcircle.
- If $0<S<K/4$, there are two circles, one inside and one outside the circumcircle.
- If $S=K/4$, the first equation gives the single point $O$ and the second a circle of radius $R\sqrt2$.
- If $S>K/4$, the first equation has no solution and only the outer circle remains.

{{item:e-inverse}}

### Sums and differences of squares

Another common reduction uses two squared distances. Let $M$ be the midpoint of $BC$, let $u$ be the vector from $M$ to $B$ and $v$ the vector from $M$ to $P$. Then

$$\begin{aligned}
PB^2+PC^2&=|v-u|^2+|v+u|^2\\
&=2PM^2+\tfrac12BC^2,\\
PB^2-PC^2&=-4\,u\cdot v.
\end{aligned}$$

The first line is the median identity (G2.5.5). It says that a fixed sum of squares puts $P$ on a circle about $M$, which shrinks to $M$ at the smallest possible sum and is empty below it. The second says a fixed difference puts $P$ on a line perpendicular to $BC$, because $u\cdot v$ is a multiple of the projection of $v$ onto $BC$.

{{item:e-projection}}

### The extreme must be reached

Ordinary lengths behave differently from squares. For a sum of distances, a bound from the triangle inequality is only useful if equality can happen inside the allowed region. Sometimes a constraint turns two distances into a third before anything has to be minimized.

{{item:e-three}}

### Practice

{{item:p-locus}}

{{item:p-median}}

{{item:p-unequal}}`
    },
    "G3.2.6": {
      body: String.raw`Section G3.2.3 measured the area of the orthic triangle. Its side lengths are even simpler, and they lead to its perimeter. Let $D,E,F$ be the feet of the altitudes from $A,B,C$, and suppose first that the triangle is acute.

{{fig:scale}}

In {{ref:fig:scale}} the right angles at $E$ and $F$ put both feet on the circle with diameter $BC$. That gives one way to compare angles. A shorter route uses the right triangles directly: $AE=AB\cos A$ and $AF=AC\cos A$. So triangles $AEF$ and $ABC$ share the angle at $A$ and have proportional sides around it, with $E$ matched to $B$ and $F$ to $C$.

{{item:c-scale}}

Every length of $AEF$ is $\cos A$ times the matching length of $ABC$. In particular

$$EF=a\cos A,$$

and the altitude from $A$ to $EF$ is $\cos A$ times the altitude $AD$. So a ratio of two altitudes from $A$ is enough to recover $\cos A$.

:::theorem orthic-perimeter | Perimeter of the orthic triangle | ; orthic perimeter
In an acute triangle the orthic triangle has sides $a\cos A$, $b\cos B$, $c\cos C$ and perimeter $2K/R$.
:::

__Proof.__ Use the extended sine law and then the double-angle formula:

$$\begin{aligned}
&a\cos A+b\cos B+c\cos C\\
&=2R(\sin A\cos A+\sin B\cos B+\sin C\cos C)\\
&=R(\sin2A+\sin2B+\sin2C).
\end{aligned}$$

Because $A+B=180^\circ-C$, the sum-to-product formula gives $\sin2A+\sin2B=2\sin C\cos(A-B)$, while $\sin2C=2\sin C\cos C=-2\sin C\cos(A+B)$. So

$$\begin{aligned}
&\sin2A+\sin2B+\sin2C\\
&=2\sin C\bigl(\cos(A-B)-\cos(A+B)\bigr)\\
&=4\sin A\sin B\sin C.
\end{aligned}$$

Finally $K=abc/(4R)=2R^2\sin A\sin B\sin C$, so the perimeter is $4R\sin A\sin B\sin C=2K/R$. $\square$

Which form is better depends on the data. With all three sides, $2K/R$ needs only Heron's formula and $abc=4RK$. With one side, its altitude and $\cos A$, the radius comes from $a=2R\sin A$.

{{item:e-perimeter}}

### When an angle is obtuse

If $A$ is obtuse, the feet $E$ and $F$ fall on the extensions of $AC$ and $AB$ beyond $A$. The right triangles now give $AE=AB\,|\cos A|$, and the same comparison gives $EF=a\,|\cos A|$. Each side of the orthic triangle carries an absolute value. The sum $a\cos A+b\cos B+c\cos C$ is still $2K/R$, but with one negative term it is no longer the perimeter.

{{fig:obtuse}}

{{item:e-obtuse}}

### Practice

{{item:p-ef}}

{{item:p-obtuse}}

{{item:p-hmmt}}`
    },
    "G3.2.7": {
      body: String.raw`Extend a cevian $AD$ past $D$ until it meets the circumcircle again at $M$. Two chords now cross at $D$, so the power of $D$ (G2.2.5) gives

$$AD\cdot DM=BD\cdot DC.$$

{{fig:power}}

This holds for every cevian with $D$ between $B$ and $C$, as in {{ref:fig:power}}. It ties one unknown on the cevian to two pieces of the base, which is often the missing equation.

### The bisector and the arc midpoint

Let $AD$ bisect angle $A$. Equal inscribed angles cut equal arcs, so $M$ is the midpoint of arc $BC$ not containing $A$, and $MB=MC$.

{{fig:midarc}}

In {{ref:fig:midarc}}, $\angle MBD=\angle MBC=\angle MAC=\angle BAM$. Triangles $MDB$ and $MBA$ also share the angle at $M$, so they are similar and

$$MB^2=MD\cdot MA.$$

The same two inscribed angles show that triangles $ABD$ and $AMC$ are similar, so $AD\cdot AM=bc$. Subtracting the power relation gives the bisector length:

$$AD^2=AD\cdot AM-AD\cdot DM=bc-BD\cdot DC.$$

{{item:c-arc}}

Which of these survives if $AD$ is a median instead? The power relation does, and it becomes $AD\cdot DM=BD^2$. The other two depend on $M$ being the arc midpoint, so they are lost.

{{item:e-bisector}}

### Two isogonal cevians

Two cevians $AD$ and $AE$ are __isogonal__ if they make equal angles with the two sides at $A$, so $\angle BAD=\angle EAC$ (G2.8.8). Compare areas over the common heights from $A$:

$$\frac{BD}{DC}=\frac{c\sin\angle BAD}{b\sin\angle DAC},\qquad \frac{BE}{EC}=\frac{c\sin\angle BAE}{b\sin\angle EAC}.$$

Since $\angle BAD=\angle EAC$ and $\angle DAC=\angle BAE$, the sines cancel in the product.

:::theorem isogonal-product | Product of isogonal ratios | ; isogonal ratio product
If $D$ and $E$ lie on segment $BC$ and $AD,AE$ are isogonal, then
$$\frac{BD}{DC}\cdot\frac{BE}{EC}=\frac{c^2}{b^2}.$$
:::

With $D$ the midpoint, $E$ is the foot of the symmedian and $BE/EC=c^2/b^2$, the ratio from Section G2.8.8. With $D$ on the bisector, $E=D$ and the ratio is $c/b$, as it should be. Several cevians that are conjugate to each other at once wait until Section G3.7.4.

{{item:e-sym}}

### Practice

{{item:p-pumac}}

{{item:p-iso}}

{{item:p-shapes}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A point can be written as a weighted average of the vertices, with weights given by signed areas that add to one. Negative weights put the point outside, and a zero pair sum turns a cevian into a parallel. With the origin at the circumcenter, the same weights measure $R^2-OP^2$ using side lengths alone. That one identity gives Euler's distance $OI^2=R(R-2r)$, the excenter relation $OI_a^2=R^2+2Rr_a$ and the pedal area $(R^2-OP^2)/(4R^2)$ times the triangle. The orthic triangle has sides $a|\cos A|$, a fixed ratio of distances gives an Apollonius circle, and a cevian that meets the circumcircle again carries the power relation $AD\cdot DM=BD\cdot DC$.

### Signals to look for

- A mass-point picture with a point outside a segment: use signed weights.
- Two radii and a center distance in the same problem: try $OI^2=R(R-2r)$ or its excenter version.
- Three feet of perpendiculars: try the pedal area formula. Collinear feet mean a point on the circumcircle.
- A fixed ratio of two distances: draw the circle on the two division points. A fixed sum of squares gives a circle about a midpoint, and a fixed difference gives a perpendicular line.
- A largest or smallest value: it is an answer only once a point reaching it is found.
- An altitude foot on an extension: the angle is obtuse, and every orthic length needs an absolute value.
- A bisector extended to the circumcircle: use $MB^2=MD\cdot MA$ and $AD\cdot AM=bc$.

### Where this goes next

Many circles appeared here: the circle through the feet, circles of fixed ratio and circles of fixed pedal area. Chapter G3.3 asks where two circles give the same power, even when they do not meet. Area coordinates return with homogeneous triples in Chapter G3.7.

### Reference cards

- [[barycentric-coordinates]] Area coordinates and the point they rebuild.
- [[mass-points]] The balance reading of a ratio.
- [[euler-distance-theorem]] The distance $OI$ and the inequality $R\ge2r$.
- [[exradii]] The three external radius formulas.
- [[nine-point-circle]] The half-scale circle through the midpoints and the feet.
- [[pedal-triangle]] The pedal triangle and its signed area.
- [[apollonius-circle]] The circle of points whose distances to two points have a fixed ratio.`
  },
  items: {
    "c-move": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which prediction fits the three moving centroids?`,
      choices: [String.raw`It shrinks to a segment.`, String.raw`It keeps the same size and shape.`, String.raw`One side stays fixed and the other two change.`],
      solution: String.raw`All three centroids move by one third of the same displacement of $P$. Even when two of the small triangles collapse, their centroids still exist and do not coincide.`
    },
    "c-weight": {
      kind: "checkpoint",
      answer: "-1/3",
      q: String.raw`Take $B=0$ and $C=6$ on a number line, and $D=-3$. What is the signed ratio $[BD]/[DC]$?`,
      solution: String.raw`$[BD]=-3-0=-3$ and $[DC]=6-(-3)=9$, so the ratio is $-1/3$ ({{ref:fig:c-weight}}). The negative sign says $D$ is outside the segment, here beyond $B$.

{{fig:c-weight}}`
    },
    "c-pair": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A point $P$ has area coordinates $(1,\tfrac32,-\tfrac32)$. Where does line $AP$ meet line $BC$?`,
      choices: [String.raw`Between $B$ and $C$.`, String.raw`Beyond $C$.`, String.raw`Nowhere, because $AP$ is parallel to $BC$.`],
      solution: String.raw`The weights of $B$ and $C$ add to zero, so $P-A=\tfrac32(B-C)$ ({{ref:fig:c-pair}}). The line $AP$ runs in the direction of $BC$ and never meets it.

{{fig:c-pair}}`
    },
    "e-network": {
      kind: "example",
      title: String.raw`Read two cevians without solving two equations`,
      problem: String.raw`Let $BD:DC=2:3$ and $CE:EA=4:1$. The lines $AD$ and $BE$ meet at $P$. If $AD=20$, find $AP$.`,
      solution: String.raw`In {{ref:fig:weights}} the first ratio sets $\beta:\gamma=3:2$, because $[BD]/[DC]=\gamma/\beta$. The second sets $\alpha:\gamma=4:1$ in the same way. Using the same $\gamma$ gives $\alpha:\beta:\gamma=8:3:2$. Thus $AP/AD=1-\alpha=5/13$ and $AP=100/13$. The large weight on $A$ puts $P$ nearer $A$ than $D$, as expected. Finding the intersection in coordinates would require choosing the shape of a triangle we were never given.`
    },
    "e-external": {
      kind: "example",
      title: String.raw`A negative share`,
      problem: String.raw`Take $BC=10$ and $D$ beyond $C$ with $CD=5$. The midpoint $P$ of $AD$ lies on line $BE$ with $E$ on line $CA$. Find $CE/EA$ using ordinary lengths.`,
      solution: String.raw`Measure along $BC$. Signed division gives $D=-\tfrac12B+\tfrac32C$, so $P=\tfrac12A-\tfrac14B+\tfrac34C$. The negative coefficient records that $P$ lies across $AC$ from $B$ ({{ref:fig:negative}}). Drop the $B$ term and normalize the rest: $E=(2A+3C)/5$. Thus $CE/EA=2/3$. The negative weight belongs to $B$, so $E$ is still between $C$ and $A$.

{{fig:negative}}`
    },
    "p-net": {
      kind: "practice",
      answer: "7/12",
      problem: String.raw`In {{ref:fig:weights}} take the divisions $BD:DC=2:5$ and $CE:EA=5:2$, where $D$ is on $BC$ and $E$ is on $CA$. Find $AP/AD$, where $P$ is the intersection of $AD$ and $BE$.`,
      solution: String.raw`The first ratio gives $\beta:\gamma=5:2$ and the second gives $\alpha:\gamma=5:2$. So the weights are $5:5:2$ and $\alpha=5/12$. Then $AP/AD=1-\alpha=7/12$.`
    },
    "p-smt": {
      kind: "practice",
      answer: "9/4",
      slug: "2019-smt-geometry-7",
      solution: String.raw`In {{ref:fig:smt}}, $M$ is two thirds of the way from $A$ to $B$, so a point of $CM$ has weights at $A,B$ in the ratio $1:2$. The point $E$ also lies on $BG$, where the weights of $A$ and $C$ agree. Thus $E=(A+2B+C)/4$, and likewise $F=(A+B+2C)/4$. Therefore $EF$ is parallel to $BC$ with $EF=BC/4$, and both points are one quarter of the altitude above $BC$. Heron gives $[ABC]=\sqrt{18\cdot9\cdot8\cdot1}=36$, so $[DEF]=[ABC]/16=9/4$.

{{fig:smt}}`
    },
    "p-cycle": {
      kind: "practice",
      answer: "84/13",
      slug: "2022-cmimc-geometry-division-2-6",
      solution: String.raw`The definitions in {{ref:fig:cycle}} give $3Y=A+B+X$, $3Z=B+C+Y$ and $3X=C+A+Z$. Substituting twice yields $13X=5A+2B+6C$. Cycling gives $13Y=6A+5B+2C$ and $13Z=2A+6B+5C$. All weights are positive. In the basis from $A$ toward $B,C$, the two edge vectors from $X$ have coordinates $(3,-4)/13$ and $(4,-1)/13$. Their determinant is $13/169=1/13$, so the area is $1/13$ of $[ABC]=84$ (Heron), which is $84/13$.

{{fig:cycle}}`
    },
    "c-in": {
      kind: "checkpoint",
      answer: "3/8",
      q: String.raw`For sides $a=15$, $b=13$, $c=12$, what fraction of the area is $[IBC]$?`,
      solution: String.raw`The heights from $I$ all equal $r$, so the three areas are in the ratio of the bases ({{ref:fig:c-in}}). The first fraction is $15/40=3/8$.

{{fig:c-in}}`
    },
    "e-center": {
      kind: "example",
      title: String.raw`Recover a missing radius`,
      problem: String.raw`A triangle has $OI=5$ and $r=3$. What must its circumradius be, and does such a triangle exist?`,
      solution: String.raw`Euler's relation gives $R^2-6R-25=0$ ({{ref:fig:e-center}}). The roots are $3\pm\sqrt{34}$, and only $3+\sqrt{34}$ is positive. It exceeds $2r=6$, so the inequality allows it.

To see that a triangle really exists, try isosceles shapes. Take equal sides $1$ and let $u$ be the sine of half the apex angle. The base is $2u$ and the height is $h=\sqrt{1-u^2}$. Then $r=uh/(1+u)$ and $R=1/(2h)$, so $r/R=2u(1-u)$. As $u$ runs from $0$ to $1$ this ratio takes every value from $0$ up to $1/2$. Here $r/R=3/(3+\sqrt{34})$ is below $1/2$, so some shape works, and scaling gives the required radii.

{{fig:e-center}}`
    },
    "c-equal": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Which pair cannot be the circumradius $R$ and inradius $r$ of a triangle?`,
      choices: [String.raw`$R=10$, $r=3$`, String.raw`$R=10$, $r=5$`, String.raw`$R=10$, $r=6$`],
      solution: String.raw`The pair $(10,6)$: it would give $OI^2=R(R-2r)=10\cdot(-2)=-20$. The pair $(10,5)$ gives $OI=0$, and an equilateral triangle has it. The pair $(10,3)$ gives $OI^2=40$, and the isosceles triangles of {{ref:e-center}} reach every ratio $\tfrac rR$ up to $\tfrac12$, so some triangle has it.`
    },
    "e-contact": {
      kind: "example",
      title: String.raw`Build a triangle from pieces of its perimeter`,
      problem: String.raw`In {{ref:fig:in}}, the tangent lengths from $A,B,C$ to the incircle are $7,6,8$, respectively. Find the exradius opposite $A$ and the squared distance $OI_a^2$.`,
      solution: String.raw`Add adjacent tangent lengths to get $a=14$, $b=15$, $c=13$. Thus $s=21$, $K=\sqrt{21\cdot7\cdot6\cdot8}=84$, $R=abc/(4K)=65/8$ and $r_a=K/(s-a)=84/7=12$. The excenter relation gives $OI_a^2=(65/8)^2+2\cdot\tfrac{65}8\cdot12=\tfrac{65}8\cdot\tfrac{257}8=16{,}705/64$. Using $r=4$ in place of $r_a$ would put the wrong center into the calculation; it would give $OI^2=65/64$ instead.`
    },
    "p-radii": {
      kind: "practice",
      answer: "5",
      problem: String.raw`A triangle has $OI=1$ and inradius $12/5$. Find its circumradius.`,
      solution: String.raw`Euler's relation gives $R^2-\tfrac{24}5R-1=0$, so $R=5$ or $R=-1/5$ ({{ref:fig:p-radii}}). Only $5$ is positive, and $5\ge 2\cdot\tfrac{12}5$, so the inequality allows it. The isosceles family of {{ref:e-center}} contains a shape with $r/R=12/25$.

{{fig:p-radii}}`
    },
    "p-twocenters": {
      kind: "practice",
      answer: "16",
      problem: String.raw`Triangle $ABC$ has circumradius $10$. Its incenter $I$ and the excenter $J$ opposite $A$ satisfy $OI=2\sqrt5$ and $OJ=2\sqrt{85}$, where $O$ is the circumcenter. Find $BC$.`,
      solution: String.raw`__The two radii.__ {{ref:euler}} gives $20=100-20r$, so $r=4$. {{ref:euler-ex}} gives $340=100+20r_a$, so $r_a=12$.

__The perimeter and $BC$.__ The area is $K=rs$ and also $K=(s-a)r_a$, so
$$4s=12(s-a),\qquad a=\tfrac23s.$$
A second relation comes from the angle at $A$. The incircle touches line $AB$ at distance $s-a$ from $A$ and the excircle touches it at distance $s$, so
$$\tan\frac A2=\frac r{s-a}=\frac{r_a}s=\frac{12}s.$$
With $a=2R\sin A$ and $\sin A=\dfrac{2t}{1+t^2}$ for $t=\tan\frac A2=\frac{12}s$,
$$\tfrac23s=20\cdot\frac{24s}{s^2+144}.$$
So $s^2+144=720$, $s=24$ and $a=16$.

__The triangle exists.__ Here $K=96$, $b+c=32$ and $\sin A=\frac45$, so $bc=240$, and $b$, $c$ are $12$ and $20$. The triangle is $12$, $16$, $20$, with a right angle and circumradius $10$ ({{ref:fig:p-twocenters}}).

{{fig:p-twocenters}}`
    },
    "p-reflection": {
      kind: "practice",
      answer: "84",
      slug: "2020-hmmt-november-general-7",
      solution: String.raw`Reflection preserves the distance from $A$, and the points $X,Y$ are symmetric across $AI$ in {{ref:fig:inc-ref}}. Since $XY$ is the perpendicular bisector of $AI$, the projection of $AX$ onto $AI$ is half of $AX$. Thus $\angle XAI=60^\circ$. This angle is twice $\angle BAI$, so it is all of $\angle BAC$. The cosine law gives $BC^2=64+100-80=84$.

{{fig:inc-ref}}`
    },
    "c-half": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`The dilation about $H$ with factor $\tfrac12$ is applied to the circumcircle, whose center is $O$. Where is the center of the image circle?`,
      choices: [String.raw`At $O$`, String.raw`At $H$`, String.raw`At the midpoint of $OH$`, String.raw`At the centroid $G$`],
      solution: String.raw`At the midpoint of $OH$ ({{ref:fig:c-half}}). A dilation takes the center of a circle to the center of the image, and the image of $O$ is halfway from $H$ to $O$. The image radius is $\tfrac12R$. The circle does not stay centered at $O$, because $O$ is not the center of the dilation.

{{fig:c-half}}`
    },
    "c-quarter": {
      kind: "checkpoint",
      answer: "1/4",
      q: String.raw`Take $P=O$. What fraction of $[ABC]$ is the area of its pedal triangle?`,
      solution: String.raw`The formula gives $R^2/(4R^2)=1/4$ ({{ref:fig:c-quarter}}). Directly, the feet from $O$ are the midpoints of the sides, and the medial triangle has a quarter of the area.

{{fig:c-quarter}}`
    },
    "e-orthic-area": {
      kind: "example",
      title: String.raw`The area of the orthic triangle, two ways`,
      problem: String.raw`An acute triangle has sides $13,14,15$. Find the area of the triangle formed by the feet of its altitudes.`,
      solution: String.raw`Computing the three feet would take three projections. Instead use the circumcenter. Here $K=84$ and $R=65/8$, and the sum of the squared sides is $590$. So $OH^2=9R^2-590=265/64$ and $R^2-OH^2=495/8$. By {{ref:pedal}} the area is

$$84\cdot\frac{495/8}{4\cdot 4{,}225/64}=84\cdot\frac{198}{845}=\frac{16{,}632}{845}.$$

For a check, the cosines of the angles opposite $13,14,15$ are $3/5$, $33/65$ and $5/13$. Their product is $99/845$, and $2K$ times it is again $16{,}632/845$. The feet are drawn in {{ref:fig:orthic}}.`
    },
    "e-pedal": {
      kind: "example",
      title: String.raw`A triangle cut from three projections`,
      problem: String.raw`Take $A=(0,0)$, $B=(8,0)$, $C=(0,6)$ and $P=(2,2)$. Find the area of the pedal triangle of $P$.`,
      solution: String.raw`The feet on the axes are $E=(0,2)$ and $F=(2,0)$ in {{ref:fig:pedal}}. To reach line $3x+4y=24$ from $P$, move along $(3,4)$. Substitution gives $14+25t=24$, hence $D=(16/5,18/5)$. Its distance from line $x+y=2$ is $24/(5\sqrt2)$, and $EF=2\sqrt2$, so the area is $24/5$.

The formula is faster. The hypotenuse is a diameter, so $O=(4,3)$ and $R=5$. Then $OP^2=5$ and the area is $24\cdot(25-5)/100=24/5$.

{{fig:pedal}}`
    },
    "p-feet": {
      kind: "practice",
      answer: "39pi/4",
      slug: "2014-smt-geometry-7",
      solution: String.raw`The right angles at $D$ and $E$ in {{ref:fig:feet}} put both feet on the circle with diameter $CH$. With $O$ as origin, $H-C=A+B$, which is twice the vector from $O$ to the midpoint of $AB$. So $CH$ is twice the distance from $O$ to $AB$, which is $2R\cos C$ in this acute triangle. Here $\cos C=(14^2+15^2-13^2)/(2\cdot14\cdot15)=3/5$ and $R=65/8$, so $CH=39/4$. The circumference is $39\pi/4$.

{{fig:feet}}`
    },
    "p-pedal": {
      kind: "practice",
      answer: "6",
      problem: String.raw`Keep $A=(0,0)$, $B=(8,0)$, $C=(0,6)$ from {{ref:e-pedal}}, and take $P=(9,8)$ outside the circumcircle. Find the ordinary area of the pedal triangle of $P$.`,
      solution: String.raw`Now $OP^2=25+25=50$, so {{ref:pedal}} gives the signed ratio $(25-50)/100=-1/4$. The signed area is $-6$ and the ordinary area is $6$. The negative sign says the pedal triangle has the opposite orientation from $ABC$.

A direct check: the feet are $F=(9,0)$, $E=(0,8)$ and $D=(24/5,12/5)$, two of them on extensions of the sides ({{ref:fig:outside}}). The shoelace formula gives area $6$ with the reversed orientation.

{{fig:outside}}`
    },
    "p-hexagon": {
      kind: "practice",
      answer: "2",
      slug: "2022-smt-general-4",
      solution: String.raw`The extended altitude from $A$ meets the circumcircle at the reflection of $H$ in $BC$ (Section G3.2.3). So triangle $BDC$ is the mirror image of $BHC$ and has the same area ({{ref:fig:hexagon}}). The same holds on the other two sides. In an acute triangle $H$ is inside, and the hexagon consists of $ABC$ together with three triangles whose areas add to $[BHC]+[CHA]+[AHB]=[ABC]$. The ratio is $2$.

{{fig:hexagon}}`
    },
    "c-line": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`With $A=0$ and $B=6$ on a number line, the point between them with $PA=2PB$ is at $4$. What is the coordinate of the other point with $PA=2PB$?`,
      solution: String.raw`Beyond $B$ the equation is $x=2(x-6)$, giving $x=12$ ({{ref:fig:c-line}}). To the left of $A$, $P$ would be nearer $A$ than $B$, so no point works there.

{{fig:c-line}}`
    },
    "e-locus": {
      kind: "example",
      title: String.raw`The largest possible distance`,
      problem: String.raw`For $A=(0,0)$, $B=(6,0)$ and $PA=2PB$, how far can $P$ be from $U=(8,3)$?`,
      solution: String.raw`The circle in {{ref:fig:ratio}} has center $S=(8,0)$ and radius $4$. The triangle inequality gives $PU\le PS+SU=4+3=7$. Equality needs $S$ between $P$ and $U$, which happens at $P=(8,-4)$. That point really satisfies the ratio, since $PA^2=80$ and $PB^2=20$. The largest distance is $7$.`
    },
    "e-ratio": {
      kind: "example",
      title: String.raw`A circle meeting a prescribed line`,
      problem: String.raw`Keep $PA=2PB$ and $AB=6$. The perpendicular projection of $P$ onto line $AB$ is $5$ units from $A$. Find all possible values of $PB$.`,
      solution: String.raw`There are two candidate lines, $x=5$ and $x=-5$. The second misses the circle in {{ref:fig:ratio}}, which only reaches from $x=4$ to $x=12$. On the first, $9+y^2=16$, so $y=\pm\sqrt7$. Both points give $PB=\sqrt{1+7}=2\sqrt2$. Two positions give only one answer.`
    },
    "p-both": {
      kind: "practice",
      answer: "60",
      problem: String.raw`For the locus in {{ref:fig:ratio}}, impose $PA=8$ as well. There are two such points $P$ and $Q$. Find $PQ^2$.`,
      solution: String.raw`Since $PB=4$, triangle $APB$ has sides $8,4,6$. Subtracting the squared distance equations $x^2+y^2=64$ and $(x-6)^2+y^2=16$ gives $12x-36=48$, so $x=7$. Then $y=\pm\sqrt{15}$, and $PQ^2=(2\sqrt{15})^2=60$.`
    },
    "p-touch": {
      kind: "practice",
      answer: "12",
      problem: String.raw`Keep the circle in {{ref:fig:ratio}}. Another circle, centered at $A$, meets it at exactly one point. Find the larger possible radius.`,
      solution: String.raw`The center distance is $8$ and the fixed radius is $4$. Tangency needs the radius to be $8-4=4$ or $8+4=12$. The larger circle surrounds the fixed one and touches it at $(12,0)$.`
    },
    "p-radius": {
      kind: "practice",
      answer: "1000/41",
      hints: [String.raw`Which single unknown could express both the height of $P$ and its position along the base?`],
      problem: String.raw`Find the sum of the distinct possible values of $PB^2$ if $AB=6$, $PA=2PB$ and the circumradius of triangle $APB$ is $5$.`,
      solution: String.raw`Reflect across $AB$ if necessary to put $P$ above it, and use the coordinates of {{ref:fig:ratio}}. Then $P$ lies on a circle of radius $5$ through $A$ and $B$, with center $(3,4)$ or $(3,-4)$. We do not know in advance which center works.

Use $z=PB^2$. The two squared distances give $12x-36=PA^2-PB^2=3z$, so $x=3+z/4$. The area is $3y$, and it also equals $PA\cdot PB\cdot AB/(4\cdot5)=6z/10$, so $y=z/5$. Substituting in $(x-6)^2+y^2=z$ gives

$$41z^2-1{,}000z+3{,}600=0.$$

The roots $20$ and $180/41$ are positive and both satisfy every condition, so both give triangles with circumradius $5$. Their sum is $1{,}000/41$. In {{ref:fig:paired}} the two positions use different centers, which is why neither center alone finds both answers.

{{fig:paired}}`
    },
    "e-inverse": {
      kind: "example",
      title: String.raw`Every point with a given pedal area`,
      problem: String.raw`Take $A=(0,0)$, $B=(8,0)$ and $C=(0,6)$. Describe every point $P$ whose pedal triangle has area $3$.`,
      solution: String.raw`Here $K=24$, $R=5$ and $O=(4,3)$. Since $4S/K=1/2$, the two equations give $OP^2=25/2$ and $OP^2=75/2$. Both are positive, so the locus is two circles about $O$, of radii $5/\sqrt2$ and $5\sqrt6/2$ ({{ref:fig:locus2}}). On the inner circle the pedal triangle has the orientation of $ABC$, and on the outer circle the opposite one. A point between them, for instance on the circumcircle, gives a smaller area.

{{fig:locus2}}`
    },
    "e-projection": {
      kind: "example",
      title: String.raw`A sum and a difference`,
      problem: String.raw`Let $BC=10$ and suppose $PB^2+PC^2=100$ and $PB^2-PC^2=60$. Find the distance from $P$ to line $BC$.`,
      solution: String.raw`Place $B=(-5,0)$ and $C=(5,0)$ as in {{ref:fig:squares}}. The sum gives $2PM^2+50=100$, so $PM=5$. The difference is $(x+5)^2-(x-5)^2=20x$, so $x=3$. The vertical line $x=3$ meets the circle of radius $5$ at height $\pm4$, so the distance is $4$. Both points give squared lengths $80$ and $20$, as required.

{{fig:squares}}`
    },
    "e-three": {
      kind: "example",
      title: String.raw`Replace a sum by just one chord`,
      problem: String.raw`In an equilateral triangle $ABC$ of side $6$, $P$ ranges over the closed circumcircle arc $BC$ not containing $A$. Find the greatest value of $PA+PB+PC$.`,
      solution: String.raw`Ptolemy's theorem (G2.5.1), or the rotation of Section G3.1.4, gives $PB+PC=PA$ on this arc, and the endpoints check directly. So the sum is $2PA$. In {{ref:fig:arc}} the farthest point from $A$ on the circle is the antipode of $A$, and by symmetry it lies on the allowed arc. So the maximum is twice the diameter, $4\cdot 6/\sqrt3=8\sqrt3$, and it is reached. If $P$ could move inside the triangle, the chord equality would no longer hold and this argument would say nothing.

{{fig:arc}}`
    },
    "p-locus": {
      kind: "practice",
      answer: "4",
      problem: String.raw`In the triangle of {{ref:e-inverse}}, how many points on line $AB$ have a pedal triangle of area $3/2$?`,
      solution: String.raw`Now $4S/K=1/4$, so $OP^2=75/4$ or $OP^2=125/4$. The distance from $O=(4,3)$ to line $AB$ is $3$, so the squared distance from $O$ to a point of that line is at least $9$. Both values exceed $9$, so each circle meets the line twice, at $x=4\pm\sqrt{39}/2$ and $x=4\pm\sqrt{89}/2$. These are four different points ({{ref:fig:online}}).

{{fig:online}}`
    },
    "p-median": {
      kind: "practice",
      answer: "16",
      problem: String.raw`Let $BC=10$ and $PB^2+PC^2=82$. Find the largest possible value of the squared distance from $P$ to line $BC$.`,
      solution: String.raw`The median identity gives $2PM^2+50=82$, so $P$ lies on the circle of radius $4$ about the midpoint $M$ ({{ref:fig:p-median}}). Its distance to $BC$ is at most $4$, and the top point of the circle reaches it. The answer is $16$.

{{fig:p-median}}`
    },
    "p-unequal": {
      kind: "practice",
      answer: "C",
      slug: "1962-ahsme-39",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $G$ be the centroid. The vectors $u,v$ from $G$ to $A,B$ have lengths $2$ and $4$. In {{ref:fig:medians}} triangle $AGB$ has one third of the area, so $|\det(u,v)|=2\sqrt{15}$ and $(u\cdot v)^2=64-60=4$. Now $GC^2=|u+v|^2=20\pm4$. The third median is $3GC/2$, which is $6$ or $3\sqrt6$. A median of $6$ equal to $BP$ would force equal opposite sides by the median identity, which the problem rules out. The answer is $3\sqrt6$, choice C.

{{fig:medians}}`
    },
    "c-scale": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In an acute triangle, what is $EF/BC$?`,
      choices: [String.raw`$\sin A$`, String.raw`$\cos A$`, String.raw`$\tan A$`],
      solution: String.raw`The right triangles $ABE$ and $ACF$ give $AE=AB\cos A$ and $AF=AC\cos A$ ({{ref:fig:c-scale}}). So triangle $AEF$ is $ABC$ scaled by $\cos A$, and $EF=BC\cos A$.

{{fig:c-scale}}`
    },
    "e-perimeter": {
      kind: "example",
      title: String.raw`The perimeter without the feet`,
      problem: String.raw`Find the perimeter of the orthic triangle of the triangle with sides $13,14,15$.`,
      solution: String.raw`The triangle is acute, $K=84$ and $R=65/8$. So the perimeter is $2K/R=168\cdot 8/65=1{,}344/65$. As a check, the sides $a\cos A$ are $13\cdot\tfrac35$, $14\cdot\tfrac{33}{65}$ and $15\cdot\tfrac5{13}$, and they add to $(507+462+375)/65=1{,}344/65$. {{ref:fig:perimeter}} shows the two triangles.

{{fig:perimeter}}`
    },
    "e-obtuse": {
      kind: "example",
      title: String.raw`Where the formula stops being a perimeter`,
      problem: String.raw`A triangle has $a=9$, $b=6$, $c=5$. Find the perimeter of its orthic triangle and compare it with $2K/R$.`,
      solution: String.raw`The cosine law gives $\cos A=-1/3$, $\cos B=7/9$ and $\cos C=23/27$, so $A$ is obtuse and the feet from $B$ and $C$ lie beyond $A$ ({{ref:fig:obtuse}}). The orthic sides are $9\cdot\tfrac13=3$, $6\cdot\tfrac79=\tfrac{14}3$ and $5\cdot\tfrac{23}{27}=\tfrac{115}{27}$, so the perimeter is $322/27$.

Heron gives $K=\sqrt{10\cdot1\cdot4\cdot5}=10\sqrt2$, and $R=abc/(4K)=27/(4\sqrt2)$. Then $2K/R=160/27$. This is the signed sum $-3+\tfrac{14}3+\tfrac{115}{27}$, which counts the side opposite the obtuse angle with the wrong sign.`
    },
    "p-ef": {
      kind: "practice",
      answer: "7/5",
      problem: String.raw`In triangle $ABC$, $AB=5$, $AC=6$ and $BC=7$. Let $E$ and $F$ be the feet of the altitudes from $B$ and $C$. Find $EF$.`,
      solution: String.raw`The cosine law gives $\cos A=(25+36-49)/60=1/5$. The largest side is $7$ and $49<25+36$, so the triangle is acute. Then $EF=BC\cos A=7/5$ ({{ref:fig:ef}}).

{{fig:ef}}`
    },
    "p-obtuse": {
      kind: "practice",
      answer: "143/14",
      problem: String.raw`A triangle has sides $3$, $5$ and $7$. Find the perimeter of the triangle formed by the feet of its three altitudes, taken on the full side lines.`,
      solution: String.raw`Let $a=7$, $b=5$, $c=3$. Then $\cos A=(25+9-49)/30=-1/2$, $\cos B=(49+9-25)/42=11/14$ and $\cos C=(49+25-9)/70=13/14$. The orthic sides are $a|\cos A|$ and so on: $7/2$, $55/14$ and $39/14$. Their sum is $143/14$ ({{ref:fig:obtuse2}}). The acute formula would give $2K/R=(-49+55+39)/14=45/14$ instead.

{{fig:obtuse2}}`
    },
    "p-hmmt": {
      kind: "practice",
      answer: "8sqrt(11)",
      hints: [String.raw`Which ratio of two altitudes from $A$ equals $\cos A$?`],
      slug: "2024-hmmt-february-geometry-7",
      solution: String.raw`Triangle $AEF$ is $ABC$ scaled by $\cos A$, and its altitude from $A$ is $AQ$ ({{ref:fig:hmmt}}). So $\cos A=AQ/AD=20/24=5/6$ and $\sin A=\sqrt{11}/6$. The area is $K=\tfrac12\cdot15\cdot24=180$, and $R=BC/(2\sin A)=45/\sqrt{11}$. The perimeter of $DEF$ is $2K/R=360\sqrt{11}/45=8\sqrt{11}$.

{{fig:hmmt}}`
    },
    "c-arc": {
      kind: "checkpoint",
      answer: "9",
      q: String.raw`The bisector from $A$ meets $BC$ at $D$ and the circumcircle again at $M$. If $MB=6$ and $MD=4$, find $MA$.`,
      solution: String.raw`From $MB^2=MD\cdot MA$ we get $MA=36/4=9$ ({{ref:fig:c-arc}}).

{{fig:c-arc}}`
    },
    "e-bisector": {
      kind: "example",
      title: String.raw`Two sides from one chord`,
      problem: String.raw`The bisector from $A$ meets $BC$ at $D$ and the circumcircle again at $M$. If $BD=3$, $DC=4$ and $DM=2$, find $AB$ and $AC$.`,
      solution: String.raw`The power relation gives $AD\cdot 2=3\cdot4$, so $AD=6$ ({{ref:fig:e-bisector}}). The bisector length gives $bc=AD^2+BD\cdot DC=48$, and the bisector theorem gives $c/b=3/4$. So $c^2=48\cdot\tfrac34=36$, $c=6$ and $b=8$. The two constraints were coupled: neither the ratio nor the product would have fixed the sides alone. As a check, $MA=8$ and $MB^2=MD\cdot MA=16$.

{{fig:e-bisector}}`
    },
    "e-sym": {
      kind: "example",
      title: String.raw`A ratio hidden in projections`,
      problem: String.raw`Suppose $AB=6$ and $AC=9$. A point $D$ on $BC$ has distances to $AB$ and $AC$ in the ratio $2:3$, in that order. Which cevian is $AD$?`,
      solution: String.raw`The distances are not equal, so $AD$ is not the bisector. Compare $[ABD]$ with $[ACD]$ twice. With bases $AB,AC$ their ratio is $(6\cdot2)/(9\cdot3)=4/9$. With bases on $BC$ it is $BD/DC$. So $BD/DC=(AB/AC)^2$, and $AD$ is the symmedian ({{ref:fig:sym}}).

{{fig:sym}}`
    },
    "p-pumac": {
      kind: "practice",
      answer: "36",
      slug: "2023-pumac-division-a-geometry-4",
      solution: String.raw`Let $N$ be the midpoint of $DM$. The line $XY$ is perpendicular to $AM$ at $N$, so $AX^2=AN^2+NX^2$ and $NX^2=MX^2-MN^2=MB^2-MN^2$ ({{ref:fig:pumac}}). Since $D$ is between $A$ and $M$, $AN^2-MN^2=(AN-MN)(AN+MN)=AD\cdot AM$. Also $MB^2=MD\cdot MA$. So

$$AX^2=AD\cdot AM+MD\cdot AM=AM^2,$$

and the same holds for $Y$. Thus $AX\cdot AY=AM^2$. Now $AD\cdot AM=bc=20$. The bisector divides $BC=6$ as $8/3$ and $10/3$, so $AD^2=20-80/9=100/9$, $AD=10/3$ and $AM=6$. The answer is $36$.

{{fig:pumac}}`
    },
    "p-iso": {
      kind: "practice",
      answer: "32/7",
      problem: String.raw`In triangle $ABC$, $AB=6$, $AC=9$ and $BC=8$. Point $D$ on $BC$ has $BD=2$, and $E$ on $BC$ makes $AE$ isogonal to $AD$. Find $BE$.`,
      solution: String.raw`The isogonal product gives $\dfrac{BD}{DC}\cdot\dfrac{BE}{EC}=\dfrac{36}{81}$. Here $BD/DC=1/3$, so $BE/EC=4/3$ and $BE=\tfrac47\cdot8=32/7$ ({{ref:fig:iso}}).

{{fig:iso}}`
    },
    "p-shapes": {
      kind: "practice",
      answer: "45/2",
      problem: String.raw`The bisector from $A$ meets $BC$ at $D$ and the circumcircle again at $M$. If $MD=4$, $MB=6$ and $BC=9$, find the perimeter of triangle $ABC$.`,
      solution: String.raw`First $MA=MB^2/MD=9$, so $AD=5$. The power relation gives $BD\cdot DC=AD\cdot DM=20$, and $BD+DC=9$, so the two pieces are $4$ and $5$. We cannot tell which is which: the data never said which side of $D$ is nearer $B$.

The bisector length gives $bc=AD^2+BD\cdot DC=45$. If $BD=4$, then $c/b=4/5$, so $b=15/2$ and $c=6$. If $BD=5$, the two sides swap. The two shapes are mirror images ({{ref:fig:shapes}} shows one), and both give perimeter $9+15/2+6=45/2$.

{{fig:shapes}}`
    },
    "r-sign": {
      kind: "practice",
      answer: "-1/2",
      problem: String.raw`A point has area coordinates proportional to $3:4:-2$. Let $D$ be where $AP$ meets $BC$. Find $[BD]/[DC]$.`,
      solution: String.raw`The first weight disappears along the cevian, so $[BD]/[DC]=-2/4=-1/2$ ({{ref:fig:r-sign}}). The point $D$ lies beyond $B$. Converting the ratio to positive lengths would erase that information.

{{fig:r-sign}}`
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
    "r-nest": {
      kind: "practice",
      answer: "845/33",
      slug: "2021-smt-geometry-4",
      solution: String.raw`The old inradius becomes the new circumradius. So every scale factor is $r/R=32/65$, as suggested by {{ref:fig:nest}}. The series converges since this is less than one. Its sum is $13/(1-32/65)=845/33$.

{{fig:nest}}`
    },
    "r-centers": {
      kind: "practice",
      answer: "3",
      slug: "2004-hmmt-february-geometry-8",
      solution: String.raw`The sides are a scaled $3,4,5$ triple. Place the right vertex at the origin and the other two at $(24,0),(0,18)$. In {{ref:fig:centers}}, $I=(6,6)$ from $r=(24+18-30)/2$, $O=(12,9)$ by the hypotenuse midpoint and $G=(8,6)$ by averaging. The horizontal base $IG$ has length $2$ and the height is $3$. The area is $3$.

{{fig:centers}}`
    },
    "r-moving": {
      kind: "practice",
      answer: "1/9",
      slug: "2005-hmmt-february-geometry-3",
      solution: String.raw`Each centroid in {{ref:fig:rectangle}} contains $E/3$. From the centroid of $ABE$, the displacements to the other two centroids are $(C-A)/3$ and $(D-B)/3$. The two diagonals of the rectangle have determinant of magnitude twice its area. The required triangle therefore has area $1/9$.

{{fig:rectangle}}`
    },
    "r-alt": {
      kind: "practice",
      answer: "B",
      slug: "1986-ahsme-29",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Each side equals twice the area divided by its altitude ({{ref:fig:r-alt}}). Thus $1/4,1/12,1/h$ must satisfy the strict triangle inequalities. Equivalently $1/6<1/h<1/3$, so $3<h<6$. Of the two integers, $4$ repeats a height and $5$ works. To see sufficiency, construct the triangle of reciprocal sides and scale it by the reciprocal of twice its area. Its altitudes then have exactly the requested lengths. The answer is B.

{{fig:r-alt}}`
    },
    "r-origin": {
      kind: "practice",
      answer: "A",
      slug: "1970-ahsme-28",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Take the centroid in {{ref:fig:perp}} as origin and write $A=u$, $B=v$, $C=-u-v$. Perpendicularity gives $u\cdot v=0$. Thus $AC^2+BC^2=5(|u|^2+|v|^2)=5AB^2$. This yields $AB^2=(36+49)/5=17$, choice A.

{{fig:perp}}`
    },
    "r-edge": {
      kind: "practice",
      answer: "13",
      problem: String.raw`Points $B=(0,3)$ and $C=(12,2)$ lie above the horizontal axis. For $P=(x,0)$ with $0\le x\le8$, find the minimum $PB+PC$.`,
      solution: String.raw`Reflect $C$ to $(12,-2)$ in {{ref:fig:bounce}}. The straight segment crosses at $x=36/5$ inside the permitted interval. Its length is $\sqrt{144+25}=13$, so the lower bound is achieved.

What if the segment ended at $x=5$? The crossing would be out of reach. For any earlier $P$, the new endpoint $V=(5,0)$ lies inside triangle $BPT$, where $T$ is the reflection of $C$. Extend $BV$ through $V$ to $W$ on $PT$. Then $BV+VT<BW+WT<BP+PT$, by two triangle inequalities. Thus the minimum moves to $V$ and becomes $\sqrt{34}+\sqrt{53}$.

{{fig:bounce}}`
    },
    "r-altfoot": {
      kind: "practice",
      answer: "441/4",
      slug: "2019-smt-geometry-6",
      solution: String.raw`The second intersection $D$ of the altitude with the circumcircle is the reflection of the orthocenter $H$ in $BC$ (Section G3.2.3), so the foot $F$ is the midpoint of $HD$ ({{ref:fig:altfoot}}). Put $B=(0,0)$, $C=(14,0)$ and $A=(5,12)$. The altitude from $B$ is perpendicular to $AC$, so it is $y=3x/4$, and $H=(5,15/4)$. Hence $D=(5,-15/4)$, $AD=12+15/4=63/4$ and $DE=63/4$. Both $D$ and $E$ lie below $BC$ on the same vertical line, so $[BDCE]=[BEC]-[BDC]=\tfrac12\cdot14\cdot DE=441/4$.

{{fig:altfoot}}`
    },
    "r-trap": {
      kind: "practice",
      answer: "62",
      slug: "2019-cmimc-geometry-5",
      solution: String.raw`The equal legs leave a horizontal offset of $3$ at each end, so the height is $4$. Use $M=(0,0)$, $A=(3,4)$, $T=(8,4)$ and $H=(11,0)$. In {{ref:fig:trap}} the altitude through $H$ is vertical. The one through $A$ has slope $3/4$ perpendicular to $TH$, so $S=(11,10)$. Splitting at $AH$ gives $[MAH]=22$ and $[ASH]=40$, hence $62$.

{{fig:trap}}`
    },
    "r-median": {
      kind: "practice",
      answer: "-1/8",
      slug: "2013-hmmt-february-geometry-5",
      solution: String.raw`Let $MD=x$ in {{ref:fig:chord}}. Intersecting chords give $BM^2=2x^2$, so $BC=2\sqrt2 x$. By the extended sine law $R=2x$. The chord $AD=3x$ now gives $\cos\angle AOD=1-9x^2/(2R^2)=-1/8$. This calculation avoids finding $AB$ or $AC$.

{{fig:chord}}`
    },
    "r-mef": {
      kind: "practice",
      answer: "68",
      slug: "2021-smt-geometry-8",
      solution: String.raw`The cosine law gives $\cos A=(25+64-49)/80=1/2$, so $A=60^\circ$, and the other two cosines are positive, so the triangle is acute. The feet $E,F$ lie on the circle with center $M$ and radius $7/2$ ({{ref:fig:mef}}). In the right triangles $ABE$ and $ACF$, $AE=AB\cos A$ and $AF=AC\cos A$, so triangle $AEF$ is similar to $ABC$ with ratio $\cos A=1/2$, and $EF=7/2$. So triangle $MEF$ is equilateral with side $7/2$, and its area is $\tfrac{\sqrt3}4\cdot\tfrac{49}4=\tfrac{49\sqrt3}{16}$. The answer is $49+3+16=68$.

{{fig:mef}}`
    },
    "r-short": {
      kind: "practice",
      answer: "4sqrt(35)",
      slug: "2022-bmt-geometry-7",
      solution: String.raw`With the perpendicular landing on $AC$ as in {{ref:fig:short}}, $\sin(A/2)=\sqrt{15}/6$. Thus $\cos A=1/6$ and $\sin A=\sqrt{35}/6$. The circumradius cancels in $BC/AH=\sin A/|\cos A|$. Therefore $BC=4\sqrt{35}$. The positive cosine places $A$ below $90^\circ$, even though another angle may be obtuse.

Why can we use the perpendicular? The only other possible closest point on the segment is $C$. Suppose the foot is beyond it, so $YC=\sqrt{15}$ and $b=AC<6\cos(A/2)$. The cosine law in $AYC$ gives $12b\cos(A/2)=b^2+21$, hence $b^2<21$. The two triangles with common bisector $AY$ have total area $3(b+c)\sin(A/2)$, also $bc\sin(A/2)\cos(A/2)$. Substitution gives $c/b=36/(b^2-15)>6$. By the bisector theorem, $BC=YC(1+c/b)>7\sqrt{15}$. But the distance to the full line is at most $\sqrt{15}$, so $\sin(A/2)\le\sqrt{15}/6$ and $BC=4\tan A\le4\sqrt{35}$. This contradiction rules out the extension.

{{fig:short}}`
    },
    "r-four": {
      kind: "practice",
      answer: "253",
      slug: "2013-pumac-division-a-geometry-6",
      solution: String.raw`With the common center as origin, $H=A+B+C$ and $I=B+C+D$. Thus $HI=AD$. Cycling the missing letter gives $AB=3$, $BC=4$, $CD=5$ and $DA=2$ in {{ref:fig:four}}. The opposite angles are supplementary. Equating the two formulas for $BD^2$ gives $13-12\cos A=41+40\cos A$, so $\cos A=-7/13$. Hence $13BD^2=253$.

{{fig:four}}`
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
    "r-sum": {
      kind: "practice",
      answer: "43",
      slug: "2018-pumac-division-a-geometry-5",
      solution: String.raw`All angles are acute since $11^2<9^2+10^2$. In {{ref:fig:sum}}, the area share opposite $A$ is $OD/AD=1-R/AD$. Add the three such equations. The shares sum to one, so the required sum is $2/R$. By Heron, $K=\sqrt{15\cdot6\cdot5\cdot4}=30\sqrt2$. Hence $2/R=8K/(9\cdot10\cdot11)=8\sqrt2/33$. The requested total is $43$.

{{fig:sum}}`
    },
    "r-cancel": {
      kind: "practice",
      answer: "288",
      slug: "2021-hmmt-february-geometry-6",
      solution: String.raw`In {{ref:fig:cancel}}, choose $O$ as origin. We have $H=A+2M$ and $N=2H-M$. Instead of finding the angle between $H$ and $M$, subtract the equal squares:

$$\begin{aligned}
0&=|2H-M|^2-|H-2M|^2\\
 &=3(|H|^2-|M|^2).
\end{aligned}$$

Hence $OM=7$. The perpendicular bisector gives $BC^2=4(121-49)=288$.

{{fig:cancel}}`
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
    },
    "h-bmt": {
      kind: "practice",
      answer: "128",
      hints: [String.raw`Where is the center of the circle through $B$, $I$ and $C$, and which other point of line $AI$ is on it?`, String.raw`What are the powers of $A$ and of $M$ with respect to that circle?`],
      slug: "2024-bmt-geometry-9",
      solution: String.raw`Let $N$ be the midpoint of arc $BC$ not containing $A$. Then $\angle NBI=\tfrac A2+\tfrac B2=\angle NIB$, so $NB=NI$, and likewise $NC=NI$. The circle through $B,I,C$ has center $N$ ({{ref:fig:bmt}}). It also passes through the excenter $I_a$, because $\angle IBI_a=90^\circ$ makes $II_a$ a diameter.

The power of $A$ is $AP\cdot AQ=13\cdot83=1079$, and it also equals $AI\cdot AI_a$. Triangles $ABI$ and $AI_aC$ have equal angles at $A$, and $\angle AIB=90^\circ+\tfrac C2=\angle ACI_a$. So they are similar and $AI\cdot AI_a=bc$. Hence $bc=1079$.

The point $M$ is inside the circle on chord $BC$, so $MP\cdot MQ=28^2=784$. With $m=AM$ this reads $(m-13)(83-m)=784$, so $m=27$ or $m=69$. The median identity gives $b^2+c^2=(4m^2+56^2)/2$. For $m=69$ this is $11090$, and then $(b-c)^2=11090-2158=8932>56^2$, which breaks the triangle inequality. For $m=27$ we get $b^2+c^2=3026$, so $(b+c)^2=3026+2158=5184$ and $b+c=72$. The perimeter is $128$.

{{fig:bmt}}`
    },
    "h-aime": {
      kind: "practice",
      answer: "113",
      hints: [String.raw`Which special cevian from $A$ passes through the point where the tangents at $B$ and $C$ meet?`],
      slug: "2024-aime-i-10",
      solution: String.raw`Angle $A$ is acute, since $5^2+10^2>9^2$, so $AD$ is the symmedian (G2.8.8). Let it meet $BC$ at $K$ ({{ref:fig:aime}}). Then $BK/KC=5^2/10^2=1/4$, so $BK=9/5$ and $KC=36/5$. Stewart's theorem gives

$$\begin{aligned}AK^2&=\frac{100\cdot\tfrac95+25\cdot\tfrac{36}5}{9}-\frac95\cdot\frac{36}5\\&=40-\frac{324}{25}=\frac{676}{25},\end{aligned}$$

so $AK=26/5$. The power of $K$ gives $AK\cdot KP=BK\cdot KC=324/25$, so $KP=162/65$. Therefore $AP=\tfrac{26}5+\tfrac{162}{65}=\tfrac{100}{13}$, and the answer is $113$.

{{fig:aime}}`
    }
  },
  review: { title: "Review Problems", items: ["r-sign", "r-right", "r-angle", "r-nest", "r-short", "r-four", "r-moving", "r-altfoot", "r-alt", "r-origin", "r-edge", "r-sum", "r-touch", "r-trap", "r-cancel", "r-median", "r-mef", "r-centers"] },
  challenge: { title: "Challenge Problems", items: ["h-equal", "h-union", "h-bmt", "h-strip", "h-cut", "h-trisect", "h-two", "h-aime"] },
  marks: { hard: ["p-hmmt"] }
};
