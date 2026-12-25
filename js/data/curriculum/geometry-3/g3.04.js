// Geometry III · curriculum/packets/G3.4.md and tools/curriculum/verify/g3_04.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.4"] = {
  title: "Spiral Similarity and Advanced Transformation Geometry",
  opening: {
    body: String.raw`A square map lies on a table with corners $A=(0,0)$, $B=(12,0)$, $C=(12,12)$ and $D=(0,12)$. A copy printed at half size lies on top of it, turned a quarter-turn counterclockwise, with the copy of corner $A$ at $E=(8,2)$ and the copy of corner $B$ at $F=(8,8)$. Is there a point of the table that lies directly under its own copy?

{{fig:open}}

Nothing in {{ref:fig:open}} marks such a point. Any corner and its copy are far apart, and the copy is turned, so no line obviously joins the right points. Before reading on, make a guess.

{{item:c-open}}

The copy is described by two numbers and one point: it is half as large, it is turned by $90^\circ$, and $A$ lands at $E$. That is enough to write the map down, and finding the special point becomes a pair of linear equations. We solve it in Section G3.4.3.

This chapter is about maps that carry one ordered segment onto another. Such a map scales by one factor and turns by one angle, and away from a few exceptions it turns about a single point. Problems rarely name the map. A pair of similar triangles sharing a vertex, equal segments meeting at a point, or a chord carried onto an equal chord are the usual signs. The skill is reading which points correspond, which way the map turns and whether it is a mirror image.

### From Geometry II to Geometry III

Geometry II rotated, reflected and dilated figures about centers that were given, and composed a few such maps (G2.12). Chapter G3.3 ended with the two centers of similarity of a pair of circles. Here the center is the unknown. Expect to ask three questions often. Which point goes to which? Is the turn counterclockwise or clockwise? Could a mirror image satisfy the same lengths?

### What you need

- Homothety, rotation, reflection and their compositions (G2.12.1–5).
- Vectors, the dot product and the determinant $\det(u,v)$ as signed area (G2.13.1–2, G2.13.4).
- Directed angles and the concyclicity test (G3.1.1), Apollonius circles (G3.2.4) and the equal-power line of two circles (G3.3.1).
- Sum and difference formulas for sine and cosine (A2.16.4–5).
- Rotation matrices and solving a $2\times2$ linear system with an inverse (A2.21.3–4).
- Ptolemy's theorem (G2.5.1) and centers of similarity of two circles (G3.3.8).`
  },
  sections: {
    "G3.4.1": {
      body: String.raw`An __ordered segment__ $AB$ is a segment with a chosen first endpoint. Given two nonzero ordered segments $AB$ and $CD$, we want a map that keeps the shape of every figure, scales all lengths by one factor, and takes $A$ to $C$ and $B$ to $D$. Two numbers describe what must happen to $AB$. The __scale__ is $k=CD/AB$. The __turn__ $\theta$ is the counterclockwise angle from the direction of $B-A$ to the direction of $D-C$, taken modulo $360^\circ$.

A directed angle between lines is only defined modulo $180^\circ$ (G3.1.1), because a line has no preferred direction. A turn is between rays, so it is defined modulo $360^\circ$. The difference matters as soon as we say which endpoint goes where.

### Direct similarities

Write $R_\theta$ for the rotation by $\theta$ counterclockwise about the origin. A __direct similarity__ is a map of the form
$$X\mapsto kR_\theta X+t,\qquad k>0,$$
where $t$ is a fixed vector: a rotation and a dilation about the origin, then a translation (G2.12.1–2). Its linear part has a special shape,
$$kR_\theta=\begin{pmatrix}p&-q\\ q&p\end{pmatrix},\qquad p=k\cos\theta,\ q=k\sin\theta,$$
so a direct similarity is known once we know $p$, $q$ and $t$.

:::theorem direct | The map of one ordered segment onto another | ; direct similarity
Let $AB$ and $CD$ be nonzero ordered segments with scale $k$ and turn $\theta$. Exactly one direct similarity takes $A$ to $C$ and $B$ to $D$, namely
$$f(X)=C+kR_\theta(X-A).$$
:::

__Proof.__ Any direct similarity satisfies $f(X)-f(A)=kR_\theta(X-A)$, so it scales every displacement by $k$ and turns it by $\theta$. With $X=B$ this reads $D-C=kR_\theta(B-A)$. Comparing lengths fixes $k$, and comparing directions fixes $\theta$. Then $f(A)=C$ fixes $t$. Conversely, the displayed formula sends $A$ to $C$ and $B$ to $C+(D-C)=D$. $\square$

So a direct similarity is decided by one point and the image of one displacement. In coordinates the fastest route is to find $p$ and $q$ from $D-C$ and $B-A$ and never compute $\theta$ at all.

{{item:e-map}}

### Reversing the pairs

If we keep the two segments but pair $A$ with $D$ and $B$ with $C$, the target displacement becomes $C-D=-(D-C)$. The scale is unchanged and the turn grows by $180^\circ$. Reversing the order of both segments, so that $BA$ goes to $DC$, changes nothing: it is still $A\to C$ and $B\to D$.

{{item:c-reverse}}

### Orientation and the mirror image

Three side lengths fix a triangle only up to reflection. A direct similarity also keeps __orientation__, the sign of the determinant $\det(B-A,E-A)$ that measures signed area (G2.13.4), because
$$\det(kR_\theta u,kR_\theta v)=k^2\det(u,v).$$
A reflection reverses that sign. So two triangles with proportional sides are similar, but the map between them is direct only when the two determinants have the same sign. Before using a direct similarity, audit the orientation. Read the vertex order in the statement, and check the diagram against it, because a figure drawn the other way round satisfies every length condition.

{{item:e-mirror}}

{{item:c-prop}}

### Practice

{{item:p-image}}

{{item:p-turn}}

{{item:p-hmmt21g7}}`
    },
    "G3.4.2": {
      body: String.raw`We prove in Section G3.4.3 that a direct similarity which is not a translation fixes exactly one point $S$. Then the map is a rotation and a dilation about $S$,
$$f(X)=S+kR_\theta(X-S),$$
called a __spiral similarity__ with __center__ $S$. How do we find $S$ from the two segments alone, without writing the map in coordinates?

### Two kinds of locus

If $S$ is the center of the map taking $A$ to $C$ and $B$ to $D$, then
$$\frac{SC}{SA}=\frac{SD}{SB}=k,$$
and the turn from ray $SA$ to ray $SC$ is $\theta$, as is the turn from ray $SB$ to ray $SD$. Each ratio puts $S$ on an Apollonius circle of a pair of points (G3.2.4), or on a perpendicular bisector when $k=1$. Each turn puts $S$ on an arc through a pair of points. Two different curves among these four usually leave only a couple of candidates, and the conditions not yet used decide between them.

The angle conditions give the most convenient pair. Suppose lines $AB$ and $CD$ meet at a single point $X$. The map turns line $AB$ to line $CD$, so the directed angle $\angle(XA,XC)$ equals $\theta$ modulo $180^\circ$. The same is true of $\angle(SA,SC)$. By the concyclicity test for directed angles (G3.1.1), $S$ lies on the circle through $A$, $C$ and $X$. In the same way it lies on the circle through $B$, $D$ and $X$.

:::theorem center | Locating a spiral center | ; spiral center
Let $f$ be a direct similarity taking $A$ to $C$ and $B$ to $D$ that is not a translation, and let lines $AB$ and $CD$ meet at a single point $X$. Then the center of $f$ lies on the circle through $A$, $C$, $X$ and on the circle through $B$, $D$, $X$. It is the second common point of these circles, or $X$ itself if the circles are tangent at $X$.
:::

The crossing $X$ is on both circles but is usually not the center. It is the center only when $f$ fixes it, and then $f$ is a spiral similarity about $X$ that carries line $XA$ onto line $XC$. The two circles are then images of each other under a dilation about $X$, so they are tangent there. In every other case the center is the other common point, as in {{ref:fig:center}}. A check of one image settles which situation we are in.

{{fig:center}}

{{item:e-center}}

{{item:c-reject}}

### When the construction fails

The circles need the crossing $X$. If $AB$ is parallel to $CD$, the turn is $0^\circ$ or $180^\circ$ and $f$ is a homothety, with ratio $k$ or $-k$, unless it is a translation ($k=1$ and turn $0^\circ$). A homothety's center lies on the line through any point and its image, so the center is where lines $AC$ and $BD$ cross. If those two lines coincide, all four points are collinear, and we use the ratio instead: the center $H$ satisfies $C-H=\pm k(A-H)$.

A fixed endpoint is the simplest failure of all. If $C=A$, then $A$ is fixed and is the center, though both circles of {{ref:center}} pass through it and tell us nothing.

{{item:e-parallel}}

### Practice

{{item:p-locate}}

{{item:p-ratio}}

{{item:p-parallel}}`
    },
    "G3.4.3": {
      body: String.raw`Write a direct similarity as $f(X)=MX+t$ with $M=kR_\theta$. A fixed point satisfies $X=MX+t$, that is,
$$(I-M)X=t.$$
This is a $2\times2$ linear system (A2.21.3). It has exactly one solution when the determinant of $I-M$ is not zero.

### One center, or a translation

The matrix $I-M$ has entries $1-p$, $q$, $-q$, $1-p$ with $p=k\cos\theta$ and $q=k\sin\theta$, so
$$\begin{aligned}\det(I-M)&=(1-k\cos\theta)^2+(k\sin\theta)^2\\&=1-2k\cos\theta+k^2.\end{aligned}$$
A sum of two squares is zero only when both squares are, here when $k\cos\theta=1$ and $k\sin\theta=0$. That forces $k=1$ and $\theta=0$.

:::theorem fixed | Fixed points of a direct similarity | ; fixed point of a similarity
The direct similarity $X\mapsto kR_\theta X+t$ has exactly one fixed point unless $k=1$ and $\theta\equiv0$. In that case it is the translation by $t$: it fixes no point when $t\ne0$ and every point when $t=0$.
:::

So every direct similarity is a spiral similarity about a center, a translation or the identity. Two special turns deserve names. When $\theta\equiv0$ and $k\ne1$, the map is the homothety with ratio $k$ about its center. When $\theta\equiv180^\circ$, it is the homothety with ratio $-k$, which is a half-turn when $k=1$.

{{item:c-det}}

Now the opening map is easy. The copy sends $A=(0,0)$ to $E=(8,2)$ with scale $\tfrac12$ and turn $90^\circ$, so by {{ref:direct}} it is $f(x,y)=(8-\tfrac y2,\,2+\tfrac x2)$. The fixed point solves $x=8-\tfrac y2$ and $y=2+\tfrac x2$, which give $x=\tfrac{28}5$ and $y=\tfrac{24}5$. This point lies inside the copy, which covers $2\le x\le8$ and $2\le y\le8$, so it really is on the table under both maps. As a check, $f\big(\tfrac{28}5,\tfrac{24}5\big)=\big(8-\tfrac{12}5,\,2+\tfrac{14}5\big)=\big(\tfrac{28}5,\tfrac{24}5\big)$.

{{item:e-aime08}}

### The second correspondence

A spiral similarity about $S$ comes with a partner. If $S$ takes $A$ to $C$ and $B$ to $D$, look at the triangles $SAB$ and $SCD$.

:::theorem second | The second spiral similarity | ; second spiral similarity
Let a spiral similarity about $S$ take $A$ to $C$ and $B$ to $D$, where $S$ is none of the four points. Then the spiral similarity about $S$ taking $A$ to $B$ also takes $C$ to $D$. Its scale is $SB/SA$ and its turn is the turn from ray $SA$ to ray $SB$.
:::

__Proof.__ Put $S$ at the origin. The first map gives $C=kR_\theta A$ and $D=kR_\theta B$. Let $g$ be the spiral similarity about $S$ taking $A$ to $B$, so that $B=mR_\varphi A$ with $m=SB/SA$. Rotations about the same point commute, so
$$\begin{aligned}D&=kR_\theta B=kR_\theta\,mR_\varphi A\\&=mR_\varphi\,kR_\theta A=mR_\varphi C=g(C).\qquad\square\end{aligned}$$

The two maps share a center but not, in general, a scale: the first has scale $SC/SA$ and the second $SB/SA$. In a figure the pair shows up as two pairs of similar triangles, $SAC\sim SBD$ and $SAB\sim SCD$, with the same vertex $S$. When a problem hands you one pair, look for the other.

### Telling two candidate centers apart

A construction that uses only lines and circles cannot see which endpoint goes where. The circle through $A$, $C$ and $X$ is also the circle through $C$, $A$ and $X$. So a computation that ignores order can return the center of the reversed pairing $A\to D$, $B\to C$, and the two candidates can look equally plausible, like $S$ and $T$ in {{ref:fig:two}}.

{{fig:two}}

{{item:e-check}}

### Practice

{{item:p-fix}}

{{item:p-twocenters}}

{{item:p-homcenter}}`
    },
    "G3.4.4": {
      body: String.raw`A chain of maps is often easier to understand as a single map. Composing two spiral similarities about different centers gives another direct similarity, and {{ref:fixed}} tells us what kind.

### Scale and turn multiply and add

Write the first map as $X\mapsto kR_\alpha X+t_1$ and the second as $X\mapsto mR_\beta X+t_2$. Doing the first and then the second gives
$$\begin{aligned}X&\mapsto mR_\beta\big(kR_\alpha X+t_1\big)+t_2\\&=kmR_{\alpha+\beta}X+\big(mR_\beta t_1+t_2\big),\end{aligned}$$
because the product of two rotation matrices about the origin is the rotation by the sum of the angles (A2.21.4).

:::theorem compose | Composing similarities about different centers | ; composition of similarities
The composition of two direct similarities with scales $k,m$ and turns $\alpha,\beta$ is a direct similarity with scale $km$ and turn $\alpha+\beta$. It is a spiral similarity about one center unless $km=1$ and $\alpha+\beta\equiv0$, in which case it is a translation.
:::

The scales and turns do not depend on the centers at all. The centers only decide the translation part, which in turn decides where the new center is. In particular, two half-turns about $S$ and $T$ have total turn $360^\circ\equiv0$ and scale $1$, so they compose to a translation. Following one point shows which: $S$ stays put under the first half-turn and goes to $2T-S$ under the second. The composition is the translation by $2(T-S)$, twice the vector from the first center to the second.

{{item:e-chain}}

The order matters as soon as the centers differ. In {{ref:fig:chain}} the two orders give translations by $(2,2)$ and $(-2,2)$. Both are translations, as {{ref:compose}} promises, but they are different ones.

{{item:c-close}}

### Transferring a segment by rotation

A rotation about a vertex of an equilateral triangle or a square is the commonest transfer in contest problems. If a $60^\circ$ rotation about $A$ takes $B$ to $C$, it takes any point $P$ to a point $Q$ with $AQ=AP$ and $CQ=BP$, and triangle $APQ$ is equilateral. Three distances from $P$ to the vertices then sit in one triangle $PQC$. This is a single rotation, but chains of such moves, like the dance of Polly and Quentin, are where {{ref:compose}} earns its keep.

{{item:e-amc26}}

### Practice

{{item:p-compose1}}

{{item:p-halfturns}}

{{item:p-order}}`
    },
    "G3.4.5": {
      body: String.raw`So far every map has kept orientation. An __indirect similarity__ is a map $X\mapsto kAX+t$ where $A$ is a reflection matrix (A2.21.4) and $k>0$. It reverses the sign of every determinant, so it turns a counterclockwise triangle into a clockwise one. A reflection in a line is the simplest example, and a __glide reflection__, a reflection in a line followed by a translation along that line, is another.

### Two maps for two segments

Given ordered segments $AB$ and $CD$, the direct map $f$ of {{ref:direct}} is one similarity taking $A\to C$ and $B\to D$. Reflecting in line $AB$ first fixes $A$ and $B$, so $f\circ\sigma_{AB}$ is a second one, where $\sigma_{AB}$ is the reflection in line $AB$.

:::theorem indirect | The two similarities on a pair of segments | ; indirect similarity
Let $AB$ and $CD$ be nonzero ordered segments and $f$ the direct similarity taking $A$ to $C$ and $B$ to $D$. The similarities taking $A$ to $C$ and $B$ to $D$ are exactly $f$ and $f\circ\sigma_{AB}$. The image of a point off line $AB$ tells them apart: $f$ keeps it on the same side of the image line as the original is of $AB$, and $f\circ\sigma_{AB}$ puts it on the other side.
:::

__Proof.__ Any similarity $g$ with $g(A)=C$ and $g(B)=D$ gives a map $f^{-1}\circ g$ that fixes $A$ and $B$ and keeps all distances. An isometry fixing two points fixes every point of their line, so it is the identity or the reflection in that line (G2.12.4). Hence $g=f$ or $g=f\circ\sigma_{AB}$.

For the sides, take a point $X$ off line $AB$. The direct map $f$ keeps the sign of every determinant, so $f(X)$ lies to the left of ray $CD$ exactly when $X$ lies to the left of ray $AB$. The reflection $\sigma_{AB}$ first moves $X$ to the other side of $AB$, so $f(\sigma_{AB}(X))$ lies on the other side of $CD$ from $f(X)$. $\square$

An indirect map reverses turns: if a ray turns counterclockwise by $\theta$ to reach another ray, their images are related by a clockwise turn of $\theta$. Two indirect maps therefore make a direct one, since each reverses orientation and the second undoes the reversal.

{{item:e-amc22}}

### When the mirror is the right answer

A statement that gives the side lengths of two similar triangles and the position of one side does not decide the orientation of the second triangle. Something else in the statement does, such as which side of a line the third vertex lies on, and then the indirect map may be the one required.

{{item:e-reflected}}

### Iterating an indirect map

The square of an indirect similarity is direct, with the scale squared. A glide reflection with no scaling squares to a translation along its axis, so it has no fixed point. A scaled reflection with scale $k\ne1$ is different. Its square is a homothety with ratio $k^2$, so by {{ref:fixed}} it has a fixed point, and that point is fixed by the map itself.

{{item:e-glide}}

{{item:c-scaled}}

### Practice

{{item:p-fall21}}

{{item:p-amc20}}

{{item:p-chmmc26}}

{{item:p-side}}`
    },
    "G3.4.6": {
      body: String.raw`In a problem no one writes "spiral similarity". The map has to be found, and the work is choosing which points correspond. A few configurations recur.

- __Two similar triangles with a common vertex.__ If $SAC\sim SBD$ with the same orientation, the spiral similarity about $S$ takes $A,B$ to $C,D$, and {{ref:second}} supplies the partner pair $SAB\sim SCD$.
- __Two segments meeting at a point with equal or proportional lengths.__ Equal chords of a circle, the sides of two squares or two equilateral triangles at a common vertex: the rotation about the center or the common vertex carries one onto the other.
- __Two circles through a common point.__ If circles meet at $X$ and $S$, a line through $X$ cuts them at $A$ and $C$, and another line through $X$ cuts them at $B$ and $D$, then $S$ is the center of the map taking $A,B$ to $C,D$. This is {{ref:center}} read backwards, and it is the Miquel point of Section G3.3.6 in disguise.
- __Two circles that touch, or two circles and their common tangents.__ The relevant maps are the homotheties about the centers of similarity (G3.3.8).

Once a correspondence is chosen, check it against the statement. A map that fits two pairs of points by length can still be the mirror image of the right one, so test a third point, or a side or angle condition, before relying on it.

### Rotation in a cyclic quadrilateral

In a cyclic quadrilateral with two equal adjacent sides, the rotation about their common vertex is often the cleanest route. Ptolemy's theorem (G2.5.1) can reach the same numbers, but the rotation shows why.

{{item:e-hmmt21}}

{{item:e-hmmt18}}

### Choosing a center of similarity

Two circles with different radii have two centers of similarity (G3.3.8). The external center takes each circle to the other with a positive ratio, and lies on the common external tangents. The internal center does it with a negative ratio, and lies on the internal tangents. When the radii are equal, the positive ratio would be $1$, the map would be a translation, and the external center does not exist. A problem that names a contact point or a tangent decides which of the two maps it uses.

{{item:e-contact}}

{{item:c-contact}}

### Practice

{{item:p-amc17}}

{{item:p-squares}}

{{item:p-contact}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A direct similarity is decided by one ordered segment and its image: it scales by $k$ and turns by $\theta$, and in coordinates its linear part is $\begin{pmatrix}p&-q\\ q&p\end{pmatrix}$ ({{ref:direct}}).
- Its fixed point solves a $2\times2$ system with determinant $1-2k\cos\theta+k^2$. That determinant vanishes only for a translation, so every other direct similarity is a spiral similarity about one center ({{ref:fixed}}).
- The center lies on the two circles through the crossing of the supports ({{ref:center}}), and it also serves the second correspondence $A\to B$, $C\to D$ ({{ref:second}}).
- Compositions multiply scales and add turns, and the centers only move the translation part ({{ref:compose}}).
- On a pair of segments there are exactly two similarities, one direct and one indirect, and a third point decides ({{ref:indirect}}).

### Signals to look for

- Two similar triangles with a common vertex, or two equal segments from a common point: a spiral similarity or a rotation about that point.
- Two circles through a common point, with lines through it: the second common point is a spiral center.
- An equilateral triangle or a square with given distances from an inner point: rotate by $60^\circ$ or $90^\circ$ about a vertex.
- A repeated move, or a pair of moves repeated: find the single map, then its fixed point.
- Side lengths alone for a second triangle: decide its orientation before trusting a direct map.

### Where this goes next

Chapter G3.5 handles configurations where no single map fits all the pieces, and passes ratios around a network of triangles with trigonometry instead. Chapter G3.8 rewrites every map in this chapter as $z\mapsto az+b$ or $z\mapsto a\bar z+b$ with complex numbers, which makes compositions and fixed points one-line computations.

### Reference cards

- [[spiral-similarity]] The center, the two correspondences and the circle construction.
- [[composing-rotations]] Composing rotations about different centers.
- [[reflection-composition]] Products of reflections are rotations or translations.
- [[rotation-reflection-matrices]] The matrices of rotations, reflections and scalings.
- [[homothety-monge]] Centers of similarity of two circles.
- [[point-in-equilateral]] Rotating a point inside an equilateral triangle.
- [[determinant-geometric]] The determinant as signed area and orientation.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`How many points of the table lie directly under their own copy?`,
      choices: [String.raw`None, because the copy is turned.`, String.raw`Exactly one.`, String.raw`A whole line of points.`, String.raw`It depends on where the copy was printed, and the figure does not settle it.`],
      solution: String.raw`Exactly one. The copy is the image of the map under a direct similarity with scale $\tfrac12$ and turn $90^\circ$, and such a map has exactly one fixed point unless it is a translation ({{ref:fixed}}). Here the point is $\big(\tfrac{28}5,\tfrac{24}5\big)$, labeled $S$ in {{ref:fig:open}}, and it lies inside the copy.`
    },
    "e-map": {
      kind: "example",
      title: String.raw`Writing the map from two pairs of points`,
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $C=(1,2)$ and $D=(3,6)$. Find the direct similarity taking $A$ to $C$ and $B$ to $D$, its scale, and the image of $E=(2,3)$.`,
      solution: String.raw`The displacement $B-A=(4,0)$ must go to $D-C=(2,4)$ ({{ref:fig:e-map}}). With the linear part $\begin{pmatrix}p&-q\\ q&p\end{pmatrix}$ this reads $(4p,4q)=(2,4)$, so $p=\tfrac12$ and $q=1$. The scale is $k=\sqrt{p^2+q^2}=\tfrac{\sqrt5}2$, which matches $CD/AB=\sqrt{20}/4$.

By {{ref:direct}}, $f(X)=C+\begin{pmatrix}1/2&-1\\ 1&1/2\end{pmatrix}(X-A)$. For $E$,
$$\begin{aligned}f(E)&=(1,2)+\big(\tfrac12\cdot2-1\cdot3,\ 1\cdot2+\tfrac12\cdot3\big)\\&=(1,2)+\big(-2,\tfrac72\big)=\big(-1,\tfrac{11}2\big).\end{aligned}$$

Check: $f(B)=(1,2)+(2,4)=(3,6)=D$, and $|f(E)-C|=\sqrt{4+\tfrac{49}4}=\tfrac{\sqrt{65}}2$, which is $\tfrac{\sqrt5}2\cdot AE=\tfrac{\sqrt5}2\cdot\sqrt{13}$.

{{fig:e-map}}`
    },
    "c-reverse": {
      kind: "checkpoint",
      answer: "130",
      prompt: "Enter the number of degrees.",
      q: String.raw`The direct similarity taking $A$ to $C$ and $B$ to $D$ turns by $50^\circ$ counterclockwise. By how many degrees counterclockwise, from $0$ to $360$, does the direct similarity taking $C$ to $B$ and $D$ to $A$ turn?`,
      solution: String.raw`The map in the question takes $D-C$ to $A-B$ ({{ref:fig:c-reverse}}). The first map turns $B-A$ by $50^\circ$ to the direction of $D-C$, so going back from $D-C$ to $B-A$ is a turn of $-50^\circ$. The vector $A-B$ points the opposite way, another $180^\circ$. The turn is $180^\circ-50^\circ=130^\circ$. It is not the inverse map, which would take $C$ to $A$ and $D$ to $B$.

{{fig:c-reverse}}`
    },
    "e-mirror": {
      kind: "example",
      title: String.raw`A mirror image with the same side lengths`,
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $E=(2,3)$, $C=(1,2)$ and $D=(3,6)$. The points $F=\big(-1,\tfrac{11}2\big)$ and $G=\big(5,\tfrac52\big)$ both give triangles $CDF$ and $CDG$ whose sides are $\tfrac{\sqrt5}2$ times those of $ABE$. Which of the two is the image of $ABE$ under a direct similarity?`,
      solution: String.raw`Compare orientations with determinants:
$$\begin{aligned}\det(B-A,E-A)&=\det\big((4,0),(2,3)\big)=12,\\ \det(D-C,F-C)&=\det\big((2,4),(-2,\tfrac72)\big)\\&=7+8=15,\\ \det(D-C,G-C)&=\det\big((2,4),(4,\tfrac12)\big)\\&=1-16=-15.\end{aligned}$$
The first two are positive, so $CDF$ has the orientation of $ABE$ and is its direct image, as found by computing $f(E)$. The last is negative, so $CDG$ is the mirror image. Indeed $G=f(E')$, where $E'=(2,-3)$ is the reflection of $E$ in line $AB$ ({{ref:fig:mirror}}).

{{fig:mirror}}

The sizes check out as well: $15=\tfrac54\cdot12$, and $\tfrac54=k^2$, as the determinant identity requires.`
    },
    "c-prop": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Triangle $DEF$ has sides $DE=2AB$, $EF=2BC$ and $FD=2CA$. What can you conclude about the similarity taking $A,B,C$ to $D,E,F$?`,
      choices: [String.raw`It is a direct similarity.`, String.raw`It may be direct or indirect, and the lengths cannot tell which.`, String.raw`It is direct if we list the image as $D,F,E$ instead.`, String.raw`Nothing, until an angle of the two triangles is known.`],
      solution: String.raw`Choice B ({{ref:fig:c-prop}}). Proportional sides give a similarity, but a triangle and its mirror image have the same side lengths. Only the signs of $\det(B-A,C-A)$ and $\det(E-D,F-D)$ decide. Choice C changes the correspondence, which spoils the side ratios. Choice D is too cautious: the angles are already equal, so knowing one adds nothing about orientation.

{{fig:c-prop}}`
    },
    "p-image": {
      kind: "practice",
      answer: "-2",
      problem: String.raw`A direct similarity takes $A=(1,1)$ to $C=(0,0)$ and $B=(3,2)$ to $D=(-1,3)$. It takes $E=(2,4)$ to $(p,q)$. Find $p+q$.`,
      solution: String.raw`The displacement $(2,1)$ must go to $(-1,3)$, so $(2p'-q',\,2q'+p')=(-1,3)$ for the linear part $\begin{pmatrix}p'&-q'\\ q'&p'\end{pmatrix}$ ({{ref:fig:p-image}}). This gives $p'=\tfrac15$ and $q'=\tfrac75$. Then
$$\begin{aligned}f(E)&=C+\begin{pmatrix}1/5&-7/5\\ 7/5&1/5\end{pmatrix}(1,3)\\&=\big(\tfrac15-\tfrac{21}5,\ \tfrac75+\tfrac35\big)=(-4,2).\end{aligned}$$
So $p+q=-2$. Check: $|f(E)-C|=\sqrt{20}$ and $AE=\sqrt{10}$, a ratio of $\sqrt2=CD/AB=\sqrt{10}/\sqrt5$.

{{fig:p-image}}`
    },
    "p-turn": {
      kind: "practice",
      answer: "250",
      problem: String.raw`The direct similarity taking $A$ to $C$ and $B$ to $D$ has scale $3$ and turn $70^\circ$. The direct similarity taking $A$ to $D$ and $B$ to $C$ has turn $\varphi^\circ$ with $0\le\varphi<360$. Find $\varphi$.`,
      solution: String.raw`The new map must take $B-A$ to $C-D=-(D-C)$ ({{ref:fig:p-turn}}). The vector $D-C$ is $B-A$ turned by $70^\circ$ and scaled, and its negative is turned by a further $180^\circ$. So $\varphi=250$, and the scale is still $3$.

{{fig:p-turn}}`
    },
    "p-hmmt21g7": {
      kind: "practice",
      answer: "12",
      slug: "2021-hmmt-february-geometry-7",
      hints: [String.raw`Once $B$ is chosen, $C$ is fixed. Which map about $A$ takes $B$ to $C$?`],
      solution: String.raw`Triangle $ABC$ is isosceles and right-angled at $B$, so $AC=\sqrt2\,AB$ and the turn from ray $AB$ to ray $AC$ is $45^\circ$. Thus $C$ is the image of $B$ under the spiral similarity about $A$ with scale $\sqrt2$ and turn $45^\circ$ (for one of the two choices of side). As $B$ runs over $\Gamma$, the point $C$ runs over the image of $\Gamma$: a circle of radius $r\sqrt2$ whose center $P$ is the image of $O$. Since $AP=30\sqrt2$ at $45^\circ$ to $AO$, triangle $AOP$ is right-angled and isosceles, so $OP=30$ ({{ref:fig:hmmt7}}).

{{fig:hmmt7}}

Points $B$ and $C$ both lie on $\Gamma$ exactly when $C$ is a common point of $\Gamma$ and its image. Two circles with radii $r$ and $r\sqrt2$ and centers $30$ apart meet when
$$r\sqrt2-r\le30\le r+r\sqrt2,$$
that is, $30(\sqrt2-1)\le r\le 30(\sqrt2+1)$. The least $r$ is $30(\sqrt2-1)\approx12.43$, where the circles touch and $B$ and $C$ exist, and every $r$ in the range has $\lfloor r\rfloor\ge12$. The answer is $12$.`
    },
    "e-center": {
      kind: "example",
      title: String.raw`Finding the center with two circles`,
      problem: String.raw`Let $A=(0,0)$, $B=(2,0)$, $C=(1,1)$ and $D=(1,5)$. Find the center of the direct similarity taking $A$ to $C$ and $B$ to $D$.`,
      solution: String.raw`Lines $AB$ and $CD$ are $y=0$ and $x=1$, so they cross at $X=(1,0)$. The circle through $A$, $C$, $X$ and the circle through $B$, $D$, $X$ are
$$\begin{aligned}x^2+y^2-x-y&=0,\\ x^2+y^2-3x-5y+2&=0.\end{aligned}$$
Subtracting gives their common chord, $2x+4y=2$, or $x=1-2y$. Substituting in the first equation gives $5y^2-3y=0$, so $y=0$ (the point $X$) or $y=\tfrac35$. The second common point is $S=\big(-\tfrac15,\tfrac35\big)$, as in {{ref:fig:center}}.

Check: $A-S=\big(\tfrac15,-\tfrac35\big)$ and $C-S=\big(\tfrac65,\tfrac25\big)$, and turning $A-S$ by $90^\circ$ gives $\big(\tfrac35,\tfrac15\big)$, half of $C-S$. Likewise $B-S=\big(\tfrac{11}5,-\tfrac35\big)$ turns to $\big(\tfrac35,\tfrac{11}5\big)$, half of $D-S=\big(\tfrac65,\tfrac{22}5\big)$. So the map about $S$ with scale $2$ and turn $90^\circ$ does the job.`
    },
    "c-reject": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`In the example of {{ref:fig:center}}, the crossing $X=(1,0)$ lies on both circles. Why is $X$ not the center?`,
      choices: [String.raw`The map sends $X$ to $(1,3)$, so $X$ is not fixed.`, String.raw`The center can never lie on line $AB$.`, String.raw`The center must lie inside triangle $ACD$.`, String.raw`$X$ is equally far from $A$ and $B$.`],
      solution: String.raw`Choice A. The map is $f(X)=C+M(X-A)$ with $M=\begin{pmatrix}0&-2\\ 2&0\end{pmatrix}$, and $f(1,0)=(1,1)+(0,2)=(1,3)$. A center is a fixed point, so $X$ fails. Choice B is false in general: the center lies on line $AB$ whenever $A$ is the center. Choices C and D are not conditions on a center at all.`
    },
    "e-parallel": {
      kind: "example",
      title: String.raw`Parallel supports`,
      problem: String.raw`Let $A=(0,0)$ and $B=(2,0)$. Find the center of the direct similarity taking $A,B$ to $C=(1,3)$, $D=(5,3)$, and then of the one taking $A,B$ to $C=(1,3)$, $E=(-3,3)$.`,
      solution: String.raw`In the first case $D-C=(4,0)=2(B-A)$, so the turn is $0^\circ$ and the map is a homothety with ratio $2$. Its center is on line $AC$, the multiples $t(1,3)$, and on line $BD$, the points $(2+s,s)$. These meet when $t=s$ and $t=2+3t$, so $t=-1$ and the center is $H=(-1,-3)$. Check: $C-H=(2,6)=2(A-H)$ ({{ref:fig:parallel}}).

{{fig:parallel}}

In the second case $E-C=(-4,0)=-2(B-A)$, a homothety with ratio $-2$. The center $K$ satisfies $C-K=-2(A-K)$, so $K=\tfrac{C+2A}3=\big(\tfrac13,1\big)$. It lies between $A$ and $C$, as a negative ratio requires, and also between $B$ and $E$ ({{ref:fig:opposite}}).

{{fig:opposite}}`
    },
    "p-locate": {
      kind: "practice",
      answer: "29/2",
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $C=(5,2)$ and $D=(5,6)$. The direct similarity taking $A$ to $C$ and $B$ to $D$ has center $S$. Find $SA^2$.`,
      solution: String.raw`Lines $AB$ and $CD$ cross at $X=(5,0)$ ({{ref:fig:p-locate}}). The circles through $A,C,X$ and through $B,D,X$ are
$$\begin{aligned}x^2+y^2-5x-2y&=0,\\ x^2+y^2-9x-6y+20&=0.\end{aligned}$$
Subtracting gives $4x+4y=20$, so $y=5-x$. Substituting in the first equation gives $2x^2-13x+15=0$, with roots $x=5$ (the point $X$) and $x=\tfrac32$. So $S=\big(\tfrac32,\tfrac72\big)$.

Check: $A-S=\big(-\tfrac32,-\tfrac72\big)$ turned by $90^\circ$ is $\big(\tfrac72,-\tfrac32\big)$, and $C-S=\big(\tfrac72,-\tfrac32\big)$, so the scale is $1$ and the turn $90^\circ$, matching $CD=AB=4$ and $D-C=(0,4)$. Then $SA^2=\tfrac94+\tfrac{49}4=\tfrac{29}2$.

{{fig:p-locate}}`
    },
    "p-ratio": {
      kind: "practice",
      answer: "7sqrt(3)",
      problem: String.raw`A spiral similarity about $S$ with scale $2$ and turn $60^\circ$ takes $A$ to $C$ and $B$ to $D$. If $SA=3$ and $SB=4$, find $AC+BD$.`,
      solution: String.raw`In triangle $SAC$, $SC=6$ and the angle at $S$ is $60^\circ$, so $AC^2=9+36-2\cdot3\cdot6\cdot\tfrac12=27$ and $AC=3\sqrt3$ ({{ref:fig:p-ratio}}). In the same way $BD^2=16+64-32=48$ and $BD=4\sqrt3$. The sum is $7\sqrt3$. Both triangles are right-angled at the original point, since $SC=2\,SA$ with a $60^\circ$ angle between them.

{{fig:p-ratio}}`
    },
    "p-parallel": {
      kind: "practice",
      answer: "2sqrt(5)/3",
      problem: String.raw`Let $A=(0,0)$, $B=(3,0)$, $C=(2,4)$ and $D=(-4,4)$. The direct similarity taking $A$ to $C$ and $B$ to $D$ has center $H$. Find $HA$.`,
      solution: String.raw`Here $D-C=(-6,0)=-2(B-A)$, so the map is a homothety with ratio $-2$ ({{ref:fig:p-parallel}}). Its center satisfies $C-H=-2(A-H)$, so $H=\tfrac{C+2A}3=\big(\tfrac23,\tfrac43\big)$. Then $HA=\sqrt{\tfrac49+\tfrac{16}9}=\tfrac{2\sqrt5}3$. Check: $D-H=\big(-\tfrac{14}3,\tfrac83\big)=-2\big(B-H\big)$, since $B-H=\big(\tfrac73,-\tfrac43\big)$.

{{fig:p-parallel}}`
    },
    "c-det": {
      kind: "checkpoint",
      answer: "5/4",
      q: String.raw`What is $\det(I-M)$ for the map of the opening, with scale $\tfrac12$ and turn $90^\circ$?`,
      solution: String.raw`$1-2\cdot\tfrac12\cos90^\circ+\tfrac14=\tfrac54$. It is not zero, so the map has exactly one fixed point.`
    },
    "e-aime08": {
      kind: "example",
      slug: "2008-aime-ii-9",
      title: String.raw`Many moves, one center`,
      solution: String.raw`One move is $X\mapsto R_{45^\circ}X+(10,0)$, a direct similarity with scale $1$ and turn $45^\circ$. By {{ref:fixed}} it is a rotation about a center $c$ with $c=R_{45^\circ}c+(10,0)$. Writing $c=(a,b)$,
$$a=\tfrac{\sqrt2}2(a-b)+10,\qquad b=\tfrac{\sqrt2}2(a+b).$$
The second gives $a=(\sqrt2-1)b$, and then the first gives $b=5+5\sqrt2$ and $a=5$. So $c=(5,5+5\sqrt2)$.

After $150$ moves the particle has turned $150\cdot45^\circ=6{,}750^\circ$ about $c$, which is $270^\circ$ after removing whole turns. Turning $P-c=(0,-5-5\sqrt2)$ by $270^\circ$ gives $(-5-5\sqrt2,0)$, so the particle is at $(-5\sqrt2,\,5+5\sqrt2)$ ({{ref:fig:aime08}}).

{{fig:aime08}}

Then $|p|+|q|=5+10\sqrt2\approx19.14$, and the answer is $19$.`
    },
    "e-check": {
      kind: "example",
      title: String.raw`Two candidates, one correct`,
      problem: String.raw`For $A=(0,0)$, $B=(2,0)$, $C=(1,1)$, $D=(1,5)$, a classmate finds two candidate centers, $S=\big(-\tfrac15,\tfrac35\big)$ and $T=\big(\tfrac{11}5,\tfrac35\big)$. Which one is the center of the direct similarity taking $A$ to $C$ and $B$ to $D$, and what does the other one belong to?`,
      solution: String.raw`Test each candidate against the map, which has scale $2$ and turn $90^\circ$. For $S$, we found that $C-S$ is $A-S$ turned by $90^\circ$ and doubled, so $S$ passes. For $T$, $A-T=\big(-\tfrac{11}5,-\tfrac35\big)$ and $C-T=\big(-\tfrac65,\tfrac25\big)$. Their squared lengths are $\tfrac{130}{25}$ and $\tfrac{40}{25}$, not in the ratio $4$, so $T$ fails.

The point $T$ is the center of the other pairing. The direct map $g$ with $A\to D$ and $B\to C$ is $g(x,y)=(1+2y,\ 5-2x)$, and its fixed point solves $x=1+2y$, $y=5-2x$, giving $T$. Both points appear in {{ref:fig:two}}.

The second correspondence at $S$ is the map taking $A$ to $B$ and $C$ to $D$. Its scale is $SB/SA=\sqrt{130}/\sqrt{10}=\sqrt{13}$, and indeed $SD/SC=\sqrt{520}/\sqrt{40}=\sqrt{13}$.`
    },
    "p-fix": {
      kind: "practice",
      answer: "26/5",
      problem: String.raw`The map $f(x,y)=\big(\tfrac x2-y+4,\ x+\tfrac y2-1\big)$ has exactly one fixed point $(a,b)$. Find $a+b$.`,
      solution: String.raw`The fixed point solves $\tfrac a2+b=4$ and $-a+\tfrac b2=-1$. From the second, $b=2a-2$, and then $\tfrac a2+2a-2=4$ gives $a=\tfrac{12}5$ and $b=\tfrac{14}5$. Check: $f\big(\tfrac{12}5,\tfrac{14}5\big)=\big(\tfrac65-\tfrac{14}5+4,\ \tfrac{12}5+\tfrac75-1\big)=\big(\tfrac{12}5,\tfrac{14}5\big)$. The sum is $\tfrac{26}5$.`
    },
    "p-twocenters": {
      kind: "practice",
      answer: "5",
      problem: String.raw`Let $A=(0,0)$, $B=(2,0)$, $C=(3,1)$ and $D=(3,3)$. Two candidate centers are $(1,2)$ and $(3,0)$. One is the center $S$ of the direct similarity taking $A$ to $C$ and $B$ to $D$. Find $SA^2$.`,
      solution: String.raw`The map takes $(2,0)$ to $D-C=(0,2)$: scale $1$, turn $90^\circ$ ({{ref:fig:p-twocenters}}). For $(1,2)$, $A-S=(-1,-2)$ turns to $(2,-1)=C-S$, so it passes, and $B-S=(1,-2)$ turns to $(2,1)=D-S$. For $(3,0)$, $A-S=(-3,0)$ turns to $(0,-3)$, but $C-S=(0,1)$, so it fails. (It is the center for $A\to D$, $B\to C$.) So $SA^2=1+4=5$.

{{fig:p-twocenters}}`
    },
    "p-homcenter": {
      kind: "practice",
      answer: "2sqrt(2)",
      problem: String.raw`A direct similarity takes $A=(0,0)$ to $C=(3,3)$ and $B=(2,0)$ to $D=(-1,3)$. Its center is $H$. Find $HD$.`,
      solution: String.raw`$D-C=(-4,0)=-2(B-A)$, so this is the homothety with ratio $-2$ ({{ref:fig:p-homcenter}}). Its center satisfies $C-H=-2(A-H)$, so $H=\tfrac{C+2A}3=(1,1)$. Then $HD=\sqrt{4+4}=2\sqrt2$, and $D-H=(-2,2)=-2(B-H)$ checks.

{{fig:p-homcenter}}`
    },
    "e-chain": {
      kind: "example",
      title: String.raw`A quarter-turn and a quarter-turn back`,
      problem: String.raw`Turn the plane $90^\circ$ counterclockwise about $O=(0,0)$, then $90^\circ$ clockwise about $Q=(2,0)$. What is the composition, and what is it in the other order?`,
      solution: String.raw`The scale is $1$ and the turns cancel, so by {{ref:compose}} the composition is a translation. Follow one point: $O$ stays at $O$, then turning $O-Q=(-2,0)$ clockwise by $90^\circ$ gives $(0,2)$, so $O$ ends at $(2,2)$. The composition is the translation by $(2,2)$. In {{ref:fig:chain}}, $X=(1,1)$ goes to $Y=(-1,1)$ and then to $Z=(3,3)$.

{{fig:chain}}

In the other order, $O$ first goes to $Q+(0,2)=(2,2)$ under the clockwise turn about $Q$. Then the counterclockwise turn about $O$ takes $(2,2)$ to $(-2,2)$. The composition is the translation by $(-2,2)$.`
    },
    "c-close": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A chain of spiral similarities about different centers has scales whose product is $1$ and turns whose sum is $0^\circ$. What is the composition?`,
      choices: [String.raw`Always the identity, so every point returns.`, String.raw`A translation, which may or may not be the identity.`, String.raw`A rotation about some point.`, String.raw`A reflection.`],
      solution: String.raw`Choice B. By {{ref:compose}} the composition is a translation, but the centers decide its vector. The two quarter-turns of {{ref:fig:chain}} close up to the translation by $(2,2)$, not the identity. To show a chain closes, follow one point all the way round.`
    },
    "e-amc26": {
      kind: "example",
      slug: "2026-amc-12b-12",
      title: String.raw`A dance of rotations`,
      solution: String.raw`Let $v=Q-P$. Polly's move is $P\mapsto Q+R_{-120^\circ}(P-Q)$, so afterwards $Q-P$ is $R_{-120^\circ}v$. Quentin's move does the same to $Q-P$. So each move, by either dancer, turns $v$ by $-120^\circ$.

Polly moves at moves $1,3,\ldots,19$, and before move $2j+1$ the vector is $R^{2j}v_0$ with $R=R_{-120^\circ}$. Her displacement in that move is $(I-R)R^{2j}v_0$. Adding these up,
$$\sum_{j=0}^{9}(I-R)R^{2j}v_0=(I-R)\Big(\sum_{j=0}^{9}R^{2j}\Big)v_0.$$
The powers $R^{2j}$ cycle through three rotations by $0^\circ$, $-240^\circ$ and $-480^\circ\equiv-120^\circ$, and those three sum to zero. Nine of the ten terms cancel, leaving $R^{18}=I$, so the total is $(I-R)v_0$: Polly ends where her first move put her ({{ref:fig:amc26}}).

{{fig:amc26}}

The map $I-R_{-120^\circ}$ multiplies lengths by $2\sin60^\circ=\sqrt3$, since it takes a unit vector to the third side of an isosceles triangle with legs $1$ and apex $120^\circ$. So she is $\sqrt3$ from her start, choice (D).`
    },
    "p-compose1": {
      kind: "practice",
      answer: "2sqrt(3)/3",
      problem: String.raw`Turn the plane $60^\circ$ counterclockwise about $(0,0)$, then $60^\circ$ counterclockwise about $(2,0)$. The composition is a rotation about a point $Z$. Find the distance from $Z$ to the origin.`,
      solution: String.raw`By {{ref:compose}} the composition is a rotation by $120^\circ$ ({{ref:fig:p-compose1}}). The origin goes first to itself and then to $(2,0)+R_{60^\circ}(-2,0)=(1,-\sqrt3)$. The center $Z$ solves $Z=R_{120^\circ}Z+(1,-\sqrt3)$. Write $Z=(a,b)$:
$$\tfrac32a+\tfrac{\sqrt3}2b=1,\qquad -\tfrac{\sqrt3}2a+\tfrac32b=-\sqrt3.$$
These give $a=1$ and $b=-\tfrac{\sqrt3}3$. So $|Z|=\sqrt{1+\tfrac13}=\tfrac{2\sqrt3}3$. The three points $(0,0)$, $(2,0)$, $Z$ form a triangle with base angles $30^\circ$, which is what the half-angles of the two turns predict.

{{fig:p-compose1}}`
    },
    "p-halfturns": {
      kind: "practice",
      answer: "12sqrt(2)",
      problem: String.raw`Take the half-turn about $(1,2)$ and then the half-turn about $(4,-1)$, and apply this pair twice to the point $(5,5)$. How far is the final point from $(5,5)$?`,
      solution: String.raw`One pair is the translation by $2\big((4,-1)-(1,2)\big)=(6,-6)$ ({{ref:fig:p-halfturns}}). Two pairs translate by $(12,-12)$, taking $(5,5)$ to $(17,-7)$. The distance is $12\sqrt2$.

{{fig:p-halfturns}}`
    },
    "p-order": {
      kind: "practice",
      answer: "2",
      problem: String.raw`Let $f$ be the $90^\circ$ counterclockwise rotation about $(0,0)$ and $g$ the $90^\circ$ counterclockwise rotation about $(2,0)$. Both $g\circ f$ and $f\circ g$ are half-turns. How far apart are their centers?`,
      solution: String.raw`$g(f(0,0))=g(0,0)=(2,0)+R_{90^\circ}(-2,0)=(2,-2)$, so $g\circ f$ is the half-turn about the midpoint of $(0,0)$ and $(2,-2)$, which is $(1,-1)$ ({{ref:fig:p-order}}). Similarly $f(g(2,0))=f(2,0)=(0,2)$, so $f\circ g$ is the half-turn about $(1,1)$. The centers are $2$ apart.

{{fig:p-order}}`
    },
    "e-amc22": {
      kind: "example",
      slug: "2022-amc-10a-18",
      title: String.raw`Alternating rotations and reflections`,
      solution: String.raw`Write $\sigma$ for the reflection in the $y$-axis and $R_k$ for the rotation by $k^\circ$, so $T_k=\sigma R_k$. A reflection reverses turns, so $\sigma R_k\sigma=R_{-k}$. Hence each consecutive pair gives
$$T_{2j}T_{2j-1}=\sigma R_{2j}\,\sigma R_{2j-1}=R_{-2j}R_{2j-1}=R_{-1}.$$

If $n=2m$ is even, the product of the first $n$ maps is $R_{-m}$, which fixes $(1,0)$ only when $m$ is a multiple of $360$. So $n\ge720$.

If $n=2m+1$ is odd, the product is $T_nR_{-m}=\sigma R_{n-m}=\sigma R_{m+1}$, an indirect map. It returns $(1,0)$ when $R_{m+1}(1,0)=\sigma(1,0)=(-1,0)$, so $m+1\equiv180\pmod{360}$. The least is $m=179$ and $n=359$, choice (A).`
    },
    "e-reflected": {
      kind: "example",
      title: String.raw`The reflected placement`,
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $E=(2,2)$, $C=(6,0)$ and $D=(6,4)$. Triangle $CDF$ is similar to triangle $ABE$, with $C,D,F$ matching $A,B,E$, and $F$ lies to the right of line $CD$. Find $F$.`,
      solution: String.raw`The direct map takes $(4,0)$ to $D-C=(0,4)$, so it is a quarter-turn with scale $1$, and it sends $E$ to $C+R_{90^\circ}(2,2)=(4,2)$. That point is on the left of $CD$, so the direct map is the wrong one.

By {{ref:indirect}} the only other similarity is $f\circ\sigma_{AB}$. Reflecting $E$ in $AB$ gives $(2,-2)$, and then $f$ sends it to $(6,0)+R_{90^\circ}(2,-2)=(8,2)$. So $F=(8,2)$, labeled $F$ in {{ref:fig:reflected}}, with $G=(4,2)$ the rejected point. Check: $CF=DF=2\sqrt2=AE=BE$ and $CD=4=AB$.

{{fig:reflected}}`
    },
    "e-glide": {
      kind: "example",
      title: String.raw`Squaring an indirect map`,
      problem: String.raw`Let $g(x,y)=(x+2,-y)$ and $h(x,y)=(2x+1,\ 3-2y)$. Describe $g\circ g$ and $h\circ h$, and find any fixed points of $g$ and $h$.`,
      solution: String.raw`The map $g$ reflects in the $x$-axis and moves $2$ along it, a glide reflection. Then $g(g(x,y))=(x+4,y)$, a translation by $4$, as in {{ref:fig:glide}}. A translation fixes nothing, and any fixed point of $g$ would be fixed by $g\circ g$, so $g$ has no fixed point.

{{fig:glide}}

The map $h$ scales by $2$ and reverses orientation. Its square is
$$\begin{aligned}h(h(x,y))&=\big(2(2x+1)+1,\ 3-2(3-2y)\big)\\&=(4x+3,\ 4y-3),\end{aligned}$$
a homothety with ratio $4$. Its center solves $x=4x+3$ and $y=4y-3$, so it is $(-1,1)$. The map $h$ itself fixes this point: $h(-1,1)=(-1,1)$. A scaled reflection, unlike a glide reflection, always has a fixed point.`
    },
    "c-scaled": {
      kind: "checkpoint",
      answer: "16",
      prompt: "Enter the distance.",
      q: String.raw`An indirect similarity $h$ has scale $3$ and fixed point $F$. If $XF=2$, how far is $h(h(X))$ from $X$?`,
      solution: String.raw`An indirect linear part is $3A$ with $A$ a reflection matrix, and $(3A)^2=9A^2=9I$ ({{ref:fig:c-scaled}}). So $h$ applied twice is the homothety about $F$ with ratio $9$, with no turn. It takes $X$ to the point at distance $18$ from $F$ on ray $FX$, which is $18-2=16$ from $X$.

{{fig:c-scaled}}`
    },
    "p-fall21": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      slug: "2021-fall-amc-10b-17",
      solution: String.raw`Two reflections in lines through the origin compose to the rotation about the origin by twice the angle from $\ell$ to $m$. Turning $P=(-1,4)$ clockwise by $90^\circ$ gives $(4,1)=P''$, so twice the angle is $-90^\circ$ and $m$ is $\ell$ turned by $-45^\circ$. Line $\ell$ has direction $(1,5)$, and turning it by $-45^\circ$ gives a multiple of $(1+5,\,5-1)=(6,4)$. So $m$ has direction $(3,2)$ and equation $2x-3y=0$, choice (D) ({{ref:fig:fall21}}).

{{fig:fall21}}`
    },
    "p-amc20": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      slug: "2020-amc-10b-23",
      solution: String.raw`The symmetries of the square split into two sets of four. Call $K$ the identity, the half-turn and the reflections in the two diagonals, and note that the given set is $S=\{L,R,H,V\}$. Composing two members of $S$ gives a member of $K$, and composing a member of $K$ with a member of $S$ gives a member of $S$. (Check one: $L$ then $H$ is a reflection in a diagonal.)

Choose the first $19$ transformations freely, in $4^{19}$ ways. The product of $19$ members of $S$ lies in $S$, and the twentieth must undo it. Every member of $S$ has its inverse in $S$ ($L$ and $R$ undo each other, $H$ and $V$ undo themselves), so exactly one choice works. The count is $4^{19}=2^{38}$, choice (C). {{ref:fig:amc20}} shows the square and the axes.

{{fig:amc20}}`
    },
    "p-chmmc26": {
      kind: "practice",
      answer: "18",
      slug: "2026-chmmc-individual-8",
      solution: String.raw`Write $a=BC$. Triangle $BDC$ matches $ABC$ with $B,D,C$ for $A,B,C$, and has twice the area, so $BC=\sqrt2\,AC$ and $AC=\tfrac a{\sqrt2}$. Triangle $CBE$ matches with $C,B,E$ for $A,B,C$ and has four times the area, so $BC=2AB$ and $AB=\tfrac a2$.

The matching also says $\angle DCB=\angle ACB$ and $\angle EBC=\angle ABC$, with $D$ and $E$ across $BC$ from $A$. So line $CD$ is the reflection of line $CA$ in $BC$, and line $BE$ is the reflection of line $BA$. The perpendicular from $B$ to $CD$ is then the reflection of the altitude from $B$, and likewise at $C$. Their meeting point $F$ is the reflection in $BC$ of the orthocenter $H$ ({{ref:fig:chmmc}}).

{{fig:chmmc}}

Put $B=(0,0)$, $C=(a,0)$ and $A=(x,h)$. Then $x=\tfrac{a^2+c^2-b^2}{2a}=\tfrac{3a}8$, and $h=\tfrac2a$ since the area is $1$. The altitude from $A$ is the line through $x$, and $H=\big(x,\tfrac{x(a-x)}h\big)$, because $BH\perp AC$. So $F=\big(x,-\tfrac{x(a-x)}h\big)$ and
$$AF=h+\frac{x(a-x)}h=\frac2a+\frac{15a^3}{128}.$$
From $\cos A=-\tfrac{\sqrt2}4$ we get $\sin A=\tfrac{\sqrt{14}}4$, and the area gives $1=\tfrac12\cdot\tfrac{a^2}{2\sqrt2}\cdot\tfrac{\sqrt{14}}4=\tfrac{\sqrt7}{16}a^2$, so $a=4\cdot7^{-1/4}$. Then $\tfrac2a=\tfrac72\cdot7^{-3/4}$ and $\tfrac{15a^3}{128}=\tfrac{15}2\cdot7^{-3/4}$, so $AF=\tfrac{11}{7^{3/4}}$ and the answer is $11+7=18$.`
    },
    "p-side": {
      kind: "practice",
      answer: "3",
      problem: String.raw`Let $A=(0,0)$, $B=(2,0)$, $E=(0,1)$, $C=(1,1)$ and $D=(1,5)$. Triangle $CDF$ is similar to triangle $ABE$ with $C,D,F$ matching $A,B,E$, and $F$ lies to the right of line $CD$. Find the $x$-coordinate of $F$.`,
      solution: String.raw`The direct map takes $(2,0)$ to $(0,4)$: scale $2$, turn $90^\circ$. It sends $E$ to $C+2R_{90^\circ}(0,1)=(1,1)+(-2,0)=(-1,1)$, which is on the left. The reflected placement sends $E'=(0,-1)$ to $(1,1)+2R_{90^\circ}(0,-1)=(3,1)$. So $F=(3,1)$ and the answer is $3$. Check: $CF=2=2\,AE$ and $DF=2\sqrt5=2\,BE$. {{ref:fig:side}} shows the two triangles.

{{fig:side}}`
    },
    "e-hmmt21": {
      kind: "example",
      slug: "2021-hmmt-february-geometry-5",
      title: String.raw`Rotating a cyclic quadrilateral into a triangle`,
      solution: String.raw`Since $BD\parallel EF$ and $AE=AF$, we have $AB=AD$. Turn the plane about $A$ by the angle that takes $B$ to $D$. It takes $C$ to a point $G$ with $AG=AC$ and $DG=BC=3$ ({{ref:fig:hmmt5}}).

{{fig:hmmt5}}

The quadrilateral is cyclic, so $\angle ADG=\angle ABC=180^\circ-\angle ADC$. Thus $G$ lies on line $CD$ beyond $D$, and $CG=4+3=7$. This is the third image that rules out a mirror placement: $G$ must land on the line, and it does. Triangle $ABC$ became triangle $ADG$, so
$$[ABCD]=[ACD]+[ADG]=[ACG].$$
Triangle $ACG$ is isosceles with apex angle $\angle CAG=\angle BAD=\angle EAF$. So it is similar to triangle $AEF$ with ratio $CG:EF=7:20$, and the ratio of areas is $\tfrac{49}{400}$. The answer is $4{,}900+400=5{,}300$.

Ptolemy's theorem gives part of this directly: with $AB=AD=s$, it reads $AC\cdot BD=s(3+4)$, so $AC=\tfrac{7s}{BD}=\tfrac{7\cdot21}{20}=\tfrac{147}{20}$, using $s/BD=21/20$ from the similar triangles $ABD$ and $AEF$. The rotation explains where the $7$ comes from, and gives the area as well.`
    },
    "e-hmmt18": {
      kind: "example",
      slug: "2018-hmmt-november-general-8",
      title: String.raw`Equal chords give a rotation`,
      solution: String.raw`Let $O$ be the center. Chords $BC$ and $DE$ are equal, so arc $DE$ is $120^\circ$, and the rotation about $O$ by $120^\circ$ that takes $A$ to $C$ and $C$ to $B$ takes arc $AB$ to arc $CA$ and $D$ to $E$ ({{ref:fig:hmmt18}}). It takes segment $DC$ to segment $EB$, so $DC=EB$.

{{fig:hmmt18}}

The angles $\angle ADC$ and $\angle AEB$ both stand on a $120^\circ$ arc, so both are $60^\circ$. Then
$$\frac{[ACD]}{[ABE]}=\frac{\tfrac12DA\cdot DC\sin60^\circ}{\tfrac12EA\cdot EB\sin60^\circ}=\frac{DA}{EA}=\frac43.$$
Let $DA=4t$ and $EA=3t$. The angle $\angle DAE$ stands on the $240^\circ$ arc $DE$ through $B$ and $C$, so it is $120^\circ$, and the side of the triangle is $s=DE$ with $s^2=16t^2+9t^2+12t^2=37t^2$.

In triangle $ADC$, the cosine law with $\angle ADC=60^\circ$ gives $37t^2=16t^2+DC^2-4t\cdot DC$, so $DC=7t$. Then $[ACD]=\tfrac12\cdot4t\cdot7t\cdot\tfrac{\sqrt3}2=7\sqrt3\,t^2=4$, and
$$[ABC]=\frac{\sqrt3}4\cdot37t^2=\frac{\sqrt3}4\cdot37\cdot\frac4{7\sqrt3}=\frac{37}7.$$`
    },
    "e-contact": {
      kind: "example",
      title: String.raw`Two centers, two correspondences`,
      problem: String.raw`Circles of radius $1$ and $3$ have centers $P=(0,0)$ and $Q=(8,0)$. Find both centers of similarity, and say which one carries a point where an external tangent touches the small circle to where it touches the large one.`,
      solution: String.raw`The external center $H$ satisfies $Q-H=3(P-H)$, so $H=\tfrac{3P-Q}2=(-4,0)$. The internal center $K$ satisfies $Q-K=-3(P-K)$, so $K=\tfrac{3P+Q}4=(2,0)$.

The homothety about $H$ with ratio $3$ takes the small circle to the large one and keeps every line through $H$ fixed. A common external tangent passes through $H$, so this map takes its contact point $T$ on the small circle to its contact point $U$ on the large one ({{ref:fig:contact}}). The homothety about $K$ with ratio $-3$ takes the small circle to the large one too, but it sends $T$ to the point of the large circle diametrically opposite $U$. So the contacts of an external tangent correspond under $H$, and those of an internal tangent under $K$.

{{fig:contact}}`
    },
    "c-contact": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Two circles with the same center $O$ have radii $1$ and $2$. Where are their centers of similarity?`,
      choices: [String.raw`Both are at $O$.`, String.raw`Only the internal one exists, at $O$.`, String.raw`Only the external one exists, at $O$.`, String.raw`Neither exists, since the circles have no common tangents.`],
      solution: String.raw`Both are at $O$ ({{ref:fig:c-contact}}). The homotheties about $O$ with ratios $2$ and $-2$ each take the smaller circle to the larger one, and a homothety that does so must take $O$ to $O$. Common tangents help us draw the centers of similarity of separate circles, but the centers are defined by the homotheties, which exist here without any tangent. An external center is missing only when the radii are equal.

{{fig:c-contact}}`
    },
    "p-amc17": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      slug: "2017-amc-12b-24",
      solution: String.raw`Let $x=AB/BC$ and put $B=(0,0)$, $C=(1,0)$, $A=(0,x)$. From $\triangle ABC\sim\triangle BCD$ we get $CD=\tfrac1x$, so $D=\big(1,\tfrac1x\big)$. Triangle $CEB$ matches $ABC$ with the right angle at $E$ and $CE:EB=x$. So $E$ lies on the circle with diameter $BC$, and
$$E=\Big(\frac1{1+x^2},\ \frac x{1+x^2}\Big).$$
Each of $[ABE]$, $[BEC]$ and $[CED]$ equals $\tfrac{x}{2(1+x^2)}$, as {{ref:fig:amc17}} shows: for instance $[ABE]=\tfrac12\cdot x\cdot\tfrac1{1+x^2}$ and $[CED]=\tfrac12\cdot\tfrac1x\cdot\tfrac{x^2}{1+x^2}$.

{{fig:amc17}}

The quadrilateral has area $\tfrac12\big(x+\tfrac1x\big)$, so $[AED]=\tfrac12\big(x+\tfrac1x\big)-\tfrac{3x}{2(1+x^2)}$. Setting this equal to $17$ times $\tfrac x{2(1+x^2)}$ gives $\tfrac{x^2+1}x=\tfrac{20x}{1+x^2}$, so $(x^2+1)^2=20x^2$ and $x^2-2\sqrt5\,x+1=0$. The root greater than $1$ is $x=\sqrt5+2$, choice (D).`
    },
    "p-squares": {
      kind: "practice",
      answer: "6sqrt(5)/5",
      problem: String.raw`Squares $ABCD$ and $AEFG$ have vertices in counterclockwise order, with $A=(0,0)$, $B=(2,0)$, $D=(0,2)$, $E=(1,3)$ and $G=(-3,1)$. Lines $BE$ and $DG$ meet at $X$. Find $AX$.`,
      solution: String.raw`The rotation by $90^\circ$ about $A$ takes $B$ to $D$ and $E$ to $G$. By {{ref:second}}, the spiral similarity about $A$ taking $B$ to $E$ also takes $D$ to $G$. So $A$ is the center for the map $B\to E$, $D\to G$, and by {{ref:center}} it lies on the circles through $B,D,X$ and through $E,G,X$, where $X=BE\cap DG$ ({{ref:fig:squares}}).

{{fig:squares}}

Line $BE$ is $y=-3(x-2)$, and line $DG$ is $y=2+\tfrac x3$. They meet where $6-3x=2+\tfrac x3$, so $x=\tfrac65$ and $X=\big(\tfrac65,\tfrac{12}5\big)$. Then $AX=\tfrac{\sqrt{36+144}}5=\tfrac{6\sqrt5}5$. Check: $X$ is $\sqrt2$ from $(1,1)$, the center of the first square's circumcircle, and $\sqrt5$ from $(-1,2)$, the center of the second.`
    },
    "p-contact": {
      kind: "practice",
      answer: "6sqrt(3)",
      problem: String.raw`Circles of radius $2$ and $6$ have centers $(0,0)$ and $(8,0)$, so they touch at $(2,0)$. Their external center of similarity is $H$. Find the length of a tangent from $H$ to the larger circle.`,
      solution: String.raw`The external center satisfies $(8,0)-H=3\big((0,0)-H\big)$, so $H=(-4,0)$. It is $12$ from the larger center, so the tangent has length $\sqrt{144-36}=6\sqrt3$. The internal center is the contact point $(2,0)$ itself, so here the choice of center is forced by the external tangents. {{ref:fig:touching}} shows the tangent.

{{fig:touching}}`
    },
    "r-amc24": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      slug: "2024-amc-12b-19",
      solution: String.raw`Let $O$ be the center and $R=\tfrac{14}{\sqrt3}$ the circumradius. The rotation by $\theta$ takes $A$ to $D$, so the hexagon splits into six triangles at $O$ with angles $\theta$ and $120^\circ-\theta$, each pair repeated three times:
$$\begin{aligned}&3\cdot\tfrac12R^2\big(\sin\theta+\sin(120^\circ-\theta)\big)\\&\quad=\tfrac32R^2\cdot2\sin60^\circ\cos(\theta-60^\circ)\\&\quad=98\sqrt3\cos(\theta-60^\circ).\end{aligned}$$
Setting this equal to $91\sqrt3$ gives $\cos(60^\circ-\theta)=\tfrac{13}{14}$, so $\sin(60^\circ-\theta)=\tfrac{3\sqrt3}{14}$ and $\tan(60^\circ-\theta)=\tfrac{3\sqrt3}{13}$. Then
$$\tan\theta=\frac{\sqrt3-\tfrac{3\sqrt3}{13}}{1+\sqrt3\cdot\tfrac{3\sqrt3}{13}}=\frac{10\sqrt3/13}{22/13}=\frac{5\sqrt3}{11},$$
choice (B).`
    },
    "r-amc20a": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      slug: "2020-amc-12a-24",
      solution: String.raw`Rotate about $A$ by $60^\circ$ so that $B$ goes to $C$, and let $P$ go to $Q$. Then $AQ=AP=1$, so triangle $APQ$ is equilateral and $PQ=1$, and $CQ=BP=\sqrt3$ ({{ref:fig:amc20a}}).

{{fig:amc20a}}

Triangle $PQC$ has sides $1$, $\sqrt3$, $2$, so it is right-angled at $Q$. Hence $\angle AQC=60^\circ+90^\circ=150^\circ$, and the cosine law in triangle $AQC$ gives
$$s^2=1+3-2\sqrt3\cos150^\circ=7.$$
So $s=\sqrt7$, choice (B).`
    },
    "r-amc06": {
      kind: "practice",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      slug: "2006-amc-12b-23",
      solution: String.raw`Rotate a quarter-turn about $C$ so that $A$ goes to $B$, and let $P$ go to $Q$. Then $CQ=6$, $PQ=6\sqrt2$ and $BQ=AP=11$ ({{ref:fig:amc06}}).

{{fig:amc06}}

Since $7^2+(6\sqrt2)^2=121=11^2$, triangle $BPQ$ is right-angled at $P$. With $\angle CPQ=45^\circ$, this gives $\angle CPB=135^\circ$. The cosine law in triangle $CPB$ gives
$$s^2=36+49-2\cdot6\cdot7\cos135^\circ=85+42\sqrt2,$$
so $a+b=127$, choice (E).`
    },
    "r-pumac22": {
      kind: "practice",
      answer: "17",
      slug: "2022-pumac-division-a-geometry-4",
      solution: String.raw`Let $\angle ADF=\alpha$, so $\angle AFD=120^\circ-\alpha$. The similarities match $A,D,F$ with $B,E,D$ and $C,F,E$, so $\angle BED=\angle CEF=\alpha$ and $\angle BDE=\angle CFE=120^\circ-\alpha$. The straight angles at $D$, $E$, $F$ then give
$$\begin{aligned}\angle FDE&=60^\circ,\\ \angle DEF&=180^\circ-2\alpha,\\ \angle DFE&=2\alpha-60^\circ.\end{aligned}$$
Similar triangles have areas in the ratio of the squares of matching sides, and the sides opposite $A$, $B$, $C$ are $DF$, $DE$, $EF$. So the area condition says $DF^2=DE^2+EF^2$, the angle at $E$ is $90^\circ$, and $\alpha=45^\circ$ ({{ref:fig:pumac}}).

{{fig:pumac}}

Take $DF=1$, so $DE=\tfrac12$, $EF=\tfrac{\sqrt3}2$ and $[DEF]=\tfrac{\sqrt3}8$. The law of sines in the corner triangles gives $AD=\tfrac{\sin75^\circ}{\sin60^\circ}$ and $DB=\tfrac12\cdot\tfrac{\sin45^\circ}{\sin60^\circ}$, so
$$AB=\frac{\sqrt6+2\sqrt2}{2\sqrt3},\qquad AB^2=\frac{14+8\sqrt3}{12}.$$
Then $\tfrac{[ABC]}{[DEF]}=\tfrac{\sqrt3}4AB^2\cdot\tfrac8{\sqrt3}=2AB^2=\tfrac{7+4\sqrt3}3$, and the answer is $7+4+3+3=17$.`
    },
    "r-bmt16": {
      kind: "practice",
      answer: "13",
      slug: "2016-bmt-geometry-9",
      solution: String.raw`Let $a=BC$, $b=AC$ and $c=AB$, with $c^2=a^2+b^2$. At $B$, the flank triangle $DBG$ has $BD=c$ and $BG=a$, and the angle between them is $360^\circ-90^\circ-90^\circ-\angle B=180^\circ-\angle B$. Since $\cos B=\tfrac ac$, the cosine law gives
$$\begin{aligned}DG^2&=a^2+c^2+2ac\cos B\\&=a^2+c^2+2a^2=4a^2+b^2.\end{aligned}$$
In the same way $EI^2=a^2+4b^2$. At $C$ the angle between the squares is $90^\circ$, so $FH^2=a^2+b^2=c^2$ ({{ref:fig:bmt}}).

{{fig:bmt}}

Adding, $5(a^2+b^2)=361+484=845$, so $c^2=169$ and $FH=13$.`
    },
    "r-image": {
      kind: "practice",
      answer: "4sqrt(2)",
      problem: String.raw`A direct similarity takes $A=(0,0)$ to $C=(1,0)$ and $B=(2,1)$ to $D=(1,4)$. Find the distance from $C$ to the image of $E=(1,3)$.`,
      solution: String.raw`The displacement $(2,1)$ goes to $(0,4)$, so $2p-q=0$ and $2q+p=4$, giving $p=\tfrac45$ and $q=\tfrac85$ ({{ref:fig:r-image}}). The image of $E$ is $C+\big(\tfrac45-\tfrac{24}5,\ \tfrac85+\tfrac{12}5\big)=(1,0)+(-4,4)=(-3,4)$. Its distance from $C$ is $4\sqrt2$, which is the scale $\tfrac{4}{\sqrt5}$ times $AE=\sqrt{10}$.

{{fig:r-image}}`
    },
    "r-center": {
      kind: "practice",
      answer: "17/2",
      problem: String.raw`A direct similarity takes $A=(0,0)$ to $C=(4,1)$ and $B=(3,0)$ to $D=(4,4)$. Its center is $S$. Find $SA^2$.`,
      solution: String.raw`The displacement $(3,0)$ goes to $(0,3)$, a quarter-turn with scale $1$ ({{ref:fig:r-center}}). So $f(x,y)=(4-y,\ 1+x)$, and the fixed point solves $x=4-y$, $y=1+x$, giving $S=\big(\tfrac32,\tfrac52\big)$. Then $SA^2=\tfrac94+\tfrac{25}4=\tfrac{17}2$.

{{fig:r-center}}`
    },
    "r-fix": {
      kind: "practice",
      answer: "sqrt(2)",
      problem: String.raw`Turn the plane $90^\circ$ counterclockwise about $(1,0)$ and then $90^\circ$ counterclockwise about $(0,1)$. The composition has exactly one fixed point. How far is it from the origin?`,
      solution: String.raw`The turns add to $180^\circ$, so the composition is a half-turn ({{ref:fig:r-fix}}). Follow the origin: the first turn takes it to $(1,0)+R_{90^\circ}(-1,0)=(1,-1)$, and the second takes that to $(0,1)+R_{90^\circ}(1,-2)=(2,2)$. A half-turn takes a point to its mirror image through the center, so the center is the midpoint $(1,1)$, at distance $\sqrt2$.

{{fig:r-fix}}`
    },
    "r-glide": {
      kind: "practice",
      answer: "sqrt(241)",
      problem: String.raw`Apply the map $(x,y)\mapsto(x+3,\ 4-y)$ five times, starting at the origin. How far is the final point from the origin?`,
      solution: String.raw`The map is a glide reflection in the line $y=2$ with a shift of $3$ along it ({{ref:fig:r-glide}}). Each step adds $3$ to $x$, and $y$ alternates between $0$ and $4$. After five steps the point is $(15,4)$, at distance $\sqrt{225+16}=\sqrt{241}$.

{{fig:r-glide}}`
    },
    "r-scaled": {
      kind: "practice",
      answer: "16",
      problem: String.raw`Apply $h(x,y)=(2x+1,\ 3-2y)$ three times, starting at $(0,0)$, to reach $(a,b)$. Find $a+b$.`,
      solution: String.raw`The points are $(0,0)\to(1,3)\to(3,-3)\to(7,9)$, so $a+b=16$ ({{ref:fig:r-scaled}}). As a check, $h$ fixes $(-1,1)$, and the third image of a point is $8$ times as far from $(-1,1)$ as the start: $(7,9)-(-1,1)=(8,8)$ and $(0,0)-(-1,1)=(1,-1)$, with lengths $8\sqrt2$ and $\sqrt2$.

{{fig:r-scaled}}`
    },
    "r-reverse": {
      kind: "practice",
      answer: "sqrt(3)",
      problem: String.raw`A direct similarity with scale $2$ and turn $120^\circ$ takes $A$ to $B$ and $B$ to $C$. If $AB=1$, find $AC$.`,
      solution: String.raw`The map takes $\overrightarrow{AB}$ to $\overrightarrow{BC}$, so $BC=2$ and the direction changes by $120^\circ$ at $B$. The turn is the exterior angle, so $\angle ABC=180^\circ-120^\circ=60^\circ$ ({{ref:fig:rturn}}), and
$$AC^2=1+4-2\cdot1\cdot2\cos60^\circ=3.$$
So $AC=\boxed{\sqrt3}$. Using $120^\circ$ as the angle of the triangle would give $\sqrt7$.

{{fig:rturn}}`
    },
    "r-homs": {
      kind: "practice",
      answer: "9/2",
      problem: String.raw`Circles of radius $1$ and $3$ have centers $(0,0)$ and $(6,0)$. How far apart are their two centers of similarity?`,
      solution: String.raw`The external center $H$ satisfies $(6,0)-H=3\big((0,0)-H\big)$, so $H=(-3,0)$ ({{ref:fig:r-homs}}). The internal center $K$ satisfies $(6,0)-K=-3\big((0,0)-K\big)$, so $K=\big(\tfrac32,0\big)$. They are $\tfrac92$ apart.

{{fig:r-homs}}`
    },
    "r-indirect": {
      kind: "practice",
      answer: "4",
      problem: String.raw`An indirect similarity takes $A=(0,0)$ to $C=(1,1)$ and $B=(2,0)$ to $D=(1,3)$. It takes $E=(1,1)$ to $(p,q)$. Find $p+q$.`,
      solution: String.raw`By {{ref:indirect}} the map is $f\circ\sigma_{AB}$, where $f$ is the direct map ({{ref:fig:r-indirect}}). Here $f$ takes $(2,0)$ to $(0,2)$, a quarter-turn with scale $1$. Reflecting $E$ in $AB$ gives $(1,-1)$, and $f$ takes it to $C+R_{90^\circ}(1,-1)=(1,1)+(1,1)=(2,2)$. So $p+q=4$.

{{fig:r-indirect}}`
    },
    "r-two": {
      kind: "practice",
      answer: "5/2",
      problem: String.raw`A spiral similarity about $S$ takes $A$ to $C$ and $B$ to $D$, with $SA=2$ and $SB=5$. Find the scale of the spiral similarity about $S$ taking $C$ to $D$.`,
      solution: String.raw`By {{ref:second}}, the map about $S$ taking $A$ to $B$ also takes $C$ to $D$, and its scale is $SB/SA=\tfrac52$ ({{ref:fig:r-two}}). Directly: $SD/SC=\tfrac{k\cdot SB}{k\cdot SA}$ for the scale $k$ of the first map, which is again $\tfrac52$.

{{fig:r-two}}`
    },
    "h-aime17": {
      kind: "practice",
      answer: "110",
      slug: "2017-aime-ii-12",
      hints: [String.raw`Is there one map that takes $C_0$ to $C_1$ and $A_0$ to $A_1$, and also $C_1$ to $C_2$?`],
      solution: String.raw`Put the center of $C_0$ at the origin $O_0$ and $A_0=(1,0)$. Then $C_1$ has center $O_1=(1-r,0)$, and $A_1=O_1+(0,r)$. Let
$$g(X)=O_1+rR_{90^\circ}X.$$
It takes $O_0$ to $O_1$ and $A_0$ to $O_1+(0,r)=A_1$, so it takes $C_0$ to $C_1$. It also takes $O_1$ to $O_1+(0,r(1-r))$, which is the center of $C_2$, since $C_2$ has radius $r^2$ and touches $C_1$ internally at $A_1$. The construction repeats itself, so $g$ takes each circle to the next and each $A_n$ to $A_{n+1}$.

The circles shrink toward the fixed point $B$ of $g$. It solves $(I-rR_{90^\circ})B=O_1$, and $I-rR_{90^\circ}$ multiplies lengths by $\sqrt{1+r^2}$ (its determinant is $1+r^2$ by {{ref:fixed}}). So
$$|B|=\frac{1-r}{\sqrt{1+r^2}}=\frac{49/60}{61/60}=\frac{49}{61},$$
and the answer is $49+61=110$.`
    },
    "h-cmimc19": {
      kind: "practice",
      answer: "24sqrt(10)-49",
      slug: "2019-cmimc-geometry-10",
      hints: [String.raw`A quarter turn about $B_1$ takes $C$ to $A$, and one about $C_1$ takes $A$ to $B$. What single map are the two together?`],
      solution: String.raw`The quarter-turn about $B_1$ takes $C$ to $A$, and the quarter-turn about $C_1$ in the same direction takes $A$ to $B$. By {{ref:compose}} their composition is a half-turn, and it takes $C$ to $B$, so it is the half-turn about the midpoint $N$ of $BC$.

Put $B_1=(-6,6)$ and $C_1=(6,6)$, so $M=(0,6)$. Follow $B_1$: the first quarter-turn fixes it, and the second takes it to $C_1+R_{90^\circ}(-12,0)=(6,-6)$. A half-turn moves a point to its reflection through the center, so $N$ is the midpoint of $(-6,6)$ and $(6,-6)$, which is the origin ({{ref:fig:cmimc}}).

{{fig:cmimc}}

So $B=(u,v)$ and $C=(-u,-v)$. The distances give $u^2+(v-6)^2=49$ and $u^2+(v+6)^2=121$. Subtracting, $24v=72$, so $v=3$ and $u^2=40$; take $u=2\sqrt{10}$, as the other sign is the mirror image. Turning $C$ about $B_1$ gives $A=(3,\ 12-2\sqrt{10})$, and turning $A$ about $C_1$ does give $B$, which checks the directions of both turns. The area is
$$\begin{aligned}&\tfrac12\Big|\det\big(B-C,\ A-C\big)\Big|\\&\;=\tfrac12\Big|\det\big((4\sqrt{10},6),(3+2\sqrt{10},15-2\sqrt{10})\big)\Big|\\&\quad=24\sqrt{10}-49.\end{aligned}$$`
    },
    "h-aime15": {
      kind: "practice",
      answer: "145",
      slug: "2017-aime-i-15",
      hints: [String.raw`Once the vertices on the two legs are chosen, where is the third vertex, and what condition puts it on the hypotenuse?`],
      solution: String.raw`Put the right angle at the origin, the leg of length $5$ along the positive $x$-axis and the leg of length $2\sqrt3$ along the positive $y$-axis. Let the vertices on the legs be $X=(x,0)$ and $Y=(0,y)$. The third vertex $Z$ is the image of $Y$ under the rotation about $X$ by $-60^\circ$:
$$\begin{aligned}Z&=X+R_{-60^\circ}(Y-X)\\&=\Big(\tfrac x2+\tfrac{\sqrt3}2y,\ \tfrac{\sqrt3}2x+\tfrac y2\Big).\end{aligned}$$
The hypotenuse is the set of points $(u,v)$ with $\tfrac u5+\tfrac v{2\sqrt3}=1$, and $Z$ lies on it exactly when $7\sqrt3\,x+11y=20\sqrt3$.

The side of the triangle is $XY=\sqrt{x^2+y^2}$, the distance from the origin to $(x,y)$, and $(x,y)$ ranges over that line. The least value of $x^2+y^2$ is the squared distance from the origin to the line:
$$\frac{(20\sqrt3)^2}{(7\sqrt3)^2+11^2}=\frac{1200}{268}=\frac{300}{67}.$$
The closest point is $x=\tfrac{105}{67}$, $y=\tfrac{55\sqrt3}{67}$, inside both legs, and $Z$ then lies on the hypotenuse segment. The area is $\tfrac{\sqrt3}4\cdot\tfrac{300}{67}=\tfrac{75\sqrt3}{67}$, so the answer is $75+67+3=145$.`
    },
    "h-aime13": {
      kind: "practice",
      answer: "961",
      slug: "2013-aime-i-13",
      hints: [String.raw`How is triangle $AB_1C_1$ related to triangle $AB_0C_0$? Then how is the second shaded triangle related to the first?`],
      solution: String.raw`Heron's formula gives $[AB_0C_0]=\sqrt{27\cdot15\cdot10\cdot2}=90$. The similarity $B_0C_1C_0\sim AB_0C_0$ matches $C_0$ with $C_0$, so $C_0C_1:C_0B_0=C_0B_0:C_0A$ and $C_0C_1=\tfrac{289}{25}$. Then $AC_1=\tfrac{336}{25}$, and triangle $AB_1C_1$ is the image of $AB_0C_0$ under the homothety about $A$ with ratio $k=\tfrac{336}{625}$ ({{ref:fig:aime13}}).

{{fig:aime13}}

The first shaded triangle is $B_0C_1B_1$, with area $[AB_0C_1]-[AB_1C_1]=90k-90k^2$. The same homothety takes each shaded triangle to the next, multiplying areas by $k^2$, and the triangles do not overlap. So the union has area
$$\frac{90k(1-k)}{1-k^2}=\frac{90k}{1+k}=\frac{90\cdot336}{961}=\frac{30240}{961}.$$
Since $961=31^2$ and $31\nmid30240$, the fraction is in lowest terms and $q=961$.`
    },
    "h-kite": {
      kind: "practice",
      answer: "(1+sqrt(5))/2",
      slug: "2009-hmmt-february-geometry-4",
      hints: [String.raw`Which homothety takes the incircle of $ABCD$ to $\omega$? How do the heights of $M$ and $N'$ above line $AC$ compare?`],
      solution: String.raw`Let $AB=t$ and $BC=1$. The kite has area $t$ and semiperimeter $t+1$, so its inradius is $\rho=\tfrac t{1+t}$. The circle $\omega$ has radius $1$, the distance from $C$ to $AB$. Both kites are symmetric about $AC$, so the homothety about $A$ with ratio $\tfrac1\rho$ takes $ABCD$ to $AB'C'D'$, its incircle to $\omega$, and $N$ to $N'$. In {{ref:fig:kite}}, $N'$ is labeled $K$.

{{fig:kite}}

Write $\varphi=\angle BAC$ and measure heights above line $AC$. The point $M$ is $t-\rho$ from $A$ along $AB$, so its height is $(t-\rho)\sin\varphi$. The point $N$ is $\rho$ from $B$ along $BC$, so its height is $(1-\rho)$ times that of $B$, which is $t\sin\varphi$. The homothety multiplies heights by $\tfrac1\rho$. So $MN'\parallel AC$ means
$$\begin{gathered}t-\rho=\frac{(1-\rho)t}{\rho},\\\text{that is,}\quad \frac{t^2}{1+t}\cdot\frac t{1+t}=\frac t{1+t}.\end{gathered}$$
This gives $t^2=t+1$, so $AB:BC=\tfrac{1+\sqrt5}2$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc24", "r-amc20a", "r-amc06", "r-pumac22", "r-bmt16", "r-image", "r-center", "r-fix", "r-glide", "r-scaled", "r-reverse", "r-homs", "r-indirect", "r-two"] },
  challenge: { title: "Challenge Problems", items: ["h-kite", "h-aime17", "h-aime13", "h-cmimc19", "h-aime15"] },
  marks: { hard: ["h-aime13", "h-cmimc19"], veryHard: ["h-aime15"] }
};
