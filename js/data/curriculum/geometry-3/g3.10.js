// Geometry III · curriculum/packets/G3.10.md and tools/curriculum/verify/g3_10.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.10"] = {
  title: "Geometric Optimization and Inequalities",
  opening: {
    body: String.raw`A triangle has sides $4$, $5$ and $8$. What is the smallest disk that contains it? The first guess is the circumcircle, the one circle through all three vertices.

{{fig:open}}

{{item:c-open}}

The circumcircle passes through every vertex, but passing through the vertices is not what the question asks for. A disk that contains the triangle only has to reach the points that are farthest from its center, and in {{ref:fig:open}} the third vertex is not one of them. A guessed figure is only a candidate. To answer an optimization question we need two things: a __bound__ that every admissible figure obeys, and a __witness__, an admissible figure that attains the bound. A bound without a witness may be unattainable, and a witness without a bound proves nothing.

This chapter develops a few reasons why a bound holds, each tied to the constraints that are tight at the optimum, the __active__ constraints. Section 1 minimizes weighted sums of squared distances, where the answer is a weighted center. Section 2 minimizes sums of plain distances by balancing unit vectors. Sections 3 and 4 prove that a smallest enclosing disk exists and find which points it touches. Section 5 fits the largest disk inside a polygon. Section 6 measures a figure by its widths and rotates a container around it. Section 7 bounds the areas of triangles with moving vertices. Section 8 finds extremes of symmetric quantities through repeated roots. Section 9 compares competing candidates and asks whether an extreme value is attained at all.

### From Geometry II to Geometry III

Geometry II found shortest paths by reflection (G2.12.3), the largest area of a quadrilateral with given sides (G2.7), and the triangle inequality in many forms. Section G3.1.5 asked for a witness after a bound, and Chapter G3.5 found which angles a triangle can have. Those were particular bounds, each with its own trick. Here the bound comes from the active constraints, combined with nonnegative weights so that everything else cancels. The same pattern proves a center, a radius and an area optimal, and Chapter G3.11 uses it again with planes in space.

### What you need

- Vectors, dot products and projections (G2.13.2–3), and oriented area (G2.13.4).
- Weighted centers and the zero-sum identity (G3.7.1), and barycentric weights (G3.7.2).
- The distance from the circumcenter (G3.2.2) and the Fermat point (the optional Section G3.1.6, which this chapter does not assume).
- Edge vectors of a polygon (G3.5.6) and feasible angles (G3.5.4).
- AM–GM (A2.11.3) and the relations between roots and coefficients (A2.13.1, A2.13.4–5).`
  },
  sections: {
    "G3.10.1": {
      body: String.raw`The simplest distances to minimize are squared ones, because a squared distance is a quadratic function of the moving point and the quadratic parts combine. Section G3.7.1 already contains the identity that does the work.

### The weighted center

Let $A_1,\dots,A_n$ be points with real weights $\alpha_1,\dots,\alpha_n$, and let $w=\alpha_1+\dots+\alpha_n$. For a point $P$ consider
$$f(P)=\sum_i\alpha_i\,PA_i^2.$$
If $w\ne0$, put $G=\dfrac1w\sum_i\alpha_iA_i$, the __weighted center__. Write $P-A_i=(P-G)+(G-A_i)$ and expand:
$$PA_i^2=PG^2+2(P-G)\cdot(G-A_i)+GA_i^2.$$
Multiply by $\alpha_i$ and add. The middle terms give $2(P-G)\cdot\sum_i\alpha_i(G-A_i)=2(P-G)\cdot(wG-wG)=0$.

:::theorem center | Weighted squared distances | weighted-center identity
Let $A_1,\dots,A_n$ be points with weights $\alpha_i$ whose total $w$ is not $0$, and let $G$ be their weighted center. Then for every point $P$
$$\sum_i\alpha_i\,PA_i^2=\sum_i\alpha_i\,GA_i^2+w\,PG^2.$$
:::

The first sum on the right does not depend on $P$. So when $w>0$, minimizing $f$ over any set of admissible points means finding the admissible point nearest to $G$, and when $w<0$ it means finding the admissible point farthest from $G$ ({{ref:fig:wcenter}}). The constant is computed by the zero-sum identity (G3.7.1): with $P=G$ and weights summing to $1$,
$$\sum_i\alpha_i\,GA_i^2=\frac1w\sum_{i<j}\alpha_i\alpha_j\,A_iA_j^2.$$
For equal weights on the vertices of a triangle this says that the squared distances from the centroid add to one third of the sum of the squared sides.

{{fig:wcenter}}

If $w=0$ there is no weighted center. Expanding $PA_i^2=|P|^2-2P\cdot A_i+|A_i|^2$ with any origin, the $|P|^2$ terms cancel:
$$\begin{aligned}&\sum_i\alpha_i\,PA_i^2=\sum_i\alpha_i|A_i|^2-2P\cdot v,\\&v=\sum_i\alpha_iA_i.\end{aligned}$$

:::corollary zero | Zero total weight | ; zero-total case
If the weights total $0$, then $\sum\alpha_i\,PA_i^2$ is a linear function of $P$: constant along each line perpendicular to $v=\sum\alpha_iA_i$, and constant everywhere when $v=0$. On a segment it is least at an endpoint, and on a convex polygon it is least at a vertex.
:::

__Proof.__ A linear function changes at a constant rate along a segment, so it is least at one end unless it is constant there. A convex polygon is the set of convex combinations of its vertices, and a linear function of a convex combination is the same combination of its values, so its value somewhere is never below its least value at a vertex. The vector $v$ does not depend on the origin when $w=0$, since moving the origin by $t$ changes $v$ by $-wt$. $\square$

{{item:c-zero}}

### Nearest feasible points

So far $P$ could be anywhere. When $P$ is restricted, {{ref:center}} turns the problem into finding the admissible point nearest to $G$, and that is a projection question from Section G2.13.3. For a line, the nearest point is the perpendicular foot. For a segment, it is the foot if the foot lies on the segment, and otherwise the nearer endpoint. For a disk, it is $G$ itself if $G$ is inside, and otherwise the point where the segment from $G$ to the center crosses the circle.

{{item:e-smt14}}

{{item:e-seg}}

### When the distances are not squared

Squaring is what made the cross terms cancel. For a plain sum of distances there is no such identity.

{{item:c-unsq}}

### Practice

{{item:p-feas}}

{{item:p-negw}}

{{item:p-smt11}}

{{item:p-aime12}}`
    },
    "G3.10.2": {
      body: String.raw`Reflection solves a shortest path with one moving point and two fixed ends (G2.12.3): unfold, and the path straightens. With three fixed points the unfolded path still has a leg left over, and with weights there is no rotation that straightens anything. This section replaces unfolding with a certificate that works for any number of points and any positive weights.

### The balance certificate

The tool is the projection inequality: for any vector $x$ and unit vector $u$, $|x|\ge x\cdot u$, with equality exactly when $x$ is a nonnegative multiple of $u$ (G2.13.3).

Let $A_1,\dots,A_n$ be points with positive weights $w_i$, and let $P$ be a point other than all of them. Let $u_i$ be the unit vector from $P$ toward $A_i$. For any point $X$,
$$\begin{aligned}XA_i\ge(A_i-X)\cdot u_i&=(A_i-P)\cdot u_i+(P-X)\cdot u_i\\&=PA_i+(P-X)\cdot u_i.\end{aligned}$$
Multiply by $w_i$ and add:
$$\sum_iw_i\,XA_i\ge\sum_iw_i\,PA_i+(P-X)\cdot\sum_iw_iu_i.$$

:::theorem balance | Balanced unit vectors | ; balance certificate
Let $A_1,\dots,A_n$ be points with positive weights $w_i$, and let $P$ be a point different from all of them, with $u_i$ the unit vector from $P$ toward $A_i$. If
$$\sum_iw_i\,u_i=0,$$
then $P$ minimizes $\sum_iw_i\,XA_i$ over all points $X$ of the plane.
:::

The last term of the displayed inequality vanishes, which proves the theorem. The weights must be positive, because the inequality was multiplied by them. Equality for a point $X$ needs every $A_i-X$ to point along $u_i$; when two of the $A_i$ are in different directions from $P$, only $X=P$ does this, so the minimizer is then unique. {{ref:fig:balance}} shows three balanced vectors.

{{fig:balance}}

### When the minimizer is a site

If $P=A_k$, the vector $u_k$ is not defined, but the same argument gives a weaker condition.

:::theorem site | A site as the minimizer | site test
With the same points and positive weights, let $v=\sum_{i\ne k}w_i\,u_i$, where $u_i$ is the unit vector from $A_k$ toward $A_i$, and suppose no other $A_i$ equals $A_k$. If $|v|\le w_k$, then $A_k$ minimizes $\sum_iw_i\,XA_i$.
:::

__Proof.__ For $i\ne k$ the projection inequality gives $w_iXA_i\ge w_iA_kA_i+w_i(A_k-X)\cdot u_i$, as before. For the $k$th term, $w_kXA_k=w_k|X-A_k|$. Adding,
$$\begin{aligned}\sum_iw_i\,XA_i\ge{}&\sum_iw_i\,A_kA_i\\&+(A_k-X)\cdot v+w_k|X-A_k|.\end{aligned}$$
By the Cauchy–Schwarz inequality, $(A_k-X)\cdot v\ge-|v|\,|X-A_k|$, so the last two terms add to at least $(w_k-|v|)|X-A_k|\ge0$. The hypothesis $|v|\le w_k$ is used exactly there ({{ref:fig:site}}). $\square$

{{fig:site}}

{{item:e-hmmt13}}

### The $120^\circ$ threshold

Take three points with equal weights. Three unit vectors with $u_1+u_2+u_3=0$ satisfy $|u_1+u_2|=|u_3|=1$, so $2+2u_1\cdot u_2=1$ and $u_1\cdot u_2=-\tfrac12$: each pair makes $120^\circ$. So an interior minimizer of $PA+PB+PC$ sees each side of the triangle at $120^\circ$.

At the vertex $A$, the site test asks whether $|u_B+u_C|\le1$, where $u_B$ and $u_C$ point along the sides from $A$. Since $|u_B+u_C|^2=2+2\cos A$, the test holds exactly when $\cos A\le-\tfrac12$, that is, when $A\ge120^\circ$.

If every angle is less than $120^\circ$, a balancing point exists. The points $P$ on the same side of $BC$ as $A$ with $\angle BPC=120^\circ$ form an arc from $B$ to $C$, which misses $A$ because $\angle BAC\ne120^\circ$. As $P$ moves along it from near $B$ to near $C$, the angle $\angle APB$ changes continuously from more than $120^\circ$ to less than $120^\circ$. Near $C$ it is close to $\angle ACB<120^\circ$. Near $B$ it is close to $180^\circ-|\angle ABC-60^\circ|>120^\circ$, because the arc leaves $B$ at $60^\circ$ to $BC$. So at some point $P$ of the arc $\angle APB=120^\circ$. Ray $PA$ cannot point along $PC$: then $A$ would lie on line $PC$, on the same side of $P$ as $C$, and the triangle with the $120^\circ$ angle at $P$ would make $\angle BAC$ or $\angle ACB$ greater than $120^\circ$. So ray $PA$ makes $120^\circ$ with both $PB$ and $PC$, and the three unit vectors from $P$ balance. This recovers the threshold of Section G3.1.6 without its construction.

:::theorem threshold | Three equal weights | ; 120-degree threshold
In triangle $ABC$, if $\angle A\ge120^\circ$ then $A$ minimizes $PA+PB+PC$. If every angle is less than $120^\circ$, the minimizer is the point $F$ inside the triangle with $\angle BFC=\angle CFA=\angle AFB=120^\circ$.
:::

At an interior minimizer $F$, write $x=FA$, $y=FB$, $z=FC$. The law of cosines with $\cos120^\circ=-\tfrac12$ gives $a^2=y^2+yz+z^2$ and its two companions, and the three triangles at $F$ have area $\tfrac{\sqrt3}4(xy+yz+zx)=K$, the area of $ABC$. Adding the three laws of cosines,
$$a^2+b^2+c^2=2(x^2+y^2+z^2)+(xy+yz+zx),$$
so
$$\begin{aligned}(x+y+z)^2&=\frac{a^2+b^2+c^2}2+\frac32(xy+yz+zx)\\&=\frac{a^2+b^2+c^2}2+2\sqrt3\,K.\end{aligned}$$

{{item:e-fermat}}

{{item:c-120}}

### Projections that do not balance

The certificate needs the unit vectors to come from one point $P$. Projecting each distance onto some direction of our choice still gives a true inequality, but the term $(P-X)\cdot\sum w_iu_i$ must cancel, and even when it does, equality may be impossible.

{{item:c-proj}}

### Practice

{{item:p-120}}

{{item:p-site}}

{{item:p-weighted}}`
    },
    "G3.10.3": {
      body: String.raw`The smallest disk containing a finite set of points is a natural object, but nothing so far shows that it exists. A disk containing the points can always be shrunk a little or moved, and a decreasing sequence of radii need not stop at a smallest one unless something forces it. This section finds the least radius by a finite computation, which proves at the same time that it is attained.

### The farthest-site function

Let $S=\{A_1,\dots,A_n\}$ be a nonempty finite set. A disk with center $P$ contains $S$ exactly when its radius is at least
$$F(P)=\max_iPA_i,$$
the distance from $P$ to the farthest point of $S$. So the question is whether $F$ has a least value, and where.

For each $i$ let the __cell__ of $A_i$ be the set of points $P$ for which $A_i$ is a farthest point:
$$C_i=\{P:\ PA_i\ge PA_j\text{ for every }j\}.$$
Every point $P$ belongs to at least one cell, and to several when there is a tie. Each condition $PA_i^2-PA_j^2\ge0$ is linear in $P$, by {{ref:zero}} with weights $1$ and $-1$: it says that $P$ is on the side of the perpendicular bisector of $A_iA_j$ away from $A_i$, the bisector included. So each cell is an intersection of closed half-planes. It may be empty, a polygon, an unbounded region or the whole plane. On $C_i$ the function $F$ equals $PA_i$, so
$$\min F=\min_i\Bigl(\min_{P\in C_i}PA_i\Bigr),$$
provided each inner minimum exists. {{ref:fig:cells}} shows the three cells of a triangle.

{{fig:cells}}

### The least distance from a site to its cell

If every point of $S$ equals $A_i$, then $S$ is a single point and the answer is the disk of radius $0$. Otherwise $A_i$ is not in its own cell, because $A_iA_i=0<A_iA_j$ for some $j$.

Take any point $Q$ of a nonempty cell $C_i$, and walk along segment $QA_i$ toward $A_i$. Since $A_i$ is not in $C_i$, the walk leaves the cell, and at the last point $Q'$ still in the cell one of the conditions is tight: $Q'A_i=Q'A_j$ for some $j\ne i$. Otherwise all the conditions would hold with room to spare and the walk could go a little farther. The point $Q'$ is at least as close to $A_i$ as $Q$. So the least distance from $A_i$ to $C_i$ can be found on the pieces $C_i\cap\ell_{ij}$, where $\ell_{ij}$ is the perpendicular bisector of $A_iA_j$.

Each piece is the intersection of a line with closed half-planes, so it is empty, a point, a segment, a ray or the whole line. On each piece, the distance to $A_i$ is least at the perpendicular foot of $A_i$ on $\ell_{ij}$ if the foot is on the piece, and otherwise at the endpoint nearer the foot. A ray has one endpoint and the whole line has the foot itself. So each piece offers one candidate, there are finitely many candidates, and the least of them is the least distance from $A_i$ to its cell.

:::theorem exist | Existence of the smallest enclosing disk | existence theorem
Every nonempty finite set of points has a disk of least radius containing it. Its radius is the least value over $i$ of the distance from $A_i$ to its cell, and that value is found among finitely many candidates: for each $j\ne i$, the point of $C_i\cap\ell_{ij}$ nearest to $A_i$.
:::

The cells make an infinite search finite. Guessing a circumcircle checks a single candidate and does not show that any other center is worse.

{{item:e-cells}}

{{item:c-two}}

### Only one smallest disk

Suppose two disks of the same radius $r$, with different centers $P$ and $Q$, both contain $S$. Let $M$ be the midpoint of $PQ$. By {{ref:center}} with weights $\tfrac12$ and $\tfrac12$, for each point $A$ of $S$
$$AM^2=\tfrac12AP^2+\tfrac12AQ^2-\tfrac14PQ^2\le r^2-\tfrac14PQ^2.$$
So the disk with center $M$ and radius $\sqrt{r^2-\tfrac14PQ^2}<r$ also contains $S$ ({{ref:fig:lens}}).

{{fig:lens}}

:::theorem unique | Uniqueness | ; uniqueness of the smallest disk
A nonempty finite set has exactly one smallest enclosing disk.
:::

If two smallest disks had different centers, the midpoint construction would give a smaller one.

### Practice

{{item:p-cell}}

{{item:p-mid}}

{{item:p-turned}}`
    },
    "G3.10.4": {
      body: String.raw`Section 3 proves that the smallest enclosing disk exists, but running through every cell is slow. In practice we guess the disk and then prove the guess. This section says what makes a guess right: which points of the set the circle touches, and where the center sits among them.

### Contacts and the convex hull

Let a disk with center $O$ and radius $r$ contain a finite set $S$. The points of $S$ on its boundary circle are its __contacts__. The other points of $S$ are strictly inside, each with some room to spare.

:::theorem contacts | Contacts of the smallest disk | contact theorem
Let a disk with center $O$ and radius $r>0$ contain a finite set $S$, and let $T$ be its set of contacts. The disk is the smallest disk containing $S$ if and only if $O$ lies in the convex hull of $T$.
:::

__Proof.__ __If $O$ is in the hull.__ Write $O=\sum_t\lambda_tT_t$ with $\lambda_t\ge0$ and $\sum\lambda_t=1$. For any point $P$, {{ref:center}} with these weights and center $O$ gives
$$\sum_t\lambda_t\,PT_t^2=\sum_t\lambda_t\,OT_t^2+PO^2=r^2+PO^2.$$
An average of the numbers $PT_t^2$ is at most the largest of them, so some contact is at distance at least $\sqrt{r^2+PO^2}\ge r$ from $P$. Every disk containing $S$ therefore has radius at least $r$. The weights must be nonnegative for the average argument, which is where the hull is used.

__If $O$ is not in the hull.__ Let $H$ be the convex hull of $T$, a point, a segment or a polygon, and let $N$ be the point of $H$ nearest to $O$; it exists by the foot-or-endpoint argument of Section 3. For every point $X$ of $H$,
$$(X-N)\cdot(O-N)\le0,$$
because otherwise the points $N+\varepsilon(X-N)$ of $H$, for small $\varepsilon>0$, would be nearer to $O$:
$$\begin{aligned}&|O-N-\varepsilon(X-N)|^2\\&\quad=ON^2-2\varepsilon(X-N)\cdot(O-N)+\varepsilon^2XN^2\\&\quad<ON^2.\end{aligned}$$
Let $d=ON>0$ and let $e$ be the unit vector from $O$ toward $N$. For a contact $T_t$,
$$(T_t-O)\cdot e=(T_t-N)\cdot e+(N-O)\cdot e\ge0+d.$$
Move the center to $O'=O+\delta e$. Then
$$\begin{aligned}O'T_t^2&=r^2-2\delta(T_t-O)\cdot e+\delta^2\\&\le r^2-2\delta d+\delta^2<r^2\end{aligned}$$
when $0<\delta<2d$. The other points of $S$ were strictly inside, so for $\delta$ smaller than their least room to spare, they stay strictly inside by the triangle inequality. All of $S$ is then strictly inside a disk of radius $r$ centered at $O'$, and a slightly smaller disk with the same center still contains $S$. So the original disk was not the smallest ({{ref:fig:contacts}}). $\square$

{{fig:contacts}}

### At most three contacts are needed

A point of the hull of many contacts is already in the hull of three of them. Suppose $O=\sum_t\lambda_tT_t$ with more than three positive weights. Four or more points of the plane are affinely dependent: there are numbers $\mu_t$, not all $0$, with $\sum\mu_tT_t=0$ and $\sum\mu_t=0$ (G3.7.2). Then $O=\sum(\lambda_t+s\mu_t)T_t$ for every $s$, and the weights still total $1$. The $\mu_t$ add to $0$ and are not all $0$, so some are positive. Let $s$ decrease from $0$. The weights with $\mu_t>0$ decrease and the others do not, so the first weight to reach $0$ drops out while all stay nonnegative. Repeat until at most three weights are positive.

:::corollary three | One, two or three contacts | three-contact corollary
The smallest disk containing a finite set $S$ with at least two points is one of:
- the disk on a segment $AB$ as diameter, with $A$, $B$ in $S$;
- the circumcircle of three points of $S$ that form a triangle with no obtuse angle.

Conversely, such a disk is the smallest exactly when it contains $S$.
:::

__Proof.__ With two contacts in the hull, the center is on the segment between them and equidistant from both, so it is the midpoint. With three, the center is inside or on the contact triangle, and the circumcenter is inside or on a triangle exactly when no angle is obtuse (G2.8.1). The converse is the first half of {{ref:contacts}}. $\square$

So the procedure is: guess the contacts, check that the center is in their hull, and check that every other point is inside.

An obtuse triangle is never its own answer: its circumcenter is outside it, and the disk on the longest side contains the third vertex because the angle there is obtuse. An acute triangle's smallest disk is its circumcircle. That is what went wrong with the first guess in {{ref:c-open}}.

{{item:e-contact}}

{{item:c-three}}

{{item:e-hmmt17}}

### Practice

{{item:p-ahsme72}}

{{item:p-lehigh08}}

{{item:p-pilot}}`
    },
    "G3.10.5": {
      body: String.raw`The reverse question asks for the largest disk inside a figure. Each side of a polygon is a constraint on the center, and the active constraints are the sides the best disk touches. Weights again turn a few active constraints into a bound.

### Shifting the sides inward

Write a convex polygon $K$ as the set of points $X$ with
$$n_i\cdot X\le c_i\qquad(i=1,\dots,m),$$
one inequality for each side, where $n_i$ is the outward unit normal of side $i$. A disk with center $X$ and radius $r$ lies in the half-plane $n_i\cdot X\le c_i$ exactly when its farthest point in the direction $n_i$ does, and that point is $X+rn_i$. So the disk lies in $K$ exactly when
$$n_i\cdot X+r\le c_i\qquad\text{for every }i.$$
Each side moves inward by $r$, and the possible centers form a smaller polygon, the inward shift of $K$ by $r$ ({{ref:fig:shift}}). As $r$ grows it shrinks, and the largest $r$ is the last one for which it is nonempty.

{{fig:shift}}

{{item:c-shift}}

### A bound from weights

:::theorem weights | Bounds from canceling normals | weight bound
Let $K$ be the convex polygon $n_i\cdot X\le c_i$ with outward unit normals $n_i$, and let $\lambda_i\ge0$, not all $0$, satisfy $\sum_i\lambda_in_i=0$. Every disk inside $K$ has radius
$$r\le\frac{\sum_i\lambda_ic_i}{\sum_i\lambda_i}.$$
Equality holds for a disk exactly when its center satisfies $n_i\cdot X+r=c_i$ for every $i$ with $\lambda_i>0$.
:::

__Proof.__ Multiply the shifted inequality for side $i$ by $\lambda_i\ge0$ and add. The terms in $X$ add to $\bigl(\sum\lambda_in_i\bigr)\cdot X=0$, leaving $r\sum\lambda_i\le\sum\lambda_ic_i$. Equality needs every weighted inequality to be tight. $\square$

To use the theorem, find weights on the sides the best disk should touch, and then exhibit a center that touches them and satisfies the others, the unused sides, with room to spare or exactly.

For a polygon with side lengths $\ell_i$, the weights $\lambda_i=\ell_i$ always work. The vector $\ell_in_i$ is the edge vector of side $i$ turned through $90^\circ$, and the edge vectors of a closed polygon add to $0$ (G3.5.6). With the origin inside $K$, $c_i$ is the distance from the origin to side $i$, so $\sum\ell_ic_i$ is twice the area. The bound is
$$r\le\frac{2\cdot\text{area}}{\text{perimeter}},$$
attained exactly when some point is at distance $r$ from every side, that is, when the polygon has an incircle. A triangle always does. Other polygons need other weights.

{{item:e-aime18}}

### A unique center or a segment of centers

In {{ref:e-aime18}} the two active sides are parallel. Their normals cancel on their own, so the bound needs no other side, and every center on the middle line of the strip between them works as long as the other four sides are not violated. Such a center is not unique. When the active normals point in three directions, the tight equations fix the center. Changing the polygon can switch from one case to the other.

{{item:e-clip}}

### Practice

{{item:p-hmmt00}}

{{item:p-hmmt98}}

{{item:p-clip8}}`
    },
    "G3.10.6": {
      body: String.raw`A container with parallel sides measures a figure in one direction at a time. This section turns that measurement into a function of the direction and then rotates the container.

### Width in a direction

For a unit vector $u$, the __width__ of a bounded figure $F$ in the direction $u$ is
$$w_F(u)=\max_{X\in F}u\cdot X-\min_{X\in F}u\cdot X,$$
the length of the shadow of $F$ on a line parallel to $u$. For a polygon the maximum and minimum are taken at vertices, by {{ref:zero}}. For a triangle the extreme vertices are the ends of a side, so its width is the longest shadow of a side. For a square of side $s$ whose sides make an angle $\psi$ with $u$, the width is $s(|\cos\psi|+|\sin\psi|)$.

{{fig:width}}

{{item:c-width}}

:::theorem fits | Fitting in a rectangle | rectangle fitting test
Let $u$ and $u^\perp$ be perpendicular unit vectors. A figure $F$ can be translated into a rectangle of side $a$ parallel to $u$ and side $b$ parallel to $u^\perp$ if and only if $w_F(u)\le a$ and $w_F(u^\perp)\le b$.
:::

__Proof.__ In coordinates along $u$ and $u^\perp$, the rectangle is a product of two intervals of lengths $a$ and $b$, and a translation shifts the two coordinates independently. So the shadow of $F$ on each axis can be moved into its interval separately, and that is possible exactly when each shadow is short enough. The two spans are attained at the same time because they are controlled by different coordinates ({{ref:fig:width}}). $\square$

For a container that is not a rectangle, the same idea works when both figures have a center of symmetry. A convex polygon with opposite sides parallel and a center of symmetry $O$ is an intersection of strips $|n_i\cdot(X-O)|\le h_i$.

:::theorem slabs | Fitting in symmetric strips | strip fitting test
Let $K$ be the intersection of strips $|n_i\cdot(X-O)|\le h_i$, and let $F$ be a figure with a center of symmetry. Then $F$ can be translated into $K$ if and only if $w_F(n_i)\le2h_i$ for every $i$.
:::

__Proof.__ If $F$ fits, its shadow on each $n_i$ fits inside the shadow of $K$, of length $2h_i$. Conversely, move the center of $F$ to $O$. By symmetry the shadow of $F$ on $n_i$ is centered at the shadow of $O$, so it reaches only $\tfrac12w_F(n_i)\le h_i$ on each side, and $F$ lies in every strip. $\square$

### Rotating the container

The smallest square that contains $F$ is found by turning the square. With $u_\theta=(\cos\theta,\sin\theta)$, a square of side $s$ in the orientation $\theta$ can contain $F$ exactly when $s\ge\max\bigl(w_F(u_\theta),w_F(u_\theta^\perp)\bigr)$, so the least side is
$$\min_\theta\max\bigl(w_F(u_\theta),\,w_F(u_\theta^\perp)\bigr).$$

The width of a polygon is a simple function of $\theta$ in pieces. On an interval of $\theta$ where the same two vertices $V$, $W$ give the largest and smallest projections, $w_F(u_\theta)=(V-W)\cdot u_\theta=|VW|\cos(\theta-\varphi)$, where $\varphi$ is the direction from $W$ to $V$. The pieces change where a support vertex changes. On a piece, $\cos(\theta-\varphi)$ increases up to $\theta=\varphi$ and then decreases, so it is least at an end of the piece. The larger of two spans changes from one to the other where they are equal. So the minimum of the larger span is found among the ends of the pieces and the angles where the two spans cross. Neither the flush position nor the diagonal one is right in general.

{{item:e-two}}

{{item:e-aime97}}

### Practice

{{item:p-rect52}}

{{item:p-345}}

{{item:p-hex}}`
    },
    "G3.10.7": {
      body: String.raw`An area problem with moving vertices has too many positions to compare directly. The way through is to move one vertex at a time, and the reason that works is that area depends on each vertex in the simplest possible way.

### Area is affine in each vertex

Write $[XYZ]$ for the signed area of triangle $XYZ$, positive when $X$, $Y$, $Z$ are counterclockwise (G2.13.4). With $Y$ and $Z$ fixed,
$$\begin{aligned}[XYZ]&=\tfrac12\,(Y-X)\times(Z-X)\\&=\tfrac12\bigl(Y\times Z+X\times(Y-Z)\bigr)\end{aligned}$$
is a constant plus a linear function of $X$, where $\times$ is the two-dimensional cross product. Such a function is __affine__. If $X=\sum\mu_kV_k$ with $\mu_k\ge0$ and $\sum\mu_k=1$, then $[XYZ]=\sum\mu_k[V_kYZ]$, the same convex combination of the values at the $V_k$ (G3.7.2 says the same in barycentric form).

:::lemma affine | One moving vertex | one-vertex lemma
Fix $Y$ and $Z$, and let $X$ be a convex combination of points $V_1,\dots,V_m$. Then
$$|[XYZ]|\le\max_k|[V_kYZ]|.$$
:::

__Proof.__ A convex combination of numbers lies between the least and the greatest of them, so its absolute value is at most the largest absolute value. $\square$

On a segment this says that the area is largest at an endpoint unless it is constant along the segment, which happens when the segment is parallel to $YZ$ ({{ref:fig:affine}}).

{{fig:affine}}

{{item:c-affine}}

### Pushing vertices to corners

:::theorem corners | Largest inscribed triangle | vertex theorem
Among the triangles whose vertices lie in a convex polygon $K$, a largest one has all three vertices at vertices of $K$.
:::

__Proof.__ Every point of $K$ is a convex combination of the vertices of $K$: split $K$ into triangles from one vertex, and use the nonnegative barycentric weights of the triangle containing the point (G3.7.2). Start with any triangle $XYZ$ in $K$. By {{ref:affine}}, $X$ can be replaced by a vertex of $K$ without decreasing $|[XYZ]|$; then $Y$, with the new $X$ fixed; then $Z$. The area never decreases, so the best of the finitely many triangles on vertices of $K$ is at least as large as every triangle in $K$, and it is the largest. $\square$

When two vertices tie, or the area is constant along a side of $K$, either choice works, and the largest triangle need not be unique.

{{item:e-pent}}

### Restricted regions: two kinds of bounds

When each vertex has its own region, such as its own circle, the same idea gives a necessary condition: with the other two vertices fixed, each vertex must be at a point of its region farthest from the line through them. That is a __height bound__, and it locates the optimum. A __product bound__ multiplies separate estimates, such as $\tfrac12ab\sin C\le\tfrac12ab$. It is true, but it is sharp only if all its equality conditions can hold at once, and that has to be checked.

{{item:e-hmmt10}}

{{item:c-prod}}

### Practice

{{item:p-hexarea}}

{{item:p-hmmt17n}}

{{item:p-bmt15}}

{{item:p-umd06}}`
    },
    "G3.10.8": {
      body: String.raw`Some optimization problems fix symmetric combinations of three lengths, such as $xy+yz+zx$ and $xyz$, and ask for the extreme value of a third, such as $x+y+z$. Then the three lengths are the roots of one cubic, and the question is which cubics in a family have three positive roots.

### The cubic

Let $x$, $y$, $z>0$ with $xy+yz+zx=q$ and $xyz=p$ fixed, and let $s=x+y+z$. By the relations between roots and coefficients (A2.13.1),
$$f_s(t)=t^3-st^2+qt-p=(t-x)(t-y)(t-z).$$
Changing $s$ changes $f_s(t)$ by a multiple of $t^2$, and we ask for which $s$ the cubic $f_s$ has three positive roots.

### Sign changes

:::lemma sign | Sign change | sign-change lemma
If a polynomial $g$ has $g(a)<0<g(b)$, then $g$ has a root strictly between $a$ and $b$.
:::

__Proof.__ On a bounded interval $|t|,|t'|\le T$ we have $|t^k-t'^k|\le kT^{k-1}|t-t'|$, from $t^k-t'^k=(t-t')(t^{k-1}+\dots+t'^{k-1})$. So $|g(t)-g(t')|\le M|t-t'|$ for a constant $M$. Halve the interval $[a,b]$ and keep a half whose endpoints still give opposite signs, or stop if the midpoint is a root. The kept intervals are nested and their lengths halve, so they close in on one number $c$. If $g(c)>0$, every $t$ within $g(c)/M$ of $c$ has $g(t)>0$, but a kept interval that short contains a point where $g<0$. If $g(c)<0$, the same argument with the other sign applies. So $g(c)=0$, and $c$ is not $a$ or $b$. $\square$

### Three distinct roots survive a small change

:::theorem split | Distinct roots survive | perturbation theorem
If $f_s$ has three distinct positive roots, then so does $f_{s'}$ for every $s'$ close enough to $s$. Consequently, if the largest or least value of $s$ over the admissible triples is attained, two of the three lengths are equal there.
:::

__Proof.__ Let the roots be $0<x<y<z$, and choose points $a_0<x<a_1<y<a_2<z<a_3$ with $a_0>0$. Since $f_s=(t-x)(t-y)(t-z)$, its signs at these points are $-,+,-,+$. Now
$$f_{s'}(t)=f_s(t)-(s'-s)t^2,$$
and at the four points the change is at most $|s'-s|a_3^2$ in size. If that is less than the smallest $|f_s(a_k)|$, the signs at all four points survive, and {{ref:sign}} gives a root of $f_{s'}$ in each of the three intervals between them: three distinct positive roots. These roots are positive lengths with the same $q$ and $p$ and sum $s'$, so $s'$ is admissible. Thus with distinct lengths, $s$ can be raised and lowered, and it is neither the largest nor the least. $\square$

The theorem only finds candidates. It assumes that an extreme value is attained, and it says nothing about which repeated root is right. The proof of optimality is a separate step: write $f_s$ at the candidate as a perfect square times a linear factor, and read off what happens for a larger $s$.

{{item:e-aime24}}

{{item:c-repeat}}

### Extra constraints

A problem may add a constraint, such as an upper bound on each length. The perturbation theorem assumes that small changes keep the triple admissible, so with an active extra constraint the extreme triple need not have a repeated root. Test the unconstrained candidate first. If it violates the constraint, the constraint is active at the optimum, and evaluating the cubic at the boundary value gives the certificate.

{{item:e-cap}}

### When the extreme shape is excluded

If the problem excludes the shape that attains the bound, such as three different edges, the bound may still be the least upper bound, approached but never reached. Then the answer to a question about a maximum changes, but the answer to a question about a least container does not.

{{item:c-excl}}

### Practice

{{item:p-box}}

{{item:p-bmt18}}

{{item:p-boxvol}}`
    },
    "G3.10.9": {
      body: String.raw`The problems of this section do not announce their method. Each one has a parameter, and the extreme value can come from different regimes on different intervals of the parameter. The work is the same in every case:
- list the regimes and the interval of the parameter on which each one applies;
- in each regime find the candidate and check that it lies in its own interval;
- prove the bound with a certificate and exhibit a witness, or, if the extreme value is approached but not attained, give a family that approaches it and a reason no admissible figure reaches it.

The last case comes from a strict inequality. A closed condition such as $x\le\tfrac12$ keeps its endpoint, and $x<\tfrac12$ loses it. Changing one inequality from closed to strict can turn a maximum into a least upper bound.

{{item:e-hmmt19}}

{{item:e-regime}}

{{item:c-strict}}

### Practice

{{item:p-regime}}

{{item:p-mbmt}}

{{item:p-hmmt23}}

{{item:p-hmmt17f}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- With total weight $w\ne0$, a weighted sum of squared distances equals a constant plus $w\,PG^2$, so it is optimized at the admissible point nearest to, or farthest from, the weighted center. With total weight $0$ it is linear ({{ref:center}}, {{ref:zero}}).
- Positive weights times unit vectors that add to $0$ certify the minimum of a weighted sum of distances, and a site is the minimizer when the other weighted unit vectors add to at most its weight. For three equal weights the threshold is $120^\circ$, and $(x+y+z)^2=\tfrac12(a^2+b^2+c^2)+2\sqrt3K$ ({{ref:balance}}, {{ref:site}}, {{ref:threshold}}).
- A finite set has exactly one smallest enclosing disk, found among finitely many candidates by the farthest-point cells ({{ref:exist}}, {{ref:unique}}).
- An enclosing disk is the smallest exactly when its center lies in the convex hull of its contacts, and two or three contacts suffice ({{ref:contacts}}, {{ref:three}}).
- A disk in a polygon obeys $r\le\sum\lambda_ic_i/\sum\lambda_i$ whenever $\sum\lambda_in_i=0$, and side lengths are always such weights ({{ref:weights}}).
- A figure fits in a rectangle exactly when its two spans fit, and a symmetric figure fits in symmetric strips exactly when its widths do. The least enclosing square is found at the ends of the pieces and where spans cross ({{ref:fits}}, {{ref:slabs}}).
- A largest triangle in a convex polygon has its vertices at vertices of the polygon ({{ref:affine}}, {{ref:corners}}).
- An attained extreme of $x+y+z$ with $xy+yz+zx$ and $xyz$ fixed has a repeated root, and factoring at the candidate proves it ({{ref:sign}}, {{ref:split}}).

### Signals to look for

- A sum of squared distances, possibly with negative weights: find the weighted center.
- A sum of plain distances with weights: guess the point, then check that the weighted unit vectors balance, or test the heaviest site.
- A smallest disk, circle or sphere containing given points: guess the contacts and check that the center is in their hull.
- A largest circle in a polygon: find the sides it touches and weights on them whose normals cancel.
- A figure inside a rectangle or a symmetric polygon: compare widths.
- Several vertices moving at once: move one at a time.
- Fixed symmetric functions of three lengths: look for a repeated root, then factor.
- An open condition, or a shape the problem excludes: check whether the bound is attained.

### Where this goes next

Chapter G3.11 proves bounds for solids with supporting planes and checks first that a proposed solid exists, and Section G3.11.7 reuses the repeated-root argument for boxes. Chapter G3.12 mixes these bounds with the other methods of the volume.

### Reference cards

- [[leibniz-formula]] Squared distances from a weighted center.
- [[fermat-point]] The point that sees the sides at $120^\circ$.
- [[vector-projection]] Projections and the projection inequality.
- [[bound-and-construct]] A bound together with a construction that attains it.
- [[extremal-principle]] Arguing from an extreme configuration.
- [[inradius-area]] The inradius from area and perimeter.
- [[vietas-general]] Roots and coefficients of a cubic.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`What is the radius of the smallest disk that contains a triangle with sides $4$, $5$ and $8$?`,
      choices: [String.raw`$4$`, String.raw`$\dfrac{160}{\sqrt{1{,}071}}$, the circumradius`, String.raw`$\dfrac8{\sqrt3}$`, String.raw`$5$`],
      solution: String.raw`Any disk containing the ends of the side of length $8$ has diameter at least $8$, so its radius is at least $4$ ({{ref:fig:c-open}}). The disk with that side as diameter has radius exactly $4$, and it contains the third vertex because $4^2+5^2<8^2$ makes the angle there obtuse, so the vertex lies inside the circle on that diameter. The answer is $4$. The circumradius is $\dfrac{abc}{4K}=\dfrac{160}{\sqrt{1{,}071}}\approx4.89$, larger, because the circumcircle passes through a vertex that did not need to be on the boundary.

{{fig:c-open}}`
    },
    "c-zero": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`$ABCD$ is a rectangle and $P$ is any point. What can be said about $PA^2-PB^2+PC^2-PD^2$?`,
      choices: [String.raw`It is least at the center of the rectangle.`, String.raw`It is $0$ for every $P$.`, String.raw`It is least at a vertex.`, String.raw`It depends on $P$ only through the distance from $P$ to the center.`],
      solution: String.raw`The weights $1,-1,1,-1$ total $0$, so by {{ref:zero}} the expression is a constant plus $-2P\cdot v$ with $v=A-B+C-D$ ({{ref:fig:c-zero}}). The diagonals of a rectangle bisect each other, so $A+C=B+D$ and $v=0$. The expression is constant, and at $P=A$ it is $-AB^2+AC^2-AD^2=0$.

{{fig:c-zero}}`
    },
    "e-smt14": {
      kind: "example",
      slug: "2014-smt-geometry-4",
      title: String.raw`The centroid of a right triangle`,
      solution: String.raw`A sum of squared distances with equal weights is the signal for {{ref:center}}. The weights total $3$ and the weighted center is the centroid $G$, so
$$\begin{aligned}AX^2+BX^2+CX^2&=GA^2+GB^2+GC^2\\&\quad+3\,GX^2.\end{aligned}$$
The centroid is inside the triangle, so the least value over points of the triangle is at $X=G$ ({{ref:fig:smt14}}). By the zero-sum identity with weights $\tfrac13$,
$$\begin{aligned}GA^2+GB^2+GC^2&=\tfrac13\bigl(AB^2+BC^2+CA^2\bigr)\\&=\tfrac13(9+16+25)=\boxed{\tfrac{50}3}.\end{aligned}$$

__Check in coordinates.__ The angle at $B$ is right since $9+16=25$. With $B=(0,0)$, $A=(0,3)$, $C=(4,0)$ the sum is $3x^2+3y^2-8x-6y+25$, which is least at $\bigl(\tfrac43,1\bigr)$, the centroid, with value $25-\tfrac{16}3-3=\tfrac{50}3$.

{{fig:smt14}}`
    },
    "e-seg": {
      kind: "example",
      problem: String.raw`Let $A=(0,0)$ and $B=(6,0)$, and let $P$ range over the segment $AB$. Find the least value of
- $f(P)=2PA^2-PB^2$;
- $g(P)=PA^2-3PB^2$.`,
      title: String.raw`Weights of mixed sign on a segment`,
      solution: String.raw`With weights $\alpha$ on $A$ and $\beta$ on $B$ there are four cases, and {{ref:center}} or {{ref:zero}} settles each one.

| Weights | Weighted center | Least value on the segment |
| --- | --- | --- |
| $\alpha,\beta\ge0$, not both $0$ | on the segment | at $G$ |
| opposite signs, $\alpha+\beta>0$ | outside, beyond the heavier end | at the nearer endpoint |
| $\alpha+\beta<0$ | outside | at the endpoint farther from $G$ |
| $\alpha+\beta=0$ | none | at an endpoint, by linearity |

For $f$ the total is $1$ and $G=2A-B=(-6,0)$, beyond $A$. The nearest point of the segment to $G$ is $A$, so the least value is $f(A)=0-36=\boxed{-36}$.

For $g$ the total is $-2$ and $G=\dfrac{A-3B}{-2}=(9,0)$, beyond $B$. With a negative total the least value is at the point farthest from $G$, which is $A$: $g(A)=0-108=\boxed{-108}$ ({{ref:fig:seg}}).

The tempting error is to put $P=G$: the weighted center is not on the segment in either case.

__Check.__ On the segment, $f=x^2+12x-36$ and $g=-2x^2+36x-108$ for $P=(x,0)$, $0\le x\le6$. The first increases on $[0,6]$, and the second has values $-108$ and $36$ at the ends and is larger in between.

{{fig:seg}}`
    },
    "c-unsq": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`The vectors from the centroid $G$ of a triangle to its vertices add to $0$. Why does that not make $G$ the minimizer of $PA+PB+PC$?`,
      choices: [String.raw`It does make $G$ the minimizer.`, String.raw`For unsquared distances what must balance is the unit vectors toward the vertices, not the vectors themselves.`, String.raw`The minimizer of $PA+PB+PC$ is always a vertex.`, String.raw`$PA+PB+PC$ has no least value.`],
      solution: String.raw`For squared distances the cross terms are $2(P-G)\cdot\sum\alpha_i(G-A_i)$, which vanish when the vectors $A_i-G$ balance ({{ref:fig:c-unsq}}). A plain distance has no such expansion. Section 2 shows that the condition for $PA+PB+PC$ is that the unit vectors from $P$ toward the vertices balance, and at the centroid they usually do not. In the $3$-$4$-$5$ right triangle the centroid gives about $6.92$, while the balancing point gives about $6.77$.

{{fig:c-unsq}}`
    },
    "p-feas": {
      kind: "practice",
      answer: "63",
      problem: String.raw`Let $A=(0,0)$ and $B=(6,0)$. Find the least value of $2PA^2+PB^2$ over the points $P$ of the segment from $(4,3)$ to $(7,3)$.`,
      solution: String.raw`The weights total $3$ and the weighted center is $G=\tfrac13(2A+B)=(2,0)$. By {{ref:center}},
$$\begin{aligned}2PA^2+PB^2&=2\cdot GA^2+GB^2+3\,PG^2\\&=8+16+3\,PG^2.\end{aligned}$$
The foot of $G$ on the line $y=3$ is $(2,3)$, which is not on the segment, so the nearest point of the segment is the endpoint $(4,3)$, with $PG^2=4+9=13$ ({{ref:fig:feas}}). The least value is $24+39=\boxed{63}$. Check: at $(4,3)$, $2\cdot25+13=63$.

{{fig:feas}}`
    },
    "p-negw": {
      kind: "practice",
      answer: "-7-2sqrt(10)",
      problem: String.raw`Let $A=(0,0)$ and $B=(3,0)$. Find the least value of $2PA^2-PB^2$ over the points $P$ of the disk of radius $1$ centered at $(0,1)$.`,
      solution: String.raw`The weights total $1$, so the weighted center is $G=2A-B=(-3,0)$, and by {{ref:center}}
$$2PA^2-PB^2=2\cdot9-36+PG^2=-18+PG^2.$$
The center $(0,1)$ of the disk is at distance $\sqrt{10}>1$ from $G$, so the nearest point of the disk to $G$ is on the segment from $G$ to the center, at distance $\sqrt{10}-1$ from $G$ ({{ref:fig:negw}}). The least value is
$$-18+(\sqrt{10}-1)^2=\boxed{-7-2\sqrt{10}}.$$

{{fig:negw}}`
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-geometry-1",
      answer: "12/5",
      solution: String.raw`The angle at $C$ is right, and the area is $6$. Splitting the triangle at $P$ into three triangles on the sides gives
$$3D_a+4D_b+5D_c=2\cdot6=12.$$
Each distance to a side is a linear function of $P$ inside the triangle, so $D_a+D_b+D_c$ is linear there, and a linear function on a triangle is least at a vertex, for the reason given after {{ref:zero}} ({{ref:fig:perp}}). At $A$ the sum is the distance to $BC$, which is $CA=4$. At $B$ it is $CB=3$. At $C$ it is the altitude to $AB$, which is $\tfrac{12}5$. The least value is $\boxed{\tfrac{12}5}$.

{{fig:perp}}`
    },
    "p-aime12": {
      kind: "practice",
      slug: "2012-aime-i-14",
      answer: "375",
      hints: [String.raw`Where is the centroid of the three points?`],
      solution: String.raw`The polynomial has no $z^2$ term, so $a+b+c=0$: the centroid of the three points is the origin. The weighted-center identity at $P=0$, with weights $1$, gives
$$\begin{aligned}&|a|^2+|b|^2+|c|^2\\&\quad=\tfrac13\bigl(|a-b|^2+|b-c|^2+|c-a|^2\bigr).\end{aligned}$$
The triangle has a right angle, so the squares of its legs add to $h^2$, and the three squared sides add to $2h^2$ ({{ref:fig:aime12}}). So $250=\tfrac23h^2$ and $h^2=\boxed{375}$.

{{fig:aime12}}`
    },
    "e-hmmt13": {
      kind: "example",
      slug: "2013-hmmt-november-theme-5",
      title: String.raw`One heavy site`,
      solution: String.raw`The weights $1$, $5$, $4$ are not equal, so no rotation trick applies. The signal is that one weight is as large as the other two together. Test the site $B$ with {{ref:site}}: the other weighted unit vectors are $1\cdot u_A+4\cdot u_C$, and by the triangle inequality
$$|u_A+4u_C|\le1+4=5=w_B.$$
So $B$ is a minimizer, and the least total distance is $1\cdot BA+4\cdot BC=13+56=\boxed{69}$ ({{ref:fig:hmmt13}}).

The inequality is strict because $u_A\ne u_C$, so any other point is strictly worse: the proof of {{ref:site}} gives at least $(5-|u_A+4u_C|)\,|X-B|>0$ extra. The tempting route is to look for a point that sees the sides at $120^\circ$, but that condition belongs to equal weights.

{{fig:hmmt13}}`
    },
    "e-fermat": {
      kind: "example",
      problem: String.raw`Triangle $ABC$ has $AB=5$, $BC=7$ and $CA=8$. Find the least value of $PA+PB+PC$.`,
      title: String.raw`The Fermat point of a $5$-$7$-$8$ triangle`,
      solution: String.raw`Equal weights point to {{ref:threshold}}, and the first question is whether some angle is at least $120^\circ$. The largest angle is at $B$, opposite the side $8$, with $\cos B=\dfrac{25+49-64}{70}=\dfrac17>0$. Every angle is less than $120^\circ$, so the minimizer is the interior point $F$ that sees each side at $120^\circ$ ({{ref:fig:fermat}}).

The angle at $A$ satisfies $\cos A=\dfrac{25+64-49}{80}=\dfrac12$, so $A=60^\circ$ and the area is $K=\tfrac12\cdot5\cdot8\sin60^\circ=10\sqrt3$. By the formula of Section G3.10.2,
$$\begin{aligned}(FA+FB+FC)^2&=\frac{25+49+64}2+2\sqrt3\cdot10\sqrt3\\&=69+60=129.\end{aligned}$$
The least value is $\boxed{\sqrt{129}}$.

__Check.__ The products also follow: $xy+yz+zx=\dfrac{4K}{\sqrt3}=40$. Solving the three laws of cosines numerically gives $x\approx3.52$, $y\approx2.20$, $z\approx5.63$, which add to $11.36\approx\sqrt{129}$, and $xy+yz+zx\approx40$.

{{fig:fermat}}`
    },
    "c-120": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In which triangle is $PA+PB+PC$ least at a vertex?`,
      choices: [String.raw`Sides $3,3,5$`, String.raw`Sides $4,4,7$`, String.raw`Sides $5,6,9$`, String.raw`Sides $3,4,6$`],
      solution: String.raw`By {{ref:threshold}} the largest angle must be at least $120^\circ$, that is, its cosine at most $-\tfrac12$. The four cosines are $-\tfrac7{18}$, $-\tfrac{17}{32}$, $-\tfrac13$ and $-\tfrac{11}{24}$. Only $-\tfrac{17}{32}$ is below $-\tfrac12$. All four triangles are obtuse, so an obtuse angle alone is not enough.`
    },
    "c-proj": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`$ABCD$ is a unit square with $AB$ at the bottom, and $e$ is the upward unit vector. A student writes $PA\ge(A-P)\cdot(-e)$, $PB\ge(B-P)\cdot(-e)$, $PC\ge(C-P)\cdot e$, $PD\ge(D-P)\cdot e$ and adds, to get $PA+PB+PC+PD\ge2$ for every $P$. What is right?`,
      choices: [String.raw`The bound is false.`, String.raw`The bound is true but never attained; the least value is $2\sqrt2$.`, String.raw`The bound is attained at the center.`, String.raw`The bound holds only for $P$ inside the square.`],
      solution: String.raw`The vectors $-e,-e,e,e$ add to $0$, so the terms in $P$ cancel and the sum is $(C+D-A-B)\cdot e=2$ ({{ref:fig:c-proj}}). The bound is true for every $P$. Equality would need $A-P$ and $B-P$ to point straight down and $C-P$, $D-P$ straight up, so all four vertices would be on one vertical line. With unit vectors from the center toward the vertices instead, opposite vectors cancel, and {{ref:balance}} gives the least value $AC+BD=2\sqrt2$.

{{fig:c-proj}}`
    },
    "p-120": {
      kind: "practice",
      answer: "8",
      problem: String.raw`Triangle $ABC$ has sides $3$, $5$ and $7$. Find the least value of $PA+PB+PC$.`,
      solution: String.raw`The angle opposite the side $7$ has cosine $\dfrac{9+25-49}{30}=-\dfrac12$, so it is $120^\circ$. By {{ref:threshold}} its vertex is the minimizer, and the least value is the sum of the two sides at that vertex, $3+5=\boxed8$ ({{ref:fig:p120}}). The $120^\circ$ case is the boundary of the threshold, where the site test holds with equality.

{{fig:p120}}`
    },
    "p-site": {
      kind: "practice",
      answer: "17",
      problem: String.raw`In triangle $ABC$, $\angle C=90^\circ$, $CA=4$ and $CB=3$. Find the least value of $2PA+3PB+4PC$.`,
      solution: String.raw`Test the heaviest site $C$. The unit vectors from $C$ toward $A$ and $B$ are perpendicular, so $|2u_A+3u_B|=\sqrt{4+9}=\sqrt{13}<4$. By {{ref:site}}, $C$ is the minimizer, and the least value is $2\cdot4+3\cdot3=\boxed{17}$ ({{ref:fig:psite}}).

{{fig:psite}}`
    },
    "p-weighted": {
      kind: "practice",
      answer: "49",
      problem: String.raw`Let $A=(4,0)$, $B=(0,3)$ and $C=(-3,-4)$. Find the least value of $3PA+4PB+5PC$.`,
      hints: [String.raw`What are the unit vectors from the origin toward the three points?`],
      solution: String.raw`From the origin $O$ the unit vectors toward $A$, $B$, $C$ are $(1,0)$, $(0,1)$ and $\left(-\tfrac35,-\tfrac45\right)$, and
$$3(1,0)+4(0,1)+5\left(-\tfrac35,-\tfrac45\right)=(0,0).$$
By {{ref:balance}}, $O$ is the minimizer, and the least value is $3\cdot4+4\cdot3+5\cdot5=\boxed{49}$ ({{ref:fig:weighted}}). The balance fixes the angles at the minimizer: $\angle AOB=90^\circ$ because $|3u_A+4u_B|=5$, which is the $3$-$4$-$5$ triangle of the weights.

{{fig:weighted}}`
    },
    "e-cells": {
      kind: "example",
      problem: String.raw`Find the smallest disk containing $A=(-2,0)$, $B=(2,0)$ and $C=(0,1)$ by the method of {{ref:exist}}.`,
      title: String.raw`Three cells`,
      solution: String.raw`__The cells.__ $PA^2-PB^2=8x$, $PA^2-PC^2=4x+2y+3$ and $PB^2-PC^2=-4x+2y+3$ for $P=(x,y)$. So
$$\begin{aligned}C_A&=\{x\ge0,\ 4x+2y+3\ge0\},\\C_B&=\{x\le0,\ -4x+2y+3\ge0\},\end{aligned}$$
and $C_C=\{4x+2y+3\le0,\ -4x+2y+3\le0\}$, the region below the corner $\bigl(0,-\tfrac32\bigr)$ ({{ref:fig:cells}}).

__The cell of $A$.__ Its boundary pieces are the ray $x=0$, $y\ge-\tfrac32$, and the ray of $4x+2y+3=0$ with $x\ge0$. The foot of $A$ on $x=0$ is $(0,0)$, which is on the first ray, at distance $2$. The foot of $A$ on $4x+2y+3=0$ is $\bigl(-1,\tfrac12\bigr)$, not on the second ray, so the candidate there is its endpoint $\bigl(0,-\tfrac32\bigr)$, at distance $\tfrac52$. The least distance from $A$ to its cell is $2$. By symmetry the same holds for $B$.

__The cell of $C$.__ Both feet of $C$ on the boundary lines, $\bigl(\mp1,\tfrac12\bigr)$, miss the pieces, so the only candidate is the corner $\bigl(0,-\tfrac32\bigr)$, at distance $\tfrac52$.

__The answer.__ The least of the cell minima is $2$, at $(0,0)$: the disk of radius $\boxed2$ on $AB$ as diameter. The corner $\bigl(0,-\tfrac32\bigr)$ is the circumcenter, where all three distances are $\tfrac52$. The circumcircle is a candidate the cells consider and reject.`
    },
    "c-two": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For a set of two points $A\ne B$, what is the cell of $A$?`,
      choices: [String.raw`The disk on $AB$ as diameter`, String.raw`The closed half-plane on $B$'s side of the perpendicular bisector of $AB$`, String.raw`The closed half-plane on $A$'s side of the perpendicular bisector`, String.raw`The segment $AB$`],
      solution: String.raw`The cell of $A$ is where $PA\ge PB$, the side of the perpendicular bisector away from $A$, bisector included ({{ref:fig:c-two}}). Its boundary is a whole line, and the nearest point of it to $A$ is the foot, the midpoint of $AB$. So the smallest disk containing two points is the disk on them as diameter.

{{fig:c-two}}`
    },
    "p-cell": {
      kind: "practice",
      answer: "sqrt(5)",
      problem: String.raw`Let $O=(0,0)$, $A=(4,0)$ and $B=(0,2)$. Find the cell of each point, the least distance from each point to its cell, and so the radius of the smallest disk containing the three points.`,
      solution: String.raw`$PO^2-PA^2=8x-16$ and $PO^2-PB^2=4y-4$, so the cell of $O$ is $\{x\ge2,\ y\ge1\}$, a quarter-plane with corner $(2,1)$. The feet of $O$ on its two boundary lines are $(2,0)$ and $(0,1)$, neither on the pieces, so the nearest point is the corner, at distance $\sqrt5$ ({{ref:fig:pcell}}).

$PA^2-PB^2=-8x+4y+12$, so the cell of $A$ is $\{x\le2,\ 2x-y\le3\}$. The foot of $A$ on $x=2$ is $(2,0)$, which fails $2x-y\le3$. The foot on $2x-y=3$ is $(2,1)$, which is in the cell. Both pieces give $(2,1)$, at distance $\sqrt5$. In the same way the cell of $B$ is $\{y\le1,\ 2x-y\ge3\}$, and its nearest point to $B$ is again $(2,1)$, at distance $\sqrt5$.

The radius is $\boxed{\sqrt5}$, with center $(2,1)$, the midpoint of the hypotenuse $AB$.

{{fig:pcell}}`
    },
    "p-turned": {
      kind: "practice",
      proof: true,
      problem: String.raw`A finite set $S$ of at least two points is carried to itself by a turn of $72^\circ$ about a point $O$. Prove that $O$ is the center of the smallest disk containing $S$.`,
      solution: String.raw`By {{ref:exist}} there is a smallest disk $D$ that contains $S$. Let $Q$ be its center and $r$ its radius.

Turn the disk by $72^\circ$ about $O$. The image $D'$ is a disk of the same radius $r$. It contains the image of $S$, and that is $S$ itself. So $D'$ is also a smallest disk containing $S$. By {{ref:unique}} there is only one, so $D'=D$, and the two disks have the same center.

The center of $D'$ is the image of $Q$. So the turn leaves $Q$ in place. A turn by $72^\circ$ moves every point except its center $O$, and therefore $Q=O$. $\square$

The proof used only that the motion keeps $S$, keeps radii, and fixes a single point. A reflection that keeps $S$ fixes a whole line, and the same argument shows only that the center is on that line.`
    },
    "p-mid": {
      kind: "practice",
      answer: "4",
      problem: String.raw`Disks of radius $5$ centered at $P$ and $Q$, with $PQ=6$, both contain a finite set $S$. What is the smallest radius of a disk centered at the midpoint of $PQ$ that is sure to contain $S$?`,
      solution: String.raw`By the argument for {{ref:unique}}, every point $A$ of $S$ has $AM^2\le\tfrac12\cdot25+\tfrac12\cdot25-\tfrac14\cdot36=16$, so the disk of radius $4$ about $M$ contains $S$ ({{ref:fig:pmid}}). Nothing smaller is sure to work: the two circles meet at two points at distance $\sqrt{25-9}=4$ from $M$, and $S$ could contain them. The answer is $\boxed4$.

{{fig:pmid}}`
    },
    "e-contact": {
      kind: "example",
      problem: String.raw`Find the smallest disk containing $A=(-4,3)$, $B=(4,3)$, $C=(0,-5)$ and $D=(3,-2)$.`,
      title: String.raw`Guessing contacts`,
      solution: String.raw`__A first guess.__ The largest distances are $AC=BC=\sqrt{80}$. The disk on $AC$ as diameter has center $(-2,-1)$ and radius $\sqrt{20}$, but $B$ is at distance $\sqrt{52}$ from that center, outside. A diameter pair fails.

__A triple.__ $A$, $B$, $C$ are all at distance $5$ from the origin $O$, so their circumcircle has center $O$ and radius $5$. The point $D$ is at distance $\sqrt{13}<5$, inside. The contacts are $A$, $B$, $C$, and $O$ is in their triangle:
$$O=\tfrac5{16}A+\tfrac5{16}B+\tfrac6{16}C,$$
with nonnegative weights adding to $1$. By {{ref:contacts}} the disk of radius $\boxed5$ about $O$ is the smallest ({{ref:fig:contact}}).

The weights are the certificate. By {{ref:center}} with them, every point $P$ has $\tfrac5{16}PA^2+\tfrac5{16}PB^2+\tfrac6{16}PC^2=25+PO^2$, so some vertex is at distance at least $5$ from any other center.

{{fig:contact}}`
    },
    "c-three": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`A point $P$ is added to a finite set $S$, and the smallest disk that contains the set changes. What must be true?`,
      choices: [String.raw`The center stays where it was.`, String.raw`Every old contact is still a contact.`, String.raw`The new radius is half the distance from $P$ to the farthest point of $S$.`, String.raw`$P$ is a contact of the new disk.`],
      solution: String.raw`$P$ must be a contact. Suppose it is not. Then all contacts of the new disk are in $S$, and the center lies in their convex hull by {{ref:contacts}}. So the new disk was already the smallest disk for $S$, and nothing changed. The other statements hold for some sets only: the center usually moves, old contacts can end up strictly inside, and the new disk can have three contacts instead of a diameter.`
    },
    "e-hmmt17": {
      kind: "example",
      slug: "2017-hmmt-february-geometry-3",
      title: String.raw`How far apart the contacts must be`,
      solution: String.raw`Two points of a disk of radius $R$ are at most $2R$ apart, so $D\le2R$ always.

For a lower bound use the contacts. By {{ref:three}}, the smallest circle either has two contacts at the ends of a diameter, and then $D\ge2R$, or three contacts whose triangle contains the center. In the second case the center is in the triangle, so each of the three arcs between consecutive contacts is at most $180^\circ$. The arcs add to $360^\circ$, so one of them is at least $120^\circ$, and its chord is at least $2R\sin60^\circ=\sqrt3R$ ({{ref:fig:hmmt17}}). So $D\ge\sqrt3R$.

Both bounds are attained. The three vertices of an equilateral triangle with $2014$ more points strictly inside have $D/R=\sqrt3$. Two ends of a diameter with $2015$ more points on the open diameter have $D/R=2$. Neither extra set changes the circle or the diameter. The answer is $\boxed{(\sqrt3,2)}$. The bound comes from the contact theorem, not from the angles of the triangle: without the hull condition, three contacts close together on the circle would allow a short chord.

{{fig:hmmt17}}`
    },
    "p-ahsme72": {
      kind: "practice",
      slug: "1972-ahsme-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`A disk contains a polygon exactly when it contains its vertices, so only the eight corners matter. Put the bottom squares on $[0,2]\times[0,1]$ and the top square on $\left[\tfrac12,\tfrac32\right]\times[1,2]$. By symmetry try a center $(1,k)$ equidistant from the bottom corners $(0,0)$, $(2,0)$ and the top corners $\left(\tfrac12,2\right)$, $\left(\tfrac32,2\right)$:
$$1+k^2=\tfrac14+(2-k)^2,\qquad k=\tfrac{13}{16}.$$
The radius is $\sqrt{1+\tfrac{169}{256}}=\dfrac{5\sqrt{17}}{16}$. The four contacts surround the center, which is in their convex hull, and the corners $(0,1)$, $(2,1)$, $\left(\tfrac12,1\right)$, $\left(\tfrac32,1\right)$ are inside. By {{ref:contacts}} this is the smallest disk, choice $\boxed{\text{(D)}}$ ({{ref:fig:ahsme72}}).

{{fig:ahsme72}}`
    },
    "p-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-30",
      answer: "5/6",
      solution: String.raw`Put the square on $[0,1]^2$, so the semicircle has center $\left(\tfrac12,1\right)$ and top point $T=\left(\tfrac12,\tfrac32\right)$. Try the three contacts $(0,0)$, $(1,0)$ and $T$. A center $\left(\tfrac12,k\right)$ equidistant from them has
$$\tfrac14+k^2=\left(\tfrac32-k\right)^2,\qquad k=\tfrac23,$$
and radius $\tfrac32-\tfrac23=\tfrac56$. The center is inside the triangle of the three contacts, so by {{ref:contacts}} no disk of smaller radius contains even these three points.

The disk also contains the whole figure. The other corners $(0,1)$, $(1,1)$ are at distance $\sqrt{\tfrac14+\tfrac19}<\tfrac56$. The center lies on the axis of the semicircle below its center, so the farthest point of the semicircle from it is the top point $T$, at distance exactly $\tfrac56$. The answer is $\boxed{\tfrac56}$ ({{ref:fig:lehigh08}}).

{{fig:lehigh08}}`
    },
    "p-pilot": {
      kind: "practice",
      answer: "3",
      problem: String.raw`The smallest disk containing $(-2,0)$, $(2,0)$ and $(0,t)$, where $t>0$, has radius $\tfrac{13}6$. Find $t$.`,
      hints: [String.raw`For which $t$ does the disk on the first two points as diameter already contain the third?`],
      solution: String.raw`If $t\le2$, the third point is in the disk of radius $2$ about the origin, which is then the smallest by {{ref:three}}, with radius $2\ne\tfrac{13}6$. So $t>2$, the triangle is acute, and the smallest disk is the circumcircle. Its center $(0,c)$ has $4+c^2=(t-c)^2$, so $c=\dfrac{t^2-4}{2t}$ and the radius is $t-c=\dfrac{t^2+4}{2t}$ ({{ref:fig:pilot}}). Then
$$\begin{aligned}&\frac{t^2+4}{2t}=\frac{13}6,\qquad 3t^2-13t+12=0,\\&t=3\ \text{or}\ t=\tfrac43.\end{aligned}$$
The root $\tfrac43$ is less than $2$, in the other regime, so it is rejected. The answer is $t=\boxed3$.

{{fig:pilot}}`
    },
    "c-shift": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A triangle has inradius $3$ and area $54$. A disk of radius $1$ moves inside it. What is the area of the region that its center can reach?`,
      choices: [String.raw`$36$`, String.raw`$24$`, String.raw`$18$`, String.raw`$6$`],
      solution: String.raw`Each side moves inward by $1$, so the centers fill a smaller triangle with sides parallel to the original ones ({{ref:fig:c-shift}}). It has the same incenter and inradius $3-1=2$, so it is the original scaled by $\tfrac23$, with area $\tfrac49\cdot54=24$. Subtracting the perimeter times $1$, $54-36=18$, takes away the corners twice.

{{fig:c-shift}}`
    },
    "e-aime18": {
      kind: "example",
      slug: "2018-aime-i-8",
      title: String.raw`Three strips in a hexagon`,
      solution: String.raw`__The hexagon.__ Equiangular means every turn is $60^\circ$. Put $A=(0,0)$ and $AB$ along the positive $x$-axis. Then the sides point in the directions $0^\circ,60^\circ,\dots,300^\circ$, and closing the hexagon gives $EF=2$ and $FA=16$:
$$\begin{aligned}&A=(0,0),\ B=(6,0),\ C=(10,4\sqrt3),\\&D=(5,9\sqrt3),\ E=(-7,9\sqrt3),\ F=(-8,8\sqrt3).\end{aligned}$$

__Three strips.__ Opposite sides are parallel, so the hexagon is the intersection of three strips. Their widths are the distances between opposite sides: $9\sqrt3$ between $AB$ and $DE$, $11\sqrt3$ between $BC$ and $EF$, and $7\sqrt3$ between $CD$ and $FA$. A disk in the hexagon lies in the narrowest strip. In {{ref:weights}} put weight $1$ on $CD$ and $FA$, whose normals are opposite, to get $r\le\tfrac72\sqrt3$.

__A witness.__ The centers at distance $\tfrac72\sqrt3$ from both $CD$ and $FA$ form the middle line $\sqrt3\,x+y=7\sqrt3$ of that strip. Write a center as $(7-k,k\sqrt3)$. It is at least $\tfrac72\sqrt3$ from $AB$ and $DE$ when $\tfrac72\le k\le\tfrac{11}2$, and from $BC$ and $EF$ when $4\le k\le8$. So every $k$ in $\bigl[4,\tfrac{11}2\bigr]$ works, a whole segment of centers, for example $(2,5\sqrt3)$ ({{ref:fig:aime18}}). The diameter is $d=7\sqrt3$ and $d^2=\boxed{147}$.

{{fig:aime18}}`
    },
    "e-clip": {
      kind: "example",
      problem: String.raw`From the rectangle $0\le x\le6$, $0\le y\le4$, cut off the part where $x+y<7-2\sqrt2$. Find the radius of the largest disk in what remains.`,
      title: String.raw`A cut that changes the active sides`,
      solution: String.raw`Write $b=7-2\sqrt2$. The remaining region is $x\ge0$, $y\ge0$, $x\le6$, $y\le4$, $x+y\ge b$.

__The old answer fails.__ Without the cut, the strip $0\le y\le4$ gives $r\le2$, and the centers of radius-$2$ disks are $(x,2)$ with $2\le x\le4$. The cut needs $\dfrac{x+2-b}{\sqrt2}\ge2$, that is $x\ge b-2+2\sqrt2=5$. No center of the segment qualifies, so $r<2$. The last radius-$2$ center, $(4,2)$, survives only while $b\le6-2\sqrt2$.

__New active sides.__ The best disk now touches the top, the right side and the cut. Their inequalities are
$$y+r\le4,\qquad x+r\le6,\qquad \frac{-x-y}{\sqrt2}+r\le-\frac b{\sqrt2}.$$
The normals $(0,1)$, $(1,0)$ and $\tfrac1{\sqrt2}(-1,-1)$ cancel with weights $1$, $1$, $\sqrt2$. By {{ref:weights}},
$$r\le\frac{4+6-b}{2+\sqrt2}=\frac{3+2\sqrt2}{2+\sqrt2}=\frac{2+\sqrt2}2.$$

__A witness.__ The center $(6-r,4-r)$ with $r=1+\tfrac{\sqrt2}2$ touches the top and the right side, and $x+y-b=1+\sqrt2=\sqrt2\,r$, so it touches the cut. It is at distance $3-\tfrac{\sqrt2}2>r$ from the bottom and $5-\tfrac{\sqrt2}2>r$ from the left. The radius is $\boxed{1+\tfrac{\sqrt2}2}$, with a unique center ({{ref:fig:clip}}).

For every $b$, the largest radius is the smaller of $2$ and $\dfrac{10-b}{2+\sqrt2}$, and the two agree at $b=6-2\sqrt2$, where the active sides change.

{{fig:clip}}`
    },
    "p-hmmt00": {
      kind: "practice",
      slug: "2000-hmmt-february-geometry-6",
      answer: "8pi/3",
      solution: String.raw`With the side lengths as weights, {{ref:weights}} gives $r\le\dfrac{2K}P$, attained by the incircle. The side $s$ satisfies $\tfrac{\sqrt3}4s^2=8\sqrt3$, so $s=4\sqrt2$ and $P=12\sqrt2$. Then $r=\dfrac{16\sqrt3}{12\sqrt2}=\dfrac{2\sqrt6}3$, and the area is $\pi r^2=\boxed{\tfrac{8\pi}3}$ ({{ref:fig:hmmt00}}).

{{fig:hmmt00}}`
    },
    "p-hmmt98": {
      kind: "practice",
      slug: "1998-hmmt-february-geometry-5",
      answer: "5-3sqrt(2)",
      solution: String.raw`Put $N$ at the origin and $E=(2,2)$, with the square $[0,2]^2$. A disk with center $X=(x,y)$ and radius $r$ in the remaining figure has $r\le x\le2-r$ and $r\le y\le2-r$, and it stays outside the quarter disk, so $XE\ge1+r$. But $0\le2-x\le2-r$ and $0\le2-y\le2-r$ give
$$XE^2=(2-x)^2+(2-y)^2\le2(2-r)^2.$$
So $1+r\le\sqrt2\,(2-r)$, which gives $r\le\dfrac{2\sqrt2-1}{1+\sqrt2}=5-3\sqrt2$. The disk with center $(r,r)$ and $r=5-3\sqrt2$ touches the two sides at $N$ and the quarter circle, since $(2-r)\sqrt2=1+r$, so the bound is attained. The answer is $\boxed{5-3\sqrt2}$ ({{ref:fig:hmmt98}}).

The cut-out is a circle, not a side, so the bound came from the distance to $E$ rather than from canceling normals. The active constraints are still what gave it: the two sides at $N$ and the quarter circle.

{{fig:hmmt98}}`
    },
    "p-clip8": {
      kind: "practice",
      answer: "7-3sqrt(2)/2",
      problem: String.raw`From the rectangle $0\le x\le6$, $0\le y\le4$, cut off the part where $x+y<b$. For which $b$ is the largest disk in what remains of radius $\tfrac32$?`,
      solution: String.raw`A radius of $\tfrac32<2$ means the cut is active. In the regime of {{ref:e-clip}} the largest radius is $\dfrac{10-b}{2+\sqrt2}$, so
$$\begin{aligned}&\frac{10-b}{2+\sqrt2}=\frac32,\\&b=10-3-\frac{3\sqrt2}2=7-\frac{3\sqrt2}2.\end{aligned}$$
This is greater than $6-2\sqrt2$, so the regime is the right one. The witness is the center $\left(\tfrac92,\tfrac52\right)$: it touches the top and the right side, its distance to the cut is $\dfrac{7-b}{\sqrt2}=\tfrac32$, and it is farther than $\tfrac32$ from the bottom and the left ({{ref:fig:clip8}}). The largest radius decreases strictly as $b$ grows in this regime and is $2$ before it, so the answer is unique: $b=\boxed{7-\tfrac{3\sqrt2}2}$.

{{fig:clip8}}`
    },
    "c-width": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In some direction a unit square has width $\tfrac75$. What is its width in the perpendicular direction?`,
      choices: [String.raw`$\tfrac15$`, String.raw`$1$`, String.raw`$\tfrac75$`, String.raw`It depends on the direction.`],
      solution: String.raw`Also $\tfrac75$ ({{ref:fig:c-width}}). If the direction makes the angle $\theta$ with a side, $0^\circ\le\theta\le90^\circ$, the two edges from a vertex project to $\cos\theta$ and $\sin\theta$, and the width is their sum. Turning by $90^\circ$ exchanges the two edges, and with them the two terms. Here $\{\cos\theta,\sin\theta\}=\left\{\tfrac35,\tfrac45\right\}$.

{{fig:c-width}}`
    },
    "e-two": {
      kind: "example",
      problem: String.raw`Find the side of the smallest square that contains a $4\times1$ rectangle, and of the smallest square that contains a $3\times2$ rectangle.`,
      title: String.raw`Flush or diagonal`,
      solution: String.raw`Turn an $a\times b$ rectangle, $a\ge b$, through $\theta$ with $0^\circ\le\theta\le90^\circ$. Its two spans are
$$a\cos\theta+b\sin\theta\quad\text{and}\quad a\sin\theta+b\cos\theta,$$
and replacing $\theta$ by $90^\circ-\theta$ swaps them, so take $0^\circ\le\theta\le45^\circ$. There the first span is the larger, since the difference is $(a-b)(\cos\theta-\sin\theta)\ge0$. By {{ref:fits}} the least side is the least value of $a\cos\theta+b\sin\theta$ on $[0^\circ,45^\circ]$. This is $\sqrt{a^2+b^2}\cos(\theta-\alpha)$ with $\tan\alpha=\tfrac ba$, one piece of a cosine, so it is least at an end: the answer is the smaller of $a$ and $\tfrac{a+b}{\sqrt2}$.

For $4\times1$: $\min\left(4,\tfrac5{\sqrt2}\right)=\boxed{\tfrac{5\sqrt2}2}\approx3.54$, the diagonal position. For $3\times2$: $\min\left(3,\tfrac5{\sqrt2}\right)=\boxed3$, the flush position ({{ref:fig:two}}). The diagonal wins exactly when $a+b<\sqrt2\,a$, that is, when $b<(\sqrt2-1)a$. Guessing either position without checking both ends gets one of these wrong.

{{fig:two}}`
    },
    "e-aime97": {
      kind: "example",
      slug: "1997-aime-15",
      title: String.raw`Two spans and one crossing`,
      solution: String.raw`By {{ref:fits}} a triangle fits in the $11\times10$ rectangle exactly when its horizontal span is at most $11$ and its vertical span at most $10$. The width of a triangle in a direction is the longest shadow of a side.

__Reducing the angles.__ Let one side of the equilateral triangle, of side $t$, make the angle $\varphi$ with the horizontal. Its sides point along $\varphi$, $\varphi+60^\circ$, $\varphi+120^\circ$, so $\varphi$ matters only modulo $60^\circ$, and a reflection in a horizontal line replaces $\varphi$ by $-\varphi$ without changing the spans. So $0^\circ\le\varphi\le30^\circ$ covers every position. On that interval the longest horizontal shadow is $t\cos\varphi$ and the longest vertical shadow is $t\sin(\varphi+60^\circ)$, so the triangle fits exactly when
$$t\cos\varphi\le11\quad\text{and}\quad t\sin(\varphi+60^\circ)\le10.$$

__The crossing.__ For a fixed $\varphi$ the largest $t$ is the smaller of $\dfrac{11}{\cos\varphi}$, which increases on the interval, and $\dfrac{10}{\sin(\varphi+60^\circ)}$, which decreases. The best $\varphi$ is where they are equal:
$$\begin{aligned}&11\sin(\varphi+60^\circ)=10\cos\varphi,\\&\tan\varphi=\frac{20-11\sqrt3}{11}\approx0.086,\end{aligned}$$
inside $[0^\circ,30^\circ]$ ({{ref:fig:aime97}}). Then
$$t^2=\frac{121}{\cos^2\varphi}=121+(20-11\sqrt3)^2=884-440\sqrt3,$$
and the area is $\tfrac{\sqrt3}4t^2=221\sqrt3-330$. So $p+q+r=221+3+330=\boxed{554}$.

__Check.__ $t\approx11.04$, a little more than the long side: the triangle tilts by about $5^\circ$. Neither end of the interval is optimal, because each end leaves one span with room to spare.

{{fig:aime97}}`
    },
    "p-rect52": {
      kind: "practice",
      answer: "7sqrt(2)/2",
      problem: String.raw`Find the side of the smallest square that contains a $5\times2$ rectangle.`,
      solution: String.raw`As in {{ref:e-two}}, the answer is the smaller of $5$ and $\tfrac{5+2}{\sqrt2}=\tfrac{7\sqrt2}2\approx4.95$. Since $2<(\sqrt2-1)\cdot5\approx2.07$, the diagonal position wins, barely. The answer is $\boxed{\tfrac{7\sqrt2}2}$ ({{ref:fig:rect52}}).

{{fig:rect52}}`
    },
    "p-345": {
      kind: "practice",
      answer: "16sqrt(17)/17",
      problem: String.raw`Find the side of the smallest square that contains a right triangle with legs $3$ and $4$.`,
      hints: [String.raw`For a square turned through $\theta$, which side of the triangle casts the longest shadow on each of its two sides?`],
      solution: String.raw`Put the triangle at $(0,0)$, $(4,0)$, $(0,3)$ and turn the square through $\theta$, with directions $u=(\cos\theta,\sin\theta)$ and $u^\perp=(-\sin\theta,\cos\theta)$. By symmetry of the square it is enough to take $0^\circ\le\theta\le90^\circ$. The vertices project on $u$ to $0$, $4\cos\theta$, $3\sin\theta$, and on $u^\perp$ to $0$, $-4\sin\theta$, $3\cos\theta$. So the spans are
$$\max(4\cos\theta,3\sin\theta)\quad\text{and}\quad3\cos\theta+4\sin\theta.$$
The second span is always at least $3\sin\theta$, and it is at least $4\cos\theta$ exactly when $\tan\theta\ge\tfrac14$. So the larger span is $4\cos\theta$ for $\tan\theta\le\tfrac14$, decreasing, and $3\cos\theta+4\sin\theta=5\cos(\theta-\alpha)$ with $\tan\alpha=\tfrac43$ for $\tan\theta\ge\tfrac14$. On the second piece the least value is at an end: at $\tan\theta=\tfrac14$ it is $\tfrac{16}{\sqrt{17}}\approx3.88$, and at $\theta=90^\circ$ it is $4$ ({{ref:fig:p345}}). The least side is $\dfrac{16}{\sqrt{17}}=\boxed{\tfrac{16\sqrt{17}}{17}}$, at the crossing $\tan\theta=\tfrac14$, which is neither the flush position (side $4$) nor a diagonal one.

{{fig:p345}}`
    },
    "p-hex": {
      kind: "practice",
      slug: "2023-pumac-division-b-geometry-2",
      answer: "21",
      solution: String.raw`The regular hexagon of side $1$ is the intersection of three strips of width $\sqrt3$, one for each pair of opposite sides, with normals $60^\circ$ apart. A square is symmetric about its center, so by {{ref:slabs}} a square of side $s$ fits exactly when its width in each of the three normal directions is at most $\sqrt3$.

If a normal makes the angle $\psi$ with a side of the square, the width is $s(|\cos\psi|+|\sin\psi|)$, which grows as $\psi$ moves from a multiple of $90^\circ$ toward the nearest odd multiple of $45^\circ$. The three normals are $60^\circ$ apart, so modulo $90^\circ$ their angles are $\psi$, $\psi+30^\circ$, $\psi+60^\circ$, three points $30^\circ$ apart on a circle of $90^\circ$. One of them is at least $30^\circ$ from every multiple of $90^\circ$, and $\psi=0^\circ$ achieves exactly $30^\circ$ for the worst one. So the least possible largest width is $s(\cos30^\circ+\sin30^\circ)=s\cdot\tfrac{\sqrt3+1}2$, and
$$s\le\frac{2\sqrt3}{\sqrt3+1}=3-\sqrt3.$$
With a side of the square parallel to a pair of sides of the hexagon and the centers matched, the square of side $3-\sqrt3$ fits ({{ref:fig:hex}}). Its area is $(3-\sqrt3)^2=12-6\sqrt3$, so $a+b+c=\boxed{21}$.

{{fig:hex}}`
    },
    "c-affine": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`$B$ and $C$ are fixed, and $X$ moves along a segment $PQ$ with signed areas $[PBC]=3$ and $[QBC]=-1$. What is the largest value of $|[XBC]|$ on the segment?`,
      choices: [String.raw`$3$, at $P$`, String.raw`$2$, at the midpoint`, String.raw`$4$`, String.raw`$1$, at $Q$`],
      solution: String.raw`By {{ref:affine}} the signed area changes linearly from $3$ to $-1$ along the segment, so its absolute value is at most $3$, reached at $P$ ({{ref:fig:c-affine}}). At the midpoint it is $1$, and somewhere between it is $0$.

{{fig:c-affine}}`
    },
    "e-pent": {
      kind: "example",
      problem: String.raw`Find the largest area of a triangle with vertices in the pentagon $A=(0,0)$, $B=(6,0)$, $C=(8,4)$, $D=(3,7)$, $E=(-1,4)$.`,
      title: String.raw`Ten candidates`,
      solution: String.raw`The pentagon is convex, so by {{ref:corners}} a largest triangle has its vertices among $A$, $B$, $C$, $D$, $E$. There are ten triangles, and the shoelace formula gives their areas.

| Triangle | Area | Triangle | Area |
| --- | --- | --- | --- |
| $ABC$ | $12$ | $ADE$ | $\tfrac{19}2$ |
| $ABD$ | $21$ | $BCD$ | $13$ |
| $ABE$ | $12$ | $BCE$ | $18$ |
| $ACD$ | $22$ | $BDE$ | $\tfrac{37}2$ |
| $ACE$ | $18$ | $CDE$ | $\tfrac{27}2$ |

The largest is $[ACD]=\boxed{22}$ ({{ref:fig:pent}}). A shorter search uses {{ref:affine}} once more: for a fixed pair of vertices, only the vertex farthest from the line through them can be best. The triangle $ABD$, on the longest side $AB$, comes second with $21$, so the longest side is not a reliable guess.

{{fig:pent}}`
    },
    "e-hmmt10": {
      kind: "example",
      slug: "2010-hmmt-february-geometry-8",
      title: String.raw`Three vertices on circles`,
      solution: String.raw`__Height bounds.__ Fix $A$ and $B$. The area is $\tfrac12AB$ times the distance from $C$ to line $AB$, and among the points of the circle of radius $7$ the farthest from that line is the end of the radius perpendicular to $AB$, on the side away from the line. So at the maximum $OC\perp AB$, with $O$ between $C$ and line $AB$. In the same way $OA\perp BC$ and $OB\perp CA$. So $O$ is the orthocenter of $ABC$.

__The triangle.__ $O$ lies on the altitude from $C$ and is equidistant from $A$ and $B$, so the triangle is symmetric about that altitude. Put $O=(0,0)$, $C=(0,7)$, $A=(-p,-q)$ and $B=(p,-q)$ with $p^2+q^2=225$ and $q>0$. The condition $OA\perp BC$ is
$$(p,q)\cdot(-p,7+q)=0,\qquad p^2=q^2+7q.$$
Then $2q^2+7q-225=0$, so $q=9$ and $p=12$ ({{ref:fig:hmmt10}}). The sides are $AB=24$ and $AC=BC=\sqrt{144+256}=20$, and the area is $\tfrac12\cdot24\cdot16=192$. The shortest side is $\boxed{20}$.

The problem asserts that a maximal triangle exists. The height bounds show it must be this one, since every other position can be improved by moving one vertex.

{{fig:hmmt10}}`
    },
    "c-prod": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In {{ref:e-hmmt10}}, a student writes $[ABC]\le[OAB]+[OBC]+[OCA]\le\tfrac12(15\cdot15+15\cdot7+7\cdot15)$. Is the last bound attained?`,
      choices: [String.raw`Yes, by the triangle with sides $20$, $20$, $24$.`, String.raw`No: the three angles at $O$ would all have to be $90^\circ$, and they cannot be.`, String.raw`Yes, because each of the three estimates is attained separately.`, String.raw`No, because the first inequality is false.`],
      solution: String.raw`Each estimate $\tfrac12\,OA\cdot OB\sin\angle AOB\le\tfrac12\,OA\cdot OB$ is sharp only at a right angle, and all three would have to be sharp together. Three right angles at $O$ add to $270^\circ$, but the angles around a point inside the triangle add to $360^\circ$. The product bound $217.5$ is true and never attained; the height bound gives $192$.`
    },
    "p-hexarea": {
      kind: "practice",
      answer: "3sqrt(3)",
      problem: String.raw`Find the largest area of a triangle with vertices in a regular hexagon of side $2$.`,
      solution: String.raw`By {{ref:corners}} only triangles on the vertices count. Up to symmetry there are three kinds: three consecutive vertices, area $\tfrac12\cdot2\cdot2\sin120^\circ=\sqrt3$; two adjacent vertices and an opposite one, a right triangle with legs $2$ and $2\sqrt3$, area $2\sqrt3$; and alternate vertices, an equilateral triangle of side $2\sqrt3$, area $3\sqrt3$ ({{ref:fig:hexarea}}). The answer is $\boxed{3\sqrt3}$, half the hexagon.

{{fig:hexarea}}`
    },
    "p-hmmt17n": {
      kind: "practice",
      slug: "2017-hmmt-november-general-4",
      answer: "189/2",
      solution: String.raw`The base $AC=21$ is fixed, so the area is largest when $P$ is farthest from line $AC$. Let $M$ be the midpoint of $AB$, the center of the circle, of radius $5$. The farthest point of the circle from the line is at distance $d+5$, where $d$ is the distance from $M$ to $AC$ ({{ref:fig:hmmt17n}}). By Heron's formula $[ABC]=\sqrt{24\cdot14\cdot7\cdot3}=84$, so the distance from $B$ to $AC$ is $8$ and $d=4$. The greatest area is $\tfrac12\cdot21\cdot9=\boxed{\tfrac{189}2}$.

{{fig:hmmt17n}}`
    },
    "p-bmt15": {
      kind: "practice",
      slug: "2015-bmt-geometry-3",
      answer: "27/2",
      solution: String.raw`The base $BC=BM+MC=9$ is fixed, and the distance from $A$ to line $BC$ is at most $AM=3$, with equality when $AM\perp BC$ ({{ref:fig:bmt15}}). That triangle exists, so the largest area is $\tfrac12\cdot9\cdot3=\boxed{\tfrac{27}2}$.

{{fig:bmt15}}`
    },
    "p-umd06": {
      kind: "practice",
      slug: "2006-umd-hsmc-part-i-23",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The area is $\tfrac12ab\sin C\le\tfrac12ab\le\tfrac12\cdot1\cdot2=1$. This product bound is sharp only if all three equalities hold at once: $a=1$, $b=2$ and a right angle between them. Then $c=\sqrt5\approx2.24$, which satisfies $2\le c\le3$, so the triangle is admissible ({{ref:fig:umd06}}). The answer is $1$, choice $\boxed{\text{(A)}}$.

{{fig:umd06}}`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-i-15",
      title: String.raw`A repeated root and a factorization`,
      solution: String.raw`__The sphere.__ A sphere containing a box contains two opposite corners, so its diameter is at least the space diagonal, and the sphere centered at the center of the box with that diameter contains the box. So $r$ is half the largest diagonal over $\mathcal B$, if there is a largest one. With edges $x$, $y$, $z$,
$$\begin{aligned}&xy+yz+zx=27,\qquad xyz=23,\\&x^2+y^2+z^2=s^2-54,\end{aligned}$$
where $s=x+y+z$. So maximize $s$.

__The search.__ By {{ref:split}}, if a largest $s$ is attained, two edges are equal there. With $x=y$: $x^2+2xz=27$ and $x^2z=23$, so $x^3-27x+46=0$, that is $(x-2)(x^2+2x-23)=0$. The root $x=2$ gives $z=\tfrac{23}4$ and $s=\tfrac{39}4$. The root $x=2\sqrt6-1$ gives $s\approx9.31$, smaller. The candidate is $2,2,\tfrac{23}4$.

__The proof.__ The search assumed a maximum exists. The factorization does not. At the candidate,
$$t^3-st^2+27t-23=(t-2)^2\left(t-\tfrac{23}4\right)-\left(s-\tfrac{39}4\right)t^2.$$
If $s>\tfrac{39}4$, then for $0<t\le\tfrac{23}4$ the first term is at most $0$ and the second is negative, so the cubic has no root in $\bigl(0,\tfrac{23}4\bigr]$. All three edges would exceed $\tfrac{23}4$, and their product would exceed $\left(\tfrac{23}4\right)^3>23$. So $s\le\tfrac{39}4$, attained by the box $2\times2\times\tfrac{23}4$.

Then $4r^2=\left(\tfrac{39}4\right)^2-54=\tfrac{657}{16}$ and $r^2=\tfrac{657}{64}$ ({{ref:fig:aime24}}). The answer is $657+64=\boxed{721}$.

{{fig:aime24}}`
    },
    "c-repeat": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Fix $xy+yz+zx=q$ and $xyz=p$. For which triple do other positive triples with the same $q$ and $p$ reach both a larger and a smaller sum?`,
      choices: [String.raw`$1,1,5$`, String.raw`$1,2,3$`, String.raw`$2,3,3$`, String.raw`$2,2,2$`],
      solution: String.raw`Only $1,2,3$. Its three numbers are distinct, so by {{ref:split}} the sum can move a little in either direction. The other three have a repeated number. The triple $1,1,5$ has the largest sum for its $q$ and $p$, and $2,3,3$ the smallest. For $2,2,2$, $q=12$ and $p=8$ give $q^3=27p^2$, the equality case of AM–GM for $xy,yz,zx$, so no other triple exists.`
    },
    "e-cap": {
      kind: "example",
      problem: String.raw`Positive numbers $x$, $y$, $z$, each at most $\tfrac72$, satisfy $xy+yz+zx=9$ and $xyz=4$. Find the largest possible value of $x+y+z$.`,
      title: String.raw`An active cap`,
      solution: String.raw`__The unconstrained candidate.__ With a repeated root $x=y$: $x^2+2xz=9$ and $x^2z=4$ give $x^3-9x+8=0$, that is $(x-1)(x^2+x-8)=0$. The root $x=1$ gives $1,1,4$ with sum $6$, and it is the largest sum without the cap, by the factoring argument of {{ref:e-aime24}}. But $4>\tfrac72$, so the cap is active.

__A certificate from the cap.__ The numbers are the roots of $f_s(t)=t^3-st^2+9t-4$, and if all three are at most $\tfrac72$ then
$$f_s\left(\tfrac72\right)=\left(\tfrac72-x\right)\left(\tfrac72-y\right)\left(\tfrac72-z\right)\ge0.$$
But $f_s\left(\tfrac72\right)=\tfrac{343}8-\tfrac{49}4s+\tfrac{63}2-4=\tfrac{563}8-\tfrac{49}4s$, so $s\le\tfrac{563}{98}$.

__A witness.__ Equality needs a root at $\tfrac72$. With $z=\tfrac72$: $xy=\tfrac87$ and $x+y=\left(9-\tfrac87\right)\cdot\tfrac27=\tfrac{110}{49}$. The quadratic $t^2-\tfrac{110}{49}t+\tfrac87$ has discriminant $\tfrac{1{,}124}{2{,}401}>0$, so its roots are real, positive and less than $\tfrac72$. The largest sum is $\boxed{\tfrac{563}{98}}\approx5.74$.

The other repeated-root triple, about $2.37,2.37,0.71$, satisfies the cap but has sum about $5.46$. With an active extra constraint, the optimum has no repeated root.`
    },
    "c-excl": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`In {{ref:e-aime24}}, keep only the boxes of $\mathcal B$ whose three edges are all different. What is the least radius of a sphere that contains each of them?`,
      choices: [String.raw`The same $r$, with $r^2=\tfrac{657}{64}$`, String.raw`A smaller radius, since the box $2\times2\times\tfrac{23}4$ is excluded`, String.raw`There is no least radius.`, String.raw`A larger radius`],
      solution: String.raw`Each remaining box has diagonal less than $2r$, so the same sphere still works. For $s$ slightly less than $\tfrac{39}4$ the cubic is $(t-2)^2\left(t-\tfrac{23}4\right)+\varepsilon t^2$ with small $\varepsilon>0$: it is negative at $0$, positive at $2$, negative at $3$ and positive at $10$, so it has three different positive roots. Their diagonals come as close to $2r$ as we like, so no smaller sphere contains them all. The largest diagonal is no longer attained, but the least container is unchanged.`
    },
    "e-hmmt19": {
      kind: "example",
      slug: "2019-hmmt-november-theme-7",
      title: String.raw`An interval with one end missing`,
      solution: String.raw`Let the triangle have side $1$ and cut off the corners at $A$ and $B$. Let the pentagon have side $x$.

__The equations.__ Each cut leaves the sides $AC$ and $BC$ shortened at one end only, so the cuts remove $q=1-x$ from each of them. The cut at $A$ removes $p$ from $AB$ and the cut at $B$ removes $p'$. The law of cosines with the $60^\circ$ angle gives
$$p^2-pq+q^2=x^2\quad\text{and}\quad p'^2-p'q+q^2=x^2,$$
and the middle of $AB$ gives $1-p-p'=x$, so $p+p'=q$. So $p$ and $p'$ are roots of $t^2-qt+(q^2-x^2)=0$ whose sum is $q$, which means they are its two roots, or one double root.

__The interval.__ The roots are real when $q^2-4(q^2-x^2)\ge0$, that is $x\ge\tfrac{\sqrt3}2q$, and both are positive when their product $q^2-x^2$ is positive, that is $x<q$ ({{ref:fig:hmmt19}}). With $q=1-x$,
$$\frac{\sqrt3}2(1-x)\le x<1-x,\qquad 2\sqrt3-3\le x<\tfrac12.$$
The left end is attained by the double root, two equal cuts. The right end would need a cut of length $0$ through a vertex, which leaves a quadrilateral, so it is missing. The perimeters $5x$ fill $\bigl[5(2\sqrt3-3),\tfrac52\bigr)$, and
$$\frac ab=\frac{2\sqrt3-3}{1/2}=\boxed{4\sqrt3-6}.$$

{{fig:hmmt19}}`
    },
    "e-regime": {
      kind: "example",
      problem: String.raw`Let $A=(-1,0)$, $B=(1,0)$ and $C=(0,t)$ with $t>0$. For which $t$ is the least value of $PA+PB+PC$ equal to $3$?`,
      title: String.raw`Two regimes and one answer`,
      solution: String.raw`__The regimes.__ The angle at $C$ has $\cos C=\dfrac{t^2-1}{t^2+1}$, so $C\ge120^\circ$ exactly when $3t^2\le1$, that is $t\le\tfrac1{\sqrt3}$. The angles at $A$ and $B$ are acute. By {{ref:threshold}}:
- for $t\le\tfrac1{\sqrt3}$ the minimizer is $C$, and the least value is $CA+CB=2\sqrt{1+t^2}$;
- for $t>\tfrac1{\sqrt3}$ the minimizer is $F=\bigl(0,\tfrac1{\sqrt3}\bigr)$, which sees $AB$ at $120^\circ$ and the other two sides at $120^\circ$ by symmetry, and the least value is $FA+FB+FC=\tfrac4{\sqrt3}+t-\tfrac1{\sqrt3}=t+\sqrt3$.

The two formulas agree at $t=\tfrac1{\sqrt3}$ ({{ref:fig:regime}}).

__Solving in each regime.__ In the second, $t+\sqrt3=3$ gives $t=3-\sqrt3\approx1.27>\tfrac1{\sqrt3}$, which is in its regime. In the first, $2\sqrt{1+t^2}=3$ gives $t=\tfrac{\sqrt5}2\approx1.12$, which is not at most $\tfrac1{\sqrt3}$, so it is rejected. The answer is $t=\boxed{3-\sqrt3}$.

Solving the vertex formula without checking its interval gives a second, false answer.

{{fig:regime}}`
    },
    "c-strict": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Among the triangles with perimeter $1$ that are not equilateral, is there one of largest area?`,
      choices: [String.raw`Yes, with area $\tfrac{\sqrt3}{36}$.`, String.raw`Yes, an isosceles triangle with a slightly different apex angle.`, String.raw`No: the areas come arbitrarily close to $\tfrac{\sqrt3}{36}$ but never reach it.`, String.raw`No: the areas are unbounded.`],
      solution: String.raw`Every triangle of perimeter $1$ has area at most $\tfrac{\sqrt3}{36}$, with equality only for the equilateral one, by Heron's formula and AM–GM. Isosceles triangles with sides $\tfrac13+\varepsilon$, $\tfrac13+\varepsilon$, $\tfrac13-2\varepsilon$ are admissible for small $\varepsilon>0$, and their areas approach $\tfrac{\sqrt3}{36}$. Excluding the equality shape turns the maximum into a least upper bound that is not attained.`
    },
    "p-box": {
      kind: "practice",
      answer: "7",
      problem: String.raw`Positive numbers $x$, $y$, $z$ satisfy $xy+yz+zx=11$ and $xyz=5$. Find the largest possible value of $x+y+z$.`,
      solution: String.raw`With $x=y$: $x^2+2xz=11$ and $x^2z=5$ give $x^3-11x+10=0$, that is $(x-1)(x^2+x-10)=0$. The root $x=1$ gives $1,1,5$ with sum $7$; the root $x=\tfrac{\sqrt{41}-1}2\approx2.70$ gives a sum of about $6.09$. For the proof,
$$t^3-st^2+11t-5=(t-1)^2(t-5)-(s-7)t^2.$$
If $s>7$, the right side is negative for $0<t\le5$, so all three roots exceed $5$ and their product exceeds $125>5$. So the largest sum is $\boxed7$, at $1,1,5$.`
    },
    "p-boxvol": {
      kind: "practice",
      answer: "16, 20", prompt: "Enter both values, separated by a comma.",
      problem: String.raw`The twelve edges of a rectangular box have total length $36$, and its surface area is $48$. Find the smallest and the largest possible volume of the box.`,
      solution: String.raw`Let the edges be $x$, $y$, $z$. Then $x+y+z=9$ and $xy+yz+zx=24$ are fixed, and the volume $V=xyz$ varies. The edges are the roots of
$$t^3-9t^2+24t-V=0.$$

__The candidates.__ This time a change of $V$ moves the cubic by a constant, and three distinct roots survive a small change just as in {{ref:split}}. So look for two equal edges. With $x=y$, $z=9-2x$ and $x^2+2x(9-2x)=24$, which is $x^2-6x+8=0$. So $x=2$, with the box $2,2,5$ and $V=20$, or $x=4$, with the box $4,4,1$ and $V=16$.

__Proof of the bounds.__ Write the cubic at each candidate. Every edge $t$ of a box with volume $V$ satisfies
$$\begin{aligned}(t-2)^2(t-5)&=t^3-9t^2+24t-20=V-20,\\(t-4)^2(t-1)&=t^3-9t^2+24t-16=V-16.\end{aligned}$$
If $V>20$, the first line makes $t>5$ for all three edges, and their sum would be more than $15$. If $V<16$, the second line makes $t<1$ for all three, and their sum would be less than $3$. Both contradict the sum $9$.

So $16\le V\le20$, and both ends occur.`
    },
    "p-bmt18": {
      kind: "practice",
      slug: "2018-bmt-geometry-3",
      answer: "1/432",
      solution: String.raw`With $s=\tfrac12$, Heron's formula gives $A^2=s(s-a)(s-b)(s-c)$. The three factors $s-a$, $s-b$, $s-c$ are positive and add to $3s-2s=\tfrac12$, so by AM–GM their product is at most $\left(\tfrac16\right)^3$. So $A^2\le\tfrac12\cdot\tfrac1{216}=\boxed{\tfrac1{432}}$, with equality for the equilateral triangle of side $\tfrac13$ ({{ref:fig:perim}}).

{{fig:perim}}`
    },
    "p-regime": {
      kind: "practice",
      answer: "sqrt(17)/8",
      problem: String.raw`Let $A=(-1,0)$, $B=(1,0)$ and $C=(0,t)$ with $t>0$. For which $t$ is the least value of $PA+PB+PC$ equal to $\tfrac94$?`,
      solution: String.raw`The regimes of {{ref:e-regime}} apply. In the second, $t+\sqrt3=\tfrac94$ gives $t\approx0.518$, but that regime needs $t>\tfrac1{\sqrt3}\approx0.577$, so it is rejected. In the first, $2\sqrt{1+t^2}=\tfrac94$ gives $t^2=\tfrac{17}{64}$, and $t=\tfrac{\sqrt{17}}8\approx0.515\le\tfrac1{\sqrt3}$, in its regime. The answer is $t=\boxed{\tfrac{\sqrt{17}}8}$ ({{ref:fig:regime}}). This time the vertex regime holds the answer.`
    },
    "p-mbmt": {
      kind: "practice",
      slug: "2023-mbmt-upper-geometry-5",
      answer: "sqrt(3)",
      solution: String.raw`An inscribed rectangle has two vertices on one side, the base, and one on each other side. With height $h$, its top side is the cross-section of the triangle at that height, of length $1-\tfrac{2h}{\sqrt3}$. The perimeter is
$$2\left(1-\frac{2h}{\sqrt3}+h\right)=2-2h\left(\frac2{\sqrt3}-1\right),$$
which decreases as $h$ increases, for $0<h<\tfrac{\sqrt3}2$ ({{ref:fig:mbmt}}). As $h$ approaches $\tfrac{\sqrt3}2$ the perimeter approaches $\sqrt3$, and it never reaches it, since at $h=\tfrac{\sqrt3}2$ the rectangle has collapsed to a segment. Every rectangle has perimeter greater than $\sqrt3$, and no larger number is a lower bound for all of them. The answer is $\boxed{\sqrt3}$, a lower bound that is not attained.

{{fig:mbmt}}`
    },
    "p-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-geometry-3",
      answer: "47",
      solution: String.raw`Let $AB=a$, $AD=b$ and the diagonal $d=\sqrt{a^2+b^2}$. Then $AE=BE=DE=\tfrac d2$, so $a+d=10\pi$ and $n=b+d$. With $d=10\pi-a$ and $d>a$ we need $0<a<5\pi$, and
$$b=\sqrt{d^2-a^2}=\sqrt{10\pi(10\pi-2a)}.$$
As $a$ increases from $0$ to $5\pi$, both $b$ and $d$ decrease, so $n$ decreases from values near $20\pi$ to values near $5\pi$, through every value in between and reaching neither end ({{ref:fig:hmmt23}}). The possible $n$ fill the open interval $(5\pi,20\pi)\approx(15.71,62.83)$, which contains the integers $16$ to $62$: $\boxed{47}$ values.

{{fig:hmmt23}}`
    },
    "p-hmmt17f": {
      kind: "practice",
      slug: "2017-hmmt-february-geometry-2",
      answer: "1323/26",
      solution: String.raw`The cut triangle has a vertex $V$ of $ABC$ and two sides $p$, $q$ along the sides at $V$. Both pieces share the cut, so equal perimeters mean $p+q=21$, half the perimeter of $ABC$. The area is $\tfrac12pq\sin V$, and $pq\le\left(\tfrac{21}2\right)^2$ by AM–GM, attained at $p=q=\tfrac{21}2$ when both sides at $V$ are longer than $\tfrac{21}2$.

Compare the three vertices. $\sin B=\tfrac{12}{13}$, $\sin C=\tfrac45$, $\sin A=\tfrac{56}{65}$, and every side exceeds $\tfrac{21}2$, so each vertex allows $p=q=\tfrac{21}2$. The largest sine is at $B$ ({{ref:fig:hmmt17f}}). The maximum is
$$\frac12\cdot\frac{441}4\cdot\frac{12}{13}=\boxed{\frac{1{,}323}{26}}.$$

{{fig:hmmt17f}}`
    },
    "r-smt20": {
      kind: "practice",
      slug: "2020-smt-geometry-1",
      answer: "4",
      solution: String.raw`The circle touches all four sides, so the distance between opposite sides of the rhombus is the diameter $2$. The area is the side times that distance, $2s$, and the side is at least the distance between the two parallel sides it joins, so $s\ge2$. The area is at least $4$, and the square of side $2$ around the circle attains it. The answer is $\boxed4$ ({{ref:fig:smt20}}).

{{fig:smt20}}`
    },
    "r-713": {
      kind: "practice",
      answer: "sqrt(7)",
      problem: String.raw`Triangle $ABC$ has a right angle at $C$, $CA=1$ and $CB=\sqrt3$. Find the least value of $PA+PB+PC$.`,
      solution: String.raw`The largest angle is $90^\circ<120^\circ$, so the minimizer is the point inside that sees each side at $120^\circ$. Turn triangle $APC$ by $60^\circ$ about $C$, outward, so that $A$ goes to $A'$ and $P$ to $P'$. Then $PC=PP'$ and $PA=P'A'$, so the sum is the length of the path $BPP'A'$, and it is at least $BA'$ ({{ref:fig:r713}}). Now $CA'=1$ and $\angle BCA'=90^\circ+60^\circ=150^\circ$, so
$$BA'^2=1+3-2\sqrt3\cos150^\circ=4+3=7,$$
and the least value is $\boxed{\sqrt7}$.

{{fig:r713}}`
    },
    "r-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-november-theme-6",
      answer: "(3sqrt(3)-3)/2",
      solution: String.raw`The circle has radius $\tfrac12$ and touches both sides at $A$, so its center $O$ is on the bisector of angle $A$, at distance $\dfrac{1/2}{\sin30^\circ}=1$ from $A$. That bisector is the altitude, of length $\tfrac{3\sqrt3}2$, so $O$ is at distance $\tfrac{3\sqrt3}2-1$ from $BC$, and the foot is the midpoint of $BC$, on the segment ({{ref:fig:hmmt11}}). For $P$ on the circle and $Q$ on $BC$, $PQ\ge OQ-OP\ge\tfrac{3\sqrt3}2-1-\tfrac12$, with equality at the foot and the point of the circle on segment $OQ$. The least length is $\boxed{\tfrac{3\sqrt3-3}2}$.

{{fig:hmmt11}}`
    },
    "r-amc23": {
      kind: "practice",
      slug: "2023-amc-12b-11",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Let the short base be $b$ and the long one $2b$. Each leg of length $1$ spans a horizontal distance $\tfrac b2$, so the height is $h=\sqrt{1-\tfrac{b^2}4}$ and the area is $\tfrac{3b}2h$ ({{ref:fig:amc23}}). Then
$$\text{area}^2=\frac{9b^2}4\left(1-\frac{b^2}4\right)=9u(1-u),\qquad u=\frac{b^2}4,$$
and $u(1-u)\le\tfrac14$ by AM–GM, with equality at $u=\tfrac12$, that is $b=\sqrt2$, an admissible trapezoid. The largest area is $\tfrac32$, choice $\boxed{\text{(D)}}$.

{{fig:amc23}}`
    },
    "r-ahsme50": {
      kind: "practice",
      slug: "1950-ahsme-9",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Put the half-disk in the rectangle $-r\le x\le r$, $0\le y\le r$. A triangle in the half-disk lies in the rectangle, and by {{ref:corners}} a triangle in a rectangle has area at most that of a triangle on three of its corners, which is half the rectangle, $r^2$. The triangle with vertices $(-r,0)$, $(r,0)$, $(0,r)$ lies in the half-disk and has area $r^2$ ({{ref:fig:ahsme50}}). The answer is choice $\boxed{\text{(A)}}$.

{{fig:ahsme50}}`
    },
    "r-five": {
      kind: "practice",
      answer: "sqrt(26)",
      problem: String.raw`Find the radius of the smallest disk containing $(0,0)$, $(10,0)$, $(2,4)$, $(6,6)$ and $(9,3)$.`,
      solution: String.raw`The farthest pair is $(0,0)$ and $(10,0)$, but the disk on them as diameter, with center $(5,0)$ and radius $5$, misses $(6,6)$, at distance $\sqrt{37}$. Try the three points $(0,0)$, $(10,0)$, $(6,6)$. Their circumcenter is $(5,1)$, at distance $\sqrt{26}$ from each, and it lies inside their triangle, which has no obtuse angle. The other two points are at distances $\sqrt{18}$ and $\sqrt{20}$, inside. By {{ref:three}} the radius is $\boxed{\sqrt{26}}$ ({{ref:fig:five}}).

{{fig:five}}`
    },
    "r-ahsme95": {
      kind: "practice",
      slug: "1995-ahsme-18",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`By the law of sines in triangle $OAB$,
$$OB=\frac{AB\sin\angle OAB}{\sin30^\circ}=2\sin\angle OAB\le2.$$
Equality needs $\angle OAB=90^\circ$, and the triangle with angles $30^\circ$, $90^\circ$, $60^\circ$ exists ({{ref:fig:ahsme95}}). The largest $OB$ is $2$, choice $\boxed{\text{(D)}}$.

{{fig:ahsme95}}`
    },
    "r-max": {
      kind: "practice",
      answer: "70+20sqrt(5)",
      problem: String.raw`Let $A=(2,0)$ and $B=(0,4)$. Find the largest value of $PA^2+PB^2$ for $P$ on the circle $x^2+y^2=25$.`,
      solution: String.raw`The weighted center is the midpoint $G=(1,2)$, and $PA^2+PB^2=GA^2+GB^2+2PG^2=10+2PG^2$. The point of the circle farthest from $G$ is on the line through $G$ and the center, beyond the center, at distance $5+\sqrt5$ ({{ref:fig:rmax}}). The largest value is $10+2(5+\sqrt5)^2=\boxed{70+20\sqrt5}$.

{{fig:rmax}}`
    },
    "r-clipped": {
      kind: "practice",
      answer: "3/2",
      problem: String.raw`Find the radius of the largest disk in the region $x\ge0$, $y\ge0$, $3x+4y\le24$, $y\le3$.`,
      solution: String.raw`The region lies in the strip $0\le y\le3$, so $r\le\tfrac32$. The center $\left(2,\tfrac32\right)$ with $r=\tfrac32$ is at distance $2$ from $x=0$ and at distance $\dfrac{24-6-6}5=\tfrac{12}5$ from the slanted side, both at least $\tfrac32$, so the bound is attained. The answer is $\boxed{\tfrac32}$, with a segment of centers ({{ref:fig:clipped}}). The inradius $2$ of the triangle $x\ge0$, $y\ge0$, $3x+4y\le24$ is not admissible, because its incircle crosses the line $y=3$.

{{fig:clipped}}`
    },
    "r-smt13": {
      kind: "practice",
      slug: "2013-smt-geometry-5",
      answer: "sqrt(3)/4",
      solution: String.raw`Put $A=(0,0)$, $B=(2,0)$, $C=(2,2)$, $D=(0,2)$, so $P=\left(\tfrac12,0\right)$ and $Q=\left(\tfrac32,0\right)$. A point $E$ strictly between $P$ and $Q$ makes a straight angle and no triangle, and the rest of side $AB$ gives angle $0$, so $E$ is on another side.

On a side, the angle $\angle PEQ$ is largest where a circle through $P$ and $Q$ touches the side: every other point of the side is outside that circle, on the same side of $PQ$, and sees $PQ$ at a smaller angle. For $AD$ the circle has center $\left(1,\tfrac{\sqrt3}2\right)$ and radius $1$, touching at $\left(0,\tfrac{\sqrt3}2\right)$, and the chord $PQ=1$ gives an angle of $30^\circ$. For $CD$ the circle has center $\left(1,\tfrac{15}{16}\right)$ and radius $\tfrac{17}{16}$, and the angle has sine $\tfrac8{17}$, about $28.1^\circ$. Side $BC$ matches $AD$. So $E=\left(0,\tfrac{\sqrt3}2\right)$ or its mirror image, and the area is $\tfrac12\cdot1\cdot\tfrac{\sqrt3}2=\boxed{\tfrac{\sqrt3}4}$ ({{ref:fig:smt13}}).

{{fig:smt13}}`
    },
    "r-trisq": {
      kind: "practice",
      answer: "(sqrt(6)+sqrt(2))/4",
      problem: String.raw`Find the side of the smallest square that contains an equilateral triangle of side $1$.`,
      solution: String.raw`As in {{ref:e-aime97}}, let a side make the angle $\varphi$ with a side of the square, with $0^\circ\le\varphi\le30^\circ$. The two spans are $\cos\varphi$ and $\sin(\varphi+60^\circ)$. The first decreases from $1$ to $\tfrac{\sqrt3}2$ and the second increases from $\tfrac{\sqrt3}2$ to $1$, so the larger is least where they cross, at $\varphi=15^\circ$ ({{ref:fig:trisq}}). The side is $\cos15^\circ=\boxed{\tfrac{\sqrt6+\sqrt2}4}\approx0.966$.

{{fig:trisq}}`
    },
    "r-smt11g": {
      kind: "practice",
      slug: "2011-smt-general-14",
      answer: "1",
      solution: String.raw`The angle $\angle MPN$ is largest where a circle through $M$ and $N$ touches the $x$-axis. A circle through $M$ and $N$ touching the axis at $(a,0)$ has center $(a,k)$ and radius $k$, so
$$\begin{aligned}(a+1)^2+(k-2)^2&=k^2,\\(a-1)^2+(k-4)^2&=k^2.\end{aligned}$$
Eliminating $k$ gives $a^2+6a-7=0$, so $a=1$ with $k=2$, or $a=-7$ with $k=10$. Line $MN$ meets the axis at $(-3,0)$. Points to its right are outside the small circle, which touches at $(1,0)$, and see $MN$ at less than its $45^\circ$. Points to its left are outside the large circle and see $MN$ at most at about $8.1^\circ$ ({{ref:fig:smt11g}}). The maximum is at $x=\boxed1$. The second tangency is a competing candidate, and the comparison rejects it.

{{fig:smt11g}}`
    },
    "r-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-geometry-2",
      answer: "3-2sqrt(2)",
      solution: String.raw`Put $A=(0,0)$, $B=(1,0)$, $D=(0,1)$, $C=(1,1)$ and $P=(p,1)$ with $0\le p\le1$. By the angle bisector theorem $\dfrac{AQ}{QB}=\dfrac{PA}{PB}$, so
$$\begin{aligned}&AQ=\frac{PA}{PA+PB},\\&PA=\sqrt{p^2+1},\quad PB=\sqrt{(1-p)^2+1}.\end{aligned}$$
As $p$ increases, $PA$ increases and $PB$ decreases, so $AQ$ increases, through every value between its ends ({{ref:fig:cmimc18}}). At $p=0$, $AQ=\dfrac1{1+\sqrt2}=\sqrt2-1$, and at $p=1$, $AQ=\dfrac{\sqrt2}{1+\sqrt2}=2-\sqrt2$. Both ends are attained, since $P$ may be $D$ or $C$. The length is $(2-\sqrt2)-(\sqrt2-1)=\boxed{3-2\sqrt2}$.

{{fig:cmimc18}}`
    },
    "r-boxmin": {
      kind: "practice",
      answer: "(33sqrt(33)-15)/32",
      problem: String.raw`Positive numbers $x$, $y$, $z$ satisfy $xy+yz+zx=9$ and $xyz=4$. Find the least possible value of $x+y+z$.`,
      hints: [String.raw`Of the two repeated-root triples, which one has the smaller sum, and is the repeated root its larger or its smaller number?`],
      solution: String.raw`As in {{ref:e-cap}}, a repeated root $x=y$ satisfies $(x-1)(x^2+x-8)=0$. The root $x=\tfrac{\sqrt{33}-1}2\approx2.37$ gives $x^2=\tfrac{17-\sqrt{33}}2$ and $z=\dfrac4{x^2}=\dfrac{17+\sqrt{33}}{32}\approx0.71$, with sum
$$s_0=2x+z=\frac{33\sqrt{33}-15}{32}\approx5.46,$$
less than the sum $6$ of $1,1,4$. For the proof,
$$t^3-st^2+9t-4=(t-x)^2(t-z)+(s_0-s)t^2.$$
If $s<s_0$, the right side is positive for $t\ge z$, so all three roots are less than $z$ and their product is less than $z^3<x^2z=4$. So the least sum is $\boxed{\tfrac{33\sqrt{33}-15}{32}}$. Here the repeated root is the larger number, the mirror image of the maximum.`
    },
    "h-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-geometry-division-1-2",
      answer: "529/2",
      hints: [String.raw`What does the angle condition say about the circle through $A$, $C$ and $D$?`],
      solution: String.raw`__The circle.__ Let $\alpha=\angle BAC=\angle BCA$, so $\angle ABC=180^\circ-2\alpha$. On the circle with center $B$ and radius $17$, which passes through $A$ and $C$, every point $D$ on the arc across $AC$ from $B$ has $\angle ADC=180^\circ-\tfrac12\angle ABC=90^\circ+\alpha$. Conversely the points on that side of $AC$ that see $AC$ at $90^\circ+\alpha$ form exactly this arc. Since $ABCD$ is convex, $D$ is across $AC$ from $B$, so $BD=17$.

__A product bound.__ The diagonal $BD$ splits the quadrilateral into triangles $BCD$ and $BAD$. Triangle $BCD$ is fixed: $BC=BD=17$ and $CD=16$, so its height from $B$ is $\sqrt{289-64}=15$ and its area is $120$. Triangle $BAD$ has $BA=BD=17$, so its area is $\tfrac12\cdot17^2\sin\angle ABD\le\tfrac{289}2$.

__The witness.__ Take $\angle ABD=90^\circ$. Then $\angle ABC=90^\circ+\angle DBC$ with $\cos\angle DBC=\tfrac{161}{289}$, about $146^\circ$ in all, so $A$, $D$, $C$ are in that order on the arc and $ABCD$ is convex ({{ref:fig:cmimc21}}). The largest area is $120+\tfrac{289}2=\boxed{\tfrac{529}2}$.

{{fig:cmimc21}}`
    },
    "h-weight": {
      kind: "practice",
      answer: "4sqrt(5)/5",
      problem: String.raw`Let $A=(-1,0)$, $B=(1,0)$ and $C=(0,2)$. Find the least $w>0$ for which $PA+PB+w\cdot PC$ is least at $P=C$.`,
      hints: [String.raw`What does the site test say at $C$?`, String.raw`For a smaller $w$, does the sum rise or fall as the point moves down from $C$?`],
      solution: String.raw`__Large weights.__ The unit vectors from $C$ toward $A$ and $B$ are $\tfrac1{\sqrt5}(\mp1,-2)$, with sum $\left(0,-\tfrac4{\sqrt5}\right)$ of length $\tfrac4{\sqrt5}$. By {{ref:site}}, $C$ is a minimizer when $w\ge\tfrac4{\sqrt5}$.

__Small weights.__ Let $w<\tfrac4{\sqrt5}$ and $P=(0,2-\varepsilon)$ with small $\varepsilon>0$. Then $PA=PB=\sqrt{5-4\varepsilon+\varepsilon^2}$, and
$$\begin{aligned}&\left(\sqrt5-\frac{2\varepsilon}{\sqrt5}+\frac{\varepsilon^2}{\sqrt5}\right)^2\\&\quad=5-4\varepsilon+\frac{14}5\varepsilon^2-\frac45\varepsilon^3+\frac15\varepsilon^4\\&\quad\ge5-4\varepsilon+\varepsilon^2\end{aligned}$$
for $0<\varepsilon<1$. So $PA\le\sqrt5-\tfrac2{\sqrt5}\varepsilon+\tfrac1{\sqrt5}\varepsilon^2$, and
$$\begin{aligned}&PA+PB+w\cdot PC\\&\quad\le2\sqrt5-\varepsilon\left(\frac4{\sqrt5}-w-\frac{2\varepsilon}{\sqrt5}\right),\end{aligned}$$
which is less than the value $2\sqrt5$ at $C$ once $\varepsilon$ is small. So $C$ is not a minimizer ({{ref:fig:hweight}}).

The least weight is $\boxed{\tfrac{4\sqrt5}5}$, where the site test holds with equality. The threshold is $|u_A+u_B|=\sqrt{2+2\cos C}$, the same quantity that gave $120^\circ$ for unit weights.

{{fig:hweight}}`
    },
    "h-hmmt23n": {
      kind: "practice",
      slug: "2023-hmmt-november-general-10",
      answer: "sqrt(113)-sqrt(65)",
      hints: [String.raw`Where do lines $AD$ and $BC$ meet, and what does the angle condition say about that point?`],
      solution: String.raw`__The locus.__ Put $B=(0,0)$, $C=(6,0)$, $A=(0,3)$, $D=(6,12)$. Lines $AD$ and $BC$ meet at $P=(-2,0)$, with $B$ between $P$ and $C$ and $A$ between $P$ and $D$. So $\angle XBC=180^\circ-\angle XBP$ and $\angle XDA=\angle XDP$, and the condition becomes $\angle XBP+\angle XDP=180^\circ$: $X$, $B$, $P$, $D$ are concyclic, with $X$ across $BD$ from $P$. Conversely every point of that arc inside the trapezoid satisfies the condition. The circle through $B$, $P$, $D$ has center $(-1,8)$ and radius $\sqrt{65}$.

__The nearest point.__ $C$ is at distance $\sqrt{49+64}=\sqrt{113}$ from the center, outside the circle. For any point $X$ of the circle, $CX\ge\sqrt{113}-\sqrt{65}$, with equality only at the point where the segment from the center to $C$ crosses the circle. That point is about $(4.31,1.93)$, inside the trapezoid and on the arc across $BD$ from $P$ ({{ref:fig:hmmt23n}}). So the bound is attained, and the least value is $\boxed{\sqrt{113}-\sqrt{65}}$.

{{fig:hmmt23n}}`
    },
    "h-bmt18": {
      kind: "practice",
      slug: "2018-bmt-geometry-8",
      answer: "540",
      hints: [String.raw`What are the area and the inradius in terms of the three tangent lengths?`, String.raw`What does "largest side $39$" say about the third tangent length?`],
      solution: String.raw`__Tangent lengths.__ Let the incircle cut the sides into tangent lengths $x$, $y$, $z$, with the side of length $39$ equal to $x+y$, the others $y+z$ and $x+z$, and $s=x+y+z$. Heron's formula gives $[ABC]^2=sxyz$, and $[ABC]=rs=10s$, so
$$\begin{aligned}&xyz=100s=100(39+z),\\&z(xy-100)=3{,}900.\end{aligned}$$
The area $10(39+z)$ is largest when $z$ is.

__The extra constraint.__ The side $39$ is the largest, so $y+z\le39=x+y$ and $x+z\le39$: that is $z\le x$ and $z\le y$. Take $x\le y$, so $y=39-x$ and $x\le\tfrac{39}2$. Then $z=\dfrac{3{,}900}{x(39-x)-100}$, which decreases as $x$ increases on this range. The constraint $z\le x$ is active at the optimum:
$$\begin{aligned}&x\bigl(x(39-x)-100\bigr)=3{,}900,\\&(x-15)(x^2-24x-260)=0,\end{aligned}$$
and the only root in range is $x=15$, with $z=15$. For $x<15$ we get $z>15>x$, which is not allowed, and for $x\ge15$ we get $z\le15$. So $z\le15$, with equality at $x=z=15$, $y=24$: the triangle with sides $39$, $39$, $30$, whose inradius is $\tfrac{540}{54}=10$ ({{ref:fig:bmt18}}). The largest area is $10(39+15)=\boxed{540}$.

Without the constraint $z$ would be unbounded as $xy$ approaches $100$. The repeated side $39$, $39$ comes from the active constraint, not from a repeated root.

{{fig:bmt18}}`
    },
    "h-aime05": {
      kind: "practice",
      slug: "2005-aime-i-11",
      answer: "544",
      hints: [String.raw`What is the width of a half-disk in a given direction?`],
      solution: String.raw`__Width of a half-disk.__ Let a half-disk of radius $r$ have its curved side toward the unit vector $\nu$, and let $\tau$ be the unit vector along its diameter. For a unit vector $u$ with $u\cdot\nu\ge0$, the farthest point in the direction $u$ is $ru$, on the arc, and the farthest point in the direction $-u$ is an end of the diameter, at $r|u\cdot\tau|$. The same holds with $u$ and $-u$ exchanged, so the width is always
$$w(u)=r\bigl(1+|u\cdot\tau|\bigr).$$

__The bound.__ By {{ref:fits}} the half-disk fits in the square of side $8$ exactly when its widths along the two sides are at most $8$. With $\tau=(\cos\beta,\sin\beta)$ these are $r(1+|\cos\beta|)$ and $r(1+|\sin\beta|)$, and the larger of $|\cos\beta|$, $|\sin\beta|$ is at least $\tfrac1{\sqrt2}$. So
$$r\le\frac8{1+1/\sqrt2}=8\sqrt2(\sqrt2-1)=16-8\sqrt2,$$
with equality when the diameter is at $45^\circ$ to the sides ({{ref:fig:aime05}}).

So $d=32-16\sqrt2=32-\sqrt{512}$, and $m+n=32+512=\boxed{544}$.

{{fig:aime05}}`
    },
    "h-smt11": {
      kind: "practice",
      slug: "2011-smt-geometry-10",
      answer: "2sqrt(43)",
      hints: [String.raw`How is the height of an equilateral triangle related to the distances from an inside point to its three sides?`, String.raw`Which point of triangle $ABC$ makes the sum of its distances to $A$, $B$, $C$ smallest?`],
      solution: String.raw`__The bound.__ Triangle $ABC$ has sides $5$, $7$, $8$, the triangle of {{ref:e-fermat}}, and every angle is less than $120^\circ$. Let $F$ be its point that sees each side at $120^\circ$, with $FA+FB+FC=\sqrt{129}$.

Let $PQR$ be equilateral with $A$, $B$, $C$ on its sides. Then $ABC$ lies in $PQR$, so $F$ does too, and splitting $PQR$ into three triangles at $F$ shows that the distances from $F$ to the three sides add to the height $h$. The distance from $F$ to $QR$ is at most $FA$, since $A$ is on $QR$, and likewise for the others. So
$$h\le FA+FB+FC=\sqrt{129},$$
and the side is $\tfrac2{\sqrt3}h\le\tfrac{2\sqrt{129}}{\sqrt3}=2\sqrt{43}$.

__The witness.__ Draw the lines through $A$, $B$, $C$ perpendicular to $FA$, $FB$, $FC$. The three directions $FA$, $FB$, $FC$ are $120^\circ$ apart, so the lines meet at $60^\circ$ and form an equilateral triangle containing $F$, whose sides are at distances $FA$, $FB$, $FC$ from $F$ ({{ref:fig:smt11}}). The feet of the perpendiculars from an inside point of an equilateral triangle lie on its sides, so $A$, $B$, $C$ are on the sides, and every inequality is an equality. The largest side is $\boxed{2\sqrt{43}}$.

This is the balance certificate read backward: the unit vectors that certify the minimum of $FA+FB+FC$ are the inward normals of the largest equilateral triangle around $ABC$.

{{fig:smt11}}`
    },
    "h-aime25": {
      kind: "practice",
      slug: "2025-aime-i-14",
      answer: "60",
      hints: [String.raw`What are the angles $\angle ACB$ and $\angle ADE$?`, String.raw`Which point minimizes $AX+CX+DX$, and where is it relative to segment $BE$?`],
      solution: String.raw`__Two right angles.__ In triangle $ABC$ the law of cosines gives $AC^2=196+49-98=147$, and $147+49=196$, so $\angle ACB=90^\circ$. In triangle $AED$, $AD^2=676+169-338=507$, and $507+169=676$, so $\angle ADE=90^\circ$.

__Splitting the sum.__ For every $X$,
$$\begin{aligned}f(X)&=(BX+EX)+(AX+CX+DX)\\&\ge BE+(AX+CX+DX).\end{aligned}$$
Triangle $ACD$ has sides $7\sqrt3$, $24$, $13\sqrt3$, with $\cos A=\tfrac17$, $\cos C=\tfrac{3\sqrt3}{14}$ and $\angle D=30^\circ$, all less than $120^\circ$. Its point $F$ that sees each side at $120^\circ$ minimizes $AX+CX+DX$. With $\sin C=\tfrac{13}{14}$ its area is $78\sqrt3$, so
$$\begin{aligned}&(FA+FC+FD)^2\\&\quad=\frac{147+576+507}2+2\sqrt3\cdot78\sqrt3\\&\quad=615+468=1{,}083,\end{aligned}$$
and $FA+FC+FD=19\sqrt3$.

__$F$ is on segment $BE$.__ $\angle AFC=120^\circ$ and $\angle ABC=60^\circ$, with $B$ and $F$ on opposite sides of $AC$, so $ABCF$ is cyclic and $\angle AFB=\angle ACB=90^\circ$. In the same way $AEDF$ is cyclic and $\angle AFE=\angle ADE=90^\circ$. So $\angle BFE=180^\circ$, and $F$ lies on segment $BE$ ({{ref:fig:aime25}}). Then $f(F)=BE+19\sqrt3$, and the bound is attained.

__The length $BE$.__ Ptolemy's theorem in $ABCF$ gives $BF\cdot7\sqrt3=14\,FC+7\,FA$, and in $AEDF$ it gives $EF\cdot13\sqrt3=26\,FD+13\,FA$. Adding $BF=\tfrac{2FC+FA}{\sqrt3}$ and $EF=\tfrac{2FD+FA}{\sqrt3}$ gives $BE=\tfrac2{\sqrt3}\cdot19\sqrt3=38$. The least value is $38+19\sqrt3$, and $m+n+p=38+19+3=\boxed{60}$.

At $F$ the unit vectors toward $B$ and $E$ cancel, and those toward $A$, $C$, $D$ balance, so {{ref:balance}} certifies the minimum directly.

{{fig:aime25}}`
    }
  },
  review: { title: "Review Problems", items: ["r-smt20", "r-713", "r-hmmt11", "r-amc23", "r-ahsme50", "r-five", "r-ahsme95", "r-max", "r-clipped", "r-smt13", "r-trisq", "r-smt11g", "r-cmimc18", "r-boxmin"] },
  challenge: { title: "Challenge Problems", items: ["h-cmimc21", "h-weight", "h-hmmt23n", "h-bmt18", "h-aime05", "h-smt11", "h-aime25"] },
  marks: { hard: ["r-boxmin", "h-weight", "h-aime05"], veryHard: ["h-smt11", "h-aime25"] }
};
