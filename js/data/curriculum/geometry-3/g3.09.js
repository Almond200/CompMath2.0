// Geometry III · curriculum/packets/G3.9.md and tools/curriculum/verify/g3_09.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.9"] = {
  title: "Inversion",
  opening: {
    body: String.raw`A circle of radius $1$ and a circle of radius $\tfrac12$ touch at a point $T$, the small one inside the large one. In the space between them sits a chain of circles, each touching both fixed circles and the next circle of the chain.

{{fig:open}}

In {{ref:fig:open}} the chain circles shrink as they climb. Chapter G3.3 can find each radius from tangency equations, but every new circle needs new distances, and nothing computed for one circle is reused for the next. Suppose instead that the two fixed circles were two parallel lines.

{{item:c-open}}

Between two parallel lines every circle of the chain has the same radius, and the centers are evenly spaced. This chapter builds a map that turns the two fixed circles into two parallel lines and every chain circle into a circle, solves the easy picture, and carries the answer back. The map is inversion. Section 1 defines it and finds how it changes distances. Section 2 finds the images of lines, circles and the regions they bound. Section 3 follows tangencies and chains, and proves Descartes' relation from Section G3.3.5. Section 4 chooses the pole and the radius. Section 5 uses circles that the map keeps in place and proves Ptolemy's inequality for any four points. Section 6 returns from the image to the original figure.

### From Geometry II to Geometry III

Geometry II measured tangent circles with right triangles and the power of a point (G2.2), and moved figures by isometries and dilations (G2.12). Chapter G3.3 compared powers and found radical axes, and Chapter G3.4 composed similarities. Every one of those maps sends lines to lines. Inversion is the first map in the course that can turn a circle into a line, and it is used to make a crowded figure simple.

### What you need

- The power of a point and tangent lengths (G2.2.5, G3.3.1, G3.3.3).
- Similar triangles, dilations and reflections (G2.12.1–3).
- Equations of circles and lines (G2.6.4–5), and the complex plane (G3.8.1–2).
- Touching circles on a line and Descartes' relation (G3.3.5).
- Coaxial families of circles (G3.3.7).
- Ptolemy's theorem and inequality (G2.5.1–2).`
  },
  sections: {
    "G3.9.1": {
      body: String.raw`Fix a point $O$, the __pole__, and a length $k>0$, the __radius of inversion__. The circle with center $O$ and radius $k$ is the __circle of inversion__.

### The definition

:::theorem inversion | Inversion | inversion
The __inversion__ with pole $O$ and radius $k$ sends each point $P\ne O$ to the point $P'$ on ray $OP$ with
$$OP\cdot OP'=k^2.$$
- Applying it twice returns every point to itself: $P''=P$.
- $P'=P$ exactly when $P$ is on the circle of inversion.
- Points inside the circle of inversion go outside, and points outside come inside.
- On each ray from $O$ the order of points is reversed, and the pole $O$ has no image.
:::

__Proof.__ Each statement follows from $OP'=k^2/OP$. The first holds because $k^2/(k^2/OP)=OP$ on the same ray. The second holds because $OP=k^2/OP$ exactly when $OP=k$. The last two hold because $t\mapsto k^2/t$ is decreasing for $t>0$, so a point near $O$ goes far away and a far point comes near $O$. $\square$

{{fig:def}}

{{ref:fig:def}} shows three points of one ray and their images. In coordinates with $O$ at the origin, the inversion is
$$(x,y)\mapsto\frac{k^2}{x^2+y^2}\,(x,y),$$
and in the complex plane it is $z\mapsto k^2/\bar z$, because $k^2/\bar z=k^2z/|z|^2$ has the direction of $z$ and modulus $k^2/|z|$.

{{item:c-fixed}}

{{item:c-recip}}

### How distances change

An inversion does not keep distances. But it changes them in a way that depends only on the two distances to the pole.

:::theorem distance | Distances under inversion | the inversion distance formula
If $P'$ and $Q'$ are the images of $P$ and $Q$ under inversion with pole $O$ and radius $k$, then
$$P'Q'=\frac{k^2\,PQ}{OP\cdot OQ}.$$
:::

__Proof.__ Suppose first that $O$, $P$, $Q$ are not collinear. From $OP\cdot OP'=k^2=OQ\cdot OQ'$ we get $\dfrac{OP}{OQ}=\dfrac{OQ'}{OP'}$. Triangles $OPQ$ and $OQ'P'$ share the angle at $O$, so they are similar by side, angle, side, with $P$ matched to $Q'$ and $Q$ matched to $P'$ ({{ref:fig:dist}}). The ratio of the similarity is
$$\frac{OQ'}{OP}=\frac{k^2}{OP\cdot OQ},$$
and that is the ratio $P'Q'/PQ$.

{{fig:dist}}

If $O$, $P$, $Q$ are collinear, put them on a number line with $O$ at $0$, $P$ at $p$ and $Q$ at $q$. The image of $p$ is $k^2/p$, on the same side of $0$, so
$$P'Q'=\left|\frac{k^2}{p}-\frac{k^2}{q}\right|=\frac{k^2|q-p|}{|p|\,|q|},$$
which is the same formula. This case includes $P$ and $Q$ on opposite rays. $\square$

The similar triangles also give an angle fact that Section 2 uses: $\angle OPQ=\angle OQ'P'$ and $\angle OQP=\angle OP'Q'$.

{{item:e-hmmt11}}

### Practice

{{item:p-ray}}

{{item:p-ahsme83}}

{{item:p-tri}}

{{item:p-opp}}`
    },
    "G3.9.2": {
      body: String.raw`The images of a line and of a circle are again lines and circles, but a line can become a circle and a circle can become a line. Which happens depends only on whether the curve passes through the pole.

### Lines and circles

:::theorem images | Images of lines and circles | images under inversion
Take an inversion with pole $O$ and radius $k$. Points of a curve through $O$ other than $O$ itself are mapped, and $O$ is left out.
- A line through $O$ is its own image.
- A line not through $O$, at distance $h$ from $O$, becomes a circle through $O$ with diameter $k^2/h$. The diameter from $O$ is perpendicular to the line.
- A circle through $O$ becomes a line not through $O$, perpendicular to the diameter from $O$.
- A circle with center $C$ and radius $r$ that misses $O$ becomes a circle that misses $O$. With $d=OC^2-r^2$, the power of $O$, the image has radius $k^2r/|d|$, and its center $C'$ is the point with $\overrightarrow{OC'}=\dfrac{k^2}{d}\,\overrightarrow{OC}$.
:::

__Proof.__ The first statement holds because the image of a point stays on its ray.

For the second, let $H$ be the foot of the perpendicular from $O$ to the line, and let $H'$ be its image, so $OH'=k^2/h$. For any other point $P$ of the line, the angle fact of Section 1 gives $\angle OP'H'=\angle OHP=90^\circ$. So $P'$ lies on the circle with diameter $OH'$ ({{ref:fig:lineimg}}). Conversely, each point of that circle other than $O$ is the image of the point where its ray from $O$ meets the line. The third statement is the second read backward, since inversion is its own inverse.

{{fig:lineimg}}

For the fourth, use complex numbers with $O=0$, and let $c$ be the number of $C$. A point $z$ is on the circle exactly when
$$|z|^2-2\operatorname{Re}(z\bar c)+d=0.$$
Substitute $z=k^2w/|w|^2$, the image of $w$. Multiplying by $|w|^2/d$ gives
$$\frac{k^4}{d}-\frac{2k^2}{d}\operatorname{Re}(w\bar c)+|w|^2=0,$$
which is
$$\left|w-\frac{k^2c}{d}\right|^2=\frac{k^4|c|^2}{d^2}-\frac{k^4}{d}=\frac{k^4r^2}{d^2}.$$
So the image is the circle with center $k^2c/d$ and radius $k^2r/|d|$. $\square$

The image of the center is not the center of the image. The center $C$ goes to $k^2c/|c|^2$, and the image circle's center is $k^2c/d$. They differ because $d=|c|^2-r^2$, not $|c|^2$.

{{item:c-center}}

{{item:c-line}}

### Inside and outside

A circle splits the plane into an inside and an outside, and the images of those two regions have to be tracked separately.

:::theorem sides | Images of the two sides | inside and outside under inversion
Use the notation of {{ref:images}}.
- If $O$ is outside the circle ($d>0$), the inside goes to the inside of the image.
- If $O$ is inside the circle ($d<0$), the inside, with $O$ removed, goes to the outside of the image.
- For a line not through $O$, the side away from $O$ goes to the inside of the image circle, and the side containing $O$ goes to the outside.
:::

__Proof.__ A point $z$ is inside the circle exactly when $|z|^2-2\operatorname{Re}(z\bar c)+d<0$. The substitution of the proof multiplies the left side by $|w|^2/d$. That keeps the inequality when $d>0$ and reverses it when $d<0$. For the line, take $O=0$ and the line $\operatorname{Re}(z\bar u)=h$ with $|u|=1$. The side away from $O$ is $\operatorname{Re}(z\bar u)>h$. Substituting $z=k^2w/|w|^2$ turns this into
$$|w|^2<\frac{k^2}h\operatorname{Re}(w\bar u),$$
which is the inside of the circle through $O$ with center $\dfrac{k^2}{2h}u$. $\square$

Always check one test point. The center $C$ is inside the circle, so its image $k^2c/|c|^2$ should land inside the image when $d>0$ and outside when $d<0$.

{{item:c-side}}

{{fig:sides}}

{{ref:fig:sides}} shows both cases. Left: the pole is outside, and the shaded disk goes to a shaded disk. Right: the pole is inside, and the shaded disk goes to everything outside the image circle.

{{item:e-aime08}}

### Angles

:::theorem angles | Angles are kept | conformality of inversion
If two lines or circles cross at a point $P\ne O$ at an angle $\theta$, their images cross at $P'$ at the same angle $\theta$, turned the other way.
:::

__Proof.__ Start with a line $\ell$ through $P$ that misses $O$. Its image is a circle through $O$ and $P'$ whose diameter from $O$ is perpendicular to $\ell$, so the tangent to the image at $O$ is parallel to $\ell$. The tangents at the two ends of the chord $OP'$ are mirror images in the perpendicular bisector of $OP'$. So the image's tangent at $P'$ is the mirror image of the direction of $\ell$ in a line that depends only on $P'$. A line through $O$ and $P$ is its own image and is also its own mirror image in that bisector, so the rule holds for it too. Reflection keeps the size of every angle and reverses its sense.

For circles, replace each circle by its tangent line at $P$. A circle and its tangent meet only at $P$, so their images meet only at $P'$ and are tangent there. So the image of a circle has the same tangent at $P'$ as the image of its tangent line, and the line case applies. $\square$

### A pole at a crossing

Two circles that meet at two points are hard to intersect directly. Put the pole at one crossing point, and both become lines.

{{item:e-pilot}}

### Practice

{{item:p-circimg}}

{{item:p-lineimg}}

{{item:p-inside}}

{{item:p-twocirc}}`
    },
    "G3.9.3": {
      body: String.raw`A tangency is a single common point. Inversion is one-to-one away from the pole, so it keeps single common points, and that makes it the right tool for chains of touching circles.

### Contacts

:::theorem contact | Tangent curves | tangency under inversion
- Two circles tangent at the pole become two parallel lines. A circle tangent at the pole to a line through the pole becomes a line parallel to it.
- Two curves tangent at a point $P\ne O$ become curves tangent at $P'$.
:::

__Proof.__ Two circles tangent at $O$ have no other common point, so their images, two lines by {{ref:images}}, have no common point at all. The same holds for a circle and a line touching at $O$. Away from the pole, two curves that meet only at $P$ have images that meet only at $P'$. $\square$

Which side of each line is the inside of the old circle? By {{ref:sides}}, the inside of a circle through $O$ goes to the side of its image line away from $O$. So two circles touching at $O$ from opposite sides, as in {{ref:fig:contact}}, become two lines with $O$ between them, and the region outside both circles becomes the strip between the lines.

{{fig:contact}}

{{item:c-par}}

### Chains

{{item:e-mmaths18}}

The word distinct does real work in that problem. Each step of the image chain moves up or down by one diameter. Without distinctness the chain could step back to a circle it has already used.

{{item:c-back}}

A finite chain that is allowed to come back is a different problem. It may stop at any length, and its circles need not all be different.

### Descartes' relation

Section G3.3.5 stated Descartes' relation for four mutually tangent circles and promised a proof. Signed curvature is $1/r$ for an ordinary circle, $-1/r$ for a circle that encloses the other three, and $0$ for a line.

:::theorem descartes | Descartes' relation | Descartes' theorem
If four circles, or three circles and a line, touch each other at six different points, their signed curvatures satisfy
$$(k_1+k_2+k_3+k_4)^2=2\left(k_1^2+k_2^2+k_3^2+k_4^2\right).$$
:::

__Proof.__ Choose two of the circles that touch from outside, call them $C_1$ and $C_2$, and put the pole $O$ at their contact. If one circle encloses the others, choose two of the enclosed ones. Use radius $1$, put the common tangent at $O$ along the $x$-axis, and let $C_1$ and $C_2$ have radii $\rho_1$ and $\rho_2$ with centers $(0,-\rho_1)$ and $(0,\rho_2)$. By {{ref:images}} they become the lines $y=-a$ and $y=b$ with $a=\dfrac1{2\rho_1}$ and $b=\dfrac1{2\rho_2}$, so
$$k_1=2a,\qquad k_2=2b.$$
The other two curves touch $C_1$ and $C_2$ away from $O$, so their images touch both lines and each other. They are equal circles of radius $s=\frac{a+b}2$ in the strip, with centers $(u,m)$ and $(u+2s,m)$, where $m=\frac{b-a}2$ ({{ref:fig:desc}}).

{{fig:desc}}

To return, use {{ref:images}} the other way. The image circle with center $(u,m)$ came from a curve whose radius is $s/|e|$, where $e=u^2+m^2-s^2$ is the power of $O$. If $e<0$, the pole is inside the image circle, so the original circle contains $O$, which lies on $C_1$ and $C_2$; that circle encloses them, and its signed curvature is negative. If $e=0$, the original is a line. So in every case the signed curvature is $e/s$. Since $m^2-s^2=-ab$,
$$k_3=\frac{u^2-ab}{s},\qquad k_4=\frac{(u+2s)^2-ab}{s}.$$
Now check the relation. For any four numbers it is equivalent to
$$2(k_1+k_2)(k_3+k_4)=(k_1-k_2)^2+(k_3-k_4)^2,$$
because $2(k_1^2+k_2^2)=(k_1+k_2)^2+(k_1-k_2)^2$, and the same holds for $k_3,k_4$. Put $x=u+s$. Then $k_1+k_2=4s$, $k_1-k_2=-4m$, $k_3-k_4=-4x$ and $k_3+k_4=(2x^2+2s^2-2ab)/s$. The left side is $16(x^2+s^2-ab)=16(x^2+m^2)$, and so is the right side. $\square$

Given three of the curvatures, the relation is a quadratic in the fourth. Its two roots are the two curves that touch all three given ones.

{{item:c-two}}

{{item:e-amc25}}

{{item:e-amc24}}

### Practice

{{item:p-duke16}}

{{item:p-lehigh99}}

{{item:p-smt20}}

{{item:p-pappus}}`
    },
    "G3.9.4": {
      body: String.raw`Two choices remain open in every inversion: where the pole goes and what radius to use. Moving the pole changes which curves become lines. Changing the radius only scales the image about $O$, so the radius can be spent on making one more thing simple.

### A circle mapped to itself

:::theorem selfmap | A circle mapped to itself | ; inversion fixing a circle
Let $O$ have power $p$ with respect to a circle $\omega$.
- If $p>0$, the inversion with pole $O$ and radius $\sqrt p$ maps $\omega$ to itself. It swaps the two points of $\omega$ on each line through $O$ and fixes the points of contact of the tangents from $O$.
- If $p<0$, the inversion with radius $\sqrt{-p}$ followed by the half-turn about $O$ maps $\omega$ to itself, again swapping the two points of $\omega$ on each line through $O$.
:::

__Proof.__ A line through $O$ meets $\omega$ at $X$ and $Y$ with $OX\cdot OY=|p|$ (G2.2.5). When $O$ is outside, $X$ and $Y$ are on the same ray, so the inversion of radius $\sqrt p$ sends $X$ to $Y$. When $O$ is inside, $X$ and $Y$ are on opposite rays, so the inversion sends $X$ to the point opposite $Y$, and the half-turn brings it back to $Y$ ({{ref:fig:selfmap}}). $\square$

The composite of the second case is called __inversion of negative power__ $-k^2$: it sends $P$ to the point $P'$ on the ray opposite to $OP$ with $OP\cdot OP'=k^2$. A half-turn moves no distances or angles, so every rule of Sections 1 to 3 holds for it as well.

{{fig:selfmap}}

{{item:c-neg}}

### Inversion and homothety

The formula of {{ref:images}} says more than where the image circle is. Its center is $\frac{k^2}{d}\overrightarrow{OC}$ and its radius is $\frac{k^2}{|d|}r$, which is what the homothety with center $O$ and ratio $k^2/d$ does to the circle.

:::theorem homothety | A circle and its image are homothetic | ; inversion and homothety
A circle that misses the pole and its image under inversion of radius $k$ are images of each other under the homothety with center $O$ and ratio $k^2/d$, where $d$ is the power of $O$. The ratio is negative when $O$ is inside the circle.
:::

The homothety moves the whole circle correctly but moves its points to the wrong places. A point $P$ of the circle goes, under inversion, to the homothetic image of the other point $Q$ of the circle on line $OP$. Indeed $OP\cdot OQ=d$ as signed lengths, so
$$\frac{k^2}{OP}=\frac{k^2}{d}\cdot OQ.$$
So the image of a set can be found by a homothety, but the image of a named point has to be found by inversion.

{{item:c-hom}}

### Choosing the radius

When the pole is a vertex $A$ of the figure, the radius can often be chosen to swap two given points or to swap two given circles, and then a point that the problem cares about turns out to be fixed. The tangent lengths of {{ref:selfmap}} are the usual source of the right radius.

{{item:e-pumac20}}

### Practice

{{item:p-swap}}

{{item:p-negpow}}

{{item:p-angle}}`
    },
    "G3.9.5": {
      body: String.raw`Some circles pass through the inversion unchanged as sets. They are the circles that cross the circle of inversion at right angles.

### Orthogonal circles

Two circles are __orthogonal__ if they cross and their tangent lines at a crossing point are perpendicular. By symmetry in the line of centers, the angle is the same at both crossings.

:::theorem orth | Orthogonal circles | ; orthogonal circles
Let $\omega$ have center $C$ and radius $r$. These are equivalent:
- $\omega$ is orthogonal to the circle of inversion (center $O$, radius $k$);
- $OC^2=r^2+k^2$;
- the power of $O$ with respect to $\omega$ is $k^2$.

Then the inversion maps $\omega$ to itself, swapping its arc inside the circle of inversion with its arc outside.
:::

__Proof.__ At a crossing point $X$ the two tangents are perpendicular to the radii $OX$ and $CX$. So the tangents are perpendicular exactly when the radii are, that is, when $OC^2=OX^2+CX^2=k^2+r^2$ ({{ref:fig:orth}}). That says the power $OC^2-r^2$ equals $k^2$, and {{ref:selfmap}} then maps $\omega$ to itself. $\square$

{{fig:orth}}

Such a circle is kept as a set but not point by point. Only the circle of inversion itself is kept point by point.

{{item:c-orth}}

{{item:e-hmmt14}}

### Ptolemy for any four points

Section G2.5.2 proved Ptolemy's inequality for a convex quadrilateral by building an auxiliary triangle. With the pole at one of the four points, the inequality becomes the triangle inequality, and the convexity assumption disappears.

:::theorem ptolemy | Ptolemy's inequality by inversion | ; Ptolemy inequality for four points
For any four distinct points $A$, $B$, $C$, $D$,
$$AB\cdot CD+AD\cdot BC\ge AC\cdot BD.$$
Equality holds exactly when the four points lie on one circle or one line, with $A$ and $C$ separating $B$ and $D$.
:::

__Proof.__ Invert with pole $A$ and radius $k$. By {{ref:distance}},
$$B'C'=\frac{k^2BC}{AB\cdot AC},\qquad C'D'=\frac{k^2CD}{AC\cdot AD},$$
$$B'D'=\frac{k^2BD}{AB\cdot AD}.$$
The triangle inequality $B'C'+C'D'\ge B'D'$, multiplied by $AB\cdot AC\cdot AD/k^2$, is the claim.

Equality holds exactly when $C'$ lies on segment $B'D'$. The line $B'D'$ is the image of a circle or line through $A$, $B$ and $D$, so $B$, $C$, $D$ and $A$ lie on one circle or line. Within that line, the segment $B'D'$ is the part that does not run off to infinity, and points near infinity come from points near $A$. So $C'$ is on the segment exactly when $C$ is on the arc $BD$ that does not contain $A$ ({{ref:fig:ptol}}). $\square$

{{fig:ptol}}

{{item:c-ptol}}

{{item:e-lehigh19}}

Two poles are natural in a figure with tangents. A pole at a point of contact turns the two tangent circles into parallel lines, as in Section 3. A pole at a crossing, or at the point where two tangent lines meet, keeps those lines in place and can make a circle orthogonal to the circle of inversion. Choose the pole that makes the most curves into lines, or keeps the most curves fixed.

### Practice

{{item:p-pumac22a1}}

{{item:p-cmimc17}}

{{item:p-heptagon}}`
    },
    "G3.9.6": {
      body: String.raw`The answer to an inverted problem is a statement about the image. It is not yet an answer to the original problem.

### Returning

Three things have to be carried back.

1. Lengths: use {{ref:distance}} or the radius formula of {{ref:images}}, never a length read off the image.
2. Sides and order: use {{ref:sides}} to say which region each image region came from, and check that touching circles touch from the side the problem requires.
3. Existence: every image configuration that solves the image problem must come from an admissible original. A solution of the image problem whose preimage breaks a condition of the original problem is discarded.

{{item:e-umd26}}

{{item:c-admit}}

### A full return

{{item:e-arb}}

Sometimes no return calculation is needed at all. In {{ref:e-lehigh19}} the inverted picture gave a collinearity, and Ptolemy's theorem gave the answer in the original lengths. A radical axis does the same job when the target is a power: the power of a point is the same before and after, read from the original circles.

### Practice

{{item:p-ret1}}

{{item:p-ret2}}

{{item:p-tworeturns}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- Inversion with pole $O$ and radius $k$ sends $P$ to the point of ray $OP$ with $OP\cdot OP'=k^2$, and changes distances by $P'Q'=k^2PQ/(OP\cdot OQ)$ ({{ref:inversion}}, {{ref:distance}}).
- Lines and circles through the pole are exchanged with lines and circles that miss it. A circle with power $d$ becomes a circle with center $\tfrac{k^2}{d}\overrightarrow{OC}$ and radius $k^2r/|d|$, and its inside goes to the outside when $d<0$ ({{ref:images}}, {{ref:sides}}).
- Angles keep their size and reverse their sense, and tangencies are kept. Circles tangent at the pole become parallel lines ({{ref:angles}}, {{ref:contact}}).
- Descartes' relation follows from a chain of equal circles in a strip ({{ref:descartes}}).
- A pole of power $p$ maps a circle to itself with radius $\sqrt{|p|}$, adding a half-turn when $p<0$. Circles orthogonal to the circle of inversion are kept as sets ({{ref:selfmap}}, {{ref:orth}}).
- Ptolemy's inequality holds for any four points, with equality exactly for four points in order on a circle or line ({{ref:ptolemy}}).

### Signals to look for

- Several circles tangent at one point, or a chain between two tangent circles: put the pole at the contact.
- Two circles through a common point: put the pole there, and both become lines.
- Products of lengths from one vertex, such as $AB\cdot AC$ or a tangent length squared: invert at that vertex with that power.
- Sums and products of distances among four points: Ptolemy, with the pole at one of them.
- After every inversion: carry back lengths with the distance formula, carry back sides, and discard images with no admissible original.

### Where this goes next

Chapter G3.10 turns to bounds and the configurations that attain them, the question that the equality case of Ptolemy's inequality answered here. Chapter G3.12 mixes inversion with the complex, barycentric and synthetic methods.

### Reference cards

- [[inversion-properties]] The definition and the images of lines and circles.
- [[inversion-facts]] Distances, angles and tangencies under inversion.
- [[orthogonal-circles]] Circles that cross at right angles.
- [[descartes-circle-theorem]] Curvatures of four mutually tangent circles.
- [[ptolemys-inequality]] Ptolemy's inequality for four points.
- [[power-of-a-point]] Products of lengths from a point.
- [[radical-axis]] Where two circles have equal power.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Replace the two fixed circles of {{ref:fig:open}} by two parallel lines $1$ apart. A chain of circles sits between the lines, each touching both lines and the next circle. What does the chain look like?`,
      choices: [String.raw`The radii shrink by a fixed factor from one circle to the next.`, String.raw`Every circle has radius $\tfrac12$, and consecutive centers are $1$ apart on the middle line.`, String.raw`The radii are $1$, $\tfrac12$, $\tfrac13$, and so on.`, String.raw`No such chain exists.`],
      solution: String.raw`A circle that touches both lines has diameter equal to the gap, so its radius is $\tfrac12$ and its center is on the middle line. Two touching circles of radius $\tfrac12$ have centers $1$ apart. So every circle of the chain has radius $\tfrac12$ and the centers are evenly spaced along the middle line.`
    },
    "c-fixed": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Inversion with pole $O$ and radius $3$. Points $P$ and $Q$ are on one ray from $O$ with $OP=1$ and $OQ=2$. Where is $Q'$?`,
      choices: [String.raw`Between $O$ and $P$`, String.raw`Between $P$ and $Q$`, String.raw`Between $O$ and $P'$, with $OQ'=\tfrac92$`, String.raw`Beyond $P'$`],
      solution: String.raw`$OP'=\tfrac91=9$ and $OQ'=\tfrac92$ ({{ref:fig:c-fixed}}). Both images are outside the circle of inversion, and $Q'$ is between $O$ and $P'$. The order $O,P,Q$ on the ray became $O,Q',P'$: the point nearer the pole went farther.

{{fig:c-fixed}}`
    },
    "c-recip": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`How is the map $z\mapsto 1/z$ of the complex plane related to inversion in the unit circle centered at $0$?`,
      choices: [String.raw`They are the same map.`, String.raw`It is the inversion followed by reflection in the real axis.`, String.raw`It is the inversion followed by the half-turn about $0$.`, String.raw`It is the inversion followed by reflection in the imaginary axis.`],
      solution: String.raw`The inversion is $z\mapsto 1/\bar z$, and $1/z$ is the conjugate of $1/\bar z$ ({{ref:fig:c-recip}}). Conjugation is reflection in the real axis. So $1/z$ moves each point to its inverse and then reflects it.

{{fig:c-recip}}`
    },
    "e-hmmt11": {
      kind: "example",
      slug: "2011-hmmt-november-general-9",
      title: String.raw`Swapping the ends of two chords`,
      solution: String.raw`The line $l$ touches both circles at $P$, so $Q$ has power $QP^2=144$ with respect to each circle. On the first line $QA\cdot QB=144$ and $QB-QA=10$, so
$$QA=8,\qquad QB=18.$$
On the second line $QC\cdot QD=144$ and $QD-QC=7$, so $QC=9$ and $QD=16$.

Invert with pole $Q$ and radius $12$. Since $QA\cdot QB=144$ with $A$ and $B$ on one ray, the inversion swaps $A$ and $B$, and in the same way it swaps $C$ and $D$ ({{ref:fig:hmmt11}}). Apply {{ref:distance}} to the points $A$ and $D$, whose images are $B$ and $C$:
$$BC=\frac{144\,AD}{QA\cdot QD}=\frac{144\,AD}{128}.$$
So $AD/BC=\boxed{\tfrac89}$. The positions of the circles and the angle between the two lines were never needed.

{{fig:hmmt11}}`
    },
    "p-ray": {
      kind: "practice",
      answer: "15/2",
      problem: String.raw`Inversion with pole at the origin and radius $5$ sends $P=(6,8)$ to $P'$. Find $PP'$.

{{fig:ray}}`,
      solution: String.raw`$OP=10$, so $OP'=\tfrac{25}{10}=\tfrac52$ on the same ray, and $P'=\left(\tfrac32,2\right)$. Then $PP'=10-\tfrac52=\boxed{\tfrac{15}2}$ ({{ref:fig:ray}}).`
    },
    "p-ahsme83": {
      kind: "practice",
      slug: "1983-ahsme-17",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`By {{ref:c-recip}}, $1/F$ is the inverse of $F$ in the unit circle, reflected in the real axis. The point $F$ is outside the unit circle in the first quadrant. Its inverse is inside the circle in the first quadrant, and the reflection puts it inside the circle in the fourth quadrant. The only marked point there is $C$, choice $\boxed{\text{(C)}}$.`
    },
    "p-tri": {
      kind: "practice",
      answer: "3sqrt(7)",
      problem: String.raw`Inversion with pole $O$ and radius $6$. Points $P$ and $Q$ have $OP=4$, $OQ=6$ and $\angle POQ=60^\circ$. Find $P'Q'$.

{{fig:tri}}`,
      solution: String.raw`In {{ref:fig:tri}}, the law of cosines gives $PQ^2=16+36-24=28$, so $PQ=2\sqrt7$. By {{ref:distance}},
$$P'Q'=\frac{36\cdot2\sqrt7}{4\cdot6}=\boxed{3\sqrt7}.$$
Check: $OP'=9$ and $OQ'=6$ with the same $60^\circ$ angle, and $81+36-54=63=(3\sqrt7)^2$.`
    },
    "p-opp": {
      kind: "practice",
      answer: "30",
      problem: String.raw`Inversion with pole $O$ and radius $6$. The pole lies on segment $PQ$ with $OP=2$ and $OQ=3$. Find $P'Q'$.

{{fig:opp}}`,
      solution: String.raw`In {{ref:fig:opp}}, $OP'=18$ and $OQ'=12$ on opposite rays, so $P'Q'=\boxed{30}$. The formula of {{ref:distance}} agrees: $\dfrac{36\cdot5}{2\cdot3}=30$.`
    },
    "c-center": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Inversion in the unit circle centered at the origin. The circle $\omega$ has center $(5,0)$ and radius $3$. Where is the center of the image of $\omega$?`,
      choices: [String.raw`$\left(\tfrac15,0\right)$, the image of the center`, String.raw`$(5,0)$`, String.raw`$\left(\tfrac5{16},0\right)$`, String.raw`$\left(\tfrac18,0\right)$`],
      solution: String.raw`The power of the origin is $25-9=16$, so by {{ref:images}} the image center is $\tfrac1{16}(5,0)=\left(\tfrac5{16},0\right)$ and the image radius is $\tfrac3{16}$ ({{ref:fig:c-center}}). Check with the diameter on the $x$-axis: it runs from $2$ to $8$, and its images run from $\tfrac12$ to $\tfrac18$, whose midpoint is $\tfrac5{16}$. The image of the center, $\tfrac15$, is not the center of the image.

{{fig:c-center}}`
    },
    "c-line": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A line is at distance $2$ from the pole, and the radius of inversion is $4$. What is the image of the line?`,
      choices: [String.raw`A line at distance $8$ from the pole`, String.raw`A circle through the pole with radius $4$`, String.raw`A circle through the pole with radius $8$`, String.raw`A circle that misses the pole, with radius $4$`],
      solution: String.raw`By {{ref:images}} the image is a circle through the pole with diameter $k^2/h=\tfrac{16}2=8$, so its radius is $4$ ({{ref:fig:c-line}}).

{{fig:c-line}}`
    },
    "c-side": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`The circle $|z-1|=1$ passes through the pole $0$. Where does its inside go under inversion of radius $1$ about $0$?`,
      choices: [String.raw`To the half-plane $\operatorname{Re}w>\tfrac12$`, String.raw`To the half-plane $\operatorname{Re}w<\tfrac12$`, String.raw`To the inside of a circle`, String.raw`To the outside of a circle`],
      solution: String.raw`To $\operatorname{Re}w>\tfrac12$ ({{ref:fig:c-side}}). The circle passes through the pole, so its image is a line. The point $2$ of the circle goes to $\tfrac12$, and the line is perpendicular to the real axis there. The point $1$ inside the circle stays at $1$, which decides the side.

{{fig:c-side}}`
    },
    "e-aime08": {
      kind: "example",
      slug: "2008-aime-ii-13",
      title: String.raw`The outside of a hexagon under $1/z$`,
      solution: String.raw`The six sides lie on lines at distance $\tfrac12$ from $0$, and their outward normals point in the directions of the sixth roots of unity, since one pair of sides is parallel to the imaginary axis. A point is outside the convex hexagon exactly when it is beyond at least one side line. So $R$ is the union of six open half-planes.

By {{ref:c-recip}}, $z\mapsto1/z$ is inversion in the unit circle followed by reflection in the real axis. By {{ref:sides}} with $k=1$ and $h=\tfrac12$, the half-plane beyond a side goes to the inside of a circle through $0$ with diameter $2$. That is the unit disk centered at the point at distance $1$ along the outward normal. The reflection permutes these six centers. So $S$ is the union of the six unit disks centered at the sixth roots of unity ({{ref:fig:aime08}}).

The disks centered at $1$ and $\omega=e^{i\pi/3}$ meet at $0$ and at $1+\omega$, at distance $\sqrt3$ from $0$. The six outer crossing points form a regular hexagon $H$ of circumradius $\sqrt3$. Each triangle of $H$ with a vertex at $0$ has its three vertices in one closed disk, so $H$ is covered. Outside $H$, each disk adds the cap cut off by a chord of length $\sqrt3$. That chord subtends $120^\circ$ at the disk's center, which is on the side of the chord nearer $0$, so the cap is the minor segment. The area is
$$\frac{3\sqrt3}2\cdot3+6\left(\frac\pi3-\frac{\sqrt3}4\right)=2\pi+3\sqrt3=2\pi+\sqrt{27}.$$
So $a+b=2+27=\boxed{29}$.

{{fig:aime08}}`
    },
    "e-pilot": {
      kind: "example",
      title: String.raw`Two circles through the pole`,
      problem: String.raw`The circles $x^2+y^2=2x$ and $x^2+y^2=4y$ meet at the origin $O$ and at a second point $X$. Find $OX$.`,
      solution: String.raw`Both circles pass through $O$. Invert in the unit circle centered at $O$. The first circle has diameter from $O$ to $(2,0)$, so by {{ref:images}} it becomes the line $x=\tfrac12$. The second has diameter from $O$ to $(0,4)$ and becomes $y=\tfrac14$. The lines meet at $X'=\left(\tfrac12,\tfrac14\right)$, so $OX'=\tfrac{\sqrt5}4$ and
$$OX=\frac1{OX'}=\boxed{\frac{4\sqrt5}5}.$$
The point itself is $X=\tfrac{16}5\left(\tfrac12,\tfrac14\right)=\left(\tfrac85,\tfrac45\right)$, and it satisfies both equations: $\tfrac{64}{25}+\tfrac{16}{25}=\tfrac{16}5=2\cdot\tfrac85=4\cdot\tfrac45$ ({{ref:fig:pilot}}).

{{fig:pilot}}`
    },
    "p-circimg": {
      kind: "practice",
      answer: "1/6",
      problem: String.raw`Inversion with pole at the origin and radius $2$. Find the radius of the image of the circle with center $(3,4)$ and radius $1$.

{{fig:circimg}}`,
      solution: String.raw`In {{ref:fig:circimg}} the power is $d=24$, so by {{ref:images}} the image radius is $\dfrac{4\cdot1}{24}=\boxed{\tfrac16}$. Check along the line through the origin and $(3,4)$: the circle meets it at distances $4$ and $6$, whose images are at distances $1$ and $\tfrac23$, and half the difference is $\tfrac16$.`
    },
    "p-lineimg": {
      kind: "practice",
      answer: "pi/4",
      problem: String.raw`Inversion with pole at the origin and radius $2$. Find the area of the region bounded by the image of the line $x=4$.

{{fig:lineimgp}}`,
      solution: String.raw`In {{ref:fig:lineimgp}} the line is at distance $4$ from the pole, so by {{ref:images}} its image is a circle through the origin with diameter $\tfrac44=1$. Its area is $\pi\left(\tfrac12\right)^2=\boxed{\tfrac\pi4}$.`
    },
    "p-inside": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Let $D$ be the closed disk $|z-1|\le3$ with the point $0$ removed. Inversion with pole $0$ and radius $4$ sends $D$ to a region $E$. Find the distance from $0$ to the nearest point of $E$.

{{fig:inside}}`,
      solution: String.raw`The pole is inside the disk ({{ref:fig:inside}}), and its power is $1-9=-8$. By {{ref:images}} the image circle has center $\tfrac{16}{-8}=-2$ and radius $\tfrac{16\cdot3}8=6$. By {{ref:sides}} the inside of the original circle goes to the outside of the image, so $E$ is the set of points with $|w+2|\ge6$. The pole is inside that circle, and the nearest point of $E$ is $w=4$, at distance $\boxed{4}$.

Check directly: $|w|=16/|z|$, and the largest $|z|$ on the disk is $4$, at $z=4$.`
    },
    "p-twocirc": {
      kind: "practice",
      answer: "24/5",
      problem: String.raw`The circles $x^2+y^2=6x$ and $x^2+y^2=8y$ meet at the origin $O$ and at a second point $X$. Find $OX$.

{{fig:twocirc}}`,
      solution: String.raw`In {{ref:fig:twocirc}}, inversion in the unit circle sends the circles to the lines $x=\tfrac16$ and $y=\tfrac18$, which meet at $X'=\left(\tfrac16,\tfrac18\right)$. Then
$$OX'=\sqrt{\tfrac1{36}+\tfrac1{64}}=\tfrac{10}{48}=\tfrac5{24},$$
so $OX=\boxed{\tfrac{24}5}$.`
    },
    "c-par": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Two circles touch at the pole from the same side, one inside the other. What are their images?`,
      choices: [String.raw`Two parallel lines with the pole between them`, String.raw`Two parallel lines on the same side of the pole`, String.raw`Two lines that meet at the pole`, String.raw`Two concentric circles`],
      solution: String.raw`Both circles have their diameters from the pole pointing the same way ({{ref:fig:c-par}}). By {{ref:images}} each becomes a line perpendicular to that direction, on the side the diameter points to, at distances $k^2/(2r_1)$ and $k^2/(2r_2)$. The lines are parallel by {{ref:contact}} and lie on the same side of the pole. The larger circle gives the nearer line.

{{fig:c-par}}`
    },
    "e-mmaths18": {
      kind: "example",
      slug: "2018-mmaths-individual-12",
      title: String.raw`A chain between two touching circles`,
      solution: String.raw`Put the contact point $T$ of $C_1$ and $C_2$ at the origin, with the centers at $(1,0)$ and $\left(\tfrac12,0\right)$, and invert with pole $T$ and radius $1$. By {{ref:images}}, $C_1$ becomes the line $x=\tfrac12$ and $C_2$ becomes the line $x=1$. The region inside $C_1$ and outside $C_2$ becomes the strip $\tfrac12<x<1$, by {{ref:sides}}.

Each $\omega_k$ lies in that region and touches $C_1$ and $C_2$, so by {{ref:contact}} its image is a circle of diameter $\tfrac12$ touching both lines: radius $\tfrac14$, center on the line $x=\tfrac34$. The circle $\omega_0$ of radius $\tfrac12$ meets the $x$-axis at $1$ and $2$; those points go to $1$ and $\tfrac12$, so the image of $\omega_0$ has center $\left(\tfrac34,0\right)$.

Consecutive image circles touch, so their centers are $\tfrac12$ apart along $x=\tfrac34$. The circles are distinct, so the chain never steps back, and $\omega_n'$ has center $\left(\tfrac34,\tfrac n2\right)$ after a reflection in the $x$-axis if needed ({{ref:fig:mmaths}}). The power of $T$ with respect to $\omega_n'$ is
$$\frac9{16}+\frac{n^2}4-\frac1{16}=\frac{n^2+2}4,$$
so by {{ref:images}} the radius of $\omega_n$ is
$$\frac{1/4}{(n^2+2)/4}=\frac1{n^2+2}.$$
For $n=100$ the radius is $\boxed{\tfrac1{10{,}002}}$. As a check, $n=0$ gives $\tfrac12$.

{{fig:mmaths}}`
    },
    "c-back": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In {{ref:e-mmaths18}}, continue the chain from $\omega_0$ in both directions. How many circles of the chain have radius $\tfrac1{11}$?`,
      choices: [String.raw`None`, String.raw`One`, String.raw`Two`, String.raw`Infinitely many`],
      solution: String.raw`Two. The image circle with center $\left(\tfrac34,\tfrac n2\right)$ comes from a circle of radius $\tfrac1{n^2+2}$, for negative $n$ as well, and $n^2+2=11$ for $n=\pm3$. The two circles are mirror images in the line of centers. The condition that the circles are distinct is what keeps the original chain going in one direction.`
    },
    "c-two": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Circles of radii $1$, $1$ and $\tfrac14$ touch each other externally. A small circle of radius $\tfrac1{12}$ touches all three. What is the other curve that touches all three?`,
      choices: [String.raw`A circle that encloses the three`, String.raw`A line`, String.raw`Another circle of radius $\tfrac1{12}$`, String.raw`There is none.`],
      solution: String.raw`A line ({{ref:fig:c-two}}). The curvatures are $1$, $1$ and $4$, so {{ref:descartes}} gives $6\pm2\sqrt{1+4+4}=6\pm6$. The root $12$ is the small circle, and the root $0$ is a curve of curvature $0$: the common tangent of the two unit circles, which also touches the circle of radius $\tfrac14$ between them. A negative root would have meant an enclosing circle.

{{fig:c-two}}`
    },
    "e-amc25": {
      kind: "example",
      slug: "2025-amc-10a-22",
      title: String.raw`The circle in the gap`,
      solution: String.raw`Write $s=k_1+k_2+k_3$. Expanding {{ref:descartes}} gives $k^2-2sk+2\left(k_1^2+k_2^2+k_3^2\right)-s^2=0$, and solving,
$$k=k_1+k_2+k_3\pm2\sqrt{k_1k_2+k_2k_3+k_3k_1}.$$
Here the curvatures are $1$, $\tfrac12$, $\tfrac13$, and $k_1k_2+k_2k_3+k_3k_1=\tfrac12+\tfrac16+\tfrac13=1$. So
$$k=\tfrac{11}6\pm2=\tfrac{23}6\ \text{ or }\ -\tfrac16.$$
The circle in the gap has the positive curvature, so $r=\boxed{\tfrac6{23}}$, choice (B). The other root is the circle of radius $6$ that encloses all three.`
    },
    "e-amc24": {
      kind: "example",
      slug: "2024-amc-10b-21",
      title: String.raw`The floor is a circle of curvature $0$`,
      solution: String.raw`The floor is a line, so its curvature is $0$. The pipes have curvatures $1$ and $4$. By the formula of {{ref:e-amc25}},
$$k=0+1+4\pm2\sqrt{0+4+0}=5\pm4,$$
so $k=9$ or $k=1$. The radii are $\tfrac19$, for the pipe in the gap, and $1$, for the pipe on the far side of the large one. Their sum is $\boxed{\tfrac{10}9}$, choice (C).`
    },
    "p-duke16": {
      kind: "practice",
      slug: "2016-duke-math-meet-individual-4",
      answer: "31",
      solution: String.raw`The curvatures are $\tfrac17$, $\tfrac17$, $\tfrac1{18}$, with sum $\tfrac{43}{126}$ and
$$\tfrac1{49}+\tfrac2{126}=\tfrac{16}{441}.$$
So $k=\tfrac{43}{126}\pm2\cdot\tfrac4{21}=\tfrac{43\pm48}{126}$. External tangency needs the positive root $\tfrac{91}{126}=\tfrac{13}{18}$, so $r=\tfrac{18}{13}$ and $m+n=\boxed{31}$ ({{ref:fig:duke}}). The negative root is the circle around all three.

{{fig:duke}}`
    },
    "p-lehigh99": {
      kind: "practice",
      slug: "1999-lehigh-math-contest-40",
      answer: "12/13",
      solution: String.raw`The curvatures are $-\tfrac14$, $1$, $\tfrac13$. Their sum is $\tfrac{13}{12}$, and
$$-\tfrac14+\tfrac13-\tfrac1{12}=0,$$
so the formula of {{ref:e-amc25}} has a double root $k=\tfrac{13}{12}$. The radius is $\boxed{\tfrac{12}{13}}$. The double root matches the picture: the circles of radii $1$ and $3$ fill a diameter, and the two circles in the gaps on either side are mirror images ({{ref:fig:lehigh99}}).

{{fig:lehigh99}}`
    },
    "p-smt20": {
      kind: "practice",
      slug: "2020-smt-geometry-10",
      answer: "6",
      solution: String.raw`Multiply all curvatures by $138$, which scales the figure by $\tfrac1{138}$. The curvatures $\tfrac1{23}$, $\tfrac1{46}$, $\tfrac1{69}$ become $6$, $3$, $2$, with sum $11$ and $18+6+12=36$. The circle in the gap has scaled curvature $11+2\cdot6=23$, so its curvature is $\tfrac{23}{138}=\tfrac16$ and its radius is $\boxed{6}$.`
    },
    "p-pappus": {
      kind: "practice",
      answer: "6/19",
      problem: String.raw`Circles $\Gamma$ and $\gamma$ of radii $3$ and $1$ touch internally at $T$. The circle $\omega_0$ lies inside $\Gamma$ and outside $\gamma$, touches both, and has its center on the line through their centers. Circles $\omega_1$ and $\omega_2$ continue the chain: each lies inside $\Gamma$ and outside $\gamma$, touches both and the previous circle, and the three circles are different. Find the radius of $\omega_2$.

{{fig:pappus}}`,
      solution: String.raw`Put $T$ at the origin with the centers on the positive $x$-axis, as in {{ref:fig:pappus}}, and invert with radius $1$. Then $\Gamma$ becomes $x=\tfrac16$ and $\gamma$ becomes $x=\tfrac12$. Each image circle has radius $s=\tfrac16$ and center on $x=\tfrac13$. The circle $\omega_0$ meets the axis at $2$ and $6$, whose images $\tfrac12$ and $\tfrac16$ show that $\omega_0'$ has center $\left(\tfrac13,0\right)$. So $\omega_n'$ has center $\left(\tfrac13,\tfrac n3\right)$, the power of $T$ is
$$\frac19+\frac{n^2}9-\frac1{36}=\frac{4n^2+3}{36},$$
and the radius of $\omega_n$ is $\dfrac{1/6}{(4n^2+3)/36}=\dfrac6{4n^2+3}$. For $n=2$ it is $\boxed{\tfrac6{19}}$.`
    },
    "c-neg": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`The circle $\omega$ has center $(3,0)$ and radius $5$. What is its image under inversion of radius $4$ about the origin?`,
      choices: [String.raw`$\omega$ itself`, String.raw`The circle with center $\left(\tfrac{16}3,0\right)$ and radius $\tfrac{16}5$`, String.raw`A line`, String.raw`The circle with center $(-3,0)$ and radius $5$`],
      solution: String.raw`The power of the origin is $9-25=-16$, so the origin is inside $\omega$ ({{ref:fig:c-neg}}). By {{ref:selfmap}}, the inversion followed by the half-turn about the origin sends $\omega$ to itself, so the inversion alone sends it to its half-turn: center $(-3,0)$, radius $5$. Check on the axis: $8$ goes to $2$ and $-2$ goes to $-8$, the ends of a diameter of that circle. Inverting the center does not give the center of the image.

{{fig:c-neg}}`
    },
    "c-hom": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Inversion with pole at the origin and radius $4$. The circle $\omega$ has center $(10,0)$ and radius $6$. Which homothety with center $O$ sends $\omega$ onto its image?`,
      choices: [String.raw`Ratio $\tfrac1{16}$`, String.raw`Ratio $\tfrac{16}{100}$`, String.raw`Ratio $-\tfrac14$`, String.raw`Ratio $\tfrac14$`],
      solution: String.raw`The power of $O$ is $100-36=64$, so by {{ref:homothety}} the ratio is $\tfrac{16}{64}=\tfrac14$ ({{ref:fig:c-hom}}). The image has center $\left(\tfrac52,0\right)$ and radius $\tfrac32$. Check: the circle meets the axis at $4$ and $16$, whose images are $4$ and $1$.

{{fig:c-hom}}`
    },
    "e-pumac20": {
      kind: "example",
      slug: "2020-pumac-division-a-geometry-7",
      title: String.raw`A radius that swaps two pairs of points`,
      solution: String.raw`A circle through $A$ that touches line $BC$ has a diameter at least the distance from $A$ to $BC$, with equality when the diameter is $AD$ for the foot $D$ of the altitude. The angles at $B$ and $C$ are acute, since $34^2+15^2>35^2$ and $35^2+15^2>34^2$, so $D$ lies on side $BC$. So $\Gamma$ is the circle on diameter $AD$.

Since $AD$ is a diameter, $\angle AXD=90^\circ$, so $X$ is the foot of the perpendicular from $D$ to $AB$. In the right triangle $ADB$ this gives $AX\cdot AB=AD^2$, and in the same way $AY\cdot AC=AD^2$. Invert with pole $A$ and radius $AD$. It swaps $X$ with $B$ and $Y$ with $C$, so it swaps line $XY$, which misses $A$, with the circle through $A$, $B$, $C$ ({{ref:fig:pumac20}}).

The inversion therefore maps the set of common points of line $XY$ and the circumcircle to itself. Two different points of a line that misses $A$ lie on different rays from $A$, so each common point is fixed. So $Z$ is on the circle of inversion and $AZ=AD$.

Heron's formula with $s=42$ gives area $\sqrt{42\cdot8\cdot27\cdot7}=252$, so $AD=\tfrac{2\cdot252}{15}=\tfrac{168}5$. Then $p+q=\boxed{173}$.

{{fig:pumac20}}`
    },
    "p-swap": {
      kind: "practice",
      answer: "9",
      problem: String.raw`A point $A$ is at distance $10$ from the center of a circle $\omega$ of radius $8$. The inversion with pole $A$ that maps $\omega$ to itself is used. A line through $A$ meets $\omega$ at $B$ and $C$ with $AB=4$. Find $AC$.

{{fig:swap}}`,
      solution: String.raw`In {{ref:fig:swap}} the power of $A$ is $100-64=36$, so by {{ref:selfmap}} the inversion has radius $6$ and swaps $B$ and $C$. So $AC=\tfrac{36}4=\boxed{9}$.`
    },
    "p-negpow": {
      kind: "practice",
      answer: "8",
      problem: String.raw`A point $O$ is at distance $3$ from the center of a circle $\omega$ of radius $5$. A chord of $\omega$ through $O$ is split by $O$ into two pieces, one of length $2$. Use the inversion of negative power that maps $\omega$ to itself to find the length of the other piece.

{{fig:negpow}}`,
      solution: String.raw`In {{ref:fig:negpow}} the power of $O$ is $9-25=-16$. By {{ref:selfmap}}, inversion of radius $4$ followed by the half-turn about $O$ maps $\omega$ to itself and swaps the two ends of each chord through $O$. So the other piece has length $\tfrac{16}2=\boxed{8}$.`
    },
    "p-angle": {
      kind: "practice",
      answer: "6",
      problem: String.raw`Two circles each touch both sides of a right angle with vertex $A$. One touches the sides at distance $4$ from $A$, and the other at distance $9$. The circles meet at $X$ and $Y$. Find $AX$.

{{fig:angle}}`,
      solution: String.raw`Invert with pole $A$ and radius $6$ ({{ref:fig:angle}}). The sides of the angle are lines through $A$, so they are kept, and the points at distance $4$ go to the points at distance $9$. The image of the first circle touches both sides at distance $9$ by {{ref:contact}}, so it is the second circle, and the inversion swaps the two circles.

So it maps $\{X,Y\}$ to itself. Both circles have their centers on the bisector, so $X$ and $Y$ are mirror images in it and lie on different rays from $A$. So each is fixed, and $AX=\boxed{6}$.

Check with coordinates: the circles are $(x-4)^2+(y-4)^2=16$ and $(x-9)^2+(y-9)^2=81$. Subtracting gives $x+y=\tfrac{13}2$, and then $x^2+y^2=8\cdot\tfrac{13}2-16=36$.`
    },
    "c-orth": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Inversion in the unit circle centered at the origin maps a circle with center $(5,0)$ to itself. What is its radius?`,
      choices: [String.raw`$1$`, String.raw`$4$`, String.raw`$\sqrt{24}$`, String.raw`$5$`],
      solution: String.raw`By {{ref:orth}} the power of the origin must be $1$, so $25-r^2=1$ and $r=\sqrt{24}$ ({{ref:fig:c-orth}}). The circle crosses the unit circle at right angles.

{{fig:c-orth}}`
    },
    "e-hmmt14": {
      kind: "example",
      slug: "2014-hmmt-february-geometry-9",
      title: String.raw`Orthogonality becomes perpendicular lines`,
      solution: String.raw`Put $P$ at the origin with the common tangent of $\omega_1$ and $\omega_2$ along the $y$-axis, so their centers are $(-10,0)$ and $(13,0)$. The circle $\omega_3$ passes through $P$ and crosses $\omega_1$ at right angles there, so its tangent at $P$ is the $x$-axis and its center is $\left(0,2\sqrt2\right)$.

Invert with pole $P$ and radius $1$. By {{ref:images}}, $\omega_1$ becomes $x=-\tfrac1{20}$, $\omega_2$ becomes $x=\tfrac1{26}$, and $\omega_3$ becomes $y=\tfrac1{4\sqrt2}$. The circle $\omega_4$ lies outside $\omega_1$ and $\omega_2$ and touches both, so its image is a circle in the strip between the two lines touching both ({{ref:fig:hmmt14}}). Its radius is half the width,
$$s=\tfrac12\left(\tfrac1{20}+\tfrac1{26}\right)=\tfrac{23}{520},$$
and its center is on the middle line $x=-\tfrac3{520}$. Angles are kept ({{ref:angles}}), so the image is orthogonal to the line $y=\tfrac1{4\sqrt2}$, which puts its center on that line.

The power of $P$ with respect to the image is
$$\frac{9}{520^2}+\frac1{32}-\frac{529}{520^2}=\frac1{32}-\frac1{520}=\frac{488}{16{,}640}.$$
By {{ref:images}} the radius of $\omega_4$ is
$$\frac{23}{520}\cdot\frac{16{,}640}{488}=\frac{23\cdot32}{488}=\boxed{\frac{92}{61}}.$$

{{fig:hmmt14}}`
    },
    "c-ptol": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Four points lie on a circle in the order $A$, $C$, $B$, $D$. Which equation does Ptolemy's theorem give?`,
      choices: [String.raw`$AC\cdot BD=AB\cdot CD+AD\cdot BC$`, String.raw`$AD\cdot BC=AB\cdot CD+AC\cdot BD$`, String.raw`$AB\cdot AC=AD\cdot BD+BC\cdot CD$`, String.raw`$AB\cdot CD=AC\cdot BD+AD\cdot BC$`],
      solution: String.raw`The diagonals join points that are not neighbors in the circular order, here $A$ with $B$ and $C$ with $D$ ({{ref:fig:c-ptol}}). Their product equals the sum of the products of opposite sides, $AC\cdot BD+CB\cdot DA$. In {{ref:ptolemy}} this is the equality case with $A$ and $B$ separating $C$ and $D$.

{{fig:c-ptol}}`
    },
    "e-lehigh19": {
      kind: "example",
      slug: "2019-lehigh-math-contest-32",
      title: String.raw`A collinearity that is Ptolemy's theorem`,
      solution: String.raw`Invert with pole $B$ and radius $4$. Then $A$ and $C$ are fixed, since $BA=BC=4$, and the circumcircle, which passes through $B$, becomes line $AC$. The point $P$ is on the arc $AC$ that does not contain $B$, so $P'$ is on segment $AC$ ({{ref:fig:lehigh19}}). By {{ref:distance}},
$$AP'=\frac{16\,AP}{4\,BP},\qquad P'C=\frac{16\,PC}{4\,BP},$$
and $AP'+P'C=4$ gives $BP=AP+PC$. That is Ptolemy's theorem for $ABCP$.

The angle $APC$ is $120^\circ$, because it is opposite the $60^\circ$ angle at $B$ in the cyclic quadrilateral. The law of cosines gives $AP^2+PC^2+AP\cdot PC=16$, so
$$BP^2=(AP+PC)^2=16+AP\cdot PC=21,$$
and $BP=\boxed{\sqrt{21}}$.

{{fig:lehigh19}}`
    },
    "p-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-geometry-5",
      answer: "8/17",
      solution: String.raw`The tangent from $A$ gives $AB^2=49+r_B^2$ and $AC^2=121+r_C^2$. Orthogonality gives $BC^2=r_B^2+r_C^2$ by {{ref:orth}}. So
$$2\,AB\cdot AC\cos A=AB^2+AC^2-BC^2=170.$$
The area gives $AB\cdot AC\sin A=40$. Dividing, $\tan A=\tfrac{80}{170}=\boxed{\tfrac8{17}}$ ({{ref:fig:cmimc17}}).

{{fig:cmimc17}}`
    },
    "p-pumac22a1": {
      kind: "practice",
      slug: "2022-pumac-division-a-geometry-1",
      answer: "1349",
      solution: String.raw`Write $a=2022$, so $\Gamma$ has radius $a\sqrt3$ and $A=(3a,0)$. Let $\Omega$ have center $M=(h,0)$ and radius $\rho=|3a-h|$. By {{ref:orth}}, $h^2=3a^2+\rho^2=3a^2+(3a-h)^2$, so $h=2a$ and $\rho=a$.

In triangle $OPM$ the angle at $P$ is right, $OM=2a$ and $PM=a$, so $\angle OMP=60^\circ$ and the arc from $P$ to $A$ on $\Omega$ subtends $120^\circ$ at $M$ ({{ref:fig:pumac22a1}}). Its length is $\tfrac{2\pi}3a=1348\pi$, so $m+n=\boxed{1349}$.

{{fig:pumac22a1}}`
    },
    "p-heptagon": {
      kind: "practice",
      answer: "1",
      problem: String.raw`A regular heptagon $ABCDEFG$ has side $1$. Find $\dfrac{AC\cdot AD}{AC+AD}$.

{{fig:heptagon}}`,
      solution: String.raw`Let $b=AC$ and $c=AD$ ({{ref:fig:heptagon}}). In the quadrilateral $ACDE$ the sides are $AC=b$, $CD=1$, $DE=1$ and $EA=c$, and the diagonals are $AD=c$ and $CE=b$. Ptolemy's theorem gives
$$bc=b+c,$$
so $\dfrac{bc}{b+c}=\boxed{1}$. Equivalently, $\dfrac1{AC}+\dfrac1{AD}=\dfrac1{AB}$.`
    },
    "e-umd26": {
      kind: "example",
      slug: "2026-umd-hsmc-part-i-25",
      title: String.raw`Discarding an image solution`,
      solution: String.raw`Put $B$ at the origin, $A=(-32,0)$ and $C=(-20,0)$, and invert with pole $B$ and $k^2=BA\cdot BC=640$. By {{ref:images}}:
- the circle on $AB$ has diameter $32$ from $B$, so it becomes the line $x=-20$, which is $\ell$;
- $\ell$ is at distance $20$, so it becomes a circle through $B$ with diameter $32$, the circle on $AB$;
- the circle on $CB$ has diameter $20$, so it becomes the line $x=-32$.

The circle $\omega$ is inside the circle on $AB$ and outside the circle on $CB$, so by {{ref:sides}} its image lies in the strip $-32<x<-20$. It touches both lines, so it has radius $6$ and center $(-26,y)$, and it touches the circle on $AB$, with center $(-16,0)$ and radius $16$ ({{ref:fig:umd26}}).

Internal contact needs $100+y^2=10^2$, so $y=0$. That image circle is its own preimage, the circle on diameter $AC$. It touches $\ell$ and the semicircle on $CB$ at the same point $C$, and half of it is below line $AB$, so it does not answer the problem. External contact needs $100+y^2=22^2$, so $y=8\sqrt6$. The power of $B$ is then $676+384-36=1024$, and the radius of $\omega$ is
$$\frac{640\cdot6}{1024}=\boxed{\frac{15}4},$$
choice (C). Its center is $\tfrac{640}{1024}\left(-26,8\sqrt6\right)=\left(-\tfrac{65}4,5\sqrt6\right)$, at distance $\tfrac{15}4$ from $\ell$.

{{fig:umd26}}`
    },
    "c-admit": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In {{ref:e-umd26}}, replace the two semicircles by full circles. How many circles now touch $\ell$, touch the larger circle internally and touch the smaller one externally, and have radius $\tfrac{15}4$?`,
      choices: [String.raw`None`, String.raw`One`, String.raw`Two`, String.raw`Four`],
      solution: String.raw`Two ({{ref:fig:c-admit}}). In the image the center is $(-26,y)$ with $y=\pm8\sqrt6$, and both signs now count. The two circles are mirror images in line $AB$, so they have the same radius. The original problem has only the upper one, since there are no semicircles below $AB$. The solution $y=0$ is a different circle, of radius $6$.

{{fig:c-admit}}`
    },
    "e-arb": {
      kind: "example",
      title: String.raw`A circle on the line of centers`,
      problem: String.raw`Circles $\Gamma$ and $\gamma$ of radii $4$ and $1$ touch internally at $T$. A circle $\omega$ touches $\Gamma$ from inside, $\gamma$ from outside, and the line through the centers of $\Gamma$ and $\gamma$. Find the radius of $\omega$.`,
      solution: String.raw`Put $T$ at the origin with the centers at $(4,0)$ and $(1,0)$, and invert with pole $T$ and radius $1$. Then $\Gamma$ becomes $x=\tfrac18$, $\gamma$ becomes $x=\tfrac12$, and the $x$-axis passes through the pole and is kept. The image of $\omega$ touches both lines and the axis, so it has radius $s=\tfrac3{16}$ and center $\left(\tfrac5{16},\tfrac3{16}\right)$ ({{ref:fig:arb}}).

Return with {{ref:images}}. The power of $T$ is $\tfrac{25}{256}+\tfrac9{256}-\tfrac9{256}=\tfrac{25}{256}$, so the radius of $\omega$ is
$$\frac{3/16}{25/256}=\boxed{\frac{48}{25}},$$
and its center is $\tfrac{256}{25}\left(\tfrac5{16},\tfrac3{16}\right)=\left(\tfrac{16}5,\tfrac{48}{25}\right)$. Check: the center is at height $\tfrac{48}{25}$, so $\omega$ touches the axis, and its distance from $(4,0)$ is $\tfrac{52}{25}=4-\tfrac{48}{25}$.

The same steps with radii $R>\rho$ give lines $x=\tfrac1{2R}$ and $x=\tfrac1{2\rho}$, image radius $\tfrac{R-\rho}{4R\rho}$, image center at height equal to its radius, and
$$r=\frac{4R\rho(R-\rho)}{(R+\rho)^2}.$$

{{fig:arb}}`
    },
    "p-ret1": {
      kind: "practice",
      answer: "3/2",
      problem: String.raw`Circles of radii $3$ and $1$ touch internally. Find the radius of a circle that touches the larger circle from inside, the smaller circle from outside, and the line through their centers.

{{fig:ret1}}`,
      solution: String.raw`With pole at the contact point of {{ref:fig:ret1}} and radius $1$, the image strip is $\tfrac16<x<\tfrac12$, so the image circle has radius $\tfrac16$ and center $\left(\tfrac13,\tfrac16\right)$. The power of the pole is $\tfrac19$, so the radius is $\dfrac{1/6}{1/9}=\boxed{\tfrac32}$. The formula of {{ref:e-arb}} gives $\tfrac{4\cdot3\cdot1\cdot2}{16}$, the same.`
    },
    "p-tworeturns": {
      kind: "practice",
      answer: "5/3",
      problem: String.raw`Circles of radii $1$ and $4$ touch externally at $T$, and $P$ is the point on their common tangent at $T$ with $PT=4$. Exactly two circles pass through $P$ and touch both given circles. Find the radius of the smaller one.`,
      solution: String.raw`__The image.__ Put $T$ at the origin, the common tangent along the $y$-axis, and the centers at $(-1,0)$ and $(4,0)$. Invert about $T$ with radius $1$. The circles become the lines $x=-\frac12$ and $x=\frac18$, and $P=(0,4)$ becomes $P'=\left(0,\frac14\right)$.

A circle that touches both given circles and does not pass through $T$ becomes a circle that touches both lines. It has radius $\rho=\frac5{16}$ and center $\left(-\frac3{16},c\right)$. It passes through $P'$ when
$$\tfrac9{256}+\left(\tfrac14-c\right)^2=\tfrac{25}{256},$$
so $c=0$ or $c=\frac12$. (A circle through $T$ that touches both would touch the common tangent at $T$, and could not pass through $P$.)

__The return.__ A circle of radius $\rho$ whose center is at distance $d$ from the pole comes from one of radius $\frac\rho{|d^2-\rho^2|}$.
- $c=0$: $d^2-\rho^2=\frac{9-25}{256}=-\frac1{16}$. The pole is inside the image circle, so the inside and the outside change places. The original has radius $\frac5{16}\cdot16=5$, and both given circles are inside it.
- $c=\frac12$: $d^2-\rho^2=\frac{9+64-25}{256}=\frac3{16}$. The pole is outside, and the original has radius $\frac5{16}\cdot\frac{16}3=\frac53$. It touches both given circles from outside.

{{fig:p-tworeturns}}

The smaller radius is $\frac53$ ({{ref:fig:p-tworeturns}}). As a check, the center $\left(-1,\frac83\right)$ is at distance $\frac83=1+\frac53$ from $(-1,0)$ and at distance $\frac{17}3=4+\frac53$ from $(4,0)$.`
    },
    "p-ret2": {
      kind: "practice",
      answer: "48/97",
      problem: String.raw`Take $\Gamma$, $\gamma$ and $\omega$ as in {{ref:e-arb}}. A circle $\omega_2$, different from $\omega$ and on the same side of the line of centers, touches $\Gamma$ from inside, $\gamma$ from outside, and $\omega$ from outside. Find its radius.

{{fig:ret2}}`,
      solution: String.raw`In the image of {{ref:e-arb}}, the circle $\omega_2$ of {{ref:fig:ret2}} becomes a circle $\omega_2'$ of radius $\tfrac3{16}$ and touches $\omega'$, so its center is $\left(\tfrac5{16},\tfrac9{16}\right)$. The other position, $\left(\tfrac5{16},-\tfrac3{16}\right)$, is the mirror image of $\omega$ on the other side of the line. The power of $T$ is
$$\frac{25}{256}+\frac{81}{256}-\frac9{256}=\frac{97}{256},$$
so the radius of $\omega_2$ is $\dfrac{3/16}{97/256}=\boxed{\tfrac{48}{97}}$.`
    },
    "r-dist": {
      kind: "practice",
      answer: "105",
      problem: String.raw`Inversion with pole $O$ and radius $15$. Points $P$ and $Q$ have $OP=3$, $OQ=5$ and $PQ=7$. Find $P'Q'$.

{{fig:rdist}}`,
      solution: String.raw`For {{ref:fig:rdist}}, {{ref:distance}} gives $P'Q'=\dfrac{225\cdot7}{3\cdot5}=\boxed{105}$.`
    },
    "r-line": {
      kind: "practice",
      answer: "6",
      problem: String.raw`Inversion with radius $6$. A line is at distance $3$ from the pole. Find the radius of its image.

{{fig:rline}}`,
      solution: String.raw`For {{ref:fig:rline}}, {{ref:images}} gives a circle through the pole with diameter $\tfrac{36}3=12$, so its radius is $\boxed{6}$.`
    },
    "r-circ": {
      kind: "practice",
      answer: "1",
      problem: String.raw`Inversion with pole at the origin and radius $4$. Find the radius of the image of the circle with center $(0,6)$ and radius $2$.

{{fig:rcirc}}`,
      solution: String.raw`In {{ref:fig:rcirc}} the power is $32$, so the image radius is $\dfrac{16\cdot2}{32}=\boxed{1}$, with center $\tfrac{16}{32}(0,6)=(0,3)$. Check: the circle meets the $y$-axis at $4$ and $8$, whose images are $4$ and $2$.`
    },
    "r-outer": {
      kind: "practice",
      answer: "6",
      problem: String.raw`Circles of radii $3$, $3$ and $2$ touch each other externally. A fourth circle encloses all three and touches each of them. Find its radius.`,
      solution: String.raw`The curvatures are $\tfrac13$, $\tfrac13$ and $\tfrac12$, with sum $\tfrac76$, and
$$2\sqrt{\tfrac13\cdot\tfrac13+\tfrac13\cdot\tfrac12+\tfrac12\cdot\tfrac13}=2\cdot\tfrac23=\tfrac43.$$
By {{ref:descartes}} the fourth curvature is $\tfrac76\pm\tfrac43$, that is, $\tfrac52$ or $-\tfrac16$. The enclosing circle has the negative root, so its radius is $\boxed{6}$. Its center is the point where the two circles of radius $3$ touch ({{ref:fig:router}}), and the check there is $3^2+4^2=(3+2)^2$.

{{fig:router}}`
    },
    "r-orth": {
      kind: "practice",
      answer: "120/13",
      problem: String.raw`Two orthogonal circles have radii $5$ and $12$. Find the length of their common chord.

{{fig:rorth}}`,
      solution: String.raw`By {{ref:orth}} the radii to a crossing point $X$ are perpendicular, so the centers are $13$ apart ({{ref:fig:rorth}}). The common chord is perpendicular to the line of centers, and half of it is the altitude from $X$ in the right triangle with legs $5$ and $12$, which is $\tfrac{60}{13}$. The chord is $\boxed{\tfrac{120}{13}}$.`
    },
    "r-pent": {
      kind: "practice",
      answer: "(1+sqrt(5))/2",
      problem: String.raw`A regular pentagon has side $1$. Find the length of a diagonal.

{{fig:rpent}}`,
      solution: String.raw`Let $d$ be the diagonal ({{ref:fig:rpent}}). In the cyclic quadrilateral $ABCD$ the sides $AB$, $BC$, $CD$ are $1$, the side $AD$ is $d$, and both diagonals are $d$. Ptolemy's theorem gives $d^2=1+d$, so $d=\boxed{\tfrac{1+\sqrt5}2}$.`
    },
    "r-unit3": {
      kind: "practice",
      answer: "(2sqrt(3)-3)/3",
      problem: String.raw`Three circles of radius $1$ touch each other externally. Find the radius of the circle in the gap between them that touches all three.

{{fig:runit3}}`,
      solution: String.raw`For {{ref:fig:runit3}}, the curvature is $3+2\sqrt3$, so the radius is $\dfrac1{3+2\sqrt3}=\boxed{\dfrac{2\sqrt3-3}3}$. Check: the centers form an equilateral triangle of side $2$ whose center is $\tfrac2{\sqrt3}$ from each vertex, and $\tfrac2{\sqrt3}-1=\tfrac{2\sqrt3-3}3$.`
    },
    "r-ahsme65": {
      kind: "practice",
      slug: "1965-ahsme-39",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The hole, of radius $\tfrac32$, encloses the others, so its curvature is $-\tfrac23$. The plugs have radii $1$ and $\tfrac12$, so curvatures $1$ and $2$. Then $-\tfrac23+2-\tfrac43=0$, so by the formula of {{ref:e-amc25}} the curvature of each gauge is $-\tfrac23+1+2=\tfrac73$. The two gauges are the double root, one on each side. The diameter is $\tfrac67\approx0.857$, choice $\boxed{\text{(B)}}$.`
    },
    "h-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-geometry-10",
      answer: "21/22",
      hints: [String.raw`Where does inversion in $\omega$ send the vertices?`, String.raw`Which triangle with vertex $I$ is similar to triangle $IAC$?`],
      solution: String.raw`Let $\omega$ have radius $r$, and let it touch $AB$, $BC$, $CD$, $DA$ at $W$, $X$, $Y$, $Z$. Invert in $\omega$. The tangents from $A$ touch at $Z$ and $W$, and $IA$ is perpendicular to $ZW$ at its midpoint. In the right triangle $IAW$ that midpoint $A'$ satisfies $IA\cdot IA'=r^2$, so $A'$ is the image of $A$. In the same way the images $B'$, $C'$, $D'$ are the midpoints of $WX$, $XY$, $YZ$.

These four midpoints form the Varignon parallelogram of $WXYZ$, so the diagonals $A'C'$ and $B'D'$ have a common midpoint $K$ ({{ref:fig:hmmt17}}).

By {{ref:distance}}, triangle $IAC$ is similar to triangle $IC'A'$ with ratio $\dfrac{r^2}{IA\cdot IC}$. A similarity sends midpoints to midpoints, so it sends $M$ to $K$ and
$$IK=\frac{r^2}{IA\cdot IC}\,IM.$$
In the same way $IK=\dfrac{r^2}{IB\cdot ID}\,IN$. Dividing,
$$\frac{IM}{IN}=\frac{IA\cdot IC}{IB\cdot ID}=\frac{12\cdot14}{16\cdot11}=\boxed{\frac{21}{22}}.$$

{{fig:hmmt17}}`
    },
    "h-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-february-geometry-9",
      answer: "294",
      hints: [String.raw`Which two curves touch all three circles?`, String.raw`What are the barycentric weights of $T$ in terms of the three radii?`],
      solution: String.raw`Let the curvatures be $k_a$, $k_b$, $k_c$ and $S=k_a+k_b+k_c$. The two curves that touch all three circles are the roots of {{ref:descartes}}, and by the formula of {{ref:e-amc25}} the two roots add to $2S$. One root is the line, with curvature $0$, and the other is the circle of radius $49$. So $2S=\tfrac1{49}$ and $S=\tfrac1{98}$.

The point $E$ divides $CA$ with $AE=r_a$ and $EC=r_c$, so $E=\dfrac{r_cA+r_aC}{r_a+r_c}$, which has weights proportional to $k_a$ and $k_c$. In the same way for $F$. So the cevians meet at
$$T=\frac{k_aA+k_bB+k_cC}{S}$$
({{ref:fig:hmmt20}}). All three circles are on one side of $\ell$, so $A$, $B$, $C$ are at distances $r_a$, $r_b$, $r_c$ from it, and $T$ is at distance
$$\frac{k_ar_a+k_br_b+k_cr_c}{S}=\frac3S=\boxed{294}.$$
The radius $341$ only guarantees that such a configuration exists.

{{fig:hmmt20}}`
    },
    "h-pappus": {
      kind: "practice",
      answer: "6",
      problem: String.raw`Circles $\Gamma$ and $\gamma$ touch internally at $T$, with $\gamma$ inside $\Gamma$. Circles $\omega_0$, $\omega_1$, $\omega_2$, $\omega_3$ lie inside $\Gamma$ and outside $\gamma$ and touch both. The center of $\omega_0$ is on the line of centers of $\Gamma$ and $\gamma$, each $\omega_{k+1}$ touches $\omega_k$, and the four circles are different. The circle $\omega_3$ has radius $r$, and its center is at distance $h$ from the line of centers. Find $h/r$.

{{fig:hpappus}}`,
      hints: [String.raw`Which inversion with pole $T$ maps $\omega_3$ to itself, and what do $\Gamma$ and $\gamma$ become?`, String.raw`Which marked point lies on the line of centers?`],
      solution: String.raw`The pole $T$ is outside $\omega_3$ ({{ref:fig:hpappus}}). By {{ref:selfmap}}, inversion with pole $T$ and radius the square root of the power of $T$ maps $\omega_3$ to itself. It sends $\Gamma$ and $\gamma$ to two parallel lines, both perpendicular to the line of centers, and $\omega_3$ touches both lines, so they are $2r$ apart.

The chain becomes a chain of circles of radius $r$ between the lines, each touching the next, by {{ref:contact}}. The line of centers passes through $T$ and is kept, and $\omega_0$ is symmetric in it, so $\omega_0'$ has its center on that line. Each step moves the center by $2r$ along the strip, so the center of $\omega_3'=\omega_3$ is at distance $6r$ from the line. So $h/r=\boxed{6}$, whatever the two radii are. In general the $n$th circle of the chain has its center at height $2n$ times its radius.`
    },
    "h-steiner": {
      kind: "practice",
      answer: "2sqrt(13)",
      problem: String.raw`A circle $\gamma$ of radius $1$ lies inside a circle $\Gamma$ of radius $9$. Six circles form a closed chain around $\gamma$: each touches $\Gamma$ from inside, $\gamma$ from outside, and its two neighbors in the chain, and the chain goes around once. Find the distance between the centers of $\Gamma$ and $\gamma$.

{{fig:steiner}}`,
      hints: [String.raw`Which inversion makes $\Gamma$ and $\gamma$ concentric (G3.3.7)?`, String.raw`The line through the two centers meets the circles in four points. Which ratio of their distances does every inversion keep?`],
      solution: String.raw`__Making the circles concentric.__ Put the centers on the $x$-axis and the radical axis of $\Gamma$ and $\gamma$ at $x=0$. They belong to one coaxial family (G3.3.7), so both have the form $x^2+y^2-2hx+g=0$ with the same $g$, and $h^2=g+r^2$. The circles do not meet, so $g>0$. They are nested, so they lie on the same side of the axis, and we may take both $h>\sqrt g$. Let the pole be $O=(\sqrt g,0)$. Its power with respect to such a circle is
$$2g-2h\sqrt g=-2\sqrt g\left(h-\sqrt g\right)<0,$$
so $O$ is inside both circles. By {{ref:homothety}} the image is homothetic to the circle with center $O$ and ratio $k^2$ over this power, so the image's center is at the signed distance $-\dfrac{k^2}{2\sqrt g}$ from $O$. This does not depend on $h$, so the two images are concentric.

__The ring.__ Let the images have radii $M>m$. Tangencies are kept, so the six circles in {{ref:fig:steiner}} become six equal circles in the ring, each of radius $\frac{M-m}2$ with center at distance $\frac{M+m}2$ from the common center. Neighbors touch, so
$$\frac{(M-m)/2}{(M+m)/2}=\sin30^\circ=\frac12.$$

__Coming back.__ The line of centers meets $\Gamma$ at $A,B$ and $\gamma$ at $C,D$, in the order $A,C,D,B$. In
$$q=\frac{AD\cdot CB}{AC\cdot DB}$$
each point appears once above and once below, so by {{ref:distance}} the inversion keeps $q$. Since $O$ is inside both circles, $A$ and $C$ are on one side of it and $B$ and $D$ on the other. For the images, then, $AC=DB=M-m$ and $AD=CB=M+m$, so $q=2^2=4$. For the original circles, with centers $d$ apart, $AD\cdot CB=(10+d)(10-d)$ and $AC\cdot DB=(8+d)(8-d)$. So
$$\frac{100-d^2}{64-d^2}=4,$$
which gives $3d^2=156$, $d^2=52$ and $d=\boxed{2\sqrt{13}}$. This is less than $9-1$, so $\gamma$ is inside $\Gamma$ as required.`
    },
    "h-pumac22": {
      kind: "practice",
      slug: "2022-pumac-division-a-geometry-6",
      answer: "6272",
      hints: [String.raw`Where can a circle through $B$ touch ray $AB$?`, String.raw`Which inversion with pole $A$ swaps $\omega_1$ and $\omega_2$?`],
      solution: String.raw`A circle tangent to both rays meets ray $AB$ only at its point of contact, so $\omega_1$ touches the rays at distance $10$ from $A$, and $\omega_2$ touches them at distance $14$. Inversion with pole $A$ and radius $\sqrt{140}$ keeps the two lines and sends the points at distance $10$ to the points at distance $14$, so by {{ref:contact}} it swaps $\omega_1$ and $\omega_2$. As in {{ref:e-pumac20}}, $X$ and $Y$ are on different rays from $A$, so both are fixed and $AX=AY=\sqrt{140}=2\sqrt{35}$ ({{ref:fig:pumac22}}).

Now $\cos A=\dfrac{100+196-256}{280}=\dfrac17$, so $\cos\tfrac A2=\tfrac2{\sqrt7}$ and $\tan\tfrac A2=\tfrac{\sqrt3}2$. The center $O_1$ of $\omega_1$ is on the bisector with $AO_1=\tfrac{10}{\cos(A/2)}=5\sqrt7$, and its radius is $10\tan\tfrac A2=5\sqrt3$. The chord $XY$ is perpendicular to $AO_1$. If $\theta=\angle XAO_1$, the law of cosines in triangle $AXO_1$ gives
$$\begin{gathered}140+175-2\sqrt{140}\cdot5\sqrt7\cos\theta=75,\\\cos\theta=\frac{12}{7\sqrt5}.\end{gathered}$$
So $\sin^2\theta=\tfrac{101}{245}$ and $XY=2\sqrt{140}\sin\theta=4\sqrt{\tfrac{101}7}$. The perimeter is $4\sqrt{35}+4\sqrt{\tfrac{101}7}$, and its square is
$$16\left(35+\frac{101}7+2\sqrt{505}\right)=\frac{5{,}536+224\sqrt{505}}7.$$
So $a+b+c+d=5{,}536+224+505+7=\boxed{6{,}272}$.

{{fig:pumac22}}`
    }
  },
  review: { title: "Review Problems", items: ["r-dist", "r-line", "r-circ", "r-outer", "r-orth", "r-pent", "r-unit3", "r-ahsme65"] },
  challenge: { title: "Challenge Problems", items: ["h-pumac22", "h-hmmt20", "h-pappus", "h-steiner", "h-hmmt17"] },
  marks: { hard: ["h-steiner"], veryHard: ["h-hmmt20", "h-hmmt17"] }
};
