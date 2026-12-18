// Geometry III · curriculum/packets/G3.7.md and tools/curriculum/verify/g3_07.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.7"] = {
  title: "Affine, Vector and Barycentric Geometry",
  opening: {
    body: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$. Its medians $AD$ and $BE$ meet at $G$. What fraction of the triangle is $ABG$, and how long is $AG$?

{{fig:open}}

The right half of {{ref:fig:open}} shows the same construction after a map that slants and squashes the plane. Midpoints go to midpoints and lines go to lines, so the medians of the new triangle still meet at the image of $G$. Before reading on, decide which of the two questions survives the map.

{{item:c-open}}

The first question is about incidence and area. Its answer, $\tfrac13$, is the same for every triangle, so we may compute it in whichever triangle is easiest. The second question is metric. Its answer depends on the three side lengths, and a slanted copy gives a different number. Both answers come from writing $G=\tfrac13(A+B+C)$. For the area we will read the weights directly. For the length we will need one identity that turns weights and side lengths into a distance, and it gives $AG^2=\tfrac{592}9$ without placing the triangle on axes.

This chapter separates those two kinds of information. Sections 1 to 3 build the tools: combinations of points, area and line equations in weights, and the circle and perpendicularity in weights. Sections 4 and 5 use them for two conjugations of the triangle and for changes of coordinates that keep some answers and lose others. Section 6 asks the question every problem starts with: what do I need to keep?

### From Geometry II to Geometry III

Geometry II used vectors to describe lines and ratios (G2.13), took the determinant as a signed area (G2.13.4), and met mass points and Routh's theorem through ratios on cevians (G2.14). Chapter G3.2 gave each point a triple of signed area coordinates and found the distance from the circumcenter in those coordinates. Chapter G3.6 chose axes to remove a constraint. Here the reference triangle supplies the coordinates, and we decide which questions may be moved to a simpler triangle and which must keep the original lengths.

### What you need

- Vectors, dot products and the determinant as signed area (G2.13.1–5).
- Area coordinates, their reconstruction formula, and the circumcenter distance formula (G3.2.1–2).
- Products of ratios on cevians, and isogonal cevians with the symmedian (G3.2.7, G2.8.3, G2.8.8).
- Closed polygons with prescribed edge directions (G3.5.6).
- Mass points and Routh's theorem (G2.14.2), and determinants of three by three matrices (A2.21.2–3).
- Stretching one axis (G3.6.1).`
  },
  sections: {
    "G3.7.1": {
      body: String.raw`An expression such as $\tfrac12A+\tfrac13B+\tfrac16C$ looks like arithmetic with points, but points are not numbers. It means: choose an origin, treat $A$, $B$, $C$ as vectors from it, and add. The question is whether the answer depends on the origin.

### Points and displacements

Move the origin by a vector $\mathbf t$. Each $P_i$ becomes $P_i-\mathbf t$, and the combination $\sum\lambda_iP_i$ becomes
$$\sum\lambda_iP_i-\Bigl(\sum\lambda_i\Bigr)\mathbf t.$$
If $\sum\lambda_i=1$ this is the same point seen from the new origin. If $\sum\lambda_i=0$ it is the same arrow. For any other total the answer changes with the origin.

:::definition affine | Affine combinations | affine combination
A combination $\sum\lambda_iP_i$ of points is an __affine combination__ if $\sum\lambda_i=1$; it names a point. It is a __displacement__ if $\sum\lambda_i=0$; it names a vector. Either kind is independent of the origin.
:::

{{fig:combo}}

In {{ref:fig:combo}} the point $P=\tfrac12A+\tfrac13B+\tfrac16C$ has weights adding to $1$, and the arrow $M-A=-\tfrac12A+\tfrac12B$ has weights adding to $0$. The weights of $P$ are its area coordinates from G3.2.1.

{{item:c-sum}}

### Lengths from weights

A displacement has a length. The useful fact is that this length can be computed from the distances between the points, with no origin and no coordinates.

:::theorem zero-sum | Length of a zero-sum combination | zero-sum identity
If $\lambda_1+\dots+\lambda_n=0$, then
$$\Bigl|\sum_i\lambda_iP_i\Bigr|^2=-\sum_{i<j}\lambda_i\lambda_j\,P_iP_j^2.$$
In particular, if $P=\sum\alpha_iA_i$ with $\sum\alpha_i=1$, then for every point $Q$
$$QP^2=\sum_i\alpha_i\,QA_i^2-\sum_{i<j}\alpha_i\alpha_j\,A_iA_j^2.$$
:::

Expand $P_iP_j^2=|P_i|^2+|P_j|^2-2P_i\cdot P_j$ with any origin. In $\sum_{i<j}\lambda_i\lambda_j(|P_i|^2+|P_j|^2)$ the term $|P_i|^2$ appears with coefficient $\lambda_i\sum_{j\ne i}\lambda_j=-\lambda_i^2$. So
$$-\sum_{i<j}\lambda_i\lambda_jP_iP_j^2=\sum_i\lambda_i^2|P_i|^2+2\sum_{i<j}\lambda_i\lambda_jP_i\cdot P_j,$$
which is $|\sum\lambda_iP_i|^2$. For the second form apply the first to $P-Q=\sum\alpha_iA_i-Q$, whose coefficients $\alpha_1,\dots,\alpha_n,-1$ add to $0$.

With three points the second form reads
$$\begin{aligned}QP^2&=\alpha QA^2+\beta QB^2+\gamma QC^2\\&\quad-(\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2).\end{aligned}$$
Taking $Q=O$, the circumcenter, gives the circumcenter distance formula $R^2-OP^2=\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2$ of G3.2.2. Taking $Q=A$ gives the length of a cevian, and with two points instead of three it is Stewart's theorem.

For the opening, $G=\tfrac13(A+B+C)$ and $Q=A$:
$$\begin{aligned}AG^2&=\tfrac13(c^2+b^2)-\tfrac19(a^2+b^2+c^2)\\&=\tfrac13(169+225)-\tfrac19\cdot590=\tfrac{592}9.\end{aligned}$$

{{item:e-stewart}}

{{item:e-lehigh16}}

### When the weights do not form a triangle

The identity also applies to several points at once. A combination with zero total that is itself the zero vector, such as $A-B+C-D$ for a parallelogram $ABCD$, makes $\sum\lambda_iQP_i^2$ the same number for every point $Q$: the difference of two values is $-2(Q-Q')\cdot\sum\lambda_iP_i=0$.

For a closed polygon the edge vectors add to zero (G3.5.6). A diagonal is then a sum of consecutive edges, and its squared length is a combination of the edge lengths and the angles between edges. No vertex needs a coordinate.

{{item:e-hex}}

### Practice

{{item:p-ahsme97}}

{{item:p-flag}}

{{item:p-cevlen}}

{{item:p-hex}}`
    },
    "G3.7.2": {
      body: String.raw`Area coordinates add to one, and that makes them awkward to write: the point dividing $BC$ in the ratio $2:1$ is $(0,\tfrac13,\tfrac23)$. Only the ratios of the three numbers matter, so we drop the condition.

### Homogeneous triples

:::definition bary | Barycentric coordinates | barycentric coordinates
A __barycentric triple__ $(x:y:z)$ is a triple of real numbers, not all zero, up to a common nonzero factor. If $x+y+z\ne0$ it names the point with area coordinates
$$\Bigl(\frac x{x+y+z},\frac y{x+y+z},\frac z{x+y+z}\Bigr).$$
If $x+y+z=0$ it names no point. It names the direction of the displacement $xA+yB+zC$.
:::

So $(0:1:2)$ is the point $\tfrac13B+\tfrac23C$, and $(1:1:1)$ is the centroid. Dividing by the sum is called __normalizing__. It is the one step to do before measuring anything, and the one step that fails when the sum is zero.

{{item:c-homog}}

{{item:c-zero}}

### Area as a determinant

:::theorem area-det | Area from three rows of weights | area determinant
If $P_i$ has area coordinates $(x_i,y_i,z_i)$ for $i=1,2,3$, then
$$\frac{[P_1P_2P_3]}{[ABC]}=\det\begin{pmatrix}x_1&y_1&z_1\\x_2&y_2&z_2\\x_3&y_3&z_3\end{pmatrix},$$
with signed areas. For unnormalized triples, divide the determinant by the product of the three row sums.
:::

Put the origin at $C$. Then $P_i=x_iA+y_iB$, and $\det(P_i,P_j)=(x_iy_j-x_jy_i)\det(A,B)$. The shoelace formula (G2.13.4) gives
$$2[P_1P_2P_3]=\det(P_1,P_2)+\det(P_2,P_3)+\det(P_3,P_1),$$
and $\det(A,B)=2[CAB]=2[ABC]$. So the ratio is $\sum(x_iy_j-x_jy_i)$ over the three cyclic pairs. That sum is the determinant with rows $(x_i,y_i,1)$, expanded along the last column. Each row sum is $1$, so adding the first two columns to the third turns the last column of the displayed matrix into ones. Scaling a row by $k$ scales the determinant by $k$, which gives the unnormalized form.

The same computation can be done by subtracting the first row from the other two. The new rows have sum $0$, and their first two entries give a two by two determinant. Either way, the determinant measures area in units of $[ABC]$. Three points with rows giving $\tfrac19$ are drawn in {{ref:fig:area}}.

{{fig:area}}

{{item:e-aime01}}

### Lines

Three points are collinear exactly when the area they span is zero. A common factor in a row does not change whether the determinant vanishes, so homogeneous triples may be used directly.

:::theorem line | The line through two points | line equation
The line through the points $P=(p_1:p_2:p_3)$ and $Q=(q_1:q_2:q_3)$ consists of the points $(x:y:z)$ with
$$\det\begin{pmatrix}x&y&z\\p_1&p_2&p_3\\q_1&q_2&q_3\end{pmatrix}=0,$$
a linear equation $ux+vy+wz=0$. Every line has such an equation, and two lines meet at the triple solving both equations.
:::

Some lines are worth knowing at sight. Side $BC$ is $x=0$. The cevian through $A$ and $(0:m:n)$ is $ny=mz$. A line parallel to $BC$ keeps the same distance from $BC$, so it is $x=k$ in normalized coordinates, or $x=k(x+y+z)$ homogeneously ({{ref:fig:lines}}).

{{fig:lines}}

{{item:e-aime19}}

{{item:e-smt11}}

### Directions and parallel lines

The displacement between two points with area coordinates is a triple with sum zero. So a line through $P$ in the direction of $Q-R$ is $P+t(Q-R)$, still written in weights. Two lines are parallel exactly when they meet at a triple of sum zero. The equations do not fail. They return a direction, and the zero sum says so.

{{item:e-parallel}}

### Four points

Three points in general position form a frame. A fourth point is an affine combination of them, and that is a relation among four points.

:::theorem four | Four points in a plane | four-point relation
Any four points $P_1,\dots,P_4$ of the plane satisfy a relation
$$\lambda_1P_1+\lambda_2P_2+\lambda_3P_3+\lambda_4P_4=0,\qquad\sum\lambda_i=0,$$
with the $\lambda_i$ not all zero. If $\lambda_1+\lambda_2\ne0$, the lines $P_1P_2$ and $P_3P_4$ meet at $\dfrac{\lambda_1P_1+\lambda_2P_2}{\lambda_1+\lambda_2}$. If $\lambda_1+\lambda_2=0$, they are parallel.
:::

If $P_1,P_2,P_3$ are not collinear, write $P_4=\alpha P_1+\beta P_2+\gamma P_3$ with $\alpha+\beta+\gamma=1$, and take $(\lambda_i)=(\alpha,\beta,\gamma,-1)$. If they are collinear, a relation among those three alone already exists, and $\lambda_4=0$. For the meeting point, the relation says $\lambda_1P_1+\lambda_2P_2=-(\lambda_3P_3+\lambda_4P_4)$. Dividing by $\lambda_1+\lambda_2=-(\lambda_3+\lambda_4)$ gives one point that is on both lines. If $\lambda_1+\lambda_2=0$, the same equation says $\lambda_1(P_1-P_2)$ is a multiple of $P_3-P_4$.

The four weights can be read off as areas: up to a common factor and alternating signs, $\lambda_i$ is the area of the triangle formed by the other three points. That is {{ref:area-det}} applied to each triple.

### What a change of coordinates keeps

An __affine map__ is a map $\mathbf x\mapsto M\mathbf x+\mathbf t$ with $\det M\ne0$. It sends $\sum\lambda_iP_i$ to $\sum\lambda_iT(P_i)$ whenever $\sum\lambda_i=1$, so it keeps barycentric coordinates relative to the image triangle. Collinearity, ratios along a line, parallel lines, midpoints, centroids and ratios of areas all survive. Lengths, angles, perpendicularity and circles generally do not.

{{fig:shear}}

The shear in {{ref:fig:shear}} has determinant $1$ and keeps every area. It sends $\mathbf e_1=(1,0)$ to itself and $\mathbf e_2=(0,1)$ to $(1,1)$, so a dot product of $0$ becomes $1$.

{{item:c-shear}}

### Practice

{{item:p-ahsme67}}

{{item:p-mmaths19}}

{{item:p-lehigh14}}

{{item:p-umd10}}

{{item:p-lehigh09}}

{{item:p-four}}`
    },
    "G3.7.3": {
      body: String.raw`Section 2 used only incidence and area, which an affine map keeps. A circle or a right angle is not kept, so its equation in weights has to bring in the side lengths $a=BC$, $b=CA$, $c=AB$. The zero-sum identity of {{ref:zero-sum}} brings them in.

### Perpendicular displacements

A displacement $\mathbf u=u_1A+u_2B+u_3C$ with $u_1+u_2+u_3=0$ has, by {{ref:zero-sum}},
$$|\mathbf u|^2=-(a^2u_2u_3+b^2u_3u_1+c^2u_1u_2).$$
The dot product of two vectors is recovered from lengths by $\mathbf u\cdot\mathbf v=\tfrac12\bigl(|\mathbf u+\mathbf v|^2-|\mathbf u|^2-|\mathbf v|^2\bigr)$. This is called __polarization__.

:::theorem dot | Dot product in weights | dot product in barycentrics
For displacements $\mathbf u=(u_1,u_2,u_3)$ and $\mathbf v=(v_1,v_2,v_3)$, each with sum zero,
$$\begin{aligned}-2\,\mathbf u\cdot\mathbf v={}&a^2(u_2v_3+u_3v_2)\\&+b^2(u_3v_1+u_1v_3)\\&+c^2(u_1v_2+u_2v_1).\end{aligned}$$
In particular $\mathbf u\perp\mathbf v$ exactly when the right side is $0$.
:::

Apply the length formula to $\mathbf u+\mathbf v$, $\mathbf u$ and $\mathbf v$. In $|\mathbf u+\mathbf v|^2$ the coefficient of $a^2$ is $-(u_2+v_2)(u_3+v_3)$. Subtracting the coefficients from $|\mathbf u|^2$ and $|\mathbf v|^2$ leaves $-(u_2v_3+u_3v_2)$. The other two sides work the same way, and halving gives the statement.

{{item:e-foot}}

### The circumcircle

By the circumcenter distance formula of G3.2.2, a point with area coordinates $(\alpha,\beta,\gamma)$ satisfies $R^2-OP^2=\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2$. With a homogeneous triple, replace $\alpha$ by $x/(x+y+z)$ and so on.

:::theorem circum | The circumcircle in weights | circumcircle equation
For a point $P=(x:y:z)$ with $x+y+z\ne0$,
$$R^2-OP^2=\frac{a^2yz+b^2zx+c^2xy}{(x+y+z)^2}.$$
So $P$ is on the circumcircle exactly when $a^2yz+b^2zx+c^2xy=0$, inside it when the expression is positive, and outside when it is negative.
:::

The point $P$ in {{ref:fig:circ}} is on arc $BC$, on the far side of $BC$ from $A$, where the first weight is negative.

{{fig:circ}}

The equation is homogeneous of degree two, so a common factor in $(x:y:z)$ does not affect it. That is why we may work with unnormalized triples. The sum still has to be nonzero. A zero-sum triple is a direction, and for it the expression $a^2u_2u_3+b^2u_3u_1+c^2u_1u_2$ equals $-|\mathbf u|^2<0$, so no direction satisfies the equation. The circle has no points at infinity, as it should.

### A line through a vertex

The most common use is to intersect a line through $A$ with the circle. The points of the line through $A$ and $D=(0:m:n)$, apart from $D$ itself, are $(1:sm:sn)$ for real $s$, and $s=0$ gives $A$. Substituting,
$$a^2mn\,s^2+(b^2n+c^2m)\,s=0.$$
The root $s=0$ is $A$, which we knew. Dividing it out leaves a linear equation for the second point. If $b^2n+c^2m=0$, the root at $A$ is double, and the line is tangent to the circle at $A$.

{{item:c-tangent}}

{{item:e-median}}

### Practice

{{item:p-lehigh12}}

{{item:p-power}}

{{item:p-second}}

{{item:p-tangent}}`
    },
    "G3.7.4": {
      body: String.raw`A point $P$ not on any side line has three cevians. There are two natural ways to move each cevian to a partner, and in both the three partners meet again. Weights make the proof one line each.

Throughout, $P=(x:y:z)$ with $xyz\ne0$, so that $P$ is on no side line. Its cevians meet the side lines at
$$D=(0:y:z),\quad E=(x:0:z),\quad F=(x:y:0).$$

### Reflecting the feet

Reflect $D$ in the midpoint of $BC$. That swaps the two weights, so the image is $D'=(0:z:y)$. Likewise $E'=(z:0:x)$ and $F'=(y:x:0)$.

:::theorem isotomic | Isotomic conjugate | isotomic conjugate
The lines $AD'$, $BE'$, $CF'$ meet at the point
$$P^{t}=\Bigl(\frac1x:\frac1y:\frac1z\Bigr),$$
provided $\frac1x+\frac1y+\frac1z\ne0$. This point is the __isotomic conjugate__ of $P$. Applying the map twice returns $P$.
:::

The line $AD'$ is the set of points whose second and third weights are in the ratio $z:y$, and $\tfrac1y:\tfrac1z=z:y$. The other two lines are checked the same way. The reciprocal of a reciprocal is the original number, which gives the last claim. The case $P=(2:3:4)$ is drawn in {{ref:fig:isotomic}}.

{{fig:isotomic}}

{{item:e-isotomic}}

### Reflecting the cevians

Now reflect the line $AP$ in the bisector of angle $A$, and likewise at $B$ and $C$. By the product of isogonal ratios in G3.2.7, if $AD$ cuts $BC$ with $BD/DC=z/y$, its reflection cuts $BC$ at $D^{\ast}$ with
$$\frac{BD^{\ast}}{D^{\ast}C}=\frac{c^2}{b^2}\cdot\frac yz=\frac{c^2/z}{b^2/y}.$$
That theorem was proved for cevians meeting segment $BC$. With the directed ratio lemma of G3.5.3 the same product holds for signed ratios, so it applies to every $P$ off the side lines.

:::theorem isogonal | Isogonal conjugate | isogonal conjugate
The reflections of $AP$, $BP$, $CP$ in the bisectors at $A$, $B$, $C$ meet at
$$P^{\ast}=\Bigl(\frac{a^2}x:\frac{b^2}y:\frac{c^2}z\Bigr),$$
provided $\frac{a^2}x+\frac{b^2}y+\frac{c^2}z\ne0$. This point is the __isogonal conjugate__ of $P$. Applying the map twice returns $P$.
:::

The reflected cevian at $A$ meets $BC$ at $D^{\ast}=(0:b^2/y:c^2/z)$, by the ratio just computed. So it is the line on which the last two weights are in the ratio $\tfrac{b^2}y:\tfrac{c^2}z$, and $P^{\ast}$ lies on it. The same holds at $B$ and $C$. Applying the map twice multiplies each weight by $a^2\cdot\tfrac1{a^2}$, and so on, which returns $P$. The equal angles at each vertex are marked in {{ref:fig:isogonal}}.

{{fig:isogonal}}

{{item:c-cent}}

The centroid $(1:1:1)$ goes to $K=(a^2:b^2:c^2)$, the __symmedian point__. The incenter $(a:b:c)$ goes to itself.

{{item:e-sym}}

### Where the maps break

Both formulas take reciprocals, so the first thing to check is a zero coordinate. Suppose $P$ is on line $BC$ but is not $B$ or $C$. Then the cevian from $B$ is the line $BC$ itself, and so is the cevian from $C$.

{{item:c-side}}

For the isogonal map, line $BC$ reflected in the bisector at $B$ is line $BA$, and reflected in the bisector at $C$ it is line $CA$. These meet at $A$. For the isotomic map, the cevian from $B$ meets $CA$ at $C$, whose reflection in the midpoint of $CA$ is $A$; the same happens at $C$. So every point of line $BC$ other than $B$ and $C$ is sent to $A$, whichever map is used. The formula agrees after clearing denominators: $(yz:zx:xy)=(yz:0:0)$. Such a map cannot be undone, so we keep $P$ off the side lines. The vertices are then not images of any point.

The second failure is a zero sum in the image. The three new cevians are then parallel, and the conjugate is a direction rather than a point.

{{item:c-circ}}

For the isogonal map,
$$\frac{a^2}x+\frac{b^2}y+\frac{c^2}z=\frac{a^2yz+b^2zx+c^2xy}{xyz},$$
which is zero exactly when $P$ is on the circumcircle, by {{ref:circum}}. For the isotomic map the same computation gives the curve $xy+yz+zx=0$ instead.

{{item:e-exc}}

### Practice

{{item:p-pumac18}}

{{item:p-nagel}}

{{item:p-HO}}

{{item:p-fixed}}`
    },
    "G3.7.5": {
      body: String.raw`The conjugations of Section 4 are their own inverses. So a condition on the conjugate of $P$ is a condition on $P$, written in other coordinates. Turning it back is mechanical, but each step can add or lose points, and the steps have to be checked.

### Pulling a condition back

Suppose the conjugate $Q=(u:v:w)$ must satisfy an equation. Write $u$, $v$, $w$ in terms of the weights $(x:y:z)$ of $P$ and clear denominators. Three things can go wrong.

- Clearing denominators multiplies by $xyz$ or one of its factors. Points with a zero weight can then satisfy the new equation without being in the locus. Their conjugates do not exist.
- Points of the original condition with a zero weight have no partner either. They must be removed from the image.
- A point whose conjugate is at infinity solves no equation in finite points. The original condition may have allowed a direction, and the image does not contain a finite point for it.

The first is the one most often missed, because the extra points look like part of a nice curve.

{{item:e-locus}}

{{item:c-zeros}}

### Solving in a better triangle

Section 2 showed that an affine map keeps weights, ratios along a line, parallelism and area ratios. So when the data and the question use only these, the problem can be solved in any triangle with the same weights. The weights themselves are found from the data, and nothing else about the triangle is needed.

The metric information in such a problem has a different job. It may decide whether the configuration exists at all, but it does not change the answer. A problem that says "the altitudes meet at $F$" and then gives only areas is really a problem about three concurrent cevians.

{{item:e-bmt24}}

### What a stretch keeps

The opposite question is also useful. Before moving a problem to a nicer triangle, check every quantity in the question. Ratios along one line survive; ratios along two different directions do not. An area ratio survives; a single area is multiplied by the determinant of the map. Angles, perpendicularity and distances survive only in special cases. This is the same check that G3.6.1 made before stretching an ellipse into a circle.

The next example is drawn before and after a stretch in {{ref:fig:stretch}}.

{{fig:stretch}}

{{item:e-stretch}}

{{item:c-stretch}}

### Practice

{{item:p-locus2}}

{{item:p-ellipse}}`
    },
    "G3.7.6": {
      body: String.raw`The chapter has given several encodings of a triangle problem. Vectors handle closure and parallel lines. Weights handle incidence, area and ratios. The zero-sum identity turns weights into lengths. The circle equation and the conjugations handle the rest. A solution usually needs only one of these, and the first decision is which.

### Reading the target

A useful order of questions:

1. Is the target an incidence fact, a ratio along a line, or an area ratio? Then it survives an affine map. Find the weights and move to the simplest triangle, or skip the triangle altogether.
2. Does the target involve one length or one angle? Then the original metric must be carried. Find the weights first anyway, and use {{ref:zero-sum}} or {{ref:dot}} at the end.
3. Is there a parallel or a closure condition? Vectors from a well chosen origin usually say it in one line.

A problem often mixes the first two. The work is then split: incidence fixes the weights, and only the last step uses lengths.

{{item:e-aime04}}

### Two routes to one length

The synthetic route and the weighted route often meet at the same number, and seeing both shows which one a later problem will prefer. The bisector and the incenter of the next example are drawn in {{ref:fig:incenter}}.

{{fig:incenter}}

{{item:e-incenter}}

{{item:c-choose}}

### Practice

{{item:p-unlabeled}}

{{item:p-mixed}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- An affine combination of points is independent of the origin, and so is a combination with total zero, which is a vector ({{ref:affine}}).
- The length of a zero-sum combination is $-\sum\lambda_i\lambda_jP_iP_j^2$. It gives Stewart's theorem, cevian lengths and the circumcenter formula at once ({{ref:zero-sum}}).
- Homogeneous weights $(x:y:z)$ describe every point and every direction. Lines are linear equations in them, and areas are determinants ({{ref:bary}}, {{ref:line}}, {{ref:area-det}}).
- The dot product, the circumcircle and tangency have equations in the weights and the side lengths ({{ref:dot}}, {{ref:circum}}).
- The isotomic and isogonal conjugates are $(1/x:1/y:1/z)$ and $(a^2/x:b^2/y:c^2/z)$. They are defined off the side lines, and the isogonal conjugate is at infinity exactly on the circumcircle ({{ref:isotomic}}, {{ref:isogonal}}).
- An affine map keeps incidence, ratios along a line and area ratios. It changes lengths, angles and single areas.

### Signals to look for

- The data are areas or ratios on cevians, and so is the question: find weights and forget the triangle.
- A length is asked of a point given by weights: use the zero-sum identity with $Q$ at the right vertex.
- Several parallel lines, or a closed polygon: use vectors from a vertex.
- A line is reflected in an angle bisector, or a foot is reflected in a midpoint: a conjugate is involved, even if the problem does not name it.
- A locus is described through another point's position: pull the condition back, then remove the points that clearing denominators added.

### Where this goes next

G3.8 uses complex numbers, which carry the metric with every point but make incidence harder. Its last section compares the two encodings. G3.10 uses weighted centers and the zero-sum identity to find minimum points. G3.12 mixes these methods with the synthetic ones.

### Reference cards

- [[barycentric-coordinates]] Weights, lines, areas and the circle equation.
- [[affine-transformations]] What an affine map keeps and what it changes.
- [[isogonal-conjugate]] Reflected cevians and the formula $(a^2/x:b^2/y:c^2/z)$.
- [[isotomic-conjugate]] Reflected feet and the formula $(1/x:1/y:1/z)$.
- [[symmedian-lemoine]] The isogonal conjugate of the centroid.
- [[rouths-theorem]] Areas cut out by three cevians.
- [[centroid-division]] The centroid as the average of the vertices.
- [[vector-dot-product]] Dot products and perpendicular vectors.
- [[stewarts-theorem]] The two-point case of the zero-sum identity.
- [[mass-points]] The weights at the vertices behind a cevian ratio.
- [[cevas-theorem]] Concurrence of cevians.
- [[menelaus-theorem]] Collinearity of points on the side lines.
- [[vector-bash]] Computing with position vectors.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Which of these quantities is the same for the triangle and its slanted copy in the figure?`,
      choices: [String.raw`The length $AG$.`, String.raw`The angle $AGB$.`, String.raw`The ratio $[ABG]/[ABC]$.`, String.raw`The ratio $AB/BC$.`],
      solution: String.raw`The area ratio. The map keeps lines, midpoints and ratios of areas, so $G$ goes to the centroid of the image and $[ABG]/[ABC]$ stays $\tfrac13$. A slant changes lengths and angles, and it changes $AB$ and $BC$ by different factors because they point in different directions.`
    },
    "c-sum": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Which of these combinations names a point that does not depend on the choice of origin?`,
      choices: [String.raw`$A+B$`, String.raw`$2A-B+C$`, String.raw`$\tfrac12(A+B)-C$`, String.raw`$3A-2B$`],
      solution: String.raw`$3A-2B$, whose coefficients add to $1$. It is the point on line $AB$ with $A$ between $B$ and it and $AP=2AB$. The first two totals are $2$, so moving the origin moves the answer. The third has total $0$: it is the vector from $C$ to the midpoint of $AB$, not a point.`
    },
    "e-stewart": {
      kind: "example",
      title: String.raw`A cevian from the zero-sum identity`,
      problem: String.raw`In triangle $ABC$, $AB=5$, $AC=7$ and $BC=8$. The point $D$ is on $BC$ with $BD=3$. Find $AD$.

{{fig:stewart}}`,
      solution: String.raw`Since $BD=3$ and $DC=5$, the point $D$ is $\tfrac58B+\tfrac38C$ ({{ref:fig:stewart}}): the weight on $B$ is the fraction $DC/BC$. Apply {{ref:zero-sum}} with $Q=A$:
$$\begin{aligned}AD^2&=\tfrac58\cdot AB^2+\tfrac38\cdot AC^2-\tfrac58\cdot\tfrac38\cdot BC^2\\&=\tfrac{125}8+\tfrac{147}8-15=19.\end{aligned}$$
So $AD=\sqrt{19}$. This is Stewart's theorem, written with the weights in place of the segment lengths.`
    },
    "e-lehigh16": {
      kind: "example",
      slug: "2016-lehigh-math-contest-22",
      title: String.raw`The point nearest all three vertices`,
      solution: String.raw`Let $G=\tfrac13(A+B+C)$ be the centroid. The second form of {{ref:zero-sum}} with weights $\tfrac13$ gives, for every point $P$,
$$PG^2=\tfrac13\bigl(PA^2+PB^2+PC^2\bigr)-\tfrac19(a^2+b^2+c^2).$$
So
$$PA^2+PB^2+PC^2=3PG^2+\tfrac13(a^2+b^2+c^2),$$
which is least when $P=G$ ({{ref:fig:lehigh16}}). The centroid is inside the triangle, so it is allowed, and the minimum is
$$\tfrac13(25+144+169)=\boxed{\tfrac{338}3}.$$

{{fig:lehigh16}}`
    },
    "e-hex": {
      kind: "example",
      title: String.raw`A diagonal of an equiangular hexagon`,
      problem: String.raw`An equiangular hexagon $ABCDEF$ has sides $AB=1$, $BC=4$, $CD=2$, $DE=4$, $EF=1$ and $FA=5$. Find $AD$.

{{fig:hex}}`,
      solution: String.raw`Walk around the hexagon ({{ref:fig:hex}}). Each edge turns $60^\circ$ from the last, so with $\mathbf u_\theta$ the unit vector at angle $\theta$,
$$D-A=1\,\mathbf u_0+4\,\mathbf u_{60}+2\,\mathbf u_{120}.$$
The angles between these three edge vectors are $60^\circ$, $120^\circ$ and $60^\circ$, so
$$\begin{aligned}AD^2&=1+16+4\\&\quad+2\bigl(1\cdot4\cdot\tfrac12+1\cdot2\cdot(-\tfrac12)+4\cdot2\cdot\tfrac12\bigr)\\&=21+2(2-1+4)=31.\end{aligned}$$
So $AD=\sqrt{31}$. Going the other way, through $F$ and $E$, gives the same answer because the six edges close up (G3.5.6).`
    },
    "p-ahsme97": {
      kind: "practice",
      slug: "1997-ahsme-25",
      answer: "B",
      hints: [String.raw`For a parallelogram, $A-B+C-D=0$. Apply the same weights to the heights.`],
      solution: String.raw`Since $ABCD$ is a parallelogram, $A+C=B+D$, so the midpoints of $AC$ and $BD$ are the same point, the center of $ABCD$. Each of $M$ and $N$ is that center moved along the common ray direction, by the average of the two heights:
$$M:\ \tfrac{10+18}2=14,\qquad N:\ \tfrac{8+22}2=15.$$
So $MN=15-14=1$, answer $\boxed{\text{B}}$ ({{ref:fig:ahsme97}}).

{{fig:ahsme97}}`
    },
    "p-flag": {
      kind: "practice",
      problem: String.raw`$ABCD$ is a parallelogram with diagonals $AC=7$ and $BD=5$. Show that $PA^2+PC^2-PB^2-PD^2$ has the same value for every point $P$ in the plane, and find that value.

{{fig:flag}}`,
      answer: "12",
      hints: [String.raw`The weights $1,-1,1,-1$ add to $0$, and $A-B+C-D$ is the zero vector.`, String.raw`Once the value is known to be constant, choose $P$ to make it easy.`],
      solution: String.raw`The combination $A-B+C-D$ has total $0$ and is the zero vector, because $A+C=B+D$ in a parallelogram ({{ref:fig:flag}}). Moving $P$ to $P'$ changes $PA^2-PB^2+PC^2-PD^2$ by $-2(P-P')\cdot(A-B+C-D)=0$, so the value is constant.

Take $P=A$. The value is $AC^2-AB^2-AD^2$. The parallelogram law $AC^2+BD^2=2(AB^2+AD^2)$, which is {{ref:zero-sum}} for the four vertices, gives $AB^2+AD^2=\tfrac{49+25}2=37$. So the value is $49-37=\boxed{12}$.`
    },
    "p-cevlen": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=6$, $CA=5$ and $AB=4$. Find $AP$, where $P=\tfrac12A+\tfrac13B+\tfrac16C$.

{{fig:cevlen}}`,
      answer: "sqrt(11)/2",
      hints: [String.raw`Use the second form of the zero-sum identity with $Q=A$. The term $\alpha\cdot QA^2$ is zero.`],
      solution: String.raw`With $(\alpha,\beta,\gamma)=(\tfrac12,\tfrac13,\tfrac16)$ and $Q=A$, {{ref:zero-sum}} gives
$$\begin{aligned}AP^2&=\beta c^2+\gamma b^2-(\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2)\\&=\tfrac{16}3+\tfrac{25}6-\Bigl(2+\tfrac{25}{12}+\tfrac83\Bigr)=\tfrac{11}4.\end{aligned}$$
So $AP=\boxed{\tfrac{\sqrt{11}}2}$ ({{ref:fig:cevlen}}).`
    },
    "p-hex": {
      kind: "practice",
      problem: String.raw`An equiangular hexagon $ABCDEF$ has $AB=6$, $BC=2$, $CD=5$ and $DE=3$. Find the length of the diagonal $CF$.`,
      answer: "8",
      hints: [String.raw`The six edge vectors, at angles $0^\circ,60^\circ,\dots,300^\circ$, add to zero. Opposite edges point in opposite directions.`, String.raw`Find $EF$ and $FA$ first. Then $F-C$ is the sum of three edges.`],
      solution: String.raw`Write the edges as $s_k\mathbf u_{60k}$ for $k=0,\dots,5$. Since $\mathbf u_{\theta+180}=-\mathbf u_\theta$, closure says
$$(s_0-s_3)\mathbf u_0+(s_1-s_4)\mathbf u_{60}+(s_2-s_5)\mathbf u_{120}=0.$$
Because $\mathbf u_{60}=\mathbf u_0+\mathbf u_{120}$, this forces $s_0-s_3=s_4-s_1=s_2-s_5$. Here $6-3=3$, so $EF=s_4=2+3=5$ and $FA=s_5=5-3=2$.

Then $F-C$ is the sum of the edges $CD$, $DE$, $EF$:
$$\begin{aligned}&5\mathbf u_{120}+3\mathbf u_{180}+5\mathbf u_{240}\\&=\bigl(-\tfrac52-3-\tfrac52,\ \tfrac{5\sqrt3}2-\tfrac{5\sqrt3}2\bigr)=(-8,0).\end{aligned}$$
So $CF=\boxed{8}$ ({{ref:fig:hex2}}).

{{fig:hex2}}`
    },
    "c-homog": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which triple names the same point as $(2:3:5)$?`,
      choices: [String.raw`$(3:4:6)$`, String.raw`$(-4:-6:-10)$`, String.raw`$(5:3:2)$`, String.raw`$(2:3:-5)$`],
      solution: String.raw`$(-4:-6:-10)$, which is $-2$ times $(2:3:5)$. Both normalize to $(\tfrac15,\tfrac3{10},\tfrac12)$. Adding $1$ to each entry, reordering or changing one sign gives a different point.`
    },
    "c-zero": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`The triple $(1:-1:0)$ has sum zero, so it cannot be normalized. What does it describe?`,
      choices: [String.raw`The midpoint of $AB$.`, String.raw`The direction of line $AB$.`, String.raw`The vertex $C$.`, String.raw`Nothing; it must be discarded.`],
      solution: String.raw`The direction of $AB$. The combination $A-B$ has total $0$, so by {{ref:affine}} it is a vector, the displacement from $B$ to $A$. A zero-sum triple appears whenever a computation asks where two parallel lines meet.`
    },
    "e-aime01": {
      kind: "example",
      slug: "2001-aime-i-9",
      title: String.raw`An area that ignores the side lengths`,
      solution: String.raw`The question is an area ratio, so the side lengths $13$, $15$, $17$ play no part. In weights,
$$D=(1-p,\,p,\,0),\quad E=(0,\,1-q,\,q),$$
$$F=(r,\,0,\,1-r).$$
By {{ref:area-det}},
$$\begin{aligned}\frac{[DEF]}{[ABC]}&=(1-p)(1-q)(1-r)+pqr\\&=1-(p+q+r)+(pq+qr+rp).\end{aligned}$$
From the data, $pq+qr+rp=\tfrac12\bigl(\tfrac49-\tfrac25\bigr)=\tfrac1{45}$, so the ratio is $1-\tfrac23+\tfrac1{45}=\tfrac{16}{45}$, and the answer is $16+45=\boxed{61}$.

The conditions do not determine $p$, $q$, $r$, and the ratio does not need them to ({{ref:fig:aime01}}).

{{fig:aime01}}`
    },
    "e-aime19": {
      kind: "example",
      slug: "2019-aime-ii-7",
      title: String.raw`Three lines parallel to the sides`,
      solution: String.raw`A line parallel to $BC$ is $x=k$ in normalized weights. Its chord inside the triangle is a copy of $BC$ scaled by $1-k$, so $55=220(1-k)$ gives $\ell_A:\ x=\tfrac34$. In the same way $45=180(1-k)$ gives $\ell_B:\ y=\tfrac34$, and $15=120(1-k)$ gives $\ell_C:\ z=\tfrac78$.

The three lines bound a triangle whose sides are parallel to those of $ABC$, so it is similar to $ABC$ ({{ref:fig:aime19}}). Two of its vertices are $(\tfrac34,\tfrac34,-\tfrac12)$ and $(\tfrac34,-\tfrac58,\tfrac78)$, on the line $x=\tfrac34$. Their difference is $(0,\tfrac{11}8,-\tfrac{11}8)$, which is $\tfrac{11}8$ times the displacement from $C$ to $B$. So the ratio of similarity is $\tfrac{11}8=\tfrac34+\tfrac34+\tfrac78-1$, and the perimeter is
$$\tfrac{11}8(120+220+180)=\boxed{715}.$$

{{fig:aime19}}`
    },
    "e-smt11": {
      kind: "example",
      slug: "2011-smt-geometry-4",
      title: String.raw`The triangle cut out by three cevians`,
      solution: String.raw`In weights, $D=(0:2:1)$, $E=(1:0:2)$ and $F=(2:1:0)$. By {{ref:line}}, the cevian $AD$ is $y=2z$, the cevian $BE$ is $z=2x$ and the cevian $CF$ is $x=2y$. Intersecting them in pairs:
$$\begin{aligned}X&=AD\cap BE=(1:4:2),\\Y&=BE\cap CF=(2:1:4),\\Z&=CF\cap AD=(4:2:1).\end{aligned}$$
Each row sums to $7$, so by {{ref:area-det}}
$$\frac{[XYZ]}{[ABC]}=\frac1{7^3}\det\begin{pmatrix}1&4&2\\2&1&4\\4&2&1\end{pmatrix}=\frac{49}{343}=\frac17.$$
The answer is $\boxed{7}$ ({{ref:fig:smt11}}). This is the case of Routh's theorem (G2.14.2) with all three ratios equal to $2$.

{{fig:smt11}}`
    },
    "e-parallel": {
      kind: "example",
      title: String.raw`A parallel line that leaves the triangle`,
      problem: String.raw`In triangle $ABC$, $D$ is the point of $BC$ with $BD:DC=1:2$, and $E$ is the midpoint of $CA$. The line through $E$ parallel to $AD$ meets line $AB$ at $F$. Where is $F$?`,
      solution: String.raw`In normalized weights, $A=(1,0,0)$, $D=(0,\tfrac23,\tfrac13)$ and $E=(\tfrac12,0,\tfrac12)$. The direction of $AD$ is $D-A=(-1,\tfrac23,\tfrac13)$, a zero-sum triple, or $(-3,2,1)$ after scaling. The line through $E$ in that direction is
$$\bigl(\tfrac12-3t,\ 2t,\ \tfrac12+t\bigr).$$
It meets line $AB$, where the last weight is $0$, at $t=-\tfrac12$:
$$F=(2,-1,0)=2A-B.$$
So $A$ is the midpoint of $FB$: the point $F$ is on line $AB$ beyond $A$, with $AF=AB$ ({{ref:fig:parallel}}). The negative weight says that $F$ is outside the segment.

{{fig:parallel}}`
    },
    "c-shear": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`An affine map is applied to a right triangle. Which of these need not hold for the image?`,
      choices: [String.raw`The midpoint of the hypotenuse goes to the midpoint of a side.`, String.raw`The medians of the image meet at the image of the centroid.`, String.raw`The image has a right angle at the image of the right-angle vertex.`, String.raw`The ratio of the areas of two pieces of the triangle is unchanged.`],
      solution: String.raw`The right angle. The shear in {{ref:fig:shear}} turns two perpendicular directions into directions with dot product $1$. Midpoints, centroids and area ratios are all defined by affine combinations or determinant ratios, which every affine map keeps.`
    },
    "p-ahsme67": {
      kind: "practice",
      slug: "1967-ahsme-34",
      answer: "A",
      hints: [String.raw`Write $D$, $E$, $F$ as weights with denominator $n+1$ and use the area determinant.`],
      solution: String.raw`With denominators $n+1$,
$$D=(n:1:0),\quad E=(0:n:1),\quad F=(1:0:n).$$
By {{ref:area-det}},
$$\begin{aligned}\frac{[DEF]}{[ABC]}&=\frac1{(n+1)^3}\det\begin{pmatrix}n&1&0\\0&n&1\\1&0&n\end{pmatrix}\\&=\frac{n^3+1}{(n+1)^3}=\frac{n^2-n+1}{(n+1)^2},\end{aligned}$$
answer $\boxed{\text{A}}$ ({{ref:fig:ahsme67}}).

{{fig:ahsme67}}`
    },
    "p-mmaths19": {
      kind: "practice",
      slug: "2019-mmaths-individual-7",
      answer: "343/264",
      hints: [String.raw`$A'$ is on line $AC$ beyond $C$, at distance $\tfrac1{12}$ of $AC$ from $C$. Write it as an affine combination of $A$ and $C$ with one negative weight.`],
      solution: String.raw`Each new point is an extension of a side by $1$:
$$\begin{aligned}A'&=C+\tfrac1{12}(C-A),\\C'&=B+\tfrac1{11}(B-C),\\B'&=A+\tfrac1{10}(A-B).\end{aligned}$$
In weights these are $A'=(-\tfrac1{12},0,\tfrac{13}{12})$, $B'=(\tfrac{11}{10},-\tfrac1{10},0)$ and $C'=(0,\tfrac{12}{11},-\tfrac1{11})$. By {{ref:area-det}},
$$\begin{aligned}\frac{[A'B'C']}{[ABC]}&=-\tfrac1{12}\cdot\tfrac1{110}+\tfrac{13}{12}\cdot\tfrac{11}{10}\cdot\tfrac{12}{11}\\&=-\tfrac1{1320}+\tfrac{13}{10}=\tfrac{1715}{1320}=\boxed{\tfrac{343}{264}}.\end{aligned}$$
The side lengths enter only through the three fractions $\tfrac1{10}$, $\tfrac1{11}$, $\tfrac1{12}$ ({{ref:fig:mmaths19}}).

{{fig:mmaths19}}`
    },
    "p-lehigh14": {
      kind: "practice",
      slug: "2014-lehigh-math-contest-39",
      answer: "6/7",
      hints: [String.raw`$P=(2:1:0)$ and $N=(1:0:3)$. Find the equation of line $PN$ and put in a point $(t:1:1)$ of the median.`],
      solution: String.raw`In weights $P=(2:1:0)$, $N=(1:0:3)$ and $M=(0:1:1)$. By {{ref:line}}, line $PN$ is
$$\det\begin{pmatrix}x&y&z\\2&1&0\\1&0&3\end{pmatrix}=3x-6y-z=0.$$
A point of line $AM$ is $(t:1:1)$, and $3t-7=0$ gives $G=(7:3:3)=\tfrac7{13}A+\tfrac6{13}M$. So $AG:GM=6:7$, and the ratio is $\boxed{\tfrac67}$ ({{ref:fig:lehigh14}}).

{{fig:lehigh14}}`
    },
    "p-umd10": {
      kind: "practice",
      slug: "2010-umd-hsmc-part-i-24",
      answer: "C",
      hints: [String.raw`If $M$ has area coordinates $(\alpha,\beta,\gamma)$, how long is the middle piece of side $BC$?`],
      solution: String.raw`Let $M=(\alpha,\beta,\gamma)$. The lines through $M$ parallel to $AB$ and $AC$ cut off, together with $BC$, a small triangle similar to $ABC$ whose apex is $M$. Its height over $BC$ is $\alpha$ times that of $ABC$, so its base, the middle piece of $BC$, is $\alpha a$. Likewise the middle pieces of $CA$ and $AB$ are $\beta b$ and $\gamma c$ ({{ref:fig:umd10}}).

So $\alpha=\tfrac x3$, $\beta=\tfrac x4$, $\gamma=\tfrac x2$, and $\alpha+\beta+\gamma=1$ gives
$$x=\frac1{\tfrac13+\tfrac14+\tfrac12}=\frac{12}{13},$$
answer $\boxed{\text{C}}$.

{{fig:umd10}}`
    },
    "p-lehigh09": {
      kind: "practice",
      slug: "2009-lehigh-math-contest-37",
      answer: "6/5",
      hints: [String.raw`Each point of a side is a pair of weights. $P$ must agree with $B'$ in its first and third weights and with $A'$ in its last two.`],
      solution: String.raw`$B'$ has $AB':B'C=5:2$, so $B'=(2:0:5)$; the weight of $A$ is the length $B'C$. Likewise $A'=(0:4:5)$. Line $BB'$ is the set of points with $x:z=2:5$, and line $AA'$ is the set with $y:z=4:5$. So $P=(2:4:5)$, and $C'=(2:4:0)$.

Then $P=\tfrac6{11}C'+\tfrac5{11}C$, so $CP:PC'=6:5$ and the ratio is $\boxed{\tfrac65}$ ({{ref:fig:lehigh09}}).

{{fig:lehigh09}}`
    },
    "p-four": {
      kind: "practice",
      problem: String.raw`The points $A=(0,0)$, $B=(4,0)$, $C=(1,3)$ and $D=(3,2)$ are given. Line $AD$ meets segment $BC$ at $X$. Find $BX/XC$ using the four-point relation.

{{fig:four}}`,
      answer: "8/7",
      hints: [String.raw`Write $D=\alpha A+\beta B+\gamma C$ with $\alpha+\beta+\gamma=1$. Then group $A$ with $D$ and $B$ with $C$.`],
      solution: String.raw`Solve $D=\alpha A+\beta B+\gamma C$ with $\alpha+\beta+\gamma=1$ ({{ref:fig:four}}). Since $A$ is the origin, $4\beta+\gamma=3$ and $3\gamma=2$, so $\gamma=\tfrac23$, $\beta=\tfrac7{12}$ and $\alpha=-\tfrac14$. The relation of {{ref:four}} is
$$-\tfrac14A+\tfrac7{12}B+\tfrac23C-D=0.$$
Grouping $B$ with $C$ and $A$ with $D$, lines $BC$ and $AD$ meet at
$$X=\frac{\tfrac7{12}B+\tfrac23C}{\tfrac7{12}+\tfrac23}=\tfrac7{15}B+\tfrac8{15}C.$$
So $BX:XC=8:7$, and $BX/XC=\boxed{\tfrac87}$.`
    },
    "e-foot": {
      kind: "example",
      title: String.raw`The foot of an altitude`,
      problem: String.raw`Find the weights of the foot $D$ of the altitude from $A$ in triangle $ABC$.`,
      solution: String.raw`Write $D=(0,y,z)$ with $y+z=1$. The displacements $\mathbf u=D-A=(-1,y,z)$ and $\mathbf v=C-B=(0,-1,1)$ both have sum zero. By {{ref:dot}},
$$\begin{aligned}-2\,\mathbf u\cdot\mathbf v&=a^2(y-z)+b^2(0-1)+c^2(1+0)\\&=a^2(y-z)-b^2+c^2.\end{aligned}$$
Perpendicularity makes this zero, so $y-z=\tfrac{b^2-c^2}{a^2}$. With $y+z=1$,
$$D=\bigl(0:a^2+b^2-c^2:a^2+c^2-b^2\bigr).$$
This agrees with $BD=c\cos B$ and $DC=b\cos C$ from the law of cosines, and it is right for an obtuse triangle too, where one weight is negative and $D$ is outside $BC$ ({{ref:fig:foot}}).

{{fig:foot}}`
    },
    "c-tangent": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`What is the equation of the tangent to the circumcircle at $A$?`,
      choices: [String.raw`$b^2z+c^2y=0$`, String.raw`$b^2y+c^2z=0$`, String.raw`$by=cz$`, String.raw`$y+z=0$`],
      solution: String.raw`The tangent is the line through $A$ and $(0:m:n)$ with $b^2n+c^2m=0$, for instance $m=b^2$, $n=-c^2$. The line through $A$ and $(0:m:n)$ is $ny=mz$, which here is $-c^2y=b^2z$, that is, $b^2z+c^2y=0$. It meets $BC$ outside the segment, as a tangent must.`
    },
    "e-median": {
      kind: "example",
      title: String.raw`Where a median meets the circle again`,
      problem: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$. The median from $A$ meets $BC$ at $D$ and the circumcircle again at $X$. Find $DX$.

{{fig:median}}`,
      solution: String.raw`Here $a=14$, $b=15$, $c=13$, and $D=(0:1:1)$, so $m=n=1$ ({{ref:fig:median}}). The equation for the second point is
$$a^2s+(b^2+c^2)=0,\qquad s=-\frac{b^2+c^2}{a^2}=-\frac{394}{196}.$$
So $X=(1:s:s)=(-196:394:394)$, with sum $592$. Along the line through $A$ and $D$, the first weight is $1$ at $A$, $0$ at $D$ and $-\tfrac{196}{592}=-\tfrac{49}{148}$ at $X$. So $DX=\tfrac{49}{148}\,AD$.

By {{ref:zero-sum}}, $AD^2=\tfrac12(b^2+c^2)-\tfrac14a^2=197-49=148$. Hence
$$DX=\frac{49}{148}\sqrt{148}=\frac{49}{\sqrt{148}}=\frac{49\sqrt{37}}{74}.$$
As a check, $AD\cdot DX=49=BD\cdot DC$, the power of $D$.`
    },
    "p-lehigh12": {
      kind: "practice",
      slug: "2012-lehigh-math-contest-31",
      answer: "sqrt(17)",
      hints: [String.raw`Put the origin at the centroid, so that $A+B+C=0$. The two medians lie along the vectors $A$ and $B$.`],
      solution: String.raw`Put the origin at the centroid $G$. Then $A+B+C=0$, and the medians from $A$ and $B$ lie along the vectors $A$ and $B$. They are perpendicular exactly when $A\cdot B=0$. In that case
$$\begin{aligned}a^2&=|B-C|^2=|A+2B|^2=|A|^2+4|B|^2,\\b^2&=|C-A|^2=|2A+B|^2=4|A|^2+|B|^2,\\c^2&=|A-B|^2=|A|^2+|B|^2.\end{aligned}$$
So $a^2+b^2=5c^2$. With $a=7$ and $b=6$, $c^2=\tfrac{85}5=17$ and $AB=\boxed{\sqrt{17}}$ ({{ref:fig:lehigh12}}).

{{fig:lehigh12}}`
    },
    "p-power": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $AB=5$, $BC=6$ and $CA=7$, circumcenter $O$, circumradius $R$ and centroid $G$. Find $R^2-OG^2$.

{{fig:power}}`,
      answer: "110/9",
      hints: [String.raw`Use {{ref:circum}} with $(x:y:z)=(1:1:1)$.`],
      solution: String.raw`By {{ref:circum}} with $G=(1:1:1)$,
$$R^2-OG^2=\frac{a^2+b^2+c^2}9=\frac{36+49+25}9=\boxed{\frac{110}9}.$$
The answer is positive, as it must be, since $G$ is inside the triangle and so inside the circle ({{ref:fig:power}}).`
    },
    "p-second": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=6$, $CA=5$ and $AB=4$. The point $D$ is on $BC$ with $BD=2$. Line $AD$ meets the circumcircle again at $X$. Find $DX$.

{{fig:second}}`,
      answer: "8sqrt(11)/11",
      hints: [String.raw`$D=(0:2:1)$. Substitute $(1:2s:s)$ into the circle equation and divide out the root $s=0$.`, String.raw`Find $AD$ from the zero-sum identity, then compare first weights at $A$, $D$ and $X$.`],
      solution: String.raw`$D=(0:2:1)$, so $m=2$, $n=1$, and the second point has
$$a^2mn\,s+(b^2n+c^2m)=72s+57=0,\qquad s=-\tfrac{19}{24}.$$
So $X=(24:-38:-19)$, whose sum is $-33$ ({{ref:fig:second}}). Its first normalized weight is $-\tfrac{24}{33}=-\tfrac8{11}$, so $DX=\tfrac8{11}AD$.

By {{ref:zero-sum}}, $AD^2=\tfrac23c^2+\tfrac13b^2-\tfrac29a^2=\tfrac{32}3+\tfrac{25}3-8=11$. Hence $DX=\tfrac8{11}\sqrt{11}=\boxed{\tfrac{8\sqrt{11}}{11}}$. As a check, $AD\cdot DX=8=BD\cdot DC$.`
    },
    "p-tangent": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=6$, $CA=5$ and $AB=4$. The tangent to the circumcircle at $A$ meets line $BC$ at $T$. Find $TB/TC$.

{{fig:tangent}}`,
      answer: "16/25",
      hints: [String.raw`The tangent at $A$ is $b^2z+c^2y=0$. Put $x=0$.`],
      solution: String.raw`The tangent at $A$ is $b^2z+c^2y=0$ ({{ref:fig:tangent}}). On $BC$, $x=0$, so $T=(0:b^2:-c^2)=(0:25:-16)$. The weights of $B$ and $C$ are proportional to $TC$ and $TB$, with a sign because $T$ is outside the segment. So
$$\frac{TB}{TC}=\frac{c^2}{b^2}=\boxed{\frac{16}{25}}.$$`
    },
    "e-isotomic": {
      kind: "example",
      title: String.raw`The Gergonne and Nagel points`,
      problem: String.raw`The incircle of triangle $ABC$ touches the sides at three points, and the cevians to them meet at the Gergonne point. Find its weights, and find the isotomic conjugate.`,
      solution: String.raw`Let $s$ be the semiperimeter. The incircle touches $BC$ at $T$ with $BT=s-b$ and $TC=s-c$, so
$$T=(0:s-c:s-b)=\Bigl(0:\frac1{s-b}:\frac1{s-c}\Bigr),$$
after dividing by $(s-b)(s-c)$. The other two contact points work the same way, so the three cevians meet at
$$G_e=\Bigl(\frac1{s-a}:\frac1{s-b}:\frac1{s-c}\Bigr).$$
By {{ref:isotomic}}, its isotomic conjugate is $N=(s-a:s-b:s-c)$, the __Nagel point__. Its cevian from $A$ meets $BC$ at $U=(0:s-b:s-c)$, with $BU=s-c$ and $UC=s-b$. That is the point where the excircle opposite $A$ touches $BC$ ({{ref:fig:gergonne}}).

{{fig:gergonne}}`
    },
    "c-cent": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`What is the isogonal conjugate of the centroid $(1:1:1)$?`,
      choices: [String.raw`$(1:1:1)$`, String.raw`$(a:b:c)$`, String.raw`$(a^2:b^2:c^2)$`, String.raw`$(\tfrac1{a^2}:\tfrac1{b^2}:\tfrac1{c^2})$`],
      solution: String.raw`$(a^2:b^2:c^2)$, by {{ref:isogonal}} with $x=y=z=1$. The reflected medians are the symmedians, so this is the point where they meet.`
    },
    "e-sym": {
      kind: "example",
      title: String.raw`A symmedian in numbers`,
      problem: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$. The reflection of the median $AM$ in the bisector at $A$ meets $BC$ at $D$. Find $BD$.

{{fig:sym}}`,
      solution: String.raw`The reflected median is the symmedian from $A$, which passes through $K=(a^2:b^2:c^2)=(196:225:169)$ ({{ref:fig:sym}}). It meets $BC$ at $D=(0:225:169)$. The weight of $B$ is proportional to $DC$, so $BD:DC=169:225=c^2:b^2$, and
$$BD=14\cdot\frac{169}{394}=\frac{1183}{197}.$$
Since $c<b$, the symmedian meets $BC$ nearer to $B$ than the median does.`
    },
    "c-side": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Let $P=(0:2:3)$, a point of side $BC$. Reflect its cevians from $B$ and from $C$ in the bisectors at $B$ and at $C$. Where do the two reflected lines meet?`,
      choices: [String.raw`At the vertex $A$.`, String.raw`At $(0:3:2)$.`, String.raw`At $(0:\tfrac12:\tfrac13)$.`, String.raw`Nowhere; they are parallel.`],
      solution: String.raw`At $A$. Both cevians are line $BC$. Reflected in the bisector at $B$ it becomes line $BA$, and reflected in the bisector at $C$ it becomes line $CA$. These meet at $A$ whatever $P$ on $BC$ is chosen, which is why the map cannot be undone there.`
    },
    "c-circ": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For which points $P$ are the three reflected cevians of {{ref:isogonal}} parallel?`,
      choices: [String.raw`The points of the incircle.`, String.raw`The points of the circumcircle.`, String.raw`The points of the side lines.`, String.raw`There are no such points.`],
      solution: String.raw`The circumcircle. The reflected lines are parallel exactly when the conjugate triple has sum zero. Clearing denominators turns that sum into $a^2yz+b^2zx+c^2xy$, which vanishes exactly on the circumcircle by {{ref:circum}}.`
    },
    "e-exc": {
      kind: "example",
      title: String.raw`A point of the circle`,
      problem: String.raw`$P$ is a point of the circumcircle of triangle $ABC$, on the arc $BC$ that does not contain $A$. Show that the reflections of lines $AP$ and $BP$ in the bisectors at $A$ and $B$ are parallel.`,
      solution: String.raw`Let $P=(x:y:z)$ with $x+y+z=1$. Here $x<0<y,z$, so no weight is zero. Put
$$\mathbf q=\Bigl(\frac{a^2}x,\frac{b^2}y,\frac{c^2}z\Bigr).$$
Its sum is $\dfrac{a^2yz+b^2zx+c^2xy}{xyz}$, which is $0$ because $P$ is on the circle. So $\mathbf q$ is a direction.

The reflection of $AP$ in the bisector at $A$ is the line through $A$ on which the last two weights are in the ratio $\tfrac{b^2}y:\tfrac{c^2}z$. The line $A+t\mathbf q$ is such a line, so it is the reflected line. In the same way $B+t\mathbf q$ is the reflection of $BP$. Two lines with the same direction $\mathbf q$ are parallel ({{ref:fig:exc}}).

The reflection of $CP$ is $C+t\mathbf q$ as well. All three are parallel, and the isogonal conjugate of $P$ is the point at infinity in the direction $\mathbf q$.

{{fig:exc}}`
    },
    "p-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-geometry-7",
      answer: "113",
      hints: [String.raw`$AC$ passes through the midpoint of $BD$. In triangle $ABD$, what is its reflection in the bisector at $A$?`, String.raw`$BD\perp AD$, so $D$ is on the circle with diameter $AB$. What is the line through $B$ perpendicular to $AB$?`],
      solution: String.raw`Since $AD\parallel BC$, the condition $BD\perp BC$ says $\angle ADB=90^\circ$. With $AD=BC=28$ and $AB=35$, $BD=21$. So $D$ is on the circle $\omega$ with diameter $AB$, which is the circumcircle of $ABD$.

The diagonals of a parallelogram bisect each other, so $AC$ is the median from $A$ in triangle $ABD$. Its reflection $\ell_1$ is the symmedian from $A$. The line $\ell_2$ is perpendicular to $CD$, which is parallel to $AB$, so $\ell_2$ is the tangent to $\omega$ at $B$.

In triangle $ABD$, with weights on $(A,B,D)$ and opposite sides $a'=BD$, $b'=AD$, $d'=AB$, the tangents at $B$ and $D$ are $d'^2x+a'^2z=0$ and $b'^2x+a'^2y=0$, by the same computation as the tangent at $A$. They meet at $(-a'^2:b'^2:d'^2)$, which lies on the symmedian $y:z=b'^2:d'^2$. So $P$ is the meeting point of the tangents at $B$ and $D$, and $PB=PD$.

The tangent at $D$ makes with chord $DB$ the inscribed angle $\angle BAD$, so triangle $PBD$ is isosceles with base $BD=21$ and base angles $\angle BAD$, where $\cos\angle BAD=\tfrac{28}{35}=\tfrac45$. Hence
$$PD=\frac{21/2}{4/5}=\frac{105}8,$$
and $m+n=\boxed{113}$ ({{ref:fig:pumac18}}).

{{fig:pumac18}}`
    },
    "p-nagel": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=7$, $CA=8$ and $AB=9$. Let $N$ be the isotomic conjugate of the point where the cevians to the incircle's contact points meet. Line $AN$ meets $BC$ at $D$. Find $BD$.

{{fig:nagel}}`,
      answer: "3",
      hints: [String.raw`The contact point on $BC$ is $s-b$ from $B$. Reflecting it in the midpoint of $BC$ reflects the cevian.`],
      solution: String.raw`The semiperimeter is $s=12$ ({{ref:fig:nagel}}). The incircle touches $BC$ at a point $s-b=4$ from $B$. The isotomic conjugate's cevian from $A$ goes to the reflection of that point in the midpoint of $BC$, which is $4$ from $C$. So $BD=7-4=\boxed{3}=s-c$.`
    },
    "p-HO": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$, and orthocenter $H$. Let $Q$ be the isogonal conjugate of $H$. Find $[QBC]/[ABC]$.`,
      answer: "11/32",
      hints: [String.raw`The foot of the altitude from $A$ is $(0:S_C:S_B)$, where $S_A=\tfrac12(b^2+c^2-a^2)$ and so on. So $H=(\tfrac1{S_A}:\tfrac1{S_B}:\tfrac1{S_C})$.`],
      solution: String.raw`Write $S_A=\tfrac12(b^2+c^2-a^2)$, and similarly $S_B$, $S_C$. The foot of the altitude from $A$ is $(0:S_C:S_B)$, so the altitude from $A$ is the set of points with $y:z=\tfrac1{S_B}:\tfrac1{S_C}$. The same holds for the other altitudes, so
$$H=\Bigl(\frac1{S_A}:\frac1{S_B}:\frac1{S_C}\Bigr),\qquad Q=(a^2S_A:b^2S_B:c^2S_C).$$
Here $a=14$, $b=15$, $c=13$, so $S_A=99$, $S_B=70$, $S_C=126$, and
$$Q=(19404:15750:21294).$$
The sum is $56448$, so $[QBC]/[ABC]=\tfrac{19404}{56448}=\boxed{\tfrac{11}{32}}$.

Since $S_A=bc\cos A$, dividing each weight of $Q$ by $abc$ gives $(a\cos A:b\cos B:c\cos C)=(\sin2A:\sin2B:\sin2C)$. These are the weights of the circumcenter, because $[OBC]=\tfrac12R^2\sin2A$. So $Q=O$ ({{ref:fig:HO}}).

{{fig:HO}}`
    },
    "p-fixed": {
      kind: "practice",
      problem: String.raw`How many points $P$, not on any side line of triangle $ABC$, are their own isogonal conjugates?`,
      answer: "4",
      hints: [String.raw`$(a^2/x:b^2/y:c^2/z)=(x:y:z)$ means $x^2:y^2:z^2=a^2:b^2:c^2$.`],
      solution: String.raw`The condition is $(\tfrac{a^2}x:\tfrac{b^2}y:\tfrac{c^2}z)=(x:y:z)$, that is, $x^2:y^2:z^2=a^2:b^2:c^2$. So $(x:y:z)=(\pm a:\pm b:\pm c)$. Changing all three signs gives the same point, so there are four triples:
$$(a:b:c),\ (-a:b:c),\ (a:-b:c),\ (a:b:-c).$$
None has a zero weight, and none has sum zero, by the triangle inequality. They are the incenter and the three excenters, and the answer is $\boxed{4}$. Each lies on a bisector at every vertex, so reflecting its cevians changes nothing ({{ref:fig:fixed}}).

{{fig:fixed}}`
    },
    "e-locus": {
      kind: "example",
      title: String.raw`Pulling a line back through the isotomic map`,
      problem: String.raw`Find the locus of points $P$, not on the side lines, whose isotomic conjugate lies on the line through the centroid $G$ parallel to $BC$.`,
      solution: String.raw`The line through $G$ parallel to $BC$ is the set of points whose first normalized weight is $\tfrac13$, that is, $2u=v+w$ for $Q=(u:v:w)$. With $P=(x:y:z)$ and $Q=(\tfrac1x:\tfrac1y:\tfrac1z)$, the condition is
$$\frac2x=\frac1y+\frac1z.$$
Multiplying by $xyz$ gives
$$2yz=x(y+z).$$
This curve passes through $A$, $B$ and $C$: put any two weights equal to zero. Those three points have zero weights, so they have no isotomic conjugates. They were added when we multiplied by $xyz$, and they are not in the locus. No other point of the curve has a zero weight, because $x=0$ forces $yz=0$.

The line itself has two points on the side lines, $(1:0:2)$ and $(1:2:0)$, which have no conjugates, and one point at infinity, the direction $(0:1:-1)$. The cleared formula $(yz:zx:xy)$ sends these three to $B$, $C$ and $A$, which is another way to see where the vertices came from. So the locus is the curve $2yz=x(y+z)$ without $A$, $B$, $C$. It contains $G$, which is its own conjugate.

To see the shape, find where the curve meets the line at infinity $x+y+z=0$. Substituting $x=-(y+z)$ gives $y^2+4yz+z^2=0$, which has two real solutions. A conic with two points at infinity is a hyperbola ({{ref:fig:locus}}).

{{fig:locus}}`
    },
    "c-zeros": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`The curve $2yz=x(y+z)$ in the last example passes through the vertex $A$. Is $A$ in the locus?`,
      choices: [String.raw`Yes, because its weights satisfy the equation.`, String.raw`Yes, because its isotomic conjugate is $G$.`, String.raw`No. Clearing denominators added it, and $A$ has no isotomic conjugate.`, String.raw`Only when the triangle is equilateral.`],
      solution: String.raw`No. The condition was written with $\tfrac1x$, $\tfrac1y$, $\tfrac1z$, which are undefined at $A=(1:0:0)$. Multiplying by $xyz$ made the equation hold there, but the original condition does not.`
    },
    "e-bmt24": {
      kind: "example",
      slug: "2024-bmt-geometry-6",
      title: String.raw`Altitudes that are only cevians`,
      solution: String.raw`The data are three areas, and the question is an area. These survive every affine map, so the fact that $AD$ and $BE$ are altitudes cannot matter. Only the concurrence of $AD$, $BE$, $CF$ is used.

Let $F=(u:v:w)$. Then $D=(0:v:w)$ and $E=(u:0:w)$, and the point of $DE$ with first two weights in the ratio $u:v$ is
$$G=(u:v:2w).$$
Normalizing, $G$ divides $DE$ with $DG:GE=(u+w):(v+w)$ and divides $CF$ with $CG:GF=(u+v+w):w$.

Triangles $CDG$ and $CEG$ share the apex $C$, so $\tfrac{u+w}{v+w}=\tfrac43$. Triangles $CEG$ and $EFG$ share the apex $E$, so $\tfrac{u+v+w}w=\tfrac31$. With $w=1$ these give $u+v=2$ and $3u-4v=1$, so $u=\tfrac97$, $v=\tfrac57$, and $F=(\tfrac37,\tfrac5{21},\tfrac13)$ after normalizing.

Then $E=(\tfrac9{16},0,\tfrac7{16})$ and $G=(\tfrac9{28},\tfrac5{28},\tfrac12)$. By {{ref:area-det}},
$$\frac{[EFG]}{[ABC]}=\left|\det\begin{pmatrix}\tfrac9{16}&0&\tfrac7{16}\\ \tfrac37&\tfrac5{21}&\tfrac13\\ \tfrac9{28}&\tfrac5{28}&\tfrac12\end{pmatrix}\right|=\frac{15}{448},$$
so $[ABC]=\boxed{\tfrac{448}{15}}$.

The metric fact still has a job: it says the triangle exists. A point with positive weights $(u,v,w)$ is the orthocenter of the triangle with $S_A=\tfrac1u$, $S_B=\tfrac1v$, $S_C=\tfrac1w$, which is acute ({{ref:fig:bmt24}}).

{{fig:bmt24}}`
    },
    "e-stretch": {
      kind: "example",
      title: String.raw`One answer kept, one lost`,
      problem: String.raw`Points $D$, $E$, $F$ are on sides $BC$, $CA$, $AB$ of triangle $ABC$ with $BD=\tfrac13BC$, $CE=\tfrac13CA$ and $AF=\tfrac13AB$. Find $[DEF]/[ABC]$. Is the ratio $DE/EF$ the same for every triangle?`,
      solution: String.raw`In weights, $D=(0,\tfrac23,\tfrac13)$, $E=(\tfrac13,0,\tfrac23)$ and $F=(\tfrac23,\tfrac13,0)$. By {{ref:area-det}},
$$\frac{[DEF]}{[ABC]}=\frac1{27}\det\begin{pmatrix}0&2&1\\1&0&2\\2&1&0\end{pmatrix}=\frac9{27}=\frac13.$$
This is an area ratio, so it is the same in every triangle.

The ratio $DE/EF$ compares lengths in two directions, and it changes. In an equilateral triangle, a rotation by $120^\circ$ about the center permutes $D$, $E$, $F$, so $DE=EF$. In the right triangle $B=(0,0)$, $C=(3,0)$, $A=(0,3)$, the points are $D=(1,0)$, $E=(2,1)$, $F=(0,2)$, and $DE=\sqrt2$ while $EF=\sqrt5$. The two triangles are affine images of each other.`
    },
    "c-stretch": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In the last example, which quantity is unchanged by every affine map?`,
      choices: [String.raw`The ratio $DE/EF$.`, String.raw`The ratio $BD/DC$.`, String.raw`The angle $EDF$.`, String.raw`The area $[DEF]$ itself.`],
      solution: String.raw`$BD/DC$, a ratio of two lengths along one line. A single area is multiplied by the determinant of the map, and lengths in different directions, and so angles, are stretched by different factors.`
    },
    "p-locus2": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $AB=3$, $CA=7$ and $BC=8$. The points $P$, off the side lines, whose isogonal conjugates lie on the median from $A$ form part of a line through $A$. That line meets $BC$ at $D$. Find $BD/DC$.`,
      answer: "9/49",
      hints: [String.raw`The median is $y=z$. Write the condition on $(a^2/x:b^2/y:c^2/z)$.`],
      solution: String.raw`The median from $A$ is $v=w$. With $(u:v:w)=(\tfrac{a^2}x:\tfrac{b^2}y:\tfrac{c^2}z)$, the condition is $\tfrac{b^2}y=\tfrac{c^2}z$, that is, $y:z=b^2:c^2$. This is the line through $A$ and $D=(0:b^2:c^2)$, the symmedian ({{ref:fig:locus2}}). The weight of $B$ is proportional to $DC$, so
$$\frac{BD}{DC}=\frac{c^2}{b^2}=\boxed{\frac9{49}}.$$
The points $A$ and $D$ themselves are excluded, since they have zero weights.

{{fig:locus2}}`
    },
    "p-ellipse": {
      kind: "practice",
      problem: String.raw`A triangle has its three vertices on the ellipse $\dfrac{x^2}9+\dfrac{y^2}4=1$ and its centroid at the center of the ellipse. Find its area.`,
      answer: "9sqrt(3)/2",
      hints: [String.raw`Stretch the ellipse into a circle. Centroids go to centroids.`, String.raw`If the centroid of a triangle is the center of its circumcircle, what kind of triangle is it?`],
      solution: String.raw`The map $(x,y)\mapsto(x,\tfrac32y)$ sends the ellipse to the circle $x^2+y^2=9$. It is affine, so it sends the centroid to the centroid, and it multiplies areas by $\tfrac32$.

The image triangle is inscribed in the circle and has its centroid at the center $O$. Then each median passes through $O$, which is equidistant from the endpoints of each side, so each median is perpendicular to its side. A triangle in which every median is an altitude is equilateral. Its area is $\tfrac{3\sqrt3}4\cdot9=\tfrac{27\sqrt3}4$.

So every such triangle on the ellipse has area $\tfrac23\cdot\tfrac{27\sqrt3}4=\boxed{\tfrac{9\sqrt3}2}$ ({{ref:fig:ellipse}}).

{{fig:ellipse}}`
    },
    "e-aime04": {
      kind: "example",
      slug: "2004-aime-ii-13",
      title: String.raw`Parallels first, one length last`,
      solution: String.raw`Put the origin at $B$, so that $A$ and $C$ are vectors. The parallels say $D=A+sC$ and $E=C+tA$ for some numbers $s$, $t$. Then
$$E-D=(1-s)C+(t-1)A,$$
and $DE\parallel AC$ forces $t=s$, so $E-D=(1-s)(C-A)$ and $DE=(s-1)\cdot AC$.

That is all the incidence. The area ratio follows from determinants:
$$\begin{aligned}\det(D,E)&=\det(A+sC,\,C+sA)\\&=(1-s^2)\det(A,C),\end{aligned}$$
so $[EBD]/[ABC]=s^2-1$, with $s>1$ because the pentagon is convex.

Only now is a length needed. By the law of cosines, $AC^2=9+25+15=49$, so $AC=7$, $s-1=\tfrac{15}7$ and $s=\tfrac{22}7$. Then
$$\frac{[ABC]}{[EBD]}=\frac1{s^2-1}=\frac{49}{435},$$
and $m+n=\boxed{484}$ ({{ref:fig:aime04}}).

{{fig:aime04}}`
    },
    "e-incenter": {
      kind: "example",
      title: String.raw`The distance from a vertex to the incenter`,
      problem: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$. Find $AI$, where $I$ is the incenter.`,
      solution: String.raw`__Weighted.__ $I=\tfrac1{2s}(aA+bB+cC)$. By {{ref:zero-sum}} with $Q=A$,
$$\begin{aligned}AI^2&=\frac{bc^2+cb^2}{2s}-\frac{abc(a+b+c)}{4s^2}\\&=\frac{bc(b+c-a)}{2s}=\frac{bc(s-a)}s.\end{aligned}$$
With $s=21$ this is $\tfrac{195\cdot7}{21}=65$.

__Synthetic.__ The incircle touches $AB$ at a point $s-a=7$ from $A$, and the radius there is perpendicular to $AB$. The inradius is $r=\tfrac{[ABC]}s=\tfrac{84}{21}=4$. So $AI^2=7^2+4^2=65$.

Both give $AI=\sqrt{65}$. The weighted route gives the general formula at no extra cost. The synthetic route is shorter here because the tangent lengths and the inradius are easy to find.`
    },
    "c-choose": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Triangle $ABC$ has $BC=8$, $CA=7$, $AB=5$, and $P$ inside it has $[PBC]:[PCA]:[PAB]=1:2:3$. Which of these could be found in an equilateral triangle instead and the answer carried back?`,
      choices: [String.raw`The length $AP$.`, String.raw`The ratio in which line $AP$ divides $BC$.`, String.raw`The angle $BPC$.`, String.raw`The sum $PA+PB+PC$.`],
      solution: String.raw`The ratio on $BC$. An affine map keeps the weights of $P$ and every ratio along a line. Lengths, angles and sums of lengths in different directions change, so they must be computed with the original side lengths.`
    },
    "p-unlabeled": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$, $AB=5$, $AC=7$ and $BC=8$. Each median is reflected in the bisector of the angle at its vertex, and the three new lines meet at $K$. Line $AK$ meets $BC$ at $D$. Find $BD$.`,
      answer: "100/37",
      hints: [String.raw`Reflecting all three cevians of a point in the bisectors gives the cevians of its isogonal conjugate.`],
      solution: String.raw`The medians meet at the centroid $(1:1:1)$, so the reflected lines meet at its isogonal conjugate $K=(a^2:b^2:c^2)=(64:49:25)$. Then $D=(0:49:25)$, and the weight of $B$ is proportional to $DC$, so $BD:DC=25:49$ and
$$BD=8\cdot\frac{25}{74}=\boxed{\frac{100}{37}}.$$
({{ref:fig:unlabeled}})

{{fig:unlabeled}}`
    },
    "p-mixed": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=8$, $CA=7$ and $AB=5$. A point $P$ inside it has $[PBC]:[PCA]:[PAB]=1:2:3$. Find $AP^2$.

{{fig:mixed}}`,
      answer: "601/36",
      hints: [String.raw`The weights of $P$ are its area shares.`, String.raw`A single length needs the original side lengths. Use the zero-sum identity with $Q=A$.`],
      solution: String.raw`The weights of $P$ are its area shares, $(\alpha,\beta,\gamma)=(\tfrac16,\tfrac13,\tfrac12)$ ({{ref:fig:mixed}}). By {{ref:zero-sum}} with $Q=A$,
$$\begin{aligned}AP^2&=\beta c^2+\gamma b^2-(\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2)\\&=\tfrac{25}3+\tfrac{49}2-\Bigl(\tfrac{64}6+\tfrac{49}{12}+\tfrac{25}{18}\Bigr)\\&=\tfrac{197}6-\tfrac{581}{36}=\boxed{\tfrac{601}{36}}.\end{aligned}$$`
    },
    "r-zero": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has a right angle at $C$, with $BC=6$, $CA=8$ and $AB=10$. Find the distance from $C$ to the centroid $G$.

{{fig:rzero}}`,
      answer: "10/3",
      hints: [String.raw`Use the zero-sum identity with weights $\tfrac13$ and $Q=C$.`],
      solution: String.raw`By {{ref:zero-sum}} with $Q=C$,
$$\begin{aligned}CG^2&=\tfrac13(CA^2+CB^2)-\tfrac19(a^2+b^2+c^2)\\&=\tfrac{100}3-\tfrac{200}9=\tfrac{100}9.\end{aligned}$$
So $CG=\boxed{\tfrac{10}3}$ ({{ref:fig:rzero}}). This is two thirds of the median to the hypotenuse, which has length $5$.`
    },
    "r-det": {
      kind: "practice",
      problem: String.raw`In triangle $ABC$, $D$ is on $BC$ with $BD:DC=1:3$, $E$ is the midpoint of $CA$, and $F$ is on $AB$ with $AF:FB=2:1$. Find $[DEF]/[ABC]$.

{{fig:rdet}}`,
      answer: "5/24",
      hints: [String.raw`$D=(0,\tfrac34,\tfrac14)$. Write $E$ and $F$ the same way and take a determinant.`],
      solution: String.raw`In weights, $D=(0,\tfrac34,\tfrac14)$, $E=(\tfrac12,0,\tfrac12)$ and $F=(\tfrac13,\tfrac23,0)$ ({{ref:fig:rdet}}). By {{ref:area-det}},
$$\det\begin{pmatrix}0&\tfrac34&\tfrac14\\ \tfrac12&0&\tfrac12\\ \tfrac13&\tfrac23&0\end{pmatrix}=-\tfrac34\Bigl(0-\tfrac16\Bigr)+\tfrac14\cdot\tfrac13=\tfrac18+\tfrac1{12}=\boxed{\tfrac5{24}}.$$`
    },
    "r-line": {
      kind: "practice",
      problem: String.raw`The line through $P=(1:2:3)$ and $Q=(3:2:1)$ meets line $BC$ at $X$. Find $BX/XC$.

{{fig:rline}}`,
      answer: "2",
      hints: [String.raw`Find the equation of line $PQ$ with the determinant, then put $x=0$.`],
      solution: String.raw`By {{ref:line}}, line $PQ$ is
$$\det\begin{pmatrix}x&y&z\\1&2&3\\3&2&1\end{pmatrix}=-4x+8y-4z=0,$$
that is, $x-2y+z=0$ ({{ref:fig:rline}}). With $x=0$ this gives $z=2y$, so $X=(0:1:2)$. The weight of $B$ is proportional to $XC$, so $BX:XC=2:1$ and the answer is $\boxed{2}$.`
    },
    "r-circle": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $BC=6$, $CA=5$ and $AB=4$. The symmedian from $A$ meets $BC$ at $D$ and the circumcircle again at $X$. Find $DX/AD$.

{{fig:rcircle}}`,
      answer: "18/23",
      hints: [String.raw`$D=(0:b^2:c^2)=(0:25:16)$. Substitute $(1:25s:16s)$ into the circle equation.`],
      solution: String.raw`$D=(0:25:16)$, so $m=25$, $n=16$, and the second point has
$$a^2mn\,s+(b^2n+c^2m)=14400s+800=0,$$
so $s=-\tfrac1{18}$ ({{ref:fig:rcircle}}).
Then $X=(1:-\tfrac{25}{18}:-\tfrac{16}{18})=(18:-25:-16)$, with sum $-23$. Its first normalized weight is $-\tfrac{18}{23}$. The first weight is $1$ at $A$ and $0$ at $D$, so
$$\frac{DX}{AD}=\boxed{\frac{18}{23}}.$$`
    },
    "r-conj": {
      kind: "practice",
      problem: String.raw`Let $Q$ be the isotomic conjugate of $P=(1:2:3)$. Find $[QBC]/[ABC]$.

{{fig:rconj}}`,
      answer: "6/11",
      hints: [String.raw`Take reciprocals and clear fractions.`],
      solution: String.raw`By {{ref:isotomic}}, $Q=(1:\tfrac12:\tfrac13)=(6:3:2)$ ({{ref:fig:rconj}}). Its first normalized weight is $\tfrac6{11}$, and that is $[QBC]/[ABC]$. The answer is $\boxed{\tfrac6{11}}$.`
    },
    "r-affine": {
      kind: "practice",
      problem: String.raw`$ABCD$ is a parallelogram of area $1$. Let $M$ and $N$ be the midpoints of $BC$ and $CD$. Find the area of triangle $AMN$.

{{fig:raffine}}`,
      answer: "3/8",
      hints: [String.raw`An affine map sends the parallelogram to a unit square and keeps the fraction of the area.`],
      solution: String.raw`An affine map sends $ABCD$ to the unit square $A=(0,0)$, $B=(1,0)$, $C=(1,1)$, $D=(0,1)$, keeps midpoints, and keeps the ratio of the two areas ({{ref:fig:raffine}}). There $M=(1,\tfrac12)$ and $N=(\tfrac12,1)$, so
$$[AMN]=\tfrac12\Bigl|1\cdot1-\tfrac12\cdot\tfrac12\Bigr|=\tfrac38.$$
The square has area $1$, like the parallelogram, so $[AMN]=\boxed{\tfrac38}$.`
    },
    "r-umd16": {
      kind: "practice",
      slug: "2016-umd-hsmc-part-i-19",
      answer: "C",
      hints: [String.raw`Let $BM=t\cdot BC$. The two small triangles cut off at $B$ and $C$ are similar to $ABC$.`],
      solution: String.raw`Let $BM=t\cdot BC$. The lines through $M$ cut off two triangles similar to $ABC$, at $B$ with ratio $t$ and at $C$ with ratio $1-t$. The parallelogram is what remains:
$$1-t^2-(1-t)^2=2t(1-t).$$
So $2t(1-t)=\tfrac5{18}$, that is $36t^2-36t+5=0$, with roots $t=\tfrac16$ and $t=\tfrac56$. Since $BM<CM$, $t=\tfrac16$ and $BM/CM=\tfrac15$, answer $\boxed{\text{C}}$ ({{ref:fig:umd16}}).

{{fig:umd16}}`
    },
    "r-mmaths23": {
      kind: "practice",
      slug: "2023-mmaths-individual-5",
      answer: "4046",
      hints: [String.raw`Put $X$ at the origin and $Y$ on the positive $x$-axis. The foot of $G$ on line $XY$ has the same $x$-coordinate as $G$.`],
      solution: String.raw`Put $X=(0,0)$ and $Y=(2023,0)$. With $XZ=d$ and $\angle ZXY=120^\circ$, $Z=(-\tfrac d2,\tfrac{\sqrt3}2d)$. The foot of $G$ on $XY$ has $x$-coordinate
$$\tfrac13\Bigl(0+2023-\tfrac d2\Bigr).$$
It lies between $X$ and $Y$ when this is between $0$ and $2023$. The upper bound always holds, and the lower bound says $d\le2\cdot2023$. So the largest $XZ$ is $\boxed{4046}$ ({{ref:fig:mmaths23}}).

{{fig:mmaths23}}`
    },
    "r-ahsme71": {
      kind: "practice",
      slug: "1971-ahsme-26",
      answer: "B",
      hints: [String.raw`Write $F$ and then $G$ as weights.`],
      solution: String.raw`$F=(2:0:1)$, since $AF:FC=1:2$. The midpoint of $BF$ is
$$G=\tfrac12B+\tfrac12\bigl(\tfrac23A+\tfrac13C\bigr)=(2:3:1).$$
Line $AG$ meets $BC$ at $E=(0:3:1)$, so $BE:EC=1:3$, answer $\boxed{\text{B}}$.`
    },
    "r-ahsme65": {
      kind: "practice",
      slug: "1965-ahsme-37",
      answer: "C",
      hints: [String.raw`$E=(3:1:0)$ and $D=(0:1:2)$. The meeting point of $CE$ and $AD$ agrees with each.`],
      solution: String.raw`$E=(3:1:0)$ and $D=(0:1:2)$. A point of $CE$ has $x:y=3:1$, and a point of $AD$ has $y:z=1:2$, so $F=(3:1:2)$, with sum $6$.

The weight of $C$ in $F$ is $\tfrac13$, so $F=\tfrac23E+\tfrac13C$ and $EF:FC=1:2$. The weight of $A$ is $\tfrac12$, so $F=\tfrac12A+\tfrac12D$ and $AF:FD=1$. The sum is $\tfrac12+1=\tfrac32$, answer $\boxed{\text{C}}$.`
    },
    "r-hmmt06": {
      kind: "practice",
      slug: "2006-hmmt-february-geometry-5",
      answer: "22/35",
      hints: [String.raw`$BF+BC=CF$, so $F$ is on line $BC$. Write it with a negative weight.`, String.raw`$[CDEB]=[ABC]-[ADE]$.`],
      solution: String.raw`Since $BF+BC=2+1=3=CF$, the point $F$ is on line $BC$ beyond $B$, and $F=3B-2C=(0:3:-2)$. Also $D=(1:0:4)$, since $CD=1$ and $DA=4$. By {{ref:line}}, line $DF$ is
$$\det\begin{pmatrix}x&y&z\\1&0&4\\0&3&-2\end{pmatrix}=-12x+2y+3z=0.$$
On $AB$, $z=0$, so $y=6x$ and $E=(1:6:0)$, with $AE:EB=6:1$.

Then $[ADE]=\tfrac{AD}{AC}\cdot\tfrac{AE}{AB}[ABC]=\tfrac45\cdot\tfrac67[ABC]=\tfrac{24}{35}[ABC]$. The triangle has $AB^2=20=BC^2+CA^2-2\cdot BC\cdot CA\cos C$, so $\cos C=\tfrac35$, $\sin C=\tfrac45$ and $[ABC]=\tfrac12\cdot1\cdot5\cdot\tfrac45=2$. So
$$[CDEB]=2\Bigl(1-\tfrac{24}{35}\Bigr)=\boxed{\tfrac{22}{35}}$$
({{ref:fig:hmmt06}}).

{{fig:hmmt06}}`
    },
    "r-aime02": {
      kind: "practice",
      slug: "2002-aime-ii-13",
      answer: "901",
      hints: [String.raw`Find the weights of $P$. Triangle $PQR$ is similar to triangle $CAB$.`],
      solution: String.raw`$D=(0:2:5)$, since $BD:DC=5:2$, and $E=(1:0:3)$, since $AE:EC=3:1$. A point of $AD$ has $y:z=2:5$, and a point of $BE$ has $x:z=1:3$, so $P=(5:6:15)$, with sum $26$.

The sides $PQ$, $PR$, $QR$ are parallel to $CA$, $CB$, $AB$, so $PQR$ is similar to $CAB$. The ratio of similarity is the ratio of the distances from $P$ and from $C$ to $AB$, which is the $C$-weight of $P$, $\tfrac{15}{26}$. So
$$\frac{[PQR]}{[ABC]}=\Bigl(\frac{15}{26}\Bigr)^2=\frac{225}{676},$$
and $m+n=\boxed{901}$ ({{ref:fig:aime02}}).

{{fig:aime02}}`
    },
    "h-hmmt25": {
      kind: "practice",
      slug: "2025-hmmt-february-geometry-7",
      answer: "7/18",
      hints: [String.raw`Let $BP$ meet $AC$ at $E$ and $CP$ meet $AB$ at $F$. The equal angles make $BFEC$ cyclic.`, String.raw`Two conditions on $P=(x:y:z)$: the power of $A$, and the similar triangles $PFB$ and $PEC$.`],
      solution: String.raw`Let $BP$ meet $AC$ at $E$ and $CP$ meet $AB$ at $F$. Since $\angle FBE=\angle FCE$, the quadrilateral $BFEC$ is cyclic. Let $P=(x,y,z)$ with $x+y+z=1$. Then $E=(x:0:z)$ and $F=(x:y:0)$, so
$$AE=\frac z{x+z}\cdot8,\quad AF=\frac y{x+y}\cdot6,$$
$$EC=\frac x{x+z}\cdot8,\quad FB=\frac x{x+y}\cdot6.$$

The power of $A$ gives $AF\cdot AB=AE\cdot AC$:
$$\frac{36y}{x+y}=\frac{64z}{x+z},\qquad 9y(x+z)=16z(x+y).$$

Triangles $PFB$ and $PEC$ have equal angles at $P$ and at $B$, $C$, so they are similar with ratio $BP:PC=1:2$. So $EC=2\,FB$:
$$\frac{8x}{x+z}=\frac{12x}{x+y},\qquad 2(x+y)=3(x+z),$$
so $x=2y-3z$.

Substituting, $x+z=2(y-z)$ and $x+y=3(y-z)$, so $18y(y-z)=48z(y-z)$. If $y=z$, then $x=-z<0$, which is impossible. So $y=\tfrac83z$, $x=\tfrac73z$, and $x+y+z=6z=1$. Hence
$$\frac{[BPC]}{[ABC]}=x=\boxed{\frac7{18}}$$
({{ref:fig:hmmt25}}).

{{fig:hmmt25}}`
    },
    "h-aime89": {
      kind: "practice",
      slug: "1989-aime-15",
      answer: "108",
      hints: [String.raw`$AP:PD$ and $BP:PE$ give two weights of $P$. The third gives $PF$.`, String.raw`Now apply Stewart's theorem in triangle $APB$ with the cevian $PF$.`],
      solution: String.raw`The weight of $A$ in $P$ is $\tfrac{PD}{AD}=\tfrac12$, and the weight of $B$ is $\tfrac{PE}{BE}=\tfrac14$. So $P=(\tfrac12,\tfrac14,\tfrac14)$. The weight of $C$ is $\tfrac{PF}{CF}=\tfrac14$, so $PF=5$ and $CP=15$. Also $F=(\tfrac12:\tfrac14:0)$, so $AF:FB=1:2$.

Let $AF=k$ and $FB=2k$. Stewart's theorem in triangle $APB$, the two-point case of {{ref:zero-sum}}, gives
$$\begin{aligned}PF^2&=\tfrac23AP^2+\tfrac13BP^2-\tfrac23\cdot\tfrac13\cdot9k^2,\\25&=24+27-2k^2,\end{aligned}$$
so $k^2=13$ and $AB^2=9k^2=117=6^2+9^2$. The angle at $P$ in triangle $APB$ is right, and $[APB]=\tfrac12\cdot6\cdot9=27$.

Finally $[APB]/[ABC]$ is the $C$-weight of $P$, which is $\tfrac14$. So $[ABC]=\boxed{108}$.`
    },
    "h-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-geometry-9",
      answer: "4/7",
      hints: [String.raw`Use weights on the four vertices $A$, $B$, $C$, $D$.`, String.raw`The lines $YZ$ and $BC$ meet exactly when $Y$, $Z$, $B$, $C$ lie in one plane. Adding multiples of $B$ and $C$ does not change the $A$- and $D$-weights.`],
      solution: String.raw`Weights work in space with four reference points. Since $[XCD]:[XBD]:[XBC]=1:2:4$, the point $X$ of face $BCD$ is $\tfrac17(B+2C+4D)$. Then
$$Y=\tfrac23A+\tfrac13X=\tfrac1{21}(14A+B+2C+4D),$$
and with $M=\tfrac12(B+D)$, a point of segment $AM$ is $Z=(1-t)A+\tfrac t2B+\tfrac t2D$.

Lines $YZ$ and $BC$ meet exactly when $Y$, $Z$, $B$, $C$ are coplanar. The plane through $B$, $C$ and $Y$ consists of the points whose $A$- and $D$-weights are in the same ratio as those of $Y$, namely $14:4=7:2$, because adding multiples of $B$ and $C$ leaves those two weights alone. So
$$\frac{1-t}{t/2}=\frac72,\qquad t=\frac4{11},$$
and $AZ:ZM=t:(1-t)=\boxed{\tfrac47}$ ({{ref:fig:hmmt15}}).

{{fig:hmmt15}}`
    },
    "h-aime03": {
      kind: "practice",
      slug: "2003-aime-i-15",
      answer: "289",
      hints: [String.raw`Extend $FD$ to meet line $BA$ at $F'$. Since $BD$ bisects angle $B$ and $DF\perp BD$, triangle $BFF'$ is isosceles and $D$ is the midpoint of $FF'$.`, String.raw`Put the origin at $B$ and use the weights of $D$ on $AC$ to find $BF$.`],
      solution: String.raw`Extend $FD$ to meet line $BA$ at $F'$. The line $BD$ bisects angle $B$ and is perpendicular to $FF'$, so $BF'=BF$ and $D$ is the midpoint of $FF'$. Let $f=BF$.

Put the origin at $B$. Then $F'=\tfrac f{360}A$, $F=\tfrac f{507}C$, and
$$D=\tfrac12(F+F')=\tfrac f{720}A+\tfrac f{1014}C.$$
By the angle bisector theorem $AD:DC=360:507$, so $D=\tfrac{507}{867}A+\tfrac{360}{867}C$. Comparing, $\tfrac f{720}=\tfrac{507}{867}$, and then $F'=\tfrac{1014}{867}A$ and $F=\tfrac{720}{867}C$.

A point of $F'F$ is $(1-\lambda)F'+\lambda F$, with $D$ at $\lambda=\tfrac12$. Line $BM$, with $M=\tfrac12(A+C)$, is the set of points with equal $A$- and $C$-coefficients, so $E$ has
$$(1-\lambda)\cdot1014=\lambda\cdot720,\qquad\lambda=\frac{507}{867}.$$
So $DE:EF=\bigl(\tfrac{507}{867}-\tfrac12\bigr):\bigl(1-\tfrac{507}{867}\bigr)=147:720=49:240$, and $m+n=\boxed{289}$ ({{ref:fig:aime03}}).

{{fig:aime03}}`
    },
    "h-hmmt99": {
      kind: "practice",
      slug: "1999-hmmt-february-geometry-10",
      answer: "27/17",
      hints: [String.raw`Stewart's theorem in triangle $ABD$ gives $BF$, and then $FE$.`, String.raw`Find $ED$ from triangle $FED$, then $DC$ from Stewart in triangle $FEC$. Finish with weights on triangle $BEC$.`],
      solution: String.raw`In the figure, $A$, $F$, $D$ are collinear with $AD=27$, and $B$, $F$, $E$ are collinear. Stewart's theorem in triangle $ABD$ with the cevian $BF$:
$$\begin{aligned}BF^2&=\tfrac{12}{27}\cdot15^2+\tfrac{15}{27}\cdot18^2-15\cdot12\\&=100+180-180=100.\end{aligned}$$
So $BF=10$ and $FE=14$. In triangle $ABF$, $\cos\angle AFB=\tfrac{225+100-225}{2\cdot15\cdot10}=\tfrac13$, and $\angle EFD$ is the vertical angle, so
$$ED^2=14^2+12^2-2\cdot14\cdot12\cdot\tfrac13=228.$$
Now $C$ is on line $ED$ beyond $D$. Stewart's theorem in triangle $FEC$ with the cevian $FD$ and $DC=x$, $ED=e$:
$$144=\frac{196x+289e}{e+x}-ex.$$
Clearing the denominator and using $e^2=228$ gives $ex^2+176x-145e=0$. Its roots have product $-145$, so there is one positive root, and it is $x=\tfrac e2$: indeed $e\cdot\tfrac{e^2}4+88e-145e=e(57+88-145)=0$.

Work with weights on triangle $BEC$. Then $F=\tfrac7{12}B+\tfrac5{12}E$ and $D=\tfrac13E+\tfrac23C$. Line $BD$ has $E$- and $C$-weights in the ratio $1:2$, and line $CF$ has $B$- and $E$-weights in the ratio $7:5$. So
$$G=\tfrac1{22}(7B+5E+10C)=\tfrac7{22}B+\tfrac{15}{22}D=\tfrac{12}{22}F+\tfrac{10}{22}C.$$
Hence $BG=\tfrac{15}{22}BD=\tfrac{15}{22}\cdot18$ and $FG=\tfrac{10}{22}FC=\tfrac{10}{22}\cdot17$, and
$$BG:FG=270:170=\boxed{27:17}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-zero", "r-det", "r-line", "r-circle", "r-conj", "r-affine", "r-umd16", "r-mmaths23", "r-ahsme71", "r-ahsme65", "r-hmmt06", "r-aime02"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt25", "h-aime89", "h-hmmt15", "h-aime03", "h-hmmt99"] }
};
